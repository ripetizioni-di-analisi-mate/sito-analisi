export default function({parte,gruppo,es,guida}){
  const T=String.raw, d=(k,x)=>[k,x.split(' ').map(Number)];
  const numero=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
  const risultato=(nome,x)=>{
    const tasso=nome.startsWith('%'), tempo=nome==='t';
    const y=tasso?x*100:x, scala=tasso||tempo?10000:100;
    const valore=Math.sign(y)*Math.round(Math.abs(y)*scala+1e-8)/scala;
    const rel=Math.abs(y-valore)<1e-8?'=':T`\simeq `;
    const n=tasso||tempo?numero(valore):valore.toFixed(2).replace('.','{,}');
    return nome.replace(/^%/,'')+rel+n+(tasso?T`\%`:'');
  };
  // Il tasso è scritto in percentuale nella traccia e in forma decimale nel calcolo.
  // Le prime sei righe sono per gli esercizi. La settima, quando usata, è per l'esempio.
  function s(liv,testo,cols,out,f,expr,legge,spiega){
    const pre=['Importi in euro. ','Amounts in euros. ','Importes en euros. '];
    const domanda=testo.split('|').map((v,i)=>pre[i]+v);
    gruppo(domanda);
    const nomi=cols.map(([nome])=>nome.replace(/^%/,''));
    for(let n=0;n<(spiega?7:6);n++){
      const valori=cols.map(([k,a])=>k.startsWith('%')?a[n]/100:a[n]);
      const elementi=cols.map(([k,a],j)=>nomi[j]+'='+numero(a[n])+(k.startsWith('%')?T`\%`:''));
      const righe=elementi.length<=3?[elementi.join(T`,\quad `)]:[elementi.slice(0,2).join(T`,\quad `),elementi.slice(2).join(T`,\quad `)];
      const traccia=righe.length===1?righe[0]:T`\begin{gathered}${righe.join(T`\\`)}\end{gathered}`;
      const r=risultato(out,f(...valori));
      if(n<6) es(liv,traccia,r);
      else {
        const sostituisci=v=>out.replace(/^%/,'')+'='+expr.replace(/@(\d)/g,(_,j)=>v[j-1]);
        guida(domanda,[...righe,legge,sostituisci(nomi),sostituisci(valori.map(numero)),r],spiega);
      }
    }
  }
  const C=d('C','2750 3400 6800 5400 9600 7250 4250'),M=d('M','4090 6250 8600 7310 11240 9480 5700');
  const i=d('%i','3.2 4.5 2.8 5.2 4.2 3.6 3.5'),t=d('t','3 5 7 4 8 6 9'),m=d('m','7 15 11 22 17 26 9');
  const R=d('R','370 525 660 415 285 840 460'),n=d('n','6 10 5 9 8 12 7'),k=d('k','2 4 12 6 3 2 4'),p=d('p','3 1 4 2 5 3 2');
  const a=(i,n)=>(1-(1+i)**(-n))/i;
  parte('regimi','Interesse semplice, composto e confronto|Simple and compound interest compared|Comparación del interés simple y compuesto',['capitale-montante','interesse-semplice','interesse-composto','confronto-regimi']);
  s(1,T`Il capitale iniziale $C$ frutta interesse semplice al tasso annuo $i$ per $m$ mesi. Calcolare il montante.|Initial principal $C$ earns simple interest at annual rate $i$ for $m$ months. Find the accumulated amount.|El capital inicial $C$ genera interés simple al tipo anual $i$ durante $m$ meses. Calcular el montante.`,
    [C,i,m],'M',(c,i,m)=>c*(1+i*m/12),T`@1\left(1+@2\cdot\frac{@3}{12}\right)`,T`t=\frac{m}{12},\qquad M=C+Cit`,
    'Il tasso è annuo, quindi il tempo si esprime in anni. Gli interessi maturano sempre sul capitale iniziale. Per nove mesi sono tre quarti di quelli di un anno. Sottraendo il capitale dal montante si ritrova questo interesse.|The annual rate requires time in years. Interest accrues on the original principal throughout. Nine months earn three quarters of one year’s interest. Subtract the principal from the accumulated amount to check this.|El tipo anual exige expresar el tiempo en años. Los intereses se calculan siempre sobre el capital inicial. En nueve meses se generan tres cuartos del interés anual. Al restar el capital del montante se recupera ese interés.');
  s(2,T`Calcolare gli interessi complessivi sul capitale iniziale $C$ in $t$ anni di capitalizzazione composta al tasso annuo effettivo $i$.|Find total interest on initial principal $C$ over $t$ years of compound interest at effective annual rate $i$.|Calcular los intereses totales del capital inicial $C$ durante $t$ años de capitalización compuesta al tipo efectivo anual $i$.`,
    [C,t,i],'I',(c,t,i)=>c*((1+i)**t-1),T`@1((1+@3)^{@2}-1)`);
  s(2,T`Il capitale iniziale $C$ diventa $M$ in $t$ anni in regime composto. Trovare il tasso annuo effettivo.|Initial principal $C$ grows to $M$ in $t$ years under compound interest. Find the effective annual rate.|El capital inicial $C$ se convierte en $M$ en $t$ años en régimen compuesto. Hallar el tipo efectivo anual.`,
    [C,M,t],'%i',(c,m,t)=>(m/c)**(1/t)-1,T`\left(\frac{@2}{@1}\right)^{\frac1{@3}}-1`,T`M=C(1+i)^t,\qquad(1+i)^t=\frac{M}{C}`,
    'Il rapporto fra montante e capitale è il fattore di crescita dell’intero periodo. Se ne prende la radice positiva perché il fattore annuo è positivo. Elevando di nuovo il fattore annuo alla durata si recupera il rapporto iniziale.|The final to initial amount ratio gives the growth factor for the full term. Take the positive root since the annual factor is positive. Raise it to the term to recover the original ratio.|El cociente entre montante y capital es el factor de crecimiento del período completo. Se toma la raíz positiva porque el factor anual es positivo. Al elevarlo a la duración se recupera el cociente inicial.');
  s(3,T`Sul capitale iniziale $C$ si applica lo stesso tasso annuo $i$ nei due regimi per $m$ mesi. Usare l’esponente frazionario in regime composto. Trovare la differenza con segno tra montante composto e semplice.|Initial principal $C$ earns the same annual rate $i$ for $m$ months in both regimes. Use a fractional exponent for compound interest. Find the compound amount minus the simple amount, including the sign.|El capital inicial $C$ devenga el mismo tipo anual $i$ durante $m$ meses en ambos regímenes. Usar el exponente fraccionario para el compuesto. Hallar el montante compuesto menos el simple, con signo.`,
    [m,C,i],T`\Delta M`,(m,c,i)=>c*((1+i)**(m/12)-1-i*m/12));

  parte('sconto','Attualizzazione, sconto e durata|Present value, discount and term|Actualización, descuento y plazo',['valore-attuale','sconto','tempo-e-tasso']);
  const disc=d('%d','4 3.5 5 6 4.5 3 2.5');
  s(1,T`Il pagamento $M$ è dovuto tra $t$ anni. Trovare il valore attuale in regime di interesse semplice al tasso annuo $i$.|Payment $M$ is due in $t$ years. Find its present value using simple interest at annual rate $i$.|El pago $M$ vence dentro de $t$ años. Hallar el valor actual con interés simple al tipo anual $i$.`,
    [M,i,t],'V',(m,i,t)=>m/(1+i*t));
  s(2,T`Su un credito di valore nominale $M$ esigibile fra $m$ mesi, calcolare la somma riscossa oggi con sconto commerciale semplice al tasso annuo $d$.|A claim with face value $M$ matures in $m$ months. Find the proceeds today under simple commercial discount at annual rate $d$.|Un crédito de nominal $M$ vence dentro de $m$ meses. Calcular el efectivo cobrado hoy con descuento comercial simple al tipo anual $d$.`,
    [M,m,disc],'V',(M,m,d)=>M*(1-d*m/12),T`@1\left(1-@3\cdot\frac{@2}{12}\right)`,T`D=Mdt,\qquad V=M-D`,
    'Lo sconto commerciale si calcola sul nominale. Si moltiplica il tasso per la frazione di anno che manca alla scadenza. La somma riscossa e lo sconto devono ricostruire il nominale.|Commercial discount is calculated on face value. Multiply the rate by the fraction of a year to maturity. The proceeds and discount must add to face value.|El descuento comercial se calcula sobre el nominal. Se multiplica el tipo por la fracción de año que falta para el vencimiento. El efectivo más el descuento debe dar el nominal.');
  s(2,T`Per un pagamento $M$ fra $t$ anni calcolare lo sconto in regime composto al tasso annuo effettivo $i$.|For a payment $M$ in $t$ years find the compound discount at effective annual interest rate $i$.|Para un pago $M$ dentro de $t$ años calcular el descuento compuesto al tipo de interés efectivo anual $i$.`,
    [t,i,M],'D',(t,i,M)=>M*(1-(1+i)**(-t)));
  s(3,T`In quanti anni il capitale iniziale $C$ raggiunge $M$ in regime composto al tasso annuo $i$? Ammettere durate frazionarie.|How many years does initial principal $C$ need to reach $M$ at annual compound rate $i$? Allow fractional terms.|¿En cuántos años alcanza el capital inicial $C$ el montante $M$ al tipo compuesto anual $i$? Admitir plazos fraccionarios.`,
    [C,i,M],'t',(c,i,m)=>Math.log(m/c)/Math.log1p(i),T`\frac{\ln\left(\frac{@3}{@1}\right)}{\ln(1+@2)}`,T`(1+i)^t=\frac{M}{C},\qquad t\ln(1+i)=\ln\frac{M}{C}`,
    'Il logaritmo permette di isolare il tempo perché l’incognita è all’esponente. Il tasso è positivo, quindi il montante cresce e la durata è unica. Sostituendo il tempo prima di arrotondarlo si ritrova il montante.|Take logarithms to isolate time in the exponent. The positive rate makes the amount strictly increasing, so the term is unique. Substitute the unrounded time to recover the target.|El logaritmo permite aislar el tiempo que figura en el exponente. Al ser positivo el tipo, el montante crece y el plazo es único. Al sustituir el tiempo sin redondear se recupera el montante.');

  parte('tassi','Tassi equivalenti, tassi nominali e intensità istantanea|Equivalent rates, nominal rates and force of interest|Tipos equivalentes, nominales y fuerza de interés',['tassi-equivalenti','tasso-nominale','capitalizzazione-continua']);
  const j=d('%j_k','6.4 4.8 7.2 5.4 4.5 6.2 5.2'),delta=d(T`%\delta`,'2.1 3.8 2.6 4.1 3 2.3 4.6');
  s(1,T`Dato il tasso annuo nominale $j_k$ convertibile $k$ volte l’anno, calcolare il tasso effettivo di ciascun periodo.|Given a nominal annual rate $j_k$ compounded $k$ times a year, find the effective rate for each period.|Dado el tipo nominal anual $j_k$ convertible $k$ veces al año, calcular el tipo efectivo de cada período.`,
    [j,k],'%i_k',(j,k)=>j/k);
  s(2,T`Calcolare il tasso annuo effettivo equivalente al tasso nominale $j_k$ convertibile $k$ volte l’anno.|Find the effective annual rate equivalent to nominal rate $j_k$ compounded $k$ times a year.|Calcular el tipo efectivo anual equivalente al nominal $j_k$ convertible $k$ veces al año.`,
    [k,j],'%i',(k,j)=>(1+j/k)**k-1,T`\left(1+\frac{@2}{@1}\right)^{@1}-1`,T`i_k=\frac{j_k}{k},\quad 1+i=(1+i_k)^k`,
    'Ogni periodo ha lo stesso tasso. Si moltiplicano i fattori periodali e si toglie l’unità per misurare il solo interesse. Con più conversioni e tasso positivo il tasso effettivo annuo supera quello nominale.|Each period has the same rate. Multiply the periodic factors and subtract one to isolate interest. With several periods and a positive rate the effective annual rate exceeds the nominal rate.|Cada período tiene el mismo tipo. Se multiplican los factores periódicos y se resta la unidad para aislar el interés. Con varias conversiones y tipo positivo, el efectivo anual supera al nominal.');
  s(2,T`Investire il capitale iniziale $C$ per $t$ anni a intensità istantanea annua costante $\delta$. Calcolare il montante.|Invest initial principal $C$ for $t$ years at constant annual force of interest $\delta$. Find the accumulated amount.|Se invierte el capital inicial $C$ durante $t$ años a una fuerza de interés anual constante $\delta$. Calcular el montante.`,
    [delta,C,t],'M',(d,c,t)=>c*Math.exp(d*t));
  s(3,T`Trovare il tasso annuo nominale convertibile $k$ volte l’anno equivalente all’intensità istantanea annua costante $\delta$.|Find the nominal annual rate compounded $k$ times a year equivalent to constant annual force of interest $\delta$.|Hallar el tipo nominal anual convertible $k$ veces al año equivalente a la fuerza de interés anual constante $\delta$.`,
    [delta,k],'%j_k',(d,k)=>k*Math.expm1(d/k),T`@2\left(e^{\frac{@1}{@2}}-1\right)`,T`\left(1+\frac{j_k}{k}\right)^k=e^\delta,\quad 1+\frac{j_k}{k}=e^{\frac{\delta}{k}}`,
    'L’equivalenza si impone su un anno. La radice positiva del fattore annuo dà il fattore di un periodo. Dal tasso periodale si torna al nominale moltiplicando per il numero dei periodi. I due regimi devono produrre lo stesso montante annuo.|Match accumulation over one year. The positive root of the annual factor gives the factor for one period. Multiply the periodic rate by the number of periods to obtain the nominal rate. Both regimes must yield the same amount after one year.|La equivalencia se impone sobre un año. La raíz positiva del factor anual da el factor de un período. Se multiplica el tipo periódico por el número de períodos para obtener el nominal. Ambos regímenes deben producir el mismo montante anual.');

  parte('equivalenza','Sostituzione di pagamenti e scadenza media|Replacing payments and finding mean maturity|Sustitución de pagos y vencimiento medio',['equivalenza-finanziaria','equivalenza-data','scadenza-media','scadenza-media-aritmetica']);
  const A=d('A','1400 2250 1700 3800 4900 2600 2800'), B=d('B','3100 1800 3450 1300 2700 4100 4200');
  const pag=T`Due debiti $A$ e $B$ scadono rispettivamente fra uno e quattro anni.|Two debts $A$ and $B$ are due in one and four years, respectively.|Dos deudas $A$ y $B$ vencen dentro de uno y cuatro años, respectivamente.`;
  const aggiungi=(base,richiesta)=>richiesta.split('|').map((x,i)=>base.split('|')[i]+' '+x).join('|');
  const due=x=>aggiungi(pag,x);
  s(1,due(T`Trovare il pagamento unico equivalente all’anno quattro in regime composto al tasso annuo $i$.|Find the equivalent single payment at year four at annual compound rate $i$.|Hallar el pago único equivalente en el año cuatro al tipo compuesto anual $i$.`),
    [A,B,i],'X',(a,b,i)=>a*(1+i)**3+b,T`@1(1+@3)^3+@2`,T`t_1=1,\quad t_2=4,\quad t_2-t_1=3`,
    'La data di confronto è la seconda scadenza. Solo il primo debito produce interessi nei tre anni che separano le scadenze. Il pagamento risultante deve superare la somma dei nominali.|Compare both debts at the second maturity. Only the earlier debt accrues interest over the three intervening years. The replacement payment must exceed the sum of face amounts.|La fecha de comparación es el segundo vencimiento. Solo la primera deuda genera intereses durante los tres años intermedios. El pago resultante debe superar la suma de los nominales.');
  s(2,due(T`Calcolare il pagamento unico equivalente tra due anni in regime composto al tasso annuo $i$.|Find the equivalent single payment in two years at annual compound rate $i$.|Calcular el pago único equivalente dentro de dos años al tipo compuesto anual $i$.`),
    [i,B,A],'X',(i,b,a)=>a*(1+i)+b/(1+i)**2);
  s(2,due(T`Con sconto commerciale semplice annuo del $4\%$, trovare la scadenza media in anni di un pagamento di importo $A+B$.|Using annual simple commercial discount of $4\%$, find the mean maturity in years of a payment of $A+B$.|Con descuento comercial simple anual del $4\%$, hallar el vencimiento medio en años de un pago de importe $A+B$.`),
    [A,B],'t',(a,b)=>(a+4*b)/(a+b));
  s(3,due(T`In regime composto al tasso annuo $i$ trovare tra quanti anni si può pagare l’importo unico $A+B$ mantenendo l’equivalenza.|At annual compound rate $i$ find how many years from now a single payment of $A+B$ is equivalent to both debts.|En régimen compuesto al tipo anual $i$ hallar dentro de cuántos años se puede pagar la suma $A+B$ manteniendo la equivalencia.`),
    [A,i,B],'t',(a,i,b)=>Math.log((a+b)/(a/(1+i)+b/(1+i)**4))/Math.log1p(i),T`\frac{\ln\left(\frac{@1+@3}{\frac{@1}{1+@2}+\frac{@3}{(1+@2)^4}}\right)}{\ln(1+@2)}`,
    T`\frac{A+B}{(1+i)^t}=\frac A{1+i}+\frac B{(1+i)^4}`,
    'Si uguagliano i valori attuali. Dividendo il nominale complessivo per il valore attuale si ottiene il fattore per la durata cercata. Il logaritmo dà una scadenza compresa fra il primo e il quarto anno.|Equate present values. Divide total face value by present value to obtain the growth factor for the unknown term. Taking logarithms gives a maturity between years one and four.|Se igualan los valores actuales. El cociente entre nominal total y valor actual da el factor del plazo buscado. Con logaritmos se obtiene un vencimiento entre los años uno y cuatro.');

  parte('rendite','Rendite immediate, anticipate, differite e perpetue|Ordinary, due, deferred and perpetual annuities|Rentas vencidas, anticipadas, diferidas y perpetuas',['rendita','rendita-posticipata','rendita-anticipata','rendita-differita','rendita-perpetua']);
  const ren=x=>aggiungi(T`Rate annue costanti $R$ e tasso effettivo annuo $i$ in regime composto.|Payments $R$ are level and annual, at effective annual compound rate $i$.|Pagos anuales constantes $R$ y tipo efectivo anual compuesto $i$.`,x);
  s(1,ren('Calcolare il valore attuale di una perpetuità con prima rata tra un anno.|Find the present value of a perpetuity starting one year from today.|Calcular el valor actual de una perpetuidad con primer pago dentro de un año.'),
    [R,i],'V',(r,i)=>r/i,T`\frac{@1}{@2}`,T`V=\frac{R+V}{1+i},\qquad iV=R`,
    'Trascorso un anno, subito dopo la prima rata resta la stessa perpetuità. Attualizzando rata e valore residuo si ricava il capitale cercato. I suoi interessi annui coprono esattamente il pagamento.|One year later, just after the first payment, the same perpetuity remains. Discount the payment and remaining value to obtain the capital. Annual interest on it covers exactly one payment.|Un año después, justo tras el primer pago, queda la misma perpetuidad. Se actualizan el pago y el valor restante para obtener el capital. Sus intereses anuales cubren exactamente un pago.');
  s(2,ren(T`Determinare il montante alla data dell’ultima di $n$ rate posticipate, la prima fra un anno.|Find the accumulated amount on the date of the last of $n$ end-of-year payments, the first in one year.|Hallar el montante en la fecha del último de $n$ pagos vencidos, con el primero dentro de un año.`),
    [R,n,i],'M',(r,n,i)=>r*((1+i)**n-1)/i);
  s(2,ren(T`Trovare il valore attuale di $n$ rate anticipate, la prima oggi.|Find the present value of $n$ payments in advance, the first today.|Hallar el valor actual de $n$ pagos anticipados, el primero hoy.`),
    [n,R,i],'V',(n,r,i)=>r*(1+i)*a(i,n));
  s(3,ren(T`Il primo di $n$ pagamenti è all’anno $p+1$. Calcolare il valore oggi.|The first of $n$ payments falls in year $p+1$. Find the value today.|El primero de $n$ pagos vence en el año $p+1$. Calcular el valor hoy.`),
    [R,p,n,i],'V',(r,p,n,i)=>r*a(i,n)/(1+i)**p,T`\frac{@1}{(1+@4)^{@2}}\cdot\frac{1-(1+@4)^{-@3}}{@4}`,
    T`V_p=R\frac{1-(1+i)^{-n}}{i},\qquad V=V_p(1+i)^{-p}`,
    'La formula della rendita posticipata fornisce il valore un anno prima del primo pagamento. Dalla data così ottenuta si sconta fino a oggi. Eliminando il differimento si ritrova il valore della rendita immediata.|The ordinary annuity formula values payments one year before the first payment. Discount from that date to today. Removing the deferral recovers the immediate annuity value.|La fórmula de renta vencida da el valor un año antes del primer pago. Se descuenta desde esa fecha hasta hoy. Al eliminar el diferimiento se recupera el valor de la renta inmediata.');

  parte('francese','Rata costante e debito residuo|Level payments and outstanding balance|Cuota constante y capital pendiente',['ammortamento','ammortamento-francese','debito-residuo','rendita-posticipata']);
  const S=d('S','16300 24000 18900 27000 35200 14400 21700'),h=d('h','2 5 3 6 4 7 3');
  const fra=x=>aggiungi(T`Prestito iniziale $S$ con ammortamento francese in $n$ rate annue posticipate, tasso annuo effettivo $i$. Arrotondare solo il risultato finale.|An initial loan $S$ is repaid in $n$ level year-end payments at effective annual rate $i$. Round only the final result.|Préstamo inicial $S$ con amortización francesa en $n$ cuotas anuales vencidas al tipo efectivo anual $i$. Redondear solo el resultado final.`,x);
  s(1,fra('Determinare la rata.|Find the annual payment.|Determinar la cuota.'),
    [S,n,i],'R',(s,n,i)=>s/a(i,n),T`\frac{@1\cdot @3}{1-(1+@3)^{-@2}}`,
    T`S=R\sum_{k=1}^{n}(1+i)^{-k}=R\frac{1-(1+i)^{-n}}{i}`,
    'La somma dei pagamenti attualizzati deve uguagliare il prestito. Dividendo per il valore attuale di una rendita unitaria si ottiene la rata. Con tasso positivo la rata supera il capitale diviso per il numero dei pagamenti.|Discounted payments must add to the loan. Divide by the present value of a unit annuity to obtain the payment. At a positive rate the payment exceeds principal divided by the number of payments.|La suma de los pagos actualizados debe ser igual al préstamo. Al dividir por el valor actual de una renta unitaria se obtiene la cuota. Con tipo positivo la cuota supera el capital dividido por el número de pagos.');
  s(2,fra('Calcolare la quota capitale della prima rata.|Find the principal portion of the first payment.|Calcular la parte de capital de la primera cuota.'),
    [S,i,n],'Q_1',(s,i,n)=>s/a(i,n)-s*i);
  s(2,fra(T`Determinare il debito residuo subito dopo il pagamento numero $h$.|Calculate the outstanding balance immediately after payment $h$.|Determinar el capital pendiente justo después del pago número $h$.`),
    [S,h,n,i],'S_h',(s,h,n,i)=>s*a(i,n-h)/a(i,n),T`@1\cdot\frac{1-(1+@4)^{-(@3-@2)}}{1-(1+@4)^{-@3}}`,
    T`S=R\,a_{\overline{n}|i},\qquad S_h=R\,a_{\overline{n-h}|i}`,
    'Dopo il pagamento indicato si contano solo le rate future. Le due rendite hanno la stessa rata, che si elimina dividendo le uguaglianze. Al termine del piano l’esponente al numeratore è zero e il debito si annulla.|Immediately after the specified payment only the remaining instalments count. Both annuities have the same payment, eliminated by division. At maturity the numerator exponent is zero and the balance vanishes.|Tras el pago indicado solo se cuentan las cuotas futuras. Ambas rentas tienen la misma cuota, que se elimina al dividir. Al terminar el plan el exponente del numerador es cero y la deuda se anula.');
  s(3,fra(T`Determinare la quota interessi della rata numero $h$.|Find the interest portion of payment $h$.|Determinar la parte de intereses de la cuota número $h$.`),
    [h,n,S,i],'I_h',(h,n,s,i)=>i*s*a(i,n-h+1)/a(i,n));

  parte('italiano','Quote capitale costanti e confronto fra piani|Equal principal payments and comparison of schedules|Amortización de capital constante y comparación de planes',['ammortamento-italiano','ammortamento-francese','debito-residuo']);
  const ita=x=>aggiungi(T`Un prestito $S$ si estingue con $n$ rate annue posticipate e quote capitale costanti.|Loan $S$ is repaid in $n$ year-end instalments with equal principal portions.|Un préstamo $S$ se amortiza en $n$ cuotas anuales vencidas con partes de capital constantes.`,x);
  s(1,ita(T`Trovare il residuo subito dopo la rata numero $h$.|Find the balance immediately after payment $h$.|Hallar el saldo justo después de la cuota número $h$.`),
    [n,S,h],'S_h',(n,s,h)=>s*(n-h)/n);
  s(2,ita(T`Dato il tasso annuo $i$, trovare la rata numero $h$ comprensiva di interessi.|Given annual rate $i$, find payment $h$ including interest.|Dado el tipo anual $i$, hallar la cuota número $h$ incluidos los intereses.`),
    [S,n,i,h],'R_h',(s,n,i,h)=>s/n*(1+i*(n-h+1)),T`\frac{@1}{@2}\left(1+@3(@2-@4+1)\right)`,
    T`Q=\frac S n,\quad S_{h-1}=(n-h+1)Q,\quad R_h=Q+iS_{h-1}`,
    'All’inizio del periodo resta da saldare anche la quota capitale della rata corrente. Si applica il tasso a questo residuo e si aggiunge la quota capitale. Per l’ultima rata resta una sola quota su cui calcolare gli interessi.|At the start of the period the current principal portion is still outstanding. Apply the rate to that balance and add the principal portion. Only one portion earns interest in the final year.|Al comienzo del período aún queda por amortizar la parte de capital de la cuota actual. Se aplica el tipo a ese saldo y se añade la parte de capital. En el último año solo queda una parte que genera intereses.');
  s(2,ita(T`Al tasso annuo $i$ trovare gli interessi totali pagati fino all’estinzione.|At annual rate $i$ find total interest paid over the life of the loan.|Al tipo anual $i$ hallar los intereses totales pagados hasta la extinción.`),
    [n,i,S],'I',(n,i,s)=>s*i*(n+1)/2,T`@3\cdot @2\cdot\frac{@1+1}{2}`,
    T`I=i\frac S n(n+(n-1)+\dots+1),\qquad \sum_{j=1}^n j=\frac{n(n+1)}2`,
    'I debiti di inizio periodo formano una progressione aritmetica decrescente. Moltiplicando la loro somma per il tasso si ottiene l’interesse totale. Si può verificare il conto moltiplicando la media fra prima e ultima quota interessi per la durata.|Opening balances form a decreasing arithmetic progression. Multiply their sum by the rate to find total interest. Check by averaging the first and last interest charges and multiplying by the term.|Los saldos iniciales forman una progresión aritmética decreciente. Multiplicar su suma por el tipo da el interés total. Se comprueba multiplicando la media de la primera y la última cuota de intereses por la duración.');
  s(3,T`Due piani con lo stesso prestito $S$, tasso annuo $i$ e $n$ rate annue posticipate. Calcolare gli interessi totali del francese meno quelli dell’italiano, senza arrotondamenti intermedi.|Two schedules have the same loan $S$, annual rate $i$ and $n$ year-end payments. Find total interest with level payments minus total interest with equal principal portions. Avoid intermediate rounding.|Dos planes tienen el mismo préstamo $S$, tipo anual $i$ y $n$ cuotas anuales vencidas. Hallar los intereses totales del francés menos los del italiano sin redondeo intermedio.`,
    [i,S,n],T`\Delta I`,(i,s,n)=>n*s/a(i,n)-s-s*i*(n+1)/2);

  parte('investimenti','Valore attuale netto e rendimento interno|Net present value and internal rate of return|Valor actual neto y tasa interna de rentabilidad',['van','tir','esistenza-tir']);
  const X=d('X','1800 1450 2590 4750 5200 4900 3600'),Y=d('Y','1700 2320 5100 5800 4700 4200 3800');
  const progetto=x=>aggiungi(T`Un progetto richiede l’esborso iniziale $C$ e paga $X$ alla fine del primo anno e $Y$ alla fine del secondo. Non ci sono altri flussi.|A project requires an initial outlay $C$ and pays $X$ at the end of year one and $Y$ at the end of year two. There are no other cash flows.|Un proyecto exige un desembolso inicial $C$ y paga $X$ al final del primer año e $Y$ al final del segundo. No hay más flujos.`,x);
  s(1,progetto(T`Calcolare il valore attuale netto $V_0$ al tasso annuo $i$.|Find net present value $V_0$ at annual rate $i$.|Calcular el valor actual neto $V_0$ al tipo anual $i$.`),
    [C,X,Y,i],'V_0',(c,x,y,i)=>x/(1+i)+y/(1+i)**2-c,T`-@1+\frac{@2}{1+@4}+\frac{@3}{(1+@4)^2}`,
    T`V_0=\sum_{k=0}^2 F_k(1+i)^{-k},\quad (F_0,F_1,F_2)=(-C,X,Y)`,
    'Il costo iniziale entra con segno negativo alla data di valutazione. Si scontano gli incassi per uno e due anni. Con tasso positivo il valore attuale netto è minore della somma algebrica dei flussi non scontati.|The initial cost is negative at the valuation date. Discount receipts for one and two years respectively. At a positive rate net present value is below the undiscounted sum of signed flows.|El coste inicial entra con signo negativo en la fecha de valoración. Se descuentan los cobros durante uno y dos años. Con tipo positivo el valor actual neto es menor que la suma algebraica de los flujos sin descontar.');
  s(2,T`Un investimento iniziale $C$ genera un unico incasso $M$ tra due anni. Trovare il tasso interno di rendimento annuo.|An initial investment $C$ generates a single receipt $M$ in two years. Find the annual internal rate of return.|Una inversión inicial $C$ genera un único cobro $M$ en dos años. Hallar la tasa interna de rentabilidad anual.`,
    [C,M],'%r',(c,m)=>Math.sqrt(m/c)-1);
  s(2,T`A fronte dell’esborso $C$ oggi si ricevono $X$ tra un anno e un saldo fra due anni. Trovare il saldo minimo, in multipli di un centesimo, per un valore attuale netto non negativo al tasso annuo $i$.|An outlay $C$ today yields $X$ in one year and a final receipt in two years. Find the smallest final receipt in whole cents for a nonnegative net present value at annual rate $i$.|Un desembolso $C$ hoy produce $X$ dentro de un año y un cobro final en dos años. Hallar el cobro mínimo en céntimos enteros para un valor actual neto no negativo al tipo anual $i$.`,
    [X,C,i],'Y',(x,c,i)=>Math.ceil((c*(1+i)-x)*(1+i)*100-1e-8)/100);
  s(3,progetto('Calcolare il tasso interno di rendimento annuo positivo.|Calculate the positive annual internal rate of return.|Calcular la tasa interna de rentabilidad anual positiva.'),
    [X,Y,C],'%r',(x,y,c)=>(x+Math.sqrt(x*x+4*c*y))/(2*c)-1,T`\frac{@1+\sqrt{@1^2+4\cdot @3\cdot @2}}{2\cdot @3}-1`,
    T`0=-C+\frac X{1+r}+\frac{Y}{(1+r)^2},\quad C(1+r)^2-X(1+r)-Y=0`,
    'Si pone uguale a zero il valore attuale netto. La quadratica nel fattore annuo ha radici di segno opposto. Si sceglie quella positiva e si sottrae uno. Poiché gli incassi superano il costo a tasso nullo e il valore attuale decresce, il tasso trovato è positivo e unico.|Set net present value to zero. The roots of the quadratic in the annual factor have opposite signs. Choose the positive root and subtract one. Receipts exceed cost at zero interest and present value falls as the rate increases, so the rate is positive and unique.|Se iguala a cero el valor actual neto. Las raíces de la cuadrática en el factor anual tienen signos opuestos. Se toma la positiva y se resta uno. Los cobros superan el coste a tipo cero y el valor actual decrece, por lo que la tasa es positiva y única.');

  gruppo(T`Un investimento iniziale $C$ in euro paga due rate uguali $R$ in euro alla fine del primo e del secondo anno. Partendo da $[0\%,20\%]$, fare due passi di bisezione sul valore attuale netto e indicare l’intervallo che contiene il rendimento interno annuo.|An initial investment $C$ in euros pays two equal amounts $R$ in euros at the ends of years one and two. Starting from $[0\%,20\%]$, apply two bisection steps to net present value and give the interval containing the annual internal rate of return.|Una inversión inicial $C$ en euros paga dos cuotas iguales $R$ en euros al final del primer y segundo año. A partir de $[0\%,20\%]$, realizar dos pasos de bisección sobre el valor actual neto e indicar el intervalo que contiene la tasa interna anual de rentabilidad.`);
  for(const [c,r] of [[2000,1039],[2400,1311],[2900,1691],[3200,2049],[2500,1394],[3500,2090]]){
    const van=i=>-c+r/(1+i/100)+r/(1+i/100)**2;
    let a=0,b=20;
    for(let j=0;j<2;j++){
      const t=(a+b)/2;
      if(van(t)>0) a=t; else b=t;
    }
    if(van(a)<=0||van(b)>=0) throw Error('Intervallo del rendimento');
    es(3,T`C=${c},\qquad R=${r}`,T`[${a}\%,\,${b}\%]`);
  }
}
