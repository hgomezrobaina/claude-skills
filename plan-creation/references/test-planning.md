# Planificar las pruebas

Lo lee `plan-creation` al escribir las secciones de pruebas de `design.md` y de `tasks.md`.

## Planificar las pruebas end-to-end

### Enumerar los escenarios

"Todos los escenarios posibles" se obtiene de forma sistemática, no por intuición. Recorre estas cinco fuentes para cada historia de usuario:

1. **Cada salida del punto de entrada.** Todo error de la cadena entrada → caso de uso → dominio: uno por cada permiso distinto (403), no encontrado (404), cada conflicto de precondición de estado (409 — cada precondición es un escenario), validación del payload (400: obligatorios, rangos, formatos). Además el camino feliz y **todo lo que persiste o dispara** (entidades que se crean de rebote, auditoría, cambios de estado, eventos, correos).
2. **Cada rama de la interfaz.** Cada condición que muestra u oculta un control (permiso **y** estado), cada validador del formulario, y los estados vacío, cargando y error.
3. **Variantes de datos y actores.** Con todos los permisos, sin el permiso, solo lectura, dueño contra no dueño, sin organización asignada, usuario inactivo, "sobre sí mismo". Y cada estado de la entidad en que la acción aplica o no.
4. **Navegación.** Entrar por URL directa sin permiso, recargar a mitad del flujo, volver atrás.
5. **Aislamiento.** Que la acción afecte solo a la fila o entidad objetivo y no a otras. Por eso los datos sembrados llevan cantidades distintas por estado.

Si un escenario no vale la pena probarlo end-to-end (por ejemplo, porque ya lo cubre una suite de integración y la interfaz no cambia), no lo descartes en silencio: proponlo como exclusión y pregunta.

### Documentarlos en `design.md`

La sección `## Pruebas end-to-end` lleva una **matriz de escenarios**, una fila por escenario:

| ID | HU / criterio | Escenario | Datos sembrados | Acción | Aserción UI | Aserción backend | Spec |
|---|---|---|---|---|---|---|---|
| E2E-1 | HU-2 · c1 | Operador con `USERS.MANAGE` crea un usuario | `admin` (nuevo) | Llenar form + guardar | Fila nueva con el email | `POST` 201 + `GET /users/:id` lo devuelve | `users/create-user.cy.ts` |
| E2E-2 | HU-2 · c1 | Operador sin `USERS.MANAGE` | `read-only` (nuevo) | — | Control positivo visible, botón `not.exist` | — | `users/create-user.cy.ts` |

Debajo de la matriz van:

- **Cobertura:** cada criterio de aceptación de `requirements.md` aparece en al menos una fila. Ninguno queda sin escenario salvo exclusión aprobada, anotada como Decisión.
- **Datos de prueba nuevos:** nombre del escenario/fixture/factory, qué siembra, qué expone y por qué tiene esa forma (control positivo, cantidades distintas).
- **Selectores nuevos** que la interfaz tiene que exponer, con la convención del proyecto (ids de DOM derivados, `data-testid`, roles accesibles). Nunca se selecciona por texto libre si el proyecto tiene otra convención.

### Diagramar los flujos de prueba

La matriz dice **qué** se prueba; el diagrama dice **qué hace una persona, en qué orden, para recorrerlo**. Se deriva de la matriz (la matriz manda: si no coinciden, se corrige el diagrama) y sirve para revisar el diseño y para probar a mano lo construido. **(Decisión del usuario, 2026-11-20.)**

- **Uno por historia de usuario** (o por pantalla si una historia cruza varias), como `docs/specs/<estado>/<orden>-<slug>/diagrams/plan-<us-n o pantalla>.mmd` en Mermaid `flowchart TD`. El `.mmd` es la única fuente: `design.md` no copia el bloque, muestra la imagen exportada.
- **Forma:** el primer nodo es el punto de partida (actor y datos sembrados); cada nodo rectangular es una **acción del usuario en la interfaz** (abrir, llenar, guardar, recargar, volver); cada rombo es una **condición** que bifurca (permiso, estado de la entidad, dato válido o inválido, lista vacía o con datos); cada **hoja** es lo que se ve en pantalla y termina con su ID (`· E2E-3`). Lo que se verifica solo en el backend queda en la columna de la matriz, no en el diagrama.
- **Cobertura:** cada fila de la matriz aparece en al menos una hoja y ninguna hoja queda sin ID (salvo una exclusión aprobada, marcada `· excluido`). Una rama que no termina en un ID es un escenario que falta en la matriz: se agrega o se pregunta.
- **Exportación:** antes de entregar `design.md`, desde la raíz del workspace:
  ```bash
  bash ~/.claude/skills/plan-implementation/scripts/plan-files.sh diagrams <carpeta-del-spec>
  bash ~/.claude/skills/plan-implementation/scripts/plan-files.sh diagrams-check <carpeta-del-spec>
  ```
  El primero genera al lado de cada `.mmd` un `.png` (escala 2, fondo blanco) y un `.pdf`; el segundo confirma que las imágenes están al día y que los IDs de los diagramas y de la matriz coinciden. El `.mmd`, el `.png` y el `.pdf` **se commitean** con el spec. Si falta `mmdc`, se instala global (`npm i -g @mermaid-js/mermaid-cli`); si Puppeteer no trae su navegador, se apunta a uno existente con `~/.config/mermaid/puppeteer.json` (`{"executablePath": "<ruta>", "headless": "shell"}`).
- **Al cerrar el plan**, `plan-implementation` deriva de estos el **recorrido de prueba** con los datos reales y, si el proyecto usa Cypress, un **video por cada `E2E-n` de interfaz** (ver su paso 6): por eso cada título de test lleva su `E2E-n`.

### Traducirlos en `tasks.md`

Una sección `## N. Pruebas end-to-end` con tareas para: los datos sembrados y su espejo en la suite, los selectores que falten, un archivo de spec por bloque con los IDs E2E que cubre, correr la suite, y confirmar que cada test nuevo **puede fallar** (invertir la aserción una vez). La verificación de cada tarea de prueba es correr su spec, no "probar a mano".

## Proveedores externos en las pruebas

Ninguna prueba depende de un tercero que no controlamos (regla 10 de `rules.md`). Si el plan usa un proveedor (pago, IA, correo, SMS, almacenamiento…):

- **Unitarias:** cada puerto tiene un **doble en memoria** (fake con comportamiento, no un mock por llamada) que el test configura: éxito, rechazo, timeout, respuesta inesperada o incompleta. El adaptador real se prueba aparte, contra respuestas grabadas del proveedor, solo en su traducción.
- **End-to-end:** el proveedor se **simula** con un adaptador falso elegido por configuración del entorno de pruebas (o por el escenario sembrado). El sandbox del proveedor solo con Decisión del usuario, y nunca como única cobertura de un caso.
- **Matriz:** cada fallo del proveedor que el producto maneja es una fila (`E2E-n` o `UT-n`): pago rechazado, proveedor caído, respuesta tardía, webhook duplicado o fuera de orden.
- **`design.md` § Dependencias externas** nombra el doble de cada puerto; crearlo es una tarea de `tasks.md` antes de las pruebas que lo usan.

## Planificar las pruebas unitarias

Las pruebas end-to-end no reemplazan a las unitarias: una regla de cálculo, una transformación, un mapper, un store o un cliente de API se protege con un test unitario rápido, y el e2e se reserva para lo que solo se ve de punta a punta. **(Decisión del usuario, 2026-11-20.)**

- **Si el proyecto usa Vitest** (`vitest.config.*` o `vitest` en `package.json`; lo detectas en el paso de convenciones), carga la skill global **`vitest-unit-testing`** al escribir esta sección y úsala para decidir frontera, entorno, mocks y ubicación. Si el proyecto usa otro runner, esta sección se escribe igual con el runner que el repo ya tenga. Si no tiene ninguno, pregunta.
- **`design.md`** lleva una sección `## Pruebas unitarias` con una matriz corta, una fila por unidad con lógica propia (función pura, servicio, store, mapper, cliente): `ID` (`UT-1`…) · unidad (`archivo:línea`) · contrato observable · casos (feliz, bordes, error) · colaboradores que se mockean y cuáles se dejan reales · archivo de test siguiendo la convención del repo. Lo que solo cablea (re-exports, componentes sin lógica) no entra: se dice por qué.
- **Cada escenario e2e que dependa de una regla de cálculo o transformación** referencia el `UT-n` que la cubre, para no probar la misma regla dos veces por la interfaz.
- **`tasks.md`** lleva una sección `## N. Pruebas unitarias` antes de las e2e: una tarea por archivo de test con los `UT-n` que cubre, y la verificación es correr ese archivo (`vitest run <ruta>`), más confirmar que cada test nuevo **puede fallar** (romper la regla una vez).
