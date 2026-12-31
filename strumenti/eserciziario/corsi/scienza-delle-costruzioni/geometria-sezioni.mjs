import {problemiStrutture as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]).join('|');
 const d=(n,v)=>[n,col(v)],sin=t=>Math.sin(t*Math.PI/180),cos=t=>Math.cos(t*Math.PI/180);
 const fig=f=>schema({riferimento:0,...f});
 const b=d('b:cm','6 12 9 10 5 7 8'),h=d('h:cm','9 16 15 18 10 14 12'),c=d('c:cm','2 3 2 4 1 3 2');
 const R=d('R:cm','4 6 8 5 9 10 7'),r=d('r:cm','2 3 4 2 5 7 3'),A=d('A:cm^2','12 25 24 48 6 30 18');
 const sz='S_z:cm^3',G='y_G:cm',iz='I_z:cm^4',p='I_{yz}:cm^4';
 const xy=t=>abbina('Nella sezione usa $z$ verso destra e $y$ verso l’alto.|In the section take $z$ to the right and $y$ upwards.|En la sección toma $z$ hacia la derecha e $y$ hacia arriba.',t);
 parte('statici','Momenti statici e porzioni di area|First moments and partial areas|Momentos estáticos y áreas parciales',['momenti-statici','coordinate-baricentro']);
 const raised={poligoni:'0,1.3 4,1.3 4,4.3 0,4.3',frecce:'-1,0,6,0,z;0,-0.5,0,4.32,y',quote:'0 4.3,4 4.3,b,-0.65;4 1.3,4 4.3,h,0.7;4 0,4 1.3,c,0.7'};
 fig(raised);
 s(1,xy('Il lato inferiore del rettangolo è a quota $c$. Calcola il momento statico rispetto a $z$.|The bottom edge of the rectangle is at height $c$. Find its first moment about $z$.|La base del rectángulo se encuentra a cota $c$. Calcula el momento estático respecto a $z$.'),
 [b,h,c],sz,(b,h,c)=>b*h*(c+h/2),
 T`S_z=\int_c^{c+h}by\,dy=\dfrac{b}{2}\big[(c+h)^2-c^2\big]`,T`@1\cdot @2\left(@3+\dfrac{@2}{2}\right)`,
 T`La larghezza è costante, quindi basta integrare la quota per la larghezza. Sviluppando i quadrati si ritrova il prodotto dell’area per la quota del centro. Dividendo il risultato per l’area si ottengono $8\,\mathrm{cm}$, a metà fra i due bordi.|Width is constant, so integrate height times width. Expanding the squares gives area times the height of the centre. Dividing by the area gives $8\,\mathrm{cm}$, halfway between the edges.|La anchura es constante, por lo que integramos la cota por la anchura. Al desarrollar los cuadrados se obtiene el área por la cota del centro. Dividiendo el resultado por el área se obtienen $8\,\mathrm{cm}$, a mitad entre los bordes.`);
 const tri={poligoni:'0,0 4,0 0,5',frecce:'-0.5,0,5.8,0,z;0,-0.5,0,5.8,y',quote:'0 0,4 0,b,0.8;0 0,0 5,h,-0.8'};
 fig(tri);
 s(2,xy('Per il triangolo rettangolo con cateti sugli assi, trova il momento statico rispetto al cateto verticale.|For the right triangle with legs on the axes find the first moment about its vertical leg.|Para el triángulo rectángulo con catetos en los ejes halla el momento estático respecto al cateto vertical.'),
 [h,b],'S_y:cm^3',(h,b)=>b*b*h/6,null,T`\dfrac{@2^2\cdot @1}{6}`);
 const striscia={poligoni:'-2,-2 2,-2 2,-0.8 -2,-0.8',linee:'-2,-2 -2,2 2,2 2,-2',frecce:'-2.4,0,2.34,0,z;0,-2.4,0,2.34,y',quote:'-2 2,2 2,b,-0.75;2 -2,2 2,h,0.8;-2 -2,-2 -0.8,c,-0.7'};
 fig(striscia);
 s(2,xy('Il rettangolo è centrato nell’origine. Calcola il momento statico della sola fascia inferiore di altezza $c$ rispetto a $z$.|The rectangle is centred at the origin. Find the first moment of its bottom strip of height $c$ alone about $z$.|El rectángulo está centrado en el origen. Calcula el momento estático de la franja inferior de altura $c$ respecto a $z$.'),
 [c,b,h],sz,(c,b,h)=>b*c*(c-h)/2,null,T`\dfrac{@2\cdot @1(@1-@3)}{2}`);
 const trap={poligoni:'-3,0 3,0 1.5,4 -1.5,4',frecce:'-3.1,0,4.8,0,z;0,-0.3,0,4.32,y',quote:'-3 0,3 0,b,0.8;-1.5 4,1.5 4,a,-0.75;3 0,3 4,h,0.8'};
 const a=d('a:cm','3 5 6 4 2 4 3');
 fig(trap);
 s(3,xy('Le basi parallele del trapezio isoscele hanno lunghezze $b$ in basso e $a$ in alto. Trova il momento statico rispetto alla base inferiore.|The parallel bases of an isosceles trapezoid have lengths $b$ at the bottom and $a$ at the top. Find the first moment about the lower base.|Las bases paralelas del trapecio isósceles miden $b$ abajo y $a$ arriba. Halla el momento estático respecto a la base inferior.'),
 [a,b,h],sz,(a,b,h)=>(b+2*a)*h*h/6,
 T`S_z=\int_0^h y\left[b+(a-b)\dfrac yh\right]dy`,T`\dfrac{(@2+2\cdot @1)\cdot @3^2}{6}`,
 T`La larghezza varia linearmente fra le basi. Moltiplichiamola per la quota e integriamo. Ponendo $a=b$ si ottiene il rettangolo, mentre per $a=0$ resta l’area del triangolo per un terzo dell’altezza.|Width varies linearly between bases. Multiply by height and integrate. Setting $a=b$ recovers the rectangle, while $a=0$ gives the triangle area times a third of its height.|La anchura varía linealmente entre las bases. La multiplicamos por la cota e integramos. Con $a=b$ se recupera el rectángulo y para $a=0$ queda el área del triángulo por un tercio de su altura.`);

 parte('baricentri','Baricentri con parti aggiunte e fori|Centroids with additions and cutouts|Centroides con añadidos y huecos',['coordinate-baricentro','simmetria-sezioni','baricentro']);
 const blk={poligoni:'0,0 5,0 5,2 3,2 3,4 0,4',tratteggi:'0,2 3,2',frecce:'0,0,6.2,0,z;0,0,0,5.5,y',quote:'0 0,5 0,b,0.8;0 4,3 4,a,-0.7;0 0,0 2,c,-0.8;0 2,0 4,c,-0.8'};
 fig(blk);
 s(1,xy('Due rettangoli sovrapposti, ciascuno alto $c$, hanno i lati sinistri allineati. Trova l’area totale.|Two stacked rectangles of height $c$ each are flush on the left. Find the total area.|Dos rectángulos superpuestos de altura $c$ cada uno se alinean a la izquierda. Halla el área total.'),
 [c,a,b],'A:cm^2',(c,a,b)=>c*(a+b),null,T`@1(@2+@3)`);
 fig(blk);
 s(2,xy('I rettangoli larghi $b$ in basso e $a$ in alto hanno altezza comune $c$ e lato sinistro sull’asse verticale. Trova l’ascissa del baricentro.|The lower rectangle of width $b$ and upper one of width $a$ have equal height $c$ and left edges on the vertical axis. Find the horizontal centroid coordinate.|Los rectángulos de anchuras $b$ abajo y $a$ arriba tienen altura común $c$ y lado izquierdo en el eje vertical. Halla la abscisa del centroide.'),
 [b,a,c],'z_G:cm',(b,a,c)=>(b*b+a*a)/(2*(a+b)),
 T`(bc+ac)z_G=bc\dfrac b2+ac\dfrac a2`,T`\dfrac{@1^2+@2^2}{2(@1+@2)}`,
 T`Sommiamo i momenti statici dei rettangoli rispetto al bordo sinistro e dividiamo per l’area totale. L’altezza comune si semplifica. Il risultato è più vicino al centro del rettangolo largo, che pesa di più nella media.|Add the first moments of the rectangles about the left edge and divide by total area. The common height cancels. The answer is closer to the centre of the wider rectangle, which has greater weight in the average.|Sumamos los momentos estáticos de los rectángulos respecto al borde izquierdo y dividimos por el área total. La altura común se simplifica. El resultado se acerca más al centro del rectángulo ancho, que pesa más en la media.`);
 fig(trap);
 s(2,xy('Nel trapezio isoscele con base minore $a$ in alto trova la quota del baricentro sopra la base maggiore.|For an isosceles trapezoid with smaller base $a$ at the top find the height of the centroid above the larger base.|En el trapecio isósceles con base menor $a$ arriba halla la altura del centroide sobre la base mayor.'),
 [h,d('a:cm','2 7 4 6 3 2 4'),b],G,(h,a,b)=>h*(b+2*a)/(3*(a+b)),null,T`\dfrac{@1(@3+2\cdot @2)}{3(@2+@3)}`);
 const circle={cerchi:'0,0,3;0,0.65,1.15,foro',frecce:'0,0,4.3,0,z;0,0,0,4,y;0,0,-2.12,-2.12,;0,0.65,1.15,0.65,',quote:'0 0,0 0.65,e,-1.7',etichette:'0.65,0.9,r;-1.2,-1.7,R'};
 const e=d('e:cm','1 2 1.5 2 1 1.5 2');
 fig(circle);
 s(3,xy('Da un disco di raggio $R$ centrato nell’origine togli un foro di raggio $r$ centrato a quota $e$ sull’asse verticale. Trova la quota del baricentro residuo.|From a disk of radius $R$ centred at the origin remove a hole of radius $r$ centred at height $e$ on the vertical axis. Find the remaining centroid height.|De un disco de radio $R$ centrado en el origen quita un agujero de radio $r$ centrado a cota $e$ sobre el eje vertical. Halla la cota del centroide restante.'),
 [R,r,e],G,(R,r,e)=>-r*r*e/(R*R-r*r),
 T`\pi(R^2-r^2)y_G=0-\pi r^2e`,T`-\dfrac{@2^2\cdot @3}{@1^2-@2^2}`,
 T`Il disco pieno ha momento statico nullo. Sottraiamo sia l’area del foro sia il suo momento positivo. Il baricentro si abbassa e torna nell’origine per foro concentrico. Verifichiamo $e+r<R$ per garantire che il foro sia interno.|The solid disk has zero first moment. Subtract both the hole area and its positive first moment. The centroid shifts down and returns to the origin for a concentric hole. Check $e+r<R$ to keep the hole inside.|El disco macizo tiene momento estático nulo. Restamos tanto el área del agujero como su momento positivo. El centroide baja y vuelve al origen para un agujero concéntrico. Verificamos $e+r<R$ para que el agujero sea interior.`);


 parte('inerzie','Inerzie e trasporto di Steiner|Second moments and parallel axes|Inercias y ejes paralelos',['momenti-inerzia','inerzia-rettangolo','steiner']);
 const rect={poligoni:'-2,-3 2,-3 2,3 -2,3',frecce:'-2.6,0,2.35,0,z;0,-3.3,0,3.38,y',quote:'-2 3,2 3,b,-0.75;2 -3,2 3,h,0.8'};
 fig(rect);
 s(1,xy('Per il rettangolo centrato nell’origine calcola l’inerzia rispetto all’asse verticale.|Find the second moment about the vertical axis of the rectangle centred at the origin.|Para el rectángulo centrado en el origen calcula la inercia respecto al eje vertical.'),
 [d('b:cm','7 8 12 6 9 10 5'),h],'I_y:cm^4',(b,h)=>h*b**3/12,null,T`\dfrac{@2\cdot @1^3}{12}`);
 fig(tri);
 s(2,xy('Il triangolo ha cateti sugli assi. Calcola l’inerzia rispetto alla base orizzontale.|The triangle has its legs on the axes. Find its second moment about the horizontal base.|El triángulo tiene los catetos sobre los ejes. Halla la inercia respecto a la base horizontal.'),
 [d('h:cm','12 8 10 14 15 9 6'),b],iz,(h,b)=>b*h**3/12,
 T`I_z=b\int_0^h y^2\left(1-\dfrac yh\right)dy`,T`\dfrac{@2\cdot @1^3}{12}`,
 T`La striscia si restringe linearmente verso il vertice. Prendiamo la differenza degli integrali di secondo e terzo grado. Rispetto alla stessa base il rettangolo circoscritto ha inerzia quadrupla, perché contiene anche l’area lontana dalla base.|The strip narrows linearly towards the apex. Subtract the integrals of the quadratic and cubic terms. About this base the enclosing rectangle has four times the inertia because it includes extra area far from the base.|La franja se estrecha linealmente hacia el vértice. Restamos las integrales de segundo y tercer grado. Respecto a esta base el rectángulo circunscrito tiene una inercia cuatro veces mayor porque incluye área adicional alejada de la base.`);
 fig(raised);
 s(2,xy('Il rettangolo inizia alla quota $c$. Trasporta l’inerzia baricentrica sull’asse orizzontale in figura.|The rectangle starts at height $c$. Transfer its centroidal second moment to the horizontal axis shown.|El rectángulo empieza a cota $c$. Traslada su inercia central al eje horizontal indicado.'),
 [h,c,b],iz,(h,c,b)=>b*h*(h*h/12+(c+h/2)**2),null,T`@3\cdot @1\left[\dfrac{@1^2}{12}+\left(@2+\dfrac{@1}{2}\right)^2\right]`);
 fig(circle);
 s(3,xy('Nel disco di raggio $R$ il centro del foro di raggio $r$ è sull’asse verticale a quota $e$. Calcola l’inerzia orizzontale rispetto al diametro esterno a quota zero.|In the disk of radius $R$ the hole of radius $r$ is centred on the vertical axis at height $e$. Find the second moment about the horizontal diameter at height zero.|En el disco de radio $R$ el centro del agujero de radio $r$ está en el eje vertical a cota $e$. Calcula la inercia respecto al diámetro horizontal a cota cero.'),
 [e,d('R:cm','6 7 9 8 7 9 8'),r],iz,(e,R,r)=>Math.PI*((R**4-r**4)/4-r*r*e*e),
 T`I_z=I_{z,\mathrm{ext}}-(I_{z,C}+\pi r^2e^2)`,T`\pi\left(\dfrac{@2^4-@3^4}{4}-@3^2\cdot @1^2\right)`,
 T`Per simmetria l’inerzia diametrale è metà della polare. Prima trasportiamo l’inerzia del foro dal centro $C$ all’asse richiesto, poi sottraiamo tutto il contributo. A raggio fissato un foro più lontano dall’asse riduce di più l’inerzia.|By symmetry the diametral second moment is half the polar one. Transfer the hole inertia from its centre $C$ to the required axis, then subtract the entire contribution. At fixed radius a more distant hole removes more inertia.|Por simetría la inercia diametral es la mitad de la polar. Trasladamos la inercia del agujero desde su centro $C$ al eje pedido y restamos toda la contribución. A radio fijo un agujero más alejado del eje reduce más la inercia.`);

 parte('prodotti','Prodotti d’inerzia con segno|Signed products of inertia|Productos de inercia con signo',['prodotto-inerzia','trasporto-prodotto']);
 const pro=z=>xy(abbina(T`Usa $I_{yz}=\int_A yz\,dA$.|Use $I_{yz}=\int_A yz\,dA$.|Usa $I_{yz}=\int_A yz\,dA$.`,z));
 const off={poligoni:'-4,1 -1,1 -1,3 -4,3',frecce:'-4.6,0,1.3,0,z;0,-0.5,0,4,y',punti:'-2.5,2,G,baricentro',quote:'-2.5 0,0 0,a,0.7;0 0,0 2,c,0.7'};
 fig(off);
 s(1,pro('Il rettangolo di area $A$ con lati paralleli agli assi ha centro $G=(-a,c)$. Trova il prodotto rispetto all’origine.|An axis-aligned rectangle of area $A$ has centre $G=(-a,c)$. Find the product about the origin.|El rectángulo de área $A$ con lados paralelos a los ejes tiene centro $G=(-a,c)$. Halla el producto respecto al origen.'),
 [A,a,c],p,(A,a,c)=>-A*a*c,null,T`-@1\cdot @2\cdot @3`);
 fig(tri);
 s(2,pro('Per il triangolo con cateti sugli assi integra sul primo quadrante per trovare il prodotto rispetto ai cateti.|For the triangle with legs on the axes integrate over the first quadrant to find the product about the legs.|Para el triángulo con catetos en los ejes integra en el primer cuadrante para hallar el producto respecto a los catetos.'),
 [b,d('h:cm','7 9 12 15 8 11 6')],p,(b,h)=>b*b*h*h/24,
 T`I_{yz}=\int_0^h y\int_0^{b(1-\dfrac{y}{h})} z\,dz\,dy`,T`\dfrac{@1^2\cdot @2^2}{24}`,
 T`L’estremo destro della striscia è sull’ipotenusa. L’integrale interno dà metà del quadrato della larghezza. Dopo l’integrazione in $y$ il prodotto è positivo, come previsto dai segni delle due coordinate.|The right edge of each strip is on the hypotenuse. The inner integral gives half the squared width. After integration in $y$ the product is positive, as expected from the signs of both coordinates.|El extremo derecho de la franja está en la hipotenusa. La integral interior da la mitad del cuadrado de la anchura. Tras integrar en $y$ el producto es positivo, como indican los signos de ambas coordenadas.`);
 fig({...rect,cerchi:'1,1.6,0.55,foro',punti:'1,1.6,C,centro',quote:'0 1.6,1 1.6,a,-0.85;1 0,1 1.6,c,1.8'});
 s(2,pro('In un rettangolo centrato e parallelo agli assi è ricavato un foro circolare interno di raggio $r$ e centro $(a,c)$. Trova il prodotto residuo negli assi originali.|A centred axis-aligned rectangle has an internal circular hole of radius $r$ and centre $(a,c)$. Find the remaining product about the original axes.|Un rectángulo centrado y paralelo a los ejes tiene un agujero circular interior de radio $r$ y centro $(a,c)$. Halla el producto restante en los ejes originales.'),
 [r,a,c],p,(r,a,c)=>-Math.PI*r*r*a*c,null,T`-\pi\cdot @1^2\cdot @2\cdot @3`);
 fig({...tri,tratteggi:'0,1.67 3.2,1.67;1.33,0 1.33,3.8',punti:'1.33,1.67,G,baricentro'});
 s(3,pro('Il triangolo ha cateti sugli assi. Trova il prodotto rispetto agli assi baricentrici paralleli ai cateti.|The triangle has legs on the axes. Find the product about centroidal axes parallel to the legs.|El triángulo tiene los catetos sobre los ejes. Halla el producto respecto a los ejes centrales paralelos a los catetos.'),
 [h,d('b:cm','9 5 10 12 6 8 9')],'I_{yz,G}:cm^4',(h,b)=>-b*b*h*h/72,
 T`I_{yz,G}=\dfrac{b^2h^2}{24}-\dfrac{bh}{2}\dfrac{b}{3}\dfrac{h}{3}`,T`-\dfrac{@2^2\cdot @1^2}{72}`,
 T`Invertiamo il trasporto sottraendo l’area per il prodotto delle coordinate del baricentro. Il segno diventa negativo. Lo conferma il fatto che le strisce più alte hanno il centro più a sinistra.|Reverse the shift by subtracting area times the product of centroid coordinates. The sign becomes negative. This agrees with the fact that the higher strips have centres farther left.|Invertimos el traslado restando el área por el producto de las coordenadas del centroide. El signo se vuelve negativo, de acuerdo con que las franjas más altas tienen su centro más a la izquierda.`);


 parte('rotazioni','Rotazione e assi principali|Rotation and principal axes|Rotación y ejes principales',['rotazione-assi','assi-principali','momento-polare']);
 const rot={frecce:'-3,0,3.8,0,z;0,-2.4,0,3.1,y;-2.5,-1.25,3,1.5,z′;1.1,-2.2,-1.35,2.7,y′',etichette:'1.55,0.34,θ'};
 const base={...rot,frecce:'-3,0,3.8,0,z;0,-2.4,0,3.1,y',etichette:'-0.3,-0.3,G'};
 const Z=d('I_z:cm^4','80 96 65 108 130 75 84'),Y=d('I_y:cm^4','50 72 35 80 70 55 60'),P=d(p,'12 -16 8 -21 40 -10 5');
 const th=d(T`\theta:°`,'30 60 45 15 75 40 30');
 const axes=t=>pro(abbina(T`Gli assi sono baricentrici e $\theta$ è antiorario da $z$ a $z'$.|The axes are centroidal and $\theta$ is counterclockwise from $z$ to $z'$.|Los ejes son centrales y $\theta$ es antihorario desde $z$ hasta $z'$.`,t));
 fig(base);
 s(1,xy('Con le inerzie ortogonali baricentriche trova l’inerzia polare nel baricentro.|Given the perpendicular centroidal second moments find the polar second moment at the centroid.|Con las inercias centrales ortogonales halla la inercia polar en el centroide.'),
 [Z,Y],'I_p:cm^4',(z,y)=>z+y,null,T`@1+@2`);
 fig(rot);
 s(2,axes(T`Con assi iniziali principali trova $I_{z'}$.|Starting with principal axes find $I_{z'}$.|Si los ejes iniciales son principales halla $I_{z'}$.`),
 [Y,Z,th],"I_{z'}:cm^4",(y,z,t)=>z*cos(t)**2+y*sin(t)**2,
 T`y'=y\cos\theta-z\sin\theta,\quad I_{yz}=0`,T`@2\cos^2 @3+@1\sin^2 @3`,
 T`Integriamo il quadrato della nuova quota. Il termine misto scompare negli assi principali. Le due inerzie hanno pesi positivi di somma uno e il risultato cade fra i valori iniziali.|Integrate the square of the new height. The mixed term vanishes in principal axes. The two moments have positive weights summing to one, so the result lies between the initial values.|Integramos el cuadrado de la nueva cota. El término mixto se anula en los ejes principales. Las inercias tienen pesos positivos de suma uno y el resultado queda entre los valores iniciales.`);
 fig(rot);
 s(2,axes(T`Calcola il prodotto dopo la rotazione.|Compute the product after rotation.|Calcula el producto tras la rotación.`),
 [Z,P,Y,th],"I_{y'z'}:cm^4",(z,p,y,t)=>p*cos(2*t)+(z-y)*sin(2*t)/2,null,T`@2\cos(2\cdot @4)+\dfrac{@1-@3}{2}\sin(2\cdot @4)`);
 fig(base);
 s(3,pro('Dai dati baricentrici determina la minore inerzia principale.|Use the centroidal data to determine the smaller principal second moment.|Con los datos centrales determina la menor inercia principal.'),
 [P,Y,Z],T`I_{\min}:cm^4`,(p,y,z)=>(y+z-Math.hypot(y-z,2*p))/2,
 T`(I_y-\lambda)(I_z-\lambda)-I_{yz}^2=0`,T`\dfrac{@2+@3-\sqrt{(@2-@3)^2+4\cdot @1^2}}{2}`,
 T`Le radici del polinomio caratteristico sono le inerzie principali. Scegliamo il segno meno e controlliamo la traccia. L’altra radice è $85\,\mathrm{cm^4}$, quindi la somma coincide con l’inerzia polare.|The roots of the characteristic polynomial are the principal second moments. Take the minus sign and check the trace. The other root is $85\,\mathrm{cm^4}$, so their sum equals the polar second moment.|Las raíces del polinomio característico son las inercias principales. Elegimos el signo menos y comprobamos la traza. La otra raíz es $85\,\mathrm{cm^4}$, de modo que la suma coincide con la inercia polar.`);

 parte('moduli','Raggi, moduli e similitudine|Radii, section moduli and scaling|Radios, módulos y semejanza',['raggio-inerzia','modulo-resistente','scala-sezioni']);
 const ring={cerchi:'0,0,3;0,0,1.7,foro',frecce:'-3.2,0,4.2,0,z;0,-3.3,0,4,y;0,0,2.12,2.12,R;0,0,-1.2,1.2,r'};
 fig(rect);
 s(1,xy('Trova il modulo resistente del rettangolo centrato rispetto all’asse orizzontale.|Find the section modulus of the centred rectangle about the horizontal axis.|Halla el módulo resistente del rectángulo centrado respecto al eje horizontal.'),
 [h,d('b:cm','8 7 11 5 10 6 12')],'W_z:cm^3',(h,b)=>b*h*h/6,null,T`\dfrac{@2\cdot @1^2}{6}`);
 fig(ring);
 s(2,xy('Trova il raggio d’inerzia della corona concentrica rispetto al diametro orizzontale.|Find the radius of gyration of the concentric annulus about its horizontal diameter.|Halla el radio de giro de la corona concéntrica respecto al diámetro horizontal.'),
 [r,R],T`\rho_z:cm`,(r,R)=>Math.hypot(r,R)/2,
 T`\rho_z^2=\dfrac{\pi(R^4-r^4)}{4\pi(R^2-r^2)}`,T`\dfrac{\sqrt{@2^2+@1^2}}{2}`,
 T`Dividiamo l’inerzia diametrale per l’area. Scomponiamo la differenza di quarte potenze e prendiamo la radice positiva. Nel limite del disco pieno si ritrova metà del raggio esterno.|Divide the diametral second moment by area. Factor the difference of fourth powers and take the positive root. For a solid disk the result becomes half the outer radius.|Dividimos la inercia diametral por el área. Factorizamos la diferencia de cuartas potencias y tomamos la raíz positiva. Para el disco macizo resulta la mitad del radio exterior.`);
 fig({poligoni:'0,0 1,0 1,1.5 0,1.5;3,0 4.6,0 4.6,2.4 3,2.4',quote:'0 0,1 0,b,0.6;3 0,4.6 0,B,0.6',tratteggi:'-0.3,0.75 1.3,0.75;2.7,1.2 4.9,1.2',etichette:'0.5,1.9,W;3.8,2.8,W′'});
 s(2,T`Due sezioni sono simili. Dato il modulo resistente $W$ rispetto all’asse baricentrico orizzontale della prima, calcola quello della seconda se la larghezza passa da $b$ a $B$.|Two sections are similar. Given the section modulus $W$ about the horizontal centroidal axis of the first find that of the second when the width changes from $b$ to $B$.|Dos secciones son semejantes. Dado el módulo resistente $W$ respecto al eje horizontal central de la primera, halla el de la segunda si la anchura pasa de $b$ a $B$.`,
 [b,d('B:cm','9 18 12 15 8 14 12'),d('W:cm^3','30 80 45 40 15 50 42')],"W':cm^3",(b,B,W)=>W*(B/b)**3,null,T`@3\left(\dfrac{@2}{@1}\right)^3`);
 fig({...tri,tratteggi:'0,1.67 3.2,1.67',punti:'1.33,1.67,G,baricentro'});
 s(3,xy('Per il triangolo con cateti sugli assi determina il più piccolo dei due moduli resistenti rispetto all’asse baricentrico orizzontale.|For the triangle with legs on the axes find the smaller of the two section moduli about the horizontal centroidal axis.|Para el triángulo con catetos en los ejes halla el menor de los dos módulos resistentes respecto al eje horizontal central.'),
 [d('b:cm','10 11 7 9 12 6 5'),h],T`W_{\min}:cm^3`,(b,h)=>b*h*h/24,
 T`I_{z,G}=\dfrac{bh^3}{12}-\dfrac{bh}{2}\left(\dfrac h3\right)^2=\dfrac{bh^3}{36}`,T`\dfrac{@1\cdot @2^2}{24}`,
 T`Trasportiamo l’inerzia dalla base al baricentro. Il vertice superiore dista $\dfrac{2h}{3}$ dall’asse, il doppio della base. Dividiamo per questa distanza maggiore. Il modulo ottenuto deve essere metà di quello alla base.|Shift the second moment from the base to the centroid. The top vertex is $\dfrac{2h}{3}$ from the axis, twice as far as the base. Divide by this larger distance. The resulting modulus must be half the one at the base.|Trasladamos la inercia de la base al centroide. El vértice superior dista $\dfrac{2h}{3}$ del eje, el doble que la base. Dividimos por esta distancia mayor. El módulo obtenido debe ser la mitad del correspondiente a la base.`);
}
