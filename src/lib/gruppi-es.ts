// Mensajes de la interfaz para /es/corsi-di-gruppo. La inscripción usa el servicio italiano.
import { FILE_GRUPPI } from '../data/gruppi';

const errores: Record<string, string> = {
  'Scegli il corso.': 'Elige un curso.',
  'Scrivi nome e cognome.': 'Escribe tu nombre y tus apellidos.',
  'Scrivi un indirizzo email valido.': 'Escribe una dirección de correo electrónico válida.',
  'Scrivi un numero di telefono valido.': 'Escribe un número de teléfono válido.',
  'Troppe iscrizioni da questa connessione oggi. Riprova domani o scrivimi su WhatsApp.': 'Se han realizado demasiadas inscripciones desde esta conexión hoy. Vuelve a intentarlo mañana o escríbeme por WhatsApp.',
  'Iscrizione non trovata.': 'No se ha encontrado la inscripción.',
  'Si possono inviare PDF e foto (JPG, PNG, WEBP).': 'Puedes enviar archivos PDF y fotos (JPG, PNG o WEBP).',
  'Il file supera gli 8 MB.': 'El archivo supera los 8 MB.',
  'Il file è vuoto o supera gli 8 MB.': 'El archivo está vacío o supera los 8 MB.',
  [`Si possono inviare al massimo ${FILE_GRUPPI.maxFile} file.`]: `Puedes enviar un máximo de ${FILE_GRUPPI.maxFile} archivos.`,
};

export function errorGrupo(mensaje?: string): string {
  return mensaje && Object.hasOwn(errores, mensaje) ? errores[mensaje] : 'No se ha podido completar la operación. Vuelve a intentarlo en unos instantes.';
}

export function errorArchivo(error: unknown, archivo: File): string {
  const mensaje = error instanceof Error ? error.message : '';
  if (mensaje.endsWith(' supera gli 8 MB.')) return `«${archivo.name}» supera los 8 MB.`;
  if (mensaje.endsWith(' non è stato inviato.')) return `No se ha podido enviar «${archivo.name}».`;
  return `«${archivo.name}». ${errorGrupo(mensaje)}`;
}
