// In Meccanica razionale il risultato riporta prima la soluzione in funzione dei dati.
// Nelle guide compare già prima della sostituzione numerica.
import { problemi as serieFisiche } from './problemi-fisica.mjs';
function risposta(simbolo, formula, valore, unita, traccia, cifreMinime = 0) {
  if (!Number.isFinite(valore)) throw Error('Risultato non finito per '+simbolo);
  const x = Number(valore.toPrecision(13));
  const tre = cifreMinime === 3;
  const abs = Math.abs(tre ? Number(x.toPrecision(3)) : x);
  const e = abs && (abs < 0.01 || (tre && abs>=1000)) ? Math.floor(Math.log10(abs)) : 0;
  const mantissa = x / (10**e);
  const decimali = cifreMinime && mantissa
    ? Math.max(tre ? 0 : 2, cifreMinime - 1 - Math.floor(Math.log10(abs)) + e)
    : 2;
  const scala = 10 ** decimali;
  const arrotondato = Math.sign(mantissa)*Math.round(Math.abs(mantissa)*scala+1e-10)/scala;
  const segno = Math.abs(mantissa-arrotondato)<1e-11 ? '=' : '\\simeq ';
  const cifre = (Number.isInteger(arrotondato) && segno==='=' ? String(arrotondato) : arrotondato.toFixed(decimali)).replace('.','{,}');
  const risultato = simbolo + segno + cifre + (e ? '\\cdot10^{'+e+'}' : '') + unita;
  return traccia ? '\\begin{gathered}'+simbolo+'='+formula+'\\\\'+risultato+'\\end{gathered}' : risultato;
}
export function problemi(banca) {
  return serieFisiche(banca, {risposta});
}

// Le rotazioni, le frecce in metri e le energie in kN m possono essere molto piccole.
// Conservare quattro cifre significative anche se le prime cifre decimali sono zeri.
export function problemiStrutture(banca) {
  return serieFisiche(banca, {risposta: (...args) => risposta(...args, 4)});
}

export function problemiIdraulica(banca) {
  return serieFisiche(banca, {risposta: (...args) => risposta(...args, 3)});
}
