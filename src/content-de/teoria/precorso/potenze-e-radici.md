---
titolo: "Potenzen und Wurzeln"
sommario: "Potenzen mit ganzzahligen, rationalen und reellen Exponenten und ihre Eigenschaften, n-te Wurzeln und ihre Definitionsbereiche, das Rationalmachen des Nenners und der Vergleich von Potenzen und Wurzeln."
---

## Potenzen mit natürlichen und ganzzahligen Exponenten

:::definizione{#potenze-a-esponente-intero titolo="Potenz mit natürlichem oder ganzzahligem Exponenten"}
Für $a \in \mathbb{R}$ und eine natürliche Zahl $n$ mit $n \geq 1$ ist die **Potenz** $a^n$ das Produkt aus $n$ Faktoren, die alle gleich $a$ sind:
$$
a^n = \underbrace{a \cdot a \cdots a}_{n \ \text{Faktoren}} .
$$
Die Definition wird auf ganzzahlige Exponenten erweitert. Für $a \neq 0$ setzt man
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n} .
$$
Zum Beispiel $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8}$ und $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{1}{\frac{2}{3}} = \dfrac{3}{2}$.

Die beiden Positionen werden so gewählt, dass die Regel des Produkts von Potenzen mit der gleichen Basis, $a^m \cdot a^n = a^{m+n}$, weiterhin gilt, wenn ein Exponent null oder negativ ist. Die Regel erfordert $a^n \cdot a^0 = a^{n+0} = a^n$ und Division durch $a^n$ erhalten Sie $a^0 = 1$. Es erfordert $a^n \cdot a^{-n} = a^{n-n} = a^0 = 1$, also $a^{-n}$ ist die Zahl, die mit $a^n$ multipliziert wird $1$, dh $\dfrac{1}{a^n}$.
:::

:::osservazione
Bei negativem Basiswert hängt das Vorzeichen der Potenz von der **Gleichmäßigkeit des Exponenten ab**: $(-2)^4 = 16$ und $(-2)^3 = -8$. Schreiben $-2^4$ bedeutet das Gegenteil von $2^4$, d.h $-16$, weil die Hebung auf die Macht *Vorherige* Vorzeichenwechsel.

::grafico{f="x^2;x^3" xmin=-2.6 xmax=2.6 ymin=-9 ymax=9 punti="-2,4,pieno;-2,-8,pieno" etichette="1,7,y = x³;-2.5,7.5,y = x²;-1.85,5,(−2)² = 4;-1.75,-8.3,(−2)³ = −8" titolo="Bei negativer Basis ist $x^2$ positiv und $x^3$ negativ. Der Graph von $y = x^2$ ist symmetrisch zur $y$-Achse, der von $y = x^3$ ist punktsymmetrisch zum Ursprung"}

:::

:::osservazione
Basis $0$ und $n \geq 1$ gilt $0^n = 0$, weil ein Produkt, das einen Nullfaktor enthält, nichtig ist. Die Schriften $0^{-n}$ und $0^0$ Ich bin stattdessen **ohne Bedeutung**. Die erste würde $\dfrac{1}{0^n} = \dfrac{1}{0}$ geben, und die Teilung durch Null ist nicht definiert. Die zweite ist ausgeschlossen, weil die Position $a^0 = 1$ aus $a^n \cdot a^0 = a^n$ durch $a^n$ geteilt wird und mit $a = 0$ diese Division unmöglich ist. Aus diesem Grund ist die Basis in einem wörtlichen Ausdruck mit negativen oder Null-Exponenten anders als Null: z. B. $x^{-2} = \dfrac{1}{x^2}$ gilt für $x \neq 0$.
:::

:::attenzione
Allgemein $a^{-n}$ ist **anders** von $-a^n$. Für $a = 2$ und $n = 3$ es gilt $2^{-3} = \dfrac{1}{8}$, das ist positiv, während $-2^3 = -8$. Der negative Exponent zeigt den **reciproco** an, d. h. $1$ geteilt durch die Potenz, so dass das Vorzeichen von $a^n$ unverändert bleibt; z. B. ist $(-2)^{-3} = \dfrac{1}{(-2)^3} = -\dfrac{1}{8}$ negativ, weil der Exponent $3$ ungerade ist.
:::

## Potenzgesetze

::::teorema{#proprieta-delle-potenze titolo="Potenzgesetze"}
Für $a, b > 0$ und $m, n$ Reale (mit negativen Basen gelten für *Innen* Vertreter):

- Produkt von Potenzen mit derselben Basis: $a^m \cdot a^n = a^{m+n}$; z. B. $2^3 \cdot 2^4 = 2^7 = 128$;
- Quotienten von Potenzen mit derselben Basis: $\dfrac{a^m}{a^n} = a^{m-n}$; z. B. $\dfrac{5^6}{5^4} = 5^2 = 25$;
- Potenz: $(a^m)^n = a^{mn}$; z. B. $(3^2)^3 = 3^6 = 729$;
- Produkt von Potenzen mit demselben Exponenten: $a^n \cdot b^n = (ab)^n$; z. B. $2^3 \cdot 5^3 = 10^3 = 1000$;
- Quotienten von Potenzen mit demselben Exponenten: $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$; z. B. $\dfrac{6^2}{3^2} = 2^2 = 4$.

Die Eigenschaften verwandeln Produkte und Quotienten von Potenzen in eine **Potenzszahl** und sind das Werkzeug, mit dem die Ausdrücke vereinfacht werden; in den Übungen werden in *beide* Verse verwendet, auch um eine Potenz in eine bequemere Form wie $8^{10} = (2^3)^{10} = 2^{30}$ umzuschreiben.

:::dimostrazione
Die Idee ist, Faktoren zu zählen, für natürliche Exponenten $m, n \geq 1$. Das Produkt $a^m \cdot a^n$ besteht aus $m$ Faktoren gleich zu $a$, gefolgt von $n$ Faktoren gleich zu $a$, enthält $m + n$ Faktoren und ist $a^{m+n}$ wert. Die Potenz $(a^m)^n$ ist das Produkt von $n$ Faktoren gleich $a^m$, und jeder von ihnen enthält $m$ Faktoren gleich $a$, so dass die Faktoren insgesamt $mn$ und $(a^m)^n = a^{mn}$.

Der Artikel $a^n \cdot b^n$ enthält $n$ Faktoren, die gleich $a$ und $n$ Faktoren, die gleich $b$ sind. Für die wechsel- und assoziativen Eigenschaften des Produkts sind die Faktoren in $n$ Paare $ab$, dann $a^n b^n = (ab)^n$ zusammengefasst. Für den Quotient mit $m > n$, die erste Eigenschaft gibt $a^m = a^{m-n} \cdot a^n$, und die Division der beiden Seiten durch $a^n$ ergibt $\dfrac{a^m}{a^n} = a^{m-n}$; der Quotient $\dfrac{a^n}{b^n}$ ist wie das Produkt, wobei die Faktoren in $n$ Brüche $\dfrac{a}{b}$ zusammengefasst werden.

Positionen $a^0 = 1$ und $a^{-n} = \dfrac{1}{a^n}$ wurden so gewählt, dass dieselben Gleichungen auch für ganzzahlige Exponenten gelten. Für rationale und reelle Exponenten folgen sie aus den Definitionen von $a^{\frac{m}{n}}$ und $a^x$.
:::
::::

:::esempio{titolo="Verschiedene Basen in Primfaktoren zerlegen"}
$$
\begin{aligned}
\frac{4^5 \cdot 9^3}{6^8}
&= \frac{(2^2)^5 \cdot (3^2)^3}{(2 \cdot 3)^8} \\[6pt]
&= \frac{2^{10} \cdot 3^6}{2^8 \cdot 3^8} \\[6pt]
&= 2^{10-8} \cdot 3^{6-8} = 2^2 \cdot 3^{-2} = \frac{4}{9}
\end{aligned}
$$
Die Basen $4$, $9$ und $6$ sind unterschiedlich, so dass die Eigenschaften mit der gleichen Basis nicht sofort gelten. Jede Basis zerfällt in **Fertigfaktoren**: $4 = 2^2$, $9 = 3^2$ und $6 = 2 \cdot 3$. Die Potenz und die Potenz eines Produkts bringen dann den Ausdruck nur an die Basen $2$ und $3$, und für jede Base nehmen sich die Exponenten des Zählers und des Nenners ab.
:::

:::attenzione
Die Eigenschaften betreffen **Produkte und Quotienten**. Für die Potenz einer Summe gilt **Ausmultiplizieren des Binoms**, und im Allgemeinen $(a + b)^n$ ist *anders* von $a^n + b^n$: zum Beispiel $(3 + 4)^2 = 49$, während $3^2 + 4^2 = 25$. Ebenso unterscheidet sich die Summe $a^m + a^n$ im Allgemeinen von $a^{m+n}$: $2^2 + 2^3 = 12$, während $2^5 = 32$.
:::

:::attenzione
Die Potenz von $(a^m)^n$ ist *unterschiedlich* im Allgemeinen von $a^{m^n}$. Für Konvention bedeutet Schreiben $a^{m^n}$ $a$ hoch zu Exponent $m^n$, dann wird es zuerst $m^n$ berechnet. Zum Beispiel $(2^3)^2 = 2^6 = 64$, während $2^{3^2} = 2^9 = 512$.
:::

## n-te Wurzeln

:::definizione{#radici titolo="n-te Wurzel und Definitionsbedingungen"}
Für $n$ natürlich mit $n \geq 2$:

- wenn $n$ ist *ungerade*, $\sqrt[n]{a}$ wird für jede $a \in \mathbb{R}$ und es ist die einzige reelle Zahl $x$ so dass $x^n = a$; zum Beispiel $\sqrt[3]{-8} = -2$, weil $(-2)^3 = -8$;
- Wenn $n$ *pari* ist, ist $\sqrt[n]{a}$ für $a \geq 0$ definiert und ist die einzige reelle Zahl $x \geq 0$ so, dass $x^n = a$; z.B. $\sqrt{49} = 7$, während $\sqrt{-4}$ in $\mathbb{R}$ bedeutungslos ist, weil jedes Quadrat größer oder gleich Null ist.

Die Wurzel ist gleich definitionsgemäß **größer oder gleich Null**: Gleichung $x^2 = 49$ hat die beiden Lösungen $x = \pm 7$, während das Symbol $\sqrt{49}$ *nur* $7$ anzeigt. Die Bedingung "eine Wurzel von mehr oder gleich Null pro Index gleich" ist die **Definitionsbedingung**, die jede Übung mit Wurzeln öffnet.

::grafico{f="sqrt(x)" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="Die Quadratwurzelfunktion $y = \sqrt{x}$ ist für $x \geq 0$ definiert und nimmt nur Werte größer oder gleich null an"}

::grafico{f="sqrt(x)^4;x;sqrt(x)" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda="y = x^2 \ (x \geq 0);y = x;y = \sqrt{x}" punti="2,4,pieno,P;4,2,pieno,P′" segmenti="2,4,4,2" etichette="0.3,4.5,y = x²;4.1,1.4,y = √x;4.2,4.6,y = x" titolo="Für $x \geq 0$ sind die Graphen von $y = x^2$ und $y = \sqrt{x}$ zueinander symmetrisch bezüglich der Winkelhalbierenden $y = x$. Dem Punkt $P(2, 4)$ des ersten Graphen entspricht der Punkt $P'(4, 2)$ des zweiten"}

:::

:::esempio{titolo="Bedingungen für die Definitionsmenge"}
$\sqrt{2x - 6}$ hat einen Index, der $2x - 6 \geq 0$, also $x \geq 3$, die Wurzel $\sqrt[3]{2x - 6}$ hat einen ungeraden Index und existiert für jeden wirklichen $x$. Sind mehr als eine Wurzeln vorhanden, so müssen die Bedingungen *zusammen*gelten und sich an**System**: für $\sqrt{x - 1} + \sqrt{5 - x}$
$$
\begin{cases}
x - 1 \geq 0 \\
5 - x \geq 0
\end{cases}
\qquad\Longrightarrow\qquad 1 \leq x \leq 5 .
$$

::grafico{f="sqrt(2*x-6);cbrt(2*x-6)" xmin=-2 xmax=9 ymin=-3 ymax=4 punti="3,0,pieno" etichette="6.6,3.4,y = √(2x − 6);6.6,1,y = ∛(2x − 6)" titolo="Die Funktion $y = \sqrt{2x - 6}$ ist nur für $x \geq 3$ definiert, die gestrichelt gezeichnete Funktion $y = \sqrt[3]{2x - 6}$ dagegen für jedes reelle $x$"}

:::

::::teorema{#proprieta-delle-radici titolo="Wurzelgesetze"}
Für $a, b \geq 0$ (mit $b > 0$ in den Quotienten), Index $m, n \geq 2$ und natürliche Exponent $k \geq 1$:
$$
\sqrt[n]{ab} = \sqrt[n]{a} \, \sqrt[n]{b}, \qquad
\sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}}, \qquad
\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}, \qquad
\sqrt[n]{a^k} = \left(\sqrt[n]{a}\right)^{k} .
$$
Außerdem gilt das **Erweiterungsgesetz für Wurzeln**: für jeden natürlichen $p \geq 1$,
$$
\sqrt[n]{a^k} = \sqrt[np]{a^{kp}} .
$$
Mit dem ersten Eigentum Sie **die Faktoren extrahieren** mit Wurzelzeichen, zum Beispiel $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$; mit der unveränderlichen Eigenschaft werden zwei Wurzeln zum gleichen Index gebracht, zum Beispiel $\sqrt{3} = \sqrt[2 \cdot 3]{3^{1 \cdot 3}} = \sqrt[6]{27}$, auf der Grundlage des Vergleichs der Wurzeln.

:::dimostrazione
Die Idee ist, die Einzigartigkeit der Wurzel zu verwenden. Die Definition $\sqrt[n]{ab}$ ist die einzige Zahl größer oder gleich Null, deren Exponentleistung $n$ $ab$ beträgt. Die Zahl $\sqrt[n]{a}\,\sqrt[n]{b}$ ist größer oder gleich Null, da sie das Produkt von zwei Ziffern größer oder gleich Null ist und für die Potenz eines Produkts gilt
$$
\left(\sqrt[n]{a}\,\sqrt[n]{b}\right)^n = \left(\sqrt[n]{a}\right)^n \left(\sqrt[n]{b}\right)^n = ab .
$$
Also gilt $\sqrt[n]{a}\,\sqrt[n]{b} = \sqrt[n]{ab}$. Die anderen Ähnlichkeiten zeigen sich in gleicher Weise, indem sie sicherstellen, dass ein Mitglied größer oder gleich Null ist und dass seine Stärke mit dem Index des anderen Seite gleich ist, indem es das andere Mitglied verwurzelt. Die Zahl $\sqrt[m]{\sqrt[n]{a}}$ ist beispielsweise größer oder gleich Null und bei der Potenz
$$
\left(\sqrt[m]{\sqrt[n]{a}}\right)^{mn} = \left(\left(\sqrt[m]{\sqrt[n]{a}}\right)^{m}\right)^{n} = \left(\sqrt[n]{a}\right)^{n} = a ,
$$
Also ist es $\sqrt[mn]{a}$.
:::
::::

:::attenzione
Das Symbol $|a|$ zeigt den **Betrag** von $a$, d.h $a$ selbst wenn $a \geq 0$ und $-a$ wenn $a < 0$; zum Beispiel $|5| = 5$ und $|-5| = 5$. Siehe Kapitel über Gleichungen und Abweichungen mit dem absoluten Wert. Für die Quadratwurzel eines Quadrats ist es gültig $\sqrt{a^2} = |a|$, während die Gleichstellung $\sqrt{a^2} = a$ ist **falsch** für $a < 0$: zum Beispiel $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$.

::grafico{f="sqrt(x^2);x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="-3,3,pieno;-3,-3,vuoto" titolo="Der Graph von $y = \sqrt{x^2}$ stimmt mit dem von $y = |x|$ überein. Die gestrichelte Gerade $y = x$ stimmt nur für $x \geq 0$ mit dem Graphen überein. Bei $x = -3$ verläuft der Graph durch $(-3, 3)$ und die Gerade durch $(-3, -3)$"}

:::

:::esempio{titolo="Faktoren mit Variablen vor die Wurzel ziehen"}
Für jeden echten $a$ ist der Wurzelgrad $50a^2$ größer oder gleich Null, und
$$
\sqrt{50a^2} = \sqrt{25a^2 \cdot 2} = \sqrt{25a^2}\,\sqrt{2} = 5|a|\sqrt{2} .
$$
Der Faktor $a^2$ kommt aus der Quadratwurzel wie $|a|$, weil $\sqrt{a^2} = |a|$; das Ergebnis ist also größer oder gleich Null für jede $a$, wie jede Wurzel mit geradem Wurzelexponenten. Bei ungeradem Index erscheint der absolute Wert nicht. Die ungerade Indexwurzel existiert und ist einzigartig für jede reelle Wurzel, so dass die Demonstration der Produkteigenschaften gilt auch mit negativen Wurzelungen; z.B. $\sqrt[3]{16a^3} = \sqrt[3]{8a^3}\,\sqrt[3]{2} = 2a\sqrt[3]{2}$, die für $a < 0$ ist negativ wie die Wurzel.
:::

:::attenzione
Die Wurzel einer Summe ist *anders* als die Summe der Wurzeln: $\sqrt{9 + 16} = \sqrt{25} = 5$, während $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Die Eigenschaften der Wurzeln betreffen Produkte und Quotienten der Radikanden, wie die Eigenschaften der Potenzen.
:::

:::osservazione
Die Immobilie $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ erfordert $a, b \geq 0$. Wenn $a$ und $b$ beide negativ sind, das Produkt $ab$ positiv ist und $\sqrt{ab}$ besteht, während $\sqrt{a}$ und $\sqrt{b}$ existieren nicht; zum Beispiel $\sqrt{(-4)(-9)} = \sqrt{36} = 6$. Aus diesem Grund $\sqrt{x(x - 3)}$ und $\sqrt{x}\,\sqrt{x - 3}$ Sie haben unterschiedliche Definitionsbedingungen. Die erste erfordert $x(x - 3) \geq 0$, d.h. $x \leq 0$ oder $x \geq 3$; die zweite erfordert
$$
\begin{cases}
x \geq 0 \\
x - 3 \geq 0
\end{cases}
\qquad\Longrightarrow\qquad x \geq 3 .
$$
Die beiden Ausdrücke sind gleich $x \geq 3$, während für $x \leq 0$ nur die erste existiert.
:::

## Potenzen mit rationalen und reellen Exponenten

:::definizione{#esponente-razionale titolo="Potenz mit rationalem Exponenten"}
Für $a > 0$, $m$ Ganz und $n$ Natur mit $n \geq 2$, stellt sich
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} .
$$
Insbesondere sind $a^{\frac{1}{n}} = \sqrt[n]{a}$ und $a^{-\frac{1}{2}} = \dfrac{1}{\sqrt{a}}$. Mit dieser Definition werden die Eigenschaften der Potenzen **weiter aufrechterhalten**, so dass die Wurzelberechnungen nach den Regeln der Exponenten durchgeführt werden können:
$$
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2}} \cdot 2^{\frac{1}{3}} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{2^5} .
$$
:::

:::esempio{titolo="Potenzen mit rationalen Exponenten berechnen"}
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad
16^{-\frac{3}{4}} = \frac{1}{16^{\frac{3}{4}}} = \frac{1}{\left(\sqrt[4]{16}\right)^{3}} = \frac{1}{2^3} = \frac{1}{8}
$$
In beiden Fällen wird die Wurzel vor der Potenz berechnet, weil $\sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$ für die Eigenschaften der Wurzeln, und die Wurzeln $\sqrt[3]{8} = 2$ und $\sqrt[4]{16} = 2$ sind ganze Zahlen. Das gleiche Ergebnis ergibt sich, indem man die Basis als Potenz von $2$ schreibt und die Zahl der Exponenten multipliziert: $8^{\frac{2}{3}} = (2^3)^{\frac{2}{3}} = 2^2$ und $16^{-\frac{3}{4}} = (2^4)^{-\frac{3}{4}} = 2^{-3}$.
:::

:::attenzione
Die Basis der Potenzen mit rationalen Exponenten ist **positiv**. Mit negativem Fundament verliert das Schreiben die Konsistenz: $(-8)^{\frac{1}{3}}$ sollte $\sqrt[3]{-8} = -2$ wert sein, während der gleiche Bruch wie $\dfrac{2}{6}$ $\sqrt[6]{(-8)^2} = \sqrt[6]{64} = 2$ geschrieben würde. Für die Wurzeln negativer Zahlen ist die Notation $\sqrt[3]{-8}$ mit ungeradem Wurzelexponenten zu verwenden.
:::

:::definizione{#esponente-reale titolo="Potenz mit reellem Exponenten"}
Für $a > 0$ und $x$ real, die Potenz $a^x$ definiert **ungefähr** $x$ mit rationalen Exponenten: $2^{\sqrt{2}}$ ist die Nummer, die sie sich nähern $2^{1{,}4}$, $2^{1{,}41}$, $2^{1{,}414}$ Und so weiter. Alle Eigenschaften der Potenz bleiben gültig und das Ergebnis ist *immer* **positiv**: $a^x > 0$ pro Real $x$. Auf dieser Definition wird die Exponentialfunktion aufgebaut, die im Kapitel über Exponentialgleichungen und Ungleichungen behandelt wird.
:::

:::esempio{titolo="Eine Potenz mit irrationalem Exponenten"}
Es ist $1{,}4 < \sqrt{2} < 1{,}5$ und die Basis $2$ ist größer als $1$. Mit einer Basis von mehr als $1$ wächst die Potenz beim Wachstum des Exponenten, wie in $2^1 < 2^2 < 2^3$, dann
$$
2^{1{,}4} < 2^{\sqrt{2}} < 2^{1{,}5}, \qquad 2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}5} = 2\sqrt{2} \approx 2{,}828 .
$$
Mit genaueren Näherungen als $\sqrt{2}$ erhalten $2^{1{,}41} \approx 2{,}657$ und $2^{1{,}414} \approx 2{,}665$, und weniger als ein Tausendstel $2^{\sqrt{2}} \approx 2{,}665$.
:::

## Rationalmachen des Nenners

:::definizione{#razionalizzazione titolo="Rationalmachen des Nenners"}
**Reinheitalisierung** bedeutet, dass ein Bruch mit dem Nenner **verwurzelt ist**, indem er den Zähler und den Nenner mit demselben Faktor multipliziert, der so gewählt wird, dass der Nenner rational wird. Die drei typischen Fälle:

- Einzigartige Wurzel: Es multipliziert sich mit der Wurzel selbst, weil $\sqrt{a} \cdot \sqrt{a} = a$; z.B. $\dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$;
- Zwei- bis Dreischicht-Binom: multipliziert mit **konjugiertem Binom**, da $(\sqrt{a} - \sqrt{b})(\sqrt{a} + \sqrt{b}) = a - b$; z.B. $\dfrac{1}{\sqrt{5} - \sqrt{3}} = \dfrac{\sqrt{5} + \sqrt{3}}{2}$;
- Kubische Wurzel: multipliziert mit dem Faktor, der den Würfel unter Wurzel, das heißt $\sqrt[3]{a^2}$ mal $\sqrt[3]{a}$, ergänzt, weil $\sqrt[3]{a} \cdot \sqrt[3]{a^2} = \sqrt[3]{a^3} = a$; z.B. $\dfrac{1}{\sqrt[3]{2}} = \dfrac{\sqrt[3]{4}}{\sqrt[3]{2} \cdot \sqrt[3]{4}} = \dfrac{\sqrt[3]{4}}{2}$.

Die Rationalisierung dient dazu, Brüche mit Wurzeln zu addieren und zu vergleichen und kehrt in Grenzen mit unterschiedlichen Wurzeln zurück, die im Kapitel über die Grenzen der Analyse 1 behandelt werden.
:::

:::esempio{titolo="Den Nenner mit dem konjugierten Binom rational machen"}
$$
\frac{2}{\sqrt{5} - \sqrt{3}}
= \frac{2 \, (\sqrt{5} + \sqrt{3})}{(\sqrt{5} - \sqrt{3})(\sqrt{5} + \sqrt{3})}
= \frac{2 \, (\sqrt{5} + \sqrt{3})}{5 - 3}
= \sqrt{5} + \sqrt{3}
$$
Das Produkt am Nenner ist eine Summe für einen Unterschied, also ist die **Differenz der Quadrate** $5 - 3 = 2$, die mit dem Zähler vereinfacht wird.
:::

:::osservazione
Mit einem Binom kubischer Wurzeln am Nenner macht das Binom Konjugat den Nenner nicht rational, weil $\left(\sqrt[3]{a} - \sqrt[3]{b}\right)\left(\sqrt[3]{a} + \sqrt[3]{b}\right) = \sqrt[3]{a^2} - \sqrt[3]{b^2}$ noch Wurzeln enthält. Die Produkte werden dann verwendet
$$
(x - y)(x^2 + xy + y^2) = x^3 - y^3, \qquad (x + y)(x^2 - xy + y^2) = x^3 + y^3
$$
mit $x = \sqrt[3]{a}$ und $y = \sqrt[3]{b}$, die die Würfel $x^3 = a$ und $y^3 = b$ erscheinen lassen. Zum Beispiel mit $x = \sqrt[3]{2}$ und $y = 1$,
$$
\begin{aligned}
\frac{1}{\sqrt[3]{2} - 1}
&= \frac{\sqrt[3]{4} + \sqrt[3]{2} + 1}{\left(\sqrt[3]{2} - 1\right)\left(\sqrt[3]{4} + \sqrt[3]{2} + 1\right)} \\[6pt]
&= \frac{\sqrt[3]{4} + \sqrt[3]{2} + 1}{2 - 1} = \sqrt[3]{4} + \sqrt[3]{2} + 1 .
\end{aligned}
$$
:::

## Potenzen und Wurzeln vergleichen

:::teorema{#confronto-tra-potenze titolo="Potenzen vergleichen"}
Um zwei Potenzen zu vergleichen, unterscheidet sich nach Basis und Exponent:

- gleiche Basis $a > 1$: Potenz **wächst** Das Wachstum des Exponenten, also $x < y \Rightarrow a^x < a^y$; zum Beispiel $2^3 < 2^5$;
- gleiche Basis $0 < a < 1$: die Potenz **degradiert** beim Exponentwachstum, also $x < y \Rightarrow a^x > a^y$; z.B. $\left(\dfrac{1}{2}\right)^3 > \left(\dfrac{1}{2}\right)^5$;
- gleiche Exponent $x > 0$ und Basen $0 < a < b$: $a^x < b^x$; zB $3^4 < 5^4$. Mit negativem Exponent Ungleichung **stürzen**: $3^{-1} > 5^{-1}$, weil $\dfrac{1}{3} > \dfrac{1}{5}$;
- unterschiedliche Basen und Exponenten: Mit der Potenz werden die Potenzen mit derselben Basis oder mit demselben Exponenten neu geschrieben; z.B. $2^{30} = (2^3)^{10} = 8^{10}$ und $3^{20} = (3^2)^{10} = 9^{10}$, also $2^{30} < 3^{20}$.

::grafico{f="2^x;0.5^x" xmin=-3.5 xmax=3.5 ymin=-1 ymax=9 etichette="1.6,6.5,y = 2ˣ" titolo="Die Funktion $y = 2^x$ wächst mit dem Exponenten (Basis größer als $1$), die gestrichelt gezeichnete Funktion $y = \left(\dfrac{1}{2}\right)^x$ fällt (Basis zwischen $0$ und $1$). Beide sind für jedes $x$ positiv"}

:::

:::osservazione
Der Vergleich der Potenzen mit der gleichen Basis gilt auch, wenn die Basis ist eine beliebige Zahl $x > 0$. Für $0 < x < 1$ sind die Potenzen von $x$ auf das Wachstum des Exponenten abfallen, und die Exponenten von $x^2$, $x$ und $\sqrt{x} = x^{\frac{1}{2}}$ sind $2 > 1 > \dfrac{1}{2}$, also $x^2 < x < \sqrt{x}$. Für $x > 1$ stürzt sich die Bestellung und $\sqrt{x} < x < x^2$. Zum Beispiel mit $x = \dfrac{1}{4}$ hat man $\dfrac{1}{16} < \dfrac{1}{4} < \dfrac{1}{2}$, während mit $x = 4$ hat $2 < 4 < 16$. Insbesondere das Quadrat einer Zahl zwischen $0$ und $1$ ist *kleiner* Nr. selbst.

::grafico{f="x^2;x;sqrt(x)" xmin=-0.2 xmax=1.7 ymin=-0.2 ymax=1.8 uguale=1 punti="1,1,pieno;0.25,0.0625,pieno;0.25,0.5,pieno" segmenti="0.25,0,0.25,0.5" legenda="y = x^2;y = x;y = \sqrt{x}" titolo="Für $0 < x < 1$ gilt $x^2 < x < \sqrt{x}$, zum Beispiel bei $x = \dfrac{1}{4}$. Für $x > 1$ kehrt sich die Reihenfolge um. Alle drei Graphen verlaufen durch $(1, 1)$"}

:::

:::teorema{#confronto-tra-radici titolo="Wurzeln vergleichen"}
Wurzeln mit gleichem Wurzelexponenten vergleicht man über ihre Radikanden: für $0 \leq a < b$ ist $\sqrt[n]{a} < \sqrt[n]{b}$. Wurzeln mit verschiedenen Indizes führen zu **gleichem Index**mit**unveränderliches Eigentum**, wobei als gemeinsamer Index das gemeinsame Minimum der Indizes verwendet wird. Für $\sqrt{3}$ und $\sqrt[3]{5}$ Die Indizes sind $2$ und $3$, so dass der gemeinsame Index ist $6$.
$$
\sqrt{3} = \sqrt[6]{3^3} = \sqrt[6]{27}, \qquad
\sqrt[3]{5} = \sqrt[6]{5^2} = \sqrt[6]{25},
\qquad\text{also}\quad \sqrt{3} > \sqrt[3]{5} .
$$
Mit dieser Methode werden Listen von Wurzeln wie in der Sortierübung sortiert.
:::

:::esempio{titolo="Faktoren unter die Wurzel ziehen"}
$$
3\sqrt{2} = \sqrt{9}\,\sqrt{2} = \sqrt{18}, \qquad
2\sqrt{3} = \sqrt{4}\,\sqrt{3} = \sqrt{12},
\qquad\text{also}\quad 3\sqrt{2} > 2\sqrt{3} .
$$
Ein positiver Faktor vor einer Quadratwurzel wird als Wurzel seines Quadrats, zum Beispiel $3 = \sqrt{9}$, geschrieben und durch die Eigenschaft des Produkts unter das Wurzelzeichen tritt. Die beiden Wurzeln haben dann den gleichen Index, so dass sie die Radikanden $18 > 12$ vergleichen. Ein negativer Faktor bleibt mit seinem Zeichen: $-3\sqrt{2} = -\sqrt{18}$, weil $\sqrt{18}$ positiv ist.
:::
