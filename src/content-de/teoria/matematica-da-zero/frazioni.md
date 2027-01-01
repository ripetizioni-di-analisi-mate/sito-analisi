---
titolo: "Bruchrechnung"
sommario: "Bedeutung eines Bruchs, gleichwertige Brüche, Kürzen und Vergleichen, die vier Grundrechenarten und Bruchteile von Größen. Anschließend behandeln wir rationale Zahlen und Terme."
---

## Was ist ein Bruch?

:::definizione{#frazione titolo="Bruch"}
Ein Bruch beschreibt einen Teil eines Ganzen, zum Beispiel einer Torte, eines Rechtecks oder einer Stunde. Der **Bruch** $\dfrac{a}{b}$ mit $b \neq 0$ bedeutet, dass man das Ganze in $b$ gleich große Teile teilt und davon $a$ nimmt. Die Zahl unter dem Bruchstrich, $b$, heißt **Nenner**. Sie gibt an, in wie viele Teile das Ganze geteilt wird. Die Zahl über dem Bruchstrich, $a$, heißt **Zähler**. Sie gibt an, wie viele Teile man nimmt.

Zum Beispiel, um $\dfrac{3}{5}$ eines Rechtecks zu finden, teilen wir das Rechteck in $5$ gleiche Teile und nehmen $3$ davon.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1.5 0,1.5" linee="0,0 5,0 5,1.5 0,1.5 0,0;1,0 1,1.5;2,0 2,1.5;3,0 3,1.5;4,0 4,1.5" xmin=-0.3 xmax=5.3 ymin=-0.3 ymax=1.8 titolo="Das Rechteck ist in $5$ gleiche Teile geteilt. Davon sind $3$ farbig. Der farbige Anteil beträgt also $\dfrac{3}{5}$ des Rechtecks"}

Jeder Teil von sich selbst ist $\dfrac{1}{5}$ des Rechtecks. Der Bruch mit dem Zähler $1$ wird als **Einheitsfraktion** bezeichnet, und der Bruch $\dfrac{3}{5}$ besteht aus drei Teilen der Größe $\dfrac{1}{5}$.
:::

:::esempio{titolo="Brüche im Alltag"}
Eine Viertelstunde ist $\dfrac{1}{4}$ Stunden. Eine Stunde hat $60$ Minuten, und es in $4$ gleiche Teile teilen gibt Teile von $15$ Minuten, so dass eine Viertelstunde dauert $15$ Minuten. Drei Viertel der Stunde ist $\dfrac{3}{4}$ einer Stunde, oder $3$ Teile von $15$ Minuten, für insgesamt $45$ Minuten.

Eine Pizza wird in $8$ gleiche Scheiben geschnitten. Jede Scheibe ist $\dfrac{1}{8}$ der Pizza, und $5$ Scheiben machen $\dfrac{5}{8}$ der Pizza aus.
:::

:::definizione{#frazione-come-quoziente titolo="Bruch als Quotient"}
Ein Bruch stellt auch die Teilung dar. Der Bruch $\dfrac{a}{b}$ ist das Ergebnis von $a : b$, so dass der Bruchstab die gleiche Bedeutung hat wie das Vorzeichen $:$. Zum Beispiel $\dfrac{12}{4} = 12 : 4 = 3$. Eine Teilung kann als Bruch geschrieben werden, auch wenn das Ergebnis nicht eine ganze Zahl ist, so dass $3 : 4$ als $\dfrac{3}{4}$ geschrieben werden kann.

Beide Interpretationen geben die gleiche Menge. Wenn $3$ identische Pizzas unter $4$ Personen geteilt werden, erhält jede Person $3 : 4 = \dfrac{3}{4}$ einer Pizza. Das gleiche Ergebnis wird durch das Schneiden jeder Pizza in $4$ Scheiben erzielt. So erhält jeder Mensch von jeder der $3$ Pizzas jeweils eine Scheibe, d.h. $3$ Scheiben von $\dfrac{1}{4}$ einer Pizza. Von hier an wird die Teilung von zwei Zahlen meist als Bruch geschrieben.
:::

:::attenzione
Der Nenner eines Bruchs ist immer ungleich Null. Der Ausdruck $\dfrac{5}{0}$ ist undefiniert, da keine Zahl mit $0$ multipliziert $5$ ergibt. Der Zähler kann jedoch $0$ sein, wobei der Bruch $0$ entspricht. Zum Beispiel $\dfrac{0}{7} = 0$, weil $0 \cdot 7 = 0$.
:::

## Echte, unechte und Scheinbrüche

:::definizione{#tipi-di-frazioni titolo="Echte, unechte und Scheinbrüche"}
Brüche werden klassifiziert, indem der Zähler mit dem Nenner verglichen wird.

- Ein Bruch ist **proper**, wenn sein Zähler kleiner als sein Nenner ist, wie in $\dfrac{3}{5}$. Weniger Teile werden als das Ganze genommen, so dass der Anteil weniger als $1$ beträgt.
- Ein Bruch ist **unrichtig**, wenn sein Zähler größer ist als sein Nenner, wie in $\dfrac{7}{4}$. Es werden mehr Teile als das Ganze genommen, so dass der Anteil größer als $1$ ist.
- Ein Bruch ist **offenbar**, wenn der Zähler ein Mehrfachnenner ist, wie $\dfrac{8}{4}$ oder $\dfrac{5}{5}$. Die Division hat keinen Rest, also ist der Bruch gleich einer ganzen Zahl: $\dfrac{8}{4} = 2$ und $\dfrac{5}{5} = 1$.

Ein Bruch, der einer Ganzzahl gleicht und einen Zähler hat, der größer ist als sein Nenner, ist ebenfalls unpassend. Die Klassifizierung sagt uns sofort, ob ein Bruch weniger als $1$, größer als $1$ oder gleich einer Ganzzahl ist.
:::

:::esempio{titolo="Unechter Bruch als Summe einer ganzen Zahl und eines echten Bruchs"}
Der Bruch $\dfrac{7}{4}$ besteht aus $7$ Teilen der Größe $\dfrac{1}{4}$. Vier dieser Teile bilden ein Ganzes, also
$$
\frac{7}{4} = \frac{4}{4} + \frac{3}{4} = 1 + \frac{3}{4} .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,1 0,1;5,0 8,0 8,1 5,1" linee="0,0 4,0 4,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;5,0 9,0 9,1 5,1 5,0;6,0 6,1;7,0 7,1;8,0 8,1" etichette="1.2,-0.5,4 quarti;6.2,-0.5,3 quarti" xmin=-0.3 xmax=9.3 ymin=-0.9 ymax=1.3 titolo="Sieben Viertel ergeben ein ganzes Rechteck, also $\dfrac{4}{4}$, plus $\dfrac{3}{4}$ eines zweiten gleich großen Rechtecks"}

Die Rechnung wird mit der Division mit dem Rest gemacht. Die Division $7 : 4$ hat einen Quotienten von $1$ und Rest $3$; der Quotient ist die Anzahl der Ganzen und der Rest ist der Zähler des sich wandelnden Eigenanteils. Ebenso hat $23 : 5$ $4$ und $3$, also $\dfrac{23}{5} = 4 + \dfrac{3}{5}$, und die Zahl $\dfrac{23}{5}$ liegt zwischen $4$ und $5$.
:::

:::osservazione{#frazioni-sulla-retta titolo="Brüche auf der Zahlengeraden"}
Auf der Zahlengerade stellt die Strecke von $0$ bis $1$ ein Ganzes dar. Um $\dfrac{3}{4}$ zu markieren, teilen wir dieses Strecke in $4$ gleiche Teile und zählen $3$ Teile ab $0$. Um $\dfrac{7}{4}$ zu markieren, zählen wir weiterhin Teile der Größe $\dfrac{1}{4}$ über $1$ hinaus, bis wir $7$ Teile erreichen.

::grafico{assi=0 uguale=1 linee="-0.2,0 2.32,0;2.24,0.05 2.32,0 2.24,-0.05;0,-0.08 0,0.08;0.25,-0.045 0.25,0.045;0.5,-0.045 0.5,0.045;0.75,-0.045 0.75,0.045;1,-0.08 1,0.08;1.25,-0.045 1.25,0.045;1.5,-0.045 1.5,0.045;1.75,-0.045 1.75,0.045;2,-0.08 2,0.08" punti="0.75,0,pieno,A;1.75,0,pieno,B;2,0,pieno,C" etichette="-0.025,-0.24,0;0.975,-0.24,1;1.975,-0.24,2" xmin=-0.3 xmax=2.4 ymin=-0.35 ymax=0.3 titolo="Auf der in Viertel geteilten Zahlengeraden liegen $A = \dfrac{3}{4}$ zwischen $0$ und $1$, $B = \dfrac{7}{4}$ zwischen $1$ und $2$ sowie $C = \dfrac{8}{4} = 2$"}

Die richtigen Brüche liegen daher zwischen $0$ und $1$, unpassende Brüche rechts von $1$ und Brüche gleich Ganzzahl an den Ganzzahl-Zecken.
:::

## Gleichwertige Brüche und Kürzen

:::definizione{#frazioni-equivalenti titolo="Gleichwertige Brüche"}
Zwei Brüche sind **äquivalent**, wenn sie dieselbe Menge darstellen, d.h. wenn sie den gleichen Wert haben. Ein gleichzeichen wird zwischen gleichwertigen Brüchen geschrieben. Zum Beispiel ist eine halbe Pizza die gleiche Menge wie zwei Scheiben einer Pizza in vier gleiche Scheiben geschnitten, so $\dfrac{1}{2} = \dfrac{2}{4}$.

Gleichwertige Brüche erlauben uns, den Nenner eines Bruchs zu ändern, ohne ihren Wert zu ändern. Dies ist die Grundlage für den Vergleich, das Hinzufügen und das Subtrahieren von Brüchen.
:::

::::teorema{#proprieta-invariantiva titolo="Werterhaltung beim Erweitern und Kürzen"}
Die Multiplikation des Zählers und des Nenners eines Bruchs mit derselben ungleichen Zahl ergibt eine äquivalente Bruch. Das gleiche gilt, wenn wir den Zähler und Nenner durch denselben gemeinsamen Divisierer teilen. Für $b \neq 0$ und $n \neq 0$ hat man
$$
\frac{a}{b} = \frac{a \cdot n}{b \cdot n} .
$$
Zum Beispiel
$$
\frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 2} = \frac{4}{6} ,
\qquad
\frac{10}{15} = \frac{10 : 5}{15 : 5} = \frac{2}{3} .
$$
Durch Multiplikation mit $2$, mit $3$, mit $4$ usw. können wir so viele äquivalente Brüche erhalten, wie wir wollen, wie in $\dfrac{2}{3} = \dfrac{4}{6} = \dfrac{6}{9} = \dfrac{8}{12}$.

:::dimostrazione
Wir teilen ein Rechteck in $3$ gleiche Teile und Schatten $2$ von ihnen, so dass die schattige Region $\dfrac{2}{3}$ des Rechtecks ist. Dann schneiden wir jeden Teil in die Hälfte. Es gibt jetzt $3 \cdot 2 = 6$ Teile, von denen $2 \cdot 2 = 4$ schattiert sind, aber die schattige Region bleibt die gleiche. Daher gilt $\dfrac{2}{3} = \dfrac{4}{6}$.

::grafico{assi=0 uguale=1 poligoni="0,1.6 4,1.6 4,2.6 0,2.6;0,0 4,0 4,1 0,1" linee="0,1.6 6,1.6 6,2.6 0,2.6 0,1.6;2,1.6 2,2.6;4,1.6 4,2.6;0,0 6,0 6,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1;5,0 5,1" etichette="6.3,2.0,2 parti su 3;6.3,0.4,4 parti su 6" xmin=-0.3 xmax=9.2 ymin=-0.3 ymax=2.9 titolo="Halbiert man jedes Drittel, werden aus $\dfrac{2}{3}$ des Rechtecks $\dfrac{4}{6}$. Die farbige Fläche bleibt gleich"}

Wenn jedes Teil in $n$ gleiche Stücke geschnitten wird, werden sowohl die Anzahl der Teile als auch die Anzahl der schattigen Teile mit $n$ multipliziert, während die schattige Region gleich bleibt. Die Trennung des Zählers und Nenners durch dieselbe Zahl kehrt diese Argumentation um, indem die Teile zu gleichen Gruppen kombiniert werden.
:::
::::

:::definizione{#minimi-termini titolo="Kürzen und vollständig gekürzter Bruch"}
Um **zu vereinfachen** bedeutet ein Bruch, den Zähler und den Nenner durch einen gemeinsamen Divisor größer als $1$ zu teilen. Durch die Invarianz-Eigenschaft ist der resultierende Bruch dem ursprünglichen gleich und verwendet kleinere Zahlen. Ein Bruch ist **in den niedrigsten Termen**, wenn der einzige gemeinsame Divisor seines Zählers und Nenners $1$ ist, das heißt, wenn sie coprime sind.

Zum Beispiel
$$
\frac{18}{24} = \frac{18 : 2}{24 : 2} = \frac{9}{12} = \frac{9 : 3}{12 : 3} = \frac{3}{4} .
$$
Der einzige gemeinsame Divisor von $3$ und $4$ ist $1$, also $\dfrac{3}{4}$ ist in den niedrigsten Termen. Der Bruch in den niedrigsten Termen ist die einfachste Art, diesen Wert zu schreiben, und Berechnungen mit ihm sind kürzer.
:::

:::richiamo{titolo="Größter gemeinsamer Teiler"}
Der größte gemeinsame Teiler $\operatorname{MCD}(a, b)$ ist die größte Zahl, die sowohl $a$ als auch $b$ teilt. Um es zu finden, wir Faktor $a$ und $b$ in Primzahlen und multiplizieren die gemeinsamen Hauptfaktoren, jeder angehoben, um die kleinere Exponent.
:::

:::teorema{#semplificazione titolo="Vollständig kürzen mit dem ggT"}
Die Teilung des Zählers und Nenners durch ihren größten gemeinsamen Teiler reduziert den Bruch auf die niedrigsten Terme in einem einzigen Schritt. Kein gemeinsamer Hauptfaktor bleibt nach der Teilung übrig, da alle gemeinsamen Faktoren in die GCD einbezogen sind.

Zum Beispiel $84 = 2^2 \cdot 3 \cdot 7$ und $126 = 2 \cdot 3^2 \cdot 7$, dann $\operatorname{MCD}(84, 126) = 2 \cdot 3 \cdot 7 = 42$ und
$$
\frac{84}{126} = \frac{84 : 42}{126 : 42} = \frac{2}{3} .
$$
Diese Methode ist nützlich, wenn die Zahlen groß sind und ihre gemeinsamen Divisierer nicht sofort sichtbar sind. Mit kleinen Zahlen können wir das gleiche Ergebnis erzielen, indem wir uns mehrmals in Folge teilen, wie bei $\dfrac{18}{24}$.
:::

:::attenzione
Nur Faktoren, die Zahlen multipliziert werden, können abgebrochen werden. Eine Zahl, die als Addend sowohl oberhalb als auch unterhalb des Bruchbalkens auftritt, kann nicht entfernt werden. Zum Beispiel, $\dfrac{2 + 3}{2 + 5} = \dfrac{5}{7}$, während das Entfernen der beiden $2$ Terme würde $\dfrac{3}{5}$ einen anderen Wert geben.
:::

## Vergleich von Brüchen

:::teorema{#confronto-stesso-denominatore titolo="Vergleich bei gleichem Nenner oder gleichem Zähler"}
Von zwei Brüche mit demselben Nenner ist der mit dem größeren Zähler größer. Die Teile sind gleich groß, so dass der Bruch, der mehr von ihnen nimmt, größer ist. Zum Beispiel $\dfrac{5}{8} > \dfrac{3}{8}$.

Von zwei Brüche mit demselben Zähler ist der mit dem kleineren Nenner größer. In diesem Fall ist das Ganze in weniger Teile unterteilt, so dass jeder Teil größer ist. Zum Beispiel $\dfrac{2}{3} > \dfrac{2}{5}$, weil ein Drittel einer Pizza größer als ein Fünftel ist.
:::

:::richiamo{titolo="Kleinstes gemeinsames Vielfaches"}
Das am wenigsten verbreitete Vielfache $\operatorname{mcm}(a, b)$ ist die kleinste Zahl von nicht Null, die ein Vielfaches von $a$ und $b$ ist. Um es zu finden, multiplizieren wir alle Hauptfaktoren, die in $a$ oder $b$ vorkommen, ob geteilt oder nicht, jeder angehoben zum größeren Exponenten.
:::

:::definizione{#minimo-comune-denominatore titolo="Kleinster gemeinsamer Nenner"}
Um Brüche mit verschiedenen Nennern zu vergleichen, hinzuzufügen oder zu subtrahieren, schreiben wir sie als äquivalente Brüche um, die alle den gleichen Nenner haben. Der kleinste Nenner, den wir verwenden können, ist das am wenigsten verbreitete Vielfache der Nenner und wird als der **least Common Nenner** bezeichnet.

Wir verwenden die Invarianz-Eigenschaft, um jeden Bruch neu zu schreiben. Wir teilen den gemeinsamen Nenner durch den Nenner des Bruchs und multiplizieren dann seinen Zähler und Nenner durch den Quotient. Für $\dfrac{5}{6}$ und $\dfrac{3}{4}$ hat man $\operatorname{mcm}(6, 4) = 12$. Da $12 : 6 = 2$ und $12 : 4 = 3$ erhalten Sie
$$
\frac{5}{6} = \frac{5 \cdot 2}{6 \cdot 2} = \frac{10}{12} ,
\qquad
\frac{3}{4} = \frac{3 \cdot 3}{4 \cdot 3} = \frac{9}{12} .
$$
:::

:::teorema{#confronto-frazioni titolo="Brüche mit unterschiedlichen Nennern vergleichen"}
Um zwei Brüche mit verschiedenen Nennern zu vergleichen, schreiben wir sie mit ihrem kleinsten gemeinsamen Nenner um und vergleichen die Zähler. Die Brüche $\dfrac{5}{6}$ und $\dfrac{3}{4}$ werden $\dfrac{10}{12}$ und $\dfrac{9}{12}$ und $10 > 9$, also $\dfrac{5}{6} > \dfrac{3}{4}$. Der größere Teil liegt weiter rechts auf der Zahlengerade.

::grafico{assi=0 uguale=1 poligoni="0,1.6 10,1.6 10,2.6 0,2.6;0,0 9,0 9,1 0,1" linee="0,1.6 12,1.6 12,2.6 0,2.6 0,1.6;2,1.6 2,2.6;4,1.6 4,2.6;6,1.6 6,2.6;8,1.6 8,2.6;10,1.6 10,2.6;0,0 12,0 12,1 0,1 0,0;3,0 3,1;6,0 6,1;9,0 9,1" etichette="12.6,2.1,5 sesti = 10 su 12;12.6,0.5,3 quarti = 9 su 12" xmin=-0.3 xmax=22 ymin=-0.3 ymax=2.9 titolo="Teilt man dasselbe Ganze in $12$ Teile, so entsprechen $\dfrac{5}{6}$ davon $10$ Teilen und $\dfrac{3}{4}$ entsprechen $9$ Teilen"}

Mit positiven Nennern können wir auch die **cross Produkte** vergleichen: $\dfrac{a}{b} > \dfrac{c}{d}$ wenn $a \cdot d > b \cdot c$. Die Regel folgt, indem die Brüche mit dem gemeinsamen Nenner $b \cdot d$ verglichen werden, weil $\dfrac{a}{b} = \dfrac{a \cdot d}{b \cdot d}$ und $\dfrac{c}{d} = \dfrac{b \cdot c}{b \cdot d}$. $\dfrac{4}{7} > \dfrac{5}{9}$, weil $4 \cdot 9 = 36$ größer als $7 \cdot 5 = 35$ ist.
:::

## Addition und Subtraktion

:::teorema{#addizione-sottrazione titolo="Addition und Subtraktion von Brüchen"}
Um zwei Brüche mit demselben Nenner hinzuzufügen oder zu subtrahieren, führen wir die Operation auf den Zählern durch und halten den Nenner:
$$
\frac{a}{b} + \frac{c}{b} = \frac{a + c}{b} ,
\qquad
\frac{a}{b} - \frac{c}{b} = \frac{a - c}{b} .
$$
Zum Beispiel $\dfrac{2}{7} + \dfrac{3}{7} = \dfrac{5}{7}$, weil zwei Teile der Größe ein siebter plus drei Teile der Größe ein siebter fünf Teile der Größe ein siebter geben.

Wenn die Nenner unterschiedlich sind, schreiben wir die Brüche zuerst mit ihrem kleinsten gemeinsamen Nenner um. Die Teile sind dann gleich groß und können zusammen gezählt werden. Zum Beispiel
$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} ,
\qquad
\frac{3}{4} - \frac{1}{6} = \frac{9}{12} - \frac{2}{12} = \frac{7}{12} .
$$

::grafico{assi=0 uguale=1 poligoni="0,2.4 3,2.4 3,3.2 0,3.2;0,1.2 2,1.2 2,2 0,2;0,0 5,0 5,0.8 0,0.8" linee="0,2.4 6,2.4 6,3.2 0,3.2 0,2.4;3,2.4 3,3.2;0,1.2 6,1.2 6,2 0,2 0,1.2;2,1.2 2,2;4,1.2 4,2;0,0 6,0 6,0.8 0,0.8 0,0;1,0 1,0.8;2,0 2,0.8;3,0 3,0.8;4,0 4,0.8;5,0 5,0.8" etichette="6.3,2.65,un mezzo;6.3,1.45,un terzo;6.3,0.25,cinque sesti" xmin=-0.3 xmax=9.3 ymin=-0.3 ymax=3.5 titolo="Die Hälfte des Rechtecks sind $3$ Sechstel und ein Drittel sind $2$ Sechstel. Somit gilt $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$"}

Eine ganze Zahl wird als Bruch mit dem Nenner $1$, z. B. $2 = \dfrac{2}{1} = \dfrac{10}{5}$, und somit $2 - \dfrac{3}{5} = \dfrac{10}{5} - \dfrac{3}{5} = \dfrac{7}{5}$ geschrieben. Das Ergebnis wird dann auf die kleinsten Bedingungen reduziert, wenn möglich.
:::

:::attenzione
Zwei Brüche hinzuzufügen bedeutet nicht, dass sie ihre Zähler und ihre Nenner getrennt hinzufügen. Zum Beispiel, $\dfrac{1}{3} + \dfrac{1}{3} = \dfrac{2}{3}$, während das Hinzufügen der Zähler und Nenner separat würde $\dfrac{2}{6} = \dfrac{1}{3}$, was gleich nur einer der beiden Addends.
:::

:::richiamo{titolo="Vorzeichenregel bei der Division"}
Der Quotient von zwei nichtzero Ganzzahlen ist positiv, wenn sie dasselbe Zeichen und negativ haben, wenn sie unterschiedliche Zeichen haben.
:::

:::teorema{#segno-frazione titolo="Vorzeichen eines Bruchs"}
Ein Bruch ist der Quotient zwischen Zähler und Nenner, so dass sein Vorzeichen der Vorzeichenregel folgt. Wenn der Zähler und Nenner verschiedene Zeichen haben, ist der Bruch negativ; wenn sie das gleiche Vorzeichen haben, ist er positiv. Das Zeichen wird vor dem Bruch geschrieben:
$$
\frac{-3}{4} = \frac{3}{-4} = -\frac{3}{4} ,
\qquad
\frac{-3}{-4} = \frac{3}{4} .
$$
Wir fügen signierte Brüche hinzu und subtrahieren sie, wie wir ganze Zahlen machen, nachdem wir sie mit ihrem kleinsten gemeinsamen Nenner neu geschrieben haben. Zum Beispiel
$$
-\frac{3}{4} + \frac{5}{6} = -\frac{9}{12} + \frac{10}{12} = \frac{1}{12} .
$$
:::

## Multiplikation, Division und Potenzen

::::teorema{#moltiplicazione-frazioni titolo="Brüche multiplizieren"}
Für $b \neq 0$ und $d \neq 0$ ist das Produkt aus zwei Brüche der Bruch, dessen Zähler das Produkt der Zähler ist und dessen Nenner das Produkt der Nenner ist:
$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d} .
$$
Multiplikation mit einem Bruch bedeutet, dass der Bruch einer Menge, so $\dfrac{2}{3} \cdot \dfrac{3}{4}$ $\dfrac{2}{3}$ von $\dfrac{3}{4}$. Vor der Multiplikation können wir einen gemeinsamen Faktor vom Zähler eines Bruchs und dem Nenner des anderen löschen, da das Produkt ein einziger Bruch mit all diesen Faktoren über und unter dem Balken ist. Diese Operation wird **Cross-Cancellation** genannt. $6$ und $9$ sind z.B. durch $3$ teilbar, $10$ und $25$ durch $5$ teilbar, so dass
$$
\frac{6}{25} \cdot \frac{10}{9} = \frac{2 \cdot 2}{5 \cdot 3} = \frac{4}{15} .
$$
Eine ganze Zahl multipliziert sich mit einem Bruch, indem man es mit dem Nenner $1$ schreibt, z. B. $3 \cdot \dfrac{2}{7} = \dfrac{3}{1} \cdot \dfrac{2}{7} = \dfrac{6}{7}$.

:::dimostrazione
Wir teilen ein Rechteck in $4$ gleiche Spalten und nehmen $3$ davon, das heißt $\dfrac{3}{4}$ des Rechtecks. Dann teilen wir das Rechteck in $3$ gleiche Reihen und Schatten $2$ Reihen innerhalb der ausgewählten Spalten. Die schattige Region ist daher $\dfrac{2}{3}$ von $\dfrac{3}{4}$ des Rechtecks.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,2 0,2" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" xmin=-0.3 xmax=4.3 ymin=-0.3 ymax=3.3 titolo="Der Anteil $\dfrac{2}{3}$ von $\dfrac{3}{4}$ des Rechtecks entspricht $2 \cdot 3 = 6$ von $3 \cdot 4 = 12$ Kästchen, also $\dfrac{6}{12} = \dfrac{1}{2}$ des Rechtecks"}

Das Rechteck besteht aus $3 \cdot 4 = 12$ gleichen Quadraten, dem Produkt der Nenner. Die schattige Region enthält $2 \cdot 3 = 6$ Quadrate, das Produkt der Zähler. Daher gilt $\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{6}{12} = \dfrac{1}{2}$.
:::
::::

:::definizione{#reciproco titolo="Kehrwert eines Bruchs"}
Der **reziproke** eines Bruchs $\dfrac{a}{b}$, mit $a \neq 0$ und $b \neq 0$ ist der Bruch $\dfrac{b}{a}$, der durch Wechseln des Zählers und des Nenners erzielt wird. Das Produkt eines Bruchs und seines Gegenwerts entspricht $1$, weil $\dfrac{a}{b} \cdot \dfrac{b}{a} = \dfrac{a \cdot b}{b \cdot a}$ den gleichen Zähler und Nenner hat.

Zum Beispiel ist die gegenseitige $\dfrac{2}{5}$ $\dfrac{5}{2}$, und die gegenseitige $3 = \dfrac{3}{1}$ $\dfrac{1}{3}$. Das gegenseitige einer negativen Zahl ist negativ, und zum Beispiel ist die gegenseitige von $-\dfrac{4}{7}$ $-\dfrac{7}{4}$. Die Zahl $0$ hat keine gegenseitigen Auswirkungen, weil $\dfrac{1}{0}$ nicht bedeutet hat. Das gegenseitige dient zur Teilung zwischen Brüchen.
:::

::::teorema{#divisione-frazioni titolo="Division von Brüchen"}
Der Quotient aus zwei Brüche wird durch Multiplikation der ersten Bruch mit der Gegenseitigkeit der zweiten gefunden. Für $b \neq 0$, $c \neq 0$ und $d \neq 0$ haben wir
$$
\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} .
$$
Zum Beispiel
$$
\frac{3}{4} : \frac{3}{8} = \frac{3}{4} \cdot \frac{8}{3} = 2 ,
\qquad
5 : \frac{1}{3} = 5 \cdot \frac{3}{1} = 15 .
$$
Das erste Ergebnis besagt, dass es in drei Viertel Pizza $2$ Portionen von drei Oktaven gibt; das zweite sagt, dass in $5$ Pizzas es $15$ Drittel Pizza gibt.

:::dimostrazione
Der Quotient ist die Zahl, die, wenn sie mit dem Divisierer multipliziert wird, die Dividende gibt. Zum Beispiel $12 : 4 = 3$, weil $3 \cdot 4 = 12$. Die Zahl $\dfrac{a}{b} \cdot \dfrac{d}{c}$ hat diese Eigenschaft, weil sie mit dem Divisor $\dfrac{c}{d}$ multipliziert wird
$$
\left( \frac{a}{b} \cdot \frac{d}{c} \right) \cdot \frac{c}{d} = \frac{a}{b} \cdot \left( \frac{d}{c} \cdot \frac{c}{d} \right) = \frac{a}{b} \cdot 1 = \frac{a}{b} .
$$
Im ersten Schritt wurde die assoziative Eigenschaft der Multiplikation verwendet; im zweiten wurde die Tatsache, dass das Produkt eines Bruchs für seine gegenseitigen Wert $1$. Mit den Zahlen des Beispiels ist es $2 \cdot \dfrac{3}{8} = \dfrac{6}{8} = \dfrac{3}{4}$, also $\dfrac{3}{4} : \dfrac{3}{8} = 2$.
:::
::::

:::definizione{#potenza-di-una-frazione titolo="Potenz eines Bruchs"}
Für $b \neq 0$ und eine natürliche Zahl $n \geq 1$ ist die Potenz $\left( \dfrac{a}{b} \right)^n$ das Produkt von $n$ Faktoren gleich $\dfrac{a}{b}$, genau wie für natürliche Zahlen. Mit der Multiplikationsregel multiplizieren wir $n$ Zähler gleich $a$ und $n$ Nenner gleich $b$, also
$$
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} .
$$
Zum Beispiel $\left( \dfrac{2}{3} \right)^2 = \dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{4}{9}$. Für einen negativen Bruch gilt die Regel für die Kräfte von Ganzzahl, also $\left( -\dfrac{1}{2} \right)^3 = -\dfrac{1}{8}$, weil der Exponent seltsam ist, und $\left( -\dfrac{1}{2} \right)^2 = \dfrac{1}{4}$, weil der Exponent eben ist. Die anderen Eigenschaften der Kräfte sind im Kapitel über Kräfte und Wurzeln.
:::

:::attenzione
Wenn ein Exponent auf den gesamten Bruch zutrifft, schließen wir den Bruch in Klammern ein. Ohne Klammern gilt der Exponent nur für die Zahl, auf der er geschrieben wird. Zum Beispiel $\left( \dfrac{2}{3} \right)^2 = \dfrac{4}{9}$, während $\dfrac{2^2}{3} = \dfrac{4}{3}$.
:::

## Bruchteil einer Größe

:::definizione{#frazione-di-un-numero titolo="Bruchteil einer Größe"}
$\dfrac{a}{b}$ einer Menge $N$ finden bedeutet, $N$ in $b$ gleiche Teile zu teilen und $a$ davon zu nehmen. Das Ergebnis ist das Produkt $\dfrac{a}{b} \cdot N$, das wir in zwei Schritten berechnen. Die Division $\dfrac{N}{b}$ gibt den Wert eines Teils an, und die Multiplikation dieses Wertes mit $a$ gibt die gewünschte Menge an.

So finden wir $\dfrac{2}{5}$ von $350$ Euro wie folgt. Ein Teil ist $\dfrac{350}{5} = 70$ Euro wert, zwei Teile $70 \cdot 2 = 140$ Euro. Ein richtiger Bruch einer Menge ist kleiner als diese Menge, und ein unsachgemäßer Bruch ist größer.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1" linee="0,0 5,0 5,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1" etichette="0.1,-0.55,2 parti = 140 euro;0.1,-1.15,5 parti = 350 euro" xmin=-0.3 xmax=11 ymin=-1.5 ymax=1.4 titolo="Die $5$ Teile sind zusammen $350$ Euro wert und jeder Teil $70$ Euro. Die $2$ farbigen Teile sind also $140$ Euro wert"}
:::

:::esempio{titolo="Ein Rabatt als Bruch"}
Ein Paar Schuhe kostet $80$ Euro und wird um $\dfrac{1}{5}$ von seinem Preis vergünstigt. Der Rabatt beträgt $\dfrac{80}{5} = 16$ Euro, so dass der bezahlte Betrag $80 - 16 = 64$ Euro beträgt.

Das gleiche Ergebnis folgt, indem man beobachtet, dass der Teil des Preises, der gezahlt wird, der verbleibende Bruch ist, $1 - \dfrac{1}{5} = \dfrac{4}{5}$. Ein Fünftel von $80$ Euro ist $16$ Euro wert, $\dfrac{4}{5}$ also $16 \cdot 4 = 64$ Euro.
:::

:::teorema{#problema-inverso titolo="Umkehraufgabe"}
Wenn Sie wissen, die Rolle und Sie suchen die gesamte, die Operationen werden umgekehrt. Der Teil wird durch den Zähler geteilt, und der Wert eines Teils von $\dfrac{1}{b}$; dann wird dieser Wert mit dem Nenner multipliziert. Die Berechnung entspricht der Division des Anteils durch den Bruch.

So misst $\dfrac{2}{7}$ einer Strecke $18$ km. Ein Siebter der Strecke misst $\dfrac{18}{2} = 9$ km, so dass die gesamte Strecke $9 \cdot 7 = 63$ km misst. Die Teilung durch den Bruch gibt die gleiche Zahl, weil $18 : \dfrac{2}{7} = 18 \cdot \dfrac{7}{2} = 63$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1" linee="0,0 7,0 7,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1;5,0 5,1;6,0 6,1" etichette="0.2,-0.55,2 parti = 18 km;0.2,-1.15,7 parti = 63 km" xmin=-0.3 xmax=14 ymin=-1.5 ymax=1.4 titolo="Die $2$ farbigen Abschnitte messen $18$ km. Jeder Abschnitt misst also $9$ km und die Strecke aus $7$ Abschnitten ist $63$ km lang"}
:::

:::esempio{titolo="Bruchteil des Rests"}
Aus einem Sack mit $30$ kg Kartoffeln wird $\dfrac{1}{3}$ verwendet, und dann $\dfrac{1}{4}$ von dem, was übrig bleibt. Nach dem ersten Teil wird herausgenommen, $\dfrac{2}{3}$ des Sackes bleibt, das heißt, $\dfrac{30}{3} \cdot 2 = 20$ kg. Der zweite Teil ist $\dfrac{1}{4}$ von $20$ kg, oder $5$ kg, so dass $20 - 5 = 15$ kg am Ende bleibt.

Die Berechnung ist die gleiche mit Brüchen. Nach dem zweiten Teil wird herausgenommen, $\dfrac{3}{4}$ von $\dfrac{2}{3}$ des Sackes bleibt, und $\dfrac{3}{4} \cdot \dfrac{2}{3} = \dfrac{6}{12} = \dfrac{1}{2}$. Die Hälfte von $30$ kg beträgt $15$ kg.
:::

:::attenzione
Im Kartoffelbeispiel bezieht sich der zweite Teil eher auf das, was übrig bleibt als auf den gesamten Sack, so dass die beiden Brüche nicht hinzugefügt werden können. Die Summe würde $\dfrac{1}{3} + \dfrac{1}{4} = \dfrac{7}{12}$ des Steerts, d. h. $17{,}5$ kg gebraucht und $12{,}5$ kg übrig bleiben, während die restlichen $15$ kg übrig bleiben.
:::

## Rationale Zahlen und Terme

:::definizione{#numeri-razionali titolo="Rationale Zahlen"}
Eine **rationale Zahl** ist eine Zahl, die Sie als Bruch schreiben können $\dfrac{a}{b}$, mit $a$ und $b$ ganze relative Zahlen und $b \neq 0$. Die Menge der rationalen Zahlen wird durch $\mathbb{Q}$ bezeichnet. Gleichwertige Brüche stellen die gleiche rationale Zahl dar, so dass $\dfrac{1}{2}$, $\dfrac{2}{4}$ und $\dfrac{-3}{-6}$ drei Arten sind, die gleiche Zahl zu schreiben.

Jede ganze Zahl ist rational, da zum Beispiel $5 = \dfrac{5}{1}$ und $-2 = \dfrac{-2}{1}$. Der Satz $\mathbb{Q}$ enthält daher die Menge $\mathbb{Z}$ der Ganzzahl, der wiederum die Menge $\mathbb{N}$ der natürlichen Zahlen enthält. In $\mathbb{Q}$ gibt die Teilung durch eine nicht Nullzahl immer eine rationale Zahl an, während in $\mathbb{Z}$ die Teilung $3 : 4$ keine ganze Zahl ergibt.

Jede rationale Zahl entspricht einem Punkt auf der Zahlenzeile. Negative Zahlen liegen links von $0$, und von zwei Zahlen ist die größere weiter nach rechts.

::grafico{assi=0 uguale=1 linee="-2.4,0 2.5,0;2.42,0.06 2.5,0 2.42,-0.06;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1" punti="-1.5,0,pieno,A;-0.6667,0,pieno,B;1.25,0,pieno,C" etichette="-2.08,-0.36,−2;-1.08,-0.36,−1;-0.03,-0.36,0;0.97,-0.36,1;1.97,-0.36,2" xmin=-2.6 xmax=2.6 ymin=-0.55 ymax=0.45 titolo="Die rationalen Zahlen $A = -\dfrac{3}{2}$, $B = -\dfrac{2}{3}$ und $C = \dfrac{5}{4}$ auf der Zahlengeraden. Daraus folgt $-\dfrac{3}{2} < -\dfrac{2}{3} < \dfrac{5}{4}$"}

:::

:::teorema{#espressioni-con-frazioni titolo="Terme mit Brüchen"}
Ausdrücke mit Brüchen folgen der gleichen Reihenfolge der Operationen wie Ausdrücke mit ganzen Zahlen. Zuerst werten wir Ausdrücke innerhalb von Klammern, dann innerhalb von Klammern und schließlich innerhalb von Klammern aus. In einem Ausdruck ohne gruppierende Symbole bewerten wir zunächst Kräfte, dann multiplizieren und teilen wir sie in der Reihenfolge, in der die Operationen erscheinen, und fügen sie hinzu und subtrahieren sie. Wir reduzieren jedes Zwischenergebnis auf die niedrigsten Terme, um die Zahlen klein zu halten.

Zum Beispiel
$$
\begin{aligned}
\left( \frac{1}{2} + \frac{1}{4} \right) \cdot \frac{8}{9} - \frac{1}{3}
&= \frac{3}{4} \cdot \frac{8}{9} - \frac{1}{3} \\[6pt]
&= \frac{2}{3} - \frac{1}{3} \\[6pt]
&= \frac{1}{3} .
\end{aligned}
$$
Die Summe in Klammern ist $\dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$. Im Produkt $\dfrac{3}{4} \cdot \dfrac{8}{9}$ können wir $3$ mit $9$ und $4$ mit $8$ quer sausen lassen, was $\dfrac{1 \cdot 2}{1 \cdot 3} = \dfrac{2}{3}$ ergibt.
:::

:::esempio{titolo="Ein Term mit Potenzen und eckigen Klammern"}
$$
\begin{aligned}
\left[ \left( \frac{2}{3} \right)^2 \cdot \frac{3}{2} - \frac{1}{6} \right] : \frac{5}{4}
&= \left[ \frac{4}{9} \cdot \frac{3}{2} - \frac{1}{6} \right] : \frac{5}{4} \\[6pt]
&= \left[ \frac{2}{3} - \frac{1}{6} \right] : \frac{5}{4} \\[6pt]
&= \frac{1}{2} : \frac{5}{4} \\[6pt]
&= \frac{1}{2} \cdot \frac{4}{5} = \frac{2}{5} .
\end{aligned}
$$
In den Klammern bewerten wir zunächst die Potenz, $\left( \dfrac{2}{3} \right)^2 = \dfrac{4}{9}$, dann das Produkt $\dfrac{4}{9} \cdot \dfrac{3}{2} = \dfrac{12}{18} = \dfrac{2}{3}$ und schließlich den Unterschied $\dfrac{4}{6} - \dfrac{1}{6} = \dfrac{3}{6} = \dfrac{1}{2}$. Die Teilung durch $\dfrac{5}{4}$ wird mit ihrem gegenseitigen $\dfrac{4}{5}$ multipliziert.
:::

:::attenzione
Mehrere Divisionen unten werden von links nach rechts ausgeführt, und durch Änderung der Reihenfolge ändert sich das Ergebnis. Zum Beispiel
$$
\frac{1}{2} : \frac{1}{4} : 2 = 2 : 2 = 1 ,
$$
in der Erwägung, dass die Durchführung der zweiten Division ersten geben würde $\dfrac{1}{2} : \dfrac{1}{8} = 4$.
:::
