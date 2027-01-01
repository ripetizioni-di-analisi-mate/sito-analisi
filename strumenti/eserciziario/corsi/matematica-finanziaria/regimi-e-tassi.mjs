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
    const domanda=richiesta.split('|').map((v,i)=>pre[i]+v);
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
  const C=d('C','3750 8250 11900 14600 9200 21800 6400'), M=d('M','4880 9800 13260 17200 11880 24100 7850');
  const i=d('%i','2.7 3.65 4.25 6.3 5.1 3.2 4.8'), D=d('%d','3.3 5.4 4.7 6.2 3.75 5.5 4.2');
  const N=d('N','81 129 47 255 118 193 135'), m=d('m','5 11 8 14 17 21 7'), n=d('n','2 5 4 3 6 8 7');
  const V=d('V','4720 9480 12900 16480 10900 21900 7500');
  parte('durate','Interesse semplice e convenzioni di calendario|Simple interest and day counts|Interés simple y cómputo de días',['semplice']);
  s(1,T`Calcolare l’interesse semplice su $C$ al tasso annuo $i$ per $N$ giorni effettivi con la convenzione Actual/365 Fixed.|Calculate simple interest on $C$ at annual rate $i$ over $N$ actual days using Actual/365 Fixed.|Calcular el interés simple de $C$ al tipo anual $i$ durante $N$ días reales según Actual/365 Fixed.`,
    [C,N,i],'I',(c,N,i)=>c*N*i/365,T`t=\dfrac{N}{365},\quad I=Cit`,T`@1\cdot\dfrac{@2}{365}\cdot @3`,
    'Ogni giorno frutta la stessa quota di interesse. Dividiamo i giorni effettivi per il denominatore fisso della convenzione. Poiché sono meno di sei mesi, il risultato è inferiore a metà dell’interesse annuo.|Each day earns the same interest. Divide the actual day count by the fixed denominator. The term is under six months, so the result is below half the annual interest.|Cada día genera el mismo interés. Dividimos los días reales por el denominador fijo de la convención. Al ser menos de seis meses el resultado es inferior a la mitad del interés anual.');
  s(2,T`Un prestito al tasso semplice annuo $i$ richiede il rimborso di $M$ dopo $m$ mesi. Determinare il capitale prestato.|A loan at simple annual rate $i$ requires repayment of $M$ after $m$ months. Find the principal advanced.|Un préstamo al tipo simple anual $i$ exige devolver $M$ a los $m$ meses. Hallar el capital prestado.`,
    [M,m,i],'C',(M,m,i)=>M/(1+i*m/12));
  s(3,T`Un deposito $C$ produce $M$ dopo $N$ giorni effettivi. Per lo stesso interesse semplice calcolare di quanto il tasso annuo Actual/365 Fixed supera quello Actual/360, come percentuale del capitale per anno.|A deposit $C$ grows to $M$ after $N$ actual days. For the same simple interest find the annual rate under Actual/365 Fixed minus that under Actual/360, as a percentage of principal per year.|Un depósito $C$ alcanza $M$ tras $N$ días reales. Para el mismo interés simple hallar el tipo anual Actual/365 Fixed menos el Actual/360, como porcentaje del capital por año.`,
    [C,M,N],T`%\Delta i`,(c,m,n)=>5*(m-c)/c/n,T`M-C=Ci_B\dfrac{N}{B};\Delta i=i_{365}-i_{360}`,T`\dfrac{(@2-@1)(365-360)}{@1\cdot @3}`,
    'Per isolare il tasso moltiplichiamo il rendimento del periodo per la base annua e dividiamo per i giorni. La base maggiore richiede un tasso maggiore. Il divario è cinque volte il rendimento semplice giornaliero.|Multiply the holding period return by the annual basis and divide by the day count. A larger basis requires a higher rate. The gap is five times the daily simple return.|Multiplicamos la rentabilidad del período por la base anual y dividimos por los días. La base mayor exige un tipo mayor. La diferencia es cinco veces el rendimiento diario simple.');

  parte('capitalizzazione','Durate frazionarie e soglie in regime composto|Fractional terms and compound growth targets|Plazos fraccionarios y objetivos en régimen compuesto',['composto']);
  s(1,T`Al tasso annuo effettivo $i$ calcolare il montante di $C$ fra $m$ mesi con capitalizzazione composta esponenziale.|At effective annual rate $i$ find the accumulated amount of $C$ after $m$ months using fractional compounding.|Al tipo efectivo anual $i$ hallar el montante de $C$ en $m$ meses con capitalización compuesta exponencial.`,
    [m,C,i],'M',(m,c,i)=>c*(1+i)**(m/12));
  s(2,T`Il capitale $C$ perde ogni anno la frazione $p$ del saldo corrente. Trovare il tempo in anni per scendere al saldo $V$ con convenzione esponenziale.|Principal $C$ loses a fraction $p$ of its current balance annually. Under exponential compounding find the time in years to fall to $V$.|El capital $C$ pierde cada año la fracción $p$ del saldo vigente. Con la convención exponencial hallar los años hasta bajar a $V$.`,
    [['C',M[1]],d('%p','4 2.8 3.9 1.8 2.4 3.5 5'),V],'~t',(c,p,v)=>Math.log(v/c)/Math.log(1-p),
    T`V=C(1-p)^t;\ln\left(\dfrac VC\right)=t\ln(1-p)`,T`\dfrac{\ln\left(\dfrac{@3}{@1}\right)}{\ln(1-@2)}`,
    'Poiché il fattore annuo è positivo e minore di uno, il saldo scende in modo strettamente monotono. Entrambi i logaritmi sono negativi. Dopo un anno resterebbero $7457{,}50$ euro, quindi la soglia è raggiunta prima.|The positive annual factor is below one, so the balance decreases strictly. Both logarithms are negative. After one year $7457{,}50$ euros would remain, so the target is reached sooner.|Como el factor anual es positivo y menor que uno, el saldo decrece estrictamente. Ambos logaritmos son negativos. Tras un año quedarían $7457{,}50$ euros, por lo que el objetivo se alcanza antes.');
  s(3,T`Il capitale $C$ è disponibile solo a fine anno e frutta il tasso composto annuo $i$. Individuare il primo anno intero in cui il montante raggiunge o supera $M$.|Principal $C$ can be withdrawn only at year end and earns compound annual rate $i$. Find the first whole year when the balance reaches or exceeds $M$.|El capital $C$ solo se puede retirar a fin de año y rinde el tipo compuesto anual $i$. Hallar el primer año entero en que el saldo alcanza o supera $M$.`,
    [M,i,C],'!n',(m,i,c)=>Math.ceil(Math.log(m/c)/Math.log1p(i)),
    T`C(1+i)^n\ge M;\quad n\ge\dfrac{\ln\left(\dfrac{M}{C}\right)}{\ln(1+i)}`,T`\left\lceil\dfrac{\ln\left(\dfrac{@1}{@3}\right)}{\ln(1+@2)}\right\rceil`,
    'Il logaritmo del fattore annuo è positivo e conserva il verso della disuguaglianza. Prendiamo il più piccolo intero ammissibile. Controlliamo che $6400(1{,}048)^4<7850$ mentre alla quinta scadenza il capitale basta.|The annual factor has a positive logarithm, so the inequality keeps its direction. Choose the smallest admissible integer. Check that $6400(1{,}048)^4<7850$ whereas the fifth year suffices.|El logaritmo del factor anual es positivo y mantiene el sentido de la desigualdad. Tomamos el menor entero admisible. Se verifica $6400(1{,}048)^4<7850$ y al quinto vencimiento ya se alcanza el objetivo.');

  parte('commerciale','Sconto commerciale e costo dell’anticipo|Commercial discount and cost of early payment|Descuento comercial y coste del anticipo',['sconto-commerciale']);
  s(1,T`Calcolare lo sconto commerciale trattenuto su un credito $M$ con $N$ giorni residui al tasso annuo $d$, secondo Actual/360.|Find the commercial discount withheld on a claim $M$ with $N$ days remaining at annual discount rate $d$ under Actual/360.|Calcular el descuento comercial retenido sobre un crédito $M$ a $N$ días al tipo anual $d$ según Actual/360.`,
    [N,M,D],'D',(N,M,d)=>M*d*N/360,T`t=\dfrac{N}{360},\quad D=Mdt`,T`@2\cdot @3\cdot\dfrac{@1}{360}`,
    'Calcoliamo la trattenuta sul valore a scadenza per la parte di anno residua. Il prodotto fra tasso e durata è inferiore a uno, quindi deducendo lo sconto resta un anticipo positivo.|Apply the discount to face value for the remaining fraction of a year. Rate times term is below one, so deducting the discount leaves positive proceeds.|Calculamos la retención sobre el nominal por la fracción de año pendiente. El producto del tipo por el plazo es menor que uno y el efectivo sigue siendo positivo.');
  s(2,T`La banca accredita oggi $V$ per un titolo a $m$ mesi, applicando lo sconto commerciale annuo $d$ senza spese. Calcolare il nominale.|A bank advances $V$ today against a bill due in $m$ months at annual commercial discount rate $d$ with no fees. Find the face value.|El banco abona hoy $V$ por un efecto a $m$ meses con descuento comercial anual $d$ sin gastos. Hallar el nominal.`,
    [V,m,D],'M',(V,m,d)=>V/(1-d*m/12));
  s(3,T`La banca deduce dal nominale $M$ lo sconto commerciale annuo $d$ per $m$ mesi e una commissione $F$. Calcolare il costo percentuale dell’intero periodo rispetto al netto ricevuto.|From face value $M$ a bank deducts commercial discount at annual rate $d$ for $m$ months and a fee $F$. Find the percentage cost for the full period relative to net proceeds.|El banco resta del nominal $M$ el descuento comercial anual $d$ por $m$ meses y una comisión $F$. Calcular el coste porcentual de todo el período sobre el efectivo neto.`,
    [M,D,m,d('F','16 32 40 56 24 48 35')],'%k',(M,d,m,F)=>M/(M*(1-d*m/12)-F)-1,
    T`V=M\left(1-d\dfrac m{12}\right)-F;\quad k=\dfrac{M-V}{V}`,T`\dfrac{@1}{@1\left(1-@2\cdot\dfrac{@3}{12}\right)-@4}-1`,
    'Sottraiamo entrambe le trattenute prima di calcolare il costo sul netto positivo. Il rapporto supera lo sconto percentuale del periodo, perché la commissione aumenta il costo e riduce la base.|Deduct both charges before computing cost on the positive net amount. The ratio exceeds the period discount rate because the fee increases cost and reduces the base.|Restamos ambas retenciones antes de calcular el coste sobre el efectivo positivo. La razón supera el descuento porcentual del período porque la comisión eleva el coste y reduce la base.');

  parte('razionale','Sconto razionale e offerte equivalenti|Rational discount and equivalent offers|Descuento racional y ofertas equivalentes',['sconto-razionale','sconto-commerciale']);
  s(1,T`Determinare lo sconto razionale semplice su $M$ esigibile tra $m$ mesi al tasso annuo di interesse $i$.|Determine the simple rational discount on $M$ due in $m$ months at annual interest rate $i$.|Determinar el descuento racional simple de $M$ exigible dentro de $m$ meses al tipo de interés anual $i$.`,
    [i,M,m],'D',(i,M,m)=>M-M/(1+i*m/12));
  s(2,T`Dato il tasso commerciale annuo $d$, trovare il tasso di interesse semplice annuo che produce lo stesso anticipo per una durata di $N$ giorni Actual/360.|Given annual commercial discount rate $d$, find the simple annual interest rate yielding the same proceeds over $N$ days on Actual/360.|Dado el tipo de descuento comercial anual $d$, hallar el tipo de interés simple anual que produce el mismo efectivo en $N$ días Actual/360.`,
    [D,N],'%i',(d,n)=>d/(1-d*n/360),
    T`t=\dfrac{N}{360},\quad 1-dt=\dfrac1{1+it};i(1-dt)=d`,T`\dfrac{@1}{1-@1\cdot\dfrac{@2}{360}}`,
    'Dividendo per il comune nominale positivo si confrontano i fattori. La durata è positiva e il fattore commerciale è compreso fra zero e uno. Il tasso di interesse deve quindi superare quello di sconto.|Divide by the same positive face value to compare factors. The term is positive and the commercial factor is between zero and one. The interest rate must therefore exceed the discount rate.|Al dividir por el mismo nominal positivo comparamos los factores. El plazo es positivo y el factor comercial está entre cero y uno. Por tanto el tipo de interés supera al de descuento.');
  s(3,T`Due banche anticipano $M$ con $m$ mesi residui allo stesso tasso annuo $i$. La prima usa lo sconto razionale semplice, la seconda quello commerciale. Quale commissione aggiuntiva sulla prima offerta rende uguali i netti?|Two banks advance $M$ with $m$ months remaining at the same annual rate $i$. The first uses simple rational discount and the second commercial discount. Which additional fee on the first offer makes the net proceeds equal?|Dos bancos anticipan $M$ a $m$ meses al mismo tipo anual $i$. El primero aplica descuento racional simple y el segundo comercial. ¿Qué comisión adicional en la primera oferta iguala los efectivos?`,
    [m,i,M],'F',(m,i,M)=>M*(i*m/12)**2/(1+i*m/12),
    T`u=i\dfrac m{12},\quad \dfrac M{1+u}-F=M(1-u);F=M\dfrac{1-(1-u)(1+u)}{1+u}`,T`@3\cdot\dfrac{\left(@2\cdot\dfrac{@1}{12}\right)^2}{1+@2\cdot\dfrac{@1}{12}}`,
    'La commissione assorbe la differenza tra gli anticipi. Il prodotto dei binomi elimina il termine lineare. La differenza è positiva e si annullerebbe se la scadenza fosse oggi.|The fee absorbs the difference in proceeds. Multiplying the binomials cancels the linear term. The difference is positive and would vanish at immediate maturity.|La comisión absorbe la diferencia entre anticipos. El producto de los binomios elimina el término lineal. La diferencia es positiva y sería nula si el vencimiento fuese hoy.');

  const h=d('h','2 3 6 4 5 8 9'), k=d('k','7 8 5 9 2 3 4'), j=d('%j','6.6 7.8 4.8 5.4 8.4 9.6 7.2');
  const r=d('%r','1.1 2.4 2.8 1.6 3.2 4.4 2.7'), f=d('m','3 4 6 12 2 4 6');
  parte('periodi','Rendimenti su periodi diversi|Returns over different terms|Rendimientos de distintos plazos',['tassi-equivalenti']);
  s(1,T`Un fondo rende il tasso effettivo $r$ ogni $h$ mesi. Trovare il rendimento composto di tre periodi consecutivi uguali.|A fund earns effective rate $r$ every $h$ months. Find the compound return over three consecutive such periods.|Un fondo rinde el tipo efectivo $r$ cada $h$ meses. Hallar la rentabilidad compuesta de tres períodos consecutivos iguales.`,
    [r,h],'%i_{3h}',r=>(1+r)**3-1);
  s(2,T`Convertire il tasso effettivo $r$ su $h$ mesi nel tasso effettivo su $k$ mesi con legge composta esponenziale.|Convert effective rate $r$ for $h$ months to an effective rate over $k$ months under exponential compounding.|Convertir el tipo efectivo $r$ de $h$ meses en el tipo efectivo de $k$ meses con capitalización compuesta exponencial.`,
    [h,r,k],'%i_k',(h,r,k)=>(1+r)**(k/h)-1,
    T`1+i_1=(1+r)^{\frac1h};1+i_k=(1+i_1)^k`,T`(1+@2)^{\frac{@3}{@1}}-1`,
    'Estraiamo il fattore mensile positivo e lo ripetiamo per il nuovo numero di mesi. I quattro mesi richiesti sono meno dei nove iniziali, quindi il rendimento deve diminuire.|Take the positive monthly factor and compound it for the required number of months. Four months is less than the original nine, so the return must decrease.|Extraemos el factor mensual positivo y lo aplicamos durante el nuevo plazo. Los cuatro meses pedidos son menos que los nueve iniciales y la rentabilidad debe disminuir.');
  s(3,T`Un conto passa da $C$ a $M$ in $m$ mesi senza altri movimenti. Calcolare il rendimento effettivo trimestrale equivalente, assumendo una legge composta uniforme.|An account grows from $C$ to $M$ in $m$ months without other transactions. Find the equivalent effective quarterly rate under uniform compounding.|Una cuenta pasa de $C$ a $M$ en $m$ meses sin otros movimientos. Hallar el tipo efectivo trimestral equivalente con capitalización compuesta uniforme.`,
    [C,m,M],'%i_3',(c,m,M)=>(M/c)**(3/m)-1,
    T`\dfrac MC=(1+i_3)^{\frac m3}`,T`\left(\dfrac{@3}{@1}\right)^{\frac3{@2}}-1`,
    'La durata comprende anche una frazione di trimestre. Invertiamo l’esponente per trovare il fattore di tre mesi. Elevandolo a sette terzi si deve ottenere il rapporto fra saldo finale e iniziale.|The term contains a fraction of a quarter. Invert the exponent to obtain the three-month factor. Raising it to seven thirds must recover the final to initial balance ratio.|El plazo incluye una fracción de trimestre. Invertimos el exponente para obtener el factor de tres meses. Elevándolo a siete tercios se recupera el cociente entre los saldos final e inicial.');

  parte('nominali','Tassi nominali e frequenza di conversione|Nominal rates and conversion frequency|Tipos nominales y frecuencia de conversión',['tasso-nominale','tassi-equivalenti']);
  s(1,T`Calcolare gli interessi sul capitale $C$ durante il primo sottoperiodo al nominale annuo $j$ convertibile $m$ volte l’anno.|Calculate interest on principal $C$ for the first subperiod at nominal annual rate $j$ convertible $m$ times per year.|Calcular los intereses de $C$ durante el primer subperíodo al nominal anual $j$ convertible $m$ veces al año.`,
    [C,j,f],'I',(c,j,m)=>c*j/m,T`j=mi_m,\qquad I=Ci_m`,T`@1\cdot\dfrac{@2}{@3}`,
    'Per definizione il nominale è la somma di tanti tassi periodali uguali quante sono le conversioni. Nel primo intervallo la base è il deposito iniziale. Sei interessi uguali darebbero esattamente il capitale per il nominale.|By definition the nominal rate is the periodic rate times the number of conversions. The initial deposit is the base in the first interval. Six equal interest amounts would give principal times the nominal rate.|Por definición el nominal es el tipo periódico multiplicado por el número de conversiones. La base del primer intervalo es el depósito inicial. Seis intereses iguales darían el capital por el nominal.');
  s(2,T`Un deposito $C$ resta investito $n$ anni al tasso nominale annuo $j$ con $m$ conversioni all’anno. Calcolare gli interessi complessivi reinvestendo ogni accredito.|A deposit $C$ is invested for $n$ years at nominal annual rate $j$ convertible $m$ times a year. Find total interest with all credits reinvested.|Un depósito $C$ permanece $n$ años al nominal anual $j$ con $m$ conversiones al año. Hallar el interés total reinvirtiendo todos los abonos.`,
    [j,f,n,C],'I',(j,m,n,C)=>C*((1+j/m)**(n*m)-1));
  s(3,T`Un contratto al nominale annuo $j$ convertibile $m$ volte l’anno passa a $2m$ conversioni. Trovare il nuovo nominale annuo $J$ a parità di montante annuo.|A contract at nominal annual rate $j$ convertible $m$ times a year changes to $2m$ conversions. Find the new annual nominal rate $J$ preserving the annual balance.|Un contrato al nominal anual $j$ convertible $m$ veces al año pasa a $2m$ conversiones. Hallar el nuevo nominal anual $J$ que conserva el montante anual.`,
    [f,j],'%J',(m,j)=>2*m*(Math.sqrt(1+j/m)-1),
    T`\left(1+\dfrac{J}{2m}\right)^{2m}=\left(1+\dfrac jm\right)^m;1+\dfrac{J}{2m}=\sqrt{1+\dfrac jm}`,T`2\cdot @1\left(\sqrt{1+\dfrac{@2}{@1}}-1\right)`,
    'Due nuovi periodi coprono un vecchio periodo. Usiamo la radice positiva perché i fattori devono essere positivi. Il nominale scende per compensare la maggiore frequenza di reinvestimento.|Two new periods cover one old period. Use the positive square root because the factors must be positive. The nominal rate falls to offset more frequent reinvestment.|Dos períodos nuevos cubren uno anterior. Tomamos la raíz positiva porque los factores han de ser positivos. El nominal baja para compensar la reinversión más frecuente.');

  const A=d('%a','1.4 2.2 1.8 2.6 3.4 2.3 1.6'),B=d('%b','0.6 0.3 0.7 0.4 0.5 0.8 0.9');
  parte('forza','Forza di interesse e crescita del saldo|Force of interest and balance growth|Intensidad de interés y crecimiento del saldo',['capitalizzazione-continua']);
  s(1,T`Al tasso annuo effettivo $i$ associare la forza annua costante equivalente.|Find the equivalent constant annual force of interest for effective annual rate $i$.|Hallar la intensidad anual constante equivalente al tipo efectivo anual $i$.`,
    [i],T`%\delta`,i=>Math.log1p(i));
  s(2,T`Con $u$ in anni e fattore di montante $r(u)=1+au+bu^2$ calcolare la forza annua istantanea alla data $n$. Usare $a,b$ in forma decimale dopo aver convertito le percentuali.|With $u$ in years and accumulation factor $r(u)=1+au+bu^2$ find the instantaneous annual force at time $n$. Convert percentages $a,b$ to decimals first.|Con $u$ en años y factor de capitalización $r(u)=1+au+bu^2$ hallar la intensidad anual instantánea en $n$. Convertir primero los porcentajes $a,b$ en decimales.`,
    [A,B,n],T`%\delta(n)`,(a,b,n)=>(a+2*b*n)/(1+a*n+b*n*n),
    T`r'(u)=a+2bu,\qquad\delta(u)=\dfrac{r'(u)}{r(u)}`,T`\dfrac{@1+2\cdot @2\cdot @3}{1+@1\cdot @3+@2\cdot @3^2}`,
    'Il fattore è derivabile e positivo. Rapportiamo la velocità di crescita al valore già raggiunto. Poiché a sette anni il fattore supera uno, la forza è inferiore alla derivata del fattore.|The factor is differentiable and positive. Divide growth speed by the value already reached. At seven years the factor exceeds one, so the force is below the derivative of the factor.|El factor es derivable y positivo. Dividimos la velocidad de crecimiento por el valor alcanzado. A siete años el factor supera la unidad, por lo que la intensidad es inferior a su derivada.');
  s(3,T`La forza annua vale $\delta(u)=a+bu$ con $u$ in anni. Calcolare il capitale da investire oggi per ottenere $M$ alla data $n$, convertendo $a,b$ da percentuali a decimali.|Annual force is $\delta(u)=a+bu$ with $u$ in years. Find the deposit today that yields $M$ at time $n$, converting $a,b$ from percentages to decimals.|La intensidad anual es $\delta(u)=a+bu$ con $u$ en años. Hallar el depósito de hoy para obtener $M$ en $n$, convirtiendo $a,b$ de porcentajes a decimales.`,
    [M,n,B,A],'C',(M,n,b,a)=>M*Math.exp(-a*n-b*n*n/2),
    T`H=\int_0^n(a+bu)\,du=an+\dfrac{bn^2}2;M=Ce^H`,T`@1\exp\left(-@4\cdot @2-\dfrac{@3\cdot @2^2}2\right)`,
    'Integrando la forza continua otteniamo il logaritmo del fattore. Usiamo l’esponente opposto per tornare a oggi. La forza è positiva, dunque il capitale richiesto è minore della somma finale.|Integrating the continuous force gives the logarithm of the factor. Negate the exponent to move back to today. Positive force means the required deposit is below the final payment.|Al integrar la intensidad continua obtenemos el logaritmo del factor. Cambiamos el signo del exponente para volver a hoy. La intensidad positiva implica que el capital requerido es menor que el importe final.');

  parte('rinnovi','Rinnovi e leggi scindibili|Renewals and consistency across dates|Renovaciones y leyes escindibles',['scindibilita','semplice','composto']);
  const L=d('s','3 1 4 2 3 2 5'),H=d('t','2 3 1 4 5 6 3');
  s(1,T`Un deposito $C$ al tasso composto annuo $i$ viene rinnovato integralmente dopo $s$ anni per altri $t$ anni allo stesso tasso. Calcolare il saldo finale.|A deposit $C$ at compound annual rate $i$ is renewed in full after $s$ years for a further $t$ years at the same rate. Find the closing balance.|Un depósito $C$ al tipo compuesto anual $i$ se renueva íntegramente tras $s$ años durante otros $t$ años al mismo tipo. Hallar el saldo final.`,
    [L,H,i,C],'M',(s,t,i,C)=>C*(1+i)**(s+t));
  s(2,T`Un capitale $C$ frutta il tasso semplice annuo $i$ per $s$ anni. Si reinveste l’intero saldo per $t$ anni alle stesse condizioni. Quanto si guadagna in più rispetto a un unico deposito semplice?|Principal $C$ earns annual simple rate $i$ for $s$ years. Reinvest the entire balance for $t$ years on the same terms. How much more is earned than on one uninterrupted simple deposit?|Un capital $C$ rinde el tipo simple anual $i$ durante $s$ años. Se reinvierte el saldo íntegro por $t$ años en iguales condiciones. ¿Cuánto se gana de más que con un único depósito simple?`,
    [C,i,L,H],T`\Delta M`,(c,i,s,t)=>c*i*i*s*t,
    T`M_1=C(1+is)(1+it);M_0=C[1+i(s+t)],\qquad \Delta M=M_1-M_0`,T`@1\cdot @2^2\cdot @3\cdot @4`,
    'La seconda operazione remunera anche gli interessi maturati nella prima. Sottraendo i montanti restano proprio gli interessi su quella quota. Il vantaggio sparirebbe annullando una delle due durate.|The second deposit also earns interest on the first period’s interest. Subtracting balances leaves just that extra return. It would vanish if either term were zero.|La segunda operación remunera también los intereses de la primera. Al restar los montantes queda el interés sobre esa parte. La ventaja desaparecería si uno de los plazos fuese nulo.');
  s(3,T`Dopo $s$ anni al tasso semplice annuo $i$ si rinnova tutto per $t$ anni. Quale tasso semplice annuo di rinnovo riproduce il montante di un unico impiego semplice a $i$ per $s+t$ anni?|After $s$ years at simple annual rate $i$ the full balance is renewed for $t$ years. Which annual simple renewal rate reproduces one simple deposit at $i$ for $s+t$ years?|Tras $s$ años al tipo simple anual $i$ se renueva todo durante $t$ años. ¿Qué tipo simple anual de renovación reproduce un único depósito simple a $i$ por $s+t$ años?`,
    [H,i,L],'%j',(t,i,s)=>i/(1+i*s),
    T`(1+is)(1+jt)=1+i(s+t);jt(1+is)=it`,T`\dfrac{@2}{1+@2\cdot @3}`,
    'Dividiamo per la durata positiva del secondo tratto. L’interesse annuo in euro deve restare invariato. Poiché la base di calcolo è aumentata, il tasso necessario è inferiore a quello iniziale.|Divide by the positive length of the second term. Annual interest in euros must remain unchanged. As the base has risen, the required rate is below the initial one.|Dividimos por la duración positiva del segundo tramo. El interés anual en euros debe mantenerse. Como la base ha aumentado, el tipo requerido es inferior al inicial.');
}
