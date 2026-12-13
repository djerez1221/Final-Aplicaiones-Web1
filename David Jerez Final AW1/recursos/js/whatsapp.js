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

// Abre WhatsApp en otra pestaña con el mensaje ya escrito
export function enviarPorWhatsapp(texto) {
    // encodeURIComponent convierte espacios, acentos y saltos de línea para la URL
    const url = 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(texto)
    window.open(url, '_blank')
}
