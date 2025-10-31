function ListaCompras() {
  this.productos = [];

  this.agregar = function(producto) {
    this.productos.push(producto);
  };

  this.mostrar = function() {
    console.log("Lista de Compras:");
    for (let i = 0; i < this.productos.length; i++) {
      console.log(`${i + 1}. ${this.productos[i]}`);
    }
  };
}

const miLista = new ListaCompras(); 

miLista.agregar("Miel");
miLista.agregar("Huevos");
miLista.agregar("Cereal");

miLista.mostrar();