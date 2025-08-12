class Pelicula {
  constructor(titulo, director, anio, genero) {
    this.titulo = titulo;
    this.director = director;
    this.anio = anio;
    this.genero = genero;
  }

  descripcion() {
    return `${this.titulo.green} (${this.anio.toString().yellow}), dirigida por ${this.director.blue}, genero: ${this.genero.cyan}`;
  }
}

module.exports = Pelicula;

