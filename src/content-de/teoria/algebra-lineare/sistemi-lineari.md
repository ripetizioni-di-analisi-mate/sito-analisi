---
titolo: "Lineare Gleichungssysteme und Rang"
sommario: "Lineare Gleichungssysteme in Matrixform, Rangberechnung, Lösbarkeit und Anzahl der Lösungen, Gauß-Verfahren, Cramersche Regel und Fallunterscheidung bei Systemen mit einem Parameter."
---

## Lineare Gleichungssysteme und Matrixschreibweise

:::definizione{#sistema-lineare titolo="Lineares Gleichungssystem"}
Ein **lineares System** von $m$ Gleichungen in $n$ inkognit $x_1, \dots, x_n$ ist eine Zeile von Gleichungen, die gleichzeitig erfüllt werden müssen
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1 \\[4pt]
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2 \\[4pt]
\quad \vdots \\[4pt]
a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m
\end{cases}
$$
mit Koeffizienten $a_{ij} \in \mathbb{R}$ und konstanten Begriffen $b_i \in \mathbb{R}$. Eine **Lösung** ist eine $n$-Upla $(x_1, \dots, x_n) \in \mathbb{R}^n$ die zufrieden stellend ist *alle* rz $m$ Gleichungen und das System zu lösen bedeutet, die Gesamtheit aller Lösungen zu bestimmen. Die Gleichungen sind linear, weil die Unbekannten nur in erster Gerade erscheinen und nicht zusammen multipliziert werden.
:::

:::definizione{#sistema-compatibile titolo="System kompatibel und mit dem Gemeinsamen Markt unvereinbar"}
Ein lineares System heißt es

- **kompatibel** wenn er zugibt *mindestens eine* Lösung, die nicht mit dem Gemeinsamen Markt vereinbar ist, wenn sie dies nicht zulässt;
- **Einzig lösbar**, wenn es mit genau einer Lösung übereinstimmt; es hat nicht-einzige Lösungen, wenn es mit mehr als einer Lösung übereinstimmt.

Das System, das $x + y = 1$ und $x + y = 3$ bilden, ist inkonsequent, da die gleiche Menge $x + y$ nicht $1$ und $3$ gleich sein kann. Ein unbestimmtes System hat immer unendliche Lösungen, wie es im Rouché-Capelli-Theorem heißt; daher gibt es kein lineares System mit genau zwei Lösungen.
:::

:::definizione{#forma-matriciale titolo="Matrizeform"}
Das System ist in kompakter Form geschrieben als
$$
A x = b, \qquad
A = (a_{ij}) \in M_{m,n}(\mathbb{R}), \quad
x =
\begin{pmatrix}
x_1 \\ \vdots \\ x_n
\end{pmatrix}, \quad
b =
\begin{pmatrix}
b_1 \\ \vdots \\ b_m
\end{pmatrix},
$$
wobei $A$ die **koeffiziente Matrix** ist und das Produkt das Produkt der Spaltenreihe ist, für die das Thema auf Matrizen zu sehen ist. Die **augmentierte Matrix** $(A \mid b) \in M_{m, n+1}(\mathbb{R})$ wird durch Anfügen der Spalte der konstanten Terme auf $A$ erreicht. Die Zeile $i$ der erweiterten Matrix enthält alle Informationen der Gleichung $i$, daher übersetzt sich jede Operation auf den Gleichungen in eine Operation auf den Zeilen $(A \mid b)$.
:::

:::esempio
Das System
$$
\begin{cases}
x + 2y - z = 3 \\[4pt]
2x - y + z = 1
\end{cases}
$$
hat $m = 2$ Gleichungen und $n = 3$ Unbekannte, mit
$$
A =
\begin{pmatrix}
1 & 2 & -1 \\
2 & -1 & 1
\end{pmatrix},
\qquad
(A \mid b) =
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3 \\
2 & -1 & 1 & 1
\end{array}\right).
$$
:::

## Geometrische Deutung

:::osservazione{#interpretazione-geometrica titolo="Geometrische Deutung"}
Eine Gleichung $a x + b y = c$ mit $(a, b) \neq (0, 0)$ stellt eine Gerade in der Ebene dar, so dass die Lösung eines Systems von zwei Gleichungen in zwei Unbekannten bedeutet, die Punkte zu finden, die zwei Geraden gemeinsam sind. Es gibt drei mögliche Fälle.

- Die Geraden sind **intersektions**: das System ist einzigartig lösbar und die Lösung ist der Schnittpunkt. Dies geschieht, wenn die Koeffizienten der Unbekannten *nicht* proportional sind, das heißt, wenn $\det A \neq 0$.
- Die Geraden sind **parallel und deutlich**: das System ist inkonsequent.
- Die Geraden sind **koinzident**: Die beiden Gleichungen sind proportional und das System hat unendlich viele Lösungen, die Punkte der Gerade.

::grafico{f="3-x;x-1" punti="2,1,pieno" etichette="0.9,3.0,x + y = 3;3.3,1.7,x − y = 1" xmin=-1.5 xmax=5 ymin=-2 ymax=4 uguale=1 titolo="Das System aus $x + y = 3$ und $x - y = 1$ ist eindeutig lösbar. Die Geraden schneiden sich nur im Punkt $(2, 1)$"}

::grafico{f="3-x;1-x" etichette="2.1,1.5,x + y = 3;-1.4,0.55,x + y = 1" xmin=-1.5 xmax=5 ymin=-2 ymax=4 uguale=1 titolo="Das System aus $x + y = 3$ und $x + y = 1$ ist unlösbar. Die Geraden sind parallel und verschieden"}

In drei Unbekannten stellt jede Gleichung eine Ebene im Raum dar, und drei Ebenen können einen Punkt, eine Gerade, eine Ebene oder überhaupt keinen Punkt gemeinsam haben; für die Untersuchung ihrer relativen Positionen, siehe das Thema auf Geraden und Ebenen im Raum.
:::

## Elementare Umformungen und Gauß-Verfahren

:::definizione{#operazioni-elementari titolo="Elementare Zeilenoperationen"}
Es gibt drei **Elementaroperationen** in den Zeilen einer Matrix:

- Austausch von zwei Zeilen, $R_i \leftrightarrow R_j$;
- Multiplikation einer Zeile mit einer nicht Nullzahl, $R_i \to c\, R_i$ mit $c \neq 0$;
- Zu einer Zeile ein Vielfaches einer anderen Zeile hinzufügen, $R_i \to R_i + c\, R_j$ mit $j \neq i$.

Auf der erweiterten Matrix eines Systems entsprechen sie dem Tauschen von zwei Gleichungen, die eine Gleichung mit einer Konstante von nicht Null multiplizieren und zu einer Gleichung ein Vielfaches von einem anderen hinzufügen. Sie sind die gleichen Operationen, die im Thema auf Matrizen verwendet werden, um auf Zeilenstufenform Form zu reduzieren und die inverse zu berechnen.
:::

::::teorema{#sistemi-equivalenti titolo="Grundbetrieb und gleichwertige Systeme"}
Wenn die Augmented Matrix $(A' \mid b')$ aus $(A \mid b)$ durch eine Sequenz elementarer Zeilenoperationen gewonnen wird, dann haben die Systeme $A x = b$ und $A' x = b'$ die gleichen Lösungen. Zwei Systeme mit den gleichen Lösungen werden **äquivalent** genannt. Der Satz garantiert, dass während der Reduktion auf Echelon die Lösungsmenge gleich bleibt, so dass man das reduzierte System anstelle des ursprünglichen lösen kann.

:::dimostrazione
Es genügt, eine einzelne Operation zu betrachten, da der Fall einer Sequenz folgt, indem das Argument in jedem Schritt angewendet wird. Jede Gleichung des neuen Systems ist eine Linearkombination der Gleichungen des alten Systems, so dass jede Lösung des alten Systems auch das neue erfüllt. Jede Elementaroperation wird durch eine Operation desselben Typs rückgängig gemacht: den Swap $R_i \leftrightarrow R_j$ durch denselben Swap, $R_i \to c\, R_i$ durch $R_i \to \dfrac{1}{c}\, R_i$, der seit $c \neq 0$ definiert ist, und $R_i \to R_i + c\, R_j$ durch $R_i \to R_i - c\, R_j$. Daher wird das alte System auch aus dem neuen durch eine elementare Operation gewonnen, und durch dasselbe Argument erfüllt jede Lösung des neuen Systems das alte.
:::
::::

:::attenzione
Der Satz betrifft Operationen, die nacheinander durchgeführt werden. Zwei Operationen in demselben Schritt erzeugen ein gleichwertiges System, wenn jede geänderte Zeile Zeilen verwendet, die in diesem Schritt unverändert bleiben. Das System, das von $x + y = 2$ und $x - y = 0$ gebildet wird, hat die einzigartige Lösung $(1, 1)$; die Durchführung $R_1 \to R_1 - R_2$ und $R_2 \to R_2 - R_1$ zusammen gibt die Gleichungen $2y = 2$ und $-2y = -2$, die die unendlich viele Lösungen $(t, 1)$ haben. Das neue System **nicht gleichwertig** zu der ersten, weil die Information über $x$ Sie ist verloren.
:::

:::osservazione{#sistema-a-scala titolo="Auflösung eines größengesteuerten Systems"}
Ein System, dessen komplette Matrix skaliert ist, löst sich von unten nach oben. Der erste ungleich Null-Eintrag jeder nicht Null-Zeile wird **pivot** genannt.

- Wenn eine Zeile die Form $(0 \ \cdots \ 0 \mid c)$ mit $c \neq 0$ hat, entspricht sie der Gleichung $0 = c$, so dass das System **inkonsistent** ist.
- Andernfalls werden die Variablen, die den Spalten mit einem Pivot entsprechen, durch die Ersatzrückseite, von der letzten Gleichung zur ersten, gefunden, und die Variablen, die den Spalten ohne Pivot entsprechen, bleiben frei: jeder wird ein realer Parameter zugewiesen.

Zeilen des Formulars $(0 \ \cdots \ 0 \mid 0)$ entsprechen der Gleichung $0 = 0$ und werden verworfen. Die Anzahl der freien Parameter ist daher die Anzahl der Unbekannten abzüglich der Anzahl der Pivotelemente.
:::

:::osservazione{#metodo-di-gauss titolo="Methode zur Beseitigung von Gauss"}
Die **Gauß-Verfahren** löst ein zweistufiges System: Es reduziert die komplette Matrix auf die Skala $(A \mid b)$ mit Elementarbetrieb auf den Zeilen, dann löst man das System in der Größenordnung. Durch das Theorem auf gleichwertigen Systemen sind die Lösungen gefunden, die von dem ursprünglichen System. Die Methode gilt für beliebig viele Gleichungen und Unbekannte und stellt in derselben Berechnung fest, ob das System konsistent ist.
:::

:::esempio{titolo="Ein bestimmtes System"}
$$
\begin{cases}
x + y + z = 6 \\[4pt]
2x + 3y + z = 11 \\[4pt]
x - y + 2z = 5
\end{cases}
$$
$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
2 & 3 & 1 & 11 \\
1 & -1 & 2 & 5
\end{array}\right)
\xrightarrow[R_3 \to R_3 - R_1]{R_2 \to R_2 - 2R_1}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
0 & 1 & -1 & -1 \\
0 & -2 & 1 & -1
\end{array}\right)
\xrightarrow{R_3 \to R_3 + 2R_2}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
0 & 1 & -1 & -1 \\
0 & 0 & -1 & -3
\end{array}\right)
$$
Die letzte Gleichung $-z = -3$ gibt $z = 3$; die zweite, $y - z = -1$, gibt $y = 2$; die erste gibt $x = 6 - y - z = 1$. Es gibt drei Drehungen und drei Unbekannte, so dass keine Variable frei ist und die **unique Lösung** $(1, 2, 3)$ ist.
:::

## Der Rang einer Matrix

:::definizione{#minore titolo="Weniger als eine Matrix"}
Sowohl $A \in M_{m,n}(\mathbb{R})$ als auch $p \leq \min(m, n)$. Die Wahl $p$ Zeilen und $p$ Spalten von $A$ und halten die Einträge an ihren Kreuzungen, in der Reihenfolge, in der sie erscheinen, erhält man eine quadratische Submatrix der Ordnung $p$. Die Determinante wird als **Minor** der Ordnung $p$ von $A$ bezeichnet. Die Einträge von $A$ sind die Minderjährigen der Ordnung $1$; für die Berechnung von Determinanten, siehe das Thema über die Determinante und die inverse Matrix.
:::

:::definizione{#rango titolo="Rang"}
Die **rango** einer Matrix ohne nichts $A \in M_{m,n}(\mathbb{R})$, die mit $\operatorname{rk} A$ angegeben wird, ist die höchste Reihenfolge eines nicht-nullen Teils von $A$; die Matrix hat keinen Rang $0$. $\operatorname{rk} A = r$ bedeutet, dass es einen Minor von nicht Null in der Ordnung $r$ gibt und dass *alle* die Minor von Ordnung $r + 1$ Null sind. Drei Eigenschaften folgen der Definition.

- $\operatorname{rk} A \leq \min(m, n)$, weil es keine Minderjährigen größerer Ordnung gibt.
- $\operatorname{rk} A^T = \operatorname{rk} A$, weil die Minderjährigen von $A^T$ die Minderjährigen von $A$ sind, da die Determinante einer quadratischen Matrix der ihrer Umsetzung entspricht.
- Wenn $A \in M_n(\mathbb{R})$, dann $\operatorname{rk} A = n$, wenn und nur, wenn $\det A \neq 0$, weil die einzige Minor der Ordnung $n$ ist $\det A$.

Der Rang entspricht der maximalen Anzahl linear unabhängiger Zeilen oder Spalten, und für diese Interpretation siehe das Thema Vektorräume.
:::

:::esempio
Für
$$
A =
\begin{pmatrix}
1 & 2 & 3 \\
2 & 4 & 6 \\
1 & 0 & 1
\end{pmatrix}
$$
die Determinante ist Null, da die zweite Zeile doppelt so groß ist wie die erste; daher $\operatorname{rk} A < 3$. Der durch die Zeilen $1$, $3$ und $1$, $2$ gebildete Minor entspricht
$$
\begin{vmatrix}
1 & 2 \\
1 & 0
\end{vmatrix}
= -2 \neq 0,
$$
$\operatorname{rk} A = 2$.
:::

::::teorema{#rango-e-riduzione-a-scala titolo="Rang und Größenreduktion"}
Elementare Zeilenoperationen ändern nicht den Rang einer Matrix, und der Rang einer Matrix in echelon-Form entspricht der Anzahl ihrer Drehungen. Um $\operatorname{rk} A$ zu berechnen, reduziert man also $A$ bis Echelon und zählt die Pivotelemente; bei Matrizen mit vielen Zeilen und Spalten ist die Berechnung viel kürzer als bei allen Minderjährigen.

:::dimostrazione
Die Invarianz des Ranges ergibt sich aus den Eigenschaften des Determinanten in Bezug auf Elementaroperationen, für die das Thema über die Determinante und die inverse Matrix zu sehen. Eine Zeilenvertauschung ändert höchstens das Vorzeichen eines Minors. Multipliziert man eine Zeile mit $c \neq 0$ multipliziert mit $c$ Minderjährige, die diese Zeile enthalten; die Summe $R_i \to R_i + c\, R_j$ lässt Minderjährige, die beide Zeilen oder keine der beiden enthalten, unverändert und verwandelt ein Minderjähriges, das nur die Zeile enthält $i$ in der Summe dieses Minderjährigen und $c$ manchmal, wenn nicht, ein anderes kleineres Zeichen der gleichen Matrix, die, in der die Zeile $j$ nimmt den Platz der Zeile $i$. Wenn also alle Minderjährigen der Ordnung $r + 1$ von $A$ Null sind, so sind die der neuen Matrix, und da die Operationen invertibel sind, hält auch das Konverse.

Jetzt lassen $S$ in Zeilenstufenform mit $r$ Drehungen sein. Die Minor-Form der $r$ nicht-Null-Zeilen und der $r$ Pivot-Spalten ist die Determinante einer oberen Dreiecksmatrix mit den Pivots auf der Diagonalen, also ist sie das Produkt der Pivots und ist nicht-Null. Jede Submatrix der Ordnung $r + 1$ enthält mindestens eine Nullzeile von $S$, da es nur $r$ nicht Nullzeilen gibt, daher ist jedes Minor der Ordnung $r + 1$ Null. Daraus folgt, dass $\operatorname{rk} S = r$.
:::
::::

## Satz über geränderte Minoren

:::definizione{#orlato titolo="Kleiner Schnabel"}
$M$ werden als Minor der Ordnung $p$ von $A$, die aus den Zeilen $i_1, \dots, i_p$ und $j_1, \dots, j_p$ gewonnen wird. Ein **orlat** von $M$ ist ein kleinerer Befehl $p + 1$, der durch Hinzufügen dieser Zeilen und Spalten eine Zeile und eine Spalte von $A$, die noch nicht ausgewählt wurden, erreicht wird. Eine $m \times n$ Matrix hat genau $(m - p)(n - p)$ umrandete Minderjährige einer Minor von Ordnung $p$, eine für jedes Paar, das aus einer restlichen Zeile und einer restlichen Spalte gebildet wird.
:::

:::teorema{#teorema-degli-orlati titolo="Orlatentheorie (Kroneckertheorie)"}
$A \in M_{m,n}(\mathbb{R})$ und $M$ werden ein Minor von nicht Null der Ordnung $r$ von $A$. Wenn alle umzingelten Minderjährigen von $M$ Null sind, dann $\operatorname{rk} A = r$. Das Theorem reduziert die Anzahl der zu berechnenden Determinanten: Statt aller Minderjährigen der Ordnung $r + 1$ sind die $(m - r)(n - r)$ Grenz Minderjährigen eines nicht Null-Molls genug. Das Verfahren beginnt bei einem nicht Nulleintrag und geht in Reihenfolge; wenn ein begrenzter Minderjähriger nicht Null ist, ist der Rang mindestens $r + 1$ und die Überprüfung wird an den angrenzenden Minderjährigen des neuen Minderjährigen wiederholt. Der Nachweis verwendet lineare Abhängigkeit zwischen den Zeilen und wird weggelassen.
:::

:::esempio{titolo="Matrix-Rang 3 × 4"}
$$
A =
\begin{pmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
3 & 6 & 1 & 4
\end{pmatrix}
$$
Der Minor der Zeilen $1$, $2$ und der Spalten $1$, $3$ entspricht
$$
\begin{vmatrix}
1 & 0 \\
2 & 1
\end{vmatrix}
= 1 \neq 0,
$$
$\operatorname{rk} A \geq 2$. Es hat $(3 - 2)(4 - 2) = 2$ umrandete Minderjährige, erhalten durch Hinzufügung von Zeile $3$ und einer der Spalten $2$ und $4$:
$$
\begin{vmatrix}
1 & 2 & 0 \\
2 & 4 & 1 \\
3 & 6 & 1
\end{vmatrix}
= 0,
\qquad
\begin{vmatrix}
1 & 0 & 1 \\
2 & 1 & 3 \\
3 & 1 & 4
\end{vmatrix}
= 1 \cdot 1 - 0 + 1 \cdot (-1) = 0 .
$$
Die erste ist Null, weil die zweite Spalte doppelt so groß ist wie die erste. Da beide Grenz Minderjährigen Null sind, durch die **Grenze Minderjährigen Satz** $\operatorname{rk} A = 2$. Allein aus der Definition müssten alle vier Minderjährigen der Ordnung $3$ berechnet werden.
:::

## Der Satz von Kronecker-Capelli

::::teorema{#rouche-capelli titolo="Rouché-Kapelle"}
$A x = b$ sei ein lineares System mit $A \in M_{m,n}(\mathbb{R})$. Das System ist konsistent, wenn und nur wenn
$$
\operatorname{rk} A = \operatorname{rk} (A \mid b) .
$$
In diesem Fall, die um $r$ den gemeinsamen Wert der beiden Ränge bezeichnen, hängen die Lösungen von $n - r$ freien Parametern ab:

- wenn $r = n$ das System **genau eine Lösung hat**;
- Wenn $r < n$, das System hat **unendlich viele Lösungen**, und man sagt, dass es $\infty^{n - r}$ von ihnen hat.

Das Theorem beantwortet die beiden vorläufigen Fragen zu einem System, nämlich ob es Lösungen hat und wie viele, mit nur der Berechnung von zwei Rängen. Da $A$ eine Submatrix von $(A \mid b)$ ist, hält sie immer $\operatorname{rk} A \leq \operatorname{rk} (A \mid b) \leq \operatorname{rk} A + 1$, also gibt es zwei mögliche Fälle: gleiche Ränge oder den Rang der vergrößerten Matrix größer um einen.

:::dimostrazione
$(A \mid b)$ durch elementare Zeilenoperationen auf eine Matrix in Zeilenstufenform $(S \mid c)$ reduzieren. Die gleichen Operationen, beschränkt auf die ersten $n$ Spalten, reduzieren $A$ auf die Echelon-Matrix $S$. Durch das Theorem auf gleichwertigen Systemen hat das System $S x = c$ die gleichen Lösungen wie $A x = b$; durch das Theorem auf Rang und Reduktion auf Echelon bilden $\operatorname{rk} A = \operatorname{rk} S$ und $\operatorname{rk} (A \mid b) = \operatorname{rk} (S \mid c)$, und diese Ränge sind die Zahlen der Drehungen.

Die Pivotelemente von $S$ sind die Pivotelemente von $(S \mid c)$, die nicht in der letzten Spalte sind. $\operatorname{rk} (S \mid c) = \operatorname{rk} S + 1$ wenn und nur, wenn die letzte Spalte einen Pivot enthält, d.h. wenn und nur, wenn eine Zeile $(0 \ \cdots \ 0 \mid c_i)$ mit $c_i \neq 0$ erscheint; in diesem Fall enthält das System die Gleichung $0 = c_i$ und ist inkonsequent.

Wenn stattdessen die Ränge gleich $r$ sind, hat jede nicht Null-Zeile ihren Pivotelement in einer Spalte von $S$. Die $r$ Pivotvariablen werden durch die Ersatz-Rücken in Bezug auf die anderen $n - r$ gefunden, die frei bleiben, und jeder Wahl der Werte der freien Variablen entspricht genau eine Lösung. Die Lösung ist daher einzigartig, wenn $r = n$, während $r < n$ die Lösungen unendlich viele sind und von $n - r$ Parametern abhängen.
:::
::::

:::richiamo{titolo="Grundbetrieb und gleichwertige Systeme"}
Wenn $(A' \mid b')$ von $(A \mid b)$ durch Elementarreihenoperationen erhalten wird, dann haben $A x = b$ und $A' x = b'$ die gleichen Lösungen.
:::

:::richiamo{titolo="Rang und Größenreduktion"}
Elementare Zeilenoperationen ändern den Rang nicht. Der Rang einer Matrix in Zeilenstufenform ist die Zahl ihrer Pivotelemente.
:::

:::esempio{titolo="Ein unvereinbares System"}
$$
\begin{cases}
x + y + z = 2 \\[4pt]
x - y + 3z = 0 \\[4pt]
2x + 4z = 1
\end{cases}
$$
Die dritte Zeile von $A$ ist die Summe der ersten beiden, also $\det A = 0$, während die Minor $\begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -2$ ist nicht Null; daher $\operatorname{rk} A = 2$. In der erweiterten Matrix ergibt sich der umrandete Moll aus der dritten Zeile und der Spalte der konstanten Terme
$$
\begin{vmatrix}
1 & 1 & 2 \\
1 & -1 & 0 \\
2 & 0 & 1
\end{vmatrix}
= -1 - 1 + 4 = 2 \neq 0,
$$
Das System ist also $\operatorname{rk} (A \mid b) = 3 \neq \operatorname{rk} A$ und das System ist **inkonsistent**. Der Grund kann auch aus den Gleichungen gelesen werden: die Summe der ersten beiden gibt $2x + 4z = 2$, die dem dritten widerspricht.
:::

:::osservazione{#incognite-libere titolo="Wahl freier Unbekannter"}
Wenn der gemeinsame Rang $r$ mit einem nichtzero-Moll $M$ der Ordnung $r$ gefunden wurde, wird das System in drei Schritten gelöst.

- Behalten Sie die $r$ Gleichungen, die den Zeilen von $M$ entsprechen; die anderen sind Folgen dieser und werden verworfen.
- Die Unbekannten, die den Spalten von $M$ entsprechen, bleiben links, die anderen $n - r$ bewegen sich nach rechts und werden zu Parametern.
- Das resultierende $r \times r$ System hat Determinante $M \neq 0$, also hat es genau eine Lösung für jeden Wert der Parameter.

Im vorherigen System, mit der konstanten Begriff der dritten Gleichung durch $2$ ersetzt, sind beide Ränge $2$ und es gibt $\infty^{3 - 2} = \infty^1$ Lösungen. Die Nebeneinanderstellung beinhaltet die Spalten $x$ und $y$, also ist $z = t$ frei; aus den Gleichungen $x + y = 2 - t$ und $x - y = -3t$ erhält man $x = 1 - 2t$, $y = 1 + t$, und die Lösungen sind $(1 - 2t, \, 1 + t, \, t)$ mit $t \in \mathbb{R}$.
:::

## Die Cramersche Regel

::::teorema{#regola-di-cramer titolo="Cramersche Regel"}
Lassen $A x = b$ ein System von $n$ Gleichungen in $n$ Unbekannten mit $\det A \neq 0$ sein. Dann hat das System **genau eine Lösung**, gegeben durch
$$
x_j = \frac{\det A_j}{\det A}, \qquad j = 1, \dots, n,
$$
wobei $A_j$ die aus $A$ gewonnene Matrix ist, indem Spalte $j$ durch Spalte $b$ konstanter Begriffe ersetzt wird. Die Regel gibt jedem Unbekannten als Verhältnis von Determinanten, ohne auf Zeilenstufenform zu reduzieren; es ist für $2 \times 2$ und $3 \times 3$ Systeme bequem und wenn nur ein Unbekannter benötigt wird. Die vollständige Berechnung erfordert $n + 1$ Determinanten der Ordnung $n$, daher für $n \geq 4$ Gaussian Elimination erfordert weniger Operationen.

:::dimostrazione
Da $\det A \neq 0$ ist die Matrix $A$ invertierbar und das System entspricht $x = A^{-1} b$, was die einzigartige Lösung ist. Die Inverse wird in den Cofaktoren $C_{ij}$ der Einträge $a_{ij}$ als $(A^{-1})_{ji} = \dfrac{C_{ij}}{\det A}$ geschrieben, daher
$$
x_j = \sum_{i=1}^{n} (A^{-1})_{ji}\, b_i = \frac{1}{\det A} \sum_{i=1}^{n} b_i\, C_{ij} .
$$
Andererseits unterscheidet sich $A_j$ von $A$ nur in Spalte $j$, und die algebraischen Ergänzungen der Elemente dieser Spalte sind nicht von der Spalte selbst abhängig, so dass $A_j$ noch $C_{ij}$ sind. Die Laplace-Erweiterung von $\det A_j$ entlang der Spalte $j$ ergibt daher $\det A_j = \sum_{i} b_i\, C_{ij}$, und die Ersatzforderung ergibt sich.
:::
::::

:::richiamo{titolo="Gegensätze mit Algebra-Zutaten"}
Wenn $A \in M_n(\mathbb{R})$ und $\det A \neq 0$, dann $A$ ist invertibel und $(A^{-1})_{ji} = \dfrac{C_{ij}}{\det A}$, wo $C_{ij}$ ist der Cofaktor von $a_{ij}$.
:::

:::richiamo{titolo="Entwicklung von Laplace entlang einer Säule"}
Für jede $A \in M_n(\mathbb{R})$ und jede Spalte $j$ haben wir $\det A = \sum_{i=1}^{n} a_{ij}\, C_{ij}$.
:::

:::esempio
$$
\begin{cases}
2x + y = 5 \\[4pt]
x - 3y = -1
\end{cases}
\qquad
\det A =
\begin{vmatrix}
2 & 1 \\
1 & -3
\end{vmatrix}
= -7 \neq 0
$$
$$
x = \frac{1}{-7}
\begin{vmatrix}
5 & 1 \\
-1 & -3
\end{vmatrix}
= \frac{-14}{-7} = 2,
\qquad
y = \frac{1}{-7}
\begin{vmatrix}
2 & 5 \\
1 & -1
\end{vmatrix}
= \frac{-7}{-7} = 1
$$
Die Lösung ist $(2, 1)$, wie durch Substitution überprüft werden kann: $4 + 1 = 5$ und $2 - 3 = -1$.
:::

:::attenzione
Die Regel erfordert die Voraussetzung $\det A \neq 0$. Wenn $\det A = 0$ die Verhältnisse nicht definiert sind und das System entweder inkonsistent oder mit nicht-einzigartigen Lösungen übereinstimmen kann: Das System, das aus $x + y = 1$ und $2x + 2y = 3$ gebildet wird, ist inkonsistent, während das aus $x + y = 1$ und $2x + 2y = 2$ gebildete System die unendlich vielen Lösungen $(1 - t, t)$ hat. In beiden Fällen $\det A = 0$, und zu entscheiden, eine Anwendung der **Rouche-Capelli-Theorem**.
:::

## Homogene Systeme und Lösungsstruktur

:::definizione{#sistema-omogeneo titolo="Homogenes Gleichungssystem"}
Das System $A x = b$ wird **homogen**, wenn $b = 0$ genannt, d.h. wenn alle Konstanten Null sind. Ein homogenes System ist immer kompatibel, da $x = 0$ eine Lösung ist, die man als **banale Lösung** bezeichnet. Wir bezeichnen
$$
S_0 = \{ x \in \mathbb{R}^n : A x = 0 \}
$$
seine Lösung gesetzt. Bei jedem System $A x = b$ wird das System $A x = 0$ mit der gleichen Koeffizientenmatrix das **assoziierte homogene System** genannt.
:::

::::teorema{#soluzioni-non-banali titolo="Nicht-banale Lösungen eines homogenen Systems"}
Sowohl $A \in M_{m,n}(\mathbb{R})$. Das homogene System $A x = 0$ hat andere Lösungen als die triviale, wenn und nur wenn $\operatorname{rk} A < n$; in diesem Fall gibt es $\infty^{n - \operatorname{rk} A}$ Lösungen. Wenn $A$ Quadrat ist, geschieht dies, wenn und nur, wenn $\det A = 0$. Insbesondere ein homogenes System mit mehr Unbekannten als Gleichungen, $n > m$, *immer* hat nichttriviale Lösungen, seit $\operatorname{rk} A \leq m < n$.

:::dimostrazione
Das Hinzufügen einer Nullspalte ändert nicht den Rang, weil jeder Minor, der diese Spalte enthält, Null ist; daher $\operatorname{rk} (A \mid 0) = \operatorname{rk} A$. Durch das Rouché-Capelli-Theorem ist die Lösung einzigartig, und dann ist sie die triviale, wenn und nur wenn $\operatorname{rk} A = n$, während es $\infty^{n - \operatorname{rk} A}$ Lösungen gibt, wenn $\operatorname{rk} A < n$. Für $A$ Quadrat der Ordnung $n$ entspricht die Bedingung $\operatorname{rk} A < n$ $\det A = 0$, durch die Eigenschaften des Ranges.
:::
::::

:::osservazione{#spazio-delle-soluzioni-omogenee titolo="Der Raum der Lösungen für ein homogenes System"}
Wenn $u$ und $v$ Lösungen von $A x = 0$ und $\alpha \in \mathbb{R}$ sind, dann $A(u + v) = Au + Av = 0$ und $A(\alpha u) = \alpha\, Au = 0$, so wird $S_0$ unter Zugabe und skalare Multiplikation geschlossen. $S_0$ ist daher ein **Unterraum** von $\mathbb{R}^n$, der Dimension $n - \operatorname{rk} A$, und es ist der Kern der linearen Abbildung $x \mapsto A x$; siehe die Themen auf Vektorräumen und linearen Abbildungen. In Berechnungen werden die Lösungen als Linearkombinationen von $n - \operatorname{rk} A$ Vektoren geschrieben, einer für jeden freien Parameter, und diese Vektoren bilden eine Basis von $S_0$.
:::

:::esempio
$$
\begin{cases}
x + y - z = 0 \\[4pt]
2x - y + z = 0
\end{cases}
$$
Die beiden Gleichungen hinzufügen ergibt $3x = 0$, also $x = 0$, und die erste ergibt $y = z$. Einstellung $z = t$, die Lösungen sind
$$
S_0 = \{ t\,(0, 1, 1) : t \in \mathbb{R} \} = \langle (0, 1, 1) \rangle,
$$
in Übereinstimmung mit dem Satz, seit $\operatorname{rk} A = 2$ und es gibt $\infty^{3 - 2} = \infty^1$ Lösungen.
:::

::::teorema{#struttura-delle-soluzioni titolo="Lösungsstruktur"}
$A x = b$ ein konsistentes System sein, $x_0$ eine seiner Lösungen sein lassen, eine **besondere Lösung** genannt, und $S_0$ die Lösung des zugehörigen homogenen Systems sein lassen. Dann ist das Lösungsset $S$ von $A x = b$
$$
S = x_0 + S_0 = \{ x_0 + y : y \in S_0 \} .
$$
Daher werden alle Lösungen aus einer einzigen Lösung gewonnen, indem die Lösungen des zugehörigen homogenen Systems hinzugefügt werden. Aus diesem Grund hat ein konsistentes System entweder eine Lösung oder unendlich viele: es hat so viele Lösungen wie $A x = 0$.

:::dimostrazione
Sowohl $x \in S$. Dann $A(x - x_0) = Ax - Ax_0 = b - b = 0$, also $y = x - x_0$ gehört zu $S_0$ und $x = x_0 + y$. Umgekehrt, wenn $y \in S_0$, dann $A(x_0 + y) = A x_0 + A y = b + 0 = b$, so $x_0 + y \in S$. Die beiden Einschlüsse geben die Gleichheit.
:::
::::

:::esempio
Das System
$$
\begin{cases}
x + y - z = 1 \\[4pt]
2x - y + z = 2
\end{cases}
$$
hat das gleiche homogene System wie das vorherige Beispiel. Die Gleichungen geben $3x = 3$, also $x = 1$ und $y = z$; die Lösungen sind
$$
(1, t, t) = (1, 0, 0) + t\,(0, 1, 1), \qquad t \in \mathbb{R},
$$
Das heißt, die spezielle Lösung $(1, 0, 0)$ plus die Lösungen des homogenen Systems. Die geometrisch $S_0$ ist eine Gerade durch den Ursprung und $S$ ist die parallele Gerade durch $(1, 0, 0)$. In der Ebene geschieht dasselbe für eine einzelne Gleichung in zwei Unbekannten, wie die Abbildung für $x - 2y = 2$ zeigt.

::grafico{f="x/2-1;x/2" vettori="0,0,2,0,x₀;0,0,2,1,v" punti="2,0,pieno" etichette="3.4,0.3,S;-2.6,-0.75,S₀" xmin=-3 xmax=5 ymin=-3 ymax=2.5 uguale=1 titolo="Die Lösungen von $x - 2y = 2$ (farbig) bilden die Parallele zur Lösungsgeraden von $x - 2y = 0$ (gestrichelt) durch die spezielle Lösung $x_0 = (2, 0)$. Es gilt $S = \{ (2, 0) + t\,(2, 1) : t \in \mathbb{R} \}$"}

:::

## Gleichungssysteme mit Parameter

:::osservazione{#discussione-con-parametro titolo="Diskussion eines Parametersystems"}
**Diszipieren** ein System, das von einem tatsächlichen Parameter abhängig ist $k$ bedeutet, für jeden Wert von $k$ festzustellen, ob das System kompatibel ist, wie viele Lösungen es hat und welche sie sind. Für ein quadratisches System, mit $n$ Gleichungen in $n$ Unbekannten, hat die Prozedur drei Schritte.

- $\det A$ in Abhängigkeit von $k$ berechnen und Nullen finden.
- Für die Werte von $k$ mit $\det A \neq 0$ haben wir $\operatorname{rk} A = \operatorname{rk}(A \mid b) = n$, so dass das System einzigartig lösbar ist; die Lösung ist durch Cramers Regel oder durch Gaussian Elimination gefunden.
- Für jeden der Werte mit $\det A = 0$ ersetzen Sie den Wert in das System und wenden Sie den Satz Rouché-Capelli auf das resultierende numerische System an.

Wenn das System nicht quadratisch ist, berechnen Sie die Ränge von $A$ und von $(A \mid b)$ als Funktionen von $k$, mit dem Rand der Minderjährigen Theorem oder mit Reduktion auf Zeilenstufenform Form.
:::

:::esempio{titolo="Vollständige Diskussion"}
$$
\begin{cases}
x + y + z = 1 \\[4pt]
-x + ky + z = 1 \\[4pt]
x + y + kz = 1
\end{cases}
\qquad
\det A =
\begin{vmatrix}
1 & 1 & 1 \\
-1 & k & 1 \\
1 & 1 & k
\end{vmatrix}
= (k^2 - 1) + (k + 1) + (-1 - k) = k^2 - 1
$$
Die Determinante verschwindet für $k = 1$ und für $k = -1$.

- Wenn $k \neq \pm 1$, das System ist **uniquely solvable**. Die Subtraktion der ersten Gleichung vom dritten ergibt $(k - 1) z = 0$, also $z = 0$ seit $k \neq 1$; die ersten beiden Blätter $(k + 1) y = 2$. Die Lösung ist:
$$
\left( \frac{k - 1}{k + 1}, \ \frac{2}{k + 1}, \ 0 \right).
$$
- Wenn $k = 1$, die dritte Gleichung mit der ersten übereinstimmt. Der Minor $\begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 2$ ist ungleich Null, also $\operatorname{rk} A = \operatorname{rk} (A \mid b) = 2$ und es gibt $\infty^1$ Lösungen. Die Subtraktion der zweiten Gleichung von der ersten ergibt $2x = 0$, daher sind die Lösungen $(0, \, 1 - t, \, t)$ mit $t \in \mathbb{R}$.
- Wenn $k = -1$, die Spalten von $y$ und $z$ in den ersten beiden Zeilen geben die Minor $\begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 2 \neq 0$, so $\operatorname{rk} A = 2$. Seine angrenzende Minor in der Augmented Matrix mit der dritten Zeile und der Spalte der konstanten Terme entspricht $\begin{vmatrix} 1 & 1 & 1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{vmatrix} = 4 \neq 0$, also $\operatorname{rk} (A \mid b) = 3$ und das System ist **inkonsistent**.
:::

:::attenzione
In der Reduktion, dividieren durch einen Ausdruck, der den Parameter enthält, erfordert der Ausdruck nicht Null, und die Werte, die ihn verschwinden lassen, müssen separat untersucht werden. Im vorhergehenden Beispiel gibt die Gleichung $(k - 1) z = 0$ nur $z = 0$ für $k \neq 1$ an; für $k = 1$ wird sie $0 = 0$, die durch alle $z$ befriedigt wird, und für $k = 1$ haben die Lösungen $z = t$ willkürliche. $R_i \to (k - 1)\, R_i$ ist ebenfalls nur für $k \neq 1$ eine elementare Operation.
:::

:::osservazione{#sistemi-sovradeterminati titolo="Systeme mit mehreren Gleichungen als unbekannt"}
Wenn das System $n + 1$ Gleichungen in $n$ Unbekannten hat, ist die erweiterte Matrix $(A \mid b)$ Quadrat der Ordnung $n + 1$, während $\operatorname{rk} A \leq n$. Wenn $\det (A \mid b) \neq 0$ dann $\operatorname{rk} (A \mid b) = n + 1 > \operatorname{rk} A$ und das System inkonsequent sind. Die Bedingung $\det (A \mid b) = 0$ ist daher *notwendig* für Konsistenz, und die Werte des Parameters, der ihn erfüllt, werden einzeln untersucht. Für das System, das von $x + y = 1$, $x - y = 3$ und $x + 2y = k$ gebildet wird, haben wir
$$
\det (A \mid b) =
\begin{vmatrix}
1 & 1 & 1 \\
1 & -1 & 3 \\
1 & 2 & k
\end{vmatrix}
= -2k,
$$
so kann das System nur für $k = 0$ konsistent sein. Für $k = 0$ geben die ersten beiden Gleichungen $(2, -1)$ an, was auch die dritte erfüllt, und seit $\operatorname{rk} A = 2$ ist dies die **unique Lösung**.

::grafico{f="1-x;x-3;-x/2" punti="2,-1,pieno" etichette="-1.9,3.4,x + y = 1;3.9,0.25,x − y = 3;-1.9,1.4,x + 2y = 0" xmin=-2 xmax=5 ymin=-3.5 ymax=4 uguale=1 titolo="Für $k = 0$ gehen die Geraden $x + y = 1$, $x - y = 3$ und $x + 2y = 0$ alle durch $(2, -1)$. Für $k \neq 0$ verläuft die dritte Gerade nicht durch diesen Punkt und das System ist unlösbar"}

:::
