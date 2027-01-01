---
titolo: "Folgen, Progressionen und Reihen"
sommario: "Folgen zur Beschreibung von Größen in regelmäßigen Zeitabständen, Glieder und Summen arithmetischer und geometrischer Folgen, Grenzwerte und Konvergenz unendlicher Reihen."
---

## Folgen

:::definizione{#successione titolo="Folge"}
Eine **Folge** reeller Zahlen ist eine Funktion $a : \mathbb{N} \to \mathbb{R}$, die jeder natürlichen Zahl $n$ die Zahl $a_n$ zuordnet. Diese heißt **Folgenglied** mit dem Index $n$. Man schreibt $(a_n)$ oder $a_1, a_2, a_3, \dots$. Je nach Aufgabe kann der Index bei $0$ oder bei $1$ beginnen. Eine Folge kann auf zwei Arten angegeben werden:

- mit **Allgemeiner Term**, eine Formel, die $a_n$ in Funktion von $n$, wie $a_n = \dfrac{2n + 1}{n + 3}$, mit das erste Glieden $\dfrac{3}{4}$, $1$, $\dfrac{7}{6}$, $\dfrac{9}{7}$;
- **für Wiederholung**, wobei die erste Bezeichnung und die Regel, die jeder Term aus dem vorhergehenden, wie $a_1 = 2$ und $a_{n+1} = 3\,a_n - 1$, wobei die ersten Terme sind $2$, $5$, $14$, $41$.

Die Formel für die Wiederholung gibt den Übergang von einem Term zum nächsten; das allgemeine Glied erlaubt es, einen Term zu berechnen weit, ohne dass Sie durch alle vorherigen.
:::

:::definizione{#successione-monotona titolo="Monotone und beschränkte Folgen"}
Eine Folge ist **zunehmen**wenn $a_{n+1} > a_n$ für jeden $n$,**dezentriert**wenn $a_{n+1} < a_n$ für jeden $n$; mit breiter Ungleichung wird nicht monoton fallend und nicht aufsteigend, und in allen diesen Fällen**monoton**. Um dies festzustellen, wird entweder das Vorzeichen der Differenz $a_{n+1} - a_n$ untersucht oder das Verhältnis $\dfrac{a_{n+1}}{a_n}$ mit $1$ verglichen. Die Reihenfolge ist **beschränkt**, wenn es eine Zahl von $M$ gibt, die $|a_n| \leq M$ pro $n$. Für $a_n = \dfrac{2n + 1}{n + 3}$ gilt
$$
a_{n+1} - a_n = \frac{2n + 3}{n + 4} - \frac{2n + 1}{n + 3} = \frac{5}{(n + 3)(n + 4)} > 0 ,
$$
Die Folge ist also immer größer; außerdem $0 < a_n < 2$ pro $n$, weil $2n + 1 < 2n + 6$ daher beschränkt ist.
:::

## Arithmetische Folgen

:::definizione{#progressione-aritmetica titolo="Arithmetische Folge"}
Ein **Arithmetisches Fortschreiten**ist eine Folge, in der jeder Term aus dem vorhergehenden durch die Angabe einer gleichen Zahl von $d$, die**Ration**: $a_{n+1} = a_n + d$, abgeleitet wird. Von $a_1$ wird einmal $d$ hinzugefügt, um $a_2$, zweimal für $a_3$ und im Allgemeinen $n - 1$ mal für $a_n$, dann
$$
a_n = a_1 + (n - 1)\,d .
$$
Die Progression steigt, wenn $d > 0$ und monoton fallend, wenn $d < 0$, und seine Terme, in Funktion von $n$ gezeichnet sind, auf einer Steigung $d$. Zum Beispiel, mit $a_1 = 3$ und $d = 4$ erhalten Sie die Terme $3$, $7$, $11$, $15$, $\dots$ und das allgemeine Glied ist $a_n = 3 + 4\,(n - 1) = 4n - 1$.

::grafico{f="4*x-1" punti="1,3,pieno;2,7,pieno;3,11,pieno;4,15,pieno;5,19,pieno;6,23,pieno" xmin=-1 xmax=7 ymin=-3 ymax=27 nomi="n,aₙ" titolo="Die Glieder der arithmetischen Folge $a_n = 4n - 1$ liegen auf der Geraden $y = 4x - 1$, deren Steigung der konstanten Differenz $d = 4$ entspricht"}

:::

::::teorema{#somma-aritmetica titolo="Summe der Glieder einer arithmetischen Folge"}
Die Summe der ersten $n$ Terme einer arithmetischen Folge ist
$$
S_n = a_1 + a_2 + \dots + a_n = \frac{n\,(a_1 + a_n)}{2} ,
$$
Das heißt, die Anzahl der Terme mal das Mittel der ersten und letzten Terme. So bilden die ersten $100$ natürlichen Zahlen eine arithmetische Folge mit gemeinsamer Differenz $1$, mit $a_1 = 1$ und $a_{100} = 100$, also
$$
S_{100} = 1 + 2 + \dots + 100 = \frac{100\,(1 + 100)}{2} = 5050 .
$$

:::dimostrazione
Um die Summe zu finden, fügen Sie die Progression geschrieben vorwärts auf die gleiche Progression geschrieben in umgekehrter Reihenfolge. Schreiben
$$
\begin{aligned}
S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n , \\[4pt]
S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 .
\end{aligned}
$$
In jeder Spalte ist die Summe gleich, weil die Summe von einer Spalte zur nächsten um $d$ erhöht wird und die untere um $d$ sinkt, also ist jede Spalte $a_1 + a_n$ wert. Die Spalten sind $n$, also ergibt sich die Addition der beiden Zeilen $2 S_n = n\,(a_1 + a_n)$, und die Division durch $2$ hat die Behauptung.
:::
::::

## Geometrische Folgen

:::definizione{#progressione-geometrica titolo="Geometrische Folge"}
Eine geometrische **Progression**ist eine Folge, in der jeder Term aus dem vorhergehenden abgeleitet wird, indem er mit derselben Zahl $q \neq 0$, der so genannten**Rionio**: $a_{n+1} = q\,a_n$ multipliziert wird. Von $a_1$ wird einmal mit $q$ multipliziert, um $a_2$ und $n - 1$ Mal zu erreichen, um $a_n$ zu erreichen, also
$$
a_n = a_1\,q^{\,n - 1} .
$$
Das Verhältnis von zwei aufeinanderfolgenden Termen ist immer $q$; für $a_1 > 0$ steigt die Progression, wenn $q > 1$ und wenn $0 < q < 1$, während für $q < 0$ die Terme zu jedem Schritt wechseln. Mit $a_1 = 1$ und $q = 2$ erhält man beispielsweise $1$, $2$, $4$, $8$ usw., mit $a_1 = 16$ und $q = \dfrac{1}{2}$ erhält man $16$, $8$, $4$, $2$ usw. Die aufeinanderfolgenden Werte einer Kapitalanlage, die Zinserträge zum Zinssatz $i$ erzielt, bilden eine geometrische Folge mit dem Quotienten $1 + i$, wie im Kapitel über Compoundierung, Renten und Amortisation gezeigt.

::grafico{punti="1,1,pieno;2,2,pieno;3,4,pieno;4,8,pieno;5,16,pieno;6,32,pieno" xmin=-1 xmax=7 ymin=-4 ymax=36 nomi="n,aₙ" titolo="Bei $a_1 = 1$ und $q = 2 > 1$ ist jedes Glied doppelt so groß wie das vorherige. Die Folge wächst immer schneller"}

::grafico{punti="1,16,pieno;2,8,pieno;3,4,pieno;4,2,pieno;5,1,pieno;6,0.5,pieno" xmin=-1 xmax=7 ymin=-2 ymax=18 nomi="n,aₙ" titolo="Bei $a_1 = 16$ und $q = \dfrac{1}{2}$ ist jedes Glied halb so groß wie das vorherige. Die Folge fällt gegen $0$"}

:::

::::teorema{#somma-geometrica titolo="Summe der Glieder einer geometrischen Folge"}
Wenn $q \neq 1$, die Summe der ersten $n$ Terme einer geometrischen Folge ist
$$
S_n = a_1 + a_1 q + \dots + a_1 q^{\,n-1} = a_1\,\frac{1 - q^{\,n}}{1 - q} .
$$
Wenn $q = 1$ alle Bedingungen gleich $a_1$ und $S_n = n\,a_1$ sind. So ist die Summe der ersten zehn Potenzen von $2$ die Summe von $10$ Termen mit $a_1 = 1$ und $q = 2$, also
$$
1 + 2 + 4 + \dots + 2^{9} = \frac{1 - 2^{10}}{1 - 2} = 1023 .
$$

:::dimostrazione
Die Idee ist, die Summe mit $q$ zu multiplizieren und zu subtrahieren, so dass fast alle Bedingungen absagen. Es gilt
$$
\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{\,n-1} , \\[4pt]
q\,S_n &= a_1 q + a_1 q^2 + \dots + a_1 q^{\,n-1} + a_1 q^{\,n} .
\end{aligned}
$$
Im Unterschied $S_n - q\,S_n$ bleibt nur die erste und letzte Amtszeit der ersten Zeile, also $(1 - q)\,S_n = a_1\,(1 - q^{\,n})$. Da $q \neq 1$, dividiert durch $1 - q$ gibt die angegebene Formel.
:::
::::

## Grenzwert einer Folge

:::definizione{#limite-successione titolo="Grenzwert einer Folge"}
Die Folge $(a_n)$ **konverges** zur Zahl $L$, geschrieben $\displaystyle\lim_{n \to +\infty} a_n = L$, wenn für jedes $\varepsilon > 0$ ein Index $N$ vorhanden ist, sodass
$$
n > N \implies |a_n - L| < \varepsilon .
$$
Anders ausgedrückt liegen für jede noch so kleine Toleranz $\varepsilon$ ab einem bestimmten Index alle Folgenglieder von $L$ weniger als $\varepsilon$ entfernt. Die Folge **divergiert** gegen $+\infty$, wenn es zu jedem $M$ einen Index $N$ gibt, sodass $a_n > M$ für $n > N$ gilt. Sie überschreitet also ab einem bestimmten Index jede vorgegebene Schranke. Ebenso definiert man die Divergenz gegen $-\infty$. Eine Folge, die weder konvergiert noch gegen unendlich divergiert, heißt hier **unregelmäßig**. Ein Beispiel ist $(-1)^n$ mit den abwechselnden Werten $-1$ und $1$. Für $a_n = \dfrac{1}{n}$ und $L = 0$ gilt die Bedingung $\dfrac{1}{n} < \varepsilon$ für $n > \dfrac{1}{\varepsilon}$. Es genügt also, $N \geq \dfrac{1}{\varepsilon}$ zu wählen, und es folgt $\dfrac{1}{n} \to 0$.

::grafico{punti="1,0.75,pieno;2,1,pieno;3,1.1667,pieno;4,1.2857,pieno;5,1.375,pieno;6,1.4444,pieno;7,1.5,pieno;8,1.5455,pieno;9,1.5833,pieno;10,1.6154,pieno;11,1.6429,pieno;12,1.6667,pieno;13,1.6875,pieno;14,1.7059,pieno;15,1.7222,pieno;16,1.7368,pieno;17,1.75,pieno;18,1.7619,pieno;19,1.7727,pieno" asintoti="y=2" xmin=-3 xmax=21 ymin=-0.2 ymax=2.2 nomi="n,aₙ" titolo="Die Glieder von $a_n = \dfrac{2n + 1}{n + 3}$ wachsen und nähern sich $2$ an, ohne diesen Wert zu erreichen"}

:::

:::teorema{#regole-limiti-successioni titolo="Rechenregeln für Grenzwerte"}
Wenn $a_n \to A$ und $b_n \to B$, mit $A$ und $B$ reellen Zahlen, dann
$$
a_n + b_n \to A + B,
\qquad
a_n\,b_n \to A\,B,
\qquad
\frac{a_n}{b_n} \to \frac{A}{B} \quad (B \neq 0) .
$$
Die gleichen Regeln gelten mit den unendlichen Grenzwerte, wenn das Ergebnis nicht eine unbestimmte Form ist, d. h. eine der Fälle $+\infty - \infty$, $0 \cdot \infty$, $\dfrac{\infty}{\infty}$, $\dfrac{0}{0}$, die von Fall zu Fall gelöst werden müssen; die unbestimmten Beweise und Formen werden im Thema Grenzwerte und Stetigkeit behandelt. Für einen Polynom-Quotient in $n$ wird die höchste Potenz gesammelt; zum Beispiel
$$
\frac{2n + 1}{n + 3} = \frac{n\left(2 + \dfrac{1}{n}\right)}{n\left(1 + \dfrac{3}{n}\right)} = \frac{2 + \dfrac{1}{n}}{1 + \dfrac{3}{n}} \to \frac{2}{1} = 2 ,
$$
Da $\dfrac{1}{n}$ und $\dfrac{3}{n}$ neigen zu $0$.
:::

:::teorema{#successioni-monotone titolo="Konvergenzsatz für monotone Folgen"}
Eine monotone Folge hat immer Grenzwerte. Wenn es sich um eine zunehmende und beschränkte Konvergenz handelt, wenn es sich um eine wachsende und nicht beschränkte Abweichung von $+\infty$, so wird eine abnehmende Reihenfolge mit einer beschränkten Reihenfolge und einer Abweichung von $-\infty$, wenn es nicht ist, konvergiert. Das Theorem folgt der Vollständigkeit der reellen Zahlen, für die auf das Argument der Analysesätze 1 verwiesen wird. Es ist ein Beweis dafür, dass einen Grenzwert auch dann existiert, wenn man sie nicht direkt berechnen kann. Zum Beispiel ist die Folge $a_n = \dfrac{2n + 1}{n + 3}$ immer größer und beschränkt, also konvergiert, und für die Berechnungsregeln ist sein Grenzwert $2$.
:::

::::teorema{#limite-potenza titolo="Grenzwert der geometrischen Folge"}
Für die Folge $q^{\,n}$ haben wir
$$
\lim_{n \to +\infty} q^{\,n} =
\begin{cases}
+\infty & \text{falls } q > 1 , \\[4pt]
1 & \text{falls } q = 1 , \\[4pt]
0 & \text{falls } -1 < q < 1 ,
\end{cases}
$$
Und für $q \leq -1$ ist die Folge unregulär, weil seine Bedingungen ändern Vorzeichen an jedem Schritt und ihr Betrag nicht auf $0$. Von dem Wert von $q$ hängt somit der Rand einer geometrischen Folge $a_1 q^{\,n-1}$; z.B. $\left( \dfrac{3}{2} \right)^{n} \to +\infty$, während $\left( \dfrac{2}{3} \right)^{n} \to 0$.

::grafico{punti="1,-1,pieno;2,1,pieno;3,-1,pieno;4,1,pieno;5,-1,pieno;6,1,pieno;7,-1,pieno;8,1,pieno;9,-1,pieno;10,1,pieno" xmin=-2 xmax=12 ymin=-2 ymax=2 nomi="n,aₙ" titolo="Für $q = -1$ nimmt die Folge $(-1)^n$ abwechselnd die Werte $-1$ und $1$ an und hat daher keinen Grenzwert"}

:::dimostrazione
Für $q > 1$ schreiben wir $q = 1 + h$ mit $h > 0$. Durch Bernoullis Ungleichung, $(1 + h)^n \geq 1 + n h$ für jeden $n$, wie folgt durch die Erweiterung der Potenz und Beibehaltung der ersten beiden Terme. Die rechte Seite überschreitet jeden Schwellenwert, da $n$ wächst, so dass $q^{\,n}$ auch auf $+\infty$ abweicht. Für $0 < |q| < 1$ ist die Zahl $\dfrac{1}{|q|}$ größer als $1$, also $\left( \dfrac{1}{|q|} \right)^{n} \to +\infty$ und seine gegenseitige $|q|^{\,n}$ strebt gegen $0$; die Gleichheit $|q^{\,n}| = |q|^{\,n}$ gibt dann $q^{\,n} \to 0$. Für $q = 0$ und $q = 1$ ist die Folge konstant.
:::
::::

## Zahlenreihen

:::definizione{#serie titolo="Zahlenreihe"}
Bei einer Folge $(a_k)$ ist die **Reihe**$\displaystyle\sum_{k=1}^{\infty} a_k$ der Grenzwert, wenn sie existiert, der Folge von**partialen Summen**
$$
S_n = a_1 + a_2 + \dots + a_n = \sum_{k=1}^{n} a_k .
$$
Die Reihe **konvergiert**und hat**Summe**$S$ wenn $S_n \to S$ mit $S$ real;**vergiert**wenn $S_n \to +\infty$ oder $S_n \to -\infty$; ist**irregulär** wenn $(S_n)$ nicht beschränkt ist. Die Summe der unendlichen positiven Glieder kann eine endgültige Zahl sein. Zum Beispiel hat die Reihe $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ Partialsummen $S_n = 1 - \dfrac{1}{2^n}$, die bei $1$ liegen, so dass die Reihe konvergiert und $1$ Summe hat.

::grafico{punti="1,0.5,pieno;2,0.75,pieno;3,0.875,pieno;4,0.9375,pieno;5,0.96875,pieno;6,0.984375,pieno;7,0.9921875,pieno;8,0.99609375,pieno;9,0.998046875,pieno;10,0.9990234375,pieno" asintoti="y=1" xmin=-2 xmax=12 ymin=-0.1 ymax=1.2 nomi="n,Sₙ" titolo="Die Partialsummen der Reihe $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \dots$ sind $1 - \dfrac{1}{2^n}$ und nähern sich $1$ an"}

:::

::::teorema{#condizione-necessaria titolo="Notwendige Bedingung für Konvergenz"}
Wenn die Reihe $\displaystyle\sum_{k=1}^{\infty} a_k$ zusammenläuft, dann $a_k \to 0$.

Die Bedingung wird vor allem zum Ausschluss von Konvergenz verwendet, da die Reihe nicht konvergiert, wenn das allgemeine Glied nicht auf $0$ beschränkt ist. Für die Reihe $\displaystyle\sum_{k=1}^{\infty} \frac{k}{k + 1}$ liegt das allgemeine Glied bei $1$, so dass die Reihe nicht konvergiert; da die Terme positiv sind, wachsen die Partialsummen und die Reihe divergiert sich auf $+\infty$.

:::dimostrazione
Jeder Term ist der Unterschied von zwei aufeinanderfolgenden Partialsummen, $a_n = S_n - S_{n-1}$. Wenn die Reihe $S$ ergibt, neigen beide Partialsummen zu $S$, weil $S_{n-1}$ die gleiche Reihenfolge wie ein Platz verschoben ist, dann $a_n \to S - S = 0$.
:::
::::

:::attenzione
Die Bedingung $a_k \to 0$ ist für Konvergenz *notwendig*, aber sie ist *nicht ausreichend*. Das allgemeine Glied der harmonischen Reihe $\displaystyle\sum_{k=1}^{\infty} \frac{1}{k}$ nähert sich $0$, doch die Reihe unterscheidet sich von $+\infty$. Die Terme in Blöcke zu gruppieren, die bei den Befugnissen von $2$ enden
$$
1 + \frac{1}{2} + \left( \frac{1}{3} + \frac{1}{4} \right) + \left( \frac{1}{5} + \dots + \frac{1}{8} \right) + \dots
\;\geq\;
1 + \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \dots ,
$$
weil der Block, der bei $\dfrac{1}{2^{m}}$ endet, $2^{m-1}$ Terme enthält, jeder mindestens $\dfrac{1}{2^{m}}$, also seine Summe mindestens $2^{m-1} \cdot \dfrac{1}{2^{m}} = \dfrac{1}{2}$ beträgt; zum Beispiel $\dfrac{1}{3} + \dfrac{1}{4} \geq \dfrac{2}{4}$. Die Partialsummen überschreiten somit jeden Schwellenwert, auch wenn sie sehr langsam wachsen.

::grafico{punti="1,1.0000,pieno;2,1.5000,pieno;3,1.8333,pieno;4,2.0833,pieno;5,2.2833,pieno;6,2.4500,pieno;7,2.5929,pieno;8,2.7179,pieno;9,2.8290,pieno;10,2.9290,pieno;11,3.0199,pieno;12,3.1032,pieno;13,3.1801,pieno;14,3.2516,pieno;15,3.3182,pieno;16,3.3807,pieno;17,3.4396,pieno;18,3.4951,pieno;19,3.5477,pieno;20,3.5977,pieno;21,3.6454,pieno;22,3.6908,pieno;23,3.7343,pieno;24,3.7760,pieno;25,3.8160,pieno;26,3.8544,pieno;27,3.8915,pieno;28,3.9272,pieno;29,3.9617,pieno;30,3.9950,pieno" xmin=-4 xmax=32 ymin=-0.5 ymax=4.5 nomi="n,Sₙ" titolo="Die Partialsummen der harmonischen Reihe wachsen langsam, etwa $S_{30} \approx 3{,}99$, haben aber keinen endlichen Grenzwert"}

:::

## Geometrische Reihe

::::teorema{#serie-geometrica titolo="Geometrische Reihe"}
Die geometrische Reihe mit dem Anfangsglied $a \neq 0$ und dem Quotienten $q$,
$$
\sum_{k=0}^{\infty} a\,q^{\,k} = a + a q + a q^2 + \dots ,
$$
konvergiert, wenn und nur, wenn $-1 < q < 1$, und in diesem Fall hat es Summe
$$
\sum_{k=0}^{\infty} a\,q^{\,k} = \frac{a}{1 - q} .
$$
Für $q \geq 1$ divergiert sie (bis $+\infty$ wenn $a > 0$, bis $-\infty$ wenn $a < 0$), und für $q \leq -1$ hat sie weder eine endliche noch eine unendliche Grenzwert. Die Wiederholungsdezimalzahl $0{,}\overline{3} = \dfrac{3}{10} + \dfrac{3}{100} + \dots$ ist die Reihe mit $a = \dfrac{3}{10}$ und $q = \dfrac{1}{10}$, also entspricht sie $\dfrac{3}{10} \cdot \dfrac{1}{1 - \frac{1}{10}} = \dfrac{3}{10} \cdot \dfrac{10}{9} = \dfrac{1}{3}$.

:::dimostrazione
Für $q \neq 1$ ist die Summe der ersten $n$ Terme die Summe einer geometrischen Folge, $S_n = a\,\dfrac{1 - q^{\,n}}{1 - q}$. Für $-1 < q < 1$ haben wir $q^{\,n} \to 0$ am Rand der geometrischen Folge, also $S_n \to \dfrac{a}{1 - q}$. Für $q > 1$ haben wir $q^{\,n} \to +\infty$ und $1 - q < 0$, also divergiert $S_n$ mit dem Vorzeichen $a$; für $q = 1$ haben wir $S_n = n\,a$, die in der gleichen Weise auseinandergehen. Für $q \leq -1$ hat die Folge $q^{\,n}$ weder eine endliche noch eine unendliche Grenzwert, und dasselbe gilt für $S_n$.
:::
::::

:::esempio{titolo="Wert einer ewigen Rente"}
Eine ewige Rente zahlt $500$ Euro am Ende jedes Jahres, für immer. Zum Jahreszins von $5\%$, eine verfügbare Summe zwischen $k$ Jahre gilt heute $500 \cdot 1{,}05^{-k}$, weil sie heute investieren diese Zahl an $5\%$ Kombination wird erreicht $500$ Euro zwischen $k$ Jahre. Der Barwert der Beständigkeit ist die Summe dieser Barwerte, eine geometrische Reihe mit dem Anfangsglied $a = \dfrac{500}{1{,}05}$ und einem Quotienten $q = \dfrac{1}{1{,}05} < 1$:
$$
\sum_{k=1}^{\infty} \frac{500}{1{,}05^{k}} = \frac{\dfrac{500}{1{,}05}}{1 - \dfrac{1}{1{,}05}} = \frac{500}{1{,}05 - 1} = \frac{500}{0{,}05} = 10\,000 \text{ Euro} .
$$
Im allgemeinen beträgt der Barwert einer ständigen Rente von $R$ zum Satz $i$ $\dfrac{R}{i}$; die Renten werden im Thema Finanzmathematik behandelt.
:::

## Die Zahl e

:::teorema{#numero-e titolo="Die Zahl e"}
Die Folge $a_n = \left( 1 + \dfrac{1}{n} \right)^{n}$ wird immer größer und beschränkt, so dass sie zusammenläuft. Sein Grenzwert wird durch $e$ bezeichnet:
$$
e = \lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} \approx 2{,}71828 .
$$
Die ersten Werte sind $a_1 = 2$, $a_2 = 2{,}25$, $a_{10} \approx 2{,}5937$, $a_{100} \approx 2{,}7048$, $a_{1000} \approx 2{,}7169$. Monotonie und Beschränktheit zeigen sich dadurch, dass man die Potenz mit Newtons Binom entwickelt; sie nehmen sich hier an. Die Zahl $e$ erscheint, wenn die Zinsen immer häufiger steigen. Zum nominalen Jahreszins von $12\%$ monatlich wird der Satz von $1\%$ und $1000$ EUR nach einem Jahr zu $1000 \cdot 1{,}01^{12} \approx 1126{,}83$ EUR angewandt; das Kapital wird in $n$ Perioden aufgeteilt und wird zu $1000 \left( 1 + \dfrac{0{,}12}{n} \right)^{n}$, die sich bei einem Anstieg von $n$ EUR auf $1000\,e^{0{,}12} \approx 1127{,}50$ EUR belaufen. Es ist die stetige Verzinsung, die in der Frage der Finanzmathematik wieder aufgenommen wird.

::grafico{punti="1,2.0000,pieno;2,2.2500,pieno;3,2.3704,pieno;4,2.4414,pieno;5,2.4883,pieno;6,2.5216,pieno;7,2.5465,pieno;8,2.5658,pieno;9,2.5812,pieno;10,2.5937,pieno;11,2.6042,pieno;12,2.6130,pieno;13,2.6206,pieno;14,2.6272,pieno;15,2.6329,pieno;16,2.6379,pieno;17,2.6424,pieno;18,2.6464,pieno;19,2.6500,pieno;20,2.6533,pieno" asintoti="y=2.71828" xmin=-3 xmax=22 ymin=-0.3 ymax=3.2 nomi="n,aₙ" titolo="Die Glieder von $\left( 1 + \dfrac{1}{n} \right)^{n}$ steigen ab $2$ und nähern sich $e \approx 2{,}718$"}

:::
