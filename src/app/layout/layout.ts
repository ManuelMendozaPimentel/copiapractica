import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Breadcrumb } from '../component/shared/breadcrumb/breadcrumb';

// ANALOGÍA: El Marco o Estructura de la Casa.
// El Layout define las paredes comunes, el techo (header) y el suelo (footer) que se ven en todas las habitaciones (páginas).

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, FormsModule, Breadcrumb], // Importa las herramientas necesarias para construir esta estructura.
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class Layout {
  quickQuery = '';

  constructor(private router: Router) { }

  goSearch(): void {
    const q = (this.quickQuery || '').trim();
    // Navega a /busqueda?q=...
    this.router.navigate(['/busqueda'], { queryParams: { q } });
  }
}
