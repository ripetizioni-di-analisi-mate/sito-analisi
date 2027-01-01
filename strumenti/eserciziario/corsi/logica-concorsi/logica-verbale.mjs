import {coniche} from '../../coniche.mjs'

export default function(b) {
 const {parte,es,guida,gruppo}=b,{righe}=coniche(b),T=String.raw
 const tr=v=>v.split('|')
 function tex(t){
   const lines=t.split('~').map(x=>T`\text{${x}}`)
   return lines.length===1?lines[0]:righe(...lines)
 }
 // I tre testi di ogni riga descrivono lo stesso caso. La settima riga è per la guida.
 function blocco(l,t,casi,passi,nota) {
   gruppo(t)
   if(casi.length!==(nota?7:6))throw Error(t)
   casi.forEach((v,i)=>{
     const paia=tr(v).map(x=>x.split('='))
     if(paia.length!==3||paia.some(p=>p.length!==2||!p[0]||!p[1]))throw Error(v)
     const q=paia.map(([x])=>tex(x)), r=paia.map(([,y])=>tex(y))
     if(i<6)es(l,q,r)
     else guida(t,[q,...passi.map(x=>tr(x).map(tex)),r],nota)
   })
 }
 parte('analogie','Analogie e direzione del legame|Analogies and direction of the link|Analogías y sentido de la relación',['analogia-verbale','frase-ponte','tipi-di-relazione','verso-della-relazione'])
 blocco(1,'Il termometro misura la temperatura. Completa con la grandezza misurata dallo strumento indicato.|A thermometer measures temperature. Supply the quantity measured by each instrument.|El termómetro mide la temperatura. Indica la magnitud que mide cada instrumento.',[
 'bilancia=massa|scales=mass|balanza=masa',
 'cronometro=tempo trascorso|stopwatch=elapsed time|cronómetro=tiempo transcurrido',
 'tachimetro=velocità|speedometer=speed|velocímetro=velocidad',
 'barometro=pressione atmosferica|barometer=atmospheric pressure|barómetro=presión atmosférica',
 'goniometro=ampiezza di un angolo|protractor=angle measure|transportador=medida de un ángulo',
 'pluviometro=altezza di pioggia|rain gauge=rainfall depth|pluviómetro=altura de lluvia',
 'altimetro=altitudine|altimeter=altitude|altímetro=altitud'
 ],['strumento e grandezza|instrument and quantity|instrumento y magnitud','Che cosa indica la scala?|What does the scale show?|¿Qué indica la escala?'],
 'Il secondo termine indica che cosa misuri. I metri sono un’unità possibile, mentre la grandezza richiesta è l’altitudine.|The second term states what you measure. Metres are a possible unit and the required quantity is altitude.|El segundo término indica qué mides. Los metros son una unidad posible y la magnitud pedida es la altitud.')
 blocco(2,'Mantieni il verso del legame tra animale adulto e piccolo. Scrivi il nome del piccolo, come nella coppia cavallo e puledro.|Keep the direction from adult animal to young. Give the name of the young, as in horse and foal.|Mantén el sentido de animal adulto a cría. Escribe el nombre de la cría, como en la pareja caballo y potro.',[
 'mucca=vitello|cow=calf|vaca=ternero',
 'pecora=agnello|sheep=lamb|oveja=cordero',
 'capra=capretto|goat=kid|cabra=cabrito',
 'gallina=pulcino|hen=chick|gallina=pollito',
 'rana=girino|frog=tadpole|rana=renacuajo',
 'cinghiale=cinghialetto|wild boar=piglet|jabalí=rayón'
 ])
 blocco(3,'Scrivi una frase breve che colleghi il primo termine al secondo con precisione. Conserva l’ordine. Il risultato mostra una formulazione possibile.|Write a short, precise sentence linking the first term to the second in that order. The result gives one possible wording.|Escribe una frase breve y precisa que conecte el primer término con el segundo en ese orden. El resultado muestra una formulación posible.',[
 'capitolo, libro=Il capitolo è una~parte del libro.|chapter, book=A chapter is a~part of a book.|capítulo, libro=Un capítulo es una~parte de un libro.',
 'libraio, libro=Il libraio vende libri.|bookseller, book=A bookseller sells books.|librero, libro=El librero vende libros.',
 'serratura, chiave=La serratura si apre~con la chiave.|lock, key=A lock is opened~with a key.|cerradura, llave=La cerradura se abre~con una llave.',
 'uva, vino=Dall’uva si ricava~il vino.|grapes, wine=Grapes are used~to make wine.|uva, vino=De la uva se obtiene~el vino.',
 'spartito, musica=Lo spartito rappresenta~la musica per iscritto.|score, music=A score represents~music in writing.|partitura, música=La partitura representa~la música por escrito.',
 'indice, pagina=L’indice rimanda~alla pagina.|index, page=An index points~to a page.|índice, página=El índice remite~a una página.',
 'traduttore, testo=Il traduttore rende un testo~in un’altra lingua.|translator, text=A translator renders a text~in another language.|traductor, texto=El traductor vierte un texto~a otro idioma.'
 ],['Chi compie l’azione?|Who performs the action?|¿Quién realiza la acción?','Quale azione lo distingue?|What is the specific action?|¿Qué acción lo distingue?'],
 'Dire che il traduttore legge un testo vale anche per un lettore. Il passaggio da una lingua all’altra identifica l’attività specifica.|Saying that a translator reads a text also applies to a reader. The move between languages identifies the specific activity.|Decir que el traductor lee un texto también vale para un lector. El paso de un idioma a otro identifica la actividad concreta.')
 parte('classi','Classificazioni e termine estraneo|Classification and the odd word out|Clasificación y término intruso',['termine-estraneo','criterio-comune','criterio-unico'])
 blocco(1,'Tre parole indicano elementi della stessa categoria. Trova l’intruso e nomina la categoria comune alle altre tre.|Three words belong to one category. Identify the odd one out and name the shared category.|Tres palabras pertenecen a una categoría. Identifica la intrusa y nombra la categoría de las otras tres.',[
 'treno, nave, molo,~autobus=molo~mezzi di trasporto|train, ship, pier,~bus=pier~means of transport|tren, barco, muelle,~autobús=muelle~medios de transporte',
 'rame, vetro, ferro,~argento=vetro~metalli|copper, glass, iron,~silver=glass~metals|cobre, vidrio, hierro,~plata=vidrio~metales',
 'tulipano, rosa, giglio,~betulla=betulla~fiori|tulip, rose, lily,~birch=birch~flowers|tulipán, rosa, lirio,~abedul=abedul~flores',
 'martedì, marzo, aprile,~ottobre=martedì~mesi|Tuesday, March, April,~October=Tuesday~months|martes, marzo, abril,~octubre=martes~meses',
 'metro, litro, lunghezza,~secondo=lunghezza~unità di misura|metre, litre, length,~second=length~units of measurement|metro, litro, longitud,~segundo=longitud~unidades de medida',
 'cubo, cono, cerchio,~sfera=cerchio~solidi geometrici|cube, cone, circle,~sphere=circle~geometric solids|cubo, cono, círculo,~esfera=círculo~sólidos geométricos'
 ])
 blocco(2,'In ogni serie tre elementi si misurano con la stessa unità. Trova l’intruso e indica un’unità adatta agli altri.|Three items in each list can be measured in the same unit. Identify the odd one out and give a suitable unit for the others.|En cada lista tres elementos se miden con la misma unidad. Identifica el intruso e indica una unidad para los demás.',[
 'altezza, distanza,~durata, spessore=durata~metri|height, distance,~duration, thickness=duration~metres|altura, distancia,~duración, espesor=duración~metros',
 'attesa, ritardo,~pendenza, intervallo di tempo=pendenza~secondi|waiting time, delay,~slope, time interval=slope~seconds|espera, retraso,~pendiente, intervalo de tiempo=pendiente~segundos',
 'tara, massa netta,~capacità, massa lorda=capacità~chilogrammi|tare, net mass,~capacity, gross mass=capacity~kilograms|tara, masa neta,~capacidad, masa bruta=capacidad~kilogramos',
 'volume, portata oraria,~capienza, cilindrata=portata oraria~litri|volume, hourly flow rate,~capacity, engine displacement=hourly flow rate~litres|volumen, caudal horario,~capacidad, cilindrada=caudal horario~litros',
 'perimetro, area utile,~superficie, area totale=perimetro~metri quadrati|perimeter, usable area,~surface area, total area=perimeter~square metres|perímetro, área útil,~superficie, área total=perímetro~metros cuadrados',
 'prezzo, costo,~quantità di pezzi, ricavo=quantità di pezzi~euro|price, cost,~item count, revenue=item count~euros|precio, coste,~número de piezas, ingreso=número de piezas~euros',
 'raggio, area,~diametro, circonferenza=area~centimetri|radius, area,~diameter, circumference=area~centimetres|radio, área,~diámetro, circunferencia=área~centímetros'
 ],['raggio e diametro~sono lunghezze|radius and diameter~are lengths|radio y diámetro~son longitudes','anche il contorno~ha una lunghezza|the boundary too~has a length|el contorno también~tiene una longitud'],
 'Il tema comune è il cerchio. La distinzione utile è fra misure lineari e misure di superficie. Per l’area occorrono centimetri quadrati.|All items relate to a circle. Separate linear measures from area measures. Area requires square centimetres.|Todos se refieren al círculo. Distingue las medidas lineales de las de superficie. El área requiere centímetros cuadrados.')
 blocco(3,'Per ciascuna coppia indica il verso del legame. Stabilisci se si passa dalla parte al tutto, dal tutto alla parte, dalla specie alla categoria o dalla categoria alla specie.|Identify the direction of each link. Decide whether it goes from part to whole, whole to part, type to category or category to type.|Indica el sentido de cada relación. Determina si va de parte a todo, de todo a parte, de tipo a categoría o de categoría a tipo.',[
 'petalo, fiore=parte al tutto|petal, flower=part to whole|pétalo, flor=parte a todo',
 'veicolo, bicicletta=categoria alla specie|vehicle, bicycle=category to type|vehículo, bicicleta=categoría a tipo',
 'triangolo, poligono=specie alla categoria|triangle, polygon=type to category|triángulo, polígono=tipo a categoría',
 'orologio, lancetta=tutto alla parte|clock, clock hand=whole to part|reloj, aguja=todo a parte',
 'violino, strumento=specie alla categoria|violin, instrument=type to category|violín, instrumento=tipo a categoría',
 'pagina, quaderno=parte al tutto|page, notebook=part to whole|página, cuaderno=parte a todo',
 'albero, ramo=tutto alla parte|tree, branch=whole to part|árbol, rama=todo a parte'
 ],['Un ramo è un albero?~No.|Is a branch a tree?~No.|¿Una rama es un árbol?~No.','L’albero comprende rami.|A tree has branches.|El árbol tiene ramas.'],
 'La seconda parola nomina un componente del primo oggetto. Invertendo l’ordine si otterrebbe la relazione dalla parte al tutto.|The second word names a component of the first object. Reversing the order would give part to whole.|La segunda palabra nombra un componente del primer objeto. Al invertir el orden se pasaría de parte a todo.')

 parte('connettivi','Frasi e connettivi|Sentences and connectives|Frases y conectores',['connettivi-testuali','scelta-del-connettivo','perche-e-infatti','parola-mancante'])
 blocco(1,'Completa lo spazio con un connettivo adatto al senso. Il risultato propone una possibilità.|Fill the gap with a suitable connective. The result gives one possibility.|Completa el hueco con un conector adecuado. El resultado propone una posibilidad.',[
 'Era tardi, … corremmo.=quindi|It was late, … we ran.=so|Era tarde, … corrimos.=así que',
 'Il modulo è compilato,~… manca la firma.=ma|The form is filled in,~… it has no signature.=but|El impreso está relleno,~… falta la firma.=pero',
 'Lia tace … sta leggendo.=perché|Lia is quiet … she is reading.=because|Lia calla … está leyendo.=porque',
 'Apri la cartella,~… scegli il file.=poi|Open the folder,~… select the file.=then|Abre la carpeta,~… elige el archivo.=luego',
 '… piove, useremo il bus.=Se|… it rains, we will go by bus.=If|… llueve, iremos en autobús.=Si',
 'Ho portato sia il foglio~… la penna.=sia|I brought both the sheet~… the pen.=and|Traje tanto la hoja~… el bolígrafo.=como',
 'Era stanco,~… finì il lavoro.=eppure|He was tired,~… he finished the job.=yet|Estaba cansado,~… terminó el trabajo.=pero'
 ],['stanchezza~possibile interruzione|fatigue~possible interruption|cansancio~posible interrupción','lavoro terminato~contrasto|work completed~contrast|trabajo terminado~contraste'],
 'La seconda parte smentisce una previsione plausibile. Un avversativo rende visibile il contrasto. Sono possibili anche formulazioni equivalenti.|The second clause overturns a plausible expectation. An adversative connector signals the contrast. Equivalent wording is also possible.|La segunda parte contradice una expectativa razonable. Un conector adversativo marca el contraste. También caben expresiones equivalentes.')
 blocco(2,'Precisa che funzione ha la seconda parte rispetto alla prima. Distingui spiegazione, conseguenza, contrasto e riformulazione.|State the function of the second clause relative to the first. Distinguish explanation, consequence, contrast and restatement.|Indica la función de la segunda parte con respecto a la primera. Distingue explicación, consecuencia, contraste y reformulación.',[
 'Il turno salta perché~manca il tecnico.=spiegazione|The shift is cancelled~as the technician is absent.=explanation|Se cancela el turno porque~falta el técnico.=explicación',
 'Il treno è fermo,~quindi arriverò tardi.=conseguenza|The train has stopped,~so I will arrive late.=consequence|El tren está parado,~así que llegaré tarde.=consecuencia',
 'È gratuito, cioè~non costa nulla.=riformulazione|It is free, that is,~it costs nothing.=restatement|Es gratuito, es decir,~no cuesta nada.=reformulación',
 'Ha studiato molto,~tuttavia ha dei dubbi.=contrasto|She studied hard,~yet she has doubts.=contrast|Estudió mucho,~pero tiene dudas.=contraste',
 'La sala è vuota,~infatti sono usciti tutti.=spiegazione|The room is empty~because everyone left.=explanation|La sala está vacía,~pues todos han salido.=explicación',
 'La strada è chiusa,~dunque deviamo.=conseguenza|The road is closed,~so we take a detour.=consequence|La calle está cortada,~así que nos desviamos.=consecuencia'
 ])
 blocco(3,'Riscrivi la frase invertendo le due proposizioni e conservando il rapporto tra causa ed effetto. Il risultato dà una versione possibile.|Reverse the order of the clauses while preserving cause and effect. The result gives a possible version.|Invierte el orden de las proposiciones sin cambiar la relación de causa y efecto. El resultado da una versión posible.',[
 'Piove, quindi mi copro.=Mi copro perché piove.|It rains, so I cover up.=I cover up because it rains.|Llueve, así que me cubro.=Me cubro porque llueve.',
 'Resto perché è tardi.=È tardi, quindi resto.|I stay because it is late.=It is late, so I stay.|Me quedo porque es tarde.=Es tarde, así que me quedo.',
 'Ho fame, dunque mangio.=Mangio perché ho fame.|I am hungry, so I eat.=I eat because I am hungry.|Tengo hambre, así que como.=Como porque tengo hambre.',
 'Leggo perché ho tempo.=Ho tempo, quindi leggo.|I read because I have time.=I have time, so I read.|Leo porque tengo tiempo.=Tengo tiempo, así que leo.',
 'Il bus tarda, perciò~andiamo a piedi.=Andiamo a piedi perché~il bus tarda.|The bus is late,~so we walk.=We walk because~the bus is late.|El bus se retrasa,~así que caminamos.=Caminamos porque~el bus se retrasa.',
 'Corro perché~il treno parte.=Il treno parte,~quindi corro.|I run because~the train is leaving.=The train is leaving,~so I run.|Corro porque~sale el tren.=Sale el tren,~así que corro.',
 'C’è un guasto,~quindi ci fermiamo.=Ci fermiamo perché~c’è un guasto.|There is a fault,~so we stop.=We stop because~there is a fault.|Hay una avería,~así que paramos.=Paramos porque~hay una avería.'
 ],['causa = guasto|cause = fault|causa = avería','effetto = sosta|effect = stop|efecto = parada'],
 'La causa rimane il guasto anche se viene citata per ultima. Scegli un connettivo che introduca la ragione della sosta.|The fault remains the cause even when it comes last. Choose a connective that introduces the reason for stopping.|La avería sigue siendo la causa aunque aparezca al final. Elige un conector que introduzca el motivo de la parada.')
 const verdetti=['vero|true|verdadero','falso|false|falso','non deducibile|undetermined|no se deduce']
 const verifica=tr(' Giudica ogni frase come vera, falsa o non deducibile.| Judge each statement as true, false or undetermined.| Clasifica cada frase como verdadera, falsa o no deducible.')
 function brano(l,t,quesiti,chiavi,passi,nota) {
   if(quesiti.length!==chiavi.length)throw Error(t)
   blocco(l,tr(t).map((u,i)=>u+verifica[i]),quesiti.map((r,j)=>tr(r).map((v,i)=>v+'='+tr(verdetti[Number(chiavi[j])])[i]).join('|')),passi,nota)
 }
 parte('lettura','Leggere un avviso|Reading a notice|Leer un aviso',['vero-falso-non-deducibile','conoscenze-personali','parole-spia'])
 brano(1,'La mostra apre martedì e giovedì dalle 10 alle 16. Lunedì è chiusa. Il biglietto intero costa sei euro.|The exhibition opens on Tuesday and Thursday from 10 am to 4 pm. It is closed on Monday. A full-price ticket costs six euros.|La exposición abre los martes y jueves de 10 a 16. Los lunes cierra. La entrada general cuesta seis euros.',[
 'Lunedì si entra alle 11.|Entry on Monday at 11 am.|Se entra el lunes a las 11.',
 'Martedì apre alle 10.|It opens Tuesday at 10 am.|El martes abre a las 10.',
 'I minori entrano gratis.|Minors enter free.|Los menores entran gratis.',
 'Giovedì alle 15 è aperta.|It is open Thursday at 3 pm.|El jueves a las 15 se entra.',
 'Il prezzo intero è 8 euro.|Full price is 8 euros.|La entrada cuesta 8 euros.',
 'Venerdì resta chiusa.|It is closed on Friday.|El viernes está cerrada.',
 'Esiste una tariffa ridotta.|A reduced fare is available.|Hay una tarifa reducida.'
 ],'1020122',['prezzo intero~sei euro|full price~six euros|precio general~seis euros','sconti citati~nessuno|discounts mentioned~none|descuentos mencionados~ninguno'],
 'Il testo specifica il prezzo intero. È possibile sia che esistano riduzioni sia che tutti paghino lo stesso prezzo.|The notice gives the full price. Discounts are compatible with the notice, as is everyone paying the same price.|El aviso indica el precio general. Es posible tanto que haya descuentos como que todos paguen lo mismo.')
 brano(2,'Il laboratorio ha esattamente dodici iscritti. Otto seguono il turno del mattino e gli altri quello del pomeriggio. Lia segue il mattino e Teo il pomeriggio. Ogni iscritto segue un solo turno.|The lab has exactly twelve students. Eight take the morning session and the rest take the afternoon session. Lia attends in the morning and Teo in the afternoon. Each student takes one session only.|El taller tiene exactamente doce inscritos. Ocho asisten por la mañana y el resto por la tarde. Lia asiste por la mañana y Teo por la tarde. Cada persona asiste a un solo turno.',[
 'Quattro seguono il~pomeriggio.|Four attend in the~afternoon.|Cuatro asisten por~la tarde.',
 'Teo è il più giovane.|Teo is the youngest.|Teo es el más joven.',
 'Lia e Teo sono~nello stesso turno.|Lia and Teo are~in the same session.|Lia y Teo están~en el mismo turno.',
 'Teo ha tre compagni~di turno.|Teo shares his session~with three others.|Teo comparte su turno~con otras tres personas.',
 'I due turni durano~lo stesso tempo.|Both sessions have~the same length.|Los dos turnos duran~lo mismo.',
 'Tutti seguono il mattino.|All attend in the morning.|Todos van por la mañana.'
 ],'021021')
 brano(3,'Solo chi prenota può usare la sala. Chi prenota e presenta il tesserino può usarla. Ada ha prenotato. Bruno usa la sala. Cleo non ha prenotato. Nessun altro dato è noto.|Only people with a booking may use the room. A booking and a card shown together guarantee access. Ada has booked. Bruno uses the room. Cleo has no booking. Nothing else is known.|Solo quien reserva puede usar la sala. Reservar y mostrar el carné garantiza el acceso. Ada ha reservado. Bruno usa la sala. Cleo no ha reservado. No se sabe nada más.',[
 'Bruno ha prenotato.|Bruno has a booking.|Bruno ha reservado.',
 'Cleo può usare la sala.|Cleo may use the room.|Cleo puede usar la sala.',
 'Ada ha mostrato la tessera.|Ada showed her card.|Ada mostró el carné.',
 'Se Ada mostra la tessera~può usare la sala.|If Ada shows her card~she may use the room.|Si Ada muestra el carné~puede usar la sala.',
 'Cleo ha la tessera.|Cleo has a card.|Cleo tiene carné.',
 'Chi non prenota~può usare la sala.|People without bookings~may use the room.|Quien no reserva~puede usar la sala.',
 'Bruno ha mostrato~la tessera.|Bruno showed~his card.|Bruno mostró~el carné.'
 ],'0120212',['uso implica prenotazione|use implies booking|uso implica reserva','prenotazione e tessera~garantiscono accesso|booking and card~guarantee access|reserva y carné~garantizan acceso'],
 'Il primo vincolo permette di dedurre la prenotazione di Bruno. Il secondo descrive un modo sicuro per entrare e lascia aperta la possibilità di altri modi con prenotazione.|The first rule implies Bruno booked. The second gives a guaranteed way to enter and leaves open other ways involving a booking.|La primera regla implica que Bruno reservó. La segunda garantiza una vía de acceso y deja abiertas otras con reserva.')

 parte('limiti','Quantificatori ed eccezioni|Quantifiers and exceptions|Cuantificadores y excepciones',['parole-spia','vero-falso-non-deducibile','metodi-rapidi'])
 brano(1,'Nel deposito ci sono esattamente dieci biciclette. Almeno sette sono rosse e al massimo due sono blu. Ogni bicicletta ha un solo colore.|There are exactly ten bicycles in storage. At least seven are red and at most two are blue. Each bicycle has one colour.|En el almacén hay exactamente diez bicicletas. Al menos siete son rojas y como máximo dos son azules. Cada bicicleta tiene un solo color.',[
 'Sono rosse esattamente sei.|Six are red in total.|Hay seis rojas en total.',
 'Esiste una bici blu.|There is a blue bike.|Hay una bicicleta azul.',
 'Almeno otto non sono blu.|At least eight are not blue.|Al menos ocho no son azules.',
 'Tutte sono rosse.|All are red.|Todas son rojas.',
 'Tre sono blu.|Three are blue.|Tres son azules.',
 'Le rosse sono più delle blu.|There are more red than blue.|Hay más rojas que azules.'
 ],'120210')
 brano(2,'Tutti i moduli della cartella sono firmati tranne due. Ci sono esattamente nove moduli. Uno dei due senza firma è il modulo K. Il modulo L è firmato.|Every form in the folder is signed except two. There are exactly nine forms. One of the two unsigned forms is K. Form L is signed.|Todos los impresos de la carpeta están firmados salvo dos. Hay exactamente nueve. Uno de los dos sin firma es K. El impreso L está firmado.',[
 'Sette sono firmati.|Seven are signed.|Siete están firmados.',
 'K è firmato.|K is signed.|K está firmado.',
 'L è il primo in ordine.|L is first in order.|L es el primero.',
 'Togliendo K restano~otto moduli firmati.|Removing K leaves~eight signed forms.|Al quitar K quedan~ocho impresos firmados.',
 'Ci sono almeno sei firme~su moduli diversi.|At least six signatures~are on different forms.|Hay al menos seis firmas~en distintos impresos.',
 'Una persona sola ha~firmato tutti e sette.|One person signed~all seven.|Una sola persona~firmó los siete.',
 'Togliendo L restano~due moduli senza firma.|Removing L leaves~two unsigned forms.|Al quitar L quedan~dos impresos sin firma.'
 ],'0121020',['9 − 2 = 7|9 − 2 = 7|9 − 2 = 7','L è nel gruppo di sette.|L is one of the seven.|L está entre los siete.'],
 'Togliere L cambia solo il numero dei moduli firmati. Dei restanti otto, sei sono firmati e due sono ancora senza firma.|Removing L changes only the signed count. Of the eight left, six are signed and two are still unsigned.|Quitar L solo cambia la cantidad de impresos firmados. De los ocho restantes, seis están firmados y dos siguen sin firma.')
 brano(3,'Tutti gli esperti del gruppo tranne Eva parlano francese. Eva è un’esperta e non parla francese. Alcuni esperti parlano sia francese sia tedesco. Nessuno di coloro che parlano tedesco è un apprendista.|All experts in the group except Eva speak French. Eva is an expert who does not speak French. Some experts speak both French and German. No German speaker is a trainee.|Todos los expertos del grupo salvo Eva hablan francés. Eva es experta y no habla francés. Algunos expertos hablan francés y alemán. Nadie que hable alemán es aprendiz.',[
 'Eva parla tedesco.|Eva speaks German.|Eva habla alemán.',
 'Ogni esperto parla~francese.|Every expert speaks~French.|Todo experto habla~francés.',
 'Almeno un esperto~non è apprendista.|At least one expert~is not a trainee.|Al menos un experto~no es aprendiz.',
 'Ci sono apprendisti.|There are trainees.|Hay aprendices.',
 'Un apprendista~parla tedesco.|A trainee speaks~German.|Un aprendiz habla~alemán.',
 'Almeno una persona~parla entrambe le lingue.|At least one person~speaks both languages.|Al menos una persona~habla ambos idiomas.',
 'Nessun esperto è~apprendista.|No expert is~a trainee.|Ningún experto es~aprendiz.'
 ],'2102102',['chi parla tedesco~è escluso dagli apprendisti|German speakers~cannot be trainees|quien habla alemán~no es aprendiz','degli altri esperti~manca il dato|for the other experts~we lack that information|de los demás expertos~falta ese dato'],
 'Il divieto riguarda chi parla tedesco. Il testo permette sia un gruppo senza apprendisti sia un gruppo in cui un esperto che non parla tedesco è apprendista.|The exclusion concerns German speakers. The text allows both a group without trainees and one in which an expert who does not speak German is a trainee.|La exclusión afecta a quienes hablan alemán. El texto permite tanto un grupo sin aprendices como uno en el que un experto que no habla alemán es aprendiz.')
 parte('argomenti','Premesse e conclusioni|Premises and conclusions|Premisas y conclusiones',['premesse-e-conclusione','assunzione-implicita','prova-della-negazione','assunzione-troppo-forte'])
 blocco(1,'Riporta solo la conclusione di ogni ragionamento, anche quando compare per prima.|Give only the conclusion of each argument, even when it comes first.|Indica solo la conclusión de cada razonamiento, aunque aparezca primero.',[
 'La via è chiusa, dunque~serve una deviazione.=Serve una deviazione.|The road is closed, so~we need a detour.=We need a detour.|La calle está cortada,~así que hay que desviarse.=Hay que desviarse.',
 'Restiamo qui perché~il ponte è chiuso.=Restiamo qui.|We stay here because~the bridge is closed.=We stay here.|Nos quedamos aquí porque~el puente está cerrado.=Nos quedamos aquí.',
 'È domenica, quindi~la scuola è chiusa.=La scuola è chiusa.|It is Sunday, so~the school is closed.=The school is closed.|Es domingo, por tanto~la escuela está cerrada.=La escuela está cerrada.',
 'Serve una sala più grande,~infatti siamo in cento.=Serve una sala più grande.|We need a larger room~as there are a hundred of us.=We need a larger room.|Hace falta otra sala mayor,~pues somos cien.=Hace falta otra sala mayor.',
 'I dati coincidono,~perciò confermo il totale.=Confermo il totale.|The figures agree,~so I confirm the total.=I confirm the total.|Los datos coinciden,~así que confirmo el total.=Confirmo el total.',
 'Prendi il treno,~il volo è stato annullato.=Prendi il treno.|Take the train,~the flight was cancelled.=Take the train.|Toma el tren,~se canceló el vuelo.=Toma el tren.',
 'Dobbiamo ristampare,~il testo è illeggibile.=Dobbiamo ristampare.|We must reprint~as the text is illegible.=We must reprint.|Hay que reimprimir,~pues el texto es ilegible.=Hay que reimprimir.'
 ],['Qual è il dato?|What is the fact?|¿Cuál es el dato?','Il testo è illeggibile.|The text is illegible.|El texto es ilegible.'],
 'Chiedi quale affermazione viene giustificata dall’altra. La difficoltà di lettura spiega la decisione di ristampare.|Ask which statement is supported by the other. The difficulty of reading explains the decision to print again.|Pregunta qué afirmación se apoya en la otra. La dificultad de lectura explica la decisión de volver a imprimir.')
 const ruolo=tr(' Indica se la frase è una premessa esplicita, la conclusione o un’aggiunta assente nel testo.| Identify each statement as an explicit premise, the conclusion or an addition absent from the text.| Indica si la frase es una premisa explícita, la conclusión o un añadido ausente del texto.')
 function classifica(l,t,frasi,chiavi,tipi,suff,passi,nota) {
  blocco(l,tr(t).map((u,i)=>u+suff[i]),frasi.map((r,j)=>tr(r).map((v,i)=>v+'='+tr(tipi[Number(chiavi[j])])[i]).join('|')),passi,nota)
 }
 classifica(2,'Il gruppo conta trenta persone e la sala ha venti posti. Ognuno deve avere una sedia. Dunque la sala non basta.|The group has thirty people and the room seats twenty. Everyone must have a seat. The room is therefore too small.|El grupo tiene treinta personas y la sala dispone de veinte plazas. Todos deben tener asiento. Por tanto la sala es insuficiente.',[
 'La sala non basta.|The room is too small.|La sala es insuficiente.',
 'Si può usare un’altra sala.|Another room is available.|Se dispone de otra sala.',
 'Il gruppo è di trenta.|There are thirty people.|El grupo es de treinta.',
 'Ognuno deve avere una sedia.|Everyone must have a seat.|Todos deben tener asiento.',
 'La sala è gratuita.|The room is free of charge.|La sala es gratuita.',
 'I posti sono venti.|There are twenty seats.|Hay veinte plazas.'
 ],'120020',['premessa|premise|premisa','conclusione|conclusion|conclusión','aggiunta|addition|añadido'],ruolo)
 blocco(3,'Completa il ragionamento con una premessa generale del tipo «tutti» o «nessuno» che colleghi la categoria alla proprietà. Usa soltanto i termini dati.|Supply a general premise using “all” or “none” linking the class to the property. Use only the given terms.|Completa el razonamiento con una premisa general con «todos» o «ninguno» que conecte la clase con la propiedad. Usa solo los términos dados.',[
 'Lia è socia,~quindi ha diritto al voto.=Tutti i soci~hanno diritto al voto.|Lia is a member,~so she can vote.=All members~can vote.|Lia es socia,~por tanto puede votar.=Todos los socios~pueden votar.',
 'Leo è ospite,~dunque non paga.=Nessun ospite paga.|Leo is a guest,~so he does not pay.=No guest pays.|Leo es invitado,~así que no paga.=Ningún invitado paga.',
 'La pratica K è urgente,~quindi ha priorità.=Ogni pratica urgente~ha priorità.|File K is urgent,~so it has priority.=All urgent files~have priority.|El caso K es urgente,~así que tiene prioridad.=Todo caso urgente~tiene prioridad.',
 'Mia è riserva,~dunque non gioca oggi.=Nessuna riserva~gioca oggi.|Mia is a reserve,~so she does not play today.=No reserve~plays today.|Mia es suplente,~así que hoy no juega.=Ningún suplente~juega hoy.',
 'Il bus B è notturno,~quindi ferma qui.=Tutti i bus notturni~fermano qui.|Bus B is a night bus,~so it stops here.=All night buses~stop here.|El bus B es nocturno,~por tanto para aquí.=Todo bus nocturno~para aquí.',
 'Il file F è scaduto,~perciò non si apre.=Nessun file scaduto~si apre.|File F has expired,~so it will not open.=No expired file~opens.|El archivo F ha caducado,~así que no se abre.=Ningún archivo caducado~se abre.',
 'Eva è tutor,~quindi ha un badge.=Tutti i tutor~hanno un badge.|Eva is a tutor,~so she has a badge.=All tutors~have a badge.|Eva es tutora,~así que tiene credencial.=Todos los tutores~tienen credencial.'
 ],['categoria~tutor|class~tutors|clase~tutores','proprietà~avere un badge|property~having a badge|propiedad~tener credencial'],
 'La regola generale rende valido il passaggio al caso singolo. Sarebbe eccessivo aggiungere che soltanto i tutor hanno un badge.|The general rule licenses the inference for this person. Adding that only tutors have badges would go further than needed.|La regla general justifica el paso al caso individual. Añadir que solo los tutores tienen credencial iría más allá de lo necesario.')

 parte('evidenze','Valutare una nuova informazione|Assessing new evidence|Valorar información nueva',['rafforzare-indebolire','legame-con-le-condizioni','affermazioni-irrilevanti'])
 const effetti=['rafforza|strengthens|refuerza','indebolisce|weakens|debilita','irrilevante|irrelevant|irrelevante']
 const influenza=tr(' Considera un dato per volta. Stabilisci se rafforza la tesi, la indebolisce o è irrilevante.| Consider each fact separately. Does it strengthen the claim, weaken it or have no bearing on it?| Considera un dato cada vez. ¿Refuerza la tesis, la debilita o resulta irrelevante?')
 classifica(1,'La biblioteca sostiene che aprire la domenica attiri lettori che non possono venire nei giorni feriali.|The library claims that Sunday opening attracts readers who cannot visit on weekdays.|La biblioteca sostiene que abrir el domingo atrae a lectores que no pueden acudir entre semana.',[
 'Molti lettori domenicali~lavorano negli altri orari.|Many Sunday readers work~during the other hours.|Muchos lectores del domingo~trabajan el resto del tiempo.',
 'La facciata è verde.|The façade is green.|La fachada es verde.',
 'Tutti i lettori domenicali~vengono già il lunedì.|Every Sunday visitor~already comes on Monday.|Todos los del domingo~ya acuden los lunes.',
 'Nessuno entra di domenica.|Nobody visits on Sundays.|Nadie entra los domingos.',
 'I ripiani sono numerati.|The shelves are numbered.|Los estantes están numerados.',
 'Trenta nuovi utenti~sono liberi solo domenica.|Thirty new visitors~are free only on Sundays.|Treinta usuarios nuevos~solo tienen libre el domingo.',
 'Chi entra di domenica~è disponibile ogni giorno.|Every Sunday visitor~is free every day.|Quien viene los domingos~está libre todos los días.'
 ],'0211201',effetti,influenza,['tesi~raggiungere chi è occupato|claim~reach busy readers|tesis~llegar a lectores ocupados','dato~nessun vincolo di orario|evidence~no time constraints|dato~sin restricciones horarias'],
 'La tesi riguarda un pubblico specifico. Se tutte le persone osservate hanno altri giorni disponibili, il dato va contro la tesi anche quando la sala è piena.|The claim concerns a particular audience. If all observed visitors have other days available, the evidence counts against the claim even with a full room.|La tesis se refiere a un público concreto. Si todos los visitantes observados disponen de otros días, el dato debilita la tesis incluso con la sala llena.')
 classifica(2,'Da quando sono partiti i promemoria, le assenze agli appuntamenti sono diminuite. L’ufficio attribuisce il calo ai messaggi.|Since reminders began, fewer people have missed appointments. The office attributes the drop to the messages.|Desde que se envían recordatorios han disminuido las ausencias a las citas. La oficina atribuye la bajada a los mensajes.',[
 'I messaggi non sono~mai stati consegnati.|The messages were~never delivered.|Los mensajes nunca~se entregaron.',
 'A parità di condizioni~migliora solo chi li riceve.|All else equal, only the~recipients improve.|En condiciones iguales~solo mejoran los receptores.',
 'La sede ha tre ingressi.|The office has three doors.|La sede tiene tres entradas.',
 'Il calo era già in corso~prima del primo invio.|The decline had begun~before the first reminder.|El descenso ya había empezado~antes del primer envío.',
 'Il logo contiene due colori.|The logo has two colours.|El logo tiene dos colores.',
 'In un altro test casuale~il gruppo avvisato va meglio.|In another randomised test~the notified group does best.|En otra prueba aleatoria~mejora el grupo avisado.'
 ],'102120',effetti,influenza)
 classifica(3,'Dopo un corso facoltativo, chi lo ha seguito ha voti più alti di chi non lo ha seguito. Il responsabile conclude che sia stato il corso ad aumentare i voti.|After an optional course, attendees score higher than non-attendees. The director concludes that the course raised the scores.|Tras un curso optativo, los asistentes obtienen notas más altas que los demás. El director concluye que el curso elevó las notas.',[
 'Lo stesso divario~esisteva già prima.|The same gap~already existed before.|La misma diferencia~ya existía antes.',
 'Il corso ha un titolo breve.|The course has a short title.|El título del curso es breve.',
 'A parità di voto iniziale~migliora di più chi frequenta.|For equal starting scores~attendees improve more.|A igual nota inicial~mejoran más los asistentes.',
 'I frequentanti hanno avuto~una prova più facile.|Attendees were given~an easier test.|Los asistentes tuvieron~una prueba más fácil.',
 'Il corso si chiama Alfa.|The course is called Alpha.|El curso se llama Alfa.',
 'Un secondo studio casuale~conferma il beneficio.|A second randomised study~confirms the benefit.|Otro estudio aleatorio~confirma el beneficio.',
 'Si sono iscritti soltanto~i migliori del test iniziale.|Only the highest initial~scorers signed up.|Solo se matricularon~los mejores del test inicial.'
 ],'1201201',effetti,influenza,['gruppi già diversi~prima del corso|groups already different~before the course|grupos ya distintos~antes del curso','ipotesi alternativa~preparazione iniziale|alternative explanation~initial preparation|explicación alternativa~preparación inicial'],
 'L’autoselezione offre una spiegazione alternativa del divario finale. Il corso potrebbe essere utile, ma questo confronto da solo lascia aperto il dubbio.|Self-selection offers another explanation for the final gap. The course may help, but this comparison leaves the issue open.|La autoselección ofrece otra explicación de la diferencia final. El curso puede ser útil, pero esta comparación deja abierta la duda.')
 parte('controlli','Controlli rapidi sul testo|Quick checks on a text|Comprobaciones rápidas del texto',['metodi-rapidi','parole-spia','assunzione-implicita','prova-della-negazione'])
 blocco(1,'Riscrivi ciascun vincolo indicando l’estremo ammesso. Usa numeri interi e specifica se si tratta di un minimo o di un massimo.|Rewrite each condition using its allowed endpoint. Use integers and say whether it is a minimum or a maximum.|Reescribe cada condición con el extremo admitido. Usa enteros e indica si es mínimo o máximo.',[
 'meno di 20 persone=massimo 19|fewer than 20 people=maximum 19|menos de 20 personas=máximo 19',
 'più di 12 pratiche=minimo 13|more than 12 files=minimum 13|más de 12 expedientes=mínimo 13',
 'non oltre 9 tentativi=massimo 9|no more than 9 attempts=maximum 9|no más de 9 intentos=máximo 9',
 'almeno 6 consegne=minimo 6|at least 6 deliveries=minimum 6|al menos 6 entregas=mínimo 6',
 'non meno di 15 firme=minimo 15|no fewer than 15 signatures=minimum 15|no menos de 15 firmas=mínimo 15',
 'sotto le 50 unità=massimo 49|below 50 units=maximum 49|por debajo de 50 unidades=máximo 49'
 ])
 brano(2,'L’avviso dice che il pass dura esattamente cinque giorni consecutivi, compreso quello di attivazione. Ada lo attiva lunedì. Il pass permette un solo ingresso al giorno.|A pass lasts exactly five consecutive days, including the activation day. Ada activates it on Monday. It allows just one admission per day.|El pase dura exactamente cinco días consecutivos, incluido el día de activación. Ada lo activa el lunes. Permite una sola entrada al día.',[
 'Il pass vale venerdì.|The pass is valid on Friday.|El pase vale el viernes.',
 'Ada entra martedì.|Ada visits on Tuesday.|Ada entra el martes.',
 'Il pass vale sabato.|It is valid on Saturday.|El pase vale el sábado.',
 'Ada può entrare due volte~nello stesso giorno.|Ada may enter twice~on the same day.|Ada puede entrar dos veces~el mismo día.',
 'Il lunedì conta come~primo giorno.|Monday counts as~the first day.|El lunes cuenta como~primer día.',
 'Ada usa tutti gli ingressi.|Ada uses all admissions.|Ada usa todas las entradas.',
 'Ada ha fatto almeno~un ingresso.|Ada has made at least~one visit.|Ada ha entrado al menos~una vez.'
 ],'0211022',['azione certa~attivazione|known action~activation|acción segura~activación','azione possibile~ingresso|possible action~admission|acción posible~entrada'],
 'Il testo separa la validità dal comportamento di Ada. Un pass attivo può restare inutilizzato per tutta la sua durata.|The notice separates validity from Ada’s behaviour. An active pass can remain unused for its entire life.|El aviso distingue la validez de la conducta de Ada. Un pase activo puede quedar sin usar durante toda su vigencia.')
 const prova=tr(' Per ogni frase, negala mentalmente. Indica se è necessaria al piano o se il piano può riuscire anche senza di essa.| Mentally negate each statement. Say whether it is required for the plan or the plan can work without it.| Niega mentalmente cada afirmación. Indica si es necesaria para el plan o si el plan puede funcionar sin ella.')
 classifica(3,'Un ufficio vuole consegnare a ciascuno dei venti partecipanti una copia da stampare e distribuire durante la riunione. Usa solo la stampante della sala e parte senza copie. Ciascuna copia richiede un foglio e tutti sono presenti.|An office wants to print and hand out a copy to each of twenty participants during a meeting. It starts with no copies and uses only the room printer. Each copy needs one sheet and everyone is present.|Una oficina quiere imprimir y entregar una copia a cada uno de los veinte asistentes durante la reunión. Empieza sin copias y usa solo la impresora de la sala. Cada copia requiere una hoja y todos están presentes.',[
 'La stampante è nuova.|The printer is new.|La impresora es nueva.',
 'Si possono usare~almeno venti fogli.|At least twenty sheets~can be used.|Se pueden usar~al menos veinte hojas.',
 'Tutti hanno una penna.|Everyone has a pen.|Todos tienen bolígrafo.',
 'La stampante funziona~durante la riunione.|The printer works~during the meeting.|La impresora funciona~durante la reunión.',
 'La stampa è a colori.|The print is in colour.|La impresión es en color.',
 'Il tempo basta per~stampare venti copie.|There is time to~print twenty copies.|Da tiempo a imprimir~veinte copias.',
 'Ci sono esattamente~venti fogli disponibili.|Exactly twenty sheets~are available.|Hay exactamente~veinte hojas disponibles.'
 ],'1010101',['necessaria|required|necesaria','non necessaria|not required|no necesaria'],prova,
 ['negazione~il numero è diverso da 20|negation~the count differs from 20|negación~el número no es 20','controesempio~21 fogli disponibili|counterexample~21 sheets available|contraejemplo~21 hojas disponibles'],
 'Con ventuno fogli il piano può ancora riuscire. La parola «esattamente» impone un limite superfluo. Bastano almeno venti fogli utilizzabili.|With twenty-one sheets the plan can still succeed. The word “exactly” imposes an unnecessary limit. At least twenty usable sheets suffice for the paper requirement.|Con veintiuna hojas el plan aún puede funcionar. La palabra «exactamente» impone una restricción innecesaria. Bastan al menos veinte hojas utilizables.')
}
