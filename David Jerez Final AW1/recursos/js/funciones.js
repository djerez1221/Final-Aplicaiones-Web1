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

export { renderizarCatalogo }
