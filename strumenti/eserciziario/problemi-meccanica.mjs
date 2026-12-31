// In Meccanica razionale il risultato riporta prima la soluzione in funzione dei dati.
// Nelle guide compare già prima della sostituzione numerica.
import { problemi as serieFisiche } from './problemi-fisica.mjs';
function risposta(simbolo, formula, valore, unita, traccia) {
  if (!Number.isFinite(valore)) throw Error('Risultato non finito per '+simbolo);
  const x = Number(valore.toPrecision(13));
  const e = Math.abs(x) < 0.01 && x !== 0 ? Math.floor(Math.log10(Math.abs(x))) : 0;
  const mantissa = x / (10**e);
  const arrotondato = Math.sign(mantissa)*Math.round(Math.abs(mantissa)*100+1e-10)/100;
  const segno = Math.abs(mantissa-arrotondato)<1e-11 ? '=' : '\\simeq ';
  const cifre = (Number.isInteger(arrotondato) && segno==='=' ? String(arrotondato) : arrotondato.toFixed(2)).replace('.','{,}');
  const risultato = simbolo + segno + cifre + (e ? '\\cdot10^{'+e+'}' : '') + unita;
  return traccia ? '\\begin{gathered}'+simbolo+'='+formula+'\\\\'+risultato+'\\end{gathered}' : risultato;
}
export function problemi(banca) {
  return serieFisiche(banca, {risposta});
}
