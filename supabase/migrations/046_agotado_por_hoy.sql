-- ============================================================================
-- 046_agotado_por_hoy.sql
-- Agotado "por hoy" (vuelve a las 06:00 de Argentina) o "hasta nuevo aviso".
-- Media pizza se apaga con su entera; un combo, con lo que "incluye".
-- ============================================================================
-- 1) COPIA PREVIA (el plan Free NO tiene backup automatico)
--    Correr cada consulta y guardar el resultado COMPLETO fuera del repo, en
--    C:\Users\PC\Documents\backups-piedramora\
--
--    a) Las tres funciones        -> funciones-antes-046.sql
--         select pg_get_functiondef(f::regprocedure) || ';'
--           from unnest(array[
--             'public.carta_por_sucursal(text)',
--             'public.pm_calcular_pedido(text,text,text,jsonb,text,numeric,numeric)',
--             'public.pm_fidelidad_item_regalo(text,text)']) as f;
--
--    b) Sus permisos              -> permisos-antes-046.txt
--         select oid::regprocedure, proacl from pg_proc
--          where oid in (
--            'public.carta_por_sucursal(text)'::regprocedure,
--            'public.pm_calcular_pedido(text,text,text,jsonb,text,numeric,numeric)'::regprocedure,
--            'public.pm_fidelidad_item_regalo(text,text)'::regprocedure);
--
--    c) La carta (se le agrega "incluye") -> carta-antes-046.json
--         select contenido from public.carta where id = 1;
--
--    d) Agotados actuales         -> agotados-antes-046.txt
--         select * from public.agotados_sucursal order by sucursal_id, producto_id;
--
-- 2) ORDEN DE APLICACION
--    - Cerrar el admin en todos los dispositivos (un admin abierto con la carta
--      vieja en memoria pisaria "incluye" al guardar).
--    - Correr este archivo entero en el SQL Editor (es una sola transaccion).
--    - Correr la VERIFICACION del final.
--    - Recien despues se publica el frontend nuevo. El sitio y el admin
--      actuales siguen funcionando con este SQL.
--
-- Prerrequisitos: 017, 019, 030 y 040.
-- Si alguna de las tres funciones viva no coincide con la del repo, aborta sin
-- cambiar nada. No toca crear_pedido ni valida_cupon (usan pm_calcular_pedido).
-- Idempotente. Vuelta atras al final.
-- ============================================================================

begin;

-- 0. Control: no pisar funciones que hayan cambiado fuera del repo -------------
do $$
declare
  v record;
begin
  for v in
    select * from (values
      ('public.carta_por_sucursal(text)', array['cfa708e1b102e5762b4d08d8859d8385', '38bb4be5621d56a4a1eba02a914b01e3']),
      ('public.pm_calcular_pedido(text,text,text,jsonb,text,numeric,numeric)', array['b464bbb9abc6341520c9d8982c897461', '1239ffec5735b14edab9468bcaef9243']),
      ('public.pm_fidelidad_item_regalo(text,text)', array['f1881cbcf3bbda3dd79eb1bb2a7e4e96', '1be10325558f96eced6fb913e54fd50a'])
    ) as t(firma, hashes)
  loop
    if to_regprocedure(v.firma) is null then
      raise exception 'No existe %. Faltan migraciones.', v.firma;
    end if;
    if not exists (
      select 1 from pg_proc p
       where p.oid = to_regprocedure(v.firma)
         and md5(replace(p.prosrc, chr(13), '')) = any (v.hashes)
    ) then
      raise exception 'La version viva de % no coincide con la del repo. No se cambio nada.', v.firma;
    end if;
  end loop;
end;
$$;

-- 1. Vencimiento: null = hasta nuevo aviso -------------------------------------
alter table public.agotados_sucursal add column if not exists hasta timestamptz;

comment on column public.agotados_sucursal.hasta is
  'null = agotado hasta nuevo aviso; con fecha = agotado por hoy (046). Vencida, la fila se ignora.';

-- 2. Proximas 06:00 de Argentina, con la hora del servidor ---------------------
create or replace function public.pm_proximo_0600(p_desde timestamptz default now())
returns timestamptz
language sql
stable
set search_path = ''
as $$
  select (date_trunc('day', (p_desde at time zone 'America/Argentina/Buenos_Aires') - interval '6 hours')
          + interval '1 day 6 hours') at time zone 'America/Argentina/Buenos_Aires';
$$;

revoke all on function public.pm_proximo_0600(timestamptz) from public, anon, authenticated;
grant execute on function public.pm_proximo_0600(timestamptz) to authenticated;

-- 3. Regla unica de agotado (la usan las tres funciones) -----------------------
-- Mira el producto, su entera (media_de), lo que incluye y las enteras de eso.
-- Suma las casillas viejas del JSON de la carta hasta que se saquen.
create or replace function public.pm_agotado_estado(
  p_producto jsonb,
  p_productos jsonb,
  p_sucursal_id text
)
returns text
language sql
stable
set search_path = ''
as $$
  with propios as (
    select p_producto ->> 'id' as id
    union
    select p_producto ->> 'media_de'
    union
    select i.id
      from jsonb_array_elements_text(
             case when jsonb_typeof(p_producto -> 'incluye') = 'array'
                  then p_producto -> 'incluye' else '[]'::jsonb end) as i(id)
  ), ids as (
    select x.id from propios x where x.id is not null
    union
    select e.value ->> 'media_de'
      from propios x
      join jsonb_array_elements(p_productos) as e(value) on e.value ->> 'id' = x.id
     where e.value ->> 'media_de' is not null
  ), marcas as (
    select case when a.hasta is null then 'indefinido' else 'hoy' end as estado
      from public.agotados_sucursal a
      join ids on ids.id = a.producto_id
     where a.sucursal_id = p_sucursal_id
       and (a.hasta is null or a.hasta > now())
    union all
    select case when e.value ->> 'agotado_hasta_nuevo_aviso' = 'true' then 'indefinido' else 'hoy' end
      from jsonb_array_elements(p_productos) as e(value)
      join ids on ids.id = e.value ->> 'id'
     where e.value ->> 'agotado' = 'true'
       and (e.value ->> 'agotado_hasta_nuevo_aviso' = 'true'
            or e.value ->> 'agotado_fecha' = to_char(timezone('America/Argentina/Buenos_Aires', now()), 'YYYY-MM-DD'))
  )
  select case
           when bool_or(estado = 'indefinido') then 'indefinido'
           when count(*) > 0 then 'hoy'
         end
    from marcas;
$$;

revoke all on function public.pm_agotado_estado(jsonb, jsonb, text) from public, anon, authenticated;

-- 4. Interruptor del admin -----------------------------------------------------
-- p_modo: 'hoy' | 'indefinido' | 'disponible'. Una media se redirige a su entera.
-- security invoker: valen las policies de 017 (dueno o encargado de la sucursal).
create or replace function public.marcar_agotado(
  p_producto_id text,
  p_sucursal_id text,
  p_modo text
)
returns timestamptz
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_productos jsonb;
  v_id text;
  v_hasta timestamptz;
begin
  if coalesce(p_modo, '') not in ('hoy', 'indefinido', 'disponible') then
    raise exception 'Modo de agotado no válido.';
  end if;

  -- Sin esto, un borrado sin permiso no daria error (RLS lo filtra en silencio).
  if (public.es_dueno() or p_sucursal_id = public.sucursal_admin()) is not true then
    raise exception 'No tenés permiso para esta sucursal.' using errcode = '42501';
  end if;

  select contenido -> 'productos' into v_productos from public.carta where id = 1;

  select coalesce(e.value ->> 'media_de', e.value ->> 'id') into v_id
    from jsonb_array_elements(v_productos) as e(value)
   where e.value ->> 'id' = p_producto_id
   limit 1;

  if p_modo = 'disponible' then
    delete from public.agotados_sucursal a
     where a.sucursal_id = p_sucursal_id
       and (a.producto_id in (p_producto_id, v_id)
            or a.producto_id in (
              select e.value ->> 'id'
                from jsonb_array_elements(v_productos) as e(value)
               where e.value ->> 'media_de' = v_id));
    return null;
  end if;

  if v_id is null then
    raise exception 'Ese producto ya no existe en la carta.';
  end if;

  if p_modo = 'hoy' then
    v_hasta := public.pm_proximo_0600();
  end if;

  insert into public.agotados_sucursal (producto_id, sucursal_id, hasta)
  values (v_id, p_sucursal_id, v_hasta)
  on conflict (producto_id, sucursal_id) do update set hasta = excluded.hasta;

  return v_hasta;
end;
$$;

revoke all on function public.marcar_agotado(text, text, text) from public, anon, authenticated;
grant execute on function public.marcar_agotado(text, text, text) to authenticated;

-- 5. Carta publica (017 + regla nueva; conserva los permisos) ------------------
create or replace function public.carta_por_sucursal(p_sucursal_id text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_coords jsonb;
  v_carta jsonb;
  v_productos jsonb;
  v_todos jsonb;
begin
  select valor into v_coords
    from public.config_negocio
   where clave = 'sucursales_coords';

  if p_sucursal_id is null
     or v_coords is null
     or not (v_coords ? p_sucursal_id) then
    raise exception 'La sucursal no existe.';
  end if;

  select contenido into v_carta
    from public.carta
   where id = 1;

  if v_carta is null or jsonb_typeof(v_carta -> 'productos') <> 'array' then
    raise exception 'La carta no está disponible en este momento.';
  end if;
  v_todos := v_carta -> 'productos';

  -- 046: agotado_hasta_nuevo_aviso va en true tambien para "por hoy": el
  -- navegador no calcula fechas. agotado_por_hoy solo cambia el texto.
  select coalesce(jsonb_agg(
           case
             when e.estado is not null
               then p.value || jsonb_build_object(
                 'agotado', true,
                 'agotado_hasta_nuevo_aviso', true,
                 'agotado_por_hoy', e.estado = 'hoy'
               )
             else p.value
           end
           order by p.ord
         ), '[]'::jsonb)
    into v_productos
    from jsonb_array_elements(v_todos) with ordinality as p(value, ord)
   cross join lateral (
     select public.pm_agotado_estado(p.value, v_todos, p_sucursal_id) as estado
   ) e;

  return jsonb_set(v_carta, '{productos}', v_productos, true);
end;
$$;

comment on function public.carta_por_sucursal(text) is
  'Carta publica de la sucursal, con agotados (por hoy o hasta nuevo aviso), medias y combos (046).';

-- 6. Calculo del pedido (040; solo cambia el chequeo de agotado) ---------------
create or replace function public.pm_calcular_pedido(
  p_sucursal_id text,
  p_modalidad   text,
  p_metodo_pago text,
  p_items       jsonb,
  p_zona_envio  text default null,
  p_lat         numeric default null,
  p_lng         numeric default null
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_ahora timestamptz := now();
  v_estado text;    -- 046: null = disponible, 'hoy' o 'indefinido'
  v_productos jsonb;
  v_pagos jsonb;
  v_coords jsonb;
  v_suc jsonb;
  v_item jsonb;
  v_prod jsonb;
  v_cat text;
  v_cantidad integer;
  v_var_id text;
  v_var jsonb;
  v_var_snap jsonb;
  v_var_precio numeric;
  v_ad_ids jsonb;
  v_ad_id text;
  v_ad jsonb;
  v_ad_vistos text[];
  v_ad_snap jsonb;
  v_ad_total numeric;
  v_regular numeric;
  v_oferta numeric;
  v_base numeric;
  v_en_oferta boolean;
  v_desde timestamptz;
  v_hasta timestamptz;
  v_unit numeric;
  v_subtotal numeric := 0;
  v_items_snap jsonb := '[]'::jsonb;
  v_pct numeric;
  v_descuento numeric;
  v_envio numeric := 0;
  v_zona text := null;
  v_zona_row public.zonas_envio%rowtype;
  v_mpc numeric;
  v_lat0 numeric;
  v_lng0 numeric;
  v_metros double precision;
  v_cuadras integer;
  v_costo_tramo numeric;
  v_radio_km numeric;
  v_hay_tramos boolean;
  v_coords_ok boolean;
  v_ref text;       -- 040: sucursal desde la que se mide el envio
  v_suc_env jsonb;  -- 040: coordenadas de esa sucursal
begin
  if coalesce(p_modalidad, '') not in ('delivery', 'retiro') then
    raise exception 'Esa modalidad de entrega no está disponible.';
  end if;

  select valor into v_coords from public.config_negocio where clave = 'sucursales_coords';
  v_suc := v_coords -> p_sucursal_id;
  if v_suc is null then
    raise exception 'La sucursal no existe.';
  end if;

  select contenido -> 'productos' into v_productos from public.carta where id = 1;
  if v_productos is null or jsonb_typeof(v_productos) <> 'array' then
    raise exception 'La carta no está disponible en este momento.';
  end if;

  select valor into v_pagos from public.config_negocio where clave = 'descuentos_pago';
  if v_pagos is null or jsonb_typeof(v_pagos -> p_metodo_pago) is distinct from 'number' then
    raise exception 'El medio de pago no es válido.';
  end if;
  v_pct := least(100, greatest(0, (v_pagos ->> p_metodo_pago)::numeric));

  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 30 then
    raise exception 'El pedido está vacío o tiene demasiados productos.';
  end if;

  for v_item in select e.value from jsonb_array_elements(p_items) as e(value) loop
    if jsonb_typeof(v_item) <> 'object' then
      raise exception 'Hay un producto inválido en el pedido.';
    end if;

    if coalesce(v_item ->> 'cantidad', '') !~ '^[0-9]{1,2}$' then
      raise exception 'Hay una cantidad inválida.';
    end if;
    v_cantidad := (v_item ->> 'cantidad')::integer;
    if v_cantidad < 1 or v_cantidad > 20 then
      raise exception 'Hay una cantidad inválida.';
    end if;

    select e.value into v_prod
      from jsonb_array_elements(v_productos) as e(value)
     where e.value ->> 'id' = (v_item ->> 'producto_id')
     limit 1;
    if v_prod is null then
      raise exception 'Un producto del pedido ya no existe en la carta.';
    end if;
    v_cat := coalesce(v_prod ->> 'categoria', '');

    v_estado := public.pm_agotado_estado(v_prod, v_productos, p_sucursal_id);
    if v_estado = 'hoy' then
      raise exception '"%" está agotado por hoy.', v_prod ->> 'nombre';
    elsif v_estado is not null then
      raise exception '"%" está agotado.', v_prod ->> 'nombre';
    end if;

    if not coalesce((v_prod -> 'sucursales') ? p_sucursal_id, false) then
      raise exception '"%" no está disponible en esta sucursal.', v_prod ->> 'nombre';
    end if;

    -- Precio regular (delivery y retiro usan el precio delivery, como la web)
    v_regular := null;
    if jsonb_typeof(v_prod -> 'precios' -> 'delivery') = 'number' then
      v_regular := (v_prod -> 'precios' ->> 'delivery')::numeric;
    elsif jsonb_typeof(v_prod -> 'precios' -> 'mesa') = 'number' then
      v_regular := (v_prod -> 'precios' ->> 'mesa')::numeric;
    end if;
    if v_regular is null or v_regular <= 0 then
      raise exception '"%" no tiene un precio válido.', v_prod ->> 'nombre';
    end if;

    -- Oferta: solo categoria promo, precio valido, menor al regular y vigente
    v_oferta := null;
    if jsonb_typeof(v_prod -> 'delivery_oferta') = 'number' then
      v_oferta := (v_prod ->> 'delivery_oferta')::numeric;
    elsif jsonb_typeof(v_prod -> 'mesa_oferta') = 'number' then
      v_oferta := (v_prod ->> 'mesa_oferta')::numeric;
    end if;
    v_desde := public.pm_ts_o_null(v_prod ->> 'oferta_desde');
    v_hasta := public.pm_ts_o_null(v_prod ->> 'oferta_hasta');
    v_base := v_regular;
    v_en_oferta := false;
    if v_oferta is not null and v_oferta > 0 and v_oferta < v_regular
       and (v_desde is null or v_ahora >= v_desde)
       and (v_hasta is null or v_ahora <= v_hasta) then
      v_base := v_oferta;
      v_en_oferta := true;
    end if;

    -- Opciones y adicionales
    v_var_id := nullif(btrim(coalesce(v_item ->> 'variacion_id', '')), '');
    v_ad_ids := coalesce(v_item -> 'adicionales_ids', '[]'::jsonb);
    if jsonb_typeof(v_ad_ids) <> 'array' or jsonb_array_length(v_ad_ids) > 10 then
      raise exception 'Los adicionales de "%" no son válidos.', v_prod ->> 'nombre';
    end if;

    if v_cat in ('promo', 'pizza')
       and (v_var_id is not null or jsonb_array_length(v_ad_ids) > 0) then
      raise exception '"%" no admite opciones ni adicionales.', v_prod ->> 'nombre';
    end if;
    if v_cat in ('lomo', 'milanesa') and jsonb_array_length(v_ad_ids) > 0 then
      raise exception '"%" no admite adicionales.', v_prod ->> 'nombre';
    end if;

    v_var := null;
    v_var_snap := null;
    v_var_precio := 0;
    if jsonb_typeof(v_prod -> 'variaciones' -> 'opciones') = 'array'
       and jsonb_array_length(v_prod -> 'variaciones' -> 'opciones') > 0
       and v_cat not in ('promo', 'pizza') then
      if v_var_id is null then
        if v_prod -> 'variaciones' ->> 'obligatorio' = 'true' then
          raise exception 'Falta elegir una opción para "%".', v_prod ->> 'nombre';
        end if;
      else
        select e.value into v_var
          from jsonb_array_elements(v_prod -> 'variaciones' -> 'opciones') as e(value)
         where e.value ->> 'id' = v_var_id
         limit 1;
        if v_var is null then
          raise exception 'La opción elegida de "%" ya no está disponible.', v_prod ->> 'nombre';
        end if;
        v_var_precio := coalesce((v_var ->> 'precio')::numeric, 0);
        v_var_snap := jsonb_build_object(
          'id', v_var ->> 'id', 'nombre', v_var ->> 'nombre', 'precio', v_var_precio);
      end if;
    elsif v_var_id is not null then
      raise exception '"%" no admite opciones.', v_prod ->> 'nombre';
    end if;

    v_ad_total := 0;
    v_ad_snap := '[]'::jsonb;
    v_ad_vistos := '{}';
    for v_ad_id in select e.value from jsonb_array_elements_text(v_ad_ids) as e(value) loop
      if v_ad_id = any(v_ad_vistos) then
        raise exception 'Hay un adicional repetido.';
      end if;
      v_ad_vistos := v_ad_vistos || v_ad_id;

      select e.value into v_ad
        from jsonb_array_elements(
               case when jsonb_typeof(v_prod -> 'adicionales') = 'array'
                    then v_prod -> 'adicionales' else '[]'::jsonb end
             ) as e(value)
       where e.value ->> 'id' = v_ad_id
       limit 1;
      if v_ad is null then
        raise exception 'Un adicional de "%" ya no está disponible.', v_prod ->> 'nombre';
      end if;
      v_ad_total := v_ad_total + coalesce((v_ad ->> 'precio')::numeric, 0);
      v_ad_snap := v_ad_snap || jsonb_build_array(jsonb_build_object(
        'id', v_ad ->> 'id', 'nombre', v_ad ->> 'nombre',
        'precio', coalesce((v_ad ->> 'precio')::numeric, 0)));
    end loop;

    v_unit := v_base + v_var_precio + v_ad_total;
    v_subtotal := v_subtotal + v_unit * v_cantidad;
    v_items_snap := v_items_snap || jsonb_build_array(jsonb_build_object(
      'producto_id', v_prod ->> 'id',
      'nombre', v_prod ->> 'nombre',
      'categoria', v_cat,
      'precio_regular', v_regular,
      'precio_base', v_base,
      'en_oferta', v_en_oferta,
      'variacion', v_var_snap,
      'adicionales', v_ad_snap,
      'cantidad', v_cantidad,
      'precio_unitario', v_unit,
      'subtotal', v_unit * v_cantidad));
  end loop;

  -- El descuento por medio de pago se aplica SOLO a los productos
  v_descuento := round(v_subtotal * v_pct / 100);

  -- Envio
  if p_modalidad = 'delivery' then
    -- 040: zona, tramos, distancia y radio se miden desde la sucursal de
    -- referencia; el pedido sigue siendo de p_sucursal_id.
    v_ref := public.pm_envio_sucursal_ref(p_sucursal_id);
    v_suc_env := v_coords -> v_ref;
    if v_suc_env is null then
      raise exception 'La sucursal no existe.';
    end if;

    v_zona := coalesce(nullif(btrim(p_zona_envio), ''), 'Zona normal');

    select z.* into v_zona_row
      from public.zonas_envio z
     where z.activa
       and lower(z.nombre) = lower(v_zona)
       and (z.sucursal_id = v_ref or z.sucursal_id is null)
     order by (z.sucursal_id is null), z.orden
     limit 1;
    if not found then
      raise exception 'La zona de envío elegida no existe.';
    end if;
    v_zona := v_zona_row.nombre;
    v_envio := v_zona_row.costo;

    v_hay_tramos := v_zona_row.aplica_tramos and exists (
      select 1 from public.tramos_envio t
       where t.activa and (t.sucursal_id = v_ref or t.sucursal_id is null)
    );

    -- 021: coordenadas validas (ambas presentes y dentro de rango).
    v_coords_ok := p_lat is not null and p_lng is not null
                   and p_lat between -90 and 90 and p_lng between -180 and 180;

    -- 021: con tramos activos las coordenadas son obligatorias; si vinieron
    -- pero son invalidas (una sola, o fuera de rango) tambien se rechaza.
    if (v_hay_tramos and not v_coords_ok)
       or ((p_lat is not null or p_lng is not null) and not v_coords_ok) then
      raise exception 'Elegí una dirección del buscador para calcular el envío.';
    end if;

    if v_coords_ok then
      v_lat0 := (v_suc_env ->> 'lat')::numeric;
      v_lng0 := (v_suc_env ->> 'lng')::numeric;

      -- Distancia en linea recta (haversine) desde la sucursal, en metros.
      v_metros := 2 * 6371000 * asin(sqrt(least(1,
          power(sin(radians(p_lat - v_lat0) / 2), 2)
        + cos(radians(v_lat0)) * cos(radians(p_lat))
          * power(sin(radians(p_lng - v_lng0) / 2), 2))));

      -- 021: radio maximo de entrega (config_negocio 'envio_radio_max_km', default 30).
      select case when c.valor #>> '{}' ~ '^[0-9]+(\.[0-9]+)?$'
                  then (c.valor #>> '{}')::numeric end
        into v_radio_km
        from public.config_negocio c where c.clave = 'envio_radio_max_km';
      if v_radio_km is null or v_radio_km <= 0 then v_radio_km := 30; end if;
      if v_metros > v_radio_km * 1000 then
        raise exception 'La dirección queda fuera de la zona de entrega (máximo % km de la sucursal).',
          trim_scale(v_radio_km)::text;
      end if;
    end if;

    -- Tramos por cuadras (distancia en linea recta, redondeada hacia arriba)
    if v_hay_tramos and v_coords_ok then
      select coalesce(nullif(c.valor #>> '{}', '')::numeric, 100) into v_mpc
        from public.config_negocio c where c.clave = 'metros_por_cuadra';
      if v_mpc is null or v_mpc <= 0 then v_mpc := 100; end if;

      v_cuadras := ceil(v_metros / v_mpc::double precision)::integer;

      select t.costo into v_costo_tramo
        from public.tramos_envio t
       where t.activa
         and (t.sucursal_id = v_ref or t.sucursal_id is null)
         and v_cuadras between t.desde_cuadras and t.hasta_cuadras
       order by (t.sucursal_id is null), t.desde_cuadras
       limit 1;
      if found then
        v_envio := v_costo_tramo;
      end if;
    end if;
  end if;

  return jsonb_build_object(
    'items', v_items_snap,
    'subtotal', v_subtotal,
    'descuento', v_descuento,
    'costo_envio', v_envio,
    'total', v_subtotal - v_descuento + v_envio,
    'zona_envio', v_zona,
    'porcentaje_pago', v_pct);
end;
$$;

comment on function public.pm_calcular_pedido(text, text, text, jsonb, text, numeric, numeric) is
  'Calcula el pedido en el servidor. Rechaza agotados (046); en delivery con tramos exige coordenadas validas (021). Envio desde la sucursal de referencia (040).';

-- 7. Producto de regalo de fidelidad (019; solo cambia el chequeo) -------------
create or replace function public.pm_fidelidad_item_regalo(
  p_producto_id text,
  p_sucursal_id text
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_productos jsonb;
  v_prod jsonb;
  v_var jsonb;
  v_var_snap jsonb := null;
  v_estado text;    -- 046: null = disponible, 'hoy' o 'indefinido'
begin
  select contenido -> 'productos' into v_productos from public.carta where id = 1;
  if v_productos is null or jsonb_typeof(v_productos) <> 'array' then
    raise exception 'La carta no está disponible en este momento.';
  end if;

  select e.value into v_prod
    from jsonb_array_elements(v_productos) as e(value)
   where e.value ->> 'id' = p_producto_id
   limit 1;
  if v_prod is null then
    raise exception 'El producto del premio ya no existe en la carta.';
  end if;

  v_estado := public.pm_agotado_estado(v_prod, v_productos, p_sucursal_id);
  if v_estado = 'hoy' then
    raise exception '"%" está agotado por hoy.', v_prod ->> 'nombre';
  elsif v_estado is not null then
    raise exception '"%" está agotado.', v_prod ->> 'nombre';
  end if;

  if not coalesce((v_prod -> 'sucursales') ? p_sucursal_id, false) then
    raise exception '"%" no está disponible en esta sucursal.', v_prod ->> 'nombre';
  end if;

  -- Variacion obligatoria (ej. Cheeseburger): se regala la SIMPLE, o en su
  -- defecto la primera opcion de precio 0.
  if jsonb_typeof(v_prod -> 'variaciones' -> 'opciones') = 'array' then
    select e.value into v_var
      from jsonb_array_elements(v_prod -> 'variaciones' -> 'opciones') as e(value)
     where upper(btrim(e.value ->> 'nombre')) = 'SIMPLE'
     limit 1;
    if v_var is null then
      select e.value into v_var
        from jsonb_array_elements(v_prod -> 'variaciones' -> 'opciones') as e(value)
       where coalesce((e.value ->> 'precio')::numeric, 0) = 0
       limit 1;
    end if;
    if v_var is not null then
      v_var_snap := jsonb_build_object('id', v_var ->> 'id', 'nombre', v_var ->> 'nombre');
    end if;
  end if;

  return jsonb_build_object(
    'producto_id', v_prod ->> 'id',
    'nombre', v_prod ->> 'nombre',
    'categoria', coalesce(v_prod ->> 'categoria', ''),
    'precio_regular', 0,
    'precio_base', 0,
    'en_oferta', false,
    'variacion', v_var_snap,
    'adicionales', '[]'::jsonb,
    'cantidad', 1,
    'precio_unitario', 0,
    'subtotal', 0,
    'regalo', true);
end;
$$;

-- 8. "incluye" en los dos combos actuales --------------------------------------
-- No pisa un "incluye" ya cargado. Gaseosa y papas quedan afuera a proposito.
do $$
declare
  v_contenido jsonb;
  v_prods jsonb;
  v_res jsonb;
  v_mapa constant jsonb := '{
    "promo_combo_2_cheeseburger": ["burger_cheeseburger"],
    "promo_combo_pizza_lomo": ["pizza_muzzarella", "lomo_comun"]
  }'::jsonb;
  v_falta text;
begin
  select contenido into v_contenido from public.carta where id = 1 for update;
  v_prods := v_contenido -> 'productos';

  select string_agg(i.id, ', ') into v_falta
    from jsonb_each(v_mapa) m,
         jsonb_array_elements_text(m.value) as i(id)
   where not exists (
     select 1 from jsonb_array_elements(v_prods) e(value) where e.value ->> 'id' = i.id);
  if v_falta is not null then
    raise exception 'Faltan productos en la carta: %. No se cambio nada.', v_falta;
  end if;

  select jsonb_agg(
           case when v_mapa ? (e.value ->> 'id') and not (e.value ? 'incluye')
                then e.value || jsonb_build_object('incluye', v_mapa -> (e.value ->> 'id'))
                else e.value end
           order by e.ord)
    into v_res
    from jsonb_array_elements(v_prods) with ordinality as e(value, ord);

  if v_res is distinct from v_prods then
    update public.carta
       set contenido = jsonb_set(v_contenido, '{productos}', v_res, true),
           updated_at = now()
     where id = 1;
  end if;
end;
$$;

notify pgrst, 'reload schema';

commit;

-- ============================================================================
-- VERIFICACION (despues de aplicar; no cambia nada)
--
-- 1) Promos y lo que incluyen (tienen que ser los dos combos con sus ids):
--      select p ->> 'id' as id, p ->> 'nombre' as nombre, p -> 'incluye' as incluye
--        from public.carta c, jsonb_array_elements(c.contenido -> 'productos') p
--       where c.id = 1 and p ->> 'categoria' = 'promo';
--
-- 2) Las 06:00: las tres primeras dan 27/12 06:00 y la ultima 28/12 06:00.
--      select t, public.pm_proximo_0600(t::timestamptz)
--               at time zone 'America/Argentina/Buenos_Aires' as vuelve
--        from unnest(array['2026-12-26 23:00-03', '2026-12-27 02:00-03',
--                          '2026-12-27 05:59-03', '2026-12-27 06:00-03']) t;
--
-- 3) Agotado de prueba, sin pedidos y sin que lo vea nadie (rollback):
--      begin;
--      insert into public.agotados_sucursal (producto_id, sucursal_id, hasta)
--      values ('pizza_muzzarella', 'intendente-lascano', now() + interval '1 minute')
--      on conflict (producto_id, sucursal_id) do update set hasta = excluded.hasta;
--      -- Tienen que salir: entera, media y combo pizza + lomo, con por_hoy true
--      select p ->> 'id' as id, p ->> 'agotado_por_hoy' as por_hoy
--        from jsonb_array_elements(
--               public.carta_por_sucursal('intendente-lascano') -> 'productos') p
--       where p ? 'agotado_por_hoy';
--      rollback;
--
-- 4) El servidor rechaza: correr entero; tiene que terminar en el error
--    "1/2 MUZZARELLA" está agotado por hoy.  (el error ya deshace todo)
--      begin;
--      insert into public.agotados_sucursal (producto_id, sucursal_id, hasta)
--      values ('pizza_muzzarella', 'intendente-lascano', now() + interval '1 minute')
--      on conflict (producto_id, sucursal_id) do update set hasta = excluded.hasta;
--      select public.pm_calcular_pedido('intendente-lascano', 'retiro', 'efectivo',
--        '[{"producto_id":"pizza_media_muzzarella","cantidad":1}]'::jsonb);
--      rollback;
--    Si dice "El medio de pago no es válido", usar una clave de:
--      select valor from public.config_negocio where clave = 'descuentos_pago';
--
-- 5) Vencido no cuenta (mismo bloque que 3 con now() - interval '1 minute'):
--    no tiene que salir ninguna fila.
--
-- 6) Permisos: igual que antes en las tres; marcar_agotado sin anon:
--      select has_function_privilege('anon', 'public.marcar_agotado(text,text,text)', 'execute'),
--             has_function_privilege('authenticated', 'public.marcar_agotado(text,text,text)', 'execute');
--    -> false, true
--
-- ============================================================================
-- VUELTA ATRAS (manual, en este orden)
--   1. Volver a publicar el frontend anterior, si ya se habia publicado.
--   2. Ejecutar funciones-antes-046.sql (create or replace; conserva permisos).
--   3. Recien despues:
--        delete from public.agotados_sucursal where hasta is not null;
--        -- (si no, los "por hoy" quedarian agotados para siempre)
--        drop function if exists public.marcar_agotado(text, text, text);
--        drop function if exists public.pm_agotado_estado(jsonb, jsonb, text);
--        drop function if exists public.pm_proximo_0600(timestamptz);
--        alter table public.agotados_sucursal drop column if exists hasta;
--   4. "incluye" es inofensivo sin el paso 2. Para quitarlo:
--        update public.carta set contenido = jsonb_set(contenido, '{productos}',
--          (select jsonb_agg(p.value - 'incluye' order by p.ord)
--             from jsonb_array_elements(contenido -> 'productos') with ordinality p(value, ord))),
--          updated_at = now()
--        where id = 1;
-- ============================================================================
