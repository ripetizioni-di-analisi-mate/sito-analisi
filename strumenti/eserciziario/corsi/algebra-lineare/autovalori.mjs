export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(l,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(l,...f(a,[3,5,6,2,7,4][i],i)));
  const mat=(...rows)=>T`\begin{pmatrix}${rows.map(r=>r.join('&')).join(T`\\`)}\end{pmatrix}`;
  const m=(a,b,c,d)=>mat([a,b],[c,d]);
  const v=(...args)=>'('+args.join(',')+')';
  const span=(...args)=>T`\langle ${args.join(',')}\rangle`;
  const diag=(...args)=>T`\operatorname{diag}(${args.join(',')})`;
  const set=(...args)=>T`\{${args.join(',')}\}`;
  const pot=a=>a<0?'('+a+')^n':a+'^n';
  const eig=T`Trovare $\lambda$ tale che $Av=\lambda v$.|Find $\lambda$ such that $Av=\lambda v$.|Hallar $\lambda$ tal que $Av=\lambda v$.`;
  const parametro=T`Determinare $k\in\mathbb R$ e $\lambda$ affinché $v$ sia un autovettore di $A_k$ relativo a $\lambda$.|Find $k\in\mathbb R$ and $\lambda$ such that $v$ is an eigenvector of $A_k$ for $\lambda$.|Hallar $k\in\mathbb R$ y $\lambda$ para que $v$ sea un vector propio de $A_k$ asociado a $\lambda$.`;
  parte('autovettori','Verificare un autovettore|Checking an eigenvector|Comprobar un vector propio',['autovalore-autovettore','autovalori-di-una-matrice']);
  guida(eig,[T`A=${m(5,6,-3,-4)},\qquad v=${mat([1],[-1])}`,T`Av=${mat(['5-6'],['-3+4'])}=${mat([-1],[1])}`,T`Av=-v,\quad v\ne0`,T`\lambda=-1`],
    'Confrontiamo il prodotto e il vettore iniziale componente per componente. Entrambe cambiano segno, quindi il fattore comune è meno uno.|Compare the product with the given vector component by component. Both components change sign, so the common factor is minus one.|Comparamos el producto con el vector dado componente a componente. Ambas cambian de signo, por lo que el factor común es menos uno.');
  guida(parametro,[T`A_k=${m(1,'k',2,5)},\qquad v=${mat([3],[2])}`,T`A_kv=${mat(['3+2k'],[16])}=\lambda${mat([3],[2])}`,T`2\lambda=16,\quad 3+2k=24`,T`k=\frac{21}2,\quad\lambda=8`],
    'La seconda riga determina l’autovalore senza usare il parametro. Inseriamo il valore nella prima. Il vettore non nullo soddisfa così entrambe le equazioni.|The second row determines the eigenvalue without using the parameter. Substitute it into the first. The nonzero vector then satisfies both equations.|La segunda fila determina el valor propio sin usar el parámetro. Lo sustituimos en la primera. El vector no nulo satisface así las dos ecuaciones.');
  gruppo(eig);
  sei(1,(a,b)=>[T`A=${m(a,b,b,a)},\quad v=${mat([1],[-1])}`,T`\lambda=${a-b}`]);
  sei(2,(a,b)=>[T`A=${mat([a,1,0],[b,a+b-1,1],[0,1,a])},\quad v=${mat([1],[0],[-b])}`,T`\lambda=${a}`]);
  gruppo(parametro);
  sei(2,(a,b)=>[T`A_k=${m('k',b,a,b)},\quad v=${mat([1],[a])}`,T`k=${b+1-a*b},\quad\lambda=${b+1}`]);
  sei(3,(a,b)=>[T`A_k=${m('k',a,b,'-k')},\quad v=${mat([1],[2])}`,T`k=\frac{${b-4*a}}4,\quad\lambda=\frac{${b+4*a}}4`]);

  parte('polinomio','Polinomio caratteristico e spettro reale|Characteristic polynomial and real spectrum|Polinomio característico y espectro real',['polinomio-caratteristico','autovalori-e-polinomio-caratteristico','autovalori-di-matrici-triangolari','traccia-e-determinante']);
  const poli=T`Calcolare $p_A(\lambda)=\det(A-\lambda I)$ e indicare l’insieme degli autovalori reali.|Compute $p_A(\lambda)=\det(A-\lambda I)$ and give the set of real eigenvalues.|Calcular $p_A(\lambda)=\det(A-\lambda I)$ e indicar el conjunto de valores propios reales.`;
  guida(poli,[T`A=${m(5,-2,3,0)}`,T`\operatorname{tr} A=5,\quad \det A=6`,T`p_A(\lambda)=\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)`,T`\sigma_{\mathbb R}(A)=\{2,3\}`],
    'Per una matrice di ordine due il coefficiente lineare è l’opposto della traccia e il termine noto è il determinante. Gli zeri del polinomio danno gli autovalori.|For a matrix of order two the linear coefficient is the negative trace and the constant is the determinant. The roots give the eigenvalues.|Para una matriz de orden dos el coeficiente lineal es el opuesto de la traza y el término independiente es el determinante. Las raíces dan los valores propios.');
  guida(poli,[T`A=${mat([4,-2,0],[2,4,0],[3,1,-1])}`,T`p_A(\lambda)=(-1-\lambda)\det${m('4-\\lambda',-2,2,'4-\\lambda')}`,T`p_A(\lambda)=(-1-\lambda)((4-\lambda)^2+4)`,T`(4-\lambda)^2+4>0,\quad\sigma_{\mathbb R}(A)=\{-1\}`],
    'Sviluppiamo lungo la terza colonna, che ha un solo elemento non nullo nel polinomio. Il fattore quadratico è strettamente positivo sui reali. Resta la radice del fattore lineare.|Expand along the third column, which has just one nonzero polynomial entry. The quadratic factor is strictly positive on the real line. Only the linear factor gives a real root.|Desarrollamos por la tercera columna, que tiene una sola entrada polinómica no nula. El factor cuadrático es estrictamente positivo en los reales. Solo el factor lineal aporta una raíz real.');
  const ps=(p,...s)=>T`p_A(\lambda)=${p},\quad\sigma_{\mathbb R}(A)=${s.length?set(...s):T`\varnothing`}`;
  gruppo(poli);
  sei(1,(a,b)=>[T`A=${mat([a,b,1],[0,-b,2],[0,0,a])}`,ps(T`(${a}-\lambda)^2(-${b}-\lambda)`,-b,a)]);
  sei(2,(a,b)=>[T`A=${m(0,-a*b,1,a+b)}`,ps(T`(\lambda-${a})(\lambda-${b})`,a,b)]);
  sei(2,(a,b)=>[T`A=${m(a,b,-b,a)}`,ps(T`(${a}-\lambda)^2+${b*b}`)]);
  sei(3,(a,b)=>[T`A=${mat([0,1,0],[a,0,1],[0,b,0])}`,ps(T`\lambda(${a+b}-\lambda^2)`,T`-\sqrt{${a+b}}`,0,T`\sqrt{${a+b}}`)]);

  parte('endomorfismi','Endomorfismi e scelta della base|Endomorphisms and choice of basis|Endomorfismos y elección de la base',['autovalori-di-un-endomorfismo','invarianza-per-similitudine','autospazio']);
  const spettro=T`Determinare gli autovalori reali dell’endomorfismo $f$.|Find the real eigenvalues of the endomorphism $f$.|Hallar los valores propios reales del endomorfismo $f$.`;
  const cambio=T`La matrice di $f$ nella base $B$ è $A$. Trovare $V_\lambda$ in coordinate canoniche.|The matrix of $f$ in the basis $B$ is $A$. Find $V_\lambda$ in standard coordinates.|La matriz de $f$ en la base $B$ es $A$. Hallar $V_\lambda$ en coordenadas canónicas.`;
  guida(spettro,[T`f(p)=2p+3xp',\qquad p\in\mathbb R_2[x]`,T`f(1)=2,\quad f(x)=5x,\quad f(x^2)=8x^2`,T`M^B_B(f)=${diag(2,5,8)},\quad B=(1,x,x^2)`,T`\sigma_{\mathbb R}(f)=\{2,5,8\}`],
    'Il prodotto per la variabile ripristina il grado perso derivando ogni monomio non costante. I monomi della base sono quindi autovettori e la diagonale fornisce tutti gli autovalori.|Multiplication by the variable restores the degree lost when differentiating each nonconstant monomial. The basis monomials are eigenvectors, so the diagonal gives all eigenvalues.|Multiplicar por la variable restaura el grado perdido al derivar cada monomio no constante. Los monomios de la base son vectores propios y la diagonal da todos los valores propios.');
  guida(cambio,[T`B=((3,1),(1,-1)),\quad A=${m(1,6,0,4)},\quad\lambda=4`,T`(A-4I)X=0\iff -3X_1+6X_2=0`,T`X=t(2,1)^{\mathsf T}\ \Rightarrow\ v=t(2(3,1)+(1,-1))`,T`V_4=\langle(7,1)\rangle`],
    'Il nucleo calcolato con la matrice assegnata restituisce coordinate nella base data. Per tornare alle coordinate canoniche usiamo i due coefficienti nella combinazione dei vettori di base.|The kernel of the shifted matrix gives coordinates in the given basis. Use these two coefficients to combine the basis vectors and return to standard coordinates.|El núcleo de la matriz desplazada da coordenadas en la base dada. Usamos los dos coeficientes para combinar los vectores de la base y volver a las coordenadas canónicas.');
  gruppo(spettro);
  sei(1,(a,b)=>[T`f(x,y)=(${a}x+y,-${b}y)`,set(-b,a)]);
  sei(2,(a,b)=>[T`f(p)(x)=${a}p(-x)+${b}p(x),\quad p\in\mathbb R_3[x]`,set(b-a,b+a)]);
  gruppo(cambio);
  sei(2,(a,b)=>[T`B=((1,${a}),(0,1)),\quad A=${m(0,b,0,b)},\quad\lambda=${b}`,span(v(1,a+1))]);
  gruppo(spettro);
  sei(3,(a,b)=>[T`f(X)=${a}X+${b}X^{\mathsf T},\quad X\in M_2(\mathbb R)`,set(a+b,a-b)]);

  parte('autospazi','Equazioni e basi degli autospazi|Equations and bases of eigenspaces|Ecuaciones y bases de espacios propios',['autospazio','calcolo-degli-autospazi']);
  const spazio=T`Determinare l’autospazio $V_\lambda$ per l’autovalore indicato.|Find the eigenspace $V_\lambda$ for the given eigenvalue.|Determinar el espacio propio $V_\lambda$ del valor propio indicado.`;
  guida(spazio,[T`A=${m(7,-6,2,0)},\qquad\lambda=3`,T`A-3I=${m(4,-6,2,-3)}`,T`2x-3y=0\iff(x,y)=t(3,2)`,T`V_3=\langle(3,2)\rangle`],
    'Le due righe della matrice ottenuta sottraendo l’autovalore dalla diagonale sono proporzionali. Rimane una sola equazione. Scegliamo un generatore con coordinate intere.|Subtract the eigenvalue from the diagonal. The rows are proportional, so one equation remains. Choose a generator with integer coordinates.|Restamos el valor propio de la diagonal. Las filas son proporcionales, por lo que queda una ecuación. Elegimos un generador con coordenadas enteras.');
  guida(spazio,[T`A=${mat([2,4,-3],[0,2,0],[0,0,2])},\qquad\lambda=2`,T`(A-2I)v=0\iff 4y=3z`,T`x=s,\quad y=3t,\quad z=4t`,T`V_2=\langle(1,0,0),(0,3,4)\rangle`],
    'La prima componente è libera e le ultime due sono in rapporto fisso. I coefficienti dei due parametri danno vettori indipendenti, dunque una base del piano.|The first component is free and the last two are in a fixed ratio. The coefficients of the two parameters give independent vectors and hence a basis of the plane.|La primera componente es libre y las dos últimas guardan una proporción fija. Los coeficientes de los dos parámetros dan vectores independientes y forman una base del plano.');
  gruppo(spazio);
  sei(1,(a,b)=>[T`A=${m(a+1,b,0,a)},\quad\lambda=${a}`,span(v(-b,1))]);
  sei(2,(a,b)=>[T`A=${m(a,a*b,1,b)},\quad\lambda=0`,span(v(-b,1))]);
  sei(2,(a,b)=>[T`A=${mat([a+1,-b,1],[0,a,0],[0,0,a])},\quad\lambda=${a}`,span(v(b,1,0),v(-1,0,1))]);
  sei(3,(a,b)=>[T`A=${mat([a+1,-b,0],[0,a+1,2],[0,0,a])},\quad\lambda=${a}`,span(v(-2*b,-2,1))]);

  parte('molteplicita','Molteplicità e autovettori indipendenti|Multiplicities and independent eigenvectors|Multiplicidades y vectores propios independientes',['molteplicita','relazione-tra-molteplicita','autovettori-indipendenti','unione-di-basi-di-autospazi','criterio-di-diagonalizzabilita']);
  const mult=T`Calcolare $(m_a,m_g)$ per l’autovalore indicato.|Compute $(m_a,m_g)$ for the indicated eigenvalue.|Calcular $(m_a,m_g)$ para el valor propio indicado.`;
  const max=T`Trovare il numero massimo di autovettori reali linearmente indipendenti.|Find the maximum number of linearly independent real eigenvectors.|Hallar el número máximo de vectores propios reales linealmente independientes.`;
  guida(mult,[T`A=${mat([-2,1,1],[0,-2,3],[0,0,-2])},\quad\lambda=-2`,T`p_A(t)=(-2-t)^3`,T`A+2I=${mat([0,1,1],[0,0,3],[0,0,0])},\quad\operatorname{rk}(A+2I)=2`,T`(m_a,m_g)=(3,3-2)=(3,1)`],
    'La diagonale dà una radice tripla. Le prime due righe della matrice traslata sono indipendenti, perciò l’autospazio ha una sola dimensione.|The diagonal gives a triple root. The first two rows of the shifted matrix are independent, so the eigenspace has dimension one.|La diagonal da una raíz triple. Las dos primeras filas de la matriz desplazada son independientes, por lo que el espacio propio tiene dimensión uno.');
  guida(max,[T`A=${mat([1,4,0],[0,1,0],[0,0,6])}`,T`p_A(t)=(1-t)^2(6-t)`,T`V_1=\langle e_1\rangle,\qquad V_6=\langle e_3\rangle`,T`\dim V_1+\dim V_6=1+1=2`],
    'Per il primo autovalore devono annullarsi le ultime due componenti. Per il secondo si annullano le prime due. Gli autospazi sono in somma diretta e ciascuno fornisce un solo vettore indipendente.|The first eigenvalue forces the last two components to vanish. The second forces the first two to vanish. The eigenspaces form a direct sum and each contributes one independent vector.|El primer valor propio obliga a anular las dos últimas componentes. El segundo obliga a anular las dos primeras. Los espacios propios están en suma directa y cada uno aporta un vector independiente.');
  gruppo(mult);
  sei(1,(a,b,i)=>[T`A=${diag(a,b,a,i%2?b:a)},\quad\lambda=${a}`,i%2?'(2,2)':'(3,3)']);
  sei(2,(a,b,i)=>[T`A=${mat([a,1,b],[0,a,i%2?b:0],[0,0,a])},\quad\lambda=${a}`,i%2?'(3,1)':'(3,2)']);
  gruppo(max);
  sei(2,(a,b,i)=>[T`A=${mat([a,i%2?0:1,2],[0,a,1],[0,0,-b])}`,i%2?3:2]);
  sei(3,(a,b,i)=>[T`A=${mat([a,-b,0,0],[b,a,0,0],[0,0,b,i%2?a:0],[0,0,0,b])}`,i%2?1:2]);

  parte('diagonalizzazione','Basi di autovettori e diagonalizzazione|Eigenbases and diagonalization|Bases de vectores propios y diagonalización',['matrice-diagonalizzabile','base-di-autovettori','autovalori-distinti','procedura-di-diagonalizzazione']);
  const diagonalizza=T`Trovare $P$ invertibile e $D$ diagonale con $P^{-1}AP=D$.|Find an invertible $P$ and a diagonal $D$ with $P^{-1}AP=D$.|Hallar $P$ invertible y $D$ diagonal con $P^{-1}AP=D$.`;
  const d=T`Calcolare la matrice diagonale $D=P^{-1}AP$.|Compute the diagonal matrix $D=P^{-1}AP$.|Calcular la matriz diagonal $D=P^{-1}AP$.`;
  guida(diagonalizza,[T`A=${m(6,-4,1,1)}`,T`p_A(t)=t^2-7t+10=(t-2)(t-5)`,T`V_2:\ x=y,\quad V_5:\ x=4y`,T`P=${m(1,4,1,1)},\quad\det P=-3`,T`D=${diag(2,5)}`],
    'Il polinomio ha due radici reali distinte. Prendiamo un vettore non nullo da ciascuna retta e disponiamoli in colonna. La diagonale segue lo stesso ordine delle colonne.|The polynomial has two distinct real roots. Take one nonzero vector from each line and place them in columns. Match the order of the diagonal entries to the columns.|El polinomio tiene dos raíces reales distintas. Tomamos un vector no nulo de cada recta y los colocamos en columnas. La diagonal sigue el mismo orden que las columnas.');
  guida(diagonalizza,[T`A=${mat([4,0,6],[0,4,-3],[0,0,1])}`,T`p_A(t)=(4-t)^2(1-t),\quad V_4=\langle e_1,e_2\rangle`,T`V_1:\ 3x+6z=0,\ 3y-3z=0\iff(x,y,z)=t(-2,1,1)`,T`P=${mat([1,0,-2],[0,1,1],[0,0,1])},\quad D=${diag(4,4,1)}`],
    'Per l’autovalore doppio basta annullare la terza componente, quindi il suo autospazio ha dimensione due. Completiamo la base con un generatore dell’altro autospazio.|For the double eigenvalue only the third component must vanish, so its eigenspace has dimension two. Complete the basis with a generator of the other eigenspace.|Para el valor propio doble solo hay que anular la tercera componente, así que su espacio propio tiene dimensión dos. Completamos la base con un generador del otro espacio propio.');
  const pd=(P,...s)=>T`P=${P},\qquad D=${diag(...s)}`;
  gruppo(d);
  sei(1,(a,b)=>[T`A=${m(a,-b,-b,a)},\quad P=${m(1,1,-1,1)}`,diag(a+b,a-b)]);
  gruppo(diagonalizza);
  sei(2,(a,b)=>[T`A=${m(a,2*(b-a),0,b)}`,pd(m(1,2,0,1),a,b)]);
  sei(2,(a,b)=>[T`A=${m(0,a*b,1,a-b)}`,pd(m(b,-a,1,1),a,-b)]);
  sei(3,(a,b)=>[T`A=${mat([a,0,b*(1-a)],[0,a,a-1],[0,0,1])}`,pd(mat([1,0,b],[0,1,-1],[0,0,1]),a,a,1)]);

  parte('potenze','Potenze e azione sui vettori|Powers and their action on vectors|Potencias y acción sobre vectores',['base-di-autovettori','potenze-di-matrici-diagonalizzabili']);
  const potenza=T`Calcolare $A^n$ per ogni intero $n\ge1$.|Compute $A^n$ for each integer $n\ge1$.|Calcular $A^n$ para todo entero $n\ge1$.`;
  const suV=T`Calcolare $A^nv$ per ogni intero $n\ge1$.|Compute $A^nv$ for each integer $n\ge1$.|Calcular $A^nv$ para todo entero $n\ge1$.`;
  guida(suV,[T`A=${m(4,3,3,4)},\quad v=${mat([5],[1])}`,T`u=(1,1)^{\mathsf T},\quad w=(1,-1)^{\mathsf T},\quad v=3u+2w`,T`Au=7u,\qquad Aw=w`,T`A^nv=3\cdot7^nu+2w=${mat(['3\\cdot7^n+2'],['3\\cdot7^n-2'])}`],
    'Le due colonne scelte sono indipendenti perché il loro determinante vale meno due. Nella loro base ogni applicazione moltiplica la prima coordinata per sette e lascia invariata la seconda.|The chosen columns are independent because their determinant is minus two. In their basis each application multiplies the first coordinate by seven and keeps the second unchanged.|Las columnas elegidas son independientes porque su determinante es menos dos. En esa base cada aplicación multiplica la primera coordenada por siete y mantiene la segunda.');
  guida(potenza,[T`A=${m(2,9,0,5)}`,T`V_2=\langle(1,0)\rangle,\quad V_5=\langle(3,1)\rangle`,T`A^n=${m(1,3,0,1)}${diag('2^n','5^n')}${m(1,-3,0,1)}`,T`A^n=${m('2^n','3(5^n-2^n)',0,'5^n')}`],
    'Gli autovettori associati agli elementi diagonali formano una base. Le matrici di cambiamento di base intermedie si cancellano nel prodotto, quindi eleviamo a potenza i soli autovalori e moltiplichiamo.|The eigenvectors for the diagonal entries form a basis. Intermediate changes of basis cancel in the product, so raise only the eigenvalues to the given power and multiply.|Los vectores propios asociados a las entradas diagonales forman una base. Los cambios de base intermedios se cancelan en el producto. Elevamos solo los valores propios a la potencia dada y multiplicamos.');
  gruppo(suV);
  sei(1,(a,b)=>[T`A=${m(a-b,1,0,a)},\quad v=${mat([1],[b])}`,T`${a}^n${mat([1],[b])}`]);
  sei(2,(a,b)=>[T`A=${m(a,0,a+b,-b)},\quad v=${mat([1],[3])}`,mat([pot(a)],[T`${pot(a)}+2${pot(-b)}`])]);
  gruppo(potenza);
  sei(2,(a,b)=>[T`A=${m(-a,b*(a+1),0,1)}`,m(pot(-a),T`${b}(1-${pot(-a)})`,0,1)]);
  sei(3,(a,b)=>[T`A=${m(a+b,a-b,a-b,a+b)}`,T`\frac12${m(T`${pot(2*a)}+${pot(2*b)}`,T`${pot(2*a)}-${pot(2*b)}`,T`${pot(2*a)}-${pot(2*b)}`,T`${pot(2*a)}+${pot(2*b)}`)}`]);

  parte('parametro','Diagonalizzabilità con parametro|Diagonalizability with a parameter|Diagonalización con parámetro',['matrici-con-parametro','relazione-tra-molteplicita','criterio-di-diagonalizzabilita']);
  const perK=T`Per quali $k\in\mathbb R$ la matrice è diagonalizzabile sui reali?|For which $k\in\mathbb R$ is the matrix diagonalizable over the reals?|¿Para qué $k\in\mathbb R$ es diagonalizable la matriz sobre los reales?`;
  guida(perK,[T`A_k=${m(4,2,'k-3',4)}`,T`p_{A_k}(t)=(4-t)^2-2(k-3)`,T`k>3:\quad t=4\pm\sqrt{2(k-3)}`,T`k=3:\quad V_4=\langle(1,0)\rangle`,T`k\in(3,+\infty)`],
    'Sopra la soglia troviamo due radici reali distinte. Alla soglia la radice doppia ha autospazio di dimensione uno. Sotto la soglia il quadrato dovrebbe essere negativo, quindi mancano autovalori reali.|Above the threshold there are two distinct real roots. At the threshold the double root has a one-dimensional eigenspace. Below it a square would have to be negative, so there are no real eigenvalues.|Por encima del umbral hay dos raíces reales distintas. En el umbral la raíz doble tiene espacio propio de dimensión uno. Por debajo, un cuadrado debería ser negativo y no hay valores propios reales.');
  guida(perK,[T`A_k=${mat([1,0,4],[0,-2,0],[0,0,'k'])}`,T`p_{A_k}(t)=(1-t)(-2-t)(k-t)`,T`k=1:\quad V_1=\langle e_1\rangle`,T`k=-2:\quad V_{-2}=\langle e_2,(-4,0,3)\rangle`,T`k\in\mathbb R\setminus\{1\}`],
    'Fuori dai due valori critici gli autovalori sono reali e distinti. Nel primo caso la radice doppia ha una sola direzione propria. Nel secondo ne ha due indipendenti e il terzo autovettore completa la base.|Away from the two critical values the eigenvalues are real and distinct. In the first case the double root gives just one eigendirection. In the second it gives two independent directions and the third eigenvector completes the basis.|Fuera de los dos valores críticos los valores propios son reales y distintos. En el primer caso la raíz doble da una sola dirección propia. En el segundo da dos independientes y el tercer vector propio completa la base.');
  gruppo(perK);
  sei(1,(a,b)=>[T`A_k=${m(a,b,0,'k')}`,T`k\ne ${a}`]);
  sei(2,(a,b)=>[T`A_k=${m(a,'k+'+b,0,a)}`,T`k=-${b}`]);
  sei(2,(a,b)=>[T`A_k=${m(-a,'k-'+b,-a,-a)}`,T`k<${b}`]);
  sei(3,(a,b)=>[T`A_k=${mat([a,0,'k-'+a],[0,-b,a],[0,0,'k'])}`,T`k\ne -${b}`]);
}
