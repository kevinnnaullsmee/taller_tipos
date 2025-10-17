"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Revista = void 0;
const publicacion_1 = require("./publicacion");
class Revista extends publicacion_1.Publicacion {
    constructor(titulo, autor, anio, paginas, mes) {
        super(titulo, autor, anio, paginas);
        this.mes = mes;
    }
    mostrarInfo() {
        console.log(`Revista: "${this.titulo}" - ${this.autor} (${this.anio}) | Edición ${this.paginas} - Mes: ${this.mes} | Disponible: ${this.disponible ? "Sí" : "No"}`);
    }
}
exports.Revista = Revista;
