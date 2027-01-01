// Ogni brano descrive un insieme finito di situazioni compatibili.
// Le risposte sono determinate su tutte le situazioni, incluse quelle limite.
const t=String.raw
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const prodotto=(...assi)=>assi.reduce((v,asse)=>v.flatMap(r=>asse.map(x=>[...r,x])),[[]])
const bool=n=>prodotto(...Array(n).fill([0,1]))
const stesse=(...v)=>new Set(v).size===v.length
const implica=(p,q)=>!p||q
const giudizio=[
 'Impossibile|Impossible|Imposible|Unmöglich',
 'Indeterminata|Undetermined|Indeterminada|Unbestimmt',
 'Certa|Certain|Segura|Sicher'
].map(s=>s.split('|').map(z=>t`\text{${z}}`))
const comandi=[
 'Classifica ogni affermazione come certa, impossibile o indeterminata.',
 'Classify each claim as certain, impossible or undetermined.',
 'Clasifica cada afirmación como segura, imposible o indeterminada.',
 'Ordne jede Aussage als sicher, unmöglich oder unbestimmt ein.'
]
export default function(b) {
 function parte(id,titolo,ancora){b.parte(id,titolo,[ancora])}
 function blocco(l,testo,casi,domande,passi,nota) {
  const frase=testo.split('|').map((x,i)=>x+' '+comandi[i])
  if(!casi.length||domande.length!==(nota?9:8))throw Error(testo)
  b.gruppo(frase)
  domande.forEach(([q,prova],i)=>{
    const veri=casi.filter(v=>prova(...v)).length
    const r=giudizio[veri===0?0:veri===casi.length?2:1]
    if(i<8)b.es(l,q,r)
    else b.guida(frase,[q,...passi,r],nota)
  })
 }
 // A ogni conteggio intero si applicano i limiti ricavati dal testo.
 parte('vincoli-numerici','Cosa consentono i dati|What the data allow|Qué permiten los datos|Was die Daten zulassen','dati-e-proposizioni')
 blocco(1,'Un corriere ha 18 pacchi. Ne consegna 7 al mattino e da 4 a 8 nel pomeriggio. Sia $R$ il numero rimasto in furgone, senza altri movimenti.|A courier starts with 18 parcels, delivers 7 in the morning and 4 to 8 in the afternoon. Let $R$ be the number left in the van, with no other changes.|Un repartidor tiene 18 paquetes. Entrega 7 por la mañana y entre 4 y 8 por la tarde. Sea $R$ el número restante en la furgoneta, sin otros cambios.|Ein Kurier hat 18 Pakete. Er liefert vormittags 7 und nachmittags 4 bis 8 aus. Ohne weitere Änderungen bleiben $R$ Pakete im Wagen.',
 seq(4,8).map(x=>[18-7-x]),[
 ['R=4',r=>r===4],['R>7',r=>r>7],['R<8',r=>r<8],['R=2',r=>r===2],
 ['R=7',r=>r===7],[t`R\ge 3`,r=>r>=3],['2R>10',r=>2*r>10],['R+7=18',r=>r+7===18],
 [t`R\le 5`,r=>r<=5]
 ],['18-7=11','11-8=3,\\quad 11-4=7'],
 'Con otto consegne pomeridiane restano tre pacchi. Con quattro ne restano sette. I due casi ammessi danno risposte opposte.|Eight afternoon deliveries leave three parcels. Four leave seven. These two permitted cases give opposite answers.|Con ocho entregas por la tarde quedan tres paquetes. Con cuatro quedan siete. Los dos casos admisibles dan respuestas opuestas.|Bei acht Zustellungen am Nachmittag bleiben drei Pakete übrig, bei vier bleiben sieben. Die beiden zulässigen Fälle ergeben verschiedene Antworten.')
 blocco(2,'I 24 posti di un corso sono tutti occupati. Dieci iscritti vengono da Roma, $M$ da Milano e $T$ da Torino. Ogni iscritto proviene da una sola delle tre città e $M>T>0$.|All 24 places in a course are filled. Ten students are from Rome, $M$ from Milan and $T$ from Turin. Each is from exactly one of these cities and $M>T>0$.|Las 24 plazas de un curso están ocupadas. Diez alumnos son de Roma, $M$ de Milán y $T$ de Turín. Cada uno procede de una sola de esas ciudades y $M>T>0$.|Alle 24 Kursplätze sind belegt. Zehn Personen kommen aus Rom, $M$ aus Mailand und $T$ aus Turin. Jede kommt aus genau einer dieser Städte und $M>T>0$.',
 seq(1,6).map(y=>[14-y,y]),[
 ['M=7',m=>m===7],['T<7',(m,y)=>y<7],['M>10',m=>m>10],['M-T=3',(m,y)=>m-y===3],
 ['M=2T',(m,y)=>m===2*y],['M+T=14',(m,y)=>m+y===14],['M-T=2',(m,y)=>m-y===2],[t`M\le13`,m=>m<=13]])
 blocco(3,'Un bilancio ripartisce 30 crediti interi tra tre progetti $A,B,C$. Ognuno riceve almeno 5 crediti. Il primo riceve il doppio del secondo e il terzo meno del primo. Le lettere indicano gli importi.|A budget assigns 30 whole credits to three projects $A,B,C$. Each gets at least 5. The first gets twice as much as the second, and the third less than the first. Letters denote amounts.|Un presupuesto reparte 30 créditos enteros entre tres proyectos $A,B,C$. Cada uno recibe al menos 5. El primero recibe el doble que el segundo y el tercero menos que el primero. Las letras indican los importes.|Ein Budget verteilt 30 ganze Einheiten auf drei Projekte $A,B,C$. Jedes erhält mindestens 5. Das erste bekommt doppelt so viel wie das zweite und das dritte weniger als das erste. Die Buchstaben stehen für die Beträge.',
 seq(5,10).map(y=>[2*y,y,30-3*y]).filter(([x,y,z])=>z>=5&&z<x),[
 ['A=12',a=>a===12],['B>6',(a,y)=>y>6],['B>C',(a,y,z)=>y>z],['C=8',(a,y,z)=>z===8],
 ['A+C=23',(a,y,z)=>a+z===23],['C<10',(a,y,z)=>z<10],['A-B=C',(a,y,z)=>a-y===z],['C=6',(a,y,z)=>z===6],
 [t`B\le8`,(a,y)=>y<=8]
 ],['2B+B+C=30',t`3B\le25,\quad B\in\mathbb N`],
 'Dopo aver riservato cinque crediti al terzo progetto, ne restano al massimo venticinque per tre quote uguali. La nona unità per quota richiederebbe ventisette crediti.|Reserving five credits for the third project leaves at most twenty-five for three equal shares. Nine per share would require twenty-seven credits.|Tras reservar cinco créditos al tercer proyecto quedan como máximo veinticinco para tres partes iguales. Nueve por parte exigirían veintisiete créditos.|Nach Abzug von fünf Einheiten für das dritte Projekt bleiben höchstens fünfundzwanzig für drei gleiche Anteile. Neun pro Anteil würden siebenundzwanzig erfordern.')

 parte('insiemi','Insiemi e testimoni|Sets and witnesses|Conjuntos y testigos|Mengen und Beispiele','quantificatori-e-insiemi')
 blocco(1,t`In un archivio di sei lettere, ogni lettera firmata $F$ è datata $D$. Tre lettere sono firmate. Le barre indicano il numero di lettere.|In an archive of six letters, every signed letter $F$ is dated $D$. Three letters are signed. Bars denote set size.|En un archivo de seis cartas, toda carta firmada $F$ lleva fecha $D$. Tres cartas están firmadas. Las barras indican el tamaño del conjunto.|In einem Archiv mit sechs Briefen ist jeder unterschriebene Brief $F$ datiert $D$. Drei Briefe sind unterschrieben. Die Striche geben die Anzahl an.`,
 seq(3,6).map(d=>[d]),[
 [t`|D|=2`,d=>d===2],[t`D=F`,d=>d===3],[t`|F\cap D|=3`,d=>Math.min(3,d)===3],
 [t`|D\setminus F|=4`,d=>d-3===4],[t`|F\cup D|=6`,d=>d===6],[t`|D|\ge3`,d=>d>=3],
 [t`|D|=|F|+1`,d=>d===4],[t`|F\setminus D|=0`,d=>d>=3],[t`D\subseteq F`,d=>d===3]
 ],[t`F\subseteq D,\quad |F|=3`,t`|D|\in\{3,4,5,6\}`],
 'Se soltanto le tre lettere firmate hanno la data, i due insiemi coincidono. Una quarta lettera datata senza firma basta a smentire l’inclusione inversa.|If only the three signed letters are dated, the sets coincide. A fourth dated letter without a signature disproves the converse inclusion.|Si solo las tres cartas firmadas llevan fecha, los conjuntos coinciden. Una cuarta carta fechada sin firma refuta la inclusión inversa.|Sind nur die drei unterschriebenen Briefe datiert, sind die Mengen gleich. Ein vierter datierter Brief ohne Unterschrift widerlegt die umgekehrte Inklusion.')
 blocco(2,'Fra 20 aziende, 12 esportano in Asia e 11 in Europa. Siano $x$ le aziende che esportano in entrambe, $y$ in nessuna delle due.|Of 20 firms, 12 export to Asia and 11 to Europe. Let $x$ count firms exporting to both and $y$ those exporting to neither.|De 20 empresas, 12 exportan a Asia y 11 a Europa. Sea $x$ el número que exporta a ambas y $y$ el que no exporta a ninguna.|Von 20 Firmen exportieren 12 nach Asien und 11 nach Europa. $x$ zählt die Firmen mit Export in beide Regionen, $y$ die Firmen ohne Export in diese Regionen.',
 seq(3,11).map(x=>[x,x-3]),[
 ['x=3',x=>x===3],['x<3',x=>x<3],['x-y=3',(x,y)=>x-y===3],['y=0',(x,y)=>y===0],
 ['x=12',x=>x===12],[t`y\le8`,(x,y)=>y<=8],['x+y=12',(x,y)=>x+y===12],['x=2y',(x,y)=>x===2*y]])
 blocco(3,'In una squadra di 16 persone tutte conoscono almeno una fra tre lingue. Le conoscono rispettivamente in 9, 8 e 4. Siano $u,v,w$ le persone che conoscono rispettivamente una, due o tre lingue del gruppo, in numero esatto.|In a team of 16 everyone knows at least one of three languages. The three counts are 9, 8 and 4. Let $u,v,w$ count people who know exactly one, two or three of these languages respectively.|En un equipo de 16 todos conocen al menos uno de tres idiomas. Los tres recuentos son 9, 8 y 4. Sean $u,v,w$ las personas que conocen exactamente uno, dos o tres de estos idiomas, respectivamente.|In einem Team von 16 beherrschen alle mindestens eine von drei Sprachen. Die Anzahlen sind 9, 8 und 4. Mit $u,v,w$ werden Personen mit genau einer, zwei bzw. drei dieser Sprachen gezählt.',
 seq(0,2).map(w=>[11+w,5-2*w,w]),[
 ['w=3',(u,v,w)=>w===3],['v=3',(u,v)=>v===3],['v>0',(u,v)=>v>0],['u=10',u=>u===10],
 ['u-w=11',(u,v,w)=>u-w===11],['u=13',u=>u===13],['v=2',(u,v)=>v===2],['u+v=16',(u,v)=>u+v===16],
 [t`v+w\ge3`,(u,v,w)=>v+w>=3]
 ],['u+v+w=16','u+2v+3w=21',t`v+2w=5\ \Rightarrow\ w\le2`,t`v+w=5-w\ge3`],
 'Le cinque presenze oltre la prima sono distribuite tra persone che ne aggiungono una o due. Due persone da sole ne aggiungerebbero al massimo quattro.|The five counts beyond the first per person come from people contributing one or two extra counts each. Two people alone could contribute at most four.|Las cinco menciones adicionales proceden de personas que aportan una o dos más. Dos personas solo podrían aportar cuatro como máximo.|Die fünf zusätzlichen Nennungen stammen von Personen mit je einer oder zwei zusätzlichen Sprachen. Zwei Personen allein könnten höchstens vier beitragen.')


 // Affermazioni singole e composte. La disgiunzione è inclusiva.
 function logica(l,testo,lettere,regola,espressioni,passi,nota) {
  const segni={'+':t`\lor`,'&':t`\land`,'>':t`\Rightarrow`,'=':t`\Leftrightarrow`}
  const letterale=x=>(x[0]==='!'?t`\neg `:'')+x.at(-1)
  const valore=(x,v)=>Boolean(v[lettere.indexOf(x.at(-1))])!==(x[0]==='!')
  const domande=espressioni.split(' ').map(expr=>{
   const [x,op,y]=expr.split(/([+&>=])/)
   if(!lettere.includes(x.at(-1))||y&&!lettere.includes(y.at(-1)))throw Error(expr)
   if(!op)return [letterale(x),(...v)=>valore(x,v)]
   return [letterale(x)+' '+segni[op]+' '+letterale(y),(...v)=>{
    const a=valore(x,v),d=valore(y,v)
    return ({'+':a||d,'&':a&&d,'>':implica(a,d),'=':a===d})[op]
   }]
  })
  blocco(l,testo,bool(lettere.length).filter(v=>regola(...v)),domande,passi,nota)
 }
 parte('condizioni','Requisiti e conseguenze|Requirements and consequences|Requisitos y consecuencias|Voraussetzungen und Folgen','condizioni-e-implicazioni')
 logica(1,'Per il prestito $P$ è necessaria la tessera $T$. Un deposito $D$ garantisce il prestito. Oggi la tessera è valida. Le lettere indicano eventi che si verificano oggi.|A loan $P$ requires a valid card $T$. A deposit $D$ guarantees a loan. The card is valid today. Letters denote events today.|Para el préstamo $P$ se exige un carné válido $T$. Un depósito $D$ garantiza el préstamo. Hoy el carné es válido. Las letras indican eventos de hoy.|Für die Ausleihe $P$ ist eine gültige Karte $T$ erforderlich. Eine Kaution $D$ garantiert die Ausleihe. Die Karte ist heute gültig. Die Buchstaben beziehen sich auf heute.',
 'PTD',(p,a,d)=>a&&implica(p,a)&&implica(d,p),'P !T D P&!D D&!P P>T T>P !D+P P>D',
 [t`D\Rightarrow P\Rightarrow T`,t`(P,T,D)=(1,1,1)`,t`(P,T,D)=(1,1,0)`],
 'Il deposito basta per ottenere il prestito. Si può però concedere il prestito anche a chi ha solo la tessera. Nelle due righe uno indica vero e zero falso.|A deposit secures the loan. A loan may also be granted to a cardholder without a deposit. In the two rows one means true and zero false.|El depósito basta para obtener el préstamo. También se puede conceder a quien solo tiene carné. En las dos filas uno indica verdadero y cero falso.|Die Kaution sichert die Ausleihe. Auch mit der Karte allein ist eine Ausleihe möglich. In den beiden Zeilen steht eins für wahr und null für falsch.')
 logica(2,'Se parte una campagna $C$, viene spedito un avviso $A$. L’avviso richiede la firma $F$. Se la firma manca, il sito espone un messaggio $M$. Oggi il sito non espone messaggi.|Launching a campaign $C$ triggers a notice $A$. Sending the notice requires a signature $F$. Without a signature the site displays a message $M$. No message is displayed today.|Lanzar una campaña $C$ implica enviar un aviso $A$. El aviso requiere la firma $F$. Si falta la firma, la web muestra un mensaje $M$. Hoy no hay mensaje.|Bei Kampagnenstart $C$ wird ein Hinweis $A$ versandt. Dafür ist eine Unterschrift $F$ erforderlich. Fehlt sie, zeigt die Website eine Meldung $M$. Heute ist keine Meldung zu sehen.',
 'CAFM',(c,a,f,m)=>implica(c,a)&&implica(a,f)&&implica(!f,m)&&!m,'F C !A !F+M A&!C C&!A A>C !A>!C')
 logica(3,'Un ordine viene spedito $S$ esattamente quando il pagamento è registrato $P$ e il pacco è pronto $R$. Un ordine urgente $U$ ha sempre il pacco pronto. Oggi l’ordine non è stato spedito.|An order ships $S$ exactly when payment is recorded $P$ and the parcel is ready $R$. Urgent orders $U$ are always ready. The order has not shipped today.|Un pedido se envía $S$ exactamente cuando consta el pago $P$ y el paquete está listo $R$. Los pedidos urgentes $U$ siempre están listos. Hoy el pedido no se ha enviado.|Eine Bestellung wird genau dann versandt $S$, wenn die Zahlung erfasst $P$ und das Paket fertig $R$ ist. Eilbestellungen $U$ sind immer fertig. Heute wurde die Bestellung nicht versandt.',
 'SPRU',(s,p,r,u)=>s===p*r&&implica(u,r)&&!s,'!P !R U&P !P+!R !U>R R&!P !U&!R P>!R U>!P',
 [t`U\Rightarrow R,\quad \neg S`,t`P\land R\Rightarrow S`,t`U\land P\Rightarrow S`],
 'Se l’ordine fosse urgente, il pacco sarebbe pronto. Con il pagamento registrato dovrebbe partire. La mancata spedizione esclude quindi che urgenza e pagamento coesistano.|An urgent parcel would be ready. With payment recorded it would have to ship. Failure to ship rules out urgency and recorded payment occurring together.|Un pedido urgente estaría listo. Con el pago registrado tendría que salir. La falta de envío descarta que concurran urgencia y pago registrado.|Eine Eilbestellung wäre fertig. Bei erfasster Zahlung müsste sie versandt werden. Der fehlende Versand schließt das gemeinsame Vorliegen beider Bedingungen aus.')

 parte('posizioni','Ordini e assegnazioni|Orders and assignments|Órdenes y asignaciones|Reihenfolgen und Zuordnungen','vincoli-e-ordinamenti')
 const ordini=n=>prodotto(...Array(n).fill(seq(1,n))).filter(v=>stesse(...v))
 blocco(1,'Tre relatori occupano, uno per volta, i posti da 1 a 3. Le lettere $A,B,C$ sono le loro posizioni. Il primo relatore in elenco, $A$, interviene prima di $B$.|Three speakers take slots 1 to 3, one each. Letters $A,B,C$ are their positions. The first speaker on the list, $A$, speaks before $B$.|Tres ponentes ocupan los turnos del 1 al 3, uno por turno. Las letras $A,B,C$ indican sus posiciones. El primero de la lista, $A$, habla antes que $B$.|Drei Personen belegen je einen der Vortragsplätze 1 bis 3. Die Buchstaben $A,B,C$ geben ihre Positionen an. Die erste Person auf der Liste, $A$, spricht vor $B$.',
 ordini(3).filter(([a,b])=>a<b),[
 ['A=1',a=>a===1],['B=1',(a,b)=>b===1],['C=2',(a,b,c)=>c===2],['A<3',a=>a<3],['B-C=2',(a,b,c)=>b-c===2],
 ['A+B=3',(a,b)=>a+b===3],['C>A',(a,b,c)=>c>a],[t`B\ge2`,(a,b)=>b>=2],['B=A+1',(a,b)=>a+1===b]
 ],[t`(A,B,C)=(1,2,3)`,t`(A,B,C)=(1,3,2)`],
 'Il primo ordine mostra due interventi consecutivi. Nel secondo si inserisce il terzo relatore. Entrambi rispettano la precedenza richiesta.|In the first order the talks are consecutive. In the second the third speaker comes between them. Both meet the precedence rule.|En el primer orden las intervenciones son consecutivas. En el segundo se intercala el tercer ponente. Ambos respetan la precedencia.|Im ersten Fall folgen die Vorträge direkt aufeinander. Im zweiten liegt der dritte Vortrag dazwischen. Beide erfüllen die Vorgabe.')
 blocco(2,'Quattro colli hanno posizioni distinte $A,B,C,D$ da 1 a 4 su un nastro. Il collo $C$ segue subito $A$. Il collo $D$ precede $B$.|Four parcels have different positions $A,B,C,D$ from 1 to 4 on a belt. Parcel $C$ immediately follows $A$. Parcel $D$ precedes $B$.|Cuatro paquetes ocupan posiciones distintas $A,B,C,D$ del 1 al 4 en una cinta. El paquete $C$ sigue de inmediato a $A$. El paquete $D$ precede a $B$.|Vier Pakete haben verschiedene Positionen $A,B,C,D$ von 1 bis 4 auf einem Band. Paket $C$ folgt unmittelbar auf $A$. Paket $D$ kommt vor $B$.',
 ordini(4).filter(([a,b,c,d])=>c===a+1&&d<b),[
 ['D=2',(a,b,c,d)=>d===2],['B=3',(a,b)=>b===3],['D<A',(a,b,c,d)=>d<a],['C=4',(a,b,c)=>c===4],
 ['D+B=5',(a,b,c,d)=>d+b===5],['C-A=1',(a,b,c)=>c-a===1],['A<B',(a,b)=>a<b],[t`C\ne1`,(a,b,c)=>c!==1]])
 blocco(3,'Cinque campagne partono una al giorno, dal giorno 1 al 5. Le lettere $A,B,C,D,E$ indicano i giorni. La campagna $C$ parte due giorni dopo $A$, mentre $E$ precede $B$. Il giorno 3 è escluso per $D$.|Five campaigns start one per day on days 1 to 5. Letters $A,B,C,D,E$ denote the days. Campaign $C$ starts two days after $A$, while $E$ precedes $B$. Day 3 is excluded for $D$.|Cinco campañas empiezan una por día, del día 1 al 5. Las letras $A,B,C,D,E$ indican los días. La campaña $C$ empieza dos días después de $A$ y $E$ precede a $B$. El día 3 queda excluido para $D$.|An den Tagen 1 bis 5 beginnt je eine Kampagne. Die Buchstaben $A,B,C,D,E$ stehen für die Tage. Kampagne $C$ beginnt zwei Tage nach $A$ und $E$ vor $B$. Für $D$ ist Tag 3 ausgeschlossen.',
 ordini(5).filter(([a,b,c,d,e])=>c===a+2&&e<b&&d!==3),[
 ['A=3',a=>a===3],['E=4',(a,b,c,d,e)=>e===4],['C=2',(a,b,c)=>c===2],['A+C=7',(a,b,c)=>a+c===7],
 ['B-E=4',(a,b,c,d,e)=>b-e===4],[t`D\ne C`,(a,b,c,d)=>d!==c],['A+D=6',(a,b,c,d)=>a+d===6],['E<C',(a,b,c,d,e)=>e<c],
 [t`A=2\ \land\ D=5`,(a,b,c,d)=>a===2&&d===5]
 ],[t`(A,B,C,D,E)=(2,3,4,5,1)`,t`(A,B,C,D,E)=(2,5,4,1,3)`],
 'Fissati il secondo e il quarto giorno, restano il primo, il terzo e il quinto. Il lancio vincolato a evitare il giorno centrale può occupare ciascun estremo, lasciando in ordine le altre due campagne.|Fixing days two and four leaves days one, three and five. The launch barred from the middle day can take either end, with the other two campaigns in order.|Fijados los días dos y cuatro quedan el primero, el tercero y el quinto. El lanzamiento que evita el día central puede ocupar cualquiera de los extremos y mantener los otros dos en orden.|Sind der zweite und vierte Tag belegt, bleiben der erste, dritte und fünfte. Die Kampagne mit gesperrtem Mitteltag kann an beiden Enden liegen, während die übrigen zwei ihre Reihenfolge einhalten.')


 parte('ambito','Ambito della regola|Scope of a rule|Alcance de una regla|Geltungsbereich einer Regel','eccezioni-e-ambito')
 logica(1,'Dal lunedì le richieste ordinarie ricevono conferma. Per quelle urgenti la regola tace. Considera una richiesta urgente di martedì. Siano $U$ l’urgenza, $C$ la conferma e $R$ la risposta di merito, di cui non si sa nulla.|From Monday on, ordinary requests receive confirmation. The rule says nothing about urgent requests. Consider an urgent request on Tuesday. Write $U$ for urgency, $C$ for confirmation and $R$ for a substantive reply, about which nothing is known.|Desde el lunes las solicitudes ordinarias reciben confirmación. La regla no se pronuncia sobre las urgentes. Considera una solicitud urgente del martes. Sean $U$ la urgencia, $C$ la confirmación y $R$ la respuesta de fondo, de la que nada se sabe.|Ab Montag werden gewöhnliche Anfragen bestätigt. Die Regel sagt nichts über dringende Anfragen. Betrachte eine dringende Anfrage vom Dienstag. Es stehen $U$ für Dringlichkeit, $C$ für Bestätigung und $R$ für eine inhaltliche Antwort, über die nichts bekannt ist.',
 'UCR',u=>u,'U C !R U+R !U&C C>R R&!C U&!U U>!C',
 [t`\neg U\Rightarrow C,\quad U=1`,t`(U,C)\in\{(1,0),(1,1)\}`],
 'La regola copre le richieste ordinarie. Una richiesta urgente resta fuori dal suo ambito e può ricevere la conferma oppure restarne priva.|The rule covers ordinary requests. An urgent request falls outside its scope and may or may not receive confirmation.|La regla cubre las solicitudes ordinarias. Una solicitud urgente queda fuera de su alcance y puede recibir o no la confirmación.|Die Regel gilt für gewöhnliche Anfragen. Bei einer dringenden Anfrage sind sowohl Bestätigung als auch Ausbleiben der Bestätigung möglich.')
 logica(2,'Il museo apre gratuitamente $G$ ogni domenica $D$ salvo durante le mostre speciali $M$, quando il biglietto è sempre a pagamento. Oggi è domenica. Un laboratorio $L$ è previsto solo in presenza di una mostra speciale.|Museum admission is free $G$ every Sunday $D$ except during special exhibitions $M$, when admission always costs money. Today is Sunday. A workshop $L$ is scheduled only during a special exhibition.|La entrada al museo es gratuita $G$ cada domingo $D$ salvo durante las exposiciones especiales $M$, cuando siempre se paga. Hoy es domingo. Solo se programa un taller $L$ durante una exposición especial.|Der Museumseintritt ist kostenlos $G$ an jedem Sonntag $D$, außer bei Sonderausstellungen $M$, bei denen immer Eintritt verlangt wird. Heute ist Sonntag. Ein Workshop $L$ findet nur bei einer Sonderausstellung statt.',
 'GDML',(g,d,m,l)=>d&&g!==m&&implica(l,m),'G M&L L>!G M>L G&M !G=M G+L !L>G')
 logica(3,'Solo le pratiche nuove $N$ e prive di esenzione $E$ passano in revisione $R$. Un reclamo $C$ rende la revisione obbligatoria se la pratica è nuova e priva di esenzione. Oggi c’è un reclamo. La lettera $E$ indica che è stata concessa un’esenzione.|Only new cases $N$ without an exemption $E$ undergo review $R$. A complaint $C$ makes review mandatory if the case is new and lacks an exemption. Today there is a complaint. The letter $E$ means that an exemption has been granted.|Solo los expedientes nuevos $N$ sin exención $E$ se someten a revisión $R$. Una queja $C$ obliga a revisar el expediente si es nuevo y carece de exención. Hoy hay una queja. La letra $E$ indica que se ha concedido una exención.|Nur neue Fälle $N$ ohne Befreiung $E$ werden überprüft $R$. Eine Beschwerde $C$ macht die Prüfung bei einem neuen Fall ohne Befreiung zwingend. Heute liegt eine Beschwerde vor. Der Buchstabe $E$ bedeutet, dass eine Befreiung vorliegt.',
 'NERC',(n,e,r,c)=>c&&r===n*(1-e),'N E&R R>N !E>R N&!R !R>E R+E !N&!E N>R',
 [t`R\Leftrightarrow(N\land\neg E)`,t`(N,E,R)=(1,0,1)`,t`(N,E,R)=(1,1,0)`],
 'Con il reclamo già presente, una pratica nuova viene riesaminata quando manca l’esenzione. Il testo lascia aperti entrambi gli stati dell’esenzione.|With a complaint already filed, a new case is reviewed if it lacks an exemption. The text allows both exemption states.|Con la queja ya presentada, se revisa el expediente nuevo si falta la exención. El texto admite los dos estados de la exención.|Bei vorliegender Beschwerde wird ein neuer Fall ohne Befreiung geprüft. Der Text lässt beide Möglichkeiten für die Befreiung zu.')

 parte('giudizi','Prove e controesempi|Proofs and counterexamples|Pruebas y contraejemplos|Beweise und Gegenbeispiele','vero-falso-indeterminato')
 logica(1,'In un turno lavora esattamente una tra Ada $A$ e Bea $B$. Carlo $C$ lavora con chiunque delle due sia presente.|Exactly one of Ada $A$ and Bea $B$ is on shift. Carlo $C$ works with whichever of them is present.|En un turno trabaja exactamente una entre Ada $A$ y Bea $B$. Carlo $C$ trabaja con la que esté presente.|Genau eine der beiden Personen Ada $A$ und Bea $B$ arbeitet in der Schicht. Carlo $C$ arbeitet jeweils mit der anwesenden Person.',
 'ABC',(a,b,c)=>a+b===1&&c,'C A A&B A+B !B&C A=B C>A !A>!C B=!A',
 [t`A+B=1,\quad A,B\in\{0,1\}`,t`B=1-A`],
 'Se Ada lavora, Bea è assente. Se Ada è assente, lavora Bea. Le due direzioni dell’equivalenza seguono dall’unicità e dalla presenza di almeno una delle due.|If Ada works, Bea is absent. If Ada is absent, Bea works. Both directions follow because exactly one of the two is on shift.|Si trabaja Ada, Bea está ausente. Si Ada está ausente, trabaja Bea. Las dos direcciones se deducen de que trabaja exactamente una de las dos.|Ist Ada da, fehlt Bea. Fehlt Ada, ist Bea da. Beide Richtungen gelten, weil genau eine der beiden anwesend ist.')
 logica(2,'Fra i tre titoli $X,Y,Z$ una commissione ne seleziona almeno uno e al massimo due. Se sceglie $X$ deve scegliere anche $Z$. Le lettere indicano la selezione del titolo.|A panel chooses at least one and at most two of three titles $X,Y,Z$. Choosing $X$ requires choosing $Z$ as well. Letters mean selection of the title.|Un comité elige como mínimo uno y como máximo dos de los títulos $X,Y,Z$. Elegir $X$ obliga a elegir también $Z$. Las letras indican la selección del título.|Ein Gremium wählt mindestens einen und höchstens zwei der Titel $X,Y,Z$. Wer $X$ wählt, muss auch $Z$ wählen. Die Buchstaben stehen für die Auswahl des Titels.',
 'XYZ',(x,y,z)=>x+y+z>0&&x+y+z<3&&implica(x,z),'X&Y !Z>Y X=Z Y+Z X&Z !Y>!X !Z&!Y Y>!X')
 logica(3,'Quattro sensori $A,B,C,D$ possono attivarsi. Esattamente due si attivano. Se si attiva $A$ si attiva anche $B$. I sensori $B$ e $D$ sono incompatibili. Le lettere indicano l’attivazione.|Exactly two of four sensors $A,B,C,D$ activate. Activation of $A$ requires $B$ to activate. Sensors $B$ and $D$ cannot activate together. Letters denote activation.|Se activan exactamente dos de cuatro sensores $A,B,C,D$. Si se activa $A$ se activa $B$. Los sensores $B$ y $D$ son incompatibles. Las letras indican la activación.|Genau zwei der vier Sensoren $A,B,C,D$ werden aktiv. Wird $A$ aktiv, gilt dies auch für $B$. Die Sensoren $B$ und $D$ schließen sich aus. Die Buchstaben stehen für die Aktivierung.',
 'ABCD',(a,b,c,d)=>a+b+c+d===2&&implica(a,b)&&!(b&&d),'A+D A&!B D>C !B=C B&C !B>!A !A&!C B+D C=!A',
 [t`\{A,B\},\quad\{B,C\},\quad\{C,D\}`,t`(A,C)\in\{(1,0),(0,1)\}`],
 'Il primo sensore obbliga ad affiancargli il secondo. In sua assenza, tra gli altri tre resta vietata la coppia del secondo con il quarto. Ogni coppia ammessa comprende esattamente uno fra il primo e il terzo.|The first sensor requires the second. Without the first, the pair of the second and fourth is still forbidden. Each admissible pair contains exactly one of the first and third sensors.|El primer sensor exige el segundo. Sin el primero, sigue prohibida la pareja del segundo con el cuarto. Cada pareja admisible incluye exactamente uno entre el primero y el tercero.|Der erste Sensor erfordert den zweiten. Ohne den ersten bleibt die Kombination aus dem zweiten und vierten verboten. Jedes erlaubte Paar enthält genau einen der Sensoren eins und drei.')


 parte('confronti','Quote e conteggi|Rates and counts|Proporciones y recuentos|Anteile und Anzahlen','affermazioni-sui-dati')
 blocco(1,'Due negozi registrano rispettivamente 24 acquisti su 80 visite e 30 su 120. Siano $p,q$ le quote di visite con acquisto, espresse come frazioni. Ogni visita produce al massimo un acquisto.|Two shops record 24 purchases in 80 visits and 30 in 120 respectively. Let $p,q$ be the fractions of visits with a purchase. Each visit produces at most one purchase.|Dos tiendas registran respectivamente 24 compras en 80 visitas y 30 en 120. Sean $p,q$ las proporciones de visitas con compra, expresadas como fracciones. Cada visita genera como máximo una compra.|Zwei Läden verzeichnen 24 Käufe bei 80 Besuchen bzw. 30 bei 120. Es seien $p,q$ die Anteile der Besuche mit Kauf als Brüche. Pro Besuch gibt es höchstens einen Kauf.',
 [[24/80,30/120]],[
 ['p>q',(p,q)=>p>q],['4p=1',p=>4*p===1],['100q=25',(p,q)=>100*q===25],['80p>120q',(p,q)=>80*p>120*q],
 ['80p+120q=54',(p,q)=>80*p+120*q===54],['p+q>1',(p,q)=>p+q>1],['5p=6q',(p,q)=>5*p===6*q],['p>2q',(p,q)=>p>2*q],
 [t`\frac{p+q}{2}=\frac{54}{200}`,(p,q)=>(p+q)/2===54/200]
 ],[t`p=\frac3{10},\quad q=\frac14`,t`\frac{p+q}2=\frac{11}{40}=\frac{55}{200}`],
 'La media semplice assegna lo stesso peso ai negozi. La quota sulle visite complessive pesa maggiormente il secondo negozio, che ha più visite e un tasso di acquisto inferiore.|The simple average weights the shops equally. The overall rate gives more weight to the second shop, which has more visits and a lower purchase rate.|La media simple da el mismo peso a las tiendas. En la proporción total pesa más la segunda tienda, con más visitas y una tasa de compra menor.|Der einfache Mittelwert gewichtet beide Läden gleich. Beim Gesamtanteil zählt der zweite Laden mit mehr Besuchen und niedrigerer Kaufquote stärker.')
 blocco(2,'Su 80 ordini, 50 sono già stati valutati e 38 di questi sono puntuali. Dei 30 ancora da valutare, almeno 8 e al massimo 18 sono puntuali. Siano $x$ gli ordini puntuali complessivi e $y$ i restanti.|Of 80 orders, 50 have been reviewed and 38 of those are on time. Among the 30 pending review, at least 8 and at most 18 are on time. Let $x$ count all on-time orders and $y$ all others.|De 80 pedidos se han revisado 50, de los que 38 son puntuales. Entre los 30 pendientes hay entre 8 y 18 puntuales. Sean $x$ los pedidos puntuales en total e $y$ los demás.|Von 80 Bestellungen wurden 50 geprüft, davon waren 38 pünktlich. Von den übrigen 30 sind mindestens 8 und höchstens 18 pünktlich. $x$ zählt alle pünktlichen Bestellungen, $y$ die übrigen.',
 seq(8,18).map(k=>[38+k,42-k]),[
 ['x>y',(x,y)=>x>y],['x=48',x=>x===48],['x>56',x=>x>56],['y=30',(x,y)=>y===30],
 ['x=2y',(x,y)=>x===2*y],[t`x/80\ge 3/5`,x=>x/80>=3/5],['x/80>38/50',x=>x/80>38/50],[t`x-y\ge12`,(x,y)=>x-y>=12]])
 blocco(3,'In due sedi rispondono rispettivamente 40 e 60 persone. Nella prima 28 votano a favore. Nel totale i favorevoli sono almeno 60 e meno di 70. Siano $x$ i favorevoli nella seconda e $p$ la quota complessiva espressa come frazione.|Two offices have 40 and 60 respondents respectively. In the first 28 vote in favour. In total at least 60 but fewer than 70 vote in favour. Let $x$ be favourable votes in the second office and $p$ the overall fraction in favour.|En dos sedes responden 40 y 60 personas, respectivamente. En la primera 28 votan a favor. En total votan a favor al menos 60 y menos de 70. Sea $x$ el número de votos favorables en la segunda y $p$ la fracción favorable global.|An zwei Standorten antworten 40 bzw. 60 Personen. Am ersten stimmen 28 dafür. Insgesamt stimmen mindestens 60 und weniger als 70 dafür. $x$ zählt die Ja-Stimmen am zweiten Standort, $p$ ist der gesamte Ja-Anteil als Bruch.',
 seq(60,69).map(n=>[n-28,n/100]),[
 ['x>28',x=>x>28],['x=42',x=>x===42],['x/60>3/5',x=>x/60>3/5],['p=2/3',(x,p)=>p===2/3],
 ['x/60<p',(x,p)=>x/60<p],['5x=180',x=>5*x===180],['p<3/5',(x,p)=>p<3/5],['p=13/20',(x,p)=>p===13/20],
 ['x/60<28/40',x=>x/60<28/40]
 ],[t`28+x<70\ \Rightarrow\ x\le41`,t`\frac{x}{60}\le\frac{41}{60}<\frac{42}{60}=\frac{28}{40}`],
 'Per eguagliare la prima sede occorrerebbero quarantadue voti favorevoli. Anche il valore massimo ammesso per la seconda sede è inferiore a tale soglia.|Matching the first office would require forty-two favourable votes. Even the maximum allowed in the second office falls short.|Para igualar a la primera sede harían falta cuarenta y dos votos favorables. Incluso el máximo de la segunda sede queda por debajo de ese umbral.|Zum Gleichstand mit dem ersten Standort wären zweiundvierzig Ja-Stimmen nötig. Selbst der Höchstwert am zweiten Standort liegt darunter.')

 parte('combinazioni','Più affermazioni sullo stesso caso|Multiple claims about one case|Varias afirmaciones sobre un caso|Mehrere Aussagen zum selben Fall','combinazioni-di-proposizioni')
 logica(1,'A una fiera espongono almeno due fra tre imprese $P,Q,R$. La terza è presente. Le lettere indicano la partecipazione e il simbolo $\\lor$ ammette entrambe le alternative.|At least two of three firms $P,Q,R$ exhibit at a fair. The third is present. Letters denote participation and $\\lor$ allows both alternatives.|En una feria exponen al menos dos de tres empresas $P,Q,R$. La tercera está presente. Las letras indican participación y $\\lor$ admite ambas alternativas.|Mindestens zwei von drei Firmen $P,Q,R$ stellen auf einer Messe aus. Die dritte ist dabei. Die Buchstaben stehen für die Teilnahme und $\\lor$ lässt beide Alternativen zu.',
 'PQR',(p,q,r)=>p+q+r>=2&&r,'P+Q P&Q !P&!Q R>Q !Q>P P=Q P&!R !Q+R !P=Q',
 [t`(P,Q,R)=(0,1,1)`,t`(P,Q,R)=(1,1,1)`],
 'La prima terna rende vera l’equivalenza. Con tutte le imprese presenti l’equivalenza è falsa. La soglia minima ammette entrambe le situazioni.|The first triple makes the equivalence true. With all firms present it is false. Both situations meet the minimum.|La primera terna hace verdadera la equivalencia. Con todas las empresas presentes es falsa. El mínimo admite ambas situaciones.|Im ersten Fall ist die Äquivalenz wahr. Sind alle Firmen anwesend, ist sie falsch. Beide Situationen erfüllen die Mindestzahl.')
 logica(2,'Due delle quattro proposte $F,G,H,K$ passano il voto. Le prime due hanno lo stesso esito. Le lettere indicano l’approvazione.|Two of four proposals $F,G,H,K$ pass a vote. The first two have the same outcome. Letters denote approval.|Se aprueban dos de cuatro propuestas $F,G,H,K$. Las dos primeras tienen el mismo resultado. Las letras indican aprobación.|Zwei von vier Vorschlägen $F,G,H,K$ werden angenommen. Die ersten beiden haben dasselbe Ergebnis. Die Buchstaben stehen für Annahme.',
 'FGHK',(f,g,h,k)=>f+g+h+k===2&&f===g,'F=H F+K G&H H=K !G>H F&!K !H&!K G=!F')
 logica(3,'Tre revisori $A,B,C$ esprimono un sì o un no. La delibera $D$ passa se e solo se ci sono almeno due sì. Il primo e il secondo votano in modo diverso. Le lettere dei revisori rappresentano il loro voto favorevole.|Three reviewers $A,B,C$ vote yes or no. The motion $D$ passes if and only if there are at least two yes votes. The first two vote differently. Each reviewer’s letter represents a yes vote.|Tres revisores $A,B,C$ votan sí o no. La moción $D$ se aprueba si y solo si hay dos o más síes. Los dos primeros votan de forma distinta. Cada letra de revisor indica un voto favorable.|Drei Prüfer $A,B,C$ stimmen mit Ja oder Nein. Der Antrag $D$ wird genau dann angenommen, wenn es mindestens zwei Ja-Stimmen gibt. Die ersten beiden stimmen unterschiedlich ab. Die Buchstaben der Prüfer stehen für eine Ja-Stimme.',
 'ABCD',(a,b,c,d)=>a!==b&&Boolean(d)===(a+b+c>=2),'A&!B A=B D>!B B+D !C&!D C&!D A=!B B&!C C=D',
 [t`A+B=1,\quad A+B+C=1+C`,t`D=1\ \Leftrightarrow\ 1+C\ge2`,t`1+C\ge2\ \Leftrightarrow\ C=1`],
 'I primi due voti forniscono esattamente un sì. Il terzo è necessario e sufficiente per raggiungere la maggioranza, quale che sia l’identità del primo favorevole.|The first two votes give exactly one yes. The third yes is necessary and sufficient for a majority, regardless of which of the first two voted yes.|Los dos primeros votos aportan exactamente un sí. El tercero es necesario y suficiente para la mayoría, independientemente de quién haya votado a favor entre los dos primeros.|Die ersten beiden Stimmen liefern genau ein Ja. Das dritte Ja ist notwendig und hinreichend für die Mehrheit, unabhängig davon, wer von den ersten beiden zugestimmt hat.')
}

