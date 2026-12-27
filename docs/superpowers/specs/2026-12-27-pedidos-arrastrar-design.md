# Arrastrar pedidos entre estados (admin, PC)

**Para qué:** mover un pedido de columna con el mouse, como atajo. Los botones no cambian.

## Reglas
- Solo destinos que hoy tienen botón: el siguiente paso o Cancelado. Sin los extras de la base.
- Soltar en Cancelados: la misma confirmación que el botón, sin motivo (queda como tarea aparte).
- Soltar en Completados: confirmación "¿Marcar como completado?" (solo al arrastrar).
- Destino inválido: la tarjeta vuelve y sale un aviso corto. Si el guardado falla, también vuelve.
- Solo `pointerType === 'mouse'` en el tablero de Pedidos. Táctil, vista Lista y Encargos no cambian.

## Enfoques
- **Pointer events (elegido):** se arrastra una copia; no depende de la tarjeta original.
- Drag and drop nativo: menos código, pero se corta si un refresco reemplaza la tarjeta.

## Cómo
- Al soltar se llama a `ejecutarAccionPedido` (misma función que los botones). Sin SQL.
- Mientras se arrastra, `renderPedidos` y `actualizarTarjetaEnVista` quedan pendientes; los datos,
  el contador y el sonido siguen actualizándose.
- Antes de ejecutar se revalida el destino contra el estado actual del pedido.
