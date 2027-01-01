---
titolo: "Zahlenfolgen und Zahlenreihen"
sommario: "Folgenregeln in Eignungstests anhand von Differenzen, Quotienten, verschachtelten Folgen, Quadraten, dritten Potenzen und Fibonacci-Zahlen erkennen. Wir bestimmen allgemeine Glieder und Summen arithmetischer und geometrischer Folgen und lösen Aufgaben zu Buchstabenreihen und Tabellen mit fehlenden Zahlen."
---

## Folgen und Bildungsgesetze

:::definizione{#successione titolo="Folge"}
Eine **Folge** ist eine geordnete Liste von Zahlen, den sogenannten **Folgengliedern**. Jedes Glied hat eine bestimmte Position. Das erste Glied bezeichnet man mit $a_1$, das zweite mit $a_2$ und allgemein das Glied an der Stelle $n$ mit $a_n$. In der Folge
$$
2,\ 5,\ 8,\ 11,\ 14,\ \dots
$$
Wir haben $a_1 = 2$, $a_3 = 8$ und $a_5 = 14$. Die Punkte bedeuten, dass die Liste nach derselben Regel weitergeht. Bei Eignungstests wird eine solche Liste oft als **Nummernreihe** bezeichnet, und die Frage fragt nach dem nächsten Term oder einem fehlenden Term irgendwo in der Liste.
:::

:::definizione{#regola-di-formazione titolo="Bildungsgesetz"}
Die **Regel** für eine Folge ist die Operation, die jeden Term aus den vorhergehenden Termen oder aus seiner Position $n$ gibt. Die Folge $2, 5, 8, 11, \dots$ kann auf zwei Arten beschrieben werden.

- Jeder Term ist der vorherige plus $3$, das heißt $a_{n+1} = a_n + 3$ mit $a_1 = 2$. Dies wird als **rekursive Form** bezeichnet.
- Die Stelle $n$ ist $a_n = 3n - 1$; z. B. $a_4 = 3 \cdot 4 - 1 = 11$. Diese Schrift wird **Allgemeiner Begriff** genannt.

Die rekursive Form gibt den Glied nach den bereits aufgeführten an. Das allgemeine Glied gibt einen Glied viel weiter entlang, ohne die vorhergehenden, wie in $a_{50} = 3 \cdot 50 - 1 = 149$.
:::

:::osservazione{#ordine-dei-controlli titolo="Wie man das Bildungsgesetz findet"}
Die Regeln, die bei Multiple-Antwortoption-Fragen verwendet werden, können mit einer Reihe von Überprüfungen identifiziert werden, beginnend mit der einfachsten.

- Wenn die Terme in einem regulären Tempo steigen oder sinken, finden Sie die Unterschiede zwischen den aufeinander folgenden Termen.
- Wenn die Glieder immer schneller steigen, finden Sie ihre Verhältnisse oder vergleichen Sie sie mit Quadraten und Würfeln.
- Wenn die Terme steigen und ohne ein reguläres Muster fallen, trennen Sie die Terme in ungeraden Positionen von denen in gleichmäßigen Positionen.
- Wenn diese Kontrollen keine Regel enthalten, prüfen Sie, ob jeder Term die Summe der beiden vorhergehenden oder ob zwei Operationen abwechselnd sind.

Eine Regel ist nur zulässig, wenn sie für *alle* Datendaten gilt. In der Folge $1, 2, 4, 7, 11$ gilt die Regel "jedes Wort ist doppelt so hoch wie das Vorwort" für die ersten drei Glieder und nicht für das vierte, während die Unterschiede $1, 2, 3, 4$ eine Regel geben, die für alle gilt, und der nächste Glied ist $11 + 5 = 16$.
:::

## Differenzen und Quotienten

:::definizione{#differenze titolo="Differenzen aufeinanderfolgender Glieder"}
Die **Differential** zwischen zwei aufeinander folgenden Gliedern ist $a_{n+1} - a_n$, d.h. die Menge, die zu einer Frist hinzugefügt wird, um die nächste zu erhalten. Schreibe es unter das Paar von Gliedern, auf das es sich bezieht:
$$
\begin{array}{ccccccc}
7 & & 11 & & 15 & & 19 \\
& +4 & & +4 & & +4 &
\end{array}
$$
In der Folge $7, 11, 15, 19, \dots$ sind alle Unterschiede $4$, also ist der nächste Term $19 + 4 = 23$. In der Folge $50, 43, 36, 29, \dots$ sind alle Unterschiede $-7$, also ist der nächste Term $29 - 7 = 22$.
:::

:::teorema{#differenze-seconde titolo="Differenzen der Differenzen"}
Sind die Unterschiede nicht alle gleich, so werden die Unterschiede, die als **Unterschiede** bezeichnet werden, in einer dritten Zeile berechnet. Sind die zweiten Unterschiede konstant, verlängert sich die Reihenfolge um die letzte Zeile. In der Folge $2, 5, 10, 17, 26, \dots$ erhält man das Schema
$$
\begin{array}{ccccccccc}
2 & & 5 & & 10 & & 17 & & 26 \\
& 3 & & 5 & & 7 & & 9 & \\
& & 2 & & 2 & & 2 & &
\end{array}
$$
Der nächste Unterschied ist also $9 + 2 = 11$ und der nächste Glied ist $26 + 11 = 37$. Dies funktioniert, weil jeder Term der vorherige Term plus der entsprechende Unterschied ist und jeder Unterschied der vorherige Unterschied plus $2$. Als Prüfer sind die Glieder die Zahlen $n^2 + 1$ und tatsächlich $6^2 + 1 = 37$.

::grafico{f="x^2+1" punti="1,2,pieno;2,5,pieno;3,10,pieno;4,17,pieno;5,26,pieno;6,37,vuoto" xmin=-1 xmax=7 ymin=-5 ymax=40 nomi="n,aₙ" titolo="Die Glieder $2, 5, 10, 17, 26$ und das nächste Glied $37$ (offener Punkt) liegen auf der Kurve $y = x^2 + 1$"}

:::

:::esempio{titolo="Differenzen mit eigenem Bildungsgesetz"}
Die Unterschiede können eine andere Art von Folge bilden. In der Folge $3, 4, 6, 10, 18, \dots$ sind die Unterschiede jeweils $1, 2, 4, 8$, jeweils doppelt so groß wie die vorhergehende Differenz. Der nächste Unterschied ist daher $16$, und der nächste Term ist $18 + 16 = 34$.
:::

:::definizione{#rapporti titolo="Quotienten aufeinanderfolgender Glieder"}
Wenn der frühere Glied nicht null ist, beträgt der **-Verhältnis** zwischen zwei aufeinander folgenden Gliedern $\dfrac{a_{n+1}}{a_n}$, d. h. die Zahl, für die eine Frist multipliziert wird, um die nächste zu erhalten. Sind alle Berichte gleich, so ist jedes Glied der frühere, multipliziert mit der gleichen Zahl. In der Folge $3, 6, 12, 24, \dots$ ist jedes Glied doppelt so hoch wie der vorherige, also ist der nächste Glied $48$. In der Folge $400, 200, 100, 50, \dots$ ist das Verhältnis $\dfrac{1}{2}$, also ist der nächste Glied $25$. Bei diesen Folgen sind die Unterschiede nicht konstant, denn jede ist doppelt so groß wie die Hälfte der vorherigen, und die Regel liegt dann bei den Beziehungen.

::grafico{f="400*(1/2)^(x-1)" punti="1,400,pieno;2,200,pieno;3,100,pieno;4,50,pieno;5,25,vuoto" xmin=-1 xmax=6 ymin=-50 ymax=450 nomi="n,aₙ" titolo="Bei einem Quotienten von $\dfrac{1}{2}$ ist jedes Glied halb so groß wie sein Vorgänger. Auf $400, 200, 100, 50$ folgt $25$ (offener Punkt)"}

:::

## Gemischte Rechenoperationen und verschachtelte Folgen

:::definizione{#operazioni-miste titolo="Folgen mit gemischten Rechenoperationen"}
In einer Folge mit **gemischten Operationen** wird jedes Glied aus dem vorhergehenden mit zwei Operationen, die immer in derselben Reihenfolge oder abwechselnd ausgeführt werden, gewonnen.

- In der Folge $2, 5, 11, 23, 47, \dots$ ist jeder Term doppelt so hoch wie der vorhergehende Term plus $1$, seit $2 \cdot 2 + 1 = 5$, $5 \cdot 2 + 1 = 11$ und $11 \cdot 2 + 1 = 23$. Das nächste Glied ist $47 \cdot 2 + 1 = 95$.
- In der Folge $4, 8, 5, 10, 7, 14, \dots$ werden die Operationen "multiplizieren durch $2$" und "Subtrahieren $3$" abwechselnd. Das Glied $14$ wird durch Multiplikation erhalten, so dass der nächste Glied durch Subtraktion erhalten wird und $14 - 3 = 11$ entspricht.

In der ersten Folge sind die Beziehungen zwischen aufeinander folgenden Terminen etwa $2{,}5$, $2{,}2$, $2{,}09$ und $2{,}04$ wert, so dass sie nahe $2$ liegen, ohne $2$ zu sein. Eine solche Entwicklung zeigt eine Multiplikation mit $2$ und eine Addition.
:::

:::definizione{#successioni-intrecciate titolo="Abwechselnde oder verschachtelte Folgen"}
Eine Folge ist **interleaved**, wenn die ungeraden Positions-Glieder $a_1, a_3, a_5, \dots$ und die Gleichstellungs-Glieder $a_2, a_4, a_6, \dots$ zwei unterschiedliche Folgen bilden, jeweils mit ihrer eigenen Regel. Ein Hinweis ist, dass die Glieder steigen und fallen ohne ein reguläres Muster. In der Reihenfolge
$$
3,\ 20,\ 6,\ 17,\ 9,\ 14,\ 12,\ \dots
$$
Die ungeraden Positions-Bedingungen sind $3, 6, 9, 12$ und steigen um $3$, während die Gleichstellungs-Bedingungen $20, 17, 14$ und $3$ betragen. Der nächste Term ist in achter Position, eine gerade Position, so dass er die zweite Folge fortsetzt und $14 - 3 = 11$ entspricht.

::grafico{punti="1,3,pieno;3,6,pieno;5,9,pieno;7,12,pieno;2,20,pieno;4,17,pieno;6,14,pieno;8,11,vuoto" linee="1,3 3,6 5,9 7,12;2,20 4,17 6,14 8,11" xmin=-1 xmax=9 ymin=-2 ymax=22 nomi="n,aₙ" titolo="In der Folge $3, 20, 6, 17, 9, 14, 12$ wachsen die Glieder an ungeraden Stellen um $3$ und fallen an geraden Stellen um $3$. Das achte Glied $14 - 3 = 11$ ist der offene Punkt"}

:::

:::osservazione{#segni-alterni titolo="Folgen mit wechselnden Vorzeichen"}
Eine Folge hat **alternierende Zeichen**, wenn ihre Glieder abwechselnd positiv und negativ sind, wie in $1, -2, 4, -8, 16, \dots$. Hier ist jeder Term das vorhergehende Glied multipliziert mit $-2$, also ist der nächste Term $16 \cdot (-2) = -32$. Ein negatives Verhältnis erzeugt immer eine Zeichenänderung bei jedem Schritt, weil das Multiplizieren einer Zahl mit einer negativen Zahl ihr Zeichen umgekehrt.
:::

## Quadratzahlen, Kubikzahlen und Fibonacci-Folge

:::definizione{#quadrati-e-cubi titolo="Quadrat- und Kubikzahlen"}
Die **perfekten Quadrate**sind die Zahlen $n^2$ und die**perfekten Würfel** sind die Zahlen $n^3$, wo $n$ eine natürliche Zahl ist. Die ersten sind
$$
\begin{aligned}
&n^2 :\quad 1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64,\ 81,\ 100,\ \dots \\[6pt]
&n^3 :\quad 1,\ 8,\ 27,\ 64,\ 125,\ 216,\ 343,\ \dots
\end{aligned}
$$
Viele Folgen bei Eignungstests sind kleine Variationen dieser Zahlen. In der Folge $0, 3, 8, 15, 24, \dots$ ist jedes Glied ein Quadrat minus $1$, das heißt, $a_n = n^2 - 1$, und der nächste Glied ist $36 - 1 = 35$. In der Folge $2, 9, 28, 65, \dots$ ist jeder Term ein Würfel plus $1$, das heißt, $a_n = n^3 + 1$, und der nächste Term ist $125 + 1 = 126$. Die ersten Quadrate und Würfel auswendig kennen macht diese Regeln erkennbar, ohne Unterschiede zu berechnen.
:::

:::osservazione{#quadrati-e-dispari titolo="Differenzen aufeinanderfolgender Quadratzahlen"}
Die Unterschiede zwischen den aufeinanderfolgenden Quadraten sind die ungeraden Zahlen $3, 5, 7, 9, \dots$, weil $(n + 1)^2 - n^2 = 2n + 1$. Die Abbildung zeigt, warum. Um von einem Quadrat der Seite $n$ zu einer der Seite $n + 1$ zu gehen, fügen Sie eine L-förmige Schicht aus $n$ Punkten vertikal, $n$ horizontal und eine an der Ecke, für insgesamt $2n + 1$ Punkten. Folglich hat die Reihenfolge der Quadrate konstante zweite Unterschiede gleich $2$.

::grafico{assi=0 uguale=1 xmin=0 xmax=5.4 ymin=0 ymax=5.4 punti="1,1,pieno,1;2,2,pieno,3;3,3,pieno,5;4,4,pieno,7;1,2;1,3;1,4;2,1;2,3;2,4;3,1;3,2;3,4;4,1;4,2;4,3" linee="1.5,0.5 1.5,1.5 0.5,1.5;2.5,0.5 2.5,2.5 0.5,2.5;3.5,0.5 3.5,3.5 0.5,3.5;0.5,0.5 4.5,0.5 4.5,4.5 0.5,4.5 0.5,0.5" titolo="Die $16$ Punkte des Quadrats mit Seitenlänge $4$ sind in Winkel aus $1$, $3$, $5$ und $7$ Punkten aufgeteilt. Neben jeder Ecke steht die zugehörige Punktzahl. Es gilt $1 + 3 + 5 + 7 = 4^2$"}

:::

:::definizione{#fibonacci titolo="Fibonacci-Folge"}
In der **Fibonacci-Folge** sind die ersten beiden Glieder gleich $1$ und jeder weitere Term die Summe der beiden vorhergehenden:
$$
a_1 = a_2 = 1,
\qquad
a_{n+2} = a_{n+1} + a_n .
$$
Die ersten Terme sind $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \dots$, seit $2 = 1 + 1$, $3 = 1 + 2$ und $5 = 2 + 3$. Bei Eignungstests kann die gleiche Regel ab zwei beliebigen Zahlen angewendet werden. In der Folge $2, 5, 7, 12, 19, 31, \dots$ ist jeder Term die Summe der beiden vorhergehenden, also ist der nächste Term $19 + 31 = 50$. Die Unterschiede zeigen diese Art von Folge, weil sie, beginnend mit dem zweiten Eintrag in der Liste der ersten Unterschiede, die Glieder der ursprünglichen Folge entsprechen. Für $2, 5, 7, 12, 19, 31$ sind die Unterschiede tatsächlich $3, 2, 5, 7, 12$.

::grafico{punti="1,1,pieno;2,1,pieno;3,2,pieno;4,3,pieno;5,5,pieno;6,8,pieno;7,13,pieno;8,21,pieno" segmenti="1,0,1,1;2,0,2,1;3,0,3,2;4,0,4,3;5,0,5,5;6,0,6,8;7,0,7,13;8,0,8,21" xmin=-1 xmax=10 ymin=-3 ymax=24 nomi="n,aₙ" titolo="Die ersten acht Glieder der Fibonacci-Folge. Jede Höhe ist die Summe der beiden vorherigen, etwa $8 = 3 + 5$ und $13 = 5 + 8$"}

:::

## Arithmetische Folgen

:::definizione{#progressione-aritmetica titolo="Arithmetische Folge"}
Eine **Arithmetische Progression**ist eine Folge, bei der die Differenz zwischen jedem Glied und dem vorhergehenden immer dieselbe Zahl ist wie die Zahl $d$, die**Rionio** genannt wird. Um den Term an Position $n$ zu erreichen, beginnen Sie bei $a_1$ und fügen Sie $d$ insgesamt $n - 1$ Mal hinzu, so dass der **allgemeine Begriff** ist
$$
a_n = a_1 + (n - 1)\, d .
$$
In der Progression $5, 9, 13, 17, \dots$ es gilt $a_1 = 5$ und $d = 4$, also $a_{30} = 5 + 29 \cdot 4 = 121$. Der Faktor $n - 1$ Zählt die Passagen von einem Glied zum nächsten: von der ersten bis zum zweiten Glied gibt es eine Passage, von der ersten bis zum dreißigsten $29$.

::grafico{f="4*x+1+0*sqrt(x)" punti="1,5,pieno;2,9,pieno;3,13,pieno;4,17,pieno;5,21,pieno" segmenti="1,5,2,5;2,5,2,9" xmin=-1 xmax=7 ymin=-3 ymax=27 nomi="n,aₙ" legenda="a_n = 4n + 1" titolo="Die Glieder der Folge $5, 9, 13, 17, 21$ liegen auf einer Geraden. Bei jedem Schritt um $1$ nach rechts steigt der Wert um $d = 4$"}

:::

:::esempio{#ragione-da-due-termini titolo="Differenz oder Quotient aus zwei bekannten Gliedern"}
Wenn zwei Glieder einer arithmetischen Folge bekannt sind, ist die gemeinsame Differenz ihre Differenz geteilt durch die Anzahl der Schritte zwischen ihren Positionen. Wenn $a_3 = 11$ und $a_8 = 26$, gibt es $8 - 3 = 5$ Schritte von der dritten zur achten, so
$$
d = \frac{26 - 11}{5} = 3,
\qquad
a_1 = a_3 - 2d = 11 - 6 = 5 .
$$
Angesichts der gemeinsamen Differenz und der ersten Bezeichnung kann jeder andere Glied berechnet werden, wie in $a_{20} = 5 + 19 \cdot 3 = 62$.
:::

::::teorema{#somma-aritmetica titolo="Summe der Glieder einer arithmetischen Folge"}
Die Summe der ersten $n$ Glieder einer arithmetischen Progression ist
$$
S_n = \frac{(a_1 + a_n) \cdot n}{2},
$$
Das heißt, die Anzahl der Terme mal der Durchschnitt der ersten und letzten. Wenn der gemeinsame Unterschied ungleich Null ist, kann die Anzahl der Terme aus dem allgemeinen Glied als $n = \dfrac{a_n - a_1}{d} + 1$ gefunden werden. In einer konstanten Reihenfolge bestimmen die ersten und letzten Werte allein nicht, wie viele Glieder es gibt. Die ungeraden Zahlen von $1$ bis $49$ also Zahl $\dfrac{48}{2} + 1 = 25$, und ihre Summe ist
$$
S_{25} = \frac{(1 + 49) \cdot 25}{2} = 625 .
$$

:::dimostrazione
Man schreibt die Summe zweimal, die zweite in umgekehrter Reihenfolge, und addiert die intrantierten Glieder. Das erste Glied mit dem letzten, der zweite mit dem vorletzten und so weiter geben immer $a_1 + a_n$, weil die Änderung von einer Spalte in die nächste der erste addiert um $d$ und der zweite um $d$. Die Spalten sind $n$, also $2 S_n = (a_1 + a_n) \cdot n$.
:::
::::

:::teorema{#somma-primi-naturali titolo="Summe der ersten natürlichen Zahlen"}
Die Summe der natürlichen Zahlen von $1$ bis $n$ ist
$$
1 + 2 + 3 + \dots + n = \frac{n\,(n + 1)}{2} .
$$
Dies ist die Summe der arithmetischen Folge mit $a_1 = 1$ und $a_n = n$. Die Abbildung zeigt, warum für $n = 5$. Zwei identische Treppen von $1 + 2 + 3 + 4 + 5$ kleinen Quadraten, eine schattiert und die andere auf den Kopf gedreht, bilden ein Rechteck von $5 \cdot 6 = 30$ kleinen Quadraten, so dass eine Treppe enthält $15$. Ebenso ergibt die Summe der Zahlen von $1$ bis $100$ $\dfrac{100 \cdot 101}{2} = 5050$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=5.5 ymin=-0.5 ymax=6.5 poligoni="0,0 5,0 5,5 4,5 4,4 3,4 3,3 2,3 2,2 1,2 1,1 0,1" linee="0,0 5,0 5,6 0,6 0,0;1,0 1,6;2,0 2,6;3,0 3,6;4,0 4,6;0,1 5,1;0,2 5,2;0,3 5,3;0,4 5,4;0,5 5,5" titolo="Die farbige Treppe enthält $1 + 2 + 3 + 4 + 5$ Kästchen. Zusammen mit einer umgedrehten Kopie bildet sie ein Rechteck aus $5 \cdot 6 = 30$ Kästchen. Daraus folgt $1 + 2 + 3 + 4 + 5 = \dfrac{5 \cdot 6}{2} = 15$"}

:::

:::esempio{titolo="Sitzplätze eines Theaters"}
Ein Theater hat $20$ Reihen. Die erste Reihe hat $12$ Sitze, und jede Reihe hat $2$ mehr Sitze als die davor. Die Sitzanzahl bildet daher eine arithmetische Reihenfolge mit $a_1 = 12$ und $d = 2$. Die letzte Reihe hat $a_{20} = 12 + 19 \cdot 2 = 50$ Sitze, und die Gesamtzahl der Sitze ist
$$
S_{20} = \frac{(12 + 50) \cdot 20}{2} = 620 .
$$
:::

## Geometrische Folgen

:::definizione{#progressione-geometrica titolo="Geometrische Folge"}
Eine **geometrische Folge** ist eine Folge von Zahlen, die nicht von Null sind, wobei das Verhältnis zwischen jedem Glied und dem vorhergehenden immer dieselbe Zahl ist $q$, Spruch **Folgendifferenz oder Quotient**. Um den Glied an Position $n$ zu erreichen, multiplizieren $a_1$ mit $q$ insgesamt $n - 1$ Mal, so dass der allgemeine Glied ist
$$
a_n = a_1 \cdot q^{\,n - 1} .
$$
In der Progression $3, 6, 12, 24, \dots$ es gilt $a_1 = 3$ und $q = 2$, also $a_8 = 3 \cdot 2^7 = 3 \cdot 128 = 384$. Wenn $a_1 > 0$ und $q > 1$, die Glieder wachsen immer schneller, wie die Abbildung zeigt; wenn $a_1 > 0$ und $0 < q < 1$, die Glieder sinken und nähern sich Null.

::grafico{f="3*2^(x-1)+0*sqrt(x)" punti="1,3,pieno;2,6,pieno;3,12,pieno;4,24,pieno;5,48,pieno" xmin=-1 xmax=6 ymin=-6 ymax=54 nomi="n,aₙ" legenda="a_n = 3 \cdot 2^{n-1}" titolo="Glieder der geometrischen Folge $3, 6, 12, 24, 48$ mit Quotienten $q = 2$. Jedes Glied ist doppelt so groß wie sein Vorgänger. Daher werden die Zuwächse immer größer"}

:::

:::attenzione
Der Exponent im allgemeinen Glied ist $n - 1$, *nicht* $n$. In der Folge $3, 6, 12, 24, \dots$ haben wir $a_4 = 3 \cdot 2^3 = 24$, während $3 \cdot 2^4 = 48$ das fünfte Glied ist. Der Exponent $n$ gibt den Glied nach dem gewünschten an, und dieser Wert erscheint oft unter den falschen Antworten.
:::

:::teorema{#somma-geometrica titolo="Summe der Glieder einer geometrischen Folge"}
Wenn $q \neq 1$, die Summe der ersten $n$ Glieder einer geometrischen Progression ist
$$
S_n = a_1 \cdot \frac{q^{\,n} - 1}{q - 1} .
$$
Die Formel wird durch den Vergleich von $S_n$ mit $q\,S_n$ gewonnen. Die beiden Beträge haben alle Glieder gemeinsam, außer $a_1$, die nur in $S_n$, und $a_1 q^{\,n}$ erscheint, die nur in $q\,S_n$; dann $q\,S_n - S_n = a_1 q^{\,n} - a_1$, und teilen Sie durch $q - 1$ erhalten Sie die Formel. Die Summe $3 + 6 + 12 + 24 + 48$ beträgt $a_1 = 3$, $q = 2$ und $n = 5$
$$
S_5 = 3 \cdot \frac{2^5 - 1}{2 - 1} = 3 \cdot 31 = 93 .
$$
Wenn $q = 1$, alle Glieder gleich $a_1$ und die Summe gleich $n \cdot a_1$.
:::

:::esempio{titolo="Eine kettenartig weitergeleitete Nachricht"}
Am ersten Tag erreicht eine Mitteilung $4$ Mitarbeiter in einem Unternehmen. Jeder, der es am Tag davor erhielt, leitet es jeden Tag danach an $3$ Mitarbeiter weiter, die es noch nicht erhalten haben. Die Anzahl der neuen Empfänger bildet jeden Tag eine geometrische Folge mit $a_1 = 4$ und $q = 3$, nämlich $4, 12, 36, 108$. Nach vier Tagen hat die Bekanntmachung insgesamt
$$
S_4 = 4 \cdot \frac{3^4 - 1}{3 - 1} = 4 \cdot \frac{80}{2} = 160 \text{ Beschäftigte} .
$$
:::

## Folgen aus Buchstaben und Zahlen

:::definizione{#posizione-delle-lettere titolo="Position der Buchstaben im Alphabet"}
In Buchstabenfolgen, ersetzen Sie jeden Buchstaben durch seine Position im Alphabet, um eine Folge von Zahlen zu erhalten. Die Frage gibt an, welches Alphabet zu verwenden ist.

- Das **italienische Alphabet** hat $21$ Buchstaben, in den in der Tabelle angegebenen Positionen.
- Die **englisches Alphabet** ha $26$ Briefe, weil es auch J, K, W, X und Y enthält. Die Positionen entsprechen den italienischen bis zur I, die der neunte Buchstabe ist; dann folgen J $= 10$, K $= 11$, L $= 12$, und die Z nimmt Platz $26$ ein.

$$
\begin{array}{ccccccc}
\text{A} & \text{B} & \text{C} & \text{D} & \text{E} & \text{F} & \text{G} \\
1 & 2 & 3 & 4 & 5 & 6 & 7 \\[8pt]
\text{H} & \text{I} & \text{L} & \text{M} & \text{N} & \text{O} & \text{P} \\
8 & 9 & 10 & 11 & 12 & 13 & 14 \\[8pt]
\text{Q} & \text{R} & \text{S} & \text{T} & \text{U} & \text{V} & \text{Z} \\
15 & 16 & 17 & 18 & 19 & 20 & 21
\end{array}
$$

Nach dem letzten Brief, starten Sie wieder mit dem ersten. Im italienischen Alphabet ist der Buchstabe drei Stellen nach U daher A, weil U von V, dann Z gefolgt wird, und dann A wieder.
:::

:::esempio{#serie-di-lettere titolo="Buchstabenfolge"}
Im italienischen Alphabet entspricht die Folge B, E, H, M,... den Zahlen $2, 5, 8, 11$, die um $3$ zunehmen. Der nächste Ausdruck ist $14$, der nächste Buchstabe ist also P.

Die Wahl des Alphabets ändert die Antwort. Die Serie C, F, I,... entspricht den Nummern $3, 6, 9$ in beiden Alphabeten, und der nächste Glied ist $12$. Im italienischen Alphabet wird Platz $12$ von N besetzt, im englischen Alphabet von L.
:::

:::definizione{#serie-alfanumeriche titolo="Gemischte Folgen aus Buchstaben und Zahlen"}
In einer **gemischten Folge** besteht jedes Element aus einem Buchstaben und einer Zahl, oder Buchstaben und Zahlen wechseln sich ab. Die beiden Teile folgen in der Regel getrennten Regeln, die jeweils einzeln identifiziert werden können. Mit dem italienischen Alphabet, in der Reihenfolge
$$
\text{A}2,\ \ \text{C}4,\ \ \text{E}8,\ \ \text{G}16,\ \dots
$$
die Buchstaben vorziehen zwei Plätze und die Zahlen verdoppeln. So ist der nächste Buchstabe nach G in der Folge I, und die nächste Zahl ist $32$, was I32 als nächstes Element. In anderen Folgen hängt die Zahl vom Buchstaben ab, wie in A1, C3, E5, wo die Zahl die Position des Buchstabens ist.
:::

## Tabellen und Figuren mit einer fehlenden Zahl

:::definizione{#tabelle-numeriche titolo="Tabellen mit einer fehlenden Zahl"}
In einer **Tabelle mit der fehlenden Zahl** werden die Zahlen jeder Zeile oder Spalte durch dieselbe Regel gebunden, und die fehlende Zahl wird durch Anwendung der Regel auf die Zeile oder Spalte, die sie enthält, festgelegt. Die Regel wird aus einer vollständigen Zeile abgeleitet und auf den anderen vollständigen Zeilen überprüft. In der Tabelle
$$
\begin{array}{|c|c|c|}
\hline
3 & 5 & 16 \\ \hline
4 & 2 & 9 \\ \hline
7 & 2 & ? \\ \hline
\end{array}
$$
Die dritte Nummer jeder Zeile ist das Produkt der ersten beiden plus $1$, tatsächlich $3 \cdot 5 + 1 = 16$ und $4 \cdot 2 + 1 = 9$. Die fehlende Zahl ist also $7 \cdot 2 + 1 = 15$. Die Regeln der Tabellen in Quizen kombinieren in der Regel Summen, Produkte und Unterschiede der Zeilenzahlen; wenn die Zeilen keine Regel geben, werden die Spalten untersucht.
:::

:::definizione{#figure-numeriche titolo="Figuren mit einer fehlenden Zahl"}
In den **Abbildungen mit der fehlenden Zahl** werden einige Zahlen in den Ecken oder in den Bereichen einer Abbildung angeordnet, und eine Zahl, in der Regel in der Mitte, wird von den anderen durch eine Regel, die für alle Figuren der Serie gilt. In der Abbildung ist die Zahl in der Mitte jedes Dreiecks die Summe der beiden Zahlen an der Basis, multipliziert mit der Zahl an der Spitze. Im ersten Dreieck $(2 + 4) \cdot 3 = 18$ und im zweiten Teil $(5 + 1) \cdot 2 = 12$, also im dritten Dreieck ist die fehlende Zahl $(3 + 6) \cdot 4 = 36$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=15 ymin=-1 ymax=4 linee="0,0 4,0 2,3 0,0;5,0 9,0 7,3 5,0;10,0 14,0 12,3 10,0" etichette="1.85,3.25,3;-0.45,-0.55,2;3.95,-0.55,4;1.65,0.9,18;6.85,3.25,2;4.55,-0.55,5;8.95,-0.55,1;6.65,0.9,12;11.85,3.25,4;9.55,-0.55,3;13.95,-0.55,6;11.85,0.9,?" titolo="In jedem Dreieck ist die mittlere Zahl die Summe der beiden unteren Zahlen mal der oberen Zahl. An die Stelle des Fragezeichens gehört daher $(3 + 6) \cdot 4 = 36$"}

:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Das Bildungsgesetz schnell erkennen"}
Drei Beobachtungen helfen, die Regel schneller auf Zeittests zu identifizieren.

- **Die Entwicklung der Glieder**: Wenn die Glieder in ähnlichen Mengen wachsen, ist die Regel fast immer eine Summe, und man betrachtet die Unterschiede; wenn sie in immer größeren Mengen wachsen, dann sehen Sie sich die Verhältnisse, Quadrate und Würfel an.
- **Testen der Auswahl**: Legen Sie jede Wahl am Ende der Reihenfolge und überprüfen Sie, welches Muster in den Unterschieden oder Verhältnissen angegeben wird. Für die Folge $2, 6, 12, 20, \dots$ mit den Wahlmöglichkeiten $28$ und $30$ werden die Unterschiede $4, 6, 8, 8$ oder $4, 6, 8, 10$, so dass die Antwort $30$ ist.
- **Interleaved Folgen**: Wenn die Terme steigen und fallen, trennen Sie die Gleichstellungsbegriffe von den ungeraden Positionen, bevor Sie Unterschiede berechnen.
:::

:::osservazione{#calcoli-rapidi titolo="Schnellrechnen mit arithmetischen und geometrischen Folgen"}
Einige Beobachtungen verkürzen die Berechnungen mit arithmetischen und geometrischen Folgen und helfen Fehler beim Zählen von Gliedern zu erkennen.

- **Anzahl der Fristen**: ganze Zahlen von $15$ zu $40$ sind $40 - 15 + 1 = 26$, weil beide Extreme zählen. Der Wert $25$, der einen Endpunkt auslässt, erscheint oft unter den Wahlmöglichkeiten.
- **Somma mit Grund $2$**: In geometrischer Progression mit $q = 2$ ist die Summe der ersten Wörter doppelt so hoch wie das letzte abzüglich das erste, weil $a_1 \cdot (2^n - 1) = 2 \cdot a_1 2^{\,n-1} - a_1$. Tatsächlich gilt $3 + 6 + 12 + 24 + 48 = 2 \cdot 48 - 3 = 93$.
- **Summe der ersten ungeraden Zahlen**: Die Summe der ersten $n$ ungeraden Zahlen beträgt $n^2$, da die Summe der arithmetischen Progression $\dfrac{(1 + 2n - 1) \cdot n}{2} = n^2$ beträgt. Die Summe $1 + 3 + 5 + \dots + 49$ enthält $25$ Glieder, also entspricht sie $25^2 = 625$.
:::
