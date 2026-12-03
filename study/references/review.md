# Paso 6 — Repaso espaciado y Anki

Lo aprendido se olvida si no se recupera a intervalos crecientes. Repasar recuperando de memoria (no releyendo) en días espaciados es la técnica con más evidencia a favor.

## Las tarjetas

`review/cards.md` (plantilla `assets/review-cards.md`) es la **fuente de verdad** de las tarjetas. Cada tarjeta:

```markdown
### C012
- Pregunta: ¿Por qué un árbol AVL necesita rotaciones dobles en el caso izquierda-derecha?
- Respuesta: Porque una rotación simple deja el desbalance del otro lado; primero se convierte el caso en izquierda-izquierda y luego se rota. [S03]
- Origen: units/03-rotations
- Tags: avl rotaciones
```

Reglas de una buena tarjeta:

- **Una idea por tarjeta**. Si la respuesta tiene una lista larga, son varias tarjetas.
- **Preguntas de por qué y de aplicación**, no sólo de definición.
- La respuesta corta, con su cita.
- Origen: la unidad, examen o error de donde salió. Las de `mistakes/` llevan el tag `error`.
- Los ids `C001…` son correlativos dentro del plan y no se reutilizan.

Se crean tarjetas al cerrar cada unidad, por cada error y por cada fallo de examen.

## Anki

Anki es la herramienta del repaso diario: programa cada tarjeta según cómo la respondió el usuario.

1. Generar el archivo: `python3 <skill>/scripts/anki_export.py <plan>/review/cards.md` → escribe `review/anki.csv`, con encabezados que Anki reconoce (separador, columnas, mazo, tags). El mazo es `learn::<slug>` (o `learn::<ruta>::<plan>`).
2. El usuario lo importa en Anki de escritorio: **Archivo → Importar** → elegir `anki.csv`. Las columnas ya están asignadas. La primera columna es el id: si se vuelve a importar el archivo con tarjetas nuevas, Anki actualiza las existentes en vez de duplicarlas (dejar la opción "actualizar existentes" activada).
3. Sincroniza con AnkiWeb para tenerlas en el móvil (AnkiDroid es gratis en Android; AnkiMobile es de pago en iPhone; AnkiWeb funciona en el navegador).

Se regenera `anki.csv` cada vez que cambian las tarjetas, y se le recuerda al usuario reimportar.

## Calendario con Claude

Además del repaso diario en Anki, hay sesiones de repaso con Claude, que miden con preguntas nuevas (no las de las tarjetas) si se mantiene la comprensión:

- Intervalos desde el cierre del plan: **1, 3, 7, 21 y 60 días**.
- Si una sesión sale mal (menos del 80 % de aciertos), el siguiente intervalo vuelve a empezar desde 1 día.
- `review/calendar.md` (plantilla `assets/review-calendar.md`) tiene una tabla con la próxima fecha (`Próximo repaso: YYYY-MM-DD`) que `scripts/due.py` lee, y el registro de cada sesión: fecha, preguntas, aciertos, qué se olvidó.

## Sesión de repaso

1. Correr `scripts/due.py` y empezar por lo vencido.
2. 5-10 preguntas de recuperación, mezclando conceptos (práctica intercalada), respondidas sin mirar.
3. Corregir; lo olvidado va a tarjetas (si no la tenía) o se refuerza la tarjeta existente.
4. Actualizar `calendar.md` con la sesión y la próxima fecha.
5. Commit `study(review): YYYY-MM-DD session, <slug>`, push.
