const Nodo = require("./nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  // O(1) — no recorre la lista
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio += 1;
  }

  // O(1) — no recorre la lista
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio += 1;
  }

  // O(n)
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n)
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  // O(n) — MiniReto 3
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n) — MiniReto 3
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }

        this.tamanio += 1;
        return true;
      }
      actual = actual.siguiente;
    }

    return false;
  }

  // O(n) — MiniReto 3
  eliminar(condicion) {
    if (this.estaVacia()) return null;

    // Caso 1: eliminar la cabeza (también cubre único nodo)
    if (condicion(this.cabeza.dato)) {
      const eliminado = this.cabeza.dato;
      this.cabeza = this.cabeza.siguiente;
      this.tamanio -= 1;

      if (this.cabeza === null) {
        this.cola = null;
      }
      return eliminado;
    }

    // Caso 2 y 3: nodo intermedio o cola
    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        anterior.siguiente = actual.siguiente;

        if (actual === this.cola) {
          this.cola = anterior;
        }

        this.tamanio -= 1;
        return actual.dato;
      }
      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  // ================= MINI RETO 11: RECURSIÓN SOBRE NODOS =================

  tamanioRecursivo() {
    function contar(nodo) {
      if (nodo === null) return 0;
      return 1 + contar(nodo.siguiente);
    }
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    function sumar(nodo) {
      if (nodo === null) return 0;
      return (nodo.dato.costo || 0) + sumar(nodo.siguiente);
    }
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    function buscarEn(nodo) {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscarEn(nodo.siguiente);
    }
    return buscarEn(this.cabeza);
  }

  imprimirAlReves(callback = (dato) => console.log(dato)) {
    function recorrerInverso(nodo) {
      if (nodo === null) return;
      recorrerInverso(nodo.siguiente);
      callback(nodo.dato);
    }
    recorrerInverso(this.cabeza);
  }
}

module.exports = ListaEnlazada;