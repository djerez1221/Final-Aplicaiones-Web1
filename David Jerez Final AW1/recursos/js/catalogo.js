// Archivo principal de catalogo.html
import { URL_PRODUCTOS } from './config.js'
import { obtenerDatos } from './productos.js'
import { renderizarCatalogo, filtrarProductos } from './funciones.js'

// Referenciamos los elementos del HTML
const contenedorProductos = document.getElementById('contenedor-productos')
const resultados = document.getElementById('resultados')
const formFiltros = document.getElementById('form-filtros')

// Muestra la lista de remeras, o un aviso si no quedó ninguna
function mostrarProductos(lista) {
    resultados.textContent = lista.length + ' remeras encontradas'

    if (lista.length === 0) {
        contenedorProductos.innerHTML = '<p class="mensaje">No hay remeras con esos filtros.</p>'
    } else {
        renderizarCatalogo(contenedorProductos, lista)
    }
}

// Pedimos las remeras al JSON
const productos = await obtenerDatos(URL_PRODUCTOS)

if (productos === null) {
    // Si falló la carga mostramos un mensaje
    contenedorProductos.innerHTML = '<p class="mensaje">No pudimos cargar las remeras. Probá recargar la página.</p>'
} else {
    // Si salió bien mostramos el catálogo
    mostrarProductos(productos)

    // Evento del botón Filtrar
    formFiltros.addEventListener('submit', (evento) => {
        evento.preventDefault() // <- evita que el formulario recargue la página

        // Leemos lo que eligió el usuario
        const filtros = {
            texto: document.getElementById('filtro-texto').value.trim(),
            liga: document.getElementById('filtro-liga').value,
            tipo: document.getElementById('filtro-tipo').value,
            talle: document.getElementById('filtro-talle').value,
            precio: document.getElementById('filtro-precio').value
        }

        mostrarProductos(filtrarProductos(productos, filtros))
    })

    // Evento del botón Limpiar: volvemos a mostrar todas las remeras
    formFiltros.addEventListener('reset', () => {
        mostrarProductos(productos)
    })
}
