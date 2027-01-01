import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,P,fr,dati,righe}=coniche(b),T=String.raw
 const L=T`\le `,G=T`\ge `,R=T`\mathbb R`,vuoto=T`\varnothing`
 const coppia=(x,y)=>T`${x}\quad ?\quad ${y}`
 const x=(a,d=0)=>P([a,'x'],[d])
 const rapp=(n,d)=>T`\frac{${n}}{${d}}`
 const segno=(a,b)=>a>b?'>':a<b?'<':'='
 const opp=k=>k===L?G:k===G?L:k==='<'?'>':'<'
 const scegli=i=>['<','>',L,G][i]
 const ris=(a,k,d)=>'x'+(a<0?opp(k):k)+fr(d,a)
 const asse=F('I numeri crescono verso destra|Numbers increase to the right|Los números crecen hacia la derecha',
 '-4.6,0 4.7,0;4.35,0.2 4.7,0 4.35,-0.2;'+Array.from({length:9},(_,i)=>(i-4)+',-0.1 '+(i-4)+',0.1').join(';'),
 '-4,-0.55,−4;-2,-0.55,−2;0,-0.55,0;2,-0.55,2;4,-0.55,4')
 parte('ordine','Ordinare e confrontare|Ordering and comparing|Ordenar y comparar',['disuguaglianza','retta-orientata-ordine','proprieta-disuguaglianze'])
 s(1,'Sostituisci il punto interrogativo con il segno di confronto corretto.|Replace the question mark with the correct comparison sign.|Sustituye el signo de interrogación por el signo de comparación correcto.',
 '-3 -1;0 -2;-2 1;4 -4;2 3;-1 -4;-2 -3',(a,b)=>[coppia(a,b),a+segno(a,b)+b],
 [T`-3<-2<0`,T`-2=-3+1`],
 'Parti da meno tre e vai di un passo a destra. Arrivi a meno due, quindi meno due è il maggiore dei due numeri.|Start at minus three and move one step right. You reach minus two, so minus two is the larger number.|Empieza en menos tres y avanza un paso a la derecha. Llegas a menos dos, así que menos dos es el mayor.',asse)
 s(2,'Confronta le frazioni usando prodotti incrociati. I denominatori sono positivi.|Compare the fractions using cross products. Both denominators are positive.|Compara las fracciones mediante productos cruzados. Los dos denominadores son positivos.',
 '3 8 4 9;-5 6 -4 5;7 12 5 9;-7 10 -3 4;9 15 6 10;-11 14 -8 11',(a,b,c,d)=>{
 const k=segno(a*d,c*b);return[coppia(rapp(a,b),rapp(c,d)),righe(a*d+k+c*b,rapp(a,b)+k+rapp(c,d))]})
 s(3,'Moltiplica entrambi i membri per il numero $k$ e scrivi la nuova disuguaglianza vera.|Multiply both sides by $k$ and write the resulting true inequality.|Multiplica ambos miembros por $k$ y escribe la nueva desigualdad verdadera.',
 '-2 6 -3;2 7 -4;-9 -5 2;7 3 -5;0 -4 -6;-6 2 3;-4 5 -2',(a,d,k)=>[dati(a+segno(a,d)+d,'k='+k),a*k+segno(a*k,d*k)+d*k],
 [T`(-4)(-2)=8,\qquad5(-2)=-10`,T`-2<0\quad\Rightarrow\quad {<}\ \longmapsto\ {>}`],
 'Un fattore negativo inverte l’ordine. Verifica la nuova scrittura sulla retta. Otto si trova a destra di meno dieci.|A negative factor reverses the order. Check the result on a number line. Eight lies to the right of minus ten.|Un factor negativo invierte el orden. Comprueba el resultado en la recta. Ocho está a la derecha de menos diez.')
 parte('intervalli','Intervalli ed estremi|Intervals and endpoints|Intervalos y extremos',['disequazione','intervalli'])
 const sx=(a,chiuso)=>T`(-\infty,${a}${chiuso?']':')'}`
 const dx=(a,chiuso)=>T`${chiuso?'[':'('}${a},+\infty)`
 const estremi=(a,d,u,v)=>(u?'[':'(')+a+','+d+(v?']':')')
 const doppia=(a,d,u,v)=>a+(u?L:'<')+'x'+(v?L:'<')+d
 s(1,'Scrivi la condizione sotto forma di intervallo.|Write the condition as an interval.|Expresa la condición como intervalo.',
 '-4 3;3 0;0 2;5 1;-8 2;6 3;-3 2',(a,i)=>['x'+scegli(i)+a,i%2?dx(a,i>1):sx(a,i>1)],
 [T`x=-3\quad\Rightarrow\quad -3\le -3`,T`x<-3\quad\lor\quad x=-3`],
 'Includi il valore meno tre con la parentesi quadra. Verso meno infinito usa sempre la parentesi tonda.|Use a square bracket to include minus three. Always use a round bracket at negative infinity.|Incluye menos tres con un corchete. En menos infinito usa siempre un paréntesis.')
 s(2,'Traduci ciascun intervallo in una doppia disuguaglianza.|Translate each interval into a double inequality.|Convierte cada intervalo en una desigualdad doble.',
 '-5 1 1 0;2 8 0 1;-7 -2 0 0;0 9 1 1;-4 3 0 1;5 11 1 0',(a,d,u,v)=>[estremi(a,d,u,v),doppia(a,d,u,v)])
 s(3,'Elenca in ordine crescente tutti gli interi che appartengono all’intervallo.|List all integers in the interval in increasing order.|Enumera en orden creciente todos los enteros del intervalo.',
 '-5 3 1 1;1 9 0 0;-9 -1 0 1;-6 4 1 0;0 8 1 1;4 13 0 0;-7 2 0 1',(a,d,u,v)=>{
 const z=[];for(let i=Math.floor(a/2);i<=d/2;i++)if((i*2>a||u&&i*2===a)&&(i*2<d||v&&i*2===d))z.push(i)
 return[estremi(fr(a,2),fr(d,2),u,v),T`\{${z.join(',')}\}`]},
 [T`-\frac72<x\le1,\qquad x\in\mathbb Z`,T`x_{\min}=-3,\qquad x_{\max}=1`],
 'Meno tre è il primo intero a destra di meno sette mezzi. La parentesi quadra a destra autorizza a includere uno.|Minus three is the first integer to the right of negative seven halves. The closing square bracket includes one.|Menos tres es el primer entero a la derecha de menos siete medios. El corchete derecho permite incluir el uno.')
 parte('isolare','Isolare la variabile|Isolating the variable|Aislar la variable',['disequazioni-equivalenti','principi-equivalenza'])
 s(1,'Isola $x$ aggiungendo o sottraendo lo stesso numero ai due membri.|Isolate $x$ by adding or subtracting the same number on both sides.|Aísla $x$ sumando o restando el mismo número a ambos miembros.',
 '7 2 0;-4 5 3;8 11 1;-9 -6 2;3 -5 3;-7 0 1;-6 4 2',(c,d,k)=>[x(1,c)+scegli(k)+d,'x'+scegli(k)+(d-c)],
 [T`x-6+6\le4+6`,T`x+0\le10`],
 'Aggiungi sei a entrambi i membri per eliminare il termine negativo. Il verso rimane lo stesso e il valore dieci dà l’uguaglianza.|Add six on both sides to cancel the negative term. The order stays the same and ten gives equality.|Suma seis a ambos miembros para eliminar el término negativo. El sentido se mantiene y diez da la igualdad.')
 s(2,'Dividi per il coefficiente di $x$ e riduci le frazioni.|Divide by the coefficient of $x$ and simplify any fractions.|Divide por el coeficiente de $x$ y reduce las fracciones.',
 '3 15 0;-4 12 1;6 -9 3;-5 -7 2;-8 0 0;7 -14 2',(a,d,k)=>[x(a)+scegli(k)+d,ris(a,scegli(k),d)])
 s(3,'Isola $x$ in due passaggi. Controlla il segno del divisore.|Isolate $x$ in two steps. Check the sign of the divisor.|Aísla $x$ en dos pasos. Comprueba el signo del divisor.',
 '3 -7 5 3;-2 5 -3 0;7 -6 2 2;-6 -3 9 1;4 5 3 0;-8 4 14 3;-3 7 19 2',(a,c,d,k)=>[x(a,c)+scegli(k)+d,ris(a,scegli(k),d-c)],
 [T`-3x\le19-7=12`,T`\frac{-3x}{-3}\ge\frac{12}{-3}`],
 'Sottrai sette e poi dividi per meno tre invertendo il verso. Sostituendo zero, la disuguaglianza iniziale risulta vera.|Subtract seven and divide by minus three, reversing the sign. Substituting zero makes the original inequality true.|Resta siete y divide por menos tres invirtiendo el sentido. Al sustituir cero la desigualdad inicial es verdadera.')
 parte('sviluppare','Termini simili, parentesi e frazioni|Like terms, brackets and fractions|Términos semejantes, paréntesis y fracciones',['disequazione-primo-grado','metodo-risoluzione','disequazioni-con-frazioni'])
 s(1,'Raccogli i termini in $x$ a sinistra e i numeri a destra. Risolvi la disequazione.|Collect the terms in $x$ on the left and the constants on the right. Solve the inequality.|Agrupa los términos con $x$ a la izquierda y los números a la derecha. Resuelve la desigualdad.',
 '5 2 3 8 0;7 -5 4 7 3;2 9 5 -3 2;-3 1 4 5 1;6 -2 -1 12 0;-5 6 -2 11 3',(a,c,d,h,k)=>[x(a,c)+scegli(k)+x(d,h),ris(a-d,scegli(k),h-c)])
 s(2,'Applica la proprietà distributiva prima di isolare $x$.|Use the distributive property before isolating $x$.|Aplica la propiedad distributiva antes de aislar $x$.',
 '2 3 4 -8 0;5 -2 3 1 3;-3 4 2 3 0;6 -3 -1 10 2;-2 -5 -4 6 1;4 7 5 8 1;3 -4 5 6 3',(a,c,d,h,k)=>[a+'('+x(1,c)+')'+scegli(k)+x(d,h),ris(a-d,scegli(k),h-a*c)],
 [T`3x-12\ge5x+6`,T`3x-5x\ge6+12`,T`-2x\ge18`],
 'Moltiplica per tre entrambi i termini della parentesi. Quando dividi per meno due, il maggiore o uguale diventa minore o uguale.|Multiply both terms inside the brackets by three. Dividing by minus two changes greater than or equal to into less than or equal to.|Multiplica por tres los dos términos del paréntesis. Al dividir por menos dos, mayor o igual pasa a menor o igual.')
 s(3,'Elimina i denominatori con un multiplo comune positivo e risolvi.|Clear the denominators with a positive common multiple and solve.|Elimina los denominadores con un múltiplo común positivo y resuelve.',
 '4 3 -1 2 0;-5 4 7 6 1;2 5 -4 3 2;1 2 -8 7 3;-4 6 3 4 0;8 3 1 9 2;-1 4 2 3 1',(c,a,h,d,k)=>[rapp(x(1,c),a)+scegli(k)+rapp(x(1,h),d),ris(d-a,scegli(k),a*h-d*c)],
 [T`12\cdot\frac{x-1}{4}>12\cdot\frac{x+2}{3}`,T`3x-3>4x+8`,T`-x>11`],
 'Dodici è positivo e lascia invariato il verso. Il cambio di verso avviene solo all’ultimo passaggio quando moltiplichi per meno uno.|Twelve is positive and preserves the order. Reverse the sign only at the last step when multiplying by minus one.|Doce es positivo y mantiene el sentido. Invierte el signo solo en el último paso al multiplicar por menos uno.')

 parte('costanti','Quando la variabile scompare|When the variable cancels|Cuando desaparece la variable',['sempre-mai-verificate','principi-equivalenza'])
 const vero=(a,k,d)=>[a<d,a>d,a<=d,a>=d][k]
 const tutto=(a,k,d)=>'S='+(vero(a,k,d)?R:vuoto)
 s(1,'Stabilisci se la condizione vale per tutti i numeri reali o per nessuno.|Decide whether the condition holds for all real numbers or for none.|Indica si la condición se cumple para todos los números reales o para ninguno.',
 '3 0;1 1;-5 2;0 3;0 0;-4 1;0 2',(d,k)=>['0x'+scegli(k)+d,tutto(0,k,d)],
 [T`0\cdot x=0\qquad\forall x\in\mathbb R`,T`0\le0`],
 'Il minore o uguale ammette l’uguaglianza. Moltiplicare per zero dà sempre zero, qualunque valore reale tu scelga.|Less than or equal to allows equality. Multiplication by zero always gives zero, whatever real value you choose.|Menor o igual admite la igualdad. Multiplicar por cero siempre da cero, sea cual sea el valor real elegido.')
 s(2,'Sottrai lo stesso termine in $x$ dai due membri e scrivi l’insieme delle soluzioni.|Subtract the same term in $x$ from both sides and give the solution set.|Resta el mismo término en $x$ a ambos miembros y escribe el conjunto solución.',
 '3 5 -2 0;-2 1 4 2;7 -4 -9 3;5 6 6 1;-4 -2 0 0;2 -1 -7 2',(a,c,d,k)=>[x(a,c)+scegli(k)+x(a,d),tutto(c,k,d)])
 s(3,'Sviluppa entrambe le parentesi e scrivi l’insieme delle soluzioni reali.|Expand both sets of brackets and give the real solution set.|Desarrolla los dos paréntesis y escribe el conjunto de soluciones reales.',
 '2 3 2 -1 3;3 4 2 5 1;4 -2 3 -2 0;2 5 5 2 2;5 -3 2 -4 3;6 1 3 2 0;3 -2 2 -3 1',(a,c,d,h,k)=>[a+'('+x(d,c)+')'+scegli(k)+d+'('+x(a,h)+')',tutto(a*c,k,d*h)],
 [T`6x-6>6x-6`,T`-6>-6\quad\Longleftrightarrow\quad0>0`],
 'I due membri coincidono per ogni valore. Un numero non può superare se stesso, quindi nessun numero reale soddisfa la richiesta.|Both sides agree at every value. A number cannot exceed itself, so no real number satisfies the condition.|Los dos miembros coinciden para todo valor. Ningún número puede ser mayor que sí mismo, así que no hay solución real.')
 const sys=(a,d)=>T`\begin{cases}${a}\\${d}\end{cases}`
 const inter=(l,h,u,v)=>l<h?estremi(l,h,u,v):l===h&&u&&v?T`\{${l}\}`:vuoto
 parte('sistemi','Condizioni simultanee|Simultaneous conditions|Condiciones simultáneas',['sistema-disequazioni','schema-sistema','intervalli'])
 s(1,'Trova l’intersezione delle due condizioni e scrivila come intervallo.|Find the intersection of the two conditions as an interval.|Halla la intersección de las dos condiciones y escríbela como intervalo.',
 '-7 1 0 1;-1 8 1 0;0 4 1 1;3 9 0 0;-6 -2 1 1;-3 2 0 0',(l,h,u,v)=>[sys('x'+(u?G:'>')+l,'x'+(v?L:'<')+h),inter(l,h,u,v)])
 s(2,'Risolvi separatamente e conserva i numeri che verificano entrambe le righe. Considera anche il caso di un solo numero.|Solve separately and keep the numbers satisfying both rows. Allow for a single value too.|Resuelve por separado y conserva los números que cumplen ambas filas. Considera también el caso de un solo número.',
 '2 1 4 0;3 2 2 1;4 5 3 1;2 -3 -3 0;5 -1 2 1;3 0 -2 0;4 3 3 1',(a,l,h,u)=>[sys(x(a)+G+(a*l),x(1,-2)+(u?L:'<')+(h-2)),inter(l,h,1,u)],
 [T`4x\ge12\quad\Longrightarrow\quad x\ge3`,T`x-2\le1\quad\Longrightarrow\quad x\le3`,T`3\le x\le3`],
 'La prima riga esclude i numeri più piccoli di tre. La seconda esclude i più grandi. Entrambe ammettono il tre.|The first row rules out values below three. The second rules out those above it. Both allow three.|La primera fila excluye los números menores que tres. La segunda excluye los mayores. Ambas admiten el tres.')
 s(3,'Risolvi il sistema. Nella prima riga il coefficiente di $x$ è negativo.|Solve the system. The first row has a negative coefficient of $x$.|Resuelve el sistema. El coeficiente de $x$ es negativo en la primera fila.',
 '2 4 -2;5 1 3;4 -1 -4;7 2 2;3 6 1;6 0 -5;3 4 -1',(a,h,l)=>[sys(x(-a,2)+G+(2-a*h),x(2,-3)+'>'+(2*l-3)),inter(l,h,0,1)],
 [T`-3x\ge-12\quad\Longrightarrow\quad x\le4`,T`2x>-2\quad\Longrightarrow\quad x>-1`,T`-1<x\le4`],
 'Dividi la prima riga per meno tre dopo aver sottratto due. Il limite superiore è incluso. Nella seconda riga la disuguaglianza è stretta.|After subtracting two divide the first row by minus three. The upper endpoint is included. The second inequality is strict.|Tras restar dos divide la primera fila por menos tres. El extremo superior está incluido. La segunda desigualdad es estricta.')
 const est=(u,v,chiuso)=>sx(u,chiuso)+T`\cup`+dx(v,chiuso)
 parte('segni','Segno, prodotti e quozienti|Signs, products and quotients|Signos, productos y cocientes',['segno-primo-grado','segno-prodotto','schema-dei-segni','disequazioni-fratte'])
 s(1,'Trova lo zero dell’espressione e l’intervallo in cui il suo valore è positivo.|Find the zero of the expression and the interval where its value is positive.|Calcula el cero de la expresión y el intervalo donde es positiva.',
 '2 -8;-3 6;4 3;-7 -14;5 -9;-2 -1;3 12',(a,c)=>{const u=fr(-c,a);return[x(a,c),dati('x_0='+u,'I_{+}='+(a>0?dx(u,0):sx(u,0)))]},
 [T`3x+12=0\quad\Longrightarrow\quad x=-4`,T`3x+12>0\quad\Longrightarrow\quad x>-4`],
 'Il coefficiente è positivo, quindi il valore cresce passando da sinistra a destra. Nel punto meno quattro il valore è nullo e resta escluso dall’intervallo positivo.|The coefficient is positive, so the value increases from left to right. At minus four the value is zero and is excluded from the positive interval.|El coeficiente es positivo, así que el valor crece de izquierda a derecha. En menos cuatro el valor es cero y queda fuera del intervalo positivo.')
 s(2,'Trova gli zeri dei due fattori e risolvi studiando i segni.|Find the zeros of the two factors and solve using signs.|Halla los ceros de los factores y resuelve estudiando los signos.',
 '-2 3 0;-4 5 1;-7 -1 2;2 8 3;-5 6 0;1 9 1',(u,v,k)=>['('+x(1,-u)+')('+x(1,-v)+')'+scegli(k)+'0',k%2?est(u,v,k>1):estremi(u,v,k>1,k>1)])
 s(3,'Risolvi la disequazione fratta. Escludi sempre lo zero del denominatore.|Solve the rational inequality. Always exclude the zero of the denominator.|Resuelve la desigualdad racional. Excluye siempre el cero del denominador.',
 '-2 4 2;5 -3 3;1 7 0;-1 -6 1;3 9 3;6 2 2;-3 5 3',(u,v,k)=>{
 const l=Math.min(u,v),h=Math.max(u,v),a=k>1&&l===u,c=k>1&&h===u
 return [rapp(x(1,-u),x(1,-v))+scegli(k)+'0',k%2?sx(l,a)+T`\cup`+dx(h,c):estremi(l,h,a,c)]},
 [T`x+3=0\ \Rightarrow\ x=-3,\qquad x\ne5`,T`x<-3\quad\lor\quad x>5\quad\Rightarrow\quad \frac{x+3}{x-5}>0`,T`\frac{-3+3}{-3-5}=0`],
 'Fuori dai due punti critici scegli le regioni in cui i segni concordano. Tra meno tre e cinque il quoziente è negativo. Includi lo zero del numeratore ed escludi cinque.|Away from the critical points choose regions where signs agree. Between minus three and five the quotient is negative. Include the numerator zero and exclude five.|Fuera de los puntos críticos elige las zonas donde coinciden los signos. Entre menos tres y cinco el cociente es negativo. Incluye el cero del numerador y excluye cinco.')
 parte('problemi','Dal testo al numero intero|From a problem to an integer|Del enunciado al número entero',['problemi-disequazioni','principi-equivalenza'])
 s(1,'Hai $B$ euro e ogni quaderno costa $c$ euro. Quanti quaderni interi puoi acquistare al massimo?|You have $B$ euros and each notebook costs $c$ euros. How many whole notebooks can you buy at most?|Tienes $B$ euros y cada cuaderno cuesta $c$ euros. ¿Cuántos cuadernos enteros puedes comprar como máximo?',
 '17 3;28 5;31 4;23 2;44 7;54 6',(u,c)=>[dati('B='+u,'c='+c),T`${c}n\le ${u},\quad n_{\max}=${Math.floor(u/c)}`])
 s(2,'In una scatola ci sono $a$ schede. Aggiungi solo blocchi da $k$ schede. Quanti blocchi servono come minimo per raggiungere almeno $N$ schede?|A box contains $a$ cards. Add only packs of $k$ cards. What is the smallest number of packs needed to reach at least $N$ cards?|Una caja tiene $a$ fichas. Solo añades paquetes de $k$ fichas. ¿Cuántos paquetes necesitas como mínimo para llegar al menos a $N$ fichas?',
 '12 5 41;7 6 50;23 4 59;14 8 65;31 3 66;16 9 89;11 6 48',(a,k,n)=>[dati('a='+a,'k='+k,'N='+n),T`${a}+${k}n\ge ${n},\quad n_{\min}=${Math.ceil((n-a)/k)}`],
 [T`11+6n\ge48\quad\Longrightarrow\quad n\ge\frac{37}{6}`,T`11+6\cdot6=47,\qquad 11+6\cdot7=53`],
 'Sei blocchi lasciano una scheda in meno del necessario. Il primo intero che raggiunge la soglia è sette.|Six packs leave you one card short. Seven is the first integer that reaches the target.|Con seis paquetes falta una ficha. Siete es el primer entero que alcanza el objetivo.')
 s(3,'Il piano A costa $f$ euro fissi più $a$ euro per ingresso. Il piano B costa $b$ euro per ingresso senza quota fissa. Da quanti ingressi interi A costa strettamente meno di B?|Plan A costs a fixed $f$ euros plus $a$ euros per visit. Plan B costs $b$ euros per visit with no fixed fee. What is the first whole number of visits for which A is strictly cheaper than B?|El plan A cuesta $f$ euros fijos más $a$ euros por visita. El plan B cuesta $b$ euros por visita sin cuota fija. ¿Desde cuántas visitas enteras es A estrictamente más barato que B?',
 '18 2 5;25 4 8;32 3 7;21 2 6;40 5 11;36 6 9;24 3 7',(c,a,d)=>[dati('f='+c,'a='+a,'b='+d),T`n>${fr(c,d-a)},\quad n_{\min}=${Math.floor(c/(d-a))+1}`],
 [T`24+3n<7n\quad\Longrightarrow\quad 24<4n`,T`n>6,\qquad n\in\mathbb N`,T`24+3\cdot7=45<49`],
 'Con sei ingressi i costi coincidono. Poiché chiediamo un risparmio effettivo, passa al numero intero successivo.|At six visits the costs are equal. Since an actual saving is required, move to the next integer.|Con seis visitas los costes coinciden. Como se exige un ahorro real, pasa al entero siguiente.')
}
