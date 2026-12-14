# Ejemplos sencillos de JavaScript

Este documento acompaña a `manual-examen.md`: sigue sus temas de JavaScript y muestra cómo se escribe cada cosa con ejemplos cortos. No incluye ejemplos de CSS. Los fragmentos de DOM necesitan los elementos HTML que se indican; los demás se pueden probar en la consola del navegador.

## 1. Conectar JavaScript con HTML

Un fichero JavaScript externo se enlaza con `defer` para que se ejecute cuando el HTML ya se haya analizado:

```html
<script src="js/app.js" defer></script>
```

También se puede escribir JavaScript directamente en el HTML:

```html
<script>
    console.log("La página está lista");
</script>
```

## 2. Variables, valores y ámbito

```js
const nombre = "Lucía";
let puntos = 10;
puntos = puntos + 2;

function mostrarPuntos() {
    const mensaje = nombre + " tiene " + puntos + " puntos";
    return mensaje;
}

console.log(mostrarPuntos());
```

`nombre` no se reasigna; `puntos` sí. `mensaje` solo existe dentro de la función.

## 3. Operadores y conversiones

Los valores de los campos HTML son texto. Convierte el valor antes de calcular:

```html
<input id="cantidad" value="3">
```

```js
const campo = document.querySelector("#cantidad");
const cantidad = Number(campo.value);
const doble = cantidad * 2;

console.log(doble); // 6
console.log(cantidad === 3); // true
```

Operadores lógicos y ternario:

```js
const tieneEntrada = true;
const esMayor = true;
const puedeEntrar = tieneEntrada && esMayor;
const mensaje = puedeEntrar ? "Adelante" : "No puedes entrar";
```

## 4. Condicionales y selección

```js
const nota = 7;
let resultado;

if (nota >= 5) {
    resultado = "Aprobado";
} else {
    resultado = "Suspenso";
}

const dia = "lunes";
switch (dia) {
    case "lunes":
        console.log("Empieza la semana");
        break;
    case "viernes":
        console.log("Casi es fin de semana");
        break;
    default:
        console.log("Día normal");
}
```

## 5. Bucles

`for` recorre un número de vueltas conocido; `while` repite mientras se cumpla una condición:

```js
for (let i = 1; i <= 3; i++) {
    console.log(i);
}

let cuenta = 3;
while (cuenta > 0) {
    console.log(cuenta);
    cuenta--;
}
```

`for...of` y `forEach()` recorren los valores de un array:

```js
const frutas = ["pera", "manzana"];

for (const fruta of frutas) {
    console.log(fruta);
}

frutas.forEach(function (fruta) {
    console.log(fruta);
});
```

## 6. Funciones

Una función puede recibir datos y devolver un resultado:

```js
function sumar(a, b) {
    return a + b;
}

const resultado = sumar(4, 3);
console.log(resultado); // 7
```

La misma idea como función flecha:

```js
const duplicar = numero => numero * 2;
console.log(duplicar(5)); // 10
```

## 7. Arrays, objetos y matrices

```js
const notas = [4, 7, 9];
notas.push(10);
console.log(notas[0]); // 4
console.log(notas.length); // 4

const aprobadas = notas.filter(nota => nota >= 5);
const notasDobles = notas.map(nota => nota * 2);
const suma = notas.reduce((total, nota) => total + nota, 0);
```

`slice()` copia una parte; `splice()` modifica el array:

```js
const letras = ["a", "b", "c"];
const copia = letras.slice(0, 2); // ["a", "b"]
letras.splice(1, 1); // quita "b" del array original
```

Los objetos agrupan propiedades; una matriz es un array de arrays:

```js
const alumno = { nombre: "Leo", nota: 8 };
console.log(alumno.nombre);

const tablero = [
    ["X", "O"],
    ["O", "X"]
];
console.log(tablero[1][0]); // "O"
```

## 8. Texto y expresiones regulares

Los métodos de texto devuelven un resultado nuevo:

```js
const texto = "  Hola, Ana  ";
const limpio = texto.trim();
const mayusculas = limpio.toUpperCase();
const palabras = limpio.split(", ");

console.log(mayusculas); // "HOLA, ANA"
console.log(palabras[1]); // "Ana"
console.log(`Bienvenida, ${palabras[1]}`);
```

Una expresión regular sencilla comprueba si el texto contiene solo dígitos:

```js
const codigo = "12345";
const soloDigitos = /^\d+$/.test(codigo);
console.log(soloDigitos); // true
```

## 9. Math, fechas y números aleatorios

```js
console.log(Math.floor(2.8)); // 2, hacia abajo
console.log(Math.ceil(2.1));  // 3, hacia arriba
console.log(Math.round(2.5)); // 3, al entero más cercano
console.log(Math.trunc(2.8)); // 2, elimina decimales

const minimo = 1;
const maximo = 6;
const dado = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
console.log(`Ha salido ${dado}`);
```

```js
const ahora = new Date();
console.log(ahora.getFullYear());
console.log(ahora.toLocaleDateString("es"));
console.log((12.5).toFixed(2)); // "12.50"
```

`toFixed()` sirve para presentar decimales; devuelve texto, no un número para seguir calculando.

## 10. DOM: localizar y modificar elementos

Con este HTML:

```html
<p id="salida"></p>
<ul id="lista"></ul>
```

Se pueden buscar elementos, escribir texto y crear otros:

```js
const salida = document.querySelector("#salida");
salida.textContent = "Hola desde JavaScript";

const elemento = document.createElement("li");
elemento.textContent = "Primera tarea";
document.querySelector("#lista").append(elemento);
```

`textContent` muestra texto literalmente. Para texto que viene de una persona, evita insertarlo con `innerHTML`.

## 11. Eventos y formularios

Al pulsar un botón se ejecuta la función registrada:

```html
<button id="saludar" type="button">Saludar</button>
<p id="respuesta"></p>
```

```js
document.querySelector("#saludar").addEventListener("click", function () {
    document.querySelector("#respuesta").textContent = "¡Hola!";
});
```

Para procesar un formulario sin recargar la página:

```html
<form id="formulario">
    <input id="nombre" required>
    <button>Enviar</button>
</form>
<p id="aviso"></p>
```

```js
document.querySelector("#formulario").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nombre = document.querySelector("#nombre").value.trim();
    document.querySelector("#aviso").textContent = `Hola, ${nombre}`;
});
```

## 12. Temporizadores

`setTimeout()` ejecuta una vez y `setInterval()` repite. Guarda su identificador para poder cancelarlos:

```js
const timeout = setTimeout(function () {
    console.log("Han pasado dos segundos");
}, 2000);

// Si hay que cancelarlo antes de que pasen dos segundos:
// clearTimeout(timeout);

let segundos = 0;
const intervalo = setInterval(function () {
    segundos++;
    console.log(segundos);

    if (segundos === 3) {
        clearInterval(intervalo);
    }
}, 1000);
```

## 13. Almacenamiento del navegador

`localStorage` guarda texto. Para guardar otros tipos, conviértelos con JSON:

```js
const usuario = { nombre: "Marta", puntos: 12 };

localStorage.setItem("usuario", JSON.stringify(usuario));

const textoGuardado = localStorage.getItem("usuario");
if (textoGuardado !== null) {
    const usuarioRecuperado = JSON.parse(textoGuardado);
    console.log(usuarioRecuperado.nombre);
}
```

Para eliminar un valor: `localStorage.removeItem("usuario")`. `getItem()` puede devolver `null` si la clave no existe.

## 14. Objetos del navegador y navegación

```js
console.log(window.innerWidth); // ancho de la ventana
console.log(location.href); // dirección actual
console.log(navigator.language); // idioma del navegador
```

Diálogos básicos:

```js
const nombre = prompt("¿Cómo te llamas?");
if (nombre !== null) {
    console.log(`Hola, ${nombre}`);
}

const confirmado = confirm("¿Quieres continuar?");
console.log(confirmado); // true o false
```

## 15. Errores habituales al escribir scripts

```js
const campo = document.querySelector("#edad");
const edad = Number(campo.value);

if (edad >= 18) {
    console.log("Mayor de edad");
}
```

En este ejemplo se compara con `>=` (no se asigna con `=`) y se convierte `.value` a número. Si se procesa un formulario, hay que recibir el evento y llamar a `evento.preventDefault()` antes de actualizar la página.

## Más ejemplos de los conceptos que aparecen en las listas

Esta parte añade ejemplos para los elementos que el manual enumera con viñetas.

### Variables y tipos

```js
var nombreAntiguo = "Eva"; // declaración antigua
let edad = 20;
const notas = [7, 8];
notas.push(9); // se puede cambiar el array aunque esté declarado con const

const numero = 5;           // number
const texto = "5";          // string
const activo = true;        // boolean
let sinValor;               // undefined
const respuesta = null;     // ausencia intencionada de valor
const persona = { nombre: "Eva" }; // objeto
```

No uses variables sin declararlas: activa el modo estricto para que el navegador avise si se intenta asignar a una variable inexistente:

```js
"use strict";
let puntos = 3;
// punto = 4; // produciría un error: "punto" no está declarada
```

### Operadores y validación de números

```js
const a = 7;
const b = 2;
console.log(a + b, a - b, a * b, a / b);
console.log(a % b);      // resto: 1
console.log(a ** b);     // potencia: 49
console.log(a === 7);    // comparación estricta
console.log(a !== b);
console.log(a > b, a < b, a >= 7, b <= 2);

let contador = 0;
contador++; // 1
contador--; // 0

console.log("5" == 5);   // true: convierte tipos
console.log("5" === 5);  // false: compara también el tipo

const aprobada = a >= 5 && b > 0;
const tieneDescuento = a < 5 || b === 2;
const noAprobada = !aprobada;
```

Las tres conversiones habituales y las comprobaciones numéricas:

```js
const total = Number("12.5");
const decimal = parseFloat("12.5 euros");
const entero = parseInt("12", 10);

console.log(Number.isFinite(total)); // true
console.log(Number.isNaN(Number("hola"))); // true
console.log(Number.isInteger(entero)); // true
```

### Bucles: `do...while`, `break`, `continue` y etiquetas

```js
let intentos = 0;
do {
    intentos++;
} while (intentos < 1); // el cuerpo se ejecuta al menos una vez

for (let i = 0; i < 5; i++) {
    if (i === 1) continue; // pasa directamente a la siguiente vuelta
    if (i === 4) break;    // termina el bucle
    console.log(i);
}
```

Una etiqueta permite salir de un bucle exterior desde uno anidado:

```js
buscar:
for (let fila = 0; fila < 3; fila++) {
    for (let columna = 0; columna < 3; columna++) {
        if (fila === 1 && columna === 1) {
            break buscar;
        }
    }
}
```

### Más formas de escribir funciones

```js
const restar = function (a, b) {
    return a - b;
};

const triplicar = (numero) => numero * 3;

function mostrarResultado(operacion) {
    return operacion(8, 3); // recibe otra función
}

console.log(restar(8, 3));
console.log(triplicar(4));
console.log(mostrarResultado(restar));
```

Los parámetros son `a` y `b`; los argumentos son los valores `8` y `3`. Una función sin `return` devuelve `undefined`. Una función interna puede usar variables de la función que la contiene:

```js
function crearSaludo(nombre) {
    function saludar() {
        return `Hola, ${nombre}`;
    }
    return saludar();
}

console.log(crearSaludo("Nora"));
```

### Métodos habituales de arrays

```js
const numeros = [3, 1, 2];
numeros.push(4);          // añade al final
numeros.pop();            // quita el último
numeros.unshift(0);       // añade al principio
numeros.shift();          // quita el primero

const parte = numeros.slice(0, 2); // copia sin incluir el índice final
numeros.splice(1, 1);              // elimina un elemento del original
const combinados = numeros.concat([8, 9]);
const textoNumeros = combinados.join(" - ");
const desdeTexto = "rojo,verde".split(",");

const invertidos = [...numeros].reverse(); // copia antes de invertir
const ordenTexto = ["pera", "manzana"].sort();
const ordenNumerico = [10, 2, 30].sort((x, y) => x - y);

numeros.forEach(numero => console.log(numero));
const dobles = numeros.map(numero => numero * 2);
const mayoresQueDos = numeros.filter(numero => numero > 2);
const sumaTotal = numeros.reduce((total, numero) => total + numero, 0);
```

### Más métodos de texto y expresiones regulares

```js
const frase = "JavaScript es útil";
console.log(frase.length);
console.log(frase.indexOf("es"));       // índice o -1 si no lo encuentra
console.log(frase.lastIndexOf("a"));
console.log(frase.includes("útil"));    // true o false
console.log(frase.slice(0, 10));
console.log(frase.replace("útil", "práctico"));
console.log(frase.startsWith("Java"));
console.log("7".padStart(3, "0"));      // "007"
console.log("7".padEnd(3, "0"));        // "700"
console.log("A".charAt(0));
console.log("A".charCodeAt(0));
console.log(String.fromCharCode(65));   // "A"
```

La bandera `i` ignora mayúsculas y `g` busca todas las coincidencias:

```js
const textoConNombres = "Ana y ana";
console.log(textoConNombres.match(/ana/gi)); // ["Ana", "ana"]
```

### Más fechas y números

```js
const fecha = new Date();
console.log(fecha.getFullYear());
console.log(fecha.getMonth()); // empieza en 0: enero es 0
console.log(fecha.getDate()); // día del mes
console.log(fecha.getDay());  // día de la semana: domingo es 0

const inicio = new Date("2026-01-01");
const fin = new Date("2026-01-03");
const duracionEnMilisegundos = fin - inicio;
console.log(Date.now());

console.log(fecha.toLocaleDateString("es", {
    year: "numeric",
    month: "long",
    day: "numeric"
}));
```

### Más formas de buscar y modificar elementos del DOM

HTML de ejemplo:

```html
<form id="datos">
    <input id="nombre" value="Iris">
    <input id="acepto" type="checkbox" checked>
    <select id="color">
        <option>Azul</option>
        <option selected>Verde</option>
    </select>
</form>
<p id="salida">Texto inicial</p>
<p class="aviso">Aviso</p>
```

JavaScript para consultar los elementos, sus valores y clases:

```js
const formulario = document.getElementById("datos");
const primerFormulario = document.forms[0];
const primerAviso = document.querySelector(".aviso");
const todosLosAvisos = document.querySelectorAll(".aviso");

const nombre = document.querySelector("#nombre").value;
const acepto = document.querySelector("#acepto").checked;
const selector = document.querySelector("#color");
const opciones = selector.options;
const indiceElegido = selector.selectedIndex;

const salida = document.querySelector("#salida");
salida.textContent = "Texto seguro";
salida.innerText = "Texto visible";
salida.innerHTML = "<strong>Marcado HTML de confianza</strong>";
// También se puede reemplazar el elemento completo:
// salida.outerHTML = '<p id="salida">Elemento nuevo</p>';
```

Para texto introducido por una persona, usa `textContent`, no `innerHTML`. `style` modifica una propiedad visual concreta desde JavaScript; para cambiar estados también se pueden manipular clases:

```js
salida.style.color = "blue";
salida.classList.add("visible");
salida.classList.remove("oculto");
salida.classList.toggle("seleccionado");
console.log(salida.classList.contains("visible"));
```

### Más eventos

```js
function iniciar() {
    console.log("Documento y recursos cargados");
}

window.addEventListener("load", iniciar);
window.addEventListener("resize", function () {
    console.log(window.innerWidth);
});

document.querySelector("#color").addEventListener("change", function (evento) {
    console.log(evento.target.value);
});
```

`addEventListener()` permite registrar varios manejadores para un evento. `onclick` es una propiedad única y una asignación nueva reemplaza la anterior:

```html
<button id="boton" type="button">Pulsar</button>
```

```js
const boton = document.querySelector("#boton");
boton.onclick = function () {
    console.log("Se ha pulsado");
};
```

### `sessionStorage` y otros usos de almacenamiento

```js
sessionStorage.setItem("contador", "4");
const contador = Number(sessionStorage.getItem("contador"));
console.log(contador);
sessionStorage.removeItem("contador");
sessionStorage.clear(); // elimina todos los datos de esta sesión
```

`sessionStorage` y `localStorage` guardan cadenas y no deben tratarse como almacenamiento de datos secretos.

### Otros objetos del navegador

```js
console.log(window.innerHeight);
console.log(location.hash); // fragmento de la URL, por ejemplo "#inicio"
console.log(screen.width);
console.log(history.length);
console.log(navigator.platform);

// Estas llamadas cambian la navegación si se ejecutan:
// history.back();
// history.forward();
// history.go(-1);
// window.open("https://example.com");
```

Un iframe del mismo sitio se puede localizar por su elemento; el navegador limita el acceso a iframes de otros sitios:

```html
<iframe id="marco" src="pagina-interna.html"></iframe>
```

```js
const marco = document.querySelector("#marco");
console.log(marco.src);
// Si es del mismo origen, también se puede consultar su ventana:
// console.log(marco.contentWindow.location.href);
```

`alert("Mensaje")` muestra un aviso; `prompt("Nombre")` puede devolver `null` al cancelar; `confirm("¿Continuar?")` devuelve `true` o `false`.

## Extra: HTML y JavaScript juntos, sin CSS

```html
<button id="alternar" type="button">Cambiar mensaje</button>
<p id="mensaje">Mensaje inicial</p>
```

```js
document.querySelector("#alternar").addEventListener("click", function () {
    const mensaje = document.querySelector("#mensaje");
    mensaje.textContent = mensaje.textContent === "Mensaje inicial"
        ? "Mensaje cambiado"
        : "Mensaje inicial";
});
```

## Cómo explicar un script en el examen

Para explicar el ejemplo anterior:

1. Busca los elementos por sus `id`.
2. El código espera al evento `click` del botón.
3. Lee el texto actual del párrafo.
4. El operador ternario elige uno de dos mensajes.
5. Escribe el resultado en el párrafo con `textContent`.
