# Repaso general para el examen: JavaScript y CSS

Estos apuntes explican los conceptos por tema, no por el funcionamiento de cada ejercicio. La idea es poder reconocer cada parte de un script o una hoja de estilos, explicar para qué sirve y aplicarla en ejercicios distintos.

# Parte 1: JavaScript

## 1. Cómo se conecta JavaScript con HTML

JavaScript puede escribirse dentro de `<script>...</script>` en un HTML o guardarse en un fichero `.js` y enlazarse así:

```html
<script src="js/app.js" defer></script>
```

`src` indica el fichero. `defer` hace que el navegador descargue el script y lo ejecute cuando haya terminado de analizar el HTML; así los elementos de la página están disponibles. Sin `defer`, un script situado antes del contenido podría intentar acceder a elementos que aún no existen.

El navegador representa el HTML como un árbol de objetos llamado DOM. JavaScript puede localizar esos objetos, leer sus valores, cambiar su contenido y reaccionar a eventos.

## 2. Variables, valores y ámbito

Una variable guarda un dato:

```js
let puntos = 10;
const nombre = "Ana";
puntos = puntos + 5;
```

- `let`: variable cuyo valor puede reasignarse.
- `const`: no se puede reasignar la variable. Si contiene un array u objeto, sí pueden cambiar sus elementos o propiedades.
- `var`: forma antigua de declarar variables; su ámbito y comportamiento difieren de `let` y `const`. En código nuevo, normalmente se prefieren estas últimas.
- Tipos habituales: `number`, `string`, `boolean`, `undefined`, `null`, arrays y objetos.
- Un texto va entre comillas; un número no. `"5"` es texto, `5` es número.
- Evita usar una variable sin declararla. En scripts no estrictos podría crear una variable global accidental; en modo estricto produce un error.

**Ámbito:** una variable declarada dentro de una función solo se utiliza en ella. `let` y `const` declaradas dentro de `{ }` pertenecen a ese bloque. Los parámetros de una función también son locales a esa llamada.

```js
const multiplicador = 2;

function duplicar(numero) {
    const resultado = numero * multiplicador;
    return resultado;
}
```

## 3. Operadores y conversiones

- Aritmética: `+`, `-`, `*`, `/`, `%` (resto) y `**` (potencia).
- Asignación: `=`. Comparación: `===`, `!==`, `>`, `<`, `>=`, `<=`.
- `==` y `!=` pueden convertir tipos antes de comparar; en general, es más claro usar `===` y `!==`.
- Lógica: `&&` (ambas condiciones), `||` (al menos una) y `!` (niega).
- Incremento/decremento: `i++`, `i--`.
- Ternario: `condicion ? valorVerdadero : valorFalso`. Es una expresión breve para escoger un valor.

Los valores leídos de un control HTML mediante `.value` son cadenas. Convierte antes de hacer cálculos:

```js
const cantidad = Number(input.value);
const precio = parseFloat(input.value);
const unidades = parseInt(input.value, 10);
```

`Number.isNaN()` o `Number.isFinite()` ayudan a validar. También se puede comprobar que un valor sea entero con `Number.isInteger()`. No confíes en conversiones implícitas si el dato viene de un formulario, `prompt()` o almacenamiento.

## 4. Condicionales y selección

`if / else if / else` ejecuta bloques según condiciones. `switch` compara un valor con varios casos:

```js
if (nota >= 5) {
    resultado = "Aprobado";
} else {
    resultado = "Suspenso";
}

switch (tipo) {
    case "libro":
        impuesto = 0.04;
        break;
    default:
        impuesto = 0.21;
}
```

En un `switch`, `break` evita continuar ejecutando los casos siguientes. `default` cubre los valores no enumerados. Al combinar condiciones, usa paréntesis para que la intención sea evidente.

## 5. Bucles

- `for`: útil cuando se conoce el número aproximado de iteraciones o se recorre un índice.
- `while`: repite mientras la condición sea verdadera.
- `do...while`: ejecuta el cuerpo al menos una vez y luego comprueba la condición.
- `for...of`: recorre los valores de un iterable, como un array.
- `forEach()`: ejecuta una función por cada elemento del array.
- `break`: sale del bucle. `continue`: salta al siguiente ciclo. Los bucles anidados pueden usar etiquetas para salir de un bucle exterior concreto.

Todo bucle debe avanzar hacia una condición de salida. Si no cambia ningún valor de la condición, puede ejecutarse indefinidamente y bloquear la página.

```js
for (let i = 0; i < elementos.length; i++) {
    console.log(elementos[i]);
}
```

## 6. Funciones

Una función agrupa instrucciones que se pueden reutilizar. Puede recibir parámetros y devolver un resultado:

```js
function calcularTotal(precio, unidades) {
    return precio * unidades;
}

const total = calcularTotal(12, 3);
```

- **Declaración:** `function nombre(...) { ... }`.
- **Expresión o función anónima:** `const funcion = function (...) { ... };`.
- **Función flecha:** `const funcion = (valor) => valor * 2;`.
- **Parámetro:** nombre que aparece en la definición; **argumento:** valor que se pasa al llamar.
- `return` devuelve un valor y termina esa llamada. Sin `return`, el resultado es `undefined`.
- Una función puede recibir o devolver otra función. Los manejadores de eventos y las funciones de temporizador son ejemplos comunes.
- Una función anidada se declara dentro de otra y normalmente solo está disponible dentro de su ámbito.

Divide los problemas en funciones con responsabilidades concretas: leer datos, validar, calcular y mostrar resultados.

## 7. Arrays, objetos y matrices

Un array es una lista ordenada con índices desde cero:

```js
const notas = [4, 7, 9];
notas[0];       // 4
notas.length;   // 3
```

Operaciones habituales:

- `push()` añade al final; `pop()` quita el último.
- `unshift()` añade al principio; `shift()` quita el primero.
- `slice(inicio, fin)` devuelve una parte sin incluir `fin` y no altera el array original.
- `splice(indice, cantidad)` elimina o inserta y sí modifica el array original.
- `concat()` combina arrays; `join(separador)` los convierte en texto.
- `split(separador)` convierte texto en array.
- `reverse()` invierte el array original.
- `sort()` ordena como texto por defecto. Para números: `numeros.sort((a, b) => a - b)`.
- `forEach()` recorre; `map()` crea un array transformado; `filter()` crea otro array con los elementos que cumplen una condición; `reduce()` acumula los elementos en un único resultado.

Un objeto guarda datos bajo propiedades:

```js
const producto = { nombre: "Libro", precio: 12 };
producto.nombre;
producto.precio = 15;
```

Una matriz es un array cuyos elementos también son arrays. Se accede con dos índices, por ejemplo `tablero[fila][columna]`. Sirve para representar cuadrículas, tablas o tableros de juego.

## 8. Texto y expresiones regulares

Los strings son inmutables: sus métodos devuelven un resultado, no cambian el string original.

- `.length`: número de unidades de texto.
- `indexOf(texto, desde)`: índice de la primera coincidencia; `-1` si no existe.
- `lastIndexOf()`: busca desde el final. `includes()` responde con `true` o `false`.
- `slice(inicio, fin)`: extrae una parte; el final queda excluido.
- `toLowerCase()` / `toUpperCase()`: cambia el uso de mayúsculas en el resultado.
- `trim()`: quita espacios de los extremos.
- `replace(busqueda, reemplazo)`: reemplaza una coincidencia; con una expresión regular global puede reemplazar varias.
- `split()` divide un string; `startsWith()` comprueba el inicio; `padStart()` y `padEnd()` rellenan extremos.
- Plantilla literal: `` `Hola, ${nombre}` `` permite interpolar expresiones.
- `charAt()` obtiene un carácter; `charCodeAt()` obtiene su código y `String.fromCharCode()` construye un carácter desde un código.

Una expresión regular representa un patrón de búsqueda. Las banderas más habituales son `g` (todas las coincidencias) e `i` (ignorar mayúsculas). Si el patrón se construye con texto de usuario, sus caracteres especiales pueden cambiar la búsqueda.

## 9. Math, fechas y números aleatorios

- `Math.floor(x)`: redondea hacia abajo; `Math.ceil(x)`: hacia arriba.
- `Math.round(x)`: al entero más cercano; `Math.trunc(x)`: elimina la parte decimal.
- `Math.random()`: valor desde 0 incluido hasta 1 excluido.
- Entero aleatorio entre `min` y `max`, ambos incluidos: `Math.floor(Math.random() * (max - min + 1)) + min`.
- `toFixed(decimales)` produce un string con esa cantidad de decimales; es útil para mostrar importes, no para mantener cálculos financieros exactos.
- `new Date()` representa una fecha/hora. `getFullYear()`, `getMonth()`, `getDate()` y `getDay()` consultan partes; `getMonth()` empieza en 0 y `getDay()` usa 0 para domingo.
- `Date.now()` da milisegundos desde el 1 de enero de 1970. Al restar dos fechas se obtiene una duración en milisegundos.
- Para mostrar una fecha localizada: `fecha.toLocaleDateString("es", opciones)`.

Para calcular edades o días laborables, no basta siempre con restar años o dividir milisegundos: hay que considerar si ya pasó el cumpleaños, los límites del día y los fines de semana.

## 10. DOM: localizar y modificar elementos

El objeto `document` representa la página:

```js
const salida = document.querySelector("#salida");
salida.textContent = "Resultado";
salida.style.color = "blue";
```

- `document.getElementById("id")`: localiza por id.
- `document.querySelector("selector CSS")`: primer resultado.
- `document.querySelectorAll("selector CSS")`: todos los resultados.
- `document.forms[0]`: primer formulario; se pueden consultar sus controles.
- `.value`: dato de un control; `.checked`: estado de checkbox/radio; `.options` y `.selectedIndex`: opciones de un selector.
- `textContent`: leer o escribir texto; `innerHTML`: leer o interpretar HTML; `innerText`: texto visible; `outerHTML`: reemplazar el elemento completo.
- `element.style.propiedad`: cambia estilo inline. Para varios estados visuales es preferible usar clases.
- `classList.add()`, `.remove()`, `.toggle()` y `.contains()`: manipulan y consultan clases.

El nombre de un control HTML no siempre debería tratarse como variable global automática; selecciona el elemento explícitamente con `querySelector()` o `getElementById()`.

**Seguridad y corrección:** no insertes texto no confiable con `innerHTML`, porque el navegador lo interpreta como marcado. Para mostrar texto introducido por el usuario, utiliza `textContent`.

## 11. Eventos y formularios

Un evento representa algo que ocurrió: carga, clic, cambio de opción, envío de formulario, cambio de tamaño, etc.

```js
window.addEventListener("load", iniciar);
boton.addEventListener("click", manejarClick);

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    // Leer, validar y procesar los campos.
});
```

- `load`: el documento y sus recursos han terminado de cargar. Para manipular elementos, también puede bastar con colocar el script al final del `<body>` o usar `defer`.
- `click`: pulsación/clic; `change`: cambio confirmado en un control; `submit`: envío de formulario; `resize`: cambio del tamaño de la ventana.
- `addEventListener()` permite registrar manejadores sin sobrescribir otros. Asignar `elemento.onclick = ...` establece una única propiedad manejadora.
- El navegador envía un formulario y recarga/navega de forma predeterminada. `evento.preventDefault()` cancela esa acción para que JavaScript lo procese.
- Recibe el evento como parámetro (`evento`, `e`) en lugar de depender de una variable global llamada `event`.

## 12. Temporizadores y animación con JavaScript

```js
const idTimeout = setTimeout(hacerUnaVez, 1000);
clearTimeout(idTimeout);

const idInterval = setInterval(repetir, 1000);
clearInterval(idInterval);
```

Los tiempos se expresan en milisegundos. `setTimeout()` programa una ejecución; `setInterval()` repite. La función programada no se ejecuta exactamente en el instante indicado: el navegador puede retrasarla.

Para mover un elemento se suele cambiar una propiedad de estilo como `left` o `top`, manteniendo una posición y una dirección. Al llegar a un límite, se invierte el sentido. Hay que cancelar el temporizador al pausar o terminar y evitar depender de que las coordenadas coincidan exactamente con el borde.

No mezcles identificadores: `clearTimeout()` cancela un timeout; `clearInterval()` cancela un intervalo. Para repetición recursiva con `setTimeout`, conserva y cancela el timeout correspondiente.

## 13. Almacenamiento del navegador

```js
localStorage.setItem("nombre", "Ana");
const nombre = localStorage.getItem("nombre");
localStorage.removeItem("nombre");
localStorage.clear();
```

- `localStorage`: persiste al cerrar y volver a abrir el navegador.
- `sessionStorage`: se conserva durante la sesión/pestaña.
- Los valores se guardan como cadenas; `getItem()` puede devolver `null`.
- Convertir a número: `Number(localStorage.getItem("contador"))`.
- Guardar objetos/arrays: `JSON.stringify(valor)`; recuperar: `JSON.parse(texto)`.
- No guardes datos sensibles como si el almacenamiento del navegador fuera una caja fuerte. El usuario y el código de la página pueden acceder a él.

## 14. Objetos del navegador y navegación

- `window`: ventana/pestaña, dimensiones (`innerWidth`, `innerHeight`), temporizadores, apertura de ventanas (`open`) y eventos.
- `location`: URL actual, navegación y fragmento (`location.hash`).
- `history`: historial de navegación (`back()`, `forward()`, `go()`).
- `screen`: dimensiones y características de la pantalla; ciertas operaciones, como bloquear orientación, pueden estar limitadas por permisos/contexto.
- `navigator`: información y capacidades del navegador, conexión, idioma, plataforma, etc. Algunas propiedades no son compatibles o están restringidas.
- `iframe` y `frames`: páginas embebidas. La política del mismo origen limita el acceso a contenido de otros dominios.
- `alert()`, `prompt()` y `confirm()` muestran diálogos sencillos. `prompt()` puede devolver `null`; `confirm()` devuelve booleano.

No asumas que popups, redimensionamiento, acceso a iframes externos o bloqueo de orientación funcionarán siempre: el navegador puede bloquearlos por seguridad o permisos.

## 15. Errores habituales al resolver ejercicios

1. Usar `=` en vez de comparar con `===`.
2. Operar con `.value` como si siempre fuera número.
3. Olvidar `preventDefault()` en un formulario procesado con JavaScript.
4. No pasar/usar el objeto evento como parámetro.
5. Leer un elemento antes de que exista en el DOM.
6. Olvidar inicializar una variable o actualizar la condición del bucle.
7. Confundir `slice()` (no modifica) con `splice()` (modifica).
8. Esperar que `sort()` ordene números correctamente sin comparador.
9. Acumular HTML/cadenas en cada evento sin limpiar la salida anterior.
10. Tratar Storage como si devolviera números u objetos.
11. Confundir milisegundos, segundos y días.
12. Usar propiedades globales implícitas para acceder a elementos o variables sin declarar.

# Parte 2: CSS

## 1. Qué hace CSS y cómo se aplica

CSS describe la presentación del HTML. Puede estar en:

1. Un fichero externo enlazado desde HTML:
   ```html
   <link rel="stylesheet" href="css/estilos.css">
   ```
2. Un bloque `<style>...</style>` dentro del documento.
3. Un atributo `style="..."` en un elemento (estilo inline; conviene limitarlo).

Una regla se compone de selector y declaraciones:

```css
p {
    color: navy;
    font-size: 1.2rem;
}
```

El selector decide a qué elementos se aplica; cada declaración es una pareja propiedad/valor terminada en `;`.

## 2. Selectores

- Etiqueta: `p`, `body`, `button`.
- Clase: `.tarjeta`; se aplica a `class="tarjeta"` y puede repetirse.
- Id: `#principal`; identifica normalmente un único elemento.
- Universal: `*`.
- Agrupación: `h1, h2 { ... }`.
- Descendiente: `main p` selecciona párrafos dentro de `main`.
- Hijo directo: `main > p`.
- Hermano adyacente: `input:checked + label`.
- Hermanos posteriores: `input:checked ~ nav`.
- Atributo: `input[type="checkbox"]`, `option[value="Roboto"]`.
- Estructurales: `:first-child`, `:nth-child(2)`.
- Estado: `:hover`, `:focus`, `:checked`, `:not(...)`, `:target`.
- `:has(...)` selecciona un elemento según los elementos que contiene o se relacionan con él; es un selector moderno.
- Pseudoelementos `::before` y `::after` generan contenido decorativo, normalmente mediante `content`.

Los selectores de combinadores (` `, `>`, `+`, `~`) explican relaciones entre elementos. Son importantes para crear menús que reaccionan a checkbox o radio sin JavaScript.

## 3. Cascada, herencia y especificidad

Si varias reglas asignan una propiedad al mismo elemento, el navegador aplica la cascada: origen/importancia, especificidad y orden de aparición. En una hoja de autor, un id suele tener más especificidad que una clase y una clase más que una etiqueta. Si empatan, normalmente gana la regla posterior.

Algunas propiedades se heredan de padres a hijos, como `color` y `font-family`; otras, como `margin` y `border`, normalmente no. El estilo inline y `!important` pueden alterar la cascada, pero no son sustitutos de una estructura clara.

## 4. Modelo de caja y dimensiones

Cada elemento se representa como una caja:

- **Contenido:** texto, imagen u otros elementos.
- **Padding:** espacio interior entre contenido y borde.
- **Border:** borde de la caja.
- **Margin:** espacio exterior que separa cajas.

```css
.caja {
    width: 300px;
    padding: 1rem;
    border: 1px solid black;
    margin: 1rem auto;
    box-sizing: border-box;
}
```

Con `content-box`, `width` mide solo el contenido; padding y borde se suman. Con `border-box`, el ancho incluye contenido, padding y borde. `margin: 0 auto` centra horizontalmente una caja con ancho definido.

## 5. Unidades y diseño adaptable

- `px`: unidad fija de CSS.
- `%`: proporción respecto al tamaño/contexto que corresponda.
- `em`: relativo al tamaño de letra del elemento/contexto.
- `rem`: relativo al tamaño de letra raíz (`html`).
- `vw` / `vh`: porcentaje del ancho/alto de la ventana.
- `ch`: aproximación al ancho del carácter `0` de la fuente.
- `clamp(mínimo, preferido, máximo)`: tamaño fluido limitado.
- `min()`, `max()` y `calc()` combinan o limitan medidas.
- `aspect-ratio` define una proporción entre ancho y alto.

El diseño responsive adapta contenido a distintos tamaños. Se pueden usar anchos relativos, `clamp()`, Grid/Flexbox y consultas `@media`:

```css
@media (max-width: 600px) {
    main {
        padding: 1rem;
    }
}
```

El `<meta name="viewport" content="width=device-width, initial-scale=1">` en HTML ayuda a que el ancho de la página coincida con el dispositivo móvil.

## 6. Display y disposición

- `block`: ocupa una línea y suele ocupar el ancho disponible.
- `inline`: fluye dentro del texto; ancho/alto se comportan de forma limitada.
- `inline-block`: fluye como inline y permite dimensiones de caja.
- `none`: no se muestra y no reserva espacio.
- `flex`: organiza elementos en una dimensión (fila o columna).
- `grid`: organiza elementos en filas y columnas.

### Flexbox

`display: flex` activa Flexbox en el contenedor. Propiedades importantes:

- `flex-direction`: eje principal (`row`, `column`).
- `justify-content`: distribución en el eje principal.
- `align-items`: alineación en el eje transversal.
- `gap`: espacio entre elementos.
- `flex-wrap`: permite pasar elementos a otra fila.
- `flex`, `flex-basis`, `flex-grow` y `flex-shrink`: tamaño y reparto del espacio.

### Grid

Grid permite definir columnas y filas:

```css
.tarjetas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1rem;
}
```

`repeat()` repite una definición; `minmax()` establece límites; `auto-fit` adapta el número de columnas al espacio; `fr` reparte una fracción del espacio disponible.

## 7. Posicionamiento y capas

- `static`: posición normal del flujo.
- `relative`: permanece en el flujo, pero puede desplazarse; además crea referencia para descendientes `absolute`.
- `absolute`: sale del flujo y se posiciona respecto al ancestro posicionado más cercano.
- `fixed`: se fija respecto a la ventana.
- `sticky`: se comporta normalmente hasta alcanzar un límite de desplazamiento.

`top`, `right`, `bottom` y `left` indican desplazamiento. `z-index` controla el orden de superposición dentro de su contexto de apilamiento. `overflow: hidden/auto/scroll` controla el contenido que rebasa la caja.

## 8. Colores, fondos, bordes y texto

- Colores: nombres, `#hex`, `rgb()` y `rgba()` (el canal alfa controla transparencia).
- Fondo: `background-color`, `background-image`, `background-size`, `background-position`, `background-repeat`.
- Bordes: `border`, `border-radius`, `box-shadow`.
- Texto: `font-family`, `font-size`, `font-weight`, `font-style`, `line-height`, `text-align`, `text-decoration`, `color`.
- `object-fit: cover` rellena la caja de una imagen recortando lo sobrante; `contain` conserva toda la imagen.
- `vertical-align` alinea elementos inline/inline-block respecto a la línea de texto.

Las fuentes externas pueden importarse con `@import` o enlazarse desde HTML, pero si no cargan debe existir una fuente de reserva, por ejemplo `font-family: Arial, sans-serif`.

## 9. Variables CSS

Se declaran normalmente en `:root` para que estén disponibles en todo el documento:

```css
:root {
    --color-fondo: #222;
    --espacio: 1rem;
}

body {
    background: var(--color-fondo);
    padding: var(--espacio);
}
```

Las variables facilitan mantener una paleta y valores compartidos. Pueden sobrescribirse en un selector más específico o en un contenedor para cambiar el tema/estilo de una zona.

## 10. Estados, pseudo-elementos e interacción con formularios

`:hover` responde al puntero; `:focus` al foco del teclado/entrada; `:checked` al estado de checkbox/radio; `:target` al elemento cuyo id coincide con el fragmento de la URL.

Un `label` asociado mediante `for="id"` puede activar el input correspondiente al pulsarse. Esto permite ocultar visualmente un checkbox y usarlo como control de menú:

```css
input[type="checkbox"] {
    position: absolute;
    opacity: 0;
}

input:checked + label {
    color: red;
}
```

Es mejor no quitar controles interactivos del orden de teclado sin alternativa accesible. Un control visual oculto sigue necesitando foco visible, etiqueta y un nombre comprensible.

`::before` y `::after` son útiles para adornos y animaciones. `content: ""` crea el pseudo-elemento vacío; sus dimensiones/posición/color se controlan como una caja CSS.

## 11. Transiciones, transformaciones y animaciones

- `transition: propiedad duración curva retraso` anima un cambio entre dos estados, como `:hover` o `:checked`.
- `transform` modifica visualmente sin cambiar el flujo: `translate()`, `scale()`, `rotate()`.
- `transform-origin` elige el punto desde el que se transforma.
- `@keyframes nombre { ... }` describe etapas de animación.
- `animation` configura nombre, duración, repetición, dirección y modo de relleno.
- `clip-path` recorta visualmente un elemento a una forma.

Una transición necesita que la propiedad tenga un valor inicial y uno final distintos. Para evitar animar todo innecesariamente, indica las propiedades concretas cuando sea posible.

## 12. Scroll y ajuste de paneles

- `overflow-x` y `overflow-y` permiten o impiden desplazamiento en cada eje.
- `scroll-behavior: smooth` suaviza el desplazamiento programático/anclas.
- `scroll-snap-type: x|y proximity|mandatory` define si el contenedor ajusta el scroll a puntos.
- `scroll-snap-align` marca dónde debe alinearse cada panel.
- Las líneas de tiempo de scroll (`scroll-timeline`, `animation-timeline`, `timeline-scope`) pueden vincular una animación —por ejemplo, una barra de progreso— a cuánto se ha desplazado un contenedor.

Las propiedades de scroll-timeline son relativamente nuevas y su soporte depende del navegador. Si una barra animada no se mueve, revisa soporte, nombre y eje de la línea de tiempo, y que el elemento correcto sea el contenedor desplazable.

## 13. HTML y CSS como sistema

CSS selecciona los elementos que HTML crea; JavaScript puede cambiar sus clases o estados. Un ejemplo de interacción separada:

```html
<button id="alternar">Resaltar</button>
<p id="mensaje">Texto</p>
```

```css
.resaltado {
    background: yellow;
}
```

```js
document.querySelector("#alternar").addEventListener("click", function () {
    document.querySelector("#mensaje").classList.toggle("resaltado");
});
```

El HTML aporta estructura/semántica, CSS presentación y JavaScript comportamiento. Separar responsabilidades ayuda a entender, probar y mantener el ejercicio.

## 14. Cómo explicar un script o una regla en un examen

Para cualquier fragmento, sigue este orden:

1. Identifica qué elementos o datos necesita.
2. Señala cuándo se ejecuta: al cargar, al enviar, al pulsar, al cambiar o por temporizador.
3. Explica qué valores lee y qué tipo tienen.
4. Describe las condiciones, bucles y funciones que procesan esos valores.
5. Indica qué resultado devuelve o qué parte del DOM modifica.
6. Para CSS, nombra el selector, qué elementos coincide y qué propiedades cambia.
7. Comprueba límites: entradas vacías, tipos, índices, valores extremos, repetición de eventos, compatibilidad y cancelación de temporizadores.

