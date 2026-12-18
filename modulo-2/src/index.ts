import { generarReporte, type EstadoMatricula } from "./domain/types/matricula";
import type { Asignatura, Estudiante } from "./domain/types/entidades";
import { ApiClient } from "./services/api-client";

async function ejecutarLaboratorio() {
  const api = new ApiClient(400);

  console.log("=== 1. PRUEBA DEL CLIENTE API GENÉRICO ===");
  try {
    // Al pasar <Estudiante>, TypeScript sabe que respuestaEstudiante.datos tiene .nombre, .email, etc.
    const respuestaEstudiante = await api.obtenerRecurso<Estudiante>("/estudiantes/1");
    console.log("Estudiante:", respuestaEstudiante.datos.nombre, respuestaEstudiante.datos.apellidos);
    console.log("Mensaje API:", respuestaEstudiante.mensaje);

    // Al pasar <Asignatura[]>, TypeScript sabe que respuestaAsignaturas.datos es un array de asignaturas
    const respuestaAsignaturas = await api.obtenerRecurso<Asignatura[]>("/asignaturas");

    console.log("\n=== 2. PRUEBA DE UNIÓN DISCRIMINADA ===");
    // Probamos los 3 estados exactos
    const estados: EstadoMatricula[] = [
      { tipo: "ACTIVA", asignaturas: respuestaAsignaturas.datos },
      { tipo: "SUSPENDIDA", motivoSuspension: "Pendiente de documentación de traslado" },
      { tipo: "FINALIZADA", notaMedia: 8.65 },
    ];

    for (const estado of estados) {
      console.log(generarReporte(estado));
    }
  } catch (error) {
    console.error("Error en la petición:", error instanceof Error ? error.message : error);
  }
}

ejecutarLaboratorio();
