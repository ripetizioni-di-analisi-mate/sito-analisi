import {geometria} from '../../figure-scuola.mjs'
export default function(b) {
 const {parte}=b,{figura:F,serie}=geometria(b),T=String.raw
 function s(fig,l,t,...dati){
   const unita=['Lunghezze in cm e aree in cm². ','Lengths in cm and areas in cm². ','Longitudes en cm y áreas en cm². ']
   serie(fig,l,t.split('|').map((v,i)=>unita[i]+v),...dati)
 }
 const sim=F('Triangoli simili in ordine di corrispondenza|Similar triangles in corresponding order|Triángulos semejantes en orden de correspondencia','0,0 3,0 1.1,2.1 0,0;4.8,0 9.3,0 6.45,3.15 4.8,0','0,-0.6,A;3,-0.6,B;1.1,2.45,C;4.8,-0.6,D;9.3,-0.6,E;6.45,3.48,F',{poligoni:'0,0 3,0 1.1,2.1;4.8,0 9.3,0 6.45,3.15'})
 parte('rapporto','Rapporto di similitudine e lati omologhi|Scale factor and corresponding sides|Razón de semejanza y lados homólogos',['rapporto','proporzioni','criteri'])
 s(sim,1,T`I triangoli ABC e DEF sono simili nell’ordine scritto. Calcolare il rapporto $k$ dal primo al secondo.|Triangles ABC and DEF are similar in the stated order. Find the scale factor $k$ from the first to the second.|Los triángulos ABC y DEF son semejantes en el orden indicado. Hallar la razón $k$ del primero al segundo.`,
  'AB DE','6 15;10 12;16 20;12 21;9 27;24 18','nk',(a,d)=>d/a)
 s(sim,2,'ABC e DEF sono simili in questo ordine. Ricavare EF dai tre lati dati.|ABC and DEF are similar in that order. Find EF from the three given sides.|ABC y DEF son semejantes en ese orden. Hallar EF a partir de los tres lados dados.',
  'AB DE BC','8 14 12;15 21 10;9 24 6;20 16 15;11 22 17;25 35 13;12 18 14','lEF',(a,z,x)=>z*x/a,
  [T`\frac{EF}{BC}=\frac{DE}{AB}`,T`k=\frac{@2}{@1}`,T`EF=14\cdot\frac32`,T`21\cdot12=18\cdot14`],
  'B corrisponde a E e C a F. Il lato BC deve quindi essere moltiplicato per lo stesso fattore che porta AB in DE.|B corresponds to E and C to F. Multiply BC by the same factor that maps AB to DE.|B corresponde a E y C a F. El lado BC se multiplica por el mismo factor que transforma AB en DE.')
 s(sim,2,T`I due triangoli hanno gli angoli in A e D uguali e quelli in B ed E uguali. Trovare AC conoscendo AB, DE e DF.|The two triangles have equal angles at A and D and equal angles at B and E. Find AC given AB, DE and DF.|Los dos triángulos tienen iguales los ángulos en A y D y los de B y E. Hallar AC dados AB, DE y DF.`,
  'AB DE DF','10 18 27;8 16 15;12 20 25;15 24 32;16 28 21;18 30 35','lAC',(x,y,z)=>x*z/y)
 s(sim,3,T`Si ha $ABC\sim DEF$. Il lato DE è più lungo di AB di $d$ e il rapporto dal primo triangolo al secondo è $k$. Trovare AB e DE.|Given $ABC\sim DEF$, side DE exceeds AB by $d$ and the scale factor from the first triangle to the second is $k$. Find AB and DE.|Se cumple $ABC\sim DEF$. El lado DE supera a AB en $d$ y la razón del primer triángulo al segundo es $k$. Hallar AB y DE.`,
  'd k','6 1.4;10 1.5;12 1.8;8 1.25;15 2.5;18 1.6;14 1.7','lAB lDE',(d,k)=>[d/(k-1),k*d/(k-1)],
  [T`DE=k\cdot AB`,T`DE-AB=14`,T`(1{,}7-1)AB=14`,T`AB=\frac{14}{0{,}7}=20,\quad DE=20+14`],
  'L’aumento è la parte di rapporto che supera uno, moltiplicata per AB. Il quoziente fra 34 e 20 restituisce il fattore dato.|The increase is the amount by which the scale factor exceeds one, times AB. Dividing 34 by 20 recovers the given factor.|El aumento es el exceso de la razón sobre uno multiplicado por AB. El cociente entre 34 y 20 devuelve el factor dado.')

 const fasc=F('Tre parallele e due trasversali|Three parallel lines and two transversals|Tres paralelas y dos transversales','0,4 9,4;0,2.4 9,2.4;0,0 9,0;3.5,5 0.5,-1;5.5,5 8.5,-1','2.48,4.27,A;1.66,2.61,B;0.52,0.26,C;6.55,4.26,D;7.33,2.66,E;8.56,0.25,F',{punti:'3,4;2.2,2.4;1,0;6,4;6.8,2.4;8,0'})
 parte('talete','Parallele tagliate da due trasversali|Parallel lines cut by two transversals|Paralelas cortadas por dos transversales',['talete','proporzioni'])
 s(fasc,1,T`Le rette AD, BE e CF sono parallele. Da AB, BC e DE ricavare EF.|Lines AD, BE and CF are parallel. Find EF given AB, BC and DE.|Las rectas AD, BE y CF son paralelas. A partir de AB, BC y DE hallar EF.`,
  'AB BC DE','4 7 12;6 9 10;8 12 14;9 15 12;5 11 15;12 16 21;8 14 12','lEF',(a,b,d)=>b*d/a,
  [T`\frac{AB}{BC}=\frac{DE}{EF}`,T`8EF=14\cdot12`,T`EF=\frac{168}8`,T`\frac8{14}=\frac{12}{21}=\frac47`],
  'I segmenti AB e DE sono compresi fra le stesse due parallele. La proporzione di Talete accoppia nello stesso ordine anche BC ed EF.|AB and DE lie between the same two parallel lines. The intercept theorem also matches BC with EF in the same order.|AB y DE están comprendidos entre las mismas dos paralelas. La proporción de Tales empareja en el mismo orden BC y EF.')
 s(fasc,2,T`Con $AD\parallel BE\parallel CF$, calcolare DE dai segmenti indicati.|Given $AD\parallel BE\parallel CF$, find DE from the indicated segments.|Con $AD\parallel BE\parallel CF$, calcular DE a partir de los segmentos indicados.`,
  'AB AC DF','4 12 21;6 15 35;9 18 24;5 16 32;7 20 40;10 22 33','lDE',(a,c,d)=>a*d/c)
 s(fasc,2,T`Le rette AD, BE e CF sono parallele. Calcolare AC conoscendo AB, DE ed EF.|Lines AD, BE and CF are parallel. Find AC given AB, DE and EF.|Las rectas AD, BE y CF son paralelas. Hallar AC con AB, DE y EF.`,
  'AB DE EF','6 8 12;9 6 14;14 7 16;8 4 9;18 12 20;12 9 15','lAC',(a,d,f)=>a*(d+f)/d)
 s(fasc,3,T`Le tre rette AD, BE e CF sono parallele. Si conoscono AB, BC e la differenza $d=EF-DE$. Trovare DE ed EF.|Lines AD, BE and CF are parallel. Given AB, BC and the difference $d=EF-DE$, find DE and EF.|Las rectas AD, BE y CF son paralelas. Se conocen AB, BC y la diferencia $d=EF-DE$. Hallar DE y EF.`,
  'AB BC d','4 7 9;5 9 10;12 18 15;6 8 7;9 13 6;8 14 18;7 12 15','lDE lEF',(a,b,d)=>[a*d/(b-a),b*d/(b-a)],
  [T`\frac{DE}{EF}=\frac7{12}`,T`DE=7x,\quad EF=12x`,T`(12-7)x=15,\quad x=3`,T`DE=7\cdot3,\quad EF=12\cdot3`],
  'La differenza fra i due segmenti contiene cinque parti uguali. Ogni parte misura tre centimetri. Il rapporto finale resta sette a dodici.|The difference contains five equal parts. Each is three centimeters long. The final ratio remains seven to twelve.|La diferencia contiene cinco partes iguales. Cada parte mide tres centímetros. La razón final sigue siendo de siete a doce.')

 const para=F('DE parallelo alla base BC|DE parallel to base BC|DE paralela a la base BC','0,0 8,0 3,5 0,0;1.5,2.5 5.5,2.5','3,5.3,A;0,-0.52,B;8,-0.52,C;1.03,2.47,D;5.97,2.5,E',{poligoni:'3,5 1.5,2.5 5.5,2.5'})
 parte('annidati','Una parallela alla base del triangolo|A parallel to the base of a triangle|Una paralela a la base del triángulo',['parallela','criteri','talete'])
 s(para,1,T`Si ha $DE\parallel BC$. Calcolare la lunghezza DE.|Given $DE\parallel BC$, find the length DE.|Se cumple $DE\parallel BC$. Calcular la longitud DE.`,
  'AD AB BC','5 12 18;8 20 25;12 18 24;6 21 28;9 24 32;10 16 20','lDE',(d,a,x)=>d*x/a)
 s(para,2,T`Con $DE\parallel BC$ trovare AE a partire dai due tratti del lato AB e dal lato AC.|Given $DE\parallel BC$, find AE from both parts of AB and side AC.|Con $DE\parallel BC$, hallar AE a partir de los dos segmentos de AB y del lado AC.`,
  'AD DB AC','7 8 30;8 4 21;5 11 24;12 6 27;9 11 25;6 10 28;9 6 20','lAE',(d,x,a)=>a*d/(d+x),
  [T`AB=@1+@2`,T`\frac{AE}{AC}=\frac{AD}{AB}`,T`AE=20\cdot\frac9{15}`,T`\frac{12}{20}=\frac9{15}`],
  'Il rapporto richiesto confronta il triangolo piccolo con quello intero. Al denominatore serve quindi la somma dei due tratti del lato AB.|Compare the smaller triangle to the whole one. The denominator therefore uses the sum of both parts of AB.|La razón compara el triángulo pequeño con el completo. El denominador usa por tanto la suma de los dos tramos de AB.')
 s(para,2,T`Nel triangolo ABC si ha $DE\parallel BC$. Ricavare EC dal lato AC e dalle due basi.|In triangle ABC, $DE\parallel BC$. Find EC from AC and the two bases.|En el triángulo ABC se cumple $DE\parallel BC$. Hallar EC a partir del lado AC y las dos bases.`,
  'AC DE BC','20 6 15;27 8 18;32 9 24;18 5 12;24 12 16;14 6 21','lEC',(a,d,x)=>a*(x-d)/x)
 s(para,3,T`Da $DE\parallel BC$, DB e le due basi ricavare AD e AB.|Given $DE\parallel BC$, DB and both bases, find AD and AB.|Con $DE\parallel BC$, DB y las dos bases, hallar AD y AB.`,
  'DB DE BC','10 12 20;9 6 15;12 10 18;7 8 12;15 11 26;8 9 21;12 8 20','lAD lAB',(x,d,u)=>[x*d/(u-d),x*u/(u-d)],
  [T`\frac{AD}{AD+12}=\frac8{20}`,T`20AD=8AD+96`,T`AD=\frac{96}{12}`,T`AB=8+12`],
  'Il lato intero comprende il tratto incognito e i dodici centimetri di DB. Sostituendo la somma nella proporzione si ottiene un’equazione di primo grado.|The full side includes the unknown segment and the twelve centimeters of DB. Substituting their sum into the proportion gives a linear equation.|El lado entero contiene el tramo desconocido y los doce centímetros de DB. Al sustituir la suma en la proporción se obtiene una ecuación de primer grado.')


 const eu=F('Triangolo rettangolo con altezza AH|Right triangle with altitude AH|Triángulo rectángulo con altura AH','0,0 10,0 3.6,4.8 0,0;3.6,0.45 4.05,0.45 4.05,0;3.33,4.44 3.69,4.17 3.96,4.53','0,-0.6,B;10,-0.6,C;3.6,5.14,A;3.6,-0.6,H',{tratteggi:'3.6,0 3.6,4.8',poligoni:'0,0 3.6,0 3.6,4.8'})
 parte('perimetri','Lunghezze corrispondenti e proiezioni|Corresponding lengths and projections|Longitudes correspondientes y proyecciones',['perimetri','proiezioni'])
 s(sim,1,T`Da ABC a DEF il rapporto di similitudine è $k$. Trovare il perimetro di DEF dal perimetro di ABC.|The scale factor from ABC to DEF is $k$. Find the perimeter of DEF given that of ABC.|La razón de semejanza de ABC a DEF es $k$. Hallar el perímetro de DEF a partir del de ABC.`,
  'P_{ABC} k','18 1.5;24 2.5;45 1.2;60 0.8;72 1.75;84 0.75','lP_{DEF}',(p,k)=>p*k)
 s(sim,2,T`ABC e DEF sono simili. Noti i perimetri e l’altezza $h_C$ relativa ad AB, trovare l’altezza relativa a DE.|ABC and DEF are similar. Given the perimeters and altitude $h_C$ to AB, find the altitude to DE.|ABC y DEF son semejantes. Conocidos los perímetros y la altura $h_C$ sobre AB, hallar la altura sobre DE.`,
  'P_{ABC} P_{DEF} h_C','48 60 12;32 56 8;45 75 9;70 49 15;80 64 16;42 63 12;50 70 10','lh_F',(x,y,h)=>h*y/x,
  [T`k=\frac{@2}{@1}`,T`\frac{h_F}{h_C}=\frac75`,T`h_F=10\cdot\frac75`,T`\frac{14}{10}=\frac{70}{50}`],
  'Perimetri e altezze corrispondenti cambiano con lo stesso rapporto. Si confrontano in entrambi i casi le misure del secondo triangolo con quelle del primo.|Perimeters and corresponding altitudes change by the same factor. In both ratios put the second triangle’s length over the first triangle’s.|Los perímetros y las alturas correspondientes cambian con la misma razón. En ambos casos se divide la medida del segundo triángulo por la del primero.')
 s(eu,2,T`ABC è rettangolo in A. Dato il rapporto $k$ fra AB e AC, trovare il rapporto fra BH e HC.|ABC is right-angled at A. Given the ratio $k$ of AB to AC, find the ratio of BH to HC.|ABC es rectángulo en A. Dada la razón $k$ de AB a AC, hallar la razón de BH a HC.`,
  'k','0.3;0.4;0.5;0.6;0.7;0.8',T`n\frac{BH}{HC}`,k=>k*k)
 s(eu,3,T`Nel triangolo rettangolo in A si ha $AB:AC=u:v$. Dall’ipotenusa ricavare le due proiezioni.|In a triangle right-angled at A, $AB:AC=u:v$. Use the hypotenuse to find both projections.|En un triángulo rectángulo en A se cumple $AB:AC=u:v$. Con la hipotenusa hallar ambas proyecciones.`,
  'u v BC','2 3 26;3 4 50;1 2 35;3 5 68;4 7 65;5 6 122;2 5 58','lBH lHC',(u,v,c)=>[c*u*u/(u*u+v*v),c*v*v/(u*u+v*v)],
  [T`\frac{BH}{HC}=\frac{AB^2}{AC^2}=\frac4{25}`,T`BH+HC=58,\quad4+25=29`,T`x=\frac{58}{29}=2`,T`BH=4\cdot2,\quad HC=25\cdot2`],
  'Dividendo le due uguaglianze del primo teorema di Euclide si elimina l’ipotenusa. Le proiezioni stanno fra loro come i quadrati dei cateti.|Divide the two projection formulas to cancel the hypotenuse. The projections are in the same ratio as the squares of the legs.|Al dividir las dos igualdades del teorema del cateto se elimina la hipotenusa. Las proyecciones guardan la misma razón que los cuadrados de los catetos.')

 parte('aree','Rapporti di aree e parte rimanente|Area ratios and remaining area|Razones de áreas y parte restante',['aree','parallela','perimetri'])
 s(sim,1,T`I due triangoli sono simili con rapporto $k$ da ABC a DEF. Calcolare l’area di DEF.|The triangles are similar with scale factor $k$ from ABC to DEF. Find the area of DEF.|Los triángulos son semejantes con razón $k$ de ABC a DEF. Calcular el área de DEF.`,
  'A_{ABC} k','15 2;40 1.5;64 0.75;54 0.5;25 1.2;24 2.5;32 1.25','sA_{DEF}',(x,k)=>x*k*k,
  [T`\frac{A_{DEF}}{A_{ABC}}=k^2`,T`A_{DEF}=@1\cdot @2^2`,T`A_{DEF}=32\cdot\frac{25}{16}`],
  'Sia la base sia l’altezza si moltiplicano per il rapporto di similitudine. Nel prodotto compare quindi il quadrato del rapporto.|Both base and altitude are multiplied by the scale factor. Their product therefore uses the square of this factor.|Tanto la base como la altura se multiplican por la razón de semejanza. En el producto aparece el cuadrado de la razón.')
 s(sim,2,T`ABC e DEF sono simili. Dalle aree e dal lato AB calcolare DE.|ABC and DEF are similar. Use their areas and side AB to find DE.|ABC y DEF son semejantes. Calcular DE a partir de las áreas y del lado AB.`,
  'A_{ABC} A_{DEF} AB','36 81 12;40 90 14;25 100 8;80 45 12;32 50 10;27 75 9','lDE',(a,b,c)=>c*Math.sqrt(b/a))
 s(para,2,T`Si ha $DE\parallel BC$. L’area del triangolo ABC è $S$. Trovare l’area del trapezio DBCE.|Given $DE\parallel BC$, triangle ABC has area $S$. Find the area of trapezoid DBCE.|Se cumple $DE\parallel BC$. El triángulo ABC tiene área $S$. Hallar el área del trapecio DBCE.`,
  'S DE BC','100 6 10;72 8 12;90 4 10;128 9 12;96 7 14;150 12 20','sA_{DBCE}',(a,d,u)=>a*(1-(d/u)**2))
 s(para,3,T`La parallela DE alla base BC lascia il trapezio DBCE di area $T$. Ricavare le aree di ABC e ADE.|The line DE parallel to base BC leaves trapezoid DBCE of area $T$. Recover the areas of ABC and ADE.|La paralela DE a la base BC deja el trapecio DBCE de área $T$. Hallar las áreas de ABC y ADE.`,
  'T DE BC','48 6 12;45 8 12;64 9 15;56 12 16;84 8 20;96 3 15;75 9 18','sA_{ABC} sA_{ADE}',(a,d,u)=>{const x=a/(1-(d/u)**2);return [x,x-a]},
  [T`k=\frac9{18}=\frac12,\quad k^2=\frac14`,T`75=\left(1-\frac14\right)A_{ABC}`,T`A_{ABC}=75\cdot\frac43`,T`A_{ADE}=100-75`],
  'Il triangolo piccolo occupa un quarto dell’area totale. I 75 centimetri quadrati del trapezio corrispondono ai tre quarti rimanenti.|The small triangle occupies one quarter of the total area. The trapezoid’s 75 square centimeters account for the remaining three quarters.|El triángulo pequeño ocupa un cuarto del área total. Los 75 centímetros cuadrados del trapecio corresponden a los otros tres cuartos.')


 const mappa=F('Dimensioni sulla pianta|Dimensions on the plan|Dimensiones en el plano','0,0 7,0 7,4 0,4 0,0','3.5,-0.5,a;-0.38,1.9,b',{poligoni:'0,0 7,0 7,4 0,4'})
 const ombre=F('Ombre parallele sul piano orizzontale|Parallel shadows on level ground|Sombras paralelas sobre terreno horizontal','0,0 10,0;0,2 0,0;4,4 4,0;0,0.3 0.3,0.3 0.3,0;4,0.3 4.3,0.3 4.3,0','-0.44,0.89,h;1.5,-0.55,s;3.54,2.1,H;7,-0.57,S',{tratteggi:'0,2 3,0;4,4 10,0'})
 parte('scale','Piante, ombre e misure indirette|Plans, shadows and indirect measurements|Planos, sombras y medidas indirectas',['scale','criteri','aree'])
 serie(mappa,1,T`Sulla pianta in scala $1:k$, il lato $a$ è misurato in centimetri. Trovare la lunghezza reale in metri.|On a plan at scale $1:k$, side $a$ is measured in centimeters. Find its actual length in meters.|En un plano a escala $1:k$, el lado $a$ se mide en centímetros. Hallar su longitud real en metros.`,
  'a k','6.2 150;4.8 250;12 75;9.2 50;14 120;3.6 200','mL',(a,k)=>a*k/100)
 serie(mappa,2,T`In scala $1:k$ un giardino rettangolare ha lati $a,b$ centimetri sulla pianta. Calcolare l’area reale in metri quadrati.|At scale $1:k$ a rectangular garden measures $a,b$ centimeters on the plan. Find its actual area in square meters.|A escala $1:k$ un jardín rectangular mide $a,b$ centímetros en el plano. Calcular el área real en metros cuadrados.`,
  'k a b','150 8 4;250 6 4;50 15 9;200 5.5 4;125 12 8;300 4 2.5;200 7 4.5','qA',(k,a,b)=>a*b*(k/100)**2,
  [T`L=\frac{7\cdot200}{100}=14\,\mathrm m`,T`W=\frac{4{,}5\cdot200}{100}=9\,\mathrm m`,T`A=14\cdot9\,\mathrm m^2`,T`7\cdot4{,}5\cdot2^2=126`],
  'Ogni centimetro della pianta corrisponde a due metri reali. Si convertono entrambi i lati prima di moltiplicarli. Il fattore due entra due volte nel calcolo dell’area.|Each plan centimeter corresponds to two actual meters. Convert both sides before multiplying them. The factor two enters twice in the area calculation.|Cada centímetro del plano corresponde a dos metros reales. Se convierten ambos lados antes de multiplicarlos. El factor dos interviene dos veces en el cálculo del área.')
 serie(ombre,2,T`Un’asta di altezza $h$ e un palo proiettano nello stesso momento ombre lunghe $s$ e $S$ su un piano orizzontale. Sono entrambi verticali. Calcolare l’altezza del palo in metri. Tutti i dati sono in metri.|A rod of height $h$ and a pole cast shadows of lengths $s$ and $S$ at the same time on level ground. Both are vertical. Find the pole height in meters. All data are in meters.|Una vara de altura $h$ y un poste proyectan al mismo tiempo sombras de longitudes $s$ y $S$ en terreno horizontal. Ambos son verticales. Hallar la altura del poste en metros. Todos los datos están en metros.`,
  'h s S','1.2 0.8 6;1.8 1.5 8;1.5 2 14;2 3 12;1.6 2.4 15;1.4 0.7 5','mH',(h,s,S)=>h*S/s)
 serie(ombre,3,T`Due aste verticali sullo stesso piano orizzontale, misurate nello stesso istante, hanno ombre $s<S$. L’asta maggiore supera la minore di $d$ metri. Dalle lunghezze in metri trovare le due altezze.|Two vertical rods on level ground have simultaneous shadow lengths $s<S$. The taller rod exceeds the shorter by $d$ meters. Use lengths in meters to find both heights.|Dos varas verticales en el mismo plano horizontal tienen sombras simultáneas $s<S$. La vara mayor supera a la menor en $d$ metros. Con las longitudes en metros, hallar las dos alturas.`,
  's S d','1.5 6 3.6;2 5 4.5;1.8 5.4 4;1 4 5.1;2.5 7.5 6;3 7 2;1.2 4.8 4.5','mh mH',(s,S,d)=>[s*d/(S-s),S*d/(S-s)],
  [T`\frac{H}{h}=\frac{4{,}8}{1{,}2}=4`,T`H-h=4{,}5`,T`3h=4{,}5,\quad h=1{,}5`,T`H=4\cdot1{,}5`,T`6-1{,}5=4{,}5`],
  'I raggi solari formano angoli uguali con il terreno. Per similitudine il rapporto delle altezze è quello delle ombre. La differenza fra le altezze vale tre volte la minore.|Sun rays form equal angles with the ground. By similarity, the heights and shadows have the same ratio. The height difference is three times the smaller height.|Los rayos solares forman ángulos iguales con el suelo. Por semejanza, las alturas y las sombras guardan la misma razón. La diferencia de alturas es el triple de la menor.')
}
