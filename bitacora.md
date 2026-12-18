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