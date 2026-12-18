const ListaEnlazada = require("../src/estructuras/listaenlazada");

const lola = new ListaEnlazada();
lola.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación anual", costo: 85000 });
lola.agregarAlFinal({ fecha: "15/03", motivo: "Control de peso", costo: 40000 });
lola.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza dental", costo: 150000 });

console.log("=== EQUIVALENCIA ITERATIVO VS RECURSIVO (LOLA) ===");
console.log("Tamaño iterativo  :", lola.obtenerTamanio());
console.log("Tamaño recursivo  :", lola.tamanioRecursivo());
console.log("Costo recursivo   :", lola.costoTotalRecursivo());
console.log(
  "Buscar vacunación :",
  lola.buscarRecursivo((a) => a.motivo.includes("Vacunación"))
);

console.log("\nImprimir al revés (sin arreglos ni pilas explícitas):");
lola.imprimirAlReves((a) => console.log(`  ${a.fecha} | ${a.motivo}`));

console.log("\n=== PRUEBA DE DESBORDAMIENTO (100.000 NODOS) ===");
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ id: i, costo: 1000 });
}

try {
  console.log("tamanioRecursivo(100k):", grande.tamanioRecursivo());
} catch (error) {
  console.log("Error capturado:", error.name, "-", error.message);
}