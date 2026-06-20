export function calcularSubtotal(montos: number[]): number {
  let suma = 0;
  for (let i = 0; i < montos.length; i++) {
    suma += montos[i];
  }
  return suma;
}

export function calcularIVA(subtotal: number, tasa: number): number {
  return subtotal * tasa;
}

export function calcularTotal(subtotal: number, iva: number): number {
  return subtotal + iva;
}
