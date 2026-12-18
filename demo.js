const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("./src/dominio/catalogo");
const RegistroClinico = require("./src/dominio/registroclinico");
const Recepcion = require("./src/dominio/recepcion");
const Editor = require("./src/dominio/editor");

function aMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

function aHora(min) {
  return `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;
}

console.log("==========================================================");
console.log("          DEMOSTRACIÓN FINAL — PATITAS MOTOR v1.0         ");
console.log("==========================================================\n");

// 1. Catálogo jerárquico
console.log("1. CATÁLOGO DE SERVICIOS (ÁRBOL RECURSIVO)");
console.log("----------------------------------------------------------");
listarCatalogo(catalogo);
console.log(
  `\nTotal de servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)} niveles\n`
);

// 2. Simulación de la mañana con urgencias
console.log("2. SIMULACIÓN DE LA MAÑANA (COLAS CON PRIORIDAD)");
console.log("----------------------------------------------------------");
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
let libreEn = 0;
let i = 0;
const reporte = [];

while (i < llegadas.length || recepcion.hayEsperando()) {
  if (!recepcion.hayEsperando() && i < llegadas.length && libreEn < llegadas[i].minLlegada) {
    libreEn = llegadas[i].minLlegada;
  }
  while (i < llegadas.length && llegadas[i].minLlegada <= libreEn) {
    recepcion.registrarLlegada(llegadas[i]);
    i += 1;
  }
  const sig = recepcion.llamarSiguiente();
  if (!sig) break;
  const inicio = Math.max(libreEn, sig.minLlegada);
  libreEn = inicio + DURACION;

  editor.agregar(sig.mascota, {
    fecha: "Sábado",
    motivo: `${sig.tipo}: ${sig.motivo}`,
    veterinario: "Dr. turno",
    costo: sig.costo,
  });

  reporte.push({
    Mascota: sig.mascota,
    Tipo: sig.tipo,
    Llegada: sig.hora,
    Atención: aHora(inicio),
    "Espera (min)": inicio - sig.minLlegada,
  });
}
console.table(reporte);

// 3. Corrección con deshacer y rehacer
console.log("3. CORRECCIÓN CON DESHACER Y REHACER (PILAS LIFO)");
console.log("----------------------------------------------------------");
const err = { fecha: "Sábado", motivo: "Error de prueba", veterinario: "Dra. Ríos", costo: 99999 };
editor.agregar("Toby", err);
console.log("Tras agregar error a Toby   -> atenciones:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.deshacer();
console.log("Tras deshacer()             -> atenciones:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.rehacer();
console.log("Tras rehacer()              -> atenciones:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.deshacer();
console.log("Tras deshacer() definitivo  -> atenciones:", registro.obtenerHistorial("Toby").obtenerTamanio());

// 4. Historiales finales
console.log("\n4. HISTORIALES FINALES (LISTAS ENLAZADAS)");
console.log("----------------------------------------------------------");
for (const mascota of registro.obtenerMascotas()) {
  const hist = registro.obtenerHistorial(mascota);
  console.log(`- ${mascota}: ${hist.obtenerTamanio()} atención(es) | Costo total: $${hist.costoTotalRecursivo().toLocaleString("es-CO")}`);
}

// 5. Búsqueda de servicio, ruta y precio de paquete
console.log("\n5. BÚSQUEDA, RUTA Y PAQUETE EN EL CATÁLOGO");
console.log("----------------------------------------------------------");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("Servicio 'Gata' encontrado :", servicio ? `$${servicio.precio.toLocaleString("es-CO")}` : "null");
console.log("Ruta completa              :", ruta ? ruta.join(" › ") : "null");
console.log("Precio paquete 'Cirugías'  :", `$${precioPaquete(cirugias).toLocaleString("es-CO")} (10% desc.)`);
console.log(
  "Servicios $80k - $150k     :",
  serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre).join(", ")
);
console.log("\n==========================================================");