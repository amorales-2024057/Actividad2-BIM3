import * as readline from "readline";
import { calcularSubtotal, calcularIVA, calcularTotal } from "./calculos";

const TASA_IVA = 0.12;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const entradas = rl[Symbol.asyncIterator]();

async function preguntar(texto: string): Promise<string> {
  process.stdout.write(texto);
  const linea = await entradas.next();
  return linea.value ?? "";
}

async function pedirMontos(): Promise<number[]> {
  const cantidadTexto = await preguntar("¿Cuántos productos desea ingresar? ");
  const cantidad = parseInt(cantidadTexto);
  const montos: number[] = [];

  for (let i = 0; i < cantidad; i++) {
    const montoTexto = await preguntar(`Ingrese el precio del producto ${i + 1}: `);
    montos.push(parseFloat(montoTexto));
  }

  return montos;
}

async function main() {
  const montos = await pedirMontos();

  const subtotal = calcularSubtotal(montos);
  const iva = calcularIVA(subtotal, TASA_IVA);
  const total = calcularTotal(subtotal, iva);

  console.log("------------------------------");
  console.log("Montos:", montos);
  console.log("Subtotal:", subtotal.toFixed(2));
  console.log("IVA:", iva.toFixed(2));
  console.log("Total:", total.toFixed(2));
  console.log("------------------------------");

  rl.close();
}

main();
