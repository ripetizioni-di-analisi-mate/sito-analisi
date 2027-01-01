---
titolo: "Komplexe Zahlen"
sommario: "Komplexe Zahlen in algebraischer, trigonometrischer und exponentieller Form, Berechnung von Potenzen und Wurzeln sowie Lösung von Gleichungen über den komplexen Zahlen."
---

## Definition und algebraische Form

:::definizione{#numero-complesso titolo="Komplexe Zahl"}
Eine **Komplexzahl** ist ein bestelltes Paar von $(a, b)$ reellen Zahlen, mit Summe und Produkt definiert durch
$$
\begin{gathered}
(a, b) + (c, d) = (a + c,\; b + d), \\[4pt]
(a, b) \cdot (c, d) = (ac - bd,\; ad + bc).
\end{gathered}
$$
Die komplexe Zahl wird mit $\mathbb{C}$ angegeben. Platz $i = (0, 1)$ folgt aus der Warendefinition $i^2 = (0,1) \cdot (0,1) = (-1, 0)$, und durch die Identifizierung $(a, 0)$ mit der tatsächlichen Nummer $a$ erhalten Sie Schreiben
$$
z = (a, b) = a + i b, \qquad i^2 = -1 ,
$$
**Algebra-Form**. In algebraischer Form berechnet man wie bei Polynomen in $i$, ersetzt $i^2$ durch $-1$ *jedes Mal* erscheint es.
:::

:::definizione{#parte-reale-immaginaria titolo="Realteil und Imaginärteil"}
Für $z = a + ib$ mit $a, b \in \mathbb{R}$ setzen wir
$$
\operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b .
$$
Der imaginäre Teil ist die reelle Zahl $b$, *nicht* $ib$. Zwei komplexe Zahlen sind **gleich** *wenn und nur wenn*sie den gleichen realen Teil und den gleichen imaginären Teil haben; Gleichungen, die durch Einstellung $z = x + iy$ gelöst werden, basieren auf dieser Eigenschaft, weil eine Gleichheit in $\mathbb{C}$ einem**System von zwei Gleichen** in $\mathbb{R}$ entspricht.
:::

:::osservazione
In $\mathbb{C}$ gibt es *no* **ordering**, die mit den Operationen kompatibel sind: Ausdrücke wie $z_1 < z_2$ haben keine Bedeutung zwischen nicht-realen komplexen Zahlen. Ungleichungen in $\mathbb{C}$ betreffen immer **reale Mengen**, wie den Modul oder den realen Teil.
:::

## Rechenoperationen

:::definizione{#operazioni titolo="Summe, Produkt, Kehrwert und Quotient"}
Für $z = a + ib$ und $w = c + id$:
$$
\begin{gathered}
z + w = (a + c) + i(b + d), \\[4pt]
z \cdot w = (ac - bd) + i(ad + bc), \\[6pt]
\frac{1}{z} = \frac{a - ib}{a^2 + b^2} \quad (z \neq 0), \qquad
\frac{z}{w} = z \cdot \frac{1}{w} \quad (w \neq 0).
\end{gathered}
$$
Das Produkt wird durch die Durchführung von $(a + ib)(c + id)$ mit dem Vertrieb Eigenschaften und ersetzen $i^2 = -1$. Für den Gegenwert und den Quotient werden Zähler und Nenner mit $c - id$ multipliziert, das **Konjugat** des Nenners $c + id$, so dass der Nenner zur reellen Zahl $(c + id)(c - id) = c^2 + d^2$ wird. Mit diesen Operationen $\mathbb{C}$ ist ein **Feld**: die gleichen algebraischen Regeln wie in $\mathbb{R}$ halten.
:::

:::esempio{titolo="Quotient in algebraischer Form"}
$$
\frac{2 + i}{1 - 3i}
= \frac{(2 + i)(1 + 3i)}{(1 - 3i)(1 + 3i)}
= \frac{2 + 6i + i + 3i^2}{1 + 9}
= \frac{-1 + 7i}{10}
= -\frac{1}{10} + \frac{7}{10}\, i
$$
Numerator und Nenner werden mit $1 + 3i$ multipliziert, dem Konjugat des Nenners; der Nenner wird $1^2 + 3^2 = 10$, was **real** ist, so dass das Ergebnis in realen Teil und imaginären Teil spaltet.
:::

## Komplexe Konjugation

:::definizione{#coniugato titolo="Komplexe Konjugation und ihre Eigenschaften"}
Das **Konjugat** von $z = a + ib$ ist
$$
\bar{z} = a - ib .
$$
Für jeden $z, w \in \mathbb{C}$ gelten
$$
\begin{gathered}
\overline{z + w} = \bar{z} + \bar{w}, \qquad \overline{z \cdot w} = \bar{z} \cdot \bar{w}, \qquad \overline{\bar{z}} = z, \\[6pt]
z + \bar{z} = 2 \operatorname{Re}(z), \qquad z - \bar{z} = 2i \operatorname{Im}(z),
\end{gathered}
$$
und $z = \bar{z}$ * wenn und nur wenn*$z$**real** ist. Das Konjunktivat dient dazu, die Nenner real zu machen, den tatsächlichen und imaginären Teil zu extrahieren, und erscheint in den Gleichungen mit $\bar{z}$, die durch die Bildung von $z = x + iy$ gelöst werden.
:::

:::definizione{#modulo titolo="Betrag und seine Eigenschaften"}
Der **modulus** von $z = a + ib$ ist die reelle Zahl
$$
|z| = \sqrt{a^2 + b^2} \geq 0 ,
$$
das ist Null *nur* für $z = 0$. Für jeden $z, w \in \mathbb{C}$ gelten
$$
\begin{gathered}
z \cdot \bar{z} = |z|^2, \qquad |z \cdot w| = |z| \, |w|, \qquad \left| \frac{z}{w} \right| = \frac{|z|}{|w|} \ \ (w \neq 0), \\[6pt]
|z + w| \leq |z| + |w| \quad \text{(Dreiecksungleichung)}.
\end{gathered}
$$
Identität $z \bar{z} = |z|^2$ tritt mit der Berechnung auf: $(a + ib)(a - ib) = a^2 + b^2$. Von ihr folgt die **Formel des gegenseitigen**, $\dfrac{1}{z} = \dfrac{\bar{z}}{|z|^2}$, und die **Multiplikation des Moduls**: $|zw|^2 = zw \, \overline{zw} = z \bar{z} \, w \bar{w} = |z|^2 |w|^2$. Das Modul beruht auf der trigonometrischen Form und den geometrischen Stellen der Ebene, die durch Gleichungen wie $|z - z_0| = r$ beschrieben werden.
:::

## Gaußsche Zahlenebene

:::definizione{#piano-di-gauss titolo="Gaußsche Zahlenebene"}
Die Zahl $z = a + ib$ steht im kartesischen Plan mit dem Koordinatenpunkt $(a, b)$: Die Achse der Assisse enthält die tatsächlichen Zahlen, die Achse der Sortierungen die imaginären Zahlen $ib$. Mit dieser Identifikation

- die Summe $z + w$ ist die Summe der Vektoren, die den Ursprung zu den Punkten $z$ und $w$ verbinden (**Parallelogrammregel**);
- Der Modul $|z|$ ist der **Abstand** der Position $z$ vom Ursprung und $|z - w|$ der Abstand zwischen den Punkten $z$ und $w$;
- Das Konjugat $\bar{z}$ ist die **Reflexion** von $z$ über die reale Achse.

Die Interpretation von $|z - w|$ als Distanz übersetzt Gleichungen und Ungleichungen mit dem Modul in Loci: $|z - z_0| = r$ ist der Kreis mit Zentrum $z_0$ und Radius $r$, $|z - z_0| \leq r$ ist die entsprechende Scheibe, $|z - z_1| = |z - z_2|$ ist der senkrechte Bisektor des Segments mit Endpunkten $z_1$ und $z_2$.

::grafico{xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 nomi="Re,Im" vettori="0,0,3,1,z;0,0,1,2,w;0,0,4,3,z + w" segmenti="3,1,4,3;1,2,4,3" titolo="Parallelogrammregel für $z = 3 + i$ und $w = 1 + 2i$. Die Summe $z + w = 4 + 3i$ ist die Diagonale des Parallelogramms mit den Seiten $z$ und $w$"}

::grafico{xmin=-1 xmax=4.5 ymin=-1 ymax=5 uguale=1 nomi="Re,Im" vettori="0,0,3,4,z" segmenti="3,0,3,4;0,4,3,4" titolo="Der Betrag von $z = 3 + 4i$ ist der Abstand des Punktes $(3, 4)$ vom Ursprung und beträgt $|z| = \sqrt{3^2 + 4^2} = 5$"}

::grafico{xmin=-1 xmax=4.5 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" vettori="0,0,3,2,z;0,0,3,-2,z̄" segmenti="3,2,3,-2" titolo="Die konjugierte Zahl $\bar{z} = 3 - 2i$ ist das Spiegelbild von $z = 3 + 2i$ an der reellen Achse"}

:::

:::esempio
$|z - i| = 2$ ist der Kreis mit Zentrum $(0, 1)$ und Radius $2$. Platz $z = x + iy$, die Gleichung wird $\sqrt{x^2 + (y - 1)^2} = 2$, das heißt $x^2 + (y - 1)^2 = 4$, das ist die **kartesische Gleichung** des gleichen Umfangs.

::grafico{curve="2*cos(t),1+2*sin(t),0,6.29" xmin=-3 xmax=3 ymin=-1.5 ymax=3.5 uguale=1 nomi="Re,Im" punti="0,1,pieno,i" segmenti="0,1,2,1" titolo="$|z - i| = 2$. Die Punkte im Abstand $2$ vom Punkt $i$ bilden den Kreis mit Mittelpunkt $(0, 1)$ und Radius $2$"}

:::

## Trigonometrische Form

:::definizione{#forma-trigonometrica titolo="Trigonometrische Form und Argument"}
Jede $z = a + ib \neq 0$ schreibt sich wie
$$
z = \rho \, (\cos\theta + i \sin\theta), \qquad \rho = |z| = \sqrt{a^2 + b^2},
$$
wobei $\theta$, das **argument** von $z$ genannt wird, der Winkel ist, den der Vektor von $z$ mit der positiven realen Achse bildet, bestimmt durch $\cos\theta = \dfrac{a}{\rho}$ und $\sin\theta = \dfrac{b}{\rho}$ bis zu Vielfachen von $2\pi$. Das **Prinzipalargument** ist der Wert $\theta \in (-\pi, \pi]$; für $a \neq 0$ wird es aus dem arctangent von $\dfrac{b}{a}$, korrigiert nach dem Quadranten, gewonnen:
$$
\theta =
\begin{cases}
\arctan \dfrac{b}{a} & \text{falls } a > 0 \\[10pt]
\arctan \dfrac{b}{a} + \pi & \text{falls } a < 0,\ b \geq 0 \\[10pt]
\arctan \dfrac{b}{a} - \pi & \text{falls } a < 0,\ b < 0 \\[10pt]
\dfrac{\pi}{2} & \text{falls } a = 0,\ b > 0 \\[10pt]
-\dfrac{\pi}{2} & \text{falls } a = 0,\ b < 0
\end{cases}
$$
Die Korrektur ist notwendig, weil der arctangent in $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ nur *-Winkel* zurückgibt, also Punkte mit positivem realen Teil. Die trigonometrische Form ist die Darstellung, die für Produkte, Kräfte und Wurzeln geeignet ist.
:::

:::esempio{titolo="Trigonometrische Form einer Zahl im zweiten Quadranten"}
$z = -1 + i$: Das Modul ist $\rho = \sqrt{1 + 1} = \sqrt{2}$. Da $a = -1 < 0$ und $b = 1 \geq 0$ das Hauptargument $\theta = \arctan(-1) + \pi = -\dfrac{\pi}{4} + \pi = \dfrac{3\pi}{4}$ ist, ist es daher
$$
z = \sqrt{2} \left( \cos \frac{3\pi}{4} + i \sin \frac{3\pi}{4} \right).
$$

::grafico{curve="0.35*cos(t),0.35*sin(t),0,2.356" xmin=-2 xmax=1.5 ymin=-0.8 ymax=1.8 uguale=1 nomi="Re,Im" vettori="0,0,-1,1,z" segmenti="-1,0,-1,1;0,1,-1,1" etichette="0.12,0.5,θ" titolo="$z = -1 + i$ hat den Betrag $\sqrt{2}$ und das Hauptargument $\theta = \dfrac{3\pi}{4}$"}

:::

:::teorema{#prodotto-quoziente-trigonometrico titolo="Produkt und Quotient in trigonometrischer Form"}
Wenn $z = \rho (\cos\theta + i \sin\theta)$ und $w = \sigma (\cos\varphi + i \sin\varphi)$ mit $\rho, \sigma > 0$, dann
$$
\begin{gathered}
z \cdot w = \rho \sigma \, \bigl( \cos(\theta + \varphi) + i \sin(\theta + \varphi) \bigr), \\[6pt]
\frac{z}{w} = \frac{\rho}{\sigma} \, \bigl( \cos(\theta - \varphi) + i \sin(\theta - \varphi) \bigr).
\end{gathered}
$$
Im Produkt werden die Moduli **multipliziert** und die Argumente **werden hinzugefügt**; im Quotient werden die Moduli geteilt und die Argumente subtrahiert. Die Produktformel wird durch Erweiterung des Produkts der beiden trigonometrischen Formen und Anwendung der Zusatzformeln für Sinus und Kosinus gewonnen; die Quotientformel folgt durch Anwendung der Produktformel auf $\dfrac{z}{w}$ und $w$. Multiplikation um $w$ bedeutet also, dass man sich um $\varphi$ dreht und um $\sigma$ skaliert: Diese **geometrische Interpretation** macht die Kräfte einfach.

::grafico{xmin=-1 xmax=3 ymin=-0.8 ymax=3.5 uguale=1 nomi="Re,Im" vettori="0,0,2,1,z;0,0,1,1,w;0,0,1,3,zw" titolo="Für $z = 2 + i$ und $w = 1 + i$ mit Betrag $\sqrt{2}$ und Argument $\dfrac{\pi}{4}$ erhält man das Produkt $zw = 1 + 3i$ durch Drehung von $z$ um $\dfrac{\pi}{4}$. Der Betrag des Produkts ist $\sqrt{5} \cdot \sqrt{2} = \sqrt{10}$"}

:::

::::teorema{#de-moivre titolo="Formel von de Moivre"}
Für jeden $\rho > 0$, $\theta \in \mathbb{R}$ und $n \in \mathbb{N}$, $n \geq 1$:
$$
\bigl( \rho (\cos\theta + i \sin\theta) \bigr)^n = \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr).
$$
Es reduziert die Berechnung einer Leistung auf die **Vermehrung des Arguments** durch $n$: Das Rechnen von $z^{10}$ erfordert nur die trigonometrische Form von $z$, anstatt von neun aufeinanderfolgenden Produkten. Es ist das Instrument für hohe Mächte und der Ausgangspunkt für die Wurzeln $n$-immer.

::grafico{xmin=-4.6 xmax=1.8 ymin=-0.8 ymax=2.8 uguale=1 nomi="Re,Im" vettori="0,0,1,1,z;0,0,0,2,z²;0,0,-2,2,z³;0,0,-4,0,z⁴" titolo="Die Potenzen von $z = 1 + i$ sind $z^2 = 2i$, $z^3 = -2 + 2i$ und $z^4 = -4$. Bei jedem Schritt wird der Betrag mit $\sqrt{2}$ multipliziert und das Argument um $\dfrac{\pi}{4}$ erhöht"}

:::dimostrazione
Wir fahren mit **induktion** am $n$. Für $n = 1$ besagt die Formel, dass $z^1 = \rho(\cos\theta + i\sin\theta)$, die trigonometrische Form von $z$ ist, so dass die Basis überprüft wird. Nehmen Sie die wahre Formel für $n$; dann
$$
\begin{aligned}
z^{n+1} &= z^n \cdot z \\[6pt]
&= \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr) \cdot \rho \, (\cos\theta + i \sin\theta) \\[6pt]
&= \rho^{n+1} \bigl( \cos(n\theta + \theta) + i \sin(n\theta + \theta) \bigr) \\[6pt]
&= \rho^{n+1} \bigl( \cos((n+1)\theta) + i \sin((n+1)\theta) \bigr),
\end{aligned}
$$
wobei der dritte Schritt die **Produktformel** in trigonometrischer Form anwendet. Die Formel gilt für $n + 1$, also durch Induktion für *jede* $n \geq 1$.
:::
::::

:::richiamo{titolo="Produkt in trigonometrischer Form"}
Wenn $z = \rho(\cos\theta + i\sin\theta)$ und $w = \sigma(\cos\varphi + i\sin\varphi)$, dann $z w = \rho\sigma \bigl( \cos(\theta + \varphi) + i \sin(\theta + \varphi) \bigr)$.
:::

## Exponentialform

:::definizione{#forma-esponenziale titolo="Eulersche Formel und Exponentialform"}
Für $\theta \in \mathbb{R}$ wird es
$$
e^{i\theta} = \cos\theta + i \sin\theta
$$
(**Eulero-Formulierung**). Jeder $z \neq 0$ kann dann in **exponentieller Form geschrieben werden**
$$
z = \rho \, e^{i\theta}, \qquad \rho = |z|, \quad \theta = \arg z .
$$
Die Definition steht im Einklang mit den Eigenschaften der Kräfte: Von dem Produkt in Trigonometrie folgt $e^{i\theta} e^{i\varphi} = e^{i(\theta + \varphi)}$ und die Formel von De Moivre wird $\left( \rho e^{i\theta} \right)^n = \rho^n e^{in\theta}$. Die exponentielle Form ist die kompakteste für Produkte, Quotienten, Kräfte und Wurzeln; darüber hinaus $e^{i\theta} = e^{i\varphi}$ * wenn und nur, wenn* $\theta - \varphi$ ist ein Integer Vielfaches von $2\pi$, und es ist diese Eigenschaft, die die $n$ Lösungen der Gleichungen $z^n = w$ erzeugt.
:::

:::esempio
$e^{i\pi} = \cos\pi + i\sin\pi = -1$ und $i = e^{i\frac{\pi}{2}}$. Die Zahl $z = \sqrt{2}\, e^{\,i\frac{3\pi}{4}}$ ist die Zahl $-1 + i$ des Beispiels über die trigonometrische Form, die in exponentieller Form geschrieben wurde.
:::

## n-te Wurzeln

::::teorema{#radici-n-esime titolo="n-te Wurzeln einer komplexen Zahl"}
$w = \sigma \, e^{i\varphi} \neq 0$ und $n \geq 1$ sollen eine ganze Zahl sein. Die Gleichung $z^n = w$ hat *genau * $n$ verschiedene Lösungen:
$$
z_k = \sqrt[n]{\sigma} \; e^{\,i \left( \frac{\varphi + 2k\pi}{n} \right)}, \qquad k = 0, 1, \dots, n - 1 .
$$
Die $n$ Wurzeln *alle*haben den gleichen Modul $\sqrt[n]{\sigma}$ und die Argumente, die sich um $\dfrac{2\pi}{n}$ unterscheiden: in der komplexen Ebene sind sie die Eckpunkte eines**regelmäßigen Polygons** mit $n$ Seiten, die im Kreis mit dem Ursprung mit Radius $\sqrt[n]{\sigma}$ zentriert eingeschrieben sind. Beachten Sie eine Wurzel, die anderen erhalten Sie durch Drehen von $\dfrac{2\pi}{n}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.4 uguale=1 nomi="Re,Im" punti="2,0,pieno,z₀;0.618,1.902,pieno,z₁;-1.618,1.176,pieno,z₂;-1.618,-1.176,pieno,z₃;0.618,-1.902,pieno,z₄" segmenti="2,0,0.618,1.902;0.618,1.902,-1.618,1.176;-1.618,1.176,-1.618,-1.176;-1.618,-1.176,0.618,-1.902;0.618,-1.902,2,0" titolo="Die fünften Wurzeln von $32$ sind $z_k = 2\, e^{\,i \frac{2k\pi}{5}}$ mit $k = 0, \dots, 4$. Sie bilden die Eckpunkte eines dem Kreis mit Radius $2$ einbeschriebenen regelmäßigen Fünfecks"}

:::dimostrazione
Platz $z = \rho \, e^{i\theta}$ mit $\rho > 0$, für die **De Moivre Formel** Gleichung $z^n = w$ entspricht $\rho^n e^{in\theta} = \sigma e^{i\varphi}$, d.h. das System
$$
\begin{cases}
\rho^n = \sigma \\[4pt]
n\theta = \varphi + 2k\pi, \quad k \in \mathbb{Z} .
\end{cases}
$$
Von der ersten Gleichung, da $\rho$ und $\sigma$ positive Realitäten sind, folgt $\rho = \sqrt[n]{\sigma}$; von der zweiten $\theta = \dfrac{\varphi + 2k\pi}{n}$. Zwei Werte $k$ und $k'$ geben die gleiche Lösung *if und nur wenn*die entsprechenden Argumente sich durch ein Vielfaches von $2\pi$ unterscheiden, das heißt, wenn $k - k'$ ein Vielfaches von $n$ ist; daher geben die Werte $k = 0, 1, \dots, n-1$ $n$ paarweise**distinkt** Lösungen an, und jede andere $k$ wiederholt eine von ihnen.
:::
::::

:::definizione{#radici-unita titolo="n-te Einheitswurzeln"}
Die Lösungen von $z^n = 1$ sind
$$
z_k = e^{\,i \frac{2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1 :
$$
die Eckpunkte des regulären Polygons mit $n$ Seiten, die in den **Einheitskreis** eingeschrieben sind, mit einem Eckpunkt bei $z_0 = 1$. Für $n = 4$ sind die Wurzeln $1, i, -1, -i$. Die Vervielfachung einer $n$-ten Wurzel $w$ durch die $n$-wurzeln der Einheit gibt *alle* die $n$-ten Wurzeln $w$.

::grafico{curve="cos(t),sin(t),0,6.29" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 nomi="Re,Im" punti="1,0,pieno,1;0,1,pieno,i;-1,0,pieno,−1;0,-1,pieno,−i" segmenti="1,0,0,1;0,1,-1,0;-1,0,0,-1;0,-1,1,0" titolo="Die vierten Einheitswurzeln $1$, $i$, $-1$ und $-i$ bilden die Eckpunkte eines dem Einheitskreis einbeschriebenen Quadrats"}

:::

## Gleichungen über den komplexen Zahlen

:::teorema{#equazioni-secondo-grado titolo="Quadratische Gleichungen mit reellen Koeffizienten"}
Die Gleichung $a z^2 + b z + c = 0$ mit $a, b, c \in \mathbb{R}$, $a \neq 0$ und Diskriminant $\Delta = b^2 - 4ac < 0$ hat die beiden **komplexen Konjugatlösungen**
$$
z = \frac{-b \pm i \sqrt{-\Delta}}{2a} .
$$
Die Formel folgt aus **abschließend das Quadrat**: von $\left( z + \dfrac{b}{2a} \right)^2 = \dfrac{\Delta}{4a^2} < 0$ und aus der Tatsache, dass die komplexen Zahlen, deren Quadrat gleich dem negativen realen $t$ sind $\pm i\sqrt{-t}$. In $\mathbb{C}$ hat jede quadratische Gleichung mit realen Koeffizienten daher **zwei Lösungen**, mit ihrer Vielfachheit gezählt.
:::

:::esempio
$z^2 - 2z + 5 = 0$: Der Diskriminierungshelfer ist $\Delta = 4 - 20 = -16 < 0$, also
$$
z = \frac{2 \pm i \sqrt{16}}{2} = 1 \pm 2i .
$$
Die beiden Lösungen sind **konjugat**, da *immer* bei Polynomen mit realen Koeffizienten auftritt.
:::

:::definizione{#equazioni-in-c titolo="Gleichungen mit komplexer Konjugation und Beträgen"}
Eine Gleichung, in der $\bar{z}$, $|z|$, $\operatorname{Re}(z)$ oder $\operatorname{Im}(z)$ erscheinen, ist *nicht*algebraisch allein in $z$ und wird durch die Einstellung $z = x + iy$ mit $x, y \in \mathbb{R}$ gelöst: durch die Ersetzung von $\bar{z} = x - iy$ und $|z| = \sqrt{x^2 + y^2}$, die Gleichung teilt sich in**realen und imaginären Teil** und wird zum System
$$
\begin{cases}
\operatorname{Re}(\text{linke Seite}) = \operatorname{Re}(\text{rechte Seite}) \\[4pt]
\operatorname{Im}(\text{linke Seite}) = \operatorname{Im}(\text{rechte Seite})
\end{cases}
$$
von zwei **realen Gleichungen** in den Unbekannten $x$ und $y$. Gleichungen der Form $z^n = w$ werden stattdessen mit der Formel für $n$-th Wurzeln gelöst, *ohne* gehen durch $x$ und $y$.
:::

:::esempio
$z + 2\bar{z} = 3 + i$: Platz $z = x + iy$, das erste Mitglied ist $x + iy + 2(x - iy) = 3x - iy$, also ist die Gleichung gleich dem System
$$
\begin{cases}
3x = 3 \\[4pt]
-y = 1
\end{cases}
$$
$x = 1$, $y = -1$, das heißt $z = 1 - i$.
:::

## Fundamentalsatz der Algebra

:::teorema{#teorema-fondamentale-algebra titolo="Fundamentalsatz der Algebra"}
Jedes Polynom $p(z) = a_n z^n + \dots + a_1 z + a_0$ mit komplexen Koeffizienten, Grad $n \geq 1$, hat *mindestens eine* Wurzel in $\mathbb{C}$. Durch wiederholte Anwendung der Teilung durch $z - z_0$ ergibt sich, dass $p$ mit einer Vielzahl von und **Faktoren**als*genau* $n$ Wurzeln zählt
$$
p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n).
$$
In $\mathbb{C}$, im Gegensatz zu in $\mathbb{R}$, bleibt keine polynomische Gleichung **ohne Lösungen**: die Anzahl der Wurzeln wird durch den Grad bestimmt. Die Demonstration erfordert komplexe Analyseinstrumente und wird angenommen.
:::

::::teorema{#radici-coniugate titolo="Konjugiert komplexe Nullstellen reeller Polynome"}
Wenn $p$ ein Polynom mit realen Koeffizienten ist und $z_0 \in \mathbb{C}$ eine seiner Wurzeln ist, dann ist $\bar{z}_0$ auch eine **root**von $p$, mit der*gleichen* Vielfachheit. Die nicht-realen Wurzeln eines echten Polynoms erscheinen daher in **Konjugatpaaren**; insbesondere ein echtes Polynom ungeraden Grades hat *mindestens eine* echte Wurzel.

:::dimostrazione
$p(z) = a_n z^n + \dots + a_1 z + a_0$ mit $a_k \in \mathbb{R}$ für alle $k$ und $p(z_0) = 0$. Da der Konjunktivat eines Betrags die Summe der Konjunktivate und das Konjunktivat eines Erzeugnisses das Produkt der Konjunktivate ist, wird er $\overline{z_0^{\,k}} = \bar{z}_0^{\,k}$ und somit
$$
\begin{aligned}
p(\bar{z}_0) &= \sum_{k=0}^{n} a_k \, \bar{z}_0^{\,k}
= \sum_{k=0}^{n} \overline{a_k} \; \overline{z_0^{\,k}} \\[6pt]
&= \overline{ \sum_{k=0}^{n} a_k \, z_0^{\,k} }
= \overline{p(z_0)} = \bar{0} = 0 ,
\end{aligned}
$$
wo der zweite Schritt $\overline{a_k} = a_k$ verwendet, weil die Koeffizienten real sind. $\bar{z}_0$ ist daher eine **root** von $p$. Was die Vielfachheit betrifft: Wenn $z_0$ Vielfachheit $m$ hat, dann $p(z) = (z - z_0)^m q(z)$ mit $q(z_0) \neq 0$; die Koeffizienten der Faktorisierung konjugiert, erhält man, dass $\bar{z}_0$ für das Konjugatpolynomium eine **Vielfachheit** $m$ hat, was mit $p$ zusammenfällt, weil die Koeffizienten real sind.
:::
::::

:::richiamo{titolo="Komplexe Konjugation und Rechenoperationen"}
Für jeden $z, w \in \mathbb{C}$: $\overline{z + w} = \bar{z} + \bar{w}$ und $\overline{z \cdot w} = \bar{z} \cdot \bar{w}$; zusätzlich $\bar{z} = z$, wenn und nur, wenn $z$ real ist.
:::

:::teorema{#fattorizzazione-reale titolo="Faktorisierung von Polynomen über den reellen Zahlen"}
Jedes Polynom mit realen Grad $n \geq 1$ Faktoren in $\mathbb{R}$ als Produkt von **linearen Faktoren**und**quadratischen Faktoren** mit negativen Diskriminanten. Die Faktorisierung wird aus dem Komplex gewonnen, indem jede nicht-reale Wurzel $z_0 = \alpha + i\beta$ mit ihrem **Konjugat** gekoppelt wird: das Produkt
$$
(z - z_0)(z - \bar{z}_0) = z^2 - 2\alpha z + (\alpha^2 + \beta^2)
$$
hat reale und diskriminierende Koeffizienten $4\alpha^2 - 4(\alpha^2 + \beta^2) = -4\beta^2 < 0$. Diese Faktorisierung wird bei der Integration rationaler Funktionen verwendet, wo die irreduzierbaren quadratischen Faktoren die Begriffe Logarithmus und Arctangent erzeugen.
:::

:::esempio
$p(z) = z^4 - 16$: Die Wurzeln sind die viereckigen Wurzeln von $16$, das heißt $2, 2i, -2, -2i$. Die Konjugatwurzeln $2i$ und $-2i$ werden paart, man erhält die **reale Faktorisierung**
$$
z^4 - 16 = (z - 2)(z + 2)(z^2 + 4).
$$
Der Faktor $z^2 + 4$ hat negative Diskriminanz und **ist nicht Faktor** weiter in $\mathbb{R}$.
:::
