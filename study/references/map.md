# Paso 2 — El mapa (pregunta 1)

> ¿Cuáles son los conceptos centrales en los que se basa el contenido y cómo se conectan entre sí?

Un experto no sabe más datos sueltos que un novato: los tiene **organizados** alrededor de pocas ideas centrales. El mapa hace visible esa organización y fija el orden en que conviene aprender.

## Cómo se construye

Se construye **con** el usuario, no se le entrega hecho:

1. Pedirle primero que nombre lo que cree que son los conceptos centrales, a partir de lo que leyó en el diagnóstico y las fuentes. Registrar su lista en `map/map.md` ("Primera versión del usuario").
2. Contrastar con lo que dicen las fuentes. Agregar lo que falta, quitar lo que es detalle y no concepto central, explicando por qué con cita.
3. Para cada concepto: una definición de una o dos líneas **con cita**.
4. Para cada relación: un verbo explícito, no una flecha vacía. "A **es un caso particular de** B", "A **causa** B", "A **necesita** B para definirse", "A **se opone a** B". Cada relación también con cita.
5. Identificar las **ideas umbral**: los conceptos que, una vez entendidos, reorganizan todo lo demás. Se marcan en el mapa.
6. Del grafo de "necesita para entenderse" sale el **orden de unidades**: primero lo que no depende de nada.

## Archivos

- `map/map.md` (plantilla `assets/map.md`): la lista del usuario, los conceptos con definición y cita, las relaciones con verbo y cita, las ideas umbral, el orden de unidades y su justificación.
- `map/map.mmd`: el diagrama en Mermaid (`flowchart LR`), con las relaciones etiquetadas con su verbo. Las ideas umbral con un estilo distinto. GitHub lo renderiza si también se pega dentro de `map.md` en un bloque ```mermaid.

## Revisar si hay que dividir

Con el mapa ya investigado, volver a aplicar los criterios de `references/splitting.md`. Si ahora se cumplen, proponer la división y preguntar.

## Puerta

- El usuario explica el mapa con sus palabras: qué son los conceptos centrales y por qué el orden es ese. Su explicación se guarda textual en `map.md`. Si no puede, se trabaja el mapa hasta que pueda.
- El usuario aprueba el orden de unidades.
- Nada en `[sin fuente]`.

Crear las carpetas de unidades vacías (`units/01-<concept>/`…) con `scripts/scaffold.py units`, commit, push, resumen y parar.
