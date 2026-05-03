import { Component } from '@angular/core';

interface Producto {
  nombre: string;
  descripcion: string;
  img: string;
  precio: number;
}

interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

@Component({
  selector: 'app-punto2',
  imports: [],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css',
})
export class Punto2 {

  productos: Producto[] = [
    { nombre: 'Notebook Asus 13L', descripcion: 'Disco 40GB, 15 pulgadas', img: 'img/notebook13l.jpg', precio: 45.5 },
    { nombre: 'Monitor LG 14', descripcion: 'Monitor LED Full HD, panel IPS', img: 'img/producto02.jpg', precio: 99 },
    { nombre: 'Teclado Mecanico RGB', descripcion: 'Switches mecanicos, retroiluminacion RGB', img: 'img/teclado_gamer.jpg', precio: 35 },
    { nombre: 'Mouse Gamer Wireless', descripcion: 'Mouse inalambrico ergonomico, sensor optico', img: 'img/mouse_gamer.jpg', precio: 25 },
    { nombre: 'Auriculares Gamer', descripcion: 'Auriculares over-ear con microfono', img: 'img/auriculares_gamer.jpg', precio: 55 },
    { nombre: 'Joystick Gamer', descripcion: 'Control inalambrico, compatible con PC y consolas', img: 'img/joystick_gamer.jpg', precio: 40 },
  ];

  carrito: ItemCarrito[] = [];

  agregarAlCarrito(producto: Producto) {
    const existe = this.carrito.find(item => item.producto.nombre === producto.nombre);
    if (!existe) {
      this.carrito.push({ producto, cantidad: 1 });
    }
  }

  eliminarDelCarrito(item: ItemCarrito) {
    this.carrito = this.carrito.filter(i => i.producto.nombre !== item.producto.nombre);
  }

  estaEnCarrito(producto: Producto): boolean {
    return this.carrito.some(item => item.producto.nombre === producto.nombre);
  }

  aumentarCantidad(item: ItemCarrito) {
    item.cantidad++;
  }

  disminuirCantidad(item: ItemCarrito) {
    if (item.cantidad > 1) {
      item.cantidad--;
    }
  }

  totalCarrito(): number {
    return this.carrito.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0);
  }

  cantidadTotalItems(): number {
    return this.carrito.reduce((sum, item) => sum + item.cantidad, 0);
  }
}
