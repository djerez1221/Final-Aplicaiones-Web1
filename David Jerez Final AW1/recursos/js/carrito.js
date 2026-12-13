// Lógica del carrito de compras
// Cada ítem del carrito es un objeto: { id, talle, cantidad }
import { leer, guardar } from './almacenamiento.js'
import { CLAVE_CARRITO } from './config.js'

// Devuelve el carrito guardado, o un arreglo vacío si todavía no hay nada
export function obtenerCarrito() {
    const carrito = leer(CLAVE_CARRITO)
    if (carrito === null) {
        return []
    }
    return carrito
}

// Agrega una remera en un talle. Si ya estaba, le suma 1 a la cantidad
export function agregarAlCarrito(id, talle) {
    const carrito = obtenerCarrito()
    const item = carrito.find((item) => item.id === id && item.talle === talle)

    if (item) {
        item.cantidad = item.cantidad + 1
    } else {
        carrito.push({ id: id, talle: talle, cantidad: 1 })
    }

    guardar(CLAVE_CARRITO, carrito)
}

// Saca del carrito la remera con ese id y ese talle
export function quitarDelCarrito(id, talle) {
    const carrito = obtenerCarrito()
    const nuevoCarrito = carrito.filter((item) => !(item.id === id && item.talle === talle))
    guardar(CLAVE_CARRITO, nuevoCarrito)
}

// Deja el carrito vacío
export function vaciarCarrito() {
    guardar(CLAVE_CARRITO, [])
}

// Suma las cantidades de todos los ítems (para el "Carrito (N)" del menú)
export function contarUnidades(carrito) {
    let unidades = 0
    carrito.forEach((item) => {
        unidades = unidades + item.cantidad
    })
    return unidades
}

// Busca el precio de cada ítem en los productos y suma el total
export function calcularTotal(carrito, productos) {
    let total = 0
    carrito.forEach((item) => {
        const producto = productos.find((producto) => producto.id === item.id)
        if (producto) {
            total = total + producto.precio * item.cantidad
        }
    })
    return total
}
