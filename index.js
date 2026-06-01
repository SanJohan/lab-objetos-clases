const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");
const { calcularTotalCarrito } = require("./utilidades");

const cliente = new Usuario(
    "Juan pablo",
    "juan@email.com"
);

const admin = new Usuario(
    "Anita",
    "ana@email.com",
    "administrador"
);

const vip = new UsuarioVIP(
    "Carlos Rodríguez",
    "carlos@email.com",
    "Gold"
);

console.log(cliente.desactivar());

const laptop = new Producto(
    "Laptop Lenovo",
    3000000,
    "Tecnología"
);

const silla = new Producto(
    "Silla Gamer",
    800000,
    "Muebles"
);

const cursoReact = new ProductoDigital(
    "Curso React",
    250000,
    "de por vida"
);

const softwareERP = new ProductoDigital(
    "Software ERP",
    120000,
    "mensual"
);

const precioConDescuento = laptop.aplicarDescuento(20);

console.log();
console.log("DESCUENTO");
console.log(`Laptop con 20% de descuento: $${precioConDescuento}`);

console.log();
console.log("PRODUCTOS");

console.log(laptop.tarjeta());
console.log(silla.tarjeta());
console.log(cursoReact.tarjeta());
console.log(softwareERP.tarjeta());

console.log();
console.log("USUARIOS");

console.log(cliente.resumen());
console.log(admin.resumen());
console.log(vip.resumen());

console.log(vip.saludo());
console.log(vip.beneficios());

const carrito = [
    laptop,
    silla,
    cursoReact
];

console.log();
console.log("TOTAL CARRITO");
console.log(`$${calcularTotalCarrito(carrito).toFixed(2)}`);