type Categoria = "tareas" | "quices" | "examen";

interface Calificacion {
  estudianteId: number;
  materia: string;
  categoria: Categoria;
  nota: number;
}

function calcularPromedioPorCategoria(
  calificaciones: Calificacion[],
  estudianteId: number
): Record<Categoria, number> {
  
    const acumulador: Record<Categoria, { suma: number; cantidad: number }> = {
    tareas: { suma: 0, cantidad: 0 },
    quices: { suma: 0, cantidad: 0 },
    examen: { suma: 0, cantidad: 0 },
  };

  for (const calificacion of calificaciones) {
    if (calificacion.estudianteId === estudianteId) {
      const categoria = calificacion.categoria;
      acumulador[categoria].suma += calificacion.nota;
      acumulador[categoria].cantidad++;
    }
  }

  const promedios: Record<Categoria, number> = {
    tareas:
      acumulador.tareas.cantidad > 0
        ? acumulador.tareas.suma / acumulador.tareas.cantidad
        : 0,
    quices:
      acumulador.quices.cantidad > 0
        ? acumulador.quices.suma / acumulador.quices.cantidad
        : 0,
    examen:
      acumulador.examen.cantidad > 0
        ? acumulador.examen.suma / acumulador.examen.cantidad
        : 0,
  };

  return promedios;
}

const listaCalificaciones: Calificacion[] = [
  { estudianteId: 1, materia: "Matematicas", categoria: "tareas", nota: 4.0 },
  { estudianteId: 1, materia: "Matematicas", categoria: "tareas", nota: 3.8 },
  { estudianteId: 1, materia: "Matematicas", categoria: "quices", nota: 4.5 },
  { estudianteId: 1, materia: "Matematicas", categoria: "examen", nota: 4.2 },
  { estudianteId: 2, materia: "Ingles", categoria: "tareas", nota: 3.2 },
  { estudianteId: 2, materia: "Ingles", categoria: "examen", nota: 2.9 },
];

const promedioEst1 = calcularPromedioPorCategoria(listaCalificaciones, 1);

console.log("Promedios del estudiante 1:");
console.log(promedioEst1);
