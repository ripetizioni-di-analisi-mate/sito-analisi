---
titolo: "Ungleichungen in zwei Variablen: grafische Lösung"
sommario: "Wie zeichnet man die Lösungsmenge einer Ungleichung in x und y für die verschiedenen Ungleichheitszeichen? Wir untersuchen Gebiete, die durch Geraden, Parabeln, Kreise, Ellipsen oder Hyperbeln begrenzt sind. Das hilft uns, Definitionsbereiche zu bestimmen, Doppelintegrale zu berechnen und Extremwertaufgaben zu lösen."
---

## Einführung

In Mathematische Analyse 2 Funktionen hängen von zwei oder mehr Variablen. Wenn die Variablen zwei sind, sind die Sätze, an denen wir arbeiten, Regionen der Ebene, beschrieben durch Ungleichungen in $x$ und $y$.

:::definizione{#dove-servono titolo="Anwendungen der grafischen Lösung von Ungleichungen"}
Eine **Grafikgleichung** ist eine $x$ und $y$ Ungleichunga, die sich durch das Zeichnen der Punkte, die sie erfüllen, in der kartesianischen Ebene löst. Diese Regionen werden an drei Punkten des Lehrplans erreicht.

- **Definitionsmenge einer Funktion.** Die Definitionsbedingungen bilden ein System der Ungleichung, und die Definitionsmenge ist die Region, die sie löst.
- **Doppelintegrale.** Der Integrationsgebiet muss als Normalbereich in Bezug auf die $x$-Achse oder die $y$-Achse geschrieben werden, da die Integrationsgrenzen von dieser Beschreibung abgelesen werden.
- **Maxima und Minima auf einem Set, frei oder eingeschränkt.** Die Menge muss erkannt und in Innenpunkte, Randstücke und Eckpunkte zerlegt werden, da die Kandidaten in jedem Teil einzeln gesucht werden.

In allen drei Fällen besteht der erste Schritt darin, von den Ungleichungen auf die Zahl zu übergehen.
:::

:::esempio{titolo="Ein Gebiet und drei Anwendungen"}
Die Region $D$ zwischen Parabola $y = x^2$ und Linie $y = x + 2$ wird durch das System beschrieben
$$
\begin{cases}
y \geq x^2 \\[4pt]
y \leq x + 2
\end{cases}
$$
Die beiden Kurven treffen sich an den Punkten $A(-1, 1)$ und $B(2, 4)$.

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 linee="1,1 1,3" punti="1,1,pieno;1,3,pieno;-1,1,pieno,A;2,4,pieno,B" titolo="Die Region $D$ mit einem vertikalen Segment, das durch sie fließt"}

- Als **domain**: $D$ ist die Definitionsmenge der Funktion $f(x, y) = \sqrt{y - x^2} + \sqrt{x + 2 - y}$.
- Als **Set der Integration**: $D$ ist geschrieben $-1 \leq x \leq 2$, $x^2 \leq y \leq x + 2$ und die Grenzwerte des Doppelintegrals werden von dieser Beschreibung abgelesen:
$$
\iint_D f(x, y)\, dx\, dy = \int_{-1}^{2} \left( \int_{x^2}^{x + 2} f(x, y)\, dy \right) dx .
$$
- Als **Set für Maxima und Minima**: Die Kandidaten werden unter den Innenpunkten, auf dem Bogen der Parabel, auf dem Liniensegment und an den Eckpunkten $A$ und $B$ gesucht.
:::

## Ungleichungen in zwei Variablen

:::definizione{#soluzioni-due-variabili titolo="Lösungen einer Ungleichung in zwei Variablen"}
Eine **Lösung** der Ungleichung $F(x, y) > 0$ ist ein Paar von $(x_0, y_0)$ Zahlen, für die $F(x_0, y_0) > 0$ wahr ist. Jedes Paar ist ein Punkt der kartesischen Ebene, so dass die Lösungsmenge eine **Region der Ebene** ist. Die Ungleichung grafisch zu lösen bedeutet, diese Region zu zeichnen.

In der Ungleichung $x + y > 2$ ist der Punkt $(3, 1)$ eine Lösung, weil $3 + 1 = 4$ und $4 > 2$. Der Punkt $(0, 0)$ ist keine Lösung, weil $0 > 2$ falsch ist.
:::

:::definizione{#frontiera-e-simboli titolo="Rand und Bedeutung der Ungleichheitszeichen"}
Die Gleichung $F(x, y) = 0$ beschreibt eine Kurve, die die Ebene in zwei oder mehr Regionen teilt. Die Kurve wird als **Rand** bezeichnet. Das Symbol der Ungleichung bestimmt, ob der Grenzwert Teil der Lösungen ist.

| Symbol | Lösungen | Grenzwert im Design |
| --- | --- | --- |
| $F = 0$ | die einzigen Punkte der Kurve | stetiger Abschnitt |
| $F < 0$, $F > 0$ | eine oder mehrere Regionen, ohne Kurve | gestrichelt |
| $F \leq 0$, $F \geq 0$ | die gleichen Regionen und zusätzlich die Kurve | stetiger Abschnitt |
| $F \neq 0$ | die gesamte Ebene außer der Kurve | gestrichelt |

In der Figur wählt man eine Kurve und ein Symbol und liest, welche Region schattiert ist und wie der Grenzwert gezeichnet wird.

::simboli{curva="circonferenza" simbolo="<=" titolo="Eine Kurve und sechs Vergleichszeichen. Mit dem gewählten Zeichen ändert sich die Lösungsmenge."}
:::

:::richiamo{titolo="Nullstellensatz von Bolzano"}
**Ipotose.** $\varphi$ ist in $[a, b]$ und $\varphi(a)$, $\varphi(b)$ haben das entgegengesetzte Vorzeichen.

**Behauptung.** Es gibt $t_0 \in (a, b)$ so, dass $\varphi(t_0) = 0$.
:::

::::teorema{#segno-costante titolo="Konstantes Vorzeichen in den Teilgebieten"}
Lassen $F$ eine Funktion stetig auf der gesamten Ebene sein, wie alle Polynome in $x$ und $y$ sind. Dann hat in jeder der Regionen, in denen die Kurve $F(x, y) = 0$ die Ebene teilt, $F$ **konstantes Vorzeichen**.

Das Theorem rechtfertigt die **Testpunktmethode**. Man wählt einen Punkt in jeder Region und berechnet an diesem Punkt $F$. Das Schild ist das Vorzeichen von $F$ in der gesamten Region gefunden.

:::dimostrazione
$A$ eine der Regionen sein, d.h. eine Reihe von Punkten, wo $F \neq 0$ so, dass zwei seiner Punkte durch einen stetigen Bogen in $A$ enthalten verbunden werden können. Angenommen, es gibt im Widerspruch zwei Punkte $P$ und $Q$ von $A$ mit $F(P) > 0$ und $F(Q) < 0$. $\gamma : [0, 1] \to A$ ein Dauerbogen mit $\gamma(0) = P$ und $\gamma(1) = Q$ sein. Die Funktion $\varphi(t) = F(\gamma(t))$ ist stetig auf $[0, 1]$, weil es eine Zusammensetzung von stetigen Funktionen ist, und wir haben $\varphi(0) > 0$ und $\varphi(1) < 0$. Durch Bozens Satz gibt es $t_0 \in (0, 1)$ mit $F(\gamma(t_0)) = 0$. Der Punkt $\gamma(t_0)$ gehört zu $A$, wo $F$ sich von Null unterscheidet, und das ist ein Widerspruch. $F$ hat daher das gleiche Vorzeichen an allen Punkten von $A$.
:::
::::

:::esempio{titolo="Testpunkt"}
In der Ungleichung $x^2 + y^2 - 4 > 0$ ist der Grenzwert der Kreis $x^2 + y^2 = 4$, der die Ebene in zwei Regionen teilt. Am Ursprung haben wir $F(0, 0) = -4$, also ist $F$ an allen Innenpunkten negativ. An der Stelle $(3, 0)$ haben wir $F(3, 0) = 5$, also ist $F$ an allen Außenpunkten positiv. Die Lösungen sind daher die **Außenpunkte** des Kreises.

::grafico{regione="x^2+y^2>4" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="0,0,pieno,F < 0;3,0,pieno,F > 0" titolo="$x^2 + y^2 - 4 > 0$ mit den beiden Prüfpunkten"}
:::

:::teorema{#variabile-isolata titolo="Regel für eine isolierte Variable"}
Wenn eine der beiden Variablen isoliert ist, wird die Region von der Ungleichung abgelesen.

- $y > f(x)$: die Punkte **über** das Schaubild $y = f(x)$;
- $y < f(x)$: die Punkte **unterhalb** des Diagramms;
- $x > g(y)$: die Punkte **nach rechts** der Kurve $x = g(y)$;
- $x < g(y)$: die Punkte **nach links** der Kurve.

Auf der vertikalen Gerade der Abszisse $x_0$ hat der Punkt des Diagramms $f(x_0)$ angeordnet, und ein Punkt der gleichen Gerade mit der größeren Ordnung ist höher gelegen. Für die Kurven $x = g(y)$ ist die Argumentation auf horizontalen Linien gleich. Bei der Variable isoliert wird die Region daher ohne Prüfpunkt ermittelt.
:::

:::attenzione
Um eine Variable zu isolieren, kann es notwendig sein, durch eine negative Zahl zu teilen, und in diesem Fall die Richtung der Ungleichung ändert sich. Von $4x - 2y < 6$ erhalten wir $-2y < -4x + 6$, also $y > 2x - 3$. Die Region ist **über** die Gerade $y = 2x - 3$, während das Symbol $<$ der Ausgangsungleichung auf die Punkte unter der Geraden denken würde.
:::

## Geraden und Halbebenen

:::definizione{#semipiano titolo="Halbebene"}
Eine Gerade teilt die Ebene in zwei Regionen, die so genannten **Semiplani**.

- Nichtvertikale Linie $y = mx + q$: Die Ungleichung $y > mx + q$ beschreibt die Halbebene über der Linie, $y < mx + q$ die darunter liegende.
- Vertikale Linie $x = k$: Die Ungleichung $x > k$ beschreibt die Halbebene nach rechts, $x < k$ die nach links.

Für eine Linie in impliziter Form $ax + by + c = 0$ isoliert man eine Variable oder verwendet einen Prüfpunkt. Wenn $c \neq 0$ die Linie nicht durch den Ursprung geht, und der Ursprung ist der bequemste Testpunkt, weil die linke Seite $c$ dort entspricht.
:::

:::esempio{titolo="Vier Halbebenen"}
In der Ungleichung $y \geq 2x - 1$ ist die Variable $y$ isoliert, so dass die Lösungen die Punkte über der Linie, Linie enthalten sind. In der Ungleichung $2x + 3y < 6$ verwenden wir den Ursprung als Testpunkt: $0 < 6$ ist wahr, also ist die Halbebene diejenige, die den Ursprung enthält, Linie ausgeschlossen. Die Ungleichung $x \geq -1$ beschreibt die Halbebene rechts von der vertikalen Linie $x = -1$. In der Ungleichung $y > x$ geht die Linie durch den Ursprung, so dass wir $(0, 1)$ als Testpunkt nehmen: $1 > 0$ ist wahr, und die Halbebene ist die über der Linie.

<div class="figure-affiancate">

::grafico{regione="y>=2*x-1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$y \geq 2x - 1$"}

::grafico{regione="2*x+3*y<6" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 titolo="$2x + 3y < 6$"}

::grafico{regione="x>=-1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x \geq -1$"}

::grafico{regione="y>x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 punti="0,1,pieno" titolo="$y > x$ mit Prüfpunkt $(0, 1)$"}

</div>
:::

:::definizione{#striscia titolo="Streifen"}
Eine doppelte Ungleichung mit dem gleichen Ausdruck in der Mitte beschreibt eine **Stripper** zwischen zwei parallelen Geraden. Die Ungleichung $|x| \leq 2$ entspricht $-2 \leq x \leq 2$. Die Ungleichung $|y - x| < 1$ entspricht $-1 < y - x < 1$, d. h. $x - 1 < y < x + 1$.

<div class="figure-affiancate">

::grafico{regione="x>=-2; x<=2" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$|x| \leq 2$: Vertikalstreifen, einschließlich gerade"}

::grafico{regione="y>x-1; y<x+1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$|y - x| < 1$: Streifen zwischen $y = x - 1$ und $y = x + 1$, ausgenommen gerade"}

</div>

Streifen erscheinen in den Definitionsmengen der Funktionen $\arcsin$ und $\arccos$, deren Argument zwischen $-1$ und $1$ liegen muss.
:::

## Parabeln

In einer Parabel erscheint nur eine Variable quadratisch. Wenn $x$ quadratisch erscheint, ist die Achse der Parabel vertikal; wenn $y$ dies tut, ist die Achse horizontal.

:::definizione{#parabola-asse-verticale titolo="Parabel mit senkrechter Achse"}
Die Gleichung ist $y = ax^2 + bx + c$ mit $a \neq 0$. Der Scheitelpunkt szkiste $x_V = -\dfrac{b}{2a}$ und bestellte $y_V = a x_V^2 + b x_V + c$. Die Parabel öffnet sich nach oben, wenn $a > 0$, wenn $a < 0$ nach unten.

- $y > ax^2 + bx + c$: die Punkte **oben** die Parabel;
- $y < ax^2 + bx + c$: die Punkte **unterhalb** der Parabel.

<div class="figure-affiancate">

::grafico{regione="y>=x^2" xmin=-3 xmax=3 ymin=-1 ymax=5 uguale=1 titolo="$y \geq x^2$"}

::grafico{regione="y<x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=4 uguale=1 punti="2,-1,pieno,V" titolo="$y < x^2 - 4x + 3$: Scheitelpunkt $(2, -1)$, Schnitte mit Achse $x$ in $1$ und $3$"}

::grafico{regione="y<=2*x-x^2" xmin=-2 xmax=4 ymin=-3 ymax=3 uguale=1 punti="1,1,pieno,V" titolo="$y \leq 2x - x^2$: Scheitelpunkt $(1, 1)$, Konkavität nach unten"}

</div>
:::

:::definizione{#parabola-asse-orizzontale titolo="Parabel mit waagerechter Achse"}
Die Gleichung ist $x = ay^2 + by + c$ mit $a \neq 0$. Die Rollen von $x$ und $y$ werden ausgetauscht: der Scheitelpunkt hat $y_V = -\dfrac{b}{2a}$ bestellt und $x_V = a y_V^2 + b y_V + c$ swissiert. Die Parabel öffnet sich nach rechts, wenn $a > 0$, nach links, wenn $a < 0$.

- $x > ay^2 + by + c$: die Punkte **rechts** der Parabel;
- $x < ay^2 + by + c$: die Punkte **nach links** der Parabel.

<div class="figure-affiancate">

::grafico{regione="x>y^2" xmin=-1 xmax=5 ymin=-3 ymax=3 uguale=1 titolo="$x > y^2$"}

::grafico{regione="x<=-y^2+2*y+3" xmin=-2 xmax=5 ymin=-2.5 ymax=4.5 uguale=1 punti="4,1,pieno,V" titolo="$x \leq -y^2 + 2y + 3$: Scheitelpunkt $(4, 1)$, die Parabel öffnet sich nach links"}

</div>

Die Grafik von $y = \sqrt{x}$ ist die obere Hälfte der Parabel $x = y^2$, und die von $y = -\sqrt{x}$ ist die untere Hälfte. Aus diesem Grund erscheinen Parabeln mit horizontaler Achse, wenn eine Definitionsmenge oder ein Doppelintegral eine Quadratwurzel enthält.
:::

:::definizione{#parabola-traslata titolo="Parabel mit Scheitelpunkt außerhalb des Ursprungs"}
Durch das Ausfüllen des Quadrats nimmt die Gleichung die Form $y - y_V = a(x - x_V)^2$ oder $x - x_V = a(y - y_V)^2$ an. Es ist die Parabel $y = ax^2$, oder $x = ay^2$, übersetzt, so dass der Wirbel $V(x_V, y_V)$ ist. Die Scheitelpunkt-Form ermöglicht es, die Parabel ohne weitere Berechnungen zu zeichnen.
:::

:::esempio{titolo="Von der allgemeinen Form zum Scheitelpunkt"}
In der Ungleichung $y^2 - 4y - 2x + 6 \leq 0$ ist die Quadratvariable $y$, also isolieren wir $x$.
$$
\begin{aligned}
2x &\geq y^2 - 4y + 6 \\[6pt]
x &\geq \frac{1}{2} y^2 - 2y + 3 \\[6pt]
x &\geq \frac{1}{2} (y - 2)^2 + 1
\end{aligned}
$$
Der Rand ist die Parabel mit horizontaler Achse und Scheitelpunkt $(1, 2)$, die nach rechts öffnet. Die Variable $x$ ist mit dem Symbol $\geq$ isoliert, so dass die Lösungen die Punkte **rechts von der Parabel** sind, Parabel enthalten.

::grafico{regione="x>=0.5*(y-2)^2+1" xmin=-1 xmax=6 ymin=-1.5 ymax=5.5 uguale=1 punti="1,2,pieno,V" titolo="$y^2 - 4y - 2x + 6 \leq 0$"}
:::

## Kreise

:::definizione{#cerchio-interno-esterno titolo="Punkte innerhalb und außerhalb eines Kreises"}
Der Kreis mit Mittelpunkt $C(x_0, y_0)$ und Radius $r > 0$ hat die Gleichung $(x - x_0)^2 + (y - y_0)^2 = r^2$. Die linke Seite ist das Quadrat der Entfernung des Punktes $(x, y)$ vom Zentrum.

- $(x - x_0)^2 + (y - y_0)^2 < r^2$: die Punkte in einer Entfernung von weniger als $r$ vom Zentrum, d. h. die **inneren Punkte**;
- $(x - x_0)^2 + (y - y_0)^2 > r^2$: die **Außenpunkte**.

Mit $\leq$ und $\geq$ wird der Kreis zu den Lösungen hinzugefügt. Die innere Punktemenge zusammen mit dem Kreis ist die **Disk**, auch geschlossene Scheibe genannt. Die doppelte Ungleichung $r_1^2 < (x - x_0)^2 + (y - y_0)^2 < r_2^2$ beschreibt einen **Kreisring**.
:::

:::teorema{#centro-e-raggio titolo="Mittelpunkt und Radius aus der allgemeinen Form bestimmen"}
Die Gleichung $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ wird durch das Ausfüllen der Quadrate umgeschrieben:
$$
\left( x + \frac{\alpha}{2} \right)^2 + \left( y + \frac{\beta}{2} \right)^2 = \frac{\alpha^2}{4} + \frac{\beta^2}{4} - \gamma .
$$
Die rechte Seite von $k$ zu bezeichnen, gibt es drei Fälle.

- $k > 0$: Kreis mit Mittelpunkt $\left( -\dfrac{\alpha}{2}, -\dfrac{\beta}{2} \right)$ und Radius $\sqrt{k}$;
- $k = 0$: das Zentrum allein;
- $k < 0$: keine Punkte.

Die Form mit Mittelpunkt und Radius ist die, von der die Region abgelesen wird, so dass die Quadrate ist der erste Schritt jeder Ungleichung mit $x^2$ und $y^2$.
:::

:::esempio{titolo="Außenbereich einer Kreisscheibe mit Mittelpunkt außerhalb des Ursprungs"}
In der Ungleichung $x^2 + y^2 - 2x + 4y - 4 > 0$ ergänzen wir die Quadrate in $x$ und in $y$.
$$
\begin{aligned}
(x - 1)^2 - 1 + (y + 2)^2 - 4 - 4 &> 0 \\[6pt]
(x - 1)^2 + (y + 2)^2 &> 9
\end{aligned}
$$
Der Rand ist der Kreis mit Mittelpunkt $(1, -2)$ und Radius $3$. Das Quadrat des Abstandes vom Zentrum ist größer als $9$, so dass die Lösungen die **Außenpunkte** sind, Kreis ausgeschlossen.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x^2 + y^2 \leq 4$"}

::grafico{regione="(x-1)^2+(y+2)^2>9" xmin=-3 xmax=5 ymin=-6 ymax=2 uguale=1 punti="1,-2,pieno,C" titolo="$(x - 1)^2 + (y + 2)^2 > 9$"}

::grafico{regione="x^2+y^2>1; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$1 < x^2 + y^2 \leq 4$: Innenumfang ohne äußerer Umfang"}

::grafico{regione="x^2+y^2<=2*x" xmin=-1.5 xmax=2.5 ymin=-2 ymax=2 uguale=1 punti="1,0,pieno,C" titolo="$x^2 + y^2 \leq 2x$, d.h. $(x - 1)^2 + y^2 \leq 1$"}

</div>
:::

:::osservazione{#semicirconferenze titolo="Halbkreisbögen"}
Die Isolierung $y$ in der Gleichung $x^2 + y^2 = 4$ gibt den oberen Halbkreis $y = \sqrt{4 - x^2}$ und den unteren $y = -\sqrt{4 - x^2}$. Die doppelte Ungleichung $0 \leq y \leq \sqrt{4 - x^2}$ beschreibt daher die obere Halbkreisscheibe. Mit dieser Beschreibung Platten erscheinen in den Grenzwerten der Doppelintegrale.

::grafico{regione="y>=0; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 tracce=0 titolo="$0 \leq y \leq \sqrt{4 - x^2}$"}
:::

:::osservazione{#cerchi-degeneri titolo="Entartete Fälle"}
Die Ungleichung $(x - 1)^2 + (y + 2)^2 \leq 0$ wird nur durch Punkt $(1, -2)$ befriedigt, weil eine Summe von Quadraten nur Null ist, wenn beide Quadrate Null sind. Die Ungleichung $(x - 1)^2 + (y + 2)^2 > -3$ wird durch alle Punkte der Ebene erfüllt, weil eine Summe von Quadraten größer oder gleich Null ist.
:::

## Ellipsen

:::definizione{#ellisse-interno-esterno titolo="Punkte innerhalb und außerhalb einer Ellipse"}
Die Ellipse mit Mitte $C(x_0, y_0)$, horizontale Halbachse $a$ und vertikale Halbachse $b$ hat die Gleichung
$$
\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1 .
$$
Die Eckpunkte sind $(x_0 \pm a,\, y_0)$ und $(x_0,\, y_0 \pm b)$. In der Mitte ist die linke Seite $0$, was weniger als $1$ ist.

- linke Seite $< 1$: die **Innenpunkte**;
- Linksseite $> 1$: die **Außenpunkte**.

Eine Gleichung $Ax^2 + By^2 + Cx + Dy + E = 0$ mit $A$ und $B$ desselben Vorzeichens und von einander verschieden, wird zu dieser Form gebracht, indem die Quadrate in $x$ und $y$ vollendet und durch den konstanten Term geteilt werden. Die Ellipse wird aus den Halbachsen gezogen, und die Region wird vom Symbol abgelesen.
:::

:::esempio{titolo="Ellipse mit Mittelpunkt außerhalb des Ursprungs"}
In der Ungleichung $4x^2 + y^2 - 8x + 2y + 1 < 0$ faktorisieren wir den Koeffizienten von $x^2$ und füllen die Quadrate aus.
$$
\begin{aligned}
4(x^2 - 2x) + (y^2 + 2y) + 1 &< 0 \\[6pt]
4(x - 1)^2 - 4 + (y + 1)^2 - 1 + 1 &< 0 \\[6pt]
4(x - 1)^2 + (y + 1)^2 &< 4 \\[6pt]
(x - 1)^2 + \frac{(y + 1)^2}{4} &< 1
\end{aligned}
$$
Der Rand ist die Ellipse mit Mittelpunkt $(1, -1)$ mit $a = 1$ und $b = 2$. Die linke Seite ist weniger als $1$, also sind die Lösungen die **Innenpunkte**, Ellipse ausgeschlossen.

<div class="figure-affiancate">

::grafico{regione="x^2/9+y^2/4<=1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$\dfrac{x^2}{9} + \dfrac{y^2}{4} \leq 1$"}

::grafico{regione="4*x^2+y^2>4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$4x^2 + y^2 > 4$, d.h. $x^2 + \dfrac{y^2}{4} > 1$"}

::grafico{regione="(x-1)^2+(y+1)^2/4<1" xmin=-2 xmax=4 ymin=-4 ymax=2 uguale=1 punti="1,-1,pieno,C" titolo="$(x - 1)^2 + \dfrac{(y + 1)^2}{4} < 1$"}

</div>
:::

## Hyperbeln

Die Hyperbel besteht aus zwei Zweigen, so dass sie die Ebene in drei Regionen teilt.

:::definizione{#iperbole-rami-orizzontali titolo="Hyperbel mit nach rechts und links geöffneten Ästen"}
$$
\frac{(x - x_0)^2}{a^2} - \frac{(y - y_0)^2}{b^2} = 1
$$
Das Zentrum ist $C(x_0, y_0)$, die Eckpunkte sind $(x_0 \pm a,\, y_0)$ und die Asymptoten sind die Linien $y - y_0 = \pm \dfrac{b}{a} (x - x_0)$. In der Mitte ist die linke Seite $0$, was weniger als $1$ ist.

- linke Seite $< 1$: die Region **zwischen den beiden Zweigen**, die das Zentrum enthält;
- Linksseite $> 1$: die beiden Regionen **in den Zweigen**, eine nach rechts und eine nach links.
:::

:::definizione{#iperbole-rami-verticali titolo="Hyperbel mit nach oben und unten geöffneten Ästen"}
$$
\frac{(y - y_0)^2}{b^2} - \frac{(x - x_0)^2}{a^2} = 1
$$
Die Eckpunkte sind $(x_0,\, y_0 \pm b)$ und die Asymptoten sind die gleichen. Auch hier beschreibt die linke Seite weniger als $1$ die Region zwischen den beiden Zweigen, und die linke Seite größer als $1$ die beiden Regionen innerhalb der Zweige, eine oben und eine darunter. Das Minuszeichen vor $x^2$ oder $y^2$ bestimmt daher, auf welcher Seite die Äste liegen.

<div class="figure-affiancate">

::grafico{regione="x^2-y^2>=1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 segmenti="-4,-4,4,4;-4,4,4,-4" titolo="$x^2 - y^2 \geq 1$"}

::grafico{regione="y^2/4-x^2<1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 segmenti="-2,-4,2,4;-2,4,2,-4" titolo="$\dfrac{y^2}{4} - x^2 < 1$: Scheitelpunkt $(0, \pm 2)$, syntote $y = \pm 2x$"}

</div>
:::

:::definizione{#iperbole-equilatera titolo="Gleichseitige Hyperbel mit den Asymptoten als Koordinatenachsen"}
Die Hyperbel $xy = k$, mit $k \neq 0$, hat die Koordinatenachsen als Asymptoten. Die Zweige liegen im ersten und dritten Quadranten, wenn $k > 0$, im zweiten und vierten, wenn $k < 0$. Beim Ursprung entspricht das Produkt $xy$ $0$. Für $k > 0$ haben wir daher:

- $xy < k$: die Region zwischen den beiden Zweigen, die Ursprung und Achsen enthält;
- $xy > k$: die beiden Regionen jenseits der Zweige.

Für $k < 0$ ist die Region, die den Ursprung enthält, $xy > k$. Die Hyperbel $(x - x_0)(y - y_0) = k$ ist dieselbe Kurve mit Asymptote $x = x_0$ und $y = y_0$. Diese Regionen erscheinen in den Bereichen, in denen ein Produkt $xy$ das Argument eines Logarithmus oder einer Wurzel ist.
:::

:::attenzione
Indem Sie teilen Sie sich auf $x$ die beiden Seiten $xy > 1$Die Versen sind abhängig von der $x$.

- Für $x > 0$ wird $y > \dfrac{1}{x}$ erreicht.
- Für $x < 0$ wird $y < \dfrac{1}{x}$ erreicht.

Die Ungleichung $y > \dfrac{1}{x}$ beschreibt eine von $xy > 1$ abweichende Region, weil sie für $x < 0$ die Punkte über dem Zweig im dritten Quadranten enthält.

<div class="figure-affiancate">

::grafico{regione="x*y>1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$xy > 1$"}

::grafico{regione="x>0; x*y>1 | x<0; x*y<1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 tracce=0 titolo="$y > \dfrac{1}{x}$"}

</div>
:::

:::esempio{titolo="Hyperbel mit Mittelpunkt außerhalb des Ursprungs"}
In der Ungleichung $x^2 - 4y^2 - 2x - 16y - 19 \leq 0$ haben die Koeffizienten $x^2$ und $y^2$ entgegengesetzte Vorzeichen, so dass der Rand eine Hyperbel ist.
$$
\begin{aligned}
(x^2 - 2x) - 4(y^2 + 4y) - 19 &\leq 0 \\[6pt]
(x - 1)^2 - 1 - 4(y + 2)^2 + 16 - 19 &\leq 0 \\[6pt]
(x - 1)^2 - 4(y + 2)^2 &\leq 4 \\[6pt]
\frac{(x - 1)^2}{4} - (y + 2)^2 &\leq 1
\end{aligned}
$$
Das Zentrum ist $(1, -2)$, die Eckpunkte sind $(-1, -2)$ und $(3, -2)$, die Asymptoten sind $y + 2 = \pm \dfrac{1}{2} (x - 1)$. Die linke Seite ist kleiner oder gleich $1$, so dass die Lösungen die **Region zwischen den beiden Zweigen** bilden, Zweige eingeschlossen.

::grafico{regione="(x-1)^2/4-(y+2)^2<=1" xmin=-4 xmax=6 ymin=-7 ymax=3 uguale=1 segmenti="-4,-4.5,6,0.5;-4,0.5,6,-4.5" punti="1,-2,pieno,C" titolo="$\dfrac{(x - 1)^2}{4} - (y + 2)^2 \leq 1$ mit Asymptoten"}
:::

:::osservazione{#iperboli-degeneri titolo="Geradenpaare"}
Die Gleichung $x^2 - y^2 = 0$ entspricht $(x - y)(x + y) = 0$, d.h. den beiden Zeilen $y = x$ und $y = -x$. Die Ungleichung $x^2 - y^2 > 0$ entspricht $|x| > |y|$ und beschreibt die beiden gegenüberliegenden Winkel, die die $x$-Achse enthalten. $xy > 0$ beschreibt auf die gleiche Weise die ersten und dritten Quadranten, ausgenommen Achsen.

<div class="figure-affiancate">

::grafico{regione="x^2-y^2>0" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x^2 - y^2 > 0$"}

::grafico{regione="x*y>0" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$xy > 0$"}

</div>
:::

## Kegelschnitte erkennen und grafisch darstellen

:::teorema{#riconoscere-la-conica titolo="Den Kegelschnitt an den Koeffizienten erkennen"}
In der Gleichung $Ax^2 + By^2 + Cx + Dy + E = 0$, ohne den Term $xy$, wird die Kurve von den Koeffizienten $x^2$ und $y^2$ erkannt.

| Koeffizienten | Kurven |
| --- | --- |
| $A = B \neq 0$ | Kreis |
| $A$ und $B$ Einmütigkeit, $A \neq B$ | Ellipse |
| $A$ und $B$ Ungleichgewichte | Hyperbel |
| $B = 0$, $A \neq 0$, $D \neq 0$ | Parabel mit senkrechter Achse |
| $A = 0$, $B \neq 0$, $C \neq 0$ | Parabel mit waagerechter Achse |

Nach dem Ausfüllen der Quadrate können die degenerierten Fälle auftreten: ein Punkt, keine Punkte, ein Paar Linien. Die Anerkennung sagt sofort, welche kanonische Form zu suchen ist und welche Region daher zu erwarten ist.

In diesem Kapitel erscheint der $xy$ Term nur in der Hyperbel $xy = k$. Conics mit dem $xy$ Term haben gedrehten Achsen und werden in Linear Algebra behandelt, im Kapitel über Conics und Quadrics. Die kanonischen Formen der Konik und die Vollendung des Quadrats werden in Precalculus, im Kapitel über analytische Geometrie erklärt.
:::

:::osservazione{#procedimento titolo="Vorgehensweise"}
Eine grafische Ungleichung löst sich in vier Schritten.

1. Alle Terme werden auf die linke Seite gebracht, um $F(x, y)$ mit $0$ zu vergleichen, oder eine Variable ist isoliert.
2. Die Kurve $F(x, y) = 0$ wird als feste Linie mit $\leq$, $\geq$, $=$ und als gestrichelte Linie mit $<$, $>$, $\neq$ erkannt und gezeichnet.
3. Das Vorzeichen $F$ in jeder Region wird mit der isolierten variablen Regel oder mit einem Prüfpunkt bestimmt.
4. Die Regionen, in denen die Ungleichung wahr ist, sind schattig.
:::

:::osservazione{#tabella-riassuntiva titolo="Übersichtstabelle"}
Bei Linien und Parabeln ist die linke Seite die isolierte Variable, $y$ oder $x$.

| Grenzwert | Erstes kleineres Mitglied | Erstes Mitglied |
| --- | --- | --- |
| $y = mx + q$ | unter der Geraden | über der Geraden |
| $x = k$ | links | rechts |
| $y = ax^2 + bx + c$ | unter der Parabel | über der Parabel |
| $x = ay^2 + by + c$ | links vom Parabel | rechts vom Parabel |
| $(x - x_0)^2 + (y - y_0)^2 = r^2$ | innere Punkte | äußere Punkte |
| $\dfrac{(x - x_0)^2}{a^2} + \dfrac{(y - y_0)^2}{b^2} = 1$ | innere Punkte | äußere Punkte |
| $\dfrac{(x - x_0)^2}{a^2} - \dfrac{(y - y_0)^2}{b^2} = 1$ | zwischen den beiden Zweigen | in den Ästen |
| $xy = k$, mit $k > 0$ | zwischen den beiden Zweigen | über Zweige hinaus |
:::

## Kurven, die keine Kegelschnitte sind

Die isolierte Variable Regel gilt für das Diagramm jeder Funktion, so dass die durch Exponentiale, Logarithme und trigonometrische Funktionen beschränkten Regionen auf die gleiche Weise gezeichnet werden.

:::definizione{#regioni-con-grafici titolo="Durch einen Funktionsgraphen begrenzte Gebiete"}
$f$ eine Funktion sein lassen, die auf einem Intervall $I$ definiert ist. Die Ungleichung $y > f(x)$ beschreibt die Punkte über dem $f$-Grafik und die Dispensierung $y < f(x)$ die Punkte unten, **beschränkt auf die Abszesse** $x \in I$. Die Definitionsbedingung von $f$ ist daher Teil der Region: Die Ungleichung $y < \ln x$ ist dem System von $x > 0$ und $y < \ln x$ gleichgestellt.

<div class="figure-affiancate">

::grafico{regione="y>exp(x)" xmin=-4 xmax=3 ymin=-1 ymax=6 uguale=1 titolo="$y > e^x$"}

::grafico{regione="y<log(x)" xmin=-1 xmax=6 ymin=-4 ymax=3 uguale=1 titolo="$y < \ln x$: Die Region steht rechts von der Achse $y$"}

::grafico{regione="y>=sin(x); y<=1" xmin=-7 xmax=7 ymin=-2 ymax=2 uguale=1 titolo="$\sin x \leq y \leq 1$"}

::grafico{regione="x>=0; y<=sqrt(x)" xmin=-1 xmax=6 ymin=-3 ymax=4 uguale=1 tracce=0 titolo="$y \leq \sqrt{x}$: Die Kurve ist die obere Hälfte von $x = y^2$"}

</div>
:::

:::teorema{#funzioni-monotone titolo="Ungleichungen mit Logarithmen, Exponentialfunktionen und Wurzeln"}
$F$ und $G$ sollen zwei Ausdrücke in $x$ und $y$ sein. Die Funktionen $\ln t$, $e^t$ und $\sqrt{t}$ nehmen strikt zu, so dass sie die Richtung der Ungleichungen erhalten.

- $\ln F \geq 0$ entspricht $F \geq 1$ und $\ln F < 0$ entspricht $0 < F < 1$;
- $e^F > e^G$ entspricht $F > G$;
- $\sqrt{F} \leq c$, bei $c \geq 0$, entspricht $0 \leq F \leq c^2$;
- $|F| \leq c$, mit $c \geq 0$, entspricht $-c \leq F \leq c$.

Mit diesen Äquivalenzen wird eine Ungleichung, die eine transzendentale Funktion enthält, auf eine Ungleichung zwischen algebraischen Ausdrücken reduziert, und der Grenzwert ist wieder eine Linie oder eine Konische.
:::

:::esempio{titolo="Zwei Definitionsbereiche, die sich auf Kegelschnitte zurückführen lassen"}
Die Funktion $f(x, y) = \sqrt{\ln(x^2 + y^2 - 1)}$ ist definiert wo $\ln(x^2 + y^2 - 1) \geq 0$, das heißt wo $x^2 + y^2 - 1 \geq 1$ ist. Die Definitionsmenge ist daher der Satz $x^2 + y^2 \geq 2$, gebildet durch die äußeren Punkte des Kreises mit Mittelpunkt der Ursprung und Radius $\sqrt{2}$, Kreis enthalten.

Die Funktion $g(x, y) = \arcsin(x^2 + y^2 - 2)$ ist definiert wo $-1 \leq x^2 + y^2 - 2 \leq 1$, das heißt wo $1 \leq x^2 + y^2 \leq 3$ ist. Die Definitionsmenge ist der **annulus**, der zwischen den Kreisen des Radius $1$ und $\sqrt{3}$ liegt.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2>=2" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Definitionsmenge von $f$: $x^2 + y^2 \geq 2$"}

::grafico{regione="x^2+y^2>=1; x^2+y^2<=3" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Definitionsmenge von $g$: $1 \leq x^2 + y^2 \leq 3$"}

</div>
:::

## Systeme, Produkte und Quotienten

:::definizione{#sistema-di-disequazioni titolo="Ungleichungssystem"}
Die Lösungen eines Systems sind die Punkte, die *alle* die Ungleichungen, das heißt die **-Durchschnitt** der Regionen befriedigen. Jedes Randstück folgt dem Symbol seiner eigenen Ungleichung. Ein Punkt, an dem einen Grenzwert einschließlich einer anderen als der Grenzwert liegt, gehört nicht zur Region.

<div class="figure-affiancate">

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 punti="-1,1,pieno;2,4,pieno" titolo="$y \geq x^2$ und $y \leq x + 2$: Die Kurven treffen sich in $(-1, 1)$ und $(2, 4)$"}

::grafico{regione="x^2+y^2>=1; x^2+y^2<=4; x>=0; y>=0" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="$1 \leq x^2 + y^2 \leq 4$ mit $x \geq 0$ und $y \geq 0$"}

::grafico{regione="x>=y^2; x<4" xmin=-1 xmax=6 ymin=-3.5 ymax=3.5 uguale=1 punti="4,2,vuoto;4,-2,vuoto" titolo="$x \geq y^2$ und $x < 4$: Die Nummern $(4, \pm 2)$ sind ausgeschlossen"}

</div>

Die Funktionen von zwei Variablen sind fast immer Systeme, da jeder Wurzel-, Logarithmus- oder Nenner-Befehl eine Bedingung hinzufügt.
:::

:::esempio{titolo="Ein Gebiet mit drei verschiedenen Ungleichheitszeichen"}
Die Funktion $f(x, y) = \dfrac{\sqrt{y - x^2}}{\ln(4 - x^2 - y^2)}$ wird definiert, wo der Radicand größer oder gleich Null ist, das Argument des Logarithmus größer als Null ist und der Nenner sich von Null unterscheidet. Der Logarithmus verschwindet, wenn sein Argument $1$, also $x^2 + y^2 = 3$, entspricht.
$$
\begin{cases}
y \geq x^2 \\[4pt]
x^2 + y^2 < 4 \\[4pt]
x^2 + y^2 \neq 3
\end{cases}
$$
Die Definitionsmenge ist der Teil der Scheibe des Radius $2$, die über der Parabel liegt, mit dem Bogen des Kreises des Radius $\sqrt{3}$ entfernt. Die Parabel ist enthalten, die beiden Kreise sind ausgeschlossen.

::grafico{regione="y>=x^2; x^2+y^2<4; x^2+y^2!=3" xmin=-3 xmax=3 ymin=-2.5 ymax=3.5 uguale=1 punti="1.2496,1.5616,vuoto;-1.2496,1.5616,vuoto;1.1414,1.3028,vuoto;-1.1414,1.3028,vuoto" titolo="Die Definitionsmenge von $f$"}
:::

:::teorema{#prodotto-e-quoziente titolo="Produkt und Quotient"}
Die Ungleichung $F(x, y) \cdot G(x, y) > 0$ trifft auf die Punkte zu, wo $F$ und $G$ das gleiche Vorzeichen haben. Die Kurven $F = 0$ und $G = 0$ teilen die Ebene in Regionen auf. In jedem von ihnen das Vorzeichen $F$ und das von $G$ bestimmt werden und die Regel der Vorzeichen angewendet wird, wie in der Vorzeichenanalyse der Mathematischen Analyse 1. Bei einem Quotient ist das Verfahren das gleiche, und die Kurve, in der der Nenner abgesagt wird, ist *immer* ausgeschlossen.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2>=1; y>=x | x^2+y^2<=1; y<=x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$(x^2 + y^2 - 1)(y - x) \geq 0$"}

::grafico{regione="y>=x^2; x^2+y^2>4 | y<=x^2; x^2+y^2<4" xmin=-3.5 xmax=3.5 ymin=-3 ymax=4 uguale=1 punti="1.2496,1.5616,vuoto;-1.2496,1.5616,vuoto" titolo="$\dfrac{y - x^2}{x^2 + y^2 - 4} \geq 0$: Parabel einschließlich, ohne Umfang"}

</div>
:::

:::osservazione{#valore-assoluto-nel-piano titolo="Betrag"}
Eine Ungleichung mit Beträgen wird durch die Differentiation der Fälle nach dem Vorzeichen der Argumente gelöst. Jeder Fall ist ein System, und die Region ist die Vereinigung der Regionen der Fälle. In der Ungleichung $|x| + |y| \leq 1$ gibt der erste Quadrant $x + y \leq 1$ und die anderen Quadranten geben die symmetrischen Linien. Die Region ist das Quadrat mit den Eckpunkten $(\pm 1, 0)$ und $(0, \pm 1)$.

<div class="figure-affiancate">

::grafico{regione="abs(x)+abs(y)<=1" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 titolo="$|x| + |y| \leq 1$"}

::grafico{regione="y>=abs(x)" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 titolo="$y \geq |x|$"}

</div>
:::

## Normalbereiche für Doppelintegrale

In Doppelintegralen wird die Region durch eine Figur oder durch ein System gegeben und muss in einer Form neu geschrieben werden, von der die Integrationsgrenzen abgelesen werden.

:::definizione{#dominio-normale-x titolo="Normalbereich bezüglich der x-Achse"}
Ein Satz $D$ ist eine normale **Definitionsmenge im Vergleich zur Achse** $x$, wenn man in Form schreibt
$$
D = \{ (x, y) : a \leq x \leq b,\ g_1(x) \leq y \leq g_2(x) \}
$$
mit $g_1$ und $g_2$ Dauerfunktionen auf $[a, b]$ und $g_1 \leq g_2$. Jede vertikale Gerade von Abszisse zwischen $a$ und $b$ trifft $D$ in einem Segment, das von der Graph $g_1$ reicht, unten bis zur Graph $g_2$ oben.

In der Abbildung bewegt der Schieber das vertikale Segment in der Region zwischen $y = x^2$ und $y = x + 2$. Für jede $x$ werden die Eingangs- und die Ausgänge der Gäste gelesen.

::cursore{tipo="sezione-verticale" titolo="Die senkrechten Strecken reichen von $y = x^2$ bis $y = x + 2$ für jedes $x$ zwischen $-1$ und $2$."}
:::

:::definizione{#dominio-normale-y titolo="Normalbereich bezüglich der y-Achse"}
Ein Satz $D$ ist eine normale **Definitionsmenge im Vergleich zur Achse** $y$, wenn man in Form schreibt
$$
D = \{ (x, y) : c \leq y \leq d,\ h_1(y) \leq x \leq h_2(y) \}
$$
mit $h_1$ und $h_2$ Dauerfunktionen auf $[c, d]$ und $h_1 \leq h_2$. Jede horizontale Gerade zwischen $c$ und $d$ trifft $D$ in einem Segment, das von der Kurve $x = h_1(y)$ links bis zur Kurve $x = h_2(y)$ rechts reicht.

Die Endpunkte des festen Intervalls und die beiden Funktionen werden zu den Grenzwerten des Doppelintegrals. Die Reduktion Formeln sind im Kapitel über Doppel-und Dreifachintegrale.
:::

:::osservazione{#forma-normale titolo="Darstellung als Normalbereich"}
1. Die Region wird gezeichnet und die Punkte, an denen die Randkurven aufeinandertreffen, werden gefunden.
2. Für die Form in Bezug auf die $x$-Achse ist das Intervall $[a, b]$ die Projektion der Region auf die $x$-Achse. Wir isolieren $y$ in den Gleichungen der Randkurven: die niedrigste Kurve ist $g_1$, die höchste ist $g_2$.
3. Für die Form in Bezug auf die $y$-Achse ist das Intervall $[c, d]$ die Projektion auf die $y$-Achse. Wir isolieren $x$: die Kurve links ist $h_1$, die Kurve rechts ist $h_2$.

Ändert sich die Eingangskurve oder die Ausgangskurve entlang des Intervalls, wird die entsprechende Funktion stückweise definiert. Die Region wird dann in mehrere normale Definitionsmengen aufgeteilt, eine für jedes Stück, und das Doppelte Integral ist die Summe der Integralen über die einzelnen Definitionsmengen.
:::

:::esempio{titolo="Dasselbe Gebiet in beiden Darstellungen"}
$D$ ist die Region zwischen der Parabel $y = x^2$ und der Linie $y = x + 2$, die sich auf $(-1, 1)$ und $(2, 4)$ trifft.

Die Projektion ist in Bezug auf die $x$-Achse das Intervall $[-1, 2]$. Jedes vertikale Segment tritt durch die Parabel und verlässt die Linie, daher
$$
D = \{ (x, y) : -1 \leq x \leq 2,\ x^2 \leq y \leq x + 2 \} .
$$
Die Projektion ist in Bezug auf die $y$-Achse das Intervall $[0, 4]$. Die Isolierung $x$, die Parabel gibt $x = -\sqrt{y}$ und $x = \sqrt{y}$, die Linie gibt $x = y - 2$. Die Kurve rechts ist immer $x = \sqrt{y}$. Die Kurve links ist $x = -\sqrt{y}$ für $0 \leq y \leq 1$ und die Zeile $x = y - 2$ für $1 \leq y \leq 4$, also ist die Funktion $h_1$ stückweise definiert. Die Region wird als Vereinigung von zwei Normalbereichen, eine für jedes Stück geschrieben:
$$
\begin{gathered}
D_1 = \{ (x, y) : 0 \leq y \leq 1,\ -\sqrt{y} \leq x \leq \sqrt{y} \} \\[6pt]
D_2 = \{ (x, y) : 1 \leq y \leq 4,\ y - 2 \leq x \leq \sqrt{y} \}
\end{gathered}
$$
In Bezug auf die $x$-Achse haben die Grenzwerte **einen einzigen Ausdruck**, so dass das Doppelintegral mit einem einzigen iterierten Integral berechnet wird. In Bezug auf die $y$-Achse werden zwei benötigt.

::cursore{tipo="sezione-orizzontale" valore=2.5 titolo="Die waagerechten Strecken beginnen unterhalb von $y = 1$ an der Parabel und oberhalb davon an der Geraden."}
:::

:::esempio{titolo="Drei häufig vorkommende Gebiete"}
<div class="figure-affiancate">

::grafico{regione="y<=x; y>=0; x<=2" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 tracce=0 linee="1.3,0 1.3,1.3" punti="1.3,0,pieno;1.3,1.3,pieno" titolo="Eckdreieck $(0, 0)$, $(2, 0)$, $(2, 2)$"}

::grafico{regione="x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 linee="1,-1.732 1,1.732" punti="1,-1.732,pieno;1,1.732,pieno" titolo="Kreis $x^2 + y^2 \leq 4$"}

::grafico{regione="x>=y^2; x<=4" xmin=-1 xmax=6 ymin=-3.5 ymax=3.5 uguale=1 tracce=0 linee="1,1 4,1" punti="1,1,pieno;4,1,pieno" titolo="Gebiet zwischen $x = y^2$ und $x = 4$"}

</div>

- **Dreieck.** Im Vergleich zur Achse $x$: $0 \leq x \leq 2$, $0 \leq y \leq x$. In Bezug auf die $y$-Achse: $0 \leq y \leq 2$, $y \leq x \leq 2$.
- **Segel.** Im Vergleich zur Achse $x$: $-2 \leq x \leq 2$, $-\sqrt{4 - x^2} \leq y \leq \sqrt{4 - x^2}$. In Bezug auf die $y$-Achse: $-2 \leq y \leq 2$, $-\sqrt{4 - y^2} \leq x \leq \sqrt{4 - y^2}$.
- **Region zwischen $x = y^2$ und $x = 4$.** Im Vergleich zur Achse $x$: $0 \leq x \leq 4$, $-\sqrt{x} \leq y \leq \sqrt{x}$. In Bezug auf die $y$-Achse: $-2 \leq y \leq 2$, $y^2 \leq x \leq 4$.
:::

:::osservazione{#regioni-non-normali titolo="Gebiete, die keine Normalbereiche sind"}
Der Kreisring $1 \leq x^2 + y^2 \leq 4$ ist in Bezug auf die $x$-Achse kein Normalbereich, da die vertikale Linie $x = 0$ in zwei Segmenten aufeinander trifft. Auch bei der $y$-Achse ist es durch Symmetrie nicht normal. Eine solche Region teilt sich in mehrere normale Bereiche oder beschreibt sich in Polarkoordinaten.

::grafico{regione="x^2+y^2>=1; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 linee="0,1 0,2;0,-2 0,-1" punti="0,1,pieno;0,2,pieno;0,-1,pieno;0,-2,pieno" titolo="Die Gerade $x = 0$ trifft die Krone in zwei Segmenten"}
:::

:::definizione{#regioni-polari titolo="Kreisscheiben, Kreisringe und Kreissektoren in Polarkoordinaten"}
In **Polarkoordinaten** $x = \rho \cos\theta$, $y = \rho \sin\theta$ ist die Zahl $\rho \geq 0$ der Abstand des Punktes vom Ursprung und $\theta$ der Winkel, den der Punkt mit der positiven $x$-Achse bildet. Wir haben $x^2 + y^2 = \rho^2$, so dass die Regionen, die von Kreisen beschränkt sind, die sich auf den Ursprung konzentrieren und von Strahlen, die vom Ursprung ausgehen, konstante Grenzwerte haben.

| Gebiet | in Polarkoordinaten |
| --- | --- |
| $x^2 + y^2 \leq 4$ | $0 \leq \rho \leq 2,\ \ 0 \leq \theta \leq 2\pi$ |
| $1 \leq x^2 + y^2 \leq 4$ | $1 \leq \rho \leq 2,\ \ 0 \leq \theta \leq 2\pi$ |
| $x^2 + y^2 \leq 4$ mit $y \geq 0$ | $0 \leq \rho \leq 2,\ \ 0 \leq \theta \leq \pi$ |
| $1 \leq x^2 + y^2 \leq 4$ mit $x \geq 0$, $y \geq 0$ | $1 \leq \rho \leq 2,\ \ 0 \leq \theta \leq \dfrac{\pi}{2}$ |
| $x^2 + y^2 \leq 4$ mit $y \geq x$ | $0 \leq \rho \leq 2,\ \ \dfrac{\pi}{4} \leq \theta \leq \dfrac{5\pi}{4}$ |
| $x^2 + y^2 \leq 2x$ | $-\dfrac{\pi}{2} \leq \theta \leq \dfrac{\pi}{2},\ \ 0 \leq \rho \leq 2\cos\theta$ |

In der letzten Reihe wird die Ungleichung $\rho^2 \leq 2\rho\cos\theta$, d.h. $\rho \leq 2\cos\theta$, was $\cos\theta \geq 0$ erfordert. Das Theorem über die Änderung von Variablen, mit dem Faktor $\rho$ im Integral, ist in dem Kapitel über Doppel-und Dreifachintegrale.
:::

## Innere Punkte, Rand und Eckpunkte bei der Extremwertsuche

Bei der Suche nach Maxima und Minima auf einem Menge werden die Kandidaten an den Innenpunkten, an den Randstücken und an den Eckpunkten einzeln gesucht. Die Menge muss daher erkannt und in diese Teile zerlegt werden.

:::definizione{#scomposizione-di-una-regione titolo="Zerlegung eines Gebiets"}
$D$ sei eine Region, die durch ein System von Ungleichungen mit den Symbolen $\leq$ und $\geq$ beschrieben werde, die durch Linien und nicht degenerierte Konika beschränkt seien.

- Die **inneren Punkte** sind diejenigen, an denen alle Ungleichungen mit dem strengen Symbol halten.
- Ein **Grenzporträt** wird erreicht, wenn eine Ungleichung zu einer Gleichheit wird und die anderen bleiben. Es ist ein Bogen einer Kurve, und es wird mit der Gleichung der Kurve und mit dem Intervall geschrieben, über das die freie Variable reicht.
- Die **vertices** sind die Punkte, an denen zwei Stücke aufeinandertreffen, und sie werden durch die Lösung des Systems der beiden Gleichungen gefunden.

Auf jedem Randstück wird die Funktion $f(x, y)$ zur Funktion einer einzelnen Variable, die mit den Methoden der Mathematischen Analyse 1 untersucht werden soll. Die komplette Methode ist im Kapitel über Maxima und Minima.
:::

:::esempio{titolo="Zerlegung dreier Mengen"}
$D$ sei die Region, die von $y \geq x^2$ und $y \leq x + 2$ beschrieben werde.

- Innenaspekte: $x^2 < y < x + 2$.
- Erstes Randstück: der Bogen der Parabel $y = x^2$ mit $-1 \leq x \leq 2$. Auf diesem Stück studieren wir $f(x, x^2)$.
- Zweites Randstück: das Segment $y = x + 2$ mit $-1 \leq x \leq 2$. Auf diesem Stück studieren wir $f(x, x + 2)$.
- Vertices: $A(-1, 1)$ und $B(2, 4)$.

In der Halbdisk $x^2 + y^2 \leq 4$ mit $y \geq 0$ wird der Halbkreis $x = 2\cos t$, $y = 2\sin t$ mit $0 \leq t \leq \pi$ geschrieben, der Durchmesser $y = 0$ mit $-2 \leq x \leq 2$ geschrieben und die Eckpunkte sind $(\pm 2, 0)$. Das Dreieck $x \geq 0$, $y \geq 0$, $x + y \leq 3$ hat drei Seiten und die drei Eckpunkte $(0, 0)$, $(3, 0)$, $(0, 3)$.

<div class="figure-affiancate">

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 punti="-1,1,pieno,A;2,4,pieno,B" titolo="Parabelbogen, Segment und Scheitelpunkt $A$, $B$"}

::grafico{regione="y>=0; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 tracce=0 punti="-2,0,pieno;2,0,pieno" titolo="Halbkreis, Durchmesser und zwei Eckpunkte"}

::grafico{regione="x>=0; y>=0; x+y<=3" xmin=-1 xmax=4 ymin=-1 ymax=4 uguale=1 tracce=0 punti="0,0,pieno;3,0,pieno;0,3,pieno" titolo="Drei Seiten und drei Eckpunkte"}

</div>
:::

:::definizione{#vincolo-di-uguaglianza titolo="Gleichungsnebenbedingung"}
In eingeschränkten Maxima und Minima wird der Satz durch eine Gleichung $g(x, y) = 0$ beschrieben, die **Constraint** genannt wird. Der Satz ist dann die Kurve allein, ohne Innenpunkte, und es wird von den Koeffizienten von $x^2$ und $y^2$ wie die Ränder des Gebietsen erkannt.

Die Beschränkung $x^2 + 4y^2 = 4$, geteilt durch $4$, wird $\dfrac{x^2}{4} + y^2 = 1$. Es ist die Ellipse zentriert auf den Ursprung mit Semi-Achsen $a = 2$ und $b = 1$, die mit $x = 2\cos t$, $y = \sin t$, $0 \leq t \leq 2\pi$ durchquert wird. Die Anerkennung der Kurve ermöglicht es, sie zu parametrisieren und zu wissen, ob sie ein beschränkter Satz ist.

::grafico{regione="x^2+4*y^2=4" xmin=-3 xmax=3 ymin=-2 ymax=2 uguale=1 titolo="Die Bindung $x^2 + 4y^2 = 4$"}
:::

:::definizione{#limitati-e-chiusi titolo="Beschränkte und abgeschlossene Mengen"}
Ein Satz der Ebene ist **limitiert**, wenn es in einem Kreis enthalten ist. Eine Einheit, die von einem System beschrieben wird, in dem nur die Symbole $\leq$, $\geq$, $=$, mit stetigen Funktionen erscheinen, ist **geschlossen**.

| Zusammen | Beschränkt |
| --- | --- |
| Umfang, Ellipse | ja |
| Kreis, Punkte innerhalb einer Ellipse, Kreiskrone | ja |
| studentin, uniform, blasen, blasen | nein |
| Halbebene, Streifen, äußere Punkte eines Umfangs oder einer Ellipse | nein |
| Gebiete, die durch eine Parabel oder eine Hyperbel beschränkt sind | nein |

Bei einem geschlossenen und geschränkten Satz hat eine stetige Funktion ein absolutes Maximum und Minimum, durch das **extreme Werttheorem**. Da der Satz geschlossen und beschränkt ist, garantiert er vor jeder Berechnung, dass das Maximum und das Minimum vorhanden sind. Die Definitionen von offenen, geschlossenen und zusammenhängenden Mengen sind im Kapitel über Funktionen mehrerer Variablen enthalten.
:::
