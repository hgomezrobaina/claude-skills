# Paso 0 — Encuadre y diagnóstico

Objetivo: saber **qué** se quiere aprender, **para qué**, **hasta dónde**, y **desde dónde** se parte. Sin esto, la investigación no tiene criterio de qué sirve y el examen no tiene contra qué medirse.

## 1. Preguntas de encuadre

Se hacen de a pocas (no un formulario de diez), en español:

- ¿Qué quieres aprender exactamente? Si es vago ("física"), ayudar a acotarlo con opciones.
- ¿Para qué? (un trabajo, un examen formal, un proyecto, curiosidad). Define la profundidad y el tipo de examen.
- ¿Qué profundidad? Proponer tres niveles concretos para este tema: **conceptual** (entender y explicar), **operativo** (aplicar y resolver problemas), **experto** (discutir casos límite, comparar enfoques, leer literatura primaria).
- ¿Cuánto tiempo tienes, y en cuántas sesiones por semana?
- ¿Hay material obligatorio (un libro, un temario, un curso)? Si lo hay, es fuente S01 y define el alcance.

## 2. Diagnóstico

5-8 preguntas cortas, de menor a mayor dificultad, sobre lo que el tema supone como base y sobre el tema mismo. Se guardan en `diagnostic/diagnostic.md` con las respuestas textuales del usuario y, al final, una lectura breve: qué sabe, qué no, qué creía que sabía y no (sobreconfianza), qué requisitos previos faltan.

No se corrige en detalle aquí: sólo se registra. Las respuestas no se dan; el tema se aprenderá en las unidades.

## 3. Mapa preliminar y decisión de dividir

Con lo que ya se sabe del tema (sin investigación todavía), esbozar en `PLAN.md` una lista provisional de conceptos centrales y sus requisitos. Luego aplicar los criterios de `references/splitting.md`.

- Si **no** hace falta dividir: se anota "plan único" y por qué.
- Si **sí**: se propone la ruta (planes, contenido, orden, justificación) y **se pregunta al usuario**. Él decide: aceptar, ajustar o seguir como plan único. Su respuesta se anota en `PLAN.md` (o `ROUTE.md`) como decisión, con la fecha.

## 4. Cierre del paso

`PLAN.md` debe tener:

- Objetivo en una frase y el para qué.
- Profundidad elegida.
- **Criterio de "aprendido"**: qué podrá hacer el usuario al terminar (por ejemplo, "explicar X a alguien sin base y resolver problemas del tipo Y sin apuntes"). El examen se diseña contra esto.
- Tiempo disponible.
- Resultado del diagnóstico en tres líneas.
- Decisión de dividir.

Crear la carpeta con `scripts/scaffold.py`, commit, push, resumen y parar.
