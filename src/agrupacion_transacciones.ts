type Transaccion = {
  monto: number;
  tipo: "ingreso" | "egreso";
  categoria: string;
};

function agruparPorTipo(transacciones: Transaccion[]): { ingreso: number; egreso: number } {
  return transacciones.reduce(
    (acumulador, transaccion) => {
      if (transaccion.tipo === "ingreso") {
        acumulador.ingreso += transaccion.monto;
      } else {
        acumulador.egreso += transaccion.monto;
      }
      return acumulador;
    },
    { ingreso: 0, egreso: 0 } 
  );
}
const transacciones: Transaccion[] = [
  { monto: 1200000, tipo: "ingreso", categoria: "sueldo" },
  { monto: 450000, tipo: "ingreso", categoria: "trabajos extras" },
  { monto: 320000, tipo: "egreso", categoria: "arriendp" },
  { monto: 150000, tipo: "egreso", categoria: "comida" },
];

const resultado = agruparPorTipo(transacciones);
console.log(resultado); 
