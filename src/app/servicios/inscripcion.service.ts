import { Injectable } from '@angular/core';

export interface Inscripcion {
  dni: string;
  precio: number;
  categoriaAlumno: number;  // 1 = Estudiante, 2 = Egresado, 3 = Particular
  fechaInscripcion: Date;
  email: string;
  curso: string;
  precioFinal: number;
}

@Injectable({
  providedIn: 'root',
})
export class InscripcionService {

  private inscripciones: Inscripcion[] = [];

  obtenerTodas(): Inscripcion[] {
    return [...this.inscripciones];
  }

  agregar(inscripcion: Inscripcion): void {
    this.inscripciones.push({ ...inscripcion });
  }

  eliminar(index: number): void {
    this.inscripciones.splice(index, 1);
  }

  actualizar(index: number, inscripcion: Inscripcion): void {
    this.inscripciones[index] = { ...inscripcion };
  }

  obtenerPorIndice(index: number): Inscripcion | undefined {
    return this.inscripciones[index];
  }

  // Resumen por categoria
  totalPorCategoria(categoria: number): number {
    return this.inscripciones
      .filter(i => i.categoriaAlumno === categoria)
      .reduce((sum, i) => sum + i.precioFinal, 0);
  }

  cantidadPorCategoria(categoria: number): number {
    return this.inscripciones.filter(i => i.categoriaAlumno === categoria).length;
  }

  totalGeneral(): number {
    return this.inscripciones.reduce((sum, i) => sum + i.precioFinal, 0);
  }
}
