-- ============================================================================
-- 040_envio_desde_lascano.sql
-- El costo de envio se mide siempre desde Int. Lascano (ambas sucursales)
-- ============================================================================
-- ANTES DE APLICAR: hacer un BACKUP de la base (Supabase > Database > Backups,
-- o pg_dump). Esta migracion recrea una funcion de dinero (pm_calcular_pedido).
--
-- Prerrequisitos (ya aplicadas): 013 (sucursales_coords), 015 (cotizar_envio),
-- 021 (pm_calcular_pedido vigente). No se modifica ninguna migracion anterior.
--
-- Regla: la distancia, el tramo, la zona y el radio maximo del envio se miden
-- desde la sucursal de referencia (config 'envio_sucursal_referencia',
-- por defecto intendente-lascano), elija el cliente la sucursal que elija.
-- El pedido sigue asignado a la sucursal elegida: ofertas, agotados y
-- disponibilidad siguen usando p_sucursal_id.
--
-- Que hace:
--   1. Config 'envio_sucursal_referencia' = "intendente-lascano" (no pisa
--      un valor existente).
--   2. pm_envio_sucursal_ref(): helper interno que devuelve la referencia
--      (si existe en sucursales_coords) o, si no, la sucursal elegida.
--   3. pm_calcular_pedido: copia exacta de la 021 cambiando SOLO el bloque de
--      envio (usa la referencia). Misma firma: crear_pedido y valida_cupon
--      siguen igual.
--   4. cotizar_envio_pedido(): cotizacion publica para el checkout, devuelve
--      lo mismo que cotizar_envio + 'medido_desde'.
--
-- NO toca cotizar_envio (015): los encargos de Navidad (039) la usan para
-- medir desde la sucursal mas cercana y quedan igual.
--
-- Idempotente: se puede correr mas de una vez.
-- ============================================================================

begin;

-- ----------------------------------------------------------------------------
-- 1. Sucursal de referencia para el envio
-- ----------------------------------------------------------------------------
-- Para cambiarla mas adelante (sin otra migracion):
--   update public.config_negocio set valor = '"maestro-quiroga"'::jsonb
--    where clave = 'envio_sucursal_referencia';
-- Si se borra la fila, cada sucursal vuelve a medir desde si misma.
insert into public.config_negocio (clave, valor)
values ('envio_sucursal_referencia', '"intendente-lascano"'::jsonb)
on conflict (clave) do nothing;

-- ----------------------------------------------------------------------------
-- 2. Helper interno: sucursal desde la que se mide el envio
-- ----------------------------------------------------------------------------
create or replace function public.pm_envio_sucursal_ref(p_sucursal_id text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select r.valor #>> '{}'
       from public.config_negocio r, public.config_negocio c
      where r.clave = 'envio_sucursal_referencia'
        and c.clave = 'sucursales_coords'
        and jsonb_typeof(r.valor) = 'string'
        and c.valor ? (r.valor #>> '{}')),
    p_sucursal_id);
$$;

revoke all on function public.pm_envio_sucursal_ref(text) from public, anon, authenticated;

comment on function public.pm_envio_sucursal_ref(text) is
  'Sucursal desde la que se mide el envio: config envio_sucursal_referencia si existe en sucursales_coords; si no, la elegida (040).';

-- ----------------------------------------------------------------------------
-- 3. pm_calcular_pedido (021) con el envio medido desde la referencia
-- ----------------------------------------------------------------------------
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
  v_hoy text := to_char(timezone('America/Argentina/Buenos_Aires', now()), 'YYYY-MM-DD');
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

    if v_prod ->> 'agotado' = 'true'
       and (v_prod ->> 'agotado_hasta_nuevo_aviso' = 'true' or v_prod ->> 'agotado_fecha' = v_hoy) then
      raise exception '"%" está agotado.', v_prod ->> 'nombre';
    end if;

    -- Agotado manual para esta sucursal (independiente del agotado de la carta).
    if exists (
      select 1
      from public.agotados_sucursal a
      where a.producto_id = (v_prod ->> 'id')
        and a.sucursal_id = p_sucursal_id
    ) then
      raise exception '"%" está agotado en esta sucursal.', v_prod ->> 'nombre';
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

revoke all on function public.pm_calcular_pedido(text, text, text, jsonb, text, numeric, numeric)
  from public, anon, authenticated;

comment on function public.pm_calcular_pedido(text, text, text, jsonb, text, numeric, numeric) is
  'Calcula el pedido en el servidor. Rechaza agotados por sucursal; en delivery con tramos exige coordenadas validas dentro del radio maximo (021). El envio se mide desde la sucursal de referencia (040).';

-- ----------------------------------------------------------------------------
-- 4. Cotizacion publica del envio para el checkout
-- ----------------------------------------------------------------------------
-- Misma salida que cotizar_envio (costo_envio, cuadras, metros, por_distancia)
-- + medido_desde (id de la sucursal de referencia).
create or replace function public.cotizar_envio_pedido(
  p_sucursal_id text,
  p_lat numeric,
  p_lng numeric
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_ref text;
begin
  if not exists (
    select 1 from public.config_negocio c
     where c.clave = 'sucursales_coords' and c.valor ? p_sucursal_id
  ) then
    raise exception 'La sucursal no existe.';
  end if;

  v_ref := public.pm_envio_sucursal_ref(p_sucursal_id);
  return public.cotizar_envio(v_ref, p_lat, p_lng)
         || jsonb_build_object('medido_desde', v_ref);
end;
$$;

revoke all on function public.cotizar_envio_pedido(text, numeric, numeric)
  from public, anon, authenticated;
grant execute on function public.cotizar_envio_pedido(text, numeric, numeric)
  to anon, authenticated;

comment on function public.cotizar_envio_pedido(text, numeric, numeric) is
  'Cotiza el envio del checkout midiendo desde la sucursal de referencia (040). Devuelve lo de cotizar_envio + medido_desde.';

commit;

-- ----------------------------------------------------------------------------
-- 5. Verificacion (solo lectura; correr despues de aplicar)
-- ----------------------------------------------------------------------------
-- Esperado: las dos sucursales dan lo mismo en cada direccion, medido_desde =
-- intendente-lascano. Con los tramos de la 015 (0-15 $3000, 16-24 $4500,
-- 25+ $6000), aprox.:
--   Av. Ojo de Agua (-28.4807797, -65.8118914)  ~15 cuadras -> 3000
--   Centro, plaza 25 de Mayo (-28.4686, -65.7795) ~35 cuadras -> 6000
--   Maestro Quiroga (-28.4594712, -65.7846355)   ~31 cuadras -> 6000
--
-- select d.lugar, s.suc,
--        public.cotizar_envio_pedido(s.suc, d.lat, d.lng) as cotizacion
--   from (values
--          ('Ojo de Agua',     -28.4807797::numeric, -65.8118914::numeric),
--          ('Centro',          -28.4686::numeric,    -65.7795::numeric),
--          ('Maestro Quiroga', -28.4594712::numeric, -65.7846355::numeric)
--        ) as d(lugar, lat, lng)
--  cross join (values ('maestro-quiroga'), ('intendente-lascano')) as s(suc)
--  order by d.lugar, s.suc;
--
-- Referencia configurada:
-- select public.pm_envio_sucursal_ref('maestro-quiroga');  -- intendente-lascano
--
-- Permisos (anon/authenticated solo en cotizar_envio_pedido):
-- select p.proname, has_function_privilege('anon', p.oid, 'execute') as anon
--   from pg_proc p join pg_namespace n on n.oid = p.pronamespace
--  where n.nspname = 'public'
--    and p.proname in ('cotizar_envio_pedido', 'pm_envio_sucursal_ref', 'pm_calcular_pedido');
--
-- Los encargos siguen igual (sucursal mas cercana): cotizar_envio no cambio.

-- ----------------------------------------------------------------------------
-- 6. Rollback manual (comentado; no ejecutar sin backup)
-- ----------------------------------------------------------------------------
-- Volver pm_calcular_pedido a la version de la 021: re-ejecutar la seccion 1
-- de 021_seguridad_envio_estados.sql (el "create or replace function
-- public.pm_calcular_pedido" con su revoke y comment). Esa version no usa
-- pm_envio_sucursal_ref, asi que despues se pueden borrar las nuevas.
-- Antes de borrar cotizar_envio_pedido, volver main.js a llamar cotizar_envio.
--
-- begin;
--   -- >>> pegar aca la seccion 1 de la 021 (pm_calcular_pedido + revoke + comment)
--   drop function if exists public.cotizar_envio_pedido(text, numeric, numeric);
--   drop function if exists public.pm_envio_sucursal_ref(text);
--   delete from public.config_negocio where clave = 'envio_sucursal_referencia';
-- commit;
--
-- Rollback rapido sin tocar funciones (cada sucursal vuelve a medir desde si
-- misma, tambien en cotizar_envio_pedido):
--   delete from public.config_negocio where clave = 'envio_sucursal_referencia';
