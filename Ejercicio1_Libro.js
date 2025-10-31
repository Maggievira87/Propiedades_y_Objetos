function Libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.prestado = false;

  this.prestar = function() {
    if (!this.prestado) {
      this.prestado = true;
      return `"${this.titulo}" ha sido prestado.`;
    } else {
      return `Error: "${this.titulo}" ya está prestado.`;
    }
  };
}

const Libro1 = new Libro("Un inmueble al año no hace daño", "Carlos Devis");
const Libro2 = new Libro("El coronel no tiene quien le escriba", "Gabriel García Márquez");

console.log(Libro1.prestar()); 
console.log(Libro1.prestar()); 
console.log(Libro2.prestar()); 
console.log(Libro2.prestar()); 
