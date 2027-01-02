const sezioni = {
  'Ingegneria': ['Engineering', 'Ingeniería', 'Ingenieurwissenschaften', 'Écoles d’ingénieurs'], 'Economia': ['Economics', 'Economía', 'Wirtschaftswissenschaften', 'Économie'],
  'Economia in Cattolica': ['Economics at Università Cattolica', 'Economía en la Università Cattolica', 'Wirtschaftswissenschaften an der Università Cattolica', 'Économie à l’Università Cattolica'],
  'Matematica di base': ['Basic mathematics', 'Matemáticas básicas', 'Mathematische Grundlagen', 'Mathématiques de base'],
  'Ragionamento, problemi e comprensione': ['Reasoning, problem solving and comprehension', 'Razonamiento, problemas y comprensión', 'Logisches Denken, Problemlösen und Textverständnis', 'Raisonnement, résolution de problèmes et compréhension'],
  'Comprensione del testo': ['Reading comprehension', 'Comprensión lectora', 'Leseverständnis', 'Compréhension de texte'],
  'Comprensione verbale': ['Reading comprehension', 'Comprensión verbal', 'Sprachverständnis', 'Compréhension de texte'],
  'Matematica': ['Mathematics', 'Matemáticas', 'Mathematik', 'Mathématiques'], 'Fisica': ['Physics', 'Física', 'Physik', 'Physique'],
  'Chimica': ['Chemistry', 'Química', 'Chemie', 'Chimie'], 'Biologia': ['Biology', 'Biología', 'Biologie', 'Biologie'],
  'Scienze della Terra': ['Earth science', 'Ciencias de la Tierra', 'Geowissenschaften', 'Sciences de la Terre'],
  'Scienze': ['Science', 'Ciencias', 'Naturwissenschaften', 'Sciences'], 'Logica': ['Logic', 'Lógica', 'Logik', 'Logique'], 'Inglese': ['English', 'Inglés', 'Englisch', 'Anglais'],
};
export function sezioneTest(titolo, lingua) {
  return lingua === 'it' ? titolo : sezioni[titolo]?.[lingua === 'fr' ? 3 : lingua === 'de' ? 2 : lingua === 'es' ? 1 : 0] ?? titolo;
}
export function testiTest(lingua) {
  return (it, en, es, de, fr) => lingua === 'fr' ? (fr ?? en) : lingua === 'de' ? de : lingua === 'en' ? en : lingua === 'es' ? es : it;
}
