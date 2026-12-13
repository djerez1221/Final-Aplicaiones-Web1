// Pide los datos al JSON con fetch (async / await)
// Si algo falla devuelve null, así la página puede mostrar un mensaje de error
export async function obtenerDatos(url) {
    try {
        const respuesta = await fetch(url) // <- pedimos el recurso via HTTP

        // Si el servidor no responde bien (por ejemplo 404), lanzamos un error
        if (!respuesta.ok) {
            throw new Error('No se pudo cargar ' + url + ' (estado ' + respuesta.status + ')')
        }

        const datos = await respuesta.json() // <- lo transforma en un objeto de JavaScript
        return datos // <- arreglo de productos
    } catch (error) {
        console.error('Error al obtener los datos:', error)
        return null
    }
}
