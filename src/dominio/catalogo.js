const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

// ================= MINI RETO 9 =================

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}- ${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    console.log(
      `${sangria}  * ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
    );
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxSub) {
      maxSub = profSub;
    }
  }

  return 1 + maxSub;
}

// ================= MINI RETO 10 =================

function buscarServicio(categoria, nombre) {
  const buscado = nombre.trim().toLowerCase();

  for (const servicio of categoria.servicios) {
    if (servicio.nombre.trim().toLowerCase() === buscado) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // retorno temprano: no sigue recorriendo
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  const buscado = nombre.trim().toLowerCase();

  for (const servicio of categoria.servicios) {
    if (servicio.nombre.trim().toLowerCase() === buscado) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const subRuta = rutaDeServicio(sub, nombre);
    if (subRuta !== null) {
      return [categoria.nombre, ...subRuta];
    }
  }

  return null;
}

// Auxiliar recursiva: suma todos los precios sin aplicar descuento
function sumarServicios(categoria) {
  let suma = 0;
  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    suma += sumarServicios(sub);
  }
  return suma;
}

// Función principal: aplica el 10 % de descuento UNA sola vez al final
function precioPaquete(categoria) {
  const subtotal = sumarServicios(categoria);
  return Math.round(subtotal * 0.9);
}

function serviciosEnRango(categoria, min, max) {
  const resultados = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultados.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    resultados.push(...serviciosEnRango(sub, min, max));
  }

  return resultados;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarServicios,
  precioPaquete,
  serviciosEnRango,
};