import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { ElementosSitio } from './pages/elementos-sitio/elementos-sitio';
import { Menu } from './pages/menu/menu';
import { Breadcrumbs } from './pages/breadcrumbs/breadcrumbs';
import { MapaSitio } from './pages/mapa-sitio/mapa-sitio';
import { Busqueda } from './pages/busqueda/busqueda';
import { Contacto } from './pages/contacto/contacto';
import { Error404 } from './pages/error-404/error-404';



// ANALOGÍA: El GPS o Mapa de Carreteras.
// Este archivo define los destinos posibles. Cuando el usuario quiere ir a un lugar, este mapa le dice qué componente cargar.

export const routes: Routes = [
    // Si la dirección está vacía (inicio), carga el componente Inicio.
    { path: "", component: Inicio, pathMatch: 'full' },
    // Si vas a 'elementos-sitio', carga ese componente.
    { path: "elementos-sitio", component: ElementosSitio },
    { path: "menu", component: Menu },
    { path: "breadcrumbs", component: Breadcrumbs },
    { path: "mapa-sitio", component: MapaSitio },
    { path: "busqueda", component: Busqueda },
    { path: "contacto", component: Contacto },
    // El comodín '**' es como "Cualquier camino no registrado". Si te pierdes, te lleva a la página de Error 404.
    { path: "**", component: Error404 }
];
