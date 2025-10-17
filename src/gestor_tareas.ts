class Tarea {
  public id: number;
  public descripcion: string;
  public completada: boolean;
  public estado: "pendiente" | "en_progreso" | "finalizada";

  constructor(id: number, descripcion: string, completada: boolean, estado: "pendiente" | "en_progreso" | "finalizada") {
    this.id = id;
    this.descripcion = descripcion;
    this.completada = completada;
    this.estado = estado;
  }
}

interface Gestor {
  filtrarActivas(tareas: Tarea[]): Tarea[];
}

class GestorTareas implements Gestor {
  filtrarActivas(tareas: Tarea[]): Tarea[] {
    return tareas.filter(
      (tarea) => tarea.estado === "pendiente" || tarea.estado === "en_progreso"
    );
  }
}

const tareas: Tarea[] = [
  new Tarea(1, "Hacer mercadito", false, "pendiente"),
  new Tarea(2, "Estudiar TypeScript", false, "en_progreso"),
  new Tarea(3, "Sacar la basura", true, "finalizada"),
  new Tarea(4, "Lavar la ropa :c", false, "pendiente"),
];

const gestor = new GestorTareas();
const tareasActivas = gestor.filtrarActivas(tareas);

console.log("Tareas pendientes:");
console.log(tareasActivas);
