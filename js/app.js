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

// READ: cargar todos los usuarios
async function cargarUsuarios() {
    mostrarMensaje("Cargando usuarios...", "");
    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }
        usuarios = await respuesta.json();
        mostrarUsuarios();
        mostrarMensaje("Usuarios cargados correctamente.", "exito");
    } catch (error) {
        console.error("Error al cargar usuarios:", error);
        mostrarMensaje("No fue posible cargar los usuarios.", "error");
    }
}

// Busca un usuario por ID
async function buscarUsuarioPorId(evento) {
    evento.preventDefault();
    const id = Number(inputId.value);

    if (!Number.isInteger(id) || id < 1 || id > 10) {
        mostrarMensaje("Ingrese un ID entero entre 1 y 10.", "error");
        return;
    }

    mostrarMensaje("Buscando usuario...", "");
    try {
        const respuesta = await fetch(`${url}/${id}`);
        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }
        usuarios = [await respuesta.json()];
        mostrarUsuarios();
        mostrarMensaje(`Usuario ${id} encontrado.`, "exito");
    } catch (error) {
        console.error("Error en la búsqueda:", error);
        mostrarMensaje(`No se encontró el usuario con ID ${id}.`, "error");
    }
}

// Decide si se crea o actualiza segun el id
function guardarUsuario(evento) {
    evento.preventDefault();
    const datos = leerFormulario();

    if (idEditando === null) {
        crearUsuario(datos);
    } else {
        actualizarUsuario(idEditando, datos);
    }
}

// CREATE: envia un usuario nuevo con POST
async function crearUsuario(datos) {
    mostrarMensaje("Creando usuario...", "");
    try {
        const respuesta = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos)
        });
        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }
        const nuevo = await respuesta.json();
        nuevo.id = siguienteId();
        usuarios.push(nuevo);
        mostrarUsuarios();
        formUsuario.reset();
        mostrarMensaje(`Usuario "${nuevo.name}" creado con ID ${nuevo.id}.`, "exito");
    } catch (error) {
        console.error("Error al crear:", error);
        mostrarMensaje("No fue posible crear el usuario.", "error");
    }
}

// Funcion que pasa los datos de una tarjeta al formulario para editar
function cargarEnFormulario(id) {
    const usuario = usuarios.find(u => u.id === id);
    document.querySelector("#nombre").value = usuario.name;
    document.querySelector("#usuario").value = usuario.username;
    document.querySelector("#email").value = usuario.email;
    document.querySelector("#telefono").value = usuario.phone;
    document.querySelector("#ciudad").value = usuario.address.city;
    document.querySelector("#sitio").value = usuario.website;

    idEditando = id;
    tituloFormulario.textContent = `Editando usuario ${id}`;
    botonGuardar.textContent = "Guardar cambios";
    botonCancelar.hidden = false;
    formUsuario.scrollIntoView();
}

// UPDATE: envia los cambios con PUT
async function actualizarUsuario(id, datos) {
    mostrarMensaje("Actualizando usuario...", "");
    const original = usuarios.find(u => u.id === id);
    const actualizado = { ...original, ...datos, address: { ...original.address, ...datos.address } };
    try {
        // Los usuarios creados localmente (id > 10) no existen en la API de prueba
        if (id <= 10) {
            const respuesta = await fetch(`${url}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(actualizado)
            });
            if (!respuesta.ok) {
                throw new Error("Error HTTP: " + respuesta.status);
            }
        }
        usuarios = usuarios.map(u => (u.id === id ? actualizado : u));
        mostrarUsuarios();
        salirModoEdicion();
        mostrarMensaje(`Usuario ${id} actualizado correctamente.`, "exito");
    } catch (error) {
        console.error("Error al actualizar:", error);
        mostrarMensaje("No fue posible actualizar el usuario.", "error");
    }
}

// DELETE: elimina un usuario con DELETE
async function eliminarUsuario(id) {
    if (!confirm(`¿Desea eliminar el usuario ${id}?`)) {
        return;
    }

    mostrarMensaje("Eliminando usuario...", "");
    try {
        // Los usuarios creados localmente (id > 10) no existen en la API de prueba
        if (id <= 10) {
            const respuesta = await fetch(`${url}/${id}`, { method: "DELETE" });
            if (!respuesta.ok) {
                throw new Error("Error HTTP: " + respuesta.status);
            }
        }
        usuarios = usuarios.filter(u => u.id !== id);
        mostrarUsuarios();
        if (idEditando === id) {
            salirModoEdicion();
        }
        mostrarMensaje(`Usuario ${id} eliminado correctamente.`, "exito");
    } catch (error) {
        console.error("Error al eliminar:", error);
        mostrarMensaje("No fue posible eliminar el usuario.", "error");
    }
}

// Vuelve el formulario al modo "crear"
function salirModoEdicion() {
    idEditando = null;
    formUsuario.reset();
    tituloFormulario.textContent = "Nuevo usuario";
    botonGuardar.textContent = "Crear usuario";
    botonCancelar.hidden = true;
}

// Limpiar resultados en pantalla
function limpiarResultados() {
    usuarios = [];
    contenedor.innerHTML = "";
    totalUsuarios.textContent = "";
    mensaje.textContent = "";
    inputId.value = "";
    salirModoEdicion();
}