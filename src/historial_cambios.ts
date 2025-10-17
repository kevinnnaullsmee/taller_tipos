type TipoCambio = "nombre" | "correo" | "contraseña";

interface CambioUsuario {
  tipo: TipoCambio;
  fecha: Date;
}

function contarCambios(cambios: CambioUsuario[]): Record<TipoCambio, number> {
  const resumen: Record<TipoCambio, number> = {
    nombre: 0,
    correo: 0,
    contraseña: 0,
  };

  for (const cambio of cambios) {
    resumen[cambio.tipo]++;
  }

  return resumen;
}

const historialCambios: CambioUsuario[] = [
  { tipo: "nombre", fecha: new Date("2024-05-01") },
  { tipo: "correo", fecha: new Date("2024-05-02") },
  { tipo: "contraseña", fecha: new Date("2024-05-03") },
  { tipo: "correo", fecha: new Date("2024-06-10") },
  { tipo: "contraseña", fecha: new Date("2024-06-15") },
  { tipo: "contraseña", fecha: new Date("2024-07-01") },
];

const resumenCambios = contarCambios(historialCambios);

console.log("Estos son los cambios del usuario:");
console.log(resumenCambios);
