# Documentación de Arquitectura de Datos — Módulo 2

## 1. Visión general
Este módulo establece la capa de **dominio** y la capa de **acceso a datos** para un sistema de gestión universitario en TypeScript estricto. El objetivo principal es evitar errores en tiempo de ejecución trasladando las reglas de negocio al sistema de tipos.

## 2. Decisiones de modelado de datos

### ¿Por qué `interface` frente a `type`?
* **`interface` para entidades y contratos de objetos:** Se utilizó `interface` para `Estudiante`, `Asignatura`, `RespuestaAPI<T>` y las variantes de matrícula (`MatriculaActiva`, `MatriculaSuspendida`, `MatriculaFinalizada`). Las interfaces están pensadas específicamente para describir la forma de un objeto, ofrecen mensajes de error más claros en el compilador y permiten extensión natural (`extends`) si en el futuro aparecen subtipos (por ejemplo, `EstudianteBecado extends Estudiante`).
* **`type` para uniones discriminadas:** Se utilizó `type` para definir `EstadoMatricula`, ya que una interfaz no puede representar una unión (`|`) de tipos alternativos.

### Uso de `readonly` en identificadores
Las propiedades `id` en `Estudiante` y `Asignatura` llevan el modificador `readonly`. En un sistema universitario, el identificador de una entidad es la clave primaria que la vincula con matrículas y actas; impedir su mutación accidental en el código evita inconsistencias graves de integridad referencial.

### Unión Discriminada (`EstadoMatricula`) y exhaustividad
En lugar de usar una única interfaz con muchas propiedades opcionales (donde podría darse un estado imposible como tener a la vez `motivoSuspension` y `notaMedia`), se modeló `EstadoMatricula` como una unión discriminada por la propiedad literal `tipo`.

En `generarReporte()`, el bloque `switch` junto con la comprobación de tipo `never` en el `default` garantiza **seguridad exhaustiva en tiempo de compilación**: si el sistema crece y se añade un cuarto estado, el compilador obligará a actualizar la función antes de poder desplegar.

## 3. Abstracción de red mediante Genéricos (`ApiClient`)
La interfaz `RespuestaAPI<T>` define un sobre (*envelope*) estándar para toda la comunicación con el servidor (`exito`, `datos`, `mensaje`, `timestamp`).

Al parametrizar el método `obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>>`:
1. **Reutilización sin pérdida de tipado:** No es necesario duplicar la lógica de `setTimeout`, validación de `endpoint` ni manejo de errores por cada entidad del sistema.
2. **Eliminación de `any`:** Quien llama al método especifica el tipo esperado (ej. `api.obtenerRecurso<Estudiante>("/estudiantes/1")`), manteniendo autocompletado y validación estricta en la propiedad `datos`.
3. **Asincronía tipada:** El uso de `Promise<RespuestaAPI<T>>` permite consumir la capa de datos con `async/await` teniendo certeza absoluta sobre la estructura de la respuesta antes de acceder a sus campos.
