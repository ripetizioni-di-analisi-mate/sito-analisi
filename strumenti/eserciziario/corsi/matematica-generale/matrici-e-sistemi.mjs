export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const M=(...rows)=>T`\begin{pmatrix}${rows.map(r=>r.join('&')).join(T`\\`)}\end{pmatrix}`;
  const m=(a,b,c,d)=>M([a,b],[c,d]),v=(...x)=>M(...x.map(t=>[t]));
  const due=(r,s)=>T`\begin{gathered}${r}\\${s}\end{gathered}`;
  const sei=(l,testo,f)=>{
    gruppo(testo);
    [5,3,7,2,6,4].forEach((b,j)=>es(l,...f(j+2,b,j).map(String)));
  };
  const radice=n=>{
    let c=1;
    for(let i=2;i*i<=n;i++)while(n%(i*i)===0){c*=i;n/=i*i}
    return n===1?String(c):(c===1?'':String(c))+T`\sqrt{${n}}`;
  };
  const det='Calcolare il determinante.|Find the determinant.|Calcular el determinante.';
  parte('operazioni','Prodotti, trasposte e simmetria|Products, transposes and symmetry|Productos, traspuestas y simetría',['somma-e-prodotto-per-scalare','prodotto-righe-per-colonne','trasposta','matrice-simmetrica']);
  sei(1,'Eseguire la combinazione lineare.|Evaluate the linear combination.|Calcular la combinación lineal.',
    (a,b)=>[T`2${m(a,-1,b,3)}-${m(b,4,-2,a)}`,m(2*a-b,-6,2*b+2,6-a)]);
  guida('Calcolare il prodotto fra matrice e colonna.|Compute the matrix and column product.|Calcular el producto entre matriz y columna.',
    [T`${M([4,1,-2],[3,0,5])}${v(2,-3,1)}`,T`${v('4\\cdot2+1\\cdot(-3)-2\\cdot1','3\\cdot2+0\\cdot(-3)+5\\cdot1')}`,v('8-3-2','6+5'),v(3,11)],
    'Il numero delle colonne della prima matrice coincide con il numero delle componenti del vettore. Il prodotto scalare di ogni riga con il vettore dà una componente del risultato. Con due righe si ottengono due componenti.|The number of matrix columns matches the length of the vector. The dot product of each row with the vector gives one output entry. Two rows give two entries.|El número de columnas de la matriz coincide con el de componentes del vector. El producto escalar de cada fila por el vector da una componente del resultado. Dos filas dan dos componentes.');
  sei(2,'Calcolare il prodotto.|Compute the product.|Calcular el producto.',
    (a,b)=>[T`${M([a,1,-2],[2,-1,b])}${v(3,b,-1)}`,v(3*a+b+2,6-2*b)]);
  sei(2,T`Calcolare $A^TA$.|Compute $A^TA$.|Calcular $A^TA$.`,
    (a,b)=>[T`A=${M([a,1],[0,2],[-1,b])}`,m(a*a+1,a-b,a-b,5+b*b)]);
  guida(T`Determinare $x$ affinché $AB$ sia simmetrica.|Find $x$ so that $AB$ is symmetric.|Determinar $x$ para que $AB$ sea simétrica.`,
    [T`A=${m(3,1,1,2)},\quad B=${m(4,'x',2,5)}`,T`AB=${m(14,'3x+5',8,'x+10')}`,T`3x+5=8,\qquad 3x=3`,T`x=1,\quad AB=${m(14,8,8,11)}`],
    'La simmetria equivale all’uguaglianza dei due elementi fuori diagonale. Si confrontano la prima riga per la seconda colonna e la seconda riga per la prima colonna. La sostituzione finale dà otto in entrambe le posizioni.|Symmetry requires the two off-diagonal entries to coincide. Compare the first row times the second column with the second row times the first column. Substitution gives eight in both positions.|La simetría exige la igualdad de las dos entradas fuera de la diagonal. Se comparan la primera fila por la segunda columna y la segunda fila por la primera columna. La sustitución final da ocho en ambas posiciones.');
  sei(3,T`Trovare $x$ affinché il prodotto $AB$ sia simmetrico.|Find $x$ so that the product $AB$ is symmetric.|Hallar $x$ para que el producto $AB$ sea simétrico.`,
    (a,b)=>[T`A=${m(a,1,2,b)},\quad B=${m(b,'x',a,2*b)}`,'x='+b]);

  parte('determinanti','Determinanti e operazioni sulle righe|Determinants and row operations|Determinantes y operaciones con filas',['determinante-2x2','complemento-algebrico','regola-di-sarrus','sviluppo-di-laplace','proprieta-del-determinante','teorema-di-binet']);
  sei(1,det,(a,b)=>[m(a,b,-2,3),3*a+2*b]);
  guida('Sviluppare il determinante lungo la riga con più zeri.|Expand the determinant along the row with the most zeros.|Desarrollar el determinante por la fila con más ceros.',
    [T`A=${M([3,-1,2],[0,0,5],[2,4,0])}`,T`\det A=(-1)^{2+3}\,5\begin{vmatrix}3&-1\\2&4\end{vmatrix}`,T`\det A=-5(12+2)`,T`\det A=-70`],
    'La seconda riga contiene un solo termine diverso da zero. Si cancellano la seconda riga e la terza colonna per ricavare il minore. La somma degli indici è dispari e cambia il segno del prodotto.|The second row has only one nonzero entry. Delete row two and column three to form the minor. The index sum is odd, so the product changes sign.|La segunda fila contiene una sola entrada no nula. Se eliminan la segunda fila y la tercera columna para obtener el menor. La suma de los índices es impar y cambia el signo del producto.');
  sei(2,det,(a,b)=>[M([2,a,1],[0,0,-b],[a,1,3]),b*(2-a*a)]);
  sei(2,T`Per quali valori reali di $x$ si annulla il determinante?|For which real values of $x$ does the determinant vanish?|¿Para qué valores reales de $x$ se anula el determinante?`,
    (a,b,j)=>{
      const c=[5,3,7,3,6,6][j];
      return [M(['x',c,1],[a,'x',0],[0,0,2]),T`x=\pm${radice(a*c)}`];
    });
  guida(T`Si ottiene $B$ da $A$ scambiando due righe e moltiplicando la nuova prima riga per tre. Trovare $\det(A^TB)$.|Form $B$ from $A$ by swapping two rows and multiplying the new first row by three. Find $\det(A^TB)$.|Se obtiene $B$ de $A$ al intercambiar dos filas y multiplicar la nueva primera fila por tres. Hallar $\det(A^TB)$.`,
    [T`\det A=-4`,T`\det B=-3\det A=12`,T`\det(A^TB)=\det A\det B`,T`\det(A^TB)=(-4)\cdot12=-48`],
    'Lo scambio inverte il segno e il fattore tre si applica una sola volta. La trasposizione conserva il determinante. Il teorema di Binet permette di moltiplicare i determinanti senza ricostruire le matrici.|The swap changes the sign and the factor three applies once. Transposition preserves the determinant. The product rule for determinants avoids reconstructing the matrices.|El intercambio cambia el signo y el factor tres se aplica una sola vez. La trasposición conserva el determinante. El teorema de Binet permite multiplicar los determinantes sin reconstruir las matrices.');
  sei(3,T`Si ottiene $B$ da $A$ scambiando le prime due righe, moltiplicando la nuova seconda riga per $k$ e sommando alla prima il doppio della seconda. Calcolare $\det(B^TA)$.|Form $B$ from $A$ by swapping the first two rows, multiplying the new second row by $k$, then adding twice that row to the first. Compute $\det(B^TA)$.|Se obtiene $B$ de $A$ al intercambiar las dos primeras filas, multiplicar la nueva segunda por $k$ y sumar a la primera el doble de la segunda. Calcular $\det(B^TA)$.`,
    (a,b)=>[T`\det A=${-a},\qquad k=${b}`,-b*a*a]);

  parte('inversa','Matrice inversa ed equazioni matriciali|Inverse matrices and matrix equations|Matriz inversa y ecuaciones matriciales',['matrice-inversa','esistenza-inversa','proprieta-dell-inversa']);
  sei(1,T`Calcolare $A^{-1}$.|Compute $A^{-1}$.|Calcular $A^{-1}$.`,
    (a,b)=>[T`A=${m(1,a,b,a*b+1)}`,m(a*b+1,-a,-b,1)]);
  guida(T`Calcolare $A^{-1}$ e controllare il prodotto.|Compute $A^{-1}$ and check the product.|Calcular $A^{-1}$ y comprobar el producto.`,
    [T`A=${m(4,3,2,2)}`,T`\det A=4\cdot2-3\cdot2=2`,T`A^{-1}=\frac12${m(2,-3,-2,4)}`,T`AA^{-1}=\frac12${m(2,0,0,2)}=I`],
    'Il determinante diverso da zero garantisce l’esistenza dell’inversa. Si scambiano gli elementi diagonali, si cambia segno agli altri due e si divide per il determinante. Il prodotto con la matrice di partenza restituisce l’identità.|The nonzero determinant guarantees an inverse. Exchange diagonal entries, negate the other two and divide by the determinant. Multiplication by the original matrix gives the identity.|El determinante no nulo garantiza la existencia de la inversa. Se intercambian las entradas diagonales, se cambia el signo de las otras dos y se divide por el determinante. El producto con la matriz inicial da la identidad.');
  sei(2,T`Calcolare l’inversa della matrice triangolare $A$.|Find the inverse of the triangular matrix $A$.|Calcular la inversa de la matriz triangular $A$.`,
    (a,b)=>[T`A=${M([1,a,2],[0,1,b],[0,0,1])}`,M([1,-a,a*b-2],[0,1,-b],[0,0,1])]);
  sei(2,T`Risolvere $AX=B$ rispetto alla matrice $X$.|Solve $AX=B$ for the matrix $X$.|Resolver $AX=B$ para la matriz $X$.`,
    (a,b)=>[T`A=${m(1,a,0,1)},\quad B=${m(2,b,1,-1)}`,T`X=${m(2-a,b+a,1,-1)}`]);
  guida(T`Risolvere $XA=B$.|Solve $XA=B$.|Resolver $XA=B$.`,
    [T`A=${m(1,2,0,1)},\quad B=${m(3,1,2,4)}`,T`X=BA^{-1}=${m(3,1,2,4)}${m(1,-2,0,1)}`,T`X=${m(3,'-6+1',2,'-4+4')}`,T`X=${m(3,-5,2,0)}`],
    'La matrice da eliminare è a destra dell’incognita, quindi si moltiplicano entrambi i membri a destra per l’inversa. Per il controllo si moltiplica la matrice trovata per quella dei coefficienti nello stesso ordine della traccia.|The known factor is on the right, so multiply both sides on the right by its inverse. Check by multiplying the solution by the coefficient matrix in the original order.|La matriz que se elimina está a la derecha de la incógnita, por lo que se multiplica a la derecha por su inversa. Se comprueba multiplicando la solución por la matriz de coeficientes en el orden inicial.');
  sei(3,T`Risolvere $XA=B$.|Solve $XA=B$.|Resolver $XA=B$.`,
    (a,b)=>[T`A=${m(1,b,1,b+1)},\quad B=${m(a,1,2,b)}`,T`X=${m(a*(b+1)-1,1-a*b,b+2,-b)}`]);

  parte('rango','Minori, pivot e rango al variare di un parametro|Minors, pivots and rank with a parameter|Menores, pivotes y rango con un parámetro',['rango','teorema-degli-orlati','matrice-a-scala','riduzione-a-scala']);
  const rango=T`Calcolare il rango di $A$.|Find the rank of $A$.|Calcular el rango de $A$.`;
  sei(1,rango,(a,b,j)=>[T`A=${M([1,a,b],[2,2*a,2*b+j%2])}`,T`\operatorname{rk} A=${1+j%2}`]);
  guida('Stabilire il rango usando un minore e una dipendenza fra righe.|Determine the rank using a minor and a dependence relation between rows.|Determinar el rango mediante un menor y una dependencia entre filas.',
    [T`A=${M([2,0,1],[1,3,-2],[5,3,0])}`,T`\begin{vmatrix}2&0\\1&3\end{vmatrix}=6,\quad\operatorname{rk} A\ge 2`,T`R_3=2R_1+R_2,\quad\operatorname{rk} A\le 2`,T`\operatorname{rk} A=2`],
    'Il minore non nullo dà un limite inferiore. La terza riga è il doppio della prima più la seconda, quindi ci sono al massimo due righe indipendenti. I limiti coincidono e determinano il rango.|A nonzero minor supplies a lower bound. Row three equals twice the first row plus the second, so at most two rows are independent. Matching bounds determine the rank.|El menor no nulo da una cota inferior. La tercera fila es el doble de la primera más la segunda, por lo que hay como máximo dos filas independientes. Las cotas coinciden y determinan el rango.');
  sei(2,rango,(a,b,j)=>[T`A=${M([1,0,a,1],[0,1,2,b],[2,1,2*a+2,2+b+(j%3===0?1:0)])}`,T`\operatorname{rk} A=${j%3===0?3:2}`]);
  sei(2,T`Calcolare $t$ in modo che le righe siano dipendenti.|Find $t$ so that the rows are linearly dependent.|Calcular $t$ para que las filas sean dependientes.`,
    (a,b)=>[M([1,b,0],[2,2*b,1],[a,'t',4]),T`t=${a*b}`]);
  guida(T`Discutere il rango di $A$ al variare di $t$.|Classify the rank of $A$ as $t$ varies.|Discutir el rango de $A$ según $t$.`,
    [T`A=${M([1,2,1],[0,1,4],[2,5,'t'])}`,T`R_3\gets R_3-2R_1,\qquad R_3=(0,1,t-2)`,T`R_3\gets R_3-R_2,\qquad R_3=(0,0,t-6)`,T`\operatorname{rk} A=\begin{cases}3&t\ne6\\2&t=6\end{cases}`],
    'Le prime due righe danno sempre due pivot. Il terzo scompare quando il parametro vale sei. In quel caso rimane il minore di ordine due formato dalle prime due righe e colonne, con determinante uno.|The first two rows always supply two pivots. The third disappears at parameter value six. In that case the minor from the first two rows and columns still equals one.|Las dos primeras filas siempre dan dos pivotes. El tercero desaparece cuando el parámetro vale seis. En ese caso el menor de las dos primeras filas y columnas sigue valiendo uno.');
  sei(3,T`Trovare il rango di $A$ per ogni $t$ reale.|Determine the rank of $A$ for every real $t$.|Hallar el rango de $A$ para cada $t$ real.`,
    (a,b)=>[T`A=${M([1,a,3],[0,1,b],[1,a+2,'t'])}`,T`\operatorname{rk} A=\begin{cases}3&t\ne ${3+2*b}\\2&t=${3+2*b}\end{cases}`]);

  parte('sistemi','Cramer, eliminazione e soluzioni con parametri liberi|Cramer’s rule, elimination and free parameters|Cramer, eliminación y parámetros libres',['sistema-lineare','regola-di-cramer','metodo-di-gauss','rouche-capelli','sistemi-omogenei']);
  const sys=T`Risolvere il sistema in forma matriciale. L’ordine delle incognite è quello delle colonne.|Solve the matrix system. Unknowns follow the order of the columns.|Resolver el sistema matricial. Las incógnitas siguen el orden de las columnas.`;
  const eq=(A,B,z='x')=>T`${A}\,${z}=${v(...B)}`;
  sei(1,sys,(a,b)=>[eq(m(1,2,0,3),[a+2*b,3*b]),'x='+v(a,b)]);
  guida('Risolvere con la regola di Cramer.|Solve using Cramer’s rule.|Resolver por la regla de Cramer.',
    [T`${m(3,2,1,-1)}${v('x','y')}=${v(8,1)}`,T`D=-3-2=-5,\quad D_x=-8-2=-10`,T`D_y=3-8=-5,\qquad x=\frac{D_x}D,\quad y=\frac{D_y}D`,T`(x,y)=(2,1)`],
    'Il determinante dei coefficienti è diverso da zero. Si sostituisce a turno ciascuna colonna con i termini noti e si dividono i due determinanti per quello iniziale. La coppia trovata soddisfa entrambe le equazioni.|The coefficient determinant is nonzero. Replace each column in turn by the right-hand side and divide each resulting determinant by the original one. The pair satisfies both equations.|El determinante de los coeficientes es no nulo. Se sustituye por turno cada columna por los términos independientes y se divide cada determinante por el inicial. El par satisface ambas ecuaciones.');
  sei(2,sys,(a,b)=>[eq(m(2,a,1,-1),[2*b-a,b+1]),'x='+v(b,-1)]);
  sei(2,sys,(a,b)=>[eq(M([1,2,1],[2,5,3],[1,3,3]),[a+2*b-2,2*a+5*b-6,a+3*b-6]),'x='+v(a,b,-2)]);
  guida('Trovare tutte le soluzioni reali.|Find all real solutions.|Hallar todas las soluciones reales.',
    [T`\begin{cases}x+2y-z=4\\2x+5y+z=11\end{cases}`,T`R_2\gets R_2-2R_1,\quad y+3z=3`,T`z=t,\quad y=3-3t,\quad x=4-2(3-3t)+t`,T`(x,y,z)=(-2+7t,3-3t,t),\quad t\in\mathbb R`],
    'Le due righe indipendenti determinano due incognite e lasciano libero il terzo valore. La seconda equazione ridotta dà la seconda incognita. Si sostituisce nella prima e si controlla che i termini con il parametro si cancellino in entrambe.|Two independent rows determine two unknowns and leave the third free. The reduced second equation gives the second unknown. Substitute into the first and check that all parameter terms cancel in both equations.|Las dos filas independientes determinan dos incógnitas y dejan libre la tercera. La segunda ecuación reducida da la segunda incógnita. Se sustituye en la primera y se comprueba que los términos del parámetro se cancelan en ambas.');
  sei(3,T`Descrivere il nucleo di $A$ usando un parametro reale.|Describe the kernel of $A$ using a real parameter.|Describir el núcleo de $A$ mediante un parámetro real.`,
    (a,b)=>[T`A=${M([1,1,a],[2,3,2*a+b])}`,T`x=t${v(b-a,-b,1)},\quad t\in\mathbb R`]);

  parte('parametri','Compatibilità e discussione di sistemi parametrici|Consistency and classification of parametric systems|Compatibilidad y discusión de sistemas paramétricos',['discussione-con-parametro','rouche-capelli','metodo-di-gauss']);
  sei(1,T`Per quale valore di $k$ il sistema ha infinite soluzioni?|For which value of $k$ does the system have infinitely many solutions?|¿Para qué valor de $k$ tiene el sistema infinitas soluciones?`,
    (a,b)=>[eq(m(1,b,a,a*b),[b+1,'k']),'k='+a*(b+1)]);
  guida(T`Trovare $k$ affinché il sistema sia compatibile.|Find $k$ so that the system is consistent.|Hallar $k$ para que el sistema sea compatible.`,
    [eq(M([1,2],[3,1],[5,5]),[4,7,'k']),T`R_3=2R_1+R_2,\qquad k=2\cdot4+7=15`,T`x+2y=4,\qquad 3x+y=7`,T`x=2,\quad y=1,\quad 5x+5y=15`],
    'La terza riga dei coefficienti è combinazione delle prime due. Per conservare il rango nella matrice completa anche il termine noto deve seguire la stessa combinazione. La soluzione delle prime due righe verifica la terza.|The third coefficient row is a combination of the first two. To preserve rank in the augmented matrix, the right-hand side must satisfy the same relation. The solution of the first two rows verifies the third.|La tercera fila de coeficientes es combinación de las dos primeras. Para conservar el rango en la matriz ampliada el término independiente debe seguir la misma combinación. La solución de las dos primeras filas verifica la tercera.');
  sei(2,T`Per quale $k$ esiste una soluzione?|For which $k$ does a solution exist?|¿Para qué $k$ existe una solución?`,
    (a,b)=>[eq(M([1,1],[1,2],[a+b,a+2*b]),[a,b,'k']),'k='+(a*a+b*b)]);
  sei(2,T`Trovare il solo valore di $k$ che rende impossibile il sistema.|Find the only value of $k$ for which the system has no solution.|Hallar el único valor de $k$ que hace incompatible el sistema.`,
    (a,b)=>[eq(m(1,a,b,'k'),[2,2*b+1]),'k='+a*b]);
  guida(T`Risolvere per ogni $k$ reale.|Solve for every real $k$.|Resolver para todo $k$ real.`,
    [T`\begin{cases}x+3y=5\\2x+ky=10\end{cases}`,T`R_2\gets R_2-2R_1,\quad (k-6)y=0`,T`k\ne6\ \Longrightarrow\ y=0,\quad x=5`,T`k=6\ \Longrightarrow\ (x,y)=(5-3t,t),\quad t\in\mathbb R`],
    'Prima di dividere si separa il caso in cui il coefficiente si annulla. In quel caso la seconda riga si riduce a un’identità e si assegna alla seconda incognita un valore libero. Altrimenti la seconda incognita deve annullarsi.|Before dividing, separate the case where the coefficient vanishes. The second row then becomes an identity and the second unknown is free. Otherwise the second unknown must be zero.|Antes de dividir se separa el caso en que se anula el coeficiente. La segunda fila queda entonces como una identidad y se deja libre la segunda incógnita. En otro caso la segunda incógnita debe ser cero.');
  sei(3,T`Trovare tutte le soluzioni al variare del parametro $k$ reale.|Find all solutions as the real parameter $k$ varies.|Hallar todas las soluciones según el parámetro real $k$.`,
    (a,b)=>[T`\begin{cases}x+${a}y=${b}\\3x+ky=${3*b}\end{cases}`,T`(x,y)=\begin{cases}(${b},0)&k\ne ${3*a}\\(${b}-${a}t,t)&k=${3*a}\end{cases},\quad t\in\mathbb R`]);

  parte('mercato','Prezzi di equilibrio per due beni|Equilibrium prices for two goods|Precios de equilibrio de dos bienes',['equilibrio-due-beni','sistema-lineare','regola-di-cramer']);
  const prezzi=T`I prezzi dei due beni sono le componenti di $p$. La domanda è $q_d$ e l’offerta è $q_s$. |The prices of the two goods are the entries of $p$. Demand is $q_d$ and supply is $q_s$. |Los precios de los dos bienes son las componentes de $p$. La demanda es $q_d$ y la oferta es $q_s$. `;
  const mercato=t=>t.split('|').map((x,i)=>prezzi.split('|')[i]+x).join('|');
  const domanda=(A,B)=>due(T`q_d=${v(...A)}-${B}p`,T`q_s=${v(2,3)}+p`);
  sei(1,mercato('Calcolare le quantità offerte ai prezzi indicati.|Find quantities supplied at the stated prices.|Calcular las cantidades ofrecidas a los precios indicados.'),
    (a,b)=>[T`q_s=${m(2,1,1,3)}p,\quad p=${v(a,b)}`,'q_s='+v(2*a+b,a+3*b)]);
  guida(mercato('Determinare il vettore dei prezzi di equilibrio.|Find the equilibrium price vector.|Hallar el vector de precios de equilibrio.'),
    [domanda([15,12],m(3,-1,-1,2)),T`q_d=q_s\quad\Longrightarrow\quad ${m(4,-1,-1,3)}p=${v(13,9)}`,
     T`p_2=4p_1-13,\qquad 11p_1=48`,T`p=\frac1{11}${v(48,49)}`],
    'Si uguagliano domanda e offerta bene per bene. I termini che contengono i prezzi passano a sinistra. Dalla prima equazione si ricava il secondo prezzo e lo si sostituisce nell’altra. Entrambi i prezzi sono positivi e il determinante undici garantisce unicità.|Equate demand to supply for each good. Collect the price terms on the left. Solve the first equation for the second price and substitute into the other. Both prices are positive and the determinant of eleven ensures uniqueness.|Se igualan demanda y oferta para cada bien. Se reúnen a la izquierda los términos con precios. Se despeja el segundo precio en la primera ecuación y se sustituye en la otra. Ambos precios son positivos y el determinante once garantiza unicidad.');
  sei(2,mercato('Calcolare i prezzi di equilibrio.|Find equilibrium prices.|Calcular los precios de equilibrio.'),
    (a,b)=>[domanda([2+4*a-b,3+4*b-a],m(3,-1,-1,3)),'p='+v(a,b)]);
  sei(2,mercato('Trovare le quantità scambiate in equilibrio.|Find the quantities traded in equilibrium.|Hallar las cantidades intercambiadas en equilibrio.'),
    (a,b)=>[domanda([2+5*a-b,3+6*b-a],m(4,-1,-1,5)),T`q_d=q_s=${v(2+a,3+b)}`]);
  guida(T`L’equilibrio iniziale soddisfa $Ap=c$. L’intercetta della domanda aumenta di $\Delta c$. Calcolare la variazione dei prezzi.|Initial equilibrium satisfies $Ap=c$. The demand intercept increases by $\Delta c$. Find the change in prices.|El equilibrio inicial cumple $Ap=c$. El término independiente de la demanda aumenta en $\Delta c$. Calcular la variación de precios.`,
    [T`A=${m(3,-1,-1,2)},\qquad \Delta c=${v(10,0)}`,T`A(p+\Delta p)=c+\Delta c,\quad A\Delta p=\Delta c`,
     T`\Delta p=\frac15${m(2,1,1,3)}${v(10,0)}`,T`\Delta p=${v(4,2)}`],
    'Il sistema iniziale si sottrae a quello nuovo perché i coefficienti restano fissi. La domanda cambia direttamente solo nel primo mercato, ma i termini fuori diagonale trasmettono la variazione al secondo. Il prodotto della seconda riga per la variazione dei prezzi è zero.|Subtract the original system from the new one because coefficients stay fixed. Only the first market experiences a direct shift, but the off-diagonal terms transmit it to the second. The second row times the price change gives zero.|Se resta el sistema inicial del nuevo porque los coeficientes permanecen fijos. Solo cambia directamente la demanda del primer mercado, pero los términos fuera de la diagonal transmiten el cambio al segundo. La segunda fila por la variación de precios da cero.');
  sei(3,T`Nell’equilibrio $Ap=c$ il vettore della domanda autonoma aumenta di $\Delta c$ e i coefficienti restano invariati. Trovare $\Delta p$.|In the equilibrium $Ap=c$ autonomous demand rises by $\Delta c$ with coefficients unchanged. Find $\Delta p$.|En el equilibrio $Ap=c$ la demanda autónoma aumenta en $\Delta c$ sin cambiar los coeficientes. Hallar $\Delta p$.`,
    (a,b)=>[T`A=${m(3,-1,-1,4)},\quad\Delta c=${v(11*a,11*b)}`,T`\Delta p=${v(4*a+b,a+3*b)}`]);

  parte('produzione','Produzione lorda e domanda finale di Leontief|Gross output and final demand in the Leontief model|Producción bruta y demanda final de Leontief',['modello-di-leontief','matrice-inversa','proprieta-del-prodotto']);
  const leontief=t=>t.split('|').map((x,i)=>[T`Nel modello aperto di Leontief $A$ è la matrice tecnica, $x$ la produzione lorda e $d$ la domanda finale. `,T`In the open Leontief model $A$ is the technical coefficient matrix, $x$ gross output and $d$ final demand. `,T`En el modelo abierto de Leontief $A$ es la matriz técnica, $x$ la producción bruta y $d$ la demanda final. `][i]+x).join('|');
  const le=(a,b,c,d,z,x,y)=>T`A=\frac1{10}${m(a,b,c,d)},\quad ${z}=${v(x,y)}`;
  const inp=(a,b)=>[10*(a+3),10*(b+4)];
  sei(1,leontief('Calcolare il vettore dei consumi intermedi.|Find the vector of intermediate inputs.|Calcular el vector de consumos intermedios.'),
    (a,b)=>[le(1,2,2,3,'x',...inp(a,b)),T`Ax=${v(a+3+2*(b+4),2*(a+3)+3*(b+4))}`]);
  guida(leontief('Determinare la domanda finale.|Find final demand.|Determinar la demanda final.'),
    [le(2,1,3,2,'x',90,70),T`Ax=\frac1{10}${v('180+70','270+140')}=${v(25,41)}`,T`d=x-Ax=${v('90-25','70-41')}`,T`d=${v(65,29)}`],
    'Le quantità impiegate all’interno dei due settori si ricavano moltiplicando la matrice tecnica per la produzione. Sottraendo questi impieghi si ottiene la parte destinata alla domanda finale. La somma dei due impieghi ricostruisce la produzione di ciascun settore.|Multiply the technical matrix by output to obtain inputs used within the two sectors. Subtract these inputs to find output available for final demand. Intermediate and final uses add up to each sector’s output.|Al multiplicar la matriz técnica por la producción se obtienen los insumos usados por los dos sectores. Se restan para hallar la producción destinada a la demanda final. Los usos intermedios y finales suman la producción de cada sector.');
  sei(2,leontief('Calcolare la domanda finale.|Calculate final demand.|Calcular la demanda final.'),
    (a,b)=>[le(3,2,1,4,'x',...inp(a,b)),'d='+v(7*(a+3)-2*(b+4),6*(b+4)-(a+3))]);
  guida(leontief('Ricavare la produzione lorda necessaria.|Find the required gross output.|Obtener la producción bruta necesaria.'),
    [le(2,1,2,3,'d',58,26),T`(I-A)x=d,\qquad ${m(8,-1,-2,7)}x=${v(580,260)}`,T`x=\frac1{54}${m(7,1,2,8)}${v(580,260)}`,T`x=\frac1{54}${v(4320,3240)}=${v(80,60)}`],
    'La produzione copre impieghi intermedi e domanda finale. Si raccolgono le incognite a sinistra e si moltiplicano entrambi i membri per dieci. Il determinante del nuovo sistema è positivo. Entrambe le produzioni superano le rispettive domande finali.|Gross output covers intermediate and final uses. Collect unknowns on the left and multiply both sides by ten. The new determinant is positive. Both outputs exceed the corresponding final demands.|La producción cubre usos intermedios y demanda final. Se reúnen las incógnitas a la izquierda y se multiplican ambos miembros por diez. El nuevo determinante es positivo. Las dos producciones superan sus demandas finales.');
  sei(2,leontief('Determinare la produzione lorda.|Determine gross output.|Determinar la producción bruta.'),
    (a,b)=>[le(2,1,3,2,'d',8*(a+3)-(b+4),8*(b+4)-3*(a+3)),'x='+v(...inp(a,b))]);
  sei(3,leontief(T`Con coefficienti fissi trovare la variazione di produzione richiesta da $\Delta d$.|With fixed coefficients find the output change required by $\Delta d$.|Con coeficientes fijos hallar la variación de producción que exige $\Delta d$.`),
    (a,b)=>[le(2,2,1,1,T`\Delta d`,7*a,7*b),T`\Delta x=${v(9*a+2*b,a+8*b)}`]);
}
