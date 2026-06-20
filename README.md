# Actividad 2 - Cálculo de IVA, Subtotal y Total

## Estructura

- `src/calculos.ts`: funciones de cálculo (subtotal, IVA, total)
- `src/index.ts`: datos de prueba y uso de las funciones

## Funciones

### calcularSubtotal(montos: number[]): number
Recibe una lista de montos (precios de productos) y devuelve la suma de todos ellos.

### calcularIVA(subtotal: number, tasa: number): number
Recibe el subtotal y una tasa de impuesto (ejemplo 0.12 para 12%) y devuelve el monto de IVA correspondiente.

### calcularTotal(subtotal: number, iva: number): number
Recibe el subtotal y el IVA ya calculados y devuelve la suma de ambos, que es el total a pagar.

## Pruebas

Se probó con dos listas de montos distintas (`productos1` y `productos2`) simulando dos compras diferentes. En ambos casos el subtotal, IVA y total se calcularon correctamente según la tasa definida (12%).

## Ejecución

```
pnpm install
pnpm run build
pnpm run start
```
