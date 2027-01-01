---
titolo: "Eigenwerte, Eigenvektoren und Diagonalisierung"
sommario: "Wie man Eigenwerte und Eigenräume einer Matrix oder eines Endomorphismus bestimmt, Diagonalisierbarkeit prüft und eine Diagonalisierungsmatrix konstruiert. Anwendungen auf Matrixpotenzen und Matrizen mit Parametern."
---

## Eigenwerte und Eigenvektoren

:::definizione{#autovalore-autovettore titolo="Selbstwert und Autoveterum eines Endomorphismus"}
$V$ sei ein realer Vektorraum und $f : V \to V$ sei eine lineare Abbildung, genannt **endomorphismus** von $V$. Eine Zahl $\lambda \in \mathbb{R}$ ist ein **Selbstwert** von $f$ wenn es einen Vektor gibt $v \in V$ die zufrieden stellend ist *zusammen* die beiden Bedingungen
$$
\begin{cases}
v \neq 0 \\[4pt]
f(v) = \lambda v
\end{cases}
$$
und jeder Vektor $v$ mit diesen beiden Eigenschaften wird als **Eigenvektor** von $f$ bezeichnet, die mit dem Eigenwert $\lambda$ assoziiert sind. Ein Eigenvektor ist daher ein nichtzero Vektor, der $f$ auf ein Vielfaches von sich selbst packt, so dass die Zeile $\langle v \rangle$ in sich selbst abgebildet wird. Die Bedingung $v \neq 0$ ist in der Definition notwendig, da $f(0) = 0 = \lambda \cdot 0$ für *jede* $\lambda$; der Eigenwert kann dagegen $0$ sein, und genau das passiert, wenn $\ker f$ nichtzero Vektoren enthält.
:::

:::definizione{#autovalori-di-una-matrice titolo="Selbstwert und Autoveter einer Matrix"}
Sowohl $A \in M_n(\mathbb{R})$. Eine Zahl $\lambda \in \mathbb{R}$ ist ein Selbstwert von $A$, wenn es einen Vektor Spalte $v \in \mathbb{R}^n$ gibt, mit $v \neq 0$, so dass $Av = \lambda v$, und $v$ wird als Autoveter $A$ von $\lambda$. Dies ist die frühere Definition, die auf den Endomorphismus $v \mapsto Av$ von $\mathbb{R}^n$ angewendet wird. Um zu überprüfen, dass ein bestimmter Vektor ein Eigenvektor ist, berechnet man $Av$ und überprüft, dass er ein Vielfaches von $v$ ist; der Proportionalitätskoeffizient ist der Eigenwert.
:::

:::esempio
Es seien
$$
A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}, \qquad v = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad w = \begin{pmatrix} 1 \\ 0 \end{pmatrix} .
$$
Wegen $Av = (5, 5) = 5v$ ist $v$ ein **Eigenvektor** von $A$ zum Eigenwert $5$. Dagegen ist $Aw = (4, 2)$ *kein* Vielfaches von $w$, denn die zweite Komponente von $w$ ist null, die von $Aw$ jedoch nicht. Also ist $w$ kein Eigenvektor.

::grafico{vettori="0,0,5,5;0,0,1,1;0,0,1,0,w;0,0,4,2" etichette="1.9,2.6,Av;0.3,0.6,v;2.6,0.8,Aw" segmenti="-0.6,-0.6,5.8,5.8" xmin=-0.8 xmax=6 ymin=-0.8 ymax=6 uguale=1 titolo="$Av = 5v$ bleibt auf der Geraden von $v$ (gestrichelt). Die Richtung von $v$ ist invariant. Dagegen verlässt $Aw = (4, 2)$ die Gerade von $w$, die $x$-Achse"}

:::

## Das charakteristische Polynom

:::definizione{#polinomio-caratteristico titolo="Charakteristisches Polynom"}
Sowohl $A \in M_n(\mathbb{R})$. Das **-typische Polynom** von $A$ ist
$$
p_A(\lambda) = \det(A - \lambda I_n) ,
$$
ein Polynom von Grad $n$ in der Variable $\lambda$, mit Leitkoeffizient $(-1)^n$. Es wird durch Subtraktion $\lambda$ von jedem Eintrag der Hauptdiagonale und Berechnung der Determinanten mit den Regeln des Themas über Determinanten. Für $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ bekommen wir $p_A(\lambda) = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10$.
:::

::::teorema{#autovalori-e-polinomio-caratteristico titolo="Autowerte als Wurzeln des charakteristischen Polynoms"}
Sowohl $A \in M_n(\mathbb{R})$ als auch $\lambda_0 \in \mathbb{R}$. Dann ist $\lambda_0$ ein Eigenwert von $A$ *if und nur wenn*
$$
p_A(\lambda_0) = \det(A - \lambda_0 I_n) = 0 .
$$
Das Theorem reduziert die Suche nach Eigenwerten auf die Lösung einer **polynomischen Gleichung** des Grades $n$. Für die Matrix des vorherigen Beispiels $\lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5)$ sind die Eigenwerte $2$ und $5$. Eine Ordnungsmatrix $n$ ha *mehr als* $n$ unterschiedliche Selbstwerte, weil ein Polynom des Grades $n$ hat am meisten $n$ Wurzeln.

:::dimostrazione
Die Gleichheit $Av = \lambda_0 v$ entspricht $Av - \lambda_0 I_n v = 0$, d.h. $(A - \lambda_0 I_n)v = 0$. $\lambda_0$ ist also ein Eigenwert, wenn und nur, wenn das homogene Linearsystem $(A - \lambda_0 I_n)v = 0$ eine Lösung $v \neq 0$ hat. Da die Koeffizientenmatrix quadratisch ist, geschieht dies nach dem unten genannten Kriterium, wenn und nur wenn $\det(A - \lambda_0 I_n) = 0$.
:::
::::

:::richiamo{titolo="Homogene quadratische Systeme"}
Wenn $M \in M_n(\mathbb{R})$, das System $Mx = 0$ hat nicht Null Lösungen, wenn und nur wenn $\det M = 0$.
:::

:::osservazione{#autovalori-di-matrici-triangolari titolo="Dreiecksreifen und Entwicklung entlang einer Gerade"}
Wenn $A$ dreieckig, insbesondere diagonal ist, dann ist $A - \lambda I_n$ auch dreieckig, und seine Bestimmung ist das Produkt der Diagonaleinträge:
$$
p_A(\lambda) = (a_{11} - \lambda)(a_{22} - \lambda) \cdots (a_{nn} - \lambda) .
$$
Die Eigenwerte einer **dreieckigen Matrix** sind daher ihre diagonalen Einträge, die jeweils so oft gezählt werden, wie sie erscheinen. Für $\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ ist der einzige Eigenwert $2$, mit $p_A(\lambda) = (2 - \lambda)^2$. Wenn die Matrix nicht dreieckig ist, sondern eine Zeile oder eine Spalte hat, in der alle außerdiagonalen Einträge Null sind, ist es praktisch, $\det(A - \lambda I_n)$ durch **Laplace-Erweiterung** entlang dieser Zeile oder Spalte zu berechnen, da das Polynom dann bereits teilweise faktoriert erhält.
:::

:::teorema{#traccia-e-determinante titolo="Spur, entscheidend und Selbstwert"}
Sowohl $A \in M_n(\mathbb{R})$. Der konstante Term von $p_A$ ist $p_A(0) = \det A$ und der Koeffizient von $\lambda^{n-1}$ ist $(-1)^{n-1} \operatorname{tr} A$. Für $n = 2$ hat man daher
$$
p_A(\lambda) = \lambda^2 - (\operatorname{tr} A)\, \lambda + \det A .
$$
Wenn $p_A$ $n$ echte Wurzeln $\lambda_1, \dots, \lambda_n$ hat, mit ihrer Vielfachheit gezählt, dann
$$
\begin{aligned}
\operatorname{tr} A &= \lambda_1 + \lambda_2 + \dots + \lambda_n \\[4pt]
\det A &= \lambda_1 \lambda_2 \cdots \lambda_n .
\end{aligned}
$$
Die erste Aussage folgt durch Einstellung $\lambda = 0$ und beobachten, dass bei der Erweiterung von $\det(A - \lambda I_n)$ die Kräfte $\lambda^n$ und $\lambda^{n-1}$ nur aus dem Produkt der Diagonalen Einträge stammen; die zweite folgt durch Vergleich der Koeffizienten mit $p_A(\lambda) = (\lambda_1 - \lambda) \cdots (\lambda_n - \lambda)$. Die beiden Gleichrangigkeiten dienen als **Prüfung der Berechnungen**: für $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ hat man $\operatorname{tr} A = 7 = 2 + 5$ und $\det A = 10 = 2 \cdot 5$. Da $\det A = p_A(0)$ ist die Matrix $A$ invertibel, wenn und nur wenn $0$ *nicht* ein Eigenwert von $A$ ist.
:::

## Ähnliche Matrizen und Endomorphismen

::::teorema{#invarianza-per-similitudine titolo="Ähnliche Matrixn haben die gleiche charakteristische Polynom"}
$A, B \in M_n(\mathbb{R})$ ähnlich sein, das heißt, $B = P^{-1} A P$ für eine invertierbare Matrix $P \in M_n(\mathbb{R})$. Dann gilt
$$
p_B(\lambda) = p_A(\lambda) ,
$$
somit $A$ und $B$ Die **dieselben Eigenwerte**, mit der gleichen Vielfalt als Wurzeln, die gleiche Spur und die gleiche entscheidende. Das Theorem ermöglicht es, das charakteristische Polynom eines Endomorphismus zu definieren und ermöglicht es, schnell auszuschließen, dass zwei Matrizen ähnlich sind: Wenn sich die Spur, die Determinante oder die Eigenwerte unterscheiden, sind die Matrizen nicht ähnlich.

:::dimostrazione
Da $P^{-1} I_n P = I_n$, es ist $B - \lambda I_n = P^{-1} A P - \lambda P^{-1} I_n P = P^{-1}(A - \lambda I_n) P$. Durch **Multiplikativität der Determinanten**
$$
\det(B - \lambda I_n) = \det(P^{-1}) \det(A - \lambda I_n) \det P = \det(A - \lambda I_n) ,
$$
$\det(P^{-1}) \det P = \det(P^{-1} P) = \det I_n = 1$.
:::
::::

:::richiamo{titolo="Determinantenmultiplikationssatz"}
Wenn $A, B \in M_n(\mathbb{R})$, dann $\det(AB) = \det A \cdot \det B$.
:::

:::attenzione
Das Konversum des Theorems ist falsch: zwei Matrizen mit dem gleichen charakteristischen Polynom können *nicht* ähnlich sein. Die Matrizen $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ und $2I_2$ haben beide charakteristische Polynom $(2 - \lambda)^2$, $P^{-1}(2I_2)P = 2I_2$ für jeden invertierbaren $P$, daher ist die einzige Matrix ähnlich $2I_2$ selbst $2I_2$ und $A$ **nicht ähnlich** zu $2I_2$.
:::

:::osservazione{#autovalori-di-un-endomorfismo titolo="Eigenwerte eines Endomorphismus mit der assoziierten Matrix"}
$f : V \to V$ sei ein Endomorphismus eines Raumes der Dimension $n$, $\mathcal{B}$ sei eine Basis von $V$ und $A = M^{\mathcal{B}}_{\mathcal{B}}(f)$. Da die zugehörige Matrix die Koordinaten von $v$ auf die Koordinaten von $f(v)$ abbildet, entspricht die Gleichheit $f(v) = \lambda v$ der Gleichheit $AX = \lambda X$ zwischen den Koordinatenvektoren. Die Eigenwerte von $f$ sind daher die **Eigenwerte der zugehörigen Matrix** $A$ und die Eigenvektoren von $f$ die Vektoren, deren Koordinaten Eigenvektoren von $A$ sind. Die Änderung der Basis ergibt eine Matrix ähnlich $A$, wie im Thema auf linearen Abbildungen zu sehen, so dass die charakteristische Polynom $p_f = p_A$ nicht *nicht* hängt von der gewählten Basis. In Räumen von Polynomen oder Matrizen wählt man die bequemste Basis, zum Beispiel $\{1, x, x^2\}$ in $\mathbb{R}_2[x]$.
:::

:::esempio{titolo="Symmetrie gegenüber der Bisektorin"}
Der Endomorphismus $f(x, y) = (y, x)$ von $\mathbb{R}^2$ hat Matrix $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ in Bezug auf die Standardbasis und $p_A(\lambda) = \lambda^2 - 1$, daher sind die Eigenwerte $1$ und $-1$. Man hat $f(1, 1) = (1, 1)$ und $f(1, -1) = (-1, 1) = -(1, -1)$, so dass die Vektoren des Bisektor $y = x$ fixiert bleiben und die der Gerade $y = -x$ umgekehrte Richtung. $f$ ist in Übereinstimmung mit der Geometrie die **Reflexion** über die Gerade $y = x$.

::grafico{vettori="0,0,1.5,1.5;0,0,1.5,-1.5,w;0,0,-1.5,1.5,f(w)" etichette="0.55,0.35,u = f(u)" segmenti="-2.4,-2.4,2.4,2.4;-2.4,2.4,2.4,-2.4" xmin=-2.5 xmax=2.5 ymin=-2.2 ymax=2.2 uguale=1 titolo="Spiegelung an $y = x$. Vektoren auf der Winkelhalbierenden bleiben fest (Eigenwert $1$), Vektoren auf der Geraden $y = -x$ kehren ihre Richtung um (Eigenwert $-1$)"}

:::

## Eigenräume

:::definizione{#autospazio titolo="Eigenraum"}
$A \in M_n(\mathbb{R})$ und $\lambda$ ein Eigenwert von $A$ sein. Der **Eigenraum**, der mit $\lambda$ verbunden ist, ist
$$
V_\lambda = \{ v \in \mathbb{R}^n : Av = \lambda v \} = \ker(A - \lambda I_n) .
$$
Es ist ein Unterraum von $\mathbb{R}^n$, weil es der Kern einer Matrix ist und alle Eigenvektoren enthält, die mit $\lambda$ zusammen mit dem Nullvektor assoziiert sind. Da $\lambda$ ein Eigenwert ist, enthält $V_\lambda$ einen ungleich Null-Vektor, also $\dim V_\lambda \geq 1$. Bei einem Endomorphismus $f$ ist die Definition gleich, bei $V_\lambda = \ker(f - \lambda \operatorname{id}_V)$.
:::

:::osservazione{#calcolo-degli-autospazi titolo="Berechnung eines Selbstraums"}
Der Eigenspace $V_\lambda$ ist der Lösungssatz des homogenen Systems $(A - \lambda I_n)v = 0$. Durch das **Rouche-Capelli-Theorem** hat das System $n - \operatorname{rk}(A - \lambda I_n)$ freie Parameter, daher
$$
\dim V_\lambda = n - \operatorname{rk}(A - \lambda I_n) .
$$
In Berechnungen schreibt man $A - \lambda I_n$ mit dem numerischen Wert $\lambda$, berechnet seinen Rang, löst das System und schreibt eine Basis von $V_\lambda$. Da $\det(A - \lambda I_n) = 0$ der Rang *immer*weniger als $n$; wenn die Reduktion im Maßstab $n$ ergibt, ist der Wert von $\lambda$ verwendet**kein Selbstwert** und es gibt einen Fehler in der vorherigen Berechnung.
:::

:::esempio{titolo="Autospace einer Matrix der Ordnung 2"}
Für $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, mit Eigenwerten $2$ und $5$, hat man
$$
A - 2I_2 = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix},
\qquad
A - 5I_2 = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix} .
$$
Beide Matrizen haben Rang $1$, daher haben beide Eigenräume die Dimension $1$. Das erste System reduziert sich auf die Gleichung $2x + y = 0$, die zweite auf die Gleichung $x = y$, also
$$
V_2 = \langle (1, -2) \rangle, \qquad V_5 = \langle (1, 1) \rangle .
$$
Die beiden Eigenräume sind **Geraden durch den Ursprung**, und auf jedem von ihnen $A$ wirkt als Multiplikation durch den entsprechenden Skalar.

::grafico{f="x;-2*x" vettori="0,0,1,1,u;0,0,1,-2,w" etichette="1.85,1.3,V₅ : y = x;-2.5,2.2,V₂ : y = −2x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Die Eigenräume $V_5$ und $V_2$ von $A$ sind die von $u = (1, 1)$ bzw. $w = (1, -2)$ aufgespannten Ursprungsgeraden"}

:::

## Algebraische und geometrische Vielfachheit

:::definizione{#molteplicita titolo="Algebraische und geometrische Vielfachheit"}
$\lambda_0$ sei ein Eigenwert von $A \in M_n(\mathbb{R})$.

- Die **Algebraische Multiplikarität** $m_a(\lambda_0)$ ist die Vielfalt von $\lambda_0$ als Wurzel von $p_A$, das heißt die größte ganze $m$, die $(\lambda - \lambda_0)^m$ teilt $p_A(\lambda)$.
- Die **geometrische Vielschichtigkeit** $m_g(\lambda_0)$ ist die Dimension des Eigenraums, $m_g(\lambda_0) = \dim V_{\lambda_0} = n - \operatorname{rk}(A - \lambda_0 I_n)$.

Die erste wird die Faktorisierung des charakteristischen Polynoms abgelesen, die zweite erfordert die Berechnung eines Ranges. Diagonalisierung hängt vom Vergleich zwischen den beiden ab, wie das Diagonalisierungskriterium zeigt.
:::

::::teorema{#relazione-tra-molteplicita titolo="Verhältnis zwischen den Vielzahl"}
$\lambda_0$ sei ein Eigenwert von $A \in M_n(\mathbb{R})$. Dann gilt
$$
1 \leq m_g(\lambda_0) \leq m_a(\lambda_0) .
$$
Insbesondere, wenn $m_a(\lambda_0) = 1$ dann $m_g(\lambda_0) = 1$ ohne Notwendigkeit für Berechnungen, so muss der Rang von $A - \lambda_0 I_n$ berechnet werden *nur* für wiederholte Eigenwerte.

:::dimostrazione
Sowohl $g = m_g(\lambda_0)$. Man hat $g \geq 1$, weil $V_{\lambda_0}$ einen ungleich Null-Vektor enthält. $v_1, \dots, v_g$ sei eine Basis von $V_{\lambda_0}$; durch das **basis-Erweiterungssatz** gebe es $v_{g+1}, \dots, v_n$, so dass $v_1, \dots, v_n$ eine Basis von $\mathbb{R}^n$ sei. Die Matrix $P$, die diese Vektoren als Spalten hat, ist invertibel und erfüllt $Pe_j = v_j$, wobei $e_j$ der $j$-te Vektor der Standardbasis ist, also $P^{-1} v_j = e_j$. Für $j \leq g$ ist die $j$-te Spalte von $P^{-1}AP$
$$
P^{-1} A v_j = P^{-1}(\lambda_0 v_j) = \lambda_0 e_j ,
$$
daher
$$
P^{-1} A P = \begin{pmatrix} \lambda_0 I_g & B \\ 0 & C \end{pmatrix}
$$
mit $C \in M_{n-g}(\mathbb{R})$. Die Erweiterung $\det(P^{-1}AP - \lambda I_n)$ durch Laplace entlang der ersten Spalte und die Wiederholung der Erweiterung $g$ Mal, erhält man $(\lambda_0 - \lambda)^g \det(C - \lambda I_{n-g})$. Da $A$ und $P^{-1}AP$ ähnlich sind, haben sie das gleiche charakteristische Polynom, also $p_A(\lambda) = (\lambda_0 - \lambda)^g\, p_C(\lambda)$. Es folgt, dass $(\lambda - \lambda_0)^g$ teilt $p_A$, das heißt $m_a(\lambda_0) \geq g$.
:::
::::

:::richiamo{titolo="Abschlusstheorie auf einer Basis"}
Wenn $v_1, \dots, v_g$ linear unabhängige Vektoren eines Raumes $V$ der Dimension $n$ sind, gibt es $v_{g+1}, \dots, v_n \in V$ solcher, dass $v_1, \dots, v_n$ eine Basis von $V$ ist.
:::

:::esempio{titolo="Unterschiedliche Vielzahl"}
Für $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ gilt $p_A(\lambda) = (2 - \lambda)^2$, also $m_a(2) = 2$. Die Matrix $A - 2I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ hat Rang $1$, also $m_g(2) = 2 - 1 = 1$ und $V_2 = \langle (1, 0) \rangle$. Die Ungleichung $m_g \leq m_a$ kann also **striktiv** sein. Geometrisch $A$ senden $e_1 = (1, 0)$ in $(2, 0)$ und $e_2 = (0, 1)$ in $(1, 2)$: die Achse $x$ ist die*Einzelperson* gerade für den Ursprung in sich selbst.

::grafico{vettori="0,0,2,0,Ae₁;0,0,1,2,Ae₂;0,0,0,1,e₂" segmenti="-0.6,0,2.8,0" xmin=-0.8 xmax=3 ymin=-0.6 ymax=2.6 uguale=1 titolo="Die Matrix $A$ verdoppelt die Vektoren auf der $x$-Achse (Eigenraum $V_2$) und bildet $e_2$ auf $(1, 2)$ außerhalb seiner Geraden ab"}

:::

## Unabhängigkeit von Eigenvektoren

::::teorema{#autovettori-indipendenti titolo="Kraftkarren, die für unterschiedliche Eigenwerte bestimmt sind"}
$A \in M_n(\mathbb{R})$ und $v_1, \dots, v_k$ werden Eigenvektoren von $A$, die mit den paarweise deutlichen Eigenwerten $\lambda_1, \dots, \lambda_k$ assoziiert sind. Dann sind $v_1, \dots, v_k$ **linear unabhängig**. Das Theorem garantiert, dass Eigenvektoren aus verschiedenen Eigenräumen keine lineare Abhängigkeiten erzeugen, und es ist der Ausgangspunkt des Diagonalisierungskriteriums.

:::dimostrazione
Wir gehen mit der Induktion am $k$. Für $k = 1$ gilt die Erklärung, weil $v_1 \neq 0$. Nehmen Sie die Aussage für $k - 1$ Eigenvektoren und lassen
$$
c_1 v_1 + c_2 v_2 + \dots + c_k v_k = 0 . \qquad (1)
$$
Multiplikation (1) links mit $A$ und mit $Av_i = \lambda_i v_i$ erhält man $c_1 \lambda_1 v_1 + \dots + c_k \lambda_k v_k = 0$; von dieser Gleichheit abzuziehen (1), multipliziert mit $\lambda_k$ erhält man
$$
c_1 (\lambda_1 - \lambda_k) v_1 + \dots + c_{k-1} (\lambda_{k-1} - \lambda_k) v_{k-1} = 0 .
$$
Nach der Induktionshypothese $v_1, \dots, v_{k-1}$ sind also $c_i (\lambda_i - \lambda_k) = 0$ für $i = 1, \dots, k-1$ unabhängig. Da die Eigenwerte unterschiedlich sind, $\lambda_i - \lambda_k \neq 0$, also $c_i = 0$ für $i < k$. Die Gleichung (1) wird $c_k v_k = 0$, und seit $v_k \neq 0$ auch $c_k = 0$.
:::
::::

:::osservazione{#unione-di-basi-di-autospazi titolo="Union von Autoräum-Basisn"}
$\lambda_1, \dots, \lambda_r$ seien die unterschiedlichen Eigenwerte von $A$ und wählen eine Basis für jeden Eigenraum $V_{\lambda_i}$. Dann ist die **Union dieser Basen** eine Gruppe von linear unabhängigen Vektoren. Tatsächlich gruppiert man in einer verschwindenden Linearkombination aller dieser Vektoren die mit jedem Eigenwert verbundenen Begriffe zu einem Vektor $w_i \in V_{\lambda_i}$ und erhält $w_1 + \dots + w_r = 0$. Wenn etwa $w_i$ ungleich Null wären, wäre der nichtzero $w_i$ Eigenvektoren, die mit unterschiedlichen Eigenwerten mit Nullsumme assoziiert wären, was dem vorherigen Satz widerspricht; daher ist jeder $w_i$ Null, und da $w_i$ eine Linearkombination einer Basis von $V_{\lambda_i}$ ist, sind alle Koeffizienten gleich Null. Insbesondere die Summe der Eigenräume ist direkt und hat die Dimension $m_g(\lambda_1) + \dots + m_g(\lambda_r)$.
:::

## Diagonalisierbarkeit

:::definizione{#matrice-diagonalizzabile titolo="Matrix und dolomorpher Dilatarissierbar"}
Eine Matrix $A \in M_n(\mathbb{R})$ ist **diagonalisierbar**, wenn sie einer diagonalen Matrix ähnlich ist, d. h. wenn es $P \in M_n(\mathbb{R})$ invertiert und $D$ diagonal so ist, dass
$$
P^{-1} A P = D .
$$
Die Matrix $P$ wird als **diagonalisierende Matrix** bezeichnet. Ein Endomorphismus $f : V \to V$ ist diagonalisierbar, wenn es eine Basis von $V$ gibt, in der die mit $f$ assoziierte Matrix diagonal ist. Eine diagonale Matrix beschreibt einen Endomorphismus, der jede koordinierte Achse ohne das Mischen der Koordinaten verlängert, verkürzt oder umkickt; diagonalisieren bedeutet, Achsen mit dieser Eigenschaft zu finden.
:::

::::teorema{#base-di-autovettori titolo="Diagonalisierung und Basis von Kraftfahrern"}
Sowohl $A \in M_n(\mathbb{R})$. Dann ist $A$ diagonalisierbar, wenn und nur, wenn es eine **Basis von Eigenvektoren** von $A$ in $\mathbb{R}^n$. In diesem Fall $v_1, \dots, v_n$ ist eine solche Basis mit $Av_j = \lambda_j v_j$, die Matrix $P$ mit Säulen $v_1, \dots, v_n$ erfüllt
$$
P^{-1} A P = D = \begin{pmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{pmatrix} .
$$
Der Satz sagt, wie $P$ und $D$ gebaut werden: Die Säulen von $P$ sind Eigenvektoren und die Diagonalen von $D$ sind die entsprechenden Eigenwerte in derselben Reihenfolge.

:::dimostrazione
$P$ sei eine invertierbare Matrix mit Spalten $v_1, \dots, v_n$ und $D$ sei diagonal mit Diagonalen $d_1, \dots, d_n$. Die Gleichheit $P^{-1}AP = D$ entspricht $AP = PD$. Die $j$-te Spalte von $AP$ ist $Av_j$ und die $j$-te Spalte von $PD$ $d_j v_j$, also $AP = PD$, wenn und nur wenn $Av_j = d_j v_j$ für alle $j$. Die Spalten einer invertierbaren Matrix sind ungleich Null und bilden eine Basis von $\mathbb{R}^n$; $A$ ist also diagonalisierbar, wenn und nur, wenn es eine Basis $v_1, \dots, v_n$ mit $Av_j = d_j v_j$, also eine Basis von Eigenvektoren gibt.
:::
::::

::::teorema{#criterio-di-diagonalizzabilita titolo="Diagonalisierbarkeitskriterium"}
Sowohl $A \in M_n(\mathbb{R})$. Dann ist $A$ diagonalisierbar, wenn und nur wenn beide Bedingungen erfüllt sind
$$
\begin{cases}
p_A \text{ hat } n \text{ reelle Nullstellen, mit Vielfachheiten gezählt} \\[4pt]
m_g(\lambda) = m_a(\lambda) \text{ für jeden Eigenwert } \lambda
\end{cases}
$$
Das Kriterium wird in zwei Schritten angewendet. Ein Faktor ist das charakteristische Polynom, und wenn es nicht-reale Wurzeln gibt, ist die Matrix **nicht diagonalisierbar**; dann berechnet man für jeden Eigenwert mit $m_a \geq 2$ den Rang $A - \lambda I_n$. Einfache Eigenwerte erfordern keine Kontrollen, denn für sie $m_g = m_a = 1$.

:::dimostrazione
Angenommen $P^{-1}AP = D$ mit $D$ Diagonale mit Einträgen $d_1, \dots, d_n$. Die Matrizen $A$ und $D$ sind ähnlich, daher $p_A(\lambda) = p_D(\lambda) = (d_1 - \lambda) \cdots (d_n - \lambda)$, die $n$ echte Wurzeln hat. Bei einem Eigenwert $\lambda_0$ ist die Vielfachheit $m_a(\lambda_0)$ die Zahl der Indizes $j$ mit $d_j = \lambda_0$; die Spalten $P$ mit diesen Indizes sind Eigenvektoren, die mit $\lambda_0$ assoziiert sind und unabhängig sind, weil sie Spalten einer invertierbaren Matrix sind. $m_g(\lambda_0) \geq m_a(\lambda_0)$ und Gleichheit ergibt sich daher aus dem Verhältnis zwischen den Vielfachheiten.

Umgekehrt seien $\lambda_1, \dots, \lambda_r$ die eindeutigen Eigenwerte. Da $p_A$ $n$ echte Wurzeln hat, $m_a(\lambda_1) + \dots + m_a(\lambda_r) = n$, also durch die zweite Bedingung auch $m_g(\lambda_1) + \dots + m_g(\lambda_r) = n$. Durch die Bemerkung auf der Vereinigung der Basen der Eigenräume besteht die Vereinigung der Basen der Eigenräume aus $n$ linear unabhängigen Vektoren, so dass es eine Basis von $\mathbb{R}^n$ aus Eigenvektoren ist, und $A$ ist diagonalisierbar durch das vorherige Theorem.
:::
::::

:::teorema{#autovalori-distinti titolo="Getrennte Realzinsen"}
$A \in M_n(\mathbb{R})$ haben also $n$ paarweise deutliche echte Eigenwerte. Dann ist $A$ **diagonalisierbar**. Tatsächlich hat jeder Eigenwert $m_a = 1$, also $m_g = 1$, und beide Bedingungen des Kriteriums sind erfüllt. Die Bedingung ist *ausreichend*und nicht*notwendig*: Die Matrix $I_n$ ist diagonal und hat den einzelnen Eigenwert $1$.
:::

:::attenzione
Eine reelle Matrix mit nicht-realen Selbstwerten ist nicht diagonalisierbar auf $\mathbb{R}$. Für $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, das die Rotation durch einen rechten Winkel beschreibt, hat man $p_A(\lambda) = \lambda^2 + 1$ ohne echte Wurzeln: keine Gerade durch den Ursprung wird in sich selbst abgebildet, daher **gibt es keine Eigenvektoren** in $\mathbb{R}^2$.

::grafico{vettori="0,0,2,1,v;0,0,-1,2,Av" segmenti="-2.6,-1.3,2.6,1.3" xmin=-2.6 xmax=2.6 ymin=-1.6 ymax=2.6 uguale=1 titolo="Eine Drehung um einen rechten Winkel bildet $v = (2, 1)$ auf $Av = (-1, 2)$ ab, senkrecht zur Geraden von $v$ (gestrichelt). Dasselbe gilt für jeden Vektor außer dem Nullvektor"}

:::

:::osservazione{#matrici-simmetriche-diagonalizzabili titolo="symmetrische Matrizen"}
Jede reale **symmetrische Matrix** ist diagonalisierbar, und die diagonalisierende Matrix kann mit orthonormalen Säulen gewählt werden. Dieses Ergebnis ist das Spektraltheorem, für das wir uns auf das Thema des Skalarprodukts und des Spektraltheorems beziehen; in Übungen ermöglicht es, die Diagonalisierung einer symmetrischen Matrix ohne Rechenreihen zu behaupten.
:::

## Transformationsmatrix und Matrixpotenzen

:::osservazione{#procedura-di-diagonalizzazione titolo="Diagonalisierungsverfahren"}
Um festzustellen, ob $A \in M_n(\mathbb{R})$ diagonalisierbar ist und wenn ja, $P$ und $D$ zu finden, geht man in drei Schritten vor.

- Berechnung und Faktor $p_A(\lambda)$; wenn es nicht-reale Wurzeln hat, ist $A$ nicht diagonalisierbar.
- Für jeden Eigenwert $\lambda$ mit $m_a(\lambda) \geq 2$ berechnen $m_g(\lambda) = n - \operatorname{rk}(A - \lambda I_n)$; wenn $m_g < m_a$ für einen Eigenwert, ist die Matrix $A$ nicht diagonalisierbar.
- Wenn alle Überprüfungen übergeben werden, finden Sie eine Basis für jeden Eigenraum, arrangieren Sie die Vektoren als Spalten von $P$ und schreiben Sie die entsprechenden Eigenwerte auf die Diagonale von $D$ in derselben Reihenfolge.

Die Matrix $P$ ist *nicht* einmalig: Jeder Eigenvektor kann mit einem nichtzero skalar multipliziert werden und die Reihenfolge der Spalten kann geändert werden, vorausgesetzt, $D$ wird auf die gleiche Weise neu geordnet. Als Check ist es praktisch, die Gleichheit $AP = PD$ zu überprüfen, die das Rechnen von $P^{-1}$ vermeidet.
:::

:::esempio{titolo="Eine Matrix der Reihenfolge 3 mit einem doppelten Selbstwertwert"}
Es sei
$$
A = \begin{pmatrix} 3 & 1 & 1 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} .
$$
Die Matrix ist eine Dreiecksmatrix, also $p_A(\lambda) = (3 - \lambda)(2 - \lambda)^2$, mit $m_a(3) = 1$ und $m_a(2) = 2$. Für den doppelten Eigenwert die Matrix
$$
A - 2I_3 = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$
$1$, also $m_g(2) = 3 - 1 = 2 = m_a(2)$ und $A$ ist **diagonalisierbar**. Der Eigenraum $V_2$ ist die Ebene $x + y + z = 0$, mit Basis $(1, -1, 0)$, $(1, 0, -1)$. Für $\lambda = 3$ ergibt das System $(A - 3I_3)v = 0$ $y = 0$ und $z = 0$, also $V_3 = \langle (1, 0, 0) \rangle$. Folgende
$$
P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} .
$$
:::

:::teorema{#potenze-di-matrici-diagonalizzabili titolo="Kraft einer diagonalisierbaren Matrix"}
$A \in M_n(\mathbb{R})$ diagonal, mit $P^{-1}AP = D$ und $D$ diagonal mit den Einträgen $\lambda_1, \dots, \lambda_n$. Dann für jede ganze Zahl $k \geq 1$
$$
A^k = P D^k P^{-1},
\qquad
D^k = \begin{pmatrix} \lambda_1^k & & \\ & \ddots & \\ & & \lambda_n^k \end{pmatrix} .
$$
Tatsächlich $A = PDP^{-1}$, und im Produkt $A^k = (PDP^{-1})(PDP^{-1}) \cdots (PDP^{-1})$ jeder innere Faktor $P^{-1}P$ entspricht $I_n$, also $PD^kP^{-1}$ bleibt; die Leistung einer Diagonalmatrix wird berechnet, indem die Diagonaleinträge auf diese Leistung erhöht werden. Die Berechnung von $A^k$ für einen generischen $k$, der bei Reihen-für-Spalte-Produkten $k - 1$ Multiplikationen erfordern würde, wird somit auf **zwei Matrixprodukte** reduziert.
:::

:::esempio{titolo="Leistung einer Matrix der Ordnung 2"}
Für $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ sind die Eigenräume $V_2 = \langle (1, -2) \rangle$ und $V_5 = \langle (1, 1) \rangle$, daher
$$
P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix},
\qquad
P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix} .
$$
Das Produkt $P D^k P^{-1}$ gibt
$$
A^k = \frac{1}{3} \begin{pmatrix} 2^k + 2 \cdot 5^k & 5^k - 2^k \\ 2 \cdot 5^k - 2^{k+1} & 2^{k+1} + 5^k \end{pmatrix} .
$$
Für $k = 1$ erholt man sich $A$, und das bestätigt die Berechnung.
:::

## Matrizen mit Parameter

:::osservazione{#matrici-con-parametro titolo="Die Diagonalität der Parameterabweichung"}
Wenn $A$ von einem realen Parameter $k$ abhängt, wird Diagonalisierbarkeit durch das **diagonalisierbarkeitskriterium** und die Unterscheidung von Fällen diskutiert.

- Berechnen $p_A(\lambda)$, versuchen, es mit $k$ als Konstante behandelt zu Faktor; oft eine Laplace-Erweiterung entlang einer Zeile mit vielen Nullen sofort isoliert einen Faktor.
- Identifizieren Sie die Werte von $k$, für die einige Wurzeln nicht real sind, und für diese ist die Matrix nicht diagonalisierbar, und diejenigen, für die zwei Eigenwerte übereinstimmen.
- Für die Werte von $k$ mit realen und deutlichen Eigenwerten ist die Matrix diagonalisierbar.
- Für jeden Wert von $k$ mit einem wiederholten Eigenwert, ersetzen $k$ in die Matrix und berechnen $m_g$ über den Rang.

Selbst wenn die Eigenwerte nicht von $k$ abhängen, kann der Rang von $A - \lambda I_n$ von $k$ abhängen, und dann betrifft die Diskussion *nur* die Berechnung von $m_g$.
:::

:::esempio{titolo="Ein Parameter außerhalb der Diagonale"}
Es sei
$$
A = \begin{pmatrix} 2 & 0 & k \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \qquad k \in \mathbb{R} .
$$
Die Matrix ist eine Dreiecksmatrix, daher sind für jeden $k$ die Eigenwerte $1$, einfach und $2$ mit $m_a(2) = 2$. Es gilt
$$
A - 2I_3 = \begin{pmatrix} 0 & 0 & k \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix} .
$$
Wenn $k \neq 0$ die ersten beiden Zeilen unabhängig sind, ist der Rang $2$, $m_g(2) = 1 < 2$ und $A$ nicht diagonalisierbar. Wenn $k = 0$ der Rang $1$ ist, ist $m_g(2) = 2$ und $A$, was in diesem Fall bereits diagonal ist, diagonal. Zusammenfassend ist $A$ **diagonalisierbar, wenn und nur wenn** $k = 0$.
:::
