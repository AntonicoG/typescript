// Importamos la interfaz Asignatura usando 'import type' porque solo la usamos para tipar
// (buena práctica y obligatorio si tienes verbatimModuleSyntax activo)
import type { Asignatura } from "./entidades";

// 1. Interfaz para una matrícula en curso
export interface MatriculaActiva {
  // Propiedad discriminante con valor literal exacto
  tipo: "ACTIVA";
  // Array de objetos que cumplen con la interfaz Asignatura
  asignaturas: Asignatura[];
}

// 2. Interfaz para una matrícula pausada o suspendida
export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivoSuspension: string;
}

// 3. Interfaz para una matrícula ya terminada
export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
}

// Unión Discriminada estricta: una variable de tipo EstadoMatricula
// SOLO puede ser una de estas tres formas exactas.
export type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

// Función auxiliar estándar para verificar exhaustividad en cualquier switch de TypeScript.
// Al recibir un parámetro de tipo 'never', TypeScript se asegura de que NUNCA pueda ejecutarse esta línea.
function assertNever(valorInesperado: never): never {
  throw new Error(`Estado no manejado en el switch: ${JSON.stringify(valorInesperado)}`);
}
  /**
 * Evalúa el estado de una matrícula usando un switch exhaustivo.
 * Gracias a la propiedad 'tipo', TypeScript realiza "Type Narrowing" automático en cada 'case'.
 */
export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA": {
      // Aquí TypeScript ya sabe que 'estado' es MatriculaActiva y tiene '.asignaturas'
      const totalCreditos = estado.asignaturas.reduce(
        (suma, asignatura) => suma + asignatura.creditos,
        0
      );
      return `Matrícula ACTIVA: ${estado.asignaturas.length} asignaturas (${totalCreditos} créditos totales).`;
    }

    case "SUSPENDIDA":
      // Aquí TypeScript sabe que 'estado' es MatriculaSuspendida y tiene '.motivoSuspension'
      return `Matrícula SUSPENDIDA. Motivo: ${estado.motivoSuspension}.`;

    case "FINALIZADA":
      // Aquí TypeScript sabe que 'estado' es MatriculaFinalizada y tiene '.notaMedia'
      // .toFixed(2) formatea el número a 2 decimales
      return `Matrícula FINALIZADA. Nota media obtenida: ${estado.notaMedia.toFixed(2)}.`;

    default:
      // Si en el futuro alguien añade "| MatriculaBecada" a EstadoMatricula y olvida
      // añadir el 'case "BECADA":', TypeScript marcará un error AQUÍ porque 'estado'
      // tendrá tipo 'MatriculaBecada' y NO es asignable a 'never'.
      return assertNever(estado);
  }
}
