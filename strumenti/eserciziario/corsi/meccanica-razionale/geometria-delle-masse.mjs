import {problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie}=problemi(banca),T=String.raw;
 function s(livello,testo,campi,righe,...resto){
  const dati=righe.split(';').map(r=>r.split(' ').map(Number));
  if(dati.length!==(resto[4]?7:6)||dati.some(r=>r.length!==campi.length))throw Error('Dati incompleti per '+campi);
  if(dati.length===6)dati.push(dati[0]);
  serie(livello,testo,campi.map((campo,i)=>[campo,dati.map(r=>r[i])]),...resto);
 }

 const m='m:kg',n='n:kg',M='M:kg',a='a:m',b='b:m',d='d:m',R='R:m',r='r:m',h='h:m',L=T`\ell:m`,l=T`\lambda_0:kg/m`;
 const J=T`:kg\,m^2`, X='I_{xx}'+J,Y='I_{yy}'+J,Z='I_{zz}'+J,U='I_u'+J,D='I_{xy}'+J;
 const asta={nodi:'O,0,0;A,6,0',aste:'O-A',quote:'O,A,ℓ,0.9'};
 const disco={cerchi:'0,0,3;1.4,0,1,foro',punti:'0,0;1.4,0',etichette:'-0.28,-0.26,O;1.68,-0.34,C',quote:'0 0,1.4 0,d,1.4;0 0,0 3,R,-1.2;1.4 0,2.4 0,r,-0.4'};
 parte('densita','Densità e primo momento di massa|Density and first mass moment|Densidad y primer momento de masa',['sistema-materiale','centro-di-massa','additivita','corpi-con-fori']);
 schema(asta);
 s(1,T`Un filo rettilineo lungo $\ell$ ha densità lineare che cresce uniformemente da $\lambda_0$ a $3\lambda_0$. Trova la massa $M$.|A straight wire of length $\ell$ has linear density increasing linearly from $\lambda_0$ to $3\lambda_0$. Find its mass $M$.|Un alambre recto de longitud $\ell$ tiene densidad lineal que crece uniformemente de $\lambda_0$ a $3\lambda_0$. Halla su masa $M$.`,
 [L,l],'2 0.6;4 1.5;3 0.8;1.5 2;5 1.2;2.5 0.4;3 1.5',M,(t,l)=>2*t*l,
 T`M=\int_0^\ell\lambda_0\left(1+\dfrac{2x}{\ell}\right)dx`,T`2\cdot @1\cdot @2`,
 T`Poniamo l’origine all’estremo meno denso. La pendenza della densità è $\dfrac{2\lambda_0}{\ell}$. Integrando otteniamo due contributi uguali. Per controllo, la media delle densità estreme è $3\,\mathrm{kg/m}$.|Place the origin at the less dense end. The density slope is $\dfrac{2\lambda_0}{\ell}$. Integration gives two equal contributions. As a check the mean of the endpoint densities is $3\,\mathrm{kg/m}$.|Situamos el origen en el extremo menos denso. La pendiente de la densidad es $\dfrac{2\lambda_0}{\ell}$. La integración da dos contribuciones iguales. Como comprobación, la media de las densidades extremas es $3\,\mathrm{kg/m}$.`);
 schema(asta);
 s(2,T`Sull’asta $0\le x\le\ell$ la densità è $\lambda_0\left(1+\dfrac{x^2}{\ell^2}\right)$. Calcola $x_G$.|The rod $0\le x\le\ell$ has density $\lambda_0\left(1+\dfrac{x^2}{\ell^2}\right)$. Find $x_G$.|En la barra $0\le x\le\ell$ la densidad es $\lambda_0\left(1+\dfrac{x^2}{\ell^2}\right)$. Calcula $x_G$.`,
 [L,l],'1 2;2 0.4;3 1.8;4 1;5 1.6;6 0.7','x_G:m',(t,l)=>9*t/16,null,T`\dfrac{9\cdot @1}{16}`);
 schema({...asta,punti:'6,0',etichette:'6.4,0.28,n;3,0.34,m'});
 s(2,T`Un’asta omogenea $OA$ di massa $m$ e lunghezza $\ell$ porta in $A$ una massa puntiforme $n$. Trova la distanza di $G$ da $A$.|A uniform rod $OA$ of mass $m$ and length $\ell$ carries at $A$ a point mass $n$. Find the distance of $G$ from $A$.|Una barra homogénea $OA$ de masa $m$ y longitud $\ell$ lleva en $A$ una masa puntual $n$. Halla la distancia de $G$ a $A$.`,
 [m,L,n],'3 4 2;2 1 4;4 2 6;1 5 1;6 2 3;5 3 2','AG:m',(m,t,n)=>m*t/(2*(m+n)),null,T`\dfrac{@1\cdot @2}{2(@1+@3)}`);
 schema(disco);
 s(3,T`Da un disco omogeneo di centro $O$ e raggio $R$ si toglie un disco di raggio $r$ con centro $C=(d,0)$, con $d+r<R$. Trova $x_G$ della parte rimasta.|From a uniform disk centered at $O$ with radius $R$, remove a disk of radius $r$ centered at $C=(d,0)$, with $d+r<R$. Find $x_G$ of the remaining part.|De un disco homogéneo de centro $O$ y radio $R$ se retira un disco de radio $r$ y centro $C=(d,0)$, con $d+r<R$. Halla $x_G$ de la parte restante.`,
 [R,r,d],'3 1 1.5;4 1 2;5 2 1;6 2 3;4 1.5 1.5;2 0.5 1;5 1 3','x_G:m',(R,r,d)=>-d*r*r/(R*R-r*r),
 T`\sigma\pi(R^2-r^2)x_G+\sigma\pi r^2 d=0`,T`-\dfrac{@3\cdot @2^2}{@1^2-@2^2}`,
 T`Rimettendo la parte tolta il centro torna in $O$. I due primi momenti si compensano e la densità comune si semplifica. Il segno negativo indica lo spostamento verso sinistra. Per $d=0$ si ritrova il centro del disco.|Replacing the removed part restores the center to $O$. The first moments cancel and the common density drops out. The negative sign indicates a shift to the left. For $d=0$ the center of the disk is recovered.|Al reponer la parte retirada el centro vuelve a $O$. Los primeros momentos se compensan y la densidad común se simplifica. El signo negativo indica un desplazamiento a la izquierda. Para $d=0$ se recupera el centro del disco.`);

 parte('simmetria','Baricentri di fili, lamine e solidi|Centers of mass of wires, plates and solids|Centros de masa de alambres, láminas y sólidos',['simmetria-materiale','baricentri-lamine','baricentri-solidi','additivita']);
 const arco=Array.from({length:41},(_,i)=>[3*Math.cos(i*Math.PI/40),3*Math.sin(i*Math.PI/40)].map(v=>v.toFixed(5)).join(',')).join(' ');
 const semi={linee:arco,punti:'0,0',tratteggi:'-3,0 3,0;0,0 0,3',etichette:'0.3,-0.25,O',quote:'0 0,3 0,R,0.85'};
 schema(semi);
 s(1,T`Un filo omogeneo di massa $m$ forma la semicirconferenza $y\ge0$ di centro $O$ e raggio $R$. Trova $y_G$.|A uniform wire of mass $m$ forms the semicircle $y\ge0$ centered at $O$ with radius $R$. Find $y_G$.|Un alambre homogéneo de masa $m$ forma la semicircunferencia $y\ge0$ de centro $O$ y radio $R$. Halla $y_G$.`,
 [m,R],'3 0.5;2 1;4 1.5;5 2;6 3;1 4;2 2.5','y_G:m',(m,r)=>2*r/Math.PI,
 T`m y_G=\int_0^\pi R\sin\vartheta\,\dfrac{m}{\pi}\,d\vartheta`,T`\dfrac{2\cdot @2}{\pi}`,
 T`Su un arco omogeneo la massa è proporzionale all’angolo sotteso. La simmetria dà $x_G=0$. L’integrale del seno vale $2$ e la quota risulta compresa fra il diametro e il punto più alto del filo.|On a uniform arc mass is proportional to the angle subtended. Symmetry gives $x_G=0$. The sine integral equals $2$ and the height lies between the diameter and the highest point of the wire.|En un arco homogéneo la masa es proporcional al ángulo subtendido. Por simetría $x_G=0$. La integral del seno vale $2$ y la altura queda entre el diámetro y el punto más alto del alambre.`);
 schema({...semi,poligoni:arco,punti:'0,0;0,3',etichette:'0.3,-0.25,O;0.35,3.35,n;1.3,1.4,m'});
 s(2,T`Una lamina semicircolare uniforme di massa $m$ e raggio $R$, centrata in $O$ nel semipiano $y\ge0$, porta una massa puntiforme $n$ alla sommità. Ricava $y_G$.|A uniform semicircular plate of mass $m$ and radius $R$, centered at $O$ in $y\ge0$, carries a point mass $n$ at its top. Find $y_G$.|Una lámina semicircular uniforme de masa $m$ y radio $R$, centrada en $O$ en el semiplano $y\ge0$, lleva una masa puntual $n$ en la cima. Halla $y_G$.`,
 [m,R,n],'2 1 3;3 1.5 1;4 0.5 2;5 2 3;3 3 5;6 1 2','y_G:m',(m,r,n)=>r*(4*m/(3*Math.PI)+n)/(m+n),null,T`\dfrac{@2(4\cdot @1+3\pi\cdot @3)}{3\pi(@1+@3)}`);
 const cono={poligoni:'0,0 4,0 2,3',tratteggi:'2,0 2,3.7',quote:'2 0,4 0,R;4 0,4 3,h',riferimento:0,etichette:'1.7,-0.23,O;2.3,3.6,z'};
 schema({...cono,punti:'2,3',etichette:cono.etichette+';1.65,3.22,n;1.2,0.66,m'});
 s(2,T`Un cono pieno omogeneo di massa $m$ e altezza $h$ porta nel vertice una massa $n$. Trova la quota del centro di massa dalla base.|A uniform solid cone of mass $m$ and height $h$ carries a point mass $n$ at its apex. Find the center of mass height above the base.|Un cono macizo homogéneo de masa $m$ y altura $h$ lleva en el vértice una masa $n$. Halla la altura del centro de masa sobre la base.`,
 [m,h,n],'3 4 5;2 3 1;5 2 1;6 2 4;9 4 3;4 3 8','z_G:m',(m,h,n)=>h*(m/4+n)/(m+n),null,T`\dfrac{@2(@1+4\cdot @3)}{4(@1+@3)}`);
 schema({...cono,poligoni:cono.poligoni+';0,0 4,0 2,-2',tratteggi:'2,-2 2,3.7',quote:'4 0,4 3,h;4 -2,4 0,b'});
 s(3,T`Due coni pieni dello stesso materiale omogeneo condividono la base su $z=0$. I vertici sono sull’asse $z$ alle quote $h$ e $-b$. Trova $z_G$.|Two solid cones of the same uniform material share their base in $z=0$. Their tips lie on the $z$ axis at heights $h$ and $-b$. Find $z_G$.|Dos conos macizos del mismo material homogéneo comparten la base en $z=0$. Sus vértices están en el eje $z$ a alturas $h$ y $-b$. Halla $z_G$.`,
 [h,b],'4 2;2 3;5 5;1.5 2;3 1;2.5 4;6 2','z_G:m',(h,b)=>(h-b)/4,
 T`z_G=\dfrac{h^2-b^2}{4(h+b)}`,T`\dfrac{@1-@2}{4}`,
 T`Le masse sono proporzionali alle altezze. I baricentri distano dalla base un quarto della rispettiva altezza e hanno quote di segno opposto. La differenza di quadrati si fattorizza. Per altezze uguali la simmetria restituisce $z_G=0$.|Masses are proportional to heights. Each center lies a quarter of its height from the base, on opposite sides. Factor the difference of squares. Equal heights give $z_G=0$ by symmetry.|Las masas son proporcionales a las alturas. Los centros distan de la base la cuarta parte de cada altura y tienen cotas de signo opuesto. Se factoriza la diferencia de cuadrados. Para alturas iguales la simetría da $z_G=0$.`);


 parte('momenti','Momenti assiali, prodotti e raggi d’inerzia|Axial moments, products and radii of gyration|Momentos axiales, productos y radios de giro',['momento-di-inerzia','prodotti-di-inerzia','momenti-notevoli']);
 const due={punti:'4,0;0,2.4',etichette:'4.28,0.3,m;0.35,2.65,n;-0.24,-0.23,O',frecce:'0,0,5.4,0,x;0,0,0,3.8,y',riferimento:0,quote:'0 0,4 0,a;0 2.4,0 0,b'};
 schema(due);
 s(1,T`Due punti di masse $m,n$ occupano $(a,0,0)$ e $(0,b,0)$. Trova il momento d’inerzia rispetto a $z$.|Point masses $m,n$ are at $(a,0,0)$ and $(0,b,0)$. Find the moment of inertia about $z$.|Dos masas puntuales $m,n$ ocupan $(a,0,0)$ y $(0,b,0)$. Halla el momento de inercia respecto a $z$.`,
 [m,n,a,b],'2 3 1 4;4 2 3 1;5 3 2 1;3 4 1.5 2;1 5 2.5 3;2 3 2 1;4 3 2 1.5',Z,(m,n,a,b)=>m*a*a+n*b*b,
 T`I_{zz}=\sum_i m_i(x_i^2+y_i^2)`,T`@1\cdot @3^2+@2\cdot @4^2`,
 T`Le distanze dall’asse sono $a,b$. Le masse giacciono nel piano, quindi possiamo anche sommare $I_{xx}=6{,}75\,\mathrm{kg\,m^2}$ e $I_{yy}=16\,\mathrm{kg\,m^2}$.|The distances to the axis are $a,b$. Since both masses lie in the plane we can also add $I_{xx}=6{,}75\,\mathrm{kg\,m^2}$ and $I_{yy}=16\,\mathrm{kg\,m^2}$.|Las distancias al eje son $a,b$. Como ambas masas están en el plano, también podemos sumar $I_{xx}=6{,}75\,\mathrm{kg\,m^2}$ e $I_{yy}=16\,\mathrm{kg\,m^2}$.`);
 schema(asta);
 s(2,T`Un filo sull’asse $x$, da $0$ a $\ell$, ha densità $\lambda(x)=\lambda_0\dfrac{x^2}{\ell^2}$. Ricava $I_{yy}$.|A wire on the $x$ axis from $0$ to $\ell$ has density $\lambda(x)=\lambda_0\dfrac{x^2}{\ell^2}$. Find $I_{yy}$.|Un alambre sobre el eje $x$, de $0$ a $\ell$, tiene densidad $\lambda(x)=\lambda_0\dfrac{x^2}{\ell^2}$. Halla $I_{yy}$.`,
 [l,L],'1 2;1.5 4;2 3;0.8 2;1.2 1.5;2.5 1',Y,(g,t)=>g*t**3/5,null,T`\dfrac{@1\cdot @2^3}{5}`);
 const cerchio=rad=>Array.from({length:65},(_,i)=>[rad*Math.cos(i*Math.PI/32),rad*Math.sin(i*Math.PI/32)].map(v=>v.toFixed(5)).join(',')).join(' ');
 schema({linee:cerchio(3)+';'+cerchio(1.5),punti:'0,0',etichette:'0.3,0.25,O;3.3,0.2,m;-1.75,0.25,n',quote:'0 0,0 3,R,0.85;-1.5 0,0 0,r,0.75'});
 s(2,T`Due anelli sottili concentrici nel piano $Oxy$, di centro $O$, hanno masse $m,n$ e raggi $R,r$. Calcola il raggio d’inerzia rispetto a $z$.|Two concentric thin hoops in $Oxy$, centered at $O$, have masses $m,n$ and radii $R,r$. Find the radius of gyration about $z$.|Dos aros delgados concéntricos en el plano $Oxy$, de centro $O$, tienen masas $m,n$ y radios $R,r$. Halla el radio de giro respecto a $z$.`,
 [m,n,R,r],'3 4 2 1;2 6 3 2;5 4 1.5 0.5;4 3 2.5 1;6 1 3 1.5;2 5 4 3',T`\rho_z:m`,(m,n,R,r)=>Math.sqrt((m*R**2+n*r**2)/(m+n)),null,T`\sqrt{\dfrac{@1\cdot @3^2+@2\cdot @4^2}{@1+@2}}`);
 const diag={nodi:'A,0,3;B,5,0',aste:'A-B',frecce:'0,0,6,0,x;0,0,0,4,y',riferimento:0,quote:'0 0,B,a;A,0 0,b,1.1',etichette:'-0.25,-0.24,O'};
 schema(diag);
 s(3,T`Un’asta omogenea di massa $m$ congiunge $A=(0,b)$ a $B=(a,0)$. Ricava il prodotto d’inerzia $I_{xy}$, definito con segno positivo nell’integrale.|A uniform rod of mass $m$ joins $A=(0,b)$ to $B=(a,0)$. Find the product of inertia $I_{xy}$ using the positive sign in its defining integral.|Una barra homogénea de masa $m$ une $A=(0,b)$ con $B=(a,0)$. Calcula el producto de inercia $I_{xy}$ con signo positivo en su integral de definición.`,
 [m,a,b],'2 4 3;3 2 4;5 3 1;6 4 2;8 3 2;4 5 3;3 4 2',D,(m,a,b)=>m*a*b/6,
 T`I_{xy}=\int_0^1 at\,b(1-t)\,m\,dt`,T`\dfrac{@1\cdot @2\cdot @3}{6}`,
 T`Il parametro $t$ misura la frazione di asta percorsa da $A$. Per uniformità $dm=m\,dt$. Il prodotto è positivo perché l’asta è nel primo quadrante. La corrispondente voce del tensore ha invece segno negativo.|The parameter $t$ gives the fraction of the rod traversed from $A$. Uniformity gives $dm=m\,dt$. The product is positive since the rod lies in the first quadrant. The associated tensor entry has the opposite sign.|El parámetro $t$ mide la fracción de barra recorrida desde $A$. Por uniformidad $dm=m\,dt$. El producto es positivo porque la barra está en el primer cuadrante. La entrada correspondiente del tensor lleva signo negativo.`);

 parte('tensore','Tensore e assi obliqui|Inertia tensor and oblique axes|Tensor de inercia y ejes oblicuos',['tensore-di-inerzia','momento-rispetto-a-un-asse','sistemi-piani']);
 const punto={punti:'3,2.4',tratteggi:'3,0 3,2.4 0,2.4',quote:'0 0,3 0,a;0 2.4,0 0,b',frecce:'0,0,4.2,0,x;0,0,0,4,y',etichette:'-0.3,-0.24,O;3.3,2.58,m',riferimento:0};
 schema(punto);
 s(1,T`Una massa puntiforme $m$ è in $(a,b,0)$. Trova l’elemento di riga $1$ e colonna $2$ della matrice d’inerzia in $O$.|A point mass $m$ is at $(a,b,0)$. Find the entry in row $1$, column $2$ of the inertia matrix at $O$.|Una masa puntual $m$ se sitúa en $(a,b,0)$. Halla el elemento de fila $1$ y columna $2$ de la matriz de inercia en $O$.`,
 [m,a,b],'1 3 2;2 2 1;4 3 2;3 4 1;6 2 1.5;2.5 4 3',T`(\mathbb I_O)_{12}`+J,(m,a,b)=>-m*a*b,null,T`-@1\cdot @2\cdot @3`);
 schema({...punto,frecce:punto.frecce+';0,0,3.8,3.8,u'});
 s(2,T`Per una massa $m$ in $(a,b,0)$ trova il momento d’inerzia rispetto alla retta $y=x$ del piano $Oxy$.|For a mass $m$ at $(a,b,0)$ find the moment of inertia about the line $y=x$ in $Oxy$.|Para una masa $m$ en $(a,b,0)$ halla el momento de inercia respecto a la recta $y=x$ del plano $Oxy$.`,
 [m,a,b],'2 3 1;4 2 3;5 2 2;1.5 1 3;3 1 4;2 4 1;4 3 1',U,(m,a,b)=>m*(a-b)**2/2,
 T`I_u=\dfrac{I_{xx}+I_{yy}-2I_{xy}}{2}`,T`\dfrac{@1(@2-@3)^2}{2}`,
 T`Il versore ha le prime due componenti uguali a $\dfrac{1}{\sqrt 2}$. Nella forma quadratica compare il doppio dell’elemento fuori diagonale. Per verifica, la distanza dalla bisettrice è $\sqrt 2\,\mathrm m$, da elevare al quadrato e moltiplicare per la massa.|The first two components of the unit vector equal $\dfrac{1}{\sqrt 2}$. The quadratic form includes twice the off-diagonal entry. As a check the distance to the bisector is $\sqrt 2\,\mathrm m$, to be squared and multiplied by the mass.|Las dos primeras componentes del vector unitario valen $\dfrac{1}{\sqrt 2}$. La forma cuadrática incluye el doble de la entrada fuera de la diagonal. Como comprobación, la distancia a la bisectriz es $\sqrt 2\,\mathrm m$, que se eleva al cuadrado y se multiplica por la masa.`);
 s(2,T`Un sistema piano in $Oxy$ ha $I_{xx}=A$ e $I_{yy}=B$. Trova il momento rispetto alla retta per $O$ orientata come $(3,0,4)$.|A planar system in $Oxy$ has $I_{xx}=A$ and $I_{yy}=B$. Find the moment of inertia about the line through $O$ directed along $(3,0,4)$.|Un sistema plano en $Oxy$ tiene $I_{xx}=A$ e $I_{yy}=B$. Halla el momento de inercia respecto a la recta por $O$ orientada según $(3,0,4)$.`,
 ['A'+J,'B'+J],'4 5;6 9;3 7;2 8;5 10;7 4',U,(A,B)=>A+16*B/25,null,T`@1+\dfrac{16\cdot @2}{25}`);
 schema({...punto,punti:'',tratteggi:'',poligoni:'0,0 3,0 3,2.4 0,2.4',frecce:punto.frecce+';0,0,3.9,3.9,u',etichette:'-0.3,-0.24,O;2.3,1.2,m'});
 s(3,T`Una lamina rettangolare omogenea di massa $m$ occupa $[0,a]\times[0,b]$. Trova il momento rispetto alla bisettrice $y=x$ nel piano della lamina.|A uniform rectangular plate of mass $m$ occupies $[0,a]\times[0,b]$. Find its moment of inertia about the bisector $y=x$ in its plane.|Una lámina rectangular homogénea de masa $m$ ocupa $[0,a]\times[0,b]$. Halla el momento de inercia respecto a la bisectriz $y=x$ en su plano.`,
 [m,a,b],'2 5 4;3 3 3;4 2 1;5 3 2;6 3 4;1 2 3;6 4 3',U,(m,a,b)=>m*(2*a*a+2*b*b-3*a*b)/12,
 T`I_u=\dfrac{m}{2ab}\int_0^a\!\int_0^b(x-y)^2\,dy\,dx`,T`\dfrac{@1(2\cdot @2^2+2\cdot @3^2-3\cdot @2\cdot @3)}{12}`,
 T`La distanza al quadrato è $\dfrac{(x-y)^2}{2}$. Il termine misto integra il prodotto d’inerzia con segno negativo. Se $a=b$ la bisettrice passa per il centro e si ritrova il momento baricentrico $\dfrac{ma^2}{12}$.|The squared distance is $\dfrac{(x-y)^2}{2}$. The mixed term contributes the negative product of inertia. If $a=b$ the bisector passes through the center, recovering the centroidal moment $\dfrac{ma^2}{12}$.|La distancia al cuadrado es $\dfrac{(x-y)^2}{2}$. El término mixto aporta el producto de inercia con signo negativo. Si $a=b$ la bisectriz pasa por el centro y se recupera el momento central $\dfrac{ma^2}{12}$.`);


 parte('steiner','Assi paralleli e corpi forati|Parallel axes and bodies with holes|Ejes paralelos y cuerpos perforados',['huygens-steiner','steiner-prodotti','momenti-notevoli','corpi-con-fori']);
 const base={cerchi:'0,0,2',punti:'0,0,G,baricentro',quote:'0 0,2 0,R,0.65',tratteggi:'-3,2 3,2',etichette:'3.3,2,u'};
 schema(base);
 s(1,T`Un disco sottile omogeneo di massa $m$ e raggio $R$ giace in $Oxy$. Calcola il momento d’inerzia rispetto a una tangente nel piano.|A thin uniform disk of mass $m$ and radius $R$ lies in $Oxy$. Find the moment of inertia about a tangent in its plane.|Un disco delgado homogéneo de masa $m$ y radio $R$ se sitúa en $Oxy$. Halla el momento de inercia respecto a una tangente en su plano.`,
 [m,R],'4 1;2 0.75;5 1;2 1.5;3 2;1 1.5;4 0.5',U,(m,r)=>5*m*r*r/4,
 T`I_u=I_{\mathrm{diam}}+mR^2,\qquad I_{\mathrm{diam}}=\dfrac{mR^2}{4}`,T`\dfrac{5\cdot @1\cdot @2^2}{4}`,
 T`Per simmetria ogni diametro ha metà del momento polare del disco. La tangente dista $R$ dal diametro parallelo. Il trasporto aggiunge $1\,\mathrm{kg\,m^2}$, quindi il momento aumenta come previsto.|By symmetry each diameter has half the polar moment of the disk. The tangent lies at distance $R$ from the parallel diameter. The shift adds $1\,\mathrm{kg\,m^2}$, so the moment increases as expected.|Por simetría cada diámetro tiene la mitad del momento polar del disco. La tangente dista $R$ del diámetro paralelo. El traslado añade $1\,\mathrm{kg\,m^2}$ y el momento aumenta como se esperaba.`);
 s(2,T`Una sfera piena omogenea di massa $m$ e raggio $R$ è attraversata da una retta a distanza $d$ dal centro. Trova il momento d’inerzia rispetto alla retta.|A line cuts a uniform solid sphere of mass $m$ and radius $R$ at distance $d$ from the center. Find the moment of inertia about the line.|Una esfera maciza homogénea de masa $m$ y radio $R$ está atravesada por una recta a distancia $d$ del centro. Halla el momento de inercia respecto a la recta.`,
 [m,R,d],'5 2 1;3 1 0.4;2 1.5 0.5;4 2 1.5;6 3 2;5 1.2 0.6',U,(m,R,d)=>m*(2*R*R/5+d*d),null,T`@1\left(\dfrac{2\cdot @2^2}{5}+@3^2\right)`);
 s(2,T`Una lamina di massa $m$ ha $G=(a,-b)$ e prodotto d’inerzia baricentrico $I_{xy}^{G}=D$ su assi paralleli a quelli dati. Ricava $I_{xy}$ in $O$.|A plate of mass $m$ has $G=(a,-b)$ and centroidal product of inertia $I_{xy}^{G}=D$ on parallel axes. Find $I_{xy}$ at $O$.|Una lámina de masa $m$ tiene $G=(a,-b)$ y producto de inercia central $I_{xy}^{G}=D$ sobre ejes paralelos. Halla $I_{xy}$ en $O$.`,
 [m,a,b,'D'+J],'4 2 1 2;3 1 2 -3;2 2 2 8;5 1.5 1 6;2 1 2 7;6 2 3 4',D,(m,a,b,d)=>d-m*a*b,null,T`@4-@1\cdot @2\cdot @3`);
 schema(disco);
 s(3,T`Da un disco omogeneo di massa iniziale $M$, raggio $R$ e centro $O$ si asporta un disco di raggio $r$ e centro $C=(d,0)$ interno. Trova $I_{zz}$ residuo per l’asse normale in $O$.|From a uniform disk of initial mass $M$, radius $R$ and center $O$, remove an interior disk of radius $r$ centered at $C=(d,0)$. Find the remaining $I_{zz}$ about the normal through $O$.|De un disco homogéneo de masa inicial $M$, radio $R$ y centro $O$ se retira un disco interior de radio $r$ y centro $C=(d,0)$. Halla el $I_{zz}$ restante para el eje normal por $O$.`,
 [M,R,r,d],'8 2 0.5 1;9 3 1 1.5;16 4 1 2;12 3 1 1;20 5 2 2;18 3 0.5 2;16 2 0.5 1',Z,(m,R,r,d)=>m*(R**2-r**2*(r**2+2*d*d)/R**2)/2,
 T`I_{zz}=\dfrac{MR^2}{2}-m_f\left(\dfrac{r^2}{2}+d^2\right),\quad m_f=M\dfrac{r^2}{R^2}`,T`\dfrac{@1}{2}\left(@2^2-\dfrac{@3^2(@3^2+2\cdot @4^2)}{@2^2}\right)`,
 T`La massa rimossa è proporzionale all’area del foro e vale $1\,\mathrm{kg}$. Trasportiamo il suo momento dal centro del foro all’asse in $O$ prima di sottrarlo. Al limite $r=0$ resta il momento del disco intero.|The removed mass is proportional to the hole area and equals $1\,\mathrm{kg}$. Shift its moment from the hole center to the axis at $O$ before subtracting. With $r=0$ the full disk moment remains.|La masa retirada es proporcional al área del orificio y vale $1\,\mathrm{kg}$. Trasladamos su momento del centro del orificio al eje por $O$ antes de restarlo. En el límite $r=0$ queda el momento del disco entero.`);

 parte('principali','Assi principali e autovalori|Principal axes and eigenvalues|Ejes principales y valores propios',['assi-principali','esistenza-terna-principale','assi-principali-per-simmetria','momenti-notevoli']);
 const cilindro={poligoni:'0,0 4,0 4,3 0,3',tratteggi:'2,-0.5 2,3.8;-1,1.5 4.55,1.5',punti:'2,1.5,G,baricentro',quote:'2 0,4 0,R,1;4 0,4 3,h,1.35',riferimento:0,etichette:'2.25,3.65,z;4.58,1.84,x'};
 schema(cilindro);
 s(1,T`Un cilindro pieno omogeneo di massa $m$, raggio $R$ e altezza $h$ ha asse $z$. Trova il momento principale trasversale in $G$.|A uniform solid cylinder of mass $m$, radius $R$ and height $h$ has axis $z$. Find the transverse principal moment at $G$.|Un cilindro macizo homogéneo de masa $m$, radio $R$ y altura $h$ tiene eje $z$. Halla el momento principal transversal en $G$.`,
 [m,R,h],'3 1 2;6 1 4;4 2 3;5 1 1;2 1 3;4 0.5 2;6 2 4',X,(m,r,h)=>m*(3*r*r+h*h)/12,
 T`I_{xx}=\int_{-\dfrac{h}{2}}^{\dfrac{h}{2}}\left(\dfrac{R^2}{4}+z^2\right)\dfrac{m}{h}\,dz`,T`\dfrac{@1(3\cdot @2^2+@3^2)}{12}`,
 T`La figura mostra la sezione meridiana. Scomponiamo il cilindro in dischi e trasportiamo il momento diametrale di ogni fetta fino a $G$. Quando l’altezza tende a zero a massa costante si ritrova il disco sottile.|The diagram shows a meridian section. Split the cylinder into disks and shift the diametral moment of each slice to the parallel axis through $G$. As the height tends to zero at fixed mass we recover a thin disk.|La figura muestra la sección meridiana. Dividimos el cilindro en discos y trasladamos el momento diametral de cada sección al eje paralelo por $G$. Al tender la altura a cero con masa constante se recupera el disco delgado.`);
 schema(cilindro);
 s(2,T`Per un cilindro pieno omogeneo di raggio $R$ e massa $m$, quale altezza $h$ rende uguali i tre momenti principali in $G$?|For a uniform solid cylinder of radius $R$ and mass $m$, which height $h$ makes all three principal moments at $G$ equal?|Para un cilindro macizo homogéneo de radio $R$ y masa $m$, ¿qué altura $h$ iguala los tres momentos principales en $G$?`,
 [R,m],'1 4;1.5 3;2 3;2.5 7;0.8 2;3 6',h,(r,m)=>r*Math.sqrt(3),null,T`@1\sqrt{3}`);
 s(2,T`Un corpo piano ha $I_{xx}=I_{yy}=J$ e $I_{xy}=D$ in $O$. Trova il minore dei due momenti principali nel piano.|A planar body has $I_{xx}=I_{yy}=J$ and $I_{xy}=D$ at $O$. Find the smaller in-plane principal moment.|Un cuerpo plano tiene $I_{xx}=I_{yy}=J$ e $I_{xy}=D$ en $O$. Halla el menor momento principal en el plano.`,
 ['J'+J,'D'+J],'5 3;7 -4;12 1;4 -1;9 -3;15 6','I_1'+J,(j,d)=>j-Math.abs(d),null,T`@1-\lvert @2\rvert`);
 schema({...punto,punti:'3,2.4;0,2.4;3,0',etichette:'-0.3,-0.24,O;3.3,2.58,m;0.3,2.7,m;3.25,0.35,m'});
 s(3,T`Tre punti di uguale massa $m$ sono in $(a,0)$, $(0,b)$ e $(a,b)$. Determina il minore momento principale d’inerzia in $O$.|Three particles of equal mass $m$ are at $(a,0)$, $(0,b)$ and $(a,b)$. Find the smallest principal moment of inertia at $O$.|Tres puntos de igual masa $m$ están en $(a,0)$, $(0,b)$ y $(a,b)$. Halla el menor momento principal de inercia en $O$.`,
 [m,a,b],'2 1 3;4 3 1;3 2 1;2 1.5 2;5 2 3;1 3 4;3 2 2','I_1'+J,(m,a,b)=>m*(a*a+b*b-Math.sqrt((a*a-b*b)**2+(a*b)**2)),
 T`(2mb^2-I)(2ma^2-I)-m^2a^2b^2=0`,T`@1\left(@2^2+@3^2-\sqrt{(@2^2-@3^2)^2+@2^2\cdot @3^2}\right)`,
 T`Il prodotto d’inerzia viene solo dal terzo punto. Il determinante del blocco piano fornisce i due autovalori. Il momento normale è la loro somma. Qui $a=b$, quindi la bisettrice è principale e il punto sulla bisettrice dà contributo nullo. Gli altri due danno insieme $ma^2$.|Only the third particle contributes to the product of inertia. The in-plane determinant gives two eigenvalues. The normal moment is their sum. Here $a=b$, so the bisector is principal and the particle on it contributes zero. The other two give $ma^2$ together.|Solo el tercer punto aporta al producto de inercia. El determinante del bloque plano da dos valores propios. El momento normal es su suma. Aquí $a=b$, así que la bisectriz es principal y el punto sobre ella no contribuye. Los otros dos suman $ma^2$.`);
}
