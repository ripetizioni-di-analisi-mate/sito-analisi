export default function(banca){
 const {parte,gruppo,es,guida}=banca
 const T=String.raw
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
 function q(a,b=1,p=''){
   if(!b)throw Error('Denominatore nullo')
   if(!a)return '0'
   const g=gcd(a,b)*Math.sign(b)
   a/=g;b/=g
   const n=(p&&Math.abs(a)===1?'':Math.abs(a))+p
   return (a<0?'-':'')+(b===1?n:T`\frac{${n}}{${b}}`)
 }
 const pi=(a,b=1)=>q(a,b,T`\pi`)
 const rows=(...z)=>T`\begin{gathered}${z.join('\\\\')}\end{gathered}`
 function s(l,ask,data,fn,steps,note,fig){
   if(fig)banca.schema(fig)
   gruppo(ask)
   if(data.length!==9)throw Error(ask)
   data.forEach((v,i)=>{
     if(i===8&&!steps)return
     const [t,r]=fn(...(Array.isArray(v)?v:[v]))
     if(i<8)es(l,t,r)
     else guida(ask,[t,...steps,r],note)
   })
 }

 const terne=[[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[24,7,25],[20,21,29],[3,4,5]]
 const n=[2,4,5,6,7,8,9,10,3]
 const raz=[[3,7],[-1,4],[2,5],[-3,5],[7,4],[-5,2],[5,4],[-3,2],[1,2]]
 const t=(a,b)=>T`t=${q(a,b)}`
 parte('addizione','Somme e differenze di angoli|Sums and differences of angles|Sumas y diferencias de ángulos',['coseno-differenza','coseno-somma','seno-somma-differenza','tangente-somma-differenza'])
 s(1,T`Con $x$ nel primo quadrante, calcola $\cos\left(x+\dfrac{\pi}{3}\right)$.|Given $x$ in the first quadrant, find $\cos\left(x+\dfrac{\pi}{3}\right)$.|Con $x$ en el primer cuadrante, calcula $\cos\left(x+\dfrac{\pi}{3}\right)$.`,terne,(a,b,c)=>[T`\sin(-x)=-${q(a,c)}`,T`\frac{${b}-${a}\sqrt3}{${2*c}}`],
 [T`\sin x=-\sin(-x)=\frac35`,T`\cos x=\sqrt{1-\frac9{25}}=\frac45`,T`\cos x\cos\frac{\pi}3-\sin x\sin\frac{\pi}3`,T`\frac45\cdot\frac12-\frac35\cdot\frac{\sqrt3}2`,T`\frac35>\frac12\ \Rightarrow\ x+\frac\pi3>\frac\pi2`],
 'Il coseno è positivo nel primo quadrante. Si usa il coseno della somma con il segno meno fra i prodotti. Il seno dato supera un mezzo, quindi la somma cade nel secondo quadrante e il risultato è negativo.|Cosine is positive in the first quadrant. Use the cosine addition formula with a minus between the products. The given sine exceeds one half, so the sum lies in the second quadrant and the answer is negative.|El coseno es positivo en el primer cuadrante. La fórmula del coseno de una suma lleva una resta entre los productos. El seno supera un medio, por lo que la suma cae en el segundo cuadrante y el resultado es negativo.')
 s(2,T`Gli angoli $x,y$ sono nel secondo e nel primo quadrante rispettivamente. Calcola $\sin(x-y)$.|Angles $x,y$ lie in the second and first quadrants respectively. Find $\sin(x-y)$.|Los ángulos $x,y$ están en el segundo y primer cuadrante respectivamente. Calcula $\sin(x-y)$.`,terne,(a,b,c)=>[T`\cos x=-${q(a,c)},\quad\sin y=\frac5{13}`,q(12*b+5*a,13*c)])
 s(3,T`Calcola $\tan(x+y)$ verificando il denominatore della formula.|Find $\tan(x+y)$ after checking the denominator in the formula.|Calcula $\tan(x+y)$ comprobando el denominador de la fórmula.`,raz,(a,b)=>[T`\tan x=${q(a,b)},\quad\tan y=\frac32`,q(2*a+3*b,2*b-3*a)],
 [T`1-\tan x\tan y=1-\frac34=\frac14\ne0`,T`\tan x+\tan y=\frac12+\frac32=2`,T`\tan(x+y)=\frac{2}{\frac14}`,T`8\cdot\frac14=2`],
 'Il denominatore diverso da zero assicura che la tangente della somma esista. Si sommano le tangenti e si divide per un quarto. Per controllo si moltiplica il risultato per il denominatore.|The nonzero denominator ensures the tangent of the sum exists. Add the tangents and divide by one quarter. Check by multiplying the answer by the denominator.|El denominador distinto de cero garantiza la existencia de la tangente de la suma. Se suman las tangentes y se divide por un cuarto. Para comprobar se multiplica el resultado por el denominador.')

 parte('duplicazione','Angolo doppio e potenze|Double angles and powers|Ángulo doble y potencias',['duplicazione','formule-abbassamento','uso-formule'])
 s(1,T`Calcola $\sin(2x)$ per $x$ nel quarto quadrante.|Find $\sin(2x)$ for $x$ in the fourth quadrant.|Calcula $\sin(2x)$ para $x$ en el cuarto cuadrante.`,terne,(a,b,c)=>[T`\cos(-x)=${q(b,c)}`,q(-2*a*b,c*c)])
 s(2,T`Calcola nell’ordine $\sin(2x)$ e $\cos(2x)$ dalla tangente.|Use the tangent to find $\sin(2x)$ and $\cos(2x)$ in order.|Calcula en orden $\sin(2x)$ y $\cos(2x)$ a partir de la tangente.`,raz,(a,b)=>[T`\tan(-x)=${q(-a,b)}`,T`${q(2*a*b,a*a+b*b)},\quad${q(b*b-a*a,a*a+b*b)}`],
 [T`\tan x=-\tan(-x)=\frac12`,T`1+\tan^2 x=1+\frac14=\frac54`,T`\sin(2x)=\frac{2\tan x}{1+\tan^2x}=\frac1{\frac54}`,T`\cos(2x)=\frac{1-\tan^2x}{1+\tan^2x}=\frac{\frac34}{\frac54}`,T`\left(\frac45\right)^2+\left(\frac35\right)^2=1`],
 'La tangente data garantisce un coseno diverso da zero. Si dividono le formule di duplicazione per la somma dei quadrati di seno e coseno, poi si divide sopra e sotto per il quadrato del coseno. La relazione fondamentale controlla i risultati.|The given tangent ensures cosine is nonzero. Divide the double-angle formulas by the sum of the squares of sine and cosine, then divide top and bottom by cosine squared. The Pythagorean identity checks the values.|La tangente dada garantiza un coseno no nulo. Se dividen las fórmulas del ángulo doble por la suma de los cuadrados de seno y coseno y después numerador y denominador por el cuadrado del coseno. La identidad fundamental comprueba los resultados.')
 s(3,'Riscrivi senza potenze usando un solo coseno e una costante.|Rewrite without powers using one cosine and a constant.|Reescribe sin potencias usando un solo coseno y una constante.',n,a=>[T`8\sin^2(${a}x)\cos^2(${a}x)`,T`1-\cos(${4*a}x)`],
 [T`2\sin(3x)\cos(3x)=\sin(6x)`,T`8\sin^2(3x)\cos^2(3x)=2\sin^2(6x)`,T`2\sin^2 u=1-\cos(2u)`,T`x=\frac{\pi}{12}\ \Rightarrow\ 8\cdot\frac14=1-\cos\pi=2`],
 'Il primo raddoppio unisce il seno e il coseno in un solo seno. Per abbassare il quadrato si raddoppia di nuovo l’argomento. Nel controllo i due quadrati iniziali valgono entrambi un mezzo.|The first doubling combines sine and cosine into a single sine. Lowering its power doubles the argument again. In the check both original squared factors equal one half.|La primera duplicación reúne el seno y el coseno en un solo seno. Al reducir la potencia se duplica de nuevo el argumento. En la comprobación ambos cuadrados iniciales valen un medio.')

 parte('meta','Angolo metà e valori esatti|Half angles and exact values|Ángulo mitad y valores exactos',['bisezione','segno-bisezione','tangente-bisezione','valori-non-notevoli'])
 s(1,'Trova il valore esatto riducendo al primo quadrante e usando la formula di addizione o sottrazione.|Find the exact value by reducing to the first quadrant and using addition or subtraction.|Halla el valor exacto reduciendo al primer cuadrante y usando suma o diferencia.',[29,31,35,37,-29,-23,-25,-31,-5],a=>{
  const u=(a+48)%24
  return [T`\cos\left(${pi(a,12)}\right)`,(u>6&&u<18?'-':'')+T`\frac{\sqrt6${[1,11,13,23].includes(u)?'+':'-'}\sqrt2}4`]
 })
 s(2,T`Per $2\pi<x<4\pi$ calcola $\sin\dfrac x2$ con il segno corretto.|For $2\pi<x<4\pi$ find $\sin\dfrac x2$ with the correct sign.|Para $2\pi<x<4\pi$ calcula $\sin\dfrac x2$ con el signo correcto.`,terne,(a,b,c)=>[T`\cos x=${q(b*b-a*a,c*c)}`,q(-a,c)],
 [T`\pi<\frac x2<2\pi`,T`\sin^2\frac x2=\frac{1-\cos x}{2}=\frac{1-\frac7{25}}2=\frac9{25}`,T`1-2\left(-\frac35\right)^2=\frac7{25}`],
 'Si dimezza l’intervallo insieme all’angolo. Nella metà inferiore della circonferenza il seno è negativo. Si sceglie quindi la radice negativa e si ricostruisce il coseno iniziale con la duplicazione.|Halve the interval along with the angle. Sine is negative on the lower semicircle. Choose the negative root and recover the original cosine with the double-angle formula.|Se divide el intervalo por dos junto con el ángulo. En la semicircunferencia inferior el seno es negativo. Se elige la raíz negativa y se recupera el coseno inicial con la fórmula de duplicación.')
 s(3,T`Trova $\tan\dfrac x2$ dai dati e verifica il risultato con una seconda formula.|Find $\tan\dfrac x2$ from the data and check using a second formula.|Halla $\tan\dfrac x2$ con los datos y comprueba con otra fórmula.`,terne,(a,b,c)=>[T`\sin x=-${q(a,c)},\quad\cos x=-${q(b,c)}`,q(-a,c-b)],
 [T`1+\cos x=1-\frac45=\frac15\ne0`,T`\tan\frac x2=\frac{\sin x}{1+\cos x}=\frac{-\frac35}{\frac15}`,T`\frac{1-\cos x}{\sin x}=\frac{\frac95}{-\frac35}=-3`],
 'Il primo rapporto è definito perché il coseno è diverso da meno uno. Anche il seno è diverso da zero, quindi si può controllare con la formula alternativa. I due rapporti coincidono.|The first ratio exists because cosine differs from minus one. Sine is also nonzero, so the alternative formula gives a check. Both ratios agree.|El primer cociente existe porque el coseno es distinto de menos uno. El seno tampoco es cero, así que se puede comprobar con la fórmula alternativa. Ambos cocientes coinciden.')


 parte('parametriche','Il parametro della tangente|The half-angle parameter|El parámetro de la tangente',['parametriche','significato-parametriche','tangente-bisezione'])
 s(1,T`Dato $t=\tan\dfrac x2$, calcola $\sin x$.|Given $t=\tan\dfrac x2$, find $\sin x$.|Dado $t=\tan\dfrac x2$, calcula $\sin x$.`,raz,(a,b)=>[t(a,b),q(2*a*b,a*a+b*b)])
 s(2,T`Calcola $\dfrac{1+\sin x}{1-\sin x}$ dato $t=\tan\dfrac x2$.|Compute $\dfrac{1+\sin x}{1-\sin x}$ given $t=\tan\dfrac x2$.|Calcula $\dfrac{1+\sin x}{1-\sin x}$ dado $t=\tan\dfrac x2$.`,raz,(a,b)=>[T`\tan\frac x2=${q(a,b)}`,q((a+b)**2,(a-b)**2)],
 [T`\sin x=\frac{2t}{1+t^2}=\frac45\ne1`,T`\frac{1+\sin x}{1-\sin x}=\frac{1+t^2+2t}{1+t^2-2t}`,T`\left(\frac{1+t}{1-t}\right)^2=\left(\frac32\cdot2\right)^2`,T`\frac95=9\cdot\frac15`],
 'Il valore del seno esclude la divisione per zero. Si moltiplicano numeratore e denominatore per lo stesso fattore positivo. Si riconoscono due quadrati perfetti e si verifica il rapporto usando il seno calcolato.|The sine value rules out division by zero. Multiply top and bottom by the same positive factor. Recognize two perfect squares and check the ratio using the sine value.|El seno obtenido descarta la división por cero. Se multiplican numerador y denominador por el mismo factor positivo. Se reconocen dos cuadrados perfectos y se comprueba el cociente usando el seno calculado.')
 s(3,T`Il punto $P=(\cos x,\sin x)$ è sulla circonferenza unitaria. Trova $t=\tan\dfrac x2$ come pendenza della retta per $(-1,0)$ e $P$.|Point $P=(\cos x,\sin x)$ lies on the unit circle. Find $t=\tan\dfrac x2$ as the slope of the line through $(-1,0)$ and $P$.|El punto $P=(\cos x,\sin x)$ está en la circunferencia unidad. Halla $t=\tan\dfrac x2$ como pendiente de la recta por $(-1,0)$ y $P$.`,terne,(a,b,c)=>[T`P=\left(-${q(a,c)},${q(b,c)}\right)`,T`t=${q(b,c-a)}`],
 [T`\Delta x=-\frac35+1=\frac25,\qquad\Delta y=\frac45`,T`t=\frac{\Delta y}{\Delta x}=\frac{\frac45}{\frac25}`,T`\frac{1-2^2}{1+2^2}=-\frac35,\quad\frac{2\cdot2}{1+2^2}=\frac45`],
 'La differenza delle ascisse è positiva. Il rapporto degli spostamenti coincide con il seno diviso per uno più il coseno. Sostituendo la pendenza nelle formule parametriche si ritrovano entrambe le coordinate.|The horizontal change is positive. The slope equals sine divided by one plus cosine. Substituting it into the parametric formulas recovers both coordinates.|La diferencia de abscisas es positiva. La pendiente coincide con el seno dividido por uno más el coseno. Al sustituirla en las fórmulas paramétricas se recuperan ambas coordenadas.')

 parte('prodotti','Dalle somme ai prodotti e ritorno|From sums to products and back|De sumas a productos y viceversa',['werner','prostaferesi','identita-goniometrica','verifica-identita'])
 const arc=(a,f='sin')=>'\\'+T`${f}(${a}x)`
 s(1,'Trasforma la somma di seni in un prodotto.|Turn the sum of sines into a product.|Transforma la suma de senos en un producto.',n,a=>[T`${arc(3*a+1)}+${arc(a+1)}`,T`2${arc(2*a+1)}${arc(a,'cos')}`])
 s(2,'Trasforma il prodotto in una differenza di coseni senza fattori esterni.|Turn the product into a difference of cosines with no outside factor.|Transforma el producto en una diferencia de cosenos sin factor exterior.',n,a=>[T`2${arc(3*a)}${arc(a)}`,T`${arc(2*a,'cos')}-${arc(4*a,'cos')}`],
 [T`2\sin u\sin v=\cos(u-v)-\cos(u+v)`,T`u-v=9x-3x=6x,\quad u+v=12x`,T`x=\frac\pi6\ \Rightarrow\ 2(-1)\cdot1=-1-1`],
 'La differenza fra il coseno della differenza e quello della somma elimina il prodotto dei coseni. Si sostituiscono gli argomenti conservando l’ordine dei due termini. Il controllo dà meno due da entrambe le parti.|Subtracting the cosine of the sum from the cosine of the difference cancels the cosine product. Substitute the angles and keep the terms in that order. Both sides give minus two in the check.|Al restar el coseno de la suma del coseno de la diferencia se elimina el producto de cosenos. Se sustituyen los argumentos conservando el orden. Ambos miembros dan menos dos en la comprobación.')
 s(3,'Semplifica nel dominio originario e indica la condizione che resta sul denominatore.|Simplify on the original domain and state the remaining restriction from the denominator.|Simplifica en el dominio original e indica la condición que se conserva del denominador.',n,a=>[T`\frac{${arc(3*a+2,'cos')}-${arc(a+2,'cos')}}{${arc(3*a+2)}+${arc(a+2)}}`,rows(T`-${arc(a,'tan')}`,T`${arc(2*a+2)}${arc(a,'cos')}\ne0`)],
 [T`\cos(11x)-\cos(5x)=-2\sin(8x)\sin(3x)`,T`\sin(11x)+\sin(5x)=2\sin(8x)\cos(3x)`,T`-\frac{\sin(3x)}{\cos(3x)}=-\tan(3x)`,T`x=0\ \Rightarrow\ \sin(8x)=0`],
 'La semisomma degli argomenti è otto volte l’angolo, la semidifferenza è tre volte l’angolo. Si cancella il fattore comune solo dove il denominatore iniziale è diverso da zero. Per esempio, zero resta escluso.|The half-sum of the arguments is eight times the angle and the half-difference is three times the angle. Cancel the common factor only where the original denominator is nonzero. For example, zero stays excluded.|La semisuma de los argumentos es ocho veces el ángulo y la semidiferencia es tres veces el ángulo. Se cancela el factor común solo donde el denominador inicial es distinto de cero. Por ejemplo, el cero sigue excluido.')

 parte('fase','Angolo aggiunto e ampiezza|Auxiliary angle and amplitude|Ángulo auxiliar y amplitud',['angolo-aggiunto','formula-angolo-aggiunto','angolo-aggiunto-fisica'])
 s(1,T`Trova l’ampiezza $R$ della sinusoide.|Find the amplitude $R$ of the sinusoid.|Halla la amplitud $R$ de la sinusoide.`,terne,(a,b,c)=>[T`${a}\sin x-${b}\cos x`,T`R=${c}`])
 s(2,T`Riscrivi come $R\sin(x+\varphi)$ con $R>0$ e $-\pi<\varphi\le\pi$.|Rewrite as $R\sin(x+\varphi)$ with $R>0$ and $-\pi<\varphi\le\pi$.|Reescribe como $R\sin(x+\varphi)$ con $R>0$ y $-\pi<\varphi\le\pi$.`,[2,-2,4,-4,8,-8,10,-10,-3],m=>{
  const a=Math.abs(m)
  const u=[2,10].includes(a)?T`3\sqrt3`:a===3?T`\sqrt2`:'3'
  const v=[4,8].includes(a)?T`3\sqrt3`:a===3?T`\sqrt2`:'3'
  return [T`${a>6?'-':''}${u}\sin x${m<0?'-':'+'}${v}\cos x`,T`${a===3?2:6}\sin\left(x${m>0?'+':''}${pi(m,12)}\right)`]
 },[T`R=\sqrt{2+2}=2`,T`\cos\varphi=\frac{\sqrt2}2,\quad\sin\varphi=-\frac{\sqrt2}2`,T`\varphi=-\frac\pi4`,T`x=0\ \Rightarrow\ 2\sin\left(-\frac\pi4\right)=-\sqrt2`],
 'Si confrontano i coefficienti con quelli della formula di addizione del seno. Il coseno della fase è positivo e il seno è negativo. Nell’intervallo richiesto si sceglie la fase negativa. In zero si ritrova il coefficiente del coseno.|Match coefficients with the sine addition formula. The phase has positive cosine and negative sine. Choose the negative phase in the required interval. At zero the result recovers the cosine coefficient.|Se comparan los coeficientes con la fórmula de suma del seno. La fase tiene coseno positivo y seno negativo. En el intervalo indicado se elige la fase negativa. En cero se recupera el coeficiente del coseno.')
 s(3,T`La quota $h(t)$ in centimetri combina due oscillazioni di uguale frequenza. Per $t\ge0$ in secondi, trova quota minima e massima in centimetri, in quest’ordine.|Height $h(t)$ in centimeters combines two oscillations of equal frequency. For $t\ge0$ in seconds, find the minimum and maximum heights in centimeters in that order.|La altura $h(t)$ en centímetros combina dos oscilaciones de igual frecuencia. Para $t\ge0$ en segundos, halla en orden las alturas mínima y máxima en centímetros.`,terne,(a,b,c)=>[T`h(t)=${a+c}-${a}\sin(2t)+${b}\cos(2t)`,T`${a},\quad${a+2*c}`],
 [T`R=\sqrt{(-3)^2+4^2}=5`,T`\cos\varphi=-\frac35,\quad\sin\varphi=\frac45`,T`h(t)=8+5\sin(2t+\varphi)`,T`8-5\le h(t)\le8+5,\quad\frac{3+13}2=8`],
 'L’argomento comune permette di sommare le oscillazioni con l’angolo aggiunto. In un periodo completo il seno raggiunge entrambi i valori estremi. La media delle quote trovate coincide con la quota di equilibrio.|The common argument lets us combine the oscillations using an auxiliary angle. In a full period sine reaches both extreme values. The mean of the two heights equals the equilibrium height.|El argumento común permite sumar las oscilaciones con el ángulo auxiliar. En un periodo completo el seno alcanza ambos extremos. La media de las dos alturas coincide con la altura de equilibrio.')
}
