# El repo `learn`

## Ubicación

Todo vive en `~/Desktop/project/learn/`, un repo git con remoto **público** en GitHub: `learn`, en la cuenta con sesión en `gh` (`gh auth status`). Rama `main`.

## Si el repo no existe

1. `mkdir -p ~/Desktop/project/learn` y copiar `assets/README.root.md` como `README.md` y `assets/gitignore` como `.gitignore`.
2. `git init -b main`. No hay `user.name` global: configurar la identidad **local** del repo copiando la de `~/.claude/skills` (`git -C ~/.claude/skills config --local user.name` / `user.email`). Primer commit.
3. `gh repo create learn --public --source . --push --description "Learning projects: sources, maps, Feynman explanations, exams and spaced review"`.
4. Si el remoto ya existe en GitHub pero no hay copia local: `gh repo clone learn ~/Desktop/project/learn`.

## Al abrir una sesión

`git -C ~/Desktop/project/learn pull --ff-only`. Si falla (cambios locales sin commitear o divergencia), se le muestra al usuario `git status` y se pregunta qué hacer; nunca se descarta nada.

## Commits

Al cerrar **cada paso** (y cada unidad, examen o sesión de repaso, que son pasos internos con evidencia propia):

- Stagear sólo las rutas del tema trabajado más `README.md` de la raíz: `git add <slug>/ README.md`. Nunca `git add -A`.
- Mensaje en inglés, formato `study(<slug>): <qué se cerró>`. Ejemplos:
  - `study(binary-search-trees): step 0 framing and diagnostic`
  - `study(binary-search-trees): unit 03-rotations closed`
  - `study(binary-search-trees): exam 02 passed (94%)`
  - `study(linear-algebra/02-eigenvalues): step 2 concept map`
  - `study(review): 2026-12-10 session, 14 cards`
- Terminar el mensaje con el trailer de coautoría que indique el sistema para esta sesión.
- `git push`. Si el push falla, avisar al usuario con el error; no forzar.

## Lo que no entra al repo

El repo es público:

- Nada de datos personales del usuario (nombre completo, correo, empresa, información privada que mencione al conversar). Si una respuesta del usuario incluye algo así, preguntarle antes de guardarla y proponer redactarlo.
- Nada de copias completas de libros, artículos de pago, PDFs con derechos o capturas de material privado. Ver `references/sources.md`.
- Nada de claves, tokens ni archivos de entorno.
