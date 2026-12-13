// Archivo principal de catalogo.html
import { URL_PRODUCTOS } from './config.js'
import { obtenerDatos } from './productos.js'
import { renderizarCatalogo } from './funciones.js'

// Referenciamos los elementos del HTML
const contenedorProductos = document.getElementById('contenedor-productos')
const resultados = document.getElementById('resultados')

// Pedimos las remeras al JSON
const productos = await obtenerDatos(URL_PRODUCTOS)

if (productos === null) {
    // Si falló la carga mostramos un mensaje
    contenedorProductos.innerHTML = '<p class="mensaje">No pudimos cargar las remeras. Probá recargar la página.</p>'
} else {
    // Si salió bien mostramos el catálogo
    resultados.textContent = productos.length + ' remeras encontradas'
    renderizarCatalogo(contenedorProductos, productos)
}
