---
titolo: "Geraden und Ebenen im Raum"
sommario: "Ebenen- und Geradengleichungen im Raum, gegenseitige Lage, Winkel, Abstände, orthogonale Projektionen, Ebenenbüschel und gemeinsames Lot zweier windschiefer Geraden."
---

## Ebenengleichung und Normalenvektor

:::definizione{#piano-per-un-punto titolo="Plan für einen Ort der Orthogonalität an einen Vektor"}
$P_0$ ein Punkt im Raum und $\vec{n}$ ein ungleich Null Vektor sein. Die Ebene bis $P_0$ orthogonal bis $\vec{n}$ ist der Satz der Punkte $P$, für die der Vektor $\overrightarrow{P_0 P}$ orthogonal bis $\vec{n}$ ist:
$$
\pi = \{ P : \vec{n} \cdot \overrightarrow{P_0 P} = 0 \} .
$$
Der Vektor $\vec{n}$ wird als ein **Normalenvektor** zur Ebene bezeichnet. Ein Plan wird dann durch einen Punkt und eine orthogonale Richtung bestimmt; da sich die Bedingung $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ nicht ändert, wenn sich $\vec{n}$ mit einer nicht-nulligen Zahl multipliziert, wird der Normalenvektor auf weniger als einen Faktor definiert. Für das Skalarprodukt und die Orthogonalität siehe das Thema Vektoren.

::grafico{f="2-x" vettori="1,1,2,2,n;1,1,3,-1;1,1,0.5,2.5,P₀Q" punti="1,1,pieno;3,-1,pieno,P;0.5,2.5,pieno,Q" etichette="3.45,-0.95,π;2.2,0.2,P₀P;0.5,0.72,P₀" xmin=-1 xmax=4 ymin=-2 ymax=3.2 uguale=1 nomi="x,z" titolo="Schnitt mit der Ebene $y = 0$ durch die Ebene $\pi : x + z = 2$ mit Normalenvektor $\vec{n} = (1, 0, 1)$. Der Vektor $\overrightarrow{P_0 P}$ mit $P \in \pi$ ist orthogonal zu $\vec{n}$, während für den Punkt $Q$ außerhalb der Ebene $\vec{n} \cdot \overrightarrow{P_0 Q} \neq 0$ gilt"}

:::

::::teorema{#equazione-cartesiana-piano titolo="Kartasianische Plangleichung"}
Jede Ebene im Raum ist die Lösungsmenge einer Gleichung
$$
ax + by + cz + d = 0 \qquad \text{mit } (a, b, c) \neq (0, 0, 0),
$$
und der Vektor $(a, b, c)$ ist normal zur Ebene. Umgekehrt stellt jede Gleichung dieser Art eine Ebene mit normalem Vektor $(a, b, c)$ dar. Die Komponenten eines Normalenvektors können daher von der Gleichung abgelesen werden, und ein Punkt und ein Normalenvektor reichen aus, um die Gleichung zu schreiben. Die Ebene bis $P_0 = (1, 2, -1)$ mit $\vec{n} = (2, -1, 3)$ hat Gleichung $2(x - 1) - (y - 2) + 3(z + 1) = 0$, das heißt $2x - y + 3z + 3 = 0$.

:::dimostrazione
$\pi$ sei die Ebene durch $P_0 = (x_0, y_0, z_0)$ orthogonal bis $\vec{n} = (a, b, c)$. Schreiben des Skalarprodukts in Komponenten, wird der Zustand $\vec{n} \cdot \overrightarrow{P_0 P} = 0$
$$
a(x - x_0) + b(y - y_0) + c(z - z_0) = 0 ,
$$
Das heißt, $ax + by + cz + d = 0$ mit $d = -(a x_0 + b y_0 + c z_0)$. Umgekehrt, lassen Sie die Gleichung mit $(a, b, c) \neq (0, 0, 0)$ gegeben werden und nehmen, zum Beispiel, $a \neq 0$. Der Punkt $P_0 = \left( -\dfrac{d}{a}, 0, 0 \right)$ erfüllt die Gleichung, also $d = -(a x_0 + b y_0 + c z_0)$ mit $(x_0, y_0, z_0) = P_0$. Durch die Ersetzung dieses Ausdrucks von $d$ wird die Gleichung zu $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$, was die Bedingung $\vec{n} \cdot \overrightarrow{P_0 P} = 0$; daher bilden die Lösungen die Ebene für $P_0$ Orthogonal bei $(a, b, c)$. Wenn $a = 0$, das gleiche Argument funktioniert, mit dem je nachdem, mit $b$ und $c$ ist ungleich Null.
:::
::::

:::osservazione{#piano-per-tre-punti titolo="Ebene durch drei Punkte"}
Drei nicht-kollineare Punkte $A$, $B$, $C$ bestimmen eine einzigartige Ebene. Die Vektoren $\overrightarrow{AB}$ und $\overrightarrow{AC}$ sind parallel zur Ebene und nicht parallel zueinander, so dass ihr Kreuzprodukt ein Normalenvektor ist:
$$
\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} .
$$
Entsprechend liegt der Punkt $P = (x, y, z)$ in der Ebene, wenn und nur, wenn die Vektoren $\overrightarrow{AP}$, $\overrightarrow{AB}$, $\overrightarrow{AC}$ koplanar sind, d. h., wenn und nur, wenn ihr skalares Dreifachprodukt Null ist:
$$
\begin{vmatrix}
x - x_A & y - y_A & z - z_A \\
x_B - x_A & y_B - y_A & z_B - z_A \\
x_C - x_A & y_C - y_A & z_C - z_A
\end{vmatrix} = 0 .
$$
Für $A = (1, 0, 0)$, $B = (0, 2, 0)$, $C = (0, 0, 3)$ haben wir $\overrightarrow{AB} \times \overrightarrow{AC} = (-1, 2, 0) \times (-1, 0, 3) = (6, 3, 2)$, also ist die Ebene $6x + 3y + 2z - 6 = 0$. Die Teilung durch $6$ ergibt $\dfrac{x}{1} + \dfrac{y}{2} + \dfrac{z}{3} = 1$, eine Form, in der die Abfänge der Ebene mit den drei Achsen abgelesen werden können.
:::

:::definizione{#equazioni-parametriche-piano titolo="Parametergleichungen des Plans"}
$P_0$ sei ein Punkt und $\vec{u}$, $\vec{w}$ zwei nicht-parallele Vektoren. Die Ebene durch $P_0$ parallel zu $\vec{u}$ und zu $\vec{w}$ wird durch die **parametrischen Gleichungen** beschrieben
$$
P = P_0 + s\,\vec{u} + t\,\vec{w}, \qquad s, t \in \mathbb{R} .
$$
Um in kartesische Form zu konvertieren, benötigt man einen Normalenvektor, der $\vec{n} = \vec{u} \times \vec{w}$ ist. Die Umwandlung zurück besteht aus der Lösung der kartesischen Gleichung, die zwei freie Variablen hat. Für die Ebene $x + y - z = 1$ setzen wir $y = s$, $z = t$ und erhalten $x = 1 - s + t$, also $P = (1, 0, 0) + s\,(-1, 1, 0) + t\,(1, 0, 1)$.
:::

## Geraden in Parameterform und kartesischer Form

:::definizione{#equazioni-parametriche-retta titolo="Parametergleichungen der Geraden"}
$P_0 = (x_0, y_0, z_0)$ sei ein Punkt und $\vec{v} = (v_1, v_2, v_3)$ ein ungleich Null-Vektor. Die Gerade durch $P_0$ parallel zu $\vec{v}$ ist der Satz von Punkten $P = P_0 + t\,\vec{v}$ für $t \in \mathbb{R}$, d.h. von Punkten, deren Koordinaten
$$
\begin{cases}
x = x_0 + v_1\, t \\[4pt]
y = y_0 + v_2\, t \\[4pt]
z = z_0 + v_3\, t
\end{cases}
\qquad t \in \mathbb{R} .
$$
Der Vektor $\vec{v}$ wird als **Richtungsvektor**der Gerade bezeichnet und seine Komponenten werden**Richtungszahlen** genannt; wie der Normalenvektor einer Ebene wird der Richtungsvektor bis zu einem Nicht-Null-Faktor definiert. Die Gerade durch zwei verschiedene Punkte $A$ und $B$ hat Richtungsvektor $\overrightarrow{AB}$.
:::

:::esempio
Die Gerade durch $A = (1, -1, 2)$ mit Richtungsvektor $\vec{v} = (2, 1, -3)$ hat die Parametergleichungen $x = 1 + 2t$, $y = -1 + t$ und $z = 2 - 3t$. Der Punkt $(5, 1, -4)$ liegt auf der Geraden, denn er ergibt sich für $t = 2$. Der Punkt $(3, 0, 0)$ liegt *nicht* auf der Geraden, da die ersten beiden Gleichungen $t = 1$ liefern, die dritte jedoch $t = \dfrac{2}{3}$.
:::

:::definizione{#equazioni-cartesiane-retta titolo="kartesische Gleichungen der Geraden"}
Eine Gerade ist der Schnitt von zwei nicht parallelen Ebenen, also beschreibt man sie mit dem System
$$
\begin{cases}
a_1 x + b_1 y + c_1 z + d_1 = 0 \\[4pt]
a_2 x + b_2 y + c_2 z + d_2 = 0
\end{cases}
\qquad \text{mit } \operatorname{rk} \begin{pmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{pmatrix} = 2 .
$$
Die beiden Gleichungen werden als **Cartessche Gleichungen** der Gerade bezeichnet. Die Rangbedingung besagt, dass die Normalenvektoren $\vec{n}_1$ und $\vec{n}_2$ nicht parallel sind; durch das **Rouche-Capelli-Theorem** hat das System dann $\infty^1$ Lösungen, die eine Gerade bilden. Die kartesischen Gleichungen einer Gerade sind *nicht* einzigartig, weil jedes Paar von verschiedenen Ebenen, die sie enthält, sie darstellt; die Menge aller dieser Ebenen ist der Bleistift von Ebenen, die die Gerade als ihre Achse haben.
:::

:::osservazione{#passaggio-tra-forme titolo="Wechsel zwischen den beiden Formen"}
- **Aus den Parametern für Abbildungen**: Es wird $t$ aus einer Gleichung abgeleitet, bei der der Koeffizient von Null abweicht und in den beiden anderen ersetzt wird. Für die Zeile des vorherigen Beispiels, $t = y + 1$ gibt $x = 2y + 3$ und $z = -3y - 1$, so dass die kartesischen Gleichungen sind
$$
\begin{cases}
x - 2y - 3 = 0 \\[4pt]
3y + z + 1 = 0
\end{cases}
$$
- **Von den Abbildungen bis zu den Parametern**: Das System wird durch die Wahl eines Parameters für eine freie Unbekannte oder durch die Berechnung eines Punkts und eines Vektors für den Direktor gelöst. Die Gerade liegt in beiden Ebenen, so dass sein Richtungsvektor orthogonal bis $\vec{n}_1$ und bis $\vec{n}_2$ ist und man nehmen kann
$$
\vec{v} = \vec{n}_1 \times \vec{n}_2 .
$$
Für die Gerade mit den Gleichungen $x + y - z = 1$ und $2x - y + z = 2$ erhalten wir $\vec{v} = (1, 1, -1) \times (2, -1, 1) = (0, -3, -3)$, parallel zu $(0, 1, 1)$. Die beiden Gleichungen sind $3x = 3$, also $x = 1$ und $y = z$; ein Punkt der Gerade ist $(1, 0, 0)$ und die parametrischen Gleichungen sind $x = 1$, $y = t$, $z = t$.
:::

## Lagebeziehungen zweier Ebenen sowie einer Geraden und einer Ebene

::::teorema{#posizione-due-piani titolo="Gegenseitige Stellung von zwei Etagen"}
$\pi_1 : a_1 x + b_1 y + c_1 z + d_1 = 0$ und $\pi_2 : a_2 x + b_2 y + c_2 z + d_2 = 0$ seien zwei Ebenen, und $A$ und $(A \mid b)$ seien die Koeffizientenmatrix und die Augmented Matrix des Systems, das durch die beiden Gleichungen gebildet wird.

- Wenn $\operatorname{rk} A = 2$, die Ebenen sind **intersecting** und treffen sich in einer Gerade.
- Wenn $\operatorname{rk} A = 1$ und $\operatorname{rk} (A \mid b) = 2$ sind die Ebenen parallel und deutlich.
- Wenn $\operatorname{rk} A = \operatorname{rk} (A \mid b) = 1$, die Ebenen übereinstimmen.

In der Praxis sind die Ebenen *parallel*, wenn die Normalenvektoren proportional sind, und *coinident*, wenn die gesamten Gleichungen proportional sind. Die Ebenen $x + 2y - z = 1$ und $2x + 4y - 2z = 5$ sind parallel und deutlich, seit $(2, 4, -2) = 2\,(1, 2, -1)$ während $5 \neq 2 \cdot 1$.

:::dimostrazione
Die Punkte, die den beiden Ebenen gemeinsam sind, sind die Lösungen des Systems von zwei Gleichungen in drei Unbekannten. Wenn $\operatorname{rk} A = 2$, dann auch $\operatorname{rk} (A \mid b) = 2$, da die Augmented Matrix hat zwei Zeilen; durch die **Rouche-Capelli-Theorem** die Lösungen dann abhängig von $3 - 2 = 1$ Parameter und bilden eine Zeile. Wenn $\operatorname{rk} A = 1$, die beiden Zeilen von $A$ proportional sind, so sind die Normalenvektoren parallel. In diesem Fall, wenn $\operatorname{rk} (A \mid b) = 2$ das System keine Lösungen hat und die Pläne getrennt sind; wenn $\operatorname{rk} (A \mid b) = 1$ die zweite Gleichung ist ein Vielfaches der ersten und die beiden Ebenen übereinstimmen.
:::
::::

:::richiamo{titolo="Rouché-Kapelle"}
$Ax = b$ sei ein lineares System in $n$ Unbekannten. Das System hat Lösungen, wenn und nur wenn $\operatorname{rk} A = \operatorname{rk} (A \mid b)$; in diesem Fall sind die Lösungen von $n - \operatorname{rk} A$ freien Parametern abhängig.
:::

::::teorema{#posizione-retta-piano titolo="Gegenseitige Stellung einer Gerade und eines Plans"}
$r$ die Gerade $P = P_0 + t\,\vec{v}$ und $\pi$ die Ebene $ax + by + cz + d = 0$, mit normalem Vektor $\vec{n} = (a, b, c)$.

- Wenn $\vec{n} \cdot \vec{v} \neq 0$, die Gerade und die Ebene sind **intersecting** an einem einzigen Punkt.
- Wenn $\vec{n} \cdot \vec{v} = 0$ und $P_0 \notin \pi$, die Gerade ist parallel zur Ebene und hat keine Punkte gemeinsam mit ihr.
- Wenn $\vec{n} \cdot \vec{v} = 0$ und $P_0 \in \pi$, die Gerade ist in der Ebene enthalten.

Das Kriterium erfordert ein einziges Skalarprodukt. Im Schnittfall wird der gemeinsame Punkt gefunden, indem die parametrischen Gleichungen in die Gleichung der Ebene ersetzt werden. Für $r : P = (1 + t,\ 2t,\ -1 + t)$ und $\pi : x - y + 2z = 1$ haben wir $\vec{n} \cdot \vec{v} = (1, -1, 2) \cdot (1, 2, 1) = 1 \neq 0$; die Substitution ergibt $t - 1 = 1$, also $t = 2$ und die gemeinsame Ziffer $(3, 4, 1)$.

:::dimostrazione
Sowohl $P_0 = (x_0, y_0, z_0)$. Die Ersetzung der Koordinaten von $P_0 + t\,\vec{v}$ in die Gleichung der Ebene ergibt die lineare Gleichung in der unbekannten $t$
$$
(\vec{n} \cdot \vec{v})\, t + (a x_0 + b y_0 + c z_0 + d) = 0 .
$$
Wenn $\vec{n} \cdot \vec{v} \neq 0$ die Gleichung eine einzigartige Lösung hat, so haben die Gerade und die Ebene einen einzigen gemeinsamen Punkt. Wenn $\vec{n} \cdot \vec{v} = 0$ die Gleichung auf $a x_0 + b y_0 + c z_0 + d = 0$ reduziert, was nicht von $t$ abhängt. Wenn $P_0 \in \pi$ diese Gleichheit wahr ist, liegt daher jeder Punkt der Gerade in der Ebene; wenn $P_0 \notin \pi$ sie falsch ist, liegt kein Punkt der Gerade in der Ebene.
:::
::::

## Lagebeziehungen zweier Geraden

:::definizione{#rette-sghembe titolo="Gerade Kompanie und gerade Schambeine"}
Zwei Geraden im Raum werden **coplanar** genannt, wenn es eine Ebene gibt, die beide enthält, und **skew** ansonsten. Zwei koplanare Geraden sind *intersektion* wenn sie einen einzigen Punkt gemeinsam haben, und *parallel* wenn sie parallele Richtungsvektoren haben; zwei parallele Geraden mit einem gemeinsamen Punkt zusammenfallen. Zwei Skew-Geraden haben keine gemeinsamen Punkte und sind nicht parallel, eine Situation, die in der Ebene nicht auftritt. Die $x$-Achse und die Gerade mit den Gleichungen $x = 0$, $z = 1$ sind skew, weil sie keine gemeinsamen Punkte (auf der ersten $z = 0$, auf der zweiten $z = 1$) und ihre Richtung Vektoren $(1, 0, 0)$ und $(0, 1, 0)$ sind nicht parallel.
:::

::::teorema{#criterio-complanarita-rette titolo="Kriterium der Vergleichbarkeit von zwei Geraden"}
Lassen Sie $r$ die Gerade durch $A$ mit Richtungsvektor $\vec{v}$ und $s$ die Gerade durch $B$ mit Richtungsvektor $\vec{w}$ sein. Die Geraden $r$ und $s$ sind koplanar, wenn und nur wenn
$$
\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = 0 ,
$$
Das heißt, wenn und nur, wenn die Determinante der Matrix, deren Zeilen die Komponenten von $\overrightarrow{AB}$, $\vec{v}$ und $\vec{w}$ sind, Null ist. Das Kriterium legt mit einem Determinanten der Ordnung $3$ fest, ob zwei Geraden schräg sind, ohne nach den gemeinsamen Punkten zu suchen.

:::dimostrazione
Wenn $\vec{v}$ und $\vec{w}$ parallel sind, ist das Kreuzprodukt $\vec{v} \times \vec{w}$ gleich Null und somit das skalare Dreifachprodukt gleich Null; andererseits sind zwei parallele Geraden koplanar, also in diesem Fall die Äquivalenz gilt. $\vec{v}$ und $\vec{w}$ sollen nicht parallel sein. Wenn die Geraden in einer Ebene $\pi$ liegen, sind die Vektoren $\overrightarrow{AB}$, $\vec{v}$, $\vec{w}$ parallel zu $\pi$, also sind sie koplanar und ihr skalares Dreifachprodukt ist Null durch das **Koplanaritätskriterium** für Vektoren. Umgekehrt, nehmen Sie an, das skalare Dreifachprodukt ist Null und lassen $\pi$ die Ebene durch $A$ mit normalem Vektor $\vec{n} = \vec{v} \times \vec{w}$ sein, das ungleich Null ist. Die Ebene enthält $r$, seit $A \in \pi$ und $\vec{n} \cdot \vec{v} = 0$. Die Ebene enthält auch $B$, seit $\vec{n} \cdot \overrightarrow{AB} = 0$ und seit $\vec{n} \cdot \vec{w} = 0$ enthält sie die ganze Gerade $s$ durch das Theorem auf der relativen Position einer Gerade und einer Ebene. Die Geraden sind daher koplan.
:::
::::

:::richiamo{titolo="Kriterium der Kopplung von drei Vektoren"}
Drei Vektoren $\vec{u}$, $\vec{v}$, $\vec{w}$ im Raum sind koplanar, wenn und nur wenn $\vec{u} \cdot (\vec{v} \times \vec{w}) = 0$.
:::

:::osservazione{#classificazione-due-rette titolo="Einreihung von zwei geraden"}
Wenn eine der Geraden in kartesischer Form angegeben ist, berechnen Sie zunächst einen Punkt und einen Richtungsvektor davon. Die Klassifizierung erfordert dann zwei Kontrollen.

- Wenn $\vec{v}$ und $\vec{w}$ parallel sind, sind die Geraden **parallel**; sie fallen zusammen, wenn $B \in r$.
- Wenn $\vec{v}$ und $\vec{w}$ nicht parallel sind und $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = 0$, sind die Geraden **intersektioniert**, und der gemeinsame Punkt wird durch die Lösung des Systems $A + t\,\vec{v} = B + u\,\vec{w}$ in den Unbekannten $t$ und $u$ gefunden.
- Wenn $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) \neq 0$, die Geraden sind **skew**.
:::

:::esempio
$r : P = (t,\ 1 + t,\ 1)$, mit $A = (0, 1, 1)$ und $\vec{v} = (1, 1, 0)$, und $s : P = (1,\ u,\ 2u)$, mit $B = (1, 0, 0)$ und $\vec{w} = (0, 1, 2)$. Die Richtungsvektoren sind nicht parallel und $\vec{v} \times \vec{w} = (2, -2, 1)$. Da $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = (1, -1, -1) \cdot (2, -2, 1) = 3 \neq 0$ sind die Geraden **Skew**. Die Gerade $s' : P = (2,\ 2 + u,\ -1 + 2u)$, parallel zu $s$ und durch $B' = (2, 2, -1)$, gibt stattdessen $\overrightarrow{AB'} \cdot (\vec{v} \times \vec{w}) = (2, 1, -2) \cdot (2, -2, 1) = 0$, also $r$ und $s'$ sind **intersecting**. Das System $t = 2$, $1 + t = 2 + u$, $1 = -1 + 2u$ hat die Lösung $t = 2$, $u = 1$, und der gemeinsame Punkt ist $(2, 3, 1)$.
:::

## Winkel zwischen Geraden und Ebenen

Winkel werden mit dem Skalarprodukt der Richtung und den Normalenvektoren berechnet, und der akute oder rechte Winkel wird immer gewählt.

:::definizione{#angolo-tra-rette titolo="Winkel zwischen zwei Geraden"}
$r$ und $s$ zwei Geraden mit Richtungsvektoren $\vec{v}$ und $\vec{w}$ sein. Das **Winkel** zwischen $r$ und $s$ ist die Zahl $\theta \in \left[0, \dfrac{\pi}{2}\right]$, so dass
$$
\cos\theta = \frac{|\vec{v} \cdot \vec{w}|}{\|\vec{v}\|\, \|\vec{w}\|} .
$$
Der absolute Wert ist notwendig, weil der Richtungsvektor bis zu Zeichen definiert ist, und $\vec{v}$ durch $-\vec{v}$ zu ersetzen, macht den Winkel zwischen den Vektoren zu seiner Ergänzung. Die Definition gilt auch für die Skew-Geraden. Für $\vec{v} = (1, 1, 0)$ und $\vec{w} = (1, 0, 0)$ es gilt $\cos\theta = \dfrac{1}{\sqrt{2}}$, also $\theta = \dfrac{\pi}{4}$.
:::

:::definizione{#angolo-retta-piano titolo="Winkel zwischen einer Gerade und einer Ebene"}
$r$ eine Gerade mit Richtungsvektor $\vec{v}$ und $\pi$ eine Ebene mit Normalvektor $\vec{n}$ sein. Das **Winkel** zwischen $r$ und $\pi$ ist der Winkel $\theta \in \left[0, \dfrac{\pi}{2}\right]$ zwischen $r$ und seine orthogonale Projektion auf $\pi$, mit $\theta = \dfrac{\pi}{2}$ wenn $r$ senkrecht zu $\pi$ ist. Da $\vec{n}$ zur Ebene orthogonal ist, ist der Winkel zwischen $r$ und $\vec{n}$ Richtung $\dfrac{\pi}{2} - \theta$, daher
$$
\sin\theta = \frac{|\vec{v} \cdot \vec{n}|}{\|\vec{v}\|\, \|\vec{n}\|} .
$$
Die Formel enthält den *sine*, da das Skalarprodukt den Winkel mit dem Normalen misst. Für $\vec{v} = (1, 0, 1)$ und die Ebene $x + y = 2$, mit $\vec{n} = (1, 1, 0)$, haben wir $\sin\theta = \dfrac{1}{2}$, also $\theta = \dfrac{\pi}{6}$.

::grafico{f="0.5*x" vettori="0,0,0,2,n;0,0,2.4,1.2" etichette="1.0,0.85,v;1.3,0.2,θ;0.2,1.3,π/2 − θ;3,-0.4,π;-2.6,-1,r" xmin=-3 xmax=3.4 ymin=-1.6 ymax=2.5 uguale=1 nomi="x,z" titolo="Schnitt mit der Ebene $y = 0$ durch die Ebene $\pi : z = 0$ und die Ursprungsgerade $r$ mit $\vec{v} = (2, 0, 1)$. Dabei bildet $r$ mit $\pi$ den Winkel $\theta$ und mit $\vec{n} = (0, 0, 1)$ den Winkel $\dfrac{\pi}{2} - \theta$"}

:::

:::definizione{#angolo-tra-piani titolo="Winkel zwischen zwei Etagen"}
$\pi_1$ und $\pi_2$ sollen zwei Ebenen mit Normalenvektoren $\vec{n}_1$ und $\vec{n}_2$ sein. Das **Winkel** zwischen $\pi_1$ und $\pi_2$ ist die Zahl $\theta \in \left[0, \dfrac{\pi}{2}\right]$, so dass
$$
\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\|\, \|\vec{n}_2\|} .
$$
Wenn die Ebenen sich durchschneiden, zeigt der Schnitt durch eine Ebene senkrecht zur gemeinsamen Gerade sie als zwei Geraden, und die Normalenvektoren als zwei Vektoren orthogonal zu diesen Geraden; daher der Winkel zwischen den Normalen gleich dem Winkel zwischen den beiden Geraden des Abschnitts. Für $\pi_1 : x - y = 0$ und $\pi_2 : y - z = 0$ es gilt $|\vec{n}_1 \cdot \vec{n}_2| = |(1, -1, 0) \cdot (0, 1, -1)| = 1$ und $\|\vec{n}_1\| = \|\vec{n}_2\| = \sqrt{2}$, also $\cos\theta = \dfrac{1}{2}$ und $\theta = \dfrac{\pi}{3}$.

::grafico{f="x" vettori="0,0,0,1.8,n₁;0,0,-1.27,1.27,n₂" etichette="2.7,-0.4,π₁;2.1,2.5,π₂;0.6,0.22,θ;-0.35,1.05,θ" xmin=-2.4 xmax=3 ymin=-1.2 ymax=2.8 uguale=1 nomi="x,z" titolo="Schnitt mit der Ebene $y = 0$ durch die Ebenen $\pi_1 : z = 0$ und $\pi_2 : x - z = 0$, die sich in der $y$-Achse schneiden. Ihre Spuren bilden den Winkel $\theta = \dfrac{\pi}{4}$, denselben wie die Normalenvektoren $\vec{n}_1 = (0, 0, 1)$ und $\vec{n}_2 = (-1, 0, 1)$"}

:::

:::osservazione{#parallelismo-perpendicolarita titolo="Parallelismus und Rechtschaffenheit"}
Die Bedingungen für Parallelität und Senkrechtheit können aus der Richtung und den Normalenvektoren bestimmt werden.

- Eine Gerade $r$ ist parallel zur Ebene $\pi$, wenn sie nur $\vec{v} \cdot \vec{n} = 0$ ist und gerade $\pi$ ist, wenn $\vec{v}$ und $\vec{n}$ parallel sind.
- Zwei Ebenen sind parallel, wenn und nur, wenn $\vec{n}_1$ und $\vec{n}_2$ parallel sind, und sind senkrecht, wenn und nur, wenn $\vec{n}_1 \cdot \vec{n}_2 = 0$.
- Zwei Geraden sind senkrecht, wenn und nur, wenn $\vec{v} \cdot \vec{w} = 0$, auch wenn sie schräg sind.

Diese Bedingungen werden verwendet, um Gleichungen von Geraden und Ebenen, die bestimmten Einschränkungen unterliegen, zu schreiben. Die Gerade durch $P_0$ senkrecht zur Ebene $\pi$ hat Richtungsvektor $\vec{n}$, und die Ebene durch $P_0$ senkrecht zur Gerade $r$ hat Normalenvektor $\vec{v}$.
:::

## Abstände

::::teorema{#distanza-punto-piano titolo="Abstand eines Punktes von einem Stock"}
$P_1 = (x_1, y_1, z_1)$ sei ein Punkt und $\pi : ax + by + cz + d = 0$ eine Ebene. Der Abstand von $P_1$ bis $\pi$, d.h. der Mindestabstand von $P_1$ zu den Punkten von $\pi$, ist
$$
d(P_1, \pi) = \frac{|a x_1 + b y_1 + c z_1 + d|}{\sqrt{a^2 + b^2 + c^2}} ,
$$
und das Minimum wird am Fuß $H$ des senkrechten bis $\pi$ aus $P_1$ gezogenen erreicht. Die Formel ist das Analog der einen für den Abstand von einem Punkt zu einer Gerade in der Ebene: im Zähler werden die Koordinaten des Punktes in die linke Seite der Gleichung ersetzt, im Nenner ist die Norm des Normalenvektors. Für $P_1 = (2, 1, -1)$ und $\pi : x + 2y + 2z - 6 = 0$ erhalten wir $d = \dfrac{|2 + 2 - 2 - 6|}{3} = \dfrac{4}{3}$.

::grafico{f="2-x" vettori="3,-1,4,0,n;3,-1,3,3,P₀P₁" segmenti="3,3,1,1" punti="3,-1,pieno;1,1,pieno,H;3,3,pieno,P₁" etichette="-0.6,2.2,π;2.5,-1.35,P₀" xmin=-1 xmax=4.6 ymin=-1.8 ymax=3.6 uguale=1 nomi="x,z" titolo="Schnitt mit der Ebene $y = 0$ durch die Ebene $\pi : x + z = 2$ und den Punkt $P_1 = (3, 0, 3)$. Der Abstand $\|\overrightarrow{H P_1}\| = 2\sqrt{2}$ ist der Betrag der Komponente von $\overrightarrow{P_0 P_1}$ in Richtung $\vec{n} = (1, 0, 1)$"}

:::dimostrazione
$\vec{n} = (a, b, c)$ und $H$ sei der Punkt, wo die Gerade durch $P_1$ mit Richtungsvektor $\vec{n}$ $\pi$ trifft; dieser Punkt existiert und ist durch das Theorem auf der relativen Position einer Gerade und einer Ebene, seit $\vec{n} \cdot \vec{n} \neq 0$, einzigartig. Für jeden $Q \in \pi$ ist der Vektor $\overrightarrow{HQ}$ orthogonal bis $\vec{n}$, während $\overrightarrow{H P_1}$ parallel zu $\vec{n}$ ist, daher durch das **Pythagoreen-Theorem**
$$
\|\overrightarrow{Q P_1}\|^2 = \|\overrightarrow{H P_1}\|^2 + \|\overrightarrow{Q H}\|^2 \geq \|\overrightarrow{H P_1}\|^2 ,
$$
mit Gleichheit nur für $Q = H$. Die Entfernung beträgt daher $\|\overrightarrow{H P_1}\|$. Jetzt soll $P_0$ ein Punkt von $\pi$ sein. Da $\overrightarrow{P_0 P_1} = \overrightarrow{P_0 H} + \overrightarrow{H P_1}$ und $\overrightarrow{P_0 H}$ orthogonal bis $\vec{n}$ sind, haben wir $\vec{n} \cdot \overrightarrow{P_0 P_1} = \vec{n} \cdot \overrightarrow{H P_1}$, und dieses letzte Produkt entspricht $\pm \|\vec{n}\|\, \|\overrightarrow{H P_1}\|$, weil die beiden Vektoren parallel sind. Also gilt
$$
d(P_1, \pi) = \frac{|\vec{n} \cdot \overrightarrow{P_0 P_1}|}{\|\vec{n}\|} .
$$
Schließlich erfüllt $P_0$ die Gleichung der Ebene, also $a x_0 + b y_0 + c z_0 = -d$ und $\vec{n} \cdot \overrightarrow{P_0 P_1} = a x_1 + b y_1 + c z_1 + d$, die die Formel gibt.
:::
::::

::::teorema{#distanza-punto-retta titolo="Abstand eines Punktes von einer Geraden"}
Lassen $r$ die Gerade durch $A$ mit Richtungsvektor $\vec{v}$ und $P$ ein Punkt sein. Die Entfernung von $P$ bis $r$ ist
$$
d(P, r) = \frac{\|\overrightarrow{AP} \times \vec{v}\|}{\|\vec{v}\|} .
$$
Alternativ findet man den Fuß $H$ des Senkrechten, indem man $r$ mit der Ebene durch $P$ orthogonal bis $r$ durchschneidet und $\|\overrightarrow{HP}\|$ berechnet; diese zweite Methode gibt auch die Projektion von $P$ auf $r$. Für $A = (1, 0, 0)$, $\vec{v} = (1, 2, 2)$ und $P = (2, 2, -1)$ haben wir $\overrightarrow{AP} \times \vec{v} = (1, 2, -1) \times (1, 2, 2) = (6, -3, 0)$, mit der Norm $3\sqrt{5}$, und seit $\|\vec{v}\| = 3$ ist die Entfernung $\sqrt{5}$.

::grafico{f="1+0*x" area="((x+2)/2+1+3-abs((x+2)/2+1-3))/2;(x/2+2+abs(x/2))/2;-2;4" vettori="-2,1,0,1,v;-2,1,2,3" segmenti="2,3,2,1" punti="-2,1,pieno;2,1,pieno,H;2,3,pieno,P" etichette="4.3,0.55,r;-0.6,2.2,AP;-2.6,1.2,A" xmin=-2.8 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="In der Ebene $z = 0$ seien die Gerade $r$ durch $A = (-2, 1, 0)$ mit $\vec{v} = (2, 0, 0)$ und der Punkt $P = (2, 3, 0)$ gegeben. Das von $\vec{v}$ und $\overrightarrow{AP}$ aufgespannte Parallelogramm hat die Grundseite $\|\vec{v}\| = 2$ und die Höhe $d(P, r) = \|\overrightarrow{HP}\| = 2$"}

:::dimostrazione
Die Vektoren $\vec{v}$ und $\overrightarrow{AP}$ auf den Punkt $A$ stellen. Das parallele Bild, das sie bestimmen, hat die Fläche $\|\overrightarrow{AP} \times \vec{v}\|$, durch die geometrische Bedeutung des Kreuzprodukts. Die gleiche Fläche ist das Produkt von Basis und Höhe: die Basis ist die Seite $\vec{v}$, der Länge $\|\vec{v}\|$, die auf $r$ liegt, und die Höhe relativ zu dieser Basis ist der Abstand von $P$ zur Gerade $r$. Die Aufteilung des Bereichs durch $\|\vec{v}\|$ gibt die Formel.
:::
::::

:::osservazione{#distanze-tra-rette-e-piani titolo="Entfernungen zwischen Geraden und Stockwerken"}
Die anderen Entfernungen reduzieren sich auf die beiden vorherigen Formeln.

- Zwei parallele Ebenen haben eine Entfernung von einem beliebigen Punkt zum anderen. Wenn die Gleichungen die gleichen Koeffizienten haben, $ax + by + cz + d_1 = 0$ und $ax + by + cz + d_2 = 0$, ist der Abstand $\dfrac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}$.
- Der Abstand zwischen einer Gerade und einer parallelen Ebene entspricht dem Abstand von jedem Punkt auf der Gerade zur Ebene.
- Zwei parallele Geraden haben einen Abstand von einem Punkt zur anderen.
- Geraden und Ebenen, die gemeinsame Punkte haben, haben Abstand $0$.

Die Ebenen $x + 2y - 2z - 3 = 0$ und $x + 2y - 2z + 6 = 0$ haben eine Entfernung von $\dfrac{|-3 - 6|}{3} = 3$. Der Rest ist der Fall von Skew-Geraden, deren Abstand positiv ist und mit dem Theorem auf der gemeinsamen senkrechten berechnet wird.
:::

## Orthogonale Projektionen und Spiegelpunkte

:::definizione{#proiezione-punto-piano titolo="Orthogonale Projektion eines Punktes auf einer Ebene"}
$P$ sei ein Punkt und $\pi : ax + by + cz + d = 0$ eine Ebene mit normalem Vektor $\vec{n}$. Die **orthogonale Projektion** von $P$ auf $\pi$ ist der Punkt $H \in \pi$, so dass $\overrightarrow{HP}$ parallel zu $\vec{n}$ ist, das heißt der Fuß des senkrechten zu $\pi$ aus $P$ gezogenen. Um es zu finden, schneiden $\pi$ mit der Gerade $P + t\,\vec{n}$; Lösung der Gleichung in $t$ gibt
$$
H = P - \frac{a x_P + b y_P + c z_P + d}{a^2 + b^2 + c^2}\, \vec{n} .
$$
Für $P = (3, 1, 2)$ und $\pi : x + y + z = 0$ trifft die Gerade $(3 + t,\ 1 + t,\ 2 + t)$ auf die Ebene, wenn $6 + 3t = 0$, das heißt, für $t = -2$, also $H = (1, -1, 0)$.
:::

:::definizione{#punto-simmetrico titolo="Spiegelpunkt"}
Die **Reflexion** einer Position $P$ in Bezug auf eine Ebene oder eine Gerade ist der Punkt $P'$, so dass die orthogonale Projektion $H$ von $P$ der Mittelpunkt des Segments $P P'$ ist. Aus der Mittelpunktformel folgt, dass
$$
P' = 2H - P ,
$$
bei der Durchführung der Operation an den Koordinaten. Die Reflexion in Bezug auf einen Punkt $C$ wird mit der gleichen Formel, mit $H = C$ erhalten. Bei der Ebene $x + y + z = 0$ und $P = (3, 1, 2)$ haben wir $H = (1, -1, 0)$, also $P' = (2, -2, 0) - (3, 1, 2) = (-1, -3, -2)$; als Kontrolle ist $\overrightarrow{P P'} = (-4, -4, -4)$ parallel zu $\vec{n}$.

::grafico{f="1+0*x" segmenti="1,3,1,-1" vettori="-1.5,1,-1.5,2.2,n" punti="1,3,pieno,P;1,1,pieno,H;1,-1,pieno,P′" etichette="2.6,1.25,π" xmin=-2.5 xmax=3 ymin=-1.6 ymax=3.6 uguale=1 nomi="x,z" titolo="Schnitt mit der Ebene $y = 0$ durch die Ebene $\pi : z = 1$ und den Punkt $P = (1, 0, 3)$. Die orthogonale Projektion $H = (1, 0, 1)$ ist der Mittelpunkt der Strecke $P P'$ mit $P' = (1, 0, -1)$"}

:::

:::osservazione{#proiezione-punto-retta titolo="Orthogonale Projektion eines Punktes auf einer Gerade"}
Die orthogonale Projektion von $P$ auf die Gerade $r : A + t\,\vec{v}$ ist der Punkt $H \in r$, so dass $\overrightarrow{HP}$ orthogonal bis $\vec{v}$ ist. Es gibt zwei Methoden, um es zu finden.

- Intersect $r$ mit der Ebene durch $P$, die einen Normalenvektor $\vec{v}$ hat.
- Impose $\left( P - A - t\,\vec{v} \right) \cdot \vec{v} = 0$, die gibt $t = \dfrac{\overrightarrow{AP} \cdot \vec{v}}{\|\vec{v}\|^2}$ und ersetzen den Wert von $t$ in die Gleichungen von $r$.

Für die Zeile $r$ mit parametrischen Gleichungen $x = 1 + t$, $y = t$, $z = -t$ mit $A = (1, 0, 0)$ und $\vec{v} = (1, 1, -1)$ und für den Punkt $P = (2, 3, 1)$ haben wir $\overrightarrow{AP} = (1, 3, 1)$ und $\overrightarrow{AP} \cdot \vec{v} = 1 + 3 - 1 = 3 = \|\vec{v}\|^2$, daher $t = 1$, $H = (2, 1, -1)$ und die Reflexion von $P$ in Bezug auf $r$ ist $P' = (2, -1, -3)$. Außerdem gilt $d(P, r) = \|\overrightarrow{HP}\| = \|(0, 2, 2)\| = 2\sqrt{2}$.
:::

:::osservazione{#proiezione-retta-piano titolo="Orthogonale Projektion einer Gerade auf einer Ebene"}
$r$ sei eine Gerade, die nicht senkrecht zur Ebene $\pi$ sei. Die orthogonalen Projektionen der Punkte $r$ auf $\pi$ bilden eine Gerade, die Kreuzung von $\pi$ mit der Ebene, die $r$ enthält und senkrecht zu $\pi$ ist. Die Ebene, die $r$ enthält und senkrecht zu $\pi$ ist, wird mit dem Bleistift der Ebenen mit Achse $r$ bestimmt. Alternativ zwei Punkte von $r$ projizieren; wenn $r$ $\pi$ trifft, ist es praktisch, als erster Punkt den Schnittpunkt zu wählen, der mit seiner eigenen Projektion zusammenfällt. Wenn $r$ senkrecht zu $\pi$ ist, ist die Projektion der einzige Schnittpunkt. Auf der Ebene $z = 0$ wird die Projektion durch Einstellen der dritten Koordinaten auf Null erreicht, daher wird die Gerade $(1 + t,\ t,\ 2t)$ auf die Gerade $(1 + t,\ t,\ 0)$ projiziert.
:::

## Ebenenbüschel

:::definizione{#fascio-di-piani titolo="Ebenenbüschel"}
Der **proper Bleistift** mit Achse $r$ ist der Satz aller Ebenen, die die Gerade $r$ enthalten. Der **Improper-Bleistift** ist die Zeile von Ebenen parallel zu einer bestimmten Ebene $ax + by + cz + d = 0$, das heißt, von den Ebenen $ax + by + cz + k = 0$ für $k \in \mathbb{R}$. Bleistifte werden verwendet, um die Ebene zu schreiben, die eine bestimmte Gerade enthält und eine weitere Bedingung erfüllt, wie das Durchqueren eines Punktes oder parallel zu einer Gerade.

::grafico{f="0.5*x;-x;3*x" punti="0,0,pieno" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 uguale=1 nomi="x,z" titolo="Schnitt mit der Ebene $y = 0$ durch drei Ebenen eines Büschels mit der $y$-Achse als Büschelachse. Jede Ebene erscheint als Gerade durch den Ursprung, den Schnittpunkt der Schnittebene mit der Achse"}

:::

::::teorema{#piani-per-una-retta titolo="Pläne, die eine Gerade enthalten"}
Let $r$ die Gerade mit den kartesischen Gleichungen $a_1 x + b_1 y + c_1 z + d_1 = 0$ und $a_2 x + b_2 y + c_2 z + d_2 = 0$, mit nicht-parallelen Normalenvektoren $\vec{n}_1$ und $\vec{n}_2$. Die $r$ enthaltenen Ebenen sind genau die Ebenen mit Gleichung
$$
\lambda\, (a_1 x + b_1 y + c_1 z + d_1) + \mu\, (a_2 x + b_2 y + c_2 z + d_2) = 0, \qquad (\lambda, \mu) \neq (0, 0) .
$$
Um die Ebene des Bleistifts, die eine weitere Bedingung erfüllt, die Bedingung auf die Gleichung, die Erlangung einer homogenen linearen Gleichung in $\lambda$ und $\mu$; das Paar $(\lambda, \mu)$ wird bis zu einem Faktor bestimmt. Die Einstellung $\lambda = 1$ schließt von Anfang an die zweite Ebene aus, die $\lambda = 0$ entspricht. Für die Gerade $x - y = 0$, $z - 1 = 0$ und die Gerade $P = (1, 0, 0)$ ergibt die Substitution $\lambda - \mu = 0$; mit $\lambda = \mu = 1$ erhalten wir die Ebene $x - y + z - 1 = 0$.

:::dimostrazione
Die Gleichung des Bleistifts hat den Koeffizientenvektor $\lambda\,\vec{n}_1 + \mu\,\vec{n}_2$, der nicht Null ist, da $\vec{n}_1$ und $\vec{n}_2$ linear unabhängig und $(\lambda, \mu) \neq (0, 0)$ sind; daher stellt die Gleichung eine Ebene dar. Jeder Punkt von $r$ lässt $a_1 x + b_1 y + c_1 z + d_1$ und $a_2 x + b_2 y + c_2 z + d_2$ verschwinden, daher lässt er ihre Kombination verschwinden, und die Ebene enthält $r$. $\sigma$ hingegen eine Ebene mit $r$ mit normalem Vektor $\vec{n}$ sein. $\sigma$ enthält $r$, der Vektor $\vec{n}$ ist orthogonal zum Richtungsvektor $\vec{v}$ von $r$. Die Vektoren orthogonal bis $\vec{v}$ bilden einen Unterraum der Dimension $2$, das orthogonale Komplement von $\langle \vec{v} \rangle$, die die unabhängigen Vektoren $\vec{n}_1$ und $\vec{n}_2$ enthält und daher von ihnen spannt wird; daher $\vec{n} = \lambda\,\vec{n}_1 + \mu\,\vec{n}_2$ für geeignet $\lambda$, $\mu$ nicht beide Null. Die Ebene des Bleistifts mit diesen Koeffizienten und die Ebene $\sigma$ haben den gleichen Normalenvektor und beide passieren einen Punkt $P_0$ von $r$, also sind sie die gleiche Ebene, durch die Definition der Ebene durch einen Punkt orthogonal zu einem Vektor.
:::
::::

:::esempio{titolo="Ebene für eine Gerade, senkrecht zu einer Ebene"}
Wir suchen nach der Ebene, die die Gerade $r$ mit den Gleichungen $x + z - 1 = 0$, $y - 2 = 0$ enthält und senkrecht zur Ebene $\pi : x + y + 2z = 0$ ist. Der Bleistift mit Achse $r$ ist $\lambda\,(x + z - 1) + \mu\,(y - 2) = 0$, mit normalem Vektor $(\lambda, \mu, \lambda)$. Die Perpendicularity bis $\pi$ erfordert $(\lambda, \mu, \lambda) \cdot (1, 1, 2) = 3\lambda + \mu = 0$, also kann man $\lambda = 1$, $\mu = -3$ wählen, und die erforderliche Ebene ist
$$
x - 3y + z + 5 = 0 .
$$
Die Schnittlinie dieser Ebene mit $\pi$ ist die orthogonale Projektion von $r$ auf $\pi$.
:::

## Abstand und gemeinsame Senkrechte windschiefer Geraden

::::teorema{#perpendicolare-comune titolo="Zweieckige, gerade, schräge Liege"}
$r : A + t\,\vec{v}$ und $s : B + u\,\vec{w}$ sollen zwei schräge Geraden sein. Es gibt eine und nur eine Gerade, die $r$ und $s$ trifft und senkrecht zu beiden, genannt **gemeinsame senkrechte**oder**Gerade der Mindestabstand**. Wenn $H \in r$ und $K \in s$ die Punkte sind, wo sie die beiden Geraden erfüllen, dann für alle $P \in r$ und $Q \in s$
$$
\|\overrightarrow{PQ}\| \geq \|\overrightarrow{HK}\| ,
$$
mit Gleichheit nur für $P = H$ und $Q = K$. Der Abstand zwischen $r$ und $s$ beträgt daher $d(r, s) = \|\overrightarrow{HK}\|$. $H$ und $K$ finden, schreiben sie als generische Punkte der beiden Geraden und setzen vor, dass $\overrightarrow{HK}$ orthogonal zu $\vec{v}$ und $\vec{w}$.

::grafico{f="0.5*x;-x" punti="0,0,pieno" etichette="0.25,0.4,H e K;2.2,1.45,r;-2.2,2.6,s" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=3 uguale=1 titolo="Die windschiefen Geraden $r : y = \dfrac{x}{2},\ z = 0$ und $s : y = -x,\ z = 2$ in der Draufsicht. Ihre Projektionen auf die Ebene $z = 0$ treffen sich im Ursprung. Dorthin wird das gemeinsame Lot projiziert, das Stück der $z$-Achse von $H = (0, 0, 0)$ bis $K = (0, 0, 2)$"}

:::dimostrazione
$H = A + t\,\vec{v}$ und $K = B + u\,\vec{w}$, also $\overrightarrow{HK} = \overrightarrow{AB} + u\,\vec{w} - t\,\vec{v}$. Die Bedingungen $\overrightarrow{HK} \cdot \vec{v} = 0$ und $\overrightarrow{HK} \cdot \vec{w} = 0$ bilden das lineare System in den Unbekannten $t$ und $u$
$$
\begin{cases}
(\vec{v} \cdot \vec{v})\, t - (\vec{v} \cdot \vec{w})\, u = \overrightarrow{AB} \cdot \vec{v} \\[4pt]
(\vec{v} \cdot \vec{w})\, t - (\vec{w} \cdot \vec{w})\, u = \overrightarrow{AB} \cdot \vec{w}
\end{cases}
$$
dessen Determinante $(\vec{v} \cdot \vec{w})^2 - \|\vec{v}\|^2 \|\vec{w}\|^2$ ist. Die Geraden sind schräg, $\vec{v}$ und $\vec{w}$ sind also nicht parallel und durch die **Cauchy-Schwarze Ungleichung** ist die Determinante ungleich Null. Das System hat daher eine einzigartige Lösung, und die Punkte $H$, $K$ sind deutlich, weil die Geraden keine gemeinsamen Punkte haben; die Gerade $HK$ ist somit die einzige Gerade, die beide trifft und ist senkrecht zu beiden. Jetzt sollen $P = A + t'\,\vec{v}$ und $Q = B + u'\,\vec{w}$ alle zwei Punkte der beiden Geraden sein. Es gilt
$$
\overrightarrow{PQ} = \overrightarrow{HK} + \left[ (u' - u)\, \vec{w} - (t' - t)\, \vec{v} \right] ,
$$
Der Vektor $(u' - u)\, \vec{w} - (t' - t)\, \vec{v}$ ist orthogonal bis $\overrightarrow{HK}$, da er eine Kombination aus $\vec{v}$ und $\vec{w}$ ist. Durch das **Pythagoreische Theorem**
$$
\|\overrightarrow{PQ}\|^2 = \|\overrightarrow{HK}\|^2 + \|(u' - u)\, \vec{w} - (t' - t)\, \vec{v}\|^2 \geq \|\overrightarrow{HK}\|^2 ,
$$
und Gleichheit gilt nur, wenn die Kombination gleich Null ist, d.h., da $\vec{v}$ und $\vec{w}$ unabhängig sind, nur für $t' = t$ und $u' = u$.
:::
::::

:::richiamo{titolo="Ungleichung von Cauchy-Schwarz"}
Für jedes Vektorpaar $\vec{v}$, $\vec{w}$ haben wir $|\vec{v} \cdot \vec{w}| \leq \|\vec{v}\|\, \|\vec{w}\|$, mit Gleichheit, wenn und nur wenn $\vec{v}$ und $\vec{w}$ parallel sind.
:::

::::teorema{#distanza-rette-sghembe titolo="Abstand zwischen zwei geraden Schambeinen"}
$r : A + t\,\vec{v}$ und $s : B + u\,\vec{w}$ sollen zwei schräge Geraden sein. Dann gilt
$$
d(r, s) = \frac{|\overrightarrow{AB} \cdot (\vec{v} \times \vec{w})|}{\|\vec{v} \times \vec{w}\|} .
$$
Die Formel gibt die Entfernung ohne Berechnung $H$ und $K$. Der Zähler ist das skalare Dreifachprodukt des Koplanaritätskriteriums, so dass die Formel eine positive Distanz genau zu den Skewlinien zuweist. Für $r : P = (t,\ t,\ 0)$ und $s : P = (1,\ u,\ 2 + u)$ haben wir $\vec{v} \times \vec{w} = (1, 1, 0) \times (0, 1, 1) = (1, -1, 1)$ und $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = (1, 0, 2) \cdot (1, -1, 1) = 3$, also $d(r, s) = \dfrac{3}{\sqrt{3}} = \sqrt{3}$.

:::dimostrazione
$H = A + t\,\vec{v}$ und $K = B + u\,\vec{w}$ seien die Punkte des gemeinsamen Senkrechten. Dann $\overrightarrow{AB} = \overrightarrow{HK} + t\,\vec{v} - u\,\vec{w}$, und nehmen Sie den Punkt Produkt mit $\vec{v} \times \vec{w}$, das ist orthogonal bis $\vec{v}$ und $\vec{w}$, wir erhalten
$$
\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = \overrightarrow{HK} \cdot (\vec{v} \times \vec{w}) .
$$
Der Vektor $\overrightarrow{HK}$ ist orthogonal zu $\vec{v}$ und zu $\vec{w}$, die unabhängig sind, also parallel zu $\vec{v} \times \vec{w}$, und der absolute Wert ihres Skalarprodukts ist $\|\overrightarrow{HK}\|\, \|\vec{v} \times \vec{w}\|$. Durch die Teilung durch $\|\vec{v} \times \vec{w}\|$ erhalten Sie $\|\overrightarrow{HK}\| = d(r, s)$.
:::
::::

:::osservazione{#metodi-retta-minima-distanza titolo="Zwei Methoden für die Mindestabstands-Richtung"}
- **Generische Punkte Methode**: Schreiben $H = A + t\,\vec{v}$ und $K = B + u\,\vec{w}$, setzen $\overrightarrow{HK} \cdot \vec{v} = 0$ und $\overrightarrow{HK} \cdot \vec{w} = 0$ und lösen das System in $t$ und $u$. Die erforderliche Gerade ist die Gerade $HK$, und die Methode gibt auch die Punkte der minimalen Entfernung und die Entfernung an.
- **Methode der beiden Ebenen**: Die gemeinsame Vertikale hat den Vektor Direktor $\vec{n} = \vec{v} \times \vec{w}$, dann liegt in der Ebene $\alpha$, die $r$ enthält und parallel zu $\vec{n}$ und in der Ebene $\beta$, die $s$ enthält und parallel zu $\vec{n}$ ist. Die Ebene $\alpha$ durchläuft $A$ mit Normalvektor $\vec{v} \times \vec{n}$, die Ebene $\beta$ durch $B$ mit Normalvektor $\vec{w} \times \vec{n}$, und ihre Gleichungen sind die kartesischen Gleichungen des gemeinsamen senkrechten.
:::

:::esempio{titolo="Gerade des kürzesten Abstands"}
Für die Geraden $r : P = (t,\ t,\ 0)$ und $s : P = (1,\ u,\ 2 + u)$ betragen die generischen Punkte $H = (t, t, 0)$ und $K = (1, u, 2 + u)$, also $\overrightarrow{HK} = (1 - t,\ u - t,\ 2 + u)$. Die beiden orthogonalen Bedingungen sind
$$
\begin{cases}
\overrightarrow{HK} \cdot (1, 1, 0) = 1 - 2t + u = 0 \\[4pt]
\overrightarrow{HK} \cdot (0, 1, 1) = 2 - t + 2u = 0
\end{cases}
$$
Von der ersten Gleichung $u = 2t - 1$ und die Substitution in die zweite gibt $3t = 0$; daher $t = 0$, $u = -1$, $H = (0, 0, 0)$ und $K = (1, -1, 1)$. Die Gerade der Mindestabstand ist $P = (\lambda,\ -\lambda,\ \lambda)$ mit $\lambda \in \mathbb{R}$ und $\|\overrightarrow{HK}\| = \sqrt{3}$ bestätigt die mit der Formel berechnete Strecke.
:::
