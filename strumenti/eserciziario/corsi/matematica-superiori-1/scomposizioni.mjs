export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,5],[3,7],[4,3],[5,9],[7,6],[9,4]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const quadr=(a,b,c)=>P([a,'x^2'],[b,'x'],[c])
 const trova=T`Trovare $k$ affinché l’uguaglianza valga per ogni valore delle lettere.|Find $k$ so the equality holds for all values of the variables.|Hallar $k$ para que la igualdad se cumpla para todos los valores de las letras.`
 function s(l,t,f,guidaDati,passaggi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(guidaDati){
     const [q,r]=f(...guidaDati)
     guida(t,[q,...passaggi,String(r)],nota)
   }
 }

 const fatt='Scomporre in fattori a coefficienti interi.|Factor over the integers.|Factorizar con coeficientes enteros.'
 const racc='Raccogliere il massimo fattore comune con coefficiente positivo.|Factor out the greatest common monomial with positive coefficient.|Extraer el máximo factor común con coeficiente positivo.'
 parte('raccoglimento','Raccoglimento del monomio comune|Factoring out a common monomial|Extracción del monomio común',['comune','mcd-mcm'])
 s(1,racc,(a,b)=>[T`${a*b}x^3+${a}x^2y`,T`${a}x^2(${b}x+y)`],
 [5,4],[T`20x^3=5x^2\cdot4x`,T`5x^2y=5x^2\cdot y`],
 T`Il coefficiente comune massimo è cinque. Entrambi i termini contengono almeno due fattori $x$. La lettera $y$ manca nel primo termine e resta dentro la somma. Moltiplicando si recuperano i due termini.|The greatest common coefficient is five. Both terms have at least two factors of $x$. The variable $y$ is missing from the first term and stays in the sum. Multiplication recovers both terms.|El máximo coeficiente común es cinco. Ambos términos contienen al menos dos factores $x$. La letra $y$ falta en el primer término y queda dentro de la suma. Al multiplicar se recuperan los dos términos.`)
 s(2,racc,(a,b)=>[T`-${a*b}x^3y^2+${b}x^2y^3-${2*b}x^2y`,T`${b}x^2y(-${a}xy+y^2-2)`])
 s(3,racc,(a,b)=>[T`${2*a}x^{${a}}y^3-${3*a}x^{${a+1}}y^2+${a*b}x^{${a}}y^2z`,T`${a}x^{${a}}y^2(2y-3x+${b}z)`],
 [4,5],[T`\gcd(8,12,20)=4,\qquad M=4x^4y^2`,T`8x^4y^3=M(2y),\quad -12x^5y^2=M(-3x),\quad 20x^4y^2z=M(5z)`],
 T`Per ogni lettera si sceglie l’esponente più piccolo nei tre addendi. La lettera $z$ compare solo nell’ultimo. Gli interi rimasti non hanno divisori comuni maggiori di uno.|For each variable take the smallest exponent among the three terms. Only the last term contains $z$. The remaining integers have no common divisor greater than one.|Para cada letra se toma el menor exponente de los tres sumandos. La letra $z$ aparece solo en el último. Los enteros restantes no tienen divisores comunes mayores que uno.`)

 parte('gruppi','Raccoglimento per gruppi|Factoring by grouping|Factorización por agrupación',['parziale','controlli'])
 s(1,fatt,(a,b)=>[T`${a}x(y+${b})-z(y+${b})`,T`(y+${b})(${a}x-z)`])
 s(2,fatt,(a,b)=>[T`${a}xy+${a*b}x-${b}y-${b*b}`,T`(${a}x-${b})(y+${b})`],
 [5,6],[T`(5xy+30x)+(-6y-36)`,T`5x(y+6)-6(y+6)`],
 T`Si raccolgono $5x$ nella prima coppia e $-6$ nella seconda. I due gruppi mostrano lo stesso binomio, che diventa il fattore comune. Il prodotto dei termini costanti dà $-36$.|Take out $5x$ from the first pair and $-6$ from the second. Both groups now contain the same binomial, which becomes the common factor. The product of constants gives $-36$.|Se extrae $5x$ del primer par y $-6$ del segundo. En ambos grupos aparece el mismo binomio, que pasa a ser factor común. El producto de los términos constantes da $-36$.`)
 s(3,fatt,(a,b)=>[T`${a}x^2+${b}yz-${a*b}xy-xz`,T`(x-${b}y)(${a}x-z)`],
 [3,4],[T`(3x^2-12xy)+(4yz-xz)`,T`3x(x-4y)+z(4y-x)`,T`3x(x-4y)-z(x-4y)`],
 T`Si riordinano i termini e si osserva che i binomi ottenuti sono opposti. Si porta fuori il segno meno dal secondo. Per controllo il prodotto $(-4y)(-z)$ restituisce $4yz$.|Reorder the terms. The two binomials are opposites, so take a minus sign out of the second. As a check the product $(-4y)(-z)$ gives $4yz$.|Se reordenan los términos. Los binomios obtenidos son opuestos y se extrae el signo menos del segundo. El producto $(-4y)(-z)$ devuelve $4yz$.`)

 parte('quadrati','Differenze di quadrati e quadrati perfetti|Differences of squares and perfect squares|Diferencias de cuadrados y cuadrados perfectos',['quadrati','controlli'])
 s(1,fatt,(a,b)=>[T`${a*a}x^2-${b*b}y^2`,T`(${a}x-${b}y)(${a}x+${b}y)`],
 [5,8],[T`25x^2=(5x)^2,\quad64y^2=(8y)^2`,T`A^2-B^2=(A-B)(A+B)`],
 T`I due termini sono quadrati e fra loro c’è una sottrazione. Si scrivono la differenza e la somma delle basi. Nel prodotto i termini $40xy$ e $-40xy$ si cancellano.|The terms are squares separated by subtraction. Write the difference and sum of their bases. In the product the terms $40xy$ and $-40xy$ cancel.|Ambos términos son cuadrados separados por una resta. Se escriben la diferencia y la suma de las bases. En el producto los términos $40xy$ y $-40xy$ se anulan.`)
 s(2,fatt,(a,b)=>[T`${a*a}x^4-${2*a*b}x^2y+${b*b}y^2`,T`(${a}x^2-${b}y)^2`])
 s(3,fatt,(a,b)=>[T`(x+${a}y)^2-${b*b}z^2`,T`(x+${a}y-${b}z)(x+${a}y+${b}z)`],
 [6,5],[T`A=x+6y,\quad B=5z`,T`A^2-B^2=(A-B)(A+B)`],
 T`La prima base contiene due termini. Si conserva tutto il binomio in entrambi i fattori. Con $z=0$ i fattori coincidono e si ritrova il quadrato iniziale.|The first base has two terms. Keep the whole binomial in both factors. At $z=0$ the factors agree and recover the original square.|La primera base tiene dos términos. Se conserva todo el binomio en ambos factores. Con $z=0$ los factores coinciden y se recupera el cuadrado inicial.`)

 parte('monici','Trinomi con primo coefficiente uno|Trinomials with leading coefficient one|Trinomios con coeficiente principal uno',['trinomio','controlli'])
 s(1,fatt,(a,b)=>[quadr(1,a+b+5,a*(b+5)),T`(x+${a})(x+${b+5})`])
 s(2,fatt,(a,b)=>[quadr(1,-a-b-4,a*(b+4)),T`(x-${a})(x-${b+4})`],
 [3,8],[T`36=1\cdot36=2\cdot18=3\cdot12`,T`(-3)(-12)=36,\quad -3-12=-15`],
 T`Il termine noto è positivo e la somma cercata è negativa. Occorrono quindi due numeri negativi. I valori scelti danno sia la somma $-15$ sia il prodotto $36$.|The constant is positive and the required sum is negative. Both numbers must therefore be negative. The chosen values give both the sum $-15$ and the product $36$.|El término independiente es positivo y la suma buscada es negativa. Ambos números deben ser negativos. Los valores elegidos dan la suma $-15$ y el producto $36$.`)
 s(3,fatt,(a,b)=>[P([1,'x^2'],[b-a,'xy'],[-a*b,'y^2']),T`(x-${a}y)(x+${b}y)`],
 [6,5],[T`(-6)\cdot5=-30,\quad -6+5=-1`,T`x^2-6xy+5xy-30y^2`],
 T`Il prodotto negativo richiede segni opposti. La somma negativa assegna il segno meno al numero con valore assoluto maggiore. I due prodotti misti sommano $-xy$.|A negative product requires opposite signs. The negative sum puts the minus sign on the number of greater magnitude. The two cross terms add up to $-xy$.|Un producto negativo requiere signos opuestos. La suma negativa asigna el signo menos al número con mayor valor absoluto. Los dos términos mixtos suman $-xy$.`)


 parte('generali','Trinomi con primo coefficiente diverso da uno|Trinomials with other leading coefficients|Trinomios con coeficiente principal distinto de uno',['trinomio-generale','parziale','controlli'])
 s(1,trova,(a,b)=>[T`${a}x^2+kx+${b}=(${a}x+${b})(x+1)`,'k='+(a+b)])
 s(2,fatt,(a,b)=>[quadr(a,a*b+1,b),T`(${a}x+1)(x+${b})`],
 [4,8],[T`4\cdot8=32,\quad 32+1=33`,T`4x^2+32x+x+8`,T`4x(x+8)+(x+8)`],
 T`Si cercano due numeri di prodotto $32$ e somma $33$. I due nuovi termini lineari consentono il raccoglimento per gruppi. Lo sviluppo restituisce $32x+x=33x$.|Find two numbers with product $32$ and sum $33$. Splitting the linear term allows grouping. Expanding gives $32x+x=33x$.|Se buscan dos números de producto $32$ y suma $33$. Al separar el término lineal se puede agrupar. El desarrollo devuelve $32x+x=33x$.`)
 s(3,fatt,(a,b)=>[quadr(a*b,b-a,-1),T`(${a}x+1)(${b}x-1)`],
 [3,8],[T`(-3)\cdot8=24(-1),\qquad -3+8=5`,T`24x^2-3x+8x-1`,T`3x(8x-1)+(8x-1)`],
 T`Il termine noto negativo richiede due numeri di segno opposto. Dopo aver spezzato il termine lineare compare il fattore $8x-1$. Moltiplicando i due termini di primo grado dei fattori si ritrova $24x^2$.|The negative constant requires two numbers of opposite sign. Splitting the linear term reveals the factor $8x-1$. Multiplying the linear terms in the factors recovers $24x^2$.|El término independiente negativo pide dos números de signos opuestos. Tras separar el término lineal aparece el factor $8x-1$. El producto de los términos lineales de los factores devuelve $24x^2$.`)

 parte('catene','Scomposizioni a più passaggi|Factoring in several steps|Factorizaciones en varios pasos',['completa','quadrati','trinomio'])
 s(1,fatt,(a,b)=>[T`${a}x^3-${a*b*b}x`,T`${a}x(x-${b})(x+${b})`],
 [6,4],[T`6x^3-96x=6x(x^2-16)`,T`x^2-16=(x-4)(x+4)`],
 T`Il primo passaggio mette in evidenza $6x$. Resta una differenza di quadrati. Per controllo il prodotto dei termini costanti dei binomi è $-16$, da cui si ritrova $-96x$.|First factor out $6x$. The remaining factor is a difference of squares. The constants multiply to $-16$, recovering $-96x$.|Primero se extrae $6x$. Queda una diferencia de cuadrados. El producto de los términos independientes es $-16$ y se recupera $-96x$.`)
 s(2,fatt,(a,b)=>[T`${b}x^4+${2*a*b}x^3y+${a*a*b}x^2y^2`,T`${b}x^2(x+${a}y)^2`])
 s(3,fatt,(a,b)=>[T`${a}x^4-${a*b}x^3-${a}x^2+${a*b}x`,T`${a}x(x-${b})(x-1)(x+1)`],
 [4,6],[T`4x(x^3-6x^2-x+6)`,T`4x[x^2(x-6)-(x-6)]`,T`4x(x-6)(x^2-1)`],
 T`Dopo aver tolto il monomio comune si raggruppano i primi due e gli ultimi due termini. Si raccoglie $x-6$ e si scompone la differenza di quadrati. I quattro fattori di primo grado ricostruiscono il grado iniziale.|After removing the common monomial, group the first pair and the last pair. Take out $x-6$ and factor the difference of squares. Four linear factors recover the original degree.|Tras extraer el monomio común se agrupan los dos primeros términos y los dos últimos. Se extrae $x-6$ y se factoriza la diferencia de cuadrados. Los cuatro factores lineales recuperan el grado inicial.`)

 parte('zeri','Zeri e segni dei prodotti|Zeros and signs of products|Ceros y signos de productos',['zeri','quadrati','completa'])
 s(1,'Elencare tutti i valori reali che annullano il prodotto, senza ripetizioni.|List all distinct real zeros of the product.|Enumerar sin repeticiones todos los ceros reales del producto.',
 (a,b)=>[T`(x+${a})^2(x-${b})`,T`x\in\{-${a},${b}\}`])
 s(2,T`Trovare lo zero $u$ dove il prodotto cambia segno e lo zero $v$ dove conserva lo stesso segno.|Find the zero $u$ where the sign changes and the zero $v$ where it stays the same.|Hallar el cero $u$ donde cambia el signo y el cero $v$ donde se mantiene.`,
 (a,b)=>[T`(x-${a})^2(x+${b})^3`,T`u=-${b},\quad v=${a}`],
 [5,4],[T`(x-5)^2=0\iff x=5`,T`(x+4)^3=0\iff x=-4`],
 T`Il quadrato è positivo da entrambi i lati del proprio zero. Il cubo ha il segno della base e quindi cambia segno in $-4$. Per esempio il prodotto è negativo a $-5$ e positivo a $0$.|The square is positive on both sides of its zero. The cube has its base’s sign and changes sign at $-4$. For example, the product is negative at $-5$ and positive at $0$.|El cuadrado es positivo a ambos lados de su cero. El cubo tiene el signo de su base y cambia de signo en $-4$. Por ejemplo, el producto es negativo en $-5$ y positivo en $0$.`)
 s(3,T`Trovare i valori di $x$ per cui il prodotto è strettamente negativo.|Find all values of $x$ giving a strictly negative product.|Hallar los valores de $x$ que dan un producto estrictamente negativo.`,
 (a,b)=>[T`x^2(x+${a})(x-${b})`,T`-${a}<x<0\quad\lor\quad 0<x<${b}`],
 [3,8],[T`x^2>0\iff x\ne0`,T`(x+3)(x-8)<0\iff -3<x<8`],
 T`I fattori lineari hanno segno opposto fra i due zeri. Il quadrato è positivo salvo in zero, che va escluso. Anche gli estremi sono esclusi perché il prodotto lì vale zero.|The linear factors have opposite signs between their zeros. The square is positive except at zero, which must be excluded. Both endpoints are also excluded since the product vanishes there.|Los factores lineales tienen signos opuestos entre sus ceros. El cuadrado es positivo excepto en cero, que se excluye. También se excluyen los extremos porque allí se anula el producto.`)

 parte('divisori','Divisori e multipli di monomi|Divisors and multiples of monomials|Divisores y múltiplos de monomios',['mcd-mcm','comune'])
 s(1,'Trovare il massimo comune divisore con coefficiente positivo.|Find the greatest common divisor with positive coefficient.|Hallar el máximo común divisor con coeficiente positivo.',
 (a,b)=>[T`${a*2}x^3y^${b},\quad ${3*a}xy^2z`,T`${a}xy^2`],
 [6,5],[T`12=2\cdot6,\quad18=3\cdot6`,T`\min(3,1)=1,\quad\min(5,2)=2,\quad\min(0,1)=0`],
 T`Per ogni lettera si sceglie l’esponente più piccolo. La lettera $z$ è assente dal primo monomio. Il risultato divide entrambi, con quozienti $2x^2y^3$ e $3z$.|Take the smaller exponent of each variable. The first monomial lacks $z$. The result divides both, with quotients $2x^2y^3$ and $3z$.|Para cada letra se toma el menor exponente. La letra $z$ falta en el primer monomio. El resultado divide ambos y da los cocientes $2x^2y^3$ y $3z$.`)
 s(2,'Trovare il minimo comune multiplo con coefficiente positivo.|Find the least common multiple with positive coefficient.|Hallar el mínimo común múltiplo con coeficiente positivo.',
 (a,b)=>[T`${4*a}x^${b}y,\quad ${6*a}x^2z^3`,T`${12*a}x^${b}yz^3`])
 s(3,T`Dati due monomi $A,B$ e il loro massimo comune divisore $D$, trovare il monomio $M$ tale che $MD=AB$.|Given monomials $A,B$ and their greatest common divisor $D$, find the monomial $M$ satisfying $MD=AB$.|Dados dos monomios $A,B$ y su máximo común divisor $D$, hallar el monomio $M$ tal que $MD=AB$.`,
 (a,b)=>[T`A=${a*b}x^2y,\quad B=${a*(b+1)}xy^3,\quad D=${a}xy`,T`M=${a*b*(b+1)}x^2y^3`],
 [3,4],[T`AB=12\cdot15x^3y^4=180x^3y^4`,T`M=\frac{180x^3y^4}{3xy}=60x^2y^3\quad(x\ne0,\ y\ne0)`],
 T`Per ottenere il monomio si dividono i coefficienti e si sottraggono gli esponenti. Moltiplicando il risultato per $D$ si ricostruisce $AB$ anche quando una lettera è zero. Questo è il minimo comune multiplo.|Divide the coefficients and subtract the exponents. Multiplying by $D$ recovers $AB$ even when a variable is zero. This is the least common multiple.|Se dividen los coeficientes y se restan los exponentes. Multiplicar por $D$ devuelve $AB$ incluso cuando una letra vale cero. Este es el mínimo común múltiplo.`)
}
