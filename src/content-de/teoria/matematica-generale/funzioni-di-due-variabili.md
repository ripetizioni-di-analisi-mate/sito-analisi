---
titolo: "Funktionen zweier Variablen"
sommario: "Punkte und Mengen in der Ebene, Definitionsbereich und Niveaulinien bei zwei Variablen, partielle Ableitungen, Gradient, Tangentialebene und Differential sowie Anwendungen auf Produktion, Nutzen und Skalenerträge."
---

## Die Ebene ℝ², Umgebungen und Mengen

:::definizione{#piano-r2 titolo="Die Ebene ℝ²"}
Die Menge $\mathbb{R}^2$ besteht aus allen **geordneten Paaren** $(x, y)$ reeller Zahlen. Legt man in der Ebene ein rechtwinkliges kartesisches Koordinatensystem fest, so entspricht jedem Paar genau ein Punkt $P = (x, y)$ und umgekehrt. Daher kann man $\mathbb{R}^2$ mit der Ebene identifizieren. Da das Paar *geordnet* ist, sind $(1, 3)$ und $(3, 1)$ verschiedene Punkte. Eine Funktion zweier Variablen ordnet jedem Punkt eines Gebiets in der Ebene eine Zahl zu. Zur Beschreibung solcher Gebiete benötigen wir die Begriffe Abstand und Umgebung.
:::

:::definizione{#distanza titolo="Abstand zwischen zwei Punkten"}
Die **Entfernung** zwischen den Punkten $P = (x_1, y_1)$ und $Q = (x_2, y_2)$ ist
$$
d(P, Q) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} .
$$
Unterschiede $x_2 - x_1$ und $y_2 - y_1$ sind die Katheten eines Rechteckdreiecks, das das Segment hypotenus hat $PQ$, so ist die Formel das Theorem von Pythagoras. Für $P = (1, 1)$ und $Q = (4, 5)$ hat man $d(P, Q) = \sqrt{3^2 + 4^2} = 5$. Der Abstand von $P = (x, y)$ vom Ursprung $O$ ist $\sqrt{x^2 + y^2}$, und die Punkte im Abstand von $r$ von einem Punkt $(x_0, y_0)$ bilden den Kreis der Gleichung $(x - x_0)^2 + (y - y_0)^2 = r^2$.

::grafico{linee="1,1 4,5" segmenti="1,1,4,1;4,1,4,5" punti="1,1,pieno,P;4,5,pieno,Q" etichette="2.2,0.55,Δx = 3;4.2,3,Δy = 4;1.4,3.3,d = 5" xmin=-1 xmax=6 ymin=-1 ymax=6 uguale=1 titolo="Der Abstand von $P = (1, 1)$ und $Q = (4, 5)$ ist die Hypotenusenlänge des rechtwinkligen Dreiecks mit Kathetenlängen $3$ und $4$ und beträgt daher $\sqrt{9 + 16} = 5$"}

:::

:::definizione{#intorno titolo="Kreisförmige Umgebung"}
$P_0 = (x_0, y_0)$ ist ein Punkt und $r > 0$ eine reelle Zahl. Die **offene Scheibe** mit Mitte $P_0$ und Radius $r$ ist der Satz von Punkten, deren Abstand von $P_0$ kleiner als $r$ ist:
$$
B(P_0, r) = \{ P \in \mathbb{R}^2 : d(P, P_0) < r \} = \{ (x, y) : (x - x_0)^2 + (y - y_0)^2 < r^2 \} .
$$
Es ist die Mittenscheibe $P_0$ und Radius $r$ ohne den Kreis des Rands. Die Umgebungen haben im Plan die Rolle, die die Intervalle $(x_0 - r, x_0 + r)$ auf der Geraden haben. Zum Beispiel gehört $(2, 3)$ $B((1, 2), 2)$, weil es $\sqrt{2} < 2$ vom Zentrum entfernt ist, während $(3, 4)$ nicht zu ihm gehört, weil es $\sqrt{8} > 2$ ist.
:::

:::definizione{#punti-interni-frontiera titolo="Innere Punkte und Randpunkte"}
$A$ sei eine Teilmenge der Ebene und $P_0$ ein Punkt.

- $P_0$ ist **innen** bis $A$ wenn es eine Umgebung $B(P_0, r)$ in $A$ enthalten ist.
- $P_0$ ist **Außen** bis $A$ wenn es eine Umgebung $B(P_0, r)$ gibt, die keine Punkte von $A$ enthält.
- $P_0$ ist ein **Grenzwert**Punkt von $A$, wenn*jedes* Viertel von $P_0$ beide Punkte von $A$ und nicht in $A$ enthält.

Die Anzahl der Randpunkte wird als **Rand** von $A$ bezeichnet. Ein Randpunkt kann $A$ sein oder nicht. Für die Scheibe $A = \{ (x, y) : x^2 + y^2 < 1 \}$ einen Punkt $P_0$ mit $x^2 + y^2 < 1$ betrachten. Die Entfernung vom Ursprung beträgt $d(P_0, O) < 1$, so dass die Entfernung vom Kreis $1 - d(P_0, O)$ beträgt. Die Scheibe mit Mitte $P_0$ und Radius $r = 1 - d(P_0, O)$ ist daher in $A$ enthalten und $P_0$ ist innen. Die Punkte des Kreises $x^2 + y^2 = 1$ sind dagegen Randpunkte, weil jede Scheibe, die auf einer von ihnen zentriert ist, Punkte enthält, die näher an der Herkunft liegen und weiter von ihr entfernt sind.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="0.3+sqrt(abs(0.25-(x-0.3)^2));0.3-sqrt(abs(0.25-(x-0.3)^2));-0.2;0.8|-0.8+sqrt(abs(0.0625-(x-0.6)^2));-0.8-sqrt(abs(0.0625-(x-0.6)^2));0.35;0.85" punti="0.3,0.3,pieno,P₀;0.6,-0.8,pieno,Q" etichette="-0.55,-0.45,A" xmin=-2 xmax=2 ymin=-1.5 ymax=1.5 uguale=1 legenda=";x^2 + y^2 = 1" titolo="Offene Kreisscheibe $x^2 + y^2 < 1$ mit gestricheltem Rand. Der innere Punkt $P_0$ besitzt eine Umgebung in der Kreisscheibe. Jede Umgebung des Randpunkts $Q$ enthält innere und äußere Punkte"}

:::

:::definizione{#aperti-chiusi-limitati titolo="Offene, abgeschlossene und beschränkte Mengen"}
$A$ soll eine Teilmenge der Ebene sein.

- $A$ ist **offen**, wenn alle seine Punkte innen sind, das heißt, wenn sie keines ihrer Randpunkte enthält.
- $A$ ist **geschlossen**, wenn es alle seine Randpunkte enthält.
- $A$ ist **bounded**, wenn es in einer großen Kreisscheibe enthalten ist, d.h. wenn es $R > 0$ solcher $d(P, O) \leq R$ für jeden $P \in A$ gibt.

Die Kreisscheibe $x^2 + y^2 < 1$ ist geöffnet und beschränkt; die Kreisscheibe $x^2 + y^2 \leq 1$ ist geschlossen und beschränkt; die Halbplatte $y > 0$ ist geöffnet und nicht beschränkt. Enge Unterschiede zwischen stetigen Funktionen führen in der Regel zu offenen und breiten Kombinationen. Die geschlossenen und beschränkten Sätze sind jene, auf denen Weierstraß Theorem wert ist, und werden in das Argument auf die maximalen und minimalen freien und gebundenen zurückkehren.
:::

:::attenzione
Eine Einheit kann weder geöffnet noch geschlossen sein. Der Kreisring $A = \{ (x, y) : 1 \leq x^2 + y^2 < 4 \}$ enthält die Punkte des Kreises $x^2 + y^2 = 1$, die Randpunkte sind, so dass er nicht offen ist. Der Punkt $(2, 0)$ ist ein Randpunkt und gehört nicht zu $A$, weil $2^2 + 0^2 = 4$, also $A$ nicht geschlossen ist.
:::

## Funktionen zweier Variablen und Definitionsbereich

:::definizione{#funzione-due-variabili titolo="Funktion zweier Variablen"}
Sowohl $D$ als auch eine Teilmenge von $\mathbb{R}^2$. Eine **Funktion von zwei Variablen** $f : D \to \mathbb{R}$ mit *alle* Punkt $(x, y) \in D$ *eins und eins* reelle Zahl $f(x, y)$. Die Gruppe $D$ ist **Definitionsmenge** und die Variablen $x$ und $y$ sind unabhängig, d.h. sie können separat variieren. Zum Beispiel $f(x, y) = x^2 y - 3y$ in $(2, 1)$ beträgt $4 - 3 = 1$. Viele wirtschaftliche Größen hängen von mehr als einer Variable ab; zum Beispiel hängt die produzierte Menge von dem Kapital und der Arbeit ab, die sie beschäftigt, und der Nutzen eines Verbrauchers von der Menge der Waren, die sie kauft.
:::

:::definizione{#dominio-due-variabili titolo="Maximaler Definitionsbereich"}
Wenn eine Funktion von zwei Variablen nur durch eine Formel gegeben wird, ist ihre **maximale Definitionsmenge** der Satz von Punkten $(x, y)$, wo diese Formel definiert ist. Die Bedingungen sind die gleichen wie für Funktionen einer Variablen:

- die Nenner sind von Null verschieden;
- Die Argumente der Indexwurzeln sind größer oder gleich Null.
- Die Logarithmenargumente sind sehr positiv.

Die Lösungen sind Regionen in der Ebene und können in einem Diagramm dargestellt werden. Linien, Parabola und Kreise sind die häufigsten Randkurven.

- Die Gerade $ax + by + c = 0$ teilt die Ebene in zwei Halbebenen; in einer ist sie $ax + by + c > 0$, in der anderen $ax + by + c < 0$, und um herauszufinden, welche Stelle ersetzt wird, die nicht auf der Geraden, in der Regel der Ursprung.
- Die Ungleichung $y > g(x)$ identifiziert die Punkte, die über dem Schaubild von $g$ liegen.
- Die Ungleichung $(x - x_0)^2 + (y - y_0)^2 < r^2$ identifiziert die Punkte Innen in die kreisförmige Region mit Mittelpunkt $(x_0, y_0)$ und Radius $r$.

In den Zeichnungen werden die Randkurven, die zur Definitionsmenge gehören, mit der stetigen Linie, die nicht mit der gestrichelten Linie, verfolgt.
:::

:::esempio{titolo="Definitionsbereich oberhalb einer Parabel"}
Für $f(x, y) = \sqrt{y - x^2}$ benötigt die Wurzel $y - x^2 \geq 0$, das heißt $y \geq x^2$. Die Definitionsmenge ist somit die Region, die über der Parabel $y = x^2$ steht, einschließlich der Parabel. Punkt $(0, 1)$ gehört zur Definitionsmenge, weil $1 \geq 0$, während $(2, 1)$ nicht, weil $1 < 4$. Die Definitionsmenge enthält sein Grenzwert, das ist die Parabel, so ist sie geschlossen; sie ist nicht beschränkt, weil sie alle Punkte $(0, y)$ mit $y \geq 0$ enthält.

::grafico{f="x^2" area="5;x^2;-2.24;2.24" punti="0,1,pieno;2,1,vuoto" xmin=-3 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Der Definitionsbereich von $\sqrt{y - x^2}$ ist die Fläche oberhalb der Parabel $y = x^2$ einschließlich der Parabel"}

:::

:::esempio{titolo="Definitionsbereich bei einer Wurzel und einem Logarithmus"}
Für $f(x, y) = \sqrt{4 - x^2 - y^2} + \ln(y - x)$ müssen die beiden Bedingungen zusammenhalten:
$$
\begin{cases}
4 - x^2 - y^2 \geq 0 \\[4pt]
y - x > 0
\end{cases}
\iff
\begin{cases}
x^2 + y^2 \leq 4 \\[4pt]
y > x
\end{cases}
$$
Die erste Bedingung gibt der Kreis der Mitte den Ursprung und Radius $2$, einschließlich Umfang; die zweite gibt die Halbebene, die über der Geraden $y = x$, nicht gerade. Die Definitionsmenge ist ihr Schnittpunkt, das heißt der Halbkreis, der über der Geraden $y = x$ liegt. Die Definitionsmenge ist beschränkt, weil sie im Kreis des Radius $2$ liegt. Es ist nicht geöffnet, weil es Punkte des Kreises enthält, und es ist nicht geschlossen, weil es nicht die Punkte des Durchmessers auf der Geraden $y = x$ enthält.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;t,t,-3,3" area="sqrt(abs(4-x^2));max(x,-sqrt(abs(4-x^2)));-2;1.4142" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="x^2 + y^2 = 4;y = x" titolo="Der Definitionsbereich von $\sqrt{4 - x^2 - y^2} + \ln(y - x)$ ist der Teil der Kreisscheibe vom Radius $2$ oberhalb der Geraden $y = x$ einschließlich der Kreislinie, aber ohne die Gerade"}

:::

## Graph und Niveaulinien

:::definizione{#grafico-due-variabili titolo="Graph einer Funktion zweier Variablen"}
Der **graph** von $f : D \to \mathbb{R}$ ist die Anzahl der Punkte im Raum
$$
G_f = \{ (x, y, z) : (x, y) \in D, \ z = f(x, y) \} .
$$
Über jedem Punkt $(x, y)$ der Definitionsmenge wird die Quote $z = f(x, y)$ angegeben, und die so erhaltenen Punkte bilden eine **Fläche**. Der Graph von $f(x, y) = ax + by + c$ ist eine Ebene. Das Diagramm von $f(x, y) = x^2 + y^2$ ist eine Parabel, eine glasförmige Oberfläche mit dem niedrigsten Punkt in der Herkunft, weil $x^2 + y^2 \geq 0$ und $0$ nur in $(0, 0)$ wert ist. Hand zu zeichnen ist schwierig, und deshalb werden seine horizontalen Abschnitte untersucht.
:::

:::definizione{#curve-di-livello titolo="Niveaulinien"}
$k$ ist eine reelle Zahl. Die **-Ebenenkurve** für Stufe $k$ von $f$ besteht aus den Punkten in der Definitionsmenge, wo $f$ $k$ entspricht:
$$
L_k = \{ (x, y) \in D : f(x, y) = k \} .
$$
Im Diagramm ist der Bereich der Fläche mit der horizontalen Ebene $z = k$, die auf die Ebene $xy$ projiziert wird, wie die Isoyse einer Landkarte. Ein Satz $L_k$ kann leer sein, und verschiedene Ebenen Kurven haben keine gemeinsamen Punkte, weil in einem Punkt $f$ nur einen Wert angenommen. Für $f(x, y) = x^2 + y^2$ ist die Level $k$ Kurve für $k < 0$ leer, reduziert sich am Ursprung für $k = 0$ und ist der Kreis der Mitte der Ursprung und Radius $\sqrt{k}$ für $k > 0$. Die Stufenkurven der Produktions- und Nutzfunktionen sind die Isoquanten und die Gleichgültigkeitskurven.

::grafico{curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="x^2 + y^2 = 1;x^2 + y^2 = 4" titolo="Die Niveaulinien $k = 1$ und $k = 4$ von $f(x, y) = x^2 + y^2$ sind Kreise mit den Radien $1$ und $2$. Die Niveaumenge $0$ besteht nur aus dem Ursprung"}

:::

## Grenzwerte und Stetigkeit

:::definizione{#limiti-continuita titolo="Grenzwert und Stetigkeit"}
$f : D \to \mathbb{R}$ und $P_0$ sind ein innerer Punkt bei $D$ oder am Rand zu $D$. Es heißt, dass $f$ ha **Grenzwert** $\ell$ für $P \to P_0$ wenn für jede $\varepsilon > 0$ es gibt $\delta > 0$ so dass
$$
P \in D, \quad 0 < d(P, P_0) < \delta \implies |f(P) - \ell| < \varepsilon ,
$$
und wir schreiben $\displaystyle\lim_{(x, y) \to (x_0, y_0)} f(x, y) = \ell$. Die Definition ist die für Funktionen einer Variablen, mit der Entfernung in der Ebene statt $|x - x_0|$, und es erfordert, dass die Werte von $f$ nahe $\ell$ an *all* Punkten nahe an $P_0$, aus welcher Richtung man auch immer ankommt. Die Funktion ist**stetig** bei $P_0 \in D$, wenn $\displaystyle\lim_{P \to P_0} f(P) = f(P_0)$. Polynome in $x$ und $y$, Exponentiale, Logarithmen, Wurzeln und die daraus gewonnenen Funktionen durch Summen, Produkte, Quotienten und Kompositionen sind auf ihrem Gebiet stetig, wie die Funktionen einer Variablen, die im Thema Grenzwerte und Stetigkeit gesehen wird. Zum Beispiel $\displaystyle\lim_{(x, y) \to (1, 2)} (x^2 y + y) = 2 + 2 = 4$, weil das Polynom stetig ist. Für die vollständige Theorie, siehe das Argument über Funktionen mehrerer Variablen in Mathematische Analyse 2.
:::

:::attenzione
Wenn man sich zwei Kurven entlang von $P_0$ entlang zwei verschiedenen Kurven nähert, gibt es zwei verschiedene Grenzwerte: der Grenzwert *nicht*. Funktion $f(x, y) = \dfrac{2xy}{x^2 + y^2}$, definiert außerhalb des Ursprungs, auf der Geraden $y = mx$ mit $x \neq 0$ gilt
$$
f(x, mx) = \frac{2m x^2}{x^2 + m^2 x^2} = \frac{2m}{1 + m^2} ,
$$
einen Wert, der von der Zeile abhängt. Auf der $x$-Achse, mit $m = 0$, entspricht die Funktion $0$, auf der Geraden $y = x$, mit $m = 1$, entspricht sie $1$. Daher existiert der Grenzwert von $f$ als $(x, y) \to (0, 0)$ nicht.
:::

:::teorema{#weierstrass-due-variabili titolo="Satz von Weierstraß für Funktionen zweier Variablen"}
Lassen $f$ auf einer nicht leeren, geschlossenen und beschränkten Teilmenge $D$ der Ebene stetig sein. Dann erreicht $f$ ein Maximum und ein Minimum auf $D$.

Es ist die Ausdehnung des Weierstraße Theoremas, die im Thema über Grenzwerte und Stetigkeit gesehen wird, wo der Intervall geschlossen und beschränkt $[a, b]$ durch einen geschlossenen und beschränkten Satz des Plans ersetzt wird; für der Beweis wird auf Analyse 2 verwiesen. Das Theorem garantiert die Existenz der absoluten Maxima und Minima, die in dem Thema nach freien und minimalen Höchst- und Mindestanforderungen gesucht werden. Wenn die Menge nicht geschlossen ist, kann die Behauptung nicht gültig sein. Auf der offenen Kreisscheibe $x^2 + y^2 < 1$ nimmt die Funktion $f(x, y) = x$ Werte so nahe an wie gewünscht $1$, aber nicht $1$, weil Punkt $(1, 0)$ nicht zur Kreisscheibe gehört, so dass es keine maximale Zahl gibt.
:::

## Partielle Ableitungen und Gradient

:::definizione{#derivate-parziali titolo="Partielle Ableitungen"}
$(x_0, y_0)$ sei ein Punkt in der Innenseite der Definitionsmenge von $f$. Wenn $y = y_0$ fest gehalten wird, hängt die Funktion $x \mapsto f(x, y_0)$ allein von $x$ ab, und ihr Ableitung bei $x_0$ ist das **partiale Ableitung** von $f$ in Bezug auf $x$:
$$
f_x(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h} .
$$
In gleicher Weise definiert man, wenn man $x = x_0$ festhält,
$$
f_y(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0, y_0 + h) - f(x_0, y_0)}{h} .
$$
Auch $\dfrac{\partial f}{\partial x}$ und $\dfrac{\partial f}{\partial y}$ werden geschrieben. Die Ableitung $f_x$ misst die Änderungsrate von $f$, wenn sie sich nur $x$ ändert; im Diagramm ist die Steigung der Kurve, die durch das Schneiden der Fläche mit der vertikalen Ebene $y = y_0$ erreicht wird. Um es zu berechnen, ergibt sich im Vergleich zu $x$ mit den Regeln des Arguments über Ableitungen, behandelt $y$ als eine Konstante. Für $f(x, y) = x^2 y + 3y^3$ gilt
$$
f_x(x, y) = 2xy,
\qquad
f_y(x, y) = x^2 + 9y^2 ,
$$
bei $(1, 2)$ sind ihre Werte $f_x(1, 2) = 4$ und $f_y(1, 2) = 1 + 36 = 37$.
:::

:::esempio{titolo="Partielle Ableitungen mithilfe der Ableitungsregeln"}
Für $f(x, y) = e^{xy} + \ln(x^2 + y)$, definiert wo $x^2 + y > 0$, gibt die Kettenregel
$$
f_x(x, y) = y\,e^{xy} + \frac{2x}{x^2 + y},
\qquad
f_y(x, y) = x\,e^{xy} + \frac{1}{x^2 + y} .
$$
Bei der Berechnung von $f_x$ beträgt die Ableitung von $xy$ gegenüber $x$ $y$, da $y$ eine Konstante ist; bei der Berechnung von $f_y$ ist die Ableitung von $x^2 + y$ gegenüber $y$ $1$, weil $x^2$ eine Konstante ist. Bei $(0, 1)$ bekommen wir $f_x(0, 1) = 1 + 0 = 1$ und $f_y(0, 1) = 0 + 1 = 1$.
:::

:::definizione{#gradiente titolo="Gradient"}
Wenn beide partielle Ableitungen bei $(x, y)$ vorhanden sind, ist der **gradient** von $f$ bei $(x, y)$ der Vektor, dessen Bestandteile diese Ableitungen sind:
$$
\nabla f(x, y) = \big( f_x(x, y), \ f_y(x, y) \big) .
$$
Der Gradienten fasst die Variationsraten in den beiden Achsenrichtungen in einem Objekt zusammen. Es zeigt sich, dass, wenn es nicht null ist, die Richtung zeigt, in der $f$ schneller wächst und senkrecht zur Ebenenkurve verläuft, die durch den Punkt geht; für die erste Eigenschaft wird auf Analyse 2 verwiesen, die zweite folgt aus der Ableitung entlang einer Kurve. Für $f(x, y) = x^2 y + 3y^3$ gilt $\nabla f(1, 2) = (4, 37)$. Die Punkte, an denen der Gradient der Nullträger ist, werden als **stationäre Punkte** bezeichnet, und sie sind die maximalen und minimalen Kandidaten des Arguments auf den freien und minimalen Freien und Bindung.
:::

:::attenzione
Für die Funktionen einer Variablen bedeutet die Ableitungsfähigkeit Stetigkeit; die Existenz von partiellen Ableitungen hingegen, *nicht* bedeutet Stetigkeit. $f(x, y) = \dfrac{2xy}{x^2 + y^2}$ für $(x, y) \neq (0, 0)$ und $f(0, 0) = 0$. Auf den Achsen entspricht die Funktion $0$, also $f(h, 0) - f(0, 0) = 0$ und $f(0, h) - f(0, 0) = 0$ für jeden $h$, und es folgt dieser $f_x(0, 0) = f_y(0, 0) = 0$. Die Funktion ist jedoch nicht stetig am Ursprung, da ihr Grenzwert bei $(0, 0)$ nicht existiert.
:::

## Zweite Ableitungen und Satz von Schwarz

:::definizione{#derivate-seconde titolo="Partielle Ableitungen zweiter Ordnung"}
Die partiellen Ableitungen $f_x$ und $f_y$ Die Funktion von zwei Variablen ist ebenfalls erfüllt, und wenn ihre partielle Ableitungen differenziert werden können, sind sie **zweite Ableitungen** von $f$:
$$
f_{xx} = (f_x)_x,
\qquad
f_{xy} = (f_x)_y,
\qquad
f_{yx} = (f_y)_x,
\qquad
f_{yy} = (f_y)_y .
$$
Ableitungen $f_{xy}$ und $f_{yx}$ Sie heißen **gemischte Ableitungen**; in $f_{xy}$ leitet man zuerst nach $x$ und dann im Vergleich zu $y$. Für $f(x, y) = x^2 y + 3y^3$ wird aus den ersten $f_x = 2xy$ und $f_y = x^2 + 9y^2$ abgeleitet
$$
f_{xx} = 2y,
\qquad
f_{xy} = 2x,
\qquad
f_{yx} = 2x,
\qquad
f_{yy} = 18y .
$$
Die zweiten partielle Ableitungen beschreiben, wie sich die Steigungen verändern, so wie $f''$ für eine Funktion einer Variable.
:::

:::teorema{#teorema-di-schwarz titolo="Satz von Schwarz"}
Lassen Sie $f$ auf einem offenen Satz $A$ definiert werden und lassen Sie die gemischten Ableitungen $f_{xy}$ und $f_{yx}$ auf $A$ stetig sein. Dann gilt
$$
f_{xy}(x, y) = f_{yx}(x, y) \qquad \text{für alle } (x, y) \in A .
$$
Das Theorem sagt, dass für die Funktionen, die in den Anwendungen verwendet werden, die Reihenfolge der Ableitung nicht zählt, und daher die getrennten Ableitungen, die zu berechnen sind drei. Die Annahmen werden durch Polynome, exponentiell, logarithmisch und ihre Kombinationen auf ihren Definitionsmengen, die geöffnet sind erfüllt. Die Berechnung der beiden gemischten Ableitungen dient auch als Kontrolle der Rechnungsführung, wie in der Definition, wo beides $2x$ wert ist. Zur Beweis ist auf das Argument der Differenzberechnung der Analyse 2 zu verweisen.
:::

:::definizione{#matrice-hessiana titolo="Hesse-Matrix"}
Wenn $f$ zweitteilige Ableitungen bei $(x, y)$ hat, ist die **Hesse-Matrix** von $f$ bei $(x, y)$ die quadratische Matrix der Größe $2$
$$
H(x, y) =
\begin{pmatrix}
f_{xx}(x, y) & f_{xy}(x, y) \\
f_{yx}(x, y) & f_{yy}(x, y)
\end{pmatrix} .
$$
Wenn die Voraussetzungen von Schwarzs Theorem halten, sind die Off-Diagonal-Einträge gleich, so dass die Hesse-Matrix **symmetrisch** ist, wie im Kapitel über Matrizen, Determinanten und lineare Systeme definiert. Für $f(x, y) = x^2 y + 3y^3$ gilt
$$
H(1, 2) =
\begin{pmatrix}
4 & 2 \\
2 & 36
\end{pmatrix},
\qquad
\det H(1, 2) = 144 - 4 = 140 .
$$
Das Vorzeichen $\det H$ und $f_{xx}$ an stationären Punkten ermöglicht es, Maxima, Minima und Sattelpunkte zu erkennen, wie im Thema über ungezwungene und eingeschränkte Extrema zu sehen.
:::

## Differenzial, Tangentialebene und lineare Approximation

:::definizione{#differenziabilita titolo="Differenzierbare Funktion"}
$(x_0, y_0)$ sei ein Punkt in der Definitionsmenge von $f$, bei dem die partiellen Ableitungen $f_x(x_0, y_0)$ und $f_y(x_0, y_0)$ existieren. Die Funktion $f$ ist **differentiabel** bei $(x_0, y_0)$
$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x(x_0, y_0)\,h + f_y(x_0, y_0)\,k + R(h, k),
$$
mit einem Rest $R(h, k)$, der $\displaystyle\lim_{(h, k) \to (0, 0)} \frac{R(h, k)}{\sqrt{h^2 + k^2}} = 0$ entspricht. Mit anderen Worten, bei kleinen Bewegungen wird die Abweichung von $f$ durch einen linearen Ausdruck in $h$ und $k$ mit einem vernachlässigbaren Fehler im Vergleich zu der zurückgelegten Entfernung von $\sqrt{h^2 + k^2}$ score score score. Eine abwechslungsreiche Funktion in einem Punkt wird an diesem Punkt fortgesetzt, weil die rechte Seite bei $f(x_0, y_0)$ mal $(h, k) \to (0, 0)$ neigt. In der Praxis wird das **Theorem des Gesamtdifferenzierungs-**, nach dem $f_x$ und $f_y$ existieren und sind in einem offenen Satz, dann $f$ ist an jedem Punkt dieses Ganzen abtrennbar (für der Beweis siehe Analyse 2). Die Funktionen, die aus Polynomen, Exponentialen und Logarithmen bestehen, sind daher an den inneren Punkten ihrer Definitionsmenge unterschiedlich.
:::

:::definizione{#piano-tangente titolo="Tangentialebene"}
$f$ kann bei $(x_0, y_0)$ differenzierbar sein. Die **Tangentialebene** zum Graphen von $f$ an der Spitze $(x_0, y_0, f(x_0, y_0))$ ist die Ebene
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0) .
$$
Es geht durch den Punkt des Diagramms und hat in den Richtungen der Achsen die gleichen Neigungen wie die Oberfläche, $f_x$ und $f_y$; es ist das Analog der Tangente gerade $y = f(x_0) + f'(x_0)\,(x - x_0)$ des Arguments auf den Ableitungen. Für $f(x, y) = x^2 + y^2$ in $(1, 2)$ es gilt $f(1, 2) = 5$, $f_x = 2x = 2$ und $f_y = 2y = 4$, so dass der Tangente Plan ist
$$
z = 5 + 2\,(x - 1) + 4\,(y - 2) = 2x + 4y - 5 .
$$
:::

:::teorema{#differenziale titolo="Differenzial und lineare Approximation"}
$f$ kann bei $(x_0, y_0)$ differenzierbar sein. **Differenziell** von $f$ in $(x_0, y_0)$ ist
$$
df = f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy ,
$$
wobei $dx$ und $dy$ die Zuschläge der Variablen sind. Für kleine Schritten die **lineare Annäherung**
$$
f(x_0 + dx, y_0 + dy) \approx f(x_0, y_0) + f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy ,
$$
Die rechte Seite ist der Anteil des Plans, der sich aus der Definition der Differenzierbarkeit ergibt, wobei der Rest vernachlässigt wird. Für $f(x, y) = x^2 + y^2$ mit $(x_0, y_0) = (1, 2)$, $dx = 0{,}1$ und $dy = -0{,}1$ ist es $df = 2 \cdot 0{,}1 + 4 \cdot (-0{,}1) = -0{,}2$, also $f(1{,}1;\ 1{,}9) \approx 5 - 0{,}2 = 4{,}8$, gegenüber genau $1{,}21 + 3{,}61 = 4{,}82$.
:::

## Ableitung entlang einer Kurve

::::teorema{#derivata-lungo-curva titolo="Ableitung entlang einer Kurve"}
$f$ werden auf einer offenen Menge $A$ differenzierbar und $x(t)$ und $y(t)$ auf einem Intervall $I$ differenzierbar, mit $(x(t), y(t)) \in A$ für alle $t \in I$. Dann ist die einwegvariable Funktion $g(t) = f(x(t), y(t))$ auf $I$ und
$$
g'(t) = f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t) .
$$
$t$ variiert, der Punkt $(x(t), y(t))$ folgt einer Kurve in der Ebene, und $g(t)$ ist der Wert von $f$ entlang der Kurve. Die rechte Seite ist das **dot Produkt** des Gradienten $\nabla f$ und des Geschwindigkeitsvektors $(x'(t), y'(t))$, also die Summe der Produkte entsprechender Komponenten. Für $f(x, y) = x^2 y$ entlang $x(t) = t$, $y(t) = t^2$ erhalten wir $g'(t) = 2xy \cdot 1 + x^2 \cdot 2t = 2t^3 + 2t^3 = 4t^3$, das gleiche Ergebnis, das durch die Unterscheidung $g(t) = t^4$ direkt erzielt wird.

:::dimostrazione
Die Idee ist, die Definition der Differenzierbarkeit mit den Schritten der beiden Variablen, die durch einen Schritt $s$ von $t$ erzeugt werden, anzuwenden. $t \in I$ und $s \neq 0$ fixieren und $h = x(t + s) - x(t)$ und $k = y(t + s) - y(t)$ einstellen. Durch die Differenzierbarkeit von $f$ bei $(x(t), y(t))$
$$
\frac{g(t + s) - g(t)}{s} = f_x\,\frac{h}{s} + f_y\,\frac{k}{s} + \frac{R(h, k)}{s} ,
$$
mit den partiellen Ableitungen, die bei $(x(t), y(t))$ bewertet wurden. Als $s \to 0$ neigen die Verhältnisse $\dfrac{h}{s}$ und $\dfrac{k}{s}$ zu $x'(t)$ und $y'(t)$, durch die Definition der Ableitungen. Es bleibt zu zeigen, dass die letzte Bezeichnung auf $0$ neigt. Wenn $(h, k) \neq (0, 0)$ wir es schreiben als
$$
\frac{R(h, k)}{s} = \frac{R(h, k)}{\sqrt{h^2 + k^2}} \cdot \frac{\sqrt{h^2 + k^2}}{s} .
$$
Die Aufgaben $x$ und $y$ Sie sind abgeleitet, also weiter, also $(h, k) \to (0, 0)$ und der erste Faktor neigt dazu, $0$. Der zweite Faktor ist absolut $\sqrt{\left( \dfrac{h}{s} \right)^2 + \left( \dfrac{k}{s} \right)^2}$, der bei der letzten Zahl $\sqrt{x'(t)^2 + y'(t)^2}$ liegt. Das Produkt liegt somit bei $0$; wenn $(h, k) = (0, 0)$ der Rest null ist, weil $g(t + s) = g(t)$. Daraus folgt, dass der inkrementelle Bericht von $g$ Vorhang zu $f_x\,x'(t) + f_y\,y'(t)$.
:::
::::

:::teorema{#gradiente-curve-di-livello titolo="Gradient und Niveaulinien"}
$f$ auf einer offenen Menge differenzierbar sein, und $(x(t), y(t))$ auf eine differenzierbare Kurve in der Niveaulinie $f(x, y) = k$. Dann an jedem Punkt der Kurve
$$
f_x\,x'(t) + f_y\,y'(t) = 0 ,
$$
Das heißt, der Gradient ist senkrecht zum Geschwindigkeitsvektor, der Tangente zur Niveaulinie ist. Tatsächlich gibt entlang der Kurve $g(t) = f(x(t), y(t)) = k$ für jeden $t$, also $g'(t) = 0$, und die Ableitung entlang einer Kurve die Gleichheit. Bei $f(x, y) = x^2 + y^2$ am Punkt $(1, 1)$ des Kreises $x^2 + y^2 = 2$ beträgt der Gradient $(2, 2)$, dies ist entlang des Radius und senkrecht zur Tangente $x + y = 2$ gerichtet. Die gleiche Gleichheit gibt die Steigung der Niveaukurven, und es ist der Ausgangspunkt für die marginale Rate der Substitution und für die Methode der Lagrange Multiplikatoren in das Argument über ungezwungene und eingeschränkte Extrema.

::grafico{curve="1.4142*cos(t),1.4142*sin(t),0,6.29" vettori="1,1,3,3,∇f" segmenti="-0.5,2.5,2.5,-0.5" punti="1,1,pieno" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 legenda="x^2 + y^2 = 2" titolo="Der Gradient von $f(x, y) = x^2 + y^2$ in $(1, 1)$ ist $(2, 2)$ und steht senkrecht zur Tangente $x + y = 2$ (gestrichelt) an die Niveaulinie $x^2 + y^2 = 2$"}

:::

## Produktions- und Nutzenfunktionen

:::definizione{#cobb-douglas titolo="Cobb-Douglas-Funktion"}
Eine **Produktionsfunktion** $Q(K, L)$ gibt die Menge an, die von einem Unternehmen produziert wird, das die Menge $K$ des Kapitals und die Menge $L$ der Arbeit mit $K > 0$ und $L > 0$ verwendet. Die Funktion **Cobb-Douglas** ist
$$
Q(K, L) = A\,K^{a} L^{b},
\qquad
A > 0, \quad a > 0, \quad b > 0 .
$$
Die Produktion ist positiv und erhöht sich, wenn einer der beiden Faktoren steigt, weil Potenzen mit einem positiven Exponenten steigen. Mit $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ zum Beispiel produzieren $9$ Einheiten Kapital und $4$ Arbeiter $Q(9, 4) = 2 \cdot 3 \cdot 2 = 12$ Einheiten. Die gleiche Form $U(x, y) = x^{a} y^{b}$ wird als **Utility-Funktion** eines Verbrauchers verwendet, der die Mengen $x$ und $y$ von zwei Waren kauft.
:::

:::definizione{#produttivita-marginali titolo="Grenzproduktivitäten"}
Die partiellen Ableitungen $Q_K$ und $Q_L$ sind die **marginalen Produkte** von Kapital und Arbeit. Die lineare Annäherung gibt $Q_L$ als die ungefähre Zunahme der Produktion von einer weiteren Einheit der Arbeit, mit dem Kapital gehalten fix. Für die Funktion Cobb-Douglas
$$
Q_K = a\,A\,K^{a - 1} L^{b} = \frac{a\,Q}{K},
\qquad
Q_L = b\,A\,K^{a} L^{b - 1} = \frac{b\,Q}{L} .
$$
Mit $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ bei $(9, 4)$ haben wir $Q_K = \dfrac{1}{2} \cdot \dfrac{12}{9} = \dfrac{2}{3}$ und $Q_L = \dfrac{1}{2} \cdot \dfrac{12}{4} = \dfrac{3}{2}$. Wenn $a < 1$, das marginale Produkt des Kapitals mit $K$ steigt, weil $Q_{KK} = a(a - 1)\,A\,K^{a - 2} L^{b} < 0$, und man spricht von abnehmenden marginalen Produkt. In gleicher Weise sind die Ableitungen $U_x$ und $U_y$ für die Versorgungsfunktionen die **marginalen Versorgungsunternehmen** der beiden Güter.
:::

:::definizione{#isoquanti-indifferenza titolo="Isoquanten und Indifferenzkurven"}
Die ebenen Kurven einer Produktionsfunktion werden **isoquants** genannt, und der Isoquant $Q(K, L) = Q_0$ besteht aus den Kombinationen von Kapital und Arbeit, die dieselbe Menge $Q_0$ produzieren. Die Niveaulinien einer Utility-Funktion werden **Undifferenzkurven** genannt, weil der Verbraucher unter den Bündeln, die das gleiche Utility geben, gleichgültig ist. Für $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ wird der Isoquant $Q = 12$ durch $\sqrt{KL} = 6$, d.h. $K = \dfrac{36}{L}$, ein abnehmender Zweig einer Hyperbel, gegeben.

::grafico{f="36/x+0*sqrt(x);18-2.25*x" punti="4,9,pieno" xmin=-2 xmax=18 ymin=-2 ymax=18 nomi="L,K" legenda="K = \dfrac{36}{L};K = 18 - \dfrac{9}{4}\,L" titolo="Die Isoquante $Q = 12$ von $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ und ihre Tangente im Punkt $(L, K) = (4, 9)$ mit Steigung $-\dfrac{9}{4}$"}

:::

:::teorema{#saggio-marginale-sostituzione titolo="Grenzrate der Substitution"}
$Q(K, L)$ mit $Q_K \neq 0$ differenzierbar sein und annehmen, dass der Isoquant bis $(K, L)$ der Graph einer differenzierbaren Funktion $K(L)$ ist. Dann ist der Hang des Isoquanten
$$
K'(L) = -\frac{Q_L}{Q_K} .
$$
Die Zahl $\mathrm{SMS} = \dfrac{Q_L}{Q_K}$ wird als **marginale Substitution-Test** Technik, und es ist über die Menge des Kapitals, die Sie entfernen können, wenn Sie eine Arbeitseinheit hinzufügen, halten die Produktion konstant. Die Formel folgt aus der Ableitung entlang einer Kurve, die auf die Kurve $L \mapsto (K(L), L)$ angewandt wird. Entlang der Isoquanto ist $Q(K(L), L) = Q_0$, also abgeleitet im Vergleich zu $L$ ist $Q_K\,K'(L) + Q_L = 0$. Für Cobb-Douglas $\mathrm{SMS} = \dfrac{b\,Q / L}{a\,Q / K} = \dfrac{b}{a} \cdot \dfrac{K}{L}$; mit $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ in $(9, 4)$ wird $\mathrm{SMS} = \dfrac{9}{4}$, die Steigung geändert Tangente Vorzeichen in der Abbildung. Für eine Funktion des Gebrauchs $U(x, y)$ ist der marginale Substitutiontest zwischen den beiden Waren auf die gleiche Weise $\dfrac{U_x}{U_y}$.
:::

## Homogene Funktionen und Skalenerträge

:::definizione{#funzioni-omogenee titolo="Homogene Funktionen"}
Es sei $D$ eine Aufstellung des Plans, die, wenn $(x, y) \in D$ und $t > 0$, auch $(tx, ty) \in D$; zum Beispiel das Quadrant $x > 0$, $y > 0$. Funktion $f : D \to \mathbb{R}$ ist **gleiche Grad** $r$, wenn
$$
f(tx, ty) = t^{r} f(x, y) \qquad \text{für alle } (x, y) \in D \text{ und alle } t > 0 .
$$
Die Multiplikation beider Variablen um $t$ multipliziert den Funktionswert um $t^{r}$. Das Polynom $x^2 + 3xy$ ist homogen vom Grad $2$, weil $(tx)^2 + 3\,(tx)(ty) = t^2 (x^2 + 3xy)$; das Polynom $x^2 + y$ ist nicht homogen, weil seine Terme unterschiedliche Grade haben, und tatsächlich $f(t, t) = t^2 + t$ ist nicht von der Form $t^{r} f(1, 1) = 2\,t^{r}$. Die Cobb-Douglas-Funktion ist homogen vom Grad $a + b$, da
$$
A\,(tK)^{a} (tL)^{b} = t^{a + b} A\,K^{a} L^{b} .
$$

::grafico{f="36/x+0*sqrt(x);144/x+0*sqrt(x)" segmenti="0,0,8,18" punti="4,9,pieno;8,18,pieno" xmin=-2 xmax=18 ymin=-3 ymax=24 nomi="L,K" legenda="Q = 12;Q = 24" titolo="Für $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, homogen vom Grad $1$, führt die Verdopplung der Faktoren von $(L, K) = (4, 9)$ auf $(8, 18)$ von der Isoquante $Q = 12$ zur Isoquante $Q = 24$"}

:::

:::definizione{#rendimenti-di-scala titolo="Skalenerträge"}
Sowohl die homogene Produktionsfunktion $Q(K, L)$ des Grades $r > 0$. Die Multiplikation der beiden Faktoren mit $t > 1$ ergibt eine Multiplikation der Produktion mit $t^{r}$, und die **Skala-Rendits** sind:

- **Wucherend** wenn $r > 1$, weil dann $t^{r} > t$ und Produktion mehr als Faktoren wächst;
- **konstant** wenn $r = 1$, weil die Potenz um den gleichen Faktor wie die Eingänge steigt;
- **Dezeszent** wenn $r < 1$, weil $t^{r} < t$.

Für Cobb-Douglas hängen die Renditen von der Summe der $a + b$-Vertreter ab. Die Funktion $Q(K, L) = 5\,K^{\frac{1}{3}} L^{\frac{1}{2}}$ hat Grad $\dfrac{1}{3} + \dfrac{1}{2} = \dfrac{5}{6} < 1$, also hat es abnehmende Renditen; Verdoppelung Kapital und Arbeit wird die Produktion mit $2^{\frac{5}{6}} \approx 1{,}78$ multipliziert.
:::

::::teorema{#teorema-di-eulero titolo="Satz von Euler"}
$f$ sei unterschieds- und homogen vom Grad $r$ auf einem offenen Satz $D$ wie in der Definition einer homogenen Funktion. Dann für jeden $(x, y) \in D$
$$
x\,f_x(x, y) + y\,f_y(x, y) = r\,f(x, y) .
$$
Für $f(x, y) = x^2 + 3xy$ Grad $2$ haben wir $x\,(2x + 3y) + y \cdot 3x = 2x^2 + 6xy = 2\,f(x, y)$. Für eine Produktionsfunktion mit konstanter Skalenrückgabe, $r = 1$ und $K\,Q_K + L\,Q_L = Q$. Wird also jeder Faktor sein Grenzprodukt bezahlt, so wird das Produkt durch die Zahlungen an die beiden Faktoren genau ausgeschöpft. Mit $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ bei $(9, 4)$ bekommen wir $9 \cdot \dfrac{2}{3} + 4 \cdot \dfrac{3}{2} = 6 + 6 = 12 = Q(9, 4)$.

:::dimostrazione
Differenzierung der Homogenitätsgleichung auf beiden Seiten in Bezug auf $t$. $(x, y) \in D$ fixieren und $g(t) = f(tx, ty)$ für $t > 0$ einstellen. Durch Homogenität $g(t) = t^{r} f(x, y)$, also $g'(t) = r\,t^{r - 1} f(x, y)$. $g$ ist dagegen der Wert $f$ entlang der Kurve $(tx, ty)$, die Geschwindigkeit $(x, y)$ hat, und durch die Ableitung entlang einer Kurve
$$
g'(t) = f_x(tx, ty)\,x + f_y(tx, ty)\,y .
$$
Die beiden Ausdrücke von $g'(t)$ sind für jeden $t > 0$; für $t = 1$ wird $x\,f_x(x, y) + y\,f_y(x, y) = r\,f(x, y)$.
:::
::::
