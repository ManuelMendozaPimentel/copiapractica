import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

// ANALOGÍA: El Manual de Instrucciones o Configuración de Fábrica.
// Aquí se definen las reglas generales de cómo debe comportarse la aplicación antes de arrancar.

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), // "Usa este mapa (routes) para navegar".
    provideClientHydration(withEventReplay()) // Reglas para mejorar el rendimiento al cargar.
  ]
};
