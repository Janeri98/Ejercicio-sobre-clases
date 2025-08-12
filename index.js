require("colors");
const Pelicula = require("./models/Pelicula");
const ColeccionPeliculas = require("./models/ColeccionPeliculas");

const coleccion = new ColeccionPeliculas();
coleccion.agregar(new Pelicula("Avatar: The Way of Water", "James Cameron", 2022, "Ciencia ficcion"));
coleccion.agregar(new Pelicula("Oppenheimer", "Christopher Nolan", 2023, "Biografia / Drama"));
coleccion.agregar(new Pelicula("The Batman", "Matt Reeves", 2022, "Accion / Crimen"));

coleccion.listar();


coleccion.buscarPorTitulo("Oppenheimer");

coleccion.eliminar("The Batman");

coleccion.listar();

