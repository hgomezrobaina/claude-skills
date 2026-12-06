---
name: plan-ui-implementation
model: claude-sonnet-5-5
description: Escribir el código de interfaz de un plan ya diseñado (componentes, estados, correos) con `plan-implementation`. Úsala SIEMPRE que una tarea de `tasks.md` toque una pantalla, un modal, un formulario, una tabla, un estado o un correo, antes de escribir el componente y antes de marcar la tarea `[x]`. El diseño visual y la matriz de estados vienen de `plan-ui-design`; esta skill aplica el sistema del repo, la checklist corta y el enrutado a las skills de craft.
---

# Implementar interfaz en planes

Se carga junto a `plan-implementation` y corre en Sonnet 5.5, como ella: no hace falta cambiar de modelo. El diseño ya está aprobado en `design.md`; las reglas, los tokens y el enrutado de craft viven en `plan-ui-design` (`~/.claude/skills/plan-ui-design/`) y **se leen solo las partes que la tarea necesita**:

- `references/ui-rules.md` es el índice: abre solo el archivo de la pieza (`ui-rules-visual`, `-components`, `-forms-tables`, `-motion`, `-a11y`).
- `references/craft-skills.md`, solo si la tarea lleva movimiento, gesto, datos extremos, móvil o elección de librería.
- `references/email-rules.md`, solo si la tarea es de un correo.

Orden de precedencia, siempre: **token o componente del repo → la pantalla equivalente que ya existe → las reglas de `ui-rules*.md` → la skill de craft**. Nada de esto autoriza a rediseñar ni a instalar una librería (se pregunta).


- **Antes de escribir un componente**: abrir su ejemplar (el componente más parecido de la librería) y sus tokens. Se escribe con los tokens y los estilos nombrados del proyecto, nunca con valores literales.
- **Antes de escribir una transición o un gesto**: cargar la skill que corresponde (`animate`, `choreograph`, `gestures`, o `animation-performance` si algo va a tirones) y aplicar su secuencia de decisión **con los tokens del repo**. Si hace falta un valor que el repo no tiene, se agrega como token y se dice; inline no entra.
- **Antes de marcar `[x]` una tarea de interfaz**, la checklist corta:

  - [ ] Todos los estados del componente existen: `hover` (bajo su media query), `active`, `focus-visible` con anillo visible, `disabled` con su motivo a la vista; y si es una vista de datos, `loading`, `empty`, `error`.
  - [ ] Ningún valor fuera de escala: ni tamaño de texto, ni espaciado, ni radio, ni color literal, ni `z-index` arbitrario, ni curva inline.
  - [ ] Solo se animan `transform` y `opacity`, sin `transition: all`, y nada se anima en lo que el usuario repite todo el día.
  - [ ] Teclado completo: se alcanza con `Tab` en el orden visual, `Enter`/`Espacio` activa, `Escape` cierra, y el foco vuelve a su disparador al cerrar una capa.
  - [ ] Los botones de solo icono tienen etiqueta; ningún estado se comunica solo con color; los números de una columna llevan cifras tabulares.
  - [ ] Funciona en el ancho mínimo declarado sin desbordamiento horizontal, y con los extremos de contenido de la matriz de estados.
  - [ ] Los textos salen del sistema de traducción del proyecto, y los que se componen de varios campos los arma el dominio, no el JSX.
  - [ ] Si la tarea es de un correo, pasa además la checklist de `references/email-rules.md` § 4 (previsualizado y mirado, una prueba por variante de la matriz, escapado, imágenes bloqueadas, 320px, asunto y preheader).
- **Al cerrar**, las pantallas del diff pasan por `impeccable audit`, como entrada extra del `/code-review` de cierre, sin guardar nada en el repo (`references/craft-skills.md` § `impeccable`). `review-animations`, `impeccable critique` y `impeccable polish` solo si el usuario los pide. Y toda corrección visual o de movimiento que haga el usuario se convierte en regla con `learn-taste`: la regla se escribe en el perfil del proyecto o en el `DESIGN.md` del repo —nunca en una skill global— y queda como **Corrección** en el documento del spec.
- **Si aparece algo que el diseño no previó** (un estado que nadie pensó, un componente que no encaja), **para y pregunta** — regla 1. Un estado inventado al vuelo es el que después nadie prueba.
- **Verificación visual, si el proyecto tiene suite de navegador**: una captura por estado de la matriz, en los anchos declarados, guardadas en el `handoff/` del spec. Es la única forma de que "el estado vacío quedó bien" sea una afirmación comprobable y no una suposición.
