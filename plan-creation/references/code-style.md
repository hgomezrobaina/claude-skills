# Estilo de código: catálogo de la regla 5

Catálogo de lo que la regla 5 de `rules.md` considera mala práctica o exige al escribir código. Lo leen `plan-creation` (al escribir `design.md`: firmas, tipos, árbol de piezas) y `plan-implementation` (antes de escribir cada pieza y en el `/code-review` de cierre). Es la única fuente de estas reglas: no se repiten en otro archivo.

**Cómo se aplica.** Cada regla vale para el código nuevo o modificado. Si el repo ya tiene precedentes de lo prohibido, **no se imitan**: se escribe bien lo nuevo, lo heredado no se toca y la deuda va a `pending-items.md` (con su conteo si son muchos). Un desvío solo entra preguntado y aprobado (regla 5: «Desvíos aprobados» en `design.md` o Decisión en `tasks.md`). Lo que el perfil del proyecto declara como convención documentada no es desvío.

**Cómo se revisa.** En la relectura de cada tarea y en el `/code-review` de cierre, cada incumplimiento del diff es un hallazgo que se corrige (o se pregunta, si el contrato o el diseño ya estaba aprobado). Las señales que se pueden buscar con `grep` las corre `plan-files.sh review-diff <spec>` (patrones en `plan-implementation/scripts/review-patterns.tsv`, marcados abajo como `[rd: id]`); son heurísticas: la relectura manual sigue haciendo falta.

## Archivos y nombres

- **Nombres de archivo en kebab-case** (`build-person-json-ld.ts`), siempre. Única excepción: un archivo con un único componente de React o un único hook, que se llama como el identificador exportado (`Button.tsx`, `useTheme.tsx`). Utils, mappers, constantes, dominio, servicios, commands, validators y tipos no tienen excepción. `[rd: file-not-kebab]`
- **Todo hook del frontend es `.tsx`**, aunque no tenga JSX. `[rd: hook-ts]`
- **Nombres genéricos prohibidos:** `data`, `info`, `handle`, `utils`, `helper`.
- **Funciones que se pasan como props llevan `on` + verbo** (`onOpenModal`, `onNavigate`, `onSave`): toda función que un componente, hook o clase **recibe** (props, objeto de acciones, constructor) y que cambia estado o ejecuta una acción. Nunca el verbo suelto (`go`, `openModal`) ni `handleX` como nombre de prop (`handleX` es la función local; se pasa como `onX: handleX`). (Decisión del usuario, 2026-12-09.) `[rd: callback-no-on]`

## Arquitectura

- **Capas:** el dominio no importa del framework, del ORM, de infraestructura ni de aplicación; la aplicación depende de puertos, no de clases concretas de infraestructura; nada de lógica de negocio en controllers, handlers HTTP, componentes o servicios de cliente.
- **Proveedores detrás de puertos** (regla 10 de `rules.md`): ningún import de un SDK de proveedor (`stripe`, `openai`, `@anthropic-ai/sdk`, `twilio`, `postmark`, `@aws-sdk/*`…) fuera de infraestructura; ningún tipo, enum, campo, archivo ni clase del dominio o de aplicación con el nombre de un proveedor (`stripeCustomerId`, `cloverPaymentId`, `OpenAiModel`, `report-clover-payment.ts`); el puerto es una interfaz del dominio con lenguaje del negocio, se inyecta por constructor y el adaptador traduce la respuesta del proveedor a un tipo del dominio (nunca la deja pasar cruda). Modelos, precios y endpoints del proveedor viven en el adaptador. (Decisión del usuario, 2026-12-10.) `[rd: provider-in-domain]`
- **Controller delgado:** recibe la petición, instancia el comando o la query y llama a su `execute`. Toda la lógica, incluidas las validaciones (pertenencia, existencia, permisos de dominio, estado), va en el comando. (Decisión del usuario, 2026-10-06.)
- **Lógica como clase, no como función:** una regla o validación de negocio (`assertBelongsToDealer`) no es una función suelta ni un helper exportado: es una clase con `execute`, inyectada en quien la usa. (Decisión del usuario, 2026-10-06.)

  ```ts
  // mal: función suelta, posicional, llamada desde el controller
  assertBelongsToDealer(workflow.getDealerId(), dealerId, 'workflow');

  // bien: clase inyectada en el comando, un objeto tipado
  interface Props { ownerDealerId: string; dealerId: string; resource: string }

  @Injectable()
  export class AssertBelongsToDealer {
    execute({ ownerDealerId, dealerId, resource }: Props) { ... }
  }
  ```
- **Clases de servicio con `execute` de instancia, nunca `static`:** un resolver, calculator, validator, generador o cualquier clase con lógica de negocio se instancia (`const resolver = new XResolver(); resolver.execute(...)`); sus ayudantes son `private` de instancia. Un `static` no se puede inyectar, sustituir ni implementar una interfaz. **Quedan fuera:** los mappers puros `[Model]Mapper.execute(dto)`, los value objects y sus fábricas (`Money.of`, `Id.generate`, `static build`), las constantes, los enums con helpers y lo que el framework exige estático. (Decisión del usuario, 2026-12-10.) `[rd: static-service]`
- **Varias clases con el mismo contrato → interfaz común (Strategy) y un selector que devuelve la estrategia.** Si dos o más clases reciben los mismos parámetros y devuelven el mismo tipo, implementan una `interface`; quien elige por modo o tipo es un selector cuyo `execute({ mode })` **devuelve la estrategia**, no el resultado (`const resolver = selector.execute({ mode }); resolver.execute({ range })`). El caso «no hacer nada» es otra estrategia (Null Object), no un `if` en el selector. Olores: un `switch` sobre un modo que llama a clases distintas con los mismos argumentos; ese `switch` repetido; dos clases con la misma firma sin interfaz; un selector que además ejecuta. No se fuerza con una sola implementación ni con firmas distintas. (Decisión del usuario, 2026-12-10.)
- **Mappers puros:** un `*Mapper.execute` convierte datos y nada más: no valida, no decide si un valor es válido y no tiene efectos (`console.*`, métricas). Lo inválido se mapea igual; advertir o rechazar es de una clase de validación aparte. (Decisión del usuario, 2026-10-22.) `[rd: mapper-side-effect]`
- **Modelo:** nada de entidades anémicas mutadas desde afuera (métodos que protegen invariantes), reglas duplicadas en varios sitios ni primitivas sueltas donde el repo ya tiene un value object.
- **Errores:** nada de `throw new Error(...)` genérico donde hay excepciones de dominio, ni `catch` vacíos o que se tragan el error. Toda API sigue el contrato de errores HTTP de `rules.md`.
- **Tamaño y responsabilidad:** una clase, función o componente hace una sola cosa; no se agregan métodos a una «clase dios»: se parte.
- **Una pantalla, una llamada:** ningún frontend recorre páginas en un bucle, pide un recurso por id de una lista ni junta en el cliente partes de una misma vista. Si no cabe en una llamada existente, el plan crea o amplía el endpoint (aunque sea uno de «opciones» sin paginar). Si es imposible (backend de un tercero, volumen), se pregunta. (Decisión del usuario, 2026-10-14.) La contraparte de servidor es «cada `GET`, una sola consulta» (regla 9).

## Tipos

- **Prohibidos `any`, `unknown` y `never`**, incluidos `as unknown as`, `Record<string, any>`, `Promise<unknown>`, `catch (e: unknown)` explícito y genéricos con default `any`. Se usa el tipo real. Si de verdad no hay otra forma (librería que lo impone, exhaustive check, JSON antes de validar), se pregunta antes, explicando qué se intentó; aprobado, queda acotado a la línea mínima. (Decisión del usuario, 2026-10-08.) `[rd: any-unknown-never]`
- **Valores constantes: `enum`, nunca `type` de literales ni `as const`:** `enum SubscribeStep { Plan = 'plan', Payment = 'payment' }`, no `type SubscribeStep = 'plan' | 'payment'`; se usa el miembro, no el string. (Decisión del usuario, 2026-10-09.) `[rd: literal-type]`
- **Convertir o comparar enums con `switch` o `if`/`else`, dentro de una clase con `execute`:** prohibidos `Record<Enum, X>` u objetos literales como tabla de conversión, `Object.values(Enum).find(...)`, y comparar con `.toString()`/`String()`/template literal para que dos enums «coincidan». Sin destino, el `case` devuelve `null` explícito. (Decisión del usuario, 2026-12-02.) `[rd: enum-table]`
- **Strings con estructura → value object:** una clave, ruta o id que se arma o se parsea (`` `${listKey}.${name}` ``, `tipo:id`, `split('.')`, `startsWith('x:')`) es una clase inmutable con `create`, `value`/`toString()`, `equals(other)` (nunca comparar los strings desde afuera) y, si se puede leer de vuelta, `parse`. La plantilla aparece una sola vez, ahí. Quedan fuera los textos para humanos (mensajes, logs) y las queries. (Decisión del usuario, 2026-12-02.) `[rd: structured-string]`
- **Datos cuyo tipo depende de una etiqueta → unión discriminada** (para interfaces y tipos de datos), con etiqueta propia (`kind`, `format`). Señales: un par `{ format, value }` con `value` ancho que el `format` no ata; un enum que mezcla subtipos de una misma cosa (`currency`, `count`) con otros tipos (`date`, `text`) — se separa en etiqueta (`number`, `text`) y subtipo solo donde existe; campos opcionales que solo valen para algunas variantes; cada miembro nuevo obliga a tocar varios `switch`. Una forma plana para quien elige (un selector) puede seguir siendo enum y se convierte a la unión **una vez, en el borde**. No se fuerza si todas las variantes comparten todos los campos. Antes de agregar un miembro a un enum: «¿todos los casos usan todos los campos?». (Decisión del usuario, 2026-12-02.) `[rd: untied-value]`
  - Toda unión de interfaces lleva su etiqueta propia: nunca se distingue una variante solo por los campos que tiene.
  - Excepción: un DTO espejo de un request/response HTTP real respeta la forma exacta del otro lado: si el backend tiene una unión con etiqueta, se usa la misma; si es una sola clase con campos opcionales (`@ValidateIf`), el espejo queda plano con esos opcionales (la regla «sin opcionales» es solo para respuestas). Ante una «unión sin etiqueta» en revisión, primero se mira el contrato del otro lado.
- **Variantes que son clases de dominio → clase base abstracta + subclases**, no `type X = A | B | C` ni un `kind` en cada clase. Quien consume trabaja contra la base; lo que cambia se resuelve por polimorfismo, no con `if (x.kind === …)`. Un builder con un `switch` sobre la etiqueta externa (la del backend) es la única conversión a subclase. Las subclases no redeclaran el constructor si no agregan nada. (Decisión del usuario, 2026-12-09.) `[rd: class-union]`
- **Herencia: lo que cada hija resuelve a su manera es `abstract` en la base y lo implementan todas**, aunque todas devuelvan el mismo tipo. Prohibido un cuerpo por defecto en la base que solo algunas sobrescriben; la base solo implementa lo idéntico en todas (plantilla). Si es imposible o no conviene (método sin sentido en una hija, base de un tercero, jerarquía grande fuera del plan), se pregunta con la opción recomendada primero. (Decisión del usuario, 2026-12-10.) `[rd: override]`
- **Composición sobre herencia en tipos, contratos y props:** un tipo que necesita los campos de otro los lleva **en un campo**. Prohibidos `interface B extends A`, `type B = A & {…}`, `Omit`/`Pick`/`Partial` para derivar un contrato, `class BResponse extends AResponse` e `interface ChildProps extends ParentProps`. `CarDetailResponse { car: CarResponse; owner: OwnerResponse }`; props de una clase hija: `SoldCarProps { car: CarProps; soldAt: string }` con `super(car)`. Una clase sí puede heredar comportamiento de otra; lo que se compone es el objeto de datos. Excepciones que se preguntan: una interfaz de un tercero o del framework (`HTMLAttributes`, `Error`). (Decisión del usuario, 2026-12-03.) `[rd: type-inheritance]`
- **Respuestas de API sin opcionales ni `undefined`:** ningún `*Response` ni DTO de lectura (`dto/read/`) declara `campo?:` ni `| undefined`; lo que puede faltar es `campo: T | null`, siempre presente (Swagger: `@ApiProperty({ nullable: true })`). El mapper del cliente no lleva `?? null`. Solo para respuestas: un request o query param puede omitir campos. (Decisión del usuario, 2026-10-27.) `[rd: optional-response]`
- **Tipos y legibilidad:** nada de casts forzados, `@ts-ignore`/`eslint-disable`, parámetros booleanos que bifurcan el comportamiento, ni strings o números mágicos donde va una constante, un enum o un value object.

## Funciones y llamadas

- **2 o más parámetros → un único objeto con `interface`/`type` con nombre**, nunca un tipo anónimo inline. Un id de ruta más un DTO también cuenta. Los hooks y componentes de React reciben **siempre** un objeto, aunque sea un dato (`useDocumentTitle({ screen })`); solo se libran los que no reciben nada. Un objeto único desestructurado también lleva tipo con nombre (`interface EntityTypeProps { type: X }`). (Decisiones del usuario, 2026-10-06, umbral 2 desde 2026-10-22, tipo con nombre 2026-12-02.) `[rd: positional-params]` `[rd: inline-type]`

  ```ts
  // mal
  const toggle = useCallback(({ permission, checked }: { permission: Permission; checked: boolean }) => { ... }, []);

  // bien
  interface TogglePermissionProps { permission: Permission; checked: boolean }
  const toggle = useCallback(({ permission, checked }: TogglePermissionProps) => { ... }, []);
  ```
- **Hooks devuelven siempre un objeto con propiedades nombradas**, nunca un valor pelado ni una tupla.
- **`Props` privado en un archivo de una sola clase de servicio o lógica:** la interfaz de sus parámetros se llama `Props` (no `<Clase>Props`) y no se exporta. Un módulo con varios métodos públicos sí exporta tipos con nombre propio (`UniformProps`). (Decisión del usuario, 2026-11-06.)
- **Llaves y `return` explícitos:** toda flecha abre llaves y lleva `return` (`(x) => { return x.id; }`), y todo `if` abre llaves, también en callbacks de `.map`/`.filter`/`useMemo`. (Decisión del usuario, 2026-10-06.)
- **Instanciar en una variable:** nunca `new X(...).método(...)` en la misma expresión, para cualquier clase propia con método de negocio. Quedan fuera los encadenados fluidos de terceros (`new Decimal(x).plus(y)`, `dayjs(x).add(...)`). (Decisión del usuario, 2026-10-06.) `[rd: new-and-call]`

## Frontend

- **Clases de dominio que edita la UI: `copy()` + setters, nunca `with(patch)`.** Campos mutables, un `setX` por propiedad editable y un `copy()` que devuelve instancia nueva: `const next = draft.copy(); next.setNote(note); setDraft(next);`. Nada de `with({ ...patch })` ni campos `readonly` que obliguen a reconstruir. Dentro de `copy()` el constructor recibe los campos uno por uno (`new X({ amount: this.amount, … })`), nunca `{ ...this }`. Los hijos de un formulario reciben un handler por campo (`onNameChange`), no un `onChange(patch)`. Vale también para el estado de flujo de un hook: varios `useState` relacionados (`saving`, `confirmed`, `priority`) se consolidan en una clase con `copy()` + setters. Referencia: `StringColumnFilter`, `JustificationDraft`. (Decisiones del usuario, 2026-10-14, 2026-10-28 y 2026-11-12.)
- **Nada de funciones sueltas en archivos de componente o hook.** Un helper a nivel de módulo (`function excludePurposesFor(method)`) va, en este orden: (a) como **método de la clase de dominio** que ya tiene esos datos (también las que deciden un texto, como `title()`); (b) si no hay clase natural, como clase de caso de uso en `Component/domain/<nombre>.ts` con un `execute({ … })` tipado por un `Props` no exportado, con sufijo `Policy`, `Resolve` o `Validator` (referencia: `CreatePaymentFeePolicy`). (Decisión del usuario, 2026-11-13.)
- **Props de comportamiento sin valor por defecto implícito:** una prop que cambia comportamiento real (no un detalle cosmético) se declara requerida y todo llamador la pasa, aunque sea `[]`; nada de `splits = []` para que algunos la omitan. (Decisión del usuario, 2026-10-26.)
- **Booleanos con prefijo `is`/`has`/`can`** (`isEditable`, `hasDiscount`, `canCancel`) en props, campos de interfaz, retornos de hook y variables; nunca el adjetivo o sustantivo solo. No aplica a handlers (`onEdit`). (Decisión del usuario, 2026-11-11.)
- **Props agrupadas por concepto** (regla 6 de `rules.md`): un valor y su cambio, o todo lo de un botón, van en un objeto tipado. `[rd: prefixed-props]`
- **Nada de formato en el JSX:** si un texto se compone de varios campos de una clase de dominio, la clase expone un método que lo devuelve armado.

## Dinero y valores sensibles

Todo cálculo sobre precio, monto, comisión, descuento, impuesto o saldo se hace con la librería decimal del repo (`new Decimal(x).plus(y)`), nunca con `number` nativo y `+ - * /` ni redondeando a mano (`Math.round`, `toFixed`); el resultado va a 2 decimales (`.toDecimalPlaces(2)`). Si el repo no tiene librería, se pregunta antes de agregarla. (Decisión del usuario, 2026-11-05.) `[rd: money-arith]`

## Comentarios

El código dice el qué; un comentario solo dice el porqué que el código no muestra, en **una línea** y en el idioma del archivo. Nada de bloques, JSDoc que repite la firma, banners, historia del cambio, referencias al plan (`// task 3.2`) ni narraciones de la línea siguiente. Si hace falta más de una línea, se renombra o se extrae; una decisión va a `design.md` y una deuda a `pending-items.md`. Excepción: lo que el repo documenta con su propio formato (JSDoc público de librería) se imita. (2026-12-06.) `[rd: block-comment]`

## Duplicación y atajos

- Nada de copiar y pegar lo que ya existe: se reutiliza o se extrae.
- Nada de `TODO`, código comentado, `console.log`, ni desactivar una validación o un test para que pase. `[rd: shortcuts]`

## Checklist

Lo pasa `design.md` antes de entregarse (para lo que el diseño fija: firmas, tipos, contratos, piezas) y cada tarea de código antes de marcarse `[x]`.

- [ ] Archivos nuevos en kebab-case salvo componente/hook único; hooks en `.tsx`.
- [ ] Ninguna función con 2+ parámetros sueltos ni tipo inline en la firma; hooks y componentes reciben un objeto y los hooks devuelven un objeto.
- [ ] Controllers sin lógica; reglas de negocio como clases con `execute` inyectadas; servicios sin `static`; familias con el mismo contrato detrás de una interfaz y un selector que devuelve la estrategia.
- [ ] Mappers sin `if` de validación ni `console.*`.
- [ ] Ningún SDK ni nombre de proveedor en dominio o aplicación; cada proveedor detrás de un puerto con su adaptador y su doble de prueba.
- [ ] Sin `any`/`unknown`/`never` sin Decisión; constantes como `enum`; enums convertidos con `switch`/`if`.
- [ ] Strings con estructura en value objects; uniones discriminadas para datos con variantes; clases de dominio con variantes como base abstracta; lo que cada hija resuelve distinto es `abstract`.
- [ ] Ningún `extends`/`&`/`Omit`/`Pick` entre contratos, tipos de dominio o props.
- [ ] Respuestas sin `?:` ni `undefined`.
- [ ] Ningún `new X().método()`; flechas e `if` con llaves y `return`.
- [ ] Funciones pasadas como props con prefijo `on`; booleanos con `is`/`has`/`can`; props del mismo concepto agrupadas; props de comportamiento sin default implícito.
- [ ] Clases editadas por la UI con `copy()` (campos explícitos) + setters; ninguna función suelta en un archivo de componente o hook.
- [ ] Dinero con la librería decimal; ninguna pantalla con N llamadas.
- [ ] Comentarios de una línea con el porqué; sin `TODO`, código comentado ni `console.log`.
