import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,dati,righe}=coniche(b),T=String.raw
 const dir=T`\uparrow \nearrow \rightarrow \searrow \downarrow \swarrow \leftarrow \nwarrow`.split(' ')
 const a=i=>dir[((i%8)+8)%8]+' '
 const coppia=(x,y)=>T`\big(${a(x)}\,${a(y)}\big)`
 const f=(...v)=>v.join(T`\quad `)
 const lista=(n,g)=>Array.from({length:n},(_,i)=>g(i))
 const serie=(n,g)=>f(...lista(n,g),'?')
 const mat=rows=>T`\begin{matrix}${rows.map(r=>r.join('&')).join(T`\\`)}\end{matrix}`
 const diritti='0;2;5;3;6;7;1'
 parte('versi','Rotazioni e riflessioni|Rotations and reflections|Giros y reflexiones',['caratteristiche-di-una-figura','rotazione','simmetria-assiale','descrivere-la-trasformazione'])
 s(1,'Ruota la freccia di un quarto di giro in senso orario. Disegna il risultato.|Rotate the arrow a quarter turn clockwise. Draw the result.|Gira la flecha un cuarto de vuelta en sentido horario. Dibuja el resultado.',
 diritti,x=>[a(x),a(x+2)],
 [T`\nearrow\ \xrightarrow{45^\circ}\ \rightarrow`,T`\rightarrow\ \xrightarrow{45^\circ}\ \searrow`],
 'Dividi il quarto di giro in due passi di quarantacinque gradi. La punta si sposta verso destra e poi in basso a destra.|Split the quarter turn into two steps of forty-five degrees. The tip points right and then down and right.|Divide el cuarto de vuelta en dos pasos de cuarenta y cinco grados. La punta mira a la derecha y después abajo a la derecha.')
 s(2,'Rifletti l’intera coppia in uno specchio verticale posto a destra. Scrivi le frecce riflesse da sinistra a destra.|Reflect the whole pair in a vertical mirror on the right. Give the reflected arrows from left to right.|Refleja la pareja entera en un espejo vertical situado a la derecha. Escribe las flechas reflejadas de izquierda a derecha.',
 '0 2;7 4;3 6;5 1;4 7;2 3',(u,v)=>[coppia(u,v),coppia(-v,-u)])
 s(3,'Ruota la freccia di $135^\\circ$ in senso antiorario, poi rifletti il risultato rispetto a un asse orizzontale. Disegna la freccia finale.|Rotate the arrow $135^\\circ$ anticlockwise and then reflect the result across a horizontal axis. Draw the final arrow.|Gira la flecha $135^\\circ$ en sentido antihorario y refleja el resultado en un eje horizontal. Dibuja la flecha final.',
 '2;7;0;5;6;3;4',u=>[a(u),a(4-(u-3))],
 [T`\downarrow,\ \searrow,\ \rightarrow,\ \nearrow`,T`\nearrow\ \longmapsto\ \searrow`],
 'Segui tre passi antiorari sulla rosa delle otto direzioni. Lo specchio orizzontale cambia soltanto la componente verticale.|Move three steps anticlockwise around the eight directions. A horizontal mirror reverses only the vertical component.|Avanza tres pasos antihorarios por las ocho direcciones. El espejo horizontal solo invierte la componente vertical.')
 const nero=x=>x%2?T`\bullet `:T`\circ `
 const cella=(x,y)=>a(x)+nero(y)
 parte('serie','Serie di figure e cicli|Figure sequences and cycles|Series de figuras y ciclos',['serie-di-figure','regole-indipendenti','cicli','rotazioni-invisibili'])
 s(1,'Il passo di rotazione è costante. Completa la successione di frecce.|The rotation step is constant. Complete the arrow sequence.|El paso de giro es constante. Completa la serie de flechas.',
 '0 1;1 2;2 -1;5 3;7 -2;6 -3',(x,d)=>[serie(4,i=>a(x+d*i)),a(x+4*d)])
 s(2,'Ogni freccia gira dello stesso angolo e il pallino alterna pieno e vuoto. Disegna la coppia successiva.|The arrow turns by a constant angle and the dot alternates between solid and hollow. Draw the next pair.|La flecha gira un ángulo fijo y el punto alterna entre lleno y vacío. Dibuja la pareja siguiente.',
 '3 1 1;7 2 0;0 3 1;5 -1 0;4 -2 1;6 -3 0;2 2 1',(x,d,h)=>[serie(3,i=>cella(x+i*d,h+i)),cella(x+3*d,h+3)],
 [f(a(2),a(4),a(6),a(8)),f(nero(1),nero(0),nero(1),nero(0))],
 'Controlla i due caratteri su righe separate. Dopo la freccia a sinistra arriva quella verso l’alto e il pallino torna vuoto.|Track the features in separate rows. The left arrow is followed by the up arrow and the dot becomes hollow again.|Sigue los dos rasgos en filas separadas. A la flecha hacia la izquierda le sigue la que apunta arriba y el punto vuelve a quedar vacío.')
 s(3,'Al passo zero vedi la coppia indicata. A ogni passo la freccia gira di $90^\\circ$ in senso orario e il numero di punti segue il ciclo da uno a tre e poi di nuovo uno. Disegna la coppia al passo $n$.|The initial pair is shown at step zero. At each step the arrow turns $90^\\circ$ clockwise and the dot count cycles from one to three and back to one. Draw the pair at step $n$.|En el paso cero ves la pareja indicada. En cada paso la flecha gira $90^\\circ$ en sentido horario y la cantidad de puntos pasa de uno a tres y vuelve a uno. Dibuja la pareja en el paso $n$.',
 '2 1 13;5 2 17;6 3 19;1 2 24;4 3 31;3 1 42;0 2 23',(x,h,n)=>[dati(a(x)+nero(1).repeat(h),'n='+n),a(x+2*n)+nero(1).repeat(1+(h-1+n)%3)],
 [T`23=5\cdot4+3,\qquad \uparrow\ \longmapsto\ \leftarrow`,T`23=7\cdot3+2,\qquad 2\to3\to1`],
 'Scarta i giri completi di quattro passi per la freccia e i cicli completi di tre per i punti. I due resti sono diversi.|Discard full turns of four steps for the arrow and full cycles of three for the dots. The remainders differ.|Descarta las vueltas completas de cuatro pasos para la flecha y los ciclos de tres para los puntos. Los restos son distintos.')
 const q=n=>n%2?T`\blacksquare `:T`\square `
 const tess=n=>mat([[q(n),q(n>>1)],[q(n>>2),q(n>>3)]])
 const tav=(x,y,z,t,op)=>mat([[tess(x),tess(y),tess(op(x,y))],[tess(z),tess(t),'?']])
 parte('matrici','Matrici e sovrapposizioni|Matrices and overlays|Matrices y superposiciones',['matrice-di-figure','regola-per-riga','sovrapposizione','unione-o-differenza'])
 s(1,'In ciascuna riga si applica lo stesso passo di rotazione da una colonna alla successiva. Completa la seconda riga.|The same rotation step takes you from one column to the next in both rows. Complete the second row.|En ambas filas se aplica el mismo giro de una columna a la siguiente. Completa la segunda fila.',
 '2 1 5;1 2 3;4 3 0;6 -2 7;0 -1 3;3 4 2',(x,d,y)=>[mat([[a(x),a(x+d),a(x+2*d)],[a(y),a(y+d),'?']]),a(y+2*d)])
 s(2,'Ogni tessera ha quattro caselle. In ciascuna riga la terza tessera è l’unione delle prime due. Annerisci ogni casella nera in almeno una delle due.|Each tile has four squares. In each row the third tile is the union of the first two. Fill any square that is black in at least one of them.|Cada ficha tiene cuatro casillas. En cada fila la tercera ficha es la unión de las dos primeras. Rellena las casillas negras en al menos una de ellas.',
 '1 3 5 10;2 6 8 9;4 9 2 3;5 6 3 12;10 5 9 4;9 7 6 8;3 5 6 12',(x,y,z,t)=>[tav(x,y,z,t,(u,v)=>u|v),tess(z|t)],
 [f(tess(6),tess(12)),T`\{2,3\}\cup\{3,4\}=\{2,3,4\}`],
 'Numera le caselle da sinistra a destra, prima sopra e poi sotto. La terza è nera in entrambe le tessere e rimane nera anche nel risultato.|Number the squares from left to right, top row first. The third is black in both tiles and remains black in the result.|Numera las casillas de izquierda a derecha, primero arriba y luego abajo. La tercera es negra en ambas fichas y sigue negra en el resultado.')
 s(3,'La regola comune alle righe è una tra unione e differenza simmetrica. Usa le caselle condivise nella prima riga per decidere e disegna la tessera mancante.|Both rows use either union or symmetric difference. Inspect shared squares in the first row to decide and draw the missing tile.|En ambas filas se usa la unión o la diferencia simétrica. Observa las casillas comunes de la primera fila para decidir y dibuja la ficha que falta.',
 '3 6 10 3 0;5 9 3 7 1;6 10 5 12 1;9 12 10 6 0;7 3 4 13 0;13 6 14 7 1;3 9 7 10 1',(x,y,z,t,k)=>{
   const op=(u,v)=>k?u^v:u|v
   if(!(x&y)||!(z&t))throw Error('Occorre una casella comune')
   return [tav(x,y,z,t,op),tess(op(z,t))]
 },[T`\{1,2\}\mathbin{\triangle}\{1,4\}=\{2,4\}`,T`\{1,2,3\}\mathbin{\triangle}\{2,4\}=\{1,3,4\}`],
 'In alto la prima casella, nera due volte, si cancella. Applica la stessa regola sotto. La seconda casella si cancella e restano nere la prima, la terza e la quarta.|In the top row the first square is black twice and cancels. Apply the same rule below. The second square cancels, leaving the first, third and fourth black.|Arriba la primera casilla, negra dos veces, se anula. Aplica la misma regla abajo. La segunda se anula y quedan negras la primera, la tercera y la cuarta.')

 const indice=(k,g)=>[mat([['A','B','C','D'],lista(4,i=>g(i,i+1===k))]),'ABCD'[k-1]]
 parte('estranea','Trovare la figura estranea|Finding the odd figure out|Localizar la figura intrusa',['figura-estranea','relazioni-interne','una-sola-regola'])
 s(1,'In tre coppie le punte guardano in direzioni opposte. Indica la lettera della coppia estranea.|In three pairs the arrows point in opposite directions. Give the letter of the odd pair.|En tres parejas las flechas apuntan en sentidos opuestos. Indica la letra de la pareja intrusa.',
 '0 1;1 3;3 4;6 2;7 3;4 1',(x,k)=>indice(k,(i,r)=>coppia(x+i,x+i+(r?2:4))))
 s(2,'Tre tessere hanno due caselle nere che condividono un lato. Trova la tessera che viola questa regola.|Three tiles have two black squares sharing a side. Find the tile that breaks the rule.|Tres fichas tienen dos casillas negras que comparten un lado. Encuentra la ficha que incumple la regla.',
 '0 3;1 1;2 4;3 2;1 3;0 4;2 2',(x,k)=>indice(k,(i,r)=>tess(r?x%2?9:6:[3,10,12,5][(i+x)%4])),
 [T`A=\{3,4\},\quad B=\{2,3\}`,T`C=\{1,2\},\quad D=\{2,4\}`],
 'Numera le caselle per righe da uno a quattro. Nella seconda tessera i quadrati neri si toccano in un solo vertice. Le altre coppie hanno un intero lato in comune.|Number the squares by rows from one to four. In the second tile the black squares touch at just one vertex. The other pairs share an entire side.|Numera las casillas por filas de uno a cuatro. En la segunda ficha los cuadrados negros solo se tocan en un vértice. Las demás parejas comparten un lado completo.')
 s(3,'In tre coppie la seconda freccia si ottiene dalla prima ruotando di $90^\\circ$ in senso orario. Trova la coppia che richiede il verso opposto.|In three pairs the second arrow follows from the first by a $90^\\circ$ clockwise turn. Find the pair requiring the opposite turn.|En tres parejas la segunda flecha resulta de girar la primera $90^\\circ$ en sentido horario. Halla la pareja que exige el sentido contrario.',
 '2 1;0 4;4 2;1 3;7 1;6 4;3 3',(x,k)=>indice(k,(i,r)=>coppia(x+2*i,x+2*i+(r?-2:2))),
 [f(coppia(3,5),coppia(5,7)),f(coppia(7,5),coppia(9,11))],
 'Parti sempre dalla freccia di sinistra. Nella coppia C passi da nordovest a sudovest girando in senso antiorario. Nelle altre tre giri in senso orario.|Always start with the left arrow. In pair C you go from northwest to southwest anticlockwise. In the other three you turn clockwise.|Parte siempre de la flecha izquierda. En la pareja C pasas de noroeste a suroeste en sentido antihorario. En las otras tres giras en sentido horario.')
 const quadro=x=>mat([[x[0],x[1]],[x[3],x[2]]])
 const gira=(x,n)=>lista(4,i=>x[(i-n+4)%4]).join('')
 const spec=x=>[x[1],x[0],x[3],x[2]].join('')
 const codici=['ABCD','ACBD','ADBC','BACD','BCDA','CABD','DCAB']
 const titolo=x=>quadro(codici[x])
 parte('specchi','Figure ruotate e immagini speculari|Rotated and mirror images|Figuras giradas e imágenes especulares',['rotazione-o-specchio','riconoscere-lo-specchio','figure-simmetriche'])
 s(1,'Le lettere identificano i vertici di una tessera rigida. Ruotala di $90^\\circ$ in senso orario. Riporta le lettere nelle nuove posizioni, scrivendole diritte.|Letters label the corners of a rigid tile. Turn it $90^\\circ$ clockwise. Place upright letters in their new positions.|Las letras identifican los vértices de una ficha rígida. Gírala $90^\\circ$ en sentido horario. Escribe las letras derechas en sus nuevas posiciones.',
 '0;1;2;3;4;5;6',x=>[titolo(x),quadro(gira(codici[x],1))],
 [T`D\to C,\qquad C\to A`,T`A\to B,\qquad B\to D`],
 'Ogni lettera occupa il posto iniziale della successiva in senso orario. D finisce in alto a destra e B in alto a sinistra.|Each letter takes the original place of the next one clockwise. D ends at the top right and B at the top left.|Cada letra ocupa el lugar inicial de la siguiente en sentido horario. D acaba arriba a la derecha y B arriba a la izquierda.')
 s(2,'Rifletti la posizione dei vertici rispetto alla diagonale che va da sinistra in alto a destra in basso. Riscrivi le quattro etichette.|Reflect the corner positions across the diagonal from top left to bottom right. Rewrite all four labels.|Refleja la posición de los vértices respecto de la diagonal de arriba a la izquierda a abajo a la derecha. Escribe las cuatro etiquetas.',
 '4;2;5;1;6;0',x=>[titolo(x),quadro([0,3,2,1].map(i=>codici[x][i]))])
 const tipo=k=>(k?'serve una riflessione|reflection needed|hace falta una reflexión':'basta una rotazione|rotation suffices|basta un giro').split('|').map(v=>T`\text{${v}}`)
 s(3,'Confronta le posizioni dei vertici da sinistra a destra. Basta ruotare la prima tessera nel piano o serve anche una riflessione?|Compare the corner positions from left to right. Is a rotation in the plane enough or is a reflection needed too?|Compara las posiciones de los vértices de izquierda a derecha. ¿Basta con un giro en el plano o hace falta una reflexión?',
 '2 1 1;0 2 0;1 3 0;5 2 1;4 1 0;6 3 1;0 1 1',(x,n,k)=>[f(titolo(x),T`\longrightarrow`,quadro(gira(k?spec(codici[x]):codici[x],n))),tipo(k)],
 [T`A\to B\to C\to D\to A`,T`A\to D\to C\to B\to A`],
 'Parti da A su entrambe le tessere e leggi in senso orario. Nella seconda incontri D prima di B. Una rotazione conserva l’ordine ciclico, una riflessione lo inverte.|Start at A on both tiles and read clockwise. On the second you meet D before B. A rotation preserves cyclic order and a reflection reverses it.|Empieza en A en ambas fichas y lee en sentido horario. En la segunda encuentras D antes de B. El giro conserva el orden cíclico y la reflexión lo invierte.')
 const rete=F('Sviluppo piano del cubo|Cube net|Desarrollo del cubo',
 '0,0 8,0 8,2 0,2 0,0;2,-2 2,4 4,4 4,-2 2,-2;6,0 6,2',
 '1,1,A;3,1,B;5,1,C;7,1,D;3,3,E;3,-1,F')
 const facce='ABCDEF',opp='CDABFE'
 const lato=i=>facce[i]
 const opposta=i=>opp[i]
 const vertice=k=>(k?'sì|yes|sí':'no|no|no').split('|').map(v=>T`\text{${v}}`)
 parte('cubi','Dallo sviluppo al cubo|Folding a cube net|Del desarrollo al cubo',['sviluppo-del-cubo','facce-opposte','facce-attorno-a-un-vertice','metodo-per-i-cubi'])
 s(1,'Piega lo sviluppo. Quale faccia è opposta alla lettera indicata?|Fold the net. Which face is opposite the given letter?|Pliega el desarrollo. ¿Qué cara queda opuesta a la letra indicada?',
 '0;2;4;3;5;1',x=>[lato(x),opposta(x)],null,null,rete)
 s(2,'Indica se le tre facce possono incontrarsi in un solo vertice del cubo.|Can the three faces meet at one vertex of the cube?|Indica si las tres caras pueden coincidir en un mismo vértice del cubo.',
 '0 1 4;0 2 5;1 3 4;2 3 5;3 0 4;1 4 5;2 4 5',(...v)=>[dati(...v.map(lato)),vertice(!v.some(i=>v.map(lato).includes(opposta(i))))],
 [T`A\leftrightarrow C,\quad B\leftrightarrow D,\quad E\leftrightarrow F`,T`E\cap F=\varnothing`],
 'E e F chiudono la fascia di quattro quadrati da lati opposti. Le facce opposte non hanno vertici comuni. In ogni vertice arriva una sola faccia per coppia.|E and F close the strip of four squares on opposite sides. Opposite faces share no vertices. One face of each opposite pair meets at a vertex.|E y F cierran la tira de cuatro cuadrados por lados opuestos. Las caras opuestas no comparten vértices. En cada vértice hay una cara de cada pareja.',rete)
 s(3,'Le prime due facce condividono uno spigolo. La terza faccia tocca un’estremità di quello spigolo. Quale faccia tocca l’altra estremità?|The first two faces share an edge. The third face touches one end of that edge. Which face touches the other end?|Las dos primeras caras comparten una arista. La tercera toca un extremo de la arista. ¿Qué cara toca el otro extremo?',
 '0 1 4;2 3 5;0 4 1;1 5 2;2 4 3;3 4 0;0 5 3',(x,y,z)=>[dati(lato(x),lato(y),lato(z)),opposta(z)],
 [T`A\cap F\cap D,\qquad A\cap F\cap {?}`,T`A\leftrightarrow C,\quad F\leftrightarrow E,\quad D\leftrightarrow B`],
 'Le facce A e F rimangono fisse lungo lo spigolo. Cambiando estremità sostituisci D con la faccia opposta, cioè B.|Faces A and F remain fixed along the edge. Moving to the other end replaces D with its opposite face B.|A y F permanecen fijas a lo largo de la arista. Al cambiar de extremo sustituyes D por su cara opuesta B.',rete)

 const ventaglio=F('Triangolo con la base divisa in parti|Triangle with a subdivided base|Triángulo con la base dividida en partes',
 '0,0 8,0;'+lista(6,i=>'4,4 '+1.6*i+',0').join(';'),'4,4.52,V;0,-0.5,A;8,-0.5,B')
 const griglia=F('Griglia di quadrati unitari|Grid of unit squares|Cuadrícula de cuadrados unitarios',
 lista(6,i=>i+',0 '+i+',3').concat(lista(4,i=>'0,'+i+' 5,'+i)).join(';'),'2.5,-0.42,b;-0.4,1.5,h')
 const conta=(x,y)=>lista(Math.min(x,y),i=>(x-i)*(y-i)).reduce((a,b)=>a+b)
 parte('conteggio','Quante figure ci sono?|Counting figures|Recuento de figuras',['contare-triangoli','contare-quadrati','conteggio-ordinato'])
 s(1,'Dal vertice V partono $s$ segmenti interni che terminano in punti distinti della base. Conta tutti i triangoli, compreso quello grande. Lo schema è un esempio.|From V, $s$ interior segments end at distinct points of the base. Count all triangles, including the largest. The diagram is an example.|Desde V salen $s$ segmentos interiores que terminan en puntos distintos de la base. Cuenta todos los triángulos, incluido el mayor. El dibujo es un ejemplo.',
 '1;2;3;5;6;8;4',s=>['s='+s,'N='+(s+1)*(s+2)/2],
 [T`4+2=6,\qquad \binom62=\frac{6\cdot5}{2}`,T`5+4+3+2+1=15`],
 'Ai quattro punti interni aggiungi i due estremi della base. Ogni coppia di punti sulla base forma con V un triangolo diverso.|Add the two endpoints of the base to the four interior points. Each pair of base points gives a different triangle with V.|Suma los dos extremos de la base a los cuatro puntos interiores. Cada pareja de puntos de la base forma con V un triángulo distinto.',ventaglio)
 s(2,'In una griglia di $b$ colonne e $h$ righe, quanti quadrati di lato $k$ seguono le linee della griglia? Usa le dimensioni indicate in ogni traccia.|In a grid of $b$ columns and $h$ rows, how many squares of side $k$ follow the grid lines? Use the dimensions in each question.|En una cuadrícula de $b$ columnas y $h$ filas, ¿cuántos cuadrados de lado $k$ siguen las líneas de la cuadrícula? Usa las dimensiones de cada ejercicio.',
 '5 3 2;6 4 3;7 6 4;8 5 5;10 8 3;12 9 6',(w,h,k)=>[dati('b='+w,'h='+h,'k='+k),'N='+(w-k+1)*(h-k+1)],null,null,griglia)
 s(3,'Conta tutti i quadrati di ogni dimensione con lati sulle linee di una griglia di $b$ colonne e $h$ righe. Le misure della traccia sostituiscono quelle dell’esempio.|Count squares of every size with sides on the lines of a grid with $b$ columns and $h$ rows. Use the given dimensions in place of the example.|Cuenta todos los cuadrados de cualquier tamaño con lados sobre las líneas de una cuadrícula de $b$ columnas y $h$ filas. Sustituye las dimensiones del ejemplo por las indicadas.',
 '4 3;5 5;6 2;7 4;8 6;9 7;5 3',(w,h)=>[dati('b='+w,'h='+h),'N='+conta(w,h)],
 [T`N_1=5\cdot3=15,\quad N_2=4\cdot2=8`,T`N_3=3\cdot1=3,\quad N=15+8+3`],
 'Per ogni lato conta le posizioni possibili dell’angolo superiore sinistro. Il lato massimo coincide con la dimensione minore della griglia.|For each side length count possible positions of the top-left corner. The longest side equals the smaller grid dimension.|Para cada lado cuenta las posiciones posibles de la esquina superior izquierda. El lado máximo coincide con la dimensión menor de la cuadrícula.',griglia)
 const mappa=(...v)=>mat([v.slice(0,3),v.slice(3)])
 const somma=v=>v.reduce((t,k)=>t+k,0)
 const torri='I numeri in pianta danno le altezze di sei colonne di cubetti senza vuoti. Zero indica una posizione libera. |The plan gives heights of six stacks of cubes with no gaps. Zero marks an empty position. |Los números en planta indican las alturas de seis columnas de cubitos sin huecos. El cero indica una posición vacía. '.split('|')
 const piano=t=>t.split('|').map((x,i)=>torri[i]+x)
 parte('strati','Costruzioni di cubetti|Stacks of cubes|Construcciones de cubitos',['costruzioni-di-cubetti','conteggio-ordinato','metodi-rapidi'])
 s(1,piano('Quanti cubetti ci sono in tutto?|How many cubes are there in total?|¿Cuántos cubitos hay en total?'),
 '1 1 2 3 0 1;2 4 1 0 2 2;3 1 4 1 3 0;0 2 4 3 3 2;1 5 2 1 4 2;2 3 2 4 4 3',(...v)=>[mappa(...v),'N='+somma(v)])
 s(2,piano('Guardando esattamente dall’alto, quanti cubetti restano interamente nascosti?|Looking straight down, how many cubes are entirely hidden?|Mirando justo desde arriba, ¿cuántos cubitos quedan totalmente ocultos?'),
 '2 0 3 1 2 0;4 2 3 1 1 2;3 2 0 0 4 2;1 2 5 3 2 3;4 0 4 3 1 0;5 1 2 3 0 1;3 1 0 2 4 1',(...v)=>[mappa(...v),'N='+(somma(v)-v.filter(Boolean).length)],
 [T`N=3+1+0+2+4+1=11`,T`N_v=5,\quad N-N_v=11-5`],
 'In ogni colonna non vuota vedi soltanto il cubetto più alto. Le cinque colonne occupate coprono sei cubetti, due nella prima, uno nella quarta e tre nella quinta.|Only the top cube in each nonempty stack is visible. The five occupied stacks hide six cubes, two in the first, one in the fourth and three in the fifth.|Solo se ve el cubito superior de cada columna ocupada. Las cinco columnas ocupadas ocultan seis cubitos, dos en la primera, uno en la cuarta y tres en la quinta.')
 s(3,piano('Aggiungi cubetti senza spostarne nessuno per formare un parallelepipedo pieno con base di due righe e tre colonne. Quanti ne aggiungi come minimo?|Add cubes without moving any to form a solid rectangular block with a base of two rows and three columns. What is the minimum number to add?|Añade cubitos sin mover ninguno para formar un bloque rectangular macizo de dos filas y tres columnas en la base. ¿Cuántos hay que añadir como mínimo?'),
 '3 0 1 2 1 3;2 5 1 3 0 4;1 2 1 4 3 2;3 4 5 2 5 1;6 1 3 5 4 3;4 1 2 0 2 3;1 3 2 4 0 3',(...v)=>[mappa(...v),'N='+(6*Math.max(...v)-somma(v))],
 [T`h=4,\quad 2\cdot3\cdot4=24`,T`1+3+2+4+0+3=13,\quad 24-13=11`],
 'Il blocco più basso possibile raggiunge la colonna più alta. Verifica sommando i cubetti da aggiungere nelle sei posizioni, rispettivamente tre, uno, due, zero, quattro e uno.|The shortest possible block reaches the tallest stack. Check by adding the deficits at the six positions, respectively three, one, two, zero, four and one.|El bloque más bajo posible alcanza la columna más alta. Comprueba sumando lo que falta en cada posición, tres, uno, dos, cero, cuatro y uno.')
}
