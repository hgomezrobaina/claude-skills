# Reglas de interfaz: sistema visual (§ 1)

Tipografía, espaciado, radios y color. Se lee al diseñar o escribir cualquier pantalla nueva. Parte de `ui-rules.md` (índice y precedencia en § 0).

## 1. Sistema visual

### Tipografía

La escala es cerrada: **cada tamaño de texto es un paso de la escala del proyecto**. Nada de `text-[19px]`, `1.4rem` ni un `font-size` inline. Si un valor cae entre dos pasos, se usa el **inferior**, con su altura de línea.

Escala de referencia (Tailwind, por si el repo no declara una propia) — tamaño / altura de línea en px:

| Paso | px / LH | Paso | px / LH |
|---|---|---|---|
| `text-xs` | 12 / 16 | `text-3xl` | 30 / 36 |
| `text-sm` | 14 / 20 | `text-4xl` | 36 / 40 |
| `text-base` | 16 / 24 | `text-5xl` | 48 / 48 |
| `text-lg` | 18 / 28 | `text-6xl` | 60 / 60 |
| `text-xl` | 20 / 28 | `text-7xl` | 72 / 72 |
| `text-2xl` | 24 / 32 | — | — |

**Estilos nombrados antes que tamaño + peso sueltos.** Un texto no se estiliza repitiendo utilidades en cada elemento: se usa el estilo nombrado del proyecto (una clase o token: `heading-1`, `body-3`, `button-md`, `caption-2`). Los grupos y para qué sirve cada uno:

| Grupo | Para qué | Tamaños típicos |
|---|---|---|
| `heading-1…6` | Títulos de página y de sección | 60, 48, 36, 30, 24, 20 |
| `title-1…5` | Títulos de card, ítems de lista, labels que encabezan un bloque, navegación | 20, 18, 16, 14, 12 |
| `body-1…6` | Texto corrido (dentro de cada tamaño, del peso más fuerte al regular) | 16 y 14 |
| `button-lg/md/sm/xs` | Solo texto dentro de botones | 18, 16, 14, 12 |
| `caption-1…5` | Metadatos, texto de ayuda, badges, marcas de tiempo, letra chica | 14 y 12 |

**El peso de cada grupo lo fija el repo**, no estas tablas: si los títulos del proyecto son `semibold`, todos lo son. Si hace falta un estilo que no existe, se añade **el siguiente número de su grupo** (`body-7`) construido con un paso de la escala; no se inventa un nombre ni un tamaño nuevo.

Reglas de composición del texto:

- Datos numéricos, precios y cualquier columna de números: `tabular-nums` (si no, las cifras bailan al actualizarse).
- Titulares: `text-balance`. Párrafos: `text-pretty`.
- Longitud de línea de texto corrido: **menos de 80 caracteres**.
- En UI densa (tablas, filas, chips), texto que puede desbordar lleva `truncate` o `line-clamp-*`, con el valor completo accesible (tooltip o detalle).
- No se toca el `letter-spacing` salvo pedido explícito.
- `sentence case` en labels, botones y títulos; **nada de MAYÚSCULAS** como recurso de estilo.

### Espaciado

Escala cerrada. Si el repo no declara una, esta: **0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96** px. Un valor intermedio se ajusta al token más cercano; `p-[13px]`, `gap-[7px]` o un `margin` inline son hallazgo.

- El espacio **dentro** de un bloque es siempre menor que el espacio **entre** bloques: si una card tiene 16px de separación interna entre sus elementos, entre cards hay 24 o más. Cuando la separación interna iguala o supera la externa, la agrupación se pierde — es el error de densidad más común y se ve a simple vista.
- La separación se resuelve con `gap` del contenedor, no con `margin` por hijo: así ningún hijo decide su propio espacio y el espaciado no se duplica al reordenar.
- La misma relación entre elementos tiene la misma separación en toda la app: si el label va a 4px de su campo en una pantalla, va a 4px en todas.

### Radios

Escala cerrada: **0, 2, 4, 6, 8, 12, 16, 24, full**. Lo habitual es que el proyecto los tenga por rol (`--radius-card`, `--radius-input`, `--radius-button`): entonces se usa el rol, nunca el valor.

**Radio anidado:** cuando una forma vive dentro de otra y el hueco entre ambas (el padding) es **menor que 32px**, el radio interno es `radio externo − hueco`, y solo se aplica si el resultado es **mayor que 2** (si no, el hijo va cuadrado). Una card de radio 16 con 8 de padding lleva hijos de radio 8. Dos radios iguales anidados se ven mal y es un hallazgo.

### Color

El color se nombra **por rol, nunca por color**: `surface`, `border`, `text`, `icon`, `action`, `overlay`, más su intención (`danger`, `success`, `warning`, `info`). Un token llamado `blue-500` usado directamente en una pantalla es un hallazgo; `action-primary` apuntando a `blue-500` es correcto.

Dos capas:

1. **Paletas crudas**: cada familia (primario, grises, rojo, verde, amarillo) con sus tonos. Las transparencias son su propia familia: un alias no puede añadir opacidad.
2. **Roles**, que son los únicos que la UI referencia, cada uno con sus variantes de estado: `-hover`, `-active`/`-selected`, `-disabled`, `-subtle`, `-inverted`.

Reglas:

- Un hex literal en un componente es un hallazgo: va por token. Un token nuevo se añade a la capa que corresponde, no como valor suelto en la pantalla.
- **Un solo color de acento por vista.** Varios acentos compitiendo dejan la pantalla sin jerarquía.
- **Nada de degradados** en fondos, botones ni overlays, y **nada de `glow`** como señal de que algo es pulsable. La escala de sombras del proyecto es la que hay.
- **Los bordes de una card van completos o no van**: un borde de un solo lado para "separar" es un hallazgo; para separar filas se usa el divisor de 1px con el token de borde.
- **El color nunca es el único portador de información**: todo estado (éxito, error, aviso, activo) lleva además icono, label o peso tipográfico. Un semáforo de colores sin texto no lo entiende quien no distingue esos colores.
- Si el proyecto tiene modo oscuro, cada token nuevo se define en los dos modos en el mismo cambio. Si no lo tiene, no se inventa en un plan de feature.
