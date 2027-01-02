// Figura «una curva, sei simboli» (::simboli): si sceglie una curva e un simbolo e la figura mostra la regione.
// Modulo puro (niente KaTeX, niente Node): lo usano simboli.mjs a tempo di build, per la figura nello stato
// iniziale, e src/scripts/simboli.ts nel browser, che la ridisegna a ogni scelta.

// sin, des: i due membri in sintassi dei grafici; texSin, texDes: gli stessi in LaTeX; riq: xmin, xmax, ymin, ymax;
// meno, piu: la regione in cui il primo membro è minore o maggiore del secondo.
export const CURVE = [
  { id: 'retta', it: 'Retta', en: 'Line', es: 'Recta', de: 'Gerade', fr: "Droite", sin: 'y', des: 'x+1', texSin: 'y', texDes: 'x + 1', riq: [-4, 4, -4, 4],
    meno: { it: 'i punti sotto la retta', en: 'the points below the line', es: 'los puntos por debajo de la recta', de: 'alle Punkte unterhalb der Geraden', fr: "les points situés sous la droite" }, piu: { it: 'i punti sopra la retta', en: 'the points above the line', es: 'los puntos por encima de la recta', de: 'alle Punkte oberhalb der Geraden', fr: "les points situés au-dessus de la droite" } },
  { id: 'parabola-verticale', it: 'Parabola y = x²', en: 'Parabola y = x²', es: 'Parábola y = x²', de: 'Parabel y = x²', fr: "Parabole y = x²", sin: 'y', des: 'x^2', texSin: 'y', texDes: 'x^2', riq: [-4, 4, -2, 6],
    meno: { it: 'i punti sotto la parabola', en: 'the points below the parabola', es: 'los puntos por debajo de la parábola', de: 'alle Punkte unterhalb der Parabel', fr: "les points situés sous la parabole" }, piu: { it: 'i punti sopra la parabola', en: 'the points above the parabola', es: 'los puntos por encima de la parábola', de: 'alle Punkte oberhalb der Parabel', fr: "les points situés au-dessus de la parabole" } },
  { id: 'parabola-orizzontale', it: 'Parabola x = y²', en: 'Parabola x = y²', es: 'Parábola x = y²', de: 'Parabel x = y²', fr: "Parabole x = y²", sin: 'x', des: 'y^2', texSin: 'x', texDes: 'y^2', riq: [-2, 6, -4, 4],
    meno: { it: 'i punti a sinistra della parabola', en: 'the points to the left of the parabola', es: 'los puntos a la izquierda de la parábola', de: 'alle Punkte links der Parabel', fr: "les points à gauche de la parabole" }, piu: { it: 'i punti a destra della parabola', en: 'the points to the right of the parabola', es: 'los puntos a la derecha de la parábola', de: 'alle Punkte rechts der Parabel', fr: "les points à droite de la parabole" } },
  { id: 'circonferenza', it: 'Circonferenza', en: 'Circle', es: 'Circunferencia', de: 'Kreis', fr: "Cercle", sin: 'x^2+y^2', des: '4', texSin: 'x^2 + y^2', texDes: '4', riq: [-4, 4, -4, 4],
    meno: { it: 'i punti interni alla circonferenza', en: 'the points inside the circle', es: 'los puntos interiores a la circunferencia', de: 'alle Punkte innerhalb des Kreises', fr: "les points à l’intérieur du cercle" }, piu: { it: 'i punti esterni alla circonferenza', en: 'the points outside the circle', es: 'los puntos exteriores a la circunferencia', de: 'alle Punkte außerhalb des Kreises', fr: "les points à l’extérieur du cercle" } },
  { id: 'ellisse', it: 'Ellisse', en: 'Ellipse', es: 'Elipse', de: 'Ellipse', fr: 'Ellipse', sin: '(x-1)^2/4+y^2', des: '1', texSin: '\\dfrac{(x-1)^2}{4} + y^2', texDes: '1', riq: [-3, 5, -4, 4],
    meno: { it: "i punti interni all'ellisse", en: 'the points inside the ellipse', es: 'los puntos interiores a la elipse', de: 'alle Punkte innerhalb der Ellipse', fr: "les points à l’intérieur de l’ellipse" }, piu: { it: "i punti esterni all'ellisse", en: 'the points outside the ellipse', es: 'los puntos exteriores a la elipse', de: 'alle Punkte außerhalb der Ellipse', fr: "les points à l’extérieur de l’ellipse" } },
  { id: 'iperbole', it: 'Iperbole', en: 'Hyperbola', es: 'Hipérbola', de: 'Hyperbel', fr: "Hyperbole", sin: 'x^2-y^2', des: '1', texSin: 'x^2 - y^2', texDes: '1', riq: [-4, 4, -4, 4], segmenti: '-4,-4,4,4;-4,4,4,-4',
    meno: { it: 'la regione tra i due rami', en: 'the region between the two branches', es: 'la región entre las dos ramas', de: 'das Gebiet zwischen den beiden Ästen', fr: "la région entre les deux branches" }, piu: { it: 'le due regioni interne ai rami', en: 'the two regions inside the branches', es: 'las dos regiones interiores a las ramas', de: 'die beiden Gebiete innerhalb der Äste', fr: "les deux régions à l’intérieur des branches" } },
  { id: 'iperbole-equilatera', it: 'Iperbole xy = 1', en: 'Hyperbola xy = 1', es: 'Hipérbola xy = 1', de: 'Hyperbel xy = 1', fr: "Hyperbole xy = 1", sin: 'x*y', des: '1', texSin: 'xy', texDes: '1', riq: [-4, 4, -4, 4],
    meno: { it: 'la regione tra i due rami', en: 'the region between the two branches', es: 'la región entre las dos ramas', de: 'das Gebiet zwischen den beiden Ästen', fr: "la région entre les deux branches" }, piu: { it: 'le due regioni oltre i rami', en: 'the two regions beyond the branches', es: 'las dos regiones situadas más allá de las ramas', de: 'die beiden Gebiete jenseits der Äste', fr: "les deux régions au-delà des branches" } },
];
export const SIMBOLI = ['<', '<=', '=', '>=', '>', '!='];
export const TEX_SIMBOLO = { '<': '<', '<=': '\\le', '=': '=', '>=': '\\ge', '>': '>', '!=': '\\ne' };
export const NOME_SIMBOLO = {
  de: { '<': 'kleiner als', '<=': 'kleiner oder gleich', '=': 'gleich', '>=': 'größer oder gleich', '>': 'größer als', '!=': 'ungleich' },
  fr: { '<': "inférieur à", '<=': "inférieur ou égal à", '=': "égal à", '>=': "supérieur ou égal à", '>': "supérieur à", '!=': "différent de" },
  es: { '<': 'menor que', '<=': 'menor o igual que', '=': 'igual a', '>=': 'mayor o igual que', '>': 'mayor que', '!=': 'distinto de' },
  it: { '<': 'minore', '<=': 'minore o uguale', '=': 'uguale', '>=': 'maggiore o uguale', '>': 'maggiore', '!=': 'diverso' },
  en: { '<': 'less than', '<=': 'less than or equal to', '=': 'equal to', '>=': 'greater than or equal to', '>': 'greater than', '!=': 'not equal to' },
};

export const indiceCurva = (id) => Math.max(0, CURVE.findIndex((c) => c.id === id));

// Attributi per disegnaSvg (gli stessi di ::grafico).
export function figuraSimboli(k, simbolo) {
  const c = CURVE[k];
  return { regione: `${c.sin}${simbolo}${c.des}`, xmin: c.riq[0], xmax: c.riq[1], ymin: c.riq[2], ymax: c.riq[3], uguale: 1, ...(c.segmenti ? { segmenti: c.segmenti } : {}) };
}

// Le due righe di lettura sotto la figura.
export function lettureSimboli(k, simbolo, en, es = false, de = false, fr = false) {
  const c = CURVE[k], l = en ? 'en' : 'it';
  if (fr) {
    const incluse = 'La frontière est incluse et tracée en trait plein.';
    const exclue = 'La frontière est exclue et tracée en pointillés.';
    if (simbolo === '=') return { regione: 'Seuls les points de la courbe sont solutions.', frontiera: 'La courbe est tracée en trait plein.' };
    if (simbolo === '!=') return { regione: 'Tous les points du plan sauf ceux de la courbe sont solutions.', frontiera: exclue };
    const zone = (simbolo[0] === '<' ? c.meno : c.piu).fr;
    return { regione: 'Ensemble des solutions : ' + zone + '.', frontiera: simbolo.includes('=') ? incluse : exclue };
  }
  if (de) {
    const enthalten = 'Der Rand gehört zur Lösungsmenge und ist durchgezogen gezeichnet.';
    const ausgeschlossen = 'Der Rand gehört nicht zur Lösungsmenge und ist gestrichelt gezeichnet.';
    if (simbolo === '=') return { regione: 'Genau die Punkte auf der Kurve sind Lösungen.', frontiera: 'Die Kurve ist durchgezogen gezeichnet.' };
    if (simbolo === '!=') return { regione: 'Alle Punkte der Ebene außer den Punkten auf der Kurve sind Lösungen.', frontiera: ausgeschlossen };
    const gebiet = (simbolo[0] === '<' ? c.meno : c.piu).de;
    return { regione: 'Lösungsmenge: ' + gebiet + '.', frontiera: simbolo.includes('=') ? enthalten : ausgeschlossen };
  }
  if (es) {
    const incluida = 'La frontera está incluida y se representa con una línea continua.';
    const excluida = 'La frontera queda excluida y se representa con una línea discontinua.';
    if (simbolo === '=') return { regione: 'Las soluciones son únicamente los puntos de la curva.', frontiera: 'La curva se representa con una línea continua.' };
    if (simbolo === '!=') return { regione: 'Las soluciones son todos los puntos del plano salvo los de la curva.', frontiera: excluida };
    const zona = (simbolo[0] === '<' ? c.meno : c.piu).es;
    return { regione: 'Soluciones: ' + zona + '.', frontiera: simbolo.includes('=') ? incluida : excluida };
  }
  const maiuscola = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  if (simbolo === '=') return en
    ? { regione: 'Solutions: only the points of the curve.', frontiera: 'The curve is drawn as a solid line.' }
    : { regione: 'Soluzioni: i soli punti della curva.', frontiera: 'La curva è disegnata a tratto continuo.' };
  if (simbolo === '!=') return en
    ? { regione: 'Solutions: every point of the plane except those of the curve.', frontiera: 'Boundary excluded, drawn dashed.' }
    : { regione: 'Soluzioni: tutti i punti del piano tranne quelli della curva.', frontiera: 'Frontiera esclusa, tratteggiata.' };
  const regione = `${en ? 'Solutions' : 'Soluzioni'}: ${(simbolo[0] === '<' ? c.meno : c.piu)[l]}.`;
  const compresa = simbolo.length === 2;
  return { regione: maiuscola(regione), frontiera: en ? (compresa ? 'Boundary included, drawn as a solid line.' : 'Boundary excluded, drawn dashed.') : (compresa ? 'Frontiera compresa, a tratto continuo.' : 'Frontiera esclusa, tratteggiata.') };
}
