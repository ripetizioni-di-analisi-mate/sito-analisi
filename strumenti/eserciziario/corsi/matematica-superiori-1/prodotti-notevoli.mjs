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

 parte('identita','Verifica di identità|Checking identities|Comprobación de identidades',['identita','coefficienti'])
 s(1,T`Calcolare il primo membro meno il secondo per $x=1$. Il risultato mostra che l’uguaglianza proposta non è un’identità.|Find the left side minus the right side at $x=1$. The result shows the proposed equality is not an identity.|Calcular el primer miembro menos el segundo para $x=1$. El resultado muestra que la igualdad propuesta no es una identidad.`,
 (a,b)=>[T`(${a}x+${b})^2=${a*a}x^2+${b*b}`,'D='+2*a*b],
 [4,5],[T`(4+5)^2=81,\qquad 16+25=41`,T`D=81-41`],
 T`Un solo valore con risultati diversi esclude l’identità. La differenza coincide con il doppio prodotto $2\cdot4\cdot5$ trascurato al secondo membro.|One input with different results rules out an identity. The difference equals the missing cross term $2\cdot4\cdot5$ on the right.|Un solo valor con resultados distintos descarta la identidad. La diferencia coincide con el doble producto $2\cdot4\cdot5$ omitido en el segundo miembro.`)
 s(2,trova,(a,b)=>[T`(${a}x+1)(x+${b})=${a}x^2+kx+${b}`,'k='+(a*b+1)])
 s(3,trova,(a,b)=>[T`(x+${a})(x-${b})+kx=x^2-${a*b}`,'k='+(b-a)],
 [8,3],[T`x^2-3x+8x-24+kx=x^2-24`,T`5+k=0`],
 T`Si svolge il prodotto e si confrontano i coefficienti del termine lineare. A destra quel termine è assente. Con $k=-5$ i termini lineari si annullano, mentre il grado due e il termine noto coincidono.|Expand and compare the linear coefficients. There is no linear term on the right. At $k=-5$ the linear terms cancel and both the quadratic and constant terms agree.|Se desarrolla y se comparan los coeficientes lineales. A la derecha falta el término lineal. Con $k=-5$ se anulan los términos lineales y coinciden el cuadrático y el independiente.`)

 parte('quadrati','Quadrati di somme e differenze|Squares of sums and differences|Cuadrados de sumas y diferencias',['quadrati','identita'])
 s(1,rid,(a,b)=>[T`(${a}x+${b}y)^2`,P([a*a,'x^2'],[2*a*b,'xy'],[b*b,'y^2'])])
 s(2,rid,(a,b)=>[T`(${a}x^2-${b}y)^2`,P([a*a,'x^4'],[-2*a*b,'x^2y'],[b*b,'y^2'])],
 [3,5],[T`(3x^2)^2-2(3x^2)(5y)+(5y)^2`,T`(3x^2)^2=9x^4,\qquad 2\cdot3\cdot5=30`],
 T`Si elevano al quadrato i due monomi e si sottrae il doppio prodotto. Il quadrato del primo termine contiene $x^4$. Per $x=0$ resta $25y^2$, quindi il termine finale è positivo.|Square each monomial and subtract twice their product. The first square contains $x^4$. At $x=0$ the result is $25y^2$, so the final term is positive.|Se elevan al cuadrado ambos monomios y se resta el doble producto. El primer cuadrado contiene $x^4$. Con $x=0$ queda $25y^2$ y el término final es positivo.`)
 s(3,rid,(a,b)=>[T`\left(-\frac{x}{${a}}+${a*b}y\right)^2`,T`\frac{x^2}{${a*a}}-${2*b}xy+${(a*b)**2}y^2`],
 [2,3],[T`\left(-\frac x2\right)^2+2\left(-\frac x2\right)(6y)+(6y)^2`,T`2\left(-\frac x2\right)(6y)=-6xy`],
 T`Nel primo quadrato anche il denominatore viene elevato al quadrato. Il termine misto è negativo. Come controllo, ponendo $x=2$ e $y=1$ si ottiene $1-12+36=25$.|Square the denominator too in the first term. The cross term is negative. As a check, setting $x=2$ and $y=1$ gives $1-12+36=25$.|En el primer término también se eleva el denominador al cuadrado. El término mixto es negativo. Para comprobar, con $x=2$ e $y=1$ resulta $1-12+36=25$.`)

 parte('coniugati','Somma per differenza|Product of a sum and a difference|Suma por diferencia',['somma-differenza','quadrati'])
 s(1,rid,(a,b)=>[T`(${a}y-${b}x)(${b}x+${a}y)`,T`${a*a}y^2-${b*b}x^2`],
 [5,4],[T`(5y-4x)(5y+4x)`,T`(5y)^2-(4x)^2`],
 T`Si cambia l’ordine nella somma per riconoscere il termine con lo stesso segno. Il suo quadrato viene per primo. Svolgendo il prodotto, $20xy$ e $-20xy$ si cancellano.|Reorder the sum to see which term keeps its sign. Its square comes first. On expansion, $20xy$ and $-20xy$ cancel.|Se reordena la suma para ver qué término conserva el signo. Su cuadrado va primero. Al desarrollar se cancelan $20xy$ y $-20xy$.`)
 s(2,rid,(a,b)=>[T`(${a}x^2y+${b})(${a}x^2y-${b})`,T`${a*a}x^4y^2-${b*b}`])
 s(3,rid,(a,b)=>[T`(x+${a}y+${b})(x+${a}y-${b})`,P([1,'x^2'],[2*a,'xy'],[a*a,'y^2'],[-b*b])],
 [6,4],[T`A=x+6y,\quad (A+4)(A-4)=A^2-16`,T`A^2=x^2+12xy+36y^2`],
 T`La parte comune è l’intero binomio $x+6y$. Prima si usa la differenza di quadrati, poi si sviluppa il quadrato rimasto. Per $x=y=0$ si ritrova $-16$.|The common part is the whole binomial $x+6y$. Apply the difference of squares and then expand the remaining square. At $x=y=0$ the answer is $-16$.|La parte común es todo el binomio $x+6y$. Primero se usa la diferencia de cuadrados y luego se desarrolla el cuadrado restante. Con $x=y=0$ se obtiene $-16$.`)

 parte('cubi','Cubi e termini misti|Cubes and mixed terms|Cubos y términos mixtos',['cubi','quadrati'])
 const cub=(a,b)=>P([a**3,'x^3'],[3*a*a*b,'x^2y'],[3*a*b*b,'xy^2'],[b**3,'y^3'])
 s(1,T`Indicare il coefficiente $c$ del termine $x^2y$ nello sviluppo.|Give the coefficient $c$ of $x^2y$ in the expansion.|Indicar el coeficiente $c$ del término $x^2y$ en el desarrollo.`,
 (a,b)=>[T`(${a}x+${b}y)^3`,'c='+3*a*a*b])
 s(2,rid,(a,b)=>[T`(${a}x-${b}y)^3`,cub(a,-b)],
 [3,2],[T`(3x)^3-3(3x)^2(2y)+3(3x)(2y)^2-(2y)^3`,T`3\cdot9\cdot2=54,\qquad 3\cdot3\cdot4=36`],
 T`Il segno dipende da quante volte compare il secondo termine. Il secondo e il quarto contributo sono negativi. Con $x=y=1$ si controlla $27-54+36-8=1$.|The sign depends on how often the second term occurs. The second and fourth contributions are negative. At $x=y=1$ check that $27-54+36-8=1$.|El signo depende de cuántas veces aparece el segundo término. La segunda y la cuarta contribución son negativas. Con $x=y=1$ se comprueba $27-54+36-8=1$.`)
 s(3,rid,(a,b)=>[T`(${a}x+${b}y)^3-(${a}x-${b}y)^3`,P([6*a*a*b,'x^2y'],[2*b**3,'y^3'])],
 [2,3],[T`(2x+3y)^3=8x^3+36x^2y+54xy^2+27y^3`,T`(2x-3y)^3=8x^3-36x^2y+54xy^2-27y^3`,T`2\cdot36x^2y+2\cdot27y^3`],
 T`Sottraendo i cubi si eliminano i termini con potenze pari di $y$ e si raddoppiano quelli con potenze dispari. Per $y=0$ i cubi coincidono e il risultato si annulla.|Subtracting cancels terms with even powers of $y$ and doubles terms with odd powers. At $y=0$ the cubes coincide and the result vanishes.|Al restar los cubos se cancelan las potencias pares de $y$ y se duplican las impares. Para $y=0$ los cubos coinciden y el resultado se anula.`)


 parte('trinomi','Tre quadrati e tre doppi prodotti|Three squares and three cross terms|Tres cuadrados y tres dobles productos',['trinomio','quadrati'])
 s(1,T`Trovare il termine noto $c$ nello sviluppo.|Find the constant term $c$ in the expansion.|Hallar el término independiente $c$ en el desarrollo.`,
 (a,b)=>[T`(${a}x-y-${b})^2`,'c='+b*b],
 [4,6],[T`x=0,\quad y=0`,T`(4\cdot0-0-6)^2=(-6)^2`],
 T`Azzerando tutte le lettere si annullano i termini che le contengono. Rimane il quadrato del numero negativo. I doppi prodotti contengono sempre almeno una lettera.|Setting every variable to zero removes all variable terms. Only the square of the negative number remains. Each cross term contains at least one variable.|Al anular todas las letras desaparecen los términos que las contienen. Queda el cuadrado del número negativo. Cada doble producto contiene al menos una letra.`)
 s(2,rid,(a,b)=>[T`(x-${a}y+${b})^2`,P([1,'x^2'],[a*a,'y^2'],[-2*a,'xy'],[2*b,'x'],[-2*a*b,'y'],[b*b])])
 s(3,rid,(a,b)=>[T`(x^2+${a}x-${b})^2`,P([1,'x^4'],[2*a,'x^3'],[a*a-2*b,'x^2'],[-2*a*b,'x'],[b*b])],
 [4,8],[T`x^4+16x^2+64+8x^3-16x^2-64x`,T`16x^2-16x^2=0`],
 T`Si scrivono i tre quadrati e i doppi prodotti di ogni coppia. Il quadrato del termine lineare e il doppio prodotto dei termini estremi si annullano. Per $x=1$ il risultato è $9$.|Write three squares and twice the product of each pair. The linear term squared cancels the cross term from the first and last terms. At $x=1$ the result is $9$.|Se escriben los tres cuadrados y los dobles productos de cada par. El cuadrado del término lineal y el doble producto de los extremos se anulan. Con $x=1$ el resultado es $9$.`)

 parte('completamento','Coefficienti mancanti e quadrati perfetti|Missing coefficients and perfect squares|Coeficientes que faltan y cuadrados perfectos',['riconoscimento','coefficienti','quadrati'])
 s(1,trova,(a,b)=>[T`${a*a}x^2+kxy+${b*b}y^2=(${a}x-${b}y)^2`,'k='+(-2*a*b)])
 s(2,T`Calcolare $k$ affinché il trinomio sia il quadrato di un binomio.|Find $k$ so the trinomial is the square of a binomial.|Calcular $k$ para que el trinomio sea el cuadrado de un binomio.`,
 (a,b)=>[T`${a*a}x^2+${2*a*b}x+k`,'k='+b*b],
 [6,5],[T`(6x+t)^2=36x^2+12tx+t^2`,T`12t=60,\quad t=5,\quad k=t^2`],
 T`Il primo quadrato fissa il termine $6x$ scegliendo il segno positivo. Dal doppio prodotto si trova l’altro termine. Sviluppando $(6x+5)^2$ si riottiene il coefficiente lineare richiesto.|Choose the positive sign to obtain $6x$ from the first square. The cross term determines the other term. Expanding $(6x+5)^2$ recovers the required linear coefficient.|Se elige el signo positivo para obtener $6x$ del primer cuadrado. El doble producto determina el otro término. Al desarrollar $(6x+5)^2$ se recupera el coeficiente lineal pedido.`)
 s(3,T`Trovare $h,k$ affinché l’uguaglianza sia un’identità in $x$.|Find $h,k$ so the equality is an identity in $x$.|Hallar $h,k$ para que la igualdad sea una identidad en $x$.`,
 (a,b)=>[T`(x-h)^2+k=x^2-${2*a}x+${a*a+b}`,T`h=${a},\quad k=${b}`],
 [6,8],[T`x^2-2hx+h^2+k=x^2-12x+44`,T`-2h=-12\Rightarrow h=6`,T`36+k=44`],
 T`Si confrontano prima i coefficienti lineari e poi i termini noti. Il termine quadratico coincide già. Per controllo, $6^2+8=44$.|Compare the linear coefficients first and then the constants. The quadratic terms already agree. Check that $6^2+8=44$.|Primero se comparan los coeficientes lineales y luego los términos independientes. Los términos cuadráticos ya coinciden. Se comprueba $6^2+8=44$.`)

 parte('applicazioni','Prodotti numerici e aree|Numerical products and areas|Productos numéricos y áreas',['applicazioni','somma-differenza','quadrati'])
 s(1,'Calcolare usando la somma per differenza, con riferimento al multiplo di cento più vicino.|Use a sum times a difference about the nearest multiple of one hundred.|Calcular mediante suma por diferencia respecto al múltiplo de cien más cercano.',
 (a,b)=>[T`${100*a-b}\cdot ${100*a+b}`,10000*a*a-b*b],
 [6,7],[T`(600-7)(600+7)`,T`600^2-7^2=360000-49`],
 T`I fattori distano entrambi sette dal numero centrale. La differenza di quadrati riduce il calcolo a una sottrazione. Il prodotto è appena inferiore a $360000$.|Each factor is seven away from the midpoint. The difference of squares leaves one subtraction. The product is slightly below $360000$.|Ambos factores distan siete del número central. La diferencia de cuadrados deja una resta. El producto es algo menor que $360000$.`)
 s(2,T`Il lato $l$ di un quadrato aumenta di $d$. Le misure sono in centimetri, con $x>0$. Calcolare l’aumento di area in centimetri quadrati.|A square of side $l$ has its side increased by $d$. Lengths are in centimetres with $x>0$. Find the increase in area in square centimetres.|El lado $l$ de un cuadrado aumenta en $d$. Las medidas están en centímetros, con $x>0$. Calcular el aumento de área en centímetros cuadrados.`,
 (a,b)=>[T`l=${a}x,\quad d=${b}`,T`\Delta A=${2*a*b}x+${b*b}`])
 s(3,T`Da un quadrato di lato $x+a$ si ritaglia un quadrato di lato $x-b$, con $x>b$. Trovare l’area rimasta in centimetri quadrati per lunghezze in centimetri.|From a square of side $x+a$ cut a square of side $x-b$, with $x>b$. Find the remaining area in square centimetres for lengths in centimetres.|De un cuadrado de lado $x+a$ se recorta un cuadrado de lado $x-b$, con $x>b$. Hallar el área restante en centímetros cuadrados para longitudes en centímetros.`,
 (a,b)=>[T`a=${a},\quad b=${b}`,'A='+quadr(0,2*(a+b),a*a-b*b)],
 [6,3],[T`A=(x+6)^2-(x-3)^2`,T`A=[(x+6)-(x-3)][(x+6)+(x-3)]`,T`A=9(2x+3)`],
 T`L’area rimasta è una differenza di quadrati. La differenza dei lati è costante, mentre la loro somma dipende da $x$. Quando $x=4$ si ottiene $100-1=99$.|The area left is a difference of squares. The difference of the sides is constant but their sum depends on $x$. At $x=4$ the result is $100-1=99$.|El área restante es una diferencia de cuadrados. La diferencia de los lados es constante y la suma depende de $x$. Para $x=4$ resulta $100-1=99$.`)

 parte('confronto','Quadrati collegati e cancellazioni|Related squares and cancellations|Cuadrados relacionados y cancelaciones',['confronto-quadrati','quadrati','trinomio'])
 s(1,rid,(a,b)=>[T`(${a}x+${b}y)^2+(${a}x-${b}y)^2`,T`${2*a*a}x^2+${2*b*b}y^2`])
 s(2,rid,(a,b)=>[T`(${a}x+${b})^2-(${b}-${a}x)^2`,T`${4*a*b}x`],
 [6,4],[T`(4-6x)^2=(6x-4)^2`,T`(36x^2+48x+16)-(36x^2-48x+16)`,T`48x+48x`],
 T`Due binomi opposti hanno lo stesso quadrato. Dopo aver riordinato si cancellano i quadrati puri e i doppi prodotti si sommano. A $x=1$ il calcolo diretto dà $100-4=96$.|Opposite binomials have the same square. After reordering, pure squares cancel and cross terms add. At $x=1$ direct calculation gives $100-4=96$.|Los binomios opuestos tienen el mismo cuadrado. Tras reordenar se cancelan los cuadrados puros y se suman los dobles productos. Con $x=1$ el cálculo directo da $100-4=96$.`)
 s(3,rid,(a,b)=>[T`(x+${a}y-${b})^2-(x-${a}y-${b})^2`,P([4*a,'xy'],[-4*a*b,'y'])],
 [3,6],[T`A=x-6,\quad B=3y`,T`(A+B)^2-(A-B)^2=4AB`,T`4(x-6)\cdot3y`],
 T`Il termine comune ai due trinomi è $x-6$. Si applica la differenza di quadrati e poi si distribuisce il fattore esterno. Per $x=6$ i due quadrati coincidono e il risultato è zero.|The common part of the two trinomials is $x-6$. Apply the difference of squares and distribute the outer factor. At $x=6$ the two squares agree and the result is zero.|La parte común de los trinomios es $x-6$. Se aplica la diferencia de cuadrados y se distribuye el factor exterior. Para $x=6$ ambos cuadrados coinciden y el resultado es cero.`)
}
