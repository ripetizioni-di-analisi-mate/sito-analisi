import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,fr,dati,righe,polilinea,p}=coniche(b),T=String.raw
 const pi=T`\pi`,deg=T`^\circ`,m=T`\,\mathrm{m}`,cm=T`\,\mathrm{cm}`,mq=m+'^2',cq=cm+'^2',cv=cm+'^3',lit=T`\,\mathrm{L}`
 const arc=(r,u=0,v=2*Math.PI)=>polilinea(t=>[r*Math.cos(t),r*Math.sin(t)],u,v)
 const dec=v=>String(Number(v.toFixed(5))).replace('.','{,}')
 function g(fig,l,t,nomi,casi,k,calc,passi,nota) {
   s(l,t,casi,(...v)=>{
     const q=nomi.split(' ').map((x,i)=>x+'='+dec(v[i]))
     if(v.length!==q.length)throw Error(t)
     const a=calc(...v)
     if(!a||/NaN|undefined|Infinity/.test(String(a)))throw Error(t)
     return [q.length<4?dati(...q):righe(dati(...q.slice(0,2)),dati(...q.slice(2))),k+(typeof a==='number'?dec(a):a)]
   },passi,nota,fig)
 }
 const somma=F('Due angoli adiacenti|Two angles on a straight line|Dos ángulos adyacentes','-4,0 4,0;0,0 2.4,3.2;'+arc(1.2,0,Math.PI),'2,0.84,α;-1.18,1.63,β')
 const tri=F('Angoli interni e prolungamento della base|Interior angles and extended base|Ángulos interiores y prolongación de la base','0,0 2,4 6,0 0,0;6,0 9,0','1.4,0.68,α;4.3,0.64,β;2.26,2.77,γ;6.7,0.78,δ')
 parte('angoli','Angoli e poligoni|Angles and polygons|Ángulos y polígonos',['angoli-complementari-supplementari','somma-angoli-triangolo','somma-angoli-poligono','angoli-esterni'])
 g(somma,1,'Due angoli adiacenti formano un angolo piatto. Conosci la misura di $\\alpha$ in gradi. Trova $\\beta$.|Two adjacent angles form a straight angle. Given $\\alpha$ in degrees, find $\\beta$.|Dos ángulos adyacentes forman un ángulo llano. Conoces $\\alpha$ en grados. Calcula $\\beta$.',
 T`\alpha`,'28;53;67;75;112;136',T`\beta=`,x=>(180-x)+deg)
 g(tri,2,'Dati in gradi i due angoli interni $\\alpha$ e $\\gamma$, trova l’angolo esterno $\\delta$ nel terzo vertice.|Given the two interior angles $\\alpha$ and $\\gamma$ in degrees, find the exterior angle $\\delta$ at the third vertex.|Dados los dos ángulos interiores $\\alpha$ y $\\gamma$ en grados, calcula el ángulo exterior $\\delta$ en el tercer vértice.',
 T`\alpha \gamma`,'42 68;55 70;39 96;64 52;82 31;29 78;48 73',T`\delta=`,(a,c)=>(a+c)+deg,
 [T`\beta=180^\circ-48^\circ-73^\circ=59^\circ`,T`\delta=180^\circ-59^\circ=48^\circ+73^\circ`],
 'Gli angoli interni sommano un angolo piatto. Sottrai quello vicino all’angolo esterno oppure somma direttamente i due angoli interni lontani.|The interior angles add up to a straight angle. Subtract the adjacent angle or add the two remote interior angles directly.|Los ángulos interiores suman un ángulo llano. Resta el ángulo adyacente o suma directamente los otros dos interiores.')
 g(somma,3,'In un poligono regolare convesso ogni angolo interno $\\beta$ misura il numero di gradi indicato. Quanti lati ha il poligono?|In a regular convex polygon each interior angle $\\beta$ measures the given number of degrees. How many sides does it have?|En un polígono regular convexo cada ángulo interior $\\beta$ mide los grados indicados. ¿Cuántos lados tiene?',
 T`\beta`,'108;120;135;144;156;165;150','n=',x=>360/(180-x),
 [T`\alpha=180^\circ-150^\circ=30^\circ`,T`n\cdot30^\circ=360^\circ`,T`n=\frac{360}{30}`],
 'A ogni vertice la direzione cambia dello stesso angolo esterno. Alla fine di un giro hai ruotato di trecentosessanta gradi.|At every vertex you turn through the same exterior angle. One complete circuit gives a turn of three hundred and sixty degrees.|En cada vértice giras el mismo ángulo exterior. Al completar la vuelta has girado trescientos sesenta grados.')
 const pit=F('Cateti e ipotenusa|Legs and hypotenuse|Catetos e hipotenusa','0,0 6,0 6,4 0,0;5.45,0 5.45,0.55 6,0.55','3,-0.5,a;6.48,2,b;2.65,2.52,c')
 const rect=F('Rettangolo e diagonale|Rectangle and diagonal|Rectángulo y diagonal','0,0 6,0 6,3.6 0,3.6 0,0 6,3.6','3,-0.5,a;6.5,1.8,b;2.25,2.15,d')
 parte('pitagora','Percorsi e distanze|Paths and distances|Recorridos y distancias',['teorema-di-pitagora','terne-pitagoriche','triangoli-rettangoli-particolari'])
 g(pit,1,'Un percorso va per $a$ metri verso est e $b$ metri verso nord. Quanto dista in linea retta il punto di arrivo da quello di partenza?|A route goes $a$ metres east then $b$ metres north. Find the straight-line distance from start to finish.|Un recorrido avanza $a$ metros al este y $b$ metros al norte. Halla la distancia en línea recta del inicio al final.',
 'a b','40 30;120 50;150 80;240 70;210 200;350 120;84 63','c=',(a,b)=>Math.hypot(a,b).toFixed(0)+m,
 [T`c^2=84^2+63^2=7056+3969=11025`,T`c=\sqrt{11025}=21\cdot5`],
 'Gli spostamenti sono perpendicolari. Dividendo entrambi i cateti per ventuno riconosci anche la terna tre, quattro, cinque.|The displacements are perpendicular. Dividing both legs by twenty-one also reveals the three, four, five triple.|Los desplazamientos son perpendiculares. Al dividir los catetos por veintiuno también reconoces la terna tres, cuatro, cinco.')
 g(pit,2,'Una scala lunga $c$ metri poggia su una parete verticale. Il piede dista $a$ metri dalla parete su terreno orizzontale. A che altezza arriva?|A ladder $c$ metres long rests against a vertical wall. Its foot is $a$ metres from the wall on level ground. What height does it reach?|Una escalera de $c$ metros se apoya en una pared vertical. Su pie está a $a$ metros de la pared sobre suelo horizontal. ¿A qué altura llega?',
 'c a','5 3;6.5 2.5;10 6;8.5 4;7.5 4.5;13 5','b=',(c,a)=>dec(Math.sqrt(c*c-a*a))+m)
 g(rect,3,'Un cortile rettangolare ha perimetro $P$ e diagonale $d$, entrambi in metri. Trova l’area senza calcolare separatamente i lati.|A rectangular courtyard has perimeter $P$ and diagonal $d$, both in metres. Find its area without finding the sides separately.|Un patio rectangular tiene perímetro $P$ y diagonal $d$, en metros. Calcula su área sin hallar los lados por separado.',
 'P d','28 10;46 17;62 25;68 26;82 29;94 37;34 13','A=',(p,d)=>(p*p/4-d*d)/2+mq,
 [T`a+b=17,\quad a^2+b^2=169`,T`17^2=a^2+b^2+2ab=169+2ab`,T`ab=\frac{289-169}{2}`],
 'Eleva al quadrato il semiperimetro e sottrai il quadrato della diagonale. Ottieni il doppio dell’area. Per verifica i lati cinque e dodici soddisfano i dati.|Square the semiperimeter and subtract the squared diagonal. This gives twice the area. As a check, sides five and twelve fit the data.|Eleva al cuadrado el semiperímetro y resta el cuadrado de la diagonal. Obtienes el doble del área. Como comprobación, los lados cinco y doce cumplen los datos.')

 const trapezio=F('Basi parallele e altezza|Parallel bases and height|Bases paralelas y altura','0,0 8,0 6,3 1.6,3 0,0;1.6,3 1.6,0;1.6,0.42 2.02,0.42 2.02,0','4,-0.5,B;3.8,3.55,b;2.15,1.58,h')
 const bordo=F('Fascia esterna al prato|Border around a lawn|Franja alrededor del césped','0,0 9,0 9,6 0,6 0,0;1.3,1.3 7.7,1.3 7.7,4.7 1.3,4.7 1.3,1.3;7.7,2.4 9,2.4','4.5,0.66,a;0.62,3,b;8.35,3.02,x')
 parte('superfici','Perimetri e superfici|Perimeters and areas|Perímetros y áreas',['quadrilateri','aree-poligoni','unita-di-superficie'])
 g(rect,1,'Un locale rettangolare misura $a$ per $b$ metri. Occorrono esattamente quattro piastrelle per metro quadrato. Quante piastrelle servono senza scarti?|A rectangular room measures $a$ by $b$ metres. Exactly four tiles cover one square metre. How many tiles are needed with no waste?|Una sala rectangular mide $a$ por $b$ metros. Cuatro baldosas cubren exactamente un metro cuadrado. ¿Cuántas hacen falta sin desperdicio?',
 'a b','6 4;9 5;8 6;12 7;15 8;14 10','N=',(a,b)=>4*a*b)
 g(trapezio,2,'Un lotto trapezoidale ha area $A$ in metri quadrati. Le basi $B$ e $b$ sono in metri. Trova l’altezza.|A trapezoidal plot has area $A$ in square metres. Its bases $B$ and $b$ are in metres. Find its height.|Un terreno trapezoidal tiene área $A$ en metros cuadrados. Sus bases $B$ y $b$ están en metros. Calcula la altura.',
 'A B b','120 20 10;126 21 15;180 25 15;242 28 16;390 32 20;408 40 28;170 22 12','h=',(a,x,y)=>2*a/(x+y)+m,
 [T`A=\frac{B+b}2 h`,T`170=\frac{22+12}{2}h=17h`,T`h=\frac{170}{17}`],
 'Dividi l’area per la media delle basi. L’altezza è la distanza perpendicolare fra le due rette parallele.|Divide the area by the mean of the bases. The height is the perpendicular distance between the parallel lines.|Divide el área por la media de las bases. La altura es la distancia perpendicular entre las rectas paralelas.')
 g(bordo,3,'Un prato di $a$ per $b$ metri è circondato da un vialetto esterno di larghezza costante $x$ metri, con contorno esterno rettangolare. Calcola la sola area del vialetto.|A lawn $a$ by $b$ metres has a path of uniform width $x$ metres around it, with a rectangular outer boundary. Find the area of the path alone.|Un césped de $a$ por $b$ metros está rodeado por un camino de ancho constante $x$ metros con borde exterior rectangular. Calcula solo el área del camino.',
 'a b x','12 8 1;18 10 2;20 16 1.5;24 15 3;35 25 2.5;42 20 4;16 9 2','A=',(a,b,x)=>((a+2*x)*(b+2*x)-a*b)+mq,
 [T`16+2\cdot2=20,\quad9+2\cdot2=13`,T`A=20\cdot13-16\cdot9=260-144`],
 'La larghezza si aggiunge su entrambi i lati di ogni dimensione. Sottraendo il prato dal rettangolo esterno includi i quattro angoli del vialetto una sola volta.|Add the width at both ends of each dimension. Subtract the lawn from the outer rectangle to include each corner of the path once.|Suma el ancho en ambos extremos de cada dimensión. Al restar el césped del rectángulo exterior cuentas cada esquina del camino una sola vez.')
 const cerchio=F('Diametro e centro|Diameter and centre|Diámetro y centro',arc(3)+';-3,0 3,0;0,-0.13 0,0.13','0,-0.54,O;1.42,0.48,d')
 const settore=F('Arco e settore circolare|Arc and sector|Arco y sector circular',arc(4,0,Math.PI*2/3)+';-2,3.4641 0,0 4,0;'+arc(1.05,0,Math.PI*2/3),'1,1.47,α;2,-0.5,r;2.52,3.87,s')
 const corona=F('Due circonferenze concentriche|Two concentric circles|Dos circunferencias concéntricas',arc(3.2)+';'+arc(1.65)+';-1.65,0 0,0 0,3.2','-0.8,-0.47,r;0.49,2.36,R')
 parte('cerchi','Circonferenze e settori|Circles and sectors|Circunferencias y sectores',['circonferenza-e-cerchio','arco-e-settore'])
 g(cerchio,1,'Una ruota di diametro $d$ centimetri compie $n$ giri completi senza slittare. Trova il percorso in centimetri in funzione di $\\pi$.|A wheel of diameter $d$ centimetres makes $n$ full turns without slipping. Find the distance in centimetres in terms of $\\pi$.|Una rueda de diámetro $d$ centímetros da $n$ vueltas completas sin deslizar. Calcula la distancia en centímetros en función de $\\pi$.',
 'd n','40 5;54 8;60 15;72 25;50 30;64 12;68 20','s=',(d,n)=>d*n+pi+cm,
 [T`C=\pi d=68\pi`,T`s=nC=20\cdot68\pi`],
 'Ogni giro fa avanzare la ruota di una circonferenza. Hai già il diametro, quindi lo moltiplichi direttamente per pi greco.|Each turn advances the wheel by one circumference. Since you have the diameter, multiply it directly by pi.|En cada vuelta la rueda avanza una circunferencia. Ya tienes el diámetro, así que lo multiplicas directamente por pi.')
 g(settore,2,'Un irrigatore copre un settore di raggio $r$ metri e angolo al centro $\\alpha$ in gradi. Trova l’area esatta bagnata.|A sprinkler waters a sector of radius $r$ metres and central angle $\\alpha$ in degrees. Find the exact area watered.|Un aspersor riega un sector de radio $r$ metros y ángulo central $\\alpha$ en grados. Calcula el área exacta regada.',
 T`r \alpha`,'6 120;8 90;12 150;10 72;15 144;9 80','A=',(r,a)=>fr(r*r*a,360)+pi+mq)
 g(corona,3,'Un disco di raggio $R$ centimetri ha un foro concentrico di raggio $r$ centimetri. Quale percentuale dell’area iniziale rimane?|A disc of radius $R$ centimetres has a concentric hole of radius $r$ centimetres. What percentage of the original area remains?|Un disco de radio $R$ centímetros tiene un orificio concéntrico de radio $r$ centímetros. ¿Qué porcentaje del área original queda?',
 'R r','10 2;12 6;15 9;20 8;25 20;30 9;20 12','p=',(R,r)=>dec(100*(R*R-r*r)/(R*R))+T`\%`,
 [T`A_i=400\pi,\quad A_f=(400-144)\pi=256\pi`,T`\frac{A_f}{A_i}=\frac{256}{400}=\frac{64}{100}`],
 'Confronta l’area residua con il disco intero. Il fattore pi greco si semplifica. Il foro occupa il trentasei per cento del disco iniziale.|Compare the remaining area with the complete disc. Pi cancels. The hole takes up thirty-six percent of the original disc.|Compara el área restante con el disco entero. El factor pi se cancela. El orificio ocupa el treinta y seis por ciento del disco inicial.')
 const sim=F('Lati corrispondenti|Corresponding sides|Lados correspondientes','0,0 2.5,0 0.8,2 0,0;4,0 9,0 5.6,4 4,0','1.25,-0.5,a;6.5,-0.5,b')
 parte('scala','Similitudine e variazioni|Similarity and changes of scale|Semejanza y cambios de escala',['similitudine','rapporto-aree-volumi','cambio-di-una-dimensione'])
 g(sim,1,'Due triangoli simili hanno lati corrispondenti $a$ e $b$ in centimetri. Il primo ha perimetro $P$ centimetri. Trova il perimetro del secondo.|Two similar triangles have corresponding sides $a$ and $b$ in centimetres. The first has perimeter $P$ centimetres. Find the perimeter of the second.|Dos triángulos semejantes tienen lados correspondientes $a$ y $b$ en centímetros. El primero tiene perímetro $P$ centímetros. Halla el perímetro del segundo.',
 'a b P','3 5 12;4 7 16;6 9 20;8 10 28;10 15 32;12 20 39;5 8 15','P_2=',(a,b,p)=>dec(p*b/a)+cm,
 [T`k=\frac85`,T`P_2=kP=15\cdot\frac85`],
 'Tutti i lati cambiano nello stesso rapporto. Anche la loro somma viene moltiplicata per quel rapporto.|All sides change in the same ratio. Their sum is multiplied by that ratio too.|Todos los lados cambian en la misma proporción. Su suma también se multiplica por esa razón.')
 g(sim,2,'Due triangoli simili hanno lati corrispondenti $a$ e $b$ in centimetri. L’area del primo è $A$ centimetri quadrati. Trova l’area del secondo.|Two similar triangles have corresponding sides $a$ and $b$ in centimetres. The first has area $A$ square centimetres. Find the area of the second.|Dos triángulos semejantes tienen lados correspondientes $a$ y $b$ en centímetros. El área del primero es $A$ centímetros cuadrados. Halla el área del segundo.',
 'a b A','3 4 18;4 6 24;5 8 50;6 10 45;8 12 32;10 14 75','A_2=',(a,b,a1)=>dec(a1*b*b/(a*a))+cq)
 g(rect,3,'La base di un rettangolo aumenta del $p$ per cento. Di quale percentuale devi ridurre l’altezza per conservare la stessa area?|The base of a rectangle increases by $p$ percent. By what percentage must the height decrease to keep its area unchanged?|La base de un rectángulo aumenta un $p$ por ciento. ¿En qué porcentaje debes reducir la altura para conservar el área?',
 'p','25;60;100;150;300;400;50','q=',p=>fr(p*100,p+100)+T`\%`,
 [T`a'=\frac32a,\qquad a'b'=ab`,T`b'=\frac23b,\qquad\frac{b-b'}b=\frac13`],
 'Moltiplica l’altezza per il reciproco del fattore di aumento della base. La riduzione è un terzo dell’altezza iniziale.|Multiply the height by the reciprocal of the scale factor of the base. The reduction is one third of the original height.|Multiplica la altura por el inverso del factor de aumento de la base. La reducción es un tercio de la altura inicial.')

 const box=F('Dimensioni interne di una vasca|Inside dimensions of a tank|Dimensiones interiores de un depósito',
 '0,0 6,0 6,3 0,3 0,0;6,0 8,1.5 8,4.5 6,3;0,3 2,4.5 8,4.5','3,-0.5,a;7.44,0.27,b;8.5,3,h')
 const pir=F('Piramide a base quadrata|Square pyramid|Pirámide de base cuadrada','0,0 5,0 7,2 2,2 0,0;0,0 3.5,6 5,0;7,2 3.5,6 2,2;3.5,6 3.5,1 4.1,1','2.5,-0.5,a;3.1,2.7,h')
 parte('solidi','Volumi e capacità|Volumes and capacities|Volúmenes y capacidades',['prismi','diagonale-parallelepipedo','piramide','volumi-e-litri'])
 g(box,1,'Le misure interne $a$, $b$ e $h$ di una vasca rettangolare sono in centimetri. Quanti litri contiene quando è piena?|The internal dimensions $a$, $b$ and $h$ of a rectangular tank are in centimetres. How many litres does it hold when full?|Las dimensiones interiores $a$, $b$ y $h$ de un depósito rectangular están en centímetros. ¿Cuántos litros caben cuando está lleno?',
 'a b h','60 40 30;80 50 45;90 40 25;120 50 60;75 40 35;150 80 50;100 45 40','V=',(a,b,h)=>dec(a*b*h/1000)+lit,
 [T`V=100\cdot45\cdot40=180000\,\mathrm{cm}^3`,T`1\,\mathrm{L}=1000\,\mathrm{cm}^3,\quad\frac{180000}{1000}=180`],
 'Moltiplica le tre dimensioni interne. Per passare dai centimetri cubi ai litri dividi il volume per mille.|Multiply the three internal dimensions. Divide the volume in cubic centimetres by one thousand to obtain litres.|Multiplica las tres dimensiones interiores. Divide el volumen en centímetros cúbicos por mil para obtener litros.')
 g(pir,2,'Una piramide a base quadrata ha lato di base $a$ e altezza perpendicolare $h$, entrambi in centimetri. Calcola il volume.|A square pyramid has base side $a$ and perpendicular height $h$, in centimetres. Find the volume.|Una pirámide de base cuadrada tiene lado de la base $a$ y altura perpendicular $h$, en centímetros. Calcula el volumen.',
 'a h','6 12;8 15;9 10;10 18;12 14;15 20','V=',(a,h)=>a*a*h/3+cv)
 const asta=F('Diagonale interna della scatola|Space diagonal of the box|Diagonal interior de la caja',box.linee+';0,0 8,4.5',box.etichette)
 g(asta,3,'In una scatola rettangolare di misure interne $a$, $b$ e $h$ centimetri inserisci un’asta rettilinea di spessore trascurabile. Qual è la massima lunghezza che può avere?|Place a straight rod of negligible thickness in a rectangular box with internal dimensions $a$, $b$ and $h$ centimetres. What is its maximum possible length?|Colocas una varilla recta de grosor despreciable en una caja rectangular de dimensiones interiores $a$, $b$ y $h$ centímetros. ¿Cuál es la longitud máxima posible?',
 'a b h','4 3 12;8 6 24;12 9 20;16 12 21;24 18 16;24 18 40;20 15 60','D=',(a,b,h)=>dec(Math.hypot(a,b,h))+cm,
 [T`d^2=20^2+15^2=625`,T`D^2=625+60^2=4225`,T`D=\sqrt{4225}`],
 'Collega due vertici opposti. Applica Pitagora prima sulla base e poi nel triangolo formato dalla diagonale di base, dall’altezza e dall’asta.|Join opposite vertices. Apply Pythagoras first in the base, then in the triangle formed by the base diagonal, the height and the rod.|Une vértices opuestos. Aplica Pitágoras en la base y después en el triángulo formado por la diagonal de la base, la altura y la varilla.')
 const el=y=>polilinea(t=>[2.4*Math.cos(t),y+0.7*Math.sin(t)],0,2*Math.PI)
 const cil=F('Raggio e altezza del cilindro|Radius and height of a cylinder|Radio y altura del cilindro',
 el(0)+';'+el(4.5)+';-2.4,0 -2.4,4.5;2.4,0 2.4,4.5;0,4.5 2.4,4.5','1.1,4.14,r;2.93,2.25,h')
 const cono=F('Cono circolare retto|Right circular cone|Cono circular recto',
 el(0)+';-2.4,0 0,5 2.4,0;0,5 0,0 2.4,0','1.1,0.33,r;-0.48,1.98,h;1.74,2.75,g')
 const sfera=F('Sfera e cerchio massimo|Sphere and great circle|Esfera y círculo máximo',arc(2.4)+';'+el(0)+';0,0 2.4,0','1,0.33,r')
 parte('rotazione','Cilindro, cono e sfera|Cylinder, cone and sphere|Cilindro, cono y esfera',['solidi-rotondi','rapporto-aree-volumi','metodi-rapidi'])
 g(cil,1,'Un contenitore cilindrico senza coperchio ha raggio $r$ e altezza $h$ in centimetri. Trova l’area di materiale per la base e la parete laterale, senza sovrapposizioni.|An open cylindrical container has radius $r$ and height $h$ in centimetres. Find the area of material for the base and side without overlaps.|Un recipiente cilíndrico sin tapa tiene radio $r$ y altura $h$ en centímetros. Calcula el área de material para la base y la pared lateral sin solapamientos.',
 'r h','3 8;4 12;6 15;7 9;8 20;10 18','S=',(r,h)=>r*(r+2*h)+pi+cq)
 g(cono,2,'Conosci il raggio $r$ e la generatrice $g$ di un cono retto, in centimetri. Trova il volume esatto.|Given the radius $r$ and slant height $g$ of a right cone in centimetres, find the exact volume.|Conoces el radio $r$ y la generatriz $g$ de un cono recto, en centímetros. Calcula el volumen exacto.',
 'r g','3 5;6 10;8 17;9 15;12 13;7 25;5 13','V=',(r,g)=>fr(r*r*Math.sqrt(g*g-r*r),3)+pi+cv,
 [T`h=\sqrt{13^2-5^2}=\sqrt{144}=12`,T`V=\frac13\pi r^2h=\frac{25\cdot12}{3}\pi`],
 'La generatrice è l’ipotenusa del triangolo rettangolo che ha come cateti raggio e altezza. Nel volume usa l’altezza perpendicolare.|The slant height is the hypotenuse of the right triangle whose legs are radius and height. Use the perpendicular height for the volume.|La generatriz es la hipotenusa del triángulo rectángulo de catetos radio y altura. Para el volumen usa la altura perpendicular.')
 g(sfera,3,'Una sfera piena di raggio $R$ centimetri viene fusa in sfere di raggio $r$ centimetri, senza perdite né cambi di densità. Quante sfere ottieni?|A solid sphere of radius $R$ centimetres is melted into spheres of radius $r$ centimetres with no losses or changes in density. How many spheres result?|Una esfera maciza de radio $R$ centímetros se funde para hacer esferas de radio $r$ centímetros sin pérdidas ni cambios de densidad. ¿Cuántas esferas se obtienen?',
 'R r','6 3;12 4;20 5;15 3;24 4;14 2;16 2','N=',(R,r)=>(R/r)**3,
 [T`N\cdot\frac43\pi r^3=\frac43\pi R^3`,T`N=\left(\frac{16}{2}\right)^3=8^3`],
 'Il volume totale si conserva. Semplifica i fattori comuni e porta al cubo il rapporto dei raggi.|The total volume is conserved. Cancel the common factors and cube the ratio of radii.|El volumen total se conserva. Simplifica los factores comunes y eleva al cubo la razón de los radios.')
 const seg=F('Segmento e punto medio|Segment and midpoint|Segmento y punto medio',
 '0,0 6,3;-0.12,0.24 0.12,-0.24;2.88,1.74 3.12,1.26;5.88,3.24 6.12,2.76','-0.56,0,A;2.7,2.15,M;6.56,3,B')
 const retta=F('Intersezione con l’asse orizzontale|Horizontal intercept|Intersección con el eje horizontal',
 '-1.5,0 6,0;0,-2 0,4.5;-1,4 4.5,-1.5','-0.48,4.5,y;6,-0.5,x;3.45,0.6,P')
 parte('coordinate','Punti e rette nel piano|Points and lines in the plane|Puntos y rectas del plano',['distanza-e-punto-medio','retta','metodi-rapidi'])
 const ab=(a,b,c,d)=>dati('A'+p(a,b),'B'+p(c,d))
 s(1,'Trova le coordinate del punto medio del segmento $AB$.|Find the coordinates of the midpoint of segment $AB$.|Halla las coordenadas del punto medio del segmento $AB$.',
 '-5 -1 3 7;-2 -6 8 2;1 4 7 10;-9 0 5 4;2 -7 10 5;-6 -4 0 8;-4 1 6 9',(a,b,c,d)=>[ab(a,b,c,d),'M'+p((a+c)/2,(b+d)/2)],
 [T`x_M=\frac{-4+6}2=1`,T`y_M=\frac{1+9}2=5`],
 'Fai la media delle due ascisse e poi delle due ordinate. Dal punto medio i due estremi distano cinque unità in orizzontale e quattro in verticale.|Average the two horizontal coordinates and then the two vertical coordinates. Each endpoint is five units horizontally and four vertically from the midpoint.|Calcula la media de las abscisas y luego la de las ordenadas. Cada extremo está a cinco unidades horizontales y cuatro verticales del punto medio.',seg)
 s(2,'Nel piano cartesiano ortonormale calcola la distanza fra i punti $A$ e $B$.|Calculate the distance between points $A$ and $B$ in an orthonormal coordinate system.|Calcula la distancia entre los puntos $A$ y $B$ en un sistema cartesiano ortonormal.',
 '-3 -4 1 -1;-6 2 2 8;-7 -2 5 3;1 -5 16 3;-8 -6 8 6;2 -1 26 6',(a,b,c,d)=>[ab(a,b,c,d),'AB='+dec(Math.hypot(a-c,b-d))],null,null,seg)
 s(3,'Trova il punto $P$ in cui la retta per $A$ e $B$ incontra l’asse delle ascisse.|Find the point $P$ where the line through $A$ and $B$ meets the horizontal axis.|Halla el punto $P$ donde la recta que pasa por $A$ y $B$ corta el eje de abscisas.',
 '-2 9 3 -6;-3 8 5 -8;1 6 6 -4;2 7 8 -2;-4 10 3 -4;2 9 7 -6;-1 8 5 -4',(a,b,c,d)=>[ab(a,b,c,d),'P'+p(fr(a*d-b*c,d-b),0)],
 [T`m=\frac{-4-8}{5-(-1)}=-2`,T`y-8=-2(x+1)\quad\Rightarrow\quad y=-2x+6`,T`y=0\quad\Rightarrow\quad 2x=6`],
 'Calcola la pendenza con lo stesso ordine per entrambe le differenze. Imponi ordinata nulla per ottenere il punto dell’asse orizzontale.|Use the same order in both differences to find the slope. Set the vertical coordinate to zero to find the horizontal intercept.|Usa el mismo orden en las dos diferencias para calcular la pendiente. Iguala la ordenada a cero para hallar el corte con el eje horizontal.',retta)
}
