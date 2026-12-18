const Nodo = require("./nodo");

class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  // O(1)
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this._tamanio += 1;
  }

  // O(1)
  desapilar() {
    if (this.estaVacia()) return null;
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio -= 1;
    return dato;
  }

  // O(1)
  verTope() {
    return this.estaVacia() ? null : this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // O(1)
  tamanio() {
    return this._tamanio;
  }

  // Auxiliar para pruebas/bitácora
  aArreglo() {
    const res = [];
    let actual = this.tope;
    while (actual !== null) {
      res.push(actual.dato);
      actual = actual.siguiente;
    }
    return res;
  }
}

module.exports = Pila;