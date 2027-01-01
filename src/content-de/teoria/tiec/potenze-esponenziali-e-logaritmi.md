---
titolo: "Potenzen, Exponentialfunktionen und Logarithmen"
sommario: "Potenz- und Wurzelgesetze, wissenschaftliche Schreibweise, Vergleich von Potenzen, Exponentialfunktion und Logarithmus sowie exponentielle und logarithmische Gleichungen und Ungleichungen in TIEC-Aufgaben."
---

## Potenzen mit ganzzahligen Exponenten

:::definizione{#potenza titolo="Potenz mit natürlichem Exponenten"}
Für eine reelle Zahl $a$ und eine natürliche Zahl $n \geq 1$ ist die **Potenz** $a^n$ das Produkt aus $n$ Faktoren, die alle gleich $a$ sind.
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ Faktoren}} .
$$
Die Zahl $a$ wird **base**und $n$ wird**exponent** genannt. Zum Beispiel $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ und $(-3)^3 = (-3) \cdot (-3) \cdot (-3) = -27$. Eine Macht mit negativer Basis ist positiv, wenn der Exponent gleich und negativ ist, wenn der Exponent seltsam ist, weil jedes Paar von negativen Faktoren ein positives Produkt hat. Daher $(-2)^4 = 16$, während $(-2)^5 = -32$.
:::

:::definizione{#esponente-zero-e-negativo titolo="Exponent null und negative Exponenten"}
Für jede reelle Zahl $a \neq 0$ und jede natürliche Zahl $n$ definieren wir
$$
a^0 = 1,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Beide Definitionen werden so gewählt, dass die Eigenschaften der Potenzen auch für diese Akteure wahr bleiben. Der Quotient $\dfrac{a^3}{a^3}$ beträgt $1$ und die Abhebung der Vertreter ergibt $a^{3-3} = a^0$; daher muss $a^0$ $1$ wert sein. Ein negativer Exponent bezeichnet den Kehrwert der Potenz:
$$
2^{-3} = \frac{1}{2^3} = \frac{1}{8},
\qquad
\left( \frac{2}{5} \right)^{-2} = \left( \frac{5}{2} \right)^{2} = \frac{25}{4} .
$$
Das Zeichen weniger für den Exponent ändert nicht das Zeichen des Ergebnisses, und in der Tat ist $2^{-3}$ eine positive Zahl.
:::

:::teorema{#proprieta-potenze titolo="Potenzgesetze"}
Die folgenden Identitäten halten für jede zwei nicht Null reellen Zahlen $a$, $b$ und alle zwei Ganzzahlen $m$, $n$.

- Produkt von Potenzen mit gleicher Basis: $a^m \cdot a^n = a^{m+n}$.
- Quotient von Potenzen mit gleicher Basis: $\dfrac{a^m}{a^n} = a^{m-n}$.
- Potenz einer Potenz: $\left(a^m\right)^n = a^{m \cdot n}$.
- Potenz eines Produkts und eines Quotienten: $(a\,b)^n = a^n\, b^n$ und $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$.

Die Regeln folgen durch Zählen von Faktoren. In $a^3 \cdot a^2$ gibt es $3 + 2 = 5$ Faktoren gleich $a$, und in $\left(a^3\right)^2$ gibt es zwei Gruppen von $3$ Faktoren, für insgesamt $6$. Die Regeln vereinfachen Ausdrücke, indem wir alle Zahlen als Befugnisse der gleichen Basis schreiben können:
$$
\frac{4^3 \cdot 8}{2^5} = \frac{2^6 \cdot 2^3}{2^5} = 2^{6 + 3 - 5} = 2^4 = 16 .
$$
:::

:::attenzione
Für die Summe von Potenzen gibt es *keine* der Produktregel entsprechende Regel. Zum Beispiel $2^3 + 2^3 = 16$, während $2^{3+3} = 64$. Wir können eine Summe gleicher Kräfte vereinfachen, indem wir, wie in $2^3 + 2^3 = 2 \cdot 2^3 = 2^4$, und ähnlich $5^{8} + 5^{8} + 5^{8} + 5^{8} + 5^{8} = 5 \cdot 5^{8} = 5^{9}$, Faktoring verwenden.

Die folgenden Ausdrückepaare stellen auch verschiedene Zahlen dar:
- Wir haben $-2^2 = -4$, weil der Exponent nur auf $2$, während $(-2)^2 = 4$.
- Wir haben $\left(2^3\right)^2 = 2^6 = 64$, während $2^{3^2} = 2^9 = 512$, weil im zweiten Ausdruck der Exponent $3^2 = 9$ zuerst berechnet wird.
:::

## Wurzeln und Potenzen mit rationalen Exponenten

:::definizione{#radice titolo="n-te Wurzel"}
Seien Sie $n \geq 2$ eine natürliche Zahl. Für $a \geq 0$ die **Wurzel $n$-dies** von $a$, schriftlich $\sqrt[n]{a}$, ist die einzige Zahl $b \geq 0$ so dass $b^n = a$. Die Zahl $n$ wird **Index** der Wurzel genannt; für $n = 2$ wird $\sqrt{a}$ geschrieben. Zum Beispiel $\sqrt[3]{8} = 2$ weil $2^3 = 8$, und $\sqrt[4]{81} = 3$ weil $3^4 = 81$. Mit der Wurzel bestimmt man die Basis, wenn man die Potenz und den Exponent kennt.

- Wenn $n$ ungerade ist, ist die Wurzel auch für $a < 0$ definiert und ist negativ: $\sqrt[3]{-27} = -3$.
- Wenn $n$ gleich und $a < 0$ ist, existiert die Wurzel in den reellen Zahlen nicht, weil eine Macht mit einem gleichmäßigen Exponenten niemals negativ ist.

Aus demselben Grund $\sqrt{x^2} = |x|$; z.B. $\sqrt{(-5)^2} = \sqrt{25} = 5$.
:::

:::definizione{#esponente-razionale titolo="Potenz mit gebrochenem Exponenten"}
Für $a > 0$ und zwei Ganzzahlen $m$ und $n$ mit $n \geq 2$ definieren wir
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left( \sqrt[n]{a} \right)^m .
$$
Diese Definition bewahrt die Regeln für die Befugnisse. Da $\left( a^{\frac{1}{n}} \right)^n = a^{\frac{1}{n} \cdot n} = a$ muss die Zahl $a^{\frac{1}{n}}$ die $n$. Wurzel von $a$ sein. Die Berechnung ist kürzer, wenn wir zuerst die Wurzel nehmen und sie dann auf die erforderliche Leistung heben:
$$
8^{\frac{2}{3}} = \left( \sqrt[3]{8} \right)^2 = 2^2 = 4,
\qquad
16^{-\frac{3}{4}} = \frac{1}{\left( \sqrt[4]{16} \right)^3} = \frac{1}{2^3} = \frac{1}{8} .
$$
Wurzeln als Kräfte zu schreiben erlaubt uns, die Regeln für alle Berechnungen mit Wurzeln zu verwenden.
:::

:::teorema{#proprieta-radici titolo="Wurzelgesetze"}
Für $a, b > 0$ und natürliche Zahlen $n, k \geq 2$ halten sich folgende Identitäten.

- Wurzel eines Produktes und eines Quotienten: $\sqrt[n]{a\,b} = \sqrt[n]{a}\,\sqrt[n]{b}$ und $\sqrt[n]{\dfrac{a}{b}} = \dfrac{\sqrt[n]{a}}{\sqrt[n]{b}}$.
- Wurzel einer Wurzel: $\sqrt[k]{\sqrt[n]{a}} = \sqrt[k \cdot n]{a}$.
- Unveränderliche Eigenschaften: $\sqrt[n]{a^m} = \sqrt[n \cdot k]{a^{m \cdot k}}$.

Die Eigenschaften der mit fraktionslosen Vertretern geschriebenen Potenzen sind zum Beispiel $\sqrt[3]{\sqrt{a}} = \left( a^{\frac{1}{2}} \right)^{\frac{1}{3}} = a^{\frac{1}{6}} = \sqrt[6]{a}$. Sie dienen dazu, die Wurzeln zu vereinfachen und die Wurzeln mit verschiedenen Indizes zu vermehren:
$$
\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3},
\qquad
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{32} .
$$
:::

:::attenzione
Die Quadratwurzel einer Summe ist *nicht* die Summe der Quadratwurzeln. Zum Beispiel $\sqrt{9 + 16} = \sqrt{25} = 5$, während $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

## Wissenschaftliche Schreibweise und Vergleich von Potenzen

:::definizione{#notazione-scientifica titolo="Wissenschaftliche Schreibweise"}
Eine positive Zahl wird in **wissenschaftliche Notation** geschrieben, wenn sie die Form hat
$$
k \cdot 10^n
\qquad\text{mit}\qquad
1 \leq k < 10
\quad\text{und}\quad
n \text{ ganzzahlig} .
$$
Der Koeffizient $k$ hat vor dem Komma nur eine andere als Nullzahl, und der Exponent $n$ zählt, wie viele Stellen das Komma bewegt. Zum Beispiel $45\,000 = 4{,}5 \cdot 10^4$ und $0{,}0032 = 3{,}2 \cdot 10^{-3}$. Die Notation dient dazu, sehr große oder sehr kleine Zahlen zu schreiben und mit den Eigenschaften der Kräfte zu berechnen, wobei die Koeffizienten und die Kräfte von $10$ abgesehen werden:
$$
\frac{3{,}6 \cdot 10^{9}}{1{,}2 \cdot 10^{4}} = \frac{3{,}6}{1{,}2} \cdot 10^{9-4} = 3 \cdot 10^{5} .
$$
:::

:::osservazione{#riduzione-notazione-scientifica titolo="Koeffizient in den Bereich zwischen 1 und 10 bringen"}
Nach einem Produkt oder einem Quotient kann der Koeffizient weniger als $1$ oder mehr oder gleich $10$ betragen. In diesem Fall wird das Komma des Koeffizienten verschoben und der Exponent korrigiert, der für jeden Platz links um $1$ erhöht und um $1$ für jeden Platz rechts verringert wird. Zum Beispiel
$$
(4 \cdot 10^{5}) \cdot (5 \cdot 10^{-2}) = 20 \cdot 10^{3} = 2 \cdot 10^{4},
\qquad
\frac{2 \cdot 10^{6}}{5 \cdot 10^{2}} = 0{,}4 \cdot 10^{4} = 4 \cdot 10^{3} .
$$
Der Wert der Zahl ist unverändert, weil der Koeffizient durch $10$ geteilt wird und die Leistung mit $10$ multipliziert wird oder umgekehrt.
:::

:::teorema{#confronto-potenze titolo="Potenzen vergleichen"}
In zwei Fällen können Kräfte mit positiven Basen und positiven Exponenten direkt verglichen werden.

- Mit der gleichen Basis $a > 1$ gibt der größere Exponent die größere Leistung, also $3^{12} > 3^{10}$. Liegt die Basis zwischen $0$ und $1$, so wird die Reihenfolge umgekehrt: $\left( \dfrac{1}{2} \right)^{5} < \left( \dfrac{1}{2} \right)^{3}$.
- Mit dem gleichen Exponenten $n > 0$ gibt die größere Basis die größere Leistung, also $5^{7} > 4^{7}$.

Wenn sich sowohl die Grundlagen als auch die Exponenten unterscheiden, erlauben uns die Regeln für die Befugnisse, den Vergleich auf einen dieser beiden Fälle zu reduzieren. Um $2^{30}$ und $3^{20}$ zu vergleichen, schreiben Sie beide Potenzen mit dem Exponenten $10$:
$$
2^{30} = \left( 2^3 \right)^{10} = 8^{10},
\qquad
3^{20} = \left( 3^2 \right)^{10} = 9^{10},
$$
$2^{30} < 3^{20}$. Zum Vergleich $4^{15}$ und $8^{11}$ die beiden Kräfte mit Basis geschrieben werden $2$, erhalten $4^{15} = 2^{30}$ und $8^{11} = 2^{33}$; $4^{15} < 8^{11}$.
:::

## Die Exponentialfunktion

:::definizione{#funzione-esponenziale titolo="Exponentialfunktion"}
Für eine feste reelle Zahl $a > 0$ mit $a \neq 1$ ist die **Exponentialfunktion** mit Basis $a$
$$
y = a^x ,
$$
definiert für jede $x$ Real. Die Basis ist positiv, weil mit $a < 0$ Leistung wie $a^{\frac{1}{2}}$ nicht existieren, und es ist anders als $1$, weil $1^x = 1$ für alle $x$. Für jede zulässige Basis hat das Diagramm drei Eigenschaften.

- Sie durchläuft $(0;1)$, seit $a^0 = 1$, und auch bis $(1;a)$.
- Sie liegt ganz über der $x$ Achse, weil $a^x > 0$ für alle $x$.
- An einem Ende des Graphen nähert sich die Kurve der $x$ Achse, ohne sie zu berühren, so dass die $x$ Achse eine **horizontale Asymptote** ist.

Die Exponentialfunktion beschreibt die Größen, die mit dem gleichen Faktor in gleichen Zeitintervallen multipliziert werden. Ein Kapital, das um $10\%$ jährlich wächst, mit Zinsen, die jährlich zum Kapital addiert werden, wird jedes Jahr mit $1{,}1$ multipliziert, so dass ein Anfangskapital $C$ nach $x$ Jahren $C \cdot 1{,}1^{x}$ wert ist.
:::

:::teorema{#monotonia-esponenziale titolo="Steigende und fallende Exponentialfunktion"}
Die Funktion $y = a^x$ nimmt je nach Basis zu oder ab.

- Wenn $a > 1$, die Funktion ist **vergrößert**: ein größerer Exponent gibt eine größere Leistung.
- Wenn $0 < a < 1$, die Funktion ist **verringert**: ein größerer Exponent gibt eine kleinere Leistung.

In beiden Fällen nimmt die Funktion unterschiedliche Werte an verschiedenen Punkten an, so
$$
a^{u} = a^{v} \iff u = v .
$$
Die Graphen von $y = 2^x$ und $y = \left( \dfrac{1}{2} \right)^x$ sind Reflexionen voneinander über die $y$ Achse, weil $\left( \dfrac{1}{2} \right)^x = 2^{-x}$. Diese beiden Eigenschaften erlauben es uns, exponentielle Gleichungen und Ungleichungen zu lösen.

::grafico{f="2^x;0.5^x" xmin=-3.5 xmax=3.5 ymin=-0.5 ymax=9 punti="0,1,pieno;1,2,pieno;-1,2,pieno" asintoti="y=0" legenda="y = 2^x;y = \left(\frac{1}{2}\right)^x" titolo="Die Funktion $y = 2^x$ steigt und $y = \left(\dfrac{1}{2}\right)^x$ fällt. Beide Graphen verlaufen durch $(0;1)$ und liegen symmetrisch zur $y$-Achse"}

:::

:::osservazione{#confronto-basi titolo="Vergleich von Exponentialfunktionen mit verschiedenen Basen"}
Wenn $1 < a < b$, dann $a^x < b^x$ mal $x > 0$ und $a^x > b^x$ mal $x < 0$, während $x = 0$ beide Potenzen $1$ wert sind. Zum Beispiel $2^{3} = 8 < 27 = 3^{3}$, während $2^{-1} = \dfrac{1}{2}$ größer als $3^{-1} = \dfrac{1}{3}$ ist. Es ist die Eigenschaft des Vergleichs der Kräfte mit dem gleichen Exponent, der auf dem Diagramm gelesen wird, wo rechts von Achse $y$ das Diagramm von $3^x$ über dem von $2^x$ liegt und links unten steht.

::grafico{f="2^x;3^x" xmin=-3.5 xmax=3 ymin=-0.5 ymax=9 punti="0,1,pieno;1,2,pieno;1,3,pieno" segmenti="1,0,1,3" asintoti="y=0" legenda="y = 2^x;y = 3^x" titolo="Für $x > 0$ liegt der Graph von $y = 3^x$ über dem von $y = 2^x$, für $x < 0$ darunter"}

:::

## Logarithmen

:::definizione{#logaritmo titolo="Logarithmus"}
Sia $a > 0$ mit $a \neq 1$ und $b > 0$. **logaritmo auf der Basis von $a$ von $b$**, geschrieben $\log_a b$, ist der Exponent, dem $a$ angehoben werden muss, um $b$ zu erhalten:
$$
\log_a b = c \iff a^c = b .
$$
Die Nummer $a$ heißt **base**und $b$ ist**Thema**. Zum Beispiel $\log_2 8 = 3$, weil $2^3 = 8$, $\log_{10} 0{,}01 = -2$, weil $10^{-2} = 0{,}01$, und $\log_3 \sqrt{3} = \dfrac{1}{2}$, weil $3^{\frac{1}{2}} = \sqrt{3}$. Der Logarithmus wird verwendet, um einen unbekannten Exponenten zu finden. Gleichung $2^x = 8$ hat $x = 3$-Lösung, die im Kopf liegt; Gleichung $2^x = 5$ hat $x = \log_2 5$-Lösung, die eine Zahl zwischen $2$ und $3$ ist, weil $2^2 < 5 < 2^3$.
:::

:::teorema{#condizioni-esistenza-logaritmo titolo="Definitionsbedingungen des Logarithmus"}
Der Logarithmus $\log_a b$ ist definiert, wenn und nur wenn die folgenden drei Bedingungen gleichzeitig sind:
$$
\begin{cases}
b > 0 \\
a > 0 \\
a \neq 1
\end{cases}
$$
Die Bedingung für dieses Thema ist, dass eine positive Grundleistung immer positiv ist. Kein Exponent gibt also $0$ oder eine negative Zahl, und $\log_2 0$ und $\log_2 (-4)$ gibt es nicht. In Gleichungen und Ungleichungen enthält das Argument häufig Unbekannte, und der Existenzzustand wird zu einer Ungleichung; zum Beispiel $\log_3 (x - 2)$ existiert, wenn $x - 2 > 0$, d.h. $x > 2$.
:::

:::teorema{#valori-notevoli-logaritmo titolo="Besondere Logarithmuswerte"}
Für jede Basis $a > 0$ mit $a \neq 1$ halten sich folgende Identitäten:
$$
\log_a 1 = 0,
\qquad
\log_a a = 1,
\qquad
\log_a a^n = n,
\qquad
a^{\log_a b} = b \quad (b > 0) .
$$
Die ersten drei Parabeln übersetzen $a^0 = 1$, $a^1 = a$ und $a^n = a^n$; die letzte besagt, dass $\log_a b$ genau der Exponent ist, der $a$ gegeben, produziert $b$. Die Logarithmen, deren Argument eine Basisleistung ist, werden im Kopf berechnet:
$$
\log_5 125 = \log_5 5^3 = 3,
\qquad
\log_2 \frac{1}{16} = \log_2 2^{-4} = -4,
\qquad
\log_{\frac{1}{3}} 9 = -2 ,
$$
wobei der letzte Wert aus $\left( \dfrac{1}{3} \right)^{-2} = 3^2 = 9$ folgt.
:::

:::definizione{#funzione-logaritmica titolo="Logarithmusfunktion"}
Für $a > 0$ mit $a \neq 1$ ist die **logarithmische Funktion** $y = \log_a x$ für $x > 0$ definiert. Sein Graph ist die Reflexion des Graphen von $y = a^x$ über die Linie $y = x$, da der Punkt $(u;v)$ auf dem Graphen von $y = a^x$ liegt, wenn und nur, wenn der Punkt $(v;u)$ auf dem Graphen von $y = \log_a x$ liegt. Die Eigenschaften des Logarithmus folgen denen der exponentiellen Funktion.

- Das Diagramm geht durch $(1;0)$ und $(a;1)$, es ist alles rechts von der Achse $y$ und die Achse $y$ ist ein vertikales **Asymptote**.
- Wenn $a > 1$ die Funktion steigt; wenn $0 < a < 1$ abnimmt.
- Wenn $a > 1$ Logarithmus negativ ist, ist der Logarithmus für $0 < x < 1$ negativ und für $x > 1$; wenn $0 < a < 1$ Zeichen ausgetauscht werden.

Das Zeichen eines Logarithmus kann daher ohne Bewertung gefunden werden. Zum Beispiel $\log_3 0{,}5 < 0$, weil die Basis ist größer als $1$ und das Argument ist weniger als $1$, während $\log_{\frac{1}{2}} 5 < 0$, weil die Basis weniger als $1$ und das Argument ist größer als $1$.

::grafico{f="2^x;log(x)/log(2);x" xmin=-3 xmax=6 ymin=-3 ymax=6 uguale=1 punti="0,1,pieno;1,0,pieno;1,2,pieno;2,1,pieno" legenda="y = 2^x;y = \log_2 x;y = x" titolo="Der Graph von $y = \log_2 x$ ist das Spiegelbild des Graphen von $y = 2^x$ an der Geraden $y = x$. Dem Punkt $(1;2)$ entspricht der Punkt $(2;1)$"}

::grafico{f="log(x)/log(2);log(x)/log(0.5)" xmin=-0.5 xmax=8.5 ymin=-3.5 ymax=3.5 punti="1,0,pieno;2,1,pieno;2,-1,pieno" asintoti="x=0" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="Die Funktion $y = \log_2 x$ steigt und $y = \log_{\frac{1}{2}} x$ fällt. Beide sind für $x > 0$ definiert und haben den Wert $0$ an der Stelle $x = 1$"}

:::

## Logarithmengesetze

:::teorema{#proprieta-logaritmi titolo="Logarithmengesetze"}
Die folgenden Identitäten halten für jede Basis $a > 0$ mit $a \neq 1$, jegliche Argumente $b > 0$ und $c > 0$ und jeder echte Exponent $n$.

- Logarithmus eines Produktes: $\log_a (b\,c) = \log_a b + \log_a c$.
- Logarithmus eines Quotienten: $\log_a \dfrac{b}{c} = \log_a b - \log_a c$.
- Logarithmus einer Potenz: $\log_a b^n = n \log_a b$.

Dies sind die Regeln für die Befugnisse, die in Form von Exponenten ausgedrückt werden. Wenn $b = a^u$ und $c = a^v$, dann $b\,c = a^{u+v}$, so ist der Exponent des Produkts die Summe der Exponenten. Diese Regeln erlauben es uns, mehrere Logarithmen mit derselben Basis zu einem zu kombinieren:
$$
\log_6 4 + \log_6 9 = \log_6 36 = 2,
\qquad
\log_2 40 - \log_2 5 = \log_2 8 = 3,
\qquad
\log_3 \sqrt[4]{27} = \frac{1}{4} \log_3 27 = \frac{3}{4} .
$$
:::

:::attenzione
Der Logarithmus einer Summe *nicht* ist die Summe der Logarithmen. Zum Beispiel $\log_2 (4 + 4) = \log_2 8 = 3$, während $\log_2 4 + \log_2 4 = 4$. Ebenso unterscheidet sich der Quotient zweier Logarithmen vom Logarithmus des Logarithmus; z.B. $\dfrac{\log_2 8}{\log_2 2} = \dfrac{3}{1} = 3$, während $\log_2 \dfrac{8}{2} = \log_2 4 = 2$.
:::

::::teorema{#cambio-di-base titolo="Formel für den Basiswechsel"}
Für $a > 0$ und $c > 0$, beide verschieden von $1$, und für $b > 0$, haben wir
$$
\log_a b = \frac{\log_c b}{\log_c a} .
$$
Diese Formel erlaubt es uns, jeden Logarithmus mit einer bequemen Basis, wie Basis $10$ auf einem Rechner zu schreiben und Logarithmen mit verschiedenen Basen zu vergleichen. Zum Beispiel
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3} .
$$
Wenn Sie $c = b$ wählen, erhalten Sie den Sonderfall $\log_a b = \dfrac{1}{\log_b a}$; z. B. $\log_4 8 = \dfrac{3}{2}$ und $\log_8 4 = \dfrac{2}{3}$.

:::dimostrazione
Sowohl $x = \log_a b$, d.h. $a^{x} = b$. $\log_c$ von beiden Seiten und mit dem Logarithmus einer Leistung ergibt $x \log_c a = \log_c b$. Da $a \neq 1$, es $\log_c a \neq 0$, dann $x = \dfrac{\log_c b}{\log_c a}$.
:::
::::

## Exponentialgleichungen und -ungleichungen

:::teorema{#equazioni-stessa-base titolo="Auf dieselbe Basis zurückführbare Gleichungen"}
Eine **exponentielle Gleichung** enthält das Unbekannte im Exponenten. Wenn beide Seiten als Potenzen derselben Basis $a$ mit $a > 0$ und $a \neq 1$ geschrieben werden können, können wir die Exponenten gleichsetzen:
$$
a^{f(x)} = a^{g(x)} \iff f(x) = g(x) .
$$
Die Regel gilt, weil die Exponentialfunktion an verschiedenen Punkten unterschiedliche Werte annimmt. Zum Beispiel
$$
\begin{aligned}
4^{x+1} = 8^{x}
&\iff 2^{2x+2} = 2^{3x} \\[6pt]
&\iff 2x + 2 = 3x \\[6pt]
&\iff x = 2 .
\end{aligned}
$$
Wenn Kräfte mit der gleichen Basis Exponenten haben, die sich durch eine Konstante unterscheiden, dann faktorisieren Sie die Leistung mit dem kleineren Exponenten. In der Gleichung $2^{x+1} + 2^{x} = 24$ haben wir $2^{x+1} = 2 \cdot 2^{x}$, also $3 \cdot 2^{x} = 24$, das heißt $2^x = 8$ und $x = 3$.
:::

:::teorema{#equazioni-esponenziali-elementari titolo="Elementare Exponentialgleichungen"}
Für $a > 0$ mit $a \neq 1$ hängen die Lösungen von $a^{x} = b$ vom Zeichen $b$ ab.

- Wenn $b > 0$, die Gleichung hat nur eine Lösung, $x = \log_a b$.
- Wenn $b \leq 0$, die Gleichung hat keine Lösungen, weil $a^x$ immer positiv ist.

Die Gleichung $2^{x} = 5$ hat beispielsweise Lösung $x = \log_2 5$, während die Gleichung $2^{x} = -1$ **keine Lösungen** hat. Auf dem Graphen ist die Lösung die horizontale Koordinaten des Punktes, an dem die horizontale Gerade $y = b$ dem Graphen von $y = a^x$ entspricht.

::grafico{f="2^x;5;-1" xmin=-3 xmax=3.5 ymin=-2 ymax=8 punti="2.3219,5,pieno" segmenti="2.3219,0,2.3219,5" etichette="2.4,0.6,x = log₂ 5" legenda="y = 2^x;y = 5;y = -1" titolo="Die Gerade $y = 5$ trifft $y = 2^x$ im Punkt mit der Abszisse $\log_2 5$ zwischen $2$ und $3$. Die Gerade $y = -1$ trifft den Graphen nicht"}

:::

:::teorema{#cambio-di-variabile titolo="Gleichungen mit Variablenwechsel"}
Wenn eine Gleichung $a^{x}$ und $a^{2x} = \left( a^x \right)^2$ enthält, setzen Sie $t = a^{x}$, um eine quadratische Gleichung in $t$ zu erhalten. Da $a^x$ positiv ist, halten Sie nur die Lösungen $t > 0$, dann zurück zur ursprünglichen Variable $x$. Zum Beispiel in der Gleichung
$$
9^{x} - 2 \cdot 3^{x} - 3 = 0
$$
$t = 3^{x}$, dann $9^x = t^2$ und die Gleichung wird
$$
t^2 - 2t - 3 = 0
\iff
t = 3
\;\vee\;
t = -1 .
$$
$t = -1$ wegwerfen, da $3^x = -1$ unmöglich ist. Ab $3^x = 3$ erhalten wir $x = 1$, die einzige Lösung.
:::

:::teorema{#disequazioni-esponenziali titolo="Exponentialungleichungen"}
Für $a > 0$ mit $a \neq 1$ kann eine Ungleichung zwischen zwei Potenzen mit der gleichen Basis als Ungleichung zwischen ihren Exponenten geschrieben werden.

- Wenn $a > 1$, dann $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$ und das Relationszeichen gleich bleiben.
- Wenn $0 < a < 1$, dann $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$ und das Relationszeichen umgekehrt.

Die Regel folgt der Monotonie des Exponentials, weil eine zunehmende Funktion die Ordnung behält und eine degressive Funktion sie umkehrt. Zum Beispiel
$$
3^{x-1} > 9
\iff
3^{x-1} > 3^2
\iff
x - 1 > 2
\iff
x > 3 ,
$$
$$
\left( \frac{1}{2} \right)^{x} \geq 8
\iff
\left( \frac{1}{2} \right)^{x} \geq \left( \frac{1}{2} \right)^{-3}
\iff
x \leq -3 .
$$

::grafico{f="0.5^x;8" xmin=-5 xmax=3 ymin=-1 ymax=12 punti="-3,8,pieno" segmenti="-3,0,-3,8" asintoti="y=0" legenda="y = \left(\frac{1}{2}\right)^x;y = 8" titolo="Der Graph von $y = \left(\dfrac{1}{2}\right)^x$ liegt genau dann auf oder über der Geraden $y = 8$, wenn $x \leq -3$ gilt"}

:::

:::osservazione{#disequazioni-sempre-vere titolo="Immer erfüllte oder unlösbare Ungleichungen"}
Da $a^x > 0$ für alle $x$ können einige exponentielle Ungleichungen ohne Berechnungen gelöst werden. Die Ungleichung $2^{x} > -3$ hält für jedes reale $x$, während die Ungleichung $2^{x} < 0$ keine Lösung hat.
:::

## Logarithmische Gleichungen und Ungleichungen

:::teorema{#equazioni-logaritmiche titolo="Logarithmische Gleichungen"}
Eine **logarithmische Gleichung** enthält die Unbekannte im Argument eines Logarithmus. Lösen Sie es in drei Schritten.

1. Schreiben Sie die Domain-Restriktionen, indem Sie jedes Argument positiv sein.
2. Verwenden Sie die Eigenschaften von Logarithmen, um die Gleichung auf die Form $\log_a f(x) = \log_a g(x)$ oder $\log_a f(x) = c$ zu reduzieren.
3. Lösen Sie $f(x) = g(x)$ oder $f(x) = a^c$ und halten Sie nur die Lösungen, die die Domain-Beschränkungen erfüllen.

Der dritte Schritt funktioniert, weil der Logarithmus auch an verschiedenen Punkten unterschiedliche Werte einnimmt. In der Gleichung $\log_2 x + \log_2 (x - 2) = 3$ sind z.B. die Definitionsmengenbeschränkungen
$$
\begin{cases}
x > 0 \\
x - 2 > 0
\end{cases}
\iff
x > 2 .
$$
Durch die Produktregel für Logarithmen wird die Gleichung $\log_2 \left( x^2 - 2x \right) = 3$, also
$$
x^2 - 2x = 2^3
\iff
x^2 - 2x - 8 = 0
\iff
x = 4
\;\vee\;
x = -2 .
$$
Nur $x = 4$ erfüllt den Zustand $x > 2$, so dass die Gleichung die einzigartige Lösung $x = 4$ hat.
:::

:::attenzione
Schreiben Sie die Einschränkungen der Definitionsmenge für die ursprüngliche Gleichung, bevor Sie die Eigenschaften von Logarithmen anwenden. Die transformierte Gleichung $\log_2 \left( x^2 - 2x \right) = 3$ hat auch die Lösung $x = -2$, seit $(-2)^2 - 2 \cdot (-2) = 8 > 0$. Die ursprüngliche Gleichung ist jedoch *nicht* definiert bei $x = -2$, weil sie $\log_2 (-2)$ enthält.
:::

:::teorema{#disequazioni-logaritmiche titolo="Logarithmische Ungleichungen"}
Für $a > 0$ mit $a \neq 1$ gelten folgende Äquivalenzen für Werte von $x$, für die $f(x) > 0$ und $g(x) > 0$.

- Wenn $a > 1$, dann $\log_a f(x) > \log_a g(x) \iff f(x) > g(x)$.
- Wenn $0 < a < 1$, dann $\log_a f(x) > \log_a g(x) \iff f(x) < g(x)$.

Die Lösungen müssen sowohl die Beschränkungen des Bereichs als auch die Ungleichung zwischen den Argumenten erfüllen, so dass ein System von Ungleichungen gelöst wird. Zum Beispiel, schriftlich $2 = \log_3 3^2$ gibt
$$
\log_3 (x - 1) < 2
\iff
\begin{cases}
x - 1 > 0 \\
x - 1 < 3^2
\end{cases}
\iff
\begin{cases}
x > 1 \\
x < 10
\end{cases}
\iff
1 < x < 10 .
$$
Bei einer Basis von weniger als $1$ kehrt die Ungleichungsrichtung um, und $\log_{\frac{1}{2}} x > -2$ entspricht dem $x > 0$- und $x < \left( \dfrac{1}{2} \right)^{-2} = 4$-System, also sind es $0 < x < 4$ Lösungen.

::grafico{f="log(x-1)/log(3);2" xmin=-1 xmax=12 ymin=-3 ymax=3.5 punti="10,2,vuoto;2,0,pieno" segmenti="10,0,10,2" asintoti="x=1" legenda="y = \log_3 (x - 1);y = 2" titolo="Der Graph von $y = \log_3 (x - 1)$ ist für $x > 1$ definiert und liegt unter der Geraden $y = 2$ für $1 < x < 10$"}

:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Substitution und Definitionsbedingungen"}
Sie können viele Gleichungen in vier Auswahlfragen schneller lösen, indem Sie die vorgeschlagenen Antworten testen.

- **Ersetzen der Optionen.** Für die Gleichung $2^{x+1} + 2^{x} = 24$ gibt die Option $x = 3$ $2^4 + 2^3 = 16 + 8 = 24$, und die Überprüfung dauert nur wenige Sekunden.
- **Beenden Sie die Auswahl mit den Definitionsmengenbeschränkungen.** In der Gleichung $\log_5 (x - 3) = 1$ ist jede Wahl mit $x \leq 3$ falsch, weil es das Argument Null oder negativ macht.
- **Beobachten Sie das Zeichen.** Eine positive Grundleistung ist immer positiv, und ein Logarithmus mit einer Basis von mehr als $1$ ist negativ für Themen zwischen $0$ und $1$. Sie können eine Wahl mit dem falschen Zeichen ausschließen, ohne irgendeine Berechnung zu machen.
- *Vers auf die Seite schauen.* Bei Abweichungen mit einer Basis von weniger als $1$ enthalten die Optionen häufig sowohl den korrekten als auch den nicht umgekehrten Bereich. Ein Wert des Bereichs wird getestet: für $\left( \dfrac{1}{2} \right)^x \geq 8$ gibt der Wert $x = -4$ $16 \geq 8$, so dass die Lösungen links von $-3$.
:::

:::osservazione{#stime-logaritmi titolo="Potenzen und Logarithmen abschätzen"}
Sie können viele Antwortoptionen unterscheiden, indem Sie die Größenordnung schätzen.

- **Logarithmen zwischen zwei Ganzen.** Da $2^{4} = 16 < 20 < 32 = 2^{5}$ und Funktion $\log_2 x$ wachsen, hat man $4 < \log_2 20 < 5$.
- **Logarithme auf Basis $10$.** Nur die Werte $\log_{10} 2 \approx 0{,}30$ und $\log_{10} 3 \approx 0{,}48$. Die Eigenschaften der Logarithmen werden z. B. $\log_{10} 6 = \log_{10} 2 + \log_{10} 3 \approx 0{,}78$ und $\log_{10} 5 = \log_{10} 10 - \log_{10} 2 \approx 0{,}70$ erreicht.
- **Mitarbeiter von $2$.** Da $2^{10} = 1024 \approx 10^{3}$, es $2^{20} \approx 10^{6}$ und $2^{30} \approx 10^{9}$.
- *Hintergrund oder selbst exponent.* Zum Vergleich der Kräfte werden mit derselben Basis oder mit demselben Exponent kopiert; für Produkte von sehr großen oder sehr kleinen Zahlen wird die wissenschaftliche Notation übertragen.
:::
