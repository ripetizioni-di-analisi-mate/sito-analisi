const sezioni = {
  'Ingegneria': ['Engineering', 'Ingeniería'], 'Economia': ['Economics', 'Economía'],
  'Economia in Cattolica': ['Economics at Università Cattolica', 'Economía en la Università Cattolica'],
  'Matematica di base': ['Basic mathematics', 'Matemáticas básicas'],
  'Ragionamento, problemi e comprensione': ['Reasoning, problem solving and comprehension', 'Razonamiento, problemas y comprensión'],
  'Comprensione del testo': ['Reading comprehension', 'Comprensión lectora'],
  'Comprensione verbale': ['Reading comprehension', 'Comprensión verbal'],
  'Matematica': ['Mathematics', 'Matemáticas'], 'Fisica': ['Physics', 'Física'],
  'Chimica': ['Chemistry', 'Química'], 'Biologia': ['Biology', 'Biología'],
  'Scienze della Terra': ['Earth science', 'Ciencias de la Tierra'],
  'Scienze': ['Science', 'Ciencias'], 'Logica': ['Logic', 'Lógica'], 'Inglese': ['English', 'Inglés'],
};
export function sezioneTest(titolo, lingua) {
  return lingua === 'it' ? titolo : sezioni[titolo]?.[lingua === 'es' ? 1 : 0] ?? titolo;
}
export function testiTest(lingua) {
  return (it, en, es) => lingua === 'en' ? en : lingua === 'es' ? es : it;
}
