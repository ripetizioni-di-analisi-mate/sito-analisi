---
titolo: "Implizite Funktionen"
sommario: "Wann definiert eine Gleichung F(x, y) = 0 eine Funktion y = φ(x)? Wie berechnet man die Ableitungen von φ, ohne die Funktion explizit zu kennen? Wir erweitern das Ergebnis auf Flächen und Gleichungssysteme."
---

## Die Fragestellung

:::definizione{#equazione-implicita titolo="Implizite Gleichung und Nullstellenmenge"}
Sowohl $F : A \subseteq \mathbb{R}^2 \to \mathbb{R}$. Die Gleichung $F(x, y) = 0$ bestimmt den **Null-Satz**
$$
Z = \{ (x, y) \in A : F(x, y) = 0 \},
$$
auch als **Null-Ebenenkurve** von $F$ bezeichnet. Viele ebene Kurven kommen in dieser Form und *nicht* als Graphen: der Kreis $x^2 + y^2 - 1 = 0$, die Ellipse $\dfrac{x^2}{4} + y^2 - 1 = 0$, die Kurve $x^3 + y^3 - 2xy = 0$. Das Problem dieses Kapitels besteht darin zu ermitteln, ob in der Nähe eines Punktes von $Z$, der Satz $Z$ mit dem Graphen einer Funktion $y = \varphi(x)$ übereinstimmt und in diesem Fall seine Ableitungen berechnet.

::grafico{curve="2*tan(t)/(1+tan(t)^3),2*tan(t)^2/(1+tan(t)^3),-1.53,1.56" segmenti="0.5,-1.8,0.5,2" punti="0.5,-1.0575,pieno;0.5,0.1271,pieno;0.5,0.9304,pieno" xmin=-2 xmax=2 ymin=-1.8 ymax=2 uguale=1 titolo="Die Kurve $x^3 + y^3 - 2xy = 0$: Die Gerade $x = \dfrac{1}{2}$ trifft sie in drei Punkten, so dass die Kurve nicht das Diagramm einer Funktion $y = \varphi(x)$ ist"}

:::

:::definizione{#funzione-definita-implicitamente titolo="Implizit definierte Funktion"}
Sowohl $(x_0, y_0) \in Z$. Eine Funktion $\varphi : I \to \mathbb{R}$, mit $I$ um $x_0$, ist **implizit definiert** durch Gleichung $F(x, y) = 0$ in der Nähe von $(x_0, y_0)$ wenn
$$
\begin{cases}
\varphi(x_0) = y_0 \\[4pt]
F(x, \varphi(x)) = 0 \quad \text{für alle } x \in I .
\end{cases}
$$
Die Vorstellung ist **lokal**: Die gleiche Gleichung kann verschiedene Funktionen nahe verschiedenen Punkten der Kurve definieren, und in der Nähe von einigen Punkten kann sie keine definieren.
:::

:::esempio{titolo="Lokale Darstellung eines Kreises als Funktionsgraph"}
Für $F(x, y) = x^2 + y^2 - 1$ ist der Nullsatz der Einheitskreis, der **nicht der Graph**einer Funktion $y = \varphi(x)$ ist: jeder $x \in (-1, 1)$ entspricht*zwei* Punkten der Kurve. In der Nähe des Punktes $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$ fällt die Kurve mit dem Graphen von $\varphi(x) = \sqrt{1 - x^2}$ zusammen; in der Nähe von $\left( \dfrac{3}{5}, -\dfrac{4}{5} \right)$ mit dem Graphen von $-\sqrt{1 - x^2}$. Bei $(1, 0)$ **keine Funktion** von $x$ beschreibt die Kurve, weil jede Umgebung von $(1, 0)$ für einen und denselben Wert $x < 1$ zwei Punkte des Kreises enthält.

::grafico{f="sqrt(1-x*x)" xmin=-1.6 xmax=1.6 ymin=-0.3 ymax=1.4 uguale=1 punti="0.6,0.8,pieno" titolo="Der obere Zweig des Umfanges: Nähe $\left(\dfrac{3}{5}, \dfrac{4}{5}\right)$ ist die Kurve das Diagramm von $y = \sqrt{1 - x^2}$"}

:::

:::osservazione
Im Allgemeinen ist es nicht möglich, $F(x, y) = 0$ für $y$ algebraisch zu lösen. Die Gleichung $y^5 + y + x = 0$ weist jedem $x$ *einen und nur einem* $y$ zu, da die Funktion $y \mapsto y^5 + y$ streng ansteigt und alle reellen Werte nimmt; die Lösung $y = \varphi(x)$ kann jedoch nicht in elementaren Funktionen geschrieben werden. Der **Satz über implizite Funktionen**garantiert Existenz, lokale Eindeutigkeit und Regularität der impliziten Funktion*ohne*, die sie ausstellt, und sie liefert ihre Ableitungen.
:::

## Der Satz über implizite Funktionen

::::teorema{#teorema-di-dini titolo="Satz über implizite Funktionen in zwei Variablen"}
$F$ von der Klasse $C^1$ auf einem offenen Satz $A \subseteq \mathbb{R}^2$ und $(x_0, y_0) \in A$ so sein, dass
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_y(x_0, y_0) \neq 0 .
\end{cases}
$$
Dann gibt es eine Umgebung $I$ von $x_0$, ein Viertel $J$ von $y_0$ und eine **unique Funktion** $\varphi : I \to J$, so dass $\varphi(x_0) = y_0$ und $F(x, \varphi(x)) = 0$ für jeden $x \in I$. Zusätzlich ist $\varphi$ **Klasse** $C^1$ in $I$ und
$$
\varphi'(x) = -\,\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))} .
$$
Das Theorem wird in zwei Stufen verwendet: zuerst werden die beiden Bedingungen am gegebenen Punkt überprüft, dann wird $\varphi'(x_0) = -\dfrac{F_x(x_0, y_0)}{F_y(x_0, y_0)}$ aus den Werten der partiellen Ableitungen an der Stelle berechnet, *ohne* wissend $\varphi$.

:::dimostrazione
Let $F_y(x_0, y_0) > 0$ (im gegenteiligen Fall wendet man das Argument auf $-F$) an. Da $F_y$ stetig ist, existiert durch die **Vorzeichenerhaltungseigenschaft** ein Rechteck $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b] \subseteq A$, auf dem $F_y > 0$. Für jedes feste $x$ erhöht sich die Funktion $y \mapsto F(x, y)$ daher streng auf $[y_0 - b, y_0 + b]$. Da $F(x_0, y_0) = 0$ haben wir $F(x_0, y_0 - b) < 0 < F(x_0, y_0 + b)$; durch die Stetigkeit von $F$ gibt es dann $\delta \in (0, a]$ solcher,
$$
F(x, y_0 - b) < 0 < F(x, y_0 + b) \qquad \text{für alle } x \in I = (x_0 - \delta,\, x_0 + \delta) .
$$
Für festes $x \in I$, das stetige Funktions $y \mapsto F(x, y)$ Änderungszeichen an den Endpunkten von $[y_0 - b, y_0 + b]$, daher durch **Bozenanos Satz** gibt es $y \in (y_0 - b, y_0 + b)$ mit $F(x, y) = 0$; solche $y$ ist einzigartig durch strenge Monotonizität, und wir setzen $\varphi(x) = y$.

::grafico{f="sqrt(1-x*x)" segmenti="0.4,0.5,0.8,0.5;0.4,1.1,0.8,1.1;0.4,0.5,0.4,1.1;0.8,0.5,0.8,1.1" punti="0.6,0.8,pieno" etichette="0.47,0.43,F < 0;0.47,1.15,F > 0;0.85,0.95,R" xmin=-0.2 xmax=1.4 ymin=-0.15 ymax=1.35 uguale=1 titolo="Fall $F(x, y) = x^2 + y^2 - 1$ in der Nähe von $(x_0, y_0) = \left(\dfrac{3}{5}, \dfrac{4}{5}\right)$: Im Rechteck $R$ ist die Funktion negativ auf der Unterseite und positiv auf der Oberseite, und für jede $x$ ist die Null einzigartig"}

Für die Formel für die Ableitung betrachten wir den Differenzquotient. Platz $P = (x, \varphi(x))$ und $v = (h, \varphi(x + h) - \varphi(x))$, die Punkte $P$ und $P + v$ gehören zum Rechteck und $F(P) = F(P + v) = 0$; für den **Mittelwertsatz der Differentialrechnung** entlang des Segments angewendet gibt es einen Punkt $Q_h$ des Segments, in dem
$$
0 = F(P + v) - F(P) = F_x(Q_h)\, h + F_y(Q_h) \bigl( \varphi(x + h) - \varphi(x) \bigr) ,
$$
somit
$$
\frac{\varphi(x + h) - \varphi(x)}{h} = -\,\frac{F_x(Q_h)}{F_y(Q_h)} .
$$
Bei $R$ ist die Funktion $|F_x|$ beschränkt und $F_y$ hat ein positives Minimum, daher ist der Differenzquotienten beschränkt und $\varphi(x + h) \to \varphi(x)$ als $h \to 0$: $\varphi$ stetig. $Q_h \to (x, \varphi(x))$ als $h \to 0$, und seit $F_x$ und $F_y$ sind stetig der Unterschied Quotient neigt zu $-\dfrac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$. $\varphi$ ist somit mit dem angegebenen Ableitung, das als Zusammensetzung von stetigen Funktionen stetig ist, differenzierbar, daher ist $\varphi$ der Klasse $C^1$.
:::
::::

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Wenn $g$ stetig auf $[a, b]$ und $g(a)\, g(b) < 0$ ist, gibt es $c \in (a, b)$ mit $g(c) = 0$.
:::

:::richiamo{titolo="Mittelwertsatz von Lagrange entlang einer Strecke"}
Wenn $F$ an einer offenen Menge mit den Endpunkten $P$ und $P + v$ differenzierbar ist, gibt es $t \in (0, 1)$ solcher Werte $F(P + v) - F(P) = \nabla F(P + t\,v) \cdot v$.
:::

:::esempio{titolo="Anwendung auf den Kreis"}
$F(x, y) = x^2 + y^2 - 1$ auf der $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$. Wir haben $F\!\left( \dfrac{3}{5}, \dfrac{4}{5} \right) = \dfrac{9}{25} + \dfrac{16}{25} - 1 = 0$ und $F_y\!\left( \dfrac{3}{5}, \dfrac{4}{5} \right) = \dfrac{8}{5} \neq 0$, daher gilt der **Satz über implizite Funktionen** und
$$
\varphi'\!\left( \tfrac{3}{5} \right)
= -\,\frac{F_x}{F_y}
= -\,\frac{2 \cdot \dfrac{3}{5}}{2 \cdot \dfrac{4}{5}}
= -\,\frac{3}{4} .
$$
Der Wert fällt mit dem hier bekannten Ableitung $\sqrt{1 - x^2}$ bei $x = \dfrac{3}{5}$ zusammen, das Theorem ergibt das gleiche Ergebnis, auch wenn die explizite Form *nicht* existiert.
:::

:::osservazione{#scambio-delle-variabili titolo="Vertauschung der Variablen"}
Das Theorem hat die Rollen $x$ und $y$ **ausgetauscht**: wenn $F(x_0, y_0) = 0$ und $F_x(x_0, y_0) \neq 0$, nahe dem Punkt, ist die Kurve das Diagramm einer Funktion $x = \psi(y)$ mit $\psi'(y) = -\dfrac{F_y}{F_x}$. An den Punkten der Kurve, wo $F_y = 0$ und $F_x \neq 0$ die Kurve also lokal ein Graph bleibt, in Bezug auf die andere Variable, und die Tangente ist **vertikal**. An den Punkten, an denen $F_x$ und $F_y$ sind *beide*Null das Theorem liefert keine Informationen, in beide Richtungen: diese Punkte werden**singulär** genannt und müssen direkt untersucht werden.

::grafico{curve="cos(t),sin(t),0,6.29" segmenti="1,-1.3,1,1.3" punti="1,0,pieno" xmin=-1.6 xmax=2 ymin=-1.4 ymax=1.4 uguale=1 titolo="Der Umfang $x^2 + y^2 = 1$ in Punkt $(1, 0)$: $F_y = 0$ und $F_x = 2$, Tangente ist vertikal und nahe dem Punkt die Kurve ist das Diagramm von $x = \sqrt{1 - y^2}$"}

:::

:::attenzione
Die Bedingung $F_y(x_0, y_0) \neq 0$ ist *ausreichend*, nicht *notwendig*. Für $F(x, y) = (y - x^2)^2$ ist der Gradient an jedem Punkt des Nullsatzes Null, und dennoch ist der Wert der Graph der Funktion $y = x^2$. Wenn die Voraussetzungen nicht erfüllt sind, ist die Existenz der impliziten Funktion **nicht ausgeschlossen**: Es muss durch das Studium der Gleichung entschieden werden.
:::

## Höhere Ableitungen der impliziten Funktion

:::proposizione{#derivata-seconda-implicita titolo="Zweite Ableitung der impliziten Funktion"}
Wenn $F$ der Klasse $C^2$ entspricht und der Satz über implizite Funktionen gilt, ist die implizite Funktion $\varphi$ **der Klasse** $C^2$ und
$$
\varphi''(x) = -\,\frac{F_{xx} F_y^2 - 2 F_{xy} F_x F_y + F_{yy} F_x^2}{F_y^3} ,
$$
mit allen partiellen Ableitungen, die bei $(x, \varphi(x))$ bewertet wurden. Die Formel wird durch Differenzieren in Bezug auf $x$ der Identität $\varphi' = -\dfrac{F_x}{F_y}$ mit der **Kettenregel** und Substitution $\varphi'$ wieder erhalten. An den Punkten, wo $\varphi'(x_0) = 0$, das heißt $F_x(x_0, y_0) = 0$, die Formel reduziert sich auf
$$
\varphi''(x_0) = -\,\frac{F_{xx}(x_0, y_0)}{F_y(x_0, y_0)} .
$$
:::

:::richiamo{titolo="Kettenregel"}
Wenn $F$ differenzierbar ist und $t \mapsto (x(t), y(t))$ differenzierbar ist, dann ist $h(t) = F(x(t), y(t))$ differenzierbar und $h'(t) = F_x\, x'(t) + F_y\, y'(t)$.
:::

:::esempio{titolo="Die Identität differenzieren"}
In den Übungen ist es sinnvoll, **die Identität zweimal zu holen** $F(x, \varphi(x)) = 0$ anstatt die Formel anzuwenden. Für den Kreis $x^2 + y^2 = 1$, mit $y = \varphi(x)$, ergibt die erste Differenzierung $2x + 2y\,y' = 0$, von dem $y' = -\dfrac{x}{y}$. Wieder unterscheidend erhalten wir $2 + 2(y')^2 + 2y\,y'' = 0$, daher
$$
y'' = -\,\frac{1 + (y')^2}{y}
= -\,\frac{1 + \dfrac{x^2}{y^2}}{y}
= -\,\frac{x^2 + y^2}{y^3}
= -\,\frac{1}{y^3} ,
$$
wobei der letzte Schritt die **Gleichung der Kurve** verwendet.
:::

:::osservazione{#studio-locale-implicita titolo="Lokale Untersuchung der impliziten Funktion"}
Die ersten und zweiten Ableitungen ermöglichen es, $\varphi$ *ohne* zu kennen. Das Vorzeichen $\varphi' = -\dfrac{F_x}{F_y}$ entlang der Kurve gibt die **Monotonizität**an; die**stationäre Punkte** von $\varphi$ sind die Punkte der Kurve, wo $F_x = 0$ (mit $F_y \neq 0$) und an solchen Punkten das Vorzeichen $\varphi''(x_0) = -\dfrac{F_{xx}}{F_y}$ entscheidet, ob $x_0$ ein lokaler Maximalpunkt ($\varphi'' < 0$) oder ein lokaler Minimalpunkt ($\varphi'' > 0$) ist. Das Vorzeichen $\varphi''$ gibt auch die **Konkavität** des Asts der Kurve an.
:::

## Tangente an eine Niveaulinie

:::proposizione{#retta-tangente-implicita titolo="Tangente an eine implizit definierte Kurve"}
$F$ werden von der Klasse $C^1$, $F(x_0, y_0) = 0$ und $\nabla F(x_0, y_0) \neq (0, 0)$. Die **tangente Linie** zur Niveaulinie bei $(x_0, y_0)$ hat die Gleichung
$$
F_x(x_0, y_0)\,(x - x_0) + F_y(x_0, y_0)\,(y - y_0) = 0 .
$$
Wenn $F_y(x_0, y_0) \neq 0$ diese Linie mit der Tangente zur Graphen der impliziten Funktion übereinstimmt, $y = y_0 + \varphi'(x_0)(x - x_0)$, seit $\varphi'(x_0) = -\dfrac{F_x}{F_y}$; wenn $F_y(x_0, y_0) = 0$ und $F_x(x_0, y_0) \neq 0$, ist die Linie **vertikal**, $x = x_0$. Die Gradientenform behandelt daher beide Fälle mit einer **-Single-Gleichung**.
:::

:::esempio
Tangent Linie zur Kurve $x^2 + 3y^2 = 4$ an der Spitze $(1, 1)$. Die Einstellung $F(x, y) = x^2 + 3y^2 - 4$, wir haben $F(1, 1) = 0$, $F_x(1, 1) = 2$ und $F_y(1, 1) = 6$, daher ist die Tangente
$$
2(x - 1) + 6(y - 1) = 0,
\qquad \text{also} \qquad
x + 3y = 4 .
$$

::grafico{curve="2*cos(t),2/sqrt(3)*sin(t),0,6.29;t,(4-t)/3,-1.5,4" vettori="1,1,1.5,2.5,∇F" punti="1,1,pieno" xmin=-2.5 xmax=4.2 ymin=-1.6 ymax=2.8 uguale=1 titolo="Ellipse $x^2 + 3y^2 = 4$, die Tangente $x + 3y = 4$ in Punkt $(1, 1)$ (gestrichelt) und die Gradiente $\nabla F(1, 1) = (2, 6)$, in kleinerem Maßstab gezeichnet, orthogonal zu Tangente"}

:::

:::osservazione{#gradiente-ortogonale titolo="Der Gradient steht senkrecht auf den Niveaulinien"}
Die Gleichung der Tangente kann $\nabla F(x_0, y_0) \cdot (x - x_0,\; y - y_0) = 0$ geschrieben werden: Der Gradient ist **orthogonal** zur Tangente, also zur Niveaulinie. Diese Eigenschaft wird im Kapitel über eingeschränkte Maxima und Minima wieder aufgegriffen, wo sie der **Methode von Lagrange Multiplikatoren** zugrunde liegt.
:::

## Der Satz über implizite Funktionen in drei Variablen

:::teorema{#teorema-di-dini-tre-variabili titolo="Satz über implizite Funktionen in drei Variablen"}
$F$ von der Klasse $C^1$ auf einem offenen Satz $A \subseteq \mathbb{R}^3$ und $P_0 = (x_0, y_0, z_0) \in A$ so sein, dass
$$
\begin{cases}
F(x_0, y_0, z_0) = 0 \\[4pt]
F_z(x_0, y_0, z_0) \neq 0 .
\end{cases}
$$
Dann gibt es eine Umgebung $U$ von $(x_0, y_0)$ und eine **unique Funktion** $g : U \to \mathbb{R}$ der Klasse $C^1$, so dass $g(x_0, y_0) = z_0$ und $F(x, y, g(x, y)) = 0$ in $U$, mit
$$
g_x = -\,\frac{F_x}{F_z},
\qquad
g_y = -\,\frac{F_y}{F_z},
$$
wenn die partiellen Ableitungen von $F$ bei $(x, y, g(x, y))$ bewertet werden. Der Beweis wiederholt den für den zwei-variablen Fall, wobei die Variable $x$ durch das Paar $(x, y)$ ersetzt wird; die Formeln folgen durch die Differentiation der Identität $F(x, y, g(x, y)) = 0$ in Bezug auf $x$ und in Bezug auf $y$. Der Satz besagt, dass nahe $P_0$ die Ebene Oberfläche $F = 0$ ist die **graph einer Funktion von zwei Variablen**, deren partielle Ableitungen bei $(x_0, y_0)$ berechnet werden können.
:::

:::proposizione{#piano-tangente-implicito titolo="Tangentialebene an eine Niveaufläche"}
Unter den Voraussetzungen des Theorems ist die **Tangentialebene** zur Oberfläche $F = 0$ bei $P_0$ die Tangentialebene zum Graphen von $g$,
$$
z = z_0 + g_x(x_0, y_0)(x - x_0) + g_y(x_0, y_0)(y - y_0) ,
$$
die nach dem Ersetzen der Formeln für $g_x$ und $g_y$
$$
F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) + F_z(P_0)(z - z_0) = 0 .
$$
Diese Form gilt an jedem Punkt der Oberfläche mit $\nabla F(P_0) \neq (0,0,0)$, *egal* die Variable, für die das Theorem gilt: $F$ ist der **Normalenvektor** zur Tangentialebene, also ist **Orthogonal** die Ebene.
:::

:::esempio
Tangent-Ebene zur Kugel $x^2 + y^2 + z^2 = 9$ an der Stelle $(1, 2, 2)$. Einstellung $F(x, y, z) = x^2 + y^2 + z^2 - 9$, wir haben $F(1, 2, 2) = 0$ und $\nabla F(1, 2, 2) = (2, 4, 4) \neq (0,0,0)$, daher ist die Tangentialebene
$$
2(x - 1) + 4(y - 2) + 4(z - 2) = 0,
\qquad \text{also} \qquad
x + 2y + 2z = 9 .
$$
Da $F_z(1,2,2) = 4 \neq 0$ ist die Kugel nahe dem Punkt die **Grafik einer Funktion** $z = g(x, y)$ mit $g_x(1, 2) = -\dfrac{2}{4} = -\dfrac{1}{2}$ und $g_y(1, 2) = -1$.
:::

## Gleichungssysteme und Jacobi-Matrix

:::teorema{#dini-per-sistemi titolo="Satz über implizite Funktionen für Gleichungssysteme"}
$F, G$ von der Klasse $C^1$ auf einer offenen Teilmenge von $\mathbb{R}^3$ und $P_0 = (x_0, y_0, z_0)$ eine Lösung des Systems sein lassen
$$
\begin{cases}
F(x, y, z) = 0 \\[4pt]
G(x, y, z) = 0 .
\end{cases}
$$
Wenn der **Jacobi-Determinante** in Bezug auf die Variablen $(y, z)$ bei $P_0$ ungleich Null ist,
$$
\frac{\partial(F, G)}{\partial(y, z)}(P_0)
= \det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix}(P_0) \neq 0 ,
$$
dann bei $P_0$ definiert das System zwei Funktionen $y = y(x)$ und $z = z(x)$ der Klasse $C^1$ mit $y(x_0) = y_0$ und $z(x_0) = z_0$. Geometrisch ist der Schnittpunkt der beiden ebenen Flächen bei $P_0$ eine **Kurve**, parametrisiert durch $x$. Die Ableitungen $y'(x_0)$ und $z'(x_0)$ werden durch Differenzieren der beiden Identitäten in Bezug auf $x$ und Lösung des resultierenden **linearen Systems** gewonnen. Die gleiche Aussage gilt im Allgemeinen für $m$ Gleichungen in $n + m$ Variablen: Wenn an der Stelle der Block der Jacobi-Matrix entspricht den $m$ Variablen als abhängig gewählt hat nicht Null Determinant, das System definiert sie als $C^1$ Funktionen der anderen $n$.
:::

:::esempio
Das System der Gleichungen
$$
\begin{cases}
x^2 + y^2 - z - 1 = 0 \\[4pt]
x + y + z - 3 = 0
\end{cases}
$$
hat die Lösung $P_0 = (1, 1, 1)$. Die Jacobi-Determinante in Bezug auf $(y, z)$ bei $P_0$ ist
$$
\det \begin{pmatrix} 2y & -1 \\ 1 & 1 \end{pmatrix}_{(1,1,1)} = 2 + 1 = 3 \neq 0 ,
$$
Das System **definiert daher in der Nähe von $P_0$ die Werte** $y = y(x)$ und $z = z(x)$. Die Differentiation der beiden Gleichungen in Bezug auf $x$ erhalten wir, an der Stelle,
$$
\begin{cases}
2 + 2\,y'(1) - z'(1) = 0 \\[4pt]
1 + y'(1) + z'(1) = 0 ,
\end{cases}
$$
und das Hinzufügen der beiden Gleichungen ergibt $3 + 3\,y'(1) = 0$, also $y'(1) = -1$ und $z'(1) = 0$.
:::
