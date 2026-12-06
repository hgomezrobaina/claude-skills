# Reglas de interfaz verificables

Cada regla de aquí se escribe para poder **comprobarse en un diff o en pantalla**, no para discutirse. Son las que `plan-ui-design` aplica al diseñar, al implementar y al revisar.

No repiten lo que ya fija `~/.claude/skills/plan-creation/references/rules.md`: la componetización extrema, el tope de 80 líneas, las props agrupadas en objetos, buscar en la librería de UI compartida antes de crear un componente y preguntar cuando falta uno **viven en la regla 6 de ese archivo** y no se duplican aquí. Este archivo cubre lo que la regla 6 no dice: cómo tiene que verse y comportarse lo que se construye.

## 0. Precedencia: el repo manda

1. **Token o componente del repo.** Si el proyecto ya tiene el valor (una variable CSS, una clase de tema, un componente de la librería compartida), se usa ese, aunque no coincida con las tablas de abajo. Las tablas **no autorizan a reescribir el sistema del proyecto**.
2. **El patrón de la pantalla equivalente.** Si una pantalla del mismo tipo ya resolvió el caso (una tabla con filtros, un modal de confirmación, un formulario de alta), la nueva se comporta igual.
3. **Las tablas de este archivo**, solo para lo que el repo no decide todavía, y para detectar deriva: un valor del diff que no esté en la escala del proyecto ni en estas tablas es un hallazgo.

**Nunca se introduce un lenguaje visual nuevo** (otra familia tipográfica, otra paleta, otro radio, otra escala de sombras) dentro de un plan de feature. Si el sistema actual no alcanza, eso es un hallazgo que se pregunta (ver `ui-findings.md`), no una decisión que se toma al escribir el componente.

## Dónde está cada regla

No se lee todo: se abre solo el archivo de la pieza que se diseña o se escribe. Los números de sección se conservan.

| Archivo | Secciones | Cuándo |
|---|---|---|
| `ui-rules-visual.md` | § 1 tipografía, espaciado, radios, color | Cualquier pantalla nueva |
| `ui-rules-components.md` | §§ 2 y 3 estados obligatorios, layout y densidad | La matriz de estados y cada componente |
| `ui-rules-forms-tables.md` | §§ 4 y 5 formularios, tablas, listas, gráficos | Solo si la pantalla los tiene |
| `ui-rules-motion.md` | § 6 movimiento | Solo si anima algo o declara que no anima |
| `ui-rules-a11y.md` | § 7 accesibilidad | Al declararla y al cerrar cada tarea de interfaz |

Los olores de la § 8 viven en este archivo y se repasan al cerrar cada tarea.

## 8. Olores: lo que es hallazgo en cuanto se ve

En el diff o en pantalla, cada uno de estos se corrige o se pregunta:

- Un valor fuera de escala: `text-[19px]`, `p-[13px]`, `#3B82F6` inline, `z-[37]`, una `cubic-bezier` inline.
- `transition: all`, `h-screen`, `scale(0)` como entrada, `ease-in`, animar `width`/`height`/`top`/`left`.
- Un componente interactivo sin `focus-visible`, sin `disabled` o sin `active`.
- Una vista de datos sin `empty`, sin `loading` o sin `error` — o con "No hay datos" como único estado vacío.
- Un spinner centrado tapando una pantalla cuya forma se conoce.
- Un botón de solo icono sin etiqueta. Un `div` haciendo de botón.
- Color como único portador de un estado. Un `disabled` sin motivo visible.
- Degradados de fondo, `glow` como afordancia, dos acentos compitiendo, sombras inventadas fuera de la escala.
- Bordes de un solo lado en una card, dos radios iguales anidados, separación interna mayor que la externa.
- Texto en MAYÚSCULAS como estilo, `letter-spacing` tocado sin motivo, números sin `tabular-nums`.
- Una animación que el usuario no pidió en algo que usa cien veces al día.
- Un texto compuesto en el JSX a partir de varios campos (eso lo expone el dominio ya armado) o un literal sin el hook de traducción, si el proyecto es multiidioma.
