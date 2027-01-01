const sezioni = {
  'Ingegneria': ['Engineering', 'Ingeniería', 'Ingenieurwissenschaften'], 'Economia': ['Economics', 'Economía', 'Wirtschaftswissenschaften'],
  'Economia in Cattolica': ['Economics at Università Cattolica', 'Economía en la Università Cattolica', 'Wirtschaftswissenschaften an der Università Cattolica'],
  'Matematica di base': ['Basic mathematics', 'Matemáticas básicas', 'Mathematische Grundlagen'],
  'Ragionamento, problemi e comprensione': ['Reasoning, problem solving and comprehension', 'Razonamiento, problemas y comprensión', 'Logisches Denken, Problemlösen und Textverständnis'],
  'Comprensione del testo': ['Reading comprehension', 'Comprensión lectora', 'Leseverständnis'],
  'Comprensione verbale': ['Reading comprehension', 'Comprensión verbal', 'Sprachverständnis'],
  'Matematica': ['Mathematics', 'Matemáticas', 'Mathematik'], 'Fisica': ['Physics', 'Física', 'Physik'],
  'Chimica': ['Chemistry', 'Química', 'Chemie'], 'Biologia': ['Biology', 'Biología', 'Biologie'],
  'Scienze della Terra': ['Earth science', 'Ciencias de la Tierra', 'Geowissenschaften'],
  'Scienze': ['Science', 'Ciencias', 'Naturwissenschaften'], 'Logica': ['Logic', 'Lógica', 'Logik'], 'Inglese': ['English', 'Inglés', 'Englisch'],
};
export function sezioneTest(titolo, lingua) {
  return lingua === 'it' ? titolo : sezioni[titolo]?.[lingua === 'de' ? 2 : lingua === 'es' ? 1 : 0] ?? titolo;
}
export function testiTest(lingua) {
  return (it, en, es, de) => lingua === 'de' ? de : lingua === 'en' ? en : lingua === 'es' ? es : it;
}
