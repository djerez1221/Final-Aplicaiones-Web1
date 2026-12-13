// Archivo principal de catalogo.html
import { URL_PRODUCTOS } from './config.js'
import { obtenerDatos } from './productos.js'
import { renderizarCatalogo, filtrarProductos, renderizarCarrito } from './funciones.js'
import { obtenerCarrito, agregarAlCarrito, quitarDelCarrito, vaciarCarrito, contarUnidades, calcularTotal } from './carrito.js'
import { validarNombre, validarTelefono, validarEntrega, validarDireccion } from './validacion.js'
import { armarMensajePedido, enviarPorWhatsapp } from './whatsapp.js'

// Referenciamos los elementos del HTML
const contenedorProductos = document.getElementById('contenedor-productos')
const resultados = document.getElementById('resultados')
const formFiltros = document.getElementById('form-filtros')
const listaCarrito = document.getElementById('lista-carrito')
const totalCarrito = document.getElementById('total-carrito')
const contadorCarrito = document.getElementById('contador-carrito')
const botonVaciar = document.getElementById('boton-vaciar')
const botonFinalizar = document.getElementById('boton-finalizar')
const dialogoCheckout = document.getElementById('dialogo-checkout')
const formCheckout = document.getElementById('form-checkout')
const botonCancelar = document.getElementById('boton-cancelar')
const dialogoConfirmacion = document.getElementById('dialogo-confirmacion')
const textoConfirmacion = document.getElementById('texto-confirmacion')

// Muestra la lista de remeras, o un aviso si no quedó ninguna
function mostrarProductos(lista) {
    // Usamos singular o plural según la cantidad
    if (lista.length === 1) {
        resultados.textContent = '1 remera encontrada'
    } else {
        resultados.textContent = lista.length + ' remeras encontradas'
    }

    if (lista.length === 0) {
        contenedorProductos.innerHTML = '<p class="mensaje">No hay remeras con esos filtros.</p>'
    } else {
        renderizarCatalogo(contenedorProductos, lista)
    }
}

// Vuelve a dibujar el carrito: la lista, el total y el número del menú
function actualizarCarrito() {
    const carrito = obtenerCarrito()
    renderizarCarrito(listaCarrito, carrito, productos)
    totalCarrito.textContent = calcularTotal(carrito, productos)
    contadorCarrito.textContent = contarUnidades(carrito)

    // Si el carrito está vacío no se puede finalizar la compra
    botonFinalizar.disabled = carrito.length === 0
}

// Escribe el mensaje de error debajo del campo (o lo borra si viene vacío)
function mostrarError(idCampo, idError, mensaje) {
    document.getElementById(idError).textContent = mensaje
    document.getElementById(idCampo).setAttribute('aria-invalid', mensaje !== '')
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

    // Mostramos el carrito guardado en el localStorage
    actualizarCarrito()

    // Botones "Agregar al carrito": escuchamos el clic en el contenedor
    // y con evento.target vemos qué botón se tocó
    contenedorProductos.addEventListener('click', (evento) => {
        if (evento.target.classList.contains('boton-agregar')) {
            const id = parseInt(evento.target.dataset.id)
            const talle = document.getElementById('talle-' + id).value
            agregarAlCarrito(id, talle)
            actualizarCarrito()
        }
    })

    // Botones "Quitar" de cada ítem del carrito
    listaCarrito.addEventListener('click', (evento) => {
        if (evento.target.classList.contains('boton-quitar')) {
            const id = parseInt(evento.target.dataset.id)
            const talle = evento.target.dataset.talle
            quitarDelCarrito(id, talle)
            actualizarCarrito()
        }
    })

    // Botón "Vaciar carrito"
    botonVaciar.addEventListener('click', () => {
        vaciarCarrito()
        actualizarCarrito()
    })

    // Botón "Finalizar compra": abrimos la ventana con el formulario
    botonFinalizar.addEventListener('click', () => {
        dialogoCheckout.showModal()
    })

    // Botón "Cancelar" de la ventana
    botonCancelar.addEventListener('click', () => {
        dialogoCheckout.close()
    })

    // Envío del formulario del pedido
    formCheckout.addEventListener('submit', (evento) => {
        evento.preventDefault()

        // Tomamos los datos del formulario con FormData
        const formulario = new FormData(formCheckout)
        const datos = {
            nombre: formulario.get('nombre').trim(),
            telefono: formulario.get('telefono').trim(),
            entrega: formulario.get('entrega'),
            direccion: formulario.get('direccion').trim()
        }

        // Validamos cada campo y mostramos los errores
        const errorNombre = validarNombre(datos.nombre)
        const errorTelefono = validarTelefono(datos.telefono)
        const errorEntrega = validarEntrega(datos.entrega)
        const errorDireccion = validarDireccion(datos.direccion, datos.entrega)

        mostrarError('checkout-nombre', 'error-nombre', errorNombre)
        mostrarError('checkout-telefono', 'error-telefono', errorTelefono)
        mostrarError('checkout-entrega', 'error-entrega', errorEntrega)
        mostrarError('checkout-direccion', 'error-direccion', errorDireccion)

        // Si hay algún error no enviamos
        if (errorNombre !== '' || errorTelefono !== '' || errorEntrega !== '' || errorDireccion !== '') {
            return
        }

        // Todo bien: armamos el mensaje y abrimos WhatsApp
        const carrito = obtenerCarrito()
        const total = calcularTotal(carrito, productos)
        enviarPorWhatsapp(armarMensajePedido(carrito, productos, datos))

        // Cerramos el formulario y mostramos la confirmación
        dialogoCheckout.close()
        formCheckout.reset()
        textoConfirmacion.textContent = 'Gracias ' + datos.nombre + '. Te enviamos el pedido por WhatsApp por un total de $ ' + total + '.'
        dialogoConfirmacion.showModal()

        // El pedido ya se envió: vaciamos el carrito
        vaciarCarrito()
        actualizarCarrito()
    })
}
