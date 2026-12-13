// Muestra en el menú cuántas remeras hay en el carrito
// Se usa en las páginas que no tienen el carrito (index.html y contacto.html)
import { obtenerCarrito, contarUnidades } from './carrito.js'

const contadorCarrito = document.getElementById('contador-carrito')
contadorCarrito.textContent = contarUnidades(obtenerCarrito())
