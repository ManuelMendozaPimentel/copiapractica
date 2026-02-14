import { Component, signal } from '@angular/core';
import { Layout } from './layout/layout';
// ANALOGÍA: El Director de la Orquesta o la Entrada Principal del Edificio.
// Este archivo es el punto de partida. Imagina que 'App' es el director que da la señal para que empiece el concierto.
// O la recepción de un edificio desde donde te dirigen a las diferentes oficinas (rutas).

@Component({
  selector: 'app-root', // El nombre clave para llamar al director. En el HTML se usa <app-root></app-root>.
  imports: [Layout], // Las herramientas o asistentes que el director necesita (en este caso, el diseño base).
  templateUrl: './app.html', // La partitura visual que sigue el director.
  styleUrl: './app.css' // La vestimenta o estilo visual del director.
})
export class App {
  // Aquí se definen las variables o el "estado de ánimo" del director.
  protected readonly title = signal('sitio-estructura');
}
