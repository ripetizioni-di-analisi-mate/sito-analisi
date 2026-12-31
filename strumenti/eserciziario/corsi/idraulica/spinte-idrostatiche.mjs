import {problemiIdraulica as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie}=problemi(banca),T=String.raw;
 function s(livello,testo,campi,righe,...resto){
  const dati=righe.split(';').map(r=>r.split(' ').map(Number));
  if(dati.length!==(resto[4]?7:6)||dati.some(r=>r.length!==campi.length))throw Error('Dati incompleti per '+campi);
  if(dati.length===6)dati.push(dati[0]);
  serie(livello,testo,campi.map((campo,i)=>[campo,dati.map(r=>r[i])]),...resto);
 }

 const aggiungi=(...frasi)=>frasi.map(t=>t.split('|')).reduce((a,b)=>a.map((e,i)=>e+' '+b[i])).join('|');
 const fig=s=>schema({riferimento:0,...s});
 const g=9.81,ga=9.81,rad=Math.PI/180;
 const A='A:m^2',V='V:m^3',b='b:m',h='h:m',d='d:m',L='L:m',R='R:m',D='D:m',m='m:kg',rho=T`\rho:kg/m^3`;
 const acqua=t=>aggiungi(T`Acqua ferma con $\gamma=9{,}81\,\mathrm{kN/m^3}$. Pressioni relative.|Water at rest with $\gamma=9{,}81\,\mathrm{kN/m^3}$. Use gauge pressures.|Agua en reposo con $\gamma=9{,}81\,\mathrm{kN/m^3}$. Presiones relativas.`,t);

 const S='S:kN',P='P:kN',a='a:m',al=T`\alpha:°`,M=T`M:kN\,m`,F='F:kN',B='B:m',W='W:kN',e='e:m',hG='h_G:m';
 const piano=t=>acqua(aggiungi('Vasca aperta, aria sulla faccia opposta.|Open tank with air on the opposite face.|Depósito abierto, aire en la cara opuesta.',t));
 parte('piane','Pannelli e centro di spinta|Panels and centre of pressure|Paneles y centro de presión',['fondo-orizzontale','spinta-superficie-piana','centro-di-spinta']);
 fig({acqua:'0,0 5,0 5,3 0,3',pelo:'0,5,3',nodi:'A,1,0,-;B,4,0,-',aste:'A-B',pressioni:'A,B,1,1,p',quote:'5 0,5 3,h,0.7;1 0,4 0,D,0.7'});
 s(1,piano(T`Trova la spinta sul disco orizzontale di diametro $D$ alla profondità $h$.|Find the thrust on the horizontal disk of diameter $D$ at depth $h$.|Halla el empuje sobre el disco horizontal de diámetro $D$ a profundidad $h$.`),
 [D,h],'1.2 2.8;0.8 4.3;1.4 3.8;0.9 5.4;1.8 2.6;1.6 4.2',S,(D,h)=>ga*h*Math.PI*D*D/4,null,T`\dfrac{@gamma\cdot @2\cdot\pi\cdot @1^2}{4}`);
 const incl={acqua:'0,0 1,0 4,3 5,4 0,4',linee:'4,3 5,4',pelo:'0,5,4',nodi:'A,4,3,-;B,1,0,-',aste:'A-B',pressioni:'B,A,1.3,0.325,p',quote:'4 3,4 4,a,0.8;1 0,4 3,L,0.8',tratteggi:'1,0 3,0',etichette:'2.2,0.35,α'};
 const pann=t=>piano(aggiungi(T`Pannello rettangolare lungo $L$ nel senso della pendenza, largo $b$ e inclinato di $\alpha$ sull’orizzontale. Il bordo alto è a profondità $a$.|A rectangular panel extends $L$ down the slope, has width $b$ and is inclined at $\alpha$ to the horizontal. Its upper edge is at depth $a$.|Panel rectangular de longitud $L$ sobre la pendiente, anchura $b$ e inclinación $\alpha$ sobre la horizontal. El borde superior está a profundidad $a$.`,t));
 fig(incl);
 s(2,pann('Calcola la spinta normale.|Find the normal thrust.|Calcula el empuje normal.'),
 [L,b,a,al],'2.2 1.4 0.6 30;1.8 1.3 1 60;2.5 2 0.9 45;3.5 1.5 1.4 30;4 2.4 1.1 60;3.2 1.7 0.75 45;3 1.6 0.5 30',S,(l,b,a,t)=>ga*l*b*(a+l*Math.sin(rad*t)/2),
 T`S=\gamma h_G bL,\qquad h_G=a+\dfrac{L\sin\alpha}{2}`,T`@gamma\cdot @1\cdot @2\left(@3+\dfrac{@1\sin @4}{2}\right)`,
 T`La profondità varia linearmente lungo il pannello. Moltiplica la pressione media per l’area effettiva. La profondità media è $1{,}25\,\mathrm m$, a metà tra $0{,}5$ e $2\,\mathrm m$.|Depth varies linearly along the panel. Multiply mean pressure by actual area. Mean depth is $1{,}25\,\mathrm m$, halfway between $0{,}5$ and $2\,\mathrm m$.|La profundidad varía linealmente a lo largo del panel. Multiplica la presión media por el área real. La profundidad media es $1{,}25\,\mathrm m$, a mitad entre $0{,}5$ y $2\,\mathrm m$.`);
 fig({...incl,punti:'2.5,1.5,,baricentro',etichette:'2.2,0.35,α;2.65,1.12,G'});
 s(2,pann(T`Trova lo scarto del centro di spinta da $G$ lungo il pannello, positivo verso il basso.|Find the offset of the centre of pressure from $G$ along the panel, positive downslope.|Halla la distancia del centro de presión a $G$ sobre el panel, positiva cuesta abajo.`),
 [L,a,al],'2 0.4 60;3.6 1.2 30;2.4 1.5 45;4.2 0.9 30;3.5 1.6 60;3.2 1.8 45',e,(l,a,t)=>l*l*Math.sin(rad*t)/(12*a+6*l*Math.sin(rad*t)),null,T`\dfrac{@1^2\sin @3}{12\cdot @2+6\cdot @1\sin @3}`);
 fig({...incl,punti:'2.5,1.5,,baricentro',etichette:'2.2,0.35,α;2.65,1.12,G',quote:'2.5 1.5,2.5 4,h_G,2.5;1 0,4 3,D,0.8'});
 s(3,piano(T`Disco inclinato di $\alpha$ sull’orizzontale con centro a profondità $h_G$. Trova la profondità verticale del centro di spinta.|A disk inclined at $\alpha$ to the horizontal has centre depth $h_G$. Find the vertical depth of the centre of pressure.|Disco inclinado un ángulo $\alpha$ sobre la horizontal con centro a profundidad $h_G$. Halla la profundidad vertical del centro de presión.`),
 [hG,D,al],'2.4 1.6 30;1.6 1.4 45;2.6 1.8 60;1.8 2.4 30;2.8 2 45;3.4 2.8 60;2 1.6 45','h_C:m',(h,d,a)=>h+d*d*Math.sin(rad*a)**2/(16*h),
 T`h_C-h_G=\dfrac{I_G\sin^2\alpha}{Ah_G},\quad I_G=\dfrac{\pi D^4}{64}`,T`@1+\dfrac{@2^2\sin^2 @3}{16\cdot @1}`,
 T`Un seno descrive il gradiente di pressione sul disco e l’altro proietta lo scarto sulla verticale. Dividendo l’inerzia per l’area si ottiene $\dfrac{D^2}{16}$. Il centro di spinta sta quattro centimetri sotto il centro geometrico.|One sine accounts for the pressure gradient along the disk and the other projects the offset vertically. Inertia divided by area is $\dfrac{D^2}{16}$. The centre of pressure lies four centimetres below the geometric centre.|Un seno recoge el gradiente de presión sobre el disco y el otro proyecta el desplazamiento sobre la vertical. La inercia dividida por el área vale $\dfrac{D^2}{16}$. El centro de presión queda cuatro centímetros bajo el centro geométrico.`);

 parte('battenti','Due livelli e paratoie incernierate|Two levels and hinged gates|Dos niveles y compuertas articuladas',['paratoia-rettangolare','spinta-netta','paratoia-incernierata']);
 const H='H:m';
 const port={acqua:'-3,0 0,0 0,3.8 -3,3.8;0,0 3,0 3,1.6 0,1.6',pelo:'-3,0,3.8;0,3,1.6',nodi:'A,0,0,-;B,0,4.6,-',aste:'A-B',pressioni:'0 0,0 3.8,1.4,0,p_1;0 1.6,0 0,0,0.59,p_2',quote:'-3 0,-3 3.8,H,-0.6;3 0,3 1.6,h,0.6'};
 const gate=t=>acqua(aggiungi(T`Paratoia verticale di larghezza $b$ fra vasche aperte con profondità $H>h$ misurate dalla base.|A vertical gate of width $b$ separates open tanks of depths $H>h$ measured from the base.|Compuerta vertical de anchura $b$ entre depósitos abiertos de profundidades $H>h$ medidas desde la base.`,t));
 fig(port);
 s(1,gate('Trova la differenza di pressione alla base, da sinistra a destra.|Find the left minus right pressure at the base.|Halla la presión izquierda menos la derecha en la base.'),
 [H,h],'3.4 1.15;2.8 1.4;4.6 2.35;3.6 1.6;5.4 1.85;6.3 2.6',T`\Delta p:kPa`,(H,h)=>ga*(H-h),null,T`@gamma(@1-@2)`);
 fig(port);
 s(2,gate('Trova la spinta netta verso destra.|Find the net rightward thrust.|Halla el empuje neto hacia la derecha.'),
 [b,H,h],'1.1 2.5 1.5;1.6 3.2 1.4;1.9 4.6 2;2.2 5.2 2.4;2.5 3.6 1.3;1.8 4.2 2.1;1.4 3.5 1.5',S,(b,H,h)=>ga*b*(H*H-h*h)/2,
 T`S=S_1-S_2,\qquad S_i=\dfrac{\gamma b h_i^2}{2}`,T`\dfrac{@gamma\cdot @1(@2^2-@3^2)}{2}`,
 T`Le due distribuzioni triangolari spingono in versi opposti. Sottrai le aree e moltiplica per la larghezza. A livelli uguali il risultato si annulla, mentre qui prevale la spinta da sinistra.|The triangular diagrams act in opposite directions. Subtract their areas and multiply by width. Equal levels give zero thrust, whereas here the push from the left dominates.|Las distribuciones triangulares actúan en sentidos opuestos. Resta sus áreas y multiplica por la anchura. A niveles iguales el resultado se anula y aquí predomina el empuje desde la izquierda.`);
 fig({...port,cerniere:'A'});
 s(2,gate('Trova il momento orario dell’acqua rispetto alla cerniera alla base.|Find the clockwise water moment about the base hinge.|Calcula el momento horario del agua respecto a la articulación en la base.'),
 [H,h,b],'3.6 1.7 1.2;4.4 2.5 2;2.6 1.2 1.4;3.8 1.5 1.8;5.2 2.1 2.2;4.8 1.8 2.4',M,(H,h,b)=>ga*b*(H**3-h**3)/6,null,T`\dfrac{@gamma\cdot @3(@1^3-@2^3)}{6}`);
 fig({...port,cerniere:'A',forze:'0 4.6,-1.7,0,F',quote:port.quote+';0 0,0 4.6,L,2.2'});
 s(3,gate(T`Cerniera ideale alla base. Trova la forza orizzontale verso sinistra in sommità, a quota $L$ dalla base, per l’equilibrio.|An ideal hinge is at the base. Find the horizontal leftward force at the top, height $L$ above the base, for equilibrium.|Articulación ideal en la base. Halla la fuerza horizontal hacia la izquierda en la parte superior, a altura $L$ de la base, para el equilibrio.`),
 [H,h,b,L],'2.6 1.1 1.4 3;3.4 1.5 1.8 4;4.7 2.2 2.2 5;2.8 1.4 2 3.5;5.4 3.2 1.5 6;4.3 1.9 2.5 5;3 1 2 4',F,(H,h,b,l)=>ga*b*(H**3-h**3)/(6*l),
 T`FL=S_1\dfrac H3-S_2\dfrac h3`,T`\dfrac{@gamma\cdot @3(@1^3-@2^3)}{6\cdot @4}`,
 T`La cerniera elimina il momento delle reazioni. Ogni spinta ha braccio pari a un terzo del proprio battente. La forza verso sinistra deve produrre un momento antiorario di circa $85\,\mathrm{kN\,m}$.|Taking moments about the hinge removes its reactions. Each thrust acts one third of its depth above the base. The leftward force must supply about $85\,\mathrm{kN\,m}$ counterclockwise.|Tomar momentos en la articulación elimina las reacciones. Cada empuje actúa a un tercio de su profundidad desde la base. La fuerza hacia la izquierda debe aportar unos $85\,\mathrm{kN\,m}$ en sentido antihorario.`);


 parte('curve','Raccordi cilindrici|Cylindrical transitions|Acuerdos cilíndricos',['volume-di-pressione','spinta-superficie-curva','superficie-cilindrica']);
 const arco=Array.from({length:17},(_,i)=>[2-2*Math.cos(i*Math.PI/32),2-2*Math.sin(i*Math.PI/32)].map(x=>+x.toFixed(3)).join(',')).join(' ');
 const curva={acqua:'0,4 0,2 '+arco+' 5,0 5,4',linee:'0,4.4 '+arco+' 5,0',pelo:'0,5,4',tratteggi:'0,2 2,2 2,0',punti:'2,2,O,centro',quote:'5 0,5 4,H,0.7;0 2,2 2,R,-0.5'};
 const sett=t=>piano(aggiungi(T`Raccordo a quarto di cilindro fra parete e fondo, di raggio $R$, larghezza $b$ e centro $O$. Profondità totale $H>R$, acqua sopra l’arco.|A quarter cylinder joins wall and floor, with radius $R$, width $b$ and centre $O$. Total depth is $H>R$, with water above the arc.|Un cuarto de cilindro une pared y fondo, con radio $R$, anchura $b$ y centro $O$. Profundidad total $H>R$, agua sobre el arco.`,t));
 fig(curva);
 s(1,sett('Trova la profondità del centro della proiezione verticale.|Find the depth of the centroid of the vertical projection.|Halla la profundidad del centroide de la proyección vertical.'),
 [H,R],'3.2 1.4;2.4 1.2;4.8 1.5;2.6 1.1;3.5 1.8;4.4 2.2',hG,(H,R)=>H-R/2,null,T`@1-\dfrac{@2}{2}`);
 fig(curva);
 s(2,sett('Trova la componente orizzontale verso sinistra.|Find the leftward horizontal component.|Calcula la componente horizontal hacia la izquierda.'),
 [H,R,b],'2.8 1.2 2.4;3.1 1.4 1.2;3.8 1.6 1.8;4.6 2 3;3.3 1 1.6;5.4 2.2 2.5;4 1.5 2','S_x:kN',(H,R,b)=>ga*b*R*(H-R/2),
 T`S_x=\gamma h_G A_x,\qquad A_x=bR`,T`@gamma\cdot @3\cdot @2\left(@1-\dfrac{@2}{2}\right)`,
 T`La componente orizzontale usa la proiezione verticale rettangolare. La sua pressione media equivale a $3{,}25\,\mathrm m$ d’acqua, fra i due estremi di $2{,}5$ e $4\,\mathrm m$.|Use the rectangular vertical projection for the horizontal component. Its mean pressure corresponds to $3{,}25\,\mathrm m$ of water, between the extremes of $2{,}5$ and $4\,\mathrm m$.|Usa la proyección vertical rectangular para la componente horizontal. La presión media equivale a $3{,}25\,\mathrm m$ de agua, entre los extremos de $2{,}5$ y $4\,\mathrm m$.`);
 fig({...curva,tratteggi:curva.tratteggi+';2,2 2,4'});
 s(2,sett('Calcola la componente verticale verso il basso.|Find the downward vertical component.|Calcula la componente vertical hacia abajo.'),
 [b,H,R],'1.8 3.2 1;2.1 3.5 1.2;2.2 4.3 2;1.4 2.6 0.9;2.6 4.8 1.6;2.8 5.2 2.4;2 3.6 1.8','S_z:kN',(b,H,r)=>ga*b*r*(H-r+Math.PI*r/4),
 T`S_z=\gamma V_p,\qquad V_p=b\left[R(H-R)+\dfrac{\pi R^2}{4}\right]`,T`@gamma\cdot @1\cdot @3\left(@2-@3+\dfrac{\pi\cdot @3}{4}\right)`,
 T`Sopra l’arco ci sono un quarto di cilindro e un prisma. Il loro peso agisce verso il basso. Il volume è minore di $bRH$, perciò la forza resta sotto $128\,\mathrm{kN}$.|Above the arc are a quarter cylinder and a prism. Their weight acts downward. The volume is smaller than $bRH$, so the force stays below $128\,\mathrm{kN}$.|Sobre el arco hay un cuarto de cilindro y un prisma. Su peso actúa hacia abajo. El volumen es menor que $bRH$, por lo que la fuerza queda por debajo de $128\,\mathrm{kN}$.`);
 fig({...curva,punti:curva.punti+';2,0,A'});
 s(3,sett(T`Trova il momento antiorario della spinta sul raccordo rispetto all’asse per $A$ parallelo alle generatrici e sulla verticale di $O$.|Find the counterclockwise thrust moment about the axis through $A$ parallel to the generators, vertically below $O$.|Halla el momento antihorario del empuje respecto al eje por $A$ paralelo a las generatrices, en la vertical de $O$.`),
 [R,b,H],'1.1 1.2 3.4;1.4 2.2 4;1.3 2 3.2;1.8 1.6 3.5;2 2.6 4.4;2.3 2.4 5.2',M,(r,b,h)=>ga*b*r*r*(h-r/2),null,T`@gamma\cdot @2\cdot @1^2\left(@3-\dfrac{@1}{2}\right)`);

 parte('muri','Equilibrio di un muro di sponda|Retaining wall equilibrium|Equilibrio de un muro de ribera',['sottospinta','verifica-scorrimento','verifica-ribaltamento','terzo-medio']);
 const muro={acqua:'-4,0 0,0 0,3.8 -4,3.8',pelo:'-4,0,3.8',solidi:'0,0 3,0 3,4.5 0,4.5',nodi:'T,0,0;P,3,0',pressioni:'0 0,0 3.8,1.4,0,p',quote:'-4 0,-4 3.8,h,-0.8;T,P,B,1.75',forze:'1.5 2.25,0,-1.2,W'};
 const dren={...muro,pressioni:muro.pressioni+';T,P,1,0,u,-1'};
 const wal=t=>acqua(aggiungi(T`Muro rettangolare lungo $L$, largo $B$ e di peso centrato $W$. Acqua a monte fino ad altezza $h$, valle asciutta.|Rectangular wall of length $L$, base width $B$ and centred weight $W$. Upstream water depth $h$, downstream face dry.|Muro rectangular de longitud $L$, anchura de base $B$ y peso centrado $W$. Agua aguas arriba hasta altura $h$, cara de aguas abajo seca.`,t));
 const sub=t=>wal(aggiungi(T`La sottopressione cala linearmente da $\gamma h$ in $T$ a zero in $P$.|Uplift pressure decreases linearly from $\gamma h$ at $T$ to zero at $P$.|La subpresión decrece linealmente desde $\gamma h$ en $T$ hasta cero en $P$.`,t));
 fig(dren);
 s(1,sub('Calcola la sottospinta.|Find the uplift force.|Calcula la fuerza ascendente.'),
 [L,B,h],'2 2.5 3.5;4 3 4.2;2.5 2 3;3 2.4 3.2;4.5 3.5 5;3.5 3.2 4.5','U:kN',(l,B,h)=>ga*h*B*l/2,null,T`\dfrac{@gamma\cdot @3\cdot @2\cdot @1}{2}`);
 fig(muro);
 s(2,wal(T`Senza sottospinta, calcola il rapporto tra momento stabilizzante e ribaltante rispetto a $P$.|Without uplift, find the ratio of stabilising to overturning moment about $P$.|Sin subpresión, halla la razón entre momentos estabilizador y de vuelco respecto a $P$.`),
 [W,B,L,h],'480 2 2 4;640 2.5 3 3.2;800 3.2 2 4.8;1300 3 4 4;840 2.4 3 4;980 2.8 3 4.5;900 2.5 3 4','k_r',(w,b,l,h)=>3*w*b/(ga*l*h**3),
 T`k_r=\dfrac{WB}{2M_S},\qquad M_S=\dfrac{\gamma L h^3}{6}`,T`\dfrac{3\cdot @1\cdot @2}{@gamma\cdot @3\cdot @4^3}`,
 T`Il peso ha braccio pari a metà base e la spinta a un terzo del battente. I momenti sono circa $1125$ e $314\,\mathrm{kN\,m}$. Prevale quello del peso, in accordo con il rapporto maggiore di uno.|Weight acts at half the base width and thrust at one third of the depth. The moments are about $1125$ and $314\,\mathrm{kN\,m}$. The weight moment dominates, consistent with a ratio above one.|El brazo del peso es la mitad de la base y el del empuje un tercio de la profundidad. Los momentos son unos $1125$ y $314\,\mathrm{kN\,m}$. Predomina el del peso, de acuerdo con la razón mayor que uno.`);
 fig(dren);
 s(2,sub('Con solo attrito alla base calcola il coefficiente minimo per impedire lo scorrimento.|With friction alone at the base find the minimum coefficient preventing sliding.|Con solo rozamiento en la base halla el coeficiente mínimo para evitar el deslizamiento.'),
 [h,B,L,W],'3 2.3 2 490;4 3 2 750;4.5 3.4 3 1300;5 3.8 4 2100;3.5 2.8 2.5 810;4.2 3.1 2.4 1040','f_{min}',(h,b,l,w)=>ga*l*h*h/(2*w-ga*h*b*l),null,T`\dfrac{@gamma\cdot @3\cdot @1^2}{2\cdot @4-@gamma\cdot @1\cdot @2\cdot @3}`);
 fig(dren);
 s(3,sub(T`Supponi impedito lo scorrimento. Trova il peso minimo perché la risultante alla base cada nel terzo medio.|Assume sliding is prevented. Find the minimum weight keeping the base resultant within the middle third.|Supón impedido el deslizamiento. Halla el peso mínimo para que la resultante en la base quede en el tercio central.`),
 [L,h,B],'2 3.5 2.5;2.4 3.8 2.7;3 4 3.2;4 5 3.5;3.5 4.5 3;5 5.5 3.8;2 4 3','W_{min}:kN',(l,h,b)=>ga*l*h*(b+h*h/b),
 T`(W-U)\dfrac B6=\dfrac{\gamma Lh^3}{6}+U\dfrac B6`,T`@gamma\cdot @1\cdot @2\left(@3+\dfrac{@2^2}{@3}\right)`,
 T`Al limite la risultante si sposta verso valle di un sesto della base. La sottospinta agisce a un terzo della base da monte e favorisce il ribaltamento. Sottraendo $117{,}72\,\mathrm{kN}$ di sottospinta resta una normale positiva.|At the limit the resultant shifts downstream by one sixth of the base. Uplift acts one third of the width from the heel and promotes overturning. Subtracting $117{,}72\,\mathrm{kN}$ of uplift leaves a positive normal force.|En el límite la resultante se desplaza hacia aguas abajo un sexto de la base. La subpresión actúa a un tercio desde el talón y favorece el vuelco. Al restar $117{,}72\,\mathrm{kN}$ de fuerza ascendente queda una normal positiva.`);


 parte('immersi','Corpi immersi e pesata|Submerged bodies and weighing|Cuerpos sumergidos y pesada',['principio-di-archimede','carena']);
 const wet={acqua:'-3,0 3,0 3,4 -3,4',pelo:'-3,-0.5,4;0.5,3,4',cerchi:'0,2,1.1',etichette:'0,2,V'};
 const obj=t=>acqua(aggiungi('Corpo rigido completamente immerso, cavi ideali e peso degli accessori trascurabile.|A rigid body is fully submerged. Cables are ideal and fittings have negligible weight.|Cuerpo rígido totalmente sumergido, cables ideales y accesorios de peso despreciable.',t));
 const tension='T:kN';
 fig({...wet,etichette:'',frecce:'0,2,1.1,2,R'});
 s(1,obj('Trova la spinta di Archimede su una sfera.|Find the buoyant force on a sphere.|Halla el empuje de Arquímedes sobre una esfera.'),
 [R],'0.24;0.32;0.48;0.65;0.72;0.85',S,r=>ga*4*Math.PI*r**3/3,null,T`\dfrac{4\pi\cdot @gamma\cdot @1^3}{3}`);
 fig({...wet,linee:'0,0 0,0.9',forze:'0 0.9,0,-0.8,',etichette:'1.6,2,P;0.35,0.55,T'});
 s(2,obj(T`Una boa di peso $P$ e volume $V$ è ancorata al fondo. Trova la tensione verticale del cavo.|A buoy of weight $P$ and volume $V$ is anchored to the floor. Find the vertical cable tension.|Una boya de peso $P$ y volumen $V$ está anclada al fondo. Halla la tensión vertical del cable.`),
 [P,V],'1.4 0.3;3.3 0.5;2.5 0.6;5.4 0.8;0.6 0.12;1.1 0.24;2 0.4',tension,(p,v)=>ga*v-p,
 T`P+T=S,\qquad S=\gamma V`,T`@gamma\cdot @2-@1`,
 T`Il cavo tira la boa verso il basso, nello stesso verso del peso. La spinta è circa $3{,}92\,\mathrm{kN}$ e supera il peso, quindi il cavo resta teso.|The cable pulls the buoy downwards with the weight. Buoyancy is about $3{,}92\,\mathrm{kN}$ and exceeds weight, so the cable stays taut.|El cable tira de la boya hacia abajo, en el sentido del peso. El empuje de unos $3{,}92\,\mathrm{kN}$ supera al peso y el cable queda tenso.`);
 const app={...wet,linee:'0,3.1 0,5',etichette:'0.3,4.6,T;0,2,P'};
 fig(app);
 s(2,obj(T`Dato il peso $P$ e la tensione $T$ del cavo verticale di sospensione, ricava il volume.|Given weight $P$ and vertical suspension tension $T$, find the volume.|Dados el peso $P$ y la tensión $T$ del cable vertical de suspensión, deduce el volumen.`),
 [P,tension],'6.4 4.1;3.8 2.2;8 5.3;7.2 4.6;4.8 3.2;9 6.7',V,(p,t)=>(p-t)/ga,null,T`\dfrac{@1-@2}{@gamma}`);
 fig(app);
 s(3,obj(T`Dal peso $P$ e dalla tensione $T$ del cavo verticale di sospensione calcola la densità media relativa a quella dell’acqua.|From weight $P$ and vertical suspension tension $T$ find the mean density relative to water.|A partir del peso $P$ y la tensión $T$ del cable vertical de suspensión halla la densidad media relativa al agua.`),
 [tension,P],'2.6 4;4.8 7;5.4 6.6;6.8 8.2;3.7 5.2;2.5 3.5;4.2 6',T`\delta`,(t,p)=>p/(p-t),
 T`P=\delta\gamma V,\qquad P-T=\gamma V`,T`\dfrac{@2}{@2-@1}`,
 T`Elimina il volume dividendo il peso per la spinta. La densità relativa supera uno. Il corpo è più pesante dell’acqua spostata e richiede un sostegno dall’alto.|Eliminate volume by dividing weight by buoyancy. The relative density exceeds one. The body weighs more than the displaced water and needs support from above.|Elimina el volumen dividiendo el peso por el empuje. La densidad relativa supera la unidad. El cuerpo pesa más que el agua desplazada y necesita un apoyo desde arriba.`);

 parte('pontoni','Immersione e stabilità dei pontoni|Pontoon draft and stability|Calado y estabilidad de pontones',['galleggiamento','immersione','metacentro','stabilita-galleggiante']);
 const gal={acqua:'-4,0 4,0 4,2.4 2,2.4 2,1.2 -2,1.2 -2,2.4 -4,2.4',pelo:'-4,-2,2.4;2,4,2.4',poligoni:'-2,1.2 2,1.2 2,3.6 -2,3.6',quote:'-2 3.6,2 3.6,B,-0.7;-2 1.2,-2 2.4,d,-0.9',tratteggi:'0,1.2 0,4'};
 const pon=t=>acqua(aggiungi(T`Pontone rettangolare a fianchi verticali in equilibrio diritto, lunghezza $L$, larghezza $B$ e immersione $d$.|A rectangular pontoon with vertical sides floats upright, with length $L$, width $B$ and draft $d$.|Pontón rectangular de costados verticales en equilibrio adrizado, longitud $L$, anchura $B$ y calado $d$.`,t));
 fig(gal);
 s(1,pon('Trova il peso complessivo.|Find total weight.|Halla el peso total.'),
 [L,B,d],'9 2.8 0.85;6 2.5 0.7;10 3.5 0.9;12 4 1.1;7 2.4 0.65;8 3.2 0.75',P,(l,b,d)=>ga*l*b*d,null,T`@gamma\cdot @1\cdot @2\cdot @3`);
 fig({...gal,quote:'-2 1.2,2 1.2,B,0.8;-2 1.2,-2 2.4,d,-0.9',forze:'0 3.6,0,-1.6,ΔP',tratteggi:'-2,2.95 2,2.95'});
 s(2,pon(T`Un carico centrato $\Delta P$ lascia il ponte emerso. Quanto aumenta $d$?|A centred load $\Delta P$ keeps the deck above water. By how much does $d$ increase?|Una carga centrada $\Delta P$ deja la cubierta emergida. ¿Cuánto aumenta $d$?`),
 [T`\Delta P:kN`,L,B],'18 7 2.4;26 8 2.8;49 11 3;32 9 2.5;38 7 3;40 10 4;24 8 3',T`\Delta d:m`,(p,l,b)=>p/(ga*l*b),
 T`\Delta P=\gamma\Delta V,\qquad \Delta V=LB\Delta d`,T`\dfrac{@1}{@gamma\cdot @2\cdot @3}`,
 T`L’area di galleggiamento è costante. Dividi il volume supplementare per quest’area. Un decimetro di immersione in più sposta $2{,}4\,\mathrm{m^3}$, poco meno dei $24\,\mathrm{kN}$ richiesti in peso.|Waterplane area is constant. Divide the extra volume by this area. An extra decimetre displaces $2{,}4\,\mathrm{m^3}$, weighing just under the required $24\,\mathrm{kN}$.|El área de flotación es constante. Divide el volumen adicional por esa área. Un decímetro adicional desplaza $2{,}4\,\mathrm{m^3}$, cuyo peso es algo inferior a los $24\,\mathrm{kN}$ requeridos.`);
 const roll={...gal,punti:'0,1.8,C,centro',tratteggi:gal.tratteggi+';-2,2.15 2,2.65'};
 fig(roll);
 s(2,pon('Trova il raggio metacentrico per piccoli rollii attorno all’asse longitudinale.|Find the metacentric radius for small rolls about the longitudinal axis.|Halla el radio metacéntrico para pequeños balances alrededor del eje longitudinal.'),
 [B,d],'2.6 0.75;2.8 0.9;3.2 0.8;3.5 1.2;4.5 1.4;3.8 1.1','r:m',(b,d)=>b*b/(12*d),null,T`\dfrac{@1^2}{12\cdot @2}`);
 fig({...roll,punti:roll.punti+';0,2.65,G,baricentro',quote:roll.quote+';2 1.2,2 2.65,z_G,0.8'});
 s(3,pon(T`Per piccoli rollii calcola l’altezza metacentrica con segno, positiva se $M$ supera $G$. La quota di $G$ parte dalla chiglia.|For small rolls find signed metacentric height, positive if $M$ lies above $G$. Measure the height of $G$ from the keel.|Para pequeños balances halla la altura metacéntrica con signo, positiva si $M$ está sobre $G$. Mide la cota de $G$ desde la quilla.`),
 [d,B,'z_G:m'],'0.8 2.8 1.3;1.1 3.2 1.1;0.9 2.6 1.3;1.2 4 1.5;0.7 2.8 1.1;1 3 1.4;0.75 3 1.2','GM:m',(d,b,z)=>d/2+b*b/(12*d)-z,
 T`GM=z_C+\dfrac{I}{V_c}-z_G,\qquad I=\dfrac{LB^3}{12}`,T`\dfrac{@1}{2}+\dfrac{@2^2}{12\cdot @1}-@3`,
 T`Il centro di carena è a metà dell’immersione. Il raggio metacentrico vale un metro. Il metacentro supera il baricentro e la coppia tende a raddrizzare il pontone.|The centre of buoyancy lies halfway down the draft. The metacentric radius is one metre. The metacentre lies above the centre of gravity, giving a restoring couple.|El centro de carena está a mitad del calado. El radio metacéntrico vale un metro. El metacentro supera al centro de gravedad y el par tiende a adrizar el pontón.`);
}
