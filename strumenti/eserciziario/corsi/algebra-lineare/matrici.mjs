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
  const v=(...x)=>M(...x.map(t=>[t]))
  const calc='Calcolare.|Evaluate.|Calcular.'
  const fraz=(n,d)=>{
    const gcd=(a,b)=>b?gcd(b,a%b):a
    const g=gcd(Math.abs(n),Math.abs(d))*Math.sign(d)
    return g===d?String(n/g):(n*g<0?'-':'')+T`\frac{${Math.abs(n/g)}}{${d/g}}`
  }

  parte('indici-e-combinazioni','Indici e combinazioni lineari|Indices and linear combinations|Índices y combinaciones lineales',['matrice','somma-e-prodotto-per-scalare','proprieta-operazioni-lineari'])
  guida('Costruire la matrice indicata.|Construct the specified matrix.|Construir la matriz indicada.',
    [T`A=(3i-2j)_{2\times 3}`,T`R_1=(3-2,3-4,3-6)`,T`R_2=(6-2,6-4,6-6)`,T`A=${M([1,-1,-3],[4,2,0])}`],
    'Fissare prima la riga $i$. Passando alla colonna successiva il valore diminuisce di due, mentre scendendo di una riga aumenta di tre.|Fix the row $i$ first. Moving one column to the right decreases the entry by two, while moving down one row increases it by three.|Fijar primero la fila $i$. Al pasar a la columna siguiente el valor disminuye en dos y al bajar una fila aumenta en tres.')
  guida('Isolare $X$.|Isolate $X$.|Despejar $X$.',
    [T`3X+${m(1,2,-1,2)}=${m(7,2,8,-4)}`,T`3X=${m(6,0,9,-6)}`,T`X=${m(2,0,3,-2)}`],
    'Sottrarre la matrice nota da entrambi i membri, voce per voce. Dividere per tre anche gli elementi fuori dalla diagonale.|Subtract the known matrix from both sides entry by entry. Divide every entry by three, including those off the diagonal.|Restar la matriz conocida en ambos miembros elemento a elemento. Dividir entre tres también los elementos fuera de la diagonal.')
  gruppo('Leggere le due entrate e calcolarne la differenza.|Read the two entries and find their difference.|Leer las dos entradas y calcular su diferencia.')
  sei(1,(a,b,i)=>{const A=[[a,2-b,1],[b,-a,a+b]],j=i%3,k=(i+1)%3;return [T`A=${M(...A)},\quad a_{1${j+1}}-a_{2${k+1}}`,A[0][j]-A[1][k]]})
  gruppo('Scrivere la matrice a partire dalla legge indicata.|Write out the matrix using the given rule.|Escribir la matriz a partir de la regla indicada.')
  sei(1,(a,b,i)=>{const r=2+i%2,c=5-r;return [T`(${a}i-${b}j)_{${r}\times ${c}}`,M(...Array.from({length:r},(_,h)=>Array.from({length:c},(_,k)=>a*(h+1)-b*(k+1))))]})
  gruppo(calc)
  sei(2,(a,b)=>[T`${a}${m(1,-b,0,2)}-${b}${m(-1,1,a,3)}`,m(a+b,-a*b-b,-a*b,2*a-3*b)])
  gruppo('Risolvere rispetto a $X$.|Solve for $X$.|Resolver para $X$.')
  sei(3,(a,b)=>[T`${a}X-${m(b,1,-1,a)}=X+${m(2*a-b-4,b,3,-a)}`,m(fraz(2*a-4,a-1),fraz(b+1,a-1),fraz(2,a-1),0)])

  parte('prodotti','Prodotti tra matrici|Matrix products|Productos de matrices',['prodotto-righe-per-colonne','prodotto-per-colonne','proprieta-del-prodotto'])
  guida('Calcolare il prodotto.|Compute the product.|Calcular el producto.',
    [T`${M([2,0,-1],[3,1,4])}${v(5,-2,3)}`,T`${v('10+0-3','15-2+12')}`,v(7,25)],
    'Le tre colonne della prima matrice corrispondono alle tre righe della seconda. Ogni riga produce un solo numero, dato dalla somma dei tre prodotti.|The three columns of the first matrix match the three rows of the second. Each row gives one number by summing three products.|Las tres columnas de la primera matriz corresponden a las tres filas de la segunda. Cada fila produce un número al sumar tres productos.')
  guida('Calcolare associando a destra.|Evaluate by grouping the last two factors.|Calcular agrupando los dos últimos factores.',
    [T`${M([1,4])}${m(2,-1,1,2)}${v(3,2)}`,T`${M([1,4])}${v('6-2','3+4')}`,T`4+4\cdot7=32`],
    'Per associatività si può iniziare dal prodotto con la colonna. Resta il prodotto di una riga per una colonna, senza invertire i fattori.|Associativity allows us to start with the matrix times the column. This leaves a row times a column, preserving factor order.|Por asociatividad se puede empezar por el producto de la matriz y la columna. Queda una fila por una columna y se conserva el orden de los factores.')
  gruppo('Trovare $k$ affinché esista $AB$ e indicare le dimensioni del prodotto.|Find $k$ so that $AB$ exists and give its dimensions.|Hallar $k$ para que exista $AB$ e indicar sus dimensiones.')
  sei(1,(a,b)=>[T`A\in\mathbb R^{${a}\times ${b}},\quad B\in\mathbb R^{(k+1)\times ${a+1}}`,T`k=${b-1},\quad ${a}\times ${a+1}`])
  gruppo('Calcolare il prodotto colonna per riga.|Evaluate the column times the row.|Calcular el producto de la columna por la fila.')
  sei(1,(a,b)=>[T`${v(a,-1,b)}${M([b,-2])}`,M([a*b,-2*a],[-b,2],[b*b,-2*b])])
  gruppo(calc)
  sei(2,(a,b)=>[T`${m(a,-1,b,2)}${m(2,b,-a,3)}`,m(3*a,a*b-3,2*b-2*a,b*b+6)])
  gruppo('Calcolare il prodotto scegliendo prima le due matrici da moltiplicare.|Choose which adjacent factors to multiply first and evaluate the product.|Elegir qué factores consecutivos multiplicar primero y calcular el producto.')
  sei(3,(a,b)=>[T`${M([1,-b])}${M([a,1,b],[-2,a,0])}${v(b,-a,1)}`,a*b-a+b+b*(2*b+a*a)])

  parte('trasposte','Trasposizione e simmetria|Transposition and symmetry|Transposición y simetría',['trasposta','proprieta-della-trasposta','matrice-simmetrica'])
  guida('Calcolare $A-A^T$.|Compute $A-A^T$.|Calcular $A-A^T$.',
    [T`A=${m(1,9,2,4)}`,T`A^T=${m(1,2,9,4)}`,T`A-A^T=${m(0,7,-7,0)}`],
    'Scambiare le righe con le colonne prima della sottrazione. La diagonale si annulla e gli altri due elementi sono opposti.|Exchange rows and columns before subtracting. The diagonal vanishes and the other two entries are opposites.|Intercambiar filas y columnas antes de restar. La diagonal se anula y los demás elementos son opuestos.')
  guida('Determinare $t$ per la simmetria di $AB$.|Find $t$ so that $AB$ is symmetric.|Hallar $t$ para que $AB$ sea simétrica.',
    [T`A=${m(2,1,1,0)},\quad B=${m(9,'t',2,3)}`,T`AB=${m(20,'2t+3',9,'t')}`,T`2t+3=9\ \Longrightarrow\ t=3`],
    'Una matrice quadrata di ordine due è simmetrica se le due entrate fuori dalla diagonale coincidono. La diagonale non impone vincoli.|A square matrix of order two is symmetric if its two off-diagonal entries agree. The diagonal imposes no conditions.|Una matriz cuadrada de orden dos es simétrica si coinciden sus dos entradas fuera de la diagonal. La diagonal no impone restricciones.')
  gruppo('Scrivere la trasposta.|Write the transpose.|Escribir la traspuesta.')
  sei(1,(a,b)=>[M([a,-b,2],[3,a+b,0]),M([a,3],[-b,a+b],[2,0])])
  gruppo('Determinare la parte simmetrica indicata.|Find the indicated symmetric part.|Calcular la parte simétrica indicada.')
  sei(2,(a,b)=>[T`A=${m(-a,a,-b,b)},\quad \frac{A+A^T}{2}`,m(-a,fraz(a-b,2),fraz(a-b,2),b)])
  gruppo('Calcolare $A^TA$.|Compute $A^TA$.|Calcular $A^TA$.')
  sei(2,(a,b)=>[T`A=${M([a,2],[b,-a],[1,b])}`,m(a*a+b*b+1,2*a-a*b+b,2*a-a*b+b,4+a*a+b*b)])
  gruppo('Trovare $t$ affinché $BA$ sia simmetrica.|Find $t$ so that $BA$ is symmetric.|Hallar $t$ para que $BA$ sea simétrica.')
  sei(3,(a,b)=>[T`A=${m(b,1,a,-1)},\quad B=${m(1,'t',-1,2)}`,T`t=${1+b-2*a}`])


  parte('ordine','Ordine dei fattori e prodotti nulli|Factor order and zero products|Orden de los factores y productos nulos',['matrici-che-commutano','prodotti-notevoli','divisori-dello-zero'])
  guida('Verificare se $A$ e $B$ commutano.|Check whether $A$ and $B$ commute.|Comprobar si $A$ y $B$ conmutan.',
    [T`A=${m(0,4,0,0)},\quad B=${m(0,0,-2,0)}`,T`AB=${m(-8,0,0,0)},\quad BA=${m(0,0,0,-8)}`,T`AB\ne BA`],
    'La prima riga del primo prodotto e la seconda del secondo sono le uniche righe non nulle. Basta la diversa entrata in posizione $(1,1)$ per escludere la commutatività.|Only the first row of the first product and the second row of the second product are nonzero. The different entries at $(1,1)$ already rule out commutativity.|Solo son distintas de cero la primera fila del primer producto y la segunda del segundo. La diferencia en la posición $(1,1)$ ya descarta la conmutatividad.')
  guida('Trovare tutte le colonne $u$ con $Au=0$.|Find all columns $u$ with $Au=0$.|Hallar todas las columnas $u$ con $Au=0$.',
    [T`A=${m(2,6,-1,-3)},\quad u=${v('x','y')}`,T`2x+6y=0,\quad -x-3y=0`,T`x=-3y,\quad u=t${v(-3,1)},\quad t\in\mathbb R`],
    'Le due condizioni sono proporzionali. Si può scegliere liberamente $y$ e ricavare $x$. Ogni scelta diversa da zero fornisce un fattore non nullo.|The two conditions are proportional. Choose $y$ freely and solve for $x$. Every nonzero choice yields a nonzero factor.|Las dos condiciones son proporcionales. Se elige $y$ libremente y se despeja $x$. Cada elección no nula da un factor distinto de cero.')
  gruppo('Calcolare $AB$ e $BA$ in questo ordine.|Compute $AB$ and $BA$ in that order.|Calcular $AB$ y $BA$ en ese orden.')
  sei(1,(a,b)=>[T`A=${m(a,0,0,1)},\quad B=${m(1,b,0,1)}`,T`${m(a,a*b,0,1)},\quad ${m(a,b,0,1)}`])
  gruppo('Trovare $t$ in modo che $AB=0$.|Find $t$ such that $AB=0$.|Hallar $t$ de modo que $AB=0$.')
  sei(2,(a,b)=>[T`A=${m(1,-a,b,-a*b)},\quad B=${m('t',-a,b,-1)}`,T`t=${a*b}`])
  gruppo('Trovare tutti i valori di $t$ per cui $AB=BA$.|Find all values of $t$ for which $AB=BA$.|Hallar todos los valores de $t$ para los que $AB=BA$.')
  sei(2,(a,b)=>[T`A=${m(a,1,0,1)},\quad B=${m('t',b,0,-2)}`,T`t=${a*b-b-2}`])
  gruppo('Calcolare $(A+B)^2-A^2-B^2$ senza sviluppare i tre quadrati.|Evaluate $(A+B)^2-A^2-B^2$ without computing the three squares.|Calcular $(A+B)^2-A^2-B^2$ sin calcular los tres cuadrados.')
  sei(3,(a,b)=>[T`A=${m(a,1,0,-a)},\quad B=${m(1,0,-b,-1)}`,m(2*a-b,0,0,2*a-b)])

  parte('potenze','Potenze e nilpotenza|Powers and nilpotence|Potencias y nilpotencia',['potenze-di-matrici-diagonali','potenze-per-induzione','matrice-nilpotente'])
  guida('Calcolare $A^{25}$.|Compute $A^{25}$.|Calcular $A^{25}$.',
    [T`A=${m(1,0,-3,1)}=I+N`,T`N=${m(0,0,-3,0)},\quad N^2=0`,T`(I+N)^{25}=I+25N=${m(1,0,-75,1)}`],
    'L’identità commuta con $N$, quindi si applica il binomio. Tutti i termini dal secondo grado in poi contengono il quadrato nullo.|The identity commutes with $N$, so the binomial theorem applies. Every term of degree two or higher contains the zero square.|La identidad conmuta con $N$, por lo que se aplica el binomio. Cada término de grado dos o superior contiene el cuadrado nulo.')
  guida('Trovare il minimo intero positivo $k$ con $N^k=0$.|Find the least positive integer $k$ with $N^k=0$.|Hallar el menor entero positivo $k$ con $N^k=0$.',
    [T`N=${M([0,2,1],[0,0,-4],[0,0,0])}`,T`N^2=${M([0,0,-8],[0,0,0],[0,0,0])}`,T`N^3=0,\quad k=3`],
    'Nel quadrato sopravvive solo il prodotto in posizione $(1,3)$. Moltiplicando ancora a destra, questa entrata moltiplica la terza riga nulla.|Only the product in position $(1,3)$ survives in the square. In the next multiplication on the right, this entry multiplies the zero third row.|En el cuadrado solo queda el producto en la posición $(1,3)$. Al multiplicar de nuevo por la derecha esta entrada multiplica la tercera fila nula.')
  gruppo(calc)
  sei(1,(a,b)=>[T`${m(-a,0,0,2)}^{${b}}`,m((-a)**b,0,0,2**b)])
  gruppo('Usare il quadrato per calcolare la potenza.|Use the square to evaluate the power.|Usar el cuadrado para calcular la potencia.')
  sei(2,(a,b,i)=>{const k=i+2,t=(-a)**k;return [T`${m(0,a,-1,0)}^{${2*k+i%2}}`,i%2?m(0,a*t,-t,0):m(t,0,0,t)]})
  gruppo('Calcolare la potenza isolando la parte nilpotente.|Compute the power by isolating the nilpotent part.|Calcular la potencia separando la parte nilpotente.')
  sei(2,(a,b)=>[T`${m(-1,a,0,-1)}^{${b+10}}`,m((-1)**b,(-1)**(b+1)*(b+10)*a,0,(-1)**b)])
  gruppo('Trovare $t$ per cui $N^2=0$ e l’indice di nilpotenza per gli altri valori.|Find $t$ such that $N^2=0$ and the nilpotency index for all other values.|Hallar $t$ tal que $N^2=0$ y el índice de nilpotencia para los demás valores.')
  sei(3,(a,b)=>[T`N=${M([0,a,1],[0,0,'t-'+b],[0,0,0])}`,T`t=${b},\quad k=3\ (t\ne ${b})`])

  parte('gauss','Operazioni sulle righe e pivot|Row operations and pivots|Operaciones de fila y pivotes',['operazioni-elementari','matrice-a-scala','algoritmo-di-gauss','matrici-elementari'])
  guida('Ridurre a scala e indicare le colonne pivot.|Reduce to echelon form and give the pivot columns.|Reducir a forma escalonada e indicar las columnas pivote.',
    [M([0,1,2],[1,3,7],[2,5,12]),T`R_1\leftrightarrow R_2,\quad R_3\gets R_3-2R_1`,M([1,3,7],[0,1,2],[0,-1,-2]),T`R_3\gets R_3+R_2\ \Longrightarrow\ ${M([1,3,7],[0,1,2],[0,0,0])}`,T`j_1=1,\quad j_2=2`],
    'Lo scambio porta un pivot unitario in alto. Eliminata la prima entrata dell’ultima riga, resta l’opposto della seconda riga. La somma annulla l’ultima riga.|The swap moves a unit pivot to the top. Clearing the first entry of the last row leaves the negative of the second row. Adding them clears the last row.|El intercambio coloca un pivote unitario arriba. Al anular la primera entrada de la última fila queda la opuesta de la segunda. La suma anula la última fila.')
  guida('Scrivere la matrice elementare $E$ e la sua inversa.|Give the elementary matrix $E$ and its inverse.|Escribir la matriz elemental $E$ y su inversa.',
    [T`R_1\gets R_1+9R_3`,T`E=${M([1,0,9],[0,1,0],[0,0,1])}`,T`R_1\gets R_1-9R_3,\quad E^{-1}=${M([1,0,-9],[0,1,0],[0,0,1])}`],
    'Applicare l’operazione all’identità di ordine tre. La terza riga non cambia, quindi per tornare indietro basta sottrarne nove volte il valore.|Apply the operation to the identity of order three. The third row is unchanged, so subtract nine times that row to undo the operation.|Aplicar la operación a la identidad de orden tres. La tercera fila no cambia, de modo que basta restar nueve veces esa fila para deshacer la operación.')
  gruppo('Eseguire l’operazione indicata.|Perform the indicated operation.|Realizar la operación indicada.')
  sei(1,(a,b)=>[T`${M([1,a,b],[b,2,-1])},\quad R_2\gets R_2-${b}R_1`,M([1,a,b],[0,2-a*b,-1-b*b])])
  gruppo('Scrivere la matrice che, moltiplicata a sinistra, esegue in ordine le due operazioni.|Give the matrix that performs both operations in order by left multiplication.|Escribir la matriz que al multiplicar por la izquierda ejecuta ambas operaciones en orden.')
  sei(2,(a,b)=>[T`R_2\gets R_2+${a}R_1,\quad R_1\gets R_1-${b}R_2\quad (2\times 2)`,m(1-a*b,-b,a,1)])
  gruppo('Ridurre a scala senza scambi o riscalamenti, azzerando le entrate sotto i pivot.|Reduce to echelon form without swaps or scaling by clearing entries below the pivots.|Reducir a forma escalonada sin intercambios ni reescalados anulando las entradas bajo los pivotes.')
  sei(2,(a,b)=>[M([1,2,-1],[a,2*a+1,b-a],[-1,a-2,2]),M([1,2,-1],[0,1,b],[0,0,1-a*b])])
  gruppo('Trovare $t$ per cui la riduzione dà esattamente due pivot e indicarne le colonne.|Find $t$ giving exactly two pivots and specify their columns.|Hallar $t$ para obtener exactamente dos pivotes e indicar sus columnas.')
  sei(3,(a,b)=>[M([1,0,a,1],[b,0,a*b+1,3],[-1,0,0,'t']),T`t=${a*(3-b)-1},\quad j_1=1,\quad j_2=3`])


  parte('inversione','Calcolo dell’inversa|Computing inverses|Cálculo de la inversa',['matrice-invertibile','inversa-da-un-identita','metodo-di-gauss-jordan','proprieta-dell-inversa'])
  guida('Invertire $A$ con Gauss–Jordan.|Invert $A$ using Gauss–Jordan elimination.|Invertir $A$ mediante Gauss–Jordan.',
    [T`A=${m(1,3,2,7)}`,T`(A\mid I)=${M([1,3,1,0],[2,7,0,1])}`,T`R_2\gets R_2-2R_1\quad ${M([1,3,1,0],[0,1,-2,1])}`,T`R_1\gets R_1-3R_2\quad ${M([1,0,7,-3],[0,1,-2,1])}`,T`A^{-1}=${m(7,-3,-2,1)}`],
    'Affiancare l’identità e operare sulle righe intere. La prima eliminazione crea il secondo pivot. Eliminando sopra di esso, il blocco sinistro diventa l’identità e quello destro dà l’inversa.|Append the identity and operate on entire rows. The first elimination creates the second pivot. Clearing above it leaves the identity on the left and the inverse on the right.|Añadir la identidad y operar sobre filas completas. La primera eliminación crea el segundo pivote. Al anular la entrada superior queda la identidad a la izquierda y la inversa a la derecha.')
  guida('Ricavare l’inversa di $A$ dall’identità data.|Derive the inverse of $A$ from the given identity.|Deducir la inversa de $A$ de la identidad dada.',
    [T`A^2-5A+8I=0`,T`A(5I-A)=(5I-A)A=8I`,T`A^{-1}=\frac{5I-A}{8}`],
    'Raccogliere $A$ prima a sinistra e poi a destra. Dividere per otto produce un fattore che restituisce l’identità in entrambi gli ordini.|Factor out $A$ on the left and on the right. Dividing by eight gives a factor whose product with the matrix in either order is the identity.|Sacar $A$ como factor por la izquierda y por la derecha. Al dividir entre ocho se obtiene un factor que da la identidad en ambos órdenes.')
  gruppo('Invertire la matrice diagonale.|Invert the diagonal matrix.|Invertir la matriz diagonal.')
  sei(1,(a,b)=>[m(a,0,0,-b),m(fraz(1,a),0,0,fraz(-1,b))])
  gruppo('Calcolare l’inversa con Gauss–Jordan.|Compute the inverse by Gauss–Jordan elimination.|Calcular la inversa por Gauss–Jordan.')
  sei(2,(a,b)=>[m(1,-b,a,1-a*b),m(1-a*b,b,-a,1)])
  gruppo('Esprimere $A^{-1}$ in funzione di $A$ e $I$.|Express $A^{-1}$ in terms of $A$ and $I$.|Expresar $A^{-1}$ en función de $A$ e $I$.')
  sei(2,(a,b)=>[T`A^2+${a}A-${b}I=0`,T`\frac{A+${a}I}{${b}}`])
  gruppo('Invertire la matrice triangolare e controllare il prodotto.|Invert the triangular matrix and check the product.|Invertir la matriz triangular y comprobar el producto.')
  sei(3,(a,b)=>[M([1,a,-1],[0,1,-b],[0,0,1]),M([1,-a,1-a*b],[0,1,b],[0,0,1])])

  parte('equazioni','Equazioni matriciali|Matrix equations|Ecuaciones matriciales',['equazioni-matriciali','proprieta-dell-inversa','inversa-unilaterale'])
  guida('Risolvere l’equazione con incognita a sinistra.|Solve the equation with the unknown on the left.|Resolver la ecuación con la incógnita a la izquierda.',
    [T`X${m(1,4,0,1)}=${m(2,7,3,8)}`,T`X=${m(2,7,3,8)}${m(1,-4,0,1)}`,T`X=${m(2,-1,3,-4)}`],
    'Moltiplicare entrambi i membri a destra per l’inversa del fattore che segue $X$. La prima colonna rimane invariata e la seconda diminuisce di quattro volte la prima.|Right-multiply both sides by the inverse of the factor following $X$. The first column stays fixed and four times it is subtracted from the second.|Multiplicar por la derecha ambos miembros por la inversa del factor que sigue a $X$. La primera columna queda fija y se resta cuatro veces de la segunda.')
  guida('Trovare tutte le inverse destre $X$.|Find all right inverses $X$.|Hallar todas las inversas por la derecha $X$.',
    [T`${M([3,-2])}X=I_1`,T`X=${v('u','v')},\quad 3u-2v=1`,T`X=${v('1+2t','1+3t')},\quad t\in\mathbb R`],
    'Il prodotto deve avere ordine uno, quindi servono due righe e una colonna. Scrivendo $v=1+3t$ si coprono tutti i reali e la condizione determina un solo $u$ per ogni scelta.|The product has order one, so two rows and one column are needed. Writing $v=1+3t$ covers all real numbers, and the condition determines one $u$ per choice.|El producto tiene orden uno, así que se necesitan dos filas y una columna. Al escribir $v=1+3t$ se cubren todos los reales y la condición determina un único $u$ por elección.')
  gruppo('Ricavare la colonna $X$.|Find the column $X$.|Hallar la columna $X$.')
  sei(1,(a,b)=>[T`${m(1,a,0,1)}X=${v(1,b)}`,v(1-a*b,b)])
  gruppo('Determinare $X$ moltiplicando a destra.|Find $X$ by right multiplication.|Hallar $X$ multiplicando por la derecha.')
  sei(2,(a,b)=>[T`X${m(1,0,a,1)}=${m(b,-1,0,b)}`,m(a+b,-1,-a*b,b)])
  gruppo('Scrivere tutte le soluzioni reali $X$.|Give all real solutions $X$.|Escribir todas las soluciones reales $X$.')
  sei(2,(a,b)=>[T`X${v(1,-a)}=${M([b])}`,T`X=${M([b+'+'+a+'t','t'])},\quad t\in\mathbb R`])
  gruppo('Isolare $X$ con due prodotti, rispettando l’ordine dei fattori.|Isolate $X$ with two products, respecting factor order.|Despejar $X$ con dos productos respetando el orden de los factores.')
  sei(3,(a,b)=>[T`${m(1,a,0,1)}X${m(1,0,-b,1)}=${m(0,1,2,-1)}`,m(-2*a+b*(1+a),1+a,2-b,-1)])
}
