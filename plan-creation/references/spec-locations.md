# Dónde vive un spec según su estado

Compartido por `plan-creation` y `plan-implementation`. `plan-creation` lo usa para ubicar un spec nuevo; `plan-implementation` lo usa para moverlo cuando su estado cambia.

Dentro de `docs/specs/` (o `<repo>/docs/specs/` en un plan de un solo repo) la carpeta de cada spec no queda suelta: vive bajo una de tres subcarpetas según en qué punto está el plan, y el agente la mueve **en el momento** en que el estado cambia — nunca se deja para ordenar después. **(Decisión del usuario, 2026-11-12.)**

**Los nombres de estas subcarpetas son siempre en inglés (`pending`, `in-progress`, `finished`), aunque el resto del plan esté en español; nunca `pendientes`, `en-proceso` ni `terminados`. (Decisión del usuario, 2026-11-20.)**

| Subcarpeta | Cuándo |
|---|---|
| `docs/specs/pending/<nivel>/<orden>-<slug>/` | El spec existe (al menos `requirements.md`) pero la implementación todavía no arrancó: `tasks.md` no existe, o existe pero ninguna de sus tareas está marcada `[x]` todavía. |
| `docs/specs/in-progress/<orden>-<slug>/` | Ya se marcó al menos una tarea de `tasks.md` o se commiteó al menos una sección (regla 4), y el plan todavía no cerró. |
| `docs/specs/finished/<orden>-<slug>/` | El plan cerró: todas las tareas que le tocan al agente están `[x]` (las que quedan para otro equipo, si el perfil del proyecto las separa en un documento de handoff, no cuentan en contra) y se entregó el reporte final de "Implementar un plan", paso 8. |

- **Un spec nuevo se crea directamente en `pending/<nivel>/`**: la ubicación y la importancia que se preguntan en la fase 0 (paso 4 de `plan-creation`) deciden la subcarpeta.
- **Al marcar la primera tarea `[x]`** (arranca el paso 3 de "Implementar un plan"), el agente mueve la carpeta completa de `pending/<nivel>/` a `in-progress/` (conservando el prefijo `<orden>`) en ese mismo momento, antes de seguir con la tarea siguiente.
- **Al cerrar el plan** (paso 8 de "Implementar un plan": reporte final entregado, sin tareas abiertas del agente), el agente mueve la carpeta de `in-progress/` a `finished/`.
- **Si un spec ya cerrado necesita más trabajo** (el usuario pide retomarlo o ampliarlo), vuelve a `in-progress/` apenas se marca la primera tarea nueva, igual que un spec que arranca por primera vez.
- **Cómo se mueve:** si `docs/specs/` no es parte de un repo git (workspace multi-repo con raíz sin `.git`, ver fase 0 de `plan-creation`), es un `mv` directo de la carpeta, sin pedir permiso aparte. Si vive dentro de un repo (`<repo>/docs/specs/...`), es un `git mv` de la carpeta completa, y el movimiento se commitea al instante como cualquier otro cambio del spec (regla 4 de `references/rules.md`, § commit de los documentos del plan), en un commit aparte del código de la sección.
- **El perfil del proyecto puede declarar que esta organización no aplica** (por ejemplo, un repo que ya tiene su propia convención de carpetas para specs); en ese caso se sigue lo que diga el perfil.

## Orden dentro de cada carpeta: el más reciente primero

**Cada carpeta de spec se llama `<orden>-<slug>`**, donde `<orden>` son 4 dígitos de un **contador global descendente** (`9987-analytics-reports`). El explorador ordena por nombre, así que el spec creado más recientemente (el número más bajo) queda siempre arriba, en `pending/<nivel>/`, `in-progress/` y `finished/`. **(Decisión del usuario, 2026-12-03.)**

- **El número es de creación y no se reasigna nunca.** Al mover el spec entre estados conserva su prefijo; así cada carpeta sigue ordenada por cuándo nació cada spec.
- **El `<slug>` sigue siendo la identidad del plan:** el de las ramas, los commits y las menciones. El prefijo es solo orden y no forma parte del slug (rama `feat/analytics-reports`, no `feat/9987-analytics-reports`).
- **No se calcula a mano:** `plan-files.sh next-slot <docs/specs>` imprime el próximo número (el más bajo que exista entre `pending/<nivel>/`, `in-progress/` y `finished/`, menos 1; 9999 si no hay ninguno).
- **La fecha exacta de creación va en la cabecera de `requirements.md`** (`**Fecha:**`), no en el nombre.
- **Los enlaces entre specs llevan el nombre con prefijo** (`../../finished/9950-otro-plan/requirements.md`). Al mover una carpeta de estado se corrigen los enlaces que apuntan a ella o salen de ella, y `plan-files.sh links-check <spec>` (más `spec-check`) confirma que no quedó ninguno roto antes de commitear el movimiento.

## `pending/` por nivel de importancia

**Dentro de `pending/` los specs se agrupan por la importancia que el usuario le dio al plan** (la que se pregunta en la fase 0 y queda en `requirements.md`, línea `**Importancia:**`). **(Decisión del usuario, 2026-12-03.)**

| Carpeta | Importancia |
|---|---|
| `pending/1-urgent/` | `urgente` |
| `pending/2-medium/` | `media` |
| `pending/3-low/` | `baja` |

- Los números `1-`, `2-` y `3-` existen para que el explorador los ordene de más a menos importante (sin ellos `low` quedaría antes que `medium`). Los nombres van en inglés.
- **Si cambia la importancia**, la carpeta se mueve al otro nivel y se actualiza `**Importancia:**` en `requirements.md`, en el mismo commit.
- **Al pasar a `in-progress/`** la carpeta sale del nivel y queda plana; la importancia sigue anotada en `requirements.md`. `in-progress/` y `finished/` no se agrupan por nivel.
- **Un spec sin importancia no puede crearse:** la fase 0 la pregunta siempre.

## `todo/`: pendientes sin plan

`docs/todo/` (hermana de `docs/specs/`) guarda lo que se decidió hacer después y todavía no tiene plan: una mejora que salió de un `pending-items.md`, una idea, un hueco anotado. Se organiza **igual que `pending/`**, porque solo hay pendientes: **(Decisión del usuario, 2026-12-10.)**

```
docs/todo/
├── 1-urgent/<orden>-<slug>/todo.md
├── 2-medium/<orden>-<slug>/todo.md
└── 3-low/<orden>-<slug>/todo.md
```

- **La prioridad se pregunta siempre** (`urgente` / `media` / `baja`) al crear un todo, igual que la importancia de un plan: nunca se asume ni se deja una carpeta por defecto. Cada todo lleva en su cabecera `- **Prioridad:** <urgente|media|baja>` con la Decisión del usuario que la fijó.
- **Cada todo es una carpeta `<orden>-<slug>/`** con un `todo.md` adentro (nombres en inglés y kebab-case, como todo en `docs/`). El `<orden>` son 4 dígitos de un **contador propio descendente** (9999, 9998…), independiente del de los specs, igual que en "Orden dentro de cada carpeta": el número más bajo es el último que se creó y queda arriba. No se calcula a mano: `plan-files.sh next-todo-slot <docs/todo>`.
- **El número no se reasigna.** Si la prioridad cambia, la carpeta se mueve al otro nivel conservando su prefijo y se actualiza `**Prioridad:**` en el mismo commit.
- **Cuando un todo se convierte en plan, el todo se elimina** (la carpeta completa, con `git rm`, en el mismo commit en que el plan queda creado). El plan nace con su propio `<orden>` y su importancia (se pregunta de nuevo; puede heredar la prioridad del todo si el usuario lo confirma) y su `requirements.md` anota de qué todo salió, en texto, sin enlace. Un todo nunca queda vivo apuntando a un plan.
- **Los enlaces a un todo llevan la ruta completa** (`docs/todo/<nivel>/<orden>-<slug>/todo.md`). Desde un todo, `docs/specs/` queda a `../../../specs/`.
- **Un todo que no se hará** se borra igual, con la razón en el mensaje de commit.

## `handoff/`

**Todo lo que el plan produzca para otro equipo va en `handoff/`, dentro de la carpeta del plan** (`docs/specs/<estado>/<orden>-<slug>/handoff/`): el documento de encargo, una propuesta técnica, un reporte de defecto, la respuesta a un handoff ajeno, y los PDF si el perfil del proyecto los pide. Nunca en una carpeta por tema fuera de `docs/specs/`, nunca sueltos en la raíz del plan mezclados con los cuatro documentos principales. **(Decisión del usuario, 2026-11-12.)** El motivo es doble: un informe guardado lejos pierde el rastro del trabajo del que nació, y sus enlaces al plan se pudren cada vez que el plan cambia de carpeta de estado. Adentro, los enlaces al propio plan son `../requirements.md` y el plan enlaza al informe como `./handoff/<archivo>`, así que mover el plan de estado no rompe ninguno de los dos. Si el plan entrega a más de un equipo, los documentos conviven en ese mismo `handoff/`, cada uno con su destinatario en la cabecera, y un `README.md` ahí adentro dice qué es cada uno y qué se espera. Al mover un plan de estado, `handoff/` se mueve con él sin tocar nada adentro.

## `diagrams/`

Los diagramas de flujo de prueba viven en `docs/specs/<estado>/<orden>-<slug>/diagrams/`: `plan-*.mmd` (de `design.md`) y `walkthrough-*.mmd` (del recorrido de prueba del cierre), cada uno con su `.png` y su `.pdf` exportados al lado por `plan-files.sh diagrams`. Los tres archivos se commitean con el spec y se mueven con él al cambiar de estado. Los documentos los enlazan como `./diagrams/<archivo>`. **(Decisión del usuario, 2026-11-20.)**

## `mockup/`

Si el usuario aceptó el mockup HTML opcional (`plan-ui-design/references/mockup-rules.md`), vive en `docs/specs/<estado>/<orden>-<slug>/mockup/` (`index.html` y `base.css`). **Sí se commitea** y se mueve con el spec al cambiar de estado. **(Decisión del usuario, 2026-11-27.)**

## `videos/`

Los clips de video de los casos end-to-end viven en `docs/specs/<estado>/<orden>-<slug>/videos/`: un `E2E-n.mp4` por cada caso que se prueba por interfaz, generados por la tarea `M.2b` de `plan-implementation` con `plan-files.sh videos`. **No se commitean**: si el spec vive dentro de un repo, `videos/` tiene que estar ignorada por git (`docs/specs/**/videos/` en el `.gitignore`), y `plan-files.sh videos` se niega a grabar si no lo está. Son regenerables con el mismo comando en cualquier máquina. Mientras se generan, los intermedios (subtítulos, marcas de tiempo y videos crudos) están en `videos/.work/`, que se borra al terminar bien. Las casillas de `test-walkthrough.md` los enlazan como `./videos/E2E-n.mp4`, así que moverse de `pending/` a `in-progress/` y a `finished/` no rompe ningún enlace. **(Decisión del usuario, 2026-11-27.)**
