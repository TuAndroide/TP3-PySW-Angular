import { Component, ChangeDetectorRef } from '@angular/core';

interface Carta {
  id: number;
  icono: string;
  descubierta: boolean;
  emparejada: boolean;
}

@Component({
  selector: 'app-punto3',
  imports: [],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 {

  iconos: string[] = ['🎮', '🕹️', '🎧', '💻', '🖱️', '⌨️'];

  tablero: Carta[] = [];
  intentosMaximos = 10;
  intentosRestantes = 10;
  juegoIniciado = false;
  juegoTerminado = false;
  victoria = false;
  esperandoIntento = false;   // true cuando el jugador presiono INTENTAR y puede voltear cartas
  cartasVolteadas: Carta[] = [];
  bloqueado = false;          // bloquea clics mientras se evalua una pareja
  mensaje = '';

  constructor(private cdr: ChangeDetectorRef) {
    this.prepararTablero();
  }

  prepararTablero() {
    const parejas = [...this.iconos, ...this.iconos];
    this.tablero = this.mezclar(parejas).map((icono, index) => ({
      id: index,
      icono,
      descubierta: false,
      emparejada: false,
    }));
  }

  mezclar(arr: string[]): string[] {
    const copia = [...arr];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  iniciar() {
    this.prepararTablero();
    this.intentosRestantes = this.intentosMaximos;
    this.juegoIniciado = true;
    this.juegoTerminado = false;
    this.victoria = false;
    this.esperandoIntento = false;
    this.cartasVolteadas = [];
    this.bloqueado = false;
    this.mensaje = 'Presiona INTENTAR para voltear dos cartas.';
  }

  reiniciar() {
    this.juegoIniciado = false;
    this.juegoTerminado = false;
    this.victoria = false;
    this.esperandoIntento = false;
    this.cartasVolteadas = [];
    this.bloqueado = false;
    this.mensaje = '';
    this.prepararTablero();
    this.intentosRestantes = this.intentosMaximos;
  }

  intentar() {
    if (!this.juegoIniciado || this.juegoTerminado || this.esperandoIntento) return;
    this.esperandoIntento = true;
    this.cartasVolteadas = [];
    this.mensaje = 'Voltea dos cartas.';
  }

  voltearCarta(carta: Carta) {
    if (
      !this.esperandoIntento ||
      this.bloqueado ||
      carta.descubierta ||
      carta.emparejada ||
      this.cartasVolteadas.length >= 2
    ) {
      return;
    }

    carta.descubierta = true;
    this.cartasVolteadas.push(carta);

    if (this.cartasVolteadas.length === 2) {
      this.bloqueado = true;
      this.evaluarPareja();
    }
  }

  evaluarPareja() {
    const [c1, c2] = this.cartasVolteadas;

    if (c1.icono === c2.icono) {
      // Coincidencia
      c1.emparejada = true;
      c2.emparejada = true;
      this.mensaje = '¡Coincidencia! 🎉';
      this.esperandoIntento = false;
      this.bloqueado = false;
      this.cartasVolteadas = [];
      this.verificarVictoria();
    } else {
      // Fallo
      this.mensaje = 'No coinciden... 😔';
      this.intentosRestantes--;

      setTimeout(() => {
        c1.descubierta = false;
        c2.descubierta = false;
        this.esperandoIntento = false;
        this.bloqueado = false;
        this.cartasVolteadas = [];

        if (this.intentosRestantes <= 0) {
          this.juegoTerminado = true;
          this.victoria = false;
          this.mensaje = '¡Sin intentos! Perdiste. 💀';
        } else {
          this.mensaje = 'Presiona INTENTAR para voltear dos cartas.';
        }
        this.cdr.detectChanges();
      }, 1000);
    }
  }

  verificarVictoria() {
    if (this.tablero.every(c => c.emparejada)) {
      this.juegoTerminado = true;
      this.victoria = true;
      this.mensaje = '¡Ganaste! Descubriste todas las parejas. 🏆';
    }
  }
}
