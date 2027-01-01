export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const d=(nome,serie)=>[nome,serie.split(' ').map(Number)]
 const num=x=>String(Number(x.toPrecision(13))).replace('.','{,}')
 const join=(p,t)=>t.split('|').map((v,j)=>p.split('|')[j]+' '+v).join('|')
 const prefix='Importi in euro.|Amounts in euros.|Importes en euros.'
 const a=(n,i)=>i===0?n:-Math.expm1(-n*Math.log1p(i))/i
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

 const P=(m,s='C_0')=>[s,[3600,5200,4300,6450,4700,5150,6000].map(y=>y+100*m)]
 const i=d('%i','5 7.5 3.2 6 4.5 8 4'), n=d('n','4 3 6 5 7 8 5')
 const A=d('A','1850 2410 3100 2350 1930 2550 2600'),B=d('B','2480 2350 2750 3690 2800 3340 4200')
 const H=d('H','240 370 280 450 310 520 350'),L=d('L','8350 6200 7200 9400 6100 7750 8250')
 const X=d('X','950 1130 790 1420 960 1570 1250')
 const due=(c,a,b)=>(a+Math.sqrt(a*a+4*c*b))/(2*c)
 const ann=t=>join(T`Date in anni e tassi annui effettivi. Considerare solo i flussi indicati.|Dates in years and effective annual rates. Include only the stated cash flows.|Fechas en años y tipos efectivos anuales. Considerar solo los flujos indicados.`,t)
 const inizio=t=>ann(join(T`Un progetto costa $C_0$ oggi.|A project costs $C_0$ today.|Un proyecto cuesta $C_0$ hoy.`,t))
 const rate='%i^{*}'

 parte('netto','Flussi netti e prezzo di pareggio|Net cash flows and break-even price|Flujos netos y precio de equilibrio',['van'])
 s(1,inizio(T`Fra un anno ricavi e costi sono $A$ e $H$. La vendita rende $B$ fra due anni. Calcolare il VAN al tasso $i$.|In one year revenue and expenses are $A$ and $H$. Resale brings $B$ in two years. Find NPV at rate $i$.|Dentro de un año los ingresos y gastos son $A$ y $H$. La venta aporta $B$ dentro de dos años. Calcular el VAN al tipo $i$.`),
 [P(0),A,H,B,i],'V_0',(p,a,h,b,i)=>-p+(a-h)/(1+i)+b/(1+i)**2,
 T`F_1=A-H,\qquad F_2=B,\qquad V_0=-C_0+\sum_{k=1}^2 F_k(1+i)^{-k}`,
 T`-@1+\dfrac{@2-@3}{1+@5}+\dfrac{@4}{(1+@5)^2}`,
 T`Compensiamo solo gli importi della stessa data. Il costo iniziale entra senza sconto. Al tasso positivo assegnato il valore netto è inferiore al saldo nominale $A-H+B-C_0$.|Net only amounts at the same date. The initial cost enters without discounting. At the given positive rate net present value is below the nominal balance $A-H+B-C_0$.|Compensamos solo importes de la misma fecha. El coste inicial se incluye sin descuento. Al tipo positivo dado el valor neto es inferior al saldo nominal $A-H+B-C_0$.`)
 s(2,inizio(T`Si incassano $A$ fra sei mesi e $B$ fra trenta mesi. Calcolare il VAN al tasso $i$ con capitalizzazione composta frazionaria.|Receipts are $A$ in six months and $B$ in thirty months. Find NPV at rate $i$ using fractional compound exponents.|Se cobran $A$ en seis meses y $B$ en treinta meses. Calcular el VAN al tipo $i$ con capitalización compuesta fraccionaria.`),
 [P(1),A,B,i],'V_0',(p,a,b,i)=>a/(1+i)**0.5+b/(1+i)**2.5-p)
 s(2,ann(T`Un impianto genera $X$ a fine anno per $n$ anni e comporta una spesa $H$ alla chiusura con l’ultimo incasso. Qual è il prezzo iniziale di pareggio al tasso $i$?|A plant yields $X$ at each year end for $n$ years and requires a closing expense $H$ with the last receipt. Find the break-even purchase price at rate $i$.|Una planta genera $X$ a fin de año durante $n$ años y requiere un gasto de cierre $H$ con el último cobro. Hallar el precio inicial de equilibrio al tipo $i$.`),
 [X,n,H,i],'C_0',(x,n,h,i)=>x*a(n,i)-h/(1+i)**n)
 s(3,inizio(T`Si incassano $X$ a fine di ciascuno dei prossimi tre anni e un valore di realizzo aggiuntivo al terzo anno. Quale realizzo occorre per un VAN pari a $V$ al tasso $i$?|Receive $X$ at the end of each of the next three years plus salvage proceeds in year three. What salvage amount gives NPV $V$ at rate $i$?|Se cobran $X$ al final de cada uno de los próximos tres años más un valor residual en el tercero. ¿Qué valor residual da un VAN de $V$ al tipo $i$?`),
 [P(3),X,d('V','350 610 450 820 600 510 675'),i],'S',(p,x,v,i)=>(p+v-x*a(3,i))*(1+i)**3,
 T`q=1+i,\quad (C_0+V)q^3=X(q^2+q+1)+S`,
 T`(@1+@3)(1+@4)^3-@2[(1+@4)^2+1+@4+1]`,
 T`Trasferiamo al terzo anno sia il costo sia il valore netto richiesto e sottraiamo il montante degli incassi. L’ultimo incasso ordinario entra una sola volta. Un euro in più di realizzo aumenta il VAN di $(1+i)^{-3}$.|Carry cost and target net value to year three and subtract the accumulated receipts. Include the last regular payment once. One more euro of salvage raises NPV by $(1+i)^{-3}$.|Llevamos el coste y el valor neto deseado al tercer año y restamos los cobros acumulados. Contamos una sola vez el último cobro ordinario. Un euro más de valor residual eleva el VAN en $(1+i)^{-3}$.`)

 parte('rendimento','Rendimento interno di un incasso netto|Internal rate of return on a net receipt|Rentabilidad interna de un cobro neto',['tir','van'])
 s(1,inizio(T`Dopo $n$ anni la liquidazione rende $L$ al lordo della spesa $H$ dovuta alla stessa data. Calcolare il TIR.|In $n$ years liquidation yields $L$ before an expense $H$ due on that date. Find the IRR.|Tras $n$ años la liquidación aporta $L$ antes del gasto $H$ exigible en esa fecha. Hallar la TIR.`),
 [P(2),n,L,H],rate,(p,n,l,h)=>((l-h)/p)**(1/n)-1)
 s(2,inizio(T`L’unico incasso $M$ arriva dopo $h$ mesi. Ricavare il TIR annuo composto anche quando è negativo.|The only receipt $M$ occurs after $h$ months. Find the annual compound IRR even if negative.|El único cobro $M$ llega tras $h$ meses. Calcular la TIR anual compuesta incluso si es negativa.`),
 [P(5),d('M','4090 6010 4200 7200 5100 5800 6100'),d('h','15 22 9 26 18 14 20')],rate,(p,z,h)=>(z/p)**(12/h)-1,
 T`C_0(1+i^{*})^{\dfrac{h}{12}}=M,\qquad 1+i^{*}>0`,
 T`\left(\dfrac{@2}{@1}\right)^{\dfrac{12}{@3}}-1`,
 T`Esprimiamo il tempo in anni e applichiamo l’esponente reciproco al rapporto fra incasso e costo. Qui $M<C_0$, quindi il fattore annuo è fra zero e uno e il TIR è negativo.|Express time in years and raise the receipt-to-cost ratio to the reciprocal power. Here $M<C_0$, so the annual factor lies between zero and one and the IRR is negative.|Expresamos el tiempo en años y elevamos el cociente entre cobro y coste al exponente recíproco. Aquí $M<C_0$ y el factor anual está entre cero y uno, por lo que la TIR es negativa.`)
 s(2,inizio(T`Si vuole un TIR pari a $i$. Quale incasso lordo occorre dopo $n$ anni se alla stessa data si pagano spese $H$?|The target IRR is $i$. What gross receipt is needed in $n$ years if expenses of $H$ fall due on the same date?|Se busca una TIR igual a $i$. ¿Qué cobro bruto se requiere tras $n$ años si en esa fecha se pagan gastos $H$?`),
 [P(6),i,n,H],'M',(p,i,n,h)=>p*(1+i)**n+h)
 s(3,ann(T`Per un progetto con unico ricavo $L$ fra $n$ anni si paga oggi un prezzo $P$ più una commissione pari alla frazione $f$ di quel prezzo. Trovare $P$ per ottenere un TIR pari a $i$.|For a single receipt $L$ in $n$ years pay today a price $P$ plus a commission equal to fraction $f$ of that price. Find $P$ for an IRR of $i$.|Para un solo cobro $L$ dentro de $n$ años se paga hoy un precio $P$ más una comisión igual a la fracción $f$ de ese precio. Hallar $P$ para una TIR de $i$.`),
 [L,n,d('%f','2 1.8 1.3 2.5 3.2 0.9 1.5'),i],'P',(l,n,f,i)=>l/(1+i)**n/(1+f),
 T`C_0=P(1+f),\qquad C_0(1+i)^n=L`,T`\dfrac{@1}{(1+@3)(1+@4)^{@2}}`,
 T`Scontando l’incasso troviamo il costo totale ammissibile. Il prezzo ne è solo una parte e si ottiene dividendo per il fattore comprensivo della commissione. Senza commissione coinciderebbe con il valore attuale del ricavo.|Discount the receipt to obtain total allowable cost. Price is only part of that cost, so divide by the factor including the commission. Without a commission the price would equal present value.|Al descontar el cobro se obtiene el coste total admisible. El precio es solo una parte y se obtiene dividiendo por el factor con comisión. Sin comisión coincidiría con el valor actual del cobro.`)

 parte('unicita','Unicità e localizzazione del TIR|Uniqueness and location of the IRR|Unicidad y localización de la TIR',['unicita-tir','tir'])
 const coppia=t=>inizio(join(T`Seguono incassi $A,B$ agli anni uno e due rispettivamente.|Receipts $A,B$ follow in years one and two respectively.|Siguen cobros $A,B$ en los años uno y dos respectivamente.`,t))
 s(1,coppia(T`Indicare il segno del TIR con $-1,0,1$ secondo che sia negativo, nullo o positivo.|Give the sign of the IRR as $-1,0,1$ for negative, zero or positive.|Indicar el signo de la TIR con $-1,0,1$ según sea negativo, nulo o positivo.`),
 [d('C_0','4310 4900 5750 6040 4150 6000'),A,B],T`#\operatorname{sgn}(i^{*})`,(c,a,b)=>Math.sign(a+b-c))
 s(2,coppia(T`Determinare l’unico TIR nel dominio $i>-1$.|Find the unique IRR in $i>-1$.|Calcular la única TIR en $i>-1$.`),
 [P(4),A,B],rate,(c,a,b)=>due(c,a,b)-1,
 T`q=1+i^{*}>0,\qquad C_0q^2-Aq-B=0`,T`\dfrac{@2+\sqrt{@2^2+4\cdot @1\cdot @3}}{2\cdot @1}-1`,
 T`Moltiplichiamo l’equazione del VAN per il quadrato del fattore annuo. Il prodotto delle radici è negativo, quindi una sola è ammissibile. Qui $A+B>C_0$ e il VAN decresce, perciò il TIR è positivo.|Multiply the NPV equation by the squared annual factor. The product of the roots is negative, so only one is admissible. Here $A+B>C_0$ and NPV decreases, so the IRR is positive.|Multiplicamos la ecuación del VAN por el cuadrado del factor anual. El producto de las raíces es negativo y solo una es admisible. Aquí $A+B>C_0$ y el VAN decrece, por lo que la TIR es positiva.`)
 s(2,coppia(T`Determinare la derivata del VAN rispetto al tasso espresso come numero decimale, nel punto $i$.|Find the derivative of NPV with respect to the rate expressed as a decimal, evaluated at $i$.|Calcular la derivada del VAN respecto al tipo expresado en forma decimal, evaluada en $i$.`),
 [P(7),A,B,i],T`V_0'(i)`,(p,a,b,i)=>-a/(1+i)**2-2*b/(1+i)**3)
 s(3,inizio(T`Si incassano $A$ dopo $n$ anni e $B$ dopo $2n$ anni. Calcolare il TIR annuo.|Receipts are $A$ after $n$ years and $B$ after $2n$ years. Find the annual IRR.|Se cobran $A$ tras $n$ años y $B$ tras $2n$ años. Hallar la TIR anual.`),
 [P(8),A,B,n],rate,(c,a,b,n)=>due(c,a,b)**(1/n)-1,
 [T`x=(1+i^{*})^n,\qquad C_0x^2-Ax-B=0`,T`x=\dfrac{A+\sqrt{A^2+4C_0B}}{2C_0}>0`],
 T`\left(\dfrac{@2+\sqrt{@2^2+4\cdot @1\cdot @3}}{2\cdot @1}\right)^{\dfrac{1}{@4}}-1`,
 T`Il cambio di variabile trasforma le scadenze in uno e due blocchi di uguale durata. Scegliamo la radice positiva e convertiamo il fattore del blocco in fattore annuo. Qui $A+B=C_0$, quindi il tasso deve essere nullo.|The substitution gives dates one and two in equal time blocks. Take the positive root and convert the block factor into an annual factor. Here $A+B=C_0$, so the rate must be zero.|El cambio de variable transforma las fechas en uno y dos bloques de igual duración. Elegimos la raíz positiva y convertimos el factor del bloque en anual. Aquí $A+B=C_0$, por lo que el tipo debe ser nulo.`)


 parte('radici','Costi di chiusura e TIR multipli|Closing costs and multiple IRRs|Costes de cierre y TIR múltiples',['tir-multipli','tir'])
 const finale=t=>inizio(join(T`Si incassa $A$ al primo anno e si paga $B$ al secondo.|Receive $A$ in year one and pay $B$ in year two.|Se cobra $A$ en el primer año y se paga $B$ en el segundo.`,t))
 const discr=(c,a,b)=>a*a-4*c*b
 s(1,finale(T`Quanti TIR distinti esistono nel dominio $i>-1$?|How many distinct IRRs are there for $i>-1$?|¿Cuántas TIR distintas existen en $i>-1$?`),
 [d('C_0','400 500 600 800 900 625'),d('A','880 950 1320 1680 1800 1375'),d('B','484 500 720 900 840 756.25')],'#N',(c,a,b)=>1+Math.sign(discr(c,a,b)))
 s(2,inizio(T`L’incasso dopo un anno è $A$. Quale costo di chiusura $B$ al secondo anno produce un TIR doppio?|The receipt after one year is $A$. Which closing cost $B$ in year two produces a double IRR root?|El cobro dentro de un año es $A$. ¿Qué coste de cierre $B$ en el segundo año produce una TIR doble?`),
 [d('C_0','700 1100 900 1300 1200 1600 1500'),d('A','1540 2400 1950 2700 2340 3600 3450')],'B',(c,a)=>a*a/(4*c),
 T`q=1+i>0,\quad C_0q^2-Aq+B=0,\quad A^2-4C_0B=0`,
 T`\dfrac{@2^2}{4\cdot @1}`,
 T`Imponiamo discriminante nullo. La radice $q=\dfrac{A}{2C_0}$ è positiva, dunque ammissibile. Il VAN è il negativo di un quadrato per un fattore positivo e non cambia segno alla radice.|Set the discriminant to zero. The root $q=\dfrac{A}{2C_0}$ is positive and admissible. NPV is a negative square times a positive factor and does not change sign at the root.|Igualamos a cero el discriminante. La raíz $q=\dfrac{A}{2C_0}$ es positiva y admisible. El VAN es el opuesto de un cuadrado por un factor positivo y no cambia de signo en la raíz.`)
 s(2,finale(T`Determinare entrambi i TIR in ordine crescente.|Find both IRRs in increasing order.|Determinar ambas TIR en orden creciente.`),
 [d('C_0','500 800 900 1200 1500 2000'),d('A','1100 1760 1845 2760 3375 4400'),d('B','600 950 936 1575 1890 2380')],null,(c,a,b)=>{
   const u=Math.sqrt(discr(c,a,b))
   return risultato('%i_1',(a-u)/(2*c)-1)+T`,\quad `+risultato('%i_2',(a+u)/(2*c)-1)
 })
 s(3,finale(T`Per quale tasso $i>-1$ il VAN è massimo?|At which rate $i>-1$ is NPV maximised?|¿Para qué tipo $i>-1$ es máximo el VAN?`),
 [P(9),d('A','9200 12500 10900 15500 11600 12700 14500'),d('B','5230 6900 5710 8030 6400 6140 7820')],'%i_M',(c,a,b)=>2*b/a-1,
 [T`v=(1+i)^{-1}>0,\quad V_0=-C_0+Av-Bv^2`,T`\dfrac{dV_0}{dv}=A-2Bv,\qquad v_M=\dfrac{A}{2B}`],
 T`\dfrac{2\cdot @3}{@2}-1`,
 T`Nel fattore di sconto il VAN è una parabola strettamente concava. Il vertice è interno perché $v_M>0$. La corrispondenza fra tassi e fattori positivi è biunivoca e $(1+i_M)v_M=1$.|NPV is a strictly concave quadratic in the discount factor. The vertex is interior since $v_M>0$. Rates and positive factors correspond one to one and $(1+i_M)v_M=1$.|El VAN es una parábola estrictamente cóncava en el factor de descuento. El vértice es interior pues $v_M>0$. La correspondencia entre tipos y factores positivos es biyectiva y $(1+i_M)v_M=1$.`)

 parte('differenze','Progetti alternativi e rinnovi|Alternative projects and renewals|Proyectos alternativos y renovaciones',['confronto-progetti','van'])
 const confronto=t=>ann(join(T`Confrontare i progetti alternativi $A,B$ al tasso $i$.|Compare mutually exclusive projects $A,B$ at rate $i$.|Comparar los proyectos excluyentes $A,B$ al tipo $i$.`,t))
 const diff=T`\Delta V`
 s(1,confronto(T`Il costo iniziale è identico. Gli unici ricavi al terzo anno sono $F_A,F_B$. Trovare il VAN di $B-A$.|Initial costs are identical. The only receipts are $F_A,F_B$ in year three. Find NPV of $B-A$.|El coste inicial es idéntico. Los únicos cobros son $F_A,F_B$ en el tercer año. Hallar el VAN de $B-A$.`),
 [['F_A',A[1]],['F_B',B[1]],i],diff,(a,b,i)=>(b-a)/(1+i)**3)
 s(2,confronto(T`I costi odierni sono $C_A,C_B$. Il primo progetto rende $F_A$ al primo anno, il secondo $F_B$ al terzo. Calcolare il VAN di $B-A$.|Today’s costs are $C_A,C_B$. The first project yields $F_A$ in year one, the second $F_B$ in year three. Find NPV of $B-A$.|Los costes actuales son $C_A,C_B$. El primer proyecto rinde $F_A$ en el primer año y el segundo $F_B$ en el tercero. Calcular el VAN de $B-A$.`),
 [P(0,'C_A'),P(7,'C_B'),P(5,'F_A'),['F_B',L[1]],i],diff,(c,d,a,b,i)=>c-d+b/(1+i)**3-a/(1+i),
 T`\Delta V=V_B-V_A,\qquad v=(1+i)^{-1}`,T`@1-@2-\dfrac{@3}{1+@5}+\dfrac{@4}{(1+@5)^3}`,
 T`Cambiamo segno a tutti i flussi del primo progetto. Il suo costo diventa positivo e il suo incasso negativo. Come controllo, a tasso nullo resta $C_A-C_B-F_A+F_B$.|Reverse every sign for the first project. Its cost becomes positive and its receipt negative. As a check, at zero interest we get $C_A-C_B-F_A+F_B$.|Cambiamos el signo de cada flujo del primer proyecto. El coste pasa a ser positivo y el cobro negativo. Como comprobación, a tipo cero queda $C_A-C_B-F_A+F_B$.`)
 s(2,confronto(T`Passando al secondo progetto occorrono $X$ in più oggi e si ricevono $H$ in più a fine anno per $n$ anni. Calcolare il VAN incrementale.|Switching to the second project costs an extra $X$ today and brings an extra $H$ at each year end for $n$ years. Find incremental NPV.|Pasar al segundo proyecto cuesta $X$ más hoy y aporta $H$ más a fin de año durante $n$ años. Hallar el VAN incremental.`),
 [X,H,n,i],diff,(x,h,n,i)=>h*a(n,i)-x)
 s(3,confronto(T`Su sei anni il primo progetto si rinnova ogni due anni alle stesse condizioni e il secondo ogni tre. I VAN di un singolo ciclo alla data di avvio sono $V_A,V_B$. Trovare il VAN complessivo di $B-A$.|Over six years renew the first project every two years on the same terms and the second every three years. Single-cycle NPVs at their start dates are $V_A,V_B$. Find total NPV of $B-A$.|En seis años el primer proyecto se renueva cada dos años en las mismas condiciones y el segundo cada tres. Los VAN por ciclo al inicio son $V_A,V_B$. Hallar el VAN total de $B-A$.`),
 [d('V_A','175 300 290 240 186 425 280'),d('V_B','285 410 365 395 270 575 420'),i],diff,(a,b,i)=>b*(1+(1+i)**-3)-a*(1+(1+i)**-2+(1+i)**-4),
 T`v=(1+i)^{-1},\quad V_{A,6}=V_A(1+v^2+v^4),\quad V_{B,6}=V_B(1+v^3)`,
 T`@2[1+(1+@3)^{-3}]-@1[1+(1+@3)^{-2}+(1+@3)^{-4}]`,
 T`Scontiamo ogni ciclo dalla sua data iniziale. Il sesto anno chiude entrambi i programmi e non apre altri cicli. A tasso zero, mantenendo fissi i valori per ciclo, la differenza diventa $2V_B-3V_A$.|Discount each cycle from its start. Year six ends both programmes and starts no further cycles. At zero interest, holding cycle values fixed, the difference becomes $2V_B-3V_A$.|Descontamos cada ciclo desde su inicio. El sexto año cierra ambos programas sin iniciar otros ciclos. A tipo cero y manteniendo fijos los valores por ciclo queda $2V_B-3V_A$.`)

 parte('soglia','Tassi e condizioni di indifferenza|Crossover rates and conditions|Tipos y condiciones de indiferencia',['tasso-soglia','confronto-progetti','unicita-tir'])
 const scarto=t=>ann(join(T`Il passaggio dal progetto $A$ al progetto $B$ richiede oggi $X$ in più.|Switching from project $A$ to project $B$ costs an extra $X$ today.|El paso del proyecto $A$ al proyecto $B$ cuesta $X$ más hoy.`,t))
 const soglia='%i_c'
 s(1,scarto(T`Fra $n$ anni l’incasso aggiuntivo è $Y$. Trovare il tasso di indifferenza.|The extra receipt in $n$ years is $Y$. Find the crossover rate.|Dentro de $n$ años el cobro adicional es $Y$. Hallar el tipo de indiferencia.`),
 [X,n,['Y',A[1]]],soglia,(x,n,y)=>(y/x)**(1/n)-1)
 s(2,ann(T`A parità di costo iniziale un progetto paga $F$ dopo due anni e l’altro $G$ dopo cinque. Per quale tasso il VAN è lo stesso?|For identical upfront costs one project pays $F$ after two years and the other $G$ after five. At what rate are NPVs equal?|Con idéntico coste inicial un proyecto paga $F$ tras dos años y el otro $G$ tras cinco. ¿A qué tipo coinciden los VAN?`),
 [['F',B[1]],d('G','2960 2580 3140 4700 3450 3580 5120')],soglia,(f,g)=>(g/f)**(1/3)-1,
 T`\dfrac{F}{(1+i_c)^2}=\dfrac{G}{(1+i_c)^5},\quad F(1+i_c)^3=G`,
 T`\sqrt[3]{\dfrac{@2}{@1}}-1`,
 T`I costi iniziali si cancellano. Conta solo la distanza fra gli incassi, che è di tre anni. Poiché $G>F$ il tasso è positivo. Al di sopra della soglia prevale il ricavo anticipato.|Upfront costs cancel. Only the three-year gap between receipts matters. Since $G>F$ the rate is positive. Above the crossover rate the earlier receipt is preferable.|Los costes iniciales se cancelan. Solo importa la distancia de tres años entre cobros. Como $G>F$ el tipo es positivo. Por encima del umbral se prefiere el cobro anterior.`)
 s(2,scarto(T`Il maggior incasso è costante a fine anno per $n$ anni. Quale importo annuo rende indifferenti i progetti al tasso $i$?|The extra receipt is constant at each year end for $n$ years. Which annual amount makes the projects equivalent at rate $i$?|El ingreso adicional es constante a fin de año durante $n$ años. ¿Qué importe anual hace equivalentes los proyectos al tipo $i$?`),
 [X,i,n],'Y',(x,i,n)=>x/a(n,i))
 s(3,scarto(T`Gli incassi aggiuntivi $Y,Z$ cadono negli anni uno e due. Trovare il tasso di indifferenza.|Extra receipts $Y,Z$ fall in years one and two. Find the crossover rate.|Los cobros adicionales $Y,Z$ vencen en los años uno y dos. Hallar el tipo de indiferencia.`),
 [X,['Y',H[1]],d('Z','870 940 640 1260 870 1470 1090')],soglia,(x,y,z)=>due(x,y,z)-1,
 T`q=1+i_c,\qquad -X+\dfrac{Y}{q}+\dfrac{Z}{q^2}=0`,T`\dfrac{@2+\sqrt{@2^2+4\cdot @1\cdot @3}}{2\cdot @1}-1`,
 T`Il flusso differenziale ha un unico esborso seguito da due incassi, quindi il suo VAN decresce. La radice positiva in $q$ dà l’unica soglia. Con tassi inferiori il secondo progetto ha VAN maggiore, anche se ciò non ne garantisce la positività.|The incremental flow has one cost and two receipts, so its NPV decreases. The positive root in $q$ gives the unique crossover. At lower rates the second project has higher NPV, which need not be positive.|El flujo diferencial tiene un coste y dos cobros, por lo que su VAN decrece. La raíz positiva en $q$ da el único umbral. A tipos inferiores el segundo proyecto presenta mayor VAN, sin que necesariamente sea positivo.`)


 parte('finanziamento','Costo effettivo del flusso del debitore|Effective cost of the borrower’s cash flows|Coste efectivo de los flujos del deudor',['taeg','tir','unicita-tir'])
 const prest=t=>ann(join(T`Il debitore riceve $C$ oggi e paga subito spese $S$.|The borrower receives $C$ today and pays fees $S$ immediately.|El deudor recibe $C$ hoy y paga gastos $S$ de inmediato.`,t))
 const S=d('S','70 95 120 135 80 110 75')
 s(1,prest(T`Fra un anno paga il rimborso $R$ e una spesa di chiusura $H$. Calcolare il costo annuo effettivo dei flussi.|In one year the borrower pays $R$ plus a closing fee $H$. Find the effective annual cost of the cash flows.|Dentro de un año paga un reembolso $R$ y una comisión final $H$. Hallar el coste efectivo anual de los flujos.`),
 [P(0,'C'),S,P(2,'R'),H],rate,(c,s,r,h)=>(r+h)/(c-s)-1)
 s(2,prest(T`L’unico rimborso $R$ è dovuto dopo $h$ mesi. Trovare il tasso annuo effettivo composto del flusso.|The only repayment $R$ is due in $h$ months. Find the effective annual compound rate for the cash flow.|El único reembolso $R$ vence en $h$ meses. Hallar el tipo efectivo anual compuesto del flujo.`),
 [P(1,'C'),S,P(6,'R'),d('h','8 14 10 16 24 28 18')],rate,(c,s,r,h)=>(r/(c-s))**(12/h)-1,
 T`C-S=\dfrac{R}{(1+i_m)^h},\quad 1+i^{*}=(1+i_m)^{12}`,
 T`\left(\dfrac{@3}{@1-@2}\right)^{\dfrac{12}{@4}}-1`,
 T`Calcoliamo prima il fattore mensile sul capitale netto ricevuto. Dodici applicazioni danno il fattore annuo. Le spese riducono la disponibilità iniziale e quindi elevano il costo rispetto al caso $S=0$.|First find the monthly factor on net proceeds. Applying it twelve times gives the annual factor. Fees reduce initial proceeds and therefore increase cost compared with $S=0$.|Primero calculamos el factor mensual sobre el capital neto recibido. Doce aplicaciones dan el factor anual. Los gastos reducen el importe inicial disponible y elevan el coste frente al caso $S=0$.`)
 s(2,prest(T`Si effettuano $n$ pagamenti annuali uguali, il primo fra un anno. Quale pagamento corrisponde al costo effettivo $i$?|There are $n$ equal annual payments starting in one year. What payment corresponds to effective cost $i$?|Se hacen $n$ pagos anuales iguales, el primero dentro de un año. ¿Qué pago corresponde al coste efectivo $i$?`),
 [P(2,'C'),S,n,i],'R',(c,s,n,i)=>(c-s)/a(n,i))
 s(3,prest(T`Fra sei e dodici mesi si pagano rispettivamente $A,B$. Calcolare il costo annuo effettivo composto del flusso.|In six and twelve months payments of $A,B$ respectively fall due. Find the effective annual compound cost.|Dentro de seis y doce meses se pagan $A,B$ respectivamente. Calcular el coste efectivo anual compuesto del flujo.`),
 [d('C','4100 4530 5650 5720 4390 5490 6480'),S,A,B],rate,(c,s,a,b)=>due(c-s,a,b)**2-1,
 [T`x=(1+i^{*})^{\dfrac12}>0,\quad (C-S)x^2-Ax-B=0`,T`x=\dfrac{A+\sqrt{A^2+4(C-S)B}}{2(C-S)}`],
 T`\left[\dfrac{@3+\sqrt{@3^2+4(@1-@2)\cdot @4}}{2(@1-@2)}\right]^2-1`,
 T`Prendiamo il semestre come periodo. La radice positiva è il fattore semestrale e il suo quadrato è quello annuo. Scontando i due pagamenti di uno e due semestri si ritrova $C-S$.|Use a six-month period. The positive root is the half-year factor and its square is the annual factor. Discounting the payments by one and two such periods recovers $C-S$.|Tomamos el semestre como periodo. La raíz positiva es el factor semestral y su cuadrado es el anual. Al descontar los pagos uno y dos semestres se recupera $C-S$.`)

 parte('recupero','Recupero attualizzato a date discrete|Discounted payback at discrete dates|Recuperación descontada en fechas discretas',['recupero-attualizzato','van'])
 const pay=t=>inizio(join(T`Verificare il recupero attualizzato al tasso $i$ solo alle date di incasso.|Check discounted payback at rate $i$ only on receipt dates.|Comprobar la recuperación descontada al tipo $i$ solo en las fechas de cobro.`,t))
 s(1,pay(T`Si incassano $A$ al primo anno e $B$ al terzo. Calcolare il saldo cumulato attualizzato meno il costo alla fine del terzo anno, in euro di oggi.|Receive $A$ in year one and $B$ in year three. Find cumulative discounted receipts less cost through year three in today’s euros.|Se cobran $A$ el primer año y $B$ el tercero. Calcular los cobros acumulados descontados menos el coste al terminar el tercer año, en euros de hoy.`),
 [P(9),i,A,B],'S_2-C_0',(p,i,a,b)=>a/(1+i)+b/(1+i)**3-p)
 s(2,pay(T`Dopo un primo incasso $A$ fra un anno, quale incasso minimo al quarto anno consente il recupero? Usare importi reali, arrotondando il risultato al centesimo più vicino.|After a receipt $A$ in one year, what minimum receipt in year four achieves payback? Allow real amounts and round the result to the nearest cent.|Tras un cobro $A$ dentro de un año, ¿qué cobro mínimo en el cuarto año permite recuperar el coste? Admitir importes reales y redondear el resultado al céntimo más cercano.`),
 [P(3),i,A],'B',(p,i,a)=>(p-a/(1+i))*(1+i)**4,
 T`S_1=\dfrac{A}{1+i}<C_0,\qquad S_1+\dfrac{B}{(1+i)^4}=C_0`,
 T`\left(@1-\dfrac{@3}{1+@2}\right)(1+@2)^4`,
 T`Il primo incasso scontato non copre il costo. Capitalizziamo al quarto anno la differenza in euro iniziali. Sostituendo la soglia esatta si ha $S_2=C_0$ e l’uguaglianza basta per il recupero.|The first discounted receipt falls short of cost. Accumulate the shortfall in today’s euros to year four. Substituting the exact threshold gives $S_2=C_0$ and equality suffices for payback.|El primer cobro descontado no cubre el coste. Capitalizamos hasta el año cuatro la diferencia en euros de hoy. Al sustituir el umbral exacto queda $S_2=C_0$ y la igualdad basta para recuperar el coste.`)
 s(2,pay(T`Si incassano $X$ a ogni fine anno per $n$ anni. Indicare il primo anno di recupero, scrivendo $0$ se non avviene entro la fine.|Receive $X$ at each year end for $n$ years. Give the first payback year, writing $0$ if none occurs by the end.|Se cobran $X$ a fin de año durante $n$ años. Indicar el primer año de recuperación, escribiendo $0$ si no se alcanza al final.`),
 [P(0),i,X,n],'#t',(p,i,x,n)=>{
   for(let h=1;h<=n;h++)if(x*a(h,i)>=p-1e-8)return h
   return 0
 })
 s(3,pay(T`I ricavi sono $A,B,L$ agli anni uno, tre e sei. Trovare la prima data di recupero, usando $0$ se manca.|Receipts are $A,B,L$ in years one, three and six. Find the first payback date using $0$ if none exists.|Los cobros son $A,B,L$ en los años uno, tres y seis. Hallar la primera fecha de recuperación usando $0$ si no existe.`),
 [d('C_0','3800 7120 2500 12000 4200 6800 6750'),i,A,B,L],'#t',(p,i,a,b,l)=>{
   const y=a/(1+i),z=y+b/(1+i)**3
   return y>=p?1:z>=p?3:z+l/(1+i)**6>=p?6:0
 },
 [T`S_2=\dfrac{A}{1+i}+\dfrac{B}{(1+i)^3}\simeq 6233{,}78`,
 T`S_3=S_2+\dfrac{L}{(1+i)^6}\simeq 12753{,}88`],
 T`\min\left\{t_m:S_m\ge @1\right\}`,
 T`Gli incassi sono positivi, quindi la cumulata cresce solo alle tre scadenze. Poiché $S_2<C_0<S_3$ il recupero avviene alla terza scadenza, cioè al sesto anno. Fra due incassi il valore cumulato non cambia.|Receipts are positive, so the cumulative total increases only on the three payment dates. Since $S_2<C_0<S_3$ payback occurs on the third date, in year six. The cumulative amount does not change between receipts.|Los cobros son positivos y el acumulado solo aumenta en los tres vencimientos. Como $S_2<C_0<S_3$ la recuperación se produce en la tercera fecha, el sexto año. Entre dos cobros el acumulado no cambia.`)
}
