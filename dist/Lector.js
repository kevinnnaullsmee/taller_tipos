"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lector = void 0;
class Lector {
    constructor(nombre, id) {
        this.nombre = nombre;
        this.id = id;
        this.historial = [];
        this.intentosFallidos = [];
    }
    prestarPublicacion(publicacion) {
        if (publicacion.prestar()) {
            console.log(`${this.nombre} ha prestado: ${publicacion.titulo}`);
            this.historial.push(publicacion.titulo);
        }
        else {
            console.log(`${this.nombre} intentó prestar "${publicacion.titulo}", pero no está disponible.`);
            this.intentosFallidos.push(publicacion.titulo);
        }
    }
    mostrarHistorial() {
        console.log(`\n Lector: ${this.nombre}`);
        if (this.historial.length > 0) {
            console.log(`- Prestó: ${this.historial.join(", ")}`);
        }
        else {
            console.log(`- Prestó: (ninguna)`);
        }
        if (this.intentosFallidos.length > 0) {
            console.log(`- Intentó prestar "${this.intentosFallidos.join(", ")}", pero no está disponible.`);
        }
    }
}
exports.Lector = Lector;
