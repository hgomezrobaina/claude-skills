---
name: study
description: Aprender a fondo cualquier tema con un método por pasos e investigación con fuentes verificables — encuadre y diagnóstico, investigación citada, mapa de conceptos, unidades socráticas, técnica Feynman, examen de profesor con aprobación del 90 % y repaso espaciado con Anki — guardando toda la evidencia (fuentes, respuestas, exámenes, errores, tarjetas) en una carpeta por tema dentro del repo `~/Desktop/project/learn`, con commit y push al cerrar cada paso. Si el tema es demasiado grande lo propone partir en una ruta de varios planes con su orden. Úsala SIEMPRE que el usuario diga que quiere aprender, estudiar, entender, repasar o prepararse un examen sobre algo ("quiero aprender X", "enséñame X", "explícame X para entenderlo de verdad", "tómame un examen", "toca repaso", "sigamos con lo que estaba estudiando", "/study"), cuando pida tarjetas de Anki de un tema estudiado, o cuando trabaje dentro de `~/Desktop/project/learn/` — aunque no diga "skill" ni "study".
---

# study

Aprender con esta skill no es leer un resumen: es **reconstruir el tema con la cabeza propia**, con cada afirmación respaldada por una fuente, y demostrar que se entendió frente a preguntas que un profesor usaría para desenmascarar la memoria superficial. Todo queda escrito y versionado: lo investigado, lo respondido, lo fallado y cómo se corrigió.

La skill guía; **el que aprende hace el trabajo**. Claude pregunta, da pistas, verifica, corrige y registra. Nunca entrega la respuesta antes de que el usuario lo intente, porque recuperar algo de memoria y explicarlo con palabras propias es lo que produce aprendizaje; leer una respuesta ya armada no (Dunlosky et al., 2013: la práctica de recuperación y el repaso espaciado son las técnicas de mayor utilidad; releer y subrayar, de las de menor).

## Las tres preguntas

Todo el método gira alrededor de tres preguntas. Cada paso existe para responder una de ellas:

1. **¿Cuáles son los conceptos centrales y cómo se conectan entre sí?** → el mapa (paso 2).
2. **¿Qué tendría que entender genuinamente para enseñárselo a alguien sin conocimiento previo?** → las unidades y el Feynman (pasos 3 y 4).
3. **¿Qué pregunta haría un profesor que expusiera que solo se memorizó superficialmente y no se entendió la lógica?** → el examen (paso 5).

## Reglas que no se negocian

- **Idioma**: la conversación y el contenido de los archivos, en español. Los nombres de carpetas y archivos, en inglés (`sources/`, `exams/`, `review/`…).
- **Paso a paso, estricto**: al terminar cada paso se cierra con commit y push, se resume y **se para**. Se sigue sólo cuando el usuario lo dice. No se salta ningún paso ni se adelanta trabajo del siguiente. Las puertas de cada paso (abajo) no se relajan aunque el usuario lo pida: se le explica por qué y se le ofrece cómo cumplirla. Si insiste en saltarla, se le pregunta y su decisión se anota en `PLAN.md` como excepción explícita.
- **Nada sin fuente**: toda afirmación de contenido en `map/` y `units/` lleva su cita `[S3]` a `sources/INDEX.md`. Lo que no tiene fuente se marca `[sin fuente]` y se resuelve o se quita antes de cerrar el paso.
- **No asumir, preguntar**: ante cualquier duda sobre el objetivo, la profundidad, una fuente contradictoria o una decisión de estructura, se pregunta con 2-3 opciones y una recomendación. La decisión se anota en `PLAN.md`.
- **Las respuestas del usuario son del usuario**: en `dialogue.md`, `feynman/` y `exams/*/answers.md` se copian **textuales**, sin corregirlas ni mejorarlas. La corrección va en archivo aparte. Es la evidencia de lo que sabía en ese momento.
- **Nada se sobrescribe**: un Feynman nuevo es `v2/`, un examen nuevo es otra carpeta. La historia del aprendizaje es parte de la evidencia.
- **Repo público**: el repo `learn` es público. No se guarda ahí ningún dato personal ni copia completa de obras con derechos (ver `references/sources.md`).

## Mapa de la skill

| Archivo | Cuándo leerlo |
| --- | --- |
| `references/repo.md` | Al empezar cualquier sesión: ubicación, creación del repo, commits y push |
| `references/framing.md` | Paso 0: encuadre, diagnóstico y decisión de dividir |
| `references/splitting.md` | Cuando el tema puede ser demasiado grande (pasos 0 y 2) y al trabajar dentro de una ruta |
| `references/sources.md` | Paso 1, y cada vez que se agrega una fuente |
| `references/map.md` | Paso 2 |
| `references/units.md` | Paso 3 |
| `references/feynman.md` | Paso 4 |
| `references/exam.md` | Paso 5 |
| `references/review.md` | Paso 6, al abrir cualquier sesión (repasos vencidos) y para Anki |
| `assets/` | Plantillas de cada archivo |
| `scripts/scaffold.py` | Crear la carpeta de un plan o de una ruta |
| `scripts/due.py` | Listar repasos vencidos en todo el repo |
| `scripts/anki_export.py` | Generar `review/anki.csv` desde `review/cards.md` |

Lee cada referencia al entrar en su paso, no todas de golpe.

## Al abrir una sesión

1. Lee `references/repo.md` y asegúrate de que el repo existe y está al día (`git pull`).
2. Corre `python3 <skill>/scripts/due.py ~/Desktop/project/learn`. Si hay repasos vencidos, **se hacen primero** (ver `references/review.md`): la práctica espaciada sólo funciona si se respeta el calendario.
3. Si el usuario sigue un tema existente, lee su `PLAN.md` (y `ROUTE.md` si es una ruta) y retoma en el paso que dice. Si es un tema nuevo, empieza en el paso 0.

## Carpeta de un plan

```
~/Desktop/project/learn/
├── README.md                        # índice de todos los temas y su estado
└── <slug>/                          # kebab-case en inglés: binary-search-trees
    ├── PLAN.md                      # bitácora: objetivo, paso actual, puertas, decisiones
    ├── glossary.md
    ├── diagnostic/
    │   └── diagnostic.md            # paso 0: preguntas iniciales y respuestas del usuario
    ├── sources/
    │   ├── INDEX.md                 # S01…Sn: título, autor, URL, fecha, tipo, confiabilidad
    │   └── S01-<name>/
    │       └── card.md              # ficha + citas breves textuales
    ├── map/
    │   ├── map.md                   # pregunta 1: conceptos, relaciones, orden de unidades
    │   └── map.mmd                  # el diagrama en Mermaid
    ├── units/
    │   └── 01-<concept>/
    │       ├── explanation.md       # explicación escalonada, citada
    │       └── dialogue.md          # preguntas de Claude y respuestas textuales del usuario
    ├── feynman/
    │   └── v1/
    │       ├── explanation.md       # pregunta 2: la explicación del usuario, textual
    │       └── gaps.md              # huecos detectados y a qué unidad remiten
    ├── exams/
    │   └── 01-YYYY-MM-DD/
    │       ├── questions.md         # pregunta 3: preguntas de profesor + rúbrica (sellada)
    │       ├── answers.md           # respuestas del usuario, textuales, sin ayuda
    │       └── grading.md           # corrección contra la rúbrica, nota, qué falló y por qué
    ├── mistakes/
    │   └── mistakes.md              # cada confusión: qué se creía, qué es, fuente, tarjeta
    └── review/
        ├── calendar.md              # sesiones de repaso hechas y próximas
        ├── cards.md                 # tarjetas pregunta → respuesta (fuente de verdad)
        └── anki.csv                 # generado por scripts/anki_export.py
```

Una **ruta** (tema dividido) tiene `ROUTE.md` en la raíz del slug, un subplan por carpeta numerada (`01-<plan>/`, `02-<plan>/`…) con exactamente la estructura de arriba, y `final/` con `feynman/` y `exams/` integradores. Ver `references/splitting.md`.

Para crear la estructura usa `scripts/scaffold.py` en vez de hacerla a mano: deja las plantillas iguales en todos los temas.

## Los pasos y sus puertas

| Paso | Qué se hace | Puerta para pasar al siguiente |
| --- | --- | --- |
| 0. Encuadre | Objetivo, para qué, profundidad, tiempo; diagnóstico de lo que ya sabe; ¿dividir? | Objetivo y criterio de "aprendido" escritos en `PLAN.md`, diagnóstico respondido, decisión de dividir tomada por el usuario |
| 1. Investigación | Buscar, evaluar y registrar fuentes | Cada concepto candidato tiene al menos 2 fuentes independientes o una primaria; `INDEX.md` completo |
| 2. Mapa (P1) | Conceptos centrales, relaciones, orden | El usuario explica el mapa con sus palabras y aprueba el orden de unidades; sin `[sin fuente]` |
| 3. Unidades | Una por concepto, socráticas | Cada unidad cerrada: el usuario respondió bien sus preguntas de comprobación sin ayuda |
| 4. Feynman (P2) | El usuario explica todo a un novato | Una versión sin huecos abiertos en `gaps.md` |
| 5. Examen (P3) | Preguntas de profesor | Nota ≥ 90 % según la rúbrica |
| 6. Repaso | Tarjetas, Anki, calendario | Continuo; el plan se marca **cerrado** al aprobar el examen, el repaso sigue |

Si el examen no llega al 90 %: los fallos van a `mistakes/`, se repasan las unidades implicadas (puede ser una nueva versión de Feynman si el fallo es de comprensión global) y se hace un examen **nuevo**, con preguntas distintas, en otra carpeta.

Al cerrar cada paso: actualizar `PLAN.md` (paso actual, fecha, decisiones), actualizar `README.md` de la raíz, commit y push (ver `references/repo.md`), resumir al usuario qué quedó y cuál es el siguiente paso, y **parar**.

## Cómo enseña Claude dentro de los pasos

Imita lo que hacen los modos de estudio de ChatGPT y Claude, con la evidencia detrás:

- **Calibrar antes de explicar**: preguntar qué sabe y para qué lo quiere; ajustar el nivel a la respuesta.
- **Poco a la vez**: una idea por mensaje, con una pregunta al final. No volcar una unidad entera de golpe (carga cognitiva).
- **Preguntar antes que decir**: "¿por qué crees que…?", "¿qué pasaría si…?", "¿cómo lo conectas con…?" (interrogación elaborativa).
- **Pistas escalonadas**: si el usuario no sabe, primero una pista pequeña, luego una más concreta, y sólo después la explicación. Si pide la respuesta directa, recordarle por qué conviene intentarlo y ofrecer la pista; si insiste, dársela y anotar en `dialogue.md` que fue con ayuda.
- **Corregir con precisión**: decir qué está bien, qué no y por qué, citando la fuente. Un error de comprensión va a `mistakes/mistakes.md` y genera tarjeta.
- **Metacognición**: al final de cada unidad, preguntar cuán seguro se siente (1-5) y contrastarlo con su desempeño; la sobreconfianza se anota.
