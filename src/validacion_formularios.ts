interface CampoFormulario {
  nombre: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
}

function validarCampos(campos: CampoFormulario[]): string[] {
  const camposInvalidos: string[] = [];

  for (const campo of campos) {
    switch (campo.tipo) {
      case "texto":
        if (typeof campo.valor !== "string" || campo.valor.trim() === "") {
          camposInvalidos.push(campo.nombre);
        }
        break;

      case "numero":
        if (typeof campo.valor !== "number" || isNaN(campo.valor)) {
          camposInvalidos.push(campo.nombre);
        }
        break;

      case "email":
        if (
          typeof campo.valor !== "string" ||
          !/^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(campo.valor)
        ) {
          camposInvalidos.push(campo.nombre);
        }
        break;

      default:
        camposInvalidos.push(campo.nombre);
    }
  }

  return camposInvalidos;
}

const formulario: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Kevin" },
  { nombre: "edad", tipo: "numero", valor: 22 },
  { nombre: "correo", tipo: "email", valor: "kevingmail.com" }, 
  { nombre: "ciudad", tipo: "texto", valor: "" }, 
];

const resultadoValidacion = validarCampos(formulario);

console.log("Campos inválidos:", resultadoValidacion);
