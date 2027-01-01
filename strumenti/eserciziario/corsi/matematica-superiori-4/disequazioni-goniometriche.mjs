export default function(banca){
 const {parte,gruppo,es,guida}=banca
 const T=String.raw
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
 function q(a,b=1,p=''){
   if(!b)throw Error('Denominatore nullo')
   if(!a)return '0'
   const g=gcd(a,b)*Math.sign(b)
   a/=g;b/=g
   const n=(p&&Math.abs(a)===1?'':Math.abs(a))+p
   return (a<0?'-':'')+(b===1?n:T`\frac{${n}}{${b}}`)
 }
 const pi=(a,b=1)=>q(a,b,T`\pi`)
 const rows=(...z)=>T`\begin{gathered}${z.join('\\\\')}\end{gathered}`
 function s(l,ask,data,fn,steps,note,fig){
   if(fig)banca.schema(fig)
   gruppo(ask)
   if(data.length!==9)throw Error(ask)
   data.forEach((v,i)=>{
     if(i===8&&!steps)return
     const [t,r]=fn(...(Array.isArray(v)?v:[v]))
     if(i<8)es(l,t,r)
     else guida(ask,[t,...steps,r],note)
   })
 }

 const n=[2,4,5,6,7,8,9,10,3],d=[1,2,4,5,7,8,10,11,3]
 const shift=a=>T`\left(x+${pi(a,12)}\right)`
 const K=(a=2,b=1)=>q(a,b,T`k\pi`)
 const gen=ask=>ask.split('|').map((v,i)=>v+[
  T` Lavora in $\mathbb R$ con $k\in\mathbb Z$.`,
  T` Work in $\mathbb R$ with $k\in\mathbb Z$.`,
  T` Trabaja en $\mathbb R$ con $k\in\mathbb Z$.`][i])
 const per=ask=>ask.split('|').map((v,i)=>v+[
  T` Considera $0\le x<2\pi$.`,
  T` Take $0\le x<2\pi$.`,
  T` Considera $0\le x<2\pi$.`][i])
 const sys=(a,b)=>T`\begin{cases}${a}\\${b}\end{cases}`

 const I=(a,b,den,br='()',step=2,n=1)=>T`\left${br[0]}${pi(a,den)}+${K(step,n)},${pi(b,den)}+${K(step,n)}\right${br[1]}`.replace('0+','')
 const two=(p,q)=>rows(p,T`\cup\,${q}`)
 const circle=(it,en,es,linee,etichette,punti)=>({titolo:it,titoloEn:en,titoloEs:es,cerchi:'0,0,3',linee:'-3.4,0 3.4,0;0,-3.4 0,3.4;'+linee,etichette:'3.8,0,X;0,3.8,Y;-0.38,-0.45,O;'+etichette,punti,etichetteGrandi:1,riferimento:0})
 parte('cerchio','Archi e intervalli di periodicità|Arcs and periodic intervals|Arcos e intervalos de periodicidad',['disequazione-goniometrica','disequazioni-seno','disequazioni-coseno','disequazioni-tangente','periodicita-soluzioni'])
 s(1,gen('Usa l’ordinata sulla circonferenza unitaria per risolvere.|Use the vertical coordinate on the unit circle to solve.|Usa la ordenada en la circunferencia unidad para resolver.'),[12,...n.slice(1)],a=>[T`2\sin(${a}x)\ge1`,I(1,5,6*a,'[]',2,a)],
 [T`u=3x,\quad \sin u\ge\frac12`,T`\frac\pi6+2k\pi\le u\le\frac{5\pi}6+2k\pi`,T`\sin\frac\pi6=\sin\frac{5\pi}6=\frac12,\quad\sin\frac\pi2=1`],
 'La corda orizzontale taglia la circonferenza nei punti con ordinata un mezzo. Si sceglie l’arco superiore, inclusi i due estremi. Si divide per tre anche lo spostamento periodico. Il seno al centro dell’arco vale uno.|The horizontal chord meets the circle at height one half. Take the upper arc including both endpoints. Divide the periodic shift by three as well. Sine equals one at the midpoint of the arc.|La cuerda horizontal corta la circunferencia a altura un medio. Se elige el arco superior con ambos extremos. También se divide por tres el desplazamiento periódico. El seno en el punto medio del arco vale uno.',
 circle('Corda di ordinata un mezzo','Chord at height one half','Cuerda a altura un medio','-2.598,1.5 2.598,1.5;0,0 2.598,1.5;0,0 -2.598,1.5','2.96,1.92,A;-2.96,1.92,B','2.598,1.5;-2.598,1.5'))
 s(2,gen('Risolvi usando le ascisse e trasla gli estremi.|Solve using horizontal coordinates and shift the endpoints.|Resuelve usando las abscisas y traslada los extremos.'),d,a=>[T`2\cos${shift(a)}<-\sqrt3`,I(10-a,14-a,12)])
 s(3,gen('Risolvi su un ramo crescente della tangente e ripeti con il periodo corretto.|Solve on one increasing tangent branch and repeat with the correct period.|Resuelve en una rama creciente de la tangente y repite con el periodo correcto.'),n,a=>[T`\tan\left(${a}x+\frac\pi6\right)>1`,I(1,4,12*a,'()',1,a)],
 [T`\frac\pi4+k\pi<3x+\frac\pi6<\frac\pi2+k\pi`,T`\frac\pi{12}+k\pi<3x<\frac\pi3+k\pi`,T`x=\frac\pi{18}\ \Rightarrow\ \tan\frac\pi3=\sqrt3>1`],
 'La tangente supera uno dopo un quarto di pi greco e prima del successivo asintoto. La soglia è esclusa perché il confronto è stretto. Nell’altro estremo la funzione non esiste. Il controllo usa un punto interno.|Tangent exceeds one after a quarter of pi and before the next asymptote. Strict inequality excludes the threshold. At the other endpoint tangent is undefined. Check an interior point.|La tangente supera uno después de un cuarto de pi y antes de la siguiente asíntota. La desigualdad estricta excluye la cota. En el otro extremo la función no existe. Se comprueba un punto interior.')

 parte('sostituzione','Argomenti trasformati e sostituzioni|Transformed arguments and substitutions|Argumentos transformados y sustituciones',['disequazioni-cotangente','argomento-trasformato','disequazioni-sostituzione','intervallo-base'])
 s(1,gen('Risolvi usando un intervallo di decrescenza della cotangente.|Solve using a decreasing branch of cotangent.|Resuelve usando una rama decreciente de la cotangente.'),d,a=>[T`\cot${shift(a)}\le\sqrt3`,I(2-a,12-a,12,'[)',1)],
 [T`u=x+\frac\pi4,\quad0<u<\pi`,T`\cot\frac\pi6=\sqrt3\ \Rightarrow\ \frac\pi6\le u<\pi`,T`-\frac\pi{12}\le x<\frac{3\pi}4`,T`x=0\ \Rightarrow\ \cot\frac\pi4=1<\sqrt3`],
 'Si sceglie il ramo compreso fra zero e pi greco. La cotangente diminuisce fino alla fine del ramo, dove il seno si annulla. Si sottrae la fase e si ripete ogni mezzo giro. Zero verifica la disequazione.|Use the branch from zero to pi. Cotangent decreases up to the end of the branch, where sine vanishes. Subtract the phase and repeat every half turn. Zero satisfies the inequality.|Se elige la rama entre cero y pi. La cotangente decrece hasta el final de la rama, donde se anula el seno. Se resta la fase y se repite cada media vuelta. Cero cumple la desigualdad.')
 s(2,gen('Limita il valore assoluto del seno e usa il periodo del quadrato.|Bound the absolute sine and use the period of the square.|Acota el valor absoluto del seno y usa el periodo del cuadrado.'),n,a=>[T`4\sin^2(${a}x)\le1`,I(-1,1,6*a,'[]',1,a)])
 s(3,gen('Sostituisci il coseno con una variabile e limita le soluzioni al suo insieme immagine.|Replace cosine by a variable and restrict the answers to its range.|Sustituye el coseno por una variable y restringe las soluciones a su recorrido.'),n,a=>[T`2\cos^2(${a}x)+${2*a-1}\cos(${a}x)-${a}>0`,I(-1,1,3*a,'()',2,a)],
 [T`u=\cos(3x),\quad -1\le u\le1`,T`(2u-1)(u+3)>0`,T`u+3\ge2>0\ \Rightarrow\ \cos(3x)>\frac12`,T`-\frac\pi3+2k\pi<3x<\frac\pi3+2k\pi`,T`x=0\ \Rightarrow\ 2+5-3=4>0`],
 'Nell’intervallo dei valori del coseno il secondo fattore è positivo. Deve quindi essere positivo anche il primo. L’arco cercato contiene zero, come conferma il controllo. Gli estremi annullano il prodotto.|The second factor is positive over the range of cosine. The first must therefore be positive too. The required arc contains zero, as the check shows. The endpoints make the product zero.|El segundo factor es positivo en todo el recorrido del coseno. Por tanto el primero también debe ser positivo. El arco buscado contiene el cero, como confirma la comprobación. Los extremos anulan el producto.')

 parte('lineari','Combinazioni lineari e metodo parametrico|Linear combinations and the half-angle method|Combinaciones lineales y método paramétrico',['disequazioni-lineari','metodo-grafico-lineari','metodo-angolo-aggiunto','metodo-parametriche','soluzioni-intervallo'])
 s(1,gen('Risolvere scegliendo il semipiano corretto sulla circonferenza unitaria.|Solve by choosing the correct half-plane on the unit circle.|Resuelve eligiendo el semiplano correcto en la circunferencia unidad.'),n,a=>[T`\sin(${a}x)+\cos(${a}x)\ge0`,I(-1,3,4*a,'[]',2,a)],
 [T`u=3x,\qquad X=\cos u,\quad Y=\sin u`,T`X+Y\ge0,\quad Y\ge-X`,T`-\frac\pi4+2k\pi\le u\le\frac{3\pi}4+2k\pi`,T`u=0\ \Rightarrow\ (X,Y)=(1,0)`],
 'Il diametro sulla bisettrice decrescente separa i due semipiani. Il punto a destra sull’asse orizzontale verifica il confronto. Si prende la semicirconferenza che lo contiene con i due estremi e si dividono gli angoli per tre.|The diameter of slope minus one separates the half-planes. The rightmost point on the horizontal axis satisfies the inequality. Take its semicircle with both endpoints and divide the angles by three.|El diámetro de pendiente menos uno separa los semiplanos. El punto de la derecha del eje horizontal cumple la desigualdad. Se toma la semicircunferencia que lo contiene con ambos extremos y se dividen los ángulos por tres.',
 circle('Diametro sulla retta Y = −X','Diameter along Y = −X','Diámetro sobre Y = −X','-2.121,2.121 2.121,-2.121','-2.5,2.53,B;2.47,-2.61,A','-2.121,2.121;2.121,-2.121'))
 s(2,gen('Usa un coseno traslato per risolvere.|Solve using a shifted cosine.|Resuelve usando un coseno desplazado.'),n,a=>[T`\sqrt3\cos(${a}x)-\sin(${a}x)>1`,I(-3,1,6*a,'()',2,a)])
 s(3,per(T`Risolvi con $t=\tan\dfrac x2$ controllando a parte $x=\pi$.|Solve with $t=\tan\dfrac x2$, checking $x=\pi$ separately.|Resuelve con $t=\tan\dfrac x2$ comprobando aparte $x=\pi$.`),n,a=>[T`\sin x+${a}\cos x\le-${a}`,T`\left[\pi,2\pi-2\arctan(${a})\right]`],
 [T`x=\pi\ \Rightarrow\ -3\le-3`,T`\frac{2t+3(1-t^2)}{1+t^2}\le-3\ \iff\ 2t+6\le0`,T`t\le-3,\qquad\frac\pi2<\frac x2\le\pi-\arctan(3)`,T`x=0\ \Rightarrow\ 3>-3`],
 'Il denominatore parametrico è sempre positivo. La tangente dell’angolo metà è negativa solo dopo il mezzo giro dell’angolo iniziale. Si inverte sul ramo crescente e si aggiunge il punto escluso dalla sostituzione. Zero resta fuori.|The parametric denominator is always positive. The half-angle tangent is negative only after the original angle passes half a turn. Invert on the increasing branch and add the point excluded by substitution. Zero stays outside.|El denominador paramétrico es siempre positivo. La tangente del ángulo mitad es negativa solo cuando el ángulo inicial supera media vuelta. Se invierte en la rama creciente y se añade el punto excluido al sustituir. El cero queda fuera.')


 parte('omogenee','Forme omogenee e duplicazione|Homogeneous forms and double angles|Formas homogéneas y duplicación',['disequazioni-omogenee','risoluzione-omogenee','riconducibili-omogenee'])
 s(1,gen('Controlla gli zeri del coseno prima di dividere per il suo quadrato.|Check the zeros of cosine before dividing by its square.|Comprueba los ceros del coseno antes de dividir por su cuadrado.'),n,a=>[T`\sin^2(${a}x)-3\cos^2(${a}x)<0`,I(-1,1,3*a,'()',1,a)],
 [T`\cos(3x)=0\ \Rightarrow\ \sin^2(3x)=1>0`,T`\cos(3x)\ne0\ \Rightarrow\ \tan^2(3x)<3`,T`-\sqrt3<\tan(3x)<\sqrt3`,T`-\frac\pi3+k\pi<3x<\frac\pi3+k\pi`,T`x=0\ \Rightarrow\ 0-3<0`],
 'Gli zeri del coseno falliscono il confronto. Altrove il divisore è positivo e il verso si conserva. Sul ramo crescente della tangente si individuano le due soglie. Il controllo in zero conferma la scelta del tratto interno.|The cosine zeros fail the test. Elsewhere the divisor is positive, so the inequality direction stays the same. Find the two bounds on an increasing tangent branch. Testing zero confirms the inner interval.|Los ceros del coseno no cumplen la desigualdad. En los demás puntos el divisor es positivo y se conserva el sentido. Se hallan las dos cotas en la rama creciente de la tangente. El cero confirma la elección del tramo interior.')
 s(2,gen('Usa il seno dell’angolo doppio per studiare il prodotto.|Use the sine of the double angle to study the product.|Usa el seno del ángulo doble para estudiar el producto.'),n,a=>[T`\sin(${a}x)\cos(${a}x)\ge0`,I(0,1,2*a,'[]',1,a)])
 s(3,gen('Trasforma la costante in somma di quadrati e risolvi.|Rewrite the constant as a sum of squares and solve.|Transforma la constante en suma de cuadrados y resuelve.'),d,a=>[rows(T`u=x+${pi(a,12)}`,T`2\sin^2u-\sin u\cos u+\cos^2u\le1`),I(-a,3-a,12,'[]',1)],
 [T`\sin^2u-\sin u\cos u\le0`,T`\cos u=0\ \Rightarrow\ \sin^2u=1>0`,T`\tan u(\tan u-1)\le0\ \iff\ 0\le\tan u\le1`,T`k\pi\le x+\frac\pi4\le\frac\pi4+k\pi`,T`x=0\ \Rightarrow\ 1-\frac12+\frac12=1`],
 'Si sottrae la somma dei quadrati di seno e coseno. Esclusi gli zeri del coseno, si divide per il suo quadrato. Il prodotto è non positivo tra le due radici incluse. Si toglie la fase e si controlla l’estremo destro del primo intervallo.|Subtract the sum of the squares of sine and cosine. Exclude the zeros of cosine and divide by its square. The product is nonpositive between the two roots inclusive. Remove the shift and check the first right endpoint.|Se resta la suma de los cuadrados de seno y coseno. Excluidos los ceros del coseno, se divide por su cuadrado. El producto es no positivo entre las dos raíces incluidas. Se resta la fase y se comprueba el extremo derecho del primer intervalo.')

 parte('segni','Prodotti, quozienti ed esclusioni|Products, quotients and exclusions|Productos, cocientes y exclusiones',['segno-prodotto-quoziente','fattori-segno-costante','disequazioni-seno'])
 s(1,gen('Isola il fattore non negativo e considera anche i suoi zeri.|Identify the nonnegative factor and consider its zeros as well.|Identifica el factor no negativo y considera también sus ceros.'),n,a=>[T`(1-\sin(${a}x))\cos(${a}x)>0`,I(-1,1,2*a,'()',2,a)])
 s(2,gen('Confronta i segni di numeratore e denominatore su un giro dell’argomento.|Compare numerator and denominator signs over one turn of the argument.|Compara los signos del numerador y el denominador en una vuelta del argumento.'),n,a=>[T`\frac{2\sin(${a}x)-1}{\cos(${a}x)}\ge0`,two(I(1,3,6*a,'[)',2,a),I(5,9,6*a,'[)',2,a))],
 [T`u=3x,\quad0\le u<2\pi,\quad u\ne\frac\pi2,\frac{3\pi}2`,T`2\sin u-1\ge0\ \iff\ \frac\pi6\le u\le\frac{5\pi}6`,T`\cos u<0\ \iff\ \frac\pi2<u<\frac{3\pi}2`,T`u\in\left[\frac\pi6,\frac\pi2\right)\cup\left[\frac{5\pi}6,\frac{3\pi}2\right)`,T`u=\pi\ \Rightarrow\ \frac{-1}{-1}=1`],
 'Il primo intervallo usa il coseno positivo e il numeratore non negativo. Nel secondo il coseno è negativo e il numeratore non positivo. Si includono gli zeri del numeratore. Il controllo usa il secondo arco. Si ripete ogni giro e si divide per tre.|The first interval uses positive cosine and a nonnegative numerator. In the second, cosine is negative and the numerator nonpositive. Include the numerator zeros. Check the second arc. Repeat every full turn and divide by three.|En el primer intervalo el coseno es positivo y el numerador no negativo. En el segundo el coseno es negativo y el numerador no positivo. Se incluyen los ceros del numerador. Se comprueba el segundo arco. Se repite cada vuelta y se divide por tres.')
 s(3,gen('Riscrivi con l’angolo metà conservando gli zeri esclusi del seno.|Use the half angle and retain the excluded zeros of sine.|Usa el ángulo mitad respetando los ceros excluidos del seno.'),d,a=>[T`\frac{1+\cos${shift(a)}}{\sin${shift(a)}}\ge1`,I(-a,6-a,12,'(]')],
 [T`u=x+\frac\pi4,\qquad u\ne k\pi`,T`\frac{2\cos^2\frac u2}{2\sin\frac u2\cos\frac u2}=\cot\frac u2`,T`0<\frac u2<\pi,\quad\cot\frac u2\ge1\ \iff\ 0<\frac u2\le\frac\pi4`,T`0<u\le\frac\pi2,\qquad u=\frac\pi2\ \Rightarrow\ \frac{1+0}1=1`],
 'Il seno iniziale diverso da zero permette di cancellare il coseno dell’angolo metà. Su un giro la cotangente dell’angolo metà scende fino a uno e poi sotto uno. L’estremo destro è ammesso. Si sottrae la fase e si ripete ogni giro.|The nonzero original sine allows cancellation of the half-angle cosine. Over a turn the half-angle cotangent decreases to one and then below it. The right endpoint is allowed. Subtract the phase and repeat every full turn.|El seno inicial no nulo permite cancelar el coseno del ángulo mitad. En una vuelta la cotangente del ángulo mitad baja hasta uno y luego por debajo de uno. Se admite el extremo derecho. Se resta la fase y se repite cada vuelta.')

 parte('domini','Sistemi e domini di funzioni|Systems and function domains|Sistemas y dominios de funciones',['sistemi-disequazioni','dominio-funzioni-goniometriche','soluzioni-intervallo'])
 s(1,gen('Trova gli archi comuni alle due condizioni.|Find the arcs common to both conditions.|Halla los arcos comunes a las dos condiciones.'),n,a=>[sys(T`\sin(${a}x)\ge0`,T`2\cos(${a}x)<\sqrt3`),I(1,6,6*a,'(]',2,a)],
 [T`u=3x,\qquad0\le u<2\pi`,T`\sin u\ge0\ \iff\ 0\le u\le\pi`,T`2\cos u<\sqrt3\ \iff\ \frac\pi6<u<\frac{11\pi}6`,T`\frac\pi6<u\le\pi,\quad\sin\pi=0,\quad2\cos\pi=-2`],
 'Si intersecano il semicerchio superiore e la parte alla sinistra della corda verticale. L’angolo pi greco soddisfa entrambe le condizioni. L’altro estremo è escluso dal confronto stretto. Per tornare alla variabile iniziale si divide per tre.|Intersect the upper semicircle with the part to the left of the vertical chord. The angle pi satisfies both conditions. Strict inequality excludes the other endpoint. Divide by three to return to the original variable.|Se interseca la semicircunferencia superior con la parte a la izquierda de la cuerda vertical. El ángulo pi cumple ambas condiciones. La desigualdad estricta excluye el otro extremo. Se divide por tres para volver a la variable inicial.',
 circle('Corda verticale e diametro orizzontale','Vertical chord and horizontal diameter','Cuerda vertical y diámetro horizontal','2.598,-1.5 2.598,1.5;0,0 2.598,1.5;0,0 2.598,-1.5','2.96,1.93,A;2.96,-2.05,B','2.598,1.5;2.598,-1.5'))
 s(2,gen('Determina il dominio reale del quoziente.|Find the real domain of the quotient.|Determina el dominio real del cociente.'),n,a=>[T`f(x)=\frac{\sqrt{2\cos(${a}x)+1}}{\sin(${a}x)}`,two(I(-2,0,3*a,'[)',2,a),I(0,2,3*a,'(]',2,a))])
 s(3,gen('Determina il dominio reale della radice del logaritmo naturale.|Find the real domain of the square root of the natural logarithm.|Determina el dominio real de la raíz del logaritmo natural.'),d,a=>[T`f(x)=\sqrt{\ln\left(2\sin${shift(a)}\right)}`,I(2-a,10-a,12,'[]')],
 [T`u=x+\frac\pi4,\quad 2\sin u>0,\quad\ln(2\sin u)\ge0`,T`2\sin u\ge1\ \iff\ \sin u\ge\frac12`,T`\frac\pi6+2k\pi\le u\le\frac{5\pi}6+2k\pi`,T`x=-\frac\pi{12}\ \Rightarrow\ \sqrt{\ln 1}=0`],
 'Il logaritmo esiste per un argomento positivo. Per la radice serve inoltre un logaritmo non negativo, quindi l’argomento deve essere almeno uno. Questa seconda richiesta include già la prima. Il controllo conferma che la radice può annullarsi.|The logarithm requires a positive argument. The square root also requires a nonnegative logarithm, so its argument must be at least one. This includes the first requirement. The check confirms the square root can vanish.|El logaritmo exige un argumento positivo. La raíz exige además un logaritmo no negativo, así que el argumento debe ser al menos uno. Esta condición incluye la primera. La comprobación confirma que la raíz puede anularse.')
}
