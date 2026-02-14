import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SITE_INDEX, SiteItem } from '../app/data/site-index';

export type SearchFilters = {
  type?: 'todos' | 'pagina' | 'seccion';
  section?: 'todas' | string;
};

// ANALOGÍA: El Bibliotecario Experto.
// Este servicio es como pedirle un libro a un bibliotecario. Tú le das el título (query) y él busca en los estantes.

@Injectable({ providedIn: 'root' })
export class SearchApi {

  // Simula una API real (retorna Observable y tiene “latencia”).
  // ANALOGÍA: search() es cuando le preguntas al bibliotecario.
  // Observable<SiteItem[]> es la promesa del bibliotecario: "Espera, voy a buscar y te traeré los resultados".
  search(query: string, filters: SearchFilters): Observable<SiteItem[]> {
    const q = (query || '').trim().toLowerCase();

    let data = [...SITE_INDEX]; // Copia del catálogo completo de libros.

    // 1) Búsqueda simple (palabras clave)
    // El bibliotecario revisa título, descripción y palabras clave de cada libro.
    if (q.length > 0) {
      data = data.filter(item => {
        const haystack =
          (item.title + ' ' + item.description + ' ' + item.keywords.join(' '))
            .toLowerCase();
        return haystack.includes(q);
      });
    }

    // 2) Búsqueda avanzada (filtros)
    // Si pediste solo novelas (tipo) o de una sección específica, el bibliotecario filtra los resultados.
    if (filters.type && filters.type !== 'todos') {
      data = data.filter(item => item.type === filters.type);
    }

    if (filters.section && filters.section !== 'todas') {
      data = data.filter(item => item.section === filters.section);
    }

    // “Latencia” simulada para que entiendan el concepto de API
    // ANALOGÍA: delay(200) son los 200 milisegundos que tarda el bibliotecario caminando hacia el estante.
    return of(data).pipe(delay(200));
  }

  // Para llenar dropdown de secciones (filtro avanzado)
  getSections(): string[] {
    const set = new Set(SITE_INDEX.map(x => x.section));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }
}
