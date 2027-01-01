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
    const pre=['Importi in euro. ','Amounts in euros. ','Importes en euros. '];
    const regime=col.some(([k])=>k==='%i')?['Tasso effettivo composto $i$ per periodo. ','Effective compound rate $i$ per period. ','Tipo efectivo compuesto $i$ por período. ']:['','',''];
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
        guida(domanda,[...righe,...legge.split(';'),...(formula.includes('@1')&&out!=='S'?[passo(nomi)]:[]),passo(v.map(fmt)),r],nota);
      }
    }
  }
  const a=(i,n)=>i===0?n:(1-(1+i)**(-n))/i, b=(i,n)=>i===0?n:((1+i)**n-1)/i;
  const R=d('R','490 755 1120 285 940 640 810'), n=d('n','9 12 7 11 15 18 10');
  const i=d('%i','2.1 3.25 1.7 2.85 3.4 4.1 2.6'), m=d('m','2 3 1 4 5 7 3');
  const k=d('k','3 5 2 7 9 10 4'), C=d('C','3750 6600 6350 2500 10200 8300 6850');
  const P=d('P','355 520 750 198 624 480 525');
  parte('posticipate','Valore del piano e rate residue|Value of the plan and payments outstanding|Valor del plan y cuotas pendientes',['rendita-posticipata']);
  s(1,T`Calcolare il valore oggi di $n$ incassi di $R$ a fine periodo, con il primo al tempo $1$.|Find today’s value of $n$ receipts of $R$ at period ends, the first at time $1$.|Hallar el valor hoy de $n$ cobros de $R$ a fin de período, el primero en el instante $1$.`,
    [R,n,i],'V(0)',(r,n,i)=>r*a(i,n),
    T`v=(1+i)^{-1},\quad V(0)=R(v+\cdots+v^n);(1-v)V(0)=Rv(1-v^n)`,T`@1\cdot\dfrac{1-(1+@3)^{-@2}}{@3}`,
    'Scontiamo ogni rata per il numero di periodi che la separa da oggi. Sottraendo la somma moltiplicata per il fattore di sconto si cancellano i termini interni. Il tasso è positivo, quindi il valore è inferiore a $8100$ euro.|Discount each payment for its distance from today. Subtracting the sum multiplied by the discount factor cancels the middle terms. The rate is positive, so present value is below $8100$ euros.|Descontamos cada cuota por los períodos que faltan hasta su cobro. Al restar la suma multiplicada por el factor de descuento se cancelan los términos interiores. Con tipo positivo el valor es inferior a $8100$ euros.');
  s(2,T`Una rendita paga $R$ ai tempi da $1$ a $n$. Subito dopo la rata $k$, valutare a quella data le sole rate future.|An annuity pays $R$ at dates $1$ through $n$. Immediately after payment $k$ find the value at that date of the remaining payments only.|Una renta paga $R$ en las fechas de $1$ a $n$. Justo después de la cuota $k$ valorar en esa fecha solo las cuotas futuras.`,
    [k,R,n,i],'V_k',(k,r,n,i)=>r*a(i,n-k));
  s(3,T`Si ricevono $n$ pagamenti di $R$ a fine periodo dal tempo $1$. I primi $k$ sono reinvestiti allo stesso tasso. Al tempo $k$ calcolare il saldo accumulato meno il valore dei pagamenti futuri, con segno.|There are $n$ receipts of $R$ at period ends starting at time $1$. The first $k$ are reinvested at the same rate. At time $k$ find the accumulated balance minus the value of future payments, with sign.|Se reciben $n$ pagos de $R$ a fin de período desde $1$. Los primeros $k$ se reinvierten al mismo tipo. En $k$ hallar el saldo acumulado menos el valor de los pagos futuros, con signo.`,
    [R,k,i,n],T`\Delta V`,(r,k,i,n)=>r*(b(i,k)-a(i,n-k)),
    T`q=1+i,\quad M_k=R\dfrac{q^k-1}i,\quad V_k=R\dfrac{1-q^{-(n-k)}}i;\Delta V=M_k-V_k`,T`\dfrac{@1}{@3}\left[(1+@3)^{@2}+(1+@3)^{@2-@4}-2\right]`,
    'La rata appena incassata entra nel montante senza interessi. Le sei successive vanno scontate. Il saldo dei primi quattro incassi è ancora inferiore al valore dei sei futuri, perciò lo scarto è negativo.|The latest payment enters the balance without interest. Discount the next six payments. The balance of the first four receipts is still below the value of the next six, so the gap is negative.|El último cobro entra en el saldo sin intereses. Descontamos los seis siguientes. El saldo de los primeros cuatro cobros todavía es inferior al valor de los seis futuros y la diferencia es negativa.');

  parte('anticipate','Prima rata immediata e costo dell’anticipo|Immediate first payment and cost of advancing payments|Primera cuota inmediata y coste del anticipo',['rendita-anticipata','rendita-posticipata']);
  s(1,T`Sono dovuti $n$ canoni di $R$ a inizio periodo a partire da oggi. Trovare il valore del contratto oggi prima del primo pagamento.|There are $n$ rental payments of $R$ at period starts beginning today. Find the value today just before the first payment.|Se deben $n$ alquileres de $R$ al principio de cada período desde hoy. Hallar el valor de hoy antes del primer pago.`,
    [n,i,R],'V(0)',(n,i,r)=>r*(1+i)*a(i,n));
  s(2,T`Un contratto richiede $n$ canoni di $R$ ai tempi da $0$ a $n-1$. Calcolare il valore residuo oggi dopo il primo pagamento.|A contract requires $n$ rents of $R$ at times $0$ to $n-1$. Find the residual value today after the first payment.|Un contrato exige $n$ alquileres de $R$ en los instantes de $0$ a $n-1$. Hallar el valor residual hoy tras el primer pago.`,
    [i,n,R],'V_{0^+}',(i,n,r)=>r*a(i,n-1),
    T`V_{0^-}=R+R\sum_{j=1}^{n-1}(1+i)^{-j};V_{0^+}=V_{0^-}-R`,T`@3\cdot\dfrac{1-(1+@1)^{1-@2}}{@1}`,
    'Togliamo la rata già versata. La prima scadenza residua dista un periodo e ne restano nove in tutto. Riaggiungendo $810$ euro si ricostruisce il valore del contratto prima del pagamento.|Remove the payment already made. The next one is one period away and nine remain in all. Adding $810$ euros back recovers the value just before payment.|Quitamos la cuota pagada. La siguiente vence dentro de un período y quedan nueve en total. Sumando de nuevo $810$ euros se recupera el valor antes del pago.');
  s(3,T`Un fornitore anticipa ciascuno degli $n$ pagamenti di $R$ da fine a inizio periodo, a partire da oggi. Quale rimborso immediato lascia il cliente indifferente?|A supplier moves each of $n$ payments of $R$ from the end to the start of its period, starting today. Which immediate refund leaves the customer indifferent?|Un proveedor adelanta cada uno de los $n$ pagos de $R$ del final al inicio del período, empezando hoy. ¿Qué reembolso inmediato deja indiferente al cliente?`,
    [n,R,i],'F',(n,r,i)=>r*(1-(1+i)**(-n)),
    T`V_0=R\sum_{j=0}^{n-1}v^j,\quad V_1=R\sum_{j=1}^n v^j,\quad v=(1+i)^{-1};F=V_0-V_1=R-Rv^n`,T`@2[1-(1+@3)^{-@1}]`,
    'Le due serie hanno tutti i termini interni in comune. Rimangono la nuova rata immediata e quella finale eliminata. Il rimborso è positivo ma inferiore a una rata.|Both series have the same interior terms. Only the new immediate payment and the removed final one remain. The refund is positive but less than one instalment.|Las dos series comparten todos los términos interiores. Quedan la nueva cuota inmediata y la última eliminada. El reembolso es positivo pero inferior a una cuota.');

  parte('accumulo','Saldo finale e interessi sul risparmio|Closing balance and interest on savings|Saldo final e intereses del ahorro',['montante-rendita']);
  s(1,T`Un fondo riceve $R$ per $n$ periodi all’inizio di ciascuno, da oggi. Trovare il saldo subito dopo l’ultimo deposito.|A fund receives $R$ for $n$ periods at the start of each, beginning today. Find the balance immediately after the final deposit.|Un fondo recibe $R$ durante $n$ períodos al inicio de cada uno, desde hoy. Hallar el saldo inmediatamente después del último ingreso.`,
    [i,R,n],'M_{n-1}',(i,r,n)=>r*b(i,n),
    T`q=1+i,\quad M_{n-1}=R(1+q+\cdots+q^{n-1});(q-1)M_{n-1}=R(q^n-1)`,T`@2\cdot\dfrac{(1+@1)^{@3}-1}{@1}`,
    'La valutazione avviene al tempo nove e coincide con il decimo deposito. Il primo deposito matura nove periodi e l’ultimo nessuno. Per arrivare alla fine del decimo periodo mancherebbe ancora un interesse periodale.|Valuation at time nine coincides with the tenth deposit. The first earns interest for nine periods and the last for none. One more period of interest would be needed to reach the end of period ten.|La valoración en el instante nueve coincide con el décimo ingreso. El primero devenga nueve períodos de interés y el último ninguno. Faltaría un período de intereses para llegar al final del décimo período.');
  s(2,T`Calcolare i soli interessi accumulati al tempo $n$ su $n$ depositi di $R$ alle date da $1$ a $n$.|Find only the interest accumulated at time $n$ on $n$ deposits of $R$ at dates $1$ through $n$.|Calcular solo los intereses acumulados en $n$ sobre $n$ ingresos de $R$ en las fechas de $1$ a $n$.`,
    [R,i,n],'I',(r,i,n)=>r*(b(i,n)-n));
  s(3,T`Sono previsti $n$ versamenti di $R$ a fine periodo dal tempo $1$, saltando solo il versamento alla data $k$ senza recuperarlo. Trovare il saldo al tempo $n$ subito dopo il deposito finale.|Of $n$ scheduled deposits of $R$ at period ends from time $1$, only the one at date $k$ is missed and never replaced. Find the balance at time $n$ just after the final deposit.|De $n$ ingresos previstos de $R$ a fin de período desde $1$, se omite solo el de la fecha $k$ sin recuperarlo. Hallar el saldo en $n$ tras el último ingreso.`,
    [n,k,R,i],'M',(n,k,r,i)=>r*(b(i,n)-(1+i)**(n-k)),
    T`q=1+i,\quad M_0=R\dfrac{q^n-1}i;\quad M=M_0-Rq^{n-k}`,T`@3\left[\dfrac{(1+@4)^{@1}-1}{@4}-(1+@4)^{@1-@2}\right]`,
    'Partiamo dal montante del piano completo e togliamo il valore finale della rata omessa. Tra il quarto e il decimo periodo maturano sei interessi. La perdita supera quindi il solo importo non versato.|Start from the full plan balance and subtract the final value of the omitted payment. From the fourth to the tenth date there are six periods of interest. The loss exceeds the missed deposit.|Partimos del montante del plan completo y quitamos el valor final de la cuota omitida. Entre la cuarta fecha y la décima hay seis períodos de intereses. La pérdida supera el importe omitido.');

  parte('differimento','Date iniziali e periodi di attesa|Starting dates and waiting periods|Fechas iniciales y períodos de espera',['rendita-differita','rendita-anticipata']);
  s(1,T`Calcolare il valore oggi di $n$ incassi di $R$ ai tempi da $m+1$ a $m+n$.|Find the value today of $n$ receipts of $R$ at times $m+1$ through $m+n$.|Hallar el valor hoy de $n$ cobros de $R$ desde $m+1$ hasta $m+n$.`,
    [m,n,i,R],'V(0)',(m,n,i,r)=>r*a(i,n)/(1+i)**m);
  s(2,T`Il primo di $n$ canoni periodici di $R$ scade al tempo $m$. Trovare il valore oggi, prima di ogni incasso.|The first of $n$ periodic rents of $R$ is due at time $m$. Find the value today before any receipts.|El primero de $n$ alquileres periódicos de $R$ vence en $m$. Hallar el valor hoy antes de cobrar nada.`,
    [R,m,n,i],'V(0)',(r,m,n,i)=>r*a(i,n)*(1+i)**(1-m),
    T`v=(1+i)^{-1},\quad V(m-1)=R\dfrac{1-v^n}i;V(0)=v^{m-1}V(m-1)`,T`@1\cdot\dfrac{1-(1+@4)^{-@3}}{@4(1+@4)^{@2-1}}`,
    'Un periodo prima del canone iniziale la rendita è posticipata immediata. Riportiamo quel valore a oggi per altri due periodi. Nella somma il primo canone è quindi scontato esattamente tre volte.|One period before the first rent the annuity is immediate and payable in arrears. Discount that value another two periods to today. The first rent is therefore discounted exactly three times.|Un período antes del primer alquiler tenemos una renta inmediata vencida. Descontamos ese valor otros dos períodos hasta hoy. El primer alquiler queda descontado exactamente tres veces.');
  s(3,T`Si rinviano di $m$ periodi tutti gli $n$ incassi di $R$ inizialmente previsti dal tempo $1$. Trovare il risarcimento oggi che compensa il ritardo.|A delay of $m$ periods applies to all $n$ receipts of $R$ originally due from time $1$. Find the compensation due today for the delay.|Se retrasan $m$ períodos los $n$ cobros de $R$ previstos desde $1$. Hallar la compensación de hoy por el retraso.`,
    [m,R,n,i],'F',(m,r,n,i)=>r*a(i,n)*(1-(1+i)**(-m)),
    T`v=(1+i)^{-1},\quad V=R\dfrac{1-v^n}i;\quad F+v^mV=V`,T`\dfrac{@2[1-(1+@4)^{-@3}]}{@4}[1-(1+@4)^{-@1}]`,
    'Poiché lo spostamento è identico per ogni rata, il fattore di rinvio è comune. La perdita è positiva e inferiore al valore originario. Se il rinvio fosse nullo il risarcimento si annullerebbe.|All payments shift by the same amount, so the deferral factor is common. The loss is positive and below the original value. With no deferral the compensation would vanish.|Como el desplazamiento es igual para cada cuota, el factor de aplazamiento es común. La pérdida es positiva e inferior al valor original. Sin aplazamiento la compensación sería nula.');

  parte('perpetue','Perpetuità e valore della coda|Perpetuities and the value of remaining payments|Perpetuidades y valor de los pagos restantes',['rendita-perpetua']);
  s(1,T`Un fondo può erogare $R$ alla fine di ogni periodo per sempre, dal tempo $1$. Quale capitale deve possedere oggi?|A fund pays $R$ at each period end forever starting at time $1$. How much capital does it need today?|Un fondo paga $R$ al final de cada período para siempre desde $1$. ¿Qué capital necesita hoy?`,
    [i,R],'C',(i,r)=>r/i,T`v=(1+i)^{-1}<1,\quad C=R\sum_{j=1}^\infty v^j;C=\dfrac{Rv}{1-v}`,T`\dfrac{@2}{@1}`,
    'La serie geometrica converge grazie al tasso positivo. Ogni periodo il capitale produce esattamente la rata. Dopo il pagamento il fondo torna alla consistenza iniziale.|Positive interest ensures that the geometric series converges. Each period the capital earns exactly the payment. After each payment the fund returns to its initial size.|El tipo positivo garantiza la convergencia de la serie geométrica. Cada período el capital produce exactamente la cuota. Tras el pago el fondo recupera su importe inicial.');
  s(2,T`Un capitale $C$ investito oggi finanzia una rendita perpetua costante con prima rata al tempo $m$. Calcolare la rata.|Principal $C$ invested today finances a level perpetuity with first payment at time $m$. Find the payment.|Un capital $C$ invertido hoy financia una perpetuidad constante con primer pago en $m$. Hallar la cuota.`,
    [C,m,i],'R',(c,m,i)=>c*i*(1+i)**(m-1));
  s(3,T`Una perpetuità paga $R$ dal tempo $1$. Il beneficiario rinuncia alle sole rate dal tempo $m+1$ al tempo $m+n$ inclusi. Valutare oggi i diritti rimasti.|A perpetuity pays $R$ from time $1$. The beneficiary gives up only payments from time $m+1$ through $m+n$ inclusive. Value the remaining rights today.|Una perpetuidad paga $R$ desde $1$. Se renuncia solo a las cuotas desde $m+1$ hasta $m+n$ inclusive. Valorar hoy los derechos restantes.`,
    [n,m,R,i],'V(0)',(n,m,r,i)=>r/i-r*a(i,n)*(1+i)**(-m),
    T`v=(1+i)^{-1},\quad V_0=\dfrac Ri;\quad V(0)=V_0-v^m R\dfrac{1-v^n}i`,T`\dfrac{@3}{@4}[1-(1+@4)^{-@2}+(1+@4)^{-(@2+@1)}]`,
    'Togliamo dalla perpetuità completa il valore delle dieci rate escluse. In alternativa restano le prime tre rate e una perpetuità che riparte al tempo quattordici. Il suo valore va scontato per tredici periodi.|Subtract the value of the ten excluded payments from the full perpetuity. Equivalently, three payments remain followed by a perpetuity restarting at time fourteen. Discount its value for thirteen periods.|Restamos a la perpetuidad completa las diez cuotas excluidas. También quedan las tres primeras cuotas y una perpetuidad que se reanuda en el instante catorce. Su valor se descuenta trece períodos.');

  parte('importo','Determinazione della rata|Finding a level payment|Cálculo de la cuota constante',['rata-incognita','montante-rendita']);
  s(1,T`Un debito odierno $C$ si rimborsa con $n$ rate uguali dal tempo $1$. Trovare l’importo di ciascuna rata.|A debt $C$ today is repaid with $n$ equal payments from time $1$. Find each payment.|Una deuda actual $C$ se devuelve con $n$ cuotas iguales desde $1$. Hallar cada cuota.`,
    [C,n,i],'R',(c,n,i)=>c/a(i,n));
  s(2,T`Per disporre di $C$ al tempo $n$ si fanno $n$ depositi uguali all’inizio di ogni periodo da oggi. Calcolare il deposito periodico.|To have $C$ at time $n$ make $n$ equal deposits at period starts beginning today. Find each deposit.|Para disponer de $C$ en $n$ se hacen $n$ ingresos iguales al inicio de cada período desde hoy. Hallar el ingreso periódico.`,
    [n,C,i],'R',(n,c,i)=>c/b(i,n)/(1+i),
    T`q=1+i,\qquad C=R(q+q^2+\cdots+q^n);C=Rq\dfrac{q^n-1}i`,T`\dfrac{@2\cdot @3}{(1+@3)[(1+@3)^{@1}-1]}`,
    'L’ultimo deposito frutta ancora un periodo. Raccogliamo dunque un fattore comune e sommiamo la progressione. Con interessi positivi il versamento è inferiore a $685$ euro, la quota senza rendimento.|The final deposit still earns one period of interest. Factor this out and sum the progression. With positive interest each deposit is below $685$ euros, the amount at zero return.|El último ingreso devenga todavía un período. Sacamos el factor común y sumamos la progresión. Con interés positivo el ingreso es inferior a $685$ euros, la cuota sin rendimiento.');
  s(3,T`Un bene costa $C$ oggi. Dopo un anticipo immediato $P$, si pagano $n$ rate uguali dal tempo $m+1$ e un extra $P$ insieme all’ultima rata. Determinare la rata ordinaria.|An asset costs $C$ today. After an immediate deposit $P$, pay $n$ equal instalments from time $m+1$ and an extra $P$ with the last one. Find the regular instalment.|Un bien cuesta $C$ hoy. Tras una entrada inmediata $P$ se pagan $n$ cuotas iguales desde $m+1$ y un extra $P$ con la última. Hallar la cuota ordinaria.`,
    [P,C,m,n,i],'R',(p,c,m,n,i)=>((c-p)*(1+i)**m-p/(1+i)**n)/a(i,n),
    T`q=1+i,\quad (C-P)q^m=R\dfrac{1-q^{-n}}i+Pq^{-n}`,T`\dfrac{[(@2-@1)(1+@5)^{@3}-@1(1+@5)^{-@4}]@5}{1-(1+@5)^{-@4}}`,
    'Scegliamo la data precedente alla prima rata. Capitalizziamo il costo netto dell’anticipo e sottraiamo il valore dell’extra finale. Dividiamo per un fattore positivo. Senza l’extra la rata richiesta sarebbe maggiore.|Choose the date one period before the first payment. Accumulate the cost net of the deposit and subtract the value of the final extra. Divide by a positive factor. Without the extra the regular payment would be higher.|Elegimos la fecha un período anterior a la primera cuota. Capitalizamos el coste neto de la entrada y restamos el valor del extra final. Dividimos por un factor positivo. Sin el extra la cuota sería mayor.');

  parte('durata','Durata teorica e saldo all’ultima data|Theoretical term and final balance|Duración teórica y saldo final',['durata-incognita']);
  s(1,T`Al tasso zero si rimborsa $C$ con pagamenti periodici di $R$ dal tempo $1$, riducendo l’ultimo se necessario. Quante scadenze occorrono?|At zero interest repay $C$ in periodic payments of $R$ from time $1$, reducing the last if needed. How many payment dates are required?|Con tipo cero se devuelve $C$ mediante pagos periódicos de $R$ desde $1$, reduciendo el último si hace falta. ¿Cuántos vencimientos se necesitan?`,
    [C,R],'!N',(c,r)=>Math.ceil(c/r));
  s(2,T`Calcolare la durata teorica anche frazionaria per rimborsare $C$ con rate di $R$ a fine periodo dal tempo $1$.|Find the theoretical term allowing fractions to repay $C$ with payments of $R$ at period ends from time $1$.|Calcular la duración teórica admitiendo fracciones para devolver $C$ con cuotas de $R$ a fin de período desde $1$.`,
    [R,C,i],'~n',(r,c,i)=>-Math.log1p(-c*i/r)/Math.log1p(i),
    T`C=R\dfrac{1-(1+i)^{-n}}i;(1+i)^{-n}=1-\dfrac{Ci}R`,T`-\dfrac{\ln\left(1-\dfrac{@2\cdot @3}{@1}\right)}{\ln(1+@3)}`,
    'La rata supera gli interessi iniziali di $178{,}10$ euro. Il fattore isolato è quindi tra zero e uno e possiamo prendere i logaritmi. Nove rate non bastano mentre dieci rate intere supererebbero il necessario.|The payment exceeds initial interest of $178{,}10$ euros. The isolated factor lies between zero and one, so logarithms are valid. Nine payments fall short and ten full payments would exceed the debt.|La cuota supera los intereses iniciales de $178{,}10$ euros. El factor aislado está entre cero y uno y admite logaritmos. Nueve cuotas no bastan y diez completas superarían lo necesario.');
  const durata=(c,r,i)=>-Math.log1p(-c*i/r)/Math.log1p(i);
  s(3,T`Si rimborsa $C$ versando $R$ a fine periodo dal tempo $1$ finché il saldo dovuto supera $R$. Alla prima scadenza con debito non superiore alla rata si paga il solo saldo. Calcolarlo senza arrotondamenti intermedi.|Repay $C$ with $R$ at each period end from time $1$ while the balance due exceeds $R$. At the first date when at most one payment is owed pay only the balance. Find it without intermediate rounding.|Se devuelve $C$ pagando $R$ a fin de período desde $1$ mientras la deuda supere $R$. Al primer vencimiento con deuda no superior a una cuota se paga solo el saldo. Hallarlo sin redondeos intermedios.`,
    [C,i,R],'S',(c,i,r)=>{const h=Math.ceil(durata(c,r,i))-1;return (c*(1+i)**h-r*b(i,h))*(1+i)},
    T`n=-\dfrac{\ln\left(1-\dfrac{Ci}R\right)}{\ln(1+i)}\simeq9{,}6737;\quad h=\lceil n\rceil-1=9,\quad q=1+i;D_h=Cq^h-R\dfrac{q^h-1}{i},\quad S=qD_h`,T`(1+@2)\left[@1(1+@2)^9-@3\dfrac{(1+@2)^9-1}{@2}\right]`,
    'La durata teorica individua nove versamenti pieni. Al nono periodo calcoliamo il residuo sottraendo dal capitale rivalutato il montante delle rate. Il saldo matura un ultimo periodo di interessi e resta positivo e inferiore a $810$ euro.|The theoretical term gives nine full payments. At period nine subtract their accumulated value from the accumulated principal. The balance earns one last period of interest and stays positive and below $810$ euros.|La duración teórica determina nueve pagos completos. En el noveno período restamos al capital acumulado el montante de las cuotas. El saldo devenga un período más de intereses y queda positivo e inferior a $810$ euros.');

  parte('tasso','Tasso implicito, radici e bisezione|Implied rate, roots and bisection|Tipo implícito, raíces y bisección',['tasso-rendita']);
  const prezzo=d('V','950 1570 2110 570 1720 1315 1500');
  s(1,T`Due quote di $R$ si pagano oggi e fra un periodo. Trovare il tasso composto per periodo implicito nel prezzo $V$, che include la prima quota.|Two payments of $R$ are due today and in one period. Find the compound rate per period implied by price $V$ including the first payment.|Dos cuotas de $R$ se pagan hoy y dentro de un período. Hallar el tipo compuesto por período implícito en el precio $V$ que incluye la primera cuota.`,
    [R,prezzo],'%i',(r,v)=>r/(v-r)-1);
  s(2,T`Due rate di $R$ sono dovute ai tempi $1$ e $2$. Ricavare dal prezzo odierno $V$ il tasso composto per periodo ammettendo anche tassi negativi superiori a $-100\%$.|Two payments of $R$ fall due at times $1$ and $2$. From today’s price $V$ find the compound rate per period allowing negative rates above $-100\%$.|Dos cuotas de $R$ vencen en $1$ y $2$. Deducir del precio actual $V$ el tipo compuesto por período admitiendo tipos negativos superiores al $-100\%$.`,
    [prezzo,R],'%i',(v,r)=>(1+Math.sqrt(1+4*v/r))*r/(2*v)-1,
    T`q=1+i>0,\quad Vq^2=Rq+R;\quad q=\dfrac{R+\sqrt{R^2+4VR}}{2V}`,T`\dfrac{@2+\sqrt{@2^2+4\cdot @1\cdot @2}}{2\cdot @1}-1`,
    'Moltiplichiamo il prezzo per il quadrato del fattore periodale e risolviamo l’equazione. La radice con il segno meno è negativa e va esclusa. Il prezzo è inferiore alla somma delle rate, quindi il tasso è positivo.|Multiply the price by the square of the period factor and solve. The root with the minus sign is negative and must be excluded. Price is below the sum of payments, so the rate is positive.|Multiplicamos el precio por el cuadrado del factor periódico y resolvemos. La raíz con signo menos es negativa y se descarta. El precio es inferior a la suma de cuotas y el tipo es positivo.');
  function tasso(c,r,n){
    let lo=0,hi=1;
    for(let j=0;j<68;j++){
      const u=(lo+hi)/2;
      if(r*a(u,n)>c)lo=u;
      else hi=u;
    }
    return (lo+hi)/2;
  }
  s(3,T`Il prezzo $C$ dà diritto a $n$ incassi di $R$ a fine periodo dal tempo $1$. Trovare per bisezione il tasso composto per periodo con quattro decimali percentuali.|Price $C$ buys $n$ receipts of $R$ at period ends from time $1$. Use bisection to find the compound rate per period to four decimal places as a percentage.|El precio $C$ da derecho a $n$ cobros de $R$ a fin de período desde $1$. Hallar por bisección el tipo compuesto por período con cuatro decimales porcentuales.`,
    [C,R,n],'%i',tasso,
    T`f(u)=810\sum_{j=1}^{10}(1+u)^{-j}-6850;f(0)=1250,\quad f(0{,}05)\simeq-595{,}39;f(0{,}025)\simeq239{,}17>0;f(0{,}0316972)>0,\quad f(0{,}0316973)<0`,T`\lim_{k\to\infty}\dfrac{l_k+r_k}{2}`,
    'Il valore decresce strettamente con il tasso. Prendiamo come estremi iniziali zero e cinque per cento. Il primo punto medio dà un valore troppo alto, quindi alziamo l’estremo sinistro. Ripetendo con gli estremi $l_k,r_k$ si arriva a due tassi che danno segni opposti e lo stesso arrotondamento.|Present value strictly decreases with the rate. Start at zero and five per cent. The first midpoint gives too high a value, so raise the left endpoint. Repeating with endpoints $l_k,r_k$ gives two rates with opposite signs of the function and the same rounding.|El valor decrece estrictamente con el tipo. Partimos de cero y cinco por ciento. El primer punto medio da un valor excesivo, así que elevamos el extremo izquierdo. Al repetir con extremos $l_k,r_k$ llegamos a dos tipos con signos opuestos de la función e idéntico redondeo.');
}
