export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(livello,f)=>[[2,5,-3],[3,7,2],[4,3,-1],[5,2,4],[6,1,-2],[7,4,3]].forEach(d=>es(livello,...f(...d)));
  const v=(...x)=>'('+x.join(',')+')';
  const righe=(...x)=>T`\begin{gathered}${x.join(T`\\ `)}\end{gathered}`;
  const uv=(u,w)=>T`\vec u=${v(...u)},\quad\vec v=${v(...w)}`;
  const abc=(p,q,r)=>T`A${v(...p)},\quad B${v(...q)},\quad C${v(...r)}`;
  const triple=(u,w,z)=>righe(uv(u,w),T`\vec w=${v(...z)}`);
  const angolo=x=>T`\arccos\left(${x}\right)`;
  function rad(n){
    for(let d=Math.floor(Math.sqrt(n));d>=2;d--) if(n%(d*d)===0) return d*d===n?String(d):T`${d}\sqrt{${n/d/d}}`;
    return n<2?String(n):T`\sqrt{${n}}`;
  }
  function fra(n,d){
    if(n%d===0)return String(n/d);
    const mcd=(a,b)=>b?mcd(b,a%b):a;
    const g=mcd(Math.abs(n),d);
    return T`${n<0?'-':''}\frac{${Math.abs(n)/g}}{${d/g}}`;
  }

  parte('componenti','Spostamenti e combinazioni lineari|Displacements and linear combinations|Desplazamientos y combinaciones lineales',['vettore-tra-due-punti','operazioni-in-componenti','combinazione-lineare']);
  const punto=T`Determinare $\overrightarrow{AB}$ e il punto medio $M$ del segmento.|Find $\overrightarrow{AB}$ and the midpoint $M$ of the segment.|Calcular $\overrightarrow{AB}$ y el punto medio $M$ del segmento.`;
  guida(punto,[T`A(-4,3,7),\quad B(6,-1,-5)`,T`\overrightarrow{AB}=(6+4,-1-3,-5-7)=(10,-4,-12)`,T`\tfrac12\overrightarrow{AB}=(5,-2,-6)`,T`M=A+\tfrac12\overrightarrow{AB}=(1,1,1)`],
    T`Si sottraggono le coordinate del punto di partenza da quelle di arrivo. Percorrendo metà dello spostamento da $A$ verso $B$ si arriva al punto medio. Si può verificare che $B-M=M-A$.|Subtract the coordinates of the starting point from those of the endpoint. Moving halfway from $A$ towards $B$ gives the midpoint. Check that $B-M=M-A$.|Se restan las coordenadas del punto inicial de las del punto final. Al recorrer la mitad del desplazamiento de $A$ hacia $B$ se llega al punto medio. Se puede comprobar que $B-M=M-A$.`);
  const coeff=T`Scrivere $\vec w=h\vec u+k\vec v$ determinando $h,k$.|Write $\vec w=h\vec u+k\vec v$ by finding $h,k$.|Escribir $\vec w=h\vec u+k\vec v$ hallando $h,k$.`;
  guida(coeff,[triple([2,1],[-1,3],[8,-3]),T`2h-k=8,\qquad h+3k=-3`,T`k=2h-8,\qquad 7h=21`,T`h=3,\qquad k=-2`],
    T`L’uguaglianza tra vettori equivale all’uguaglianza di ciascuna componente. Si isola $k$ nella prima equazione e lo si sostituisce nella seconda. I due vettori non sono paralleli, quindi i coefficienti sono unici.|Equality of vectors means equality in each component. Isolate $k$ in the first equation and substitute into the second. The two vectors are not parallel, so the coefficients are unique.|La igualdad vectorial equivale a la igualdad de cada componente. Se despeja $k$ en la primera ecuación y se sustituye en la segunda. Los vectores no son paralelos, así que los coeficientes son únicos.`);
  gruppo(punto);
  sei(1,(a,b,c)=>[T`A(-${a},${c},${b}),\quad B(${a},${c+2*b},-${b+2})`,T`\overrightarrow{AB}=${v(2*a,2*b,-2*b-2)},\quad M${v(0,c+b,-1)}`]);
  gruppo(T`Calcolare $3\vec v-2\vec u$.|Compute $3\vec v-2\vec u$.|Calcular $3\vec v-2\vec u$.`);
  sei(1,(a,b,c)=>[uv([b,-a,c],[a,c,-1]),v(3*a-2*b,3*c+2*a,-3-2*c)]);
  gruppo(T`Trovare il vertice $D$ del parallelogramma $ABCD$ con i vertici in ordine ciclico.|Find vertex $D$ of the parallelogram $ABCD$ with vertices in cyclic order.|Hallar el vértice $D$ del paralelogramo $ABCD$ con vértices en orden cíclico.`);
  sei(2,(a,b,c)=>[abc([a,c,1],[0,b,1],[b,a,3]),'D'+v(a+b,c+a-b,3)]);
  gruppo(coeff);
  sei(3,(a,b,c)=>[triple([a,1,0],[1,-1,b],[a*c-b,c+b,-b*b]),T`h=${c},\quad k=-${b}`]);

  parte('lunghezza','Modulo, distanza e versori|Magnitude, distance and unit vectors|Módulo, distancia y vectores unitarios',['modulo','distanza-tra-punti','versore']);
  const vers=T`Trovare il versore di verso opposto a $\vec u$.|Find the unit vector pointing opposite to $\vec u$.|Hallar el vector unitario de sentido opuesto a $\vec u$.`;
  guida(vers,[T`\vec u=(-6,9,6)`,T`|\vec u|=\sqrt{36+81+36}=3\sqrt{17}`,T`-\vec u=(6,-9,-6)`,T`-\frac{\vec u}{|\vec u|}=\frac{1}{\sqrt{17}}(2,-3,-2)`],
    T`Il modulo è positivo, quindi si può dividere per esso. Il segno meno inverte il verso. Il controllo si ottiene sommando i quadrati delle nuove componenti, che danno $\dfrac{4+9+4}{17}=1$.|The magnitude is positive, so division by it is valid. The minus sign reverses the direction. To check the result, add the squares of the new components to get $\dfrac{4+9+4}{17}=1$.|El módulo es positivo, por lo que se puede dividir por él. El signo menos invierte el sentido. Para comprobar el resultado se suman los cuadrados de las nuevas componentes y se obtiene $\dfrac{4+9+4}{17}=1$.`);
  const dist=T`Trovare tutti i valori reali di $h$ che danno la distanza indicata.|Find all real values of $h$ giving the stated distance.|Hallar todos los valores reales de $h$ que dan la distancia indicada.`;
  guida(dist,[T`A(1,-2,4),\quad B(4,h,8),\quad d(A,B)=13`,T`9+(h+2)^2+16=169`,T`(h+2)^2=144,\qquad h+2=\pm12`,T`h=-14,\quad h=10`],
    T`Il quadrato della distanza è la somma dei quadrati delle differenze delle coordinate. Poiché la distanza prescritta è positiva, elevare al quadrato è lecito. Si conservano entrambi i segni della differenza nella seconda coordinata.|The squared distance is the sum of the squared coordinate differences. The prescribed distance is positive, so squaring is valid. Keep both signs of the difference in the second coordinate.|El cuadrado de la distancia es la suma de los cuadrados de las diferencias entre coordenadas. La distancia dada es positiva, así que se puede elevar al cuadrado. Se conservan ambos signos de la diferencia en la segunda coordenada.`);
  gruppo(T`Calcolare il modulo di $\vec u$.|Compute the magnitude of $\vec u$.|Calcular el módulo de $\vec u$.`);
  sei(1,(a,b,c)=>[T`\vec u=${v(a,-b,c)}`,rad(a*a+b*b+c*c)]);
  gruppo(vers);
  sei(2,(a,b,c)=>[T`\vec u=${v(2*a,-2*b,2*c)}`,T`\frac{1}{${rad(a*a+b*b+c*c)}}${v(-a,b,-c)}`]);
  gruppo(dist);
  sei(2,(a,b,c)=>[T`A${v(b,c,1)},\quad B${v(b+a,'h',1-a)},\quad d(A,B)=${rad(2*a*a+b*b)}`,T`h\in\{${c-b},${c+b}\}`]);
  gruppo(T`Trovare i punti $P$ dell’asse $x$ equidistanti da $A$ e da $B$.|Find all points $P$ on the $x$-axis equidistant from $A$ and $B$.|Hallar los puntos $P$ del eje $x$ equidistantes de $A$ y $B$.`);
  sei(3,(a,b,c)=>[T`A${v(-a,b,c)},\quad B${v(a,b+2,c)}`,T`P\left(${fra(b+1,a)},0,0\right)`]);

  parte('angoli','Prodotto scalare e angoli|Dot product and angles|Producto escalar y ángulos',['prodotto-scalare-in-componenti','proprieta-del-prodotto-scalare','calcolo-dell-angolo']);
  const ang=T`Calcolare l’angolo tra i due vettori.|Find the angle between the two vectors.|Calcular el ángulo entre los dos vectores.`;
  guida(ang,[uv([1,-2,2],[2,1,-2]),T`\vec u\cdot\vec v=2-2-4=-4`,T`|\vec u|=|\vec v|=3,\qquad \cos\theta=-\frac49`,T`\theta=\arccos\left(-\frac49\right)`],
    T`Si divide il prodotto scalare per il prodotto dei moduli, entrambi non nulli. L’arcocoseno seleziona l’angolo in $[0,\pi]$. Il prodotto negativo conferma che l’angolo è ottuso.|Divide the dot product by the product of the two nonzero magnitudes. The inverse cosine selects the angle in $[0,\pi]$. The negative dot product confirms that the angle is obtuse.|Se divide el producto escalar entre el producto de los módulos, ambos no nulos. El arcocoseno elige el ángulo en $[0,\pi]$. El producto negativo confirma que el ángulo es obtuso.`);
  const rec=T`Ricavare $\vec u\cdot\vec v$ dai moduli assegnati.|Recover $\vec u\cdot\vec v$ from the given magnitudes.|Deducir $\vec u\cdot\vec v$ de los módulos dados.`;
  guida(rec,[T`|\vec u|=4,\quad|\vec v|=7,\quad|\vec u-\vec v|=9`,T`|\vec u-\vec v|^2=|\vec u|^2-2\vec u\cdot\vec v+|\vec v|^2`,T`81=16-2\vec u\cdot\vec v+49`,T`\vec u\cdot\vec v=-8`],
    T`Si sviluppa il prodotto scalare della differenza con se stessa. Per simmetria i due termini misti coincidono. Isolandoli si ricava il prodotto cercato senza scegliere coordinate.|Expand the dot product of the difference with itself. Symmetry makes the two cross terms equal. Isolating them gives the desired product without choosing coordinates.|Se desarrolla el producto escalar de la diferencia consigo misma. Por simetría los dos términos cruzados coinciden. Al despejarlos se obtiene el producto buscado sin elegir coordenadas.`);
  gruppo(T`Calcolare $\vec u\cdot\vec v$.|Compute $\vec u\cdot\vec v$.|Calcular $\vec u\cdot\vec v$.`);
  sei(1,(a,b,c)=>[uv([a,-b,2],[-b,c,a]),String(-a*b-b*c+2*a)]);
  gruppo(ang);
  sei(2,(a,b,c)=>[uv([a,b,0],[c,0,b]),angolo(T`\frac{${a*c}}{${rad((a*a+b*b)*(c*c+b*b))}}`)]);
  gruppo(rec);
  sei(2,(a,b,c)=>[T`|\vec u|=${a},\quad|\vec v|=${b},\quad|\vec u+\vec v|=${rad(a*a+b*b+2*c)}`,String(c)]);
  gruppo(T`Calcolare $|2\vec u-3\vec v|$ conoscendo i moduli e l’angolo $\theta$ tra i vettori.|Find $|2\vec u-3\vec v|$ from the magnitudes and the angle $\theta$ between the vectors.|Calcular $|2\vec u-3\vec v|$ a partir de los módulos y el ángulo $\theta$ entre los vectores.`);
  sei(3,(a,b,c)=>[T`|\vec u|=${a},\quad|\vec v|=${b},\quad\theta=${c<0?T`\frac{2\pi}{3}`:T`\frac{\pi}{3}`}`,rad(4*a*a+9*b*b-6*a*b*Math.sign(c))]);

  parte('proiezioni','Ortogonalità e proiezioni|Orthogonality and projections|Ortogonalidad y proyecciones',['ortogonalita','vettori-ortogonali-nel-piano','proiezione-ortogonale']);
  const ort=T`Imporre $\vec u\perp\vec v$ e risolvere per $h$ reale.|Require $\vec u\perp\vec v$ and solve for real $h$.|Imponer $\vec u\perp\vec v$ y resolver para $h$ real.`;
  guida(ort,[uv(['h',-3,1],[2,1,'h']),T`\vec u\cdot\vec v=2h-3+h`,T`3h-3=0\implies h=1`,T`(1,-3,1)\cdot(2,1,1)=0`],
    T`I vettori sono non nulli per ogni $h$. Perché siano perpendicolari deve annullarsi la somma dei prodotti delle componenti corrispondenti. La sostituzione finale verifica il valore ottenuto.|The vectors are nonzero for every $h$. For them to be perpendicular, the sum of products of corresponding components must vanish. Substitution checks the result.|Los vectores son no nulos para todo $h$. Para que sean perpendiculares debe anularse la suma de los productos de las componentes correspondientes. La sustitución final verifica el resultado.`);
  const decomp=T`Scomporre $\vec u=\vec p+\vec q$ con $\vec p$ parallelo a $\vec v$ e $\vec q$ ortogonale a $\vec v$.|Decompose $\vec u=\vec p+\vec q$ with $\vec p$ parallel to $\vec v$ and $\vec q$ perpendicular to $\vec v$.|Descomponer $\vec u=\vec p+\vec q$ con $\vec p$ paralelo a $\vec v$ y $\vec q$ ortogonal a $\vec v$.`;
  guida(decomp,[uv([4,1,-2],[1,2,-1]),T`\vec p=t\vec v,\qquad(\vec u-t\vec v)\cdot\vec v=0`,T`t=\frac{4+2+2}{1+4+1}=\frac43`,T`\vec p=\frac13(4,8,-4),\quad\vec q=\frac13(8,-5,-2)`],
    T`Il residuo deve avere prodotto scalare nullo con $\vec v$. Ciò determina il fattore $t$ perché il quadrato del modulo di $\vec v$ è positivo. Si sottrae poi la proiezione dal vettore iniziale.|The residual must have zero dot product with $\vec v$. This determines the factor $t$ because the squared magnitude of $\vec v$ is positive. Then subtract the projection from the original vector.|El resto debe tener producto escalar nulo con $\vec v$. Así queda determinado el factor $t$ porque el cuadrado del módulo de $\vec v$ es positivo. Después se resta la proyección del vector inicial.`);
  gruppo(ort);
  sei(1,(a,b,c)=>[uv(['h',a,c],[1,b,2]),'h='+(-a*b-2*c)]);
  gruppo(T`Determinare entrambi i versori del piano perpendicolari a $\vec v$.|Find both unit vectors in the plane perpendicular to $\vec v$.|Hallar los dos vectores unitarios del plano perpendiculares a $\vec v$.`);
  sei(2,(a,b)=>[T`\vec v=${v(-b,a)}`,T`\pm\frac1{${rad(a*a+b*b)}}${v(a,b)}`]);
  gruppo(decomp);
  sei(2,(a,b,c)=>[uv([a*b-1,a+b,c],[b,1,0]),T`\vec p=${v(a*b,a,0)},\quad\vec q=${v(-1,b,c)}`]);
  gruppo(T`Trovare $h$ affinché $\vec u+h\vec v$ e $\vec u-h\vec v$ siano ortogonali.|Find $h$ such that $\vec u+h\vec v$ and $\vec u-h\vec v$ are orthogonal.|Hallar $h$ para que $\vec u+h\vec v$ y $\vec u-h\vec v$ sean ortogonales.`);
  sei(3,(a,b)=>[uv([3*a,4*a],[4*b,3*b]),T`h=\pm ${fra(a,b)}`]);

  parte('prodotto-vettoriale','Prodotto vettoriale e orientazione|Cross product and orientation|Producto vectorial y orientación',['prodotto-vettoriale','proprieta-algebriche-del-prodotto-vettoriale','proprieta-geometriche-del-prodotto-vettoriale']);
  const cp=T`Calcolare $\vec u\times\vec v$ nell’ordine indicato.|Compute $\vec u\times\vec v$ in the given order.|Calcular $\vec u\times\vec v$ en el orden indicado.`;
  guida(cp,[uv([3,-1,2],[1,4,0]),T`\vec u\times\vec v=(-1\cdot0-8,2-3\cdot0,12+1)`,T`\vec u\times\vec v=(-8,2,13)`,T`-24-2+26=0,\qquad-8+8=0`],
    T`Si calcolano le tre differenze di prodotti seguendo l’ordine ciclico delle coordinate. I due prodotti scalari finali verificano che il vettore ottenuto è ortogonale a entrambi i fattori.|Compute the three differences of products in cyclic coordinate order. The two final dot products verify that the result is perpendicular to both factors.|Se calculan las tres diferencias de productos siguiendo el orden cíclico de las coordenadas. Los dos productos escalares finales verifican que el vector obtenido es ortogonal a ambos factores.`);
  const alg=T`Usare la bilinearità per calcolare il prodotto indicato.|Use bilinearity to evaluate the indicated product.|Usar la bilinealidad para calcular el producto indicado.`;
  guida(alg,[righe(T`\vec u\times\vec v=(2,0,-3)`,T`(2\vec u-\vec v)\times(\vec u+4\vec v)`),T`8\vec u\times\vec v-\vec v\times\vec u`,T`9\vec u\times\vec v`,T`(18,0,-27)`],
    T`I prodotti di ciascun vettore con se stesso si annullano. Scambiare i fattori nel secondo termine cambia il segno e fa sommare i coefficienti.|The cross product of each vector with itself vanishes. Swapping the factors of the second term changes its sign, so the coefficients add.|El producto vectorial de cada vector consigo mismo se anula. Al intercambiar los factores del segundo término cambia su signo y los coeficientes se suman.`);
  gruppo(cp);
  sei(1,(a,b,c)=>[uv([a,1,c],[-1,b,0]),v(-b*c,-c,a*b+1)]);
  gruppo(T`Trovare il versore ortogonale a entrambi i vettori con terza componente positiva.|Find the unit vector perpendicular to both vectors with positive third component.|Hallar el vector unitario ortogonal a ambos vectores con tercera componente positiva.`);
  sei(2,(a,b)=>[uv([0,1,-a],[1,0,b]),T`\frac{1}{${rad(a*a+b*b+1)}}${v(-b,a,1)}`]);
  gruppo(alg);
  sei(2,(a,b,c)=>[righe(T`\vec u\times\vec v=${v(1,c,-2)}`,T`(${a}\vec u+\vec v)\times(\vec u-${b===1?'':b}\vec v)`),v(-a*b-1,-c*(a*b+1),2*a*b+2)]);
  gruppo(T`Risolvere per $\vec x$ con la condizione indicata.|Solve for $\vec x$ subject to the given constraint.|Resolver para $\vec x$ con la condición indicada.`);
  sei(3,(a,b,c)=>[righe(T`\vec x\times(1,0,1)=${v(b,c,-b)}`,T`\vec x\cdot(1,0,1)=${2*a+c}`),T`\vec x=${v(a,b,a+c)}`]);

  parte('aree','Aree di triangoli e parallelogrammi|Areas of triangles and parallelograms|Áreas de triángulos y paralelogramos',['area-del-parallelogramma','area-nel-piano']);
  const tri='Calcolare l’area del triangolo di vertici dati.|Compute the area of the triangle with the given vertices.|Calcular el área del triángulo de vértices dados.';
  guida(tri,[abc([-2,1],[4,2],[3,-2]),T`\overrightarrow{AB}=(6,1),\quad\overrightarrow{AC}=(5,-3)`,T`6\cdot(-3)-1\cdot5=-23`,T`S=\frac{|-23|}{2}=\frac{23}{2}`],
    T`Il determinante dei lati uscenti da $A$ è l’area orientata del parallelogramma. Il valore assoluto elimina il segno dovuto all’ordine dei vertici. Una diagonale divide il parallelogramma in due triangoli di uguale area.|The determinant of the sides from $A$ is the signed area of the parallelogram. Its absolute value removes the sign due to vertex order. A diagonal splits the parallelogram into two triangles of equal area.|El determinante de los lados que salen de $A$ da el área orientada del paralelogramo. El valor absoluto elimina el signo debido al orden de los vértices. Una diagonal divide el paralelogramo en dos triángulos de igual área.`);
  const diag=T`Calcolare l’area di un parallelogramma con diagonali orientate $\vec d,\vec e$.|Find the area of a parallelogram with directed diagonals $\vec d,\vec e$.|Calcular el área de un paralelogramo con diagonales orientadas $\vec d,\vec e$.`;
  guida(diag,[T`\vec d=(3,-2,1),\quad\vec e=(1,2,1)`,T`(\vec u+\vec v)\times(\vec u-\vec v)=-2\vec u\times\vec v`,T`\vec d\times\vec e=(-4,-2,8)`,T`S=\frac12\sqrt{16+4+64}=\sqrt{21}`],
    T`Scelti due lati adiacenti $\vec u,\vec v$, le diagonali sono la loro somma e differenza a meno del verso. Il modulo del prodotto vettoriale delle diagonali è quindi il doppio dell’area cercata.|For adjacent sides $\vec u,\vec v$, the diagonals are their sum and difference up to sign. The magnitude of the cross product of the diagonals is therefore twice the required area.|Dados dos lados adyacentes $\vec u,\vec v$, las diagonales son su suma y su diferencia salvo el sentido. El módulo del producto vectorial de las diagonales es, por tanto, el doble del área buscada.`);
  gruppo(tri);
  sei(1,(a,b,c)=>[abc([a,c],[a+b,c-1],[a+1,c+a]),fra(a*b+1,2)]);
  gruppo(T`Calcolare l’area del parallelogramma di lati adiacenti $\vec u,\vec v$.|Find the area of the parallelogram with adjacent sides $\vec u,\vec v$.|Calcular el área del paralelogramo de lados adyacentes $\vec u,\vec v$.`);
  sei(2,(a,b,c)=>[uv([a,0,1],[c,b,0]),rad(b*b+c*c+a*a*b*b)]);
  gruppo(diag);
  sei(2,(a,b,c)=>[T`\vec d=${v(2*a,2,0)},\quad\vec e=${v(0,c,b)}`,rad(b*b+a*a*b*b+a*a*c*c)]);
  gruppo(T`Determinare $h$ affinché il triangolo $ABC$ abbia area $S$.|Determine $h$ so that triangle $ABC$ has area $S$.|Hallar $h$ para que el triángulo $ABC$ tenga área $S$.`);
  sei(3,(a,b,c)=>[righe(abc([0,c,1],[2*a,c,1],[1,'h',3]),'S='+rad(a*a*(b*b+4))),T`h\in\{${c-b},${c+b}\}`]);

  parte('parallelismo','Parallelismo e allineamento|Parallelism and collinearity|Paralelismo y alineación',['vettori-paralleli','criterio-di-parallelismo','punti-allineati']);
  const fatt=T`Trovare lo scalare $k$ tale che $\vec v=k\vec u$.|Find the scalar $k$ such that $\vec v=k\vec u$.|Hallar el escalar $k$ tal que $\vec v=k\vec u$.`;
  guida(fatt,[uv([0,-6,9],[0,4,-6]),T`(0,-6k,9k)=(0,4,-6)`,T`k=\frac4{-6}=-\frac23`,T`9\left(-\frac23\right)=-6`],
    T`La prima componente è nulla in entrambi i vettori e non vincola $k$. Si usa la seconda e si verifica la terza. Il segno negativo indica versi opposti.|The first component is zero in both vectors and gives no constraint on $k$. Use the second and check the third. The negative sign indicates opposite directions.|La primera componente es nula en ambos vectores y no restringe $k$. Se usa la segunda y se verifica la tercera. El signo negativo indica sentidos opuestos.`);
  const all=T`Trovare $h,k$ perché $A,B,C$ siano allineati.|Find $h,k$ so that $A,B,C$ are collinear.|Hallar $h,k$ para que $A,B,C$ estén alineados.`;
  guida(all,[abc([2,-1,5],[5,1,1],[-4,'h','k']),T`(-6,h+1,k-5)=t(3,2,-4)`,T`t=-2,\quad h+1=-4,\quad k-5=8`,T`h=-5,\qquad k=13`],
    T`Poiché $A$ e $B$ sono distinti, basta chiedere che $\overrightarrow{AC}$ sia multiplo di $\overrightarrow{AB}$. La prima coordinata fissa il moltiplicatore, poi le altre due determinano le incognite.|Since $A$ and $B$ are distinct, it suffices to make $\overrightarrow{AC}$ a multiple of $\overrightarrow{AB}$. The first coordinate fixes the multiplier, then the other two determine the unknowns.|Como $A$ y $B$ son distintos, basta exigir que $\overrightarrow{AC}$ sea múltiplo de $\overrightarrow{AB}$. La primera coordenada fija el multiplicador y las otras dos determinan las incógnitas.`);
  gruppo(fatt);
  sei(1,(a,b,c)=>[uv([a,0,a*c],[-b,0,-b*c]),'k='+fra(-b,a)]);
  gruppo(T`Determinare $h$ affinché i vettori siano paralleli.|Find $h$ so that the vectors are parallel.|Hallar $h$ para que los vectores sean paralelos.`);
  sei(2,(a,b,c)=>[uv([a,c],['h',b*c]),'h='+a*b]);
  gruppo(all);
  sei(2,(a,b,c)=>[abc([a,b,c],[a+1,b-2,c+a],[a-b,'h','k']),T`h=${3*b},\quad k=${c-a*b}`]);
  gruppo(T`Trovare tutti gli $h$ reali per cui $\vec u$ e $\vec v$ sono paralleli.|Find all real $h$ for which $\vec u$ and $\vec v$ are parallel.|Hallar todos los $h$ reales para los que $\vec u$ y $\vec v$ son paralelos.`);
  sei(3,(a,b,c)=>[uv(['h',-a],[-a,'h']),T`h=\pm ${a}`]);

  parte('volumi','Prodotto misto e volumi|Scalar triple product and volumes|Producto mixto y volúmenes',['prodotto-misto','volume-del-parallelepipedo','criterio-di-complanarita']);
  const mix=T`Calcolare $(\vec u\times\vec v)\cdot\vec w$.|Compute $(\vec u\times\vec v)\cdot\vec w$.|Calcular $(\vec u\times\vec v)\cdot\vec w$.`;
  guida(mix,[triple([2,0,3],[-1,2,0],[1,1,-1]),T`\vec u\times\vec v=(-6,-3,4)`,T`(\vec u\times\vec v)\cdot\vec w=-6-3-4`,T`(\vec u\times\vec v)\cdot\vec w=-13`],
    T`Si costruisce una normale orientata al parallelogramma dei primi due vettori. Il prodotto scalare con il terzo vettore dà il volume con segno. Scambiando i primi due fattori si otterrebbe il segno opposto.|Build an oriented normal to the parallelogram of the first two vectors. Its dot product with the third vector gives the signed volume. Swapping the first two factors would reverse the sign.|Se construye una normal orientada al paralelogramo de los dos primeros vectores. Su producto escalar con el tercero da el volumen con signo. Intercambiar los dos primeros factores invertiría el signo.`);
  const copl=T`Determinare $h$ affinché i tre vettori siano complanari.|Determine $h$ so that the three vectors are coplanar.|Hallar $h$ para que los tres vectores sean coplanarios.`;
  guida(copl,[triple([2,1,0],[0,3,1],[5,1,'h']),T`\vec u\times\vec v=(1,-2,6)`,T`5-2+6h=0`,T`h=-\frac12`],
    T`Il prodotto vettoriale non nullo mostra che i primi due vettori individuano un piano. Il terzo appartiene a questo piano esattamente quando è ortogonale alla normale trovata.|The nonzero cross product shows that the first two vectors span a plane. The third belongs to that plane exactly when it is orthogonal to the normal just found.|El producto vectorial no nulo muestra que los dos primeros vectores generan un plano. El tercero pertenece a ese plano exactamente cuando es ortogonal a la normal obtenida.`);
  gruppo(mix);
  sei(1,(a,b,c)=>[triple([a,0,1],[0,b,1],[1,-1,c]),String(-b+a+a*b*c)]);
  gruppo(copl);
  sei(2,(a,b,c)=>[triple([1,a,0],[0,1,b],[c,b,'h']),'h='+(b*b-a*b*c)]);
  gruppo(T`Calcolare il volume del tetraedro $ABCD$.|Compute the volume of tetrahedron $ABCD$.|Calcular el volumen del tetraedro $ABCD$.`);
  sei(2,(a,b,c)=>[righe(T`A${v(1,-2,c)},\quad B${v(a+1,-2,c)}`,T`C${v(2,b-2,c)},\quad D${v(0,1,2*c)}`),fra(a*b*Math.abs(c),6)]);
  gruppo(T`Trovare $h$ in modo che il parallelepipedo generato dai tre vettori abbia volume $V$.|Find $h$ so that the parallelepiped spanned by the three vectors has volume $V$.|Hallar $h$ para que el paralelepípedo generado por los tres vectores tenga volumen $V$.`);
  sei(3,(a,b,c)=>[righe(uv([1,0,a],[0,b,1]),T`\vec w=${v(c,0,'h')},\quad V=${b*(a+1)}`),T`h\in\{${a*c-a-1},${a*c+a+1}\}`]);
}
