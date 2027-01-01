---
titolo: "Kombinatorik, Wahrscheinlichkeit und Statistik"
sommario: "Zählverfahren, bedingte Wahrscheinlichkeit, Satz von Bayes, Häufigkeiten und beschreibende Kennzahlen."
---

## Nach Fällen und in Schritten zählen

:::definizione{#conteggio titolo="Summen- und Produktregel"}
Beim Zählen legt man zunächst fest, was genau gezählt werden soll. Eine Reiseroute lässt sich beispielsweise durch ihre beiden Teilstrecken in der Reihenfolge der Fahrt eindeutig bestimmen. Einteilen kann man die Routen dagegen etwa nach dem Verkehrsmittel auf der ersten Teilstrecke.

Die **Additionsregel** gilt, wenn die Fälle sich verschmelzen und alle Möglichkeiten ausschöpfen. Die Summe ist die Summe der Anzahl der Objekte in jedem Fall. Wenn zwei Fälle Objekte teilen, können die doppelt gezählten Objekte subtrahiert werden.

Die **Multiplikationsregel** gilt für Entscheidungen, die in Etappen getroffen werden. Wenn die erste Stufe $n_1$ Möglichkeiten hat und die zweite $n_2$ Möglichkeiten für jedes erste Stadium, beträgt die Gesamtsumme $n_1n_2$. Die Anzahl der Möglichkeiten kann von Stufe zu Stufe unterschiedlich sein. In einem bestimmten Stadium muss die Anzahl der Entscheidungen für jede bereits getroffene Auswahlfolge gleich sein.
:::

:::esempio{titolo="Zwei Zweige mit unterschiedlich vielen Wahlmöglichkeiten"}
Jeden Morgen erreicht ein Shuttle von drei Haltestellen aus das Stadtzentrum. Von den ersten beiden Haltestellen aus kann sie mit einem der vier Regionalzüge kombiniert werden. Von der dritten Haltestelle aus gibt es zwei direkte Züge zur Auswahl. Jedes Ergebnis besteht aus einem Halt und einem Zug.

Die ersten beiden Register geben $2\cdot4=8$ Paare. Die dritte gibt $1\cdot2=2$. Da ein gegebenes Paar zu genau einem der beiden Fälle gehört, beträgt die Summe $8+2=10$. Das Produkt $3\cdot4$ würde zwei nicht verfügbare Paarungen enthalten.
:::

:::osservazione{titolo="Eine Bedingung zum Zählen verneinen"}
Wenn die Gesamtzahl der Ergebnisse bekannt ist, ist es manchmal genug, um die Ergebnisse zu zählen, die die Bedingung nicht erfüllen. Für einen fünfstelligen Code beispielsweise tritt in $10^5-9^5$ Fällen *mindestens eine Null* auf. Die Gesamtanzahl erlaubt jede Stelle in jeder Position. Jeder ausgeschlossene Code hat neun Optionen in jeder Position, weil Null in allen von ihnen ausgeschlossen ist.
:::

## Permutationen und Variationen

:::definizione{#permutazioni titolo="Geordnete Auswahl"}
In einer **geordneten Auswahl** von $k$ Objekten ist die Reihenfolge Teil des Ergebnisses. Wenn es $n$ verschiedene Objekte gibt und jedes auf höchstens einmal erscheinen kann, haben die ersten $k$ Positionen $n,n-1,\ldots,n-k+1$ mögliche Wahlmöglichkeiten. Für $0\le k\le n$ wird
$$
D_{n,k}=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$
Hier ist $n!$ das Produkt der ersten $n$ positiven Ganzzahl und $0!=1$. Für $k=0$ gibt es ein Ergebnis, die leere Sequenz. Mit $k=n$ sind dies die **Permutationen** aller $n$ Objekte, und es gibt $n!$ davon.

Wenn Wiederholung erlaubt ist, hat jede der $k$ Positionen wieder $n$ mögliche Wahlen, die $n^k$ Sequenzen geben. Wiederholung beeinflusst die verfügbaren Entscheidungen. Die Reihenfolge bestimmt, ob zwei Sequenzen als eigenständige Objekte zählen.
:::

:::esempio{titolo="Einschränkung der ersten Ziffer"}
Betrachten Sie alle dreistelligen Zahlen aus verschiedenen Ziffern in $0,2,4,7,9$. Die erste Ziffer hat vier Möglichkeiten, weil eine führende Null eine zweistellige Zahl ergeben würde. Sobald die erste Ziffer fest ist, bleiben vier Ziffern, einschließlich Null. Mit der zweiten Ziffer auch fest, gibt es drei Möglichkeiten für die letzte Ziffer. Das Gesamtergebnis beträgt $4\cdot4\cdot3=48$. Wenn die gleichen Symbole einen Code bilden, der mit Null beginnen kann, ändern sich die Ergebnisse und die Summe wird $5\cdot4\cdot3=60$.
:::

:::definizione{titolo="Permutationen mit ununterscheidbaren Elementen"}
Wenn $n$ Positionen mit $r_1$ Kopien eines Symbols, $r_2$ Kopien eines zweiten Symbols usw. gefüllt sind, mit $r_1+r_2+\cdots=n$, ist die Anzahl der verschiedenen Sequenzen
$$
\frac{n!}{r_1!\,r_2!\cdots}.
$$
Vorübergehend alle Kopien zu kennzeichnen, gibt $n!$ Permutationen. Sobald die Etiketten entfernt sind, wurde jede Sequenz genau $r_1!\,r_2!\cdots$ Mal gezählt, da Etiketten auf identischen Symbolen in beliebiger Reihenfolge ausgetauscht werden können. Die Buchstaben von MAMMA geben somit $\dfrac{5!}{3!\,2!}=10$ verschiedene Sequenzen.
:::

## Kombinationen und Gruppen

:::definizione{#combinazioni titolo="Ungeordnete Auswahl"}
Eine **Kombination** ist eine Teilmenge von $k$ ausgewählten Elementen aus $n$ verschiedenen Elementen. Jede Gruppe von $k$ Elementen kann auf $k!$ Arten bestellt werden. Da alle diese Ordnungen die gleiche Gruppe beschreiben, ist die Anzahl der Kombinationen
$$
\binom nk=\frac{D_{n,k}}{k!}
         =\frac{n!}{k!(n-k)!},
\qquad 0\le k\le n.
$$
Schreiben $\binom nk$ heißt "$n$ von $k$." Der Bericht $\binom nk=\binom n{n-k}$ folgt der Tatsache, dass die Angabe, wer in die Gruppe eingreift, gleichbedeutend ist mit der Angabe, wer nicht anwesend ist.
:::

:::esempio{titolo="Mitglieder und Rollen"}
Von sieben Kandidaten können $\binom73=35$ dreiköpfige Ausschüsse gebildet werden. Wenn die drei Mitglieder drei verschiedene Rollen erhalten, gibt jeder Ausschuss $3!=6$ Aufgaben. Dies ergibt $35\cdot6=210$ Ergebnisse, der gleiche Wert wie $D_{7,3}$. Die Zuweisung einer Rolle nur an den Vorsitz würde stattdessen $35\cdot3=105$ Ergebnisse liefern.
:::

:::esempio{titolo="Exakte Anzahlen und Mindestzahlen"}
Ein Labor hat fünf Proben vom Typ $A$ und vier Proben vom Typ $B$, die alle voneinander unterscheiden können. Zur Auswahl von vier Proben mit *genau * zwei Typ $A$ werden zwei Gruppen ausgewählt und $\binom52\binom42=10\cdot6=60$ erreicht.

Um sie zu wählen *mindestens* zwei Typen $A$, die möglichen Fälle sind zwei, drei und vier Muster des Typs $A$. Diese Fälle sind unzusammenhängend. Die Gesamtsumme wird
$$
\binom52\binom42+\binom53\binom41+\binom54\binom40
=60+40+5=105.
$$
:::

:::osservazione{titolo="Wann ist der Divisor konstant?"}
Die Division durch $k!$ ist gerechtfertigt, weil jede Gruppe von $k$ verschiedenen Elementen die gleiche Anzahl von Aufträgen hat. Bei wiederholten Symbolen muss diese Eigenschaft überprüft werden. So erzeugen beispielsweise die Buchstaben $A$ und $B$ die Sequenzen $AA,AB,BA,BB$. Wenn die Ordnung ignoriert wird, werden $AB$ und $BA$ zu einem Ergebnis. Die drei ungeordneten Ergebnisse werden entweder durch eine oder zwei Sequenzen dargestellt.
:::

## Ereignisse, Vereinigung und Komplement

:::definizione{#eventi titolo="Ergebnisraum und Ereignisse"}
Der **-Sample-Raum** $\Omega$ ist der Satz von Ergebnissen eines Experiments. Ein **Ereignis** $A$ ist eine Untergruppe von $\Omega$. Das Ereignis tritt auf, wenn das Ergebnis zu $A$ gehört. Wenn $\Omega$ endlich ist und alle seine Ergebnisse die gleiche Wahrscheinlichkeit haben,
$$
P(A)=\frac{|A|}{|\Omega|}.
$$
Wenn die Ergebnisse unterschiedliche Wahrscheinlichkeiten haben, werden die Wahrscheinlichkeiten der einzelnen günstigen Ergebnisse hinzugefügt. Wenn zum Beispiel zwei faire Würfel gewürfelt werden, sind die bestellten Paare ebenso wahrscheinlich. Die Summen von $2$ bis $12$ haben unterschiedliche Wahrscheinlichkeiten, weil sie aus verschiedenen Zahlen von Paaren entstehen.
:::

:::definizione{titolo="Operationen mit Ereignissen"}
Der **Intersektion** $A\cap B$ tritt bei beiden Ereignissen auf. Die **Vereinigung** $A\cup B$ tritt auf, wenn mindestens eine auftritt, auch wenn beide auftreten. Die Ergänzung $A^c$ enthält Ergebnisse, für die $A$ nicht auftreten. Valgono
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B),
\qquad P(A^c)=1-P(A).
$$
Die Kreuzung wird subtrahiert, weil sie einmal mit $A$ und einmal mit $B$ enthalten war. Bei disjunkt-Ereignissen ist die Kreuzung leer, so dass die Formel auf die Summe der Wahrscheinlichkeiten reduziert wird.
:::

:::esempio{titolo="Anmeldungen für zwei Veranstaltungen"}
In einer Klasse von $30$ Schülern nehmen $12$ an einem Chor teil, $14$ an einer Zeitung und $5$ an beiden. Es sei $A$ die Veranstaltung "Beteiligen Sie sich am Chor" und $B$ "Beteiligen Sie sich an der Zeitung." Die Teilnehmer an einer einzigen Tätigkeit gehören zu zwei getrennten Regionen mit $12-5=7$ und $14-5=9$ Schülern.

::venn{tipo="due" universo=1 ambiente="Ω" zone="a,ab,b" elementi="a:7;ab:5;b:9;u:9" titolo="Schülerzahlen in den vier Bereichen. Die Vereinigung umfasst die Gruppen mit 7, 5 und 9 Schülern."}

Für einen Schüler, der nach dem Zufallsprinzip einheitlich gewählt wird, ist die Wahrscheinlichkeit einer mindestens einer Aktivität $\dfrac{12+14-5}{30}=\dfrac{21}{30}$. Die Wahrscheinlichkeit, dass genau einer ist $\dfrac{7+9}{30}=\dfrac{16}{30}$, während neun Studenten nehmen an keiner Aktivität.
:::

## Bedingte Wahrscheinlichkeit und Unabhängigkeit

:::definizione{#condizionata titolo="Bedingte Wahrscheinlichkeit"}
Wenn $B$ bekanntermaßen aufgetreten sind und $P(B)>0$, ist die **Wahrscheinlichkeit von $A$ gegeben $B$**
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
Der Nenner bezieht sich auf die Bevölkerung im Einklang mit den Informationen $B$. Der Zähler zählt den Teil der Bevölkerung, für die $A$ ebenfalls vorkommt. Multiplikation um $P(B)$ gibt die Multiplikationsregel für Ereignisse:
$$
P(A\cap B)=P(B)P(A\mid B).
$$
Die Regel gilt weiterhin, wenn das Ergebnis der ersten Wahl die Wahrscheinlichkeit der zweiten ändert.
:::

:::esempio{titolo="Zweimaliges Ziehen ohne Zurücklegen"}
Eine Tasche enthält vier blaue und drei grüne Zeichen. Für Blau gefolgt von Grün, ist die erste Wahrscheinlichkeit $\dfrac47$. Nach dem Ziehen eines blauen Zeichens bleiben sechs Zeichen, darunter drei grüne. Daher
$$
P(\text{hellblau, dann grün})=\frac47\cdot\frac36=\frac27.
$$
Wenn nur ein Zeichen jeder Farbe erforderlich ist, fügen Sie den Fall von grün gefolgt von blau, mit Wahrscheinlichkeit $\dfrac37\cdot\dfrac46=\dfrac27$. Das Gesamtergebnis beträgt $\dfrac47$.
:::

:::definizione{titolo="Unabhängigkeit"}
Zwei Ereignisse $A$ und $B$ sind **unabhängig** wenn $P(A\cap B)=P(A)P(B)$. Wenn $P(B)>0$, entspricht dies $P(A\mid B)=P(A)$. Da $B$ eintrat, bleibt die Wahrscheinlichkeit von $A$ unverändert. Nach dem Rollen einer $6$ auf der ersten von zwei unabhängigen Rollen einer Messediele bleibt beispielsweise die Wahrscheinlichkeit eines $6$ auf der zweiten $\dfrac16$.
:::

:::attenzione
*Disjunkt* nennt man Ereignisse mit leerer Schnittmenge. *Unabhängig* beschreibt Ereignisse, deren Wahrscheinlichkeit des Schnitts das Produkt ihrer Wahrscheinlichkeiten ist. Auf einer fairen Münze werfen, wenn $A$ Köpfe und $B$ Schwänze ist, hat die Kreuzung Wahrscheinlichkeit $0$, während $P(A)P(B)=\dfrac14$. Diese beiden disjunkt Ereignisse sind abhängig.
:::

## Totale Wahrscheinlichkeit und Satz von Bayes

:::definizione{#bayes titolo="Zerlegung und totale Wahrscheinlichkeit"}
Die Ereignisse $B_1,\ldots,B_m$ bilden eine **Partition**, wenn sie sich trennen und ihre Vereinigung $\Omega$ beträgt. Wenn jede $B_i$ positive Wahrscheinlichkeit hat, kann die Wahrscheinlichkeit jedes Teils von $A$ mit $P(A\mid B_i)$ ausgedrückt werden. Man erhält
$$
P(A)=\sum_{i=1}^{m} P(B_i)P(A\mid B_i).
$$
Jeder Begriff ist die Wahrscheinlichkeit eines kompletten Zweigs. Da die Zweige disjunkt sind, werden die Wahrscheinlichkeiten derer, die mit $A$ enden, hinzugefügt. Das Gewicht einer Gruppe ist ihre Wahrscheinlichkeit in der Bevölkerung. Ein einfacher Durchschnitt der Gruppenwahrscheinlichkeiten ist daher nur dann geeignet, wenn die Gewichte gleich sind, außer bei numerischen Zufällen.
:::

:::esempio{titolo="Zwei Prüfstrecken"}
Die Linie $B_1$ produziert $70\%$ Teile und weist $2\%$ ihrer eigenen Leistung zurück. Die Linie $B_2$ produziert die restlichen $30\%$ und weist $5\%$ ihrer Leistung zurück. $A$ sei das Ereignis, dass ein Teil abgelehnt werde. Erwartete Zählungen pro $1000$ Teile machen die Gewichte explizit.

| Linie | Teile | abgelehnt |
|---|---:|---:|
| $B_1$ | $700$ | $14$ |
| $B_2$ | $300$ | $15$ |
| Insgesamt | $1000$ | $29$ |

Da ein abgelehnter Teil aus einer der beiden Linien, $P(A)=\dfrac{29}{1000}$, stammt. Die Berechnung entspricht der Summe $0{,}70\cdot0{,}02+0{,}30\cdot0{,}05$.
:::

:::teorema{titolo="Satz von Bayes"}
Für die gleiche Partition, wenn $P(A)>0$, **Bayes' Regel** ist
$$
P(B_j\mid A)=
\frac{P(B_j)P(A\mid B_j)}
     {\displaystyle\sum_{i=1}^{m}P(B_i)P(A\mid B_i)}.
$$
Wenden Sie die Definition der bedingten Wahrscheinlichkeit an. Der Zähler ist $P(B_j\cap A)$, was dem Beitrag aus Zweig $B_j$ entspricht. Der Nenner ist die Gesamtwahrscheinlichkeit von $A$. Im Beispiel der Prüfung sind unter den $29$ abgelehnten $15$ der zweiten Geraden. Daher $P(B_2\mid A)=\dfrac{15}{29}$, während $P(A\mid B_2)=\dfrac{5}{100}$.
:::

## Häufigkeiten, Tabellen und Diagramme

:::definizione{#frequenze titolo="Absolute, relative und bedingte Häufigkeiten"}
Eine **absolute Häufigkeit** ist die Anzahl der Beobachtungen, die eine Bedingung erfüllen. Eine relative Häufigkeit teilt diese Zahl durch die Anzahl der Beobachtungen in der betreffenden Gruppe. Eine relative Häufigkeit kann als Bruch, Dezimalstelle oder Prozentsatz geschrieben werden.

Wenn zwei Variablen aufgezeichnet werden, zählt die **Gelenkfrequenz** Beobachtungen mit beiden Werten in einer Zelle. Die Frequenz **marginal** zählt, wer einen bestimmten Wert eines Zeichens hat, unabhängig vom Wert des anderen. Es wird aus einer Zeile oder Spalte insgesamt gelesen. Die relative Häufigkeit **bedingt** wird in der einzigen Zeile oder Spalte berechnet, die durch die Bedingung bestimmt wird. Die Summe für diese Gruppe muss positiv sein.
:::

:::esempio{titolo="Wie lautet der Nenner?"}
Ein Kurs berichtet, wie sich die Schüler registriert haben und ob sie die erste Sitzung besucht haben.

| Anmeldung | Er nahm teil | Nicht beteiligt | Insgesamt |
|---|---:|---:|---:|
| Individuelle | $18$ | $6$ | $24$ |
| Gruppenweise | $12$ | $4$ | $16$ |
| Insgesamt | $30$ | $10$ | $40$ |

Die gemeinsame absolute Häufigkeit der individuellen Anmeldung und Teilnahme ist $18$. Die relative Frequenz der Verbindung ist $\dfrac{18}{40}$. Die relative Häufigkeit der Teilnahme ist $\dfrac{30}{40}$. Unter den einzelnen Registranten ist die relative Häufigkeit der Teilnahme $\dfrac{18}{24}$. Unter den Teilnehmern ist die relative Häufigkeit der individuellen Registrierung $\dfrac{18}{30}$. Eine einzelne Zelle kann daher zu mehreren Antworten beitragen, da sich die Referenzgruppe verändert.
:::

:::osservazione{titolo="Achsen und Einheiten lesen"}
In einem Balkendiagramm mit linearer Skala wird der Wert jeder Kategorie von der Höhe ihres Balkens auf der angegebenen Skala gelesen. Die vertikale Achse kann Zählungen oder Prozentzahlen aufweisen. Gleiche Prozentsätze in Gruppen unterschiedlicher Größen entsprechen unterschiedlichen Zählungen, so dass die Gesamtsumme der Gruppe benötigt wird, um die Zählung wieder zu gewinnen. In einem Tortendiagramm ist der Winkel eines Sektors seine relative Frequenz, multipliziert mit $360^\circ$. Ein Sektor von $54^\circ$ entspricht $\dfrac{54}{360}=\dfrac{3}{20}=15\%$ von dem Gesamtbetrag.
:::

## Lage- und Streuungsmaße

:::definizione{#sintesi-statistica titolo="Mittelwert, Median und Modalwert"}
Für $N>0$ numerische Beobachtungen $x_1,\ldots,x_N$ beträgt das **arithmetische Mittel** $\bar x=\dfrac{x_1+\cdots+x_N}{N}$. Wenn jeder einzelne Wert $v_j$ $f_j$ mal vorkommt, kann der gleiche Mittelwert berechnet werden wie
$$
\bar x=\frac{\sum_j f_jv_j}{\sum_j f_j}.
$$
Um das **median** zu finden, sortieren Sie die Beobachtungen. Für ungerade $N$ die Beobachtung in Position $\dfrac{N+1}{2}$ verwenden. Für selbst $N$ durchschnittlich die Werte in den Positionen $\dfrac N2$ und $\dfrac N2+1$. In einer Frequenztabelle werden die Positionen aus kumulativen Frequenzen gefunden. Eine **moda** ist ein maximales Frequenzniveau. Mehrere Werte können die höchste Frequenz teilen.
:::

:::esempio{titolo="Die mittlere Position in der Tabelle"}
Die Zeiten in Minuten sind $2,2,4,4,4,10$. Von den Werten und ihren Frequenzen,
$$
\bar x=\frac{2\cdot2+4\cdot3+10\cdot1}{6}=\frac{26}{6}=\frac{13}{3}.
$$
Die dritte und vierte Beobachtung sind $4$, also der Median $4$. Der Modus ist auch $4$, da es dreimal auftritt. Wenn $10$ auf $16$ geändert wird, steigt der Mittelwert um $\dfrac66=1$. Der Median bleibt $4$, weil die Reihenfolge der mittleren Beobachtungen unverändert ist.
:::

:::definizione{titolo="Spannweite, Varianz und Standardabweichung"}
Der **Bereich** ist der Unterschied zwischen Maximum und Minimum. Die **deskriptive Varianz** $\sigma^2$ ist das Mittel der quadrierten Abweichungen vom Mittelwert. Die **Standardabweichung** $\sigma$ Es ist seine Quadratwurzel. Für Daten, die nach Einzelwerten gruppiert sind,
$$
\sigma^2=\frac{\sum_j f_j(v_j-\bar x)^2}{\sum_j f_j}
        =\frac{\sum_j f_jv_j^2}{\sum_j f_j}-\bar x^2,
\qquad
\sigma=\sqrt{\sigma^2}.
$$
Die zweite Formel folgt durch Erweiterung des Quadrats und mit $\sum_j f_jv_j=N\bar x$. Werden die Daten in Minuten gemessen, so ist die Varianz in Quadratminuten und die Standardabweichung in Minuten. Wird die korrigierte Probenvarianz explizit angefordert, so ist der Nenner der Summe der Quadratabweichungen $N-1$ für $N\ge2$.
:::

:::esempio{titolo="Gleicher Mittelwert, unterschiedliche Streuung"}
Die Messungen $2,4,6$ und $3,4,5$ haben beide einen Mittelwert von $4$. Die Reichweiten sind $4$ bzw. $2$. Ihre beschreibenden Abweichungen sind $\dfrac{4+0+4}{3}=\dfrac83$ und $\dfrac{1+0+1}{3}=\dfrac23$. Im ersten Datensatz liegen die Werte weiter vom Zentrum entfernt, so dass die Standardabweichung größer ist.
:::

:::osservazione{titolo="Aggregierte Daten und Skalenwechsel"}
Um Gruppen von den Größen $n_1,n_2$ und bedeutet $\bar x_1,\bar x_2$ zu kombinieren, sind die Summen ihrer Werte $n_1\bar x_1$ und $n_2\bar x_2$. Das kombinierte Mittel beträgt daher $\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$. Die Gewichte sind die Gruppengrößen.

Die gleiche Konstante zu jeder Messung hinzu addiert, verschiebt den Mittelwert um die gleiche Menge. Die Abweichungen vom Mittelwert bleiben gleich, so dass die Varianz und die Standardabweichung unverändert bleiben. Jede Beobachtung mit $a$ zu multiplizieren, vervielfacht jede Abweichung mit $a$. Die Varianz wird also mit $a^2$ multipliziert und die Standardabweichung mit $|a|$.
:::
