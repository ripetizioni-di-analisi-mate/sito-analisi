// Gli indici degli angoli notevoli sono espressi in dodicesimi di π.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const c=n=>n===1?'':n===-1?'-':String(n);
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function frac(n,d=1,sym='') {
    if(!n)return '0';
    const k=gcd(Math.abs(n),d);
    const z=(Math.abs(n)===k&&sym?'':String(Math.abs(n)/k))+sym;
    return (n<0?'-':'')+(d===k?z:T`\frac{${z}}{${d/k}}`);
  }
  const p=(n,d=12)=>frac(n,d,T`\pi`);
  const r=n=>((n%24)+24)%24;
  const set=(...vals)=>T`\left\{${[...new Set(vals.map(r))].sort((a,b)=>a-b).map(n=>p(n)).join(',')}\right\}`;
  const m=T`\frac{\sqrt6-\sqrt2}4`,M=T`\frac{\sqrt6+\sqrt2}4`;
  const rt=T`\frac{\sqrt2}2`, tr=T`\frac{\sqrt3}2`, h=T`\frac12`;
  function sn(n) {
    const k=r(n)%12;
    return (r(n)>12?'-':'')+['0',m,h,rt,tr,M,'1'][Math.min(k,12-k)];
  }
  const cs=n=>sn(n+6);
  const tn=n=>[0,2,3,4,8,9,10].includes(r(n)%12)?
    ({0:'0',2:T`\frac{\sqrt3}3`,3:'1',4:T`\sqrt3`,8:T`-\sqrt3`,9:'-1',10:T`-\frac{\sqrt3}3`})[r(n)%12]:(()=>{throw Error(n)})();
  const calc='Calcolare il valore esatto.|Find the exact value.|Calcular el valor exacto.';
  const giro=T`Risolvere nell’intervallo $[0,2\pi)$.|Solve on the interval $[0,2\pi)$.|Resolver en el intervalo $[0,2\pi)$.`;
  const eq=T`Trovare tutte le soluzioni reali, con $n\in\mathbb Z$.|Find all real solutions, with $n\in\mathbb Z$.|Hallar todas las soluciones reales, con $n\in\mathbb Z$.`;
  const param=T`Trovare i valori reali di $k$ per i quali l’equazione ha almeno una soluzione reale.|Find the real values of $k$ for which the equation has at least one real solution.|Hallar los valores reales de $k$ para los que la ecuación tiene al menos una solución real.`;
  const righe=(l,ns,f)=>ns.forEach((v,i)=>es(l,...f(v,i)));
  const trip=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
  const coppie=[[2,1],[3,2],[4,1],[5,3],[7,2]];
  const f=(nome,n)=>T`${nome}\left(${p(n)}\right)`;

  parte('cerchio','Circonferenza e valori notevoli|The unit circle and special values|Circunferencia y valores notables',['circonferenza-goniometrica','tangente','valori-notevoli','angoli-associati']);
  guida(calc,[T`\sin\left(-\frac{19\pi}6\right)`,T`-\frac{19\pi}6+4\pi=\frac{5\pi}6`,T`\sin\left(\pi-\frac{\pi}6\right)=\sin\frac\pi6=\frac12`],
    T`Aggiungere due giri completi conserva il seno. L’angolo ottenuto è nel secondo quadrante ed è supplementare di $\dfrac\pi6$, quindi la sua ordinata è positiva.|Adding two full turns preserves the sine. The resulting angle lies in the second quadrant and is supplementary to $\dfrac\pi6$, so its vertical coordinate is positive.|Sumar dos vueltas completas conserva el seno. El ángulo resultante está en el segundo cuadrante y es suplementario de $\dfrac\pi6$, por lo que su ordenada es positiva.`);
  guida(calc,[T`\tan\frac{17\pi}4-\cos\frac{7\pi}6`,T`\tan\frac{17\pi}4=\tan\frac\pi4=1`,T`\cos\frac{7\pi}6=-\cos\frac\pi6=-\frac{\sqrt3}2`,T`1-\left(-\frac{\sqrt3}2\right)=1+\frac{\sqrt3}2`],
    T`La tangente ha periodo $\pi$, quindi si sottraggono quattro periodi. Nel terzo quadrante il coseno è negativo. La sottrazione di questo valore aumenta il risultato.|Tangent has period $\pi$, so subtract four periods. Cosine is negative in the third quadrant. Subtracting this value increases the result.|La tangente tiene período $\pi$, por lo que se restan cuatro períodos. El coseno es negativo en el tercer cuadrante. Al restar este valor aumenta el resultado.`);
  gruppo(calc);
  righe(1,[8,14,18,21,22],n=>[f(T`\sin`,n),sn(n)]);
  righe(1,[3,10,15,16,20],n=>[f(T`\cos`,n),cs(n)]);
  righe(2,[-14,27,-20,33,38],n=>[f(T`\tan`,n),tn(n)]);
  gruppo(T`Trovare le coordinate $(\cos x,\sin x)$ del punto associato all’angolo.|Find the coordinates $(\cos x,\sin x)$ of the point corresponding to the angle.|Hallar las coordenadas $(\cos x,\sin x)$ del punto asociado al ángulo.`);
  righe(2,[32,-15,39,-40,46],n=>[T`x=${p(n)}`,T`\left(${cs(n)},${sn(n)}\right)`]);
  gruppo(calc);
  righe(3,[[4,2,9],[10,4,8],[9,8,2],[14,9,4],[20,10,3]],([n,k,u],j)=>[T`\frac{\sin(${p(n+24)})}{\cos(${p(k+12)})}\tan(${p(u+12)})`,
    ['1',T`\sqrt3`,T`\frac{\sqrt6}3`,T`-\frac{\sqrt6}2`,'-1'][j]]);

  parte('identita','Quadranti, addizione e duplicazione|Quadrants, addition and double angles|Cuadrantes, suma y ángulos dobles',['identita-fondamentale','angoli-associati','formule-di-addizione']);
  const sin2=T`Calcolare $\sin(2x)$ e $\cos(2x)$ nell’ordine indicato.|Find $\sin(2x)$ and $\cos(2x)$ in that order.|Calcular $\sin(2x)$ y $\cos(2x)$ en ese orden.`;
  guida(sin2,[T`\cos x=-\frac{12}{13},\quad\pi<x<\frac{3\pi}2`, T`\sin^2 x=1-\frac{144}{169}=\frac{25}{169}`,T`\sin x=-\frac5{13}`,T`\sin(2x)=2\left(-\frac5{13}\right)\left(-\frac{12}{13}\right)=\frac{120}{169}`,T`\cos(2x)=\frac{144-25}{169}=\frac{119}{169}`],
    T`Nel terzo quadrante entrambe le coordinate sono negative. Perciò dall’identità fondamentale si ricava il seno scegliendo la radice negativa. Nella duplicazione il prodotto è positivo e la differenza dei quadrati dipende dai moduli.|Both coordinates are negative in the third quadrant. The Pythagorean identity therefore gives the sine by taking the negative root. In the double-angle formulas the product is positive and the difference of squares depends on the magnitudes.|En el tercer cuadrante ambas coordenadas son negativas. Por tanto, en la identidad fundamental se toma la raíz negativa para obtener el seno. En las fórmulas del ángulo doble el producto es positivo y la diferencia de cuadrados depende de los valores absolutos.`);
  guida(calc,[T`\cos\frac{5\pi}{12}`,T`\frac{5\pi}{12}=\frac\pi4+\frac\pi6`,T`\cos\frac\pi4\cos\frac\pi6-\sin\frac\pi4\sin\frac\pi6`,T`=\frac{\sqrt2}2\frac{\sqrt3}2-\frac{\sqrt2}2\frac12`,T`=\frac{\sqrt6-\sqrt2}4`],
    T`La somma di due angoli notevoli permette di applicare la formula di addizione del coseno. Il prodotto dei seni va sottratto da quello dei coseni. Entrambi i termini hanno denominatore quattro.|Expressing the angle as a sum of two standard angles allows us to use the cosine addition formula. Subtract the product of the sines from the product of the cosines. Both terms have denominator four.|Expresar el ángulo como suma de dos ángulos notables permite aplicar la fórmula de adición del coseno. Se resta el producto de los senos del producto de los cosenos. Ambos términos tienen denominador cuatro.`);
  gruppo(T`Calcolare $\cos x$.|Find $\cos x$.|Calcular $\cos x$.`);
  righe(1,trip,([a,b,d],j)=>[T`\sin x=\frac{${a}}{${d}},\quad ${j%2?'0<x<\\frac\\pi2':'\\frac\\pi2<x<\\pi'}`,frac(j%2?b:-b,d)]);
  gruppo(calc);
  righe(2,[1,5,7,13,23],n=>[f(T`\sin`,n),sn(n)]);
  righe(2,[7,11,13,17,19],n=>[f(T`\cos`,n),cs(n)]);
  gruppo(sin2);
  righe(2,trip,([a,b,d])=>[T`\tan x=-\frac{${a}}{${b}}`,T`\left(${frac(-2*a*b,d*d)},${frac(b*b-a*a,d*d)}\right)`]);
  gruppo(T`Calcolare $\sin(x+y)$ per $x,y$ nel primo quadrante.|Find $\sin(x+y)$ for $x,y$ in the first quadrant.|Calcular $\sin(x+y)$ para $x,y$ en el primer cuadrante.`);
  righe(3,trip,([a,b,d],j)=>{const [u,v,w]=trip[(j+1)%5];return [T`\sin x=\frac{${a}}{${d}},\quad\cos y=\frac{${u}}{${w}}`,frac(a*u+b*v,d*w)]});

  parte('elementari','Equazioni elementari e periodicità|Elementary equations and periodicity|Ecuaciones elementales y periodicidad',['equazioni-elementari','angoli-associati']);
  guida(giro,[T`\sin\left(x+\frac{\pi}6\right)=-\frac{\sqrt3}2`,T`\sin\frac\pi3=\frac{\sqrt3}2`,T`x+\frac\pi6=\frac{4\pi}3\quad\lor\quad x+\frac\pi6=\frac{5\pi}3`,T`x\in\left\{\frac{7\pi}6,\frac{3\pi}2\right\}`],
    T`L’ordinata è negativa, quindi si cercano i punti nel terzo e nel quarto quadrante. Dai due angoli si sottrae poi lo sfasamento di $\dfrac\pi6$.|The vertical coordinate is negative, so look in the third and fourth quadrants. Then subtract the phase shift of $\dfrac\pi6$ from both angles.|La ordenada es negativa, por lo que se buscan los puntos en el tercer y cuarto cuadrante. A continuación se resta el desfase de $\dfrac\pi6$ a ambos ángulos.`);
  guida(eq,[T`\tan\left(3x-\frac\pi4\right)=1`,T`3x-\frac\pi4=\frac\pi4+n\pi`,T`3x=\frac\pi2+n\pi`,T`x=\frac\pi6+\frac{n\pi}3`],
    T`La tangente vale uno in $\dfrac\pi4$ e si ripete ogni $\pi$. Si risolve l’equazione lineare dividendo anche il termine periodico per tre.|Tangent equals one at $\dfrac\pi4$ and repeats every $\pi$. Solve the linear equation by dividing the periodic term by three as well.|La tangente vale uno en $\dfrac\pi4$ y se repite cada $\pi$. Al resolver la ecuación lineal se divide también el término periódico por tres.`);
  gruppo(giro);
  righe(1,[0,3,6,14,15],n=>[T`\sin\left(x+\frac{\pi}6\right)=${sn(n)}`,set(n-2,10-n)]);
  righe(1,[0,3,4,9,10],n=>[T`\cos\left(x-\frac{\pi}4\right)=${cs(n)}`,set(n+3,3-n)]);
  righe(2,[2,3,8,10,0],n=>[T`\tan\left(x+\frac{\pi}3\right)=${tn(n)}`,set(n-4,n+8)]);
  gruppo(eq);
  righe(2,[2,3,4,5,6],a=>[T`\sin(${a}x)=1`,T`x=\frac{\pi}{${2*a}}+${frac(2,a,T`n\pi`)}`]);
  righe(3,[[2,2,3],[3,4,2],[4,3,8],[5,6,9],[7,2,10]],([a,b,d])=>[T`\tan\left(${a}x+${p(b)}\right)=${tn(d)}`,T`x=${p(d-b,12*a)}+\frac{n\pi}{${a}}`]);

  parte('confronti','Confronti tra angoli e zeri|Comparing angles and finding zeros|Comparación de ángulos y ceros',['riconducibili-a-elementari','equazioni-elementari','angoli-associati']);
  guida(eq,[T`\cos(5x)=\cos(2x)`,T`5x=2x+2n\pi\quad\lor\quad 5x=-2x+2n\pi`,T`3x=2n\pi\quad\lor\quad7x=2n\pi`,T`x=\frac{2n\pi}3\quad\lor\quad x=\frac{2n\pi}7`],
    T`Due punti della circonferenza hanno la stessa ascissa quando gli angoli coincidono o sono opposti a meno di giri completi. Perciò si risolvono due equazioni lineari e si uniscono le famiglie di soluzioni.|Two points of the unit circle have the same horizontal coordinate when their angles are equal or opposite modulo full turns. Thus we solve two linear equations and take the union of the solution families.|Dos puntos de la circunferencia tienen la misma abscisa cuando los ángulos coinciden o son opuestos salvo vueltas completas. Por ello se resuelven dos ecuaciones lineales y se unen las familias de soluciones.`);
  guida(eq,[T`\sin(3x)=\cos(2x)`,T`\sin(3x)=\sin\left(\frac\pi2-2x\right)`,T`3x=\frac\pi2-2x+2n\pi`,T`\lor\quad 3x=\frac\pi2+2x+2n\pi`,T`x=\frac\pi{10}+\frac{2n\pi}5\quad\lor\quad x=\frac\pi2+2n\pi`],
    T`La relazione tra angoli complementari permette di scrivere due seni. Gli angoli possono coincidere oppure essere supplementari a meno di giri completi. In questo caso la seconda famiglia è già contenuta nella prima.|The complementary-angle identity gives two sines. The angles can be equal or supplementary modulo full turns. Here the second family is already contained in the first.|La relación entre ángulos complementarios permite escribir dos senos. Los ángulos pueden coincidir o ser suplementarios salvo vueltas completas. En este caso la segunda familia ya está contenida en la primera.`);
  const sol=(a,b)=>T`x=${a}\quad\lor\quad x=${b}`;
  const nr=n=>frac(2,n,T`n\pi`);
  gruppo(eq);
  righe(1,[2,3,4,5,7],a=>[T`\cos(${a}x)=1`,T`x=${nr(a)}`]);
  righe(1,[2,3,5,6,7],a=>[T`\sin(${a}x)=0`,T`x=\frac{n\pi}{${a}}`]);
  righe(2,[[4,1],[5,1],[6,2],[7,4],[8,3]],([a,b])=>[T`\cos(${a}x)=\cos(${c(b)}x)`,sol(nr(a-b),nr(a+b))]);
  righe(2,[[4,1],[4,2],[5,3],[7,1],[7,4]],([a,b])=>[T`\sin(${a}x)=\sin(${c(b)}x)`,sol(nr(a-b),T`\frac{(2n+1)\pi}{${a+b}}`)]);
  righe(3,[[4,1],[5,2],[6,1],[7,3],[8,5]],([a,b])=>[T`\sin(${a}x)=\cos(${c(b)}x)`,sol(T`\frac{(4n+1)\pi}{${2*(a+b)}}`,T`\frac{(4n+1)\pi}{${2*(a-b)}}`)]);

  parte('secondo-grado','Equazioni quadratiche e vincoli|Quadratics and admissible roots|Ecuaciones cuadráticas y restricciones',['secondo-grado-goniometriche','identita-fondamentale']);
  guida(giro,[T`2\sin^2 x+5\sin x-3=0`,T`t=\sin x,\qquad -1\le t\le1`,T`(2t-1)(t+3)=0`,T`\sin x=\frac12`,T`x\in\left\{\frac\pi6,\frac{5\pi}6\right\}`],
    T`Il trinomio ha due radici. Il valore $-3$ è esterno all’immagine del seno. Il valore ammesso corrisponde a due punti della semicirconferenza superiore con la stessa ordinata.|The quadratic has two roots. The value $-3$ lies outside the range of sine. The admissible value corresponds to two points on the upper semicircle with the same vertical coordinate.|El trinomio tiene dos raíces. El valor $-3$ queda fuera de la imagen del seno. El valor admitido corresponde a dos puntos de la semicircunferencia superior con la misma ordenada.`);
  guida(giro,[T`2\sin^2x-\cos x=1`,T`2(1-\cos^2x)-\cos x=1`,T`(2\cos x-1)(\cos x+1)=0`,T`\cos x=\frac12\quad\lor\quad\cos x=-1`,T`x\in\left\{\frac\pi3,\pi,\frac{5\pi}3\right\}`],
    T`L’identità fondamentale permette di esprimere il quadrato del seno mediante il coseno. Entrambe le radici sono ammissibili. Il valore minimo del coseno si raggiunge una sola volta nell’intervallo assegnato.|The Pythagorean identity expresses the square of the sine in terms of cosine. Both roots are admissible. Cosine attains its minimum only once in the given interval.|La identidad fundamental expresa el cuadrado del seno en función del coseno. Ambas raíces son admisibles. El coseno alcanza su mínimo una sola vez en el intervalo dado.`);
  gruppo(giro);
  righe(1,[2,3,4,6,0],n=>[T`\sin^2\left(x+\frac{\pi}4\right)=${(['0','','\\frac14','\\frac12','\\frac34','','1'][n])||'0'}`,set(n-3,9-n,-n-3,9+n)]);
  righe(1,[2,3,4,6,0],n=>[T`\cos^2x=${['1','','\\frac34','\\frac12','\\frac14','','0'][n]}`,set(n,-n,12-n,12+n)]);
  righe(2,[[2,2],[3,3],[4,4],[14,5],[15,6]],([n,k])=>[T`(\sin x-${k})(\sin x${n>12?'+':'-'}${sn(n>12?n-12:n)})=0`,set(n,12-n)]);
  righe(2,[[3,4],[4,6],[8,10],[2,9],[3,8]],([n,k])=>[T`(\cos x-(${cs(n)}))(\cos x-(${cs(k)}))=0`,set(n,-n,k,-k)]);
  righe(3,[[1,-1],[1,2],[0,-1],[-1,-1],[0,1]],([u,v])=>{
    // 2 sin² x + (2u+v) cos x = 2+uv, quindi cos x = u oppure cos x = v/2.
    const a=2*u+v, n=({1:0,0:6,'-1':12})[u], k=({2:0,1:4,'-1':8})[v];
    return [T`2\sin^2 x${a>0?'+':''}${c(a)}\cos x=${2+u*v}`,set(n,-n,k,-k)];
  });

  parte('omogenee','Equazioni omogenee e angolo aggiunto|Homogeneous equations and phase shifts|Ecuaciones homogéneas y ángulo auxiliar',['omogenee-e-lineari','angolo-aggiunto']);
  guida(eq,[T`\sin^2x-2\sin x\cos x-3\cos^2x=0`,T`\cos x=0\Rightarrow\sin^2x=1`,T`\tan^2x-2\tan x-3=0`,T`(\tan x-3)(\tan x+1)=0`,T`x=\arctan3+n\pi\quad\lor\quad x=-\frac\pi4+n\pi`],
    T`Gli angoli con coseno nullo rendono il primo membro uguale a uno. Si può quindi dividere per il quadrato del coseno. Si risolvono le due equazioni in tangente tenendo conto del periodo $\pi$.|Angles with zero cosine make the left side equal to one, so division by the square of the cosine is valid. Solve the two tangent equations using the period $\pi$.|Los ángulos cuyo coseno es nulo hacen que el primer miembro valga uno. Por tanto se puede dividir por el cuadrado del coseno. Se resuelven las dos ecuaciones de tangente teniendo en cuenta el período $\pi$.`);
  guida(giro,[T`\sin x+\sqrt3\cos x=-1`,T`2\sin\left(x+\frac\pi3\right)=-1`,T`x+\frac\pi3\in\left\{\frac{7\pi}6,\frac{11\pi}6\right\}`,T`x\in\left\{\frac{5\pi}6,\frac{3\pi}2\right\}`],
    T`Dividendo per due si ottengono come coefficienti il coseno e il seno di $\dfrac\pi3$. L’angolo traslato deve avere seno $-\dfrac12$. Sottraendo la traslazione si ritrovano le due soluzioni nel giro assegnato.|Dividing by two gives the cosine and sine of $\dfrac\pi3$ as coefficients. The shifted angle must have sine $-\dfrac12$. Subtracting the shift gives both solutions in the specified turn.|Al dividir por dos se obtienen como coeficientes el coseno y el seno de $\dfrac\pi3$. El ángulo trasladado debe tener seno $-\dfrac12$. Al restar el desplazamiento se obtienen las dos soluciones en la vuelta dada.`);
  gruppo(eq);
  righe(1,[2,3,4,8,10],n=>[T`\sin x=${tn(n)}\cos x`,T`x=${p(n)}+n\pi`]);
  righe(2,[2,3,4,5,7],a=>[T`\sin^2x-${a*a}\cos^2x=0`,T`x=\pm\arctan ${a}+n\pi`]);
  righe(3,coppie,([a,b])=>[T`\sin^2x-${c(a-b)}\sin x\cos x-${a*b}\cos^2x=0`,sol(T`\arctan ${a}+n\pi`,T`-\arctan ${b}+n\pi`)]);
  gruppo(giro);
  righe(2,[[2,2],[4,4],[-2,3],[-4,8],[2,15]],([a,n])=>[T`${Math.abs(a)===2?'\\sqrt3':''}\sin x${a>0?'+':'-'}${Math.abs(a)===4?'\\sqrt3':''}\cos x=${({2:1,3:'\\sqrt2',4:'\\sqrt3',8:'\\sqrt3',15:'-\\sqrt2'})[n]}`,set(n-a,12-n-a)]);
  gruppo(param);
  righe(3,trip,([a,b,d],j)=>[T`${a}\sin x-${b}\cos x=k+${j+1}`,T`${-d-j-1}\le k\le ${d-j-1}`]);

  parte('disequazioni','Archi e disequazioni fratte|Arcs and rational trigonometric inequalities|Arcos e inecuaciones trigonométricas fraccionarias',['disequazioni-goniometriche','disequazioni-riconducibili']);
  guida(giro,[T`2\cos x\ge1`,T`\cos x=\frac12\iff x\in\left\{\frac\pi3,\frac{5\pi}3\right\}`,T`\cos0=1,\quad \cos\pi=-1`,T`x\in\left[0,\frac\pi3\right]\cup\left[\frac{5\pi}3,2\pi\right)`],
    T`Il coseno è l’ascissa sulla circonferenza. L’arco a destra della retta verticale di ascissa $\dfrac12$ contiene il punto iniziale del giro. Si ottengono quindi due intervalli, escludendo $2\pi$ come richiesto.|Cosine is the horizontal coordinate on the unit circle. The arc to the right of the vertical line at $\dfrac12$ contains the starting point of the turn. This gives two intervals, with $2\pi$ excluded as required.|El coseno es la abscisa en la circunferencia. El arco a la derecha de la recta vertical de abscisa $\dfrac12$ contiene el punto inicial de la vuelta. Se obtienen así dos intervalos y se excluye $2\pi$ como se pide.`);
  guida(giro,[T`\frac{2\cos x+1}{\sin x}<0`,T`\sin x=0\iff x\in\{0,\pi\}`,T`2\cos x+1<0\iff \frac{2\pi}3<x<\frac{4\pi}3`,T`\sin x>0\iff0<x<\pi`,T`x\in\left(\frac{2\pi}3,\pi\right)\cup\left(\frac{4\pi}3,2\pi\right)`],
    T`La frazione è negativa dove numeratore e denominatore hanno segni opposti. Nel primo semigiro si richiede un numeratore negativo, nel secondo un numeratore positivo. Gli zeri di entrambi i termini sono esclusi.|The fraction is negative where numerator and denominator have opposite signs. The numerator must be negative in the first half-turn and positive in the second. The zeros of both terms are excluded.|La fracción es negativa cuando el numerador y el denominador tienen signos opuestos. El numerador debe ser negativo en la primera media vuelta y positivo en la segunda. Se excluyen los ceros de ambos términos.`);
  gruppo(giro);
  righe(1,[5,4,0,3,6],(n,j)=>[T`\sin x${j<3?'\\ge ':'>'}${sn(n)}`,j<3?T`\left[${p(n)},${p(12-n)}\right]`:n===6?T`\varnothing`:T`\left(${p(n)},${p(12-n)}\right)`]);
  righe(1,[2,3,4,7,10],n=>[T`\cos x<${cs(n)}`,T`\left(${p(n)},${p(24-n)}\right)`]);
  righe(2,[2,3,4,0,6],n=>[T`\sin^2 x>${['0','','\\frac14','\\frac12','\\frac34','','1'][n]}`,n===6?T`\varnothing`:T`\left(${p(n)},${p(12-n)}\right)\cup\left(${p(12+n)},${p(24-n)}\right)`]);
  righe(2,[2,3,4,8,9],n=>[T`\frac{\cos x-(${cs(n)})}{\sin x}\ge0`,T`\left(0,${p(n)}\right]\cup\left(\pi,${p(24-n)}\right]`]);
  righe(3,[0,2,3,4,6],n=>[T`\frac{\sin x${n?'-'+sn(n):''}}{\cos x}<0`,n===0?T`\left(\frac\pi2,\pi\right)\cup\left(\frac{3\pi}2,2\pi\right)`:n===6?T`\left[0,\frac\pi2\right)\cup\left(\frac{3\pi}2,2\pi\right)`:T`\left[0,${p(n)}\right)\cup\left(\frac\pi2,${p(12-n)}\right)\cup\left(\frac{3\pi}2,2\pi\right)`]);
}
