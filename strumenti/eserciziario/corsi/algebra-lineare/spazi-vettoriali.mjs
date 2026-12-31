// I coefficienti sono reali. Le risposte che indicano una base ne danno una possibile scelta.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(l,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(l,...f(a,[5,2,7,3,4,6][i],i)));
  const mat=(a,b,c,d)=>T`\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`;
  const v=(...args)=>'('+args.join(',')+')';
  const base=(...args)=>T`\big(${args.join(',')} \big)`;
  const span=(...args)=>T`\langle ${args.join(',')}\rangle`;
  const av=n=>n===1?'':n===-1?'-':String(n);
  const termine=(n,x)=>n===0?'':(n>0?'+':'')+av(n)+x;

  parte('sottospazi','Operazioni e criterio di sottospazio|Operations and the subspace test|Operaciones y criterio de subespacio',['spazio-vettoriale','criterio-sottospazio','sottospazi-ed-equazioni']);
  const perK=T`Per quali $k\in\mathbb R$ l’insieme è un sottospazio?|For which $k\in\mathbb R$ is the set a subspace?|¿Para qué $k\in\mathbb R$ es el conjunto un subespacio?`;
  guida(perK,[T`W=\{(x,y,z)\in\mathbb R^3:4x+2y-z=k^2-9\}`,T`0\in W\iff k^2-9=0`,T`k=\pm3\ \Longrightarrow\ W=\{(x,y,4x+2y):x,y\in\mathbb R\}`,T`W=\langle(1,0,4),(0,1,2)\rangle,\quad k\in\{-3,3\}`],
    'Il vettore nullo esclude tutti i parametri tranne due. Per entrambi si ottiene un piano generato da due vettori, quindi chiuso per somme e multipli.|Testing the zero vector rules out all but two values. In both cases two vectors span the plane, so it is closed under addition and scalar multiplication.|La condición sobre el vector nulo descarta todos los valores salvo dos. En ambos casos dos vectores generan el plano, que es cerrado bajo sumas y productos por escalares.');
  guida(perK,[T`W=\{(x,y)\in\mathbb R^2:y=(k-5)x^2\}`,T`u=(1,k-5)\in W,\quad 2u=(2,2(k-5))`,T`2u\in W\iff 2(k-5)=4(k-5)`,T`k=5,\qquad W=\langle(1,0)\rangle`],
    'La parabola passa sempre per l’origine. Il doppio del punto scelto resta sul grafico solo quando il termine quadratico scompare. In quel caso si ottiene l’asse orizzontale.|The graph always contains the origin. Doubling the chosen point keeps it on the graph only if the quadratic term vanishes. The graph then becomes the horizontal axis.|La gráfica siempre contiene el origen. El doble del punto elegido pertenece a ella solo si desaparece el término cuadrático. En tal caso se obtiene el eje horizontal.');
  gruppo(T`Ricavare $u$ nello spazio indicato dalle componenti.|Solve for $u$ in the space determined by the components.|Despejar $u$ en el espacio determinado por las componentes.`);
  sei(1,(a,b)=>[T`2u+${v(a,b,-a)}=${v(a-2*b,b+2,3*a)}`,v(-b,1,2*a)]);
  gruppo(perK);
  sei(1,(a,b)=>[T`\{(x,y)\in\mathbb R^2:${a}x-y=${b}k-${a*b}\}`,T`k=${a}`]);
  sei(2,(a,b)=>[T`\{p\in\mathbb R_2[x]:p(${a})-${b}p(0)=(k-${a})(k+${b})\}`,T`k\in\{-${b},${a}\}`]);
  sei(3,(a,b)=>[T`\{(x,y)\in\mathbb R^2:(y-${a}x)(y-(k+${b})x)=0\}`,T`k=${a-b}`]);

  parte('combinazioni','Combinazioni lineari e appartenenza|Linear combinations and membership|Combinaciones lineales y pertenencia',['combinazione-lineare','sottospazio-generato','sistema-di-generatori']);
  const scalari=T`Determinare gli scalari reali $s,t$.|Find the real scalars $s,t$.|Hallar los escalares reales $s,t$.`;
  const appartiene=T`Per quali valori reali di $k$ vale l’appartenenza?|For which real values of $k$ does the vector belong to the span?|¿Para qué valores reales de $k$ pertenece el vector al subespacio generado?`;
  guida(scalari,[T`s(2,-1)+t(1,3)=(1,-11)`,T`2s+t=1,\quad -s+3t=-11`,T`-s+3(1-2s)=-11\ \Rightarrow\ 7s=14`,T`s=2,\qquad t=1-4=-3`],
    'Uguagliamo le componenti e sostituiamo la prima equazione nella seconda. I due vettori non sono proporzionali, quindi la coppia ottenuta è unica.|Match the components and substitute the first equation into the second. The vectors are not proportional, so the resulting pair is unique.|Igualamos las componentes y sustituimos la primera ecuación en la segunda. Los vectores no son proporcionales, por lo que la pareja obtenida es única.');
  guida(appartiene,[T`4+kx-3x^2\in\langle 2+x,x^2-4x\rangle`,T`s(2+x)+t(x^2-4x)=2s+(s-4t)x+tx^2`,T`2s=4,\quad t=-3`,T`k=s-4t=2+12=14`],
    'I coefficienti costante e quadratico fissano i due moltiplicatori. Il coefficiente lineare impone l’unico parametro compatibile.|The constant and quadratic terms fix both multipliers. The linear coefficient gives the only compatible parameter.|Los términos constante y cuadrático determinan los dos multiplicadores. El coeficiente lineal impone el único parámetro compatible.');
  gruppo(scalari);
  sei(1,(a,b)=>[T`s(1,${a})+t(0,-1)=(${b},${a*b+a})`,T`s=${b},\quad t=-${a}`]);
  sei(2,(a,b)=>[T`s(1+${a}x)+t(1-${b}x)=${a+b}${termine(a*a-b*b,"x")}`,T`s=${a},\quad t=${b}`]);
  gruppo(appartiene);
  sei(2,(a,b)=>[T`(${b},k,${a})\in${span(v(1,a,0),v(0,-b,2))}`,T`k=${a*b%2?T`\frac{${a*b}}2`:a*b/2}`]);
  sei(3,(a,b)=>[T`${mat(a,'k',b,a+b)}\in${span(mat(1,b,0,1),mat(0,a,1,1))}`,T`k=${2*a*b}`]);

  parte('indipendenza','Relazioni di dipendenza e rango|Dependence relations and rank|Relaciones de dependencia y rango',['indipendenza-lineare','caratterizzazione-dipendenza','indipendenza-e-rango']);
  const indip=T`Per quali $k\in\mathbb R$ i vettori sono linearmente indipendenti?|For which $k\in\mathbb R$ are the vectors linearly independent?|¿Para qué $k\in\mathbb R$ son los vectores linealmente independientes?`;
  const legame=T`Trovare una relazione non banale fra i vettori numerati nell’ordine dato.|Find a nontrivial relation among the vectors numbered in the given order.|Hallar una relación no trivial entre los vectores numerados en el orden dado.`;
  guida(legame,[T`v_1=(2,0,3),\quad v_2=(1,2,1),\quad v_3=(1,-6,3)`,T`s v_1+t v_2=v_3\ \Rightarrow\ 2t=-6,\quad 2s+t=1`,T`t=-3,\quad s=2,\quad 3s+t=3`,T`2v_1-3v_2-v_3=0`],
    'La seconda componente determina subito il secondo coefficiente. Ricaviamo il primo e controlliamo anche la terza componente prima di portare tutti i termini a sinistra.|The second component fixes the second coefficient immediately. Find the first one and check the third component before moving all terms to the left.|La segunda componente determina el segundo coeficiente. Calculamos el primero y comprobamos la tercera componente antes de pasar todos los términos a la izquierda.');
  guida(indip,[T`(2,k,1),\quad(1,3,0),\quad(0,4,k)`,T`\det\begin{pmatrix}2&1&0\\k&3&4\\1&0&k\end{pmatrix}=6k-(k^2-4)`,T`k^2-6k-4=0\iff k=3\pm\sqrt{13}`,T`k\notin\{3-\sqrt{13},3+\sqrt{13}\}`],
    'Mettiamo i vettori in colonna ed espandiamo lungo la prima riga. L’indipendenza richiede rango tre, quindi escludiamo entrambe le radici del determinante.|Use the vectors as columns and expand along the first row. Independence requires rank three, so exclude both roots of the determinant.|Colocamos los vectores en columnas y desarrollamos por la primera fila. La independencia exige rango tres, así que excluimos ambas raíces del determinante.');
  gruppo(indip);
  sei(1,(a,b)=>[T`(1,-${a},2),\quad (${b},k,${2*b})`,T`k\ne -${a*b}`]);
  gruppo(legame);
  sei(2,(a,b)=>[T`(1,0,${a}),\quad (0,1,-1),\quad (${b},-2,${a*b+2})`,T`${b}v_1-2v_2-v_3=0`]);
  gruppo(indip);
  sei(2,(a,b)=>[T`1+${a}x,\quad x+${b}x^2,\quad k+x^2`,T`k\ne -\frac1{${a*b}}`]);
  sei(3,(a,b)=>[T`(k,${a},1),\quad (${a},k,-1),\quad (0,0,k+${b})`,T`k\notin\{-${b},-${a},${a}\}`]);

  parte('coordinate','Basi ordinate e coordinate|Ordered bases and coordinates|Bases ordenadas y coordenadas',['base','basi-canoniche','coordinate','calcoli-in-coordinate']);
  const coord=T`Determinare le coordinate di $v$ nella base ordinata $B$.|Find the coordinates of $v$ in the ordered basis $B$.|Hallar las coordenadas de $v$ en la base ordenada $B$.`;
  guida(coord,[T`B=((3,1),(1,-2)),\quad v=(9,10)`,T`3s+t=9,\quad s-2t=10`,T`7s=28,\qquad t=9-3s=-3`,T`[v]_B=(4,-3)`],
    'Il determinante della base vale meno sette. Sommando alla seconda equazione il doppio della prima eliminiamo il secondo coefficiente. Rispettiamo l’ordine dei vettori nella risposta.|The basis matrix has determinant minus seven. Add twice the first equation to the second to eliminate the second coefficient. Keep the basis order in the answer.|El determinante de la matriz de la base es menos siete. Sumamos el doble de la primera ecuación a la segunda para eliminar el segundo coeficiente. Respetamos el orden de la base en la respuesta.');
  guida(coord,[T`B=(1,x-2,(x-2)^2),\quad v=5x^2-17x+6`,T`v=r+s(x-2)+t(x-2)^2`,T`t=5,\quad s-4t=-17,\quad r-2s+4t=6`,T`s=3,\quad r=-8,\qquad [v]_B=(-8,3,5)`],
    'Le potenze traslate hanno gradi distinti e formano una base dei polinomi di grado al più due. Partire dal grado maggiore permette di risolvere il sistema per sostituzione.|The shifted powers have distinct degrees and form a basis for polynomials of degree at most two. Start with the highest degree and use back substitution.|Las potencias trasladadas tienen grados distintos y forman una base de los polinomios de grado a lo sumo dos. Empezamos por el grado mayor y aplicamos sustitución regresiva.');
  gruppo(T`Ricostruire $v$ dalle coordinate nella base $B$.|Recover $v$ from its coordinates in the basis $B$.|Reconstruir $v$ a partir de sus coordenadas en la base $B$.`);
  sei(1,(a,b)=>[T`B=((1,${a}),(-1,1)),\quad [v]_B=(${b},-2)`,v(b+2,a*b-2)]);
  gruppo(coord);
  sei(2,(a,b)=>[T`B=((1,1),(${a},-${a})),\quad v=(${b+1},${b-1})`,T`\left(${b},\frac1{${a}}\right)`]);
  sei(2,(a,b)=>[T`B=(1,x+${a},x^2-x),\quad v=${a*b+1}+${av(b+2)}x-2x^2`,v(1,b,-2)]);
  sei(3,(a,b)=>[T`B=((1,${a},0),(1,0,1),(0,1,1)),\quad v=(${a-b},${a*a+2},${2-b})`,v(a,-b,2)]);

  parte('dimensione','Dimensione, estrazione e completamento|Dimension, basis extraction and extension|Dimensión, extracción y ampliación de bases',['dimensione','estrazione-di-una-base','completamento-a-base','metodo-della-riduzione-a-scala']);
  const estrai=T`Estrarre una base in ordine da sinistra a destra e indicare la dimensione dello spazio generato.|Extract a basis from left to right and state the dimension of the span.|Extraer una base de izquierda a derecha e indicar la dimensión del espacio generado.`;
  const completa=T`Quali vettori canonici si possono aggiungere per ottenere una base dello spazio ambiente? Dare una scelta.|Which standard basis vectors can be added to form a basis of the ambient space? Give one choice.|¿Qué vectores canónicos se pueden añadir para obtener una base del espacio ambiente? Dar una opción.`;
  guida(estrai,[T`(2,-1,4),\ (-6,3,-12),\ (1,1,1),\ (3,0,5)`,T`v_2=-3v_1,\quad \det${mat(2,1,-1,1)}=3`,T`v_4=v_1+v_3`,T`B=((2,-1,4),(1,1,1)),\quad \dim=2`],
    'Scartiamo il secondo vettore perché è un multiplo del primo. Il minore non nullo certifica l’indipendenza del primo e del terzo. La loro somma dà il quarto.|Discard the second vector as a multiple of the first. The nonzero minor proves independence of the first and third vectors. Their sum gives the fourth.|Descartamos el segundo por ser múltiplo del primero. El menor no nulo prueba la independencia del primero y del tercero. Su suma da el cuarto.');
  guida(completa,[T`(2,1,0,3),\quad (4,2,1,7)`,T`v_2-2v_1=(0,0,1,1)`,T`\begin{pmatrix}2&1&0&3\\0&1&0&0\\0&0&1&1\\0&0&0&1\end{pmatrix},\quad\det=2`,T`e_2=(0,1,0,0),\qquad e_4=(0,0,0,1)`],
    'Disponiamo i vettori sulle righe e riduciamo la seconda. Aggiungiamo righe canoniche nelle posizioni senza pivot. Il determinante non nullo resta tale tornando ai vettori iniziali.|Put the vectors in rows and reduce the second row. Insert standard vectors in the positions missing pivots. Undoing the reduction preserves the nonzero determinant.|Colocamos los vectores en filas y reducimos la segunda. Añadimos filas canónicas en las posiciones sin pivote. Al deshacer la reducción el determinante sigue siendo no nulo.');
  gruppo('Calcolare la dimensione reale.|Compute the real dimension.|Calcular la dimensión real.');
  sei(1,(a,b)=>[T`\{A\in M_{${a},${b}}(\mathbb R):A_{11}=A_{12}=0\}`,a*b-2]);
  sei(2,(a,b)=>[T`\{p\in\mathbb R_{${a+1}}[x]:p(0)=p(${b})=0\}`,a]);
  gruppo(estrai);
  sei(2,(a,b,i)=>{
    const u=v(1,a,0),w=v(0,b,1),s=v(2,2*a,0),z=v(1,a+b,1);
    const list=i%2?[u,s,w,z]:[w,u,z,s];
    return [list.join(T`,\ `),T`${i%2?base(u,w):base(w,u)},\quad\dim=2`]
  });
  gruppo(completa);
  sei(3,(a,b,i)=>{
    const u=[1,a,0,b],w=[2,2*a,1,2*b-1];
    const shift=x=>x.slice(i%4).concat(x.slice(0,i%4));
    const j=n=>((n-1-i%4+4)%4)+1;
    return [T`${v(...shift(u))},\quad ${v(...shift(w))}`,T`e_{${j(2)}},\ e_{${j(4)}}`];
  });

  parte('equazioni','Dalle equazioni ai generatori e viceversa|From equations to generators and back|De ecuaciones a generadores y viceversa',['forma-parametrica','forma-cartesiana','da-cartesiana-a-parametrica','da-parametrica-a-cartesiana']);
  const forma=T`Scrivere una forma parametrica con parametri reali indipendenti.|Give a parametric description with independent real parameters.|Dar una descripción paramétrica con parámetros reales independientes.`;
  const cart=T`Determinare equazioni cartesiane indipendenti dello spazio generato.|Find independent Cartesian equations for the span.|Determinar ecuaciones cartesianas independientes del espacio generado.`;
  guida(forma,[T`x-2y+3z=0,\qquad 2x+y-4z=0`,T`x=2y-3z,\quad 4y-6z+y-4z=0`,T`y=2z,\qquad x=4z-3z=z`,T`(x,y,z)=t(1,2,1),\qquad t\in\mathbb R`],
    'Ricaviamo la prima variabile e sostituiamo. La seconda equazione determina la seconda variabile in funzione della terza. Rimane libero un solo parametro, quindi lo spazio è una retta.|Solve for the first variable and substitute. The second equation determines the second variable in terms of the third. One parameter remains free, so the space is a line.|Despejamos la primera variable y sustituimos. La segunda ecuación determina la segunda variable en función de la tercera. Queda libre un parámetro, por lo que el espacio es una recta.');
  guida(cart,[T`(1,2,-1,0),\qquad(0,3,4,1)`,T`(x,y,z,w)=(s,2s+3t,-s+4t,t)`,T`s=x,\quad t=w`,T`y-2x-3w=0,\qquad z+x-4w=0`],
    'Le componenti estreme danno subito i coefficienti della combinazione. Eliminandoli si ottengono due vincoli indipendenti. Le variabili libere permettono di ricostruire ogni combinazione.|The first and last components give the coefficients directly. Eliminating them yields two independent constraints. The free variables recover every combination.|Las componentes primera y última dan directamente los coeficientes. Al eliminarlos se obtienen dos restricciones independientes. Las variables libres permiten reconstruir cualquier combinación.');
  gruppo(forma);
  sei(1,(a,b)=>[T`${a}x+${b}y-z=0`,T`(x,y,z)=s(1,0,${a})+t(0,1,${b})`]);
  sei(2,(a,b)=>[T`x-${a}y+z=0,\quad y+${b}z=0`,T`(x,y,z)=t${v(-a*b-1,-b,1)}`]);
  gruppo(cart);
  sei(2,(a,b)=>[T`(1,${a},1),\quad(1,0,-${b})`,T`${a*b}x-${b+1}y+${a}z=0`]);
  sei(3,(a,b)=>[T`(1,${a},0,-1),\quad (0,1,1,${b})`,T`y-${a}x-z=0,\quad w+x-${b}z=0`]);

  parte('grassmann','Somma, intersezione e formula di Grassmann|Sum, intersection and the dimension formula|Suma, intersección y fórmula de Grassmann',['somma-di-sottospazi','intersezione-di-sottospazi','formula-di-grassmann','calcolo-di-somma-e-intersezione']);
  const inter=T`Calcolare $\dim(U\cap W)$.|Compute $\dim(U\cap W)$.|Calcular $\dim(U\cap W)$.`;
  const incrocio=T`Trovare una base di $U\cap W$ e calcolare $\dim(U+W)$.|Find a basis of $U\cap W$ and compute $\dim(U+W)$.|Hallar una base de $U\cap W$ y calcular $\dim(U+W)$.`;
  guida(inter,[T`\dim U=8,\quad\dim W=9,\quad U+W=\mathbb R^{12}`,T`\dim(U+W)=12`,T`12=8+9-\dim(U\cap W)`,T`\dim(U\cap W)=17-12=5`],
    'La somma coincide con lo spazio ambiente, quindi ne conosciamo la dimensione. La formula di Grassmann sottrae la dimensione dell’intersezione, contata due volte nella somma delle dimensioni.|The sum is the whole ambient space, so its dimension is known. The dimension formula subtracts the dimension of the intersection, counted twice when we add the two dimensions.|La suma es todo el espacio ambiente, por lo que conocemos su dimensión. La fórmula de Grassmann resta la dimensión de la intersección, contada dos veces al sumar las dimensiones.');
  guida(incrocio,[T`U:x+2y-4z=0,\quad W=\langle(2,1,1),(3,0,2)\rangle`,T`(x,y,z)=(2s+3t,s,s+2t)`,T`2s+3t+2s-4s-8t=-5t=0`,T`B=((2,1,1)),\quad\dim(U+W)=2+2-1=3`],
    'I due generatori del secondo piano non sono proporzionali. Sostituiamo la combinazione generica nell’equazione del primo piano. Resta libero solo il coefficiente del primo generatore, poi applichiamo Grassmann.|The two generators of the second plane are not proportional. Substitute their general combination into the first plane equation. Only the first coefficient is free. Apply the dimension formula.|Los generadores del segundo plano no son proporcionales. Sustituimos su combinación general en la ecuación del primero. Solo queda libre el primer coeficiente y aplicamos la fórmula de Grassmann.');
  gruppo(inter);
  sei(1,(a,b)=>[T`\dim U=${a+1},\quad\dim W=${b+2},\quad\dim(U+W)=${a+b+2-Math.min(a,b)}`,1+Math.min(a,b)]);
  gruppo(T`Trovare la minima e la massima dimensione possibile di $U\cap W$.|Find the minimum and maximum possible dimensions of $U\cap W$.|Hallar las dimensiones mínima y máxima posibles de $U\cap W$.`);
  sei(2,(a,b,i)=>[T`U,W\subseteq\mathbb R^{${a+b+1}},\quad\dim U=${a+1},\quad\dim W=${b+2-i%3}`,T`\min=${2-i%3},\quad\max=${Math.min(a+1,b+2-i%3)}`]);
  gruppo(incrocio);
  sei(2,(a,b)=>[T`U:x-${a}y=0,\quad W:x+${b}z=0`,T`B=${base(v(a*b,b,-a))},\quad\dim(U+W)=3`]);
  sei(3,(a,b)=>[T`U:x+${a}z=0,\quad W=${span(v(1,b,0,1),v(0,1,1,0))}\subseteq\mathbb R^4`,T`B=${base(v(-a,1-a*b,1,-a))},\quad\dim(U+W)=4`]);

  parte('diretta','Somma diretta e decomposizioni|Direct sums and decompositions|Suma directa y descomposiciones',['somma-diretta','caratterizzazione-somma-diretta','criterio-dei-supplementari']);
  const diretta=T`Per quali $k\in\mathbb R$ i sottospazi sono supplementari nello spazio ambiente?|For which $k\in\mathbb R$ are the subspaces complementary in the ambient space?|¿Para qué $k\in\mathbb R$ son suplementarios los subespacios en el espacio ambiente?`;
  const decomp=T`Scrivere $v=u+w$ con $u\in U$ e $w\in W$.|Write $v=u+w$ with $u\in U$ and $w\in W$.|Escribir $v=u+w$ con $u\in U$ y $w\in W$.`;
  guida(diretta,[T`U:3x-2y+z=0,\quad W=\langle(1,4,k)\rangle`,T`\dim U+\dim W=2+1=3`,T`t(1,4,k)\in U\iff t(k-5)=0`,T`U\cap W=\{0\}\iff k\ne5`],
    'Le dimensioni hanno già la somma richiesta. Resta da escludere l’unico parametro per cui l’intera retta è contenuta nel piano.|The dimensions already add up to three. Exclude the only parameter for which the whole line lies in the plane.|Las dimensiones ya suman tres. Excluimos el único parámetro para el que toda la recta está contenida en el plano.');
  guida(decomp,[T`v=(3,8),\quad U=\langle(1,2)\rangle,\quad W=\langle(1,-2)\rangle`,T`s+t=3,\qquad 2s-2t=8`,T`2s=7,\quad s=\frac72,\quad t=-\frac12`,T`u=\left(\frac72,7\right),\quad w=\left(-\frac12,1\right)`],
    'Le rette sono distinte e passano per l’origine, quindi la decomposizione è unica. Risolviamo il sistema e moltiplichiamo ogni generatore per il suo coefficiente.|The lines are distinct and pass through the origin, so the decomposition is unique. Solve the system and multiply each generator by its coefficient.|Las rectas son distintas y pasan por el origen, por lo que la descomposición es única. Resolvemos el sistema y multiplicamos cada generador por su coeficiente.');
  gruppo(diretta);
  sei(1,(a,b)=>[T`U=${span(v(1,a))},\quad W=${span(v(b,'k'))}`,T`k\ne ${a*b}`]);
  gruppo(decomp);
  sei(2,(a,b)=>[T`v=${v(a+b,a*a-b)},\quad U=${span(v(1,a))},\quad W=${span(v(1,-1))}`,T`u=${v(a,a*a)},\quad w=${v(b,-b)}`]);
  gruppo(T`Scomporre $A=S+K$ con $S$ simmetrica e $K$ antisimmetrica.|Decompose $A=S+K$ with $S$ symmetric and $K$ skew-symmetric.|Descomponer $A=S+K$ con $S$ simétrica y $K$ antisimétrica.`);
  sei(2,(a,b)=>[T`A=${mat(a,a+b,a-b,-b)}`,T`S=${mat(a,a,a,-b)},\quad K=${mat(0,b,-b,0)}`]);
  gruppo(diretta);
  sei(3,(a,b)=>[T`U:x-${a}y+${b}z=0,\quad W=${span(v('k^2','k',-1))}`,T`k\ne\frac{${a}\pm\sqrt{${a*a+4*b}}}2`]);
}
