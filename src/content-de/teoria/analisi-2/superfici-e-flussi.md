---
titolo: "Flächen, Flussintegrale und die Sätze von Gauß und Stokes"
sommario: "Reguläre parametrisierte Flächen, Normalenvektor und Flächeninhalt, Flächenintegrale und Fluss eines Vektorfeldes, Divergenz und Rotation, der Gaußsche Integralsatz und der Satz von Stokes."
---

## Parametrisierte Flächen

:::definizione{#superficie-parametrica titolo="Parametrisierte Fläche"}
Eine **parametrische Oberfläche** ist eine Anwendung $\mathbf{r} : D \subseteq \mathbb{R}^2 \to \mathbb{R}^3$ der Klasse $C^1$,
$$
\mathbf{r}(u, v) = \bigl( x(u, v),\; y(u, v),\; z(u, v) \bigr), \qquad (u, v) \in D,
$$
Dabei ist $D$ abgeschlossen und beschränkt und die Vereinigung einer offenen, zusammenhängenden Menge mit ihrem Rand. Das Bild $\Sigma = \mathbf{r}(D)$ heißt **Träger** der Fläche. Eine Kurve hängt von einem Parameter ab, ihr Träger ist eindimensional. Eine Fläche hängt von zwei Parametern ab, ihr Träger ist ein zweidimensionales Objekt im Raum. Für festes $v = v_0$ beschreibt die Abbildung $u \mapsto \mathbf{r}(u, v_0)$ eine Kurve auf der Fläche, die sogenannte **Koordinatenlinie**. Dasselbe gilt für festes $u = u_0$.
:::

:::esempio{titolo="Kugeloberfläche und Zylindermantel"}
Die Kugel mit dem Ursprung mit Radius $R$ wird durch **Kugelkoordinaten parametrisiert**
$$
\mathbf{r}(\varphi, \theta) = \bigl( R \sin\varphi \cos\theta,\; R \sin\varphi \sin\theta,\; R \cos\varphi \bigr),
\qquad (\varphi, \theta) \in [0, \pi] \times [0, 2\pi],
$$
wobei $\varphi$ die von der $z$-Achse gemessene Kolatitude und $\theta$ die Länge ist. Die Mantelfläche des Zylinders $x^2 + y^2 = R^2$ mit $0 \leq z \leq h$ ist parametrisiert durch
$$
\mathbf{r}(\theta, t) = \bigl( R \cos\theta,\; R \sin\theta,\; t \bigr),
\qquad (\theta, t) \in [0, 2\pi] \times [0, h].
$$
Diese beiden Parametrisierungen erscheinen in den meisten Übungen über Bereiche und Flüsse.

::grafico{xmin=-0.5 xmax=5.5 ymin=-0.6 ymax=7.3 nomi="φ,θ" area="6.2832;0;0;3.1416" segmenti="1.2,0,1.2,6.2832;0,2,3.1416,2;3.1416,0,3.1416,6.2832;0,6.2832,3.1416,6.2832" etichette="1.3,6.7,φ = φ₀;3.3,2.1,θ = θ₀" titolo="Das Rechteck der Parameter $[0, \pi] \times [0, 2\pi]$ der Kugel: Segment $\varphi = \varphi_0$ wird ein Parallel, Segment $\theta = \theta_0$ ein Meridian"}

:::

:::definizione{#superficie-regolare titolo="Reguläre Fläche"}
Die Ableitungsvektoren der Parametrisierung sind
$$
\mathbf{r}_u = \left( \frac{\partial x}{\partial u},\; \frac{\partial y}{\partial u},\; \frac{\partial z}{\partial u} \right),
\qquad
\mathbf{r}_v = \left( \frac{\partial x}{\partial v},\; \frac{\partial y}{\partial v},\; \frac{\partial z}{\partial v} \right).
$$
Die Oberfläche ist **normal** wenn $\mathbf{r}$ injizierend auf dem Innenraum von $D$ und wenn
$$
\mathbf{r}_u \wedge \mathbf{r}_v \neq \mathbf{0} \qquad \text{in den inneren Punkten von } D.
$$
Der Vektor $\mathbf{r}_u$ ist mit $v$ Fix an der Koordinatenlinie tangent, der Vektor $\mathbf{r}_v$ an dem mit $u$ Fix an der Koordinatenlinie. Die Bedingung $\mathbf{r}_u \wedge \mathbf{r}_v \neq \mathbf{0}$ besagt, dass die beiden Tangentialvektoren *nicht*parallel sind, so dass die Oberfläche an jedem Innenpunkt eine gut definierte**Tangentialebene** hat, ohne Klauen oder Kanten. Alle Formeln dieses Kapitels, von der Fläche bis zum Fluss, sind mit dem Vektor $\mathbf{r}_u \wedge \mathbf{r}_v$ aufgebaut, daher ist Regularität die Voraussetzung, die in jeder Aussage vorhanden ist.
:::

:::esempio{titolo="Regularität der Kugeloberfläche"}
Für die Radiussphäre $R$ berechnen wir $\lVert \mathbf{r}_\varphi \wedge \mathbf{r}_\theta \rVert = R^2 \sin\varphi$, die *nur* für $\varphi = 0$ und $\varphi = \pi$ verschwindet, also an den beiden Polen, die Bilder von Punkten am Rand des Parameter-Rechtecks sind. An den Innenpunkten ist der Regularitätszustand **zufrieden**.
:::

## Normalenvektor und Tangentialebene

:::definizione{#vettore-normale titolo="Normalenvektor"}
$\Sigma$ eine normale Oberfläche und $P_0 = \mathbf{r}(u_0, v_0)$ einen Punkt, der $(u_0, v_0)$ Innenräumen $D$ entspricht. Der **Normalenvektor** bis $\Sigma$ bei $P_0$ ist
$$
\mathbf{N}(u_0, v_0) = \mathbf{r}_u(u_0, v_0) \wedge \mathbf{r}_v(u_0, v_0),
$$
und **Einheitsnormalenvektor** ist $\mathbf{n} = \dfrac{\mathbf{N}}{\lVert \mathbf{N} \rVert}$. Das Kreuzprodukt ist orthogonal zu beiden Faktoren, also ist $\mathbf{N}$ orthogonal zu den beiden Tangentialvektoren $\mathbf{r}_u$ und $\mathbf{r}_v$, daher ist es **orthogonal zur Oberfläche** bei $P_0$. Das Rechnen $\mathbf{N}$ ist der erste Schritt fast jeder Übung: Seine Richtung gibt der Tangentialebene, seine Norm gibt dem Flächenelement und die Richtung, in die es zeigt, bestimmt die Orientierung in Flussberechnungen.
:::

:::definizione{#piano-tangente titolo="Tangentialebene an eine Fläche"}
Die **Tangentialebene** bis $\Sigma$ bei $P_0 = (x_0, y_0, z_0)$ ist die Ebene durch $P_0$ orthogonal bis $\mathbf{N} = (N_1, N_2, N_3)$, mit Gleichung
$$
N_1 (x - x_0) + N_2 (y - y_0) + N_3 (z - z_0) = 0 .
$$
Die Tangentialebene enthält die Tangentialvektoren bis zu *alle* die Kurven, die auf der Oberfläche gezeichnet werden und durch $P_0$ verlaufen, so dass sie die Oberfläche nahe dem Punkt annähert, genau wie die Tangente den Graphen einer Funktion einer Variable nahelegt.
:::

:::esempio
Für $\mathbf{r}(u, v) = (u \cos v,\; u \sin v,\; 2v)$ auf der Stelle $(u_0, v_0) = \left(1, \dfrac{\pi}{2}\right)$ haben wir $P_0 = (0, 1, \pi)$, $\mathbf{r}_u = (0, 1, 0)$, $\mathbf{r}_v = (-1, 0, 2)$, also
$$
\mathbf{N} = \mathbf{r}_u \wedge \mathbf{r}_v = (2,\; 0,\; 1),
$$
und die **Tangentialebene** hat Gleichung $2x + (z - \pi) = 0$, d.h. $2x + z = \pi$.
:::

:::definizione{#superficie-cartesiana titolo="Fläche als Funktionsgraph"}
Der Graph einer Funktion $f : D \subseteq \mathbb{R}^2 \to \mathbb{R}$ der Klasse $C^1$ ist eine Oberfläche, genannt **Cartesian**, mit der Parametrisierung
$$
\mathbf{r}(x, y) = \bigl( x,\; y,\; f(x, y) \bigr), \qquad (x, y) \in D .
$$
Von $\mathbf{r}_x = (1, 0, f_x)$ und $\mathbf{r}_y = (0, 1, f_y)$ erhalten wir
$$
\mathbf{N} = \mathbf{r}_x \wedge \mathbf{r}_y = \bigl( -f_x,\; -f_y,\; 1 \bigr),
\qquad
\lVert \mathbf{N} \rVert = \sqrt{1 + f_x^2 + f_y^2} .
$$
Die dritte Komponente von $\mathbf{N}$ entspricht $1 > 0$, also ist eine kartesische Oberfläche *immer* **normal**und ihr Normalenvektor**punkte nach oben**. Die resultierende Tangente, $z = f(x_0, y_0) + f_x (x - x_0) + f_y (y - y_0)$, fällt mit der Tangente zusammen, die im Kapitel über Differentialrechnung für differenzierbare Funktionen eingeführt wurde.

::grafico{xmin=-2 xmax=2.4 ymin=-0.6 ymax=2.8 uguale=1 nomi="x,z" f="2-x^2" vettori="0.7,1.51,1.4,2.01,N;0.7,1.51,1.2,0.81,rₓ" punti="0.7,1.51" titolo="Abschnitt mit der Ebene $y = 0$ des Diagramms von $f(x, y) = 2 - x^2$: der Tangentialvektor $\mathbf{r}_x$ und der Normalenvektor $\mathbf{N}$, der dritte Komponente $1$ hat und nach oben zeigt"}

:::

## Flächeninhalt bestimmen

:::definizione{#area-di-una-superficie titolo="Flächeninhalt bestimmen"}
Das **Gebiet** einer normalen Oberfläche $\Sigma = \mathbf{r}(D)$ ist
$$
\operatorname{Area}(\Sigma) = \iint_D \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv .
$$
Diese Definition beruht auf der Annäherung einer Fläche durch Parallelogramme. Einem Rechteck mit den Seitenlängen $du$ und $dv$ in der Parameterebene entspricht in erster Näherung ein Parallelogramm mit den Seitenvektoren $\mathbf{r}_u \, du$ und $\mathbf{r}_v \, dv$. Nach der geometrischen Bedeutung des Kreuzprodukts beträgt sein Flächeninhalt $\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv$. Der Ausdruck $d\sigma = \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv$ heißt **Flächenelement**. Aus der Transformationsformel für Doppelintegrale folgt, dass der Integralwert *nicht* von der gewählten Parametrisierung der Fläche abhängt.
:::

:::esempio{titolo="Flächeninhalt der Kugeloberfläche"}
Für die Kugel des Radius $R$ haben wir $\lVert \mathbf{r}_\varphi \wedge \mathbf{r}_\theta \rVert = R^2 \sin\varphi$, also
$$
\operatorname{Area} = \int_0^{2\pi} \! \int_0^{\pi} R^2 \sin\varphi \, d\varphi \, d\theta
= 2\pi R^2 \bigl[ -\cos\varphi \bigr]_0^{\pi} = 4\pi R^2 .
$$
:::

:::teorema{#area-superficie-cartesiana titolo="Flächeninhalt eines Funktionsgraphen"}
Wenn $\Sigma$ das Diagramm von $f : D \to \mathbb{R}$ der Klasse $C^1$ ist, dann
$$
\operatorname{Area}(\Sigma) = \iint_D \sqrt{1 + f_x^2 + f_y^2} \; dx \, dy .
$$
Die Formel folgt aus der Definition des Gebiets, da für die kartesische Parametrisierung die Norm des Normalenvektors $\sqrt{1 + f_x^2 + f_y^2}$ ist. Der Faktor unter der Quadratwurzel misst **wie steil der Graph in Bezug auf die $xy$-Ebene geneigt ist**: wobei $f$ konstant ist, entspricht die Wurzel $1$ und die Fläche fällt mit der der Projektion zusammen, wo der Graph steil ist, ist die Wurzel groß.
:::

::::teorema{#area-superficie-di-rotazione titolo="Flächeninhalt einer Rotationsfläche"}
Let $\gamma$ die normale Kurve in der Halbebene $\{ x \geq 0,\, y = 0 \}$ mit den Gleichungen $x = g(t)$, $z = h(t)$ für $t \in [a, b]$, $g \geq 0$ und $g, h$ der Klasse $C^1$ sein. Die Oberfläche, die durch Drehen von $\gamma$ eine volle Umdrehung um die $z$-Achse hat Fläche
$$
\operatorname{Area}(\Sigma) = 2\pi \int_a^b g(t) \, \sqrt{g'(t)^2 + h'(t)^2} \; dt .
$$
Die Fläche ist das Integral der **-Kreisumfang**, die von jedem Punkt der Kurve, $2\pi g(t)$, in Bezug auf das Bogenlängenelement der Kurve beschrieben wird. Die Formel gilt für Kegel, konisch gekrümmte Kegel, Paraboloide und sphärische Kappen, ohne dass jedes Mal die Berechnung des Querprodukts wiederholt wird.

::grafico{xmin=-2.4 xmax=2.6 ymin=-0.4 ymax=3.4 uguale=1 nomi="x,z" curve="1+0.4*sin(2*t),t,0,3;-1-0.4*sin(2*t),t,0,3" segmenti="-1.2702,1.2,1.2702,1.2" punti="1.2702,1.2,pieno,P" etichette="0.35,1.32,g(t);1.15,2.6,γ" titolo="Abschnitt mit der Ebene $y = 0$ einer Drehfläche mit $h(t) = t$: Punkt $P = (g(t), h(t))$ der Kurve $\gamma$ beschreibt um die Achse $z$ einen Radius von $g(t)$"}

:::dimostrazione
Die Oberfläche der Revolution wird durch parametrisiert
$$
\mathbf{r}(t, \theta) = \bigl( g(t) \cos\theta,\; g(t) \sin\theta,\; h(t) \bigr),
\qquad (t, \theta) \in [a, b] \times [0, 2\pi].
$$
Die abgeleiteten Vektoren sind $\mathbf{r}_t = (g' \cos\theta,\; g' \sin\theta,\; h')$ und $\mathbf{r}_\theta = (-g \sin\theta,\; g \cos\theta,\; 0)$, also
$$
\mathbf{r}_t \wedge \mathbf{r}_\theta = \bigl( -g\, h' \cos\theta,\; -g\, h' \sin\theta,\; g\, g' \bigr),
\qquad
\lVert \mathbf{r}_t \wedge \mathbf{r}_\theta \rVert = g \sqrt{g'^2 + h'^2} .
$$
Der Integrand hängt *nicht* von $\theta$ ab. Das Doppelintegral aus der Definition des Flächeninhalts reduziert sich daher auf das **Produkt** aus $2\pi$ und dem Integral über $t$. Das ist die behauptete Formel.
:::
::::

## Flächenintegrale skalarer Funktionen

:::definizione{#integrale-di-superficie titolo="Flächenintegral"}
$\Sigma = \mathbf{r}(D)$ eine normale Oberfläche und $f : \Sigma \to \mathbb{R}$ eine stetige Funktion sein. Das **Oberflächenintegrale** von $f$ über $\Sigma$ ist
$$
\iint_\Sigma f \, d\sigma = \iint_D f\bigl( \mathbf{r}(u, v) \bigr) \, \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv .
$$
Die Berechnung folgt immer dem gleichen Schema: Wir ersetzen die Parametrisierung in die Funktion, multiplizieren mit der Norm des Normalenvektors und integrieren über die Parameterdomäne. Für $f = 1$ erholen wir die Fläche der Oberfläche. Der Wert hängt nicht von der Parametrisierung ab. Wenn $f$ die Oberflächendichte einer Platte ist, die wie $\Sigma$ geformt ist, ist das Integral die **Masse** der Platte; dasselbe Integral wird verwendet, um Massenzentren und Trägheitsmomente der Materialoberflächen zu berechnen.
:::

:::esempio
Für $\Sigma$ den Teil der Ebene $z = 1 - x - y$ über dem Dreieck $T$ mit Eckpunkten $(0,0)$, $(1,0)$, $(0,1)$ haben wir $d\sigma = \sqrt{1 + 1 + 1} \, dx \, dy = \sqrt{3} \, dx \, dy$, also
$$
\iint_\Sigma z \, d\sigma = \sqrt{3} \iint_T (1 - x - y) \, dx \, dy = \frac{\sqrt{3}}{6} .
$$
:::

## Orientierte Flächen und Fluss

:::definizione{#superficie-orientata titolo="Orientierte Fläche"}
Eine reguläre Fläche von $\Sigma$ ist **orientiert**, wenn ein fortlaufendes Feld von normalen Richtungen $\mathbf{n}$ darauf gewählt wird. An jedem Punkt gibt es zwei mögliche Einheit Normalvektoren, einander gegenüber, so dass eine orientierbare Oberfläche zwei Orientierungen zulässt. Eine reguläre Parametrierung führt zu einer Orientierung durch
$$
\mathbf{n} = \frac{\mathbf{r}_u \wedge \mathbf{r}_v}{\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert} .
$$
Für eine geschlossene Fläche, d. h. eine Fläche, die einen beschränkten Raumbereich wie eine Kugel oder der Rand eines Würfels umschließt, ist die Standardorientierung die der **Außeneinheit normal**, die aus der geschlossenen Region hervorhebt. Für eine kartesische Oberfläche hat die durch die Parametrisierung induzierte Orientierung $\mathbf{r}(x,y) = (x, y, f(x,y))$ eine positive dritte Komponente und wird **nach oben gerichtet** genannt.

::grafico{xmin=-2.2 xmax=2.8 ymin=-2 ymax=2.4 uguale=1 nomi="x,z" curve="1.5*cos(t),1.5*sin(t),0,6.29" vettori="0.964,1.149,1.607,1.915,n;0.964,1.149,0.321,0.383,−n" punti="0.964,1.149" titolo="Abschnitt einer Kugel mit einer Mittenebene: An jedem Punkt sind zwei normale Richtungen gegenüber; für eine geschlossene Fläche wird $\mathbf{n}$ gewählt, die aus der eingeschlossenen Region herausgestiegen ist"}

:::

:::osservazione
Es gibt **nicht orientierbare Oberflächen**, auf denen *no* stetige Wahl des Einheitsnormalvektors möglich ist: das klassische Beispiel ist der **Möbius-Streifen**, ein Streifen, der nach einem halben Dreh geklebt wird, an dem der Einheitsnormalvektor stetig mit der entgegengesetzten Ausrichtung zum Ausgangspunkt zurückkehrt. Die Oberflächen in den Übungen, Graphen, Kugeln, Zylinder und Teilen von ihnen, sind alle orientierbar.
:::

:::definizione{#flusso titolo="Fluss eines Vektorfeldes"}
$\Sigma$ eine normale Oberfläche sein lassen, die vom Normalvektor $\mathbf{n}$ der Einheit ausgerichtet ist, und $\mathbf{F} : A \subseteq \mathbb{R}^3 \to \mathbb{R}^3$ ein stetiges Vektorfeld sein lassen, das auf einem offenen Satz mit $\Sigma$ definiert ist. Die **flux** von $\mathbf{F}$ bis $\Sigma$ ist
$$
\Phi_\Sigma(\mathbf{F}) = \iint_\Sigma \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iint_D \mathbf{F}\bigl( \mathbf{r}(u, v) \bigr) \cdot \bigl( \mathbf{r}_u \wedge \mathbf{r}_v \bigr) \, du \, dv ,
$$
Die zweite Gleichheit gilt, wenn die Parametrisierung die gewählte Orientierung induziert. Andernfalls wechselt der Fluss sein **Vorzeichen**. Beim Übergang vom ersten zum zweiten Ausdruck kürzt sich der Faktor $\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert$ aus dem Flächenelement mit dem Nenner des Einheitsnormalenvektors. In der Rechnung integrieren wir daher das Skalarprodukt des Felds mit dem *nicht* normierten Normalenvektor. Ist $\mathbf{F}$ das Geschwindigkeitsfeld einer Flüssigkeit, so gibt der Fluss das Flüssigkeitsvolumen an, das pro Zeiteinheit durch $\Sigma$ strömt. Dabei zählt die Richtung von $\mathbf{n}$ als positiv.
:::

:::teorema{#flusso-superficie-cartesiana titolo="Fluss durch den Graphen einer Funktion zweier Variablen"}
Wenn $\Sigma$ der Graph von $f : D \to \mathbb{R}$ der Klasse $C^1$ nach oben ausgerichtet ist und $\mathbf{F} = (F_1, F_2, F_3)$ stetig ist, dann
$$
\Phi_\Sigma(\mathbf{F}) = \iint_D \bigl( -F_1\, f_x - F_2\, f_y + F_3 \bigr) \, dx \, dy ,
$$
bei der die Bestandteile von $\mathbf{F}$ bei $(x, y, f(x, y))$ bewertet werden. Die Formel folgt aus der Definition des Flusses, da für die kartesische Parametrisierung der Normalenvektor $(-f_x, -f_y, 1)$ ist. Es reduziert den Fluss durch einen Graphen auf ein **doppeltes Integral über die Basisdomäne**, ohne die Parametrisierung explizit zu schreiben.
:::

## Divergenz und Rotation

:::definizione{#divergenza titolo="Divergenz"}
$\mathbf{F} = (F_1, F_2, F_3)$ sei ein Vektorfeld der Klasse $C^1$ auf einem offenen Satz $A \subseteq \mathbb{R}^3$. Die **Divergenz** von $\mathbf{F}$ ist die skalare Funktion
$$
\operatorname{div} \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} .
$$
Ein Feld mit identischen Abweichungen wird nichts **solenoidal** gesagt. Die geometrische Bedeutung der Divergenz wird durch das **divergenztheorem** gegeben: sein integraler über eine Region ist der äußere Fluss durch der Grenzwert, so $\operatorname{div} \mathbf{F}(P) > 0$ zeigt an, dass mehr Fluss eine Umgebung von $P$ verlässt, als in sie eintritt. Für das radiale Feld $\mathbf{F}(x, y, z) = (x, y, z)$ haben wir $\operatorname{div} \mathbf{F} = 3$ an jedem Punkt.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="0.59,0.12,0.88,0.18;1,0.67,1.5,1;1.77,0.35,2.65,0.53;0.33,0.5,0.5,0.75;0.23,1.18,0.35,1.77;1,1.5,1.5,2.24;-0.12,0.59,-0.18,0.88;-0.67,1,-1,1.5;-0.35,1.77,-0.53,2.65;-0.5,0.33,-0.75,0.5;-1.18,0.23,-1.77,0.35;-1.5,1,-2.24,1.5;-0.59,-0.12,-0.88,-0.18;-1,-0.67,-1.5,-1;-1.77,-0.35,-2.65,-0.53;-0.33,-0.5,-0.5,-0.75;-0.23,-1.18,-0.35,-1.77;-1,-1.5,-1.5,-2.24;0.12,-0.59,0.18,-0.88;0.67,-1,1,-1.5;0.35,-1.77,0.53,-2.65;0.5,-0.33,0.75,-0.5;1.18,-0.23,1.77,-0.35;1.5,-1,2.24,-1.5" titolo="Das Radialfeld $\mathbf{F}(x, y, z) = (x, y, z)$ in Plan $z = 0$: Pfeile kommen aus jedem Umfang in den Ursprung, in Übereinstimmung mit $\operatorname{div} \mathbf{F} = 3 > 0$"}

:::

:::definizione{#rotore titolo="Rotation"}
Das **Rotation** eines Feldes $\mathbf{F} = (F_1, F_2, F_3)$ der Klasse $C^1$ ist das Vektorfeld
$$
\operatorname{rot} \mathbf{F} =
\left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;
\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;
\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
die durch die formale Ausdehnung der Determinanten in Erinnerung bleiben
$$
\operatorname{rot} \mathbf{F} = \nabla \wedge \mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt]
F_1 & F_2 & F_3
\end{vmatrix} .
$$
Ein Feld mit identisch Nullrotor wird als **irrotational** bezeichnet. Die Bedeutung der Rotation wird durch **Stokes' Satz** gegeben: der Fluss der Rotation durch eine Oberfläche ist die Zirkulation des Feldes entlang des Randes, so dass die Rotation die Tendenz des Feldes misst, die Flüssigkeit, die ihr folgt lokal zu drehen. Für das Feld $\mathbf{F} = (-y, x, 0)$, das um die $z$-Achse dreht, berechnen wir $\operatorname{rot} \mathbf{F} = (0, 0, 2)$: ein Vektor, der entlang der Drehachse gerichtet ist.
:::

::::teorema{#proprieta-divergenza-rotore titolo="Eigenschaften von Divergenz und Rotation"}
Die Unterschiede und Rotationen sind **linear**. Außerdem halten für jede Funktion $f$ der Klasse $C^2$ und jedes Feld $\mathbf{F}$ der Klasse $C^2$ auf einem offenen Satz $A \subseteq \mathbb{R}^3$ folgende Identitäten:
$$
\operatorname{rot} \bigl( \nabla f \bigr) = \mathbf{0},
\qquad
\operatorname{div} \bigl( \operatorname{rot} \mathbf{F} \bigr) = 0 .
$$
Die erste Identität besagt, dass *jedes* Gradientenfeld **irrotational** ist; da konservative Felder Gradientenfelder sind, ist die Berechnung die Rotation der erste Test für Konservatives, das im Kapitel über Vektorfelder verwendet wird. Die zweite sagt, dass jede Rotation **solenoidal** ist, so dass ein Feld mit ungleich Null Divergenz nicht die Rotation eines $C^2$ Feldes ist.

:::dimostrazione
Für die erste Identität ist die erste Komponente von $\operatorname{rot}(\nabla f)$
$$
\frac{\partial}{\partial y} \frac{\partial f}{\partial z} - \frac{\partial}{\partial z} \frac{\partial f}{\partial y}
= f_{zy} - f_{yz} = 0 ,
$$
da $f$ von der Klasse $C^2$ ist und **Schwarzs Satz** gilt; die anderen beiden Komponenten verschwinden in gleicher Weise. Für die zweite Identität berechnen wir
$$
\operatorname{div} \bigl( \operatorname{rot} \mathbf{F} \bigr)
= \frac{\partial}{\partial x} \left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} \right)
+ \frac{\partial}{\partial y} \left( \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} \right)
+ \frac{\partial}{\partial z} \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
und die sechs gemischten zweiten Ableitungen **Cancel in Paaren**, wieder von Schwarzs Satz.
:::
::::

:::richiamo{titolo="Satz von Schwarz"}
Wenn $f$ in einem offenen Satz der Klasse $C^2$ ist, dann gilt für jedes Variablenpaar das gemischte zweite Ableitungen **Coincid**: $f_{xy} = f_{yx}$, und dasselbe gilt für jedes Variablenpaar.
:::

:::attenzione
Ein irrotationales Feld ist *nicht* notwendigerweise **konservativ**: das Feld $\mathbf{F} = \left( \dfrac{-y}{x^2 + y^2},\, \dfrac{x}{x^2 + y^2},\, 0 \right)$ hat verschwindende Rotation auf seiner Definitionsmenge, aber die Zirkulation $2\pi$ entlang eines Kreises um die $z$-Achse. Die konverse Implikation erfordert eine Voraussetzung auf der Definitionsmenge, und wir beziehen uns auf das Kapitel über Vektorfelder.
:::

## Der Gaußsche Integralsatz

:::definizione{#dominio-regolare titolo="Reguläres Gebiet im Raum"}
Eine geschlossene und beschränkte $V \subset \mathbb{R}^3$-Einheit ist eine **reguläre Definitionsmenge**, wenn ihr Grenzwert $\partial V$ die Verbindung einer endlichen Anzahl von regulären Flächen ist, die mit dem normalen Außenverkehr $\mathbf{n}$, der von $V$ verlassen wurde, ausgerichtet sind. Der Ball, der Würfel, der feste Zylinder und die zwischen zwei Graphen liegenden Regionen sind reguläre Definitionsmengen. Der Divergenzsatz ist auf diesen Sätzen angegeben.
:::

::::teorema{#teorema-della-divergenza titolo="Gaußscher Integralsatz"}
$V \subset \mathbb{R}^3$ sei ein reguläres Gebiet mit Rand $\partial V$, die mit der äußeren Einheit normal ausgerichtet sei, und $\mathbf{F}$ sei ein Vektorfeld der Klasse $C^1$ auf einem offenen Satz, der $V$ enthält. Dann gilt
$$
\iint_{\partial V} \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz .
$$
Das Theorem verwandelt einen **flux**in ein**triple integral** und umgekehrt. In Übungen ist es praktisch, wenn die Oberfläche geschlossen ist und die Divergenz einfach ist: der äußere Fluss des radialen Feldes $\mathbf{F} = (x, y, z)$ durch *jede* geschlossene Fläche entspricht $3 \operatorname{Vol}(V)$ ohne Parametrisierung.

:::dimostrazione
Wir beweisen die Identität der dritten Komponente,
$$
\iint_{\partial V} F_3 \, \mathbf{k} \cdot \mathbf{n} \; d\sigma = \iiint_V \frac{\partial F_3}{\partial z} \, dx \, dy \, dz ,
$$
bei einer normalen $V$-Achse in Bezug auf die $z$-Achse, d. h
$$
V = \bigl\{ (x, y, z) : (x, y) \in D,\; g(x, y) \leq z \leq h(x, y) \bigr\}
$$
mit $g, h$ der Klasse $C^1$ auf $D$. Durch die Reduktion Formeln für Triple Integrals, die rechte Seite ist
$$
\iint_D \left( \int_{g(x,y)}^{h(x,y)} \frac{\partial F_3}{\partial z} \, dz \right) dx \, dy
= \iint_D \Bigl( F_3\bigl(x, y, h(x,y)\bigr) - F_3\bigl(x, y, g(x,y)\bigr) \Bigr) \, dx \, dy ,
$$
durch das **fundamentale Theorem der Berechnung**, das auf die Variable $z$ angewendet wird. Die linke Seite spaltet sich über die drei Teile der Grenzwert. Auf dem oberen Graphen $z = h(x, y)$ ist die äußere Einheit normal nach oben, also parallel zu $(-h_x, -h_y, 1)$ und der Fluss von $F_3 \mathbf{k}$ entspricht $\iint_D F_3(x, y, h(x,y)) \, dx \, dy$, durch die Formel für den Fluss durch eine kartesische Oberfläche. Auf dem unteren Schaubild $z = g(x, y)$ zeigt die nach außen gerichtete Einheit normale Punkte nach unten, daher entspricht der Fluss $-\iint_D F_3(x, y, g(x,y)) \, dx \, dy$. Auf der seitlichen Oberfläche, wo $(x, y)$ entlang des Randes von $D$ verläuft, ist der Einheitsnormalvektor horizontal, also $\mathbf{k} \cdot \mathbf{n} = 0$ und der Beitrag ist **null**. Die Summe der drei Beiträge **koinzidiert mit der rechten Seite**, und dies beweist die Identität für die dritte Komponente. Wenn $V$ auch in Bezug auf die $x$- und $y$-Achsen normal ist, so werden die analogen Identitäten für $F_1$ und $F_2$ auf dieselbe Weise bewiesen und die Summe der drei gibt das Theorem. Für eine beliebige reguläre Definitionsmenge zersetzen wir $V$ in eine endliche Anzahl von Normalbereichen: Die Flüsse durch die Innenflächen räumen paarweise ab, da die beiden angrenzenden Teile sie mit entgegengesetzten Einheitsnormalen kreuzen.
:::
::::

:::richiamo{titolo="Fluss durch den Graphen einer Funktion zweier Variablen"}
Wenn $\Sigma$ das Diagramm von $f$ über $D$ nach oben ausgerichtet ist, dann $\Phi_\Sigma(\mathbf{F}) = \displaystyle\iint_D \bigl( -F_1 f_x - F_2 f_y + F_3 \bigr) \, dx \, dy$.
:::

:::osservazione
Das Theorienmaterial der Abweichung gilt *auch* nicht geschlossene Flächen, **Schließen**. Wenn $\Sigma$ eine Fläche mit Rand ist, fügen wir eine **Hilfsfläche** $\Sigma'$ hinzu, so dass $\Sigma \cup \Sigma'$ ein reguläres Gebiet $V$ umschließt; dann ist der Fluss durch $\Sigma$ das Integral der Divergenz über $V$ minus des Fluss durch $\Sigma'$, mit den äußeren Orientierungen. Die Technik ist praktisch, wenn $\Sigma'$ eine flache Scheibe ist, auf der der Fluss in wenigen Zeilen berechnet wird.
:::

## Der Satz von Stokes

:::definizione{#orientazione-coerente titolo="Verträgliche Orientierung von Fläche und Rand"}
$\Sigma$ eine normale Oberfläche sein, die durch den Einheitsvektor $\mathbf{n}$ ausgerichtet ist, dessen Rand $\partial\Sigma$ eine stückweise reguläre geschlossene Kurve ist. Der Grenzwert ist **orientiertes Kompatibel**mit $\Sigma$, wenn für einen Beobachter, der entlang $\mathbf{n}$ steht und entlang des Randes in der gewählten Richtung geht, die Oberfläche auf ihrem**links** bleibt. Für eine nach oben ausgerichtete kartesische Oberfläche ist die kompatible Ausrichtung der Grenzwert gegen den Uhrzeigersinn, wie von oben gesehen. Die Vereinbarkeit der beiden Orientierungen ist eine Voraussetzung des Stokes-Theorems: Die Umkehrung von *nur einer* der beiden wechselt das Vorzeichen der Gleichheit.
:::

::::teorema{#teorema-di-stokes titolo="Satz von Stokes für die Rotation"}
$\Sigma$ eine orientierte Normaloberfläche mit Randlinie $\partial\Sigma$ orientierte kompatibel sein lassen, und $\mathbf{F}$ ein Vektorfeld der Klasse $C^1$ auf einem offenen Satz mit $\Sigma$ sein lassen. Dann gilt
$$
\oint_{\partial\Sigma} \mathbf{F} \cdot d\mathbf{r}
= \iint_\Sigma \operatorname{rot} \mathbf{F} \cdot \mathbf{n} \; d\sigma .
$$
Die **Zirkulation** eines Feldes entlang einer geschlossenen Kurve im Raum ist der**Flux der Rotation**durch *jede* orientierte Oberfläche, deren kompatibel ausgerichtete Grenzwert diese Kurve ist. In Übungen wird der Satz in beiden Richtungen verwendet: eine komplizierte Zirkulation wird der Fluss einer Rotation, die oft einfach ist, und als Oberfläche wählen wir die bequemste unter denen mit der gleichen Grenzwert, in der Regel ein Teil einer Ebene.

:::dimostrazione
Für eine kartesische Oberfläche $z = f(x, y)$ über eine Definitionsmenge $D$ der Ebene wird die Linie Integral entlang $\partial\Sigma$ neu geschrieben, indem die Parametrisierung der Grenzwert ersetzt wird, als Linie Integral entlang des Randes $D$ in der $xy$-Ebene; **Greens Theorem** wird auf die letztere angewendet, und eine direkte Berechnung mit der Kettenregel zeigt, dass das resultierende Integrand mit $\operatorname{rot} \mathbf{F} \cdot (-f_x, -f_y, 1)$ zusammenfällt, das heißt mit dem Integrand des Flusses der Rotation. Der allgemeine Fall wird durch Zerlegen der Oberfläche in kartesische Teile: entlang der Innenschnitte die Zirkulationen kreuzweise stornieren, da jeder Schnitt zweimal in entgegengesetzte Richtungen durchquert wird. Alle Schritte zu schreiben erfordert nur Manipulationen von Ableitungen, ist aber langwierig, und wir beziehen uns auf die Standardlehrbücher des Kurses.
:::
::::

:::richiamo{titolo="Satz von Green"}
Wenn $D \subset \mathbb{R}^2$ ist ein reguläres Gebiet mit dem Rand $\partial D$ gegen den Uhrzeigersinn und $P, Q$ sind Klasse $C^1$ auf einem offenen, mit einem $D$, dann
$$
\oint_{\partial D} P \, dx + Q \, dy = \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx \, dy .
$$
:::

:::osservazione{#green-caso-particolare}
Green's Theorem ist der **Spezialfall von Stokes' Theorem**, in dem die Oberfläche flach ist. $\Sigma = D$ ein reguläres Gebiet in der Ebene $z = 0$ mit $\mathbf{n} = \mathbf{k}$ ausgerichtet sein und $\mathbf{F} = (P, Q, 0)$ mit $P$ und $Q$ unabhängig von $z$. Die kompatible Grenzwert ist der Grenzwert von $D$ gegen den Uhrzeigersinn durchquert, die Durchblutung reduziert sich auf $\oint_{\partial D} P \, dx + Q \, dy$, und der Fluss der Rotation reduziert sich auf
$$
\iint_D \operatorname{rot} \mathbf{F} \cdot \mathbf{k} \; d\sigma
= \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx \, dy ,
$$
da der dritte Bestandteil der Rotation $(P, Q, 0)$ $Q_x - P_y$ ist. Die Gleichheit von Stokes wird **Greens Formel**.
:::

:::osservazione
Stokes' Theorem erklärt die Verbindung zwischen irrotationalen Feldern und konservativen Feldern. Wenn $\operatorname{rot} \mathbf{F} = \mathbf{0}$ auf einem offenen Satz, in dem jede geschlossene Kurve der Rand einer im offenen Satz enthaltenen Fläche ist, ist *jede*Zirkulation von $\mathbf{F}$ Null, also ist das Feld**konservativ**. Die Bedingung für den Bereich und seine Folgen werden im Kapitel über Vektorfelder behandelt.
:::
