export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,5],[3,8],[4,7],[5,11],[6,9],[7,12]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const O=(...v)=>T`\left(${v.join(',')}\right)`
 const sys=(...v)=>T`\begin{cases}${v.join(T`\\`)}\end{cases}`
 function s(l,t,f,g,passi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(g){
     const [q,r]=f(...g)
     guida(t,[q,...passi,String(r)],nota)
   }
 }
 const imp=(a,b,c)=>P([a,'x'],[b,'y'],[c])+'=0'
 const AB=(a,b,c,d)=>T`A${O(a,b)},\quad B${O(c,d)}`
 const ABC=(a,b,c,d,e,f)=>T`${AB(a,b,c,d)},\quad C${O(e,f)}`
 const E=(a,b)=>T`\{${a},${b}\}`
 const sq=(h,v='x')=>h===0?v+'^2':'('+P([1,v],[-h])+')^2'
 const circle=(h,k,q)=>T`${sq(h)}+${sq(k,'y')}=${q}`
 const C=(a,b)=>'C'+O(a,b)
 const points='Trovare tutti i punti comuni.|Find all common points.|Hallar todos los puntos comunes.'
 const number=T`Indicare il numero $N$ di punti comuni.|Give the number $N$ of common points.|Indicar el número $N$ de puntos comunes.`
 parte('centro','Centro, raggio e forma generale|Centre, radius and general form|Centro, radio y forma general',['centro','generale'])
 s(1,T`Scrivere l’equazione della circonferenza di centro $C$ e raggio $r$.|Write the equation of the circle with centre $C$ and radius $r$.|Escribir la ecuación de la circunferencia de centro $C$ y radio $r$.`,
 (a,b)=>[T`${C(-b,a)},\quad r=${a+b}`,circle(-b,a,(a+b)**2)],
 [3,7],[T`CP^2=[x-(-7)]^2+(y-3)^2`,T`CP^2=10^2=100`],
 T`Si impone la stessa distanza dal centro a tutti i punti della circonferenza. L’ascissa negativa del centro produce un segno più nel quadrato. Il punto $(3,3)$ soddisfa l’equazione e dista dieci dal centro.|All points on the circle have the same distance from its centre. The negative first coordinate of the centre gives a plus sign inside the square. The point $(3,3)$ satisfies the equation and is ten units from the centre.|Todos los puntos de la circunferencia tienen la misma distancia al centro. La abscisa negativa del centro da un signo positivo dentro del cuadrado. El punto $(3,3)$ cumple la ecuación y dista diez del centro.`)
 s(2,T`Completare i quadrati e trovare centro $C$ e raggio $r$.|Complete the squares and find the centre $C$ and radius $r$.|Completar los cuadrados y hallar el centro $C$ y el radio $r$.`,
 (a,b)=>[P([1,'x^2'],[1,'y^2'],[-2*a,'x'],[2*b,'y'],[-2*a*b])+'=0',T`${C(a,-b)},\quad r=${a+b}`])
 s(3,T`Trovare $k$ affinché il luogo sia un solo punto e indicarne le coordinate.|Find $k$ making the locus a single point and give its coordinates.|Hallar $k$ para que el lugar geométrico sea un solo punto e indicar sus coordenadas.`,
 (a,b)=>[T`x^2+y^2+${2*a}x-${2*(b+2)}y+k=0`,T`k=${a*a+(b+2)**2},\quad ${C(-a,b+2)}`],
 [3,5],[T`(x+3)^2-9+(y-7)^2-49+k=0`,T`(x+3)^2+(y-7)^2=58-k`,T`58-k=0\iff k=58`],
 T`Per ottenere un solo punto il quadrato del raggio deve annullarsi. Entrambi i quadrati a sinistra valgono allora zero. Un parametro maggiore darebbe un insieme vuoto, uno minore una circonferenza di raggio positivo.|A single point requires zero squared radius. Both squares on the left must then vanish. A larger parameter gives the empty set and a smaller one gives a circle of positive radius.|Un solo punto exige que el cuadrado del radio sea cero. Los dos cuadrados de la izquierda se anulan. Un parámetro mayor daría el conjunto vacío y uno menor una circunferencia de radio positivo.`)

 parte('posizione','Punti rispetto alla circonferenza|Points relative to a circle|Puntos respecto a la circunferencia',['punti','distanza-curva','centro'])
 s(1,T`Quale dei punti $A,B$ appartiene alla circonferenza?|Which of $A,B$ lies on the circle?|¿Cuál de los puntos $A,B$ pertenece a la circunferencia?`,
 (a,b)=>{
  const u=O(a+3,b-4),v=O(a+3,b+3)
  return [T`${circle(a,b,25)},\qquad A${a%2?u:v},\quad B${a%2?v:u}`,a%2?'A'+u:'B'+u]
 })
 s(2,T`Calcolare la distanza minima di $P$ dalla circonferenza, misurata fino al bordo.|Find the shortest distance from $P$ to the circumference of the circle.|Calcular la distancia mínima de $P$ a la circunferencia, medida hasta el borde.`,
 (a,b)=>[T`${circle(-b,a,(4*a)**2)},\qquad P${O(3-b,a+4)}`,'d='+(4*a-5)],
 [3,7],[T`C=(-7,3),\quad r=\sqrt{144}=12`,T`CP=\sqrt{3^2+4^2}=5`,T`d=\lvert CP-r\rvert=\lvert5-12\rvert`],
 T`Il punto è interno. Si prolunga il segmento dal centro al punto fino al bordo. La distanza cercata completa il raggio. Si verifica che $5+7=12$.|The point is inside. Extend the segment from the centre through the point to the boundary. The missing length completes the radius. Check that $5+7=12$.|El punto es interior. Se prolonga el segmento desde el centro por el punto hasta el borde. La distancia pedida completa el radio. Se comprueba que $5+7=12$.`)
 s(3,T`Per quali valori di $t$ il punto $P$ è strettamente interno?|For which values of $t$ is $P$ strictly inside the circle?|¿Para qué valores de $t$ es $P$ estrictamente interior?`,
 (a,b)=>[T`${circle(a,-b,25*a*a)},\quad P${O('t',3*a-b)}`,T`${-3*a}<t<${5*a}`],
 [3,7],[T`(t-3)^2+(2+7)^2<225`,T`(t-3)^2<144\iff -12<t-3<12`],
 T`Si confrontano il quadrato della distanza e quello del raggio. Si aggiunge tre ai tre membri. Agli estremi la distanza è $\sqrt{144+81}=15$, quindi si tratta di punti sul bordo e vanno esclusi.|Compare squared distance with squared radius. Add three to all three parts. At the endpoints the distance is $\sqrt{144+81}=15$, placing them on the boundary, so exclude them.|Se comparan el cuadrado de la distancia y el del radio. Se suma tres a los tres miembros. En los extremos la distancia es $\sqrt{144+81}=15$, por lo que están en el borde y se excluyen.`)

 parte('ricostruire','Costruzioni da punti assegnati|Constructing circles from points|Construcciones a partir de puntos',['diametro','tre-punti','centro'])
 s(1,T`Trovare l’estremo $B$ del diametro, dati l’altro estremo $A$ e il centro $C$.|Find endpoint $B$ of the diameter given the other endpoint $A$ and the centre $C$.|Hallar el extremo $B$ del diámetro conocidos el otro extremo $A$ y el centro $C$.`,
 (a,b)=>[T`A${O(-a,2*b)},\quad ${C(b,-a)}`,'B'+O(2*b+a,-2*a-2*b)])
 s(2,T`Determinare la circonferenza con diametro $AB$.|Find the circle with diameter $AB$.|Hallar la circunferencia de diámetro $AB$.`,
 (a,b)=>[AB(-a,-b,3*a,b),circle(a,0,4*a*a+b*b)],
 [3,7],[T`C=\left(\frac{-3+9}2,\frac{-7+7}2\right)=(3,0)`,T`r^2=CA^2=(-3-3)^2+(-7)^2=85`],
 T`Il centro è il punto medio del diametro. Si calcola direttamente il quadrato del raggio. Il controllo dall’altro estremo dà $(9-3)^2+7^2=85$.|The centre bisects the diameter. Calculate the squared radius directly. Checking from the other endpoint gives $(9-3)^2+7^2=85$.|El centro es el punto medio del diámetro. Se calcula directamente el cuadrado del radio. La comprobación desde el otro extremo da $(9-3)^2+7^2=85$.`)
 s(3,T`Trovare la circonferenza passante per i tre punti $A,B,C$.|Find the circle through the three points $A,B,C$.|Hallar la circunferencia que pasa por los tres puntos $A,B,C$.`,
 (a,b)=>[ABC(-a,b,3*a,b,a,b+2*a),circle(a,b,4*a*a)],
 [3,7],[T`M_{AB}=(3,7),\qquad O=(3,k)`,T`OA^2=OC^2\iff 36+(7-k)^2=(13-k)^2`,T`85-14k=169-26k,\quad12k=84,\quad k=7`],
 T`Il centro sta sull’asse della corda orizzontale, quindi ha ascissa tre. Uguagliando le distanze dal primo e dal terzo punto si trova l’ordinata. Tutti e tre i punti distano sei dal centro.|The centre is on the perpendicular bisector of the horizontal chord, giving first coordinate three. Equating distances to the first and third points gives its height. All three points are six units from the centre.|El centro está en la mediatriz de la cuerda horizontal, por lo que su abscisa es tres. Al igualar las distancias al primer y al tercer punto se halla la ordenada. Los tres puntos distan seis del centro.`)


 parte('intersezioni','Intersezioni con una retta|Intersections with a line|Intersecciones con una recta',['intersezioni','distanza-retta'])
 s(1,number,(a,b)=>{
  const j=a%3
  return [sys(circle(-b,a,a*a),'y='+(2*a+j-1)),'N='+(2-j)]
 },[4,6],[T`C=(-6,4),\quad r=4,\qquad d=\lvert8-4\rvert=4`,T`(x+6)^2+16=16\iff x=-6`],
 T`La distanza del centro dalla retta coincide con il raggio. La retta è tangente e la sostituzione conferma che il punto comune è solo $(-6,8)$.|The centre’s distance to the line equals the radius. The line is tangent and substitution confirms that the only common point is $(-6,8)$.|La distancia del centro a la recta coincide con el radio. La recta es tangente y la sustitución confirma que el único punto común es $(-6,8)$.`)
 s(2,'Trovare i punti comuni alla circonferenza e alla retta verticale.|Find the intersections of the circle and the vertical line.|Hallar los puntos comunes de la circunferencia y la recta vertical.',(a,b)=>[sys(circle(-a,b,25*a*a),'x='+2*a),E(O(2*a,b-4*a),O(2*a,b+4*a))])
 s(3,points,(a,b)=>[sys(circle(b,a,2*a*a),'y=x-'+(b-a)),E(O(b-a,0),O(b+a,2*a))],
 [3,7],[T`(x-7)^2+(x-4-3)^2=18`,T`2(x-7)^2=18,\quad x=7\pm3`,T`x=4\Rightarrow y=0,\qquad x=10\Rightarrow y=6`],
 T`Si sostituisce l’ordinata data dalla retta e si raccolgono due quadrati identici. Le due coppie sono simmetriche rispetto al centro $(7,3)$, perché la retta passa per il centro.|Substitute the height given by the line and combine two equal squares. The pairs are symmetric about the centre $(7,3)$ because the line passes through it.|Se sustituye la ordenada dada por la recta y se agrupan dos cuadrados iguales. Los pares son simétricos respecto al centro $(7,3)$ porque la recta pasa por él.`)

 parte('tangenti','Raggi e tangenti|Radii and tangents|Radios y tangentes',['tangenti','distanza-retta','punti'])
 s(1,T`Trovare la tangente nel punto $P$ della circonferenza.|Find the tangent at point $P$ on the circle.|Hallar la tangente en el punto $P$ de la circunferencia.`,
 (a,b)=>[T`${circle(-a,b,25)},\qquad P${O(3-a,b+4)}`,imp(3,4,3*a-4*b-25)],
 [3,7],[T`C=(-3,7),\quad P=(0,11),\qquad CP^2=3^2+4^2=25`,T`3(x-0)+4(y-11)=0`],
 T`Il raggio ha componenti tre e quattro. La tangente è perpendicolare al raggio e passa per il punto assegnato. La distanza del centro dalla retta vale $\dfrac{\lvert-9+28-44\rvert}5=5$.|The radius vector has components three and four. The tangent is perpendicular to it and passes through the given point. The distance from the centre to the line is $\dfrac{\lvert-9+28-44\rvert}5=5$.|El radio tiene componentes tres y cuatro. La tangente es perpendicular al radio y pasa por el punto dado. La distancia del centro a la recta vale $\dfrac{\lvert-9+28-44\rvert}5=5$.`)
 s(2,T`Per quali valori di $q$ la retta è tangente?|For which values of $q$ is the line tangent?|¿Para qué valores de $q$ es tangente la recta?`,
 (a,b)=>[sys(circle(b,a,a*a),'3x-4y=q'),T`q\in${E(3*b-9*a,3*b+a)}`])
 s(3,T`Trovare i due punti di contatto delle tangenti condotte da $T$.|Find the two points of contact of the tangents drawn from $T$.|Hallar los puntos de contacto de las dos tangentes trazadas desde $T$.`,
 (a,b)=>[T`${circle(b,0,225*a*a)},\qquad T${O(b+25*a,0)}`,E(O(b+9*a,-12*a),O(b+9*a,12*a))],
 [2,7],[T`C=(7,0),\quad T=(57,0),\quad P=(x,y)`,T`(x-7)(57-7)+y\cdot0=900\iff x=25`,T`y^2=900-18^2=576,\qquad y=\pm24`],
 T`Si impone il passaggio del punto esterno nell’equazione della tangente in un contatto incognito. Si trova così la sua ascissa. Per entrambi i punti la perpendicolarità si verifica con $18\cdot32-24^2=0$.|Require the tangent at the unknown contact point to pass through the external point. This fixes the first coordinate. For both contacts the perpendicularity check gives $18\cdot32-24^2=0$.|Se impone que la tangente en un punto de contacto desconocido pase por el punto exterior. Así se fija su abscisa. Para ambos contactos la perpendicularidad se comprueba con $18\cdot32-24^2=0$.`)

 parte('corde','Corde e distanze dal centro|Chords and distances from the centre|Cuerdas y distancias al centro',['corde','corde-e-distanza','distanza-retta'])
 s(1,T`Le corde $A,B$ distano $d_A,d_B$ dal centro di una circonferenza di raggio $r$. Indicare la più lunga.|Chords $A,B$ are at distances $d_A,d_B$ from the centre of a circle of radius $r$. Identify the longer chord.|Las cuerdas $A,B$ distan $d_A,d_B$ del centro de una circunferencia de radio $r$. Indicar la más larga.`,
 (a,b)=>[T`r=${b+a},\quad d_A=${2*a},\quad d_B=${b}`,2*a<b?'A':'B'])
 s(2,T`Una corda di lunghezza $L$ dista $d$ dal centro. Trovare il raggio $r$.|A chord of length $L$ is at distance $d$ from the centre. Find the radius $r$.|Una cuerda de longitud $L$ dista $d$ del centro. Hallar el radio $r$.`,
 (a,b)=>[T`L=${8*a},\quad d=${3*a}`,'r='+5*a],
 [8,3],[T`\frac{L}2=\frac{64}2=32`,T`r^2=32^2+24^2=1024+576=1600`],
 T`La perpendicolare dal centro divide la corda in due parti uguali. Il raggio è l’ipotenusa del triangolo rettangolo che ha per cateti metà corda e la distanza. Si sceglie la radice positiva e si verifica $40^2=1600$.|The perpendicular from the centre bisects the chord. The radius is the hypotenuse of a right triangle with half the chord and the distance as legs. Take the positive root and check $40^2=1600$.|La perpendicular desde el centro divide la cuerda en dos partes iguales. El radio es la hipotenusa del triángulo rectángulo de catetos la semicuerda y la distancia. Se toma la raíz positiva y se comprueba $40^2=1600$.`)
 s(3,T`Trovare i valori di $q$ per cui la retta taglia una corda di lunghezza $L$.|Find the values of $q$ for which the line cuts a chord of length $L$.|Hallar los valores de $q$ para los que la recta corta una cuerda de longitud $L$.`,
 (a,b)=>[T`${sys(circle(-a,b,25*a*a),'4x+3y=q')}\qquad L=${8*a}`,T`q\in${E(3*b-19*a,3*b+11*a)}`],
 [3,7],[T`d^2=15^2-12^2=81,\qquad d=9`,T`\frac{\lvert4(-3)+3\cdot7-q\rvert}5=9`,T`\lvert9-q\rvert=45,\qquad q=9\pm45`],
 T`Il triangolo formato da raggio, semicorda e perpendicolare dal centro dà la distanza cercata. Ci sono due parallele a tale distanza. Il controllo della lunghezza dà $2\sqrt{225-81}=24$.|Use the right triangle formed by the radius, half the chord and the perpendicular from the centre to find the distance. Two parallel lines have this distance. The chord length checks out as $2\sqrt{225-81}=24$.|El triángulo formado por el radio, la semicuerda y la perpendicular desde el centro da la distancia. Hay dos paralelas a esa distancia. Se comprueba la longitud con $2\sqrt{225-81}=24$.`)


 parte('reciproche','Posizioni reciproche di due circonferenze|Relative positions of two circles|Posiciones relativas de dos circunferencias',['asse-radicale','centro','distanza-curva'])
 s(1,T`Due circonferenze hanno raggi $r_1,r_2$ e centri a distanza $d$. Determinare il numero $N$ di punti comuni.|Two circles have radii $r_1,r_2$ and centres a distance $d$ apart. Find the number $N$ of common points.|Dos circunferencias tienen radios $r_1,r_2$ y centros a distancia $d$. Hallar el número $N$ de puntos comunes.`,
 (a,b)=>[T`r_1=${b},\quad r_2=${a},\quad d=${a+b+a%3-1}`,'N='+(2-a%3)],
 [3,7],[T`r_1-r_2=7-3=4,\qquad r_1+r_2=10`,T`4<9<10`],
 T`Si confronta la distanza dei centri con la differenza positiva e la somma dei raggi. I tre valori formano un triangolo non degenere. Ci sono due vertici possibili, simmetrici rispetto alla retta dei centri.|Compare the distance between the centres with the positive difference and sum of the radii. The three lengths form a nondegenerate triangle. Two possible vertices are reflections across the line of centres.|Se compara la distancia entre centros con la diferencia positiva y la suma de los radios. Las tres longitudes forman un triángulo no degenerado. Hay dos vértices posibles, simétricos respecto a la recta de los centros.`)
 s(2,T`La prima circonferenza ha raggio $r$ e i centri distano $d$. Per quali raggi $s$ della seconda circonferenza si ha tangenza?|The first circle has radius $r$ and the centres are distance $d$ apart. For which radii $s$ of the second circle are the circles tangent?|La primera circunferencia tiene radio $r$ y los centros distan $d$. ¿Para qué radios $s$ de la segunda circunferencia hay tangencia?`,
 (a,b)=>[T`r=${a},\quad d=${b}`,T`s\in${E(b-a,b+a)}`])
 s(3,T`Trovare l’intervallo dei valori di $s>0$ per cui le circonferenze hanno due punti comuni distinti.|Find the interval of values of $s>0$ giving two distinct common points.|Hallar el intervalo de valores de $s>0$ para que haya dos puntos comunes distintos.`,
 (a,b)=>[sys(circle(-a,b,a*a),circle(2*a,b,'s^2')),T`${2*a}<s<${4*a}`],
 [3,7],[T`C_1=(-3,7),\quad C_2=(6,7),\quad d=9`,T`\lvert3-s\rvert<9<3+s`,T`-6<s<12,\qquad s>6`],
 T`Le due disuguaglianze devono valere insieme. Al limite inferiore le circonferenze si toccano esternamente, al superiore si toccano internamente. In entrambi i casi si ha un solo punto e quindi gli estremi sono esclusi.|Both inequalities must hold. At the lower limit the circles touch externally and at the upper limit internally. In both cases there is only one common point, so exclude the endpoints.|Las dos desigualdades deben cumplirse a la vez. En el límite inferior la tangencia es exterior y en el superior es interior. En ambos casos solo hay un punto común y los extremos quedan excluidos.`)

 parte('asse','Asse radicale e punti comuni|Radical axis and common points|Eje radical y puntos comunes',['asse-radicale','intersezioni','generale'])
 s(1,'Scrivere l’equazione dell’asse radicale.|Write the equation of the radical axis.|Escribir la ecuación del eje radical.',
 (a,b)=>[sys(circle(-a,b,4*b*b),circle(b,-a,4*b*b+2*a*(a+b))),imp(1,-1,a)])
 s(2,points,(a,b)=>[sys(circle(-a,b,5*a*a),circle(a,b,5*a*a)),E(O(0,b-2*a),O(0,b+2*a))],
 [3,7],[T`(x+3)^2-(x-3)^2=0\iff 12x=0`,T`x=0,\quad 9+(y-7)^2=45`,T`(y-7)^2=36,\qquad y=7\pm6`],
 T`Sottraendo le equazioni si trova l’asse radicale. Lo si interseca con la prima circonferenza. I centri sono simmetrici rispetto all’asse verticale e in entrambi i punti la distanza al quadrato da ogni centro vale $9+36=45$.|Subtract the equations to find the radical axis. Intersect it with the first circle. The centres are reflections in the vertical axis and both points have squared distance $9+36=45$ from either centre.|Se restan las ecuaciones para hallar el eje radical y se corta con la primera circunferencia. Los centros son simétricos respecto al eje vertical. En ambos puntos la distancia al cuadrado a cada centro es $9+36=45$.`)
 s(3,T`Per quale valore di $k$ l’asse radicale passa per $P$?|For which value of $k$ does the radical axis pass through $P$?|¿Para qué valor de $k$ pasa el eje radical por $P$?`,
 (a,b)=>[T`${sys(circle(0,0,b*b),circle(a,0,'k'))}\qquad P${O(-a,b)}`,'k='+(b*b+3*a*a)],
 [3,7],[T`x^2+y^2-49=(x-3)^2+y^2-k`,T`6x=58-k,\qquad 6(-3)=58-k`,T`k=58+18=76`],
 T`Sull’asse radicale le due espressioni portate a zero devono avere lo stesso valore. Non occorre che il punto sia sulle circonferenze. La verifica dà $9+49-49=36+49-76=9$.|On the radical axis both expressions in zero form must have equal values. The point need not lie on either circle. The check gives $9+49-49=36+49-76=9$.|En el eje radical las dos expresiones igualadas a cero deben tomar el mismo valor. El punto no tiene que estar en las circunferencias. La comprobación da $9+49-49=36+49-76=9$.`)
}
