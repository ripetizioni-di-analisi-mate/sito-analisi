import { geometria } from '../../figure-scuola.mjs';
import { laboratorio } from '../../laboratorio.mjs';
import { righe as testo } from '../../lettura.mjs';
import { serieGuidate } from '../../serie-guidate.mjs';

const t=String.raw;
const si=testo('Sì|Yes|Sí|Ja'), no=testo('No|No|No|Nein');
const v=x=>Number(Boolean(x));
const cifre=n=>n.toString(2).padStart(4,'0').split('').map(Number);
const ordini=xs=>xs.length ? xs.flatMap(x=>ordini(xs.filter(y=>x!==y)).map(s=>x+s)) : [''];
const catena=xs=>xs.split('').join('<');

export default function(b) {
  const {parte,serie,righe}=laboratorio(b);
  const {s}=serieGuidate(b);
  const {figura}=geometria(b);
  parte('verita','Enunciati e valori di verità|Statements and truth values|Enunciados y valores de verdad|Aussagen und Wahrheitswerte',['enunciati','connettivi']);
  const frasi=[
    [true,'La pressa ha due pulsanti.|The press has two buttons.|La prensa tiene dos botones.|Die Presse hat zwei Tasten.'],
    [false,'Misurare la distanza!|Measure the distance.|Medir la distancia.|Miss die Entfernung.'],
    [false,'Aprire la finestra prima della prova.|Open the window before the test.|Abrir la ventana antes de la prueba.|Vor dem Versuch das Fenster öffnen.'],
    [true,'Il vetro si è rotto ieri.|The glass broke yesterday.|El vidrio se rompió ayer.|Das Glas zerbrach gestern.'],
    [true,'Quattro è un numero dispari.|Four is an odd number.|Cuatro es un número impar.|Vier ist eine ungerade Zahl.'],
    [false,'Vietare il transito ai camion!|Ban trucks from the road!|Prohibir el paso a camiones.|Die Durchfahrt für Lkw verbieten!'],
    [true,'Ogni triangolo ha tre lati.|Every triangle has three sides.|Todo triángulo tiene tres lados.|Jedes Dreieck hat drei Seiten.'],
    [false,'Disegnare un asse verticale!|Draw a vertical axis.|Dibujar un eje vertical.|Zeichne eine senkrechte Achse.'],
    [true,'La terza fila ha posti liberi.|The third row has free seats.|La tercera fila tiene plazas libres.|In der dritten Reihe sind Plätze frei.']
  ];
  serie(1,'La frase è un enunciato, anche se non ne conosci il valore di verità?|Is the sentence a proposition, even if its truth value is unknown?|¿Es la frase un enunciado, aunque desconozcas su valor de verdad?|Ist der Satz eine Aussage, auch wenn der Wahrheitswert unbekannt ist?',i=>{
    const [p,f]=frasi[i];
    return [testo(f),p?si:no,testo('È possibile contare i posti.|Seats can be counted.|Se pueden contar las plazas.|Die Plätze sind zählbar.'),testo('Il conteggio decide se la frase è vera.|The count determines whether it is true.|El recuento determina si la frase es verdadera.|Die Zahl entscheidet über den Wahrheitswert.')];
  },'La disponibilità dei posti è un fatto verificabile. Un ordine, invece, chiede di compiere un’azione.|Seat availability is a verifiable fact. A command asks someone to act.|La disponibilidad de plazas es comprobable. Una orden pide una acción.|Die Verfügbarkeit der Plätze lässt sich prüfen. Eine Aufforderung verlangt eine Handlung.');
  serie(2,t`Con $1$ per vero e $0$ per falso, valuta $(P\lor Q)\land\neg R$.|With $1$ for true and $0$ for false, evaluate $(P\lor Q)\land\neg R$.|Con $1$ para verdadero y $0$ para falso, evalúa $(P\lor Q)\land\neg R$.|Berechne mit $1$ für wahr und $0$ für falsch den Wert von $(P\lor Q)\land\neg R$.`,i=>{
    const [,p,q,r]=cifre(i);
    return [t`(P,Q,R)=(${p},${q},${r})`,String(v((p||q)&&!r))];
  });
  serie(3,t`Un allarme scatta se e solo se è attivo esattamente uno tra $P,Q$ oppure sono attivi entrambi $R,S$. Le due condizioni possono coesistere. Con $1$ per attivo, scatta?|An alarm sounds if and only if exactly one of $P,Q$ is active or both $R,S$ are active. Both conditions may hold. With $1$ for active, does it sound?|Una alarma suena si y solo si está activo exactamente uno de $P,Q$ o están activos ambos $R,S$. Las condiciones pueden coexistir. Con $1$ para activo, ¿suena?|Ein Alarm ertönt genau dann, wenn genau einer von $P,Q$ aktiv ist oder beide $R,S$ aktiv sind. Beides kann zugleich gelten. Bei $1$ für aktiv, ertönt er?`,i=>{
    const [p,q,r,u]=cifre([0,5,7,9,10,12,14,3,15][i]),x=p!==q,y=r&&u;
    return [t`(P,Q,R,S)=(${p},${q},${r},${u})`,x||y?si:no,t`X=(P\lor Q)\land\neg(P\land Q)=${v(x)}`,t`Y=R\land S=${y},\quad X\lor Y=${v(x||y)}`];
  },'Il primo controllo esclude la doppia attivazione nella prima coppia. Il secondo richiede entrambe le attivazioni nella seconda. Basta che un controllo riesca.|The first test rules out simultaneous activation in the first pair. The second requires both in the other pair. One successful test suffices.|La primera prueba excluye la activación doble de la primera pareja. La segunda exige ambas en la otra. Basta que una prueba se cumpla.|Die erste Prüfung schließt die doppelte Aktivierung im ersten Paar aus. Die zweite verlangt beide im anderen Paar. Eine erfüllte Bedingung genügt.');

  parte('negazioni','Negare vincoli composti|Negating compound constraints|Negación de condiciones compuestas|Zusammengesetzte Bedingungen verneinen',['connettivi','de-morgan']);
  serie(1,'Nega la condizione sui numeri reali senza usare il simbolo di negazione.|Negate the condition on real numbers without using a negation symbol.|Niega la condición sobre números reales sin usar el símbolo de negación.|Verneine die Bedingung für reelle Zahlen ohne Negationszeichen.',i=>{
    const a=i-5,c=2*i+1,and=i%2===0;
    return [and?t`(x>${a})\land(x\le ${c})`:t`(x<${a})\lor(x\ge ${c})`,
      and?t`(x\le ${a})\lor(x>${c})`:t`(x\ge ${a})\land(x<${c})`,t`\neg(P\land Q)\iff\neg P\lor\neg Q`,
      t`\neg P:(x\le ${a}),\quad\neg Q:(x>${c})`];
  },'Per far fallire una congiunzione basta che fallisca una delle due condizioni. Verifica gli estremi separatamente, perché la negazione cambia l’inclusione dell’uguaglianza.|One failed condition suffices to falsify a conjunction. Check the endpoints separately because negation changes whether equality is allowed.|Basta que falle una condición para negar una conjunción. Revisa los extremos porque la negación cambia la admisión de la igualdad.|Eine verletzte Bedingung genügt, damit die Konjunktion falsch ist. Prüfe beide Grenzen, da die Negation den Einschluss der Gleichheit ändert.');
  serie(2,t`Quanti interi soddisfano la negazione di $(x<a)\lor(x>b)$?|How many integers satisfy the negation of $(x<a)\lor(x>b)$?|¿Cuántos enteros cumplen la negación de $(x<a)\lor(x>b)$?|Wie viele ganze Zahlen erfüllen die Negation von $(x<a)\lor(x>b)$?`,i=>{
    const a=i-4,c=2*i+3;
    return [t`a=${a},\quad b=${c}`,String(c-a+1)];
  });
  serie(3,t`Una cella intera del quadrato $1\le x,y\le n$ è scartata se e solo se $x\le a$ oppure $y>b$. Quante celle restano?|An integer cell in $1\le x,y\le n$ is discarded if and only if $x\le a$ or $y>b$. How many cells remain?|Una celda entera de $1\le x,y\le n$ se descarta si y solo si $x\le a$ o $y>b$. ¿Cuántas quedan?|Eine ganzzahlig indizierte Zelle in $1\le x,y\le n$ entfällt genau dann, wenn $x\le a$ oder $y>b$. Wie viele Zellen bleiben?`,i=>{
    const n=7+i,a=1+i%4,c=4+i;
    return [t`n=${n},\quad a=${a},\quad b=${c}`,String((n-a)*c),t`(x>${a})\land(y\le ${c})`,t`(${n}-${a})\cdot ${c}`];
  },'Nega la regola di scarto. Le due condizioni rimaste devono valere insieme e ciascuna colonna ammessa contiene lo stesso numero di righe valide.|Negate the rejection rule. Both remaining conditions must hold and every admissible column has the same number of valid rows.|Niega la regla de descarte. Ambas condiciones deben cumplirse y cada columna admitida tiene el mismo número de filas válidas.|Verneine die Ausschlussregel. Beide Bedingungen müssen gelten und jede zulässige Spalte enthält gleich viele gültige Zeilen.');

  parte('implicazioni','Condizioni e contrapposte|Conditions and contrapositives|Condiciones y contrarrecíprocas|Bedingungen und Kontraposition',['implicazione','contrapposta','necessario-sufficiente']);
  serie(1,t`Per quali interi è falsa l’implicazione?|For which integers is the implication false?|¿Para qué enteros es falsa la implicación?|Für welche ganzen Zahlen ist die Implikation falsch?`,i=>{
    const a=i-4,b=a+2+i%4;
    return [t`x>${a}\ \Rightarrow\ x>${b}`,t`${a+1}\le x\le ${b}`,t`\neg(P\Rightarrow Q)\iff P\land\neg Q`,t`x>${a}\ \land\ x\le ${b}`];
  },'Cerca un antecedente vero con conseguente falso. Il primo intero ammesso supera di uno la soglia inferiore.|Look for a true antecedent and false consequent. The first admissible integer is one above the lower bound.|Busca un antecedente verdadero y un consecuente falso. El primer entero admisible supera en uno el límite inferior.|Gesucht sind eine wahre Voraussetzung und eine falsche Folgerung. Die erste passende ganze Zahl liegt eins über der unteren Grenze.');
  serie(2,t`Sui numeri interi positivi, essere multiplo di $a$ è necessario, sufficiente, entrambi o nessuno dei due per essere multiplo di $b$?|On positive integers, is being a multiple of $a$ necessary, sufficient, both or neither for being a multiple of $b$?|En los enteros positivos, ¿ser múltiplo de $a$ es necesario, suficiente, ambas cosas o ninguna para ser múltiplo de $b$?|Ist es bei positiven ganzen Zahlen notwendig, hinreichend, beides oder keines, ein Vielfaches von $a$ zu sein, um ein Vielfaches von $b$ zu sein?`,i=>{
    const [a,c]=[[3,12],[18,6],[4,6],[8,8],[15,5],[9,27],[10,15],[14,7]][i];
    return [t`a=${a},\quad b=${c}`,testo(a===c?'Entrambi|Both|Ambas|Beides':c%a===0?'Solo necessario|Necessary only|Solo necesario|Nur notwendig':a%c===0?'Solo sufficiente|Sufficient only|Solo suficiente|Nur hinreichend':'Nessuno|Neither|Ninguna|Keines')];
  });
  serie(3,t`Ogni freccia è una regola vera. Sapendo che $D$ è falso, scrivi i valori obbligati di $A,B,C$ con $1$ per vero e $0$ per falso.|Every arrow is a true rule. Given that $D$ is false, write the forced values of $A,B,C$ using $1$ for true and $0$ for false.|Cada flecha es una regla verdadera. Si $D$ es falso, escribe los valores obligados de $A,B,C$ con $1$ para verdadero y $0$ para falso.|Jeder Pfeil ist eine wahre Regel. Wenn $D$ falsch ist, bestimme die erzwungenen Werte von $A,B,C$ mit $1$ für wahr und $0$ für falsch.`,i=>{
    const [,a,c,d]=cifre(i===8?5:i),lit=(x,k)=>k?t`\neg ${x}`:x;
    const seq=i===8?['C','A','B']:['A','B','C'],l=seq.map((x,j)=>lit(x,[a,c,d][j]));
    const out=Object.fromEntries(seq.map((x,j)=>[x,[a,c,d][j]]));
    return [l.concat('D').join(t`\Rightarrow `),t`(A,B,C)=(${out.A},${out.B},${out.C})`,
      t`D=0\ \Longrightarrow\ (${l[2]})=0`,t`(${l[1]})=0,\quad(${l[0]})=0`];
  },'Risali la catena. Se il conseguente è falso deve esserlo anche l’antecedente. Quando l’antecedente è una negazione, la lettera corrispondente è vera.|Work backwards. A false consequent forces a false antecedent. If that antecedent is a negation, its underlying letter is true.|Recorre la cadena hacia atrás. Un consecuente falso obliga a que el antecedente sea falso. Si este es una negación, la letra correspondiente es verdadera.|Gehe rückwärts vor. Eine falsche Folgerung erzwingt eine falsche Voraussetzung. Ist diese eine Negation, so ist die zugehörige Aussage wahr.');

  parte('quantificatori','Quantificatori e controesempi|Quantifiers and counterexamples|Cuantificadores y contraejemplos|Quantoren und Gegenbeispiele',['quantificatori','negazione-quantificatori']);
  serie(1,t`Ogni elemento di $A$ appartiene a $B$? Usa i conteggi dati.|Does every member of $A$ belong to $B$? Use the counts given.|¿Pertenece cada elemento de $A$ a $B$? Usa los recuentos dados.|Gehört jedes Element aus $A$ zu $B$? Nutze die angegebenen Anzahlen.`,i=>{
    const a=3*i,c=a-[0,1,2,0,3,0,0,2,1][i];
    return [t`|A|=${a},\quad |A\cap B|=${c}`,c===a?si:no,t`|A\setminus B|=|A|-|A\cap B|`,t`|A\setminus B|=${a}-${c}=${a-c}`];
  },'Un solo elemento esterno smentisce l’inclusione. Se il primo insieme è vuoto non esistono controesempi e l’enunciato universale è vero.|One outside member disproves inclusion. If the first set is empty there are no counterexamples and the universal statement holds.|Un solo elemento fuera refuta la inclusión. Si el primer conjunto es vacío no hay contraejemplos y la afirmación universal es verdadera.|Ein einziges Gegenbeispiel widerlegt die Inklusion. Ist die erste Menge leer, gibt es keine Gegenbeispiele und die Allaussage ist wahr.');
  serie(2,t`Nega l’enunciato nel dominio indicato portando la negazione fino alla disuguaglianza.|Negate the statement on the given domain, pushing negation down to the inequality.|Niega el enunciado en el dominio dado llevando la negación hasta la desigualdad.|Negiere die Aussage im angegebenen Bereich bis hin zur Ungleichung.`,i=>{
    const n=i+2,all=i%2===0;
    return [t`${all?'\\forall':'\\exists'} x\in A\ \ ${all?'\\exists':'\\forall'} y\in B:\ x+y\le ${n}`,
      t`${all?'\\exists':'\\forall'} x\in A\ \ ${all?'\\forall':'\\exists'} y\in B:\ x+y>${n}`];
  });
  serie(3,t`Le righe sono collaudatori e le colonne dispositivi. Un $1$ indica un collaudo eseguito. Valuta in ordine «ognuno ha collaudato almeno un dispositivo» e «almeno un dispositivo è stato collaudato da tutti». Usa $1$ per vero e $0$ per falso.|Rows are testers and columns are devices. A $1$ records a test. Evaluate in order “everyone tested at least one device” and “at least one device was tested by everyone”. Use $1$ for true and $0$ for false.|Las filas son técnicos y las columnas dispositivos. Un $1$ indica una prueba realizada. Evalúa en orden «cada técnico probó al menos un dispositivo» y «algún dispositivo fue probado por todos». Usa $1$ para verdadero y $0$ para falso.|Zeilen stehen für Prüfer, Spalten für Geräte. Eine $1$ bedeutet geprüft. Bewerte der Reihe nach „Jeder hat mindestens ein Gerät geprüft“ und „Mindestens ein Gerät wurde von allen geprüft“. Nutze $1$ für wahr und $0$ für falsch.`,i=>{
    const rows=['100010001','101001111','010000011','110011101','111110101','010101000','001001001','000111101','110101011'][i].match(/.../g);
    const cols=[0,1,2].map(j=>rows.map(r=>r[j]).join(''));
    const u=rows.map(r=>v(r.includes('1'))),w=cols.map(c=>v(c==='111'));
    return [t`\begin{pmatrix}${rows.map(r=>r.split('').join('&')).join(t`\\`)}\end{pmatrix}`,
      t`(${Math.min(...u)},${Math.max(...w)})`, t`(\max_j m_{ij})_i=(${u.join(',')})`,t`(\min_i m_{ij})_j=(${w.join(',')})`];
  },'Per la prima frase cerca almeno un uno in ogni riga. Per la seconda serve un’intera colonna di uno. I tecnici potrebbero aver provato dispositivi diversi.|For the first statement look for a one in every row. The second needs a whole column of ones. Testers may have tested different devices.|Para la primera busca al menos un uno en cada fila. La segunda exige una columna completa de unos. Los técnicos pueden haber probado dispositivos distintos.|Suche für die erste Aussage in jeder Zeile mindestens eine Eins. Die zweite verlangt eine ganze Spalte aus Einsen. Verschiedene Prüfer können verschiedene Geräte geprüft haben.');

  parte('regioni','Regioni e conteggi|Regions and counts|Regiones y recuentos|Bereiche und Anzahlen',['conteggi-insiemi','inclusione-esclusione']);
  const cerchio=x=>Array.from({length:65},(_,i)=>{
    const a=2*Math.PI*i/64;
    return [(x+1.6*Math.cos(a)).toFixed(3),(2+1.6*Math.sin(a)).toFixed(3)].join(',');
  }).join(' ');
  const regioni=figura('Due gruppi con una parte comune|Two groups with an overlap|Dos grupos con una parte común|Zwei Gruppen mit Überlappung',
    ['0,0 8,0 8,4 0,4 0,0',cerchio(3),cerchio(5)].join(';'),'2.1,2,A;5.9,2,B;7.5,3.55,N');
  s(1,t`In un gruppo di $N$ persone si studia l’uso di due strumenti. Le numerosità dei due insiemi sono $a,b$ e gli utenti di entrambi sono $c$. Quanti ne usano almeno uno?|In a group of $N$ people, the two tools have user counts $a,b$ and $c$ people use both. How many use at least one?|En un grupo de $N$ personas, dos herramientas tienen $a,b$ usuarios y $c$ usan ambas. ¿Cuántos usan al menos una?|In einer Gruppe von $N$ Personen haben zwei Werkzeuge die Nutzerzahlen $a,b$ und $c$ Personen nutzen beide. Wie viele nutzen mindestens eines?`,
    'N a b c',i=>[100+2*i,32+i,42+2*i,8+i%4],t`|A\cup B|`,(n,a,b,c)=>a+b-c,'@2+@3-@4',
    'Chi usa entrambi gli strumenti compare in tutti e due i totali. Sottrai una copia della parte comune e controlla che il risultato non superi il totale del gruppo.|Users of both tools appear in both totals. Subtract the overlap once and check that the result does not exceed the group size.|Quien usa ambas herramientas aparece en ambos totales. Resta una vez la parte común y comprueba que el resultado no supere el grupo.|Wer beide Werkzeuge nutzt, wird doppelt gezählt. Ziehe die Überschneidung einmal ab und prüfe, ob das Ergebnis höchstens der Gruppengröße entspricht.',regioni);
  s(2,t`Fra $N$ studenti, $a$ seguono algebra, $b$ biologia e $d$ nessuna delle due. Quanti seguono esattamente una materia fra queste due?|Among $N$ students, $a$ take algebra, $b$ biology and $d$ neither. How many take exactly one of these two subjects?|De $N$ estudiantes, $a$ cursan álgebra, $b$ biología y $d$ ninguna de las dos. ¿Cuántos cursan exactamente una?|Von $N$ Studierenden belegen $a$ Algebra, $b$ Biologie und $d$ keines von beiden. Wie viele belegen genau eines der beiden Fächer?`,
    'N a b d',i=>[90+3*i,48+i,40+2*i,10+i],'x',(n,a,b,d)=>2*(n-d)-a-b,t`2(@1-@4)-@2-@3`);
  s(3,t`Fra $N$ candidati, $a$ conoscono Java, $b$ Python e $c$ entrambi. Nel gruppo che conosce almeno un linguaggio sono estratti $k$ nomi distinti. Qual è il minimo numero possibile di estratti che conoscono entrambi?|Among $N$ applicants, $a$ know Java, $b$ know Python and $c$ know both. From those knowing at least one language, $k$ distinct names are drawn. What is the smallest possible number who know both?|De $N$ aspirantes, $a$ conocen Java, $b$ Python y $c$ ambos. Se eligen $k$ nombres distintos entre quienes conocen al menos uno. ¿Cuál es el mínimo posible de elegidos que conocen ambos?|Von $N$ Bewerbern kennen $a$ Java, $b$ Python und $c$ beide. Aus der Gruppe mit mindestens einer dieser Sprachen werden $k$ verschiedene Namen gezogen. Wie groß ist die kleinstmögliche Anzahl der ausgewählten Personen, die beide Sprachen kennen?`,
    'N a b c k',i=>[100+i,44+i,36+i,18+i,41+2*i],t`x_{\min}`,(n,a,b,c,k)=>Math.max(0,k-a-b+2*c),t`\max(0,@5-@2-@3+2\cdot @4)`,
    t`Per ridurre al minimo chi conosce entrambi i linguaggi scegli prima tutti i candidati con una sola competenza, fino a riempire i posti. Sono $a+b-2c$. I posti ancora liberi richiedono persone con entrambe.|To minimise the overlap, first fill as many places as possible from the $a+b-2c$ applicants with one skill. Any remaining places require both skills.|Para minimizar los que dominan ambos, elige primero entre los $a+b-2c$ que conocen solo uno. Los puestos restantes requieren ambas competencias.|Wähle zuerst möglichst viele der $a+b-2c$ Personen, die nur eine Sprache kennen. Die restlichen Plätze erfordern beide Kenntnisse.`);

  parte('vincoli','Ordini e abbinamenti|Ordering and matching|Orden y asignaciones|Anordnung und Zuordnung',['vincoli']);
  const prove=['CADB','BDAC','ABDC','DBCA','CDAB','DABC','BCAD','ACDB','BACD'];
  serie(1,t`Quattro prove $A,B,C,D$ si svolgono una volta ciascuna. Il segno $<$ indica precedenza. Ricostruisci l’ordine completo.|Four tests $A,B,C,D$ run once each. The sign $<$ means “before”. Reconstruct the full order.|Cuatro pruebas $A,B,C,D$ se realizan una vez cada una. El signo $<$ indica precedencia. Reconstruye el orden.|Vier Tests $A,B,C,D$ finden je einmal statt. Das Zeichen $<$ bedeutet „vor“. Bestimme die Reihenfolge.`,i=>{
    const seq=prove[i],[a,c,d,e]=seq;
    return [t`${d}<${e},\quad ${a}<${c},\quad ${c}<${d}`,catena(seq),catena(a+c+d),t`${d}<${e}`];
  },'Concatena le coppie che hanno una lettera in comune. Inserisci l’ultima prova dopo quella che la precede secondo il primo vincolo.|Join pairs sharing a letter. Place the last test after its predecessor from the first constraint.|Une las parejas que comparten una letra. Coloca la última prueba después de su predecesora según la primera condición.|Verbinde die Paare über gemeinsame Buchstaben. Setze den letzten Test hinter seinen Vorgänger aus der ersten Bedingung.');
  serie(2,t`Assegna le postazioni da $1$ a $4$ ai tecnici $A,B,C,D$, una a testa senza ripetizioni. I vincoli elencano i posti ammessi. Scrivi la quadrupla nell’ordine dei tecnici.|Assign stations $1$ to $4$ to technicians $A,B,C,D$, one each without repeats. The constraints list allowed stations. Write the tuple in technician order.|Asigna los puestos de $1$ a $4$ a los técnicos $A,B,C,D$, uno por persona sin repetir. Se indican los puestos posibles. Escribe la cuaterna en orden de técnicos.|Verteile die Plätze $1$ bis $4$ auf die Techniker $A,B,C,D$, jeden Platz genau einmal. Angegeben sind die erlaubten Plätze. Gib das Tupel in der Reihenfolge der Techniker an.`,i=>{
    const seq=prove[i],r=prove[(i+2)%8].split('').map(x=>x.charCodeAt(0)-64);
    const allowed=x=>r.slice(0,seq.indexOf(x)+1).sort().join(',');
    const rule=x=>t`${x}\in\{${allowed(x)}\}`;
    return [righe(rule('A')+',\\quad '+rule('B'),rule('C')+',\\quad '+rule('D')),t`(${[...'ABCD'].map(x=>r[seq.indexOf(x)]).join(',')})`];
  });
  const schemi=ordini([...'ABCDE']);
  serie(3,t`Le cinque fasi $A,B,C,D,E$ si eseguono una volta. Il segno $<$ indica precedenza, la freccia indica «subito prima». Quanti ordini soddisfano tutti i vincoli?|Each of $A,B,C,D,E$ runs once. The sign $<$ means “before”, the arrow means “immediately before”. How many orders meet all constraints?|Las fases $A,B,C,D,E$ se ejecutan una vez. El signo $<$ indica precedencia y la flecha significa «justo antes». ¿Cuántos órdenes cumplen las condiciones?|Die Schritte $A,B,C,D,E$ erfolgen je einmal. Das Zeichen $<$ bedeutet „vor“, der Pfeil „unmittelbar vor“. Wie viele Reihenfolgen erfüllen alle Bedingungen?`,i=>{
    const [xy,pq,rs]=[['AC','BD','DE'],['DB','AD','AE'],['BE','AC','CE'],['AD','CD','EB'],['BC','BA','AD'],['CA','DE','BD'],['EB','AC','DA'],['DA','BD','CE'],['CD','AC','BE']][i];
    const prima=(s,[x,y])=>s.indexOf(x)<s.indexOf(y);
    const possibili=schemi.filter(x=>x.includes(xy)&&prima(x,pq)&&prima(x,rs));
    return [t`${xy[0]}\to ${xy[1]},\quad ${catena(pq)},\quad ${catena(rs)}`,String(possibili.length),
      t`X=${xy},\quad A<X,\quad B<E`,righe(...possibili.map(x=>t`\mathrm{${x}}`))];
  },'Tratta le fasi consecutive come un blocco nell’ordine dato. Restano due coppie già ordinate. Scegli i due posti della prima coppia fra quattro e inserisci la seconda nei posti vuoti.|Treat consecutive stages as a block in the given order. Two ordered pairs remain. Choose two of four positions for the first pair and fill the remaining positions with the second.|Trata las fases consecutivas como un bloque en el orden dado. Quedan dos parejas ordenadas. Elige dos de cuatro posiciones para la primera y completa con la segunda.|Fasse die aufeinanderfolgenden Schritte in der gegebenen Reihenfolge zusammen. Wähle für das erste geordnete Paar zwei von vier Plätzen und ergänze das zweite Paar.');

  parte('percorsi','Reti e percorsi obbligati|Networks and required routes|Redes y recorridos obligados|Netze und notwendige Wege',['reti','vincoli']);
  const archi=['AB','AC','BD','BE','CE','CF','DG','EG','EH','FH','GI','HI'];
  const pos={A:[0,2],B:[2,3],C:[2,1],D:[4,4],E:[4,2],F:[4,0],G:[6,3],H:[6,1],I:[8,2]};
  const rete=figura('Ogni arco si percorre da sinistra a destra|Every edge runs from left to right|Cada arco se recorre de izquierda a derecha|Jede Kante verläuft von links nach rechts',
    archi.map(([x,y])=>pos[x]+' '+pos[y]).join(';'),
    Object.entries(pos).map(([x,[a,c]])=>[a,c+('CFH'.includes(x)?-0.44:0.44),x]).join(';'),
    {punti:Object.values(pos).map(x=>x+',,pieno').join(';'),frecce:archi.map(([x,y])=>{
      const [a,c]=pos[x],[d,e]=pos[y];return [a,c,a+0.6*(d-a),c+0.6*(e-c)].join(',');
    }).join(';')});
  const uscite=x=>archi.filter(p=>p[0]===x).map(p=>p[1]);
  const vie=(x,y)=>x===y?[x]:uscite(x).flatMap(z=>vie(z,y).map(p=>x+p));
  serie(1,'Elenca i vertici raggiungibili dal vertice indicato con un solo arco orientato.|List vertices reachable from the given vertex by one directed edge.|Enumera los vértices alcanzables desde el indicado por un solo arco dirigido.|Nenne die Knoten, die vom angegebenen Knoten über eine einzige gerichtete Kante erreichbar sind.',i=>{
    const x='DCIFGBHAE'[i],u=uscite(x);
    return [t`P=${x}`,u.length?t`\{${u.join(',')}\}`:t`\varnothing`,t`B\to E,\quad C\to E`,t`E\to G,\quad E\to H`];
  },'Escludi gli archi che arrivano al vertice. Restano solo quelli che partono dal vertice indicato.|Exclude edges pointing into the vertex. Only edges whose tail is at the starting point count.|Excluye los arcos que llegan al vértice. Solo cuentan los que parten de él.|Streiche alle eingehenden Kanten. Nur die Kanten mit Anfang am Startknoten zählen.',rete);
  serie(2,'Conta i percorsi orientati dal primo vertice al secondo.|Count directed paths from the first vertex to the second.|Cuenta los caminos dirigidos del primer vértice al segundo.|Zähle gerichtete Wege vom ersten zum zweiten Knoten.',i=>{
    const [x,y]=['AG','CH','BH','AI','BI','DF','AE','CI'][i];
    return [t`(${x},${y})`,String(vie(x,y).length)];
  },undefined,rete);
  serie(3,t`I vertici indicati sono chiusi insieme a tutti i loro archi. Quanti percorsi orientati da $A$ a $I$ restano disponibili?|The specified vertices and all their incident edges are closed. How many directed paths from $A$ to $I$ remain?|Los vértices indicados y sus arcos están cerrados. ¿Cuántos caminos dirigidos quedan de $A$ a $I$?|Die angegebenen Knoten und ihre Kanten sind gesperrt. Wie viele gerichtete Wege von $A$ nach $I$ bleiben?`,i=>{
    const chiusi=['B','E','DF','CG','GH','BH','EF','DE','FH'][i];
    const validi=vie('A','I').filter(p=>[...chiusi].every(x=>!p.includes(x)));
    return [t`\{${[...chiusi].join(',')}\}`,String(validi.length),t`G\to I,\quad D\to G,\quad E\to G`,righe(...validi.map(x=>[...x].join(t`\to `)))];
  },'Risali dal traguardo. Chiuso il vertice inferiore dell’ultimo bivio, resta un solo predecessore del traguardo. Per ciascuno dei due ingressi di quel predecessore ricostruisci le vie dal punto iniziale.|Work back from the goal. With the lower penultimate vertex closed, the goal has a single predecessor. Trace the ways to each of its two incoming branches.|Retrocede desde la meta. Cerrado el vértice inferior de la penúltima columna, queda un único predecesor. Reconstruye las rutas hacia sus dos entradas.|Gehe vom Ziel aus rückwärts. Bei gesperrtem unterem Knoten der vorletzten Spalte hat das Ziel nur einen Vorgänger. Verfolge beide Zuflüsse bis zum Start.',rete);

  parte('procedure','Procedure, ricorrenze e garanzie|Procedures, recurrences and guarantees|Procedimientos, recurrencias y garantías|Verfahren, Rekursionen und Garantien',['procedure','cassetti']);
  serie(1,t`Le spie si accendono ciclicamente nell’ordine $A,C,B,D$. Al primo passo si accende $A$. Quale spia si accende al passo $n$?|Lights cycle through $A,C,B,D$. Step one lights $A$. Which light comes on at step $n$?|Las luces se encienden cíclicamente en orden $A,C,B,D$. En el primer paso se enciende $A$. ¿Cuál se enciende en el paso $n$?|Die Leuchten folgen zyklisch der Reihenfolge $A,C,B,D$. Im ersten Schritt leuchtet $A$. Welche leuchtet im Schritt $n$?`,i=>{
    const n=[18,31,40,49,62,75,84,93,108][i];
    return [t`n=${n}`,'ACBD'[(n-1)%4],t`${n}=4\cdot ${Math.floor(n/4)}+${n%4}`,t`(a_1,a_2,a_3,a_4)=(A,C,B,D)`];
  },'Il resto zero corrisponde alla fine di un ciclo completo. Conta dal primo passo e scegli l’ultima spia del blocco.|Remainder zero marks the end of a full cycle. Count from step one and take the last light in the block.|El resto cero corresponde al final de un ciclo completo. Cuenta desde el primer paso y toma la última luz del bloque.|Rest null entspricht dem Ende eines vollen Zyklus. Zähle ab Schritt eins und wähle die letzte Leuchte des Blocks.');
  serie(2,t`Parti da $x_0$. Se il valore è pari dividilo per due, altrimenti aggiungi tre. Qual è $x_4$?|Start at $x_0$. If the current value is even halve it, otherwise add three. What is $x_4$?|Parte de $x_0$. Si el valor es par divídelo por dos, si es impar suma tres. ¿Cuál es $x_4$?|Starte mit $x_0$. Halbiere gerade Werte und addiere bei ungeraden Werten drei. Wie groß ist $x_4$?`,i=>{
    let x=17+5*i;
    const dato=t`x_0=${x}`;
    for(let j=0;j<4;j++)x=x%2?x+3:x/2;
    return [dato,t`x_4=${x}`];
  });
  s(3,t`Un archivio ha $k$ reparti. In uno possono entrare al massimo $c$ pratiche, negli altri non ci sono limiti. Quante pratiche servono come minimo per garantire almeno $r$ pratiche in uno stesso reparto, comunque siano distribuite?|An archive has $k$ departments. One can accept at most $c$ files, the rest are unlimited. What is the smallest total ensuring at least $r$ files in some department, however distributed?|Un archivo tiene $k$ secciones. Una admite como máximo $c$ expedientes, las demás no tienen límite. ¿Qué mínimo total garantiza al menos $r$ expedientes en una misma sección para cualquier reparto?|Ein Archiv hat $k$ Abteilungen. Eine fasst höchstens $c$ Akten, die übrigen beliebig viele. Welche kleinste Gesamtzahl garantiert bei jeder Verteilung mindestens $r$ Akten in einer Abteilung?`,
    'k c r',i=>[4+i,2+i%3,6+i],t`N_{\min}`,(k,c,r)=>(k-1)*(r-1)+c+1,t`(@1-1)(@3-1)+@2+1`,
    t`Il reparto limitato resta sotto la soglia anche se pieno. Per evitare la soglia ciascuno degli altri può contenere al massimo $r-1$ pratiche. Aggiungine una al totale di questa configurazione estrema.|The limited department stays below the threshold even when full. Each other department may take at most $r-1$ files to avoid the threshold. Add one to the total of this extreme arrangement.|La sección limitada queda bajo el umbral incluso llena. Para evitar el umbral cada una de las otras admite como máximo $r-1$ expedientes. Suma uno al total de esa distribución extrema.|Die begrenzte Abteilung bleibt selbst voll unter der Schwelle. Alle anderen dürfen jeweils höchstens $r-1$ Akten enthalten, um die Schwelle zu vermeiden. Addiere eins zur Summe dieser Extremverteilung.`);

  parte('argomenti','Premesse e controllo delle conclusioni|Premises and testing conclusions|Premisas y verificación de conclusiones|Prämissen und Prüfung von Schlüssen',['argomentazioni','enunciati']);
  const proveStampa=[
    [false,'Si stampa la metà delle pagine.|Half as many pages are printed.|Se imprime la mitad de páginas.|Es werden halb so viele Seiten gedruckt.'],
    [true,'Il numero di pagine è invariato.|Page count is unchanged.|El número de páginas no cambia.|Die Seitenzahl ist gleich geblieben.'],
    [false,'Anche il vecchio modello consuma meno con i nuovi file.|The old model also uses less with the new files.|El modelo anterior también consume menos con los nuevos archivos.|Auch das alte Modell verbraucht mit den neuen Dateien weniger.'],
    [false,'Sono scomparse le immagini a colori.|Colour images have disappeared.|Han desaparecido las imágenes en color.|Farbbilder sind entfallen.'],
    [true,'La densità di stampa resta identica.|Print density stays identical.|La densidad de impresión sigue igual.|Die Druckdichte ist unverändert.'],
    [false,'Si è passati alla modalità bozza.|Printing switched to draft mode.|Se pasó al modo borrador.|Es wurde auf Entwurfsmodus umgestellt.'],
    [true,'Altri due test controllati confermano il risparmio.|Two more controlled tests confirm the saving.|Otros dos ensayos controlados confirman el ahorro.|Zwei weitere kontrollierte Tests bestätigen die Ersparnis.'],
    [false,'Parte delle stampe è passata a un altro ufficio.|Some printing moved to another office.|Parte del trabajo pasó a otra oficina.|Ein Teil der Druckaufträge ging an ein anderes Büro.'],
    [true,'A parità di file e impostazioni il nuovo modello usa meno inchiostro.|With identical files and settings the new model uses less ink.|Con iguales archivos y ajustes el modelo nuevo usa menos tinta.|Bei gleichen Dateien und Einstellungen verbraucht das neue Modell weniger Tinte.']
  ];
  serie(1,'Dopo il cambio di stampante il consumo mensile di inchiostro è sceso. Un tecnico attribuisce il calo alla maggiore efficienza del modello. Il nuovo dato rafforza o indebolisce la sua spiegazione?|Monthly ink use fell after a printer change. A technician credits higher model efficiency. Does the new evidence strengthen or weaken this explanation?|Tras cambiar de impresora bajó el consumo mensual de tinta. Un técnico lo atribuye a la mayor eficiencia del modelo. ¿El nuevo dato refuerza o debilita la explicación?|Nach dem Druckerwechsel sank der monatliche Tintenverbrauch. Ein Techniker führt dies auf höhere Effizienz des Modells zurück. Stärkt oder schwächt die neue Angabe seine Erklärung?',i=>{
    const [favorevole,f]=proveStampa[i];
    return [testo(f),testo(favorevole?'Rafforza|Strengthens|Refuerza|Stärkt':'Indebolisce|Weakens|Debilita|Schwächt'),
      testo('File e parametri uguali|Same files and settings|Archivos y ajustes iguales|Gleiche Dateien und Einstellungen'),
      testo('Minore consumo a parità di lavoro|Lower use for the same work|Menor consumo para el mismo trabajo|Weniger Verbrauch bei gleicher Arbeit')];
  },'Il confronto controllato esclude che il risparmio in quella prova derivi da file più semplici o da impostazioni diverse. Per il mese intero possono avere inciso anche altri fattori.|The controlled test rules out simpler files or different settings as explanations in that test. Other factors may have mattered over the whole month.|La prueba controlada descarta archivos más sencillos o ajustes distintos como explicación de ese ensayo. En todo el mes pudieron influir otros factores.|Der kontrollierte Vergleich schließt einfachere Dateien oder andere Einstellungen als Erklärung für diesen Test aus. Im gesamten Monat können weitere Faktoren mitgewirkt haben.');
  serie(2,t`La linea $B$ ha più scarti della linea $A$. Il responsabile conclude che è maggiore anche la quota di scarti. I dati sostengono questa conclusione? $N$ indica prodotti e $S$ scarti.|Line $B$ has more rejects than line $A$. The manager concludes that its reject rate is higher too. Do the data support this? $N$ counts products and $S$ rejects.|La línea $B$ tiene más descartes que la línea $A$. El jefe concluye que su proporción de descartes también es mayor. ¿Lo apoyan los datos? $N$ indica productos y $S$ descartes.|Linie $B$ hat mehr Ausschussstücke als Linie $A$. Der Leiter folgert eine höhere Ausschussquote. Stützen die Daten dies? $N$ zählt Produkte und $S$ Ausschussstücke.`,i=>{
    const n=100+20*i,x=5+i,m=n*(2+i%2),y=x+[3,13,7,9,10,9,11,30][i];
    return [t`\begin{array}{c|rr}&N&S\\\hline A&${n}&${x}\\B&${m}&${y}\end{array}`,y*n>x*m?si:no];
  });
  serie(3,t`La resa media di $n$ lotti di pari peso è $m$ pezzi utili per lotto. Si sostiene che ogni lotto abbia prodotto almeno $k$ pezzi. Il lotto migliore ne ha prodotti esattamente $M$. Trova il minimo compatibile per il peggiore e stabilisci se la tesi segue. Le rese sono interi non negativi.|The mean yield of $n$ equal-weight batches is $m$ usable items per batch. It is claimed that each yielded at least $k$. The best yielded exactly $M$. Find the lowest possible worst yield and decide whether the claim follows. Yields are nonnegative integers.|La media de $n$ lotes de igual peso es $m$ piezas útiles por lote. Se afirma que cada lote produjo al menos $k$. El mejor produjo exactamente $M$. Halla el mínimo posible para el peor y decide si la afirmación se deduce. Las cantidades son enteros no negativos.|Der mittlere Ertrag von $n$ gleich schweren Chargen beträgt $m$ brauchbare Stücke. Angeblich lieferte jede mindestens $k$. Die beste lieferte genau $M$. Bestimme den kleinsten möglichen Ertrag der schlechtesten Charge und prüfe, ob die Aussage folgt. Die Anzahlen sind nichtnegative ganze Zahlen.`,i=>{
    const n=3+i%4,m=20+i,k=13+i,M=m+2+i%3,min=n*m-(n-1)*M;
    const risposta=(min>=k?si:no).map(x=>min+',\\quad '+x);
    return [t`n=${n},\quad m=${m},\quad k=${k},\quad M=${M}`,risposta,t`S=${n}\cdot ${m}=${n*m}`,t`x_{\min}=${n*m}-${n-1}\cdot ${M}=${min}`,t`(${[min,...Array(n-1).fill(M)].join(',')})`];
  },'Con il totale fissato, la resa peggiore si minimizza portando tutte le altre al massimo. La distribuzione così costruita raggiunge il limite e va confrontata con la soglia proposta.|With a fixed total, minimise the worst yield by maximising all others. The resulting distribution attains the bound and can be checked against the proposed threshold.|Con total fijo se minimiza el peor rendimiento llevando los demás al máximo. Esa distribución alcanza la cota y permite contrastar el umbral.|Bei fester Summe wird der kleinste Ertrag minimal, wenn alle anderen maximal sind. Diese Verteilung erreicht die Schranke und erlaubt den Vergleich mit der Schwelle.');
}
