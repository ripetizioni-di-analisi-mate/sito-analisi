// Le due lingue condividono numeri, formule, ordine, chiavi e livelli con l'originale.
// Ogni @ nelle consegne e nelle tracce corrisponde a una formula, in ordine.
import testi from '../data/eserciziario-testi.json' with { type: 'json' };

export function testiEserciziario(lingua) {
  const originale = (s) => s;
  if (lingua === 'it') return { titolo: originale, consegna: originale, traccia: originale, formula: originale };
  function traduci(tipo, chiave) {
    const testo = testi[tipo][chiave]?.[lingua];
    if (!testo) throw new Error('Eserciziario: manca ' + lingua + ' per ' + chiave);
    return testo;
  }
  const formula = (s) => s.replace(/\\text\{([^{}]*)\}/g, (comando, testo, posizione) => {
    const chiave = testo.trim();
    if (!/\p{L}/u.test(chiave)) return comando;
    const tende = /^\s*\S+\s*\\to\b/.test(s.slice(posizione + comando.length));
    const valore = lingua === 'en' && chiave === 'per' && tende ? 'as' : traduci('formula', chiave);
    return '\\text{' + testo.replace(chiave, () => valore) + '}';
  });
  const frase = (tipo, s) => {
    const formule = [];
    const chiave = s.replace(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g, (tex) => {
      formule.push(formula(tex));
      return '@';
    });
    const traduzione = /\p{L}/u.test(chiave) ? traduci(tipo, chiave) : chiave;
    if (traduzione.split('@').length !== formule.length + 1) {
      throw new Error('Eserciziario: numero di formule errato in ' + traduzione);
    }
    let i = 0;
    return traduzione.replace(/@/g, () => formule[i++]);
  };
  return {
    titolo: (s) => traduci('titolo', s),
    consegna: (s) => frase('consegna', s),
    traccia: (s) => frase('traccia', s),
    formula,
  };
}
