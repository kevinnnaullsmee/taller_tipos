type Unidad = "cm" | "m" | "km" | "in" | "ft";

function convertirUnidades(
  valor: number,
  desde: Unidad,
  hacia: Unidad
): number {
  if (valor < 0 || isNaN(valor)) {
    throw new Error(" El valor tiene que ser un número positivo.");
  }

  const factores: Record<Unidad, number> = {
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
  };

  if (!(desde in factores) || !(hacia in factores)) {
    throw new Error(" valor no valido.");
  }

  const valorEnMetros = valor * factores[desde];
  const valorConvertido = valorEnMetros / factores[hacia];

  return valorConvertido;
}

try {
  const resultado1 = convertirUnidades(100, "cm", "m");
  const resultado2 = convertirUnidades(5, "km", "ft");
  const resultado3 = convertirUnidades(10, "in", "cm");

  console.log(" Conversión realizada:");
  console.log(`100 cm = ${resultado1.toFixed(2)} m`);
  console.log(`5 km = ${resultado2.toFixed(2)} ft`);
  console.log(`10 in = ${resultado3.toFixed(2)} cm`);
} catch (error: any) {
  console.error(error.message);
}
