// Sorgenti comuni alle tre edizioni. La numerazione riparte a ogni capitolo.
// Le formule sono condivise, il testo in lingua si specifica con [it, en, es] o "it|en|es".
export function compilaBanca(scrivi, lingua = 'it') {
  const indice = ['it', 'en', 'es'].indexOf(lingua);
  if (indice < 0) throw new Error('Lingua sconosciuta: ' + lingua);
  const paragrafi = [];
  let p, g, n = 0;
  function localizza(valore) {
    const v = Array.isArray(valore) ? valore : valore.split(/\|(?=(?:[^$]*\$[^$]*\$)*[^$]*$)/);
    if (v.length !== 3 || v.some(s => typeof s !== 'string' || !s.trim())) {
      throw new Error('Traduzione incompleta: ' + valore);
    }
    return v[indice].trim();
  }
  function formula(valore) {
    const s = Array.isArray(valore) ? localizza(valore) : String(valore).trim();
    if (!s || /\$|undefined|NaN|\[object Object\]/.test(s)) throw new Error('Formula non valida: ' + s);
    return s;
  }
  scrivi({
    parte(slug, titolo, teoria) {
      p = { slug, titolo: localizza(titolo), teoria, scheda: null, gruppi: [], guide: [] };
      paragrafi.push(p);
      g = undefined;
    },
    guida(domanda, passaggi, spiegazione) {
      p.guide.push({ domanda: localizza(domanda), passaggi: passaggi.map(formula), spiegazione: localizza(spiegazione) });
    },
    gruppo(consegna) {
      g = { consegna: localizza(consegna), esercizi: [] };
      p.gruppi.push(g);
    },
    es(l, t, r) {
      if (![1, 2, 3].includes(l)) throw new Error('Livello errato: ' + l);
      g.esercizi.push({ n: ++n, l, t: '$$' + formula(t) + '$$', r: formula(r) });
    },
  });
  const unici = new Set();
  for (const parte of paragrafi) {
    if (!/^[a-z0-9-]+$/.test(parte.slug) || unici.has(parte.slug) || !parte.teoria?.length ||
        parte.guide.length !== 2 || !parte.gruppi.length || parte.gruppi.some(gr => !gr.esercizi.length)) {
      throw new Error('Parte incompleta o duplicata: ' + parte.slug);
    }
    unici.add(parte.slug);
  }
  if (paragrafi.length < 2) throw new Error('Capitolo incompleto');
  return { paragrafi };
}
