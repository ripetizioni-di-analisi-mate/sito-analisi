export default function ({parte,gruppo,es,guida}) {
  const T=String.raw
  let turno=0
  function sei(liv,f){
    const varianti=[[3,5,2,6,7,4],[6,2,7,4,3,5],[5,4,6,7,2,3],[7,6,3,2,4,5],[4,7,5,3,2,6]]
    const dati=varianti[turno++%varianti.length]
    dati.forEach((b,i)=>es(liv,...f(i+2,b,i)))
  }
  const M=(...rows)=>T`\begin{pmatrix}${rows.map(r=>r.join('&')).join(T`\\`)}\end{pmatrix}`
  const m=(a,b,c,d)=>M([a,b],[c,d])
  const calc='Calcolare.|Evaluate.|Calcular.'
  const fraz=(n,d)=>{
    const gcd=(a,b)=>b?gcd(b,a%b):a
    const g=gcd(Math.abs(n),Math.abs(d))*Math.sign(d)
    return g===d?String(n/g):(n*g<0?'-':'')+T`\frac{${Math.abs(n/g)}}{${d/g}}`
  }
  const D=(...r)=>M(...r).replaceAll('pmatrix','vmatrix')
  const d=(a,b,c,e)=>D([a,b],[c,e])
  const minor=(A,i,j)=>A.filter((_,k)=>k!==i).map(r=>r.filter((_,k)=>k!==j))
  function det(A){
    if(A.length===1)return A[0][0]
    return A[0].reduce((s,c,j)=>c?s+(-1)**j*c*det(minor(A,0,j)):s,0)
  }
  const valore=(...A)=>[D(...A),det(A)]
  const cofattore=(A,i,j)=>(-1)**(i+j)*det(minor(A,i,j))

  parte('ordine-due','Ordine due e aree|Order two and areas|Orden dos y áreas',['determinante-ordine-2','significato-geometrico'])
  guida('Calcolare il determinante.|Evaluate the determinant.|Calcular el determinante.',
    [d(-2,5,-4,3),T`(-2)\cdot3-5\cdot(-4)`,T`-6+20=14`],
    'Dal prodotto sulla diagonale principale si sottrae quello sull’altra diagonale. Il secondo prodotto è negativo e cambia segno nella sottrazione.|Subtract the product on the other diagonal from the product on the main diagonal. The second product is negative, so subtracting it changes its sign.|Del producto de la diagonal principal se resta el de la otra diagonal. El segundo producto es negativo y cambia de signo al restarlo.')
  guida('Calcolare l’area del triangolo $PQR$.|Find the area of triangle $PQR$.|Calcular el área del triángulo $PQR$.',
    [T`P=(1,-2),\quad Q=(3,1),\quad R=(6,0)`,T`Q-P=(2,3),\quad R-P=(5,2)`,T`${d(2,3,5,2)}=4-15=-11`,T`S=\frac{|-11|}{2}=\frac{11}{2}`],
    'Con origine in $P$ si ottengono due lati del triangolo. Il modulo del determinante dà l’area del parallelogramma costruito sui due lati. La diagonale lo divide in due triangoli di uguale area.|Taking $P$ as origin gives two sides of the triangle. The absolute determinant is the area of their parallelogram. A diagonal divides it into triangles of equal area.|Tomando $P$ como origen se obtienen dos lados del triángulo. El valor absoluto del determinante da el área de su paralelogramo. La diagonal lo divide en dos triángulos de igual área.')
  gruppo(calc)
  sei(1,(a,b,i)=>valore([-a,i-2],[-b,3]))
  gruppo('Determinare l’area del parallelogramma generato da $u$ e $v$.|Find the area of the parallelogram spanned by $u$ and $v$.|Hallar el área del paralelogramo generado por $u$ y $v$.')
  sei(1,(a,b,i)=>[T`u=(${a},-2),\quad v=(${b},${1-i})`,Math.abs(a*(1-i)+2*b)])
  gruppo('Determinare l’area del triangolo con i vertici assegnati.|Find the area of the triangle with the given vertices.|Calcular el área del triángulo con los vértices dados.')
  sei(2,(a,b)=>[T`P=(-1,2),\quad Q=(${a},3),\quad R=(1,-${b})`,fraz((a+1)*(b+2)+2,2)])
  gruppo('Determinare le ordinate $y$ affinché il triangolo abbia area $S$.|Find the ordinates $y$ giving the triangle area $S$.|Hallar las ordenadas $y$ para que el triángulo tenga área $S$.')
  sei(3,(a,b)=>[T`P=(1,1),\quad Q=(${a+1},1),\quad R=(-${b},y),\quad S=${b}`,T`y\in\left\{${fraz(a-2*b,a)},${fraz(a+2*b,a)}\right\}`])

  parte('sarrus','Ordine tre e regola di Sarrus|Order three and Sarrus’ rule|Orden tres y regla de Sarrus',['regola-di-sarrus','determinante-triangolare'])
  guida('Applicare la regola di Sarrus.|Apply Sarrus’ rule.|Aplicar la regla de Sarrus.',
    [D([2,1,-1],[0,3,2],[4,-1,5]),T`S_+=30+8+0=38`,T`S_-=-12-4+0=-16`,T`S_+-S_-=38-(-16)=54`],
    'Ripetere le prime due colonne a destra. Sommare separatamente i prodotti delle diagonali discendenti e quelli delle ascendenti, mantenendo i segni. Sottrarre il secondo totale dal primo.|Repeat the first two columns on the right. Sum the downward and upward diagonal products separately, keeping their signs. Subtract the second total from the first.|Repetir las dos primeras columnas a la derecha. Sumar por separado los productos de las diagonales descendentes y ascendentes con sus signos. Restar el segundo total del primero.')
  guida('Trovare l’entrata mancante.|Find the missing entry.|Hallar la entrada que falta.',
    [T`${D([3,1,0],[0,'x',2],[1,0,-1])}=17`,T`-3x+2=17`,T`-3x=15,\quad x=-5`],
    'Sopravvivono soltanto i prodotti della diagonale principale e del ciclo che inizia nella seconda colonna. Gli zeri annullano tutti gli altri prodotti, quindi l’equazione è lineare.|Only the main diagonal product and the cycle starting in the second column survive. Zeros cancel every other product, leaving a linear equation.|Solo quedan los productos de la diagonal principal y del ciclo que empieza en la segunda columna. Los ceros anulan todos los demás productos y la ecuación es lineal.')
  gruppo('Sfruttare la forma triangolare.|Use the triangular form.|Aprovechar la forma triangular.')
  sei(1,(a,b,i)=>valore([a,0,0],[2,-b,0],[-1,a,i-2]))
  gruppo('Calcolare con Sarrus omettendo i prodotti nulli.|Use Sarrus’ rule and skip zero products.|Calcular con Sarrus omitiendo los productos nulos.')
  sei(2,(a,b,i)=>valore([0,a,1],[i-2,0,b],[-2,1,0]))
  gruppo('Calcolare con Sarrus tenendo conto dei segni delle entrate.|Apply Sarrus’ rule, keeping track of entry signs.|Aplicar Sarrus teniendo en cuenta los signos de las entradas.')
  sei(2,(a,b,i)=>valore([1,a,-2],[b,2,-a],[-3,(-1)**i,b]))
  gruppo('Ricavare l’incognita reale $x$.|Find the real unknown $x$.|Hallar la incógnita real $x$.')
  sei(3,(a,b,i)=>[T`${D([1,0,a],[-1,b,3],[2,1,'x'])}=${i-3}`,T`x=${fraz(i+a+2*a*b,b)}`])

  parte('laplace','Minori, complementi e sviluppi|Minors, cofactors and expansions|Menores, cofactores y desarrollos',['complemento-algebrico','teorema-di-laplace','laplace-e-operazioni'])
  guida('Calcolare il complemento algebrico $C_{23}$.|Compute the cofactor $C_{23}$.|Calcular el cofactor $C_{23}$.',
    [T`A=${M([2,-3,1],[4,1,-5],[1,2,7])}`,T`M_{23}=${d(2,-3,1,2)}=7`,T`C_{23}=(-1)^{2+3}M_{23}=-7`],
    'Eliminare la seconda riga e la terza colonna. Il determinante residuo dà il minore. La somma degli indici è dispari e cambia il segno.|Delete row two and column three. The remaining determinant is the minor. The odd index sum reverses its sign.|Eliminar la segunda fila y la tercera columna. El determinante restante da el menor. La suma impar de los índices invierte el signo.')
  guida('Sviluppare lungo la terza colonna.|Expand down the third column.|Desarrollar por la tercera columna.',
    [D([2,3,0],[1,5,-3],[-1,2,0]),T`(-3)(-1)^{2+3}${d(2,3,-1,2)}`,T`3(4+3)=21`],
    'Solo la seconda entrata della colonna è diversa da zero. Il suo segno negativo si compensa con il segno del complemento algebrico.|Only the second entry in the column is nonzero. Its negative sign cancels the cofactor sign.|Solo la segunda entrada de la columna es distinta de cero. Su signo negativo se compensa con el del cofactor.')
  gruppo('Calcolare il minore $M_{ij}$ e il complemento $C_{ij}$ della posizione indicata.|Find the minor $M_{ij}$ and cofactor $C_{ij}$ at the indicated position.|Calcular el menor $M_{ij}$ y el cofactor $C_{ij}$ de la posición indicada.')
  sei(1,(a,b,i)=>{const A=[[a,1,b],[-1,2,0],[b,3,-2]],h=i%3,k=Math.floor(i/3)
    return [T`A=${M(...A)},\quad (i,j)=(${h+1},${k+1})`,T`M_{ij}=${det(minor(A,h,k))},\quad C_{ij}=${cofattore(A,h,k)}`]})
  gruppo('Sviluppare lungo la seconda riga.|Expand along the second row.|Desarrollar por la segunda fila.')
  sei(2,(a,b,i)=>valore([b,2,a],[i-1,0,-2],[1,b,3]))
  gruppo('Scegliere una riga o una colonna con tre zeri e applicare Laplace.|Choose a row or column with three zeros and apply Laplace expansion.|Elegir una fila o columna con tres ceros y aplicar Laplace.')
  sei(2,(a,b,i)=>valore([a,1,0,2],[0,b,0,-1],[1,-1,-a,3],[2,i,0,b]))
  gruppo('Creare due zeri nella prima colonna prima di applicare Laplace.|Create two zeros in the first column before expanding by Laplace.|Crear dos ceros en la primera columna antes de aplicar Laplace.')
  sei(3,(a,b,i)=>valore([1,1,-1,2],[a,b,0,1],[b,2,a,-1],[0,1,-1,i]))


  parte('operazioni','Effetto delle operazioni elementari|Effect of elementary operations|Efecto de las operaciones elementales',['proprieta-del-determinante','operazioni-elementari-e-determinante','determinante-matrici-elementari'])
  guida('Trovare il determinante dopo le tre operazioni.|Find the determinant after the three operations.|Hallar el determinante después de las tres operaciones.',
    [T`\det A=-7,\quad R_1\leftrightarrow R_2,\quad R_3\gets -4R_3,\quad R_2\gets R_2+3R_3`,T`-7\longmapsto 7\longmapsto -28\longmapsto -28`,T`\det B=-28`],
    'Uno scambio cambia il segno e la moltiplicazione di una riga per uno scalare moltiplica il determinante per lo stesso scalare. L’aggiunta di un multiplo di un’altra riga lascia il valore invariato.|A swap reverses the sign and scaling one row scales the determinant by the same factor. Adding a multiple of another row leaves the value unchanged.|Un intercambio cambia el signo y multiplicar una fila por un escalar multiplica el determinante por ese mismo escalar. Sumar un múltiplo de otra fila deja el valor intacto.')
  guida('Calcolare riducendo a forma triangolare.|Evaluate by triangular reduction.|Calcular reduciendo a forma triangular.',
    [D([1,2,-1],[4,9,-2],[2,7,1]),T`R_2\gets R_2-4R_1,\quad R_3\gets R_3-2R_1`,D([1,2,-1],[0,1,2],[0,3,3]),T`R_3\gets R_3-3R_2,\quad 1\cdot1\cdot(-3)=-3`],
    'Le tre sostituzioni preservano il determinante. L’ultima porta a zero l’elemento sotto il secondo pivot e trasforma l’ultimo elemento diagonale in $3-6$.|All three replacements preserve the determinant. The last clears the entry below the second pivot and turns the last diagonal entry into $3-6$.|Las tres sustituciones conservan el determinante. La última anula el elemento bajo el segundo pivote y transforma el último elemento diagonal en $3-6$.')
  gruppo('Determinare il nuovo determinante dopo le operazioni indicate nell’ordine scritto.|Find the new determinant after the operations in the order shown.|Hallar el nuevo determinante tras las operaciones en el orden indicado.')
  sei(1,(a,b,i)=>[T`\det A=${(-1)**i*a},\quad R_1\leftrightarrow R_3,\quad R_2\gets -${b}R_2`,(-1)**i*a*b])
  gruppo('Calcolare il determinante della matrice elementare o del prodotto di matrici elementari che realizza le operazioni.|Find the determinant of the elementary matrix or product of elementary matrices implementing the operations.|Hallar el determinante de la matriz elemental o del producto de matrices elementales que ejecuta las operaciones.')
  sei(2,(a,b)=>[T`R_1\gets R_1+${a}R_2,\quad R_2\gets -\frac{${b}}{${a}}R_2,\quad R_2\leftrightarrow R_3`,fraz(b,a)])
  gruppo('Ricavare il determinante iniziale sapendo che il risultato delle operazioni è $B$.|Recover the original determinant given that the operations produce $B$.|Recuperar el determinante inicial sabiendo que las operaciones dan $B$.')
  sei(2,(a,b,i)=>[T`R_3\gets ${b}R_3,\quad R_1\gets R_1-${a}R_3,\quad \det B=${(-1)**i*a}`,fraz((-1)**i*a,b)])
  gruppo('Ridurre a forma triangolare e calcolare il determinante.|Reduce to triangular form and evaluate the determinant.|Reducir a forma triangular y calcular el determinante.')
  sei(3,(a,b,i)=>valore([0,1,a,1],[1,b,0,1],[2,2*b+1,a-1,4],[1,b-1,i-2,2]))

  parte('binet','Prodotti, trasposte e inverse|Products, transposes and inverses|Productos, traspuestas e inversas',['teorema-di-binet','determinante-dell-inversa','binet-geometrico'])
  guida('Calcolare senza formare il prodotto.|Evaluate without forming the product.|Calcular sin efectuar el producto.',
    [T`\det A=4,\quad\det B=-3,\quad \det(A^TB^{-2}A)`,T`\det A^T=4,\quad\det(B^{-2})=(-3)^{-2}=\frac19`,T`4\cdot\frac19\cdot4=\frac{16}{9}`],
    'Per matrici quadrate dello stesso ordine si moltiplicano i determinanti dei fattori. La trasposizione non cambia il valore. La potenza negativa è ammessa perché il secondo determinante è diverso da zero.|For square matrices of the same order, multiply the determinants of the factors. Transposition preserves the value. The negative power is defined since the second determinant is nonzero.|Para matrices cuadradas del mismo orden se multiplican los determinantes de los factores. La trasposición conserva el valor. La potencia negativa existe porque el segundo determinante no es nulo.')
  guida('Ricavare il determinante di $X$.|Determine the determinant of $X$.|Determinar el determinante de $X$.',
    [T`A,X\in\mathbb R^{3\times3},\quad\det A=-6,\quad AX=2I`,T`-6\det X=2^3\det I=8`,T`\det X=-\frac43`],
    'Prendere il determinante dei due membri. Il fattore due agisce su ognuna delle tre righe dell’identità, quindi compare al cubo. Il coefficiente di sinistra consente la divisione.|Take determinants of both sides. The factor two acts on each of the three rows of the identity, so it is cubed. The coefficient on the left allows division.|Tomar el determinante en ambos miembros. El factor dos actúa sobre cada una de las tres filas de la identidad, por lo que aparece al cubo. El coeficiente izquierdo permite dividir.')
  gruppo('Calcolare per matrici quadrate dello stesso ordine.|Evaluate for square matrices of the same order.|Calcular para matrices cuadradas del mismo orden.')
  sei(1,(a,b)=>[T`\det A=-${a},\quad\det B=${b},\quad\det(AB^T)`,-a*b])
  gruppo('Calcolare usando il determinante dell’inversa.|Use the determinant of the inverse to evaluate.|Calcular usando el determinante de la inversa.')
  sei(2,(a,b,i)=>[T`\det A=${a},\quad\det B=-${b},\quad\det(B^{${2+i%2}}A^{-1})`,fraz((-b)**(2+i%2),a)])
  gruppo('Calcolare tenendo conto dell’ordine della matrice.|Evaluate taking the matrix order into account.|Calcular teniendo en cuenta el orden de la matriz.')
  sei(2,(a,b,i)=>{const n=2+i%3;return [T`A\in\mathbb R^{${n}\times ${n}},\quad\det A=-${a},\quad\det(-${b}A^T)`,-a*(-b)**n]})
  gruppo(T`Ricavare $\det X$ dall’equazione tra matrici dello stesso ordine.|Find $\det X$ from the equation between matrices of the same order.|Obtener $\det X$ de la ecuación entre matrices del mismo orden.`)
  sei(3,(a,b,i)=>[T`\det A=-${a},\quad\det B=${b},\quad A^TXA=B^{${i%2+1}}`,fraz(b**(i%2+1),a*a)])

  parte('dipendenze','Dipendenza e invertibilità|Dependence and invertibility|Dependencia e invertibilidad',['invertibilita-e-determinante','righe-dipendenti','proprieta-del-determinante'])
  guida('Stabilire se la matrice è invertibile.|Decide whether the matrix is invertible.|Decidir si la matriz es invertible.',
    [T`A=${M([1,2,4],[0,-3,1],[2,7,7])}`,T`2R_1-R_2=(2,7,7)=R_3`,T`\det A=0,\quad \nexists A^{-1}`],
    'La terza riga è una combinazione delle prime due. Sottraendo questa combinazione si crea una riga nulla senza alterare il determinante. Un determinante nullo impedisce l’inversione.|The third row is a combination of the first two. Subtracting that combination creates a zero row while preserving the determinant. A zero determinant rules out an inverse.|La tercera fila es combinación de las dos primeras. Restar esa combinación crea una fila nula sin cambiar el determinante. Un determinante nulo impide la inversión.')
  guida('Determinare quando le colonne sono dipendenti.|Find when the columns are dependent.|Hallar cuándo las columnas son dependientes.',
    [T`A=${M([1,3,2],[0,1,-1],[2,7,'t'])}`,T`R_3\gets R_3-2R_1=(0,1,t-4)`,T`R_3\gets R_3-R_2=(0,0,t-3)`,T`\det A=t-3=0\iff t=3`],
    'La riduzione preserva il determinante. Le colonne sono dipendenti esattamente quando il prodotto degli elementi diagonali si annulla.|Reduction preserves the determinant. The columns are dependent exactly when the product of the diagonal entries vanishes.|La reducción conserva el determinante. Las columnas son dependientes justo cuando se anula el producto de los elementos diagonales.')
  const decidi=A=>{const h=det(A);return [T`A=${M(...A)}`,T`\det A=${h},\quad ${h?T`\exists`:T`\nexists`} A^{-1}`]}
  gruppo('Calcolare il determinante e stabilire se la matrice ammette inversa.|Compute the determinant and decide if the matrix has an inverse.|Calcular el determinante y decidir si la matriz admite inversa.')
  sei(1,(a,b,i)=>decidi([[a,1],[a*b+i%2,b]]))
  gruppo('Trovare i coefficienti in $R_3=uR_1+vR_2$ e dedurre il determinante.|Find the coefficients in $R_3=uR_1+vR_2$ and deduce the determinant.|Hallar los coeficientes en $R_3=uR_1+vR_2$ y deducir el determinante.')
  sei(2,(a,b)=>[T`A=${M([1,1,2],[0,1,-1],[a,a-b,2*a+b])}`,T`u=${a},\quad v=-${b},\quad\det A=0`])
  gruppo('Studiare l’invertibilità sottraendo multipli delle prime due righe dalla terza. Indicare il determinante.|Test invertibility by subtracting multiples of the first two rows from the third. Give the determinant.|Estudiar la invertibilidad restando múltiplos de las dos primeras filas de la tercera. Indicar el determinante.')
  sei(2,(a,b,i)=>decidi([[1,0,a],[-1,1,b],[a-2,2,a*a+2*b+1-i%3]]))
  gruppo('Trovare $t$ per cui le colonne sono dipendenti ed esprimere la terza mediante le prime due.|Find $t$ giving dependent columns and express the third in terms of the first two.|Hallar $t$ para que las columnas sean dependientes y expresar la tercera mediante las dos primeras.')
  sei(3,(a,b)=>[T`A=${M([1,0,a],[1,1,a+b],[2,-1,'t'])}`,T`t=${2*a-b},\quad C_3=${a}C_1+${b}C_2`])


  parte('inversa','Matrice dei complementi e inversa|Cofactor matrix and inverse|Matriz de cofactores e inversa',['matrice-dei-complementi-algebrici','formula-dell-inversa','elemento-dell-inversa'])
  guida('Invertire usando la matrice dei complementi.|Invert using the cofactor matrix.|Invertir mediante la matriz de cofactores.',
    [T`A=${m(3,5,1,3)},\quad\det A=9-5=4`,T`C=${m(3,-1,-5,3)}`,T`A^{-1}=\frac{C^T}{4}=\frac14${m(3,-5,-1,3)}`],
    'Riportare i minori con i segni alternati dei complementi. Prima di dividere per il determinante, trasporre la matrice così ottenuta. Il determinante diverso da zero garantisce l’esistenza dell’inversa.|Enter the minors with alternating cofactor signs. Transpose the resulting matrix before dividing by the determinant. The nonzero determinant ensures the inverse exists.|Escribir los menores con los signos alternos de los cofactores. Trasponer la matriz obtenida antes de dividir entre el determinante. El determinante no nulo garantiza la existencia de la inversa.')
  guida('Calcolare soltanto $(A^{-1})_{13}$.|Compute only $(A^{-1})_{13}$.|Calcular solo $(A^{-1})_{13}$.',
    [T`A=${M([2,3,1],[0,2,4],[0,0,-1])}`,T`\det A=2\cdot2\cdot(-1)=-4`,T`C_{31}=${d(3,1,2,4)}=10`,T`(A^{-1})_{13}=\frac{C_{31}}{\det A}=-\frac52`],
    'Nella formula dell’inversa i complementi sono trasposti. Per la prima riga e la terza colonna dell’inversa si cancella dunque la terza riga e la prima colonna di $A$.|The cofactor matrix is transposed in the inverse formula. For row one and column three of the inverse, delete row three and column one of $A$.|La matriz de cofactores se traspone en la fórmula de la inversa. Para la primera fila y tercera columna de la inversa se eliminan la tercera fila y primera columna de $A$.')
  gruppo('Scrivere la matrice dei complementi algebrici, senza trasporla.|Write the cofactor matrix without transposing it.|Escribir la matriz de cofactores sin trasponerla.')
  sei(1,(a,b)=>[m(a,b,-2,3),m(3,2,-b,a)])
  gruppo('Determinare l’inversa con la formula dei complementi.|Find the inverse using the cofactor formula.|Obtener la inversa con la fórmula de los cofactores.')
  sei(2,(a,b)=>[m(a,1,-1,b),T`\frac{1}{${a*b+1}}${m(b,-1,1,a)}`])
  gruppo('Calcolare l’elemento indicato dell’inversa.|Compute the indicated entry of the inverse.|Calcular la entrada indicada de la inversa.')
  sei(2,(a,b,i)=>{const A=[[a,1,b],[0,2,-a],[0,0,b]],h=i%3===2?1:0,k=i%3===0?1:2
    return [T`A=${M(...A)},\quad (A^{-1})_{${h+1}${k+1}}`,fraz(cofattore(A,k,h),det(A))]})
  gruppo('Calcolare l’inversa sviluppando i minori di ordine due.|Find the inverse by computing minors of order two.|Calcular la inversa desarrollando los menores de orden dos.')
  sei(3,(a,b)=>{const A=[[1,0,1],[a,1,0],[0,b,1]],adj=A.map((r,i)=>r.map((_,j)=>cofattore(A,j,i)))
    return [M(...A),T`\frac{1}{${det(A)}}${M(...adj)}`]})

  parte('parametri','Determinanti con parametro|Determinants with a parameter|Determinantes con parámetro',['determinanti-con-parametro','determinante-triangolare','invertibilita-e-determinante'])
  guida('Per quali valori reali di $t$ è invertibile $A$?|For which real $t$ is $A$ invertible?|¿Para qué valores reales de $t$ es invertible $A$?',
    [T`A=${M(['t',1,0],[4,'t',0],[2,1,'t+1'])}`,T`\det A=(t+1)(t^2-4)`,T`\det A=(t+1)(t-2)(t+2)`,T`t\in\mathbb R\setminus\{-2,-1,2\}`],
    'Sviluppare lungo la terza colonna per isolare un fattore lineare. Scomporre la differenza di quadrati e scartare gli zeri di ogni fattore, perché serve un determinante non nullo.|Expand down the third column to isolate a linear factor. Factor the difference of squares and exclude the zeros of every factor, since the determinant must be nonzero.|Desarrollar por la tercera columna para aislar un factor lineal. Factorizar la diferencia de cuadrados y excluir los ceros de cada factor, pues el determinante debe ser no nulo.')
  guida('Trovare $t$ imponendo il valore assegnato.|Find $t$ giving the prescribed value.|Hallar $t$ imponiendo el valor dado.',
    [T`${d('t-2',4,1,'t-2')}=5`,T`(t-2)^2-4=5`,T`t-2=\pm3,\quad t\in\{-1,5\}`],
    'Il prodotto diagonale è un quadrato. Una volta isolato, occorre considerare entrambi i segni della radice perché il secondo membro è positivo.|The diagonal product is a square. Once it is isolated, take both signs of the square root because the right-hand side is positive.|El producto diagonal es un cuadrado. Una vez aislado, hay que considerar los dos signos de la raíz porque el segundo miembro es positivo.')
  gruppo('Trovare $t$ che annulla il determinante.|Find $t$ making the determinant zero.|Hallar $t$ que anula el determinante.')
  sei(1,(a,b)=>[d('t',-a,3,b),T`t=${fraz(-3*a,b)}`])
  gruppo('Indicare tutti i valori reali di $t$ per cui la matrice è invertibile.|Give all real values of $t$ for which the matrix is invertible.|Indicar todos los valores reales de $t$ para los que la matriz es invertible.')
  sei(2,(a,b)=>[M(['t-'+a,0,0],[3,'t',0],[1,-1,'t+'+b]),T`\mathbb R\setminus\{-${b},0,${a}\}`])
  gruppo('Risolvere l’equazione in campo reale.|Solve the equation over the reals.|Resolver la ecuación en los reales.')
  sei(2,(a,b,i)=>[T`${d('t+'+a,b,1,'t+'+a)}=${(i%3-1)*b*b-b}`,i%3===0?T`\varnothing`:i%3===1?T`t=-${a}`:T`t\in\{${-a-b},${-a+b}\}`])
  gruppo('Scomporre il determinante e indicare quando si annulla.|Factor the determinant and state when it vanishes.|Factorizar el determinante e indicar cuándo se anula.')
  sei(3,(a,b)=>[D(['t',1,0],[a*a,'t',0],[b,2,'t-'+b]),T`(t-${b})(t-${a})(t+${a}),\quad t\in\{-${a},${Math.min(a,b)},${Math.max(a,b)}\}`])
}
