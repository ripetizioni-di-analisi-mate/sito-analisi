---
titolo: "Trigonometrie und Dreiecksberechnung"
sommario: "Beziehungen zwischen Seiten und Winkeln eines Dreiecks, insbesondere im rechtwinkligen Dreieck, Flächenberechnung mit dem Sinus, Zusammenhang zwischen Sehnenlänge, Umfangswinkel und Kreisradius sowie Sinus- und Kosinussatz. Wir berechnen Dreiecke in allen vier Fällen einschließlich des mehrdeutigen Falls und lösen Aufgaben zu Abständen, Höhen, Kräften und veränderlichen Winkeln."
---

## Bestandteile eines Dreiecks

:::definizione{#elementi-triangolo titolo="Seiten und Winkel eines Dreiecks"}
In einem Dreieck $ABC$ bezeichnen $\alpha$, $\beta$ und $\gamma$ die Winkel an den Eckpunkten $A$, $B$ und $C$. Mit $a$, $b$ und $c$ bezeichnet man die Längen der den jeweiligen Eckpunkten **gegenüberliegenden** Seiten. Die Seite $a = BC$ liegt also dem Winkel $\alpha$ gegenüber, die Seite $b = CA$ dem Winkel $\beta$ und die Seite $c = AB$ dem Winkel $\gamma$. Jeder Winkel wird von den beiden Seiten **eingeschlossen**, die in seinem Scheitelpunkt zusammentreffen. So wird etwa $\alpha$ von $b$ und $c$ eingeschlossen.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.052;6+0.6*cos(t),0+0.6*sin(t),2.423,3.142;2+0.6*cos(t),3.5+0.6*sin(t),-2.09,-0.719" linee="0,0 6,0 2,3.5 0,0" etichette="0.986,0.572,α;4.933,0.401,β;2.189,2.376,γ;-0.412,-0.18,A;6.425,-0.149,B;1.876,3.933,C;4.366,1.91,a;0.622,1.882,b;3.11,-0.385,c" xmin=-1 xmax=7 ymin=-1 ymax=4.5 uguale=1 titolo="Im Dreieck liegt die Seite $a$ dem Eckpunkt $A$ und dem Winkel $\alpha$ gegenüber, die Seite $b$ dem Winkel $\beta$ und die Seite $c$ dem Winkel $\gamma$"}

Die Winkel eines Dreiecks sind positiv und addieren sich zu $180^\circ$, oder $\pi$ Radianten:
$$
\alpha + \beta + \gamma = 180^\circ .
$$
Also bestimmen zwei Ecken den dritten. Wenn $\alpha = 40^\circ$ und $\beta = 65^\circ$, dann $\gamma = 180^\circ - 40^\circ - 65^\circ = 75^\circ$. Bei Problemen auf Dreiecken werden die Winkel oft in Grad gegeben; bei Gleichungen mit einem inkognito Winkel werden Radiante verwendet.
:::

:::teorema{#disuguaglianza-triangolare titolo="Dreiecksungleichung und Ordnung der Seiten"}
In jedem Dreieck ist jede Seite kürzer als die Summe der anderen beiden und länger als ihre Differenz:
$$
|b - c| < a < b + c .
$$
Außerdem auf der größeren Seite wird der größere Winkel, und umgekehrt; in Symbolen, $a > b$ wenn und nur, wenn $\alpha > \beta$.

Die beiden Eigenschaften sind Theoretiker der Euclide-Geometrie der zwei Jahre. Die erste sagt, ob drei positive Zahlen die Maße der Seiten eines Dreiecks sein können. Die Zahlen $4$, $5$, $7$ sind es, weil die Zahlen $7 < 4 + 5$; $2$, $3$, $6$ nicht, weil $6 > 2 + 3$. Die zweite Möglichkeit, herauszufinden, welcher Winkel der größte ist, bevor man es berechnet. Im Seitendreieck $4$, $5$, $7$ ist der größte Winkel der gegenüberliegende Winkel zur Seite $7$.
:::

:::definizione{#risolvere-triangolo titolo="Auflösung eines Dreiecks"}
**Ein Dreieck zu lösen** bedeutet, die Maße aller seiner Seiten und Winkel von den bekannten Maßen zu finden. Nach den Kriterien der Dreieckskongruenz genügen drei Messungen, wenn mindestens eine Seite ist. Drei Winkel bestimmen nur die Form, da ähnliche Dreiecke die gleichen Winkel haben und unterschiedliche Seitenlängen haben können.

Die Trigonometrie liefert die Formeln, die die Seiten an die Trigonometriefunktionen der Winkel binden, und verwandelt damit die Kongruenzkriterien in Berechnungen. Zum Beispiel sagt das erste Kriterium, dass zwei Seiten und der Winkel einschließlich das Dreieck bestimmen; der Kosinussatz gibt die Formel, um die dritte Seite zu berechnen.
:::

## Rechtwinklige Dreiecke

:::richiamo{titolo="Sinus und Kosinus auf dem Einheitskreis"}
$P$ der Punkt auf dem Einheitskreis sein, so dass der Radius $OP$ einen Winkel $x$ mit der positiven horizontalen Achse bildet. Dann gilt
$$
P = (\cos x, \sin x), \qquad \sin^2 x + \cos^2 x = 1, \qquad \tan x = \frac{\sin x}{\cos x} .
$$
:::

::::teorema{#primo-teorema-rettangoli titolo="Erste Theorie über rechtwinklige Dreiecke"}
$ABC$ sei ein Dreieck mit einem rechten Winkel bei $A$, Hypotenuse $a$ und Katheten $b$ und $c$. Die Länge einer Kathete entspricht der Hypotenuse mal der Sinus des Winkels gegenüber diesem Bein, oder die Hypotenuse mal der Kosinus des akuten Winkels neben diesem Bein:
$$
b = a\sin\beta = a\cos\gamma , \qquad c = a\sin\gamma = a\cos\beta .
$$
Dieses Theorem gibt die Kathetenlängen, wenn die Hypotenuse und ein akuter Winkel bekannt sind. Wenn $a = 10$ und $\beta = 30^\circ$, dann $b = 10\sin 30^\circ = 5$ und $c = 10\cos 30^\circ = 5\sqrt{3}$. Das Pythagoreen-Theorem bestätigt das Ergebnis, seit $25 + 75 = 100$.

::grafico{assi=0 curve="2*cos(t),2*sin(t),0,1.5708;0+0.6*cos(t),0+0.6*sin(t),0,0.644" linee="4,0 0,0 4,3 4,0;3.65,0 3.65,0.35 4,0.35" segmenti="1.6,1.2,1.6,0" punti="1.6,1.2,pieno;1.6,0,pieno" etichette="1.081,0.36,β;4.36,-0.27,A;-0.421,-0.158,B;4.25,3.374,C;1.68,1.74,a;4.375,1.64,b;2.9,-0.333,c;1.45,1.5,P;1.6,-0.35,H;0.5,0.95,1" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 titolo="Bogen des Einheitskreises mit Mittelpunkt $B$ und Radius $1$. Der Punkt $P$ hat die Koordinaten $(\cos\beta, \sin\beta)$ und das Dreieck $BHP$ ist dem Dreieck $BAC$ ähnlich"}

:::dimostrazione
Die Idee ist, das Dreieck mit einem ähnlichen Dreieck zu vergleichen, dessen Hypotenuse Länge $1$ hat. Zeichne den Einheitskreis mit seinem Zentrum am Wirbel $B$ und seiner horizontalen Achse entlang des Beins $BA$. Ray $BC$ bildet mit der Achse einen Winkel $\beta$, so dass er den Kreis am Punkt $P = (\cos\beta, \sin\beta)$ durchschneidet. $H$ sei die Projektion von $P$ auf die Bein $BA$. Dann $BP = 1$, $PH = \sin\beta$ und $BH = \cos\beta$.

Dreiecke $BHP$ und $BAC$ haben rechte Winkel bei $H$ bzw. $A$ und teilen Winkel $\beta$, so dass sie ähnlich sind. Entsprechende Seiten ähnlicher Dreiecke sind proportional, so
$$
\frac{CA}{BC} = \frac{PH}{BP} = \frac{\sin\beta}{1} , \qquad \frac{BA}{BC} = \frac{BH}{BP} = \frac{\cos\beta}{1} .
$$
Da $CA = b$, $BA = c$, und $BC = a$ erhalten wir $b = a\sin\beta$ und $c = a\cos\beta$. Die akuten Winkel eines rechtwinkligen Dreiecks ergänzen sich, d.h. $\gamma = 90^\circ - \beta$. Die Identitäten für komplementäre Winkel geben $\sin\gamma = \cos\beta$ und $\cos\gamma = \sin\beta$, aus denen die beiden anderen Gleichheiten folgen.
:::
::::

::::teorema{#secondo-teorema-rettangoli titolo="Zweite Theorie über rechtwinklige Dreiecke"}
$ABC$ sei ein Dreieck mit einem rechten Winkel bei $A$. Die Länge einer Kathete entspricht der Länge des anderen Mals der Tangens des Winkels gegenüber dem ersten Bein oder mal der Kotangens des Winkels neben dem ersten Bein:
$$
b = c\tan\beta = c\cot\gamma , \qquad c = b\tan\gamma = b\cot\beta .
$$
Dieses Theorem verbindet die beiden Katheten, ohne dass sie die Hypotenuse durchmachen. Wenn $c = 12$ und $\beta = 60^\circ$, dann $b = 12\tan 60^\circ = 12\sqrt{3}$; Hypotenuse folgt aus dem ersten Theorem, $a = \dfrac{c}{\cos\beta} = \dfrac{12}{\dfrac{1}{2}} = 24$.

:::dimostrazione
Die Idee ist, die entsprechenden Seiten der beiden Gleichungen in den ersten Satz zu teilen. Da $b = a\sin\beta$ und $c = a\cos\beta$, mit $c \neq 0$ und $\cos\beta \neq 0$ weil $\beta$ ist akut, haben wir
$$
\frac{b}{c} = \frac{a\sin\beta}{a\cos\beta} = \tan\beta .
$$
Also gilt $b = c\tan\beta$. Da $\gamma = 90^\circ - \beta$ haben wir $\tan\beta = \cot\gamma$, was $b = c\cot\gamma$ ergibt. Um die Formeln für $c$ zu erhalten, tauschen Sie $b$ und $c$ aus.
:::
::::

:::teorema{#risoluzione-rettangoli titolo="Auflösung der rechtwinkligen Dreiecke"}
$ABC$ einen rechten Winkel bei $A$ haben lassen. Neben dem rechten Winkel genügen zwei Messungen, wenn mindestens eine Seite ist. Es gibt vier Fälle.

- **Ipotenusa und ein spitzer Winkel.** Der andere Winkel ist der ergänzende, und die Katheten werden mit dem ersten Theorem gewonnen.
- **Eine Kathete und ein akuter Winkel.** Der zweite Satz gibt die andere Kathete und das erste gibt die Hypotenuse, zum Beispiel $a = \dfrac{b}{\sin\beta}$.
- **Zwei Katheten.** Die Voraussetzung wird mit dem Theorem von Pythagora und dem Winkel mit dem zweiten Theorem, $\tan\beta = \dfrac{b}{c}$, von denen $\beta = \arctan\dfrac{b}{c}$.
- **Ipotenusa und ein Kathet.** Der andere Kathet wird mit dem Theorem von Pythagora und dem Winkel mit dem ersten Theorem, $\sin\beta = \dfrac{b}{a}$, von dem $\beta = \arcsin\dfrac{b}{a}$.

In den letzten beiden Fällen wird der Winkel im Allgemeinen mit einem Rechner gefunden. Der Winkel $\beta$ ist akut, also genau der Winkel, der von $\arctan$ oder $\arcsin$ angegeben wird, dessen Werte zwischen $0^\circ$ und $90^\circ$ liegen, wenn das Argument positiv ist.
:::

:::esempio{titolo="Zwei Katheten und hypotenus mit einem Katheten"}
Ein rechtwinkliges Dreieck in $A$ hat Kathete $b = 5$ und $c = 12$. Von dem Pythagoreen-Theorem $a = \sqrt{25 + 144} = 13$. Für das zweite Theorem $\tan\beta = \dfrac{5}{12}$, dann $\beta = \arctan\dfrac{5}{12} \approx 22{,}62^\circ$ und $\gamma = 90^\circ - \beta \approx 67{,}38^\circ$.

Ein weiteres Dreieck mit einem rechten Winkel bei $A$ hat Hypotenuse $a = 10$ und Bein $b = 6$. Von dem Pythagoreen-Theorem $c = \sqrt{100 - 36} = 8$. Für das erste Theorem $\sin\beta = \dfrac{6}{10} = \dfrac{3}{5}$, dann $\beta = \arcsin\dfrac{3}{5} \approx 36{,}87^\circ$ und $\gamma \approx 53{,}13^\circ$.
:::

:::attenzione
Die Formeln $\sin\beta = \dfrac{b}{a}$ und $\cos\beta = \dfrac{c}{a}$ halten nur für * rechte* Dreiecke mit Hypotenuse $a$. Im Dreieck mit den Seiten $a = 7$, $b = 5$ und $c = 8$, das keinen rechten Winkel hat, ist das Verhältnis $\dfrac{c}{a} = \dfrac{8}{7}$ größer als $1$ und kann nicht der Kosinus eines Winkels sein. Für allgemeine Dreiecke verwenden wir das Sinussatz und das Gesetz der Kosinus.
:::

## Flächeninhalt eines Dreiecks

:::richiamo{titolo="Supplementärwinkel"}
Für jeden Winkel $x$ haben wir $\sin(\pi - x) = \sin x$ und $\cos(\pi - x) = -\cos x$.
:::

::::teorema{#area-triangolo titolo="Bereich mit zwei Seiten und Winkel inklusive"}
Die Fläche $S$ eines Dreiecks entspricht der Hälfte des Produkts von zwei Seiten, mal der Sinus ihres eingeschlossenen Winkels:
$$
S = \frac{1}{2}\,ab\sin\gamma = \frac{1}{2}\,bc\sin\alpha = \frac{1}{2}\,ac\sin\beta .
$$
Diese Formel gibt die Fläche ohne eine Höhe zu finden. Wenn $a = 8$, $b = 5$ und $\gamma = 30^\circ$, dann $S = \dfrac{1}{2} \cdot 8 \cdot 5 \cdot \dfrac{1}{2} = 10$. Wenn stattdessen $a = 6$, $b = 4$, und $\gamma = 120^\circ$, dann $S = \dfrac{1}{2} \cdot 6 \cdot 4 \cdot \dfrac{\sqrt{3}}{2} = 6\sqrt{3}$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.052" linee="2,3.5 6,0 0,0 2,3.5;2.3,0 2.3,0.3 2,0.3" segmenti="2,3.5,2,0" etichette="0.986,0.572,γ;1.876,3.933,A;6.425,-0.149,B;-0.412,-0.18,C;3.11,-0.385,a;0.622,1.882,b;4.366,1.91,c;2.3,1.4,h;2,-0.45,H" xmin=-1 xmax=7 ymin=-1 ymax=4.5 uguale=1 titolo="Ist $\gamma$ spitz, liegt der Höhenfußpunkt $H$ auf der Seite $a$ und es gilt $h = b\sin\gamma$"}

::grafico{assi=0 curve="0+0.7*cos(t),0+0.7*sin(t),0,2.159;0+1.2*cos(t),0+1.2*sin(t),2.159,3.142" linee="-3,4.5 7.5,0 0,0 -3,4.5;-2.6,0 -2.6,0.4 -3,0.4" segmenti="-3,4.5,-3,0;-3,0,0,0" etichette="0.52,0.97,γ;-3.35,4.85,A;7.9,-0.15,B;0.1,-0.45,C;3.75,-0.4,a;-2,2,b;2.43,2.66,c;-3.4,2.25,h;-3,-0.45,H;-2.3,0.45,π − γ" xmin=-5 xmax=8.5 ymin=-1.2 ymax=5.5 uguale=1 titolo="Ist $\gamma$ stumpf, liegt der Fußpunkt $H$ auf der Verlängerung von $a$ und es gilt $h = b\sin(\pi - \gamma) = b\sin\gamma$"}

:::dimostrazione
Die Idee ist, die Höhe auf Seite $a$ mit dem ersten rechtwinkligen Dreieckssatz auszudrücken. $h = AH$ ist die Höhe von $A$ bis Gerade $BC$, also $S = \dfrac{1}{2}\,a\,h$.

- Wenn $\gamma$ akut ist, hat Dreieck $AHC$ einen rechten Winkel bei $H$ und Hypotenuse $AC = b$, und sein Winkel bei $C$ ist $\gamma$. Bei dem ersten Satz, $h = b\sin\gamma$.
- Wenn $\gamma$ strittig ist, liegt $H$ auf der Verlängerung der Seite $BC$ jenseits $C$. Dreieck $AHC$ hat einen rechten Winkel bei $H$, und sein Winkel bei $C$ ist der zusätzliche Winkel $\pi - \gamma$. Der erste Satz gibt $h = b\sin(\pi - \gamma)$, und seit $\sin(\pi - \gamma) = \sin\gamma$ erhalten wir wieder $h = b\sin\gamma$.
- Wenn $\gamma$ ein rechter Winkel ist, $H = C$ und $h = b = b\sin 90^\circ$.

In allen Fällen $S = \dfrac{1}{2}\,a\,b\sin\gamma$. Die beiden anderen Formeln folgen in der gleichen Weise mit den Höhen zu $b$ und $c$.
:::
::::

:::esempio{titolo="Parallelogramm und reguläres Hexagon"}
Eine Diagonale teilt ein Parallelogramm in zwei kongruente Dreiecke, die jeweils zwei Seiten haben, die den Seiten des Parallelogramms entsprechen, und den Winkel, der ein Winkel des Parallelogramms ist. Die Fläche des Parallelogramms mit Seiten $p$ und $q$ und mit dem Winkel $\theta$ versehen ist somit doppelt so groß wie die Fläche eines Dreiecks:
$$
S = 2 \cdot \frac{1}{2}\,pq\sin\theta = pq\sin\theta .
$$
Mit $p = 7$, $q = 4$ und $\theta = 45^\circ$ erhalten Sie $S = 28 \cdot \dfrac{\sqrt{2}}{2} = 14\sqrt{2}$.

Ein regulärer Sechseck der Seite $\ell$ teilt sich, indem man das Zentrum mit den Ecken verbindet, in sechs Dreiecke mit zwei Seiten $\ell$ und Winkel $60^\circ$. Seine Fläche ist daher $6 \cdot \dfrac{1}{2}\,\ell^2 \sin 60^\circ = \dfrac{3\sqrt{3}}{2}\,\ell^2$; für $\ell = 2$ beträgt $6\sqrt{3}$.
:::

## Sehnenlänge und Umfangswinkel

:::richiamo{titolo="Umfangswinkel"}
Eingeschriebene Winkel, die den gleichen Bogen abfangen, sind gleich. Ein eingeschriebener Winkel, der einen Halbkreis abschneidet, ist ein rechter Winkel. Gegenüberliegende Winkeln eines Vierecks, die in einen Kreis eingeschrieben sind, sind ergänzende.
:::

::::teorema{#teorema-corda titolo="Sehnenlänge und Umfangswinkel"}
In einem Kreis mit Radius $r$ entspricht die Länge eines Sehnes $AB$ dem Durchmesser mal dem Sinus eines vom Sehne subtestierten Eingeschriebenen Winkels:
$$
AB = 2r\sin\alpha .
$$
Die eingeschriebenen Winkel, die von $AB$ subtested haben ihre Eckpunkte auf einem der beiden Bögen mit Endpunkten $A$ und $B$. Die mit den Eckpunkten auf einem Bogen sind alle gleich $\alpha$, die mit den Eckpunkten auf dem anderen Bogen gleich $180^\circ - \alpha$ und die beiden Werte haben denselben Sinuswert. Zum Beispiel, in einem Umfang von $5$ ein Seil, das von einem Punkt des Umfanges in einem Winkel von $30^\circ$ misst $AB = 10\sin 30^\circ = 5$, während ein Seil, das in einem Winkel von $120^\circ$ misst $10\sin 120^\circ = 5\sqrt{3}$.

::grafico{assi=0 curve="3*cos(t),3*sin(t),0,6.29;-2.598+0.6*cos(t),1.5+0.6*sin(t),-1.571,-0.524;0.776+0.6*cos(t),2.898+0.6*sin(t),-2.225,-1.178" linee="-2.598,-1.5 2.598,-1.5 -2.598,1.5 -2.598,-1.5;-2.298,-1.5 -2.298,-1.2 -2.598,-1.2" segmenti="0.776,2.898,-2.598,-1.5;0.776,2.898,2.598,-1.5" punti="0,0,pieno" etichette="-2.988,-1.725,A;2.988,-1.725,B;-2.988,1.725,A′;0.893,3.332,P;-2.028,0.513,α;0.628,1.768,α;0.25,0.35,O;-1.35,1.1,2r" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="Sehne $AB$ und Durchmesser $BA'$. Die Winkel bei $P$ und $A'$ stehen über dem Bogen $AB$ und sind gleich groß. Das Dreieck $ABA'$ hat bei $A$ einen rechten Winkel"}

:::dimostrazione
Die Idee ist, den Winkel $\alpha$ durch einen gleichen Winkel in einem rechtwinkligen Dreieck zu ersetzen. $P$ sei der Winkelwinkel $\alpha$ und $A'$ sei der Punkt diametral gegenüber $B$, so dass $BA' = 2r$.

- Wenn $\alpha$ akut ist, liegt $A'$ auf dem gleichen Bogen wie $P$. Der Winkel $AA'B$ ist zwar akut, weil er ein spitzer Winkel des Dreiecks $ABA'$ ist, der einen rechten Winkel bei $A$ hat, während die eingeschriebenen Winkel mit Eckpunkten auf dem anderen Bogen zu ihm addieren und daher unauffällig sind. Die Winkel bei $P$ und $A'$ schneiden den gleichen Bogen ab, so dass der Winkel bei $A'$ $\alpha$ entspricht. Dreieck $ABA'$ hat einen rechten Winkel bei $A$, weil der Winkel bei $A$ Halbkreis $BA'$ abschneidet. Mit dem ersten rechtwinkligen Dreieckssatz entspricht Bein $AB$ der Hypotenuse $BA'$ mal dem Sinus des entgegengesetzten Winkels, das heißt $AB = 2r\sin\alpha$.
- Wenn $\alpha$ obtuse ist, liegen $P$ und $A'$ auf verschiedenen Bögen, und $APBA'$ ist ein inschriftspflichtiges Viereck. Die Winkel bei $P$ und $A'$ sind gegenüber, so dass der Winkel bei $A'$ $\pi - \alpha$ entspricht. Wie im vorangegangenen Fall, $AB = 2r\sin(\pi - \alpha) = 2r\sin\alpha$.
- Wenn $\alpha$ ein rechter Winkel ist, hat Sehne $AB$ einen Durchmesser und $AB = 2r = 2r\sin 90^\circ$.
:::
::::

:::osservazione{#angolo-al-centro titolo="Seil und Ecke in der Mitte"}
Der Zentralwinkel, der Bogen $AB$ abschneidet, ist doppelt so groß wie der eingeschriebene Winkel, der denselben Bogen abschneidet. Wenn der Zentralwinkel $\theta$ ist, bei $0 < \theta < \pi$ beträgt die Sehnenlänge $AB = 2r\sin\dfrac{\theta}{2}$. Die gleiche Formel folgt, indem die Höhe der Isoskelen Dreieck $AOB$, die bisekts $\theta$ und der Sehne. In einem Kreis von Radius $4$ hat der Sehne, der einem Zentralwinkel von $90^\circ$ entspricht, die Länge $8\sin 45^\circ = 4\sqrt{2}$, die Seitenlänge des eingeschriebenen Quadrats.
:::

## Sinussatz

::::teorema{#teorema-seni titolo="Sinussatz"}
In jedem Dreieck sind die Seiten proportional zu den Sinuss der entgegengesetzten Winkel, und das konstante Verhältnis entspricht dem Durchmesser $2R$ des Kreises:
$$
\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R .
$$
Wir verwenden dieses Gesetz, wenn eine Seite und ihr gegenüberliegender Winkel bekannt sind, oder wenn zwei Winkel und eine Seite bekannt sind. Wenn $a = 10$, $\alpha = 45^\circ$ und $\beta = 60^\circ$, dann
$$
b = \frac{a\sin\beta}{\sin\alpha} = \frac{10 \cdot \dfrac{\sqrt{3}}{2}}{\dfrac{\sqrt{2}}{2}} = \frac{10\sqrt{3}}{\sqrt{2}} = 5\sqrt{6} , \qquad 2R = \frac{10}{\dfrac{\sqrt{2}}{2}} = 10\sqrt{2} ,
$$
Der Radius des Kreises ist $R = 5\sqrt{2}$.

:::dimostrazione
Die Idee ist, jede Seite als Sehne des Kreises zu betrachten. $R$ sei der Radius des Kreises durch $A$, $B$ und $C$. Seite $a = BC$ ist eine Sehne dieses Kreises, und Winkel $\alpha$ hat seinen Vertex $A$ auf dem Kreis und wird durch die Sehne $BC$ subtested. Durch das Sehnenlängentheorem, $a = 2R\sin\alpha$. Da $0 < \alpha < \pi$ haben wir $\sin\alpha > 0$, so dass wir teilen können, um $\dfrac{a}{\sin\alpha} = 2R$ zu erhalten. Die Anwendung der gleichen Argumentation auf Sehnen $CA$ und $AB$ ergibt $\dfrac{b}{\sin\beta} = 2R$ und $\dfrac{c}{\sin\gamma} = 2R$.
:::
::::

:::esempio{titolo="Eine Seite und zwei Winkel"}
Im Dreieck mit $a = 10$, $\alpha = 45^\circ$ und $\beta = 60^\circ$ beträgt der dritte Winkel $\gamma = 180^\circ - 45^\circ - 60^\circ = 75^\circ$. Der Wert $\sin 75^\circ = \dfrac{\sqrt{6} + \sqrt{2}}{4}$ folgt aus dem Additionstheorem, wie im Kapitel über trigonometrische Formeln gezeigt wurde. Nach dem Sinussatz gilt
$$
c = \frac{a\sin\gamma}{\sin\alpha} = 10 \cdot \frac{\sqrt{6} + \sqrt{2}}{4} \cdot \frac{2}{\sqrt{2}} = 5\left( \sqrt{3} + 1 \right) \approx 13{,}66 .
$$
Die längste Seite ist $c$, gegenüber dem größten Winkel $\gamma$, wie von der Anordnung der Seiten erwartet.
:::

:::teorema{#raggio-circoscritto titolo="Radius des begrenzten Umfangs"}
Der Radius $R$ des Kreises eines Dreiecks von Fläche $S$ ist
$$
R = \frac{a}{2\sin\alpha} = \frac{abc}{4S} .
$$
Die erste Formel ist das Sinussatz. Um die zweite zu erhalten, ersetzen $\sin\gamma = \dfrac{c}{2R}$ in die Fläche Formel, um $S = \dfrac{1}{2}\,ab \cdot \dfrac{c}{2R} = \dfrac{abc}{4R}$ zu erhalten, dann für $R$ lösen. Für das rechtwinklige Dreieck mit den Seiten $6$, $8$ und $10$ ist die Fläche $24$, also $R = \dfrac{6 \cdot 8 \cdot 10}{4 \cdot 24} = 5$. Dieses Ergebnis ist die Hälfte der Hypotenuse, weil die Hypotenuse eines rechtwinkligen Dreiecks einen Durchmesser seines Kreisumkreises hat.
:::

## Kosinussatz

:::richiamo{titolo="Abstand zwischen zwei Punkten"}
Der Abstand zwischen den Punkten $P(x_1, y_1)$ und $Q(x_2, y_2)$ in der Koordinatenebene ist
$$
PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} .
$$
:::

::::teorema{#teorema-coseno titolo="Kosinussatz"}
In jedem Dreieck entspricht das Quadrat einer Seite der Summe der Quadrate der beiden anderen Seiten minus dem doppelten Produkt mal dem Kosinus des enthaltenen Winkels:
$$
a^2 = b^2 + c^2 - 2bc\cos\alpha , \qquad b^2 = a^2 + c^2 - 2ac\cos\beta , \qquad c^2 = a^2 + b^2 - 2ab\cos\gamma .
$$
Das Theorem heißt auch **Carnot-Theorem**. Wir benutzen sie, um die dritte Seite zu finden, wenn zwei Seiten und der enthaltene Winkel bekannt sind, und um einen Winkel zu finden, wenn alle drei Seiten bekannt sind. Wenn $b = 5$, $c = 8$ und $\alpha = 60^\circ$, dann
$$
a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49 ,
$$
$a = 7$.

::grafico{curve="0+0.6*cos(t),0+0.6*sin(t),0,1.047" linee="0,0 6,0 2,3.464 0,0" segmenti="2,3.464,2,0" punti="0,0,pieno,A;6,0,pieno,B;2,3.464,pieno,C" etichette="0.987,0.57,α;4.367,1.891,a;0.622,1.863,b;4.6,0.3,c" xmin=-1 xmax=7 ymin=-1 ymax=5 uguale=1 titolo="Liegt $A$ im Ursprung und $B$ auf der $x$-Achse, so hat der Eckpunkt $C$ die Koordinaten $(b\cos\alpha, b\sin\alpha)$"}

:::dimostrazione
Die Idee ist, das Dreieck in die kartesische Ebene zu setzen und die Seite $a$ als Abstand zwischen zwei Ecken zu berechnen. Die Referenz wird mit $A$ im Ursprung und $B$ auf der positiven Halbachse der Axt, dann $A = (0, 0)$ und $B = (c, 0)$ gewählt. Die Seite $AC$ ist $b$ lang und bildet den Winkel $\alpha$ mit der positiven Halbachse der Abszisse; für die Definition Sinus und Kosinus hat der Gipfel $C$ $(b\cos\alpha, b\sin\alpha)$ koordiniert, auch wenn $\alpha$ stumpf ist. Für die Formel der Entfernung
$$
\begin{aligned}
a^2 = BC^2 &= (b\cos\alpha - c)^2 + (b\sin\alpha)^2 \\[6pt]
&= b^2\cos^2\alpha - 2bc\cos\alpha + c^2 + b^2\sin^2\alpha \\[6pt]
&= b^2\left( \cos^2\alpha + \sin^2\alpha \right) + c^2 - 2bc\cos\alpha \\[6pt]
&= b^2 + c^2 - 2bc\cos\alpha ,
\end{aligned}
$$
wo der letzte Schritt die grundlegende Identität $\cos^2\alpha + \sin^2\alpha = 1$ verwendet. Die anderen beiden Formeln folgen, indem sie Vertex $B$ oder Vertex $C$ an den Ursprung setzen.
:::
::::

:::teorema{#coseno-di-un-angolo titolo="Winkel eines Dreiecks, das auf drei Seiten angegeben ist"}
Das Kosinussatz für den Kosinus gibt
$$
\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} ,
$$
mit analogen Formeln für $\beta$ und $\gamma$. Da $0 < \alpha < \pi$ bestimmt der Wert $\cos\alpha$ einen einzigartigen Winkel, $\alpha = \arccos\dfrac{b^2 + c^2 - a^2}{2bc}$. Das Vorzeichen des Zählers identifiziert auch die Art des Winkels:

- $\alpha$ ist akute, wenn und nur, wenn $a^2 < b^2 + c^2$.
- $\alpha$ ist ein rechter Winkel, wenn und nur wenn $a^2 = b^2 + c^2$.
- $\alpha$ ist nur dann unangebracht, wenn und nur wenn $a^2 > b^2 + c^2$.

Mit $\alpha = 90^\circ$ hat man $\cos\alpha = 0$ und der Kosinussatz wird zum Theorem von Pythagoras; deshalb wird der Kosinussatz als eine Verallgemeinerung des Theorem von Pythagoras betrachtet. Im Seitendreieck $4$, $5$, $7$ erfüllt die größere Seite $49 > 16 + 25$, so dass der gegenüberliegende Winkel stumpf ist und $\arccos\left( -\dfrac{1}{5} \right) \approx 101{,}54^\circ$ wert ist.
:::

:::attenzione
Ein stumpfer Winkel und seine Ergänzung haben denselben Sinuswert, so dass das Sinussatz allein kann nicht unterscheiden, einen akuten Winkel von einem stumpfer. In einem Dreieck mit Seiten $a = 3$, $b = 5$, und $c = 7$, das Gesetz der Kosinus gibt $\cos\gamma = \dfrac{9 + 25 - 49}{30} = -\dfrac{1}{2}$, so $\gamma = 120^\circ$. Das Sinussatz gibt $\sin\gamma = \dfrac{\sqrt{3}}{2}$, und der Rechner ergibt $\arcsin\dfrac{\sqrt{3}}{2} = 60^\circ$, was der falsche Winkel ist. Aus diesem Grund verwenden wir der Kosinusgesetz, um den Winkel gegenüber der längsten Seite zu finden.
:::

## Berechnung beliebiger Dreiecke

:::teorema{#quattro-casi titolo="Die vier Fälle der Auflösung"}
Ein Dreieck, das sich durch drei Elemente, von denen mindestens eines eine Seite ist, löst. Es gibt vier Fälle, die jeweils mit einem entsprechenden Theorem.

- **Eine Seite und zwei Ecken.** Der dritte Winkel ist $180^\circ$ abzüglich der Summe der beiden anderen; die anderen Seiten werden mit dem Sinuswertetheorem gewonnen.
- **Zwei Seiten und der Winkel enthalten.** Die dritte Seite wird mit dem Kosinussatz gewonnen; dann wird mit dem Kosinussatz der gegenüberliegende Winkel zur größeren Seite und der dritte Winkel für den Unterschied berechnet.
- **Drei Seiten.** Es gibt ein Dreieck, wenn und nur, wenn die dreieckige Ungleichung wert ist. Verwenden Sie das Kosinussatz, um zwei Winkel und Subtraktion zu finden, um den dritten zu finden.
- **Zwei Seiten und der Gegenwinkel einer dieser Seiten.** Aus dem Sinussatz ergibt sich der Sinus eines zweiten Winkels. Je nach den gegebenen Werten gibt es kein, ein oder zwei Dreiecke. Dies ist der **mehrdeutige Fall**.

In den ersten drei Fällen, wenn ein Dreieck existiert, ist es einzigartig, in Übereinstimmung mit den Übereinstimmungskriterien.
:::

:::esempio{titolo="Zwei Seiten und der Winkel einschließlich"}
Das Dreieck wird mit $b = 5$, $c = 8$ und $\alpha = 60^\circ$ gelöst. Für der Kosinus-Theorem $a = 7$. Die längste Seite ist $c$, so dass wir $\gamma$ zuerst finden:
$$
\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab} = \frac{49 + 25 - 64}{70} = \frac{1}{7} , \qquad \gamma = \arccos\frac{1}{7} \approx 81{,}79^\circ .
$$
Der dritte Winkel ist $\beta = 180^\circ - 60^\circ - \gamma \approx 38{,}21^\circ$. Kontrolle, $\cos\beta = \dfrac{a^2 + c^2 - b^2}{2ac} = \dfrac{88}{112} = \dfrac{11}{14}$, und $\arccos\dfrac{11}{14} \approx 38{,}21^\circ$.
:::

:::esempio{titolo="Drei Seiten"}
Wir lösen das Dreieck mit $a = 3$, $b = 5$, und $c = 7$. Die Dreiecksungleichung hält weil $7 < 3 + 5$. Der Winkel gegenüber der längsten Seite ist $\gamma = 120^\circ$, wie wir nach dem Kosinussatz gefunden haben. Für Winkel $\alpha$ haben wir
$$
\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} = \frac{25 + 49 - 9}{70} = \frac{13}{14} , \qquad \alpha \approx 21{,}79^\circ ,
$$
$\beta = 180^\circ - 120^\circ - \alpha \approx 38{,}21^\circ$.
:::

::::teorema{#caso-ambiguo titolo="Mehrdeutiger Fall"}
Angenommen, die Seiten $a$ und $b$ und Winkel $\alpha$, gegenüber $a$, sind bekannt. $h = b\sin\alpha$ sei der Abstand vom Scheitelpunkt $C$ zur Geraden, die Seite $c$ enthält.

- Wenn $\alpha$ akuten ist:
  - wenn $a < h$ kein Dreieck existiert.
  - wenn $a = h$ genau ein Dreieck existiert, mit einem rechten Winkel bei $B$.
  - wenn $h < a < b$, zwei Dreiecke existieren.
  - wenn $a \geq b$ genau ein Dreieck existiert.
- Wenn $\alpha$ ein rechter oder stumpfer Winkel ist, existiert ein Dreieck, wenn und nur wenn $a > b$, und in diesem Fall ist es einzigartig.

Das Sinuswertetheorem gibt $\sin\beta = \dfrac{b\sin\alpha}{a} = \dfrac{h}{a}$. Wenn es zwei Dreiecke gibt, sind die beiden Werte von $\beta$ der akute Winkel $\beta_1 = \arcsin\dfrac{h}{a}$ und dessen Ergänzung $\beta_2 = 180^\circ - \beta_1$.

::grafico{assi=0 curve="3.464+2.5*cos(t),2+2.5*sin(t),-2.564,-0.577;0+0.8*cos(t),0+0.8*sin(t),0,0.524" linee="0,0 3.464,2 1.964,0;3.464,2 4.964,0;0,0 5.6,0" segmenti="3.464,2,3.464,0" punti="1.964,0,pieno;4.964,0,pieno" etichette="1.391,0.373,α;-0.3,-0.3,A;3.464,2.35,C;1.964,-0.4,B₁;4.964,-0.4,B₂;1.432,1.3,b;3.714,1,h;2.364,1.1,a;4.564,1.1,a" xmin=-1 xmax=6 ymin=-1 ymax=3 uguale=1 titolo="Für $\alpha = 30^\circ$, $b = 8$ und $a = 5$ schneidet der Kreisbogen mit Mittelpunkt $C$ und Radius $a$ die Halbgerade mit Anfangspunkt $A$ zweimal, weil $h = 4 < a < b$ gilt"}

:::dimostrazione
Die Idee ist, das Dreieck mit Zeile und Kompass zu bauen. Der Winkel $\alpha$ mit dem Gipfel $A$ und auf einer seiner Seiten der Punkt $C$ mit $AC = b$. Der Gipfel $B$ liegt auf der anderen Seite des Winkels, das ist ein Halb gerader Ursprung $A$, und ist $a$ von $C$ entfernt, so ist $B$ ein Punkt, wo der Umfang der Mitte $C$ und Radius $a$ schneidet dieses Halb gerade. Die Gerade, die das Halb gerade ist $h = b\sin\alpha$ von $C$, für der erste Satz über rechtwinklige Dreiecke.

Es sei $\alpha$ Sehr häufig: Für $a < h$ trifft der Umfang nicht auf die Gerade. Für $a = h$ ist der Umfang tangential zur Gerade im Fuß $H$ der senkrechten, die auf der Halb geraden steht, weil $\alpha$ scharf ist. Für $a > h$ schneidet der Umfang die Gerade in zwei, symmetrische Punkte, verglichen mit $H$. Beide liegen auf der Halbebene, mit $B \neq A$, wenn und nur, wenn der Radius $a$ weniger als $CA = b$ ist, für $a \geq b$ ist einer der beiden Punkte auf der Verlängerung der Halbebene über $A$ oder entspricht $A$ und bleibt ein Dreieck.

Angenommen $\alpha$ ist richtig oder unsinnig. Dann ist der Winkel bei $B$ akut und kleiner als $\alpha$, so dass die Anordnung der Seiten $a > b$ erfordert. Wenn $a > b$, der Kreis die Gerade an zwei Punkten auf gegenüberliegenden Seiten von $A$ schneidet und genau einer von ihnen auf dem Strahl liegt.
:::
::::

:::esempio{titolo="Ein Fall mit zwei Dreiecken"}
Lass $\alpha = 30^\circ$, $b = 8$, $a = 5$. Der Abstand beträgt $h = 8\sin 30^\circ = 4$ und $4 < 5 < 8$, also gibt es zwei Dreiecke. Das Sinussatz gibt
$$
\sin\beta = \frac{8 \cdot \dfrac{1}{2}}{5} = \frac{4}{5} , \qquad \beta_1 = \arcsin\frac{4}{5} \approx 53{,}13^\circ , \qquad \beta_2 \approx 126{,}87^\circ .
$$
Das Gesetz der Kosinus gibt die dritte Seite durch eine quadratische Gleichung in $c$:
$$
25 = 64 + c^2 - 2 \cdot 8 \cdot c \cdot \frac{\sqrt{3}}{2} \quad \Longrightarrow \quad c^2 - 8\sqrt{3}\,c + 39 = 0 \quad \Longrightarrow \quad c = 4\sqrt{3} \pm 3 .
$$
Beide Lösungen sind positiv und entsprechen den beiden Dreiecken. Das Dreieck $AB_2C$, mit $c = 4\sqrt{3} + 3 \approx 9{,}93$, hat den scharfen Winkel $\beta_1$; das Dreieck $AB_1C$, mit $c = 4\sqrt{3} - 3 \approx 3{,}93$, hat den schrägen Winkel $\beta_2$.
:::

## Abstände und Höhen

:::definizione{#angolo-elevazione titolo="Höhenwinkel und Tiefenwinkel"}
Ein Beobachter sieht einen Punkt $T$ an. Der **Höhewinkel**ist der Winkel, den die Sicht in Richtung $T$ mit der horizontalen Ebene bildet, wenn $T$ höher liegt als der Beobachter; wenn $T$ niedriger liegt, wird der gleiche Winkel**Depressionswinkel** genannt. Diese Winkel werden mit einem Theolithen gemessen und ermöglichen es, Höhen und Entfernungen zu berechnen, die nicht direkt gemessen werden.

Wenn der Fuß eines Baumes $30\,\mathrm{m}$ vom Beobachter entfernt ist, auf einem horizontalen Boden, und der Gipfel mit einem Winkel von $40^\circ$, die Höhe des Baumes über dem Niveau des Auges ist der Kathete gegenüber dem Winkel. Für der zweite Satz über rechtwinklige Dreiecke gibt es also $h = 30\tan 40^\circ \approx 25{,}17\,\mathrm{m}$.
:::

:::esempio{#altezza-torre titolo="Höhe eines Turms mit unzugänglichem Fuß"}
Der Fuß $O$ eines Turms ist nicht zu erreichen. Von einem Punkt aus $A$ die Spitze $T$ Sie sehen mit einem Winkel der Höhe von $30^\circ$; nähert sich der $20\,\mathrm{m}$ entlang der Geraden $AO$, bis zum Punkt $B$, und von hier aus ist der Winkel der Höhe $60^\circ$. Der Boden ist horizontal, und die Messungen gelten als auf dem Boden gemessen.

::grafico{assi=0 curve="0+1*cos(t),0+1*sin(t),0,0.524;4+0.6*cos(t),0+0.6*sin(t),0,1.047" linee="0,0 6,0 6,3.464;0,0 6,3.464;4,0 6,3.464;5.7,0 5.7,0.3 6,0.3" etichette="1.642,0.44,30°;4.987,0.57,60°;-0.3,-0.35,A;4,-0.4,B;6.3,-0.35,O;6.3,3.6,T;2,-0.45,20 m;5,-0.45,d;6.35,1.7,h" xmin=-1 xmax=7.5 ymin=-1 ymax=4.2 uguale=1 titolo="Höhenwinkel zur Turmspitze $T$ von $A$ und $B$ aus gemessen, wobei $AB = 20\,\mathrm{m}$ gilt"}

$h = OT$ sei die Höhe, und $d = BO$. Das zweite rechts-Dreieck-Theorem auf Dreiecke $BOT$ und $AOT$ anwenden, beide mit einem rechten Winkel bei $O$, ergibt
$$
h = d\tan 60^\circ = \sqrt{3}\,d , \qquad h = (d + 20)\tan 30^\circ = \frac{d + 20}{\sqrt{3}} .
$$
Die beiden Ausdrücke geben die gleiche Höhe, also $\sqrt{3}\,d = \dfrac{d + 20}{\sqrt{3}}$, das heißt $3d = d + 20$. Daraus folgt, dass $d = 10\,\mathrm{m}$ und $h = 10\sqrt{3}\,\mathrm{m} \approx 17{,}32\,\mathrm{m}$.

Das gleiche Ergebnis ergibt sich aus dem Sinussatz im Dreieck $ABT$. Der Winkel bei $B$ entspricht $180^\circ - 60^\circ = 120^\circ$, also der Winkel bei $T$ $180^\circ - 30^\circ - 120^\circ = 30^\circ$ und das Dreieck ist Isoskelen bei $BT = AB = 20\,\mathrm{m}$. Dann $h = BT\sin 60^\circ = 10\sqrt{3}\,\mathrm{m}$.
:::

:::esempio{#distanza-inaccessibile titolo="Entfernung eines Punktes am anderen Ufer eines Flusses"}
Von einem Ufer eines Flusses wollen wir die Entfernung zu einem Punkt $P$ auf dem gegenüberliegenden Ufer finden. Auf der nahe gelegenen Bank, stellen Sie eine Basislinie $AB = 100\,\mathrm{m}$ und messen die Winkel $\widehat{PAB} = 75^\circ$ und $\widehat{PBA} = 45^\circ$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.309;5+0.6*cos(t),0+0.6*sin(t),2.356,3.142;1.057+0.6*cos(t),3.943+0.6*sin(t),-1.833,-0.785" linee="0,0 5,0 1.057,3.943 0,0" segmenti="-1,1.6,6,1.6;-1,2.8,6,2.8" etichette="0.904,0.694,75°;3.947,0.436,45°;1.352,2.842,60°;-0.377,-0.246,A;5.412,-0.182,B;0.902,4.366,P;2.637,-0.376,100 m;5.2,2.2,Fluss" xmin=-1 xmax=6.5 ymin=-1 ymax=5 uguale=1 titolo="Von der Basis $AB$ aus misst man die Winkel zum Punkt $P$ am anderen Ufer. Der dritte Winkel beträgt $180^\circ - 75^\circ - 45^\circ = 60^\circ$"}

Der Winkel bei $P$ ist $180^\circ - 75^\circ - 45^\circ = 60^\circ$. Dies ist der erste Fall für die Lösung eines Dreiecks, eine Seite und zwei Winkel, so dass wir das Sinussatz anwenden:
$$
AP = \frac{AB\sin 45^\circ}{\sin 60^\circ} = 100 \cdot \frac{\sqrt{2}}{2} \cdot \frac{2}{\sqrt{3}} = \frac{100\sqrt{6}}{3} \approx 81{,}65\,\mathrm{m} .
$$
Der Abstand von $P$ zur Geraden $AB$ ist der Kathete gegenüber dem Winkel von $75^\circ$ im Rechteck, das $AP$ hypotenus hat, und beträgt $AP\sin 75^\circ \approx 78{,}87\,\mathrm{m}$.
:::

## Kräfte und schiefe Ebene

:::definizione{#componenti-forza titolo="Komponenten einer Kraft"}
Eine Kraft von $\vec F$ mit einer Stärke von $F$, die den Winkel $\theta$ mit der Achse $x$ bildet, ist die Summe aus zwei direkten Potenzen wie den Achsen, die so genannten **Komponenten**. Die Komponenten sind die Katheten des rechtwinkligen Dreiecks, dessen Hypotenuse die Potenz darstellt, also durch das erste rechtwinklige Dreieckssatz,
$$
F_x = F\cos\theta , \qquad F_y = F\sin\theta .
$$
Ein Gehäuse wird mit einem Seil gezogen, das mit einer $50\,\mathrm{N}$-Kippkraft von $30^\circ$ auf die Horizontale zieht. Die horizontale Komponente, die die Kiste bewegt, ist $F_x = 50\cos 30^\circ = 25\sqrt{3}\,\mathrm{N} \approx 43{,}3\,\mathrm{N}$; die vertikale Komponente, die teilweise die Kiste hebt, ist $F_y = 50\sin 30^\circ = 25\,\mathrm{N}$.
:::

:::esempio{#piano-inclinato titolo="Körper auf einer geneigten Ebene"}
Ein $m = 10\,\mathrm{kg}$-Massenkörper wird auf einer geneigten Ebene von $\alpha = 30^\circ$, ohne Reibung, aufgestellt. Das Gewicht hat eine Stärke von $P = mg = 10 \cdot 9{,}8 = 98\,\mathrm{N}$ und ist nach unten gerichtet. Das Gewicht wird auf der Ebene und senkrecht zur Ebene zerlegt. Der Winkel zwischen dem Gewicht und dem senkrechten Teil ist gleich $\alpha$, denn die beiden Winkel haben die Seiten senkrecht; daher für das erste Theorem auf den rechtwinkligen Dreiecken,
$$
P_\parallel = P\sin\alpha = 98 \cdot \frac{1}{2} = 49\,\mathrm{N} , \qquad P_\perp = P\cos\alpha = 98 \cdot \frac{\sqrt{3}}{2} = 49\sqrt{3}\,\mathrm{N} \approx 84{,}9\,\mathrm{N} .
$$

::grafico{assi=0 curve="0+1*cos(t),0+1*sin(t),0,0.524;3.325+0.7*cos(t),2.324+0.7*sin(t),-1.571,-1.047" poligoni="0,0 6,0 6,3.464;3.197,1.846 3.803,2.196 3.453,2.802 2.847,2.452" segmenti="2.459,1.824,3.325,0.324;4.191,0.824,3.325,0.324" vettori="3.325,2.324,3.325,0.324,P;3.325,2.324,2.459,1.824,P∥;3.325,2.324,4.191,0.824,P⊥" etichette="1.545,0.414,α;3.615,1.242,α" xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4 uguale=1 titolo="Auf der um $\alpha$ geneigten Ebene zerlegt man die Gewichtskraft $\vec P$ in $P_\parallel = P\sin\alpha$ parallel zur Ebene und $P_\perp = P\cos\alpha$ senkrecht zur Ebene"}

Die normale Kraft, die von der Ebene ausgeübt wird, gleicht die senkrechte Komponente aus. Daher ist eine Potenz von $49\,\mathrm{N}$, die die Ebene parallel zur Oberfläche aufrichtet, notwendig, um das Objekt in Ruhe zu halten.
:::

:::teorema{#risultante-due-forze titolo="Zwei Potenzen"}
$\vec F_1$ und $\vec F_2$ seien zwei Potenzen, die am gleichen Punkt wirken, mit den Magnituden $F_1$ und $F_2$ und einem Winkel $\theta$. Die Größenordnung ihres Ergebnises $\vec R = \vec F_1 + \vec F_2$ ist
$$
R^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\theta .
$$
$\vec R$ ist die Diagonale des Parallelogramms, das durch die beiden Potenzen gebildet wird. Diese Diagonale teilt das Parallelogramm in zwei Dreiecke mit Seiten $F_1$, $F_2$ und $R$, in denen der Winkel gegenüber $R$ $\pi - \theta$ ist. Nach dem Gesetz der Kosinus, $R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos(\pi - \theta)$, und seit $\cos(\pi - \theta) = -\cos\theta$, folgt die Formel.

::grafico{assi=0 curve="0+0.7*cos(t),0+0.7*sin(t),0,1.047;3+0.5*cos(t),0+0.5*sin(t),1.047,3.142" segmenti="3,0,5.5,4.33;2.5,4.33,5.5,4.33" vettori="0,0,3,0,F₁;0,0,2.5,4.33,F₂;0,0,5.5,4.33,R" etichette="1.031,0.595,θ;2.35,1.126,π − θ" xmin=-0.5 xmax=6.5 ymin=-1 ymax=5 uguale=1 titolo="Die Resultierende $\vec R$ ist die Diagonale des von $\vec F_1$ und $\vec F_2$ aufgespannten Parallelogramms. Im Dreieck mit Seiten $F_1$, $F_2$, $R$ beträgt der Winkel gegenüber $R$ genau $\pi - \theta$"}

Mit $F_1 = 3\,\mathrm{N}$, $F_2 = 5\,\mathrm{N}$ und $\theta = 60^\circ$ ist es $R^2 = 9 + 25 + 15 = 49$, also $R = 7\,\mathrm{N}$. Der Winkel $\varphi$ zwischen $\vec R$ und $\vec F_1$ wird mit dem Sinuswertetheorem im gleichen Dreieck gewonnen, das $\sin\varphi = \dfrac{F_2\sin(\pi - \theta)}{R} = \dfrac{5\sqrt{3}}{14}$ gibt, von dem $\varphi \approx 38{,}21^\circ$. Der Winkel $\varphi$ ist scharf, weil das Dreieck bereits den finsteren Winkel $\pi - \theta$ hat.
:::

## Aufgaben mit einem veränderlichen Winkel

:::definizione{#problemi-angolo-variabile titolo="Aufgaben mit einem veränderlichen Winkel"}
In vielen Geometrieproblemen hängt die Figur von einem Winkel ab, der variieren kann, und die Frage fragt nach den Werten dieses Winkels, für den eine Menge einen bestimmten Wert nimmt. Es gibt vier Schritte.

- Wählen Sie einen Winkel $x$ in Radianten, wie das Unbekannte und notieren Sie die geometrischen **Restriktionen**, das heißt, das Intervall von Werten von $x$, für die die Figur existiert.
- Die benötigten Längen in der $x$ mit den Theoremen für Dreiecke.
- Schreiben Sie die Bedingung in das Problem als trigonometrische Gleichung in $x$.
- Lösen Sie die Gleichung wie im Kapitel über trigonometrische Gleichungen und behalten Sie nur die Lösungen, die die Einschränkungen erfüllen.

Zum Beispiel hat ein Dreieck zwei Seiten von Länge $6$ und $10$ und der Winkel einschließlich $x$ mit $0 < x < \pi$. Seine Fläche ist $S(x) = \dfrac{1}{2} \cdot 6 \cdot 10\sin x = 30\sin x$. Die Fläche ist $15$, wenn $\sin x = \dfrac{1}{2}$, d. h. $x = \dfrac{\pi}{6}$ oder $x = \dfrac{5\pi}{6}$; beide Werte erfüllen die Einschränkungen. Da $\sin x \leq 1$, die maximale Fläche $30$, und es $x = \dfrac{\pi}{2}$ ist.
:::

:::esempio{#triangolo-semicirconferenza titolo="Einem Halbkreis einbeschriebenes Dreieck"}
Eine Halbkreis hat einen Durchmesser von $AB = 2r$. Wir suchen der Punkt $P$ auf dem Halbkreis, sodass $AP + PB = (1 + \sqrt{3})\,r$. Es stellt sich $x = \widehat{PAB}$. Der Punkt $P$ unterscheidet sich von $A$ und $B$, so dass die Beschränkungen $0 < x < \dfrac{\pi}{2}$ sind.

::grafico{assi=0 curve="3*cos(t),3*sin(t),0,3.1416;-3+0.8*cos(t),0+0.8*sin(t),0,0.524" linee="-3,0 3,0 1.5,2.598 -3,0;1.197,2.423 1.372,2.12 1.675,2.295" punti="0,0,pieno" etichette="-1.532,0.393,x;-3.437,-0.108,A;3.425,-0.147,B;1.725,2.988,P;0,-0.4,O;-1.4,1.9,2r cos x;2.95,1.6,2r sin x" xmin=-4 xmax=4 ymin=-1 ymax=4 uguale=1 titolo="Das dem Halbkreis einbeschriebene Dreieck $ABP$ hat bei $P$ einen rechten Winkel. Es gilt $AP = 2r\cos x$ und $BP = 2r\sin x$"}

Dreieck $ABP$ hat einen rechten Winkel bei $P$, weil der Winkel bei $P$ einen Halbkreis abschneidet. Nach dem ersten Satz über rechtwinklige Dreiecke, $AP = 2r\cos x$ und $PB = 2r\sin x$. Die Bedingung wird
$$
2r\cos x + 2r\sin x = (1 + \sqrt{3})\,r \quad \Longrightarrow \quad \sin x + \cos x = \frac{1 + \sqrt{3}}{2} .
$$
Dies ist eine lineare Gleichung in Sinus und Kosinus. Die Hilfswinkelmethode ergibt $\sin x + \cos x = \sqrt{2}\sin\left( x + \dfrac{\pi}{4} \right)$, also
$$
\sin\left( x + \frac{\pi}{4} \right) = \frac{1 + \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{2} + \sqrt{6}}{4} = \sin\frac{5\pi}{12} .
$$
In den Einschränkungen liegt der Winkel $x + \dfrac{\pi}{4}$ zwischen $\dfrac{\pi}{4}$ und $\dfrac{3\pi}{4}$, so dass die Lösungen $x + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$ und $x + \dfrac{\pi}{4} = \pi - \dfrac{5\pi}{12} = \dfrac{7\pi}{12}$, d.h. $x = \dfrac{\pi}{6}$ und $x = \dfrac{\pi}{3}$. Beide sind akzeptabel. Für $x = \dfrac{\pi}{6}$ beträgt es $AP = \sqrt{3}\,r$ und $PB = r$; für $x = \dfrac{\pi}{3}$ werden die beiden Werte ausgetauscht. Die beiden Positionen von $P$ sind daher symmetrisch zur Achse des Durchmessers $AB$.
:::
