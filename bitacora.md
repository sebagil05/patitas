# Bitácora Técnica — Patitas Motor v0.1

## 1. Diagrama de nodos y enlace perdido (MiniReto 1)

```text
cabeza
  │
  ▼
[ 02/02 | Vacunación | \$85.000 ] ──► [ 15/03 | Control de peso | \$40.000 ] ──► [ 20/05 | Limpieza dental | \$150.000 ] ──► null
---

## 5. MiniReto 5: La sala de espera (Cola FIFO)

### Diagrama después de encolar Lola, Toby, Mía y desencolar una vez
- Tras encolar Lola, Toby y Mía:
  `frente -> [Lola] -> [Toby] -> [Mía] -> null` (`final` apunta a `Mía`).
- Tras `desencolar()` (sale Lola):
  `frente -> [Toby] -> [Mía] -> null` (`final` apunta a `Mía`, `tamanio = 2`).

### Comparación `Cola` (nodos) vs. `Array` (`push`/`shift`) — 100.000 turnos
- `Cola.encolar` / `desencolar`: **`O(1)`** en ambos casos; solo mueve referencias (`frente`/`final`).
- `Array.push`: **`O(1)` amortizado**; `Array.shift`: **`O(n)`**, porque cada vez que elimina el índice `0` debe desplazar todos los elementos restantes una posición hacia la izquierda.

---

## 6. MiniReto 6: Cálculo manual de la mañana del sábado

Cada atención dura **20 min** (1 consultorio).

| Orden | Mascota | Tipo | Llegada | Atención | Espera (min) | Motivo del orden |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Toby | General | 8:00 | 8:00 | 0 | Llegó primero y no había urgencias |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 | Llegó mientras Toby era atendido; tiene prioridad sobre Max (8:05) |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 | Llegó antes de las 8:40; prioridad sobre Max y Simón |
| 4 | Max | General | 8:05 | 9:00 | 55 | Al quedar libre a las 9:00, Rocky llega exacto a las 9:00 (ver nota) |
| 5 | Rocky | Urgencia | 9:00 | 9:00 | 0 | Llega justo a las 9:00 cuando se libera el consultorio -> prioridad |

*(Nota de la simulación: a las 9:00 ya llegó Rocky, que es Urgencia, por lo que atiende a Rocky a las 9:00, luego a Max a las 9:20, Simón a las 9:40 y Nala a las 10:00).*

- **Espera promedio Urgencias:** `(10 + 15 + 0) / 3 = 8.3 min`
- **Espera promedio Generales:** `(0 + 75 + 80 + 80) / 4 = 58.8 min`

---

## 7. MiniReto 7: Traza de 8 pasos — `Editor` (dos pilas)

| Paso | Acción | Historial de Lola | `pilaDeshacer` (tope -> base) | `pilaRehacer` (tope -> base) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[A]` | `[agregar(A)]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[agregar(B), agregar(A)]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[eliminar(A), agregar(B), agregar(A)]` | `[]` |
| 4 | `deshacer` | `[B, A]` | `[agregar(B), agregar(A)]` | `[eliminar(A)]` |
| 5 | `deshacer` | `[A]` | `[agregar(A)]` | `[agregar(B), eliminar(A)]` |
| 6 | `rehacer` | `[A, B]` | `[agregar(B), agregar(A)]` | `[eliminar(A)]` |
| 7 | `agregar C` | `[A, B, C]` | `[agregar(C), agregar(B), agregar(A)]` | `[]` *(se vacía)* |
| 8 | `rehacer` | `[A, B, C]` | `[agregar(C), agregar(B), agregar(A)]` | `[]` *(sin efecto)* |

---

## 8. MiniReto 8: Tabla de estructuras del motor Patitas v0.2

| Estructura | Principio | Uso en Patitas | Complejidad principal |
| :--- | :--- | :--- | :--- |
| `ListaEnlazada` | Secuencial | Historial cronológico de cada mascota | Insertar inicio/final `O(1)`, buscar/eliminar `O(n)` |
| `Cola` | FIFO (primero en entrar, primero en salir) | Turnos de urgencias y consultas generales en `Recepcion` | `encolar`, `desencolar`, `verFrente` `O(1)` |
| `Pila` | LIFO (último en entrar, primero en salir) | Pilas de deshacer y rehacer en `Editor` | `apilar`, `desapilar`, `verTope` `O(1)` |
| `Map` (`RegistroClinico`) | Clave–valor | Índice de historiales por nombre de mascota | `get`, `set`, `has` `O(1)` promedio |
---

## 9. MiniReto 9: Catálogo anidado (Recursión)

### Diseño recursivo
- **`contarServicios(categoria)`:**
  - *Caso base implícito:* `subcategorias` está vacío -> solo cuenta `categoria.servicios.length`.
  - *Reducción:* llama a `contarServicios(sub)` para cada subcategoría.
  - *Combinación:* suma el conteo local con el de todas las ramas.
- **`listarCatalogo(categoria, nivel)`:**
  - *Caso base implícito:* sin subcategorías.
  - *Reducción:* `listarCatalogo(sub, nivel + 1)`.
  - *Combinación:* imprime con `"  ".repeat(nivel)`.
- **`profundidad(categoria)`:**
  - *Caso base explícito:* si `subcategorias.length === 0`, devuelve `1`.
  - *Reducción y combinación:* `1 + máximo de profundidad(sub)`.

### Traza de la pila de llamadas: `contarServicios(Cirugías)`
1. Entra `contarServicios("Cirugías")` (`servicios = 0`).
2. Entra `contarServicios("Esterilización")` (`servicios = 2`, sin subcategorías) -> retorna `2`.
3. Entra `contarServicios("Limpieza dental")` (`servicios = 1`, sin subcategorías) -> retorna `1`.
4. `Cirugías` combina `0 + 2 + 1` -> retorna `3`.

---

## 10. MiniReto 10: Error del descuento repetido
- **Error común:** Hacer `return suma * 0.9` dentro de la misma función recursiva.
- **Ejemplo numérico con `Cirugías`:**
  - `Esterilización`: `280.000 + 350.000 = 630.000` -> con descuento prematuro: `567.000`.
  - `Limpieza dental`: `150.000` -> con descuento prematuro: `135.000`.
  - `Cirugías`: `(567.000 + 135.000) * 0.9 = 631.800` (**incorrecto**, se aplicó el 10% dos veces, equivaliendo a un 19% de descuento).
- **Solución correcta:** Separar `sumarServicios` (retorna `780.000`) y aplicar `* 0.9` una sola vez en `precioPaquete` -> **`702.000`**.

---

## 11. MiniReto 11: Recursión sobre `ListaEnlazada`

- **Por qué `imprimirAlReves()` funciona sin pilas explícitas:** Cada llamada recursiva queda apilada en la **pila de llamadas (Call Stack)** de JavaScript. Al hacer `console.log` *después* de la llamada recursiva, los datos se imprimen al desapilarse (LIFO), de la cola hacia la cabeza.
- **Desbordamiento con 100.000 nodos:** Al ejecutar `tamanioRecursivo()` sobre 100.000 nodos, Node.js lanza `RangeError: Maximum call stack size exceeded` porque cada nodo agrega un marco a la pila de llamadas (`O(n)` en memoria de pila), superando el límite del motor V8.

| Operación | Iterativa (tiempo / espacio) | Recursiva (tiempo / espacio) | Versión oficial elegida |
| :--- | :--- | :--- | :--- |
| `tamanio` | `O(1)` / `O(1)` | `O(n)` / `O(n)` (pila) | **Iterativa** (evita desbordamiento) |
| `costoTotal` | `O(n)` / `O(1)` | `O(n)` / `O(n)` (pila) | **Iterativa** (sin riesgo de stack overflow) |
| `buscar` | `O(n)` / `O(1)` | `O(n)` / `O(n)` (pila) | **Iterativa** (misma velocidad, `O(1)` memoria) |
| `imprimirAlReves` | `O(n)` / `O(n)` (pila aux) | `O(n)` / `O(n)` (pila) | **Recursiva** solo para historiales cortos |

---

## 12. MiniReto 12: Cierre de la semana (12 MiniRetos)
- **Día 1 (1–4):** `Nodo`, `ListaEnlazada` y `RegistroClinico` (secuencial para historiales clínicos).
- **Día 2 (5–8):** `Cola` (FIFO para sala de espera y prioridad de urgencias) y `Pila` (LIFO para deshacer/rehacer en `Editor`).
- **Día 3 (9–12):** Recursión sobre árbol de catálogo (`catalogo.js`), análisis de pila en listas y lanzamiento de **Patitas Motor v1.0** (`demo.js` y `pruebas/todo.js`).