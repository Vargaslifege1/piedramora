-- ============================================================================
-- 036_precios_pizzas_oeste.sql
-- Precios de las 21 pizzas (enteras y medias) segun la lista de Oeste
-- (intendente-lascano) y alta de las 8 medias que faltaban.
-- ============================================================================
-- ANTES DE APLICAR:
--   - Hacer backup de la base (al menos la fila public.carta id=1).
--   - Aplicar SIN nadie editando la carta en el admin.
--   - Despues de aplicar, RECARGAR el admin (F5) en todas las sesiones abiertas:
--     un admin abierto con la carta vieja en memoria pisaria estos precios al guardar.
--
-- Que hace (sobre public.carta id=1, contenido -> productos):
--   - Pone precios.delivery ("llevar": delivery y retiro) y precios.mesa en las
--     21 pizzas enteras y en sus medias. El precio es uno solo por producto:
--     el dueno confirmo que Maestro Quiroga tiene los mismos precios en las
--     pizzas compartidas, asi que no hay precio por sucursal.
--   - Solo cambia la clave "precios" (delivery y mesa). No toca nombre,
--     descripcion, foto, sucursales, ofertas ni agotados.
--   - Cambios reales respecto de lo cargado: mesa de enteras +1000; medias con
--     su mesa real (antes provisoria = delivery); 1/2 POLLO delivery 9000 -> 10500.
--   - 1/2 ROQUEFORT mesa 12000 a pedido del dueno (carta impresa), aunque no
--     cumple la regla "llevar = mesa - 1500".
--   - Crea las 8 medias de las pizzas exclusivas de Oeste, igual que la 029:
--     id pizza_media_<x>, "1/2 <NOMBRE>", categoria pizza, descripcion de la
--     entera con prefijo "Media pizza. ", foto de la entera, solo
--     intendente-lascano, media_de = id de la entera. Van despues de la ultima
--     pizza, en el orden de la lista.
--
-- Idempotente: se puede correr de nuevo; vuelve a dejar los mismos valores y
-- no duplica medias. Si falta una entera, o falta una media que deberia existir
-- (las 13 de la 029), aborta con error y no cambia nada.
-- No toca crear_pedido, pm_calcular_pedido, valida_cupon ni carta_por_sucursal.
-- ============================================================================

do $$
declare
  v_contenido jsonb;
  v_prods     jsonb;
  v_res       jsonb := '[]'::jsonb;
  v_nuevo     jsonb := '[]'::jsonb;
  v_ult       integer := -1;
  v_i         integer;
  v_item      jsonb;
  v_ent       jsonb;
  v_id_ent    text;
  v_id_med    text;
  v_pos       integer;
  v_creadas   integer := 0;
  v_actual    integer := 0;
  -- entera, mesa entera (me), mesa media (mm), llevar entera (le), llevar media (lm),
  -- crear = la media no existe todavia y se crea (solo las 8 de Oeste)
  v_lista constant jsonb := '[
    {"x": "muzzarella",          "me": 16500, "mm":  8500, "le": 13500, "lm":  7000, "crear": false},
    {"x": "especial",            "me": 19000, "mm": 10000, "le": 16000, "lm":  8500, "crear": false},
    {"x": "especial_anchoas",    "me": 23000, "mm": 12000, "le": 20000, "lm": 10500, "crear": true},
    {"x": "napolitana",          "me": 19000, "mm": 10000, "le": 16000, "lm":  8500, "crear": false},
    {"x": "napolitana_albahaca", "me": 20500, "mm": 10500, "le": 17500, "lm":  9000, "crear": true},
    {"x": "caprese",             "me": 22000, "mm": 11500, "le": 19000, "lm": 10000, "crear": true},
    {"x": "fugazzeta",           "me": 19000, "mm": 10000, "le": 16000, "lm":  8500, "crear": false},
    {"x": "fugazzeta_roquefort", "me": 21500, "mm": 11000, "le": 18500, "lm":  9500, "crear": true},
    {"x": "fugazzeta_provolone", "me": 21500, "mm": 11000, "le": 18500, "lm":  9500, "crear": false},
    {"x": "calabresa",           "me": 22000, "mm": 11500, "le": 19000, "lm": 10000, "crear": false},
    {"x": "pollo",               "me": 23000, "mm": 12000, "le": 20000, "lm": 10500, "crear": false},
    {"x": "palmito_golf",        "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": false},
    {"x": "palmito_roquefort",   "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": true},
    {"x": "roquefort",           "me": 21000, "mm": 12000, "le": 18000, "lm":  9500, "crear": false},
    {"x": "tropical",            "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": false},
    {"x": "argentina",           "me": 23000, "mm": 12000, "le": 20000, "lm": 10500, "crear": false},
    {"x": "choclo",              "me": 21000, "mm": 11000, "le": 18000, "lm":  9500, "crear": true},
    {"x": "cuatro_quesos",       "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": true},
    {"x": "rucula",              "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": false},
    {"x": "ternera",             "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": false},
    {"x": "americana",           "me": 25000, "mm": 13000, "le": 22000, "lm": 11500, "crear": true}
  ]'::jsonb;
begin
  select contenido into v_contenido from public.carta where id = 1 for update;

  if v_contenido is null then
    raise exception 'No existe la fila id=1 en public.carta.';
  end if;
  v_prods := v_contenido -> 'productos';
  if jsonb_typeof(v_prods) <> 'array' then
    raise exception 'La carta no tiene el array "productos".';
  end if;

  for v_item in select value from jsonb_array_elements(v_lista) loop
    v_id_ent := 'pizza_' || (v_item ->> 'x');
    v_id_med := 'pizza_media_' || (v_item ->> 'x');

    -- Entera: tiene que existir
    select (e.ord - 1)::integer, e.value into v_pos, v_ent
      from jsonb_array_elements(v_prods) with ordinality e(value, ord)
     where e.value ->> 'id' = v_id_ent;
    if v_pos is null then
      raise exception 'Falta la pizza entera "%". No se cambio nada.', v_id_ent;
    end if;

    v_prods := jsonb_set(v_prods, array[v_pos::text, 'precios'],
      coalesce(v_ent -> 'precios', '{}'::jsonb)
        || jsonb_build_object('delivery', (v_item ->> 'le')::integer,
                              'mesa',     (v_item ->> 'me')::integer), true);
    v_actual := v_actual + 1;

    -- Media: si existe se actualiza; si no, solo se crea si esta marcada "crear"
    v_pos := null;
    select (e.ord - 1)::integer into v_pos
      from jsonb_array_elements(v_prods) with ordinality e(value, ord)
     where e.value ->> 'id' = v_id_med;

    if v_pos is not null then
      v_prods := jsonb_set(v_prods, array[v_pos::text, 'precios'],
        coalesce(v_prods -> v_pos -> 'precios', '{}'::jsonb)
          || jsonb_build_object('delivery', (v_item ->> 'lm')::integer,
                                'mesa',     (v_item ->> 'mm')::integer), true);
      v_actual := v_actual + 1;
    elsif (v_item ->> 'crear')::boolean then
      v_nuevo := v_nuevo || jsonb_build_array(jsonb_build_object(
        'id', v_id_med,
        'categoria', 'pizza',
        'nombre', '1/2 ' || (v_ent ->> 'nombre'),
        'descripcion', 'Media pizza. ' || coalesce(v_ent ->> 'descripcion', ''),
        'foto', v_ent -> 'foto',
        'sucursales', jsonb_build_array('intendente-lascano'),
        'precios', jsonb_build_object('delivery', (v_item ->> 'lm')::integer,
                                      'mesa',     (v_item ->> 'mm')::integer),
        'agotado', false,
        'agotado_fecha', null,
        'agotado_hasta_nuevo_aviso', false,
        'media_de', v_id_ent
      ));
      v_creadas := v_creadas + 1;
    else
      raise exception 'Falta la media "%" (deberia existir por la 029). No se cambio nada.', v_id_med;
    end if;

    v_pos := null;
    v_ent := null;
  end loop;

  -- Medias nuevas: justo despues de la ultima pizza (incluidas medias ya cargadas)
  if v_creadas > 0 then
    for v_i in 0 .. jsonb_array_length(v_prods) - 1 loop
      if v_prods -> v_i ->> 'categoria' = 'pizza' then
        v_ult := v_i;
      end if;
    end loop;
    for v_i in 0 .. jsonb_array_length(v_prods) - 1 loop
      v_res := v_res || jsonb_build_array(v_prods -> v_i);
      if v_i = v_ult then
        v_res := v_res || v_nuevo;
      end if;
    end loop;
    v_prods := v_res;
  end if;

  update public.carta
     set contenido = jsonb_set(v_contenido, '{productos}', v_prods, true),
         updated_at = now()
   where id = 1;

  raise notice 'Precios puestos en % productos; medias nuevas creadas: %.', v_actual, v_creadas;
end $$;

-- ----------------------------------------------------------------------------
-- VERIFICACION (solo lectura; correr a mano despues de aplicar)
-- Deben salir 42 filas (21 enteras + 21 medias), todas con ok = true.
-- ----------------------------------------------------------------------------
-- with esperado(x, me, mm, le, lm) as (values
--   ('muzzarella',16500,8500,13500,7000), ('especial',19000,10000,16000,8500),
--   ('especial_anchoas',23000,12000,20000,10500), ('napolitana',19000,10000,16000,8500),
--   ('napolitana_albahaca',20500,10500,17500,9000), ('caprese',22000,11500,19000,10000),
--   ('fugazzeta',19000,10000,16000,8500), ('fugazzeta_roquefort',21500,11000,18500,9500),
--   ('fugazzeta_provolone',21500,11000,18500,9500), ('calabresa',22000,11500,19000,10000),
--   ('pollo',23000,12000,20000,10500), ('palmito_golf',25000,13000,22000,11500),
--   ('palmito_roquefort',25000,13000,22000,11500), ('roquefort',21000,12000,18000,9500),
--   ('tropical',25000,13000,22000,11500), ('argentina',23000,12000,20000,10500),
--   ('choclo',21000,11000,18000,9500), ('cuatro_quesos',25000,13000,22000,11500),
--   ('rucula',25000,13000,22000,11500), ('ternera',25000,13000,22000,11500),
--   ('americana',25000,13000,22000,11500)
-- ), filas as (
--   select 'pizza_' || x as id, le as llevar, me as mesa from esperado
--   union all
--   select 'pizza_media_' || x, lm, mm from esperado
-- )
-- select f.id, p.value ->> 'nombre' as nombre,
--        (p.value -> 'precios' ->> 'delivery')::int as llevar_cargado, f.llevar,
--        (p.value -> 'precios' ->> 'mesa')::int     as mesa_cargado,   f.mesa,
--        p.value -> 'sucursales' as sucursales, p.value ->> 'media_de' as media_de,
--        coalesce((p.value -> 'precios' ->> 'delivery')::int = f.llevar
--             and (p.value -> 'precios' ->> 'mesa')::int = f.mesa, false) as ok
--   from filas f
--   left join public.carta c on c.id = 1
--   left join lateral jsonb_array_elements(c.contenido -> 'productos') p(value)
--     on p.value ->> 'id' = f.id
--  order by ok, f.id;
