# Reglas de interfaz: movimiento (§ 6)

Solo si la pantalla anima algo o declara que no anima nada. Parte de `ui-rules.md` (índice y precedencia en § 0).

## 6. Movimiento

**Primero se decide si hay animación, y eso lo decide la frecuencia de uso:**

| Cuántas veces al día lo ve el usuario | Animación |
|---|---|
| Decenas o cientos (atajos de teclado, paleta de comandos, guardar, navegar entre filas) | **Ninguna.** Lo que se repite todo el día tiene que ser instantáneo. |
| Varias veces (abrir un modal, un drawer, un toast, un dropdown) | La estándar del proyecto, corta. |
| Rara vez o la primera (onboarding, un vacío ilustrado, una celebración) | Se permite algo más elaborado. |

Nunca se anima una acción iniciada con el teclado. Nunca se anima algo que el usuario no disparó, salvo que comunique un cambio real (un valor que se actualiza, algo que entra en una lista).

Duraciones, por propósito:

| Qué | Duración |
|---|---|
| Respuesta a una pulsación (`active`, cambio de color) | 100–160ms |
| Tooltip, popover pequeño | 125–200ms |
| Dropdown, select, acordeón | 150–250ms |
| Modal, drawer, panel lateral | 200–300ms |
| Cambio de layout grande (una columna que aparece, una vista que se reorganiza) | hasta 500ms, y solo si ayuda a seguir el cambio |

- **La salida es más rápida que la entrada** (en torno a la mitad). Lento donde el usuario decide, rápido donde el sistema responde.
- **Easing:** lo que entra o sale, `ease-out`; lo que se mueve o deforma dentro de la pantalla, `ease-in-out`; hover y color, `ease`; movimiento constante, `linear`. **`ease-in` no se usa en UI.**
- Las curvas se definen **una vez como tokens del tema** (dos o tres: una de entrada, una de movimiento, y la de un drawer si hay) y se referencian por nombre. Una `cubic-bezier` inline en un componente es un hallazgo.
- **Solo se animan `transform` y `opacity`.** Nunca `width`, `height`, `top`, `left`, `margin` ni `padding`: provocan layout en cada fotograma. `background` y `color` solo en superficies pequeñas.
- **Nunca `transition: all`**: se listan las propiedades.
- Nada entra desde `scale(0)`: se entra desde `scale(0.95)` con `opacity: 0`. El `transform-origin` de un popover es su disparador; un modal centrado, el centro.
- Para lo que se dispara rápido y puede interrumpirse (toasts, toggles, hover), **transiciones**, no `keyframes`: las transiciones se reorientan a mitad de camino.
- Entrada escalonada de una lista: **30–80ms entre ítems**, con la secuencia completa por debajo de 400ms, y **sin bloquear la interacción** mientras corre. Si la lista es larga, se animan los primeros y el resto aparece.
- **Toda animación es interrumpible**: un clic a mitad la cancela y nunca bloquea la entrada. Un cambio de estado rápido reemplaza la micro-interacción anterior, y **el estado final se fija explícitamente: la corrección jamás depende de que llegue un evento `animationend`**.
- Como máximo **uno o dos elementos animados por vista**, y cada animación expresa una causa y su efecto; si solo decora, se quita. Al reemplazar contenido en el mismo contenedor, se cruza (fade), no se mueve. Un modal entra desde su disparador.
- **`prefers-reduced-motion`: menos movimiento, no ninguno.** Se conserva el cambio de opacidad y color, se elimina el desplazamiento y la escala.
- Rendimiento: `will-change` solo mientras la animación corre; las animaciones en bucle se pausan fuera de pantalla; nada de animar `blur()` ni `backdrop-filter` en superficies grandes (y el blur por debajo de 8px); nada de leer `scrollTop` para animar (`IntersectionObserver` o las timelines de scroll); las lecturas de layout se agrupan antes de las escrituras; un `requestAnimationFrame` siempre tiene condición de parada.
- **La herramienta más barata que sirva**, en este orden: transición CSS para hover, press, color y un estado que se controla con una clase → `@starting-style` para una entrada al montar sin estado en JS → animación CSS para movimiento predeterminado que tiene que seguir fluido mientras la página carga → WAAPI para control programático sin librería → librería de movimiento solo cuando hace falta spring, animación de layout, salida real o un valor atado a un gesto. Instalar una librería para un *fade* es un hallazgo (y la librería la decide el usuario, regla 6).
- **Lo que depende de un gesto o se puede interrumpir va con spring**, no con duración fija: una duración obliga a terminar un recorrido que el dedo ya cambió.
- **Porcentajes en `translate()`** antes que píxeles fijos: `translateY(100%)` se mide contra el propio elemento y sigue siendo correcto cuando cambia su contenido.
- **El hover se condiciona**: toda animación de hover va dentro de `@media (hover: hover) and (pointer: fine)`, para que no se dispare al tocar en un teléfono y quede pegada.
- **Nunca se maneja el `transform` de los hijos desde una variable CSS del padre**: recalcula estilos de todos los hijos en cada fotograma. El `transform` se pone en el elemento que se mueve.
- Este bloque es el **suelo verificable**. Cuando hay movimiento de verdad que diseñar, la decisión se toma con la skill de craft que corresponda (`animate`, `choreograph`, `gestures`, `animation-performance`) y se traduce a los tokens del repo: ver `craft-skills.md`.
