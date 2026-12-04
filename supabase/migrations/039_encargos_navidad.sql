-- ============================================================================
-- 039_encargos_navidad.sql
-- Encargos de Navidad: apartado propio, con seña y entrega el 24/12.
-- ============================================================================
-- ANTES DE APLICAR: hacer un BACKUP COMPLETO de la base. Esta migracion
-- REEMPLAZA pm_validar_cupon (funcion de dinero; misma firma y permisos).
--
-- Prerrequisitos (ya aplicadas): 010/011 (config_negocio), 015 (cotizar_envio),
-- 017 (es_dueno y escritura de config_negocio solo para el dueño), 023
-- (pm_normalizar_telefono, pm_validar_cupon), 019 (pm_fidelidad_config), 031
-- (fidelidad por medios puntos). No depende de la 038 (el tema navideño es independiente).
--
-- Que hace:
--   1. Fila config_negocio 'encargos_navidad' (apagado, WhatsApp vacio) con
--      productos, precios, cierre, entrega y envio. No pisa si ya existe.
--   2. Tabla encargos (RLS: solo el dueño lee y cambia estado / seña).
--   3. encargos_estado(), cotizar_encargo() y crear_encargo() (publicas):
--      precios, seña, envio, cierre y cupo se resuelven SOLO en el servidor.
--      Cupo opcional por producto vendible (cada opcion, ej. vitel 1 kg):
--      cuenta las unidades de encargos no cancelados. Sin "cupo" = sin limite.
--   4. Fidelidad: al pasar a 'entregado' suma un punto, una sola vez.
--   5. pm_validar_cupon: un encargo no cancelado cuenta como compra previa
--      (cupones de primera compra, ej. PIEDRAMORA).
--
-- Sin cupones, sin premios y sin contadores de clientes para los encargos.
-- No toca pedidos, crear_pedido ni pm_calcular_pedido.
-- Idempotente: se puede ejecutar mas de una vez.
-- ============================================================================

begin;

do $$
begin
  if to_regprocedure('public.cotizar_envio(text, numeric, numeric)') is null
     or to_regprocedure('public.es_dueno()') is null
     or to_regprocedure('public.pm_normalizar_telefono(text)') is null
     or to_regprocedure('public.pm_fidelidad_config()') is null
     or to_regprocedure('public.pm_fidelidad_premiar(text, integer, integer, uuid, jsonb)') is null then
    raise exception '039: faltan funciones de 015/017/019/023/031.';
  end if;
end
$$;

-- ----------------------------------------------------------------------------
-- 1. Configuracion (la edita el dueño desde el admin)
--    cierre: fecha y hora de Argentina; se puede encargar hasta ese minuto.
--    cupo (en cada opcion, lo carga el dueño): unidades maximas; ausente o
--    null = sin limite.
-- ----------------------------------------------------------------------------
insert into public.config_negocio (clave, valor)
values ('encargos_navidad', '{
  "activo": false,
  "cierre": "2026-12-20T23:59",
  "entrega": "2026-12-24",
  "whatsapp": "",
  "sena_porcentaje": 40,
  "envio_cerca": 3000,
  "envio_lejos": 4000,
  "cuadras_cerca": 15,
  "productos": [
    {"id": "arrollado", "nombre": "Arrollado de pollo",
     "descripcion": "Arrollado de pollo salado", "foto": "assets/NAVIDAD/pollo.webp",
     "opciones": [{"id": "arrollado", "etiqueta": "", "precio": 40000}]},
    {"id": "vitel", "nombre": "Vitel toné",
     "descripcion": "Vitel toné de 1 kg o de medio kilo", "foto": "assets/NAVIDAD/vitel.webp",
     "opciones": [{"id": "vitel_1kg", "etiqueta": "1 kg", "precio": 45000},
                  {"id": "vitel_medio", "etiqueta": "Medio kilo", "precio": 23000}]},
    {"id": "miga", "nombre": "Sándwiches de miga",
     "descripcion": "Sándwiches de miga surtidos, paquete de 10", "foto": "assets/NAVIDAD/miga.webp",
     "opciones": [{"id": "miga_10", "etiqueta": "", "precio": 35000}]},
    {"id": "pebetes", "nombre": "Pebetes",
     "descripcion": "Pebetes, paquete de 10", "foto": "assets/NAVIDAD/pebetes.webp",
     "opciones": [{"id": "pebetes_10", "etiqueta": "", "precio": 23000}]}
  ]
}'::jsonb)
on conflict (clave) do nothing;

-- ----------------------------------------------------------------------------
-- 2. Tabla de encargos
-- ----------------------------------------------------------------------------
create sequence if not exists public.pm_encargo_numero_seq as bigint start with 1;
revoke all on sequence public.pm_encargo_numero_seq from anon, authenticated;

create table if not exists public.encargos (
  id uuid primary key default gen_random_uuid(),
  numero text not null unique,
  created_at timestamptz not null default now(),
  estado text not null default 'pendiente',
  modalidad text not null,
  cliente_nombre text not null,
  cliente_telefono text not null,
  direccion text,
  lat numeric(10, 7),
  lng numeric(10, 7),
  cuadras integer,
  notas text,
  items jsonb not null,
  total_productos numeric(12, 2) not null,
  sena numeric(12, 2) not null,
  costo_envio numeric(12, 2) not null default 0,
  saldo numeric(12, 2) not null,
  fecha_entrega date not null,
  sena_pagada boolean not null default false,
  sena_pagada_en timestamptz,
  fidelidad_contado boolean not null default false,
  idempotency_key uuid unique,

  constraint encargos_estado_chk
    check (estado in ('pendiente', 'confirmado', 'entregado', 'cancelado')),
  constraint encargos_modalidad_chk check (modalidad in ('delivery', 'retiro')),
  constraint encargos_nombre_chk check (char_length(btrim(cliente_nombre)) between 2 and 80),
  constraint encargos_telefono_chk check (cliente_telefono ~ '^[0-9]{10}$'),
  constraint encargos_direccion_chk check (
    modalidad <> 'delivery'
    or (direccion is not null and char_length(direccion) <= 300
        and lat is not null and lng is not null)),
  constraint encargos_notas_chk check (notas is null or char_length(notas) <= 500),
  constraint encargos_items_chk check (jsonb_typeof(items) = 'array'),
  constraint encargos_montos_chk check (
    total_productos > 0 and sena >= 0 and sena <= total_productos
    and costo_envio >= 0 and saldo = total_productos - sena + costo_envio)
);

create index if not exists encargos_telefono_idx on public.encargos (cliente_telefono);
create index if not exists encargos_created_at_idx on public.encargos (created_at desc);

alter table public.encargos enable row level security;
revoke all on public.encargos from anon, authenticated;
grant select on public.encargos to authenticated;
grant update (estado, sena_pagada) on public.encargos to authenticated;

drop policy if exists "Encargos lectura dueno" on public.encargos;
create policy "Encargos lectura dueno" on public.encargos
  for select to authenticated using (public.es_dueno());

drop policy if exists "Encargos edicion dueno" on public.encargos;
create policy "Encargos edicion dueno" on public.encargos
  for update to authenticated
  using (public.es_dueno()) with check (public.es_dueno());

do $$
begin
  if not exists (select 1 from pg_publication_tables
                  where pubname = 'supabase_realtime' and schemaname = 'public'
                    and tablename = 'encargos') then
    alter publication supabase_realtime add table public.encargos;
  end if;
end $$;

-- Unidades ya reservadas de una opcion (encargos no cancelados). Interna.
create or replace function public.pm_encargo_reservado(p_opcion_id text)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(sum((i.value ->> 'cantidad')::integer), 0)::integer
    from public.encargos e
   cross join lateral jsonb_array_elements(e.items) as i(value)
   where e.estado <> 'cancelado'
     and i.value ->> 'id' = p_opcion_id;
$$;

revoke all on function public.pm_encargo_reservado(text) from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- 3a. Estado publico del apartado
-- ----------------------------------------------------------------------------
create or replace function public.encargos_estado()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_cfg jsonb;
  v_hasta timestamptz;
  v_productos jsonb;
begin
  select valor into v_cfg from public.config_negocio where clave = 'encargos_navidad';
  if v_cfg is null then
    return jsonb_build_object('activo', false, 'abierto', false);
  end if;
  begin
    -- Hasta el final del minuto del cierre, hora de Argentina.
    v_hasta := ((v_cfg ->> 'cierre')::timestamp + interval '1 minute')
               at time zone 'America/Argentina/Buenos_Aires';
  exception when others then
    v_hasta := null;
  end;

  -- Cada opcion sale con "agotado" (cupo completo).
  select jsonb_agg(p.value || jsonb_build_object('opciones', (
           select jsonb_agg(o.value || jsonb_build_object('agotado', coalesce(
                    public.pm_encargo_reservado(o.value ->> 'id')
                      >= (o.value ->> 'cupo')::integer, false)) order by o.n)
             from jsonb_array_elements(p.value -> 'opciones') with ordinality as o(value, n)
         )) order by p.n)
    into v_productos
    from jsonb_array_elements(v_cfg -> 'productos') with ordinality as p(value, n);

  return jsonb_build_object(
    'activo', coalesce(v_cfg ->> 'activo', 'false') = 'true',
    'abierto', coalesce(v_cfg ->> 'activo', 'false') = 'true'
               and v_hasta is not null and now() < v_hasta,
    'cierre', v_cfg ->> 'cierre',
    'entrega', v_cfg ->> 'entrega',
    'whatsapp', regexp_replace(coalesce(v_cfg ->> 'whatsapp', ''), '\D', '', 'g'),
    'sena_porcentaje', v_cfg -> 'sena_porcentaje',
    'productos', v_productos);
end;
$$;

revoke all on function public.encargos_estado() from public, anon, authenticated;
grant execute on function public.encargos_estado() to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 3b. Calculo (interno): unica fuente de precios, seña y envio
--     p_items = [{"id": "vitel_1kg", "cantidad": 1}, ...]
--     Envio: distancia a la sucursal mas cercana usando cotizar_envio (015);
--     hasta cuadras_cerca = envio_cerca, mas lejos = envio_lejos.
-- ----------------------------------------------------------------------------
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
  v_c integer;
  v_suc text;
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
    for v_suc in
      select k from public.config_negocio c,
             lateral jsonb_object_keys(c.valor) as k
       where c.clave = 'sucursales_coords'
    loop
      v_c := (public.cotizar_envio(v_suc, p_lat, p_lng) ->> 'cuadras')::integer;
      v_cuadras := least(coalesce(v_cuadras, v_c), coalesce(v_c, v_cuadras));
    end loop;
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

create or replace function public.cotizar_encargo(
  p_items jsonb,
  p_modalidad text,
  p_lat numeric default null,
  p_lng numeric default null
)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select public.pm_encargo_calcular(p_items, p_modalidad, p_lat, p_lng) - 'cuadras';
$$;

revoke all on function public.cotizar_encargo(jsonb, text, numeric, numeric)
  from public, anon, authenticated;
grant execute on function public.cotizar_encargo(jsonb, text, numeric, numeric)
  to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 3c. Alta del encargo
-- ----------------------------------------------------------------------------
create or replace function public.pm_encargo_resultado(p public.encargos)
returns jsonb
language sql
immutable
set search_path = ''
as $$
  select jsonb_build_object(
    'id', p.id, 'numero', p.numero, 'modalidad', p.modalidad, 'items', p.items,
    'total_productos', p.total_productos, 'sena', p.sena,
    'costo_envio', p.costo_envio, 'saldo', p.saldo,
    'fecha_entrega', p.fecha_entrega);
$$;

revoke all on function public.pm_encargo_resultado(public.encargos)
  from public, anon, authenticated;

create or replace function public.crear_encargo(
  p_cliente_nombre text,
  p_cliente_telefono text,
  p_items jsonb,
  p_modalidad text,
  p_direccion text default null,
  p_lat numeric default null,
  p_lng numeric default null,
  p_notas text default null,
  p_idempotency_key uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_enc public.encargos%rowtype;
  v_estado jsonb;
  v_calc jsonb;
  v_nombre text;
  v_tel text;
  v_dir text;
  v_lat numeric;
  v_lng numeric;
begin
  if p_idempotency_key is not null then
    select * into v_enc from public.encargos where idempotency_key = p_idempotency_key;
    if found then
      return public.pm_encargo_resultado(v_enc);
    end if;
  end if;

  v_estado := public.encargos_estado();
  if not (v_estado ->> 'abierto')::boolean then
    raise exception 'Los encargos de Navidad están cerrados.';
  end if;
  if char_length(coalesce(v_estado ->> 'whatsapp', '')) < 10 then
    raise exception 'Todavía no estamos recibiendo encargos.';
  end if;

  v_nombre := btrim(coalesce(p_cliente_nombre, ''));
  if char_length(v_nombre) not between 2 and 80 then
    raise exception 'Ingresá tu nombre.';
  end if;
  v_tel := public.pm_normalizar_telefono(p_cliente_telefono);
  if v_tel is null then
    raise exception 'Ingresá código de área y número, sin 0 ni 15 (ej. 3834818271).';
  end if;

  if p_modalidad = 'delivery' then
    v_dir := btrim(coalesce(p_direccion, ''));
    if char_length(v_dir) not between 5 and 300 then
      raise exception 'Falta la dirección de entrega.';
    end if;
    v_lat := p_lat;
    v_lng := p_lng;
  end if;

  -- De a un encargo por vez hasta el commit: dos clientes no pueden llevarse
  -- la misma ultima unidad del cupo.
  perform pg_advisory_xact_lock(hashtext('pm_encargos_cupo'));

  -- Anti-spam: por telefono y global
  if (select count(*) from public.encargos
       where cliente_telefono = v_tel and created_at > now() - interval '10 minutes') >= 3 then
    raise exception 'Hiciste varios encargos seguidos. Esperá unos minutos.';
  end if;
  if (select count(*) from public.encargos
       where created_at > now() - interval '5 minutes') >= 30 then
    raise exception 'Hay muchos encargos en este momento. Probá en unos minutos.';
  end if;

  v_calc := public.pm_encargo_calcular(p_items, p_modalidad, v_lat, v_lng);

  insert into public.encargos (
    numero, modalidad, cliente_nombre, cliente_telefono, direccion, lat, lng,
    cuadras, notas, items, total_productos, sena, costo_envio, saldo,
    fecha_entrega, idempotency_key
  ) values (
    'NAV-' || lpad(nextval('public.pm_encargo_numero_seq')::text, 4, '0'),
    p_modalidad, v_nombre, v_tel, v_dir, v_lat, v_lng,
    (v_calc ->> 'cuadras')::integer,
    nullif(left(btrim(coalesce(p_notas, '')), 500), ''),
    v_calc -> 'items',
    (v_calc ->> 'total_productos')::numeric,
    (v_calc ->> 'sena')::numeric,
    (v_calc ->> 'costo_envio')::numeric,
    (v_calc ->> 'saldo')::numeric,
    (v_estado ->> 'entrega')::date,
    p_idempotency_key
  )
  returning * into v_enc;

  return public.pm_encargo_resultado(v_enc);
end;
$$;

revoke all on function public.crear_encargo(text, text, jsonb, text, text, numeric, numeric, text, uuid)
  from public, anon, authenticated;
grant execute on function public.crear_encargo(text, text, jsonb, text, text, numeric, numeric, text, uuid)
  to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 4. Estados, seña y fidelidad
-- ----------------------------------------------------------------------------
create or replace function public.pm_encargos_antes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_sin_cupo text;
begin
  if new.estado is distinct from old.estado and not (
       (old.estado = 'pendiente'  and new.estado in ('confirmado', 'cancelado'))
    or (old.estado = 'confirmado' and new.estado in ('pendiente', 'entregado', 'cancelado'))
    or (old.estado = 'entregado'  and new.estado = 'cancelado')
    or (old.estado = 'cancelado'  and new.estado = 'pendiente')
  ) then
    raise exception 'No se puede pasar de % a %.', old.estado, new.estado;
  end if;
  -- Reabrir un cancelado vuelve a ocupar cupo (este todavia figura cancelado).
  if old.estado = 'cancelado' and new.estado <> 'cancelado' then
    perform pg_advisory_xact_lock(hashtext('pm_encargos_cupo'));
    select i.value ->> 'nombre' into v_sin_cupo
      from jsonb_array_elements(new.items) as i(value)
      join (select o.value as opc
              from public.config_negocio c
             cross join lateral jsonb_array_elements(c.valor -> 'productos') as p(value)
             cross join lateral jsonb_array_elements(p.value -> 'opciones') as o(value)
             where c.clave = 'encargos_navidad') as cfg
        on cfg.opc ->> 'id' = i.value ->> 'id'
     where public.pm_encargo_reservado(i.value ->> 'id') + (i.value ->> 'cantidad')::integer
             > (cfg.opc ->> 'cupo')::integer
     limit 1;
    if found then
      raise exception 'No queda cupo de % para reabrir el encargo.', v_sin_cupo;
    end if;
  end if;
  if new.sena_pagada is distinct from old.sena_pagada then
    new.sena_pagada_en := case when new.sena_pagada then now() end;
  end if;
  return new;
end;
$$;

revoke all on function public.pm_encargos_antes() from public, anon, authenticated;

drop trigger if exists encargos_antes on public.encargos;
create trigger encargos_antes
  before update of estado, sena_pagada on public.encargos
  for each row execute function public.pm_encargos_antes();

-- Solo un punto de fidelidad (2 medios), una vez por encargo entregado.
-- Si falla no bloquea el cambio de estado (queda un WARNING).
create or replace function public.pm_encargos_fidelidad()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cfg jsonb;
  v_h0 integer;
begin
  if new.estado <> 'entregado' or old.estado = 'entregado' or new.fidelidad_contado then
    return new;
  end if;
  begin
    v_cfg := public.pm_fidelidad_config();
    if v_cfg is null or new.total_productos < (v_cfg ->> 'pedido_minimo')::numeric then
      return new;
    end if;

    insert into public.clientes (telefono, nombre)
    values (new.cliente_telefono, new.cliente_nombre)
    on conflict (telefono) do nothing;

    select 2 * c.fidelidad_pedidos + c.fidelidad_calificaciones into v_h0
      from public.clientes c
     where c.telefono = new.cliente_telefono
       for update;

    update public.clientes
       set fidelidad_pedidos = fidelidad_pedidos + 1
     where telefono = new.cliente_telefono;

    perform public.pm_fidelidad_premiar(new.cliente_telefono, v_h0, v_h0 + 2, null, v_cfg);

    update public.encargos set fidelidad_contado = true where id = new.id;
  exception when others then
    raise warning 'fidelidad: no se pudo acreditar el encargo %: %', new.id, sqlerrm;
  end;
  return new;
end;
$$;

revoke all on function public.pm_encargos_fidelidad() from public, anon, authenticated;

drop trigger if exists encargos_fidelidad on public.encargos;
create trigger encargos_fidelidad
  after update of estado on public.encargos
  for each row execute function public.pm_encargos_fidelidad();

-- ----------------------------------------------------------------------------
-- 5. pm_validar_cupon (base: 023, unico cambio marcado con "-- 039")
-- ----------------------------------------------------------------------------
create or replace function public.pm_validar_cupon(
  p_codigo      text,
  p_telefono    text,
  p_subtotal    numeric,
  p_sucursal_id text,
  p_modalidad   text,
  p_bloquear    boolean default false
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_codigo text;
  v_tel text;
  v_cupon public.cupones%rowtype;
  v_subtotal numeric;
  v_descuento numeric := 0;
  v_usos_total integer := 0;
  v_usos_cliente integer := 0;
  v_pedidos_previos integer := 0;
begin
  v_codigo := upper(btrim(coalesce(p_codigo, '')));
  if v_codigo = '' then
    return jsonb_build_object(
      'ok', false, 'descuento', 0, 'mensaje', 'El cupón no es válido.');
  end if;

  -- Misma normalizacion de telefono que usa crear_pedido desde 013.
  v_tel := public.pm_normalizar_telefono(p_telefono);
  if v_tel is null then
    return jsonb_build_object(
      'ok', false, 'descuento', 0, 'mensaje', 'Ingresá código de área y número, sin 0 ni 15 (ej. 3834818271).');
  end if;

  v_subtotal := greatest(coalesce(p_subtotal, 0), 0);

  -- El bloqueo se usa desde crear_pedido para evitar carreras con
  -- usos_maximos_total y usos_por_cliente.
  if p_bloquear then
    select * into v_cupon
      from public.cupones
     where codigo = v_codigo
     for update;
  else
    select * into v_cupon
      from public.cupones
     where codigo = v_codigo;
  end if;

  -- Mismo mensaje para codigo inexistente e inactivo/pausado.
  if v_cupon.id is null or v_cupon.activo is not true then
    return jsonb_build_object(
      'ok', false, 'descuento', 0, 'mensaje', 'El cupón no es válido.');
  end if;

  if v_cupon.fecha_inicio is not null and now() < v_cupon.fecha_inicio then
    return jsonb_build_object(
      'ok', false, 'descuento', 0,
      'mensaje', 'Este cupón todavía no está vigente.');
  end if;

  if v_cupon.fecha_vencimiento is not null and now() > v_cupon.fecha_vencimiento then
    return jsonb_build_object(
      'ok', false, 'descuento', 0, 'mensaje', 'Este cupón está vencido.');
  end if;

  if v_cupon.modalidades_permitidas is not null
     and (
       p_modalidad is null
       or not (p_modalidad = any (v_cupon.modalidades_permitidas))
     ) then
    return jsonb_build_object(
      'ok', false, 'descuento', 0,
      'mensaje', 'Este cupón no es válido para esta modalidad de entrega.');
  end if;

  if v_cupon.sucursales_permitidas is not null
     and (
       p_sucursal_id is null
       or not (p_sucursal_id = any (v_cupon.sucursales_permitidas))
     ) then
    return jsonb_build_object(
      'ok', false, 'descuento', 0,
      'mensaje', 'Este cupón no es válido para esta sucursal.');
  end if;

  if v_cupon.primera_compra then
    select count(*) into v_pedidos_previos
      from public.pedidos p
     where p.cliente_telefono = v_tel
       and p.estado <> 'cancelado'
       and p.sincronizado is distinct from false;

    if v_pedidos_previos > 0
       or exists (select 1 from public.encargos e          -- 039
                   where e.cliente_telefono = v_tel
                     and e.estado <> 'cancelado') then
      return jsonb_build_object(
        'ok', false, 'descuento', 0,
        'mensaje', 'Este cupón es solo para la primera compra.');
    end if;
  end if;

  if v_subtotal < v_cupon.compra_minima then
    return jsonb_build_object(
      'ok', false, 'descuento', 0,
      'mensaje', format(
        'El mínimo de compra es $%s; te faltan $%s.',
        replace(trim(to_char(round(v_cupon.compra_minima), 'FM999,999,999,999')), ',', '.'),
        replace(trim(to_char(round(v_cupon.compra_minima - v_subtotal), 'FM999,999,999,999')), ',', '.')));
  end if;

  -- Usos validos: solo pedidos que no estan cancelados.
  select count(*) into v_usos_total
    from public.cupon_usos u
    join public.pedidos p on p.id = u.pedido_id
   where u.cupon_id = v_cupon.id
     and p.estado <> 'cancelado';

  if v_cupon.usos_maximos_total is not null
     and v_usos_total >= v_cupon.usos_maximos_total then
    return jsonb_build_object(
      'ok', false, 'descuento', 0,
      'mensaje', 'Este cupón ya no tiene usos disponibles.');
  end if;

  select count(*) into v_usos_cliente
    from public.cupon_usos u
    join public.pedidos p on p.id = u.pedido_id
   where u.cupon_id = v_cupon.id
     and u.telefono = v_tel
     and p.estado <> 'cancelado';

  if v_cupon.usos_por_cliente is not null
     and v_usos_cliente >= v_cupon.usos_por_cliente then
    return jsonb_build_object(
      'ok', false, 'descuento', 0,
      'mensaje', 'Ya usaste este cupón.');
  end if;

  if v_cupon.tipo = 'porcentaje' then
    v_descuento := round(v_subtotal * v_cupon.valor / 100);
  else
    v_descuento := round(v_cupon.valor);
  end if;

  v_descuento := least(greatest(v_descuento, 0), v_subtotal);

  return jsonb_build_object(
    'ok', true,
    'descuento', v_descuento,
    'mensaje', 'Cupón aplicado.',
    'cupon_id', v_cupon.id,
    'acumulable', v_cupon.acumulable_con_pago);
end;
$$;

revoke all on function public.pm_validar_cupon(text, text, numeric, text, text, boolean)
  from public, anon, authenticated;

commit;

-- ============================================================================
-- VERIFICACION (solo lectura)
-- select public.encargos_estado();   -- activo false, 4 productos
-- select public.cotizar_encargo('[{"id":"vitel_1kg","cantidad":1}]', 'retiro');
--   -- total 45000, sena 18000, envio 0, saldo 27000
--
-- ROLLBACK (manual). Antes: exportar los encargos reales (drop table los borra).
-- 1) Volver pm_validar_cupon a la version de la 023: ejecutar SOLO su
--    "create or replace function public.pm_validar_cupon". NUNCA el archivo 023
--    entero (tambien fusiona clientes).
-- 2) Recien despues:
-- drop function if exists public.crear_encargo(text,text,jsonb,text,text,numeric,numeric,text,uuid);
-- drop function if exists public.cotizar_encargo(jsonb,text,numeric,numeric);
-- drop function if exists public.encargos_estado();
-- drop function if exists public.pm_encargo_calcular(jsonb,text,numeric,numeric);
-- drop function if exists public.pm_encargo_resultado(public.encargos);
-- drop function if exists public.pm_encargo_reservado(text);
-- drop table if exists public.encargos;
-- drop function if exists public.pm_encargos_antes(), public.pm_encargos_fidelidad();
-- drop sequence if exists public.pm_encargo_numero_seq;
-- delete from public.config_negocio where clave = 'encargos_navidad';
-- ============================================================================
