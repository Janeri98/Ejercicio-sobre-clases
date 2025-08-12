require("colors");

class ColeccionPeliculas {
  constructor() {
    this.peliculas = [];
  }

  agregar(pelicula) {
    this.peliculas.push(pelicula);
    console.log(`✅ Pelicula agregada:`.green, pelicula.titulo.yellow);
  }

  listar() {
    console.log("\n🎬 Listado de películas:".bgBlue.white);
    this.peliculas.forEach((p, index) => {
      console.log(`${(index + 1).toString().cyan}. ${p.descripcion()}`);
    });
  }

  buscarPorTitulo(titulo) {
    const resultado = this.peliculas.find(p => p.titulo.toLowerCase() === titulo.toLowerCase());
    if (resultado) {
      console.log(`🔍 Película encontrada:`.bgGreen.black, resultado.descripcion());
    } else {
      console.log(`❌ Película no encontrada`.bgRed.white);
    }
  }

  eliminar(titulo) {
    const index = this.peliculas.findIndex(p => p.titulo.toLowerCase() === titulo.toLowerCase());
    if (index !== -1) {
      const eliminada = this.peliculas.splice(index, 1)[0];
      console.log(`🗑️ Película eliminada:`.red, eliminada.titulo.yellow);
    } else {
      console.log(`❌ Película no encontrada para eliminar`.bgRed.white);
    }
  }
}

module.exports = ColeccionPeliculas;




