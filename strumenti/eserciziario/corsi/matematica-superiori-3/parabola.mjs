export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,5],[3,8],[4,7],[5,11],[6,9],[7,12]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const O=(...v)=>T`\left(${v.join(',')}\right)`
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const fr=(a,b)=>{
  const d=gcd(Math.abs(a),Math.abs(b))*Math.sign(b)
  return d===b?String(a/d):(a*d<0?'-':'')+T`\frac{${Math.abs(a/d)}}{${b/d}}`
 }
 const sys=(...v)=>T`\begin{cases}${v.join(T`\\`)}\end{cases}`
 function s(l,t,f,g,passi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(g){
     const [q,r]=f(...g)
     guida(t,[q,...passi,String(r)],nota)
   }
 }
 const line=(m,q)=>'y='+P([m,'x'],[q])
 const AB=(a,b,c,d)=>T`A${O(a,b)},\quad B${O(c,d)}`
 const ABC=(a,b,c,d,e,f)=>T`${AB(a,b,c,d)},\quad C${O(e,f)}`
 const E=(a,b)=>T`\{${a},${b}\}`
 const sq=(h,v='x')=>h===0?v+'^2':'('+P([1,v],[-h])+')^2'
 const Y=(a,b,c)=>'y='+P([a,'x^2'],[b,'x'],[c])
 const V=(a,b)=>'V'+O(a,b)
 const F=(a,b)=>'F'+O(a,b)
 const focus=T`Indicare il fuoco $F$ e l’equazione della direttrice.|Give the focus $F$ and the equation of the directrix.|Indicar el foco $F$ y la ecuación de la directriz.`
 const build='Determinare la parabola ad asse verticale passante per i tre punti.|Find the parabola with vertical axis through the three points.|Hallar la parábola de eje vertical que pasa por los tres puntos.'
 parte('fuoco','Fuoco e direttrice|Focus and directrix|Foco y directriz',['fuoco','equazione-distanze'])
 s(1,T`Trovare il vertice $V$ a partire da fuoco e direttrice.|Find the vertex $V$ from the focus and directrix.|Hallar el vértice $V$ a partir del foco y la directriz.`,
 (a,b)=>[T`${F(-a,b)},\quad y=-${a}`,V(-a,fr(b-a,2))],
 [3,7],[T`H=(-3,-3),\quad F=(-3,7)`,T`x_V=-3,\qquad y_V=\frac{7-3}2`],
 T`Si proietta il fuoco sulla direttrice. Il vertice è il punto medio del segmento così ottenuto. Le due distanze valgono $7-2=2-(-3)=5$.|Project the focus onto the directrix. The vertex is the midpoint of the resulting segment. Both distances are $7-2=2-(-3)=5$.|Se proyecta el foco sobre la directriz. El vértice es el punto medio del segmento obtenido. Ambas distancias valen $7-2=2-(-3)=5$.`)
 s(2,focus,(a,b)=>[T`${sq(a)}=-${4*a}(y+${b})`,T`${F(a,-b-a)},\qquad y=${a-b}`])
 s(3,'Ricavare l’equazione della parabola da fuoco e direttrice.|Derive the equation of the parabola from the focus and directrix.|Obtener la ecuación de la parábola a partir del foco y la directriz.',
 (a,b)=>[T`${F(b,a+b)},\quad y=${b-a}`,T`${sq(b)}=${4*a}(y-${b})`],
 [3,7],[T`(x-7)^2+(y-10)^2=(y-4)^2`,T`(x-7)^2=y^2-8y+16-y^2+20y-100`,T`(x-7)^2=12y-84`],
 T`Si uguagliano i quadrati delle distanze, che sono non negative. I termini quadratici nell’ordinata si eliminano. Il vertice $(7,7)$ dista tre sia dal fuoco sia dalla direttrice.|Equate the squares of the two nonnegative distances. The quadratic terms in the second coordinate cancel. The vertex $(7,7)$ is three units from both focus and directrix.|Se igualan los cuadrados de las distancias, que son no negativas. Los términos cuadráticos de la ordenada se anulan. El vértice $(7,7)$ dista tres tanto del foco como de la directriz.`)

 parte('vertice','Vertice e simmetrie|Vertex and symmetry|Vértice y simetrías',['vertice','punti-stessa-ordinata'])
 s(1,T`Trovare l’asse della parabola ad asse verticale che contiene i punti $A,B$.|Find the axis of a vertical parabola through $A,B$.|Hallar el eje de una parábola de eje vertical que pasa por $A,B$.`,
 (a,b)=>[AB(-a,b,2*b,b),'x='+fr(2*b-a,2)])
 s(2,T`Completare il quadrato e dare il vertice $V$.|Complete the square and give the vertex $V$.|Completar el cuadrado y dar el vértice $V$.`,
 (a,b)=>[Y(-a,2*a*b,a-2-a*b*b),V(b,a-2)],
 [3,4],[T`y=-3(x^2-8x)-47`,T`y=-3[(x-4)^2-16]-47`,T`y=-3(x-4)^2+1`],
 T`Si raccoglie il coefficiente del quadrato prima di dimezzare il coefficiente lineare interno. Il massimo si raggiunge quando il quadrato è nullo. Infatti $-3\cdot16+24\cdot4-47=1$.|Factor out the leading coefficient before halving the inner linear coefficient. The maximum occurs when the square vanishes. Indeed $-3\cdot16+24\cdot4-47=1$.|Se extrae el coeficiente principal antes de dividir por dos el coeficiente lineal interior. El máximo se alcanza cuando el cuadrado es cero. En efecto $-3\cdot16+24\cdot4-47=1$.`)
 s(3,T`Trovare $h$ perché la parabola abbia l’asse indicato e ricavare l’ordinata del vertice $y_V$.|Find $h$ for the given axis and determine the vertex height $y_V$.|Hallar $h$ para que la parábola tenga el eje indicado y obtener la ordenada del vértice $y_V$.`,
 (a,b)=>[T`y=${a}x^2+hx+${b},\qquad x=-${a}`,T`h=${2*a*a},\quad y_V=${b-a**3}`],
 [3,7],[T`-\frac{h}{2\cdot3}=-3,\qquad h=18`,T`y_V=3\cdot9-18\cdot3+7=27-54+7`],
 T`L’asse fissa l’ascissa del vertice. Trovato il coefficiente mancante, si sostituisce questa ascissa. Si controlla riscrivendo il trinomio come $3(x+3)^2-20$.|The axis fixes the first coordinate of the vertex. After finding the missing coefficient substitute that coordinate. Check by writing the quadratic as $3(x+3)^2-20$.|El eje fija la abscisa del vértice. Tras hallar el coeficiente que falta se sustituye esa abscisa. Se comprueba escribiendo el trinomio como $3(x+3)^2-20$.`)

 parte('zeri','Zeri, segno e intercette|Zeros, signs and intercepts|Ceros, signo y cortes con los ejes',['zeri','vertice'])
 s(1,T`Trovare le due ascisse degli zeri e l’ordinata $c$ dell’intersezione con l’asse verticale.|Find both roots and the vertical intercept $c$.|Hallar las dos raíces y la ordenada $c$ del corte con el eje vertical.`,
 (a,b)=>[T`y=-(x+${a})(x-${b})`,T`x\in${E(-a,b)},\quad c=${a*b}`],
 [3,7],[T`x+3=0\ \lor\ x-7=0`,T`y(0)=-(0+3)(0-7)=21`],
 T`Uno dei fattori deve annullarsi per ottenere uno zero. L’intercetta si calcola invece con ascissa nulla. Il valore positivo è coerente con la concavità verso il basso, perché zero è compreso fra le due radici.|For a root one factor must vanish. For the vertical intercept set the first coordinate to zero. The result is positive because the parabola opens downwards and zero lies between its roots.|Para obtener una raíz debe anularse un factor. Para el corte vertical se anula la abscisa. El resultado es positivo porque la parábola abre hacia abajo y el cero está entre las raíces.`)
 s(2,T`Per quali $x$ il grafico sta sull’asse orizzontale o al di sopra di esso?|For which $x$ is the graph on or above the horizontal axis?|¿Para qué $x$ está la gráfica en el eje horizontal o por encima de él?`,
 (a,b)=>[T`y=${b*b}-${sq(-a)}`,T`[${-a-b},${b-a}]`])
 s(3,T`Per quali valori di $k$ il grafico è strettamente sopra l’asse orizzontale per ogni $x$?|For which values of $k$ is the graph strictly above the horizontal axis for every $x$?|¿Para qué valores de $k$ está la gráfica estrictamente por encima del eje horizontal para todo $x$?`,
 (a,b)=>[T`y=x^2-${2*b}x+k+${a}`,'k>'+(b*b-a)],
 [4,6],[T`y=(x-6)^2-36+k+4`,T`y_{\min}=k-32,\quad k-32>0`],
 T`La concavità è rivolta verso l’alto. Basta imporre che il valore minimo sia positivo. L’uguaglianza è esclusa, perché con $k=32$ il grafico tocca l’asse in $x=6$.|The parabola opens upwards. Require its minimum to be positive. Equality is excluded because for $k=32$ the graph touches the axis at $x=6$.|La parábola abre hacia arriba. Basta exigir que su mínimo sea positivo. Se excluye la igualdad porque con $k=32$ la gráfica toca el eje en $x=6$.`)


 parte('costruzione','Ricavare l’equazione dai punti|Finding the equation from points|Hallar la ecuación a partir de puntos',['equazione','punti-stessa-ordinata','zeri'])
 s(1,T`Trovare la parabola ad asse verticale con vertice $V$ passante per $P$.|Find the vertical parabola with vertex $V$ through $P$.|Hallar la parábola de eje vertical con vértice $V$ que pasa por $P$.`,
 (a,b)=>[T`${V(-b,a)},\quad P${O(2-b,-3*a)}`,T`y=-${a}${sq(-b)}+${a}`])
 s(2,'Usare le intersezioni con gli assi per trovare la parabola ad asse verticale passante per i tre punti. Scrivere il risultato in forma fattorizzata.|Use the intercepts to find the parabola with vertical axis through the three points. Give the result in factored form.|Usar los cortes con los ejes para hallar la parábola de eje vertical que pasa por los tres puntos. Escribir el resultado en forma factorizada.',(a,b)=>[ABC(-a,0,b,0,0,-2*a*b),T`y=2(x+${a})(x-${b})`],
 [3,7],[T`y=c(x+3)(x-7)`,T`-42=c\cdot3\cdot(-7),\qquad -21c=-42`],
 T`Le due ascisse degli zeri danno i fattori lineari. Il passaggio per il terzo punto fissa il moltiplicatore. Sviluppando si ritrova il termine noto $2\cdot3(-7)=-42$.|The two roots give the linear factors. The third point fixes the multiplier. Expansion recovers the constant $2\cdot3(-7)=-42$.|Las dos raíces dan los factores lineales. El tercer punto fija el multiplicador. Al desarrollar se recupera el término independiente $2\cdot3(-7)=-42$.`)
 s(3,build,(a,b)=>[ABC(-1,b-2*a,0,b,1,b+4*a),Y(a,3*a,b)],
 [3,7],[T`y=ax^2+bx+c,\quad c=7`,sys('a-b+7=1','a+b+7=19'),T`2a=6,\qquad a=3,\quad b=12-3=9`],
 T`L’ascissa nulla dà subito il termine noto. Sommando le altre due equazioni si elimina il termine lineare. La verifica alle ascisse opposte dà $3-9+7=1$ e $3+9+7=19$.|The point at zero gives the constant. Adding the other two equations eliminates the linear term. Substituting opposite first coordinates gives $3-9+7=1$ and $3+9+7=19$.|La abscisa nula da el término independiente. Al sumar las otras dos ecuaciones se elimina el término lineal. La comprobación en abscisas opuestas da $3-9+7=1$ y $3+9+7=19$.`)

 parte('intersezioni','Rette e parabole|Lines and parabolas|Rectas y parábolas',['intersezioni','zeri','tangenti'])
 s(1,T`Trovare l’unico punto comune alla parabola e alla verticale.|Find the only point shared by the parabola and the vertical line.|Hallar el único punto común de la parábola y la vertical.`,
 (a,b)=>[sys(Y(1,-a,b),'x='+(-a)),O(-a,2*a*a+b)],
 [3,7],[T`x=-3,\qquad y=(-3)^2-3(-3)+7`,T`y=9+9+7`],
 T`La verticale fissa l’ascissa e la parabola le associa una sola ordinata. Il punto soddisfa entrambe le equazioni. Questa unicità dipende dalla verticale e non indica tangenza.|The vertical line fixes the first coordinate and the parabola gives just one height. The point satisfies both equations. Uniqueness here is due to the vertical line and does not imply tangency.|La vertical fija la abscisa y la parábola le asigna una sola ordenada. El punto satisface ambas ecuaciones. La unicidad se debe a la vertical y no implica tangencia.`)
 s(2,'Trovare tutti i punti comuni alla retta e alla parabola.|Find every intersection of the line and the parabola.|Hallar todos los puntos comunes de la recta y la parábola.',
 (a,b)=>[sys(Y(1,2,-a*b),line(2+b-a,0)),E(O(-a,-a*(2+b-a)),O(b,b*(2+b-a)))])
 s(3,T`Trovare i valori di $k$ per cui la retta incontra la parabola in due punti distinti.|Find all values of $k$ for which the line intersects the parabola at two distinct points.|Hallar los valores de $k$ para los que la recta corta a la parábola en dos puntos distintos.`,
 (a,b)=>[sys(Y(1,0,b),T`y=${2*a}x+k`),'k>'+(b-a*a)],
 [3,7],[T`x^2+7=6x+k\iff (x-3)^2=k+2`,T`k+2>0`],
 T`Due intersezioni richiedono due ascisse diverse. Il quadrato deve essere uguale a un numero positivo. Alla soglia $k=-2$ resta solo il punto $(3,16)$, quindi la soglia è esclusa.|Two intersections need distinct first coordinates. The square must equal a positive number. At $k=-2$ only the point $(3,16)$ remains, so exclude the boundary.|Dos intersecciones requieren abscisas distintas. El cuadrado debe ser igual a un número positivo. Con $k=-2$ solo queda el punto $(3,16)$ y se excluye ese valor.`)

 parte('tangenti','Tangenti da punti e parallele a corde|Tangents through points and parallel to chords|Tangentes por puntos y paralelas a cuerdas',['tangenti','corda-tangente-parallela','intersezioni'])
 s(1,T`Scrivere la tangente nel punto di ascissa $t$.|Write the tangent line at the point with first coordinate $t$.|Escribir la tangente en el punto de abscisa $t$.`,
 (a,b)=>[T`${Y(-1,a,b)},\quad t=-${a}`,line(3*a,b+a*a)])
 s(2,T`Sulla parabola si considera la corda con estremi di ascisse $u,v$. Trovare la tangente parallela alla corda.|Consider the chord of the parabola with endpoint first coordinates $u,v$. Find the tangent parallel to this chord.|Se considera la cuerda de la parábola con extremos de abscisas $u,v$. Hallar la tangente paralela a la cuerda.`,
 (a,b)=>[T`${Y(1,0,-b)},\quad u=${a-b},\quad v=${a+b}`,line(2*a,-a*a-b)],
 [3,7],[T`t=\frac{-4+10}2=3,\quad y(3)=9-7=2`,T`m=2t=6,\qquad y-2=6(x-3)`],
 T`L’ascissa del contatto è la media delle ascisse degli estremi. Si usa poi il punto della parabola a quella ascissa. La pendenza della corda è $\dfrac{93-9}{10-(-4)}=6$, uguale a quella della tangente.|The contact point’s first coordinate is the mean of the endpoint first coordinates. Use the point on the parabola at that coordinate. The chord slope is $\dfrac{93-9}{10-(-4)}=6$, equal to the tangent slope.|La abscisa del contacto es la media de las abscisas de los extremos. Se usa el punto de la parábola con esa abscisa. La pendiente de la cuerda es $\dfrac{93-9}{10-(-4)}=6$, igual a la de la tangente.`)
 s(3,T`Trovare entrambe le tangenti alla parabola passanti per $P$.|Find both tangents to the parabola through $P$.|Hallar ambas tangentes a la parábola que pasan por $P$.`,
 (a,b)=>[T`${Y(1,0,b)},\quad P${O(a,b+a*a-b*b)}`,T`${line(2*(a-b),b-(a-b)**2)},\quad ${line(2*(a+b),b-(a+b)**2)}`],
 [3,4],[T`y=2tx+4-t^2`,T`-3=6t+4-t^2\iff t^2-6t-7=0`,T`(t+1)(t-7)=0,\qquad t=-1\ \lor\ t=7`],
 T`Si usa l’ascissa di contatto come incognita nella formula della tangente e si impone il passaggio per il punto. Si ottengono due pendenze diverse. In $x=3$ le due rette danno $-2\cdot3+3=-3$ e $14\cdot3-45=-3$.|Use the first coordinate of the contact point as the unknown in the tangent formula and require the line to pass through the given point. The slopes are distinct. At $x=3$ the lines give $-2\cdot3+3=-3$ and $14\cdot3-45=-3$.|Se usa la abscisa de contacto como incógnita en la fórmula de la tangente y se impone el paso por el punto. Se obtienen pendientes distintas. En $x=3$ las dos rectas dan $-2\cdot3+3=-3$ y $14\cdot3-45=-3$.`)


 parte('orizzontali','Parabole ad asse orizzontale|Parabolas with horizontal axes|Parábolas de eje horizontal',['orizzontale','fuoco','intersezioni'])
 s(1,T`Trovare il vertice $V$ e l’equazione dell’asse.|Give the vertex $V$ and the equation of the axis.|Hallar el vértice $V$ y la ecuación del eje.`,
 (a,b)=>[T`x=${b}-${a}${sq(-a,'y')}`,T`${V(b,-a)},\qquad y=-${a}`],
 [3,7],[T`(y+3)^2=0\iff y=-3`,T`x=7-3\cdot0=7`],
 T`Il quadrato è sottratto, quindi il vertice ha ascissa massima. L’asse è orizzontale. Con le ordinate simmetriche $-2$ e $-4$ si trova in entrambi i casi $x=4$.|The square term is subtracted, so the vertex has the greatest first coordinate. The axis is horizontal. The symmetric heights $-2$ and $-4$ both give $x=4$.|El término cuadrático se resta, así que el vértice tiene abscisa máxima. El eje es horizontal. Las ordenadas simétricas $-2$ y $-4$ dan en ambos casos $x=4$.`)
 s(2,focus,(a,b)=>[T`${sq(b,'y')}=${4*a}(x+${b})`,T`${F(a-b,b)},\quad x=${-a-b}`])
 s(3,'Trovare i due punti comuni e la lunghezza della corda verticale.|Find both intersections and the vertical chord length.|Hallar los dos puntos comunes y la longitud de la cuerda vertical.',
 (a,b)=>[sys(T`x=${a}${sq(a,'y')}-${b}`,'x='+(a*b*b-b)),T`${O(a*b*b-b,a-b)},\quad ${O(a*b*b-b,a+b)},\quad L=${2*b}`],
 [3,4],[T`44=3(y-3)^2-4,\qquad (y-3)^2=16`,T`y=3\pm4,\quad L=7-(-1)`],
 T`La verticale fissa l’ascissa. Isolando il quadrato si trovano due ordinate e la loro differenza positiva dà la corda. La media delle ordinate è $3$, come richiede la simmetria rispetto all’asse.|The vertical line fixes the first coordinate. Isolate the square to find both heights. Their positive difference gives the chord length. Their mean is $3$, as symmetry requires.|La vertical fija la abscisa. Al aislar el cuadrado se hallan dos ordenadas y su diferencia positiva da la longitud de la cuerda. La media es $3$, como exige la simetría respecto al eje.`)

 parte('vincoli','Massimi e minimi con vincoli|Constrained maxima and minima|Máximos y mínimos con restricciones',['massimi','vertice'])
 s(1,T`Il profilo di un arco è dato in metri. Trovare l’altezza massima $H$ e l’ascissa in cui si raggiunge sul tratto indicato.|An arch profile is given in metres. Find its greatest height $H$ and where it is reached on the stated interval.|El perfil de un arco se da en metros. Hallar la altura máxima $H$ y la abscisa donde se alcanza en el tramo indicado.`,
 (a,b)=>[T`y=${b*b}-${sq(b)},\quad ${b+a}\le x\le${2*b}`,T`H=${b*b-a*a},\quad x=${b+a}`])
 s(2,T`Servono $L$ metri di rete per tre lati di un recinto rettangolare lungo un muro. Usando tutta la rete, trovare la lunghezza $x$ di ciascun lato perpendicolare al muro in metri e l’area massima in metri quadrati.|A rectangular pen against a wall uses $L$ metres of fencing on three sides. Use all the fencing. Find the length $x$ of each side perpendicular to the wall in metres and the maximum area in square metres.|Un recinto rectangular junto a un muro usa $L$ metros de valla para tres lados. Usando toda la valla, hallar la longitud $x$ de cada lado perpendicular al muro en metros y el área máxima en metros cuadrados.`,
 (a,b)=>[T`L=${4*(3*a+b)}`,T`x=${3*a+b},\quad A_{\max}=${2*(3*a+b)**2}`],
 [2,7],[T`0<x<26,\quad A=x(52-2x)`,T`A=-2(x-13)^2+338`,T`52-2\cdot13=26,\qquad 13\cdot26=338`],
 T`I due lati uguali usano il doppio della misura scelta. La rete residua forma il terzo lato. Il vertice è interno all’intervallo ammesso. La somma $13+13+26=52$ controlla l’uso della rete.|The two equal sides take twice the chosen length. The remaining fencing forms the third side. The vertex lies inside the allowed interval. The sum $13+13+26=52$ checks the total fencing used.|Los dos lados iguales consumen el doble de la medida elegida. La valla restante forma el tercer lado. El vértice está dentro del intervalo permitido. La suma $13+13+26=52$ comprueba el uso de la valla.`)
 s(3,T`Un negozio vende $N$ pezzi al prezzo di $p$ euro ciascuno, con $p$ intero positivo e $N\ge0$. Trovare tutti i prezzi che massimizzano il ricavo e il ricavo massimo in euro.|A shop sells $N$ items at $p$ euros each, with $p$ a positive integer and $N\ge0$. Find every price giving maximum revenue and the maximum revenue in euros.|Una tienda vende $N$ artículos a $p$ euros cada uno, con $p$ entero positivo y $N\ge0$. Hallar todos los precios que maximizan el ingreso y el ingreso máximo en euros.`,
 (a,b)=>[T`N=${a*(2*b+1)}-${a}p`,T`p\in${E(b,b+1)},\quad R_{\max}=${a*b*(b+1)}`],
 [3,7],[T`1\le p\le15,\qquad R=p(45-3p)`,T`p_V=\frac{45}{6}=\frac{15}2`,T`R(7)=7\cdot24=168,\quad R(8)=8\cdot21=168`],
 T`Il ricavo è il prodotto tra prezzo e quantità. La parabola apre verso il basso. Il vertice è a metà fra due interi ammessi che producono lo stesso ricavo. Tutti gli altri prezzi interi sono più lontani dall’asse e rendono meno.|Revenue is price times quantity. The parabola opens downwards. Its vertex lies halfway between two allowed integers with equal revenue. All other integer prices lie farther from the axis and yield less.|El ingreso es el precio por la cantidad. La parábola abre hacia abajo. El vértice está a mitad de camino entre dos enteros permitidos que dan el mismo ingreso. Los demás precios enteros distan más del eje y dan menos.`)
}
