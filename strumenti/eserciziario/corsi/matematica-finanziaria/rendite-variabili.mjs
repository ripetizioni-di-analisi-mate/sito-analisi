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
   const digits=perc||k==='T'?4:k.startsWith('#')?0:2, scale=10**digits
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

 const A=d('A','1400 950 2750 620 1750 2100 1800'),B=d('B','1850 1280 1560 930 2150 1420 1500')
 const C=d('C','920 1800 2460 1250 1340 1950 2400'),i=d('%i','4 5.2 3.8 6.1 4.5 5 6')
 const R=d('R_1','610 730 540 850 900 620 750'),n=d('n','6 8 5 7 9 10 4'),m=d('m','2 3 1 4 2 5 3')
 const g=d('%g','1.2 2 1.8 2.5 0.8 1.5 2'),delta=d(T`%\delta`,'5 4 6 3.8 4.6 3.2 5.5')
 const gamma=d(T`%\gamma`,'1.2 1.8 2.2 2.4 1.5 0.8 2.5'),Tn=d('T','4 7 5 9 6 10 8')
 const V=d('V_0','9800 11400 7400 8850 15600 12000 14500')
 const di=d('d','40 25 80 50 30 55 60')
 const ann=t=>join(T`Date in anni e tasso annuo effettivo $i$ in regime composto.|Dates in years and effective annual compound rate $i$.|Fechas en años y tipo efectivo anual compuesto $i$.`,t)
 const first='V_0'
 parte('date','Scadenze irregolari e pagamenti equivalenti|Irregular dates and equivalent payments|Vencimientos irregulares y pagos equivalentes',['rendita-generica'])
 s(1,ann(T`Due crediti $A,B$ scadono agli anni uno e tre. Calcolarne il valore complessivo al secondo anno.|Receivables $A,B$ are due in years one and three. Find their combined value in year two.|Los créditos $A,B$ vencen en los años uno y tres. Calcular su valor conjunto en el segundo año.`),
 [A,B,i],'V_2',(a,b,i)=>a*(1+i)+b/(1+i),
 T`V_t=\sum_k R_k(1+i)^{t-t_k}`,T`@1(1+@3)+\dfrac{@2}{1+@3}`,
 'La prima somma matura interessi per un anno, mentre la seconda è scontata per un anno. Dividendo il totale per il fattore di due anni si ritrova il valore iniziale dei due crediti.|The first amount earns interest for a year and the second is discounted for one year. Dividing the sum by the two-year factor gives the initial value of both receivables.|El primer importe genera intereses durante un año y el segundo se descuenta un año. Al dividir la suma por el factor de dos años se recupera el valor inicial de ambos créditos.')
 s(2,ann(T`I pagamenti $A,B,C$ scadono rispettivamente oggi, fra diciotto mesi e fra quattro anni. Trovarne il valore iniziale usando esponenti frazionari.|Payments $A,B,C$ are due today, in eighteen months and in four years, respectively. Find the present value using fractional exponents.|Los pagos $A,B,C$ vencen hoy, dentro de dieciocho meses y dentro de cuatro años, respectivamente. Hallar el valor actual con exponentes fraccionarios.`),
 [A,d('C','1080 1650 2125 690 2100 1360'),B,i],first,(a,c,b,i)=>a+b/(1+i)**1.5+c/(1+i)**4)
 s(2,ann(T`Si investono $A$ oggi e $B$ alla fine del secondo anno. Al quarto anno si preleva $C$. Calcolare il saldo al quinto anno.|Deposit $A$ today and $B$ at the end of year two. Withdraw $C$ in year four. Find the balance in year five.|Se ingresan $A$ hoy y $B$ al final del segundo año. Se retiran $C$ en el cuarto. Calcular el saldo en el quinto año.`),
 [C,A,i,B],'M_5',(c,a,i,b)=>a*(1+i)**5+b*(1+i)**3-c*(1+i))
 s(3,ann(T`Al posto di $A,B,C$ dovuti agli anni uno, quattro e sei si concordano due rate uguali negli anni due e cinque. Trovare la singola rata equivalente.|Replace $A,B,C$ due in years one, four and six by two equal payments in years two and five. Find each equivalent payment.|Se sustituyen $A,B,C$ con vencimientos en los años uno, cuatro y seis por dos pagos iguales en los años dos y cinco. Hallar cada pago equivalente.`),
 [i,A,d('B','1080 1300 2100 1100 1870 1250 1590'),C],'X',(i,a,b,c)=>(a*(1+i)**5+b*(1+i)**2+c)/((1+i)**4+1+i),
 T`q=1+i,\quad Aq^5+Bq^2+C=X(q^4+q)`,T`\dfrac{@2(1+@1)^5+@3(1+@1)^2+@4}{(1+@1)^4+1+@1}`,
 'Confrontiamo i due piani al sesto anno. La seconda rata sostitutiva matura ancora un anno di interessi. Dividendo entrambi i membri per il fattore di sei anni si verifica l’equivalenza anche oggi.|Compare both schedules in year six. The second replacement payment still earns one year of interest. Dividing both sides by the six-year factor verifies present value equivalence as well.|Comparamos los dos planes en el sexto año. El segundo pago sustitutivo aún genera un año de intereses. Al dividir ambos miembros por el factor de seis años también se verifica la equivalencia hoy.')

 parte('aritmetica','Incrementi e decrementi fissi|Fixed increases and decreases|Incrementos y disminuciones fijos',['progressione-aritmetica','rendita-generica'])
 const ar=t=>join(T`Rendita di $n$ rate annuali posticipate, con prima rata $R_1$ fra un anno e differenza costante $d$ fra rate successive.|There are $n$ annual payments in arrears, with first payment $R_1$ in one year and fixed difference $d$ between successive payments.|Renta de $n$ pagos anuales vencidos, con primer pago $R_1$ dentro de un año y diferencia constante $d$ entre pagos sucesivos.`,t)
 s(1,ar('Determinare il totale nominale dei versamenti.|Find the sum of undiscounted payments.|Hallar la suma nominal de los pagos.'),
 [R,n,di],'S',(r,n,d)=>n*(r+(n-1)*d/2))
 s(2,ar(T`È noto l’ultimo importo $R_n$. Ricostruire la prima rata.|Given the final payment $R_n$ recover the first payment.|Dado el último pago $R_n$ hallar el primero.`),
 [n,d('R_n','320 470 530 610 450 370 510'),d('d','-35 -20 -10 -40 -25 -15 -30')],'R_1',(n,u,d)=>u-(n-1)*d,
 T`R_k=R_1+(k-1)d`,T`@2-(@1-1)@3`,
 'Fra la prima e l’ultima rata ci sono tanti decrementi quante sono le rate meno una. Risalendo alla prima sommiamo il valore assoluto di ogni decremento. L’ultima rata è positiva e tutte le precedenti sono maggiori.|There is one fewer decrease than payments. Work back to the first payment by adding the magnitude of each decrease. The last payment is positive and all earlier ones are larger.|Hay una disminución menos que pagos. Para volver al primero sumamos el valor absoluto de cada disminución. El último pago es positivo y todos los anteriores son mayores.')
 s(2,ann(ar('Trovare il valore attuale della rendita.|Determine the present value of the annuity.|Calcular el valor actual de la renta.')),
 [R,di,i,n],first,(r,d,i,n)=>serie(n,k=>(r+(k-1)*d)/(1+i)**k))
 s(3,ann(ar(T`Dal valore attuale dato determinare $d$.|Use the stated present value to find $d$.|Con el valor actual dado hallar $d$.`)),
 [V,i,R,n],'d',(v,i,r,n)=>(v-r*a(n,i))/serie(n,k=>(k-1)/(1+i)**k),
 T`V_0=\sum_{k=1}^n[R_1+(k-1)d](1+i)^{-k}`,T`\dfrac{@1-@3\sum_{k=1}^{@4}(1+@2)^{-k}}{\sum_{k=1}^{@4}(k-1)(1+@2)^{-k}}`,
 'Sottraiamo il valore della rendita costante pari alla prima rata. La somma al denominatore è positiva perché dal secondo anno ogni incremento ha peso positivo. Il risultato deve avere il segno della differenza al numeratore.|Subtract the value of a level annuity equal to the first payment. The denominator is positive because each increase carries positive weight from year two. The result must have the sign of the numerator.|Restamos el valor de una renta constante igual al primer pago. El denominador es positivo porque desde el segundo año cada incremento tiene peso positivo. El resultado debe tener el signo del numerador.')

 parte('geometrica','Rendite geometriche finite|Finite geometric annuities|Rentas geométricas temporales',['progressione-geometrica','rendita-generica'])
 const geo=t=>join(T`Le $n$ rate annuali crescono al tasso effettivo $g$ e la prima rata $R_1$ scade tra un anno.|The $n$ annual payments grow at effective rate $g$ and the first payment $R_1$ is due in one year.|Los $n$ pagos anuales crecen al tipo efectivo $g$ y el primero $R_1$ vence dentro de un año.`,t)
 s(1,geo('Calcolare l’ultima rata.|Calculate the last payment.|Calcular el último pago.'),
 [n,g,R],'R_n',(n,g,r)=>r*(1+g)**(n-1))
 s(2,ann(geo('Determinare il valore attuale della rendita.|Find the present value of the annuity.|Hallar el valor actual de la renta.')),
 [R,g,n,i],first,(r,g,n,i)=>r*(1-((1+g)/(1+i))**n)/(i-g),
 T`\rho=\dfrac{1+g}{1+i},\qquad V_0=\dfrac{R_1}{1+i}\sum_{k=0}^{n-1}\rho^k`,T`\dfrac{@1}{@4-@2}\left[1-\left(\dfrac{1+@2}{1+@4}\right)^{@3}\right]`,
 T`Gli importi scontati formano una progressione geometrica. Il rapporto è minore di uno perché $g<i$. La somma è quindi minore del valore della perpetuità e maggiore del solo primo pagamento attualizzato.|Discounted amounts form a geometric sequence. Its ratio is below one since $g<i$. The sum is below the perpetuity value and above the first discounted payment alone.|Los importes descontados forman una progresión geométrica. Su razón es menor que uno porque $g<i$. La suma es menor que el valor de la perpetuidad y mayor que el primer pago descontado.`)
 s(2,ann(geo(T`Con $g=i$ trovare il montante al momento dell’ultima rata, inclusa la rata stessa.|With $g=i$ find the accumulated amount at the final payment date, including that payment.|Con $g=i$ hallar el valor final en la fecha del último pago, incluido dicho pago.`)),
 [i,n,R],'M_n',(i,n,r)=>n*r*(1+i)**(n-1))
 s(3,ann(T`Un importo base $B$ di oggi è adeguato ogni anno al tasso $g$, anche prima della prima rata. Si pagano $n$ rate agli anni da uno a $n$. Ricostruire la base dal valore attuale.|A base amount $B$ today is adjusted annually at rate $g$, including before the first payment. There are $n$ payments in years one through $n$. Recover the base from present value.|Una base $B$ de hoy se actualiza cada año al tipo $g$, incluso antes del primer pago. Hay $n$ pagos desde el año uno hasta $n$. Recuperar la base a partir del valor actual.`),
 [g,V,i,n],'B',(g,v,i,n)=>v/serie(n,k=>((1+g)/(1+i))**k),
 T`R_k=B(1+g)^k,\quad V_0=B\sum_{k=1}^n\left(\dfrac{1+g}{1+i}\right)^k`,T`\dfrac{@2}{\sum_{k=1}^{@4}\left(\dfrac{1+@1}{1+@3}\right)^k}`,
 T`La base subisce già un adeguamento al primo pagamento. La somma dei fattori parte quindi dalla prima potenza. Moltiplicando la base per il fattore di crescita si ritrova il primo importo da scontare.|The base is adjusted once before the first payment. The factor sum therefore starts with the first power. Multiplying the base by the growth factor gives the first amount to discount.|La base ya se ajusta antes del primer pago. Por eso la suma de factores empieza con la primera potencia. Multiplicando la base por el factor de crecimiento se obtiene el primer importe que se descuenta.`)


 parte('perpetuita','Perpetuità e valore residuo|Perpetuities and remaining value|Perpetuidades y valor residual',['perpetuita-crescente','progressione-geometrica'])
 const perp=t=>ann(join(T`La rendita perpetua ha prima rata $R_1$ fra un anno e crescita annua effettiva $g<i$.|A perpetuity has first payment $R_1$ in one year and effective annual growth $g<i$.|Una perpetuidad tiene primer pago $R_1$ dentro de un año y crecimiento anual efectivo $g<i$.`,t))
 s(1,perp('Dal valore attuale ricavare il tasso annuo di crescita.|Use present value to find the annual growth rate.|A partir del valor actual hallar el tipo anual de crecimiento.'),
 [d('V_0','25000 18000 36000 22000 32000 26000 30000'),R,i],'%g',(v,r,i)=>i-r/v,
 T`V_0=\dfrac{R_1}{i-g}\Rightarrow i-g=\dfrac{R_1}{V_0}`,T`@3-\dfrac{@2}{@1}`,
 'Il rapporto fra prima rata e valore attuale è lo scarto fra i due tassi. Sottraendolo dal tasso finanziario troviamo la crescita. Lo scarto positivo garantisce la convergenza della rendita.|The first payment divided by present value is the spread between rates. Subtract it from the discount rate to get growth. The positive spread ensures convergence.|El cociente entre el primer pago y el valor actual es la diferencia entre tipos. La restamos al tipo financiero para obtener el crecimiento. La diferencia positiva garantiza la convergencia.')
 s(2,perp(T`Valutare le sole rate future appena dopo il pagamento numero $m$.|Value the remaining payments immediately after payment $m$.|Valorar los pagos futuros justo después del pago número $m$.`),
 [R,m,g,i],'V_m',(r,m,g,i)=>r*(1+g)**m/(i-g))
 s(2,ann(T`Una perpetuità cresce ogni anno al tasso effettivo $g<i$. La prima rata effettiva $R_1$ scade all’anno $m+1$. Trovarne il valore oggi.|A perpetuity grows annually at effective rate $g<i$. Its first actual payment $R_1$ falls in year $m+1$. Find the present value.|Una perpetuidad crece cada año al tipo efectivo $g<i$. Su primer pago efectivo $R_1$ vence en el año $m+1$. Hallar su valor actual.`),
 [m,i,d('R_1','900 840 1125 1020 770 720'),g],first,(m,i,r,g)=>r/(i-g)/(1+i)**m)
 s(3,perp(T`Si sopprimono solo la seconda e la terza rata. Gli importi successivi conservano il calendario originario degli aumenti. Calcolare il nuovo valore attuale.|Only the second and third payments are cancelled. Later payments retain the original growth schedule. Calculate the revised present value.|Se suprimen solo el segundo y el tercer pago. Los pagos posteriores conservan el calendario de aumentos original. Calcular el nuevo valor actual.`),
 [i,g,R],first,(i,g,r)=>r/(i-g)-r*(1+g)/(1+i)**2-r*(1+g)**2/(1+i)**3,
 T`V_0=\dfrac{R_1}{i-g}-R_2v^2-R_3v^3,\quad v=\dfrac1{1+i}`,T`\dfrac{@3}{@1-@2}-\dfrac{@3(1+@2)}{(1+@1)^2}-\dfrac{@3(1+@2)^2}{(1+@1)^3}`,
 'Valutiamo prima l’intera rendita e sottraiamo le due rate cancellate, ciascuna alla propria data. Possiamo controllare sommando il valore della prima rata e quello della perpetuità differita che inizia al quarto anno.|First value the entire stream and deduct the two cancelled payments discounted from their own dates. Check by adding the discounted first payment and the deferred perpetuity starting in year four.|Valoramos primero toda la renta y restamos los dos pagos suprimidos descontados desde sus fechas. Se comprueba sumando el primer pago descontado y la perpetuidad diferida que empieza en el cuarto año.')

 parte('continui','Pagamenti continui a densità costante|Continuous payments at a constant rate|Pagos continuos de densidad constante',['flussi-continui'])
 const den=d('c','1400 2300 1850 2800 1700 3250 2400')
 const force=t=>join(T`Tempo in anni e forza annua costante $\delta$. La densità $c$ del flusso continuo è costante in euro all’anno.|Time in years and constant annual force of interest $\delta$. Payments flow at constant rate $c$ in euros per year.|Tiempo en años y fuerza de interés anual constante $\delta$. La densidad $c$ del flujo continuo es constante en euros anuales.`,t)
 s(1,force(T`Senza interessi, quindi $\delta=0$, il flusso copre l’intervallo $[m,T]$. Dato il totale versato, trovare la densità.|With no interest, hence $\delta=0$, the flow covers $[m,T]$. Given the total paid, find the rate of payment.|Sin intereses, por lo que $\delta=0$, el flujo cubre el intervalo $[m,T]$. Dado el total pagado, hallar la densidad.`),
 [A,Tn,m],'c',(a,t,m)=>a/(t-m))
 s(2,force(T`Per versamenti nell’intervallo $[0,T]$ calcolare il montante finale.|Find the accumulated amount at the end of contributions over $[0,T]$.|Para ingresos en el intervalo $[0,T]$ calcular el valor final.`),
 [den,delta,Tn],'M_T',(c,u,t)=>c*Math.expm1(u*t)/u,
 T`M_T=\int_0^T c\,e^{\delta(T-t)}\,dt`,T`\dfrac{@1}{@2}\left(e^{@2\cdot @3}-1\right)`,
 T`Ogni versamento matura interessi per la durata residua. Integrando il fattore di montante otteniamo la formula. Con forza positiva il montante supera $cT$ e scontandolo per l’intero periodo troviamo il valore attuale.|Each deposit accrues interest for its remaining term. Integrating the accumulation factor gives the formula. With positive force, the amount exceeds $cT$ and discounting it for the full term gives the present value.|Cada ingreso genera intereses durante el tiempo restante. Al integrar el factor de capitalización se obtiene la fórmula. Con fuerza positiva el valor final supera $cT$ y su descuento por todo el periodo da el valor actual.`)
 s(2,force(T`Il pagamento continuo inizia all’anno $m$ e termina all’anno $T$. Trovare il valore oggi.|Payments start in year $m$ and end in year $T$. Find the present value.|El flujo empieza en el año $m$ y termina en el año $T$. Hallar el valor actual.`),
 [delta,m,Tn,den],first,(u,m,t,c)=>c*(Math.exp(-u*m)-Math.exp(-u*t))/u)
 s(3,force(T`I versamenti cominciano oggi. Trovare la durata in anni, anche frazionaria, necessaria per raggiungere il montante $K$.|Contributions begin today. Find the term in years, allowing fractions, required to reach accumulated amount $K$.|Los ingresos empiezan hoy. Hallar la duración en años, incluso fraccionaria, necesaria para alcanzar el valor final $K$.`),
 [d('K','15000 21000 28500 12500 19600 33750 32000'),den,delta],'T',(K,c,u)=>Math.log1p(K*u/c)/u,
 T`K=\dfrac c\delta(e^{\delta T}-1)\Rightarrow e^{\delta T}=1+\dfrac{\delta K}c`,T`\dfrac{\ln\left(1+\dfrac{@3\cdot @1}{@2}\right)}{@3}`,
 T`La crescita del montante è stretta, quindi la durata è unica. Isoliamo l’esponenziale prima di applicare il logaritmo. La durata è inferiore a $\dfrac Kc$ perché gli interessi contribuiscono al traguardo.|The accumulated amount increases strictly, so the term is unique. Isolate the exponential before taking logarithms. The term is below $\dfrac Kc$ because interest contributes to the target.|El valor final aumenta estrictamente, por lo que la duración es única. Aislamos la exponencial antes de aplicar el logaritmo. La duración es inferior a $\dfrac Kc$ porque los intereses contribuyen al objetivo.`)

 parte('esponenziali','Flussi continui a crescita esponenziale|Exponentially growing continuous flows|Flujos continuos de crecimiento exponencial',['flussi-crescenti','flussi-continui'])
 const expon=t=>join(T`Tempo in anni, forza annua costante $\delta$ e densità $c(t)=c_0e^{\gamma t}$ in euro all’anno, con crescita istantanea annua $\gamma$.|Time in years, constant annual force of interest $\delta$ and payment rate $c(t)=c_0e^{\gamma t}$ in euros per year with annual instantaneous growth $\gamma$.|Tiempo en años, fuerza de interés anual constante $\delta$ y densidad $c(t)=c_0e^{\gamma t}$ en euros anuales, con crecimiento instantáneo anual $\gamma$.`,t)
 const c0=['c_0',den[1]]
 s(1,expon(T`Con $\gamma=\delta$ calcolare il valore iniziale sul periodo $[0,T]$.|With $\gamma=\delta$ find the present value over $[0,T]$.|Con $\gamma=\delta$ calcular el valor actual en $[0,T]$.`),
 [Tn,c0],first,(t,c)=>t*c)
 s(2,expon(T`Calcolare il valore attuale dei pagamenti su $[0,T]$.|Find the present value of payments over $[0,T]$.|Hallar el valor actual de los pagos en $[0,T]$.`),
 [c0,delta,gamma,Tn],first,(c,u,g,t)=>-c*Math.expm1((g-u)*t)/(u-g),
 T`V_0=c_0\int_0^T e^{-(\delta-\gamma)t}\,dt`,T`\dfrac{@1}{@2-@3}\left[1-e^{-(@2-@3)@4}\right]`,
 T`Sommando gli esponenti resta una forza netta positiva. La densità attualizzata è quindi decrescente. L’integrale è positivo e minore di $c_0T$, che sarebbe il valore a tassi uguali.|Combining the exponents leaves a positive net force. The discounted payment rate therefore decreases. The integral is positive and below $c_0T$, the equal-rate value.|La suma de exponentes deja una fuerza neta positiva. La densidad descontada es decreciente. La integral es positiva y menor que $c_0T$, el valor con tasas iguales.`)
 s(2,expon(T`Il flusso inizia oggi ed è perpetuo. Ricavare la densità iniziale dal valore attuale assegnato.|The flow begins today and lasts forever. Infer the initial payment rate from the given present value.|El flujo comienza hoy y es perpetuo. Hallar la densidad inicial a partir del valor actual dado.`),
 [V,gamma,delta],'c_0',(v,g,u)=>v*(u-g))
 s(3,expon(T`Trovare il valore oggi dei soli pagamenti da $T$ in poi, senza scadenza finale. La legge di crescita decorre da zero.|Find the present value of payments from $T$ onwards in perpetuity. Growth starts at time zero.|Hallar el valor actual solo de los pagos desde $T$ en adelante a perpetuidad. La ley de crecimiento se aplica desde el instante cero.`),
 [Tn,gamma,d('c_0','1550 1970 2300 1850 1600 2410 2520'),delta],first,(t,g,c,u)=>c*Math.exp((g-u)*t)/(u-g),
 T`V_0=\int_T^{+\infty} c_0e^{-(\delta-\gamma)t}\,dt,\quad \delta>\gamma`,T`\dfrac{@3\,e^{-(@4-@2)@1}}{@4-@2}`,
 T`All’infinito l’esponenziale si annulla per la disuguaglianza fra le forze. Al limite inferiore compare la crescita già maturata. Sommando la parte iniziale fino a $T$ si recupera $\dfrac{c_0}{\delta-\gamma}$.|The exponential vanishes at infinity by the rate inequality. The lower limit includes growth already accrued. Adding the initial part up to $T$ recovers $\dfrac{c_0}{\delta-\gamma}$.|Por la desigualdad entre tasas, la exponencial se anula en el infinito. El extremo inferior incorpora el crecimiento acumulado. Sumando la parte inicial hasta $T$ se recupera $\dfrac{c_0}{\delta-\gamma}$.`)


 parte('forza','Forza di interesse variabile|Time-dependent force of interest|Fuerza de interés variable',['intensita-variabile','flussi-continui'])
 const steps=t=>join(T`Con il tempo misurato in anni la forza annua vale $\delta_1$ da zero a $m$ e $\delta_2$ da $m$ a $T$.|With time in years, the annual force of interest is $\delta_1$ from zero to $m$ and $\delta_2$ from $m$ to $T$.|Con el tiempo en años la fuerza de interés anual vale $\delta_1$ de cero a $m$ y $\delta_2$ de $m$ a $T$.`,t)
 const u=[T`%\delta_1`,delta[1]],z=[T`%\delta_2`,gamma[1]]
 s(1,steps(T`Il capitale $A$ depositato all’anno $m$ resta investito fino a $T$. Trovarne il montante.|Deposit $A$ at $m$ and leave it invested until $T$. Find the accumulated amount.|El capital $A$ depositado en $m$ sigue invertido hasta $T$. Calcular el valor final.`),
 [A,m,Tn,z],'M_T',(a,m,t,z)=>a*Math.exp(z*(t-m)))
 s(2,steps('Calcolare il tasso annuo effettivo costante equivalente sull’intero periodo.|Find the equivalent constant effective annual rate over the full term.|Calcular el tipo efectivo anual constante equivalente en todo el periodo.'),
 [m,u,Tn,z],'%i',(m,u,t,z)=>Math.expm1((m*u+(t-m)*z)/t),
 T`(1+i)^T=e^{\delta_1m+\delta_2(T-m)}`,T`\exp\left(\dfrac{@2\cdot @1+@4(@3-@1)}{@3}\right)-1`,
 'L’esponente complessivo somma le due forze pesate per la durata. Dividiamo per il numero di anni e trasformiamo la forza media in tasso effettivo. Il risultato cade fra i tassi effettivi dei due tratti.|The combined exponent adds the forces weighted by duration. Divide by the term in years and convert the average force into an effective rate. The result lies between the effective rates of the two periods.|El exponente total suma las dos fuerzas ponderadas por duración. Dividimos por el número de años y convertimos la fuerza media en tipo efectivo. El resultado queda entre los tipos efectivos de ambos tramos.')
 s(2,T`La forza annua varia con il tempo in anni secondo $\delta(t)=a+bt$, con $b$ espresso per anno quadrato. Trovare il valore oggi di $C$ dovuto fra $T$ anni.|The annual force varies with time in years as $\delta(t)=a+bt$, with $b$ per year squared. Find the present value of $C$ due in $T$ years.|La fuerza anual varía con el tiempo en años según $\delta(t)=a+bt$, con $b$ por año cuadrado. Hallar el valor actual de $C$ pagadero en $T$ años.`,
 [C,Tn,['%a',g[1]],d('b','0.003 0.001 0.002 0.004 0.005 0.003 0.002')],first,(c,t,a,b)=>c*Math.exp(-a*t-b*t*t/2))
 s(3,steps(T`Una rendita continua di densità costante $c$ in euro all’anno è pagata sull’intero periodo. Calcolare il valore iniziale.|Payments flow throughout the full term at a constant rate $c$ in euros per year. Find present value.|Una renta continua de densidad constante $c$ en euros anuales se paga durante todo el periodo. Calcular el valor actual.`),
 [den,u,z,m,Tn],first,(c,u,z,m,t)=>c*((1-Math.exp(-u*m))/u+Math.exp(-u*m)*(1-Math.exp(-z*(t-m)))/z),
 [T`A(d,t)=\int_0^t e^{-ds}\,ds=\dfrac{1-e^{-dt}}d`,T`V_0=cA(\delta_1,m)+c\,v(0,m)A(\delta_2,T-m)`],T`@1\left[A(@2,\,@4)+e^{-@2\cdot @4}A(@3,\,@5-@4)\right]`,
 T`Il secondo integrale è valutato prima al tempo $m$ e poi scontato fino a oggi con la prima forza. A forze uguali i termini intermedi si cancellano e si ritrova una sola rendita continua.|First value the second integral at $m$ and then discount to today with the first force. If both forces coincide the intermediate terms cancel and a single continuous annuity remains.|Valoramos la segunda integral primero en $m$ y luego la descontamos hasta hoy con la primera fuerza. Con fuerzas iguales se cancelan los términos intermedios y queda una sola renta continua.`)

 parte('accumulo','Piani di costituzione di capitale|Savings plans for a target amount|Planes de constitución de capital',['costituzione-capitale','progressione-aritmetica','progressione-geometrica'])
 const Y=['C_0',C[1]],K=d('K','15500 19400 24600 21300 32800 26700 18750'),Z=['R',R[1]]
 s(1,ann(T`A un capitale iniziale $C_0$ si aggiunge una rata $R$ a fine anno per $n$ anni. Trovare il capitale subito dopo l’ultima rata.|Start with $C_0$ and add $R$ at each year end for $n$ years. Find capital immediately after the final deposit.|Al capital inicial $C_0$ se añade una cuota $R$ al final de cada año durante $n$ años. Hallar el capital justo después del último ingreso.`),
 [Y,Z,n,i],'K',(c,r,n,i)=>c*(1+i)**n+r*acc(n,i))
 s(2,ann(T`Oltre al deposito iniziale $C_0$ si eseguono $n$ versamenti uguali a inizio anno, il primo oggi. Quale versamento consente di raggiungere $K$ alla fine dell’ultimo anno?|Besides the initial deposit $C_0$ there are $n$ equal deposits at the start of each year, the first today. Which payment produces $K$ at the end of the last year?|Además del depósito inicial $C_0$ se hacen $n$ ingresos iguales a principios de cada año, el primero hoy. ¿Qué ingreso permite alcanzar $K$ al final del último año?`),
 [K,Y,i,n],'R',(k,c,i,n)=>(k-c*(1+i)**n)/((1+i)*acc(n,i)),
 T`K=C_0q^n+Rq\,s_{\overline n\mid i},\quad q=1+i`,T`\dfrac{(@1-@2(1+@3)^{@4})@3}{(1+@3)[(1+@3)^{@4}-1]}`,
 'La prima rata matura interessi per tutti gli anni e l’ultima per un anno. Ogni rata guadagna un periodo rispetto al piano posticipato, quindi a parità di obiettivo l’importo necessario è minore.|The first payment earns interest for the full term and the last for one year. Each payment earns one period more than under year-end deposits, so the required amount for a given target is smaller.|El primer ingreso genera intereses durante todo el plazo y el último durante un año. Cada ingreso gana un periodo frente a los pagos vencidos, así que para el mismo objetivo se necesita una cuota menor.')
 s(2,ann(ar(T`In assenza di capitale iniziale trovare il montante subito dopo l’ultima rata.|With no initial deposit find the accumulated amount just after the last payment.|Sin capital inicial, hallar el valor final justo después del último pago.`)),
 [n,i,d('d','80 45 60 30 55 65'),R],'K',(n,i,d,r)=>serie(n,k=>(r+(k-1)*d)*(1+i)**(n-k)))
 s(3,ann(geo(T`Alla data dell’ultima rata si vuole disporre di $K$. Senza capitale iniziale, quale deve essere la prima rata?|The goal is to have $K$ at the final payment date. With no initial capital, how large should the first payment be?|En la fecha del último pago se desea disponer de $K$. Sin capital inicial, ¿cuál debe ser el primer pago?`)),
 [K,n,i,g],'R_1',(k,n,i,g)=>k*(i-g)/((1+i)**n-(1+g)**n),
 T`K=R_1\sum_{k=1}^n(1+g)^{k-1}(1+i)^{n-k}`,T`\dfrac{@1(@3-@4)}{(1+@3)^{@2}-(1+@4)^{@2}}`,
 T`Ogni importo incorpora gli aumenti precedenti e frutta interessi per il tempo restante. Sommiamo la progressione e isoliamo la prima rata. Per $g=0$ il denominatore restituisce il fattore del piano a rate costanti dopo aver diviso per $i$.|Each deposit includes past increases and earns interest for the remaining term. Sum the geometric progression and solve for the first payment. At $g=0$ the denominator divided by $i$ gives the level-payment accumulation factor.|Cada ingreso incorpora los aumentos anteriores y genera intereses por el plazo restante. Sumamos la progresión y despejamos el primer pago. Para $g=0$ el denominador dividido por $i$ da el factor de acumulación de pagos constantes.`)
}
