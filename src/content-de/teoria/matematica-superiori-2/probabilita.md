---
titolo: "Grundlagen der Wahrscheinlichkeitsrechnung"
sommario: "Laplace-Modelle, Ereignisse, Abzählen mit Bäumen und Tabellen, bedingte Wahrscheinlichkeit und Auswertung beobachteter Häufigkeiten."
---

## Zufallsexperiment, Ergebnisse und Ereignisse

:::definizione{#eventi titolo="Ergebnisraum und Wahl der erfassten Merkmale"}
Ein **Zufallsexperiment** ist ein Versuch, dessen Ergebnis man vorher nicht kennt. Beispiele sind das Werfen eines Würfels und das Ziehen einer Kugel aus einer Urne. Jeder mögliche Ausgang heißt **Ergebnis**.

Der **-Sample-Raum** ist der Satz aller möglichen Ergebnisse und wird mit $\Omega$, dem griechischen Hauptbuchstaben Omega bezeichnet. Für einen Tod, $\Omega=\{1,2,3,4,5,6\}$.

Ein **Ereignis** ist eine Teilmenge von $\Omega$, d.h. eine Gruppe von Ergebnissen, und wird $E\subseteq\Omega$ geschrieben (das Symbol $\subseteq$ wird gelesen "ist in enthalten"). Das Ereignis $E$ tritt auf, wenn das erzielte Ergebnis $E$ entspricht. Mit einem Würfel, "eine gerade Zahl kommt herauf" ist das Ereignis $E=\{2,4,6\}$, und es tritt auf, wenn $4$ kommt.

Zwei Ereignisse sind etwas Besonderes.

- Die leere Menge $\varnothing$, der keine Ergebnisse enthält, ist das **unmögliche Ereignis**.
- Das Ganze von $\Omega$ ist das **bestimmte Ereignis**, denn jedes Ergebnis gehört dazu.

Die Ergebnisse hängen davon ab, was wir aufnehmen möchten. Wenn eine Münze zweimal geworfen wird, können wir die Reihenfolge der Würfe behalten. Mit $T$ pro Kopf und $C$ pro Kreuz ist der Raum $\{TT,TC,CT,CC\}$, wo $TC$ bedeutet Kopf beim ersten Start und Kreuz pro Sekunde. Das Ereignis "genau ein Kopf" enthält zwei Ergebnisse, $TC$ und $CT$. Wenn wir stattdessen nur die Anzahl der Köpfe aufnehmen, gibt es drei mögliche Werte, $0$, $1$, und $2$. Der Wert $1$ erfasst die beiden Ergebnisse $TC$ und $CT$ des vorherigen Modells.
:::

:::esempio{titolo="Ergebnisse mit gleicher Anzahl"}
Das Gitter platziert jedes bestellte Ergebnis in einer Zelle. Der erste Wurf bestimmt die Zeile und der zweite die Spalte. Das Ereignis "genau ein Kopf" entspricht den zwei Feldern außerhalb der Diagonale, $TC$ und $CT$.

Mit einer **fair**-Münze sind die Köpfe und Schwänze gleichermaßen wahrscheinlich, und mit Wergeln, die sich nicht gegenseitig beeinflussen, haben die vier Zellen dieselbe Wahrscheinlichkeit $\dfrac14$. Die Gruppierung nach der Anzahl der Köpfe gibt daher unterschiedliche Wahrscheinlichkeiten.

- $0$ Kopf: nur $CC$, Gewicht $\dfrac14$.
- $1$ Kopf: $TC$ und $CT$, Gewicht $\dfrac24=\dfrac12$.
- $2$ Kopf: nur $TT$, Gewicht $\dfrac14$.

::grafico{assi=0 xmin=-0.75 xmax=3.2 ymin=-0.7 ymax=3.2 linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;1.3,0 1.3,2.6;0,1.3 2.6,1.3" etichette="0.65,1.95,TT;1.95,1.95,TC;0.65,0.65,CT;1.95,0.65,CC;0.65,2.92,T;1.95,2.92,C;-0.32,1.95,T;-0.32,0.65,C" titolo="Der erste Wurf bestimmt die Zeile, der zweite die Spalte"}
:::

## Klassische Wahrscheinlichkeit und Gewichtung der Kategorien

::::teorema{#classica titolo="Gleichwahrscheinliche Ergebnisse abzählen"}
Ergebnisse werden **gleich wahrscheinlich** genannt, wenn sie alle die gleiche Wahrscheinlichkeit haben. Sie wählen **uniform** (oder "zufällig") wenn jedes Objekt die gleiche Wahrscheinlichkeit hat, gewählt zu werden, wie ein Ball aus einer Urne ohne zu schauen.

Wenn $\Omega$ $N>0$ ebenso wahrscheinliche Ergebnisse enthält und das Ereignis $E$ $n$ davon enthält, ist die Wahrscheinlichkeit von $E$
$$
P(E)=\frac{n}{N}=\frac{\text{Anzahl der günstigen Fälle}}{\text{Anzahl der möglichen Fälle}}.
$$
Bei einem **fairen** Würfel sind alle sechs Augenzahlen gleich wahrscheinlich. Zum Ereignis „gerade Augenzahl“ gehören $3$ von $6$ Ergebnissen, also $P(\text{gerade})=\dfrac36=\dfrac12$. Die Anzahl der Elemente eines Ereignisses schreibt man auch als $|E|$ oder $\#E$. Damit gilt $P(E)=\dfrac{|E|}{|\Omega|}$.

Da $0\le n\le N$ liegt dieses Verhältnis zwischen $0$ und $1$. Es entspricht $0$ für das unmögliche Ereignis, das $n=0$ hat, und $1$ für das bestimmte Ereignis, das $n=N$ hat.

Die gleiche Idee gilt für einen Spinner, der an einem gleichmäßig gewählten Punkt anhält. Ein runder Bereich von $\alpha$ Grad ($\alpha$) ist der griechische Buchstaben alpha) ist wahrscheinlich $\dfrac{\alpha}{360}$. Ein Sektor von $90^\circ$ hat somit wahrscheinlich $\dfrac{90}{360}=\dfrac14$.

:::dimostrazione
Die $N$ Ergebnisse sind zweiwise **gegenseitig ausschließlich**, das heißt, zwei unterschiedliche Ergebnisse können nicht zusammen auftreten. Sie decken auch alle Möglichkeiten ab. Daher werden ihre Wahrscheinlichkeiten zu $1$ addiert. Wenn alle den gleichen Wert haben $p$, ist die Summe $Np=1$, also $p=\dfrac1N$. Das Ereignis $E$ besteht aus $n$ sich gegenseitig ausschließenden Ergebnissen, jedes mit Wahrscheinlichkeit $\dfrac1N$, also
$$
P(E)=n\cdot\frac1N=\frac nN.
$$
:::
::::

:::esempio{titolo="Verschiedene Farben und gleichwahrscheinliche einzelne Plättchen"}
Ein Beutel enthält vier orange und zwei lila Steine, die alle identisch mit dem Tastsinn sind. Die ebenso wahrscheinlichen Ergebnisse sind die einzelnen Fliesen. Die Nummerierung der Fliesen von $1$ bis $6$ zeigt die sechs elementaren Ergebnisse. Vier sind orange und zwei sind lila, also
$$
P(\text{orange})=\frac46=\frac23,\qquad P(\text{violett})=\frac26=\frac13.
$$
Es gibt nur zwei Farbnamen. Wenn die beiden Farben als mögliche Ergebnisse genommen würden, hätte jede Wahrscheinlichkeit $\dfrac12$, d.h. das gleiche Gewicht zu Kategorien, die unterschiedliche Zahlen von Fliesen enthalten.

::grafico{assi=0 xmin=-0.1 xmax=3.55 ymin=-0.8 ymax=4.8 poligoni="0.48,0 1.34,0 1.34,4 0.48,4;2,0 2.86,0 2.86,2 2,2" linee="0.15,0 3.21,0" etichette="0.4,-0.42,Arancione;2.05,-0.42,Viola;0.83,4.37,4;2.35,2.37,2" titolo="Die Balkenhöhe zählt die Elementarereignisse je Farbe"}
:::

:::esempio{titolo="Ein Würfel und zwei Wahrscheinlichkeitsmodelle"}
Ein **gesteuerter Mutter ** weist $6$ auf ein doppeltes Gewicht zu, als jede andere Seite, die das gleiche Gewicht hat. Das **Gewicht** eines Gesichts ist seine Wahrscheinlichkeit. Wenn jede der Gesichter $1$ bis $5$ Gewicht $p$ hat, hat die Stirn $6$ Gewicht $2p$. Die Gewichte der sechs Flächen erhöhen sich auf $1$, so
$$
5p+2p=1,\qquad 7p=1,\qquad p=\frac17.
$$
Das Event "even score" besteht aus $2$, $4$ und $6$. In diesem Modell ist seine Wahrscheinlichkeit
$$
\frac17+\frac17+\frac27=\frac47.
$$

Bei einem fairen Würfel haben dieselben drei Augenzahlen zusammen die Wahrscheinlichkeit $\dfrac36=\dfrac12$. Die beiden Modelle haben denselben Ergebnisraum, gewichten die einzelnen Ergebnisse aber unterschiedlich. Sind die Ergebnisse nicht gleich wahrscheinlich, gilt die Formel $\dfrac nN$ nicht. Die Wahrscheinlichkeit eines Ereignisses ist dann die Summe der Wahrscheinlichkeiten seiner einzelnen Ergebnisse.
:::

## Gegenereignis und Aufgaben mit mindestens einem Treffer

::::teorema{#complementare titolo="Vom sicheren Ereignis abziehen"}
Das **Komplement** von $E$ ist das Ereignis, das sich aus den Ergebnissen von $\Omega$ zusammensetzt, die nicht in $E$ sind. Es wird $E^c=\Omega\setminus E$ (lesen Sie "Omega minus $E$") oder $\overline E$ geschrieben und wird auch als das **komplementäre Ereignis** bezeichnet. Es tritt genau dann auf, wenn $E$ nicht auftritt. Es gilt
$$
P(E^c)=1-P(E).
$$
Mit einem fairen Stempel ist das Gegenereignis zu "a $6$ comes up" "eine Zahl von $1$ bis $5$ kommt", und es hat Wahrscheinlichkeit $1-\dfrac16=\dfrac56$.

:::dimostrazione
Jedes Ergebnis gehört zu genau einem von $E$ und $E^c$ und zusammen bilden die beiden Ereignisse alle $\Omega$. Also gilt $P(E)+P(E^c)=P(\Omega)=1$. Die Subtrahierung von $P(E)$ von beiden Mitgliedern ergibt $P(E^c)=1-P(E)$.
:::
::::

:::esempio{titolo="Mindestens eine Sechs bei zwei Würfen"}
Er wirft zweimal eine reguläre Mutter. Die Ergebnisse sind die $6\cdot6=36$ geordneten Paare $(\text{erster},\text{zweiter})$, alle gleichermaßen wahrscheinlich. Das Ereignis "mindestens eine Sechs" tritt mit einer Sechs auf der ersten Rolle, auf der zweiten oder auf beiden. Die Fälle "sechs auf der ersten" und "sechs auf der zweiten" würden das Paar $(6,6)$ zweimal zählen.

Die Ergänzung ist einfacher zu zählen. Das Gegenereignis zu "mindestens einer Sechs" ist "keine Sechs", und in diesem Fall hat jede Rolle fünf zulässige Werte, von $1$ bis $5$. Die Ergänzung enthält daher $5\cdot5=25$ der $36$ Paare, und
$$
P(\text{mindestens eine Sechs})=1-\frac{25}{36}=\frac{36-25}{36}=\frac{11}{36}.
$$
Das Raster zeigt die Zeile und die Spalte, die eine Sechs enthalten. Der Punkt $(6,6)$ wird von den beiden Geraden geteilt und ist ein einziges Paar, also gibt es $6+6-1=11$ Punkte.

::grafico{xmin=0 xmax=7 ymin=0 ymax=7 linee="1,6 6,6 6,1" punti="1,6;2,6;3,6;4,6;5,6;6,6;6,1;6,2;6,3;6,4;6,5" nomi="Primo,Secondo" titolo="Elf geordnete Paare haben mindestens eine Koordinate mit dem Wert 6"}
:::

## Vereinigung, Schnittmenge und Unvereinbarkeit

::::teorema{#unione titolo="Additionssatz für zwei Ereignisse mit Schnittmenge"}
Bei zwei Ereignissen $A$ und $B$ verwenden wir drei Operationen, die bereits mit Mengen erfüllt sind.

- Die **Union** $A\cup B$ ("$A$ oder $B$") enthält die Ergebnisse, die in mindestens einem der beiden Ereignisse sind.
- Der **Intersektion** $A\cap B$ ("$A$ und $B$") enthält die Ergebnisse, die in beiden sind.
- Die **Differenz** $A\setminus B$ ("$A$ aber nicht $B$") enthält die Ergebnisse von $A$, die nicht in $B$ sind.

Es gilt
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
Beim Wurf eines fairen Würfels bezeichne $A$ das Ereignis „gerade Augenzahl“ und $B$ das Ereignis „Augenzahl größer als $3$“. Dann gilt $A\cap B=\{4,6\}$ und $P(A\cup B)=\dfrac36+\dfrac36-\dfrac26=\dfrac46$, denn $A\cup B=\{2,4,5,6\}$.

:::dimostrazione
Die Gewerkschaft teilt sich in drei Regionen auf, die keine gemeinsamen Ergebnisse haben: $A\setminus B$, $A\cap B$ und $B\setminus A$. $P(A\cup B)$ ist daher die Summe der Wahrscheinlichkeiten der drei Regionen. In der Summe $P(A)+P(B)$ erscheint die Region $A\setminus B$ einmal, innerhalb $P(A)$, und die Region $B\setminus A$ einmal, innerhalb $P(B)$. Die mittlere Region $A\cap B$ erscheint stattdessen zweimal, weil sie sowohl in $A$ als auch in $B$ liegt. $P(A\cap B)$ einmal ziehen, sobald jede Region genau einmal gezählt wird, und das ergibt $P(A\cup B)$.
:::
::::

:::esempio{titolo="Den gemeinsamen Teil aus drei Gesamtzahlen bestimmen"}
Von hundert Teilnehmern wählten $56$ Aktivität $A$, $38$ Aktivität $B$ und $74$ mindestens eine Aktivität. Eine Person wird gleichmäßig ausgewählt, so dass jede Wahrscheinlichkeit die Zahl durch hundert geteilt ist. Die Gewerkschaftsformel gilt auch für Zählungen, so dass die Zahl der Personen, die beide Aktivitäten gewählt haben,
$$
56+38-74=20.
$$
Die anderen Regionen des Diagramms folgen daraus.

- Nur $A$: $56-20=36$.
- Nur $B$: $38-20=18$.
- Weder: $100-74=26$.

Die vier Regionen ergänzen $36+20+18+26=100$.

::venn{zone="ab" elementi="a:36;ab:20;b:18;u:26" nomi="A,B" universo=1 titolo="In der Mitte steht die Anzahl der Elemente, die beiden Gruppen angehören"}

Zwei Ereignisse sind **gegenseitig exklusiv**, wenn sie nicht zusammen auftreten können, das heißt, wenn $A\cap B=\varnothing$. In diesem Fall $P(A\cap B)=0$ und die Formel wird $P(A\cup B)=P(A)+P(B)$, weil jedes Ergebnis wird auf höchstens einmal gezählt. Im Beispiel enthält die Überlappung zwanzig Personen, so dass die direkte Summe $56+38=94$ um $20$ die Zahl $74$ der Personen in der Gewerkschaft übersteigt.
:::

:::esempio{titolo="Prüfen, ob zwei Wahrscheinlichkeiten zum selben Modell passen"}
$P(A)=\dfrac34$ und $P(B)=\dfrac23$. Ihre Summe ist $\dfrac34+\dfrac23=\dfrac{17}{12}$, größer als eine. Da $P(A\cup B)\le1$ gibt die Vereinigungsformel
$$
P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge\frac34+\frac23-1=\frac{9+8-12}{12}=\frac5{12}.
$$
Der kleinste Wert, $\dfrac5{12}$, wird erreicht, wenn die Verbindung der gesamte Ergebnisraum ist, d.h. wenn kein Ergebnis außerhalb beider Ereignisse liegt. Ein Modell, das es verwirklicht, hat zwölf vergleichbare Ergebnisse, die so verteilt werden.

- Fünf in der Überschneidung $A\cap B$.
- Nur vier in $A$, also $|A|=4+5=9$ und $P(A)=\dfrac9{12}=\dfrac34$.
- Drei in $B$, also $|B|=3+5=8$ und $P(B)=\dfrac8{12}=\dfrac23$.

Die drei Regionen ergänzen $5+4+3=12$.

Ein Vorschlag mit Schnittpunkt $\dfrac13=\dfrac4{12}$ würde dagegen $P(A\cup B)=\dfrac{9+8-4}{12}=\dfrac{13}{12}$ mehr als einen geben. Es ist daher unvereinbar mit den gegebenen **Randwahrscheinlichkeiten**, das heißt mit den Wahrscheinlichkeiten $P(A)$ und $P(B)$ der einzelnen Ereignisse. Die Berechnung der Regionen schließt den Vorschlag aus und zeigt, dass die untere Grenze $\dfrac5{12}$ erreicht werden kann.
:::

## Mehrstufige Versuche und Baumdiagramme

:::definizione{#composti titolo="Pfade und geordnete Paare"}
Ein Experiment kann aus mehreren Versuchen nacheinander bestehen, wie z.B. zwei Rollen eines Würfels. Ein vollständiges Ergebnis gibt das Ergebnis jeder Prüfung in der Reihenfolge an, in der sie stattfindet. Bei zwei Versuchen ist das Ergebnis ein **geordnetes Paar**, in dem Reihenfolge zählt: $(1,6)$ und $(6,1)$ sind unterschiedliche Ergebnisse.

Ein **Baumdiagramm** stellt diese Tests dar.

- Jeder **node** (Baumpunkt) beschreibt die bisher erreichte Situation.
- Jeder **Zweige** (oder Rand) führt vom Knoten zum Ergebnis der nächsten Prüfung und trägt die Wahrscheinlichkeit dieses Ergebnisses in der Situation des Knotens.
- Ein **Strecke** reicht vom Anfang bis zum Ende des Baumes und entspricht einem vollständigen Ergebnis.

Die Wahrscheinlichkeit eines Pfades ist das Ergebnis der Wahrscheinlichkeit seiner Zweige. Wenn ein Ereignis aus mehreren Pfaden besteht, werden ihre Wahrscheinlichkeiten hinzugefügt, da sich zwei verschiedene vollständige Ergebnisse gegenseitig ausschließen. Zum Beispiel, indem Sie zweimal eine reguläre Münze werfen, die Route "Kopf, dann Kreuz" ist wahrscheinlich $\dfrac12\cdot\dfrac12=\dfrac14$, und das Ereignis "Kopf und Kreuz" Summe der beiden Routen $TC$ und $CT$, so ist es wahrscheinlich $\dfrac14+\dfrac14=\dfrac12$.
:::

:::esempio{titolo="Zwei Augensummen mit unterschiedlichen Wahrscheinlichkeiten"}
Zweimal wird eine reguläre Mutter mit unabhängigen Werfen geworfen, das heißt, sie werden nicht beeinflusst. Es gibt $36$ gleich wahrscheinlich geordnete Paare.

- Das Gesamt $7$ kommt von den sechs Paaren $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, also hat es Wahrscheinlichkeit $\dfrac6{36}=\dfrac16$.
- Das Gesamt $8$ kommt von den fünf Paaren $(2,6),(3,5),(4,4),(5,3),(6,2)$, also hat es Wahrscheinlichkeit $\dfrac5{36}$.

Von einem Paar zum nächsten geht die erste Zahl nach oben und die zweite geht nach unten, so dass die Summe gleich bleibt und die Punkte auf einer Diagonale liegen. In der Summe $8$ hat das Paar $(4,4)$ gleiche Koordinaten und das Tauschen gibt das gleiche Paar, so dass es nur einmal gezählt wird.

::grafico{xmin=0 xmax=7 ymin=0 ymax=7 linee="1,6 6,1;2,6 6,2" punti="1,6;2,5;3,4;4,3;5,2;6,1;2,6;3,5;4,4;5,3;6,2" nomi="Primo,Secondo" titolo="Die Diagonale zur Summe 7 hat sechs Punkte. Die zur Summe 8 hat fünf."}
:::

## Unabhängigkeit

:::definizione{#indipendenza titolo="Unabhängigkeit anhand der Schnittmenge prüfen"}
Zwei Ereignisse $A$ und $B$ sind **unabhängig** wenn
$$
P(A\cap B)=P(A)P(B).
$$
Die Wahrscheinlichkeit, dass beides geschieht, ist das Ergebnis der beiden Wahrscheinlichkeiten. Um die Unabhängigkeit zu überprüfen, werden beide Seiten berechnet und verglichen. Wenn sie unterschiedlich sind, werden die Ereignisse **abhängig** genannt.

Ein typischer Fall sind die Ziehungen **mit Rückgabe**, bei denen der gezogene Ball vor der nächsten Ziehung in die Urne zurückgebracht wird. Die Tasche kehrt jedes Mal zu ihrem ursprünglichen Inhalt zurück, so dass das Ergebnis der ersten Ziehung die Wahrscheinlichkeiten der zweiten nicht ändert. Wenn die Tasche hat zwei rote Kugeln aus fünf, die Wahrscheinlichkeit, dass zwei Ziehungen mit Zurücklegen sind beide rot ist
$$
\frac25\cdot\frac25=\frac4{25}.
$$
:::

:::esempio{titolo="Zwei Fragen zur selben Zahl"}
Eine Ganzzahl wird gleichmäßig von $1$ bis $8$ gewählt. $A$ sei das Ereignis "die Zahl ist gleich" und $B$ das Ereignis "die Zahl ist größer als $4$". Jedes enthält vier der acht Ergebnisse, also $P(A)=P(B)=\dfrac12$. Die üblichen Zahlen sind $6$ und $8$, also
$$
\begin{aligned}
P(A\cap B)&=\frac28=\frac14,\\[6pt]
P(A)P(B)&=\frac12\cdot\frac12=\frac14.
\end{aligned}
$$
Die beiden Werte sind gleich, $A$ und $B$ sind unabhängig. Der Grund ist, dass der Anteil der geraden Zahlen ist der gleiche unten und über $4$. Tatsächlich sind unter $1,2,3,4$ zwei von vier gleich, und unter $5,6,7,8$ sind wieder zwei von vier gleich. Unabhängigkeit kann daher zwischen zwei Ereignissen desselben Experiments auftreten.

::venn{zone="ab" elementi="a:2,4;ab:6,8;b:5,7;u:1,3" nomi="A,B" universo=1 titolo="Der gemeinsame Bereich enthält zwei der acht Ergebnisse"}

Zwei sich gegenseitig ausschließende Ereignisse mit positiven Wahrscheinlichkeiten sind nicht unabhängig. Tatsächlich ist das Produkt $P(A)P(B)$ positiv, während $P(A\cap B)=0$ weil die Kreuzung leer ist. Mit einem Stempel, "a $1$ kommt" und "a $2$ kommt" haben Produkt $\dfrac16\cdot\dfrac16=\dfrac1{36}$ und eine Kreuzung der Wahrscheinlichkeit $0$.
:::

:::osservazione{titolo="Unabhängigkeit und Gegenereignis eines der Ereignisse"}
$A$ und $B$ unabhängig sein. Die Ergebnisse von $A$ spalteten sich in diejenigen, die auch in $B$ und die, die in $B^c$, also $P(A)=P(A\cap B)+P(A\cap B^c)$. Durch die Subtrahierung von $P(A\cap B)$ wird eine
$$
\begin{aligned}
P(A\cap B^c)&=P(A)-P(A\cap B)\\[6pt]
&=P(A)-P(A)P(B)\\[6pt]
&=P(A)(1-P(B))=P(A)P(B^c).
\end{aligned}
$$
Der zweite Schritt nutzt Unabhängigkeit; der dritte Faktor $P(A)$ und der zweite $1-P(B)=P(B^c)$. $A$ und $B^c$ sind also auch unabhängig.

Zum Beispiel sind zwei unabhängige Tests wahrscheinlich $\dfrac23$ und $\dfrac14$. "Nur in der ersten zu erreichen" bedeutet, in der ersten zu Erfolg zu kommen und in der zweiten zu scheitern. Das Scheitern der zweiten ist wahrscheinlich $1-\dfrac14=\dfrac34$, also
$$
P(\text{nur die erste})=\frac23\cdot\frac34=\frac12.
$$
:::

## Ziehen ohne Zurücklegen

:::esempio{#dipendenza titolo="Den Urneninhalt nach der ersten Ziehung anpassen"}
Beim Zeichnen **ohne Zurücklegen** bleibt der gezogene Ball aus der Tasche. Nach jedem Ziehen ändern sich sowohl die Gesamtzahl der Kugeln als auch die Anzahl der Kugeln der gezeichneten Farbe.

In einer Urne gibt es drei rote Kugeln $R$ und zwei blauen $B$. Zwei gleichmäßige Ziehungen werden ohne Zurücklegen angefertigt.

- Wenn der erste rot ist, bleiben zwei rote und zwei blaue, das heißt vier Kugeln übrig.
- Wenn das erste blau ist, bleiben drei rote und ein blaues übrig.

Die Wahrscheinlichkeiten auf den Zweigen der zweiten Ziehung hängen daher vom ersten Ergebnis ab. Im Baum entspricht der obere Mittelknoten dem Beutel mit zwei Rot- und zwei Blautönen, der untere zum Beutel mit drei Rot- und ein Blautönen.

::grafico{assi=0 xmin=-0.7 xmax=7.6 ymin=-4 ymax=4 linee="0,0 3,2 6,3;3,2 6,1;0,0 3,-2 6,-1;3,-2 6,-3" etichette="1.5,1.85,3/5;1.5,-1.85,2/5;4.5,3.1,2/4;4.5,0.9,2/4;4.5,-0.9,3/4;4.5,-3.1,1/4;6.6,3,RR;6.6,1,RB;6.6,-1,BR;6.6,-3,BB" titolo="Die beiden Zwischenknoten zeigen unterschiedliche Zusammensetzungen der Urne"}

Die Wahrscheinlichkeit jedes Pfades ist das Produkt seiner beiden Zweige.

| Pfad | Erster Schritt | Schritt zwei | Wahrscheinlichkeit der Route |
|---|---|---|---|
| $RR$ | $\dfrac35$ | $\dfrac24$ | $\dfrac3{10}$ |
| $RB$ | $\dfrac35$ | $\dfrac24$ | $\dfrac3{10}$ |
| $BR$ | $\dfrac25$ | $\dfrac34$ | $\dfrac3{10}$ |
| $BB$ | $\dfrac25$ | $\dfrac14$ | $\dfrac1{10}$ |

Das Ereignis "zwei verschiedene Farben" besteht aus den Pfaden $RB$ und $BR$, so dass es Wahrscheinlichkeit $\dfrac3{10}+\dfrac3{10}=\dfrac35$ hat.

Der gleiche Wert wird mit einer direkten Zählung erzielt. Die Beschriftung der fünf Bälle, die erste Ziehung hat $5$ Möglichkeiten und die zweite $4$, so dass es $5\cdot4=20$ bestellte Paare. Die Paare mit verschiedenen Farben sind $3\cdot2=6$ mit Rot zuerst und $2\cdot3=6$ mit Blau zuerst, $12$ in allen und $\dfrac{12}{20}=\dfrac35$. Die vier Wahrscheinlichkeiten in der Tabelle fügen zu $1$ hinzu, weil die Pfade alle Möglichkeiten abdecken.
:::

:::esempio{titolo="Die zweite Farbe bei unbekannter erster Farbe"}
Eine Urne hat $r$ rote und $b$ blaue Kugeln, mit mindestens einem Ball pro Farbe, und $n=r+b$ Kugeln in allem. Zwei Ziehungen werden ohne Zurücklegen gemacht und die erste wird nicht betrachtet. Die zweite ist rot auf zwei Wegen.

- Rot zuerst und dann rot: Nach dem ersten Ziehen werden $r-1$ Rot von $n-1$ Bällen ausgelassen.
- Blau zuerst und dann rot: Nach dem ersten Ziehen bleiben $r$ Rot von $n-1$ Bällen übrig.

Die beiden Pfade hinzufügen und $r$ im Zähler ausstatten,
$$
\frac rn\cdot\frac{r-1}{n-1}
+\frac bn\cdot\frac r{n-1}
=\frac{r(r-1)+br}{n(n-1)}
=\frac{r(r+b-1)}{n(n-1)}=\frac rn,
$$
wo wir im letzten Schritt $r+b-1=n-1$ verwendet haben. Die Wahrscheinlichkeit, dass der zweite Ball rot ist, ist also gleich der Wahrscheinlichkeit, dass der erste rot ist.

Wenn es stattdessen bekannt ist, dass der erste Ball rot war, bleibt nur ein Zweig, mit Wahrscheinlichkeit $\dfrac{r-1}{n-1}$. Mit fünf roten und drei blauen Kugeln sind die beiden Werte $\dfrac58$, ohne Informationen, und $\dfrac47$, da sie wissen, dass die erste rot war. Das Ergebnis der ersten Ziehung ändert daher die Berechnung, wenn sie bekannt ist.
:::

## Bedingte Wahrscheinlichkeit

::::teorema{#condizionata titolo="Die möglichen Fälle anhand der verfügbaren Information einschränken"}
Die **bedingte Wahrscheinlichkeit** von $A$ gegeben $B$ ist die Wahrscheinlichkeit von $A$, wenn bekannt ist, dass $B$ aufgetreten ist. Es ist geschrieben $P(A\mid B)$ und lesen "Wahrscheinlichkeit von $A$ gegeben $B$". Wenn $P(B)>0$, wird es mit berechnet
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
Die Tatsache, dass $B$ aufgetreten sind, beschränkt die möglichen Ergebnisse auf die von $B$. Zum Beispiel, mit einem fairen Tod, wissend, dass eine gerade Zahl kam, ist die Wahrscheinlichkeit, dass eine $6$ kam,
$$
P(\{6\}\mid\text{gerade})=\frac{\frac16}{\frac36}=\frac13.
$$

:::dimostrazione
Betrachten Sie ein endliches Modell mit ebenso wahrscheinlichen Ergebnissen. $N$ die Gesamtzahl der Ergebnisse, $n_B$ die Anzahl der Ergebnisse in $B$ und $n_{AB}$ die Anzahl der Ergebnisse in $A\cap B$. Da $B$ eintraten, sind die möglichen Ergebnisse die $n_B$ Ergebnisse von $B$ und die günstigen sind die $n_{AB}$ Ergebnisse, die auch in $A$, also $P(A\mid B)=\dfrac{n_{AB}}{n_B}$ sind. Die Division des Zählers und Nenners durch $N$ ergibt sich
$$
\frac{n_{AB}}{n_B}=\frac{\frac{n_{AB}}{N}}{\frac{n_B}{N}}=\frac{P(A\cap B)}{P(B)}.
$$
Wenn die Ergebnisse unterschiedliche Wahrscheinlichkeiten haben, gilt dieselbe Regel mit den Summen der Gewichte anstelle von Zählungen.
:::
::::

:::esempio{titolo="Die Angabe bestimmt die Bezugsgröße"}
Von $80$ Studierenden wurde $50$ in einem Praxistest (event $B$) und $40$ in einem Prüfungsabschluss (event $A$) absolviert. Beide Aussagen sind für $30$ von ihnen zutreffend. Die Zählungen gehen in eine **-Zwei-Wege-Tabelle**, in der jede Zelle die Schüler zählt, die das Eigentum ihrer Reihe und der ihrer Spalte haben. Die anderen Zellen folgen durch Subtraktion; zum Beispiel nahmen $50-30=20$ Studenten den Praxistest ohne die Prüfung zu bestehen.

| | Prüfung bestanden | Prüfung nicht bestanden | Insgesamt |
|---|---:|---:|---:|
| Simulation durchgeführt | 30 | 20 | 50 |
| Simulation nicht durchgeführt | 10 | 20 | 30 |
| Insgesamt | 40 | 40 | 80 |

- Unter den Studenten, die den Praxistest gemacht haben, ist der Anteil, der bestanden hat, $P(A\mid B)=\dfrac{30}{50}=\dfrac35$. Hier steht die Zeile "Die Übungsprobe gemacht".
- Unter den vorbeigegangenen ist der Anteil, der den Praxistest gemacht hat, $P(B\mid A)=\dfrac{30}{40}=\dfrac34$. Hier steht die Spalte "Die Prüfung bestanden".

Der Zähler ist derselbe, $30$, während der Nenner die Summe der Gruppe ist, die durch die Bedingung gegeben wird.

::venn{zone="ab" elementi="a:10;ab:30;b:20;u:20" nomi="A,B" universo=1 titolo="Beide bedingten Wahrscheinlichkeiten nutzen die Mitte, aber mit verschiedenen Bezugsbereichen"}

Multiplikation beider Seiten der Definition durch $P(B)$
$$
P(A\cap B)=P(B)P(A\mid B).
$$
Dies ist das Produkt, das entlang eines Zweigs des Baumes verwendet wird, wenn die zweite Wahrscheinlichkeit vom ersten Ergebnis abhängt. Wenn $A$ und $B$ unabhängig sind und $P(B)>0$, $P(A\cap B)=P(A)P(B)$ in die Definition zu ersetzen, gibt $P(A\mid B)=\dfrac{P(A)P(B)}{P(B)}=P(A)$, das heißt, wissend, dass $B$ aufgetreten ist, ändert nicht die Wahrscheinlichkeit von $A$.
:::

## Relative Häufigkeiten und Modellvergleich

:::definizione{#frequenza titolo="Theoretische Wahrscheinlichkeit und beobachtete Daten"}
Ein Experiment wird $N>0$ Mal wiederholt und wir zählen, wie oft das Ereignis $E$ auftritt. Wenn $E$ $n_E$ Mal auftritt, ist die **relative Häufigkeit** von $E$
$$
f_E=\frac{n_E}{N}.
$$
Das entspricht $100f_E\%$ Prozent. Zum Beispiel geben $13$ Kopf in $20$ Starts $f=\dfrac{13}{20}=0{,}65$, das heißt $65\%$.

Wahrscheinlichkeit und relative Häufigkeit sind zwei verschiedene Zahlen. In einem fairen Münzmodell ist die Wahrscheinlichkeit von Köpfen $\dfrac12$ und wird durch das Modell fixiert. Die Anzahl der beobachteten Köpfe sind stattdessen gesammelte Daten, die sich von einer Reihe von Würfen zu einer anderen ändern.
:::

:::esempio{titolo="Kumulierte Häufigkeit nach jeweils zwanzig Würfen"}
Eine Reihe von Münzwerfern gibt $13$ Köpfe nach $20$ Werfen und $51$ nach $100$. Die **kumulative Häufigkeit** nach einer bestimmten Anzahl von Würfen ist die Anzahl der Köpfe von Anfang bis zu diesem Punkt geteilt durch die Anzahl der Würfe gemacht. Die Tabelle und der Graph zeigen es am Ende jedes der fünf Blöcke von zwanzig Zehen.

| Gesamtstart | Gesamtkopf | Kumulierte Häufigkeit |
|---:|---:|---:|
| 20 | 13 | $0{,}650$ |
| 40 | 23 | $0{,}575$ |
| 60 | 32 | $\dfrac8{15}$ |
| 80 | 42 | $0{,}525$ |
| 100 | 51 | $0{,}510$ |

::grafico{assi=0 xmin=-12 xmax=117 ymin=0.427 ymax=0.725 linee="12,0.69 12,0.46 105,0.46;20,0.46 20,0.454;40,0.46 40,0.454;60,0.46 60,0.454;80,0.46 80,0.454;100,0.46 100,0.454" segmenti="12,0.5,105,0.5" punti="20,0.65;40,0.575;60,0.533333333;80,0.525;100,0.51" etichette="17,0.440,20;37,0.440,40;57,0.440,60;77,0.440,80;96,0.440,100;-1,0.497,0,50;-1,0.547,0,55;-1,0.597,0,60;-1,0.647,0,65;12,0.711,Frequenza;104,0.473,Lanci" titolo="Beobachtete Punkte und horizontale Linie der theoretischen Wahrscheinlichkeit 0,5"}

In dieser Folge nähern sich die kumulativen Häufigkeiten der theoretischen Wahrscheinlichkeit $\dfrac12$. Nach sechzig Starts ist die Häufigkeit $\dfrac8{15}\approx0{,}533$.

Die Zahl nach $40$ Schlägen umfasst bereits die ersten zwanzig. Allein die Köpfe im zweiten Block werden durch Subtraktion der kumulativen Zählungen, $23-13=10$, gefunden. Die relative Häufigkeit des zweiten Blocks allein ist daher $\dfrac{10}{40-20}=\dfrac{10}{20}=\dfrac12$.
:::

:::esempio{titolo="Unterschiedlich große Gruppen zusammenfassen"}
Zwei Klassen werfen dieselbe Münze. Die erste Aufnahme erfasst $8$ Kopf in $10$ Starts, mit der Häufigkeit $0{,}8$, die zweite $18$ Kopf in $30$ Starts, mit der Häufigkeit $0{,}6$. Die Gesamtfrequenz wird durch Hinzufügen der Köpfe und Hinzufügen der Würfe gefunden:
$$
\frac{8+18}{10+30}=\frac{26}{40}=0{,}65.
$$
Der einfache Durchschnitt der beiden Beziehungen wäre $\dfrac{0{,}8+0{,}6}{2}=0{,}70$, ein anderer Wert. In der Gesamtfrequenz zählt jeder Wurf dasselbe, so dass die Gruppe von dreißig Zehen das Dreifache des Gewichts der Gruppe von zehn trägt. Daher ist $0{,}65$ näher an $0{,}6$, das Verhältnis der größten Gruppe.
:::
