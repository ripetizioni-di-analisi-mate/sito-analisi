---
titolo: "Zahlen, Prozentsätze, Potenzen und Wurzeln"
sommario: "Ganze, rationale und reelle Zahlen, Brüche, Proportionen und Prozentrechnung, Betrag, Potenzen und Wurzeln mit ihren Eigenschaften."
---

## Ganze, rationale und reelle Zahlen

:::definizione{#insiemi-numerici titolo="Zahlenmengen"}
Die **natürlichen Zahlen** sind die Zahlen, mit denen wir zählen, also $0, 1, 2, 3, \dots$. Ihre Menge bezeichnet man mit $\mathbb{N}$. Ergänzt man die natürlichen Zahlen um ihre Gegenzahlen $-1, -2, -3, \dots$, erhält man die **ganzen Zahlen**. Ihre Menge bezeichnet man mit $\mathbb{Z}$. Ein Kontostand von $-150$ Euro ist eine ganze Zahl, die keine natürliche Zahl ist.

Eine **rationale Zahl** ist eine Zahl, die Sie als Bruch schreiben können $\dfrac{a}{b}$, wobei $a$ und $b$ ganz und $b$ ist anders als Null (in Symbolen, $b \neq 0$). Die Menge der rationalen Zahlen wird durch $\mathbb{Q}$ bezeichnet. Jede ganze Zahl ist rational, weil $5 = \dfrac{5}{1}$.

Die **reellen Zahlen**, die mit $\mathbb{R}$ bezeichnet werden, sind alle Zahlen mit einer endlichen oder unendlichen Dezimalerweiterung. Eine reelle Zahl, die nicht rational ist, ist **irrational**. Beispiele sind $\sqrt{2} = 1{,}41421\dots$, die positive Zahl, deren Quadrat $2$ und $\pi = 3{,}14159\dots$ ist, das Verhältnis des Kreisumfangs zum Durchmesser.

Jeder Satz enthält den vorhergehenden. Das Symbol $\subset$ bedeutet "ist eine Untergruppe von", so schreiben wir
$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}.
$$
Bei den Fragen wird anhand dieser Klassifikation bestimmt, zu welcher Einheit ein Ergebnis gehört: $\dfrac{12}{4} = 3$ ist eine natürliche Zahl, obwohl es als Bruch geschrieben wird, während $\dfrac{12}{5} = 2{,}4$ rational ist und nicht vollständig ist.
:::

:::definizione{#numeri-decimali titolo="Dezimalschreibweise einer Zahl"}
Die Teilung des Zählers durch den Nenner ergibt die Dezimalerweiterung eines Bruchteils. Es gibt zwei Möglichkeiten.

- Die Division endet, was eine **terminierende Dezimalstelle** wie $\dfrac{3}{8} = 0{,}375$ ergibt.
- Die Division geht weiter und eine Gruppe von Ziffern, genannt **wiederholbarer Block**, wiederholt sich auf unbestimmte Zeit. Dies gibt eine **repeating Dezimalzahl** wie $\dfrac{1}{3} = 0{,}333\dots$, geschrieben $0{,}\overline{3}$ mit einem Balken über dem sich wiederholenden Block.

Rationale Zahlen sind genau die Zahlen mit fertigen oder periodischen Dezimalstellen. Eine irrationale Zahl hat unendliche Dezimalstellen, die sich nicht mit einer Periode wiederholen, also ist ein Schreiben wie $\sqrt{2} \approx 1{,}41$ ein annähernder Wert. Das Symbol $\approx$ wird "etwa gleich".
:::

:::teorema{#frazione-generatrice titolo="Von der Dezimalzahl zum Bruch"}
Um eine Dezimalstelle als Fraktion zu schreiben, verwenden Sie eine Macht von $10$ als Nenner, mit so vielen Nullen wie es Dezimalstellen gibt. Dann reduzieren Sie den Bruch:
$$
0{,}125 = \frac{125}{1000} = \frac{1}{8}.
$$
Für eine Wiederholungsdezimalstelle wie $x = 0{,}\overline{27} = 0{,}272727\dots$ multiplizieren Sie mit $100$, weil der wiederholende Block zwei Ziffern enthält. Subtrahieren Sie die ursprüngliche Zahl, um die Ziffern nach dem Dezimalpunkt zu löschen:
$$
\begin{aligned}
100x &= 27{,}2727\dots\\[6pt]
100x - x &= 27{,}2727\dots - 0{,}2727\dots = 27\\[6pt]
x &= \frac{27}{99} = \frac{3}{11}.
\end{aligned}
$$
:::

:::definizione{#retta-reale titolo="Reelle Zahlengerade und Ordnung"}
Die reellen Zahlen sind an den Punkten einer orientierten Gerade, der tatsächlichen **gerade**, dargestellt: Sie setzen den Punkt $0$, eine Maßeinheit und eine positive Vers. Eine Zahl $a$ ist **min.** einer Zahl $b$, und es wird $a < b$ geschrieben, wenn $a$ sich links von $b$ befindet. Das Symbol $\leq$ wird "minder oder gleich" liest. Ebenso heißt es in $b > a$ "$b$ ist größer als $a$" und das Symbol $\geq$ wird "höher oder gleich" gelesen.

Zwischen zwei negativen Zahlen ist kleiner als die am weitesten von Null: $-0{,}6$ ist links von $-0{,}55$, dann $-0{,}6 < -0{,}55$.
:::

::grafico{assi=0 uguale=1 linee="-3.6,0 3.7,0;3.45,0.15 3.7,0 3.45,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" punti="-2.5,0,pieno;0.75,0,pieno;2.236,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;-2.57,0.35,a;0.68,0.35,b;2.17,0.35,c" xmin=-3.9 xmax=4 ymin=-0.9 ymax=0.8 titolo="Punkte $a = -\dfrac{5}{2}$, $b = \dfrac{3}{4}$ und $c = \sqrt{5}$ auf der reellen Zahlengeraden. Von links nach rechts stehen die Zahlen in aufsteigender Reihenfolge. Somit gilt $a < b < c$"}

## Teilbarkeit, Primzahlen, ggT und kgV

:::definizione{#divisori-e-multipli titolo="Teiler, Vielfache und Primzahlen"}
Ein ganzes $a$ ist **teilbar** für einen ganzen $b \neq 0$, wenn die Division von $a$ durch $b$ Null übrig hat. In diesem Fall ist $b$ ein **Divisor**von $a$ und $a$ ein**Multiple** von $b$. $91$ ist zum Beispiel durch $7$ teilbar, weil $91 = 7 \cdot 13$.

Eine **Erstzahl** ist eine natürliche Zahl von mehr als $1$, die als einzelne positive Trennwände $1$ und sich selbst hat. Die ersten paar Primzahlen sind $2, 3, 5, 7, 11, 13, 17, 19$. Jede zusammengesetzte natürliche Zahl größer als $1$ kann bis zu ihrer Reihenfolge als Produkt von Primzahlen eindeutig ausgedrückt werden. Dieser Ausdruck wird als seine **prime Factorization** bezeichnet:
$$
60 = 2^2 \cdot 3 \cdot 5, \qquad 72 = 2^3 \cdot 3^2.
$$
:::

:::teorema{#criteri-di-divisibilita titolo="Teilbarkeitsregeln"}
Eine natürliche Zahl ist teilbar

- um $2$, wenn seine letzte Ziffer gleich ist,
- durch $3$, wenn die Summe ihrer Ziffern durch $3$ teilbar ist, und durch $9$, wenn die Summe ihrer Ziffern durch $9$ teilbar ist,
- durch $5$, wenn seine letzte Ziffer $0$ oder $5$ ist.

Die Summe der Zahlen von $6291$ ist $6 + 2 + 9 + 1 = 18$, die durch $9$ teilbar ist, so dass $6291$ durch $9$ teilbar ist.

Um zu testen, ob $n$ Primzahl ist, genügt es, die Primzahlteiler zu versuchen, deren Quadrate $n$ nicht überschreiten. In einem Produkt $n = a \cdot b$ mit $a \leq b$ erfüllt der kleinere Faktor $a^2 \leq n$. Für $n = 101$ testen wir $2$, $3$, $5$ und $7$, weil $11^2 = 121 > 101$. Keine dieser Divisionen gibt einen Rest von Null, also $101$ ist Primzahl.
:::

:::definizione{#mcd-e-mcm titolo="Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches"}
Das **höchste gemeinsame Trennteilchen** von zwei oder mehr natürlichen, mit $\mathrm{MCD}$ angegeben, ist die größte Zahl, die sie alle teilt. Das **Minimum multiplicer**, gekennzeichnet mit $\mathrm{mcm}$, ist das kleinste natürliche anders als Null, das von allen mehrfach ist. Beide können aus den Hauptfaktorisierungen gelesen werden.

- $\mathrm{MCD}$ ist das Produkt der ersten *gemeinsamen* Faktoren, jedes mit dem kleinsten Exponent.
- $\mathrm{mcm}$ ist das Produkt von *all* die ersten, gemeinsamen und gelegentlichen Faktoren, jedes mit dem größten Exponent.

Für $60 = 2^2 \cdot 3 \cdot 5$ und $72 = 2^3 \cdot 3^2$ sind die gemeinsamen Faktoren $2$ und $3$, also
$$
\mathrm{MCD}(60, 72) = 2^2 \cdot 3 = 12, \qquad \mathrm{mcm}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360.
$$
Die $\mathrm{MCD}$ dient zur Vereinfachung eines Bruchs in einem einzigen Durchgang: $\dfrac{60}{72} = \dfrac{60 \div 12}{72 \div 12} = \dfrac{5}{6}$. Der Nenner $\mathrm{mcm}$ ist der kleinste gemeinsame Nenner, um zwei Brüche hinzuzufügen. In den Problemen zeigt $\mathrm{mcm}$, wie lange zwei Ereignisse, die sich in regelmäßigen Abständen wiederholen, wieder aufeinandertreffen.
:::

## Brüche und Rechenreihenfolge

:::definizione{#frazioni-equivalenti titolo="Gleichwertige Brüche und Vergleich"}
In einem Bruchteil von $\dfrac{a}{b}$ ist die Zahl $a$ der **numerator**und $b$ der**numerator**. Der Nenner sagt uns, wie viele gleiche Teile ein Ganzes bilden, und der Zähler sagt uns, wie viele dieser Teile wir nehmen. Die Multiplikation oder Teilung beider Zahlen durch die gleiche Zahl ungleich Null ergibt einen **äquivalenten** Bruch, der dieselbe Zahl darstellt:
$$
\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}.
$$
Ein Bruch ist **minimum**, wenn der Zähler und Nenner $\mathrm{MCD}$ gleich $1$ sind.

Für Brüche mit demselben positiven Nenner vergleichen Sie die Zähler. Zum Vergleich $\dfrac{4}{7}$ und $\dfrac{5}{9}$ verwenden Sie den gemeinsamen Nenner $63$:
$$
\frac{4}{7} = \frac{36}{63}, \qquad \frac{5}{9} = \frac{35}{63}.
$$
Da $36 > 35$, ergibt es $\dfrac{4}{7} > \dfrac{5}{9}$. Vergleicht man die Dezimalerweiterungen, ergibt sich das gleiche Ergebnis, mit $\dfrac{4}{7} = 0{,}571\dots$ und $\dfrac{5}{9} = 0{,}555\dots$
:::

:::teorema{#operazioni-frazioni titolo="Rechnen mit Brüchen"}
- **Addition und Subtraktion.** Schreibe beide Fraktionen mit einem gemeinsamen Nenner und addiere oder subtrahiere die Zähler.
- **Multiplikation.** Multiplizieren Sie die Zähler zusammen und die Nenner zusammen.
- **Quotient.** Das **reciproco** eines anderen als Nullfraktions wird durch den Austausch von Zähler und Nenner erzielt. Die Teilung durch einen Bruch entspricht der Multiplikation mit seinem Gegenwert.

$$
\begin{aligned}
\frac{3}{4} + \frac{1}{6} &= \frac{9}{12} + \frac{2}{12} = \frac{11}{12}\\[6pt]
\frac{4}{9} \cdot \frac{3}{8} &= \frac{12}{72} = \frac{1}{6}\\[6pt]
\frac{2}{3} \div \frac{4}{5} &= \frac{2}{3} \cdot \frac{5}{4} = \frac{10}{12} = \frac{5}{6}
\end{aligned}
$$
In der Summe ist der gemeinsame Nenner $12$ $\mathrm{mcm}$ von $4$ und $6$. Um zu sehen, warum die Division Regel funktioniert, erinnern Sie sich, dass die Aufteilung $\dfrac{2}{3}$ durch $\dfrac{4}{5}$ bedeutet, eine Zahl, die, wenn sie mit $\dfrac{4}{5}$ multipliziert, gibt $\dfrac{2}{3}$. Unser Quotient erfüllt diese Anforderung, weil $\dfrac{5}{6} \cdot \dfrac{4}{5} = \dfrac{20}{30} = \dfrac{2}{3}$.

Der Teil einer Menge wird mit einem Produkt berechnet: Die $\dfrac{3}{8}$ von $240$ Euro sind $\dfrac{3}{8} \cdot 240 = 90$ Euro.
:::

:::teorema{#ordine-delle-operazioni titolo="Reihenfolge der Rechenoperationen"}
In einem Ausdruck werden zuerst die Kräfte berechnet, dann die Multiplikation und die Spaltungen in der Reihenfolge, in der sie geschrieben werden, und schließlich die Addition und die Subtraktion. Die in Klammern eingerahmten Operationen werden zuerst durchgeführt.
$$
\begin{aligned}
1 - \frac{2}{3} \cdot \left(\frac{1}{4} + \frac{1}{2}\right) &= 1 - \frac{2}{3} \cdot \frac{3}{4}\\[6pt]
&= 1 - \frac{1}{2}\\[6pt]
&= \frac{1}{2}
\end{aligned}
$$
Berechnen Sie das Produkt $\dfrac{2}{3} \cdot \dfrac{3}{4}$ vor Subtraktion, weil Multiplikation hat Vorrang. Die Durchführung der Subtraktion $1 - \dfrac{2}{3}$ zuerst würde einen anderen Wert, $\dfrac{1}{3} \cdot \dfrac{3}{4} = \dfrac{1}{4}$ geben.
:::

## Proportionen und Prozentrechnung

:::definizione{#rapporti-e-proporzioni titolo="Verhältnisse und Proportionen"}
Die **Verhältnis** zwischen zwei Zahlen $a$ und $b$, mit $b \neq 0$, der Quotient $\dfrac{a}{b}$, das auch geschrieben wird $a : b$. Wenn in einer Firma $12$ Angestellte und $30$ Arbeiter arbeiten, ist das Verhältnis zwischen Angestellten und Arbeitern $\dfrac{12}{30} = \dfrac{2}{5}$, d.h. es gibt $2$ Angestellte je $5$ Arbeiter.

Ein **Anteil** ist die Gleichheit zweier Beziehungen, $a : b = c : d$. Die Zahlen $a$ und $d$ werden **extremes**genannt, und die Zahlen $b$ und $c$ werden**Mittel** genannt. In jedem Verhältnis ist das Produkt der Mittel gleich dem Produkt der Extreme:
$$
\frac{a}{b} = \frac{c}{d} \quad\Longrightarrow\quad a \cdot d = b \cdot c.
$$
Der Pfeil $\Longrightarrow$ bedeutet "implies". Die Gleichheit nach rechts ergibt sich durch Multiplikation der beiden Seiten des Anteils mit $b \cdot d$. Mit dieser Eigenschaft wird der Begriff "unkognito" als Prozentsatz berechnet: von $x : 12 = 5 : 8$ folgt $8x = 60$, dann $x = \dfrac{15}{2} = 7{,}5$.
:::

:::definizione{#proporzionalita titolo="Direkte und umgekehrte Proportionalität"}
Zwei Größen sind **direkt proportional**, wenn ihr Verhältnis konstant bleibt: wenn eine verdoppelt, verdoppelt sich auch das andere. Die Kosten einer Ware, die nach Gewicht verkauft wird, sind direkt proportional zur Menge, die sie erworben hat. Wenn $4\,\mathrm{kg}$ $10$ Euro kostet, ist der Preis von $1\,\mathrm{kg}$ Euro $\dfrac{10}{4} = 2{,}5$ Euro, dann kostet $6\,\mathrm{kg}$ Euro $6 \cdot 2{,}5 = 15$.

Zwei Größen sind **gegenproportional**, wenn ihr Produkt konstant bleibt: wenn eine verdoppelt, die andere halbiert. Die Zeit, die für eine Arbeit benötigt wird, ist umgekehrt proportional zur Zahl der Personen, die diese Arbeit in demselben Tempo durchführen. Wenn $4$ Personen $9$ Stunden arbeiten, dauert die Arbeit insgesamt $4 \cdot 9 = 36$ Stunden von einer Person, dann $6$ Menschen $\dfrac{36}{6} = 6$ Stunden.

Um eine Menge in Teile zu teilen, die proportional zu mehreren Zahlen sind, wird die Menge durch die Summe der Zahlen geteilt und das Ergebnis wird mit jeder von ihnen multipliziert. Die Aufteilung von $600$ Euro in proportionale Teile zu $1$, $2$ und $3$ erhalten einen einheitlichen Teil von $\dfrac{600}{1 + 2 + 3} = 100$ Euro, so dass die drei Anteile sind $100$, $200$ und $300$ Euro.
:::

:::definizione{#percentuale titolo="Prozentsatz"}
Das Symbol $\%$ bedeutet "Prozent" und stellt einen Bruch mit Nenner $100$ dar, wie in $p\% = \dfrac{p}{100}$. Also gilt $35\% = \dfrac{35}{100} = 0{,}35$. Die Prozentprobleme betreffen drei Größen, die Summe, den Teil und den Prozentsatz, die durch die folgende Gleichung miteinander verknüpft sind
$$
\text{Teil} = \frac{p}{100} \cdot \text{gesamt}.
$$
Zwei der Mengen zu kennen, lässt uns die dritte finden.

- $15\%$ von $240$ ist $0{,}15 \cdot 240 = 36$.
- Wenn $18$ von $60$ Studenten außerhalb des Hauses studieren, beträgt der Prozentsatz $\dfrac{18}{60} = 0{,}30 = 30\%$.
- Wenn $40\%$ einer Zahl $26$ ist, ist die Zahl $\dfrac{26}{0{,}40} = 65$.
:::

:::teorema{#variazioni-percentuali titolo="Prozentuale Erhöhungen und Rabatte"}
Eine Erhöhung der Menge von $Q$ von $p\%$ bedeutet, dass $Q$ seine Fraktion $\dfrac{p}{100}$ hinzufügen, so dass der endgültige Wert ist
$$
Q + \frac{p}{100}\,Q = Q \cdot \left(1 + \frac{p}{100}\right).
$$
$Q$ von $p\%$ zu verringern gibt $Q \cdot \left(1 - \dfrac{p}{100}\right)$. Die Zahl, für die sich $Q$ multipliziert, wird als **Variationsfaktor** bezeichnet: Eine Erhöhung um $12\%$ entspricht dem Faktor $1{,}12$, einem Rabatt von $30\%$ auf $0{,}70$.

Ein $450$ Euro-Fernseher mit Rabatt von $30\%$ kostet $450 \cdot 0{,}70 = 315$ Euro. Wenn der ermäßigte Preis bekannt ist, wird der ursprüngliche Preis durch den Faktor geteilt: ein Preis von $315$ EUR nach einem Rabatt von $30\%$ EUR wird von $\dfrac{315}{0{,}70} = 450$ EUR.

Die Veränderung von **Prozentwert** vom Anfangswert zum Endwert vergleicht die Differenz zwischen den beiden Werten mit dem Anfangswert:
$$
\frac{\text{Endwert} - \text{Anfangswert}}{\text{Anfangswert}}.
$$
Wenn die Miete von $500$ auf $540$ Euro steigt, beträgt der prozentuale Anstieg $\dfrac{540 - 500}{500} = \dfrac{40}{500} = 0{,}08 = 8\%$.
:::

:::teorema{#variazioni-successive titolo="Aufeinanderfolgende prozentuale Änderungen"}
Bei zwei aufeinanderfolgenden Prozentänderungen gilt der zweite für den nach dem ersten ermittelten Wert. Wir multiplizieren daher die Veränderungsfaktoren. Ein Preis von $100$ Euro, der um $10\%$ steigt und dann um $20\%$ fällt, wird
$$
100 \cdot 1{,}10 \cdot 0{,}80 = 88 \text{ Euro}.
$$
Der Gesamtfaktor ist $1{,}10 \cdot 0{,}80 = 0{,}88$, was einer Abnahme um $12\%$ entspricht.
:::

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 110,2 110,3.4 0,3.4;0,0 88,0 88,1.4 0,1.4" etichette="26,4.5,100 euro (Anfangspreis);28,2.5,110 euro (nach +10%);20,0.5,88 euro (nach −20%)" xmin=-5 xmax=120 ymin=-1 ymax=6.5 titolo="Ein Preis von $100$ Euro steigt um $10\%$ und sinkt dann um $20\%$. Der Abschlag wird auf $110$ Euro berechnet und beträgt $22$ Euro"}

:::attenzione
Die Prozentsätze zweier aufeinander folgender Änderungen werden nicht addiert. Eine Erhöhung um $10\%$, gefolgt von einer Verringerung um $10\%$, geht nicht auf den ursprünglichen Wert zurück: $100$ Euro werden $110$ Euro und dann $110 \cdot 0{,}90 = 99$ Euro, weil die zweite $10\%$ wird auf $110$ Euro und ist $11$ Euro.
:::

## Betrag

:::definizione{#valore-assoluto titolo="Betrag"}
Der **Betrag** einer reellen Zahl $a$, geschrieben $|a|$, ist die Zahl selbst, wenn $a$ positiv oder Null ist, und ihr Gegenteil, wenn $a$ negativ ist:
$$
|a| = \begin{cases} a & \text{falls } a \geq 0\\ -a & \text{falls } a < 0 \end{cases}
$$
Wann $a$ ist negativ, die Zahl $-a$ ist positiv: $a = -7$ man erhält $|-7| = -(-7) = 7$. Auf der tatsächlichen Gerade $|a|$ ist der Abstand von Punkt $a$ von Null. Der Absolutwert ist also immer größer oder gleich Null und ist nur für $a = 0$ wert Null.
:::

:::teorema{#distanza titolo="Abstand zweier Punkte auf einer Geraden"}
Der Abstand zwischen den Punkten $a$ und $b$ beträgt $|a - b|$, was $|b - a|$ entspricht. Die Entfernung zwischen $-3$ und $5$ ist
$$
|5 - (-3)| = |8| = 8.
$$
Die Differenz wird vor dem Betrag berechnet: $|5 - (-3)|$ ist $8$, $|5| - |-3|$ ist $2$.
:::

::grafico{assi=0 uguale=1 poligoni="-3,-0.07 5,-0.07 5,0.07 -3,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-3,0,pieno;5,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;0.1,0.45,Abstand 8" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Die Verbindungsstrecke von $-3$ und $5$ hat die Länge $|5 - (-3)| = 8$"}

:::teorema{#proprieta-valore-assoluto titolo="Eigenschaften des Betrags"}
Für alle reellen Zahlen $a$ und $b$ halten sich folgende Identitäten
$$
|a \cdot b| = |a| \cdot |b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|} \quad (b \neq 0), \qquad |-a| = |a|.
$$
Für eine Summe haben wir die Ungleichung $|a + b| \leq |a| + |b|$. Gleichheit gilt, wenn $a$ und $b$ dasselbe Zeichen haben. Mit $a = 6$ und $b = -2$ man erhält $|a + b| = 4$, während $|a| + |b| = 8$.

Um die Betragsstriche aus einem Variablenausdruck zu entfernen, bestimmen Sie zunächst das Zeichen des Ausdrucks im Inneren. Wenn $x < 2$, ist der Unterschied $x - 2$ negativ, also $|x - 2| = -(x - 2) = 2 - x$.
:::

## Potenzen

:::definizione{#potenze titolo="Potenz mit natürlichem Exponenten"}
Für eine reelle Zahl $a$ und eine natürliche Zahl $n \geq 1$ ist die **Leistung** $a^n$ das Produkt von $n$ Faktoren, die jeweils $a$ entsprechen. Wir nennen $a$ die **Basis**und $n$ den**Exponent**:
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32.
$$
Eine Leistung mit negativem Basiswert ist positiv, wenn der Exponent gleich ist und wenn der Exponent ungerade ist, weil das Produkt von zwei negativen Faktoren positiv ist: $(-3)^2 = 9$ und $(-3)^3 = -27$. Das Schreiben $-3^2$ zeigt dagegen das Gegenteil von $3^2$, das heißt $-9$, weil der Exponent nur die Zahl $3$ bezieht.
:::

:::teorema{#proprieta-potenze titolo="Potenzgesetze"}
Die folgenden Regeln gelten für nicht Null Basen $a$ und $b$ und natürliche Exponenten $m$ und $n$. Im Quotient der Potenzen mit derselben Basis gehen wir davon aus, dass $m$ größer als $n$ ist.

| Operation | Regel | Beispiel |
|---|---|---|
| Produkt auf derselben Grundlage | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Quotient mit derselben Basis | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^6}{5^2} = 5^4$ |
| Leistung | $\left(a^m\right)^n = a^{m \cdot n}$ | $\left(3^2\right)^4 = 3^8$ |
| Produkt mit demselben Exponent | $a^n \cdot b^n = (a \cdot b)^n$ | $2^3 \cdot 5^3 = 10^3$ |
| Quotient mit dem gleichen Exponent | $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$ | $\dfrac{6^4}{3^4} = 2^4$ |

Die erste Regel wird durch Zählen der Faktoren erreicht: $2^3 \cdot 2^4$ ist das Produkt von $3 + 4 = 7$ Faktoren gleich $2$. Die Regeln betreffen Produkte und Quotienten. Für eine Kraftsumme gibt es keine ähnliche Regel: $2^3 + 2^4 = 8 + 16 = 24$, die sich von $2^7 = 128$ unterscheidet.
:::

:::definizione{#esponente-zero-negativo titolo="Exponent null und negative Exponenten"}
Für $a \neq 0$ und eine natürliche Zahl $n$, definieren
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}.
$$
Diese Definitionen bewahren die Quotientenregel für alle Integer-Exponenten. Die Gesetze der Exponenten halten jetzt für positive, negative und Null Exponenten. $\dfrac{a^3}{a^3}$ ergibt $1$, und die Regel gibt $a^{3-3} = a^0$. $\dfrac{a^2}{a^5} = \dfrac{1}{a^3}$ und die Regel gibt $a^{2-5} = a^{-3}$.

Ein negativer Exponent deutet daher auf einen Gegenseitigkeitseffekt hin, wie in $2^{-3} = \dfrac{1}{8}$ und $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$.
:::

:::definizione{#notazione-scientifica titolo="Wissenschaftliche Schreibweise"}
Eine positive Zahl wird in **wissenschaftliche Notation** geschrieben, wenn sie die Form $a \cdot 10^k$ hat, wobei $1 \leq a < 10$ und $k$ eine ganze Zahl ist. Der Exponent $k$ zählt, wie viele Stellen das Komma bewegt: es ist positiv für Zahlen größer oder gleich $10$ und ist negativ für Zahlen kleiner als $1$.
$$
4\,700\,000 = 4{,}7 \cdot 10^6, \qquad 0{,}00032 = 3{,}2 \cdot 10^{-4}.
$$
Diese Notation ist nützlich für Berechnungen, bei denen sehr große oder sehr kleine Zahlen, wie beispielsweise Posten in einem Staatshaushalt, berücksichtigt werden. In Produkten und Quotienten arbeiten getrennt mit den Dezimalfaktoren und den Befugnissen von $10$:
$$
\frac{8{,}4 \cdot 10^9}{2 \cdot 10^4} = \frac{8{,}4}{2} \cdot 10^{9-4} = 4{,}2 \cdot 10^5.
$$
:::

:::teorema{#confronto-potenze titolo="Potenzen vergleichen"}
Um zwei Kräfte zu vergleichen, schreiben Sie sie mit der gleichen Basis oder dem gleichen Exponenten um.

- Mit der gleichen Basis größer als $1$ ist die Leistung mit dem höheren Exponent größer: $2^{10} < 2^{12}$. Wenn die Basis zwischen $0$ und $1$ liegt, kehrt die Bestellung um, weil jeder zusätzliche Faktor das Produkt kleiner macht: $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$ ist größer als $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$.
- Für einen gemeinsamen positiven Exponenten und positiven Basen ist die Leistung mit der größeren Basis größer, wie in $7^5 < 8^5$.

Zum Vergleich $4^{15}$ und $8^{9}$ Sie gehen zur Basis $2$: $4^{15} = \left(2^2\right)^{15} = 2^{30}$ und $8^9 = \left(2^3\right)^9 = 2^{27}$, also $4^{15} > 8^9$. Zum Vergleich $2^{15}$ und $3^{10}$ zum Exponent wechseln $5$: $2^{15} = \left(2^3\right)^5 = 8^5$ und $3^{10} = \left(3^2\right)^5 = 9^5$, also $2^{15} < 3^{10}$.
:::

## Wurzeln und Potenzen mit rationalen Exponenten

:::definizione{#radice titolo="n-te Wurzel"}
Es sei $a \geq 0$ und $n$ einem natürlichen Gehalt von mehr als oder gleich $2$. Die **Wurzel $n$-dies** von $a$, angegeben mit $\sqrt[n]{a}$, ist die Zahl größer oder gleich Null, die, erhöht auf $n$, gibt $a$. Die Zahl $a$ heißt **verwurzelt**und $n$ wird**index** genannt. Für $n = 2$ wird der Index nicht geschrieben und es wird von **Quadratwurzel** gesprochen; für $n = 3$ wird von kubischer Wurzel gesprochen.
$$
\sqrt{49} = 7 \ \text{ denn } \ 7^2 = 49, \qquad \sqrt[3]{8} = 2 \ \text{ denn } \ 2^3 = 8.
$$
$(-7)^2$ entspricht zwar auch $49$, das Symbol $\sqrt{49}$ bezeichnet nur den positiven Wert $7$.

Der Index bestimmt, welche Radikanden eine reelle Wurzel haben.

- Für einen **gerade** Index muss der Radikand nicht negativ sein, weil eine gerade Kraft niemals negativ ist. Der Ausdruck $\sqrt{-4}$ stellt keine reelle Zahl dar.
- Mit dem Index **gleichen** existiert die Wurzel auch für eine negative Wurzel: $\sqrt[3]{-27} = -3$, weil $(-3)^3 = -27$.
:::

:::teorema{#radice-di-un-quadrato titolo="Wurzel eines Quadrats"}
Für jede reelle Zahl $a$
$$
\sqrt{a^2} = |a|.
$$
Die Quadratwurzel ist per Definition größer oder gleich Null, also wird für $a = -5$ $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$ erreicht. Mit den Buchstaben wird der Betrag entfernt, wenn das Zeichen bekannt ist: wenn $x \geq 0$ dann $\sqrt{x^2} = x$, wenn $x < 0$ dann $\sqrt{x^2} = -x$.
:::

:::teorema{#proprieta-radici titolo="Wurzelgesetze"}
Für $a \geq 0$ und $b \geq 0$ gelten folgende Identitäten:
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad (b > 0).
$$
Die erste Regel lässt uns **vollkommene quadratische Faktoren außerhalb des Wurzeltermen** nehmen:
$$
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}.
$$
Um wie Wurzelterme hinzuzufügen, addieren Sie ihre Koeffizienten, wie in $6x + 3x = 9x$. Also gilt $6\sqrt{2} + 3\sqrt{2} = 9\sqrt{2}$. Wenn die Radikanden unterscheiden, nehmen Sie zunächst alle vollkommenen quadratischen Faktoren außerhalb der Wurzelterme:
$$
\sqrt{12} + \sqrt{75} = \sqrt{4 \cdot 3} + \sqrt{25 \cdot 3} = 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}.
$$
:::

:::attenzione
Die Wurzel einer Summe unterscheidet sich von der Summe der Wurzeln. Mit $a = 9$ und $b = 16$ man erhält $\sqrt{9 + 16} = \sqrt{25} = 5$, während $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::teorema{#razionalizzazione titolo="Rationalmachen des Nenners"}
**Reinheitalisierung** bedeutet, dass ein Bruch eine Äquivalente ohne Wurzeln an den Nenner schreibt. Multiplizieren Sie den Zähler und Nenner mit dem gleichen Faktor, gewählt, um den neuen Nenner rational zu machen.

Wenn der Nenner $\sqrt{a}$ ist, verwenden Sie den Faktor $\sqrt{a}$, weil $\sqrt{a} \cdot \sqrt{a} = a$:
$$
\frac{6}{\sqrt{3}} = \frac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$
Wenn der Nenner $\sqrt{a} - \sqrt{b}$ ist, verwenden Sie den Faktor $\sqrt{a} + \sqrt{b}$. Das Produkt einer Differenz und der entsprechenden Summe ist eine Differenz von Quadraten, also $\left(\sqrt{a} - \sqrt{b}\right)\left(\sqrt{a} + \sqrt{b}\right) = a - b$. Für einen Nenner von $\sqrt{a} + \sqrt{b}$, verwenden Sie $\sqrt{a} - \sqrt{b}$.
$$
\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{\left(\sqrt{7} - \sqrt{3}\right)\left(\sqrt{7} + \sqrt{3}\right)} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{7 - 3} = \sqrt{7} + \sqrt{3}.
$$
:::

:::definizione{#esponente-razionale titolo="Potenz mit rationalem Exponenten"}
Für $a > 0$ und einen Bruch $\dfrac{m}{n}$ mit $n \geq 2$ definieren wir
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.
$$
Der Nenner des Exponenten gibt den Index der Wurzel an, und der Zähler gibt die Macht. Insbesondere $a^{\frac{1}{2}} = \sqrt{a}$. Diese Definition erweitert die Gesetze von Exponenten auf rationale Exponenten. Zum Beispiel $a^{\frac{1}{2}} \cdot a^{\frac{1}{2}} = a^{\frac{1}{2} + \frac{1}{2}} = a$, in Übereinstimmung mit $\sqrt{a} \cdot \sqrt{a} = a$.

Die Wurzel zu nehmen, bevor das Ergebnis auf eine Macht erhöht, hält die Zwischenzahlen klein:
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad 25^{-\frac{3}{2}} = \frac{1}{25^{\frac{3}{2}}} = \frac{1}{\left(\sqrt{25}\right)^3} = \frac{1}{125}.
$$
:::

:::esempio{titolo="Wurzelterme vergleichen"}
Positive Zahlen haben die gleiche Reihenfolge wie ihre Quadrate. Um $3\sqrt{2}$ und $2\sqrt{5}$ zu vergleichen, berechnen Sie ihre Quadrate, $\left(3\sqrt{2}\right)^2 = 9 \cdot 2 = 18$ und $\left(2\sqrt{5}\right)^2 = 4 \cdot 5 = 20$. Da $18 < 20$, ergibt es $3\sqrt{2} < 2\sqrt{5}$.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione
Der Mathematik-Abschnitt des TOLC-E gibt Ihnen $13$ Fragen in $30$ Minuten, im Durchschnitt etwas mehr als zwei Minuten pro Frage. Jede Frage hat fünf Antworten, von denen nur eine richtig ist. Eine korrekte Antwort ist $1$ Punkt, eine nicht gegebene Antwort ist $0$ Punkte und eine falsche Antwort entfernt $0{,}25$ Punkte.
:::

:::esempio{titolo="Größenordnung abschätzen"}
Die Abrundung der Zahlen ergibt eine Schätzung. Wenn die Antworten weit voneinander entfernt sind, reicht dieser Wert aus, um zu wählen. $19\%$ von $412$ ist zum Beispiel nahe $20\%$ von $400$ oder $80$. Von den Antworten $7{,}83$, $78{,}28$, $216{,}8$ und $782{,}8$ ist nur $78{,}28$ der Schätzung nahe.
:::

:::esempio{titolo="Antworten durch Einsetzen überprüfen"}
Wenn eine Frage nach einer Zahl fragt, die eine Bedingung erfüllt, versuchen Sie jede Option direkt. Für die Frage "$24\%$ von welcher Zahl entspricht $60$?", überprüfen Sie die Antwort $250$ durch Berechnung $0{,}24 \cdot 250 = 60$.
:::

:::esempio{titolo="Vorzeichen überprüfen"}
Das Zeichen eines Ergebnisses kann einige Antworten ausschließen, bevor Sie berechnen. Ein Betrag und eine Quadratwurzel sind beide nicht negativ, daher ist eine negative Antwort für beides unmöglich. Eine negative Basis, die auf einen seltsamen Exponenten angehoben wird, gibt ein negatives Ergebnis, so dass wir für $(-2)^7$ positive Antworten ausschließen können.
:::

:::esempio{titolo="Prozentuale Änderungen mit dem Wert 100"}
Gibt eine Frage nach den aufeinanderfolgenden prozentualen Veränderungen keinen ursprünglichen Wert an, so ist die Gesamtprozentänderung unabhängig von diesem Wert. Ab $100$ ist der Endwert einfach zu interpretieren. Nach einer Zunahme von $50\%$ und einer Abnahme von $50\%$ erhalten wir $100 \cdot 1{,}5 \cdot 0{,}5 = 75$, so dass die Gesamtänderung eine Abnahme von $25\%$ ist.
:::
