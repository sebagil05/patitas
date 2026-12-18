const ListaEnlazada = require("../src/estructuras/listaenlazada");

function verificarEstado(etiqueta, lista) {
  console.log(`\n[${etiqueta}]`);
  console.log("  tamanio:", lista.obtenerTamanio());
  console.log("  cabeza :", lista.cabeza ? lista.cabeza.dato.motivo : null);
  console.log("  cola   :", lista.cola ? lista.cola.dato.motivo : null);
  console.log("  cola.siguiente:", lista.cola ? lista.cola.siguiente : null);
  console.log("  datos  :", lista.aArreglo().map((a) => a.motivo));
}

console.log("=== PRUEBAS MINIRETO 2: 6 CASOS DE INSERCIÓN ===");

// Casos 1, 2 y 3: agregarAlFinal (vacía, un nodo, varios nodos)
const listaFinal = new ListaEnlazada();
listaFinal.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación" });
verificarEstado("Final en lista vacía", listaFinal);

listaFinal.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso" });
verificarEstado("Final en lista con un nodo", listaFinal);

listaFinal.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental" });
verificarEstado("Final en lista con varios nodos", listaFinal);

// Casos 4, 5 y 6: agregarAlInicio (vacía, un nodo, varios nodos)
const listaInicio = new ListaEnlazada();
listaInicio.agregarAlInicio({ fecha: "20/05", motivo: "Limpieza dental" });
verificarEstado("Inicio en lista vacía", listaInicio);

listaInicio.agregarAlInicio({ fecha: "15/03", motivo: "Control de peso" });
verificarEstado("Inicio en lista con un nodo", listaInicio);

listaInicio.agregarAlInicio({ fecha: "02/02", motivo: "Vacunación" });
verificarEstado("Inicio en lista con varios nodos", listaInicio);

console.log("\n=== PRUEBAS MINIRETO 3: 6 CASOS BORDE ===");

const listaVacia = new ListaEnlazada();
console.log("1. Eliminar en lista vacía:", listaVacia.eliminar((d) => d.motivo === "X"));

const listaUnica = new ListaEnlazada();
listaUnica.agregarAlFinal({ fecha: "01/01", motivo: "Única" });
console.log("2. Eliminar único nodo:", listaUnica.eliminar((d) => d.motivo === "Única"));
verificarEstado("Después de eliminar único nodo", listaUnica);

const lista = new ListaEnlazada();
lista.agregarAlFinal({ fecha: "01/01", motivo: "A" });
lista.agregarAlFinal({ fecha: "02/01", motivo: "B" });
lista.agregarAlFinal({ fecha: "03/01", motivo: "C" });

console.log("3. Eliminar inexistente:", lista.eliminar((d) => d.motivo === "Z"));
verificarEstado("Después de eliminar inexistente", lista);

console.log("4. Insertar después de la cola (C -> D):", lista.insertarDespuesDe((d) => d.motivo === "C", { fecha: "04/01", motivo: "D" }));
verificarEstado("Después de insertar D tras la cola", lista);

console.log("5. Eliminar cabeza (A):", lista.eliminar((d) => d.motivo === "A"));
verificarEstado("Después de eliminar cabeza", lista);

console.log("6. Eliminar cola (D):", lista.eliminar((d) => d.motivo === "D"));
verificarEstado("Después de eliminar cola", lista);