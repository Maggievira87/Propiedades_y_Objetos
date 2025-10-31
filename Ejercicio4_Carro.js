function Carrito() {
  this.productos = [];
  this.total = 0;

  this.agregarProducto = function(nombre, precio) {
    this.productos.push({ nombre: nombre, precio: precio });
    this.total += precio;
    console.log(`Producto agregado: ${nombre} ($${precio})`);
  };

  this.calcularDescuento = function() {
    let descuento = 0;
    let totalConDescuento = this.total;

    if (this.total > 100) {
      descuento = this.total * 0.10;
      totalConDescuento = this.total - descuento;
      console.log(`Se aplicó un 10% de descuento ($${descuento})`);
    } else if (this.total > 50 && this.total <= 100) {
      descuento = this.total * 0.05;
      totalConDescuento = this.total - descuento;
      console.log(`Se aplicó un 5% de descuento ($${descuento})`);
    } else {
      console.log("No se aplica descuento.");
    }

    console.log(`Total final a pagar: $${totalConDescuento}`);
  };
}
const miCarrito = new Carrito();

miCarrito.agregarProducto("huevo", 35);
miCarrito.agregarProducto("pan", 10);
miCarrito.agregarProducto("tostadas", 45);

console.log("Total antes de descuento: $" + miCarrito.total);
miCarrito.calcularDescuento()

