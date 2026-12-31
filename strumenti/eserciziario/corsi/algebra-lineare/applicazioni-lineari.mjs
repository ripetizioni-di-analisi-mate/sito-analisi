export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(l,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(l,...f(a,[3,5,6,2,7,4][i],i)));
  const mat=(...rows)=>T`\begin{pmatrix}${rows.map(r=>r.join('&')).join(T`\\`)}\end{pmatrix}`;
  const m=(a,b,c,d)=>mat([a,b],[c,d]);
  const v=(...args)=>'('+args.join(',')+')';
  const span=(...args)=>T`\langle ${args.join(',')}\rangle`;
  parte('linearita','Linearità e vincoli sui valori|Linearity and constraints on values|Linealidad y restricciones sobre los valores',['applicazione-lineare','proprieta-elementari','valori-su-vettori-dipendenti']);
  const lineare=T`Per quali $k\in\mathbb R$ la funzione è lineare?|For which $k\in\mathbb R$ is the function linear?|¿Para qué $k\in\mathbb R$ es lineal la función?`;
  const esiste=T`Trovare i valori reali di $k$ compatibili con una mappa lineare $f$.|Find the real values of $k$ compatible with a linear map $f$.|Hallar los valores reales de $k$ compatibles con una aplicación lineal $f$.`;
  guida(lineare,[T`f(x,y)=(3x-y,(k-8)xy+2y)`,T`f(1,0)+f(0,1)=(3,0)+(-1,2)=(2,2)`,T`f(1,1)=(2,k-6)\ \Rightarrow\ k-6=2`,T`k=8,\qquad A=${m(3,-1,0,2)}`],
    'Il prodotto delle variabili può impedire l’additività. Confrontando i valori sui due vettori canonici e sulla loro somma troviamo un unico candidato. Per quel parametro la funzione è un prodotto matrice per vettore.|The product of the variables can break additivity. Test the two standard basis vectors and their sum to get a single candidate. At this parameter the function is a matrix times a vector.|El producto de las variables puede impedir la aditividad. Probamos los dos vectores canónicos y su suma para obtener un único candidato. Con ese parámetro la función es un producto de matriz por vector.');
  guida(esiste,[T`f(1,2)=3,\quad f(2,-1)=-4,\quad f(1,7)=k`,T`\det${m(1,2,2,-1)}=-5\ne0`,T`(1,7)=3(1,2)-(2,-1)`,T`k=3\cdot3-(-4)=13`],
    'I primi due vettori formano una base del piano. Le loro immagini definiscono una sola applicazione lineare. La stessa relazione che esprime il terzo vettore deve quindi valere per le immagini.|The first two vectors form a basis of the plane. Their images define a unique linear map. The relation expressing the third vector must therefore hold for the images.|Los primeros dos vectores forman una base del plano. Sus imágenes definen una única aplicación lineal. La relación que expresa el tercer vector debe cumplirse también entre las imágenes.');
  gruppo(lineare);
  sei(1,(a,b)=>[T`f(x,y)=(${a}x-y,${b}y+k-${a+b})`,T`k=${a+b}`]);
  sei(2,(a,b)=>[T`f(x,y)=(${a}x+(k^2-${b*b})y^2,x-${b}y)`,T`k=\pm${b}`]);
  gruppo(esiste);
  sei(2,(a,b)=>[T`f(1,0)=${a},\quad f(1,1)=-${b},\quad f(2,3)=k`,T`k=${-a-3*b}`]);
  sei(3,(a,b,i)=>[T`f(1,1)=(1,${b}),\quad f(0,1)=(${a},-1),\quad f(${a},0)=(k,${a*(b+1)+i%2})`,i%2?T`\varnothing`:T`k=${a-a*a}`]);

  parte('valori','Costruire la mappa dai valori su una base|Building the map from its values on a basis|Construir la aplicación a partir de una base',['esistenza-e-unicita','matrice-rispetto-alle-basi-canoniche']);
  const valuta=T`La mappa $f$ è lineare. Calcolare $f(v)$.|The map $f$ is linear. Compute $f(v)$.|La aplicación $f$ es lineal. Calcular $f(v)$.`;
  const canonica=T`Ricavare la matrice di $f$ nelle basi canoniche, sapendo che $f$ è lineare.|Find the standard matrix of $f$, given that $f$ is linear.|Obtener la matriz de $f$ en las bases canónicas, sabiendo que $f$ es lineal.`;
  guida(valuta,[T`f(2,1)=(3,4),\quad f(-1,1)=(0,5),\quad v=(7,2)`,T`2s-t=7,\quad s+t=2\ \Rightarrow\ 3s=9`,T`v=3(2,1)-(-1,1)`,T`f(v)=3(3,4)-(0,5)=(9,7)`],
    'I due vettori non sono proporzionali. Risolviamo il sistema per ottenere le coordinate del vettore nella loro base. La linearità trasferisce gli stessi coefficienti alle immagini.|The two vectors are not proportional. Solve for the coordinates of the input in their basis. Linearity transfers the same coefficients to the images.|Los dos vectores no son proporcionales. Resolvemos el sistema para obtener las coordenadas del vector en esa base. La linealidad conserva los coeficientes en las imágenes.');
  guida(canonica,[T`f(2,1)=(4,-1),\qquad f(1,1)=(3,5)`,T`e_1=(2,1)-(1,1),\quad e_2=(1,1)-e_1`,T`f(e_1)=(1,-6),\qquad f(e_2)=(2,11)`,T`A=${m(1,2,-6,11)}`],
    'Le due differenze ricostruiscono i vettori canonici, quindi i dati bastano per determinare la mappa. Usiamo la linearità e mettiamo le immagini ottenute nelle colonne.|The two differences recover the standard basis vectors, so the data determine the map. Use linearity and put the resulting images in the columns.|Las dos diferencias recuperan los vectores canónicos, por lo que los datos determinan la aplicación. Usamos la linealidad y escribimos las imágenes en las columnas.');
  gruppo(valuta);
  sei(1,(a,b)=>[T`f(e_1)=(1,${b}),\quad f(e_2)=(-${a},2),\quad v=${a}e_1-${b}e_2`,v(a+a*b,a*b-2*b)]);
  sei(2,(a,b)=>[T`f(1,${a})=${b},\quad f(0,1)=2,\quad v=(${b},${a*b-1})`,b*b-2]);
  gruppo(canonica);
  sei(2,(a,b)=>[T`f(1,${a})=(${b},0),\quad f(0,1)=(-1,${a})`,m(a+b,-1,-a*a,a)]);
  sei(3,(a,b)=>[T`f(1,${a})=(1,${b}),\quad f(1,${a+1})=(${b},-1)`,m(1-a*(b-1),b-1,b+a*(b+1),-b-1)]);

  parte('matrici','Matrici associate e coordinate|Representing matrices and coordinates|Matrices asociadas y coordenadas',['matrice-associata','matrice-e-coordinate','matrice-rispetto-alle-basi-canoniche']);
  const matrice=T`Calcolare $M^B_C(f)$, con $B$ in partenza e $C$ in arrivo.|Compute $M^B_C(f)$ with domain basis $B$ and codomain basis $C$.|Calcular $M^B_C(f)$ con base $B$ de partida y base $C$ de llegada.`;
  guida(matrice,[T`f(x,y)=(2x-y,3y),\quad B=((1,2),(0,1)),\quad C=((1,0),(2,1))`,T`f(1,2)=(0,6),\quad f(0,1)=(-1,3)`,T`(u,v)=(u-2v)(1,0)+v(2,1)`,T`M^B_C(f)=${m(-12,-7,6,3)}`],
    'Applichiamo la funzione ai vettori della base di partenza. Per ogni immagine sottraiamo il doppio della seconda componente dalla prima per ottenere le coordinate di arrivo. Queste colonne danno la matrice richiesta.|Apply the map to the domain basis vectors. For each image subtract twice the second component from the first to obtain the output coordinates. Use these as the columns of the matrix.|Aplicamos la función a los vectores de la base de partida. Para cada imagen restamos el doble de la segunda componente a la primera para obtener las coordenadas de llegada. Estas columnas dan la matriz pedida.');
  guida(matrice,[T`f(p)=(p(2),p(-1)),\quad B=(1,x,x^2),\quad C=(e_1,e_2)`,T`f(1)=(1,1),\quad f(x)=(2,-1)`,T`f(x^2)=(4,1)`,T`M^B_C(f)=${mat([1,2,4],[1,-1,1])}`],
    'La valutazione in due punti è lineare nello spazio dei polinomi di grado al più due. Valutiamo i tre monomi in ordine. Ogni riga raccoglie i valori in un punto.|Evaluation at two points is linear on the space of polynomials of degree at most two. Evaluate the three monomials in order. Each row collects values at one point.|La evaluación en dos puntos es lineal en el espacio de polinomios de grado a lo sumo dos. Evaluamos los tres monomios en orden. Cada fila reúne los valores en un punto.');
  gruppo(canonica);
  sei(1,(a,b)=>[T`f(x,y,z)=(${a}x-z,x+${b}y-${a}z)`,mat([a,0,-1],[1,b,-a])]);
  gruppo(T`Calcolare $[f(v)]_C$.|Compute $[f(v)]_C$.|Calcular $[f(v)]_C$.`);
  sei(2,(a,b)=>[T`M^B_C(f)=${mat([a,-1],[b,2],[0,a])},\quad[v]_B=${mat([b],[-a])}`,mat([a*b+a],[b*b-2*a],[-a*a])]);
  gruppo(matrice);
  sei(2,(a,b)=>[T`f(p)=(p(${a}),p'(${b})),\quad B=(1,x,x^2),\quad C=(e_1,e_2)`,mat([1,a,a*a],[0,1,2*b])]);
  sei(3,(a,b)=>[T`f(x,y)=(y,x-y),\quad B=((1,0),(${a},1)),\quad C=((1,${b}),(0,1))`,m(0,1,1,a-1-b)]);

  parte('nucleo','Nucleo, immagine e controimmagini|Kernel, image and preimages|Núcleo, imagen y preimágenes',['nucleo-e-immagine','generatori-dell-immagine','calcolo-di-nucleo-e-immagine']);
  const ker=T`Determinare $\ker f$ e $\operatorname{Im} f$.|Find $\ker f$ and $\operatorname{Im} f$.|Determinar $\ker f$ e $\operatorname{Im} f$.`;
  const pre=T`Trovare tutti i vettori $u$ tali che $f(u)=v$.|Find all vectors $u$ such that $f(u)=v$.|Hallar todos los vectores $u$ tales que $f(u)=v$.`;
  guida(ker,[T`f(x,y,z)=(x+2y,3x+6y,z-y)`,T`f(x,y,z)=0\iff x=-2y,\ z=y`,T`\ker f=\langle(-2,1,1)\rangle`,T`f(x,y,z)=(x+2y)(1,3,0)+(z-y)(0,0,1)`,T`\operatorname{Im} f=\langle(1,3,0),(0,0,1)\rangle`],
    'La seconda componente è tripla della prima. Nel sistema omogeneo rimane una variabile libera. Le immagini del primo e del terzo vettore canonico sono indipendenti e generano ogni uscita.|The second component is three times the first. The homogeneous system leaves one free variable. The images of the first and third standard vectors are independent and span all outputs.|La segunda componente es el triple de la primera. En el sistema homogéneo queda una variable libre. Las imágenes del primer y del tercer vector canónico son independientes y generan todas las salidas.');
  guida(pre,[T`f(x,y,z)=(x-3y,y+4z),\qquad v=(2,5)`,T`z=t,\quad y=5-4t`,T`x=2+3(5-4t)=17-12t`,T`u=(17,5,0)+t(-12,-4,1),\quad t\in\mathbb R`],
    'Scegliamo libera la terza componente e risaliamo alle altre. La soluzione particolare ha terza componente nulla. Aggiungendo tutto il nucleo si ottengono esattamente le controimmagini.|Leave the third component free and solve for the others. The particular solution has third component zero. Adding the entire kernel gives precisely all preimages.|Dejamos libre la tercera componente y despejamos las demás. La solución particular tiene tercera componente nula. Sumando todo el núcleo obtenemos exactamente las preimágenes.');
  gruppo(ker);
  sei(1,(a,b)=>[T`f(x,y)=(x-${a}y,${b}x-${a*b}y)`,T`\ker f=${span(v(a,1))},\quad\operatorname{Im} f=${span(v(1,b))}`]);
  sei(2,(a,b)=>[T`f(x,y,z)=(x+${a}z,y-${b}z)`,T`\ker f=${span(v(-a,b,1))},\quad\operatorname{Im} f=\mathbb R^2`]);
  gruppo(pre);
  sei(2,(a,b)=>[T`f(x,y,z)=(x-${a}z,y+${b}x),\quad v=(1,0)`,T`u=${v(1,-b,0)}+t${v(a,-a*b,1)},\quad t\in\mathbb R`]);
  gruppo(ker);
  sei(3,(a,b)=>[T`f:\mathbb R_2[x]\to\mathbb R^2,\quad f(p)=(p(-${a}),p(${b}))`,T`\ker f=${span(T`(x+${a})(x-${b})`)},\quad\operatorname{Im} f=\mathbb R^2`]);

  parte('dimensione','Rango, iniettività e suriettività|Rank, injectivity and surjectivity|Rango, inyectividad y sobreyectividad',['iniettivita-e-nucleo','suriettivita','teorema-della-dimensione','conseguenze-del-teorema-della-dimensione']);
  const rango=T`Trovare il rango e la dimensione del nucleo della mappa lineare $f$.|Find the rank and nullity of the linear map $f$.|Hallar el rango y la dimensión del núcleo de la aplicación lineal $f$.`;
  const limiti=T`Determinare il minimo e il massimo di $\dim\ker f$ tra le applicazioni lineari con i dati indicati.|Find the minimum and maximum of $\dim\ker f$ among linear maps with the given data.|Hallar el mínimo y el máximo de $\dim\ker f$ entre las aplicaciones lineales con los datos indicados.`;
  guida(rango,[T`f:\mathbb R^8\to\mathbb R^5,\quad \operatorname{Im} f=\{y:y_1=y_4,\ y_2=3y_5\}`,T`y=(s,3t,u,s,t),\quad s,t,u\in\mathbb R`,T`\operatorname{rk} f=5-2=3`,T`\dim\ker f=8-3=5`],
    'Le due condizioni indipendenti sull’immagine lasciano tre componenti libere. Sottraiamo il rango dalla dimensione dello spazio di partenza per ottenere quella del nucleo.|Two independent conditions on the image leave three free components. Subtract the rank from the dimension of the domain to obtain the nullity.|Las dos condiciones independientes sobre la imagen dejan tres componentes libres. Restamos el rango de la dimensión del dominio para obtener la dimensión del núcleo.');
  guida(limiti,[T`f:\mathbb R^7\to\mathbb R^4,\qquad f(e_1)=e_3,\quad f(e_2)=e_4`,T`2\le\operatorname{rk} f\le4`,T`7-4\le\dim\ker f\le 7-2`,T`\min=3,\qquad\max=5`],
    'Due immagini indipendenti impongono il rango minimo, raggiunto annullando gli altri vettori della base. Per raggiungere il massimo basta aggiungere come immagini i due vettori canonici mancanti.|Two independent images force the minimum rank, attained by sending all remaining basis vectors to zero. To attain the maximum rank, add the two missing standard basis vectors as images.|Dos imágenes independientes imponen el rango mínimo, que se alcanza anulando los demás vectores de la base. Para alcanzar el máximo basta añadir como imágenes los dos vectores canónicos que faltan.');
  const rn=(r,n)=>T`\operatorname{rk} f=${r},\qquad \dim\ker f=${n}`;
  gruppo(rango);
  sei(1,(a,b)=>[T`f:\mathbb R^{${a+b}}\to\mathbb R^{${b}},\quad\operatorname{Im} f=\mathbb R^{${b}}`,rn(b,a)]);
  sei(2,(a,b)=>[T`f:\mathbb R_{${a+b}}[x]\to\mathbb R^{${a+2}},\quad\ker f=\mathbb R_{${b}}[x]`,rn(a,b+1)]);
  gruppo(T`Trovare i valori reali di $k$ per cui $f$ è iniettiva.|Find the real values of $k$ for which $f$ is injective.|Hallar los valores reales de $k$ para los que $f$ es inyectiva.`);
  sei(2,(a,b)=>[T`f(x,y)=(x+${a}y,${b}x+ky,2x+${2*a}y)`,T`k\ne ${a*b}`]);
  gruppo(limiti);
  sei(3,(a,b)=>[T`f:\mathbb R^{${a+b+1}}\to\mathbb R^{${b+1}},\quad f(e_j)=e_j\ (1\le j\le ${b-1})`,T`\min=${a},\qquad \max=${a+2}`]);

  parte('isomorfismi','Isomorfismi, inverse e composizioni|Isomorphisms, inverses and composition|Isomorfismos, inversas y composición',['isomorfismo-e-dimensione','isomorfismi-e-determinante','composizione','matrice-dell-inversa']);
  const comp=T`Date le matrici canoniche $A$ di $f$ e $B$ di $g$, trovare quella di $g\circ f$.|Given the standard matrices $A$ of $f$ and $B$ of $g$, find the standard matrix of $g\circ f$.|Dadas las matrices canónicas $A$ de $f$ y $B$ de $g$, hallar la de $g\circ f$.`;
  const inv=T`Determinare l’inversa di $f$.|Find the inverse of $f$.|Hallar la inversa de $f$.`;
  guida(comp,[T`A=${mat([1,0],[2,1],[-1,3])},\quad B=${mat([2,-1,1],[3,0,2])}`,T`g(f(e_1))=B${mat([1],[2],[-1])}=${mat([-1],[1])}`,T`g(f(e_2))=B${mat([0],[1],[3])}=${mat([2],[6])}`,T`BA=${m(-1,2,1,6)}`],
    'La prima mappa porta dal piano allo spazio a tre dimensioni. La seconda riporta al piano e agisce sulle colonne della prima matrice. Si ottiene quindi una matrice quadrata di ordine due.|The first map takes the plane to three-dimensional space. The second returns to the plane and acts on the columns of the first matrix. This yields a square matrix of order two.|La primera aplicación lleva el plano al espacio tridimensional. La segunda vuelve al plano y actúa sobre las columnas de la primera matriz. Se obtiene una matriz cuadrada de orden dos.');
  guida(inv,[T`f(x,y)=(3x+2y,x-y)`,T`u=3x+2y,\quad v=x-y\ \Rightarrow\ y=x-v`,T`u=5x-2v\ \Rightarrow\ x=\frac{u+2v}5`,T`f^{-1}(u,v)=\left(\frac{u+2v}5,\frac{u-3v}5\right)`],
    'Assegniamo due componenti arbitrarie all’uscita e risolviamo il sistema per le componenti di ingresso. Esiste una sola soluzione per ogni uscita, quindi la mappa è un isomorfismo.|Set the output to an arbitrary pair and solve for the input components. Each output has exactly one preimage, so the map is an isomorphism.|Fijamos una pareja arbitraria como salida y despejamos las componentes de entrada. Cada salida tiene una única preimagen, por lo que la aplicación es un isomorfismo.');
  gruppo(T`Determinare l’intero $n\ge0$ che rende gli spazi isomorfi.|Find the integer $n\ge0$ that makes the spaces isomorphic.|Hallar el entero $n\ge0$ que hace isomorfos los espacios.`);
  sei(1,(a,b)=>[T`\mathbb R_n[x],\qquad M_{${a},${b}}(\mathbb R)`,T`n=${a*b-1}`]);
  gruppo(comp);
  sei(2,(a,b)=>[T`A=${m(1,a,0,1)},\quad B=${m(1,0,-b,1)}`,m(1,a,-b,1-a*b)]);
  gruppo(inv);
  sei(2,(a,b)=>[T`f(x,y)=(x+${a}y,${b}x+${a*b+1}y)`,T`f^{-1}(u,v)=(${a*b+1}u-${a}v,v-${b}u)`]);
  gruppo(T`Trovare la matrice canonica di $(g\circ f)^{-1}$.|Find the standard matrix of $(g\circ f)^{-1}$.|Hallar la matriz canónica de $(g\circ f)^{-1}$.`);
  sei(3,(a,b)=>[T`f(x,y)=(x-${a}y,y),\quad g(x,y)=(y,x+${b}y)`,m(a-b,1,1,0)]);

  parte('cambiamento','Cambiamento di base e similitudine|Change of basis and similarity|Cambio de base y semejanza',['matrice-del-cambiamento-di-base','formula-del-cambiamento-di-base','matrici-simili','invarianti-per-similitudine']);
  const nuova=T`Calcolare la matrice dell’endomorfismo nella nuova base. $A$ è la matrice canonica e le colonne di $P$ formano la nuova base.|Compute the matrix of the endomorphism in the new basis. Its standard matrix is $A$ and the columns of $P$ form the new basis.|Calcular la matriz del endomorfismo en la nueva base. Su matriz canónica es $A$ y las columnas de $P$ forman la nueva base.`;
  const simili=T`Per quali $k\in\mathbb R$ le matrici sono simili?|For which $k\in\mathbb R$ are the matrices similar?|¿Para qué $k\in\mathbb R$ son semejantes las matrices?`;
  guida(nuova,[T`A=${m(1,3,2,0)},\quad P=${m(1,0,2,1)}`,T`AP=${m(7,3,2,0)}`,T`P^{-1}=${m(1,0,-2,1)}`,T`P^{-1}AP=${m(7,3,-12,-6)}`],
    'Moltiplicando a destra otteniamo le immagini dei nuovi vettori di base in coordinate canoniche. L’inversa a sinistra le converte nelle nuove coordinate. La traccia rimane uguale a uno.|Right multiplication gives the images of the new basis vectors in standard coordinates. The inverse on the left converts them into the new coordinates. The trace stays equal to one.|Al multiplicar por la derecha obtenemos las imágenes de los nuevos vectores de la base en coordenadas canónicas. La inversa por la izquierda las convierte a las nuevas coordenadas. La traza sigue siendo uno.');
  guida(simili,[T`A=${m(2,7,0,-3)},\quad B=${m(-3,0,7,'k')}`,T`\operatorname{tr} A=-1=\operatorname{tr} B=k-3\ \Rightarrow\ k=2`,T`P=${m(0,1,1,0)},\qquad P^{-1}=P`,T`P^{-1}AP=${m(-3,0,7,2)}=B\quad(k=2)`],
    'La traccia impone un solo candidato. Per provare che funziona scambiamo i due vettori della base canonica. Il cambiamento scambia sia le righe sia le colonne.|The trace leaves one candidate. To prove that it works, swap the standard basis vectors. This change interchanges both rows and columns.|La traza impone un solo candidato. Para probar que funciona intercambiamos los vectores canónicos. El cambio permuta tanto las filas como las columnas.');
  gruppo(T`Trovare $P$ tale che $[v]_B=P[v]_C$ per ogni $v$.|Find $P$ such that $[v]_B=P[v]_C$ for every $v$.|Hallar $P$ tal que $[v]_B=P[v]_C$ para todo $v$.`);
  sei(1,(a,b)=>[T`B=((1,${a}),(0,1)),\quad C=((1,0),(${b},1))`,m(1,b,-a,1-a*b)]);
  gruppo(nuova);
  sei(2,(a,b)=>[T`A=${m(a,0,0,-b)},\quad P=${m(1,2,0,1)}`,m(a,2*(a+b),0,-b)]);
  gruppo(simili);
  sei(2,(a,b)=>[T`A=${m(a,-b,1,0)},\quad B=${m(0,1,-b,'k')}`,T`k=${a}`]);
  gruppo(T`Calcolare $Q^{-1}AP$ per il cambio di base nel dominio e nel codominio.|Compute $Q^{-1}AP$ for the changes of basis in the domain and codomain.|Calcular $Q^{-1}AP$ para los cambios de base en el dominio y el codominio.`);
  sei(3,(a,b)=>[T`A=${mat([1,0,a],[0,b,1])},\quad P=${mat([1,1,0],[0,1,0],[0,0,1])},\quad Q=${m(1,0,2,1)}`,mat([1,1,a],[-2,b-2,1-2*a])]);

  parte('parametri','Mappe con parametro e cadute di rango|Maps with parameters and drops in rank|Aplicaciones con parámetro y descensos de rango',['applicazioni-con-parametro','suriettivita','isomorfismi-e-determinante']);
  const iso=T`Per quali $k\in\mathbb R$ la mappa con matrice $A_k$ è un isomorfismo?|For which $k\in\mathbb R$ is the map with matrix $A_k$ an isomorphism?|¿Para qué $k\in\mathbb R$ es un isomorfismo la aplicación de matriz $A_k$?`;
  const sur=T`Per quali $k\in\mathbb R$ la mappa con matrice $A_k$ è suriettiva?|For which $k\in\mathbb R$ is the map with matrix $A_k$ surjective?|¿Para qué $k\in\mathbb R$ es sobreyectiva la aplicación de matriz $A_k$?`;
  const nullita=T`Calcolare $\dim\ker A_k$ al variare di $k\in\mathbb R$.|Find $\dim\ker A_k$ as $k\in\mathbb R$ varies.|Calcular $\dim\ker A_k$ según el valor de $k\in\mathbb R$.`;
  guida(sur,[T`A_k=${mat([1,2,-1],['k',6,-3])}`,T`\det${m(1,2,'k',6)}=6-2k`,T`k=3\ \Rightarrow\ R_2=3R_1`,T`\operatorname{rk} A_k=2\iff k\ne3`],
    'Occorre il rango due. Il primo minore lo garantisce tranne che per un parametro. Per quel valore le righe diventano proporzionali e il rango scende a uno.|Surjectivity requires rank two. The first minor guarantees this except at one parameter. There the rows are proportional and the rank drops to one.|La sobreyectividad exige rango dos. El primer menor lo garantiza salvo para un valor. En ese caso las filas son proporcionales y el rango baja a uno.');
  guida(nullita,[T`A_k=${mat(['k-3',1,0],[0,'k-3',0],[0,0,'k+1'])}`,T`\det A_k=(k-3)^2(k+1)`,T`\operatorname{rk} A_3=2,\qquad\operatorname{rk} A_{-1}=2`,T`\dim\ker A_k=\begin{cases}1&k\in\{-1,3\}\\0&k\notin\{-1,3\}\end{cases}`],
    'La matrice è triangolare. Alla radice doppia rimangono due colonne indipendenti, la seconda e la terza. Alla radice semplice rimangono le prime due. Sottraiamo il rango da tre.|The matrix is triangular. At the double root the second and third columns remain independent. At the simple root the first two do. Subtract the rank from three.|La matriz es triangular. En la raíz doble siguen siendo independientes la segunda y la tercera columna. En la raíz simple lo son las dos primeras. Restamos el rango de tres.');
  gruppo(iso);
  sei(1,(a,b)=>[T`A_k=${m('k',a,b,1)}`,T`k\ne ${a*b}`]);
  gruppo(sur);
  sei(2,(a,b,i)=>[T`A_k=${mat([1,-a,2],['k',-a*b,2*b+i%2])}`,i%2?T`k\in\mathbb R`:T`k\ne ${b}`]);
  gruppo(nullita);
  sei(2,(a,b)=>[T`A_k=${m('k',a,a*b,b+'k')}`,T`\begin{cases}1&k=\pm${a}\\0&k\ne\pm${a}\end{cases}`]);
  sei(3,(a,b)=>[T`A_k=${mat(['k-'+a,0,1],[0,'k-'+a,-1],[0,0,'k+'+b])}`,T`\begin{cases}2&k=${a}\\1&k=-${b}\\0&k\notin\{-${b},${a}\}\end{cases}`]);
}
