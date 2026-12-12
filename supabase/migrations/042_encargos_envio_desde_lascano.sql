-- ============================================================================
-- 042_encargos_envio_desde_lascano.sql
-- El envio de los encargos se mide siempre desde Int. Lascano
-- ============================================================================
-- Prerrequisitos (ya aplicadas): 015 (cotizar_envio), 039 (encargos),
-- 040 (pm_envio_sucursal_ref). No modifica ninguna migracion anterior.
--
-- Que hace:
--   Recrea pm_encargo_calcular (039) cambiando SOLO la medicion de distancia:
--   antes, la sucursal mas cercana de 'sucursales_coords'; ahora, la misma
--   referencia que usa la 040: pm_envio_sucursal_ref (config
--   'envio_sucursal_referencia'), o 'intendente-lascano' si no estuviera.
--   Misma firma: cotizar_encargo y crear_encargo quedan igual.
--
-- Efecto en precios: quien este a mas de 'cuadras_cerca' de Lascano paga
--   'envio_lejos' (el centro incluido). Los encargos ya creados no cambian.
--
-- Si Lascano dejara de calcular cuadras (zona sin tramos), el envio a domicilio
-- sigue dando "No pudimos calcular el envio", igual que antes.
--
-- ANTES DE APLICAR
--   1. BACKUP de la base (Supabase > Database > Backups, o pg_dump).
--   2. Guardar la definicion viva y compararla con la de la 039:
--        select pg_get_functiondef(
--          'public.pm_encargo_calcular(jsonb,text,numeric,numeric)'::regprocedure);
--      Si difiere, no aplicar.
--
-- Idempotente: se puede correr mas de una vez.
-- ============================================================================

begin;

create or replace function public.pm_encargo_calcular(
  p_items jsonb,
  p_modalidad text,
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
  v_cfg jsonb;
  v_item record;
  v_prod jsonb;
  v_opc jsonb;
  v_cant integer;
  v_precio numeric;
  v_items jsonb := '[]'::jsonb;
  v_total numeric := 0;
  v_sena numeric;
  v_envio numeric := 0;
  v_cuadras integer;
begin
  select valor into v_cfg from public.config_negocio where clave = 'encargos_navidad';
  if v_cfg is null then
    raise exception 'Los encargos no están disponibles.';
  end if;
  if p_modalidad is null or p_modalidad not in ('delivery', 'retiro') then
    raise exception 'Elegí delivery o retiro.';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array'
     or jsonb_array_length(p_items) not between 1 and 20 then
    raise exception 'El encargo está vacío.';
  end if;
  -- Un renglon por producto: si no, se saltea el limite de unidades.
  if (select count(*) <> count(distinct e.value ->> 'id')
        from jsonb_array_elements(p_items) as e(value)) then
    raise exception 'Hay un producto repetido en el encargo.';
  end if;

  for v_item in
    select e.value ->> 'id' as id, e.value ->> 'cantidad' as cantidad
      from jsonb_array_elements(p_items) as e(value)
  loop
    if coalesce(v_item.cantidad, '') !~ '^[0-9]{1,2}$' then
      raise exception 'Cantidad no válida.';
    end if;
    v_cant := v_item.cantidad::integer;
    if v_cant not between 1 and 20 then
      raise exception 'Podés encargar hasta 20 unidades de cada producto.';
    end if;

    select p.value, o.value into v_prod, v_opc
      from jsonb_array_elements(v_cfg -> 'productos') as p(value)
     cross join lateral jsonb_array_elements(p.value -> 'opciones') as o(value)
     where o.value ->> 'id' = v_item.id
     limit 1;
    if not found then
      raise exception 'Un producto del encargo ya no está disponible.';
    end if;
    if (v_opc ->> 'cupo') is not null
       and public.pm_encargo_reservado(v_item.id) + v_cant > (v_opc ->> 'cupo')::integer then
      raise exception 'No nos quedan tantas unidades de %.',
        btrim((v_prod ->> 'nombre') || ' ' || coalesce(v_opc ->> 'etiqueta', ''));
    end if;

    v_precio := (v_opc ->> 'precio')::numeric;
    v_total := v_total + v_precio * v_cant;
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'id', v_item.id,
      'nombre', btrim((v_prod ->> 'nombre') || ' ' || coalesce(v_opc ->> 'etiqueta', '')),
      'precio_unitario', v_precio,
      'cantidad', v_cant,
      'subtotal', v_precio * v_cant));
  end loop;

  v_sena := round(v_total * coalesce((v_cfg ->> 'sena_porcentaje')::numeric, 40) / 100);

  if p_modalidad = 'delivery' then
    if p_lat is null or p_lng is null
       or p_lat not between -90 and 90 or p_lng not between -180 and 180 then
      raise exception 'Marcá en el mapa dónde entregamos.';
    end if;
    -- 042: siempre desde la referencia de la 040 (Int. Lascano). Sin limite de
    -- radio: cuanto mas lejos, mas cuadras, y cae en envio_lejos.
    v_cuadras := (public.cotizar_envio(
      coalesce(public.pm_envio_sucursal_ref(null), 'intendente-lascano'),
      p_lat, p_lng) ->> 'cuadras')::integer;
    if v_cuadras is null then
      raise exception 'No pudimos calcular el envío. Escribinos por WhatsApp.';
    end if;
    v_envio := case when v_cuadras <= (v_cfg ->> 'cuadras_cerca')::integer
                    then (v_cfg ->> 'envio_cerca')::numeric
                    else (v_cfg ->> 'envio_lejos')::numeric end;
  end if;

  return jsonb_build_object(
    'items', v_items,
    'total_productos', v_total,
    'sena', v_sena,
    'costo_envio', v_envio,
    'saldo', v_total - v_sena + v_envio,
    'cuadras', v_cuadras);
end;
$$;

revoke all on function public.pm_encargo_calcular(jsonb, text, numeric, numeric)
  from public, anon, authenticated;

comment on function public.pm_encargo_calcular(jsonb, text, numeric, numeric) is
  'Precios, sena y envio de un encargo. El envio se mide desde la sucursal de referencia (042).';

commit;

-- ----------------------------------------------------------------------------
-- Verificacion (solo lectura; correr despues de aplicar)
-- ----------------------------------------------------------------------------
-- Usa la primera opcion sin cupo de la config. Esperado: en las tres filas
-- costo_envio = esperado y medido_desde = intendente-lascano. Con los valores
-- iniciales (15 cuadras, 3000 / 4000):
--   Cerca de Lascano   ~3 cuadras -> envio_cerca (3000)
--   Centro            ~35 cuadras -> envio_lejos (4000)
--   Muy lejos        ~370 cuadras -> envio_lejos (4000), sin error
--
-- with cfg as (
--   select valor as v from public.config_negocio where clave = 'encargos_navidad'
-- ), item as (
--   select jsonb_build_array(jsonb_build_object('id', o.value ->> 'id', 'cantidad', 1)) as items
--     from cfg,
--          jsonb_array_elements(cfg.v -> 'productos') as p(value),
--          jsonb_array_elements(p.value -> 'opciones') as o(value)
--    where (o.value ->> 'cupo') is null
--    limit 1
-- ), casos(lugar, lat, lng) as (
--   values ('1 Cerca de Lascano', -28.4700::numeric, -65.8149::numeric),
--          ('2 Centro',           -28.4686::numeric, -65.7795::numeric),
--          ('3 Muy lejos',        -28.8000::numeric, -65.8000::numeric)
-- ), r as (
--   select c.lugar,
--          public.cotizar_envio_pedido('intendente-lascano', c.lat, c.lng) as envio,
--          public.cotizar_encargo(item.items, 'delivery', c.lat, c.lng) as encargo
--     from casos c, item
-- )
-- select r.lugar,
--        r.envio ->> 'medido_desde' as medido_desde,
--        (r.envio ->> 'cuadras')::int as cuadras,
--        (r.encargo ->> 'costo_envio')::numeric as costo_envio,
--        case when (r.envio ->> 'cuadras')::int <= (cfg.v ->> 'cuadras_cerca')::int
--             then (cfg.v ->> 'envio_cerca')::numeric
--             else (cfg.v ->> 'envio_lejos')::numeric end as esperado
--   from r, cfg
--  order by r.lugar;

-- ----------------------------------------------------------------------------
-- Como revertir: la funcion anterior (039, seccion 3b). Descomentar y correr.
-- ----------------------------------------------------------------------------
-- begin;
--
-- create or replace function public.pm_encargo_calcular(
--   p_items jsonb,
--   p_modalidad text,
--   p_lat numeric,
--   p_lng numeric
-- )
-- returns jsonb
-- language plpgsql
-- stable
-- security definer
-- set search_path = ''
-- as $$
-- declare
--   v_cfg jsonb;
--   v_item record;
--   v_prod jsonb;
--   v_opc jsonb;
--   v_cant integer;
--   v_precio numeric;
--   v_items jsonb := '[]'::jsonb;
--   v_total numeric := 0;
--   v_sena numeric;
--   v_envio numeric := 0;
--   v_cuadras integer;
--   v_c integer;
--   v_suc text;
-- begin
--   select valor into v_cfg from public.config_negocio where clave = 'encargos_navidad';
--   if v_cfg is null then
--     raise exception 'Los encargos no están disponibles.';
--   end if;
--   if p_modalidad is null or p_modalidad not in ('delivery', 'retiro') then
--     raise exception 'Elegí delivery o retiro.';
--   end if;
--   if p_items is null or jsonb_typeof(p_items) <> 'array'
--      or jsonb_array_length(p_items) not between 1 and 20 then
--     raise exception 'El encargo está vacío.';
--   end if;
--   -- Un renglon por producto: si no, se saltea el limite de unidades.
--   if (select count(*) <> count(distinct e.value ->> 'id')
--         from jsonb_array_elements(p_items) as e(value)) then
--     raise exception 'Hay un producto repetido en el encargo.';
--   end if;
--
--   for v_item in
--     select e.value ->> 'id' as id, e.value ->> 'cantidad' as cantidad
--       from jsonb_array_elements(p_items) as e(value)
--   loop
--     if coalesce(v_item.cantidad, '') !~ '^[0-9]{1,2}$' then
--       raise exception 'Cantidad no válida.';
--     end if;
--     v_cant := v_item.cantidad::integer;
--     if v_cant not between 1 and 20 then
--       raise exception 'Podés encargar hasta 20 unidades de cada producto.';
--     end if;
--
--     select p.value, o.value into v_prod, v_opc
--       from jsonb_array_elements(v_cfg -> 'productos') as p(value)
--      cross join lateral jsonb_array_elements(p.value -> 'opciones') as o(value)
--      where o.value ->> 'id' = v_item.id
--      limit 1;
--     if not found then
--       raise exception 'Un producto del encargo ya no está disponible.';
--     end if;
--     if (v_opc ->> 'cupo') is not null
--        and public.pm_encargo_reservado(v_item.id) + v_cant > (v_opc ->> 'cupo')::integer then
--       raise exception 'No nos quedan tantas unidades de %.',
--         btrim((v_prod ->> 'nombre') || ' ' || coalesce(v_opc ->> 'etiqueta', ''));
--     end if;
--
--     v_precio := (v_opc ->> 'precio')::numeric;
--     v_total := v_total + v_precio * v_cant;
--     v_items := v_items || jsonb_build_array(jsonb_build_object(
--       'id', v_item.id,
--       'nombre', btrim((v_prod ->> 'nombre') || ' ' || coalesce(v_opc ->> 'etiqueta', '')),
--       'precio_unitario', v_precio,
--       'cantidad', v_cant,
--       'subtotal', v_precio * v_cant));
--   end loop;
--
--   v_sena := round(v_total * coalesce((v_cfg ->> 'sena_porcentaje')::numeric, 40) / 100);
--
--   if p_modalidad = 'delivery' then
--     if p_lat is null or p_lng is null
--        or p_lat not between -90 and 90 or p_lng not between -180 and 180 then
--       raise exception 'Marcá en el mapa dónde entregamos.';
--     end if;
--     for v_suc in
--       select k from public.config_negocio c,
--              lateral jsonb_object_keys(c.valor) as k
--        where c.clave = 'sucursales_coords'
--     loop
--       v_c := (public.cotizar_envio(v_suc, p_lat, p_lng) ->> 'cuadras')::integer;
--       v_cuadras := least(coalesce(v_cuadras, v_c), coalesce(v_c, v_cuadras));
--     end loop;
--     if v_cuadras is null then
--       raise exception 'No pudimos calcular el envío. Escribinos por WhatsApp.';
--     end if;
--     v_envio := case when v_cuadras <= (v_cfg ->> 'cuadras_cerca')::integer
--                     then (v_cfg ->> 'envio_cerca')::numeric
--                     else (v_cfg ->> 'envio_lejos')::numeric end;
--   end if;
--
--   return jsonb_build_object(
--     'items', v_items,
--     'total_productos', v_total,
--     'sena', v_sena,
--     'costo_envio', v_envio,
--     'saldo', v_total - v_sena + v_envio,
--     'cuadras', v_cuadras);
-- end;
-- $$;
--
-- revoke all on function public.pm_encargo_calcular(jsonb, text, numeric, numeric)
--   from public, anon, authenticated;
--
-- commit;
