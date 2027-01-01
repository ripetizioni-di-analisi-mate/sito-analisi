// Le iscrizioni continuano a usare lo stesso servizio italiano.
import { FILE_GRUPPI } from '../data/gruppi';

const errores: Record<string, string> = {
  'Scegli il corso.': 'Wähle einen Kurs aus.',
  'Scrivi nome e cognome.': 'Gib deinen Vor- und Nachnamen ein.',
  'Scrivi un indirizzo email valido.': 'Gib eine gültige E-Mail-Adresse ein.',
  'Scrivi un numero di telefono valido.': 'Gib eine gültige Telefonnummer ein.',
  'Troppe iscrizioni da questa connessione oggi. Riprova domani o scrivimi su WhatsApp.': 'Heute gab es zu viele Anmeldungen über diese Verbindung. Versuche es morgen erneut oder schreib mir auf WhatsApp.',
  'Iscrizione non trovata.': 'Anmeldung nicht gefunden.',
  'Si possono inviare PDF e foto (JPG, PNG, WEBP).': 'Du kannst PDFs und Fotos (JPG, PNG oder WEBP) hochladen.',
  'Il file supera gli 8 MB.': 'Die Datei ist größer als 8 MB.',
  'Il file è vuoto o supera gli 8 MB.': 'Die Datei ist leer oder größer als 8 MB.',
  [`Si possono inviare al massimo ${FILE_GRUPPI.maxFile} file.`]: `Du kannst bis zu ${FILE_GRUPPI.maxFile} Dateien hochladen.`,
};

export function errorGrupo(mensaje?: string): string {
  return mensaje && Object.hasOwn(errores, mensaje) ? errores[mensaje] : 'Anfrage fehlgeschlagen. Bitte versuche es später erneut.';
}

export function errorArchivo(error: unknown, archivo: File): string {
  const mensaje = error instanceof Error ? error.message : '';
  if (mensaje.endsWith(' supera gli 8 MB.')) return `„${archivo.name}“ ist größer als 8 MB.`;
  if (mensaje.endsWith(' non è stato inviato.')) return `„${archivo.name}“ konnte nicht hochgeladen werden.`;
  return `„${archivo.name}“. ${errorGrupo(mensaje)}`;
}
