---
titolo: "Funktionen und Graphen"
sommario: "Funktionen, Definitionsbereich, Wertebereich und Graph, Ablesen von Graphen, elementare Funktionen, Symmetrien und Verschiebungen, Verkettung und Umkehrfunktion, grafisches Lösen, Kosten, Erlös und Gewinn."
---

## Funktion, Definitionsbereich und Bildmenge

:::definizione{#funzione titolo="Funktion"}
Der Preis einer Taxifahrt hängt von der zurückgelegten Strecke ab. Zu jeder Strecke gehört genau ein Preis. Eine **Funktion** ist eine Vorschrift, die jeder Zahl $x$ aus einer vorgegebenen Menge *genau eine* Zahl $y$ zuordnet. Dabei heißt $x$ die **unabhängige Variable** und $y$ die **abhängige Variable**. Man bezeichnet die Funktion mit einem Buchstaben, meist $f$, und schreibt $y = f(x)$. Man liest „$y$ gleich $f$ von $x$“.

Wenn das Rennen kostet $3$ EUR bei Abreise und $2$ Euro pro Kilometer, die Kosten in Euro für eine Fahrt von $x$ Kilometer ist $f(x) = 2x + 3$. Der **Wert** der Funktion in einer Zahl wird berechnet, indem die Zahl anstelle von $x$ ersetzt wird:
$$
f(4) = 2 \cdot 4 + 3 = 11.
$$
Ein $4$ Kilometer langer Lauf kostet somit $11$ Euro.
:::

:::definizione{#intervalli titolo="Intervalle"}
Ein **Interval** ist der Satz von reellen Zahlen zwischen zwei Endpunkten, oder der Satz von reellen Zahlen größer oder kleiner als ein einzelner Endpunkt. Eine quadratische Klammer enthält einen Endpunkt und eine Klammer schließt ihn aus.

| Schreiben | Gesamtnummern $x$ |
|---|---|
| $[2, 5]$ | $2 \leq x \leq 5$ |
| $(2, 5]$ | $2 < x \leq 5$ |
| $[0, +\infty)$ | $x \geq 0$ |
| $(-\infty, 1)$ | $x < 1$ |

Symbole $+\infty$ und $-\infty$ Sie lesen "endlicher" und "weniger unendlich" und zeigen an, dass auf dieser Seite das Intervall kein Extrem hat. Das Symbol $\cup$ Es wird "eingefügt": $(-\infty, 1) \cup (3, +\infty)$ ist die Anzahl der kleineren Zahlen $1$ oder größer als $3$.
:::

:::definizione{#dominio-e-immagine titolo="Definitionsbereich und Bildmenge"}
Die **Domain** einer Funktion ist der Satz von Zahlen $x$, für den der Wert $f(x)$ definiert ist. Der **range** ist der Satz aller Werte $y$, die die Funktion als $x$ nimmt, variiert über ihre Definitionsmenge.

Für $f(x) = x^2$ ist die Domain die Gruppe $\mathbb{R}$ aller reellen Zahlen, weil das Quadrat für jede Zahl berechnet wird. Ein Quadrat ist größer oder gleich Null und jede Zahl $y \geq 0$ ist das Quadrat von $\sqrt{y}$, also ist das Bild $[0, +\infty)$.

Wenn die Domain nicht angegeben ist, bedeutet dies die Menge aller reellen Zahlen, für die die Formel Bedeutung hat. In einem konkreten Problem kann die Domain kleiner sein: für die Kosten des Rennens $f(x) = 2x + 3$ die Distanz entspricht $x \geq 0$, so dass die Domain ist $[0, +\infty)$ und das Bild ist $[3, +\infty)$.
:::

:::definizione{#grafico titolo="Graph einer Funktion"}
Ein Punkt in der kartesischen Ebene wird durch zwei Koordinaten $(x; y)$ identifiziert. Lesen Sie die erste, die **abscissa**, auf der horizontalen $x$-Achse und die zweite, die **ordinate**, auf der vertikalen $y$-Achse. Das **graphische** einer Funktion $f$ ist die Menge der Punkte $(x; f(x))$, die sich im Bereich der Domain um $x$ unterscheiden. So liegt ein Punkt $(a; b)$ auf dem Diagramm, wenn $b = f(a)$.

Für $f(x) = 2x + 3$ liegt der Punkt $(4; 11)$ auf dem Diagramm, weil $f(4) = 11$. Der Punkt $(1; 6)$ liegt vom Diagramm ab, weil $f(1) = 5$.

Die Definitionsmenge wird auf der Achse $x$ wie die Axt der Graphenpunkte gelesen. Das Bild ist auf der Achse $y$ zu lesen, wie sie zusammen mit ihren Ordinationen. Jede $x$ der Domain entspricht nur einem Wert von $f(x)$, so dass eine vertikale Gerade auf die Grafik einer Funktion am meisten an einem Punkt trifft. Ein Umfang ist nicht das Diagramm einer Funktion, weil es Paare von Punkten mit der gleichen Abszisse, wie $(0; 1)$ und $(0; -1)$ auf dem Umfang der Mitte und Radius $1$.
:::

## Einen Graphen lesen

:::definizione{#zeri-e-segno titolo="Nullstellen, Vorzeichen und Achsenschnittpunkte"}
Ein **zero** einer Funktion $f$ ist eine $x$ Nummer der Domain, für die $f(x) = 0$. Nullen sind die Abszissen der Punkte, an denen das Diagramm auf Achse $x$ trifft. Die Funktion ist **positiv**für Werte von $x$, wo der Graph über der $x$-Achse und**negativ** liegt, wo er unten liegt.

Das Diagramm trifft auf die Achse $y$ in nur Punkt $(0; f(0))$, wenn $0$ gehört zur Domain.

Für $f(x) = 2x - 6$ gibt das Lösen $2x - 6 = 0$ die Null $x = 3$ an. Der Graph entspricht der $x$-Achse bei $(3; 0)$ und der $y$-Achse bei $(0; -6)$, weil $f(0) = -6$. Die Funktion ist positiv für $x > 3$ und negativ für $x < 3$.
:::

:::definizione{#crescenza titolo="Monoton wachsende und fallende Funktionen"}
Eine Funktion ist **kreppig** in einem Bereich, wenn sie für jedes Drehmoment von $x_1 < x_2$ Zahlen im Bereich $f(x_1) < f(x_2)$ ergibt. Nach rechts geht der Graph hoch. Die Funktion ist **dezentriert**, wenn sie $f(x_1) > f(x_2)$ ergibt und in diesem Fall wird die Grafik heruntergelassen.

Funktion $f(x) = x^2$ ist in $(-\infty, 0]$ absteigend und steigt in $[0, +\infty)$: von $-3 < -1$ folgt $9 > 1$, während von $1 < 3$ folgt $1 < 9$.
:::

:::definizione{#massimi-e-minimi titolo="Extremwerte"}
Die **maximale** einer Funktion ist ihr größter Wert und die **minimum** ihr kleinster. Eine Zahl $x$, bei der die Funktion ihr Maximum erreicht, wird als **maximizer** bezeichnet. Am höchsten Punkt des Graphen ist die vertikale Koordinate das Maximum und die horizontale Koordinate ein Maximierer. Ein **relatives Maximum** ist größer als alle in den benachbarten Stellen verwendeten Werte. Ein Peak, bei dem der Graph steigt und dann fällt, ist ein Beispiel. Die entsprechenden Definitionen für Minima verwenden die niedrigsten Werte.

Die Funktion $f(x) = x^2$ hat mindestens $0$, angenommen am Punkt von mindestens $x = 0$, und hat keine maximale, weil sie Werte so groß wie Sie wollen. Der Höchstwert beträgt $y$, der Höchstwert $x$.
:::

:::esempio{titolo="Einen Graphen vollständig auswerten"}
Um das Diagramm von $f$ zu zeichnen, fügen Sie sich den Punkten $(-4; -1)$, $(-2; 1)$, $(1; -2)$ und $(4; 4)$ in dieser Reihenfolge mit Geradensegmenten.

::grafico{linee="-4,-1 -2,1 1,-2 4,4" punti="-4,-1;-2,1;1,-2;4,4;-3,0;-1,0;2,0" segmenti="-2,0,-2,1;0,-2,1,-2;4,0,4,4;0,4,4,4" xmin=-5 xmax=5 ymin=-3 ymax=5 titolo="Graph von $f$ mit den Nullstellen $-3$, $-1$ und $2$, dem Minimum $-2$ und dem Maximum $4$"}

- Die horizontalen Koordinaten laufen von $-4$ bis $4$, so dass die Definitionsmenge $[-4, 4]$ ist. Die vertikalen Koordinaten sind von $-2$ bis $4$, der Bereich ist $[-2, 4]$.
- Das Diagramm trifft auf Achse $x$ an den Punkten von Abszisse $-3$, $-1$ und $2$, die Nullen sind.
- Die Grafik liegt über der $x$-Achse für $-3 < x < -1$ und $2 < x \leq 4$, so dass die Funktion dort positiv ist. Es ist negativ für $-4 \leq x < -3$ und $-1 < x < 2$.
- Die Funktion steigt auf $[-4, -2]$ und $[1, 4]$ und sinkt auf $[-2, 1]$.
- Das Maximum ist $4$ bei $x = 4$ und das Minimum ist $-2$ bei $x = 1$. Bei $x = -2$ hat die Funktion ein lokales Maximum von $1$, das weniger als das Gesamtmaximum von $4$ ist.
:::

## Elementare Funktionen und ihre Graphen

:::definizione{#funzione-lineare titolo="Lineare Funktion"}
Eine **lineare Funktion** hat die Form $f(x) = mx + q$, mit $m$ und $q$ Zahlen zugewiesen, und seine Grafik ist eine Gerade. Die Zahl $q$ ist der $f(0)$ Wert, das heißt die Koordinaten des Punktes, an dem die Linie die $y$-Achse trifft. Die Zahl $m$ wird **Winkel-Koeffizient** genannt und ist die Änderung von $y$, wenn $x$ um $1$ erhöht wird. Die Funktion wird größer, wenn $m > 0$, absteigend, wenn $m < 0$ und konstant, wenn $m = 0$.

Bei zwei verschiedenen Punkten auf dem Graphen teilen $(x_1; y_1)$ und $(x_2; y_2)$ die Änderung der vertikalen Koordinaten durch die Änderung der horizontalen Koordinaten, um die Steigung zu finden:
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Wenn eine lineare Funktion $f(2) = 3$ und $f(6) = 5$ erfüllt, dann $m = \dfrac{5 - 3}{6 - 2} = \dfrac{1}{2}$. Die erste Bedingung zu ersetzen, $f(2) = 3$, gibt $\dfrac{1}{2} \cdot 2 + q = 3$, so $q = 2$ und $f(x) = \dfrac{1}{2}x + 2$. Für mehr über Gleichungen der Geraden, siehe das Kapitel über analytische Geometrie.
:::

:::definizione{#funzione-quadratica titolo="Quadratische Funktion"}
Eine **quadratische Funktion** hat die Form $f(x) = ax^2 + bx + c$ mit $a \neq 0$ und ihre Grafik ist eine Parabel mit vertikaler Achse. Wenn $a > 0$ die Parabel nach oben konkav ist und sein unterer Punkt der **Vertike ist**. Wenn $a < 0$ die Konkavität nach unten und der Gipfel ist der höchste Punkt. Die Abszisse der Gipfel
$$
x_V = -\frac{b}{2a}
$$
und die Ordnung ist der Wert $f(x_V)$. Nullen sind die Lösungen der Gleichung $ax^2 + bx + c = 0$. Die Parabel ist symmetrisch zur vertikalen Gerade, die durch den Gipfel geht. Wenn es zwei Nullen gibt, ist $x_V$ also der Durchschnitt der Nullen.

Für $f(x) = x^2 - 4x + 3$ haben wir $x_V = \dfrac{4}{2} = 2$ und $f(2) = 4 - 8 + 3 = -1$, also ist der Scheitel $(2; -1)$. Da $a = 1 > 0$ ist das Minimum $-1$ und der Bereich $[-1, +\infty)$. Die Nullen sind $1$ und $3$, deren Mittelwert $2$ ist.

::grafico{f="x^2-4*x+3" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.6,V" xmin=-1.5 xmax=5.5 ymin=-2 ymax=6 titolo="Parabel $y = x^2 - 4x + 3$ mit Scheitelpunkt $V(2; -1)$ und Nullstellen $1$ und $3$. Sie schneidet die $y$-Achse im Punkt $(0; 3)$"}
:::

:::definizione{#funzione-valore-assoluto titolo="Betragsfunktion"}
Der **Betrag** einer Zahl ist der Abstand von Null:
$$
|x| = \begin{cases} x & \text{falls } x \geq 0\\ -x & \text{falls } x < 0 \end{cases}
$$
Das Diagramm besteht aus zwei Halbrad-Richtungen, die vom Ursprung an beginnen: dem Teil der Linie $y = x$ mit $x \geq 0$ und dem Teil der Linie $y = -x$ mit $x < 0$. Die Domain ist $\mathbb{R}$, das Bild ist $[0, +\infty)$ und das Minimum ist $0$, in $x = 0$ angenommen. Funktion $f(x) = |x - 3|$ nimmt das Minimum $0$ in $x = 3$, d. h. an dem Punkt, an dem der Ausdruck $x - 3$ abbricht.
:::

:::definizione{#funzioni-potenza-e-radice titolo="Potenz- und Wurzelfunktionen"}
Betrachten Sie eine **Leistung Funktion** der Form $f(x) = x^n$, wo $n$ eine ganze Zahl größer oder gleich $2$ ist. Sein Bereich ist $\mathbb{R}$ und die Form des Graphen hängt davon ab, ob der Exponent gleichmäßig oder ungerade ist.

- Wenn $n$ gleich ist, sind alle Werte nicht negativ und der Bereich ist $[0, +\infty)$. Die Funktion sinkt bei $x \leq 0$ und bei $x \geq 0$ wie bei $y = x^2$.
- Wenn $n$ seltsam ist, steigt die Funktion über $\mathbb{R}$, negativ für $x < 0$ und hat einen Bereich $\mathbb{R}$, wie in $y = x^3$.

Die Funktion **quadratische Wurzel** $f(x) = \sqrt{x}$ hat Definitionsmenge $[0, +\infty)$ und Bild $[0, +\infty)$ und wird immer größer. Es nimmt zu und sein Graph durchläuft $(0; 0)$, $(1; 1)$, $(4; 2)$ und $(9; 3)$. Mit $x$ Zuwächse von $4$ auf $9$ steigt der Funktionswert um nur eine Einheit.

::grafico{f="x^2;x^3" punti="1,1;-1,1;-1,-1" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 titolo="Die Graphen von $y = x^2$ und $y = x^3$ verlaufen beide durch den Ursprung und den Punkt $(1; 1)$. Bei $x = -1$ betragen die Funktionswerte $1$ und $-1$"}
:::

:::definizione{#proporzionalita-inversa titolo="Umgekehrte Proportionalität"}
Zwei positive Mengen sind umgekehrt proportional, wenn ihr Produkt eine konstante $k$ ist. Die entsprechende Funktion ist
$$
f(x) = \frac{k}{x}, \qquad k \neq 0.
$$
Die volle Definitionsmenge dieser Formel ist der Satz aller nicht Null-Realzahlen, $(-\infty, 0) \cup (0, +\infty)$. Der Graph ist eine **Hyperbel** mit zwei Zweigen. Es trifft nie auf eine Achse, weil $x$ nicht Null und ein Bruch mit Zähler $k \neq 0$ nicht gleich Null sein kann. Eine Gerade, der sich das Diagramm nähert, ohne es zu berühren, wird **Asymptote** genannt. Hier sind beide Achsen Asymptoten. Wenn $k > 0$, die Funktion auf jedem der beiden Intervalle in seinem Bereich abnimmt.

Mit einem Budget von $600$ Euro und einem Preis von $x$ Euro pro Stück können Sie $f(x) = \dfrac{600}{x}$ Artikel kaufen, wenn die Division exakt ist. Bei $20$ Euro kann jeder $30$ Artikel kaufen, und bei $40$ Euro kann jeder $15$ kaufen. Die Preisdifferenzierung ist die Hälfte der Menge.

::grafico{f="4/x" punti="1,4;2,2;4,1;-1,-4;-2,-2;-4,-1" xmin=-5 xmax=5 ymin=-5 ymax=5 titolo="Auf der Hyperbel $y = \dfrac{4}{x}$ ist das Produkt der Koordinaten in jedem Punkt gleich $4$"}
:::

:::definizione{#esponenziale-e-logaritmo titolo="Exponentialfunktion und Logarithmusfunktion"}
Sowohl $a$ eine positive Zahl und nicht $1$. Die **Exponentialfunktion** Basis $a$ ist $f(x) = a^x$. Das **logaritmo** basierend auf $a$ einer $x$-positiven Zahl, angegeben mit $\log_a x$, ist der Exponent, der $a$ gegeben werden muss, um $x$: $\log_2 8 = 3$ zu erhalten, weil $2^3 = 8$. Die **Logarithmusfunktion** ist $g(x) = \log_a x$.

| | $y = a^x$ | $y = \log_a x$ |
|---|---|---|
| Definitionsmenge | $\mathbb{R}$ | $(0, +\infty)$ |
| Bild | $(0, +\infty)$ | $\mathbb{R}$ |
| Punkt, an dem das Diagramm vorbeigeht | $(0; 1)$, denn $a^0 = 1$ | $(1; 0)$, denn $\log_a 1 = 0$ |
| Wenn $a > 1$ | monoton wachsend | monoton wachsend |
| Wenn $0 < a < 1$ | monoton fallend | monoton fallend |

Die Exponentialfunktion ist immer positiv, also hat sie keine Nullen. Die logarithmische Funktion hat nur eine Null, $x = 1$. Das Kapitel über Exponentiale und Logarithmen umfasst ihre Eigenschaften, Gleichungen und Ungleichungen.

::grafico{f="2^x;x;log(x)/log(2)" legenda="y = 2^x;y = x;y = \log_2 x" punti="0,1;1,0;1,2;2,1" uguale=1 xmin=-4 xmax=6 ymin=-2.5 ymax=4.5 titolo="Die Graphen von $y = 2^x$ und $y = \log_2 x$ liegen symmetrisch zur Geraden $y = x$"}
:::

## Definitionsmenge einer Funktion

:::teorema{#condizioni-di-esistenza titolo="Bedingungen für die Definitionsmenge"}
Die folgenden drei Operationen sind nur für bestimmte reelle Zahlen definiert. Jeder setzt eine **Einschränkung** auf den Ausdruck $A(x)$, auf den er Anwendung findet.

| In der Formel erscheint | Bedingung | Grund |
|---|---|---|
| einem Bruch mit einem Nenner $A(x)$ | $A(x) \neq 0$ | die Teilung durch Null ist nicht definiert |
| einer Indexwurzel von $\sqrt{A(x)}$ | $A(x) \geq 0$ | Keine reelle Zahl hat negative Quadrat |
| einem Logarithmus $\log_a A(x)$ | $A(x) > 0$ | eine Potenz mit positiver Basis ist stets positiv |

Summen, Produkte, positive Ganzzahlkräfte, ungerade Wurzeln und Exponentiale mit positiven Basen werden für alle realen Inputs definiert. Die Definitionsmenge besteht aus allen Zahlen, die jede Einschränkung in der Formel erfüllen.

- Für $f(x) = \dfrac{x + 1}{x^2 - 9}$ ist die Bedingung $x^2 - 9 \neq 0$, d.h. $x \neq -3$ und $x \neq 3$. Der Definitionsbereich ist $(-\infty, -3) \cup (-3, 3) \cup (3, +\infty)$. Der Zähler verlangt keine Bedingungen, und der Punkt $-1$ gehört zu der Domain, mit $f(-1) = 0$.
- Für $g(x) = \sqrt{6 - 2x}$ ist die Bedingung $6 - 2x \geq 0$, d.h. $x \leq 3$. Der Definitionsbereich ist $(-\infty, 3]$.
- Für $h(x) = \log_2 (x - 5)$ ist die Bedingung $x - 5 > 0$. Der Definitionsbereich ist $(5, +\infty)$.
:::

:::esempio{titolo="Mehrere Bedingungen in derselben Formel"}
Wenn mehrere Operationen Beschränkungen auferlegen, lösen Sie die Bedingungen zusammen als System. Für $f(x) = \dfrac{\sqrt{x + 2}}{x - 1}$ muss der Radikand nicht negativ sein und der Nenner nicht Null sein:
$$
\begin{cases} x + 2 \geq 0\\ x - 1 \neq 0 \end{cases} \quad\Longrightarrow\quad \begin{cases} x \geq -2\\ x \neq 1 \end{cases}
$$
Der Pfeil $\Longrightarrow$ bedeutet "implies". Der Definitionsbereich ist $[-2, 1) \cup (1, +\infty)$.

Wenn eine Quadratwurzel der gesamte Nenner ist, muss der Radikand nicht negativ sein und kann nicht gleich Null sein, also muss er positiv sein. Für $g(x) = \dfrac{1}{\sqrt{4 - x}}$ ist die Bedingung $4 - x > 0$ und die Definitionsmenge $(-\infty, 4)$.
:::

:::attenzione
Bestimmen Sie die Domain aus der ursprünglichen Formel, bevor Sie sie vereinfachen. Für $x \neq 2$ entspricht die Funktion $f(x) = \dfrac{x^2 - 4}{x - 2}$ $x + 2$, weil $x^2 - 4 = (x - 2)(x + 2)$. Der Wert $2$ ist noch ausgeschlossen, da er den ursprünglichen Nenner Null macht.
:::

## Symmetrien und Transformationen von Graphen

:::definizione{#funzioni-pari-e-dispari titolo="Gerade und ungerade Funktionen"}
Angenommen, die Definitionsmenge von $f$ ist symmetrisch ungefähr Null, so dass für jede Zahl $x$ in der Definitionsmenge, $-x$ gehört auch zu ihr.

- Eine Funktion ist **gerade**, wenn $f(-x) = f(x)$ für jeden $x$ in seinem Bereich. Sein Graph ist symmetrisch um die $y$-Achse.
- Eine Funktion ist **ungerade** wenn $f(-x) = -f(x)$ für jeden $x$ in seinem Bereich. Sein Diagramm ist symmetrisch zum Ursprung.

Um Symmetrie zu erkennen, berechnen wir $f(-x)$ und vergleichen das Ergebnis mit $f(x)$ und $-f(x)$.

- Für $f(x) = x^4 - 3x^2$ haben wir $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2$, also ist $f$ quitt.
- Für $g(x) = x^3 - 5x$ erhält man $g(-x) = -x^3 + 5x = -g(x)$, also ist $g$ seltsam.
- Für $h(x) = x^2 + x$ erhalten Sie $h(1) = 2$ und $h(-1) = 0$. Da $h(-1)$ von $h(1)$ und $-h(1)$ abweicht, ist die Funktion $h$ weder gleich noch ungerade.

Ein Polynom, das nur gleich starke Kräfte enthält, einschließlich eines konstanten Terms, ist eine gerade Funktion. Ein Polynom, das nur ungerade Kräfte enthält, ist eine ungerade Funktion.
:::

:::teorema{#traslazioni titolo="Verschiebungen des Graphen"}
$k$ sei eine positive Zahl. Jede Funktion in der Tabelle hat einen Graphen, der durch Verschiebung des Graphen von $y = f(x)$ ohne Änderung seiner Form erhalten wird.

| Funktion | Diagramm verschieben von $f$ |
|---|---|
| $y = f(x) + k$ | $k$ Einheiten nach oben |
| $y = f(x) - k$ | $k$ Einheiten nach unten |
| $y = f(x - k)$ | $k$ Einheiten nach rechts |
| $y = f(x + k)$ | $k$ Einheiten nach links |

In den ersten beiden Zeilen wird jeder Bestellung $k$ hinzugefügt oder entfernt. In der dritten Zeile nimmt die Funktion $f(x - k)$ in $x$ den Wert an, den $f$ in $x - k$ annimmt, so dass jeder Punkt des Diagramms von $f$ $k$ Einheiten rechts wiedergefunden wird.

Das Diagramm von $y = |x - 2| + 1$ ist das Diagramm von $y = |x|$, das von $2$ Einheiten nach rechts und $1$ Einheiten nach oben bewegt wird. Der Punkt $(0; 0)$, in der $|x|$ das Minimum übernimmt, geht in Ziffer $(2; 1)$, so dass das Minimum von $|x - 2| + 1$ ist $1$ und wird in $x = 2$ übernommen.

::grafico{f="abs(x-2)+1;abs(x)" legenda="y = |x - 2| + 1;y = |x|" punti="0,0;2,1" vettori="0,0,2,1" xmin=-4 xmax=6 ymin=-1 ymax=6 titolo="Gestrichelter Graph von $y = |x|$ und verschobener Graph $y = |x - 2| + 1$"}
:::

:::teorema{#simmetrie-del-grafico titolo="Achsenspiegelungen und Betrag"}
- Das Diagramm von $y = -f(x)$ ist das symmetrische Diagramm von $f$ gegenüber der Achse $x$, da jede bestellte Zeichen ändert. Das Diagramm von $y = -x^2$ ist eine Parabel mit Konkavität nach unten.
- Der Graph von $y = f(-x)$ ist die Reflexion des Graphen von $f$ in der $y$-Achse. So ist beispielsweise der Graph von $y = 2^{-x}$, äquivalent $y = \left(\dfrac{1}{2}\right)^x$, die Spiegelung des Graphen von $y = 2^x$ über die vertikale Achse.
- Der Graph von $y = |f(x)|$ stimmt mit dem von $f$ überall wo $f(x) \geq 0$. Spiegeln Sie alle Teile unterhalb der $x$-Achse über die $x$-Achse. Funktion $x^2 - 4$ ist $-4$ in $x = 0$ wert, also $|x^2 - 4|$ ist $4$ in $x = 0$.
:::

## Verkettete Funktion und Umkehrfunktion

:::definizione{#funzione-composta titolo="Verkettete Funktion"}
Die **Kompositfunktion** von $f$ und $g$ wird durch die Anwendung der beiden Funktionen nacheinander erreicht. Es wird durch $g \circ f$, gelesen "$g$ mit $f$ zusammengesetzt", und wird durch definiert
$$
(g \circ f)(x) = g(f(x)).
$$
Erst bewerten $f(x)$, dann $g$ auf das Ergebnis anwenden. Für $f(x) = x + 3$ und $g(x) = x^2$ erhält man
$$
g(f(x)) = (x + 3)^2, \qquad f(g(x)) = x^2 + 3.
$$
In $x = 1$ ist die erste $16$ und die zweite $4$ wert, so dass das Ergebnis hängt von der Reihenfolge ab, in der die Funktionen angewendet werden.

$20\%$ Rabatt auf einen Preis von $x$ Euro ist durch $s(x) = 0{,}8x$ und $10$ Euro Gutschein durch $b(x) = x - 10$ vertreten. Für einen Artikel zu $100$ Euro, die Anwendung der Rabatt zuerst und dann gibt der Gutschein einen endgültigen Preis von $b(s(100)) = 80 - 10 = 70$ Euro. Mit dem Gutschein zuerst und dann die Anwendung des Rabatts gibt $s(b(100)) = 0{,}8 \cdot 90 = 72$ Euro.
:::

:::definizione{#funzione-inversa titolo="Umkehrfunktion"}
Eine Funktion $f$ ist **invertiert**, wenn bei verschiedenen Domainnummern verschiedene Werte zugeordnet werden. In diesem Fall kommt jeder $y$ des Bildes von nur $x$, und die **Reverse Funktion**, angegeben mit $f^{-1}$, weist $y$ auf diese Zahl $x$ hin. Für jede $x$ Domain gilt somit $f^{-1}(f(x)) = x$.

Um das Inverse zu finden, schreiben Sie $y = f(x)$, lösen Sie für $x$ in Bezug auf $y$ und tauschen Sie dann die Namen der Variablen. Für $f(x) = 2x - 6$:
$$
\begin{aligned}
y &= 2x - 6\\[6pt]
x &= \frac{y + 6}{2}\\[6pt]
f^{-1}(x) &= \frac{x + 6}{2}
\end{aligned}
$$
Die Kontrolle mit einer Nummer bestätigt das Ergebnis: $f(5) = 4$ und $f^{-1}(4) = \dfrac{4 + 6}{2} = 5$.

Wenn der Punkt $(a; b)$ auf dem Graphen $f$ liegt, dann liegt $(b; a)$ auf dem Graphen $f^{-1}$. Die Graphen sind daher symmetrisch um die Zeile $y = x$. So sind beispielsweise die Exponentialfunktion $a^x$ und die logarithmische Funktion $\log_a x$ umgekehrt voneinander.

Die Funktion $f(x) = x^2$ mit Definitionsmenge $\mathbb{R}$ ist nicht umkehrbar, weil $f(3) = f(-3) = 9$. Die Beschränkung der Definitionsmenge auf $[0, +\infty)$ macht sie mit inverse $\sqrt{x}$ umkehrbar.

::grafico{f="sqrt(x);x" curve="t,t^2,0,2.1" legenda="y = \sqrt{x};y = x;y = x^2" punti="2,4;4,2;1,1" uguale=1 xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4.5 titolo="Für $x \geq 0$ liegen die Graphen von $y = x^2$ und $y = \sqrt{x}$ symmetrisch zur Geraden $y = x$. Dem Punkt $(2; 4)$ entspricht der Punkt $(4; 2)$"}
:::

:::attenzione
Das Symbol $f^{-1}$ zeigt die Umkehrfunktion an und hat eine andere Bedeutung als die der beiden $\dfrac{1}{f(x)}$. Bei $f(x) = 2x - 6$ ergibt sich $f^{-1}(4) = 5$, während bei $\dfrac{1}{f(4)} = \dfrac{1}{2}$.
:::

## Grafische Lösung von Gleichungen und Ungleichungen

:::teorema{#risoluzione-grafica titolo="Gleichungen und Ungleichungen an Graphen ablesen"}
Zeichne die Graphen $f$ und $g$ auf den gleichen Koordinatenachsen.

- Die Lösungen von $f(x) = g(x)$ sind die horizontalen Koordinaten der Punkte, an denen die Diagramme aufeinandertreffen.
- Die Lösungen von $f(x) > g(x)$ sind die Werte von $x$, für die das Diagramm von $f$ über dem von $g$ liegt.
- Die Lösungen von $f(x) < g(x)$ sind die Werte von $x$, für die der Graph von $f$ unter dem von $g$ liegt.

An einem Schnittpunkt haben die Funktionen den gleichen Wert, so dass die horizontale Koordinaten $f(x) = g(x)$ erfüllt.

Die Parabola $y = x^2$ und die Linie $y = x + 2$ schneiden sich bei $(-1; 1)$ und $(2; 4)$, so dass die Gleichung $x^2 = x + 2$ Lösungen $x = -1$ und $x = 2$ hat. Zwischen den Schnittpunkten liegt die Parabel unterhalb der Geraden, so dass die Lösungsmenge $x^2 < x + 2$ $(-1, 2)$ beträgt. Die Lösungsmenge $x^2 > x + 2$ ist $(-\infty, -1) \cup (2, +\infty)$.

::grafico{f="x^2;x+2" punti="-1,1;2,4" segmenti="-1,0,-1,1;2,0,2,4" xmin=-3.5 xmax=3.5 ymin=-1 ymax=7 titolo="Die Parabel $y = x^2$ und die Gerade $y = x + 2$ schneiden sich an den Stellen $-1$ und $2$"}

Die Lösungen von $f(x) = k$, bei denen $k$ eine Konstante ist, sind die horizontalen Koordinaten der Punkte, bei denen der Graph von $f$ der horizontalen Geraden $y = k$ entspricht.
:::

:::esempio{titolo="Anzahl der Lösungen einer Gleichung"}
Ein Diagramm kann zeigen, wie viele Lösungen eine Gleichung hat, auch wenn es keine einfache Formel für die Suche nach ihnen.

In der Gleichung $2^x = 3 - x$ nimmt die Funktion $2^x$ zu und $3 - x$ nimmt ab, so dass sich ihre Graphen höchstens einmal kreuzen. Für $x = 1$ sind beide Seiten $2$ wert, daher ist $x = 1$ die einzige Lösung.

Um $x^2 - 4x + 3 = k$ zu lösen, zählen die Schnittpunkte der horizontalen Geraden $y = k$ mit der nach oben öffnenden Parabel, deren Scheitel $(2; -1)$ ist. Es gibt zwei Lösungen, wenn $k > -1$, eine, wenn $k = -1$ und keine, wenn $k < -1$.
:::

## Funktionen in der Wirtschaft

:::definizione{#costo-ricavo-profitto titolo="Kosten, Erlös und Gewinn"}
Ein Unternehmen produziert und verkauft $q$ Einheiten von einem guten, mit $q \geq 0$.

- Die **Gesamtkosten** $C(q)$ ist die Summe der **Fixkosten**, die nicht von der Menge abhängig sind, die produziert wird, wie eine Miete, und **Variable Kosten**. Wenn die variablen Kosten pro Einheit konstant bei $c$ sind, dann $C(q) = F + c \cdot q$, wo $F$ feste Kosten bezeichnet.
- **Ertrag** $R(q)$ ist der Betrag, der aus dem Verkauf eingelöst wird. Wenn jede Einheit zu Preis $p$ verkauft wird, dann $R(q) = p \cdot q$.
- Der **Gewinn** $P(q)$, auch als nützlich bezeichnet, ist der Unterschied $P(q) = R(q) - C(q)$. Ein negativer Gewinn bedeutet einen Verlust.

Mit Festkosten von $2\,000$ Euro, einem Preis von $6$ Euro pro Einheit und einem Preis von $10$ Euro pro Einheit erhalten Sie
$$
\begin{aligned}
C(q) &= 2\,000 + 6q\\[6pt]
R(q) &= 10q\\[6pt]
P(q) &= 10q - (2\,000 + 6q) = 4q - 2\,000
\end{aligned}
$$
Für $q = 300$ ist der Gewinn $4 \cdot 300 - 2\,000 = -800$ Euro, das ist ein Verlust von $800$ Euro. Für $q = 800$ beträgt der Gewinn $1\,200$ Euro.
:::

:::definizione{#punto-di-pareggio titolo="Gewinnschwelle"}
Der **Break-Even-Punkt** ist die Menge, zu der Einnahmen Gesamtkosten entsprechen, so dass der Gewinn gleich Null ist. Es wird durch Lösung gefunden $R(q) = C(q)$. Für $C(q) = 2\,000 + 6q$ und $R(q) = 10q$:
$$
\begin{aligned}
10q &= 2\,000 + 6q\\[6pt]
4q &= 2\,000\\[6pt]
q &= 500
\end{aligned}
$$
Auf dem Diagramm ist der Break-even Punkt die Abszisse der Schnittmenge der Einnahmen- und Kostenkurven. Für $q < 500$ liegt die Kostenkurve über der Umsatzkurve, und das Unternehmen macht einen Verlust. Für $q > 500$ Einnahmen übersteigt Kosten und das Unternehmen macht einen Gewinn.

Jede verkaufte Einheit trägt $p - c$ zu festen Kosten bei, vorausgesetzt $p > c$. Das Unternehmen bricht auch dann, wenn diese Beiträge alle Fixkosten decken, so
$$
q = \frac{F}{p - c} = \frac{2\,000}{10 - 6} = 500.
$$

::grafico{f="2000+6*x;10*x" legenda="C(q) = 2\,000 + 6q;R(q) = 10q" punti="500,5000" segmenti="500,0,500,5000;0,5000,500,5000" nomi="q (Einheiten),euro" xmin=0 xmax=1000 ymin=0 ymax=10000 titolo="Gesamtkosten und Erlös in Euro. Die Graphen schneiden sich bei $q = 500$. Dort betragen Kosten und Erlös jeweils $5\,000$ Euro"}
:::

:::esempio{titolo="Maximaler Gewinn bei einer quadratischen Funktion"}
Wenn der Verkaufspreis linear sinkt, wenn die verkaufte Menge steigt, ist der Umsatz eine quadratische Funktion. Der Verkauf von $q$ Einheiten mit $60 - q$ Euro erwirtschaftet jeweils einen Umsatz von $R(q) = q(60 - q) = 60q - q^2$. Mit Gesamtkosten $C(q) = 20q + 300$, Gewinn ist
$$
P(q) = 60q - q^2 - (20q + 300) = -q^2 + 40q - 300.
$$
Das Diagramm von $P$ ist eine Parabel mit Konkavität nach unten, so dass der maximale Gewinn am Gipfel liegt. Der Gipfel ist $q_V = -\dfrac{40}{2 \cdot (-1)} = 20$ und der maximale Gewinn $P(20) = -400 + 800 - 300 = 100$ Euro. Die Nullen von $P$, das heißt $q = 10$ und $q = 30$, sind die ausgeglichenen Punkte, und der Gewinn ist positiv für $10 < q < 30$.
:::

## Schnelle Lösungsverfahren für Testfragen

:::esempio{titolo="Probewerte in Aufgaben zum Definitionsbereich"}
Eine Zahl gehört zur Definitionsmenge, wenn sie in der Formel ersetzt wird, es Ihnen erlaubt, alle Berechnungen durchzuführen. Jede Antwort wird mit wenigen Zahlen überprüft, die auf der letzten Seite der vorgeschlagenen Intervalle ausgewählt wurden. Für $f(x) = \dfrac{\sqrt{x - 1}}{x - 3}$ bricht die Zahl $3$ den Nenner ab, also sind die Antworten mit $3$ falsch. Die Zahl $1$ gibt $f(1) = \dfrac{0}{-2} = 0$, also sind die Antworten falsch, die $1$ ausschließen. Der Definitionsbereich ist $[1, 3) \cup (3, +\infty)$.
:::

:::esempio{titolo="Bekannte Punkte elementarer Funktionen"}
Verwenden Sie die Definitionsmenge und einige bekannte Punkte, um einen Graphen zu identifizieren.

| Funktion | Schaubildpunkte | Definitionsmenge |
|---|---|---|
| $y = a^x$ | $(0; 1)$ und $(1; a)$ | $\mathbb{R}$ |
| $y = \log_a x$ | $(1; 0)$ und $(a; 1)$ | $(0, +\infty)$ |
| $y = \sqrt{x}$ | $(0; 0)$, $(1; 1)$ und $(4; 2)$ | $[0, +\infty)$ |
| $y = \dfrac{k}{x}$ | $(1; k)$ und $(k; 1)$ | $x \neq 0$ |

Das Diagramm von $y = \log_3 x$ geht also durch $(1; 0)$ und $(3; 1)$ und hat keine Punkte mit $x \leq 0$.
:::

:::esempio{titolo="Abszisse des Scheitelpunkts als Mittelwert der Nullstellen"}
Wenn eine quadratische Funktion als Produkt geschrieben wird, werden Nullen von den Faktoren gelesen, und die Abszisse des Gipfels ist ihr Durchschnitt. Für $f(x) = (x - 1)(x - 7)$ sind es $1$ und $7$, also $x_V = \dfrac{1 + 7}{2} = 4$ und $f(4) = 3 \cdot (-3) = -9$. Das Minimum der Funktion ist $-9$.
:::
