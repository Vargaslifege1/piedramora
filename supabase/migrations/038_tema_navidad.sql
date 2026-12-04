-- ============================================================================
-- 038_tema_navidad.sql
-- Interruptor del tema navideño del sitio (apagado por defecto).
-- ============================================================================
-- ANTES DE APLICAR: hacer backup de la base (al menos public.config_negocio).
--
-- Prerrequisitos (ya aplicadas): 010/011 (config_negocio, lectura publica) y
-- 017 (escritura de config_negocio solo para el dueno).
--
-- Que hace: agrega la fila config_negocio clave 'tema_navidad' con
-- {"activo": false} si no existe. No toca otras claves, tablas, funciones ni
-- policies.
--
-- Idempotente: si la fila ya existe no la pisa (on conflict do nothing).
-- ============================================================================

insert into public.config_negocio (clave, valor)
values ('tema_navidad', '{"activo": false}'::jsonb)
on conflict (clave) do nothing;

-- ----------------------------------------------------------------------------
-- VERIFICACION (solo lectura): debe devolver {"activo": false}
-- select valor from public.config_negocio where clave = 'tema_navidad';
--
-- ROLLBACK (manual):
-- delete from public.config_negocio where clave = 'tema_navidad';
-- ----------------------------------------------------------------------------
