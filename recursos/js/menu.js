// Menú desplegable para celular

// Referenciamos el botón y el menú
const botonMenu = document.querySelector('.encabezado__boton-menu')
const navegacion = document.getElementById('menu-principal')

// Al hacer clic se abre o se cierra el menú
botonMenu.addEventListener('click', () => {
    navegacion.classList.toggle('navegacion--abierta')

    // Avisamos si el menú quedó abierto o cerrado (accesibilidad)
    const abierto = navegacion.classList.contains('navegacion--abierta')
    botonMenu.setAttribute('aria-expanded', abierto)
})
