// I vettori sono scritti in riga, anche quando rappresentano le colonne di una base.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(l,f)=>[[2,3],[3,4],[4,2],[5,3],[6,5],[7,4]].forEach(([a,b],i)=>es(l,...f(a,b,i)));
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const q=(a,b)=>{if(b<0)return q(-a,-b);const d=gcd(a,b);return b===d?String(a/d):(a<0?'-':'')+T`\frac{${Math.abs(a/d)}}{${b/d}}`};
  const rad=n=>{if(!n)return '0';let d=1;for(let j=2;j*j<=n;j++)if(n%(j*j)===0)d=j;return d*d===n?String(d):(d===1?'':String(d))+T`\sqrt{${n/(d*d)}}`};
  const v=(...x)=>'('+x.join(',')+')';
  const norma=(...x)=>rad(x.reduce((s,n)=>s+n*n,0));
  const M=(a,b,c,d)=>T`\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`;
  const righe=(...x)=>T`\begin{gathered}${x.join(T`\\`)}\end{gathered}`;
  const segno=a=>a<0?String(a):'+'+a;
  const mul=a=>a===1?'':a===-1?'-':String(a);
  const unit=(...x)=>T`\frac{${v(...x)}}{${norma(...x)}}`;
  const span=(...x)=>T`\operatorname{span}\{${x.join(',')}\}`;
  const coord=(u,w)=>T`u=${v(...u)},\quad w=${v(...w)}`;

  parte('norme','Prodotto scalare, norma e angolo|Inner product, norm and angle|Producto escalar, norma y ángulo',['prodotto-scalare-standard','norma','cauchy-schwarz','angolo-tra-vettori']);
  const misura=T`Calcolare $u\cdot w$ e la distanza tra $u$ e $w$.|Find $u\cdot w$ and the distance between $u$ and $w$.|Calcular $u\cdot w$ y la distancia entre $u$ y $w$.`;
  const angolo='Calcolare il coseno dell’angolo compreso fra i due vettori.|Find the cosine of the angle between the two vectors.|Calcular el coseno del ángulo entre los dos vectores.';
  guida(misura,[coord([1,-3,4],[3,2,1]),T`u\cdot w=3-6+4=1`,T`u-w=(-2,-5,3)`,T`d(u,w)=\sqrt{4+25+9}=\sqrt{38}`],
    'Per il prodotto scalare si sommano i prodotti delle componenti corrispondenti. La distanza è la norma della differenza. Per calcolarla si sommano i quadrati delle tre differenze prima di estrarre la radice.|For the dot product, add the products of corresponding components. The distance is the norm of the difference. Add the squares of the three differences before taking the square root.|Para el producto escalar se suman los productos de las componentes correspondientes. La distancia es la norma de la diferencia. Se suman los cuadrados de las tres diferencias antes de extraer la raíz.');
  guida(angolo,[coord([-2,1,1],[1,-1,0]),T`u\cdot w=-2-1=-3`,T`\|u\|=\sqrt6,\quad\|w\|=\sqrt2`,T`\cos\theta=\frac{-3}{\sqrt{12}}=-\frac{\sqrt3}{2}`],
    'Il coseno si ottiene dividendo il prodotto scalare per il prodotto delle norme. Il segno negativo indica un angolo ottuso. Il modulo del rapporto è minore di uno, come previsto dalla disuguaglianza di Cauchy-Schwarz per vettori indipendenti.|Divide the dot product by the product of the norms. The negative sign indicates an obtuse angle. The absolute value of the ratio is less than one, as expected from the Cauchy-Schwarz inequality for independent vectors.|Se divide el producto escalar entre el producto de las normas. El signo negativo indica un ángulo obtuso. El valor absoluto del cociente es menor que uno, como establece la desigualdad de Cauchy-Schwarz para vectores independientes.');
  gruppo(misura);
  sei(1,(a,b)=>[coord([a,-b,1],[2,1,-a]),T`u\cdot w=${a-b},\quad d=${norma(a-2,-b-1,1+a)}`]);
  gruppo(angolo);
  sei(2,(a,b,i)=>{const s=i%2?1:-1;return [coord([a,1,-b],[s*b,1,-s*a]),q(1+2*s*a*b,a*a+b*b+1)]});
  gruppo(T`Ricavare $u\cdot w$ usando le sole norme indicate.|Recover $u\cdot w$ using only the given norms.|Obtener $u\cdot w$ usando solo las normas indicadas.`);
  sei(2,(a,b)=>[T`\|u+w\|=${a+b},\quad\|u-w\|=${b}`,q((a+b)**2-b*b,4)]);
  gruppo(T`Determinare il massimo di $u\cdot x$ con il vincolo indicato e il vettore che lo realizza.|Find the maximum of $u\cdot x$ under the given constraint and the vector attaining it.|Hallar el máximo de $u\cdot x$ con la restricción indicada y el vector que lo alcanza.`);
  sei(3,(a,b,i)=>{const u=[a,-b,i%2?2:1];return [T`u=${v(...u)},\quad\|x\|=${norma(...u)}`,righe(T`\max u\cdot x=${a*a+b*b+(i%2?4:1)}`,T`x=${v(...u)}`)]});

  parte('ortogonalita','Ortogonalità e coordinate|Orthogonality and coordinates|Ortogonalidad y coordenadas',['vettori-ortogonali','teorema-di-pitagora','coordinate-base-ortonormale']);
  const ort=T`Per quali valori reali di $t$ i vettori sono ortogonali?|For which real values of $t$ are the vectors orthogonal?|¿Para qué valores reales de $t$ son ortogonales los vectores?`;
  const base=T`Trovare le coordinate di $x$ nella base ortonormale $B$.|Find the coordinates of $x$ in the orthonormal basis $B$.|Hallar las coordenadas de $x$ en la base ortonormal $B$.`;
  guida(ort,[coord(['t',3,-2],[2,-1,'t+1']),T`u\cdot w=2t-3-2(t+1)`,T`u\cdot w=-5\ne0`,T`S=\varnothing`],
    'L’ortogonalità richiede un prodotto scalare nullo. I termini contenenti il parametro si cancellano e il termine costante è diverso da zero. Nessuna scelta del parametro soddisfa la condizione.|Orthogonality requires the dot product to vanish. The terms involving the parameter cancel and the constant is nonzero. No choice of the parameter works.|La ortogonalidad exige que el producto escalar sea nulo. Los términos que contienen el parámetro se cancelan y la constante es distinta de cero. Ningún valor del parámetro cumple la condición.');
  guida(base,[T`x=(7,1),\quad B=\left(\frac{(4,3)}5,\frac{(-3,4)}5\right)`,T`x\cdot e_1=\frac{28+3}{5}=\frac{31}5`,T`x\cdot e_2=\frac{-21+4}{5}=-\frac{17}5`,T`[x]_B=\left(\frac{31}5,-\frac{17}5\right)`],
    'I due vettori della base hanno norma unitaria e prodotto scalare nullo. Il prodotto scalare di ciascuno con il vettore assegnato restituisce quindi la coordinata corrispondente. Si conserva l’ordine della base.|The basis vectors have unit norm and zero dot product. Taking the dot product with each of them gives the corresponding coordinate. Keep the basis order.|Los vectores de la base son unitarios y tienen producto escalar nulo. El producto escalar del vector dado con cada uno proporciona la coordenada correspondiente. Se conserva el orden de la base.');
  gruppo(ort);
  sei(1,(a,b)=>[coord([a,'t',b],[b,-2,1]),T`t=${q(a*b+b,2)}`]);
  sei(2,(a,b)=>[coord(['t',a,-1],[T`t-${a+b}`,b,0]),T`t\in\{${Math.min(a,b)},${Math.max(a,b)}\}`]);
  gruppo(base);
  sei(2,(a,b)=>[righe(T`x=(${a},-${b})`,T`B=\left(\frac{(3,4)}5,\frac{(4,-3)}5\right)`),T`\left(${q(3*a-4*b,5)},${q(4*a+3*b,5)}\right)`]);
  gruppo(T`Determinare $t$ in modo che le due combinazioni siano ortogonali, sapendo che $u$ e $w$ sono ortogonali.|Find $t$ so that the two combinations are orthogonal, given that $u$ and $w$ are orthogonal.|Hallar $t$ para que las dos combinaciones sean ortogonales, sabiendo que $u$ y $w$ son ortogonales.`);
  sei(3,(a,b)=>[righe(T`\|u\|=${a},\quad\|w\|=${b}`,T`u+${b}w,\quad tu-${a}w`),T`t=${q(b**3,a)}`]);

  parte('proiezioni','Proiezioni e distanze|Projections and distances|Proyecciones y distancias',['proiezione-su-un-vettore','proiezione-su-sottospazio','distanza-da-sottospazio','matrice-di-proiezione']);
  const pro=T`Calcolare la proiezione ortogonale di $x$ su $U$ e la distanza di $x$ da $U$.|Find the orthogonal projection of $x$ onto $U$ and the distance from $x$ to $U$.|Calcular la proyección ortogonal de $x$ sobre $U$ y la distancia de $x$ a $U$.`;
  const matr=T`Determinare la matrice della proiezione ortogonale su $U$ nella base canonica.|Find the matrix of the orthogonal projection onto $U$ in the standard basis.|Determinar la matriz de la proyección ortogonal sobre $U$ en la base canónica.`;
  guida(pro,[T`x=(6,-2,3),\quad U=\operatorname{span}\{(1,1,0)\}`,T`u=(1,1,0),\quad \frac{x\cdot u}{u\cdot u}=\frac42=2`,T`p=2u=(2,2,0)`,T`x-p=(4,-4,3),\quad d=\sqrt{41}`],
    T`Si moltiplica il generatore per il rapporto tra il prodotto scalare con $x$ e il quadrato della norma del generatore. La differenza $x-p$ è ortogonale a $u$ e la sua norma è la distanza richiesta.|Multiply the generator by the ratio of its dot product with $x$ to its squared norm. The difference $x-p$ is orthogonal to $u$ and its norm is the required distance.|Se multiplica el generador por el cociente entre su producto escalar con $x$ y el cuadrado de su norma. La diferencia $x-p$ es ortogonal a $u$ y su norma es la distancia pedida.`);
  guida(matr,[T`U=\{(x,y):2x-3y=0\}`,T`u=(3,2)^T,\quad u^Tu=13`,T`P=\frac{uu^T}{u^Tu}=\frac1{13}${M(9,6,6,4)}`],
    T`Il vettore $u$ appartiene alla retta e la genera. Il prodotto colonna per riga dà una matrice simmetrica. Dividendo per il quadrato della norma si ottiene un operatore che lascia fisso $u$ e annulla la normale $(2,-3)$.|The vector $u$ lies on the line and spans it. The column times the row gives a symmetric matrix. Dividing by the squared norm gives an operator that fixes $u$ and sends the normal $(2,-3)$ to zero.|El vector $u$ pertenece a la recta y la genera. El producto de la columna por la fila da una matriz simétrica. Al dividir por el cuadrado de la norma se obtiene un operador que deja fijo $u$ y anula el vector normal $(2,-3)$.`);
  gruppo(pro);
  sei(1,(a,b)=>[righe(T`x=${v(a+b,a-b,b)}`,T`U=${span('(1,1,0)')}`),righe(T`p=${v(a,a,0)}`,T`d=${rad(3*b*b)}`)]);
  sei(2,(a,b)=>[righe(T`x=${v(a,b,a+b)}`,T`U=\{(s,t,z):s-t+z=0\}`),righe(T`p=\frac13${v(a,3*b+2*a,a+3*b)}`,T`d=\frac{${2*a}}{\sqrt3}`)]);
  gruppo(matr);
  sei(2,(a,b)=>[T`U=${span(v(a,-b))}`,T`P=\frac1{${a*a+b*b}}${M(a*a,-a*b,-a*b,b*b)}`]);
  sei(3,(a,b)=>[T`U=\{(x,y,z):${a}x-y+${b}z=0\}`,T`P=\frac1{${a*a+b*b+1}}\begin{pmatrix}${b*b+1}&${a}&${-a*b}\\${a}&${a*a+b*b}&${b}\\${-a*b}&${b}&${a*a+1}\end{pmatrix}`]);

  parte('gram-schmidt','Ortonormalizzazione di Gram-Schmidt|Gram-Schmidt orthonormalization|Ortonormalización de Gram-Schmidt',['gram-schmidt','gram-schmidt-nei-calcoli','base-ortonormale']);
  const scarto=T`Calcolare il residuo $w_2$ del secondo vettore dopo aver sottratto la proiezione sul primo.|Find the residual $w_2$ of the second vector after subtracting its projection onto the first.|Calcular el residuo $w_2$ del segundo vector tras restar su proyección sobre el primero.`;
  const gram='Ortonormalizzare i vettori con Gram-Schmidt nell’ordine assegnato.|Orthonormalize the vectors by Gram-Schmidt in the given order.|Ortonormalizar los vectores mediante Gram-Schmidt en el orden dado.';
  guida(scarto,[T`v_1=(2,0,-1),\quad v_2=(3,2,1)`,T`v_2\cdot v_1=5,\quad \|v_1\|^2=5`,T`w_2=v_2-\frac55 v_1=(1,2,2)`,T`w_2\cdot v_1=2-2=0`],
    'Il primo vettore ha norma diversa da uno. Il coefficiente della proiezione va quindi diviso per il quadrato della norma. Come controllo finale si verifica che il residuo sia ortogonale al primo vettore.|The first vector does not have unit norm, so divide the dot product by its squared norm to get the projection coefficient. Finally, check that the residual is orthogonal to the first vector.|El primer vector no es unitario. Por ello, se divide el producto escalar por el cuadrado de su norma para obtener el coeficiente de proyección. Por último, se comprueba que el residuo sea ortogonal al primer vector.');
  guida(gram,[T`v_1=(1,-2),\quad v_2=(4,-3)`,T`w_1=v_1,\quad \frac{v_2\cdot w_1}{\|w_1\|^2}=2`,T`w_2=v_2-2w_1=(2,1)`,T`e_1=\frac{(1,-2)}{\sqrt5},\quad e_2=\frac{(2,1)}{\sqrt5}`],
    'Si toglie al secondo vettore la componente parallela al primo. I due vettori risultanti sono non nulli e ortogonali. Per ottenere una base ortonormale si divide ciascuno per la sua norma.|Remove the component of the second vector parallel to the first. The resulting vectors are nonzero and orthogonal. Divide each by its norm to obtain an orthonormal basis.|Se elimina del segundo vector la componente paralela al primero. Los dos vectores resultantes son no nulos y ortogonales. Se divide cada uno por su norma para obtener una base ortonormal.');
  const coppia=(x,y)=>T`v_1=${v(...x)},\quad v_2=${v(...y)}`;
  gruppo(scarto);
  sei(1,(a,b)=>[coppia([1,0,1],[a+b,b,a-b]),T`w_2=${v(b,b,-b)}`]);
  gruppo(gram);
  sei(2,(a,b)=>[coppia([a,1],[a*b-1,a+b]),righe(T`e_1=${unit(a,1)}`,T`e_2=${unit(-1,a)}`)]);
  sei(2,(a,b)=>[coppia([1,-1,0],[a+b,b-a,1]),righe(T`e_1=${unit(1,-1,0)}`,T`e_2=${unit(b,b,1)}`)]);
  sei(3,(a,b)=>[righe(coppia([1,1,0],[a+1,a-1,b]),T`v_3=${v(b+1,1-b,-2)}`),righe(T`e_1=${unit(1,1,0)}`,T`e_2=${unit(1,-1,b)}`,T`e_3=${unit(b,-b,-2)}`)]);

  parte('complemento','Complemento ortogonale e minimi quadrati|Orthogonal complement and least squares|Complemento ortogonal y mínimos cuadrados',['complemento-ortogonale','dimensione-complemento','complemento-forma-cartesiana','minimi-quadrati','equazioni-normali']);
  const compl=T`Trovare una base di $U^\perp$.|Find a basis of $U^\perp$.|Hallar una base de $U^\perp$.`;
  const mq=T`Trovare il vettore $x$ che minimizza $\|Ax-b\|$ e il valore minimo della norma.|Find the vector $x$ minimizing $\|Ax-b\|$ and the minimum value of the norm.|Hallar el vector $x$ que minimiza $\|Ax-b\|$ y el valor mínimo de la norma.`;
  guida(compl,[T`U=${span('(1,2,1)','(0,3,-1)')}`,T`x+2y+z=0,\qquad 3y-z=0`,T`z=3y,\quad x=-5y`,T`B=\{(-5,1,3)\}`],
    'Si impone che il prodotto scalare con ciascun generatore sia nullo. Il sistema lascia libero un solo parametro. Assegnandogli valore uno si ottiene un vettore non nullo che genera il complemento.|Set the dot product with each generator equal to zero. The system leaves one free parameter. Setting it to one gives a nonzero vector spanning the complement.|Se iguala a cero el producto escalar con cada generador. El sistema deja un único parámetro libre. Al darle el valor uno se obtiene un vector no nulo que genera el complemento.');
  guida(mq,[T`A=(1,1,1)^T,\quad b=(1,4,7)^T`,T`A^TAx=A^Tb,\quad3x=12`,T`x=4,\quad Ax-b=(3,0,-3)^T`,T`\|Ax-b\|=\sqrt{18}=3\sqrt2`],
    'Il residuo ottimo è ortogonale alla colonna della matrice. Si ottiene così l’equazione normale, che in questo caso restituisce la media dei dati. La norma del residuo misura la distanza minima.|The optimal residual is orthogonal to the column of the matrix. This gives the normal equation, which here yields the mean of the data. The residual norm measures the minimum distance.|El residuo óptimo es ortogonal a la columna de la matriz. Así se obtiene la ecuación normal, que en este caso da la media de los datos. La norma del residuo mide la distancia mínima.');
  gruppo(compl);
  sei(1,(a,b)=>[T`U=\{(x,y,z):${a}x+y-${b}z=0\}`,T`\{${v(a,1,-b)}\}`]);
  sei(2,(a,b)=>[T`U=${span(v(1,a,0),v(0,1,b))}`,T`\{${v(a*b,-b,1)}\}`]);
  gruppo(mq);
  sei(2,(a,b)=>[righe(T`A=(1,-1,1)^T`,T`b=${v(a+b,b-a,a)}^T`),T`x=${a},\quad \min=${rad(2*b*b)}`]);
  sei(3,(a,b)=>[righe(T`A=\begin{pmatrix}1&-1\\1&0\\1&1\end{pmatrix}`,T`b=${v(a-b+1,a-2,a+b+1)}^T`),T`x=${v(a,b)}^T,\quad\min=\sqrt6`]);

  parte('ortogonali','Matrici ortogonali e isometrie|Orthogonal matrices and isometries|Matrices ortogonales e isometrías',['matrice-ortogonale','proprieta-matrici-ortogonali']);
  const inversa=T`Calcolare $Q^{-1}$ e $\det Q$.|Find $Q^{-1}$ and $\det Q$.|Calcular $Q^{-1}$ y $\det Q$.`;
  const completa=T`Completare $Q$ in modo che sia ortogonale e abbia il determinante indicato.|Complete $Q$ to make it orthogonal with the given determinant.|Completar $Q$ para que sea ortogonal y tenga el determinante indicado.`;
  guida(inversa,[T`Q=\frac1{13}${M(5,-12,12,5)}`,T`5^2+12^2=169,\quad 5(-12)+12(5)=0`,T`Q^{-1}=Q^T=\frac1{13}${M(5,12,-12,5)}`,T`\det Q=\frac{25+144}{169}=1`],
    'Le colonne hanno norma unitaria e prodotto scalare nullo. Si può quindi ricavare l’inversa trasponendo la matrice. Il determinante positivo mostra che la trasformazione conserva l’orientamento.|The columns have unit norm and zero dot product. The inverse is therefore the transpose. The positive determinant shows that the transformation preserves orientation.|Las columnas tienen norma unitaria y producto escalar nulo. La inversa es por tanto la traspuesta. El determinante positivo indica que la transformación conserva la orientación.');
  guida(completa,[T`Q=\frac15${M(-4,'x',3,'y')},\quad\det Q=-1`,T`-4x+3y=0,\quad x^2+y^2=25`,T`(x,y)=\pm(3,4)`,T`\frac{-4(4)-3(3)}{25}=-1`,T`(x,y)=(3,4)`],
    'Le due possibili seconde colonne hanno verso opposto. Entrambe soddisfano i vincoli di ortogonalità e di norma. Il segno del determinante permette di scegliere quella corretta.|The two possible second columns point in opposite directions. Both satisfy the orthogonality and norm constraints. The sign of the determinant selects the correct one.|Las dos posibles segundas columnas tienen sentidos opuestos. Ambas cumplen las condiciones de ortogonalidad y norma. El signo del determinante permite elegir la correcta.');
  gruppo(inversa);
  sei(1,(a,b,i)=>{const d=i%2?-1:1,r=norma(a,b);return [T`Q=\frac1{${r}}${M(a,-d*b,b,d*a)}`,righe(T`Q^{-1}=\frac1{${r}}${M(a,b,-d*b,d*a)}`,T`\det Q=${d}`)]});
  gruppo(completa);
  sei(2,(a,b,i)=>{const d=i%2?1:-1;return [T`Q=\frac1{${norma(a,b)}}${M(-b,'x',a,'y')},\quad\det Q=${d}`,T`(x,y)=${v(-d*a,-d*b)}`]});
  gruppo(T`Trovare tutti i valori di $t$ che rendono la matrice ortogonale.|Find all values of $t$ making the matrix orthogonal.|Hallar todos los valores de $t$ que hacen ortogonal la matriz.`);
  sei(2,(a,b)=>[T`Q=\frac1{${norma(a,b)}}${M('t',-a,a,'t')}`,T`t=\pm${b}`]);
  gruppo(T`Completare la coppia ordinata con un terzo vettore unitario $w$ in modo che $Q=[u\ v\ w]$ sia ortogonale con determinante $1$.|Complete the ordered pair with a third unit vector $w$ so that $Q=[u\ v\ w]$ is orthogonal with determinant $1$.|Completar el par ordenado con un tercer vector unitario $w$ de modo que $Q=[u\ v\ w]$ sea ortogonal con determinante $1$.`);
  sei(3,(a,b)=>[righe(T`u=${unit(1,-1,0)}`,T`v=${unit(a,a,b)}`),T`w=${unit(-b,-b,2*a)}`]);

  parte('spettrale','Teorema spettrale e diagonalizzazione ortogonale|Spectral theorem and orthogonal diagonalization|Teorema espectral y diagonalización ortogonal',['matrici-simmetriche','teorema-spettrale','metodo-diagonalizzazione-ortogonale','decomposizione-spettrale']);
  const diag=T`Trovare una matrice ortogonale $Q$ e una diagonale $D$ tali che $Q^TAQ=D$.|Find an orthogonal matrix $Q$ and a diagonal matrix $D$ such that $Q^TAQ=D$.|Hallar una matriz ortogonal $Q$ y una diagonal $D$ tales que $Q^TAQ=D$.`;
  const ric=T`Ricostruire la matrice simmetrica $A$ conoscendo le coppie autovalore-autovettore indicate.|Recover the symmetric matrix $A$ from the given eigenvalue-eigenvector pairs.|Reconstruir la matriz simétrica $A$ a partir de los pares de valor propio y vector propio indicados.`;
  guida(diag,[T`A=${M(6,-4,-4,6)}`,T`(6-\lambda)^2-16=0`,T`\lambda_1=2,\quad v_1=(1,1)^T`,T`\lambda_2=10,\quad v_2=(1,-1)^T`,T`Q=\frac1{\sqrt2}${M(1,1,1,-1)},\quad D=${M(2,0,0,10)}`],
    'Il polinomio caratteristico fornisce due autovalori distinti. Si risolve il sistema omogeneo per ciascuno e si normalizzano i due autovettori ortogonali. Sulla diagonale si scrivono gli autovalori nello stesso ordine delle colonne.|The characteristic polynomial gives two distinct eigenvalues. Solve the homogeneous system for each one and normalize the two orthogonal eigenvectors. Put the eigenvalues on the diagonal in the same order as the columns.|El polinomio característico da dos valores propios distintos. Se resuelve el sistema homogéneo para cada uno y se normalizan los dos vectores propios ortogonales. En la diagonal se escriben los valores propios en el mismo orden que las columnas.');
  guida(ric,[T`(9,(2,1)^T),\quad(-1,(-1,2)^T)`,T`P_1=\frac15${M(4,2,2,1)},\quad P_2=I-P_1`,T`A=9P_1-P_2=10P_1-I`,T`A=${M(7,4,4,1)}`],
    T`Il primo proiettore si ottiene dividendo il prodotto $vv^T$ per $v^Tv$. Poiché gli autovettori sono ortogonali e generano il piano, i proiettori hanno somma uguale all’identità. Si pesa ciascun proiettore con il relativo autovalore.|Divide $vv^T$ by $v^Tv$ to obtain the first projector. Since the eigenvectors are orthogonal and span the plane, the projectors sum to the identity. Weight each projector by its eigenvalue.|El primer proyector se obtiene dividiendo $vv^T$ entre $v^Tv$. Como los vectores propios son ortogonales y generan el plano, los proyectores suman la identidad. Se multiplica cada proyector por el valor propio correspondiente.`);
  gruppo('Determinare gli autovalori contando le molteplicità.|Find the eigenvalues, counting multiplicities.|Determinar los valores propios contando las multiplicidades.');
  sei(1,(a,b)=>[T`A=${M(a,-b,-b,a)}`,T`\lambda_1=${a-b},\quad\lambda_2=${a+b}`]);
  gruppo(diag);
  sei(2,(a,b)=>[T`A=${M(a,b,b,a)}`,righe(T`Q=\frac1{\sqrt2}${M(1,1,1,-1)}`,T`D=${M(a+b,0,0,a-b)}`)]);
  gruppo(ric);
  sei(2,(a,b)=>[T`(${a*a+1+b},(1,${a})^T),\quad(${b},(-${a},1)^T)`,T`A=${M(b+1,a,a,b+a*a)}`]);
  gruppo(diag);
  sei(3,(a,b)=>[T`A=\begin{pmatrix}${a}&0&${b}\\0&${a+b}&0\\${b}&0&${a}\end{pmatrix}`,righe(T`Q=\begin{pmatrix}\frac1{\sqrt2}&0&\frac1{\sqrt2}\\0&1&0\\\frac1{\sqrt2}&0&-\frac1{\sqrt2}\end{pmatrix}`,T`D=\operatorname{diag}(${a+b},${a+b},${a-b})`)]);

  parte('bilineari','Forme bilineari e cambi di base|Bilinear forms and changes of basis|Formas bilineales y cambios de base',['forma-bilineare','cambio-di-base-forma-bilineare','prodotto-scalare-generale']);
  const bil=T`Calcolare $\varphi(u,w)=u^TAw$ per i dati indicati.|Evaluate $\varphi(u,w)=u^TAw$ for the given data.|Calcular $\varphi(u,w)=u^TAw$ con los datos indicados.`;
  const congr=T`Scrivere la matrice della forma bilineare nella base le cui colonne in coordinate canoniche costituiscono $S$. La matrice iniziale è $A$.|Find the matrix of the bilinear form in the basis whose vectors are the columns of $S$ in standard coordinates. The original matrix is $A$.|Escribir la matriz de la forma bilineal en la base cuyos vectores son las columnas de $S$ en coordenadas canónicas. La matriz inicial es $A$.`;
  guida(bil,[T`A=${M(2,1,-1,3)}`,T`u=(1,4)^T,\quad w=(3,-2)^T`,T`Aw=(4,-9)^T`,T`u^TAw=4-36=-32`],
    'Si calcola prima il prodotto della matrice per il secondo vettore e poi si moltiplica a sinistra per il primo vettore trasposto. La matrice non è simmetrica, quindi scambiare i due vettori può cambiare il risultato.|Multiply the matrix by the second vector, then multiply on the left by the transpose of the first vector. The matrix is not symmetric, so exchanging the vectors can change the result.|Se multiplica primero la matriz por el segundo vector y luego por la izquierda por la traspuesta del primero. La matriz no es simétrica, por lo que cambiar el orden de los vectores puede alterar el resultado.');
  guida(congr,[T`A=${M(2,-1,-1,4)},\quad S=${M(1,2,0,1)}`,T`AS=${M(2,3,-1,2)}`,T`S^TAS=${M(1,0,2,1)}${M(2,3,-1,2)}`,T`A'=${M(2,3,3,8)}`],
    T`Entrambi gli argomenti della forma cambiano coordinate. Sostituendo $x=Sx'$ e $y=Sy'$ si trova $(x')^TS^TASy'$. La simmetria della matrice iniziale si conserva.|Both arguments of the form change coordinates. Substituting $x=Sx'$ and $y=Sy'$ gives $(x')^TS^TASy'$. The symmetry of the original matrix is preserved.|Ambos argumentos de la forma cambian de coordenadas. Al sustituir $x=Sx'$ e $y=Sy'$ se obtiene $(x')^TS^TASy'$. Se conserva la simetría de la matriz inicial.`);
  gruppo(bil);
  sei(1,(a,b)=>[righe(T`A=${M(a,1,0,b)}`,coord([1,-1],[b,2])),String(a*b+2-2*b)]);
  gruppo(T`Trovare $t$ affinché i vettori siano ortogonali per il prodotto scalare di matrice $A$.|Find $t$ so that the vectors are orthogonal under the inner product with matrix $A$.|Hallar $t$ para que los vectores sean ortogonales respecto al producto escalar de matriz $A$.`);
  sei(2,(a,b)=>[righe(T`A=${M(a,1,1,b)}`,coord([1,1],['t',-2])),T`t=${q(2*(b+1),a+1)}`]);
  gruppo(congr);
  sei(2,(a,b)=>[T`A=${M(a,0,0,b)},\quad S=${M(1,1,0,1)}`,T`A'=${M(a,a,a,a+b)}`]);
  sei(3,(a,b)=>[T`A=${M(a,1,1,-b)},\quad S=${M(1,b,1,-1)}`,T`A'=${M(a+2-b,a*b+2*b-1,a*b+2*b-1,a*b*b-3*b)}`]);

  parte('quadratiche','Forme quadratiche, segno e segnatura|Quadratic forms, definiteness and signature|Formas cuadráticas, signo y signatura',['forma-quadratica','segno-forma-quadratica','segno-e-autovalori','segnatura']);
  const sim=T`Determinare la matrice simmetrica associata alla forma quadratica nella base canonica.|Find the symmetric matrix representing the quadratic form in the standard basis.|Hallar la matriz simétrica asociada a la forma cuadrática en la base canónica.`;
  const sig=T`Calcolare la segnatura $(p,r)$, indicando prima il numero di direzioni positive e poi quello di direzioni negative nella forma diagonale.|Find the signature $(p,r)$, counting positive directions first and negative directions second in the diagonal form.|Hallar la signatura $(p,r)$, contando primero las direcciones positivas y luego las negativas en la forma diagonal.`;
  const pos=T`Per quali valori reali di $t$ la forma è definita positiva?|For which real values of $t$ is the form positive definite?|¿Para qué valores reales de $t$ es definida positiva la forma?`;
  guida(sig,[T`q=2x^2-8xy+8y^2-3z^2`,T`q=2(x-2y)^2-3z^2`,T`u=x-2y,\quad v=y,\quad w=z`,T`q=2u^2+0v^2-3w^2`,T`(p,r)=(1,1)`],
    'Il cambiamento di variabili è invertibile, poiché si recupera la prima coordinata sommando alla nuova prima coordinata il doppio della seconda. Nella forma diagonale un coefficiente è positivo, uno è negativo e uno è nullo. Il coefficiente nullo non contribuisce alla segnatura.|The change of variables is invertible, since adding twice the second new coordinate to the first recovers the original first coordinate. One diagonal coefficient is positive, one negative and one zero. The zero coefficient does not contribute to the signature.|El cambio de variables es invertible, ya que se recupera la primera coordenada sumando a la nueva primera coordenada el doble de la segunda. Hay un coeficiente positivo, uno negativo y uno nulo. El coeficiente nulo no contribuye a la signatura.');
  guida(pos,[T`q=3x^2+12xy+ty^2`,T`q=3(x+2y)^2+(t-12)y^2`,T`3>0,\quad t-12>0`,T`t>12`],
    T`Il completamento del quadrato mostra che entrambi i coefficienti devono essere positivi. Per $t=12$ la forma si annulla sul vettore non nullo $(-2,1)$, dunque l’estremo va escluso.|Completing the square shows that both coefficients must be positive. At $t=12$ the form vanishes on the nonzero vector $(-2,1)$, so the endpoint is excluded.|Al completar el cuadrado se ve que ambos coeficientes deben ser positivos. Para $t=12$ la forma se anula en el vector no nulo $(-2,1)$, por lo que se excluye el extremo.`);
  gruppo(sim);
  sei(1,(a,b,i)=>{const h=i%2?a+1:-b;return [T`q=${a}x^2${segno(2*h)}xy-${b}y^2`,T`A=${M(a,h,h,-b)}`]});
  gruppo(sig);
  sei(2,(a,b,i)=>{const d=[0,-2,3,4,0,-1][i];return [T`q=x^2+${2*a}xy+${a*a+d}y^2-${b}z^2`,v(1+Number(d>0),1+Number(d<0))]});
  gruppo(pos);
  sei(2,(a,b)=>[T`q=${a}x^2-${2*b}xy+ty^2`,T`t>${q(b*b,a)}`]);
  sei(3,(a,b)=>[righe(T`q=${a}x^2+${b}y^2+tz^2`,T`{}+${2*a}xz-${2*b}yz`),T`t>${a+b}`]);
}
