---
titolo: "Logik"
sommario: "Aussagen verneinen, Implikationen sowie notwendige und hinreichende Bedingungen anwenden, Syllogismen mit Venn-Diagrammen prüfen und Aufgaben zu Personengruppen, Anordnungen, Proportionen, Zahlenfolgen und Symbolen als Platzhaltern für Zahlen lösen."
---

## Aussagen und Junktoren

:::definizione{#enunciato titolo="Aussage"}
Eine **Aussage** ist ein Satz, der entweder wahr oder falsch ist. „Mailand liegt in der Lombardei“ ist eine wahre Aussage, „Eine Stunde hat $50$ Minuten“ eine falsche. Fragen und Aufforderungen sind keine Aussagen, denn sie sind weder wahr noch falsch. Man bezeichnet Aussagen mit Großbuchstaben, etwa $A$ = „Luca hat einen Führerschein“. In den Logikaufgaben des TIEC setzt man die Aussagen im Text als wahr voraus und prüft, welche weiteren Aussagen daraus als wahr oder falsch folgen.
:::

:::definizione{#connettivi titolo="Negation, Konjunktion und Disjunktion"}
Die Worte "nicht", "und" und "oder" bilden zusammengesetzte Aussagen von einfachen. Sie werden **Verbindungen** genannt, und der Wahrheitswert einer zusammengesetzten Aussage hängt nur von den Wahrheitswerten ihrer Teile ab.

- Die **Negation** $\lnot A$ ("nicht $A$") ist wahr, wenn $A$ falsch ist.
- Die **Konjunktion**$A \land B$ ("$A$ und $B$") ist nur dann wahr, wenn $A$ und $B$*beide* wahr sind.
- **Absorption**$A \lor B$ ("$A$ oder $B$") ist wahr, wenn *mindestens einer der beiden* wahr ist, einschließlich des Falles, dass beides zutrifft.

| $A$ | $B$ | $A \land B$ | $A \lor B$ |
| --- | --- | --- | --- |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

Die Tabelle, die als **Wahrheitstabelle** bezeichnet wird, listet alle vier Möglichkeiten auf. Let $A$ = "Sara spricht Englisch" und $B$ = "Sara spricht Deutsch." Wenn Sara nur Englisch spricht, dann ist "Sara spricht Englisch und Deutsch" falsch, während "Sara spricht Englisch oder Deutsch" wahr ist. Die Worte "aber" und "noch" haben dieselbe Wirkung auf Wahrheitswerte wie "und".
:::

:::osservazione{#o-esclusiva titolo="Inklusives und exklusives Oder"}
Wenn der Text nichts anderes sagt, ist das "o" inklusiv. Das "oder" **Exklusiv**("oder $A$ oder $B$, aber nicht beide") ist wahr, wenn *genau eine* der beiden Teile wahr ist und mit Ausdrücken wie "aber nicht beide" oder "eins von beiden" erklärt wird. Der Satz "Der Preis geht an Giulia oder Marco, aber nicht an beide" ist falsch, wenn beide gewinnen.
:::

## Aussagen verneinen

::::teorema{#de-morgan titolo="De Morgan’sche Gesetze"}
$$
\lnot (A \land B) \equiv \lnot A \lor \lnot B,
\qquad
\lnot (A \lor B) \equiv \lnot A \land \lnot B .
$$
Das Symbol $\equiv$ zeigt, dass die beiden Aussagen in den gleichen Fällen wahr sind. Um einen Satz mit "und" zu leugnen, wird die beiden Teile und "und" wird "oder"; um einen Satz mit "oder" leugnen, wird die beiden Teile und "oder" wird "und." Die Negation von "Der Flug ist pünktlich und das Gepäck ist angekommen" lautet "Der Flug ist nicht pünktlich oder das Gepäck ist nicht angekommen." Die Negation von "Marco geht ins Kino oder Theater" ist "Marco geht weder ins Kino noch ins Theater."

:::dimostrazione
Die Konjunktion $A \land B$ ist falsch, wenn mindestens eines ihrer Teile falsch ist. So sagt seine Negation, dass mindestens ein Teil falsch ist, was $\lnot A \lor \lnot B$. Die Disjunction $A \lor B$ ist nur dann falsch, wenn beide Teile falsch sind, so dass ihre Negation $\lnot A \land \lnot B$ ist.
:::
::::

:::attenzione
Die Negation von "$A$ und $B$" ist *nicht* "nicht $A$ und nicht $B$." Wenn der Flug pünktlich ist und das Gepäck nicht angekommen ist, ist der Satz "Der Flug pünktlich und das Gepäck ist angekommen" falsch, und auch "Der Flug ist nicht pünktlich und das Gepäck ist nicht angekommen" ist falsch. Eine Aussage und ihre Negation haben stets entgegengesetzte Wahrheitswerte, so dass der zweite Satz ist nicht die Negation der ersten.
:::

:::teorema{#negazione-quantificatori titolo="Negation von „alle“, „einige“ und „keiner“"}
Die Worte "alle", "alle" und "keine" sprechen von *alle* Element einer Kategorie; "einige", "einige", "mindestens ein" sprechen von *mindestens einem* Element. In der Logik bedeutet "einige" "mindestens einer, vielleicht alle."

| Satz | Negation |
| --- | --- |
| Alle $A$ sind $B$ | Mindestens ein $A$ ist nicht $B$ |
| Mindestens ein $A$ ist nicht $B$ | Alle $A$ sind $B$ |
| Keine $A$ ist $B$ | Mindestens ein $A$ ist $B$ |
| Mindestens ein $A$ ist $B$ | Keine $A$ ist $B$ |

Dies funktioniert, weil eine Aussage über *alle* Mitglieder falsch wird, sobald ein einzelnes Mitglied sie nicht zufriedenstellt. Nur ein geschlossener Zähler macht "Alle Zähler sind offen" falsch, so dass die Negation ist "Zumindest ist ein Zähler nicht offen" oder äquivalent: "Nicht alle Zähler sind offen."
:::

:::attenzione
Die Negation von "Alle Mitarbeiter sind Absolventen" ist *nicht* "Kein Mitarbeiter ist Absolvent." In einem Büro mit $10$ Mitarbeitern, davon $7$ Absolventen, beide Sätze sind falsch. Auch "Nur einige Mitarbeiter sind Absolventen" ist keine Negation, denn sie ist falsch in dem Büro, in dem niemand studiert wird, wo der Startsatz ebenfalls falsch ist.
:::

:::esempio{titolo="Zwei Quantoren im selben Satz"}
Negate "Jede Niederlassung hat mindestens einen Mitarbeiter, der Deutsch spricht" in zwei Schritten. Zuerst wird "jede Filiale" verweigert, die "zumindest eine Filiale" wird; dann wird der folgende Teil verweigert, und "hat mindestens einen Mitarbeiter, der Deutsch spricht" wird "hat keinen Mitarbeiter, der Deutsch spricht." Die Negation ist also "zumindest eine Filiale hat keinen Mitarbeiter, der Deutsch spricht."
:::

## Implikation und notwendige und hinreichende Bedingungen

:::definizione{#implicazione titolo="Implikation"}
Die **Implikation**"wenn $A$, dann $B$," geschrieben $A \Rightarrow B$ ist falsch in*nur einem* Fall, wenn $A$ wahr ist und $B$ falsch ist. Die Aussage $A$ wird als **Antessent**und $B$ als**Antessent** bezeichnet.

| $A$ | $B$ | $A \Rightarrow B$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Der Satz "Wenn es regnet, wird das Spiel verschoben" wird erst von einem regen Tag, an dem das Spiel gespielt wird, widerlegt. An einem Tag ohne Regen betrifft der Satz einen Fall, der nicht aufgetreten ist, so dass es nicht widerlegt wird. Der Satz "Alle $A$ sind $B$" entspricht der Implikation "wenn ein Element ein $A$, dann ist es ein $B$."
:::

:::teorema{#negazione-implicazione titolo="Negation der Implikation"}
$$
\lnot (A \Rightarrow B) \equiv A \land \lnot B .
$$
Die Implikation ist nur dann falsch, wenn $A$ wahr ist und $B$ falsch ist, so dass seine Negation genau diesen Fall besagt. Die Negation hat ein "und" und kein "wenn". Die Negation von "Wenn ich studiere, lege ich die Prüfung" lautet "Ich studiere und ich bestehe die Prüfung nicht."
:::

:::teorema{#contronominale titolo="Kontraposition, Umkehrung und Inversion"}
Bei einer Implikation $A \Rightarrow B$ ist das **Kontrapositiv** $\lnot B \Rightarrow \lnot A$ der ursprünglichen Implikation gleichzusetzen. **verglichen**$B \Rightarrow A$ und**contraria** $\lnot A \Rightarrow \lnot B$ sind nicht gleichbedeutend mit Implikation.

| $A$ | $B$ | $A \Rightarrow B$ | $\lnot B \Rightarrow \lnot A$ | $B \Rightarrow A$ |
| --- | --- | --- | --- | --- |
| V | V | V | V | V |
| V | F | F | F | V |
| F | V | V | V | F |
| F | F | V | V | V |

Die Kontraposition gilt, weil, wenn $B$ falsch und $A$ wahr ist, die Implikation $B$ wahr würde. Aus dem Satz "Wenn Giorgio in Neapel wohnt, wohnt er in Kampanien" folgt "Wenn Giorgio nicht in Kampanien wohnt, wohnt er nicht in Neapel." Die umgekehrte "Wenn Giorgio in Kampanien wohnt, lebt er in Neapel" ist für diejenigen, die in Salerno leben falsch.

::venn{tipo="incluso" zone="u" nomi="Campania,Napoli" universo=1 titolo="Neapel liegt in Kampanien. Wer sich im farbigen Bereich außerhalb Kampaniens befindet, ist auch außerhalb Neapels"}

:::

:::definizione{#condizione-necessaria-sufficiente titolo="Notwendige und hinreichende Bedingungen"}
Wenn es wert ist $A \Rightarrow B$, heißt es, $A$ ist **hinreichende Bedingung** für $B$ und $B$ ist **notwendige Bedingung** für $A$. Wenn sie sowohl $A \Rightarrow B$ als auch $B \Rightarrow A$ wert sind, dann ist $A$ Bedingung **notwendig und hinreichend** für $B$ und es wird $A \Leftrightarrow B$ ("$A$ wenn und nur wenn $B$") geschrieben.

- "$A$ ist hinreichend für $B$," "$A$ ist genug für $B$", und "$B$ wenn $A$" bedeuten alle $A \Rightarrow B$.
- "$B$ ist für $A$," "$B$ ist für $A$ erforderlich" und "$A$ nur wenn $B$" alle bedeuten $A \Rightarrow B$.

Der Satz "Absolventen zu haben ist notwendig, um sich an der Universität zu registrieren" bedeutet "wenn man an der Universität angemeldet ist, dann hat er das Diplom." Der Satz sagt nicht, dass die Absolventen sind, weil das Diplom allein nicht genug.
:::

:::teorema{#deduzioni-corrette titolo="Gültige Schlüsse"}
Zwei gültige Schlussfolgerungen ergeben sich aus einer wahren Implikation $A \Rightarrow B$.

- Wenn $A$ wahr ist, dann ist $B$ wahr.
- Wenn $B$ falsch ist, dann ist $A$ falsch.

Die zweite Schlussfolgerung bezieht das Kontrapositiv auf einen bestimmten Fall. Aus "Wenn das Café geöffnet ist, geht Lucia zum Frühstück aus" und "Lucia hat heute nicht zum Frühstück ausgegangen", so dass das Café heute geschlossen ist. Inferenzen können verkettet werden. Von $A \Rightarrow B$, $B \Rightarrow C$ und "$C$ ist falsch", folgt daraus, dass $B$ falsch ist, und daher, dass $A$ falsch ist.
:::

:::osservazione{#deduzioni-scorrette titolo="Ungültige Schlüsse"}
Aus $A \Rightarrow B$ ergibt sich nichts von $A$, wenn man weiß, dass $B$ wahr ist, und aus $B$ wissend, dass $A$ falsch ist. $A$ von $B$ wird **Bestätigung des daraus resultierenden**abgeleitet; $\lnot B$ von $\lnot A$ wird**Verneinung des Antezedens** genannt. Mit dem Satz "Wenn Paulus den Test bestanden hat, ist er in Wirtschaft eingetragen," zu wissen, dass Paulus sich in Wirtschaft angemeldet hat, sagt nicht, ob er den Test bestanden hat, weil Paulus sich vielleicht auf einen anderen Weg eingeschrieben hat. In Quizs ist die richtige Antwort in diesen Fällen eine Option wie "nicht zu bestimmen."
:::

:::definizione{#equivalenza titolo="Äquivalente Aussagen"}
Zwei Aussagen sind **äquivalent**, wenn sie in genau den gleichen Fällen wahr sind, das heißt, wenn sie identische Wahrheitstabellen haben. Um herauszufinden, welche Aussage einer gegebenen entspricht, suchen Sie nach der Wahl, die wahr und falsch ist in den gleichen Fällen wie das Original. Neben dem Kontrapositiven ist eine weitere nützliche Äquivalenz
$$
A \Rightarrow B \equiv \lnot A \lor B ,
$$
die, weil beide Aussagen falsch sind, genau im gleichen Fall, wenn $A$ wahr ist und $B$ falsch ist. So ist "Wenn ich ausgehe, nehme ich meinen Schirm" gleichbedeutend mit "Ich gehe nicht aus oder ich nehme meinen Schirm."
:::

## Syllogismen und Venn-Diagramme

:::definizione{#sillogismo titolo="Syllogismus"}
Ein **Syllogismus** ist eine Argumentation mit zwei Prämissen und eine Schlussfolgerung, in der die Prämisse von drei Kategorien und einer davon, dem **Mittelbegriff**, in beiden Kategorien vorkommt. Die Syllogismus ist **gültig** wenn die Schlussfolgerung wahr ist in *alle* Die Situation, in der die Voraussetzungen erfüllt sind, ist wahr. Die Wahrheit der Voraussetzungen in der realen Welt zählt nicht, denn in den Quizen werden die Voraussetzungen als wahr akzeptiert. In den Quizen ist ferner zu verstehen, dass jede Kategorie mindestens ein Element hat.
:::

:::teorema{#schemi-sillogismi titolo="Gültige Schlussmuster"}
Die folgenden Syllogismen gelten für jede Wahl der Kategorien $A$, $B$ und $C$.

| Erstes | zweite Prämisse | Schlussfolgerung |
| --- | --- | --- |
| Alle $A$ sind $B$ | Alle $B$ sind $C$ | Alle $A$ sind $C$ |
| Alle $A$ sind $B$ | Keine $B$ ist $C$ | Keine $A$ ist $C$ |
| Einige $A$ sind $B$ | Alle $B$ sind $C$ | Einige $A$ sind $C$ |
| Einige $A$ sind $B$ | Keine $B$ ist $C$ | Einige $A$ sind nicht $C$ |

Das erste Muster gilt, weil, wenn der Kreis von $A$ innerhalb des von $B$ und der Kreis von $B$ innerhalb des von $C$ liegt, dann der Kreis von $A$ innerhalb des von $C$ liegt. Im dritten und vierten Schema wird der Faktor betrachtet, den die Prämisse mit "einigen" garantiert. Das Element ist $B$, also die zweite Prämisse sagt, ob es auch $C$ ist.

::venn{tipo="tre" zone="abc,bc,c" nomi="A,B,C" titolo="Alle $A$ sind $B$ und alle $B$ sind $C$. Nur die farbigen Bereiche können Elemente enthalten und die von $A$ liegen innerhalb von $C$"}

:::

:::osservazione{#venn-tre-insiemi titolo="Überprüfung mit drei Kreisen"}
Um eine Schlussfolgerung zu testen, ziehen Sie drei Kreise, einen für jede Kategorie, und nutzen Sie die Prämissen wie folgt.

- "Alle $A$ sind $B$" leert die $A$-Gebiete außerhalb von $B$; "Keine $A$ ist $B$" leert die gemeinsamen $A$- und $B$-Gebiete.
- "Circh $A$ are $B$" stellt eine Marke $\times$ in einer der übrigen Regionen gemeinsam $A$ und $B$.

Die Schlussfolgerung folgt notwendigerweise, wenn sie bereits aus dem Diagramm gelesen werden kann. Mit dem Prämisse "Alle Ärzte sind Hochschulabsolventen" und "Einige Hochschulabsolventen sind Athleten" kann die Marke $\times$ außerhalb des Ärztekreises liegen, so dass "Einige Ärzte sind Athleten" nicht folgt.

::venn{tipo="tre" zone="ab,abc,b,bc,c" nomi="medici,laureati,sportivi" elementi="bc:×" titolo="Der sportliche Hochschulabsolvent $\times$ kann außerhalb des Kreises der Ärzte liegen. Der Schluss über Ärzte und Sportler folgt daher nicht aus den Prämissen"}

:::

## Sachaufgaben mit Mengen

:::teorema{#conteggio-due-insiemi titolo="Zählen mit zwei Mengen"}
Wenn $|A|$ die Anzahl der Elemente im Satz $A$ bezeichnet, dann
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Mit $|A|$ und $|B|$ werden die gemeinsamen Elemente zweimal gezählt, also einmal subtrahieren. Diese Formel ist nützlich bei Fragen über Gruppen von Menschen und die Aktivitäten, die sie wählen. Von $40$ Kunden haben $23$ ein Telefonabonnement, $19$ ein Internetabonnement und $9$ beide. Die Zahl mit mindestens einem Plan ist $23 + 19 - 9 = 33$, also $40 - 33 = 7$ haben keine. Die Nummer mit nur einem Telefonplan ist $23 - 9 = 14$.

::venn{zone="a,ab,b" nomi="T,I" elementi="a:14;ab:9;b:10;u:7" titolo="Kunden mit Telefonvertrag ($T$) und Internetvertrag ($I$). $14 + 9 + 10 = 33$ haben mindestens einen Vertrag und $7$ keinen"}

:::

:::teorema{#conteggio-tre-insiemi titolo="Zählen mit drei Mengen"}
Für drei Sätze haben wir
$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| .
$$
Ein für alle drei Sätze gemeinsames Element wird dreimal in der ersten Summe gezählt und dreimal mit den Zweierabschnitten entfernt, so dass es einmal am Ende hinzugefügt wird. In der Praxis sollte man das Diagramm von der Mitte nach außen füllen. In einer Klasse von $50$ Studenten studierten $22$ Englisch, $18$ Französisch, $15$ Spanisch; $7$ Englisch und Französisch, $5$ Englisch und Spanisch, $4$ Französisch und Spanisch, $2$ alle drei. Im Zentrum befinden sich $2$ Studenten; in der Gegend "Englisch und Französisch, nicht Spanisch" gehen $7 - 2 = 5$ Studenten und so weiter. Nur Englisch studiert $22 - 5 - 3 - 2 = 12$ Studenten. Schüler, die mindestens eine Sprache lernen, sind
$$
22 + 18 + 15 - 7 - 5 - 4 + 2 = 41 ,
$$
$9$ Studenten studieren also keine der Sprachen.

::venn{tipo="tre" nomi="I,F,S" elementi="a:12;b:9;c:8;ab:5;ac:3;bc:2;abc:2;u:9" titolo="Lernende von Englisch ($I$), Französisch ($F$) und Spanisch ($S$). Die Bereiche werden von innen nach außen ausgefüllt"}

:::

## Reihenfolgen und Vergleiche

:::definizione{#relazioni-di-ordine titolo="Vergleichsbeziehungen"}
Sätze wie "ist höher als", "gewinnt mehr als", "Ankunft vor" sind **Vergleichsbeziehungen**. Für sie gilt das **Übergangsrecht**: Wenn Anna höher ist als Bruno und Bruno höher als Carla, dann ist Anna höher als Carla. Um eine Frage zu beantworten, übersetzt man jeden Satz mit dem Symbol $>$, wobei man immer den gleichen Vers hält und die Namen in einer Zeile aufstellt. Der Satz "Carla ist niedriger als Bruno" wird $B > C$ geschrieben. Von $D > A$, $A > B$ und $B > C$ erhalten Sie die Kette
$$
D > A > B > C ,
$$
Dario ist am höchsten und Carla ist am kürzesten.
:::

:::osservazione{#ordinamenti-indeterminati titolo="Nicht entscheidbare Vergleiche"}
Oft reichen die Angaben nicht aus, um alle Personen in eine eindeutige Reihenfolge zu bringen. Aus „Marco verdient mehr als Luca“ und „Paola verdient mehr als Luca“ folgt, dass Luca weniger verdient als die beiden anderen. Wer von Marco und Paola mehr verdient, steht jedoch nicht fest. Die Frage „Welche Aussage ist *notwendigerweise* wahr?“ sucht nach einer Beziehung, die in *jeder* mit den Angaben vereinbaren Reihenfolge gilt. Um eine Antwort auszuschließen, genügt eine zulässige Reihenfolge, in der sie falsch ist. Bei Aufgaben zur Position in einer Schlange oder zur Platzierung bei einem Rennen schreibt man alle möglichen Reihenfolgen auf, meist zwei oder drei, und sucht nach Gemeinsamkeiten.
:::

## Proportionen und numerisches Denken

:::teorema{#proporzionalita titolo="Direkte, umgekehrte und zusammengesetzte Proportionalität"}
Zwei Mengen sind **direkt proportional**, wenn ihr Verhältnis konstant ist und **gegenteilig**, wenn ihr Produkt konstant ist. Wenn $5$ Hefte $7{,}50$ Euro kosten, kostet ein Heft $1{,}50$ Euro und $12$ Hefte $18$ Euro. Wenn $6$ Arbeiter einen Job in $10$ Tagen abschließen, dauert der Job $60$ Arbeiter-Tage, also $4$ Arbeiter brauchen $15$ Tage.

Wenn mehr als zwei Mengen beteiligt sind, berechnen Sie, wie viel *eine* Einheit in *eine* Einheit der Zeit produziert. Wenn $3$ Maschinen $240$ Teile in $4$ Stunden produzieren, ist die Anzahl der Teile, die eine Maschine in einer Stunde produziert,
$$
\frac{240}{3 \cdot 4} = 20 \text{ Stück},
$$
$5$ Maschinen, die $6$ Stunden arbeiten, produzieren $5 \cdot 6 \cdot 20 = 600$ Teile. Für Proportionen und Prozentsätze siehe das Kapitel "Sets, Zahlen und Prozentsätze".
:::

:::teorema{#miscele titolo="Gewichteter Mittelwert und Mischungen"}
Wenn $p$ kg eines Produktes, das $a$ kostet, mit $q$ kg eines Produktes, das $b$ kostet, vermischt werden, ist der Preis pro Kilogramm des Gemisches der **gewichtete Durchschnitt**
$$
\frac{p \cdot a + q \cdot b}{p + q} .
$$
Der Zähler ist die Gesamtkosten und der Nenner das Gesamtgewicht. Wird $30$ kg Kaffee zu $4$ Euro pro kg mit $20$ kg zu $9$ Euro pro kg gemischt, kostet die Mischung $\dfrac{120 + 180}{50} = 6$ Euro pro kg. Der gewichtete Durchschnitt liegt immer zwischen $a$ und $b$, näher am Preis des Produkts in der größeren Menge vorhanden.
:::

:::osservazione{#problemi-con-equazioni titolo="Sachaufgaben, die zu Gleichungen führen"}
Viele numerische Argumentationsfragen können durch die Wahl einer unbekannten und Schreiben einer Gleichung oder eines Systems von Gleichungen gelöst werden. Ein Theater verkauft $30$ Tickets, Vollpreiskarten zu $8$ Euro und ermäßigte Tickets zu $5$ Euro und nimmt $204$ Euro. Wenn $x$ Tickets vollen Preis sind, dann $30 - x$ sind diskontiert, so
$$
8x + 5\,(30 - x) = 204
\iff
3x = 54
\iff
x = 18 .
$$
Es gibt $18$ Vollpreis-Tickets und $12$ ermäßigte Tickets. Zur Kontrolle, $18 \cdot 8 + 12 \cdot 5 = 144 + 60 = 204$. Für Systeme siehe das Kapitel "Gleichungen, Ungleichungen und Systeme".
:::

## Zahlenfolgen und Symbole

:::definizione{#serie-numeriche titolo="Zahlenreihen"}
Eine **Zahlreihe** ist eine Liste von Zahlen, die mit einer Regel erstellt wurde, und die Frage verlangt den fehlenden Begriff. Die häufigsten Regeln sind diese.

- Konstante Differenz: $4, 7, 10, 13$ wächst um $3$ pro Schritt.
- Die Unterschiede wachsen regelmäßig: in $1, 3, 7, 13, 21$ sind die Unterschiede $2, 4, 6, 8$.
- Konstantes Verhältnis: $3, 6, 12, 24$ verdoppelt sich bei jedem Schritt.
- Zwei Operationen unten: in $2, 5, 11, 23$ ist jeder Begriff doppelt so hoch wie der vorherige plus $1$.
- Quadrate, Würfel und ihre Variationen: $2, 5, 10, 17, 26$ sind die Zahlen $n^2 + 1$.
- Jeder Term ist die Summe der beiden vorhergehenden Terme, wie in $2, 3, 5, 8, 13$.

Überprüfen Sie immer zuerst die Reihenfolge der Unterschiede zwischen den aufeinanderfolgenden Begriffen. Wenn die Unterschiede kein Muster zeigen, schauen Sie sich die Verhältnisse an.
:::

:::osservazione{#serie-intercalate titolo="Alternierende und verschachtelte Folgen"}
In einigen Sequenzen wechseln sich zwei Regeln ab. $3, 8, 6, 11, 9$, abwechselnd hinzufügen $5$ und subtrahieren $2$, so dass die nächste Bezeichnung $14$ ist. In anderen bilden die ungeraden und geraden Begriffe zwei getrennte Sequenzen. $2, 30, 4, 27, 8, 24$ sind die ungeraden Begriffe $2, 4, 8$ doppelt und die gleichnumerierten Begriffe $30, 27, 24$ um $3$ zurückgegangen. Eine lange Sequenz mit Höhen und Tiefen kann oft als interleaved erkannt werden.
:::

:::teorema{#simboli-numeri titolo="Symbole anstelle von Zahlen"}
In Fragen mit Formen oder Buchstaben stehen für Zahlen, jedes Symbol ist ein Unbekannter und jede Gleichheit ist eine Gleichung. Wenn $\triangle + \triangle + \square = 17$ und $\triangle + \square = 11$, subtrahiert die zweite Gleichung von der ersten ergibt $\triangle = 6$, so $\square = 5$. Wenn Symbole in Paaren in drei Gleichungen auftreten, hilft es, alle drei hinzuzufügen. Mit
$$
\begin{cases}
\triangle + \square = 12 \\
\square + \bigcirc = 15 \\
\triangle + \bigcirc = 13
\end{cases}
$$
Die Summe gibt $2\,(\triangle + \square + \bigcirc) = 40$, das heißt $\triangle + \square + \bigcirc = 20$, und subtrahiert jede Gleichheit von $20$ befindet sich $\bigcirc = 8$, $\triangle = 5$, $\square = 7$.
:::

:::osservazione{#cifre-lettere titolo="Buchstaben anstelle von Ziffern"}
Wenn die Buchstaben Zahlen angeben, ist eine zweistellige Zahl von $AB$ $10A + B$ wert. Dieses Schreiben verwandelt die Frage in eine Gleichung. Zum Beispiel $AB + BA = 10A + B + 10B + A = 11\,(A + B)$ ist die Summe aus einer zweistelligen Zahl und der Zahl mit den ausgetauschten Zahlen immer ein Vielfaches von $11$. Wenn $AB + BA = 99$, dann $A + B = 9$. Die Zahlen sind ganze Zahlen von $0$ bis $9$, und die erste Zahl einer Zahl unterscheidet sich von $0$; diese Einschränkungen schließen viele Möglichkeiten aus.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Schnelle Lösungsverfahren für Testfragen"}
Mit einer Minute pro Frage können viele logische Probleme in wenigen Schritten gelöst werden.

- **Antwortformat**. Die Negation einer Implikation enthält "und" und kein "wenn", so dass Entscheidungen, die "wenn" enthalten, sofort beseitigt werden können. Die Negation einer "allen" Aussage enthält "mindestens eine... ist nicht" oder "nicht alle".
- **Fälschungsfall**. Die Ablehnung eines Satzes beschreibt genau die Fälle, in denen der Satz falsch ist.
- **Gegenbild**. Beseitigen Sie eine Antwort, indem Sie eine Situation finden, die mit den gegebenen Informationen übereinstimmt, in denen diese Antwort falsch ist. Für Syllogismen genügen bekannte Kategorien wie Tiere, Zahlen oder Städte.
- **Ambiene-Dimension**. Verwenden Sie Buchstaben für Aussagen, Pfeile für Implikationen, eine Linie von $>$ Symbole für Bestellungen, und drei Kreise für Sätze, gefüllt von der Mitte nach außen.
- **Auslösung der Optionen**. Bei numerischen Fragen und Symbolen wird jede Option in den Textdaten geprüft, und die Antwort ist die Option, die alle Bedingungen erfüllt. Der vorgeschlagene Wert wird in die Reihe eingefügt und es wird geprüft, ob die Regel bis zum letzten Termin gilt.
- **Größenordnung**. In einem Proportionsproblem muss das Ergebnis in der erwarteten Richtung zunehmen oder absinken. Bei weniger Arbeitern sind mehr Tage erforderlich, so dass jede Antwort kürzer als die anfängliche Zeit eliminiert werden kann.
:::
