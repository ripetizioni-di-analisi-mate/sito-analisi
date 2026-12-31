// Group course registration continues to use the Italian service.
import { FILE_GRUPPI } from '../data/gruppi';

const errores: Record<string, string> = {
  'Scegli il corso.': 'Choose a course.',
  'Scrivi nome e cognome.': 'Enter your first name and surname.',
  'Scrivi un indirizzo email valido.': 'Enter a valid email address.',
  'Scrivi un numero di telefono valido.': 'Enter a valid phone number.',
  'Troppe iscrizioni da questa connessione oggi. Riprova domani o scrivimi su WhatsApp.': 'Too many registrations from this connection today. Try again tomorrow or message me on WhatsApp.',
  'Iscrizione non trovata.': 'Registration not found.',
  'Si possono inviare PDF e foto (JPG, PNG, WEBP).': 'You can upload PDFs and photos (JPG, PNG or WEBP).',
  'Il file supera gli 8 MB.': 'The file exceeds 8 MB.',
  'Il file è vuoto o supera gli 8 MB.': 'The file is empty or exceeds 8 MB.',
  [`Si possono inviare al massimo ${FILE_GRUPPI.maxFile} file.`]: `You can upload up to ${FILE_GRUPPI.maxFile} files.`,
};

export function errorGrupo(mensaje?: string): string {
  return mensaje && Object.hasOwn(errores, mensaje) ? errores[mensaje] : 'Unable to complete the request. Please try again shortly.';
}

export function errorArchivo(error: unknown, archivo: File): string {
  const mensaje = error instanceof Error ? error.message : '';
  if (mensaje.endsWith(' supera gli 8 MB.')) return `“${archivo.name}” exceeds 8 MB.`;
  if (mensaje.endsWith(' non è stato inviato.')) return `Unable to upload “${archivo.name}”.`;
  return `“${archivo.name}”. ${errorGrupo(mensaje)}`;
}
