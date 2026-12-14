# Ejemplos prácticos de JavaScript

Este documento complementa el manual general con situaciones habituales y ejemplos centrados en JavaScript. Cada caso enseña cómo recoger datos, controlar eventos, procesar información y actualizar la página. El CSS se limita a lo imprescindible para mostrar resultados.

## 1. Validar un formulario de contacto

**Situación:** una persona escribe su nombre, correo y mensaje. Antes de mostrar una confirmación, hay que comprobar que los campos obligatorios estén completos y que el correo tenga un formato razonable.

```html
<form id="contacto">
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" required>

    <label for="correo">Correo</label>
    <input id="correo" name="correo" type="email" required>

    <label for="mensaje">Mensaje</label>
    <textarea id="mensaje" name="mensaje" required></textarea>

    <button type="submit">Enviar</button>
    <p id="estado" aria-live="polite"></p>
</form>
```

```js
const formulario = document.querySelector("#contacto");
const estado = document.querySelector("#estado");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const mensaje = document.querySelector("#mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {
        estado.textContent = "Completa todos los campos.";
        return;
    }

    estado.textContent = `Gracias, ${nombre}. Tu mensaje está listo para enviar.`;
    formulario.reset();
});
```

**Cómo funciona:** el navegador dispara `submit`; `preventDefault()` evita la recarga. Se leen los controles con `.value`, `trim()` quita espacios sobrantes y el `if` valida los datos. El atributo `type="email"` y `required` activan además la validación básica del navegador. `textContent` muestra el nombre como texto, sin interpretarlo como HTML.

**Qué comprobar:** `required` no sustituye la validación del servidor en una web real. Comprueba también longitudes máximas y qué hacer cuando el envío remoto falla. El ejemplo confirma una preparación local; no transmite el mensaje.

## 2. Calcular el total de una compra

**Situación:** una tienda permite indicar precio y cantidad, aplica un código de descuento opcional y presenta un total con dos decimales.

```html
<form id="compra">
    <label for="precio">Precio por unidad (€)</label>
    <input id="precio" type="number" min="0" step="0.01" value="12.50" required>

    <label for="cantidad">Cantidad</label>
    <input id="cantidad" type="number" min="1" step="1" value="2" required>

    <label>
        <input id="descuento" type="checkbox">
        Aplicar descuento del 10 %
    </label>

    <button type="submit">Calcular</button>
</form>
<output id="total"></output>
```

```js
document.querySelector("#compra").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const precio = Number(document.querySelector("#precio").value);
    const cantidad = Number(document.querySelector("#cantidad").value);
    const tieneDescuento = document.querySelector("#descuento").checked;
    const salida = document.querySelector("#total");

    if (!Number.isFinite(precio) || precio < 0 ||
        !Number.isInteger(cantidad) || cantidad < 1) {
        salida.textContent = "Revisa el precio y la cantidad.";
        return;
    }

    let importe = precio * cantidad;
    if (tieneDescuento) {
        importe *= 0.9;
    }

    salida.textContent = `Total: ${importe.toFixed(2)} €`;
});
```

**Cómo funciona:** se convierten las cadenas de los inputs a número. `.checked` devuelve un booleano para el checkbox. Se valida antes del cálculo y se aplica el descuento multiplicando por `0.9`. `toFixed(2)` sirve para presentar dos decimales.

**Qué comprobar:** para dinero real, los cálculos binarios de coma flotante pueden producir pequeñas imprecisiones. Una aplicación de producción suele trabajar en céntimos enteros o usar una solución decimal adecuada; `toFixed()` solo formatea la salida.

## 3. Crear una lista de tareas

**Situación:** se añaden tareas, se marcan como terminadas y se pueden quitar. El array es la fuente de datos; la página se vuelve a dibujar desde ese estado.

```html
<form id="nueva-tarea">
    <label for="texto-tarea">Tarea</label>
    <input id="texto-tarea" required>
    <button>Añadir</button>
</form>
<ul id="tareas"></ul>
```

```js
const tareas = [];
const lista = document.querySelector("#tareas");

function mostrarTareas() {
    lista.replaceChildren();

    tareas.forEach(function (tarea, indice) {
        const fila = document.createElement("li");
        const texto = document.createElement("span");
        const completar = document.createElement("button");
        const borrar = document.createElement("button");

        texto.textContent = tarea.texto;
        if (tarea.completada) {
            texto.classList.add("completada");
        }

        completar.type = "button";
        completar.textContent = tarea.completada ? "Desmarcar" : "Completar";
        completar.addEventListener("click", function () {
            tareas[indice].completada = !tareas[indice].completada;
            mostrarTareas();
        });

        borrar.type = "button";
        borrar.textContent = "Eliminar";
        borrar.addEventListener("click", function () {
            tareas.splice(indice, 1);
            mostrarTareas();
        });

        fila.append(texto, completar, borrar);
        lista.append(fila);
    });
}

document.querySelector("#nueva-tarea").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const campo = document.querySelector("#texto-tarea");
    const texto = campo.value.trim();

    if (!texto) return;

    tareas.push({ texto: texto, completada: false });
    campo.value = "";
    mostrarTareas();
});
```

**Cómo funciona:** cada tarea es un objeto con texto y estado. `mostrarTareas()` limpia la lista y crea de nuevo sus elementos a partir del array. `splice()` elimina una tarea por su índice. `classList.add()` aplica una clase que CSS usa para representar el estado completado.

**Por qué se crean nodos DOM:** el texto de tarea se asigna con `textContent`, por lo que un valor como `<img onerror=...>` se muestra como texto y no se ejecuta como marcado. Es más seguro que concatenarlo dentro de `innerHTML`.

## 4. Guardar una preferencia de tema

**Situación:** la persona elige tema claro u oscuro. La elección se aplica al momento y se conserva al volver a cargar la página.

```html
<label for="tema">Tema</label>
<select id="tema">
    <option value="claro">Claro</option>
    <option value="oscuro">Oscuro</option>
</select>
<p>El tema se aplica a toda la página.</p>
```

```js
const selectorTema = document.querySelector("#tema");

function aplicarTema(tema) {
    document.body.classList.toggle("oscuro", tema === "oscuro");
    selectorTema.value = tema;
}

const temaGuardado = localStorage.getItem("tema");
aplicarTema(temaGuardado === "oscuro" ? "oscuro" : "claro");

selectorTema.addEventListener("change", function () {
    const tema = selectorTema.value;
    aplicarTema(tema);
    localStorage.setItem("tema", tema);
});
```

**Cómo funciona:** al iniciar se recupera una cadena de `localStorage`; se limita a valores conocidos antes de aplicarla. `classList.toggle(nombre, condicion)` añade o quita la clase según el booleano. El evento `change` guarda la nueva selección.

**Qué comprobar:** el almacenamiento puede estar deshabilitado o fallar en ciertos contextos. En una aplicación que deba soportar esos casos, trata el error y conserva una alternativa que aplique el tema sin persistirlo.

El CSS solo necesita definir cómo se ve `body.oscuro`; el cambio de estado, la validación del valor guardado y la persistencia los controla el script.

## 5. Buscar productos mientras se escribe

**Situación:** una página presenta productos y filtra la lista al escribir en el buscador, sin distinguir mayúsculas de minúsculas.

```html
<label for="busqueda">Buscar</label>
<input id="busqueda" type="search">
<ul id="productos">
    <li data-nombre="Café molido">Café molido</li>
    <li data-nombre="Té verde">Té verde</li>
    <li data-nombre="Chocolate negro">Chocolate negro</li>
</ul>
<p id="sin-resultados" hidden>No hay productos coincidentes.</p>
```

```js
const buscador = document.querySelector("#busqueda");
const productos = document.querySelectorAll("#productos li");
const aviso = document.querySelector("#sin-resultados");

buscador.addEventListener("input", function () {
    const termino = buscador.value.trim().toLocaleLowerCase("es");
    let visibles = 0;

    productos.forEach(function (producto) {
        const nombre = producto.dataset.nombre.toLocaleLowerCase("es");
        const coincide = nombre.includes(termino);
        producto.hidden = !coincide;
        if (coincide) visibles++;
    });

    aviso.hidden = visibles !== 0;
});
```

**Cómo funciona:** `input` se dispara con cada edición. `dataset.nombre` lee el atributo `data-nombre`. Ambos textos se convierten a minúsculas y `includes()` comprueba si el producto contiene el término. La propiedad `hidden` controla la visibilidad y el contador permite mostrar un mensaje si no quedan resultados.

**Qué comprobar:** un término vacío coincide con cualquier texto, por eso al limpiar el buscador vuelven a mostrarse todos los productos. Si los productos vienen de una API, se puede añadir un estado de carga y gestionar errores de red.

## 6. Calcular días laborables y salario

**Situación:** calcular cuánto se paga a una persona entre dos fechas, contando solo los días de lunes a viernes y aplicando un coste diario.

```html
<label for="inicio">Desde</label>
<input id="inicio" type="date">
<label for="fin">Hasta</label>
<input id="fin" type="date">
<label for="coste">Coste diario</label>
<input id="coste" type="number" min="0" step="0.01">
<button id="calcular" type="button">Calcular</button>
<p id="resultado"></p>
```

```js
document.querySelector("#calcular").addEventListener("click", function () {
    const inicio = new Date(document.querySelector("#inicio").value + "T00:00:00");
    const fin = new Date(document.querySelector("#fin").value + "T00:00:00");
    const costeDiario = Number(document.querySelector("#coste").value);
    const salida = document.querySelector("#resultado");

    if (Number.isNaN(inicio.getTime()) || Number.isNaN(fin.getTime()) ||
        !Number.isFinite(costeDiario) || costeDiario < 0 || fin < inicio) {
        salida.textContent = "Revisa las fechas y el coste diario.";
        return;
    }

    let diasLaborables = 0;
    const dia = new Date(inicio);
    while (dia <= fin) {
        const diaSemana = dia.getDay();
        if (diaSemana >= 1 && diaSemana <= 5) {
            diasLaborables++;
        }
        dia.setDate(dia.getDate() + 1);
    }

    const salario = diasLaborables * costeDiario;
    salida.textContent =
        `${diasLaborables} días laborables; total: ${salario.toFixed(2)} €`;
});
```

**Cómo funciona:** se convierten las fechas de los inputs en objetos `Date` y el coste a número. `getTime()` permite detectar fechas inválidas. El bucle avanza día a día con `setDate()`; `getDay()` devuelve 1–5 para lunes–viernes. Se acumulan días laborables y se multiplican por la tarifa.

**Qué comprobar:** este cálculo incluye tanto el día inicial como el final. Si se paga por cada día trabajado antes de la fecha final, cambia la condición `dia <= fin`. Los festivos no se excluyen; para eso haría falta una lista de fechas festivas.

## 7. Guardar y recuperar una cesta de compra

**Situación:** se añaden productos a una cesta, se actualiza el total y los datos se mantienen tras recargar la página.

```html
<button type="button" data-id="libro">Añadir libro (12 €)</button>
<button type="button" data-id="taza">Añadir taza (8 €)</button>
<ul id="cesta"></ul>
<p id="total-cesta"></p>
```

```js
const catalogo = {
    libro: { nombre: "Libro", precio: 12 },
    taza: { nombre: "Taza", precio: 8 }
};

let cesta = JSON.parse(localStorage.getItem("cesta") || "[]");

function mostrarCesta() {
    const lista = document.querySelector("#cesta");
    const totalSalida = document.querySelector("#total-cesta");
    lista.replaceChildren();

    let total = 0;
    cesta.forEach(function (idProducto) {
        const producto = catalogo[idProducto];
        if (!producto) return;

        total += producto.precio;
        const fila = document.createElement("li");
        fila.textContent = `${producto.nombre}: ${producto.precio.toFixed(2)} €`;
        lista.append(fila);
    });

    totalSalida.textContent = `Total: ${total.toFixed(2)} €`;
    localStorage.setItem("cesta", JSON.stringify(cesta));
}

document.querySelectorAll("button[data-id]").forEach(function (boton) {
    boton.addEventListener("click", function () {
        const idProducto = boton.dataset.id;
        if (catalogo[idProducto]) {
            cesta.push(idProducto);
            mostrarCesta();
        }
    });
});

mostrarCesta();
```

**Cómo funciona:** el objeto `catalogo` centraliza los precios y nombres. El array `cesta` guarda identificadores; `JSON.parse()` reconstruye el array guardado y `JSON.stringify()` lo convierte a texto para almacenamiento. `forEach()` calcula el total y crea las filas. El manejador valida el id antes de añadirlo.

**Qué comprobar:** Storage puede contener datos antiguos o manipulados; para una aplicación completa valida la estructura al cargar. El precio definitivo debe calcularse en el servidor, no confiarse al navegador.

## 8. Mostrar un mensaje temporal

**Situación:** tras guardar un formulario aparece “Guardado”; el mensaje desaparece después de unos segundos. Si se vuelve a guardar mientras está visible, el tiempo empieza de nuevo.

```html
<button id="guardar" type="button">Guardar</button>
<p id="aviso" role="status"></p>
```

```js
const aviso = document.querySelector("#aviso");
let temporizadorAviso;

document.querySelector("#guardar").addEventListener("click", function () {
    clearTimeout(temporizadorAviso);
    aviso.textContent = "Cambios guardados.";

    temporizadorAviso = setTimeout(function () {
        aviso.textContent = "";
    }, 3000);
});
```

**Cómo funciona:** se conserva el identificador de timeout. Antes de iniciar otro se cancela el anterior; así no quedan varios temporizadores compitiendo. Tras 3000 ms se vacía el texto. `role="status"` ayuda a que tecnologías de asistencia anuncien el cambio.

## 9. Juego de adivinar un número

**Situación:** el programa elige un número secreto y ofrece pistas hasta que la persona lo acierta o se queda sin intentos.

```html
<form id="adivinar">
    <label for="numero">Número del 1 al 100</label>
    <input id="numero" type="number" min="1" max="100" required>
    <button>Probar</button>
</form>
<p id="pista"></p>
```

```js
const formularioAdivinar = document.querySelector("#adivinar");
const campoNumero = document.querySelector("#numero");
const pista = document.querySelector("#pista");
let secreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
const maxIntentos = 7;

formularioAdivinar.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const numero = Number(campoNumero.value);
    if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
        pista.textContent = "Introduce un entero entre 1 y 100.";
        return;
    }

    intentos++;
    if (numero === secreto) {
        pista.textContent = `¡Correcto! Lo has encontrado en ${intentos} intentos.`;
        formularioAdivinar.querySelector("button").disabled = true;
    } else if (intentos >= maxIntentos) {
        pista.textContent = `Se acabaron los intentos. El número era ${secreto}.`;
        formularioAdivinar.querySelector("button").disabled = true;
    } else {
        pista.textContent = numero < secreto ? "Prueba con uno mayor." : "Prueba con uno menor.";
    }
});
```

**Cómo funciona:** `Math.random()` produce un decimal entre 0 y menos de 1; `Math.floor(...)+1` lo transforma en un entero de 1 a 100. El estado del juego se conserva en `secreto` e `intentos`. Cada submit valida el dato, incrementa intentos y selecciona una respuesta. `disabled` evita seguir jugando después del final.

**Ampliación:** para añadir botón de nueva partida, genera otro secreto, vuelve a cero los intentos, habilita el botón y limpia la pista. Son pasos explícitos de reinicio del estado.

## 10. Cómo adaptar estos ejemplos

Al reutilizar un ejemplo en un ejercicio:

1. Cambia los `id` y selectores para que coincidan exactamente con tu HTML.
2. Comprueba que el script se ejecuta después de que existan los elementos (`defer`, evento `load` o script al final del `body`).
3. Decide qué datos necesitas guardar y de qué tipo son; convierte y valida entradas.
4. Separa el estado (variables/arrays), el procesamiento (funciones) y la presentación (DOM/CSS).
5. Prueba el caso normal y también campos vacíos, datos incorrectos, límites y acciones repetidas.
6. Usa `textContent` para texto externo, etiquetas `<label>` para controles y un indicador visible de foco.
