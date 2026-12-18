const Nodo = require("../src/estructuras/nodo");

// 1. Crear los tres nodos con las atenciones de Lola
const n1 = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const n2 = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const n3 = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// 2. Enlazar manualmente en orden cronológico
n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

// 3. Recorrido para imprimir cada atención (sin arreglos ni índices)
console.log("=== HISTORIAL DE LOLA (NODOS ENLAZADOS MANUALMENTE) ===\n");
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}

// 4. Segundo recorrido para calcular el costo total
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`\nCosto total del historial: $${total.toLocaleString("es-CO")}`);

// 5. Demostración de enlace perdido
console.log("\n=== SIMULACIÓN: ENLACE PERDIDO (n1.siguiente = null) ===");
n1.siguiente = null;
actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
  actual = actual.siguiente;
}