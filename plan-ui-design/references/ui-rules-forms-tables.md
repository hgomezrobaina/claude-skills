# Reglas de interfaz: formularios, tablas y gráficos (§§ 4 y 5)

Solo si la pantalla tiene un formulario, una tabla, una lista larga o un gráfico. Parte de `ui-rules.md` (índice y precedencia en § 0).

## 4. Formularios

- Todo campo tiene **label visible** (el `placeholder` no es label) y el `placeholder`, si está, muestra un ejemplo, no la instrucción.
- El texto de ayuda vive **debajo del campo**, siempre presente, y no aparece solo al fallar.
- **Validación al salir del campo** (`blur`) y al enviar, no en cada tecla. El error se muestra junto al campo, dice **qué hay que hacer** ("El VIN tiene 17 caracteres"), no "Campo inválido".
- Al enviar con errores: si hay **uno**, el foco va a ese campo; si hay **varios**, el foco va a un resumen enfocable arriba del formulario, con un enlace por error, y los errores **siguen pintados** en cada campo. Los errores se anuncian (`role="alert"` o `aria-live`).
- El mensaje de error dice **qué pasó, cómo arreglarlo y por dónde salir** (reintentar, editar, pedir ayuda). "Entrada inválida" a secas es un hallazgo.
- **Tipos de campo semánticos** (`email`, `tel`, `number`, `date`) con su `autocomplete`. Los gestores de contraseñas funcionan, se puede pegar, y las contraseñas tienen su botón de mostrar.
- Un formulario largo **autoguarda** o avisa antes de perderse: cerrar un modal con cambios sin guardar pide confirmación.
- Los campos obligatorios se marcan de forma consistente, y se anuncian (`required`/`aria-required`).
- El botón de envío muestra su estado de envío y **queda bloqueado mientras envía** para no duplicar la operación; si está deshabilitado por validación, el motivo está a la vista.
- El orden de los campos sigue el orden mental de la tarea, agrupado por secciones con su título. Nada de dos columnas en un formulario de una sola tarea en pantalla estrecha.
- Un formulario largo no se pierde: si el usuario puede salir a mitad, se decide explícitamente si se guarda el borrador o se avisa antes de salir.
- Lo que el sistema puede saber, no lo pregunta (valores por defecto sensatos, el dato que ya tiene de otra pantalla).

## 5. Tablas y listas

- **Columnas con propósito**: cada una se justifica, y el orden es el de la pregunta que responde la tabla. Las acciones van al final.
- Los números se alinean a la derecha con `tabular-nums` y la misma cantidad de decimales en toda la columna; las unidades y monedas se formatean en el dominio, no en el JSX.
- **El encabezado se queda visible** al hacer scroll (sticky) cuando la tabla pasa de una pantalla.
- Orden, filtros y paginación son **visibles y reversibles**: se ve qué filtro está aplicado y se puede quitar de uno en uno.
- La fila entera es clicable solo si su acción principal es obvia; si no, el enlace está en una celda. Una fila clicable con botones dentro necesita que los botones detengan la propagación.
- **Selección múltiple**: el contador de seleccionados y las acciones en lote aparecen en una barra, no escondidos en un menú.
- Las listas largas no se pintan enteras: desde unos **50 elementos** visibles toca paginar o virtualizar con lo que el proyecto ya tenga.
- La columna por la que se ordena lo declara (`aria-sort`), no solo una flecha pintada.
- **Gráficos**: leyenda visible y cerca, ejes con sus unidades y su granularidad, números y fechas en el formato del idioma activo, y las series distinguibles por algo más que el color (forma, patrón o etiqueta directa). Contraste de los datos **≥ 3:1** contra el fondo. Nada de tartas con más de cinco porciones. Un gráfico siempre tiene su alternativa en texto o tabla, y su tooltip es alcanzable sin ratón. Si falla la carga: mensaje y reintento, no un gráfico roto. Y su estado vacío es "todavía no hay datos" con la guía de qué falta, no unos ejes en blanco.
