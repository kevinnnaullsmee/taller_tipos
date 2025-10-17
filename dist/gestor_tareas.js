"use strict";
class Tarea {
    constructor(id, descripcion, completada, estado) {
        this.id = id;
        this.descripcion = descripcion;
        this.completada = completada;
        this.estado = estado;
    }
}
class GestorTareas {
    filtrarActivas(tareas) {
        return tareas.filter((tarea) => tarea.estado === "pendiente" || tarea.estado === "en_progreso");
    }
}
const tareas = [
    new Tarea(1, "Hacer mercado", false, "pendiente"),
    new Tarea(2, "Estudiar TypeScript", false, "en_progreso"),
    new Tarea(3, "Sacar la basura", true, "finalizada"),
    new Tarea(4, "Lavar la ropa", false, "pendiente"),
];
const gestor = new GestorTareas();
const tareasActivas = gestor.filtrarActivas(tareas);
console.log("Tareas activas:");
console.log(tareasActivas);
