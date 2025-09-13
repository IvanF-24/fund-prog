function calculateTip(billAmount, tipPercentage) {
  // Validamos que ambos parámetros sean números positivos o cero
  if (typeof billAmount !== "number" || typeof tipPercentage !== "number") {
    throw new Error("Los parámetros deben ser de tipo Number");
  }
  if (billAmount < 0 || tipPercentage < 0) {
    throw new Error("Los parámetros deben ser positivos o cero");
  }

  // Fórmula: (monto * porcentaje) / 100
  return (billAmount * tipPercentage) / 100;
}

// Ejemplos de uso:
console.log(calculateTip(100, 10));      // Output: 10
console.log(calculateTip(1524.33, 25));  // Output: 381.0825


//ejemplos adicionales
// Ejemplo 3:
console.log(calculateTip(250, 15));  
// Output: 37.5

// Ejemplo 4:
console.log(calculateTip(80, 20));  
// Output: 16