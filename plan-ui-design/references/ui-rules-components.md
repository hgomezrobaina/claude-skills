# Reglas de interfaz: componentes y layout (§§ 2 y 3)

Estados obligatorios, comportamiento de componentes, layout y densidad. Se lee al diseñar la matriz de estados y al escribir cada componente. Parte de `ui-rules.md` (índice y precedencia en § 0).

## 2. Componentes: estados obligatorios

Un componente no está terminado hasta que **todos sus estados están definidos y construidos**. Por tipo:

| Tipo | Estados que exige |
|---|---|
| Cualquier cosa pulsable (botón, fila clicable, chip, tab) | `default`, `hover`, `active`/`pressed`, `focus-visible`, `disabled` |
| Campo de formulario (input, select, textarea, checkbox…) | los cinco de arriba más `filled`, `error`, y `read-only` si aplica |
| Vista de datos (tabla, lista, card, panel, gráfico) | `loading`, `empty`, `error`, `con datos`, y `parcial`/`filtrado sin resultados` cuando tiene filtros |
| Contenedor de flujo (modal, drawer, wizard) | `abriendo`/`abierto`, `enviando`, `error de envío`, `cerrando` |

Reglas por estado:

- **`loading`: skeleton con la forma del contenido real**, no un spinner centrado que tapa la pantalla. El spinner se reserva para acciones puntuales dentro de un control (un botón que envía) o cuando no se conoce la forma del resultado. Lo que ya está en pantalla no se desmonta para mostrar carga: si se recarga una tabla por un filtro, las filas se atenúan o se superpone el skeleton, no desaparece todo.
- **`empty`: explica qué falta y ofrece una sola acción siguiente.** Un panel en blanco, o un "No hay datos" suelto, es un hallazgo. "Sin resultados por el filtro" y "todavía no hay nada" son **dos** estados vacíos distintos: el primero ofrece limpiar el filtro, el segundo ofrece crear.
- **`error`: en el sitio donde ocurrió la acción**, específico, y con reintento si la acción se puede repetir. Un error de un campo se pinta en el campo; un error de una tabla, en la tabla. Un toast global **no puede ser el único canal** de un error que bloquea el trabajo, y nunca se usa `alert()`.
- **`disabled` tiene que explicarse**: si un botón está deshabilitado, el motivo está a la vista (tooltip, texto de ayuda o el propio campo marcado). Un control deshabilitado sin motivo visible es un hallazgo. Se ve deshabilitado (opacidad entre 0.38 y 0.5) **y** lo está de verdad (el atributo, no solo el estilo). **`read-only` no es `disabled`**: un campo de solo lectura se lee con normalidad, se puede copiar y recibe foco; uno deshabilitado, no.
- **`focus-visible`: anillo visible de 2px por fuera del control**, con contraste **≥ 3:1** contra el fondo. Nunca se quita el outline sin un reemplazo visible.
- **`active`: una señal física**, `scale(0.97)` (rango 0.95–0.98) o `translateY(1px)`, con transición de 100–160ms. Un pulsable sin respuesta al clic se siente roto.
- **`hover` solo bajo `@media (hover: hover) and (pointer: fine)`**: en táctil, el hover se queda pegado al tocar.

Botones: cada **tipo** (primario, secundario, terciario, peligro) tiene sus cinco estados definidos por tamaño. El relleno sale de los tokens de `action`, el borde de los de `border`, el texto de los de `text`. Un botón nuevo que no encaje en los tipos existentes es un hallazgo que se pregunta, no un tipo nuevo creado al paso.

Más reglas de componente:

- Toda acción destructiva o irreversible pasa por **confirmación explícita** (el modal de confirmación del proyecto), nunca por el `onClick` directo. Su botón lleva el color de peligro y está **separado físicamente** del primario. Si la operación se puede revertir, se ofrece deshacer en lugar de un segundo diálogo.
- **Avisos (toasts)**: se cierran solos entre 3 y 5 segundos, se anuncian con `aria-live="polite"` y **no roban el foco**. Lo que el usuario necesita releer o accionar no vive en un toast.
- **Respuesta en menos de 100ms** a todo clic o tecla (aunque sea el estado `active`); si la espera pasa de un segundo, entra el skeleton. Nada queda sin acuse de recibo.
- **El hueco del contenido asíncrono se reserva antes de que llegue** (alto, ancho o `aspect-ratio` declarados): la pantalla no puede saltar al terminar de cargar.
- El nombre de una acción es **el mismo en todo su recorrido**: el botón "Publicar" produce el aviso "Publicado". Y está en voz activa, diciendo qué va a pasar ("Guardar cambios", no "Enviar").
- Los botones de solo icono llevan `aria-label` **y** tooltip. Un icono sin etiqueta no se entiende.
- Nunca se bloquea pegar (`paste`) en un campo de texto.
- Nada de enlaces muertos (`href="#"`): o enlaza, o es texto.
- La página o sección actual se indica en la navegación.

## 3. Layout y densidad

- **Escala de `z-index` del proyecto, por nombre.** Un `z-[37]` o un `z-index: 9999` arbitrario es un hallazgo: toda capa tiene su nivel declarado y el orden entre ellas es deliberado. Si el proyecto no tiene escala, una de seis pasos alcanza: contenido `0`, sticky `10`, dropdown `20`, overlay/modal `40`, popover sobre modal `100`, avisos `1000`.
- **Una sola acción primaria por pantalla.** Las demás quedan visualmente subordinadas (secundario, terciario, enlace). Dos botones primarios compitiendo es un hallazgo.
- **Una sola familia de iconos**, un grosor de trazo por nivel, tamaños por token, y nunca `filled` y `outline` mezclados en el mismo nivel. **Un emoji no es un icono.**
- Altura de viewport: `100dvh`/`h-dvh`, no `100vh` (en móvil la barra del navegador se come el `vh`). Los elementos fijos respetan `safe-area-inset-*`.
- Elementos cuadrados con una sola utilidad de tamaño (`size-*`), no ancho y alto por separado.
- **Cada pantalla declara a qué anchos tiene que funcionar** y se comprueba en todos. Los puntos de control habituales son **375 / 768 / 1024 / 1440**, y el mínimo es **375px sin desbordamiento horizontal** (también en horizontal). Una tabla densa necesita decidir explícitamente qué hace en estrecho (scroll horizontal con la primera columna fija, o colapsar a cards): eso se diseña, no se descubre.
- **La navegación está en el mismo sitio en todas las pantallas** y no se mezclan dos niveles del mismo tipo (tabs dentro de sidebar dentro de nav inferior). Desde tres niveles de profundidad hacen falta migas de pan. Un destino al que el usuario no puede entrar se explica, no se esconde.
- **Volver atrás restaura lo que había**: posición de scroll, filtros aplicados y estado de la vista. Al cambiar de ruta, el foco se mueve al contenido principal.
- Texto corrido: cuerpo mínimo **16px en móvil** (por debajo, el navegador hace zoom solo), nunca menos de 12px en ningún sitio, y altura de línea entre 1.5 y 1.75.
- La jerarquía se ve **entrecerrando los ojos**: en cada vista hay un solo elemento dominante y el orden de lectura es evidente. Si todo pesa lo mismo, falta jerarquía.
- Los recursos estructurales (bordes, divisores, numeración, fondos alternos) **codifican información**; si no separan nada real, se quitan.
- El alto de las filas, la densidad y la alineación son consistentes en toda la app: números a la derecha, texto a la izquierda, y la misma columna de acciones en el mismo sitio en todas las tablas.
