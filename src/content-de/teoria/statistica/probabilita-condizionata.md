---
titolo: "Bedingte Wahrscheinlichkeit, Unabhängigkeit und Satz von Bayes"
sommario: "Bedingte Wahrscheinlichkeiten bei gegebener Information, Erkennen von Unabhängigkeit und Aktualisieren von Wahrscheinlichkeiten mit der Bayesschen Formel."
---

In diesem Kapitel berechnen wir Wahrscheinlichkeiten unter Berücksichtigung bereits bekannter Informationen. Als Beispiel dient die Qualitätskontrolle in einer Abteilung, in der $2\%$ der Teile fehlerhaft sind. Eine automatische Prüfung meldet $90\%$ der fehlerhaften und irrtümlich auch $5\%$ der einwandfreien Teile. Wird ein Teil gemeldet, so ist es mit einer Wahrscheinlichkeit von etwa $0{,}27$ tatsächlich fehlerhaft. Das ist etwas mehr als jedes vierte gemeldete Teil. Die Zahl $0{,}90$ beantwortet eine andere Frage, nämlich welcher Anteil der fehlerhaften Teile gemeldet wird. Wir lernen, diese beiden Fragen auseinanderzuhalten und von der einen Wahrscheinlichkeit auf die andere zu schließen.

Es gibt fünf Werkzeuge. Bedingte Wahrscheinlichkeit ist eine Wahrscheinlichkeit, die innerhalb einer Gruppe, zum Beispiel nur unter den gekennzeichneten Elementen berechnet wird. Die Multiplikationsregel gibt die Wahrscheinlichkeit eines Experiments in mehreren Phasen, wie z.B. zwei aufeinander folgende Auszüge aus einer Urne. Das Gesetz der Gesamtwahrscheinlichkeit erhält die Abstoßungsrate der gesamten Produktion aus den Abstoßungsraten der einzelnen Linien. Die Formel von Bayes umkehrt die Konditionierung, dh von der Quote der gemeldeten Fehler, $0{,}90$, auf die Quote der Fehler zwischen den gemeldeten, $0{,}27$. Zwei Ereignisse sind unabhängig, wenn man weiß, dass einer aufgetreten ist, lässt die Wahrscheinlichkeit des anderen unverändert, wie bei den Würstchen einer Münze.

Das Kapitel verwendet die Ereignisse, Wahrscheinlichkeiten und Partitionen des Kapitels 3 und es überarbeitet die bedingten Häufigkeiten der Zweiwegetabellen des Kapitels 1. Zusammen mit den Kapiteln 5 bis 7 vervollständigt sie den Wahrscheinlichkeitsteil des Kurses, der zur Messung des Fehlers verwendet wird, der beim Übergang von einer Stichprobe zur Population gemacht wurde. Die Unabhängigkeit ergibt sich in Kapitel 5, wo die Zahl der Erfolge in unabhängigen Versuchen die Binomialverteilung, in Kapitel 7 für unabhängige Zufallsvariablen, und in Kapitel 8, wo eine Stichprobe aus unabhängigen Beobachtungen besteht, ergibt; die Folgerung der Kapitel 8 bis 12 beruht auf dieser.

## Die Bezugsgruppe

:::definizione{#condizionata titolo="Bedingte Wahrscheinlichkeit"}
Wirf einen fairen Tod. Das Gesicht $6$ kommt mit Wahrscheinlichkeit $\dfrac16$. Wenn wir wissen, dass eine gerade Zahl kam, sind die Ergebnisse immer noch möglich $2$, $4$, und $6$, alle mit der gleichen Wahrscheinlichkeit, und $6$ ist eines der drei. Da das Ergebnis sogar ist, wird die Wahrscheinlichkeit von $6$ daher $\dfrac13$. Die Information hat die möglichen Ergebnisse auf eine kleinere Gruppe reduziert, und die neue Wahrscheinlichkeit wird innerhalb dieser Gruppe berechnet.

In Symbolen ist $\Omega$ (lesen Sie "Omega") der Ergebnisraum von Kapitel 3, d.h. der Satz aller möglichen Ergebnisse, und ein Ereignis ist eine Untermenge von $\Omega$. $A$ und $B$ sind Ereignisse mit $P(B)>0$. Wenn $B$ einmal bekannt ist, dass sie aufgetreten sind, sind die Ergebnisse noch möglich, die in $B$. Unter diesen, die Ergebnisse, für die $A$ auch auftritt, bilden die Kreuzung $A\cap B$. Die **bedingte Wahrscheinlichkeit von $A$ gegeben $B$** wird durch $P(A\mid B)$, gelesen "die Wahrscheinlichkeit von $A$ gegeben $B$" bezeichnet und ist

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

Beim Würfeln gilt $A=\{6\}$ und $B=\{2,4,6\}$. Daher erhalten wir $A\cap B=\{6\}$ und $P(A\mid B)=\dfrac{\frac16}{\frac12}=\dfrac13$, wie zuvor beim Abzählen der Fälle.

Die Aufteilung durch $P(B)$ gibt den Ergebnissen von $B$ eine Gesamtwahrscheinlichkeit von einem. Für den Stirb hat jedes der Stirbflächen $2$, $4$ und $6$ eine bedingte Wahrscheinlichkeit $\dfrac13$, und die Summe ist $1$. Da $A\cap B\subseteq B$, Monotonizität der Wahrscheinlichkeit (Kapitel 3) ergibt $P(A\cap B)\le P(B)$, so dass das Verhältnis zwischen Null und Eins liegt.

Die bedingte Wahrscheinlichkeit beantwortet Fragen, die "in der Erkenntnis, dass" oder "zwischen den... Bei der Einführungskontrolle ist die Wahrscheinlichkeit, dass ein gemeldetes Stück fehlerhaft ist, die bedingte Wahrscheinlichkeit eines "defekten" gegeben "gekennzeichneten" Stücks. Es ist die gleiche Idee wie die konditionierte Häufigkeit von Kapitel 1, mit den Wahrscheinlichkeiten anstelle der Häufigkeiten.
:::

:::esempio{titolo="Zwei Fragen zur selben Tabelle"}
$200$ Studenten, $50$ pendeln von außerhalb der Gegend. Unter diesen Pendlern fahren $20$ mit dem Zug. Von den $150$ Studenten, die vor Ort leben, fahren $10$ mit dem Zug. Lassen Sie $B$ das Ereignis sein, dass ein Schüler ein Pendler ist und $A$ das Ereignis, das ein Schüler mit dem Zug reist. Sie wählen eine zufällige Registrierung, so dass jede Anmeldung wahrscheinlich $\dfrac1{200}$ und die Wahrscheinlichkeit eines Ereignisses ist die Anzahl der entsprechenden Teilnehmer geteilt durch $200$.

| Gruppe | Mit dem Zug | Mit anderen Mitteln | Insgesamt |
| --- | ---: | ---: | ---: |
| Pendler | 20 | 30 | 50 |
| Gebietsansässige | 10 | 140 | 150 |
| Insgesamt | 30 | 170 | 200 |

Die Wahrscheinlichkeit, mit dem Zug zu fahren, da ein Schüler ein Pendler ist, wird unter den $50$ Pendlern berechnet, so dass die erste Zeile insgesamt geteilt wird. Die Wahrscheinlichkeit, ein Pendler zu sein, da ein Schüler mit dem Zug fährt, wird unter den $30$ Studenten berechnet, die mit dem Zug fahren, also teilen Sie sich durch die erste Spalte insgesamt. Der Zähler ist in beiden Berechnungen derselbe, weil er die gleichen $20$ Studenten zählt, Pendler, die mit dem Zug fahren.

$$
P(A\mid B)=\frac{20}{50}=\frac{2}{5},
\qquad
P(B\mid A)=\frac{20}{30}=\frac{2}{3}.
$$

::venn{nomi="A,B" ambiente="Ω" zone="ab" elementi="a:10;ab:20;b:30;u:140" titolo="A bezeichnet die eingeschriebenen Personen, die den Zug nutzen, B die Pendler. Von B liegen 20 in der Schnittmenge und 30 außerhalb von A."}
:::

:::osservazione
Wenn $\Omega$ endlich viele ebenso wahrscheinliche Ergebnisse hat, reduziert sich die Definition auf das Verhältnis von zwei Zählungen, $\dfrac{|A\cap B|}{|B|}$. Das Symbol $|\cdot|$ bezeichnet die Anzahl der Elemente im Menge. Tatsächlich $P(A\cap B)=\dfrac{|A\cap B|}{|\Omega|}$ und $P(B)=\dfrac{|B|}{|\Omega|}$, so dass der gemeinsame Faktor $\dfrac{1}{|\Omega|}$ im Verhältnis storniert.

Wenn Ergebnisse haben unterschiedliche Gewichte, werden die Gewichte der Ergebnisse anstelle der Zählungen hinzugefügt. Zum Beispiel gibt ein Würfel Wahrscheinlichkeit $\dfrac{1}{4}$, $6$ und Wahrscheinlichkeit $\dfrac{3}{20}$ zu jedem der anderen fünf Gesichter zu Gesicht. Das bekannte Ereignis enthält, angesichts eines gleichmäßigen Ergebnisses, Gesichter $2$, $4$, und $6$ mit Gesamtgewicht $\dfrac3{20}+\dfrac3{20}+\dfrac14=\dfrac{11}{20}$. Die bedingte Wahrscheinlichkeit von Gesicht $6$ ist daher $\dfrac{\frac14}{\frac{11}{20}}=\dfrac{5}{11}$.
:::

:::attenzione
Die Definition erfordert $P(B)>0$. Wenn eine normale Stanze gerollt wird und $B$ das Ereignis des Rollens $7$, dann $P(B)=0$ und $P(A\cap B)=0$ für alle $A$ ist. Das Verhältnis wird $\dfrac00$, was keine Zahl ist, so dass die Wahrscheinlichkeit von $B$ abhängig ist, nicht definiert. Die gleiche Schwierigkeit entsteht in einer Tabelle mit Zählungen, wenn die Gruppe, auf der wir konditionieren möchten, leer ist, d.h. wenn ihre Zeile oder Spalte total Null hat.
:::

## Gegenereignisse und Schranken für Wahrscheinlichkeiten

:::teorema{#complementi titolo="Gegenereignis unter der gegebenen Bedingung"}
Unter den Studenten in einer Abendsitzung, $70\%$ bestehen eine Prüfung. Dann bestehen $30\%$ der Schüler *in derselben Sitzung* nicht, weil jeder Schüler in der Sitzung entweder den Test bestanden hat oder nicht. Die gleiche Regel gilt für bedingte Wahrscheinlichkeiten.

$A$ und $B$ seien die Ereignisse mit $P(B)>0$, und $A^c$ sei die Ergänzung von $A$, das heißt, das Ereignis "$A$ kommt nicht vor" (Kapitel 3). Dann gilt

$$
P(A^c\mid B)=1-P(A\mid B).
$$

Tatsächlich sind die Ereignisse $A\cap B$ und $A^c\cap B$ unzusammenhängend, was bedeutet, dass sie keine gemeinsamen Ergebnisse haben, und ihre Vereinigung ist $B$. Durch Wahrscheinlichkeitsaddition (Kapitel 3), $P(A\cap B)+P(A^c\cap B)=P(B)$. Durch die Teilung durch $P(B)$ erhalten Sie $P(A\mid B)+P(A^c\mid B)=1$.
:::

:::esempio{titolo="Wechsel der Bezugsgruppe"}
Von $100$ Quittungen beziehen sich $40$ auf Online-Bestellungen. Es wurden Korrekturen zu $12$ Online-Bestelleinnahmen und $6$ Belegen für andere Bestellungen vorgenommen. $A$ sei das Ereignis, dass eine Quittung korrigiert wurde und $B$ das Ereignis, dass die Bestellung online platziert wurde, so $B^c$ ist das Ereignis, dass die Bestellung nicht online platziert wurde. Die Änderung des Zustandes von $B$ auf $B^c$ ändert den Nenner von $40$ auf $100-40=60$. Es gilt

$$
P(A\mid B)=\frac{12}{40}=\frac{3}{10},
\qquad
P(A\mid B^c)=\frac{6}{60}=\frac{1}{10}.
$$

Die Ergänzung der ersten Wahrscheinlichkeit ist $P(A^c\mid B)=1-\dfrac3{10}=\dfrac{7}{10}$, und es bezieht sich immer noch auf Online-Einnahmen. Unter den $40$ Online-Einnahmen wurden $40-12=28$ nicht korrigiert und $\dfrac{28}{40}=\dfrac7{10}$. Die Wahrscheinlichkeit $P(A\mid B^c)=\dfrac{1}{10}$ betrifft stattdessen Quittungen für die anderen Aufträge, so dass sie nicht von $P(A\mid B)$ erhalten werden kann und von $1-P(A\mid B)=\dfrac{7}{10}$ abweicht.
:::

:::osservazione
$P(A)=0{,}7$ und $P(B)=0{,}6$. Die Wahrscheinlichkeit eines Schnitts darf $0{,}6$ nicht überschreiten, da $A\cap B$ in $B$ enthalten ist. Sie kann nicht mal unter $0{,}3$ fallen. Wenn es $P(A\cap B)=0{,}2$ wäre, würde die Union für die Formel des Einschlusses und Ausschlusses von Kapitel 3 wahrscheinlich $0{,}7+0{,}6-0{,}2=1{,}1$ sein, während keine Wahrscheinlichkeit eines übersteigt. Daher kann $P(A\cap B)$ nur eine Zahl zwischen $0{,}3$ und $0{,}6$ gültig sein.

$A$ und $B$ teilen $\Omega$ in vier Regionen: $A\cap B$, $A$ außerhalb $B$, $B$ außerhalb $A$ und beides außerhalb. Die Einstellung $x=P(A\cap B)$, die vier Regionen haben Wahrscheinlichkeiten

$$
x,\qquad P(A)-x,\qquad P(B)-x,\qquad 1-P(A)-P(B)+x.
$$

Der letzte Wert wird durch Subtraktion der anderen drei Wahrscheinlichkeiten von einer ermittelt. Jede Wahrscheinlichkeit ist nicht negativ. Die erste und letzte geben $x\ge0$ und $x\ge P(A)+P(B)-1$; die zweite und dritte geben $x\le P(A)$ und $x\le P(B)$. Daher gilt

$$
\max\{0,P(A)+P(B)-1\}\le x\le\min\{P(A),P(B)\}.
$$

Diese Grenzen entscheiden, ob ein $P(A\cap B)$ zugewiesener Wert möglich ist.
:::

:::esempio{titolo="Rekonstruktion einer Tabelle aus drei Wahrscheinlichkeiten"}
Lassen Sie $A$ das Ereignis sein, dass eine Anfrage dringend ist und $B$ das Ereignis, dass es online eingereicht wird. Jede nicht online eingereichte Anfrage wird persönlich eingereicht, so dass "in Person" die Ereignis $B^c$ ist. Es gibt $P(A)=0{,}4$, $P(B)=0{,}6$ und $P(A\cap B)=0{,}3$.

Die dringenden Anfragen wiegten $0{,}4$ und die dringenden und Online-Anfragen wiegten $0{,}3$, so dass die dringenden Anfragen an der Tür $0{,}4-0{,}3=0{,}1$. Dieser Wert ist ein Anteil aller Anfragen. Ebenso wie Online-Anfragen und nicht dringende Anfragen wiegen $0{,}6-0{,}3=0{,}3$. Für Anfragen an die Tür bleibt ein Gewicht von $1-0{,}3-0{,}1-0{,}3=0{,}3$ übrig und nicht dringend. Die vollständige Tabelle ist daher

| Kanal | Dringend | Nicht dringend | Insgesamt |
| --- | ---: | ---: | ---: |
| Online | $0{,}3$ | $0{,}3$ | $0{,}6$ |
| Shop | $0{,}1$ | $0{,}3$ | $0{,}4$ |
| Insgesamt | $0{,}4$ | $0{,}6$ | $1$ |

Jede Zelle der Tabelle enthält die Wahrscheinlichkeit, dass zwei Ereignisse zusammen auftreten, berechnet über alle Anfragen. Eine solche Wahrscheinlichkeit wird als gemeinsame Wahrscheinlichkeit bezeichnet, wie die gemeinsame Häufigkeit von Kapitel 1. Bedingte Wahrscheinlichkeiten werden durch Division einer Zelle durch die Summe ihrer Zeile oder Spalte ermittelt. Da man weiß, dass eine Anfrage an der Tür steht, ist die Wahrscheinlichkeit, dass sie dringend ist, $\dfrac{0{,}1}{0{,}4}=\dfrac14$, mit Ausnahme der gemeinsamen Wahrscheinlichkeit $0{,}1$. Da eine Anfrage online ist, ist die Wahrscheinlichkeit, dass sie dringend ist, $\dfrac{0{,}3}{0{,}6}=\dfrac12$.

::grafico{assi=0 xmin=-0.6 xmax=10.6 ymin=-1.4 ymax=10.6 poligoni="0,0 6,0 6,5 0,5;6,0 10,0 10,2.5 6,2.5" linee="0,0 10,0 10,10 0,10 0,0;6,0 6,10;0,5 6,5;6,2.5 10,2.5" etichette="1.3,2.3,urgenti 0,3;1,7.3,non urgenti 0,3;6.6,1,urgenti 0,1;6.4,6,non urgenti 0,3;2.2,-0.9,Online;7,-0.9,Sportello" titolo="Die Grundseiten der beiden Säulen sind $P(B)=0{,}6$ und $P(B^c)=0{,}4$. Die farbigen Teile haben die Höhen $P(A\mid B)=\dfrac{1}{2}$ und $P(A\mid B^c)=\dfrac{1}{4}$. Damit ist jede Rechteckfläche gleich der darin angegebenen gemeinsamen Wahrscheinlichkeit."}
:::

## Multiplikationssatz und Baumdiagramme

::::teorema{#prodotto titolo="Multiplikationssatz"}
In der Tabelle der Anfragen werden $60\%$ online eingereicht und unter Online-Anfragen sind die Hälfte dringend. Die Online-Anfragen und dringenden Anfragen sind somit die Hälfte des $60\%$, d. h. $0{,}6\cdot\dfrac12=0{,}3$, der Wert der Tabelle.

Wenn $P(A)>0$, die Wahrscheinlichkeit, dass sowohl $A$ und $B$ auftreten, ist

$$
P(A\cap B)=P(A)P(B\mid A).
$$

Für drei Ereignisse, wenn $P(A)>0$ und $P(A\cap B)>0$, dann

$$
P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B).
$$

Jeder Faktor nach dem ersten ist von allen Ereignissen abhängig, die ihm vorausgehen, so dass der dritte Faktor die Bedingung $A\cap B$ hat. Zum Beispiel werden drei Kugeln aus einer Urne mit drei roten Kugeln und zwei blauen Kugeln gezogen, ohne sie zurück zu setzen. Die erste ist rot mit Wahrscheinlichkeit $\dfrac35$. Nach einem roten, zwei roten Kugeln bleiben unter vier, und nach zwei roten, eine rote bleibt unter drei. Alle drei Kugeln sind rot mit Wahrscheinlichkeit $\dfrac35\cdot\dfrac24\cdot\dfrac13=\dfrac1{10}$.

Die Regel wird für Versuche in mehreren Stufen, wie z.B. aufeinanderfolgende Ziehungen oder Inspektionen in Folge, verwendet, in denen jede Stufe von den früheren abhängt.

:::dimostrazione
Für zwei Ereignisse ergibt die Definition der bedingten Wahrscheinlichkeit $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$. Da $P(A)>0$, multiplizieren beide Seiten mit $P(A)$ gibt die Formel.

Für drei Ereignisse, die Formel nur mit $A\cap B$ an Stelle von $A$ und $C$ an Stelle von $B$ erhalten. Da $P(A\cap B)>0$, es ist $P(A\cap B\cap C)=P(A\cap B)P(C\mid A\cap B)$. Schließlich ersetzen $P(A\cap B)$ durch $P(A)P(B\mid A)$.
:::
::::

:::esempio{titolo="Baumdiagramm für zwei Ziehungen"}
Eine Urne enthält drei rote Kugeln und zwei blaue Kugeln. Ziehen Sie zweimal ohne Zurücklegen, das heißt, ohne den ersten Ball wieder in die Urne zu setzen. $R_i$ und $B_i$ bezeichnen die Ereignisse "rot auf Zug $i$" und "blau auf Zug $i$".

Ein Experiment in mehreren Stufen wird als Baum gezeichnet. Von jedem Punkt, genannt Knoten, verlassen Zweige für die möglichen Ergebnisse der nächsten Stufe, und jeder Zweig trägt die Wahrscheinlichkeit dieses Ergebnisses angesichts des bereits aufgenommenen Pfades. Der Knoten, an dem ein vollständiger Pfad endet, wird Blatt genannt, und jedes Blatt entspricht einem einzelnen Pfad vom Startknoten. Auf der ersten Ebene des Baumes haben die Zweige Wahrscheinlichkeit $\dfrac{3}{5}$ und $\dfrac{2}{5}$. Auf der zweiten Ebene hängt die Zusammensetzung der Urne vom bereits genommenen Zweig ab. Nach einer ersten roten, zwei roten und zwei blauen Kugeln bleiben, so dass die beiden ausgehenden Zweige haben Wahrscheinlichkeit $\dfrac24=\dfrac12$ jeder. Nach einem ersten Blau bleiben drei Rot und ein Blau, so dass der zu Rot führende Zweig Wahrscheinlichkeit $\dfrac34$ hat und der Zweig zu Blau $\dfrac14$ führt.

::grafico{assi=0 xmin=-0.8 xmax=12 ymin=-0.6 ymax=6.5 linee="0,3 4,4.7;0,3 4,1.3;4,4.7 8,5.9;4,4.7 8,3.8;4,1.3 8,2.1;4,1.3 8,0.1" punti="0,3,pieno;4,4.7,pieno;4,1.3,pieno;8,5.9,pieno;8,3.8,pieno;8,2.1,pieno;8,0.1,pieno" etichette="1.45,4.08,⅗;1.45,1.62,⅖;5.55,5.68,½;5.55,3.65,½;5.55,2.33,¾;5.55,0.05,¼;8.2,5.9,rossa rossa;8.2,3.8,rossa blu;8.2,2.1,blu rossa;8.2,0.1,blu blu" titolo="Zweigwahrscheinlichkeiten bei zwei Ziehungen ohne Zurücklegen. Die vier Blätter stehen für die möglichen Reihenfolgen."}

Die Wahrscheinlichkeit jedes Blattes wird durch die Multiplikationsregel erreicht, die die Wahrscheinlichkeiten der Zweige entlang des Pfades multipliziert. Die Blätter "rot, blau" und "blau, rot" sind disjoint, so dass die Wahrscheinlichkeit, zwei verschiedene Farben zu zeichnen, die Summe der beiden Pfade ist.

$$
\begin{aligned}
P(R_1\cap B_2)&=\frac{3}{5}\cdot\frac{2}{4}=\frac{3}{10},\\[6pt]
P(B_1\cap R_2)&=\frac{2}{5}\cdot\frac{3}{4}=\frac{3}{10},\\[6pt]
P(\text{zwei verschiedene Farben})&=\frac{3}{10}+\frac{3}{10}=\frac{3}{5}.
\end{aligned}
$$
:::

:::osservazione
Die Zweige "zweite Rot" und "zweite Blau" verlassen den Knoten "erste Rot", mit Wahrscheinlichkeiten $\dfrac12$ und $\dfrac12$, und die Summe ist eins. Tatsächlich ist nach einem ersten Rot der zweite Ball entweder rot oder blau, und es kann nicht beides sein. Das gleiche gilt für jeden mit positiver Wahrscheinlichkeit erreichten Knoten, weil die Zweige, die ihn verlassen, den Ergebnissen entsprechen, die einander ausschließen und alle noch möglichen Fälle abdecken, d.h. sie bilden eine Partition im Sinne von Kapitel 3.

Wenn ein Ereignis eine Zwischenstufe betrifft, ist seine Wahrscheinlichkeit die Summe der Blätter, die durch diese Stufe gehen. In der Urne wird beispielsweise die Wahrscheinlichkeit eines ersten Blaus durch das Hinzufügen der beiden Blätter, die mit Blau beginnen, wiedergefunden:

$$
\frac{2}{5}\cdot\frac{3}{4}+\frac{2}{5}\cdot\frac{1}{4}=\frac{3}{10}+\frac{1}{10}=\frac{2}{5}.
$$

Das Ergebnis ist die Wahrscheinlichkeit des Zweigs "erster blau", weil die beiden Zweige, die es Summe zu einem.
:::

:::esempio{titolo="Randwahrscheinlichkeit der zweiten Ziehung"}
Er holt sich die Urne mit drei roten und zwei blauen Kugeln. Es wird die Wahrscheinlichkeit gefordert, dass der zweite Ball rot ist, ohne die Farbe des ersten zu kennen. Diese Wahrscheinlichkeit ohne Bedingungen wird als Randwahrscheinlichkeit von $R_2$ bezeichnet, wie die marginalen Häufigkeiten des Kapitels 1. Um eine zweite rote gibt es die beiden Routen "rot, rot" und "blau, rot." Sie sind getrennt, also addieren sie:

$$
P(R_2)=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac3{10}+\frac3{10}=\frac35.
$$

Das Ergebnis entspricht dem anfänglichen Anteil an roten Kugeln. Tatsächlich wird ein gegebener Ball mit Wahrscheinlichkeit $\dfrac45\cdot\dfrac14=\dfrac15$ an zweiter Stelle gezogen, weil er nicht beim ersten Ziehen herauskommen darf, was mit Wahrscheinlichkeit $\dfrac45$ geschieht, und er muss dann aus den vier ausgewählt werden, die übrig bleiben. Die Berechnung hält für jeden Ball und es gibt drei rote Kugeln, also $P(R_2)=3\cdot\dfrac15=\dfrac35$.

Bei der ersten Farbe ist die Wahrscheinlichkeit eines roten zweiten Ziehens $\dfrac24$ nach einem roten und $\dfrac34$ nach einem blauen. Es gibt also zwei verschiedene Fragen über die zweite Ziehung. Wenn das erste Ergebnis unbekannt ist, fügen Sie die Wahrscheinlichkeiten beider Pfade hinzu. Wenn es bekannt ist, lesen Sie die Wahrscheinlichkeit auf dem Zweig, der diesen Knoten verlässt.
:::

## Unabhängigkeit zweier Ereignisse

:::definizione{#indipendenza titolo="Unabhängige Ereignisse"}
In der Pendlertabelle ist die Wahrscheinlichkeit, dass der Zug $\dfrac{30}{200}=0{,}15$ unter allen Teilnehmern und $\dfrac{20}{50}=0{,}4$ unter den Pendlern. Da ein Schüler ein Pendler ist, ändert sich die Wahrscheinlichkeit, mit dem Zug zu fahren. Wenn stattdessen die Information $B$ die Wahrscheinlichkeit von $A$ unverändert lässt, d.h. $P(A\mid B)=P(A)$, werden die Ereignisse unabhängig genannt. Die Multiplikation um $P(B)$ und die Multiplikationsregel verwendend, wird die Bedingung $P(A\cap B)=P(A)P(B)$.

Die Ereignisse $A$ und $B$ sind **unabhängig** wenn

$$
P(A\cap B)=P(A)P(B).
$$

Zwei Ereignisse, die nicht unabhängig sind, werden abhängig genannt. In der Tabelle der Pendler $P(A\cap B)=\dfrac{20}{200}=0{,}1$, während $P(A)P(B)=0{,}15\cdot0{,}25=0{,}0375$ dann "Zug" und "Pendler" sind abhängig.

Im Vergleich zu $P(A\mid B)=P(A)$ hat die Produktform zwei Vorteile. Es ist symmetrisch, so dass es auch sagt, dass $P(B\mid A)=P(B)$, wenn $P(A)>0$. Sie gilt auch, wenn eine der Wahrscheinlichkeiten gleich Null ist. Wenn $P(B)=0$, dann $P(A\cap B)=0$ weil $A\cap B\subseteq B$, und das Produkt $P(A)P(B)$ ist auch Null, so ist ein Ereignis der Wahrscheinlichkeit Null unabhängig von jedem Ereignis.

Wenn zwei Ereignisse unabhängig sind, ist die Wahrscheinlichkeit, dass beide auftreten, das Produkt der beiden Wahrscheinlichkeiten. Dies ist der Fall von wiederholten Versuchen, wie z. B. von Würfen einer Münze, von denen die Binomialverteilung in Kapitel 5 abgeleitet ist.
:::

:::esempio{titolo="Überprüfung an den Seiten eines Würfels"}
Wirf einen fairen Tod. Lassen Sie $A=\{2,4,6\}$ das Ereignis des Rollens einer geraden Zahl und $B=\{3,6\}$ das Ereignis des Rollens eines Vielfachen von drei sein. Das einzige Gesicht ist bei beiden üblich $6$, also

$$
P(A\cap B)=\frac{1}{6}
=\frac{1}{2}\cdot\frac{1}{3}
=P(A)P(B).
$$

Die Ereignisse sind unabhängig, obwohl sie die gleiche Rolle betreffen. Dass ein Vielfaches von drei gerollt wurde, lässt zwei ebenso wahrscheinliche Möglichkeiten, $3$ und $6$, eine ungerade und eine sogar. $P(A\mid B)=\dfrac12$, gleich $P(A)$.
:::

::::teorema{#indipendenza-complementari titolo="Unabhängigkeit und Gegenereignisse"}
Für die Würfel im Beispiel ist $A^c=\{1,3,5\}$ das Ereignis des Rollens einer ungeraden Zahl, und $A^c\cap B=\{3\}$ hat Wahrscheinlichkeit $\dfrac16$. Das Produkt ist auch $P(A^c)P(B)=\dfrac12\cdot\dfrac13=\dfrac16$, also $A^c$ und $B$ sind auch unabhängig.

Wenn $A$ und $B$ unabhängig sind, sind auch die Paare $(A^c,B)$, $(A,B^c)$ und $(A^c,B^c)$ unabhängig.

Das Theorem wird verwendet, wenn Unabhängigkeit für die operativen Ereignisse bekannt ist und die Frage betrifft Fehler. Wenn z. B. zwei Geräte unabhängig mit Wahrscheinlichkeit $0{,}9$ und $0{,}8$ arbeiten, funktioniert der erste und der zweite mit Wahrscheinlichkeit $0{,}9\cdot0{,}2=0{,}18$, und die beiden Geräte sind zusammen mit Wahrscheinlichkeit $0{,}1\cdot0{,}2=0{,}02$ ausgefallen.

::grafico{assi=0 xmin=-1.4 xmax=6.4 ymin=-1 ymax=6.4 poligoni="0,0 3,0 3,2 0,2" linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;0,2 6,2" etichette="0.6,0.9,A∩B  ⅙;3.5,0.9,Aᶜ∩B  ⅙;0.6,3.9,A∩Bᶜ  ⅓;3.5,3.9,Aᶜ∩Bᶜ  ⅓;1.3,-0.6,A  ½;4.3,-0.6,Aᶜ  ½;-1.2,0.9,B  ⅓;-1.2,3.9,Bᶜ  ⅔" titolo="Rechteck der Fläche $1$ für einen Würfelwurf mit $A=\{2,4,6\}$ und $B=\{3,6\}$. Die Breiten betragen $P(A)$ und $P(A^c)$, die Höhen $P(B)$ und $P(B^c)$. Wegen der Unabhängigkeit von $A$ und $B$ ergibt das Produkt der zugehörigen Randwahrscheinlichkeiten jede Rechteckfläche."}

:::dimostrazione
Die Ereignisse $A\cap B$ und $A^c\cap B$ sind unzusammenhängend und ihre Vereinigung ist $B$, also $P(A^c\cap B)=P(B)-P(A\cap B)$. Da $A$ und $B$ sind unabhängig, $P(A\cap B)=P(A)P(B)$ und somit

$$
\begin{aligned}
P(A^c\cap B)&=P(B)-P(A)P(B)\\[6pt]
&=P(B)\bigl(1-P(A)\bigr)=P(B)P(A^c).
\end{aligned}
$$

Die gleiche Berechnung mit den Rollen $A$ und $B$ ausgetauscht zeigt, dass $A$ und $B^c$ unabhängig sind. Die erste Berechnung auf das unabhängige Paar $(A,B^c)$, mit $B^c$ statt $B$, zeigt, dass $A^c$ und $B^c$ unabhängig sind.
:::
::::

:::attenzione
Zwei disjoint Ereignisse der positiven Wahrscheinlichkeit sind abhängig, denn wenn man bekannt ist, dass sie stattgefunden haben, wird das andere unmöglich. In einer einzigen Würfelrolle haben die Ereignisse des Rollens $1$ und des Rollens $2$ leere Schnittpunkte, so dass ihre Schnittpunkte Wahrscheinlichkeit Null haben. Das Produkt ihrer Wahrscheinlichkeiten ist jedoch $\dfrac16\cdot\dfrac16=\dfrac{1}{36}$.
:::

## Zerlegungen und totale Wahrscheinlichkeit

::::teorema{#totale titolo="Satz der totalen Wahrscheinlichkeit"}
Für die Urne mit drei roten Kugeln und zwei blauen Kugeln wurde die Wahrscheinlichkeit eines roten zweiten Ziehens durch zwei Wege erreicht:

$$
P(R_2)=P(R_2\mid R_1)P(R_1)+P(R_2\mid B_1)P(B_1)=\frac24\cdot\frac35+\frac34\cdot\frac25=\frac35.
$$

Die beiden Bedingungen $R_1$ und $B_1$ schließen einander aus und decken alle Fälle ab. Die folgende Formel erweitert diese Berechnung auf eine beliebige Anzahl von Gruppen.

Wie in Kapitel 3 ist eine **Partition** des Beispielraums eine Familie von zweiweise voneinander abweichenden Ereignissen, d.h. sich gegenseitig ausschließenden Ereignissen, deren Einheit $\Omega$ ist. $B_1,\ldots,B_r$ seien die Ereignisse einer Partition, mit $P(B_i)>0$ für jeden Index $i$. Für jede Ereignis $A$,

$$
P(A)=\sum_{i=1}^{r} P(A\mid B_i)P(B_i).
$$

Die Zahl $P(B_i)$ ist der Anteil der Gruppe $B_i$, und die Zahl $P(A\mid B_i)$ ist die Wahrscheinlichkeit von $A$ innerhalb dieser Gruppe. Die Formel ist daher ein gewichtetes Mittel der bedingten Wahrscheinlichkeiten, wobei die Gewichte den Anteilen der Gruppen entsprechen. Es ist dieselbe Regel, die die relative Häufigkeit der kombinierten Gruppen in Kapitel 1 gibt.

:::dimostrazione
Jedes Ergebnis in $A$ gehört genau zu einer Gruppe $B_i$. Die Ereignisse $A\cap B_i$ sind also zweiweise disjoint und ihre Vereinigung ist $A$. Durch zusätzliches, $P(A)$ ist die Summe der Wahrscheinlichkeiten $P(A\cap B_i)$. Da alle $P(B_i)$ positiv sind, gibt die Multiplikationsregel $P(A\cap B_i)=P(B_i)P(A\mid B_i)$ für jeden $i$ und das Substituieren gibt die Formel.
:::
::::

:::esempio{titolo="Drei Fertigungslinien mit unterschiedlichen Produktionsmengen"}
Die Produktionslinien $B_1$, $B_2$ und $B_3$ liefern $50\%$, $30\%$ bzw. $20\%$ der Produkte. Die Ablehnungsraten betragen $2\%$, $5\%$ bzw. $10\%$, beispielsweise $2\%$ der Positionen aus der ersten Zeile werden abgelehnt. Wählen Sie ein zufälliges Stück und geben Sie mit $S$ das Ereignis "das Stück wird verworfen" an, dann $P(S\mid B_1)=0{,}02$, $P(S\mid B_2)=0{,}05$ und $P(S\mid B_3)=0{,}10$. Jedes Element kommt von genau einer Zeile, so dass die drei Zeilen eine Partition bilden und die Gesamtwahrscheinlichkeit ist

$$
\begin{aligned}
P(S)&=0{,}50\cdot0{,}02+0{,}30\cdot0{,}05+0{,}20\cdot0{,}10\\[6pt]
&=0{,}010+0{,}015+0{,}020=0{,}045.
\end{aligned}
$$

Die Abbildung zeigt die gleiche Berechnung für $1000$ Positionen. Die erste Linie produziert $500$ Stücke und entfernt $2\%$, das heißt $10$; ebenso $300\cdot0{,}05=15$ und $200\cdot0{,}10=20$. Diese Zahlen werden als erwartete Ablehnungen bezeichnet, weil sie die Zahlen sind, die genau den Wahrscheinlichkeiten entsprechen; unter $1000$ tatsächlichen Elementen kann jede Zeile einige mehr oder weniger ablehnen. In Kapitel 5 wird dieser Wert als allgemeiner Name des Erwartungswertes angegeben.

::grafico{xmin=-0.28 xmax=3.7 ymin=0 ymax=24 nomi="i,n" poligoni="0.72,0 1.28,0 1.28,10 0.72,10;1.72,0 2.28,0 2.28,15 1.72,15;2.72,0 3.28,0 3.28,20 2.72,20" etichette="0.94,11,10;1.94,16,15;2.94,21,20" titolo="Erwartete Ausschussteile unter 1000 produzierten Teilen. Die Achse i bezeichnet die Produktionslinie, n die Anzahl der Ausschussteile. Die Höhen summieren sich zu 45."}

Die erste Zeile produziert mehr Elemente als die dritte, so dass ihre Ablehnungsrate mehr Gewicht in der Summe trägt. Der Wert $0{,}045$ liegt zwischen dem niedrigsten, $0{,}02$, und dem höchsten, $0{,}10$, weil ein mit positiven Gewichten gewichteter Durchschnitt immer zwischen dem kleinsten und dem größten liegt.
:::

:::osservazione
Eine Partition kann eine Null-Wahrscheinlichkeitsgruppe enthalten, zum Beispiel eine vierte Linie für Wartung. Für diese Gruppe ist die bedingte Wahrscheinlichkeit nicht definiert, aber ihre Kreuzung mit $A$ hat Wahrscheinlichkeit Null, weil sie in einem Fall der Wahrscheinlichkeit Null enthalten ist. Der Beitrag zur Gesamtwahrscheinlichkeit beträgt daher Null. Es genügt daher, die Formel nur für die Kategorien mit positivem Gewicht anzuwenden.
:::

:::osservazione
Mit zwei Gruppen $B$ und $B^c$ ergibt die Formel auch eine fehlende bedingte Wahrscheinlichkeit. Für die drei Linien, lass $B=B_1$ die erste Linie sein. Sie kennen $P(S)=0{,}045$, $P(B)=0{,}5$ und $P(S\mid B)=0{,}02$, und Sie wollen die Abweichungsrate der Stücke der anderen beiden Linien, das heißt $P(S\mid B^c)$. Die Formel mit zwei Gruppen gibt $0{,}045=0{,}02\cdot0{,}5+P(S\mid B^c)\cdot0{,}5$, dann $P(S\mid B^c)=\dfrac{0{,}045-0{,}010}{0{,}5}=0{,}07$.

Für jedes Ereignis $B$, wenn $0<P(B)<1$ und $P(A)$, $P(B)$ und $P(A\mid B)$ bekannt sind, wird die Formel $P(A)=P(A\mid B)P(B)+P(A\mid B^c)\bigl(1-P(B)\bigr)$ für $P(A\mid B^c)$ gelöst:

$$
P(A\mid B^c)=\frac{P(A)-P(A\mid B)P(B)}{1-P(B)}.
$$

Der Zähler ist die Wahrscheinlichkeit von $A\cap B^c$, d.h. ein Anteil der gesamten Grundgesamtheit (in den Linien, $0{,}015+0{,}020=0{,}035$). Die Teilung durch $P(B^c)=1-P(B)$ drückt diesen Anteil nur im Verhältnis zur Gruppe außerhalb $B$ aus.
:::

## Umkehrung der Bedingung

::::teorema{#bayes titolo="Satz von Bayes"}
In den drei Linien die Formel der Gesamtwahrscheinlichkeit beginnt mit den Abweichungen von den Abständen $P(S\mid B_i)$ und gibt $P(S)=0{,}045$. Die entgegengesetzte Frage beginnt mit einem abgelehnten Punkt und fragt, aus welcher Zeile es kam, das heißt, es fragt nach $P(B_i\mid S)$. Für die dritte Zeile ist die Antwort das Verhältnis zwischen ihrem Beitrag zu den Abfällen, $0{,}020$, und der Gesamtabweichungswahrscheinlichkeit, $0{,}045$, d.h. $\dfrac49$. Bayes' Satz schreibt dieses Verhältnis im Allgemeinen.

$B_1,\ldots,B_r$ seien die Ereignisse einer Partition mit positiven Wahrscheinlichkeiten, und $A$ sei ein Ereignis mit $P(A)>0$. Nach Beobachtung von $A$ ist die Wahrscheinlichkeit der Gruppe $B_j$

$$
P(B_j\mid A)
=\frac{P(A\mid B_j)P(B_j)}
       {\displaystyle\sum_{i=1}^{r}P(A\mid B_i)P(B_i)}.
$$

Die Menge $P(B_j)$ ist die **prior**-Wahrscheinlichkeit der Gruppe, d.h. ihre Wahrscheinlichkeit vor der Beobachtung. Die Menge $P(B_j\mid A)$ ist die **-posterior** Wahrscheinlichkeit, berechnet nach dem Lernen, dass $A$ aufgetreten ist. Das Theorem gibt die Wahrscheinlichkeit einer Ursache (die Linie, von der ein Gegenstand stammt, ein Defekt) nach der Beobachtung einer seiner Auswirkungen (Abweisung, eine Flagge von einer Inspektion).

:::dimostrazione
Durch die Definition der bedingten Wahrscheinlichkeit, $P(B_j\mid A)=\dfrac{P(B_j\cap A)}{P(A)}$. Durch die Multiplikationsregel für Gruppe $B_j$ beträgt der Zähler $P(B_j\cap A)=P(B_j)P(A\mid B_j)$. Nach dem Gesetz der Gesamtwahrscheinlichkeit ist der Nenner $P(A)=\sum_{i=1}^{r}P(A\mid B_i)P(B_i)$.
:::
::::

:::esempio{titolo="Herkunft eines aussortierten Teils"}
In den drei Linien ist der Beitrag der dritten zu den Ab fällen $P(S\cap B_3)=0{,}20\cdot0{,}10=0{,}020$, so dass zwischen den abgeworfenen Teilen der Anteil der dritten Linie

$$
P(B_3\mid S)=\frac{0{,}020}{0{,}045}=\frac{4}{9}.
$$

Ebenso wie $P(B_1\mid S)=\dfrac{0{,}010}{0{,}045}=\dfrac29$ und $P(B_2\mid S)=\dfrac{0{,}015}{0{,}045}=\dfrac13$. Die dritte Linie liefert $20\%$ der Produktion, aber ihre Abweichungsrate $0{,}10$ übersteigt die Gesamtquote $0{,}045$. Deshalb übersteigt sein Anteil an den Abfällen $\dfrac{4}{9}\approx0{,}44$ seinen Produktionsanteil.

::grafico{xmin=-0.2 xmax=3.8 ymin=0 ymax=50 nomi="i,%" poligoni="0.6,0 0.95,0 0.95,50 0.6,50;1.6,0 1.95,0 1.95,30 1.6,30;2.6,0 2.95,0 2.95,20 2.6,20" linee="1.05,0 1.05,22.22 1.4,22.22 1.4,0;2.05,0 2.05,33.33 2.4,33.33 2.4,0;3.05,0 3.05,44.44 3.4,44.44 3.4,0" etichette="0.6,46,50;1.06,24,22;1.6,32,30;2.06,35,33;2.6,22,20;3.06,46,44" titolo="Für jede Linie $i$ zeigt der farbige Balken den Produktionsanteil $P(B_i)$, der leere den Anteil am Ausschuss $P(B_i\mid S)$, jeweils in Prozent. Die bedingten Anteile nach Beobachtung des Ausschusses sind $\dfrac{2}{9}$, $\dfrac{1}{3}$ und $\dfrac{4}{9}$."}
:::

:::osservazione
Zwei Linien haben Produktionsquoten von $0{,}9$ und $0{,}1$ sowie Abweichungen von $0{,}02$ und $0{,}10$. Erzeugnisse $P(S\mid B_i)P(B_i)$ gültig $0{,}02\cdot0{,}9=0{,}018$ und $0{,}10\cdot0{,}1=0{,}010$. Ein Stück wird daher wahrscheinlicher aus der ersten Linie entfernt, obwohl das zweite Stück die höchste Abweichungsrate aufweist.

Um die hinteren Wahrscheinlichkeiten mehrerer Gruppen bei demselben Ereignis $A$ zu ordnen, genügt es, die Produkte $P(A\mid B_i)P(B_i)$ zu vergleichen. Tatsächlich haben alle hinteren Wahrscheinlichkeiten den gleichen positiven Nenner $P(A)$.
:::

:::esempio{titolo="Aktualisierung nach zwei Beobachtungen"}
Es wird eine Wahl zwischen zwei Urnen mit gleicher Wahrscheinlichkeit getroffen. Die erste enthält drei rote Bälle und eine blaue, die zweite eine rote und drei blaue. Hier $B_1$ und $B_2$ die Wahl der ersten und zweiten Urne angeben und $R_1$ und $R_2$ Ereignisse "rot bei der ersten Ziehung" und "rot bei der zweiten Ziehung." Aus der Wahlurne werden zwei Kugeln mit Rekonstruktion extrahiert, das heißt, indem man den ersten Ball vor der zweiten Ziehung wieder in die Urne zurückbringt.

Sobald die Urne gewählt wurde, stellt der Ersatz seine Zusammensetzung wieder her, so dass die zweite Ziehung die gleiche Wahrscheinlichkeit hat, rot zu sein, egal welche Farbe die erste hat. Daher gilt

$$
P(R_1\cap R_2\mid B_1)=\frac34\cdot\frac34=\frac9{16},
\qquad
P(R_1\cap R_2\mid B_2)=\frac14\cdot\frac14=\frac1{16}.
$$

Bayes' Satz gibt

$$
P(B_1\mid R_1\cap R_2)
=\frac{\tfrac12\cdot\tfrac9{16}}
       {\tfrac12\cdot\tfrac9{16}+\tfrac12\cdot\tfrac1{16}}
=\frac9{10}.
$$

Nach einem einzigen roten Ziehen sind die Produkte $P(R_1\mid B_i)P(B_i)$ $\dfrac12\cdot\dfrac34=\dfrac38$ für die erste Urne und $\dfrac12\cdot\dfrac14=\dfrac18$ für die zweite, so dass sie im Verhältnis $3$ zu $1$, und die erste Urne hat hintere Wahrscheinlichkeit $\dfrac{\frac38}{\frac38+\frac18}=\dfrac34$. Die zweite Rothaarige erhöht das Verhältnis auf $9$ zu $1$, und die Wahrscheinlichkeit der ersten Urne steigt auf $\dfrac9{10}$.

Ohne zu wissen, welche Urne gewählt wurde, sind die beiden Ziehungen jedoch abhängig. Nach dem Gesetz der Gesamtwahrscheinlichkeit, $P(R_2)=\dfrac12\cdot\dfrac34+\dfrac12\cdot\dfrac14=\dfrac12$ und $P(R_1\cap R_2)=\dfrac12\cdot\dfrac9{16}+\dfrac12\cdot\dfrac1{16}=\dfrac5{16}$. $P(R_2\mid R_1)=\dfrac{\frac5{16}}{\frac12}=\dfrac58$, die sich von $P(R_2)=\dfrac12$ unterscheidet. Eine erste rote Urne macht es wahrscheinlicher, mit mehr roten, und damit auch eine zweite rote Urne.

Nach $n$ aufeinanderfolgenden roten Ziehungen beträgt das Verhältnis der Produkte für die beiden Urnen $\left(\dfrac34\right)^n$ bis $\left(\dfrac14\right)^n$, oder $3^n$ bis $1$. Die hintere Wahrscheinlichkeit der ersten Urne ist daher $\dfrac{3^n}{3^n+1}$.

::grafico{xmin=-0.3 xmax=4.6 ymin=0 ymax=100 nomi="n,%" punti="0,50;1,75;2,90;3,96.43;4,98.78" segmenti="1,0,1,75;2,0,2,90;3,0,3,96.43;4,0,4,98.78" etichette="0.15,45,50%;1.15,70,75%;2.15,85,90%" titolo="A-posteriori-Wahrscheinlichkeit der ersten Urne in Prozent nach $n$ roten Kugeln in Folge. Die Werte sind $\dfrac{3^n}{3^n+1}$ für $n=0,1,2,3,4$."}
:::

## Klassifikatoren und Basisraten

:::definizione{#classificatori titolo="Sensitivität, Spezifität und Vorhersagewerte"}
Eine automatische Inspektion prüft jedes Element und entweder flaggt es als defekt oder nicht. Von $100$ defekten Artikeln flattert es $90$ und lässt $10$ durch; von $100$ nicht-defektiven Artikeln flattert es versehentlich $5$ und lässt $95$ durch. Ein Verfahren, das jede Einheit einer der beiden Klassen zuweist, hier "gekennzeichnet" und "nicht gemeldet," wird als Klassifizierung bezeichnet. Die Wahrscheinlichkeit, dass ein Gegenstand vor der Inspektion defekt ist, wird als Basisrate oder Prävalenz bezeichnet.

Lassen Sie $D$ das Ereignis sein, dass ein Artikel defekt ist und $T$ das Ereignis, das die Inspektion es markiert. Wenn die Referenzgruppen positive Wahrscheinlichkeiten aufweisen, werden die folgenden Mengen definiert.

- Die **Sensitivität** ist $P(T\mid D)$, die Wahrscheinlichkeit, unter defekten Gegenständen markiert zu werden. Das Beispiel beträgt $\dfrac{90}{100}=0{,}90$.
- Die **Spezifität** ist $P(T^c\mid D^c)$, die Wahrscheinlichkeit, nicht unter nichtdefektiven Elementen markiert zu werden. Das Beispiel beträgt $\dfrac{95}{100}=0{,}95$.
- Es gibt zwei **vorhersehbare Werte**. Der positive Vorhersagewert ist $P(D\mid T)$, die Wahrscheinlichkeit, dass ein markiertes Element defekt ist. Der negative Vorhersagewert ist $P(D^c\mid T^c)$, die Wahrscheinlichkeit, dass ein nicht geflicktes Element nichtdefektiv ist.

Sensitivität und Spezifität haben den tatsächlichen Zustand des Gegenstands, defekt oder nichtdefektiv, als ihre Referenzgruppe. Die Vorhersagewerte haben das Ergebnis der Inspektion, markiert oder ungeflagt, als Referenzgruppe, und sie hängen auch von der Prävalenz ab.

Ein fehlerhaftes, angezeigtes Stück ist ein echtes positives und ein regelmäßig angezeigtes Stück ist ein falsch positives; ein nicht gemeldetes, fehlerhaftes Stück ist ein falsch negatives. Die Wahrscheinlichkeit eines falschen Positivs beträgt $P(T\mid D^c)=1-P(T^c\mid D^c)$, in Beispiel $1-0{,}95=0{,}05$. Die Wahrscheinlichkeit eines falschen Negativs beträgt $P(T^c\mid D)=1-P(T\mid D)$, in Beispiel $1-0{,}90=0{,}10$. Beide werden mit der Ergänzung unter einem festen Zustand erhalten.
:::

:::esempio{titolo="Ein seltener Fehler und viele Meldungen für einwandfreie Teile"}
Es wird angenommen, dass die Prävalenz $P(D)=0{,}02$ beträgt und die Kontrolle $0{,}90$ Empfindlichkeit und $0{,}95$ Spezifität aufweist. Diese Wahrscheinlichkeiten auf $10\,000$ Elemente anwenden. Die Fehler sind $10\,000\cdot0{,}02=200$, und die Kontrolle zeigt $0{,}90\cdot200=180$. Die Regelmäßigkeiten sind $9800$, und die Kontrolle zeigt $0{,}05\cdot9800=490$. Wie bei den Ablehnungen aus den drei Zeilen werden diese Zahlen erwartet.

| Status | Gemeldet | Nicht gemeldet | Insgesamt |
| --- | ---: | ---: | ---: |
| Fehlbildung | 180 | 20 | 200 |
| Regelmäßig | 490 | 9310 | 9800 |
| Insgesamt | 670 | 9330 | 10000 |

Unter den gemeldeten Fehlerquoten, d. h. positive Vorhersagewerte, ist $\dfrac{180}{670}=\dfrac{18}{67}\approx0{,}269$. Unter den nicht gemeldeten ist die regelmäßige Quote, d. h. der negative Vorhersagewert, $\dfrac{9310}{9330}=\dfrac{931}{933}\approx0{,}998$. Von den $670$ gekennzeichneten Gegenständen sind $490$ falsche Positive und $180$ wahre Positive. Falsch positives sind zahlreicher, weil nicht-defektive Artikel $49$ mal so viele wie defekte sind, und $5\%$ von $9800$ Artikel $90\%$ von $200$ Artikel übersteigt.
:::

:::osservazione
$p=P(D)$ sei die Prävalenz, $s=P(T\mid D)$ die Empfindlichkeit und $f=P(T\mid D^c)$ die falsch-positive Wahrscheinlichkeit. Durch die Multiplikationsregel haben wahre Positive Wahrscheinlichkeit $P(D\cap T)=sp$ und falsche Positive $P(D^c\cap T)=f(1-p)$; ihre Summe ist $P(T)$. Für $0<p<1$ und $P(T)>0$ gibt Bayes' Satz den positiven Prädiktivwert an, der durch PPV in der Abbildung bezeichnet wird:

$$
P(D\mid T)=\frac{sp}{sp+f(1-p)}.
$$

Mit $s=0{,}9$ und $f=0{,}05$ ist der Zähler bei der Prävalenz von $2\%$ $0{,}018$ und der Nenner $0{,}018+0{,}049=0{,}067$, also ist der positive Vorhersagewert etwa $0{,}27$, wie im Beispiel. Wenn die Prävalenz auf $10\%$ steigt, steigt der Zähler auf $0{,}09$ und der Nenner auf $0{,}09+0{,}045=0{,}135$, dann erreicht der positive Vorhersagewert $\dfrac{2}{3}$. Die gleiche Inspektion hat daher unterschiedliche Vorhersagewerte in der Produktion läuft mit unterschiedlicher Prävalenz.

::grafico{f="0.9*x/(0.05+0.0085*x)" xmin=0 xmax=20 ymin=0 ymax=90 nomi="p,VPP" legenda=0 punti="2,26.865672;10,66.666667" segmenti="2,0,2,26.865672;10,0,10,66.666667" etichette="2.7,25,27%;10.8,63,67%" titolo="Positiver Vorhersagewert VPP als Funktion des Defektanteils p, beide in Prozent. Die Falsch-Positiv-Rate beträgt 5 %, die Sensitivität 90 %."}

:::

:::esempio{titolo="Erforderliche Fehlerquote für die Hälfte korrekter Meldungen"}
Eine Inspektionsflagge $\dfrac45$ defekter und $\dfrac15$ nicht-defektiver Gegenstände. Bestimmen Sie die Prävalenz $p$, für die genau die Hälfte der gekennzeichneten Gegenstände defekt ist. Dies geschieht, wenn wahre Positive und falsche Positive die gleiche Wahrscheinlichkeit haben. Durch die Multiplikationsregel haben wahre Positive Wahrscheinlichkeit $\dfrac45p$ und falsche Positive $\dfrac15(1-p)$, also ist die Bedingung

$$
\frac45p=\frac15(1-p).
$$

Die Multiplikation um $5$ ergibt $4p=1-p$, also $5p=1$ und $p=\dfrac15$.

Zur Überprüfung des Ergebnisses sind $100$ Artikel mit $20$ defekt und $80$ nichtdefektiv. Die Inspektionsfahnen $\dfrac45\cdot20=16$ defekte und $\dfrac15\cdot80=16$ nichtdefektive Artikel, so dass die Hälfte der markierten Artikel defekt sind. Wenn die Prävalenz unter $\dfrac15$ fällt, sinken die echten positiven Werte und die falschen positiven Werte steigen, so sinkt der positive Prädiktivwert unter $\dfrac12$.
:::

## Mehrere Ereignisse und gemeinsame Unabhängigkeit

:::definizione{#mutua titolo="Gemeinsame Unabhängigkeit"}
Wirf dreimal eine faire Münze. Jede der $8$ Sequenzen von Kopf und Zahl hat Wahrscheinlichkeit $\dfrac18$, also ist die Wahrscheinlichkeit von drei Köpfen $\dfrac18=\dfrac12\cdot\dfrac12\cdot\dfrac12$. Auch für jedes Paar von Würstchen ist die Wahrscheinlichkeit von zwei Köpfen $\dfrac14=\dfrac12\cdot\dfrac12$. Die Unabhängigkeit von mehr als zwei Ereignissen erfordert das Produkt der Wahrscheinlichkeiten, für jede Gruppe von Ereignissen zu halten, wie es für die drei Würfe geschieht.

Die Ereignisse $A_1,\ldots,A_n$ sind **gegenseitig unabhängig**, wenn für jede Untergruppe $I$ von mindestens zwei Indizes die Wahrscheinlichkeit der Schnittmenge der ausgewählten Ereignisse dem Produkt ihrer Wahrscheinlichkeiten entspricht:

$$
P\left(\bigcap_{i\in I} A_i\right)=\prod_{i\in I}P(A_i).
$$

Das Symbol $\bigcap_{i\in I}A_i$ bezeichnet die Schnittmenge der Ereignisse $A_i$ mit dem Index in $I$, und das Symbol $\prod$ (Lesen Sie "Produkt") bezeichnet das Produkt der Faktoren, genauso wie $\sum$ die Summe bezeichnet. Für drei Ereignisse müssen $A$, $B$ und $C$ also vier Identitäten halten, eine für jedes Paar und eine für das Dreifache:

- $P(A\cap B)=P(A)P(B)$;
- $P(A\cap C)=P(A)P(C)$;
- $P(B\cap C)=P(B)P(C)$;
- $P(A\cap B\cap C)=P(A)P(B)P(C)$.

Was zwei Ereignisse betrifft, wenn $A_1,\ldots,A_n$ sich gegenseitig unabhängig sind, so sind die Ereignisse, die durch Ersetzen einiger von ihnen durch ihre Ergänzungen erzielt werden. Dies wird durch Wiederholung der Berechnung des Satzes **Unabhängigkeit und ergänzt** ein Ereignis auf einmal.

Bei gegenseitig unabhängigen Versuchen ist die Wahrscheinlichkeit, dass alle erfolgreich sind, das Ergebnis der Erfolgswahrscheinlichkeiten der einzelnen Versuche. Die gleiche Berechnung gibt die Wahrscheinlichkeit, dass alle Komponenten eines Systems arbeiten.
:::

:::attenzione{titolo="Paarweise Unabhängigkeit bei abhängiger Dreiergruppe"}
Werfen Sie zwei faire Münzen unabhängig. $A$ sei das Ereignis, das die erste Münze zeigt Köpfe, $B$ das Ereignis, das die zweite Münze zeigt Köpfe, und $C$ das Ereignis, das die Ergebnisse entsprechen. Jedes Ereignis hat Wahrscheinlichkeit $\dfrac{1}{2}$. Jeder Paarweise Schnitt enthält nur Kopf-Kopf und hat daher Wahrscheinlichkeit $\dfrac{1}{4}$, das Produkt der entsprechenden Wahrscheinlichkeiten.

Der Dreifach-Kreuzungspunkt enthält auch nur Kopf-Kopf- und hat daher Wahrscheinlichkeit $\dfrac{1}{4}$, während das Produkt der drei Wahrscheinlichkeiten $\dfrac{1}{8}$ beträgt. Die Paare sind unabhängig, aber die drei Ereignisse sind nicht voneinander unabhängig. Wenn beide Münzen bekanntermaßen Köpfe zeigen, stimmen die Ergebnisse sicherlich überein, also $P(C\mid A\cap B)=1$, während $P(C)=\dfrac12$.
:::

:::esempio{titolo="Komponenten in Reihe und parallel"}
Die **Verlässlichkeit** eines Systems ist die Wahrscheinlichkeit, dass das System funktioniert. Drei Komponenten arbeiten unabhängig voneinander mit Wahrscheinlichkeiten $p_1$, $p_2$, und $p_3$; Komponente $i$ scheitert mit Wahrscheinlichkeit $1-p_i$.

- In Serie funktioniert das System nur, wenn alle drei Komponenten funktionieren. Durch gegenseitige Unabhängigkeit ist seine Zuverlässigkeit $p_1p_2p_3$.
- Parallel dazu genügt ein einzelner Arbeitsbauteil, so dass das System nur dann versagt, wenn alle drei Komponenten ausfallen. Die drei Misserfolge sind gegenseitig unabhängig, weil sie die Ergänzungen von gegenseitig unabhängigen Ereignissen sind. Daher ist die Wahrscheinlichkeit, dass alle drei scheitern, das Produkt $(1-p_1)(1-p_2)(1-p_3)$, und durch die Ergänzungsregel die Zuverlässigkeit ist $1-(1-p_1)(1-p_2)(1-p_3)$.

Mit $p_1=0{,}9$, $p_2=0{,}8$ und $p_3=0{,}7$ hat die Serienkonfiguration $0{,}9\cdot0{,}8\cdot0{,}7=0{,}504$ Zuverlässigkeit. In der parallelen Konfiguration ist die Wahrscheinlichkeit eines Gesamtausfalls $0{,}1\cdot0{,}2\cdot0{,}3=0{,}006$, so dass die Zuverlässigkeit $1-0{,}006=0{,}994$ ist.

::grafico{assi=0 xmin=-0.4 xmax=9 ymin=-0.3 ymax=6.6 poligoni="1.4,5.2 3,5.2 3,6 1.4,6;3.8,5.2 5.4,5.2 5.4,6 3.8,6;6.2,5.2 7.8,5.2 7.8,6 6.2,6;3.4,0 5,0 5,0.8 3.4,0.8;3.4,1.4 5,1.4 5,2.2 3.4,2.2;3.4,2.8 5,2.8 5,3.6 3.4,3.6" linee="0.6,5.6 1.4,5.6;3,5.6 3.8,5.6;5.4,5.6 6.2,5.6;7.8,5.6 8.6,5.6;0.6,1.8 2.2,1.8;2.2,0.4 2.2,3.2;2.2,0.4 3.4,0.4;2.2,1.8 3.4,1.8;2.2,3.2 3.4,3.2;5,0.4 6.2,0.4;5,1.8 6.2,1.8;5,3.2 6.2,3.2;6.2,0.4 6.2,3.2;6.2,1.8 7.8,1.8" etichette="1.65,5.5,C₁ · 0,9;4.05,5.5,C₂ · 0,8;6.45,5.5,C₃ · 0,7;3.65,3.1,C₁ · 0,9;3.65,1.7,C₂ · 0,8;3.65,0.3,C₃ · 0,7;0.6,6.25,in serie;0.6,4.1,in parallelo" titolo="Dieselben drei Bauteile in Reihe (oben) und parallel (unten). Neben den Namen steht die jeweilige Funktionswahrscheinlichkeit. Die Zuverlässigkeiten betragen $0{,}504$ und $0{,}994$."}
:::

:::esempio{titolo="Genau zwei funktionsfähige Komponenten"}
Drei Komponenten arbeiten unabhängig voneinander mit Wahrscheinlichkeiten $\dfrac12$, $\dfrac23$, und $\dfrac34$. $F_i$ sei das Ereignis, das Komponente $i$ funktioniert, also $F_i^c$ ist das Ereignis, das Komponente $i$ fehlschlägt. Genau zwei Komponenten arbeiten, wenn die erste, die zweite oder die dritte fehlschlägt und die anderen beiden arbeiten. Jede Konfiguration hat einen einzigen Fehler, in einer anderen Position, so dass die drei Fälle sind disjoint. Da Betriebsereignisse und Ausfälle sich gegenseitig unabhängig sind, ist die Wahrscheinlichkeit jeder Konfiguration das Produkt der Wahrscheinlichkeiten für die einzelnen Komponenten:

$$
\begin{aligned}
P(F_1^c\cap F_2\cap F_3)&=\frac12\cdot\frac23\cdot\frac34=\frac14,\\[6pt]
P(F_1\cap F_2^c\cap F_3)&=\frac12\cdot\frac13\cdot\frac34=\frac18,\\[6pt]
P(F_1\cap F_2\cap F_3^c)&=\frac12\cdot\frac23\cdot\frac14=\frac1{12}.
\end{aligned}
$$

Die Summe ist $\dfrac14+\dfrac18+\dfrac1{12}=\dfrac{11}{24}$. Wenn das System *mindestens* zwei Arbeitskomponenten benötigt, fügen Sie die Konfiguration hinzu, in der alle drei funktionieren. Seine Wahrscheinlichkeit ist $\dfrac12\cdot\dfrac23\cdot\dfrac34=\dfrac14$, also ist die Systemsicherheit $\dfrac{11}{24}+\dfrac{6}{24}=\dfrac{17}{24}$. Die Änderung "genau" auf "mindestens" ändert das Ereignis von Interesse, während die Wahrscheinlichkeit jeder Konfiguration gleich bleibt.
:::
