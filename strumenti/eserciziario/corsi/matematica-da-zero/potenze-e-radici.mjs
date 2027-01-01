import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,F,fr,dati:D,righe:G}=coniche(b),T=String.raw
 const d=(a,c)=>T`\dfrac{${a}}{${c}}`
 const r=(a,c=1)=>fr(a,c).replace('\\frac','\\dfrac')

 const pow=(a,k)=>a+'^{'+k+'}'
 const meno=(a,k)=>pow('(-'+a+')',k)
 const rad=n=>T`\sqrt{${n}}`
 const cub=n=>T`\sqrt[3]{${n}}`
 const col=(n,v)=>Number(n)===1?v:Number(n)===-1?'-'+v:n+v
 const per=T`\cdot `
 const dec=x=>String(x).replace('.','{,}')

 parte('basi','Basi, esponenti e segni|Bases, exponents and signs|Bases, exponentes y signos',['potenza','esponente-zero'])
 s(1,T`Scrivi il prodotto come un’unica potenza e poi calcolane il valore.|Write the product as one power and then evaluate it.|Escribe el producto como una sola potencia y después calcula su valor.`,
 '12 3;7 4;4 5;9 3;11 3;3 6',(a,k)=>[Array(k).fill(a).join(per),pow(a,k)+'='+a**k])
 s(2,T`Calcola le due espressioni nell’ordine scritto. Guarda bene se il segno meno è dentro o fuori dalle parentesi.|Evaluate the two expressions in order. Notice whether the minus sign is inside or outside the brackets.|Calcula las dos expresiones en orden. Fíjate en si el signo menos está dentro o fuera del paréntesis.`,
 '7 2;6 3;5 4;9 2;4 5;8 3;6 4',(a,k)=>[D(meno(a,k),'-'+pow(a,k)),D((-a)**k,-(a**k))],
 [T`(-6)^4=(-6)(-6)(-6)(-6)`,T`36\cdot36=1296`,T`-6^4=-(6\cdot6\cdot6\cdot6)`],
 T`Nella prima potenza il meno fa parte della base. Le quattro copie si abbinano a due a due e il prodotto è positivo. Nella seconda il meno si applica al risultato. Controlla che i valori abbiano la stessa grandezza e segni opposti.|In the first power the minus is part of the base. The four copies form two pairs and their product is positive. In the second the minus applies to the result. Check that the values have equal magnitude and opposite signs.|En la primera potencia el signo menos pertenece a la base. Los cuatro factores forman dos parejas y el producto es positivo. En la segunda el menos se aplica al resultado. Comprueba que los valores sean iguales en magnitud y de signo opuesto.`)
 s(2,T`Calcola prima le potenze. Ricorda che la base dell’ultima potenza è diversa da zero.|Evaluate the powers first. Remember that the last base is nonzero.|Calcula primero las potencias. Recuerda que la última base no es cero.`,
 '3 6 8;5 7 11;4 9 2;6 8 15;7 12 4;8 11 5',(a,c,z)=>[pow(a,3)+'-'+pow(c,2)+'+'+pow(z,0),String(a**3-c*c+1)])
 const strati=F('Una base quadrata e tre esempi di strato|A square base and three example layers|Una base cuadrada y tres capas de ejemplo','0,0 2,0 3,1 1,1 0,0;4,0 6,0 7,1 5,1 4,0;4,0.6 6,0.6 7,1.6 5,1.6 4,0.6;4,1.2 6,1.2 7,2.2 5,2.2 4,1.2','1,-0.5,n;2.95,0.25,n;7.6,1.1,k')
 s(3,T`Ogni strato quadrato contiene $n$ file di $n$ cubetti. Impili $k$ strati completi e poi togli $r$ cubetti. Quanti ne restano? Lo schema mostra solo come si impilano gli strati.|Each square layer contains $n$ rows of $n$ cubes. You stack $k$ full layers and then remove $r$ cubes. How many remain? The diagram only shows how the layers stack.|Cada capa cuadrada contiene $n$ filas de $n$ cubos. Apilas $k$ capas completas y quitas $r$ cubos. ¿Cuántos quedan? El dibujo solo muestra cómo se apilan las capas.`,
 '4 5 7;5 3 12;7 4 18;6 6 24;8 2 15;9 3 27;6 5 14',(n,k,x)=>[D('n='+n,'k='+k,'r='+x),String(n*n*k-x)],
 [T`6^2=6\cdot6=36`,T`5\cdot36=180`,T`180-14=166`],
 T`Una fila contiene sei cubetti e sei file formano un piano da trentasei. Moltiplica per il numero dei piani, poi sottrai i cubetti tolti. Rimettendoli devi tornare a 180.|One row holds six cubes and six rows form a layer of thirty-six. Multiply by the number of layers and subtract the cubes removed. Putting them back must give 180.|Una fila tiene seis cubos y seis filas forman una capa de treinta y seis. Multiplica por el número de capas y resta los cubos retirados. Al devolverlos debes recuperar 180.`,strati)

 parte('proprieta','Calcolare con gli esponenti|Working with exponents|Cálculo con exponentes',['prodotto-stessa-base','quoziente-stessa-base','potenza-di-potenza','potenza-prodotto-quoziente'])
 s(1,T`Lascia la base invariata e scrivi una sola potenza. Non sviluppare i prodotti.|Keep the base unchanged and write a single power. Do not expand the products.|Conserva la base y escribe una sola potencia sin desarrollar los productos.`,
 '7 3 5;11 4 3;6 2 7;12 6 5;9 8 4;15 3 6',(a,k,j)=>[pow(a,k)+per+pow(a,j),pow(a,k+j)])
 s(2,T`Trova l’esponente $x$ che rende vera l’uguaglianza.|Find the exponent $x$ that makes the equality true.|Halla el exponente $x$ que hace verdadera la igualdad.`,
 '6 8 3;8 11 7;9 12 5;4 15 6;7 14 8;13 9 3;5 13 4',(a,k,j)=>[d(pow(a,k),pow(a,'x'))+'='+pow(a,j),'x='+(k-j)],
 [T`5^{13-x}=5^4`,T`13-x=4`,T`x=13-4`],
 T`Al denominatore ci sono $x$ fattori uguali a cinque da cancellare. Dei tredici iniziali devono restarne quattro. Hai quindi cancellato nove fattori. Verifica sommando quattro e nove per ritrovare tredici.|The denominator contains $x$ factors of five to cancel. Four of the original thirteen must remain. You have therefore cancelled nine factors. Check by adding four and nine to recover thirteen.|En el denominador hay $x$ factores iguales a cinco que se cancelan. De los trece iniciales deben quedar cuatro. Por tanto se han cancelado nueve factores. Comprueba que cuatro más nueve da trece.`)
 s(2,T`Riduci il quoziente a una sola potenza della base indicata.|Reduce the quotient to one power of the displayed base.|Reduce el cociente a una sola potencia de la base indicada.`,
 '5 3 4 7;3 5 3 9;6 2 5 4;8 4 4 9;7 6 2 4;12 3 3 6',(a,k,j,p)=>[d(pow('('+pow(a,k)+')',j),pow(a,p)),pow(a,k*j-p)])
 s(3,T`Raccogli l’esponente comune e calcola il valore senza sviluppare le tre potenze separatamente.|Use the common exponent to evaluate the expression without expanding the three powers separately.|Agrupa el exponente común y calcula sin desarrollar por separado las tres potencias.`,
 '8 9 12 3;14 6 21 4;5 18 15 4;9 16 24 2;21 8 28 3;25 12 50 3;15 14 35 3',(a,c,q,k)=>[d(pow(a,k)+per+pow(c,k),pow(q,k)),String((a*c/q)**k)],
 [T`\left(\dfrac{15\cdot14}{35}\right)^3`,T`\left(\dfrac{3\cdot2}{1}\right)^3=6^3`,T`6\cdot6\cdot6`],
 T`I tre esponenti sono uguali. Forma prima la frazione delle basi. Dividi quindici e trentacinque per cinque, poi quattordici e sette per sette. Per controllo, sei per trentacinque fa 210 come quindici per quattordici.|All three exponents are equal. First form the fraction of the bases. Divide fifteen and thirty-five by five, then fourteen and seven by seven. As a check, six times thirty-five gives 210, just like fifteen times fourteen.|Los tres exponentes son iguales. Forma primero la fracción de las bases. Divide quince y treinta y cinco por cinco, luego catorce y siete por siete. Para comprobar, seis por treinta y cinco da 210 igual que quince por catorce.`)


 parte('reciproci','Esponenti negativi|Negative exponents|Exponentes negativos',['esponente-negativo','proprieta-esponenti-interi','potenza-prodotto-quoziente'])
 s(1,T`Scrivi la potenza come frazione con numeratore uno. Calcola il denominatore.|Write the power as a fraction with numerator one. Evaluate the denominator.|Escribe la potencia como fracción de numerador uno. Calcula el denominador.`,
 '7 3;11 2;4 4;9 3;12 2;5 5',(a,k)=>[pow(a,-k),d(1,a**k)])
 s(2,T`Calcola la potenza della frazione e scrivi la risposta con esponenti positivi o senza esponenti.|Evaluate the power of the fraction and give your answer with positive exponents or no exponents.|Calcula la potencia de la fracción y escribe la respuesta con exponentes positivos o sin exponentes.`,
 '7 4 2;3 8 3;11 5 2;5 9 2;8 3 3;9 13 2;4 7 3',(a,c,k)=>[pow(T`\left(${d(a,c)}\right)`,-k),r(c**k,a**k)],
 [T`\left(\dfrac74\right)^3`,T`\dfrac{7\cdot7\cdot7}{4\cdot4\cdot4}=\dfrac{49\cdot7}{16\cdot4}`],
 T`Il meno nell’esponente fa capovolgere la base. Il tre dice quante copie del reciproco moltiplicare. Il risultato deve superare uno perché il reciproco è maggiore di uno.|The minus in the exponent inverts the base. The three tells you how many copies of the reciprocal to multiply. The result must exceed one because the reciprocal is greater than one.|El signo menos del exponente invierte la base. El tres indica cuántas copias del inverso debes multiplicar. El resultado debe superar la unidad porque el inverso es mayor que uno.`)
 s(2,T`Esegui il prodotto e il quoziente combinando gli esponenti. Calcola il valore esatto.|Combine the exponents in the product and quotient. Give the exact value.|Combina los exponentes del producto y del cociente. Halla el valor exacto.`,
 '4 3 2 1;7 4 5 2;11 5 2 1;6 6 3 3;8 5 3 4;9 7 3 2',(a,p,q,k)=>{
 const e=q+k-p
 return [d(pow(a,-p)+per+pow(a,q),pow(a,-k)),e>=0?String(a**e):r(1,a**(-e))]
 })
 s(3,T`Calcola prima la somma e poi dividi per la potenza al denominatore.|Add first and then divide by the power in the denominator.|Calcula la suma y luego divide por la potencia del denominador.`,
 '3 2;4 3;6 2;7 3;8 4;11 2;5 3',(a,k)=>[d(pow(a,-k)+'+'+pow(a,-k+1),pow(a,-k)),String(a+1)],
 [T`\dfrac{\dfrac1{125}+\dfrac1{25}}{\dfrac1{125}}`,T`\dfrac1{125}+\dfrac5{125}=\dfrac6{125}`,T`\dfrac6{125}\cdot125`],
 T`Trasforma le potenze in frazioni. Un venticinquesimo vale cinque centoventicinquesimi. Nella somma ci sono sei parti da un centoventicinquesimo. La divisione conta proprio queste parti.|Change the powers into fractions. One over 25 equals five over 125. The sum has six parts of size one over 125. The division counts those parts.|Convierte las potencias en fracciones. Uno entre 25 equivale a cinco entre 125. La suma tiene seis partes de tamaño uno entre 125. La división cuenta esas partes.`)

 parte('scientifica','Potenze di dieci e notazione scientifica|Powers of ten and scientific notation|Potencias de diez y notación científica',['potenze-di-dieci','notazione-scientifica','ordine-di-grandezza'])
 const sci=(a,k)=>dec(a)+per+pow(10,k)
 const ordinario=(a,k)=>dec(Number((a*10**k).toPrecision(5)))
 s(1,T`Scrivi il numero senza potenze di dieci, inserendo gli zeri necessari.|Write the number without powers of ten, adding zeros where needed.|Escribe el número sin potencias de diez añadiendo los ceros necesarios.`,
 '4.8 4;2.65 -3;7.03 5;1.74 -4;5.08 -2;9.125 6',(a,k)=>[sci(a,k),ordinario(a,k)])
 s(2,T`Scrivi in notazione scientifica lasciando una sola cifra diversa da zero prima del separatore decimale.|Use scientific notation with one nonzero digit before the decimal point.|Escribe en notación científica dejando una sola cifra distinta de cero antes de la coma decimal.`,
 '8.72 5;3.004 -2;6.31 -4;5.52 7;2.07 6;9.88 -5;4.15 -4',(a,k)=>[ordinario(a,k),sci(a,k)],
 [T`0{,}000415\cdot10000=4{,}15`,T`0{,}000415=\dfrac{4{,}15}{10000}`,T`\dfrac1{10000}=10^{-4}`],
 T`Il separatore si sposta di quattro posti verso destra per arrivare al quattro. Per mantenere lo stesso valore usa l’esponente meno quattro. Tornando a sinistra di quattro posti ritrovi il numero di partenza.|Move the decimal point four places right until it follows the four. Use exponent minus four to preserve the value. Moving back four places left gives the starting number.|Mueve la coma cuatro lugares a la derecha hasta dejarla después del cuatro. Usa el exponente menos cuatro para conservar el valor. Al volver cuatro lugares a la izquierda recuperas el número inicial.`)
 s(2,T`Trova l’ordine di grandezza secondo la convenzione del corso. Da un coefficiente pari a cinque in su scegli la potenza di dieci successiva.|Find the order of magnitude using the course convention. For a coefficient of five or more choose the next power of ten.|Halla el orden de magnitud según el convenio del curso. Con un coeficiente de cinco o más elige la siguiente potencia de diez.`,
 '4.99 6;5 3;7.65 -5;1.25 -2;5.01 7;3.5 -4',(a,k)=>[sci(a,k),pow(10,k+(a>=5?1:0))])
 s(3,T`Calcola il prodotto e riscrivi il risultato in notazione scientifica.|Evaluate the product and give it in scientific notation.|Calcula el producto y expresa el resultado en notación científica.`,
 '2.5 6 4.8 -3;3.2 -4 5 -2;7.5 3 6 -7;8 -3 1.5 5;1.6 4 9 2;2.25 -5 8 6;3.5 7 6 -5',(a,k,c,j)=>[T`(${sci(a,k)})(${sci(c,j)})`,sci(Number((a*c/10).toFixed(5)),k+j+1)],
 [T`3{,}5\cdot6=21,\qquad 10^7\cdot10^{-5}=10^2`,T`21\cdot10^2=2100`,T`21=2{,}1\cdot10`],
 T`Moltiplica i coefficienti e somma gli esponenti. Il coefficiente ventuno è troppo grande. Dividilo per dieci e aumenta l’esponente di uno. La nuova scrittura vale ancora 2100.|Multiply the coefficients and add the exponents. The coefficient twenty-one is too large. Divide it by ten and raise the exponent by one. The new form is still equal to 2100.|Multiplica los coeficientes y suma los exponentes. El coeficiente veintiuno es demasiado grande. Divídelo por diez y aumenta el exponente en uno. La nueva escritura sigue valiendo 2100.`)


 parte('estrarre','Quadrati, cubi e stime|Squares, cubes and estimates|Cuadrados, cubos y estimaciones',['radice-quadrata','quadrati-perfetti','stima-radice','radice-cubica','cubi-perfetti'])
 const quadrato=F('Il lato incognito e l’area del quadrato|The unknown side and the area of a square|El lado desconocido y el área del cuadrado','0,0 4,0 4,4 0,4 0,0','2,-0.5,x;4.5,2,x;2,2,A')
 s(1,T`Un cortile quadrato ha area $A$ in metri quadrati. Trova la lunghezza del lato in metri.|A square yard has area $A$ in square metres. Find its side length in metres.|Un patio cuadrado tiene área $A$ en metros cuadrados. Halla la longitud del lado en metros.`,
 '49;121;169;225;324;441',a=>['A='+a,T`x=${Math.sqrt(a)}\,\mathrm m`],null,null,quadrato)
 s(2,T`Calcola la radice cubica, poi verifica il segno con una moltiplicazione.|Find the cube root and check its sign by multiplication.|Calcula la raíz cúbica y comprueba el signo multiplicando.`,
 '-4;6;-9;11;-12;8;-5',a=>[cub(a**3),String(a)],
 [T`125=5\cdot5\cdot5`,T`(-5)(-5)=25`,T`25\cdot(-5)=-125`],
 T`Il cubo di cinque è 125. Servono tre fattori negativi per ottenere il cubo negativo con fattori uguali. I primi due danno un valore positivo e il terzo cambia il segno.|Five cubed gives 125. To get a negative cube with three equal factors they must all be negative. The first two give a positive product and the third changes the sign.|El cubo de cinco es 125. Para obtener un cubo negativo con tres factores iguales, los tres deben ser negativos. Los dos primeros dan un producto positivo y el tercero cambia el signo.`)
 s(2,T`Racchiudi la radice quadrata fra due numeri interi consecutivi.|Place the square root between two consecutive integers.|Sitúa la raíz cuadrada entre dos enteros consecutivos.`,
 '29;52;87;115;152;203',a=>[rad(a),Math.floor(Math.sqrt(a))+'<'+rad(a)+'<'+Math.ceil(Math.sqrt(a))])
 s(3,T`Calcola separatamente la radice quadrata e la cubica, poi somma i risultati.|Evaluate the square and cube roots separately and then add.|Calcula por separado la raíz cuadrada y la cúbica y luego suma.`,
 '13 4;8 11;17 5;6 9;16 8;14 12;12 7',(a,c)=>[rad(a*a)+'+'+cub(-(c**3)),String(a-c)],
 [T`12\cdot12=144,\qquad \sqrt{144}=12`,T`(-7)^3=-343,\qquad\sqrt[3]{-343}=-7`,T`12+(-7)=12-7`],
 T`La radice quadrata indica il valore non negativo. Per il cubo conserva il segno del numero sotto radice. Dopo la somma controlla aggiungendo sette al risultato per ritrovare dodici.|The square root gives the nonnegative value. For the cube root keep the sign of the number inside. After adding, check by adding seven to your result to recover twelve.|La raíz cuadrada indica el valor no negativo. Para la raíz cúbica conserva el signo del número interior. Después de sumar comprueba que al añadir siete al resultado recuperas doce.`)

 parte('semplificare','Radicali e numeri irrazionali|Radicals and irrational numbers|Radicales y números irracionales',['prodotto-quoziente-radici','portare-fuori','radicali-simili','razionalizzazione','radice-di-due-irrazionale','numeri-irrazionali','numeri-reali'])
 s(1,T`Unisci le radici sotto un unico segno e calcola la radice esatta del prodotto.|Combine the radicals and evaluate the exact square root of the product.|Reúne las raíces bajo un signo y halla la raíz exacta del producto.`,
 '3 6;5 7;2 9;7 4;6 5;10 3',(p,k)=>[rad(p)+per+rad(p*k*k),String(p*k)])
 s(2,T`Estrai il quadrato perfetto più grande da ciascuna radice, poi somma i radicali simili.|Take the largest perfect square out of each root, then add like radicals.|Extrae el mayor cuadrado perfecto de cada raíz y suma los radicales semejantes.`,
 '2 6 3;3 4 7;5 3 6;6 4 5;7 3 4;10 2 5;3 5 2',(p,a,c)=>[rad(p*a*a)+'+'+rad(p*c*c),col(a+c,rad(p))],
 [T`\sqrt{25\cdot3}+\sqrt{4\cdot3}`,T`5\sqrt3+2\sqrt3`,T`(5+2)\sqrt3`],
 T`Il primo quadrato è venticinque e il secondo quattro. Fuori dalla radice diventano cinque e due. Dentro rimane tre in entrambi i termini. Somma solo i coefficienti e verifica che togliendo due copie di radice di tre ne restino cinque.|The squares are twenty-five and four. Their roots are five and two. Both terms retain three under the radical. Add only the coefficients and check that removing two copies of the square root of three leaves five.|Los cuadrados son veinticinco y cuatro. Sus raíces son cinco y dos. En ambos términos queda tres bajo la raíz. Suma solo los coeficientes y comprueba que al quitar dos copias de raíz de tres queden cinco.`)
 s(2,T`Elimina la radice dal denominatore e riduci anche il coefficiente se puoi.|Remove the radical from the denominator and reduce the coefficient if possible.|Elimina la raíz del denominador y simplifica el coeficiente si puedes.`,
 '7 6;9 10;15 6;13 7;14 10;17 5',(a,p)=>{
  const div=(u,v)=>v?div(v,u%v):u,g=div(a,p)
  return [d(a,rad(p)),d(col(a/g,rad(p)),p/g)]
 })
 s(3,T`Fra i tre numeri reali elenca solo le posizioni dei numeri irrazionali, contando da uno. Prima semplifica ogni espressione.|Among the three real numbers list only the positions of irrational numbers, counting from one. Simplify each expression first.|Entre los tres números reales enumera solo las posiciones de los irracionales, contando desde uno. Simplifica primero cada expresión.`,
 '3 5 2;7 4 6;11 3 2;6 5 7;5 6 2;10 3 8;2 7 3',(p,k,j)=>{
  const v=[rad(p*k*k),rad(p*j*j)+T`-${j}${rad(p)}`,rad(k*k)+'+'+rad(p)]
  const ordine=[[0,1,2],[1,2,0],[2,0,1]][(k+j)%3]
  return [G(...ordine.map((i,n)=>'x_'+(n+1)+'='+v[i])),T`\{${ordine.flatMap((i,n)=>i===1?[]:[n+1]).join(',')}\}`]
 },[T`\sqrt{18}-3\sqrt2=3\sqrt2-3\sqrt2=0`,T`\sqrt{49}+\sqrt2=7+\sqrt2`,T`\sqrt{98}=7\sqrt2`],
 T`Il primo numero si annulla e quindi è razionale. Il secondo e il terzo contengono la radice di due. Se uno dei due fosse razionale, sottraendo sette dal secondo o dividendo il terzo per sette otterresti la radice di due come frazione, impossibile.|The first number cancels to zero and is rational. The second and third involve the square root of two. If either were rational, subtracting seven from the second or dividing the third by seven would express the square root of two as a fraction, which is impossible.|El primero se anula y es racional. El segundo y el tercero contienen la raíz de dos. Si alguno fuera racional, al restar siete al segundo o dividir el tercero entre siete obtendrías la raíz de dos como fracción, lo que es imposible.`)
}

