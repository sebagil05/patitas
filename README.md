Motor de gestión de historiales clínicos veterinarios para **Patitas**, implementado en **Node.js** con listas simplemente enlazadas.

## ¿Qué es el proyecto?
Cada paciente (mascota) mantiene su propio historial cronológico de atenciones médicas (fecha, motivo, veterinario y costo) en una lista enlazada, permitiendo:
- Agregar nuevas atenciones al final en tiempo constante `O(1)`.
- Digitalizar atenciones antiguas al inicio en tiempo constante `O(1)`.
- Buscar registros (por ejemplo, la última vacunación), insertar en medio y eliminar corrigiendo la cadena sin dejar enlaces rotos.
- Generar un reporte clínico por mascota con total de atenciones, costo acumulado y última vacunación registrada.

## Estructuras incluidas
- **`src/Nodo.js`**: Pieza básica con `dato` y referencia `siguiente` (inicialmente `null`).
- **`src/ListaEnlazada.js`**: Lista simplemente enlazada con `cabeza`, `cola` y `tamanio`. Incluye `agregarAlFinal`, `agregarAlInicio`, `recorrer`, `aArreglo`, `estaVacia`, `obtenerTamanio`, `buscar`, `insertarDespuesDe` y `eliminar`.
- **`src/RegistroClinico.js`**: Índice basado en `Map` que administra una `ListaEnlazada` independiente por cada mascota.
- **`src/reporte.js`**: Carga los historiales de Lola, Toby y Mía e imprime el reporte clínico completo.

## Cómo ejecutarlo
Asegúrate de tener **Node.js (LTS)** instalado y ejecuta desde la raíz del proyecto:

```bash
# 1. Prueba de nodos enlazados manualmente (MiniReto 1)
node pruebas/nodos.js

# 2. Pruebas de inserción, búsqueda y casos borde (MiniRetos 2 y 3)
node pruebas/lista.js

# 3. Reporte clínico completo v0.1 (MiniReto 4)
node src/reporte.js
## Cómo ejecutarlo (Patitas Motor v0.2)
```bash
# Pruebas de nodos y lista enlazada (v0.1)
node pruebas/nodos.js
node pruebas/lista.js

# Prueba de cola FIFO y benchmark de 100.000 turnos (MiniReto 5)
node pruebas/cola.js

# Prueba de editor con deshacer y rehacer (MiniReto 7)
node pruebas/editor.js

# Simulación completa de la mañana del sábado (MiniRetos 6 y 8)
node src/simulacion.js
# Patitas Motor v1.0

Motor clínico veterinario en **Node.js** que integra listas enlazadas, colas FIFO, pilas LIFO y recursión sobre árboles.

## Estructuras implementadas y complejidades

| Estructura | Uso en Patitas | Operaciones principales | Complejidad temporal | Complejidad espacial |
| :--- | :--- | :--- | :--- | :--- |
| `Nodo` | Unidad base de lista, cola y pila | Constructor | `O(1)` | `O(1)` |
| `ListaEnlazada` | Historial clínico cronológico por mascota | `agregarAlInicio`, `agregarAlFinal` / `buscar`, `eliminar` | `O(1)` / `O(n)` | `O(n)` |
| `Cola` | Sala de espera (urgencias y generales en `Recepcion`) | `encolar`, `desencolar`, `verFrente` | `O(1)` | `O(n)` |
| `Pila` | Deshacer y rehacer acciones en `Editor` | `apilar`, `desapilar`, `verTope` | `O(1)` | `O(n)` |
| Árbol (`catalogo.js`) | Categorías y servicios anidados | `contarServicios`, `buscarServicio`, `rutaDeServicio`, `precioPaquete` | `O(n)` | `O(h)` (profundidad) |

## Cómo ejecutarlo
```bash
# Demostración completa del motor Patitas v1.0
node demo.js

# Suite automatizada de pruebas (OK / FALLA)
node pruebas/todo.js

# Prueba de equivalencia y desbordamiento de pila en listas
node pruebas/recursionLista.js