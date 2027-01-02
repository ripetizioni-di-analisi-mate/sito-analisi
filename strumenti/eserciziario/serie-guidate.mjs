// Una riga di dati per traccia. La nona è riservata alla guida, con la stessa
// notazione e le stesse unità di misura delle otto tracce per lo studio.
const t = String.raw;
const numero = x => {
  if (!Number.isFinite(x)) throw Error('Valore non finito');
  const v = Number(x.toPrecision(12));
  if (v !== 0 && (Math.abs(v) < 0.0001 || Math.abs(v) >= 1e9)) {
    const [m, e] = v.toExponential().split('e');
    return m.replace('.', '{,}') + t`\cdot 10^{${Number(e)}}`;
  }
  return String(v).replace('.', '{,}');
};
function unita(u) {
  if (!u) return '';
  if (u === '%') return t`\,\%`;
  if (u === '°') return t`^\circ`;
  if (u === '°C') return t`\,{}^\circ\mathrm{C}`;
  return t`\,\mathrm{${u}}`;
}
function dati(campi, valori) {
  const parti = campi.map(([x,u],j) => x + '=' + numero(valori[j]) + unita(u));
  const righe = [];
  for (let i=0; i<parti.length; i+=2) righe.push(parti.slice(i,i+2).join(t`,\quad `));
  return righe.length === 1 ? righe[0] : t`\begin{gathered}${righe.join(t`\\`)}\end{gathered}`;
}
export function serieGuidate(b) {
  function s(l, domanda, ingressi, caso, uscita, calcola, formula, nota, figura) {
    const campi = ingressi.trim().split(/\s+/).map(c=>c.split(':'));
    const [y, u] = uscita.split(':');
    if (figura) b.schema(figura);
    b.gruppo(domanda);
    const visti = new Set();
    for (let i=0;i<(nota ? 9 : 8);i++) {
      const v = caso(i);
      if (v.length!==campi.length) throw Error('Dati incompleti: '+domanda);
      const testo = dati(campi, v);
      if (visti.has(testo)) throw Error('Dati ripetuti: '+testo+' '+domanda);
      visti.add(testo);
      const r = calcola(...v);
      if (!Number.isFinite(r)) throw Error('Risultato non finito: '+domanda);
      const a = Math.abs(r) < 1e-3 || Math.abs(r) >= 1e7 ? Number(r.toPrecision(5)) : Number(r.toFixed(4));
      const esatto = Math.abs(a-r) <= 1e-11*Math.max(Math.abs(r),1e-10);
      const esito = y + (esatto ? '=' : t`\simeq `) + numero(a) + unita(u);
      if (i<8) b.es(l,testo,esito);
      else {
        const letterale = formula.replace(/@(\d+)/g,(_,n)=>campi[n-1][0]);
        const valori = formula.replace(/@(\d+)/g,(_,n,pos)=>{
          // Nelle funzioni trigonometriche va indicato se l'angolo è in gradi.
          const gradi = campi[n-1][1]==='°' && /\\(?:sin|cos|tan)\s*(?:\\left)?\(\s*$/.test(formula.slice(0,pos));
          const num = numero(v[n-1]) + (gradi ? unita('°') : '');
          return v[n-1]<0 || num.includes('cdot') ? '('+num+')' : num;
        });
        const passi = [testo, y+'='+letterale, y+'='+(u ? t`\left(${valori}\right)` : valori)+unita(u), esito];
        b.guida(domanda,passi,nota);
      }
    }
  }
  return {parte:b.parte, s};
}
