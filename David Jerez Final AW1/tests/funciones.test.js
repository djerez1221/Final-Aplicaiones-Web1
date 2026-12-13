// Pruebas unitarias con el corredor nativo de Node (node --test)
import { test } from 'node:test'
import assert from 'node:assert'
import { calcularTotal } from '../recursos/js/carrito.js'
import { validarTelefono } from '../recursos/js/validacion.js'

// Productos de prueba
const productos = [
    { id: 1, precio: 85000 },
    { id: 2, precio: 90000 }
]

test('calcularTotal suma precio por cantidad', () => {
    const carrito = [{ id: 1, talle: 'L', cantidad: 2 },
                     { id: 2, talle: 'M', cantidad: 1 }]
    const total = calcularTotal(carrito, productos)
    assert.strictEqual(total, 260000)
})

test('calcularTotal de un carrito vacío es 0', () => {
    assert.strictEqual(calcularTotal([], productos), 0)
})

test('validarTelefono acepta solo números', () => {
    assert.strictEqual(validarTelefono('3511234567'), '')
})

test('validarTelefono rechaza guiones', () => {
    assert.notStrictEqual(validarTelefono('351-123'), '')
})
