"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Publicacion = void 0;
class Publicacion {
    constructor(titulo, autor, anio, paginas) {
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;
        this.paginas = paginas;
        this.disponible = true;
    }
    prestar() {
        if (this.disponible) {
            this.disponible = false;
            return true;
        }
        return false;
    }
}
exports.Publicacion = Publicacion;
