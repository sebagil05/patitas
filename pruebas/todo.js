const Nodo = require("../src/estructuras/nodo");
const ListaEnlazada = require("../src/estructuras/listaenlazada");
const Cola = require("../src/estructuras/cola");
const Pila = require("../src/estructuras/pila");
const {
  catalogo,
  contarServicios,
  profundidad,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

function probar(nombre, condicion) {
  console.log(`[${condicion ? "OK" : "FALLA"}] ${nombre}`);
}

console.log("=== SUITE DE PRUEBAS — PATITAS MOTOR v1.0 ===\n");

// Nodo
const n = new Nodo("test");
probar("Nodo guarda dato y siguiente null", n.dato === "test" && n.siguiente === null);

// ListaEnlazada
const lista = new ListaEnlazada();
probar("ListaEnlazada vacía al iniciar", lista.estaVacia() && lista.obtenerTamanio() === 0);
lista.agregarAlFinal({ motivo: "A", costo: 100 });
lista.agregarAlInicio({ motivo: "B", costo: 200 });
probar("ListaEnlazada orden y tamanioRecursivo", lista.tamanioRecursivo() === 2 && lista.cabeza.dato.motivo === "B");
probar("ListaEnlazada eliminar inexistente devuelve null", lista.eliminar((x) => x.motivo === "Z") === null);

// Cola
const cola = new Cola();
probar("Cola desencolar vacía devuelve null", cola.desencolar() === null);
cola.encolar("Lola");
cola.encolar("Toby");
probar("Cola respeta FIFO", cola.desencolar() === "Lola" && cola.verFrente() === "Toby");

// Pila
const pila = new Pila();
probar("Pila desapilar vacía devuelve null", pila.desapilar() === null);
pila.apilar(1);
pila.apilar(2);
probar("Pila respeta LIFO", pila.desapilar() === 2 && pila.verTope() === 1);

// Catálogo recursivo
probar("Catálogo contarServicios === 9", contarServicios(catalogo) === 9);
probar("Catálogo profundidad === 3", profundidad(catalogo) === 3);
probar(
  "Catálogo rutaDeServicio 'Gata'",
  JSON.stringify(rutaDeServicio(catalogo, "Gata")) ===
    JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"])
);
probar("Catálogo rutaDeServicio inexistente === null", rutaDeServicio(catalogo, "Peluquería") === null);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
probar("Catálogo precioPaquete 'Cirugías' === 702000", precioPaquete(cirugias) === 702000);
probar("Catálogo serviciosEnRango(80000, 150000) === 5", serviciosEnRango(catalogo, 80000, 150000).length === 5);