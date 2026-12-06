---
name: plan-ui-design
model: claude-opus-5-5
description: Diseño de interfaz dentro de un plan de implementación (`requirements.md` → `design.md` → `tasks.md`). Úsala SIEMPRE que un plan toque una pantalla, modal, formulario, tabla, estado vacío o de error, un correo o un componente de la librería compartida; se carga junto a `plan-creation` (sección de interfaz de `design.md`) y sola al revisar o pulir una pantalla existente. El código lo escribe `plan-ui-implementation`. Levanta el sistema visual del repo con pruebas, declara todos los estados de cada pantalla, trata la librería compartida como un contrato y aplica reglas verificables de tipografía, espaciado, color, movimiento y accesibilidad.
---

# Diseño de interfaz en planes

Esta skill es la parte visual y de interacción de un plan: se carga junto a `plan-creation` (al diseñar), que manda en el método, los documentos y las paradas. Que la pantalla salga con el aspecto y los estados que la app ya tiene, y que tocar un componente compartido sea decisión del usuario con sus consumidores a la vista.

## Regla 0: el sistema de la app manda

El lenguaje visual del proyecto es la fuente de verdad. Estas reglas **no autorizan a rediseñar nada**: llenan los huecos que el repo no decide y detectan la deriva. Un plan de feature nunca introduce otra tipografía, otra paleta, otra escala ni otro sistema de primitivos; si el sistema actual no alcanza, eso se pregunta (regla 1 de `rules.md`).

Orden de precedencia, siempre: **token o componente del repo → la pantalla equivalente que ya existe → las tablas de `references/ui-rules.md`**.

## Los archivos de referencia

| Archivo | Para qué | Cuándo se lee |
|---|---|---|
| `references/ui-evidence.md` | Levantar el sistema vigente del repo con pruebas (tokens, inventario de la librería, pantalla equivalente) y, si hace falta, escribir su `DESIGN.md` | **Antes** de escribir la sección de interfaz de `design.md` |
| `references/ui-rules.md` | Índice de las reglas verificables y los olores que son hallazgo; las reglas están en `ui-rules-visual`, `-components`, `-forms-tables`, `-motion` y `-a11y` | Se abre solo el archivo de la pieza que se diseña |
| `references/ui-findings.md` | Cuándo un problema del código existente es un hallazgo real, y cómo se toca un componente compartido (es un contrato) | Al encontrar algo mejorable, y antes de modificar la librería |
| `references/craft-skills.md` | Qué skill global de craft se carga para cada pieza (movimiento, coreografía, gestos, datos extremos, móvil, elección de librería), con qué precedencia, y qué no autoriza ninguna | Solo si la pieza lleva movimiento, gesto, datos extremos, móvil o elección de librería; no se lee por defecto |
| `references/mockup-rules.md` | El mockup HTML opcional: cuándo se ofrece, cómo se genera con los tokens reales y cómo se itera | Con `design.md` aprobado, si el plan crea o rediseña una pantalla, antes de `tasks.md` |
| `references/email-rules.md` | Los correos: la evidencia que se levanta, las reglas verificables del HTML de correo, la matriz de correos y qué va en cada documento | Si el plan crea o cambia un correo, una notificación por correo o el layout que comparten |

No se repite aquí lo que ya fija `~/.claude/skills/plan-creation/references/rules.md`: la componetización extrema, el tope de 80 líneas por componente, las props agrupadas en objetos, buscar en la librería antes de crear y preguntar cuando falta un componente son su **regla 6**, y siguen vigentes tal cual.

## Las skills de craft aportan, no mandan

Hay skills globales de craft de interfaz (movimiento, gestos, datos extremos, móvil, elección de librería y cinco subcomandos de `impeccable`: `harden`, `clarify`, `polish`, `audit`, `critique`); la lista y el enrutado completos están en `references/craft-skills.md`. **Se carga la que corresponde a la pieza, en el momento de escribirla**, nunca todas por si acaso.

Entran **por debajo** del sistema del repo: la precedencia pasa a ser **token o componente del repo → la pantalla equivalente → `references/ui-rules.md` → la skill de craft**. Ninguna autoriza, por sí sola, instalar una librería (eso es la regla 6: se pregunta), escribir como literal un valor de sus tablas (una curva o una duración entra como **token** del tema), ni rediseñar algo que ya existe.

`hallmark` y `stageshow` quedan **fuera de las pantallas del producto**: la primera diseña una página o un sitio nuevo y autónomo —y su propia regla es no tocar un diseño que ya existe salvo que el usuario la nombre—, la segunda hace UI falsa para ilustrar marketing, y nada de lo que produce entra en la librería de componentes. Si un plan parece necesitarlas, es una **pregunta al usuario**, no un camino que se toma solo.

El enrutado completo —qué skill para qué situación, qué se toma de cada una y qué no— está en `references/craft-skills.md`.

## Al planificar (con `plan-creation`)

Esto se intercala en el flujo que ya tiene esa skill; no es un flujo paralelo.

1. **Evidencia primero** (paso 3 de su flujo, "Investigar el código"): además de la ruta de la feature, se levanta el sistema visual con `references/ui-evidence.md` — tokens, inventario de la librería compartida, primitivos, iconos, y la **pantalla equivalente** que el diseño va a imitar, citada con `archivo:línea`. Sin esto, lo que venga después es invención.

2. **Decisión por pieza.** Para cada parte de la pantalla, una de cuatro, y la cuarta es nueva:

   | Decisión | Cuándo | Qué exige |
   |---|---|---|
   | **Reutilizar** | El componente de la librería sirve tal cual | Nombrarlo con su ruta y las variantes que usa |
   | **Extender** | Casi sirve: le falta una variante o un estado | Es un cambio de contrato: `references/ui-findings.md` § "Tocar un componente compartido" |
   | **Crear** | No hay nada que sirva | Regla 6: se avisa y se pregunta (librería, local o externa). Nunca en silencio. Si una librería externa podría resolverlo, el candidato concreto sale de `pick-ui-library` (mirando primero el `package.json` del repo) y la Decisión sigue siendo del usuario |
   | **Mejorar** | El que hay está por debajo del estándar (le falta `focus-visible`, no tiene estado vacío, el color es su único indicador) | Hallazgo con prueba. Si entra en el alcance, su tarea; si no, `pending-items.md` |

3. **Matriz de estados** — el artefacto que más errores evita. Una fila por pantalla o región, una columna por estado, y **cada celda dice qué se ve**:

   | Pantalla / región | Cargando | Vacío | Sin resultados (filtro) | Error | Sin permiso | Extremos de contenido |
   |---|---|---|---|---|---|---|
   | Listado de coches | Skeleton de 5 filas | "Aún no hay coches" + botón de alta | "Ningún coche coincide" + limpiar filtros | Mensaje en la tabla + reintentar | El botón de alta no se renderiza | VIN de 17, nombre de 80, precio de 7 cifras |

   Las columnas se adaptan a la pantalla (un formulario tiene `enviando` y `error de envío`; un modal, `cerrando`). **Cada celda de esa matriz se convierte en una fila de la matriz de escenarios end-to-end** de `design.md`: es la misma lista vista desde el otro lado, y es como se garantiza que los estados no se queden sin construir ni sin probar.

   **Los valores de la columna de extremos salen del catálogo de `break-ui`** (nombre larguísimo, email sin puntos de corte, nombre de una letra, campo ausente, cero ítems y miles, texto no latino, emoji, números extremos), con datos plausibles del dominio real y, cuando exista, el límite real del esquema o del contrato. Lo que no se hace es cablear en la app su toggle de datos de demostración: acá esos valores viven en la matriz y en los escenarios end-to-end. **La columna de error sale de la checklist de `impeccable harden`** (red caída, timeout, cada código HTTP que el contrato devuelve, validación, permiso, límite de peticiones, operaciones simultáneas), y los textos nuevos de cada celda se escriben con `impeccable clarify`.

4. **Movimiento y accesibilidad, declarados, no improvisados.** En la sección de interfaz del diseño, dos líneas: qué se anima (con su duración y su token de curva, o **"nada"**, que es la respuesta correcta en lo que se usa cien veces al día) y qué exige la pantalla en accesibilidad (foco, teclado, anuncios, contraste de los estados nuevos). Los valores están en `references/ui-rules-motion.md` (§ 6) y `ui-rules-a11y.md` (§ 7). Si hay movimiento de verdad —una entrada, un drawer, varios elementos que se mueven juntos, un gesto—, la decisión se toma con la skill que corresponda (`animate`, `choreograph`, `gestures`) y queda escrita con el criterio aplicado en una línea (*"gate de frecuencia de `animate`: se usa decenas de veces al día → sin animación"*); el enrutado está en `references/craft-skills.md`.

5. **En `requirements.md`**, los criterios de aceptación de las historias que tocan interfaz incluyen los estados y el comportamiento, en lenguaje verificable: *"con el filtro aplicado y sin coincidencias, la tabla muestra el vacío de filtro con la acción de limpiar, no el vacío inicial"*. Un criterio de interfaz que no se puede comprobar mirando la pantalla no es un criterio.

6. **En `tasks.md`**, tres cosas que normalmente faltan:
   - una tarea por **estado** que haya que construir, no una sola tarea "la pantalla" (los estados vacío y de error son los que se olvidan al final);
   - si el plan toca la librería compartida, la tarea de **cada consumidor a verificar**;
   - la **verificación de interfaz** en la verificación estándar de las tareas de UI: además de build, typecheck y lint, la checklist corta de abajo.

7. **Si el plan manda un correo, eso también es interfaz**: se diseña con `references/email-rules.md` — la plantilla equivalente del repo citada con `archivo:línea`, la decisión por pieza sobre el layout compartido (que es un contrato), la **matriz de correos** con sus variantes, los textos exactos (asunto, preheader, cuerpo, CTA) y de dónde sale cada cadena. Que lo envíe el backend o otro equipo no exime de diseñarlo: el diseño va igual, y la implementación al handoff que use el proyecto.

## Al implementar

Lo escribe la skill `plan-ui-implementation` (Sonnet 5.5), que se carga con `plan-implementation`. Esta skill solo aporta el diseño aprobado, la matriz de estados y las reglas que esa lee.

## Al revisar una pantalla existente (sin plan)

Cuando el usuario pide "mejora esta pantalla" sin un spec de por medio:

1. Se delimita **una superficie** (una pantalla o una familia de pantallas de una misma tarea), no el repo.
2. Se traza la ruta renderizada y se levanta la evidencia (`references/ui-evidence.md`).
3. Cada problema pasa la **puerta de prueba** y el pase de falsación de `references/ui-findings.md`. Lo que no pasa, no se reporta.
4. Se entrega la tabla de hallazgos priorizada y se pregunta cuál se arregla. Si alguno es grande, se ofrece convertirlo en un spec propio con `plan-creation`.

## Checklist de interfaz antes de entregar `design.md`

- [ ] La sección de interfaz cita la **pantalla equivalente** que imita (`archivo:línea`) y en qué se aparta de ella.
- [ ] Cada pieza de la pantalla tiene su decisión (reutilizar / extender / crear / mejorar), y toda "crear" o "extender" tiene la Decisión del usuario, nunca un componente dado por hecho.
- [ ] Si se toca la librería compartida: sus consumidores están **buscados** (no supuestos) y clasificados en hereda / verificar / excluir, cada "verificar" con su tarea.
- [ ] Está la **matriz de estados**, y cada celda tiene su escenario en la matriz end-to-end (o una exclusión aprobada).
- [ ] Están declarados el movimiento (o su ausencia) y lo que la pantalla exige en accesibilidad.
- [ ] Está declarado el **ancho mínimo** en que la pantalla tiene que funcionar, y qué hace una tabla densa cuando no cabe.
- [ ] Ningún valor visual del diseño está fuera de la escala del proyecto; ninguno es un literal cuando existe el token.
- [ ] Los hallazgos sobre código existente que no entran en el alcance están en `pending-items.md`, con su prueba; ninguno se "arregla de paso".
- [ ] Toda decisión de movimiento tiene su criterio escrito —o declara que no se anima—, y ningún valor traído de una skill de craft entró como literal: curva y duración son tokens del repo.
- [ ] Si el plan manda un correo, `design.md` trae su **matriz de correos**, los textos exactos con su origen, la plantilla equivalente citada y quién lo implementa (`references/email-rules.md`).
- [ ] Si el plan toca una landing o una ilustración de marketing (territorio de `hallmark` / `stageshow`), está la Decisión del usuario que lo autoriza y declarado qué parte del sistema del repo se respeta igual.
- [ ] Ningún componente nuevo de la librería existe sin poder responder **por qué el sistema actual no lo expresa**.
