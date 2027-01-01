---
titolo: "Potenzen und Wurzeln"
sommario: "Potenzgesetze und ihre Begründung, der Exponent null, negative Exponenten, wissenschaftliche Schreibweise, Quadrat- und Kubikwurzeln und ihre Eigenschaften, Rationalmachen des Nenners, irrationale und reelle Zahlen."
---

## Potenzen

:::definizione{#potenza titolo="Potenz"}
Eine Potenz ist eine Kurzschreibweise für eine Multiplikation mit lauter gleichen Faktoren. Ist $a$ eine Zahl und $n$ eine natürliche Zahl größer als $1$, so ist die **Potenz** $a^n$ das Produkt aus $n$ Faktoren, die alle gleich $a$ sind:
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ Faktoren}} .
$$
Die Zahl $a$ wird **base**genannt, und $n$ wird**exponent** genannt. Der Anwender zeigt an, wie oft die Basis als Faktor erscheint. Nach Vereinbarung, $a^1 = a$. Zum Beispiel
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32 ,
\qquad
10^3 = 10 \cdot 10 \cdot 10 = 1000 .
$$
Die Potenz mit Exponenten $2$ wird "quadrat" und die mit Exponenten $3$ "kubus" liest; zum Beispiel $7^2 = 49$ "sieben Quadrat" liest. Die Definition wurde in das Thema der natürlichen Zahlen aufgenommen. Hier werden Regeln untersucht, die es ermöglichen, mit den Potenzen zu berechnen, ohne alle Faktoren zu schreiben.
:::

:::esempio{titolo="Potenzen mit negativer oder gebrochener Basis"}
Die Basis kann eine ganze Zahl oder einen Bruch sein. Durch die im Kapitel über Ganzzahlen eingeführte Vorzeichenregel ist eine Potenz mit negativer Basis positiv, wenn der Exponent gleich und negativ ist, wenn der Exponent seltsam ist:
$$
(-3)^2 = (-3) \cdot (-3) = 9 ,
\qquad
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8 .
$$
Um Brüche zu multiplizieren, multiplizieren sie ihre Zähler zusammen und ihre Nenner zusammen. Um also einen Bruch zu einer Potenz zu erheben, heben Sie seinen Zähler und seinen Nenner auf diese Potenz:
$$
\left( \frac{2}{3} \right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 3} = \frac{4}{9} .
$$
:::

## Potenzgesetze

::::teorema{#prodotto-stessa-base titolo="Produkt von Potenzen mit gleicher Basis"}
Das Produkt aus zwei Kräften mit derselben Basis ist eine Potenz mit dieser Basis und ein Exponent gleich dem *sum* der Exponenten. Für jede Zahl $a$ und jede natürliche Zahl $m$ und $n$ haben wir
$$
a^m \cdot a^n = a^{m+n} .
$$
Zum Beispiel $2^3 \cdot 2^4 = 2^{3+4} = 2^7 = 128$. Die Regel gibt dem Produkt, ohne die Faktoren eins nach dem anderen zu multiplizieren. Selbst ein Faktor ohne Exponenten kann als Potenz behandelt werden, weil $5 = 5^1$, also $5^2 \cdot 5 = 5^{2+1} = 5^3 = 125$.

:::dimostrazione
Die Idee ist, die Faktoren zu zählen. Die Potenz $2^3$ enthält drei Faktoren gleich $2$ und die Potenz $2^4$ enthält vier, also
$$
2^3 \cdot 2^4 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2 \cdot 2 \cdot 2) = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 .
$$
Durch die assoziative Eigenschaft der Multiplikation können die beiden Produkte als ein einziges Produkt geschrieben werden. Dieses Produkt enthält daher $3 + 4 = 7$ Faktoren gleich $2$ und gleich $2^7$. Mit Basis $a$ und Exponenten $m$ und $n$ ist die Argumentation dieselbe, da die Gesamtzahl der Faktoren $a$ $m + n$ ist.
:::
::::

::::teorema{#quoziente-stessa-base titolo="Quotient von Potenzen mit gleicher Basis"}
Der Quotient von zwei Potenzen mit derselben Basis ist eine Potenz mit dieser Basis und ein Exponent, der der *Differenz* der Exponenten entspricht. Für jede Zahl $a \neq 0$ und jede natürliche Zahl $m$ und $n$ mit $m > n$ haben wir
$$
\frac{a^m}{a^n} = a^{m-n} .
$$
Zum Beispiel $\dfrac{3^5}{3^2} = 3^{5-2} = 3^3 = 27$. Die Bedingung $a \neq 0$ ist notwendig, weil der Nenner eines Bruchs nicht Null sein muss. Die Fälle $m = n$ und $m < n$ führen zu Null- bzw. Negativexponenten.

:::dimostrazione
Die Idee ist es, die Faktoren auszuschreiben und zu streichen. Jeder Faktor $3$ im Nenner löscht mit einem Faktor $3$ im Zähler, weil $\dfrac{3}{3} = 1$:
$$
\frac{3^5}{3^2} = \frac{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3}{3 \cdot 3} = 3 \cdot 3 \cdot 3 = 3^3 .
$$
Der Zähler hat $5 - 2 = 3$ Faktoren übrig, der Quotient ist $3^3$. Mit Basis $a$ und Exponenten $m > n$, löschen $n$ Faktoren im Zähler mit den $n$ Faktoren im Nenner, so dass $m - n$ Faktoren im Zähler.
:::
::::

::::teorema{#potenza-di-potenza titolo="Potenz einer Potenz"}
Eine Potenz zu einer anderen Potenz zu erheben, gibt eine Potenz mit der gleichen Basis und einem Exponenten gleich dem *Produkt* der Exponenten. Für jede Zahl $a$ und jede natürliche Zahl $m$ und $n$ haben wir
$$
\left( a^m \right)^n = a^{m \cdot n} .
$$
Zum Beispiel $\left( 2^3 \right)^2 = 2^{3 \cdot 2} = 2^6 = 64$. Diese Regel kann auch verwendet werden, um eine Potenz mit einer kleineren Basis zu schreiben. Da $8 = 2^3$, es ist $8^4 = \left( 2^3 \right)^4 = 2^{12}$.

:::dimostrazione
Squaring $2^3$ bedeutet, $2^3$ von sich selbst zu multiplizieren. Mit der Produktregel für Kräfte mit der gleichen Basis, haben wir
$$
\left( 2^3 \right)^2 = 2^3 \cdot 2^3 = 2^{3+3} = 2^6 .
$$
Der Exponent $3$ erscheint $2$ mal in der Summe, also ist die Summe $3 \cdot 2 = 6$. Im Allgemeinen ist $\left( a^m \right)^n$ das Produkt von $n$ Faktoren gleich $a^m$, und die Summe von $n$ Exponenten gleich $m$ ist $m \cdot n$.
:::
::::

::::teorema{#potenza-prodotto-quoziente titolo="Potenz eines Produkts und eines Quotienten"}
Eine Potenz eines Produkts entspricht dem Produkt der Kräfte seiner Faktoren, und eine Potenz eines Quotienten entspricht dem Quotient der Kräfte. Für zwei Zahlen $a$ und $b$ und jede natürliche Zahl $n$, haben wir
$$
(a \cdot b)^n = a^n \cdot b^n ,
\qquad
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} \quad \text{mit } b \neq 0 .
$$
Lesen Sie von rechts nach links, sagen diese Gleichheiten, dass zwei Kräfte mit dem *selben Exponent* durch Multiplikation oder Teilung ihrer Basen multipliziert oder geteilt werden können. Zum Beispiel
$$
2^3 \cdot 5^3 = (2 \cdot 5)^3 = 10^3 = 1000 ,
\qquad
\frac{15^2}{5^2} = \left( \frac{15}{5} \right)^2 = 3^2 = 9 .
$$

:::dimostrazione
Für die Potenz eines Produkts, schreiben Sie aus und neu zu ordnen die Faktoren. Durch die komutativen und assoziativen Eigenschaften der Multiplikation haben wir
$$
\begin{aligned}
(2 \cdot 5)^3
&= (2 \cdot 5) \cdot (2 \cdot 5) \cdot (2 \cdot 5) \\[6pt]
&= (2 \cdot 2 \cdot 2) \cdot (5 \cdot 5 \cdot 5) \\[6pt]
&= 2^3 \cdot 5^3 .
\end{aligned}
$$
Für eine Potenz eines Quotienten multiplizieren Sie die Brüche, indem Sie ihre Zähler zusammen und ihre Nenner zusammen:
$$
\left( \frac{2}{5} \right)^3 = \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{2}{5} = \frac{2 \cdot 2 \cdot 2}{5 \cdot 5 \cdot 5} = \frac{2^3}{5^3} .
$$
Für jeden Exponenten $n$ treten die Faktoren gleich $a$ und die Faktoren gleich $b$ jeweils $n$ Mal auf, und die gleiche Argumentation gilt.
:::
::::

:::attenzione
Die Eigenschaften der Kräfte gelten für Produkte und Quotienten. Eine Potenz einer Summe unterscheidet sich im Allgemeinen von der Summe der Kräfte. Zum Beispiel mit $a = 1$ und $b = 2$,
$$
(1 + 2)^2 = 3^2 = 9 ,
\qquad
1^2 + 2^2 = 1 + 4 = 5 .
$$
Ähnlich, wenn wir Kräfte mit der gleichen Basis hinzufügen, fügen wir nicht ihre Exponenten hinzu. Zum Beispiel $2^3 + 2^4 = 8 + 16 = 24$, während $2^{3+4} = 2^7 = 128$.
:::

:::esempio{titolo="Ein Term mit mehreren Rechengesetzen"}
Das ist $\dfrac{9^2 \cdot 3^5}{27^2}$. Die Basen $9$ und $27$ sind Potenz von $3$, weil $9 = 3^2$ und $27 = 3^3$. Durch die Potenz-von-a-Power-Regel haben wir daher $9^2 = 3^4$ und $27^2 = 3^6$, so
$$
\frac{9^2 \cdot 3^5}{27^2} = \frac{3^4 \cdot 3^5}{3^6} = \frac{3^9}{3^6} = 3^3 = 27 .
$$
Zuerst die Produktregel für Kräfte mit der gleichen Basis im Zähler, dann die Quotientregel anwenden. Die direkte Berechnung $\dfrac{81 \cdot 243}{729}$ ergibt das gleiche Ergebnis, beinhaltet aber viel längere Multiplikationen.
:::

## Exponent null und negative Exponenten

:::definizione{#esponente-zero titolo="Exponent null"}
Für jede Zahl $a \neq 0$ definieren wir
$$
a^0 = 1 .
$$
Diese Wahl hält die Quotientenregel auch dann gültig, wenn die beiden Exponenten gleich sind. Eine andere Zahl als Null, geteilt durch sich selbst, gibt $1$, dann $\dfrac{5^3}{5^3} = 1$. Die Quotientenregel würde $5^{3-3} = 5^0$ geben, also definieren wir $5^0 = 1$. Zum Beispiel $7^0 = 1$, $(-4)^0 = 1$ und $\left( \dfrac{2}{9} \right)^0 = 1$. Der Ausdruck $0^0$ ist undefiniert, weil die Division $\dfrac{0^3}{0^3}$ nicht ausgeführt werden kann.
:::

:::definizione{#esponente-negativo titolo="Negativer Exponent"}
Für jede Zahl $a \neq 0$ und jede natürliche Zahl $n$ definieren wir
$$
a^{-n} = \frac{1}{a^n} .
$$
Mit anderen Worten, eine Potenz mit einem negativen Exponenten ist die **reziprokale** der Potenz mit dem entsprechenden positiven Exponenten. Diese Wahl hält auch die Quotientenregel gültig. Die Abbruchfaktoren geben
$$
\frac{2^3}{2^5} = \frac{2 \cdot 2 \cdot 2}{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2} = \frac{1}{2 \cdot 2} = \frac{1}{2^2} ,
$$
in der Erwägung, dass die quotient-Regel $2^{3-5} = 2^{-2}$ geben würde. Deshalb definieren wir $2^{-2} = \dfrac{1}{2^2} = \dfrac{1}{4}$. Der Gegenwert eines Bruchs wird durch Wechseln seines Zählers und Nenners, also
$$
\left( \frac{2}{3} \right)^{-2} = \left( \frac{3}{2} \right)^2 = \frac{9}{4} .
$$
:::

:::esempio{titolo="Potenzen von 2 mit ganzzahligem Exponenten"}
Wenn der Exponent um $1$ abnimmt, wird die Potenz von $2$ durch $2$ geteilt:
$$
2^3 = 8 , \quad 2^2 = 4 , \quad 2^1 = 2 , \quad 2^0 = 1 , \quad 2^{-1} = \frac{1}{2} , \quad 2^{-2} = \frac{1}{4} , \quad 2^{-3} = \frac{1}{8} .
$$
Die Halbierungsregel gilt auch für Null- und Negativexponenten, im Einklang mit den beiden Definitionen. Alle Befugnisse in der Liste sind positiv, einschließlich der mit einem negativen Exponenten.

::grafico{punti="-3,0.125,pieno;-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno" segmenti="1,0,1,2;2,0,2,4;3,0,3,8" etichette="-3.35,0.75,2⁻³;-2.35,0.9,2⁻²;-1.35,1.15,2⁻¹;0.15,1.35,2⁰;0.75,2.7,2¹;1.75,4.7,2²;2.75,8.6,2³" xmin=-4 xmax=4 ymin=-1 ymax=9 nomi="n,y" titolo="Potenzen $2^n$ mit $n$ von $-3$ bis $3$. Sinkt der Exponent um $1$, halbiert sich der Wert. Die Potenzen $2^{-1} = \dfrac{1}{2}$, $2^{-2} = \dfrac{1}{4}$, $2^{-3} = \dfrac{1}{8}$ sind positiv"}

:::

:::osservazione{#proprieta-esponenti-interi titolo="Potenzgesetze für ganzzahlige Exponenten"}
Mit den Definitionen von Null und negativen Exponenten halten alle Eigenschaften von Kräften auch für alle Integer Exponenten, wenn die Basis ungleich Null ist. Zum Beispiel
$$
5^{-2} \cdot 5^3 = 5^{-2+3} = 5^1 = 5 ,
\qquad
\frac{3^2}{3^{-1}} = 3^{2-(-1)} = 3^3 = 27 .
$$
Das erste Ergebnis stimmt mit der Definition überein, weil $5^{-2} \cdot 5^3 = \dfrac{1}{25} \cdot 125 = \dfrac{125}{25} = 5$.
:::

:::attenzione
Ein negativer Exponent macht das Ergebnis nicht negativ. Zum Beispiel $2^{-3} = \dfrac{1}{8}$, die eine positive Zahl ist, während $-2^3 = -8$. Das weniger Zeichen im Exponent zeigt das gegenseitige, und das Vorzeichen der Potenz hängt nur vom Vorzeichen der Basis und der Gleichheit des Exponenten ab.
:::

## Wissenschaftliche Schreibweise und Größenordnung

:::osservazione{#potenze-di-dieci titolo="Potenzen von 10"}
Die $10^n$ Potenz mit $n$ natürlich, wird mit der Zahl $1$ gefolgt von $n$ Nullen geschrieben, weil jeder Faktor $10$ eine Null hinzufügt. Zum Beispiel $10^3 = 1000$ und $10^6 = 1\,000\,000$. Da $10^{-n} = \dfrac{1}{10^n}$ die Potenz mit negativem Exponenten eine Dezimalzahl ist, ist die Zahl $1$ an Platz $n$ nach dem Komma; z. B. $10^{-1} = 0{,}1$, $10^{-2} = 0{,}01$ und $10^{-4} = 0{,}0001$.

Die Multiplikation einer Zahl um $10^n$ verschiebt den Dezimalpunkt $n$ nach rechts und die Multiplikation mit $10^{-n}$ verschiebt den Punkt $n$ nach links. Zum Beispiel
$$
3{,}7 \cdot 10^2 = 370 ,
\qquad
3{,}7 \cdot 10^{-2} = 0{,}037 .
$$
:::

:::definizione{#notazione-scientifica titolo="Wissenschaftliche Schreibweise"}
Eine positive Zahl wird in **wissenschaftliche Notation** geschrieben, wenn sie die Form hat
$$
a \cdot 10^n ,
\qquad
\text{mit } 1 \leq a < 10 \text{ und } n \text{ ganzzahlig} .
$$
In Worten wird die Zahl als Zahl mit einer einzigen nicht Null-Zahl vor dem Dezimalpunkt geschrieben, multipliziert mit einer Potenz von $10$. Diese Notation ermöglicht es, sehr große oder sehr kleine Zahlen kompakt zu schreiben und sie durch einen Blick auf ihre Exponenten zu vergleichen. Zum Beispiel
$$
3\,400\,000 = 3{,}4 \cdot 10^6 ,
\qquad
0{,}00052 = 5{,}2 \cdot 10^{-4} .
$$
In der ersten Zahl bewegt sich das Komma um $6$ Sitze nach links, um $3{,}4$ zu erhalten, also ist der Exponent $6$. In der zweiten Zahl bewegt sich das Komma um $4$ Sitze nach rechts, um $5{,}2$ zu erhalten, also ist der Exponent $-4$. Die durchschnittliche Entfernung zwischen Erde und Sonne, etwa $150\,000\,000$ km, ist in wissenschaftlicher Notation $1{,}5 \cdot 10^8$ km.
:::

:::esempio{titolo="Produkte und Quotienten in wissenschaftlicher Schreibweise"}
In einem Produkt multiplizieren sich die Zahlen vor den Potenzen von $10$, und die Kräfte von $10$ multiplizieren sich mit der Regel des Potenzsprodukts mit der gleichen Basis:
$$
\begin{aligned}
\left( 2{,}5 \cdot 10^4 \right) \cdot \left( 6 \cdot 10^3 \right)
&= (2{,}5 \cdot 6) \cdot 10^{4+3} \\[6pt]
&= 15 \cdot 10^7 \\[6pt]
&= 1{,}5 \cdot 10^8 .
\end{aligned}
$$
Die Zahl $15$ liegt außerhalb des Bereichs von $1$ bis $10$. Da $15 = 1{,}5 \cdot 10$, es $15 \cdot 10^7 = 1{,}5 \cdot 10^{8}$, die in wissenschaftlicher Notation ist. Für einen Quotient, wenden Sie die Regel Quotient:
$$
\frac{8 \cdot 10^3}{2 \cdot 10^{-2}} = \frac{8}{2} \cdot 10^{3-(-2)} = 4 \cdot 10^5 .
$$
:::

:::definizione{#ordine-di-grandezza titolo="Größenordnung"}
Die **Größenordnung** einer positiven Zahl ist die Potenz von $10$, die ihn ungefährt. Nach dem Schreiben der Nummer als $a \cdot 10^n$ in wissenschaftlicher Notation, gelten die folgenden Konvention.

- Wenn $a < 5$, die Größenordnung ist $10^n$.
- Wenn $a \geq 5$, die Größenordnung ist $10^{n+1}$.

Zum Beispiel hat $320\,000 = 3{,}2 \cdot 10^5$ Größe $10^5$, während $780\,000 = 7{,}8 \cdot 10^5$ Größe $10^6$ Größe. Einige Texte verwenden als Schwelle $3{,}16$ anstelle von $5$. Die Größenordnung kann verwendet werden, um ein Ergebnis vor der Berechnung zu schätzen und einen Fehler mit dem Faktor $10$ in einer Berechnung zu erkennen.

::grafico{assi=0 uguale=1 linee="0,0 10.6,0;1,-0.18 1,0.18;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.18 5,0.18;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.18 10,0.18" segmenti="5,-0.5,5,0.9" punti="3.2,0,pieno;7.8,0,pieno" etichette="0.75,-0.75,10⁵;4.4,-0.75,5 · 10⁵;9.75,-0.75,10⁶;2.45,0.45,320 000;7.05,0.45,780 000" xmin=-0.5 xmax=11 ymin=-1.3 ymax=1.3 titolo="Die Zahl $320\,000 = 3{,}2 \cdot 10^5$ liegt vor der Schwelle $5 \cdot 10^5$ und hat die Größenordnung $10^5$. Die Zahl $780\,000 = 7{,}8 \cdot 10^5$ liegt dahinter und hat die Größenordnung $10^6$"}

:::

## Quadratwurzel und Quadratzahlen

:::definizione{#radice-quadrata titolo="Quadratwurzel"}
Die Quadratwurzel ist die umgekehrte Aufgabe der Bepflanzung zum Quadrat, das heißt, sie ermöglicht es, eine Zahl zu erreichen, wenn man sein Quadrat kennt. Für eine Zahl von $a \geq 0$, ist die **Quadratwurzel** $\sqrt{a}$ die Zahl größer oder gleich Null, die auf das Quadrat erhöht ergibt $a$:
$$
\sqrt{a} = b
\quad \text{bedeutet} \quad
b \geq 0 \ \text{ und } \ b^2 = a .
$$
Die Zahl $a$ wird als **radicand** bezeichnet, und das Symbol $\sqrt{\ }$ wird als radikales Zeichen bezeichnet. Zum Beispiel $\sqrt{49} = 7$, weil $7 \geq 0$ und $7^2 = 49$. $\sqrt{0} = 0$, $\sqrt{1} = 1$ und $\sqrt{\dfrac{9}{4}} = \dfrac{3}{2}$, weil $\left( \dfrac{3}{2} \right)^2 = \dfrac{9}{4}$. In der Geometrie ist $\sqrt{a}$ die Seitenlänge eines Quadrats mit Fläche $a$.

::grafico{assi=0 uguale=1 poligoni="0,0 7,0 7,7 0,7" linee="0,0 7,0 7,7 0,7 0,0" segmenti="1,0,1,7;2,0,2,7;3,0,3,7;4,0,4,7;5,0,5,7;6,0,6,7;0,1,7,1;0,2,7,2;0,3,7,3;0,4,7,4;0,5,7,5;0,6,7,6" etichette="3.35,-0.8,7;7.35,3.35,7" xmin=-1 xmax=8.5 ymin=-1.4 ymax=7.6 titolo="Ein Quadrat aus $49$ kleinen Quadraten der Seitenlänge $1$ hat den Flächeninhalt $49$ und die Seitenlänge $7$. Daher gilt $\sqrt{49} = 7$"}

:::

:::attenzione
Die Wurzel einer Quadratwurzel ist größer oder gleich Null. Das Schreiben $\sqrt{-4}$ hat keine Bedeutung, weil das Quadrat einer beliebigen Zahl größer oder gleich Null ist; zum Beispiel $2^2 = 4$ und sogar $(-2)^2 = 4$. Aus dem gleichen Grund sind die Zahlen, die zum Quadrat $49$ hoch sind, zwei, $7$ und $-7$, während das Symbol $\sqrt{49}$ nur die positive Zahl $7$ anzeigt. Insbesondere $\sqrt{(-5)^2} = \sqrt{25} = 5$.

::grafico{f="x^2" xmin=-4 xmax=4 ymin=-1 ymax=9 punti="-2,4,pieno;2,4,pieno" segmenti="-2,4,2,4" nomi="x,y" titolo="Auf dem Graphen von $y = x^2$ gibt es zwei Punkte mit $y = 4$, nämlich bei $x = -2$ und $x = 2$. Es gibt keinen Punkt mit negativem $y$. Daher ist $\sqrt{-4}$ nicht definiert"}
:::

:::richiamo{titolo="Primfaktorzerlegung"}
Jede natürliche Zahl größer als $1$ kann als Produkt von Primzahlen geschrieben werden, und diese Darstellung ist bis zur Reihenfolge der Faktoren einzigartig. Zum Beispiel $360 = 2^3 \cdot 3^2 \cdot 5$.
:::

:::definizione{#quadrati-perfetti titolo="Quadratzahlen"}
Eine natürliche Zahl ist ein **perfektes Quadrat**, wenn es das Quadrat einer natürlichen Zahl ist. In diesem Fall ist seine Quadratwurzel eine natürliche Zahl. Die Quadrate der Zahlen von $1$ bis $15$ sind
$$
1 ,\ 4 ,\ 9 ,\ 16 ,\ 25 ,\ 36 ,\ 49 ,\ 64 ,\ 81 ,\ 100 ,\ 121 ,\ 144 ,\ 169 ,\ 196 ,\ 225 .
$$
Eine Zahl ist ein perfektes Quadrat, wenn *nur wenn* in seiner Division in die ersten Faktoren jeder Exponent gleich ist. Tatsächlich sind die Exponenten der $m^2$-Aufspaltung doppelt so hoch wie die Exponenten der $m$-Aufspaltung, z. B. $\left( 2 \cdot 3^2 \right)^2 = 2^2 \cdot 3^4$. Wenn dagegen jeder Exponent gleich ist, erhält man eine natürliche Zahl, die die Ausgangszahl, d. h. seine Quadratwurzel, ergibt, wenn man die Stimmen halbiert:
$$
324 = 2^2 \cdot 3^4 ,
\qquad
\sqrt{324} = 2 \cdot 3^2 = 18 .
$$
Die Zahl $12 = 2^2 \cdot 3$ ist kein perfektes Quadrat, weil der Faktor $3$ einen Exponenten $1$ hat, was seltsam ist.
:::

:::esempio{#stima-radice titolo="Eine Quadratwurzel abschätzen"}
Wenn der Radikand kein perfektes Quadrat ist, können wir die Wurzel zwischen zwei nahe gelegenen Zahlen finden, indem wir Quadrate vergleichen. Von zwei positiven Zahlen ist die mit dem größeren Quadrat größer. Da $4^2 = 16$ und $5^2 = 25$, es ist $4^2 < 20 < 5^2$, dann $4 < \sqrt{20} < 5$. Für die erste Dezimalstelle ist der mittlere Wert $4{,}5$ zu prüfen. Da $4{,}5^2 = 20{,}25$ größer als $20$, ist es $\sqrt{20} < 4{,}5$. Mit anderen Versuchen der gleichen Art finden Sie $\sqrt{20} \approx 4{,}47$.

::grafico{assi=0 uguale=1 linee="3.75,0 5.25,0;4,-0.05 4,0.05;4.5,-0.05 4.5,0.05;5,-0.05 5,0.05" punti="4.472,0,pieno" etichette="3.97,-0.17,4;4.43,-0.17,4,5;4.97,-0.17,5;3.88,0.12,16;4.36,0.12,20,25;4.88,0.12,25;4.36,0.24,√20 ≈ 4,47" xmin=3.7 xmax=5.3 ymin=-0.28 ymax=0.32 titolo="Unter der Geraden stehen die Zahlen $4$, $4{,}5$ und $5$, darüber ihre Quadrate $16$, $20{,}25$ und $25$. Die Zahl $\sqrt{20} \approx 4{,}47$ liegt zwischen $4$ und $4{,}5$, weil $16 < 20 < 20{,}25$ gilt"}

:::

## Kubikwurzel

:::definizione{#radice-cubica titolo="Kubikwurzel"}
Eine Kubikwurzel zu nehmen, ist das Gegenteil von Küken. Die **kube Wurzel** einer Zahl $a$ ist die Zahl, deren Würfel $a$ ist und mit $\sqrt[3]{a}$ bezeichnet wird:
$$
\sqrt[3]{a} = b
\quad \text{bedeutet} \quad
b^3 = a .
$$
Die auf dem radikalen Zeichen geschriebene Zahl $3$ wird **index** genannt. Für eine Quadratwurzel ist der Index $2$ und wird weggelassen. $\sqrt[3]{8} = 2$, weil $2^3 = 8$ und $\sqrt[3]{125} = 5$, weil $5^3 = 125$. $\sqrt[3]{a}$ ist in der Geometrie die Kantenlänge eines Würfels mit Volumen $a$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,2 0,2" linee="0,0 2,0 2,2 0,2 0,0;0,2 0.9,2.6 2.9,2.6 2,2;2,0 2.9,0.6 2.9,2.6;1,0 1,2;0,1 2,1;0.45,2.3 2.45,2.3;1,2 1.9,2.6;2.45,0.3 2.45,2.3;2,1 2.9,1.6" segmenti="0,0,0.9,0.6;0.9,0.6,2.9,0.6;0.9,0.6,0.9,2.6" etichette="0.9,-0.4,2;-0.4,0.9,2;2.6,0.15,2" xmin=-0.8 xmax=3.6 ymin=-0.7 ymax=3 titolo="Ein Würfel aus $8$ kleinen Würfeln der Kantenlänge $1$ hat das Volumen $8$ und die Kantenlänge $2$. Daher gilt $\sqrt[3]{8} = 2$"}

:::

:::osservazione{#cubi-perfetti titolo="Kubikwurzel einer negativen Zahl und Kubikzahlen"}
Jede Zahl, sogar eine negative, hat eine Kubikwurzel, weil der Würfel einer negativen Zahl negativ ist. Zum Beispiel $\sqrt[3]{-27} = -3$ seit $(-3)^3 = (-3) \cdot (-3) \cdot (-3) = -27$. Jede Zahl ist der Würfel von genau einer Zahl, so dass die Definition der Kubikwurzel nicht die Bedingung $b \geq 0$ in der Quadratwurzeldefinition erfordert. Die Würfel der Zahlen von $1$ bis $10$ sind
$$
1 ,\ 8 ,\ 27 ,\ 64 ,\ 125 ,\ 216 ,\ 343 ,\ 512 ,\ 729 ,\ 1000 .
$$
Eine natürliche Zahl ist ein **Kubik**, wenn es der Würfel einer natürlichen Zahl ist, d.h. wenn in seiner Division in die ersten Faktoren jeder Exponent ein Vielfaches von $3$ ist. Die kubische Wurzel wird dann durch die Teilung der Exponenten durch $3$; z.B. $216 = 2^3 \cdot 3^3$, also $\sqrt[3]{216} = 2 \cdot 3 = 6$.

::grafico{f="x^3" xmin=-3 xmax=3 ymin=-28 ymax=28 punti="-3,-27,pieno;3,27,pieno" segmenti="-3,0,-3,-27;3,0,3,27" nomi="x,y" titolo="Auf dem Graphen von $y = x^3$ entspricht jedem Wert von $y$, auch einem negativen, genau ein Punkt. Aus $27 = 3^3$ und $-27 = (-3)^3$ folgen $\sqrt[3]{27} = 3$ und $\sqrt[3]{-27} = -3$"}
:::

## Wurzelgesetze

::::teorema{#prodotto-quoziente-radici titolo="Wurzel eines Produkts und eines Quotienten"}
Für $a \geq 0$ und $b \geq 0$ haben wir
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} ,
\qquad
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad \text{mit } b \neq 0 .
$$
Die Wurzel eines Produkts ist das Produkt der Wurzeln, und die Wurzel eines Quotienten ist der Quotient der Wurzeln. Zum Beispiel $\sqrt{4 \cdot 9} = \sqrt{36} = 6$ und auch $\sqrt{4} \cdot \sqrt{9} = 2 \cdot 3 = 6$. Von rechts nach links gelesen, ermöglicht die Gleichheit zwei Wurzeln zu vermehren; zum Beispiel $\sqrt{2} \cdot \sqrt{8} = \sqrt{16} = 4$. Die gleichen Regeln gelten für die kubische Wurzel, ohne Bedingungen auf dem Vorzeichen von $a$ und $b$; z.B. $\sqrt[3]{8 \cdot 27} = \sqrt[3]{8} \cdot \sqrt[3]{27} = 2 \cdot 3 = 6$.

:::dimostrazione
Die Idee ist zu zeigen, dass $\sqrt{a} \cdot \sqrt{b}$ die beiden Eigenschaften erfüllt, die $\sqrt{a \cdot b}$ definieren. Die Zahl $\sqrt{a} \cdot \sqrt{b}$ ist nicht negativ, weil sie das Produkt von zwei nicht negativen Zahlen ist. Durch die Power-of-a-Produkt-Regel ist sein Quadrat
$$
\left( \sqrt{a} \cdot \sqrt{b} \right)^2 = \left( \sqrt{a} \right)^2 \cdot \left( \sqrt{b} \right)^2 = a \cdot b .
$$
$\sqrt{a} \cdot \sqrt{b}$ ist daher die nichtnegative Zahl, deren Quadrat $a \cdot b$ entspricht, also $\sqrt{a \cdot b}$. Mit $a = 4$ und $b = 9$ ergibt die Berechnung $(2 \cdot 3)^2 = 2^2 \cdot 3^2 = 4 \cdot 9 = 36$. Die Argumentation für den Quotient ist dieselbe, indem man die Potenz eines Quotienten anstelle der Potenz eines Produkts nutzt.
:::
::::

:::attenzione
Die Wurzel einer Summe unterscheidet sich im Allgemeinen von der Summe der Wurzeln. Zum Beispiel
$$
\sqrt{36 + 64} = \sqrt{100} = 10 ,
\qquad
\sqrt{36} + \sqrt{64} = 6 + 8 = 14 .
$$
Ebenso ist $\sqrt{2} + \sqrt{3}$ anders als $\sqrt{5}$, weil $\sqrt{2} + \sqrt{3} \approx 3{,}15$ und $\sqrt{5} \approx 2{,}24$.
:::

:::teorema{#portare-fuori titolo="Einen Faktor vor die Wurzel ziehen"}
für $a \geq 0$ und $b \geq 0$,
$$
\sqrt{a^2 \cdot b} = a \sqrt{b} .
$$
Die Regel folgt aus der Wurzel eines Produktes, weil $\sqrt{a^2 \cdot b} = \sqrt{a^2} \cdot \sqrt{b}$ und $\sqrt{a^2} = a$ für $a \geq 0$. Die Schrift $a\sqrt{b}$ zeigt das Produkt $a \cdot \sqrt{b}$. Diese Regel kann verwendet werden, um eine Wurzel zu vereinfachen. Schreiben Sie den Radikand als Produkt seines größten perfekt-Quadratfaktor und eine andere Zahl, dann nehmen Sie die Quadratwurzel des perfekten Quadrat außerhalb des Wurzeltermen. Zum Beispiel
$$
\sqrt{180} = \sqrt{36 \cdot 5} = \sqrt{36} \cdot \sqrt{5} = 6 \sqrt{5} .
$$
Die Prime-Fabrikisierung identifiziert das perfekte Quadrat. $180 = 2^2 \cdot 3^2 \cdot 5$ zeigt, dass der perfekte Quadratfaktor $2^2 \cdot 3^2 = 36$ ist.
:::

:::definizione{#radicali-simili titolo="Gleichartige Wurzelterme"}
Ein Ausdruck wie $\sqrt{7}$ oder $3\sqrt{2}$ wird als **radical** bezeichnet. Zwei Wurzelterme sind **ähnlich** Radikale, wenn sie den gleichen Radikand haben, wie in $2\sqrt{3}$ und $5\sqrt{3}$. Durch die distributive Eigenschaft werden Wurzelterme durch Hinzufügen ihrer Koeffizienten hinzugefügt:
$$
2\sqrt{3} + 5\sqrt{3} = (2 + 5) \sqrt{3} = 7\sqrt{3} .
$$
Zwei Wurzelterme mit unterschiedlichen Radikanden können wie Wurzelterme werden, nachdem Faktoren herausgenommen werden. So sind zum Beispiel $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$ und $\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$
$$
\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3} .
$$
Wenn die Radikanden anders bleiben, wie bei $\sqrt{2} + \sqrt{3}$, kann die Summe nicht vereinfacht werden.
:::

## Rationalmachen des Nenners

:::richiamo{titolo="Werterhaltung beim Erweitern und Kürzen von Brüchen"}
Die Multiplikation des Zählers und Nenners eines Bruchs mit derselben Zahl ungleich Null ergibt einen äquivalenten Bruch, d.h. $\dfrac{a}{b} = \dfrac{a \cdot c}{b \cdot c}$ für $b \neq 0$ und $c \neq 0$.
:::

:::definizione{#razionalizzazione titolo="Rationalmachen des Nenners"}
**Reinheitalisierung** bedeutet, dass ein Bruch als gleichwertiger Bruch mit dem Nenner ohne Wurzeln zu schreiben ist. Wenn der Nenner $\sqrt{a}$ ist, mit $a > 0$, multiplizieren Sie den Zähler und Nenner mit $\sqrt{a}$ weil $\sqrt{a} \cdot \sqrt{a} = a$:
$$
\frac{1}{\sqrt{2}} = \frac{1 \cdot \sqrt{2}}{\sqrt{2} \cdot \sqrt{2}} = \frac{\sqrt{2}}{2} .
$$
Durch die Invarianz eines Bruchs entspricht der resultierende Bruch dem ursprünglichen. Die rationalisierte Form vereinfacht die Berechnungen von Hand. Mit $\sqrt{2} \approx 1{,}414$ wird der Wert von $\dfrac{\sqrt{2}}{2}$ durch $2$ geteilt und ist etwa $0{,}707$, während der Wert von $\dfrac{1}{\sqrt{2}}$ erfordert, $1$ durch $1{,}414$ zu teilen. Rationalisierung kann auch wie Wurzelterme in einer Summe von Brüchen aufdecken.
:::

:::esempio{titolo="Zwei Beispiele zum Rationalmachen des Nenners"}
Für den Bruch $\dfrac{10}{\sqrt{5}}$ multiplizieren Sie den Zähler und Nenner mit $\sqrt{5}$. Der Nenner wird $\sqrt{5} \cdot \sqrt{5} = 5$, was mit $10$ absagt:
$$
\frac{10}{\sqrt{5}} = \frac{10\sqrt{5}}{5} = 2\sqrt{5} .
$$
Für den Bruch $\dfrac{3}{2\sqrt{6}}$ ist der Wurzelterm im Nenner $\sqrt{6}$, also brauchen wir nur mit $\sqrt{6}$ zu multiplizieren. Der Nenner wird $2 \cdot \sqrt{6} \cdot \sqrt{6} = 2 \cdot 6 = 12$, und der Bruch kann durch die Teilung durch $3$ reduziert werden:
$$
\frac{3}{2\sqrt{6}} = \frac{3\sqrt{6}}{2 \cdot 6} = \frac{3\sqrt{6}}{12} = \frac{\sqrt{6}}{4} .
$$
:::

## Irrationale und reelle Zahlen

:::esempio{titolo="Ein Quadrat mit dem Flächeninhalt 2"}
Ein Quadrat von Seite $2$ teilt sich in vier Quadrate von Seite $1$. Die Strecken, die die mittleren Punkte der Seiten des großen Quadrats verbinden, bilden ein kleineres Quadrat, das die Hälfte jedes Quadrats enthält. Sein Gebiet ist daher $4 \cdot \dfrac{1}{2} = 2$. Die Seite dieses Quadrats ist daher die positive Zahl, die zum Quadrat $2$, d.h. $\sqrt{2}$, erhöht und ist auch die Diagonale eines Quadrats von Seite $1$. Der Wert von $\sqrt{2}$ wird mit Quadraten geschätzt, wie bei $\sqrt{20}$:
$$
1{,}4^2 = 1{,}96 , \qquad 1{,}5^2 = 2{,}25 , \qquad 1{,}41^2 = 1{,}9881 , \qquad 1{,}42^2 = 2{,}0164 .
$$
Da $1{,}41^2 < 2 < 1{,}42^2$, es ist $1{,}41 < \sqrt{2} < 1{,}42$.

::grafico{assi=0 uguale=1 poligoni="1,0 2,1 1,2 0,1" linee="0,0 2,0 2,2 0,2 0,0" segmenti="1,0,1,2;0,1,2,1" etichette="0.45,-0.22,1;1.45,-0.22,1;1.55,0.35,√2" xmin=-0.4 xmax=2.4 ymin=-0.45 ymax=2.3 titolo="Das farbige Quadrat enthält je die Hälfte der vier kleinen Quadrate der Seitenlänge $1$. Sein Flächeninhalt ist daher $2$ und seine Seitenlänge $\sqrt{2}$"}

:::

::::teorema{#radice-di-due-irrazionale titolo="Irrationalität der Quadratwurzel aus 2"}
Die Zahl $\sqrt{2}$ kann nicht als Bruch $\dfrac{m}{n}$ mit $m$ und $n$ natürlichen Zahlen geschrieben werden. Jede begrenzte oder periodische Dezimalzahl kann als Bruch geschrieben werden, wie man im Argument auf Dezimalzahlen gesehen hat; deshalb sind die Dezimalstellen von $\sqrt{2} = 1{,}41421\ldots$ endlos und wiederholen sich nicht mit einem Zeitraum.

:::dimostrazione
Die Idee ist zu zählen, wie oft der Faktor $2$ in einer Primfaktorisierung erscheint. Angenommen, $\sqrt{2} = \dfrac{m}{n}$, mit $m$ und $n$ nicht Null natürlichen Zahlen. Das Quadrat ergibt $2 = \dfrac{m^2}{n^2}$, das heißt,
$$
m^2 = 2 \cdot n^2 .
$$
Bei der Auflösung eines Quadrats erscheint jeder erste Faktor gleich oft, weil sich die Exponenten verdoppeln; ein Faktor, der nicht erscheint, zählt null Mal, und Null ist gleich. Der Faktor $2$ erscheint also in $m^2$ und $n^2$ und in $2 \cdot n^2$ *gleichen *fach. Zum Beispiel $6^2 = 36 = 2^2 \cdot 3^2$, während $2 \cdot 6^2 = 72 = 2^3 \cdot 3^2$. Bei der Division in die einzelnen Faktoren darf eine gleiche Zahl nicht den Faktor $2$ enthalten, und zwar sowohl gleich als auch ungleichmäßig. Daher ist Gleichheit $m^2 = 2 \cdot n^2$ unmöglich, und $\sqrt{2}$ ist kein Bruch. Es gibt Ortschaften in der Nähe von $\sqrt{2}$, wie $\dfrac{7}{5} = 1{,}4$, so dass $7^2 = 49$ ist in der Nähe von $2 \cdot 5^2 = 50$, aber genaue Gleichheit ist nie wert.
:::
::::

:::definizione{#numeri-irrazionali titolo="Irrationale Zahlen"}
Eine Zahl mit unendlichen nicht periodischen Dezimalstellen wird als **irrational** bezeichnet. In Worten, eine irrationale Zahl ist eine Zahl, die man nicht als Bruch schreiben kann. Sie sind irrational $\sqrt{2} = 1{,}41421\ldots$, $\sqrt{3} = 1{,}73205\ldots$ und die Zahl $\pi = 3{,}14159\ldots$, die das Verhältnis zwischen der Länge eines Umfangs und seinem Durchmesser ist. Mit der Argumentation für $\sqrt{2}$ wird gezeigt, dass die Quadratwurzel einer natürlichen Zahl irrational ist, wenn die Zahl nicht ein perfektes Quadrat ist. Zum Beispiel ist $\sqrt{50} = 5\sqrt{2}$ irrational, während $\sqrt{49} = 7$ rational ist. In den Berechnungen wird eine irrationale Zahl mit dem Wurzelzeichen wie $5\sqrt{2}$ oder mit einer Dezimalzahl, wie etwa $\sqrt{2} \approx 1{,}41$, angegeben.
:::

:::definizione{#numeri-reali titolo="Reelle Zahlen"}
Die rationalen Zahlen und die irrationalen Zahlen bilden zusammen den Satz von **reellen Zahlen**, der durch $\mathbb{R}$ bezeichnet wird. Jeder Punkt auf der Zahlenzeile entspricht einer reellen Zahl, und jede reelle Zahl entspricht einem Punkt auf der Zeile. Der Punkt, der $\sqrt{2}$ entspricht, kann mit einem Quadrat von Seitenlänge $1$ auf der Geraden und einem Kompass gefunden werden, wie die Abbildung zeigt.

Die numerischen Sätze sind ineinander verwurzelt. Jede natürliche Zahl, d. h. jedes Element von $\mathbb{N}$, ist eine ganze Zahl, d. h. eine ganze Zahl von $\mathbb{Z}$; jede ganze Zahl ist eine rationale Zahl, Element von $\mathbb{Q}$; jede rationale Zahl ist eine reelle Zahl. In reellen Zahlen hat jede positive Zahl eine Quadratwurzel, während keine rationale Zahl $2$ hat.

::grafico{assi=0 uguale=1 poligoni="0,0 1,0 1,1 0,1" linee="-0.6,0 2.6,0;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;0,0 1,1" curve="sqrt(2)*cos(t),sqrt(2)*sin(t),0,0.7854" punti="1.4142,0,pieno" etichette="-0.05,-0.28,0;0.95,-0.28,1;1.95,-0.28,2;1.33,-0.28,√2;0.25,0.62,√2" legenda=0 xmin=-0.7 xmax=2.7 ymin=-0.5 ymax=1.3 titolo="Der Kreisbogen mit Mittelpunkt $0$ und dem Radius der Diagonalen eines Quadrats der Seitenlänge $1$ trifft die Gerade im Punkt $\sqrt{2}$ zwischen $1{,}41$ und $1{,}42$"}

:::
