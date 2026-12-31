import {problemiStrutture as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]).join('|');
 const d=(n,v)=>[n,col(v)];
 const fig=f=>schema({riferimento:0,...f});
 const b=d('b:cm','6 12 9 10 5 7 8'),h=d('h:cm','9 16 15 18 10 14 12'),c=d('c:cm','2 3 2 4 1 3 2');
 const R=d('R:cm','4 6 8 5 9 10 7'),r=d('r:cm','2 3 4 2 5 7 3'),A=d('A:cm^2','30 50 24 48 32 40 36');
 const P=d('P:kN','32 48 75 54 60 80 96'),N=d('N:kN','48 -36 66 -72 80 -42 54'),F=d('N:kN','45 60 75 48 90 55 80');
 const e=d('e_y:cm','1 2 1.5 2 1 1.5 1'),L=d('L:m','1.2 1.8 2.4 1.6 2 2.2 1.5');
 const E=d('E:GPa','210 70 200 120 150 180 100'),G=d('G:GPa','80 28 76 42 60 72 75');
 const unit=T`:kN\,m`,m=d('M_z'+unit,'2 5 4 6 1.5 3 2.4'),n=d('M_y'+unit,'1.2 2 1.5 2.5 0.6 1 1.6');
 const t=d('M_t'+unit,'1.2 2.4 4 1.5 3.6 5 3'),V=d('T:kN','15 -18 36 -20 12 24 32');
 const sx=T`\sigma_x:MPa`,tau=T`\overline\tau_{xy}:MPa`,max=T`\lvert\tau\rvert_{\max}:MPa`,J='J_t:cm^4';
 const body=t=>abbina('Considera una trave prismatica omogenea isotropa in elasticità lineare, lontano dalle estremità.|Consider a homogeneous isotropic prismatic beam in linear elasticity away from its ends.|Considera una viga prismática homogénea e isótropa en elasticidad lineal, lejos de los extremos.',t);
 const axial=t=>body(abbina('Lo sforzo normale è centrato e positivo a trazione. Le superfici laterali sono libere.|The axial force is centred and positive in tension. The lateral surfaces are free.|El esfuerzo normal es centrado y positivo en tracción. Las superficies laterales están libres.',t));
 const bar={poligoni:'0,0 5,0 5,1.3 0,1.3',tratteggi:'-1.6,0.65 6.6,0.65',frecce:'0,0.65,-1.3,0.65,N;5,0.65,6.3,0.65,N',etichette:'2.5,0.65,A',quote:'0 0,5 0,L,0.8'};
 const ring={cerchi:'0,0,3;0,0,1.5,foro',frecce:'-3.2,0,4.2,0,z;0,-3.3,0,4,y;0,0,2.12,2.12,R;0,0,-1.06,1.06,r'};
 const disk={...ring,cerchi:'0,0,3',frecce:'-3.2,0,4.2,0,z;0,-3.3,0,4,y;0,0,2.12,2.12,R'};
 const rect={poligoni:'-2,-3 2,-3 2,3 -2,3',frecce:'-2.6,0,2.35,0,z;0,-3.3,0,3.38,y',quote:'-2 3,2 3,b,-0.75;2 -3,2 3,h,0.8'};
 const yy=t=>body(abbina(T`Usa assi principali baricentrici $y$ in alto e $z$ a destra in sezione. $N$ è positivo a trazione e $M_z$ positivo tende il lembo inferiore.|Use centroidal principal axes $y$ upwards and $z$ to the right in the section. $N$ is positive in tension and positive $M_z$ puts the lower edge in tension.|Usa ejes principales centrales $y$ hacia arriba y $z$ a la derecha en la sección. $N$ es positivo en tracción y $M_z$ positivo tracciona el borde inferior.`,t));
 parte('assiale','Sforzo centrato e variazioni dimensionali|Centred axial force and dimensional changes|Esfuerzo centrado y cambios dimensionales',['sezione-prismatica','principio-saint-venant','sforzo-normale-centrato']);
 fig(bar);
 s(1,axial('Dall’area e dalla forza ricava la tensione normale con segno. Le frecce indicano il verso positivo.|From the area and force find the signed normal stress. Arrows show the positive direction.|A partir del área y de la fuerza halla la tensión normal con signo. Las flechas indican el sentido positivo.'),
 [A,N],sx,(a,n)=>10*n/a,
 T`N=\int_A \sigma_x\,dA=\sigma_x A,\quad 1\,\mathrm{kN/cm^2}=10\,\mathrm{MPa}`,T`\dfrac{10\cdot @2}{@1}`,
 T`La tensione è uniforme su tutta la sezione. Dividiamo per l’area e convertiamo in megapascal. La risultante del campo ottenuto è di trazione e i momenti rispetto agli assi baricentrici sono nulli.|Stress is uniform over the section. Divide by the area and convert to megapascals. The resulting stress field gives a tensile force and zero moments about centroidal axes.|La tensión es uniforme en la sección. Dividimos por el área y convertimos a megapascales. La resultante del campo es de tracción y sus momentos respecto a los ejes centrales son nulos.`);
 fig(ring);
 s(2,axial('Un tubo di raggi assegnati è in trazione. Trova la tensione uniforme.|A tube with the given radii is in tension. Find its uniform stress.|Un tubo con los radios indicados está en tracción. Halla la tensión uniforme.'),
 [R,r,F],sx,(R,r,N)=>10*N/(Math.PI*(R*R-r*r)),null,T`\dfrac{10\cdot @3}{\pi(@1^2-@2^2)}`);
 fig(bar);
 s(2,axial('Calcola la variazione di lunghezza in millimetri per sforzo costante. Le frecce indicano il verso positivo.|Find the length change in millimetres for constant axial force. Arrows show the positive direction.|Calcula el cambio de longitud en milímetros con esfuerzo constante. Las flechas indican el sentido positivo.'),
 [N,L,E,A],T`\Delta L:mm`,(N,L,E,A)=>10*N*L/(E*A),null,T`\dfrac{10\cdot @1\cdot @2}{@3\cdot @4}`);
 fig(rect);
 s(3,axial(T`Con trazione costante e coefficiente di Poisson $\nu$ trova la variazione con segno della larghezza del rettangolo in millimetri.|For constant tension and Poisson ratio $\nu$ find the signed width change of the rectangle in millimetres.|Con tracción constante y coeficiente de Poisson $\nu$ halla la variación con signo de la anchura del rectángulo en milímetros.`),
 [b,h,F,E,d(T`\nu`,'0.28 0.32 0.3 0.25 0.22 0.27 0.3')],T`\Delta b:mm`,(b,h,N,E,v)=>-v*N/(10*E*h),
 T`\Delta b=b\varepsilon_z=-b\nu\dfrac{N}{Ebh}`,T`-\dfrac{@5\cdot @3}{10\cdot @4\cdot @2}`,
 T`La contrazione relativa è proporzionale alla deformazione assiale. La larghezza si semplifica. Con $E$ in gigapascal, cioè chilonewton per millimetro quadrato, basta convertire l’altezza in millimetri. Il segno negativo conferma il restringimento.|Relative contraction is proportional to axial strain. Width cancels. With $E$ in gigapascals, or kilonewtons per square millimetre, only height needs converting to millimetres. The negative sign confirms contraction.|La contracción relativa es proporcional a la deformación axial. La anchura se simplifica. Con $E$ en gigapascales, equivalentes a kilonewtons por milímetro cuadrado, basta convertir la altura a milímetros. El signo negativo confirma la contracción.`);

 parte('navier','Flessione retta e asse neutro|Uniaxial bending and neutral axis|Flexión recta y eje neutro',['navier','sforzo-normale-centrato']);
 const simple={...rect,punti:'0,-3,B,pieno;0,3,A,pieno'};
 fig(simple);
 s(1,yy('In flessione pura del rettangolo trova la tensione al lembo inferiore.|In pure bending of the rectangle find the stress at the lower edge.|En flexión pura del rectángulo halla la tensión en el borde inferior.'),
 [m,b,h],sx,(M,b,h)=>6000*M/(b*h*h),null,T`\dfrac{6000\cdot @1}{@2\cdot @3^2}`);
 fig(simple);
 s(2,yy('Nel rettangolo con sforzo normale e sola flessione retta trova la tensione al lembo superiore.|For a rectangle under axial force and uniaxial bending find the upper edge stress.|En el rectángulo con esfuerzo normal y flexión recta halla la tensión en el borde superior.'),
 [N,b,h,m],sx,(N,b,h,M)=>10*N/(b*h)-6000*M/(b*h*h),
 T`\sigma_x=\dfrac{N}{bh}-\dfrac{M_z h}{2I_z},\quad I_z=\dfrac{bh^3}{12}`,T`\dfrac{10\cdot @1\cdot @3-6000\cdot @4}{@2\cdot @3^2}`,
 T`Al bordo superiore la quota è positiva. Sommiamo la tensione uniforme e la compressione da flessione. Il momento passa da chilonewton metro a chilonewton centimetro e le tensioni in megapascal. Il valore medio ai due lembi resta $5{,}625\,\mathrm{MPa}$.|At the top the height is positive. Add uniform stress and bending compression. Convert the moment from kilonewton metres to kilonewton centimetres and stresses to megapascals. The mean of the edge stresses stays at $5{,}625\,\mathrm{MPa}$.|En el borde superior la cota es positiva. Sumamos la tensión uniforme y la compresión por flexión. Convertimos el momento de kilonewton metro a kilonewton centímetro y las tensiones a megapascales. La media en los bordes sigue siendo $5{,}625\,\mathrm{MPa}$.`);
 fig({...rect,tratteggi:'-2.2,0.85 2.2,0.85',etichette:'-1.1,1.15,y₀'});
 s(2,yy('Nel rettangolo in trazione e flessione retta ricava la quota della retta neutra dall’asse orizzontale.|For a rectangle in tension and uniaxial bending find the height of the neutral axis above the horizontal axis.|En un rectángulo sometido a tracción y flexión recta halla la cota del eje neutro respecto al eje horizontal.'),
 [h,m,F],'y_0:cm',(h,M,N)=>N*h*h/(1200*M),null,T`\dfrac{@3\cdot @1^2}{1200\cdot @2}`);
 fig(simple);
 s(3,yy(T`Nel rettangolo agiscono solo sforzo assiale e flessione retta. Dalle tensioni misurate in $A,B$ ricava il momento flettente.|A rectangle carries only axial force and uniaxial bending. From stresses measured at $A,B$ recover the bending moment.|En el rectángulo solo actúan esfuerzo normal y flexión recta. A partir de tensiones medidas en $A,B$ halla el momento flector.`),
 [d(T`\sigma_A:MPa`,'-12 -20 6 -50 -15 10 -24'),d(T`\sigma_B:MPa`,'18 10 42 20 24 32 36'),b,h],'M_z'+unit,(a,v,b,h)=>(v-a)*b*h*h/12000,
 T`\sigma_B-\sigma_A=\dfrac{M_zh}{I_z},\qquad I_z=\dfrac{bh^3}{12}`,T`\dfrac{(@2-@1)\cdot @3\cdot @4^2}{12000}`,
 T`Sottraendo le tensioni eliminiamo il contributo uniforme. Per ottenere chilonewton metro dividiamo il prodotto di megapascal e centimetri cubi per mille. La tensione inferiore è maggiore, coerentemente con il momento positivo.|Subtract stresses to eliminate the uniform term. Convert megapascals times cubic centimetres to kilonewton metres by dividing by one thousand. The larger lower stress agrees with a positive moment.|Restamos las tensiones para eliminar el término uniforme. Dividimos por mil el producto de megapascales y centímetros cúbicos para obtener kilonewton metro. La mayor tensión inferior concuerda con un momento positivo.`);


 parte('eccentricita','Flessione deviata e nocciolo|Biaxial bending and kern|Flexión desviada y núcleo central',['flessione-deviata','nocciolo']);
 const biax=t=>yy(abbina(T`Anche $M_y$ è positivo quando tende le fibre a $z>0$.|Positive $M_y$ puts fibres at $z>0$ in tension.|Un $M_y$ positivo tracciona las fibras con $z>0$.`,t));
 const eccentric={...rect,punti:'0,0.65,P,pieno',quote:'0 0,0 0.65,e_y,-1.15'};
 fig(eccentric);
 s(1,biax(T`Una compressione $P$ parallela all’asse della trave è applicata a $z=0$ e quota $e_y$. Ricava il momento rispetto a $z$.|An axial compressive force $P$ acts at $z=0$ and height $e_y$. Find the moment about $z$.|Una compresión axial $P$ se aplica en $z=0$ y cota $e_y$. Halla el momento respecto a $z$.`),
 [P,e],'M_z'+unit,(P,e)=>P*e/100,null,T`\dfrac{@1\cdot @2}{100}`);
 fig({...rect,punti:'2,-3,C,pieno'});
 s(2,biax(T`Per il rettangolo in flessione deviata pura trova la tensione al vertice inferiore destro $C$.|For the rectangle in pure biaxial bending find the stress at the lower right corner $C$.|En el rectángulo en flexión desviada pura halla la tensión en el vértice inferior derecho $C$.`),
 [d('b:cm','6 12 9 10 5 7 10'),h,m,n],sx,(b,h,M,K)=>6000*(M/h+K/b)/(b*h),
 T`\sigma_C=\dfrac{M_z h}{2I_z}+\dfrac{M_y b}{2I_y}`,T`\dfrac{6000}{@1\cdot @2}\left(\dfrac{@3}{@2}+\dfrac{@4}{@1}\right)`,
 T`Il vertice ha quota negativa e ascissa positiva. Entrambi i contributi sono di trazione. Usiamo i moduli resistenti dei due assi e convertiamo i momenti in chilonewton centimetri. Il vertice opposto deve avere tensione uguale e contraria.|The corner has negative height and positive horizontal coordinate. Both contributions are tensile. Use the two section moduli and convert moments to kilonewton centimetres. The opposite corner must have equal and opposite stress.|El vértice tiene cota negativa y abscisa positiva. Ambas contribuciones son de tracción. Usamos los módulos resistentes de ambos ejes y convertimos los momentos a kilonewton centímetros. El vértice opuesto debe tener tensión igual y contraria.`);
 fig(eccentric);
 s(2,yy(T`Una compressione assiale $P$ è applicata a $z=0$ e quota $e_y$ nel rettangolo. Trova la tensione al lembo inferiore supponendo la sezione interamente reagente.|Axial compression $P$ acts at $z=0$ and height $e_y$ in the rectangle. Find the lower edge stress assuming the whole section is effective.|Una compresión axial $P$ actúa en $z=0$ y cota $e_y$ del rectángulo. Halla la tensión inferior suponiendo que trabaja toda la sección.`),
 [P,h,b,e],sx,(P,h,b,e)=>10*P*(6*e-h)/(b*h*h),null,T`\dfrac{10\cdot @1(6\cdot @4-@2)}{@3\cdot @2^2}`);
 fig({...rect,linee:'0,1 0.67,0 0,-1 -0.67,0 0,1',punti:'0.3,0.55,P'});
 s(3,biax(T`La retta d’azione della compressione assiale passa per $(z,y)=(e_z,e_y)$ nel rettangolo. Data l’eccentricità verticale positiva trova la massima eccentricità positiva orizzontale che evita trazioni.|The axial compression line passes through $(z,y)=(e_z,e_y)$ in the rectangle. Given positive vertical eccentricity find the largest positive horizontal eccentricity avoiding tension.|La línea de compresión axial pasa por $(z,y)=(e_z,e_y)$ en el rectángulo. Con excentricidad vertical positiva dada halla la máxima excentricidad horizontal positiva sin tracciones.`),
 [h,b,e],T`e_{z,\max}:cm`,(h,b,e)=>b*(1/6-e/h),
 T`\sigma_{\max}=0\ \Longrightarrow\ \dfrac{6e_y}{h}+\dfrac{6e_z}{b}=1`,T`\dfrac{@2(@1-6\cdot @3)}{6\cdot @1}`,
 T`Il vertice inferiore sinistro è il primo a perdere compressione. Annulliamo lì la tensione e isoliamo l’eccentricità. Entrambi i termini adimensionali valgono $\dfrac12$, quindi il punto sta sul bordo del nocciolo.|The lower left corner is the first to lose compression. Set its stress to zero and solve for eccentricity. Each dimensionless term equals $\dfrac12$, placing the point on the kern boundary.|El vértice inferior izquierdo es el primero en perder compresión. Anulamos allí la tensión y despejamos la excentricidad. Ambos términos adimensionales valen $\dfrac12$, por lo que el punto está en el borde del núcleo.`);

 parte('jourawski','Taglio e flusso di Jourawski|Shear stress and shear flow|Cortante y flujo de Jourawski',['jourawski']);
 const shear=t=>body(abbina(T`Usa Jourawski per taglio verticale in una trave snella. Sulla faccia $+x$ la risultante verso l’alto è $V_y=-T$. L’asse $z$ è baricentrico orizzontale.|Use the shear formula for vertical shear in a slender beam. On the $+x$ face the upward resultant is $V_y=-T$. The $z$ axis is horizontal and centroidal.|Aplica Jourawski al cortante vertical en una viga esbelta. En la cara $+x$ la resultante hacia arriba es $V_y=-T$. El eje $z$ es horizontal y central.`,t));
 const cap={...rect,linee:'-2,1 2,1',punti:'0,1,P,pieno',quote:rect.quote+';-2 0,-2 1,y,-0.75'};
 fig(rect);
 s(1,shear('Calcola la tensione tangenziale media sulla striscia baricentrica del rettangolo.|Find the mean shear stress on the centroidal strip of the rectangle.|Calcula la tensión tangencial media en la franja central del rectángulo.'),
 [V,b,h],tau,(T,b,h)=>-15*T/(b*h),null,T`-\dfrac{15\cdot @1}{@2\cdot @3}`);
 fig(cap);
 s(2,shear('Nel rettangolo trova la tensione tangenziale media alla quota positiva assegnata.|Find the mean shear stress in the rectangle at the given positive height.|En el rectángulo halla la tensión tangencial media a la cota positiva dada.'),
 [b,V,h,d('y:cm','2 3 5 4 1 4 3')],tau,(b,T,h,y)=>-15*T*(1-4*(y/h)**2)/(b*h),
 T`S_z=\dfrac b2\left(\dfrac{h^2}4-y^2\right),\quad\overline\tau_{xy}=-\dfrac{TS_z}{I_z b}`,T`-\dfrac{15\cdot @2}{@1\cdot @3}\left(1-\dfrac{4\cdot @4^2}{@3^2}\right)`,
 T`Calcoliamo il momento statico della fascia superiore e sostituiamo l’inerzia del rettangolo. Il segno è opposto al taglio di diagramma. A un quarto dell’altezza sopra il centro si ottengono tre quarti del valore baricentrico.|Compute the first moment of the upper strip and insert the rectangle inertia. The sign is opposite to the diagram shear. At a quarter of the depth above the centre we obtain three quarters of the centroidal value.|Calculamos el momento estático de la franja superior e introducimos la inercia del rectángulo. El signo es opuesto al cortante del diagrama. A un cuarto de la altura sobre el centro se obtienen tres cuartos del valor central.`);
 const fl={poligoni:'-2,-3 2,-3 2,-2.4 0.4,-2.4 0.4,2.4 2,2.4 2,3 -2,3 -2,2.4 -0.4,2.4 -0.4,-2.4 -2,-2.4',tratteggi:'-2,2.4 2,2.4',frecce:'-2.4,0,3.8,0,z;0,-3.3,0,4,y',quote:'-2 2.4,-2 3,t,-0.8;2 0,2 2.7,d,0.9',etichette:'-1,2.7,A_f'};
 const d1=d('d:cm','7 8 10 9 12 11 8'),Af=d('A_f:cm^2','12 15 21 18 24 15 15'),Iz=d('I_z:cm^4','1292 2273 4700 3184 8259 4140 2101.5');
 fig({...fl,quote:'2 0,2 2.7,d,0.9'});
 s(2,shear(T`Nella doppia T simmetrica l’ala superiore ha area $A_f$ e centro a quota $d$. Con l’inerzia totale indicata trova il flusso con segno $q=b\overline\tau_{xy}$ alla giunzione.|In the symmetric I-section the upper flange has area $A_f$ and centre at height $d$. Given the total second moment find the signed flow $q=b\overline\tau_{xy}$ at the junction.|En la doble T simétrica el ala superior tiene área $A_f$ y centro a cota $d$. Dada la inercia total halla el flujo con signo $q=b\overline\tau_{xy}$ en la unión.`),
 [V,Af,d1,Iz],'q:kN/m',(T,A,d,I)=>-100*T*A*d/I,null,T`-\dfrac{100\cdot @1\cdot @2\cdot @3}{@4}`);
 fig({...fl,quote:'2 0,2 2.7,d,0.9',frecce:fl.frecce+';-1.5,1.3,-0.4,1.3,;1.5,1.3,0.4,1.3,',etichette:fl.etichette+';1,1.55,t'});
 s(3,shear(T`Nella doppia T simmetrica l’ala superiore ha area $A_f$ e centro a quota $d$. Con l’inerzia totale indicata trova la tensione tangenziale media nell’anima di spessore $t$ appena sotto l’ala.|In the symmetric I-section the top flange has area $A_f$ and centre at height $d$. Given the total second moment find the mean shear stress in the web of thickness $t$ just below the flange.|En la doble T simétrica el ala superior tiene área $A_f$ y centro a cota $d$. Dada la inercia total halla la tensión tangencial media en el alma de espesor $t$ justo bajo el ala.`),
 [Af,d1,Iz,d('t:cm','0.75 1.5 1 0.75 1.5 0.75 0.75'),V],tau,(A,d,I,t,T)=>-10*T*A*d/(I*t),
 T`S_z=A_f d,\qquad q=-\dfrac{TS_z}{I_z},\qquad \overline\tau_{xy}=\dfrac qt`,T`-\dfrac{10\cdot @5\cdot @1\cdot @2}{@3\cdot @4}`,
 T`Alla giunzione il flusso è continuo. Sul lato dell’anima dividiamo per il suo spessore. La tensione supera in modulo quella nell’ala più larga e la risultante locale punta verso il basso.|Flow is continuous at the junction. On the web side divide by its thickness. The stress magnitude is larger than in the wider flange and the local resultant points downwards.|El flujo es continuo en la unión. Por el lado del alma dividimos por su espesor. El módulo de la tensión supera al del ala más ancha y la resultante local apunta hacia abajo.`);


 parte('alberi','Torsione circolare e rotazioni|Circular torsion and twist|Torsión circular y giros',['torsione-circolare']);
 const tors=z=>body(abbina(T`In torsione uniforme con ingobbamento libero, $M_t$ è positivo secondo la mano destra attorno a $x$.|In uniform torsion with free warping take $M_t$ positive by the right-hand rule about $x$.|En torsión uniforme con alabeo libre toma $M_t$ positivo según la mano derecha alrededor de $x$.`,z));
 fig(disk);
 s(1,tors('Trova la costante torsionale dell’albero pieno circolare.|Find the torsion constant of the solid round shaft.|Halla la constante de torsión del eje circular macizo.'),
 [R],J,R=>Math.PI*R**4/2,null,T`\dfrac{\pi\cdot @1^4}{2}`);
 fig({...disk,punti:'0,1.6,P,pieno',quote:'0 0,0 1.6,ρ,-1.2'});
 s(2,tors(T`Nell’albero circolare pieno trova il modulo della tensione tangenziale alla distanza $\rho$ dall’asse.|For a solid round shaft find the shear stress magnitude at distance $\rho$ from the axis.|En el eje circular macizo halla el módulo de la tensión tangencial a distancia $\rho$ del eje.`),
 [t,R,d(T`\rho:cm`,'1 2 4 3 6 5 3.5')],T`\lvert\tau\rvert:MPa`,(M,R,p)=>2000*M*p/(Math.PI*R**4),
 T`J_t=\dfrac{\pi R^4}2,\quad\lvert\tau\rvert=\dfrac{M_t\rho}{J_t}`,T`\dfrac{2000\cdot @1\cdot @3}{\pi\cdot @2^4}`,
 T`La tensione è tangente alla circonferenza e cresce linearmente con la distanza. Convertiamo il momento in chilonewton centimetri e la tensione in megapascal. A metà raggio otteniamo metà del massimo superficiale.|Stress is tangent to the circle and increases linearly with distance. Convert torque to kilonewton centimetres and stress to megapascals. At half radius we obtain half the maximum surface value.|La tensión es tangente a la circunferencia y crece linealmente con la distancia. Convertimos el momento a kilonewton centímetros y la tensión a megapascales. A medio radio obtenemos la mitad del máximo superficial.`);
 fig(ring);
 s(2,tors('Nel tubo circolare concentrico ricava la massima tensione tangenziale in modulo.|Find the peak shear stress magnitude in the concentric circular tube.|Halla el módulo máximo de la tensión tangencial en el tubo circular concéntrico.'),
 [R,t,r],max,(R,M,r)=>2000*M*R/(Math.PI*(R**4-r**4)),null,T`\dfrac{2000\cdot @2\cdot @1}{\pi(@1^4-@3^4)}`);
 fig(ring);
 s(3,tors('Per un tubo concentrico trova la rotazione relativa in radianti fra sezioni distanti $L$.|For a concentric tube find the relative twist in radians between sections spaced $L$ apart.|Para un tubo concéntrico halla el giro relativo en radianes entre secciones separadas por $L$.'),
 [G,L,R,r,t],T`\Delta\vartheta:rad`,(G,L,R,r,M)=>200*M*L/(Math.PI*G*(R**4-r**4)),
 T`\Delta\vartheta=\dfrac{M_tL}{GJ_t},\quad J_t=\dfrac\pi2(R^4-r^4)`,T`\dfrac{200\cdot @5\cdot @2}{\pi\cdot @1(@3^4-@4^4)}`,
 T`La rotazione unitaria è costante. Convertiamo entrambe le lunghezze espresse in metri in centimetri e usiamo $1\,\mathrm{GPa}=100\,\mathrm{kN/cm^2}$. Il foro riduce la rigidezza e aumenta la rotazione rispetto all’albero pieno a pari raggio esterno.|Twist per unit length is constant. Convert both metre factors to centimetres and use $1\,\mathrm{GPa}=100\,\mathrm{kN/cm^2}$. The hole reduces stiffness and increases twist compared with the solid shaft of the same outer radius.|El giro unitario es constante. Convertimos ambos factores en metros a centímetros y usamos $1\,\mathrm{GPa}=100\,\mathrm{kN/cm^2}$. El agujero reduce la rigidez y aumenta el giro respecto al eje macizo del mismo radio exterior.`);

 parte('sottili','Flussi chiusi e profili aperti|Closed cells and open profiles|Celdas cerradas y perfiles abiertos',['bredt','torsione-aperta']);
 const thin=z=>tors(abbina(T`Usa la teoria delle pareti sottili con lunghezze sulla linea media, trascurando i raccordi.|Use thin-wall theory with midline lengths and neglect corner fillets.|Aplica la teoría de paredes delgadas con longitudes en la línea media y desprecia los redondeos.`,z));
 const tube={poligoni:'0,0 6,0 6,4 0,4',fori:'0.3,0.3 5.7,0.3 5.7,3.7 0.3,3.7',tratteggi:'0.15,0.15 5.85,0.15 5.85,3.85 0.15,3.85 0.15,0.15',quote:'0.15 0.15,5.85 0.15,b,0.85;5.85 0.15,5.85 3.85,h,0.85',etichette:'3,2,A_m'};
 const B=d('b:cm','12 16 20 15 24 18 14'),H=d('h:cm','8 10 14 12 16 15 10'),s1=d('t:cm','0.3 0.4 0.5 0.35 0.6 0.5 0.4');
 fig(tube);
 s(1,thin('Per la cella rettangolare chiusa calcola il flusso di Bredt nel verso del momento torcente.|For the closed rectangular cell find the Bredt shear flow in the torque direction.|Para la celda rectangular cerrada calcula el flujo de Bredt en el sentido del momento torsor.'),
 [t,B,H],'q_t:kN/m',(M,b,h)=>5000*M/(b*h),null,T`\dfrac{5000\cdot @1}{@2\cdot @3}`);
 fig({...tube,etichette:'3,2,A_m;3,4.35,t'});
 s(2,thin(T`Nella cella rettangolare chiusa di spessore uniforme $t$ calcola il modulo della tensione tangenziale media di parete.|For a closed rectangular cell of constant thickness $t$ find the magnitude of the mean wall shear stress.|En una celda rectangular cerrada de espesor uniforme $t$ calcula el módulo de la tensión tangencial media de pared.`),
 [B,H,t,s1],T`\overline\tau_t:MPa`,(b,h,M,s)=>500*M/(b*h*s),
 T`2bh\,q_t=M_t,\qquad \overline\tau_t=\dfrac{q_t}{t}`,T`\dfrac{500\cdot @3}{@1\cdot @2\cdot @4}`,
 T`Il flusso è costante lungo la linea media della cella. Dividiamolo per lo spessore e convertiamo la tensione in megapascal. A dimensioni medie invariate il doppio spessore dimezza la tensione.|Flow is constant along the cell midline. Divide by the thickness and convert stress to megapascals. With the same midline dimensions doubling thickness halves stress.|El flujo es constante a lo largo de la línea media de la celda. Lo dividimos por el espesor y convertimos la tensión a megapascales. A dimensiones medias fijas duplicar el espesor reduce la tensión a la mitad.`);
 fig({...tube,fori:'0.22,0.4 5.78,0.4 5.78,3.6 0.22,3.6',tratteggi:'0.11,0.2 5.89,0.2 5.89,3.8 0.11,3.8 0.11,0.2',quote:'0.11 0.2,5.89 0.2,b,0.9;5.89 0.2,5.89 3.8,h,0.9',etichette:'3,4.4,t_b;-0.4,2,t_h'});
 s(2,thin(T`La cella rettangolare chiusa ha pareti orizzontali di spessore $t_b$ e verticali di spessore $t_h$. Calcola la costante torsionale.|A closed rectangular cell has horizontal walls of thickness $t_b$ and vertical walls of thickness $t_h$. Find the torsion constant.|La celda rectangular cerrada tiene paredes horizontales de espesor $t_b$ y verticales de espesor $t_h$. Halla la constante de torsión.`),
 [H,B,d('t_b:cm','0.4 0.5 0.6 0.5 0.7 0.6 0.5'),d('t_h:cm','0.25 0.3 0.4 0.3 0.5 0.4 0.3')],J,(h,b,u,v)=>2*(b*h)**2/(b/u+h/v),null,T`\dfrac{2(@2\cdot @1)^2}{\dfrac{@2}{@3}+\dfrac{@1}{@4}}`);
 fig({...tube,fori:'',poligoni:'0,0 6,0 6,4 3.1,4 3.1,3.7 5.7,3.7 5.7,0.3 0.3,0.3 0.3,3.7 2.9,3.7 2.9,4 0,4',tratteggi:'2.9,3.85 0.15,3.85 0.15,0.15 5.85,0.15 5.85,3.85 3.1,3.85',etichette:'1,4.35,t'});
 s(3,thin(T`Una fessura longitudinale di larghezza trascurabile apre il tubo rettangolare uniforme di spessore $t$. Stima il rapporto fra la costante torsionale prima del taglio e quella dopo.|A longitudinal slit of negligible width opens a uniform rectangular tube of thickness $t$. Estimate the ratio of torsion constants before and after the cut.|Una ranura longitudinal de anchura despreciable abre un tubo rectangular uniforme de espesor $t$. Estima la razón entre las constantes de torsión antes y después del corte.`),
 [s1,B,H],T`\dfrac{J_c}{J_a}`,(u,b,h)=>3*(b*h)**2/((b+h)*u)**2,
 T`p=2(b+h),\quad J_c=\dfrac{4b^2h^2t}{p},\quad J_a\simeq\dfrac{pt^3}{3}`,T`3\left[\dfrac{@2\cdot @3}{(@2+@3)\cdot @1}\right]^2`,
 T`Per la cella chiusa usiamo Bredt. Il taglio interrompe il flusso circolante e dopo l’apertura sommiamo i contributi delle strisce. La lunghezza media totale rimane circa il perimetro. Il rapporto adimensionale aumenta quando lo spessore diminuisce.|Use Bredt for the closed cell. The slit breaks the circulating flow, so after opening add the strip contributions. Total midline length stays close to the perimeter. The dimensionless ratio increases as thickness decreases.|Usamos Bredt para la celda cerrada. La ranura interrumpe el flujo circulante y tras la apertura sumamos las contribuciones de las franjas. La longitud media total sigue próxima al perímetro. La razón adimensional crece al disminuir el espesor.`);


 parte('combinazioni','Combinazioni nello stesso punto|Combined stresses at one point|Tensiones combinadas en un punto',['von-mises-flessione-torsione','jourawski','navier','torsione-circolare']);
 const comb=t=>body(abbina(T`Calcola la tensione equivalente di von Mises per le sole azioni indicate nello stesso punto.|Calculate the von Mises equivalent stress using only the stated actions at the same point.|Calcula la tensión equivalente de von Mises para las únicas acciones indicadas en el mismo punto.`,t));
 const eq=T`\sigma_{\mathrm{eq}}:MPa`;
 fig({poligoni:'0,0 4,0 4,3 0,3',frecce:'1.6,1.3,1.6,3.8,τ_{xy};1.6,1.3,4.7,1.3,τ_{xz}',punti:'1.6,1.3,P,pieno',etichette:'3.4,2.7,+x'});
 s(1,comb(T`In $P$ sono presenti solo due componenti tangenziali sulla faccia trasversale.|Only two shear components act at $P$ on the cross-section.|En $P$ solo hay dos componentes tangenciales en la sección transversal.`),
 [d(T`\tau_{xy}:MPa`,'8 15 -7 12 -6 21 9'),d(T`\tau_{xz}:MPa`,'6 -8 24 16 8 -20 12')],eq,(u,v)=>Math.sqrt(3)*Math.hypot(u,v),null,T`\sqrt{3(@1^2+@2^2)}`);
 fig(disk);
 s(2,comb('Valuta la superficie esterna dell’albero pieno circolare sottoposto a trazione centrata e torsione uniforme.|Evaluate the outer surface of a solid circular shaft under centred tension and uniform torsion.|Evalúa la superficie exterior del eje circular macizo bajo tracción centrada y torsión uniforme.'),
 [F,R,t],eq,(N,R,M)=>Math.hypot(10*N/(Math.PI*R*R),Math.sqrt(3)*2000*M/(Math.PI*R**3)),
 T`\sigma_x=\dfrac{N}{\pi R^2},\quad\lvert\tau\rvert=\dfrac{2M_t}{\pi R^3},\quad \sigma_{\mathrm{eq}}^2=\sigma_x^2+3\tau^2`,T`\dfrac{10}{\pi\cdot @2^2}\sqrt{@1^2+3\left(\dfrac{200\cdot @3}{@2}\right)^2}`,
 T`La tensione normale è uniforme mentre quella torsionale raggiunge il massimo sulla superficie. Portiamo il momento in chilonewton centimetri. In assenza di torsione si ritrova il modulo della tensione normale.|Normal stress is uniform whereas torsional shear peaks at the surface. Convert torque to kilonewton centimetres. With no torsion the result reduces to the normal stress magnitude.|La tensión normal es uniforme y el cortante por torsión alcanza el máximo en la superficie. Convertimos el momento a kilonewton centímetros. Sin torsión se recupera el módulo de la tensión normal.`);
 fig({...rect,punti:'0,0,G,baricentro'});
 s(2,comb('Nel rettangolo con sforzo normale centrato e taglio verticale valuta il baricentro con la tensione media di Jourawski.|In a rectangle under centred axial force and vertical shear evaluate the centroid using the mean shear stress formula.|Para el rectángulo con esfuerzo normal centrado y cortante vertical evalúa el centroide con la tensión media de Jourawski.'),
 [N,V,b,h],eq,(N,V,b,h)=>Math.sqrt(100*N*N+675*V*V)/(b*h),null,T`\dfrac{5\sqrt{4\cdot @1^2+27\cdot @2^2}}{@3\cdot @4}`);
 fig({...cap,linee:'-2,0.75 2,0.75',punti:'0,0.75,P,pieno',quote:rect.quote+';-2 0,-2 0.75,y,-0.75'});
 s(3,comb(T`Nel rettangolo in flessione retta e taglio verticale valuta $P$ a quota $y=\dfrac h4$ sopra il centro con la tensione media di Jourawski.|In a rectangle under uniaxial bending and vertical shear evaluate $P$ at $y=\dfrac h4$ above the centre using the mean shear stress formula.|En un rectángulo con flexión recta y cortante vertical evalúa $P$ a cota $y=\dfrac h4$ sobre el centro con la tensión media de Jourawski.`),
 [d('h:cm','9 16 15 18 10 14 16'),b,m,V],eq,(h,b,M,T)=>Math.hypot(3000*M/h,Math.sqrt(3)*11.25*T)/(b*h),
 T`\sigma_x=-\dfrac{3M_z}{bh^2},\quad\overline\tau_{xy}=-\dfrac{9T}{8bh},\quad V_y=-T`,T`\dfrac{\sqrt{\left(\dfrac{3000\cdot @3}{@1}\right)^2+3\left(\dfrac{45\cdot @4}{4}\right)^2}}{@2\cdot @1}`,
 T`Alla quota data il modulo della tensione da flessione è metà del massimo, quello del taglio tre quarti del massimo. Eleviamo al quadrato i valori locali e pesiamo il termine tangenziale per tre. Il risultato supera ciascun modulo preso separatamente.|At this height bending stress magnitude is half its maximum and shear stress magnitude is three quarters of its maximum. Square the local values and weight the shear term by three. The result exceeds either magnitude alone.|A esta cota el módulo de la tensión por flexión es la mitad del máximo y el del cortante tres cuartos del máximo. Elevamos al cuadrado los valores locales y multiplicamos por tres el término tangencial. El resultado supera cada módulo por separado.`);
}
