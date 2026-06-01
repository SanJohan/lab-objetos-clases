export class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return this.precio * 1.19;
    }

    aplicarDescuento(porcentaje) {
        return this.precio - (this.precio * porcentaje / 100);
    }

    resumen() {
        return ` Nombre: ${this.nombre} categoría: ${this.categoria} precio base: $${this.precio} `;
    }

    tarjeta() {
        return `Producto: ${this.nombre}
        Categoría: ${this.categoria}
        Precio con IVA: $${this.calcularTotal().toFixed(2)}`;
    }
}

export class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio, "Digital");
        this.licencia = licencia;
    }

    calcularTotal() {
        return this.precio;
    }

    tarjeta() {
        return `Producto: ${this.nombre}
        Licencia: ${this.licencia}
        Precio: $${this.calcularTotal().toFixed(2)}`;
    }
}
