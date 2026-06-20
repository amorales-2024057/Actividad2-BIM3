"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularSubtotal = calcularSubtotal;
exports.calcularIVA = calcularIVA;
exports.calcularTotal = calcularTotal;
function calcularSubtotal(montos) {
    let suma = 0;
    for (let i = 0; i < montos.length; i++) {
        suma += montos[i];
    }
    return suma;
}
function calcularIVA(subtotal, tasa) {
    return subtotal * tasa;
}
function calcularTotal(subtotal, iva) {
    return subtotal + iva;
}
