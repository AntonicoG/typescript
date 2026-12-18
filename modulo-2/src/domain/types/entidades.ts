// Definimos la interfaz para la entidad Asignatura
export interface Asignatura {
  // 'readonly' impide que el ID pueda ser modificado después de crearse el objeto
  readonly id: string;
  nombre: string;
  creditos: number;
  // Propiedad opcional ('?'): puede existir o ser undefined
  departamento?: string;
}

// Definimos la interfaz para la entidad Estudiante
export interface Estudiante {
  // Identificador único inmutable
  readonly id: string;
  nombre: string;
  apellidos: string;
  email: string;
  // Fecha de ingreso (usamos tipo nativo Date)
  fechaIngreso: Date;
}
