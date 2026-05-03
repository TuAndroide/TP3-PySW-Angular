import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InscripcionService, Inscripcion } from '../servicios/inscripcion.service';

@Component({
  selector: 'app-punto4',
  imports: [FormsModule, CommonModule],
  templateUrl: './punto4.html',
  styleUrl: './punto4.css',
})
export class Punto4 {

  // Campos del formulario
  dni = '';
  precio: number | null = null;
  categoriaAlumno: number | null = null;
  email = '';
  curso = '';

  // Estado de edicion
  editandoIndex: number | null = null;

  // Categorias disponibles
  categorias = [
    { valor: 1, nombre: 'Estudiante', descuento: 35 },
    { valor: 2, nombre: 'Egresado', descuento: 50 },
    { valor: 3, nombre: 'Particular', descuento: 0 },
  ];

  constructor(public inscripcionService: InscripcionService) {}

  // Calcula el descuento segun la categoria
  obtenerDescuento(): number {
    if (!this.categoriaAlumno) return 0;
    const cat = this.categorias.find(c => c.valor === this.categoriaAlumno);
    return cat ? cat.descuento : 0;
  }

  // Calcula el precio final con descuento
  calcularPrecioFinal(): number {
    if (!this.precio || !this.categoriaAlumno) return 0;
    const descuento = this.obtenerDescuento();
    return this.precio - (this.precio * descuento / 100);
  }

  // Muestra el precio final solo si precio y categoria estan definidos
  mostrarPrecioFinal(): boolean {
    return this.precio !== null && this.precio > 0 && this.categoriaAlumno !== null;
  }

  // Nombre legible de la categoria
  nombreCategoria(valor: number): string {
    const cat = this.categorias.find(c => c.valor === valor);
    return cat ? cat.nombre : 'Desconocida';
  }

  // Registrar o actualizar inscripcion
  registrar(): void {
    if (!this.dni || !this.precio || !this.categoriaAlumno || !this.email || !this.curso) return;

    const inscripcion: Inscripcion = {
      dni: this.dni,
      precio: this.precio,
      categoriaAlumno: this.categoriaAlumno,
      fechaInscripcion: new Date(),
      email: this.email,
      curso: this.curso,
      precioFinal: this.calcularPrecioFinal(),
    };

    if (this.editandoIndex !== null) {
      this.inscripcionService.actualizar(this.editandoIndex, inscripcion);
      this.editandoIndex = null;
    } else {
      this.inscripcionService.agregar(inscripcion);
    }

    this.limpiarFormulario();
  }

  // Editar una inscripcion existente
  editar(index: number): void {
    const insc = this.inscripcionService.obtenerPorIndice(index);
    if (!insc) return;
    this.dni = insc.dni;
    this.precio = insc.precio;
    this.categoriaAlumno = insc.categoriaAlumno;
    this.email = insc.email;
    this.curso = insc.curso;
    this.editandoIndex = index;
  }

  // Eliminar una inscripcion
  eliminar(index: number): void {
    this.inscripcionService.eliminar(index);
    if (this.editandoIndex === index) {
      this.limpiarFormulario();
    }
  }

  // Limpiar formulario
  limpiarFormulario(): void {
    this.dni = '';
    this.precio = null;
    this.categoriaAlumno = null;
    this.email = '';
    this.curso = '';
    this.editandoIndex = null;
  }

  // Verificar si el formulario es valido
  formularioValido(): boolean {
    return !!(this.dni && this.precio && this.categoriaAlumno && this.email && this.curso);
  }
}
