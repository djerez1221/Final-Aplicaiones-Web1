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
        </article>
        `
    })

    contenedor.innerHTML = productosHTML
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

export { renderizarCatalogo, filtrarProductos }
