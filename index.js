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

