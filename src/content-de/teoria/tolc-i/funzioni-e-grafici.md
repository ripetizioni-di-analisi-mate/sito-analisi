---
titolo: "Funktionen, Graphen, Exponentialfunktionen und Logarithmen"
sommario: "Definitions- und Wertebereich, Ablesen und Transformieren von Graphen, Verkettungen und Umkehrfunktionen, Exponentialmodelle und logarithmische Gleichungen."
---

## Funktionen, Tabellen und Graphen

:::definizione{#funzione titolo="Funktion und Funktionswert"}
Eine **Funktion** ist eine Vorschrift, die jedem Element einer Ausgangsmenge *genau ein* Element einer Zielmenge zuordnet. Zum Beispiel ist die Vorschrift „Jeder Zahl wird ihr Doppeltes zugeordnet“ eine Funktion. Der Zahl $3$ ordnet sie $6$ zu.

Das Startset wird **domain** genannt und das Ziel setzt die Codomain. Die Notation $f:A\to B$ bezeichnet eine Funktion $f$ mit Definitionsmenge $A$ und Codomain $B$, und $x\in A$ wird mit "$x$ gehört zu $A$" bezeichnet. Ein Element $x$ der Definitionsmenge wird als **input**bezeichnet; das Element, das die Funktion ihr zuweist, wird $f(x)$ geschrieben, wird "$f$ von $x$" gelesen und ist der**Wert** der Funktion bei $x$. Je nach Problemstellung stellt $x$ eine Zeit, eine Länge oder eine Zahl ohne Einheiten dar. Der Satz von reellen Zahlen wird durch $\mathbb R$ bezeichnet.

Die Regel ist in der Regel eine Formel. Um $f(x)=2x^2-1$ bei $x=-3$ zu bewerten, schreiben Sie $-3$ in Klammern, anstelle von $x$:
$$
f(-3)=2\cdot(-3)^2-1=2\cdot9-1=17 .
$$
Das Quadrat gilt für die ganze Zahl $-3$, Zeichen enthalten. $f(2x)$ wird durch das Schreiben $2x$ anstelle von $x$ gefunden und entspricht $2\cdot(2x)^2-1=2\cdot4x^2-1=8x^2-1$.
:::

:::definizione{#immagine titolo="Bildmenge und grafische Darstellung"}
Die **Range** einer Funktion $f$ ist der Wertsatz, den die Funktion nimmt, d.h. die Zahlen $f(x)$, die als $x$ erhalten werden, variieren über die gesamte Definitionsmenge $A$. Es ist $f(A)$ geschrieben und ist ein Teil der Codomain. Der einzelne Wert $f(x)$ wird als Bild von $x$ bezeichnet.

$f(x)=x^2$ hat beispielsweise Domain und Codomain $\mathbb R$. Ein Quadrat ist nicht negativ, d.h. größer oder gleich Null, also ist keine negative Zahl ein Wert von $f$. Jede Zahl $y\ge0$ ist stattdessen ein Wert von $f$, weil $y=f(\sqrt y)$. Der Bereich ist somit das Intervall $[0,+\infty)$. In einem Intervall zeigt eine quadratische Klammer einen enthaltenen Endpunkt und eine runde Klammer einen ausgeschlossenen; die Symbole $+\infty$ und $-\infty$, "plus infinity" und "minus infinity", zeigen an, dass das Intervall ohne Ende nach rechts oder links weitergeht.

Der **graph** von $f$ ist der Satz von Punkten $(x,f(x))$ in der kartesischen Ebene. Die erste Zahl des Paares ist die **horizontale Koordinaten**und wird auf der horizontalen Achse gelesen; die zweite ist die**vertikale Koordinaten** und wird auf der vertikalen Achse gelesen. Um $f(2)$ zu lesen, starten Sie von dem Punkt $2$ auf der horizontalen Achse, bewegen Sie sich vertikal zur Kurve und lesen Sie die vertikale Koordinaten. Eine vertikale Gerade trifft höchstens einmal auf den Graphen einer Funktion, da jeder Eingabe genau ein Wert zugeordnet wird.
:::

:::esempio{titolo="Informationen aus einer Tabelle"}
Eine Tabelle definiert eine Funktion, indem sie die Eingaben und die entsprechenden Werte auflistet.

| $x$ | $1$ | $2$ | $5$ |
|---|---|---|---|
| $f(x)$ | $4$ | $4$ | $7$ |

Die Tabelle gibt $f(1)=4$ und $f(5)=7$, also $f(1)+f(5)=4+7=11$. Die Zahlen $4$ und $7$ gehören zum Bereich. Der Wert $f(3)$ wird nicht angegeben, da $3$ nicht unter den Eingängen erscheint; er kann nur gefunden werden, wenn die Frage eine Regel enthält, die auch für $3$ gilt.

Die Eingänge $1$ und $2$ haben den gleichen Wert $4$, aber jeder Eingang hat genau einen Wert, so dass die Tabelle eine Funktion definiert. Eine Funktion, in der zwei verschiedene Eingänge einen Wert teilen, wird *non-injective* genannt.

:::

:::esempio{titolo="Einen Wert am Graphen ablesen"}
Der Graph von $g(x)=2x-1$ ist die Linie in der Abbildung. Der Wert $g(2)=2\cdot2-1=3$ wird auch aus dem Graphen gelesen. Das senkrecht gestrichelte Strecke steigt von Punkt $2$ auf der horizontalen Achse auf Punkt $(2,3)$ der Linie; das horizontale verbindet diesen Punkt mit der vertikalen Achse, wo die vertikale Koordinaten $3$ gelesen wird.

::grafico{f="2*x-1" xmin=-1 xmax=4 ymin=-3 ymax=7 punti="2,3" segmenti="2,0,2,3;0,3,2,3" titolo="Der Punkt mit der Abszisse 2 hat die Ordinate 3."}
:::

:::esempio{#funzioni-a-tratti titolo="Eine abschnittsweise definierte Funktion lesen"}
Eine **-Funktion abschnitte** verwendet verschiedene Formeln auf verschiedenen Teilen der Domain. Neben jeder Formel ist die Bedingung, für die $x$ diese Formel verwendet wird. Zum Beispiel,
$$
p(x)=\begin{cases}
2x+1,&x<1,\\
3,&x\ge1.
\end{cases}
$$
Für $x=0$ haben wir $0<1$, also wird die erste Reihe verwendet und $p(0)=2\cdot0+1=1$. Für $x=1$ ist die Bedingung $x\ge1$, die Gleichheit beinhaltet, erfüllt, also $p(1)=3$.

Der Graph ist ein Teil der Linie $y=2x+1$ links von $1$ und ein horizontales Stück in Höhe $3$ ab $1$, auf dem die Funktion definiert ist und den konstanten Wert $3$ hat. Für $x$ nahe $1$ von links ergibt die erste Formel Werte nahe $2\cdot1+1=3$, so dass die beiden Stücke bei $(1,3)$ ohne Sprung zusammenkommen. Mit $4$ statt $3$ in der zweiten Zeile hätte der Graph einen Sprung bei $x=1$ und $p$ wäre immer noch eine Funktion, da jeder Input genau einen Wert hätte.
:::

## Definitionsbereich und gleichzeitige Bedingungen

:::definizione{#dominio titolo="Natürlicher Definitionsbereich einer Formel"}
Wenn eine Funktion durch eine Formel gegeben wird und keine Definitionsmenge angegeben wird, ist ihre Definitionsmenge die **maximale Definitionsmenge**, d.h. die Menge der reellen Zahlen $x$, für die jede in der Formel geschriebene Operation definiert ist. Drei Operationen stellen eine Bedingung dar.

- Ein Bruchteil erfordert einen Nenner von nicht Null; zum Beispiel ist $\dfrac1x$ für $x\ne0$ definiert.
- Eine gerade Indexwurzel erfordert einen nicht negativen Radikand. Der Radikand ist der Ausdruck, der unter dem Wurzelzeichen geschrieben wird; der Index ist die kleine Zahl, die über dem Zeichen geschrieben wird und entspricht $2$ für eine Quadratwurzel.
- Ein Logarithmus, geschrieben $\log$ oder $\ln$ und definiert im Abschnitt "Logarithmen und ihre Gleichungen", erfordert ein streng positives Argument; das Argument ist der Ausdruck, dessen Logarithmus berechnet wird.

Ein Polynom, das heißt, eine Summe von Befugnissen von $x$ multipliziert mit Zahlen, wie $x^2-3x+2$, enthält keine dieser Operationen, so dass seine Definitionsmenge $\mathbb R$ ist. Eine Odd-Index-Wurzel ist auch für negative Zahlen definiert; zum Beispiel $\sqrt[3]{-8}=-2$, weil $(-2)^3=-8$.

Die Bedingungen müssen alle gemeinsam erfüllt werden, so dass sie als System geschrieben werden. Die Definitionsmenge ist ihre Schnittmenge, das heißt, die Reihe von $x$ befriedigen alle von ihnen. Wenn eine Gleichwert-Wurzel im Nenner ist, muss der Radikand streng positiv sein, da der Wert Null den Nenner Null machen würde. Wenn die Variable eine Zeit $t$ ist, die von Beginn eines Experiments an gemessen wird, wird die Bedingung $t\ge0$ hinzugefügt.
:::

:::esempio{titolo="Eine Wurzel und ein Nenner"}
Die Formel $f(x)=\dfrac{\sqrt{x-2}}{x-5}$ enthält eine Quadratwurzel und einen Bruch, so dass es zwei Bedingungen gibt:
$$
\begin{cases}
x-2\ge0,\\
x-5\ne0.
\end{cases}
$$
Die erste bedeutet $x\ge2$ und die zweite $x\ne5$. Die Definitionsmenge besteht aus den Zahlen ab $2$, außer $5$, und ist geschrieben $D=[2,5)\cup(5,+\infty)$; das Symbol $\cup$ wird "Union" gelesen und schließt sich den beiden Intervallen an. Der Punkt $2$ ist enthalten, mit einer quadratischen Klammer, weil $f(2)=\dfrac{\sqrt0}{-3}=0$. Die Zahl $5$ wird ausgeschlossen, mit runden Klammern, denn bei $x=5$ entspricht der Nenner $0$, obwohl die Quadratwurzel definiert ist.
:::

:::esempio{titolo="Bedingungen, die dasselbe Intervall einschränken"}
Für $g(x)=\dfrac{\ln x}{\sqrt{6-x}}$ muss das Argument des Logarithmus positiv sein und der Radikand, der im Nenner steht, muss absolut positiv sein:
$$
\begin{cases}
x>0,\\
6-x>0.
\end{cases}
$$
Die zweite Bedingung bedeutet $x<6$, also ist die Definitionsmenge $0<x<6$.

Für $h(x)=\ln\left(\dfrac{x-4}{x+2}\right)$ ist das Argument des Logarithmus ein Bruch, positiv, wenn Zähler und Nenner dasselbe Zeichen haben. Der Zähler $x-4$ ist positiv für $x>4$ und der Nenner $x+2$ für $x>-2$, so dass die Zahlen $-2$ und $4$ die Zeichen trennen. Die beiden Begriffe sind beide negativ für $x<-2$, haben gegenüberliegende Zeichen für $-2<x<4$ und sind beide positiv für $x>4$. Die Definitionsmenge ist daher $(-\infty,-2)\cup(4,+\infty)$.
:::

:::attenzione
Die Definitionsmenge wird aus der Formel wie geschrieben, vor der Vereinfachung. Die Funktion $\dfrac{x^2-4}{x-2}$ hat Definitionsmenge $x\ne2$. Da $x^2-4=(x-2)(x+2)$, für $x\ne2$ bricht der Faktor $x-2$ ab und die Funktion entspricht $x+2$. Sein Graph ist die Linie $y=x+2$ mit dem Punkt $(2,4)$ entfernt. Die Funktion $x+2$, die ebenfalls bei $2$ definiert ist, ist eine andere Funktion.
:::

## Nullstellen, Vorzeichen und Schnittpunkte

:::definizione{#zeri-segno titolo="Nullstellen und Vorzeichen einer Funktion"}
Ein **zero** einer Funktion $f$ ist eine $x_0$ Nummer der Domain, bei der die Funktion null, d.h. $f(x_0)=0$ wert ist. Die Nullen werden durch Lösung $f(x)=0$ gefunden; zum Beispiel hat $f(x)=2x-6$ die Null $x_0=3$, weil $2\cdot3-6=0$. Die Punkte der horizontalen Achse haben eine vertikale Koordinaten $0$, so dass auf dem Graphen eine Null die horizontale Koordinaten eines Punktes ist, bei dem die Kurve auf die horizontale Achse trifft.

Der **vertikale Abfang** ist der Punkt, an dem der Graph die vertikale Achse trifft. Die Punkte dieser Achse haben eine horizontale Koordinaten $0$, also ist der Abfang der Punkt $(0,f(0))$ und er existiert, wenn $0$ zur Definitionsmenge gehört. Für $f(x)=2x-6$ ist es der Punkt $(0,-6)$.

Das **Zeichen** von $f$ zu studieren bedeutet, wo $f(x)>0$ und wo $f(x)<0$ zu bestimmen. Die Funktion ist positiv, wenn der Graph über der horizontalen Achse liegt und negativ, wo er unten liegt.

Die Nullen eines Bruchteils sind die Nullen des Zählers, die zur Definitionsmenge gehören. Die Funktion $\dfrac{x(x-4)}{x-4}$ hat Definitionsmenge $x\ne4$; der Zähler ist gleich Null bei $0$ und bei $4$, aber $4$ ist von der Definitionsmenge ausgeschlossen, also ist die einzige Null $0$. Ein Bruchteil ist positiv, wo Zähler und Nenner das gleiche Zeichen und negativ haben, wo sie entgegengesetzte Zeichen haben.
:::

:::esempio{titolo="Vorzeichen einer quadratischen Funktion"}
Die Funktion $f(x)=(x+2)(x-1)$, sobald das Produkt erweitert wird, ist das zweite Grad Polynom $x^2+x-2$, dessen Grafik eine Kurve ist, die Parabel genannt wird. Ein Produkt ist gleich Null, wenn einer seiner Faktoren gleich Null ist, also sind die Nullen $x=-2$ und $x=1$. Für $x<-2$ sind beide Faktoren negativ und das Produkt positiv. Bei $-2<x<1$ ist der Faktor $x+2$ positiv und $x-1$ negativ, so dass das Produkt negativ ist; zum Beispiel $f(0)=2\cdot(-1)=-2$. Für $x>1$ sind beide Faktoren positiv und das Produkt positiv.

Die Ungleichung $f(x)<0$ hat daher Lösung $-2<x<1$, und $f(x)\le0$ enthält auch die beiden Nullstellen. Das Intervall $-1<x<0$ enthält nur Lösungen, aber schließt andere aus, wie etwa $x=0{,}5$, so dass es nicht die Menge der Lösungen ist.

In der Abbildung entsprechen die beiden markierten Punkte $(-2,0)$ und $(1,0)$ den Nullen. Die Kurve liegt unterhalb der horizontalen Achse zwischen den beiden Nullstellen und darüber links von $-2$ und rechts von $1$.

::grafico{f="(x+2)*(x-1)" xmin=-4 xmax=3 ymin=-3 ymax=7 punti="-2,0;1,0" titolo="Zwischen den beiden Nullstellen liegt die Parabel unter der waagerechten Achse."}
:::

:::definizione{#intersezioni titolo="Schnitt zweier Graphen"}
Ein **-Durchschnitt**-Punkt der beiden Funktionen $f$ und $g$ ist ein Punkt, der zu beiden gehört. Dort haben die beiden Funktionen den gleichen Eingang und den gleichen Wert, so dass die horizontalen Koordinaten der Schnittpunkte die Lösungen der Gleichung $f(x)=g(x)$ im gemeinsamen Bereich sind.

Mit $f(x)=x^2+1$ und $g(x)=4x-2$ ist die Gleichung $x^2+1=4x-2$. Alle Begriffe nach links zu bewegen gibt $x^2-4x+3=0$ oder $(x-1)(x-3)=0$, also $x=1$ oder $x=3$. Die horizontalen Koordinaten in $g$ zu ersetzen, gibt die vertikalen Koordinaten $g(1)=4\cdot1-2=2$ und $g(3)=4\cdot3-2=10$, so dass die Schnittpunkte $(1,2)$ und $(3,10)$ sind. Eine Frage nach dem Schnittpunkt wird durch ein Paar Zahlen beantwortet.
:::

## Familien elementarer Funktionen

:::definizione{#funzioni-elementari titolo="Gerade, Parabel und Betrag"}
Eine **affine-Funktion** hat die Form $f(x)=mx+q$ und ihr Graph ist eine Gerade. Der Punkt $m$ ist die **Slope**, d.h. die Änderung in $f(x)$, wenn $x$ um $1$ ansteigt; die Linie steigt von links nach rechts, wenn $m>0$ fällt und wenn $m<0$ fällt. Die Zahl $q=f(0)$ ist der Anfangswert, so dass die Linie die vertikale Achse bei $(0,q)$ erreicht.

Bei zwei Punkten $(x_1,y_1)$ und $(x_2,y_2)$ der Geraden, mit $x_1\ne x_2$, ist die Steigung die Änderung der vertikalen Koordinaten geteilt durch die Änderung der horizontalen Koordinaten, $m=\dfrac{y_2-y_1}{x_2-x_1}$. Für die Strecke bis $(1,3)$ und $(4,9)$ ergibt dies $m=\dfrac{9-3}{4-1}=\dfrac63=2$. Die **Direkte Verhältnismäßigkeit** $y=kx$ ist der Fall $q=0$, in dem die Gerade durch den Ursprung $(0,0)$ geht.

Ein **Parabol** ist das Diagramm eines Polynoms zweiten Grades. In der Form $f(x)=a(x-h)^2+k$, mit $a\ne0$, ist der Punkt $(h,k)$ der **vertex**, d.h. der Punkt des Graphen, an dem die Funktion ihren minimalen oder maximalen Wert erhält. $(x-h)^2$ ist für $x=h$ gleich Null und für jede andere $x$ positiv. Wenn $a>0$, eine nicht negative Menge zu $k$ hinzugefügt wird, ist $k$ der Mindestwert; wenn $a<0$, die Menge zugesetzt wird, kleiner oder gleich Null, so ist $k$ der Höchstwert. Die vertikale Gerade $x=h$ ist die Symmetrieachse. $(x-2)^2+1$ hat zum Beispiel Scheitelpunkt $(2,1)$ und Mindestwert $1$.

Der **Betrag** einer Zahl $u$, geschrieben $|u|$, ist der Abstand von $u$ von Null auf der Zahlenzeile. Sie erfüllt $|u|=u$, wenn $u\ge0$ und $|u|=-u$, wenn $u<0$; z. B. $|5|=5$ und $|-5|=5$. Der Graph von $|x-h|+k$ besteht aus zwei Strahlen, die vom Scheitel $(h,k)$ mit Steigung $-1$ links und $1$ rechts beginnen. $d$ von der horizontalen Koordinaten $h$ des Scheitels entfernt, $|x-h|+k$ mehr als $k$ bis $d$, während die Parabel $(x-h)^2+k$ $k$ bis $d^2$ übersteigt.
:::

:::definizione{#radici-reciproci titolo="Wurzeln und umgekehrte Proportionalität"}
Die **Quadratwurzel** $\sqrt x$ einer Zahl $x\ge0$ ist die nicht-negative Zahl, deren Quadrat $x$ ist; zum Beispiel $\sqrt9=3$. Die Funktion $y=\sqrt x$ hat Definitionsmenge und Bereich $[0,+\infty)$, ist streng erhöht, das heißt, seine Grafik steigt von links nach rechts, und geht durch $(0,0)$, $(1,1)$ und $(4,2)$. Die Kubikwurzel $\sqrt[3]x$ ist die Zahl, deren Würfel $x$ ist, und die Funktion $y=\sqrt[3]x$ hat Definitionsmenge und Bereich $\mathbb R$.

Zwei Mengen $x$ und $y$ sind in **gegenteiliger Verhältnismäßigkeit**, wenn ihr Produkt konstant ist, $xy=k$ mit $k\ne0$, d. h. $y=\dfrac kx$ mit $x\ne0$. Für $k=12$ gehören die Punkte $(2,6)$, $(3,4)$ und $(6,2)$ zum Diagramm, da in jedem von ihnen das Produkt der Koordinaten $12$ ist. Für $k>0$ haben die Koordinaten das gleiche Zeichen, so dass der Graph einen Zweig im ersten Quadranten hat, wo $x>0$ und $y>0$ und einer im dritten, wo $x<0$ und $y<0$.

Ein **asymptote** ist eine Gerade, die die Punkte des Graphen immer näher herannahen, wenn $x$ oder $y$ im Betrag sehr groß wird. Die Asymptoten von $y=\dfrac kx$ sind die beiden Achsen, und die Kurve trifft sie nicht. Mit $k=12$, für $x=0{,}01$ es gilt $y=1200$, einen Punkt in der Nähe der senkrechten Achse; $x=1200$ es gilt $y=0{,}01$, ein Punkt in der Nähe der horizontalen Achse.

In der Funktion $y=\dfrac1{x-h}+k$ ist die vertikale Asymptote die Linie $x=h$, wobei $h$ die von der Definitionsmenge ausgeschlossene Zahl ist. Das horizontale Asymptote ist die Linie $y=k$, da bei $x$ sehr groß im Betrag der Bruchteil nahe Null ist und die Funktion nahe $k$ ist. Die Abbildung zeigt $y=\dfrac1{x-2}-1$, das heißt, das Diagramm von $y=\dfrac1x$ verschob $2$ Einheiten nach rechts und $1$ nach unten; die beiden gestrichelten Linien sind seine Asymptoten $x=2$ und $y=-1$. Die Kurve hat einen Ast links und einen rechts der Linie $x=2$; bei $x=1$ entspricht sie $\dfrac1{-1}-1=-2$ und bei $x=3$ gleich $\dfrac11-1=0$.

::grafico{f="1/(x-2)-1" xmin=-3 xmax=7 ymin=-5 ymax=4 asintoti="x=2;y=-1" titolo="Durch die Verschiebung werden die Geraden x = 2 und y = −1 zu den neuen Asymptoten."}
:::

:::esempio{titolo="Daten und Modellwahl"}
Die Art der Funktion wird erkannt, wie die Frage die Änderung der Menge beschreibt.

- Eine Menge beginnt bei $6$ und steigt um $4$ Einheiten pro Minute. Die Zunahme ist jede Minute gleich, so dass die Funktion mit Steigung $4$ affin ist. Nach $t$ Minuten ist die Menge $6+4t$ und nach $3$ Minuten $18$.
- Eine Menge beginnt bei $6$ und verdoppelt sich jede Minute. Jede Minute wird mit $2$ multipliziert, also nach $n$ Minuten entspricht es $6\cdot2^n$ und nach $3$ Minuten $6\cdot8=48$. Die Variable $n$ ist im Exponenten, also ist die Funktion exponential.
- Eine Strecke ist $12$ Kilometer lang. Die Zeit ist das Verhältnis von Distanz zu Geschwindigkeit, also bei einer Geschwindigkeit von $v$ Kilometern pro Stunde, mit $v>0$, die Zeit in Stunden ist $\dfrac{12}{v}$. Zeit und Geschwindigkeit sind in umgekehrter Proportionalität, und bei $4$ Kilometern pro Stunde dauert die Fahrt $3$ Stunden.
:::

## Transformationen und Symmetrien

:::teorema{#trasformazioni titolo="Verschiebungen und Skalierungen"}
Eine **Translation** ist die Verschiebung des gesamten Diagramms ohne Verformung. Eine Skalierungsänderung multipliziert alle vertikalen Koordinaten oder alle horizontalen Koordinaten mit derselben Zahl. Wenn $(u,v)$ zum Graphen von $f$ gehört, also $v=f(u)$, dann gehören die folgenden Punkte zu den transformierten Graphen:

- $(u,v+k)$ für $y=f(x)+k$, eine vertikale Verschiebung um $k$, wenn $k>0$, nach oben;
- $(u+h,v)$ für $y=f(x-h)$, eine horizontale Verschiebung von $h$, rechts, wenn $h>0$;
- $(u,av)$ für $y=af(x)$, bei dem die vertikalen Koordinaten mit $a$ multipliziert werden;
- $\left(\dfrac{u}{b},v\right)$ für $y=f(bx)$, mit $b\ne0$, in denen die horizontalen Koordinaten durch $b$ geteilt sind.

Die außerhalb $f$ geschriebenen Operationen ändern die vertikalen Koordinaten und die innerhalb $f$ geschriebenen ändern die horizontalen Koordinaten. Tatsächlich nimmt die neue Funktion den Wert $v$, wenn der Ausdruck innerhalb von $f$ $u$ entspricht; für $y=f(x-h)$ erfordert dies $x-h=u$, d.h. $x=u+h$.

Zum Beispiel, $f(4)=-2$ und $g(x)=f(x+3)-1$. Der Ausdruck in $f$ entspricht $4$, wenn $x+3=4$, also $x=1$. Dann $g(1)=f(4)-1=-2-1=-3$. Der Punkt $(4,-2)$ des Schaubildes $f$ entspricht der Ziffer $(1,-3)$ des Schaubildes $g$, drei Einheiten weiter links und eine Einheit tiefer. Die beiden Operationen wirken auf unterschiedliche Koordinaten und beide werden angewendet.
:::

:::esempio{titolo="Eine verschobene Parabel"}
Die Funktion $f(x)=(x-2)^2+1$ wird aus $x^2$ gewonnen, indem $x$ durch $x-2$ ersetzt und $1$ hinzugefügt wird. Das Diagramm von $y=x^2$ wird daher $2$ Einheiten nach rechts und $1$ Einheiten nach oben übersetzt. Der Scheitelpunkt $(0,0)$ bewegt sich auf den Punkt $(2,1)$ und der Mindestwert ändert sich von $0$ auf $1$.

Die Einstellung $x=0$ ergibt $f(0)=(0-2)^2+1=5$, also ist der vertikale Abfang der Punkt $(0,5)$. Der Mindestwert $1$ ist die vertikale Koordinaten des Scheitelpunkts und der Wert $5$ die vertikale Koordinaten des Achsenabschnitts; die beiden Werte fallen nur zusammen, wenn der Scheitelpunkt auf der vertikalen Achse liegt, wie in $y=x^2$.

Die Figur markiert den Scheitelpunkt $(0,0)$ von $y=x^2$, und den Scheitelpunkt $(2,1)$ und den vertikalen Abfang $(0,5)$ von $y=(x-2)^2+1$.

::grafico{f="x^2;(x-2)^2+1" xmin=-2 xmax=5 ymin=-1 ymax=8 punti="0,0;2,1;0,5" titolo="An Scheitelpunkt und senkrechtem Achsenabschnitt lassen sich die Parabeln unterscheiden."}
:::

:::definizione{#parita titolo="Gerade und ungerade Funktionen"}
Die beiden folgenden Eigenschaften vergleichen den Wert der Funktion in $x$ mit dem Wert im Gegensatz zu $-x$, auf einer symmetrischen Domain im Vergleich zu Null, d. h. einer Domain, die zusammen mit jeder $x$ auch $-x$ enthält.

- Eine Funktion ist **gerade**, wenn $f(-x)=f(x)$ für jeden $x$ in der Definitionsmenge, das heißt, wenn gegenüberliegende Eingänge den gleichen Wert haben. Sein Graph ist symmetrisch um die vertikale Achse, d.h., wenn es $(x,y)$ enthält, enthält es auch $(-x,y)$.
- Eine Funktion ist **ungerade**, wenn $f(-x)=-f(x)$ für jeden $x$ in der Definitionsmenge, das heißt, wenn gegenüberliegende Eingänge gegenüberliegende Werte haben. Sein Graph ist symmetrisch über den Ursprung, d.h., wenn es $(x,y)$ enthält, enthält es auch $(-x,-y)$.

Um die Eigenschaft zu überprüfen, ersetzen Sie $-x$ in die Formel. Für $f(x)=x^2+3$ haben wir $f(-x)=(-x)^2+3=x^2+3=f(x)$, also ist die Funktion quitt. Für $f(x)=x^3-x$ haben wir $f(-x)=-x^3+x=-(x^3-x)=-f(x)$, also ist die Funktion seltsam. Die Funktion $|x|$ ist ebenfalls gleich, und $\dfrac1x$ ist auf der Definitionsmenge $x\ne0$ seltsam.

Wenn eine ungerade Funktion bei Null definiert ist, ergibt die Einstellung $x=0$ $f(0)=-f(0)$, also $2f(0)=0$ und $f(0)=0$.
:::

:::attenzione
Die Eigenschaft muss für *jede* $x$ in der Domain halten. Für $f(x)=x^3-x$ haben wir $f(1)=0$ und $f(-1)=0$, also stimmen die Werte bei $1$ und bei $-1$ überein. Die Funktion ist jedoch nicht einmal, weil $f(2)=6$ und $f(-2)=-6$.
:::

## Monotonie, Extremwerte und Bildmenge

:::definizione{#monotonia titolo="Monotones Wachstum und monotone Abnahme"}
Eine Funktion ist **sehr erhöht** auf einem Bereich, wenn, wenn es $x$ in diesem Bereich erhöht, es auch $f(x)$, das heißt, das Diagramm steigt von links nach rechts. In Symbolen, für jedes Paar von Zahlen $a$ und $b$ im Intervall, impliziert $a<b$ $f(a)<f(b)$. Es ist **strikt abnehmend**, wenn, mit $x$ erhöht, der Wert $f(x)$ sinkt, das heißt, $a<b$ impliziert $f(a)>f(b)$. In beiden Fällen wird es in diesem Intervall **eng monoton** genannt.

Wenn Gleichheit auch erlaubt ist, $f(a)\le f(b)$, steigt die Funktion im nicht-strikten Sinne. Eine ständige Funktion nimmt im nicht-strikten Sinne zu und nicht streng. Im übrigen bedeutet "Vergrößerung" und "Verringerung" ohne ein anderes Wort, dass es sich strikt um eine Zunahme und einen strikten Rückgang handelt.

$f(x)=(x-2)^2+1$ beispielsweise nimmt auf $(-\infty,2]$ ab und auf $[2,+\infty)$, weil $(x-2)^2$ das Quadrat des Abstandes von $x$ von $2$ ist, das bis $x$ $2$ erreicht und dann steigt. Die Werte sind $f(0)=5$, $f(1)=2$, $f(2)=1$, $f(3)=2$, $f(4)=5$.

Monotonizität vergleicht zwei Werte miteinander und bestimmt nicht ihr Zeichen. Die Funktion $x-100$ erhöht sich, auch wenn sie negativ ist; z.B. bei $x=1$ entspricht sie $-99$ und bei $x=2$ entspricht sie $-98$, was größer als $-99$ ist.
:::

:::definizione{#estremi titolo="Maximal- und Minimalwerte"}
Das **absolute Minimum** einer Funktion auf einer Definitionsmenge ist der kleinste der Werte, die die Funktion nimmt, d.h. eine Zahl $m=f(x_0)$, so dass $f(x)\ge m$ für jeden $x$ in der Definitionsmenge. Die Zahl $x_0$, bei der das Minimum erreicht wird, wird als Minimalpunkt bezeichnet. Das **absolute Maximum** ist das größte der Werte. Maxima und Minima werden *extrema* genannt.

Für $f(x)=(x-2)^2+1$ auf $\mathbb R$ ist das absolute Minimum $m=1$ und der Minimalpunkt $x_0=2$. Die Antwort auf "wo ist das Minimum erreicht?" ist $x=2$; die Antwort auf "was ist der Mindestwert?" ist $1$.

Die Extrema hängen von der Definitionsmenge ab. Die gleiche Funktion im Intervall $[3,5]$ steigt, weil $[3,5]$ in $[2,+\infty)$ enthalten ist. Das Minimum wird daher am linken Endpunkt erreicht und entspricht $f(3)=1+1=2$; das Maximum wird am rechten Endpunkt erreicht und entspricht $f(5)=9+1=10$. Der Scheitelpunkt spielt keine Rolle, weil $2$ nicht zu $[3,5]$ gehört. Der Graph steigt ohne Brüche von Höhe $2$ bis Höhe $10$ an, so dass die Funktion jeden Zwischenwert und den Bereich $[2,10]$ einnimmt.
:::

:::definizione{#estremi-relativi titolo="Lokale Extrema und lokaler Vergleich"}
Ein **relativer Maximum** ist ein Wert von $f(x_0)$ größer oder gleich den Werten, die die Funktion in den Domain-Themen in der Nähe von $x_0$ übernimmt. Ein **relatives Minimum** ist ein kleiner oder gleich dem Wert, der in den nahe gelegenen Argumenten verwendet wird. Für ein relatives Extremum betrifft der Vergleich nur eine Region um $x_0$; für ein absolutes Extremum betrifft er die gesamte Definitionsmenge.

Zum Beispiel, lassen Sie die Grafik einer Funktion die gebrochene Linie sein, das heißt, die Linie aus aufeinander folgenden Strecken, die in der Reihenfolge der Punkte $(-2,5)$, $(0,2)$, $(1,4)$ und $(3,1)$. Der Wert $4$, der bei $x=1$ erreicht wird, ist ein relatives Maximum, da der Graph bis zu $x=1$ steigt und unmittelbar danach fällt; das absolute Maximum ist stattdessen $5$, erreicht bei $x=-2$. Der Wert $2$, der bei $x=0$ erreicht wird, ist ein relatives Minimum, da das Diagramm auf $x=0$ fällt und unmittelbar danach steigt; das absolute Minimum ist stattdessen $1$, das bei $x=3$ erreicht wird. Ein relatives Extrem innerhalb der Definitionsmenge wird durch den Vergleich der nahe gelegenen Werte auf beiden Seiten erkannt; das Zeichen der vertikalen Koordinaten spielt keine Rolle.
:::

:::esempio{titolo="Bildmenge und Anzahl der Lösungen"}
Der Graph von $f(x)=(x+2)^2-1$ ist eine Parabel mit Scheitelpunkt $(-2,-1)$. Das Quadrat $(x+2)^2$ nimmt jeden nicht negativen Wert, so dass der Bereich $[-1,+\infty)$ ist.

Die Lösungen von $f(x)=k$ sind die horizontalen Koordinaten der Punkte, an denen die horizontale Gerade $y=k$ die Parabel trifft. Die Gleichung $(x+2)^2-1=k$ entspricht $(x+2)^2=k+1$.

- Wenn $k>-1$, die rechte Seite positiv ist und es zwei Lösungen gibt. Für $k=3$ haben wir $(x+2)^2=4$, also $x+2=2$ oder $x+2=-2$, was $x=0$ oder $x=-4$ ergibt.
- Wenn $k=-1$, haben wir $(x+2)^2=0$ und es gibt genau eine Lösung, $x=-2$, die horizontale Koordinaten des Scheitelpunkts.
- Wenn $k<-1$, die rechte Seite negativ ist, hat die Gleichung keine Lösungen.

Die Gleichung hat Lösungen genau dann, wenn $k$ zum Bereich gehört. Die Anzahl der Lösungen ist die Anzahl dieser Treffpunkte, daher wird sie auf dem Diagramm gezählt, ohne jedes Mal die Wurzeln zu berechnen.
:::

## Exponentialfunktionen und Wachstumsmodelle

:::definizione{#esponenziale titolo="Exponentialfunktion"}
Eine **Exponentialfunktion** hat die Variable $x$ im Exponent: $f(x)=a^x$. Die Zahl $a$ wird **base** genannt und erfüllt $a>0$ und $a\ne1$. Für $a=2$ erhalten wir folgende Tabelle.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac14$ | $\dfrac12$ | $1$ | $2$ | $4$ | $8$ |

Jedes Mal, wenn $x$ um $1$ erhöht, wird der Wert mit der Basis multipliziert. Ein negativer Exponent bezeichnet den Gegenwert der Macht mit dem positiven Exponenten, also $2^{-2}=\dfrac1{2^2}=\dfrac14$. Für $a>1$ gibt ein negativer Exponent daher einen Wert zwischen Null und Eins an, der positiv ist.

Die folgenden Eigenschaften halten für jede Basis.

- Die Definitionsmenge ist $\mathbb R$ und die Reichweite ist $(0,+\infty)$. Alle Werte sind positiv, so dass Gleichungen wie $a^x=0$ und $a^x=-3$ keine Lösungen haben.
- Wir haben $a^0=1$, also geht der Graph durch $(0,1)$.
- Wenn $a>1$ die Funktion ist stark erhöht; wenn $0<a<1$ ist eng absteigend.
- Die horizontale Achse $y=0$ ist ein Asymptote, beispielsweise $2^{-10}=\dfrac1{1024}$ ist nahe Null.

Da $a^{-x}=\left(\dfrac1a\right)^x$ nimmt die Funktion mit Basis $\dfrac1a$ bei $x$ den Wert ein, den die mit Basis $a$ bei $-x$ einnimmt. Die beiden Graphen sind daher symmetrisch um die vertikale Achse. In der Abbildung steigt die Kurve $y=2^x$ von links nach rechts und die Kurve $y=2^{-x}=\left(\dfrac12\right)^x$ fällt. Die beiden Kurven treffen sich bei $(0,1)$ und bleiben über der horizontalen Achse.

::grafico{f="2^x;2^(-x)" xmin=-3 xmax=3 ymin=-0.5 ymax=8 titolo="Zueinander reziproke Basen ergeben zur senkrechten Achse symmetrische Graphen."}
:::

:::teorema{#equazioni-esponenziali titolo="Vergleich von Exponentialfunktionen"}
Die Funktion $a^x$ ist streng monoton, so dass sie unterschiedlichen Exponenten unterschiedliche Werte zuweist. $a^u=a^v$ entspricht somit $u=v$. Um eine exponentielle Gleichung zu lösen, schreiben Sie beide Seiten als Potenzen derselben Basis und gleichsetzen die Exponenten. In der Gleichung $4^x=8$ ist die gemeinsame Basis $2$. Wir haben $4^x=(2^2)^x=2^{2x}$ und $8=2^3$, also wird die Gleichung $2^{2x}=2^3$. Die Exponenten zu quadrieren gibt $2x=3$, also $x=\dfrac32$.

In Ungleichungen hängt die Richtung von der Basis ab.

- Wenn $a>1$, die Funktion steigt und $a^u>a^v$ entspricht $u>v$.
- Wenn $0<a<1$, die Funktion sinkt und $a^u>a^v$ entspricht $u<v$, mit der Richtung umgekehrt. Zum Beispiel folgt $\left(\dfrac12\right)^x>\dfrac14=\left(\dfrac12\right)^2$ $x<2$.

Wenn sowohl $a^{2x}$ als auch $a^x$ auftreten, setzen Sie $u=a^x$. Dann $a^{2x}=(a^x)^2=u^2$ und die Gleichung enthält nur $u$, mit der Bedingung $u>0$. In der Gleichung $4^x-5\cdot2^x+4=0$ gibt die Einstellung $u=2^x$ $u^2-5u+4=0$ oder $(u-1)(u-4)=0$ an, also $u=1$ oder $u=4$. Von $2^x=1=2^0$ folgt $x=0$ und von $2^x=4=2^2$ folgt $x=2$.
:::

:::esempio{titolo="Aufeinanderfolgende prozentuale Änderungen und Halbierung"}
Eine Menge, die bei $N_0$ beginnt und zu jeder Zeitzeitzeit mit der gleichen Zahl $r>0$ multipliziert wird, entspricht $N_n=N_0r^n$ nach $n$ Intervallen.

Eine Erhöhung um $10\%$ bedeutet, dass sie mit $1+\dfrac{10}{100}=1{,}1$ multipliziert wird. Eine Menge, die $200$ wert ist und in jedem Bereich um $10\%$ wächst, ist $200\cdot1{,}1=220$ nach dem ersten Bereich und $220\cdot1{,}1=242$ nach dem zweiten, entsprechend $200\cdot1{,}1^2=242$. Die erste Erhöhung ist $20$ und die zweite $22$, weil die zweite $10\%$ von dem Wert ist, der bereits erhöht hat.

Die **Halbwertszeit** ist der Zeitraum, in dem eine Menge auf die Hälfte reduziert wird. Angenommen, eine Masse von $160\,\mathrm g$ Hälften alle $3$ Stunden. In $t$ Stunden gibt es $\dfrac t3$ Halbierungsintervalle, und in jedem Intervall wird die Masse mit $\dfrac12$ multipliziert. Das Modell ist $M(t)=160\left(\dfrac12\right)^{\frac t3}$, mit $t\ge0$ Stunden und $M$ Gramm. Nach $9$ Stunden entspricht der Exponent $\dfrac93=3$ und $M(9)=160\cdot\dfrac18=20\,\mathrm g$. Der Exponent zählt die $3$-Stunden-Intervalle, so dass die Zeit in Stunden ersetzt wird.
:::

## Logarithmen und logarithmische Gleichungen

:::definizione{#logaritmo titolo="Logarithmus als Exponent"}
Der **logarithm** bis Basis $a$ einer Zahl $b$ ist der Exponent, auf den $a$ angehoben wird, um $b$ zu erhalten, und es ist geschrieben $\log_a b$. Zum Beispiel $\log_2 8=3$, weil $2^3=8$. $\log_a b=c$ entspricht in Symbolen $a^c=b$ und damit $a^{\log_a b}=b$.

Die Basis erfüllt $a>0$ und $a\ne1$. Das Argument $b$ muss positiv sein, denn die Kräfte $a^c$ sind alle positiv. Für jede Basis haben wir $\log_a1=0$, weil $a^0=1$, und $\log_a a=1$, weil $a^1=a$.

Ein Logarithmus ist ein Exponent, also ist es jede reelle Zahl, einschließlich einer negativen. Um $\log_3\dfrac1{27}$ zu berechnen, schreiben Sie $\dfrac1{27}=\dfrac1{3^3}=3^{-3}$, also $\log_3\dfrac1{27}=-3$. Bei einer Basis größer als $1$ ist der Logarithmus negativ für Argumente zwischen $0$ und $1$.

Die logarithmische Funktion $y=\log_a x$ hat Definitionsmenge $(0,+\infty)$ und Bereich $\mathbb R$. Es ist die Umkehrfunktion des Exponentials mit der gleichen Basis; z.B. verbindet Exponential mit Exponenten $3$ den Wert $2^3=8$, und Logarithmus mit dem Wert $8$ den Exponent $3$. Wie die exponentiellen, es ist streng zu erhöhen, wenn $a>1$ und strikt abnehmend, wenn $0<a<1$.

Das Symbol $\ln$ zeigt den natürlichen **logaritmo** an, d. h. den Logarithmus, der die Basisnummer $e$ hat, dessen Wert etwa $2{,}718$; da $e>1$ steigt, ist die Funktion $\ln x$ größer.
:::

:::teorema{#proprieta-logaritmi titolo="Logarithmengesetze"}
Sia $a>0$, $a\ne1$ und $u,v>0$. Der Logarithmus eines Produkts ist die Summe der Logarithmen, der Logarithmus eines Quotienten die Differenz der Logarithmen, und der Exponent des Arguments bewegt sich als Faktor vor dem Logarithmus:
$$
\log_a(uv)=\log_a u+\log_a v,\qquad
\log_a\frac uv=\log_a u-\log_a v,
$$
$$
\log_a(u^r)=r\log_a u.
$$
Das Produkt-Eigentum folgt der Power-Regel $a^p a^q=a^{p+q}$. Set $p=\log_a u$ und $q=\log_a v$, d.h. $a^p=u$ und $a^q=v$. Dann $uv=a^{p+q}$, also $\log_a(uv)=p+q$. Die beiden anderen Eigenschaften folgen in gleicher Weise den Regeln für einen Quotient und für eine Macht einer Macht.

Zum Beispiel $\log_2 6+\log_2\dfrac43=\log_2\left(6\cdot\dfrac43\right)=\log_2 8=3$.

Die Änderung der Basisformel drückt einen Logarithmus zu jeder Basis in Bezug auf natürliche Logarithmen aus: $\log_a b=\dfrac{\ln b}{\ln a}$. Der Nenner ist seit $a\ne1$ nicht mehr Null.

Die Funktion $\ln(x^2)$ ist für jeden $x\ne0$ definiert, da $x^2>0$. Da $x^2=|x|^2$ und $|x|>0$ haben wir $\ln(x^2)=2\ln|x|$ für jeden $x\ne0$. Der Ausdruck $2\ln x$ ist nur für $x>0$ definiert.
:::

:::attenzione
Es gibt keine analoge Eigenschaft für den Logarithmus einer Summe, zum Beispiel $\log_2(4+4)=\log_28=3$, wohingegen $\log_24+\log_24=2+2=4$.

Wenn zwei Logarithmen zu einem zusammengefasst werden, bleiben die Positivitätsbedingungen der beiden ursprünglichen Argumente. Das Produkt $x(x-2)$ ist auch positiv für $x=-2$, wo es $8$ entspricht, aber bei $x=-2$ sind die Logarithmen $\log_2x$ und $\log_2(x-2)$ nicht definiert.
:::

:::esempio{#equazioni-logaritmiche titolo="Gleichungen mit Prüfung des Definitionsbereichs"}
In der Gleichung $\log_2x+\log_2(x-2)=3$ müssen die beiden Argumente positiv sein, also $x>0$ und $x-2>0$, was $x>2$ ergibt. Durch die Produkteigenschaft wird die Gleichung $\log_2\big(x(x-2)\big)=3$ und, durch die Definition des Logarithmus, $x(x-2)=2^3=8$. Das ergibt $x^2-2x-8=0$, oder $(x-4)(x+2)=0$, also $x=4$ oder $x=-2$. Nur $4$ erfüllt $x>2$, so dass die Lösung $x=4$ ist. Wie bestätigt, $\log_24+\log_22=2+1=3$.

In der Ungleichung $\log_{\frac13}(x-1)>-1$ muss das Argument positiv sein, also $x>1$. Da $\left(\dfrac13\right)^{-1}=3$ haben wir $-1=\log_{\frac13}3$ und die Ungleichung wird $\log_{\frac13}(x-1)>\log_{\frac13}3$. Die Basis ist weniger als $1$, so dass der Logarithmus abnimmt und, wenn er an die Argumente weitergibt, die Richtung umgekehrt wird. Das ergibt $x-1<3$, das heißt $x<4$. Die beiden Bedingungen $x>1$ und $x<4$ halten zusammen, so dass die Lösung $1<x<4$ ist.
:::

## Verkettung und Umkehrfunktion

:::definizione{#composizione titolo="Verkettung und ihr Definitionsbereich"}
**Zusammenstellen** bedeutet, dass zwei Funktionen nacheinander angewendet werden, so dass der Wert der ersten Funktion zum Argument der zweiten wird. Die Funktion, die $g$ zuerst und dann $f$ anwendet, wird $f\circ g$ geschrieben, wird "$f$ zusammengesetzt mit $g$" gelesen und wird durch $(f\circ g)(x)=f(g(x))$ definiert. Mit $f(x)=x^2$ und $g(x)=x+1$, für $x=3$ haben wir $g(3)=4$ und $f(4)=16$, also $(f\circ g)(3)=16$. Für jeden $x$ haben wir $(f\circ g)(x)=(x+1)^2$.

Das ist Ordnung. In der entgegengesetzten Reihenfolge haben wir $(g\circ f)(x)=g(x^2)=x^2+1$, und für $x=3$ ergibt dies $10$. Die beiden Ausdrücke sind gleich, wenn $x^2+2x+1=x^2+1$, das heißt nur für $x=0$, ist.

Die Definitionsmenge von $f\circ g$ besteht aus dem $x$ in der Definitionsmenge von $g$, für die der Wert $g(x)$ zur Definitionsmenge von $f$ gehört. Mit $f(u)=\sqrt u$ und $g(x)=6-3x$ ist die Composite-Funktion $\sqrt{6-3x}$. Die Funktion $g$ ist für alle $x$ definiert, während $f$ einen nicht negativen Eingang benötigt, also $6-3x\ge0$, was $x\le2$ ergibt.

In der Summe $f+g$ und im Produkt $fg$, $f(x)$ und $g(x)$ werden die beiden Werte mit derselben Eingabe $x$ berechnet und dann addiert oder multipliziert; diese Vorgänge unterscheiden sich von der Zusammensetzung. Mit $f(x)=x^2$ und $g(x)=x+1$ haben wir $(f+g)(3)=9+4=13$, wohingegen $(f\circ g)(3)=16$.
:::

:::definizione{#inversa titolo="Injektivität und Umkehrfunktion"}
Eine Funktion ist **injektiv**, wenn verschiedene Eingänge immer unterschiedliche Werte haben. Eine rein monotone Funktion ist injektive.

Wenn $f$ injektive ist, kommt jeder Wert $y$ im Bereich von genau einem Eingang $x$. Die **inverse Funktion**, geschrieben $f^{-1}$, weist die Eingabe zu jeder $y$ im Bereich von $f$, d.h. $f^{-1}(y)=x$ entspricht $f(x)=y$. Die Definitionsmenge $f^{-1}$ ist die Definitionsmenge $f$ und die Definitionsmenge $f^{-1}$ die Definitionsmenge $f$.

Um das Inverse zu finden, schreiben Sie $y=f(x)$ und lösen Sie für $x$. Für $f(x)=4x-1$ erhalten wir ab $y=4x-1$ $y+1=4x$ und dann $x=\dfrac{y+1}{4}$. Daraus folgt, dass $f^{-1}(y)=\dfrac{y+1}{4}$. Zur Kontrolle, $f(2)=7$ und $f^{-1}(7)=\dfrac{7+1}{4}=2$. Die Notation $f^{-1}$ bezeichnet die inverse Funktion; die reziproke $\dfrac1{f(x)}$ ist eine andere Operation. Da $f(7)=4\cdot7-1=27$, es ist $\dfrac1{f(7)}=\dfrac1{27}$, während $f^{-1}(7)=2$.

Wenn $(x,y)$ ein Punkt des Graphen von $f$ ist, dann ist $(y,x)$ ein Punkt des Graphen von $f^{-1}$. Zwei Punkte mit ihren Koordinaten sind symmetrisch um die Linie $y=x$, so dass die Graphen von $f$ und $f^{-1}$ symmetrisch um diese Linie sind.
:::

:::esempio{titolo="Einschränkung einer nicht injektiven Funktion"}
Die Funktion $f(x)=x^2$ auf $\mathbb R$ ist nicht injektiv, weil $f(2)=f(-2)=4$. Um eine Funktion mit einer inversen zu erhalten, wird die Definitionsmenge **eingeschränkt**, d.h. dieselbe Formel wird auf einem Teil der Definitionsmenge betrachtet, in dem die Funktion injektive ist.

- Bei $[0,+\infty)$ steigt die Funktion $x^2$ stark an. Von $y=x^2$ mit $x\ge0$ erhalten wir $x=\sqrt y$, also ist die inverse die Quadratwurzel.
- Auf $(-\infty,0]$ ist es streng rückläufig. Von $y=x^2$ mit $x\le0$ erhalten wir $x=-\sqrt y$, zum Beispiel $f(-3)=9$ und $-\sqrt9=-3$.

In beiden Fällen hat die inverse Definitionsmenge $[0,+\infty)$, das ist der Bereich von $x^2$. Das Zeichen vor der Wurzel hängt vom Teil der Definitionsmenge ab, der gehalten wurde.

Die Abbildung zeigt die Kurven $y=x^2$ und $y=\sqrt x$ und die Linie $y=x$ mit der gleichen Einheit auf beiden Achsen. Die beiden Kurven sind symmetrisch um die Linie, zum Beispiel gehört $(2,4)$ zu $y=x^2$ und $(4,2)$ zu $y=\sqrt x$.

::grafico{f="x^2;sqrt(x);x" uguale=1 xmin=0 xmax=4 ymin=0 ymax=4 titolo="Die Quadratfunktion auf der nichtnegativen Halbachse und die Quadratwurzelfunktion sind Umkehrfunktionen voneinander."}
:::
