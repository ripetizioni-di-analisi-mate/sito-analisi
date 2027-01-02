import { lettura } from '../../lettura.mjs';

export default function(b) {
  const brano=lettura(b);
  const {parte}=b;
  parte('genere','Informare e sostenere una tesi|Informing and arguing a case|Informar y defender una tesis|Informieren und argumentieren',['brano-e-quesiti','testo-informativo','testo-argomentativo','tesi-e-argomenti']);
  brano(
    'Al mercato del pesce ogni cassa ha un codice. / Il banditore indica il prezzo iniziale. / In assenza di offerte il prezzo scende a intervalli regolari. / Il primo compratore che accetta il prezzo ottiene la cassa. / Un registro associa il codice al prezzo conclusivo. | At the fish market each crate has a code. / The auctioneer announces the opening price. / Without bids the price falls at regular intervals. / The first buyer to accept the price gets the crate. / A register links its code to the closing price. | En la lonja cada caja lleva un código. / El subastador anuncia el precio inicial. / Sin ofertas el precio baja a intervalos regulares. / El primer comprador que acepta el precio recibe la caja. / Un registro vincula el código al precio final. | Auf dem Fischmarkt trägt jede Kiste einen Code. / Der Auktionator nennt den Startpreis. / Ohne Gebote sinkt der Preis in festen Abständen. / Wer zuerst zustimmt, erhält die Kiste. / Ein Register verbindet den Code mit dem Endpreis.',
    [
      [2,'Chi apre la vendita|Who opens the sale|Quién inicia la venta|Wer den Verkauf eröffnet'],
      [4,'Criterio di assegnazione|Allocation rule|Regla de adjudicación|Zuschlagsregel'],
      [3,'Meccanismo in assenza di acquirenti|Mechanism without bidders|Mecanismo sin postores|Ablauf ohne Gebote'],
      [5,'Fonte per ricostruire il prezzo finale|Source for tracing the closing price|Fuente del precio final|Quelle für den Endpreis'],
      ['=1','Ogni cassa è codificata.|Each crate is coded.|Cada caja tiene código.|Jede Kiste hat einen Code.'],
      ['-3','Senza offerte il prezzo aumenta.|Without bids the price rises.|Sin ofertas el precio sube.|Ohne Gebote steigt der Preis.'],
      ['+45','Si registra il prezzo accettato dal compratore vincente.|The successful buyer’s accepted price is recorded.|Se registra el precio aceptado por el ganador.|Der vom Käufer akzeptierte Preis wird erfasst.'],
      ['?','Il calo è sempre di un euro.~entità del ribasso|Each drop is one euro.~size of drop|Cada bajada es de un euro.~importe|Der Preis sinkt jeweils um einen Euro.~Höhe der Senkung']
    ],
    'Il brano raccomanda il metodo o ne descrive il funzionamento?~Descrive la procedura di vendita.|Does the text recommend the method or describe it?~It describes the sales process.|¿El texto recomienda el método o lo describe?~Describe el procedimiento de venta.|Empfiehlt oder beschreibt der Text das Verfahren?~Er beschreibt den Verkaufsablauf.',[3,4],
    'La variazione del prezzo e il criterio di assegnazione sono regole operative. Manca un giudizio sul loro valore rispetto ad altri sistemi.|Price changes and allocation are operating rules. There is no judgement about their merits relative to other systems.|El cambio de precio y la adjudicación son reglas operativas. Falta un juicio sobre su valor frente a otros sistemas.|Preisänderung und Zuschlag sind Verfahrensregeln. Eine Bewertung im Vergleich zu anderen Systemen fehlt.');
  brano(
    'A mio avviso il consorzio dovrebbe introdurre casse a rendere. / Ogni settimana i soci comprano nuovi contenitori. / Due frutticoltori sperimentano già il riuso. / Dopo cinque viaggi le loro casse sono ancora integre. / Propongo una prova collettiva prima di un acquisto su larga scala. | In my view the consortium should introduce returnable crates. / Members buy new containers every week. / Two fruit growers already test reuse. / After five trips their crates are still intact. / I propose a group trial before any large purchase. | A mi juicio el consorcio debería usar cajas retornables. / Cada semana los socios compran envases nuevos. / Dos fruticultores ya ensayan la reutilización. / Tras cinco viajes sus cajas siguen intactas. / Propongo una prueba colectiva antes de una compra masiva. | Meines Erachtens sollte der Verbund Mehrwegkisten einführen. / Die Mitglieder kaufen jede Woche neue Behälter. / Zwei Obstbauern erproben bereits die Wiederverwendung. / Nach fünf Fahrten sind ihre Kisten noch intakt. / Vor einem Großeinkauf schlage ich einen gemeinsamen Test vor.',
    [
      [1,'Tesi di apertura|Opening claim|Tesis inicial|Eingangsthese'],
      [2,'Acquisto ricorrente|Recurring purchase|Compra recurrente|Wiederkehrender Kauf'],
      [3,'Esempio di iniziativa individuale|Example of individual initiative|Ejemplo de iniciativa particular|Beispiel für Eigeninitiative'],
      [5,'Proposta per il consorzio prima dell’acquisto|Proposal before a large purchase|Propuesta previa a la compra|Vorschlag vor dem Großeinkauf'],
      ['=4','Le casse hanno retto cinque viaggi.|The crates survived five trips.|Las cajas resistieron cinco viajes.|Die Kisten hielten fünf Fahrten stand.'],
      ['+34','I contenitori ancora integri sono quelli della prova dei frutticoltori.|The intact containers belong to the fruit growers’ trial.|Las cajas intactas son las del ensayo de los fruticultores.|Die intakten Behälter stammen aus dem Test der Obstbauern.'],
      ['-5','L’autore propone il grande acquisto prima della prova collettiva.|The author proposes buying in bulk before the group trial.|El autor propone la compra masiva antes de la prueba colectiva.|Der Autor schlägt den Großeinkauf vor dem gemeinsamen Test vor.'],
      ['?','Il riuso ha già dimezzato le spese.~costi osservati|Reuse has halved expenses.~cost data|El reúso ha reducido el gasto a la mitad.~costes|Mehrweg hat die Kosten halbiert.~Kostendaten']
    ],
    'Quale risultato concreto dà sostegno alla proposta iniziale?~Le casse resistono a più viaggi.|What concrete result supports the opening proposal?~The crates withstand several trips.|¿Qué resultado concreto apoya la propuesta inicial?~Las cajas resisten varios viajes.|Welcher Befund stützt den ersten Vorschlag?~Die Kisten halten mehrere Fahrten aus.',[1,4],
    'L’esempio documenta la resistenza delle casse e rende plausibile il riuso. I costi di una diffusione generale restano da confrontare.|The example shows durability and makes reuse plausible. The costs of wider adoption remain to be compared.|El ejemplo demuestra resistencia y hace plausible la reutilización. Falta comparar los costes de extenderla.|Das Beispiel belegt Haltbarkeit und macht die Wiederverwendung plausibel. Ein Kostenvergleich für den breiten Einsatz fehlt.');

  parte('informazioni','Dati dichiarati e impliciti|Stated and implied facts|Datos explícitos e implícitos|Explizite und implizite Angaben',['informazione-esplicita','informazione-implicita']);
  brano(
    'Un caffè offre una tessera gratuita. / A ogni colazione pagata corrisponde un timbro. / Con sei timbri si ottiene un tè in omaggio. / La tessera di Lia ne porta già cinque. / I timbri non scadono. | A café offers a free card. / Each paid breakfast earns one stamp. / Six stamps earn a free tea. / Lia’s card already has five. / Stamps never expire. | Una cafetería ofrece una tarjeta gratuita. / Cada desayuno pagado da un sello. / Seis sellos dan derecho a un té gratis. / La tarjeta de Lia ya lleva cinco. / Los sellos no caducan. | Ein Café bietet eine kostenlose Karte an. / Für jedes bezahlte Frühstück gibt es einen Stempel. / Für sechs Stempel gibt es einen Tee gratis. / Auf Lias Karte sind schon fünf. / Die Stempel verfallen nie.',
    [
      [1,'Costo della tessera|Card fee|Coste de la tarjeta|Kosten der Karte'],
      [4,'Saldo di Lia|Lia’s balance|Saldo de Lia|Lias Guthaben'],
      [2,'Regola di accumulo|Earning rule|Cómo acumular sellos|Sammelregel'],
      [5,'Validità nel tempo|Validity over time|Plazo de validez|Gültigkeitsdauer'],
      ['=3','Il premio è un tè.|The reward is tea.|El premio es un té.|Die Prämie ist ein Tee.'],
      ['-1','La tessera costa due euro.|The card costs two euros.|La tarjeta cuesta dos euros.|Die Karte kostet zwei Euro.'],
      ['?','Il tè si può ritirare anche la sera.~orari di ritiro|Tea is available in the evening too.~redemption hours|El té se puede pedir también de noche.~horarios de canje|Den Tee gibt es auch abends.~Einlösezeiten'],
      ['+34','A Lia manca un timbro per il tè.|Lia is one stamp short of a tea.|A Lia le falta un sello para el té.|Lia fehlt ein Stempel für den Tee.']
    ],
    'A Lia basta pagare un’altra colazione per maturare il premio?~Sì, raggiunge i sei timbri.|Will paying for one more breakfast earn Lia the reward?~Yes, she will reach six stamps.|¿Le basta a Lia con pagar otro desayuno para ganar el premio?~Sí, llegará a seis sellos.|Reicht Lia ein weiteres bezahltes Frühstück für die Prämie?~Ja, sie erreicht sechs Stempel.',[4,2,3],
    'Parti dal saldo, applica la regola di accumulo e confronta il totale con la soglia.|Start with the balance, add the new stamp and compare with the threshold.|Parte del saldo, añade el sello y compara con el umbral.|Addiere zum Bestand den neuen Stempel und prüfe die Schwelle.');
  brano(
    'Il laboratorio emette fatture il venerdì. / Quelle emesse entro il 15 sono pagate a fine mese. / Le successive sono pagate il 10 del mese seguente. / La fattura di Neri è stata emessa il 15 maggio. / Il bonifico è automatico. | The workshop issues invoices on Fridays. / Invoices issued by the 15th are paid at month end. / Later ones are paid on the 10th of the following month. / Neri’s invoice was issued on 15 May. / The bank transfer is automatic. | El taller emite facturas los viernes. / Las emitidas hasta el día 15 inclusive se pagan a fin de mes. / Las posteriores se pagan el día 10 del mes siguiente. / La factura de Neri se emitió el 15 de mayo. / La transferencia es automática. | Die Werkstatt stellt freitags Rechnungen aus. / Bis einschließlich zum 15. ausgestellte Rechnungen werden zum Monatsende bezahlt. / Spätere werden am 10. des Folgemonats bezahlt. / Neris Rechnung wurde am 15. Mai ausgestellt. / Die Überweisung erfolgt automatisch.',
    [
      [4,'Data del singolo caso|Date of the individual case|Fecha del caso concreto|Datum des Einzelfalls'],
      [5,'Modalità di pagamento|Payment method|Forma de pago|Zahlungsweise'],
      [1,'Giorno della settimana|Day of the week|Día de la semana|Wochentag'],
      [3,'Rinvio al mese seguente|Deferral to the next month|Aplazamiento al mes siguiente|Verschiebung auf den Folgemonat'],
      ['-5','Ogni bonifico è manuale.|Every transfer is manual.|Cada transferencia es manual.|Jede Überweisung erfolgt manuell.'],
      ['=2','Il giorno 15 è incluso nella prima fascia.|The first period includes the 15th.|El primer tramo incluye el día 15.|Der erste Zeitraum umfasst den 15.'],
      ['+24','La fattura di Neri è pagata a fine maggio.|Neri’s invoice is paid at the end of May.|La factura de Neri se paga a finales de mayo.|Neris Rechnung wird Ende Mai bezahlt.'],
      ['?','Neri ha ricevuto una seconda fattura.~altre operazioni di Neri|Neri received a second invoice.~other activity by Neri|Neri recibió otra factura.~otras operaciones de Neri|Neri erhielt eine zweite Rechnung.~weitere Vorgänge bei Neri']
    ],
    'Da quando si applica il pagamento differito al mese seguente?~Dal 16, giorno di emissione compreso.|When does payment shift to the next month?~For invoices issued from the 16th inclusive.|¿Desde cuándo se paga al mes siguiente?~Desde el día 16 incluido.|Ab wann gilt die Zahlung im Folgemonat?~Bei Ausstellung ab dem 16. einschließlich.',[2,3],
    'La parola “entro” include il giorno indicato. “Successive” fa partire il secondo gruppo dal giorno dopo.|“By” includes the stated date. “Later” starts the second group on the next day.|“Hasta” con “inclusive” cubre el día límite. Las posteriores empiezan al día siguiente.|„Einschließlich“ erfasst den Stichtag. „Spätere“ beginnt mit dem Folgetag.');

  parte('inferenze','Fin dove arrivano i dati|How far the data reach|Hasta dónde llegan los datos|Reichweite der Daten',['inferenza','controllo-inferenza','portata-delle-affermazioni']);
  brano(
    'Un sondaggio riguarda i clienti di una libreria. / L’invito è partito solo via posta elettronica. / Ha risposto un quinto degli invitati. / Tra i rispondenti la maggioranza preferisce il catalogo digitale. / Il negozio manterrà anche quello cartaceo. | A survey concerns customers of a bookshop. / Invitations went out by email only. / One fifth of invitees replied. / Most respondents prefer the digital catalogue. / The shop will also keep the paper version. | Una encuesta estudia a los clientes de una librería. / La invitación se envió solo por correo electrónico. / Respondió una quinta parte de los invitados. / La mayoría de quienes respondieron prefiere el catálogo digital. / La tienda mantendrá también el de papel. | Eine Umfrage betrifft die Kundschaft einer Buchhandlung. / Die Einladung erfolgte nur per E-Mail. / Ein Fünftel der Eingeladenen antwortete. / Die meisten Antwortenden bevorzugen den digitalen Katalog. / Der Laden behält auch die Papierversion.',
    [
      [2,'Canale di contatto|Contact channel|Canal de contacto|Kontaktweg'],
      [5,'Decisione del negozio|Shop decision|Decisión de la tienda|Entscheidung des Ladens'],
      [3,'Partecipazione effettiva|Actual participation|Participación efectiva|Tatsächliche Beteiligung'],
      [4,'Base della preferenza maggioritaria|Group showing the majority preference|Grupo con la preferencia mayoritaria|Gruppe mit der Mehrheitspräferenz'],
      ['-2','Sono partiti anche inviti per telefono.|Invitations were also made by phone.|También se invitó por teléfono.|Es gab auch telefonische Einladungen.'],
      ['=5','Il catalogo stampato resterà disponibile.|The printed catalogue will remain available.|Seguirá disponible el catálogo impreso.|Der gedruckte Katalog bleibt verfügbar.'],
      ['?','La maggioranza dei clienti preferisce il digitale.~preferenze dei clienti non intervistati|Most customers prefer digital.~preferences of customers outside the survey|La mayoría de clientes prefiere el digital.~opiniones de clientes sin respuesta|Die meisten Kunden bevorzugen die Digitalversion.~Vorlieben der übrigen Kunden'],
      ['+34','Oltre un decimo degli invitati ha espresso preferenza per il digitale.|Over a tenth of invitees expressed a digital preference.|Más de un décimo de los invitados expresó preferencia por el digital.|Mehr als ein Zehntel der Eingeladenen sprach sich für die Digitalversion aus.']
    ],
    'La preferenza è accertata per la maggioranza degli invitati?~No, solo per la maggioranza di chi risponde.|Is a preference established for most invitees?~No, only for most respondents.|¿Está acreditada la preferencia de la mayoría de los invitados?~No, solo de la mayoría de quienes respondieron.|Ist die Vorliebe für die Mehrheit der Eingeladenen belegt?~Nein, nur für die Mehrheit der Antwortenden.',[3,4],
    'Una maggioranza interna al gruppo che risponde può restare una minoranza sul totale. Gli altri quattro quinti tacciono.|A majority among respondents may be a minority overall. The other four fifths are silent.|Una mayoría entre quienes contestan puede ser minoritaria en el total. Los otros cuatro quintos guardan silencio.|Eine Mehrheit unter den Antwortenden kann insgesamt eine Minderheit sein. Die übrigen vier Fünftel schweigen.');
  brano(
    'Ad aprile la piscina ha ridotto il prezzo di ingresso. / Nello stesso mese è tornato in servizio il tram diretto. / Gli ingressi sono aumentati rispetto a marzo. / Il numero di ingressi scolastici è rimasto costante. / Ogni ingresso è scolastico oppure ordinario, mai entrambi. | In April the pool cut admission prices. / The direct tram resumed service that month. / Admissions rose compared with March. / School admissions held steady. / Each admission is either school or regular, never both. | En abril la piscina bajó el precio de entrada. / Ese mes volvió a circular el tranvía directo. / El número de entradas aumentó respecto a marzo. / Las entradas escolares se mantuvieron estables. / Cada entrada es escolar u ordinaria, nunca ambas. | Im April senkte das Bad den Eintrittspreis. / Im selben Monat fuhr die direkte Straßenbahn wieder. / Gegenüber März stiegen die Eintrittszahlen. / Die Zahl der schulischen Eintritte blieb gleich. / Jeder Eintritt ist entweder schulisch oder regulär, nie beides.',
    [
      [1,'Variazione tariffaria|Change in the admission price|Cambio del precio de entrada|Preisänderung'],
      [3,'Confronto fra i totali|Comparison of totals|Comparación de totales|Vergleich der Gesamtzahlen'],
      [2,'Altra novità simultanea|Other simultaneous change|Otro cambio simultáneo|Weitere gleichzeitige Änderung'],
      [5,'Classificazione esaustiva|Exhaustive classification|Clasificación exhaustiva|Vollständige Einteilung'],
      ['=4','Il numero di ingressi scolastici è stabile.|The number of school admissions is steady.|La cifra de entradas escolares es estable.|Die Zahl der schulischen Eintritte ist stabil.'],
      ['-3','Ad aprile gli ingressi sono calati.|Admissions fell in April.|En abril disminuyó el número de entradas respecto a marzo.|Im April sanken die Eintrittszahlen.'],
      ['+345','Gli ingressi ordinari sono aumentati.|Regular admissions rose.|Aumentaron las entradas ordinarias.|Die regulären Eintritte nahmen zu.'],
      ['?','Il calo del prezzo spiega da solo la crescita.~effetti separati|The price cut alone explains the rise.~separate effects|La rebaja por sí sola explica el aumento.~efectos separados|Allein die Preissenkung erklärt den Anstieg.~getrennte Wirkungen']
    ],
    'Perché il confronto con marzo non isola l’effetto del prezzo?~È cambiato anche il collegamento in tram.|Why does comparison with March fail to isolate the price effect?~Tram service also changed.|¿Por qué la comparación con marzo no aísla el efecto del precio?~También cambió el servicio de tranvía.|Warum isoliert der Vergleich mit März den Preiseffekt nicht?~Auch die Straßenbahnverbindung änderte sich.',[1,2,3],
    'I due cambiamenti coincidono. Manca un confronto in cui vari solo la tariffa.|The changes coincide. There is no comparison in which only the price varies.|Los cambios coinciden. Falta una comparación donde solo varíe la tarifa.|Beide Änderungen fallen zusammen. Ein Vergleich bei sonst gleichen Bedingungen fehlt.');

  parte('lessico','Parole, immagini e rinvii|Words, imagery and references|Palabras, imágenes y referencias|Wörter, Bilder und Bezüge',['significato-nel-contesto','prova-di-sostituzione','espressioni-figurate','rinvii-nel-testo']);
  brano(
    'Il panificio tiene in deposito dieci sacchi di scorta. / Questo cuscinetto assorbe piccoli ritardi nelle consegne. / A marzo un ponte è rimasto chiuso per due giorni. / Il camion della farina è arrivato in ritardo. / La scorta ha consentito di lavorare senza interruzioni. | The bakery stores ten spare sacks. / This buffer absorbs short delivery delays. / In March a bridge closed for two days. / The flour truck arrived late. / The reserve allowed work to continue without interruption. | La panadería guarda diez sacos de reserva. / Este colchón absorbe pequeños retrasos en las entregas. / En marzo un puente quedó cerrado dos días. / El camión de harina llegó tarde. / La reserva permitió trabajar sin interrupción. | Die Bäckerei hält zehn Säcke als Vorrat. / Dieser Puffer fängt kurze Lieferverzögerungen ab. / Im März war eine Brücke zwei Tage gesperrt. / Der Mehlwagen kam zu spät. / Der Vorrat ermöglichte durchgehenden Betrieb.',
    [
      [3,'Durata della chiusura|Length of closure|Duración del cierre|Sperrdauer'],
      [4,'Consegna fuori orario|Late delivery|Entrega tardía|Verspätete Lieferung'],
      [2,'Immagine di una protezione|Image of protection|Imagen de protección|Bild für Schutz'],
      [1,'Antecedente di “questo cuscinetto”|Antecedent of “this buffer”|Antecedente de “este colchón”|Bezug von “dieser Puffer”'],
      ['=5','Il lavoro è proseguito grazie alla riserva.|Work continued thanks to the reserve.|El trabajo siguió gracias a la reserva.|Dank dem Vorrat ging die Arbeit weiter.'],
      ['-4','Il camion è arrivato in anticipo.|The truck arrived early.|El camión llegó antes de tiempo.|Der Wagen kam zu früh.'],
      ['?','Sono stati usati tutti e dieci i sacchi.~consumo effettivo|All ten sacks were used.~actual consumption|Se usaron los diez sacos.~consumo real|Alle zehn Säcke wurden verbraucht.~Verbrauch'],
      ['+12','I dieci sacchi proteggono da brevi ritardi.|The ten sacks protect against short delays.|Los diez sacos protegen de pequeños retrasos.|Die zehn Säcke schützen vor kurzen Verzögerungen.']
    ],
    'Come sostituire “cuscinetto” senza perdere il senso economico?~Con “riserva di sicurezza”.|What could replace “buffer” in this economic context?~“Safety stock”.|¿Qué sustituye a “colchón” en este contexto económico?~“Reserva de seguridad”.|Was kann „Puffer“ hier wirtschaftlich ersetzen?~„Sicherheitsbestand“.',[1,2,5],
    'Sostituisci l’immagine con la funzione svolta dai sacchi. La frase deve ancora spiegare la continuità del lavoro.|Replace the image with the function of the sacks. The sentence should still explain how work continued.|Sustituye la imagen por la función de los sacos. La frase debe seguir explicando la continuidad del trabajo.|Ersetze das Bild durch die Funktion der Säcke. Der Satz soll weiter den laufenden Betrieb erklären.');
  brano(
    'La bottega vende sedie pieghevoli. / Da giugno offre una prova a domicilio. / La titolare la considera una leva commerciale. / Intende così convincere i clienti indecisi. / Per ora manca un confronto sugli ordini. | The shop sells folding chairs. / Since June it has offered a home trial. / The owner sees it as a sales lever. / She hopes to win over undecided customers this way. / There is no order comparison yet. | La tienda vende sillas plegables. / Desde junio ofrece una prueba en casa. / La dueña la ve como una palanca comercial. / Pretende así convencer a clientes indecisos. / Aún falta una comparación de pedidos. | Der Laden verkauft Klappstühle. / Seit Juni bietet er eine Probe zu Hause an. / Die Inhaberin sieht darin einen Hebel für den Verkauf. / So will sie unentschlossene Kunden überzeugen. / Ein Vergleich der Bestellungen fehlt bisher.',
    [
      [1,'Tipo di prodotto|Type of product|Tipo de producto|Produktart'],
      [5,'Limite dei dati|Data limitation|Límite de los datos|Grenze der Daten'],
      [2,'Rinvio del pronome nel terzo periodo|Reference of the pronoun in sentence three|Referente del pronombre de la tercera oración|Bezug von “darin” im dritten Satz'],
      [4,'Scopo del nuovo strumento|Purpose of the new tool|Fin del nuevo recurso|Zweck des neuen Mittels'],
      ['=3','La metafora della leva esprime il punto di vista della titolare.|The lever metaphor expresses the owner’s view.|La metáfora de la palanca expresa la visión de la dueña.|Das Hebelbild gibt die Sicht der Inhaberin wieder.'],
      ['+24','La prova a casa mira a persuadere chi esita.|The home trial aims to persuade hesitant buyers.|La prueba en casa busca convencer a quienes dudan.|Die Probe zu Hause soll Zögernde überzeugen.'],
      ['?','La prova è gratuita.~costo del servizio|The trial is free.~service fee|La prueba es gratuita.~precio del servicio|Die Probe ist kostenlos.~Preis der Probe'],
      ['-5','È già disponibile un confronto sugli ordini.|An order comparison is already available.|Ya hay una comparación de pedidos.|Ein Bestellvergleich liegt bereits vor.']
    ],
    'Qui “leva” indica un risultato o uno strumento?~Uno strumento per stimolare le vendite.|Does “lever” indicate a result or a tool?~A tool to boost sales.|¿“Palanca” indica un resultado o un instrumento?~Un instrumento para estimular las ventas.|Bezeichnet „Hebel“ ein Ergebnis oder ein Mittel?~Ein Mittel zur Verkaufsförderung.',[3,4,5],
    'Il verbo di intenzione chiarisce la finalità della prova. Manca ancora la verifica della sua efficacia.|The verb of intention explains the purpose of the trial. Its effectiveness remains to be tested.|El verbo de intención aclara el objetivo. Queda por comprobar la eficacia.|Die Absicht erklärt den Zweck der Probe. Die Wirkung bleibt zu prüfen.');

  parte('nessi','Collegare le frasi|Linking sentences|Conectar las oraciones|Sätze verknüpfen',['connettivi','sostituzione-di-un-connettivo','funzione-di-una-frase']);
  brano(
    'Le vendite di biscotti sono salite in volume. / Tuttavia i ricavi sono calati. / Infatti il prezzo medio è sceso di un terzo. / Inoltre sono cresciute le spese di consegna. / La direzione esaminerà i contratti di trasporto. | Biscuit sales grew in volume. / However, revenue fell. / Indeed, the average price fell by a third. / In addition, delivery costs rose. / Management will review transport contracts. | Subió el volumen de galletas vendidas. / Sin embargo, bajaron los ingresos. / En efecto, el precio medio cayó un tercio. / Además, crecieron los gastos de entrega. / La dirección revisará los contratos de transporte. | Der Keksabsatz stieg mengenmäßig. / Dennoch sank der Umsatz. / Der Durchschnittspreis fiel nämlich um ein Drittel. / Zudem stiegen die Lieferkosten. / Die Leitung wird die Transportverträge prüfen.',
    [
      [5,'Azione prevista|Planned action|Acción prevista|Geplanter Schritt'],
      [2,'Svolta avversativa|Contrast marker|Giro adversativo|Gegensatz'],
      [3,'Spiegazione del calo dei ricavi|Explanation for lower revenue|Explicación del descenso de ingresos|Grund für den Umsatzrückgang'],
      [4,'Aggiunta di un problema di costo|Additional cost issue|Problema adicional de costes|Zusätzliches Kostenproblem'],
      ['=1','Sono stati venduti più biscotti.|More biscuits were sold.|Se vendieron más galletas.|Es wurden mehr Kekse verkauft.'],
      ['-4','I costi di consegna si sono ridotti.|Delivery costs fell.|Bajaron los gastos de entrega.|Die Lieferkosten sanken.'],
      ['+12','A un maggior volume si accompagna un incasso minore.|Higher volume goes with lower revenue.|Un mayor volumen coincide con menores ingresos.|Mehr Absatz geht mit weniger Umsatz einher.'],
      ['?','L’impresa cambierà vettore.~esito della verifica|The firm will change carriers.~review outcome|La empresa cambiará de transportista.~resultado de la revisión|Die Firma wechselt den Spediteur.~Prüfergebnis']
    ],
    'Quale sostituzione conserva il valore di “tuttavia”?~“Eppure”.|Which replacement preserves the meaning of “however”?~“Yet”.|¿Qué expresión conserva el sentido de “sin embargo”?~“No obstante”.|Welches Wort erhält den Sinn von „dennoch“?~„Trotzdem“.',[1,2],
    'La seconda frase contrasta con ciò che il lettore potrebbe aspettarsi dopo la prima. Un semplice connettivo di aggiunta perderebbe questa sfumatura.|The second sentence runs against the expectation raised by the first. A simple addition would lose this nuance.|La segunda frase rompe una expectativa creada por la primera. Una simple suma perdería ese matiz.|Der zweite Satz widerspricht einer Erwartung aus dem ersten. Eine bloße Ergänzung würde das verdecken.');
  brano(
    'Le gelate hanno danneggiato i mandorli. / Di conseguenza il raccolto locale si è ridotto. / Il torronificio ha quindi cercato fornitori esteri. / Per esempio, ha contattato due aziende spagnole. / La scelta definitiva è rinviata a luglio. | Frost damaged the almond trees. / As a result the local harvest shrank. / The nougat maker therefore sought suppliers abroad. / For example, it contacted two Spanish firms. / The final choice is deferred to July. | Las heladas dañaron los almendros. / En consecuencia disminuyó la cosecha local. / La fábrica de turrón buscó por ello proveedores extranjeros. / Por ejemplo, contactó con dos empresas españolas. / La elección definitiva se aplaza a julio. | Frost beschädigte die Mandelbäume. / Folglich fiel die lokale Ernte geringer aus. / Die Nougatfabrik suchte daher Lieferanten im Ausland. / Zum Beispiel kontaktierte sie zwei spanische Firmen. / Die endgültige Wahl ist auf Juli verschoben.',
    [
      [1,'Evento meteorologico|Weather event|Suceso meteorológico|Wetterereignis'],
      [5,'Nuovo termine della decisione|New decision date|Nueva fecha de decisión|Neuer Entscheidungszeitpunkt'],
      [3,'Reazione commerciale|Business response|Reacción comercial|Geschäftliche Reaktion'],
      [4,'Caso concreto che illustra la ricerca|Concrete illustration of the search|Ejemplo de la búsqueda|Beispiel für die Suche'],
      ['-2','Il raccolto locale è cresciuto.|The local harvest grew.|La cosecha local aumentó.|Die örtliche Ernte stieg.'],
      ['=4','Due ditte spagnole sono state contattate.|Two Spanish firms were contacted.|Se contactó con dos firmas españolas.|Zwei spanische Firmen wurden kontaktiert.'],
      ['?','Le aziende spagnole hanno offerto uno sconto.~condizioni offerte|The Spanish firms offered a discount.~terms offered|Las empresas españolas ofrecieron descuento.~condiciones ofrecidas|Die spanischen Firmen boten Rabatt.~Konditionen'],
      ['+23','La ricerca all’estero risponde alla scarsità del raccolto locale.|The foreign search responds to a smaller local harvest.|La búsqueda en el extranjero responde a la menor cosecha local.|Die Suche im Ausland reagiert auf die geringere lokale Ernte.']
    ],
    'A quale effetto porta “di conseguenza”?~Alla riduzione del raccolto.|What effect does “as a result” introduce?~A smaller harvest.|¿Qué efecto introduce “en consecuencia”?~Una cosecha menor.|Welche Wirkung leitet „folglich“ ein?~Eine geringere Ernte.',[1,2],
    'Segui la catena dal danno alle piante al raccolto. La ricerca di altri fornitori è il passaggio successivo.|Follow the chain from plant damage to the harvest. Seeking other suppliers comes next.|Sigue la cadena del daño en los árboles a la cosecha. Buscar otros proveedores viene después.|Verfolge die Kette vom Baumschaden zur Ernte. Die Lieferantensuche folgt danach.');

  parte('titolo','Sintesi e titoli|Summaries and titles|Síntesis y títulos|Zusammenfassungen und Titel',['idea-centrale','titolo-adatto']);
  brano(
    'Tre laboratori di ceramica esportano insieme. / Un solo catalogo raccoglie i prodotti. / I laboratori dividono il costo dello stand alle fiere. / Ciascuno fissa però i propri prezzi. / I marchi restano distinti. | Three pottery workshops export together. / One catalogue lists the products. / The workshops share the cost of a stand at fairs. / Each sets its own prices, however. / The brands stay separate. | Tres talleres de cerámica exportan juntos. / Un solo catálogo reúne los productos. / Los talleres comparten el coste del puesto en las ferias. / Cada uno fija sus propios precios. / Las marcas siguen separadas. | Drei Keramikwerkstätten exportieren gemeinsam. / Ein Katalog bündelt die Produkte. / Die Werkstätten teilen die Kosten des Messestands. / Die Preise legt jedoch jede selbst fest. / Die Marken bleiben getrennt.',
    [
      [2,'Raccolta comune dei prodotti|Shared product listing|Único catálogo promocional|Gemeinsamer Katalog'],
      [3,'Ripartizione di una spesa|Sharing an expense|Reparto de un gasto|Kostenteilung'],
      [4,'Autonomia tariffaria|Independent pricing|Autonomía de precios|Freie Preisgestaltung'],
      [5,'Identità dei marchi|Brand identity|Identidad de las marcas|Markenidentität'],
      ['=1','La collaborazione riguarda l’esportazione.|The partnership concerns exports.|La colaboración afecta a la exportación.|Die Zusammenarbeit betrifft den Export.'],
      ['-5','Un solo marchio sostituisce i precedenti.|One brand replaces all previous brands.|Una marca sustituye a las anteriores.|Eine Marke ersetzt die bisherigen.'],
      ['+24','Il catalogo comune è compatibile con prezzi decisi separatamente.|The shared catalogue allows separate pricing decisions.|El catálogo común admite decisiones de precio separadas.|Der gemeinsame Katalog erlaubt eigene Preisentscheidungen.'],
      ['?','Le spese dello stand sono divise in parti uguali.~quote di riparto|Stand costs are split equally.~cost shares|Se paga el puesto a partes iguales.~cuotas|Die Standkosten werden gleich verteilt.~Aufteilung']
    ],
    'Quale titolo comprende cooperazione e autonomia?~Esportare insieme con marchi distinti.|What title captures cooperation and autonomy?~Exporting together with separate brands.|¿Qué título reúne cooperación y autonomía?~Exportar juntos con marcas distintas.|Welcher Titel erfasst Kooperation und Eigenständigkeit?~Gemeinsam exportieren mit eigenen Marken.',[1,5],
    'Riunisci il progetto comune e il limite della condivisione. Un titolo sul solo stand lascerebbe fuori le decisioni autonome.|Combine the joint project with its limits. A title about the stand alone would omit independent decisions.|Une el proyecto común con sus límites. Un título solo sobre el puesto omitiría las decisiones autónomas.|Verbinde das Projekt mit seinen Grenzen. Ein Titel nur über den Stand würde eigene Entscheidungen ausblenden.');
  brano(
    'In paese il mercato ha cambiato orario. / I banchi aprono due ore più tardi. / Il numero totale di clienti è rimasto stabile. / I clienti pensionati sono diminuiti. / Quelli occupati a tempo pieno sono aumentati. | The village market changed its hours. / Stalls open two hours later. / Total customer numbers stayed the same. / Retired customers became fewer. / Full-time workers among customers increased in number. | El mercado del pueblo cambió de horario. / Los puestos abren dos horas más tarde. / El número total de clientes sigue igual. / Disminuyó el número de clientes jubilados. / Aumentó el de empleados a jornada completa. | Der Dorfmarkt änderte seine Zeiten. / Die Stände öffnen zwei Stunden später. / Die Gesamtzahl der Kunden blieb gleich. / Die Zahl der Kunden im Ruhestand sank. / Die der Vollzeitbeschäftigten stieg.',
    [
      [2,'Entità dello spostamento orario|Size of the time shift|Magnitud del cambio horario|Umfang der Zeitverschiebung'],
      [4,'Categoria in calo|Declining group|Grupo en descenso|Rückläufige Gruppe'],
      [3,'Dato aggregato|Aggregate figure|Dato agregado|Gesamtwert'],
      [5,'Categoria in crescita|Growing group|Grupo en aumento|Wachsende Gruppe'],
      ['-2','I banchi aprono prima.|Stalls open earlier.|Los puestos abren antes.|Die Stände öffnen früher.'],
      ['=3','Il totale dei clienti non varia.|The customer total is unchanged.|El total de clientes no cambia.|Die Kundenzahl bleibt gleich.'],
      ['?','Il fatturato è invariato.~vendite in denaro|Revenue is unchanged.~sales value|La facturación sigue igual.~importe vendido|Der Umsatz bleibt gleich.~Verkaufswert'],
      ['+34','Il peso percentuale dei pensionati scende.|The share of retired customers falls.|Baja el porcentaje de jubilados.|Der Anteil der Kunden im Ruhestand sinkt.']
    ],
    'Quale titolo unisce il dato complessivo e i movimenti interni?~Mercato, stesso numero di clienti ma composizione diversa.|What title joins the overall figure and internal shifts?~Market attracts the same number but a different mix of customers.|¿Qué título reúne el dato global y los cambios internos?~Mercado con igual número de clientes y composición distinta.|Welcher Titel vereint Gesamtzahl und Verschiebungen?~Markt mit gleicher Kundenzahl und anderer Zusammensetzung.',[3,4,5],
    'La stabilità del totale può nascondere variazioni nei gruppi. Il titolo le comprende senza ipotizzare una causa.|A steady total may conceal shifts between groups. The title captures these without assuming a cause.|La estabilidad del total puede ocultar cambios internos. El título los refleja sin suponer una causa.|Eine stabile Gesamtzahl kann Verschiebungen verdecken. Der Titel erfasst sie, ohne eine Ursache zu unterstellen.');

  parte('autore','Riconoscere il giudizio di chi scrive|Recognising the writer’s stance|Reconocer la postura de quien escribe|Die Haltung des Autors erkennen',['atteggiamento-autore','indizi-di-atteggiamento']);
  brano(
    'Finalmente le bollette riportano il consumo medio giornaliero. / Prima compariva solo il totale del periodo. / Ora confrontare mesi di diversa durata è più semplice. / Resta però il problema dei caratteri minuscoli. / Spero che la prossima versione migliori anche questo aspetto. | At last bills show average daily use. / Previously only the period total appeared. / Comparing months of different lengths is now easier. / Tiny print remains a problem, however. / I hope the next version improves this too. | Por fin las facturas indican el consumo medio diario. / Antes solo figuraba el total del periodo. / Ahora es más fácil comparar meses de distinta duración. / Sin embargo, persiste el problema de la letra diminuta. / Espero que la próxima versión mejore también este aspecto. | Endlich zeigen Rechnungen den Tagesdurchschnitt des Verbrauchs. / Zuvor stand dort nur der Gesamtverbrauch im Zeitraum. / Monate verschiedener Länge lassen sich nun leichter vergleichen. / Die winzige Schrift bleibt jedoch ein Problem. / Ich hoffe, die nächste Fassung verbessert auch das.',
    [
      [2,'Situazione precedente|Former situation|Situación anterior|Frühere Lage'],
      [4,'Difetto residuo|Remaining flaw|Defecto pendiente|Bleibender Mangel'],
      [1,'Segnale di sollievo iniziale|Opening sign of relief|Señal inicial de alivio|Erleichterung am Anfang'],
      [3,'Motivo pratico dell’apprezzamento|Practical reason for approval|Razón práctica de la aprobación|Praktischer Grund für Zustimmung'],
      ['=5','Chi scrive auspica un altro miglioramento.|The writer hopes for a further improvement.|Quien escribe desea otra mejora.|Der Autor hofft auf weitere Verbesserung.'],
      ['-3','Il confronto tra mesi è diventato più difficile.|Comparing months became harder.|Comparar meses es ahora más difícil.|Der Monatsvergleich wurde schwieriger.'],
      ['+45','Si auspica una stampa più leggibile.|More legible print is desired.|Se desea una letra más legible.|Besser lesbare Schrift ist erwünscht.'],
      ['?','La prossima versione uscirà a giugno.~data di uscita|The next version is due in June.~release date|La nueva versión saldrá en junio.~fecha de salida|Die neue Fassung kommt im Juni.~Termin']
    ],
    'Il giudizio è del tutto favorevole?~È positivo con una riserva sulla leggibilità.|Is the judgement entirely favourable?~It is positive with a reservation about legibility.|¿Es totalmente favorable el juicio?~Es positivo con una reserva sobre la legibilidad.|Ist das Urteil völlig positiv?~Positiv mit Vorbehalt zur Lesbarkeit.',[1,4],
    '“Finalmente” esprime soddisfazione. “Però” introduce una critica circoscritta che completa il giudizio.|“At last” signals satisfaction. “However” introduces a specific criticism that rounds out the assessment.|“Por fin” expresa satisfacción. “Sin embargo” aporta una crítica concreta que completa el juicio.|„Endlich“ drückt Zufriedenheit aus. „Jedoch“ ergänzt das Urteil um gezielte Kritik.');
  brano(
    'Un comune offre abbonamenti al teatro a metà prezzo. / In una settimana ne ha venduti cento. / Forse la misura attirerà un pubblico nuovo. / Sapere quanti acquirenti frequentavano già il teatro sarebbe utile. / Fino ad allora sospendo il giudizio sull’ampliamento del pubblico. | A town offers theatre passes at half price. / It sold a hundred in a week. / Perhaps the scheme will attract a new audience. / It would help to know how many buyers already attended. / Until then I reserve judgement on audience expansion. | Un municipio ofrece abonos de teatro a mitad de precio. / Vendió cien en una semana. / Quizá la medida atraiga a un público nuevo. / Sería útil saber cuántos compradores ya asistían al teatro. / Hasta entonces reservo mi juicio sobre la ampliación del público. | Eine Stadt bietet Theaterabos zum halben Preis an. / In einer Woche verkaufte sie hundert. / Vielleicht erreicht sie damit neues Publikum. / Hilfreich wäre die Zahl der Käufer, die schon früher ins Theater gingen. / Bis dahin lasse ich das Urteil über den Publikumszuwachs offen.',
    [
      [1,'Incentivo economico|Price incentive|Incentivo económico|Preisanreiz'],
      [2,'Dato di vendita|Sales figure|Cifra de ventas|Verkaufszahl'],
      [3,'Avverbio di dubbio|Adverb of uncertainty|Adverbio de duda|Adverb der Unsicherheit'],
      [4,'Informazione utile alla verifica|Information useful for testing the claim|Dato útil para comprobar la hipótesis|Hilfreiche Angabe zur Prüfung'],
      ['=5','L’autore rinvia la valutazione.|The writer defers judgement.|El autor aplaza su valoración.|Der Autor vertagt sein Urteil.'],
      ['-1','Gli abbonamenti sono venduti a prezzo pieno.|The passes are sold at full price.|Los abonos se venden a precio completo.|Die Abos werden zum vollen Preis verkauft.'],
      ['?','La metà degli acquirenti è nuova.~storia degli acquisti e delle visite|Half the buyers are new.~prior attendance|La mitad de compradores son nuevos.~asistencia previa|Die Hälfte der Käufer ist neu.~frühere Besuche'],
      ['+45','Prima del giudizio si chiedono dati sulle visite precedenti.|Data on past visits are sought before judging.|Se piden datos de visitas anteriores antes de juzgar.|Vor dem Urteil sind Daten zu früheren Besuchen erwünscht.']
    ],
    'Che valore ha la previsione sul nuovo pubblico?~È un’ipotesi ancora da verificare.|What status does the prediction about new audiences have?~It is a hypothesis awaiting verification.|¿Qué valor tiene la previsión de público nuevo?~Es una hipótesis pendiente de verificación.|Wie ist die Prognose zum neuen Publikum zu verstehen?~Als noch zu prüfende Vermutung.',[3,5],
    'La cautela è segnalata sia dall’avverbio sia dal rinvio del giudizio. Le sole vendite non identificano i nuovi spettatori.|The adverb and the deferred judgement both signal caution. Sales alone cannot identify first-time theatregoers.|El adverbio y el aplazamiento del juicio indican cautela. Las ventas por sí solas no identifican a los nuevos espectadores.|Adverb und Urteilsaufschub zeigen Vorsicht. Die Verkaufszahlen allein verraten nicht, wer erstmals kommt.');

  parte('alternative','Domande negative e prova testuale|Negative questions and textual evidence|Preguntas negativas y prueba textual|Negative Fragen und Textbelege',['domande-negative','controllo-delle-cinque-opzioni','frase-che-giustifica','opzioni-sbagliate']);
  brano(
    'Il negozio spedisce gratis i libri. / Anche le mappe viaggiano senza spese. / Sulle cornici si applica un supplemento di spedizione. / Per i quaderni il negozio copre l’intero trasporto. / I calendari hanno consegna gratuita. | The shop ships books for free. / Maps also travel at no charge. / Frames carry a shipping surcharge. / The shop covers all transport costs for notebooks. / Calendars come with free delivery. | La tienda envía libros gratis. / Los mapas también viajan sin gastos. / Los marcos llevan un suplemento de envío. / La tienda cubre todo el transporte de los cuadernos. / Los calendarios tienen entrega gratuita. | Der Laden verschickt Bücher gratis. / Auch Karten reisen kostenfrei. / Für Rahmen fällt ein Versandzuschlag an. / Bei Heften trägt der Laden sämtliche Transportkosten. / Kalender werden kostenlos geliefert.',
    [
      [5,'Condizione per i calendari|Calendar terms|Condición para calendarios|Regel für Kalender'],
      [2,'Oggetto cartografico|Cartographic item|Artículo cartográfico|Kartografischer Artikel'],
      [4,'Pagamento esplicitamente a carico del negozio|Payment explicitly covered by the shop|Pago asumido expresamente por la tienda|Ausdrückliche Kostenübernahme durch den Laden'],
      [3,'Unica spedizione non gratuita|Only shipment that is not free|Único envío no gratuito|Einziger kostenpflichtiger Versand'],
      ['-1','Chi ordina libri paga la spedizione dei libri.|Book buyers pay for book delivery.|Quien compra libros paga su envío.|Buchkäufer zahlen für den Buchversand.'],
      ['=3','Le cornici comportano un sovrapprezzo di trasporto.|Frames incur an extra delivery charge.|Los marcos tienen un recargo de transporte.|Bei Rahmen fällt ein Aufpreis für Versand an.'],
      ['?','Il supplemento è fisso.~criterio di calcolo|The surcharge is fixed.~calculation rule|El suplemento es fijo.~forma de cálculo|Der Zuschlag ist pauschal.~Berechnung'],
      ['+45','Né i quaderni né i calendari richiedono spese di consegna al cliente.|Neither notebooks nor calendars cost the customer anything to ship.|Ni los cuadernos ni los calendarios tienen gastos de entrega para el cliente.|Weder für Hefte noch für Kalender zahlt der Kunde Versand.']
    ],
    'Fra libri, mappe, cornici, quaderni e calendari, quale voce smentisce “spedizione gratis per tutto”?~Le cornici.|Among books, maps, frames, notebooks and calendars, which refutes “free shipping on everything”?~Frames.|Entre libros, mapas, marcos, cuadernos y calendarios, ¿qué artículo refuta “envío gratis para todo”?~Los marcos.|Was widerlegt bei Büchern, Karten, Rahmen, Heften und Kalendern die Aussage „Alles versandkostenfrei“?~Die Rahmen.',[2,3,4],
    'Riformula le espressioni equivalenti a costo zero per il cliente. Un solo supplemento basta a falsificare la regola universale.|Rephrase every expression that means no charge to the customer. One surcharge refutes the universal rule.|Agrupa las expresiones que indican coste cero para el cliente. Un suplemento basta para refutar la regla universal.|Fasse alle Formulierungen für Kostenfreiheit zusammen. Ein Zuschlag widerlegt bereits die allgemeine Regel.');
  brano(
    'Il bilancio della fiera registra quaranta espositori. / Sono stati staccati ottocento biglietti. / Il direttore prevede il raddoppio degli ingressi futuri. / I visitatori hanno compilato cento schede. / Sessanta di queste chiedono un orario più lungo. | The fair report records forty exhibitors. / Eight hundred tickets were issued. / The director predicts that future admissions will double. / Visitors filled out a hundred forms. / Sixty of these request longer hours. | El balance de la feria registra cuarenta expositores. / Se emitieron ochocientas entradas. / El director prevé que el número de entradas se duplicará en el futuro. / Los visitantes rellenaron cien fichas. / Sesenta de ellas piden ampliar el horario. | Die Messebilanz zählt vierzig Aussteller. / Achthundert Karten wurden ausgegeben. / Der Leiter erwartet künftig doppelt so viele Eintritte. / Besucher füllten hundert Bögen aus. / Sechzig davon wünschen längere Öffnungszeiten.',
    [
      [1,'Partecipazione degli espositori|Exhibitor turnout|Participación de expositores|Zahl der Aussteller'],
      [2,'Titoli di ingresso emessi|Tickets issued|Entradas emitidas|Ausgegebene Karten'],
      [4,'Totale su cui contare le richieste|Total used to assess requests|Total para evaluar peticiones|Bezugsgröße für die Wünsche'],
      [3,'Unica affermazione che non riporta un dato osservato|Only statement without an observed figure|Única afirmación sin dato observado|Einzige Aussage ohne beobachteten Wert'],
      ['=5','Sessanta schede chiedono di prolungare l’orario.|Sixty forms request extended hours.|Sesenta fichas piden alargar el horario.|Sechzig Bögen fordern längere Öffnungszeiten.'],
      ['-1','Gli espositori erano ottanta.|There were eighty exhibitors.|Había ochenta expositores.|Es gab achtzig Aussteller.'],
      ['+45','La maggioranza delle schede chiede più ore di apertura.|Most forms request longer opening hours.|La mayoría de fichas pide más horas de apertura.|Die meisten Bögen wünschen längere Öffnungszeiten.'],
      ['?','Ogni scheda è di una persona diversa.~numero di schede per visitatore|Each form came from a different person.~forms per visitor|Cada ficha es de una persona distinta.~fichas por visitante|Jeder Bogen stammt von einer anderen Person.~Bögen pro Besucher']
    ],
    'Quale frase non prova che gli ingressi siano già raddoppiati, anche se cita il raddoppio?~La terza, una previsione.|Which sentence mentions doubling without proving admissions have already doubled?~The third, a forecast.|¿Qué oración menciona una duplicación sin probar que ya se produjo?~La tercera, una previsión.|Welcher Satz erwähnt eine Verdopplung, ohne deren Eintritt zu belegen?~Der dritte, eine Prognose.',[2,3],
    'Separa il conteggio attuale dall’attesa del direttore. L’alternativa che trasforma la previsione in un fatto cambia il tempo dell’affermazione.|Separate the current count from the director’s expectation. Turning the forecast into a fact changes the time reference.|Distingue el recuento actual de la expectativa del director. Transformar la previsión en hecho cambia el tiempo de la afirmación.|Trenne die aktuelle Zählung von der Erwartung des Leiters. Wer die Prognose zur Tatsache macht, ändert den Zeitbezug.');
}
