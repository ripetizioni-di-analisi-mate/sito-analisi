import { lettura } from '../../lettura.mjs';

export default function(b) {
  const brano=lettura(b);
  const {parte}=b;
  parte('osservazioni','Oggetto e unità di osservazione|Object and unit of observation|Objeto y unidad de observación|Gegenstand und Beobachtungseinheit',['comprensione','informazioni']);
  brano(
    'Un osservatorio cataloga le tracce luminose nelle fotografie del cielo. / Una traccia può occupare più fotogrammi. / Gli operatori uniscono i segmenti dello stesso evento. / Ogni evento riceve un codice. / Il bollettino pubblica il numero dei codici. | An observatory catalogues light trails in sky images. / A trail can span several frames. / Staff join segments of the same event. / Each event receives one code. / The bulletin publishes the number of codes. | Un observatorio cataloga estelas luminosas en fotos del cielo. / Una estela puede ocupar varios fotogramas. / El personal une los segmentos del mismo suceso. / Cada suceso recibe un código. / El boletín publica la cantidad de códigos. | Eine Sternwarte erfasst Leuchtspuren auf Himmelsbildern. / Eine Spur kann mehrere Bilder umfassen. / Das Team verbindet Abschnitte desselben Ereignisses. / Jedes Ereignis bekommt einen Code. / Der Bericht nennt die Zahl der Codes.',
    [
      [1,'Oggetto del catalogo|Subject of the catalogue|Objeto del catálogo|Gegenstand des Katalogs'],
      [4,'Assegnazione del codice|Code assignment|Asignación del código|Codevergabe'],
      [2,'Possibile estensione della traccia|Possible span of a trail|Posible extensión de una estela|Möglicher Umfang einer Spur'],
      [3,'Operazione di ricomposizione|Reconstruction step|Paso de reconstrucción|Schritt der Zusammenführung'],
      ['=5','Si pubblica il conteggio dei codici.|The code count is published.|Se publica el recuento de códigos.|Die Zahl der Codes wird veröffentlicht.'],
      ['-2','Ogni traccia occupa sempre un solo fotogramma.|Every trail always fits in one frame.|Toda estela ocupa siempre un solo fotograma.|Jede Spur liegt immer in nur einem Bild.'],
      ['+45','Il conteggio pubblicato rappresenta gli eventi.|The published count represents events.|El recuento publicado representa sucesos.|Die veröffentlichte Zahl steht für Ereignisse.'],
      ['?','Il bollettino esce ogni mese.~periodicità|The bulletin appears monthly.~frequency|El boletín sale cada mes.~periodicidad|Der Bericht erscheint monatlich.~Häufigkeit']
    ],
    'Tre segmenti dello stesso evento producono tre codici?~No, un solo codice.|Do three segments of one event produce three codes?~No, just one code.|¿Tres segmentos de un suceso generan tres códigos?~No, solo uno.|Ergeben drei Abschnitte eines Ereignisses drei Codes?~Nein, nur einen.',[3,4],
    'Segui il passaggio dalle immagini agli eventi. Il codice si assegna dopo aver riunito i segmenti.|Follow the transition from images to events. Coding comes after segments are joined.|Sigue el paso de imágenes a sucesos. El código se asigna tras unir los segmentos.|Verfolge den Weg vom Bild zum Ereignis. Die Vergabe erfolgt nach dem Zusammenfügen.');
  brano(
    'Una carta riporta la profondità di un lago. / Le misure partono dalla superficie dell’acqua. / Il fondale è stato rilevato a giugno. / Il livello del lago è poi sceso di un metro. / Il fondale è rimasto fermo. | A map shows lake depths. / Measurements start at the water surface. / The lake bed was surveyed in June. / The water level then fell by one metre. / The lake bed did not move. | Un mapa indica la profundidad de un lago. / Las medidas parten de la superficie del agua. / El fondo se cartografió en junio. / El nivel bajó luego un metro. / El fondo permaneció inmóvil. | Eine Karte zeigt die Tiefe eines Sees. / Gemessen wird ab der Wasseroberfläche. / Der Grund wurde im Juni vermessen. / Danach sank der Wasserspiegel um einen Meter. / Der Seegrund blieb unverändert.',
    [
      [3,'Mese del rilievo|Survey month|Mes del levantamiento|Monat der Vermessung'],
      [2,'Origine della misura|Measurement origin|Origen de la medida|Ausgangspunkt der Messung'],
      [4,'Variazione successiva|Subsequent change|Cambio posterior|Spätere Änderung'],
      [5,'Elemento immobile|Fixed feature|Elemento inmóvil|Unveränderte Größe'],
      ['=1','La carta indica profondità.|The map gives depths.|El mapa indica profundidades.|Die Karte gibt Tiefen an.'],
      ['-4','Il livello è salito di un metro.|The level rose by one metre.|El nivel subió un metro.|Der Pegel stieg um einen Meter.'],
      ['?','La causa è l’evaporazione.~causa del calo|Evaporation caused the fall.~cause of fall|La causa es la evaporación.~motivo de la bajada|Verdunstung verursachte den Rückgang.~Ursache'],
      ['+245','Nei punti ancora sommersi la profondità è diminuita di un metro.|At points still submerged depth fell by one metre.|En puntos aún sumergidos la profundidad disminuyó un metro.|An weiter überfluteten Stellen sank die Tiefe um einen Meter.']
    ],
    'Dove la profondità era di cinque metri, quanto misura ora?~Quattro metri.|Where the depth was five metres, what is it now?~Four metres.|Donde había cinco metros de profundidad, ¿cuántos hay ahora?~Cuatro metros.|Wie tief ist es jetzt an einer zuvor fünf Meter tiefen Stelle?~Vier Meter.',[2,4,5],
    'Il riferimento superiore scende mentre quello inferiore resta fermo. Sottrai un metro alla distanza iniziale.|The upper reference drops while the lower stays fixed. Subtract one metre from the initial distance.|La referencia superior baja y la inferior queda fija. Resta un metro a la distancia inicial.|Die obere Grenze sinkt, die untere bleibt fest. Ziehe einen Meter von der Ausgangstiefe ab.');

  parte('tesi','Tesi ed esempi|Claims and examples|Tesis y ejemplos|Thesen und Beispiele',['tesi','esempi']);
  brano(
    'Una mappa del rumore dovrebbe distinguere giorno e notte. / La stazione ferroviaria offre un esempio. / Di giorno prevalgono le voci dei viaggiatori. / Di notte si sentono soprattutto i treni merci. / Una media unica renderebbe indistinguibili le sorgenti. | A noise map should distinguish day and night. / The railway station offers an example. / Travellers’ voices dominate by day. / At night, freight trains are the main source of noise. / One average would obscure the individual sources. | Un mapa del ruido debería distinguir día y noche. / La estación de tren ofrece un ejemplo. / De día predominan las voces de los viajeros. / De noche se oyen sobre todo los trenes de mercancías. / Una media única ocultaría las distintas fuentes. | Eine Lärmkarte sollte Tag und Nacht unterscheiden. / Ein Beispiel liefert der Bahnhof. / Tagsüber überwiegen die Stimmen der Reisenden. / Nachts hört man vor allem Güterzüge. / Ein einziger Mittelwert würde die einzelnen Quellen verdecken.',
    [
      [2,'Luogo dell’esempio|Example location|Lugar del ejemplo|Ort des Beispiels'],
      [4,'Sorgente notturna prevalente|Main night source|Fuente nocturna principal|Wichtigste Nachtquelle'],
      [1,'Proposta generale|General proposal|Propuesta general|Allgemeiner Vorschlag'],
      [5,'Limite del valore aggregato|Limitation of the aggregate value|Límite del valor agregado|Grenze des Gesamtwerts'],
      ['=3','Le voci prevalgono durante il giorno.|Voices dominate during the day.|Las voces predominan de día.|Tagsüber überwiegen Stimmen.'],
      ['-4','I treni merci non si sentono mai di notte.|Freight trains are never heard at night.|Nunca se oyen trenes de mercancías de noche.|Nachts hört man nie Güterzüge.'],
      ['?','Il rumore è più forte di notte.~intensità|Noise is louder at night.~intensity|El ruido es mayor de noche.~intensidad|Nachts ist es lauter.~Lautstärke'],
      ['+34','La sorgente prevalente cambia fra giorno e notte.|The main source differs between day and night.|La fuente principal varía entre día y noche.|Die Hauptquelle wechselt zwischen Tag und Nacht.']
    ],
    'A cosa serve il caso della stazione?~A motivare una distinzione per fasce orarie.|What does the station example support?~Separate mapping by time of day.|¿Qué apoya el caso de la estación?~Mapas separados según la hora.|Was stützt das Bahnhofsbeispiel?~Eine getrennte Kartierung nach Tageszeit.',[1,3,4],
    'Ricollega il contrasto fra le sorgenti alla raccomandazione iniziale. Il confronto riguarda la natura del suono.|Link the contrast in sources to the opening recommendation. The comparison concerns the kind of sound.|Relaciona el contraste de fuentes con la propuesta inicial. Se compara el tipo de sonido.|Beziehe den Quellenwechsel auf die Empfehlung. Der Vergleich betrifft die Art des Geräusches.');
  brano(
    'Conservare i disegni accanto alle fotografie è utile. / In una foto di roccia la luce può coprire una fessura. / Nel disegno un tratto ne indica il percorso. / La fotografia conserva invece le sfumature originali. / Per questo l’archivio dovrebbe accettare entrambe le rappresentazioni. | Keeping drawings beside photographs is useful. / In a rock photo glare may hide a crack. / A line in the drawing marks its course. / The photograph, in turn, preserves the original shades. / The archive should therefore accept both representations. | Conviene conservar dibujos junto a fotografías. / En una foto de roca un reflejo puede ocultar una grieta. / En el dibujo una línea indica su recorrido. / La foto, en cambio, conserva los matices originales. / Por ello el archivo debería aceptar ambas representaciones. | Zeichnungen neben Fotos aufzubewahren ist sinnvoll. / Auf einem Gesteinsfoto kann Glanz einen Riss verdecken. / In der Zeichnung zeigt eine Linie seinen Verlauf. / Das Foto dagegen erhält die ursprünglichen Farbtöne. / Das Archiv sollte daher beide Darstellungen akzeptieren.',
    [
      [2,'Possibile ostacolo alla visione|Possible obstacle to seeing|Posible obstáculo visual|Mögliches Sichthindernis'],
      [4,'Vantaggio della fotografia|Advantage of photography|Ventaja de la foto|Vorteil des Fotos'],
      [3,'Contributo del disegno|Contribution of the drawing|Aporte del dibujo|Beitrag der Zeichnung'],
      [5,'Raccomandazione all’archivio|Advice to the archive|Consejo al archivo|Rat an das Archiv'],
      ['=1','Chi scrive approva la conservazione congiunta.|The writer favours keeping both.|El autor apoya conservar ambas.|Der Autor befürwortet die gemeinsame Aufbewahrung.'],
      ['-5','Si propone di ammettere solo foto.|Only photos should be accepted according to the writer.|Se propone admitir solo fotos.|Nur Fotos sollen angenommen werden.'],
      ['+23','La fessura che il riflesso può nascondere è tracciata nel disegno.|The crack glare may hide is traced in the drawing.|La grieta que puede ocultar el reflejo aparece en el dibujo.|Der durch Glanz verdeckbare Riss ist eingezeichnet.'],
      ['?','Il disegno è più economico.~costi|Drawing is cheaper.~costs|Dibujar es más barato.~costes|Zeichnen ist billiger.~Kosten']
    ],
    'Quale rapporto tra i due strumenti sostiene la tesi?~La complementarità delle informazioni.|What relation supports the claim?~The information is complementary.|¿Qué relación apoya la tesis?~La información es complementaria.|Welcher Zusammenhang stützt die These?~Die Angaben ergänzen sich.',[3,4],
    'Elenca il contributo di ciascuna immagine. Il percorso della fessura e le sfumature sono dettagli diversi.|List each image’s contribution. The crack’s path and the shades are different details.|Enumera lo que aporta cada imagen. La trayectoria de la grieta y los matices son detalles distintos.|Nenne den Beitrag jedes Bildes. Rissverlauf und Farbtöne sind verschiedene Details.');

  parte('relazioni','Rapporti logici ed eccezioni|Logical links and exceptions|Relaciones lógicas y excepciones|Logische Bezüge und Ausnahmen',['connettivi','condizioni']);
  brano(
    'La cupola si apre ogni sera serena, salvo vento forte. / Ieri sera il cielo era limpido. / Tuttavia le raffiche erano forti. / Gli astronomi hanno quindi lavorato in sala dati. / Hanno esaminato immagini di gennaio. | The dome opens every clear evening unless winds are strong. / Yesterday evening the sky was clear. / However, gusts were strong. / The astronomers therefore worked in the data room. / They examined January images. | La cúpula se abre cada tarde despejada salvo con viento fuerte. / Ayer por la tarde el cielo estaba despejado. / Sin embargo, las ráfagas eran fuertes. / Los astrónomos trabajaron por ello en la sala de datos. / Examinaron imágenes de enero. | Die Kuppel öffnet sich an jedem klaren Abend außer bei starkem Wind. / Gestern Abend war der Himmel klar. / Die Böen waren jedoch stark. / Daher arbeiteten die Astronomen im Datenraum. / Sie untersuchten Aufnahmen vom Januar.',
    [
      [2,'Stato del cielo|Sky conditions|Estado del cielo|Zustand des Himmels'],
      [5,'Mese delle immagini|Month of the images|Mes de las imágenes|Monat der Bilder'],
      [1,'Regola con eccezione|Rule with exception|Regla con excepción|Regel mit Ausnahme'],
      [4,'Conseguenza per il lavoro|Consequence for work|Consecuencia laboral|Folge für die Arbeit'],
      ['=3','Le raffiche erano intense.|The gusts were intense.|Las ráfagas eran intensas.|Die Böen waren kräftig.'],
      ['-2','Ieri sera il cielo era coperto.|The sky was overcast yesterday evening.|Ayer por la tarde el cielo estaba cubierto.|Gestern Abend war es bedeckt.'],
      ['+123','Ieri si è presentata l’eccezione prevista dalla regola.|Yesterday the stated exception applied.|Ayer se dio la excepción prevista.|Gestern lag die vorgesehene Ausnahme vor.'],
      ['?','Le immagini mostrano una cometa.~soggetto delle immagini|The images show a comet.~image content|Las imágenes muestran un cometa.~contenido|Die Bilder zeigen einen Kometen.~Bildinhalt']
    ],
    'Quale rapporto introduce “tuttavia”?~Un contrasto fra due condizioni meteorologiche.|What relation does “however” introduce?~A contrast between two weather conditions.|¿Qué relación introduce “sin embargo”?~Un contraste entre dos condiciones meteorológicas.|Was leitet „jedoch“ ein?~Einen Gegensatz zwischen zwei Wetterbedingungen.',[2,3],
    'Il cielo è favorevole all’apertura. Le raffiche introducono una circostanza che ostacola il programma.|Clear sky favours opening. The gusts introduce an obstacle to the plan.|El cielo favorece la apertura. Las ráfagas introducen un obstáculo al plan.|Klarer Himmel begünstigt das Öffnen. Die Böen stehen dem Plan entgegen.');
  brano(
    'Una telecamera fotografa la costa ogni ora. / Poiché la memoria è limitata, si conservano solo gli scatti nitidi. / I file scelti ricevono una data. / Inoltre si annota la direzione del vento. / Ieri nessuno scatto era nitido. | A camera photographs the coast hourly. / Because memory is limited, only sharp images are kept. / Selected files are dated. / Wind direction is also recorded. / No image taken yesterday was sharp. | Una cámara fotografía la costa cada hora. / Como la memoria es limitada, solo se conservan fotos nítidas. / Se pone fecha a los archivos elegidos. / Además se anota la dirección del viento. / Ayer ninguna foto fue nítida. | Eine Kamera fotografiert stündlich die Küste. / Da der Speicher begrenzt ist, bleiben nur scharfe Bilder erhalten. / Die gewählten Dateien bekommen ein Datum. / Außerdem wird die Windrichtung vermerkt. / Gestern war kein Bild scharf.',
    [
      [1,'Frequenza di scatto|Shooting frequency|Frecuencia de captura|Aufnahmehäufigkeit'],
      [3,'Datazione dei file|File dating|Fecha de los archivos|Datierung der Dateien'],
      [2,'Motivo della selezione|Reason for selection|Motivo de selección|Grund der Auswahl'],
      [4,'Aggiunta meteorologica|Additional weather entry|Dato meteorológico adicional|Zusätzliche Wetterangabe'],
      ['-5','Ieri almeno uno scatto era nitido.|At least one image yesterday was sharp.|Ayer al menos una foto fue nítida.|Gestern war mindestens ein Bild scharf.'],
      ['=2','La memoria disponibile è limitata.|Available memory is limited.|La memoria disponible es limitada.|Der verfügbare Speicher ist begrenzt.'],
      ['?','La fotocamera pesa un chilo.~massa|The camera weighs one kilogram.~mass|La cámara pesa un kilo.~masa|Die Kamera wiegt ein Kilogramm.~Masse'],
      ['+25','Nessuno scatto di ieri è stato conservato.|No image from yesterday was kept.|No se conservó ninguna foto de ayer.|Kein Bild von gestern wurde aufbewahrt.']
    ],
    'Basta sapere che un file è nitido per concludere che è stato conservato?~No, la nitidezza è solo un requisito necessario.|Does sharpness alone prove an image was kept?~No, it is only a necessary condition.|¿La nitidez basta para saber que se guardó una foto?~No, solo es un requisito necesario.|Beweist Schärfe allein, dass ein Bild erhalten blieb?~Nein, sie ist nur eine notwendige Bedingung.',[2,3],
    '“Solo” esclude gli scatti sfocati. Il testo non garantisce che tutti quelli nitidi siano selezionati.|“Only” excludes blurred images. There is no guarantee that every sharp image is selected.|“Solo” excluye las fotos borrosas. Nada garantiza que se elijan todas las nítidas.|„Nur“ schließt unscharfe Bilder aus. Eine Auswahl aller scharfen Bilder ist nicht zugesichert.');

  parte('riferimenti','Riferimenti e lessico scientifico|References and scientific vocabulary|Referencias y léxico científico|Bezüge und Fachsprache',['riferimenti','lessico']);
  brano(
    'Un sismografo registra vibrazioni anche in assenza di terremoti. / I tecnici chiamano questo segnale rumore di fondo. / Il passaggio di un camion può aumentarlo. / Di notte il traffico diminuisce. / Le misure notturne mostrano infatti un fondo più debole. | A seismograph records vibrations even without earthquakes. / Technicians call this signal background noise. / A passing lorry can increase it. / Traffic falls at night. / Night readings indeed show a weaker background. | Un sismógrafo registra vibraciones incluso sin terremotos. / Los técnicos llaman a esta señal ruido de fondo. / El paso de un camión puede aumentarlo. / El tráfico disminuye de noche. / Las medidas nocturnas muestran en efecto un fondo más débil. | Ein Seismograf erfasst Schwingungen auch ohne Erdbeben. / Fachleute nennen dieses Signal Hintergrundrauschen. / Ein vorbeifahrender Lastwagen kann es verstärken. / Nachts nimmt der Verkehr ab. / Nachtmessungen zeigen tatsächlich schwächeres Rauschen.',
    [
      [4,'Andamento notturno del traffico|Night traffic trend|Tráfico nocturno|Nächtliche Verkehrsentwicklung'],
      [3,'Esempio di fonte mobile|Example of a moving source|Ejemplo de fuente móvil|Beispiel einer beweglichen Quelle'],
      [2,'Nome tecnico del segnale|Technical name of the signal|Nombre técnico de la señal|Fachname des Signals'],
      [1,'Antecedente di “questo segnale”|Reference of “this signal”|Referente de “esta señal”|Bezug von “dieses Signal”'],
      ['=5','Di notte il fondo risulta meno intenso.|The background is weaker at night.|El fondo es menos intenso de noche.|Nachts ist das Rauschen schwächer.'],
      ['-1','Senza terremoti non viene mai rilevata alcuna vibrazione.|Without earthquakes no vibrations are ever detected.|Sin terremotos nunca se detectan vibraciones.|Ohne Erdbeben gibt es nie gemessene Schwingungen.'],
      ['+23','Un camion può rafforzare il rumore di fondo.|A lorry can strengthen background noise.|Un camión puede reforzar el ruido de fondo.|Ein Lastwagen kann das Hintergrundrauschen verstärken.'],
      ['?','Il traffico è l’unica fonte del fondo.~altre possibili fonti|Traffic is the sole source of noise.~other possible sources|El tráfico es la única fuente de fondo.~otras fuentes posibles|Verkehr ist die einzige Rauschquelle.~weitere Quellen']
    ],
    'Che cosa indica “rumore” in questo brano?~Vibrazioni di fondo rilevate dallo strumento.|What does “noise” mean here?~Background vibrations detected by the instrument.|¿Qué significa “ruido” aquí?~Vibraciones de fondo registradas por el instrumento.|Was bedeutet „Rauschen“ hier?~Vom Gerät erfasste Hintergrundschwingungen.',[1,2],
    'Segui il rinvio “questo segnale” fino alla misura del sismografo. Il testo non richiede che il segnale sia udibile.|Trace “this signal” to the seismograph reading. The signal need not be audible.|Sigue “esta señal” hasta la medida del sismógrafo. No se exige que sea audible.|Verfolge „dieses Signal“ bis zur Messung. Das Signal muss nicht hörbar sein.');
  brano(
    'Il telescopio poteva osservare la Luna dalle due alle quattro. / Questa finestra si è ridotta a trenta minuti per la nebbia. / Il gruppo ha dedicato tutto il tempo utile a un cratere. / Lo ha ripreso con due filtri. / Le immagini sono ora in archivio. | The telescope could observe the Moon from two to four. / Fog shortened this window to thirty minutes. / The team spent all usable time on a crater. / It imaged the crater with two filters. / The images are now archived. | El telescopio podía observar la Luna de dos a cuatro. / La niebla redujo esta ventana a treinta minutos. / El equipo dedicó todo el tiempo útil a un cráter. / Lo fotografió con dos filtros. / Las imágenes ya están archivadas. | Das Teleskop konnte den Mond von zwei bis vier Uhr beobachten. / Nebel verkürzte dieses Fenster auf dreißig Minuten. / Die Gruppe widmete die ganze nutzbare Zeit einem Krater. / Sie nahm ihn mit zwei Filtern auf. / Die Bilder liegen jetzt im Archiv.',
    [
      [5,'Collocazione attuale dei risultati|Current location of results|Ubicación actual de los resultados|Heutiger Ort der Ergebnisse'],
      [4,'Strumenti ottici aggiuntivi|Additional optical tools|Recursos ópticos adicionales|Zusätzliche optische Hilfsmittel'],
      [1,'Referente di “questa finestra”|Reference of “this window”|Referente de “esta ventana”|Bezug von “dieses Fenster”'],
      [3,'Scelta del bersaglio specifico|Specific target choice|Elección del objetivo concreto|Wahl des konkreten Ziels'],
      ['=2','La nebbia ha limitato il tempo disponibile.|Fog limited available time.|La niebla limitó el tiempo disponible.|Nebel begrenzte die verfügbare Zeit.'],
      ['-4','È stato usato un solo filtro.|Only one filter was used.|Solo se utilizó un filtro.|Nur ein Filter wurde verwendet.'],
      ['?','I filtri erano entrambi rossi.~colore dei filtri|Both filters were red.~filter colours|Ambos filtros eran rojos.~color de los filtros|Beide Filter waren rot.~Filterfarben'],
      ['+23','Il gruppo ha dedicato al cratere mezz’ora.|The team devoted half an hour to the crater.|El equipo dedicó media hora al cráter.|Die Gruppe widmete dem Krater eine halbe Stunde.']
    ],
    'Quale significato ha “finestra” e di quanto si è ridotta?~Intervallo di osservazione, ridotto di novanta minuti.|What does “window” mean and how much was lost?~Observation period, shortened by ninety minutes.|¿Qué significa “ventana” y cuánto se acortó?~Periodo de observación, reducido en noventa minutos.|Was heißt „Fenster“ und um wie viel wurde es kürzer?~Beobachtungszeitraum, um neunzig Minuten verkürzt.',[1,2],
    'Il riferimento agli orari chiarisce il senso temporale della parola. Dalle due ore iniziali sottrai la mezz’ora rimasta.|Clock times signal the temporal meaning. Subtract the remaining half-hour from the original two hours.|Las horas aclaran el sentido temporal. Resta la media hora restante de las dos horas iniciales.|Die Uhrzeiten zeigen den zeitlichen Sinn. Ziehe die verbleibende halbe Stunde von den zwei Stunden ab.');

  parte('ambito','Tempo e ambito delle affermazioni|Time and scope of claims|Tiempo y alcance de las afirmaciones|Zeit und Reichweite von Aussagen',['ambito','cronologia']);
  brano(
    'Alle otto inizia il rilievo della spiaggia. / La prima serie dura quaranta minuti. / Segue una pausa di venti minuti. / La seconda serie inizia subito dopo la pausa. / Questa volta il rilievo riguarda solo il tratto nord. | The beach survey starts at eight. / The first series lasts forty minutes. / A twenty-minute break follows. / The second series starts immediately after the break. / This time only the northern stretch is surveyed. | El estudio de la playa empieza a las ocho. / La primera serie dura cuarenta minutos. / Sigue una pausa de veinte minutos. / La segunda serie empieza justo tras la pausa. / Esta vez solo se estudia el tramo norte. | Die Strandvermessung beginnt um acht Uhr. / Die erste Reihe dauert vierzig Minuten. / Es folgt eine Pause von zwanzig Minuten. / Direkt nach der Pause beginnt die zweite Reihe. / Diesmal wird nur der Nordabschnitt vermessen.',
    [
      [1,'Ora di avvio|Starting time|Hora de inicio|Startzeit'],
      [3,'Durata della pausa|Break length|Duración de la pausa|Pausendauer'],
      [5,'Restrizione spaziale|Spatial restriction|Restricción espacial|Räumliche Begrenzung'],
      [4,'Successione senza altro intervallo|Sequence without another gap|Sucesión sin más intervalo|Unmittelbarer Anschluss'],
      ['=2','La prima serie occupa quaranta minuti.|The first series takes forty minutes.|La primera serie ocupa cuarenta minutos.|Die erste Reihe nimmt vierzig Minuten in Anspruch.'],
      ['-45','La seconda serie copre tutta la spiaggia.|The second series covers the whole beach.|La segunda serie cubre toda la playa.|Die zweite Reihe umfasst den ganzen Strand.'],
      ['+1234','La seconda serie inizia alle nove.|The second series starts at nine.|La segunda serie empieza a las nueve.|Die zweite Reihe beginnt um neun Uhr.'],
      ['?','Il rilievo termina alle dieci.~durata della seconda serie|The survey ends at ten.~second series length|El estudio acaba a las diez.~duración de la segunda serie|Die Vermessung endet um zehn Uhr.~Dauer der zweiten Reihe']
    ],
    'Dopo quanti minuti dall’avvio riprendono le misure?~Dopo sessanta minuti.|How long after the start do measurements resume?~After sixty minutes.|¿Cuánto tiempo tras el inicio se reanudan las medidas?~Sesenta minutos.|Wie lange nach Beginn geht die Messung weiter?~Nach sechzig Minuten.',[2,3,4],
    'Somma al primo periodo di lavoro la pausa. La seconda serie segue senza ritardi ulteriori.|Add the break to the first work period. The second series follows without further delay.|Añade la pausa al primer periodo de trabajo. La segunda serie sigue sin más demora.|Addiere die Pause zur ersten Arbeitsphase. Die zweite Reihe folgt sofort.');
  brano(
    'La spedizione ha raggiunto otto ghiacciai. / Solo tre erano accessibili sul versante orientale. / Su ciascuno di questi è stata misurata la neve fresca. / In due casi lo spessore superava mezzo metro. / Per gli altri cinque ghiacciai esistono soltanto fotografie. | The expedition reached eight glaciers. / Only three were accessible on the eastern side. / Fresh snow was measured on each of these. / In two cases its depth exceeded half a metre. / For the other five glaciers there are only photographs. | La expedición llegó a ocho glaciares. / Solo tres eran accesibles por el este. / En cada uno de estos se midió la nieve reciente. / En dos casos el espesor superó medio metro. / De los otros cinco glaciares solo hay fotos. | Die Expedition erreichte acht Gletscher. / Nur drei waren von Osten zugänglich. / Auf jedem davon wurde der Neuschnee gemessen. / In zwei Fällen lag die Höhe über einem halben Meter. / Von den übrigen fünf Gletschern gibt es nur Fotos.',
    [
      [1,'Numero di ghiacciai raggiunti|Number of glaciers reached|Número de glaciares alcanzados|Zahl erreichter Gletscher'],
      [2,'Vincolo di accesso|Access constraint|Restricción de acceso|Zugangsbeschränkung'],
      [5,'Documentazione degli altri siti|Records for other sites|Documentación de otros sitios|Belege für die übrigen Orte'],
      [4,'Superamento della soglia|Threshold exceeded|Superación del umbral|Schwellenüberschreitung'],
      ['=3','La misura riguarda la neve fresca.|The measurement concerns fresh snow.|La medida se refiere a nieve reciente.|Die Messung betrifft Neuschnee.'],
      ['-5','Per gli altri cinque ci sono anche misure dirette.|The other five also have direct measurements.|De los otros cinco hay también medidas directas.|Von den übrigen fünf gibt es auch direkte Messungen.'],
      ['?','Su tutti e cinque i siti fotografati lo spessore era nullo.~spessori nei siti senza misura|All five photo-only sites had zero depth.~depths at unmeasured sites|En los cinco sitios con solo fotos el espesor era nulo.~espesores sin medir|An allen fünf Orten mit nur Fotos war die Höhe null.~fehlende Schneehöhen'],
      ['+23','Tre ghiacciai hanno misure di neve fresca.|Three glaciers have fresh snow measurements.|Tres glaciares tienen medidas de nieve reciente.|Drei Gletscher haben Neuschneemessungen.']
    ],
    'Fra i ghiacciai misurati, che frazione supera mezzo metro?~Due terzi.|Among measured glaciers what fraction exceeds half a metre?~Two thirds.|Entre los glaciares medidos, ¿qué fracción supera medio metro?~Dos tercios.|Welcher Anteil der vermessenen Gletscher überschreitet einen halben Meter?~Zwei Drittel.',[2,3,4],
    'Scegli come denominatore i soli siti misurati. Le fotografie degli altri siti non forniscono in questo brano valori di spessore.|Use only measured sites as the denominator. The passage gives no depths from the other sites’ photos.|Usa como denominador solo los sitios medidos. El texto no aporta espesores de las demás fotos.|Der Nenner umfasst nur Messorte. Der Text liefert aus den übrigen Fotos keine Schneehöhen.');

  parte('dati','Etichette e lettura dei dati|Labels and data reading|Etiquetas y lectura de datos|Beschriftung und Datenlesen',['dati','ambito']);
  brano(
    'Un grafico mostra le ore di sole giornaliere. / Ogni barra rappresenta un giorno. / L’asse verticale lineare parte da quattro ore. / Lunedì la barra raggiunge il valore sei. / Martedì raggiunge il valore otto. | A chart shows daily sunshine hours. / Each bar represents one day. / The linear vertical axis starts at four hours. / Monday’s bar reaches six. / Tuesday’s reaches eight. | Un gráfico muestra las horas diarias de sol. / Cada barra representa un día. / El eje vertical lineal empieza en cuatro horas. / La barra del lunes llega a seis. / La del martes llega a ocho. | Ein Diagramm zeigt tägliche Sonnenstunden. / Jeder Balken steht für einen Tag. / Die lineare Hochachse beginnt bei vier Stunden. / Der Montagsbalken reicht bis sechs. / Der Dienstagsbalken reicht bis acht.',
    [
      [2,'Unità temporale di ciascuna barra|Time unit per bar|Unidad temporal por barra|Zeiteinheit je Balken'],
      [4,'Valore del lunedì|Monday reading|Valor del lunes|Montagswert'],
      [3,'Origine della scala verticale|Vertical scale origin|Origen de la escala vertical|Beginn der vertikalen Skala'],
      [1,'Grandezza misurata|Quantity measured|Magnitud medida|Messgröße'],
      ['-3','L’asse verticale parte da zero.|The vertical axis starts at zero.|El eje vertical empieza en cero.|Die Hochachse beginnt bei null.'],
      ['=5','La barra di martedì arriva a otto.|Tuesday’s bar reaches eight.|La barra del martes llega a ocho.|Der Dienstagsbalken reicht bis acht.'],
      ['+45','Martedì si registrano due ore di sole in più rispetto a lunedì.|Tuesday has two more sunshine hours than Monday.|El martes hay dos horas más de sol que el lunes.|Dienstag gibt es zwei Sonnenstunden mehr als Montag.'],
      ['+345','La barra visibile di martedì è alta il doppio di quella di lunedì.|Tuesday’s visible bar is twice as tall as Monday’s.|La barra visible del martes mide el doble que la del lunes.|Der sichtbare Dienstagsbalken ist doppelt so hoch wie der Montagsbalken.']
    ],
    'Anche le ore di sole sono raddoppiate?~No, passano da sei a otto.|Did sunshine hours double too?~No, they rose from six to eight.|¿Se duplicaron también las horas de sol?~No, pasaron de seis a ocho.|Verdoppelten sich auch die Sonnenstunden?~Nein, sie stiegen von sechs auf acht.',[3,4,5],
    'Sottraendo quattro ottieni altezze visibili di due e quattro unità. Per il rapporto dei dati usa invece i valori sulle etichette.|Subtract four for visible heights of two and four units. For the data ratio use the labelled values.|Restar cuatro da alturas visibles de dos y cuatro unidades. Para la razón de los datos usa las etiquetas.|Nach Abzug von vier bleiben sichtbare Höhen von zwei und vier Einheiten. Für das Datenverhältnis gelten die beschrifteten Werte.');
  brano(
    'La tabella distingue eventi brevi e lunghi. / Un evento è lungo da dieci minuti in poi. / La colonna del mattino conta dodici eventi. / Tra gli eventi del mattino, quattro sono lunghi. / Nel pomeriggio tutti e sei gli eventi sono brevi. | The table separates short and long events. / An event is long from ten minutes onwards. / The morning column counts twelve events. / Of the morning events, four are long. / In the afternoon all six events are short. | La tabla separa sucesos breves y largos. / Un suceso es largo a partir de diez minutos. / La columna de la mañana cuenta doce sucesos. / De los sucesos de la mañana, cuatro son largos. / Por la tarde los seis sucesos son breves. | Die Tabelle unterscheidet kurze und lange Ereignisse. / Ab zehn Minuten gilt ein Ereignis als lang. / Die Vormittagsspalte zählt zwölf Ereignisse. / Von den Ereignissen am Vormittag sind vier lang. / Am Nachmittag sind alle sechs Ereignisse kurz.',
    [
      [3,'Totale del mattino|Morning total|Total matinal|Gesamtzahl am Vormittag'],
      [1,'Categorie considerate|Categories used|Categorías usadas|Betrachtete Kategorien'],
      [2,'Regola per il valore di confine|Boundary rule|Regla para el valor límite|Regel für den Grenzwert'],
      [5,'Unico periodo con soli eventi brevi|Only period with short events alone|Único periodo con solo sucesos breves|Zeitraum mit nur kurzen Ereignissen'],
      ['=4','Quattro eventi mattutini sono lunghi.|Four morning events are long.|Cuatro sucesos matinales son largos.|Vier Vormittagsereignisse sind lang.'],
      ['-5','Un evento pomeridiano è lungo.|One afternoon event is long.|Un suceso de la tarde es largo.|Ein Ereignis am Nachmittag ist lang.'],
      ['+134','Al mattino gli eventi brevi sono otto.|Eight morning events are short.|Ocho sucesos de la mañana son breves.|Acht Ereignisse am Vormittag sind kurz.'],
      ['?','Il più lungo dura venti minuti.~durata massima|The longest lasts twenty minutes.~maximum duration|El más largo dura veinte minutos.~duración máxima|Das längste dauert zwanzig Minuten.~Höchstdauer']
    ],
    'Quanti eventi brevi ci sono complessivamente nei due periodi?~Quattordici.|How many short events were there across both periods?~Fourteen.|¿Cuántos sucesos breves hubo en los dos periodos?~Catorce.|Wie viele kurze Ereignisse gab es in beiden Zeiträumen zusammen?~Vierzehn.',[1,3,4,5],
    'Sottrai i quattro eventi lunghi dai dodici del mattino. Agli otto rimasti aggiungi tutti e sei quelli pomeridiani.|Subtract the four long events from twelve morning events. Add all six afternoon events to the remaining eight.|Resta cuatro sucesos largos de los doce matinales. Suma a los ocho restantes los seis de la tarde.|Ziehe vier lange Ereignisse von zwölf am Vormittag ab. Addiere zu den acht übrigen alle sechs vom Nachmittag.');

  parte('causa','Confronti e spiegazioni|Comparisons and explanations|Comparaciones y explicaciones|Vergleiche und Erklärungen',['causalita','ambito']);
  brano(
    'Due tetti ospitano pannelli solari diversi. / Il primo impianto produce più energia del secondo. / Solo il secondo riceve ombra nel pomeriggio. / Anche la superficie dei pannelli è diversa. / Il tecnico propone un confronto a parità di area e luce. | Two roofs have different solar panels. / The first system produces more energy than the second. / Only the second is shaded in the afternoon. / Panel area differs too. / The technician proposes comparing equal areas under equal light. | Dos tejados tienen paneles solares distintos. / La primera instalación produce más energía que la segunda. / Solo la segunda recibe sombra por la tarde. / También cambia la superficie de los paneles. / El técnico propone comparar con igual área e iluminación. | Zwei Dächer haben unterschiedliche Solarmodule. / Die erste Anlage erzeugt mehr Energie als die zweite. / Nur die zweite liegt nachmittags im Schatten. / Auch die Modulfläche ist verschieden. / Der Techniker schlägt einen Vergleich bei gleicher Fläche und Beleuchtung vor.',
    [
      [2,'Risultato sulla produzione|Output comparison|Resultado de producción|Ertragsvergleich'],
      [3,'Esposizione pomeridiana|Afternoon exposure|Exposición por la tarde|Licht am Nachmittag'],
      [4,'Differenza geometrica|Geometric difference|Diferencia geométrica|Geometrischer Unterschied'],
      [5,'Controllo suggerito|Suggested control|Control propuesto|Vorgeschlagene Kontrolle'],
      ['-4','I pannelli hanno la stessa superficie.|The panels have equal area.|Los paneles tienen la misma superficie.|Die Modulflächen sind gleich.'],
      ['=1','I due tetti ospitano pannelli differenti.|The roofs carry different panels.|Los tejados llevan paneles distintos.|Auf den Dächern liegen verschiedene Module.'],
      ['+23','L’impianto meno produttivo è quello in ombra nel pomeriggio.|The lower-output system is shaded in the afternoon.|La instalación de menor producción recibe sombra por la tarde.|Die ertragsschwächere Anlage liegt nachmittags im Schatten.'],
      ['?','La sola ombra spiega la differenza di produzione.~effetto separato dell’ombra|Shade alone explains the output gap.~separate effect of shade|Solo la sombra explica la diferencia.~efecto aislado de la sombra|Allein der Schatten erklärt den Unterschied.~isolierter Schatteneffekt']
    ],
    'I dati bastano per stabilire quale pannello sia più efficiente?~No, cambiano anche luce e area.|Do the data establish which panel is more efficient?~No, light and area also differ.|¿Los datos bastan para identificar el panel más eficiente?~No, también varían luz y superficie.|Zeigen die Daten, welches Modul effizienter ist?~Nein, auch Licht und Fläche variieren.',[3,4,5],
    'La produzione totale dipende dalle condizioni del confronto. Il tecnico propone di fissare due fattori che oggi variano.|Total output depends on comparison conditions. The technician proposes fixing two factors that currently differ.|La producción total depende de las condiciones. El técnico propone fijar dos factores que ahora varían.|Der Gesamtertrag hängt von den Bedingungen ab. Der Techniker will zwei derzeit unterschiedliche Faktoren angleichen.');
  brano(
    'Una classe confronta due recipienti identici. / Entrambi contengono la stessa quantità di acqua alla stessa temperatura iniziale. / Solo il primo viene avvolto nel feltro. / Dopo un’ora nella stessa stanza il primo è più caldo. / La prova è stata eseguita una sola volta. | A class compares two identical containers. / Both hold equal amounts of water at the same starting temperature. / Only the first is wrapped in felt. / After an hour in the same room the first is warmer. / The test was performed just once. | Una clase compara dos recipientes idénticos. / Ambos contienen igual cantidad de agua a la misma temperatura inicial. / Solo el primero se envuelve en fieltro. / Tras una hora en la misma sala el primero está más caliente. / La prueba se realizó una sola vez. | Eine Klasse vergleicht zwei gleiche Behälter. / Beide enthalten gleich viel Wasser bei gleicher Anfangstemperatur. / Nur der erste wird in Filz gewickelt. / Nach einer Stunde im selben Raum ist der erste wärmer. / Der Versuch fand nur einmal statt.',
    [
      [1,'Oggetti confrontati|Objects compared|Objetos comparados|Verglichene Gegenstände'],
      [5,'Numero di prove|Trial count|Número de pruebas|Versuchszahl'],
      [2,'Condizioni iniziali dell’acqua|Initial water conditions|Condiciones iniciales del agua|Anfangsbedingungen des Wassers'],
      [3,'Trattamento differenziato|Differing treatment|Tratamiento diferenciado|Unterschiedliche Behandlung'],
      ['=4','Dopo un’ora il primo recipiente è più caldo.|After an hour the first container is warmer.|Tras una hora el primer recipiente está más caliente.|Nach einer Stunde ist der erste Behälter wärmer.'],
      ['-2','All’inizio il secondo recipiente conteneva più acqua.|Initially the second held more water.|Al inicio el segundo contenía más agua.|Anfangs enthielt der zweite mehr Wasser.'],
      ['+34','Il recipiente più caldo dopo un’ora è quello avvolto nel feltro.|The warmer container after one hour is wrapped in felt.|El recipiente más caliente tras una hora es el envuelto en fieltro.|Der nach einer Stunde wärmere Behälter ist in Filz gewickelt.'],
      ['?','Con altri materiali il risultato sarebbe identico.~prove con altri materiali|Other materials would give identical results.~other material trials|Otros materiales darían idéntico resultado.~otras pruebas|Andere Materialien ergäben dasselbe.~weitere Materialtests']
    ],
    'Quale limite impedisce di parlare di risultato ripetuto?~È disponibile una sola prova.|Why is this not a repeated result?~There is only one trial.|¿Por qué no se puede hablar de resultado repetido?~Solo hay una prueba.|Warum liegt kein wiederholtes Ergebnis vor?~Es gab nur einen Versuch.',[4,5],
    'Distingui il confronto fra due recipienti dalla ripetizione del confronto. I due recipienti appartengono alla stessa prova.|Distinguish comparing two containers from repeating the comparison. Both containers belong to a single trial.|Distingue comparar dos recipientes de repetir la comparación. Ambos pertenecen a la misma prueba.|Unterscheide zwei verglichene Behälter von einer Wiederholung. Beide Behälter gehören zum selben Versuch.');

  parte('sintesi','Sintesi e alternative ingannevoli|Summaries and misleading options|Síntesis y alternativas engañosas|Zusammenfassungen und irreführende Antworten',['sintesi','distrattori']);
  brano(
    'Un museo digitalizza i quaderni di un geologo. / Le pagine sono fotografate a colori. / I nomi dei luoghi confluiscono in un indice. / I lettori possono così cercare le pagine per località. / Gli originali restano consultabili su richiesta. | A museum is digitising a geologist’s notebooks. / Pages are photographed in colour. / Place names go into an index. / Readers can thus find pages by location. / Originals remain available on request. | Un museo digitaliza los cuadernos de un geólogo. / Las páginas se fotografían en color. / Los topónimos pasan a un índice. / Así los lectores pueden buscar páginas por localidad. / Los originales siguen disponibles bajo petición. | Ein Museum digitalisiert die Hefte eines Geologen. / Die Seiten werden farbig fotografiert. / Ortsnamen kommen in ein Register. / Leser können so Seiten nach Ort suchen. / Die Originale bleiben auf Anfrage zugänglich.',
    [
      [2,'Tecnica di riproduzione|Copying technique|Técnica de reproducción|Reproduktionsverfahren'],
      [5,'Accesso ai materiali originali|Access to originals|Acceso a los originales|Zugang zu Originalen'],
      [3,'Contenuto dell’indice|Index contents|Contenido del índice|Registerinhalt'],
      [4,'Vantaggio per chi legge|Benefit for readers|Ventaja para lectores|Nutzen für Leser'],
      ['-5','La consultazione degli originali è vietata.|Consulting originals is forbidden.|Se prohíbe consultar los originales.|Einsicht in Originale ist verboten.'],
      ['=1','I quaderni appartengono al lavoro di un geologo.|The notebooks are a geologist’s work.|Los cuadernos son de un geólogo.|Die Hefte stammen von einem Geologen.'],
      ['?','Il museo vende le copie.~vendita|The museum sells copies.~sales|El museo vende copias.~ventas|Das Museum verkauft Kopien.~Verkauf'],
      ['+34','L’indice permette ricerche per località.|The index allows location searches.|El índice permite buscar por localidad.|Das Register erlaubt die Ortssuche.']
    ],
    'Quale titolo unisce il progetto e il suo uso?~Quaderni digitalizzati e ricerca per località.|What title covers the project and its use?~Digitised notebooks and location searches.|¿Qué título reúne el proyecto y su uso?~Cuadernos digitalizados y búsqueda por localidad.|Welcher Titel erfasst Projekt und Nutzen?~Digitalisierte Hefte und Ortssuche.',[1,3,4],
    'Una sintesi efficace accosta il lavoro del museo alla funzione dell’indice. Il colore delle foto è un dettaglio.|A good summary connects the museum’s work with the purpose of the index. Photo colour is a detail.|Una síntesis eficaz une el trabajo del museo con la función del índice. El color es un detalle.|Eine gute Zusammenfassung verbindet die Museumsarbeit mit dem Registerzweck. Die Farbe ist ein Detail.');
  brano(
    'Due sensori misurano la temperatura di una grotta. / Il sensore interno trasmette ogni ora. / Quello all’ingresso trasmette ogni quarto d’ora. / Durante la notte il collegamento esterno si interrompe. / La memoria locale conserva però tutte le misure di entrambi. | Two sensors measure cave temperature. / The inner sensor transmits hourly. / The one at the entrance transmits every quarter hour. / The external link fails during the night. / Local memory nevertheless retains all readings from both. | Dos sensores miden la temperatura de una cueva. / El sensor interior transmite cada hora. / El de la entrada transmite cada cuarto de hora. / Por la noche se interrumpe el enlace exterior. / La memoria local conserva sin embargo todas las medidas de ambos. | Zwei Sensoren messen die Temperatur einer Höhle. / Der innere Sensor sendet stündlich. / Der am Eingang sendet jede Viertelstunde. / Nachts fällt die Verbindung nach außen aus. / Der lokale Speicher behält jedoch alle Messwerte beider Geräte.',
    [
      [1,'Grandezza osservata|Quantity observed|Magnitud observada|Beobachtete Größe'],
      [4,'Problema notturno|Night problem|Problema nocturno|Nächtliche Störung'],
      [2,'Cadenza del sensore interno|Inner sensor interval|Frecuencia del sensor interior|Takt des inneren Sensors'],
      [5,'Dato che esclude la perdita delle misure|Evidence against loss of readings|Dato que excluye perder medidas|Beleg gegen Messdatenverlust'],
      ['=3','All’ingresso si trasmette ogni quindici minuti.|The entrance sensor sends every fifteen minutes.|En la entrada se transmite cada quince minutos.|Am Eingang wird alle fünfzehn Minuten gesendet.'],
      ['-5','La memoria conserva solo le misure interne.|Memory keeps only inner sensor readings.|La memoria guarda solo medidas interiores.|Der Speicher enthält nur innere Messwerte.'],
      ['+23','La frequenza di trasmissione all’ingresso è quadrupla rispetto a quella interna.|The entrance transmission rate is four times the inner rate.|La frecuencia de transmisión de la entrada cuadruplica la interior.|Der Eingangssensor sendet viermal so häufig wie der innere.'],
      ['?','Il guasto dura tre ore.~durata del guasto|The outage lasts three hours.~outage length|La avería dura tres horas.~duración|Der Ausfall dauert drei Stunden.~Dauer']
    ],
    'Perché il titolo “Perse le misure della notte” è scorretto?~Si interrompe il collegamento ma i dati restano in memoria.|Why is “Night readings lost” misleading?~The link fails but memory keeps the data.|¿Por qué es erróneo “Perdidas las medidas nocturnas”?~Falla el enlace pero los datos quedan en memoria.|Warum ist „Nachtmesswerte verloren“ falsch?~Die Verbindung fällt aus, die Daten bleiben gespeichert.',[4,5],
    'Individua quale funzione si interrompe e quale continua. Un problema di trasmissione può lasciare intatti i dati locali.|Identify which function stops and which continues. A transmission fault can leave local data intact.|Identifica qué función se interrumpe y cuál continúa. Un fallo de transmisión puede dejar intactos los datos locales.|Prüfe, welche Funktion ausfällt und welche weiterläuft. Eine Sendestörung kann lokale Daten unberührt lassen.');
}
