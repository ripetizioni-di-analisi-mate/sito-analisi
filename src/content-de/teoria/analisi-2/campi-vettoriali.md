---
titolo: "Vektorfelder und Satz von Green"
sommario: "Vektorfelder in der Ebene und im Raum, Arbeit entlang einer Kurve, konservative Felder und Potential, wirbelfreie Felder und einfach zusammenhängende Gebiete, der Satz von Green und die Berechnung von Flächeninhalten."
---

## Vektorfelder

:::definizione{#campo-vettoriale titolo="Vektorfeld"}
Ein **Vektorfeld** auf einem offenen $A \subseteq \mathbb{R}^2$ ist eine Funktion $F : A \to \mathbb{R}^2$, die an jedem Punkt einen Vektor verbindet,
$$
F(x, y) = \bigl( F_1(x, y),\; F_2(x, y) \bigr),
$$
$F_1$ und $F_2$, die **Komponenten** des Feldes, sind skalare Funktionen auf $A$. Im Raum hat ein Vektorfeld auf $A \subseteq \mathbb{R}^3$ drei Komponenten, $F = (F_1, F_2, F_3)$. Das Feld soll der Klasse $C^k$ sein, wenn seine Komponenten der Klasse $C^k$ sind. Ein Vektorfeld ist das mathematische Modell einer Kraft, die von der Stelle abhängt, wie Gravitationsfeld oder elektrisches Feld; die typische Zeichnung zeigt an jedem Punkt der Ebene einen Pfeil mit der Richtung und Länge des zugehörigen Vektors.
:::

:::esempio
$F(x, y) = (-y, x)$ ist ein Vektorfeld der Klasse $C^{\infty}$ auf $\mathbb{R}^2$. An jedem Punkt ist der Vektor $(-y, x)$ senkrecht zum Positionsvektor $(x, y)$, da das skalare Produkt $(-y) \cdot x + x \cdot y$ Null ist, daher drehen sich die Pfeile **gegen den Uhrzeigersinn um den Ursprung**. Ein Beispiel im Raum ist das Feld $F(x, y, z) = (yz, xz, xy)$ der Klasse $C^{\infty}$ auf $\mathbb{R}^3$.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 vettori="0.8,0,0.8,0.32;1.48,0.61,1.23,1.2;2.4,0,2.4,0.96;0.57,0.57,0.34,0.79;0.61,1.48,0.02,1.72;1.7,1.7,1.02,2.38;0,0.8,-0.32,0.8;-0.61,1.48,-1.2,1.23;0,2.4,-0.96,2.4;-0.57,0.57,-0.79,0.34;-1.48,0.61,-1.72,0.02;-1.7,1.7,-2.38,1.02;-0.8,0,-0.8,-0.32;-1.48,-0.61,-1.23,-1.2;-2.4,0,-2.4,-0.96;-0.57,-0.57,-0.34,-0.79;-0.61,-1.48,-0.02,-1.72;-1.7,-1.7,-1.02,-2.38;0,-0.8,0.32,-0.8;0.61,-1.48,1.2,-1.23;0,-2.4,0.96,-2.4;0.57,-0.57,0.79,-0.34;1.48,-0.61,1.72,-0.02;1.7,-1.7,2.38,-1.02" titolo="Feld $F(x, y) = (-y, x)$ an einigen Stellen von drei umliegenden Umkreisungen, die sich auf den Ursprung konzentrieren: die Pfeile drehen sich gegen den Uhrzeigersinn und erweitern sich vom Ursprung"}

:::

:::osservazione
Jede Skalarfunktion $f$ der Klasse $C^1$ auf einer offenen Menge $A$ erzeugt ein Vektorfeld, sein **gradient** $\nabla f = (f_x, f_y)$. Die zentrale Frage dieses Kapitels ist die *inverse*: bei einem Feld $F$ bestimmen, ob es eine skalare Funktion gibt, von der $F$ der Gradient ist. Für den Gradienten beziehen wir uns auf das Kapitel über Differentialrechnung.
:::

## Arbeit und Zirkulation

:::richiamo{titolo="Kurvenintegral zweiter Art"}
$F$ ein stetiges Vektorfeld auf einem offenen Satz $A$ sein und $\gamma$ eine stückweise reguläre Kurve mit Trace in $A$, mit Parametrisierung $r : [a, b] \to A$ sein lassen. Die Linie Integral von $F$ entlang $\gamma$ ist
$$
\int_{\gamma} F \cdot dr = \int_{a}^{b} F(r(t)) \cdot r'(t) \, dt ,
$$
wobei der Punkt das skalare Produkt bezeichnet. Das integrale **wechselt das Vorzeichen**, wenn die Fahrtrichtung umgekehrt ist und *nicht* von der gewählten Parametrierung abhängt, vorausgesetzt, die Richtung ist die gleiche. Die Definition und die Eigenschaften sind im Kapitel über Kurven und Kurvenintegrale.
:::

:::definizione{#lavoro-e-circuitazione titolo="Arbeit und Zirkulation"}
Das Kurvenintegral der zweiten Art eines Feldes $F$ entlang einer orientierten Kurve $\gamma$ wird als das **Werk** von $F$ entlang $\gamma$ bezeichnet. In der Ebene ist es auch in der Form geschrieben
$$
\int_{\gamma} F_1 \, dx + F_2 \, dy ,
$$
die in der Berechnung $\displaystyle\int_a^b \bigl( F_1(r(t))\, x'(t) + F_2(r(t))\, y'(t) \bigr) dt$ wird. Wenn die Kurve geschlossen ist, das heißt, $r(a) = r(b)$, wird die Arbeit die **Zirkulation** von $F$ entlang $\gamma$ genannt und wird durch
$$
\oint_{\gamma} F \cdot dr .
$$
Der Name kommt aus der Physik: Wenn $F$ eine Potenz ist, misst die integrale Arbeit, die die Potenz auf einem Teilchen, das entlang der Kurve reist, leistet. Die Zirkulation ist das Werkzeug, mit dem **nicht-konservative** Felder erkannt werden, wie das Charakterisierungstheorem zeigt.
:::

:::esempio{titolo="Berechnung der Arbeit"}
Die Arbeit von $F(x, y) = (y, x^2)$ entlang des Segments von $(0, 0)$ bis $(1, 1)$, parametrisiert durch $r(t) = (t, t)$ mit $t \in [0, 1]$. Da $r'(t) = (1, 1)$ und $F(r(t)) = (t, t^2)$ ist die Arbeit
$$
\int_0^1 (t \cdot 1 + t^2 \cdot 1) \, dt = \frac{1}{2} + \frac{1}{3} = \frac{5}{6} .
$$
:::

## Konservative Vektorfelder und Potential

:::definizione{#campo-conservativo titolo="Konservatives Vektorfeld und Potential"}
Ein fortlaufendes Vektorfeld $F$ auf einem zusammenhängenden offenen Feld $A$ wird als **konservativ**in $A$ bezeichnet, wenn* existiert* eine $U : A \to \mathbb{R}$-Funktion der Klasse $C^1$, die
$$
\nabla U(x) = F(x) \qquad \text{für alle } x \in A .
$$
Die Funktion $U$ wird als ein **Potential** von $F$ in $A$ bezeichnet. In der Ebene bedeutet der Zustand $U_x = F_1$ und $U_y = F_2$; im Raum fügt man $U_z = F_3$ hinzu. Die Eigenschaft **abhängig vom Set** $A$: Das gleiche Feld kann auf einer offenen Menge konservativ sein und nicht auf einem größeren offenen Set, wie das Gegenbeispiel des Rotationsfeldes zeigt.
:::

:::esempio
$F(x, y) = (2x, 2y)$ ist **konservativ** von $\mathbb{R}^2$ mit Potenzial $U(x, y) = x^2 + y^2$, da $U_x = 2x = F_1$ und $U_y = 2y = F_2$. Auch $U(x, y) = x^2 + y^2 + 7$ ist ein Potential desselben Feldes, daher ist das Potential **nicht einzigartig**.
:::

::::teorema{#lavoro-campo-conservativo titolo="Arbeit in einem konservativen Vektorfeld"}
$F$ auf einem zusammenhängenden offenen Menge $A$ mit Potential $U$ konservativ sein und $\gamma$ eine stückweise reguläre Kurve mit Spur in $A$ sein lassen, von der Position $P$ bis zur Position $Q$. Dann gilt
$$
\int_{\gamma} F \cdot dr = U(Q) - U(P) .
$$
Arbeit hängt von der **nur von extremen** der Kurve und nicht vom Weg, der sie verbindet; insbesondere die lange Kreisläufe *alle* Kurve geschlossen ist nichts. Dieses Theorem ist das mehrwegige Analog des Grundsatzes der Kalküle und ersetzt in Übungen die direkte Berechnung des Kurvenintegrals: Sobald ein Potential gefunden wird, ist die Arbeit ein Unterschied von zwei Werten.

::grafico{xmin=-0.5 xmax=5 ymin=-0.6 ymax=3.6 uguale=1 curve="0.5+3.5*t,0.5+2*t,0,1;0.5+3.5*t,0.5+2*t+1.5*sin(pi*t),0,1;0.5+3.5*t,0.5+2*t-1.2*sin(pi*t),0,1" vettori="1.97,1.34,2.53,1.66;1.97,0.178,2.53,0.498;1.97,2.793,2.53,3.113" punti="0.5,0.5,pieno,P;4,2.5,pieno,Q" etichette="2.9,1.45,γ₁;0.9,2.2,γ₂;3.4,0.75,γ₃" titolo="Drei Kurven von $P$ bis $Q$: Für ein konservatives Feld gilt die Arbeit entlang jeder Arbeit $U(Q) - U(P)$"}

:::dimostrazione
$r : [a, b] \to A$ eine reguläre Parametrisierung von $\gamma$ mit $r(a) = P$ und $r(b) = Q$ sein und $g(t) = U(r(t))$. Da $U$ von der Klasse $C^1$ ist, ist durch die **Kettenregel** $g$ unterschiedsfähig und
$$
g'(t) = \nabla U(r(t)) \cdot r'(t) = F(r(t)) \cdot r'(t) .
$$
Durch das **fundamentale Theorem der Kalkül**, daher,
$$
\int_{\gamma} F \cdot dr = \int_a^b g'(t) \, dt = g(b) - g(a) = U(Q) - U(P) .
$$
Wenn die Kurve stückweise regulär ist, wird das Argument auf jedes Stück angewendet und die Ergebnisse hinzugefügt; die Werte von $U$ an den Kreuzungspunkten erscheinen einmal mit einem Pluszeichen und einmal mit einem Minuszeichen, so dass sie paarweise abbrechen.
:::
::::

:::richiamo{titolo="Kettenregel"}
Wenn $U$ der Klasse $C^1$ auf $A$ und $r : [a, b] \to A$ differenzierbar ist, dann ist $t \mapsto U(r(t))$ differenzierbar und seine Ableitung $\nabla U(r(t)) \cdot r'(t)$.
:::

:::osservazione
Auf einem zusammenhängenden offenen Menge zwei Potentiale des gleichen Feldes **unterscheiden sich durch eine Konstante**. Wenn $\nabla U = \nabla V = F$, der Unterschied $W = U - V$ an jedem Punkt NullGradient hat, ist bei einem angeschlossenen offenen Satz eine $C^1$ Funktion mit Nullgradienten konstant, also $U = V + c$. Aus diesem Grund wird das Potential immer mit einer beliebigen additiven Konstante, wie die Stammfunktion einer Funktion einer Variable, geschrieben.
:::

## Wegunabhängigkeit

::::teorema{#caratterizzazione-conservativi titolo="Charakterisierung konservativer Vektorfelder"}
$F$ ein stetiges Vektorfeld auf einem zusammenhängenden offenen Satz $A$ sein. Die folgenden drei Bedingungen sind gleichwertig.

1. $F$ ist im Jahre $A$ konservativ.
2. Die Arbeit von $F$ hängt von *nur* von den Extremen: für jedes Paar von regulären Kurven in $A$ Die beiden Arbeiten sind mit den gleichen Extremen und dem gleichen Vers identisch.
3. Die Durchblutung von $F$ entlang jeder stückweise regulären geschlossenen Kurve in $A$ ist Null.

Das Theorem liefert das Kriterium, nach dem man beweist, dass ein Feld nicht konservativ ist: Sobald eine *eine einzige* geschlossene Kurve mit nichtzero Zirkulation gefunden wird, ist Bedingung 3 nicht erfüllt, daher existiert das Potenzial **nicht**. Die gleiche Gleichwertigkeit rechtfertigt die Konstruktion des Potentials als Arbeit entlang eines polygonalen Pfades.

:::dimostrazione
Zustand 1 impliziert Bedingung 2 durch das Theorem auf der Arbeit eines konservativen Feldes, da die Arbeit $U(Q) - U(P)$ gleich, unabhängig von der Kurve von $P$ bis $Q$.

Die Bedingungen 2 und 3 sind **äquivalent**. Wenn die Arbeit nur von den Endpunkten abhängt und $\gamma$ mit dem ersten und letzten Punkt $P$ geschlossen wird, fixiert man einen Punkt $Q$ der Spur, der sich von $P$ unterscheidet und $\gamma$ in zwei Bögen aufteilt, $\gamma_1$ von $P$ bis $Q$ und einen zweiten Bogen von $Q$ bis $P$, dessen umgekehrter $\gamma_2$ von $P$ bis $Q$ geht; die Arbeit, die entlang $\gamma_1$ geleistet wird, entspricht der Arbeit entlang $\gamma_2$, also die Arbeit entlang $\gamma_1$ und $\gamma_2$ umgekehrt, d. h. entlang $\gamma$, ist Null. Umgekehrt ist, wenn jede Zirkulation Null und $\gamma_1$, $\gamma_2$ zwei Kurven von $P$ bis $Q$ sind, die Kurve, die durch Traversieren von $\gamma_1$ und dann $\gamma_2$ in der entgegengesetzten Richtung erreicht wird, geschlossen, daher ist seine Arbeit Null, und die Arbeit entlang $\gamma_1$ ist gleich, die entlang $\gamma_2$ getan.

Zustand 2 impliziert Zustand 1. Die Fixierung von $P_0 \in A$ für jeden $x \in A$ definiert $U(x)$ als die Arbeit von $F$ entlang einer stückweise regulären Kurve in $A$ von $P_0$ bis $x$; eine solche Kurve existiert, weil eine verbundene offene Teilmenge von $\mathbb{R}^n$ polygonal verbunden ist und der Wert nicht von der Kurve durch die Voraussetzung abhängt. Man prüft, dass $U_x = F_1$ an der Stelle $(x, y)$: für kleine $h$ das horizontale Segment von $(x, y)$ bis $(x + h, y)$ ist in $A$ enthalten, und die Wahl als Weg zu $(x + h, y)$ einen Weg zu $(x, y)$ gefolgt von dem Segment erhält man
$$
U(x + h, y) - U(x, y) = \int_0^1 F_1(x + th, y)\, h \, dt ,
$$
da auf dem Segment die zweite Komponente der Parametrisierung $r(t) = (x + th, y)$ konstant ist. Die Differenz liegt bei $h$ und nimmt der Grenzwert als $h \to 0$ an, wobei der Differenzquotient durch die Stetigkeit von $F_1$ auf $F_1(x, y)$ ansteigt. Das gleiche Argument mit vertikalen Segmenten ergibt $U_y = F_2$. Die partiellen Ableitungen von $U$ stimmen mit den Komponenten von $F$ überein, die stetig sind, daher $U$ der Klassen $C^1$ und $\nabla U = F$.
:::
::::

:::richiamo{titolo="Arbeit in einem konservativen Vektorfeld"}
Wenn $F = \nabla U$ auf $A$ und $\gamma$ eine stückweise reguläre Kurve in $A$ von $P$ bis $Q$ ist, dann ist die Arbeit von $F$ entlang $\gamma$ $U(Q) - U(P)$.
:::

## Wirbelfreie Vektorfelder

:::definizione{#campo-irrotazionale titolo="Wirbelfreies Vektorfeld und geschlossene Differentialform"}
Ein Feld $F = (F_1, F_2)$ der Klasse $C^1$ auf einem offenen Feld $A \subseteq \mathbb{R}^2$ lautet **irrhotional** oder **geschlossen**, wenn
$$
\frac{\partial F_1}{\partial y}(x, y) = \frac{\partial F_2}{\partial x}(x, y) \qquad \text{für alle } (x, y) \in A .
$$
Im Raum ist das **Rotation** eines Feldes $F = (F_1, F_2, F_3)$ der Klasse $C^1$ das Vektorfeld
$$
\operatorname{rot} F = \left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;\; \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;\; \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
$F$ wird als irrotational bezeichnet, wenn $\operatorname{rot} F = (0, 0, 0)$ an jedem Punkt von $A$. Der Zustand in der Ebene ist der Sonderfall mit $F_3 = 0$ und Komponenten unabhängig von $z$: nur der dritte Bestandteil der Rotation bleibt erhalten. Die Irrotationalität wird mit einer Berechnung von partiellen Ableitungen verifiziert, daher ist es in Übungen immer die *erste* Prüfung auf einem bestimmten Feld.
:::

::::teorema{#conservativo-implica-irrotazionale titolo="Ein konservatives C¹-Vektorfeld ist wirbelfrei"}
$F$ sei ein Feld der Klasse $C^1$ auf einem angeschlossenen offenen Menge $A$. Wenn $F$ in $A$ konservativ ist, dann $F$ in $A$ wirbelfrei. Die Bedingung ist *notwendig* und wird im Kontrapositiv verwendet: Wenn die gemischten partiellen Ableitungen nicht übereinstimmen, ist das Feld **nicht konservativ** und die Suche nach dem Potenzial endet.

:::dimostrazione
$U$ ist ein Potenzial von $F$ in der Ebene, mit $U_x = F_1$ und $U_y = F_2$. Da $F$ der Klasse $C^1$ entspricht, existieren die gemischten zweiten Ableitungen von $U$ und sind stetig, daher gilt **Schwarzs Satz** und
$$
\frac{\partial F_1}{\partial y} = \frac{\partial^2 U}{\partial y \, \partial x} = \frac{\partial^2 U}{\partial x \, \partial y} = \frac{\partial F_2}{\partial x} .
$$
Im Raum lässt der gleiche Austausch von Ableitungen, der auf die drei Variablenpaare angewendet wird, die drei Komponenten der Rotation verschwinden.
:::
::::

:::richiamo{titolo="Satz von Schwarz"}
Wenn die gemischten zweiten Ableitungen von $U$ vorhanden sind und in einem offenen Satz stetig sind, dann werden sie an jedem Punkt des offenen Satzes **coincide**. Die vollständige Aussage ist im Kapitel über Differentialrechnung.
:::

:::attenzione
Die konverse Implikation ist *nicht* im Allgemeinen wahr: es gibt **irrotationale Felder, die nicht konservativ sind**. Das klassische Gegenbeispiel ist das Rotationsfeld
$$
F(x, y) = \left( \frac{-y}{x^2 + y^2},\; \frac{x}{x^2 + y^2} \right),
$$
der Klasse $C^{\infty}$ auf der zusammenhängenden offenen Menge $A = \mathbb{R}^2 \setminus \{(0, 0)\}$. Das Feld ist trüb, da beide Cross-Ableitungen gleich
$$
\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} = \frac{y^2 - x^2}{(x^2 + y^2)^2} .
$$
Entlang des Einheitskreises $r(t) = (\cos t, \sin t)$ mit $t \in [0, 2\pi]$, gegen den Uhrzeigersinn durchzogen, hat man $F(r(t)) = (-\sin t, \cos t) = r'(t)$, daher ist die Zirkulation
$$
\oint_{\gamma} F \cdot dr = \int_0^{2\pi} (\sin^2 t + \cos^2 t) \, dt = 2\pi \neq 0 .
$$
Durch das **Charakterisierungssatz** ist das Feld **nicht konservativ** im $A$. Das Hindernis ist der Punkt $(0,0)$, der aus dem Bereich entfernt wird: Der Term der einfach zusammenhängenden Definitionsmenge macht diese Idee präzise.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="1,0,1,0.75;1.39,0.8,1.15,1.21;2.4,0,2.4,0.31;0.5,0.87,-0.15,1.24;0,1.6,-0.47,1.6;1.2,2.08,0.93,2.23;-0.5,0.87,-1.15,0.49;-1.39,0.8,-1.62,0.39;-1.2,2.08,-1.47,1.92;-1,0,-1,-0.75;-1.39,-0.8,-1.15,-1.21;-2.4,0,-2.4,-0.31;-0.5,-0.87,0.15,-1.24;0,-1.6,0.47,-1.6;-1.2,-2.08,-0.93,-2.23;0.5,-0.87,1.15,-0.49;1.39,-0.8,1.62,-0.39;1.2,-2.08,1.47,-1.92" punti="0,0,vuoto" titolo="Das Drehfeld: Pfeile sind an den umgebenden Umrandungen tangent und haben eine proportionale Länge von $\dfrac{1}{\sqrt{x^2 + y^2}}$; der Ursprung gehört nicht zur Definitionsmenge"}

:::

## Einfach zusammenhängende Gebiete

:::definizione{#semplicemente-connesso titolo="Einfach zusammenhängende offene Menge"}
Ein offenes, verbunden $A \subseteq \mathbb{R}^n$ Es heißt: **einfach zusammenhängend** wenn *alle* Kurve geschlossen mit Stütze in $A$ Es kann stetig verformt werden, wobei die $A$, bis sie auf einen Punkt reduziert. In der Ebene hat der Zustand eine geometrische Lesart: $A$ ist einfach zusammenhängend, wenn er **keine Löcher** hat, das heißt, wenn die Region, die von jeder geschlossenen Kurve in $A$ eingeschlossen ist, vollständig in $A$ enthalten ist.

- Einfach verbunden: $\mathbb{R}^2$ und $\mathbb{R}^3$, Scheiben und Kugeln, Rechtecke, jedes konvexe Set, jede Halbebene, $\mathbb{R}^3$ minus einen Punkt.
- Nicht einfach zusammenhängend: $\mathbb{R}^2 \setminus \{(0,0)\}$, ein Kreisring, $\mathbb{R}^3$ minus eine Linie.

In der Ebene, die einen Punkt entfernt, entsteht ein Loch, da ein Kreis um den Punkt nicht ohne Überqueren zusammengezogen werden kann; im Raum kann eine geschlossene Kurve um einen fehlenden Punkt gehen, daher bleibt $\mathbb{R}^3$ minus ein Punkt einfach zusammenhängend, während eine entfernte Linie *kann nicht* umgangen werden.

::grafico{xmin=-4 xmax=4.5 ymin=-1.6 ymax=2.1 uguale=1 area="sqrt(abs(1.69-(x+2.2)^2));-sqrt(abs(1.69-(x+2.2)^2));-3.5;-0.9|sqrt(abs(1.69-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));0.9;1.7|sqrt(abs(1.69-(x-2.2)^2));sqrt(abs(0.25-(x-2.2)^2));1.7;2.7|-sqrt(abs(0.25-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));1.7;2.7|sqrt(abs(1.69-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));2.7;3.5" curve="-2.2+1.3*cos(t),1.3*sin(t),0,6.29;2.2+0.9*cos(t),0.9*sin(t),0,6.29;2.2+0.5*cos(t),0.5*sin(t),0,6.29;2.2+1.3*cos(t),1.3*sin(t),0,6.29" etichette="-3.9,1.6,semplicemente connesso;0.7,1.6,non semplicemente connesso" titolo="Ein Kreis, der einfach zusammenhängend ist, und eine runde Krone, die nicht kreist: die gestrichelte Kurve dreht sich um das Loch und geht nicht auf einen Punkt zurück, der in der Krone bleibt"}

:::

:::teorema{#irrotazionale-su-semplicemente-connesso titolo="Auf einem einfach zusammenhängenden Gebiet ist jedes wirbelfreie Feld konservativ"}
$F$ sei ein Feld der Klasse $C^1$, das auf einem einfach zusammenhängenden offenen Menge $A$ irrotational ist. $F$ ist dann **konservativ** in $A$. Zusammen mit der notwendigen Bedingung ergibt sich das in den Übungen verwendete Kriterium, wobei zwei Prüfungen in Folge durchgeführt werden:
$$
\begin{cases}
\dfrac{\partial F_1}{\partial y} = \dfrac{\partial F_2}{\partial x} \ \text{in } A \\[10pt]
A \ \text{einfach zusammenhängend}
\end{cases}
\implies F \ \text{konservativ auf } A .
$$
In der Ebene, für einen Bereich, dessen Rand eine geschlossene Kurve ist, die in $A$ zusammen mit der geschlossenen Region enthalten ist, folgt der Beweis aus **Greens Satz**: die Zirkulation ist das Doppelintegral von $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y}$, das die Null-Funktion ist, daher ist jede Zirkulation dieses Typs Null. Der allgemeine Beweis erfordert Homotopie Theorie und wird weggelassen. Das Gegenbeispiel des Rotationsfeldes zeigt, dass die Voraussetzung auf der Definitionsmenge *kann nicht* entfernt werden; auf einem offenen Satz, der nicht einfach zusammenhängend ist, gibt das Theorem keine Informationen und die Analyse geht durch direkte Berechnung der Zirkulationen um die Löcher.
:::

:::osservazione
Ein rollierendes Feld auf einem beliebigen offenen Feld $A$ ist **konservativ**auf*jedes * einfach zusammenhängend geöffnet Inhalt in $A$. Das Rotationsfeld, nicht konservativ auf $\mathbb{R}^2 \setminus \{(0,0)\}$, ist konservativ auf der Halbebene $x > 0$, wo ein Potenzial $U(x, y) = \arctan \dfrac{y}{x}$ ist. Konservativ zu sein ist daher eine **Eigenschaft des Paares, das aus dem Feld und seiner Definitionsmenge** besteht, nicht aus dem Feld allein.
:::

## Konstruktion des Potentials

:::proposizione{#potenziale-per-integrazione-successiva titolo="Potential durch schrittweise Integration bestimmen"}
$F = (F_1, F_2)$ sei auf $A$ konservativ. Jeder mögliche $U$ erfüllt das System
$$
\begin{cases}
U_x = F_1 \\[4pt]
U_y = F_2
\end{cases}
$$
und ist in zwei Stufen aufgebaut. Die erste Gleichung, die $F_1$ in Bezug auf $x$ mit $y$ fest, erhält man
$$
U(x, y) = \int F_1(x, y) \, dx + c(y),
$$
Die Konstante der Integration $c(y)$ ist nur eine **Funktion von** $y$, da die partielle Ableitung in Bezug auf $x$ einer Funktion von $y$ Null ist. Dieser Ausdruck in Bezug auf $y$ zu unterscheiden und die zweite Gleichung aufzuzwingen, findet man $c'(y)$ und erhält mit einer Integration in $y$ bis zu einer Konstante $c(y)$. Wenn das Feld konservativ ist, stellt sich heraus, $c'(y)$ allein eine Funktion von $y$ zu sein; wenn der Ausdruck für $c'(y)$ noch die Variable $x$ enthält, ist das Feld **nicht konservativ**. Im Raum hat die Prozedur drei Schritte, mit einer Funktion $c(y, z)$ im ersten Schritt und einer Funktion $c(z)$ im zweiten.
:::

:::esempio{titolo="Konstruktion eines Potentials"}
$F(x, y) = (2xy, \, x^2 + 1)$ von $\mathbb{R}^2$. Die gemischten partiellen Ableitungen sind gleich $2x$ und die Definitionsmenge ist einfach zusammenhängend, daher ist das Feld **konservativ**. Integriert man $F_1 = 2xy$ nach $x$, so erhält man $U(x, y) = x^2 y + c(y)$. Unterscheidung in Bezug auf $y$ und imposing $U_y = F_2$ erhält man
$$
x^2 + c'(y) = x^2 + 1 ,
$$
$c'(y) = 1$, also $c(y) = y + k$. Die Potenziale sind $U(x, y) = x^2 y + y + k$ mit $k \in \mathbb{R}$.
:::

::::proposizione{#potenziale-su-spezzate titolo="Potential als Arbeit entlang eines Polygonzugs"}
Lassen $F = (F_1, F_2)$ auf einem offenen Satz $A$ konservativ sein, der das Rechteck mit gegenüberliegenden Eckpunkten $(x_0, y_0)$ und $(x, y)$ enthält. Ein Potential ist die **Arbeit entlang des Bruches**, die von $(x_0, y_0)$ bis $(x, y_0)$ horizontal und dann von $(x, y_0)$ bis $(x, y)$ vertikal reicht:
$$
U(x, y) = \int_{x_0}^{x} F_1(t, y_0) \, dt + \int_{y_0}^{y} F_2(x, t) \, dt .
$$
Im Raum fügt man das dritte vertikale Stück hinzu, mit dem Term $\displaystyle\int_{z_0}^{z} F_3(x, y, t) \, dt$. Die Formel ersetzt sukzessive Integration, wenn die partiellen Stammfunktionen am polygonalen Pfad einfacher sind; die praktische Wahl ist oft $(x_0, y_0) = (0, 0)$.

::grafico{xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=3.3 uguale=1 vettori="0.5,0.5,3,0.5;3,0.5,3,2.5" punti="0.5,0.5;3,0.5;3,2.5" etichette="0.05,0.15,(x₀, y₀);3.12,0.15,(x, y₀);3.12,2.6,(x, y)" titolo="Der Bruch von $(x_0, y_0)$ bis $(x, y)$: zuerst ein horizontaler Abschnitt, dann ein vertikaler Abschnitt"}

:::dimostrazione
Durch das **Characterisierungstheorem** hängt die Arbeit eines konservativen Feldes von $(x_0, y_0)$ bis $(x, y)$ nicht vom Pfad ab, und die Funktion, die diese Arbeit jedem Punkt zuweist, ist ein Potenzial. Auf dem horizontalen Stück, parametrisiert durch $r(t) = (t, y_0)$ mit $t$ von $x_0$ bis $x$, hat man $r'(t) = (1, 0)$, daher ist das Werk das Integral von $F_1(t, y_0)$; auf dem vertikalen Stück, parametrisiert durch $r(t) = (x, t)$ mit $t$ von $y_0$ bis $y$, hat man $r'(t) = (0, 1)$, daher ist das Integral von $F_2(x, t)$. Die Summe der beiden Stücke ist die angegebene Formel.
:::
::::

## Der Satz von Green

:::definizione{#bordo-orientato titolo="Reguläres Gebiet und positiv orientierter Rand"}
Eine Definitionsmenge $D \subset \mathbb{R}^2$ wird als **normal** im Vergleich zur Achse $x$ bezeichnet, wenn
$$
D = \{ (x, y) : a \leq x \leq b, \ g_1(x) \leq y \leq g_2(x) \}
$$
mit $g_1, g_2$ der Klasse $C^1$ auf $[a, b]$ und $g_1 \leq g_2$; die Definition in Bezug auf die $y$-Achse tauscht die Rollen der Variablen. Eine **reguläre Definitionsmenge** ist ein Normalbereich im Vergleich zu einer Achse oder die Verbindung einer endlichen Anzahl von Normalbereichen mit zwei- bis zweifach voneinander getrennt. Der Rand $\partial D$ ist **positiv orientiert**, wenn sie durchquert wird und die Definitionsmenge links davon hält: für eine Definitionsmenge ohne Löcher ist die Richtung gegen den Uhrzeigersinn, für ein mögliches inneres Loch die Richtung der Kurve, die sie im Uhrzeigersinn beschränkt.

::grafico{xmin=-3.6 xmax=3.6 ymin=-2.5 ymax=2.6 uguale=1 area="2*sqrt(abs(1-x^2/9));-2*sqrt(abs(1-x^2/9));-3;-0.8|2*sqrt(abs(1-x^2/9));sqrt(abs(0.64-x^2));-0.8;0.8|-sqrt(abs(0.64-x^2));-2*sqrt(abs(1-x^2/9));-0.8;0.8|2*sqrt(abs(1-x^2/9));-2*sqrt(abs(1-x^2/9));0.8;3" curve="3*cos(t),2*sin(t),0,6.29;0.8*cos(t),0.8*sin(t),0,6.29;0.8*cos(t),0.8*sin(t),0,6.29" vettori="0.6,1.96,-0.6,1.96;-0.35,0.72,0.35,0.72" etichette="1.5,0.3,D" titolo="Der positive orientierte Rand einer Definitionsmenge mit einem Loch: die äußere Kurve ist gegen den Uhrzeigersinn, die interne in Richtung zur Zeit, und in beiden Fällen bleibt $D$ links"}

:::

::::teorema{#teorema-di-green titolo="Satz von Green"}
$D \subset \mathbb{R}^2$ sei ein reguläres Gebiet mit stückweise regulärer, positiv orientiertem Rand $\partial D$ und $F = (F_1, F_2)$ sei ein Feld der Klasse $C^1$ auf einem offenen Satz, der $D$ enthält. Dann gilt
$$
\oint_{\partial D} F_1 \, dx + F_2 \, dy
= \iint_{D} \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right) dx \, dy .
$$
Das Theorem verbindet die **Zirkulation entlang des Randes** mit einem **Doppelte Integral über der Definitionsmenge** und wird in beide Richtungen verwendet: Es verwandelt eine Zirkulation in ein Doppelte Integral, im Allgemeinen einfacher zu berechnen, und es verwandelt den Bereich einer Definitionsmenge in eine Linie Integral entlang des Randes, nützlich, wenn der Grenzwert in parametrischer Form gegeben wird. Für das Feld $F = (-y^3, x^3)$ auf der Scheibe $x^2 + y^2 \leq 4$ ist beispielsweise die Zirkulation entlang des Kreises das Doppelte Integral von $3x^2 + 3y^2$, welches in Polarkoordinaten $24\pi$ entspricht.

:::dimostrazione
Wir beweisen die Identität für eine Definitionsmenge $D$ normal in Bezug auf beide Achsen; der allgemeine Fall folgt durch Zerlegen des regulären Gebiets in normale Definitionsmengen und Hinzufügen der Identitäten, da die inneren Schnitte zweimal in entgegengesetzte Richtungen und ihre Beiträge zur Zirkulation traversiert **Cancel**.

Erste Stufe, die Identität $\displaystyle\oint_{\partial D} F_1 \, dx = - \iint_D \frac{\partial F_1}{\partial y} \, dx \, dy$ für $D$ normal in Bezug auf die $x$-Achse, mit $a \leq x \leq b$ und $g_1(x) \leq y \leq g_2(x)$. Durch das **-Reduktionstheorem**und durch das**-Grundsatztheorem des Kalküls**, das auf die Variable $y$ angewendet wird,
$$
\begin{aligned}
\iint_D \frac{\partial F_1}{\partial y} \, dx \, dy
&= \int_a^b \left( \int_{g_1(x)}^{g_2(x)} \frac{\partial F_1}{\partial y}(x, y) \, dy \right) dx \\[6pt]
&= \int_a^b \bigl( F_1(x, g_2(x)) - F_1(x, g_1(x)) \bigr) \, dx .
\end{aligned}
$$
Die positiv orientierte Randkurve besteht aus dem von links nach rechts durchzogenen Graphen $g_1$, dem vertikalen Segment $x = b$, dem von rechts nach links durchzogenen Graphen $g_2$ und dem vertikalen Segment $x = a$. Auf den beiden vertikalen Segmenten $x$ ist konstant, daher $dx = 0$ und der Beitrag zum Integral von $F_1 \, dx$ ist **null**. Auf dem Graphen von $g_1$, mit Parametrisierung $(x, g_1(x))$ und $x$ von $a$ bis $b$, entspricht das Integral $\displaystyle\int_a^b F_1(x, g_1(x)) \, dx$; auf dem Graphen von $g_2$, die in entgegengesetzter Richtung durchquert, entspricht es $\displaystyle -\int_a^b F_1(x, g_2(x)) \, dx$. Hinzufügen der vier Stücke, die man erhält
$$
\oint_{\partial D} F_1 \, dx
= \int_a^b \bigl( F_1(x, g_1(x)) - F_1(x, g_2(x)) \bigr) \, dx
= - \iint_D \frac{\partial F_1}{\partial y} \, dx \, dy .
$$

::grafico{xmin=-0.4 xmax=4.4 ymin=-0.6 ymax=3.8 area="3+0.4*sin(1.5*x);0.5+0.3*(x-2)^2;0.5;3.5" curve="t,0.5+0.3*(t-2)^2,0.5,3.5;2.6,t,0.608,2.725;t,3+0.4*sin(1.5*t),0.5,3.5" segmenti="0.5,0,0.5,3.273;3.5,0,3.5,2.656" vettori="1.3,0.647,1.9,0.503;1.9,3.115,1.3,3.372" etichette="0.45,-0.45,a;3.45,-0.45,b;2.6,0.15,y = g₁(x);2.3,3.3,y = g₂(x)" titolo="Normale Dominanz gegenüber der Achse $x$: Der positive orientierte Rand verläuft durch das Diagramm von $g_1$ von links nach rechts und das Diagramm von $g_2$ von rechts nach links; auf den vertikalen Seiten $dx = 0$"}

Zweiter Schritt, die Identität $\displaystyle\oint_{\partial D} F_2 \, dy = \iint_D \frac{\partial F_2}{\partial x} \, dx \, dy$ für $D$ normal in Bezug auf die $y$-Achse. Die Berechnung ist die gleiche mit den Rollen von $x$ und $y$ getauscht; das Vorzeichen ist *gegenüber*, weil mit der positiven Ausrichtung des Randes der Graph der Funktion, die die Definitionsmenge auf der rechten Seite beschränkt, von unten nach oben durchquert wird. Die beiden Identitäten hinzuzufügen, erhält man den Anspruch.
:::
::::

:::richiamo{titolo="Rückführung eines Doppelintegrals auf iterierte Integrale"}
Wenn $f$ auf der Normalbereichs $D = \{ (x,y) : a \leq x \leq b, \ g_1(x) \leq y \leq g_2(x) \}$ stetig ist, dann entspricht das Doppelintegral von $f$ über $D$ dem **iterated integral** $\displaystyle\int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y) \, dy \right) dx$.
:::

:::osservazione
**Green's Theorem** erklärt die Verbindung zwischen Irrotationalität und Zirkulation. Wenn $F$ irrotational ist, ist der Integrand $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y}$ Null, daher ist die Zirkulation entlang des Randes jedes regulären Bereichs, der zusammen mit seinem Inneren, in der Definitionsmenge des Feldes enthalten ist, Null. Für das Rotationsfeld gilt die Zirkulation entlang des Einheitskreises $2\pi$ und Greens Satz *nicht* für die Einheitsscheibe, da das Feld nicht am Ursprung definiert ist: die beiden Aussagen sind **konsistent**.
:::

## Flächeninhalte mit der Formel von Green berechnen

::::proposizione{#area-con-green titolo="Flächenformeln"}
$D$ sei ein reguläres Gebiet mit positiv orientiertem Rand. Der Bereich von $D$ wird mit *jedem* der drei Linien-Integrale berechnet
$$
\operatorname{area}(D)
= \oint_{\partial D} x \, dy
= - \oint_{\partial D} y \, dx
= \frac{1}{2} \oint_{\partial D} ( x \, dy - y \, dx ) .
$$
Die Formeln sind nützlich, wenn der Grenzwert in parametrischer Form bekannt ist und eine kartesische Beschreibung der Definitionsmenge unbequem ist, wie für die Ellipse oder für geschlossene Kurven, die durch $x = x(t)$, $y = y(t)$. Die dritte Formel ist oft die bequemste für Grenzwerte parametrisiert mit Sinus und Kosinus, da seine integrand enthält die Summe $\cos^2 t + \sin^2 t = 1$, wie für die Ellipse.

:::dimostrazione
Eins gilt **Grünes Theorem** auf drei Felder. Für $F = (0, x)$ ist der Integrand des Doppelintegrals $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y} = 1$, daher ist die Zirkulation von $x \, dy$ das Doppelintegral der Konstanten $1$, d.h. der Bereich. Für $F = (-y, 0)$ ist der Integrand wieder $1$, daher ist $-\oint y \, dx$ auch die Fläche. Die dritte Formel ist das **arithmetische Mittel** der ersten beiden.
:::
::::

:::esempio{titolo="Flächeninhalt einer Ellipse"}
Die Ellipse mit Halbachsen $a$ und $b$ hat einen Grenzwert $r(t) = (a \cos t, \, b \sin t)$ mit $t \in [0, 2\pi]$, die gegen den Uhrzeigersinn durchquert wird. Mit der dritten Formel,
$$
\begin{aligned}
\operatorname{area}
&= \frac{1}{2} \int_0^{2\pi} \bigl( a \cos t \cdot b \cos t - b \sin t \cdot (-a \sin t) \bigr) \, dt \\[6pt]
&= \frac{ab}{2} \int_0^{2\pi} (\cos^2 t + \sin^2 t) \, dt = \pi a b .
\end{aligned}
$$
Für $a = b = R$ gewinnt man den **Bereich der Scheibe** $\pi R^2$.
:::
