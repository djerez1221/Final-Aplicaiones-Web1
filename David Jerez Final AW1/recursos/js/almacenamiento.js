// Funciones para guardar y leer datos en el localStorage
// localStorage solo guarda texto, por eso usamos JSON.stringify y JSON.parse

// Lee un dato guardado. Si no existe o está roto devuelve null
export function leer(clave) {
    try {
        const texto = localStorage.getItem(clave)
        if (texto === null) {
            return null
        }
        return JSON.parse(texto) // <- de texto a objeto / arreglo
    } catch (error) {
        console.error('No se pudo leer ' + clave + ' del localStorage:', error)
        return null
    }
}

// Guarda un dato (objeto, arreglo, número...) convertido a texto
export function guardar(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor)) // <- de objeto a texto
    } catch (error) {
        console.error('No se pudo guardar ' + clave + ' en el localStorage:', error)
    }
}
