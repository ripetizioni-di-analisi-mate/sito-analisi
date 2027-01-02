// Le iscrizioni continuano a usare lo stesso servizio italiano.
import { FILE_GRUPPI } from '../data/gruppi';

const errori: Record<string, string> = {
  'Scegli il corso.': 'Choisis un cours.',
  'Scrivi nome e cognome.': 'Indique ton prénom et ton nom.',
  'Scrivi un indirizzo email valido.': 'Indique une adresse e-mail valide.',
  'Scrivi un numero di telefono valido.': 'Indique un numéro de téléphone valide.',
  'Troppe iscrizioni da questa connessione oggi. Riprova domani o scrivimi su WhatsApp.': 'Trop d’inscriptions ont été envoyées depuis cette connexion aujourd’hui. Réessaie demain ou écris-moi sur WhatsApp.',
  'Iscrizione non trovata.': 'Inscription introuvable.',
  'Si possono inviare PDF e foto (JPG, PNG, WEBP).': 'Tu peux envoyer des PDF et des photos (JPG, PNG ou WEBP).',
  'Il file supera gli 8 MB.': 'Le fichier dépasse 8 Mo.',
  'Il file è vuoto o supera gli 8 MB.': 'Le fichier est vide ou dépasse 8 Mo.',
  [`Si possono inviare al massimo ${FILE_GRUPPI.maxFile} file.`]: `Tu peux envoyer jusqu’à ${FILE_GRUPPI.maxFile} fichiers.`,
};

export function errorGrupo(messaggio?: string): string {
  return messaggio && Object.hasOwn(errori, messaggio) ? errori[messaggio] : 'La demande a échoué. Réessaie plus tard.';
}

export function errorArchivo(error: unknown, file: File): string {
  const messaggio = error instanceof Error ? error.message : '';
  if (messaggio.endsWith(' supera gli 8 MB.')) return `Le fichier « ${file.name} » dépasse 8 Mo.`;
  if (messaggio.endsWith(' non è stato inviato.')) return `Impossible d’envoyer le fichier « ${file.name} ».`;
  return `« ${file.name} » · ${errorGrupo(messaggio)}`;
}
