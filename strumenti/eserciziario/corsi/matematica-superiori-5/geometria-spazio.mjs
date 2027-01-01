export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const dec=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
  function fr(a,b=1){
    const d=gcd(a,b);
    if(!b)throw Error('Denominatore nullo');
    return Math.abs(b)===d?String(a/b):(a*b<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${Math.abs(b)/d}}`;
  }
  // Il settimo caso, dove presente, è riservato alla guida svolta.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    for(const [j,row] of dati.split(';').entries()){
      const v=row.trim().split(/\s+/).map(Number);
      const t=typeof modello==='function'?modello(...v):modello.replace(/@(\d)/g,(_,k)=>dec(v[k-1]));
      const r=f(...v);
      if(j<6)es(l,t,typeof r==='number'?dec(r):r);
      else guida(testo,[t,...passi.split(';'),typeof r==='number'?dec(r):r],nota);
    }
  }

  const xyz=(...v)=>T`\left(${v.join(',')}\right)`;
  const segno=a=>a<0?String(a):'+'+a;
  const plane=(a,b,c,h)=>[a,b,c].map((v,i)=>!v?'':(v>0?'+':'-')+(Math.abs(v)===1?'':Math.abs(v))+'xyz'[i]).join('').replace(/^\+/,'')+'='+h;
  const eqS=(x,y,z,r)=>[x,y,z].map((v,i)=>v?T`(${'xyz'[i]}${segno(-v)})^2`:'xyz'[i]+'^2').join('+')+'='+r*r;

  parte('coordinate','Coordinate, punti medi e distanze|Coordinates, midpoints and distances|Coordenadas, puntos medios y distancias',['coordinate-spazio','piani-coordinati','punto-medio','baricentro','distanza-due-punti']);
  s(1,T`Il punto $M$ è la proiezione ortogonale di $P$ sul piano $xz$. Trova $M$ e il punto $Q$ tale che $M$ sia il punto medio di $PQ$.|Point $M$ is the orthogonal projection of $P$ onto the $xz$ plane. Find $M$ and the point $Q$ such that $M$ is the midpoint of $PQ$.|El punto $M$ es la proyección ortogonal de $P$ sobre el plano $xz$. Halla $M$ y el punto $Q$ tal que $M$ sea el punto medio de $PQ$.`,
    '4 8 -3;2 -7 5;-6 4 9;-5 -9 3;7 0 11;0 13 -2',
    T`P(@1,@2,@3),\quad M\in\{y=0\}`,(x,y,z)=>T`M${xyz(x,0,z)},\quad Q${xyz(x,-y,z)}`);
  s(2,T`Del triangolo $ABC$ conosci due vertici e il baricentro $G$. Ricava $C$.|Two vertices of triangle $ABC$ and its centroid $G$ are known. Find $C$.|Del triángulo $ABC$ conoces dos vértices y el baricentro $G$. Halla $C$.`,
    '1 4 5 2 6;-2 1 4 -3 8;5 7 -3 2 1;4 -1 3 6 -2;6 2 8 3 5;2 3 1 -5 -1;3 5 2 4 7',
    T`A(@1,0,@2),\quad B(0,@3,@4),\quad G(1,2,@5)`,
    (a,b,c,d,h)=>'C'+xyz(3-a,6-c,3*h-b-d),
    T`A+B+C=3G=(3,6,21);A+B=(3,2,9);C=(3-3,6-2,21-9)`,
    T`Interpreta le coordinate come vettori posizione. Il baricentro è la media dei tre vettori. Moltiplica per tre e sottrai i due dati. Controlla la quota con $\dfrac{5+4+12}3=7$.|Use position vectors. The centroid is the mean of the three vectors. Multiply by three and subtract the two known vectors. Check the last coordinate with $\dfrac{5+4+12}3=7$.|Usa vectores de posición. El baricentro es la media de los tres vectores. Multiplica por tres y resta los dos conocidos. Comprueba la última coordenada con $\dfrac{5+4+12}3=7$.`);
  s(3,T`Trova il punto dell’asse $z$ equidistante da $A$ e $B$.|Find the point on the $z$ axis equidistant from $A$ and $B$.|Halla el punto del eje $z$ equidistante de $A$ y $B$.`,
    '4 5 2;7 2 5;5 5 8;8 3 4;4 9 6;9 6 3;6 4 5',
    T`A(@1,0,0),\qquad B(0,@2,@3)`,
    (a,b,c)=>'P'+xyz(0,0,fr(b*b+c*c-a*a,2*c)),
    T`P(0,0,z),\qquad PA^2=36+z^2;PB^2=16+(z-5)^2=41-10z+z^2;36=41-10z\quad\Rightarrow\quad 10z=5`,
    T`Uguaglia i quadrati delle distanze, che sono non negative. I termini quadratici si cancellano. La quota trovata dà in entrambi i casi distanza al quadrato $\dfrac{145}4$.|Equate the squares of the nonnegative distances. Quadratic terms cancel. The resulting height gives the same squared distance $\dfrac{145}4$ in both cases.|Iguala los cuadrados de las distancias, que son no negativas. Los términos cuadráticos se cancelan. La altura obtenida da en ambos casos la misma distancia al cuadrado $\dfrac{145}4$.`);

  parte('vettori','Operazioni e prodotti tra vettori|Vector operations and products|Operaciones y productos de vectores',['vettori-spazio','operazioni-vettori','prodotto-scalare','angolo-vettori','prodotto-vettoriale','area-triangolo']);
  s(1,T`Un percorso parte da $A$ e compie due spostamenti $\vec u$ seguiti da uno spostamento $-\vec v$. Trova il punto di arrivo.|A path starts at $A$ and makes two displacements $\vec u$ followed by one displacement $-\vec v$. Find the endpoint.|Un recorrido parte de $A$ y realiza dos desplazamientos $\vec u$ seguidos de un desplazamiento $-\vec v$. Halla el punto final.`,
    '2 -3 5 7;5 6 -3 2;-2 3 8 4;8 4 6 3;4 -7 3 1;-3 2 -1 5',
    T`A(@1,1,@2),\quad\vec u=(2,@3,-1),\quad\vec v=(@4,3,2)`,(a,b,c,d)=>xyz(a+4-d,2*c-2,b-4));
  s(2,T`Calcola il coseno dell’angolo compreso fra i due vettori.|Find the cosine of the angle between the two vectors.|Calcula el coseno del ángulo entre los dos vectores.`,
    '3 4;4 3;5 12;12 5;8 15;7 24;15 8',
    T`\vec u=(@1,@2,0),\qquad\vec v=(-@1,0,@2)`,
    (a,b)=>fr(-a*a,a*a+b*b),
    T`\vec u\cdot\vec v=-225+0+0=-225;\lvert\vec u\rvert=\lvert\vec v\rvert=\sqrt{225+64}=17;\cos\theta=\dfrac{-225}{17\cdot17}`,
    T`Dividi il prodotto scalare per il prodotto dei moduli. Il rapporto è compreso fra meno uno e zero, quindi l’angolo è ottuso, in accordo con le componenti opposte lungo $x$.|Divide the dot product by the product of lengths. The ratio lies between minus one and zero, so the angle is obtuse, consistent with the opposite components along $x$.|Divide el producto escalar por el producto de los módulos. El cociente está entre menos uno y cero, así que el ángulo es obtuso, de acuerdo con las componentes opuestas en $x$.`);
  s(3,T`Il triangolo di vertici $O,A,B$, con $O$ origine, ha area $S$. Trova tutti i valori reali di $k$.|Triangle $O,A,B$, with $O$ the origin, has area $S$. Find all real values of $k$.|El triángulo $O,A,B$, con $O$ en el origen, tiene área $S$. Halla todos los valores reales de $k$.`,
    '6 4 15;4 5 26;8 3 12;10 6 25;3 8 15;2 7 25;4 12 26',
    T`A(@1,0,0),\quad B(2,@2,k),\quad S=@3`,
    (a,b,s)=>{const u=(2*s/a)**2-b*b;return u<0?T`\varnothing`:u===0?'k=0':T`k=\pm${Math.sqrt(u)}`},
    T`\overrightarrow{OA}\times\overrightarrow{OB}=(0,-4k,48);4\sqrt{k^2+144}=2S=52;k^2+144=169\quad\Rightarrow\quad k^2=25`,
    T`Il modulo del prodotto vettoriale è il doppio dell’area. Isola la radice e poi eleva al quadrato. I due segni danno la stessa altezza tredici e quindi area $\dfrac{4\cdot13}2=26$.|The cross product magnitude is twice the area. Isolate the square root and square. Both signs give height thirteen and hence area $\dfrac{4\cdot13}2=26$.|El módulo del producto vectorial es el doble del área. Aísla la raíz y eleva al cuadrado. Ambos signos dan altura trece y por tanto área $\dfrac{4\cdot13}2=26$.`);

  parte('piani','Piani da condizioni geometriche|Planes from geometric conditions|Planos a partir de condiciones geométricas',['equazione-piano','piani-particolari','piano-tre-punti','piani-paralleli-perpendicolari']);
  s(1,T`Il piano passa per $P$ ed è parallelo all’asse $z$. Con la normale indicata scrivine un’equazione cartesiana.|The plane passes through $P$ and is parallel to the $z$ axis. Use the given normal to write a Cartesian equation.|El plano pasa por $P$ y es paralelo al eje $z$. Con la normal indicada escribe una ecuación cartesiana.`,
    '3 5 7 2;5 -3 6 4;4 2 -5 3;2 -6 8 5;6 3 9 2;7 -5 4 3',
    T`P(@1,@2,@3),\qquad\vec n=(@4,-1,0)`,(x,y,z,a)=>plane(a,-1,0,a*x-y));
  s(2,T`Trova un’equazione del piano passante per i tre punti indicati sugli assi.|Find an equation of the plane through the three given points on the axes.|Halla una ecuación del plano que pasa por los tres puntos dados sobre los ejes.`,
    '6 3 -2;8 4 2;15 -5 3;12 4 6;18 6 -9;10 -5 2;12 -6 4',
    T`A(@1,0,0),\quad B(0,@2,0),\quad C(0,0,@3)`,(a,b,c)=>plane(1,a/b,a/c,a),
    T`ux+vy+wz=d;12u=-6v=4w=d;d=12\quad\Rightarrow\quad u=1,\quad v=-2,\quad w=3`,
    T`Sostituisci un punto per volta. Le tre intercette non nulle impediscono che il termine a destra sia zero. Scegli dodici per evitare frazioni. Ciascun punto dà dodici nel primo membro.|Substitute one point at a time. Three nonzero intercepts prevent the right side from being zero. Choose twelve to avoid fractions. Each point gives twelve on the left.|Sustituye los puntos uno por uno. Los tres cortes no nulos impiden que el segundo miembro sea cero. Elige doce para evitar fracciones. Cada punto da doce en el primer miembro.`);
  s(3,T`Scrivi un’equazione del piano che passa per $P$ ed è perpendicolare a entrambi i piani dati.|Write an equation for the plane through $P$ perpendicular to both given planes.|Escribe una ecuación del plano que pasa por $P$ y es perpendicular a los dos planos dados.`,
    '2 3 4;3 2 7;4 3 6;5 2 -3;3 5 2;6 4 5;2 4 3',
    T`P(@3,1,2),\quad x+@1y=5,\quad y+@2z=7`,
    (a,b,c)=>plane(a*b,-b,1,a*b*c-b+2),
    T`\vec n_1=(1,2,0),\quad\vec n_2=(0,1,4);\vec n_1\times\vec n_2=(8,-4,1);8(x-3)-4(y-1)+(z-2)=0`,
    T`La normale cercata deve essere ortogonale a entrambe le normali date. Il loro prodotto vettoriale è non nullo. Imponi il passaggio per il punto e controlla i prodotti scalari $8-8=0$ e $-4+4=0$.|The required normal must be orthogonal to both given normals. Their cross product is nonzero. Impose passage through the point and check the dot products $8-8=0$ and $-4+4=0$.|La normal buscada debe ser ortogonal a ambas normales dadas. Su producto vectorial no es nulo. Impón el paso por el punto y comprueba los productos escalares $8-8=0$ y $-4+4=0$.`);


  parte('rette','Rette e vettori direzione|Lines and direction vectors|Rectas y vectores directores',['retta-parametriche','retta-due-punti','retta-cartesiane','direzione-retta-cartesiane']);
  s(1,T`Scrivi la retta nella forma $(x,y,z)=A+t\vec v$ scegliendo il vettore che porta da $A$ a $B$.|Write the line as $(x,y,z)=A+t\vec v$ choosing the vector that leads from $A$ to $B$.|Escribe la recta en la forma $(x,y,z)=A+t\vec v$ eligiendo el vector que lleva de $A$ a $B$.`,
    '2 -3 4 6;5 7 -3 8;-4 7 9 2;7 -2 5 3;3 4 -8 2;-5 8 -3 7',
    T`A(@1,@2,1),\qquad B(@3,2,@4)`,(a,b,c,d)=>T`(x,y,z)=${xyz(a,b,1)}+t${xyz(c-a,2-b,d-1)}`);
  s(2,T`La retta è data da due equazioni cartesiane. Trova un vettore direzione la cui ultima componente valga uno.|Two Cartesian equations define the line. Find a direction vector whose last component is one.|Dos ecuaciones cartesianas definen la recta. Halla un vector director cuya última componente sea uno.`,
    '2 3 6;4 2 -3;5 3 8;6 4 -1;3 7 11;7 2 9;3 4 7',
    T`\begin{cases}x+@1y=@3\\y-@2z=2\end{cases}`,
    (a,b,c)=>xyz(-a*b,b,1),
    T`z=t\quad\Rightarrow\quad y=2+4t;x=7-3(2+4t)=1-12t;(x,y,z)=(1,2,0)+t(-12,4,1)`,
    T`Scegli la quota come parametro. I coefficienti del parametro danno la direzione con la normalizzazione richiesta. Verifica che il vettore sia perpendicolare alle due normali con $-12+3\cdot4=0$ e $4-4=0$.|Choose the last coordinate as parameter. Its coefficients give the direction with the required normalisation. Check orthogonality to both normals with $-12+3\cdot4=0$ and $4-4=0$.|Toma la última coordenada como parámetro. Sus coeficientes dan la dirección con la normalización pedida. Comprueba la perpendicularidad a ambas normales con $-12+3\cdot4=0$ y $4-4=0$.`);
  s(3,T`Scrivi due equazioni cartesiane della retta che passa per $P$ ed è parallela alla retta data. Elimina il parametro usando $x$.|Write two Cartesian equations for the line through $P$ parallel to the given line. Eliminate the parameter using $x$.|Escribe dos ecuaciones cartesianas de la recta por $P$ paralela a la recta dada. Elimina el parámetro usando $x$.`,
    '2 5 4 3 2;4 3 -2 5 3;-3 2 7 4 1;5 7 6 2 3;1 4 5 3 4;3 8 -5 5 2;2 7 3 4 3',
    T`P(@1,@2,@3),\quad (x,y,z)=(0,1,1)+t(1,@4,-@5)`,
    (a,b,c,d,e)=>T`\begin{cases}${plane(-d,1,0,b-d*a)}\\ ${plane(e,0,1,c+e*a)}\end{cases}`,
    T`x=2+t,\quad y=7+4t,\quad z=3-3t;t=x-2;y=7+4(x-2),\quad z=3-3(x-2)`,
    T`Mantieni il vettore direzione e cambia il punto iniziale. Dalla prima coordinata ricava il parametro e sostituiscilo nelle altre. Il punto dato dà $-1$ e $9$ nei due primi membri.|Keep the direction vector and change the starting point. Solve for the parameter from the first coordinate and substitute in the others. The given point yields $-1$ and $9$ on the two left sides.|Conserva el vector director y cambia el punto inicial. Despeja el parámetro a partir de la primera coordenada y sustituye en las otras dos. El punto dado produce $-1$ y $9$ en los dos primeros miembros.`);

  parte('posizioni','Intersezioni e posizioni reciproche|Intersections and relative positions|Intersecciones y posiciones relativas',['posizione-retta-piano','retta-perpendicolare-piano','posizione-due-rette','parallelismo-perpendicolarita']);
  s(1,T`Per quale valore di $k$ la retta è perpendicolare al piano?|For which value of $k$ is the line perpendicular to the plane?|¿Para qué valor de $k$ es la recta perpendicular al plano?`,
    '2 3;3 5;4 2;6 3;5 7;2 8',
    (a,b)=>T`(x,y,z)=(2,0,1)+t(${a},k,-${2*a}),\quad x+${b}y-2z=6`,
    (a,b)=>'k='+a*b);
  s(2,T`Trova il valore di $k$ per cui tutta la retta è contenuta nel piano.|Find the value of $k$ for which the entire line lies in the plane.|Halla el valor de $k$ para el que toda la recta está contenida en el plano.`,
    '2 4 7;3 6 2;5 3 8;4 2 6;6 5 1;3 7 4;4 5 3',
    (a,b,c)=>T`(x,y,z)=(${b},1,${c})+t(1,2,k),\quad x+${a}y+z=${a+b+c}`,
    (a,b,c)=>'k='+(-1-2*a),
    T`(5+t)+4(1+2t)+(3+kt)=12;12+(9+k)t=12;9+k=0`,
    T`Sostituisci le coordinate nel piano. L’uguaglianza deve valere per ogni parametro. La parte costante coincide già e deve annullarsi il coefficiente del parametro. Per $t=1$ si ha $6+12-6=12$.|Substitute the coordinates in the plane. The equality must hold for every parameter. The constant parts already agree, so the coefficient of the parameter must vanish. At $t=1$ we get $6+12-6=12$.|Sustituye las coordenadas en el plano. La igualdad debe valer para todo parámetro. La parte constante ya coincide y el coeficiente del parámetro debe anularse. Para $t=1$ se obtiene $6+12-6=12$.`);
  s(3,T`Trova $k$ per cui le rette sono incidenti e indica il punto di incontro. Stabilisci la posizione negli altri casi.|Find $k$ for which the lines intersect and give their intersection point. Classify them for all other values.|Halla $k$ para que las rectas se corten y da el punto de corte. Clasifícalas para los demás valores.`,
    '4 3 7;2 5 6;6 2 3;7 4 8;5 3 4;4 6 10;3 4 5',
    T`r(t)=(t,@1,2t),\quad s(u)=(@2,u,k+@3u)`,
    (a,b,c)=>['altrimenti sghembe','otherwise skew','en otro caso se cruzan sin cortarse'].map(w=>T`k=${2*b-a*c},\quad P${xyz(b,a,2*b)},\quad\text{${w}}`),
    T`t=4,\qquad u=3;2\cdot4=k+5\cdot3\quad\Rightarrow\quad k=-7;r(4)=(4,3,8)=s(3)`,
    T`Le prime due coordinate determinano entrambi i parametri. La terza decide se i punti coincidono. Le direzioni $(1,0,2)$ e $(0,1,5)$ non sono proporzionali, quindi in assenza di intersezione le rette sono sghembe.|The first two coordinates determine both parameters. The third decides whether the points coincide. Directions $(1,0,2)$ and $(0,1,5)$ are not proportional, so lines without an intersection are skew.|Las dos primeras coordenadas determinan ambos parámetros. La tercera decide si los puntos coinciden. Las direcciones $(1,0,2)$ y $(0,1,5)$ no son proporcionales, por lo que sin punto común las rectas se cruzan sin cortarse.`);

  parte('distanze','Distanze e proiezioni|Distances and projections|Distancias y proyecciones',['distanza-punto-piano','distanza-piani-paralleli','distanza-punto-retta','retta-perpendicolare-piano']);
  s(1,T`Trova la distanza fra i due piani dopo aver reso uguali le normali.|Find the distance between the planes after matching their normal vectors.|Halla la distancia entre los planos tras igualar sus vectores normales.`,
    '3 8 2;9 4 3;6 15 4;2 13 5;14 5 2;10 16 3',
    (a,b,d)=>T`x+2y-2z=${a},\quad ${plane(d,2*d,-2*d,d*b)}`,(a,b,d)=>fr(Math.abs(b-a),3));
  s(2,T`Calcola la proiezione ortogonale $H$ di $P$ sul piano e la distanza dal piano.|Find the orthogonal projection $H$ of $P$ onto the plane and the distance to the plane.|Halla la proyección ortogonal $H$ de $P$ sobre el plano y la distancia al plano.`,
    '7 4 6 1;4 1 5 -2;5 6 3 2;7 2 3 -1;8 6 5 3;10 4 9 2;5 7 4 2',
    (a,b,c,t)=>T`P(${a},${b},${c}),\quad 2x-y+2z=${2*a-b+2*c-9*t}`,
    (a,b,c,t)=>T`H${xyz(a-2*t,b+t,c-2*t)},\quad d=${3*Math.abs(t)}`,
    T`H=(5,7,4)+t(2,-1,2);11+9t=-7\quad\Rightarrow\quad t=-2;H=(5-4,7+2,4-4),\quad d=2\sqrt{4+1+4}`,
    T`Percorri la normale a partire dal punto e imponi l’appartenenza al piano. La distanza è il modulo dello spostamento. Controlla la proiezione con $2-9+0=-7$.|Move from the point along the normal and impose the plane equation. The distance is the displacement length. Check the projection with $2-9+0=-7$.|Avanza desde el punto en dirección normal e impón la ecuación del plano. La distancia es el módulo del desplazamiento. Comprueba la proyección con $2-9+0=-7$.`);
  s(3,T`Trova il punto $H$ della retta più vicino a $P$ e il quadrato della distanza minima.|Find the point $H$ on the line closest to $P$ and the squared minimum distance.|Halla el punto $H$ de la recta más cercano a $P$ y el cuadrado de la distancia mínima.`,
    '5 3 6 1;2 6 4 7;-3 5 7 2;8 4 1 -2;6 2 -1 4;4 8 6 3;7 5 1 3',
    T`P(@1,@2,@3),\quad r(t)=(t,t,@4)`,
    (a,b,c,h)=>T`H${xyz(fr(a+b,2),fr(a+b,2),h)},\quad d^2=${fr((a-b)**2+2*(c-h)**2,2)}`,
    T`H=(t,t,3),\quad\overrightarrow{PH}=(t-7,t-5,2);\overrightarrow{PH}\cdot(1,1,0)=2t-12=0;\quad t=6,\qquad d^2=(-1)^2+1^2+2^2`,
    T`Il segmento di distanza minima è ortogonale alla retta. Annulla il prodotto scalare e sostituisci il parametro. Per controllo la distanza al quadrato in funzione di $t$ è $2(t-6)^2+6$, minima proprio nel punto ottenuto.|The shortest segment is orthogonal to the line. Set the dot product to zero and substitute the parameter. Check that the squared distance as a function of $t$ is $2(t-6)^2+6$, minimised at the point found.|El segmento de distancia mínima es ortogonal a la recta. Iguala a cero el producto escalar y sustituye el parámetro. Comprueba que la distancia al cuadrado en función de $t$ es $2(t-6)^2+6$, mínima en el punto obtenido.`);


  parte('sfere','Centro, raggio e diametro|Centre, radius and diameter|Centro, radio y diámetro',['superficie-sferica','equazione-sfera','punto-medio']);
  s(1,T`I punti $A,B$ sono gli estremi di un diametro. Scrivi l’equazione della superficie sferica.|Points $A,B$ are the endpoints of a diameter. Write the sphere equation.|Los puntos $A,B$ son los extremos de un diámetro. Escribe la ecuación de la superficie esférica.`,
    '4 3 2 5;6 -2 5 3;7 8 -3 4;8 5 3 2;2 3 4 6;5 -2 -1 4',
    (x,y,z,r)=>T`A(${x-r},${y},${z}),\quad B(${x+r},${y},${z})`,eqS);
  s(2,T`Completa i quadrati e determina il centro e il raggio.|Complete the squares to find the centre and radius.|Completa los cuadrados para hallar el centro y el radio.`,
    '3 -2 5 7;-1 4 3 6;2 5 -4 5;4 7 -3 8;-3 -2 -1 4;6 -3 2 5;4 -2 3 5',
    (x,y,z,r)=>T`x^2+y^2+z^2${segno(-2*x)}x${segno(-2*y)}y${segno(-2*z)}z=${r*r-x*x-y*y-z*z}`,
    (x,y,z,r)=>T`C${xyz(x,y,z)},\quad R=${r}`,
    T`x^2-8x=(x-4)^2-16;y^2+4y=(y+2)^2-4,\quad z^2-6z=(z-3)^2-9;(x-4)^2+(y+2)^2+(z-3)^2=-4+29`,
    T`Dimezza i coefficienti lineari e completa i tre quadrati. A destra resta il quadrato del raggio. Per controllo il punto $(9,-2,3)$ dista cinque dal centro e verifica l’equazione iniziale.|Halve the linear coefficients and complete all three squares. The right side gives the squared radius. As a check the point $(9,-2,3)$ lies five units from the centre and satisfies the original equation.|Divide por dos los coeficientes lineales y completa los tres cuadrados. A la derecha queda el radio al cuadrado. Como control el punto $(9,-2,3)$ dista cinco del centro y satisface la ecuación inicial.`);
  s(3,T`Per quali valori reali di $k$ l’equazione descrive una superficie sferica di raggio strettamente positivo?|For which real $k$ does the equation describe a sphere of strictly positive radius?|¿Para qué valores reales de $k$ describe la ecuación una superficie esférica de radio estrictamente positivo?`,
    '2 3 5;1 4 9;3 5 7;2 6 8;5 4 6;4 7 11;3 4 5',
    (a,b,r)=>T`x^2+y^2+z^2-2kx+${2*a}y-${2*b}z+${a*a+b*b+r*r}=0`,
    (a,b,r)=>T`k<-${r}\quad\lor\quad k>${r}`,
    T`(x-k)^2+(y+3)^2+(z-4)^2=k^2+9+16-50;R^2=k^2-25>0;(k-5)(k+5)>0`,
    T`Anche il coefficiente che contiene il parametro va dimezzato prima di completare il quadrato. Il prodotto è positivo fuori dalle radici. In $k=\pm5$ resta solo il centro, perciò gli estremi si escludono.|Also halve the coefficient containing the parameter before completing the square. The product is positive outside the roots. At $k=\pm5$ only the centre remains, so exclude the endpoints.|Divide también por dos el coeficiente con el parámetro antes de completar el cuadrado. El producto es positivo fuera de las raíces. En $k=\pm5$ solo queda el centro y se excluyen los extremos.`);

  parte('tangenza','Sezioni e piani tangenti|Sections and tangent planes|Secciones y planos tangentes',['posizione-piano-sfera','piano-tangente-sfera','distanza-punto-piano']);
  s(1,T`Per la sfera di centro $C$ e raggio $R$ trova le due quote $h$ per cui il piano $z=h$ è tangente.|For the sphere with centre $C$ and radius $R$ find the two heights $h$ for which the plane $z=h$ is tangent.|Para la esfera de centro $C$ y radio $R$ halla las dos alturas $h$ para las que el plano $z=h$ es tangente.`,
    '5 7;3 9;-4 8;6 2;8 3;-7 5',
    T`C(2,-3,@1),\qquad R=@2`,(h,r)=>T`h\in\{${h-r},${h+r}\}`);
  s(2,T`La superficie sferica di centro $C$ passa per $T$. Determina il piano tangente in $T$.|The sphere with centre $C$ passes through $T$. Find the tangent plane at $T$.|La esfera de centro $C$ pasa por $T$. Determina el plano tangente en $T$.`,
    '3 -1 4 2 1;2 7 5 1 -3;6 2 -1 4 -2;5 4 6 2 -5;7 1 4 3 -2;-2 5 4 3 1;3 2 4 2 -1',
    (x,y,z,a,b)=>T`C(${x},${y},${z}),\quad T(${x+a},${y+b},${z+2})`,
    (x,y,z,a,b)=>plane(a,b,2,a*(x+a)+b*(y+b)+2*(z+2)),
    T`\overrightarrow{CT}=(5-3,1-2,6-4)=(2,-1,2);2(x-5)-(y-1)+2(z-6)=0;2x-y+2z=10-1+12`,
    T`Il raggio di contatto è normale al piano. Usa il vettore dal centro al punto e imponi il passaggio per il punto stesso. Il centro dista $\dfrac{\lvert12-21\rvert}3=3$ dal piano, quanto il raggio.|The radius through the contact point is normal to the plane. Use the vector from the centre to that point and require the plane to contain it. The centre lies $\dfrac{\lvert12-21\rvert}3=3$ units from the plane, equal to the radius.|El radio de contacto es normal al plano. Usa el vector del centro al punto e impón el paso por este. La distancia del centro al plano es $\dfrac{\lvert12-21\rvert}3=3$, igual al radio.`);
  s(3,T`Trova il centro $H$ e il raggio $r$ della circonferenza di sezione della sfera di centro $C$ e raggio $R$ con il piano indicato.|Find the centre $H$ and radius $r$ of the circle cut by the given plane on the sphere of centre $C$ and radius $R$.|Halla el centro $H$ y el radio $r$ de la circunferencia de corte de la esfera de centro $C$ y radio $R$ con el plano indicado.`,
    '2 3 4 1 5;4 1 3 -2 10;6 2 5 4 13;2 5 1 3 15;3 2 6 -4 15;1 5 7 -1 5;4 2 1 2 10',
    (x,y,z,t,r)=>T`C(${x},${y},${z}),\quad R=${r},\quad x+2y+2z=${x+2*y+2*z+9*t}`,
    (x,y,z,t,r)=>T`H${xyz(x+t,y+2*t,z+2*t)},\quad r=${Math.sqrt(r*r-9*t*t)}`,
    T`H=(4,2,1)+t(1,2,2);\quad10+9t=28\quad\Rightarrow\quad t=2;H=(6,6,5),\quad CH=2\cdot3=6<10;r^2=10^2-6^2=64`,
    T`Proietta il centro sul piano seguendo la normale. La distanza è inferiore al raggio e la sezione è una circonferenza. I due raggi e la distanza formano un triangolo rettangolo. Controlla con $6^2+8^2=10^2$.|Project the centre onto the plane along the normal. The distance is less than the radius, so the section is a circle. Both radii and the distance form a right triangle. Check with $6^2+8^2=10^2$.|Proyecta el centro sobre el plano siguiendo la normal. La distancia es menor que el radio y la sección es una circunferencia. Los dos radios y la distancia forman un triángulo rectángulo. Comprueba con $6^2+8^2=10^2$.`);
}
