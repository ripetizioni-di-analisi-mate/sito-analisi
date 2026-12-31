export default function ({parte,gruppo,es,guida}) {
  const T=String.raw
  let turno=0
  function sei(liv,f){
    const varianti=[[3,5,2,6,7,4],[6,2,7,4,3,5],[5,4,6,7,2,3],[7,6,3,2,4,5],[4,7,5,3,2,6]]
    const dati=varianti[turno++%varianti.length]
    dati.forEach((b,i)=>es(liv,...f(i+2,b,i)))
  }
  const M=(...rows)=>T`\begin{pmatrix}${rows.map(r=>r.join('&')).join(T`\\`)}\end{pmatrix}`
  const v=(...x)=>M(...x.map(t=>[t]))
  const fraz=(n,d)=>{
    const gcd=(a,b)=>b?gcd(b,a%b):a
    const g=gcd(Math.abs(n),Math.abs(d))*Math.sign(d)
    return g===d?String(n/g):(n*g<0?'-':'')+T`\frac{${Math.abs(n/g)}}{${d/g}}`
  }
  const coeff=(a,s)=>a===0?'':(a<0?'-':'')+(Math.abs(a)===1?'':Math.abs(a))+s
  const lin=(...r)=>r.map((a,i)=>coeff(a,['x','y','z','w'][i])).filter(Boolean).map((s,i)=>i&&!s.startsWith('-')?'+'+s:s).join('')||'0'
  const sistema=(...r)=>T`\begin{cases}${r.map(p=>lin(...p.slice(0,-1))+'='+p.at(-1)).join(T`\\`)}\end{cases}`
  const aug=(...r)=>T`\left(\begin{array}{${'c'.repeat(r[0].length-1)}|c}${r.map(x=>x.join('&')).join(T`\\`)}\end{array}\right)`
  const sol=(...s)=>T`(${s.join(',')})`
  const libero=T`,\quad t\in\mathbb R`
  const rango=n=>T`\operatorname{rk} A=${n}`

  parte('forma','Dalle equazioni alla matrice|From equations to matrices|De las ecuaciones a la matriz',['sistema-lineare','forma-matriciale','interpretazione-geometrica'])
  guida('Scrivere la forma matriciale nelle incognite $x,y,z$.|Write the matrix form in the unknowns $x,y,z$.|Escribir la forma matricial en las incógnitas $x,y,z$.',
    [sistema([3,0,-1,7],[0,2,1,-1]),T`A=${M([3,0,-1],[0,2,1])},\quad b=${v(7,-1)}`,T`A${v('x','y','z')}=b`],
    'Una riga corrisponde a un’equazione. Mantenere lo stesso ordine delle incognite e inserire zero per i termini assenti. I termini noti formano la colonna di destra.|Each row represents one equation. Keep the same variable order and use zero for absent terms. The constants form the right-hand column.|Cada fila corresponde a una ecuación. Mantener el orden de las incógnitas y escribir cero en los términos ausentes. Los términos independientes forman la columna derecha.')
  guida('Determinare la posizione reciproca delle due rette.|Determine the relative position of the two lines.|Determinar la posición relativa de las dos rectas.',
    [sistema([2,-3,4],[-6,9,5]),T`R_2\gets R_2+3R_1`,T`0=17,\quad S=\varnothing`],
    'I coefficienti della seconda equazione sono proporzionali a quelli della prima, ma la stessa proporzione non vale per i termini noti. La contraddizione mostra che le rette sono parallele distinte.|The coefficients in the second equation are proportional to those in the first, but the constants do not have the same ratio. The contradiction shows that the lines are distinct and parallel.|Los coeficientes de la segunda ecuación son proporcionales a los de la primera, pero los términos independientes no siguen la misma proporción. La contradicción muestra que las rectas son paralelas distintas.')
  gruppo('Scrivere la matrice completa nell’ordine $x,y,z$.|Write the augmented matrix in the order $x,y,z$.|Escribir la matriz ampliada en el orden $x,y,z$.')
  sei(1,(a,b,i)=>{const F=[[1,0,-a,b],[0,b,1,-2],[i-2,1,0,a]];return [sistema(...F),aug(...F)]})
  gruppo('Scrivere il sistema nelle incognite $x,y,z$ a partire dalla matrice completa.|Write the system in $x,y,z$ from the augmented matrix.|Escribir el sistema en $x,y,z$ a partir de la matriz ampliada.')
  sei(1,(a,b,i)=>{const F=[[a,-1,b,0],[1,i-1,0,-b]];return [aug(...F),sistema(...F)]})
  gruppo('Determinare $b$ affinché la colonna assegnata risolva $AX=b$.|Find $b$ so that the given column solves $AX=b$.|Hallar $b$ para que la columna dada resuelva $AX=b$.')
  sei(2,(a,b)=>[T`A=${M([a,1,-1],[b,-1,0])},\quad X=${v(1,-a,b)}`,T`b=${v(-b,a+b)}`])
  gruppo('Classificare le rette come incidenti, parallele distinte o coincidenti.|Classify the lines as intersecting, distinct parallel or coincident.|Clasificar las rectas como secantes, paralelas distintas o coincidentes.')
  sei(3,(a,b,i)=>[sistema([1,-a,b],[2,-2*a+(i%3===0?1:0),2*b+(i%3===1?1:0)]),
    [['incidenti','intersecting','secantes'],['parallele distinte','distinct parallel','paralelas distintas'],['coincidenti','coincident','coincidentes']][i%3].map(x=>T`\text{${x}}`)])

  parte('eliminazione','Eliminazione e sostituzione|Elimination and substitution|Eliminación y sustitución',['operazioni-elementari','sistemi-equivalenti','sistema-a-scala','metodo-di-gauss'])
  guida('Risolvere per sostituzione all’indietro.|Solve by back substitution.|Resolver por sustitución hacia atrás.',
    [sistema([1,2,-1,0],[0,1,-3,1],[0,0,2,4]),T`2z=4\implies z=2`,T`y=1+3z=7,\quad x=z-2y=-12`,T`(x,y,z)=(-12,7,2)`],
    'Partire dall’ultima equazione, che ha una sola incognita. Sostituire il valore di $z$ nella seconda e usare entrambi i valori nella prima.|Start with the last equation, which has just one unknown. Substitute $z$ into the second and use both values in the first.|Empezar por la última ecuación, que tiene una sola incógnita. Sustituir $z$ en la segunda y usar ambos valores en la primera.')
  guida('Risolvere con uno scambio di righe.|Solve using a row swap.|Resolver con un intercambio de filas.',
    [aug([0,2,1,4],[1,1,-1,3],[2,4,0,8]),T`R_1\leftrightarrow R_2,\quad R_3\gets R_3-2R_1`,aug([1,1,-1,3],[0,2,1,4],[0,2,2,2]),T`R_3\gets R_3-R_2\implies z=-2`,T`y=3,\quad x=3-y+z=-2`],
    'Lo scambio iniziale evita il pivot nullo. Dopo la prima eliminazione le ultime due righe hanno lo stesso coefficiente di $y$. Sottrarle isola l’ultima incognita e permette di risalire.|The initial swap avoids a zero pivot. After the first elimination the last two rows have equal coefficients of $y$. Subtraction isolates the last unknown and allows back substitution.|El intercambio inicial evita el pivote nulo. Tras la primera eliminación las últimas filas tienen el mismo coeficiente de $y$. La resta aísla la última incógnita y permite sustituir hacia atrás.')
  gruppo('Risolvere il sistema a scala e indicare $(x,y,z)$.|Solve the echelon system and give $(x,y,z)$.|Resolver el sistema escalonado e indicar $(x,y,z)$.')
  sei(1,(a,b,i)=>{const z=i-2,y=b-z;return [sistema([1,-a,1,3],[0,1,1,b],[0,0,2,2*z]),sol(3+a*y-z,y,z)]})
  gruppo('Eliminare $x$ dalle ultime due righe e scrivere la nuova matrice completa senza riscalare.|Eliminate $x$ from the last two rows and write the new augmented matrix without rescaling.|Eliminar $x$ de las últimas dos filas y escribir la nueva matriz ampliada sin reescalar.')
  sei(2,(a,b)=>[aug([1,a,1,-1],[2,1,b,0],[-b,0,a,2]),aug([1,a,1,-1],[0,1-2*a,b-2,2],[0,a*b,a+b,2-b])])
  gruppo('Risolvere per eliminazione e indicare $(x,y)$.|Solve by elimination and give $(x,y)$.|Resolver por eliminación e indicar $(x,y)$.')
  sei(2,(a,b)=>[sistema([1,a,b],[-1,b,a]),sol(b-a,1)])
  gruppo('Risolvere mediante Gauss, riportando la terna $(x,y,z)$.|Solve by Gaussian elimination and give $(x,y,z)$.|Resolver mediante Gauss e indicar la terna $(x,y,z)$.')
  sei(3,(a,b,i)=>{const x=i-2,y=a-b,z=1-i
    return [sistema([0,1,2,y+2*z],[1,a,0,x+a*y],[2,2*a+1,b+2,2*x+(2*a+1)*y+(b+2)*z]),sol(x,y,z)]})

  parte('rango','Rango e colonne pivot|Rank and pivot columns|Rango y columnas pivote',['rango','rango-e-riduzione-a-scala','minore'])
  guida('Determinare il rango riducendo a scala.|Determine the rank by echelon reduction.|Determinar el rango por reducción escalonada.',
    [T`A=${M([1,1,-2],[2,3,-1],[-1,0,5])}`,T`R_2\gets R_2-2R_1,\quad R_3\gets R_3+R_1`,M([1,1,-2],[0,1,3],[0,1,3]),T`R_3\gets R_3-R_2,\quad ${rango(2)}`],
    'Le operazioni elementari preservano il rango. Dopo il primo passo le ultime due righe coincidono. Eliminata la ripetizione, restano due pivot.|Elementary operations preserve rank. After the first step the last two rows agree. Eliminating the repeated row leaves two pivots.|Las operaciones elementales conservan el rango. Tras el primer paso coinciden las dos últimas filas. Al eliminar la repetición quedan dos pivotes.')
  guida('Trovare $h$ per cui il rango vale uno.|Find $h$ giving rank one.|Hallar $h$ para que el rango sea uno.',
    [T`A=${M([2,-1,3],[-6,3,'h'])}`,T`R_2\gets R_2+3R_1=(0,0,h+9)`,T`\operatorname{rk} A=1\iff h=-9`],
    'La prima riga è sempre non nulla. Per avere un solo pivot, la seconda riga deve annullarsi completamente dopo l’eliminazione.|The first row is always nonzero. To have only one pivot, the second row must vanish completely after elimination.|La primera fila siempre es no nula. Para tener un solo pivote, la segunda fila debe anularse por completo tras la eliminación.')
  gruppo('Leggere il rango della matrice a scala.|Read off the rank of the echelon matrix.|Leer el rango de la matriz escalonada.')
  sei(1,(a,b,i)=>[T`A=${M([a,0,1,-b],[0,i%3,1,2],[0,0,0,i%2])}`,rango(2+i%2)])
  gruppo('Calcolare il rango e indicare le colonne pivot senza scambiare colonne.|Find the rank and pivot columns without column swaps.|Calcular el rango e indicar las columnas pivote sin intercambiar columnas.')
  sei(2,(a,b,i)=>[T`A=${M([1,a,b],[2,2*a+i%2,2*b+1],[-1,-a+i%2,1-b])}`,T`${rango(2)},\quad j_1=1,\quad j_2=${3-i%2}`])
  gruppo('Trovare $t$ per cui la matrice ha rango uno.|Find $t$ giving a matrix of rank one.|Hallar $t$ para que la matriz tenga rango uno.')
  sei(2,(a,b)=>[T`A=${M([1,b,-a],[-a,'t',a*a])}`,T`t=-${a*b}`])
  gruppo('Determinare il rango per ogni valore reale di $t$.|Determine the rank for every real $t$.|Determinar el rango para cada valor real de $t$.')
  sei(3,(a,b)=>[T`A=${M([1,a,1],[0,1,b],[1,a+1,'t'])}`,T`\operatorname{rk} A=\begin{cases}2&t=${b+1}\\3&t\ne ${b+1}\end{cases}`])


  parte('orlati','Minori e orlati|Minors and bordered minors|Menores y orlados',['minore','orlato','teorema-degli-orlati'])
  guida('Bordare il minore formato dalle prime due righe e colonne e ricavare il rango.|Border the minor in the first two rows and columns and find the rank.|Orlar el menor de las dos primeras filas y columnas y hallar el rango.',
    [T`A=${M([1,0,2,-1],[0,1,1,3],[2,-1,3,-5])}`,T`M_{12,12}=1,\quad R_3\gets R_3-2R_1+R_2`,T`R_3=(0,0,0,0),\quad M_{123,123}=M_{123,124}=0`,rango(2)],
    'Il minore iniziale è non nullo. Si può aggiungere solo la terza riga, scegliendo la terza o la quarta colonna. Entrambi gli orlati si annullano, dunque il rango è due.|The starting minor is nonzero. Only the third row can be added, with either column three or column four. Both bordered minors vanish, so the rank is two.|El menor inicial no es nulo. Solo se puede añadir la tercera fila junto con la tercera o cuarta columna. Ambos orlados se anulan, por lo que el rango es dos.')
  guida('Usare gli orlati dell’elemento in alto a sinistra.|Use the bordered minors of the top left entry.|Usar los orlados de la entrada superior izquierda.',
    [T`A=${M([2,4,1],[-1,-2,3])}`,T`M_{12,12}=-4+4=0`,T`M_{12,13}=6+1=7,\quad ${rango(2)}`],
    'Il primo orlato nullo non basta per dedurre il rango uno. Il secondo è non nullo e realizza il massimo ordine consentito dalle due righe.|The first zero bordered minor does not establish rank one. The second is nonzero and has the largest order allowed by the two rows.|El primer orlado nulo no basta para deducir rango uno. El segundo no es nulo y alcanza el máximo orden permitido por las dos filas.')
  gruppo('Calcolare il minore formato dalle righe $I$ e dalle colonne $J$ nell’ordine indicato.|Compute the minor on rows $I$ and columns $J$ in the given order.|Calcular el menor formado por las filas $I$ y las columnas $J$ en el orden indicado.')
  sei(1,(a,b,i)=>[T`A=${M([1,a,b],[-1,2,3],[i,1,-a])},\quad I=(1,3),\quad J=(2,3)`,-a*a-b])
  gruppo('Calcolare i due orlati di $a_{11}$ aggiungendo prima la colonna due e poi la tre, separatamente.|Compute the two bordered minors of $a_{11}$ by adding columns two and three separately, in that order.|Calcular los dos orlados de $a_{11}$ añadiendo por separado las columnas dos y tres en ese orden.')
  sei(2,(a,b,i)=>[T`A=${M([1,a,-b],[2,i,3])}`,T`${i-2*a},\quad ${3+2*b}`])
  gruppo('Quanti orlati di ordine tre ha un dato minore di ordine due in $A$? Contare le scelte di righe e colonne.|How many order-three borders does a fixed order-two minor in $A$ have? Count choices of rows and columns.|¿Cuántos orlados de orden tres tiene un menor fijo de orden dos de $A$? Contar las elecciones de filas y columnas.')
  sei(2,(a,b)=>[T`A\in\mathbb R^{${a+1}\times ${b+1}}`,(a-1)*(b-1)])
  gruppo('Trovare $u,v$ affinché si annullino tutti gli orlati del minore principale iniziale di ordine due. Indicare il rango.|Find $u,v$ making every border of the leading order-two minor zero. Give the rank.|Hallar $u,v$ para anular todos los orlados del menor principal inicial de orden dos. Indicar el rango.')
  sei(3,(a,b)=>[T`A=${M([1,0,a,1],[0,1,-1,b],[b,2,'u','v'])}`,T`u=${a*b-2},\quad v=${3*b},\quad ${rango(2)}`])

  parte('compatibilita','Compatibilità e incognite libere|Consistency and free variables|Compatibilidad e incógnitas libres',['rouche-capelli','incognite-libere','sistemi-sovradeterminati'])
  guida('Classificare il sistema in tre incognite dalla matrice completa.|Classify the three-variable system from its augmented matrix.|Clasificar el sistema de tres incógnitas a partir de su matriz ampliada.',
    [aug([1,0,3,-1],[0,1,2,4],[0,0,0,0]),T`\operatorname{rk} A=\operatorname{rk}(A\mid b)=2,\quad 3-2=1`,T`z=t,\quad (x,y,z)=(-1-3t,4-2t,t)${libero}`],
    'I ranghi coincidono, quindi ci sono soluzioni. Le prime due colonne hanno pivot. La terza incognita è libera e, fissato il suo valore, le altre due sono determinate.|The ranks agree, so solutions exist. The first two columns contain pivots. The third variable is free and fixing its value determines the other two.|Los rangos coinciden y hay soluciones. Las dos primeras columnas tienen pivotes. La tercera incógnita es libre y al fijarla se determinan las otras dos.')
  guida('Controllare la compatibilità del sistema sovradeterminato.|Check the overdetermined system for consistency.|Comprobar la compatibilidad del sistema sobredeterminado.',
    [sistema([1,1,3],[1,-1,1],[2,1,7]),T`2x=4,\quad x=2,\quad y=1`,T`2\cdot2+1=5\ne7`,T`\operatorname{rk} A=2,\quad \operatorname{rk}(A\mid b)=3,\quad S=\varnothing`],
    'Le prime due equazioni indipendenti danno una sola coppia candidata. La terza la esclude. Si ottiene un pivot aggiuntivo nella colonna dei termini noti.|The first two independent equations give just one candidate pair. The third excludes it. This gives an extra pivot in the column of constants.|Las dos primeras ecuaciones independientes dan una sola pareja candidata. La tercera la excluye. Aparece un pivote adicional en la columna de términos independientes.')
  gruppo('Indicare il numero di incognite libere di un sistema compatibile con $n$ incognite.|Give the number of free variables in a consistent system with $n$ unknowns.|Indicar el número de variables libres de un sistema compatible con $n$ incógnitas.')
  sei(1,(a,b)=>[T`n=${a+b},\quad ${rango(a)}`,b])
  gruppo('Determinare i ranghi della matrice dei coefficienti e della matrice completa, poi dire se il sistema è compatibile.|Find the coefficient and augmented ranks, then decide whether the system is consistent.|Hallar los rangos de la matriz de coeficientes y de la ampliada, y decidir si el sistema es compatible.')
  sei(2,(a,b,i)=>[aug([1,0,-a,b],[0,1,3,2],[2,-1,-2*a-3,2*b-2+i%2]),T`(2,${2+i%2}),\quad S${i%2?'=':T`\ne`}\varnothing`])
  gruppo('Trovare $k$ affinché il sistema sia compatibile e indicare la soluzione.|Find $k$ making the system consistent and give the solution.|Hallar $k$ para que el sistema sea compatible e indicar la solución.')
  sei(2,(a,b)=>[sistema([1,1,a+b],[1,-1,a-b],[a,2,'k']),T`k=${a*a+2*b},\quad (x,y)=(${a},${b})`])
  gruppo('Determinare tutte le soluzioni della matrice completa nell’ordine $x,y,z,w$ usando due parametri reali.|Find all solutions from the augmented matrix in the order $x,y,z,w$ using two real parameters.|Hallar todas las soluciones a partir de la matriz ampliada en el orden $x,y,z,w$ usando dos parámetros reales.')
  sei(3,(a,b,i)=>[aug([1,a,2,0,i],[0,0,1,-b,1],[2,2*a,3,b,2*i-1]),T`(${i-2}-${a}s-${2*b}t,s,1+${b}t,t),\quad s,t\in\mathbb R`])

  parte('cramer','Regola di Cramer|Cramer’s rule|Regla de Cramer',['regola-di-cramer','sistema-compatibile'])
  guida('Risolvere con Cramer.|Solve by Cramer’s rule.|Resolver por Cramer.',
    [sistema([3,-1,5],[2,4,8]),T`D=3\cdot4+2=14`,T`D_x=5\cdot4+8=28,\quad D_y=3\cdot8-2\cdot5=14`,T`x=\frac{28}{14}=2,\quad y=\frac{14}{14}=1`],
    'Il determinante dei coefficienti è diverso da zero. Sostituire a turno la prima e la seconda colonna con i termini noti. Dividere entrambi i determinanti così ottenuti per quello iniziale.|The coefficient determinant is nonzero. Replace the first and then the second column separately by the constants. Divide each resulting determinant by the original one.|El determinante de los coeficientes es no nulo. Sustituir por separado la primera y la segunda columna por los términos independientes. Dividir cada determinante obtenido entre el inicial.')
  guida('Ricavare solo $z$ con Cramer.|Use Cramer’s rule to find only $z$.|Obtener solo $z$ con Cramer.',
    [sistema([1,2,0,3],[0,1,1,0],[2,4,3,9]),T`R_3\gets R_3-2R_1,\quad D=1\cdot1\cdot3=3`,T`D_z=\det ${M([1,2,3],[0,1,0],[2,4,9])}=3`,T`z=\frac{D_z}{D}=1`],
    'Sostituire solo la terza colonna. La stessa sottrazione di righe rende triangolari entrambe le matrici senza cambiare i determinanti. Il denominatore non nullo autorizza il rapporto.|Replace only the third column. The same row subtraction makes both matrices triangular without changing either determinant. The nonzero denominator permits division.|Sustituir solo la tercera columna. La misma resta de filas hace triangulares ambas matrices sin alterar sus determinantes. El denominador no nulo permite dividir.')
  gruppo('Calcolare il determinante $D$ dei coefficienti e stabilire se si applica Cramer.|Compute the coefficient determinant $D$ and decide if Cramer’s rule applies.|Calcular el determinante $D$ de los coeficientes y decidir si se aplica Cramer.')
  sei(1,(a,b,i)=>[sistema([1,-a,b],[2,-2*a+i%3,1]),(i%3?['sì','yes','sí']:['no','no','no']).map(x=>T`D=${i%3},\quad\text{${x}}`)])
  gruppo('Calcolare $D_x,D_y$ sostituendo una colonna per volta.|Compute $D_x,D_y$ by replacing one column at a time.|Calcular $D_x,D_y$ sustituyendo una columna cada vez.')
  sei(2,(a,b,i)=>[sistema([a,1,i],[-1,b,2]),T`D_x=${i*b-2},\quad D_y=${2*a+i}`])
  gruppo('Ricavare $(x,y)$ con Cramer.|Find $(x,y)$ by Cramer’s rule.|Obtener $(x,y)$ por Cramer.')
  sei(2,(a,b)=>[sistema([a,-1,3],[1,b,-2]),sol(fraz(3*b-2,a*b+1),fraz(-2*a-3,a*b+1))])
  gruppo('Calcolare soltanto $y$ usando Cramer.|Compute only $y$ by Cramer’s rule.|Calcular solo $y$ por Cramer.')
  sei(3,(a,b,i)=>[sistema([1,1,0,a],[0,b,1,2],[1,0,1,i]),T`y=${fraz(a+2-i,b+1)}`])


  parte('omogenei','Soluzioni omogenee e soluzioni particolari|Homogeneous and particular solutions|Soluciones homogéneas y particulares',['sistema-omogeneo','soluzioni-non-banali','spazio-delle-soluzioni-omogenee','struttura-delle-soluzioni'])
  guida('Descrivere lo spazio delle soluzioni.|Describe the solution space.|Describir el espacio de soluciones.',
    [sistema([1,-3,1,0],[0,2,1,0]),T`y=t,\quad z=-2t,\quad x=3t+2t=5t`,T`(x,y,z)=t(5,1,-2)${libero}`],
    'Scegliere la seconda incognita come parametro per evitare frazioni. Dalla seconda equazione si ricava $z$ e dalla prima $x$. Il vettore non nullo ottenuto genera la retta delle soluzioni.|Use the second unknown as parameter to avoid fractions. The second equation gives $z$ and the first gives $x$. The resulting nonzero vector spans the line of solutions.|Elegir la segunda incógnita como parámetro para evitar fracciones. La segunda ecuación da $z$ y la primera da $x$. El vector no nulo obtenido genera la recta de soluciones.')
  guida('Separare una soluzione particolare dalla parte omogenea.|Separate a particular solution from the homogeneous part.|Separar una solución particular de la parte homogénea.',
    [sistema([1,1,0,3],[0,1,-2,-1]),T`z=t,\quad y=2t-1,\quad x=4-2t`,T`(x,y,z)=(4,-1,0)+t(-2,2,1)${libero}`],
    'Con parametro zero si ottiene una soluzione particolare. Sottraendola da ogni altra soluzione si annullano i termini noti, lasciando i multipli del vettore che risolve il sistema omogeneo.|Setting the parameter to zero gives a particular solution. Subtracting it from any other solution cancels the constants and leaves multiples of a vector solving the homogeneous system.|El parámetro cero da una solución particular. Al restarla de cualquier otra solución se anulan los términos independientes y quedan múltiplos de un vector que resuelve el sistema homogéneo.')
  gruppo('Determinare la dimensione dello spazio delle soluzioni omogenee.|Determine the dimension of the homogeneous solution space.|Determinar la dimensión del espacio de soluciones homogéneas.')
  sei(1,(a,b)=>[T`AX=0,\quad A\in\mathbb R^{${a+1}\times ${a+b}},\quad ${rango(a)}`,b])
  gruppo('Trovare $h$ per cui esistono soluzioni non banali e indicarne una.|Find $h$ allowing nontrivial solutions and give one.|Hallar $h$ para que existan soluciones no triviales e indicar una.')
  sei(2,(a,b)=>[T`${M([a,1],[b,'h'])}${v('x','y')}=0`,T`h=${fraz(b,a)},\quad (1,-${a})`])
  gruppo('Descrivere tutte le soluzioni del sistema omogeneo nell’ordine $x,y,z$.|Describe all solutions of the homogeneous system in the order $x,y,z$.|Describir todas las soluciones del sistema homogéneo en el orden $x,y,z$.')
  sei(2,(a,b)=>[sistema([1,a,2,0],[0,1,-b,0]),T`t(${-a*b-2},${b},1)${libero}`])
  gruppo('Scrivere le soluzioni come somma di una soluzione particolare e di una omogenea, nell’ordine $x,y,z$.|Write all solutions as a particular solution plus a homogeneous solution in the order $x,y,z$.|Escribir las soluciones como suma de una particular y una homogénea en el orden $x,y,z$.')
  sei(3,(a,b,i)=>[sistema([1,-a,1,b],[1,1-a,3,b+i]),T`(${b+a*i},${i},0)+t(${-2*a-1},-2,1)${libero}`])

  parte('discussione','Sistemi con parametro reale|Systems with a real parameter|Sistemas con un parámetro real',['discussione-con-parametro','rouche-capelli','sistemi-sovradeterminati'])
  guida('Discutere e risolvere al variare di $k$.|Classify and solve as $k$ varies.|Discutir y resolver según $k$.',
    [aug([1,2,5],[3,'k',15]),T`R_2\gets R_2-3R_1\implies(k-6)y=0`,T`k\ne6\implies y=0,\quad x=5`,T`k=6\implies (x,y)=(5-2t,t)${libero}`],
    'Separare il valore che annulla il secondo pivot prima di dividere. Nel caso eccezionale si ha un’identità e la prima equazione lascia una variabile libera.|Separate the value making the second pivot zero before dividing. In that exceptional case the second equation is an identity and the first leaves one variable free.|Separar el valor que anula el segundo pivote antes de dividir. En ese caso excepcional se tiene una identidad y la primera ecuación deja una variable libre.')
  guida('Determinare i valori di compatibilità e le soluzioni.|Find the parameter values giving consistency and the corresponding solutions.|Hallar los valores de compatibilidad y las soluciones.',
    [aug([1,1,4],[0,1,'k'],[2,1,3]),T`y=k,\quad x=4-k`,T`2(4-k)+k=3\implies k=5`,T`(x,y)=(-1,5)`],
    'Le prime due equazioni danno una coppia per ogni parametro. La terza è un vincolo ulteriore che seleziona l’unico parametro compatibile.|The first two equations give one pair for each parameter. The third is an additional condition selecting the only consistent parameter value.|Las dos primeras ecuaciones dan una pareja para cada parámetro. La tercera es una condición adicional que selecciona el único valor compatible.')
  gruppo('Indicare per quali $k$ la matrice completa descrive un sistema con soluzione unica.|Give the values of $k$ for which the augmented matrix represents a system with a unique solution.|Indicar para qué valores de $k$ la matriz ampliada representa un sistema con solución única.')
  sei(1,(a,b)=>[aug([1,b,1],[0,'k-'+a,b]),T`k\ne ${a}`])
  gruppo('Trovare l’unico $k$ che rende incompatibile il sistema.|Find the only $k$ making the system inconsistent.|Hallar el único $k$ que hace incompatible el sistema.')
  sei(2,(a,b)=>[aug([1,-a,2],[b,'k',1]),T`k=-${a*b}`])
  gruppo('Risolvere nei casi di soluzione unica e di infinite soluzioni, distinguendo i valori di $k$.|Solve for both the unique and infinite solution cases, specifying the values of $k$.|Resolver en los casos de solución única e infinitas soluciones, indicando los valores de $k$.')
  sei(2,(a,b)=>[aug([1,a,b],[-2,'k',-2*b]),T`\begin{aligned}k\ne -${2*a}&:\ (${b},0)\\k=-${2*a}&:\ (${b}-${a}t,t)${libero}\end{aligned}`])
  gruppo('Classificare i sistemi per numero di soluzioni. Indicare i valori di $k$ per ciascun caso.|Classify the systems by number of solutions. Give the values of $k$ in each case.|Clasificar los sistemas por número de soluciones. Indicar los valores de $k$ en cada caso.')
  sei(3,(a,b)=>[aug(['k-'+a,1,0,1],[0,'k+'+b,0,0],[0,0,1,a]),T`\#S=\begin{cases}0&k=${a}\\\infty&k=-${b}\\1&k\notin\{-${b},${a}\}\end{cases}`])
}
