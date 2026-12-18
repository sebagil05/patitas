const Nodo = require("./nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this._tamanio = 0;
  }

  // O(1) — sin ciclos
  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this._tamanio += 1;
  }

  // O(1) — sin ciclos
  desencolar() {
    if (this.estaVacia()) return null;

    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    this._tamanio -= 1;

    if (this.frente === null) {
      this.final = null;
    }

    return dato;
  }

  // O(1)
  verFrente() {
    return this.estaVacia() ? null : this.frente.dato;
  }

  // O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }
}

module.exports = Cola;