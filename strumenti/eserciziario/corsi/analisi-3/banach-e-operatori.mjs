// I coefficienti delle terne variano separatamente per distinguere i punti di massimo.
export default function ({ parte, gruppo, es, guida }) {
  const T = String.raw;
  const sette = f => [2,3,4,5,6,7,8].forEach((a,i) => f(a,[5,2,7,4,3,6,9][i],i));
  const fraz = (a,b) => {
    const mcd = (a,b) => b ? mcd(b,a%b) : a;
    const d = mcd(Math.abs(a),b);
    return b===d ? String(a/d) : (a<0?'-':'') + T`\frac{${Math.abs(a)/d}}{${b/d}}`;
  };
  const pot = (a,p) => p===1 ? a : T`${a}^{${p}}`;

  parte('norme-e-limiti','Norme, troncamenti e completezza|Norms, truncations and completeness|Normas, truncamientos y completitud',['banach']);
  guida(T`Calcolare la distanza in norma uniforme.|Find the distance in the uniform norm.|Calcular la distancia en la norma uniforme.`,
    [T`f(x)=x^2,\quad g(x)=3x,\quad 0\le x\le 1`, T`|f-g|=3x-x^2`, T`3-2x\ge 1`, T`\|f-g\|_\infty=3-1=2`],
    'La differenza è negativa per $x>0$. Il suo modulo ha derivata positiva, quindi assume il massimo in $1$.|The difference is negative for $x>0$. Its absolute value has positive derivative, so the maximum occurs at $1$.|La diferencia es negativa para $x>0$. Su valor absoluto tiene derivada positiva, por lo que alcanza el máximo en $1$.');
  guida(T`Calcolare la distanza dal troncamento alle prime $N$ coordinate in $\ell^2$, con indici da $1$.|Find the distance to the truncation to the first $N$ coordinates in $\ell^2$, with indices starting at $1$.|Calcular la distancia al truncamiento a las primeras $N$ coordenadas en $\ell^2$, con índices desde $1$.`,
    [T`x_k=4^{-k}`,T`\|x-P_Nx\|_2^2=\sum_{k>N}16^{-k}`,T`=\frac{16^{-N-1}}{1-\frac1{16}}=\frac{16^{-N}}{15}`,T`\|x-P_Nx\|_2=\frac{4^{-N}}{\sqrt{15}}`],
    T`Le prime $N$ differenze sono nulle. Si somma la serie geometrica dei quadrati a partire da $N+1$ e si estrae la radice per ottenere la norma.|The first $N$ differences vanish. Sum the geometric series of squares starting at $N+1$ and take the square root to obtain the norm.|Las primeras $N$ diferencias se anulan. Se suma la serie geométrica de los cuadrados desde $N+1$ y se extrae la raíz para obtener la norma.`);
  gruppo(T`Calcolare le tre norme $\|v\|_1,\|v\|_2,\|v\|_\infty$.|Compute the three norms $\|v\|_1,\|v\|_2,\|v\|_\infty$.|Calcular las tres normas $\|v\|_1,\|v\|_2,\|v\|_\infty$.`);
  sette((a,b,i)=>es(1,T`v=(-${a},${b},-${i+1})`,T`${a+b+i+1},\quad\sqrt{${a*a+b*b+(i+1)**2}},\quad ${Math.max(a,b,i+1)}`));
  gruppo(T`Calcolare la norma uniforme della differenza su $[0,1]$.|Compute the uniform norm of the difference on $[0,1]$.|Calcular la norma uniforme de la diferencia en $[0,1]$.`);
  sette((a,b)=>es(2,T`f(x)=${b}x,\quad g(x)=${b}x^{${a}}`,T`${fraz(b*(a-1),a)}\cdot ${a}^{-${fraz(1,a-1)}}`));
  gruppo(T`Sia $P_N$ il troncamento alle prime $N$ coordinate. Calcolare $\|x-P_Nx\|_p$ per $k\ge1$.|Let $P_N$ truncate to the first $N$ coordinates. Find $\|x-P_Nx\|_p$ for indices $k\ge1$.|Sea $P_N$ el truncamiento a las primeras $N$ coordenadas. Calcular $\|x-P_Nx\|_p$ para índices $k\ge1$.`);
  sette((a,b,i)=>{const p=1+(i%3); es(3,T`x_k=${b}(-${a})^{-k},\quad p=${p}`,T`\frac{${b}}{${a}^{N}\cdot ${p===1?a-1:T`\sqrt[${p}]{${a**p-1}}`}}`)});

  parte('norme-operatori','Norme di matrici e operatori integrali|Matrix norms and integral operators|Normas de matrices y operadores integrales',['operatori']);
  guida(T`Calcolare la norma indotta da $\|\cdot\|_\infty$.|Compute the norm induced by $\|\cdot\|_\infty$.|Calcular la norma inducida por $\|\cdot\|_\infty$.`,
    [T`A=\begin{pmatrix}2&-5\\-4&1\end{pmatrix}`,T`\|Av\|_\infty\le\max(2+5,4+1)\|v\|_\infty`,T`A(1,-1)^t=(7,-5)^t`,T`\|A\|_\infty=7`],
    'La disuguaglianza triangolare dà una stima per ogni riga. I segni del vettore unitario scelto fanno sommare i moduli nella prima riga, quindi la stima è esatta.|The triangle inequality gives a bound for each row. The signs of the chosen unit vector make the absolute values add in the first row, so the bound is sharp.|La desigualdad triangular da una cota para cada fila. Los signos del vector unitario elegido hacen que se sumen los valores absolutos de la primera fila, por lo que la cota es exacta.');
  const sup = T`Calcolare la norma di $T$ su $C([0,1])$ con la norma uniforme.|Find the norm of $T$ on $C([0,1])$ with the uniform norm.|Calcular la norma de $T$ en $C([0,1])$ con la norma uniforme.`;
  guida(sup,[T`Tf(x)=\int_0^x(2x+t)f(t)\,dt`,T`|Tf(x)|\le\|f\|_\infty\left(2x^2+\frac{x^2}{2}\right)`,T`(T1)(1)=\int_0^1(2+t)\,dt=\frac52`,T`\|T\|=\frac52`],
    'Il nucleo è non negativo. Si può quindi maggiorare il modulo del dato con la sua norma e integrare. L’immagine della funzione costante uno raggiunge la maggiorazione in $x=1$.|The kernel is nonnegative. We can bound the absolute value of the input by its norm and integrate. The image of the constant function one attains the upper bound at $x=1$.|El núcleo es no negativo. Se puede acotar el valor absoluto del dato por su norma e integrar. La imagen de la función constante uno alcanza la cota en $x=1$.');
  gruppo(T`Calcolare le norme indotte $\|A\|_1$ e $\|A\|_\infty$, in questo ordine.|Find the induced norms $\|A\|_1$ and $\|A\|_\infty$, in that order.|Calcular las normas inducidas $\|A\|_1$ y $\|A\|_\infty$, en ese orden.`);
  sette((a,b,i)=>es(1,T`A=\begin{pmatrix}${a}&-${b}\\-${i+3}&${9-i}\end{pmatrix}`,T`${Math.max(a+i+3,b+9-i)},\qquad ${Math.max(a+b,12)}`));
  gruppo(sup);
  sette((a,b)=>es(2,T`Tf(x)=x^{${a}}(1-x^{${a}})\cdot ${b+1}f(x)`,fraz(b+1,4)));
  gruppo(sup);
  sette((a,b)=>es(3,T`Tf(x)=\int_0^x(x^{${a}}+${b}t^{${b}})f(t)\,dt`,fraz(2*b+1,b+1)));

  parte('funzionali','Funzionali e dualità|Functionals and duality|Funcionales y dualidad',['duale','hahn-banach']);
  const dual = T`Calcolare la norma di $F$ sullo spazio indicato.|Find the norm of $F$ on the given space.|Calcular la norma de $F$ en el espacio indicado.`;
  guida(dual,[T`F(x,y,z)=2x-6y+3z`,T`X=(\mathbb R^3,\|\cdot\|_1)`,T`|F(v)|\le 6(|x|+|y|+|z|)`,T`F(0,-1,0)=6,\quad\|F\|=6`],
    T`Ogni coefficiente ha modulo al più sei. Il vettore opposto al secondo vettore della base canonica ha norma uno e realizza la stima.|Every coefficient has absolute value at most six. The negative of the second standard basis vector has norm one and attains the bound.|Cada coeficiente tiene valor absoluto a lo sumo seis. El opuesto del segundo vector de la base canónica tiene norma uno y alcanza la cota.`);
  guida(dual,[T`F(f)=\int_0^1(2t-1)f(t)\,dt,\quad X=L^2(0,1)`,T`g(t)=2t-1,\quad |F(f)|\le\|f\|_2\|g\|_2`,T`\|g\|_2^2=\frac43-2+1=\frac13`,T`\|F\|=\frac1{\sqrt3}`],
    T`Si applica la disuguaglianza di Cauchy-Schwarz al prodotto integrato. Per $f=g$ vale l’uguaglianza, quindi la norma del funzionale coincide con quella di $g$.|Apply the Cauchy–Schwarz inequality to the integral of the product. Equality holds for $f=g$, so the functional has the same norm as $g$.|Se aplica la desigualdad de Cauchy-Schwarz a la integral del producto. Para $f=g$ se alcanza la igualdad, de modo que la norma del funcional coincide con la de $g$.`);
  gruppo(dual);
  sette((a,b,i)=>{const p=['1','2',T`\infty`][i%3]; es(1,T`X=\ell^{${p}},\quad F(x)=${a}x_2-${b}x_5`,[Math.max(a,b),T`\sqrt{${a*a+b*b}}`,a+b][i%3])});
  gruppo(dual);
  sette((a,b)=>es(2,T`X=L^2(0,1),\quad F(f)=\int_0^1(${a}t^{${b}}-1)f(t)\,dt`,T`\sqrt{${fraz(a*a*(b+1)-2*a*(2*b+1)+(2*b+1)*(b+1),(2*b+1)*(b+1))}}`));
  gruppo(T`In $\mathbb R^2$ euclideo trovare l’estensione lineare di norma minima dal sottospazio generato da $v$.|In Euclidean $\mathbb R^2$, find the minimum-norm linear extension from the span of $v$.|En $\mathbb R^2$ euclídeo, hallar la extensión lineal de norma mínima desde el subespacio generado por $v$.`);
  sette((a,b)=>es(3,T`v=(${a},-${b}),\quad F(v)=${a+b}`,T`\widetilde F(x,y)=${fraz(a+b,a*a+b*b)}(${a}x-${b}y)`));


  parte('iterazioni','Punto fisso e stime di errore|Fixed points and error bounds|Punto fijo y cotas de error',['punto-fisso']);
  const pf = T`Trovare il punto fisso reale di $T$.|Find the real fixed point of $T$.|Hallar el punto fijo real de $T$.`;
  guida(pf,[T`T(x)=5-\frac{2x}3`,T`|T(x)-T(y)|=\frac23|x-y|`,T`3x=15-2x,\quad 5x=15`,T`x_*=3`],
    T`La costante di Lipschitz è minore di uno e la retta è completa. Il punto fisso è quindi unico e si ottiene imponendo $x=T(x)$.|The Lipschitz constant is less than one and the real line is complete. Hence the fixed point is unique and is found by solving $x=T(x)$.|La constante de Lipschitz es menor que uno y la recta real es completa. Por tanto, el punto fijo es único y se obtiene imponiendo $x=T(x)$.`);
  const post = T`Per iterate successive di una contrazione di costante $q$ trovare l’intervallo centrato in $x_n$ dato dalla stima a posteriori.|For successive iterates of a contraction with constant $q$, find the interval centred at $x_n$ given by the a posteriori bound.|Para iteraciones sucesivas de una contracción de constante $q$, hallar el intervalo centrado en $x_n$ que da la cota a posteriori.`;
  guida(post,[T`q=\frac25,\quad x_{n-1}=12,\quad x_n=9`,T`|x_*-9|\le\frac{q}{1-q}|9-12|`,T`=\frac23\cdot 3=2`,T`x_*\in[7,11]`],
    T`Gli incrementi successivi sono maggiorati da una progressione geometrica di ragione $q$. La somma a partire dal primo incremento ancora da compiere dà il raggio dell’intervallo.|The subsequent increments are bounded by a geometric progression with ratio $q$. The sum starting at the first remaining increment gives the radius of the interval.|Los incrementos siguientes están acotados por una progresión geométrica de razón $q$. La suma desde el primer incremento pendiente da el radio del intervalo.`);
  gruppo(pf);
  sette((a,b)=>es(1,T`T(x)=${b}-\frac{x}{${a}}`,fraz(a*b,a+1)));
  gruppo(post);
  sette((a,b)=>es(2,T`q=\frac{${a}}{${a+1}},\quad x_{n-1}=${2*b},\quad x_n=${b}`,T`[${b-a*b},${b+a*b}]`));
  gruppo(T`La funzione $T$ agisce su $[0,\infty)$. Trovare la costante di Lipschitz ottimale e il punto fisso.|The map $T$ acts on $[0,\infty)$. Find the optimal Lipschitz constant and the fixed point.|La aplicación $T$ actúa en $[0,\infty)$. Hallar la constante de Lipschitz óptima y el punto fijo.`);
  sette((a,b)=>es(3,T`T(x)=\frac{${b}}{x+${a+2}}`,T`q=${fraz(b,(a+2)**2)},\quad x_*=\frac{\sqrt{${(a+2)**2+4*b}}-${a+2}}2`));

  parte('serie-neumann','Inversi e serie di Neumann|Inverses and Neumann series|Inversas y series de Neumann',['neumann','teoremi-banach']);
  const inv = T`Determinare $(I-A)^{-1}$.|Determine $(I-A)^{-1}$.|Determinar $(I-A)^{-1}$.`;
  guida(inv,[T`A=\begin{pmatrix}0&2&1\\0&0&-3\\0&0&0\end{pmatrix}`,T`A^2=-6E_{13},\quad A^3=0`,T`(I-A)(I+A+A^2)=I-A^3=I`,T`(I-A)^{-1}=\begin{pmatrix}1&2&-5\\0&1&-3\\0&0&1\end{pmatrix}`],
    T`La matrice $E_{13}$ ha un solo elemento non nullo, pari a uno in posizione $(1,3)$. Poiché il cubo di $A$ è nullo, la serie termina al termine quadratico.|The only nonzero entry of $E_{13}$ is a one in position $(1,3)$. Since the cube of $A$ vanishes, the series ends at the quadratic term.|La matriz $E_{13}$ solo tiene una entrada no nula, un uno en la posición $(1,3)$. Como el cubo de $A$ se anula, la serie termina en el término cuadrático.`);
  const rem = T`Usare la serie geometrica per maggiorare la norma dell’errore dopo la somma da $0$ a $N$ della serie di Neumann di $A$ su uno spazio di Banach.|Use a geometric series to bound the norm of the error after summing terms $0$ through $N$ of the Neumann series for $A$ on a Banach space.|Usar la serie geométrica para acotar la norma del error al sumar desde $0$ hasta $N$ la serie de Neumann de $A$ en un espacio de Banach.`;
  guida(rem,[T`\|A\|=\frac14,\quad N=2`,T`R_2=\sum_{k=3}^\infty A^k`,T`\|R_2\|\le\sum_{k=3}^\infty 4^{-k}`,T`=\frac{4^{-3}}{1-\frac14}=\frac1{48}`],
    T`La prima potenza omessa è la terza. Per la submoltiplicatività ogni termine ha norma al più $\|A\|^k$ e si può sommare la maggiorante poiché $\|A\|<1$.|The first omitted power is the third. Submultiplicativity bounds each norm by $\|A\|^k$, and the majorant can be summed because $\|A\|<1$.|La primera potencia omitida es la tercera. Por submultiplicatividad, cada norma es a lo sumo $\|A\|^k$ y se puede sumar la serie mayorante porque $\|A\|<1$.`);
  gruppo(T`Per $A$ limitato su un Banach applicare la stima di Neumann a $\|(I-A)^{-1}\|$.|For bounded $A$ on a Banach space, apply the Neumann bound to $\|(I-A)^{-1}\|$.|Para $A$ acotado en un espacio de Banach, aplicar la cota de Neumann a $\|(I-A)^{-1}\|$.`);
  sette(a=>es(1,T`\|A\|=\frac{${a}}{${a+3}}`,T`\|(I-A)^{-1}\|\le ${fraz(a+3,3)}`));
  gruppo(rem);
  sette((a,b,i)=>es(2,T`\|A\|=\frac1{${a}},\quad N=${i%4+3}`,T`\|R_{${i%4+3}}\|\le ${fraz(1,a**(i%4+3)*(a-1))}`));
  gruppo(inv);
  sette((a,b,i)=>es(3,T`A=\begin{pmatrix}0&-${a}&${i+2}\\0&0&${b}\\0&0&0\end{pmatrix}`,T`\begin{pmatrix}1&-${a}&${i+2-a*b}\\0&1&${b}\\0&0&1\end{pmatrix}`));

  parte('uniforme-limitatezza','Limitatezza uniforme e controesempi|Uniform boundedness and counterexamples|Acotación uniforme y contraejemplos',['baire','duale']);
  const unif = T`Per $n\ge1$ calcolare $\sup_n\|F_n\|$ su $C([0,1])$ con la norma uniforme.|For $n\ge1$, compute $\sup_n\|F_n\|$ on $C([0,1])$ with the uniform norm.|Para $n\ge1$, calcular $\sup_n\|F_n\|$ en $C([0,1])$ con la norma uniforme.`;
  guida(unif,[T`F_n(f)=\frac{3n+1}{n+2}f(1)`,T`\|F_n\|=\frac{3n+1}{n+2}=3-\frac5{n+2}`,T`\sup_n\|F_n\|=3`],
    'La valutazione in un punto ha norma uno, come mostra la funzione costante uno. I coefficienti positivi crescono verso tre, quindi il loro estremo superiore è tre.|Point evaluation has norm one, as the constant function one shows. The positive coefficients increase to three, so their supremum is three.|La evaluación en un punto tiene norma uno, como muestra la función constante uno. Los coeficientes positivos crecen hacia tres, por lo que su supremo es tres.');
  const ex = T`In $\ell^2$, dare un esempio di $x$ per cui $F_n(x)$ è illimitata, con $n\ge1$.|In $\ell^2$, give an example of $x$ for which $F_n(x)$ is unbounded, with $n\ge1$.|En $\ell^2$, dar un ejemplo de $x$ para el que $F_n(x)$ no esté acotada, con $n\ge1$.`;
  guida(ex,[T`F_n(x)=n^2x_n`,T`x_n=\frac1n,\qquad \sum_{n\ge1}|x_n|^2=\frac{\pi^2}{6}`,T`F_n(x)=n\to+\infty`],
    T`Le norme dei funzionali crescono come $n^2$. Il principio di uniforme limitatezza garantisce un vettore con immagini illimitate. La successione scelta è quadrato-sommabile e lascia un fattore $n$.|The norms of the functionals grow like $n^2$. The uniform boundedness principle guarantees a vector with unbounded images. The chosen sequence is square-summable and leaves a factor of $n$.|Las normas de los funcionales crecen como $n^2$. El principio de acotación uniforme garantiza un vector con imágenes no acotadas. La sucesión elegida es de cuadrado sumable y deja un factor $n$.`);
  gruppo(unif);
  sette((a,b)=>es(1,T`F_n(f)=\frac{${a}n}{n+${b}}f\left(\frac1n\right)`,a));
  gruppo(unif);
  sette((a,b,i)=>es(2,T`F_n(f)=n^{${a}}\int_0^{n^{-${b}}}f(t)\,dt`,a>b?T`+\infty`:1));
  gruppo(ex);
  sette((a,b)=>es(3,T`F_n(x)=(-1)^n n^{${a}}x_{${b}n}`,T`x_k=\frac{(-1)^k}{${pot('k',a-1)}},\quad |F_n(x)|=\frac{n}{${pot(b,a-1)}}`));

  parte('compattezza','Compattezza e approssimazione|Compactness and approximation|Compacidad y aproximación',['compatti','diagonali-compatti']);
  const diag = T`Su $\ell^2$ stabilire se $D(x)_k=d_kx_k$ è compatto e calcolare la sua norma, con $k\ge1$.|On $\ell^2$, decide whether $D(x)_k=d_kx_k$ is compact and compute its norm, with $k\ge1$.|En $\ell^2$, determinar si $D(x)_k=d_kx_k$ es compacto y calcular su norma, con $k\ge1$.`;
  const compatto = (si,val) => (si?['Compatto','Compact','Compacto']:['Non compatto','Not compact','No compacto']).map(s=>T`\text{${s}},\quad\|D\|=${val}`);
  guida(diag,[T`d_k=\frac{2(-1)^k}{k+3}`,T`|d_k|=\frac2{k+3}\longrightarrow0`,T`\|D\|=\sup_k |d_k|=\frac24=\frac12`],
    T`La diagonale tende a zero, quindi l’operatore è compatto. I moduli decrescono a partire da $k=1$ e il primo vettore della base canonica realizza la norma.|The diagonal tends to zero, so the operator is compact. The absolute values decrease from $k=1$ onwards and the first standard basis vector attains the norm.|La diagonal tiende a cero, por lo que el operador es compacto. Los valores absolutos decrecen desde $k=1$ y el primer vector de la base canónica alcanza la norma.`);
  const cut = T`Su $\ell^2$ sia $D$ diagonale di coefficienti $d_k$ per $k\ge1$. Trovare il minimo $N\ge1$ tale che $\|D-P_ND\|\le\varepsilon$, dove $P_N$ conserva le prime $N$ coordinate.|On $\ell^2$ let $D$ be diagonal with entries $d_k$ for $k\ge1$. Find the least $N\ge1$ such that $\|D-P_ND\|\le\varepsilon$, where $P_N$ keeps the first $N$ coordinates.|En $\ell^2$ sea $D$ diagonal con coeficientes $d_k$ para $k\ge1$. Hallar el menor $N\ge1$ tal que $\|D-P_ND\|\le\varepsilon$, donde $P_N$ conserva las primeras $N$ coordenadas.`;
  guida(cut,[T`d_k=\frac{5}{k+2},\qquad\varepsilon=\frac17`,T`\|D-P_ND\|=\frac5{N+3}`,T`35\le N+3,\qquad N_{\min}=32`],
    T`La prima coordinata omessa ha indice $N+1$. Poiché i coefficienti sono positivi e decrescenti, il primo coefficiente omesso è la norma della coda.|The first omitted coordinate has index $N+1$. Since the coefficients are positive and decreasing, the first omitted coefficient is the norm of the tail.|La primera coordenada omitida tiene índice $N+1$. Como los coeficientes son positivos y decrecientes, el primer coeficiente omitido es la norma de la cola.`);
  gruppo(diag);
  sette((a,b,i)=>es(1,i%2?T`d_k=\frac{${a}k}{k+${b}}`:T`d_k=\frac{${a}(-1)^k}{k^2+${b}}`,compatto(i%2===0,i%2?a:fraz(a,b+1))));
  gruppo(cut);
  sette((a,b)=>es(2,T`d_k=\frac{${a}}{k^2},\quad\varepsilon=\frac1{${b*3}}`,Math.ceil(Math.sqrt(a*b*3))-1));
  gruppo(T`Per quali $\alpha$ reali la famiglia indicata è relativamente compatta in $C([0,1])$ con la norma uniforme? L’indice $n$ parte da $1$.|For which real $\alpha$ is the given family relatively compact in $C([0,1])$ with the uniform norm? The index $n$ starts at $1$.|¿Para qué valores reales de $\alpha$ es relativamente compacta la familia dada en $C([0,1])$ con la norma uniforme? El índice $n$ empieza en $1$.`);
  sette((a,b,i)=>es(3,T`f_n(x)=n^{${a}-${b}\alpha}`+(i%2?T`x^{n^2}`:T`\sin(n\pi x)`),T`\alpha>${fraz(a,b)}`));
}
