---
titolo: "Vektorräume, Basen und Dimension"
sommario: "Die gemeinsame Struktur von Vektoren, Matrizen und Polynomen, Beschreibung von Unterräumen durch Erzeugendensysteme oder Gleichungen, Basen, Dimension und Dimensionsformel von Grassmann für Summe und Schnitt."
---

## Vektorräume

:::definizione{#spazio-vettoriale titolo="Realer Vektorraum"}
Ein **Echter Vektorraum** ist ein Satz von $V$ mit zwei Operationen, der Summe $V \times V \to V$, $(u, v) \mapsto u + v$, und das Produkt, um $\mathbb{R} \times V \to V$, $(\lambda, v) \mapsto \lambda v$ zu skalieren, so dass für jeden $u, v, w \in V$ und alle $\lambda, \mu \in \mathbb{R}$ die folgenden Eigenschaften gelten.

- Die Zusätze sind assoziativ und komutativ: $(u + v) + w = u + (v + w)$ und $u + v = v + u$.
- Es gibt einen Nullvektor $0 \in V$ mit $v + 0 = v$ für jeden $v$.
- Jeder $v$ hat einen Zusatz inverse $-v$ mit $v + (-v) = 0$.
- Verteilung: $\lambda(u + v) = \lambda u + \lambda v$ und $(\lambda + \mu)v = \lambda v + \mu v$.
- Kompatibilität: $\lambda(\mu v) = (\lambda\mu)v$ und $1 \cdot v = v$.

Die Elemente von $V$ werden **Vektoren** genannt, und die reellen Zahlen werden Scalare genannt. Die Definition sammelt nur die Rechenregeln, die benötigt werden, um von Linearkombinationen, Basen und Dimension zu sprechen; daher hält jedes Ergebnis, das sich daraus zeigte, *simultan* für $n$-Tuples, für Matrizen und für Polynome.
:::

:::esempio{titolo="Vektorbereiche der Prüfung"}
- $\mathbb{R}^n$, mit komponentenweiser Addition und skalare Multiplikation: $(1, 2, 0) + 3\,(0, 1, 1) = (1, 5, 3)$.
- $M_{m,n}(\mathbb{R})$, die $m \times n$ Matrizen mit eingängiger Addition und skalarer Multiplikation; der Nullvektor ist die Nullmatrix.
- $\mathbb{R}_n[x]$, die Polynome mit realen Gradkoeffizienten kleiner oder gleich $n$, einschließlich des Nullpolynoms, mit den üblichen Operationen auf Polynomen.

Für $\mathbb{R}_n[x]$ wird die Bedingung auf den Grad als Ungleichung geschrieben, weil die Polynome des Grades *genau* $2$ keinen Vektorraum bilden: die Summe $(x^2 + x) + (-x^2) = x$ hat den Grad $1$.
:::

:::osservazione{#proprieta-elementari titolo="Berechnungsregeln"}
Die Axiome implizieren die Regeln $0 \cdot v = 0$, $\lambda \cdot 0 = 0$ und $(-1)\,v = -v$. Für den ersten schreiben wir $0 \cdot v = (0 + 0)\,v = 0 \cdot v + 0 \cdot v$; das Hinzufügen des Zusatzes invers von $0 \cdot v$ zu beiden Seiten ergibt $0 = 0 \cdot v$. Darüber hinaus gilt das Nullproduktgesetz: wenn $\lambda v = 0$, dann $\lambda = 0$ oder $v = 0$. Diese Regeln werden in allen nachfolgenden Berechnungen verwendet, ohne dass sie zitiert werden.
:::

## Untervektorräume

:::definizione{#sottospazio titolo="Vektor-Unterraum"}
Eine Teilmenge $W \subseteq V$ ist ein **Vektor-Unterraum** von $V$, wenn es sich um einen Vektorraum mit $V$-Operationen handelt. Jeder Raum $V$ enthält die trivialen Unterräume $\{0\}$ und $V$. In $\mathbb{R}^2$ sind die anderen Unterräume die Geraden durch den Ursprung, in $\mathbb{R}^3$ die Geraden und die Ebenen durch den Ursprung, wie die Berechnung der Dimension zeigt.
:::

::::teorema{#criterio-sottospazio titolo="Unterraumkriterium"}
$V$ sei ein Vektorraum und $W \subseteq V$. Dann ist $W$ ein Unterraum von $V$, wenn und nur, wenn die folgenden drei Bedingungen zusammen erfüllt sind:
$$
\begin{cases}
0 \in W \\[4pt]
u + v \in W \quad \text{für alle } u, v \in W \\[4pt]
\lambda u \in W \quad \text{für alle } u \in W, \ \lambda \in \mathbb{R}
\end{cases}
$$
Das Kriterium reduziert die Überprüfung der Axiome auf drei Kontrollen. Um auszuschließen, dass $W$ ein Unterraum ist, genügt ein Gegenbeispiel zu *eine* der drei Bedingungen, und die schnellste zu überprüfende ist $0 \in W$.

:::dimostrazione
Wenn $W$ ein Unterraum ist, liegen die Summe und das Skalar-Vielfache der Elemente von $W$ in $W$ per Definition, und $0 \in W$ da für jedes $u \in W$ wir $0 = 0 \cdot u \in W$ haben. Wenn die drei Bedingungen erfüllt sind, bleiben die beiden Operationen von $V$ hingegen auf $W$ operationell. Die assoziativen, komutativen, distributiven und Kompatibilitätseigenschaften halten $W$, weil sie $V$ halten; der Nullvektor liegt in $W$ durch die erste Bedingung, und der additive inverse von $u \in W$ ist $-u = (-1)\,u$, der in $W$ durch die dritte liegt. $W$ ist daher ein Vektorraum.
:::
::::

:::esempio{titolo="Ein Plan für den Ursprung"}
$W = \{ (x, y, z) \in \mathbb{R}^3 : x + y - 2z = 0 \}$. Der Nullvektor erfüllt die Gleichung. Wenn $u = (u_1, u_2, u_3)$ und $v = (v_1, v_2, v_3)$ in $W$ liegen, dann
$$
\begin{aligned}
(u_1 + v_1) + (u_2 + v_2) - 2(u_3 + v_3) &= (u_1 + u_2 - 2u_3) + (v_1 + v_2 - 2v_3) \\[6pt]
&= 0 + 0 = 0 ,
\end{aligned}
$$
$u + v \in W$; in gleicher Weise $\lambda u_1 + \lambda u_2 - 2\lambda u_3 = \lambda \cdot 0 = 0$, also $\lambda u \in W$. Nach dem **Unterraumkriterium**ist $W$**ein Unterraum** von $\mathbb{R}^3$.
:::

:::osservazione{#sottospazi-ed-equazioni titolo="Einheitliche und ungleiche Gleichungen"}
Das Argument des Beispiels gilt für jedes homogene lineare System: Der Lösungssatz von $A x = 0$, mit $A \in M_{m,n}(\mathbb{R})$, ist ein **Unterraum** von $\mathbb{R}^n$, seit $A0 = 0$, $A(u + v) = Au + Av$ und $A(\lambda u) = \lambda\, Au$. Der Lösungssatz eines Systems $A x = b$ mit $b \neq 0$ ist *nicht* ein Unterraum, da der Nullvektor ihn nicht erfüllt. In der Ebene ist die Gerade $x - 2y = 0$ ein Unterraum, während die parallele Gerade $x - 2y = -2$ den Ursprung nicht enthält.

::grafico{f="x/2;x/2+1" punti="0,0,pieno;0,1,vuoto" etichette="2.3,0.6,x − 2y = 0;-3.6,0.2,x − 2y = −2" xmin=-4 xmax=4 ymin=-2.5 ymax=3 uguale=1 titolo="Die Gerade $x - 2y = 0$ geht durch den Ursprung und ist ein Unterraum von $\mathbb{R}^2$. Die parallele Gerade $x - 2y = -2$ (gestrichelt) enthält den Nullvektor nicht"}

:::

:::attenzione
Eine Teilmenge kann den Vektor null enthalten und im Vergleich zum Produkt geschlossen werden, um ohne einen Teilraum zu klettern. Die Verbindung der beiden Achsen von $\mathbb{R}^2$, das heißt $\{ (x, y) : xy = 0 \}$, enthält $(1, 0)$ und $(0, 1)$, während ihre Summe $(1, 1)$ $xy = 0$ nicht erfüllt. Die drei Bedingungen des Kriteriums müssen *alle* überprüft werden.

::grafico{curve="t<2.6?t:(t>3.4?0:NaN),t<2.6?0:(t>3.4?t-6:NaN),-2.5,8.5" vettori="0,0,1,0,u;0,0,0,1,v;0,0,1,1,u + v" punti="1,1,vuoto" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 uguale=1 titolo="Die Menge $xy = 0$ (farbig) ist die Vereinigung der beiden Achsen. Sie enthält $u = (1, 0)$ und $v = (0, 1)$, aber nicht die Summe $u + v = (1, 1)$"}

:::

## Linearkombinationen und Erzeugendensysteme

:::definizione{#combinazione-lineare titolo="Linearkombination"}
Bei $v_1, \dots, v_k \in V$ ist eine **Linearkombination** dieser Vektoren ein Vektor der Form
$$
\lambda_1 v_1 + \lambda_2 v_2 + \dots + \lambda_k v_k , \qquad \lambda_1, \dots, \lambda_k \in \mathbb{R} .
$$
Die Zahlen $\lambda_i$ sind die Koeffizienten der Kombination. Die Bestimmung, ob $v$ eine Linearkombination von $v_1, \dots, v_k$ ist, entspricht der Feststellung, ob ein lineares System in den Unbekannten $\lambda_i$ eine Lösung hat. Zum Beispiel $(3, 5) = \lambda_1 (1, 1) + \lambda_2 (1, 2)$ entspricht dem System $\lambda_1 + \lambda_2 = 3$, $\lambda_1 + 2\lambda_2 = 5$, das die Lösung $\lambda_1 = 1$, $\lambda_2 = 2$ hat.
:::

::::teorema{#sottospazio-generato titolo="Erzeugung des Unterraums"}
$v_1, \dots, v_k \in V$ werden. Die Zeile aller ihrer Linearkombinationen
$$
\langle v_1, \dots, v_k \rangle = \{ \lambda_1 v_1 + \dots + \lambda_k v_k : \lambda_1, \dots, \lambda_k \in \mathbb{R} \}
$$
ist ein Unterraum von $V$, und es ist die **kleinerer Unterraum** enthält $v_1, \dots, v_k$. Der Unterraum, der von einem nicht-proportionalen Vektor spannt, ist die Gerade durch den Ursprung mit dieser Richtung; in $\mathbb{R}^3$ ist der Unterraum, der von zwei nicht-proportionalen Vektoren spannt, die Ebene durch den Ursprung, der sie enthält.

::grafico{f="2*x" vettori="0,0,1,2,v;0,0,-1,-2,−v" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-3.5 ymax=3.5 uguale=1 titolo="Der Unterraum $\langle v \rangle$, aufgespannt von $v = (1, 2)$, ist die Gerade $y = 2x$. Sie enthält alle Vielfachen $\lambda v$, etwa $-v = (-1, -2)$"}

:::dimostrazione
Die Kombination mit allen Koeffizienten gleich Null ergibt $0$. Die Summe zweier Kombinationen ist die Kombination mit den Koeffizienten $\lambda_i + \mu_i$ und das Produkt einer Kombination mit $c \in \mathbb{R}$ ist die Kombination mit den Koeffizienten $c\lambda_i$; daher ist nach dem **Unterraumkriterium** $\langle v_1, \dots, v_k \rangle$ ein Unterraum. Wenn $U$ ein Unterraum ist, der $v_1, \dots, v_k$ enthält, dann enthält er alle $\lambda_i v_i$ und jede Summe solcher Vektoren, weil er unter den beiden Operationen geschlossen ist; daher $\langle v_1, \dots, v_k \rangle \subseteq U$.
:::
::::

:::definizione{#sistema-di-generatori titolo="Generatorsystem"}
Die Vektoren $v_1, \dots, v_k$ **span** $V$ wenn $\langle v_1, \dots, v_k \rangle = V$, das heißt, wenn jeder Vektor von $V$ eine Linearkombination von ihnen ist. Ein Raum, der eine endliche Anzahl von Generatoren erlaubt, wird schließlich erzeugt, und alle Räume dieses Themas sind es. Zum Beispiel $(1, 1)$ und $(1, -1)$ lineare Hülle $\mathbb{R}^2$, da für jeden $(a, b)$
$$
(a, b) = \frac{a + b}{2}\,(1, 1) + \frac{a - b}{2}\,(1, -1) .
$$
Der Raum $\mathbb{R}[x]$ von *all* Polynomen wird nicht endlich erzeugt: eine endliche Anzahl von Polynomen hat einen maximalen Grad $d$, so dass ihre Kombinationen höchstens $d$ Grad haben.
:::

:::teorema{#generatori-ridondanti titolo="Löschen eines unnötigen Generators"}
$v_1, \dots, v_k \in V$ werden. Wenn $v_k$ eine Linearkombination von $v_1, \dots, v_{k-1}$ ist, dann
$$
\langle v_1, \dots, v_{k-1}, v_k \rangle = \langle v_1, \dots, v_{k-1} \rangle .
$$
Tatsächlich kann man in jeder Kombination von $v_1, \dots, v_k$ $v_k$ durch seinen Ausdruck ersetzen, und man erhält eine Kombination von $v_1, \dots, v_{k-1}$ allein. Dieses Theorem wird verwendet, um ein Spannset zu reduzieren: seit $(2, 3) = 2\,(1, 0) + 3\,(0, 1)$ haben wir $\langle (1, 0), (0, 1), (2, 3) \rangle = \langle (1, 0), (0, 1) \rangle = \mathbb{R}^2$.
:::

## Lineare Abhängigkeit und Unabhängigkeit

:::definizione{#indipendenza-lineare titolo="Linear unabhängige Unternehmen"}
Die Vektoren $v_1, \dots, v_k \in V$ sind **linear unabhängig** wenn die einzige Linearkombination, die den Nullvektor ergibt, der mit allen Koeffizienten gleich Null ist:
$$
\lambda_1 v_1 + \dots + \lambda_k v_k = 0 \quad \Longrightarrow \quad \lambda_1 = \dots = \lambda_k = 0 .
$$
Ansonsten sind sie **linear abhängig**, und eine Linearkombination gleich Null mit Koeffizienten nicht alle Null wird Abhängigkeit Beziehung genannt. Die Verifizierung besteht in der Lösung des homogenen Systems in den Unbekannten $\lambda_i$: Die Vektoren sind unabhängig, wenn die *nur* Lösung die Null ist.
:::

::::teorema{#caratterizzazione-dipendenza titolo="Abhängigkeit und Linearkombinationen"}
$v_1, \dots, v_k \in V$ mit $k \geq 2$. Die Vektoren sind linear abhängig, wenn und nur, wenn *mindestens einer* von ihnen eine Linearkombination der anderen ist. Aus dem Abhängigkeitsverhältnis $2v_1 - v_2 + 3v_3 = 0$ erhält man beispielsweise $v_2 = 2v_1 + 3v_3$.

:::dimostrazione
Wenn $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ mit einem Koeffizienten $\lambda_j \neq 0$ teilen wir durch $\lambda_j$ und erhalten
$$
v_j = -\sum_{i \neq j} \frac{\lambda_i}{\lambda_j}\, v_i ,
$$
$v_j$ ist also eine Kombination der anderen. Umgekehrt ist $v_j = \sum_{i \neq j} \mu_i v_i$, dann $\sum_{i \neq j} \mu_i v_i - v_j = 0$ eine Linearkombination gleich Null, in der der Koeffizient $v_j$ $-1 \neq 0$ entspricht, also die Vektoren abhängig sind.
:::
::::

:::osservazione{#casi-particolari-indipendenza titolo="Sonderfälle"}
- Nur ein Vektor $v$ ist unabhängig, wenn und nur $v \neq 0$.
- Zwei Vektoren sind abhängig, wenn und nur, wenn sie proportional sind.
- Eine Einheit, die den Nulltransporter enthält, ist abhängig, da $1 \cdot 0 = 0$ eine Abhängigkeitsbeziehung ist.
- Eine Teilmenge unabhängiger Luftfahrtunternehmen besteht aus unabhängigen Luftfahrtunternehmen.
:::

:::attenzione
Für drei oder mehr Vektoren ist der Vergleich mit einem Paar unumschließend. Die Vektoren $(1, 0)$, $(0, 1)$, $(1, 1)$ sind nicht proportional, aber sie sind **abhängig**, weil $(1, 1) = (1, 0) + (0, 1)$.

::grafico{vettori="0,0,1,0,u;0,0,0,1,v;0,0,1,1,w" segmenti="1,0,1,1;0,1,1,1" xmin=-0.6 xmax=1.8 ymin=-0.5 ymax=1.6 uguale=1 titolo="Der Vektor $w = (1, 1)$ ist die Diagonale des Parallelogramms mit den Seiten $u = (1, 0)$ und $v = (0, 1)$. Wegen $w = u + v$ sind die drei Vektoren linear abhängig"}

:::

::::teorema{#indipendenza-e-rango titolo="Unabhängigkeit und Rang"}
Lassen Sie $v_1, \dots, v_k \in \mathbb{R}^n$ und $A \in M_{n,k}(\mathbb{R})$ die Matrix sein, die diese Vektoren als Spalten hat. Die Vektoren sind linear unabhängig, wenn und nur wenn $\operatorname{rk} A = k$. Insbesondere sind die Vektoren für $k = n$ unabhängig, wenn und nur wenn $\det A \neq 0$. Der Rang wird mit Zeilenverkleinerung oder mit Minderjährigen berechnet, wie im Thema lineare Systeme.

:::dimostrazione
Die Gleichheit $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$ ist das homogene System $A \lambda = 0$ im unbekannten $\lambda = (\lambda_1, \dots, \lambda_k)$. Durch das **Rouche-Capelli-Theorem** sind seine Lösungen von $k - \operatorname{rk} A$ freien Parametern abhängig, so dass die einzige Lösung die Null ist, wenn und nur wenn $\operatorname{rk} A = k$. Für $k = n$ ist die Matrix quadratisch, und $\operatorname{rk} A = n$ entspricht $\det A \neq 0$.
:::
::::

:::richiamo{titolo="Rouché-Capelli-Theorem (gleichartiger Fall)"}
Sowohl $A \in M_{m,k}(\mathbb{R})$. Das System $A \lambda = 0$ ist immer lösbar und seine Lösungen sind von $k - \operatorname{rk} A$ freien Parametern abhängig.
:::

:::esempio{titolo="Drei unabhängige Luftfahrtunternehmen"}
Die Vektoren $(1, 2, 0)$, $(0, 1, 1)$, $(1, 1, 1)$ sind **unabhängig**, da die Matrix, die sie als Spalten hat, nicht Null determiniert:
$$
\begin{vmatrix}
1 & 0 & 1 \\
2 & 1 & 1 \\
0 & 1 & 1
\end{vmatrix}
= 1 \cdot (1 - 1) - 0 + 1 \cdot (2 - 0) = 2 \neq 0 .
$$
:::

::::teorema{#aggiunta-di-un-vettore titolo="Hinzufügung eines Luftfahrtunternehmens zu einer unabhängigen Einheit"}
$v_1, \dots, v_k \in V$ linear unabhängig und $v \in V$ mit $v \notin \langle v_1, \dots, v_k \rangle$. Dann sind $v_1, \dots, v_k, v$ linear unabhängig. Das Theorem erlaubt es, einen unabhängigen Satz zu einem Vektor zu einer Zeit zu erweitern, und es wird verwendet, um einen unabhängigen Satz auf eine Basis zu erweitern.

:::dimostrazione
Sowohl $\lambda_1 v_1 + \dots + \lambda_k v_k + \mu v = 0$. Wenn $\mu \neq 0$, wir hätten $v = -\dfrac{1}{\mu}(\lambda_1 v_1 + \dots + \lambda_k v_k) \in \langle v_1, \dots, v_k \rangle$, entgegen der Voraussetzung; daher $\mu = 0$. Die Beziehung wird $\lambda_1 v_1 + \dots + \lambda_k v_k = 0$, und da $v_1, \dots, v_k$ unabhängig sind, sind alle $\lambda_i$ gleich Null.
:::
::::

## Basen und Koordinaten

:::definizione{#base titolo="Induktionsanfang"}
Eine **base** von $V$ ist eine geordnete Sequenz $\mathcal{B} = (v_1, \dots, v_n)$ von $V$ Vektoren, die linear unabhängig sind und $V$ erzeugen. Die beiden Bedingungen spielen unterschiedliche Rollen: Da die Vektoren $V$ spannen, kann jeder Vektor als Kombination von ihnen geschrieben werden; da sie unabhängig sind, ist dieser Ausdruck einzigartig, wie der Satz auf der Eindeutigkeit der Koordinaten angegeben.
:::

:::osservazione{#basi-canoniche titolo="Kanonische Basen"}
- In $\mathbb{R}^n$ besteht die Standardbasis aus $e_1 = (1, 0, \dots, 0)$, $\dots$, $e_n = (0, \dots, 0, 1)$ und wir haben $(a_1, \dots, a_n) = a_1 e_1 + \dots + a_n e_n$.
- In $M_{m,n}(\mathbb{R})$ besteht die Standardbasis aus den $mn$ Matrizen $E_{ij}$ mit $1$ in Position $(i, j)$ und $0$ anderswo.
- In $\mathbb{R}_n[x]$ ist die Standardbasis $(1, x, x^2, \dots, x^n)$, bestehend aus $n + 1$ Polynomen.
:::

::::teorema{#unicita-delle-coordinate titolo="Eindeutigkeit der Koordinaten"}
$\mathcal{B} = (v_1, \dots, v_n)$ sei eine Basis von $V$. Dann kann jeder $v \in V$ in **ein und nur eine Weise** geschrieben werden als
$$
v = a_1 v_1 + \dots + a_n v_n .
$$

:::dimostrazione
Die Existenz des Ausdrucks ergibt sich aus der Tatsache, dass $v_1, \dots, v_n$ $V$ spannen. Wenn $v = a_1 v_1 + \dots + a_n v_n = b_1 v_1 + \dots + b_n v_n$, subtrahiert die beiden Ausdrücke gibt $(a_1 - b_1)\,v_1 + \dots + (a_n - b_n)\,v_n = 0$; da die Basisvektoren unabhängig sind, $a_i - b_i = 0$ für jeden $i$, so dass die beiden Ausdrücke zusammenfallen.
:::
::::

:::definizione{#coordinate titolo="Koordinaten zu einer Basis"}
Die Zahlen $a_1, \dots, a_n$ des Eindeutigkeitstheorems sind die **Koordinaten** von $v$ in Bezug auf $\mathcal{B}$ und $(a_1, \dots, a_n) \in \mathbb{R}^n$ ist der Koordinatenvektor. Die Koordinaten eines Vektors von $\mathbb{R}^n$ sind in Bezug auf die Standardbasis seine Bestandteile, und die Koordinaten von $p(x) = 3 - x + 2x^2$ in Bezug auf $(1, x, x^2)$ sind $(3, -1, 2)$. In Bezug auf eine andere Basis werden die Koordinaten durch die Lösung eines linearen Systems gefunden: mit $\mathcal{B} = \big( (1, 1), (1, -1) \big)$ haben wir $(5, 1) = 3\,(1, 1) + 2\,(1, -1)$, so dass die Koordinaten von $(5, 1)$ $(3, 2)$ sind.

::grafico{vettori="0,0,3,3,3b₁;3,3,5,1,2b₂;0,0,5,1,v;0,0,1,1,b₁;0,0,1,-1,b₂" segmenti="0,0,2,-2;2,-2,5,1" xmin=-0.8 xmax=5.8 ymin=-2.6 ymax=3.6 uguale=1 titolo="Bezüglich der Basis $b_1 = (1, 1)$, $b_2 = (1, -1)$ lässt sich der Vektor $v = (5, 1)$ als $3b_1 + 2b_2$ schreiben. Seine Koordinaten sind $(3, 2)$"}

:::

:::osservazione{#calcoli-in-coordinate titolo="Koordinatenberechnungen"}
Sobald eine Basis von $V$ fixiert ist, bleibt die Überführung von Vektoren zu Koordinaten die Summen, die Skalar-Multiples und Linearkombinationen erhalten. Daher sind Vektoren von $V$ unabhängig, wenn und nur wenn ihre Koordinatenvektoren in $\mathbb{R}^n$ sind, und dasselbe gilt für Generatoren. In Berechnungen mit Polynomen oder Matrizen geht man daher in Koordinaten über, was die Standardbasis betrifft und wendet die Methoden von $\mathbb{R}^n$ an: Die Polynome $1 + x$, $x - x^2$, $1 + 2x + x^2$ entsprechen den Vektoren $(1, 1, 0)$, $(0, 1, -1)$, $(1, 2, 1)$, die unabhängig sind, weil die Determinante der Matrix, die sie als Spalten hat, $2$ entspricht. Diese Korrespondenz ist ein Isomorphismus, eine Vorstellung, für die wir uns auf das Thema auf linearen Abbildungen beziehen.
:::

## Dimension

::::teorema{#lemma-di-steinitz titolo="Steinitz-Lemm"}
$V$ wird durch $w_1, \dots, w_n$ überspannt. Dann hat jeder Satz von linear unabhängigen Vektoren von $V$ *zumeist* $n$ Elemente. Zum Beispiel $\mathbb{R}^3$ wird von den drei Standardbasisvektoren spannt, so dass vier Vektoren von $\mathbb{R}^3$ immer abhängig sind.

:::dimostrazione
$v_1, \dots, v_m \in V$ mit $m > n$; wir zeigen, dass sie abhängig sind. Da der $w_i$ lineare Hülle $V$ kann jeder $v_j$ geschrieben werden $v_j = \sum_{i=1}^{n} a_{ij} w_i$. Das homogene System
$$
\sum_{j=1}^{m} a_{ij}\, x_j = 0 , \qquad i = 1, \dots, n ,
$$
hat $n$ Gleichungen und $m > n$ Unbekannte, also hat es eine nicht Null-Lösung $(x_1, \dots, x_m)$. Für diese Lösung
$$
\begin{aligned}
\sum_{j=1}^{m} x_j v_j &= \sum_{j=1}^{m} x_j \sum_{i=1}^{n} a_{ij} w_i \\[6pt]
&= \sum_{i=1}^{n} \Big( \sum_{j=1}^{m} a_{ij} x_j \Big) w_i = 0 ,
\end{aligned}
$$
$v_1, \dots, v_m$ sind daher linear abhängig.
:::
::::

:::richiamo{titolo="Homogene Systeme mit mehr als unbekannten als Gleichungen"}
Ein homogenes lineares System von $n$ Gleichungen in $m > n$ Unbekannten hat keine Lösungen, da der Rang bei $n$ liegt und die Lösungen von mindestens $m - n \geq 1$ freien Parametern abhängen.
:::

::::teorema{#invarianza-della-dimensione titolo="Unveränderte Anzahl der Elemente einer Basis"}
Lassen Sie $V \neq \{0\}$ endlich erzeugt werden. Dann $V$ hat eine Basis, und jede zwei Basen von $V$ haben die **selbe Anzahl von Elementen**. Die Existenz einer Basis folgt aus dem Satz bei der Extraktion einer Basis, die auf eine endliche Spannmenge angewendet wird.

:::dimostrazione
$(v_1, \dots, v_n)$ und $(w_1, \dots, w_m)$ sollen zwei Basen von $V$ sein. Die $w_j$ sind unabhängig und die $v_i$ lineare Hülle $V$, also durch die **Steinitz lemma** $m \leq n$. Die Rollenwechsel der beiden Basen ergibt $n \leq m$, also $m = n$.
:::
::::

:::definizione{#dimensione titolo="Dimension"}
Die **Dimension** von $V$, angegeben mit $\dim V$, ist die Anzahl der Elemente einer beliebigen Basis; nach Vereinbarung $\dim \{0\} = 0$. Von den Standardbasis erhalten wir
$$
\dim \mathbb{R}^n = n , \qquad \dim M_{m,n}(\mathbb{R}) = mn , \qquad \dim \mathbb{R}_n[x] = n + 1 .
$$
Die Dimension ist die Anzahl der freien Parameter, die benötigt werden, um einen Vektor des Raumes zu beschreiben: eine Gerade durch den Ursprung hat die Dimension $1$, eine Ebene durch die Ursprungsdimension $2$.
:::

::::teorema{#conseguenze-della-dimensione titolo="Auswirkungen der Größe"}
Sowohl $\dim V = n$. Dann:

- mehr als $n$ Vektoren von $V$ sind linear abhängig;
- weniger als $n$ Vektoren von $V$ nicht $V$ spannen;
- $n$ linear unabhängige Vektoren bilden eine Basis von $V$;
- $n$ Vektoren, die $V$ spannen, bilden eine Basis von $V$.

Die letzten beiden Eigenschaften reduzieren die Kontrollen: um zu überprüfen, dass $n$ Vektoren eines Raumes von Dimension $n$ eine Basis bilden, genügt es, *nur eine* der beiden Bedingungen zu überprüfen, in der Regel Unabhängigkeit durch die Determinanten.

:::dimostrazione
Die ersten beiden Eigenschaften folgen dem **Steinitz lemma**, das auf einer Basis von $V$ angewendet wird, die aus $n$ Vektoren besteht, die einen unabhängigen Spannsatz bilden. $v_1, \dots, v_n$ unabhängig sein: wenn sie nicht $V$ spannen, würde es $v \notin \langle v_1, \dots, v_n \rangle$ geben und, durch das Theorem beim Hinzufügen eines Vektors, $v_1, \dots, v_n, v$ wären $n + 1$ unabhängige Vektoren, im Gegensatz zu der ersten Eigenschaft. Nun lassen $v_1, \dots, v_n$ Generatoren sein: Wenn sie abhängig wären, wäre einer von ihnen eine Kombination der anderen und, sie zu entfernen, würde $V$ von $n - 1$ Vektoren überspannt werden, im Gegensatz zur zweiten Eigenschaft.
:::
::::

:::richiamo{titolo="Hinzufügung eines Luftfahrtunternehmens zu einer unabhängigen Einheit"}
Wenn $v_1, \dots, v_k$ linear unabhängig und $v \notin \langle v_1, \dots, v_k \rangle$ sind, dann sind $v_1, \dots, v_k, v$ linear unabhängig.
:::

:::teorema{#dimensione-di-un-sottospazio titolo="Größe eines Unterraums"}
$\dim V = n$ und $W$ ein Unterraum von $V$ sein. Dann $\dim W \leq n$ und $\dim W = n$ wenn und nur wenn $W = V$. Tatsächlich hat jeder Satz von unabhängigen Vektoren von $W$ durch das Steinitz-Lemma höchstens $n$ Elemente. Wenn $W \neq \{0\}$, wählen wir einen unabhängigen Satz $w_1, \dots, w_m$ von $W$ mit $m$ maximal; jeder $w \in W$ gehört zu $\langle w_1, \dots, w_m \rangle$, da sonst, durch das Theorem beim Hinzufügen eines Vektors, $w_1, \dots, w_m, w$ $m + 1$ unabhängige Vektoren von $W$ sein würde. $(w_1, \dots, w_m)$ ist somit eine Basis von $W$ und $\dim W = m \leq n$. Wenn $m = n$ durch die Folgen der Dimension $w_1, \dots, w_n$ eine Basis von $V$ bildet, also $W = V$. Das Theorem wird verwendet, um Gleichheiten zwischen Unterräumen zu beweisen: wenn $U \subseteq W$ und $\dim U = \dim W$, dann $U = W$.
:::

## Basisauswahl und Basisergänzung

::::teorema{#estrazione-di-una-base titolo="Basisauswahl"}
$v_1, \dots, v_k$ werden Generatoren von $V \neq \{0\}$. Dann kann eine Basis von $V$ unter ihnen gewählt werden. Insbesondere $\dim \langle v_1, \dots, v_k \rangle$ ist die maximale Anzahl unabhängiger Vektoren unter $v_1, \dots, v_k$.

:::dimostrazione
Wenn $v_1, \dots, v_k$ unabhängig sind, bilden sie bereits eine Basis. Ansonsten ist durch den Satz auf Abhängigkeit und Linearkombinationen eine von ihnen eine Kombination der anderen, und durch das **-Theorem auf das Entfernen eines redundanten Generators** die restlichen noch $V$. Die Prozedur wird wiederholt, bis die restlichen Vektoren unabhängig sind. Bei jedem Schritt nimmt die Zahl der Luftfahrtunternehmen um einen ab, und nur ein nicht null Luftfahrtunternehmen ist unabhängig, so dass das Verfahren mit einer Basis von $V$ endet.
:::
::::

::::teorema{#completamento-a-base titolo="Basisergänzung"}
$\dim V = n$ und $v_1, \dots, v_k \in V$ linear unabhängig, mit $k < n$. Dann gibt es $v_{k+1}, \dots, v_n \in V$, so dass $(v_1, \dots, v_n)$ eine Basis von $V$ ist. Die hinzugefügten Vektoren können unter denen jeder festen Basis von $V$, zum Beispiel der Standardbasis gewählt werden.

:::dimostrazione
$(e_1, \dots, e_n)$ sei eine Basis von $V$. Da $k < n$, durch die Folgen der Dimension, die Vektoren $v_1, \dots, v_k$ nicht $V$ spannen. Wenn alle $e_j$ zu $\langle v_1, \dots, v_k \rangle$ gehörten, würde dieser Unterraum jede Kombination von ihnen enthalten und $V$ entsprechen; daher gibt es einen $e_j \notin \langle v_1, \dots, v_k \rangle$, und durch das **Theorem beim Hinzufügen eines Vektors** sind die Vektoren $v_1, \dots, v_k, e_j$ unabhängig. Der Schritt wird wiederholt, bis es $n$ unabhängige Vektoren gibt, die durch die Folgen der Dimension eine Basis von $V$ bilden.
:::
::::

:::osservazione{#metodo-della-riduzione-a-scala titolo="Die Methode mit der Reduktion auf Maßstab"}
In $\mathbb{R}^n$ oder in Koordinaten werden Extraktion und Verlängerung mit Zeilenreduktion durchgeführt.

- **Extraktion**: Die Generatoren als *Spalten* einer Matrix $A$ schreiben und $A$ auf Zeilenstufenform-Form reduzieren. Die Spalten von $A$, die den Drehsäulen entsprechen, bilden eine Basis von $\langle v_1, \dots, v_k \rangle$ und $\dim \langle v_1, \dots, v_k \rangle = \operatorname{rk} A$. Die Methode ist korrekt, weil elementare Zeilenoperationen die Lösungen von $A x = 0$, d.h. die linearen Beziehungen zwischen den Spalten nicht ändern.
- **Extension**: Schreiben Sie die unabhängigen Vektoren als *Zeilen* und reduzieren Sie auf Zeilenstufenform-Form, dann fügen Sie die Standardbasis-Vektoren $e_j$ entsprechend den Spalten ohne einen Pivot. Zeilenoperationen ändern nicht den Unterraum, der von den Zeilen spannt, und die echelon-Zeilen zusammen mit den hinzugefügten Vektoren haben einen Pivot in jeder Spalte, so dass sie $n$ unabhängige Vektoren bilden und $\mathbb{R}^n$ spannen. Da die Echelon-Zeilen den gleichen Unterraum wie die ursprünglichen Vektoren umfassen, sind die ursprünglichen Vektoren zusammen mit den hinzugefügten ebenfalls $\mathbb{R}^n$, und durch die Folgen der Dimension bilden sie eine Basis dafür.
:::

:::esempio{titolo="Extraktion mit Reduktion im Maßstab"}
Generatoren $v_1 = (1, 2, 1)$, $v_2 = (2, 4, 2)$, $v_3 = (0, 1, 1)$, $v_4 = (1, 3, 2)$, geschrieben als Spalten:
$$
\begin{pmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
1 & 2 & 1 & 2
\end{pmatrix}
\xrightarrow{\substack{R_2 \to R_2 - 2R_1 \\ R_3 \to R_3 - R_1}}
\begin{pmatrix}
1 & 2 & 0 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 1 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - R_2}
\begin{pmatrix}
1 & 2 & 0 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0
\end{pmatrix}
$$
Die Pivotelemente sind in den Spalten $1$ und $3$, also ist $(v_1, v_3)$ eine **Basis** des überspannten Unterraums, der die Dimension $2$ hat. Die Säulen ohne Pivotelement geben die Beziehungen $v_2 = 2v_1$ und $v_4 = v_1 + v_3$.
:::

:::attenzione
Die Basis wird in den Spalten der *originalen* Matrix verwendet. Die Spalten der Matrix im Allgemeinen gehören nicht zum Unterraum: für $\langle (1, 2) \rangle$ ergibt die Reduktion von $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$, und $(1, 0)$ ist nicht mehrfach von $(1, 2)$.

::grafico{f="2*x" vettori="0,0,1,2,v;0,0,1,0,e₁" xmin=-2 xmax=2.5 ymin=-2.5 ymax=3 uguale=1 titolo="Der Unterraum $\langle (1, 2) \rangle$ ist die Gerade $y = 2x$ durch $v = (1, 2)$. Der aus der Zeilenstufenform gewonnene Vektor $e_1 = (1, 0)$ liegt nicht auf der Geraden"}

:::

## Parameterform und kartesische Form

:::definizione{#forma-parametrica titolo="Parameterform"}
Ein Unterraum $W = \langle w_1, \dots, w_k \rangle$ von $\mathbb{R}^n$ wird in **Parameterform** durch Gleichheit $x = t_1 w_1 + \dots + t_k w_k$, mit $t_1, \dots, t_k \in \mathbb{R}$. Sind die Generatoren unabhängig, ist die Anzahl der Parameter $\dim W$. $\{ (s + t, s, t) : s, t \in \mathbb{R} \} = \langle (1, 1, 0), (1, 0, 1) \rangle$ ist zum Beispiel eine Ebene von $\mathbb{R}^3$.
:::

:::definizione{#forma-cartesiana titolo="Kartesische Form"}
Ein Teilraum $W$ von $\mathbb{R}^n$ wird als **cartesische Form** als die Gesamtheit der Lösungen eines homogenen Systems $A x = 0$, mit $A \in M_{m,n}(\mathbb{R})$ beschrieben. Vom Satz von Rouché-Capelli
$$
\dim W = n - \operatorname{rk} A ,
$$
Die Gleichungen sind unabhängig, ihre Zahl ist $n - \dim W$: eine Ebene von $\mathbb{R}^3$ hat eine Gleichung, eine Gerade von $\mathbb{R}^3$ hat zwei, ein Unterraum der Dimension $3$ in $\mathbb{R}^4$ hat eine.
:::

:::osservazione{#da-cartesiana-a-parametrica titolo="Von der kartesischen bis zur parametrischen Form"}
Lösen Sie das System, drücken Sie die abhängigen Variablen in Bezug auf die freien aus und faktorieren Sie die freien Variablen: die Vektoren ihrer Koeffizienten bilden eine Basis von $W$. Für
$$
W :
\begin{cases}
x + y - z = 0 \\[4pt]
y + 2z = 0
\end{cases}
$$
Die zweite Gleichung ergibt $y = -2z$ und die erste $x = z - y = 3z$, also $(x, y, z) = z\,(3, -2, 1)$ und $W = \langle (3, -2, 1) \rangle$, der Dimension $3 - 2 = 1$.
:::

:::osservazione{#da-parametrica-a-cartesiana titolo="Von der parametrischen bis zur kartesischen Form"}
Lassen Sie $W = \langle w_1, \dots, w_k \rangle$ mit unabhängigen Generatoren. Ein Luftfahrtunternehmen $x$ gehört zu $W$, wenn und nur wenn $w_1, \dots, w_k, x$ abhängig sind, d. h. wenn und nur wenn
$$
\operatorname{rk} \begin{pmatrix} w_1 & \cdots & w_k & x \end{pmatrix} = k .
$$
Reduzieren Sie auf Zeile echelon bilden die Matrix mit Spalten $w_1, \dots, w_k, x$: die Zeilen, die in den ersten $k$ Spalten verschwinden, geben, in der letzten Spalte, die $n - k$ kartesischen Gleichungen. Wenn $k = n - 1$ die Bedingung ist das Verschwinden einer Determinanten. Für $W = \langle (1, 0, 2), (0, 1, -1) \rangle$ wird
$$
\begin{vmatrix}
1 & 0 & x \\
0 & 1 & y \\
2 & -1 & z
\end{vmatrix}
= -2x + y + z = 0 ,
$$
$W : 2x - y - z = 0$. Die Prüfung besteht darin, die Generatoren in die gefundene Gleichung zu ersetzen: $2 - 0 - 2 = 0$ und $0 - 1 + 1 = 0$.
:::

## Schnitt, Summe und Grassmannsche Dimensionsformel

:::teorema{#intersezione-di-sottospazi titolo="Unterraum-Unterteilung"}
$U$ und $W$ sind Unterräume von $V$. Dann ist $U \cap W$ ein Unterraum von $V$. Tatsächlich liegt der Nullvektor in beiden, und Summen und Vielfache der gemeinsamen Vektoren bleiben in beiden, so dass das Unterraumkriterium gilt. Wenn $U$ und $W$ in kartesischer Form sind, werden die Gleichungen von $U \cap W$ durch die Kombination der Gleichungen von $U$ und die von $W$ in einem System erhalten.
:::

:::attenzione
Die Vereinigung von zwei Unterräumen ist im Allgemeinen *nicht* ein Unterraum. Die Geraden $\langle (1, 1) \rangle$ und $\langle (1, -1) \rangle$ von $\mathbb{R}^2$ sind Unterräume, während ihre Vereinigung nicht die Summe $(1, 1) + (1, -1) = (2, 0)$ enthält.
:::

:::definizione{#somma-di-sottospazi titolo="Summe von Unterräumen"}
$U$ und $W$ sind Unterräume von $V$. Ihre **Summe** ist
$$
U + W = \{ u + w : u \in U, \ w \in W \} .
$$
Es ist der kleinste Unterraum, der $U \cup W$ enthält. Wenn $U = \langle u_1, \dots, u_r \rangle$ und $W = \langle w_1, \dots, w_s \rangle$, dann $U + W = \langle u_1, \dots, u_r, w_1, \dots, w_s \rangle$, so wird eine Basis der Summe aus der Vereinigung der beiden Basen extrahiert.
:::

::::teorema{#formula-di-grassmann titolo="Grassmannsche Dimensionsformel"}
$U$ und $W$ seien Unterräume eines endlichen Raumes $V$. Dann gilt
$$
\dim (U + W) = \dim U + \dim W - \dim (U \cap W) .
$$
Die Formel erlaubt es, eine der vier Dimensionen zu berechnen, die die anderen drei kennen, und es bietet eine Überprüfung der Berechnungen. Zwei verschiedene Ebenen durch den Ursprung in $\mathbb{R}^3$ haben Summe $\mathbb{R}^3$, so $\dim (U \cap W) = 2 + 2 - 3 = 1$, das heißt, sie schneiden in einer Gerade.

:::dimostrazione
$(z_1, \dots, z_r)$ sei eine Basis von $U \cap W$. Durch den **Verlängerungssatz** wird er auf eine Basis $(z_1, \dots, z_r, u_1, \dots, u_s)$ von $U$ und auf eine Basis $(z_1, \dots, z_r, w_1, \dots, w_t)$ von $W$, also $\dim U = r + s$ und $\dim W = r + t$ ausgedehnt. Wir zeigen, dass $\mathcal{B} = (z_1, \dots, z_r, u_1, \dots, u_s, w_1, \dots, w_t)$ eine Basis von $U + W$ ist. Die Vektoren von $\mathcal{B}$ spannen $U + W$, da sie eine Basis von $U$ und eine Basis von $W$ enthalten. Für die Unabhängigkeit, lassen Sie
$$
\sum_i a_i z_i + \sum_j b_j u_j + \sum_l c_l w_l = 0 .
$$
Der Vektor $w = \sum_l c_l w_l$ liegt in $W$ und ist gleich $-\sum_i a_i z_i - \sum_j b_j u_j$, der in $U$ liegt; daher $w \in U \cap W$ und es kann $w = \sum_i d_i z_i$ geschrieben werden. Von $\sum_i d_i z_i - \sum_l c_l w_l = 0$ und der Unabhängigkeit der Basis von $W$ ergibt sich, dass alle $c_l$ Null sind. Die anfängliche Beziehung wird $\sum_i a_i z_i + \sum_j b_j u_j = 0$, und von der Unabhängigkeit der Basis von $U$ folgt, dass die $a_i$ und $b_j$ sind gleich Null. Daher gilt
$$
\dim (U + W) = r + s + t = (r + s) + (r + t) - r .
$$
:::
::::

:::richiamo{titolo="Basisergänzung"}
Wenn $\dim V = n$ und $v_1, \dots, v_k \in V$ linear unabhängig sind mit $k < n$, gibt es $v_{k+1}, \dots, v_n$, so dass $(v_1, \dots, v_n)$ eine Basis von $V$ ist.
:::

:::osservazione{#calcolo-di-somma-e-intersezione titolo="Berechnung von Summe und Schnittwert"}
- **Somma**: Die Basen von $U$ und $W$ werden zusammengeführt und eine Basis mit der Skalenreduktion gezogen; $\dim (U + W)$ ist der Rang der Matrix, die alle Generatoren als Säulen hat.
- **Intersektion** mit beiden Unterräumen in kartesischer Form: Verbinde alle Gleichungen zu einem System.
- **Intersektion** mit $U$ in kartesischer Form und $W = \langle w_1, \dots, w_s \rangle$: Ersetzen Sie den generischen Vektor $t_1 w_1 + \dots + t_s w_s$ in die Gleichungen $U$ und leiten Sie die Bedingungen auf die Parameter ab.

Die gefundenen Dimensionen müssen Grassmanns Formel erfüllen. Für $U : x - z = 0$ und $W : y + z = 0$ in $\mathbb{R}^3$, das System der beiden Gleichungen gibt $x = z$, $y = -z$, so $U \cap W = \langle (1, -1, 1) \rangle$, und $\dim (U + W) = 2 + 2 - 1 = 3$, das ist $U + W = \mathbb{R}^3$.
:::

## Direkte Summe

:::definizione{#somma-diretta titolo="Direkte Summe"}
Die Summe von zwei Unterräumen $U$ und $W$ ist **direkt** wenn $U \cap W = \{0\}$, und in diesem Fall schreibt man $U \oplus W$. Wenn darüber hinaus $U \oplus W = V$, die beiden Unterräume werden **komplementär** in $V$ genannt. Nach Grassmanns Formel ist die Summe direkt, wenn und nur, wenn $\dim (U + W) = \dim U + \dim W$.
:::

::::teorema{#caratterizzazione-somma-diretta titolo="Eindeutigkeit der Zersetzung"}
$U$ und $W$ sind Unterräume von $V$. Die Summe $U + W$ ist direkt, wenn und nur, wenn jeder Vektor von $U + W$ in **nur eine Weise** als $u + w$ mit $u \in U$ und $w \in W$ geschrieben werden kann. In einer direkten Summe hat jeder Vektor daher zwei eindeutig bestimmte Komponenten, eine in $U$ und eine in $W$.

::grafico{f="x/2;-x" vettori="0,0,2,1,u;0,0,-1,1,w;0,0,1,2,v" segmenti="2,1,1,2;-1,1,1,2" xmin=-2.5 xmax=3 ymin=-1.5 ymax=2.6 uguale=1 titolo="$\mathbb{R}^2 = U \oplus W$ mit $U = \langle (2, 1) \rangle$ und $W = \langle (-1, 1) \rangle$ (gestrichelt). Der Vektor $v = (1, 2)$ lässt sich eindeutig als $u + w$ mit $u = (2, 1)$ und $w = (-1, 1)$ zerlegen"}

:::dimostrazione
$U \cap W = \{0\}$ und $u + w = u' + w'$ mit $u, u' \in U$ und $w, w' \in W$. Dann $u - u' = w' - w$; die linke Seite liegt in $U$, die rechte in $W$, also liegen beide in $U \cap W = \{0\}$, also $u = u'$ und $w = w'$. Wenn die Zersetzung einzigartig ist und $v \in U \cap W$, sind die Schriften $v = v + 0$ und $v = 0 + v$ zwei Dekompositionen von $v$, dann sind sie identisch und $v = 0$.
:::
::::

:::osservazione{#criterio-dei-supplementari titolo="Kriterium für zusätzliche Unterräume"}
Sowohl $\dim V = n$. Dann $V = U \oplus W$, wenn und nur wenn die folgenden Bedingungen gleichzeitig erfüllt sind
$$
\begin{cases}
U \cap W = \{0\} \\[4pt]
\dim U + \dim W = n
\end{cases}
$$
und dies entspricht der Aussage, dass die Vereinigung einer Basis von $U$ und einer Basis von $W$ eine Basis von $V$ ist. Tatsächlich geben die beiden Bedingungen nach Grassmanns Formel $\dim (U + W) = n$ und durch das Theorem über die Dimension eines Unterraums $U + W = V$ an. In $\mathbb{R}^3$ sind die Ebene $U : x + y + z = 0$ und die Gerade $W = \langle (1, 1, 1) \rangle$ **komplementär**, da $(1, 1, 1)$ die Gleichung von $U$ und $2 + 1 = 3$ nicht erfüllt. Die Ergänzung ist *nicht* einzigartig: $\langle (1, 0, 0) \rangle$ ist auch eine Ergänzung von $U$.
:::

:::esempio{titolo="symmetrische und antisymmetrische Matrizen"}
$M_n(\mathbb{R})$ lassen $S$ der Unterraum der symmetrischen Matrizen ($A^T = A$) und $K$ der der skew-symmetrischen Matrizen ($A^T = -A$) sein. Jede Matrix zersetzt sich wie
$$
A = \frac{A + A^T}{2} + \frac{A - A^T}{2} ,
$$
mit dem ersten summand in $S$ und dem zweiten in $K$, also $S + K = M_n(\mathbb{R})$. Wenn $A \in S \cap K$, dann $A = A^T = -A$, dann $A = 0$. $M_n(\mathbb{R}) = S \oplus K$; für $n = 2$ sind die Dimensionen $\dim S = 3$ und $\dim K = 1$, mit Summe $4 = \dim M_2(\mathbb{R})$.
:::
