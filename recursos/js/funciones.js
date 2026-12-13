// Arma el HTML de cada remera y lo muestra dentro del contenedor
function renderizarCatalogo(contenedor, productos) {
    let productosHTML = ''

    productos.forEach((producto) => { // <- producto es el elemento actual del arreglo
        productosHTML += `
        <article class="tarjeta-producto">
            <img class="tarjeta-producto__imagen" src="${producto.imagen}" alt="Remera ${producto.nombre}">
            <h3 class="tarjeta-producto__titulo">${producto.nombre}</h3>
            <p class="tarjeta-producto__detalle">${producto.descripcion}</p>
            <p class="tarjeta-producto__detalle">Tipo: ${producto.tipo}</p>
            <p class="tarjeta-producto__detalle">Talles: ${producto.talles.join(', ')}</p>
            <p class="tarjeta-producto__precio">$ ${producto.precio}</p>
            <label for="talle-${producto.id}">Elegí tu talle</label>
            <select class="tarjeta-producto__talle" id="talle-${producto.id}">
                ${producto.talles.map((talle) => `<option value="${talle}">${talle}</option>`).join('')}
            </select>
            <button class="boton boton--principal boton-agregar" type="button" data-id="${producto.id}">
                Agregar al carrito
            </button>
        </article>
        `
    })

    contenedor.innerHTML = productosHTML
}

// Arma la lista del carrito con el nombre, talle, cantidad y subtotal de cada ítem
function renderizarCarrito(contenedor, carrito, productos) {
    if (carrito.length === 0) {
        contenedor.innerHTML = '<li class="carrito__vacio">Todavía no agregaste remeras.</li>'
        return
    }

    let carritoHTML = ''

    carrito.forEach((item) => {
        const producto = productos.find((producto) => producto.id === item.id)
        if (producto) {
            carritoHTML += `
            <li class="carrito__item">
                <span>${producto.nombre} - Talle ${item.talle} - x${item.cantidad}</span>
                <span>$ ${producto.precio * item.cantidad}</span>
                <button class="boton boton--secundario boton-quitar" type="button"
                    data-id="${item.id}" data-talle="${item.talle}">
                    Quitar
                </button>
            </li>
            `
        }
    })

    contenedor.innerHTML = carritoHTML
}

// Devuelve solo las remeras que cumplen con los filtros elegidos
// Si un filtro está vacío ('') no se tiene en cuenta
function filtrarProductos(productos, filtros) {
    return productos.filter((producto) => {
        // Búsqueda por texto en el nombre (sin importar mayúsculas)
        if (filtros.texto !== '' && !producto.nombre.toLowerCase().includes(filtros.texto.toLowerCase())) {
            return false
        }
        if (filtros.liga !== '' && producto.liga !== filtros.liga) {
            return false
        }
        if (filtros.tipo !== '' && producto.tipo !== filtros.tipo) {
            return false
        }
        if (filtros.talle !== '' && !producto.talles.includes(filtros.talle)) {
            return false
        }
        if (filtros.precio !== '' && producto.precio > Number(filtros.precio)) {
            return false
        }
        return true
    })
}

export { renderizarCatalogo, filtrarProductos, renderizarCarrito }
