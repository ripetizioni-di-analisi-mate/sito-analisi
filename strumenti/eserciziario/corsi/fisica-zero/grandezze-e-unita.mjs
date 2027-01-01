import {fisica} from '../../fisica-scuola.mjs'
import {serieGuidate} from '../../serie-guidate.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,s}=serieGuidate(b)
 const {figura}=geometria(b)
 parte('lunghezze','Lunghezze su scale diverse|Lengths on different scales|Longitudes en distintas escalas',['grandezza-fisica','sistema-internazionale','prefissi','conversioni-lunghezze'])
 s(1,'Esprimi in metri la larghezza della finestra.|Express the width of the window in metres.|Expresa el ancho de la ventana en metros.',
   t`b_{\mathrm{cm}}:cm`,i=>[72+9*i],t`b_{\mathrm{m}}:m`,x=>x/100,t`\frac{@1}{100}`,
   'Un metro contiene cento centimetri. Dividendo il numero di centimetri per cento si ottiene la larghezza in metri.|One metre contains a hundred centimetres. Dividing the number of centimetres by a hundred gives the width in metres.|Un metro contiene cien centímetros. Al dividir el número de centímetros entre cien se obtiene el ancho en metros.')
 s(2,'Un sentiero è formato da due tratti consecutivi. Calcola la lunghezza totale in metri.|A trail consists of two consecutive sections. Find its total length in metres.|Un sendero consta de dos tramos consecutivos. Calcula la longitud total en metros.',
   'a:km b:m',i=>[(12+3*i)/10,275-17*i],'L:m',(a,b)=>a*1000+b,t`1000\cdot @1+@2`)
 s(3,'Da un nastro lungo $L$ si tagliano $n$ pezzi uguali lunghi $d$ ciascuno, senza scarti. Quanti centimetri restano?|A ribbon of length $L$ is cut to make $n$ pieces of length $d$ each, with no waste. How many centimetres are left?|De una cinta de longitud $L$ se cortan $n$ trozos de longitud $d$ cada uno, sin desperdicio. ¿Cuántos centímetros quedan?',
   'L:m n d:mm',i=>[(18+2*i)/10,5+i,235-9*i],'r:cm',(l,n,d)=>(l*1000-n*d)/10,t`\frac{1000\cdot @1-@2\cdot @3}{10}`,
   'In millimetri, la lunghezza usata è il prodotto fra il numero di pezzi e la lunghezza di ciascuno. La differenza è ancora in millimetri, quindi si divide per dieci.|In millimetres, the length used is the number of pieces times the length of each piece. The difference is still in millimetres, so divide by ten.|En milímetros, la longitud utilizada es el producto del número de trozos por la longitud de cada uno. La diferencia sigue en milímetros, por lo que se divide entre diez.')

 parte('durate','Minuti, secondi e ore decimali|Minutes, seconds and decimal hours|Minutos, segundos y horas decimales',['tempo'])
 s(1,'Un brano dura $a$ minuti e altri $b$ secondi. Calcola la durata in secondi.|A track lasts $a$ minutes and a further $b$ seconds. Find the duration in seconds.|Una canción dura $a$ minutos y otros $b$ segundos. Calcula la duración en segundos.',
   'a:min b:s',i=>[2+i%4,8+i*6],'t:s',(a,b)=>60*a+b,t`60\cdot @1+@2`,
   'Ogni minuto contribuisce con sessanta secondi. I secondi indicati a parte si aggiungono una sola volta.|Each minute contributes sixty seconds. Add the remaining seconds just once.|Cada minuto aporta sesenta segundos. Los segundos indicados aparte se suman una sola vez.')
 s(2,'Una prova di durata $T$ comprende una pausa di durata $p$. Trova i minuti effettivi di lavoro.|A test lasting $T$ includes a break of duration $p$. Find the actual working time in minutes.|Una prueba de duración $T$ incluye una pausa de duración $p$. Halla el tiempo efectivo en minutos.',
   'T:h p:min',i=>[(5+i)/4,8+2*i],'t:min',(h,p)=>60*h-p,t`60\cdot @1-@2`)
 s(3,'Una macchina esegue $n$ cicli uguali in un tempo totale $T$, comprese le pause. Tra due cicli consecutivi c’è una pausa $p$. Quanto dura un ciclo in secondi?|A machine completes $n$ identical cycles in total time $T$, including breaks. There is a break $p$ between consecutive cycles. How many seconds does one cycle take?|Una máquina realiza $n$ ciclos iguales en un tiempo total $T$, incluidas las pausas. Hay una pausa $p$ entre ciclos consecutivos. ¿Cuántos segundos dura cada ciclo?',
   'n T:min p:s',i=>[4+i,8+2*i,12+3*i],'t:s',(n,m,p)=>(60*m-(n-1)*p)/n,t`\frac{60\cdot @2-(@1-1)\cdot @3}{@1}`,
   'Dopo l’ultimo ciclo il cronometro si ferma. Le pause sono quindi una in meno dei cicli. Dal totale in secondi si tolgono tutte le pause e si divide il tempo operativo per il numero di cicli.|The clock stops after the last cycle, so there is one fewer break than cycles. Subtract all breaks from the total in seconds and divide the running time by the number of cycles.|El cronómetro se detiene al terminar el último ciclo. Hay una pausa menos que ciclos. Se restan todas las pausas del total en segundos y se divide el tiempo de funcionamiento entre el número de ciclos.')

 parte('massa','Tara e massa netta|Tare and net mass|Tara y masa neta',['massa','prefissi'])
 s(1,'Esprimi la massa di un campione in grammi.|Express the mass of a sample in grams.|Expresa la masa de una muestra en gramos.',
   t`m_{\mathrm{mg}}:mg`,i=>[225+175*i],t`m_{\mathrm{g}}:g`,m=>m/1000,t`\frac{@1}{1000}`,
   'Un milligrammo è un millesimo di grammo. La conversione lascia invariata la massa del campione.|One milligram is a thousandth of a gram. The conversion leaves the mass of the sample unchanged.|Un miligramo es una milésima de gramo. La conversión mantiene la masa de la muestra.')
 s(2,'La massa lorda $M$ comprende il contenitore di massa $m_0$. Calcola la massa netta in grammi.|The gross mass $M$ includes the container of mass $m_0$. Find the net mass in grams.|La masa bruta $M$ incluye el recipiente de masa $m_0$. Calcula la masa neta en gramos.',
   'M:kg m_0:g',i=>[(73+12*i)/100,65+7*i],'m:g',(g,t)=>1000*g-t,t`1000\cdot @1-@2`)
 s(3,'Una scatola vuota di massa $m_0$ viene riempita con $n$ campioni, ciascuno di massa $m$. Calcola in chilogrammi la massa della scatola piena.|An empty box of mass $m_0$ is filled with $n$ samples, each of mass $m$. Find the mass of the full box in kilograms.|Una caja vacía de masa $m_0$ se llena con $n$ muestras de masa $m$ cada una. Calcula la masa de la caja llena en kilogramos.',
   'm_0:g n m:mg',i=>[42+5*i,10+i*2,750+125*i],'M:kg',(a,n,m)=>(a+n*m/1000)/1000,t`\frac{@1+\frac{@2\cdot @3}{1000}}{1000}`,
   'Il prodotto dà la massa dei campioni in milligrammi. Si passa ai grammi per aggiungere la scatola. La seconda divisione per mille converte il totale in chilogrammi.|The product gives the mass of the samples in milligrams. Convert it to grams to add the box. Dividing by a thousand again converts the total to kilograms.|El producto da la masa de las muestras en miligramos. Se pasa a gramos para sumar la caja. La segunda división entre mil convierte el total en kilogramos.')

 parte('aree','Superfici rettangolari|Rectangular surfaces|Superficies rectangulares',['area','conversioni-aree'])
 s(1,'Una lastra rettangolare ha base $b$ e altezza $h$. Trova la sua area.|A rectangular sheet has base $b$ and height $h$. Find its area.|Una placa rectangular tiene base $b$ y altura $h$. Halla su área.',
   'b:cm h:cm',i=>[15+2*i,9+i],'A:cm^2',(x,y)=>x*y,t`@1\cdot @2`,
   'Ogni fila contiene tanti quadrati di lato un centimetro quanti sono i centimetri della base. Il numero di file è dato dall’altezza in centimetri.|The base in centimetres gives the number of one-centimetre squares in each row. The height in centimetres gives the number of rows.|La base en centímetros indica cuántos cuadrados de un centímetro de lado hay en cada fila. La altura en centímetros indica el número de filas.')
 s(2,'Esprimi in metri quadrati la superficie di un cartello.|Convert the area of a sign to square metres.|Expresa en metros cuadrados la superficie de un cartel.',
   'A:cm^2',i=>[1725+1250*i],'A:m^2',a=>a/10000,t`\frac{@1}{100^2}`)
 b.schema(figura('Cornice di larghezza uniforme|Frame of uniform width|Marco de ancho uniforme','0,0 8,0 8,5 0,5 0,0;1,1 7,1 7,4 1,4 1,1','4,-0.6,b;-0.6,2.5,h;0.5,2.5,s'))
 s(3,'Un pannello rettangolare di dimensioni esterne $b,h$ ha un bordo largo $s$ su tutti i lati. Quanto misura in centimetri quadrati la parte interna al bordo?|A rectangular panel with outer dimensions $b,h$ has a border of width $s$ on all sides. Find the area inside the border in square centimetres.|Un panel rectangular de dimensiones exteriores $b,h$ tiene un borde de ancho $s$ por los cuatro lados. Halla el área interior al borde en centímetros cuadrados.',
   'b:cm h:cm s:mm',i=>[34+i*3,22+i*2,12+i*2],'A:cm^2',(x,y,z)=>(x-z/5)*(y-z/5),t`\left(@1-2\cdot\frac{@3}{10}\right)\left(@2-2\cdot\frac{@3}{10}\right)`,
   'La larghezza del bordo va espressa in centimetri. Si perde una fascia a ogni estremità di ciascun lato, quindi entrambe le dimensioni si riducono del doppio di tale larghezza.|Express the border width in centimetres. A strip is lost at each end of each side, so both dimensions decrease by twice that width.|El ancho del borde se expresa en centímetros. Se pierde una franja en cada extremo de cada lado, por lo que ambas dimensiones disminuyen en el doble de ese ancho.')

 parte('capacita','Volume e letture in litri|Volume and readings in litres|Volumen y lecturas en litros',['volume','conversioni-volumi','litro'])
 s(1,'Quanti litri contiene un recipiente pieno di volume interno $V$?|How many litres does a full container of internal volume $V$ hold?|¿Cuántos litros contiene un recipiente lleno de volumen interior $V$?',
   t`V_{\mathrm{m^3}}:m^3`,i=>[(35+9*i)/1000],t`V_{\mathrm{L}}:L`,x=>1000*x,t`1000\cdot @1`,
   'Ogni spigolo di un cubo di lato un metro misura dieci decimetri. Il cubo contiene perciò mille decimetri cubi e ciascuno equivale a un litro.|Each edge of a one-metre cube is ten decimetres long. The cube therefore contains a thousand cubic decimetres, each equivalent to a litre.|Cada arista de un cubo de un metro de lado mide diez decímetros. El cubo contiene por tanto mil decímetros cúbicos y cada uno equivale a un litro.')
 s(2,'Calcola in litri la capacità di una vaschetta rettangolare di dimensioni interne $a,b,h$.|Find the capacity in litres of a rectangular tray with internal dimensions $a,b,h$.|Halla en litros la capacidad de una bandeja rectangular de dimensiones interiores $a,b,h$.',
   'a:cm b:cm h:cm',i=>[24+i,18+i,6+i%3],'V:L',(a,b,h)=>a*b*h/1000,t`\frac{@1\cdot @2\cdot @3}{1000}`)
 s(3,'Immergendo completamente $n$ biglie identiche la lettura passa da $V_1$ a $V_2$, senza bolle né perdite. Trova il volume di una biglia in centimetri cubi.|Fully submerging $n$ identical marbles changes the reading from $V_1$ to $V_2$, with no trapped air or spills. Find the volume of one marble in cubic centimetres.|Al sumergir por completo $n$ canicas idénticas la lectura pasa de $V_1$ a $V_2$, sin burbujas ni pérdidas. Halla el volumen de una canica en centímetros cúbicos.',
   'V_1:mL V_2:mL n',i=>[81+5*i,81+5*i+(3+i)*(2+i%4),3+i],'V:cm^3',(a,b,n)=>(b-a)/n,t`\frac{@2-@1}{@3}`,
   'L’aumento della lettura misura il volume di tutte le biglie. Dividendo per il loro numero si ottiene il volume di una biglia. Un millilitro equivale a un centimetro cubo.|The increase in the reading measures the volume of all the marbles. Dividing by their number gives the volume of one marble. One millilitre equals one cubic centimetre.|El aumento de la lectura mide el volumen de todas las canicas. Al dividir entre su número se obtiene el volumen de una canica. Un mililitro equivale a un centímetro cúbico.')

 parte('densita','Massa per unità di volume|Mass per unit volume|Masa por unidad de volumen',['massa','litro','densita'])
 s(1,'Calcola la densità media di un blocchetto.|Find the average density of a small block.|Halla la densidad media de un bloque.',
   'm:g V:cm^3',i=>[(20+5*i)*(7+2*i)/10,20+5*i],t`\rho:g/cm^3`,(m,v)=>m/v,t`\frac{@1}{@2}`,
   'La densità indica quanti grammi corrispondono in media a un centimetro cubo. Si divide quindi la massa per il volume.|Density gives the average number of grams per cubic centimetre. Divide the mass by the volume.|La densidad indica cuántos gramos corresponden en promedio a un centímetro cúbico. Se divide la masa entre el volumen.')
 s(2,t`Un liquido omogeneo di densità $\rho$ occupa un volume $V$. Calcola la massa in grammi.|A uniform liquid of density $\rho$ occupies a volume $V$. Find its mass in grams.|Un líquido homogéneo de densidad $\rho$ ocupa un volumen $V$. Calcula su masa en gramos.`,
   t`\rho:kg/L V:mL`,i=>[(78+i*5)/100,150+25*i],'m:g',(d,v)=>d*v,t`@1\cdot\frac{@2}{1000}\cdot1000`)
 s(3,t`Un flacone vuoto ha massa $m_0$. Con un volume $V$ di liquido la massa totale è $M$. Calcola la densità del liquido in $\mathrm{kg/m^3}$.|An empty bottle has mass $m_0$. With volume $V$ of liquid the total mass is $M$. Find the density of the liquid in $\mathrm{kg/m^3}$.|Un frasco vacío tiene masa $m_0$. Con un volumen $V$ de líquido la masa total es $M$. Halla la densidad del líquido en $\mathrm{kg/m^3}$.`,
   'm_0:g M:g V:mL',i=>[60+4*i,60+4*i+(100+25*i)*(80+i*4)/100,100+25*i],t`\rho:kg/m^3`,(a,b,v)=>1000*(b-a)/v,t`1000\cdot\frac{@2-@1}{@3}`,
   t`La massa del liquido si ricava sottraendo la tara. Dividendo per il volume in millilitri si ottengono grammi per centimetro cubo. Ogni $\mathrm{g/cm^3}$ equivale a $1000\,\mathrm{kg/m^3}$.|Subtract the tare to find the mass of the liquid. Dividing by the volume in millilitres gives grams per cubic centimetre. Each $\mathrm{g/cm^3}$ equals $1000\,\mathrm{kg/m^3}$.|Al restar la tara se obtiene la masa del líquido. Al dividir entre el volumen en mililitros se obtienen gramos por centímetro cúbico. Cada $\mathrm{g/cm^3}$ equivale a $1000\,\mathrm{kg/m^3}$.`)

 parte('potenze','Potenze di dieci e unità|Powers of ten and units|Potencias de diez y unidades',['notazione-scientifica','prefissi'])
 s(1,t`Una distanza è $a\cdot10^3$ metri. Scrivila in metri senza potenze.|A distance is $a\cdot10^3$ metres. Write it in metres without powers.|Una distancia es de $a\cdot10^3$ metros. Escríbela en metros sin potencias.`,
   'a',i=>[(117+96*i)/100],'d:m',a=>1000*a,t`@1\cdot10^3`,
   'Il fattore è mille. La virgola si sposta di tre posizioni a destra, mentre l’unità rimane il metro.|The factor is one thousand. The decimal point moves three places to the right and the unit remains the metre.|El factor es mil. La coma se desplaza tres posiciones a la derecha y la unidad sigue siendo el metro.')
 s(2,t`Trova il coefficiente $a$ nella scrittura $m=a\cdot10^{-3}\,\mathrm{kg}$.|Find the coefficient $a$ in $m=a\cdot10^{-3}\,\mathrm{kg}$.|Halla el coeficiente $a$ en la expresión $m=a\cdot10^{-3}\,\mathrm{kg}$.`,
   'm:kg',i=>[(14+9*i)/10000],'a',m=>m*1000,t`\frac{@1}{10^{-3}}`)
 s(3,t`Una pila di $n$ fogli uguali ha spessore $H$. Senza vuoti né compressione, trova $a$ se ogni foglio è spesso $a\cdot10^{-5}\,\mathrm{m}$.|A stack of $n$ identical sheets has thickness $H$. With no gaps or compression, find $a$ if each sheet is $a\cdot10^{-5}\,\mathrm{m}$ thick.|Una pila de $n$ hojas iguales tiene espesor $H$. Sin huecos ni compresión, halla $a$ si cada hoja tiene un espesor de $a\cdot10^{-5}\,\mathrm{m}$.`,
   'n H:mm',i=>[50+10*i,(50+10*i)*(5+i/2)/100],'a',(n,h)=>100*h/n,t`\frac{@2\cdot10^{-3}}{@1\cdot10^{-5}}`,
   t`Un millimetro vale $10^{-3}$ metri. Dividendo lo spessore in metri per il numero di fogli si ottiene lo spessore di un foglio. Per ricavare il coefficiente si divide per $10^{-5}$.|One millimetre equals $10^{-3}$ metres. Divide the thickness in metres by the sheet count to obtain the thickness of one sheet. Divide by $10^{-5}$ to get the coefficient.|Un milímetro equivale a $10^{-3}$ metros. Al dividir el espesor en metros entre el número de hojas se obtiene el espesor de una hoja. Para hallar el coeficiente se divide entre $10^{-5}$.`)
 completa(b)
}

function completa(b){
 const {parte,serie:s,F}=fisica(b),T=String.raw
 const fig=(titoli,extra)=>F(titoli,'','',extra)
 parte('strumenti','Misure quotidiane e conversioni|Everyday measurements and conversions|Medidas cotidianas y conversiones',['conversioni-lunghezze','tempo','massa','densita','litro'])
 const matita=fig('Le estremità della matita indicano le letture A e B|The ends of the pencil give readings A and B|Los extremos del lápiz indican las lecturas A y B',{linee:'0,0 8,0;1,1 6,1 7,1.35 6,1.7 1,1.7 1,1;6,1 6,1.7;1.4,1 1.4,1.7',tratteggi:'1,1 1,0;7,1.35 7,0',etichette:'1,-0.5,A;7,-0.5,B'})
 s(1,'I due estremi di una matita si trovano alle letture $A$ e $B$ dello stesso righello. Quanto è lunga la matita in millimetri?|The ends of a pencil are at readings $A$ and $B$ on the same ruler. How long is the pencil in millimetres?|Los extremos de un lápiz están en las lecturas $A$ y $B$ de la misma regla. ¿Cuánto mide el lápiz en milímetros?',
 'A:cm B:cm','1.3 14.7;2.1 16.9;4.8 15;0.9 18.4;3 12.6;5.7 22.3;3.6 19.1','L:mm',(a,c)=>(c-a)*10,
 [T`L=B-A=(19{,}1-3{,}6)\,\mathrm{cm}=15{,}5\,\mathrm{cm}`,T`1\,\mathrm{cm}=10\,\mathrm{mm}`,T`L=15{,}5\cdot10\,\mathrm{mm}`],
 'La matita non parte da zero. Sottrai la lettura iniziale per eliminare il tratto vuoto. Ogni centimetro contiene dieci millimetri. Per la prova, ai 36 millimetri iniziali somma la lunghezza trovata e ritrovi 191 millimetri.|The pencil does not start at zero. Subtract the initial reading to remove the empty length. Each centimetre contains ten millimetres. To check, add the pencil length to the initial 36 millimetres and recover 191 millimetres.|El lápiz no empieza en cero. Resta la lectura inicial para quitar el tramo vacío. Cada centímetro contiene diez milímetros. Para comprobarlo suma la longitud obtenida a los 36 milímetros iniciales y recupera 191 milímetros.',matita)
 s(2,'Un corso dura $t$ ore decimali. Scrivi la durata in ore intere $H$ e minuti restanti $M$.|A course lasts $t$ decimal hours. Give the duration in whole hours $H$ and remaining minutes $M$.|Un curso dura $t$ horas decimales. Expresa la duración en horas enteras $H$ y minutos restantes $M$.',
 't:h','1.35;2.15;0.65;3.05;2.8;4.45','H:h M:min',t=>[Math.floor(t),60*(t-Math.floor(t))])
 s(2,'Il volume di un blocco omogeneo è incognito. Conosci la massa $m$ e la densità $\\rho$. Trova il volume in litri.|A uniform block has unknown volume. You know its mass $m$ and density $\\rho$. Find its volume in litres.|Un bloque homogéneo tiene volumen desconocido. Conoces su masa $m$ y densidad $\\rho$. Halla el volumen en litros.',
 'm:kg \\rho:kg/m^3','1.14 760;2.08 640;4.35 2900;6.84 3800;3.96 1800;5.04 720','V:L',(m,r)=>1000*m/r)
 const piatti=fig('Masse uguali sui due piatti della bilancia|Equal masses on the two balance pans|Masas iguales en los dos platos de la balanza',{linee:'1,3 9,3;1,3 0,1 2,1 1,3;9,3 8,1 10,1 9,3;5,3 4,0 6,0 5,3',etichette:'1,0.45,M;9,0.45,m₀ + nm'})
 s(3,'Una bilancia a bracci uguali ha i piatti in equilibrio. Uno porta una massa $M$, l’altro una massa $m_0$ e $n$ rondelle identiche. Trova la massa di una rondella in grammi.|The pans of an equal-arm balance are level. One holds mass $M$, the other mass $m_0$ and $n$ identical washers. Find the mass of one washer in grams.|Los platos de una balanza de brazos iguales están en equilibrio. Uno lleva una masa $M$ y el otro una masa $m_0$ y $n$ arandelas idénticas. Halla la masa de una arandela en gramos.',
 'M:kg m_0:g n','0.234 210 8;0.408 378 5;0.165 120 9;0.126 112 4;0.302 267 7;0.224 188 12;0.156 132 6','m:g',(a,c,n)=>(1000*a-c)/n,
 [T`M=0{,}156\,\mathrm{kg}=156\,\mathrm{g}`,T`nm=M-m_0=(156-132)\,\mathrm{g}=24\,\mathrm{g}`,T`m=\dfrac{24\,\mathrm{g}}6`],
 'I due piatti portano la stessa massa. Togli la massa nota per isolare quella di tutte le rondelle. Dividi per sei perché le rondelle sono uguali. Controlla che sei volte quattro grammi più 132 grammi facciano 156 grammi.|The pans hold the same mass. Subtract the known mass to isolate the mass of all the washers. Divide by six because the washers are identical. Check that six times four grams plus 132 grams gives 156 grams.|Los platos llevan la misma masa. Resta la masa conocida para aislar la de todas las arandelas. Divide entre seis porque son iguales. Comprueba que seis veces cuatro gramos más 132 gramos sumen 156 gramos.',piatti)
}
