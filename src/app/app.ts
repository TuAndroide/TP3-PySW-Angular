import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TP3-PySW');

  navLinks = [
    { path: '/punto1', label: 'Eventos' },
    { path: '/punto2', label: 'Productos'},
    { path: '/punto3', label: 'Memoria'},
    { path: '/punto4', label: 'Inscripciones'},
  ];
}
