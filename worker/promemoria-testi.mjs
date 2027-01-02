// Testi dei promemoria di studio (27/12/2026, richiesta di Carmine: «1 mail al giorno, sempre diversa, sempre più
// persuasiva; più tempo è passato e più deve essere delicata»).
// Cinque fasi secondo i giorni di assenza. In ogni fase i testi sono almeno quanti i giorni, quindi durante la stessa
// assenza non se ne ripete nessuno. Ogni voce: [oggetto, testo, oggetto per chi non ha un ultimo argomento].
// {n} nome, {a} ultimo argomento, {m} materia. Il testo vale anche per chi non ha mai aperto un argomento.
export const FASI = [7, 14, 28, 42, Infinity];
export const GIORNO_ULTIMA = 56;

export const TESTI_PROMEMORIA = {
  it: {
    aperture: [
      "l'ultima volta stavi studiando {a} di {m}.",
      "l'ultimo argomento che hai aperto è {a} di {m}.",
      'puoi ripartire da {a} di {m}, dove avevi lasciato.',
      'su {m} il tuo ultimo argomento è stato {a}.',
    ],
    apertureDelicate: [
      'se vorrai riprendere, il tasto qui sotto porta a {a} di {m}.',
      "ho tenuto il segno su {a} di {m}, l'ultimo argomento che avevi aperto.",
      'il tuo ultimo argomento, {a} di {m}, è ancora a portata di mano.',
    ],
    ferma: 'Se preferisci non ricevere più queste email, il link in fondo le ferma subito.',
    ultima: ['Per ora mi fermo qui, {n}', "Questa è l'ultima email di promemoria. L'account resta attivo e puoi tornare a studiare quando vuoi, dal punto in cui avevi lasciato."],
    fasi: [
      [
        ['{n}, dieci minuti oggi?', 'Dieci minuti al giorno aiutano a tenere freschi i procedimenti. Una serie di domande a tempo entra bene fra due lezioni o la sera, prima di chiudere i libri.'],
        ['Riprendiamo {a}, {n}?', 'Dopo pochi giorni i passaggi sono ancora chiari, quindi riprendere adesso costa poca fatica.', 'Riprendiamo lo studio, {n}?'],
        ['Quindici domande per oggi, {n}', 'Una serie è fatta di quindici domande e dopo ogni risposta compare la spiegazione, quindi anche un errore serve a ripassare il procedimento.'],
        ["Un po' di {m} anche oggi", "Per l'esame conta la costanza, perché ogni giorno in cui studi anche poco rende più facile il giorno successivo.", "Un po' di studio anche oggi"],
        ['{n}, un esercizio svolto per oggi', 'Gli esercizi svolti riportano tutti i passaggi con la spiegazione e i primi di ogni capitolo sono gratuiti. Seguirne uno per intero è già una buona sessione di studio.'],
        ['{n}, continua a salire di livello', 'Ogni risposta corretta ti dà punti esperienza e ti avvicina al livello successivo. Una serie di domande oggi porta un po’ più avanti il lavoro che hai già fatto.'],
        ["Un passo verso l'esame di {m}", "Chi arriva preparato all'esame ha ripreso gli argomenti molte volte, anche per pochi minuti. Oggi puoi aggiungere uno di questi momenti.", 'Un passo verso il prossimo esame'],
        ['{n}, il punto da cui ripartire', 'Riprendere è più semplice quando si sa già che cosa aprire. Il tasto qui sotto ti porta direttamente al materiale.'],
        ['Domande nuove su {a}', "Le domande cambiano da una serie all'altra, quindi puoi tornare sullo stesso argomento e trovarne di nuove.", '{n}, ci sono domande nuove'],
        ['{n}, a che punto sei con {m}?', 'Una serie di domande fa vedere quali procedimenti ricordi bene e quali sono da rileggere nella teoria.', '{n}, a che punto sei con lo studio?'],
        ['Una definizione al giorno, {n}', 'Rileggere una definizione insieme al suo esempio richiede pochi minuti. Spesso, una volta aperta la pagina, si continua con il teorema che segue.'],
        ['Ripasso di {a}', 'Rivedere un argomento a distanza di qualche giorno aiuta a ricordarlo più a lungo. Oggi è un buon momento per farlo.', 'Un ripasso veloce, {n}?'],
        ["{n}, che cosa si fa in mezz'ora", "In mezz'ora puoi rileggere un paragrafo di teoria, seguire un esercizio svolto e provare a rifarlo per conto tuo."],
        ["{m}, un argomento dopo l'altro", 'Ogni capitolo usa quelli precedenti, quindi un argomento ripreso oggi rende più leggibile quello di domani.', "Un argomento dopo l'altro"],
      ],
      [
        ['{n}, si riparte da poco', 'Dopo una pausa è più semplice ripartire da una cosa piccola. Un solo esercizio svolto basta per ritrovare il filo.'],
        ['Riprendere costa meno di quanto sembri', 'Le prime domande riportano alla mente i procedimenti e da lì si va avanti con più sicurezza.'],
        ['Il lavoro che hai già fatto resta', 'Il livello e i punti sono nel tuo account come li avevi lasciati, quindi riparti da quello che hai già costruito.'],
        ['{n}, le settimane piene capitano', 'Fra lezioni e altri esami qualche giorno di studio salta. Dieci minuti oggi rimettono in moto il ritmo.'],
        ['Un inizio facile, {n}', 'Per riprendere confidenza puoi scegliere un argomento che conosci già. Le risposte corrette arrivano presto e aiutano a passare al capitolo dopo.'],
        ['{n}, un dubbio da chiarire?', "Se lo studio si è fermato su un passaggio poco chiaro, puoi chiedere a Pi, l'assistente del sito, che risponde sulla pagina che stai leggendo."],
        ['Oggi è un buon giorno per {m}', 'Ogni esame superato è fatto di tante giornate di studio normali. Quella di oggi può essere una di queste.', 'Oggi è un buon giorno per ricominciare'],
      ],
      [
        ['{n}, come va lo studio?', 'Sono passate un paio di settimane e può darsi che tu stia lavorando su altro. Quando tornerai a questa parte del programma, troverai tutto come prima.'],
        ['Con calma, da un esempio', 'Un esempio svolto si legge in pochi minuti, anche senza ricordare tutto il resto. È un modo tranquillo per riaprire il capitolo.'],
        ['Ognuno ha il suo ritmo, {n}', "Le pause fanno parte dello studio. Se oggi hai un quarto d'ora, una pagina di teoria è un buon inizio."],
        ['Un paragrafo, quando ti va', 'La teoria è divisa in paragrafi con i loro esempi. Puoi leggerne uno e fermarti lì.'],
        ['Una seconda lettura', 'Capita che un argomento risulti pesante la prima volta. Riletto dopo qualche settimana può sembrare più semplice, perché nel frattempo hai visto altre cose.'],
        ['{n}, un passo indietro che aiuta', 'Quando un capitolo non torna, spesso manca un passaggio di quelli precedenti. Rivedere prima quello rende il resto più leggero.'],
        ['Una domanda sola, {n}', 'Puoi aprire una serie, rispondere a una domanda e chiudere. La spiegazione è utile anche così.'],
        ['I tuoi progressi sono ancora qui', 'Il tuo account conserva il livello raggiunto e i punti raccolti. Puoi riprendere da lì nel giorno che preferisci.'],
        ['Per quando avrai un momento', 'Questa settimana può bastare un solo esercizio svolto, letto senza fretta.'],
        ['Un modo leggero per riprendere', 'Puoi leggere soltanto le definizioni di un capitolo e lasciare le dimostrazioni a un altro giorno. Danno già un’idea chiara di che cosa si studia.'],
        ["{n}, hai già una data d'esame?", "Nella pagina della materia puoi segnare la data dell'esame. Vedi quanti giorni hai davanti e distribuisci gli argomenti con più tranquillità."],
        ["L'argomento che ti interessa di più", 'Per tornare a studiare aiuta scegliere un argomento che ti piace, anche fuori ordine. Al resto si arriva dopo.'],
        ['Un capitolo alla volta, {n}', 'Quello che è rimasto indietro si riprende un pezzo per volta. Il primo passo è aprire una pagina.'],
        ['Un saluto e un esercizio', 'Passo per un saluto e per lasciarti un punto da cui ripartire. Per oggi un esercizio svolto, letto con calma, è più che sufficiente.'],
      ],
      [
        ['{n}, spero che vada tutto bene', 'È passato circa un mese dalla tua ultima visita. Se in questo periodo hai avuto altro da fare va benissimo, il materiale resta a tua disposizione.'],
        ['Quando vorrai riprendere', 'Il tuo account è come lo avevi lasciato. Per tornare basta un tocco, nel giorno che scegli tu.'],
        ['Senza impegno, {n}', "Se ti va di dare un'occhiata, una pagina di teoria si legge in pochi minuti. Se oggi non è il giorno adatto, va bene lo stesso."],
        ['Piccoli passi', "Dopo un mese è normale sentire un po' di distanza dalla materia. Un esempio semplice aiuta a ritrovare il linguaggio e il resto viene con calma."],
        ["C'è qualcosa che ti ha fermato?", "A volte ci si ferma su un solo passaggio. Se è successo anche a te, Pi, l'assistente del sito, può spiegartelo con altre parole."],
        ['Lo studio segue i tuoi tempi', 'Gli argomenti restano gli stessi fra una settimana o fra un mese. Puoi tornarci quando hai la testa più libera.'],
        ['{n}, la parte più lenta è la prima', 'Riprendere dopo una pausa lunga costa un po’ di fatica nelle prime pagine. Poi si ritrova il filo e si procede meglio.'],
        ['Se stai preparando un altro esame', 'È normale mettere da parte una materia per concentrarsi su un’altra. Quando sarà di nuovo il suo turno, qui potrai riprendere con calma.'],
        ['Due minuti, se ti va', 'Puoi aprire la pagina, leggere la prima definizione e decidere se andare avanti. Anche due minuti vanno bene.'],
        ['Anche le pause servono, {n}', 'Chi studia per anni si ferma e riparte molte volte. Quando vorrai ripartire, un esercizio svolto è un buon primo passo.'],
        ['Qualcosa di semplice, {n}', 'Puoi scegliere uno degli esercizi svolti gratuiti e seguirlo passaggio per passaggio, senza scrivere nulla.'],
        ['Con i tuoi tempi', 'Ogni percorso di studio ha una velocità diversa. Il tuo può riprendere nel momento che ti è più comodo.'],
        ['{n}, è rimasto tutto al suo posto', 'Il livello che avevi raggiunto è ancora nel tuo account. Se ti fa piacere, puoi passare a dare uno sguardo.'],
        ['Una lettura breve', 'Se oggi hai un po’ di tempo libero, una lettura breve è un modo leggero per ricominciare. Altrimenti ci sarà un altro giorno adatto.'],
      ],
      [
        ['Un saluto, {n}', 'Ti scrivo per un saluto e per dirti che il tuo account è ancora attivo. Se un giorno ti servirà un esercizio spiegato per bene, sai dove trovarlo.'],
        ['Se ti tornerà utile', 'Può darsi che per ora questa materia non ti serva. Se più avanti ti tornerà utile, il materiale è qui.'],
        ['{n}, come stai?', 'Spero che questo periodo stia andando bene. Lo studio si può riprendere in qualsiasi momento, anche da una sola pagina.'],
        ['Il sito resta a tua disposizione', 'Puoi rientrare quando vuoi e scegliere l’argomento che ti serve in quel momento, senza nulla da recuperare prima.'],
        ['Una pagina, se ti fa piacere', 'Una pagina letta con calma è abbastanza per una giornata. Il resto può aspettare.'],
        ['In bocca al lupo, {n}', "Se hai già dato l'esame, spero che sia andato bene. Se lo darai più avanti, qui trovi il materiale per prepararlo."],
        ['Quando avrai un po’ di spazio', 'Nei periodi pieni lo studio passa in secondo piano, ed è comprensibile. Più avanti potrai ripartire da un esempio svolto.'],
        ['Se ti serve una spiegazione', "Se c'è un argomento che non ti torna, puoi cercarlo sul sito e leggere come viene spiegato. A volte basta vederlo scritto in un altro modo."],
        ['{n}, i tuoi progressi restano', 'Il lavoro che hai fatto è conservato nel tuo account. Al ritorno ritrovi lo stesso livello.'],
        ['Per un pomeriggio tranquillo', 'Se ti capita un pomeriggio libero, puoi usarlo per rileggere un capitolo. Decidi tu quando.'],
        ['Una materia alla volta', 'Ci sono periodi in cui una materia resta ferma perché ne stai seguendo altre. Potrai riaprirla quando avrai finito.'],
        ['Grazie per aver scelto il sito', 'Mi fa piacere che tu abbia scelto di provarlo. Se vorrai tornare a studiare qui, ne sarò contento.'],
        ['Quando sarà il momento, {n}', 'Puoi tornare fra una settimana o fra qualche mese. Il giorno in cui ti servirà un ripasso, troverai tutto in ordine.'],
        ['Un giorno qualsiasi va bene', 'Per ricominciare va bene un giorno qualsiasi e un esercizio qualsiasi. Dopo il primo, il secondo viene più naturale.'],
      ],
    ],
  },
  en: {
    aperture: [
      'last time you were studying {a} in {m}.',
      'the last topic you opened is {a} in {m}.',
      'you can start again from {a} in {m}, where you left off.',
      'in {m} your latest topic was {a}.',
    ],
    apertureDelicate: [
      'if you would like to pick it up again, the button below takes you to {a} in {m}.',
      'I have kept your place at {a} in {m}, the last topic you opened.',
      'your latest topic, {a} in {m}, is still within easy reach.',
    ],
    ferma: 'If you would rather not receive these emails any more, the link at the bottom stops them right away.',
    ultima: ['I will stop here for now, {n}', 'This is the last reminder email. Your account stays active and you can come back to studying whenever you like, from where you left off.'],
    fasi: [
      [
        ['{n}, ten minutes today?', 'Ten minutes a day help keep the methods fresh. A set of timed questions fits well between two lectures or in the evening before you close your books.'],
        ['Shall we pick up {a}, {n}?', 'After only a few days the steps are still clear, so starting again now takes little effort.', 'Shall we get back to studying, {n}?'],
        ['Fifteen questions for today, {n}', 'A set has fifteen questions and an explanation appears after each answer, so even a mistake helps you review the method.'],
        ['A little {m} today too', 'What counts for the exam is consistency, because every day you study, even briefly, makes the next one easier.', 'A little study today too'],
        ['{n}, one worked exercise for today', 'Worked exercises show every step with its explanation, and the first ones in each chapter are free. Following one from start to finish is already a good study session.'],
        ['{n}, keep levelling up', 'Every correct answer gives you XP and brings you closer to the next level. A set of questions today takes the work you have done a little further.'],
        ['One step towards your {m} exam', 'Students who reach the exam well prepared have gone back to the topics many times, even for a few minutes. Today you can add one of those moments.', 'One step towards your next exam'],
        ['{n}, where to start again', 'Getting back to work is easier when you already know what to open. The button below takes you straight to the material.'],
        ['New questions on {a}', 'The questions change from one set to the next, so you can return to the same topic and find new ones.', '{n}, there are new questions'],
        ['{n}, how is {m} going?', 'A set of questions shows which methods you remember well and which ones to read again in the theory.', '{n}, how is studying going?'],
        ['One definition a day, {n}', 'Reading a definition again together with its example takes a few minutes. Once the page is open, people often carry on with the theorem that follows.'],
        ['Review: {a}', 'Going back to a topic after a few days helps you remember it for longer. Today is a good time to do it.', 'A quick review, {n}?'],
        ['{n}, what fits in half an hour', 'In half an hour you can reread a section of theory, follow a worked exercise and try to redo it on your own.'],
        ['{m}, one topic after another', 'Each chapter uses the previous ones, so a topic you review today makes the next one easier to read.', 'One topic after another'],
      ],
      [
        ['{n}, start again with something small', 'After a break it is easier to begin with something small. A single worked exercise is enough to pick up the thread.'],
        ['Starting again takes less than it seems', 'The first questions bring the methods back to mind, and from there you move on with more confidence.'],
        ['The work you have done is still there', 'Your level and points are in your account just as you left them, so you start again from what you have already built.'],
        ['{n}, busy weeks happen', 'Between lectures and other exams, some study days get skipped. Ten minutes today get the rhythm going again.'],
        ['An easy start, {n}', 'To regain confidence you can choose a topic you already know. Correct answers come quickly and help you move on to the next chapter.'],
        ['{n}, a doubt to clear up?', 'If you stopped at a step that was not clear, you can ask Pi, the website assistant, who answers about the page you are reading.'],
        ['Today is a good day for {m}', 'Every passed exam is made of many ordinary study days. Today can be one of them.', 'Today is a good day to start again'],
      ],
      [
        ['{n}, how are your studies going?', 'A couple of weeks have passed and you may be working on something else. When you come back to this part of the syllabus, you will find everything as before.'],
        ['Take your time, with an example', 'A worked example takes a few minutes to read, even without remembering everything else. It is a calm way to reopen the chapter.'],
        ['Everyone has their own pace, {n}', 'Breaks are part of studying. If you have a quarter of an hour today, one page of theory is a good start.'],
        ['One section, when you feel like it', 'The theory is divided into sections with their own examples. You can read one and stop there.'],
        ['A second reading', 'A topic can feel heavy the first time. Read again after a few weeks, it may seem simpler, because you have seen other things in the meantime.'],
        ['{n}, a step back that helps', 'When a chapter does not add up, a step from an earlier one is often missing. Going over that first makes the rest lighter.'],
        ['Just one question, {n}', 'You can open a set, answer one question and close it. The explanation is useful that way too.'],
        ['Your progress is still here', 'Your account keeps the level you reached and the points you collected. You can start again from there on the day you prefer.'],
        ['For when you have a moment', 'This week a single worked exercise, read without hurry, can be enough.'],
        ['A light way to start again', 'You can read only the definitions of a chapter and leave the proofs for another day. They already give a clear idea of what it is about.'],
        ['{n}, do you have an exam date yet?', 'On the subject page you can enter your exam date. You see how many days you have ahead and can spread the topics out more calmly.'],
        ['The topic you find most interesting', 'When coming back to studying, it helps to choose a topic you like, even out of order. The rest can follow later.'],
        ['One chapter at a time, {n}', 'What was left behind can be picked up one piece at a time. The first step is opening a page.'],
        ['A hello and an exercise', 'I am writing to say hello and to leave you a place to start from. For today, one worked exercise read calmly is more than enough.'],
      ],
      [
        ['{n}, I hope all is well', 'About a month has passed since your last visit. If you have had other things to do, that is perfectly fine, and the material remains available to you.'],
        ['Whenever you want to start again', 'Your account is just as you left it. One tap is enough to come back, on the day you choose.'],
        ['No commitment, {n}', 'If you feel like having a look, a page of theory takes a few minutes. If today is not the right day, that is fine too.'],
        ['Small steps', 'After a month it is normal to feel a little distant from the subject. A simple example helps you find the language again, and the rest comes with time.'],
        ['Did something hold you up?', 'Sometimes a single step is what stops us. If that happened to you, Pi, the website assistant, can explain it in other words.'],
        ['Studying at your own time', 'The topics will be the same in a week or in a month. You can come back to them when your mind is clearer.'],
        ['{n}, the first pages are the slowest', 'Starting again after a long break takes some effort in the first pages. Then you find the thread and it goes better.'],
        ['If you are preparing another exam', 'It is normal to set one subject aside to focus on another. When its turn comes again, you can pick it up here calmly.'],
        ['Two minutes, if you like', 'You can open the page, read the first definition and decide whether to go on. Even two minutes are fine.'],
        ['Breaks are useful too, {n}', 'Anyone who studies for years stops and starts many times. When you want to start again, a worked exercise is a good first step.'],
        ['Something simple, {n}', 'You can choose one of the free worked exercises and follow it step by step, without writing anything.'],
        ['At your own pace', 'Every study path has its own speed. Yours can start again whenever it suits you best.'],
        ['{n}, everything is still in place', 'The level you had reached is still in your account. If you would like to, you can drop by and have a look.'],
        ['A short read', 'If you have some free time today, a short read is a light way to start again. Otherwise there will be another suitable day.'],
      ],
      [
        ['A quick hello, {n}', 'I am writing to say hello and to let you know that your account is still active. If one day you need an exercise explained properly, you know where to find it.'],
        ['If it becomes useful again', 'Perhaps you do not need this subject for now. If it becomes useful later on, the material is here.'],
        ['{n}, how are you?', 'I hope things are going well. You can take up studying again at any time, even from a single page.'],
        ['The website remains available to you', 'You can come back whenever you like and choose the topic you need at that moment, with nothing to catch up on first.'],
        ['One page, if you would like', 'One page read calmly is enough for a day. The rest can wait.'],
        ['Good luck, {n}', 'If you have already taken the exam, I hope it went well. If you will take it later, you will find the material to prepare for it here.'],
        ['When you have a little room', 'In busy periods studying takes second place, and that is understandable. Later on you can start again from a worked example.'],
        ['If you need an explanation', 'If there is a topic that does not add up, you can look it up on the website and read how it is explained. Sometimes seeing it written another way is enough.'],
        ['{n}, your progress stays', 'The work you have done is kept in your account. When you return you will find the same level.'],
        ['For a quiet afternoon', 'If you happen to have a free afternoon, you can use it to reread a chapter. You decide when.'],
        ['One subject at a time', 'There are periods when a subject stands still because you are following others. You can reopen it when you are done.'],
        ['Thank you for joining the website', 'I am glad you chose to try it. If you want to come back and study here, I will be happy to have you.'],
        ['When the time comes, {n}', 'You can come back in a week or in a few months. The day you need a review, you will find everything in order.'],
        ['Any day will do', 'Any day and any exercise are fine for starting again. After the first one, the second comes more naturally.'],
      ],
    ],
  },
  fr: {
    aperture: [
      'La dernière fois, tu as travaillé sur « {a} » dans « {m} ».',
      'Ton dernier chapitre dans « {m} » était « {a} ».',
      'Tu peux reprendre « {a} » dans « {m} » là où tu en étais.',
      'Dans « {m} », tu as consulté « {a} » en dernier.',
    ],
    apertureDelicate: [
      'Si tu souhaites reprendre, le lien ci-dessous mène à « {a} » dans « {m} ».',
      'Nous avons gardé ta place dans « {m} », au chapitre « {a} ».',
      'Tu peux toujours ouvrir « {a} », le dernier chapitre consulté dans « {m} ».',
    ],
    ferma: 'Le lien en bas de cet e-mail te permet de désactiver les rappels immédiatement.',
    ultima: [
      'Mon dernier rappel, {n}',
      'C’est mon dernier rappel de révision. Ton compte reste actif et tu peux reprendre ton travail quand tu le souhaites.',
    ],
    fasi: [
      [
        ['{n}, tu as dix minutes aujourd’hui ?', 'Dix minutes par jour aident à garder les méthodes en tête. Tu peux faire une série de questions chronométrées entre deux cours ou le soir, avant de fermer tes livres.'],
        ['On reprend « {a} », {n} ?', 'Après quelques jours, les étapes sont encore fraîches dans ta mémoire. C’est le bon moment pour reprendre sans trop d’effort.', 'On reprend ensemble, {n} ?'],
        ['Quinze questions pour aujourd’hui, {n}', 'Une série comporte quinze questions. Après chaque réponse, une explication s’affiche. Même une erreur te donne l’occasion de revoir la méthode.'],
        ['Un peu de « {m} » aujourd’hui aussi', 'Pour préparer un examen, la régularité compte. Chaque jour où tu étudies, même brièvement, te facilite la tâche le lendemain.', 'Quelques minutes pour réviser'],
        ['{n}, un exercice corrigé pour aujourd’hui', 'Les corrigés expliquent chaque étape et les premiers exercices de chaque chapitre sont gratuits. En suivre un du début à la fin, c’est déjà une séance de travail.'],
        ['{n}, en route vers le niveau suivant', 'Chaque bonne réponse te rapporte des XP et te rapproche du niveau suivant. Une série de questions aujourd’hui te permettra de poursuivre sur ta lancée.'],
        ['Un pas vers ton examen de « {m} »', 'Les élèves qui arrivent bien préparés à l’examen ont revu les notions à plusieurs reprises, parfois pendant quelques minutes seulement. Aujourd’hui peut être l’une de ces occasions.', 'Un pas vers ton examen'],
        ['{n}, par où reprendre ?', 'Il est plus facile de se remettre au travail quand on sait déjà quelle page ouvrir. Le bouton ci-dessous te mène directement aux ressources.'],
        ['De nouvelles questions sur « {a} »', 'Les questions changent d’une série à l’autre. En revenant sur le même chapitre, tu peux donc en découvrir de nouvelles.', 'De nouvelles questions à essayer'],
        ['{n}, où en es-tu avec « {m} » ?', 'Une série de questions montre quelles méthodes tu as bien retenues et lesquelles méritent une relecture du cours.', '{n}, où en es-tu dans tes révisions ?'],
        ['Une définition par jour, {n}', 'Relire une définition et son exemple prend quelques minutes. Une fois la page ouverte, on poursuit souvent avec le théorème suivant.'],
        ['À revoir aujourd’hui · {a}', 'Revenir sur un sujet après quelques jours aide à le retenir plus longtemps. Aujourd’hui s’y prête bien.', 'Un sujet à revoir aujourd’hui'],
        ['{n}, que faire en une demi-heure ?', 'En une demi-heure, tu peux relire une partie du cours, suivre un exercice corrigé puis essayer de le refaire sans aide.'],
        ['« {m} », un chapitre après l’autre', 'Chaque chapitre s’appuie sur les précédents. Une notion revue aujourd’hui peut rendre le chapitre suivant plus facile à lire.', 'Un chapitre après l’autre'],
      ],
      [
        ['{n}, commence par un petit exercice', 'Après une pause, il est plus facile de commencer par une petite tâche. Un seul exercice corrigé peut suffire à retrouver le fil.'],
        ['Reprendre est plus simple qu’il n’y paraît', 'Les premières questions font revenir les méthodes en mémoire. On aborde alors la suite avec plus d’assurance.'],
        ['Tu peux reprendre là où tu en étais', 'Ton niveau et tes points sont conservés dans ton compte. Tu peux repartir de ce que tu as déjà acquis.'],
        ['{n}, certaines semaines sont bien remplies', 'Entre les cours et les autres examens, il arrive de laisser passer quelques jours. Dix minutes aujourd’hui peuvent suffire à retrouver le rythme.'],
        ['Un début en douceur, {n}', 'Pour reprendre confiance, choisis un sujet que tu connais déjà. Les premières bonnes réponses t’aideront à passer au chapitre suivant.'],
        ['{n}, un point à éclaircir ?', 'Si une étape t’a posé problème, tu peux interroger Pi, l’assistant du site. Il répond à tes questions sur la page que tu lis.'],
        ['Un bon jour pour reprendre « {m} »', 'Derrière chaque examen réussi, il y a beaucoup de journées de travail ordinaires. Aujourd’hui peut en faire partie.', 'Un bon jour pour reprendre'],
      ],
      [
        ['{n}, comment avancent tes études ?', 'Deux semaines ont passé et tu travailles peut-être sur autre chose. Quand tu reviendras à cette partie du programme, tu retrouveras tout à sa place.'],
        ['Prends ton temps avec un exemple', 'Un exemple corrigé se lit en quelques minutes, même quand on a oublié une partie du cours. C’est une façon tranquille de rouvrir le chapitre.'],
        ['Chacun son rythme, {n}', 'Les pauses font partie des études. Si tu as un quart d’heure aujourd’hui, une page de cours est un bon point de départ.'],
        ['Une section, quand tu en as envie', 'Le cours est divisé en sections, chacune avec ses exemples. Tu peux en lire une et t’arrêter là.'],
        ['Une deuxième lecture', 'Un sujet peut sembler difficile la première fois. Quelques semaines plus tard, ce que tu as appris entre-temps peut en rendre la lecture plus simple.'],
        ['{n}, une étape à revoir', 'Quand un chapitre reste obscur, c’est souvent qu’une étape d’un chapitre précédent manque. La revoir d’abord aide à comprendre la suite.'],
        ['Une seule question, {n}', 'Tu peux ouvrir une série, répondre à une question et t’arrêter là. L’explication reste utile même pour une seule réponse.'],
        ['Tes progrès sont toujours là', 'Ton compte conserve le niveau atteint et tes points. Tu peux reprendre à partir de là, le jour de ton choix.'],
        ['Pour le jour où tu auras un moment', 'Cette semaine, un seul exercice corrigé, lu sans te presser, peut suffire.'],
        ['Reprendre en douceur', 'Tu peux lire les définitions d’un chapitre et garder les démonstrations pour un autre jour. Les définitions donnent déjà une idée du sujet.'],
        ['{n}, ton examen a-t-il déjà une date ?', 'Sur la page de la matière, tu peux indiquer la date de ton examen. Tu verras combien de jours il te reste pour répartir les chapitres à étudier.'],
        ['Le sujet qui t’intéresse le plus', 'Pour reprendre, il peut être utile de choisir un sujet qui te plaît, même si ce n’est pas le prochain au programme. Le reste viendra ensuite.'],
        ['Un chapitre à la fois, {n}', 'Tu peux reprendre peu à peu ce que tu avais laissé de côté. La première étape consiste simplement à ouvrir une page.'],
        ['Un petit bonjour et un exercice', 'Je t’écris pour te dire bonjour. Si l’envie te prend de reprendre, un exercice corrigé t’attend sur le site.'],
      ],
      [
        ['{n}, j’espère que tout va bien', 'Environ un mois s’est écoulé depuis ta dernière visite. Tu as peut-être eu d’autres choses à faire. Les ressources restent à ta disposition.'],
        ['Quand tu voudras reprendre', 'Ton compte est resté tel que tu l’as laissé. Un clic suffit pour y revenir le jour de ton choix.'],
        ['Sans engagement, {n}', 'Si tu veux jeter un œil, une page de cours se lit en quelques minutes. Et si aujourd’hui ne convient pas, ce n’est pas grave.'],
        ['À petits pas', 'Après un mois, il est normal de se sentir un peu loin de la matière. Un exemple simple aide à retrouver le vocabulaire. Le reste revient avec le temps.'],
        ['Une étape t’a posé problème ?', 'Il suffit parfois d’une seule étape pour perdre le fil. Si c’est ton cas, Pi, l’assistant du site, peut la reformuler.'],
        ['Étudier quand tu le souhaites', 'Dans une semaine ou dans un mois, les chapitres seront toujours là. Tu peux y revenir quand tu auras l’esprit plus libre.'],
        ['{n}, les premières pages prennent du temps', 'Après une longue pause, les premières pages demandent un effort. Puis on retrouve le fil et la lecture devient plus facile.'],
        ['Si tu prépares un autre examen', 'Il est normal de laisser une matière de côté pour se concentrer sur une autre. Tu pourras la reprendre ici quand son tour viendra.'],
        ['Deux minutes, si tu veux', 'Tu peux ouvrir la page, lire la première définition et décider ensuite de continuer ou non. Deux minutes aussi, c’est très bien.'],
        ['Les pauses aussi sont utiles, {n}', 'Au fil des études, on s’arrête et on reprend souvent. Quand tu voudras reprendre, un exercice corrigé sera un bon point de départ.'],
        ['Quelque chose de simple, {n}', 'Tu peux choisir un exercice corrigé gratuit et en suivre les étapes sans rien écrire.'],
        ['À ton rythme', 'Chaque parcours a son propre rythme. Tu pourras reprendre quand cela te conviendra.'],
        ['{n}, tout est resté en place', 'Le niveau que tu avais atteint est toujours visible dans ton compte. Tu peux passer le consulter si tu en as envie.'],
        ['Une courte lecture', 'Si tu as un moment aujourd’hui, une courte lecture permet de reprendre en douceur. Sinon, une autre occasion se présentera.'],
      ],
      [
        ['Un petit bonjour, {n}', 'Je t’écris pour te saluer et te rappeler que ton compte reste actif. Si tu cherches un jour un exercice bien expliqué, tu sais où le trouver.'],
        ['Si cette matière te sert à nouveau', 'Tu n’as peut-être pas besoin de cette matière pour le moment. Si elle te redevient utile, les ressources sont toujours ici.'],
        ['{n}, comment vas-tu ?', 'J’espère que tout va bien. Tu peux reprendre tes études à tout moment, même en commençant par une seule page.'],
        ['Le site reste à ta disposition', 'Tu peux revenir quand tu le souhaites et choisir directement le sujet dont tu as besoin, sans avoir à rattraper les autres d’abord.'],
        ['Une page, si tu en as envie', 'Une page lue tranquillement peut suffire pour aujourd’hui. Le reste peut attendre.'],
        ['Bonne chance, {n}', 'Si tu as déjà passé l’examen, j’espère qu’il s’est bien déroulé. Si tu le passes plus tard, tu trouveras ici de quoi le préparer.'],
        ['Quand tu auras un peu de temps', 'Dans les périodes chargées, les révisions passent parfois au second plan. Tu pourras reprendre plus tard avec un exemple corrigé.'],
        ['Si tu as besoin d’une explication', 'Si une notion te pose problème, cherche-la sur le site et lis l’explication. Il suffit parfois de la voir formulée autrement.'],
        ['{n}, tes progrès sont conservés', 'Ton travail est enregistré dans ton compte. À ton retour, tu retrouveras le niveau atteint.'],
        ['Pour un après-midi calme', 'Un après-midi libre peut être l’occasion de relire un chapitre. À toi de choisir le moment.'],
        ['Une matière à la fois', 'Il arrive qu’on mette une matière en pause pour en étudier d’autres. Tu pourras la reprendre quand tu auras terminé.'],
        ['Merci d’avoir essayé le site', 'Ton inscription m’a fait plaisir. Si tu souhaites revenir étudier ici, je serai heureux de te retrouver.'],
        ['Le moment venu, {n}', 'Tu peux revenir dans une semaine ou dans quelques mois. Le jour où tu auras besoin de réviser, tout sera prêt.'],
        ['N’importe quel jour convient', 'On peut reprendre n’importe quel jour, avec n’importe quel exercice. Après le premier, le deuxième vient plus naturellement.'],
      ],
    ],
  },
  de: {
    "aperture": [
      "Zuletzt hast du in {m} das Thema „{a}“ bearbeitet.",
      "Dein letztes Thema in {m} war „{a}“.",
      "Du kannst bei „{a}“ in {m} genau dort weitermachen, wo du aufgehört hast.",
      "In {m} hast du zuletzt „{a}“ geöffnet."
    ],
    "apertureDelicate": [
      "Wenn du wieder einsteigen möchtest, führt dich der Link unten zu „{a}“ in {m}.",
      "Deine letzte Stelle in {m} bei „{a}“ ist gespeichert.",
      "Du kannst „{a}“, dein letztes Thema in {m}, weiterhin öffnen."
    ],
    "ferma": "Über den Link am Ende dieser E-Mail kannst du die Erinnerungen sofort abbestellen.",
    "ultima": [
      "Meine letzte Erinnerung, {n}",
      "Dies ist die letzte Lernerinnerung. Dein Konto bleibt aktiv. Du kannst jederzeit dort weitermachen, wo du aufgehört hast."
    ],
    "fasi": [
      [
        [
          "{n}, hast du heute zehn Minuten?",
          "Mit zehn Minuten am Tag bleiben die Rechenwege in Erinnerung. Eine Runde Fragen auf Zeit passt zwischen zwei Vorlesungen oder ans Ende deines Lerntags."
        ],
        [
          "Noch einmal „{a}“, {n}?",
          "Nach ein paar Tagen hast du die einzelnen Schritte noch gut im Kopf. Jetzt fällt es dir leichter, wieder einzusteigen.",
          "Lernen wir weiter, {n}?"
        ],
        [
          "Fünfzehn Fragen für heute, {n}",
          "Eine Runde umfasst fünfzehn Fragen. Nach jeder Antwort erscheint eine Erklärung. So kannst du auch bei einem Fehler den Lösungsweg noch einmal nachvollziehen."
        ],
        [
          "Heute ein bisschen {m}",
          "Bei der Prüfungsvorbereitung hilft Regelmäßigkeit. Auch eine kurze Lerneinheit macht es morgen leichter, weiterzumachen.",
          "Heute ein bisschen lernen"
        ],
        [
          "{n}, eine gelöste Aufgabe für heute",
          "Bei den Lösungsbeispielen wird jeder Schritt erklärt. Die ersten Beispiele jedes Kapitels sind kostenlos. Schon eine vollständig durchgearbeitete Aufgabe lohnt sich."
        ],
        [
          "{n}, auf zur nächsten Stufe",
          "Jede richtige Antwort bringt dir XP und damit die nächste Stufe ein Stück näher. Mit einer Runde Fragen knüpfst du heute an deinen letzten Stand an."
        ],
        [
          "Ein Schritt zur Prüfung in {m}",
          "Wer sich gut auf eine Prüfung vorbereitet, wiederholt die Themen mehrmals, manchmal nur für wenige Minuten. Vielleicht hast du heute Zeit dafür.",
          "Ein Schritt zur nächsten Prüfung"
        ],
        [
          "{n}, hier kannst du weitermachen",
          "Der Einstieg fällt leichter, wenn du schon weißt, was du aufschlagen willst. Über die Schaltfläche unten gelangst du direkt zum Lernstoff."
        ],
        [
          "Neue Fragen zu „{a}“",
          "Die Fragen wechseln von Runde zu Runde. Auch zu einem vertrauten Thema kannst du neue Aufgaben bekommen.",
          "{n}, es gibt neue Fragen"
        ],
        [
          "{n}, wie läuft es mit {m}?",
          "Eine Fragerunde zeigt dir, welche Rechenwege du noch beherrschst und was du in der Theorie nachlesen kannst.",
          "{n}, wie läuft es mit dem Lernen?"
        ],
        [
          "Eine Definition am Tag, {n}",
          "Eine Definition und das zugehörige Beispiel zu lesen dauert nur ein paar Minuten. Oft liest du dann auch gleich den nächsten Satz."
        ],
        [
          "„{a}“ wiederholen",
          "Wenn du ein Thema nach ein paar Tagen wiederholst, bleibt es länger im Gedächtnis. Heute wäre ein guter Zeitpunkt dafür.",
          "Zeit für eine kurze Wiederholung, {n}?"
        ],
        [
          "{n}, was schaffst du in einer halben Stunde?",
          "In einer halben Stunde kannst du einen Theorieabschnitt lesen, eine Musterlösung nachvollziehen und die Aufgabe selbst noch einmal lösen."
        ],
        [
          "{m}, Thema für Thema",
          "Jedes Kapitel baut auf den vorherigen auf. Was du heute wiederholst, hilft dir, den Stoff von morgen zu verstehen.",
          "Thema für Thema"
        ]
      ],
      [
        [
          "{n}, fang mit etwas Kleinem an",
          "Nach einer Pause ist ein kleiner Anfang oft am leichtesten. Schon ein einziges Lösungsbeispiel hilft dir, wieder hineinzufinden."
        ],
        [
          "Der Wiedereinstieg ist oft leichter als gedacht",
          "Schon die ersten Fragen bringen dir die Lösungswege wieder in Erinnerung. Danach kannst du mit mehr Sicherheit weitermachen."
        ],
        [
          "Dein Fortschritt bleibt erhalten",
          "Deine Stufe und deine Punkte sind in deinem Konto gespeichert. Du kannst direkt dort anknüpfen, wo du aufgehört hast."
        ],
        [
          "{n}, manche Wochen sind voll",
          "Zwischen Vorlesungen und anderen Prüfungen fällt schon mal ein Lerntag aus. Zehn Minuten heute helfen dir, wieder in deinen Rhythmus zu finden."
        ],
        [
          "Ein leichter Anfang, {n}",
          "Wähle ein Thema, das du schon kennst. Das gibt dir Sicherheit für die nächsten Aufgaben."
        ],
        [
          "{n}, ist noch etwas unklar?",
          "Falls du bei einem Schritt nicht weitergekommen bist, kannst du genau dort noch einmal nachlesen und Pi um einen Hinweis bitten."
        ],
        [
          "Heute ist ein guter Tag für {m}",
          "Hinter jeder bestandenen Prüfung stecken viele ganz gewöhnliche Lerntage. Heute könnte einer davon sein.",
          "Heute ist ein guter Tag für einen neuen Anfang"
        ]
      ],
      [
        [
          "{n}, wie läuft dein Studium?",
          "Seit deinem letzten Besuch sind ein paar Wochen vergangen. Vielleicht lernst du gerade für etwas anderes. Hier kannst du jederzeit wieder einsteigen."
        ],
        [
          "Nimm dir Zeit für ein Beispiel",
          "Ein Lösungsbeispiel ist in wenigen Minuten gelesen. Schau dir in Ruhe an, wie aus der Aufgabenstellung die Lösung entsteht."
        ],
        [
          "Jeder lernt in seinem Tempo, {n}",
          "Pausen gehören zum Lernen. Wenn du heute eine Viertelstunde hast, reicht das schon für eine kurze Wiederholung."
        ],
        [
          "Ein Abschnitt, wenn du magst",
          "Die Theorie ist in einzelne Abschnitte mit eigenen Überschriften gegliedert. Wähle einen aus und lies nur diesen."
        ],
        [
          "Noch einmal lesen",
          "Ein Thema kann beim ersten Lesen schwierig wirken. Mit etwas Abstand werden die Zusammenhänge oft klarer."
        ],
        [
          "{n}, manchmal hilft ein Schritt zurück",
          "Wenn ein Kapitel unklar bleibt, fehlt manchmal ein Schritt aus einem früheren Thema. Ein kurzer Blick zurück kann helfen."
        ],
        [
          "Eine einzige Frage, {n}",
          "Du kannst eine Fragerunde öffnen, eine Frage beantworten und die Erklärung lesen. Für heute genügt das vielleicht schon."
        ],
        [
          "Dein Lernstand ist gespeichert",
          "In deinem Konto findest du die erreichte Stufe und deine bisherigen Punkte wieder."
        ],
        [
          "Wenn du einen Augenblick Zeit hast",
          "Eine einzige gelöste Aufgabe, die du dir diese Woche in Ruhe ansiehst, kann dir den Wiedereinstieg erleichtern."
        ],
        [
          "Ein einfacher Weg zurück",
          "Lies zunächst nur die Definitionen eines Kapitels. So bekommst du einen Überblick, bevor du mit den Aufgaben beginnst."
        ],
        [
          "{n}, steht dein Prüfungstermin schon fest?",
          "Auf der Seite des Fachs kannst du deinen Prüfungstermin eintragen. So siehst du, wie viel Zeit dir noch bleibt."
        ],
        [
          "Welches Thema interessiert dich am meisten?",
          "Beim Wiedereinstieg hilft es, mit einem Thema zu beginnen, auf das du neugierig bist."
        ],
        [
          "Ein Kapitel nach dem anderen, {n}",
          "Was liegen geblieben ist, kannst du in kleinen Abschnitten nachholen. Wähle für heute nur einen davon aus."
        ],
        [
          "Ein Gruß und eine Aufgabe",
          "Ich möchte dir kurz Hallo sagen und dir einen Ausgangspunkt für deine nächste Lerneinheit schicken."
        ]
      ],
      [
        [
          "{n}, ich hoffe, es geht dir gut",
          "Dein letzter Besuch ist etwa einen Monat her. Wenn du wieder einsteigen möchtest, findest du unten den passenden Link."
        ],
        [
          "Wann immer du weitermachen möchtest",
          "Dein Konto ist so, wie du es verlassen hast. Mit einem Klick gelangst du wieder zu deinem Lernstoff."
        ],
        [
          "Ganz unverbindlich, {n}",
          "Wenn du dich kurz umsehen möchtest, lies einfach eine Seite Theorie. Du entscheidest, ob du danach noch üben möchtest."
        ],
        [
          "Kleine Schritte",
          "Nach einem Monat fühlt sich der Stoff manchmal fremd an. Fang mit einem kurzen Beispiel an, das dir bekannt vorkommt."
        ],
        [
          "Bist du an einer Stelle hängen geblieben?",
          "Manchmal hält uns ein einzelner Schritt auf. Schau dir die Erklärung dazu noch einmal an oder frag Pi."
        ],
        [
          "Lernen, wenn es dir passt",
          "Die Themen sind auch in einer Woche oder einem Monat noch da. Such dir den Zeitpunkt aus, der für dich passt."
        ],
        [
          "{n}, die ersten Seiten brauchen oft am längsten",
          "Nach einer längeren Pause kostet der Anfang etwas Mühe. Wenn die ersten Begriffe wieder vertraut sind, geht es oft schneller."
        ],
        [
          "Falls du gerade für eine andere Prüfung lernst",
          "Es ist ganz normal, ein Fach zurückzustellen, um sich auf ein anderes zu konzentrieren. Deinen Lernstand findest du später wieder."
        ],
        [
          "Zwei Minuten, wenn du magst",
          "Du kannst die Seite öffnen, die erste Definition lesen und sie wieder schließen. Damit hast du heute schon etwas wiederholt."
        ],
        [
          "Auch Pausen sind nützlich, {n}",
          "Wer mehrere Jahre studiert, macht viele Pausen und fängt immer wieder an. Mach weiter, sobald es für dich passt."
        ],
        [
          "Etwas Einfaches, {n}",
          "Wähle eines der kostenlosen Lösungsbeispiele und gehe die einzelnen Schritte in Ruhe durch."
        ],
        [
          "In deinem Tempo",
          "Jeder Lernweg hat sein eigenes Tempo. Wann du wieder einsteigst, bestimmst du selbst."
        ],
        [
          "{n}, alles ist noch da",
          "Die erreichte Stufe ist in deinem Konto gespeichert. Du kannst jederzeit dort weitermachen, wo du aufgehört hast."
        ],
        [
          "Eine kurze Lektüre",
          "Wenn du heute etwas Zeit hast, genügt schon ein kurzer Abschnitt, um dich wieder mit dem Thema vertraut zu machen."
        ]
      ],
      [
        [
          "Ein kurzer Gruß, {n}",
          "Ich möchte dir kurz Hallo sagen. Dein Konto ist weiterhin aktiv, falls du den Stoff noch einmal brauchst."
        ],
        [
          "Wenn du den Kurs wieder brauchst",
          "Vielleicht brauchst du dieses Fach im Moment nicht. Für die nächste Wiederholung findest du hier alles wieder."
        ],
        [
          "{n}, wie geht es dir?",
          "Ich hoffe, bei dir läuft alles gut. Der Link unten führt dich zurück zum Lernstoff, wenn du ihn brauchst."
        ],
        [
          "Die Website bleibt für dich da",
          "Du kannst jederzeit zurückkommen und die Theorie, Beispiele und Fragen erneut öffnen."
        ],
        [
          "Eine Seite, wenn du magst",
          "Schon eine Seite, in Ruhe gelesen, kann dir helfen, dich wieder an ein Thema zu erinnern."
        ],
        [
          "Viel Erfolg, {n}",
          "Falls du die Prüfung schon geschrieben hast, hoffe ich, dass sie gut gelaufen ist. Falls sie noch vor dir liegt, drücke ich dir die Daumen."
        ],
        [
          "Wenn du wieder Zeit hast",
          "In vollen Wochen muss das Lernen manchmal warten. Wenn du wieder Zeit hast, kannst du hier anknüpfen."
        ],
        [
          "Wenn du eine Erklärung brauchst",
          "Gibt es ein Thema, das du noch nicht verstanden hast? Lies die Erklärung noch einmal und sieh dir ein Beispiel dazu an."
        ],
        [
          "{n}, dein Fortschritt bleibt gespeichert",
          "Deine bisherige Arbeit ist in deinem Konto gespeichert. Wenn du zurückkommst, kannst du darauf aufbauen."
        ],
        [
          "Für einen ruhigen Nachmittag",
          "Wenn du einmal einen freien Nachmittag hast, kannst du ein Kapitel auswählen und dir die Beispiele in Ruhe ansehen."
        ],
        [
          "Ein Fach nach dem anderen",
          "Manchmal bleibt ein Fach liegen, während du dich um andere kümmerst. Wenn du damit fertig bist, kannst du es wieder öffnen."
        ],
        [
          "Danke für deine Anmeldung",
          "Ich freue mich, dass du die Website ausprobiert hast. Wenn du wieder hier lernen möchtest, bist du jederzeit willkommen."
        ],
        [
          "Wenn der Zeitpunkt passt, {n}",
          "Ob in einer Woche oder in einigen Monaten, sobald du etwas wiederholen möchtest, ist alles für dich bereit."
        ],
        [
          "Jeder Tag eignet sich zum Anfangen",
          "Du kannst an jedem Tag und mit jeder Aufgabe wieder anfangen. Nach der ersten fällt die zweite oft schon leichter."
        ]
      ]
    ]
  },
  es: {
    aperture: [
      'La última vez estudiaste «{a}» en {m}.',
      'El último tema que abriste es «{a}», de {m}.',
      'Puedes continuar con «{a}», de {m}, donde lo dejaste.',
      'En {m}, tu último tema fue «{a}».',
    ],
    apertureDelicate: [
      'Si quieres retomarlo, el botón de abajo te lleva a «{a}», de {m}.',
      'He guardado tu lugar en «{a}», de {m}, el último tema que abriste.',
      'Tu último tema, «{a}», de {m}, sigue a tu alcance.',
    ],
    ferma: 'Si prefieres no recibir más estos correos, el enlace del final los detiene al momento.',
    ultima: ['Por ahora me detengo aquí, {n}', 'Este es el último correo de recordatorio. Tu cuenta sigue activa y puedes volver a estudiar cuando quieras, desde el punto donde lo dejaste.'],
    fasi: [
      [
        ['{n}, ¿diez minutos hoy?', 'Diez minutos al día ayudan a mantener frescos los procedimientos. Una serie de preguntas cronometradas cabe bien entre dos clases o por la noche, antes de cerrar los libros.'],
        ['¿Retomamos «{a}», {n}?', 'Después de pocos días los pasos siguen claros, así que retomarlos ahora cuesta poco.', '¿Retomamos el estudio, {n}?'],
        ['Quince preguntas para hoy, {n}', 'Una serie tiene quince preguntas y después de cada respuesta aparece la explicación, así que un error también sirve para repasar el procedimiento.'],
        ['Un poco de {m} también hoy', 'Para el examen cuenta la constancia, porque cada día que estudias, aunque sea poco, hace más fácil el siguiente.', 'Un poco de estudio también hoy'],
        ['{n}, un ejercicio resuelto para hoy', 'Los ejercicios resueltos muestran todos los pasos con su explicación y los primeros de cada capítulo son gratuitos. Seguir uno completo ya es una buena sesión de estudio.'],
        ['{n}, sigue subiendo de nivel', 'Cada respuesta correcta te da XP y te acerca al siguiente nivel. Una serie de preguntas hoy lleva un poco más lejos el trabajo que ya has hecho.'],
        ['Un paso hacia el examen de {m}', 'Quien llega bien preparado al examen ha vuelto a los temas muchas veces, aunque fuera unos minutos. Hoy puedes añadir uno de esos momentos.', 'Un paso hacia tu próximo examen'],
        ['{n}, el punto para continuar', 'Retomar el estudio es más sencillo cuando ya sabes qué abrir. El botón de abajo te lleva directamente al material.'],
        ['Preguntas nuevas sobre «{a}»', 'Las preguntas cambian de una serie a otra, así que puedes volver al mismo tema y encontrar otras nuevas.', '{n}, hay preguntas nuevas'],
        ['{n}, ¿cómo vas con {m}?', 'Una serie de preguntas muestra qué procedimientos recuerdas bien y cuáles puedes releer en la teoría.', '{n}, ¿cómo va el estudio?'],
        ['Una definición al día, {n}', 'Releer una definición junto con su ejemplo lleva pocos minutos. Una vez abierta la página, a menudo se sigue con el teorema siguiente.'],
        ['Repaso de «{a}»', 'Volver a un tema después de unos días ayuda a recordarlo durante más tiempo. Hoy es un buen momento para hacerlo.', '¿Un repaso rápido, {n}?'],
        ['{n}, qué cabe en media hora', 'En media hora puedes releer un apartado de teoría, seguir un ejercicio resuelto e intentar rehacerlo por tu cuenta.'],
        ['{m}, un tema tras otro', 'Cada capítulo utiliza los anteriores, así que un tema repasado hoy hace más legible el de mañana.', 'Un tema tras otro'],
      ],
      [
        ['{n}, empezar por algo pequeño', 'Después de una pausa es más sencillo empezar por algo pequeño. Un solo ejercicio resuelto basta para retomar el hilo.'],
        ['Retomar cuesta menos de lo que parece', 'Las primeras preguntas te ayudan a recordar los procedimientos, y a partir de ahí se avanza con más seguridad.'],
        ['El trabajo que has hecho sigue ahí', 'Tu nivel y tus puntos están en tu cuenta tal como los dejaste, así que continúas desde lo que ya has construido.'],
        ['{n}, hay semanas muy llenas', 'Entre clases y otros exámenes se pierde algún día de estudio. Diez minutos hoy devuelven el ritmo.'],
        ['Un comienzo fácil, {n}', 'Para recuperar la confianza puedes elegir un tema que ya conoces. Las respuestas correctas llegan pronto y ayudan a pasar al capítulo siguiente.'],
        ['{n}, ¿una duda por aclarar?', 'Si el estudio se detuvo en un paso poco claro, puedes preguntar a Pi, el asistente del sitio, que responde sobre la página que estás leyendo.'],
        ['Hoy es un buen día para {m}', 'Cada examen aprobado está hecho de muchos días de estudio normales. El de hoy puede ser uno de ellos.', 'Hoy es un buen día para volver a empezar'],
      ],
      [
        ['{n}, ¿qué tal los estudios?', 'Han pasado un par de semanas y quizá estés trabajando en otra cosa. Cuando vuelvas a esta parte del programa, encontrarás todo como antes.'],
        ['Con calma, desde un ejemplo', 'Un ejemplo resuelto se lee en pocos minutos, incluso sin recordar todo lo demás. Es una forma tranquila de volver al capítulo.'],
        ['Cada cual tiene su ritmo, {n}', 'Las pausas forman parte del estudio. Si hoy tienes un cuarto de hora, una página de teoría es un buen comienzo.'],
        ['Un apartado, cuando te apetezca', 'La teoría está dividida en apartados con sus ejemplos. Puedes leer uno y quedarte ahí.'],
        ['Una segunda lectura', 'A veces un tema resulta pesado la primera vez. Releído después de unas semanas puede parecer más sencillo, porque mientras tanto has visto otras cosas.'],
        ['{n}, un paso atrás que ayuda', 'Cuando un capítulo no encaja, a menudo falta un paso de los anteriores. Repasarlo primero hace más ligero el resto.'],
        ['Una sola pregunta, {n}', 'Puedes abrir una serie, responder a una pregunta y cerrar. La explicación también es útil así.'],
        ['Tu progreso sigue aquí', 'Tu cuenta conserva el nivel alcanzado y los puntos reunidos. Puedes continuar desde ahí el día que prefieras.'],
        ['Para cuando tengas un momento', 'Esta semana puede bastar un solo ejercicio resuelto, leído sin prisa.'],
        ['Una forma ligera de retomar', 'Puedes leer solo las definiciones de un capítulo y dejar las demostraciones para otro día. Ya dan una idea clara de qué se estudia.'],
        ['{n}, ¿ya tienes fecha de examen?', 'En la página de la asignatura puedes indicar la fecha del examen. Ves cuántos días tienes por delante y repartes los temas con más tranquilidad.'],
        ['El tema que más te interesa', 'Para volver a estudiar ayuda elegir un tema que te guste, aunque no sigas el orden. Al resto se llega después.'],
        ['Un capítulo cada vez, {n}', 'Lo que quedó pendiente se retoma poco a poco. El primer paso es abrir una página.'],
        ['Un saludo y un ejercicio', 'Te escribo para saludarte y dejarte un punto desde el que continuar. Por hoy, un ejercicio resuelto leído con calma es más que suficiente.'],
      ],
      [
        ['{n}, espero que todo vaya bien', 'Ha pasado aproximadamente un mes desde tu última visita. Si has tenido otras cosas que hacer, no pasa nada, el material sigue a tu disposición.'],
        ['Cuando quieras retomarlo', 'Tu cuenta está como la dejaste. Para volver basta un toque, el día que tú elijas.'],
        ['Sin compromiso, {n}', 'Si te apetece echar un vistazo, una página de teoría se lee en pocos minutos. Si hoy no es el día adecuado, también está bien.'],
        ['Pequeños pasos', 'Después de un mes es normal sentir cierta distancia con la asignatura. Un ejemplo sencillo ayuda a recuperar el lenguaje, y el resto llega con calma.'],
        ['¿Hubo algo que te detuvo?', 'A veces nos detiene un solo paso. Si te ha ocurrido, Pi, el asistente del sitio, puede explicártelo con otras palabras.'],
        ['El estudio sigue tus tiempos', 'Los temas serán los mismos dentro de una semana o de un mes. Puedes volver a ellos cuando tengas la cabeza más despejada.'],
        ['{n}, lo más lento es el principio', 'Retomar después de una pausa larga cuesta un poco en las primeras páginas. Luego se recupera el hilo y se avanza mejor.'],
        ['Si estás preparando otro examen', 'Es normal dejar a un lado una asignatura para concentrarse en otra. Cuando vuelva a ser su turno, aquí podrás retomarla con calma.'],
        ['Dos minutos, si te apetece', 'Puedes abrir la página, leer la primera definición y decidir si continúas. Dos minutos también están bien.'],
        ['Las pausas también sirven, {n}', 'Quien estudia durante años se detiene y vuelve a empezar muchas veces. Cuando quieras retomarlo, un ejercicio resuelto es un buen primer paso.'],
        ['Algo sencillo, {n}', 'Puedes elegir uno de los ejercicios resueltos gratuitos y seguirlo paso a paso, sin escribir nada.'],
        ['A tu ritmo', 'Cada recorrido de estudio tiene su velocidad. El tuyo puede continuar en el momento que te resulte más cómodo.'],
        ['{n}, todo sigue en su sitio', 'El nivel que habías alcanzado sigue en tu cuenta. Si te apetece, puedes pasar a echar un vistazo.'],
        ['Una lectura breve', 'Si hoy tienes algo de tiempo libre, una lectura breve es una forma ligera de volver a empezar. Si no, habrá otro día adecuado.'],
      ],
      [
        ['Un saludo, {n}', 'Te escribo para saludarte y decirte que tu cuenta sigue activa. Si algún día necesitas un ejercicio bien explicado, ya sabes dónde encontrarlo.'],
        ['Si vuelve a serte útil', 'Quizá por ahora no necesites esta asignatura. Si más adelante vuelve a serte útil, el material está aquí.'],
        ['{n}, ¿cómo estás?', 'Espero que este periodo vaya bien. El estudio se puede retomar en cualquier momento, incluso desde una sola página.'],
        ['El sitio sigue a tu disposición', 'Puedes volver cuando quieras y elegir el tema que necesites en ese momento, sin nada que recuperar antes.'],
        ['Una página, si te apetece', 'Una página leída con calma es suficiente para un día. El resto puede esperar.'],
        ['Mucha suerte, {n}', 'Si ya has hecho el examen, espero que haya ido bien. Si lo harás más adelante, aquí tienes el material para prepararlo.'],
        ['Cuando tengas un poco de espacio', 'En los periodos llenos el estudio pasa a un segundo plano, y es comprensible. Más adelante podrás continuar con un ejemplo resuelto.'],
        ['Si necesitas una explicación', 'Si hay un tema que no te encaja, puedes buscarlo en el sitio y leer cómo se explica. A veces basta con verlo escrito de otra manera.'],
        ['{n}, tu progreso se conserva', 'El trabajo que has hecho está guardado en tu cuenta. Al volver encontrarás el mismo nivel.'],
        ['Para una tarde tranquila', 'Si algún día tienes la tarde libre, puedes usarla para releer un capítulo. Tú decides cuándo.'],
        ['Una asignatura cada vez', 'Hay periodos en los que una asignatura se queda parada porque sigues otras. Podrás volver a abrirla cuando termines.'],
        ['Gracias por registrarte en el sitio', 'Me alegra que decidieras probarlo. Si quieres volver a estudiar aquí, me alegrará verte.'],
        ['Cuando sea el momento, {n}', 'Puedes volver dentro de una semana o de unos meses. El día que necesites un repaso, encontrarás todo en orden.'],
        ['Cualquier día es bueno', 'Para volver a empezar sirven cualquier día y cualquier ejercicio. Después del primero, el segundo sale con más naturalidad.'],
      ],
    ],
  },
};

// Sceglie il testo: la fase dai giorni di assenza, la voce dal numero di promemoria già ricevuti (cresce di uno a ogni
// invio, quindi due promemoria della stessa fase sono diversi).
// ultimo: giorno dell'ultima email, con il congedo (null = mai il congedo). scelta: { fase, n } indicati a mano da «Manda ora».
export function scegliPromemoria(lingua, giorni, inviati, dati, { ultimo = GIORNO_ULTIMA, scelta = null } = {}) {
  const T = TESTI_PROMEMORIA[lingua] || TESTI_PROMEMORIA.it;
  const g = Math.max(1, Math.floor(giorni) || 1), n = scelta ? scelta.n : Math.max(0, inviati || 0);
  const fase = scelta ? scelta.fase : FASI.findIndex((fino) => g <= fino);
  const congedo = !scelta && ultimo !== null && g >= ultimo;
  const metti = (s) => s.replace(/\{([nam])\}/g, (_, k) => dati[k] || '');
  const elenco = T.fasi[fase];
  const [oggetto, testo, oggettoGenerico] = congedo ? T.ultima : elenco[n % elenco.length];
  const aperture = fase >= 3 ? T.apertureDelicate : T.aperture;
  return {
    fase, id: congedo ? 'ultima' : `${fase}/${n % elenco.length}`,
    oggetto: metti(dati.a ? oggetto : oggettoGenerico || oggetto),
    apertura: dati.a ? metti(aperture[n % aperture.length]) : null,
    testo,
    // Dal secondo mese ogni email ricorda anche come fermarle.
    ferma: fase >= 3 && !congedo ? T.ferma : null,
  };
}
