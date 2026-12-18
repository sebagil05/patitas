const Recepcion = require("./recepcion");
const RegistroClinico = require("./registroclinico");
const Editor = require("./editor");

function aMinutos(horaStr) {
  const [h, m] = horaStr.split(":").map(Number);
  return h * 60 + m;
}

function aHora(min) {
  const h = Math.floor(min / 60);
  const m = String(min % 60).padStart(2, "0");
  return `${h}:${m}`;
}

const llegadas = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", costo: 85000 },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", costo: 60000 },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", costo: 180000 },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", costo: 25000 },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", costo: 140000 },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", costo: 35000 },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", costo: 210000 },
].map((t) => ({ ...t, minLlegada: aMinutos(t.hora) }));

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const DURACION = 20;
let consultorioLibreEn = 0;
let indice = 0;
const reporte = [];

while (indice < llegadas.length || recepcion.hayEsperando()) {
  if (!recepcion.hayEsperando() && indice < llegadas.length && consultorioLibreEn < llegadas[indice].minLlegada) {
    consultorioLibreEn = llegadas[indice].minLlegada;
  }

  while (indice < llegadas.length && llegadas[indice].minLlegada <= consultorioLibreEn) {
    recepcion.registrarLlegada(llegadas[indice]);
    indice += 1;
  }

  const siguiente = recepcion.llamarSiguiente();
  if (!siguiente) {
    console.log("Aviso: No hay pacientes esperando en la sala.");
    break;
  }

  const inicio = Math.max(consultorioLibreEn, siguiente.minLlegada);
  const espera = inicio - siguiente.minLlegada;
  consultorioLibreEn = inicio + DURACION;

  const atencion = {
    fecha: "Sábado",
    motivo: `${siguiente.tipo}: ${siguiente.motivo}`,
    veterinario: "Dr. turno",
    costo: siguiente.costo,
  };

  // Simulación de error de la recepcionista con Kira: se registra en Toby, se deshace y se corrige
  if (siguiente.mascota === "Kira") {
    console.log(`[Error simulado] Se registró por error la atención de Kira en el historial de Toby.`);
    editor.agregar("Toby", atencion);
    editor.deshacer();
    console.log(`[Corrección] Se aplicó editor.deshacer(). Ahora se registra en Kira.\n`);
  }

  editor.agregar(siguiente.mascota, atencion);

  reporte.push({
    Mascota: siguiente.mascota,
    Tipo: siguiente.tipo,
    Llegada: siguiente.hora,
    Atención: aHora(inicio),
    "Espera (min)": espera,
  });
}

console.log("=========================================================");
console.log("       SIMULACIÓN MAÑANA DEL SÁBADO — PATITAS v0.2       ");
console.log("=========================================================");
console.table(reporte);

// Promedios
const urg = reporte.filter((r) => r.Tipo === "Urgencia");
const gen = reporte.filter((r) => r.Tipo === "General");
const promUrg = urg.reduce((a, r) => a + r["Espera (min)"], 0) / urg.length;
const promGen = gen.reduce((a, r) => a + r["Espera (min)"], 0) / gen.length;

console.log(`Espera promedio Urgencias : ${promUrg.toFixed(1)} min`);
console.log(`Espera promedio Generales : ${promGen.toFixed(1)} min`);

// Validación de seguridad: llamar al siguiente con la sala vacía
console.log("\nValidación sala vacía:");
const nadie = recepcion.llamarSiguiente();
if (!nadie) {
  console.log("  Sala de espera vacía: no hay más pacientes por llamar (sin errores).");
}

// Historiales actualizados
console.log("\nHistoriales registrados (7 atenciones en total):");
for (const mascota of registro.obtenerMascotas()) {
  const hist = registro.obtenerHistorial(mascota);
  console.log(`  - ${mascota}: ${hist.obtenerTamanio()} atención(es) -> ${hist.aArreglo().map((a) => a.motivo).join(", ")}`);
}