# Fase 12 · Vídeo promocional

Toda marca sale de esta skill con su vídeo promocional. Es la primera vez que la marca **se mueve, suena y vende a la vez**, y es la pieza que más gente va a ver. Por eso no se hace como un vídeo cualquiera: se trabaja como lo haría el equipo de una agencia, cada uno con su parte y con revisiones entre medias.

| Rol | Qué decide | Dónde |
| --- | --- | --- |
| Estratega | Objetivo, público, el **único mensaje**, la acción que se pide | § 1 Brief creativo |
| Director creativo | La idea del vídeo (3 conceptos distintos) | § 2 Conceptos |
| Guionista / copy | Gancho, guion por beats, textos en pantalla, voz, cierre | § 3 Guion |
| Director de arte | Cómo se ve cada beat con el sistema de la marca | § 4 Storyboard |
| Editor | Ritmo, cortes, transiciones, tiempos de lectura | § 5 Animática y § 6 Oficio |
| Diseñador de sonido | Música, efectos, logo sonoro, voz, mezcla | § 7 Sonido |
| Motion designer | Animación del logo, tipografía cinética, interfaz animada | `visual-media` → `hyperframes` |
| Productor | Paquete de versiones, nombres, licencias, entrega | § 8 Paquete |

Cada rol termina con algo que el usuario ve y aprueba. **Tres revisiones obligatorias**, como en una agencia: storyboard, animática y vista previa final. Nada se anima a fondo antes de aprobar el storyboard, y nada se renderiza en final antes de aprobar la vista previa.

## Cuándo y en qué alcance

Va después del traspaso (fase 11), porque necesita `frame.md`, las fuentes locales y los logos finales. Es **obligatoria en todos los alcances**, adaptada:

| Alcance | Qué se entrega |
| --- | --- |
| Marca completa, rediseño | El paquete completo (§ 8) |
| Solo logo y básicos | Sting del logo (2-3 s) + spot de 15 s en 16:9 y 9:16. Se ofrece el paquete completo |
| Extender una marca | Obligatorio salvo que la marca ya tenga un vídeo vigente. Si lo tiene, se pregunta si se rehace, se actualiza o se deja, enseñándolo |

En un rediseño, el vídeo cuenta el cambio: qué se conserva del capital visual anterior y por qué cambia el resto.

El usuario puede cambiar el paquete por defecto, pero **saltarse el vídeo** solo si lo pide expresamente; se anota en el registro de decisiones con su porqué.

## Cómo encaja con `visual-media` y `hyperframes`

Esta fase **no** enseña HyperFrames. Decide qué contar y cómo, y luego construye con `visual-media` (`references/video.md`), que deriva a `hyperframes`. Sus reglas valen todas (guion aprobado, ninguna cifra tecleada, gancho en 3-5 s, legible en un móvil, bucle visual, no renderizar sin visto bueno).

- **Dónde vive:** `<marca>/videos/<slug>-promo/` (un proyecto HyperFrames). La carpeta de la marca ya es la carpeta de recursos visuales de `visual-media`, así que no hace falta su entrevista de estilo: `frame.md` responde.
- **Ruta de HyperFrames:** `product-launch-video` si el producto tiene una web o una app que se puede capturar; `general-video` si todavía no existe; `motion-graphics` para el sting del logo y el bumper de 6 s.
- **`BRIEF.md` del proyecto:** se escribe con el brief creativo aprobado (`templates/video-brief.md`) y el guion, para que la entrevista de `hyperframes` no repita preguntas (`visual-media` → `video.md` § Cómo se encaja).

## 1. Brief creativo del vídeo

Se rellena `videos/<slug>-promo/video-brief.md` desde `templates/video-brief.md`. Casi todo sale de `brief.md` y `strategy.md`: se muestra lo encontrado para confirmar y se pregunta lo demás con `AskUserQuestion` (máximo 4 por tanda, con opciones y una recomendada).

- **Objetivo:** lanzar el producto, dar a conocer la marca, llevar a una acción (descarga, registro, lista de espera). Uno principal.
- **Público:** el de `brief.md`, concretado: qué sabe ya, qué le preocupa, dónde va a ver el vídeo.
- **El único mensaje** (*single-minded proposition*): una frase. Si hacen falta dos, son dos vídeos.
- **La razón para creerlo:** qué se puede enseñar que lo demuestre. Tiene que existir en el producto.
- **Lo que el espectador debe hacer:** una sola acción y su destino (URL, tienda, QR).
- **Obligatorios:** logo, tagline, URL o handle, avisos legales si los hay.
- **Qué existe del producto:** capturas reales, una demo, una web, solo un prototipo o nada. Esto decide qué se puede enseñar (§ 2) y cumple la regla de `visual-media` de no prometer lo que el producto no hace.
- **Destinos y fecha:** dónde se publica primero y cuándo. Los formatos se verifican en las páginas oficiales de cada red (`visual-media` → `platforms.md`; si tiene más de seis meses, se vuelve a buscar).
- **Idiomas:** uno o varios. Con varios, los textos van en un archivo por idioma desde el principio.
- **Audio:** con voz en off o sin ella, música, logo sonoro. Se decide aquí y se concreta en § 7.

**Puerta:** el usuario aprueba el brief del vídeo.

## 2. Conceptos: tres ideas, no tres colores

Se proponen **3 conceptos de vídeo de verdad distintos**, cada uno sacado de la estrategia y del arquetipo de la marca. Formas de partida (no una lista cerrada):

| Concepto | Qué hace | Encaja con |
| --- | --- | --- |
| Problema → solución | Una molestia reconocible y el producto que la quita | Productos de utilidad clara, públicos con un dolor nombrado |
| Demostración | El producto haciendo lo suyo, sin explicar: se ve y se entiende | Productos con una interfaz que se luce, públicos técnicos |
| Antes / después | El mismo momento sin y con el producto | Ahorros de tiempo o de pasos medibles |
| Manifiesto | Lo que la marca cree, con su voz y su sistema gráfico | Marcas con un propósito fuerte, lanzamientos de marca |
| El sistema en movimiento | El símbolo y los elementos gráficos de la fase 8 construyen el mensaje | Marcas sin producto que enseñar todavía |

Cada concepto se presenta como el resto de decisiones de la skill (`SKILL.md` § Cómo se presenta una decisión):

- **Título y logline:** el vídeo en una frase.
- **Arco** en 4-6 líneas, con duraciones aproximadas.
- **Por qué encaja** con los atributos, el arquetipo y el territorio de la fase 2 ("se sale del vídeo típico del sector, que hace…").
- **2 fotogramas clave** maquetados con la marca real (HTML con `tokens/tokens.css` y las fuentes locales → `screenshot.mjs`), mirados antes de enseñarlos, juntados en una hoja con `contact-sheet.mjs`.
- **Riesgo:** qué podría salir mal y qué necesita (capturas del producto, una voz, una música concreta).

Se marca uno como recomendado, con su porqué. Mezclar ("el gancho de A con el cierre de C") vale.

**Puerta:** el usuario elige concepto.

## 3. Guion

El guion es la tabla de `visual-media` (`video.md` § El guion) con dos columnas más para el editor y el sonido:

| Tiempo | Beat | Qué se ve | Texto en pantalla | Voz | Sonido / música | Transición | Dato y su fuente |
| --- | --- | --- | --- | --- | --- | --- | --- |

**Estructura base del máster** (se adapta al concepto, no se impone). Sigue los principios ABCD que Google sacó de analizar decenas de miles de anuncios: atención, marca, conexión, dirección.

1. **Gancho (0-3 s).** Una imagen o una frase que pare el scroll y que se entienda sin sonido. Nunca un logo en pantalla negra ni "Presentamos…".
2. **Marca en los primeros 5 s**, integrada: el color, el símbolo o el producto ya se ven, aunque el logo completo llegue al final.
3. **Tensión.** El problema, el deseo o la pregunta, en el idioma del público (la voz de `strategy.md`).
4. **Revelación.** El producto aparece como la respuesta. Es el momento de más energía y el que pide el corte más claro con la música.
5. **Prueba.** 2-3 beneficios enseñados, no listados: la interfaz real haciendo algo, un antes/después, un dato con fuente. Un beneficio por beat.
6. **Cierre.** Logo + tagline + la acción y su destino, quieto al menos 2-3 s, con el logo sonoro si lo hay.

Reglas del guionista:

- **Un mensaje.** Lo que no lo sirve, fuera, aunque sea cierto y bonito.
- **Beneficios, no funciones.** "Cobra en un toque", no "Integración con pasarela de pagos".
- **Textos en pantalla cortos:** una idea por tarjeta, unas 3-7 palabras. Cada tarjeta se queda el tiempo de leerla dos veces en voz alta, sin bajar de 1,5 s.
- **Con la voz de la marca**, la de `strategy.md`, sin las frases grandilocuentes de `anti-patterns.md`.
- **Opciones donde se decide el resultado:** 3-5 ganchos alternativos y 3-4 cierres, para que el usuario elija. Si hay voz, se lee el guion en voz alta para medir el tiempo real: entre 2 y 2,5 palabras por segundo en español es un ritmo cómodo.

**Puerta:** el usuario aprueba guion, gancho y cierre.

## 4. Storyboard

El director de arte dibuja un **fotograma clave por beat** a la resolución del máster, con la marca real: el `storyboard` de HyperFrames (`hyperframes-creative` → `references/storyboard-recipe.md`) o HTML propios renderizados con `screenshot.mjs`. Se juntan en una hoja con el texto y el tiempo de cada beat debajo, y **se miran** antes de enseñarlos.

Qué se comprueba en la hoja:

- **Cada fotograma se entiende solo**, con el móvil a un brazo de distancia.
- **El sistema de la fase 8 manda:** proporción de color de `frame.md`, retícula, radios, iconografía y elementos gráficos aprobados. Nada de recursos nuevos sin preguntar.
- **El acento de color** solo en el dato o la acción principal de cada beat.
- **Variedad de planos:** alterna planos generales (la pantalla entera, el logo con aire) con detalles (un botón, un número, una letra del wordmark). Una sucesión de planos iguales cansa aunque cada uno sea correcto.
- **Continuidad:** dónde sale un elemento en un beat y dónde entra el siguiente; si el ojo tiene que saltar de esquina en esquina, se reordena.
- **Zona segura de cada formato** (`visual-media` → `platforms.md`), pensando ya en el 9:16 y el 4:5.

**Puerta (revisión 1 de 3):** el usuario aprueba el storyboard.

## 5. Animática

Antes de animar en detalle, el editor monta los fotogramas del storyboard **en el tiempo real**, con la música elegida (o una provisional, avisando) y la voz si la hay (una TTS provisional sirve). Movimientos mínimos: entradas, cortes y el tiempo de cada beat. En HyperFrames es la primera versión de la composición, con los beats como sub-composiciones y la animación todavía simple.

La animática responde a tres preguntas: ¿el ritmo funciona?, ¿se lee cada texto?, ¿la revelación cae donde la música la pide? Se da la URL de `npx hyperframes preview` al usuario.

**Puerta (revisión 2 de 3):** el usuario aprueba ritmo y duración. Los cambios de estructura se hacen ahora, que salen baratos.

## 6. El oficio del editor y del motion designer

Lo que separa un vídeo de agencia de una presentación animada:

**Ritmo**
- **Cortar con la música.** Los cambios de beat caen en tiempos fuertes o en el acento de la frase musical; la revelación, en el golpe más claro de la pista. Se marcan los tiempos de la pista (su BPM o a mano) antes de montar.
- **Variar el ritmo:** rápido en el gancho, respiro en la revelación, más quieto en el cierre. Todos los planos con la misma duración suenan a plantilla.
- **Entrar tarde y salir pronto** de cada plano: se corta en cuanto la idea se ha entendido.

**Cortes y transiciones**
- **El corte seco es la transición por defecto.** Las transiciones con efecto se usan poco y con intención.
- **Una familia de transiciones** para todo el vídeo, derivada del sistema de la marca: el símbolo o el elemento gráfico de la fase 8 hace de cortinilla o de máscara, un *match cut* entre la forma del logo y una forma del producto. Antes de hacer un efecto a mano, `hyperframes-registry`.
- **Cortar en la acción:** si algo se mueve, el corte cae a mitad del movimiento y el plano siguiente lo continúa.
- **Cortes J y L** cuando hay voz: el sonido del plano siguiente entra un poco antes que la imagen, o el del anterior sigue un poco después. Suaviza los cambios.

**Movimiento**
- **El movimiento es de la marca:** principios, duraciones y curvas de `frame.md` → `motion` (fase 8). Una marca *precisa* no rebota; una *juguetona* puede. En vídeo las duraciones de interfaz se alargan (×1,5-2) para que se vean.
- **Tipografía cinética** con las familias y pesos de la marca; nunca se deforma la letra ni se usan efectos que la marca no tiene.
- **La interfaz del producto,** capturada (`product-launch-video` la captura) o maquetada con los textos y datos reales, dentro del marco de dispositivo definido en la fase 8. Los movimientos de cámara sobre ella (acercar, desplazar) guían la mirada al detalle que importa.
- **El logo animado** sale de las capas del SVG final, con la idea aprobada en la fase 8; nunca se redibuja ni se recolorea.
- **Siempre se mueve algo** en pantalla, aunque sea poco, salvo en el cierre, que se queda quieto para leerse.

## 7. Sonido

En redes muchos vídeos arrancan sin sonido, así que el vídeo se entiende en mudo. Pero quien lo escuche tiene que notar que hay alguien detrás. Todo recurso se elige con el usuario entre **2-4 opciones con muestra y licencia** (`visual-media` → `resources.md`).

- **Música:** el género y la energía salen de los atributos (escala *calmada ↔ enérgica* de `brief.md`). Cada opción se presenta con 10-15 s, BPM, licencia (uso comercial, redes, publicidad pagada si aplica) y por qué encaja. Se busca una pista con una construcción clara que acompañe al arco (subida hacia la revelación, final limpio), o se edita para que la tenga.
- **Diseño de sonido:** efectos sutiles que acompañan el movimiento (el toque de un botón, un *whoosh* en la transición de marca, un golpe en la revelación). Pocos y en sincronía exacta con el fotograma.
- **Logo sonoro:** si la fase 8 definió uno, cierra el vídeo. Si no, se proponen 2-3 de 1-2 s para el cierre y el sting (opcional, pero se ofrece).
- **Voz en off:** si se decidió, 2-3 voces por idioma leyendo la primera frase del guion real (`media-use --type voice`). Con voz, subtítulos obligatorios, sincronizados con lo que se dice.
- **Mezcla:** la voz se entiende siempre por encima de la música (ducking con `hyperframes-audio`). Para redes, apuntar a una sonoridad integrada en torno a −14 LUFS con picos por debajo de −1 dBTP, y medirla en el MP4 final con `ffmpeg -i out.mp4 -af loudnorm=print_format=summary -f null -`. Si un destino publica otra cifra, manda la suya.

## 8. Paquete de entrega

El productor entrega lo que un equipo de marketing necesita para lanzar en todas partes. **Paquete por defecto:**

| Pieza | Duración | Formatos | Para |
| --- | --- | --- | --- |
| Máster | 30-60 s (según el guion; hasta 90 s si el producto lo pide) | 16:9 1920×1080 | Landing, YouTube, presentaciones |
| Máster vertical | la del máster | 9:16 1080×1920 | Reels, Shorts, TikTok, Stories |
| Máster feed | la del máster | 4:5 1080×1350 | LinkedIn, Instagram feed |
| Corte de 15 s | 15 s | 16:9, 9:16, 4:5 | Redes y anuncios |
| Bumper de 6 s | 6 s | 16:9, 9:16 | Anuncios cortos, recordación |
| Sting del logo | 2-3 s | 16:9 y 1:1, fondo claro y oscuro | Inicio o cierre de otros vídeos, carga de la app |
| Póster | — | JPG/WebP de cada formato | Miniatura y póster de la landing |
| Subtítulos | — | SRT por idioma | Subida en cada red |

Reglas de producción:

- **Los cortes se reeditan, no se recortan.** El de 15 s y el de 6 s cuentan la misma historia en pequeño y se entienden solos: el de 6 s es gancho + mensaje + marca, nada más. Cada uno tiene su propia tabla de beats corta, aprobada con el resto del guion.
- **Los formatos se recomponen, no se recortan.** El 9:16 y el 4:5 recolocan texto, logo e interfaz en su zona segura; es una composición con el formato como variable (`visual-media` → `platforms.md`). Se revisa cada formato en su hoja de contacto.
- **Una versión por idioma:** solo cambian los textos y la voz.
- **Nombres:** `<slug>_<pieza>_<duración>_<formato>_<idioma>_v<n>.mp4`, por ejemplo `nodra_master_45s_9x16_es_v2.mp4`.
- **Dónde:** el render sale en `videos/<slug>-promo/out/`; el paquete final aprobado se copia a `exports/video/`. Los MP4 no se versionan en git salvo que el usuario lo decida (Git LFS); se pregunta.
- **Licencias:** música, efectos, voces e imágenes con su licencia y origen en `videos/<slug>-promo/CREDITS.md`, y la atribución donde la licencia la pida.

## 9. Control de calidad: lo que mira un director creativo

Además del bucle visual y el checklist de `visual-media` (`video.md`), antes de la última revisión:

- [ ] **Prueba de los 5 segundos:** viendo solo los 5 primeros segundos y sin sonido, ¿se sabe de qué marca es y qué ofrece?
- [ ] **Prueba en mudo:** el vídeo entero sin sonido se entiende.
- [ ] **Prueba del móvil:** el 9:16 y el 4:5 vistos a tamaño de teléfono; todo se lee.
- [ ] **Prueba del fotograma congelado:** cualquier fotograma, pausado, se ve de esta marca (`frame.md`) y no de una plantilla.
- [ ] **Prueba del mensaje:** alguien que no conoce el producto lo resume en una frase, y es la del brief.
- [ ] La acción final y su destino se leen y se quedan quietos al menos 2-3 s.
- [ ] Nada que el producto no haga; cada cifra con su fuente.
- [ ] Música, efectos y voces con licencia comprobada; sonoridad medida.
- [ ] Cada pieza del paquete revisada en su propia hoja de contacto y comprobada con `ffprobe` (duración, fps, `yuv420p`, tamaño).

**Puerta (revisión 3 de 3):** el usuario aprueba la vista previa del máster. Después se renderiza el paquete, se mira cada pieza y se entrega. Se anota en el `README.md` de la marca: concepto elegido, música y su licencia, piezas entregadas y fecha.

## Antipatrones del vídeo

Si el vídeo tiene alguno de estos rasgos sin un motivo explícito, **se rehace**:

- Abrir con el logo en pantalla negra, una cuenta atrás o "Presentamos…".
- Una lista de funciones con *checks* que entran una detrás de otra.
- Todo entra igual (el mismo *fade* o el mismo deslizamiento desde abajo) y todos los planos duran lo mismo.
- Un catálogo de transiciones distintas, efectos de brillo y partículas que la marca no tiene.
- Imágenes de stock genéricas (manos en un teclado, gente chocando los cinco) o clichés del sector señalados en la fase 2.
- Interfaz inventada, métricas inventadas o promesas que el producto no cumple.
- Textos pequeños, largos o pegados a los bordes; tarjetas que desaparecen antes de leerse.
- Música que tapa la voz, que no tiene nada que ver con los atributos o sin licencia clara.
- Cerrar sin acción, o con la acción en pantalla medio segundo.
- Cortes de 15 y 6 s que son el máster recortado; el 9:16 que es el 16:9 con bandas o recortado a ciegas.
- Colores, fuentes o curvas de movimiento que no están en `frame.md`.
