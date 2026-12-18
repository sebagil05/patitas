const RegistroClinico = require("../src/dominio/registroclinico");
const Editor = require("../src/dominio/editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "10/01", motivo: "A", veterinario: "Dr. Gómez", costo: 50000 };
const B = { fecha: "11/01", motivo: "B", veterinario: "Dra. Ríos", costo: 60000 };
const C = { fecha: "12/01", motivo: "C", veterinario: "Dr. Gómez", costo: 70000 };

function estado(paso) {
  const hist = registro.obtenerHistorial("Lola");
  const datos = hist ? hist.aArreglo().map((x) => x.motivo) : [];
  const d = editor.pilaDeshacer.aArreglo().map((x) => `${x.tipo}(${x.atencion.motivo})`);
  const r = editor.pilaRehacer.aArreglo().map((x) => `${x.tipo}(${x.atencion.motivo})`);
  console.log(`${paso.padEnd(14)} | Historial: [${datos}] | Deshacer: [${d}] | Rehacer: [${r}]`);
}

console.log("=== TRAZA DE 8 PASOS — EDITOR (DOS PILAS) ===\n");
editor.agregar("Lola", A);               estado("1. agregar A");
editor.agregar("Lola", B);               estado("2. agregar B");
editor.eliminar("Lola", (x) => x === A); estado("3. eliminar A");
editor.deshacer();                       estado("4. deshacer");
editor.deshacer();                       estado("5. deshacer");
editor.rehacer();                        estado("6. rehacer");
editor.agregar("Lola", C);               estado("7. agregar C");
editor.rehacer();                        estado("8. rehacer");