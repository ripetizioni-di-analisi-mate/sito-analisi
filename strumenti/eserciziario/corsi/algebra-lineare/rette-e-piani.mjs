export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const cinque=(l,f)=>[[2,5,-3],[3,4,2],[4,3,-1],[5,2,4],[6,7,-2]].forEach((d,i)=>es(l,...f(...d,i)));
  const v=(...x)=>'('+x.join(',')+')';
  const righe=(...x)=>T`\begin{gathered}${x.join(T`\\ `)}\end{gathered}`;
  const L=(p,d,t='t')=>T`X=${v(...p)}+${t}${v(...d)}`;
  const rs=(p,d,q,f)=>righe('r\\colon '+L(p,d),'s\\colon '+L(q,f,'u'));
  const cart=(p,q)=>T`\begin{cases}${p}\\ ${q}\end{cases}`;
  const P=(u,d)=>u.map((c,i)=>!c?'':(c<0?'-':'+')+(Math.abs(c)===1?'':Math.abs(c))+'xyz'[i]).join('').replace(/^\+/,'')+'='+d;
  const tri=(p,q,r)=>T`A${v(...p)},\quad B${v(...q)},\quad C${v(...r)}`;
  const label=s=>s.split('|').map(x=>T`\text{${x}}`);
  const ang=(f,j,z)=>j===0?'0':T`\arc${f}\left(\frac{${Math.abs(j)}}{${rad(z)}}\right)`;
  function rad(n){
    for(let d=Math.floor(Math.sqrt(n));d>=2;d--) if(n%(d*d)===0) return d*d===n?String(d):T`${d}\sqrt{${n/d/d}}`;
    return n<2?String(n):T`\sqrt{${n}}`;
  }
  const dist=(n,m)=>Number.isInteger(n/Math.sqrt(m))?String(Math.abs(n)/Math.sqrt(m)):T`\frac{${Math.abs(n)}}{${rad(m)}}`;

  parte('costruire-piani','Equazioni di un piano|Equations of a plane|Ecuaciones de un plano',['piano-per-un-punto','equazione-cartesiana-piano','piano-per-tre-punti','equazioni-parametriche-piano']);
  const norm=T`Scrivere il piano per $A$ con normale $\vec n$ in forma cartesiana.|Write the Cartesian equation of the plane through $A$ with normal $\vec n$.|Escribir la ecuación cartesiana del plano por $A$ con normal $\vec n$.`;
  guida(norm,[T`A(3,-2,4),\quad\vec n=(2,1,-3)`,T`\overrightarrow{AX}=(x-3,y+2,z-4)`,T`2(x-3)+(y+2)-3(z-4)=0`,T`2x+y-3z=-8`],
    T`Il punto variabile $X$ appartiene al piano se $\overrightarrow{AX}$ è ortogonale alla normale. Si annulla quindi il loro prodotto scalare. Sostituendo $A$ si ritrova il termine noto $-8$.|A variable point $X$ lies in the plane if $\overrightarrow{AX}$ is orthogonal to the normal. Set their dot product to zero. Substituting $A$ gives the constant $-8$.|El punto variable $X$ pertenece al plano si $\overrightarrow{AX}$ es ortogonal a la normal. Se iguala a cero su producto escalar. Al sustituir $A$ se obtiene el término independiente $-8$.`);
  const tre='Determinare il piano per i tre punti.|Find the plane through all three points.|Hallar el plano que pasa por los tres puntos.';
  guida(tre,[tri([2,0,1],[3,2,1],[2,1,4]),T`\overrightarrow{AB}=(1,2,0),\quad\overrightarrow{AC}=(0,1,3)`,T`\overrightarrow{AB}\times\overrightarrow{AC}=(6,-3,1)`,T`6(x-2)-3y+z-1=0\iff6x-3y+z=13`],
    T`Il prodotto vettoriale non nullo esclude l’allineamento dei punti e fornisce una normale. Si impone il passaggio per $A$ e si controlla che gli altri due punti soddisfino la stessa equazione.|The nonzero cross product rules out collinearity and gives a normal. Require the plane to pass through $A$ and check that the other two points satisfy the same equation.|El producto vectorial no nulo descarta la alineación y da una normal. Se impone el paso por $A$ y se comprueba que los otros dos puntos satisfacen la misma ecuación.`);
  gruppo(norm);
  cinque(1,(a,b,c)=>[T`A${v(a,-b,1)},\quad\vec n=${v(c,2,-1)}`,P([c,2,-1],a*c-2*b-1)]);
  gruppo('Passare dalla forma parametrica alla forma cartesiana del piano.|Convert the parametric plane to Cartesian form.|Pasar el plano de forma paramétrica a cartesiana.');
  cinque(2,(a,b,c)=>[T`${L([0,b,c],[1,a,0])}+s(0,1,-1)`,P([-a,1,1],b+c)]);
  gruppo(tre);
  cinque(2,(a,b,c)=>[tri([c,0,a],[c+1,b,a],[c,1,a+2]),P([2*b,-2,1],2*b*c+a)]);
  gruppo(T`Determinare il piano dei punti equidistanti da $A$ e $B$.|Find the plane of points equidistant from $A$ and $B$.|Hallar el plano de los puntos equidistantes de $A$ y $B$.`);
  cinque(3,(a,b,c)=>[T`A${v(c-a,b-1,4)},\quad B${v(c+a,b+1,0)}`,P([a,1,-2],a*c+b-4)]);

  parte('costruire-rette','Equazioni di una retta|Equations of a line|Ecuaciones de una recta',['equazioni-parametriche-retta','equazioni-cartesiane-retta','passaggio-tra-forme']);
  const para='Scrivere la retta in forma parametrica.|Write the line in parametric form.|Escribir la recta en forma paramétrica.';
  guida(para,[cart('x-2z=5','2x+y=7'),T`z=t,\qquad x=5+2t`,T`y=7-2(5+2t)=-3-4t`,L([5,-3,0],[2,-4,1])],
    T`Le normali dei due piani sono indipendenti. La terza coordinata può variare liberamente perché le altre due si ricavano in successione. I coefficienti di $t$ danno il vettore direttore.|The two plane normals are independent. The third coordinate is free because the other two can be solved for in succession. The coefficients of $t$ give the direction vector.|Las normales de los dos planos son independientes. La tercera coordenada es libre porque las otras dos se despejan sucesivamente. Los coeficientes de $t$ dan el vector director.`);
  const cartes='Rappresentare la retta come intersezione di due piani.|Write the line as the intersection of two planes.|Expresar la recta como intersección de dos planos.';
  guida(cartes,[L([-1,4,3],[2,0,1]),T`y=4,\qquad t=z-3`,T`x=-1+2(z-3)=2z-7`,cart('x-2z=-7','y=4')],
    T`La seconda coordinata è costante. Dalla terza si ricava il parametro e si sostituisce nella prima. Le due equazioni ottenute hanno normali non parallele, quindi individuano una retta.|The second coordinate is constant. Solve for the parameter in the third and substitute into the first. The resulting equations have nonparallel normals and therefore define a line.|La segunda coordenada es constante. Se despeja el parámetro en la tercera y se sustituye en la primera. Las dos ecuaciones tienen normales no paralelas y determinan una recta.`);
  gruppo(T`Parametrizzare la retta passante per $A$ e $B$.|Parametrize the line through $A$ and $B$.|Parametrizar la recta que pasa por $A$ y $B$.`);
  cinque(1,(a,b,c)=>[T`A${v(b,0,-1)},\quad B${v(c,a,1)}`,L([b,0,-1],[c-b,a,2])]);
  gruppo(cartes);
  cinque(2,(a,b,c)=>[L([c,1,b],[a,1,0]),cart(P([1,-a,0],c-a),'z='+b)]);
  gruppo(para);
  cinque(2,(a,b,c)=>[cart(P([1,0,-a],b),P([2,1,0],c)),L([b,c-2*b,0],[a,-2*a,1])]);
  gruppo(T`Trovare la retta per $A$ parallela all’intersezione dei due piani.|Find the line through $A$ parallel to the intersection of the planes.|Hallar la recta por $A$ paralela a la intersección de los planos.`);
  cinque(3,(a,b,c)=>[righe('A'+v(c,1,a),cart(P([1,b,0],0),P([0,1,-a],1))),L([c,1,a],[-a*b,a,1])]);

  parte('intersezioni','Intersezioni con un piano|Intersections with a plane|Intersecciones con un plano',['posizione-due-piani','posizione-retta-piano']);
  const inc='Trovare il punto di intersezione della retta con il piano.|Find the intersection point of the line and the plane.|Hallar el punto de intersección de la recta y el plano.';
  guida(inc,[righe(L([2,-3,1],[1,2,1]),'x-y+3z=12'),T`2+t+3-2t+3+3t=12`,T`8+2t=12\implies t=2`,T`X=(4,1,3)`],
    T`Si sostituiscono le coordinate della retta nell’equazione del piano. Il coefficiente di $t$ è non nullo, perciò l’intersezione è unica. Si usa il parametro trovato nella retta.|Substitute the line coordinates into the plane equation. The coefficient of $t$ is nonzero, so there is exactly one intersection. Insert that parameter back into the line.|Se sustituyen las coordenadas de la recta en la ecuación del plano. El coeficiente de $t$ es no nulo, luego la intersección es única. Se sustituye el parámetro obtenido en la recta.`);
  const cont=T`Determinare $h,k$ perché il piano contenga l’intera retta.|Find $h,k$ so the plane contains the entire line.|Hallar $h,k$ para que el plano contenga toda la recta.`;
  guida(cont,[righe(L([3,1,-2],[1,2,-1]),'hx+y+5z=k'),T`3h-9+(h-3)t=k`,T`h-3=0,\qquad k=3h-9`,T`h=3,\qquad k=0`],
    T`La sostituzione deve dare un’identità per ogni $t$. Il coefficiente del parametro deve annullarsi e i termini costanti devono coincidere. Ciò garantisce insieme la direzione e il passaggio per il punto iniziale.|Substitution must give an identity for every $t$. The parameter coefficient must vanish and the constants must agree. This checks both the direction and the starting point.|La sustitución debe dar una identidad para todo $t$. El coeficiente del parámetro debe anularse y los términos constantes deben coincidir. Así se comprueban la dirección y el paso por el punto inicial.`);
  gruppo('Classificare la posizione reciproca dei due piani.|Classify the relative position of the two planes.|Clasificar la posición relativa de los dos planos.');
  cinque(1,(a,b,c,i)=>[cart(P([1,-a,b],c),P([2,-2*a,2*b+(i%3===2?1:0)],2*c+(i%3===1?1:0))),label(['coincidenti|coincident|coincidentes','paralleli distinti|parallel and distinct|paralelos distintos','secanti|intersecting in a line|secantes'][i%3])]);
  gruppo(inc);
  cinque(2,(a,b,c)=>[righe(L([a,0,c],[1,-1,2]),P([1,-b,1],a+c+(3+b)*a)),T`X=${v(2*a,-a,c+2*a)}`]);
  gruppo(T`Ricavare $h$ affinché i piani siano coincidenti.|Find $h$ so the planes coincide.|Hallar $h$ para que los planos coincidan.`);
  cinque(2,(a,b,c)=>[cart(P([1,a,1],c),P([-b,-a*b,-b],'h')),'h='+(-b*c)]);
  gruppo(cont);
  cinque(3,(a,b,c)=>[righe(L([a,c,1],[1,b,-1]),T`hx+y+${a}z=k`),T`h=${a-b},\quad k=${a*(a-b)+c+a}`]);

  parte('posizioni-rette','Posizioni reciproche di due rette|Relative positions of two lines|Posiciones relativas de dos rectas',['classificazione-due-rette','criterio-complanarita-rette','rette-sghembe']);
  const posizione='Classificare la posizione reciproca delle due rette.|Classify the relative position of the two lines.|Clasificar la posición relativa de las dos rectas.';
  guida(posizione,[rs([1,0,3],[2,-1,0],[3,1,1],[0,2,1]),T`\vec n=(2,-1,0)\times(0,2,1)=(-1,-2,4)`,T`(2,1,-2)\cdot\vec n=-2-2-8=-12`,label('rette sghembe|skew lines|rectas que se cruzan sin cortarse')],
    T`Il prodotto vettoriale non nullo esclude il parallelismo. Lo spostamento tra i punti iniziali non è ortogonale alla normale comune, dunque le due rette non giacciono in uno stesso piano.|The nonzero cross product rules out parallelism. The displacement between the starting points is not orthogonal to the common normal, so the lines cannot lie in the same plane.|El producto vectorial no nulo descarta el paralelismo. El desplazamiento entre los puntos iniciales no es ortogonal a la normal común, así que las rectas no están en un mismo plano.`);
  const incon=T`Trovare $h$ per cui le rette si incontrano e il punto di intersezione.|Find $h$ for which the lines meet and determine their intersection point.|Hallar $h$ para que las rectas se corten y calcular el punto de corte.`;
  guida(incon,[rs([1,0,-1],[2,1,0],[5,1,'h'],[0,1,2]),T`1+2t=5,\quad t=1+u,\quad -1=h+2u`,T`t=2,\qquad u=1,\qquad h=-3`,T`X=(5,2,-1)`],
    T`Si usano parametri indipendenti sulle due rette. Le prime due coordinate determinano i parametri, mentre l’ultima impone il valore di $h$. Entrambe le parametrizzazioni restituiscono lo stesso punto.|Use independent parameters for the two lines. The first two coordinates determine the parameters and the last fixes $h$. Both parametrizations yield the same point.|Se usan parámetros independientes en las dos rectas. Las dos primeras coordenadas determinan los parámetros y la última fija $h$. Ambas parametrizaciones dan el mismo punto.`);
  gruppo(posizione);
  cinque(1,(a,b,c,i)=>[rs([a,1,c],[1,0,b],[a+c,i%2?1:2,c+c*b],[-2,0,-2*b]),label(i%2?'coincidenti|coincident|coincidentes':'parallele distinte|parallel and distinct|paralelas distintas')]);
  gruppo(posizione);
  cinque(2,(a,b,c,i)=>[rs([a,0,c],[1,1,0],[a+b,0,c-b+(i%2)],[0,1,1]),label(i%2?'sghembe|skew|no coplanarias':'incidenti|intersecting|secantes')]);
  gruppo(incon);
  cinque(2,(a,b,c)=>[rs([0,a,c],[1,-1,1],[b,0,'h'],[0,1,2]),T`h=${c+3*b-2*a},\quad X=${v(b,a-b,c+b)}`]);
  gruppo(T`Scrivere il piano che contiene entrambe le rette.|Find the plane containing both lines.|Hallar el plano que contiene ambas rectas.`);
  cinque(3,(a,b,c)=>[rs([0,b,c],[1,a,0],[1,b+a+1,c+1],[0,1,1]),P([a,-1,1],c-b)]);

  parte('angoli','Angoli e perpendicolarità|Angles and perpendicularity|Ángulos y perpendicularidad',['angolo-tra-rette','angolo-retta-piano','angolo-tra-piani','parallelismo-perpendicolarita']);
  const ar=T`Calcolare l’angolo tra le rette di direzioni $\vec v,\vec w$.|Find the angle between lines with direction vectors $\vec v,\vec w$.|Calcular el ángulo entre las rectas de vectores directores $\vec v,\vec w$.`;
  guida(ar,[T`\vec v=(2,-1,2),\quad\vec w=(-2,1,0)`,T`\vec v\cdot\vec w=-5,\quad|\vec v|=3,\quad|\vec w|=\sqrt5`,T`\cos\theta=\frac{|-5|}{3\sqrt5}=\frac{\sqrt5}{3}`,T`\theta=\arccos\left(\frac{\sqrt5}{3}\right)`],
    T`Una retta non cambia invertendo il suo vettore direttore. Il valore assoluto rende il coseno indipendente dalla scelta del verso, dando un angolo in $[0,\dfrac{\pi}{2}]$.|Reversing a direction vector leaves its line unchanged. Taking the absolute value makes the cosine independent of this choice and gives an angle in $[0,\dfrac{\pi}{2}]$.|Invertir el vector director no cambia la recta. El valor absoluto hace que el coseno sea independiente del sentido y da un ángulo en $[0,\dfrac{\pi}{2}]$.`);
  const arp='Calcolare l’angolo tra la retta e il piano.|Find the angle between the line and the plane.|Calcular el ángulo entre la recta y el plano.';
  guida(arp,[righe(L([2,0,-1],[1,2,2]),'2x-y+2z=5'),T`\vec n=(2,-1,2),\qquad (1,2,2)\cdot\vec n=4`,T`\sin\theta=\frac{|4|}{3\cdot3}=\frac49`,T`\theta=\arcsin\left(\frac49\right)`],
    T`L’angolo cercato è complementare a quello tra la retta e la normale al piano. Il coseno di quest’ultimo coincide dunque con il seno dell’angolo richiesto.|The desired angle is complementary to the angle between the line and the plane normal. The cosine of the latter therefore equals the sine of the requested angle.|El ángulo buscado es complementario del ángulo entre la recta y la normal al plano. El coseno de este último coincide, por tanto, con el seno del ángulo pedido.`);
  gruppo(ar);
  cinque(1,(a,b,c)=>[T`\vec v=${v(a,b,0)},\quad\vec w=${v(-1,0,c)}`,ang('cos',a,(a*a+b*b)*(1+c*c))]);
  gruppo('Determinare l’angolo tra i due piani.|Determine the angle between the two planes.|Determinar el ángulo entre los dos planos.');
  cinque(2,(a,b,c)=>[cart(P([a,1,0],c),P([1,-b,1],2)),ang('cos',a-b,(a*a+1)*(b*b+2))]);
  gruppo(arp);
  cinque(2,(a,b,c)=>[righe(L([a,1,0],[1,b,c]),P([0,1,-1],a)),ang('sin',b-c,2*(1+b*b+c*c))]);
  gruppo(T`Trovare tutti gli $h$ per cui la retta forma un angolo di $45^\circ$ con il piano.|Find every $h$ for which the line makes an angle of $45^\circ$ with the plane.|Hallar todos los $h$ para los que la recta forma un ángulo de $45^\circ$ con el plano.`);
  cinque(3,(a,b,c)=>[righe(L([c,0,a],[a,b,'h']),'z='+c),T`h=\pm ${rad(a*a+b*b)}`]);

  parte('distanze','Distanze da rette e piani|Distances to lines and planes|Distancias a rectas y planos',['distanza-punto-piano','distanza-punto-retta','distanze-tra-rette-e-piani']);
  const dp='Calcolare la distanza del punto dal piano.|Find the distance from the point to the plane.|Calcular la distancia del punto al plano.';
  guida(dp,[T`P(4,-2,2),\quad 2x+3y-6z=4`,T`2\cdot4+3(-2)-6\cdot2-4=-14`,T`|\vec n|=\sqrt{4+9+36}=7`,T`d=\frac{|-14|}{7}=2`],
    T`Si porta il termine noto a sinistra prima di inserire il punto. Il valore assoluto elimina la dipendenza dal verso della normale. Dividere per il modulo della normale dà la distanza effettiva.|Move the constant to the left before substituting the point. The absolute value removes dependence on the orientation of the normal. Dividing by the length of the normal gives the distance.|Se pasa el término independiente a la izquierda antes de sustituir el punto. El valor absoluto elimina la dependencia del sentido de la normal. Al dividir por su módulo se obtiene la distancia.`);
  const dr='Calcolare la distanza del punto dalla retta.|Find the distance from the point to the line.|Calcular la distancia del punto a la recta.';
  guida(dr,[righe('P(3,4,0)',L([1,1,-1],[1,0,2])),T`\overrightarrow{AP}=(2,3,1),\qquad\vec v=(1,0,2)`,T`\overrightarrow{AP}\times\vec v=(6,-3,-3)`,T`d=\frac{\sqrt{36+9+9}}{\sqrt5}=\frac{3\sqrt6}{\sqrt5}`],
    T`Si sceglie $A$ ponendo $t=0$. Il modulo del prodotto vettoriale è l’area del parallelogramma costruito sullo spostamento e sulla direzione della retta. Dividendo per la base si ottiene l’altezza cercata.|Choose $A$ by setting $t=0$. The magnitude of the cross product gives the area of the parallelogram formed by the displacement and the line direction. Dividing by the base gives the required height.|Se elige $A$ tomando $t=0$. El módulo del producto vectorial da el área del paralelogramo construido con el desplazamiento y la dirección de la recta. Al dividir por la base se obtiene la altura buscada.`);
  gruppo(dp);
  cinque(1,(a,b,c)=>[T`P${v(a,b,c)},\quad ${P([2,-1,2],b)}`,dist(2*a-2*b+2*c,9)]);
  gruppo(dr);
  cinque(2,(a,b,c)=>[righe('P'+v(a,b,c),L([0,b-1,0],[1,1,0])),T`\frac{${rad(2*c*c+(a-1)**2)}}{\sqrt2}`]);
  gruppo('Calcolare la distanza tra i due piani.|Calculate the distance between the planes.|Calcular la distancia entre los planos.');
  cinque(2,(a,b,c)=>[cart(P([a,1,-1],b),P([-2*a,-2,2],-2*b-2*c)),dist(c,a*a+2)]);
  gruppo(T`Trovare $h$ affinché la distanza tra le due rette parallele sia $d$.|Find $h$ so the distance between the parallel lines is $d$.|Hallar $h$ para que la distancia entre las dos rectas paralelas sea $d$.`);
  cinque(3,(a,b,c)=>[righe(rs([a,1,c],[1,-1,0],[a+1,2,'h'],[2,-2,0]),'d='+rad(2+b*b)),T`h\in\{${c-b},${c+b}\}`]);

  parte('proiezioni','Proiezioni e simmetrie|Projections and reflections|Proyecciones y simetrías',['proiezione-punto-piano','punto-simmetrico','proiezione-punto-retta','proiezione-retta-piano']);
  const sim=T`Trovare il simmetrico di $P$ rispetto al piano.|Reflect $P$ across the plane.|Hallar el simétrico de $P$ respecto del plano.`;
  guida(sim,[T`P(4,-2,3),\quad x-2y+2z=5`,T`H=P+t(1,-2,2),\qquad 14+9t=5`,T`t=-1,\qquad H=(3,0,1)`,T`P'=2H-P=(2,2,-1)`],
    T`La perpendicolare per $P$ segue la normale del piano. Si trova il piede $H$ imponendone l’appartenenza al piano, poi si usa il fatto che $H$ è il punto medio tra il punto e il suo simmetrico.|The perpendicular through $P$ follows the plane normal. Find its foot $H$ by requiring it to lie in the plane, then use the fact that $H$ is the midpoint between the point and its reflection.|La perpendicular por $P$ sigue la normal al plano. Se halla su pie $H$ imponiendo que esté en el plano y se usa que $H$ es el punto medio entre el punto y su simétrico.`);
  const pr=T`Proiettare ortogonalmente $P$ sulla retta.|Project $P$ orthogonally onto the line.|Proyectar ortogonalmente $P$ sobre la recta.`;
  guida(pr,[righe('P(-1,5,4)',L([1,1,1],[1,2,1])),T`(P-H)\cdot(1,2,1)=0`,T`-2+8+3-6t=0\implies t=\frac32`,T`H=\left(\frac52,4,\frac52\right)`],
    T`Si prende $H$ come punto generico della retta. Il segmento che unisce $H$ a $P$ deve essere ortogonale al vettore direttore. L’equazione scalare fissa un solo valore del parametro.|Take $H$ as a general point of the line. The segment joining $H$ to $P$ must be perpendicular to the direction vector. The scalar equation fixes a unique parameter value.|Se toma $H$ como punto genérico de la recta. El segmento que une $H$ y $P$ debe ser perpendicular al vector director. La ecuación escalar determina un solo valor del parámetro.`);
  gruppo('Determinare la proiezione ortogonale del punto sul piano.|Find the orthogonal projection of the point onto the plane.|Hallar la proyección ortogonal del punto sobre el plano.');
  cinque(1,(a,b,c)=>[T`P${v(a,b,c)},\quad y=${a}`,'H'+v(a,a,c)]);
  gruppo(sim);
  cinque(2,(a,b,c)=>[T`P${v(a,b,c)},\quad ${P([1,-1,2],a-b-4*c)}`,"P'"+v(a-2*c,b+2*c,-3*c)]);
  gruppo(pr);
  cinque(2,(a,b,c)=>[righe('P'+v(a+2*b-1,c+b+2,3),L([a,c,1],[2,1,0])),'H'+v(a+2*b,c+b,1)]);
  gruppo('Proiettare ortogonalmente la retta sul piano.|Project the line orthogonally onto the plane.|Proyectar ortogonalmente la recta sobre el plano.');
  cinque(3,(a,b,c)=>[righe(L([a+b,a-b,c],[b+1,1-b,2]),'x-y=0'),L([a,a,c],[1,1,2])]);

  parte('fasci','Fasci di piani|Pencils of planes|Haces de planos',['fascio-di-piani','piani-per-una-retta','parallelismo-perpendicolarita']);
  const fasc=T`Trovare il piano che contiene la retta data e il punto $P$.|Find the plane containing the given line and the point $P$.|Hallar el plano que contiene la recta dada y el punto $P$.`;
  guida(fasc,[righe(cart('x+2y=4','z-y=3'),'P(1,2,5)'),T`\lambda(x+2y-4)+\mu(z-y-3)=0`,T`\lambda\cdot1+\mu\cdot0=0\implies\lambda=0`,T`\mu=1\implies z-y=3`],
    T`Il punto appartiene solo al secondo piano generatore. Si mantengono entrambi i coefficienti del fascio perché porre subito $\lambda=1$ farebbe perdere proprio il piano richiesto. Resta libero un fattore non nullo.|The point lies only on the second generating plane. Keep both coefficients of the pencil because setting $\lambda=1$ at the start would discard the required plane. A nonzero scale factor remains free.|El punto solo pertenece al segundo plano generador. Se conservan ambos coeficientes del haz porque fijar $\lambda=1$ desde el inicio excluiría el plano buscado. Queda libre un factor no nulo.`);
  const per='Determinare il piano contenente la retta data e perpendicolare al piano indicato.|Find the plane containing the given line and perpendicular to the stated plane.|Hallar el plano que contiene la recta dada y es perpendicular al plano indicado.';
  guida(per,[righe(cart('x-y=2','y+z=1'),T`\pi\colon 2x+y+2z=0`),T`\lambda(x-y-2)+\mu(y+z-1)=0`,T`(\lambda,\mu-\lambda,\mu)\cdot(2,1,2)=\lambda+3\mu=0`,T`(\lambda,\mu)=(3,-1)\implies3x-4y-z=5`],
    T`Tutti i piani della combinazione non banale contengono la retta. La perpendicolarità impone che la normale del piano cercato sia ortogonale a quella di $\pi$. Basta una coppia non nulla che soddisfi la relazione.|Every nontrivial combination gives a plane containing the line. Perpendicularity requires its normal to be orthogonal to the normal of $\pi$. Any nonzero pair satisfying the relation suffices.|Toda combinación no trivial da un plano que contiene la recta. La perpendicularidad exige que su normal sea ortogonal a la de $\pi$. Basta un par no nulo que satisfaga la relación.`);
  gruppo(T`Trovare il valore di $k$ nel fascio di piani paralleli che dà il piano per $P$.|Find the value of $k$ selecting the plane through $P$ from this family of parallel planes.|Hallar el valor de $k$ que selecciona el plano por $P$ en esta familia de planos paralelos.`);
  cinque(1,(a,b,c)=>[T`${P([a,1,-1],'k')},\qquad P${v(c,b,-1)}`,'k='+(a*c+b+1)]);
  gruppo(fasc);
  cinque(2,(a,b,c,i)=>{const j=i%2?0:c;return [righe(cart(P([1,-1,0],a),'z='+b),'P'+v(a+2,1,b+j)),P([-j,j,1],b-j*a)]});
  gruppo(per);
  cinque(2,(a,b,c)=>[righe(cart('x='+a,P([0,1,1],b)),T`\pi\colon ${P([1,c,1],a)}`),P([-c-1,1,1],b-a*(c+1))]);
  gruppo(T`Trovare i piani del fascio per la retta data a distanza $d$ da $P$.|Find the planes in the pencil through the given line at distance $d$ from $P$.|Hallar los planos del haz que pasan por la recta dada y distan $d$ de $P$.`);
  cinque(3,(a,b,c)=>[righe(cart('x='+a,'y='+b),T`P${v(a+5,b,c)},\quad d=3`),righe(P([3,4,0],3*a+4*b),P([3,-4,0],3*a-4*b))]);

  parte('rette-sghembe','Perpendicolare comune e minima distanza|Common perpendicular and shortest distance|Perpendicular común y distancia mínima',['perpendicolare-comune','distanza-rette-sghembe','metodi-retta-minima-distanza']);
  const ds='Calcolare la distanza tra le due rette sghembe.|Find the distance between the skew lines.|Calcular la distancia entre las dos rectas no coplanarias.';
  guida(ds,[rs([2,0,0],[1,1,0],[0,2,1],[0,1,-1]),T`\vec n=(1,1,0)\times(0,1,-1)=(-1,1,1)`,T`\overrightarrow{AB}\cdot\vec n=(-2,2,1)\cdot(-1,1,1)=5`,T`d=\frac{5}{\sqrt3}`],
    T`Si scelgono $A,B$ annullando i rispettivi parametri. La componente dello spostamento lungo la normale comune è indipendente dai punti scelti. Il suo valore assoluto fornisce la distanza.|Choose $A,B$ by setting the respective parameters to zero. The displacement component along the common normal is independent of the chosen points. Its absolute value gives the distance.|Se eligen $A,B$ anulando los parámetros respectivos. La componente del desplazamiento a lo largo de la normal común no depende de los puntos elegidos. Su valor absoluto da la distancia.`);
  const piedi=T`Trovare i punti di minima distanza $H\in r$ e $K\in s$.|Find the closest points $H\in r$ and $K\in s$.|Hallar los puntos de mínima distancia $H\in r$ y $K\in s$.`;
  guida(piedi,[rs([0,1,0],[1,1,0],[4,2,2],[0,1,1]),T`\overrightarrow{HK}=(4-t,1+u-t,2+u)`,T`5+u-2t=0,\quad3+2u-t=0`,T`t=\frac73,\qquad u=-\frac13`,T`H=\left(\frac73,\frac{10}3,0\right),\quad K=\left(4,\frac53,\frac53\right)`],
    T`Il segmento più corto è perpendicolare a entrambe le rette. Si annullano dunque i prodotti scalari con le due direzioni. Sostituendo i parametri nelle rispettive rette si ottengono gli estremi.|The shortest segment is perpendicular to both lines. Set both dot products with the direction vectors to zero. Substituting the parameters into the respective lines gives the endpoints.|El segmento más corto es perpendicular a ambas rectas. Se anulan los productos escalares con las dos direcciones. Al sustituir los parámetros en sus respectivas rectas se obtienen los extremos.`);
  gruppo('Indicare una direzione non nulla della perpendicolare comune.|Give a nonzero direction vector for the common perpendicular.|Dar un vector director no nulo de la perpendicular común.');
  cinque(1,(a,b,c)=>[rs([0,b,0],[1,a,0],[0,b,c],[0,1,1]),v(a,-1,1)]);
  gruppo(ds);
  cinque(2,(a,b,c)=>[rs([a,0,0],[1,1,0],[0,b,c],[0,1,-1]),dist(a+b+c,3)]);
  gruppo(piedi);
  cinque(2,(a,b,c)=>[rs([a,0,c],[1,1,0],[a+b,0,c+2],[0,1,0]),T`H${v(a+b,b,c)},\quad K${v(a+b,b,c+2)}`]);
  gruppo('Scrivere la retta perpendicolare comune in forma parametrica.|Write a parametric equation of the common perpendicular.|Escribir una ecuación paramétrica de la perpendicular común.');
  cinque(3,(a,b,c)=>[rs([a-b,1-b,c],[1,1,0],[a+c,1-c-a,2*c-a],[0,1,1]),L([a,1,c],[1,-1,1])]);
}
