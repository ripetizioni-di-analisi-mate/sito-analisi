---
titolo: "Junktoren, Negationen und Implikationen"
sommario: "Aussagen mit „nicht“, „und“, „oder“, „wenn … dann“ und „genau dann, wenn“ verknüpfen, zusammengesetzte Aussagen verneinen, alltagssprachliche Sätze in logische Formeln übersetzen und gleichwertige Aussagen in Logiktests erkennen."
---

## Aussagen und Wahrheitswerte

:::definizione{#proposizione titolo="Aussage"}
Eine **Aussage** ist ein Satz, der entweder wahr oder falsch ist. Eine dritte Möglichkeit gibt es nicht. Eine Aussage hat den **Wahrheitswert** W (wahr) oder F (falsch). Wir bezeichnen Aussagen mit Großbuchstaben wie $A$, $B$ und $C$.

- "Turin ist im Piemont" ist ein wahrer Satz.
- "Ein Jahr ist $13$ Monate" ist ein falscher Satz.
- "Schließen Sie die Tür" und "Welche Zeit ist es?" sind keine Sätze, weil weder ein Befehl noch eine Frage wahr oder falsch ist.

In logischen Quizen ist jeder Satz des Textes ein Satz, und die Frage fragt, welche anderen Sätze wahr sind, oder falsch, wenn der gegebene Satz wahr ist.
:::

:::definizione{#proposizioni-composte titolo="Zusammengesetzte Aussagen und Wahrheitstafeln"}
Eine **zusammengesetzte Aussage** entsteht, indem man einfachere Aussagen mit „nicht“, „und“, „oder“, „wenn … dann“ oder „genau dann, wenn“ verknüpft. Diese logischen Verknüpfungen heißen **Junktoren**. Der Wahrheitswert einer zusammengesetzten Aussage hängt nur von den Wahrheitswerten ihrer Teilaussagen ab. Die Aussage „Anna ist im Büro und Bruno ist im Urlaub“ besteht aus den Aussagen $A$ = „Anna ist im Büro“ und $B$ = „Bruno ist im Urlaub“.

Für zwei Aussagen gibt es vier mögliche Kombinationen der Wahrheitswerte, nämlich WW, WF, FW und FF. Für drei Aussagen gibt es acht. Eine Tabelle, die für jeden Fall den Wahrheitswert der zusammengesetzten Aussage angibt, heißt **Wahrheitstafel**. Mithilfe von Wahrheitstafeln lässt sich feststellen, wann eine Aussage wahr ist. Außerdem kann man zwei Aussagen Zeile für Zeile vergleichen.
:::

## Negation, Konjunktion und Disjunktion

:::definizione{#negazione titolo="Negation"}
Die **Negation** von $A$, die $\lnot A$ geschrieben und "nicht $A$" gelesen hat, ist wahr, wenn $A$ falsch und falsch ist, wenn $A$ wahr ist.

| $A$ | $\lnot A$ |
| --- | --- |
| W | F |
| F | W |

Die Negation von „Das Geschäft ist geöffnet“ lautet „Das Geschäft ist nicht geöffnet“. Man kann auch sagen „Es ist nicht wahr, dass das Geschäft geöffnet ist“. Von einer Aussage und ihrer Negation ist genau eine wahr. Eine doppelte Verneinung ergibt die ursprüngliche Aussage. „Es ist nicht wahr, dass das Geschäft nicht geöffnet ist“ bedeutet also dasselbe wie „Das Geschäft ist geöffnet“.
:::

:::attenzione
Das äußerste Gegenteil einer Aussage ist *nicht* ihre Verneinung. Die Verneinung von „Der Kaffee ist heiß“ lautet „Der Kaffee ist nicht heiß“. Bei lauwarmem Kaffee sind sowohl „Der Kaffee ist heiß“ als auch „Der Kaffee ist kalt“ falsch. Eine Aussage und ihre Verneinung haben aber immer entgegengesetzte Wahrheitswerte. Daher ist „Der Kaffee ist kalt“ keine Verneinung von „Der Kaffee ist heiß“.
:::

:::definizione{#congiunzione titolo="Konjunktion"}
Die **Konjunktion** von $A$ und $B$, geschrieben $A \land B$ und gelesen "$A$ und $B$", ist wahr, wenn $A$ und $B$ sind *beides* wahr und falsch in jedem anderen Fall.

| $A$ | $B$ | $A \land B$ |
| --- | --- | --- |
| W | W | W |
| W | F | F |
| F | W | F |
| F | F | F |

Die Aussage "Luca hat einen Führerschein und hat ein Auto" ist falsch, wenn Luca einen Führerschein hat und kein Auto hat. Wenn eine Bewerbungsbekanntmachung mit "und" zusammenfällt, müssen die Bewerber alle erfüllen.
:::

:::definizione{#disgiunzione-inclusiva titolo="Inklusive Disjunktion"}
Die **Disjunction**von $A$ und $B$, geschrieben $A \lor B$ und gelesen "$A$ oder $B$", ist wahr, wenn*mindestens einer* der beiden Sätze wahr ist, einschließlich, wenn beide wahr sind. Es ist nur falsch, wenn $A$ und $B$ beide falsch sind.

| $A$ | $B$ | $A \lor B$ |
| --- | --- | --- |
| W | W | W |
| W | F | W |
| F | W | W |
| F | F | F |

Dieses "oder" wird **inclusive** genannt und ist die Bedeutung von "oder" in der Logik, es sei denn, der Text gibt etwas anderes an. Eine Mitteilung, die "jemand, der einen Abschluss oder fünf Jahre Dienst hat" zugibt, gibt auch diejenigen zu, die beide Anforderungen erfüllen und nur diejenigen, die keine erfüllen.
:::

:::definizione{#disgiunzione-esclusiva titolo="Exklusive Disjunktion"}
Die **exklusive Disjunktion**"entweder $A$ oder $B$, aber nicht beides" ist wahr, wenn*genau einer* der beiden Sätze wahr ist. Es unterscheidet sich von inklusiven "oder" nur in der ersten Reihe, wo $A$ und $B$ sind beide wahr.

| $A$ | $B$ | $A \lor B$ | entweder $A$ oder $B$, aber nicht beide |
| --- | --- | --- | --- |
| W | W | W | F |
| W | F | W | W |
| F | W | W | W |
| F | F | F | F |

In Quizen wird das exklusive "oder" mit "aber nicht beide" oder mit Ausdrücken wie "eins von beiden" erklärt. Der Satz "Der Preis geht entweder an Giulia oder Marco, aber nicht an beide" schließt den Fall aus, in dem beide gewinnen. Ohne diese Angabe wird das "oder" integrativ gelesen.
:::

## Äquivalente Aussagen und de Morgansche Gesetze

:::definizione{#equivalenza-logica titolo="Äquivalente Aussagen"}
Zwei zusammengesetzte Sätze sind **äquivalent**, wenn sie in jedem Fall den gleichen Wahrheitswert haben, d.h. wenn ihre Wahrheitstabellen Zeile für Zeile übereinstimmen. Es wird $P \equiv Q$ geschrieben. Entsprechende Aussagen sagen dasselbe in verschiedenen Worten, wenn also ein Test fragt: "Welche Aussage ist äquivalent zu...?", ist die Antwort die Option mit der gleichen Wahrheitstabelle wie die gegebene Aussage. Zum Beispiel durch doppelte Negation, "Es ist nicht wahr, dass Paolo nicht im Büro ist" ist gleichbedeutend mit "Paolo ist im Büro."
:::

:::teorema{#de-morgan titolo="De Morgan’sche Gesetze"}
$$
\lnot (A \land B) \equiv \lnot A \lor \lnot B,
\qquad
\lnot (A \lor B) \equiv \lnot A \land \lnot B .
$$
Die Negation einer Konjunktion ist die Disjunktion der Negationen, und die Negation einer Disjunktion ist die Konjunktion der Negationen. In beiden Fällen wird "und" "oder", "oder" wird "und", und jeder Teil wird negiert.

| $A$ | $B$ | $A \land B$ | $\lnot (A \land B)$ | $\lnot A \lor \lnot B$ |
| --- | --- | --- | --- | --- |
| W | W | W | F | F |
| W | F | F | W | W |
| F | W | F | W | W |
| F | F | F | W | W |

Eine Konjunktion ist falsch, wenn mindestens ein Teil falsch ist, so dass ihre Negation besagt, dass mindestens ein Teil falsch ist, nämlich $\lnot A \lor \lnot B$. Die letzten beiden Spalten der Tabelle stimmen überein. Das zweite Gesetz kann auf dieselbe Weise überprüft werden.
:::

:::esempio{titolo="Eine Konjunktion und eine Disjunktion verneinen"}
- Die Negation von "Marco spricht Englisch und Deutsch" ist "Marco spricht weder Englisch noch Deutsch." Solange Marco nicht eine der beiden Sprachen spricht, damit der Startsatz falsch ist.
- Die Negation von "Tonight Ilaria geht ins Kino oder ins Theater" lautet "Tonight Ilaria geht nicht ins Kino und geht nicht ins Theater", was auch als "Tonight Ilaria geht weder ins Kino noch ins Theater" ausgedrückt werden kann.
:::

:::attenzione
Die Verneinung von „$A$ und $B$“ lautet *nicht* „weder $A$ noch $B$“. Wenn Marco Englisch, aber kein Deutsch spricht, sind „Marco spricht Englisch und Deutsch“ und „Marco spricht weder Englisch noch Deutsch“ beide falsch. Eine Aussage und ihre Verneinung können nie gleichzeitig falsch sein. Also ist die zweite Aussage keine Verneinung der ersten. In Tests findet sich gerade wegen dieses häufigen Fehlers oft die Antwort „weder $A$ noch $B$“.
:::

:::osservazione{#negazione-quantificatori titolo="Aussagen mit „alle“, „einige“ und „keiner“"}
Die Sätze mit "alle", "einige" und "keine" leugnen sich mit eigenen Regeln, die im Thema über Syllogismen und Quantifizierungen zu finden sind. Zum Beispiel ist die Negation von "Alle Mitarbeiter sind anwesend" ist "Menschen ist nicht vorhanden." Der Satz "Kein Mitarbeiter ist anwesend" sagt viel mehr, und es als Negation zu wählen ist ein typischer Fehler.
:::

## Implikation und Äquivalenz

:::definizione{#implicazione titolo="Implikation"}
Die **Implikation**"wenn $A$, dann $B$," geschrieben $A \Rightarrow B$ ist falsch in*nur einem* Fall, wenn $A$ wahr ist und $B$ falsch ist. Der Satz $A$ wird **vorherige**genannt und der Satz $B$**folgend**.

| $A$ | $B$ | $A \Rightarrow B$ |
| --- | --- | --- |
| W | W | W |
| W | F | F |
| F | W | W |
| F | F | W |

Das Versprechen "Wenn morgen die Sonne da ist, gehen wir zum Meer" wird in einem einzigen Fall widerlegt, wenn morgen die Sonne da ist und wir nicht zum Meer gehen. Wenn morgen keine Sonne da ist, dann ist das Versprechen ein Fall, der nicht aufgetaucht ist und nicht widerlegt wird, was auch immer getan wird; deshalb haben die letzten beiden Zeilen des Tisches V.
:::

:::osservazione{#lettura-implicazione titolo="Was aus einer Implikation folgt"}
Angenommen, die Aussage "Wenn Anna den Wettbewerb gewinnt, wird sie nach Rom ziehen" ist wahr.

- Wenn Anna den Wettbewerb gewinnt, zieht sie nach Rom.
- Wenn Anna nicht nach Rom zieht, dann hat sie den Wettbewerb nicht gewonnen, weil sie sonst umgezogen wäre.
- Wenn Anna nach Rom zieht, folgt nichts der Konkurrenz, weil Anna aus anderen Gründen ziehen könnte.
- Wenn Anna den Wettbewerb nicht gewinnt, dann folgt nichts, ob sie sich bewegen wird.

Gültige und ungültige Rückschlüsse werden im Thema über notwendige und hinreichende Bedingungen diskutiert.
:::

:::definizione{#doppia-implicazione titolo="Äquivalenz"}
Die **Doppeleinbeziehung** "$A$ genau dann, wenn $B$", schriftlich $A \Leftrightarrow B$, es ist wahr, wenn $A$ und $B$ haben *selbst* Wert der Wahrheit, das heißt, sie sind beide wahr oder beide falsch.

| $A$ | $B$ | $A \Leftrightarrow B$ |
| --- | --- | --- |
| W | W | W |
| W | F | F |
| F | W | F |
| F | F | W |

Die Voraussetzung ist gleichbedeutend mit den beiden gemeinsam genommenen Implikationen $A \Rightarrow B$ und $B \Rightarrow A$. Die Aussage "Der Bonus wird gezahlt, wenn und nur, wenn das Ziel erreicht wird" besagt, dass der Bonus gezahlt wird, wenn das Ziel erreicht wird und nicht gezahlt wird, wenn das Ziel verpasst wird. In jeder Zeile hat die Bedingung den gegenteiligen Wahrheitswert von ausschließlich "oder", also ist die Negation von "entweder $A$ oder $B$, aber nicht beides" "$A$ wenn und nur wenn $B$".
:::

## Negation der Implikation

:::teorema{#negazione-implicazione titolo="Negation der Implikation"}
$$
\lnot (A \Rightarrow B) \equiv A \land \lnot B .
$$
Die Implikation ist nur dann falsch, wenn $A$ wahr ist und $B$ falsch ist, also ist es zu leugnen, dass genau dieser Fall behauptet wird. Die Ablehnung einer Implikation ist daher eine **Verknüpfung**, ohne "wenn" und ohne "damals." Die Negation von "Wenn es regnet, nimmt Carlo den Bus" ist "Es regnet und Carlo nimmt den Bus nicht."
:::

:::attenzione
Die Verneinung von „Wenn $A$, dann $B$“ lautet *nicht* „Wenn $A$, dann nicht $B$“. An einem Tag ohne Regen sind „Wenn es regnet, nimmt Carlo den Bus“ und „Wenn es regnet, nimmt Carlo den Bus nicht“ beide wahr, weil die Voraussetzung falsch ist. Eine Aussage und ihre Verneinung können nie gleichzeitig wahr sein. Daher ist die zweite Aussage keine Verneinung der ersten.
:::

:::teorema{#implicazione-come-disgiunzione titolo="Die Implikation als Disjunktion"}
$$
A \Rightarrow B \equiv \lnot A \lor B .
$$

| $A$ | $B$ | $A \Rightarrow B$ | $\lnot A$ | $\lnot A \lor B$ |
| --- | --- | --- | --- | --- |
| W | W | W | F | W |
| W | F | F | F | F |
| F | W | W | W | W |
| F | F | W | W | W |

Die beiden Sätze sind falsch im gleichen Fall, der einzige Fall, mit $A$ echten und $B$ falschen, so dass sie die gleiche Tabelle der Wahrheit. Der Satz "Wenn Mario rauskommt, nimmt er den Schirm" ist also gleichbedeutend mit "Mario geht nicht raus oder nimmt den Schirm." Diese Form erlaubt es, eine schriftliche Implikation ohne "wenn" zu erkennen und sie mit De Morgans Gesetzen zu leugnen, weil $\lnot (\lnot A \lor B) \equiv A \land \lnot B$.
:::

## Umkehrung, Inversion und Kontraposition

:::definizione{#inversa-contraria-contronominale titolo="Umkehrung, Inversion und Kontraposition"}
Angesichts der Implikation $A \Rightarrow B$ können wir drei verwandte Implikationen konstruieren.

- Das **converse** $B \Rightarrow A$ tauscht das Vorhergehen und das Folgeergebnis aus.
- Das **inverse** $\lnot A \Rightarrow \lnot B$ negiert das Vorhergehen und das Folgeergebnis.
- Das **Kontrapositiv** $\lnot B \Rightarrow \lnot A$ tauscht und negiert sie.

Für den Satz "Wenn Giorgio in Neapel wohnt, wohnt er in Kampanien" ist der umgekehrte: "Wenn Giorgio in Kampanien wohnt, in Neapel wohnt," das Gegenteil: "Wenn Giorgio nicht in Neapel wohnt, wohnt er nicht in Kampanien" und der Gegenname: "Wenn Giorgio nicht in Kampanien wohnt, wohnt er nicht in Neapel." In den Quizs "welche Formulierungen sind gleichbedeutend mit..." diese drei Implikationen erscheinen oft unter den Optionen.
:::

:::teorema{#contronominale titolo="Äquivalenz mit der Kontraposition"}
Eine Implikation entspricht ihrem Kontrapositiven,
$$
A \Rightarrow B \equiv \lnot B \Rightarrow \lnot A ,
$$
Während das Konverse und das Inverse einander gleichkommen und nicht *entsprechen* der ursprünglichen Implikation im Allgemeinen.

| $A$ | $B$ | $A \Rightarrow B$ | umgekehrt $B \Rightarrow A$ | $\lnot A \Rightarrow \lnot B$ | Gegennomin $\lnot B \Rightarrow \lnot A$ |
| --- | --- | --- | --- | --- | --- |
| W | W | W | W | W | W |
| W | F | F | W | W | F |
| F | W | W | F | F | W |
| F | F | W | W | W | W |

Die Spalten von $A \Rightarrow B$ und der Gegenbezeichnung stimmen überein, während die Gegenseite und die Gegenseite in der zweiten und dritten Zeile von ihnen abweichen. Der Satz "Wenn Giorgio in Neapel wohnt, lebt er in Kampanien" ist wahr, und das ist auch der Gegenname "Wenn Giorgio nicht in Kampanien wohnt, lebt er nicht in Neapel." Die umgekehrte "Wenn Giorgio in Kampanien wohnt, lebt er in Neapel" ist falsch, wenn Giorgio in Salerno wohnt.

::venn{tipo="incluso" zone="u" nomi="Campania,Napoli" universo=1 titolo="Neapel liegt in Kampanien. Wer im farbigen Bereich außerhalb Kampaniens wohnt, wohnt auch außerhalb Neapels. Wer in Kampanien wohnt, kann außerhalb Neapels wohnen"}

:::

## Von italienischen Sätzen zu logischen Verknüpfungen

:::osservazione{#solo-se titolo="Wenn, nur wenn, es genügt, es ist notwendig"}
Das Wort "wenn" führt allein den Vorgeschichte ein, auch wenn es später im Satz kommt. "Luca nimmt das Auto, wenn es regnet" heißt also "wenn es regnet, dann nimmt Luca das Auto."

Der Ausdruck "nur wenn" führt stattdessen die Folge ein, also "$A$ nur, wenn $B$" bedeutet $A \Rightarrow B$. Der Satz "Elena kommt nur in den Serverraum, wenn sie einen Ausweis hat" bedeutet "Wenn Elena in den Serverraum kommt, dann hat sie einen Ausweis." Mit dem Ausweis ist nicht garantiert, dass Elena reinkommt, also sagt der Satz nicht: "Wenn Elena einen Ausweis hat, dann kommt er rein."

- "$B$, wenn $A$," "es reicht, dass $A$ für $B$ halten kann", und "$A$ ist hinreichend für $B$" bedeuten alle $A \Rightarrow B$.
- "$A$ nur, wenn $B$," "$B$ für $A$ erforderlich ist", und "$B$ für $A$ erforderlich ist" alle Mittelwerte $A \Rightarrow B$.

Der Zusammenhang zwischen diesen Formeln und den notwendigen und hinreichenden Bedingungen wird im Thema über notwendige und hinreichende Bedingungen diskutiert.
:::

:::osservazione{#a-meno-che titolo="Es sei denn"}
Der Satz "$A$" bedeutet, wenn nicht $B$" bedeutet "wenn nicht $B$, dann $A$" oder $\lnot B \Rightarrow A$, was für die Regel der Implikation als Disjunktion "$A$ oder $B$" entspricht. In Italien nach "es sei denn" oft ein "Nicht," das nicht wert ist, zu leugnen. Der Satz "Der Flug startet um 18\:00, es sei denn, es gibt Nebel" bedeutet "wenn es keinen Nebel gibt, dann startet der Flug um 18\:00." Für die Gegenbezeichnung, wenn der Flug nicht um 18\:00 abfährt, dann gibt es Nebel.
:::

:::osservazione{#ne-ne-e-ma titolo="Weder … noch, aber, es stimmt nicht, dass"}
- "Né $A$ weder $B$" bedeutet "nicht $A$ und $B$", d.h $\lnot A \land \lnot B$, dass nach den Gesetzen von De Morgan ist die Negation von "$A$ oder $B$". Der Satz "Né Chiara und Enrico kommen zum Abendessen" ist nur dann wahr, wenn keiner von uns kommt.
- "Aber," "aber" und "während" haben den gleichen Wert wie "und" Wahrheit. Der Satz "Sara hat die Prüfung studiert, aber nicht bestanden" ist die Konjunktion $A \land \lnot B$, mit $A$ = "Sara hat studiert" und $B$ = "Sara hat die Prüfung bestanden"; das Wort "aber" weist nur auf einen Kontrast zwischen den beiden Seiten hin.
- "Es ist nicht wahr, dass..." negiert die gesamte Aussage, die folgt. Die Aussage "Es ist nicht wahr, dass Sara studierte, aber nicht bestanden die Prüfung" ist $\lnot (A \land \lnot B)$, die nach De Morgans Gesetze entspricht $\lnot A \lor B$, das heißt, "wenn Sara studierte, dann hat sie die Prüfung bestanden."
:::

:::esempio{titolo="Erst übersetzen, dann verneinen"}
Die Aussage "Das Paket wird bis Freitag nur dann ankommen, wenn es heute versendet wird" bedeutet "wenn das Paket bis Freitag ankommt, dann wird es heute versendet", denn "nur wenn" führt das konsequente ein. Durch die Regel für die Negierung einer Implikation, seine Negation ist "Das Paket wird bis Freitag ankommen und es wird heute nicht verschickt."
:::

## Tautologien und Widersprüche

:::definizione{#tautologie-contraddizioni titolo="Tautologie und Widerspruch"}
Eine **tautologie** ist ein zusammengesetzter Satz, der in jedem Fall wahr ist, unabhängig vom Wahrheitswert der Sätze, die ihn bilden. Eine **Verletzung** ist ein zusammengesetzter Satz, der in jedem Fall falsch ist. In der letzten Spalte der Wahrheitstabelle hat eine Tautologie nur T's und ein Widerspruch hat nur F's.

| $A$ | $\lnot A$ | $A \lor \lnot A$ | $A \land \lnot A$ |
| --- | --- | --- | --- |
| W | F | W | F |
| F | W | W | F |

Die Aussage "Es wird morgen regnen oder es wird morgen nicht regnen" ist bei jedem Wetter wahr, also ist es eine Tautologie. Die Aussage "Es wird morgen regnen und es wird morgen nicht regnen" ist ein Widerspruch. Eine Aussage wie "Es wird morgen regnen", in einigen Fällen wahr und falsch in anderen, ist weder Tautologie noch Widerspruch.
:::

:::esempio{titolo="Überprüfung mit der Wahrheitstafel"}
Der Vorschlag $(A \land B) \Rightarrow A$ ist eine Tautologie.

| $A$ | $B$ | $A \land B$ | $(A \land B) \Rightarrow A$ |
| --- | --- | --- | --- |
| W | W | W | W |
| W | F | F | W |
| F | W | F | W |
| F | F | F | W |

Eine Implikation ist nur dann falsch, wenn ihr Vorherkommen wahr ist und ihre Folge falsch ist. Wenn $A \land B$ wahr ist, ist $A$ auch wahr, so dass dieser Fall nie entsteht. Der Satz $(A \lor B) \Rightarrow A$ hingegen ist keine Tautologie, denn wenn $A$ falsch ist und $B$ wahr ist, ist sein Vorhersagen wahr und seine Folge ist falsch.
:::

:::osservazione{#tautologie-ed-equivalenze titolo="Tautologien und Äquivalenzen"}
Zwei Sätze $P$ und $Q$ sind genau dann gleich, wenn $P \Leftrightarrow Q$ eine Tautologie ist, weil eine Zweibedingung nur in den Zeilen wahr ist, in denen $P$ und $Q$ den gleichen Wahrheitswert haben. Da eine Implikation beispielsweise seinem Kontrapositiv entspricht, ist der Satz $(A \Rightarrow B) \Leftrightarrow (\lnot B \Rightarrow \lnot A)$ eine Tautologie.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Schnelle Lösungsverfahren für Testfragen"}
Viele Fragen zu Bindemitteln und Negation können gelöst werden, ohne den gesamten Wahrheitstisch zu schreiben.

- **Ambiene-Dimension**. Jedem einfachen Statement einen Brief zuweisen, zum Beispiel $L$ = "Laura ist im Urlaub." Übersetzen Sie den Text in Symbole, wenden Sie die Regel an und übersetzen Sie das Ergebnis wieder in Worte.
- **Fälschungsfall**. Die Ablehnung eines Satzes beschreibt genau die Fälle, in denen der Satz falsch ist. Eine Implikation ist nur mit wahrer Vorzeit falsch und daraus resultierender Fälschung falsch, eine Verbindung ist falsch, wenn mindestens ein Teil falsch ist, eine Spaltung ist falsch, nur wenn alle Teile falsch sind.
- **Optionsformat**. Die Negation einer Implikation ist wahr, genau wenn der Vorvater wahr ist und die Folge ist falsch. Es werden keine Optionen ausgeschlossen, die diesen Fall nicht beschreiben. Bei Äquivalenzquizen ist die Implikation $A \Rightarrow B$ gleich $\lnot B \Rightarrow \lnot A$ und $\lnot A \lor B$; umgekehrt und umgekehrt erscheinen häufig unter den falschen Optionen.
- **Gegenbild**. Eine Option kann ausgeschlossen werden, indem ein Fall gefunden wird, in dem die angegebene Aussage wahr ist und die Option falsch ist.

Die häufigsten Negationen sind in der folgenden Tabelle zusammengefasst.

| Satz | Negation |
| --- | --- |
| $A$ und $B$ | nicht $A$ oder nicht $B$ |
| $A$ oder $B$ | weder $A$ weder $B$ |
| wenn $A$ dann $B$ | $A$ bis nicht $B$ |
| $A$ genau dann, wenn $B$ | entweder $A$ oder $B$, aber nicht beide |
| entweder $A$ oder $B$, aber nicht beide | $A$ genau dann, wenn $B$ |
:::

:::esempio{titolo="Eine Testaufgabe mithilfe des falschen Falls lösen"}
Es wird nach der Ablehnung von "Wenn Laura im Urlaub ist, ersetzt Piero sie" zwischen den Optionen "Laura ist nicht im Urlaub und Piero ersetzt sie", "Wenn Laura im Urlaub ist, Piero ersetzt sie nicht", "Laura ist im Urlaub und Piero ersetzt sie nicht", "Wenn Laura nicht im Urlaub ist, ersetzt Piero nicht" und "Laura ist im Urlaub und Piero ersetzt sie". Die beiden Optionen mit "wenn" sind Auswirkungen, so dass sie sofort ausgeschlossen. Der Satz der Ausgangs ist nur falsch, wenn Laura im Urlaub ist und Piero nicht ersetzt, so dass zwischen den drei verbleibenden Verbindungen die Negation ist "Laura ist im Urlaub und Piero nicht ersetzt."
:::
