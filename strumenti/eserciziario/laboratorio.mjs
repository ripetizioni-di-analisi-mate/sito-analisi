// Verso le prove di ingresso: tre serie di otto casi per ciascun obiettivo.
// Un caso ulteriore, distinto dalle tracce, è usato esclusivamente nella guida.
export function laboratorio(b) {
  function serie(livello, consegna, crea, spiegazione, schema) {
    if (schema) b.schema(schema)
    b.gruppo(consegna)
    const visti = new Set()
    for (let i=0; i<(spiegazione?9:8); i++) {
      const [dati, risposta, ...passi] = crea(i)
      const chiave = JSON.stringify(dati)
      if (!dati || !risposta || visti.has(chiave)) throw Error('Caso mancante o ripetuto: '+chiave+' '+consegna)
      visti.add(chiave)
      if (i<8) b.es(livello,dati,risposta)
      else {
        if (!passi.length) throw Error('Passaggi della guida mancanti: '+consegna)
        b.guida(consegna,[dati,...passi,risposta],spiegazione)
      }
    }
  }
  function frazione(n,d) {
    if (!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||!d) throw Error('Frazione non valida')
    const mcd=(a,b)=>b?mcd(b,a%b):a
    const f=mcd(Math.abs(n),Math.abs(d))*Math.sign(d)
    return d===f ? String(n/f) : (n/f<0?'-':'')+String.raw`\frac{${Math.abs(n/f)}}{${d/f}}`
  }
  const dec=x=> {
    if (!Number.isFinite(x)||Math.abs(x-Number(x.toFixed(7)))>1e-10) throw Error('Valore da arrotondare esplicitamente: '+x)
    return String(Number(x.toFixed(7))).replace('.','{,}')
  }
  const segno=x=>x<0?dec(x):'+'+dec(x)
  const righe=(...xs)=>String.raw`\begin{gathered}${xs.join(String.raw`\\`)}\end{gathered}`
  return {parte:b.parte,serie,frazione,dec,segno,righe}
}
