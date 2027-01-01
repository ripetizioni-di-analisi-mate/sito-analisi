import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie,frazione:f,righe,dec}=laboratorio(b)
 const {figura}=geometria(b)
 const log=(a,x)=>t`\log_{${a}}${x}`
 const base=a=>t`\left(\frac1{${a}}\right)`
 const val='Calcola il valore esatto.|Find the exact value.|Calcula el valor exacto.|Bestimme den exakten Wert.'
 const ris='Determina tutte le soluzioni reali.|Find all real solutions.|Halla todas las soluciones reales.|Bestimme alle reellen Lösungen.'
 parte('esponenti','Radici e potenze con esponente reale|Roots and real powers|Raíces y potencias reales|Wurzeln und reelle Potenzen',['potenza-esponente-reale','proprieta-potenze-reali'])
 serie(1,val,i=>{
  const a=i+2
  return [t`{${a*a}}^{\frac32}`,String(a**3),t`\left(\sqrt{${a*a}}\right)^3=${a}^3`]
 },'La base positiva ammette una radice quadrata reale. Il denominatore dell’esponente indica la radice e il numeratore indica la potenza successiva.|The positive base has a real square root. The denominator specifies the root and the numerator gives the power to take afterwards.|La base positiva tiene raíz cuadrada real. El denominador indica la raíz y el numerador la potencia que se aplica después.|Die positive Basis hat eine reelle Quadratwurzel. Der Nenner bestimmt die Wurzel und der Zähler die anschließende Potenz.')
 serie(2,val,i=>{const a=i+2;return [t`\frac{${a}^{\sqrt{${a+1}}+2}}{${a}^{\sqrt{${a+1}}+4}}`,f(1,a*a)]})
 serie(3,'Per quali basi positive la seguente uguaglianza è vera?|For which positive bases does the equality hold?|¿Para qué bases positivas se cumple la igualdad?|Für welche positiven Basen gilt die Gleichung?',i=>{
  const n=i+2
  return [t`a^{\sqrt{${n}}+2}\cdot a^{1-\sqrt{${n}}}=${n**3}`,'a='+n,t`a^{\sqrt{${n}}+2+1-\sqrt{${n}}}=a^3`,t`a^3=${n**3}`]
 },'Sommando gli esponenti si cancellano i radicali. La funzione cubica è crescente e ammette un’unica controimmagine positiva per il valore dato.|Adding the exponents cancels the radicals. The cubic is increasing and has a unique positive input giving the stated value.|Al sumar los exponentes se cancelan los radicales. La función cúbica es creciente y tiene una única preimagen positiva del valor dado.|Beim Addieren der Exponenten heben sich die Wurzeln auf. Die Kubikfunktion ist streng steigend und hat für den gegebenen Wert ein einziges positives Urbild.')

 parte('grafici','Lettura di una curva esponenziale|Reading an exponential curve|Lectura de una curva exponencial|Eine Exponentialkurve lesen',['funzione-esponenziale','grafico-esponenziale','confronto-esponenti'])
 const curva=Array.from({length:61},(_,i)=>[-3+i/12,2**(-3+i/12)].map(x=>x.toFixed(4)).join(',')).join(' ')
 serie(1,'La figura mostra la forma della curva crescente. Se passa per il punto indicato, determina la base $a$.|The sketch shows the shape of the increasing curve. Use the given point to find the base $a$.|El esquema muestra la forma de la curva creciente. A partir del punto dado determina la base $a$.|Die Skizze zeigt den Verlauf der steigenden Kurve. Bestimme aus dem gegebenen Punkt die Basis $a$.',i=>{
  const a=i+2
  return [t`y=a^x,\quad P=(2,${a*a})`,'a='+a,t`a^2=${a*a},\quad a>0`]
 },'L’ascissa diventa l’esponente e l’ordinata fornisce il risultato. Fra le due radici si sceglie quella positiva perché è la base di un’esponenziale.|The first coordinate is the exponent and the second is the result. Take the positive root because an exponential base must be positive.|La abscisa es el exponente y la ordenada es el resultado. Se elige la raíz positiva por ser la base de una exponencial.|Die erste Koordinate ist der Exponent, die zweite der Wert. Als Basis einer Exponentialfunktion kommt die positive Wurzel infrage.',
 figura('Curva crescente, schema qualitativo|Increasing curve, qualitative sketch|Curva creciente, esquema cualitativo|Steigende Kurve, qualitative Skizze',curva,'2.6,-0.23,x;-.25,4.4,y;-.3,1,1',{frecce:'-3.1,0,2.7,0;0,-.45,0,4.4',punti:'0,1'}))
 serie(2,'Trova l’ordinata del punto del grafico con ascissa nulla.|Find the ordinate at zero on the horizontal axis.|Halla la ordenada del punto de abscisa cero.|Bestimme den Schnittwert mit der senkrechten Achse.',i=>{
  const a=2+i,k=1+i%3
  return [t`f(x)=${base(a)}^{x-${k}}-${a+1}`,'f(0)='+String(a**k-a-1)]})
 serie(3,'Trova gli intervalli in cui il primo grafico è al di sopra del secondo.|Find where the first graph lies above the second.|Halla dónde la primera gráfica está por encima de la segunda.|Bestimme, wo der erste Graph über dem zweiten liegt.',i=>{
  const a=2+i,d=3+2*i
  return [righe(t`f(x)=${base(a)}^{2x-${d}}`,t`g(x)=${base(a)}^{${i+1}-x}`),'x<'+f(d+i+1,3),t`0<${base(a)}<1`,t`2x-${d}<${i+1}-x`,t`3x<${d+i+1}`]
 },'Una base positiva minore di uno rende la funzione decrescente. L’ordinata più grande corrisponde all’esponente minore.|With a positive base below one the function decreases. The larger value comes from the smaller exponent.|Con base positiva menor que uno la función es decreciente. La ordenada mayor corresponde al exponente menor.|Bei positiver Basis unter eins fällt die Funktion. Der größere Funktionswert gehört zum kleineren Exponenten.')

 parte('definizione','Base, argomento ed esponente|Base, argument and exponent|Base, argumento y exponente|Basis, Argument und Exponent',['logaritmo','condizioni-di-esistenza-logaritmo','casi-particolari-logaritmo','logaritmi-decimali-e-naturali'])
 serie(1,val,i=>{const a=2+i,k=2+i%3;return [log(a,f(1,a**k)),String(-k),t`${a}^{-${k}}=${f(1,a**k)}`]},
 'L’argomento è il reciproco di una potenza della base. Il logaritmo restituisce l’esponente con il segno cambiato.|The argument is the reciprocal of a power of the base. Its logarithm gives the exponent with the opposite sign.|El argumento es el recíproco de una potencia de la base. El logaritmo da el exponente con signo opuesto.|Das Argument ist der Kehrwert einer Potenz der Basis. Der Logarithmus liefert den Exponenten mit umgekehrtem Vorzeichen.')
 serie(2,val,i=>[t`\ln(e^{${2*i+1}})+\log_{10}(10^{-${i+2}})`,String(i-1)])
 serie(3,'Stabilisci il dominio reale, considerando anche la base variabile.|Find the real domain, including the restriction on the variable base.|Determina el dominio real teniendo también en cuenta la base variable.|Bestimme den reellen Definitionsbereich unter Berücksichtigung der variablen Basis.',i=>{
  const a=1+i,d=a+4+i%3
  return [log('x-'+a,'('+d+'-x)'),t`x\in(${a},${d})\setminus\{${a+1}\}`,t`x-${a}>0,\quad x-${a}\ne1`,t`${d}-x>0`]
 },'Interseca la positività dell’argomento con quella della base. Elimina inoltre il punto interno in cui la base sarebbe uno.|Intersect the positivity conditions for the argument and the base. Exclude the interior point where the base would be one.|Interseca las condiciones de positividad del argumento y de la base. Excluye el punto interior donde la base sería uno.|Schneide die Bereiche mit positivem Argument und positiver Basis. Entferne zusätzlich die innere Stelle, an der die Basis eins wäre.')

 parte('regole','Riduzione e cambio di base|Simplifying and changing base|Simplificación y cambio de base|Vereinfachen und Basiswechsel',['proprieta-logaritmi','cambio-di-base'])
 serie(1,val,i=>{const a=i+2,d=i+3,k=1+i%4;return [t`${log(a,a**k*d)}-${log(a,d)}`,String(k),log(a,f(a**k*d,d)),t`${a}^{${k}}=${a**k}`]},
 'I due argomenti sono positivi e la base è comune. La differenza è il logaritmo del quoziente.|Both arguments are positive and the bases match. Subtraction gives the logarithm of the quotient.|Los argumentos son positivos y la base es común. La diferencia es el logaritmo del cociente.|Beide Argumente sind positiv und die Basis ist gleich. Die Differenz ist der Logarithmus des Quotienten.')
 serie(2,val,i=>{const a=2+i,k=2+i%3;return [t`\frac{\ln ${a}}{\ln ${a**k}}`,f(1,k)]})
 serie(3,val,i=>{const a=2+i,h=a+1,j=a+3,k=2+i%4;return [righe(t`${log(a,h)}\cdot ${log(h,j)}`+t`\cdot ${log(j,a**k)}`),String(k),t`\frac{\ln ${h}}{\ln ${a}}\cdot\frac{\ln ${j}}{\ln ${h}}\cdot\frac{\ln ${a**k}}{\ln ${j}}`,log(a,a**k)]},
 'Scrivi i tre fattori come rapporti di logaritmi naturali. I due valori intermedi compaiono sia sopra sia sotto e si semplificano.|Write all three factors as ratios of natural logarithms. Both intermediate values cancel between numerators and denominators.|Escribe los tres factores como cocientes de logaritmos naturales. Los dos valores intermedios se cancelan.|Schreibe alle drei Faktoren als Quotienten natürlicher Logarithmen. Beide Zwischenwerte lassen sich kürzen.')

 parte('confronto','Segno e ordine dei logaritmi|Sign and order of logarithms|Signo y orden de logaritmos|Vorzeichen und Ordnung von Logarithmen',['funzione-logaritmica','grafico-logaritmo','confronto-logaritmi'])
 serie(1,'Trova lo zero del grafico.|Find the zero of the graph.|Halla el cero de la gráfica.|Bestimme die Nullstelle des Graphen.',i=>{
  const a=i+2
  return ['y='+log(a,'(x-'+(2*a)+')'),'x='+(2*a+1),t`x-${2*a}=${a}^0=1`]
 },'Lo zero è il punto in cui il valore del logaritmo si annulla. Il suo argomento deve valere uno.|At a zero the logarithm vanishes, so its argument must be one.|En el cero el logaritmo se anula y el argumento debe valer uno.|An der Nullstelle ist der Logarithmus null. Sein Argument muss daher eins sein.')
 serie(2,'Per quali ascisse il grafico sta sopra l’asse orizzontale?|For which inputs is the graph above the horizontal axis?|¿Para qué abscisas está la gráfica por encima del eje horizontal?|Für welche Argumente liegt der Graph über der waagerechten Achse?',i=>{
  const a=i+2,k=i+4
  return ['y='+log(f(1,a),'('+k+'-x)'),t`${k-1}<x<${k}`]})
 serie(3,ris,i=>{
  const a=i+2,k=i+3
  return [righe(log(f(1,a),'(x+'+k+')'),t`>\,${log(f(1,a),'(2x-1)')}`),t`x>${k+1}`,t`x> \frac12`,t`x+${k}<2x-1`]
 },'Imponi la positività di entrambi gli argomenti. La base fra zero e uno inverte l’ordine fra gli argomenti e il limite trovato soddisfa il dominio.|Require both arguments to be positive. The base between zero and one reverses the order of the arguments. The resulting range is inside the domain.|Exige que ambos argumentos sean positivos. La base entre cero y uno invierte el orden y el intervalo obtenido queda dentro del dominio.|Beide Argumente müssen positiv sein. Bei einer Basis zwischen null und eins kehrt sich die Ordnung um. Der gefundene Bereich liegt im Definitionsbereich.')

 parte('exp','Equazioni e soglie esponenziali|Exponential equations and thresholds|Ecuaciones y umbrales exponenciales|Exponentialgleichungen und Schwellenwerte',['equazioni-esponenziali','sostituzione-esponenziale','equazioni-esponenziali-con-logaritmi','disequazioni-esponenziali'])
 serie(1,ris,i=>{
  const a=2+i,k=2+i%4
  return [t`${a}^{2x-1}=${a**k}`,'x='+f(k+1,2),t`${a**k}=${a}^{${k}}`,t`2x-1=${k}`]
 },'Scrivi il secondo membro come potenza della stessa base. La stretta monotonia garantisce che gli esponenti siano uguali.|Express the right side as a power of the same base. Strict monotonicity ensures equal exponents.|Expresa el segundo miembro como potencia de la misma base. La monotonía estricta garantiza la igualdad de exponentes.|Schreibe die rechte Seite als Potenz mit derselben Basis. Die strenge Monotonie erzwingt gleiche Exponenten.')
 serie(2,ris,i=>{const a=i+2;return [t`${a}^{x+1}\ge ${a+1}`,t`x\ge\frac{\ln ${a+1}}{\ln ${a}}-1`]})
 serie(3,ris,i=>{
  const a=2+i,k=2+i%3,u=a,v=a**k
  return [t`${a}^{2x}-${u+v}\cdot ${a}^x+${u*v}=0`,t`x\in\{1,${k}\}`,t`y=${a}^x>0`,t`(y-${u})(y-${v})=0`,t`${a}^x=${u}\quad\lor\quad ${a}^x=${v}`]
 },'Sostituisci la potenza con una variabile positiva. Entrambe le radici del trinomio sono positive. Tornando alla base iniziale si ricavano i due esponenti.|Replace the power with a positive variable. Both roots of the quadratic are positive. Returning to the original base gives both exponents.|Sustituye la potencia por una variable positiva. Las dos raíces del trinomio son positivas. Al volver a la base inicial se obtienen los dos exponentes.|Ersetze die Potenz durch eine positive Variable. Beide Nullstellen des quadratischen Terms sind positiv. Aus der ursprünglichen Basis folgen die Exponenten.')

 parte('log','Soluzioni e vincoli sul dominio|Solutions and domain restrictions|Soluciones y restricciones del dominio|Lösungen und Definitionsbereich',['equazioni-logaritmiche','disequazioni-logaritmiche'])
 serie(1,ris,i=>{const a=i+2,c=i+1
  return [log(a,'(3x-'+c+')')+'=2','x='+f(a*a+c,3),t`3x-${c}=${a}^2`,t`3x=${a*a+c}`]
 },'Il passaggio alla forma esponenziale dà un valore positivo per l’argomento. La soluzione dell’equazione lineare è perciò ammissibile.|The exponential form gives a positive value for the argument. The linear solution is therefore admissible.|La forma exponencial da un valor positivo al argumento. Por tanto, la solución lineal es admisible.|Die Exponentialform ergibt ein positives Argument. Die Lösung der linearen Gleichung ist daher zulässig.')
 serie(2,ris,i=>{
  const a=2+i,k=3+2*i
  return [t`${log(a,'('+k+'-x)')}\le 1`,t`${k-a}\le x<${k}`]})
 serie(3,ris,i=>{
  const a=i+2,d=i+1
  return [righe(t`${log(a,'(x-'+d+')')}+${log(a,'(x+'+d+')')}`,'='+log(a,4*a*a-d*d)),t`x=${2*a}`,t`x>${d}`,t`x^2-${d*d}=${4*a*a-d*d}`,t`x=\pm ${2*a}`]
 },'La somma diventa il logaritmo del prodotto nel dominio comune. La radice negativa rende il primo argomento negativo e va esclusa.|Within their common domain, combine the logarithms using the product. The negative root makes the first argument negative and is excluded.|En el dominio común la suma se convierte en el logaritmo del producto. La raíz negativa hace negativo el primer argumento y se descarta.|Im gemeinsamen Definitionsbereich wird die Summe zum Logarithmus des Produkts. Die negative Lösung macht das erste Argument negativ und entfällt.')

 parte('modelli','Capitale, crescita e dimezzamento|Capital, growth and halving|Capital, crecimiento y reducción a la mitad|Kapital, Wachstum und Halbierung',['capitalizzazione-composta','crescita-e-decrescita-esponenziale','tempo-di-raddoppio'])
 serie(1,'Un capitale in euro cresce a un tasso annuo costante, con interessi composti e senza altri flussi. Trova il montante dopo due anni.|Capital in euros grows at a fixed annual rate compounded yearly, with no other cash flows. Find its value after two years.|Un capital en euros crece a tasa anual constante con capitalización anual y sin otros flujos. Halla el monto a los dos años.|Ein Kapital in Euro wächst bei festem Jahreszins mit jährlichem Zinseszins ohne weitere Zahlungen. Berechne das Endkapital nach zwei Jahren.',i=>{
  const c=1000+500*i,r=2+i
  return [t`C_0=${c},\quad r=${r}\%`,t`C_2=${dec(c*(100+r)**2/10000)}\,\mathrm{EUR}`,t`q=1+${f(r,100)}=${dec(1+r/100)}`,t`C_2=${c}\cdot ${dec(1+r/100)}^2`]
 },'Il capitale del secondo anno comprende gli interessi del primo. Il fattore annuo va quindi applicato due volte.|The second year starts with the interest earned in the first year included. Apply the annual factor twice.|El capital del segundo año incluye los intereses del primero. Aplica dos veces el factor anual.|Das zweite Jahr beginnt mit dem im ersten Jahr erzielten Zins. Der Jahresfaktor wird zweimal angewandt.')
 serie(2,'Il numero di abbonati raddoppia ogni $d$ mesi. Quanti sono dopo $t$ mesi, a partire da $N_0$?|Subscriptions double every $d$ months. Find the count after $t$ months starting from $N_0$.|El número de suscriptores se duplica cada $d$ meses. ¿Cuántos hay tras $t$ meses partiendo de $N_0$?|Die Zahl der Abonnenten verdoppelt sich alle $d$ Monate. Wie viele gibt es nach $t$ Monaten bei einem Anfangswert von $N_0$?',i=>{
  const d=i+2,k=2+i%4,n=150+35*i
  return [t`d=${d},\quad t=${d*k},\quad N_0=${n}`,String(n*2**k)]})
 serie(3,'Il valore di una macchina si moltiplica ogni anno per $q$. Trova il primo numero intero di anni $n$ in cui vale al massimo metà del valore iniziale.|A machine’s value is multiplied by $q$ each year. Find the first whole number of years $n$ at which its value is at most half the original.|El valor de una máquina se multiplica por $q$ cada año. Halla el primer número entero de años $n$ en que vale como máximo la mitad del valor inicial.|Der Wert einer Maschine wird jährlich mit $q$ multipliziert. Bestimme die erste ganze Jahreszahl $n$, nach der höchstens die Hälfte des Anfangswerts übrig ist.',i=>{
  const q=[0.6,0.75,0.8,0.85,0.88,0.9,0.92,0.94,0.95][i],n=Math.ceil(Math.log(0.5)/Math.log(q))
  return ['q='+dec(q),'n='+n,t`${dec(q)}^n\le\frac12`,t`n\ge\frac{\ln(1/2)}{\ln ${dec(q)}}\simeq ${dec(Number((Math.log(0.5)/Math.log(q)).toFixed(3)))}`]
 },'Il logaritmo del fattore annuo è negativo. Dividendo per quel numero si inverte il verso della disequazione. Il primo anno utile si ottiene arrotondando il limite verso l’alto.|The logarithm of the annual factor is negative. Dividing by it reverses the inequality. Round the bound up to the first whole year that qualifies.|El logaritmo del factor anual es negativo. Dividir por él invierte la desigualdad. Redondea el límite hacia arriba al primer año completo que cumple la condición.|Der Logarithmus des Jahresfaktors ist negativ. Bei der Division kehrt sich das Ungleichheitszeichen um. Aufrunden ergibt das erste volle Jahr, das die Bedingung erfüllt.')
}
