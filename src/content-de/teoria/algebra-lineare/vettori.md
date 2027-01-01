---
titolo: "Vektoren in der Ebene und im Raum"
sommario: "Geometrische Vektoren und Rechnen mit Komponenten. Wie man mit Skalarprodukt, Kreuzprodukt und Spatprodukt Winkel, Flächen und Volumina bestimmt und Orthogonalität, Parallelität und Komplanarität erkennt."
---

## Geometrische Vektoren und Rechenoperationen

:::definizione{#vettore-geometrico titolo="Geometrischer Vektor"}
Ein $AB$-orientiertes Segment ist ein Segment mit einem ersten Extrem $A$ (Schlange) und einem zweiten Extrem $B$ (Tipp). Zwei gerichtete Segmente werden **equipollent** genannt, wenn sie dieselbe Länge, dieselbe Richtung (d.h. sie liegen auf parallelen Geraden) und dieselbe Ausrichtung haben. Eine **Geometrischer Vektor** ist die Klasse aller Segmente, die einer bestimmten Zahl entsprechen; der Vektor wird durch $AB$ wird mit $\overrightarrow{AB}$, ein Generikum mit $\vec{v}$.

Ein Vektor hat drei Eigenschaften, nämlich Länge, Richtung und Orientierung. Sein Anfangspunkt ist frei wählbar. Zu einem Punkt $P$ und einem Vektor $\vec{v}$ gibt es genau einen Punkt $Q$ mit $\overrightarrow{PQ} = \vec{v}$. Man sagt dann, dass $\vec{v}$ im Punkt $P$ angetragen wird. Beim **Nullvektor** $\vec{0}$ fallen Anfangs- und Endpunkt der darstellenden Strecke zusammen, also $\vec{0} = \overrightarrow{AA}$. Seine Länge ist null und seine Richtung ist nicht definiert.
:::

:::definizione{#somma-di-vettori titolo="Vektoraddition"}
$\vec{v}$ und $\vec{w}$ sollen zwei Vektoren sein. $\vec{v}$ bei einer Nummer $A$ anwenden, $\vec{v} = \overrightarrow{AB}$ erhalten, $\vec{w}$ an der Spitze $B$ anwenden, $\vec{w} = \overrightarrow{BC}$ erhalten. Die **Summe** ist
$$
\vec{v} + \vec{w} = \overrightarrow{AC} .
$$
Dies ist die Kopf-zu-Zauber-Regel; wenn $\vec{v}$ und $\vec{w}$ an derselben Stelle aufgetragen werden und nicht parallel sind, ist $\vec{v} + \vec{w}$ die Diagonale des Parallelogramms, das die beiden Vektoren als Seiten hat (**Parallelogramm-Regel**). In der Physik beschreibt die Summe der Vektoren die Zusammensetzung von Verschiebungen und von Kräften.

::grafico{vettori="0,0,3,1,u;0,0,1,2,v;0,0,4,3,u + v" segmenti="3,1,4,3;1,2,4,3" xmin=-0.6 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="Nach der Parallelogrammregel ist $\vec{u} + \vec{v}$ die Diagonale des Parallelogramms mit den Seiten $\vec{u}$ und $\vec{v}$"}

:::

:::definizione{#prodotto-per-scalare titolo="Skalarmultiplikation"}
$\lambda \in \mathbb{R}$ und $\vec{v}$ ein Vektor sein lassen. Der Vektor $\lambda \vec{v}$ hat eine Länge von $|\lambda|$ mal der Länge von $\vec{v}$, dieselbe Richtung wie $\vec{v}$, dieselbe Orientierung, wenn $\lambda > 0$ und die entgegengesetzte Ausrichtung, wenn $\lambda < 0$; wenn $\lambda = 0$ oder $\vec{v} = \vec{0}$, man setzt $\lambda \vec{v} = \vec{0}$. Der Vektor $(-1)\vec{v}$ ist mit $-\vec{v}$ bezeichnet und ist das **negative**von $\vec{v}$; die**differenz** ist $\vec{v} - \vec{w} = \vec{v} + (-\vec{w})$. Wenn $\vec{v} = \overrightarrow{AB}$ und $\vec{w} = \overrightarrow{AC}$, dann $\vec{v} - \vec{w} = \overrightarrow{CB}$, das heißt, der Unterschied ist der Vektor, der vom Kopf von $\vec{w}$ zum Kopf von $\vec{v}$ geht.

::grafico{vettori="0,0,3,1,v;0,0,1,2,w;1,2,3,1,v − w" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="Die Differenz $\vec{v} - \vec{w}$ führt von der Spitze von $\vec{w}$ zur Spitze von $\vec{v}$, denn $\vec{w} + (\vec{v} - \vec{w}) = \vec{v}$"}

:::

:::osservazione{#proprieta-delle-operazioni titolo="Geschäftseigenschaften"}
Für jedes Dreifach der Vektoren $\vec{u}, \vec{v}, \vec{w}$ und für jedes $\lambda, \mu \in \mathbb{R}$ halten sich folgende Eigenschaften.

- Kommutierbarkeit und Assoziierbarkeit der Summe: $\vec{v} + \vec{w} = \vec{w} + \vec{v}$ und $(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$.
- Identitätselement und Zusatzstoff invers: $\vec{v} + \vec{0} = \vec{v}$ und $\vec{v} + (-\vec{v}) = \vec{0}$.
- Verteilungsstärke: $\lambda(\vec{v} + \vec{w}) = \lambda\vec{v} + \lambda\vec{w}$ und $(\lambda + \mu)\vec{v} = \lambda\vec{v} + \mu\vec{v}$.
- Assoziierbarkeit der skalaren Multiplikation und Einheitsskala: $\lambda(\mu\vec{v}) = (\lambda\mu)\vec{v}$ und $1\,\vec{v} = \vec{v}$.

Dies sind die gleichen Eigenschaften, die einen **Vektorraum** definieren, und die allgemeine Theorie wird im Thema Vektorräume behandelt.
:::

## Komponenten in einem kartesischen Koordinatensystem

:::definizione{#componenti titolo="Bestandteile eines Vektors"}
Fix im Raum ein orthogonales kartesianisches Koordinatensystem $Oxyz$ und bezeichnen durch $\vec{i}$, $\vec{j}$, $\vec{k}$ die Vektoren der Länge $1$, die wie die drei Achsen ausgerichtet sind. Jeder Vektor $\vec{v}$, der am Ursprung angewendet wird, hat seinen Kopf an genau einem Punkt $P = (v_1, v_2, v_3)$, und
$$
\vec{v} = \overrightarrow{OP} = v_1 \vec{i} + v_2 \vec{j} + v_3 \vec{k} .
$$
Die Zahlen $v_1, v_2, v_3$ sind die **Komponenten** von $\vec{v}$, und man schreibt $\vec{v} = (v_1, v_2, v_3)$. Auf diese Weise entsprechen die Vektoren des Raumes den Dreifachen von $\mathbb{R}^3$ und die Vektoren der Ebene, mit einem Koordinatensystem $Oxy$, den Paaren von $\mathbb{R}^2$. Insbesondere $\vec{i} = (1, 0, 0)$, $\vec{j} = (0, 1, 0)$, $\vec{k} = (0, 0, 1)$ und $\vec{0} = (0, 0, 0)$.

::grafico{vettori="0,0,3,2,v;0,0,1,0,i;0,0,0,1,j" segmenti="3,0,3,2;0,2,3,2" punti="3,2,pieno,P" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="In der Ebene gilt $\vec{v} = \overrightarrow{OP} = 3\,\vec{i} + 2\,\vec{j}$ und damit $\vec{v} = (3, 2)$"}

:::

:::teorema{#operazioni-in-componenti titolo="Transaktionen mit Komponenten"}
Sia $\vec{v} = (v_1, v_2, v_3)$, $\vec{w} = (w_1, w_2, w_3)$ und $\lambda \in \mathbb{R}$. Dann gilt
$$
\vec{v} + \vec{w} = (v_1 + w_1,\ v_2 + w_2,\ v_3 + w_3),
\qquad
\lambda \vec{v} = (\lambda v_1,\ \lambda v_2,\ \lambda v_3) .
$$
Die Formel folgt aus den Eigenschaften der Operationen: Hinzufügen $v_1\vec{i} + v_2\vec{j} + v_3\vec{k}$ und $w_1\vec{i} + w_2\vec{j} + w_3\vec{k}$ und Sammeln $\vec{i}$, $\vec{j}$, $\vec{k}$ gibt die Komponenten der Summe, und die gleichen hält für die Multiplikation durch $\lambda$. Geometrische Operationen werden somit zu Berechnungen mit Zahlen; für $\vec{v} = (1, 2, -1)$ und $\vec{w} = (3, 0, 2)$ hat man $2\vec{v} - \vec{w} = (2 - 3,\ 4 - 0,\ -2 - 2) = (-1, 4, -4)$.
:::

:::teorema{#vettore-tra-due-punti titolo="Vector zwischen zwei Punkten und dem Mittelpunkt"}
$A = (a_1, a_2, a_3)$ und $B = (b_1, b_2, b_3)$. Dann gilt
$$
\overrightarrow{AB} = (b_1 - a_1,\ b_2 - a_2,\ b_3 - a_3),
$$
und der Mittelpunkt des Segments $AB$ ist
$$
M = \left( \frac{a_1 + b_1}{2},\ \frac{a_2 + b_2}{2},\ \frac{a_3 + b_3}{2} \right) .
$$
Durch die Kopf-zu-Zauber-Regel $\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB}$, also $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}$, die in Komponenten die erste Formel ist. Der Mittelpunkt erfüllt $\overrightarrow{AM} = \dfrac{1}{2}\overrightarrow{AB}$, also $\overrightarrow{OM} = \overrightarrow{OA} + \dfrac{1}{2}\left(\overrightarrow{OB} - \overrightarrow{OA}\right) = \dfrac{1}{2}\left(\overrightarrow{OA} + \overrightarrow{OB}\right)$. Mit der gleichen Argumentation beschreibt Punkt $P$, der $\overrightarrow{AP} = t\,\overrightarrow{AB}$ $A + t\,(B - A)$; $t \in [0, 1]$ $P$ das Segment $AB$, $t \in \mathbb{R}$ die Gerade $AB$.
:::

:::definizione{#combinazione-lineare titolo="Linearkombination"}
Angesichts der Vektoren $\vec{v}_1, \dots, \vec{v}_k$ und der reellen Zahlen $\lambda_1, \dots, \lambda_k$, der Vektor
$$
\lambda_1 \vec{v}_1 + \lambda_2 \vec{v}_2 + \dots + \lambda_k \vec{v}_k
$$
ist eine **Linearkombination** von $\vec{v}_1, \dots, \vec{v}_k$ mit den Koeffizienten $\lambda_1, \dots, \lambda_k$. Einen Vektor als Linearkombination von gegebenen Vektoren zu schreiben bedeutet, die Koeffizienten zu finden und die Komponenten gleichzustellen, ergibt ein lineares System. Der Ausdruck $\vec{v} = v_1\vec{i} + v_2\vec{j} + v_3\vec{k}$ ist die Linearkombination der drei Einheitsvektoren der Achsen mit Koeffizienten gleich den Komponenten.
:::

:::esempio{titolo="Koeffizient einer Kombination"}
Im Ebene suchen wir nach einer Möglichkeit, $\vec{w} = (5, 1)$ als Kombination aus $\vec{u} = (1, 1)$ und $\vec{v} = (1, -1)$ zu schreiben. Die Gleichheit $\alpha\vec{u} + \beta\vec{v} = \vec{w}$, gelesene Komponente nach Komponenten, ist das System
$$
\begin{cases}
\alpha + \beta = 5 \\[4pt]
\alpha - \beta = 1
\end{cases}
$$
die die einzigartige Lösung $\alpha = 3$, $\beta = 2$ hat, also $\vec{w} = 3\vec{u} + 2\vec{v}$.

::grafico{vettori="0,0,1,1,u;0,0,1,-1,v;0,0,3,3,3u;3,3,5,1,2v;0,0,5,1,w" xmin=-0.6 xmax=5.8 ymin=-1.6 ymax=3.6 uguale=1 titolo="$\vec{w} = (5, 1)$ ergibt sich, wenn man $3\vec{u}$ und $2\vec{v}$ durch Aneinanderlegen addiert"}

:::

## Betrag, Abstand und Einheitsvektoren

:::definizione{#modulo titolo="Modul eines Vektors"}
Die **Magnitude** (oder Norm) von $\vec{v}$ ist die Länge eines ihrer Vertreter und wird durch $\|\vec{v}\|$ bezeichnet. in Bauteilen, für $\vec{v} = (v_1, v_2, v_3)$,
$$
\|\vec{v}\| = \sqrt{v_1^2 + v_2^2 + v_3^2} .
$$
Die Formel folgt, indem sie das **Pythagoreen-Theorem** zweimal anwendet: die Projektion von $\overrightarrow{OP}$ auf die $xy$-Ebene hat eine Länge von $\sqrt{v_1^2 + v_2^2}$, und zusammen mit dem vertikalen Segment der Länge $|v_3|$ bildet sie ein rechtes Dreieck mit Hypotenuse $OP$. In der Ebene ist die Größe $\sqrt{v_1^2 + v_2^2}$. Man hat $\|\vec{v}\| \geq 0$, mit Gleichheit *nur* für $\vec{v} = \vec{0}$, und $\|\lambda\vec{v}\| = |\lambda|\,\|\vec{v}\|$; zum Beispiel $\|(2, -1, 2)\| = \sqrt{4 + 1 + 4} = 3$.
:::

:::definizione{#distanza-tra-punti titolo="Abstand zwischen zwei Punkten"}
Die **Distanz** zwischen den Punkten $A$ und $B$ ist die Größe des Vektors $\overrightarrow{AB}$:
$$
d(A, B) = \|\overrightarrow{AB}\| = \sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2} .
$$
Für $A = (1, 0, 2)$ und $B = (3, -1, 4)$ es gilt $\overrightarrow{AB} = (2, -1, 2)$, also $d(A, B) = 3$.
:::

:::definizione{#versore titolo="Einheitsvektor"}
Ein **Verter** ist ein Modul $1$-Vehikel. Wenn $\vec{v} \neq \vec{0}$, der Einheitsvektor von $\vec{v}$ ist
$$
\frac{\vec{v}}{\|\vec{v}\|} ,
$$
die dieselbe Richtung und dieselbe Ausrichtung wie $\vec{v}$ hat, weil $\dfrac{1}{\|\vec{v}\|} > 0$ und den Betrag $\dfrac{\|\vec{v}\|}{\|\vec{v}\|} = 1$ hat. Der Einheitsvektor trennt Richtung und Orientierung von Länge: Die Vektoren der Helligkeit $r$ parallel zu $\vec{v}$ sind $\pm\, r\,\dfrac{\vec{v}}{\|\vec{v}\|}$. Für $\vec{v} = (2, -1, 2)$ ist der Einheitsvektor $\left( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \right)$.
:::

## Skalarprodukt und Winkel zwischen Vektoren

:::definizione{#angolo-tra-vettori titolo="Winkel zwischen zwei Vektoren"}
$\vec{u}$ und $\vec{v}$ werden nicht Null-Vektoren an der gleichen Stelle angewendet. Das **Winkel** zwischen $\vec{u}$ und $\vec{v}$ ist der Winkel $\theta \in [0, \pi]$, der durch die beiden Strahlen gebildet wird, die sie enthalten. Man hat $\theta = 0$, wenn die Vektoren die gleiche Richtung und die gleiche Orientierung haben, $\theta = \pi$, wenn sie die gleiche Richtung und entgegengesetzte Orientierungen haben. Der Winkel hängt nicht von der Länge der Vektoren ab, und das Skalarprodukt ermöglicht es, es aus den Komponenten zu berechnen.
:::

:::definizione{#prodotto-scalare titolo="Skalarprodukt"}
$\vec{u}$ und $\vec{v}$ sind nicht Nullvektoren und $\theta$ der Winkel zwischen ihnen. Das **dot Produkt** ist die reelle Zahl
$$
\vec{u} \cdot \vec{v} = \|\vec{u}\|\, \|\vec{v}\| \cos\theta ;
$$
wenn einer der beiden Vektoren Null ist, setzt man $\vec{u} \cdot \vec{v} = 0$. Die Notation $\langle \vec{u}, \vec{v} \rangle$ wird ebenfalls verwendet. Das Zeichen des Skalarprodukts gibt an, ob der Winkel akut ist ($\vec{u} \cdot \vec{v} > 0$), rechts ($\vec{u} \cdot \vec{v} = 0$) oder obtuse ($\vec{u} \cdot \vec{v} < 0$). Für $\vec{u} = \vec{v}$ gilt $\theta = 0$, also $\vec{v} \cdot \vec{v} = \|\vec{v}\|^2$.
:::

::::teorema{#prodotto-scalare-in-componenti titolo="Produkt in Komponenten skalieren"}
$\vec{u} = (u_1, u_2, u_3)$ und $\vec{v} = (v_1, v_2, v_3)$. Dann gilt
$$
\vec{u} \cdot \vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 .
$$
In der Ebene ist die Formel $u_1 v_1 + u_2 v_2$. Der Satz macht das Skalarprodukt berechenbar, ohne den Winkel zu kennen, und ermöglicht es daher, den Winkel von den Komponenten zu finden. Für $\vec{u} = (1, 2, 2)$ und $\vec{v} = (2, 0, -1)$ hat man $\vec{u} \cdot \vec{v} = 2 + 0 - 2 = 0$.

:::dimostrazione
Wenn einer der beiden Vektoren Null ist, sind beide Seiten gleich $0$. Andernfalls $\vec{u}$ und $\vec{v}$ am Ursprung, mit den Köpfen $U$ und $V$; der Vektor $\overrightarrow{VU}$ ist $\vec{u} - \vec{v}$. Das **Gesetz der Kosinen** im Dreieck $OUV$ gibt
$$
\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,\|\vec{u}\|\,\|\vec{v}\|\cos\theta ,
$$
und Gleichheit gilt auch, wenn das Dreieck degeneriert ist ($\theta = 0$ oder $\theta = \pi$), weil es in diesem Fall auf $(a - b)^2$ oder $(a + b)^2$ mit $a = \|\vec{u}\|$, $b = \|\vec{v}\|$ reduziert wird. In Komponenten ist die linke Seite
$$
\begin{aligned}
\|\vec{u} - \vec{v}\|^2
&= (u_1 - v_1)^2 + (u_2 - v_2)^2 + (u_3 - v_3)^2 \\[6pt]
&= \|\vec{u}\|^2 + \|\vec{v}\|^2 - 2\,(u_1 v_1 + u_2 v_2 + u_3 v_3) .
\end{aligned}
$$
Vergleicht man die beiden Ausdrücke, ergibt sich $\|\vec{u}\|\,\|\vec{v}\|\cos\theta = u_1 v_1 + u_2 v_2 + u_3 v_3$, das ist der Anspruch.
:::
::::

:::richiamo{titolo="Kosinustheorem"}
In einem Dreieck mit Seitenlänge $a$, $b$, $c$, wenn $\gamma$ der Winkel zwischen den Seiten $a$ und $b$ ist, dann $c^2 = a^2 + b^2 - 2ab\cos\gamma$.
:::

:::teorema{#proprieta-del-prodotto-scalare titolo="Eigenschaften des Produkts skalieren"}
Für jedes Dreifach der Vektoren $\vec{u}, \vec{v}, \vec{w}$ und für jedes $\lambda \in \mathbb{R}$ halten folgende Eigenschaften:

- Symmetrie: $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$;
- Linearität: $(\vec{u} + \vec{w}) \cdot \vec{v} = \vec{u} \cdot \vec{v} + \vec{w} \cdot \vec{v}$ und $(\lambda\vec{u}) \cdot \vec{v} = \lambda\,(\vec{u} \cdot \vec{v})$;
- Positivität: $\vec{v} \cdot \vec{v} = \|\vec{v}\|^2 \geq 0$, mit Gleichheit nur für $\vec{v} = \vec{0}$.

Die drei Eigenschaften folgen der Formel in den Komponenten, da $u_1 v_1 + u_2 v_2 + u_3 v_3$ symmetrisch und linear in jedem Vektor ist. Dank Linearität erweitert sich das Skalarprodukt wie ein Binomialprodukt, zum Beispiel $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$.
:::

:::osservazione{#calcolo-dell-angolo titolo="Berechnung des Winkels"}
Aus der Definition und der Formel in den Komponenten, für nicht Null $\vec{u}, \vec{v}$,
$$
\cos\theta = \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} = \frac{u_1 v_1 + u_2 v_2 + u_3 v_3}{\|\vec{u}\|\,\|\vec{v}\|},
\qquad \theta \in [0, \pi] ,
$$
und da Kosin auf $[0, \pi]$ invertibel ist, beträgt der Winkel $\theta = \arccos\left( \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|} \right)$. Die Winkel eines Dreiecks $ABC$ werden auf dieselbe Weise berechnet: Der Winkel bei $A$ ist der Winkel zwischen $\overrightarrow{AB}$ und $\overrightarrow{AC}$, wobei *beide* Vektoren $A$ verlassen.
:::

:::esempio{titolo="Winkel zwischen zwei Vektoren"}
Für $\vec{u} = (1, 0, 1)$ und $\vec{v} = (0, 1, 1)$ es gilt $\vec{u} \cdot \vec{v} = 1$ und $\|\vec{u}\| = \|\vec{v}\| = \sqrt{2}$, also $\cos\theta = \dfrac{1}{2}$ und $\theta = \dfrac{\pi}{3}$.
:::

## Orthogonalität und orthogonale Projektion

:::definizione{#ortogonalita titolo="Orthogonale Vektoren"}
Die beiden Vektoren $\vec{u}$ und $\vec{v}$ werden **orthogonal** genannt, geschrieben $\vec{u} \perp \vec{v}$, wenn $\vec{u} \cdot \vec{v} = 0$. Wenn die Vektoren ungleich Null sind, sind sie orthogonal, wenn und nur, wenn sie einen rechten Winkel bilden. $\|\vec{u}\|\,\|\vec{v}\| \neq 0$, also $\vec{u} \cdot \vec{v} = 0$ entspricht $\cos\theta = 0$, und der einzige Winkel in $[0, \pi]$ mit Nullkosinus ist $\theta = \dfrac{\pi}{2}$. Mit dieser Definition ist der Nullvektor orthogonal zu *jedem* Vektor. In den Komponenten ist die Bedingung eine Gleichung; für $\vec{u} = (k, 1, 2)$ und $\vec{v} = (1, k, -1)$ hat man $\vec{u} \cdot \vec{v} = 2k - 2$, daher sind die Vektoren nur orthogonal für $k = 1$.
:::

:::osservazione{#vettori-ortogonali-nel-piano titolo="Rechteckige Luftfahrtunternehmen im Plan"}
In der Ebene, wenn $\vec{v} = (a, b) \neq \vec{0}$, der Vektor $(-b, a)$ ist orthogonal zu $\vec{v}$, weil $a(-b) + ba = 0$, und es hat die gleiche Größe wie $\vec{v}$. Die Vektoren orthogonal bis $\vec{v}$ sind *genau* die Multiples $t\,(-b, a)$ mit $t \in \mathbb{R}$, da die Bedingung $ax + by = 0$ eine Gleichung in zwei Unbekannten ist, wobei Koeffizienten nicht beide Null sind, und ihre Lösungen die Gerade durch den Ursprung mit der Richtung $(-b, a)$ bilden.

::grafico{vettori="0,0,3,1,v;0,0,-1,3,w" f="-3*x" punti="0,0,pieno" xmin=-2.2 xmax=3.8 ymin=-1.6 ymax=3.6 uguale=1 titolo="Alle zu $\vec{v} = (3, 1)$ orthogonalen Vektoren sind Vielfache von $\vec{w} = (-1, 3)$ und liegen auf der Geraden $3x + y = 0$"}

:::

::::teorema{#proiezione-ortogonale titolo="Orthogonale Projektion auf einen Vektor"}
$\vec{u} \neq \vec{0}$ und $\vec{v}$ sollen zwei Vektoren sein. Es gibt ein einzigartiges Paar von Vektoren $\vec{v}_{\parallel}$ und $\vec{v}_{\perp}$, so dass
$$
\begin{cases}
\vec{v} = \vec{v}_{\parallel} + \vec{v}_{\perp} \\[4pt]
\vec{v}_{\parallel} = \lambda\,\vec{u} \ \text{ für ein } \lambda \in \mathbb{R} \\[4pt]
\vec{v}_{\perp} \cdot \vec{u} = 0
\end{cases}
$$
und
$$
\vec{v}_{\parallel} = \operatorname{pr}_{\vec{u}}(\vec{v}) = \frac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2}\, \vec{u},
\qquad
\vec{v}_{\perp} = \vec{v} - \operatorname{pr}_{\vec{u}}(\vec{v}) .
$$
Der Vektor $\operatorname{pr}_{\vec{u}}(\vec{v})$ ist die **orthogonale Projektion** von $\vec{v}$ in Richtung $\vec{u}$, und die Zahl $\dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|} = \|\vec{v}\|\cos\theta$ ist die Komponente von $\vec{v}$ entlang $\vec{u}$, mit negativem Vorzeichen, wenn der Winkel stumpf ist. Die Zersetzung wird verwendet, um Höhen von Dreiecken, Füßen von Senkrechten und Komponenten einer Kraft entlang einer bestimmten Richtung zu berechnen.

::grafico{vettori="0,0,2,1,u;0,0,3,4,v;0,0,4,2,pr(v);4,2,3,4,v⊥" segmenti="-1,-0.5,5,2.5" xmin=-1 xmax=5 ymin=-0.8 ymax=4.6 uguale=1 titolo="Für $\vec{v} = (3, 4)$ und $\vec{u} = (2, 1)$ gilt $\dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2} = 2$ und damit $\operatorname{pr}_{\vec{u}}(\vec{v}) = (4, 2)$ und $\vec{v}_{\perp} = (-1, 2)$"}

:::dimostrazione
Wir suchen $\vec{v}_{\parallel} = \lambda\vec{u}$; dann wird $\vec{v}_{\perp} = \vec{v} - \lambda\vec{u}$ durch $\lambda$ bestimmt, und durch Linearität des Skalarprodukts wird die dritte Bedingung
$$
(\vec{v} - \lambda\vec{u}) \cdot \vec{u} = \vec{v} \cdot \vec{u} - \lambda\,\|\vec{u}\|^2 = 0 .
$$
Da $\vec{u} \neq \vec{0}$ ist der Koeffizient $\|\vec{u}\|^2$ ungleich Null, so dass die Gleichung die einzigartige Lösung $\lambda = \dfrac{\vec{v} \cdot \vec{u}}{\|\vec{u}\|^2}$ hat. Deshalb existiert das Paar und ist einzigartig.
:::
::::

:::esempio{titolo="Auflösung eines Vektors"}
Für $\vec{v} = (3, 1, 2)$ und $\vec{u} = (1, 1, 0)$ es gilt $\vec{v} \cdot \vec{u} = 4$ und $\|\vec{u}\|^2 = 2$, also $\vec{v}_{\parallel} = 2\vec{u} = (2, 2, 0)$ und $\vec{v}_{\perp} = (1, -1, 2)$. Die Kontrolle $\vec{v}_{\perp} \cdot \vec{u} = 1 - 1 + 0 = 0$ bestätigt das Ergebnis.
:::

## Kreuzprodukt

:::definizione{#prodotto-vettoriale titolo="Kreuzprodukt"}
$\vec{u} = (u_1, u_2, u_3)$ und $\vec{v} = (v_1, v_2, v_3)$ sind Vektoren im Raum. Das **Kreuzprodukt** ist der Vektor
$$
\vec{u} \times \vec{v} = \left( u_2 v_3 - u_3 v_2,\ \ u_3 v_1 - u_1 v_3,\ \ u_1 v_2 - u_2 v_1 \right) .
$$
Um sich an die Formel zu erinnern, schreibt man sie als symbolische Determinante, die entlang der ersten Zeile erweitert wird:
$$
\vec{u} \times \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3
\end{vmatrix}
= \begin{vmatrix} u_2 & u_3 \\ v_2 & v_3 \end{vmatrix} \vec{i}
- \begin{vmatrix} u_1 & u_3 \\ v_1 & v_3 \end{vmatrix} \vec{j}
+ \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix} \vec{k} ,
$$
wobei $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$; das Minuszeichen vor der zweiten Komponente Teil der Regel ist. Das cross product ist nur für Vektoren im Raum definiert, und das Ergebnis ist ein Vektor, während das dot product eine Zahl ist.
:::

:::esempio{titolo="Berechnung eines Vektorprodukts"}
Für $\vec{u} = (1, 0, -1)$ und $\vec{v} = (2, 2, -1)$ hat man
$$
\vec{u} \times \vec{v} = \big( 0 \cdot (-1) - (-1) \cdot 2,\ \ (-1) \cdot 2 - 1 \cdot (-1),\ \ 1 \cdot 2 - 0 \cdot 2 \big) = (2, -1, 2) .
$$
Das Ergebnis ist orthogonal zu beiden Faktoren, seit $(2, -1, 2) \cdot (1, 0, -1) = 0$ und $(2, -1, 2) \cdot (2, 2, -1) = 4 - 2 - 2 = 0$.
:::

:::teorema{#proprieta-algebriche-del-prodotto-vettoriale titolo="Algebraische Eigenschaften des Vektorprodukts"}
Für jedes Dreifach der Vektoren $\vec{u}, \vec{v}, \vec{w}$ im Raum und für jedes $\lambda \in \mathbb{R}$ halten die folgenden Eigenschaften:

- Antigefährlichkeit: $\vec{v} \times \vec{u} = -\,\vec{u} \times \vec{v}$, insbesondere $\vec{u} \times \vec{u} = \vec{0}$;
- Linearität: $(\vec{u} + \vec{w}) \times \vec{v} = \vec{u} \times \vec{v} + \vec{w} \times \vec{v}$ und $(\lambda\vec{u}) \times \vec{v} = \lambda\,(\vec{u} \times \vec{v})$;
- Produkte der Einheit Vektoren: $\vec{i} \times \vec{j} = \vec{k}$, $\vec{j} \times \vec{k} = \vec{i}$, $\vec{k} \times \vec{i} = \vec{j}$.

Alle folgen der Formel in Komponenten, da das Swap-Verfahren $\vec{u}$ und $\vec{v}$ das Zeichen jeder Komponente verändert und jede Komponente $\vec{u}$ linear ist. Durch Anticommutativität spielt die Reihenfolge der Faktoren eine Rolle, und es kehrt die Ausrichtung des Ergebnisses um.
:::

:::attenzione
Das Kreuzprodukt ist *nicht* assoziativ. Mit den Einheitsvektoren der Achsen hat man
$$
\vec{i} \times (\vec{i} \times \vec{j}) = \vec{i} \times \vec{k} = -\vec{j},
\qquad
(\vec{i} \times \vec{i}) \times \vec{j} = \vec{0} \times \vec{j} = \vec{0} ,
$$
Daher muss man bei einem Produkt aus drei Vektoren immer angeben, welches Produkt zuerst durchgeführt wird.
:::

::::teorema{#proprieta-geometriche-del-prodotto-vettoriale titolo="Geometrische Bedeutung des Vektorprodukts"}
$\vec{u}$ und $\vec{v}$ sind nicht-Null-Vektoren im Raum und $\theta \in [0, \pi]$ werden der Winkel zwischen ihnen. Dann:

- $\vec{u} \times \vec{v}$ ist orthogonal bis $\vec{u}$ und $\vec{v}$;
- $\|\vec{u} \times \vec{v}\| = \|\vec{u}\|\,\|\vec{v}\|\sin\theta$;
- wenn $\vec{u} \times \vec{v} \neq \vec{0}$, die Ausrichtung von $\vec{u} \times \vec{v}$ durch die rechte Regel gegeben wird: mit dem Daumen entlang $\vec{u}$ und dem Zeigefinger entlang $\vec{v}$, zeigt der Mittelfinger entlang $\vec{u} \times \vec{v}$.

Die erste Eigenschaft liefert einen Vektor orthogonal zu zwei gegebenen Vektoren mit einer einzigen Berechnung. Wenn $\vec{u}$ und $\vec{v}$ nicht parallel sind, sind die Vektoren orthogonal zu beiden gleich *genau* die Vielfache von $\vec{u} \times \vec{v}$, da sie orthogonal zur Ebene sind, die von $\vec{u}$ und $\vec{v}$ bestimmt wird und daher die Richtung der Gerade senkrecht zu dieser Ebene haben. Die zweite Eigenschaft ist die Basis der Flächenformeln. Die Orientierungsregel steht im Einklang mit der Sache $\vec{i} \times \vec{j} = \vec{k}$, und ihre allgemeine Begründung wird weggelassen.

:::dimostrazione
Für die erste Eigenschaft berechnet man
$$
\begin{aligned}
\vec{u} \cdot (\vec{u} \times \vec{v})
&= u_1 (u_2 v_3 - u_3 v_2) + u_2 (u_3 v_1 - u_1 v_3) + u_3 (u_1 v_2 - u_2 v_1) \\[6pt]
&= u_1 u_2 v_3 - u_1 u_3 v_2 + u_2 u_3 v_1 - u_1 u_2 v_3 + u_1 u_3 v_2 - u_2 u_3 v_1 \\[6pt]
&= 0 ,
\end{aligned}
$$
und ähnlich $\vec{v} \cdot (\vec{u} \times \vec{v}) = 0$. Für die zweite beweist sich **Lagrange's Identität**
$$
\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2 .
$$
Bei der Entwicklung der rechten Seite werden die Worte $u_i^2 v_i^2$ gestrichen und bleiben für jedes Indexpaar $i < j$, die Worte $u_i^2 v_j^2 + u_j^2 v_i^2 - 2\,u_i v_i u_j v_j = (u_i v_j - u_j v_i)^2$, die Summe dieser drei Quadrate $\|\vec{u} \times \vec{v}\|^2$. Da $\vec{u} \cdot \vec{v} = \|\vec{u}\|\,\|\vec{v}\|\cos\theta$ gibt die Identität
$$
\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2\,(1 - \cos^2\theta) = \|\vec{u}\|^2\,\|\vec{v}\|^2 \sin^2\theta ,
$$
und seit $\sin\theta \geq 0$ für $\theta \in [0, \pi]$, unter der Quadratwurzel die Forderung ergibt.
:::
::::

::::teorema{#area-del-parallelogramma titolo="Bereich des Parallelogramms und des Dreiecks"}
$\vec{u}$ und $\vec{v}$ werden Vektoren im Raum, die am gleichen Punkt angewendet werden. Die Fläche des Parallelogramms mit $\vec{u}$ und $\vec{v}$ Seiten ist
$$
\mathcal{A} = \|\vec{u} \times \vec{v}\| ,
$$
und die Fläche des Dreiecks mit den Eckpunkten $A$, $B$, $C$ ist
$$
\mathcal{A}_{ABC} = \frac{1}{2}\, \left\| \overrightarrow{AB} \times \overrightarrow{AC} \right\| .
$$
Mit der gleichen Formel, die durch die Länge einer Seite geteilt wird, erhält man die Höhe relativ zu dieser Seite: $h_C = \dfrac{2\,\mathcal{A}_{ABC}}{\|\overrightarrow{AB}\|}$.

::grafico{vettori="0,0,4,0,u;0,0,1,2,v" segmenti="1,2,5,2;4,0,5,2;1,0,1,2" etichette="1.15,0.9,h;0.45,0.25,θ" xmin=-0.6 xmax=5.6 ymin=-0.6 ymax=2.8 uguale=1 titolo="Das Parallelogramm mit den Seiten $\vec{u}$ und $\vec{v}$ hat die Grundseite $\|\vec{u}\|$ und die Höhe $h = \|\vec{v}\| \sin\theta$, also den Flächeninhalt $\|\vec{u}\|\,\|\vec{v}\| \sin\theta = \|\vec{u} \times \vec{v}\|$"}

:::dimostrazione
Wenn einer der beiden Vektoren Null ist, wird das Parallelogramm degeneriert und beide Seiten gleich $0$. Andernfalls nehmen $\vec{u}$ als Basis; die entsprechende Höhe ist der Abstand des Kopfes von $\vec{v}$ von der Gerade von $\vec{u}$, was $\|\vec{v}\|\sin\theta$ entspricht. Die Fläche ist also $\|\vec{u}\|\,\|\vec{v}\|\sin\theta$, die durch die **geometrische Bedeutung des Kreuzprodukts** mit $\|\vec{u} \times \vec{v}\|$ zusammenfällt. Das Dreieck $ABC$ ist die Hälfte des Parallelogramms mit den Seiten $\overrightarrow{AB}$ und $\overrightarrow{AC}$, was die zweite Formel gibt.
:::
::::

:::osservazione{#area-nel-piano titolo="Bereiche im Plan"}
Für zwei Vektoren in der Ebene $\vec{u} = (u_1, u_2)$ und $\vec{v} = (v_1, v_2)$ betrachten die Vektoren im Raum $(u_1, u_2, 0)$ und $(v_1, v_2, 0)$, deren Kreuzprodukt $(0, 0, u_1 v_2 - u_2 v_1)$ ist. Daher ist der Bereich des Parallelogramms mit Seiten $\vec{u}$ und $\vec{v}$
$$
\mathcal{A} = \left| \begin{vmatrix} u_1 & u_2 \\ v_1 & v_2 \end{vmatrix} \right| = |u_1 v_2 - u_2 v_1| ,
$$
und das Dreieck ist die Hälfte davon. Für $A = (0, 0)$, $B = (4, 1)$, $C = (1, 3)$ erhält man $\mathcal{A}_{ABC} = \dfrac{1}{2}\,|4 \cdot 3 - 1 \cdot 1| = \dfrac{11}{2}$.

::grafico{area="3*x;x/4;0;1|(11-2*x)/3;x/4;1;4" vettori="0,0,4,1;0,0,1,3" segmenti="4,1,1,3;4,1,5,4;1,3,5,4" punti="0,0,pieno,A;4,1,pieno,B;1,3,pieno,C" xmin=-0.6 xmax=5.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Das Dreieck mit den Ecken $A = (0, 0)$, $B = (4, 1)$ und $C = (1, 3)$ ist halb so groß wie das Parallelogramm mit den Seiten $\overrightarrow{AB}$ und $\overrightarrow{AC}$ und dem Flächeninhalt $11$"}

:::

## Parallelität und kollineare Punkte

:::definizione{#vettori-paralleli titolo="Parallele Unterauftragnehmer"}
Die beiden nicht-Null-Vektoren $\vec{u}$ und $\vec{v}$ werden **parallel**, geschrieben $\vec{u} \parallel \vec{v}$, genannt, wenn sie dieselbe Richtung haben, d.h., wenn es $\lambda \in \mathbb{R}$ gibt, notwendigerweise nicht-Null, so dass $\vec{v} = \lambda\vec{u}$. Die Orientierung ist für $\lambda > 0$ gleich und gegenüber für $\lambda < 0$. In Komponenten heißt es, dass die Komponenten von $\vec{v}$ proportional zu denen von $\vec{u}$ sind; zum Beispiel $(2, -4, 6) = 2\,(1, -2, 3)$, also sind die beiden Vektoren parallel zur gleichen Orientierung.
:::

::::teorema{#criterio-di-parallelismo titolo="Parallelitätskriterium"}
$\vec{u}$ und $\vec{v}$ sind nicht-Null-Vektoren im Raum. Dann gilt
$$
\vec{u} \parallel \vec{v}
\quad\Longleftrightarrow\quad
\vec{u} \times \vec{v} = \vec{0} .
$$
In der Ebene, für nicht Null $\vec{u} = (u_1, u_2)$ und $\vec{v} = (v_1, v_2)$ wird der Zustand $u_1 v_2 - u_2 v_1 = 0$. Das Kriterium verwandelt Parallelität in Gleichungen in den Komponenten und erfordert keine Divisionen, so dass es auch dann gilt, wenn eine Komponente Null ist; wenn die Vektoren von Parametern abhängig sind, benötigt man die drei Komponenten von $\vec{u} \times \vec{v}$, um Null *gleichzeitig* zu sein.

:::dimostrazione
Wenn $\vec{v} = \lambda\vec{u}$, durch Linearität und Anti-Commutativität $\vec{u} \times \vec{v} = \lambda\,(\vec{u} \times \vec{u}) = \vec{0}$. Umgekehrt, let $\vec{u} \times \vec{v} = \vec{0}$. Für die**Identität von Lagrange** $(\vec{u} \cdot \vec{v})^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2$. $\vec{v} = \vec{v}_{\parallel} + \vec{v}_{\perp}$ in Bezug auf $\vec{u}$ zerlegen, mit $\vec{v}_{\parallel} = \lambda\vec{u}$ und $\lambda = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|^2}$. Da $\vec{v}_{\parallel} \cdot \vec{v}_{\perp} = 0$, erweitert $\|\vec{v}\|^2 = \|\vec{v}_{\parallel} + \vec{v}_{\perp}\|^2$ gibt
$$
\begin{aligned}
\|\vec{v}_{\perp}\|^2 &= \|\vec{v}\|^2 - \lambda^2 \|\vec{u}\|^2 \\[6pt]
&= \|\vec{v}\|^2 - \frac{(\vec{u} \cdot \vec{v})^2}{\|\vec{u}\|^2} \\[6pt]
&= \|\vec{v}\|^2 - \|\vec{v}\|^2 = 0 ,
\end{aligned}
$$
$\vec{v}_{\perp} = \vec{0}$ und $\vec{v} = \lambda\vec{u}$. Der Fall der Ebene folgt, indem man die Vektoren im Raum mit der dritten Komponente Null, deren Kreuzprodukt ist $(0, 0, u_1 v_2 - u_2 v_1)$.
:::
::::

:::richiamo{titolo="Identität von Lagrange"}
Für jedes Vektorpaar $\vec{u}$, $\vec{v}$ im Raum, $\|\vec{u} \times \vec{v}\|^2 = \|\vec{u}\|^2\,\|\vec{v}\|^2 - (\vec{u} \cdot \vec{v})^2$.
:::

:::teorema{#punti-allineati titolo="Kollineare Punkte"}
Drei verschiedene Punkte $A$, $B$, $C$ sind **kollinear** wenn und nur wenn die Vektoren $\overrightarrow{AB}$ und $\overrightarrow{AC}$ parallel sind, das heißt, wenn und nur wenn
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \vec{0} .
$$
Die drei Punkte liegen genau dann auf derselben Gerade, wenn die Segmente $AB$ und $AC$, die den Endpunkt $A$ teilen, dieselbe Richtung haben; die Bedingung folgt dann dem **Parallelismus-Kriterium**. Die Punkte sind kollinear, wenn das Dreieck $ABC$ degeneriert ist, d.h. Nullbereich hat. Für $A = (1, 0, 2)$, $B = (2, 1, 1)$, $C = (4, 3, -1)$ hat man $\overrightarrow{AB} = (1, 1, -1)$ und $\overrightarrow{AC} = (3, 3, -3) = 3\,\overrightarrow{AB}$, daher sind die Punkte kollinear.
:::

## Spatprodukt, Volumina und Komplanarität

:::definizione{#prodotto-misto titolo="Spatprodukt"}
Lassen Sie $\vec{u}$, $\vec{v}$, $\vec{w}$ Vektoren im Raum sein. Das **scalar Dreifachprodukt** ist die reelle Zahl $\vec{u} \cdot (\vec{v} \times \vec{w})$. In Komponenten, nach der Formel für das cross product,
$$
\vec{u} \cdot (\vec{v} \times \vec{w}) =
\begin{vmatrix}
u_1 & u_2 & u_3 \\
v_1 & v_2 & v_3 \\
w_1 & w_2 & w_3
\end{vmatrix} ,
$$
d.h. die Determinante der Matrix, deren Zeilen die Komponenten der drei Vektoren sind, die sich entlang der ersten Zeile ausdehnt:
$$
\begin{aligned}
\vec{u} \cdot (\vec{v} \times \vec{w})
&= u_1 (v_2 w_3 - v_3 w_2) - u_2 (v_1 w_3 - v_3 w_1) \\[6pt]
&\quad + u_3 (v_1 w_2 - v_2 w_1) .
\end{aligned}
$$
Aus den Eigenschaften von Determinanten, die im Thema Determinanten behandelt werden, folgt, dass sich das skalare Dreifachprodukt unter zyklischen Permutationen der drei Vektoren nicht ändert und Änderungen bei zweien von ihnen sichtbar werden: $\vec{u} \cdot (\vec{v} \times \vec{w}) = \vec{v} \cdot (\vec{w} \times \vec{u}) = -\,\vec{v} \cdot (\vec{u} \times \vec{w})$.
:::

:::esempio{titolo="Berechnung eines Mischprodukts"}
Für $\vec{u} = (1, 0, 2)$, $\vec{v} = (0, 1, 1)$, $\vec{w} = (1, 1, 0)$ hat man $\vec{v} \times \vec{w} = (1 \cdot 0 - 1 \cdot 1,\ 1 \cdot 1 - 0 \cdot 0,\ 0 \cdot 1 - 1 \cdot 1) = (-1, 1, -1)$, daher
$$
\vec{u} \cdot (\vec{v} \times \vec{w}) = -1 + 0 - 2 = -3 .
$$
Die Erweiterung der Determinante gibt den gleichen Wert, $1\,(0 - 1) - 0 + 2\,(0 - 1) = -3$.
:::

::::teorema{#volume-del-parallelepipedo titolo="Volumen des Quaders und des Tetraeders"}
$\vec{u}$, $\vec{v}$, $\vec{w}$ werden Vektoren im Raum, der am gleichen Punkt angewendet wird. Das Volumen der parallelen Pipeline mit den drei Vektoren als Kanten ist
$$
V = \left| \vec{u} \cdot (\vec{v} \times \vec{w}) \right| ,
$$
und das Volumen des Tetraeders mit den Eckpunkten $A$, $B$, $C$, $D$ ist
$$
V_{ABCD} = \frac{1}{6}\, \left| \overrightarrow{AB} \cdot \left( \overrightarrow{AC} \times \overrightarrow{AD} \right) \right| .
$$
Der absolute Wert ist notwendig, weil das skalare Dreifachprodukt negativ sein kann; sein Zeichen zeigt die Ausrichtung des Dreifachen an und hat für das Volumen keine Bedeutung.

:::dimostrazione
Wenn $\vec{v} \times \vec{w} = \vec{0}$, die Vektoren $\vec{v}$ und $\vec{w}$ parallel sind oder einer von ihnen Null ist, so ist die parallele Pipede degeneriert und beide Seiten gleich $0$. Ansonsten nehmen Sie als Basis das Parallelogramm mit den Seiten $\vec{v}$ und $\vec{w}$, die Fläche $\|\vec{v} \times \vec{w}\|$ hat. Der Vektor $\vec{n} = \vec{v} \times \vec{w}$ ist orthogonal bis $\vec{v}$ und $\vec{w}$, also zur Ebene der Basis, und die Höhe $h$ ist die Größe der **orthogonalen Projektion** von $\vec{u}$ in Richtung $\vec{n}$:
$$
h = \left\| \frac{\vec{u} \cdot \vec{n}}{\|\vec{n}\|^2}\, \vec{n} \right\| = \frac{|\vec{u} \cdot \vec{n}|}{\|\vec{n}\|} .
$$
Das Volumen ist Grundfläche mal Höhe, das heißt, $\|\vec{n}\| \cdot \dfrac{|\vec{u} \cdot \vec{n}|}{\|\vec{n}\|} = |\vec{u} \cdot (\vec{v} \times \vec{w})|$. Das Tetraeder $ABCD$ hat als Basis die Hälfte der Basis des Parallelrohrs auf $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ gebaut und die gleiche Höhe; da das Volumen einer Pyramide ein Drittel der Grundfläche mal Höhe ist, ist sein Volumen $\dfrac{1}{3} \cdot \dfrac{1}{2} = \dfrac{1}{6}$ des Volumens des Parallelrohrs.
:::
::::

:::definizione{#vettori-complanari titolo="Kompanierflugzeuge"}
Drei Vektoren $\vec{u}$, $\vec{v}$, $\vec{w}$ werden **coplanar** genannt, wenn sie, wenn sie an der gleichen Stelle angewendet werden, in einer Ebene liegen. Vier Punkte werden coplanar genannt, wenn es eine Ebene gibt, die alle von ihnen enthält. Drei koplanare Vektoren bilden eine degenerierte parallele Pipeline, die auf eine Ebene abgeflacht wird und somit Nullvolumen hat; diese Beobachtung ist die Basis des folgenden Kriteriums.
:::

::::teorema{#criterio-di-complanarita titolo="Kopplung"}
Lassen Sie $\vec{u}$, $\vec{v}$, $\vec{w}$ Vektoren im Raum sein. Dann gilt
$$
\vec{u}, \vec{v}, \vec{w} \ \text{komplanar}
\quad\Longleftrightarrow\quad
\vec{u} \cdot (\vec{v} \times \vec{w}) = 0 .
$$
Folglich sind vier Punkte $A$, $B$, $C$, $D$ koplan, wenn und nur wenn $\overrightarrow{AB} \cdot \left( \overrightarrow{AC} \times \overrightarrow{AD} \right) = 0$. Das Kriterium reduziert die Koplanarität zur Berechnung einer Determinante; mit einem Parameter erhält man eine Gleichung im Parameter.

:::dimostrazione
Wenn $\vec{v} \times \vec{w} = \vec{0}$, die Vektoren $\vec{v}$ und $\vec{w}$ parallel sind oder einer von ihnen Null ist, so liegen sie auf einer Gerade und liegen zusammen mit $\vec{u}$ in einer Ebene; das skalare Dreifachprodukt ist auch Null, daher hält die Gleichwertigkeit. Wenn $\vec{n} = \vec{v} \times \vec{w} \neq \vec{0}$, die Vektoren $\vec{v}$ und $\vec{w}$ nicht parallel sind und eine einzigartige Ebene $\pi$ durch den Punkt der Anwendung bestimmen; da $\vec{n}$ orthogonal bis $\vec{v}$ und bis $\vec{w}$ ist, besteht die Ebene $\pi$ aus den Vektoren orthogonal bis $\vec{n}$. $\vec{u}$ liegt also in $\pi$, wenn und nur, wenn $\vec{u} \cdot \vec{n} = 0$, wenn und nur, wenn das skalare Dreifachprodukt **null** ist.
:::
::::

:::esempio{titolo="Vergleichbarkeit mit einem Parameter"}
Die Vektoren $\vec{u} = (1, 1, 0)$, $\vec{v} = (0, 1, 1)$, $\vec{w} = (1, k, 2)$ haben ein skalares Dreifachprodukt
$$
\begin{vmatrix}
1 & 1 & 0 \\
0 & 1 & 1 \\
1 & k & 2
\end{vmatrix}
= 1\,(2 - k) - 1\,(0 - 1) + 0 = 3 - k ,
$$
Daher sind sie **koplanar** wenn und nur wenn $k = 3$. Für $k = 3$ überprüft man nämlich $\vec{w} = (1, 3, 2) = \vec{u} + 2\vec{v}$.
:::
