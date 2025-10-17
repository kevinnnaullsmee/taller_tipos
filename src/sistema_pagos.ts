type MetodoPago = "tarjeta" | "efectivo" | "transferencia";

interface PagoTarjeta {
  metodo: "tarjeta";
  numeroTarjeta: string;
  cvv: string;
}

interface PagoTransferencia {
  metodo: "transferencia";
  banco: string;
  numeroCuenta: string;
}

interface PagoEfectivo {
  metodo: "efectivo";
}

type Pago = PagoTarjeta | PagoTransferencia | PagoEfectivo;

function validarPago(pago: Pago): string {
  switch (pago.metodo) {
    case "tarjeta":
      if (!pago.numeroTarjeta || !pago.cvv) {
        return " Faltan datos de la tarjeta el numero o CVV";
      }
      return ` Pago con tarjeta aceptado (terminación ${pago.numeroTarjeta.slice(-4)})`;

    case "transferencia":
      if (!pago.banco || !pago.numeroCuenta) {
        return " Faltan datos de la transferencia el banco o número de cuenta";
      }
      return ` Transferencia desde ${pago.banco} con cuenta ${pago.numeroCuenta}`;

    case "efectivo":
      return " Pago con efectivo registrado correctamente";

    default:
      return " Metodo de pago no reconocido";
  }
}

const pago1: PagoTarjeta = {
  metodo: "tarjeta",
  numeroTarjeta: "1234567890123456",
  cvv: "123",
};
const pago2: PagoTransferencia = {
  metodo: "transferencia",
  banco: "Bancolombia",
  numeroCuenta: "",
};
const pago3: PagoEfectivo = {
  metodo: "efectivo",
};

console.log(validarPago(pago1));
console.log(validarPago(pago2));
console.log(validarPago(pago3));
