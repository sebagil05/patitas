const Pila = require("./pila");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
    // Acción nueva: se invalida la pila de rehacer
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) return null;

    const eliminada = historial.eliminar(condicion);
    if (eliminada) {
      this.pilaDeshacer.apilar({
        tipo: "eliminar",
        mascota,
        atencion: eliminada,
      });
      this.pilaRehacer = new Pila();
    }
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) return null;

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === "agregar") {
      historial.eliminar((a) => a === accion.atencion);
    } else if (accion.tipo === "eliminar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) return null;

    const accion = this.pilaRehacer.desapilar();

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "eliminar") {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      historial.eliminar((a) => a === accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;