import { geometria } from '../../figure-scuola.mjs';
import { laboratorio } from '../../laboratorio.mjs';
import { serieGuidate } from '../../serie-guidate.mjs';

const t = String.raw;
const terne = [[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[12,35,37],[9,40,41],[28,45,53],[11,60,61]];

export default function (b) {
  const { parte, serie, frazione: f, righe } = laboratorio(b);
  const { s } = serieGuidate(b);
  const { figura } = geometria(b);

  const xy=(x,y)=>t`(${x},${y})`;
  const xyz=(x,y,z)=>t`(${x},${y},${z})`;
  const comp=(a,d,c,e)=>t`\vec A=${xy(a,d)},\quad\vec B=${xy(c,e)}`;
  const par=x=>x<0?'('+x+')':String(x);

  parte('coordinate','Dai punti allo spostamento|From points to displacement|De los puntos al desplazamiento|Von Punkten zur Verschiebung',['scalari','componenti','modulo']);
  serie(1,t`Calcola le componenti dello spostamento da $P$ a $Q$ in metri.|Find the components of the displacement from $P$ to $Q$ in metres.|Calcula las componentes del desplazamiento de $P$ a $Q$ en metros.|Berechne die Komponenten der Verschiebung von $P$ nach $Q$ in Metern.`,i=>{
    const a=3+i,d=-i-1,c=2-i,e=2+i%4;
    return [t`P=${xy(a,d)}\,\mathrm m,\quad Q=${xy(c,e)}\,\mathrm m`,t`\overrightarrow{PQ}=${xy(c-a,e-d)}\,\mathrm m`,t`\overrightarrow{PQ}=(x_Q-x_P,y_Q-y_P)`,t`\overrightarrow{PQ}=(${c}-${a},${e}-${par(d)})\,\mathrm m`];
  },'Si sottrae la posizione di partenza da quella di arrivo. La freccia va a sinistra e verso l’alto, quindi la prima componente è negativa e la seconda positiva.|Subtract the starting position from the final position. The arrow points left and up, so the first component is negative and the second positive.|Se resta la posición inicial de la final. La flecha apunta hacia la izquierda y hacia arriba, así que la primera componente es negativa y la segunda positiva.|Ziehe die Anfangsposition von der Endposition ab. Der Pfeil zeigt nach links oben, daher ist die erste Komponente negativ und die zweite positiv.',
    figura('Le componenti indicano le variazioni delle coordinate|Components give the changes in coordinates|Las componentes indican los cambios de coordenadas|Die Komponenten geben die Koordinatenänderungen an','0,0.3 0.3,0.3 0.3,0','5.35,0,P;-0.4,3,Q;2.5,-0.4,Δx;-0.45,1.5,Δy',{frecce:'5,0,0,3',tratteggi:'5,0 0,0 0,3'}));
  serie(2,t`Sono noti il punto di arrivo $Q$ e lo spostamento $\vec s$. Trova il punto iniziale nel piano cartesiano.|Given the endpoint $Q$ and displacement $\vec s$, find the starting point in the Cartesian plane.|Se conocen el punto de llegada $Q$ y el desplazamiento $\vec s$. Halla el punto de partida en el plano cartesiano.|Gegeben sind Endpunkt $Q$ und Verschiebung $\vec s$. Bestimme den Ausgangspunkt in der kartesischen Ebene.`,i=>{
    const x=1-i,y=3*i-7,u=-i-3,v=6-i;
    return [t`Q=${xy(x,y)},\quad\vec s=${xy(u,v)}`,t`P=${xy(x-u,y-v)}`];
  });
  serie(3,t`Una sonda si sposta nello spazio. Calcola il modulo dello spostamento in metri.|A probe moves through space. Find the magnitude of the displacement in metres.|Una sonda se desplaza en el espacio. Calcula el módulo del desplazamiento en metros.|Eine Sonde bewegt sich im Raum. Berechne den Betrag der Verschiebung in Metern.`,i=>{
    const [a,d,c]=terne[i],z=2+i,x=-a,y=d;
    return [t`\vec s=${xyz(x,y,z)}\,\mathrm m`,t`|\vec s|=\sqrt{${c*c+z*z}}\,\mathrm m`,t`s_x^2+s_y^2=\left((${x})^2+${y}^2\right)\,\mathrm{m^2}=${c*c}\,\mathrm{m^2}`,t`|\vec s|^2=(${c*c}+${z}^2)\,\mathrm{m^2}`];
  },'La proiezione orizzontale si ottiene con Pitagora nel piano. La terza componente è perpendicolare alla proiezione, quindi si aggiunge il suo quadrato prima di estrarre la radice.|Use Pythagoras in the plane for the horizontal projection. The third component is perpendicular to it, so add its square before taking the square root.|Se aplica Pitágoras en el plano para la proyección horizontal. La tercera componente es perpendicular a ella, por lo que se suma su cuadrado antes de extraer la raíz.|Für die waagerechte Projektion gilt der Satz des Pythagoras in der Ebene. Die dritte Komponente steht senkrecht dazu. Addiere daher ihr Quadrat vor dem Wurzelziehen.');

  parte('risultante','Somma, differenza ed equilibrio|Sum, difference and equilibrium|Suma, diferencia y equilibrio|Summe, Differenz und Gleichgewicht',['somma','modulo-somma']);
  serie(1,t`Trova la somma $\vec R=\vec A+\vec B$.|Find the sum $\vec R=\vec A+\vec B$.|Calcula la suma $\vec R=\vec A+\vec B$.|Berechne die Summe $\vec R=\vec A+\vec B$.`,i=>{
    const a=5+i,d=1+i,c=-2-i%4,e=5+i;
    return [comp(a,d,c,e),t`\vec R=${xy(a+c,d+e)}`,t`R_x=${a}+(${c})=${a+c}`,t`R_y=${d}+${e}=${d+e}`];
  },'La seconda freccia parte dalla punta della prima. Si sommano le componenti dello stesso asse, conservandone i segni.|The second arrow starts at the head of the first. Add components along the same axis, keeping their signs.|La segunda flecha empieza en la punta de la primera. Se suman las componentes del mismo eje conservando sus signos.|Der zweite Pfeil beginnt an der Spitze des ersten. Addiere die Komponenten derselben Achse mit ihren Vorzeichen.',
    figura('La risultante collega il punto iniziale a quello finale|The resultant joins the starting point to the endpoint|La resultante une el punto inicial con el final|Die Resultierende verbindet Anfangs- und Endpunkt','0,0 5,0.9 3.7,3.9','2.85,0.05,A;5,2.4,B;1.22,2.38,R',{frecce:'0,0,5,0.9;5,0.9,3.7,3.9;0,0,3.7,3.9'}));
  serie(2,t`Due forze $\vec A$ e $\vec B$ sono espresse in newton. Quale terza forza annulla la risultante?|Two forces $\vec A$ and $\vec B$ are given in newtons. What third force makes the net force zero?|Dos fuerzas $\vec A$ y $\vec B$ se expresan en newtons. ¿Qué tercera fuerza anula la resultante?|Zwei Kräfte $\vec A$ und $\vec B$ sind in Newton angegeben. Welche dritte Kraft bringt die resultierende Kraft auf null?`,i=>{
    const a=-6+i,d=4+i,c=10-2*i,e=-3*i;
    return [comp(a,d,c,e),t`\vec F=${xy(-a-c,-d-e)}\,\mathrm N`];
  });
  s(3,t`I vettori hanno moduli $A,B$ e formano un angolo di $120^\circ$. Calcola il modulo della loro differenza.|The vectors have magnitudes $A,B$ and form an angle of $120^\circ$. Find the magnitude of their difference.|Los vectores tienen módulos $A,B$ y forman un ángulo de $120^\circ$. Halla el módulo de su diferencia.|Die Vektoren haben die Beträge $A,B$ und schließen einen Winkel von $120^\circ$ ein. Berechne den Betrag ihrer Differenz.`,
    'A B',i=>[3+i,5+2*i],t`|\vec A-\vec B|`,(a,d)=>Math.sqrt(a*a+d*d+a*d),t`\sqrt{@1^2+@2^2+@1\cdot @2}`,
    t`Nel quadrato del modulo della differenza il termine misto è $-2AB\cos120^\circ$. Poiché il coseno è $-\dfrac12$, il termine diventa positivo e vale $AB$.|The squared magnitude of the difference has cross term $-2AB\cos120^\circ$. Since the cosine is $-\dfrac12$, the term becomes positive and equals $AB$.|En el cuadrado del módulo de la diferencia el término mixto es $-2AB\cos120^\circ$. Como el coseno es $-\dfrac12$, el término es positivo y vale $AB$.|Im Betragsquadrat der Differenz steht der gemischte Term $-2AB\cos120^\circ$. Da der Kosinus $-\dfrac12$ ist, wird der Term positiv und ergibt $AB$.`);

  parte('versori','Direzione e lunghezza assegnate|Prescribed direction and length|Dirección y longitud dadas|Vorgegebene Richtung und Länge',['modulo','versori']);
  serie(1,t`Calcola il versore orientato come $\vec A$.|Find the unit vector pointing in the direction of $\vec A$.|Calcula el vector unitario con el mismo sentido que $\vec A$.|Bestimme den Einheitsvektor in Richtung von $\vec A$.`,i=>{
    const [x,y,m]=terne[(i+2)%9];
    return [t`\vec A=${xy(-x,y)}`,t`\widehat A=\left(${f(-x,m)},${f(y,m)}\right)`,t`|\vec A|=\sqrt{(-${x})^2+${y}^2}=${m}`,t`\widehat A=\frac{\vec A}{|\vec A|}`];
  },'Dividendo per una lunghezza positiva si conservano i segni delle componenti. La somma dei quadrati delle nuove componenti vale uno.|Dividing by a positive length preserves both signs. The squares of the new components add up to one.|Al dividir por una longitud positiva se conservan ambos signos. Los cuadrados de las nuevas componentes suman uno.|Die Division durch eine positive Länge erhält beide Vorzeichen. Die Quadrate der neuen Komponenten ergeben zusammen eins.');
  serie(2,t`Determina $k$ affinché i vettori siano paralleli.|Find $k$ so that the vectors are parallel.|Determina $k$ para que los vectores sean paralelos.|Bestimme $k$ so, dass die Vektoren parallel sind.`,i=>{
    const a=i+1,d=i+3,l=-2-i%3;
    return [comp(a,d,a*l,'k'),t`k=${d*l}`];
  });
  serie(3,t`Costruisci la forza di modulo $F$ con verso opposto a $\vec A$.|Find the force of magnitude $F$ pointing in the direction opposite to $\vec A$.|Halla la fuerza de módulo $F$ con sentido opuesto a $\vec A$.|Bestimme die Kraft vom Betrag $F$ entgegen der Richtung von $\vec A$.`,i=>{
    const [x,y,m]=terne[(i+1)%9],a=i+2;
    return [t`F=${a*m}\,\mathrm N,\quad\vec A=${xy(x,-y)}`,t`\vec F=${xy(-a*x,a*y)}\,\mathrm N`,t`|\vec A|=\sqrt{${x}^2+(-${y})^2}=${m}`,t`\vec F=-\frac{${a*m}}{${m}}${xy(x,-y)}\,\mathrm N`];
  },'Si divide per il modulo per ottenere un versore. Il fattore negativo inverte il verso e il suo valore assoluto stabilisce il modulo della forza.|Divide by the magnitude to obtain a unit vector. The negative factor reverses the direction and its absolute value sets the force magnitude.|Se divide por el módulo para obtener un vector unitario. El factor negativo invierte el sentido y su valor absoluto fija el módulo de la fuerza.|Die Division durch den Betrag ergibt einen Einheitsvektor. Der negative Faktor kehrt die Richtung um, sein Betrag legt die Stärke der Kraft fest.');

  parte('prodotti','Prodotto scalare e proiezioni|Dot product and projections|Producto escalar y proyecciones|Skalarprodukt und Projektionen',['scalare','proiezioni','scomposizione']);
  serie(1,t`Calcola $\vec A\cdot\vec B$.|Compute $\vec A\cdot\vec B$.|Calcula $\vec A\cdot\vec B$.|Berechne $\vec A\cdot\vec B$.`,i=>{
    const a=2+i,d=3-i,c=1+i%4,e=-2-i;
    return [comp(a,d,c,e),t`\vec A\cdot\vec B=${a*c+d*e}`,t`\vec A\cdot\vec B=A_xB_x+A_yB_y`,t`${a}\cdot ${c}+${par(d)}\cdot(${e})`];
  },'Ogni componente si moltiplica per quella corrispondente. Poiché il risultato è positivo e i vettori non sono paralleli, l’angolo compreso è acuto.|Multiply each component by its counterpart. Since the result is positive and the vectors are not parallel, the angle between them is acute.|Se multiplica cada componente por la correspondiente. Como el resultado es positivo y los vectores no son paralelos, el ángulo entre ellos es agudo.|Multipliziere jeweils die entsprechenden Komponenten. Da das Ergebnis positiv ist und die Vektoren nicht parallel sind, ist der eingeschlossene Winkel spitz.');
  serie(2,t`Quale valore di $u$ rende i vettori perpendicolari?|What value of $u$ makes the vectors perpendicular?|¿Qué valor de $u$ hace que los vectores sean perpendiculares?|Für welchen Wert von $u$ stehen die Vektoren senkrecht aufeinander?`,i=>{
    const x=i+2,y=3+i%3,z=(i<4?i-4:i-3)*y;
    return [comp(x,y,z,'u'),t`u=${-x*z/y}`];
  });
  serie(3,t`Scomponi $\vec A$ nelle parti parallela e perpendicolare a $\vec B$.|Resolve $\vec A$ into components parallel and perpendicular to $\vec B$.|Descompón $\vec A$ en las partes paralela y perpendicular a $\vec B$.|Zerlege $\vec A$ in einen parallelen und einen senkrechten Anteil bezüglich $\vec B$.`,i=>{
    const p=i+4,q=1+i%3,x=3*p-4*q,y=4*p+3*q;
    return [comp(x,y,3,4),righe(t`\vec A_\parallel=${xy(3*p,4*p)}`,t`\vec A_\perp=${xy(-4*q,3*q)}`),
      t`\vec A\cdot\vec B=3\cdot ${par(x)}+4\cdot ${y}=${25*p}`,t`\vec A_\parallel=\frac{${25*p}}{3^2+4^2}\vec B=${p}\vec B`,t`\vec A_\perp=\vec A-\vec A_\parallel`];
  },'La proiezione vettoriale è un multiplo della direzione assegnata. Si divide il prodotto scalare per il quadrato del modulo del secondo vettore. Sottraendo la proiezione rimane un vettore ortogonale.|The vector projection is a multiple of the given direction vector. Divide the dot product by the squared magnitude of the second vector. Subtracting the projection leaves a perpendicular vector.|La proyección vectorial es un múltiplo del vector de dirección dado. Se divide el producto escalar por el cuadrado del módulo del segundo vector. Al restar la proyección queda un vector perpendicular.|Die Vektorprojektion ist ein Vielfaches des vorgegebenen Richtungsvektors. Teile das Skalarprodukt durch das Betragsquadrat des zweiten Vektors. Nach Abzug der Projektion bleibt ein senkrechter Vektor.',
    figura('La proiezione e il resto formano un angolo retto|The projection and the remainder form a right angle|La proyección y el resto forman un ángulo recto|Projektion und Rest stehen senkrecht aufeinander','2.82,3.76 2.58,3.94 2.76,4.18','0.03,2.6,A;2.23,1.75,A_∥;1.85,5.2,A_⊥',{frecce:'0,0,3,4;3,4,1,5.5;0,0,1,5.5'}));

  parte('lavoro','Lavoro di forze costanti|Work done by constant forces|Trabajo de fuerzas constantes|Arbeit konstanter Kräfte',['lavoro','somma','scalare']);
  s(1,t`Lo spostamento è orizzontale. Trova il lavoro della forza costante di componenti $F_x,F_y$.|The displacement is horizontal. Find the work done by the constant force with components $F_x,F_y$.|El desplazamiento es horizontal. Halla el trabajo de la fuerza constante de componentes $F_x,F_y$.|Die Verschiebung ist waagerecht. Berechne die Arbeit der konstanten Kraft mit den Komponenten $F_x,F_y$.`,
    's_x:m F_x:N F_y:N',i=>[2+i/2,-5-i,6+i],'W:J',(x,a)=>x*a,t`@2\cdot @1`,
    'La componente verticale dello spostamento è nulla. La forza orizzontale è opposta al moto e quindi il suo lavoro è negativo.|The vertical displacement is zero. The horizontal force component opposes the motion, so its work is negative.|El desplazamiento vertical es nulo. La componente horizontal de la fuerza se opone al movimiento, así que su trabajo es negativo.|Die senkrechte Verschiebung ist null. Die waagerechte Kraftkomponente wirkt der Bewegung entgegen und verrichtet daher negative Arbeit.',
    figura('La forza punta a sinistra e lo spostamento a destra|The force points left and the displacement right|La fuerza apunta hacia la izquierda y el desplazamiento hacia la derecha|Die Kraft zeigt nach links und die Verschiebung nach rechts','-3,0 4,0','-1.6,-0.42,F_x;-3.45,1.25,F_y',{frecce:'0,0,-3,2.4,F;0,0,4,0,s',tratteggi:'0,0 -3,0 -3,2.4'}));
  s(2,t`La forza costante forma $120^\circ$ con lo spostamento. Calcola il lavoro dai moduli $F,s$.|The constant force makes an angle of $120^\circ$ with the displacement. Find the work from the magnitudes $F,s$.|La fuerza constante forma $120^\circ$ con el desplazamiento. Calcula el trabajo a partir de los módulos $F,s$.|Die konstante Kraft schließt mit der Verschiebung einen Winkel von $120^\circ$ ein. Berechne die Arbeit aus den Beträgen $F,s$.`,
    'F:N s:m',i=>[8+4*i,1+i/2],'W:J',(a,d)=>-a*d/2,t`-\frac{@1\cdot @2}{2}`);
  serie(3,t`Le forze costanti $\vec F_1,\vec F_2$ agiscono sullo stesso corpo durante lo spostamento $\vec s$. Trova il lavoro totale delle due forze.|The constant forces $\vec F_1,\vec F_2$ act on the same body during displacement $\vec s$. Find the total work done by the two forces.|Las fuerzas constantes $\vec F_1,\vec F_2$ actúan sobre el mismo cuerpo durante el desplazamiento $\vec s$. Halla el trabajo total de las dos fuerzas.|Die konstanten Kräfte $\vec F_1,\vec F_2$ wirken bei der Verschiebung $\vec s$ auf denselben Körper. Berechne die Gesamtarbeit der beiden Kräfte.`,i=>{
    const a=5+i,d=1-i,c=-3-i%4,e=4+i,x=2+i,y=-1-i%3;
    return [righe(t`\vec F_1=${xy(a,d)}\,\mathrm N,\quad\vec F_2=${xy(c,e)}\,\mathrm N`,t`\vec s=${xy(x,y)}\,\mathrm m`),
      t`W=${(a+c)*x+(d+e)*y}\,\mathrm J`,t`\vec R=\vec F_1+\vec F_2=${xy(a+c,d+e)}\,\mathrm N`,t`W=\vec R\cdot\vec s`,t`W=\left(${a+c}\cdot ${x}+${d+e}\cdot(${y})\right)\,\mathrm J`];
  },'Lo spostamento è lo stesso per entrambe le forze. Per la proprietà distributiva, sommare i due lavori equivale a calcolare il lavoro della risultante.|Both forces act through the same displacement. By distributivity, adding their individual works gives the work of the resultant force.|Ambas fuerzas actúan durante el mismo desplazamiento. Por la propiedad distributiva, sumar los dos trabajos equivale a calcular el trabajo de la resultante.|Für beide Kräfte gilt dieselbe Verschiebung. Nach dem Distributivgesetz ist die Summe der beiden Arbeiten gleich der Arbeit der resultierenden Kraft.');

  parte('orientazione','Prodotto vettoriale e momenti|Cross product and torque|Producto vectorial y momentos|Kreuzprodukt und Drehmomente',['vettoriale','momento']);
  serie(1,t`Nella terna destrorsa calcola la componente $z$ di $\vec A\times\vec B$.|In a right-handed coordinate system find the $z$ component of $\vec A\times\vec B$.|En un sistema de ejes dextrógiro calcula la componente $z$ de $\vec A\times\vec B$.|Berechne im rechtshändigen Koordinatensystem die $z$-Komponente von $\vec A\times\vec B$.`,i=>{
    const a=2+i,d=4,c=-3+i,e=1+i;
    return [righe(t`\vec A=${xyz(a,d,0)}`,t`\vec B=${xyz(c,e,0)}`),t`(\vec A\times\vec B)_z=${a*e-d*c}`,t`(\vec A\times\vec B)_z=A_xB_y-A_yB_x`,t`${a}\cdot ${e}-${d}\cdot ${par(c)}`];
  },'Il primo prodotto usa la componente orizzontale del primo vettore. Invertendo l’ordine dei vettori i due prodotti si scambiano e il risultato cambia segno.|The first product uses the horizontal component of the first vector. Reversing the vector order exchanges the two products and changes the sign.|El primer producto usa la componente horizontal del primer vector. Si se invierte el orden de los vectores, los productos se intercambian y cambia el signo.|Im ersten Produkt steht die waagerechte Komponente des ersten Vektors. Vertauscht man die Vektoren, tauschen die beiden Produkte ihre Plätze und das Vorzeichen wechselt.');
  serie(2,t`Calcola il prodotto vettoriale $\vec A\times\vec B$ in una terna destrorsa.|Find the cross product $\vec A\times\vec B$ in a right-handed coordinate system.|Calcula el producto vectorial $\vec A\times\vec B$ en un sistema dextrógiro.|Berechne das Kreuzprodukt $\vec A\times\vec B$ in einem rechtshändigen Koordinatensystem.`,i=>{
    const x=i-2,y=2+i%3,z=1+i;
    return [righe(t`\vec A=${xyz(x,y,1)}`,t`\vec B=${xyz(-1,2,z)}`),t`\vec A\times\vec B=${xyz(y*z-2,-1-x*z,2*x+y)}`];
  });
  s(3,t`Il punto di applicazione della forza ha posizione $\vec r$ rispetto al perno. Calcola il momento con segno, positivo in senso antiorario.|The point of application of the force has position $\vec r$ relative to the pivot. Find the signed torque, taking counterclockwise as positive.|El punto de aplicación de la fuerza tiene posición $\vec r$ respecto al pivote. Calcula el momento con signo, positivo en sentido antihorario.|Der Angriffspunkt der Kraft hat den Ortsvektor $\vec r$ bezüglich des Drehpunkts. Berechne das Drehmoment mit positivem Vorzeichen für den Gegenuhrzeigersinn.`,
    'r_x:m r_y:m F_x:N F_y:N',i=>[0.2+i/10,0.1+i/20,3+i,-10-2*i],t`M_z:N\cdot{}m`,(x,y,a,d)=>x*d-y*a,t`@1\cdot @4-@2\cdot @3`,
    'La forza verticale verso il basso agisce a destra del perno. Quella orizzontale verso destra agisce sopra il perno. Entrambe tendono a far ruotare la leva in senso orario, quindi il momento è negativo.|The downward force acts to the right of the pivot. The rightward force acts above it. Both tend to turn the lever clockwise, so the torque is negative.|La fuerza vertical hacia abajo actúa a la derecha del pivote. La fuerza horizontal hacia la derecha actúa por encima. Ambas tienden a girar la palanca en sentido horario, por lo que el momento es negativo.|Die nach unten gerichtete Kraft wirkt rechts vom Drehpunkt. Die nach rechts gerichtete Kraft greift oberhalb des Drehpunkts an. Beide drehen den Hebel im Uhrzeigersinn, daher ist das Drehmoment negativ.',
    figura('Il perno è in O e la forza è applicata in P|O is the pivot and the force acts at P|El pivote está en O y la fuerza se aplica en P|Der Drehpunkt liegt in O und die Kraft greift in P an','0,0 4,2','-0.42,-0.25,O;3.68,2.35,P;1.55,1.35,r;4.8,2.4,F_x;3.54,0.5,F_y',{frecce:'4,2,5.6,-1.2,F;4,2,5.6,2;4,2,4,-1.2',tratteggi:'5.6,2 5.6,-1.2 4,-1.2',punti:'0,0,,pieno;4,2,,pieno'}));
}
