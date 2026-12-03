# Paso 5 — Examen (pregunta 3)

> ¿Qué pregunta podría hacer un profesor que expusiera que la persona ha memorizado de forma superficial y no ha entendido la lógica?

El examen no pregunta definiciones: pregunta lo que **sólo** puede responder quien entendió por qué las cosas son como son.

## Tipos de pregunta

Un examen mezcla al menos cuatro de estos tipos, y cada concepto central del mapa aparece en al menos una pregunta:

- **Transferencia**: aplicar la idea a un caso que no apareció en las unidades.
- **Qué pasaría si**: cambiar un supuesto y predecir la consecuencia.
- **Por qué no**: "¿por qué no se hace de esta otra forma (razonable pero equivocada)?".
- **Contraejemplo**: "da un caso donde esto no se cumple" o "¿esto siempre es cierto?".
- **Diagnóstico de error**: un razonamiento con un error sutil para que el usuario lo encuentre y explique.
- **Conexión**: relacionar dos conceptos del mapa que no se trabajaron juntos.
- **Explicar a otro**: explicar en tres líneas a alguien con una confusión concreta.
- **Predicción numérica o cualitativa** antes de calcular, cuando el tema lo permite.

Se evitan las preguntas que se aciertan repitiendo una frase de los apuntes.

## Preparación

1. Crear `exams/NN-YYYY-MM-DD/` (`NN` correlativo).
2. Escribir `questions.md` (plantilla `assets/exam-questions.md`): 8-12 preguntas con su puntaje. Cada pregunta lleva su **rúbrica**: qué tiene que contener una respuesta completa, qué da puntaje parcial, qué la invalida, y la cita que respalda la respuesta correcta.
3. La rúbrica se escribe **antes** de que el usuario responda y no se le muestra. Por eso en `questions.md` va en una sección final "Rúbrica" que no se lee al usuario. Si se cambia después, hay que justificar el cambio en `grading.md`.
4. Commit de `questions.md` antes de empezar (`study(<slug>): exam NN prepared`), para que quede fechado que la rúbrica existía antes de las respuestas.

## Rendición

- Se le dan las preguntas al usuario (sin la rúbrica). Responde **sin apuntes y sin ayuda**: Claude no da pistas durante el examen. Si el usuario pide ayuda, se le recuerda la regla; si la recibe, esa pregunta vale 0.
- Las respuestas se copian **textuales** en `answers.md`.

## Corrección

`grading.md` (plantilla `assets/exam-grading.md`):

- Por pregunta: puntaje, qué cumplió de la rúbrica, qué faltó, y si el fallo es de **memoria** (sabía la lógica, olvidó un dato) o de **comprensión** (la lógica está mal).
- Nota final en porcentaje.
- **Aprobado** si ≥ 90 %.

Todos los fallos van a `mistakes/mistakes.md` y generan tarjeta.

## Si no aprueba

1. Fallos de memoria → tarjetas y repaso.
2. Fallos de comprensión → volver a las unidades implicadas; si el fallo es global, una nueva versión de Feynman.
3. Examen **nuevo**, en otra carpeta, con preguntas distintas que cubran especialmente lo fallado. No se repiten preguntas del examen anterior.

## Si aprueba

El plan queda **cerrado**: se marca en `PLAN.md`, en `ROUTE.md` si es una ruta (lo que habilita los planes que dependen de este) y en `README.md`. El repaso continúa. Commit, push, resumen y parar.
