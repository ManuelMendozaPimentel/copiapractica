import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

/**
 * 🎓 TIPOS DE DATOS (Types)
 * -----------------------------------------------------------------------------------------
 * En TypeScript, definimos "formas" para nuestros datos. Es como tener moldes para galletas:
 * aseguramos que todos los objetos tengan la estructura correcta antes de usarlos.
 */

// 1. Molde para los datos que el usuario envía en el formulario.
export type ContactPayload = {
  nombre: string;
  correo: string;
  confirmarCorreo: string;
  mensaje: string;
  respuesta: string;
};

// 2. Molde para la lista de errores (como una libreta de notas donde apuntamos qué salió mal).
// Record<string, string> significa: "Un objeto donde las llaves son texto y los valores son texto".
export type ApiFieldErrors = Record<string, string>;

// 3. Moldes para la respuesta del servidor (API).
// Usamos dos tipos para ser muy claros: o sale BIEN (Ok) o sale MAL (Fail).

export type ApiResponseOk = {
  ok: true;           // ✅ Semáforo verde
  message: string;    // Mensaje de éxito
};

export type ApiResponseFail = {
  ok: false;          // ❌ Semáforo rojo
  message: string;    // Mensaje general de error
  fieldErrors: ApiFieldErrors; // Detalles del error por campo
};

// Unimos los dos posibles resultados en uno solo.
// El servidor responderá con UNO de estos dos.
export type ApiResponse = ApiResponseOk | ApiResponseFail;

/**
 * 🎓 SERVICIO (Service)
 * -----------------------------------------------------------------------------------------
 * @Injectable({ providedIn: 'root' })
 *
 * Un servicio es como un "experto contratado" que sabe hacer una tarea específica
 * (en este caso, hablar con el servidor).
 *
 * 'providedIn: root' significa que este experto está disponible para TODA la aplicación.
 * No necesitamos contratar uno nuevo para cada página; usamos el mismo (Singleton).
 */
@Injectable({ providedIn: 'root' })
export class ContactoApi {
  // Simulación de base de datos de correos ya registrados.
  // Set es como una bolsa donde no se permiten elementos repetidos.
  private emailsUsados = new Set<string>([
    'test@correo.com',
    'demo@utcv.edu.mx',
  ]);

  // Expresión regular (Regex): Es como un escáner muy estricto que revisa
  // si el texto tiene forma de correo (algo @ algo . algo).
  private emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  // AS-123@123.qw

  /**
   * 📤 MÉTODO SUBMIT (Enviar)
   * ---------------------------------------------------------------------------------------
   * Este método simula el envío de datos al servidor.
   *
   * @param payload Los datos del formulario (el paquete a enviar).
   * @returns Observable<ApiResponse>
   *
   * 🎓 ANALOGÍA DEL OBSERVABLE:
   * Imagina que pides una pizza. No te la dan al instante.
   * Te dan un "ticket" (Observable). Tú te sientas a esperar (subscribe).
   * Cuando la pizza está lista, te avisan (next) o te dicen que se quemó (error).
   */
  submit(payload: ContactPayload): Observable<ApiResponse> {
    console.log('[API] submit() payload recibido:', payload);

    // 1. Validación en el Servidor (BackEnd Simulado)
    // Aunque validemos en el HTML (FrontEnd), SIEMPRE debemos validar en el servidor.
    // El usuario podría trucar el HTML, pero no puede trucar nuestro servidor.

    const errors: ApiFieldErrors = {};

    // Limpiamos los datos (quitamos espacios al inicio y final)
    const nombre = (payload.nombre ?? '').trim();
    const correo = (payload.correo ?? '').trim().toLowerCase();
    const confirmarCorreo = (payload.confirmarCorreo ?? '').trim().toLowerCase();
    const mensaje = (payload.mensaje ?? '').trim();
    const respuesta = (payload.respuesta ?? '').trim();

    // --- REGLAS DE NEGOCIO ---

    // A) Campos obligatorios
    if (!nombre) errors['nombre'] = 'El nombre es obligatorio (BackEnd).';
    if (!correo) errors['correo'] = 'El correo es obligatorio (BackEnd).';
    if (!confirmarCorreo) errors['confirmarCorreo'] = 'Confirma tu correo (BackEnd).';
    if (!mensaje) errors['mensaje'] = 'El mensaje es obligatorio (BackEnd).';
    if (!respuesta) errors['respuesta'] = 'La verificación humana es obligatoria (BackEnd).';

    // B) Formato de correo
    if (correo && !this.emailRegex.test(correo)) {
      errors['correo'] = 'Formato de correo inválido (BackEnd).';
    }
    if (confirmarCorreo && !this.emailRegex.test(confirmarCorreo)) {
      errors['confirmarCorreo'] = 'Formato de correo inválido (BackEnd).';
    }

    // C) Coherencia (Los correos deben ser iguales)
    if (correo && confirmarCorreo && correo !== confirmarCorreo) {
      errors['confirmarCorreo'] = 'Los correos no coinciden (BackEnd).';
    }

    // D) Longitud del mensaje
    if (mensaje) {
      if (mensaje.length < 10) errors['mensaje'] = 'El mensaje debe tener al menos 10 caracteres (BackEnd).';
      if (mensaje.length > 500) errors['mensaje'] = 'El mensaje no debe superar 500 caracteres (BackEnd).';
    }

    // E) Dato único (Simulación de "Este correo ya existe")
    if (correo && this.emailsUsados.has(correo)) {
      errors['correo'] = 'Este correo ya fue utilizado (BackEnd).';
    }

    // F) Verificación humana (Captcha simple)
    if (respuesta && respuesta !== '7') {
      errors['respuesta'] = 'Verificación humana incorrecta (BackEnd).';
    }

    // --- RESPUESTA ---

    // Si la libreta de errores NO está vacía, fallamos.
    if (Object.keys(errors).length > 0) {
      const fail: ApiResponseFail = {
        ok: false,
        message: 'No se pudo enviar. Revisa los campos marcados.',
        fieldErrors: errors,
      };

      console.log('[API] Respuesta FAIL:', fail);
      // 'of(fail)' crea un Observable inmediato con el error.
      // 'pipe(delay(400))' simula que el servidor tarda 400ms en responder (latencia).
      return of(fail).pipe(delay(400));
    }

    // Si todo está bien:
    this.emailsUsados.add(correo); // Guardamos el correo para que no se use de nuevo

    const ok: ApiResponseOk = {
      ok: true,
      message: 'Mensaje enviado correctamente (BackEnd).',
    };

    console.log('[API] Respuesta OK:', ok);
    return of(ok).pipe(delay(400));
  }
}
