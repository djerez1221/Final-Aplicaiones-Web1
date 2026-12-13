// Envío del pedido por WhatsApp
import { NUMERO_WHATSAPP } from './config.js'
import { calcularTotal } from './carrito.js'

// Arma el texto del pedido con las remeras, el total y los datos del cliente
export function armarMensajePedido(carrito, productos, datos) {
    let mensaje = 'Hola Casaca 10! Quiero hacer este pedido:\n\n'

    carrito.forEach((item) => {
        const producto = productos.find((producto) => producto.id === item.id)
        if (producto) {
            mensaje += '- ' + producto.nombre + ' | Talle ' + item.talle + ' | x' + item.cantidad
            mensaje += ' | $ ' + producto.precio * item.cantidad + '\n'
        }
    })

    mensaje += '\nTotal: $ ' + calcularTotal(carrito, productos) + '\n\n'
    mensaje += 'Nombre: ' + datos.nombre + '\n'
    mensaje += 'Teléfono: ' + datos.telefono + '\n'

    if (datos.entrega === 'envio') {
        mensaje += 'Entrega: envío a domicilio\n'
        mensaje += 'Dirección: ' + datos.direccion
    } else {
        mensaje += 'Entrega: retiro en el local'
    }

    return mensaje
}

// Nombres de los motivos del formulario de contacto (los mismos del <select>)
const MOTIVOS = {
    talles: 'Consulta de talles',
    stock: 'Consulta de stock',
    pedido: 'Estado de mi pedido',
    otro: 'Otro'
}

// Arma el texto de una consulta del formulario de contacto
export function armarMensajeConsulta(datos) {
    let mensaje = 'Hola Casaca 10! Tengo una consulta:\n\n'
    mensaje += 'Nombre: ' + datos.nombre + '\n'
    mensaje += 'Email: ' + datos.email + '\n'
    mensaje += 'Motivo: ' + MOTIVOS[datos.motivo] + '\n\n'
    mensaje += datos.mensaje
    return mensaje
}

// Abre WhatsApp en otra pestaña con el mensaje ya escrito
export function enviarPorWhatsapp(texto) {
    // encodeURIComponent convierte espacios, acentos y saltos de línea para la URL
    const url = 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(texto)
    window.open(url, '_blank')
}
