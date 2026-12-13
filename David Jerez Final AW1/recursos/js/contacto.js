// Archivo principal de contacto.html
import { validarNombre, validarEmail, validarMotivo, validarMensaje } from './validacion.js'
import { armarMensajeConsulta, enviarPorWhatsapp } from './whatsapp.js'

// Referenciamos los elementos del HTML
const formContacto = document.getElementById('form-contacto')
const dialogoContacto = document.getElementById('dialogo-contacto')
const textoDialogo = document.getElementById('texto-dialogo-contacto')

// Escribe el mensaje de error debajo del campo (o lo borra si viene vacío)
function mostrarError(idCampo, idError, mensaje) {
    document.getElementById(idError).textContent = mensaje
    document.getElementById(idCampo).setAttribute('aria-invalid', mensaje !== '')
}

// Envío del formulario de contacto
formContacto.addEventListener('submit', (evento) => {
    evento.preventDefault() // <- evita que el formulario recargue la página

    // Tomamos los datos del formulario con FormData
    const formulario = new FormData(formContacto)
    const datos = {
        nombre: formulario.get('nombre').trim(),
        email: formulario.get('email').trim(),
        motivo: formulario.get('motivo'),
        mensaje: formulario.get('mensaje').trim()
    }

    // Validamos cada campo y mostramos los errores
    const errorNombre = validarNombre(datos.nombre)
    const errorEmail = validarEmail(datos.email)
    const errorMotivo = validarMotivo(datos.motivo)
    const errorMensaje = validarMensaje(datos.mensaje)

    mostrarError('contacto-nombre', 'error-contacto-nombre', errorNombre)
    mostrarError('contacto-email', 'error-contacto-email', errorEmail)
    mostrarError('contacto-motivo', 'error-contacto-motivo', errorMotivo)
    mostrarError('contacto-mensaje', 'error-contacto-mensaje', errorMensaje)

    // Si hay algún error no enviamos
    if (errorNombre !== '' || errorEmail !== '' || errorMotivo !== '' || errorMensaje !== '') {
        return
    }

    // Todo bien: abrimos WhatsApp con la consulta
    enviarPorWhatsapp(armarMensajeConsulta(datos))

    // Mostramos la confirmación y limpiamos el formulario
    textoDialogo.textContent = 'Gracias, ' + datos.nombre + '. Te respondemos por WhatsApp a la brevedad.'
    dialogoContacto.showModal()
    formContacto.reset()
})

// Botón "Limpiar": además de borrar los campos, borramos los errores
formContacto.addEventListener('reset', () => {
    mostrarError('contacto-nombre', 'error-contacto-nombre', '')
    mostrarError('contacto-email', 'error-contacto-email', '')
    mostrarError('contacto-motivo', 'error-contacto-motivo', '')
    mostrarError('contacto-mensaje', 'error-contacto-mensaje', '')
})
