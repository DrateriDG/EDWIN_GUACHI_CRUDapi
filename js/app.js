// Variables API y elementos del DOM
const url = "https://jsonplaceholder.typicode.com/users";
const botonCargar = document.querySelector("#btnCargar");
const botonLimpiar = document.querySelector("#btnLimpiar");
const botonCancelar = document.querySelector("#btnCancelar");
const botonGuardar = document.querySelector("#btnGuardar");
const formBuscar = document.querySelector("#formBuscar");
const formUsuario = document.querySelector("#formUsuario");
const tituloFormulario = document.querySelector("#tituloFormulario");
const inputId = document.querySelector("#idUsuario");
const contenedor = document.querySelector("#usuarios");
const totalUsuarios = document.querySelector("#totalUsuarios");
const mensaje = document.querySelector("#mensaje");

// Variables para operaciones en los datos de la API
let usuarios = [];
let idEditando = null;

// Eventos
botonCargar.addEventListener("click", cargarUsuarios);
botonLimpiar.addEventListener("click", limpiarResultados);
botonCancelar.addEventListener("click", salirModoEdicion);
formBuscar.addEventListener("submit", buscarUsuarioPorId);
formUsuario.addEventListener("submit", guardarUsuario);

// Funcion para mostrar mensaje de exito o error
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

// Crea un párrafo con etiqueta en negrita para la tarjeta de usuario
function crearParrafo(etiqueta, valor) {
    const p = document.createElement("p");
    const negrita = document.createElement("strong");
    negrita.textContent = etiqueta + ": ";
    p.appendChild(negrita);
    p.appendChild(document.createTextNode(valor));
    return p;
}

// Funcion que crea una tarjeta de usuario con sus botones editar y eliminar
function crearTarjeta(usuario) {
    const tarjeta = document.createElement("article");

    const titulo = document.createElement("h2");
    titulo.textContent = usuario.name;

    const enlace = document.createElement("a");
    enlace.href = usuario.website.startsWith("http") ? usuario.website : "https://" + usuario.website;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.textContent = "Visitar sitio";

    const acciones = document.createElement("div");
    acciones.className = "acciones";

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => cargarEnFormulario(usuario.id));

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener("click", () => eliminarUsuario(usuario.id));

    acciones.append(btnEditar, btnEliminar);

    tarjeta.append(
        titulo,
        crearParrafo("ID", usuario.id),
        crearParrafo("Usuario", usuario.username),
        crearParrafo("Email", usuario.email),
        crearParrafo("Teléfono", usuario.phone),
        crearParrafo("Ciudad", usuario.address.city),
        enlace,
        acciones
    );

    contenedor.appendChild(tarjeta);
}

// Funcion que dibuja una lista a partir del arreglo usuarios
function mostrarUsuarios() {
    contenedor.innerHTML = "";
    totalUsuarios.textContent = `Total de usuarios: ${usuarios.length}`;
    usuarios.forEach(crearTarjeta);
}

// Funcion que lee los valores del formulario y arma el objeto usuario
function leerFormulario() {
    return {
        name: document.querySelector("#nombre").value.trim(),
        username: document.querySelector("#usuario").value.trim(),
        email: document.querySelector("#email").value.trim(),
        phone: document.querySelector("#telefono").value.trim(),
        address: { city: document.querySelector("#ciudad").value.trim() },
        website: document.querySelector("#sitio").value.trim()
    };
}

// Calcula un id nuevo
function siguienteId() {
    const ids = usuarios.map(u => u.id);
    return Math.max(10, ...ids) + 1;
}

// Cargar todos los usuarios
function cargarUsuarios() {
    mostrarMensaje("Cargando usuarios...");
    totalUsuarios.textContent = "";

    fetch(url)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("Error HTTP: " + respuesta.status);
            }
            return respuesta.json();
        })
        .then(datos => {
            contenedor.innerHTML = "";
            totalUsuarios.textContent = `Total de usuarios: ${datos.length}`;
            datos.forEach(crearTarjeta);
        })
        .catch(error => {
            console.error("Error al consumir la API:", error);
            totalUsuarios.textContent = "";
            mostrarMensaje("No fue posible cargar los usuarios.");
        });
}

// RETO 1: Buscar usuario por ID
function buscarUsuarioPorId(evento) {
    evento.preventDefault(); // evita que el formulario recargue la página

    const id = Number(inputId.value);

    if (!Number.isInteger(id) || id < 1 || id > 10) {
        totalUsuarios.textContent = "";
        mostrarMensaje("Ingrese un ID entero entre 1 y 10.");
        return;
    }

    mostrarMensaje("Cargando usuario...");
    totalUsuarios.textContent = "";

    fetch(`${url}/${id}`)
        .then(respuesta => {
            if (respuesta.status === 404) {
                throw new Error("NO_ENCONTRADO");
            }
            if (!respuesta.ok) {
                throw new Error("Error HTTP: " + respuesta.status);
            }
            return respuesta.json();
        })
        .then(usuario => {
            contenedor.innerHTML = "";
            totalUsuarios.textContent = "Total de usuarios: 1";
            crearTarjeta(usuario);
        })
        .catch(error => {
            console.error("Error en la búsqueda:", error);
            totalUsuarios.textContent = "";
            if (error.message === "NO_ENCONTRADO") {
                mostrarMensaje(`No se encontró ningún usuario con el ID ${id}.`);
            } else {
                mostrarMensaje("No fue posible realizar la búsqueda. Intente nuevamente.");
            }
        });
}

// RETO 2: Limpiar resultados
function limpiarResultados() {
    contenedor.innerHTML = "";
    totalUsuarios.textContent = "";
    inputId.value = "";
}