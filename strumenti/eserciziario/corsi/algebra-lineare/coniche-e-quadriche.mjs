export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const cinque=(l,f)=>[[2,5,-3],[3,4,2],[4,3,-1],[5,2,4],[6,7,-2]].forEach((d,i)=>es(l,...f(...d,i)));
  const v=(...x)=>'('+x.join(',')+')';
  const righe=(...x)=>T`\begin{gathered}${x.join(T`\\ `)}\end{gathered}`;
  const et=s=>s.split('|').map(x=>T`\text{${x}}`);
  const piu=a=>a<0?String(a):a===0?'':'+'+a;
  const matr=(...r)=>T`\begin{pmatrix}${r.map(a=>a.join('&')).join(T`\\ `)}\end{pmatrix}`;
  const A=(a,b,c,d,e,f)=>matr([a,b,d],[b,c,e],[d,e,f]);
  const pol=(coef,mon)=>coef.map((k,i)=>!k?'':(k<0?'-':'+')+(mon[i]&&Math.abs(k)===1?'':Math.abs(k))+mon[i]).join('').replace(/^\+/,'')||'0';
  const C=(...x)=>pol(x,['x^2','xy','y^2','x','y',''])+'=0';
  const Q=(...x)=>pol(x,['x^2','y^2','z^2','xy','x','y','z',''])+'=0';
  const forma=(a,b,s='+')=>T`\frac{x^2}{${a}}${s}\frac{y^2}{${b}}=1`;
  const inv=(a,b,c)=>T`(I_1,I_2,I_3)=${v(a,b,c)}`;
  function rad(n){
    for(let d=Math.floor(Math.sqrt(n));d>=2;d--) if(n%(d*d)===0) return d*d===n?String(d):T`${d}\sqrt{${n/d/d}}`;
    return n<2?String(n):T`\sqrt{${n}}`;
  }

  parte('forme-canoniche','Forme canoniche e fuochi|Canonical forms and foci|Formas canónicas y focos',['forme-canoniche-coniche','asintoti-iperbole']);
  const foc='Trovare i fuochi della conica.|Find the foci of the conic.|Hallar los focos de la cónica.';
  guida(foc,[forma(16,65),T`a^2=65,\qquad b^2=16`,T`c^2=a^2-b^2=49`,T`F_1=(0,-7),\quad F_2=(0,7)`],
    T`Il denominatore maggiore è sotto $y^2$, quindi l’asse maggiore dell’ellisse è verticale. La distanza dei fuochi dal centro è la radice della differenza dei quadrati dei semiassi.|The larger denominator lies under $y^2$, so the major axis of the ellipse is vertical. The focal distance from the center is the square root of the difference of the squared semiaxes.|El denominador mayor está bajo $y^2$, así que el eje mayor de la elipse es vertical. La distancia de los focos al centro es la raíz de la diferencia de los cuadrados de los semiejes.`);
  const ip=T`Scrivere l’iperbole canonica con i fuochi dati e differenza assoluta delle distanze focali pari a $D$.|Find the canonical hyperbola with the given foci and absolute difference of focal distances $D$.|Escribir la hipérbola canónica de focos dados y diferencia absoluta de distancias focales $D$.`;
  guida(ip,[T`F_{1,2}=(\pm 8,0),\quad D=10`,T`2a=10,\quad c=8`,T`b^2=c^2-a^2=64-25=39`,forma(25,39,'-')],
    T`I fuochi sono sull’asse orizzontale, quindi il termine positivo è quello in $x^2$. Il dato $D$ è minore della distanza fra i fuochi e individua un’iperbole reale. Si usa la somma dei quadrati per ricavare il secondo denominatore.|The foci lie on the horizontal axis, so the positive term is the one in $x^2$. Since $D$ is less than the distance between the foci, the hyperbola is real. Use the sum of squares relation to obtain the second denominator.|Los focos están en el eje horizontal, así que el término positivo es el de $x^2$. Como $D$ es menor que la distancia entre los focos, la hipérbola es real. La relación de suma de cuadrados da el segundo denominador.`);
  gruppo(foc);
  cinque(1,(a,j,c,i)=>{const b=j+5;return [i%2?forma(a*a,b*b+a*a):forma(a*a+b*b,a*a),i%2?T`(0,\pm ${b})`:T`(\pm ${b},0)`]});
  gruppo('Determinare i fuochi e gli asintoti dell’iperbole.|Find the foci and asymptotes of the hyperbola.|Hallar los focos y las asíntotas de la hipérbola.');
  cinque(2,(j,b)=>{const a=j+6;return [forma(a*a,b*b,'-'),T`F_{1,2}=(\pm ${rad(a*a+b*b)},0),\quad y=\pm\frac{${b}}{${a}}x`]});
  gruppo(ip);
  cinque(2,(a,b)=>[T`F_{1,2}=(\pm ${a+b},0),\quad D=${2*a}`,forma(a*a,b*(2*a+b),'-')]);
  gruppo(T`Scrivere l’ellisse con fuochi $F_1,F_2$ passante per $P$.|Find the ellipse with foci $F_1,F_2$ passing through $P$.|Hallar la elipse de focos $F_1,F_2$ que pasa por $P$.`);
  cinque(3,(a,b)=>[T`F_{1,2}=(0,\pm ${a}),\quad P=(${b},0)`,forma(b*b,a*a+b*b)]);

  parte('matrici','Matrice associata e invarianti|Associated matrix and invariants|Matriz asociada e invariantes',['matrice-associata-conica','invarianti-ortogonali']);
  const mat=T`Scrivere la matrice simmetrica $A$ associata all’equazione.|Write the symmetric matrix $A$ associated with the equation.|Escribir la matriz simétrica $A$ asociada a la ecuación.`;
  guida(mat,[C(2,-6,4,10,0,-9),T`a_{12}=-3,\quad a_{13}=5,\quad a_{23}=0`,T`A_0=${matr([2,-3],[-3,4])}`,T`A=${A(2,-3,4,5,0,-9)}`],
    T`Nel prodotto con il vettore delle coordinate omogenee $(x,y,1)$ le voci fuori diagonale compaiono due volte. Si dimezzano quindi i coefficienti misti e lineari, mentre la diagonale conserva i due coefficienti quadratici puri e il termine noto.|In the product with the homogeneous coordinate vector $(x,y,1)$ the off-diagonal entries occur twice. Halve the mixed and linear coefficients. The diagonal keeps the two pure quadratic coefficients and the constant.|En el producto con el vector de coordenadas homogéneas $(x,y,1)$ las entradas fuera de la diagonal aparecen dos veces. Se dividen por dos los coeficientes mixtos y lineales. La diagonal conserva los dos coeficientes cuadráticos puros y el término independiente.`);
  const ort=T`Calcolare gli invarianti $I_1,I_2,I_3$.|Find the invariants $I_1,I_2,I_3$.|Calcular los invariantes $I_1,I_2,I_3$.`;
  guida(ort,[C(3,4,-1,0,6,-5),T`A=${A(3,2,-1,0,3,-5)}`,T`I_1=3-1=2,\qquad I_2=-3-4=-7`,T`I_3=3(5-9)-2(-10)=8`],
    T`I primi due invarianti sono la traccia e il determinante del blocco quadratico. Per il terzo si sviluppa il determinante della matrice completa lungo la prima riga, che contiene uno zero.|The first two invariants are the trace and determinant of the quadratic block. For the third, expand the full determinant along the first row, which contains a zero.|Los dos primeros invariantes son la traza y el determinante del bloque cuadrático. Para el tercero se desarrolla el determinante completo por la primera fila, que contiene un cero.`);
  gruppo(mat);
  cinque(1,(a,b,c)=>[C(a,-2*b,1,2*c,2,-b),T`A=${A(a,-b,1,c,1,-b)}`]);
  gruppo(T`Ricostruire l’equazione a partire da $A$.|Recover the equation from $A$.|Reconstruir la ecuación a partir de $A$.`);
  cinque(2,(a,b,c)=>[T`A=${A(c,1,a,b,-a,3)}`,C(c,2,a,2*b,-2*a,3)]);
  gruppo(ort);
  cinque(2,(a,b,c)=>[C(a,2, b,0,2*c,-1),inv(a+b,a*b-1,1-a*b-a*c*c)]);
  gruppo(T`Trovare $h$ in modo che il determinante della matrice associata valga $D$.|Find $h$ so the determinant of the associated matrix is $D$.|Hallar $h$ para que el determinante de la matriz asociada sea $D$.`);
  cinque(3,(a,b,c)=>[T`A=${A(1,a,a*a+1,'h',0,0)},\quad D=-${(a*a+1)*b*b}`,T`h=\pm ${b}`]);

  parte('classificazione','Classificazione delle coniche|Classification of conics|Clasificación de las cónicas',['conica-degenere','classificazione-coniche','circonferenza-iperbole-equilatera']);
  const tipo='Classificare la conica non degenere, distinguendo le ellissi reali da quelle immaginarie.|Classify the nondegenerate conic, distinguishing real from imaginary ellipses.|Clasificar la cónica no degenerada, distinguiendo las elipses reales de las imaginarias.';
  guida(tipo,[C(-5,2,-3,0,0,-2),T`I_1=-8,\qquad I_2=15-1=14`,T`I_3=-2I_2=-28,\qquad I_1 I_3=224>0`,et('ellisse immaginaria|imaginary ellipse|elipse imaginaria')],
    T`Il determinante completo è diverso da zero. Il segno positivo del determinante quadratico indica il tipo ellittico. Il prodotto positivo di traccia e determinante completo esclude punti reali.|The full determinant is nonzero. The positive determinant of the quadratic block gives the elliptic type. The positive product of the trace and full determinant rules out real points.|El determinante completo es no nulo. El determinante positivo del bloque cuadrático indica el tipo elíptico. El producto positivo de la traza y el determinante completo excluye puntos reales.`);
  const equil=T`Trovare $h$ affinché la conica sia un’iperbole equilatera.|Find $h$ so the conic is a rectangular hyperbola.|Hallar $h$ para que la cónica sea una hipérbola equilátera.`;
  guida(equil,[T`3x^2-8xy+hy^2+7=0`,T`I_1=3+h=0\implies h=-3`,T`I_2=-9-16=-25`,T`I_3=7(-25)=-175\ne0`],
    T`Un’iperbole equilatera ha autovalori quadratici opposti. La traccia nulla fornisce il candidato. Il determinante quadratico negativo e quello completo non nullo confermano che si tratta di un’iperbole non degenere.|A rectangular hyperbola has opposite quadratic eigenvalues. Zero trace gives the candidate. A negative quadratic determinant and a nonzero full determinant confirm a nondegenerate hyperbola.|Una hipérbola equilátera tiene autovalores cuadráticos opuestos. La traza nula da el candidato. El determinante cuadrático negativo y el determinante completo no nulo confirman una hipérbola no degenerada.`);
  const tipi=['ellisse reale|real ellipse|elipse real','ellisse immaginaria|imaginary ellipse|elipse imaginaria','iperbole|hyperbola|hipérbola','parabola|parabola|parábola'];
  gruppo(tipo);
  cinque(1,(a,b,c,i)=>[inv(a+b,[a*b,1,-a,0,-b][i],[c,c,b,-a,-1][i]),et(tipi[[0,1,2,3,2][i]])]);
  gruppo(tipo);
  cinque(2,(a,b,c,i)=>[C(a,2,b*(i===1?-1:1),0,0,c),et(tipi[[0,2,0,1,0][i]])]);
  gruppo(equil);
  cinque(2,(a,b,c)=>[T`${a}x^2+${2*b}xy+(h${piu(c)})y^2-1=0`,'h='+(-a-c)]);
  gruppo(T`Determinare $h,k$ perché la conica sia una circonferenza reale di raggio $r$.|Find $h,k$ so the conic is a real circle of radius $r$.|Hallar $h,k$ para que la cónica sea una circunferencia real de radio $r$.`);
  cinque(3,(a,b,c)=>[righe(T`x^2+(h-${a})xy+y^2-${2*b}x${piu(2*c)}y+k=0`,'r='+a),T`h=${a},\quad k=${b*b+c*c-a*a}`]);

  parte('centro-assi','Centro, assi e asintoti|Center, axes and asymptotes|Centro, ejes y asíntotas',['centro-conica','assi-di-simmetria','asintoti-iperbole']);
  const centro='Trovare il centro della conica.|Find the center of the conic.|Hallar el centro de la cónica.';
  guida(centro,[C(2,2,3,-10,0,1),T`A_0=${matr([2,1],[1,3])},\quad \det A_0=5`,T`2x_0+y_0=5,\quad x_0+3y_0=0`,T`x_0=-3y_0,\quad -5y_0=5\implies C=(3,-1)`],
    T`Il centro annulla i termini lineari dopo la traslazione. Si risolve il sistema $A_0 c=-b$, dove $b$ contiene metà dei coefficienti lineari. Il determinante diverso da zero garantisce l’unicità.|Translating to the center cancels the linear terms. Solve $A_0 c=-b$, where $b$ contains half the linear coefficients. The nonzero determinant ensures uniqueness.|Trasladar el origen al centro anula los términos lineales. Se resuelve $A_0 c=-b$, donde $b$ contiene la mitad de los coeficientes lineales. El determinante no nulo garantiza la unicidad.`);
  const asi='Scrivere le equazioni degli asintoti dell’iperbole.|Find the equations of the hyperbola’s asymptotes.|Escribir las ecuaciones de las asíntotas de la hipérbola.';
  guida(asi,[C(4,0,-1,-8,-6,-10),T`4(x-1)^2-(y+3)^2=5`,T`4(x-1)^2-(y+3)^2=0`,T`y+3=\pm2(x-1)`],
    T`Si completano i quadrati per individuare il centro $(1,-3)$. Gli asintoti passano per il centro e si ottengono annullando la parte omogenea nelle coordinate traslate. La differenza di quadrati dà le due rette.|Complete squares to locate the center $(1,-3)$. The asymptotes pass through the center and are obtained by setting the homogeneous part in translated coordinates to zero. Factor the difference of squares to get both lines.|Se completan cuadrados para localizar el centro $(1,-3)$. Las asíntotas pasan por el centro y se obtienen anulando la parte homogénea en las coordenadas trasladadas. La diferencia de cuadrados da las dos rectas.`);
  gruppo(centro);
  cinque(1,(a,b,c)=>[C(a,0,b,-2*a*c,2*a*b,-1),'C='+v(c,-a)]);
  gruppo(centro);
  cinque(2,(a,b,c)=>[C(a,2,b,-2*a*c-2*b,-2*c-2*b*b,-2),'C='+v(c,b)]);
  gruppo(asi);
  cinque(2,(a,b,c)=>[C(a*a,0,-1,-2*a*a*b,2*c,a*a*b*b-c*c-1),T`y${piu(-c)}=\pm ${a}(x-${b})`]);
  gruppo('Determinare gli assi di simmetria dell’ellisse.|Find the axes of symmetry of the ellipse.|Hallar los ejes de simetría de la elipse.');
  cinque(3,(a,b,c)=>[C(a,2,a,-2*(a*b+c),-2*(b+a*c),-1),T`y=x${piu(c-b)},\qquad y=-x${piu(c+b)}`]);

  parte('riduzione','Rotazioni e riduzione a forma canonica|Rotations and reduction to canonical form|Rotaciones y reducción a forma canónica',['rototraslazione','matrice-dopo-rototraslazione','forma-canonica-a-centro','procedura-riduzione']);
  const rot=T`Trasformare l’equazione con $X=\dfrac{x+y}{\sqrt2}$ e $Y=\dfrac{y-x}{\sqrt2}$.|Transform the equation using $X=\dfrac{x+y}{\sqrt2}$ and $Y=\dfrac{y-x}{\sqrt2}$.|Transformar la ecuación con $X=\dfrac{x+y}{\sqrt2}$ e $Y=\dfrac{y-x}{\sqrt2}$.`;
  guida(rot,[C(4,10,4,0,0,-27),T`x=\frac{X-Y}{\sqrt2},\qquad y=\frac{X+Y}{\sqrt2}`,T`4(X^2+Y^2)+5(X^2-Y^2)=27`,T`9X^2-Y^2=27`],
    T`Si inverte il cambio ortogonale. La somma dei quadrati resta invariata e il doppio prodotto diventa una differenza di quadrati. I segni opposti confermano il tipo iperbolico.|Invert the orthogonal change of coordinates. The sum of squares is preserved and twice the product becomes a difference of squares. Opposite signs confirm the hyperbolic type.|Se invierte el cambio ortogonal. La suma de cuadrados se conserva y el doble producto se vuelve una diferencia de cuadrados. Los signos opuestos confirman el tipo hiperbólico.`);
  const can=T`Trovare centro e forma canonica con l’autovalore minore lungo l’asse $X$.|Find the center and canonical form with the smaller eigenvalue along the $X$-axis.|Hallar el centro y la forma canónica con el autovalor menor en el eje $X$.`;
  guida(can,[C(4,-4,4,-12,0,-18),T`4x_0-2y_0=6,\quad-2x_0+4y_0=0\implies C=(2,1)`,T`F(2,1)=-30,\qquad(4-\lambda)^2-4=0`,T`\lambda_1=2,\quad\lambda_2=6,\quad2X^2+6Y^2=30`],
    T`La traslazione nel centro elimina i termini lineari e lascia come costante il valore di $F$, il primo membro, in quel punto. Una rotazione con primo asse parallelo a $(1,1)$ diagonalizza il blocco quadratico.|Translation to the center removes the linear terms and leaves as constant the value of $F$, the left side, at that point. A rotation with first axis parallel to $(1,1)$ diagonalizes the quadratic block.|La traslación al centro elimina los términos lineales y deja como constante el valor de $F$, el primer miembro, en ese punto. Una rotación con primer eje paralelo a $(1,1)$ diagonaliza el bloque cuadrático.`);
  gruppo(T`Trovare gli autovalori del blocco $A_0$.|Find the eigenvalues of the block $A_0$.|Hallar los autovalores del bloque $A_0$.`);
  cinque(1,(a,b,c)=>[T`A_0=${matr([a,c],[c,a])}`,T`\lambda_{1,2}=${a}\pm ${Math.abs(c)}`]);
  gruppo(rot);
  cinque(2,(a,b,c)=>[C(a,2*b,a,0,0,-a*b),pol([a+b,a-b],['X^2','Y^2'])+'='+a*b]);
  gruppo(T`Trovare la nuova costante $F(C)$ dopo la traslazione nel centro della conica $F=0$.|Find the new constant $F(C)$ after translating to the center of the conic $F=0$.|Hallar la nueva constante $F(C)$ al trasladar el origen al centro de la cónica $F=0$.`);
  cinque(2,(a,b,c)=>[inv(a+b,a*b,c*a*b),'F(C)='+c]);
  gruppo(can);
  cinque(3,(a,b,c)=>[C(a,-2,a,-2*(a*b-c),-2*(a*c-b),-b),righe('C='+v(b,c),pol([a-1,a+1],['X^2','Y^2'])+'='+(b+a*(b*b+c*c)-2*b*c))]);

  parte('parabole','Asse, vertice e parametro della parabola|Axis, vertex and parameter of a parabola|Eje, vértice y parámetro de la parábola',['asse-e-vertice-parabola','forma-canonica-parabola','forme-canoniche-coniche']);
  const vert='Determinare il vertice e l’asse della parabola.|Find the vertex and axis of the parabola.|Hallar el vértice y el eje de la parábola.';
  guida(vert,[C(0,0,1,12,-6,-15),T`(y-3)^2=-12x+24`,T`(y-3)^2=-12(x-2)`,T`V=(2,3),\quad y=3`],
    T`Si aggiunge il quadrato della metà del coefficiente lineare in $y$ a entrambi i membri. L’asse annulla la parentesi al quadrato. In quel punto anche il membro destro si annulla, determinando il vertice.|Add the square of half the linear coefficient of $y$ to both sides. The axis makes the squared term zero. The right side must also vanish there, which locates the vertex.|Se suma a ambos miembros el cuadrado de la mitad del coeficiente lineal de $y$. El eje anula el término al cuadrado. Allí también debe anularse el segundo miembro, lo que determina el vértice.`);
  const par=T`Ricavare $p>0$ per la forma canonica $Y^2=2pX$ dagli invarianti.|Use the invariants to find $p>0$ in the canonical form $Y^2=2pX$.|Deducir de los invariantes el valor $p>0$ de la forma canónica $Y^2=2pX$.`;
  guida(par,[inv(-2,0,72),T`I_2=0,\qquad I_3\ne0`,T`p^2=-\frac{I_3}{I_1^3}=-\frac{72}{-8}=9`,T`p=3,\qquad Y^2=6X`],
    T`Il blocco quadratico singolare e la matrice completa invertibile identificano una parabola. Si conserva il segno della traccia nel cubo e si prende la radice positiva per l’orientazione canonica.|A singular quadratic block and an invertible full matrix identify a parabola. Preserve the sign when cubing the trace and take the positive square root for the canonical orientation.|El bloque cuadrático singular y la matriz completa invertible identifican una parábola. Se conserva el signo de la traza al elevarla al cubo y se toma la raíz positiva por la orientación canónica.`);
  gruppo('Trovare fuoco e direttrice.|Find the focus and directrix.|Hallar el foco y la directriz.');
  cinque(1,(a,b,c)=>[T`(y${piu(-c)})^2=${4*a}(x+${b})`,T`F=${v(a-b,c)},\qquad x=${-a-b}`]);
  gruppo(vert);
  cinque(2,(a,b,c)=>[C(1,0,0,-2*a,2*b,a*a-2*b*c),T`V=${v(a,c)},\quad x=${a}`]);
  gruppo(par);
  cinque(2,(a,b,c)=>[inv(c,0,-b*b*c*c*c),'p='+b]);
  gruppo(vert);
  cinque(3,(a,b,c)=>[C(1,-2,1,-2*(a-c)-2*b,2*(a-c)-2*b,(a-c)**2+2*b*(a+c)),T`V=${v(a,c)},\quad x-y=${a-c}`]);

  parte('degeneri','Coniche degeneri e parametri|Degenerate conics and parameters|Cónicas degeneradas y parámetros',['coniche-degeneri','coniche-con-parametro','classificazione-coniche']);
  const luog='Descrivere il luogo dei punti reali.|Describe the real locus.|Describir el lugar geométrico real.';
  guida(luog,[C(1,0,4,6,-8,13),T`(x+3)^2+4(y-1)^2=0`,T`x+3=0,\qquad y-1=0`,T`\{(-3,1)\}`],
    T`Si completano entrambi i quadrati. Per coordinate reali ciascun termine è non negativo, quindi la somma è nulla solo se entrambi sono nulli. Il luogo si riduce a un punto.|Complete both squares. For real coordinates each term is nonnegative, so the sum vanishes only when both vanish. The locus consists of a single point.|Se completan ambos cuadrados. Para coordenadas reales cada término es no negativo, así que la suma se anula solo cuando ambos son nulos. El lugar se reduce a un punto.`);
  const deg=T`Trovare tutti i valori reali di $k$ per cui la conica è degenere.|Find all real values of $k$ making the conic degenerate.|Hallar todos los valores reales de $k$ para los que la cónica es degenerada.`;
  guida(deg,[T`x^2+2kxy+9y^2-6x+9=0`,T`A=${A(1,'k',9,-3,0,9)}`,T`\det A=81-9k^2-81=-9k^2`,T`k=0\implies(x-3)^2+9y^2=0`],
    T`La degenerazione si riconosce annullando il determinante completo. L’unico zero è doppio. Per questo valore la somma dei quadrati mostra direttamente che il solo punto reale è $(3,0)$.|Degeneracy occurs when the full determinant vanishes. The only root is double. At this value the sum of squares shows directly that the only real point is $(3,0)$.|La degeneración se reconoce anulando el determinante completo. La única raíz es doble. Para ese valor la suma de cuadrados muestra directamente que el único punto real es $(3,0)$.`);
  gruppo('Scomporre nelle due rette reali.|Factor into two real lines.|Descomponer en las dos rectas reales.');
  cinque(1,(a,b,c)=>[C(1,2*a,a*a,-2*c,-2*a*c,c*c-b*b),T`x+${a}y=${c}\pm ${b}`]);
  gruppo(luog);
  cinque(2,(a,b,c,i)=>[C(1,0,a,-2*b,-2*a*c,b*b+a*c*c+i%2),i%2?T`\varnothing`:T`\{${v(b,c)}\}`]);
  gruppo(deg);
  cinque(2,(a,b)=>[T`x^2+2kxy+${a*a}y^2-${b}=0`,T`k=\pm ${a}`]);
  gruppo(T`Trovare i valori di $k$ per cui la conica è un’ellisse reale non degenere.|Find the values of $k$ that give a nondegenerate real ellipse.|Hallar los valores de $k$ que dan una elipse real no degenerada.`);
  cinque(3,(a,b)=>[T`(k-${a})x^2+(k+${b})y^2=${a+b}-k`,T`${a}<k<${a+b}`]);

  parte('quadriche','Matrici e classificazione delle quadriche|Matrices and classification of quadrics|Matrices y clasificación de cuádricas',['quadrica','quadriche-non-degeneri','riconoscimento-quadriche']);
  const quad='Classificare la quadrica.|Classify the quadric.|Clasificar la cuádrica.';
  guida(quad,[Q(3,3,-2,2,0,0,0,-6),T`A_0=${matr([3,1,0],[1,3,0],[0,0,-2])}`,T`\lambda_1=4,\ \lambda_2=2,\ \lambda_3=-2,\quad\det A=96`,et('iperboloide a una falda|hyperboloid of one sheet|hiperboloide de una hoja')],
    T`Il blocco misto ha autovalori $3\pm1$. Dopo la rotazione due termini quadratici sono positivi e uno è negativo, con termine noto positivo a destra. Le sezioni a quota costante sono ellissi per ogni quota.|The mixed block has eigenvalues $3\pm1$. After rotation two quadratic terms are positive and one is negative, with a positive constant on the right. Every horizontal section is an ellipse.|El bloque mixto tiene autovalores $3\pm1$. Tras la rotación dos términos cuadráticos son positivos y uno negativo, con una constante positiva a la derecha. Todas las secciones horizontales son elipses.`);
  const detq=T`Calcolare $\det A$ per la matrice completa della quadrica.|Compute $\det A$ for the full matrix of the quadric.|Calcular $\det A$ para la matriz completa de la cuádrica.`;
  guida(detq,[Q(2,-3,0,0,0,0,-6,5),T`A=${matr([2,0,0,0],[0,-3,0,0],[0,0,0,-3],[0,0,-3,5])}`,T`\det A=2(-3)\det${matr([0,-3],[-3,5])}`,T`\det A=(-6)(-9)=54`],
    T`Il termine lineare in $z$ dà due voci simmetriche uguali a $-3$. La matrice è diagonale a blocchi, quindi si moltiplicano i determinanti dei blocchi. La quadrica è non degenere.|The term linear in $z$ gives two symmetric entries equal to $-3$. The matrix is block diagonal, so multiply the block determinants. The quadric is nondegenerate.|El término lineal en $z$ da dos entradas simétricas iguales a $-3$. La matriz es diagonal por bloques, así que se multiplican sus determinantes. La cuádrica es no degenerada.`);
  const classi=['ellissoide reale|real ellipsoid|elipsoide real','iperboloide a una falda|hyperboloid of one sheet|hiperboloide de una hoja','iperboloide a due falde|hyperboloid of two sheets|hiperboloide de dos hojas','paraboloide ellittico|elliptic paraboloid|paraboloide elíptico','paraboloide iperbolico|hyperbolic paraboloid|paraboloide hiperbólico'];
  gruppo(quad);
  cinque(1,(a,b,c,i)=>[Q(a,[b,b,-b,b,-b][i],[1,-1,-1,0,0][i],0,0,0,i<3?0:2*c,i<3?-1:0),et(classi[i])]);
  gruppo(detq);
  cinque(2,(a,b,c)=>[Q(a,b,0,2,0,0,2*c,-3),T`\det A=${-(a*b-1)*c*c}`]);
  gruppo(quad);
  cinque(2,(a,b,c,i)=>[Q(a,a,0,2*b,0,0,-2*c,-1),et(classi[a>b?3:4])]);
  gruppo(T`Determinare il centro e il valore del primo membro nel centro.|Find the center and the value of the left side there.|Hallar el centro y el valor del primer miembro en él.`);
  cinque(3,(a,b,c)=>[Q(2,2,1,2,-4*a-2*b,-2*a-4*b,-2*c,1),T`C=${v(a,b,c)},\quad F(C)=${1-2*(a*a+b*b+a*b)-c*c}`]);

  parte('sezioni','Sezioni, coni e cilindri|Sections, cones and cylinders|Secciones, conos y cilindros',['forma-canonica-quadriche','coni-e-cilindri','quadriche-non-degeneri']);
  const sez=T`Trovare l’equazione della sezione nel piano indicato, usando $x,y$.|Find the equation of the section in the stated plane using $x,y$.|Hallar la ecuación de la sección en el plano indicado usando $x,y$.`;
  guida(sez,[T`4x^2+y^2-3z^2=1,\quad z=-2`,T`4x^2+y^2-12=1`,T`4x^2+y^2=13`,T`\frac{x^2}{\frac{13}{4}}+\frac{y^2}{13}=1`],
    T`Nel piano assegnato la coordinata verticale è fissa. Si inserisce il suo valore nella quadrica e si divide per $13$, positivo. La sezione è quindi un’ellisse reale.|The vertical coordinate is fixed in the given plane. Substitute its value in the quadric and divide by the positive number $13$. The section is therefore a real ellipse.|La coordenada vertical es fija en el plano dado. Se sustituye su valor en la cuádrica y se divide por $13$, que es positivo. La sección es, por tanto, una elipse real.`);
  const cono='Individuare il vertice del cono.|Locate the vertex of the cone.|Hallar el vértice del cono.';
  guida(cono,[Q(1,4,-1,0,-4,8,6,-1),T`(x-2)^2+4(y+1)^2-(z-3)^2=0`,T`z=3\implies(x-2)^2+4(y+1)^2=0`,T`V=(2,-1,3)`],
    T`Completando i quadrati scompare il termine costante nelle coordinate traslate. La sezione alla quota del centro è un punto e le altre sono ellissi. Quel punto è il vertice del cono.|Completing squares removes the constant in translated coordinates. The section at the height of the center is a point and all others are ellipses. That point is the vertex of the cone.|Al completar cuadrados desaparece la constante en las coordenadas trasladadas. La sección a la altura del centro es un punto y las demás son elipses. Ese punto es el vértice del cono.`);
  gruppo(sez);
  cinque(1,(a,b,c)=>[T`${a}x^2+${b}y^2-z^2=${b},\quad z=${c}`,T`${a}x^2+${b}y^2=${b+c*c}`]);
  gruppo('Classificare il cilindro e dare una direzione delle generatrici.|Classify the cylinder and give a direction vector of its generators.|Clasificar el cilindro y dar una dirección de sus generatrices.');
  cinque(2,(a,b,c,i)=>[Q(a,i%2?-b:b,0,0,-2*a*c,0,0,a*c*c-1),et(i%2?'iperbolico|hyperbolic|hiperbólico':'ellittico|elliptic|elíptico').map(s=>s+T`,\quad (0,0,1)`)]);
  gruppo(cono);
  cinque(2,(a,b,c)=>[Q(1,b,-1,0,-2*a,-2*b*c,2,a*a+b*c*c-1),'V='+v(a,c,1)]);
  gruppo(T`Per quali quote $z=h$ la sezione della quadrica è un’ellisse reale non degenere?|At which heights $z=h$ is the section of the quadric a nondegenerate real ellipse?|¿Para qué alturas $z=h$ es la sección de la cuádrica una elipse real no degenerada?`);
  cinque(3,(a,b,c)=>[Q(a,1,-1,0,0,0,2*c,b*b-c*c),T`h\in(-\infty,${c-b})\cup(${c+b},+\infty)`]);
}
