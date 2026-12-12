-- ============================================================================
-- 041_rechazar_pedidos_maestro.sql
-- Rechaza pedidos NUEVOS de maestro-quiroga (la sucursal cerro)
-- ============================================================================
-- CUANDO APLICARLA: recien DESPUES de publicar el frontend nuevo (la tarjeta de
-- Maestro Quiroga abre la carta de Int. Lascano). Si se aplica antes, el sitio
-- publicado sigue mandando pedidos a Maestro y el servidor se los rechaza.
--
-- ANTES DE APLICAR: BACKUP de la base (Supabase > Database > Backups, o
-- pg_dump). La migracion no modifica ningun objeto ni dato existente: solo
-- agrega una funcion y un trigger.
--
-- Que hace:
--   Trigger BEFORE INSERT en public.pedidos. Si sucursal_id = 'maestro-quiroga'
--   corta con error y crear_pedido revierte todo (cupon, premio, cliente).
--   Solo frena a pestanas viejas: el frontend nuevo ya manda
--   'intendente-lascano'.
--
-- Que NO hace:
--   - No toca los pedidos existentes: se siguen viendo, cambiando de estado,
--     calificando y sumando en estadisticas.
--   - No saca la sucursal de config 'sucursales_coords' (lo usan el filtro de
--     estadisticas y carta_por_sucursal).
--   - No recrea crear_pedido ni pm_calcular_pedido.
--
-- El checkout muestra el mensaje tal cual y no ofrece mandarlo por WhatsApp
-- (main.js reconoce la palabra "cerrado").
--
-- Idempotente: se puede correr mas de una vez.
-- ============================================================================

begin;

create or replace function public.pm_pedidos_rechazar_cerrada()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.sucursal_id = 'maestro-quiroga' then
    raise exception 'Maestro Quiroga está cerrado. Actualizá la página para pedir en Int. Lascano.';
  end if;
  return new;
end;
$$;

revoke all on function public.pm_pedidos_rechazar_cerrada() from public, anon, authenticated;

comment on function public.pm_pedidos_rechazar_cerrada() is
  'Rechaza pedidos nuevos de una sucursal cerrada (maestro-quiroga). No afecta los existentes (041).';

drop trigger if exists pedidos_rechazar_cerrada on public.pedidos;
create trigger pedidos_rechazar_cerrada
  before insert on public.pedidos
  for each row
  execute function public.pm_pedidos_rechazar_cerrada();

commit;

-- ----------------------------------------------------------------------------
-- Verificacion (correr despues de aplicar)
-- ----------------------------------------------------------------------------
-- 1) Solo lectura. Esperado: una fila, habilitado = 'O'.
-- select t.tgname as trigger, t.tgenabled as habilitado, p.proname as funcion
--   from pg_trigger t
--   join pg_proc p on p.oid = t.tgfoid
--  where t.tgrelid = 'public.pedidos'::regclass
--    and t.tgname = 'pedidos_rechazar_cerrada';
--
-- 2) Opcional, prueba real. Esperado: ERROR "Maestro Quiroga esta cerrado...".
--    No crea ninguna fila (aun sin el trigger fallaria por columnas
--    obligatorias), pero consume un numero de orden PM-xxxx.
-- insert into public.pedidos (sucursal_id) values ('maestro-quiroga');
--
-- 3) Solo lectura. Pedidos de Maestro que hayan quedado sin atender.
-- select numero_orden, created_at, estado
--   from public.pedidos
--  where sucursal_id = 'maestro-quiroga'
--    and estado in ('pendiente', 'confirmado')
--  order by created_at desc;

-- ----------------------------------------------------------------------------
-- Como revertir (no borra datos)
-- ----------------------------------------------------------------------------
-- begin;
--   drop trigger if exists pedidos_rechazar_cerrada on public.pedidos;
--   drop function if exists public.pm_pedidos_rechazar_cerrada();
-- commit;
