import { lettura } from '../../lettura.mjs';

export default function(b) {
  const brano=lettura(b);
  const {parte}=b;
  parte('intenti','Descrivere e proporre|Describing and proposing|Describir y proponer|Beschreiben und vorschlagen',['testo-informativo','testo-argomentativo','tesi-e-argomenti']);
  brano(
    'Il frantoio lavora per conto degli agricoltori. / All’arrivo ogni partita di olive viene pesata. / La ricevuta riporta il peso netto. / Su questo valore si calcola il compenso del frantoio. / L’olio resta al coltivatore. | The mill works for growers. / Each batch of olives is weighed on arrival. / The receipt shows net weight. / The mill’s fee is based on this figure. / The grower keeps the oil. | La almazara trabaja para agricultores. / Cada lote de aceitunas se pesa al llegar. / El recibo indica el peso neto. / Este dato determina la tarifa de la almazara. / El aceite queda en manos del agricultor. | Die Ölmühle arbeitet für Landwirte. / Jede Olivenlieferung wird bei Ankunft gewogen. / Der Beleg zeigt das Nettogewicht. / Dieser Wert bestimmt das Entgelt der Mühle. / Das Öl bleibt beim Erzeuger.',
    [
      [2,'Prima operazione all’arrivo|First step on arrival|Primer paso al llegar|Erster Schritt bei Ankunft'],
      [5,'A chi resta il prodotto|Who keeps the product|Quién se queda el producto|Wer das Produkt behält'],
      [3,'Dato sul documento|Figure on the document|Dato del documento|Angabe auf dem Beleg'],
      [4,'Uso economico del dato|How the figure is used for payment|Uso económico del dato|Wirtschaftliche Nutzung der Angabe'],
      ['=1','I coltivatori sono clienti del frantoio.|Growers are clients of the mill.|Los agricultores son clientes de la almazara.|Die Landwirte sind Kunden der Mühle.'],
      ['-5','Il frantoio trattiene tutto l’olio.|The mill keeps all the oil.|La almazara se queda todo el aceite.|Die Mühle behält das gesamte Öl.'],
      ['+34','Il compenso dipende dal peso netto.|The fee depends on net weight.|La tarifa depende del peso neto.|Das Entgelt hängt vom Nettogewicht ab.'],
      ['?','Il pagamento avviene in contanti.~mezzo di pagamento|Payment is in cash.~payment method|Se paga en efectivo.~medio de pago|Bezahlt wird bar.~Zahlungsart']
    ],
    'Il testo promuove il frantoio o ne illustra il servizio?~Illustra il servizio.|Does the text promote the mill or describe its service?~It describes the service.|¿El texto promociona la almazara o describe el servicio?~Describe el servicio.|Wirbt der Text für die Mühle oder beschreibt er die Leistung?~Er beschreibt die Leistung.',[2,4,5],
    'Le operazioni e le condizioni del servizio sono esposte senza giudizi sulla convenienza.|The process and terms are presented without judging value for money.|Se exponen los pasos y condiciones sin juzgar la conveniencia.|Ablauf und Bedingungen werden ohne Bewertung der Wirtschaftlichkeit dargestellt.');
  brano(
    'La mensa dovrebbe introdurre la mezza porzione. / Ogni sera restano nei piatti molti contorni. / Oggi esiste un solo formato. / Una scelta più ampia potrebbe ridurre gli avanzi. / Propongo di pesarli durante un mese di prova. | The canteen should offer half portions. / Many side dishes are left on plates each evening. / There is only one size today. / More choice might reduce leftovers. / I suggest weighing them during a trial month. | El comedor debería ofrecer medias raciones. / Cada noche quedan muchas guarniciones en los platos. / Hoy solo hay un tamaño. / Más opciones podrían reducir las sobras. / Propongo pesarlas durante un mes de prueba. | Die Kantine sollte halbe Portionen anbieten. / Jeden Abend bleiben viele Beilagen auf den Tellern. / Zurzeit gibt es nur eine Größe. / Mehr Auswahl könnte die Reste verringern. / Ich schlage vor, sie einen Probemonat lang zu wiegen.',
    [
      [1,'Tesi iniziale|Opening claim|Tesis inicial|Ausgangsthese'],
      [2,'Problema osservato|Observed problem|Problema observado|Beobachtetes Problem'],
      [5,'Metodo di controllo|Method of checking|Método de control|Prüfmethode'],
      [4,'Beneficio ipotizzato|Expected benefit|Beneficio hipotético|Erhoffter Vorteil'],
      ['-3','Sono già disponibili due formati.|Two sizes are already available.|Ya hay dos tamaños.|Zwei Größen sind bereits verfügbar.'],
      ['=5','La prova proposta dura un mese.|The proposed trial lasts a month.|La prueba propuesta dura un mes.|Der vorgeschlagene Test dauert einen Monat.'],
      ['?','La mezza porzione costerà la metà.~prezzi|Half portions will cost half as much.~prices|La media ración costará la mitad.~precios|Halbe Portionen kosten die Hälfte.~Preise'],
      ['+45','Si propone di pesare gli avanzi.|The author proposes weighing leftovers.|Se propone pesar las sobras.|Die Reste sollen gewogen werden.']
    ],
    'Quale fatto motiva la proposta sulle porzioni?~Restano molti contorni nei piatti.|What fact motivates the portion proposal?~Many side dishes are left on plates.|¿Qué hecho motiva la propuesta?~Quedan muchas guarniciones en los platos.|Was begründet den Portionsvorschlag?~Viele Beilagen bleiben auf den Tellern.',[1,2],
    'Distingui il problema già osservato dall’effetto atteso della misura.|Separate the observed problem from the expected effect of the measure.|Distingue el problema observado del efecto esperado.|Trenne das beobachtete Problem von der erhofften Wirkung.');

  parte('informazioni','Dal dato alla conseguenza|From fact to consequence|Del dato a la consecuencia|Von der Angabe zur Folge',['informazione-esplicita','informazione-implicita','conoscenze-del-lettore']);
  brano(
    'L’emporio prepara i pacchi ogni martedì. / Per quel turno accetta ordini fino a lunedì alle 18 incluso. / Gli ordini tardivi passano al turno successivo. / Ada ha ordinato lunedì alle 19. / Il ritiro avviene in sede. | The store prepares parcels every Tuesday. / Orders for that run close on Monday at 6 pm inclusive. / Late orders move to the next run. / Ada ordered on Monday at 7 pm. / Collection is on site. | La tienda prepara paquetes cada martes. / Para esa tanda acepta pedidos hasta el lunes a las 18 inclusive. / Los pedidos tardíos pasan a la tanda siguiente. / Ada hizo su pedido el lunes a las 19. / La recogida es en la tienda. | Der Laden packt jeden Dienstag Pakete. / Bestellungen dafür sind bis Montag 18 Uhr einschließlich möglich. / Spätere Aufträge kommen in die nächste Runde. / Ada bestellte am Montag um 19 Uhr. / Die Abholung erfolgt vor Ort.',
    [
      [1,'Giorno di preparazione|Packing day|Día de preparación|Packtag'],
      [5,'Luogo di ritiro|Collection point|Lugar de recogida|Abholort'],
      [2,'Termine incluso|Inclusive deadline|Plazo incluido|Einschluss der Fristgrenze'],
      [3,'Regola per chi sfora il termine|Rule for late orders|Regla para retrasos|Regel bei Verspätung'],
      ['=4','Ada ha ordinato di lunedì.|Ada ordered on a Monday.|Ada hizo el pedido un lunes.|Ada bestellte an einem Montag.'],
      ['-5','Il ritiro avviene solo a domicilio.|Collection is only at home.|La recogida es solo a domicilio.|Die Abholung erfolgt nur zu Hause.'],
      ['+234','L’ordine di Ada slitta di un turno.|Ada’s order moves back one run.|El pedido de Ada se aplaza una tanda.|Adas Auftrag verschiebt sich um eine Runde.'],
      ['?','Il ritiro richiede un documento.~requisiti per il ritiro|Collection requires ID.~collection requirements|La recogida exige identificación.~requisitos|Ein Ausweis ist nötig.~Abholbedingungen']
    ],
    'Di quanto Ada supera il termine?~Di un’ora.|How late was Ada?~One hour.|¿En cuánto superó Ada el plazo?~Una hora.|Wie spät war Ada dran?~Eine Stunde zu spät.',[2,4],
    'Confronta le due ore dello stesso giorno. L’estremo incluso copre solo fino alle diciotto.|Compare the two times on the same day. The inclusive deadline ends at six in the evening.|Compara las dos horas del mismo día. El límite incluido llega hasta las dieciocho.|Vergleiche die Uhrzeiten desselben Tages. Die Frist reicht bis achtzehn Uhr.');
  brano(
    'Un buono del museo comprende due ingressi. / Il guardaroba si paga a parte. / Finora è stato usato un solo ingresso. / Il buono scade domani sera. / È cedibile a terzi. | A museum voucher covers two admissions. / The cloakroom costs extra. / Only one admission has been used so far. / The voucher expires tomorrow evening. / It is transferable. | Un vale del museo incluye dos entradas. / El guardarropa se paga aparte. / Hasta ahora solo se ha usado una entrada. / El vale vence mañana por la tarde. / Es transferible. | Ein Museumsgutschein gilt für zwei Eintritte. / Die Garderobe kostet extra. / Bisher wurde nur ein Eintritt genutzt. / Der Gutschein läuft morgen Abend ab. / Er ist übertragbar.',
    [
      [2,'Servizio escluso|Excluded service|Servicio excluido|Ausgeschlossene Leistung'],
      [4,'Fine della validità|End of validity|Fin de validez|Ablaufdatum'],
      [5,'Possibilità di cambiare titolare|Change of holder allowed|Cambio de titular permitido|Möglicher Inhaberwechsel'],
      [3,'Uso precedente|Prior use|Uso anterior|Bisherige Nutzung'],
      ['=1','La dotazione iniziale è di due ingressi.|The initial allowance is two admissions.|El saldo inicial es de dos entradas.|Anfangs sind zwei Eintritte enthalten.'],
      ['-5','Il buono è personale e non cedibile.|The voucher cannot be transferred.|El vale no se puede ceder.|Der Gutschein ist nicht übertragbar.'],
      ['?','La visita guidata è inclusa.~copertura delle visite guidate|A guided tour is included.~guided tour terms|Se incluye una visita guiada.~condiciones de visitas guiadas|Eine Führung ist enthalten.~Regel zur Führung'],
      ['+13','Resta un ingresso da utilizzare.|One admission remains.|Queda una entrada por usar.|Ein Eintritt ist noch übrig.']
    ],
    'Il buono può passare a un amico per l’ingresso residuo?~Sì, resta un ingresso cedibile.|Can a friend receive the voucher for the remaining visit?~Yes, one transferable admission remains.|¿Puede un amigo recibir el vale para la entrada restante?~Sí, queda una entrada transferible.|Kann ein Freund den Gutschein für den übrigen Eintritt erhalten?~Ja, ein übertragbarer Eintritt bleibt.',[1,3,5],
    'Calcola il residuo e applica la clausola di cedibilità. Non servono ipotesi sulle consuetudini del museo.|Calculate the balance and apply the transfer clause. No assumptions about museum customs are needed.|Calcula el saldo y aplica la cláusula de cesión. No hacen falta supuestos sobre el museo.|Bestimme den Rest und wende die Übertragungsregel an. Annahmen über Museumsgewohnheiten sind unnötig.');

  parte('inferire','Portata e causa|Scope and cause|Alcance y causa|Reichweite und Ursache',['inferenza','controllo-dell-inferenza','parole-spia','correlazione-e-causa']);
  brano(
    'Un distretto riunisce dodici tessiture. / Cinque hanno acquistato un nuovo telaio. / Solo due di queste hanno assunto personale. / Le altre sette tessiture non hanno cambiato i telai. / Per queste ultime mancano dati sulle assunzioni. | A district has twelve weaving mills. / Five bought a new loom. / Only two of these hired staff. / The other seven kept their existing looms. / Hiring data for the latter are missing. | Un distrito reúne doce talleres textiles. / Cinco compraron un telar nuevo. / Solo dos de ellos contrataron personal. / Los otros siete conservaron sus telares. / Faltan datos de contratación de estos últimos. | Ein Bezirk zählt zwölf Textilbetriebe. / Fünf kauften einen neuen Webstuhl. / Nur zwei davon stellten Personal ein. / Die übrigen sieben behielten ihre Webstühle. / Für Letztere fehlen Einstellungsdaten.',
    [
      [1,'Dimensione del distretto in imprese|Number of firms in the district|Número de empresas del distrito|Betriebszahl im Bezirk'],
      [2,'Investimento in macchinari|Machinery investment|Inversión en maquinaria|Maschinenkauf'],
      [3,'Restrizione espressa da “solo”|Restriction marked by “only”|Restricción marcada por “solo”|Einschränkung durch “nur”'],
      [5,'Lacuna informativa|Information gap|Laguna de información|Datenlücke'],
      ['=4','Sette imprese hanno tenuto i vecchi telai.|Seven firms kept their old looms.|Siete empresas conservaron sus telares.|Sieben Betriebe behielten ihre alten Webstühle.'],
      ['-23','Tutte le imprese con telaio nuovo hanno assunto.|All firms with new looms hired staff.|Todas las empresas con telar nuevo contrataron personal.|Alle Betriebe mit neuem Webstuhl stellten Personal ein.'],
      ['+23','Tre acquirenti di telai non hanno assunto.|Three loom buyers hired nobody.|Tres compradores de telares no contrataron personal.|Drei Käufer von Webstühlen stellten niemanden ein.'],
      ['?','In tutto il distretto hanno assunto solo due imprese.~assunzioni nelle altre sette|Only two firms in the district hired staff.~hiring by the other seven|Solo dos empresas del distrito contrataron personal.~contratación de las otras siete|Im ganzen Bezirk stellten nur zwei Betriebe ein.~Einstellungen der übrigen sieben']
    ],
    'Quante imprese possono aver assunto al massimo?~Nove.|At most how many firms could have hired staff?~Nine.|¿Cuántas empresas como máximo pudieron contratar personal?~Nueve.|Wie viele Betriebe können höchstens eingestellt haben?~Neun.',[3,4,5],
    'Ai due casi certi aggiungi tutti e sette i casi ignoti per ottenere il limite superiore.|Add all seven unknown cases to the two known cases for an upper bound.|Suma los siete casos desconocidos a los dos seguros para obtener la cota superior.|Addiere für die obere Grenze alle sieben offenen Fälle zu den zwei sicheren.');
  brano(
    'I ristoranti con menù digitale registrano più prenotazioni degli altri. / Sono anche mediamente più grandi. / Il confronto riguarda un solo sabato. / Non si conosce il numero di tavoli occupati senza prenotazione. / Il rapporto raccomanda di ripetere la misura a parità di capienza. | Restaurants with digital menus record more bookings than others. / They are also larger on average. / The comparison covers one Saturday. / The number of tables occupied without bookings is unknown. / The report recommends repeating the measurement at equal capacity. | Los restaurantes con carta digital registran más reservas que los demás. / También son mayores de media. / La comparación abarca un solo sábado. / Se desconoce el número de mesas ocupadas sin reserva. / El informe aconseja repetir la medición a igual capacidad. | Lokale mit digitaler Karte verzeichnen mehr Reservierungen als andere. / Sie sind im Mittel auch größer. / Der Vergleich betrifft nur einen Samstag. / Die Zahl der ohne Reservierung besetzten Tische ist unbekannt. / Der Bericht empfiehlt eine erneute Messung bei gleicher Kapazität.',
    [
      [3,'Orizzonte temporale|Time span|Horizonte temporal|Zeitraum'],
      [4,'Quantità sconosciuta|Unknown quantity|Cantidad desconocida|Unbekannte Größe'],
      [2,'Altra differenza fra i gruppi oltre alle prenotazioni|Group difference besides bookings|Otra diferencia además de las reservas|Weiterer Unterschied neben Reservierungen'],
      [5,'Precauzione metodologica proposta|Proposed methodological safeguard|Precaución metodológica propuesta|Vorgeschlagene methodische Kontrolle'],
      ['=1','Chi ha il menù digitale registra più prenotazioni.|Places with digital menus record more bookings.|Los locales con carta digital tienen más reservas.|Lokale mit digitaler Karte zählen mehr Reservierungen.'],
      ['-3','Il confronto copre un anno intero.|The comparison covers a full year.|Se compara un año entero.|Der Vergleich umfasst ein ganzes Jahr.'],
      ['?','Il menù digitale ha causato il vantaggio.~effetto isolato del menù|Digital menus caused the advantage.~isolated menu effect|La carta digital causó la ventaja.~efecto aislado de la carta|Die digitale Karte verursachte den Vorteil.~isolierte Wirkung der Karte'],
      ['+12','Il gruppo con più prenotazioni è anche più grande in media per locale.|The group with more bookings also has larger premises on average.|El grupo con más reservas tiene también locales mayores de media.|Die Gruppe mit mehr Reservierungen hat im Mittel größere Lokale.']
    ],
    'Perché confrontare ristoranti di pari capienza?~Per limitare l’influenza della dimensione.|Why compare restaurants of equal capacity?~To limit the influence of size.|¿Por qué comparar restaurantes de igual capacidad?~Para limitar la influencia del tamaño.|Warum Lokale gleicher Kapazität vergleichen?~Um den Einfluss der Größe zu begrenzen.',[2,5],
    'La capienza può incidere sulle prenotazioni. Tenerla fissa consente un confronto più mirato, senza garantire da solo un nesso causale.|Capacity can affect bookings. Holding it fixed improves the comparison without proving causation by itself.|La capacidad puede influir en las reservas. Mantenerla fija mejora la comparación sin probar por sí sola la causalidad.|Kapazität kann Reservierungen beeinflussen. Sie konstant zu halten verbessert den Vergleich, beweist aber keine Ursache.');

  parte('lessico','Parole ed espressioni nel contesto|Words in context|Palabras y expresiones en contexto|Wörter und Wendungen im Kontext',['significato-nel-contesto','prova-della-sostituzione','riferimenti-nel-testo','espressioni-figurate']);
  brano(
    'Arrivano molte richieste di riparazione. / Un solo tecnico può eseguire il collaudo finale. / Questo passaggio è il collo di bottiglia. / Si forma una coda di apparecchi già riparati. / Il titolare vuole abilitare un secondo tecnico. | Many repair requests arrive. / Only one technician can perform the final test. / This stage is the bottleneck. / A queue of repaired devices builds up. / The owner wants to qualify a second technician. | Llegan muchas solicitudes de reparación. / Solo un técnico puede realizar la prueba final. / Esta etapa es el cuello de botella. / Se acumulan aparatos ya reparados. / El dueño quiere habilitar a otro técnico. | Viele Reparaturaufträge gehen ein. / Nur eine Fachkraft darf die Endprüfung vornehmen. / Dieser Schritt ist der Engpass. / Bereits reparierte Geräte stauen sich. / Der Inhaber will eine zweite Fachkraft zulassen.',
    [
      [4,'Effetto visibile in officina|Visible workshop effect|Efecto visible en el taller|Sichtbare Folge in der Werkstatt'],
      [5,'Rimedio proposto|Proposed remedy|Remedio propuesto|Vorgeschlagene Abhilfe'],
      [3,'Immagine di una strozzatura|Image of constriction|Imagen de un estrechamiento|Bild einer Verengung'],
      [2,'Referente di “questo passaggio”|Reference of “this stage”|Referente de “esta etapa”|Bezug von “dieser Schritt”'],
      ['-2','Due tecnici sono già abilitati al collaudo.|Two technicians can already perform the test.|Ya hay dos técnicos habilitados para la prueba.|Zwei Fachkräfte dürfen bereits prüfen.'],
      ['=1','Le richieste di riparazione sono numerose.|Repair requests are numerous.|Hay muchas solicitudes de reparación.|Es gibt viele Reparaturaufträge.'],
      ['+23','Il collaudo è la fase che limita il flusso.|Testing is the stage limiting throughput.|La prueba es la fase que limita el flujo.|Die Endprüfung begrenzt den Durchsatz.'],
      ['?','Il collaudo dura un’ora.~durata della prova|Testing takes an hour.~test duration|La prueba dura una hora.~duración|Die Prüfung dauert eine Stunde.~Prüfdauer']
    ],
    'Come riformulare “collo di bottiglia”?~Fase che rallenta il processo.|How can “bottleneck” be rephrased?~Stage slowing the process.|¿Cómo parafrasear “cuello de botella”?~Etapa que frena el proceso.|Wie lässt sich „Engpass“ umschreiben?~Schritt, der den Ablauf bremst.',[3,4],
    'La coda di apparecchi dà un senso concreto alla metafora. La prova finale limita il ritmo delle consegne.|The waiting devices explain the metaphor. Final testing limits the pace of deliveries.|Los aparatos en espera aclaran la metáfora. La prueba limita el ritmo de entrega.|Der Gerätestau erklärt das Bild. Die Endprüfung begrenzt das Liefertempo.');
  brano(
    'Lo studio concede una dilazione ai clienti abituali. / Chi ne beneficia può pagare dopo sessanta giorni. / Il prezzo del servizio resta invariato. / Per i clienti nuovi vale il saldo immediato. / La direzione riesamina la regola ogni anno. | The firm grants regular clients a payment extension. / Those receiving it may pay after sixty days. / The service price stays the same. / New clients must settle immediately. / Management reviews the rule yearly. | El despacho concede una prórroga a clientes habituales. / Quienes la reciben pueden pagar tras sesenta días. / El precio del servicio no cambia. / Los clientes nuevos pagan de inmediato. / La dirección revisa la norma cada año. | Das Büro gewährt Stammkunden einen Zahlungsaufschub. / Wer ihn erhält, darf nach sechzig Tagen zahlen. / Der Preis der Leistung bleibt gleich. / Neukunden zahlen sofort. / Die Leitung prüft die Regel jährlich.',
    [
      [3,'Elemento invariato|Unchanged element|Elemento sin cambios|Unveränderte Größe'],
      [5,'Periodicità del riesame|Review frequency|Frecuencia de revisión|Prüfrhythmus'],
      [1,'Antecedente di “ne”|Antecedent of “it”|Antecedente de “la” en la segunda frase|Bezug von “ihn”'],
      [2,'Spiegazione del termine dilazione|Meaning of extension|Explicación de prórroga|Erklärung des Aufschubs'],
      ['=4','Il nuovo cliente deve pagare subito.|A new client must pay at once.|El cliente nuevo debe pagar enseguida.|Ein Neukunde muss sofort zahlen.'],
      ['-3','Il servizio diventa meno caro.|The service becomes cheaper.|El servicio se abarata.|Die Leistung wird billiger.'],
      ['?','La regola resterà identica per dieci anni.~decisioni future|The rule will last unchanged for ten years.~future decisions|La norma no cambiará en diez años.~decisiones futuras|Die Regel bleibt zehn Jahre gleich.~künftige Beschlüsse'],
      ['+12','I clienti abituali possono pagare dopo sessanta giorni.|Regular clients may pay after sixty days.|Los clientes habituales pueden pagar tras sesenta días.|Stammkunden dürfen nach sechzig Tagen zahlen.']
    ],
    'Qui “dilazione” equivale a sconto o rinvio del pagamento?~Rinvio del pagamento.|Does “extension” mean a discount or deferred payment?~Deferred payment.|¿“Prórroga” significa descuento o aplazamiento del pago?~Aplazamiento del pago.|Bedeutet „Aufschub“ Rabatt oder spätere Zahlung?~Spätere Zahlung.',[2,3],
    'Prova entrambe le sostituzioni. Solo il rinvio cambia la scadenza lasciando invariato il prezzo.|Test both substitutions. Only deferral changes the due date while keeping the price fixed.|Prueba ambas sustituciones. Solo el aplazamiento cambia el vencimiento sin alterar el precio.|Teste beide Wörter. Nur ein Aufschub verschiebt die Frist bei gleichem Preis.');

  parte('connettivi','Concessione, causa e conseguenza|Concession, cause and effect|Concesión, causa y consecuencia|Einräumung, Ursache und Folge',['connettivi','connettivi-equivalenti','concessione-e-causa']);
  brano(
    'Benché piovesse, la fiera ha accolto più visitatori del previsto. / Gli stand erano al coperto. / Anche il cortile disponeva di un tendone. / Tuttavia il concerto serale è stato annullato. / Il palco era infatti all’aperto. | Although it rained, the fair drew more visitors than expected. / The stands were indoors. / The yard also had a marquee. / However, the evening concert was cancelled. / The stage was in fact outdoors. | Aunque llovía, la feria recibió más visitas de las previstas. / Los puestos estaban bajo techo. / También el patio tenía una carpa. / Sin embargo se canceló el concierto nocturno. / El escenario estaba al aire libre, en efecto. | Obwohl es regnete, kamen mehr Besucher als erwartet zur Messe. / Die Stände waren überdacht. / Auch im Hof stand ein Zelt. / Das Abendkonzert fiel jedoch aus. / Die Bühne stand nämlich im Freien.',
    [
      [2,'Copertura degli stand|Shelter for stands|Protección de los puestos|Überdachung der Stände'],
      [4,'Cambio nel programma serale|Evening programme change|Cambio del programa nocturno|Änderung im Abendprogramm'],
      [1,'Concessione legata al maltempo|Concession about bad weather|Concesión sobre el mal tiempo|Einräumung zum schlechten Wetter'],
      [3,'Connettivo di aggiunta|Additive connector|Conector de adición|Ergänzende Verknüpfung'],
      ['-5','Il palco si trovava al chiuso.|The stage was indoors.|El escenario estaba en un recinto cerrado.|Die Bühne stand drinnen.'],
      ['=1','Le presenze hanno superato le previsioni.|Attendance exceeded forecasts.|Las visitas superaron las previsiones.|Die Besucherzahl übertraf die Prognose.'],
      ['+45','Il concerto annullato aveva il palco all’aperto.|The cancelled concert had an outdoor stage.|El concierto cancelado tenía escenario al aire libre.|Das ausgefallene Konzert hatte eine Freilichtbühne.'],
      ['?','L’ingresso alla fiera era gratuito.~prezzo di ingresso|Admission to the fair was free.~admission price|La entrada a la feria era gratuita.~precio de entrada|Der Eintritt zur Messe war frei.~Eintrittspreis']
    ],
    '“Benché” attribuisce il successo alla pioggia?~No, presenta la pioggia come ostacolo atteso.|Does “although” credit the rain for the success?~No, rain is a potential obstacle.|¿“Aunque” atribuye el éxito a la lluvia?~No, la lluvia es un posible obstáculo.|Schreibt „obwohl“ den Erfolg dem Regen zu?~Nein, Regen gilt als mögliches Hindernis.',[1,2],
    'Riformula con “nonostante la pioggia”. Gli stand coperti offrono un possibile contesto per l’affluenza.|Rephrase as “despite the rain”. Covered stands offer possible context for attendance.|Reformula con “pese a la lluvia”. Los puestos cubiertos dan contexto a la asistencia.|Formuliere mit „trotz des Regens“. Die überdachten Stände geben einen möglichen Hintergrund für den Andrang.');
  brano(
    'Il costo del vetro è salito. / Perciò il laboratorio ha ridotto gli scarti. / Ora ritaglia piccoli specchi dai pezzi avanzati. / Inoltre vende i frammenti inutilizzabili a un riciclatore. / Il listino è ancora quello di gennaio. | Glass costs rose. / Therefore the workshop cut waste. / It now cuts small mirrors from offcuts. / It also sells unusable fragments to a recycler. / The January price list is still in force. | Subió el coste del vidrio. / Por ello el taller redujo los residuos. / Ahora recorta espejos pequeños de los sobrantes. / Además vende los fragmentos inservibles a una empresa de reciclaje. / Sigue vigente la tarifa de enero. | Glas verteuerte sich. / Daher senkte die Werkstatt den Ausschuss. / Aus Reststücken schneidet sie nun kleine Spiegel. / Außerdem verkauft sie unbrauchbare Splitter an einen Recyclingbetrieb. / Die Preisliste vom Januar gilt weiter.',
    [
      [5,'Prezzi praticati alla clientela|Prices charged to customers|Precios aplicados a clientes|Preise für die Kunden'],
      [1,'Variazione del costo|Cost change|Cambio de coste|Kostenänderung'],
      [2,'Risposta introdotta come conseguenza|Response stated as a consequence|Respuesta presentada como consecuencia|Als Folge dargestellte Maßnahme'],
      [4,'Iniziativa aggiuntiva|Additional initiative|Iniciativa adicional|Zusätzliche Maßnahme'],
      ['=3','I ritagli servono a produrre specchi.|Offcuts are used to make mirrors.|Los recortes sirven para fabricar espejos.|Reststücke dienen zur Spiegelherstellung.'],
      ['-1','Il vetro è diventato meno caro.|Glass became cheaper.|El vidrio se abarató.|Glas wurde billiger.'],
      ['+12','Il rincaro del vetro ha spinto a limitare gli scarti.|Higher glass costs prompted waste reduction.|El alza del vidrio motivó la reducción de residuos.|Teureres Glas gab Anlass, den Ausschuss zu senken.'],
      ['?','Il riciclatore paga a peso.~criterio di pagamento|The recycler pays by weight.~payment basis|Se paga por peso.~criterio de pago|Bezahlt wird nach Gewicht.~Abrechnung']
    ],
    'Con quale espressione puoi sostituire “perciò”?~“Di conseguenza”.|What could replace “therefore”?~“As a result”.|¿Qué sustituye a “por ello”?~“En consecuencia”.|Was kann „daher“ ersetzen?~„Folglich“.',[1,2],
    'La prima frase presenta il motivo e la seconda la reazione. Il sostituto deve conservare questa direzione.|The first sentence gives the reason and the second the response. The replacement must preserve this direction.|La primera oración presenta el motivo y la segunda la reacción. El sustituto debe conservar esa dirección.|Der erste Satz nennt den Grund, der zweite die Reaktion. Der Ersatz muss diese Richtung erhalten.');

  parte('sintesi','Idea principale e titolo|Main idea and title|Idea principal y título|Kernaussage und Titel',['idea-principale','titolo-adatto','scopo-del-testo']);
  brano(
    'Un vecchio cinema ospita due attività. / Al mattino funziona come aula per corsi professionali. / La sera riprendono le proiezioni. / Le sedute mobili rendono possibile il cambio. / Gli incassi dei corsi aiutano a pagare il riscaldamento. | An old cinema hosts two activities. / In the morning it serves as a classroom for vocational courses. / Screenings return in the evening. / Movable seats allow the change. / Course revenue helps pay for heating. | Un cine antiguo acoge dos actividades. / Por la mañana sirve de aula de formación profesional. / Por la noche vuelven las proyecciones. / Los asientos móviles permiten el cambio. / Los ingresos de los cursos ayudan a pagar la calefacción. | Ein altes Kino wird doppelt genutzt. / Morgens dient es als Kursraum für berufliche Bildung. / Abends laufen wieder Filme. / Bewegliche Sitze ermöglichen den Wechsel. / Kurseinnahmen tragen zu den Heizkosten bei.',
    [
      [3,'Uso serale|Evening use|Uso nocturno|Abendnutzung'],
      [4,'Condizione materiale del cambio|Physical feature enabling the change|Elemento que permite el cambio|Bauliche Hilfe beim Wechsel'],
      [1,'Presentazione del tema generale|Introduction of the general topic|Presentación del tema general|Einführung ins allgemeine Thema'],
      [5,'Vantaggio per le spese di gestione|Benefit for running costs|Ventaja para los gastos corrientes|Vorteil für die Betriebskosten'],
      ['=2','I corsi si tengono al mattino.|Courses take place in the morning.|Los cursos son por la mañana.|Kurse finden morgens statt.'],
      ['-4','I sedili sono tutti fissati al pavimento.|All seats are fixed to the floor.|Todos los asientos están anclados al suelo.|Alle Sitze sind am Boden befestigt.'],
      ['?','Il comune possiede la sala.~proprietà|The town owns the venue.~ownership|La sala pertenece al municipio.~propiedad|Der Saal gehört der Stadt.~Eigentum'],
      ['+23','Formazione e film occupano fasce orarie diverse.|Training and films use different time slots.|Formación y cine ocupan horarios distintos.|Kurse und Filme haben verschiedene Zeitfenster.']
    ],
    'Quale titolo comprende entrambe le funzioni?~Un cinema tra formazione e spettacolo.|What title covers both uses?~A cinema for training and entertainment.|¿Qué título recoge ambos usos?~Un cine entre formación y espectáculo.|Welcher Titel erfasst beide Nutzungen?~Ein Kino für Bildung und Unterhaltung.',[2,3],
    'Riassumi i due momenti della giornata. Le sedute e il riscaldamento aggiungono dettagli pratici.|Summarise the two parts of the day. Seating and heating add practical details.|Resume los dos momentos del día. Los asientos y la calefacción añaden detalles prácticos.|Fasse die beiden Tageszeiten zusammen. Sitze und Heizung ergänzen praktische Details.');
  brano(
    'Ridurre il prezzo di ogni corsa sarebbe un errore. / Sulle tratte centrali i mezzi sono già pieni. / Su quelle periferiche molti posti restano vuoti. / Proporrei uno sconto solo sulle seconde. / Così si userebbe meglio la capacità disponibile. | Cutting every fare would be a mistake. / Vehicles on central routes are already full. / Many seats on outer routes remain empty. / I would discount only the latter. / This would make better use of available capacity. | Rebajar todas las tarifas sería un error. / En las rutas centrales los vehículos ya van llenos. / En las periféricas quedan muchas plazas libres. / Propondría un descuento solo en estas últimas. / Así se aprovecharía mejor la capacidad disponible. | Alle Fahrpreise zu senken wäre ein Fehler. / Auf zentralen Linien sind die Fahrzeuge schon voll. / Auf den Außenlinien bleiben viele Plätze frei. / Nur für Letztere schlage ich einen Rabatt vor. / So wäre die Kapazität besser genutzt.',
    [
      [2,'Situazione in centro|Situation in the centre|Situación en el centro|Lage im Zentrum'],
      [1,'Giudizio sulla riduzione generale|Judgement on a blanket cut|Juicio sobre la rebaja general|Urteil zur allgemeinen Senkung'],
      [4,'Proposta selettiva|Targeted proposal|Propuesta selectiva|Gezielter Vorschlag'],
      [5,'Effetto atteso della proposta|Expected effect of the proposal|Efecto esperado de la propuesta|Erhoffte Wirkung des Vorschlags'],
      ['=3','In periferia restano posti liberi.|Seats are available on outer routes.|Quedan plazas en rutas periféricas.|Auf Außenlinien bleiben Plätze frei.'],
      ['-1','L’autore approva un ribasso generalizzato.|The writer approves an across-the-board cut.|El autor aprueba una rebaja general.|Der Autor befürwortet eine allgemeine Senkung.'],
      ['+34','Lo sconto proposto riguarda la periferia.|The proposed discount applies to outer routes.|La rebaja propuesta se dirige a la periferia.|Der Rabattvorschlag betrifft die Außenlinien.'],
      ['?','Lo sconto sarà del dieci per cento.~misura dello sconto|The discount will be ten percent.~discount rate|El descuento será del diez por ciento.~cuantía|Der Rabatt beträgt zehn Prozent.~Rabatthöhe']
    ],
    'Quale scelta vuole sostenere chi scrive?~Sconti mirati dove ci sono posti liberi.|What choice does the writer advocate?~Targeted discounts where seats are available.|¿Qué opción defiende quien escribe?~Descuentos selectivos donde sobran plazas.|Wofür wirbt der Autor?~Gezielte Rabatte bei freien Plätzen.',[3,4,5],
    'La proposta e il risultato auspicato rivelano lo scopo persuasivo. Il confronto fra le tratte fornisce il motivo.|The proposal and desired outcome show persuasive intent. Comparing routes gives the reason.|La propuesta y el resultado deseado revelan una intención persuasiva. La comparación aporta el motivo.|Vorschlag und Ziel zeigen die Absicht zu überzeugen. Der Linienvergleich liefert den Grund.');

  parte('percentuali','Percentuali e valori assoluti|Percentages and absolute values|Porcentajes y valores absolutos|Prozentwerte und absolute Zahlen',['dati-nel-testo','punti-percentuali','confronti-numerici','percentuale-e-quantita']);
  brano(
    'Un corriere misura la quota di consegne in bici. / A marzo la quota era del 30%. / Ad aprile ha raggiunto il 45%. / In ciascun mese le consegne totali erano 800. / Il conteggio esclude i ritiri. | A courier tracks the share of bicycle deliveries. / In March the share was 30%. / In April it reached 45%. / Total deliveries were 800 in each month. / The count excludes collections. | Una empresa mide la cuota de entregas en bicicleta. / En marzo era del 30%. / En abril llegó al 45%. / Hubo 800 entregas en cada mes. / Se excluyen las recogidas. | Ein Kurier erfasst den Anteil der Radlieferungen. / Im März lag er bei 30%. / Im April erreichte er 45%. / Jeden Monat waren es insgesamt 800 Lieferungen. / Abholungen zählen nicht mit.',
    [
      [2,'Quota di partenza|Starting share|Cuota inicial|Ausgangsanteil'],
      [5,'Operazioni escluse|Excluded operations|Operaciones excluidas|Ausgeschlossene Vorgänge'],
      [4,'Base mensile di calcolo|Monthly denominator|Base mensual de cálculo|Monatliche Bezugsgröße'],
      [1,'Definizione dell’indicatore|Definition of the indicator|Definición del indicador|Definition der Kennzahl'],
      ['=3','La quota di aprile è 45%.|April’s share is 45%.|La cuota de abril es del 45%.|Der Aprilanteil beträgt 45%.'],
      ['-4','Gli invii totali di aprile superano quelli di marzo.|April had more total deliveries than March.|En abril hubo más entregas totales que en marzo.|Die Gesamtzahl der Lieferungen war im April höher als im März.'],
      ['+23','La quota sale di 15 punti percentuali.|The share rises by 15 percentage points.|La cuota sube 15 puntos porcentuales.|Der Anteil steigt um 15 Prozentpunkte.'],
      ['+234','Le consegne in bici aumentano di 120 unità.|There are 120 more bicycle deliveries.|Hay 120 entregas más en bicicleta.|Die Zahl der Radlieferungen steigt um 120.']
    ],
    'Qual è l’aumento relativo della quota rispetto a marzo?~Il 50%.|What is the relative increase in share from March?~50%.|¿Cuál es el aumento relativo de la cuota respecto a marzo?~El 50%.|Wie stark wächst der Anteil relativ zum März?~Um 50%.',[2,3],
    'La differenza è di quindici punti. Dividila per i trenta punti iniziali e ottieni un mezzo.|The gap is fifteen points. Divide by the initial thirty points to obtain one half.|La diferencia es de quince puntos. Divídela por los treinta iniciales para obtener un medio.|Der Abstand beträgt fünfzehn Punkte. Teile durch die anfänglichen dreißig Punkte und erhalte die Hälfte.');
  brano(
    'Due corsi serali rilevano le presenze. / Il corso di diritto ha 60 iscritti. / Ne frequenta regolarmente la metà. / Il corso di contabilità ha 150 iscritti. / Qui frequenta regolarmente un terzo. | Two evening courses track attendance. / Law has 60 enrolled students. / Half of them attend regularly. / Accounting has 150 enrolled students. / Here one third attend regularly. | Dos cursos nocturnos registran la asistencia. / Derecho tiene 60 inscritos. / La mitad asiste con regularidad. / Contabilidad tiene 150 inscritos. / Aquí asiste regularmente un tercio. | Zwei Abendkurse erfassen die Teilnahme. / Im Rechtskurs sind 60 Personen eingeschrieben. / Die Hälfte davon kommt regelmäßig. / Im Buchhaltungskurs sind 150 eingeschrieben. / Hier kommt ein Drittel regelmäßig.',
    [
      [2,'Iscritti a diritto|Law enrolment|Inscritos en Derecho|Anmeldungen im Rechtskurs'],
      [4,'Iscritti a contabilità|Accounting enrolment|Inscritos en Contabilidad|Anmeldungen im Buchhaltungskurs'],
      [3,'Frazione riferita al primo corso|Fraction for the first course|Fracción del primer curso|Anteil im ersten Kurs'],
      [5,'Frazione riferita al gruppo più numeroso|Fraction for the larger group|Fracción del grupo más numeroso|Anteil der größeren Gruppe'],
      ['=1','Entrambi i corsi sono serali.|Both courses are in the evening.|Ambos cursos son nocturnos.|Beides sind Abendkurse.'],
      ['+23','A diritto frequentano regolarmente in 30.|Law has 30 regular attendees.|En Derecho asisten regularmente 30.|Im Rechtskurs kommen 30 regelmäßig.'],
      ['?','Dieci persone seguono entrambi i corsi.~sovrapposizione|Ten people attend both courses.~overlap|Diez personas siguen ambos cursos.~solapamiento|Zehn Personen besuchen beide Kurse.~Überschneidung'],
      ['+45','Contabilità ha 50 frequentanti regolari.|Accounting has 50 regular attendees.|Contabilidad tiene 50 asistentes regulares.|Im Buchhaltungskurs kommen 50 regelmäßig.']
    ],
    'Quale corso ha più frequentanti regolari in valore assoluto?~Contabilità, con 50 contro 30.|Which course has more regular attendees in absolute terms?~Accounting, with 50 versus 30.|¿Qué curso tiene más asistentes regulares en valor absoluto?~Contabilidad, con 50 frente a 30.|Welcher Kurs hat absolut mehr regelmäßige Teilnehmer?~Buchhaltung mit 50 gegenüber 30.',[2,3,4,5],
    'Applica ciascuna frazione alla propria base. Un terzo del gruppo più grande supera la metà del più piccolo.|Apply each fraction to its own base. One third of the larger group exceeds half of the smaller.|Aplica cada fracción a su base. Un tercio del grupo mayor supera a la mitad del menor.|Wende jeden Anteil auf die passende Gruppe an. Ein Drittel der größeren Gruppe übersteigt die Hälfte der kleineren.');

  parte('opzioni','Distrattori e ricerca della prova|Distractors and finding evidence|Distractores y búsqueda de pruebas|Ablenker und Belegsuche',['distrattori-tipici','tempo-della-prova','leggere-prima-le-domande','riga-che-giustifica','eliminazione-delle-opzioni']);
  brano(
    'I commercianti chiedono una zona di carico in piazza. / Il comitato dei residenti contesta la posizione. / Propone invece il cortile posteriore. / Il comune valuterà le due alternative a maggio. / Per ora resta il divieto di sosta in piazza. | Traders request a loading area in the square. / The residents’ committee objects to the location. / It proposes the rear yard instead. / The council will assess the two options in May. / For now the parking ban in the square remains. | Los comerciantes piden una zona de carga en la plaza. / El comité vecinal cuestiona la ubicación. / Propone en su lugar el patio trasero. / El ayuntamiento evaluará ambas opciones en mayo. / De momento sigue prohibido aparcar en la plaza. | Händler beantragen eine Ladezone auf dem Platz. / Der Anwohnerrat kritisiert den Standort. / Er schlägt stattdessen den Hinterhof vor. / Die Stadt prüft beide Möglichkeiten im Mai. / Vorläufig bleibt das Parkverbot auf dem Platz bestehen.',
    [
      [1,'Richiesta dei negozianti|Traders’ demand|Petición de los comerciantes|Antrag der Händler'],
      [4,'Calendario della valutazione|Review timetable|Fecha de evaluación|Prüftermin'],
      [5,'Regola ancora in vigore|Rule still in force|Norma aún vigente|Weiter geltende Regel'],
      [2,'Identità di chi obietta|Identity of the objector|Quién objeta|Urheber des Einwands'],
      ['-5','La sosta in piazza è già consentita.|Parking in the square is already allowed.|Ya se permite aparcar en la plaza.|Parken auf dem Platz ist bereits erlaubt.'],
      ['=3','L’alternativa proposta è il cortile sul retro.|The proposed alternative is the rear yard.|La alternativa propuesta es el patio trasero.|Die vorgeschlagene Alternative ist der Hinterhof.'],
      ['+23','La proposta del cortile viene dai residenti riuniti nel comitato.|The residents’ committee proposes the yard.|La propuesta del patio es del comité vecinal.|Der Hofvorschlag kommt vom Anwohnerrat.'],
      ['?','Il comune sceglierà la piazza.~esito della valutazione|The council will choose the square.~review outcome|El ayuntamiento elegirá la plaza.~resultado|Die Stadt wird den Platz wählen.~Prüfergebnis']
    ],
    'Fra “piazza proposta dai commercianti” e “cortile proposto dal comune”, quale attribuzione è errata?~“Cortile proposto dal comune”.|Of “square proposed by traders” and “yard proposed by council”, which misattributes a proposal?~“Yard proposed by council”.|Entre “plaza propuesta por comerciantes” y “patio propuesto por el ayuntamiento”, ¿qué atribución es errónea?~“Patio propuesto por el ayuntamiento”.|Was ist falsch zugeordnet, „Platz von Händlern vorgeschlagen“ oder „Hof von der Stadt vorgeschlagen“?~„Hof von der Stadt vorgeschlagen“.',[2,3,4],
    'Se la domanda chiede chi propone, cerca il soggetto del verbo. Il comune deve esaminare le proposte del commercio e dei residenti.|When asked who proposes, find the subject of the verb. The council reviews proposals from traders and residents.|Si preguntan quién propone, busca el sujeto del verbo. El ayuntamiento evalúa las propuestas del comercio y los residentes.|Bei der Frage nach dem Vorschlag suche das Subjekt. Die Stadt prüft die Vorschläge der Händler und der Anwohner.');
  brano(
    'Un laboratorio didattico simula una prova di lettura. / Ogni coppia ha cinque minuti per quattro quesiti. / Il primo minuto è dedicato al brano comune. / Per ogni risposta occorre indicare una frase di sostegno. / Sono ammesse anche citazioni della stessa frase per quesiti diversi. | A workshop simulates a reading test. / Each pair has five minutes for four questions. / The first minute is for the shared passage. / Each answer needs a supporting sentence. / The same sentence may be cited for different questions. | Un taller simula una prueba de lectura. / Cada pareja dispone de cinco minutos para cuatro preguntas. / El primer minuto se dedica al texto común. / Cada respuesta requiere una frase de apoyo. / Se permite citar la misma frase para distintas preguntas. | Ein Workshop simuliert einen Lesetest. / Jedes Paar hat fünf Minuten für vier Fragen. / Die erste Minute gilt dem gemeinsamen Text. / Jede Antwort braucht einen Belegsatz. / Derselbe Satz darf für mehrere Fragen zitiert werden.',
    [
      [1,'Natura dell’attività|Type of activity|Tipo de actividad|Art der Übung'],
      [3,'Tempo riservato al brano|Time for the passage|Tiempo para el texto|Lesezeit'],
      [4,'Obbligo di giustificazione|Evidence requirement|Obligación de justificar|Belegpflicht'],
      [5,'Permesso di riusare una citazione|Permission to reuse evidence|Permiso para repetir una cita|Erlaubnis zur Wiederverwendung'],
      ['=2','Ogni coppia affronta quattro quesiti.|Each pair tackles four questions.|Cada pareja afronta cuatro preguntas.|Jedes Paar bearbeitet vier Fragen.'],
      ['-5','Una citazione si può usare solo una volta.|A quotation can be used only once.|Una cita se puede usar solo una vez.|Ein Zitat darf nur einmal verwendet werden.'],
      ['?','La prova si svolge al computer.~supporto della prova|The test is on a computer.~test format|La prueba se hace por ordenador.~soporte|Der Test findet am Computer statt.~Testmedium'],
      ['+23','Dopo la lettura restano in media sessanta secondi per quesito.|After reading there are sixty seconds per question on average.|Tras leer quedan sesenta segundos de media por pregunta.|Nach dem Lesen bleiben im Mittel sechzig Sekunden pro Frage.']
    ],
    'Ogni risposta richiede una frase diversa?~No, la stessa frase può servire più volte.|Does every answer require a different sentence?~No, one sentence may serve several times.|¿Exige cada respuesta una frase distinta?~No, una frase puede servir varias veces.|Braucht jede Antwort einen anderen Satz?~Nein, ein Satz kann mehrmals dienen.',[4,5],
    'Leggi prima la domanda e cerca il vincolo esatto. L’obbligo di citare una prova è compatibile con il riuso della citazione.|Read the question first and find the exact constraint. Requiring evidence is compatible with reusing a quotation.|Lee primero la pregunta y busca la condición exacta. La exigencia de una prueba admite repetir una cita.|Lies zuerst die Frage und suche die genaue Bedingung. Die Belegpflicht erlaubt wiederholte Zitate.');
}
