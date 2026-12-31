import {problemiStrutture as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]).join('|');
 const d=(n,v)=>[n,col(v)],sin=t=>Math.sin(t*Math.PI/180),cos=t=>Math.cos(t*Math.PI/180);
 const fig=f=>schema({riferimento:0,...f});
 const X=d(T`\sigma_x:MPa`,'40 65 80 36 42 100 60'),Y=d(T`\sigma_y:MPa`,'10 -5 20 -24 12 30 20'),L=d(T`\tau_{xy}:MPa`,'20 -15 12 18 -25 24 15');
 const E=d('E:GPa','210 70 200 120 150 180 100'),v=d(T`\nu`,'0.3 0.32 0.28 0.25 0.2 0.24 0.3');
 const th=d(T`\theta:°`,'30 60 15 75 20 40 45');
 const x=d('x:m','0.6 0.4 0.5 0.8 1.2 0.3 1'),y=d('y:m','1 0.5 0.6 0.25 0.4 0.8 0.5');
 const a=d('a:m^{-1}','0.0002 0.001 0.0003 0.0005 0.0006 0.0004 0.0008'),b=d('b:m^{-1}','0.0005 0.0002 0.0004 0.0006 0.0002 0.0008 0.0003');
 const sx=T`\sigma_x:MPa`,sy=T`\sigma_y:MPa`,sn=T`\sigma_n:MPa`,ex=T`\varepsilon_x`,gamma=T`\gamma_{xy}`;
 const state=t=>abbina(T`In tensione piana assumi trazione positiva e $\tau_{xy}$ positivo verso $+y$ sulla faccia $+x$.|In plane stress take tension as positive and positive $\tau_{xy}$ towards $+y$ on the $+x$ face.|En tensión plana adopta tracción positiva y $\tau_{xy}$ positivo hacia $+y$ en la cara $+x$.`,t);
 const point={frecce:'-0.4,0,4.4,0,x;0,-0.4,0,3.8,y',punti:'2.8,1.8,P',tratteggi:'0,1.8 2.8,1.8 2.8,0',etichette:'-0.3,1.8,y;2.8,-0.3,x'};
 const box={poligoni:'0,0 3,0 3,3 0,3',frecce:'-0.6,-0.6,1,-0.6,x;-0.6,-0.6,-0.6,1,y;3,1.5,4.6,1.5,σ_x;1.5,3,1.5,4.6,σ_y;3.3,1.85,3.3,3.1,τ_{xy};1.8,3.3,3.05,3.3,'};
 const cut={linee:'-1.6,2.4 1.6,-2.4',frecce:'-2.5,0,3.3,0,x;0,-2.5,0,3,y;0,0,2.4,1.6,n;0,0,-1.2,1.8,t',etichette:'1.4,0.42,θ'};
 const orient=t=>state(abbina(T`La normale $n$ forma $\theta$ in senso antiorario da $x$ e $t$ è ruotato di altri $90^\circ$ nello stesso verso.|Normal $n$ is at $\theta$ counterclockwise from $x$ and $t$ is a further $90^\circ$ in the same sense.|La normal $n$ forma $\theta$ en sentido antihorario desde $x$ y $t$ gira otros $90^\circ$ en el mismo sentido.`,t));
 parte('cauchy','Trazione ed equilibrio locale|Traction and local equilibrium|Tracción y equilibrio local',['vettore-tensione','relazione-cauchy','tensione-piana','equilibrio-locale']);
 fig(box);
 s(1,state(T`Trova il modulo del vettore tensione sulla faccia $+x$.|Find the traction magnitude on the $+x$ face.|Halla el módulo del vector tracción en la cara $+x$.`),
 [X,L],T`\lVert\mathbf t_x\rVert:MPa`,(x,t)=>Math.hypot(x,t),null,T`\sqrt{@1^2+@2^2}`);
 fig(cut);
 s(2,orient('Trova la componente orizzontale del vettore tensione.|Find the horizontal component of the traction vector.|Halla la componente horizontal del vector tracción.'),
 [X,th,L],'t_x:MPa',(x,t,l)=>x*cos(t)+l*sin(t),
 T`\mathbf t=\boldsymbol\sigma\mathbf n,\qquad \mathbf n=(\cos\theta,\sin\theta)`,T`@1\cos @2+@3\sin @2`,
 T`Il prodotto della prima riga del tensore per la normale dà la componente richiesta. Non serve la tensione verticale. Ruotando la normale di mezzo giro si invertono entrambe le componenti del vettore tensione.|Dot the first row of the tensor with the normal to obtain the component. The vertical normal stress drops out. Reversing the normal reverses both components of the traction vector.|El producto de la primera fila del tensor por la normal da la componente pedida. No interviene la tensión normal vertical. Al invertir la normal se invierten ambas componentes del vector tracción.`);
 const u=d('a:MPa/m','4 -6 8 12 -5 7 9'),w=d('b:MPa/m','-3 5 4 -8 12 -2 6');
 fig(box);
 s(2,state(T`Il campo statico è $\sigma_x=ax,\ \tau_{xy}=by,\ \sigma_y=0$. Trova la forza orizzontale per unità di volume in $\mathrm{MN/m^3}$.|The static field is $\sigma_x=ax,\ \tau_{xy}=by,\ \sigma_y=0$. Find the horizontal body force per unit volume in $\mathrm{MN/m^3}$.|El campo estático es $\sigma_x=ax,\ \tau_{xy}=by,\ \sigma_y=0$. Halla la fuerza horizontal por unidad de volumen en $\mathrm{MN/m^3}$.`),
 [u,w],'b_x:MN/m^3',(a,b)=>-a-b,null,T`-(@1+@2)`);
 fig(point);
 s(3,state(T`Nel campo statico $\tau_{xy}=axy,\ \sigma_y=by^2,\ \sigma_x=0$ ricava la forza verticale di volume in $P$ alla quota data.|For the static field $\tau_{xy}=axy,\ \sigma_y=by^2,\ \sigma_x=0$ find the vertical body force density at $P$ at the given height.|En el campo estático $\tau_{xy}=axy,\ \sigma_y=by^2,\ \sigma_x=0$ halla la fuerza vertical por unidad de volumen en $P$ a la cota dada.`),
 [d('a:MPa/m^2','3 -4 5 8 -6 7 10'),d('b:MPa/m^2','2 7 -3 5 4 -6 -2'),y],'b_y:MN/m^3',(a,b,y)=>-y*(a+2*b),
 T`b_y=-\partial_x\tau_{xy}-\partial_y\sigma_y=-ay-2by`,T`-@3(@1+2\cdot @2)`,
 T`L’equilibrio verticale coinvolge la variazione del taglio fra le facce verticali e della tensione normale fra quelle orizzontali. L’ascissa scompare derivando. Controlliamo le unità con $1\,\mathrm{MPa/m}=1\,\mathrm{MN/m^3}$.|Vertical equilibrium uses the shear variation across vertical faces and the normal stress variation across horizontal ones. Differentiation removes the horizontal coordinate. Check units with $1\,\mathrm{MPa/m}=1\,\mathrm{MN/m^3}$.|El equilibrio vertical incluye la variación del cortante entre caras verticales y de la tensión normal entre caras horizontales. La abscisa desaparece al derivar. Comprobamos las unidades con $1\,\mathrm{MPa/m}=1\,\mathrm{MN/m^3}$.`);

 parte('cinematica','Piccole deformazioni e congruenza|Small strains and compatibility|Pequeñas deformaciones y compatibilidad',['deformazioni','compatibilita-piana']);
 const small=t=>abbina(T`Considera piccoli spostamenti piani $(u_x,u_y)$ e deformazioni infinitesime.|Consider small planar displacements $(u_x,u_y)$ and infinitesimal strains.|Considera pequeños desplazamientos planos $(u_x,u_y)$ y deformaciones infinitesimales.`,t);
 const cell={linee:'0,0 3,0 3,3 0,3 0,0',tratteggi:'0,0 3,0 3.04,0.84 3.15,1.7 3.34,2.55 3.6,3.4 0.6,3 0.34,2.25 0.15,1.5 0.04,0.75 0,0',frecce:'-0.3,-0.6,2,-0.6,x;-0.5,-0.3,-0.5,2,y;3,3,3.6,3.4,u'};
 fig(point);
 s(1,small(T`Per $u_x=ax^2,\ u_y=0$ trova la deformazione normale lungo $x$ all’ascissa assegnata.|For $u_x=ax^2,\ u_y=0$ find the normal strain along $x$ at the given abscissa.|Para $u_x=ax^2,\ u_y=0$ halla la deformación normal según $x$ en la abscisa dada.`),
 [a,x],ex,(a,x)=>2*a*x,null,T`2\cdot @1\cdot @2`);
 fig(point);
 s(2,small(T`Per $u_x=axy,\ u_y=bx^2$ trova lo scorrimento angolare ingegneristico nel punto assegnato.|For $u_x=axy,\ u_y=bx^2$ find the engineering shear strain at the given point.|Para $u_x=axy,\ u_y=bx^2$ halla la distorsión angular ingenieril en el punto dado.`),
 [x,y,a,b],gamma,(x,y,a,b)=>(a+2*b)*x,
 T`\gamma_{xy}=\partial_yu_x+\partial_xu_y=ax+2bx`,T`@1(@3+2\cdot @4)`,
 T`Sommiamo i due contributi alla riduzione dell’angolo retto. La quota non compare dopo la derivazione. La componente tensoriale è la metà del risultato e lo scorrimento si annullerebbe per $a=-2b$.|Add both contributions to the decrease in the right angle. Height drops out after differentiation. The tensor component is half the result and the shear strain would vanish for $a=-2b$.|Sumamos las dos contribuciones a la disminución del ángulo recto. La cota desaparece al derivar. La componente tensorial es la mitad del resultado y la distorsión se anularía para $a=-2b$.`);
 fig(cell);
 s(2,small(T`Per $u_x=ay^2,\ u_y=bxy$ trova la componente tensoriale $\varepsilon_{xy}$ alla quota assegnata.|For $u_x=ay^2,\ u_y=bxy$ find tensor component $\varepsilon_{xy}$ at the given height.|Para $u_x=ay^2,\ u_y=bxy$ halla la componente tensorial $\varepsilon_{xy}$ a la cota dada.`),
 [a,b,y],T`\varepsilon_{xy}`,(a,b,y)=>y*(a+b/2),null,T`\dfrac{@3(2\cdot @1+@2)}2`);
 fig({poligoni:'0,0 4,0 4,3 0,3',frecce:'0,0,5,0,x;0,0,0,4,y',etichette:'2,1.5,Ω',punti:'1,1,P'});
 s(3,small(T`Sul rettangolo $\Omega$ sono dati $\varepsilon_x=ay^2,\ \varepsilon_y=bx^2,\ \gamma_{xy}=cxy$. Trova il coefficiente che rende compatibile il campo.|On the rectangle $\Omega$ the strains are $\varepsilon_x=ay^2,\ \varepsilon_y=bx^2,\ \gamma_{xy}=cxy$. Find the coefficient making this field compatible.|En el rectángulo $\Omega$ se dan $\varepsilon_x=ay^2,\ \varepsilon_y=bx^2,\ \gamma_{xy}=cxy$. Halla el coeficiente que hace compatible el campo.`),
 [d('a:m^{-2}','0.0004 -0.00025 0.0002 0.0001 0.00055 0.00035 0.0003'),d('b:m^{-2}','0.0002 0.00012 0.0004 -0.00025 0.0002 -0.00015 0.0001')],'c:m^{-2}',(a,b)=>2*(a+b),
 T`\partial_{yy}\varepsilon_x+\partial_{xx}\varepsilon_y=\partial_{xy}\gamma_{xy}`,T`2(@1+@2)`,
 T`Le due derivate seconde pure valgono il doppio dei rispettivi coefficienti e la mista isola $c$. Il rettangolo è semplicemente connesso. A conferma, il campo $(axy^2,bx^2y)$ restituisce proprio le tre deformazioni.|The pure second derivatives double each coefficient and the mixed one isolates $c$. The rectangle is simply connected. As a check the displacement field $(axy^2,bx^2y)$ reproduces all three strains.|Las derivadas segundas puras duplican cada coeficiente y la mixta aísla $c$. El rectángulo es simplemente conexo. Como comprobación, el campo $(axy^2,bx^2y)$ reproduce las tres deformaciones.`);


 parte('rotazione','Tensioni su giaciture inclinate|Stresses on inclined planes|Tensiones sobre planos inclinados',['trasformazione','relazione-cauchy']);
 fig(cut);
 s(1,orient(T`In trazione monoassiale lungo $x$ trova la tensione normale sulla faccia inclinata.|For uniaxial tension along $x$ find the normal stress on the inclined face.|En tracción uniaxial según $x$ halla la tensión normal sobre la cara inclinada.`),
 [th,X],sn,(t,x)=>x*cos(t)**2,null,T`@2\cos^2 @1`);
 fig(cut);
 s(2,orient('Nel taglio puro trova la tensione normale con segno.|Under pure shear find the signed normal stress.|En cortante puro halla la tensión normal con signo.'),
 [L,th],sn,(l,t)=>l*sin(2*t),
 T`\sigma_n=\mathbf n^\mathsf T\boldsymbol\sigma\mathbf n=2\tau_{xy}\sin\theta\cos\theta`,T`@1\sin(2\cdot @2)`,
 T`I termini diagonali sono nulli. I due termini misti coincidono e si combinano nel seno del doppio angolo. Per $45^\circ$ si ottiene proprio il taglio iniziale e sulla faccia ortogonale il valore opposto.|Both diagonal entries vanish. The equal cross terms combine into the sine of twice the angle. At $45^\circ$ the result equals the initial shear stress and takes the opposite value on the perpendicular face.|Los términos diagonales son nulos. Los términos cruzados coinciden y se combinan en el seno del ángulo doble. A $45^\circ$ resulta el cortante inicial y en la cara perpendicular el valor opuesto.`);
 fig(cut);
 s(2,orient(T`Sulle facce coordinate il taglio è nullo. Trova la tensione tangenziale secondo $t$.|Shear vanishes on the coordinate faces. Find the shear stress along $t$.|El cortante es nulo en las caras coordenadas. Halla la tensión tangencial según $t$.`),
 [Y,th,X],T`\tau_{nt}:MPa`,(y,t,x)=>(y-x)*sin(2*t)/2,null,T`\dfrac{@1-@3}{2}\sin(2\cdot @2)`);
 fig(cut);
 s(3,orient('Con i dati assegnati calcola la tensione normale sulla faccia inclinata.|Use the given data to find the normal stress on the inclined face.|Con los datos dados calcula la tensión normal en la cara inclinada.'),
 [X,Y,L,th],sn,(x,y,l,t)=>x*cos(t)**2+y*sin(t)**2+l*sin(2*t),
 T`\sigma_n=\cos\theta\,t_x+\sin\theta\,t_y,\quad\mathbf t=\boldsymbol\sigma\mathbf n`,T`(@1\cos^2 @4+@2\sin^2 @4+@3\sin(2\cdot @4))`,
 T`Proiettiamo la trazione sulla normale. Per l’angolo della guida, sulla faccia ortogonale risulta $25\,\mathrm{MPa}$. La somma delle due tensioni normali deve uguagliare la traccia del tensore, qui $80\,\mathrm{MPa}$.|Project the traction onto the normal. For the given angle the perpendicular face carries $25\,\mathrm{MPa}$. Both normal stresses must add up to the trace of the tensor, here $80\,\mathrm{MPa}$.|Proyectamos el vector tracción en la normal. Para el ángulo dado la cara perpendicular soporta $25\,\mathrm{MPa}$. Las dos tensiones normales deben sumar la traza del tensor, aquí $80\,\mathrm{MPa}$.`);

 parte('mohr','Cerchio di Mohr e problemi inversi|Mohr’s circle and inverse problems|Círculo de Mohr y problemas inversos',['mohr','trasformazione']);
 const mohr={cerchi:'3,0,2',frecce:'-0.8,0,6.4,0,σ;0,-2.3,0,2.7,τ',punti:'3,0,C;1,0,σ₂;5,0,σ₁',linee:'1.4,-1.2 4.6,1.2',etichette:'3.8,0.93,R'};
 const cir=t=>state(abbina(T`Considera il cerchio di Mohr delle sole direzioni nel piano.|Consider Mohr’s circle for in-plane directions only.|Considera el círculo de Mohr de las direcciones del plano únicamente.`,t));
 const l1=d(T`\sigma_1:MPa`,'80 100 48 90 75 110 64'),l2=d(T`\sigma_2:MPa`,'20 -10 -12 30 25 -15 16');
 fig(mohr);
 s(1,cir('Dalle tensioni principali ricava il massimo modulo della tensione tangenziale nel piano.|Use principal stresses to find the maximum in-plane shear stress magnitude.|Con las tensiones principales halla el máximo módulo del cortante en el plano.'),
 [l1,l2],T`\tau_{\max}:MPa`,(p,q)=>(p-q)/2,null,T`\dfrac{@1-@2}{2}`);
 fig(mohr);
 s(2,cir('Dai dati sulle facce coordinate trova la minore tensione principale nel piano.|From the coordinate face stresses find the smaller in-plane principal stress.|Con las tensiones de las caras coordenadas halla la tensión principal menor del plano.'),
 [L,Y,X],T`\sigma_2:MPa`,(l,y,x)=>(x+y)/2-Math.hypot((x-y)/2,l),
 T`p=\dfrac{\sigma_x+\sigma_y}{2},\quad R=\sqrt{\left(\dfrac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}`,T`\dfrac{@3+@2-\sqrt{(@3-@2)^2+4\cdot @1^2}}2`,
 T`L’intersezione sinistra si ottiene sottraendo il raggio al centro. Quella destra vale $65\,\mathrm{MPa}$. Il prodotto fra gli estremi deve coincidere con il determinante del tensore piano.|The left intercept is the centre minus the radius. The right one is $65\,\mathrm{MPa}$. Their product must equal the determinant of the in-plane stress tensor.|La intersección izquierda es el centro menos el radio. La derecha vale $65\,\mathrm{MPa}$. El producto entre los extremos debe coincidir con el determinante del tensor plano.`);
 fig(mohr);
 s(2,cir(T`Date le tensioni principali e la tensione normale sulla faccia $+x$ ricava quella sulla faccia $+y$.|Given principal stresses and the normal stress on the $+x$ face find that on the $+y$ face.|Dadas las tensiones principales y la normal sobre la cara $+x$ halla la de la cara $+y$.`),
 [l1,l2,d(sx,'40 65 30 50 42 100 56')],sy,(p,q,x)=>p+q-x,null,T`(@1+@2-@3)`);
 fig(mohr);
 s(3,cir(T`Note le tensioni principali e la normale sulla faccia $+x$ determina il modulo del taglio su tale faccia.|Given principal stresses and the normal stress on the $+x$ face determine the shear magnitude on that face.|Con las tensiones principales y la normal sobre la cara $+x$ determina el módulo del cortante en dicha cara.`),
 [d(sx,'35 40 12 60 50 75 40'),l2,l1],T`\lvert\tau_{xy}\rvert:MPa`,(x,q,p)=>Math.sqrt((p-x)*(x-q)),
 T`(\sigma_x-p)^2+\tau_{xy}^2=R^2,\quad p\pm R=\sigma_{1,2}`,T`\sqrt{(@3-@1)(@1-@2)}`,
 T`Scomponiamo la differenza di quadrati usando gli estremi del diametro. Entrambi i fattori sono positivi. Il segno del taglio resta indeterminato perché la stessa ascissa individua due punti simmetrici.|Factor the difference of squares using the diameter endpoints. Both factors are positive. The shear sign remains unknown because the same abscissa gives two symmetric points.|Factorizamos la diferencia de cuadrados con los extremos del diámetro. Ambos factores son positivos. El signo del cortante queda indeterminado porque una misma abscisa da dos puntos simétricos.`);

 parte('hooke','Legame elastico e vincolo trasversale|Elastic law and transverse restraint|Ley elástica y restricción transversal',['hooke-tridimensionale','hooke-tensione-piana','hooke-deformazione-piana']);
 const elastic=t=>abbina(T`Materiale elastico lineare isotropo a piccole deformazioni, temperatura costante e trazione positiva.|Use small strains in a linear isotropic elastic solid at constant temperature with tension positive.|Material elástico lineal isótropo con pequeñas deformaciones, temperatura constante y tracción positiva.`,t);
 const side={poligoni:'0,0 4,0 4,1.8 0,1.8',frecce:'0,0.9,-1.5,0.9,σ_x;4,0.9,5.5,0.9,σ_x;-0.4,-0.5,1.2,-0.5,x;-0.4,-0.5,-0.4,1.4,z'};
 fig(side);
 s(1,elastic(T`In trazione monoassiale lungo $x$ calcola la deformazione longitudinale adimensionale.|For uniaxial tension along $x$ find the dimensionless longitudinal strain.|En tracción uniaxial según $x$ calcula la deformación longitudinal adimensional.`),
 [X,E],ex,(x,E)=>x/(1000*E),null,T`\dfrac{@1}{10^3\cdot @2}`);
 fig(box);
 s(2,elastic(T`In tensione piana nel piano $xy$ trova la deformazione adimensionale di spessore.|Under plane stress in the $xy$ plane find the dimensionless thickness strain.|En tensión plana en el plano $xy$ halla la deformación adimensional del espesor.`),
 [E,v,X,Y],T`\varepsilon_z`,(E,v,x,y)=>-v*(x+y)/(1000*E),
 T`E\varepsilon_z=\sigma_z-\nu(\sigma_x+\sigma_y),\quad\sigma_z=0`,T`-\dfrac{@2(@3+@4)}{10^3\cdot @1}`,
 T`Le superfici sono libere in direzione trasversale. Convertiamo il modulo in megapascal e sommiamo le due contrazioni di Poisson. La somma delle tensioni nel piano è positiva e lo spessore diminuisce.|The transverse surfaces are free. Convert the modulus to megapascals and add the two Poisson contractions. The in-plane stress sum is positive and the thickness decreases.|Las superficies transversales están libres. Convertimos el módulo a megapascales y sumamos las dos contracciones de Poisson. La suma de las tensiones del plano es positiva y disminuye el espesor.`);
 const fixed={...side,linee:'-0.2,0 4.2,0;-0.2,1.8 4.2,1.8',tratteggi:'0,-0.17 4,-0.17;0,1.97 4,1.97',etichette:'2,0.9,ε_z = 0'};
 fig(fixed);
 s(2,elastic(T`In deformazione piana nel piano $xy$ trova la tensione normale trasversale necessaria a impedire la variazione di spessore.|For plane strain in the $xy$ plane find the transverse normal stress required to prevent a thickness change.|En deformación plana en el plano $xy$ halla la tensión normal transversal necesaria para impedir el cambio de espesor.`),
 [X,Y,v],T`\sigma_z:MPa`,(x,y,n)=>n*(x+y),null,T`@3(@1+@2)`);
 fig(fixed);
 s(3,elastic(T`In deformazione piana nel piano $xy$ ricava la deformazione adimensionale lungo $x$.|Under plane strain in the $xy$ plane find dimensionless strain along $x$.|En deformación plana en el plano $xy$ calcula la deformación adimensional según $x$.`),
 [v,E,Y,X],ex,(v,E,y,x)=>(1+v)*((1-v)*x-v*y)/(1000*E),
 T`\sigma_z=\nu(\sigma_x+\sigma_y),\quad E\varepsilon_x=\sigma_x-\nu(\sigma_y+\sigma_z)`,T`\dfrac{(1+@1)[(1-@1)\cdot @4-@1\cdot @3]}{10^3\cdot @2}`,
 T`Imponiamo deformazione trasversale nulla e sostituiamo la tensione così ottenuta nella legge tridimensionale. Il modulo va espresso in megapascal. Il vincolo produce $24\,\mathrm{MPa}$ di trazione trasversale, riducendo l’allungamento assiale.|Set transverse strain to zero and insert the resulting stress into the three-dimensional law. Convert the modulus to megapascals. The restraint produces $24\,\mathrm{MPa}$ of transverse tension, reducing axial extension.|Imponemos deformación transversal nula y sustituimos la tensión obtenida en la ley tridimensional. Expresamos el módulo en megapascales. La restricción produce $24\,\mathrm{MPa}$ de tracción transversal y reduce el alargamiento axial.`);


 parte('rosetta','Misure estensimetriche e direzioni principali|Strain gauges and principal directions|Medidas extensométricas y direcciones principales',['deformazioni-principali','rosetta','deformazioni']);
 const grid={frecce:'0,0,4,0,x;0,0,0,4,y;0,0,2.7,2.7,45°',poligoni:'0.7,-0.2 2.8,-0.2 2.8,0.2 0.7,0.2;-0.2,0.7 0.2,0.7 0.2,2.8 -0.2,2.8;0.4,0.7 0.7,0.4 2.2,1.9 1.9,2.2',etichette:'1.8,-0.6,ε₀;-0.65,1.8,ε₉₀;2.15,1.3,ε₄₅'};
 const ros=t=>abbina(T`La rosetta misura piccole deformazioni normali adimensionali a $0^\circ,45^\circ,90^\circ$ in senso antiorario da $x$.|A rosette measures small dimensionless normal strains at $0^\circ,45^\circ,90^\circ$ counterclockwise from $x$.|La roseta mide pequeñas deformaciones normales adimensionales a $0^\circ,45^\circ,90^\circ$ en sentido antihorario desde $x$.`,t);
 const d0=d(T`\varepsilon_0`,'0.0004 0.0006 0.0005 0.0009 0.0008 0.0007 0.0005'),d45=d(T`\varepsilon_{45}`,'0.00035 0.0002 0.00075 0.00045 0.00055 0.0001 0.0006'),d90=d(T`\varepsilon_{90}`,'0.0001 -0.0001 0.0003 0.0002 -0.0002 0.0001 0.0001');
 fig(grid);
 s(1,ros('Dalle letture ortogonali calcola la dilatazione areale relativa al primo ordine.|Use the orthogonal readings to find the first-order relative area change.|Con las lecturas ortogonales calcula la variación relativa de área de primer orden.'),
 [d0,d90],T`\dfrac{\Delta A}{A}`,(x,y)=>x+y,null,T`@1+@2`);
 fig(grid);
 s(2,ros(T`Ricava la componente tensoriale $\varepsilon_{xy}$.|Find the tensor component $\varepsilon_{xy}$.|Halla la componente tensorial $\varepsilon_{xy}$.`),
 [d45,d0,d90],T`\varepsilon_{xy}`,(q,x,y)=>q-(x+y)/2,
 T`\varepsilon_{45}=\dfrac{\varepsilon_0+\varepsilon_{90}}2+\dfrac{\gamma_{xy}}2`,T`@1-\dfrac{@2+@3}{2}`,
 T`Alla lettura obliqua sottraiamo la media delle due ortogonali. Resta metà dello scorrimento ingegneristico. Raddoppiando il risultato si ritrova $\gamma_{xy}=0{,}0006$.|Subtract the mean of the perpendicular readings from the diagonal reading. This leaves half the engineering shear strain. Doubling the result gives $\gamma_{xy}=0{,}0006$.|Restamos a la lectura oblicua la media de las ortogonales. Queda la mitad de la distorsión ingenieril. Duplicando el resultado se recupera $\gamma_{xy}=0{,}0006$.`);
 fig(grid);
 s(2,ros(T`Prevedi la lettura di un quarto estensimetro ortogonale a quello di $45^\circ$.|Predict the reading of a fourth gauge perpendicular to the $45^\circ$ one.|Predice la lectura de un cuarto extensómetro perpendicular al de $45^\circ$.`),
 [d0,d90,d45],T`\varepsilon_{135}`,(x,y,q)=>x+y-q,null,T`@1+@2-@3`);
 fig(grid);
 s(3,ros('Determina la massima deformazione normale nel piano.|Find the maximum in-plane normal strain.|Halla la máxima deformación normal en el plano.'),
 [d90,d45,d0],T`\varepsilon_1`,(y,q,x)=>(x+y+Math.hypot(x-y,2*q-x-y))/2,
 T`\gamma_{xy}=2\varepsilon_{45}-\varepsilon_0-\varepsilon_{90},\quad \det(\boldsymbol\varepsilon-\lambda\mathbf I)=0`,T`\dfrac{@3+@1+\sqrt{(@3-@1)^2+(2\cdot @2-@3-@1)^2}}{2}`,
 T`Inseriamo metà dello scorrimento negli elementi fuori diagonale del tensore piano. Scegliamo il maggiore dei due autovalori. Il valore ottenuto supera tutte le letture della rosetta, come deve accadere se nessuna griglia è orientata lungo la direzione massima.|Place half the engineering shear in the off-diagonal entries of the plane strain tensor. Choose the larger eigenvalue. The answer exceeds every reading, as expected when no gauge lies along the maximum direction.|Colocamos la mitad de la distorsión en las entradas no diagonales del tensor plano. Tomamos el mayor autovalor. El resultado supera todas las lecturas, como corresponde si ninguna rejilla coincide con la dirección máxima.`);
}
