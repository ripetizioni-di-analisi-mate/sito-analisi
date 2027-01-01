export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,5],[3,7],[4,3],[5,9],[7,6],[9,4]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const quadr=(a,b,c)=>P([a,'x^2'],[b,'x'],[c])
 const rid='Semplificare e scrivere in forma ridotta.|Simplify and collect like terms.|Simplificar y reducir los términos semejantes.'
 const trova=T`Trovare $k$ affinché l’uguaglianza valga per ogni valore delle lettere.|Find $k$ so the equality holds for all values of the variables.|Hallar $k$ para que la igualdad se cumpla para todos los valores de las letras.`
 function s(l,t,f,guidaDati,passaggi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(guidaDati){
     const [q,r]=f(...guidaDati)
     guida(t,[q,...passaggi,String(r)],nota)
   }
 }

 parte('lettere','Coefficienti e gradi dei monomi|Coefficients and degrees of monomials|Coeficientes y grados de monomios',['monomi','grado'])
 s(1,T`Indicare il coefficiente $c$ e il grado complessivo $g$.|State the coefficient $c$ and total degree $g$.|Indicar el coeficiente $c$ y el grado total $g$.`,
 (a,b)=>[T`-${b}x^{${a}}y^2z`,T`c=-${b},\quad g=${a+3}`],
 [6,11],[T`-11x^6y^2z=(-11)\cdot x^6\cdot y^2\cdot z^1`,T`6+2+1=9`],
 T`Il segno meno fa parte del coefficiente. Per il grado si sommano solo gli esponenti delle lettere. Anche $z$ conta una volta, perché compare come fattore.|The minus sign belongs to the coefficient. Only exponents of variables enter the degree. The factor $z$ counts once because it appears in the product.|El signo menos forma parte del coeficiente. Para el grado se suman solo los exponentes de las letras. El factor $z$ cuenta una vez porque aparece en el producto.`)
 s(2,T`Calcolare il grado $g_x$ rispetto a $x$ e il grado complessivo $g$ dopo la riduzione.|Find the degree $g_x$ in $x$ and total degree $g$ after simplification.|Calcular el grado $g_x$ en $x$ y el grado total $g$ tras simplificar.`,
 (a,b)=>[T`${a}x^2y^{${b}}x^3y`,T`g_x=5,\quad g=${b+6}`])
 s(3,T`Trovare l’esponente intero $k$ che dà al monomio il grado complessivo indicato da $g$.|Find the integer exponent $k$ giving the stated total degree $g$.|Hallar el exponente entero $k$ que da al monomio el grado total indicado por $g$.`,
 (a,b)=>[T`-${b}x^{${a}}y^kz^2,\quad g=${a+b+2}`,'k='+b],
 [4,8],[T`4+k+2=14`,T`k=14-6`],
 T`Il coefficiente non entra nel grado. Si tolgono dal grado richiesto i due esponenti noti e si controlla la somma $4+8+2=14$.|The coefficient does not affect the degree. Subtract the known exponents from the target degree and check the sum $4+8+2=14$.|El coeficiente no afecta al grado. Se restan del grado pedido los dos exponentes conocidos y se comprueba la suma $4+8+2=14$.`)

 parte('riduzione','Termini simili e grado dopo le cancellazioni|Like terms and degree after cancellation|Términos semejantes y grado tras las cancelaciones',['grado','somme'])
 s(1,rid,(a,b)=>[T`${a}x^2y-${b}xy^2+${b}x^2y+xy^2`,P([a+b,'x^2y'],[1-b,'xy^2'])])
 s(2,T`Ridurre il polinomio e indicarne il grado complessivo $g$.|Simplify the polynomial and give its total degree $g$.|Reducir el polinomio e indicar el grado total $g$.`,
 (a,b)=>[T`${a}x^{${b+3}}+xy^{${b}}-${a}x^{${b+3}}+${b}x^2`,T`xy^{${b}}+${b}x^2,\quad g=${b+1}`],
 [8,2],[T`8x^5-8x^5=0`,T`xy^2+2x^2,\qquad 1+2=3>2`],
 T`Le due potenze di grado cinque sono opposte. Fra i termini rimasti conta il grado maggiore. In $xy^2$ si sommano gli esponenti delle due lettere.|The two fifth-degree terms are opposites. Use the higher degree of the remaining terms. In $xy^2$ add the exponents of both variables.|Los dos términos de grado cinco son opuestos. Se toma el mayor grado de los restantes. En $xy^2$ se suman los exponentes de ambas letras.`)
 s(3,T`Per quale numero $k$ il polinomio ha grado esattamente due in $x$?|For which number $k$ is the polynomial of degree exactly two in $x$?|¿Para qué número $k$ el polinomio tiene grado exactamente dos en $x$?`,
 (a,b)=>[T`kx^3+${a}x^2-${b}x^3+x-${a}`,'k='+b],
 [6,4],[T`(k-4)x^3+6x^2+x-6`,T`k-4=0,\qquad 6\ne0`],
 T`Per eliminare il termine cubico il suo coefficiente deve essere zero. Il termine quadratico rimane perché il suo coefficiente è sei. Il grado richiesto è quindi esatto.|The cubic coefficient must vanish. The quadratic term remains because its coefficient is six, so the required degree is exact.|El coeficiente cúbico debe anularse. El término cuadrático se conserva porque su coeficiente es seis. El grado pedido es por tanto exacto.`)

 parte('opposti','Opposti e sottrazioni|Opposites and subtraction|Opuestos y restas',['somme','grado'])
 s(1,rid,(a,b)=>[T`-(${a}x^2-${b}x+${a+b})`,quadr(-a,b,-a-b)])
 s(2,rid,(a,b)=>[T`(${a}x^2-${b}x+1)-(${b}x^2+x-${a})`,quadr(a-b,-b-1,1+a)],
 [6,7],[T`6x^2-7x+1-7x^2-x+6`,T`(6-7)x^2+(-7-1)x+1+6`],
 T`Si cambia il segno di ogni termine del secondo polinomio. Il termine noto diventa $1+6=7$. Aggiungendo il polinomio sottratto si ritorna a quello iniziale.|Change the sign of every term in the second polynomial. The constant term becomes $1+6=7$. Adding back the subtracted polynomial recovers the first one.|Se cambia el signo de cada término del segundo polinomio. El término independiente resulta $1+6=7$. Al sumar el polinomio restado se recupera el primero.`)
 s(3,rid,(a,b)=>[T`${a}x-[${b}y-(${a}y-${b}x+${a*b})]`,P([a-b,'x'],[a-b,'y'],[a*b])],
 [8,5],[T`8x-[5y-8y+5x-40]`,T`8x+3y-5x+40`],
 T`Si esegue prima la differenza interna. Il segno meno esterno cambia ancora una volta i segni. Il termine $40$ ha subito due cambi di segno e torna positivo.|Work out the inner subtraction first. The outer minus changes signs once more. The term $40$ changes sign twice and ends up positive.|Primero se efectúa la resta interior. El signo menos exterior vuelve a cambiar los signos. El término $40$ cambia de signo dos veces y vuelve a ser positivo.`)

 parte('prodotti','Dai monomi alla proprietà distributiva|From monomials to the distributive property|De los monomios a la propiedad distributiva',['prodotti','somme'])
 s(1,rid,(a,b)=>[T`(-${a}xy^2)(${b}x^2y^3)`,T`-${a*b}x^3y^5`],
 [4,8],[T`(-4)\cdot8\cdot x^{1+2}y^{2+3}`,T`(-4)\cdot8=-32`],
 T`Il prodotto è negativo perché un solo fattore ha coefficiente negativo. Si sommano gli esponenti di ogni lettera. Il grado finale è la somma dei gradi $3+5=8$.|Exactly one coefficient is negative, so the product is negative. Add exponents for each variable. The final degree is the sum of degrees $3+5=8$.|Solo un coeficiente es negativo y el producto es negativo. Se suman los exponentes de cada letra. El grado final es la suma de grados $3+5=8$.`)
 s(2,rid,(a,b)=>[T`-${a}xy(${b}x^2-2y+${a})`,P([-a*b,'x^3y'],[2*a,'xy^2'],[-a*a,'xy'])])
 s(3,rid,(a,b)=>[T`(${a}x+2y)(3x-${b}y)`,P([3*a,'x^2'],[6-a*b,'xy'],[-2*b,'y^2'])],
 [6,5],[T`18x^2-30xy+6xy-10y^2`,T`-30xy+6xy=-24xy`],
 T`Ciascun termine del primo binomio moltiplica entrambi i termini dell’altro. Si sommano soltanto i prodotti con la stessa parte letterale. Ponendo $x=0$ resta $-10y^2$ in entrambe le forme.|Multiply each term of the first binomial by both terms of the other. Combine only terms with matching variables and exponents. At $x=0$ both forms give $-10y^2$.|Cada término del primer binomio multiplica a ambos del segundo. Se suman solo los productos con la misma parte literal. Con $x=0$ queda $-10y^2$ en ambas formas.`)


 parte('quozienti','Divisioni e valori esclusi|Division and excluded values|Divisiones y valores excluidos',['quozienti','monomi'])
 const div='Semplificare e indicare le condizioni di esistenza del quoziente iniziale.|Simplify and give the restrictions on the original quotient.|Simplificar e indicar las condiciones de existencia del cociente inicial.'
 const xy=T`,\quad x\ne0,\quad y\ne0`
 s(1,div,(a,b)=>[T`\frac{${a*b}x^{${a+1}}y^2}{-${a}x^{${a}}}`,T`-${b}xy^2,\quad x\ne0`])
 s(2,div,(a,b)=>[T`\frac{-${a*b}x^3y^{${2*b}}}{-${a}x^3y^{${b}}}`,T`${b}y^{${b}}`+xy],
 [8,2],[T`-8x^3y^2\ne0\iff x\ne0,\ y\ne0`,T`\frac{-16}{-8}\cdot\frac{x^3}{x^3}\cdot\frac{y^4}{y^2}=2\cdot1\cdot y^2`],
 T`Si escludono prima gli zeri del denominatore. Le potenze di $x$ si cancellano, ma la restrizione rimane. Moltiplicando per il denominatore si ritrova $-16x^3y^4$.|Exclude the denominator’s zeros first. The powers of $x$ cancel but the restriction remains. Multiplying by the denominator recovers $-16x^3y^4$.|Se excluyen primero los ceros del denominador. Las potencias de $x$ se cancelan y se mantiene la restricción. Al multiplicar por el denominador se recupera $-16x^3y^4$.`)
 s(3,div,(a,b)=>[T`\frac{(-${a}x^2y)(${b}xy^{${a}})}{${a*b}x^4y^2}`,T`-\frac{${a===2?'y':'y^'+(a-1)}}{x}`+xy],
 [3,8],[T`24x^4y^2\ne0\iff x\ne0,\ y\ne0`,T`\frac{-24x^3y^4}{24x^4y^2}=-\frac{x^3y^2\cdot y^2}{x^3y^2\cdot x}`],
 T`Il numeratore contiene solo tre fattori $x$ e il denominatore ne contiene quattro. Ne resta uno sotto la linea di frazione. La restrizione su $y$ vale anche se al denominatore semplificato non compare più.|There are three factors of $x$ above the fraction bar and four below it. One stays below the bar. The restriction on $y$ still holds after cancellation.|En el numerador hay tres factores $x$ y en el denominador cuatro. Queda uno debajo de la línea de fracción. La restricción sobre $y$ permanece tras simplificar.`)

 parte('potenze','Potenze e posizione del segno meno|Powers and the position of a minus sign|Potencias y posición del signo menos',['potenze-di-monomi','prodotti'])
 s(1,rid,(a,b)=>[T`(-${a}xy^{${b}})^2`,T`${a*a}x^2y^{${2*b}}`])
 s(2,rid,(a,b)=>[T`-(-${a}x^2y)^3+${b}x^6y^3`,T`${a**3+b}x^6y^3`],
 [2,9],[T`(-2x^2y)^3=-8x^6y^3`,T`-(-8x^6y^3)+9x^6y^3=(8+9)x^6y^3`],
 T`Il cubo conserva il segno negativo della base. Il meno esterno prende poi l’opposto del cubo. Con entrambe le lettere uguali a uno il calcolo diventa $8+9=17$.|The cube keeps the negative sign of its base. The outer minus then negates the cube. Setting both variables to one gives $8+9=17$.|El cubo conserva el signo negativo de la base. El menos exterior toma el opuesto del cubo. Con ambas letras iguales a uno resulta $8+9=17$.`)
 s(3,rid,(a,b)=>[T`\left(-\frac{${a}}{${b}}x^2y\right)^2(-${b*b}xy^2)`,T`-${a*a}x^5y^4`],
 [5,4],[T`\left(-\frac54 x^2y\right)^2=\frac{25}{16}x^4y^2`,T`\frac{25}{16}(-16)x^{4+1}y^{2+2}`],
 T`Si elevano al quadrato sia il numeratore sia il denominatore. Il secondo fattore è negativo e cancella il denominatore numerico. Gli esponenti danno grado complessivo $5+4=9$.|Square both numerator and denominator. The second factor is negative and cancels the numerical denominator. The exponents give total degree $5+4=9$.|Se elevan al cuadrado el numerador y el denominador. El segundo factor es negativo y cancela el denominador numérico. Los exponentes dan grado total $5+4=9$.`)

 parte('valori','Sostituzioni e identità|Substitution and identities|Sustituciones e identidades',['valore','identita','grado'])
 s(1,T`Calcolare il valore per $x=-2$ e $y=3$.|Evaluate at $x=-2$ and $y=3$.|Evaluar en $x=-2$ e $y=3$.`,
 (a,b)=>[T`${a}xy^2-${b}x^2+y`,-18*a-4*b+3],
 [3,8],[T`3(-2)\cdot3^2-8(-2)^2+3`,T`-54-32+3`],
 T`Si racchiude il numero negativo fra parentesi. Nel primo termine compare una volta, nel secondo compare al quadrato. I primi due termini sono quindi entrambi negativi.|Enclose the negative number in parentheses. It appears once in the first term and is squared in the second. Both initial terms are therefore negative.|Se escribe el número negativo entre paréntesis. En el primer término aparece una vez y en el segundo al cuadrado. Los dos primeros términos son negativos.`)
 s(2,T`Valutare il primo membro meno il secondo per $x=-1$ e usare il risultato come controesempio all’identità proposta.|Compute the left side minus the right side at $x=-1$ and use it as a counterexample to the proposed identity.|Calcular el primer miembro menos el segundo para $x=-1$ y usar el resultado como contraejemplo a la identidad propuesta.`,
 (a,b)=>[T`${a}(x-${b})=${a}x-${b}`,'D='+(-(a-1)*b)])
 s(3,trova,(a,b)=>[T`${a}(2x-${b})+kx=${2*a+b}x-${a*b}`,'k='+b],
 [4,6],[T`8x-24+kx=14x-24`,T`8+k=14,\qquad 14-8=6`],
 T`I termini noti coincidono. Si confrontano i coefficienti di $x$. Sostituendo il valore trovato si ottiene $14x-24$ da entrambe le parti per ogni numero reale.|The constants agree. Compare the coefficients of $x$. Substituting the result gives $14x-24$ on both sides for every real number.|Los términos independientes coinciden. Se comparan los coeficientes de $x$. Al sustituir el valor obtenido resulta $14x-24$ en ambos miembros para cualquier número real.`)

 parte('misure','Perimetri e aree per parti|Perimeters and areas by parts|Perímetros y áreas por partes',['modelli','prodotti','somme'])
 const lati=t=>[T`Le lunghezze sono in centimetri e $x>0$.`,T`Lengths are in centimetres and $x>0$.`,T`Las longitudes están en centímetros y $x>0$.`].map((v,j)=>v+' '+t.split('|')[j]).join('|')
 s(1,lati(T`Trovare il perimetro del rettangolo di dimensioni $u,v$.|Find the perimeter of a rectangle with dimensions $u,v$.|Hallar el perímetro del rectángulo de dimensiones $u,v$.`),
 (a,b)=>[T`u=${a}x+${b},\quad v=x+${a}`,T`P=${2*a+2}x+${2*(a+b)}`])
 s(2,lati(T`Dal rettangolo di lati $u,v$ si toglie da un angolo un quadrato di lato $x$. Calcolare l’area rimasta in centimetri quadrati.|From a rectangle with sides $u,v$ remove a square of side $x$ at one corner. Find the remaining area in square centimetres.|Se quita de una esquina del rectángulo de lados $u,v$ un cuadrado de lado $x$. Hallar el área restante en centímetros cuadrados.`),
 (a,b)=>[T`u=${a}x+1,\quad v=x+${b}`,'A='+quadr(a-1,a*b+1,b)],
 [4,5],[T`A=(4x+1)(x+5)-x^2`,T`A=4x^2+20x+x+5-x^2`],
 T`Entrambi i lati superano quello del quadrato. Si sottrae la sua area da quella del rettangolo e si riducono i termini simili. Con $x=1$ si ottiene $5\cdot6-1=29$.|Both sides exceed the side of the square. Subtract its area from the rectangle and combine like terms. At $x=1$ this gives $5\cdot6-1=29$.|Ambos lados superan al del cuadrado. Se resta su área de la del rectángulo y se reducen términos semejantes. Con $x=1$ resulta $5\cdot6-1=29$.`)
 s(3,lati(T`Due rettangoli di basi $u,v$ e altezze rispettive $x,2x$ si affiancano senza sovrapporsi lungo il lato di lunghezza $x$ del primo. Calcolare il perimetro esterno.|Rectangles with bases $u,v$ and respective heights $x,2x$ stand side by side without overlap along the first rectangle’s side of length $x$. Find the outer perimeter.|Dos rectángulos de bases $u,v$ y alturas respectivas $x,2x$ se unen sin solaparse por el lado de longitud $x$ del primero. Hallar el perímetro exterior.`),
 (a,b)=>[T`u=x+${a},\quad v=${b}x+1`,'P='+quadr(0,2*b+6,2*a+2)],
 [8,3],[T`P=2(x+8+x)+2(3x+1+2x)-2x`,T`P=4x+16+10x+2-2x`],
 T`Sommando i perimetri il lato condiviso viene contato due volte. Lo si toglie entrambe le volte perché è interno. A $x=1$ i due perimetri sommano $32$ e il contorno misura $30$.|Adding the perimeters counts the common edge twice. Subtract both copies because the edge is internal. At $x=1$ the perimeters sum to $32$ and the outline measures $30$.|Al sumar los perímetros el lado común se cuenta dos veces. Se restan ambas copias porque es interior. Con $x=1$ los perímetros suman $32$ y el contorno mide $30$.`)
}
