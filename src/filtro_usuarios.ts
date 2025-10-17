type RolUsuario = "admin" | "editor" | "visitante";

interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: RolUsuario;
}

function filtrarUsuariosAvanzado(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(
    (u) => u.edad >= 18 && u.activo && u.rol !== "visitante"
  );
}

const usuarios: Usuario[] = [
  { nombre: "Kevin", edad: 25, activo: true, rol: "admin" },
  { nombre: "Luis", edad: 17, activo: true, rol: "editor" },
  { nombre: "Nicolas", edad: 30, activo: false, rol: "editor" },
  { nombre: "Erick", edad: 22, activo: true, rol: "visitante" },
  { nombre: "Mariana", edad: 19, activo: true, rol: "editor" },
];

const usuariosFiltrados = filtrarUsuariosAvanzado(usuarios);

console.log(" Usuarios filtrados:");
usuariosFiltrados.forEach((u) =>
  console.log(`- ${u.nombre} (${u.rol}, edad: ${u.edad})`)
);
