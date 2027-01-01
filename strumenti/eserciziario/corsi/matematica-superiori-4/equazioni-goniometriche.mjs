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

 const fam=(a,b,c=2,m=1)=>'x='+(a?pi(a,b)+'+':'')+K(c,m)
 const alt=(...z)=>rows(...z.map(i=>fam(...i)))
 parte('elementari','Argomento lineare e periodicità|Linear arguments and periodicity|Argumento lineal y periodicidad',['equazione-goniometrica','soluzioni-periodiche','equazione-seno','equazione-coseno','equazione-tangente','argomento-lineare'])
 s(1,gen('Risolvi in seno dividendo anche il periodo per il coefficiente di x.|Solve the sine equation, dividing the period by the coefficient of x as well.|Resuelve la ecuación en seno dividiendo también el periodo por el coeficiente de x.'),n,a=>[T`2\sin(${a}x)=-\sqrt3`,alt([4,3*a,2,a],[5,3*a,2,a])],
 [T`u=3x,\quad\sin u=-\frac{\sqrt3}2`,T`u=\frac{4\pi}3+2k\pi\quad\lor\quad u=\frac{5\pi}3+2k\pi`,T`3\cdot\frac{4\pi}9=\frac{4\pi}3,\quad3\cdot\frac{5\pi}9=\frac{5\pi}3`],
 'Il seno è negativo nel terzo e nel quarto quadrante. Si parte dall’angolo di riferimento di un terzo di pi greco. Si divide ogni soluzione per tre. Moltiplicando per tre si ritrovano gli angoli e il periodo iniziali.|Sine is negative in the third and fourth quadrants. Use a reference angle of one third of pi. Divide each solution by three. Multiplication by three recovers the original angles and period.|El seno es negativo en el tercer y cuarto cuadrante. Se usa un ángulo de referencia de un tercio de pi. Se divide cada solución por tres. Al multiplicar por tres se recuperan los ángulos y el periodo iniciales.')
 s(2,gen('Risolvi in coseno tenendo conto dello spostamento.|Solve the cosine equation, allowing for the shift.|Resuelve la ecuación en coseno teniendo en cuenta el desplazamiento.'),d,a=>[T`2\cos${shift(a)}=-\sqrt2`,alt([9-a,12],[15-a,12])])
 s(3,gen('Risolvi in tangente e verifica che gli angoli siano ammessi.|Solve for the tangent and check that all angles are allowed.|Resuelve la ecuación en tangente y comprueba que los ángulos sean admisibles.'),n,a=>[T`\tan\left(${a}x-\frac\pi6\right)=-1`,fam(-1,12*a,1,a)],
 [T`3x-\frac\pi6=-\frac\pi4+k\pi`,T`3x=-\frac\pi{12}+k\pi`,T`\cos^2\left(-\frac\pi4+k\pi\right)=\frac12>0`],
 'La tangente vale meno uno a meno un quarto di pi greco e si ripete ogni mezzo giro. Si aggiunge lo spostamento e si divide per tre. Il coseno degli argomenti trovati è diverso da zero.|Tangent equals minus one at negative one quarter of pi and repeats every half turn. Add the shift and divide by three. The cosine at every resulting argument is nonzero.|La tangente vale menos uno en menos un cuarto de pi y se repite cada media vuelta. Se suma el desplazamiento y se divide por tres. El coseno de todos los argumentos obtenidos es distinto de cero.')

 parte('confronti','Confronti tra angoli|Comparing angles|Comparación de ángulos',['stesso-seno','seno-uguale-coseno','argomento-lineare'])
 s(1,gen('Risolvi usando i due casi di uguaglianza dei seni.|Solve using both cases of equal sines.|Resuelve usando los dos casos de igualdad de senos.'),[2,6,8,10,12,14,16,18,4],a=>[T`\sin(${a}x)=\sin x`,alt([0,1,2,a-1],[1,a+1,2,a+1])],
 [T`4x=x+2k\pi\quad\lor\quad4x=\pi-x+2k\pi`,T`3x=2k\pi\quad\lor\quad5x=\pi+2k\pi`,T`\sin0=0,\qquad\sin\frac{4\pi}5=\sin\frac\pi5`],
 'Due angoli con lo stesso seno coincidono oppure sono supplementari a meno di giri interi. Si isolano le incognite nei due casi. Con indice zero si verifica una soluzione di ciascuna famiglia.|Angles with equal sine are equal or supplementary up to complete turns. Isolate the unknown in both cases. Setting the index to zero checks one solution in each family.|Los ángulos con el mismo seno son iguales o suplementarios salvo vueltas completas. Se despeja la incógnita en los dos casos. Con índice cero se comprueba una solución de cada familia.')
 s(2,gen('Usa la parità e il periodo del coseno per risolvere.|Solve using evenness and periodicity of cosine.|Resuelve usando la paridad y el periodo del coseno.'),n,a=>[T`\cos(${a}x)=\cos\left(\frac\pi3-x\right)`,alt([1,3*(a+1),2,a+1],[-1,3*(a-1),2,a-1])])
 s(3,gen('Riscrivi il coseno come seno dell’angolo complementare e risolvi.|Rewrite cosine as the sine of the complementary angle and solve.|Escribe el coseno como seno del ángulo complementario y resuelve.'),[11,...n.slice(1)],a=>[T`\sin(${a}x)=\cos x`,alt([1,2*(a+1),2,a+1],[1,2*(a-1),2,a-1])],
 [T`\sin(3x)=\sin\left(\frac\pi2-x\right)`,T`3x=\frac\pi2-x+2k\pi\quad\lor\quad3x=\frac\pi2+x+2k\pi`,T`4x=\frac\pi2+2k\pi\quad\lor\quad2x=\frac\pi2+2k\pi`,T`\sin\frac{3\pi}8=\cos\frac\pi8,\quad\sin\frac{3\pi}4=\cos\frac\pi4`],
 'Il supplementare del complementare si ottiene aggiungendo l’angolo a mezzo pi greco. I due segni portano a coefficienti diversi. I controlli usano il primo angolo positivo di ciascuna famiglia.|The supplement of the complement is half of pi plus the angle. The two signs give different coefficients. Check the first positive angle in each family.|El suplemento del complementario es medio pi más el ángulo. Los dos signos llevan a coeficientes distintos. Se comprueba el primer ángulo positivo de cada familia.')

 parte('sostituzione','Sostituzione e prodotto nullo|Substitution and zero products|Sustitución y producto nulo',['sostituzione','annullamento-prodotto','uso-formule','casi-particolari'])
 s(1,gen('Poni il seno uguale a una nuova incognita e risolvi.|Substitute a new unknown for sine and solve.|Sustituye el seno por una nueva incógnita y resuelve.'),[...n.slice(0,8),11],a=>{
  const h=a%2?1:-1
  return [T`2\sin^2 x+${2*a-h}\sin x${h>0?'-':'+'}${a}=0`,alt([h,6],[6-h,6])]
 },[T`u=\sin x,\qquad -1\le u\le1`,T`2u^2+21u-11=(2u-1)(u+11)=0`,T`u=-11<-1,\qquad u=\frac12`,T`2\cdot\frac14+21\cdot\frac12-11=0`],
 'Si scompone il trinomio e si esclude la radice fuori dall’intervallo del seno. Il valore ammesso corrisponde a due punti della circonferenza nel semipiano superiore. La sostituzione verifica entrambi.|Factor the quadratic and reject the root outside the sine range. The allowed value corresponds to two points on the upper semicircle. Substitution checks both.|Se factoriza el trinomio y se descarta la raíz fuera del recorrido del seno. El valor admitido corresponde a dos puntos de la semicircunferencia superior. La sustitución comprueba ambos.')
 s(2,gen('Considera entrambi i segni del coseno e usa il periodo del quadrato.|Use both signs of cosine and the period of its square.|Considera ambos signos del coseno y usa el periodo del cuadrado.'),d,a=>[T`4\cos^2${shift(a)}=3`,alt([2-a,12,1],[-2-a,12,1])])
 s(3,gen('Risolvi usando la duplicazione senza dividere per il coseno.|Solve by doubling angles without dividing by cosine.|Resuelve usando la duplicación sin dividir por el coseno.'),n,a=>[T`\sin(${2*a}x)=\cos(${a}x)`,alt([1,2*a,1,a],[1,6*a,2,a],[5,6*a,2,a])],
 [T`u=3x,\quad2\sin u\cos u=\cos u`,T`\cos u(2\sin u-1)=0`,T`u=\frac\pi2+k\pi\quad\lor\quad\sin u=\frac12`,T`x=\frac\pi6\ \Longrightarrow\ \sin\pi=\cos\frac\pi2=0`],
 'Si raccoglie il coseno dopo aver portato i termini a sinistra. Il controllo mostra una radice che si perderebbe dividendo per il coseno. Dal secondo fattore si ottengono altre due famiglie dividendo gli angoli per tre.|Move the terms to the left and factor out cosine. The check shows a root that division by cosine would lose. The second factor gives two more families after dividing the angles by three.|Se reúnen los términos a la izquierda y se saca el coseno como factor común. La comprobación muestra una raíz que se perdería al dividir por el coseno. El segundo factor da otras dos familias al dividir los ángulos por tres.')


 parte('lineari','Combinazioni lineari di seno e coseno|Linear combinations of sine and cosine|Combinaciones lineales de seno y coseno',['equazioni-lineari','angolo-aggiunto','metodo-grafico','metodo-parametriche'])
 s(1,gen('Usa la retta che passa per il centro della circonferenza unitaria per risolvere.|Solve using the line through the center of the unit circle.|Resuelve usando la recta que pasa por el centro de la circunferencia unidad.'),d,a=>[T`\sin${shift(a)}+\cos${shift(a)}=0`,fam(-3-a,12,1)])
 s(2,gen('Risolvi con il metodo dell’angolo aggiunto.|Solve by introducing an auxiliary angle.|Resuelve con el método del ángulo auxiliar.'),n,a=>[T`\sqrt3\sin(${a}x)-\cos(${a}x)=1`,alt([1,3*a,2,a],[1,a,2,a])],
 [T`\sqrt3=2\cos\frac\pi6,\quad1=2\sin\frac\pi6`,T`2\sin\left(3x-\frac\pi6\right)=1`,T`3x=\frac\pi3+2k\pi\quad\lor\quad3x=\pi+2k\pi`,T`\sqrt3\cdot\frac{\sqrt3}2-\frac12=1,\quad0-(-1)=1`],
 'Si riconosce il seno di una differenza dopo aver raccolto due. L’argomento traslato ha seno pari a un mezzo. Si ripristina lo spostamento e si divide per tre. Il controllo usa i valori iniziali delle due famiglie.|Factor out two to recognize the sine of a difference. The shifted argument has sine one half. Undo the shift and divide by three. Check the first values of both families.|Al sacar dos como factor común se reconoce el seno de una diferencia. El argumento desplazado tiene seno un medio. Se deshace el desplazamiento y se divide por tres. Se comprueban los primeros valores de ambas familias.')
 s(3,gen(T`Risolvi con $t=\tan\dfrac x2$ controllando separatamente gli angoli esclusi.|Solve with $t=\tan\dfrac x2$, checking excluded angles separately.|Resuelve con $t=\tan\dfrac x2$ comprobando por separado los ángulos excluidos.`),n,a=>[T`\sin x+${a}\cos x=-${a}`,rows(T`x=-2\arctan(${a})+2k\pi`,fam(1,1))],
 [T`x=\pi+2k\pi\ \Longrightarrow\ 0+3(-1)=-3`,T`\frac{2t+3(1-t^2)}{1+t^2}=-3`,T`2t+3-3t^2=-3-3t^2\ \Longrightarrow\ t=-3`,T`\sin x=-\frac6{10},\quad\cos x=-\frac8{10}`,T`-\frac6{10}+3\left(-\frac8{10}\right)=-3`],
 'Negli angoli di mezzo giro la tangente dell’angolo metà non esiste. Questi angoli soddisfano l’equazione iniziale. Negli altri punti si moltiplica per il denominatore positivo e si ricava la tangente. Il controllo ricostruisce seno e coseno.|At odd multiples of half a turn the half-angle tangent is undefined. These angles satisfy the initial equation. Elsewhere multiply by the positive denominator and solve for the tangent. Reconstruct sine and cosine to check.|En los múltiplos impares de media vuelta no existe la tangente del ángulo mitad. Esos ángulos satisfacen la ecuación inicial. En los demás puntos se multiplica por el denominador positivo y se despeja la tangente. Se recuperan seno y coseno para comprobar.')

 parte('omogenee','Equazioni omogenee e riconducibili|Homogeneous equations and reductions|Ecuaciones homogéneas y reducibles',['equazioni-omogenee','riconducibili-omogenee','uso-formule'])
 s(1,gen('Riscrivi la differenza di quadrati usando il coseno doppio e risolvi.|Rewrite the difference of squares with the double-angle cosine and solve.|Reescribe la diferencia de cuadrados con el coseno doble y resuelve.'),n,a=>[T`\sin^2(${a}x)-\cos^2(${a}x)=0`,fam(1,4*a,1,2*a)],
 [T`-\cos(6x)=0`,T`6x=\frac\pi2+k\pi`,T`x=\frac\pi{12}\ \Longrightarrow\ \sin^2\frac\pi4=\cos^2\frac\pi4=\frac12`],
 'La differenza è l’opposto del coseno dell’angolo doppio. Gli zeri del coseno distano mezzo giro. Si divide per sei anche il passo fra le soluzioni e si verifica il primo valore positivo.|The difference is the negative cosine of the double angle. Consecutive cosine zeros are half a turn apart. Divide the spacing by six too and check the first positive value.|La diferencia es el opuesto del coseno del ángulo doble. Los ceros del coseno distan media vuelta. También se divide por seis la separación entre soluciones y se comprueba el primer valor positivo.')
 s(2,gen('Dopo aver controllato gli zeri del coseno, risolvi in tangente.|Check the cosine zeros, then solve in terms of tangent.|Tras comprobar los ceros del coseno, resuelve en tangente.'),n,a=>[rows(T`u=${a}x`,T`\sin^2 u-2\sin u\cos u-3\cos^2 u=0`),rows(fam(-1,4*a,1,a),T`x=\frac{\arctan(3)}{${a}}+${K(1,a)}`)])
 s(3,gen('Rendi omogenea l’equazione con la relazione fondamentale e risolvi.|Use the Pythagorean identity to make the equation homogeneous and solve.|Haz homogénea la ecuación con la identidad fundamental y resuelve.'),d,a=>[rows(T`u=x+${pi(a,12)}`,T`2\sin^2 u+\sin u\cos u+\cos^2 u=1`),alt([-a,12,1],[-3-a,12,1])],
 [T`1=\sin^2u+\cos^2u`,T`\sin^2u+\sin u\cos u=\sin u(\sin u+\cos u)=0`,T`u=k\pi\quad\lor\quad u=-\frac\pi4+k\pi`,T`x=-\frac\pi2\ \Longrightarrow\ 1-\frac12+\frac12=1`],
 'Si sostituisce uno con la somma dei quadrati. Dopo la sottrazione si raccoglie il seno e si annullano separatamente i due fattori. Da ogni argomento si sottrae un quarto di pi greco. Il controllo verifica la seconda famiglia.|Replace one by the sum of squares. Subtract, factor out sine and set each factor to zero separately. Subtract one quarter of pi from each argument. The check verifies the second family.|Se sustituye uno por la suma de cuadrados. Tras restar se extrae el seno y se iguala cada factor a cero por separado. Se resta un cuarto de pi a cada argumento. Se comprueba la segunda familia.')

 const set=(...u)=>T`\left\{${u.join(',')}\right\}`
 const turn=a=>pi((a+24)%24,12)
 parte('vincoli','Intervalli, parametri e sistemi|Intervals, parameters and systems|Intervalos, parámetros y sistemas',['soluzioni-intervallo','discussione-parametro','sistemi-goniometrici'])
 s(1,per('Trova tutte le soluzioni nell’intervallo indicato.|Find all solutions in the specified interval.|Halla todas las soluciones en el intervalo indicado.'),d,a=>[T`2\sin${shift(a)}=1`,set(...[2-a,10-a].map(v=>(v+24)%24).sort((a,b)=>a-b).map(turn))],
 [T`x+\frac\pi4=\frac\pi6+2k\pi\quad\lor\quad x+\frac\pi4=\frac{5\pi}6+2k\pi`,T`x=-\frac\pi{12}+2k\pi\quad\lor\quad x=\frac{7\pi}{12}+2k\pi`,T`-\frac\pi{12}+2\pi=\frac{23\pi}{12}`,T`\frac{23\pi}{12}+\frac\pi4=2\pi+\frac\pi6`],
 T`Si sottrae la fase nelle due famiglie con $k\in\mathbb Z$. Alla radice negativa si aggiunge un giro. Il controllo mostra che l’angolo ottenuto dà lo stesso seno del primo angolo di riferimento.|Subtract the phase in both families with $k\in\mathbb Z$. Add one turn to the negative root. The check shows that the resulting angle gives the same sine as the first reference angle.|Se resta la fase en las dos familias con $k\in\mathbb Z$. Se añade una vuelta a la raíz negativa. La comprobación muestra que el ángulo obtenido tiene el mismo seno que el primer ángulo de referencia.`)
 s(2,per(T`Per quali valori reali di $m$ ci sono esattamente due soluzioni distinte?|For which real values of $m$ are there exactly two distinct solutions?|¿Para qué valores reales de $m$ hay exactamente dos soluciones distintas?`),n,a=>[T`${a}\sin x+${a+1}\cos x=m`,T`-\sqrt{${a*a+(a+1)**2}}<m<\sqrt{${a*a+(a+1)**2}}`])
 s(3,gen('Trova le soluzioni comuni alle due equazioni.|Find the common solutions of both equations.|Halla las soluciones comunes a las dos ecuaciones.'),n,a=>[sys(T`2\sin(${a}x)=-1`,T`2\cos(${a}x)=\sqrt3`),fam(-1,6*a,2,a)],
 [T`\sin(3x)=-\frac12,\qquad\cos(3x)=\frac{\sqrt3}2`,T`3x=-\frac\pi6+2k\pi`,T`\left(-\frac12\right)^2+\left(\frac{\sqrt3}2\right)^2=1`,T`x=-\frac\pi{18}\ \Rightarrow\ 2\sin(3x)=-1,\quad2\cos(3x)=\sqrt3`],
 'Il seno negativo e il coseno positivo selezionano un punto del quarto quadrante. La somma dei quadrati conferma che il punto è sulla circonferenza. Si divide l’intera famiglia per tre e si controllano entrambe le condizioni.|Negative sine and positive cosine select a fourth-quadrant point. The sum of squares confirms it belongs to the unit circle. Divide the whole family by three and check both conditions.|El seno negativo y el coseno positivo seleccionan un punto del cuarto cuadrante. La suma de cuadrados confirma que pertenece a la circunferencia. Se divide toda la familia por tres y se comprueban las dos condiciones.')
}
