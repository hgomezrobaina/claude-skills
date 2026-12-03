# Paso 3 — Unidades

Una unidad por concepto del mapa, en el orden aprobado. Es donde se aprende de verdad, y por eso es socrática: el usuario razona, Claude guía.

## Dentro de una unidad

1. **Activar lo previo**: una pregunta que conecte con la unidad anterior o con algo que el usuario ya sabe.
2. **Explicar en tramos cortos**: una idea por mensaje, con un ejemplo concreto y su cita. Después de cada tramo, una pregunta que obligue a usar la idea (no "¿se entiende?", que siempre recibe un sí).
3. **Preguntas de por qué y qué pasaría si**: "¿por qué tiene que ser así?", "¿qué se rompe si quitamos X?", "¿en qué se diferencia de Y?".
4. **Ejemplos y contraejemplos**: pedirle al usuario que invente uno de cada. Un contraejemplo bien elegido prueba más comprensión que diez ejemplos.
5. **Pistas escalonadas** si se traba: pista pequeña → pista concreta → explicación. Si pide la respuesta, se le recuerda por qué conviene intentarlo; si insiste, se le da y se marca **(con ayuda)** en el diálogo.
6. **Comprobación**: 3-5 preguntas al final, respondidas sin mirar la explicación. Mezclar de recordar, de aplicar y de explicar.
7. **Confianza**: el usuario dice de 1 a 5 cuán seguro se siente. Si dijo 4-5 y falló la comprobación, se anota la sobreconfianza.

## Archivos

- `units/NN-<concept>/explanation.md` (plantilla `assets/unit-explanation.md`): lo que Claude explicó, ordenado y con citas. Es el apunte de la unidad. Se escribe a medida que avanza la conversación, no antes.
- `units/NN-<concept>/dialogue.md` (plantilla `assets/unit-dialogue.md`): cada pregunta de Claude y la respuesta **textual** del usuario, con la marca de si fue correcta, parcial o incorrecta, y si fue con ayuda. Al final, la comprobación y la confianza.
- Cada error de comprensión va a `mistakes/mistakes.md` y genera una tarjeta en `review/cards.md`.
- Los términos nuevos van a `glossary.md`.
- Las preguntas de comprobación que valga la pena recordar se agregan como tarjetas.

## Puerta de la unidad

Todas las preguntas de comprobación respondidas bien **sin ayuda**. Si alguna falla, se vuelve sobre ese punto y se hace una comprobación nueva con preguntas distintas (no las mismas, que ya se vieron).

## Cierre

Cada unidad cerrada es un commit (`study(<slug>): unit NN-<concept> closed`) y una pausa: resumen corto y la pregunta de si sigue con la siguiente. Las tarjetas nuevas se programan en el calendario (ver `references/review.md`).

El paso 3 se cierra cuando todas las unidades del mapa están cerradas.
