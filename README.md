# CRUD de usuarios

Aplicación web que consume una API REST pública con JavaScript e implementa las cuatro operaciones fundamentales de un CRUD: **Crear, Consultar, Actualizar y Eliminar** usuarios. Es una ampliación de la tarea anterior (Directorio de usuarios).

## Tecnologías
- HTML5 semántico
- CSS3
- JavaScript (fetch, async/await y manipulación del DOM)
- API REST: [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)

## Funcionalidades

| Operación | Método HTTP | Endpoint | Cómo se usa |
|-----------|-------------|----------|-------------|
| Consultar todos | `GET` | `/users` | Botón **Cargar usuarios** |
| Consultar uno | `GET` | `/users/{id}` | Formulario **Buscar** (ID del 1 al 10) |
| Crear | `POST` | `/users` | Formulario **Nuevo usuario** |
| Actualizar | `PUT` | `/users/{id}` | Botón **Editar** en la tarjeta y luego **Guardar cambios** |
| Eliminar | `DELETE` | `/users/{id}` | Botón **Eliminar** en la tarjeta |

Además:
- Mensajes de éxito (verde) o error (rojo) después de cada operación.
- La interfaz se actualiza dinámicamente, sin recargar la página.
- Botón **Limpiar resultados** para reiniciar la pantalla.

## Estructura del proyecto
```
crud-usuarios/
├── index.html
├── README.md
├── css/
│   └── estilos.css
└── js/
    └── app.js
```

## Cómo ejecutarlo
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/TU_USUARIO/crud-usuarios.git
   ```
2. Abrir la carpeta del proyecto.
3. Abrir `index.html` en el navegador (o usar la extensión Live Server de VS Code).

No requiere instalar dependencias, pero sí conexión a internet para consumir la API.

## Verificación con las herramientas del navegador
1. Abrir las herramientas de desarrollo con **F12**.
2. En **Network**, filtrar por **Fetch/XHR** y revisar el método, la URL, el código de estado y el contenido enviado (*Payload*) de cada petición.
3. En **Console**, revisar los errores registrados. Para provocar uno, desconectar internet y pulsar **Cargar usuarios**.

Códigos de estado esperados: `200` para `GET`, `PUT` y `DELETE`, y `201` para `POST`.

## Notas importantes
JSONPlaceholder **simula** las operaciones de escritura, pero no guarda los cambios. Por eso:
- Al recargar la página vuelven los datos originales.
- El `POST` siempre responde con el id 11, así que la aplicación asigna un id único de forma local.
- Los usuarios creados localmente (id mayor a 10) se editan y eliminan solo en pantalla, porque la API devuelve error 500 para ids que no existen.

## Autor
Nombre del estudiante - Nombre del curso
