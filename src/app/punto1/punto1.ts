import { Component } from '@angular/core';

@Component({
  selector: 'app-punto1',
  imports: [],
  templateUrl: './punto1.html',
  styleUrl: './punto1.css',
})
export class Punto1 {

  eventos = [
    { nombre: 'The Game Awards', descripcion: 'Se entrega premios a los mejores juegos del año en diversas categorias.', img: 'img/Gaming Awards.webp' },
    { nombre: 'League of Legends Championship Series', descripcion: 'La liga mas importante de League of Legends', img: 'img/League of Legends Championship.webp' },
    { nombre: 'Steam Autumn Sale', descripcion: 'Gran rebaja de miles de juegos, una de las mas esperadas por la comunidad gamer', img: 'img/Steam Autumn Sale.webp' },
    { nombre: 'Valorant Champions', descripcion: 'Valorant Champions es un evento anual organizado por Riot Games para celebrar sus franquicias de videojuegos', img: 'img/Valorant Champions.webp' },
  ];

  indiceActual = 0;

  adelantar() {
    this.indiceActual = (this.indiceActual + 1) % this.eventos.length;
  }

  retrasar() {
    this.indiceActual = (this.indiceActual - 1 + this.eventos.length) % this.eventos.length;
  }

}
