export default function({parte,gruppo,es,guida}){
  const T=String.raw, d=(k,v)=>[k,v.split(' ').map(Number)];
  const fmt=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
  // Prefissi delle colonne e delle uscite. % tasso, ~ durata, ! numero intero.
  const nome=k=>k.replace(/^[%~!]/,'');
  const esito=(k,x)=>{
    const pct=k.startsWith('%'), y=pct?100*x:x;
    const dec=pct||k.startsWith('~')?4:k.startsWith('!')?0:2, scala=10**dec;
    const z=Math.sign(y)*Math.round(Math.abs(y)*scala+1e-8)/scala;
    return nome(k)+(Math.abs(y-z)<1e-9?'=':T`\simeq `)+z.toFixed(dec).replace('.','{,}')+(pct?T`\%`:'');
  };
  // Sei tracce e, quando prevista, una settima combinazione indipendente per la guida.
  function s(l,richiesta,col,out,f,legge,formula,nota){
    const pre=['Importi in euro e date in anni da oggi. ','Amounts in euros and dates in years from today. ','Importes en euros y fechas en años desde hoy. '];
    const regime=col.some(([k])=>k==='%i')?['Tasso composto annuo $i$. ','Annual compound rate $i$. ','Tipo compuesto anual $i$. ']:['','',''];
    const domanda=richiesta.split('|').map((v,i)=>pre[i]+regime[i]+v);
    gruppo(domanda);
    const nomi=col.map(([k])=>nome(k));
    for(let n=0;n<(nota?7:6);n++){
      const v=col.map(([k,a])=>k[0]==='%'?a[n]/100:a[n]);
      const dati=col.map(([k,a],j)=>nomi[j]+'='+fmt(a[n])+(k[0]==='%'?T`\%`:''));
      const righe=[];
      for(let j=0;j<dati.length;j+=3)righe.push(dati.slice(j,j+3).join(T`,\quad `));
      const r=esito(out,f(...v));
      if(n<6)es(l,righe.length===1?righe[0]:T`\begin{gathered}${righe.join(T`\\`)}\end{gathered}`,r);
      else {
        const passo=z=>nome(out)+'='+formula.replace(/@(\d)/g,(_,j)=>z[j-1]);
        guida(domanda,[...righe,...legge.split(';'),passo(nomi),passo(v.map(fmt)),r],nota);
      }
    }
  }
  const A=d('A','1400 2300 1850 3900 4200 3200 2800'), B=d('B','2150 3700 2750 4600 6700 3950 4150');
  const C=d('C','4100 7400 5900 10300 14800 9750 8600'), F=d('F','176 225 154 296 490 240 321');
  const i=d('%i','3.7 2.85 4.9 6.4 3.35 5.2 4.6'), t=d('t','3 5 4 7 6 8 9');
  const h=d('h','1 3 2 4 3 5 2'), j=d('%j','5.1 3.45 6.2 7.6 4.15 6.8 5.3');
  parte('data-focale','Incassi ed esborsi a una data focale|Receipts and outlays at a focal date|Cobros y pagos en una fecha focal',['valore-finanziario']);
  s(1,T`Un’impresa incassa $B$ e paga $F$ alla data $t$. Calcolare il valore netto oggi per l’impresa.|A firm receives $B$ and pays $F$ at date $t$. Find the net present value for the firm.|Una empresa cobra $B$ y paga $F$ en $t$. Hallar el valor neto actual para la empresa.`,
    [B,F,t,i],'V(0)',(b,f,t,i)=>(b-f)/(1+i)**t,
    T`V(t)=B-F,\quad V(0)=V(t)(1+i)^{-t}`,T`\dfrac{@1-@2}{(1+@4)^{@3}}`,
    'Sottraiamo il pagamento perché i due flussi hanno la stessa data. Il saldo positivo va scontato fino a oggi. Ricapitalizzandolo per nove anni si recuperano $3829$ euro.|Subtract the outlay since both flows share a date. Discount the positive balance to today. Accumulating it for nine years recovers $3829$ euros.|Restamos el pago porque los dos flujos coinciden en fecha. Descontamos el saldo positivo hasta hoy. Al capitalizarlo durante nueve años se recuperan $3829$ euros.');
  s(2,T`Valutare alla data $h$ un incasso $A$ oggi e una spesa $B$ alla data $t$. Mantenere il segno del saldo.|At date $h$ value a receipt $A$ today and an outlay $B$ at date $t$. Keep the sign of the balance.|Valorar en $h$ un cobro $A$ hoy y un gasto $B$ en la fecha $t$. Conservar el signo del saldo.`,
    [h,A,B,t,i],T`V(h)`,(h,a,b,t,i)=>a*(1+i)**h-b/(1+i)**(t-h));
  s(3,T`Un intermediario paga $A$ oggi e $B$ alla data $t$, poi incassa $C$ alla data $t+1$. Calcolare il saldo equivalente all’anno $1$ includendo una spesa $F$ nello stesso anno $1$.|An intermediary pays $A$ today and $B$ at date $t$, then receives $C$ at date $t+1$. Find its equivalent balance at year $1$ including an expense $F$ at that same year $1$.|Un intermediario paga $A$ hoy y $B$ en $t$, y cobra $C$ en $t+1$. Hallar el saldo equivalente en el año $1$ incluyendo un gasto $F$ en ese mismo año $1$.`,
    [A,B,C,t,F,i],'V(1)',(a,b,c,t,f,i)=>-a*(1+i)-f+(c-b*(1+i))/(1+i)**t,
    T`q=1+i,\qquad V(t+1)=-Aq^{t+1}-Fq^t-Bq+C;V(1)=V(t+1)q^{-t}`,
    T`-@1(1+@6)-@5+\dfrac{@3-@2(1+@6)}{(1+@6)^{@4}}`,
    'Valutiamo dapprima tutto alla data finale e poi torniamo indietro di nove anni. Le tre uscite hanno segno negativo. Come controllo, il costo alla data focale compare senza fattore di trasporto.|First value all flows at the final date, then go back nine years. All three outlays are negative. As a check the cost at the focal date appears without a transfer factor.|Valoramos primero en la fecha final y retrocedemos nueve años. Las tres salidas son negativas. Como control, el gasto de la fecha focal figura sin factor de traslado.');

  parte('cambio-data','Cambio di data e cambio di legge|Changing the valuation date or the law|Cambio de fecha y de ley financiera',['equivalenza','valore-finanziario']);
  s(1,T`Alla data $h$ il piano A supera il piano B di $F$. Esprimere la stessa differenza alla data $t$.|At date $h$ plan A exceeds plan B by $F$. Express the same difference at date $t$.|En la fecha $h$ el plan A supera al B en $F$. Expresar esa diferencia en $t$.`,
    [F,t,h,i],T`\Delta V(t)`,(f,t,h,i)=>f*(1+i)**(t-h));
  s(2,T`Un credito esigibile alla data $t$ equivale oggi ad $A$. Lasciando invariato il nominale, trovare il nuovo valore attuale al diverso tasso composto annuo $j$.|A claim payable at date $t$ is worth $A$ today. Holding the face value fixed, find its new present value at compound annual rate $j$.|Un crédito exigible en $t$ equivale hoy a $A$. Manteniendo el nominal, hallar el nuevo valor actual al tipo compuesto anual $j$.`,
    [A,t,i,j],'V_j',(a,t,i,j)=>a*((1+i)/(1+j))**t,
    T`M=A(1+i)^t,\qquad V_j=M(1+j)^{-t}`,T`@1\left(\dfrac{1+@3}{1+@4}\right)^{@2}`,
    'Ricostruiamo il nominale con il vecchio tasso e lo attualizziamo con quello nuovo. Il nuovo tasso è maggiore e la data futura è invariata, quindi il valore scende sotto $2800$ euro.|Recover face value at the old rate and discount at the new one. The new rate is higher and maturity is unchanged, so the value falls below $2800$ euros.|Reconstruimos el nominal al tipo anterior y lo descontamos al nuevo. El nuevo tipo es mayor sin cambiar el vencimiento, por lo que el valor baja de $2800$ euros.');
  s(3,T`Con interesse semplice annuo $j$, la somma $A$ oggi equivale a $X$ in $t$. Alla data $h$ calcolare il valore di $A$ meno quello di $X$ usando interesse semplice e sconto razionale sui rispettivi intervalli.|At annual simple rate $j$, amount $A$ today is equivalent to $X$ at $t$. At date $h$ find the value of $A$ minus that of $X$ using simple interest and rational discount on the respective intervals.|Con interés simple anual $j$, el importe $A$ hoy equivale a $X$ en $t$. En $h$ hallar el valor de $A$ menos el de $X$ aplicando interés simple y descuento racional en los respectivos intervalos.`,
    [A,j,t,h],T`\Delta V(h)`,(a,j,t,h)=>a*(1+j*h)-a*(1+j*t)/(1+j*(t-h)),
    T`X=A(1+jt);\Delta V(h)=A(1+jh)-\dfrac{X}{1+j(t-h)}`,T`\dfrac{@1\cdot @2^2\cdot @4(@3-@4)}{1+@2(@3-@4)}`,
    'Sommiamo le frazioni con un denominatore comune. Resta il termine prodotto delle due durate, positivo per una data interna. La legge semplice non è scindibile e lo scarto si annulla agli estremi.|Use a common denominator. The product of the two terms remains positive for an interior date. Simple interest does not compound consistently across intervals and the gap vanishes at either endpoint.|Reducimos a común denominador. Queda el producto de las dos duraciones, positivo en una fecha interior. La ley simple no es escindible y la diferencia se anula en los extremos.');

  parte('sostituzione','Debiti accorpati e quote proporzionali|Consolidated debts and proportional instalments|Deudas agrupadas y cuotas proporcionales',['capitale-unico']);
  s(1,T`Due debiti $A$ e $B$ scadono agli anni $1$ e $3$. Calcolare l’importo unico equivalente da pagare all’anno $2$.|Two debts $A$ and $B$ fall due at years $1$ and $3$. Find the equivalent single payment at year $2$.|Dos deudas $A$ y $B$ vencen en los años $1$ y $3$. Hallar el pago único equivalente en el año $2$.`,
    [A,B,i],'X',(a,b,i)=>a*(1+i)+b/(1+i));
  s(2,T`Un debito $C$ alla data $t$ è sostituito da $A$ oggi e da un saldo alla data $t+2$. Determinare il saldo.|Replace debt $C$ at date $t$ by $A$ today and a final payment at $t+2$. Find the final payment.|Una deuda $C$ en $t$ se sustituye por $A$ hoy y un saldo en $t+2$. Hallar el saldo.`,
    [C,A,t,i],'X',(c,a,t,i)=>(c-a*(1+i)**t)*(1+i)**2,
    T`q=1+i,\qquad C=Aq^t+Xq^{-2};Xq^{-2}=C-Aq^t`,T`\left[@1-@2(1+@4)^{@3}\right](1+@4)^2`,
    'Portiamo l’acconto alla scadenza originaria e lo sottraiamo dal debito. Solo il residuo matura altri due anni di interessi. Senza acconto il saldo sarebbe superiore di quanto vale l’acconto alla data finale.|Move the initial payment to the original due date and subtract it from the debt. Only the remainder earns another two years of interest. Without the initial payment the balance would increase by its accumulated value.|Llevamos la entrada al vencimiento original y la restamos de la deuda. Solo el resto genera otros dos años de intereses. Sin la entrada el saldo aumentaría en su valor acumulado.');
  s(3,T`I debiti $A$ oggi e $B$ all’anno $3$ sono sostituiti da $X$ all’anno $1$ e $kX$ all’anno $4$. Determinare la prima quota.|Replace debts $A$ today and $B$ at year $3$ by $X$ at year $1$ and $kX$ at year $4$. Find the first instalment.|Las deudas $A$ hoy y $B$ en el año $3$ se sustituyen por $X$ en el año $1$ y $kX$ en el año $4$. Hallar la primera cuota.`,
    [B,A,d('k','2 3 4 5 3 2 4'),i],'X',(b,a,k,i)=>(a*(1+i)**4+b*(1+i))/((1+i)**3+k),
    T`q=1+i,\quad Aq^4+Bq=Xq^3+kX;X(q^3+k)=Aq^4+Bq`,T`\dfrac{@2(1+@4)^4+@1(1+@4)}{(1+@4)^3+@3}`,
    'Alla data della seconda quota la prima ha maturato tre anni di interessi. Il coefficiente complessivo è positivo, quindi la soluzione è unica. Per controllo si possono scontare le due quote a oggi e sommarle.|At the second instalment the first has accrued three years of interest. The combined coefficient is positive, ensuring uniqueness. Discount both instalments to today and add them to check.|En la fecha de la segunda cuota la primera ha devengado tres años de intereses. El coeficiente total positivo garantiza una solución única. Se comprueba descontando ambas cuotas a hoy y sumándolas.');

  parte('data-comune','Ricavare una scadenza dal pagamento|Inferring a maturity from the payment|Deducir un vencimiento a partir del pago',['scadenza-comune']);
  const X=d('X','3620 6350 4950 8900 11300 7230 7460');
  s(1,T`Un pagamento $X$ sostituisce un debito odierno $B$. Calcolare la data equivalente in anni anche frazionari.|A payment $X$ replaces a debt $B$ due today. Find its equivalent date in years allowing fractions.|Un pago $X$ sustituye una deuda $B$ exigible hoy. Hallar la fecha equivalente en años admitiendo fracciones.`,
    [X,B,i],'~T',(x,b,i)=>Math.log(x/b)/Math.log1p(i));
  s(2,T`Il tasso annuo composto è $-p$. Un piano da $C$ di valore attuale si estingue con $X$. Trovare la scadenza comune in anni anche frazionari.|The annual compound rate is $-p$. A plan with present value $C$ is settled by paying $X$. Find the common maturity in years allowing fractions.|El tipo compuesto anual es $-p$. Un plan de valor actual $C$ se liquida con $X$. Hallar el vencimiento común en años admitiendo fracciones.`,
    [C,X,d('%p','1.8 2.4 3.2 1.6 2.3 2.9 1.9')],'~T',(c,x,p)=>Math.log(x/c)/Math.log(1-p),
    T`X=C(1-p)^T,\quad 0<1-p<1;T\ln(1-p)=\ln\left(\dfrac XC\right)`,T`\dfrac{\ln\left(\dfrac{@2}{@1}\right)}{\ln(1-@3)}`,
    'Con tasso negativo il saldo decresce. La somma concordata è positiva e inferiore al valore attuale. I due logaritmi sono negativi, quindi esiste una sola data positiva.|A negative rate makes the balance decrease. The agreed amount is positive and below present value. Both logarithms are negative, giving a unique positive date.|Con tipo negativo el saldo decrece. El importe pactado es positivo e inferior al valor actual. Ambos logaritmos son negativos y hay una única fecha positiva.');
  s(3,T`Si sostituiscono $A$ alla data $h$ e $B$ alla data $t$ con $X$. Calcolare la data del nuovo pagamento in anni anche frazionari.|Replace $A$ at date $h$ and $B$ at date $t$ with $X$. Find the new payment date in years allowing fractions.|Se sustituyen $A$ en $h$ y $B$ en $t$ por $X$. Hallar la fecha del nuevo pago en años admitiendo fracciones.`,
    [A,h,B,t,X,i],'~T',(a,h,b,t,x,i)=>Math.log(x/(a/(1+i)**h+b/(1+i)**t))/Math.log1p(i),
    T`q=1+i,\quad V=Aq^{-h}+Bq^{-t};q^T=\dfrac XV`,T`\dfrac{\ln\left(\dfrac{@5}{@1(1+@6)^{-@2}+@3(1+@6)^{-@4}}\right)}{\ln(1+@6)}`,
    'Attualizziamo entrambi i debiti prima di calcolare il fattore richiesto. Poiché il nuovo pagamento supera il valore attuale e il tasso è positivo, la data è futura. Scontando il pagamento fino a oggi si deve riottenere il valore dei debiti.|Discount both debts before computing the required factor. The new amount exceeds present value and the rate is positive, so maturity is in the future. Discounting the payment back to today must recover the debts’ value.|Descontamos ambas deudas antes de calcular el factor necesario. El nuevo pago supera el valor actual y el tipo es positivo, por tanto la fecha es futura. Descontar el pago a hoy debe reproducir el valor de las deudas.');

  parte('media','Scadenza media e pesi impliciti|Mean maturity and implied weights|Vencimiento medio y pesos implícitos',['scadenza-media']);
  s(1,T`Con sconto commerciale annuo $d$ si unificano $A$ alla data $h$ e $B$ alla data $t$ pagando la somma nominale. Calcolare la scadenza media in anni riferita a oggi.|With annual commercial discount rate $d$ consolidate $A$ at $h$ and $B$ at $t$ into their nominal sum. Find the mean maturity in years using today as focal date.|Con descuento comercial anual $d$ se unifican $A$ en $h$ y $B$ en $t$ pagando su suma nominal. Hallar el vencimiento medio en años con fecha focal hoy.`,
    [h,t,A,B,d('%d','3.1 3.75 2.9 1.8 3.35 4.9 4.3')],'~T',(h,t,a,b)=>(a*h+b*t)/(a+b),
    T`(A+B)(1-dT)=A(1-dh)+B(1-dt);(A+B)dT=d(Ah+Bt)`,T`\dfrac{@3\cdot @1+@4\cdot @2}{@3+@4}`,
    'I fattori commerciali sono positivi anche all’ultima data. Poiché il tasso è diverso da zero, possiamo semplificarlo. La media resta fra le date e si avvicina alla seconda, che ha peso maggiore.|The commercial factors are positive even at the last date. The rate is nonzero and cancels. The mean is between the dates and closer to the later one, which has greater weight.|Los factores comerciales son positivos incluso en la última fecha. Simplificamos el tipo porque es distinto de cero. La media queda entre las fechas y más cerca de la segunda, de mayor peso.');
  s(2,T`Pagamenti uguali alle date $h$ e $t$ si sostituiscono con la somma nominale. Trovare la scadenza media finanziaria in anni.|Replace equal payments at $h$ and $t$ by their nominal sum. Find the financial mean maturity in years.|Dos pagos iguales en $h$ y $t$ se sustituyen por su suma nominal. Hallar el vencimiento medio financiero en años.`,
    [h,t,i],'~T',(h,t,i)=>-Math.log(((1+i)**(-h)+(1+i)**(-t))/2)/Math.log1p(i));
  s(3,T`Un debito nominale complessivo $C$ è ripartito fra oggi e la data $t$. La scadenza media finanziaria è $h$. Ricavare l’importo dovuto oggi.|Total face value $C$ is split between today and date $t$. The financial mean maturity is $h$. Find the amount due today.|Una deuda nominal total $C$ se reparte entre hoy y la fecha $t$. El vencimiento medio financiero es $h$. Hallar el importe exigible hoy.`,
    [C,t,h,i],'X',(c,t,h,i)=>c*((1+i)**(t-h)-1)/((1+i)**t-1),
    T`q=1+i,\quad Xq^t+(C-X)=Cq^{t-h};X(q^t-1)=C(q^{t-h}-1)`,T`@1\cdot\dfrac{(1+@4)^{@2-@3}-1}{(1+@4)^{@2}-1}`,
    'Scriviamo l’equivalenza all’ultima scadenza. La somma delle due quote è nota, quindi resta una sola incognita. La data media è interna e il rapporto dei due incrementi è compreso fra zero e uno.|Set up equivalence at the last maturity. The instalments sum to a known amount, leaving one unknown. The mean date is interior and the ratio of increments lies between zero and one.|Planteamos la equivalencia al último vencimiento. Como la suma de las dos cuotas es conocida, queda una sola incógnita. La fecha media es interior y la razón de incrementos está entre cero y uno.');

  const p=d('%i_1','3.5 4.3 5.2 2.7 1.5 4.9 4.1'), r=d('%i_2','3.9 2.7 1.9 3.5 2.1 6.7 5.4');
  const w=d('%i_3','2.3 3.8 4.6 3.2 4.5 2.6 3.7');
  parte('variabili','Cambi di tasso, prelievi e saldi|Rate changes, withdrawals and balances|Cambios de tipo, retiradas y saldos',['tassi-variabili']);
  s(1,T`Un conto con saldo iniziale $C$ rende i tassi effettivi annui $i_1,i_2,i_3$ nei tre anni successivi. Trovare gli interessi totali senza movimenti intermedi.|An account with opening balance $C$ earns effective annual rates $i_1,i_2,i_3$ over three successive years. Find total interest with no intervening transactions.|Una cuenta con saldo inicial $C$ genera tipos efectivos anuales $i_1,i_2,i_3$ en tres años consecutivos. Hallar los intereses totales sin movimientos intermedios.`,
    [C,p,r,w],'I',(c,p,r,w)=>c*((1+p)*(1+r)*(1+w)-1));
  s(2,T`Il saldo iniziale $C$ rende i tassi effettivi $i_1,i_2$ nei primi due anni. Alla fine del primo anno si ritira $A$. Trovare il saldo alla fine del secondo anno.|Opening balance $C$ earns effective rates $i_1,i_2$ in the first two years. Withdraw $A$ at the end of year one. Find the balance at the end of year two.|El saldo inicial $C$ genera los tipos efectivos $i_1,i_2$ en los primeros dos años. Se retira $A$ al final del primer año. Hallar el saldo al final del segundo.`,
    [A,C,p,r],'M',(a,c,p,r)=>(c*(1+p)-a)*(1+r),
    T`M_1=C(1+i_1)-A;\quad M=M_1(1+i_2)`,T`[@2(1+@3)-@1](1+@4)`,
    'Il prelievo avviene dopo il primo accredito. Solo il saldo rimasto rende al secondo tasso. Rispetto al piano senza prelievo mancano il capitale prelevato e il suo interesse del secondo anno.|The withdrawal follows the first interest credit. Only the remainder earns the second rate. Compared with no withdrawal, the balance is lower by the withdrawal plus its second-year interest.|La retirada se hace tras el primer abono de intereses. Solo el saldo restante genera el segundo rendimiento. Frente al plan sin retirada faltan el capital retirado y su interés del segundo año.');
  s(3,T`Al capitale $A$ si aggiunge $F$ alla fine del primo anno. Con tassi effettivi annui $i_1,i_3$ per il primo e terzo anno, ricavare il tasso effettivo del secondo anno che dà $B$ al termine del terzo.|Principal $A$ is increased by $F$ at the end of year one. Given effective rates $i_1,i_3$ for years one and three, find the effective rate for year two that yields $B$ at the end of year three.|Al capital $A$ se añade $F$ al final del primer año. Con tipos efectivos anuales $i_1,i_3$ para el primer y tercer año, hallar el tipo efectivo del segundo que da $B$ al final del tercero.`,
    [A,F,B,p,w],'%i_2',(a,f,b,p,w)=>b/(a*(1+p)+f)/(1+w)-1,
    T`M_1=A(1+i_1)+F;\quad B=M_1(1+i_2)(1+i_3)`,T`\dfrac{@3}{[@1(1+@4)+@2](1+@5)}-1`,
    T`Scontiamo il saldo finale per il solo terzo anno e dividiamo per il saldo dopo il versamento. Otteniamo il fattore del secondo anno. È positivo, quindi il tasso così ricavato supera sempre $-100\%$.|Discount the closing balance for the third year alone and divide by the balance after the deposit. This gives the second-year factor. It is positive, so the resulting rate always exceeds $-100\%$.|Descontamos el saldo final solo por el tercer año y dividimos por el saldo tras el ingreso. Obtenemos el factor del segundo año. Es positivo y el tipo obtenido siempre supera el $-100\%$.`);

  const y=d('a(1)','1.033 1.046 1.025 1.041 1.038 1.052 1.024');
  const z=d('a(3)','1.118 1.139 1.145 1.123 1.091 1.146 1.125');
  parte('fattori','Trasporto con un conto unitario|Valuation using a unit account|Valoración mediante una cuenta unitaria',['leggi-due-variabili']);
  s(1,T`Dato il conto unitario $a$ di una legge scindibile, trovare il rendimento effettivo complessivo dall’anno $1$ all’anno $3$.|Given unit account $a$ for a multiplicative accumulation law, find the total effective return from year $1$ to year $3$.|Dada la cuenta unitaria $a$ de una ley escindible, hallar el rendimiento efectivo total del año $1$ al $3$.`,
    [y,z],'%i_{1,3}',(y,z)=>z/y-1,T`a(1)r(1,3)=a(3);\quad i_{1,3}=r(1,3)-1`,T`\dfrac{@2}{@1}-1`,
    'Dividiamo il saldo finale per quello all’inizio del biennio. Sottraendo uno otteniamo il rendimento di entrambi gli anni insieme. Il risultato è positivo perché il conto unitario è cresciuto.|Divide the closing balance by the balance at the start of the two years. Subtract one to get the return over both years together. The result is positive because the unit account grew.|Dividimos el saldo final por el saldo al inicio del bienio. Restamos uno para obtener el rendimiento conjunto de los dos años. Es positivo porque la cuenta unitaria ha crecido.');
  s(2,T`Una legge scindibile ha fattori di sconto $v_1,v_4$ da uno e quattro anni a oggi. Esprimere alla data $1$ un debito $C$ alla data $4$.|A multiplicative law has discount factors $v_1,v_4$ from years one and four to today. Value at date $1$ a debt $C$ due at $4$.|Una ley escindible tiene factores de descuento $v_1,v_4$ desde los años uno y cuatro a hoy. Valorar en $1$ una deuda $C$ exigible en $4$.`,
    [C,d('v_1','0.953 0.968 0.946 0.975 0.939 0.981'),d('v_4','0.849 0.817 0.792 0.856 0.812 0.843')],'X',(c,x,y)=>c*y/x);
  s(3,T`Il conto unitario $a$ segue una legge scindibile. Un conto separato riceve $A$ all’anno $1$ e $B$ all’anno $3$. Con quale ulteriore deposito oggi raggiunge $C$ subito dopo il secondo versamento?|Unit account $a$ follows a multiplicative law. A separate account receives $A$ in year $1$ and $B$ in year $3$. What additional deposit today brings the balance to $C$ just after the second payment?|La cuenta unitaria $a$ sigue una ley escindible. Otra cuenta recibe $A$ en el año $1$ y $B$ en el año $3$. ¿Qué depósito adicional hoy permite alcanzar $C$ justo después del segundo ingreso?`,
    [A,C,B,y,z],'X',(a,c,b,y,z)=>(c-b)/z-a/y,
    T`C=Xa(3)+A\dfrac{a(3)}{a(1)}+B;\dfrac C{a(3)}=X+\dfrac A{a(1)}+\dfrac B{a(3)}`,T`\dfrac{@2-@3}{@5}-\dfrac{@1}{@4}`,
    'Alla data finale il secondo versamento entra per intero. Dividiamo tutti i termini per il conto unitario finale e isoliamo il deposito odierno. Il saldo obiettivo supera quanto già garantito dai versamenti, quindi occorre aggiungere capitale.|At the final date the second payment enters in full. Divide by the final unit account value and isolate today’s deposit. The target exceeds what the scheduled payments provide, so extra capital is needed.|En la fecha final el segundo pago entra íntegro. Dividimos por el valor final de la cuenta unitaria y aislamos el depósito de hoy. El objetivo supera lo aportado por los ingresos previstos y se necesita capital adicional.');

  parte('confronto','Costi e soglie di indifferenza|Costs and indifference thresholds|Costes y umbrales de indiferencia',['confronto-operazioni','equivalenza']);
  s(1,T`Un acquirente può pagare $A$ oggi oppure $B$ tra $t$ anni. Esprimere in euro di oggi il costo differito meno quello immediato, con segno.|A buyer may pay $A$ today or $B$ in $t$ years. In today’s euros find the deferred cost minus the immediate cost, with sign.|Un comprador puede pagar $A$ hoy o $B$ dentro de $t$ años. En euros de hoy hallar el coste diferido menos el inmediato, con signo.`,
    [t,i,B,A],T`\Delta V`,(t,i,b,a)=>b/(1+i)**t-a);
  s(2,T`Il prezzo immediato è $A$. Il piano alternativo richiede $F$ subito e $B$ dopo $t$ anni. Trovare il tasso annuo composto che rende equivalenti i due piani.|The cash price is $A$. The alternative requires $F$ now and $B$ in $t$ years. Find the annual compound rate that makes the plans equivalent.|El precio al contado es $A$. La alternativa exige $F$ ahora y $B$ dentro de $t$ años. Hallar el tipo compuesto anual que iguala ambos planes.`,
    [F,A,t,B],'%i',(f,a,t,b)=>(b/(a-f))**(1/t)-1,
    T`A=F+\dfrac B{(1+i)^t};(1+i)^t=\dfrac B{A-F}`,T`\left(\dfrac{@4}{@2-@1}\right)^{\frac1{@3}}-1`,
    'Sottraiamo il pagamento immediato per isolare il valore da finanziare. Il fattore annuo deve essere positivo. Poiché il costo attuale del piano alternativo decresce con il tasso, la soglia è unica.|Subtract the upfront payment to isolate the amount financed. The annual factor must be positive. As the present cost of the alternative falls with the rate, the threshold is unique.|Restamos el pago inmediato para aislar el importe financiado. El factor anual debe ser positivo. Como el coste actual de la alternativa decrece con el tipo, el umbral es único.');
  s(3,T`Un fornitore chiede $C$ oggi oppure $A$ subito, $B$ all’anno $t$ e una commissione all’anno $h$. Calcolare la soglia teorica della commissione per cui i due piani hanno uguale valore attuale. Approssimare al centesimo più vicino.|A supplier asks for $C$ today or $A$ now, $B$ at year $t$ and a fee at year $h$. Find the theoretical fee threshold at which the two plans have equal present values. Round to the nearest cent.|Un proveedor pide $C$ hoy o $A$ ahora, $B$ en el año $t$ y una comisión en el año $h$. Hallar el umbral teórico de la comisión que iguala el valor actual de los dos planes. Redondear al céntimo más cercano.`,
    [C,B,h,A,t,i],T`F_{\max}`,(c,b,h,a,t,i)=>(c-a-b/(1+i)**t)*(1+i)**h,
    T`q=1+i,\quad A+Bq^{-t}+Fq^{-h}\le C;Fq^{-h}\le C-A-Bq^{-t}`,T`\left(@1-@4-\dfrac{@2}{(1+@6)^{@5}}\right)(1+@6)^{@3}`,
    'Il costo cresce con la commissione, quindi il limite si ottiene all’uguaglianza. Trasportiamo il margine di costo da oggi alla data della commissione. Scontando quella cifra si recupera l’intero risparmio iniziale.|Cost increases with the fee, so equality gives the limit. Accumulate today’s cost margin to the fee date. Discounting that amount recovers all the initial savings.|El coste aumenta con la comisión, por lo que la igualdad determina el límite. Capitalizamos el margen actual hasta la fecha de la comisión. Al descontar esa cifra se recupera todo el ahorro inicial.');
}
