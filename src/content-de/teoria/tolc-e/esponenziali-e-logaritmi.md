---
titolo: "Exponentialfunktionen und Logarithmen"
sommario: "Potenzen mit reellen Exponenten, Exponentialfunktion, Logarithmen und ihre Eigenschaften, exponentielle und logarithmische Gleichungen und Ungleichungen, Zinseszins und Verdopplungszeit."
---

## Potenzen mit reellen Exponenten

:::definizione{#potenza-esponente-reale titolo="Potenz mit reellem Exponenten"}
Für eine Basis $a > 0$ ist die Potenz mit rationalem Exponenten durch $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ definiert, wie im Kapitel über Zahlen, Prozente, Potenzen und Wurzeln erläutert. Bei einem irrationalen Exponenten wie $\sqrt{2} = 1{,}41421\dots$ betrachtet man Potenzen, deren Exponenten die Dezimalzahlen $1{,}4$, $1{,}41$, $1{,}414$ sind. Diese nähern sich immer weiter dem Wert $\sqrt{2}$ an.
$$
2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}41} \approx 2{,}657, \qquad 2^{1{,}414} \approx 2{,}665.
$$
Das Symbol $\approx$ wird "etwa gleich". Diese Ergebnisse nähern sich einer bestimmten Zahl, die mit $2^{\sqrt{2}}$ angegeben wird und etwa $2{,}665$ wert ist. Damit wird die **Leistung** $a^x$ für jede Basis $a > 0$ und für jeden realen Exponent $x$ definiert und ihr Wert ist immer eine positive Zahl.

Die Basis wird positiv genommen, weil mit einer negativen Basis einige Leute nicht geben eine reelle Zahl: $(-4)^{\frac{1}{2}}$ wäre $\sqrt{-4}$, die nicht in den reellen Zahlen existiert.
:::

:::teorema{#proprieta-potenze-reali titolo="Potenzgesetze für reelle Exponenten"}
Für Basen $a > 0$ und $b > 0$ und echte Exponenten $x$ und $y$ gelten dieselben Regeln wie für Integer Exponenten:
$$
\begin{aligned}
a^x \cdot a^y &= a^{x+y}, & \frac{a^x}{a^y} &= a^{x-y},\\[6pt]
\left(a^x\right)^y &= a^{x \cdot y}, & (a \cdot b)^x &= a^x \cdot b^x.
\end{aligned}
$$
Wir haben auch $a^0 = 1$ und $a^{-x} = \dfrac{1}{a^x}$. Diese Regeln bleiben gültig, weil jeder echte Exponent durch rationale Exponenten, für die die Regeln bereits gelten, angenähert werden kann.

Diese Regeln lassen uns verschiedene Potenzen mit gleicher Basis umschreiben. Da $4 = 2^2$, wird $4^{1{,}5} = \left(2^2\right)^{1{,}5} = 2^{3} = 8$ erreicht. Ebenso wie $9^x = \left(3^2\right)^x = 3^{2x}$ und $2^{x+3} = 2^x \cdot 2^3 = 8 \cdot 2^x$.
:::

## Exponentialfunktion

:::definizione{#funzione-esponenziale titolo="Exponentialfunktion"}
Eine **Funktion** ist eine Regel, die mit jedem Wert einer Variable $x$ nur einen Wert $y$ verbindet. Bei einer festen Basis $a > 0$, die nicht $1$ (in Symbolen, $a \neq 1$) ist, weist die **Exponentialfunktion** mit Basis $a$ jeder reellen Zahl $x$ die Leistung $a^x$ zu und ist $y = a^x$ geschrieben. Die Variable tritt im Exponenten auf, während sie in einer Leistung wie $x^2$ in der Basis vorkommt. Wir schließen die Basis $1$ aus, weil $1^x = 1$ für jeden $x$.

Die Tabelle gibt einige Werte der exponentiellen Funktionen mit Basen $2$ und $\dfrac{1}{2}$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $\left(\dfrac{1}{2}\right)^x$ | $4$ | $2$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ |

Wenn $x$ um $1$ erhöht, verdoppelt sich der Wert von $2^x$ und der Wert von $\left(\dfrac{1}{2}\right)^x$ Hälften. Eine Exponentialfunktion beschreibt eine Menge, die in jedem Zeitraum mit demselben Faktor multipliziert wird, wie z. B. eine Anlage, die Zinserträge erzielt.
:::

:::teorema{#grafico-esponenziale titolo="Wachstum, Abnahme und Graph"}
Eine Funktion ist **vergrößert** wenn $x$ $y$ erhöht. Es ist **abnehmend** wenn $x$ erhöht verursacht $y$ zu verringern. Für die Funktion $y = a^x$ gelten die folgenden Eigenschaften:

- Die Funktion ist für jeden realen $x$ definiert und nimmt nur positive Werte, so dass sein Graph oberhalb der $x$-Achse liegt.
- Die Grafik durchläuft $(0; 1)$ weil $a^0 = 1$ und $(1; a)$.
- Wenn $a > 1$, die Funktion steigt. Wenn $0 < a < 1$ die Funktion abnimmt.
- Der Graph nähert sich der $x$-Achse ohne sie zu berühren, nach links, wenn $a > 1$ und nach rechts, wenn $0 < a < 1$. Eine Linie, die auf diese Weise näher rückt, wird als **asymptote** bezeichnet.

Der Übergang von $x$ auf $x + 1$ vervielfacht den Wert $a^x$ um $a$, weil $a^{x+1} = a \cdot a^x$. Die Multiplikation einer positiven Zahl um $a$ erhöht sie, wenn $a > 1$ und verringert sie, wenn $0 < a < 1$. Die Funktion steigt also im ersten Fall und sinkt im zweiten.

::grafico{f="2^x;(1/2)^x" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=9.2 punti="0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno;-1,2,pieno;-2,4,pieno;-3,8,pieno" legenda="y = 2^x;y = \left(\dfrac{1}{2}\right)^x" titolo="Graphen der steigenden Funktion $y = 2^x$ und der fallenden Funktion $y = \left(\dfrac{1}{2}\right)^x$. Beide verlaufen durch $(0; 1)$ oberhalb der $x$-Achse"}
:::

:::teorema{#confronto-esponenti titolo="Gleichheit und Vergleich von Potenzen mit gleicher Basis"}
Eine strikt steigende oder abnehmende Funktion nimmt nie den gleichen Wert zweimal ein. So sind für $a > 0$ und $a \neq 1$ zwei Kräfte derselben Basis nur dann gleich, wenn ihre Exponenten gleich sind:
$$
a^x = a^y \quad\Longleftrightarrow\quad x = y.
$$
Das Symbol $\Longleftrightarrow$ wird "wenn und nur wenn" und bedeutet, dass jede der beiden Beziehungen die andere hat. In Ungleichungen hängt das Vers von der Basis ab:
$$
\begin{aligned}
&\text{falls } a > 1 && a^x < a^y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{falls } 0 < a < 1 && a^x < a^y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Für Basis $3$ erhalten wir $3^{4} < 3^{5}$, oder $81 < 243$. Für Basis $\dfrac{1}{2}$ kehrt die Bestellung um, weil $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$ größer als $\left(\dfrac{1}{2}\right)^{5} = \dfrac{1}{32}$ ist. Diese Äquivalenzen lassen uns exponentielle Gleichungen und Ungleichungen lösen.
:::

## Logarithmen

:::definizione{#logaritmo titolo="Logarithmus"}
Um $2$ auf eine Potenz zu erhöhen und $8$ zu erhalten, brauchen wir den Exponenten $3$, weil $2^3 = 8$. Wir nennen diesen Exponenten den Logarithmus zu Basis $2$ von $8$. Im Allgemeinen ist für $a > 0$, $a \neq 1$ und $b > 0$ der **logarithm** zu Basis $a$ von $b$ der Exponent, zu dem wir $a$ erhöhen müssen, um $b$ zu erhalten. Wir bezeichnen es durch $\log_a b$:
$$
\log_a b = c \quad\Longleftrightarrow\quad a^c = b.
$$
Die Zahl $a$ ist die **Basis**und $b$ ist das**Argument** des Logarithmus. Um den Logarithmus zu bewerten, schreiben Sie das Argument als eine Macht der Basis und lesen Sie den Exponenten ab:
$$
\log_2 8 = 3, \qquad \log_{10} 1000 = 3, \qquad \log_3 \frac{1}{9} = -2, \qquad \log_4 2 = \frac{1}{2}.
$$
Die letzten beiden Gleichheiten halten, weil $3^{-2} = \dfrac{1}{9}$ und $4^{\frac{1}{2}} = \sqrt{4} = 2$. Wie jeder Exponent kann auch ein Logarithmus negativ oder fraktional sein.
:::

:::definizione{#condizioni-di-esistenza-logaritmo titolo="Bedingungen für die Definitionsmenge"}
Die **domain-Beschränkungen** eines Ausdrucks geben an, wann er eine reelle Zahl darstellt. Für $\log_a b$ muss die Basis positiv und anders als $1$ sein, und das Argument muss positiv sein:
$$
\begin{cases} a > 0\\ a \neq 1\\ b > 0 \end{cases}
$$
Jede echte Leistung einer positiven Basis ist positiv, so dass kein Exponent, der auf $2$ angewendet wird, $-4$ oder $0$ erzeugen kann. $\log_2 (-4)$ und $\log_2 0$ sind daher über die Realen undefiniert.

Enthält das Argument ein Unbekanntes, wird die Beschränkung zur Ungleichung. Der Ausdruck $\log_3 (x - 2)$ ist für $x - 2 > 0$ definiert, also für $x > 2$. In logarithmischen Gleichungen und Ungleichungen bestimmt diese Bedingung, welche Lösungen zulässig sind.
:::

:::teorema{#casi-particolari-logaritmo titolo="Sonderfälle"}
Für jede Basis befriedigend $a > 0$ und $a \neq 1$ haben wir die Identitäten
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^k = k, \qquad a^{\log_a b} = b \quad (b > 0).
$$
Die ersten drei folgen aus der Definition, weil $a^0 = 1$, $a^1 = a$ und der Exponent, die $a$ zu erhöhen, um $a^k$ zu erhalten, $k$ ist. Die vierte besagt, dass $a$ auf den Exponenten, der $b$ produziert, zu erhöhen, $b$ gibt.
$$
\log_5 1 = 0, \qquad \log_7 7 = 1, \qquad \log_2 2^{10} = 10, \qquad 3^{\log_3 5} = 5.
$$
Die dritte Identität lässt uns einen Logarithmus in einem Schritt auswerten, wie in $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$.
:::

:::definizione{#logaritmi-decimali-e-naturali titolo="Zehnerlogarithmus und natürlicher Logarithmus"}
Wir verwenden kürzere Notation für zwei Basen. Der **gemeine Logarithmus** hat Basis $10$ und in diesem Kapitel schreiben wir es als $\log x$, die Basis weglassen. Der **natürliche Logarithmus** hat Basis $e = 2{,}71828\dots$, die irrationale Zahl, die Eulers Nummer genannt wird, und wir schreiben sie als $\ln x$.
$$
\log 100 = 2, \qquad \log 0{,}001 = -3, \qquad \ln e = 1, \qquad \ln e^3 = 3.
$$
Der gemeinsame Logarithmus einer Macht von $10$ ist sein Exponent, so dass er die Größenordnung einer Zahl angibt. Da $e > 1$ hat Basis $e$ alle Eigenschaften einer Basis größer als $1$.
:::

## Logarithmengesetze

:::teorema{#proprieta-logaritmi titolo="Logarithmengesetze"}
Für $a > 0$, $a \neq 1$, $x > 0$ und $y > 0$ und für jede reelle Zahl $k$ gelten folgende Regeln.

| Logarithmus | Regel | Beispiel |
|---|---|---|
| eines Produktes | $\log_a (x \cdot y) = \log_a x + \log_a y$ | $\log_2 (4 \cdot 8) = 2 + 3 = 5$ |
| eines Quotienten | $\log_a \dfrac{x}{y} = \log_a x - \log_a y$ | $\log_3 \dfrac{81}{3} = 4 - 1 = 3$ |
| mit einer Potenz von | $\log_a x^k = k \cdot \log_a x$ | $\log_2 8^5 = 5 \cdot 3 = 15$ |

Diese Regeln folgen den Gesetzen der Exponenten, weil Logarithmen Exponenten sind. Wenn $x = a^m$ und $y = a^n$, dann $x \cdot y = a^{m+n}$. Der Exponent des Produkts ist $m + n$, die Summe der beiden Logarithmen.

Aus dem Potenzgesetz ergeben sich zwei häufige Fälle:
$$
\log_a \frac{1}{x} = -\log_a x, \qquad \log_a \sqrt[n]{x} = \frac{1}{n} \cdot \log_a x.
$$
Mit dem Lesen dieser Regeln von rechts nach links können wir mehrere Logarithmen mit derselben Basis zu einem einzigen Logarithmus kombinieren. Zum Beispiel $\log_6 4 + \log_6 9 = \log_6 36 = 2$, obwohl kein Begriff eine ganze Zahl ist.
:::

:::attenzione
Der Logarithmus einer Summe unterscheidet sich von der Summe der Logarithmen. Für Basis $2$ erhalten wir $\log_2 (4 + 4) = \log_2 8 = 3$, während $\log_2 4 + \log_2 4 = 2 + 2 = 4$. Es gibt keine entsprechende Regel für die Aufteilung $\log_a (x + y)$.
:::

:::teorema{#cambio-di-base titolo="Basiswechsel"}
Um einen Logarithmus zu Basis $a$ mit Logarithmen zu einer anderen Basis $c$, mit $c > 0$ und $c \neq 1$ auszudrücken, verwenden Sie die Formel
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$
Um die Formel abzuleiten, setzen Sie $\log_a b = t$, also $a^t = b$. Logarithmen auf Basis $c$ auf beiden Seiten und die Anwendung der Machtregel gibt $t \cdot \log_c a = \log_c b$, von denen wir erhalten $t$.

Wählen Sie eine Basis, die den Zähler und Nenner einfach zu bewerten macht. Da $32$ und $8$ sind die Kräfte von $2$, wechseln Sie auf Basis $2$:
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}.
$$
$c = b$ gibt $\log_a b = \dfrac{1}{\log_b a}$, weil $\log_b b = 1$. Also gilt $\log_9 3 = \dfrac{1}{\log_3 9} = \dfrac{1}{2}$.
:::

:::esempio{titolo="Logarithmen aus einem bekannten Wert"}
Die Annäherung $\log 2 \approx 0{,}301$ lässt uns andere gemeinsame Logarithmen finden. Da $5 = \dfrac{10}{2}$ gibt die Quotientenregel $\log 5 = \log 10 - \log 2 \approx 1 - 0{,}301 = 0{,}699$ an. Aus $8 = 2^3$ folgt nach dem Potenzgesetz $\log 8 = 3 \cdot \log 2 \approx 0{,}903$.
:::

## Logarithmusfunktion

:::definizione{#funzione-logaritmica titolo="Logarithmusfunktion"}
Eine Basis befestigt $a > 0$ nicht $1$, **Logarithmusfunktion** Basis $a$ mit jeder Nummer verbinden $x > 0$ seinen Logarithmus, und er schreibt $y = \log_a x$. Die Tabelle zeigt einige Werte der Basisfunktion $2$.

| $x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|
| $\log_2 x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

Die Tabelle ist die der Funktion $y = 2^x$ mit den beiden Linien ausgetauscht. $y = \log_2 x$ entspricht $x = 2^y$. Die Exponentialfunktion verbindet mit $3$ die Zahl $8$ und die logarithmische Funktion mit $8$ die Zahl $3$. Aus diesem Grund wird gesagt, dass die beiden Funktionen eine**vergekehrt** von der anderen sind. Der Punkt $(3; 8)$ gehört zu dem Diagramm von $y = 2^x$ und der Punkt $(8; 3)$ zu dem Diagramm von $y = \log_2 x$, so dass die beiden Diagramme symmetrisch zur Geraden $y = x$ sind.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=9.5 ymin=-4 ymax=9.5 punti="3,8,pieno;8,3,pieno;0,1,pieno;1,0,pieno" legenda="y = 2^x;y = x;y = \log_2 x" titolo="Die Graphen von $y = 2^x$ und $y = \log_2 x$ sind symmetrisch zur Geraden $y = x$. Dem Punkt $(3; 8)$ des ersten entspricht der Punkt $(8; 3)$ des zweiten"}
:::

:::teorema{#grafico-logaritmo titolo="Vorzeichen, Wachstum und Graph"}
Für die Funktion $y = \log_a x$ gelten die folgenden Eigenschaften:

- Die Funktion ist nur für $x > 0$ definiert, so dass ihr Graph rechts von der $y$-Achse liegt. Die $y$-Achse ist ein Asymptote des Graphen.
- Die Grafik durchläuft $(1; 0)$ weil $\log_a 1 = 0$ und $(a; 1)$.
- Wenn $a > 1$, die Funktion steigt. Der Logarithmus ist negativ für $0 < x < 1$ und positiv für $x > 1$.
- Wenn $0 < a < 1$ die Funktion abnimmt. Der Logarithmus ist positiv für $0 < x < 1$ und negativ für $x > 1$.

Das Zeichen ergibt sich aus der Definition. Mit der Basis $2$ wird eine größere Zahl als $1$ mit einem positiven Exponent und einer Zahl von $0$ bis $1$ mit einem negativen Exponent: $\log_2 8 = 3$ bis $\log_2 \dfrac{1}{8} = -3$ erreicht.

::grafico{f="log(x)/log(2);-log(x)/log(2)" xmin=-0.6 xmax=9.4 ymin=-3.8 ymax=3.8 punti="1,0,pieno;2,1,pieno;4,2,pieno;8,3,pieno;2,-1,pieno;4,-2,pieno;8,-3,pieno" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="Graphen der steigenden Funktion $y = \log_2 x$ und der fallenden Funktion $y = \log_{\frac{1}{2}} x$. Beide verlaufen durch $(1; 0)$ rechts von der $y$-Achse"}
:::

:::teorema{#confronto-logaritmi titolo="Gleichheit und Vergleich von Logarithmen zur selben Basis"}
Für $x > 0$ und $y > 0$ sind zwei Logarithmen mit derselben Basis nur dann gleich, wenn ihre Argumente übereinstimmen:
$$
\log_a x = \log_a y \quad\Longleftrightarrow\quad x = y.
$$
Wie bei den Potenzen hängt auch die Richtung einer Ungleichung von der Basis ab:
$$
\begin{aligned}
&\text{falls } a > 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{falls } 0 < a < 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Für Basis $3$ erhalten wir $\log_3 5 < \log_3 7$. Für Basis $\dfrac{1}{2}$ erhalten wir $\log_{\frac{1}{2}} 5 > \log_{\frac{1}{2}} 7$.

Dieser Vergleich lässt uns auch einen nicht-integer Logarithmus schätzen. Da $8 < 10 < 16$, oder äquivalent $2^3 < 10 < 2^4$, liegt die Zahl $\log_2 10$ zwischen $3$ und $4$.
:::

## Exponentialgleichungen und -ungleichungen

:::teorema{#equazioni-esponenziali titolo="Exponentialgleichungen mit gleicher Basis"}
In einer **exponentiellen Gleichung** erscheint das Unbekannte in einem Exponenten. Wenn beide Seiten als Kräfte derselben zulässigen Basis geschrieben werden können, entspricht die Gleichung der Gleichsetzung der Exponenten. $4^x = 8^{x-1}$ sind die Basen $4$ und $8$ Kräfte von $2$:
$$
\begin{aligned}
\left(2^2\right)^x &= \left(2^3\right)^{x-1}\\[6pt]
2^{2x} &= 2^{3x-3}\\[6pt]
2x &= 3x - 3\\[6pt]
x &= 3
\end{aligned}
$$
Die Substitution ergibt $4^3 = 64$ und $8^{2} = 64$. Eine Gleichung wie $3^x = -9$ hat keine Lösungen, weil jede echte Kraft einer positiven Basis positiv ist.
:::

:::teorema{#sostituzione-esponenziale titolo="Durch Substitution lösbare Gleichungen"}
Enthält die Gleichung $a^x$ und $a^{2x} = \left(a^x\right)^2$, ersetzen Sie $a^x$ durch eine neue Variable $t$. Dies erzeugt einen quadratischen in $t$, die wir lösen können, wie in dem Kapitel über Gleichungen. Da $t = a^x$ eine Macht einer positiven Basis darstellt, sind nur Werte zulässig, die $t > 0$ erfüllen. $4^x - 2^x - 12 = 0$ Satz $t = 2^x$, also $4^x = \left(2^x\right)^2 = t^2$:
$$
\begin{aligned}
t^2 - t - 12 &= 0\\[6pt]
(t - 4)(t + 3) &= 0\\[6pt]
t = 4 \quad &\text{oder} \quad t = -3
\end{aligned}
$$
$t = -3$ wegwerfen, weil $2^x$ nie negativ ist. Ab $2^x = 4$ erhalten wir $x = 2$, die einzige Lösung.

Factoring hilft, wenn sich Exponenten durch eine Konstante unterscheiden. In $2^{x+1} + 2^x = 24$ schreiben $2^{x+1} = 2 \cdot 2^x$ zu erhalten $2^x \cdot (2 + 1) = 24$. Daraus folgt, dass $2^x = 8$ und $x = 3$.
:::

:::teorema{#equazioni-esponenziali-con-logaritmi titolo="Gleichungen durch Logarithmieren lösen"}
Wenn wir nicht leicht beide Seiten als Potenzen derselben Basis ausdrücken können, verwenden Sie einen Logarithmus, um die Lösung auszudrücken. Für $a > 0$, $a \neq 1$ und $b > 0$ ergibt sich die Definition
$$
a^x = b \quad\Longleftrightarrow\quad x = \log_a b.
$$
Gleichung $2^x = 7$ hat die Lösung $x = \log_2 7$, die eine Zahl zwischen $2$ und $3$ ist, weil $4 < 7 < 8$. Vor dem Umschalten wird die Leistung isoliert: aus $3 \cdot 5^x = 60$ wird $5^x = 20$, dann $x = \log_5 20$ gewonnen.

Die Basisänderungsformel drückt die Lösung in Form von gemeinsamen Logarithmen, $\log_2 7 = \dfrac{\log 7}{\log 2}$, aus.
:::

:::teorema{#disequazioni-esponenziali titolo="Exponentialungleichungen"}
Um eine **exponentielle Ungleichung** zu lösen, schreiben Sie beide Seiten als Potenzen derselben Basis und vergleichen Sie die Exponenten.

- Wenn die Basis größer als $1$ ist, halten Sie die Richtung der Ungleichung.
- Wenn die Basis zwischen $0$ und $1$ liegt, drehen Sie die Richtung um.

In $2^{x-1} > 8$ ist die Basis $2$ größer als $1$, also:
$$
\begin{aligned}
2^{x-1} &> 2^3\\[6pt]
x - 1 &> 3\\[6pt]
x &> 4
\end{aligned}
$$
In $\left(\dfrac{1}{3}\right)^x > 9$ ist die Basis weniger als $1$ und $9 = \left(\dfrac{1}{3}\right)^{-2}$, so:
$$
\begin{aligned}
\left(\frac{1}{3}\right)^x &> \left(\frac{1}{3}\right)^{-2}\\[6pt]
x &< -2
\end{aligned}
$$
Wenn eine Seite negativ oder Null ist, können wir die Antwort direkt entscheiden. Die Ungleichung $2^x > -1$ hält für jede echte $x$ und $2^x < 0$ hat keine Lösungen, weil $2^x$ immer positiv ist.
:::

## Logarithmische Gleichungen und Ungleichungen

:::teorema{#equazioni-logaritmiche titolo="Logarithmische Gleichungen"}
In einer **logarithmischen Gleichung** tritt das Unbekannte im Argument eines Logarithmus auf. $A(x)$ und $B(x)$ sollen zwei Ausdrücke bezeichnen, die das Unbekannte enthalten. Lösen Sie die Gleichung in drei Schritten.

1. Die Definitionsbedingungen werden geschrieben: Jedes Thema ist größer als Null.
2. Die Gleichung in Form $\log_a A(x) = k$, entspricht $A(x) = a^k$ oder in Form $\log_a A(x) = \log_a B(x)$, entspricht $A(x) = B(x)$.
3. Behalten Sie nur die Lösungen, die alle Domain-Restriktionen erfüllen.

In der Gleichung $\log_2 (x - 1) = 3$ ist die Definitionsmengenbeschränkung $x > 1$. Durch die Definition eines Logarithmus, $x - 1 = 2^3 = 8$, also $x = 9$, der zulässig ist.

Für die Gleichung $\log_2 x + \log_2 (x - 2) = 3$ sind die Domain-Restriktionen
$$
\begin{cases} x > 0\\ x - 2 > 0 \end{cases} \quad\Longleftrightarrow\quad x > 2.
$$
Die Produktregel kombiniert die Logarithmen links in einen einzigen Logarithmus:
$$
\begin{aligned}
\log_2 \left[x \cdot (x - 2)\right] &= 3\\[6pt]
x^2 - 2x &= 8\\[6pt]
(x - 4)(x + 2) &= 0\\[6pt]
x = 4 \quad &\text{oder} \quad x = -2
\end{aligned}
$$
Der Wert $x = -2$ erfüllt nicht die Bedingung $x > 2$ und wird verworfen. Es in die Gleichung zu ersetzen würde geben $\log_2 (-2)$, die nicht definiert ist. Die einzige Lösung ist $x = 4$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Logarithmische Ungleichungen"}
In einer **logarithmische Ungleichung** Die Definitionsbedingungen und die Ungleichung zwischen den Argumenten gelten zusammen, also schreiben sie sich in ein System ein. Bei der Umstellung von Logarithmen auf Argumente bleibt die Ungleichungsrichtung gleich, wenn die Basis größer als $1$ ist und sich umkehrt, wenn die Basis zwischen $0$ und $1$ liegt.

In der Disrechnung $\log_3 (x - 1) < 2$ wird $2 = \log_3 9$ geschrieben. Da die Basis $3$ größer als $1$ ist, erhalten wir
$$
\begin{cases} x - 1 > 0\\ x - 1 < 9 \end{cases} \quad\Longleftrightarrow\quad 1 < x < 10.
$$
In $\log_{\frac{1}{2}} x > -3$ schreiben $-3 = \log_{\frac{1}{2}} 8$ weil $\left(\dfrac{1}{2}\right)^{-3} = 8$. Die Basis ist weniger als $1$, also die Richtung umkehren:
$$
\begin{cases} x > 0\\ x < 8 \end{cases} \quad\Longleftrightarrow\quad 0 < x < 8.
$$
:::

:::attenzione
Das Auslassen der Domain-Restriction würde Werte beinhalten, für die der Logarithmus nicht definiert ist. Die Lösung nur $x - 1 < 9$ ergibt $x < 10$, die $x = 0$ enthält. Bei diesem Wert ist das Argument $\log_3 (x - 1)$ $-1$, also ist der Logarithmus undefiniert.
:::

## Zinseszins, Wachstum und Halbierung

:::definizione{#capitalizzazione-composta titolo="Verzinsung mit Zinseszins"}
Ein Kapital $C$ ist ein angelegter Geldbetrag. Der **jährliche Zinssatz** $i$ gibt an, welchen Anteil des Kapitals man nach einem Jahr als Zinsen erhält. Bei $i = 5\% = 0{,}05$ bringt ein Kapital von $1\,000$ Euro in einem Jahr $50$ Euro Zinsen. Beim **Zinseszins** werden die Zinsen jedes Jahres dem Kapital zugeschlagen und im folgenden Jahr mitverzinst. Das Kapital wird also jedes Jahr mit dem Faktor $1 + i$ multipliziert. Nach $n$ Jahren beträgt es
$$
M = C \cdot (1 + i)^n.
$$
Die Summe $M$ ist der **kumulierte Betrag**. Eine Investition von $1\,000$ Euro zu einem Jahressatz von $5\%$ ergibt den folgenden Betrag nach $2$ Jahren
$$
M = 1\,000 \cdot 1{,}05^2 = 1\,000 \cdot 1{,}1025 = 1\,102{,}50 \text{ Euro}.
$$
Wenn die Zinsen jedes Jahr nur auf den ursprünglichen Kapitalbetrag berechnet würden, würde das Ergebnis $1\,000 + 2 \cdot 50 = 1\,100$ Euro betragen. Die Differenz von $2{,}50$ Euro ist das im zweiten Jahr auf die $50$ Euro im ersten Jahr verdiente Interesse. Diese Formel ist ein Beispiel für aufeinanderfolgende prozentuale Veränderungen, bei denen die Faktoren zusammen multipliziert werden.
:::

:::teorema{#crescita-e-decrescita-esponenziale titolo="Exponentielles Wachstum und exponentielle Abnahme"}
Eine Größe, die $Q_0$ Anfangswerte hat und die in jedem Zeitraum um den gleichen Prozentsatz variiert $r$ nach $t$ Zeiten gilt
$$
Q(t) = Q_0 \cdot (1 + r)^t.
$$
Die Rate $r$ ist positiv für Wachstum und negativ für Rückgang. Die Basis $1 + r$ ist im ersten Fall größer als $1$ und im zweiten zwischen $0$ und $1$, so dass die Funktion im ersten Fall steigt und im zweiten abnimmt.

Für eine Maschine, die für $10\,000$ Euro gekauft wird, die jedes Jahr $20\%$ ihres Wertes verliert, haben wir $r = -0{,}20$ und eine Basis von $0{,}8$. Nach $3$ Jahren ist sein Wert
$$
10\,000 \cdot 0{,}8^3 = 10\,000 \cdot 0{,}512 = 5\,120 \text{ Euro}.
$$
Der Verlust in Euro ändert sich von Jahr zu Jahr, da der Wert von $20\%$ auf einem immer niedrigeren Wert geschätzt wird: $2\,000$ Euro im ersten Jahr, $1\,600$ Euro im zweiten Jahr und $1\,280$ Euro im dritten Jahr.
:::

:::teorema{#tempo-di-raddoppio titolo="Verdopplungszeit und Halbwertszeit"}
Die **verdoppelte Zeit** einer mit $r$ pro Periode wachsenden Menge ist die Zahl $t$ der Perioden, die benötigt werden, um den doppelten Anfangswert zu erreichen. Die Trennung von $Q_0$ auf beiden Seiten von $Q_0 \cdot (1 + r)^t = 2 \cdot Q_0$ ergibt die exponentielle Gleichung $(1 + r)^t = 2$, deren Lösung ist
$$
t = \log_{1+r} 2 = \frac{\log 2}{\log (1 + r)}.
$$
Der Anfangswert $Q_0$ erscheint im Ergebnis nicht, daher hängt die Verdoppelungszeit nur von der Rate ab. Mit einer jährlichen Rate von $5\%$ verdoppelt sich die Investition in $\dfrac{\log 2}{\log 1{,}05} \approx 14{,}2$ Jahren.

Eine Größe, die sich alle $T$ Zeiträume verdoppelt, ist $Q_0 \cdot 2^{\frac{t}{T}}$ nach $t$ Perioden, weil die Zahl der doppelten Zeiten $\dfrac{t}{T}$ ist. Ebenso ist die **Halbzeit** $T$ die Zeit, nach der der Wert die Hälfte ist, und die Größe ist die
$$
Q(t) = Q_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T}}.
$$
Ein Vermögen, das $8\,000$ Euro wert ist und alle $4$ Jahre halbiert, wird in $12$ Jahren $\dfrac{12}{4} = 3$ Halbierungen erleiden, also nach $12$ Jahren $8\,000 \cdot \dfrac{1}{8} = 1\,000$ Euro wert.

::grafico{curve="t,8*(1/2)^(t/4),0,17" xmin=-2 xmax=17.5 ymin=-0.8 ymax=9.2 nomi="t,V" punti="0,8,pieno;4,4,pieno;8,2,pieno;12,1,pieno;16,0.5,pieno" segmenti="4,0,4,4;0,4,4,4;8,0,8,2;0,2,8,2;12,0,12,1;0,1,12,1" legenda="V = 8 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{4}}" titolo="Wert $V$ des Wirtschaftsguts in Tausend Euro nach $t$ Jahren. Alle $4$ Jahre halbiert sich der Wert von $8$ auf $4$, dann auf $2$ und auf $1$"}
:::

:::esempio{titolo="Die Anzahl der Jahre bestimmen"}
Ein Kapital von $2\,000$ Euro investiert zu $10\%$ Euro pro Jahr zusammengesetzt wird $2\,420$ Euro nach $n$ Jahren. Von der Formel des Berges hat man $2\,000 \cdot 1{,}1^n = 2\,420$, also $1{,}1^n = \dfrac{2\,420}{2\,000} = 1{,}21$. Da $1{,}1^2 = 1{,}21$, ergibt es $n = 2$. Wenn die rechte Seite keine bekannte Basisleistung ist, wird die Anzahl der Jahre mit Logarithmen geschrieben: von $1{,}1^n = 1{,}5$ wird $n = \dfrac{\log 1{,}5}{\log 1{,}1}$ erreicht.
:::

## Schnelle Lösungsverfahren für Testfragen

:::esempio{titolo="Potenzen erkennen"}
Um einen Logarithmus zu bewerten oder eine exponentielle Gleichung zu lösen, hilft es, eine Zahl als eine Macht einer bestimmten Basis zu erkennen. Die Tabelle zeigt einige Leistungsbereiche von $2$, $3$ und $5$.

| Basis | Potenzen |
|---|---|
| $2$ | $2^4 = 16$, $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$, $2^{10} = 1024$ |
| $3$ | $3^3 = 27$, $3^4 = 81$, $3^5 = 243$ |
| $5$ | $5^3 = 125$, $5^4 = 625$ |
:::

:::esempio{titolo="Einen Logarithmus anhand der Definition prüfen"}
Überprüfen Sie die Gleichheit des Formblatts $\log_a b = c$ durch Auswertung der Leistung $a^c$. Die Gleichheit $\log_{\frac{1}{2}} 8 = -3$ ist wahr, weil $\left(\dfrac{1}{2}\right)^{-3} = 2^3 = 8$. Die Gleichheit $\log_{\frac{1}{2}} 8 = 3$ ist falsch, weil $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$.
:::

:::esempio{titolo="Antworten durch Einsetzen überprüfen"}
Wenn die Antwort-Optionen für eine Gleichung sind ganze Zahlen, testen Sie sie durch Substitution. Für $3^{x+1} + 3^x = 36$ ergibt der Wert $x = 2$ $3^3 + 3^2 = 27 + 9 = 36$, also ist es eine Lösung. Der Wert $x = 3$ gibt $81 + 27 = 108$ an, also ist er keine Lösung.
:::

:::esempio{titolo="Definitionsbedingungen vor der Rechnung"}
Für logarithmische Gleichungen und Ungleichungen können Einschränkungen der Definitionsmenge Antworten vor jeder Berechnung ausschließen. In $\log_2 (x - 3) + \log_2 (x - 1) = 3$ sind beide Argumente für $x > 3$ positiv. Von den Optionen $x = -1$, $x = 2$, $x = 3$ und $x = 5$ erfüllt nur $x = 5$ diese Bedingung. Substitution bestätigt es, weil $\log_2 2 + \log_2 4 = 1 + 2 = 3$.
:::

:::esempio{titolo="Wechsel zu einer Basis größer als 1"}
Für einen Kraft- oder Logarithmus mit einer Basis zwischen $0$ und $1$ verwenden Sie die reziproke Basis, die größer als $1$ ist:
$$
\left(\frac{1}{a}\right)^x = a^{-x}, \qquad \log_{\frac{1}{a}} x = -\log_a x.
$$
Die neue Basis ist größer als $1$, und die Richtung der Ungleichung kehrt sich um, wenn wir beide Seiten mit $-1$ multiplizieren. Die Ungleichung $\log_{\frac{1}{2}} x > -3$ wird $-\log_2 x > -3$, oder $\log_2 x < 3$, also $0 < x < 8$.
:::

:::esempio{titolo="Einen Logarithmus zwischen zwei ganzen Zahlen einordnen"}
Um einen Noninteger Logarithmus zwischen aufeinander folgenden Ganzzahlen zu finden, vergleichen Sie sein Argument mit den Kräften der Basis. Für $\log_3 50$ haben wir $27 < 50 < 81$, oder $3^3 < 50 < 3^4$, also liegt $\log_3 50$ zwischen $3$ und $4$. Von den Optionen $2{,}1$, $3{,}56$, $4{,}2$ und $16{,}7$ liegt nur $3{,}56$ zwischen $3$ und $4$.
:::
