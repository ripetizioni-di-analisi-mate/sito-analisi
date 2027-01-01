import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,p,P,quad,e,dati:D,righe:G,polilinea}=coniche(b),T=String.raw
 const muovi=(h,k)=>T`\vec v=${p(h,k)}`
 const par=(h,k)=>'y='+P([1,quad('x',h)],[k])
 const circ=(h,k,r2)=>quad('x',h)+'+'+quad('y',k)+'='+r2
 const esp=(h,k,r2)=>P([1,'x^2'],[1,'y^2'],[-2*h,'x'],[-2*k,'y'],[h*h+k*k-r2])+'=0'
 const specchio=F('Riflessione rispetto alla retta verticale r|Reflection in the vertical line r|Reflexión respecto a la recta vertical r','0,-2 0,3.8;0,1.3 0.3,1.3 0.3,1','-3,1.35,P;3,1.35,Q;0.4,3.5,r;-0.38,0.44,H',{punti:'-3,1;3,1;0,1',tratteggi:'-3,1 3,1'})
 const freccia=F('Stesso spostamento per centro e punti|Same displacement for center and points|Mismo desplazamiento para centro y puntos','-2,0 2,2 1.45,2;2,2 1.67,1.54;-2,1.5 2,3.5 1.45,3.5;2,3.5 1.67,3.04','-2,-0.56,C;2.2,1.43,D;-2.32,1.91,P;2.05,3.84,Q',{cerchi:'-2,0,1.5;2,2,1.5',punti:'-2,0;2,2;-2,1.5;2,3.5'})
 parte('traslazioni','Traslare un punto o una curva|Translating points and curves|Traslación de puntos y curvas',['traslazioni'])
 s(1,'Trova il vettore che trasla $A$ in $B$.|Find the vector that translates $A$ to $B$.|Halla el vector que traslada $A$ a $B$.',
 '-5 4 2 7;8 3 6 -9;-3 -2 9 -5;14 -9 5 8;7 -5 -8 12;4 13 -7 -8',(x,y,u,v)=>[D('A'+p(x,y),'B'+p(u,v)),muovi(u-x,v-y)])
 s(2,'Applica la traslazione indicata alla circonferenza e scrivi la nuova equazione.|Translate the circle by the given vector and write its new equation.|Aplica la traslación indicada a la circunferencia y escribe la nueva ecuación.',
 '-6 4 17 2 7;-9 3 13 4 2;1 -5 19 5 9;-8 -7 23 10 3;3 4 18 2 8;-11 -4 5 3 6;-4 2 11 7 3',(h,k,n,u,v)=>[G(circ(h,k,n),muovi(u,v)),circ(h+u,k+v,n)],
 [T`C(-4;2),\quad r^2=11`,T`D(-4+7;2+3)=(3;5)`,T`(x-7+4)^2+(y-3-2)^2=11`],
 'Il centro si sposta dello stesso vettore di ogni punto della curva. Il raggio resta invariato. Si ottiene la stessa equazione sottraendo gli spostamenti dalle variabili di partenza.|The center moves by the same vector as every point on the circle. The radius is unchanged. Subtracting the shifts from the original variables gives the same equation.|El centro se desplaza según el mismo vector que cada punto de la circunferencia. El radio no cambia. Restar los desplazamientos a las variables iniciales da la misma ecuación.',freccia)
 s(3,'La traslazione indicata produce questa parabola. Ricostruisci l’equazione di partenza.|The given translation produces this parabola. Find the original equation.|La traslación indicada produce esta parábola. Recupera la ecuación inicial.',
 '3 6 8 3;4 -5 2 -8;-2 9 -7 5;6 4 -3 9;8 -2 11 5;-4 -7 2 -3;2 -1 -4 5',(h,k,u,v)=>[G(par(h,k),muovi(u,v)),par(h-u,k-v)],
 [T`V'(2;-1),\quad -\vec v=(4;-5)`,T`V(2+4;-1-5)=(6;-6)`,T`(6;-6)+(-4;5)=(2;-1)`],
 'Per tornare indietro applica al vertice il vettore opposto. L’apertura della parabola si conserva. La traslazione diretta riporta il vertice nella posizione assegnata.|To reverse the motion translate the vertex by the opposite vector. The opening is unchanged. The forward translation sends the vertex back to its given position.|Para volver al inicio aplica al vértice el vector opuesto. La abertura se conserva. La traslación directa devuelve el vértice a su posición dada.')

 parte('simmetrie','Simmetrie e ordine delle operazioni|Reflections and order of operations|Simetrías y orden de las operaciones',['simmetrie','traslazioni'])
 s(1,'Rifletti $P$ rispetto alla retta $r$. Indica il punto immagine $Q$.|Reflect $P$ in the line $r$. Give the image $Q$.|Refleja $P$ respecto a la recta $r$. Indica la imagen $Q$.',
 '-4 5 3;3 -7 5;-7 -3 -2;6 2 9;-9 4 1;-8 -2 -5;2 7 6',(x,y,h)=>[D('P'+p(x,y),T`r\colon x=${h}`),'Q'+p(2*h-x,y)],
 [T`y_Q=7,\quad\frac{2+x_Q}{2}=6`,T`x_Q=12-2=10`,T`6-2=10-6`],
 'Il segmento orizzontale tra il punto e la sua immagine ha il punto medio sulla retta. I due estremi distano quattro unità dalla retta.|The horizontal segment joining the point to its image has its midpoint on the line. Both endpoints are four units from the line.|El segmento horizontal que une el punto y su imagen tiene el punto medio en la recta. Los dos extremos distan cuatro unidades de la recta.',specchio)
 s(2,'Rifletti la parabola nella bisettrice $y=x$. Scrivi l’equazione della curva ottenuta.|Reflect the parabola in the line $y=x$. Write the resulting equation.|Refleja la parábola respecto de la bisectriz $y=x$. Escribe la ecuación obtenida.',
 '3 -9;-4 10;6 11;-12 -8;7 4;9 -6',(h,k)=>[par(h,k),'x='+P([1,quad('y',h)],[k])])
 s(3,'Applica prima la simmetria centrale di centro $C$, poi la traslazione indicata. Dove finisce $P$?|First rotate half a turn about $C$, then apply the given translation. Where does $P$ end up?|Aplica primero la simetría central de centro $C$ y luego la traslación indicada. ¿Dónde queda $P$?',
 '4 3 -2 5 3 4;-7 2 3 4 -5 7;-4 8 -5 7 2 -6;3 -8 1 -3 -4 5;9 -3 -4 1 11 -2;-8 -5 4 6 -7 4;5 1 -2 4 6 -3',(x,y,h,k,u,v)=>[D('P'+p(x,y),'C'+p(h,k),muovi(u,v)),p(2*h-x+u,2*k-y+v)],
 [T`Q=2C-P,\qquad Q(-4-5;8-1)=(-9;7)`,T`P'=(-9+6;7-3)`,T`\left(\frac{5-9}2;\frac{1+7}2\right)=(-2;4)`],
 'Il centro è il punto medio fra il punto iniziale e quello riflesso. Solo dopo aver trovato il simmetrico aggiungi il vettore. Invertendo l’ordine cambierebbe il risultato.|The center is the midpoint between the initial point and its image under the half-turn. Add the vector after finding this image. Reversing the order would change the result.|El centro es el punto medio entre el punto inicial y su simétrico. Suma el vector después de hallar el simétrico. Invertir el orden cambiaría el resultado.')


 parte('omotetie','Centro e rapporto di omotetia|Center and scale factor of a dilation|Centro y razón de homotecia',['omotetie'])
 s(1,'Applica a $P$ l’omotetia di centro $C$ e rapporto $k$.|Find the image of $P$ under the dilation with center $C$ and scale factor $k$.|Aplica a $P$ la homotecia de centro $C$ y razón $k$.',
 '2 6 5 1 4;4 -2 6 -3 -3;-3 1 -1 4 5;6 7 -3 2 -2;5 -2 -1 -4 3;-8 2 3 6 -4;2 -1 5 3 -2',(x,y,h,k,z)=>[D('P'+p(x,y),'C'+p(h,k),'k='+z),p(h+z*(x-h),k+z*(y-k))],
 [T`\overrightarrow{CP}=(-3;-4)`,T`\overrightarrow{CP'}=-2(-3;-4)=(6;8)`,T`P'=(5+6;3+8)`],
 'Misura prima lo spostamento dal centro. Il rapporto negativo porta il punto dalla parte opposta. La distanza passa da cinque a dieci unità.|First measure the displacement from the center. A negative factor puts the point on the opposite side. The distance changes from five to ten units.|Calcula primero el desplazamiento desde el centro. La razón negativa lleva el punto al lado opuesto. La distancia pasa de cinco a diez unidades.')
 s(2,'Una circonferenza di raggio $r$ subisce un’omotetia di rapporto $k$. Calcola il nuovo raggio e il rapporto tra area finale e iniziale.|A circle of radius $r$ undergoes a dilation with factor $k$. Find the new radius and the ratio of final to initial area.|Una circunferencia de radio $r$ sufre una homotecia de razón $k$. Calcula el nuevo radio y la razón entre el área final y la inicial.',
 '6 -3;7 4;8 -5;9 2;11 -4;12 6',(r,k)=>[D('r='+r,'k='+k),D("r'="+r*Math.abs(k),T`\frac{A'}A=${k*k}`)])
 s(3,'L’omotetia di rapporto $k$ porta $P$ in $Q$. Trova il centro.|A dilation of factor $k$ maps $P$ to $Q$. Find the center.|Una homotecia de razón $k$ lleva $P$ a $Q$. Halla el centro.',
 '7 2 3 -4 2;-8 1 4 6 3;-6 -5 3 4 -2;8 5 -4 2 -3;9 4 1 -5 4;7 -9 5 -7 5;4 7 -2 1 3',(x,y,h,k,z)=>[D('P'+p(x,y),'Q'+p(h+z*(x-h),k+z*(y-k)),'k='+z),'C'+p(h,k)],
 [T`Q=C+3(P-C)=3P-2C`,T`2C=3P-Q=(12-16;21-19)`,T`2C=(-4;2)`],
 'Porta da una parte i termini contenenti il centro. Dal centro trovato il vettore verso $Q$ deve essere il triplo di quello verso $P$.|Collect the terms containing the center. From the resulting center the vector to $Q$ must be three times the vector to $P$.|Agrupa los términos que contienen el centro. Desde el centro obtenido el vector hacia $Q$ debe ser el triple del vector hacia $P$.')

 parte('riconoscimento','Riconoscimento e casi degeneri|Classification and degenerate cases|Clasificación y casos degenerados',['riconoscimento','quadrati'])
 s(1,'Per quale valore di $k$ la conica è una circonferenza reale di raggio positivo?|For which value of $k$ is the conic a real circle of positive radius?|¿Para qué valor de $k$ es la cónica una circunferencia real de radio positivo?',
 '2 7;5 13;8 6;9 17;11 9;13 19',(n,d)=>[T`${n}x^2+ky^2=${n*d}`,'k='+n])
 s(2,'Per quale valore di $k$ il luogo si riduce a un solo punto? Indica anche il punto.|For which value of $k$ does the locus reduce to a single point? Give that point as well.|¿Para qué valor de $k$ se reduce el lugar geométrico a un solo punto? Indica también el punto.',
 '-5 11;6 5;8 -4;-9 -7;11 5;10 -6;4 -3',(h,k)=>[P([1,'x^2'],[1,'y^2'],[-2*h,'x'],[-2*k,'y'],[1,'k'])+'=0',D('k='+(h*h+k*k),p(h,k))],
 [T`(x-4)^2-16+(y+3)^2-9+k=0`,T`(x-4)^2+(y+3)^2=25-k`,T`25-k=0`],
 'Una somma di quadrati si annulla soltanto quando entrambi sono nulli. Un secondo membro positivo darebbe una circonferenza, uno negativo nessun punto reale.|A sum of squares is zero only when both squares vanish. A positive right side gives a circle and a negative one gives no real points.|Una suma de cuadrados se anula solo cuando ambos son nulos. Un segundo miembro positivo da una circunferencia y uno negativo no da puntos reales.')
 s(3,'Per quali valori di $k$ si ottiene un’iperbole non degenere?|For which values of $k$ is the curve a nondegenerate hyperbola?|¿Para qué valores de $k$ se obtiene una hipérbola no degenerada?',
 '-7 3;-2 8;-11 -4;3 7;5 12;-5 9;-4 6',(u,v)=>[T`(${P([1,'k'],[-u])})x^2+(${P([1,'k'],[-v])})y^2=1`,T`${u}<k<${v}`],
 [T`(k+4)(k-6)<0`,T`k+4>0,\quad k-6<0`,T`k=0\ \Longrightarrow\ 4x^2-6y^2=1`],
 'I coefficienti dei quadrati devono avere segni opposti. Tra i due zeri il primo è positivo e il secondo negativo. Agli estremi scompare una variabile.|The squared terms need opposite signs. Between the two zeros the first coefficient is positive and the second is negative. At the endpoints one variable disappears.|Los coeficientes de los cuadrados deben tener signos opuestos. Entre los ceros el primero es positivo y el segundo negativo. En los extremos desaparece una variable.')

 parte('quadrati','Completamento dei quadrati|Completing the square|Completar cuadrados',['quadrati'])
 s(1,'Trova il vertice della parabola.|Find the vertex of the parabola.|Halla el vértice de la parábola.',
 '-7 3;4 -8;8 5;-6 -7;11 9;-9 4',(h,k)=>['y='+P([1,'x^2'],[-2*h,'x'],[h*h+k]),'V'+p(h,k)])
 s(2,'Calcola il centro e il raggio della circonferenza.|Find the center and radius of the circle.|Calcula el centro y el radio de la circunferencia.',
 '5 7 4;-3 -8 6;7 -6 8;-11 5 3;9 4 11;-13 -4 12;3 -5 7',(h,k,r)=>[esp(h,k,r*r),D('C'+p(h,k),'r='+r)],
 [T`x^2-6x+y^2+10y=15`,T`(x-3)^2+(y+5)^2=15+9+25`,T`r=\sqrt{49}=7`],
 'Somma a entrambi i membri i quadrati delle metà dei coefficienti lineari. Espandendo la nuova equazione ritrovi il termine noto $9+25-49=-15$.|Add the squares of half the linear coefficients to both sides. Expanding the new equation recovers the constant $9+25-49=-15$.|Suma a ambos miembros los cuadrados de la mitad de los coeficientes lineales. Al desarrollar la nueva ecuación se recupera el término independiente $9+25-49=-15$.')
 s(3,'Scrivi la forma canonica dell’ellisse in coordinate traslate.|Write the standard equation of the ellipse in shifted coordinates.|Escribe la forma canónica de la elipse en coordenadas trasladadas.',
 '2 4 3;3 -2 5;-4 7 6;5 6 7;-7 -5 8;8 -4 9;-3 4 4',(h,k,n)=>[P([4,'x^2'],[9,'y^2'],[-8*h,'x'],[-18*k,'y'],[4*h*h+9*k*k-36*n])+'=0',e(9*n,4*n,h,k)],
 [T`4(x^2+6x)+9(y^2-8y)=-36`,T`4(x+3)^2+9(y-4)^2=-36+36+144`,T`4(x+3)^2+9(y-4)^2=144`],
 'Raccogli i coefficienti dei quadrati prima di completarli. I termini aggiunti vanno moltiplicati per i rispettivi coefficienti. Dividi infine per $144$.|Factor out the leading coefficients before completing each square. Multiply each added term by its corresponding coefficient. Finally divide by $144$.|Extrae los coeficientes antes de completar los cuadrados. Multiplica los términos añadidos por sus coeficientes respectivos. Al final divide por $144$.')


 const incrocio=F('Due parabole con asse comune|Two parabolas with a common axis|Dos parábolas con eje común',[-1,1].map(z=>polilinea(t=>[t,z*(t*t-4)/2],-3,3)).join(';'),'-2.6,-0.18,A;2.6,-0.18,B',{punti:'-2,0;2,0',tratteggi:'0,-2.5 0,2.5'})
 parte('intersezioni','Intersezioni di coniche|Intersections of conics|Intersecciones de cónicas',['intersezioni'])
 s(1,'Trova entrambe le intersezioni delle parabole.|Find both intersections of the parabolas.|Halla ambas intersecciones de las parábolas.',
 '2 7;3 -5;4 9;5 16;6 -7;7 12',(a,k)=>[G(par(0,k-a*a),'y='+P([-1,'x^2'],[k+a*a])),D(p(-a,k),p(a,k))],null,null,incrocio)
 s(2,'Le circonferenze si intersecano in due punti. Trova la retta che li unisce.|The circles intersect at two points. Find the line through both.|Las circunferencias se cortan en dos puntos. Halla la recta que los une.',
 '3 6 8;-5 4 7;7 -3 9;9 5 13;-4 -7 8;-8 5 11;4 -2 6',(h,k,r)=>[G(circ(0,k,r*r),circ(2*h,k,r*r)),'x='+h],
 [T`x^2-(x-8)^2=0`,T`16x-64=0`,T`(y+2)^2=36-4^2=20>0`],
 'Sottrai le equazioni. I termini in ordinata sono identici e si eliminano. Rimane una sola ascissa e il controllo produce due ordinate distinte.|Subtract the equations. The identical terms in the second coordinate cancel. One first coordinate remains, and substitution gives two distinct second coordinates.|Resta las ecuaciones. Los términos en la ordenada son idénticos y se eliminan. Queda una única abscisa y la comprobación da dos ordenadas distintas.')
 s(3,'Trova tutti i punti comuni alla parabola e alla circonferenza.|Find all points common to the parabola and the circle.|Halla todos los puntos comunes a la parábola y la circunferencia.',
 '2 3;3 4;4 7;5 10;6 13;7 13;3 8',(a,z)=>[G(par(0,z-a*a),circ(0,0,a*a+z*z)),risInter(a,z)],
 [T`x^2=y+1,\quad y+1+y^2=73`,T`(y-8)(y+9)=0`,T`y=-9\ \Longrightarrow\ x^2=-8`,T`y=8\ \Longrightarrow\ x^2=9`],
 'Elimina il quadrato dell’ascissa e controlla ogni ordinata nell’equazione iniziale. La radice negativa richiederebbe un quadrato negativo. Dall’altra radice si ottengono due punti.|Eliminate the square of the first coordinate and check each second coordinate in the original equation. The negative root would require a negative square. The other root gives two points.|Elimina el cuadrado de la abscisa y comprueba cada ordenada en la ecuación inicial. La raíz negativa exigiría un cuadrado negativo. La otra raíz da dos puntos.')
 function risInter(a,z){
   const f=a*a-2*z-1
   const casi=[p(-a,z),p(a,z)]
   if(f<0)return D(...casi)
   if(f===0)return D(...casi,p(0,-z-1))
   return G(D(...casi),p(Number.isInteger(Math.sqrt(f))?T`\pm ${Math.sqrt(f)}`:T`\pm\sqrt{${f}}`,-z-1))
 }

 const tg=F('Retta e parabola con un solo punto comune|A line and a parabola meeting at just one point|Una recta y una parábola con un solo punto común',polilinea(t=>[t,t*t/2],-2.6,2.6)+';-1.5,-2 3,2.5','0.78,1.05,T;2.85,1.8,r',{punti:'1,0.5'})
 parte('tangenza','Tangenza e parametri|Tangency and parameters|Tangencia y parámetros',['tangenza'])
 s(1,'Per quale $k$ la retta orizzontale è tangente alla parabola?|For which $k$ is the horizontal line tangent to the parabola?|¿Para qué valor de $k$ es tangente a la parábola la recta horizontal?',
 '4 11;-9 16;7 -13;-5 19;12 6;8 -15',(h,k)=>[D(par(h,k),'y=k'),'k='+k])
 s(2,'Determina l’intercetta $q$ per cui la retta è tangente alla parabola e il punto di contatto.|Find the intercept $q$ for tangency to the parabola and the point of contact.|Halla la ordenada en el origen $q$ para que la recta sea tangente a la parábola y el punto de contacto.',
 '2 5;3 -7;4 10;5 -11;7 8;8 -5;3 7',(u,v)=>[G(par(0,v),'y='+2*u+'x+q'),D('q='+(v-u*u),'T'+p(u,v+u*u))],
 [T`x^2-6x+7-q=0`,T`(x-3)^2=q+2`,T`q+2=0,\quad x=3,\quad y=9+7=16`,T`6\cdot3-2=16`],
 'La retta è tangente quando il sistema ha una soluzione doppia. Nella forma con il quadrato completato il secondo membro deve allora annullarsi. Verifica l’ordinata anche sulla retta.|Tangency means the system has a double root. In the completed square form the right side must then vanish. Verify the second coordinate on the line as well.|La tangencia exige una raíz doble. Al completar el cuadrado el segundo miembro debe anularse. Comprueba también la ordenada en la recta.',tg)
 s(3,'Trova $k$ affinché le due parabole siano tangenti e indica il punto di contatto.|Find $k$ so that the parabolas are tangent and give the point of contact.|Halla $k$ para que las parábolas sean tangentes e indica el punto de contacto.',
 '2 3;-3 8;4 -5;-5 -7;6 9;-8 4;3 2',(a,d)=>[G(par(0,d),'y=-'+quad('x',2*a)+'+k'),D('k='+(2*a*a+d),'T'+p(a,a*a+d))],
 [T`x^2+2=-(x-6)^2+k`,T`2x^2-12x+38=k`,T`2(x-3)^2=k-20`,T`k=20,\quad y=3^2+2=11`],
 'Uguaglia le ordinate e completa il quadrato. Una sola ascissa è possibile quando il secondo membro è zero. Anche la parabola rivolta verso il basso dà $20-9=11$.|Equate the second coordinates and complete the square. A single first coordinate is possible when the right side vanishes. The downward parabola also gives $20-9=11$.|Iguala las ordenadas y completa el cuadrado. Solo hay una abscisa cuando se anula el segundo miembro. La parábola abierta hacia abajo también da $20-9=11$.')

 parte('luoghi','Luoghi definiti da distanze|Loci defined by distances|Lugares geométricos definidos por distancias',['luoghi','quadrati'])
 s(1,'Trova il luogo dei punti equidistanti da $A$ e $B$.|Find the locus of points equidistant from $A$ and $B$.|Halla el lugar de los puntos equidistantes de $A$ y $B$.',
 '2 -5 3;-4 7 6;3 9 2;-7 -3 4;8 5 7;11 -9 5',(h,k,d)=>[D('A'+p(h-d,k),'B'+p(h+d,k)),'x='+h])
 s(2,'Trova l’equazione del luogo dei punti equidistanti dal fuoco $F$ e dalla retta $r$.|Find the locus of points equidistant from focus $F$ and line $r$.|Halla la ecuación del lugar de los puntos equidistantes del foco $F$ y de la recta $r$.',
 '2 3;-5 4;6 2;7 5;-4 6;-8 3;3 2',(h,d)=>[D('F'+p(h,d),T`r\colon y=${-d}`),quad('x',h)+'='+4*d+'y'],
 [T`\sqrt{(x-3)^2+(y-2)^2}=|y+2|`,T`(x-3)^2+y^2-4y+4=y^2+4y+4`,T`(x-3)^2=4y+4y`],
 'Entrambi i membri sono distanze non negative, quindi puoi elevarli al quadrato. Il vertice $(3;0)$ dista due unità sia dal fuoco sia dalla retta.|Both sides are nonnegative distances, so squaring is valid. The vertex $(3;0)$ is two units from the focus and from the line.|Ambos miembros son distancias no negativas, de modo que se pueden elevar al cuadrado. El vértice $(3;0)$ dista dos unidades del foco y de la recta.')
 s(3,'Trova centro e raggio del luogo dei punti $P$ tali che $PA=2PB$.|Find the center and radius of the locus of points $P$ satisfying $PA=2PB$.|Halla el centro y el radio del lugar de los puntos $P$ tales que $PA=2PB$.',
 '2 3;-4 -7;6 4;-7 9;8 -5;9 -4;3 2',(d,k)=>[D('A'+p(0,k),'B'+p(3*d,k)),D('C'+p(4*d,k),'r='+2*Math.abs(d))],
 [T`x^2+(y-2)^2=4[(x-9)^2+(y-2)^2]`,T`3x^2-72x+324+3(y-2)^2=0`,T`x^2-24x+(y-2)^2=-108`,T`(x-12)^2+(y-2)^2=36`],
 'Nel quadrato del rapporto compare il fattore quattro. Dividi per tre e completa il quadrato. Il punto $(6;2)$ della circonferenza ha distanze sei e tre e verifica il rapporto iniziale.|Squaring the ratio gives a factor of four. Divide by three and complete the square. The point $(6;2)$ on the circle has distances six and three and satisfies the original ratio.|Al elevar la razón al cuadrado aparece el factor cuatro. Divide entre tres y completa el cuadrado. El punto $(6;2)$ de la circunferencia tiene distancias seis y tres y cumple la razón inicial.')
}
