"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
class Biblioteca {
    constructor() {
        this.publicaciones = [];
        this.lectores = [];
    }
    agregarPublicacion(publicacion) {
        this.publicaciones.push(publicacion);
    }
    agregarLector(lector) {
        this.lectores.push(lector);
    }
    buscarPorTitulo(titulo) {
        return this.publicaciones.find((pub) => pub.titulo.toLowerCase() === titulo.toLowerCase());
    }
    devolverPublicacion(titulo, lector) {
        try {
            const publicacion = this.buscarPorTitulo(titulo);
            if (!publicacion) {
                throw new Error(`No se encontró la publicación "${titulo}".`);
            }
            if (publicacion.disponible) {
                throw new Error(`La publicación "${titulo}" no está prestada.`);
            }
            publicacion.disponible = true;
            lector.historial = lector.historial.filter((t) => t !== titulo);
            console.log(` ${lector.nombre} ha devuelto "${titulo}".`);
        }
        catch (error) {
            console.log(`  Error: ${error.message}`);
        }
    }
    mostrarEstado() {
        console.log("\n Publicaciones en la biblioteca:\n");
        this.publicaciones.forEach((p) => {
            const tipo = p.constructor.name === "Revista" ? " Revista" : " Libro";
            const extra = p.constructor.name === "Revista"
                ? `Edición ${p.paginas}`
                : `Páginas ${p.paginas}`;
            console.log(`${tipo}: "${p.titulo}" - ${p.autor} (${p.anio}) | ${extra} | Disponible: ${p.disponible ? "Sí" : "No"}`);
        });
        console.log("\n Lectores registrados:\n");
        this.lectores.forEach((l) => {
            l.mostrarHistorial();
        });
    }
}
exports.Biblioteca = Biblioteca;
