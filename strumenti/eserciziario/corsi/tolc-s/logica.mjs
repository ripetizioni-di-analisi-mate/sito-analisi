import { laboratorio } from '../../laboratorio.mjs';
import { geometria } from '../../figure-scuola.mjs';
import { righe as testo } from '../../lettura.mjs';

const t=String.raw;
const sequenza=(n,x=1)=>Array.from({length:n},(_,i)=>x+i);
const vero=x=>testo(x?'Vero|True|Verdadero|Wahr':'Falso|False|Falso|Falsch');
const tabella=(titolo,...righe)=>t`\begin{array}{c|${'r'.repeat(titolo.length-1)}}${titolo.join('&')}\\\hline ${righe.map(r=>r.join('&')).join(t`\\`)}\end{array}`;
const visualizza=(...r)=>r.join(t`,\quad `);

export default function(b) {
  const {parte,serie,righe}=laboratorio(b);
  const {figura}=geometria(b);
  parte('sensori','Enunciati sui sensori|Sensor statements|Enunciados sobre sensores|Aussagen zu Sensoren',['enunciati','connettivi','de-morgan']);
  serie(1,t`Valuta «i due sensori concordano entro $d$ unità, estremi inclusi, e nessuno legge zero».|Evaluate “the two sensors agree within $d$ units inclusive and neither reads zero”.|Evalúa «los dos sensores coinciden con una tolerancia de $d$ unidades inclusive y ninguno marca cero».|Bewerte „Die Sensorwerte unterscheiden sich um höchstens $d$ Einheiten und keiner ist null“.`,i=>{
    const a=2*i,b=a+[1,2,-1,4,0,3,-4,1,-2][i],d=2;
    return [visualizza('A='+a,'B='+b,'d='+d),vero(Math.abs(a-b)<=d&&a*b!==0),t`|A-B|=|${a}-${b}|=${Math.abs(a-b)}`,t`|A-B|\le ${d}\land A\ne0\land B\ne0`];
  },'Calcola lo scarto assoluto. Anche con scarto accettabile, una lettura nulla rende falsa la frase.|Compute the absolute gap. A zero reading makes the statement false even with an acceptable gap.|Calcula la diferencia absoluta. Una lectura nula invalida la frase incluso dentro de la tolerancia.|Berechne die absolute Abweichung. Ein Nullwert macht die Aussage auch bei zulässiger Abweichung falsch.');
  serie(2,t`Nega la condizione di allarme senza usare $\neg$.|Negate the alarm condition without using $\neg$.|Niega la condición de alarma sin usar $\neg$.|Verneine die Alarmbedingung ohne $\neg$.`,i=>{
    const a=i+2,b=i+9,d=1+i%3;
    return [t`(x<${a}\lor x>${b})\land y\ne ${d}`,t`(${a}\le x\le ${b})\lor y=${d}`];
  });
  serie(3,t`Un sensore restituisce interi da $0$ a $N$ inclusi. Quante letture rendono falsa la regola indicata?|A sensor returns integers from $0$ to $N$ inclusive. How many readings make the given rule false?|Un sensor devuelve enteros de $0$ a $N$ inclusive. ¿Cuántas lecturas hacen falsa la regla indicada?|Ein Sensor liefert ganze Zahlen von $0$ bis einschließlich $N$. Wie viele Messwerte machen die Regel falsch?`,i=>{
    const n=19+2*i,a=5+i,b=12+2*i,h=a+2;
    return [righe('N='+n,t`(x<${a}\lor x\ge ${b})\lor x=${h}`),String(b-a-1),t`${a}\le x<${b},\quad x\ne ${h}`,t`${b}-${a}-1`];
  },'La disgiunzione fallisce quando tutte le alternative sono false. Conta gli interi dell’intervallo semiaperto e togli il valore isolato.|The disjunction fails when every alternative is false. Count integers in the half-open interval and remove the isolated value.|La disyunción falla si todas las alternativas son falsas. Cuenta los enteros del intervalo semiabierto y quita el valor aislado.|Die Oder-Aussage scheitert, wenn alle Alternativen falsch sind. Zähle die ganzen Zahlen im halboffenen Intervall und streiche den Einzelwert.');

  parte('deduzioni','Regole e conseguenze|Rules and consequences|Reglas y consecuencias|Regeln und Folgen',['implicazione','contrapposta','necessario-sufficiente','argomentazioni']);
  serie(1,t`Per avviare lo strumento occorre $T\ge a$. La lettura $T$ dimostra che l’avvio è impossibile? Rispondi con $1$ per sì e $0$ per no.|Starting the instrument requires $T\ge a$. Does $T$ prove that starting is impossible? Write $1$ for yes and $0$ for no.|El arranque exige $T\ge a$. ¿Demuestra $T$ que arrancar es imposible? Escribe $1$ para sí y $0$ para no.|Der Start erfordert $T\ge a$. Beweist $T$, dass der Start unmöglich ist? Schreibe $1$ für ja und $0$ für nein.`,i=>{
    const a=12+3*i,x=a+[0,-2,3,1,-1,0,-3,2,-4][i];
    return [visualizza('a='+a,'T='+x),String(+(x<a)),t`S\Rightarrow T\ge ${a}`,t`T=${x}<${a}\Rightarrow\neg S`];
  },'La soglia è necessaria. Al di sotto di essa la contrapposta esclude l’avvio. Il solo raggiungimento della soglia non lo garantisce.|The threshold is necessary. Below it the contrapositive rules out a start. Meeting it alone offers no guarantee.|El umbral es necesario. Por debajo, la contrarrecíproca excluye el arranque. Alcanzarlo por sí solo no basta para garantizarlo.|Die Schwelle ist notwendig. Darunter schließt die Kontraposition den Start aus. Ihr Erreichen allein garantiert ihn noch nicht.');
  serie(2,t`Trova il minimo intero positivo che smentisce l’implicazione. Il simbolo $a\mid x$ significa che $a$ divide $x$.|Find the smallest positive integer refuting the implication. The notation $a\mid x$ means that $a$ divides $x$.|Halla el menor entero positivo que refuta la implicación. La expresión $a\mid x$ indica que $a$ divide a $x$.|Finde die kleinste positive ganze Zahl, die die Implikation widerlegt. Dabei bedeutet $a\mid x$, dass $a$ die Zahl $x$ teilt.`,i=>{
    const a=i+3,h=(3+i%3)*a;
    return [t`(${a}\mid x\land x>${h})\Rightarrow ${a+1}\mid x`,String((h+a)%(a+1)?h+a:h+2*a)];
  });
  serie(3,t`Le spie $A,B,C$ valgono zero o uno. Si sa che $A\Rightarrow B$ e $B\Rightarrow\neg C$. Elenca i codici $ABC$ compatibili anche con il vincolo dato, dove uno significa vero.|Lights $A,B,C$ are zero or one. Given $A\Rightarrow B$ and $B\Rightarrow\neg C$, list codes $ABC$ also meeting the stated constraint. One means true.|Las luces $A,B,C$ valen cero o uno. Dadas $A\Rightarrow B$ y $B\Rightarrow\neg C$, enumera los códigos $ABC$ que cumplen también la restricción dada. Uno indica verdadero.|Leuchten $A,B,C$ haben Wert null oder eins. Es gilt $A\Rightarrow B$ und $B\Rightarrow\neg C$. Nenne die Codes $ABC$, die auch die weitere Bedingung erfüllen. Eins bedeutet wahr.`,i=>{
    const condizioni=['A','B','C',t`\neg A`,t`\neg B`,t`\neg C`,t`A\lor C`,t`B\lor C`,t`A+B+C=1`];
    const validi=['000','001','010','110'].filter(s=>{
      const [a,b,c]=s.split('').map(Number);
      return [a,b,c,!a,!b,!c,a||c,b||c,a+b+c===1][i];
    });
    return [condizioni[i],validi.join(','),t`B=0\Rightarrow A=0\colon 000,001`,t`B=1\Rightarrow C=0\colon 010,110`];
  },'Dividi secondo la spia centrale. Dai quattro codici possibili scegli quelli con una sola spia accesa.|Split by the middle light. From the four codes select those with exactly one light on.|Separa por la luz central. De los cuatro códigos escoge los que tengan una sola luz encendida.|Unterscheide nach der mittleren Leuchte. Wähle aus den vier Codes diejenigen mit genau einer aktiven Leuchte.');

  parte('quantita','Quantificatori e testimoni|Quantifiers and witnesses|Cuantificadores y testigos|Quantoren und Zeugen',['quantificatori','negazione-quantificatori']);
  serie(1,t`Ogni riga è un sito. Trova tutti i siti che smentiscono «nessun sito ha entrambe le letture positive».|Each row is a site. Find all sites refuting “no site has two positive readings”.|Cada fila es un sitio. Localiza los que refutan «ningún sitio tiene las dos lecturas positivas».|Jede Zeile ist ein Standort. Welche Standorte widerlegen „An keinem Standort sind beide Messwerte positiv“?`,i=>{
    const rows=[['A',i-4,2],['B',5-i,1],['C',i+1,3-i%4]];
    return [tabella(['','x','y'],...rows),rows.filter(([,a,b])=>Math.min(a,b)>0).map(r=>r[0]).join(','),t`\exists j\colon x_j>0\land y_j>0`,t`\min(x_j,y_j)>0`];
  },'Negare “nessun sito” richiede almeno un testimone. Una riga serve da testimone se il minore dei due valori è positivo.|Negating “no site” requires a witness. A row is a witness if its smaller value is positive.|Negar “ningún sitio” exige un testigo. Una fila lo es si el menor de sus valores es positivo.|Die Verneinung von „an keinem Standort“ verlangt einen Zeugen. Der kleinere Messwert muss positiv sein.');
  serie(2,t`Su $n$ campioni distinti è falso che al massimo $k$ siano opachi. Quanti possono essere non opachi al massimo?|Among $n$ distinct samples it is false that at most $k$ are opaque. At most how many can be nonopaque?|De $n$ muestras distintas es falso que como máximo $k$ sean opacas. ¿Cuántas pueden ser no opacas como máximo?|Unter $n$ Proben trifft es nicht zu, dass höchstens $k$ undurchsichtig sind. Wie viele können höchstens nicht undurchsichtig sein?`,i=>{
    const n=20+3*i,k=6+i;
    return [visualizza('n='+n,'k='+k),String(n-k-1)];
  });
  serie(3,t`Sia $I$ l’insieme degli interi da $a$ a $b$ inclusi. Trova il massimo intero $k$ tale che per ogni $x\in I$ esista $y\in I$ con $2y-x\ge k$ e $y\ne x$.|Let $I$ be the integers from $a$ to $b$ inclusive. Find the largest integer $k$ such that for every $x\in I$ there is a $y\in I$ with $2y-x\ge k$ and $y\ne x$.|Sea $I$ el conjunto de enteros de $a$ a $b$ inclusive. Halla el mayor entero $k$ tal que para todo $x\in I$ exista $y\in I$ con $2y-x\ge k$ e $y\ne x$.|Sei $I$ die Menge der ganzen Zahlen von $a$ bis $b$ einschließlich. Finde die größte ganze Zahl $k$, sodass für jedes $x\in I$ ein $y\in I$ mit $2y-x\ge k$ und $y\ne x$ existiert.`,i=>{
    const a=4+i,b=12+2*i;
    return [visualizza('a='+a,'b='+b),'k='+(b-2),t`x=${b}\Rightarrow y\le ${b-1}`,t`k\le2\cdot ${b-1}-${b}=${b-2}`,t`x<${b}\Rightarrow 2\cdot ${b}-x>${b}`];
  },'Per l’estremo superiore scegli il secondo valore più grande come testimone. Per ogni altro punto usa l’estremo superiore stesso. Il primo caso impone il limite.|For the upper endpoint use the second largest value as witness. For every other input use the upper endpoint itself. The first case sets the bound.|Para el extremo superior usa el segundo mayor valor como testigo. Para los demás puntos usa el extremo superior. El primer caso fija el límite.|Am oberen Rand wähle den zweitgrößten Wert als Zeugen. Sonst genügt der obere Rand selbst. Der erste Fall setzt die Grenze.');

  parte('insiemi','Campioni e regioni disgiunte|Samples and disjoint regions|Muestras y regiones disjuntas|Proben und disjunkte Bereiche',['conteggi-insiemi','inclusione-esclusione']);
  serie(1,t`Fra $N$ minerali, $a$ sono lucidi e $b$ sono magnetici. Se $u$ sono soltanto lucidi, quanti sono soltanto magnetici?|Of $N$ minerals, $a$ are shiny and $b$ magnetic. If $u$ are shiny only, how many are magnetic only?|De $N$ minerales, $a$ son brillantes y $b$ magnéticos. Si $u$ son solo brillantes, ¿cuántos son solo magnéticos?|Von $N$ Mineralen glänzen $a$ und $b$ sind magnetisch. Wenn $u$ nur glänzen, wie viele sind nur magnetisch?`,i=>{
    const n=75+3*i,a=29+i,b=33+2*i,u=14+i%3;
    return [righe(visualizza('N='+n,'a='+a),visualizza('b='+b,'u='+u)),String(b-a+u),t`|L\cap M|=${a}-${u}=${a-u}`,t`|M\setminus L|=${b}-${a-u}`];
  },'Dalla prima categoria sottrai la sua parte esclusiva. La parte comune va poi sottratta dalla seconda.|Subtract the exclusive part from the first category. Subtract the overlap from the second.|Resta la parte exclusiva de la primera categoría. Quita luego la intersección de la segunda.|Ziehe den exklusiven Teil von der ersten Gruppe ab. Ziehe die Schnittmenge von der zweiten ab.');
  serie(2,t`In una raccolta di $N$ pietre, $a$ soddisfano la prova A e $b$ la prova B. Quante possono fallire entrambe le prove al massimo?|Of $N$ stones, $a$ pass test A and $b$ pass test B. At most how many can fail both?|De $N$ piedras, $a$ superan la prueba A y $b$ la B. ¿Cuántas pueden fallar ambas como máximo?|Von $N$ Steinen bestehen $a$ Test A und $b$ Test B. Wie viele können höchstens bei beiden durchfallen?`,i=>{
    const n=54+4*i,a=34+i,b=20+4*i;
    return [visualizza('N='+n,'a='+a,'b='+b),String(n-Math.max(a,b))];
  });
  serie(3,t`Tre archivi hanno $a,b,c$ schede. Ogni coppia ha $d$ schede in comune, comprese le $u$ comuni a tutti. Quante schede appartengono a un solo archivio?|Three files contain $a,b,c$ records. Each pair shares $d$ records, including $u$ in all three. How many records appear in exactly one file?|Tres archivos contienen $a,b,c$ fichas. Cada par comparte $d$, incluidas las $u$ de los tres. ¿Cuántas fichas figuran en un solo archivo?|Drei Archive enthalten $a,b,c$ Karten. Jedes Paar teilt $d$ Karten einschließlich der $u$ in allen dreien. Wie viele Karten stehen in genau einem Archiv?`,i=>{
    const a=31+2*i,b=33+4*i,c=37+i,d=8+i,u=2+i%4;
    return [righe(visualizza('a='+a,'b='+b,'c='+c),visualizza('d='+d,'u='+u)),String(a+b+c-6*d+3*u),t`n_2=3(${d}-${u})=${3*(d-u)}`,t`n_1=${a+b+c}-2\cdot ${3*(d-u)}-3\cdot ${u}`];
  },'Togli la parte tripla da ciascuna coppia. Nella somma delle dimensioni originarie una scheda doppia pesa due e una tripla pesa tre.|Remove the triple overlap from each pair. The original size sum counts double records twice and triple records three times.|Quita la parte triple de cada par. La suma original cuenta dos veces cada ficha doble y tres veces cada triple.|Entferne die Dreifachschnittmenge aus jedem Paar. Die Summe zählt doppelte Karten zweimal und dreifache dreimal.');

  parte('vincoli','Abbinamenti e orari di osservazione|Matching and observation times|Emparejamientos y horarios de observación|Zuordnung und Beobachtungszeiten',['vincoli']);
  serie(1,t`Tre gruppi osservano a turni distinti. La tabella indica i turni ammessi. Assegna i turni in ordine $A,B,C$.|Three groups observe in distinct slots. The table shows allowed slots. Assign them in order $A,B,C$.|Tres grupos observan en turnos distintos. La tabla indica los turnos permitidos. Asígnalos en orden $A,B,C$.|Drei Gruppen beobachten zu verschiedenen Zeiten. Die Tabelle zeigt erlaubte Termine. Ordne sie in der Folge $A,B,C$ zu.`,i=>{
    const a=3+i,b=a+1,c=a+2,d=i%2?[a,c,b]:[c,b,a];
    return [tabella(['','T'],['A',visualizza(d[0],d[1],d[2])],['B',visualizza(d[2],d[1])],['C',d[2]]),d.join(','),'C='+d[2],t`B\ne ${d[2]}\Rightarrow B=${d[1]}`,'A='+d[0]];
  },'Comincia dal gruppo senza scelta. Cancella il turno assegnato dalle altre righe e ripeti.|Start with the group with no choice. Remove its slot from other rows and repeat.|Empieza por el grupo sin elección. Borra su turno de las otras filas y repite.|Beginne mit der Gruppe ohne Wahl. Streiche ihren Termin aus den übrigen Zeilen und wiederhole das Verfahren.');
  serie(2,t`Un’osservazione dura $d$ minuti. Tra due osservazioni consecutive occorre una pausa minima di $p$ minuti. Quante osservazioni complete entrano in $T$ minuti?|An observation lasts $d$ minutes. Consecutive observations require a minimum break of $p$ minutes. How many complete observations fit into $T$ minutes?|Una observación dura $d$ minutos. Entre dos consecutivas hay una pausa mínima de $p$ minutos. ¿Cuántas observaciones completas caben en $T$ minutos?|Eine Beobachtung dauert $d$ Minuten. Dazwischen sind mindestens $p$ Minuten Pause nötig. Wie viele vollständige Beobachtungen passen in $T$ Minuten?`,i=>{
    const d=7+i%3,p=2+i%2,t=40+12*i;
    return [visualizza('d='+d,'p='+p,'T='+t),String(Math.floor((t+p)/(d+p)))];
  });
  serie(3,t`Le prove A, B e C durano rispettivamente $a,b,c$ minuti. B e C iniziano solo dopo A e possono svolgersi insieme. D dura $d$ minuti e richiede B e C concluse. Trova la durata minima totale.|Tests A, B and C last $a,b,c$ minutes respectively. B and C start only after A and can run together. D lasts $d$ minutes and needs both B and C finished. Find minimum total time.|Las pruebas A, B y C duran $a,b,c$ minutos respectivamente. B y C empiezan solo al terminar A y pueden coincidir. D dura $d$ minutos y exige B y C terminadas. Halla la duración mínima total.|Die Tests A, B und C dauern jeweils $a,b,c$ Minuten. B und C beginnen erst nach A und können parallel laufen. D dauert $d$ Minuten und erfordert abgeschlossene Tests B und C. Bestimme die Mindestdauer.`,i=>{
    const a=7+i,b=21-i,c=10+2*i,d=3+i%3;
    return [righe(visualizza('a='+a,'b='+b),visualizza('c='+c,'d='+d)),t`${a+d+Math.max(b,c)}\,\mathrm{min}`,t`t_B=${a+b},\quad t_C=${a+c}`,t`t_D=\max(t_B,t_C)+${d}`];
  },'Avvia le due prove centrali insieme appena termina la prima. L’ultima deve attendere la più lenta.|Start both middle tests as soon as the first ends. The last must wait for the slower one.|Inicia las dos pruebas intermedias al terminar la primera. La última espera a la más lenta.|Starte die mittleren Tests sofort nach dem ersten. Der letzte wartet auf den langsameren.',
  figura('Precedenze da sinistra a destra|Precedence from left to right|Precedencias de izquierda a derecha|Abfolge von links nach rechts','0,0 3,2 6,0 3,-2 0,0','-0.4,0,A;3,2.4,B;3,-2.4,C;6.4,0,D'));

  parte('reti','Sentieri fra stazioni|Trails between stations|Senderos entre estaciones|Wege zwischen Stationen',['reti']);
  const rete=figura('Sentieri percorribili nei due sensi|Trails usable in both directions|Senderos en ambos sentidos|Wege in beide Richtungen','0,0 3,2 6,0 3,-2 0,0;3,2 3,-2','-0.4,0,S;3,2.45,A;3,-2.45,B;6.4,0,T;1.25,1.35,a;4.8,1.35,b;1.25,-1.35,c;4.8,-1.35,d;3.4,0,e');
  serie(1,t`Ogni etichetta minuscola indica minuti. Trova il tempo da $S$ a $T$ passando prima da $B$, poi da $A$, senza ripetere stazioni.|Lowercase labels give minutes. Find the time from $S$ to $T$ visiting $B$ then $A$ without repeating stations.|Las minúsculas indican minutos. Halla el tiempo de $S$ a $T$ pasando por $B$ y luego $A$ sin repetir estaciones.|Kleinbuchstaben geben Minuten an. Bestimme die Zeit von $S$ nach $T$ über $B$ und dann $A$ ohne Wiederholung von Stationen.`,i=>{
    const a=9+i,b=5+2*i,c=6+i,d=8+i,e=3+i%3;
    return [righe(visualizza('a='+a,'b='+b,'c='+c),visualizza('d='+d,'e='+e)),String(c+e+b),t`S\to B\to A\to T`,t`c+e+b=${c}+${e}+${b}`];
  },'L’ordine imposto individua tre sentieri. Leggi i tempi sulle linee percorse.|The required order fixes three trails. Read times from the lines used.|El orden fija tres senderos. Lee los tiempos de las líneas recorridas.|Die Reihenfolge legt drei Wege fest. Lies die Zeiten an den benutzten Linien ab.',rete);
  serie(2,t`I quattro sentieri esterni sono lunghi $a,b,c,d$ metri. Per quale lunghezza di $e$ la via $SAT$ e la via $SBAT$ sono ugualmente lunghe?|The four outer trails measure $a,b,c,d$ metres. What length of $e$ makes $SAT$ and $SBAT$ equally long?|Los cuatro senderos exteriores miden $a,b,c,d$ metros. ¿Qué longitud de $e$ iguala las rutas $SAT$ y $SBAT$?|Die Außenwege messen $a,b,c,d$ Meter. Bei welcher Länge von $e$ sind $SAT$ und $SBAT$ gleich lang?`,i=>{
    const a=132+15*i,b=87+i,c=102+3*i,d=91+2*i;
    return [righe(visualizza('a='+a,'b='+b),visualizza('c='+c,'d='+d)),t`e=${a-c}\,\mathrm{m}`];
  },null,rete);
  serie(3,t`Ogni sentiero richiede i minuti indicati. Un robot si ricarica a ogni stazione. Qual è la minima autonomia in minuti che consente di andare da $S$ a $T$?|Each trail takes the indicated minutes. A robot recharges at every station. What is the minimum battery life in minutes to get from $S$ to $T$?|Cada sendero requiere los minutos indicados. Un robot se recarga en cada estación. ¿Qué autonomía mínima en minutos permite ir de $S$ a $T$?|Jeder Weg dauert die angegebenen Minuten. Ein Roboter lädt an jeder Station auf. Welche Mindestlaufzeit in Minuten reicht von $S$ nach $T$?`,i=>{
    const a=4+i,b=17-i,c=16+i,d=6+i%4,e=7+i%3;
    const tempi=[[a,b],[c,d],[a,e,d],[c,e,b]].map(v=>Math.max(...v));
    return [righe(visualizza('a='+a,'b='+b,'c='+c),visualizza('d='+d,'e='+e)),String(Math.min(...tempi)),t`M_{SAT}=${tempi[0]},\quad M_{SBT}=${tempi[1]}`,t`M_{SABT}=${tempi[2]},\quad M_{SBAT}=${tempi[3]}`,t`\min(${tempi.join(',')})`];
  },'Per ogni percorso basta coprire il tratto più lungo fra due ricariche. Confronta i quattro massimi. Ripetere una stazione non può abbassare il massimo.|Each route needs enough charge for its longest leg. Compare the four maxima. Revisiting a station cannot lower the maximum.|En cada ruta basta cubrir el tramo más largo entre recargas. Compara los cuatro máximos. Repetir una estación no reduce el máximo.|Für jede Route genügt die längste Etappe zwischen Ladungen. Vergleiche die vier Maxima. Ein Umweg zur selben Station senkt das Maximum nicht.',rete);

  parte('procedure','Procedure e stati intermedi|Procedures and intermediate states|Procedimientos y estados intermedios|Verfahren und Zwischenstände',['procedure']);
  serie(1,t`Parti da $x$. A ogni passo sottrai tre se il valore è pari, aggiungi quattro se è dispari. Trova il valore dopo tre passi.|Start at $x$. At each step subtract three if even or add four if odd. Find the value after three steps.|Parte de $x$. En cada paso resta tres si es par o suma cuatro si es impar. Halla el valor tras tres pasos.|Starte bei $x$. Ziehe bei geradem Wert drei ab, addiere bei ungeradem vier. Finde den Wert nach drei Schritten.`,i=>{
    const f=x=>x%2===0?x-3:x+4,a=10+i,b=f(a),c=f(b);
    return ['x='+a,String(f(c)),t`x_1=${a}-3=${b}`,t`x_2=${b}+4=${c}`,t`x_3=${c}+4`];
  },'Verifica la parità sul valore attuale a ogni passo. Sommare quattro conserva la parità.|Check parity at each step using the current value. Adding four preserves parity.|Comprueba la paridad del valor actual en cada paso. Sumar cuatro conserva la paridad.|Prüfe bei jedem Schritt den aktuellen Wert. Vier zu addieren erhält die Parität.');
  serie(2,t`Parti da $x$ e sostituiscilo con $2x+1$ finché raggiungi o superi $T$. Quante sostituzioni servono?|Start at $x$ and replace it by $2x+1$ until reaching or exceeding $T$. How many replacements are needed?|Parte de $x$ y sustitúyelo por $2x+1$ hasta alcanzar o superar $T$. ¿Cuántas sustituciones necesitas?|Starte bei $x$ und ersetze den Wert durch $2x+1$, bis $T$ erreicht oder überschritten ist. Wie viele Schritte sind nötig?`,i=>{
    const a=3+i,u=55+40*(i%3);
    let x=a,n=0;while(x<u){x=2*x+1;n++}
    return [visualizza('x='+a,'T='+u),String(n)];
  });
  serie(3,t`A ogni passo la coppia $(x,y)$ diventa $(y,x+y)$ simultaneamente. Trova la coppia iniziale data quella dopo tre passi.|At each step $(x,y)$ becomes $(y,x+y)$ simultaneously. Find the initial pair given the pair after three steps.|En cada paso $(x,y)$ pasa a $(y,x+y)$ simultáneamente. Halla la pareja inicial dada la de después de tres pasos.|In jedem Schritt wird $(x,y)$ gleichzeitig zu $(y,x+y)$. Bestimme das Anfangspaar aus dem Paar nach drei Schritten.`,i=>{
    const a=2+i,b=5+i%4,c=a+b,d=b+c,e=c+d;
    return [t`(${d},${e})`,t`(${a},${b})`,t`(u,v)\mapsto(v-u,u)`,t`(${e}-${d},${d})=(${c},${d})`,t`(${d}-${c},${c})=(${b},${c})`];
  },'Ricava il passo inverso sottraendo la prima coordinata dalla seconda. Ripetilo tre volte, poi verifica in avanti.|Reverse one step by subtracting the first coordinate from the second. Repeat three times and check forwards.|Invierte un paso restando la primera coordenada de la segunda. Repite tres veces y comprueba hacia delante.|Ziehe für den Rückschritt die erste Koordinate von der zweiten ab. Wiederhole dies dreimal und prüfe vorwärts.');

  parte('garanzie','Garanzie nel caso peggiore|Worst-case guarantees|Garantías en el peor caso|Garantien im ungünstigsten Fall',['cassetti','argomentazioni']);
  serie(1,t`Si distribuiscono $N$ foto fra $m$ cartelle, una sola copia per foto. Quante foto contiene come minimo la cartella più piena?|Distribute $N$ photos among $m$ folders with one copy per photo. What is the least possible size of the fullest folder?|Reparte $N$ fotos entre $m$ carpetas sin copias. ¿Cuántas fotos contiene como mínimo la carpeta más llena?|Verteile $N$ Fotos ohne Kopien auf $m$ Ordner. Wie viele Fotos enthält der vollste Ordner mindestens?`,i=>{
    const n=32+7*i,m=5+i%3,k=Math.ceil(n/m);
    return [visualizza('N='+n,'m='+m),String(k),t`${m}\cdot ${k-1}=${m*(k-1)}<${n}`,t`${m}\cdot ${k}=${m*k}\ge ${n}`];
  },'Distribuisci le foto nel modo più uniforme possibile. La capienza per cartella si ottiene arrotondando il quoziente per eccesso.|Spread photos as evenly as possible. Round the quotient up to find the required capacity.|Reparte las fotos lo más uniformemente posible. Redondea el cociente hacia arriba para hallar la capacidad.|Verteile die Fotos möglichst gleichmäßig. Runde den Quotienten für die Kapazität auf.');
  serie(2,t`In un sacco ci sono $a,b,c$ sfere di tre colori diversi. Quante estrazioni senza reinserimento garantiscono almeno una sfera per colore?|A bag contains $a,b,c$ balls of three different colours. How many draws without replacement guarantee at least one of each colour?|Una bolsa contiene $a,b,c$ bolas de tres colores. ¿Cuántas extracciones sin reposición garantizan al menos una de cada color?|Ein Beutel enthält $a,b,c$ Kugeln dreier Farben. Wie viele Ziehungen ohne Zurücklegen garantieren mindestens eine jeder Farbe?`,i=>{
    const a=10+i,b=14-i,c=8+i%4;
    return [visualizza('a='+a,'b='+b,'c='+c),String(a+b+c+1-Math.min(a,b,c))];
  });
  serie(3,t`Tre tipi di fossili hanno disponibilità $a,b,c$. Quanti prelievi senza reinserimento garantiscono almeno $k$ esemplari di uno stesso tipo?|Three fossil types have counts $a,b,c$. How many draws without replacement guarantee at least $k$ specimens of one type?|Hay $a,b,c$ fósiles de tres tipos. ¿Cuántas extracciones sin reposición garantizan al menos $k$ ejemplares del mismo tipo?|Von drei Fossilarten gibt es $a,b,c$ Exemplare. Wie viele Ziehungen ohne Zurücklegen garantieren mindestens $k$ Exemplare einer Art?`,i=>{
    const a=3+i,b=14+i,c=7+i%3,k=6+i%5,u=[a,b,c].map(n=>Math.min(k-1,n)),somma=u.reduce((x,y)=>x+y);
    return [righe(visualizza('a='+a,'b='+b,'c='+c),'k='+k),String(somma+1),t`m_j=\min(n_j,${k-1})`,t`(m_1,m_2,m_3)=(${u.join(',')})`,t`${u.join('+')}=${somma}`];
  },'Immagina di evitare la soglia il più a lungo possibile. Per ogni tipo fermati appena sotto di essa oppure esaurisci la scorta se inferiore. Aggiungi un prelievo.|Avoid the threshold for as long as possible. For each type stop just short of it or exhaust the stock if smaller. Add one draw.|Evita el umbral todo lo posible. Para cada tipo detente justo antes o agota las existencias si son menores. Añade una extracción.|Vermeide die Schwelle möglichst lange. Bleibe bei jeder Art knapp darunter oder verbrauche den kleineren Vorrat. Addiere eine Ziehung.');
}
