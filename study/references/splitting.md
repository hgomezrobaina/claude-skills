# Dividir un tema en una ruta de planes

Un tema demasiado grande en un solo plan hace que el mapa sea ilegible, las unidades se acumulen sin cerrarse y el examen mida poco de mucho. Partirlo en planes cortos con su propio cierre mantiene la carga cognitiva manejable y da puntos de control reales.

## Cuándo proponerlo

Se evalúa en el paso 0 (con el mapa preliminar) y se vuelve a evaluar en el paso 2 (con el mapa ya investigado). Se propone dividir si se cumple **cualquiera**:

- Más de **10-12 conceptos centrales** en el mapa.
- El mapa tiene **grupos poco conectados**: islas que se tocan en uno o dos puntos. Cada isla es un plan natural.
- Hay **requisitos previos que son temas en sí mismos** y el diagnóstico mostró que faltan (para machine learning: álgebra lineal, probabilidad). Cada requisito es un plan anterior.
- La estimación para llegar a la profundidad pedida supera **15-20 horas** de estudio.

Nunca se divide sin preguntar. Se presenta la propuesta con: los planes, qué conceptos entra en cada uno, de qué depende cada uno, el orden resultante y por qué se cumple el criterio. El usuario acepta, ajusta o rechaza; si rechaza, se sigue con un plan único y se anota en `PLAN.md` que la división se propuso y se descartó, con su motivo.

Si en el paso 2 de un plan único aparece que hay que dividir, se propone igual: los archivos ya hechos se reparten entre los nuevos planes con `git mv`, para no perder su historia.

## Orden

- Cada plan declara en `ROUTE.md` de qué planes depende.
- El orden es el de esas dependencias: primero los que no dependen de nada.
- Planes sin dependencia entre sí se marcan **paralelos**; el usuario elige cuál hacer primero.
- **Estricto**: un plan no se abre hasta que todos sus planes previos estén **cerrados** (examen aprobado con ≥ 90 %).
- El número de carpeta refleja el orden: `01-…`, `02-…`. Dos planes paralelos llevan números consecutivos y la marca en `ROUTE.md`.

## Estructura

```
<slug>/
├── ROUTE.md          # objetivo global, motivo de la división, grafo de dependencias (Mermaid),
│                     # tabla de planes con estado y plan activo, decisiones de la ruta
├── 01-<plan>/        # estructura completa de un plan (ver SKILL.md), con su propio PLAN.md
├── 02-<plan>/
├── …
└── final/
    ├── feynman/v1/   # explicación integradora de todo el tema
    └── exams/        # examen final que cruza planes
```

Crear con `scripts/scaffold.py route <slug> --plans 01-a 02-b …` y luego cada plan se completa al abrirse.

## Información propia por plan

Cada plan tiene **sus** fuentes, mapa, unidades, Feynman, exámenes, errores y repaso. Si una fuente sirve a dos planes, se registra en ambos con su propio id y la nota "también en `02-<plan>` como S04". No hay carpeta de fuentes compartida: cada plan tiene que poder leerse solo.

## Repaso dentro de una ruta

`scripts/due.py` recorre todos los planes. Al abrir sesión, lo vencido de **cualquier** plan de la ruta se repasa antes de seguir con el plan activo. Cerrar un plan no cierra su repaso.

## Cierre de la ruta

Con todos los planes cerrados:

1. **Feynman final** (`final/feynman/`): el usuario explica el tema entero a un novato, enfatizando cómo se conectan los planes.
2. **Examen final** (`final/exams/`): preguntas de profesor que **cruzan planes** ("¿cómo usa X del plan 1 la idea Y del plan 3?", "¿qué se rompe en Z si quitas el supuesto del plan 2?"). Misma regla del 90 %.
3. `ROUTE.md` y `README.md` marcan la ruta como cerrada.
