---
titolo: "Doppel- und Dreifachintegrale"
sommario: "Wie integriert man Funktionen von zwei oder drei Variablen? Wir führen Mehrfachintegrale auf einfache Integrale zurück, vereinfachen das Integrationsgebiet durch Variablentransformationen und berechnen Flächeninhalte, Volumina, Massen und Schwerpunkte."
---

## Das Doppelintegral über Rechtecke

:::definizione{#integrale-doppio titolo="Doppelintegral über ein Rechteck"}
$R = [a, b] \times [c, d]$ sei ein Rechteck und $f : R \to \mathbb{R}$ sei beschränkt. Wir unterteilen $R$ in Subrekte $R_{ij}$ mit einem Raster von Punkten, wählen einen Punkt $(\xi_{ij}, \eta_{ij})$ in jeder $R_{ij}$ und bilden die **Riemann Summe**
$$
S = \sum_{i,j} f(\xi_{ij}, \eta_{ij}) \, \operatorname{Area}(R_{ij}) .
$$
Wenn die Summen, da die Abmessungen der Subrektecke auf $0$ neigen, ein und dieselbe Zahl für *jede*Wahl der Punkte neigen, $f$ ist**integrierbar**auf $R$ und diese Zahl ist die**Doppelintegral**
$$
\iint_R f(x, y)\, dx\, dy .
$$
Jede Funktion stetig auf $R$ ist integrierbar, und die Integrierbarkeit bleibt erhalten, wenn $f$ stetig ist, außer auf einer endlichen Anzahl von regulären Kurven. Für $f \geq 0$ ist das Integral das Volumen des Festkörpers, der zwischen dem Rechteck $R$ und dem Graphen $f$ liegt, genauso wie in einer Variable das Integral einer positiven Funktion der Bereich unter dem Graphen ist.

::grafico{xmin=-0.3 xmax=5.4 ymin=-0.4 ymax=3.2 area="2;1.5;3.25;4" segmenti="1,0.5,1,2.5;1.75,0.5,1.75,2.5;2.5,0.5,2.5,2.5;3.25,0.5,3.25,2.5;4,0.5,4,2.5;1,0.5,4,0.5;1,1,4,1;1,1.5,4,1.5;1,2,4,2;1,2.5,4,2.5" punti="3.6,1.75" etichette="4.12,1.68,(ξᵢⱼ, ηᵢⱼ)" titolo="Eine Unterteilung des Rechtecks $R$ in Unterwinkel: Im Unterwinkel $R_{ij}$ wird ein Punkt $(\xi_{ij}, \eta_{ij})$ gewählt"}

:::

:::teorema{#teorema-di-fubini titolo="Satz von Fubini für Rechtecke"}
Wenn $f$ auf $R = [a, b] \times [c, d]$ stetig ist, dann
$$
\iint_R f(x, y)\, dx\, dy
= \int_a^b \left( \int_c^d f(x, y)\, dy \right) dx
= \int_c^d \left( \int_a^b f(x, y)\, dx \right) dy .
$$
Das Theorem reduziert das Doppelte auf **zwei aufeinander folgende einzelne Integrale**: In der inneren Integralen wird eine Variable fixiert und wir integrieren in Bezug auf die andere, dann wird das Ergebnis, das eine Funktion einer einzelnen Variable ist, wiederum integriert. Der Beweis wird durch die Gruppierung der Riemann Summen nach Spalten oder Reihen, und wir beziehen uns auf Standard-Lehrbücher für sie. Die beiden Integrationsbefehle geben **derselbe Wert**, dann wählen Sie die Reihenfolge, in der die Berechnungen sind einfacher.
:::

:::esempio{titolo="Rückführung auf ein iteriertes Integral über ein Rechteck"}
$$
\begin{aligned}
\iint_{[0,1] \times [0,2]} x y^2 \, dx\, dy
&= \int_0^1 \left( \int_0^2 x y^2 \, dy \right) dx
= \int_0^1 x \cdot \frac{8}{3} \, dx \\[6pt]
&= \frac{8}{3} \cdot \frac{1}{2} = \frac{4}{3}
\end{aligned}
$$
Im inneren Integral $x$ ist ein **konstant**, daher kann es aus dem Integral herausfaktoriert werden; was bleibt, ist $\displaystyle\int_0^2 y^2\, dy = \dfrac{8}{3}$.
:::

:::teorema{#variabili-separate titolo="Funktionen mit getrennten Variablen"}
Wenn $f(x, y) = g(x)\, h(y)$ mit $g$ stetig auf $[a, b]$ und $h$ stetig auf $[c, d]$, dann
$$
\iint_{[a,b] \times [c,d]} g(x)\, h(y)\, dx\, dy
= \left( \int_a^b g(x)\, dx \right) \left( \int_c^d h(y)\, dy \right) .
$$
Es folgt aus **Fubinis Satz**, da im inneren Integral der Faktor, der nicht von der Variable der Integration abhängig ist, aus dem Integral heraus berücksichtigt werden kann. Das Ergebnis enthält *nur* auf Rechtecken: auf einer allgemeinen Definitionsmenge hängen die Integrationsgrenzen des inneren Integrals von der anderen Variable ab und die Factorisierung ist nicht möglich.
:::

## Normalbereiche und Rückführung auf eindimensionale Integrale

:::definizione{#dominio-normale titolo="Normalbereich"}
Ein Satz $D \subseteq \mathbb{R}^2$ ist eine normale **Definitionsmenge** im Vergleich zur Achse $x$, wenn zwei fortlaufende Funktionen $g_1, g_2 : [a, b] \to \mathbb{R}$ mit $g_1 \leq g_2$ so bestehen, dass
$$
D = \left\{ (x, y) :
\begin{cases}
a \leq x \leq b \\
g_1(x) \leq y \leq g_2(x)
\end{cases}
\right\} .
$$
Die Definitionsmenge ist in Bezug auf die $y$-Achse normal, wenn sie in der gleichen Weise mit den Rollen ausgetauscht beschrieben wird: $c \leq y \leq d$ und $h_1(y) \leq x \leq h_2(y)$. Eine normale Definitionsmenge im Vergleich zu $x$ wird durch vertikale Segmente durchquert, die aus dem Diagramm von $g_1$ eindringen und aus dem Diagramm von $g_2$; diese Beschreibung liefert direkt die **Integrationsextremen**. Die Scheibe und das Dreieck sind in Bezug auf beide Achsen normal; viele Regionen, die nicht normal sind, können in eine Vereinigung von Normalbereichen aufgeteilt werden.

::grafico{xmin=-0.4 xmax=4.8 ymin=-0.6 ymax=3.6 area="2.6+0.5*sin(x);0.4+0.15*(x-2.5)^2;0.8;4" curve="t,0.4+0.15*(t-2.5)^2,0.8,4;2.2,t,0.4135,3.0043;t,2.6+0.5*sin(t),0.8,4" segmenti="0.8,0,0.8,2.959;4,0,4,2.222" etichette="0.75,-0.45,a;3.95,-0.45,b;2.9,0.75,y = g₁(x);2.9,3.05,y = g₂(x)" titolo="Eine normale Definitionsmenge im Vergleich zur Achse $x$: Das vertikale Segment am Abszisse $x$ tritt aus dem Diagramm $g_1$ hervor und kommt aus dem Diagramm $g_2$"}

:::

:::teorema{#riduzione-domini-normali titolo="Integrationsformeln für Normalbereiche"}
Sowohl $f$ stetig auf $D$.

- Wenn $D$ in Bezug auf die $x$-Achse, mit $a \leq x \leq b$ und $g_1(x) \leq y \leq g_2(x)$, normal ist, dann
$$
\iint_D f(x, y)\, dx\, dy
= \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y)\, dy \right) dx .
$$
- Wenn $D$ in Bezug auf die $y$-Achse, mit $c \leq y \leq d$ und $h_1(y) \leq x \leq h_2(y)$, normal ist, dann
$$
\iint_D f(x, y)\, dx\, dy
= \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x, y)\, dx \right) dy .
$$

Die äußere Variable reicht über ein *fixed* Intervall, während die Integrationsgrenzen des inneren Integrals Funktionen der äußeren Variable sind. Der erste Schritt jeder Übung ist daher die **Beschreibung des Definitionsmengen in normaler Form**, mit einer Skizze der Region, um die Funktionen $g_1$ und $g_2$ abzulesen.
:::

:::esempio{titolo="Gebiet zwischen einer Parabel und einer Geraden"}
$D$ ist die Region zwischen der Parabel $y = x^2$ und der Linie $y = x$. Die beiden Kurven kreuzen sich, wo $x^2 = x$, das heißt, bei $x = 0$ und $x = 1$, und für $0 \leq x \leq 1$ haben wir $x^2 \leq x$. Die Definitionsmenge ist **normal in Bezug auf die** $x$-Achse:
$$
D = \left\{ (x, y) :
\begin{cases}
0 \leq x \leq 1 \\
x^2 \leq y \leq x
\end{cases}
\right\} ,
\qquad
\iint_D f \, dx\, dy = \int_0^1 \left( \int_{x^2}^{x} f(x, y)\, dy \right) dx .
$$

::grafico{xmin=-0.4 xmax=1.6 ymin=-0.3 ymax=1.5 uguale=1 f="x^2;x" area="x;x^2;0;1" segmenti="0.6,0.36,0.6,0.6" punti="0,0;1,1" etichette="1.2,0.95,y = x;0.9,1.38,y = x²" titolo="Die Definitionsmenge zwischen Parabel $y = x^2$ und Gerade $y = x$: Jedes vertikale Segment kommt aus der Parabel und geht aus der Geraden"}

:::

:::osservazione{#scambio-ordine titolo="Vertauschung der Integrationsreihenfolge"}
Wenn eine Definitionsmenge in Bezug auf beide Achsen normal ist, geben die beiden Reduktionsformeln den gleichen Wert an, daher kann die **Ordnung der Integration** durch Neuschreiben der Definitionsmenge in der anderen Form geändert werden. Die Änderung ist nützlich, wenn das angegebene innere Integral nicht in elementarer Form berechnet werden kann: die Funktion $e^{y^2}$ hat keine elementare Stammfunktion gegenüber $y$, so dass das Integral $\displaystyle\int_0^1 \int_x^1 e^{y^2}\, dy\, dx$ durch Integration zuerst in Bezug auf $x$ berechnet wird. Um die Bestellung auszutauschen, wird die Region, die von den angegebenen Extremen beschrieben wird, gezeichnet und im Vergleich zur anderen Achse wieder beschrieben; die Extreme *nicht* werden mechanisch ausgetauscht.

::grafico{xmin=-0.4 xmax=1.6 ymin=-0.3 ymax=1.4 uguale=1 f="x" area="1;x;0;1" segmenti="0,1,1,1;0.35,0.35,0.35,1;0,0.7,0.7,0.7" etichette="1.1,0.85,y = x" titolo="Die Region $0 \leq x \leq 1$, $x \leq y \leq 1$ ist in zwei Richtungen gelesen: das vertikale Segment von $y = x$ bis $y = 1$, das horizontale von $x = 0$ bis $x = y$"}

:::

## Eigenschaften des Doppelintegrals

:::teorema{#proprieta-integrale titolo="Linearität, Additivität und Monotonie"}
$f$ und $g$ werden auf $D$ integriert und $\alpha, \beta \in \mathbb{R}$.

- **Linearität**: $\displaystyle\iint_D (\alpha f + \beta g)\, dx\, dy = \alpha \iint_D f\, dx\, dy + \beta \iint_D g\, dx\, dy$.
- **Definitionsmenge-Zusatz**: Wenn $D = D_1 \cup D_2$ mit $D_1$ und $D_2$ ohne gemeinsame interne Punkte, dann $\displaystyle\iint_D f\, dx\, dy = \iint_{D_1} f\, dx\, dy + \iint_{D_2} f\, dx\, dy$.
- **Monotonie**: wenn $f \leq g$ von $D$, dann $\displaystyle\iint_D f\, dx\, dy \leq \iint_D g\, dx\, dy$; insbesondere $\displaystyle\left| \iint_D f\, dx\, dy \right| \leq \iint_D |f|\, dx\, dy$.

Die Eigenschaften sind dieselben wie für das Integral in einer Variable und werden auf Riemann-Summe in gleicher Weise nachgewiesen. Linearität erlaubt die Integration einer Summe nach Termen; die zusätzliche Wirkung erlaubt die Aufteilung einer nicht normalen Region in eine Einheit Normalbereichn und die Integration jedes einzelnen Stücks; die Monotonie liefert Schätzungen, wenn eine explizite Berechnung nicht möglich ist.
:::

## Variablentransformation

:::teorema{#cambiamento-di-variabili titolo="Variablentransformation und Funktionaldeterminante"}
$\Phi(u, v) = \bigl( x(u, v),\, y(u, v) \bigr)$ eine Transformation der Klasse $C^1$ sein, injizierend im Inneren einer Definitionsmenge $D'$ der $uv$-Ebene, mit Bild $D = \Phi(D')$, und lassen
$$
J(u, v) = \det
\begin{pmatrix}
\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[10pt]
\dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}
\end{pmatrix}
\neq 0
$$
im Innenraum von $D'$. Dann für jeden $f$ stetigen auf $D$,
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f\bigl( x(u, v),\, y(u, v) \bigr)\, |J(u, v)|\, du\, dv .
$$
Der Determinant $J$ wird als **Jakob**der Transformation bezeichnet und sein Absolutwert misst, wie die Transformation**die Flächen ausdehnt**: Ein kleines Rechteck von Fläche $du\, dv$ in der $uv$-Ebene wird einer Fläche von etwa $|J|\, du\, dv$ zugeordnet. Das Theorem ist das zwei-variable Analoga von **Integration durch Substitution** und wird verwendet, wenn neue Variablen die Definitionsmenge in ein Rechteck verwandeln oder die Funktion vereinfachen: eine Definitionsmenge, die von den Kurven $xy = 1$, $xy = 4$, $y = x$, $y = 4x$ beschränkt wird, wird zum Quadrat $[1, 4] \times [1, 4]$ in den Variablen $u = xy$ und $v = \dfrac{y}{x}$. Für den Beweis beziehen wir uns auf Standard-Lehrbücher.

::grafico{xmin=-0.3 xmax=3.5 ymin=-0.3 ymax=4.5 f="1/x;x;4*x" curve="t,4/t,0.85,3.5" area="4*x;1/x;0.5;1|4/x;x;1;2" punti="1,1;2,2;0.5,2;1,4" etichette="2.6,0.62,xy = 1;2.6,1.8,xy = 4;2.85,2.55,y = x;1.25,4.25,y = 4x" titolo="Die Region zwischen den Hyperbeln $xy = 1$, $xy = 4$ und den Geraden $y = x$, $y = 4x$: in den Variablen $u = xy$, $v = \dfrac{y}{x}$ wird das Quadrat $[1, 4] \times [1, 4]$"}

:::

:::osservazione
Wenn die neuen Variablen in Form $u = u(x, y)$, $v = v(x, y)$ angegeben werden, wird der Jacobi-Determinante der inversen Transformation erhalten, ohne die Formeln umzukehren, da die beiden Determinanten **reziprok** sind. Tatsächlich
$$
\det \frac{\partial(x, y)}{\partial(u, v)} = \left( \det \frac{\partial(u, v)}{\partial(x, y)} \right)^{\!-1} ,
$$
wobei jeder Ausdruck den Determinanten der Matrix der angegebenen partielle Ableitungen bezeichnet. Wir berechnen daher den bequemeren Determinanten und nehmen bei Bedarf seinen Gegenwert.
:::

:::esempio{titolo="Lineare Transformation für eine Ellipse"}
Um über die Ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \leq 1$ zu integrieren, setzen wir $x = a u$, $y = b v$. Die Transformation Karten der Einheit Scheibe $u^2 + v^2 \leq 1$ auf die Ellipse und seine Jacobi-Determinante ist
$$
J = \det
\begin{pmatrix}
a & 0 \\
0 & b
\end{pmatrix}
= ab ,
$$
$dx\, dy = ab\, du\, dv$. Der **Bereich der Ellipse** ist $ab \cdot \pi = \pi a b$, da die Einheitsscheibe eine Fläche von $\pi$ hat.
:::

:::teorema{#coordinate-polari titolo="Polarkoordinaten"}
Die Transformation
$$
\begin{cases}
x = \rho \cos\theta \\
y = \rho \sin\theta
\end{cases}
\qquad \rho \geq 0, \quad \theta \in [0, 2\pi)
$$
hat Jacobi-Determinante
$$
J = \det
\begin{pmatrix}
\cos\theta & -\rho \sin\theta \\
\sin\theta & \rho \cos\theta
\end{pmatrix}
= \rho ,
$$
somit
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f(\rho \cos\theta,\, \rho \sin\theta)\, \rho \, d\rho\, d\theta .
$$
**Polarkoordinaten** sind praktisch, wenn die Definitionsmenge eine Scheibe, ein Kreisring oder ein Kreissektor ist oder wenn die Funktion die Menge $x^2 + y^2$ seit $x^2 + y^2 = \rho^2$ enthält. Ein Kreis der Mitte der Ursprung und Radius $R$ wird das Rechteck $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$.

::grafico{xmin=-2.6 xmax=2.6 ymin=-2.3 ymax=2.4 uguale=1 area="sqrt(abs(4-x^2));-sqrt(abs(4-x^2));-2;-1|sqrt(abs(4-x^2));sqrt(abs(1-x^2));-1;1|-sqrt(abs(1-x^2));-sqrt(abs(4-x^2));-1;1|sqrt(abs(4-x^2));-sqrt(abs(4-x^2));1;2" curve="2*cos(t),2*sin(t),0,6.29;0.6216*t,0.7833*t,0,1.5;0.45*cos(t),0.45*sin(t),0,0.9;cos(t),sin(t),0,6.29" punti="0.932,1.175,pieno,P" etichette="0.2,0.85,ρ;0.55,0.18,θ" titolo="Die runde Krone $1 \leq \rho \leq 2$: Punkt $P$ hat Abstand vom Ursprung $\rho$ und Segment $OP$ bildet den Winkel $\theta$ mit der Halbachse $x$ positiv"}

:::

:::esempio{titolo="Integral über eine Kreisscheibe"}
$$
\begin{aligned}
\iint_{x^2 + y^2 \leq 1} e^{-(x^2 + y^2)} \, dx\, dy
&= \int_0^{2\pi} \left( \int_0^1 e^{-\rho^2} \rho \, d\rho \right) d\theta \\[6pt]
&= 2\pi \left[ -\frac{e^{-\rho^2}}{2} \right]_0^1
= \pi \left( 1 - \frac{1}{e} \right)
\end{aligned}
$$
In kartesischen Koordinaten die Funktion $e^{-x^2}$ *nicht* hat Stammfunktion elementare; in Polarkoordinaten der Faktor $\rho$ von Jacobsian führt macht **Integration sofort**, da $\rho\, e^{-\rho^2}$ hat primitiv $-\dfrac{e^{-\rho^2}}{2}$.
:::

:::attenzione
Das **area-Element**in Polarkoordinaten ist $\rho\, d\rho\, d\theta$,*nicht* $d\rho\, d\theta$. Ohne den Faktor $\rho$ würde der Bereich der Scheibe von Radius $R$ als $\displaystyle\int_0^{2\pi} \int_0^R d\rho\, d\theta = 2\pi R$ anstelle von $\pi R^2$ herauskommen.
:::

## Symmetrien

::::teorema{#simmetrie titolo="Ungerade Funktionen auf symmetrischen Gebieten"}
$D$ symmetrisch gegenüber der $y$-Achse, d.h. $(x, y) \in D$ *if und nur wenn* $(-x, y) \in D$, und $f$ auf $D$ stetig sein lassen.

- Wenn $f$ ist **ungerade** in $x$, d.h $f(-x, y) = -f(x, y)$, dann $\displaystyle\iint_D f \, dx\, dy = 0$.
- Wenn $f$ **pari** in $x$ ist, d.h. $f(-x, y) = f(x, y)$, dann $\displaystyle\iint_D f \, dx\, dy = 2 \iint_{D^+} f \, dx\, dy$, wo $D^+$ der Anteil von $D$ mit $x \geq 0$ ist.

Das gleiche gilt für die Rollen $x$ und $y$, die gegen symmetrische Definitionsmengen gegenüber der $x$-Achse ausgetauscht werden, und es gilt für Dreifachintegrale mit Symmetrien gegenüber den Koordinatenebenen. Das Theorem eliminiert ganze Terme *ohne Berechnung*: über die gesamte Einheitskreisscheibe entspricht das Integral $x^3 + 3$ $0 + 3\pi$, da $x^3$ in $x$ ungerade ist und die Konstante $3$ über den Bereich $\pi$ integriert ist.

::grafico{xmin=-1.8 xmax=1.8 ymin=-1.3 ymax=1.5 uguale=1 curve="cos(t),sin(t),0,6.29" area="sqrt(abs(1-x^2));-sqrt(abs(1-x^2));0;1" segmenti="-0.55,0.45,0.55,0.45" punti="0.55,0.45;-0.55,0.45" etichette="0.28,0.58,(x, y);-0.72,0.58,(−x, y);0.35,-0.5,D⁺;-0.6,-0.5,D⁻" titolo="Eine symmetrische Definitionsmenge im Vergleich zur Achse $y$: $(x, y)$ gehört zu $D$, wenn und nur wenn sie zu $(-x, y)$ gehört; in Farbe ist der Teil $D^+$ mit $x \geq 0$"}

:::dimostrazione
$D^+$ und $D^-$ seien die Teile $D$ mit $x \geq 0$ und $x \leq 0$; durch die zusätzliche Wirkung sei das Integral über $D$ die Summe der Integralen über die beiden Teile. Die Änderung der Variablen $u = -x$, $v = y$ hat einen Jacobi-Determinante von absolutem Wert $1$ und Karten $D^+$ auf $D^-$, also
$$
\iint_{D^-} f(x, y)\, dx\, dy = \iint_{D^+} f(-u, v)\, du\, dv .
$$
Wenn $f$ in $x$ ungerade ist, entspricht das letzte Integral $-\displaystyle\iint_{D^+} f(u, v)\, du\, dv$, also ist die Summe der beiden Beiträge **null**. Wenn $f$ sogar $x$ beträgt, sind die beiden Beiträge gleich und die Summe ist **zweimal** das Integral über $D^+$.
:::
::::

:::richiamo{titolo="Variablentransformation"}
Wenn $\Phi : D' \to D$ $C^1$, spritzt, mit Jacobi-Determinante $J \neq 0$ innerhalb $D'$, dann $\displaystyle\iint_D f\, dx\, dy = \iint_{D'} (f \circ \Phi)\, |J|\, du\, dv$.
:::

## Dreifachintegrale

:::definizione{#integrale-triplo titolo="Dreifachintegral"}
Das **Dreieck-Integral** $\displaystyle\iiint_E f(x, y, z)\, dx\, dy\, dz$ einer geschränkten Funktion über eine Region $E \subseteq \mathbb{R}^3$ wird durch Riemann Summen über Unterteilungen in rechteckige Kästen definiert, wie für das Doppelintegral, und jede Funktion stetig auf einem geschlossenen und geschränkten Bereich, der von regulären Oberflächen umgeben ist, ist integrierbar. Linearität, Additivität in Bezug auf den Bereich, Monotonizität und die Änderung der Variablen Theorem halten, mit der Jacobi-Determinante durch die Determinante der $3 \times 3$ Matrix der partiellen Ableitungen gegeben. Für $f = 1$ ist das Integral das **Volumen**von $E$; mit $f$ gleich einer Dichte ist das Integral die**Masse** des Festkörpers.
:::

:::teorema{#integrazione-per-fili titolo="Integration längs Geraden"}
Sowohl
$$
E = \left\{ (x, y, z) :
\begin{cases}
(x, y) \in D \\
\alpha(x, y) \leq z \leq \beta(x, y)
\end{cases}
\right\}
$$
mit $D \subseteq \mathbb{R}^2$ und $\alpha, \beta$ stetig auf $D$ mit $\alpha \leq \beta$. Dann für $f$ stetig auf $E$,
$$
\iiint_E f(x, y, z)\, dx\, dy\, dz
= \iint_D \left( \int_{\alpha(x, y)}^{\beta(x, y)} f(x, y, z)\, dz \right) dx\, dy .
$$
Für jeden Punkt $(x, y)$ der Projektion $D$ integrieren wir entlang der **vertikalen Linie**, die $E$ durch die Oberfläche $z = \alpha(x, y)$ eingibt und durch die Oberfläche $z = \beta(x, y)$ austritt; das Ergebnis ist eine Funktion von $(x, y)$, die über $D$ mit den Techniken der Doppelintegralen integriert ist. Dies ist die Reduktion geeignet für **Feststoffe, die zwischen zwei Graphen** liegen, wie die Region zwischen einem Paraboloid und einer Ebene.

::grafico{xmin=-2 xmax=3.4 ymin=-0.4 ymax=2.6 uguale=1 nomi="x,z" area="2.2-0.3*x^2;0.3+0.25*x^2;-1.5;1.5" curve="t,0.3+0.25*t^2,-1.5,1.5;t,2.2-0.3*t^2,-1.5,1.5" segmenti="-1.5,0.8625,-1.5,1.525;1.5,0.8625,1.5,1.525" vettori="0.6,0.39,0.6,2.092" etichette="1.6,0.75,z = α(x, y);1.6,1.75,z = β(x, y)" titolo="Vertikaler Querschnitt eines festen $E$ zwischen zwei Diagrammen: der vertikale Draht tritt in $E$ von der Oberfläche $z = \alpha(x, y)$ und kommt aus der Oberfläche $z = \beta(x, y)$"}

:::

:::teorema{#integrazione-per-strati titolo="Schichtweise Integration"}
Sowohl $E$ zwischen den Plänen $z = a$ und $z = b$ und für jede $z \in [a, b]$, und $E_z = \{ (x, y) : (x, y, z) \in E \}$ die **Abschnitt** von $E$ Quoten $z$. Dann für $f$ stetig auf $E$,
$$
\iiint_E f(x, y, z)\, dx\, dy\, dz
= \int_a^b \left( \iint_{E_z} f(x, y, z)\, dx\, dy \right) dz .
$$
Der Festkörper wird mit horizontalen Ebenen geschnitten und auf jeder Scheibe wird ein Doppelintegral berechnet. **Die Reduktion durch Scheiben**ist praktisch, wenn die Querschnitte eine einfache Form haben und die Funktion von $z$*nur* abhängt: In diesem Fall entspricht das innere Integral $f(z) \cdot \operatorname{Area}(E_z)$ und die Berechnung reduziert sich auf ein einzelnes Integral. Für $f = 1$ erhalten wir das Volumen als Integral der Bereiche der Querschnitte.
:::

:::esempio{titolo="Schichtweise Integration bei einem Paraboloid"}
Sowohl $E = \{ (x, y, z) : x^2 + y^2 \leq z \leq 1 \}$. Der Querschnitt in Höhe $z \in [0, 1]$ ist die Scheibe $x^2 + y^2 \leq z$, der Fläche $\pi z$, also
$$
\operatorname{Vol}(E) = \int_0^1 \pi z \, dz = \frac{\pi}{2} .
$$
Der Integrand ist $1$ und hängt nur von $z$ ab, daher ist der Doppelte Integral über jeden Querschnitt der **Bereich des Querschnitts**.

::grafico{xmin=-1.8 xmax=1.8 ymin=-0.4 ymax=1.5 uguale=1 nomi="x,z" f="x^2;1+0*sqrt(1-x^2)" area="1;x^2;-1;1" segmenti="-0.7071,0.5,0.7071,0.5" punti="-0.7071,0.5;0.7071,0.5" etichette="0.82,0.42,(√z, z);-1.75,1.08,z = 1" titolo="Abschnitt des Feststoffs $E$ mit Plan $y = 0$: In Höhe $z$ wird der Feststoff in Kreis $x^2 + y^2 \leq z$ mit Radius $\sqrt{z}$ geschnitten"}

:::

## Zylinder- und Kugelkoordinaten

:::teorema{#coordinate-cilindriche titolo="Zylinderkoordinaten"}
**Zylindrische Koordinaten** sind Polarkoordinaten in der $xy$-Ebene mit der Höhe $z$ unverändert:
$$
\begin{cases}
x = \rho \cos\theta \\
y = \rho \sin\theta \\
z = z
\end{cases}
\qquad \rho \geq 0, \quad \theta \in [0, 2\pi) .
$$
Die Jacobi-Determinante ist $\rho$, das gleiche wie für Polarkoordinaten, also $dx\, dy\, dz = \rho\, d\rho\, d\theta\, dz$. Sie sind für Feststoffe mit einer **Achse der Symmetrie**, wie Zylinder, Kegel und Paraboloide mit Achse $z$: der Zylinder $x^2 + y^2 \leq R^2$, $0 \leq z \leq h$ wird zum Kasten $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$, $0 \leq z \leq h$, und der Kegel $z = \sqrt{x^2 + y^2}$ hat Gleichung $z = \rho$.
:::

:::teorema{#coordinate-sferiche titolo="Kugelkoordinaten"}
**Sphärische Koordinaten**kennzeichnen einen Punkt durch den Abstand $r$ vom Ursprung, die**-Kollatitude**$\varphi$ gemessen von der positiven $z$-Achse und der**-Länge** $\theta$:
$$
\begin{cases}
x = r \sin\varphi \cos\theta \\
y = r \sin\varphi \sin\theta \\
z = r \cos\varphi
\end{cases}
\qquad r \geq 0, \quad \varphi \in [0, \pi], \quad \theta \in [0, 2\pi) .
$$
Der Betrag der Jacobi-Determinante ist $r^2 \sin\varphi$, also $dx\, dy\, dz = r^2 \sin\varphi\, dr\, d\varphi\, d\theta$. Die Identität $x^2 + y^2 + z^2 = r^2$ hält, daher sind Kugelkoordinaten für Kugeln, Kugelkappen und Funktionen der Entfernung vom Ursprung geeignet: der Ball $x^2 + y^2 + z^2 \leq R^2$ wird zum Kasten $0 \leq r \leq R$, $0 \leq \varphi \leq \pi$, $0 \leq \theta \leq 2\pi$, und der Halbball mit $z \geq 0$ wird mit $0 \leq \varphi \leq \dfrac{\pi}{2}$ erhalten.

::grafico{xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.5 uguale=1 nomi="x,z" curve="2*cos(t),2*sin(t),0,6.29;0.5646*t,0.8253*t,0,2;0.6*cos(t),0.6*sin(t),0.9708,1.5708" segmenti="1.1293,1.6507,0,1.6507;1.1293,1.6507,1.1293,0" punti="1.1293,1.6507,pieno,P" etichette="0.72,0.62,r;0.1,0.72,φ" titolo="Abschnitt mit dem Plan $y = 0$, im Halbplan $\theta = 0$: Punkt $P$ hat Entfernung $r$ von Ursprung und Frömmigkeit $\varphi$ gemessen durch die Halbachse $z$ positiv"}

:::

:::esempio{titolo="Kugelvolumen"}
$$
\begin{aligned}
\operatorname{Vol}\bigl( x^2 + y^2 + z^2 \leq R^2 \bigr)
&= \int_0^{2\pi} \int_0^{\pi} \int_0^R r^2 \sin\varphi \, dr\, d\varphi\, d\theta \\[6pt]
&= 2\pi \cdot \bigl[ -\cos\varphi \bigr]_0^{\pi} \cdot \frac{R^3}{3}
= \frac{4}{3} \pi R^3
\end{aligned}
$$
Der Integrand $r^2 \sin\varphi$ ist ein Produkt von Faktoren in getrennten Variablen und die Integrationsgrenzen sind konstant, so dass das Dreifache Integral das **Produkt der drei einzelnen Integrale** ist.
:::

## Berechnung von Flächeninhalten, Volumina, Massen und Schwerpunkten

:::definizione{#area-e-volume titolo="Flächeninhalt und Volumen als Integrale"}
Der Bereich einer Definitionsmenge $D \subseteq \mathbb{R}^2$ und das Volumen einer Region $E \subseteq \mathbb{R}^3$ sind die **Integral der konstanten Funktion** $1$:
$$
\operatorname{Area}(D) = \iint_D dx\, dy ,
\qquad
\operatorname{Vol}(E) = \iiint_E dx\, dy\, dz .
$$
Wenn $E$ der Festkörper zwischen der $xy$-Ebene und dem Graphen einer Funktion $f \geq 0$ auf $D$ liegt, ergibt die Integration durch vertikale Linien
$$
\operatorname{Vol}(E) = \iint_D f(x, y)\, dx\, dy ,
$$
so wird das Volumen unter einem Graphen mit einem Doppelintegral berechnet. Das Volumen des Feststoffs liegt zwischen zwei Graphen $g \leq f$ auf $D$ ist das **Integral der Differenz** $f - g$.
:::

:::definizione{#massa-e-baricentro titolo="Masse und Schwerpunkt"}
$\delta(x, y) \geq 0$ sei die **Oberflächendichte** einer Ebene von $D$. Die **Masse**und das**Massezentrum** $(\bar{x}, \bar{y})$ der Platte sind
$$
m = \iint_D \delta(x, y)\, dx\, dy ,
\qquad
\bar{x} = \frac{1}{m} \iint_D x\, \delta(x, y)\, dx\, dy ,
\qquad
\bar{y} = \frac{1}{m} \iint_D y\, \delta(x, y)\, dx\, dy .
$$
Für einen festen $E$ mit Dichte $\delta(x, y, z)$ sind die Formeln gleich mit Dreifachintegral und die dritte Koordinaten $\bar{z}$. Wenn die Platte homogen ist, d.h. $\delta$ konstant ist, so wird die Dichte zwischen Zähler und Nenner aufgehoben und das Zentrum der Masse hängt *nur* von der Form ab: jede Koordinaten des Massenzentrums ist das Mittel der Werte dieser Koordinaten über die Definitionsmenge. Wenn eine homogene Definitionsmenge hinsichtlich einer Linie symmetrisch ist, liegt das Zentrum der Masse auf dieser Linie, da im Integral der Querkoordinate der Integrand in Bezug auf die Symmetrie seltsam ist.
:::

:::esempio{titolo="Schwerpunkt einer rechteckigen Platte mit variabler Dichte"}
Die Platte $[0, 1] \times [0, 1]$ mit der Dichte $\delta(x, y) = x$ hat Masse
$$
m = \int_0^1 \int_0^1 x \, dy\, dx = \frac{1}{2} ,
\qquad
\bar{x} = \frac{1}{m} \int_0^1 \int_0^1 x \cdot x \, dy\, dx = 2 \cdot \frac{1}{3} = \frac{2}{3} .
$$
Das Zentrum der Masse hat x-Koordinate $\dfrac{2}{3} > \dfrac{1}{2}$, verschoben in Richtung der rechten Seite der Platte, wo die **Dichte größer ist**; durch die Symmetrie der Dichte in Bezug auf die Linie $y = \dfrac{1}{2}$ erhalten wir $\bar{y} = \dfrac{1}{2}$.
:::
