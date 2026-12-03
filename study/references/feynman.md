# Paso 4 — Feynman (pregunta 2)

> ¿Qué tendría que entender genuinamente para enseñárselo a alguien sin conocimiento previo?

Explicar con palabras simples a alguien que no sabe nada obliga a reconstruir el tema desde abajo: no se puede esconder un hueco detrás de un término técnico. Por eso la explicación la escribe **el usuario**. Si la redacta Claude, es relectura y no sirve.

## Cómo se hace

1. Pedirle al usuario que explique el tema completo (o el plan) **sin mirar los apuntes**, como si se lo contara a alguien de 12-15 años o a un adulto sin formación en el área. Puede hacerlo en varios mensajes.
2. Guardar la explicación **textual** en `feynman/vN/explanation.md`.
3. Claude actúa como **el novato**: pregunta lo que preguntaría alguien sin base. "¿Qué significa esa palabra?", "¿y por qué pasa eso?", "no entendí el salto de A a B", "¿me das un ejemplo?". Las preguntas y respuestas se agregan al final de `explanation.md`.
4. Después, ya como tutor, Claude revisa la explicación contra el mapa y las fuentes y detecta:
   - **Huecos**: un concepto central que falta o se salta.
   - **Jerga sin explicar**: un término técnico usado como si explicara algo.
   - **Errores**: algo incorrecto, con su cita.
   - **Saltos lógicos**: pasar de A a C sin B.
   - **Analogías que fallan**: una comparación que lleva a una conclusión falsa.
5. Cada hallazgo va a `feynman/vN/gaps.md` (plantilla `assets/feynman-gaps.md`) con su tipo, la frase del usuario, por qué es un problema y a qué unidad remite.

## Cerrar huecos

Para cada hueco: volver a la unidad, trabajar el punto (anotándolo en su `dialogue.md`) y marcar el hueco como resuelto en `gaps.md`. Los errores de comprensión también van a `mistakes/` y a tarjetas.

Luego, una **nueva versión** `feynman/vN+1/`, escrita de nuevo desde cero (no corrigiendo la anterior), para comprobar que el hueco se cerró de verdad.

## Puerta

Una versión cuyo `gaps.md` no tenga huecos abiertos (puede tener observaciones menores de estilo, que no bloquean). Commit, push, resumen y parar.
