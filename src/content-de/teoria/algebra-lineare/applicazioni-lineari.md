---
titolo: "Lineare Abbildungen"
sommario: "Lineare Abbildungen zwischen Vektorräumen erhalten Summen und skalare Vielfache. Behandelt werden ihre Darstellungsmatrizen, Kern und Bild, der Dimensionssatz, Isomorphismen, Verkettungen und Basiswechsel."
---

## Definition und Beispiele

:::definizione{#applicazione-lineare titolo="Lineare Abbildung"}
$V$ und $W$ sind reale Vektorräume. Eine Funktion $f : V \to W$ ist eine **lineare Anwendung**, wenn für jede $u, v \in V$ und für jede $\lambda \in \mathbb{R}$ die beiden Bedingungen zusammen erfüllt sind:
$$
\begin{cases}
f(u + v) = f(u) + f(v) \\[4pt]
f(\lambda v) = \lambda f(v)
\end{cases}
$$
Eine lineare Anwendung von $V$ selbst heißt **Endomorphismus** von $V$. Die beiden Bedingungen entsprechen der einzigen Bedingung $f(\alpha u + \beta v) = \alpha f(u) + \beta f(v)$ für alle $u, v \in V$ und $\alpha, \beta \in \mathbb{R}$; durch Induktion schickt $f$ *jede* Linearkombination zur Linearkombination der Bilder mit den gleichen Koeffizienten. Die zugehörige Matrix und die Konstruktion von $f$ aus ihren Werten auf Basis dieser Eigenschaft basieren.
:::

:::teorema{#proprieta-elementari titolo="Erste Eigenschaften"}
$f : V \to W$ linear sein. Dann $f(0_V) = 0_W$ und $f(-v) = -f(v)$ für jeden $v \in V$. In der Tat gibt die Einstellung $\lambda = 0$ in der zweiten Bedingung $f(0_V) = f(0 \cdot 0_V) = 0 \cdot f(0_V) = 0_W$ an, und die Einstellung $\lambda = -1$ gibt die zweite Gleichheit. Die erste Eigenschaft bietet eine sofortige Überprüfung, da eine Abbildung mit $f(0_V) \neq 0_W$ **nicht linear** ist.
:::

:::esempio{titolo="Lineare Anwendungen der Prüfung"}
- Für jeden $A \in M_{m,n}(\mathbb{R})$ ist die Funktion $f_A : \mathbb{R}^n \to \mathbb{R}^m$, $f_A(x) = Ax$ linear, da das Zeilenprodukt $A(x + y) = Ax + Ay$ und $A(\lambda x) = \lambda\, Ax$ erfüllt. Alle Funktionen wie $f(x, y, z) = (x + 2y,\ y - z)$, bei denen jede Komponente ein lineares Polynom ohne konstanten Term ist, sind von diesem Typ.
- Die Ableitung $D : \mathbb{R}_n[x] \to \mathbb{R}_{n-1}[x]$, $D(p) = p'$, ist linear, da die Ableitung einer Summe die Summe der Ableitungen ist und konstante Faktoren außerhalb der Ableitung genommen werden können.
- Die Transposition $M_n(\mathbb{R}) \to M_n(\mathbb{R})$, $A \mapsto A^T$ und die Trace $M_n(\mathbb{R}) \to \mathbb{R}$, $A \mapsto \operatorname{tr} A$ sind linear.
- Die Rotation um einen rechten Winkel um den Ursprung, $R(x, y) = (-y, x)$, ist linear. Das auf $u$ und $v$ aufgebaute Parallelogramm rotiert, das parallele auf $R(u)$ und $R(v)$ aufgebaute Parallelogramm ergibt, dass die Diagonale $u + v$ zur Diagonale $R(u) + R(v)$ gelangt.

::grafico{vettori="0,0,2,1;0,0,1,2,v;0,0,3,3;0,0,-1,2;0,0,-2,1;0,0,-3,3" segmenti="2,1,3,3;1,2,3,3;-1,2,-3,3;-2,1,-3,3" etichette="1.3,0.3,u;2.95,3.25,u + v;-0.8,2.15,R(u);-1.8,0.35,R(v);-3.55,3.25,R(u + v)" xmin=-3.8 xmax=3.8 ymin=-0.6 ymax=3.7 uguale=1 titolo="Die Drehung $R(x, y) = (-y, x)$ bildet das von $u = (2, 1)$ und $v = (1, 2)$ aufgespannte Parallelogramm auf das von $R(u)$ und $R(v)$ aufgespannte ab. Daher gilt $R(u + v) = R(u) + R(v)$"}

:::

:::attenzione
Die Bedingung $f(0_V) = 0_W$ ist *notwendig* und nicht ausreichend für Linearität.

- $f(x, y) = (x + 1,\ y)$ ist nicht linear, seit $f(0, 0) = (1, 0)$.
- $g(x, y) = (xy,\ x)$ erfüllt $g(0, 0) = (0, 0)$ und ist nicht linear, da $g(2, 2) = (4, 2)$ sich von $2\, g(1, 1) = (2, 2)$ unterscheidet.

Um Linearität auszuschließen, genügt ein numerisches Gegenbeispiel; um es zu beweisen, sind die beiden Bedingungen für beliebige Vektoren und Skalar erforderlich.
:::

## Durch die Bilder der Basisvektoren definierte Abbildungen

::::teorema{#esistenza-e-unicita titolo="Existenz und Eindeutigkeit der Vektoren einer Basis"}
$\mathcal{B} = (v_1, \dots, v_n)$ sei eine Basis von $V$ und $w_1, \dots, w_n$ seien willkürliche Vektoren von $W$. Dann gibt es eine und nur eine lineare Abbildung $f : V \to W$, so dass $f(v_i) = w_i$ für $i = 1, \dots, n$, und es wird durch gegeben
$$
f(a_1 v_1 + \dots + a_n v_n) = a_1 w_1 + \dots + a_n w_n .
$$
Eine lineare Anwendung ist daher **durch Werte auf einer Basis bestimmt**, und diese Werte können frei ausgewählt werden. Um $f(v)$ zu berechnen, schreibt man $v$ als Kombination der Basisvektoren und ersetzt jedes $v_i$ durch $w_i$.

:::dimostrazione
Durch die Eindeutigkeit der Koordinaten kann jede $v \in V$ nur in einer Weise als $v = a_1 v_1 + \dots + a_n v_n$ geschrieben werden, so dass die Formel eine Funktion $f : V \to W$ definiert; darüber hinaus $f(v_i) = w_i$, weil die Koordinaten von $v_i$ $1$ in Position $i$ und $0$ anderswo sind. Wenn $u = b_1 v_1 + \dots + b_n v_n$, dann $\alpha u + \beta v = \sum_{i} (\alpha b_i + \beta a_i)\, v_i$, also
$$
f(\alpha u + \beta v) = \sum_{i=1}^{n} (\alpha b_i + \beta a_i)\, w_i = \alpha f(u) + \beta f(v) ,
$$
Das heißt, $f$ ist linear. Wenn $g$ eine weitere lineare Abbildung mit $g(v_i) = w_i$ ist, durch Linearität $g(v) = \sum_i a_i\, g(v_i) = \sum_i a_i w_i = f(v)$ für jedes $v$, so $g = f$.
:::
::::

:::richiamo{titolo="Eindeutigkeit der Koordinaten"}
Wenn $\mathcal{B} = (v_1, \dots, v_n)$ eine Basis von $V$ ist, kann jeder $v \in V$ auf eine und nur eine Weise als $v = a_1 v_1 + \dots + a_n v_n$ geschrieben werden.
:::

:::esempio{titolo="Eine auf der Basis des Plans zugewiesene Anwendung"}
Wir suchen einen Linear $f : \mathbb{R}^2 \to \mathbb{R}^3$ mit $f(1, 1) = (2, 0, 1)$ und $f(1, 2) = (1, 1, 0)$. Die Vektoren $(1, 1)$ und $(1, 2)$ bilden eine Basis von $\mathbb{R}^2$, da sie nicht proportional sind, also $f$ **existiert und ist einzigartig**. Wir schreiben $(x, y) = a\,(1, 1) + b\,(1, 2)$, das heißt
$$
\begin{cases}
a + b = x \\[4pt]
a + 2b = y
\end{cases}
\quad\Longrightarrow\quad
a = 2x - y, \quad b = y - x ,
$$
und durch Linearität
$$
\begin{aligned}
f(x, y) &= (2x - y)\,(2, 0, 1) + (y - x)\,(1, 1, 0) \\[6pt]
&= (3x - y,\ -x + y,\ 2x - y) .
\end{aligned}
$$
:::

:::osservazione{#valori-su-vettori-dipendenti titolo="Die Werte für abhängige Vektoren"}
Werden die Werte auf $u_1, \dots, u_k$ *linear abhängige Träger* zugewiesen, so muss jede Beziehung zwischen den Vektoren auch zwischen den Werten liegen: z. B. von $u_3 = u_1 + u_2$ folgt eine $f$ lineare Erfüllung $f(u_3) = f(u_1) + f(u_2)$. Wenn alle Beziehungen erfüllt sind, existiert $f$, und es ist einzigartig *wenn und nur, wenn*$u_1, \dots, u_k$ $V$ spannen; wenn eine Beziehung nicht erfüllt ist, $f$**ist nicht vorhanden**. Es gibt zum Beispiel keine lineare Abbildung $f : \mathbb{R}^2 \to \mathbb{R}^2$ mit $f(1, 0) = (1, 1)$, $f(0, 1) = (2, 0)$ und $f(1, 1) = (3, 2)$, da es ab $(1, 1) = (1, 0) + (0, 1)$ folgen würde, dass $f(1, 1) = (3, 1)$.
:::

## Die Darstellungsmatrix

:::definizione{#matrice-associata titolo="Darstellungsmatrix"}
$\mathcal{B} = (v_1, \dots, v_n)$ sei eine Basis von $V$, $\mathcal{C} = (w_1, \dots, w_m)$ eine Basis von $W$ und $f : V \to W$ linear. Für jeden Vektor $v$ bezeichnen wir durch $[v]_{\mathcal{B}}$ die Spalte seiner Koordinaten in Bezug auf $\mathcal{B}$. Die **Darstellungsmatrix** zu $f$ über die Basis $\mathcal{B}$ und $\mathcal{C}$ ist die Matrix $M^{\mathcal{B}}_{\mathcal{C}}(f) \in M_{m,n}(\mathbb{R})$ die als Spalte $j$-dies $[f(v_j)]_{\mathcal{C}}$, d.h. die Koordinaten zu $\mathcal{C}$ des Bildes des $j$-der größte Vektor $\mathcal{B}$. Die Matrix hat so viele Spalten wie die Dimension der Domäne und so viele Zeilen wie die Dimension der Codomain. Durch die Existenz und Eindeutigkeit Theorem enthält es alle Informationen über $f$.
:::

::::teorema{#matrice-e-coordinate titolo="Bildkoordinaten"}
Unter den Voraussetzungen der Definition, für jeden $v \in V$
$$
[f(v)]_{\mathcal{C}} = M^{\mathcal{B}}_{\mathcal{C}}(f)\, [v]_{\mathcal{B}} .
$$
Die zugehörige Matrix transformiert die Koordinaten von $v$ in die Koordinaten von $f(v)$, so dass jede Berechnung auf $f$ zu einer **Computation mit Matrizen** wird, auch wenn $V$ und $W$ Räume von Polynomen oder Matrizen sind.

:::dimostrazione
$[v]_{\mathcal{B}} = (a_1, \dots, a_n)$, das ist $v = a_1 v_1 + \dots + a_n v_n$, und $M^{\mathcal{B}}_{\mathcal{C}}(f) = (c_{ij})$, also $f(v_j) = \sum_{i=1}^{m} c_{ij} w_i$. Durch Linearität
$$
f(v) = \sum_{j=1}^{n} a_j f(v_j) = \sum_{j=1}^{n} a_j \sum_{i=1}^{m} c_{ij} w_i = \sum_{i=1}^{m} \Big( \sum_{j=1}^{n} c_{ij} a_j \Big) w_i ,
$$
Die $i$-te Koordinaten von $f(v)$ sind $\sum_{j} c_{ij} a_j$, das ist $i$-te Eintrag des Produkts $M^{\mathcal{B}}_{\mathcal{C}}(f)\, [v]_{\mathcal{B}}$.
:::
::::

:::osservazione{#matrice-rispetto-alle-basi-canoniche titolo="Matrix bezüglich der Standardbasen"}
Für $f : \mathbb{R}^n \to \mathbb{R}^m$ mit den Standardbasen stimmen die Koordinaten mit den Komponenten überein, so dass die zugehörige Matrix $A$ Spalten $f(e_1), \dots, f(e_n)$ und $f(x) = Ax$ hat. In der Praxis wird die Matrix von den Koeffizienten abgelesen, weil die $i$-te Zeile die Koeffizienten der $i$-ten Komponente von $f$ enthält. Für $f(x, y, z) = (x + 2y,\ y - z)$ gilt
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
0 & 1 & -1
\end{pmatrix} .
$$
:::

:::esempio{titolo="Bild eines Quadrats"}
Der Endomorphismus von $\mathbb{R}^2$ mit Matrix
$$
A =
\begin{pmatrix}
2 & 1 \\
1 & 2
\end{pmatrix}
$$
$e_1$ bis $(2, 1)$ und $e_2$ bis $(1, 2)$. Jeder Punkt des Quadrats $[0, 1] \times [0, 1]$ kann $a e_1 + b e_2$ mit $a, b \in [0, 1]$ geschrieben werden, und sein Bild ist $a\,(2, 1) + b\,(1, 2)$, so dass das Quadrat geht auf das **parallelogramm** auf den Säulen von $A$ gebaut, mit gegenüberliegenden Seiten, die parallel bleiben.

::grafico{area="(5*x+3-abs(3*x-3))/4;(5*x/2-3+abs(3-3*x/2))/2;0;3" vettori="0,0,1,0,e₁;0,0,0,1,e₂;0,0,2,1;0,0,1,2" segmenti="1,0,1,1;0,1,1,1" etichette="2.05,0.72,f(e₁);0.45,2.1,f(e₂)" xmin=-0.5 xmax=3.6 ymin=-0.5 ymax=3.4 uguale=1 titolo="Das Quadrat $[0, 1] \times [0, 1]$ (gestrichelt) und sein Bild unter $A$, das farbige, von $f(e_1) = (2, 1)$ und $f(e_2) = (1, 2)$ aufgespannte Parallelogramm"}

:::

:::esempio{titolo="Die Ableitung von Polynomen"}
$D : \mathbb{R}_2[x] \to \mathbb{R}_1[x]$, $D(p) = p'$, mit den Basen $(1, x, x^2)$ und $(1, x)$. Da $D(1) = 0$, $D(x) = 1$ und $D(x^2) = 2x$ sind die Spalten der Matrix die Koordinaten dieser drei Polynome:
$$
M(D) =
\begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 2
\end{pmatrix} .
$$
Für $p(x) = 3 - x + 5x^2$, mit Koordinaten $(3, -1, 5)$, gibt das Produkt $M(D)\,(3, -1, 5)^T = (-1, 10)^T$ die Koordinaten von $p'(x) = -1 + 10x$ an, wie man durch direkte Differenzierung überprüft.
:::

## Kern und Bild

:::definizione{#nucleo-e-immagine titolo="Kern und Bild"}
$f : V \to W$ linear sein. Der **kernel** von $f$ ist der Satz von Vektoren von $V$, deren Bild Null ist,
$$
\ker f = \{ v \in V : f(v) = 0_W \} ,
$$
und das **Bild** von $f$ ist der Satz der Werte, die genommen werden,
$$
\operatorname{Im} f = \{ f(v) : v \in V \} \subseteq W .
$$
Der Kern sammelt die Vektoren, die $f$ an Null sendet, das Bild die Vektoren von $W$, die erreicht werden. Die erste wird verwendet, um die Injektivität, die zweite Surjektivität zu entscheiden.
:::

::::teorema{#nucleo-e-immagine-sottospazi titolo="Kern und Bild sind Unterräume"}
$f : V \to W$ linear sein. $\ker f$ ist ein Unterraum von $V$ und $\operatorname{Im} f$ ist ein Unterraum von $W$. Es macht daher Sinn, nach einer Basis und der Dimension jedes einzelnen zu suchen, mit den Methoden des Themas Vektorräume.

:::dimostrazione
Wir wenden das **Unterraumkriterium** an. Da $f(0_V) = 0_W$ gehört der Nullvektor zu $\ker f$. Wenn $u, v \in \ker f$ und $\lambda \in \mathbb{R}$, dann $f(u + v) = f(u) + f(v) = 0_W$ und $f(\lambda u) = \lambda f(u) = 0_W$, so gehören $u + v$ und $\lambda u$ zu $\ker f$. Für das Bild, $0_W = f(0_V) \in \operatorname{Im} f$; wenn $w_1 = f(u)$ und $w_2 = f(v)$, dann $w_1 + w_2 = f(u + v)$ und $\lambda w_1 = f(\lambda u)$ gehören zu $\operatorname{Im} f$.
:::
::::

:::richiamo{titolo="Unterraumkriterium"}
Eine Teilmenge $U \subseteq V$ ist ein Teilraum, wenn und nur wenn $0 \in U$, $u + v \in U$ für jede $u, v \in U$ und $\lambda u \in U$ für jede $u \in U$ und $\lambda \in \mathbb{R}$.
:::

:::teorema{#generatori-dell-immagine titolo="Bilderzeugung und -qualität"}
Wenn $v_1, \dots, v_n$ spanne $V$, dann $f(v_1), \dots, f(v_n)$ spanne $\operatorname{Im} f$. Tatsächlich ist jeder Vektor des Bildes $f(v)$ mit $v = \sum_i a_i v_i$, also $f(v) = \sum_i a_i f(v_i)$. Für $f(x) = Ax$ mit den Standardbasen sind die Vektoren $f(e_j)$ die Spalten von $A$, daher ist das Bild der Unterraum, der von den **Spalten** von $A$ und
$$
\dim \operatorname{Im} f = \operatorname{rk} A .
$$
Die Gleichheit gilt für die zugehörige Matrix in Bezug auf willkürliche Basen, da ihre Spalten die Koordinaten der Spannvektoren $f(v_j)$ sind und die Weitergabe an Koordinaten die lineare Unabhängigkeit bewahrt. Die Zahl $\dim \operatorname{Im} f$ wird als **rank** von $f$ bezeichnet.
:::

:::osservazione{#calcolo-di-nucleo-e-immagine titolo="Die Berechnung von Kern und Bild"}
$A \in M_{m,n}(\mathbb{R})$ sei die Matrix von $f$ in Bezug auf die Standardbasis.

- Der Kern ist die Lösung des homogenen Systems $Ax = 0$, das durch Reduktion auf Zeilenstufenform gelöst wird. Es gibt $n - \operatorname{rk} A$ freie Parameter und jeder gibt einen Vektor einer Basis des Kerns (siehe das Thema lineare Systeme).
- Das Bild wird von den Spalten von $A$ überspannt; eine Basis besteht aus den Spalten von $A$ entsprechend den Pivotelementen der Form des Echelon. Um das Bild in kartesischer Form zu schreiben, muss ein beliebiger Vektor $(x, y, z)$ linear von den Basisvektoren abhängig sein, zum Beispiel durch die Festlegung einer Determinante gleich Null.
:::

:::esempio{titolo="Kern und Bild im Raum"}
Sowohl $f(x, y, z) = (x + y,\ y - z,\ x + z)$. Reduktion der Matrix auf Zeilenstufenform gibt
$$
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
1 & 0 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - R_1}
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
0 & -1 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 + R_2}
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
0 & 0 & 0
\end{pmatrix} ,
$$
also ist der Rang $2$. Das reduzierte System ergibt $y = z$ und $x = -y = -z$, also $\ker f = \langle (-1, 1, 1) \rangle$. Die Drehungen sind in den ersten beiden Spalten, also $\operatorname{Im} f = \langle (1, 0, 1), (1, 1, 0) \rangle$, und die Bedingung
$$
\begin{vmatrix}
1 & 1 & x \\
0 & 1 & y \\
1 & 0 & z
\end{vmatrix}
= -x + y + z = 0
$$
gibt die kartesische Gleichung $x - y - z = 0$ des Bildes, das eine Ebene durch den Ursprung ist.
:::

:::esempio{titolo="Kern und Bild im Boden"}
Sowohl $f(x, y) = (x - 2y,\ 2x - 4y)$. Die zweite Komponente ist doppelt so groß wie die erste, also $f(x, y) = (x - 2y)\,(1, 2)$. Der Kern ist durch $x - 2y = 0$, das heißt $\ker f = \langle (2, 1) \rangle$, die Zeile $y = \dfrac{x}{2}$, das Bild ist $\operatorname{Im} f = \langle (1, 2) \rangle$, die Zeile $y = 2x$ gegeben. Die Abbildung kollabiert die ganze Ebene auf die Gerade $y = 2x$, und die Punkte jeder Gerade parallel zum Kern haben das gleiche Bild, da $f(v + t\,(2, 1)) = f(v)$ für jeden $t$.

::grafico{f="2*x;x/2" vettori="0,0,2,1;0,0,1,2" etichette="1.2,3.2,Im f;2.7,0.9,ker f" xmin=-2 xmax=3.5 ymin=-1.5 ymax=3.6 uguale=1 titolo="Das Bild $y = 2x$ und der Kern $y = \dfrac{x}{2}$ (gestrichelt) von $f(x, y) = (x - 2y,\ 2x - 4y)$"}

:::

## Injektivität und Surjektivität

::::teorema{#iniettivita-e-nucleo titolo="Inhibierbarkeit und Kern"}
$f : V \to W$ linear sein. Dann ist $f$ injizierbar, wenn und nur wenn $\ker f = \{0_V\}$. Um die Injektivität zu ermitteln, genügt es daher, zu überprüfen, dass das zugehörige homogene System **nur die Nulllösung** hat, anstatt die Bilder aller Vektorpaare zu vergleichen.

:::dimostrazione
Wenn $f$ injizierbar ist und $v \in \ker f$, dann $f(v) = 0_W = f(0_V)$, also $v = 0_V$. Umgekehrt, $\ker f = \{0_V\}$ und $u, v \in V$ mit $f(u) = f(v)$ lassen. Durch Linearität $f(u - v) = f(u) - f(v) = 0_W$, also $u - v \in \ker f$, das heißt $u - v = 0_V$ und $u = v$.
:::
::::

:::teorema{#suriettivita titolo="Surithivität und Rang"}
$f : V \to W$ mit $\dim W = m$ linear sein und $A$ eine Matrix sein lassen, die damit verbunden ist. Dann ist $f$ hypothetisch, wenn und nur wenn $\operatorname{rk} A = m$, das heißt, wenn der Rang gleich der Anzahl der Zeilen ist. $f$ ist in der Tat hypothetisch, wenn $\operatorname{Im} f = W$ und da $\operatorname{Im} f$ ein Unterraum von $W$ ist, geschieht dies, wenn und nur wenn $\dim \operatorname{Im} f = \dim W$. $f(x, y, z) = (x + y + z,\ x - y)$ ist $2$, also $f$ ist **Surjektiv** auf $\mathbb{R}^2$.
:::

::::teorema{#immagine-di-vettori-indipendenti titolo="Injizierbare Anwendungen und unabhängige Vektoren"}
$f : V \to W$ linear und injektiv sein. Wenn $v_1, \dots, v_k$ linear unabhängig sind, dann sind $f(v_1), \dots, f(v_k)$ auch linear unabhängig. Insbesondere eine injektive Abbildung sendet eine Basis von $V$ auf eine Basis von $\operatorname{Im} f$ und damit $\dim \operatorname{Im} f = \dim V$.

:::dimostrazione
Sowohl $a_1 f(v_1) + \dots + a_k f(v_k) = 0_W$. Durch Linearität $f(a_1 v_1 + \dots + a_k v_k) = 0_W$, also $a_1 v_1 + \dots + a_k v_k \in \ker f = \{0_V\}$. Da die Vektoren $v_i$ unabhängig sind, $a_1 = \dots = a_k = 0$.
:::
::::

:::attenzione
Ohne Injektivität bleibt die Unabhängigkeit *nicht* erhalten. Die Projektion $f(x, y) = (x, 0)$ sendet die unabhängigen Vektoren $(1, 0)$ und $(1, 1)$ an denselben Vektor $(1, 0)$, in Übereinstimmung mit der Tatsache, dass $\ker f$ die $y$-Achse ist.
:::

## Der Dimensionssatz

::::teorema{#teorema-della-dimensione titolo="Dimensionssatz"}
$V$ sei endlich und $f : V \to W$ sei linear. Dann gilt
$$
\dim V = \dim \ker f + \dim \operatorname{Im} f .
$$
Das Theorem wird auch Dimensionstheorem genannt; der Name Rank-Nullity kommt von der Tatsache, dass $\dim \ker f$ die Nichtigkeit von $f$ genannt wird. Sobald eine der beiden Dimensionen berechnet wird, folgt die andere ohne weitere Berechnung. Wenn $A \in M_{m,n}(\mathbb{R})$ eine mit $f$ assoziierte Matrix ist, erhält man $\dim \ker f = n - \operatorname{rk} A$, also die Anzahl der freien Parameter des Systems $Ax = 0$.

:::dimostrazione
$(u_1, \dots, u_k)$ sei eine Basis von $\ker f$, mit $k = 0$, wenn der Kern Null ist, und erweitere ihn auf eine Basis $(u_1, \dots, u_k, v_1, \dots, v_r)$ von $V$, so dass $\dim V = k + r$. Es genügt zu beweisen, dass $f(v_1), \dots, f(v_r)$ eine Basis von $\operatorname{Im} f$ bilden. Die Bilder der Vektoren einer Basisspanne $\operatorname{Im} f$ und $f(u_i) = 0_W$, also $f(v_1), \dots, f(v_r)$ Spanne $\operatorname{Im} f$. Für die Unabhängigkeit, let $b_1 f(v_1) + \dots + b_r f(v_r) = 0_W$. Dann $b_1 v_1 + \dots + b_r v_r \in \ker f$, also gibt es $a_1, \dots, a_k$ mit
$$
b_1 v_1 + \dots + b_r v_r = a_1 u_1 + \dots + a_k u_k .
$$
Da $u_1, \dots, u_k, v_1, \dots, v_r$ unabhängig sind, sind alle Koeffizienten gleich Null, insbesondere $b_1 = \dots = b_r = 0$. Daher gilt $\dim \operatorname{Im} f = r = \dim V - \dim \ker f$.
:::
::::

:::richiamo{titolo="Basisergänzung"}
Wenn $\dim V = n$ und $u_1, \dots, u_k \in V$ linear unabhängig sind, mit $k < n$, dann gibt es $v_1, \dots, v_{n-k} \in V$, so dass $(u_1, \dots, u_k, v_1, \dots, v_{n-k})$ eine Basis von $V$ ist.
:::

:::teorema{#conseguenze-del-teorema-della-dimensione titolo="Auswirkungen des Dimensionstheorems"}
$f : V \to W$ linear sein, mit $\dim V = n$ und $\dim W = m$, und $A$ eine Matrix mit ihr verbunden sein.

- $f$ ist injektive, wenn und nur, wenn $\operatorname{rk} A = n$; wenn $n > m$, $f$ **nicht injektive**.
- $f$ ist hypothetisch, wenn und nur wenn $\operatorname{rk} A = m$; wenn $n < m$, $f$ **ist nicht hypothetisch**.
- Wenn $n = m$, $f$ ist injektive, wenn und nur, wenn es surjektiv, und dies geschieht, wenn und nur, wenn $\det A \neq 0$.

$\dim \ker f = 0$ entspricht $\dim \operatorname{Im} f = n$, d.h. $\operatorname{rk} A = n$; seit $\operatorname{rk} A \leq m$ ist dies bei $n > m$ unmöglich. Der zweite Punkt folgt aus dem Surjektivitätskriterium und der Ungleichung $\operatorname{rk} A \leq n$. Der dritte kombiniert die ersten beiden, da für eine Quadratmatrix der Rang maximal ist, wenn und nur, wenn die Determinante ungleich Null ist. Keine lineare Abbildung $\mathbb{R}^3 \to \mathbb{R}^2$ ist injektiv und keine lineare Abbildung $\mathbb{R}^2 \to \mathbb{R}^3$ ist kursiv.
:::

:::esempio{titolo="Die Ableitung auf Polynomen der Grade bis zu drei"}
Lass $D : \mathbb{R}_3[x] \to \mathbb{R}_3[x]$, $D(p) = p'$. Der Kern besteht aus den konstanten Polynomen, also $\dim \ker D = 1$. Das Bild ist $\mathbb{R}_2[x]$, da jedes Polynom von Grad höchstens zwei ist die Ableitung eines Polynom von Grad höchstens drei, also $\dim \operatorname{Im} D = 3$. Die Summe $1 + 3 = 4$ ist $\dim \mathbb{R}_3[x]$, wie das Theorem voraussagt. Der Endomorphismus $D$ **ist nicht injektive** und in Übereinstimmung mit der dritten Konsequenz ist er auch nicht hypojektiv.
:::

## Isomorphismen

:::definizione{#isomorfismo titolo="Isomorphismus"}
Eine lineare Anwendung $f : V \to W$ ist **isomorph**, und zwei Räume, darunter ein Isomorphismus, sagen **isomorph**. Die inverse Funktion $f^{-1} : W \to V$ ist wieder linear. Wenn $w_1 = f(v_1)$ und $w_2 = f(v_2)$ die Linearität von $f$ $f(\alpha v_1 + \beta v_2) = \alpha w_1 + \beta w_2$ ergibt, so
$$
f^{-1}(\alpha w_1 + \beta w_2) = \alpha v_1 + \beta v_2 = \alpha f^{-1}(w_1) + \beta f^{-1}(w_2) .
$$
Ein Isomorphismus sendet Basen zu Basen und Unterräumen zu Unterräumen derselben Dimension, daher werden zwei isomorphe Räume mit den gleichen Berechnungen untersucht.
:::

::::teorema{#isomorfismo-e-dimensione titolo="Isomorphe Räume und Dimensionen"}
$V$ und $W$ sollen endlich sein. $V$ und $W$ sind dann isomorph, wenn und nur wenn $\dim V = \dim W$. Die Dimension ist daher die *nur* Information, die zwei endlich-dimensionale Vektorräume unterscheidet.

:::dimostrazione
Wenn $f : V \to W$ ein Isomorphismus ist, dann $\ker f = \{0_V\}$ und $\operatorname{Im} f = W$, also durch das **Rank-Nullity-Theorem** $\dim V = 0 + \dim W$. Umgekehrt, lassen $\dim V = \dim W = n$ und $(v_1, \dots, v_n)$ eine Basis von $V$ und $(w_1, \dots, w_n)$ eine Basis von $W$ sein. Durch die Existenz und Eindeutigkeit Theorem gibt es eine lineare $f$ mit $f(v_i) = w_i$; sein Bild enthält eine Basis von $W$, so $f$ ist surjective, und durch die Folgen des Rank-Nullity-Theorem ist es auch injektiv.
:::
::::

:::esempio{#isomorfismo-delle-coordinate titolo="Der Isomorphismus der Koordinaten"}
$\mathcal{B}$ sei eine Basis von $V$, mit $\dim V = n$. Die Funktion $V \to \mathbb{R}^n$, die $v$ der Koordinatenspalte $[v]_{\mathcal{B}}$ zuordnet, ist die lineare Abbildung, die die Basis $\mathcal{B}$ zur Standardbasis sendet, und es ist ein **isomorphismus**. $\mathbb{R}_2[x]$ ist daher isomorph bis $\mathbb{R}^3$ und $M_2(\mathbb{R})$ ist isomorph bis $\mathbb{R}^4$, und Fragen nach Unabhängigkeit, Spannsätze und Basen von Polynomen oder Matrizen werden mit den Koordinaten in $\mathbb{R}^n$ beantwortet. Das Polynom $2 - x + 3x^2$ entspricht $(2, -1, 3)$, die Matrix $\begin{pmatrix} 1 & 0 \\ 4 & -2 \end{pmatrix}$ $(1, 0, 4, -2)$.
:::

:::teorema{#isomorfismi-e-determinante titolo="Isomorphismen und entscheidend"}
$f : V \to W$ mit $\dim V = \dim W = n$ linear sein und $A$ eine Matrix sein lassen, die damit verbunden ist. Dann ist $f$ ein Isomorphismus, wenn und nur wenn $\det A \neq 0$. Dies ist die dritte Folge des Rank-Nullity-Theorems: $f$ Injektivität und Surjektivität stimmen überein, und sie entsprechen $\operatorname{rk} A = n$. $f(x, y) = (x + y,\ x + 2y)$ ist die Determinante der Matrix $1 \cdot 2 - 1 \cdot 1 = 1 \neq 0$, also $f$ ist ein **isomorphismus** von $\mathbb{R}^2$.
:::

## Verkettung und Matrixprodukt

::::teorema{#composizione titolo="Zusammensetzungs-Matrix"}
$f : U \to V$ und $g : V \to W$ werden linear und $\mathcal{A}$, $\mathcal{B}$, $\mathcal{C}$ werden Basen von $U$, $V$, $W$. Dann $g \circ f : U \to W$ ist linear und
$$
M^{\mathcal{A}}_{\mathcal{C}}(g \circ f) = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f) .
$$
Das Komponieren von linearen Abbildungen entspricht **Vervielfachung der Matrizen** in der Reihenfolge, in der die Komposition geschrieben wird, so dass die Matrix der Abbildung zuerst rechts erscheint. Die Definition des Produktes der Zeile nach ist diejenige, die diese Regel wahr macht.

:::dimostrazione
Für $u_1, u_2 \in U$ und $\alpha, \beta \in \mathbb{R}$, die Linearität von $f$ und dann die von $g$ geben
$$
g(f(\alpha u_1 + \beta u_2)) = g(\alpha f(u_1) + \beta f(u_2)) = \alpha\, g(f(u_1)) + \beta\, g(f(u_2)) ,
$$
$g \circ f$ ist also linear. Anwendung des doppelten Satzes auf die Koordinaten des Bildes, für alle $u \in U$
$$
[g(f(u))]_{\mathcal{C}} = M^{\mathcal{B}}_{\mathcal{C}}(g)\, [f(u)]_{\mathcal{B}} = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f)\, [u]_{\mathcal{A}} .
$$
Wenn $u$ der $j$-te Vektor von $\mathcal{A}$ ist, ist die Spalte $[u]_{\mathcal{A}}$ der $j$-te Vektor der Standardbasis, so dass die $j$-te Spalte von $M^{\mathcal{A}}_{\mathcal{C}}(g \circ f)$ mit der $j$-ten Spalte des Produkts übereinstimmt.
:::
::::

:::esempio{titolo="Zusammensetzung der beiden Aufträge"}
$f(x, y) = (x + y,\ y)$ und $g(x, y) = (2x,\ x - y)$. Die Matrizen in Bezug auf die Standardbasis geben
$$
\begin{aligned}
M(g \circ f) &=
\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
=
\begin{pmatrix} 2 & 2 \\ 1 & 0 \end{pmatrix} , \\[8pt]
M(f \circ g) &=
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}
=
\begin{pmatrix} 3 & -1 \\ 1 & -1 \end{pmatrix} ,
\end{aligned}
$$
$(g \circ f)(x, y) = (2x + 2y,\ x)$ und $(f \circ g)(x, y) = (3x - y,\ x - y)$. Die beiden Kompositionen sind unterschiedlich, wie die beiden Matrix-Produkte, daher ist die Zusammensetzung der linearen Abbildungen **nicht pendelnd**.
:::

:::teorema{#matrice-dell-inversa titolo="Matrix der umgekehrten Anwendung"}
$f : V \to W$ sei ein Isomorphismus und $A = M^{\mathcal{B}}_{\mathcal{C}}(f)$. Dann ist $A$ invertibel und
$$
M^{\mathcal{C}}_{\mathcal{B}}(f^{-1}) = A^{-1} .
$$
Tatsächlich $f^{-1} \circ f = \operatorname{id}_V$, und die Matrix der Identität mit der gleichen Basis in der Domäne und in der Codomain ist die Identitätsmatrix; durch die Formel für die Matrix einer Zusammensetzung $M^{\mathcal{C}}_{\mathcal{B}}(f^{-1})\, A = I_n$, und in der gleichen Weise $f \circ f^{-1} = \operatorname{id}_W$ gibt $A\, M^{\mathcal{C}}_{\mathcal{B}}(f^{-1}) = I_n$. Für $f(x, y) = (x + y,\ x + 2y)$ wird
$$
\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}^{-1}
=
\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} ,
\qquad
f^{-1}(x, y) = (2x - y,\ -x + y) .
$$
:::

## Basiswechsel und ähnliche Matrizen

:::definizione{#matrice-del-cambiamento-di-base titolo="Grundwechsel-Matrix"}
$\mathcal{B}$ und $\mathcal{B}'$ sollen zwei Basen von $V$ sein. Die **change-of-basis Matrix** von $\mathcal{B}'$ bis $\mathcal{B}$ ist $P = M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V)$, die Matrix der Identität mit der Basis $\mathcal{B}'$ im Bereich und die Basis $\mathcal{B}$ in der Codomain. Seine Spalten sind die Koordinaten in Bezug auf $\mathcal{B}$ der Vektoren von $\mathcal{B}'$ und durch den Satz auf den Koordinaten des Bildes
$$
[v]_{\mathcal{B}} = P\, [v]_{\mathcal{B}'} ,
$$
$P$ verwandelt die Koordinaten in Bezug auf die neue Basis in die Koordinaten in Bezug auf die alte Basis. Die Matrix $P$ ist invertibel, mit inverse $M^{\mathcal{B}}_{\mathcal{B}'}(\operatorname{id}_V)$. $\mathbb{R}^n$, mit $\mathcal{B}$ der Standardbasis, sind die Spalten von $P$ die Vektoren von $\mathcal{B}'$.
:::

::::teorema{#formula-del-cambiamento-di-base titolo="Formel für die grundlegende Änderung"}
$f : V \to W$ linear sein, $\mathcal{B}, \mathcal{B}'$ Basen von $V$ und $\mathcal{C}, \mathcal{C}'$ Basen von $W$ sein. Einstellung $P = M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V)$ und $Q = M^{\mathcal{C}'}_{\mathcal{C}}(\operatorname{id}_W)$, wir haben
$$
M^{\mathcal{B}'}_{\mathcal{C}'}(f) = Q^{-1}\, M^{\mathcal{B}}_{\mathcal{C}}(f)\, P .
$$
Für einen Endomorphismus, der in der Domäne und in der Codomain die gleiche Basis hat, wird die Formel
$$
M^{\mathcal{B}'}_{\mathcal{B}'}(f) = P^{-1}\, M^{\mathcal{B}}_{\mathcal{B}}(f)\, P .
$$
In den Berechnungen $\mathcal{B}$ und $\mathcal{C}$ sind die Standardbasen, $P$ und $Q$ haben als Spalten die Vektoren der neuen Basen, und die Formel gibt die Matrix von $f$ in Bezug auf die neuen Basen mit zwei Produkten und ein invers.

:::dimostrazione
Wir schreiben $f = \operatorname{id}_W \circ f \circ \operatorname{id}_V$, wo $\operatorname{id}_V$ geht von $V$ mit der Basis $\mathcal{B}'$ bis $V$ mit der Basis $\mathcal{B}$, $f$ geht von $V$ mit der Basis $\mathcal{B}$ bis $W$ mit der Basis $\mathcal{C}$, und $\operatorname{id}_W$ geht von $W$ mit der Basis $\mathcal{C}$ bis $W$ mit der Basis $\mathcal{C}'$. Nach der Formel für die **Matrix einer Komposition**
$$
M^{\mathcal{B}'}_{\mathcal{C}'}(f) = M^{\mathcal{C}}_{\mathcal{C}'}(\operatorname{id}_W)\, M^{\mathcal{B}}_{\mathcal{C}}(f)\, M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V) ,
$$
und nach der Formel für die Matrix der inversen Abbildung $M^{\mathcal{C}}_{\mathcal{C}'}(\operatorname{id}_W) = \big( M^{\mathcal{C}'}_{\mathcal{C}}(\operatorname{id}_W) \big)^{-1} = Q^{-1}$.
:::
::::

:::richiamo{titolo="Zusammensetzungs-Matrix"}
Wenn $f : U \to V$ und $g : V \to W$ linear sind und $\mathcal{A}$, $\mathcal{B}$, $\mathcal{C}$ Basen von $U$, $V$, $W$, dann $M^{\mathcal{A}}_{\mathcal{C}}(g \circ f) = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f)$.
:::

:::esempio{titolo="Eine Basis, auf der die Matrix diagonal ist"}
$f$ sei der Endomorphismus von $\mathbb{R}^2$ mit Matrix $A$ in Bezug auf die Standardbasis und $\mathcal{B}' = \big( (1, 1), (2, 1) \big)$. Dann gilt
$$
A =
\begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix} ,
\qquad
P =
\begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix} ,
\qquad
P^{-1} =
\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix} ,
$$
$$
P^{-1} A P =
\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} 2 & 6 \\ 2 & 3 \end{pmatrix}
=
\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} .
$$
Das Ergebnis kann von den Vektoren der neuen Basis abgelesen werden, seit $f(1, 1) = (2, 2) = 2\,(1, 1)$ und $f(2, 1) = (6, 3) = 3\,(2, 1)$. In Bezug auf $\mathcal{B}'$ ist die Matrix **diagonal**, und die Suche nach Basen dieser Art ist das Thema des Themas über Eigenwerte und Diagonalisierung.

::grafico{vettori="0,0,6,3;0,0,2,2;0,0,2,1;0,0,1,1" etichette="3.3,1.05,f(b₂);0.75,1.55,f(b₁);1.25,0.22,b₂;0.3,0.65,b₁" segmenti="0,0,3.4,3.4;0,0,6.6,3.3" xmin=-0.5 xmax=6.9 ymin=-0.5 ymax=3.7 uguale=1 titolo="Die Vektoren $b_1 = (1, 1)$ und $b_2 = (2, 1)$ und ihre Bilder $f(b_1) = 2\,b_1$ und $f(b_2) = 3\,b_2$ bleiben jeweils auf ihrer Ursprungsgeraden"}

:::

:::definizione{#matrici-simili titolo="Ähnliche Matrizen"}
Zwei Matrizen $A, A' \in M_n(\mathbb{R})$ sind **ähnlich** wenn es eine invertierbare Matrix $P \in M_n(\mathbb{R})$ so dass $A' = P^{-1} A P$. Durch die Änderung-der-Basis-Formel, die Matrizen, die mit dem gleichen Endomorphismus in Bezug auf verschiedene Basen sind ähnlich. Umgekehrt bilden $A' = P^{-1} A P$, die Spalten von $P$ eine Basis von $\mathbb{R}^n$, in deren Zusammenhang der Endomorphismus $x \mapsto Ax$ Matrix $A'$ hat.
:::

::::teorema{#invarianti-per-similitudine titolo="Gleichförmig"}
Wenn $A, A' \in M_n(\mathbb{R})$ ähnlich sind, dann haben sie die gleiche Determinante, die gleiche Spur und den gleichen Rang. Die drei Größen sind daher nur vom Endomorphismus abhängig und werden verwendet, um zu beweisen, dass zwei Matrizen **nicht ähnlich sind**. Die Matrizen $\begin{pmatrix} 3 & 1 \\ 2 & 0 \end{pmatrix}$ und $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ haben beide Spuren $3$, aber die Determinanten sind $-2$ und $2$, daher sind sie nicht ähnlich.

:::dimostrazione
Sowohl $A' = P^{-1} A P$. Durch **Multiplikativität der Determinanten** $\det A' = \det P^{-1} \det A \det P = \det A$, seit $\det P^{-1} \det P = \det I_n = 1$. Für die Spur verwenden wir die Gleichheit $\operatorname{tr}(XY) = \operatorname{tr}(YX)$, gültig für $X, Y \in M_n(\mathbb{R})$, weil beide Spuren $\sum_{i,j} x_{ij} y_{ji}$ entsprechen; mit $X = P^{-1}$ und $Y = AP$ erhalten wir $\operatorname{tr} A' = \operatorname{tr}(A P P^{-1}) = \operatorname{tr} A$. Schließlich $A$ und $A'$ sind Matrizen des gleichen Endomorphismus $f$, so dass der Rang von beiden $\dim \operatorname{Im} f$ ist.
:::
::::

:::richiamo{titolo="Determinantenmultiplikationssatz"}
Wenn $A, B \in M_n(\mathbb{R})$, dann $\det(AB) = \det A \det B$.
:::

:::attenzione
Determinante, Spur und Rang gleich *nicht* genug für Ähnlichkeit. Die Matrizen $I_2$ und $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ haben Determinanten $1$, Trace $2$ und Rang $2$. Die einzige Matrix ähnlich $I_2$ ist $I_2$ selbst, da $P^{-1} I_2 P = I_2$ für jeden invertierbaren $P$; daher sind die beiden Matrizen **nicht ähnlich**.
:::

## Lineare Abbildungen mit Parameter

:::osservazione{#applicazioni-con-parametro titolo="Diskussion über die Parametervariable"}
Wenn die Matrix $A_k$ von $f$ von einem Parameter $k$ abhängt, basiert die Analyse auf dem Rang $A_k$.

- Wenn $A_k$ Quadrat ist, berechnen Sie $\det A_k$. Für die Werte $k$ mit $\det A_k \neq 0$ ist die Abbildung ein Isomorphismus, mit $\ker f = \{0\}$ und $\operatorname{Im} f = W$.
- Für jeden der Werte, die den Determinanten verschwinden lassen, ersetzen Sie $k$ in der Matrix und berechnen Rank, Kern und Bild wie für eine numerische Matrix.
- Wenn $A_k$ nicht quadratisch ist, reduzieren Sie es auf Zeilenstufenform halten $k$ in den Berechnungen und identifizieren Sie die Werte von $k$, für die eine Zeile verschwindet; alternativ verwenden Sie Minderjährige und die begrenzt Minderjährigen Satz.

Die Frage, ob ein Vektor $w$ zu $\operatorname{Im} f$ gehört, entspricht der Lösbarkeit des Systems $A_k x = w$, das mit dem **Rouche-Capelli-Theorem** analysiert wird (siehe Thema lineare Systeme).
:::

:::esempio{titolo="Ein Endomorphismus mit Parameter"}
$f_k$ der Endomorphismus von $\mathbb{R}^3$ mit Matrix sein
$$
A_k =
\begin{pmatrix}
1 & 2 & 0 \\
2 & k & 1 \\
0 & 1 & 1
\end{pmatrix} ,
\qquad
\det A_k = 1 \cdot (k - 1) - 2 \cdot (2 - 0) = k - 5 .
$$
Für $k \neq 5$ ist die Abbildung ein **isomorphismus**. Für $k = 5$ ergibt die Reduktion $R_2 \to R_2 - 2R_1$ die Zeile $(0, 1, 1)$, gleich dem dritten, also ist der Rang $2$. Das reduzierte System $x + 2y = 0$, $y + z = 0$ ergibt $\ker f_5 = \langle (2, -1, 1) \rangle$. Das Bild wird durch die ersten beiden Spalten, $\operatorname{Im} f_5 = \langle (1, 2, 0), (2, 5, 1) \rangle$, und die Einstellung gleich Null der Determinanten mit der Spalte $(x, y, z)$ gibt die kartesische Gleichung $2x - y + z = 0$.
:::
