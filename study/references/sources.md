# Paso 1 — Investigación y fuentes

Objetivo: reunir el material con el que se construirá el tema, saber cuánto confiar en cada pieza y poder rastrear cualquier afirmación hasta su origen.

## Cómo buscar

- Empezar por el material obligatorio si lo hay (S01).
- Buscar en la web con varias consultas en paralelo. Priorizar, en este orden:
  1. **Primarias**: artículo científico original, especificación o estándar, documentación oficial, libro de texto reconocido, datos oficiales.
  2. **Secundarias de calidad**: revisiones, apuntes universitarios, enciclopedias con referencias (Stanford Encyclopedia of Philosophy, Wikipedia sólo como mapa hacia sus referencias).
  3. **Divulgación**: blogs técnicos, vídeos, cursos. Sirven para intuición y ejemplos; no bastan solas para una afirmación central.
- Leer la fuente, no el resumen del buscador. Si no se pudo leer (muro de pago, caída), se anota y no cuenta como verificada.
- Buscar activamente **desacuerdos**: si dos fuentes se contradicen, se registra la contradicción y se le muestra al usuario. Puede ser un concepto discutido, una versión vieja o un error.

## Qué cuenta como verificado

Una afirmación central del mapa o de una unidad está verificada si la respalda:

- una fuente primaria, o
- dos fuentes secundarias independientes (que no se copian entre sí).

Si no, se marca `[sin fuente]` o `[una fuente]` y se resuelve antes de cerrar el paso en que aparece.

## Registro

`sources/INDEX.md` (plantilla en `assets/sources-INDEX.md`) lleva una fila por fuente:

| Id | Título | Autor / organización | Año | Tipo | URL | Archivo | Consultada | Confiabilidad | Para qué sirve |

- **Tipo**: primaria / secundaria / divulgación.
- **Confiabilidad**: alta / media / baja, con una razón corta (revisión por pares, autor reconocido, sin referencias, desactualizada…).
- **Archivo**: enlace a una copia en el Wayback Machine (`https://web.archive.org/save/<url>` si no la hay; si no se puede, se deja "—").

Cada fuente tiene su carpeta `sources/S01-<name>/card.md` (plantilla `assets/source-card.md`) con: la ficha, un resumen de qué aporta y **citas breves textuales** con su página o sección, que son las que se citan después.

## Derechos y repo público

El repo es público. Por eso:

- **Sí**: ficha, resumen propio, citas breves textuales (unas líneas) con su referencia, enlaces y enlaces de archivo.
- **No**: el PDF, el capítulo o la página completa de una obra con derechos, ni capturas de material de pago.
- **Sí con licencia**: un PDF o texto completo de dominio público o con licencia abierta (CC BY, CC BY-SA, CC0…), anotando la licencia en la ficha.

## Cierre del paso

- `INDEX.md` completo, cada fuente con su ficha.
- Cada concepto candidato del mapa preliminar con su respaldo (o la nota de que se cae del mapa).
- Contradicciones encontradas, listadas en `PLAN.md` y comentadas con el usuario.

Commit, push, resumen (cuántas fuentes, de qué tipo, qué contradicciones) y parar.

Durante los pasos siguientes se pueden agregar fuentes; se registran igual y se nombran en el commit del paso.
