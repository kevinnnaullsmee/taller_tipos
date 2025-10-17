"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Libro = void 0;
const publicacion_1 = require("./publicacion");
class Libro extends publicacion_1.Publicacion {
    constructor(titulo, autor, anio, paginas, genero) {
        super(titulo, autor, anio, paginas);
        this.genero = genero;
    }
    mostrarInfo() {
        console.log(` Libro: "${this.titulo}" - ${this.autor} (${this.anio}) | Género: ${this.genero} | Disponible: ${this.disponible ? "Sí" : "No"}`);
    }
}
exports.Libro = Libro;
