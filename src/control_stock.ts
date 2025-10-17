type CategoriaProducto = "alimentos" | "tecnologia" | "papeleria";

interface Producto {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: CategoriaProducto;
}

function tieneBajoStock(producto: Producto): boolean {
  switch (producto.categoria) {
    case "alimentos":
      return producto.cantidad < 20;
    case "tecnologia":
      return producto.cantidad < 5;
    case "papeleria":
      return producto.cantidad < 50;
    default:
      return false;
  }
}

const productos: Producto[] = [
  { id: 1, nombre: "Bananos", cantidad: 15, categoria: "alimentos" },
  { id: 2, nombre: "Computadores", cantidad: 3, categoria: "tecnologia" },
  { id: 3, nombre: "Cuadernos", cantidad: 80, categoria: "papeleria" },
  { id: 4, nombre: "Mazanas", cantidad: 25, categoria: "alimentos" },
];

for (const prod of productos) {
  const bajoStock = tieneBajoStock(prod);
  console.log(
    `${prod.nombre} (${prod.categoria}): ${
      bajoStock ? " Bajo stock!!" : " Stock suficiente"
    }`
  );
}
