-- ============================================================================
-- 037_cartel_cupon.sql
-- Cartel superior del sitio con un cupon elegido por el dueno.
-- ============================================================================
-- ANTES DE APLICAR: hacer backup de la base (al menos public.config_negocio).
--
-- Prerrequisitos (ya aplicadas): 010/011 (config_negocio), 017 (es_dueno y
-- escritura de config_negocio solo para el dueno), 018 (cupones y cupon_usos).
--
-- Que hace:
--   1. Agrega la fila config_negocio clave 'cartel_cupon' (inactiva) si no existe.
--      Valor: {"activo": bool, "codigo": text|null, "texto": text|null}.
--      La escribe el admin (solo el dueno, por la RLS de la 017) con un upsert
--      de esa unica fila: no pisa otras claves.
--   2. Crea cartel_cupon_publico(): la lee el visitante anonimo. Devuelve el
--      cartel SOLO si esta activo y el cupon existe, esta activo, esta dentro
--      de fechas y le quedan usos totales. Si no, devuelve null.
--      Del cupon expone solo: codigo, tipo, valor, primera_compra y
--      compra_minima. No expone otros cupones ni usos.
--
-- El cartel no calcula nada: el descuento lo sigue validando valida_cupon /
-- crear_pedido como hoy. No toca crear_pedido, valida_cupon, pm_validar_cupon,
-- pm_calcular_pedido ni ninguna policy.
--
-- Idempotente: se puede correr de nuevo (on conflict do nothing / create or replace).
-- ============================================================================

begin;

-- 1. Fila de configuracion (inactiva por defecto)
insert into public.config_negocio (clave, valor)
values ('cartel_cupon', '{"activo": false, "codigo": null, "texto": null}'::jsonb)
on conflict (clave) do nothing;

-- 2. Lectura publica y segura del cartel
create or replace function public.cartel_cupon_publico()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_cfg jsonb;
  v_codigo text;
  v_texto text;
  v_cupon public.cupones%rowtype;
  v_usos integer := 0;
begin
  select valor into v_cfg from public.config_negocio where clave = 'cartel_cupon';

  if v_cfg is null or jsonb_typeof(v_cfg) <> 'object'
     or coalesce(v_cfg ->> 'activo', 'false') <> 'true' then
    return null;
  end if;

  v_codigo := upper(btrim(coalesce(v_cfg ->> 'codigo', '')));
  v_texto := left(btrim(coalesce(v_cfg ->> 'texto', '')), 160);
  if v_codigo = '' then
    return null;
  end if;

  select * into v_cupon from public.cupones where codigo = v_codigo;

  -- Mismas condiciones "globales" que pm_validar_cupon (no depende del cliente)
  if v_cupon.id is null or v_cupon.activo is not true then
    return null;
  end if;
  if v_cupon.fecha_inicio is not null and now() < v_cupon.fecha_inicio then
    return null;
  end if;
  if v_cupon.fecha_vencimiento is not null and now() > v_cupon.fecha_vencimiento then
    return null;
  end if;

  if v_cupon.usos_maximos_total is not null then
    select count(*) into v_usos
      from public.cupon_usos u
      join public.pedidos p on p.id = u.pedido_id
     where u.cupon_id = v_cupon.id
       and p.estado <> 'cancelado';
    if v_usos >= v_cupon.usos_maximos_total then
      return null;
    end if;
  end if;

  return jsonb_build_object(
    'codigo', v_cupon.codigo,
    'texto', nullif(v_texto, ''),
    'tipo', v_cupon.tipo,
    'valor', v_cupon.valor,
    'primera_compra', v_cupon.primera_compra,
    'compra_minima', v_cupon.compra_minima);
end;
$$;

revoke all on function public.cartel_cupon_publico() from public, anon, authenticated;
grant execute on function public.cartel_cupon_publico() to anon, authenticated;

comment on function public.cartel_cupon_publico() is
  'Cartel del sitio (037): devuelve codigo, texto, tipo, valor, primera_compra y compra_minima del cupon elegido en config_negocio.cartel_cupon solo si esta activo y vigente; si no, null.';

commit;

-- ============================================================================
-- PRUEBAS (a mano, despues de aplicar)
-- select public.cartel_cupon_publico();                       -- null (fila inactiva)
-- update public.config_negocio
--    set valor = '{"activo": true, "codigo": "PIEDRAMORA", "texto": null}'
--  where clave = 'cartel_cupon';
-- select public.cartel_cupon_publico();                       -- {codigo, tipo, valor, primera_compra: true, ...}
-- update public.config_negocio set valor = jsonb_set(valor, '{codigo}', '"NOEXISTE"')
--  where clave = 'cartel_cupon';
-- select public.cartel_cupon_publico();                       -- null
-- Como anon (sin login) no se puede hacer select sobre public.cupones (RLS 018).
--
-- ROLLBACK (manual):
-- drop function if exists public.cartel_cupon_publico();
-- delete from public.config_negocio where clave = 'cartel_cupon';
-- ============================================================================
