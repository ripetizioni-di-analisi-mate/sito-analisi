// I quattro periodi numerati sono comuni alle otto domande di un brano.
// Le domande dirette separano domanda e risposta con ~. Per le affermazioni,
// + e - rimandano ai periodi decisivi, ? indica il dato che manca nel brano.
const t = String.raw;
const lingue = s => {
  const v=s.split('|').map(x=>x.trim());
  if(v.length!==4 || v.some(x=>!x)) throw Error('Traduzioni incomplete: '+s);
  return v;
};
const coppie = s => {
  const v=lingue(s).map(x=>x.split('~').map(y=>y.trim()));
  if(v.some(x=>x.length!==2 || !x[1])) throw Error('Risposta mancante: '+s);
  return [v.map(x=>x[0]),v.map(x=>x[1])];
};

// La banca rende tracce e risposte come formule. Si spezza solo fra parole
// e si mantiene lo stesso numero di righe nelle quattro edizioni.
function righe(testi) {
  function dividi(s,n) {
    const parole=s.replaceAll(/„([^“]*)“/g,'“$1”').replaceAll('«','“').replaceAll('»','”').split(' '), parti=[];
    while(n>1){
      let r=parole.shift();
      const obiettivo=(r.length+1+parole.join(' ').length)/n;
      while(parole.length>=n && r.length+1+parole[0].length/2<obiettivo) r+=' '+parole.shift();
      parti.push(r);
      n--;
    }
    parti.push(parole.join(' '));
    return parti;
  }
  let n=1, blocchi;
  do {
    blocchi=testi.map(s=>dividi(s,n));
    if(blocchi.flat().every(s=>s.length<=31) || testi.some(s=>s.split(' ').length===n))break;
    n++;
  } while(n<9);
  return blocchi.map(r=>{
    const f=r.map(s=>t`\text{${s.replaceAll('%',t`\%`)}}`);
    return f.length===1 ? f[0] : t`\begin{gathered}${f.join(t`\\`)}\end{gathered}`;
  });
}
const istruzioni = lingue('Rispondi alle domande. Per ogni affermazione indica se il testo la conferma, la smentisce o lascia la questione aperta.|Answer the questions. For each statement, decide whether the text supports it, contradicts it or leaves it open.|Responde a las preguntas. Para cada afirmación, decide si el texto la confirma, la contradice o deja la cuestión abierta.|Beantworte die Fragen. Entscheide bei jeder Aussage, ob der Text sie bestätigt, ihr widerspricht oder die Frage offenlässt.');
const verdetti = {
  '+':lingue('Confermata|Supported|Confirmada|Bestätigt'),
  '-':lingue('Smentita|Contradicted|Contradicha|Widerlegt'),
  '?':lingue('Non determinabile|Undetermined|No se deduce|Offen')
};
export default function({parte,gruppo,es,guida}) {
  function brano(testo,domande,prova,indizi,spiegazione) {
    const periodi=lingue(testo).map(s=>s.split('/').map((x,i)=>'('+(i+1)+') '+x.trim()));
    if(periodi.some(v=>v.length!==4)||domande.length!==8)throw Error('Struttura del brano');
    const passi=periodi.map(v=>v.join(' '));
    gruppo(passi.map((s,i)=>s+' '+istruzioni[i]));
    for(const [j,d] of domande.entries()){
      const livello=[1,1,2,2,1,2,3,3][j];
      if(j<4){
        const [q,a]=coppie(d);
        es(livello,righe(q),righe(a));
      }else{
        const [codice,s]=d, v=verdetti[codice[0]];
        const [q,a]=codice==='?' ? coppie(s) : [lingue(s),v.map(()=>[...codice.slice(1)].map(n=>'('+n+')').join(' '))];
        es(livello,righe(q),righe(a.map((x,i)=>v[i]+' · '+x)));
      }
    }
    const [q,a]=coppie(prova);
    guida(passi.map((s,i)=>s+' '+q[i]),[...indizi.map(n=>righe(periodi.map(v=>v[n-1]))),righe(a)],spiegazione);
  }

  parte('funzione','La funzione di una frase|The role of a sentence|Función de una frase|Funktion eines Satzes',['struttura-brano']);
  brano(
    'Un costo fisso può scoraggiare gli ordini piccoli. / Una tipografia, per esempio, addebita la preparazione della macchina una sola volta per ordine. / Per cento copie quella voce pesa di più su ogni copia che per mille. / Il confronto riguarda solo la preparazione. | A fixed charge can deter small orders. / A print shop, for instance, charges once per order to set up its press. / For a hundred copies this item costs more per copy than for a thousand. / The comparison covers setup alone. | Un coste fijo puede desalentar los pedidos pequeños. / Una imprenta, por ejemplo, cobra la preparación de la máquina una vez por pedido. / En cien copias ese concepto pesa más por copia que en mil. / La comparación se limita a la preparación. | Eine feste Gebühr kann von kleinen Bestellungen abschrecken. / Eine Druckerei etwa berechnet das Einrichten der Maschine einmal pro Auftrag. / Bei hundert Exemplaren entfällt davon mehr auf jedes Stück als bei tausend. / Der Vergleich betrifft nur das Einrichten.',
    [
      'Quale attività viene citata?~Una tipografia|Which business is cited?~A print shop|Nombra el negocio citado.~Una imprenta|Welcher Betrieb wird erwähnt?~Eine Druckerei',
      'Che cosa si paga una volta?~La preparazione|What is charged once?~Press setup|Indica qué se cobra una vez.~La preparación|Was wird einmal berechnet?~Das Einrichten',
      'Che ruolo ha la frase 2?~Esempio della tesi|What is the role of sentence 2?~Illustrating the claim|Explica la función de la frase 2.~Ejemplificar la tesis|Welche Funktion hat Satz 2?~Ein Beispiel für die These',
      'Che cosa precisa la chiusa?~Il limite del confronto|What does the ending clarify?~The scope of the comparison|Indica qué precisa el cierre.~El alcance de la comparación|Was klärt der letzte Satz?~Den Umfang des Vergleichs',
      ['-2','La preparazione si paga a copia.|Setup is charged per copy.|La preparación se cobra por copia.|Das Einrichten wird pro Stück berechnet.'],
      ['+23','Più copie ripartiscono la stessa spesa iniziale.|More copies spread the same setup cost.|Más copias reparten el mismo coste inicial.|Mehr Exemplare verteilen dieselben Rüstkosten.'],
      ['?','La carta costa meno per mille copie.~prezzo della carta|Paper is cheaper for a thousand copies.~paper price|El papel cuesta menos para mil copias.~precio del papel|Bei tausend Stück ist Papier billiger.~Papierpreis'],
      ['-34','Il confronto include tutte le voci di costo.|The comparison includes every cost item.|Se comparan todos los conceptos de coste.|Der Vergleich umfasst alle Kostenarten.']
    ],
    'Quale passaggio spiega il possibile freno ai piccoli ordini?~La quota per copia è più alta.|Which point explains the possible deterrent to small orders?~The setup share per copy is higher.|¿Qué explica el posible freno a los pedidos pequeños?~La cuota por copia es mayor.|Was erklärt die mögliche Hürde für kleine Aufträge?~Der Anteil je Stück ist höher.',[2,3],
    'La seconda frase indica come si applica la tariffa. La terza mostra come cambia il peso per copia, collegando l’esempio alla tesi iniziale.|Sentence two gives the charging rule. Sentence three shows how the cost per copy changes, connecting the example to the opening claim.|La segunda frase da la regla de cobro. La tercera relaciona el ejemplo con la tesis al mostrar cómo cambia la cuota por copia.|Satz zwei nennt die Abrechnungseinheit. Satz drei zeigt die Änderung je Stück und verbindet damit das Beispiel mit der These.');
  brano(
    'Due depositi offrono lo stesso canone. / Nel primo i furgoni possono entrare solo al mattino. / Il secondo accetta arrivi anche di sera, quando rientrano i mezzi della cooperativa. / Perciò il consiglio propone di affittare il secondo. | Two depots charge the same rent. / Vans can enter the first only in the morning. / The second also accepts evening arrivals, when the cooperative’s vans return. / The board therefore proposes renting the second. | Dos depósitos tienen el mismo alquiler. / Las furgonetas solo pueden entrar en el primero por la mañana. / El segundo admite llegadas también por la tarde, cuando regresan los vehículos de la cooperativa. / Por eso el consejo propone alquilar el segundo. | Zwei Lager kosten gleich viel Miete. / In das erste dürfen Lieferwagen nur vormittags einfahren. / Das zweite erlaubt auch abends die Einfahrt, wenn die Fahrzeuge der Genossenschaft zurückkehren. / Daher schlägt der Vorstand vor, das zweite zu mieten.',
    [
      'Che cosa hanno in comune?~Il canone|What do the depots share?~The same rent|Señala qué tienen en común.~El alquiler|Was ist gleich?~Die Miete',
      'Chi formula la proposta?~Il consiglio|Who makes the proposal?~The board|Identifica a quien hace la propuesta.~El consejo|Wer macht den Vorschlag?~Der Vorstand',
      'Che funzione ha la frase 1?~Fissa un elemento identico|What does sentence 1 do?~It establishes a common feature|Explica la función de la frase 1.~Fija un elemento común|Welche Rolle hat Satz 1?~Er nennt eine Gemeinsamkeit',
      'Quale orario conta nella scelta?~Il rientro dei mezzi|Which time matters to the choice?~When vans return|Indica qué horario determina la elección.~El regreso de los vehículos|Welche Zeit ist entscheidend?~Die Rückkehr der Fahrzeuge',
      ['-2','Il primo ammette arrivi serali.|The first allows evening arrivals.|El primero admite llegadas por la tarde.|Im ersten ist abends Einfahrt möglich.'],
      ['+34','La proposta segue il confronto degli accessi.|The proposal follows a comparison of access times.|La propuesta sigue a la comparación de horarios.|Der Vorschlag folgt auf den Vergleich der Zufahrtszeiten.'],
      ['?','Il contratto è già firmato.~firma del contratto|The lease is already signed.~lease signature|El contrato ya está firmado.~firma del contrato|Der Vertrag ist bereits unterzeichnet.~Unterschrift'],
      ['-14','Il deposito proposto costa meno di affitto.|The proposed depot has lower rent.|El depósito propuesto tiene un alquiler menor.|Das vorgeschlagene Lager hat eine niedrigere Miete.']
    ],
    'Quale dettaglio della terza frase trasforma la differenza in un vantaggio?~Il rientro avviene di sera.|Which detail in sentence three turns the difference into an advantage?~Vans return in the evening.|¿Qué detalle de la tercera frase convierte la diferencia en una ventaja?~El regreso es por la tarde.|Welches Detail in Satz drei macht aus dem Unterschied einen Vorteil?~Die Fahrzeuge kommen abends zurück.',[2,3],
    'Confronta l’ora in cui si può entrare con quella in cui serve entrare. La coincidenza spiega la preferenza del consiglio.|Compare permitted entry times with the time when entry is needed. Their match explains the board’s preference.|Compara cuándo se permite entrar con cuándo se necesita entrar. La coincidencia explica la preferencia del consejo.|Vergleiche die erlaubte mit der benötigten Einfahrtszeit. Die Übereinstimmung erklärt die Präferenz des Vorstands.');

  parte('vincoli','Dettagli e condizioni|Details and conditions|Detalles y condiciones|Einzelheiten und Bedingungen',['informazioni-esplicite']);
  brano(
    'Il centro nautico presta canoe ai soci da aprile a giugno. / Per uscire da soli serve il brevetto del centro. / Senza brevetto si esce solo con un istruttore. / Il sabato anche i soci con brevetto devono prenotare la canoa. | The boating club lends canoes to members from April to June. / Going out alone requires the club certificate. / Those without it may go out only with an instructor. / On Saturdays even certified members must book their canoe. | El centro náutico presta canoas a los socios de abril a junio. / Para salir a solas se exige el certificado del centro. / Sin certificado solo se sale con instructor. / Los sábados incluso los socios con certificado deben reservar la canoa. | Der Bootsverein verleiht von April bis Juni Kanus an Mitglieder. / Wer allein fahren will, braucht den Vereinsschein. / Ohne Schein darf man nur mit einer Lehrkraft fahren. / Samstags müssen auch Mitglieder mit Schein das Kanu reservieren.',
    [
      'A chi è rivolto il prestito?~Ai soci|Who can borrow canoes here?~Members|Identifica a quién se dirige el préstamo.~A los socios|An wen richtet sich der Verleih?~An Mitglieder',
      'In quale mese inizia?~Aprile|In which month does it start?~April|Indica en qué mes empieza.~Abril|In welchem Monat beginnt er?~April',
      'Chi accompagna chi è senza brevetto?~Un istruttore|Who accompanies uncertified members?~An instructor|Di quién acompaña al socio sin certificado.~Un instructor|Wer begleitet Mitglieder ohne Schein?~Eine Lehrkraft',
      'Che cosa si prenota il sabato?~La canoa|What must be booked on Saturdays?~The canoe|Indica qué se reserva el sábado.~La canoa|Was wird samstags reserviert?~Das Kanu',
      ['+1','Giugno rientra nel periodo indicato.|June falls within the stated period.|Junio entra en el periodo indicado.|Juni gehört zum angegebenen Zeitraum.'],
      ['-23','Senza brevetto basta un amico privo di qualifica.|An unqualified friend suffices without a certificate.|Sin certificado basta un amigo sin titulación.|Ohne Schein genügt ein ungeschulter Freund.'],
      ['-4','Il brevetto esonera dalla prenotazione del sabato.|A certificate waives Saturday booking.|El certificado exime de reservar el sábado.|Der Schein befreit samstags von der Reservierung.'],
      ['?','Il prestito è gratuito.~tariffa|Borrowing is free.~fee|El préstamo es gratuito.~tarifa|Die Ausleihe ist kostenlos.~Gebühr']
    ],
    'Quali due requisiti espliciti valgono per un socio che esce da solo un sabato di maggio?~Brevetto e prenotazione.|Which two explicit requirements apply to a member going alone on a Saturday in May?~Certificate and booking.|¿Qué dos requisitos explícitos rigen para un socio que sale solo un sábado de mayo?~Certificado y reserva.|Welche zwei ausdrücklichen Anforderungen gelten für eine Alleinfahrt eines Mitglieds an einem Samstag im Mai?~Schein und Reservierung.',[2,4],
    'La modalità di uscita impone il brevetto. Il giorno aggiunge una condizione che resta valida anche per chi lo possiede.|Going alone requires certification. The day adds a condition that still applies to certificate holders.|Salir a solas exige el certificado. El día añade una condición que sigue vigente para quienes lo tienen.|Die Alleinfahrt erfordert den Schein. Der Wochentag bringt eine weitere Bedingung, die auch mit Schein gilt.');
  brano(
    'Le botteghe inviano le candidature alla fiera entro marzo. / Una giuria seleziona gli espositori in aprile. / La segreteria comunica gli esiti solo via posta elettronica. / Le botteghe selezionate hanno dieci giorni dalla comunicazione per confermare il posto. | Shops submit fair applications by the end of March. / A jury selects exhibitors in April. / The office sends results only by email. / Selected shops have ten days from notification to confirm their place. | Las tiendas presentan sus solicitudes para la feria hasta finales de marzo. / Un jurado selecciona a los expositores en abril. / La secretaría comunica los resultados solo por correo electrónico. / Las tiendas elegidas tienen diez días desde el aviso para confirmar la plaza. | Geschäfte bewerben sich bis Ende März für die Messe. / Eine Jury wählt im April die Aussteller aus. / Das Büro teilt die Ergebnisse nur per E-Mail mit. / Ausgewählte Geschäfte haben ab der Mitteilung zehn Tage Zeit, ihren Platz zu bestätigen.',
    [
      'Chi decide le ammissioni?~La giuria|Who decides admissions?~The jury|Di quién decide las admisiones.~El jurado|Wer entscheidet über die Zulassung?~Die Jury',
      'Chi comunica l’esito?~La segreteria|Who sends the results?~The office|Di quién comunica el resultado.~La secretaría|Wer teilt das Ergebnis mit?~Das Büro',
      'Quale atto avviene in aprile?~La selezione|What happens in April?~Selection|Indica qué ocurre en abril.~La selección|Was geschieht im April?~Die Auswahl',
      'Quale atto apre i dieci giorni?~La comunicazione|What starts the ten days?~Notification|Señala qué inicia los diez días.~El aviso|Was setzt die zehn Tage in Gang?~Die Mitteilung',
      ['-3','Gli esiti arrivano anche per telefono.|Results also come by phone.|Los resultados llegan también por teléfono.|Die Ergebnisse kommen auch telefonisch.'],
      ['+14','Candidatura e conferma sono atti distinti.|Applying and confirming are separate acts.|Solicitar y confirmar son actos distintos.|Bewerbung und Bestätigung sind getrennte Schritte.'],
      ['?','Le candidature si inviano solo via e-mail.~canale di candidatura|Applications are by email only.~application channel|Solo se solicita por correo electrónico.~vía de solicitud|Bewerbungen sind nur per E-Mail möglich.~Bewerbungsweg'],
      ['?','Tutte le conferme scadono lo stesso giorno.~date degli avvisi|All confirmations are due on one date.~notification dates|Todos los plazos vencen el mismo día.~fechas de los avisos|Alle Fristen enden am selben Tag.~Mitteilungstermine']
    ],
    'Si può calcolare la scadenza dalla sola data della selezione?~No, serve la data dell’avviso.|Can the deadline be calculated from the selection date alone?~No, notification date is needed.|¿Basta la fecha de selección para calcular el plazo?~No, hace falta la del aviso.|Genügt das Auswahldatum zur Fristberechnung?~Nein, das Mitteilungsdatum fehlt.',[2,4],
    'La scelta e l’avviso sono azioni diverse. Il brano fissa il termine a partire dalla seconda e lascia aperto il tempo tra le due.|Selection and notice are distinct. The period runs from the latter and the gap between them is unspecified.|Selección y aviso son actos distintos. El plazo corre desde el segundo y se desconoce el intervalo entre ambos.|Auswahl und Mitteilung sind getrennte Vorgänge. Die Frist läuft ab der Mitteilung, der zeitliche Abstand bleibt offen.');

  parte('rimandi','Referenti e parole nel contesto|References and words in context|Referentes y palabras en contexto|Bezüge und Wortbedeutung',['coesione-e-lessico']);
  brano(
    'Il giornale ha invitato fotografi e illustratori appartenenti a due gruppi distinti. / Questi ultimi hanno disegnato le mappe del quartiere. / La redazione le ha pubblicate senza i nomi delle vie. / Tale omissione ha reso difficile orientarsi. | The paper invited two distinct groups of photographers and illustrators. / The latter drew maps of the district. / The editors published them without street names. / That omission made finding one’s way difficult. | El periódico invitó a dos grupos distintos de fotógrafos e ilustradores. / Estos últimos dibujaron mapas del barrio. / La redacción los publicó sin los nombres de las calles. / Esa omisión dificultó orientarse. | Die Zeitung lud zwei getrennte Gruppen ein, Fotografen und Illustratoren. / Letztere zeichneten Karten des Viertels. / Die Redaktion veröffentlichte sie ohne Straßennamen. / Dieses Versäumnis erschwerte die Orientierung.',
    [
      'Chi sono «questi ultimi»?~Gli illustratori|Who are “the latter”?~The illustrators|Identifica a «estos últimos».~Los ilustradores|Wer ist mit „Letztere“ gemeint?~Die Illustratoren',
      'Chi ha pubblicato le mappe?~La redazione|Who published the maps?~The editors|Di quién publicó los mapas.~La redacción|Wer veröffentlichte die Karten?~Die Redaktion',
      'A cosa rinvia «le» in «le ha pubblicate»?~Alle mappe|What does “them” refer to?~The maps|Busca el referente de «los» en «los publicó».~A los mapas|Worauf verweist „sie“ in Satz 3?~Auf die Karten',
      'Che cosa indica «tale omissione»?~L’assenza dei nomi delle vie|What does “that omission” mean?~Leaving out street names|Aclara qué indica «esa omisión».~La falta de nombres de calles|Was meint „dieses Versäumnis“?~Fehlende Straßennamen',
      ['+1','Il giornale ha coinvolto due categorie.|The paper involved two groups.|El periódico contó con dos grupos.|Die Zeitung bezog zwei Gruppen ein.'],
      ['-3','Le mappe pubblicate riportavano i nomi delle vie.|Published maps showed street names.|Los mapas publicados llevaban nombres de calles.|Die veröffentlichten Karten zeigten Straßennamen.'],
      ['?','Gli illustratori scelsero di omettere i nomi.~autore della scelta|Illustrators chose to omit the names.~decision maker|Los ilustradores decidieron omitir los nombres.~autor de la decisión|Die Illustratoren beschlossen die Auslassung.~Verantwortliche'],
      ['+34','Il testo lega il problema di orientamento a un dettaglio assente.|The text links navigation problems to a missing detail.|El texto relaciona la dificultad con un detalle ausente.|Der Text verbindet die Schwierigkeit mit einer fehlenden Angabe.']
    ],
    'Quale verbo esclude i fotografi come referente del pronome nella terza frase?~«Pubblicare» si applica qui alle mappe.|Which verb rules out photographers as the pronoun’s referent in sentence three?~“Published” applies to maps here.|¿Qué verbo descarta a los fotógrafos como referente del pronombre de la tercera frase?~«Publicar» se refiere a los mapas.|Welches Verb schließt die Fotografen als Bezug des Pronomens in Satz drei aus?~„Veröffentlichte“ bezieht sich auf Karten.',[2,3],
    'Segui l’oggetto prodotto nella seconda frase. La pubblicazione e i nomi delle vie identificano lo stesso oggetto nella successiva.|Follow the object created in the second sentence. Publication and street names identify the same object in the next one.|Sigue el objeto creado en la segunda frase. La publicación y los nombres de las calles identifican ese objeto en la siguiente.|Folge dem in Satz zwei geschaffenen Gegenstand. Veröffentlichung und Straßennamen bestimmen im Folgesatz denselben Gegenstand.');
  brano(
    'La rete di botteghe ha un fondo per le consegne. / Il carburante assorbe metà del fondo. / Per contenerne il costo, la rete riunisce gli ordini diretti alla stessa strada. / Questa misura è ancora in prova. | The shop network has a delivery fund. / Fuel absorbs half the fund. / To curb its cost, the network groups orders bound for the same street. / This measure is still on trial. | La red de tiendas tiene un fondo para entregas. / El combustible absorbe la mitad del fondo. / Para contener su coste, la red agrupa pedidos para la misma calle. / Esta medida sigue en prueba. | Der Verbund von Geschäften hat ein Lieferbudget. / Kraftstoff verschlingt die Hälfte des Budgets. / Um dessen Kosten zu begrenzen, bündelt der Verbund Bestellungen für dieselbe Straße. / Diese Maßnahme wird noch erprobt.',
    [
      'Quale spesa pesa per metà?~Il carburante|What accounts for half?~Fuel|Indica qué gasto supone la mitad.~El combustible|Welcher Posten macht die Hälfte aus?~Kraftstoff',
      'Che cosa riunisce la rete?~Gli ordini|What does the network group?~Orders|Señala qué agrupa la red.~Pedidos|Was bündelt der Verbund?~Bestellungen',
      'Come parafrasare «assorbe»?~Utilizza risorse del fondo|How can “absorbs” be paraphrased?~Uses up funds|Parafrasea «absorbe».~Consume recursos|Was heißt „verschlingt“ hier?~Beansprucht Mittel',
      'Quale costo si vuole contenere?~Quello del carburante|Which cost is targeted?~Fuel cost|Di qué coste se quiere contener.~El del combustible|Welche Kosten sollen sinken?~Kraftstoffkosten',
      ['-4','La prova è terminata.|The trial has ended.|La prueba terminó.|Der Test ist abgeschlossen.'],
      ['+3','La via di destinazione guida il raggruppamento.|Destination street determines grouping.|La calle de destino guía la agrupación.|Die Zielstraße bestimmt die Bündelung.'],
      ['?','Il carburante costa già meno.~esito della prova|Fuel already costs less.~trial outcome|El combustible ya cuesta menos.~resultado|Kraftstoff kostet schon weniger.~Testergebnis'],
      ['-12','La base esplicita della metà è la spesa complessiva della rete.|The stated base for the half is total network spending.|La base indicada para la mitad es el gasto total de la red.|Als Basis für die Hälfte sind die Gesamtausgaben angegeben.']
    ],
    'Quale azione riprende «questa misura»?~Riunire ordini per la stessa strada.|What does “this measure” refer to?~Grouping orders for the same street.|¿Qué acción retoma «esta medida»?~Agrupar pedidos para la misma calle.|Was nimmt „diese Maßnahme“ auf?~Aufträge für dieselbe Straße bündeln.',[3,4],
    'Cerca un’azione che possa essere sperimentata. La frase precedente distingue il risparmio desiderato dal modo scelto per ottenerlo.|Look for an action that can be tested. The previous sentence distinguishes the desired savings from the means chosen.|Busca una acción que pueda probarse. La frase anterior distingue el ahorro deseado del medio elegido.|Suche eine Handlung, die man erproben kann. Der vorige Satz unterscheidet das Sparziel vom gewählten Mittel.');

  parte('sintesi','Idea centrale e scopo|Main idea and purpose|Idea central y propósito|Kernaussage und Zweck',['idea-e-scopo']);
  brano(
    'Un incubatore ha provato due forme di tutoraggio. / Gli incontri collettivi hanno risolto più in fretta i dubbi comuni. / I colloqui individuali hanno favorito le domande sui conti riservati. / Il bilancio propone di scegliere il formato in base al tema. | A startup incubator tried two mentoring formats. / Group sessions resolved shared doubts faster. / Individual meetings encouraged questions on confidential accounts. / The review proposes choosing the format by topic. | Una incubadora probó dos modalidades de tutoría. / Las sesiones de grupo resolvieron antes las dudas comunes. / Las individuales facilitaron preguntas sobre cuentas privadas. / El informe propone elegir según el tema. | Ein Gründerzentrum erprobte zwei Beratungsformen. / Gruppentreffen klärten gemeinsame Fragen schneller. / Einzelgespräche erleichterten Fragen zu vertraulichen Konten. / Der Bericht empfiehlt die Wahl nach Thema.',
    [
      'Che cosa si confronta?~Forme di tutoraggio|What is compared?~Mentoring formats|Indica qué se compara.~Formas de tutoría|Was wird verglichen?~Beratungsformen',
      'Dove emergono le domande riservate?~Nei colloqui individuali|Where do private questions arise?~In individual meetings|Di dónde surgen las preguntas privadas.~En sesiones individuales|Wo kommen vertrauliche Fragen auf?~Im Einzelgespräch',
      'Quale vantaggio offre il gruppo?~Rapidità sui dubbi comuni|What advantage does the group offer?~Speed on shared issues|Señala qué ventaja ofrece el grupo.~Rapidez en dudas comunes|Welchen Vorteil bietet die Gruppe?~Schnelle Klärung gemeinsamer Fragen',
      'Quale criterio propone il rapporto?~Il tema da affrontare|What criterion does the review propose?~The topic|Indica el criterio propuesto.~El tema|Welches Kriterium empfiehlt der Bericht?~Das Thema',
      ['-4','Il rapporto consiglia lo stesso formato per tutti i temi.|The review recommends one format for all topics.|Se recomienda un formato único para todos los temas.|Der Bericht empfiehlt ein einziges Format für alle Themen.'],
      ['+23','Le due modalità hanno vantaggi diversi.|The formats have different strengths.|Las modalidades tienen ventajas distintas.|Die Formate haben verschiedene Stärken.'],
      ['?','I colloqui individuali costano di più.~costi|Individual meetings cost more.~costs|La tutoría individual cuesta más.~costes|Einzelgespräche kosten mehr.~Kosten'],
      ['?','È già obbligatorio scegliere in base al tema.~adozione della proposta|Choosing by topic is already mandatory.~proposal adoption|Ya es obligatorio elegir por tema.~adopción|Die Wahl nach Thema ist bereits Pflicht.~Umsetzung']
    ],
    'Perché il titolo «Il gruppo è più veloce» è incompleto?~Trascura il vantaggio dei colloqui privati.|Why is “Groups are faster” incomplete as a title?~It omits the benefit of private meetings.|¿Por qué es incompleto el título «El grupo es más rápido»?~Omite la ventaja de la tutoría privada.|Warum ist „Gruppen sind schneller“ als Titel unvollständig?~Der Vorteil der Einzelgespräche fehlt.',[2,3],
    'La rapidità riguarda solo i dubbi comuni. Una sintesi deve coprire entrambi i risultati per motivare la scelta secondo il tema.|Speed concerns shared doubts only. A summary needs both findings to explain the choice by topic.|La rapidez se refiere a dudas comunes. El resumen debe recoger ambos resultados para justificar la elección según el tema.|Schnelligkeit betrifft nur gemeinsame Fragen. Erst beide Befunde erklären die Wahl nach Thema.');
  brano(
    'La direttrice vuole prolungare la mostra per accogliere le scuole in lista. / Il curatore teme che ciò ritardi i prestiti ad altri musei. / Entrambi chiedono di verificare le date di restituzione. / Il verbale registra il confronto e rinvia la decisione. | The director wants to extend the exhibition to admit schools on the waiting list. / The curator fears this would delay loans to other museums. / Both ask to check return dates. / The minutes record the discussion and defer the decision. | La directora quiere prolongar la exposición para recibir a las escuelas en espera. / El conservador teme que se retrasen los préstamos a otros museos. / Ambos piden verificar las fechas de devolución. / El acta recoge el debate y aplaza la decisión. | Die Direktorin will die Ausstellung für Schulen auf der Warteliste verlängern. / Der Kurator befürchtet dadurch verspätete Leihgaben an andere Museen. / Beide wollen die Rückgabetermine prüfen. / Das Protokoll hält die Diskussion fest und vertagt die Entscheidung.',
    [
      'Chi desidera la proroga?~La direttrice|Who wants the extension?~The director|Di quién desea la prórroga.~La directora|Wer möchte die Verlängerung?~Die Direktorin',
      'Chi teme un ritardo?~Il curatore|Who fears a delay?~The curator|Di quién teme un retraso.~El conservador|Wer befürchtet Verzug?~Der Kurator',
      'Su cosa concordano?~Verificare le date di restituzione|What do they agree on?~Checking return dates|Señala en qué coinciden.~Verificar las fechas de devolución|Worin sind sie sich einig?~Rückgabetermine prüfen',
      'Qual è lo scopo del verbale?~Documentare il confronto|What is the purpose of the minutes?~Recording the discussion|Explica el propósito del acta.~Documentar el debate|Was bezweckt das Protokoll?~Die Diskussion festhalten',
      ['+1','Ci sono scuole in attesa.|Schools are waiting.|Hay escuelas en espera.|Schulen warten.'],
      ['-4','Il verbale approva la proroga.|The minutes approve the extension.|El acta aprueba la prórroga.|Das Protokoll genehmigt die Verlängerung.'],
      ['?','Il curatore ha già contattato altri musei.~contatti|The curator has contacted other museums.~contacts|El conservador ya contactó con otros museos.~contactos|Der Kurator hat andere Museen kontaktiert.~Kontakte'],
      ['-34','L’accordo sulla verifica chiude la decisione sulla mostra.|Agreement on the check settles the exhibition decision.|El acuerdo de verificar resuelve la decisión sobre la muestra.|Die Einigung zur Prüfung entscheidet über die Ausstellung.']
    ],
    'Come distinguere l’obiettivo della direttrice dall’esito della riunione?~Proroga proposta, decisione rinviata.|How does the director’s aim differ from the meeting outcome?~Extension proposed, decision deferred.|¿Cómo se distingue el objetivo de la directora del resultado?~Prórroga propuesta, decisión aplazada.|Wie unterscheidet sich das Ziel der Direktorin vom Sitzungsergebnis?~Verlängerung angestrebt, Beschluss vertagt.',[1,4],
    'Attribuisci la proposta alla direttrice. Per conoscere lo stato della decisione serve invece la chiusa del verbale.|Attribute the proposal to the director. Check the end of the minutes for the decision status.|Atribuye la propuesta a la directora. Consulta el cierre del acta para conocer el estado de la decisión.|Ordne den Vorschlag der Direktorin zu. Der Schluss des Protokolls zeigt den Stand der Entscheidung.');

  parte('nessi','Cause, conseguenze e limiti|Causes, consequences and limits|Causas, consecuencias y límites|Ursachen, Folgen und Grenzen',['relazioni-logiche']);
  brano(
    'A gennaio la cooperativa ha cambiato sede. / A marzo ha avviato un servizio serale grazie a un contributo regionale. / Tuttavia il contributo copre solo i turni dal lunedì al venerdì. / Perciò il sabato sera il servizio resta sospeso. | In January the cooperative moved premises. / In March it started an evening service thanks to a regional grant. / However, the grant covers only weekday shifts. / Therefore the service remains suspended on Saturday evenings. | En enero la cooperativa cambió de sede. / En marzo inició un servicio nocturno gracias a una ayuda regional. / Sin embargo, la ayuda solo cubre los turnos de lunes a viernes. / Por eso el servicio sigue suspendido los sábados por la noche. | Im Januar zog die Genossenschaft um. / Im März startete sie dank regionaler Förderung einen Abenddienst. / Allerdings gilt die Förderung nur für Schichten von Montag bis Freitag. / Deshalb ruht der Dienst weiterhin am Samstagabend.',
    [
      'Che cosa succede prima?~Il trasferimento|What happens first?~The move|Indica qué ocurre primero.~El traslado|Was geschieht zuerst?~Der Umzug',
      'Chi concede il contributo?~La regione|Who funds the service?~The region|Identifica a quien concede la ayuda.~La región|Wer fördert den Dienst?~Die Region',
      'Che cosa introduce «tuttavia»?~Un limite del contributo|What does “however” introduce?~A limit on the grant|Explica qué introduce «sin embargo».~Un límite de la ayuda|Was führt „allerdings“ ein?~Eine Fördergrenze',
      'Che cosa segnala «perciò»?~Una conseguenza|What does “therefore” signal?~A consequence|Señala qué indica «por eso».~Una consecuencia|Was zeigt „deshalb“ an?~Eine Folge',
      ['-2','Il servizio parte a gennaio.|Service begins in January.|El servicio empieza en enero.|Der Dienst beginnt im Januar.'],
      ['+34','Il limite dei fondi spiega la sospensione del sabato sera.|Funding limits explain the Saturday evening suspension.|El límite de la ayuda explica la suspensión del sábado noche.|Die Fördergrenze erklärt die Pause am Samstagabend.'],
      ['?','Il trasloco era necessario per ottenere i fondi.~requisiti del contributo|Moving was required to get the grant.~grant criteria|Mudarse era necesario para la ayuda.~requisitos|Der Umzug war Förderbedingung.~Förderbedingungen'],
      ['?','La cooperativa riceverà altri fondi in estate.~fondi futuri|The cooperative will get more funds in summer.~future grants|La cooperativa recibirá más ayudas en verano.~ayudas futuras|Im Sommer kommt weitere Förderung.~künftige Mittel']
    ],
    'Quale rapporto esplicito lega trasloco e avvio del servizio?~Successione temporale.|What explicit link joins the move and the launch?~A sequence in time.|¿Qué relación explícita une traslado e inicio?~Sucesión temporal.|Welcher ausdrückliche Zusammenhang besteht zwischen Umzug und Start?~Eine zeitliche Abfolge.',[1,2],
    'I mesi indicano l’ordine. L’espressione «grazie a» attribuisce l’avvio al contributo, lasciando aperto il ruolo del trasloco.|Months establish the order. “Thanks to” credits the grant, leaving the role of the move open.|Los meses indican el orden. «Gracias a» atribuye el inicio a la ayuda y deja abierto el papel del traslado.|Die Monate zeigen die Reihenfolge. „Dank“ nennt die Förderung als Grund, die Rolle des Umzugs bleibt offen.');
  brano(
    'La stima per il palco include legname e montaggio. / Restano esclusi i trasporti perché manca il percorso definitivo. / Se la piazza sarà chiusa ai camion, serviranno piccoli furgoni. / In quel caso si chiederà un secondo preventivo per i trasporti. | The stage estimate includes timber and assembly. / Transport is excluded because the route is unsettled. / If the square is closed to trucks, small vans will be needed. / In that case a second quote will be requested for transport. | La estimación del escenario incluye madera y montaje. / Se excluye el transporte porque falta la ruta definitiva. / Si se cierra la plaza a los camiones, harán falta furgonetas pequeñas. / En ese caso se pedirá otro presupuesto para el transporte. | Die Bühnenschätzung umfasst Holz und Aufbau. / Der Transport fehlt, weil die Route noch offen ist. / Falls der Platz für Lastwagen gesperrt wird, braucht man kleine Lieferwagen. / In diesem Fall wird ein zweites Angebot für den Transport angefordert.',
    [
      'Quale materiale è incluso?~Legname|Which material is included?~Timber|Nombra el material incluido.~Madera|Welches Material ist enthalten?~Holz',
      'Quale voce è esclusa?~Trasporti|Which item is excluded?~Transport|Indica la partida excluida.~Transporte|Welcher Posten fehlt?~Transport',
      'Perché la voce è esclusa?~Percorso da definire|Why is the item excluded?~The route is unsettled|Explica por qué se excluye.~Ruta sin definir|Warum fehlt der Posten?~Die Route ist offen',
      'Quale mezzo sostituirebbe i camion?~Piccoli furgoni|What would replace trucks?~Small vans|Di qué sustituiría a los camiones.~Furgonetas pequeñas|Was würde Lastwagen ersetzen?~Kleine Lieferwagen',
      ['+1','Il montaggio è compreso.|Assembly is included.|Se incluye el montaje.|Der Aufbau ist enthalten.'],
      ['-12','La stima copre anche il trasporto.|The estimate also covers transport.|El cálculo cubre también el transporte.|Auch der Transport ist enthalten.'],
      ['?','Il divieto per i camion è già deciso.~decisione sulla piazza|The truck ban is already decided.~access decision|La prohibición ya se ha decidido.~decisión de acceso|Das Verbot ist bereits beschlossen.~Zufahrtsbeschluss'],
      ['+34','La chiusura ai camion comporterebbe un’altra richiesta di prezzo.|Closing to trucks would trigger another quote request.|Cerrar a los camiones implicaría pedir otro precio.|Eine Lkw-Sperre würde eine weitere Preisanfrage auslösen.']
    ],
    'Si può già indicare il costo complessivo dei lavori con trasporto?~No, manca il costo del trasporto.|Can the total including transport already be stated?~No, transport cost is missing.|¿Se puede indicar ya el coste con transporte?~No, falta el coste del transporte.|Stehen die Gesamtkosten einschließlich Transport schon fest?~Nein, die Transportkosten fehlen.',[1,2],
    'Leggi insieme le voci incluse e l’esclusione motivata. Anche conoscendo l’importo della stima, resterebbe una voce da quantificare.|Combine included items with the explained exclusion. Even knowing the estimate would leave one item unpriced.|Une las partidas incluidas y la exclusión justificada. Incluso conociendo el importe estimado faltaría valorar una partida.|Berücksichtige die enthaltenen Posten und den begründeten Ausschluss. Selbst bei bekannter Schätzung bliebe ein Posten offen.');

  parte('deduzioni','Conclusioni necessarie e possibili|Necessary and possible conclusions|Conclusiones necesarias y posibles|Notwendige und mögliche Schlüsse',['inferenze']);
  brano(
    'Tutti i finalisti hanno consegnato un prototipo operativo. / Alcuni di loro hanno ottenuto anche un brevetto. / Mira è finalista. / Teo ha presentato un prototipo operativo senza chiedere brevetti. | All finalists submitted a working prototype. / Some of them also obtained a patent. / Mira is a finalist. / Teo submitted a working prototype without applying for patents. | Todos los finalistas entregaron un prototipo funcional. / Algunos también obtuvieron una patente. / Mira es finalista. / Teo presentó un prototipo funcional sin solicitar patentes. | Alle Finalisten haben einen funktionsfähigen Prototyp eingereicht. / Einige von ihnen erhielten zudem ein Patent. / Mira steht im Finale. / Teo reichte einen funktionsfähigen Prototyp ein, ohne Patente zu beantragen.',
    [
      'Chi è in finale per esplicita dichiarazione?~Mira|Who is explicitly named as a finalist?~Mira|Identifica a quien figura como finalista.~Mira|Wer steht ausdrücklich im Finale?~Mira',
      'Chi non ha chiesto brevetti?~Teo|Who applied for no patents?~Teo|Di quién no solicitó patentes.~Teo|Wer beantragte keine Patente?~Teo',
      'Che cosa accomuna Mira e Teo?~Un prototipo operativo|What do Mira and Teo share?~A working prototype|Señala qué tienen en común Mira y Teo.~Un prototipo funcional|Was haben Mira und Teo gemeinsam?~Einen funktionsfähigen Prototyp',
      'A quale gruppo rinvia «loro»?~Ai finalisti|Which group does “them” refer to?~Finalists|Identifica el referente de «algunos».~A los finalistas|Auf wen verweist „ihnen“?~Auf die Finalisten',
      ['-4','Teo ha chiesto un brevetto per il prototipo.|Teo applied to patent the prototype.|Teo pidió patentar el prototipo.|Teo beantragte ein Patent für den Prototyp.'],
      ['+13','Mira ha consegnato un prototipo operativo.|Mira submitted a working prototype.|Mira entregó un prototipo funcional.|Mira reichte einen funktionsfähigen Prototyp ein.'],
      ['?','Mira ha ottenuto un brevetto.~titolari|Mira obtained a patent.~patent holders|Mira obtuvo una patente.~titulares|Mira erhielt ein Patent.~Patentinhaber'],
      ['+12','Almeno una persona ha sia un brevetto sia un prototipo operativo.|At least one person has both a patent and a working prototype.|Al menos una persona tiene patente y prototipo funcional.|Mindestens eine Person hat ein Patent und einen funktionsfähigen Prototyp.']
    ],
    'La consegna del prototipo dimostra che Teo è in finale?~No, la condizione è solo necessaria.|Does submission prove Teo is a finalist?~No, it is only a necessary condition.|¿La entrega demuestra que Teo es finalista?~No, solo es condición necesaria.|Beweist die Abgabe, dass Teo im Finale steht?~Nein, sie ist nur notwendige Bedingung.',[1,4],
    'La regola va dai finalisti a chi ha consegnato. Anche un concorrente eliminato potrebbe aver soddisfatto quel requisito.|The rule runs from finalists to submitters. An eliminated entrant could also meet the requirement.|La regla va de los finalistas a quienes entregaron. Alguien eliminado también podría cumplir el requisito.|Die Regel führt vom Finale zur Abgabe. Auch ein ausgeschiedener Teilnehmer könnte diese Bedingung erfüllen.');
  brano(
    'Il corso serale ha più iscritti rispetto allo scorso anno. / La quota ordinaria è invariata. / Alcuni iscritti ricevono un esonero totale. / Il rapporto non indica il numero degli esoneri nei due anni. | Evening course enrolment rose from last year. / The standard fee is unchanged. / Some students receive a full waiver. / The report gives no waiver counts for either year. | El curso nocturno tiene más inscritos que el año pasado. / La cuota ordinaria sigue igual. / Algunos inscritos reciben una exención total. / El informe no indica cuántas exenciones hubo en cada año. | Der Abendkurs hat mehr Anmeldungen als im Vorjahr. / Die normale Gebühr bleibt gleich. / Einige Teilnehmende sind vollständig befreit. / Der Bericht nennt für keines der Jahre die Zahl der Befreiungen.',
    [
      'Quale numero è cresciuto?~Gli iscritti|Which count rose?~Enrolment|Di qué cifra creció.~Los inscritos|Welche Zahl stieg?~Die Anmeldungen',
      'Che cosa resta stabile?~La quota ordinaria|What stays constant?~The standard fee|Indica qué sigue igual.~La cuota ordinaria|Was bleibt gleich?~Die normale Gebühr',
      'Quanto versa un esonerato?~Zero|What does a student with a waiver pay?~Zero|Di cuánto paga un exento.~Cero|Was zahlt ein Befreiter?~Null',
      'Quale dato manca per entrambi gli anni?~Numero di esoneri|Which figure is absent for both years?~Waiver count|Indica qué falta de ambos años.~Número de exenciones|Was fehlt für beide Jahre?~Zahl der Befreiungen',
      ['-2','La quota ordinaria è aumentata.|The standard fee rose.|La cuota ordinaria subió.|Die normale Gebühr stieg.'],
      ['+3','Almeno un iscritto non versa la quota.|At least one student pays no fee.|Al menos un inscrito no paga la cuota.|Mindestens eine Person zahlt keine Gebühr.'],
      ['?','Sono aumentati gli iscritti paganti.~numero di paganti|More students pay fees.~payer count|Hay más inscritos de pago.~número de pagadores|Mehr Teilnehmende zahlen Gebühren.~Zahl der Zahlenden'],
      ['?','La percentuale di esonerati è costante.~esoneri per anno|The waiver rate is stable.~waivers by year|La proporción de exentos es estable.~exenciones por año|Der Anteil der Befreiten ist konstant.~Befreiungen pro Jahr']
    ],
    'Più iscritti garantiscono maggiori incassi dalle quote?~No, contano i paganti.|Does higher enrolment guarantee more fee income?~No, paying students matter.|¿Más inscritos garantizan mayores ingresos por cuotas?~No, cuentan quienes pagan.|Garantieren mehr Anmeldungen höhere Gebühreneinnahmen?~Nein, die Zahl der Zahlenden zählt.',[3,4],
    'Immagina che ogni iscritto in più sia esonerato e che il resto sia invariato. Il testo resta vero anche con incassi identici.|Suppose every additional student has a waiver and all else stays equal. The text holds even with identical receipts.|Supón que cada inscrito adicional está exento y lo demás sigue igual. El texto sigue siendo cierto con idénticos ingresos.|Angenommen, alle zusätzlichen Teilnehmenden sind befreit und sonst bleibt alles gleich. Der Text gilt auch bei identischen Einnahmen.');

  parte('base','Dati e base di confronto|Data and comparison groups|Datos y base de comparación|Daten und Bezugsgruppen',['dati-nel-testo']);
  brano(
    'A un sondaggio sul mercato rispondono 80 residenti e 120 pendolari. / Un quarto dei residenti intervistati preferisce il venerdì. / Fra i pendolari rispondenti la quota è uguale. / Il comune non ha intervistato i venditori. | A market survey receives replies from 80 residents and 120 commuters. / One quarter of responding residents prefer Friday. / The share among responding commuters is the same. / The town did not interview vendors. | Responden a una encuesta del mercado 80 residentes y 120 viajeros habituales. / Un cuarto de los residentes encuestados prefiere el viernes. / La proporción entre los viajeros que responden es igual. / El municipio no entrevistó a vendedores. | Zur Marktumfrage antworten 80 Anwohner und 120 Pendler. / Ein Viertel der antwortenden Anwohner bevorzugt Freitag. / Unter den antwortenden Pendlern ist der Anteil gleich. / Die Stadt befragte keine Händler.',
    [
      'Quale giorno è citato?~Venerdì|Which day is named?~Friday|Nombra el día citado.~Viernes|Welcher Tag wird erwähnt?~Freitag',
      'Quale categoria non è stata intervistata?~I venditori|Which group was not interviewed?~Vendors|Di a quiénes no se entrevistó.~Vendedores|Welche Gruppe wurde nicht befragt?~Händler',
      'Quanti residenti scelgono venerdì?~20 su 80|How many residents choose Friday?~20 of 80|Cuenta los residentes que prefieren el viernes.~20 de 80|Wie viele Anwohner wählen Freitag?~20 von 80',
      'Quanti pendolari scelgono venerdì?~30 su 120|How many commuters choose Friday?~30 of 120|Cuenta los viajeros que prefieren el viernes.~30 de 120|Wie viele Pendler wählen Freitag?~30 von 120',
      ['+23','Le due quote coincidono.|The two shares are equal.|Las dos proporciones coinciden.|Beide Anteile sind gleich.'],
      ['-123','I due gruppi danno lo stesso numero di preferenze al venerdì.|Both groups give Friday the same number of votes.|Ambos grupos dan el mismo número de votos al viernes.|Beide Gruppen geben dem Freitag gleich viele Stimmen.'],
      ['+123','Fra i pendolari ci sono dieci preferenze in più per il venerdì.|Commuters give Friday ten more votes than residents.|Los viajeros dan al viernes diez votos más que los residentes.|Pendler geben dem Freitag zehn Stimmen mehr als Anwohner.'],
      ['?','Un quarto dei venditori preferisce venerdì.~preferenze dei venditori|A quarter of vendors prefer Friday.~vendor preferences|Un cuarto de los vendedores prefiere el viernes.~preferencias de vendedores|Ein Viertel der Händler bevorzugt Freitag.~Händlerwünsche']
    ],
    'Come possono coincidere le quote pur variando i conteggi?~La base passa da 80 a 120.|How can the shares match while the counts differ?~The base changes from 80 to 120.|¿Cómo pueden coincidir las proporciones con recuentos distintos?~La base pasa de 80 a 120.|Warum sind die Anteile gleich, die Anzahlen aber verschieden?~Die Bezugszahl steigt von 80 auf 120.',[1,3],
    'La stessa frazione si applica al numero di rispondenti del rispettivo gruppo. Un quarto di 80 dà 20, un quarto di 120 dà 30.|Apply the same fraction to each group’s own respondents. A quarter of 80 is 20 and a quarter of 120 is 30.|Aplica la misma fracción a cada grupo de respuestas. Un cuarto de 80 es 20 y un cuarto de 120 es 30.|Wende den Anteil jeweils auf die eigene Gruppe an. Ein Viertel von 80 ist 20, ein Viertel von 120 ist 30.');
  brano(
    'Nel primo semestre viene accettato il 30% delle domande complete. / In luglio cambia il modulo. / Nel secondo semestre è accettato il 45% delle domande complete. / Il rapporto esclude le domande incomplete e non riporta i totali. | In the first half of the year 30% of complete applications are accepted. / The form changes in July. / In the second half 45% of complete applications are accepted. / The report excludes incomplete applications and omits totals. | En el primer semestre se acepta el 30% de las solicitudes completas. / En julio cambia el formulario. / En el segundo semestre se acepta el 45% de las solicitudes completas. / El informe excluye las incompletas y omite los totales. | Im ersten Halbjahr werden 30% der vollständigen Anträge angenommen. / Im Juli ändert sich das Formular. / Im zweiten Halbjahr werden 45% der vollständigen Anträge angenommen. / Der Bericht schließt unvollständige Anträge aus und nennt keine Gesamtzahlen.',
    [
      'Che cosa cambia a luglio?~Il modulo|What changes in July?~The form|Indica qué cambia en julio.~El formulario|Was ändert sich im Juli?~Das Formular',
      'Qual è la base del 45%?~Domande complete del secondo semestre|What is the base of 45%?~Complete second-half applications|Identifica la base del 45%.~Solicitudes completas del segundo semestre|Was ist die Basis der 45%?~Vollständige Anträge im zweiten Halbjahr',
      'Di quanti punti sale il tasso?~15 punti percentuali|By how many points does the rate rise?~15 percentage points|Di en cuántos puntos sube la tasa.~15 puntos porcentuales|Um wie viele Punkte steigt die Quote?~15 Prozentpunkte',
      'Quale tasso è la base della crescita relativa?~Il 30% iniziale|Which rate is the base for relative growth?~The initial 30%|Indica la base del crecimiento relativo.~El 30% inicial|Welche Quote ist Basis des relativen Wachstums?~Die anfänglichen 30%',
      ['-4','La base include le domande incomplete.|The base includes incomplete applications.|La base incluye las solicitudes incompletas.|Die Basis umfasst unvollständige Anträge.'],
      ['+13','Il tasso del secondo semestre supera quello del primo.|The second-half rate exceeds the first.|La tasa del segundo semestre supera la del primero.|Die Quote ist im zweiten Halbjahr höher.'],
      ['?','Le domande accolte sono più numerose.~totali per semestre|More applications are accepted in absolute terms.~half-year totals|Se aceptan más solicitudes en cifras absolutas.~totales semestrales|Absolut werden mehr Anträge angenommen.~Halbjahressummen'],
      ['?','Il modulo ha causato l’aumento.~prova del nesso causale|The form caused the rise.~causal evidence|El formulario provocó el aumento.~prueba causal|Das Formular verursachte den Anstieg.~Kausalnachweis']
    ],
    'Quanto cresce il tasso in termini relativi?~Cresce del 50%.|What is the relative increase in the rate?~It increases by 50%.|¿Cuánto crece la tasa en términos relativos?~Crece un 50%.|Wie stark steigt die Quote relativ?~Sie steigt um 50%.',[1,3],
    'La differenza è di 15 punti percentuali. Rapportala ai 30 punti iniziali. Il rapporto vale un mezzo.|The difference is 15 percentage points. Divide by the initial 30 points. The ratio is one half.|La diferencia es de 15 puntos porcentuales. Divide por los 30 iniciales. El cociente es un medio.|Die Differenz beträgt 15 Prozentpunkte. Teile durch die anfänglichen 30 Punkte. Der Quotient ist ein Halb.');

  parte('alternative','Controllo rapido delle alternative|Checking options quickly|Comprobación rápida de opciones|Antworten schnell prüfen',['metodo-a-tempo']);
  brano(
    'Due plessi dello stesso istituto hanno provato un atlante digitale per tre mesi. / Solo i docenti di geografia hanno compilato il questionario. / Hanno segnalato una preparazione più rapida delle lezioni. / In giugno il preside valuterà se rinnovare la licenza. | Two campuses of one school tested a digital atlas for three months. / Only geography teachers completed the survey. / They reported faster lesson preparation. / In June the head will consider renewing the licence. | Dos sedes de una escuela probaron un atlas digital durante tres meses. / Solo los docentes de geografía respondieron al cuestionario. / Indicaron que preparaban las clases más rápido. / En junio el director valorará si renueva la licencia. | Zwei Standorte einer Schule erprobten drei Monate lang einen digitalen Atlas. / Nur Geografielehrkräfte beantworteten den Fragebogen. / Sie berichteten von schnellerer Unterrichtsvorbereitung. / Im Juni prüft die Schulleitung eine Verlängerung der Lizenz.',
    [
      'Tre settimane o tre mesi?~Tre mesi|Three weeks or three months?~Three months|Elige entre tres semanas y tres meses.~Tres meses|Drei Wochen oder drei Monate?~Drei Monate',
      'Chi valuta il rinnovo?~Il preside|Who considers renewal?~The head|Di quién valora la renovación.~El director|Wer prüft die Verlängerung?~Die Schulleitung',
      'Voti o tempo di preparazione?~Tempo di preparazione|Grades or preparation time?~Preparation time|Elige entre notas y tiempo de preparación.~Tiempo de preparación|Noten oder Vorbereitungszeit?~Vorbereitungszeit',
      'A quale frase tornare per delimitare i rispondenti?~Alla seconda|Which sentence identifies the respondent group?~The second|Busca la frase que delimita a los encuestados.~La segunda|Welcher Satz grenzt die Befragten ein?~Der zweite',
      ['-1','La prova ha coinvolto un solo plesso.|The trial involved just one campus.|La prueba abarcó una sola sede.|Nur ein Standort nahm teil.'],
      ['+23','Chi ha risposto riferisce di risparmiare tempo nella preparazione.|Respondents report saving preparation time.|Los encuestados afirman ahorrar tiempo al preparar clases.|Die Befragten berichten von Zeitersparnis bei der Vorbereitung.'],
      ['?','Con l’atlante sono migliorati i voti.~risultati degli studenti|Grades improved with the atlas.~student results|Con el atlas mejoraron las notas.~resultados escolares|Der Atlas verbesserte die Noten.~Schülerleistungen'],
      ['-2','Hanno risposto anche docenti esclusivamente di storia.|Teachers who teach history alone also replied.|Respondieron docentes de geografía y otros solo de historia.|Geografielehrkräfte und reine Geschichtslehrkräfte antworteten.']
    ],
    'Quale parte della frase «due plessi hanno provato l’atlante e il rinnovo è garantito» va scartata?~«Il rinnovo è garantito».|Which part of “two campuses tested the atlas and renewal is guaranteed” should be rejected?~“Renewal is guaranteed.”|¿Qué parte de «dos sedes probaron el atlas y la renovación está garantizada» se descarta?~«La renovación está garantizada».|Welcher Teil von „Zwei Standorte testeten den Atlas und die Verlängerung ist sicher“ ist zu verwerfen?~„Die Verlängerung ist sicher.“',[1,4],
    'La prima parte coincide con l’apertura. La valutazione futura lascia aperto l’esito, quindi la seconda parte introduce una certezza indebita.|The first part matches the opening. The future review leaves the outcome open, so the second adds unjustified certainty.|La primera parte coincide con el inicio. La evaluación futura deja abierto el resultado y la segunda parte añade certeza sin fundamento.|Der erste Teil entspricht dem Anfang. Die künftige Prüfung lässt das Ergebnis offen, der zweite Teil unterstellt Gewissheit.');
  brano(
    'La mensa accetta prenotazioni per il pranzo dal lunedì al venerdì. / Per la cena si entra sempre in ordine di arrivo. / Nel primo mese le code a pranzo si accorciano nella sede Nord. / La sede Sud non ha raccolto dati sulle code. | The canteen accepts lunch bookings Monday to Friday. / Dinner is always first come, first served. / In the first month lunch queues shorten at the North site. / The South site collected no queue data. | El comedor acepta reservas para el almuerzo de lunes a viernes. / Para cenar se entra siempre por orden de llegada. / El primer mes se acortan las colas del almuerzo en la sede Norte. / La sede Sur no recogió datos sobre las colas. | Die Kantine nimmt von Montag bis Freitag Reservierungen zum Mittagessen an. / Abends gilt immer die Reihenfolge der Ankunft. / Im ersten Monat werden die Warteschlangen mittags am Standort Nord kürzer. / Der Standort Süd erhob keine Daten zu Warteschlangen.',
    [
      'Per quale pasto si citano prenotazioni?~Pranzo|Lunch or dinner bookings?~Lunch|Indica si se reserva para almorzar o cenar.~Almuerzo|Reservierung mittags oder abends?~Mittags',
      'Dove mancano i dati?~Sede Sud|Where are data missing?~South site|Di dónde faltan datos.~Sede Sur|Wo fehlen Daten?~Standort Süd',
      'Quale periodo copre il risultato?~Il primo mese|What period does the finding cover?~The first month|Identifica el periodo del resultado.~El primer mes|Für welchen Zeitraum gilt der Befund?~Den ersten Monat',
      'Quale criterio vale di sera?~Ordine di arrivo|What rule applies at dinner?~Order of arrival|Indica qué criterio rige en la cena.~Orden de llegada|Was gilt am Abend?~Reihenfolge der Ankunft',
      ['+1','Il martedì si può prenotare il pranzo.|Tuesday lunch can be booked.|Se puede reservar el almuerzo del martes.|Dienstags ist das Mittagessen reservierbar.'],
      ['-12','Il venerdì la prenotazione dà precedenza anche a cena.|Friday bookings give dinner priority too.|El viernes la reserva da prioridad también en la cena.|Freitags gibt die Reservierung auch abends Vorrang.'],
      ['?','Le code al Sud sono rimaste uguali.~code al Sud|Queues in the South stayed unchanged.~South queue data|Las colas del Sur no cambiaron.~colas del Sur|Im Süden blieben die Schlangen gleich.~Wartedaten Süd'],
      ['?','La riduzione al Nord dura per tutto l’anno.~mesi successivi|Shorter queues in the North last all year.~later months|La reducción en el Norte dura todo el año.~meses siguientes|Im Norden hält der Rückgang das ganze Jahr an.~Folgemonate']
    ],
    'Quale parte di «le code a pranzo calano in entrambe le sedi» estende il risultato?~«In entrambe le sedi».|Which part of “lunch queues fall at both sites” extends the finding?~“At both sites.”|¿Qué parte de «las colas del almuerzo bajan en ambas sedes» amplía el resultado?~«En ambas sedes».|Welcher Teil von „Mittags verkürzen sich die Warteschlangen an beiden Standorten“ erweitert den Befund?~„An beiden Standorten.“',[3,4],
    'Isola il luogo del risultato. Il Nord ha una riduzione osservata, mentre per il Sud mancano misure utili al confronto.|Check the location attached to the finding. The North has an observed decrease, while the South lacks measurements for comparison.|Localiza el resultado. En el Norte se observa una reducción y en el Sur faltan mediciones para comparar.|Prüfe den Ort des Befunds. Im Norden ist ein Rückgang beobachtet worden, im Süden fehlen Vergleichsdaten.');
}
