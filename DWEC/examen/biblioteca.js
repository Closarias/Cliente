let libros = ["El principito", "El Señor de los Anillos", "Los Juegos del Hambre"];

window.addEventListener("load",function(){
    localStorage.getItem("nombre") && localStorage.getItem("usuario") && localStorage.getItem("contrasena") ? entrar() : mostrar('block');

    document.forms[0].onsubmit=function(evento){
        evento.preventDefault();

        capa = document.querySelector("#libro");

        localStorage.setItem("nombre", nombre.value);
        localStorage.setItem("usuario", usuario.value);
        localStorage.setItem("contrasena", contrasena.value);

        setInterval(intervalo, 100);

        mostrar('none');
        mostrar2('none');

        borrar();
    }
});

function mostrar(visibilidad){
    document.querySelectorAll("div")[0].style.display=visibilidad;
}

function mostrar2(visibilidad){
    document.querySelectorAll("div")[1].style.display=visibilidad;
}

function entrar(){
    document.querySelectorAll("div")[2].style.display="block";
}

window.onload = function () {
    setInterval(intervalo, 100);
}

function intervalo() {
    let fecha = new Date();

    mensaje = `Hoy es ${fecha}`;

    diaHoy.innerHTML = mensaje;
}

function borrar(){
    localStorage.removeItem("nombre");
    localStorage.removeItem("usuario");
    localStorage.removeItem("contrasena");
}

function listar(){
    if (libros > 0) {
        libros.forEach(function (valor, indice){
            for (campo of valor){
                texto += `<span>${campo}</span>`
            }
            texto += "<button onclick='borrar("+indice+")' title='"+indice+"'>X</button>"
        });

        capa.innerHTML += texto;
    }
}