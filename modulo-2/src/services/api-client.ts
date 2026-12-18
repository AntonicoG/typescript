import type { Asignatura, Estudiante } from "../domain/types/entidades";

// Interfaz genérica para estandarizar todas las respuestas que vienen de la API / BD.
// 'T' representa el tipo de dato real que vendrá dentro de la propiedad 'datos'.
export interface RespuestaAPI<T> {
  exito: boolean;
  datos: T;
  mensaje: string;
  timestamp: string;
}

// Base de datos simulada en memoria para las pruebas
const BASE_DE_DATOS_MOCK: Record<string, unknown> = {
  "/estudiantes/1": {
    id: "EST-001",
    nombre: "María Luz",
    apellidos: "Baier Giménez",
    email: "maria.luz@universidad.edu",
    fechaIngreso: new Date("2024-09-15"),
  } satisfies Estudiante,
  "/asignaturas": [
    { id: "ASIG-101", nombre: "Bases de Datos", creditos: 6, departamento: "Informática" },
    { id: "ASIG-102", nombre: "Sistemas Operativos", creditos: 6, departamento: "Informática" },
  ] satisfies Asignatura[],
};

export class ApiClient {
  // Tiempo simulado de latencia de red en milisegundos (readonly para que no cambie)
  private readonly latenciaMs: number;

  constructor(latenciaMs: number = 500) {
    this.latenciaMs = latenciaMs;
  }

  /**
   * Método genérico que simula una petición HTTP asíncrona.
   * Recibe un 'endpoint' y devuelve una Promesa que resuelve a 'RespuestaAPI<T>'.
   */
  public obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
    // Devolvemos una Promise nueva. 'resolve' es para éxito, 'reject' para error.
    return new Promise((resolve, reject) => {
      // Validación previa básica antes de lanzar la petición simulada
      if (!endpoint || !endpoint.startsWith("/")) {
        reject(new Error(`Endpoint inválido: "${endpoint}". Debe comenzar con "/".`));
        return;
      }

      // setTimeout simula el tiempo que tarda un servidor real en responder
      setTimeout(() => {
        const recursoEncontrado = BASE_DE_DATOS_MOCK[endpoint];

        if (recursoEncontrado === undefined) {
          reject(new Error(`404 Not Found: No existe el recurso en "${endpoint}".`));
          return;
        }

        // Construimos el objeto validando que cumple estrictamente con RespuestaAPI<T>
        const respuesta: RespuestaAPI<T> = {
          exito: true,
          datos: recursoEncontrado as T,
          mensaje: `Recurso obtenido correctamente desde ${endpoint}`,
          timestamp: new Date().toISOString(),
        };

        // Resolvemos la promesa entregando la respuesta tipada
        resolve(respuesta);
      }, this.latenciaMs);
    });
  }
}
