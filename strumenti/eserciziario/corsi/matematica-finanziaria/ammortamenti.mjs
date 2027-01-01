export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const d=(nome,serie)=>[nome,serie.split(' ').map(Number)]
 const num=x=>String(Number(x.toPrecision(13))).replace('.','{,}')
 const join=(p,t)=>t.split('|').map((v,j)=>p.split('|')[j]+' '+v).join('|')
 const prefix='Importi in euro.|Amounts in euros.|Importes en euros.'
 const serie=(n,f)=>Array.from({length:n},(_,k)=>f(k+1)).reduce((x,y)=>x+y,0)
 const a=(n,i)=>i===0?n:-Math.expm1(-n*Math.log1p(i))/i
 const acc=(n,i)=>i===0?n:Math.expm1(n*Math.log1p(i))/i
 // % indica un tasso fornito in punti percentuali. # indica un numero intero.
 const sym=k=>k.replace(/^[%#]/,'')
 function risultato(k,x){
   if(typeof x!=='number')return x
   if(!Number.isFinite(x))throw Error(k)
   const perc=k.startsWith('%'),y=perc?100*x:x
   const digits=perc?4:k.startsWith('#')?0:2, scale=10**digits
   const arrotondato=Math.sign(y)*Math.round(Math.abs(y)*scale+1e-8)/scale
   const rel=Math.abs(y-arrotondato)<1e-9?'=':T`\simeq `
   return sym(k)+rel+arrotondato.toFixed(digits).replace('.','{,}')+(perc?T`\%`:'')
 }
 // Sei tracce e, quando sono specificati i passaggi, un ulteriore esempio guidato.
 function s(l,t,cols,k,f,legge,formula,nota){
   const testo=join(prefix,t)
   gruppo(testo)
   for(let j=0;j<(nota?7:6);j++){
     const x=cols.map(([u,r])=>r[j]/(u.startsWith('%')?100:1))
     const righe=[]
     for(let i=0;i<cols.length;i+=3)righe.push(cols.slice(i,i+3).map(([u,r])=>sym(u)+'='+num(r[j])+(u.startsWith('%')?T`\%`:'')).join(T`,\quad `))
     const traccia=righe.length===1?righe[0]:T`\begin{gathered}${righe.join(T`\\`)}\end{gathered}`
     const r=risultato(k,f(...x))
     if(j<6)es(l,traccia,r)
     else{
       const calc=v=>sym(k)+'='+formula.replace(/@(\d)/g,(_,n)=>v[n-1])
       const nomi=cols.map(([u])=>sym(u))
       const dati=x.map(v=>v<0?'('+num(v)+')':num(v))
       guida(testo,[...righe,...[legge].flat(),calc(nomi),calc(dati),r],nota)
     }
   }
 }

 const P=(m,s='D_0')=>[s,[12600,19200,15000,24000,21000,16800,18000].map(y=>y+600*m)]
 const i=d('%i','3.6 5 4.5 6 3.2 4.8 4'), j=d('%j','2.1 3.7 5.5 2.4 4.8 3.2 3')
 const n=d('n','6 8 5 10 7 12 9'), k=d('k','3 5 2 4 5 8 6'), m=d('m','4 3 6 8 4 7 5')
 const R=d('R','1700 2300 1850 2750 2100 1890 2200')
 const X=d('X','2500 3400 1650 4800 3050 1500 3600')
 const ann=t=>join(T`Tassi annui effettivi e rate a fine anno. Arrotondare solo il risultato.|Effective annual rates and year-end payments. Round only the result.|Tipos efectivos anuales y pagos a fin de año. Redondear solo el resultado.`,t)
 const piano=(p,t)=>ann(join(p,t))
 const fr=t=>piano(T`Piano francese di $n$ rate al tasso $i$.|Level-payment loan with $n$ instalments at rate $i$.|Plan francés de $n$ cuotas al tipo $i$.`,t)
 const it=t=>piano(T`Piano italiano di $n$ rate con quota capitale costante.|Loan with $n$ equal principal repayments.|Plan italiano de $n$ cuotas con amortización constante de capital.`,t)

 parte('saldi','Interessi, capitale e saldo di una rata|Interest, principal and balance for one payment|Interés, capital y saldo de una cuota',['piano-ammortamento'])
 s(1,ann(T`Dato il saldo $D_{k-1}$ subito dopo la rata precedente, determinare il debito maturato appena prima della rata $k$ al tasso $i$.|Given the balance $D_{k-1}$ just after the previous payment, find the amount owed just before payment $k$ at rate $i$.|Dado el saldo $D_{k-1}$ justo después del pago anterior, hallar la deuda acumulada justo antes del pago $k$ al tipo $i$.`),
 [P(0,'D_{k-1}'),i],'D_{k^-}',(p,i)=>p*(1+i))
 s(2,ann(T`Il contratto capitalizza gli interessi insoluti. Calcolare la quota capitale con segno della prima rata $R_1$ sul prestito $D_0$ al tasso $i$.|Unpaid interest is capitalised. Find the signed principal component of the first payment $R_1$ on a loan of $D_0$ at rate $i$.|Se capitalizan los intereses impagados. Calcular con signo la parte de capital del primer pago $R_1$ de un préstamo $D_0$ al tipo $i$.`),
 [P(1),d('R_1','400 990 790 1180 720 730 620'),i],'C_1',(p,r,i)=>r-i*p,
 T`I_1=iD_0,\qquad D_1=D_0-C_1`,T`@2-@3\cdot @1`,
 T`Sottraiamo dalla rata l’interesse maturato sull’intero prestito. Il risultato negativo misura la parte insoluta con segno meno. Infatti il debito aumenta da $18600$ a $18724$.|Subtract interest on the full loan from the payment. The negative result is the unpaid portion with a minus sign. Indeed the balance rises from $18600$ to $18724$.|Restamos del pago el interés devengado sobre todo el préstamo. El resultado negativo representa la parte impagada con signo menos. La deuda sube de $18600$ a $18724$.`)
 s(2,ann(T`Dato il saldo $D_k$ dopo la rata $R_k$ e il tasso $i$, ricostruire il saldo all’inizio di quell’anno.|Given the balance $D_k$ after payment $R_k$ and rate $i$, recover the opening balance for that year.|Dados el saldo $D_k$ tras el pago $R_k$ y el tipo $i$, hallar el saldo al principio de ese año.`),
 [P(2,'D_k'),['R_k',R[1]],i],'D_{k-1}',(p,r,i)=>(p+r)/(1+i))
 s(3,ann(T`Il prestito $D_0$ al tasso $i$ prevede $m$ anni di soli interessi pagati per intero. Poi si rimborsa tutto con due rate uguali. Trovare gli interessi totali, incluso il preammortamento.|A loan of $D_0$ at rate $i$ starts with $m$ years of interest-only payments. Two equal payments then repay it in full. Find total interest including the initial period.|El préstamo $D_0$ al tipo $i$ empieza con $m$ años de pagos solo de intereses. Después se liquida con dos cuotas iguales. Hallar el interés total, incluido el periodo inicial.`),
 [P(3),i,m],T`I_{\Sigma}`,(p,i,m)=>p*(i*m+2/a(2,i)-1),
 [T`D_m=D_0,\quad D_0=R(v+v^2),\quad v=(1+i)^{-1}`,T`I_{\Sigma}=miD_0+2R-D_0`],
 T`@1\left[@3\cdot @2+\dfrac{2(1+@2)^2}{2+@2}-1\right]`,
 T`I primi pagamenti coprono solo gli interessi, quindi il capitale da ammortizzare resta invariato. Valutiamo le due rate alla fine del preammortamento. L’interesse complessivo supera $miD_0$ perché anche le ultime due rate includono interessi.|The initial payments cover only interest, so principal stays unchanged. Value the two instalments at the end of the interest-only period. Total interest exceeds $miD_0$ since the last two payments also include interest.|Los primeros pagos cubren solo intereses y el capital sigue intacto. Valoramos las dos cuotas al terminar la carencia de capital. El interés total supera $miD_0$ porque las últimas cuotas también llevan intereses.`)

 parte('costanti','Rata costante e rimborso finale aggiuntivo|Level payments and an additional balloon|Cuota constante y pago final adicional',['francese','piano-ammortamento'])
 s(1,fr(T`Dato il capitale $D_0$, trovare la rata ordinaria.|Given principal $D_0$, find the regular payment.|Dado el capital $D_0$, hallar la cuota ordinaria.`),
 [P(4),n,i],'R',(p,n,i)=>p/a(n,i))
 s(2,fr(T`Dalla prima quota capitale $C_1$ risalire al capitale iniziale.|Recover the original loan from the first principal component $C_1$.|Obtener el capital inicial a partir de la primera parte de capital $C_1$.`),
 [d('C_1','1800 2130 2560 1960 2800 1320 1675'),i,n],'D_0',(c,i,n)=>c*acc(n,i),
 T`C_h=C_1(1+i)^{h-1},\qquad D_0=\sum_{h=1}^n C_h`,T`@1\cdot \dfrac{(1+@2)^{@3}-1}{@2}`,
 T`Sommiamo le quote capitale, che crescono geometricamente. Non le scontiamo perché misurano le riduzioni contabili del saldo. Per verifica il risultato supera $nC_1$ al tasso positivo assegnato.|Sum the geometrically increasing principal components. No discounting is needed because they measure reductions in the book balance. As a check the result exceeds $nC_1$ at the given positive rate.|Sumamos las partes de capital, que crecen en progresión geométrica. No se descuentan porque miden reducciones contables del saldo. Al tipo positivo dado el resultado supera $nC_1$.`)
 s(2,fr(T`Data la rata $R$, ricavare l’interesse contenuto nella rata $k$.|Given the payment $R$, find the interest included in instalment $k$.|Dada la cuota $R$, hallar el interés incluido en el pago $k$.`),
 [R,n,k,i],'I_k',(r,n,k,i)=>i*r*a(n-k+1,i))
 s(3,ann(T`Su un prestito $D_0$ al tasso $i$ si pagano $n$ rate uguali più un saldo extra $B$ alla scadenza finale. Determinare il pagamento totale nell’ultimo anno.|A loan of $D_0$ at rate $i$ has $n$ equal payments plus an extra balloon $B$ at maturity. Find the total final payment.|Un préstamo $D_0$ al tipo $i$ tiene $n$ cuotas iguales más un importe adicional $B$ al vencimiento. Hallar el pago total del último año.`),
 [P(5),i,n,['B',X[1]]],'R_n',(p,i,n,b)=>b+(p-b/(1+i)**n)/a(n,i),
 T`D_0=R\,a_{\overline n\mid i}+B(1+i)^{-n},\qquad R_n=R+B`,T`@4+\dfrac{[@1(1+@2)^{@3}-@4]@2}{(1+@2)^{@3}-1}`,
 T`Separiamo il saldo extra dalle rate ordinarie. Alla data finale il capitale maturato copre il montante delle rate e il saldo extra. Se $B=0$ si ritrova la rata francese.|Separate the balloon from regular payments. At maturity the accumulated loan equals the accumulated payments plus the balloon. Setting $B=0$ recovers the standard level payment.|Separamos el importe adicional de las cuotas ordinarias. Al vencimiento el capital acumulado equivale al valor final de las cuotas más el importe adicional. Con $B=0$ se obtiene la cuota francesa.`)

 parte('italiano','Quote costanti e interessi decrescenti|Equal principal and declining interest|Capital constante e intereses decrecientes',['italiano','francese'])
 s(1,it(T`Calcolare il saldo residuo dopo la rata $k$ del prestito $D_0$.|Find the balance after instalment $k$ on the loan of $D_0$.|Hallar el saldo tras la cuota $k$ del préstamo $D_0$.`),
 [P(6),k,n],'D_k',(p,k,n)=>p*(1-k/n))
 s(2,it(T`Al tasso $i$, di quanto diminuisce la rata da un anno all’altro sul prestito $D_0$? Dare la differenza positiva.|At rate $i$, by how much does each instalment decrease from one year to the next on a loan of $D_0$? Give a positive amount.|Al tipo $i$, ¿cuánto disminuye cada año la cuota del préstamo $D_0$? Dar la diferencia positiva.`),
 [P(7),i,n],T`\Delta R`,(p,i,n)=>p*i/n,
 T`R_h-R_{h+1}=i(D_{h-1}-D_h)=iC`,T`\dfrac{@2\cdot @1}{@3}`,
 T`La parte capitale si elimina nella differenza. L’interesse scende ogni volta di quanto frutterebbe una quota capitale in un anno. Sommando $n-1$ diminuzioni si ottiene lo scarto fra prima e ultima rata.|The principal part cancels in the difference. Interest falls each year by the annual interest on one principal component. Adding $n-1$ decreases gives the difference between the first and final payments.|La parte de capital se cancela en la diferencia. El interés disminuye cada año en el interés anual de una parte de capital. Al sumar $n-1$ disminuciones se obtiene la diferencia entre la primera y la última cuota.`)
 s(2,it(T`Noti il capitale $D_0$ e gli interessi complessivi $I_{\Sigma}$, determinare il tasso contrattuale costante.|Given the principal $D_0$ and total interest $I_{\Sigma}$, recover the constant contract rate.|Dados el capital $D_0$ y los intereses totales $I_{\Sigma}$, hallar el tipo contractual constante.`),
 [P(8),d(T`I_{\Sigma}`,'2470 5160 2250 6600 4370 4950'),n],'%i',(p,s,n)=>2*s/p/(n+1))
 s(3,it(T`Confrontare con un piano francese sullo stesso $D_0$, alla stessa durata e allo stesso tasso $i$. Calcolare l’eccesso di interessi complessivi del francese sull’italiano.|Compare with a level-payment plan on the same $D_0$ for the same term and rate $i$. Find the excess total interest of the level-payment plan over the equal-principal plan.|Comparar con un plan francés para el mismo $D_0$ con igual plazo y tipo $i$. Calcular el exceso de intereses totales del francés sobre el italiano.`),
 [P(9),n,i],T`\Delta I`,(p,n,i)=>p*(n/a(n,i)-1-i*(n+1)/2),
 T`I_F=nR-D_0,\qquad I_I=iD_0\dfrac{n+1}{2}`,T`@1\left[\dfrac{@2\cdot @3}{1-(1+@3)^{-@2}}-1-@3\cdot \dfrac{@2+1}{2}\right]`,
 T`Sottraiamo dagli interessi francesi la somma aritmetica degli interessi italiani. Il risultato positivo conferma che il piano italiano rimborsa più capitale nei primi anni, riducendo prima la base degli interessi.|From interest on the level-payment loan subtract the arithmetic sum of interest on the equal-principal loan. The positive result confirms that equal principal repays more capital early, reducing the interest base sooner.|Restamos del interés francés la suma aritmética de los intereses italianos. El resultado positivo confirma que el plan italiano amortiza más capital al principio y reduce antes la base de intereses.`)


 parte('fondo','Rimborso unico e fondo separato|Bullet loans and a separate sinking fund|Reembolso único y fondo separado',['americano','francese'])
 const am=t=>piano(T`Il prestito $D_0$ paga gli interessi ogni anno e rimborsa tutto il capitale all’anno $n$.|A loan of $D_0$ pays interest annually and all principal in year $n$.|El préstamo $D_0$ paga intereses anuales y devuelve todo el capital en el año $n$.`,t)
 s(1,am(T`Al tasso $i$ calcolare il totale nominale dei versamenti al creditore, capitale incluso.|At rate $i$ find the nominal sum of payments to the lender including principal.|Al tipo $i$ hallar la suma nominal de pagos al acreedor, incluido el capital.`),
 [P(10),n,i],'S',(p,n,i)=>p*(1+n*i))
 s(2,am(T`Il fondo di rimborso, inizialmente vuoto, riceve $n$ versamenti uguali e rende $j$. Trovare il saldo del fondo dopo il versamento $k$, sapendo che il montante finale coincide con il capitale.|The initially empty sinking fund receives $n$ equal deposits and earns $j$. Find its balance after deposit $k$ if the final value equals the loan principal.|El fondo de amortización, inicialmente vacío, recibe $n$ ingresos iguales y rinde $j$. Hallar su saldo tras el ingreso $k$ si el valor final iguala el capital.`),
 [P(11),n,j,k],'F_k',(p,n,j,k)=>p*acc(k,j)/acc(n,j),
 T`D_0=Q\,s_{\overline n\mid j},\qquad F_k=Q\,s_{\overline k\mid j}`,T`@1\cdot \dfrac{(1+@3)^{@4}-1}{(1+@3)^{@2}-1}`,
 T`Ricaviamo il versamento dal montante richiesto e accumuliamo solo i versamenti già fatti. Per $k=n$ si ottiene $D_0$. Il fondo cresce senza ridurre il debito verso il creditore prima della scadenza.|Infer the deposit from the target amount and accumulate only deposits made so far. At $k=n$ the result is $D_0$. The fund grows without reducing the loan balance before maturity.|Obtenemos el ingreso a partir del objetivo y acumulamos solo los ingresos ya hechos. Con $k=n$ resulta $D_0$. El fondo crece sin reducir la deuda con el acreedor antes del vencimiento.`)
 s(2,am(T`Il prestito costa $i$. Un fondo senza interessi è alimentato da zero con versamenti annuali uguali per coprire il capitale. Calcolare l’esborso annuo del debitore, contando una sola volta il capitale.|The loan costs $i$. A zero-interest fund starts empty and receives equal annual deposits to cover principal. Find the borrower’s annual outlay, counting principal only once.|El préstamo cuesta $i$. Un fondo sin intereses parte de cero y recibe ingresos anuales iguales para cubrir el capital. Hallar el desembolso anual del deudor sin duplicar el capital.`),
 [P(12),i,n],'E',(p,i,n)=>p*(i+1/n))
 s(3,am(T`Il prestito costa $i$ e il fondo rende $j$. Oggi il fondo contiene $F_0$. Calcolare l’esborso annuo costante che copre interessi e accantonamento per formare esattamente il capitale a scadenza.|The loan costs $i$ and the fund earns $j$. Today the fund holds $F_0$. Find the level annual outlay covering interest and deposits so that the fund exactly covers principal at maturity.|El préstamo cuesta $i$ y el fondo rinde $j$. Hoy el fondo contiene $F_0$. Hallar el desembolso anual constante que cubre intereses y aportaciones para reunir el capital exacto al vencimiento.`),
 [P(13),i,j,n,['F_0',X[1]]],'E',(p,i,j,n,f)=>p*i+(p-f*(1+j)**n)/acc(n,j),
 T`D_0=F_0(1+j)^n+Q\,s_{\overline n\mid j},\quad E=iD_0+Q`,
 T`@2\cdot @1+\dfrac{[@1-@5(1+@3)^{@4}]@3}{(1+@3)^{@4}-1}`,
 T`Sottraiamo dal capitale da formare il montante del saldo iniziale. Il fondo coprirà il rimborso finale, quindi non sommiamo di nuovo il capitale. Il contributo annuo è positivo e inferiore a quello di un fondo inizialmente vuoto.|Subtract the accumulated initial balance from the target. The fund will repay principal at maturity, so do not add it again. The annual contribution is positive and lower than for an initially empty fund.|Restamos del objetivo el valor final del saldo inicial. El fondo cubrirá el reembolso al vencimiento, por lo que no volvemos a sumar el capital. La aportación anual es positiva e inferior a la de un fondo inicialmente vacío.`)

 parte('residuo','Metodi prospettivo e retrospettivo|Prospective and retrospective methods|Métodos prospectivo y retrospectivo',['debito-residuo','piano-ammortamento'])
 s(1,ann(T`Dopo la rata corrente restano $m$ rate uguali a $R$, la prima fra un anno. Calcolare il debito residuo al tasso contrattuale $i$.|There are $m$ payments of $R$ left after today’s payment, the first in one year. Find the balance at the contract rate $i$.|Después de la cuota actual quedan $m$ cuotas iguales a $R$, la primera dentro de un año. Hallar el saldo al tipo contractual $i$.`),
 [m,R,i],'D_k',(m,r,i)=>r*a(m,i))
 s(2,ann(T`Sul prestito $D_0$ al tasso $i$ sono state pagate $k$ rate di $R$ e un extra $X$ insieme alla prima. Trovare il saldo subito dopo la rata $k$.|On a loan of $D_0$ at rate $i$ the borrower has made $k$ payments of $R$ and an extra $X$ with the first. Find the balance just after payment $k$.|Para un préstamo $D_0$ al tipo $i$ se pagaron $k$ cuotas de $R$ y un extra $X$ junto con la primera. Hallar el saldo justo tras la cuota $k$.`),
 [P(14),i,k,R,X],'D_k',(p,i,k,r,x)=>p*(1+i)**k-r*acc(k,i)-x*(1+i)**(k-1),
 T`q=1+i,\quad D_k=D_0q^k-\sum_{h=1}^k R_hq^{k-h}`,
 T`@1(1+@2)^{@3}-@4\cdot \dfrac{(1+@2)^{@3}-1}{@2}-@5(1+@2)^{@3-1}`,
 T`Riportiamo il prestito e i rimborsi alla stessa data. Il versamento extra va capitalizzato per un anno in meno del prestito. Con $k=1$ si ritrova il saldo $D_0(1+i)-R-X$.|Bring the loan and repayments to the same date. The extra payment accumulates for one year less than the loan. With $k=1$ we recover the balance $D_0(1+i)-R-X$.|Llevamos el préstamo y los pagos a la misma fecha. El pago adicional se capitaliza un año menos que el préstamo. Con $k=1$ recuperamos el saldo $D_0(1+i)-R-X$.`)
 s(2,ann(T`Dopo la rata $k$ il saldo al tasso $i$ è $D_k$. Restano solo due pagamenti, $A$ fra un anno e un saldo finale fra tre anni. Nel secondo anno gli interessi si capitalizzano. Trovare l’ultimo pagamento.|After payment $k$ the balance at rate $i$ is $D_k$. Only two payments remain, $A$ in one year and a final payment in three years. Interest is capitalised in year two. Find the final payment.|Tras la cuota $k$ el saldo al tipo $i$ es $D_k$. Solo quedan dos pagos, $A$ dentro de un año y un pago final dentro de tres años. El interés se capitaliza en el segundo año. Hallar el pago final.`),
 [i,P(0,'D_k'),['A',X[1]]],'R_{k+3}',(i,p,b)=>(p*(1+i)-b)*(1+i)**2)
 s(3,ann(T`Sul prestito $D_0$ al tasso $i$ le prime tre rate sono $A,X,B$. Subito dopo la terza il saldo è $D_3$. Ricostruire il pagamento del secondo anno.|The first three payments on a loan of $D_0$ at rate $i$ are $A,X,B$. The balance just after the third is $D_3$. Recover the second payment.|Los tres primeros pagos de un préstamo $D_0$ al tipo $i$ son $A,X,B$. El saldo justo tras el tercero es $D_3$. Hallar el segundo pago.`),
 [P(1),i,['A',R[1]],['B',X[1]],d('D_3','7700 13500 9500 16100 14600 12100 11300')],'X',(p,i,b,c,d)=>(p*(1+i)**3-b*(1+i)**2-c-d)/(1+i),
 T`q=1+i,\quad D_3=D_0q^3-Aq^2-Xq-B`,T`\dfrac{@1(1+@2)^3-@3(1+@2)^2-@4-@5}{1+@2}`,
 T`Alla terza data la rata mancante ha maturato un solo anno. Isoliamo il suo montante e dividiamo per il fattore annuo. Ricalcolando i saldi con $D_h=(1+i)D_{h-1}-R_h$ si deve ottenere il saldo dato.|At the third date the missing payment has accrued for one year. Isolate its accumulated value and divide by the annual factor. Recomputing balances using $D_h=(1+i)D_{h-1}-R_h$ must reproduce the stated balance.|En la tercera fecha el pago desconocido lleva un año acumulado. Aislamos su valor final y dividimos por el factor anual. Al recalcular los saldos mediante $D_h=(1+i)D_{h-1}-R_h$ debe resultar el saldo indicado.`)

 parte('estinzione','Estinzione e cessione del credito|Early settlement and sale of a loan|Cancelación anticipada y venta del crédito',['estinzione-anticipata','debito-residuo'])
 s(1,ann(T`Subito prima della rata $R_k$ si chiude il prestito. Dato il saldo $D_k$ che resterebbe dopo la rata, quanto si versa oggi, includendo il costo fisso $S$?|The loan is settled just before payment $R_k$. Given the balance $D_k$ that would remain after it, how much is due today including the fixed fee $S$?|Se cancela el préstamo justo antes de la cuota $R_k$. Dado el saldo $D_k$ que quedaría después, ¿cuánto se paga hoy incluida la comisión fija $S$?`),
 [['R_k',R[1]],P(3,'D_k'),d('S','80 105 130 75 110 125')],'E',(r,p,s)=>r+p+s)
 s(2,ann(T`A $h$ mesi dalla rata $k$ si estingue il saldo $D_k$ con interpolazione esponenziale al tasso $i$. Alla data di chiusura si aggiunge una commissione pari alla frazione $f$ del solo saldo originario $D_k$. Calcolare il totale.|At $h$ months after payment $k$ the balance $D_k$ is settled using exponential interpolation at rate $i$. At settlement a fee equal to fraction $f$ of the original balance $D_k$ alone is added. Find the total.|A los $h$ meses del pago $k$ se cancela el saldo $D_k$ mediante interpolación exponencial al tipo $i$. Al cierre se añade una comisión igual a la fracción $f$ del saldo original $D_k$ sin intereses. Calcular el total.`),
 [P(4,'D_k'),i,d('h','3 5 7 11 8 2 9'),d('%f','0.5 0.8 1.2 0.9 1.5 0.6 1')],'E',(p,i,h,f)=>p*((1+i)**(h/12)+f),
 T`\theta=\dfrac{h}{12},\quad E=D_k(1+i)^\theta+fD_k`,T`@1\left[(1+@2)^{\dfrac{@3}{12}}+@4\right]`,
 T`Convertiamo i mesi in anni. La quota per interessi riguarda il solo debito e la commissione viene aggiunta alla chiusura. Senza commissione il valore resta fra $D_k$ e $D_k(1+i)$ perché non è passato un anno.|Convert months into years. Only the balance accrues interest and the fee is added at settlement. Before the fee the amount lies between $D_k$ and $D_k(1+i)$ since less than one year has passed.|Convertimos los meses en años. Solo la deuda genera intereses y la comisión se añade al cancelar. Sin comisión el valor queda entre $D_k$ y $D_k(1+i)$ porque ha transcurrido menos de un año.`)
 s(2,ann(T`Dopo la rata corrente restano $m$ rate uguali a $R$ più un saldo extra $B$ con l’ultima. Calcolare il valore di mercato del credito al tasso $j$.|After the current payment there are $m$ payments of $R$ plus an extra balloon $B$ with the last one. Find the market value of the loan at yield $j$.|Después de la cuota actual quedan $m$ pagos de $R$ más un extra $B$ con el último. Calcular el valor de mercado del crédito al tipo $j$.`),
 [R,m,['B',X[1]],j],'V_k',(r,m,b,j)=>r*a(m,j)+b/(1+j)**m)
 s(3,ann(T`Il saldo contrattuale $D_k$ al tasso $i$ è coperto da $m$ rate uguali future, la prima fra un anno. Calcolare il valore di mercato al tasso $j$ meno l’importo di estinzione immediata senza costi.|The contract balance $D_k$ at rate $i$ is repaid by $m$ equal future payments, the first in one year. Find market value at yield $j$ minus the fee-free immediate settlement amount.|El saldo contractual $D_k$ al tipo $i$ se cubre con $m$ cuotas futuras iguales, la primera dentro de un año. Hallar el valor de mercado al tipo $j$ menos el importe de cancelación inmediata sin costes.`),
 [P(5,'D_k'),i,m,j],T`\Delta V`,(p,i,m,j)=>p*(a(m,j)/a(m,i)-1),
 T`D_k=R\,a_{\overline m\mid i},\quad V_k=R\,a_{\overline m\mid j}`,
 T`@1\left[\dfrac{@2[1-(1+@4)^{-@3}]}{@4[1-(1+@2)^{-@3}]}-1\right]`,
 T`Ricaviamo la rata contrattuale dal saldo e la scontiamo al tasso di mercato. Qui $j<i$, quindi il valore di mercato è maggiore del saldo. Con tassi uguali lo scarto si annulla.|Recover the contractual payment from the balance and discount it at the market rate. Here $j<i$, so market value exceeds the balance. With equal rates the difference vanishes.|Obtenemos la cuota contractual a partir del saldo y la descontamos al tipo de mercado. Aquí $j<i$, por lo que el valor de mercado supera el saldo. Con tipos iguales se anula la diferencia.`)


 parte('componenti','Usufrutto e nuda proprietà|Present values of interest and principal|Usufructo y nuda propiedad',['usufrutto-nuda-proprieta','italiano','francese','americano'])
 s(1,am(T`Calcolare la nuda proprietà iniziale al tasso di mercato $j$.|Find the present value of the principal component at market yield $j$.|Calcular la nuda propiedad inicial al tipo de mercado $j$.`),
 [P(0),j,n],'N(j)',(p,j,n)=>p/(1+j)**n)
 s(2,it(T`Dato il capitale $D_0$, valutare oggi le sole quote interesse del piano al tasso $j$. Il tasso contrattuale è $i$.|Given principal $D_0$, value the interest components alone today at yield $j$. The contract rate is $i$.|Dado el capital $D_0$, valorar hoy solo las partes de interés al tipo $j$. El tipo contractual es $i$.`),
 [P(1),j,i,n],'U(j)',(p,j,i,n)=>serie(n,h=>p*i*(n-h+1)/n/(1+j)**h),
 T`I_h=iD_0\dfrac{n-h+1}{n},\qquad U(j)=\sum_{h=1}^n I_h(1+j)^{-h}`,
 T`\dfrac{@3\cdot @1}{@4}\sum_{h=1}^{@4}\dfrac{@4-h+1}{(1+@2)^h}`,
 T`Il debito che genera l’interesse comprende anche la quota capitale in scadenza. Calcoliamo ogni interesse al tasso contrattuale e poi lo scontiamo al tasso di mercato. Con $j>0$ l’usufrutto è minore della somma non scontata degli interessi.|The balance earning interest includes the principal component about to fall due. Calculate each interest payment at the contract rate, then discount at market yield. With $j>0$ the value is below the undiscounted sum of interest.|El saldo que genera interés incluye el capital que está a punto de vencer. Calculamos cada interés al tipo contractual y lo descontamos al tipo de mercado. Con $j>0$ el usufructo es inferior a la suma nominal de intereses.`)
 s(2,it(T`Per il prestito $D_0$ calcolare il valore iniziale delle quote capitale al tasso $j$.|For a loan of $D_0$ calculate the present value of principal repayments at yield $j$.|Para el préstamo $D_0$ calcular el valor actual de las partes de capital al tipo $j$.`),
 [P(2),n,j],'N(j)',(p,n,j)=>p*a(n,j)/n)
 s(3,fr(T`Dalla prima quota capitale $C_1$ calcolare la nuda proprietà iniziale al tasso $j$.|Given the first principal component $C_1$ find the present value of principal repayments at yield $j$.|Dada la primera parte de capital $C_1$, hallar la nuda propiedad inicial al tipo $j$.`),
 [d('C_1','1730 2220 2500 1720 2650 1180 1920'),i,n,j],'N(j)',(c,i,n,j)=>serie(n,h=>c*(1+i)**(h-1)/(1+j)**h),
 T`C_h=C_1(1+i)^{h-1},\qquad N(j)=\sum_{h=1}^n C_h(1+j)^{-h}`,
 T`\dfrac{@1}{1+@4}\sum_{h=0}^{@3-1}\left(\dfrac{1+@2}{1+@4}\right)^h`,
 T`La crescita delle quote e lo sconto si combinano in un rapporto geometrico. La prima quota è scontata di un anno. Per $j=i$ tutti i termini scontati valgono $\dfrac{C_1}{1+i}$.|Growth and discounting combine into a geometric ratio. The first principal component is discounted for one year. When $j=i$ each discounted term equals $\dfrac{C_1}{1+i}$.|El crecimiento y el descuento se combinan en una razón geométrica. La primera parte se descuenta un año. Con $j=i$ cada término descontado vale $\dfrac{C_1}{1+i}$.`)

 parte('revisione','Revisione del tasso e della durata|Rate and term revisions|Revisión del tipo y del plazo',['tasso-variabile','debito-residuo','francese'])
 const rev=t=>piano(T`Subito dopo la rata $k$ il saldo è $D_k$ e il tasso passa a $j$.|Just after payment $k$ the balance is $D_k$ and the rate resets to $j$.|Justo después del pago $k$ el saldo es $D_k$ y el tipo cambia a $j$.`,t)
 s(1,rev(T`Si versa subito un extra $X$. Trovare l’interesse della rata successiva.|An extra $X$ is paid immediately. Find interest on the next payment.|Se paga de inmediato un extra $X$. Hallar el interés de la cuota siguiente.`),
 [P(6,'D_k'),j,X],'I_{k+1}',(p,j,x)=>(p-x)*j)
 s(2,rev(T`Per avere $m$ nuove rate uguali a $R$, quale rimborso straordinario occorre fare subito?|What extra repayment today allows $m$ new payments of $R$?|Para obtener $m$ nuevas cuotas iguales a $R$, ¿qué reembolso extraordinario hay que hacer hoy?`),
 [P(7,'D_k'),m,j,R],'X',(p,m,j,r)=>p-r*a(m,j),
 T`D_k-X=R\,a_{\overline m\mid j}`,T`@1-@4\cdot \dfrac{1-(1+@3)^{-@2}}{@3}`,
 T`Il nuovo capitale è il valore attuale delle rate proposte. La differenza dal saldo precedente si versa alla data della revisione. Il risultato soddisfa $0<X<D_k$, quindi il rifinanziamento lascia un capitale positivo.|The new principal is the present value of the proposed payments. Pay the difference from the previous balance on the reset date. The result satisfies $0<X<D_k$, so refinancing leaves positive principal.|El nuevo capital es el valor actual de las cuotas propuestas. La diferencia respecto al saldo anterior se paga en la fecha de revisión. Se cumple $0<X<D_k$ y queda un capital positivo por refinanciar.`)
 s(2,rev(T`Si paga ogni anno $R$ fino a estinzione, riducendo l’ultima rata se necessario. Trovare il numero di pagamenti futuri, compreso l’ultimo.|Pay $R$ each year until settlement, reducing the last instalment if necessary. Find the number of future payments including the last one.|Se paga $R$ cada año hasta cancelar el saldo, reduciendo la última cuota si hace falta. Hallar el número de pagos futuros, incluido el último.`),
 [P(1,'D_k'),R,j],'#m',(p,r,j)=>Math.ceil(-Math.log1p(-p*j/r)/Math.log1p(j)))
 s(3,fr(T`Sul prestito $D_0$ subito dopo la rata $k$ il tasso passa a $j$. A scadenza finale invariata calcolare la nuova rata costante.|On a loan of $D_0$ just after payment $k$ the rate resets to $j$. Keep the original maturity and find the revised level payment.|En un préstamo $D_0$ justo después del pago $k$ el tipo pasa a $j$. Sin cambiar el vencimiento final calcular la nueva cuota constante.`),
 [P(8),n,i,k,j],T`R^{*}`,(p,n,i,k,j)=>p*a(n-k,i)/a(n,i)/a(n-k,j),
 [T`a_{r}(x)=\sum_{h=1}^r (1+x)^{-h}`,T`R=\dfrac{D_0}{a_n(i)},\quad D_k=R\,a_{n-k}(i),\quad R^{*}a_{n-k}(j)=D_k`],
 T`\dfrac{@1\,a_{@2-@4}(@3)}{a_{@2}(@3)\,a_{@2-@4}(@5)}`,
 T`Valutiamo le rate residue al vecchio tasso per ricavare il saldo alla revisione. Lo ripartiamo sulle scadenze residue al nuovo tasso. Poiché $j<i$, la nuova rata è inferiore alla vecchia.|Value the remaining payments at the old rate to find the balance at reset. Spread it over the remaining dates at the new rate. Since $j<i$, the revised payment is lower than the original one.|Valoramos las cuotas pendientes al tipo anterior para obtener el saldo en la revisión. Lo distribuimos entre los vencimientos restantes al nuevo tipo. Como $j<i$, la nueva cuota resulta inferior a la anterior.`)
}
