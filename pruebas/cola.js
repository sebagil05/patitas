const Cola = require("../src/estructuras/cola");

console.log("=== PRUEBA MINI RETO 5: COLA FIFO (5 TURNOS) ===\n");
const cola = new Cola();

const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Luis", horaLlegada: "08:05", motivo: "Control" },
  { mascota: "Mía", tutor: "Sara", horaLlegada: "08:10", motivo: "Revisión piel" },
  { mascota: "Max", tutor: "Pedro", horaLlegada: "08:15", motivo: "Desparasitación" },
  { mascota: "Kira", tutor: "Laura", horaLlegada: "08:20", motivo: "Corte de uñas" },
];

for (const turno of turnos) {
  cola.encolar(turno);
}

console.log("Tamaño tras encolar 5 turnos:", cola.tamanio());
console.log("Siguiente en frente (sin sacar):", cola.verFrente().mascota);

console.log("\nOrden de atención:");
while (!cola.estaVacia()) {
  const atendido = cola.desencolar();
  console.log(`  - ${atendido.horaLlegada} | ${atendido.mascota} (${atendido.motivo})`);
}

console.log("\n¿Cola vacía?:", cola.estaVacia(), "| tamaño:", cola.tamanio());
console.log("frente:", cola.frente, "| final:", cola.final);
console.log("Desencolar en cola vacía:", cola.desencolar());

console.log("\n=== COMPARACIÓN: COLA (NODOS) VS ARREGLO (push/shift) — 100.000 TURNOS ===");
const N = 100000;

const colaPerf = new Cola();
console.time("Cola (encolar + desencolar 100k)");
for (let i = 0; i < N; i++) {
  colaPerf.encolar(i);
}
for (let i = 0; i < N; i++) {
  colaPerf.desencolar();
}
console.timeEnd("Cola (encolar + desencolar 100k)");

const arrPerf = [];
console.time("Arreglo (push + shift 100k)");
for (let i = 0; i < N; i++) {
  arrPerf.push(i);
}
for (let i = 0; i < N; i++) {
  arrPerf.shift();
}
console.timeEnd("Arreglo (push + shift 100k)");