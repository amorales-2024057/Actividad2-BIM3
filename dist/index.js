"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const calculos_1 = require("./calculos");
const TASA_IVA = 0.12;
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const entradas = rl[Symbol.asyncIterator]();
async function preguntar(texto) {
    process.stdout.write(texto);
    const linea = await entradas.next();
    return linea.value ?? "";
}
async function pedirMontos() {
    const cantidadTexto = await preguntar("¿Cuántos productos desea ingresar? ");
    const cantidad = parseInt(cantidadTexto);
    const montos = [];
    for (let i = 0; i < cantidad; i++) {
        const montoTexto = await preguntar(`Ingrese el precio del producto ${i + 1}: `);
        montos.push(parseFloat(montoTexto));
    }
    return montos;
}
async function main() {
    const montos = await pedirMontos();
    const subtotal = (0, calculos_1.calcularSubtotal)(montos);
    const iva = (0, calculos_1.calcularIVA)(subtotal, TASA_IVA);
    const total = (0, calculos_1.calcularTotal)(subtotal, iva);
    console.log("------------------------------");
    console.log("Montos:", montos);
    console.log("Subtotal:", subtotal.toFixed(2));
    console.log("IVA:", iva.toFixed(2));
    console.log("Total:", total.toFixed(2));
    console.log("------------------------------");
    rl.close();
}
main();
