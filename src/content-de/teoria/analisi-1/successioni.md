---
titolo: "Zahlenfolgen"
sommario: "Was bedeutet es, dass eine Folge einen Grenzwert hat? Welche Sätze helfen bei seiner Berechnung, wie vergleicht man das Wachstum unbeschränkt wachsender Folgen und was garantiert der Satz von Bolzano-Weierstraß?"
---

## Folgen und Grenzwerte

Eine Folge ist eine geordnete und unendliche Liste von reellen Zahlen. Der Grenzwert beschreibt den Wert, den die Terme mit dem Wachstum des Index angehen.

:::definizione{#successione titolo="Folge"}
Eine **Nachfolge** von reellen Zahlen ist eine Funktion $a : \mathbb{N} \to \mathbb{R}$. Der Wert bei $n$ wird $a_n$ geschrieben und wird als **term** des Index $n$ bezeichnet; die Reihenfolge wird durch $(a_n)$ bezeichnet. Eine Folge kann auch nur für $n \geq n_0$ definiert werden, als $a_n = \dfrac{1}{n}$ für $n \geq 1$.

- $a_n = \dfrac{1}{n}$ hat Termine $1, \dfrac{1}{2}, \dfrac{1}{3}, \dots$
- $a_n = (-1)^n$ hat $1, -1, 1, -1, \dots$ mal $n \geq 0$.
- $a_n = n^2$ hat Termine $0, 1, 4, 9, \dots$

Eine Eigenschaft gilt **endgültig**, wenn es $N \in \mathbb{N}$ gibt, so dass die Eigenschaft für jeden $n > N$ gilt. Zum Beispiel gilt $n^2 > 100$ endgültig, weil es für jeden $n > 10$ gilt. Der Grenzwert hängt von der *nur* aus, was definitiv geschieht: Ändern einer endlichen Anzahl von Bedingungen ändert es nicht.
:::

:::definizione{#limite-finito titolo="Endlicher Grenzwert"}
Schreiben $\displaystyle\lim_{n \to +\infty} a_n = L$, mit $L \in \mathbb{R}$, wenn für jede $\varepsilon > 0$ es gibt $N \in \mathbb{N}$ so dass
$$
|a_n - L| < \varepsilon \qquad \text{für alle } n > N .
$$
Die Zahl $\varepsilon$ ist die maximale Entfernung, die von $L$ erlaubt ist, während $N$ der Index ist, über den *alle* die Terme diese Entfernung respektieren. Mit anderen Worten, jedoch wird ein Streifen $(L - \varepsilon, L + \varepsilon)$ gewählt, zu dem schließlich die Terme der Sequenz gehören. In der Regel hängt $N$ von $\varepsilon$ ab: ein engerer Streifen entspricht einem größeren $N$ Index.

::grafico{punti="1,0.0000,pieno;2,1.5000,pieno;3,0.6667,pieno;4,1.2500,pieno;5,0.8000,pieno;6,1.1667,pieno;7,0.8571,pieno;8,1.1250,pieno;9,0.8889,pieno;10,1.1000,pieno;11,0.9091,pieno;12,1.0833,pieno;13,0.9231,pieno;14,1.0714,pieno;15,0.9333,pieno;16,1.0625,pieno" asintoti="y=1.2;y=0.8" xmin=-1 xmax=17 ymin=-0.3 ymax=1.8 nomi="n,a" titolo="Die Folge $a_n = 1 + \dfrac{(-1)^n}{n}$ hat den Grenzwert $1$. Für $\varepsilon = 0{,}2$ liegen die Glieder zwischen den Geraden $y = 0{,}8$ und $y = 1{,}2$ für alle $n > 5$"}

:::

:::esempio{titolo="Nachweis mithilfe der Definition"}
Es ist festzustellen, dass $\displaystyle\lim_{n \to +\infty} \frac{2n + 1}{n} = 2$. $\varepsilon > 0$, es hat
$$
\left| \frac{2n + 1}{n} - 2 \right| = \frac{1}{n} < \varepsilon
\quad\Longleftrightarrow\quad n > \frac{1}{\varepsilon} .
$$
Die Ungleichung gilt also für jeden $n > N$, indem man als $N$ eine natürliche Zahl von $\dfrac{1}{\varepsilon}$ oder mehr wählt. Mit $\varepsilon = \dfrac{1}{100}$ reicht es $N = 100$.
:::

:::definizione{#limite-infinito titolo="Unendlicher Grenzwert"}
Schreiben $\displaystyle\lim_{n \to +\infty} a_n = +\infty$ wenn für jede $M > 0$ es gibt $N \in \mathbb{N}$ so dass $a_n > M$ für alle $n > N$. Schreiben $\displaystyle\lim_{n \to +\infty} a_n = -\infty$ wenn für jede $M > 0$ es gibt $N$ so dass $a_n < -M$ für alle $n > N$. Die Zahl $M$ ist eine willkürliche Schwelle: das Glieden überschreiten sie endgültig, obwohl sie gewählt wurde.

Für $a_n = n^2$ und $M > 0$ es gilt $n^2 > M$ für alle $n > \sqrt{M}$, also $n^2 \to +\infty$.
:::

:::definizione{#carattere titolo="Konvergente, bestimmt divergente und unbestimmt divergente Folgen"}
Eine Folge ist **konvergierend**, wenn sie eine Endgrenze hat, **divergierend**, wenn sie einen Grenzwert von $+\infty$ oder $-\infty$, **unbestimmt** (oder unregelmäßig) hat, wenn sie keinen Grenzwert hat. Eine $0$-Konvergenzfolge heißt **unendlich**. Das **Verhalten** einer Sequenz zu bestimmen bedeutet, zu bestimmen, in welche der drei Fälle sie fällt.

- $a_n = \dfrac{1}{n}$ ist konvergent, mit einem Grenzwert von $0$.
- $a_n = n^2$ ist bei $+\infty$ unterschiedlich.
- $a_n = (-1)^n$ ist unbestimmt, da die gleichen Indexwerte $1$ und die ungeraden Indexwerte $-1$ wert sind und daher keine Streifen mit einer Breite von weniger als $2$ sie alle endgültig enthalten.
:::

## Eindeutigkeit des Grenzwerts und beschränkte Folgen

Die beiden Theoretiker in diesem Abschnitt sind die ersten Konsequenzen der Definition. Die zweite Bedingung *notwendig* für Konvergenz.

::::teorema{#unicita-del-limite titolo="Eindeutigkeit des Grenzwerts"}
Wenn eine Sequenz ein Limit hat, ist das Limit **unique**. Deshalb wird $\lim a_n = L$ mit dem gleichen Vorzeichen geschrieben.

:::dimostrazione
Das Argument ist durch Widerspruch, indem man zwei disjoint Streifen um die beiden Grenzwerten. Es sind $L_1 \neq L_2$ zwei endliche Grenzwerte von $(a_n)$ und $\varepsilon = \dfrac{|L_1 - L_2|}{2} > 0$. Es gibt $N_1$ und $N_2$ so dass $|a_n - L_1| < \varepsilon$ für $n > N_1$ und $|a_n - L_2| < \varepsilon$ für $n > N_2$. Für $n > \max\{N_1, N_2\}$ gilt beides, also für dreieckige Ungleichung
$$
|L_1 - L_2| \leq |L_1 - a_n| + |a_n - L_2| < 2\varepsilon = |L_1 - L_2| ,
$$
das ist **absurd**. Wenn eine der beiden Grenzwerten unendlich ist, ist das Argument dasselbe: Die Terme können nicht größer als $M$ sein und gleichzeitig in einem gebundenen Streifen enthalten.
:::
::::

:::definizione{#successione-limitata titolo="Beschränkte Folge"}
$(a_n)$ ist **bounded overside**, wenn es $M \in \mathbb{R}$ mit $a_n \leq M$ für alle $n$, **bounded unten**, wenn es $m$ mit $a_n \geq m$ für alle $n$. Es ist **bounded**, wenn es sowohl über beschränkt und unter beschränkt ist, das heißt, wenn es $K > 0$ solcher $|a_n| \leq K$ für jeden $n$.

- $a_n = (-1)^n$ ist beschränkt, mit $|a_n| \leq 1$.
- $a_n = n^2$ ist weniger streng durch $0$ und *nicht* ist überdurchschnittlich beschränkt.
- $a_n = \dfrac{n}{n + 1}$ ist beschränkt, weil $0 \leq a_n < 1$.
:::

::::teorema{#convergente-limitata titolo="Jede konvergente Folge ist beschränkt"}
Wenn $(a_n)$ konvergent ist, dann ist es **bounded**. Folglich ist eine Folge *nicht* beschränktes nicht konvergieren kann: $a_n = n^2$ und $a_n = (-1)^n n$ Sie sind nicht konvergent.

:::dimostrazione
Über einen bestimmten Index hinaus liegen die Terme in einem Streifen um der Grenzwert; die vorhergehenden Terme sind endlich viele. Sowohl $a_n \to L$. Mit $\varepsilon = 1$ gibt es $N$ so viele, dass $|a_n - L| < 1$ pro $n > N$, also für diese Indizes
$$
|a_n| \leq |a_n - L| + |L| < 1 + |L| .
$$
Die Terme $a_1, \dots, a_N$ sind in der Endnummer, also die Zahl
$$
K = \max\{ |a_1|, \dots, |a_N|, 1 + |L| \}
$$
$|a_n| \leq K$ für **jeden** $n$.
:::
::::

:::attenzione
Das Konversum des Theorems ist falsch: eine beschränkte Sequenz kann keinen Grenzwert haben. Die Folge $a_n = (-1)^n$ ist beschränkt und unbestimmt. Beschränktheit ist eine Bedingung *notwendig* für die Konvergenz und *hinreichend*.
:::

## Rechenregeln für Grenzwerte und unbestimmte Formen

Die Definition von $\varepsilon$ und $N$ ist unbequem zu berechnen. Die folgenden Theoreme reduzieren der Grenzwert eines Ausdrucks auf der Grenzwertn der Sequenzen, die ihn komponieren.

:::teorema{#algebra-dei-limiti titolo="Grenzwerte von Summen, Produkten und Quotienten"}
Wenn $a_n \to a$ und $b_n \to b$, mit $a, b \in \mathbb{R}$, dann
$$
a_n + b_n \to a + b, \qquad a_n\, b_n \to a\, b, \qquad \frac{a_n}{b_n} \to \frac{a}{b} \quad (b \neq 0) .
$$
Außerdem $|a_n| \to |a|$ und, wenn $a_n \geq 0$, $\sqrt{a_n} \to \sqrt{a}$. Der Beweisen folgen der dreieckigen Definition und der Ungleichung und lassen sich nicht mehr verwirklichen. Die Regeln gelten für unendliche Grenzwerte mit $a \in \mathbb{R}$:
$$
\begin{gathered}
a + (+\infty) = +\infty, \qquad (+\infty) + (+\infty) = +\infty, \qquad \frac{a}{\pm\infty} = 0, \\[6pt]
a \cdot (+\infty) = +\infty \ \text{ falls } a > 0, \qquad a \cdot (+\infty) = -\infty \ \text{ falls } a < 0 .
\end{gathered}
$$
Wenn $a_n \to 0$ und $a_n > 0$ endgültig, dann $\dfrac{1}{a_n} \to +\infty$.
:::

:::definizione{#forme-indeterminate titolo="Unbestimmte Formen"}
Die bisherigen Regeln geben keine Werte für Kombinationen
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{\infty}{\infty}, \qquad \frac{0}{0}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0} .
$$
In einer **unbestimmte Form** Der Grenzwert hängt von den Folgen ab, die daran beteiligt sind, und wird nach der Umwandlung des Ausdrucks berechnet. Zum Beispiel $a_n = n$ und $b_n = n^2$ und die Beziehungen auseinander gehen $\dfrac{a_n}{b_n}$, $\dfrac{b_n}{a_n}$, $\dfrac{2a_n}{a_n}$ streben jeweils gegen $0$, a $+\infty$ und $2$.
:::

:::esempio{titolo="Quotient von Polynomen in n"}
$$
\lim_{n \to +\infty} \frac{3n^2 - n}{2n^2 + 5}
= \lim_{n \to +\infty} \frac{n^2 \left( 3 - \dfrac{1}{n} \right)}{n^2 \left( 2 + \dfrac{5}{n^2} \right)}
= \frac{3 - 0}{2 + 0} = \frac{3}{2}
$$
Das Verhältnis ist in Form $\dfrac{\infty}{\infty}$. Im Zähler und im Nenner klammert man aus **Höchstleistung**; das Glieden $\dfrac{1}{n}$ und $\dfrac{5}{n^2}$ Der Grenzwert ist das Verhältnis der Koeffizienten mit dem höchsten Grad.
:::

:::esempio{titolo="Differenz zweier unendlich großer Terme mit einer Wurzel"}
$$
\begin{aligned}
\sqrt{n^2 + n} - n
&= \frac{\left( \sqrt{n^2 + n} - n \right)\left( \sqrt{n^2 + n} + n \right)}{\sqrt{n^2 + n} + n} \\[6pt]
&= \frac{n}{\sqrt{n^2 + n} + n}
= \frac{1}{\sqrt{1 + \dfrac{1}{n}} + 1} \to \frac{1}{2}
\end{aligned}
$$
Der Unterschied ist in Form $+\infty - \infty$. Durch Multiplikation und Division mit der Summe $\sqrt{n^2 + n} + n$ wird der Zähler $(n^2 + n) - n^2 = n$; dann teilt er sich durch $n$.
:::

## Vergleichssätze

Diese Theoreme leiten Informationen über eine Sequenz ab, indem sie sie mit anderen vergleichen, deren Grenzwert bekannt ist. Sie dienen, wenn der Ausdruck von $a_n$ nicht für die direkte Berechnung geeignet ist.

::::teorema{#permanenza-del-segno titolo="Vorzeichenerhaltung"}
Wenn $a_n \to L$ mit $L > 0$ oder $L = +\infty$, dann $a_n > 0$ **endgültig**. Ebenso, wenn $L < 0$ oder $L = -\infty$, dann $a_n < 0$ endgültig.

:::dimostrazione
Sie wählen einen Streifen um $L$, der nicht $0$ enthält. Für $L$ endliche und positive gilt die Definition mit $\varepsilon = \dfrac{L}{2} > 0$: Es gibt $N$ so, dass $|a_n - L| < \dfrac{L}{2}$ für jeden $n > N$, dann
$$
a_n > L - \frac{L}{2} = \frac{L}{2} > 0 \qquad \text{für alle } n > N .
$$
Für $L = +\infty$ gilt die Definition mit $M = 1$.
:::
::::

:::osservazione
Aus dem Satz folgt, dass aus $a_n \geq 0$ für alle hinreichend großen Indizes und $a_n \to L$ auch $L \geq 0$ folgt. Wäre nämlich $L < 0$, so wären alle Folgenglieder ab einem bestimmten Index negativ. Wenden wir dies auf $b_n - a_n$ an, so ergibt sich aus $a_n \leq b_n$ für alle hinreichend großen Indizes sowie $a_n \to a$ und $b_n \to b$ die Ungleichung $a \leq b$. Eine strenge Ungleichung bleibt beim Grenzübergang *nicht* unbedingt streng. So gilt $\dfrac{1}{n} > 0$ für jedes $n$, der Grenzwert ist jedoch $0$.
:::

::::teorema{#teorema-dei-carabinieri titolo="Einschließungssatz"}
$(a_n)$, $(b_n)$, $(c_n)$
$$
\begin{cases}
a_n \leq b_n \leq c_n \quad \text{für alle hinreichend großen Argumente} \\[4pt]
a_n \to L \ \text{ und } \ c_n \to L, \quad L \in \mathbb{R}
\end{cases}
$$
Dann $b_n \to L$. Theorem berechnet der Grenzwert von $b_n$ ohne den Ausdruck zu benutzen: zwei Erbsen mit *selbst* Sie müssen sie einsperren.

:::dimostrazione
Die beiden äußeren Sequenzen liegen schließlich im Streifen $(L - \varepsilon, L + \varepsilon)$, also auch zwischen ihnen. $\varepsilon > 0$, $N_1$ und $N_2$ sind so festgelegt, dass $a_n > L - \varepsilon$ für $n > N_1$ und $c_n < L + \varepsilon$ für $n > N_2$ ein Index von $N_3$ ist, über den $a_n \leq b_n \leq c_n$ liegt. Für $n > \max\{N_1, N_2, N_3\}$ gilt
$$
L - \varepsilon < a_n \leq b_n \leq c_n < L + \varepsilon ,
$$
$|b_n - L| < \varepsilon$.
:::
::::

:::teorema{#confronto-divergenti titolo="Vergleichssatz für bestimmt divergente Folgen"}
Wenn $a_n \leq b_n$ endgültig $a_n \to +\infty$, dann $b_n \to +\infty$. Wenn $a_n \leq b_n$ endgültig $b_n \to -\infty$, dann $a_n \to -\infty$. Mit unendlichen Grenzwerte *eine* ist Ungleichung genug: $M > 0$ fixiert, von $a_n > M$ schließlich folgt es, dass $b_n \geq a_n > M$ schließlich.

Zum Beispiel $n + \sin n \geq n - 1$ für jeden $n$ und $n - 1 \to +\infty$, also $n + \sin n \to +\infty$.
:::

::::teorema{#limitata-per-infinitesima titolo="Produkt aus einer beschränkten Folge und einer Nullfolge"}
Wenn $(a_n)$ beschränkt ist und $b_n \to 0$, dann $a_n\, b_n \to 0$. Das Theorem gilt auch dann, wenn $(a_n)$ keinen Grenzwert hat, und daher kann das Theorem am Limit eines Erzeugnisses nicht verwendet werden.

:::dimostrazione
Der beschränkte Faktor wird mit einer Konstante erhöht, die das Produkt nicht daran hindert, klein zu werden. Sowohl $K > 0$ als auch $|a_n| \leq K$ pro $n$. Fest $\varepsilon > 0$, da $b_n \to 0$ es gibt $N$ so dass $|b_n| < \dfrac{\varepsilon}{K}$ für alle $n > N$. Also für $n > N$
$$
|a_n\, b_n| = |a_n| \cdot |b_n| < K \cdot \frac{\varepsilon}{K} = \varepsilon .
$$
:::
::::

:::esempio
$$
\lim_{n \to +\infty} \frac{\sin n}{n} = 0
$$
Die Folge $\sin n$ ist beschränkt, weil $|\sin n| \leq 1$, und $\dfrac{1}{n} \to 0$. Durch das Theorem ist das Produkt $\sin n \cdot \dfrac{1}{n}$ **unendlich**, obwohl $\sin n$ keinen Grenzwert hat.

::grafico{f="1/x+0*sqrt(x-1);-1/x+0*sqrt(x-1)" punti="1,0.8415,pieno;2,0.4546,pieno;3,0.0470,pieno;4,-0.1892,pieno;5,-0.1918,pieno;6,-0.0466,pieno;7,0.0939,pieno;8,0.1237,pieno;9,0.0458,pieno;10,-0.0544,pieno;11,-0.0909,pieno;12,-0.0447,pieno;13,0.0323,pieno;14,0.0708,pieno;15,0.0434,pieno;16,-0.0180,pieno;17,-0.0566,pieno;18,-0.0417,pieno;19,0.0079,pieno;20,0.0456,pieno" xmin=-1 xmax=21 ymin=-1.1 ymax=1.1 nomi="n,a" legenda="a = \dfrac{1}{n};a = -\dfrac{1}{n}" titolo="Die Folgenglieder $\dfrac{\sin n}{n}$ liegen zwischen $-\dfrac{1}{n}$ und $\dfrac{1}{n}$, die beide gegen $0$ streben"}

:::

## Monotone Folgen

Für eine willkürliche Sequenz ist die Existenz der Grenzwert nicht garantiert. Für monotone Sequenzen ist es immer, und das macht es möglich, zu beweisen, dass einen Grenzwert existiert, auch wenn sie nicht berechnet werden kann.

:::definizione{#successione-monotona titolo="Monotone Folge"}
$(a_n)$ ist **wuchs**wenn $a_n \leq a_{n+1}$ für jeden $n$,**sehr aufsteigen** wenn $a_n < a_{n+1}$ für jeden $n$. Es ist **abnehmend** wenn $a_n \geq a_{n+1}$ für jede $n$, strikt mit der strengen Ungleichung. Eine zunehmende oder abnehmende Sequenz wird **monoton** genannt. Die Monotonie tritt durch die Untersuchung der Vorzeichen von $a_{n+1} - a_n$ oder, wenn die Terme positiv sind, durch den Vergleich des Verhältnisses $\dfrac{a_{n+1}}{a_n}$ mit $1$ auf.

Für $a_n = \dfrac{n}{n + 1}$ gilt
$$
a_{n+1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{1}{(n + 1)(n + 2)} > 0 ,
$$
Die Folge ist also streng monoton steigend.
:::

::::teorema{#successioni-monotone titolo="Konvergenzsatz für monotone Folgen"}
Jede monotone Sequenz **hat einen Grenzwert**. Genauer gesagt, wenn $(a_n)$ wächst,
$$
\lim_{n \to +\infty} a_n = \sup \{ a_n : n \in \mathbb{N} \} ,
$$
$(a_n)$ konvergiert, wenn sie höher ist und sich auf $+\infty$ unterscheidet, wenn sie nicht größer ist. Wenn $(a_n)$ sinkt, ist der Grenzwert das Infimum der Terme. Insbesondere ist eine monotone und gegrenzende Sequenz **konvergent**.

:::dimostrazione
Die Terme nähern sich ihrem höheren Extrem und lassen sich bei Monotonie nicht mehr davon entfernen. $(a_n)$ sei größer und übergrenzer und $L = \sup \{ a_n \}$, die existiert und endlich ist durch die **Vollständigkeit** von $\mathbb{R}$. $\varepsilon > 0$, die Zahl $L - \varepsilon$ ist kein Überschuß, so gibt es einen Index $N$ mit $a_N > L - \varepsilon$. Für $n > N$ gibt Monotonie $a_n \geq a_N$, und $L$ ist ein Übergewicht, also
$$
L - \varepsilon < a_N \leq a_n \leq L < L + \varepsilon ,
$$
$|a_n - L| < \varepsilon$. Wenn $(a_n)$ nicht überdurchschnittlich beschränkt ist, besteht $M > 0$ $N$ mit $a_N > M$, also $a_n \geq a_N > M$ für $n > N$ und $a_n \to +\infty$. Der Fall wird durch Anwendung des Ergebnisses auf $(-a_n)$ ermittelt.
:::
::::

:::richiamo{titolo="Charakterisierung des Supremums"}
$L = \sup A$ wenn und nur wenn $L$ eine Erhöhung von $A$ und für jede $\varepsilon > 0$ gibt es $x \in A$ mit $x > L - \varepsilon$.
:::

:::esempio{titolo="Eine rekursiv definierte Folge"}
Sowohl $a_1 = 1$ als auch $a_{n+1} = \sqrt{2 + a_n}$. Durch Induktion tritt $0 < a_n < 2$ auf, die $a_1$ und, wenn $a_n < 2$, dann $a_{n+1} = \sqrt{2 + a_n} < \sqrt{4} = 2$. Die Reihenfolge wird immer größer, weil
$$
a_{n+1} > a_n \iff 2 + a_n > a_n^2 \iff (a_n - 2)(a_n + 1) < 0 ,
$$
Und die letzte Ungleichung gilt für $0 < a_n < 2$. Durch das **monotone Sequenzsatz** existiert das Limit $L$ und ist endlich. Der Grenzwert in der Relation $a_{n+1}^2 = 2 + a_n$ ist $L^2 = 2 + L$, d.h. $L = 2$ oder $L = -1$; seit $a_n > 0$ ist der Grenzwert $L = 2$.
:::

## Die Zahl e

Das monotone Sequenztheorem ermöglicht es, die Zahl $e$ als Grenzwert einer Sequenz zu definieren, deren Grenzwert im Voraus nicht bekannt ist.

::::teorema{#numero-e titolo="Die Eulersche Zahl"}
Die Folge
$$
a_n = \left( 1 + \frac{1}{n} \right)^{n}, \qquad n \geq 1,
$$
wird streng erhöht und beschränkt, mit $2 \leq a_n < 4$, daher ist es **konvergent**. Der Grenzwert ist mit $e$ bezeichnet und wird **Napiers Nummer** (oder Eulers Nummer) genannt:
$$
e = \lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} .
$$
Die Zahl $e$ ist irrational und ist $2{,}71828\ldots$ wert Es ist die Grundlage der natürlichen Logarithmen und exponentiellen Funktion $e^x$.

::grafico{punti="1,2.0000,pieno;2,2.2500,pieno;3,2.3704,pieno;4,2.4414,pieno;5,2.4883,pieno;6,2.5216,pieno;7,2.5465,pieno;8,2.5658,pieno;9,2.5812,pieno;10,2.5937,pieno;11,2.6042,pieno;12,2.6130,pieno;13,2.6206,pieno;14,2.6272,pieno" asintoti="y=2.7183" xmin=-1 xmax=15 ymin=-0.3 ymax=3.3 nomi="n,a" titolo="Die Folgenglieder $\left(1 + \dfrac{1}{n}\right)^{n}$ wachsen und bleiben unterhalb der Geraden $y = e$"}

:::dimostrazione
Zwei aufeinander folgende Terme werden mit **Bernoullis Ungleichung** verglichen. Für $n \geq 2$
$$
\begin{aligned}
\frac{a_n}{a_{n-1}}
&= \left( \frac{n + 1}{n} \right)^{n} \left( \frac{n - 1}{n} \right)^{n-1}
= \left( \frac{n^2 - 1}{n^2} \right)^{n} \cdot \frac{n}{n - 1} \\[6pt]
&= \left( 1 - \frac{1}{n^2} \right)^{n} \cdot \frac{n}{n - 1}
\geq \left( 1 - \frac{1}{n} \right) \cdot \frac{n}{n - 1} = 1 .
\end{aligned}
$$
Bernoullis Ungleichung mit $x = -\dfrac{1}{n^2}$ ist für $n \geq 2$ eng, also $a_n > a_{n-1}$ und die Reihenfolge ist streng zuzunehmen; insbesondere $a_n \geq a_1 = 2$. Für die Beschränktheit gilt als $b_n = \left( 1 + \dfrac{1}{n} \right)^{n+1}$, die $a_n < b_n$ entspricht. Für $n \geq 2$
$$
\begin{aligned}
\frac{b_{n-1}}{b_n}
&= \left( \frac{n}{n - 1} \right)^{n} \left( \frac{n}{n + 1} \right)^{n+1}
= \left( 1 + \frac{1}{n^2 - 1} \right)^{n} \cdot \frac{n}{n + 1} \\[6pt]
&\geq \left( 1 + \frac{n}{n^2 - 1} \right) \cdot \frac{n}{n + 1}
> \left( 1 + \frac{1}{n} \right) \cdot \frac{n}{n + 1} = 1 ,
\end{aligned}
$$
weil $\dfrac{n}{n^2 - 1} > \dfrac{1}{n}$. Also $(b_n)$ ist monoton fallend und $a_n < b_n \leq b_1 = 4$. Die Sequenz $(a_n)$ wird immer größer und darüber beschränkt, daher konvergiert sie durch das **monotone Sequenztheorem**.
:::
::::

:::richiamo{titolo="Bernoulli-Ungleichung"}
Für jede $x \geq -1$ und alle $n \in \mathbb{N}$ gilt $(1 + x)^n \geq 1 + nx$; für $n \geq 2$ und $x \neq 0$ Ungleichung ist streng.
:::

:::teorema{#limiti-con-e titolo="Grenzwerte auf die Zahl e zurückführen"}
Wenn $a_n \to +\infty$ oder $a_n \to -\infty$, dann
$$
\lim_{n \to +\infty} \left( 1 + \frac{1}{a_n} \right)^{a_n} = e .
$$
Folglich wird für jeden Jahr von $x \in \mathbb{R}$,
$$
\lim_{n \to +\infty} \left( 1 + \frac{x}{n} \right)^{n} = e^{x} .
$$
Der Nachweis der ersten Grenzwert entfällt. Die zweite, für $x \neq 0$ folgt von der ersten mit $a_n = \dfrac{n}{x}$, schreibend $\left( 1 + \dfrac{x}{n} \right)^{n} = \left[ \left( 1 + \dfrac{1}{a_n} \right)^{a_n} \right]^{x}$. Diese Grenzwerte lösen die unbestimmte Form $1^{\infty}$.
:::

:::esempio
$$
\lim_{n \to +\infty} \left( \frac{n + 3}{n} \right)^{2n}
= \lim_{n \to +\infty} \left[ \left( 1 + \frac{3}{n} \right)^{n} \right]^{2}
= \left( e^{3} \right)^{2} = e^{6}
$$
Die Basis neigt zu $1$ und die Exponent zu $+\infty$, so dass Sie die Form $1^{\infty}$ haben. Die Basis ist als $1 + \dfrac{3}{n}$ geschrieben und der Exponent $n$ ist isoliert, um der Grenzwert $\left( 1 + \dfrac{x}{n} \right)^{n} \to e^{x}$ mit $x = 3$ zu erkennen.
:::

## Wichtige Grenzwerte

Der Grenzwertn dieses Abschnitts treten in Berechnungen wieder auf und werden als etablierte Ergebnisse verwendet. Zusammen mit den Grenzwerten der Nummer $e$ bilden sie die Standardgrenzen der Sequenzen.

::::teorema{#successione-geometrica titolo="Geometrische Folge"}
Für $q \in \mathbb{R}$ hat die Folge $q^n$ folgendas Konvergenzverhalten:
$$
\lim_{n \to +\infty} q^{n} =
\begin{cases}
+\infty & \text{falls } q > 1 \\
1 & \text{falls } q = 1 \\
0 & \text{falls } -1 < q < 1
\end{cases}
$$
während für $q \leq -1$ das Limit **nicht existiert**. Die Zahl $q$ wird als **gemeinsames Verhältnis** bezeichnet. Diese Grenzwert ist die Grundlage der geometrischen Reihe, die im Kapitel über die Reihe behandelt wird.

:::dimostrazione
Der Fall $q > 1$ folgt der Ungleichung Bernoullis und die anderen gehen auf ihn zurück. Wenn $q > 1$ $q = 1 + h$ mit $h > 0$ schreibt, dann $q^n = (1 + h)^n \geq 1 + nh$. Seit $1 + nh \to +\infty$, durch **Vergleich** $q^n \to +\infty$. Wenn $0 < |q| < 1$, dann $\dfrac{1}{|q|} > 1$ und $\dfrac{1}{|q|^n} \to +\infty$, dann $|q^n| = |q|^n \to 0$ und dann $q^n \to 0$, dann $q = 0$ ist die Folge nichts. Wenn $q = -1$ das Glieden abwechselnd $1$ und $-1$ gelten. Wenn $q < -1$ die Terme des geraden Indexes auf $+\infty$ und jene des ungeraden Indexes auf $-\infty$ neigen, so existiert der Grenzwert nicht.
:::
::::

::::teorema{#radice-n-esima titolo="n-te Wurzeln"}
$$
\lim_{n \to +\infty} \sqrt[n]{a} = 1 \quad (a > 0), \qquad \lim_{n \to +\infty} \sqrt[n]{n} = 1 .
$$
Diese Grenzwerte lösen die Form $\infty^{0}$ und dienen immer dann, wenn ein Exponent $\dfrac{1}{n}$ auf eine Konstante oder eine Potenz von $n$ aufgebracht wird: z. B. $\sqrt[n]{3n^2} = \sqrt[n]{3} \cdot \left( \sqrt[n]{n} \right)^{2} \to 1$.

:::dimostrazione
In beiden Fällen schreiben Sie die Wurzel als $1 + h_n$ und zeigt, dass $h_n \to 0$. Sowohl $a > 1$ als auch $\sqrt[n]{a} = 1 + h_n$, mit $h_n > 0$. Für die Ungleichung Bernoulli $a = (1 + h_n)^n \geq 1 + n h_n$, dann
$$
0 < h_n \leq \frac{a - 1}{n} ,
$$
und durch den **squeeze Satz** $h_n \to 0$. Wenn $0 < a < 1$ das Ergebnis auf $\dfrac{1}{a} > 1$, da $\sqrt[n]{a} = \dfrac{1}{\sqrt[n]{\frac{1}{a}}}$; für $a = 1$ ist die Reihenfolge konstant. Für die zweite Grenzwert $\sqrt[n]{n} = 1 + h_n$ mit $h_n > 0$ und $n \geq 2$. Bei der Entwicklung von Newtons Binom sind alle Terme positiv, also
$$
n = (1 + h_n)^n \geq \binom{n}{2} h_n^2 = \frac{n(n - 1)}{2}\, h_n^2 ,
\qquad\text{daraus folgt}\qquad
0 < h_n \leq \sqrt{\frac{2}{n - 1}} .
$$
Für das Theorem der Carabinieri $h_n \to 0$.
:::
::::

## Quotientenkriterium und Wachstumshierarchie

Wenn $a_n$ Faktoren oder Potenzen mit Exponenten $n$ enthält, hat das Verhältnis zwischen zwei aufeinander folgenden Termen einen einfachen Ausdruck. Die folgende Prüfung leitet den Grenzwert von $a_n$ aus dem Grenzwert dieses Verhältnisses ab.

::::teorema{#criterio-del-rapporto titolo="Quotientenkriterium"}
Sowohl $(a_n)$ eine Folge zu positiven Bedingungen und angenommen, dass es
$$
\ell = \lim_{n \to +\infty} \frac{a_{n+1}}{a_n} , \qquad \ell \in [0, +\infty] .
$$
- Wenn $\ell < 1$, dann $a_n \to 0$.
- Wenn $\ell > 1$ oder $\ell = +\infty$, dann $a_n \to +\infty$.

Für $\ell = 1$ gibt das Kriterium keine Informationen.

:::dimostrazione
Für $\ell < 1$ wird die Sequenz schließlich oben durch eine geometrische Sequenz mit einem gemeinsamen Verhältnis von weniger als $1$ beschränkt. Sie wählen $q$ mit $\ell < q < 1$. Da das Verhältnis $\ell$ beträgt, gibt es $N$, das entspricht $\dfrac{a_{n+1}}{a_n} < q$ pro $n \geq N$, d.h. $a_{n+1} < q\, a_n$. Durch die Anwendung der Ungleichung $n - N$ mal bekommen Sie
$$
0 < a_n \leq a_N\, q^{\,n - N} \qquad \text{für alle } n \geq N .
$$
Die rechte Seite neigt zu $0$, weil $0 < q < 1$, also $a_n \to 0$ durch das **squeeze Satz**. Wenn $\ell > 1$ oder $\ell = +\infty$, die Sequenz $b_n = \dfrac{1}{a_n}$ hat das Verhältnis $\dfrac{b_{n+1}}{b_n} = \dfrac{a_n}{a_{n+1}}$, die neigt zu einem Grenzwert weniger als $1$, also $b_n \to 0$ mit $b_n > 0$, und damit $a_n \to +\infty$.
:::
::::

:::attenzione
Bei $\ell = 1$ sind alle Fälle aufgetreten. Die Sequenzen $a_n = \dfrac{1}{n}$, $a_n = n$ und $a_n = \dfrac{n + 1}{n}$ haben alle ein Verhältnis $\dfrac{a_{n+1}}{a_n} \to 1$, und sie neigen jeweils zu $0$, zu $+\infty$ und zu $1$.
:::

:::teorema{#gerarchia-degli-infiniti titolo="Unendlich große Terme nach Wachstumsordnung"}
Für $\alpha > 0$ und $a > 1$ Grenzwerte gelten
$$
\lim_{n \to +\infty} \frac{\ln n}{n^{\alpha}} = 0, \qquad
\lim_{n \to +\infty} \frac{n^{\alpha}}{a^{n}} = 0, \qquad
\lim_{n \to +\infty} \frac{a^{n}}{n!} = 0, \qquad
\lim_{n \to +\infty} \frac{n!}{n^{n}} = 0 .
$$
Folgen $\ln n$, $n^{\alpha}$, $a^{n}$, $n!$, $n^{n}$ Alle unterscheiden sich $+\infty$ und sind in der Reihenfolge der **unendliche Zunahme**: das Verhältnis zwischen einem und einer der folgenden $0$. Die letzten drei Grenzwerte folgen dem **Verhältnissversuch**:
$$
\frac{(n + 1)^{\alpha}}{a^{n+1}} \cdot \frac{a^{n}}{n^{\alpha}} = \frac{1}{a} \left( 1 + \frac{1}{n} \right)^{\alpha} \to \frac{1}{a} < 1,
\qquad
\frac{a^{n+1}}{(n + 1)!} \cdot \frac{n!}{a^{n}} = \frac{a}{n + 1} \to 0 ,
$$
$$
\frac{(n + 1)!}{(n + 1)^{n+1}} \cdot \frac{n^{n}}{n!} = \left( \frac{n}{n + 1} \right)^{n} = \frac{1}{\left( 1 + \dfrac{1}{n} \right)^{n}} \to \frac{1}{e} < 1 .
$$
Die erste Grenzwert ergibt sich aus der entsprechenden Grenzwert für Funktionen, die im Kapitel über Grenzwerte behandelt wird.
:::

:::esempio
$$
\lim_{n \to +\infty} \frac{2^{n} + n^{5}}{n! + 3^{n}}
= \lim_{n \to +\infty} \frac{2^{n} \left( 1 + \dfrac{n^{5}}{2^{n}} \right)}{n! \left( 1 + \dfrac{3^{n}}{n!} \right)}
= \lim_{n \to +\infty} \frac{2^{n}}{n!} \cdot \frac{1 + 0}{1 + 0} = 0
$$
Im Zähler und im Nenner wird die Unendlichkeit der höchsten Ordnung nach der **Hierarchie**: $2^n$ im Zähler, $n!$ im Nenner ausgerechnet. Berichte $\dfrac{n^5}{2^n}$ und $\dfrac{3^n}{n!}$ Sie sind unendlich, und die Beziehung $\dfrac{2^n}{n!}$ Vorhang zu $0$.
:::

## Teilfolgen und der Satz von Bolzano-Weierstraß

Eine Folge ist, dass man nur einen Teil der Bedingungen wählt. Ihr Verhalten gibt Informationen über die Abfolge, selbst wenn diese nicht beschränkt ist.

:::definizione{#successione-estratta titolo="Teilfolge"}
Sowohl $(a_n)$ eine Folge und $n_1 < n_2 < n_3 < \dots$ eine streng zunehmende Folge von Indizes. Die Folge $(a_{n_k})$, mit $k = 1, 2, 3, \dots$Das ist mein Name **Folge** (oder Teilfolge) von $(a_n)$. Es wird aus $(a_n)$ durch die Streichung einiger Terme und die Beibehaltung der Reihenfolge der übrigen. Da die Indizes streng steigen, sind $n_k \geq k$ pro $k$.

- Mit $n_k = 2k$ wird die gleiche Index-Marke $(a_{2k})$ abgezogen.
- Mit $n_k = 2k + 1$ wird die Differenz zwischen den ungeraden Indexbedingungen $(a_{2k+1})$ ermittelt.
:::

::::teorema{#limite-delle-estratte titolo="Grenzwert von Teilfolgen"}
Wenn $a_n \to L$, mit $L \in \mathbb{R}$ oder $L = \pm\infty$, dann **jede** Folge von $(a_n)$ neigt zu $L$. Das Theorem wird hauptsächlich verwendet, um zu beweisen, dass ein Limit *nicht* existiert: es genügt, zwei Folgefolgen mit unterschiedlichen Limits zu finden.

:::dimostrazione
Die Indizes der Folge überschreiten jede Schwelle, daher erfüllen ihre Terme die gleiche Ungleichung wie die Sequenz. Sowohl $L$ endlich und $\varepsilon > 0$. Es gibt $N$ so, dass $|a_n - L| < \varepsilon$ pro $n > N$. Für $k > N$ gilt $n_k \geq k > N$, also $|a_{n_k} - L| < \varepsilon$. Mit $L = \pm\infty$ ist die Argumentation das gleiche.
:::
::::

:::esempio{titolo="Zwei Teilfolgen mit verschiedenen Grenzwerten"}
Sowohl $a_n = (-1)^n \left( 1 + \dfrac{1}{n} \right)$. Das gleiche Indexabzug ist $a_{2k} = 1 + \dfrac{1}{2k} \to 1$, das ungerade Indexabzug ist $a_{2k+1} = -\left( 1 + \dfrac{1}{2k + 1} \right) \to -1$. Wenn die Sequenz einen Grenzwert von $L$ hatte, dann würden beide Folgefolgen auf $L$ neigen; da die beiden Grenzwerte unterschiedlich sind, existiert der Grenzwert von $(a_n)$ **nicht**.

::grafico{punti="1,-2.0000,pieno;2,1.5000,pieno;3,-1.3333,pieno;4,1.2500,pieno;5,-1.2000,pieno;6,1.1667,pieno;7,-1.1429,pieno;8,1.1250,pieno;9,-1.1111,pieno;10,1.1000,pieno;11,-1.0909,pieno;12,1.0833,pieno;13,-1.0769,pieno;14,1.0714,pieno" asintoti="y=1;y=-1" xmin=-1 xmax=15 ymin=-2.3 ymax=2.3 nomi="n,a" titolo="Die Glieder mit geradem Index nähern sich $1$, die mit ungeradem Index nähern sich $-1$"}

:::

::::teorema{#bolzano-weierstrass titolo="Satz von Bolzano-Weierstraß"}
Jede **bounded**-Sequenz hat eine **konvergente**-Abfolge. Das Theorem garantiert einen Grenzwert für eine Folgesequenz auch wenn die Sequenz unbestimmt ist: $(-1)^n$ hat keinen Grenzwert, und die Folgefolge von geradem Index konvergiert auf $1$. Der Beweis für den extremen Wert Theorem, im Kapitel über Grenzwerte und Stetigkeit, basiert auf ihm.

:::dimostrazione
Es wird immer wieder ein Intervall halbiert, das die Folge enthält, wobei jedes Mal eine Hälfte der Zeit, in die unendliche Bedingungen fallen, verbleibt. Sowohl $\alpha \leq a_n \leq \beta$ für jeden $n$ und $I_0 = [\alpha, \beta]$. Es teilt sich $I_0$ in zwei Hälften mit dem Mittelpunkt. Mindestens einer von beiden enthält $a_n$ für unendliche $n$ Indizes, sonst wären die Indizes in der Endzahl; es heißt $I_1 = [\alpha_1, \beta_1]$ eine Hälfte mit dieser Eigenschaft. Wiederholt wird das Verfahren in Abständen von $I_k = [\alpha_k, \beta_k]$, jeweils in der vorherigen enthalten, so dass
$$
\begin{cases}
I_k \text{ enthält } a_n \text{ für unendlich viele Indizes } n \\[4pt]
\beta_k - \alpha_k = \dfrac{\beta - \alpha}{2^k}
\end{cases}
$$
Die Sequenz $(\alpha_k)$ wird zunehmend und beschränkt, $(\beta_k)$ wird absinkend und beschränkt, daher durch das **monotone Sequenztheorem** beide konvergieren. Seit $\beta_k - \alpha_k \to 0$ haben sie das gleiche Limit $L$. Jetzt wird das Extrahierte gebaut: Sie wählen $n_1$ mit $a_{n_1} \in I_1$, dann $n_2 > n_1$ mit $a_{n_2} \in I_2$ und so weiter; die Wahl ist immer möglich, weil jede $I_k$ enthält Terme mit unendlichen Indizes. Es ist bekannt, dass
$$
\alpha_k \leq a_{n_k} \leq \beta_k \qquad \text{für alle } k ,
$$
und durch den **squeeze Satz** $a_{n_k} \to L$.
:::
::::

:::attenzione
Ohne die Annahme einer Einschränkung kann die Schlussfolgerung nicht gelten: Die Folge $a_n = n$ hat keine konvergenten Auszüge, weil jede ihrer Extraktionen bei $+\infty$ auseinander fällt.
:::

## Grenzwerte von Folgen und Funktionen

Das folgende Theorem verbindet der Grenzwert einer Funktion mit den Grenzwerten der Sequenzen, die aus ihren Werten gebildet werden. Es ermöglicht, die Standardgrenzen der Funktionen auf Sequenzen zu übertragen und zu beweisen, dass der Grenzwert einer Funktion nicht existiert.

::::teorema{#teorema-ponte titolo="Zusammenhang zwischen Funktionsgrenzwerten und Folgengrenzwerten"}
Gegeben seien eine Funktion $f : A \to \mathbb{R}$, ein Punkt $x_0$, der Häufungspunkt von $A$ ist (auch $x_0 = \pm\infty$ ist möglich), und ein Grenzwert $L \in \mathbb{R}$ oder $L = \pm\infty$. Dann gilt
$$
\lim_{x \to x_0} f(x) = L
$$
wenn und nur, für **jede** Sequenz $(x_n)$ Punkte von $A$ verschieden von $x_0$ mit $x_n \to x_0$, wir $f(x_n) \to L$ haben. Das Ergebnis ist bekannt als **Decktheorem**.

:::dimostrazione
Es wird davon ausgegangen, dass es sich um $x_0$ und $L$ endliche Erzeugnisse handelt; die anderen sind ähnlich. Sowohl $f(x) \to L$ und $(x_n)$ eine Folge von Punkten von $A$ andere als $x_0$ mit $x_n \to x_0$. Festgestellt $\varepsilon > 0$, es gibt $\delta > 0$ so, dass $|f(x) - L| < \varepsilon$ für jede $x \in A$ mit $0 < |x - x_0| < \delta$. Da $x_n \to x_0$ und $x_n \neq x_0$ existieren $N$ so, dass $0 < |x_n - x_0| < \delta$ für $n > N$, dann $|f(x_n) - L| < \varepsilon$ für $n > N$. Es ist jedoch absurd, dass $f(x)$ nicht auf $L$ steigt. Es gibt also $\varepsilon > 0$ so, dass für jeden $n \geq 1$ $\delta = \dfrac{1}{n}$ einen Punkt mit $x_n \in A$
$$
0 < |x_n - x_0| < \frac{1}{n} \qquad \text{und} \qquad |f(x_n) - L| \geq \varepsilon .
$$
Die Folge $(x_n)$ liegt bei $x_0$ mit $x_n \neq x_0$, während $f(x_n)$ nicht bei $L$ liegt: das widerspricht der Voraussetzung.
:::
::::

:::teorema{#limiti-notevoli-successioni titolo="Wichtige Grenzwerte auf Folgen übertragen"}
Sowohl $(\varepsilon_n)$ als auch eine unendliche Folge mit $\varepsilon_n \neq 0$. Aus den bekannten Funktionsgrenzwerten folgt mit dem **Folgenkriterium für Funktionsgrenzwerte**, folgen
$$
\begin{gathered}
\frac{\sin \varepsilon_n}{\varepsilon_n} \to 1, \qquad
\frac{1 - \cos \varepsilon_n}{\varepsilon_n^{2}} \to \frac{1}{2}, \qquad
\frac{e^{\varepsilon_n} - 1}{\varepsilon_n} \to 1, \\[8pt]
\frac{\ln(1 + \varepsilon_n)}{\varepsilon_n} \to 1, \qquad
\frac{(1 + \varepsilon_n)^{\alpha} - 1}{\varepsilon_n} \to \alpha \quad (\alpha \in \mathbb{R}) .
\end{gathered}
$$
Die Standardgrenzen der Funktionen werden im Kapitel über Grenzwerte behandelt. Mit $\varepsilon_n = \dfrac{1}{n}$ gibt der erste
$$
\lim_{n \to +\infty} n \sin \frac{1}{n} = \lim_{n \to +\infty} \frac{\sin \dfrac{1}{n}}{\dfrac{1}{n}} = 1 .
$$
:::

:::esempio{titolo="Ein nicht existierender Funktionsgrenzwert"}
Der Grenzwert $\displaystyle\lim_{x \to +\infty} \sin x$ existiert nicht. Folgen $x_n = n\pi$ und $y_n = \dfrac{\pi}{2} + 2n\pi$ beide $+\infty$, und
$$
\sin(x_n) = 0 \to 0, \qquad \sin(y_n) = 1 \to 1 .
$$
Wenn der Grenzwert existiert und wert wäre $L$, für den **Folgenkriterium für Funktionsgrenzwerte** Beide Werte würden sich in der Regel auf $L$; Da die beiden Grenzwerten sind unterschiedlich, der Grenzwert **existiert nicht**.
:::
