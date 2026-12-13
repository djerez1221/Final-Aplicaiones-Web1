// Validaciones del formulario de pedido
// Cada función recibe el valor del campo y devuelve el mensaje de error
// Si el valor está bien devuelve una cadena vacía ''

export function validarNombre(valor) {
    const nombre = valor.trim()
    if (nombre === '') {
        return 'Ingresá tu nombre y apellido.'
    }
    if (nombre.length < 3) {
        return 'El nombre debe tener al menos 3 letras.'
    }
    return ''
}

export function validarTelefono(valor) {
    const telefono = valor.trim()
    if (telefono === '') {
        return 'Ingresá tu teléfono.'
    }

    // Revisamos que cada caracter sea un número
    let soloNumeros = true
    telefono.split('').forEach((caracter) => {
        if (!'0123456789'.includes(caracter)) {
            soloNumeros = false
        }
    })

    if (!soloNumeros) {
        return 'El teléfono solo puede tener números, sin espacios ni guiones.'
    }
    if (telefono.length < 8 || telefono.length > 13) {
        return 'El teléfono debe tener entre 8 y 13 números.'
    }
    return ''
}

export function validarEntrega(valor) {
    if (valor === '') {
        return 'Elegí si retirás en el local o querés envío.'
    }
    return ''
}

// La dirección solo es obligatoria si eligió envío a domicilio
export function validarDireccion(valor, entrega) {
    if (entrega === 'envio' && valor.trim().length < 5) {
        return 'Ingresá la dirección de envío.'
    }
    return ''
}
