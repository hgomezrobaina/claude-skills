# Reglas de interfaz: accesibilidad (§ 7)

Se lee al cerrar cada tarea de interfaz y al declarar lo que la pantalla exige en accesibilidad. Parte de `ui-rules.md` (índice y precedencia en § 0).

## 7. Accesibilidad

El suelo, no un extra. Cada punto es verificable:

- **Contraste**: texto normal **≥ 4.5:1**; texto grande (≥ 24px, o ≥ 18px en negrita) y elementos de interfaz (iconos, bordes de campo, anillo de foco) **≥ 3:1**. Si el color de marca no da contraste con texto blanco, se usa un tono más oscuro del rol, no se aclara el texto.
- **Área pulsable mínima de 24×24px CSS** (WCAG 2.2 AA), y **44×44 en lo que se usa con el dedo**: campos, botones de barra inferior, acciones de fila en móvil. El icono puede ser más chico; el área, no. (El 44pt/48dp que piden las guías de iOS y Android es para app nativa; en web el mínimo exigible es 24.)
- **Nombre accesible en todo control**: `aria-label` en los de solo icono, label asociado en todo campo, y texto de enlace que diga a dónde va (nunca "aquí").
- **Teclado**: todo lo pulsable se alcanza con `Tab` en un orden lógico, `Enter`/`Espacio` lo activan, `Escape` cierra lo que se abrió. `tabindex` nunca es mayor que 0. Nada de `div` con `onClick` sin rol ni teclado: se usa el elemento nativo.
- **Foco en capas**: un modal o drawer atrapa el foco mientras está abierto, lo coloca dentro al abrir y **lo devuelve al disparador al cerrar**. El anillo de foco **no puede quedar tapado** por una barra fija, un sticky o un banner: si el elemento enfocado queda debajo de algo, es un hallazgo.
- **El orden de tabulación es el orden visual.** Si no coincide, se arregla el orden del DOM, no con `tabindex`.
- **Todo arrastrar y soltar tiene alternativa**: la misma operación se puede hacer con un clic (menú, botones de mover) y con el teclado. Un reordenamiento que solo existe arrastrando queda fuera del alcance de medio equipo.
- El layout aguanta el **escalado de texto del sistema** y el zoom del navegador al 200% sin romperse ni truncar lo importante.
- **Semántica nativa antes que `role`**: `button`, `a`, `ul/li`, `table/th`, `fieldset/legend`. Si hay `role`, lleva los atributos que ese rol exige. Los niveles de encabezado no se saltan.
- **Formularios**: el error se liga al campo con `aria-describedby`, el campo inválido lleva `aria-invalid`, los obligatorios se anuncian.
- **Cambios que no están donde mira el usuario se anuncian**: `aria-live` para errores y resultados que llegan solos, `aria-busy` o texto de estado en la carga, `aria-expanded` + `aria-controls` en lo que despliega.
- Los iconos decorativos van `aria-hidden`.
- Nada que solo funcione con hover: toda interacción tiene equivalente de teclado.
