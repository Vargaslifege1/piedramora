-- ============================================================================
-- 043_cartel_cupon_usos.sql
-- El cartel del sitio recibe usos_por_cliente, para la linea "Un solo uso por
-- cliente" debajo del cupon.
-- ============================================================================
-- ANTES DE APLICAR (el plan Free NO tiene backup automatico):
--
--   1. Guardar la definicion VIVA de la funcion. Correr esto, copiar el
--      resultado completo y guardarlo en un archivo fuera del repo, por ejemplo
--      C:\Users\PC\Documents\backups-piedramora\cartel_cupon_publico-antes-043.sql
--
--        select pg_get_functiondef('public.cartel_cupon_publico()'::regprocedure);
--
--   2. Anotar los permisos actuales, para compararlos despues:
--
--        select proacl from pg_proc
--         where oid = 'public.cartel_cupon_publico()'::regprocedure;
--
-- Prerrequisito: 037 aplicada (si no existe la funcion, esta migracion falla).
--
-- Que hace: reemplaza cartel_cupon_publico() con la misma logica de la 037 y
-- agrega una sola clave al jsonb que devuelve: usos_por_cliente (entero o null).
--
-- Compatibilidad: la funcion devuelve jsonb, asi que no hay que borrarla. El
-- frontend viejo ignora la clave nueva. El frontend nuevo, sin esta migracion,
-- simplemente no muestra la linea de usos.
--
-- Permisos: create or replace los conserva; no se hace grant ni revoke.
-- No toca tablas, datos, policies ni otras funciones.
-- Idempotente: se puede correr de nuevo.
-- ============================================================================

begin;

do $$
begin
  if to_regprocedure('public.cartel_cupon_publico()') is null then
    raise exception 'Falta aplicar la 037 (no existe public.cartel_cupon_publico).';
  end if;
end;
$$;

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
    'compra_minima', v_cupon.compra_minima,
    'usos_por_cliente', v_cupon.usos_por_cliente);
end;
$$;

comment on function public.cartel_cupon_publico() is
  'Cartel del sitio (037, 043): devuelve codigo, texto, tipo, valor, primera_compra, compra_minima y usos_por_cliente del cupon elegido en config_negocio.cartel_cupon solo si esta activo y vigente; si no, null.';

commit;

-- ============================================================================
-- VERIFICACION (despues de aplicar; solo lectura)
--
-- 1. Lo que ve el sitio. Con el cartel activo tiene que traer las 7 claves,
--    incluida usos_por_cliente (en PIEDRAMORA, 1 si es de un solo uso):
--      select public.cartel_cupon_publico();
--
-- 2. Comparar con la configuracion del cupon:
--      select codigo, activo, usos_por_cliente, primera_compra, compra_minima
--        from public.cupones where codigo = 'PIEDRAMORA';
--
-- 3. Permisos: tiene que dar lo mismo que antes de aplicar, y true en los dos:
--      select proacl from pg_proc
--       where oid = 'public.cartel_cupon_publico()'::regprocedure;
--      select has_function_privilege('anon', 'public.cartel_cupon_publico()', 'execute'),
--             has_function_privilege('authenticated', 'public.cartel_cupon_publico()', 'execute');
--
-- REVERSION (manual): ejecutar tal cual el resultado de pg_get_functiondef que
-- se guardo en el paso 1 (es un create or replace completo; conserva permisos).
-- El frontend nuevo sigue funcionando sin la linea de usos.
-- ============================================================================
