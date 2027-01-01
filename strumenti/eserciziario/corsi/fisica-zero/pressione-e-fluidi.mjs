import {fisica} from '../../fisica-scuola.mjs'
export default function(b) {
 const {parte,serie:g,F}=fisica(b),T=String.raw
 const rho=T`\rho:kg/m^3`,pr=T`p_r:Pa`,a=T`A:m^2`,f='F:N',v='V:m^3',h='h:m'
 const conG=t=>t.split('|').map((x,i)=>x+[' Usa ',' Use ',' Usa '][i]+T`$g=9{,}81\,\mathrm{m/s^2}$.`).join('|')
 const vaso=F('Volume di liquido nel recipiente|Liquid volume in the vessel|Volumen de líquido en el recipiente',
 '0,5 0,0 4,0 4,5;0,3.8 4,3.8;3.3,1 4,1;3.6,1.5 4,1.5;3.3,2 4,2;3.6,2.5 4,2.5;3.3,3 4,3',
 '1.8,2,V;1.8,1,m')
 parte('densita','Massa, volume e densità|Mass, volume and density|Masa, volumen y densidad',['fluidi','densita'])
 g(1,'Un campione omogeneo di massa $m$ occupa un volume $V$. Calcola la densità.|A uniform sample of mass $m$ occupies volume $V$. Find its density.|Una muestra homogénea de masa $m$ ocupa un volumen $V$. Halla la densidad.',
 'm:kg V:m^3','3.6 0.004;7.2 0.009;1.05 0.001;6.3 0.007;16 0.02;0.84 0.0007;4.8 0.006',rho,(m,v)=>m/v,
 [T`\rho=\frac mV=\frac{4{,}8}{0{,}006}`,T`\frac{4{,}8}{0{,}006}=\frac{4800}{6}`],
 'Dividi la massa per il volume. Moltiplica numeratore e denominatore per mille per togliere la virgola. Il risultato indica la massa in chilogrammi di un metro cubo.|Divide mass by volume. Multiply numerator and denominator by one thousand to remove the decimals. The result gives the mass in kilograms of one cubic metre.|Divide la masa por el volumen. Multiplica numerador y denominador por mil para eliminar los decimales. El resultado indica la masa en kilogramos de un metro cúbico.',vaso)
 g(2,'Conosci la densità del liquido e il suo volume in litri. Trova la massa del solo liquido.|Given the liquid density and its volume in litres, find the mass of the liquid alone.|Conoces la densidad del líquido y su volumen en litros. Calcula la masa del líquido solo.',
 rho+' V:L','920 2.5;780 1.5;1000 3.2;1250 4.8;850 0.6;1050 1.2','m:kg',(d,l)=>d*l/1000,null,null,vaso)
 g(3,'Un recipiente vuoto ha massa $m_0$. Con il liquido di densità $\\rho$ la massa totale è $m_t$. Trova il volume del liquido in litri.|An empty container has mass $m_0$. With a liquid of density $\\rho$ the total mass is $m_t$. Find the liquid volume in litres.|Un recipiente vacío tiene masa $m_0$. Con un líquido de densidad $\\rho$ su masa total es $m_t$. Halla el volumen de líquido en litros.',
 'm_0:kg '+rho+' m_t:kg','0.3 800 2.3;0.5 900 3.2;0.2 1000 1.45;0.75 1200 3.15;1.1 850 4.5;0.6 750 1.5;0.4 920 2.24','V:L',(e,d,t)=>(t-e)*1000/d,
 [T`m=2{,}24-0{,}4=1{,}84\,\mathrm{kg}`,T`V=\frac{1{,}84}{920}=0{,}002\,\mathrm{m^3}`,T`1\,\mathrm{m^3}=1000\,\mathrm L`],
 'Sottrai la tara prima di dividere per la densità. La divisione dà il volume in metri cubi. Moltiplica per mille per leggerlo in litri.|Subtract the tare before dividing by density. The quotient gives cubic metres. Multiply by one thousand to read the volume in litres.|Resta la tara antes de dividir por la densidad. Obtienes metros cúbicos. Multiplica por mil para expresar el volumen en litros.',vaso)
 const app=F('Forza normale alla superficie di appoggio|Force normal to the support surface|Fuerza normal a la superficie de apoyo',
 '-1,0 7,0;0,0 0,1.5 6,1.5 6,0;3,4 3,1.6;2.77,2.04 3,1.6 3.23,2.04',
 '3,-0.48,A;3.5,3,F')
 parte('appoggio','Forza e superficie|Force and area|Fuerza y superficie',['pressione','pressione-fluido'])
 g(1,'Una forza perpendicolare $F$ si distribuisce uniformemente sull’area $A$. Trova la pressione.|A normal force $F$ is spread uniformly over area $A$. Find the pressure.|Una fuerza perpendicular $F$ se distribuye uniformemente sobre el área $A$. Calcula la presión.',
 f+' '+a,'120 0.4;350 0.5;80 0.02;640 0.16;450 0.15;200 0.08','p:Pa',(f,a)=>f/a,null,null,app)
 g(2,'Una superficie piana di area $A$ è soggetta su una faccia alla pressione uniforme $p$. Trova la forza normale su quella faccia.|A flat surface of area $A$ has uniform pressure $p$ on one face. Find the normal force on that face.|Una superficie plana de área $A$ está sometida por una cara a la presión uniforme $p$. Halla la fuerza normal sobre esa cara.',
 'p:kPa '+a,'3 0.12;8 0.035;2.5 0.4;1.2 0.25;12 0.015;4.5 0.08;6 0.05',f,(p,a)=>p*1000*a,
 [T`6\,\mathrm{kPa}=6000\,\mathrm{Pa}`,T`p=\frac FA\quad\Rightarrow\quad F=pA`,T`F=6000\cdot0{,}05`],
 'Converti prima i kilopascal in pascal. Un pascal corrisponde a un newton per metro quadrato. Moltiplicando per l’area rimangono i newton.|First convert kilopascals to pascals. A pascal is a newton per square metre. Multiplying by area leaves newtons.|Convierte primero los kilopascales en pascales. Un pascal equivale a un newton por metro cuadrado. Al multiplicar por el área quedan newtons.',app)
 g(3,'Una cassa esercita una forza normale totale $F$ su quattro piedini identici. Ogni piedino ha area $A_1$. Il carico si ripartisce in parti uguali. Trova la pressione media su ciascun piedino.|A crate exerts total normal force $F$ on four identical feet. Each foot has area $A_1$. The load is shared equally. Find the average pressure on each foot.|Una caja ejerce una fuerza normal total $F$ sobre cuatro patas iguales. Cada pata tiene área $A_1$. La carga se reparte por igual. Calcula la presión media en cada pata.',
 'F:N A_1:cm^2','160 10;280 14;600 25;720 15;96 8;400 16;240 12','p:Pa',(f,a)=>f*2500/a,
 [T`F_1=240/4=60\,\mathrm N`,T`A_1=12\cdot10^{-4}=0{,}0012\,\mathrm{m^2}`,T`p=\frac{60}{0{,}0012}`],
 'Abbina la forza su un piedino all’area di quel piedino. Ottieni lo stesso risultato dividendo la forza totale per la somma delle quattro aree.|Pair the force on one foot with that foot’s area. Dividing the total force by the sum of all four areas gives the same answer.|Combina la fuerza sobre una pata con el área de esa pata. Dividir la fuerza total por la suma de las cuatro áreas da el mismo resultado.')
 const pist=F('Pressioni sulle due facce di un pistone|Pressures on the two faces of a piston|Presiones en las dos caras de un pistón',
 '0,0 7,0;0,3 7,3;3.25,0 3.25,3;3.75,0 3.75,3;0.6,1.5 3.2,1.5;2.75,1.7 3.2,1.5 2.75,1.3;6.4,1.5 3.8,1.5;4.25,1.7 3.8,1.5 4.25,1.3',
 '1.8,2.07,p;5.25,2.07,p₀;3.5,-0.5,A')
 parte('riferimento','Pressione assoluta e relativa|Absolute and gauge pressure|Presión absoluta y relativa',['pressione-assoluta-relativa','pressione-fluido'])
 g(1,'Il manometro misura la pressione relativa $p_r$. Somma la pressione esterna $p_0$ per trovare la pressione assoluta.|A gauge measures gauge pressure $p_r$. Add the outside pressure $p_0$ to find the absolute pressure.|Un manómetro indica la presión relativa $p_r$. Suma la presión exterior $p_0$ para hallar la absoluta.',
 'p_r:kPa p_0:kPa','30 99;15 101;26 98;6 102;52 100;8.5 101;12 97','p:kPa',(r,z)=>r+z,
 [T`p_r=p-p_0\quad\Rightarrow\quad p=p_0+p_r`,T`p=97+12`],
 'I due dati sono già nella stessa unità. Una lettura positiva indica che la pressione interna supera quella esterna.|Both values are in the same unit. A positive reading means the internal pressure is higher than the outside pressure.|Los dos datos tienen la misma unidad. Una lectura positiva indica que la presión interior supera la exterior.')
 g(2,'La pressione interna assoluta è $p$ e quella esterna è $p_0$. Calcola la pressione relativa con il suo segno.|The internal absolute pressure is $p$ and the outside pressure is $p_0$. Find the signed gauge pressure.|La presión absoluta interior es $p$ y la exterior es $p_0$. Halla la presión relativa con su signo.',
 'p:kPa p_0:kPa','87 101;132 99;100 100;88 98;103.5 101;63 102','p_r:kPa',(p,o)=>p-o)
 g(3,'Le pressioni uniformi sulle due facce di un pistone di area $A$ sono $p$ a sinistra e $p_0$ a destra. Trova la forza risultante delle pressioni, positiva verso destra.|The uniform pressures on a piston of area $A$ are $p$ on the left and $p_0$ on the right. Find the net pressure force, positive to the right.|Las presiones uniformes sobre un pistón de área $A$ son $p$ a la izquierda y $p_0$ a la derecha. Halla la fuerza resultante de presión, positiva a la derecha.',
 'p:kPa p_0:kPa A:cm^2','102 100 20;95 98 50;110 101 40;87 100 15;99 99 32;108 96 24;93 101 25','F_x:N',(p,z,a)=>(p-z)*a/10,
 [T`p-p_0=-8\,\mathrm{kPa}=-8000\,\mathrm{Pa}`,T`A=25\cdot10^{-4}=0{,}0025\,\mathrm{m^2}`,T`F_x=(-8000)\cdot0{,}0025`],
 'Le due spinte sono opposte. Sottrai le pressioni e poi moltiplica per l’area. Il segno negativo indica che prevale la spinta verso sinistra.|The two forces oppose each other. Subtract the pressures and multiply by the area. A negative sign means the push to the left dominates.|Las dos fuerzas se oponen. Resta las presiones y multiplica por el área. El signo negativo indica que domina el empuje a la izquierda.',pist)

 const bacino=F('Profondità misurata dalla superficie|Depth measured from the surface|Profundidad desde la superficie',
 '0,5 0,0 6,0 6,5;0,4.4 6,4.4;4.35,4.4 4.35,1;4.12,1.4 4.35,1 4.58,1.4;3.92,1 4.78,1',
 '2.1,4.88,p₀;4.85,2.7,h;4.35,0.5,P;1.4,2.4,ρ')
 parte('profondita','Pressione e profondità|Pressure and depth|Presión y profundidad',['stevino','pressione-assoluta-relativa'])
 g(1,conG('A profondità $h$ in acqua ferma di densità $1000\\,\\mathrm{kg/m^3}$ calcola l’aumento di pressione rispetto alla superficie.|At depth $h$ in still water of density $1000\\,\\mathrm{kg/m^3}$ find the pressure increase from the surface.|A profundidad $h$ en agua en reposo de densidad $1000\\,\\mathrm{kg/m^3}$ calcula el aumento de presión respecto a la superficie.'),
 h,'0.2;0.8;1.2;3.5;5;12;1.5',T`\Delta{p}:Pa`,h=>9810*h,
 [T`\Delta p=\rho gh`,T`\Delta p=1000\cdot9{,}81\cdot1{,}5`,T`9810+4905=14715`],
 'Ogni metro aggiunge novemilaottocentodieci pascal. Per mezzo metro aggiungi la metà di questo valore. La pressione di superficie si cancella nella differenza.|Each metre adds nine thousand eight hundred and ten pascals. For half a metre add half that amount. Surface pressure cancels in the difference.|Cada metro añade nueve mil ochocientos diez pascales. Por medio metro suma la mitad. La presión superficial se cancela en la diferencia.',bacino)
 g(2,conG('Calcola la pressione assoluta a profondità $h$ in un liquido fermo di densità $\\rho$. In superficie la pressione assoluta è $p_0$.|Find the absolute pressure at depth $h$ in a stationary liquid of density $\\rho$. Absolute surface pressure is $p_0$.|Halla la presión absoluta a profundidad $h$ en un líquido en reposo de densidad $\\rho$. En la superficie la presión absoluta es $p_0$.'),
 h+' '+rho+' p_0:Pa','2 850 100000;3 900 101000;1.5 1000 99000;0.5 780 100500;4 1050 98000;2.5 800 101325','p:Pa',(h,d,p)=>p+9.81*d*h,null,null,bacino)
 g(3,conG('Fra due punti di un liquido omogeneo fermo la pressione aumenta di $\\Delta p$ scendendo. Calcola il dislivello verticale.|Descending between two points of a uniform liquid at rest, pressure rises by $\\Delta p$. Find the vertical drop.|Al bajar entre dos puntos de un líquido homogéneo en reposo, la presión aumenta en $\\Delta p$. Halla el desnivel vertical.'),
 rho+T` \Delta{p}:kPa`,'1000 4.905;900 17.658;800 23.544;1000 39.24;850 8.3385;1200 29.43;1000 24.525',T`\Delta{h}:m`,(d,p)=>p*1000/(9.81*d),
 [T`24{,}525\,\mathrm{kPa}=24525\,\mathrm{Pa}`,T`\Delta h=\frac{\Delta p}{\rho g}=\frac{24525}{9810}`],
 'Dividi l’aumento di pressione per quello prodotto da un metro di liquido. Conta soltanto la distanza verticale, anche se il percorso è inclinato.|Divide the pressure rise by the rise for one metre of liquid. Only the vertical separation counts, even if the path slopes.|Divide el aumento de presión por el que produce un metro de líquido. Solo importa la distancia vertical, aunque el recorrido esté inclinado.')
 const u=F('Altezze sopra il piano di separazione|Heights above the interface level|Alturas sobre el nivel de separación',
 '0,5 0,0 7,0 7,5;2,5 2,1.3 5,1.3 5,5;0,4.5 2,4.5;5,3.8 7,3.8;0,1.7 2,1.7;5,1.7 7,1.7;0,1.7 -0.75,1.7 -0.75,4.5 0,4.5;7,1.7 7.75,1.7 7.75,3.8 7,3.8',
 '-1.36,3.1,h₁;8.36,2.75,h₂;1,3.1,ρ₁;6,2.75,ρ₂')
 const col=t=>t.split('|').map((x,i)=>['Due liquidi immiscibili sono in equilibrio in un tubo a U aperto. Misura le altezze dallo stesso piano di separazione. ','Two immiscible liquids are in equilibrium in an open U-tube. Measure both heights from the same interface level. ','Dos líquidos inmiscibles están en equilibrio en un tubo en U abierto. Mide las alturas desde el mismo nivel de separación. '][i]+x)
 parte('livelli','Vasi comunicanti|Communicating vessels|Vasos comunicantes',['vasi-comunicanti','stevino'])
 g(1,'Due vasi comunicanti aperti contengono la stessa acqua ferma. Le basi sono alla stessa quota. Nel primo il livello è $h_1$ sopra la base. Quanto vale $h_2$ nel secondo? Trascuriamo la capillarità.|Two open communicating vessels hold the same still water. Their bases are level. The first water level is $h_1$ above the base. Find $h_2$ in the second. Ignore capillarity.|Dos vasos comunicantes abiertos contienen la misma agua en reposo. Sus bases están al mismo nivel. En el primero la altura es $h_1$. ¿Cuánto vale $h_2$ en el segundo? Desprecia la capilaridad.',
 'h_1:cm','9;14;16.5;21;28;37.5','h_2:cm',h=>h)
 g(2,col('Trova l’altezza $h_2$.|Find the height $h_2$.|Calcula la altura $h_2$.'),
 T`\rho_1:kg/m^3 h_1:cm \rho_2:kg/m^3`,'800 25 1000;900 18 1000;750 32 1000;850 20 1000;960 30 1200;720 15 900;800 15 1000','h_2:cm',(d,h,e)=>d*h/e,
 [T`\rho_1gh_1=\rho_2gh_2`,T`h_2=\frac{\rho_1 h_1}{\rho_2}=\frac{800\cdot15}{1000}`],
 'La pressione esterna è uguale nei due rami. Semplifica la gravità e confronta le colonne. Il liquido più denso richiede una colonna più bassa.|Outside pressure is the same in both arms. Cancel gravity and compare the columns. The denser liquid needs a shorter column.|La presión exterior es igual en ambos brazos. Simplifica la gravedad y compara las columnas. El líquido más denso requiere una columna más baja.',u)
 g(3,col('Trova la densità $\\rho_1$ partendo dalle altezze $h_1,h_2$ e dalla densità $\\rho_2$.|Find density $\\rho_1$ from heights $h_1,h_2$ and density $\\rho_2$.|Halla la densidad $\\rho_1$ a partir de las alturas $h_1,h_2$ y la densidad $\\rho_2$.'),
 T`h_1:cm h_2:cm \rho_2:kg/m^3`,'24 18 1000;25 22 1000;32 24 1200;40 34 1000;30 27 1050;20 16 1100;25 23 1000',T`\rho_1:kg/m^3`,(a,b,d)=>d*b/a,
 [T`\rho_1 h_1=\rho_2 h_2`,T`\rho_1=1000\cdot\frac{23}{25}`,T`1000/25=40,\qquad40\cdot23=920`],
 'Le altezze sono entrambe in centimetri, quindi il loro rapporto è un numero puro. La prima colonna è più alta e la sua densità deve risultare minore.|The heights are both in centimetres, so their ratio has no units. The first column is taller, so its density must be lower.|Las alturas están en centímetros y su razón no tiene unidades. La primera columna es más alta y su densidad debe ser menor.',u)
 const torchio=F('Pistoni alla stessa quota|Pistons at the same elevation|Pistones a la misma altura',
 '0,3 0,0 8,0 8,3;1.6,3 1.6,1 4,1 4,3;0,3 1.6,3;4,3 8,3;0.8,5 0.8,3;0.6,3.4 0.8,3 1,3.4;6,5 6,3;5.8,3.4 6,3 6.2,3.4',
 '0.8,2.4,A₁;6,2.4,A₂;1.44,4.4,F₁;6.68,4.4,F₂')
 parte('pascal','Torchio idraulico ideale|Ideal hydraulic press|Prensa hidráulica ideal',['pascal','pressione'])
 const press=t=>t.split('|').map((x,i)=>['In un torchio ideale i pistoni sono alla stessa quota. ','In an ideal press the pistons are at the same height. ','En una prensa ideal los pistones están a la misma altura. '][i]+x)
 g(1,press('Con area del secondo pistone $k$ volte quella del primo, quale forza $F_2$ equilibra la spinta dovuta a $F_1$?|The second piston has $k$ times the area of the first. What force $F_2$ balances the push due to $F_1$?|El segundo pistón tiene un área $k$ veces la del primero. ¿Qué fuerza $F_2$ equilibra el empuje debido a $F_1$?'),
 'k F_1:N','2 75;3 80;5 36;8 45;10 32;12 40;4 65','F_2:N',(k,f)=>k*f,
 [T`\frac{F_2}{F_1}=\frac{A_2}{A_1}=4`,T`F_2=4\cdot65`],
 'La stessa variazione di pressione raggiunge i due pistoni. Su un’area quattro volte maggiore corrisponde una forza quattro volte maggiore.|The same pressure change reaches both pistons. Four times the area gives four times the force.|La misma variación de presión llega a los dos pistones. Al cuadruplicar el área se cuadruplica la fuerza.',torchio)
 g(2,press('Conosci le aree e il carico $F_2$. Quale forza $F_1$ lo mantiene in equilibrio?|Given the areas and load $F_2$, what force $F_1$ holds it in balance?|Conoces las áreas y la carga $F_2$. ¿Qué fuerza $F_1$ la mantiene en equilibrio?'),
 'A_1:cm^2 A_2:cm^2 F_2:N','8 40 280;15 90 540;6 120 1400;10 75 450;12 144 720;16 200 625','F_1:N',(a,b,f)=>f*a/b,null,null,torchio)
 g(3,press('I pistoni sono circolari e hanno raggi $r_1,r_2$. Calcola il carico $F_2$ sostenuto dalla forza $F_1$.|The circular pistons have radii $r_1,r_2$. Find the load $F_2$ supported by force $F_1$.|Los pistones circulares tienen radios $r_1,r_2$. Calcula la carga $F_2$ sostenida por la fuerza $F_1$.'),
 'r_1:cm r_2:cm F_1:N','2 8 15;3 9 44;4 10 32;2.5 5 80;5 15 55;4 12 38;2 6 50','F_2:N',(a,b,f)=>f*(b/a)**2,
 [T`\frac{A_2}{A_1}=\frac{\pi r_2^2}{\pi r_1^2}=\left(\frac62\right)^2=9`,T`F_2=9F_1=9\cdot50`],
 'Il raggio triplica. Poiché l’area cresce con il quadrato del raggio, la forza viene moltiplicata per nove.|The radius triples. Area scales with the square of the radius, so the force is multiplied by nine.|El radio se triplica. Como el área crece con el cuadrado del radio, la fuerza se multiplica por nueve.',torchio)

 const corpo=F('Spinta verso l’alto su un corpo immerso|Upward thrust on a submerged object|Empuje hacia arriba sobre un cuerpo sumergido',
 '0,5 0,0 6,0 6,5;0,4.6 6,4.6;2,1.5 4,1.5 4,2.7 2,2.7 2,1.5;3,2.7 3,4.15;2.8,3.8 3,4.15 3.2,3.8',
 '3,2.07,V;3.68,3.62,Fₐ;1,2.1,ρ')
 parte('spinta','Il volume di fluido spostato|The volume of fluid displaced|El volumen de fluido desplazado',['archimede','densita'])
 g(1,conG('Un solido è completamente immerso in acqua di densità $1000\\,\\mathrm{kg/m^3}$. Conosci il volume del solido. Trova la spinta di Archimede.|A solid is fully immersed in water of density $1000\\,\\mathrm{kg/m^3}$. Given the solid’s volume, find the buoyant force.|Un sólido está completamente sumergido en agua de densidad $1000\\,\\mathrm{kg/m^3}$. Conoces su volumen. Halla el empuje de Arquímedes.'),
 v,'0.0015;0.0025;0.006;0.009;0.014;0.022','F_A:N',v=>9810*v,null,null,corpo)
 g(2,conG('Un oggetto sposta un volume $V$ di liquido espresso in litri. Conosci la densità del liquido. Trova la massa spostata e la spinta.|An object displaces a liquid volume $V$ in litres. Given the liquid density, find the displaced mass and the buoyant force.|Un objeto desplaza un volumen $V$ de líquido en litros. Conoces la densidad del líquido. Halla la masa desplazada y el empuje.'),
 'V:L '+rho,'3 800;2 1100;6 900;0.5 780;4 1200;8 850;5 900','m:kg F_A:N',(v,d)=>[v*d/1000,9.81*v*d/1000],
 [T`V=5\cdot10^{-3}\,\mathrm{m^3}`,T`m=900\cdot0{,}005=4{,}5\,\mathrm{kg}`,T`F_A=4{,}5\cdot9{,}81`],
 'Il principio di Archimede lega la spinta al peso del liquido spostato. Perciò usi la densità del liquido anche quando il solido è fatto di un altro materiale.|Archimedes’ principle equates buoyancy to the weight of the displaced liquid. Use the liquid density even if the solid is made of another material.|El principio de Arquímedes iguala el empuje al peso del líquido desplazado. Usa la densidad del líquido aunque el sólido sea de otro material.',corpo)
 g(3,conG('Un corpo di volume $V$ completamente immerso riceve una spinta $F_A$. Calcola la densità del liquido.|A fully immersed body of volume $V$ experiences a buoyant force $F_A$. Calculate the liquid density.|Un cuerpo de volumen $V$ totalmente sumergido experimenta un empuje $F_A$. Calcula la densidad del líquido.'),
 'V:L F_A:N','2 15.696;4 39.24;3 26.487;5 58.86;1.5 14.715;6 50.031;2.5 19.62',rho,(v,f)=>1000*f/(9.81*v),
 [T`m=\frac{F_A}{g}=\frac{19{,}62}{9{,}81}=2\,\mathrm{kg}`,T`V=0{,}0025\,\mathrm{m^3}`,T`\rho=\frac2{0{,}0025}`],
 'Dividi la spinta per l’accelerazione di gravità. Ottieni la massa del liquido spostato. Dividi poi per il volume immerso espresso in metri cubi.|Divide buoyancy by gravitational acceleration to obtain the displaced liquid mass. Divide by the submerged volume in cubic metres.|Divide el empuje por la aceleración de la gravedad para obtener la masa del líquido desplazado. Divide por el volumen sumergido en metros cúbicos.',corpo)
 const gal=F('Un blocco galleggiante in equilibrio|A floating block in equilibrium|Un bloque flotante en equilibrio',
 '0,4 0,0 7,0 7,4;0,2.5 2,2.5;5,2.5 7,2.5;2,1 5,1 5,3.6 2,3.6 2,1;2,2.5 5,2.5',
 '3.5,1.75,Vᵢ;3.5,3.05,Vₑ;0.95,1.72,ρ')
 parte('equilibrio','Galleggiamento e peso apparente|Floating and apparent weight|Flotación y peso aparente',['galleggiamento','peso-apparente'])
 g(1,'Un corpo sospeso e fermo pesa $P$ e riceve una spinta $F_A$ verso l’alto. Qual è la lettura del dinamometro che lo sostiene dall’alto?|A suspended body at rest weighs $P$ and receives an upward force $F_A$. What does the spring balance supporting it from above read?|Un cuerpo suspendido en reposo pesa $P$ y recibe un empuje $F_A$ hacia arriba. ¿Qué marca el dinamómetro que lo sujeta desde arriba?',
 'P:N F_A:N','18 4;24 6.5;9 2.8;75 23;13 7.5;28 11;32 9','P_a:N',(p,f)=>p-f,
 [T`P_a+F_A=P`,T`P_a=32-9`],
 'La spinta e la trazione del dinamometro sostengono insieme il corpo. La lettura è più piccola del peso di nove newton.|Buoyancy and the spring tension support the body together. The reading is nine newtons below the weight.|El empuje y la tensión del dinamómetro sostienen juntos el cuerpo. La lectura es nueve newtons menor que el peso.')
 g(2,'Un blocco di densità media $\\rho_b$ galleggia in un liquido di densità $\\rho$. Quale percentuale del volume è immersa? Trascuriamo la spinta dell’aria.|A block of mean density $\\rho_b$ floats in a liquid of density $\\rho$. What percentage of its volume is submerged? Ignore air buoyancy.|Un bloque de densidad media $\\rho_b$ flota en un líquido de densidad $\\rho$. ¿Qué porcentaje del volumen está sumergido? Desprecia el empuje del aire.',
 T`\rho_b:kg/m^3 `+rho,'450 1000;720 900;600 1200;830 1000;560 800;315 1050','p_i:%',(b,d)=>b*100/d,null,null,gal)
 g(3,'Un blocco galleggia. I volumi immerso $V_i$ ed emerso $V_e$ sono dati in litri. Conosci anche la densità del liquido $\\rho$. Trova la massa e la densità media del blocco. Trascuriamo la spinta dell’aria.|A block floats. The submerged volume $V_i$ and exposed volume $V_e$ are given in litres. Given the liquid density $\\rho$, find the mass and mean density of the block. Ignore air buoyancy.|Un bloque flota. Los volúmenes sumergido $V_i$ y emergido $V_e$ se dan en litros. Conoces la densidad del líquido $\\rho$. Calcula la masa y la densidad media del bloque. Desprecia el empuje del aire.',
 'V_i:L V_e:L '+rho,'3 2 1000;8 2 900;6 4 800;7 3 1050;1.5 0.5 1000;5 3 1200;4 1 1000',T`m:kg \rho_b:kg/m^3`,(i,e,d)=>[i*d/1000,d*i/(i+e)],
 [T`mg=\rho gV_i\quad\Rightarrow\quad m=1000\cdot0{,}004=4\,\mathrm{kg}`,T`V=V_i+V_e=0{,}005\,\mathrm{m^3}`,T`\rho_b=\frac4{0{,}005}`],
 'Per ricavare la massa usa solo il volume immerso che sposta acqua o altro liquido. Per la densità media del blocco usa il volume intero, parte emersa compresa.|Use only the submerged volume that displaces liquid to find the mass. For the mean density use the entire block volume, including the exposed part.|Para hallar la masa usa solo el volumen sumergido que desplaza líquido. Para la densidad media usa el volumen de todo el bloque, incluida la parte emergida.',gal)
}
