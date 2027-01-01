import {fisica} from '../../fisica-scuola.mjs'

export default function(b){
 const {parte,F,num,s,misure,righe}=fisica(b),T=String.raw
 const fig=(tit,{linee='',etichette='',...extra})=>b.schema(F(tit,linee,etichette,extra))
 
 function serie(l,t,campi,casi,uscita,calcolo,formula,legge,nota){
  const nomi=campi.split(' ').map(c=>c.split(':')[0])
  const [q,u]=uscita.split(':')
  const dati=casi.split(';').map(r=>r.split(' ').map(Number))
  const valori=dati.at(-1)
  const lett=q+'='+formula.replaceAll('9{,}81','g').replace(/@(\d)/g,(_,n)=>nomi[n-1])
  const numeri=formula.replace(/@(\d)/g,(_,n)=>valori[n-1]<0?'('+num(valori[n-1])+')':num(valori[n-1]))
  const sost=q+'='+T`\left(${numeri}\right)`+(u==='%'?T`\,\%`:u?T`\,\mathrm{${u}}`:'')
  s(l,t,dati,(...z)=>{
   const r=misure(uscita,calcolo(...z))
   const esempio=z.every((x,j)=>x===valori[j])&&Boolean(nota)
   return [misure(campi,...z),esempio?r:righe(lett,r)]
  },nota?[...[legge].flat(),lett,sost]:null,nota)
 }

 parte('frecce','Frecce, scale e segni|Arrows, scales and signs|Flechas, escalas y signos',['scalari-e-vettori','modulo-direzione-verso','componente-su-un-asse'])
 fig('Freccia lunga L sul foglio|Arrow of length L on paper|Flecha de longitud L en el papel',{frecce:'0,1,6,1',etichette:'3,1.55,L',tratteggi:'0,0.2 0,1;6,0.2 6,1'})
 serie(1,T`Sulla pianta un centimetro rappresenta $k$ metri. Quale distanza rappresenta una freccia lunga $L$?|On a plan one centimetre stands for $k$ metres. What distance does an arrow of length $L$ represent?|En un plano un centímetro representa $k$ metros. ¿Qué distancia representa una flecha de longitud $L$?`,
 'k:m/cm L:cm','3 5.5;4 2.8;1.5 6;2.5 7.2;8 3.25;12 1.8','d:m',(k,l)=>k*l,T`@1\cdot @2`)
 fig('Forza diretta a sinistra|Force pointing left|Fuerza hacia la izquierda',{frecce:'6,1,1,1;0,-0.5,7,-0.5',etichette:'3.5,1.5,F;7.2,-0.05,x'})
 serie(2,T`Disegna una forza di modulo $F$ verso sinistra. Un centimetro rappresenta $k$ newton. Quanto misura la freccia sul foglio?|Draw a force of magnitude $F$ pointing left. One centimetre represents $k$ newtons. How long is the arrow on paper?|Dibuja una fuerza de módulo $F$ hacia la izquierda. Un centímetro representa $k$ newtons. ¿Cuánto mide la flecha en el papel?`,
 'F:N k:N/cm','16 5;22 4;27 6;33 10;13.5 3;8.4 2;21 4','L:cm',(f,k)=>f/k,T`\dfrac{@1}{@2}`,
 [T`1\,\mathrm{cm}\longrightarrow4\,\mathrm N`,T`5\,\mathrm{cm}\longrightarrow20\,\mathrm N`],
 T`Cinque centimetri coprono venti newton. Per il newton rimasto serve un quarto di centimetro. La lunghezza è positiva anche quando la freccia punta a sinistra. Moltiplicandola per quattro ritrovi 21 newton.|Five centimetres cover twenty newtons. The remaining newton takes a quarter of a centimetre. Length is positive even when the arrow points left. Multiplying it by four gives 21 newtons again.|Cinco centímetros representan veinte newtons. Para el newton restante hace falta un cuarto de centímetro. La longitud es positiva aunque la flecha apunte a la izquierda. Al multiplicarla por cuatro recuperas 21 newtons.`)
 serie(2,T`L’asse verticale è positivo verso l’alto. Una cassetta scende verticalmente di $d$. Trova la componente con segno dello spostamento.|The vertical axis points upwards. A crate moves straight down a distance $d$. Find the signed displacement component.|El eje vertical es positivo hacia arriba. Una caja baja verticalmente una distancia $d$. Halla la componente con signo del desplazamiento.`,
 'd:m','1.75;3.4;0.85;6.25;4.8;2.05','s_y:m',d=>-d,T`-@1`)
 fig('Scala della freccia di riferimento e verso di B|Scale of the reference arrow and direction of B|Escala de la flecha de referencia y sentido de B',{frecce:'1,2,5,2;6,0,0,0',etichette:'3,2.5,A;3,0.5,B'})
 serie(3,T`La freccia di una forza di modulo $A$ misura $a$. Una seconda freccia lunga $b$ punta a sinistra nella stessa scala. Con destra positiva trova la componente $B_x$.|The arrow of a force of magnitude $A$ has length $a$. A second arrow of length $b$ points left on the same scale. Take right as positive and find $B_x$.|La flecha de una fuerza de módulo $A$ mide $a$. Otra flecha de longitud $b$ apunta a la izquierda en la misma escala. Con sentido positivo a la derecha halla $B_x$.`,
 'A:N a:cm b:cm','12 3 2.5;15 5 4;24 4 3.5;32 8 5.5;10 2.5 4.5;27 4.5 6;18 4 6','B_x:N',(f,a,c)=>-f*c/a,T`-\dfrac{@1}{@2}\cdot @3`,
 [T`18\div4=4{,}5\,\mathrm{N/cm}`,T`4{,}5\cdot6=27\,\mathrm N`],
 T`Trova i newton per centimetro dividendo per la prima lunghezza. Moltiplica per la seconda e assegna il segno meno perché la freccia punta a sinistra. Una freccia lunga una volta e mezza rappresenta una forza di modulo una volta e mezza maggiore.|Divide by the first length to find newtons per centimetre. Multiply by the second and use a minus sign because the arrow points left. An arrow one and a half times as long represents one and a half times the force magnitude.|Divide por la primera longitud para obtener los newtons por centímetro. Multiplica por la segunda y asigna signo negativo porque la flecha apunta a la izquierda. Una longitud una vez y media mayor corresponde a un módulo una vez y media mayor.`)

 parte('allineati','Forze lungo una retta|Forces along a line|Fuerzas sobre una recta',['forza','somma-collineare','componente-su-un-asse'])
 serie(1,T`Due persone tirano un carrello verso destra con forze orizzontali di moduli $A$ e $B$. Trova il modulo della loro somma.|Two people pull a trolley to the right with horizontal forces of magnitudes $A$ and $B$. Find the magnitude of their sum.|Dos personas tiran de un carro hacia la derecha con fuerzas horizontales de módulos $A$ y $B$. Halla el módulo de la suma.`,
 'A:N B:N','19 23;35 21;42 16;8.5 9;13.5 24.5;31 22.5','R:N',(a,c)=>a+c,T`@1+@2`)
 const opposte=()=>fig('A verso destra e B verso sinistra|A points right and B left|A hacia la derecha y B hacia la izquierda',{poligoni:'-0.8,-0.7 0.8,-0.7 0.8,0.7 -0.8,0.7',frecce:'0.8,0,4,0;-0.8,0,-4,0',etichette:'2.5,0.5,A;-2.5,0.5,B'})
 opposte()
 serie(2,T`Su una cassa agiscono orizzontalmente una forza $A$ a destra e una $B$ a sinistra. I dati sono moduli. Con destra positiva trova la componente della somma.|A crate feels horizontal forces $A$ to the right and $B$ to the left. The data are magnitudes. Taking right as positive find the component of the sum.|Sobre una caja actúan fuerzas horizontales $A$ a la derecha y $B$ a la izquierda. Los datos son módulos. Con sentido positivo a la derecha halla la componente de la suma.`,
 'A:N B:N','21 34;50 28;16 16;32.5 18;14 21.5;7.5 7;26 39','R_x:N',(a,c)=>a-c,T`@1-@2`,
 [T`A_x=26\,\mathrm N,\qquad B_x=-39\,\mathrm N`,T`R_x=A_x+B_x`],
 T`Il tiro verso sinistra entra nella somma con segno negativo. Trentanove supera ventisei di tredici. Il segno del risultato conferma che prevale la forza verso sinistra.|The leftward pull enters the sum with a minus sign. Thirty-nine exceeds twenty-six by thirteen. The sign of the answer confirms that the leftward pull is stronger.|El tirón hacia la izquierda entra en la suma con signo negativo. Treinta y nueve supera a veintiséis en trece. El signo del resultado confirma que predomina la fuerza hacia la izquierda.`)
 serie(2,T`Due forze verticali hanno componenti con segno $A_y$ e $B_y$. Quanto vale il modulo della loro somma?|Two vertical forces have signed components $A_y$ and $B_y$. Find the magnitude of their sum.|Dos fuerzas verticales tienen componentes con signo $A_y$ y $B_y$. Halla el módulo de su suma.`,
 'A_y:N B_y:N','-12 -17;24 -31;-16 9;28 -28;14.5 6;-7 11.5','R:N',(a,c)=>Math.abs(a+c),T`\lvert @1+@2\rvert`)
 opposte()
 serie(3,T`Una corda tira a destra con modulo $A$. Vuoi una risultante orizzontale di componente $R_x$ con destra positiva. Trova il modulo della trazione $B$ verso sinistra. Non agiscono altre forze orizzontali.|A rope pulls right with magnitude $A$. The required horizontal component is $R_x$, taking right as positive. Find the magnitude of the leftward pull $B$. There are no other horizontal forces.|Una cuerda tira a la derecha con módulo $A$. Se desea una resultante horizontal de componente $R_x$ con la derecha positiva. Halla el módulo del tirón $B$ hacia la izquierda. No hay otras fuerzas horizontales.`,
 'A:N R_x:N','36 11;17 -12;20 0;42 19;26.5 -4;33 -12.5;31 -8','B:N',(a,c)=>a-c,T`@1-@2`,
 [T`31-B=-8`,T`31=-8+B`],
 T`La forza a sinistra compare con il segno meno. Per avere otto newton verso sinistra deve superare la forza a destra di otto newton. La verifica è $31-39=-8$.|The leftward force enters with a minus sign. To leave eight newtons to the left it must exceed the rightward force by eight newtons. The check is $31-39=-8$.|La fuerza hacia la izquierda lleva signo negativo. Para que queden ocho newtons hacia la izquierda debe superar a la otra en ocho. La comprobación es $31-39=-8$.`)


 parte('angolo-retto','Spostamenti ad angolo retto|Displacements at right angles|Desplazamientos en ángulo recto',['somma-punta-coda','somma-perpendicolare'])
 const passi=()=>fig('Due tratti perpendicolari e la diagonale|Two perpendicular legs and the diagonal|Dos tramos perpendiculares y la diagonal',{frecce:'0,0,6,0;6,0,6,4;0,0,6,4',linee:'5.5,0 5.5,0.5 6,0.5',etichette:'3,-0.5,a;6.5,2,b;2.5,2.5,R'})
 passi()
 serie(1,T`Cammini per $a$ verso est e per $b$ verso nord. Quanto è lungo il percorso seguito sui due lati?|Walk $a$ east then $b$ north. Find the length walked along the two sides.|Caminas $a$ hacia el este y luego $b$ hacia el norte. ¿Cuánto mide el recorrido por los dos lados?`,
 'a:m b:m','7 12;16 23;9.5 4;14 12;24 32;27 36','s:m',(a,c)=>a+c,T`@1+@2`)
 passi()
 serie(2,T`Percorri un tratto $a$ verso est e un tratto $b$ verso nord. Trova la distanza in linea retta dalla partenza.|Move a distance $a$ east and then $b$ north. Find the straight-line distance from the start.|Recorres $a$ hacia el este y luego $b$ hacia el norte. Halla la distancia en línea recta desde el inicio.`,
 'a:m b:m','9 12;12 16;20 15;24 7;8 15;21 28;12 5','R:m',(a,c)=>Math.hypot(a,c),T`\sqrt{@1^2+@2^2}`,
 [T`12^2=144,\qquad5^2=25`,T`144+25=169=13^2`],
 T`Il segmento diretto unisce la coda della prima freccia con la punta della seconda. È l’ipotenusa del triangolo rettangolo. La sua lunghezza supera dodici metri e resta sotto i diciassette metri del percorso completo.|The direct segment runs from the tail of the first arrow to the tip of the second. It is the hypotenuse of the right triangle. Its length exceeds twelve metres but is below the full path of seventeen metres.|El segmento directo une la cola de la primera flecha con la punta de la segunda. Es la hipotenusa del triángulo rectángulo. Su longitud supera los doce metros y es menor que los diecisiete del recorrido completo.`)
 passi()
 serie(2,T`Il primo tratto orizzontale misura $a$. Dopo il secondo tratto perpendicolare la distanza diretta è $R$. Trova la lunghezza del secondo tratto.|The first horizontal leg is $a$ long. After a perpendicular second leg the direct distance is $R$. Find the length of the second leg.|El primer tramo horizontal mide $a$. Tras el segundo tramo perpendicular la distancia directa es $R$. Halla la longitud del segundo tramo.`,
 'a:m R:m','15 17;24 26;18 30;40 41;27 45;28 53','b:m',(a,c)=>Math.sqrt(c*c-a*a),T`\sqrt{@2^2-@1^2}`)
 passi()
 serie(3,T`Attraversi un prato rettangolare lungo la diagonale invece di seguire i lati $a$ e $b$. Quanti metri risparmi?|Cross a rectangular lawn along the diagonal instead of following sides $a$ and $b$. How many metres do you save?|Cruzas un prado rectangular por la diagonal en lugar de seguir los lados $a$ y $b$. ¿Cuántos metros ahorras?`,
 'a:m b:m','30 40;16 30;28 21;45 60;18 24;33 44;35 12','d:m',(a,c)=>a+c-Math.hypot(a,c),T`@1+@2-\sqrt{@1^2+@2^2}`,
 [T`35+12=47\,\mathrm m`,T`35^2+12^2=1225+144=1369=37^2`],
 T`Seguendo i lati percorri 47 metri. La diagonale è lunga 37 metri. Sottrai la distanza più breve da quella più lunga. Aggiungendo il risparmio a 37 torni a 47.|Walking along the edges covers 47 metres. The diagonal is 37 metres long. Subtract the shorter distance from the longer one. Adding the saving to 37 gives 47 again.|Por los lados recorres 47 metros. La diagonal mide 37 metros. Resta la distancia más corta de la más larga. Al sumar el ahorro a 37 vuelves a 47.`)

 parte('componenti','Componenti sul piano|Components in the plane|Componentes en el plano',['componenti-nel-piano','somma-per-componenti','somma-perpendicolare'])
 serie(1,T`Un robot compie due spostamenti nel piano. Sono date le componenti orizzontali $A_x$ e $B_x$ con destra positiva. Trova la componente orizzontale totale.|A robot moves twice in a plane. Its horizontal components are $A_x$ and $B_x$, taking right as positive. Find the total horizontal component.|Un robot realiza dos desplazamientos en el plano. Se dan las componentes horizontales $A_x$ y $B_x$ con la derecha positiva. Halla la componente horizontal total.`,
 'A_x:m B_x:m','5 -9;-12 7;13 6;-4.5 -6;8 -8;9.5 -3','R_x:m',(x,y)=>x+y,T`@1+@2`)
 fig('Componente orizzontale negativa e verticale positiva|Negative horizontal and positive vertical component|Componente horizontal negativa y vertical positiva',{frecce:'0,0,7,0;5,-1,5,4;5,0,1,3',tratteggi:'1,0 1,3 5,3',etichette:'7,0.45,x;5.5,4,y;2.6,2.5,F'})
 serie(2,T`Una forza ha componenti $F_x$ e $F_y$, con destra e alto positivi. Calcola il modulo.|A force has components $F_x$ and $F_y$, with right and up positive. Find its magnitude.|Una fuerza tiene componentes $F_x$ y $F_y$, con derecha y arriba positivas. Halla el módulo.`,
 'F_x:N F_y:N','-12 9;-5 12;-16 12;-24 10;-21 20;-35 12;-15 8','F:N',(a,c)=>Math.hypot(a,c),T`\sqrt{@1^2+@2^2}`,
 [T`(-15)^2=225,\qquad8^2=64`,T`225+64=289`],
 T`Il segno meno indica il verso a sinistra. Quando elevi al quadrato ottieni comunque un contributo positivo. Scegli la radice positiva perché cerchi un modulo. Diciassette per diciassette dà 289.|The minus sign indicates left. Squaring still gives a positive contribution. Choose the positive root because you want a magnitude. Seventeen times seventeen gives 289.|El signo menos indica el sentido a la izquierda. Al elevar al cuadrado la contribución es positiva. Toma la raíz positiva porque buscas un módulo. Diecisiete por diecisiete da 289.`)
 serie(2,T`Due forze sommate hanno componente verticale $R_y$. Conosci la componente $A_y$ della prima. Trova quella della seconda con lo stesso asse positivo verso l’alto.|The sum of two forces has vertical component $R_y$. The first has component $A_y$. Find that of the second with the same upward positive axis.|La suma de dos fuerzas tiene componente vertical $R_y$. La primera tiene componente $A_y$. Halla la de la segunda con el mismo eje positivo hacia arriba.`,
 'R_y:N A_y:N','22 9;18 29;0 -14;-17 -25;-4 13;6.5 -7.5','B_y:N',(a,c)=>a-c,T`@1-@2`)
 serie(3,T`Due forze sullo stesso oggetto hanno le componenti indicate sugli stessi assi perpendicolari. Trova il modulo della loro somma.|Two forces on the same object have the given components on the same perpendicular axes. Find the magnitude of their sum.|Dos fuerzas sobre el mismo objeto tienen las componentes indicadas en los mismos ejes perpendiculares. Halla el módulo de la suma.`,
 'A_x:N A_y:N B_x:N B_y:N','13 5 -4 7;-8 12 3 0;7 -9 8 1;18 7 -18 -14;-15 28 -5 -7;3 -12 9 12;14 3 -8 -11','R:N',(a,c,u,v)=>Math.hypot(a+u,c+v),T`\sqrt{(@1+@3)^2+(@2+@4)^2}`,
 [T`R_x=14-8=6\,\mathrm N`,T`R_y=3-11=-8\,\mathrm N`,T`6^2+(-8)^2=100`],
 T`Somma prima i contributi su ciascun asse, mantenendo i segni. La risultante punta a destra e in basso. Il suo modulo supera sia sei sia otto newton e il suo quadrato vale cento.|Add the contributions on each axis first, keeping their signs. The resultant points right and down. Its magnitude exceeds both six and eight newtons and its square is one hundred.|Suma primero las contribuciones en cada eje conservando los signos. La resultante apunta a la derecha y hacia abajo. Su módulo supera tanto seis como ocho newtons y su cuadrado vale cien.`)


 parte('peso','Misurare le forze e il peso|Measuring force and weight|Medir fuerzas y peso',['dinamometro','massa-e-peso','forza'])
 serie(1,T`Un dinamometro è azzerato. Ogni intervallo della scala vale $f$. L’indice si sposta di $n$ intervalli dallo zero. Trova la forza letta.|A spring scale starts at zero. Each scale interval represents $f$. The pointer moves $n$ intervals from zero. Find the force reading.|Un dinamómetro parte de cero. Cada intervalo de la escala vale $f$. El índice avanza $n$ intervalos desde cero. Halla la fuerza indicada.`,
 'f:N n','0.25 14;0.4 11;0.2 19;0.75 8;0.05 13;1.5 9','F:N',(f,n)=>f*n,T`@1\cdot @2`)
 const peso=()=>fig('Il peso punta verticalmente verso il basso|Weight points vertically downwards|El peso apunta verticalmente hacia abajo',{poligoni:'0,2 2,2 2,3.5 0,3.5',frecce:'1,2.75,1,-1',etichette:'1.5,0.5,P;0.4,2.75,m'})
 peso()
 serie(2,T`Una borsa ha massa $m$ espressa in grammi. Trova il modulo del peso in newton, usando $g=9{,}81\,\mathrm{N/kg}$.|A bag has mass $m$ given in grams. Find its weight in newtons using $g=9{,}81\,\mathrm{N/kg}$.|Una bolsa tiene masa $m$ expresada en gramos. Halla el módulo del peso en newtons usando $g=9{,}81\,\mathrm{N/kg}$.`,
 'm:g','300;750;1250;450;1600;2500;800','P:N',x=>9.81*x/1000,T`9{,}81\cdot\dfrac{@1}{1000}`,
 [T`800\,\mathrm g=0{,}8\,\mathrm{kg}`,T`P=m_{\mathrm{kg}}\cdot g`],
 T`Mille grammi formano un chilogrammo. Dividi per mille prima di moltiplicare per il peso di un chilogrammo. La borsa pesa meno di un corpo da un chilogrammo, quindi il valore deve essere sotto 9,81 newton.|One thousand grams make a kilogram. Divide by one thousand before multiplying by the weight of a kilogram. This bag weighs less than a one-kilogram object, so the value must be below 9.81 newtons.|Mil gramos forman un kilogramo. Divide por mil antes de multiplicar por el peso de un kilogramo. La bolsa pesa menos que un objeto de un kilogramo, así que el valor debe quedar por debajo de 9,81 newtons.`)
 serie(2,T`Un dinamometro verticale regge da solo un oggetto fermo e indica $P$. Trova la massa con $g=9{,}81\,\mathrm{N/kg}$.|A vertical spring scale alone supports an object at rest and reads $P$. Find the mass using $g=9{,}81\,\mathrm{N/kg}$.|Un dinamómetro vertical sostiene por sí solo un objeto en reposo e indica $P$. Halla la masa con $g=9{,}81\,\mathrm{N/kg}$.`,
 'P:N','4.905;14.715;29.43;39.24;24.525;58.86','m:kg',p=>p/9.81,T`\dfrac{@1}{9{,}81}`)
 peso()
 serie(3,T`Un campione pesa $P_1$ dove la gravità vale $g_1$. Quanto peserebbe lo stesso campione dove vale $g_2$? La massa non cambia.|A sample weighs $P_1$ where gravity is $g_1$. How much would the same sample weigh where it is $g_2$? Mass stays constant.|Una muestra pesa $P_1$ donde la gravedad vale $g_1$. ¿Cuánto pesaría donde vale $g_2$? La masa permanece constante.`,
 'P_1:N g_1:N/kg g_2:N/kg','48 8 3;27 9 2.5;76 9.5 4;30 6 8.5;84 12 1.6;22 4 9.8;54 9 1.6','P_2:N',(p,g,h)=>p/g*h,T`\dfrac{@1}{@2}\cdot @3`,
 [T`m=\dfrac{P_1}{g_1}=\dfrac{54}{9}\,\mathrm{kg}=6\,\mathrm{kg}`,T`P_2=m\cdot g_2`],
 T`Dal peso iniziale ricava la massa del campione. Usa gli stessi sei chilogrammi nel secondo luogo. La gravità è minore e il peso scende. Dividendo il nuovo peso per 1,6 ritrovi sei.|Find the mass from the original weight. Use those same six kilograms in the second place. Gravity is weaker and the weight decreases. Dividing the new weight by 1.6 gives six again.|Halla la masa a partir del peso inicial. Usa los mismos seis kilogramos en el segundo lugar. La gravedad es menor y el peso disminuye. Al dividir el peso nuevo por 1,6 recuperas seis.`)

 parte('molle','Allungamento e forza elastica|Extension and spring force|Alargamiento y fuerza elástica',['allungamento','legge-di-hooke','formule-inverse-hooke'])
 const molla=()=>fig('La stessa molla a riposo e allungata|The same spring relaxed and stretched|El mismo muelle en reposo y estirado',{linee:'0,-0.5 0,3;0,2 0.4,2 0.8,2.4 1.6,1.6 2.4,2.4 3.2,1.6 3.6,2 4,2;0,0 0.4,0 1.05,0.4 2.35,-0.4 3.65,0.4 4.95,-0.4 5.6,0 6,0',etichette:'2,3,L_0;3,-1,L;5,1.2,ΔL',tratteggi:'4,2 4,0.65;6,0 6,1.6;4,0.8 6,0.8'})
 molla()
 serie(1,T`La lunghezza a riposo è $L_0$ e quella finale è $L$. Quanto vale l’allungamento in centimetri?|The relaxed length is $L_0$ and the final length is $L$. Find the extension in centimetres.|La longitud en reposo es $L_0$ y la final es $L$. Halla el alargamiento en centímetros.`,
 'L_0:cm L:cm','9 11.5;13 16.8;18 21;22 23.6;16.4 19.2;7.5 10.1',T`\Delta{}L:cm`,(a,c)=>c-a,T`@2-@1`)
 molla()
 serie(2,T`Una molla ideale di costante $k$ passa dalla lunghezza a riposo $L_0$ a $L$. Trova il modulo della forza elastica.|An ideal spring with constant $k$ stretches from its relaxed length $L_0$ to $L$. Find the magnitude of the spring force.|Un muelle ideal de constante $k$ pasa de la longitud en reposo $L_0$ a $L$. Halla el módulo de la fuerza elástica.`,
 'k:N/m L_0:cm L:cm','120 13 16;80 15 18.5;150 9 13;60 11 15;250 12 13.8;140 17 21.5;160 14 16.5','F_e:N',(k,a,c)=>k*(c-a)/100,T`@1\cdot\dfrac{@3-@2}{100}`,
 [T`16{,}5-14=2{,}5`,T`2{,}5\,\mathrm{cm}=0{,}025\,\mathrm m`],
 T`Sottrai la lunghezza iniziale per trovare quanto si è allungata la molla. La costante è in newton per metro, quindi usa i metri. Centosessanta volte 25 millesimi dà quattro. A riposo la differenza e la forza sarebbero nulle.|Subtract the original length to find the extension. The constant is in newtons per metre, so use metres. One hundred and sixty times 25 thousandths gives four. At the relaxed length both extension and force would be zero.|Resta la longitud inicial para hallar el alargamiento. La constante está en newtons por metro, así que usa metros. Ciento sesenta por 25 milésimas da cuatro. En reposo el alargamiento y la fuerza serían nulos.`)
 serie(2,T`Una molla segue la legge di Hooke. Per un allungamento $s$ in millimetri il modulo della forza è $F$. Trova la costante elastica in newton per metro.|A spring follows Hooke’s law. At extension $s$ in millimetres the force magnitude is $F$. Find the spring constant in newtons per metre.|Un muelle cumple la ley de Hooke. Con alargamiento $s$ en milímetros el módulo de la fuerza es $F$. Halla la constante en newtons por metro.`,
 's:mm F:N','14 2.8;25 3.5;35 4.2;18 5.4;42 6.3;32 2.56','k:N/m',(x,f)=>1000*f/x,T`\dfrac{1000\cdot @2}{@1}`)
 molla()
 serie(3,T`Una molla ideale di lunghezza a riposo $L_0$ e costante $k$ viene allungata finché esercita una forza di modulo $F$. Trova la lunghezza finale in centimetri.|An ideal spring of relaxed length $L_0$ and constant $k$ stretches until its force has magnitude $F$. Find the final length in centimetres.|Un muelle ideal de longitud en reposo $L_0$ y constante $k$ se estira hasta ejercer una fuerza de módulo $F$. Halla la longitud final en centímetros.`,
 'L_0:cm k:N/m F:N','18 120 4.2;14 180 5.4;16 250 4;9 80 2;24 300 7.5;11 140 5.6;20 160 4.8','L:cm',(a,k,f)=>a+100*f/k,T`@1+\dfrac{100\cdot @3}{@2}`,
 [T`\Delta L=\dfrac{4{,}8}{160}\,\mathrm m=0{,}03\,\mathrm m`,T`0{,}03\,\mathrm m=3\,\mathrm{cm}`],
 T`Dividi la forza per la costante elastica. I tre centimetri trovati sono la parte aggiunta ai venti iniziali. Controlla sottraendo venti dalla lunghezza finale e convertendo il risultato in metri.|Divide the force by the spring constant. The three centimetres found are the part added to the initial twenty. Check by subtracting twenty from the final length and converting the result to metres.|Divide la fuerza por la constante elástica. Los tres centímetros obtenidos se añaden a los veinte iniciales. Comprueba restando veinte de la longitud final y pasando el resultado a metros.`)
}

