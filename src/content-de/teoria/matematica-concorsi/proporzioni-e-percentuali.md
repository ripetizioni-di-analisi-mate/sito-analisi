---
titolo: "Verhältnisse, Proportionen und Prozentrechnung"
sommario: "Verhältnisse und Proportionen berechnen, direkte und umgekehrte Proportionalität erkennen, Beträge aufteilen und Aufgaben zu Prozenten, Rabatten, Erhöhungen, Mehrwertsteuer und aufeinanderfolgenden Änderungen lösen."
---

## Verhältnisse

:::definizione{#rapporto titolo="Verhältnis zweier Zahlen"}
Das **Verhältnis** zweier Zahlen $a$ und $b$ mit $b \neq 0$ ist der Quotient $\dfrac{a}{b}$. Man schreibt auch $a : b$ und liest „$a$ zu $b$“. Es gibt an, wie oft $a$ die Zahl $b$ enthält oder welcher Bruchteil von $b$ der Zahl $a$ entspricht. Das Verhältnis bleibt gleich, wenn man beide Zahlen mit derselben von null verschiedenen Zahl multipliziert oder durch sie dividiert. Man kann es also kürzen. In einer Gruppe aus $12$ Männern und $18$ Frauen beträgt das Verhältnis von Männern zu Frauen
$$
\frac{12}{18} = \frac{2}{3},
$$
So gibt es $2$ Männer für jede $3$ Frauen. Das Verhältnis von Männern zur Gesamtzahl der Menschen ist $\dfrac{12}{30} = \dfrac{2}{5}$. Die beiden Verhältnisse unterscheiden sich, so dass die Antwort davon abhängt, welche Mengen verglichen werden.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,2 0,2" linee="0,0 30,0 30,2 0,2 0,0;12,0 12,2" etichette="6,0.8,12 uomini;21,0.8,18 donne;15,3.2,30 persone" xmin=-1 xmax=31 ymin=-1 ymax=4.5 titolo="In einer Gruppe von $30$ Personen ist das Verhältnis der Männer zu den Frauen $\dfrac{12}{18} = \dfrac{2}{3}$ und das der Männer zur Gesamtzahl $\dfrac{12}{30} = \dfrac{2}{5}$"}

:::

:::esempio{titolo="Maßstab einer Landkarte"}
Die **Skala** einer Karte ist das Verhältnis zwischen einer auf der Karte gemessenen Entfernung und der entsprechenden reellen Entfernung. Auf einer Karte mit Maßstab $1 : 25\,000$ steht jeder Zentimeter auf der Karte für $25\,000$ Zentimeter am Boden, oder $250$ Meter. Zwei Punkte $4$ cm auseinander auf der Karte sind daher so weit auseinander auf dem Boden
$$
4 \cdot 25\,000\ \text{cm} = 100\,000\ \text{cm} = 1\ \text{km} .
$$
Um Zentimeter in Kilometer zu konvertieren, teilen Sie durch $100\,000$, weil $1$ km $= 1000$ m $= 100\,000$ cm.
:::

## Proportionen

::::teorema{#proprieta-fondamentale titolo="Grundeigenschaft von Proportionen"}
Ein **Anteil** ist eine Gleichheit zwischen zwei Beziehungen.
$$
a : b = c : d ,
$$
$a$ und $d$ sind die **Extreme**und $b$ und $c$ die**Mittel**. In jedem Verhältnis ist das Produkt der Mittel gleich dem Produkt der Extreme:
$$
a : b = c : d \iff a \cdot d = b \cdot c .
$$
Diese Eigenschaft kann verwendet werden, um einen fehlenden Glied zu finden. Im Verhältnis $3 : 4 = 15 : x$ haben wir $3 \cdot x = 4 \cdot 15$, also
$$
x = \frac{4 \cdot 15}{3} = 20 .
$$
In der Praxis wird ein unkognito Mittel durch Multiplikation der Extreme und durch Division des anderen durch Durchschnitt und ein extrem unkognito durch Multiplikation der Mittel und durch das andere Extrem.

:::dimostrazione
Der Anteil ist $\dfrac{a}{b} = \dfrac{c}{d}$. Die Multiplikation beider Seiten um $b \cdot d$, das ist nicht Null, ergibt $a \cdot d = c \cdot b$. Umgekehrt ergibt $a \cdot d = b \cdot c$, wenn beide Seiten durch $b \cdot d$ geteilt werden, $\dfrac{a}{b} = \dfrac{c}{d}$.
:::
::::

:::teorema{#proprieta-del-comporre titolo="Addition der Glieder einer Proportion"}
Wenn $a : b = c : d$, wo $a$ und $c$ nicht Null sind, dann
$$
(a + b) : a = (c + d) : c
\qquad\text{und}\qquad
(a + b) : b = (c + d) : d .
$$
Die Eigenschaft folgt von der grundlegenden Eigenschaft, die Produkte zu entwickeln. Es dient in den Problemen, in denen das Verhältnis zwischen zwei Mengen und deren Summe bekannt ist. Um $120$ in zwei Teile $x$ und $y$ durch $x : y = 3 : 5$ zu teilen, wird $(x + y) : x = (3 + 5) : 3$, das heißt $120 : x = 8 : 3$ geschrieben und $x = \dfrac{120 \cdot 3}{8} = 45$, dann $y = 120 - 45 = 75$. Das gleiche Ergebnis ergibt sich aus der Überlegung nach Teilen: $120$ teilt sich in $3 + 5 = 8$ gleiche Teile von $15$, und $x$ nimmt $3$, $y$ nimmt $5$.
:::

## Direkt und umgekehrt proportionale Größen

:::definizione{#grandezze-direttamente-proporzionali titolo="Direkt proportionale Größen"}
Zwei Größen sind **direkt proportional**, wenn ihr Verhältnis konstant ist: Verdoppelung, Verdoppelung der anderen; Verdreifachung der einen, Verdreifachung der anderen. Wenn $x$ und $y$ Ich bin direkt proportional, dann $y = k\,x$ für eine feste Zahl $k$, und die Grafik von $y$ in Abhängigkeit von $x$ Es ist eine Gerade, die durch den Ursprung geht. Sie sind direkt proportional, zum Beispiel das Gewicht der Ware und der Preis zu einem festen Preis, oder die Strecke und die Zeit mit konstanter Geschwindigkeit. Wenn $3$ kg Äpfel $7{,}50$ Euro kosten, kostet ein Kilogramm $2{,}50$ Euro und $5$ kg $12{,}50$ Euro.

::grafico{f="2.5*x+0*sqrt(x)" punti="3,7.5,pieno;5,12.5,pieno" segmenti="3,0,3,7.5;5,0,5,12.5" xmin=-1 xmax=7 ymin=-2 ymax=18 nomi="kg,€" legenda="y = 2{,}5\,x" titolo="Preis als Funktion des Gewichts bei $2{,}50$ Euro pro Kilogramm. Die direkte Proportionalität ergibt eine Ursprungsgerade"}

:::

:::definizione{#grandezze-inversamente-proporzionali titolo="Umgekehrt proportionale Größen"}
Zwei Größen sind **gegenproportional**, wenn ihr Produkt konstant ist: Verdoppelung einer, die andere Hälfte. Wenn $x$ und $y$ Ich bin umgekehrt proportional, dann $x \cdot y = k$ für eine feste Zahl $k$, d.h $y = \dfrac{k}{x}$, und das Diagramm ist ein Ast der Hyperbel. Die Zahl der Arbeiter, die eine Arbeit verrichten, und die erforderliche Zeit, bei gleicher Arbeit und gleichem Tempo, oder die Geschwindigkeit und die Fahrzeit einer festen Fahrt sind umgekehrt proportional. Wenn $6$ Arbeiter $10$ Tage arbeiten, ist die Arbeit $6 \cdot 10 = 60$ Tage Arbeiter, dann $4$ Arbeiter $\dfrac{60}{4} = 15$ Tage.

::grafico{f="60/x+0*sqrt(x)" punti="4,15,pieno;6,10,pieno;10,6,pieno" xmin=-2 xmax=18 ymin=-4 ymax=36 nomi="x,y" legenda="y = \dfrac{60}{x}" titolo="Arbeitstage $y$ als Funktion der Anzahl $x$ der Arbeitskräfte bei einem Aufwand von $60$ Personentagen. Das Produkt beider Größen ist konstant"}

:::

:::osservazione{#regola-del-tre titolo="Dreisatz"}
Sind zwei Größen proportional und eines Wertpaars beide bekannt, so ist der unbekannte Wert mit einem Verhältnis zu finden, das **Regel von drei** genannt wird.

- Wenn die Größen direkt proportional sind, liegen die Werte im gleichen Verhältnis: $5$ Hefte kosten $7{,}50$ Euro, also $12$ Hefte kosten $x$ mit $5 : 7{,}50 = 12 : x$ Euro, das heißt $x = 18$ Euro.
- Wenn die Größen umgekehrt proportional sind, werden die Produkte gleichgesetzt: $4$ gleiche Wasserhähne füllen eine Wanne in $6$ Stunden, dann $3$ Wasserhähne füllen sie in $x$ Stunden mit $4 \cdot 6 = 3 \cdot x$ Stunden, das heißt $x = 8$ Stunden.

Vor der Berechnung entscheiden, welche Beziehung gilt, indem sie fragen, ob die eine Menge erhöht oder verringert die andere. Mehr Wasserhähne bedeuten weniger Zeit, so dass das Ergebnis weniger als $6$ Stunden mit mehr Wasserhähne und größer mit weniger.
:::

## Proportionale Aufteilung

:::definizione{#ripartizione-diretta titolo="Aufteilung in direkt proportionale Anteile"}
Die Division einer Menge $S$ in Aktien **direkt proportional** zu den Zahlen $a$, $b$ und $c$ bedeutet, dass sie in drei Aktien $x$, $y$ und $z$ aufgeteilt wird, so dass
$$
x : a = y : b = z : c
\qquad\text{und}\qquad
x + y + z = S .
$$
Es teilt sich $S$ durch die Summe $a + b + c$, erhält den Wert eines Teils und multipliziert ihn mit jeder Zahl: $x = \dfrac{S}{a + b + c} \cdot a$, und in der gleichen Weise $y$ und $z$. Um $900$ Euro in proportionale Teile zu $2$, $3$ und $4$ zu teilen, wird $\dfrac{900}{9} = 100$ berechnet, so dass die Teile sind $200$, $300$ und $400$ Euro. Als Kontrolle muss die Summe der Teile $S$ betragen.

::grafico{assi=0 uguale=1 poligoni="2,0 5,0 5,2 2,2" linee="0,0 9,0 9,2 0,2 0,0;2,0 2,2;5,0 5,2" etichette="1,0.8,200 €;3.5,0.8,300 €;7,0.8,400 €;1,2.8,2 parti;3.5,2.8,3 parti;7,2.8,4 parti" xmin=-1 xmax=10 ymin=-1 ymax=4 titolo="Aufteilung von $900$ Euro direkt proportional zu $2$, $3$ und $4$ in neun gleiche Teile zu je $100$ Euro"}

:::

:::definizione{#ripartizione-inversa titolo="Aufteilung in umgekehrt proportionale Anteile"}
$S$ in Anteile zu teilen **umgekehrt proportional** zu $a$, $b$ und $c$ bedeutet, sie in direktem Verhältnis zu den Gegensätzen $\dfrac{1}{a}$, $\dfrac{1}{b}$ und $\dfrac{1}{c}$ zu teilen. Um die Berechnung mit Brüchen zu vermeiden, schreiben Sie die Gegensätze mit einem gemeinsamen Nenner und verwenden Sie ihre Zähler. $600$ Euro in umgekehrtem Verhältnis zu $2$, $3$ und $6$ zu teilen, schreiben die Gegensätze mit Nenner $6$:
$$
\frac{1}{2} = \frac{3}{6},
\qquad
\frac{1}{3} = \frac{2}{6},
\qquad
\frac{1}{6} = \frac{1}{6},
$$
Die Verteilung ist somit in Teilen direkt proportional zu $3$, $2$ und $1$. Da $\dfrac{600}{6} = 100$, die Parteien sind $300$, $200$ und $100$ Euro, und der größte Teil geht an diejenigen, die die kleinere Zahl.

::grafico{assi=0 uguale=1 poligoni="6,0 10,0 10,2 6,2" linee="0,0 12,0 12,2 0,2 0,0;6,0 6,2;10,0 10,2" etichette="3,0.8,300 €;8,0.8,200 €;10.3,0.8,100 €;3,2.6,numero 2;8,2.6,numero 3;10.5,2.6,numero 6" xmin=-1 xmax=13 ymin=-1 ymax=4 titolo="Aufteilung von $600$ Euro umgekehrt proportional zu $2$, $3$ und $6$ in sechs gleiche Teile zu je $100$ Euro. Drei Teile entfallen auf $2$, zwei auf $3$ und einer auf $6$"}

:::

## Prozentsätze

:::definizione{#percentuale titolo="Prozentsatz"}
Ein **%** ist ein Nennerverhältnis $100$: $p\%$ bedeutet $\dfrac{p}{100}$. Also ist $p\%$ von einer $N$-Nummer
$$
\frac{p}{100} \cdot N .
$$
Bei zwei der drei Mengen $p$, $N$ und dem Teil $P = \dfrac{p}{100} \cdot N$ verlangt ein Prozentproblem die dritte.

- $15\%$ von $80$ ist $\dfrac{15}{100} \cdot 80 = 12$.
- $18$ ist $p\%$ von $72$, wo $p = \dfrac{18}{72} \cdot 100 = 25$, was $25\%$.
- $30$ ist $12\%$ von $N = \dfrac{30 \cdot 100}{12} = 250$.

Alle drei Formeln stammen aus dem Verhältnis $P : N = p : 100$, das jedes Mal für ein anderes Unbekanntes gelöst wird.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,2 0,2" linee="0,0 80,0 80,2 0,2 0,0" etichette="6,3.2,12;40,0.8,80 (100%);6,-1.2,15%" xmin=-5 xmax=85 ymin=-2.5 ymax=4.5 titolo="Der farbige Anteil entspricht $15\%$ von $80$, also $\dfrac{15}{100} \cdot 80 = 12$"}

:::

:::osservazione{#percentuali-e-frazioni titolo="Prozentsätze und Brüche"}
Die einfachen Brüche, die den üblichen Prozentsätzen entsprechen, erkennen, können viele Berechnungen verkürzen:
$$
50\% = \frac{1}{2},
\qquad
25\% = \frac{1}{4},
\qquad
20\% = \frac{1}{5},
\qquad
10\% = \frac{1}{10},
\qquad
12{,}5\% = \frac{1}{8},
\qquad
75\% = \frac{3}{4} .
$$
Die $25\%$ von $360$ ist also $\dfrac{360}{4} = 90$. Die Zahl $10\%$ wird durch das Verschieben des Kommas eines Platzes nach links und die Zahl $1\%$ durch zwei Stellen: $10\%$ von $345$ ist $34{,}5$ und $1\%$ ist $3{,}45$. Die anderen Prozentsätze sind aus diesen Quellen ersichtlich; z. B. $15\%$ ist $10\%$ plus die Hälfte.
:::

## Erhöhungen, Rabatte und Mehrwertsteuer

:::teorema{#aumenti-e-sconti titolo="Prozentuale Erhöhungen und Rabatte"}
Eine Erhöhung um $p\%$ multipliziert den Wert mit $1 + \dfrac{p}{100}$; ein Rabatt von $p\%$ multipliziert ihn mit $1 - \dfrac{p}{100}$:
$$
V_{\text{neu}} = V \cdot \left( 1 + \frac{p}{100} \right),
\qquad
V_{\text{ermäßigt}} = V \cdot \left( 1 - \frac{p}{100} \right) .
$$
Die Erhöhung von $V$ um $p\%$ bedeutet, $V$ die Menge $\dfrac{p}{100} \cdot V$ hinzuzufügen, und die Ernte von $V$ erhält die erste Formel; für den Rabatt wird die Menge abgezogen. Ein Preis von $80$ Euro erhöht um $15\%$ wird $80 \cdot 1{,}15 = 92$ Euro; ein Preis von $45$ Euro ermäßigt $20\%$ Euro wird $45 \cdot 0{,}8 = 36$ Euro. Die Zahl, für die sie sich vermehrt, wie $1{,}15$ oder $0{,}8$, wird **Multiplikator** genannt.

::grafico{f="1.2*x+0*sqrt(x);0.8*x+0*sqrt(x)" punti="50,60,pieno;50,40,pieno" segmenti="50,0,50,60" xmin=-10 xmax=90 ymin=-10 ymax=90 nomi="x,y" legenda="y = 1{,}2\,x;y = 0{,}8\,x" titolo="Eine Erhöhung um $20\%$ multipliziert den Preis $x$ mit $1{,}2$, ein Rabatt von $20\%$ mit $0{,}8$. Aus $50$ Euro werden $60$ Euro oder $40$ Euro"}

:::

:::esempio{titolo="Mehrwertsteuer berechnen und herausrechnen"}
Die Mehrwertsteuer (MwSt.) ist ein Prozentsatz, der dem Preis vor Steuern zugerechnet wird, der als **steuerbarer Betrag** bezeichnet wird. Mit einem Satz von $22\%$ wird ein steuerpflichtiger Betrag von $150$ Euro
$$
150 \cdot 1{,}22 = 183 \text{ Euro} .
$$
Die umgekehrte Berechnung, die als **Korb** bezeichnet wird, beginnt mit dem Preis mit der Mehrwertsteuer und findet die Steuer auf der Grundlage der Multiplikationsfaktor. Ein Preis von $244$ Euro inklusive Mehrwertsteuer hat $\dfrac{244}{1{,}22} = 200$ Euro zu versteuern, und die Mehrwertsteuer ist $44$ Euro wert. Die Bemessungsgrundlage wird nicht durch die Ablösung von $22\%$ vom Endpreis erreicht, da $22\%$ auf der Bemessungsgrundlage und nicht auf dem Preis mit Mehrwertsteuer berechnet wird: $22\%$ von $244$ Euro würden $190{,}32$ Euro erhalten, was falsch ist.

::grafico{assi=0 uguale=1 poligoni="200,0 244,0 244,2 200,2" linee="0,0 244,0 244,2 0,2 0,0;200,0 200,2" etichette="100,0.8,imponibile 200;222,3.2,IVA 44;122,-1.2,prezzo con IVA 244" xmin=-10 xmax=254 ymin=-2.5 ymax=4.5 titolo="Bei einem Preis von $244$ Euro mit $22\%$ Mehrwertsteuer beträgt der Nettobetrag $\dfrac{244}{1{,}22} = 200$ Euro und die darauf berechnete Mehrwertsteuer $44$ Euro"}

:::

## Prozentuale Änderungen

:::definizione{#variazione-percentuale titolo="Prozentuale Änderung"}
Wenn sich eine Menge von $V_1 > 0$ auf $V_2$ ändert, ist ihre Veränderung von **%**
$$
\frac{V_2 - V_1}{V_1} \cdot 100\% .
$$
Es teilt sich immer durch den *anfangs* Wert. Es ist positiv für eine Erhöhung und negativ für eine Abnahme. Ein Abonnement, das von $40$ auf $46$ Euro erhöht, steigt um $\dfrac{6}{40} \cdot 100\% = 15\%$; ein Preis, der von $64$ auf $48$ Euro sinkt, sinkt um $\dfrac{16}{64} \cdot 100\% = 25\%$.
:::

:::teorema{#variazioni-successive titolo="Aufeinanderfolgende prozentuale Änderungen"}
Wenn ein Wert zwei aufeinanderfolgende prozentuale Veränderungen durchläuft, multiplizieren Sie mit beiden Multiplikatoren, um den endgültigen Wert zu finden:
$$
V_{\text{Ende}} = V \cdot \left( 1 \pm \frac{p}{100} \right) \cdot \left( 1 \pm \frac{q}{100} \right) .
$$
Die zweite Änderung wird auf den bereits durch die erste Änderung geänderten Wert berechnet, so dass sich die Faktoren vervielfachen und die Prozentsätze nicht addieren. Zwei aufeinanderfolgende Rabatte von $10\%$ und $20\%$ geben den Faktor $0{,}9 \cdot 0{,}8 = 0{,}72$, d. h. einen Gesamtrabatt von $28\%$ und nicht von $30\%$. Eine Bevölkerung, die um $5\%$ für zwei Jahre wächst, wird mit $1{,}05^{2} = 1{,}1025$ multipliziert, so dass sie um $10{,}25\%$ wächst.
:::

:::attenzione
Eine Erhöhung und eine Verringerung des gleichen Prozentsatzes *nicht* werden ausgeglichen. Ein Preis von $100$ Euro erhöht um $20\%$ wird $120$ Euro; dann verringert um $20\%$ wird $120 \cdot 0{,}8 = 96$ Euro, weil die zweite $20\%$ wird auf $120$ und nicht auf $100$. Der Gesamtfaktor beträgt $1{,}2 \cdot 0{,}8 = 0{,}96$, so dass der Endpreis $4\%$ weniger als der ursprüngliche ist.

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 120,2 120,3.4 0,3.4;0,0 96,0 96,1.4 0,1.4" etichette="50,4.5,100 euro (Anfangspreis);60,2.5,120 euro (nach +20%);48,0.5,96 euro (nach −20%)" xmin=-5 xmax=130 ymin=-1 ymax=6.5 titolo="Ein Preis von $100$ Euro steigt um $20\%$ und sinkt dann um $20\%$ auf $100 \cdot 1{,}2 \cdot 0{,}8 = 96$ Euro"}

:::

:::osservazione{#punti-percentuali titolo="Prozentpunkte"}
Wenn die Menge, die sich ändert, selbst ein Prozentsatz ist, wie z. B. ein Zinssatz oder eine Arbeitslosenquote, unterscheiden Sie die Differenz in **Prozentpunkte** von der prozentualen Veränderung. Wenn die Arbeitslosenquote von $8\%$ auf $10\%$ steigt, beträgt die Differenz $2$ Prozentpunkte, während die prozentuale Veränderung $\dfrac{10 - 8}{8} \cdot 100\% = 25\%$ beträgt. Multiple-Antwortoption-Fragen enthalten oft beide Zahlen als Antwort Wahlmöglichkeiten.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Prozentrechnung im Kopf"}
Bei Zeittests können Ihnen drei Techniken helfen, viele Berechnungen mental durchzuführen.

- **Prozentsatz aufteilen** in einfachen Teilen: am $15\%$ von $360$ ist der $10\%$, d.h $36$, plus $5\%$, d.h $18$, also $54$.
- **Die Zahlen ändern**: $p\%$ von $q$ ist $q\%$ von $p$, weil beide $\dfrac{p \cdot q}{100}$ wert sind. $16\%$ von $25$ ist $25\%$ von $16$ oder $4$.
- **Stimulieren** vor der Berechnung: $19{,}8\%$ von $4012$ beträgt etwa $20\%$ von $4000$, d.h. $800$. Unter den vorgeschlagenen Antworten ist in der Regel nur eine in der Nähe der Schätzung, und die anderen unterscheiden sich durch einen Faktor $10$ oder einen typischen Fehler, wie der Rabatt auf den falschen Wert berechnet.

Die Richtung des Ergebnisses bietet eine zusätzliche Kontrolle, weil ein ermäßigter Preis niedriger ist als der ursprüngliche Preis, ein steuerpflichtiger Preis niedriger ist als der Preis mit Mehrwertsteuer und mit mehr Arbeitern die Zeit verringert.
:::
