---
titolo: "Natürliche Zahlen und Rechenregeln"
sommario: "Natürliche Zahlen mit Ziffern schreiben, die Bestandteile der vier Grundrechenarten benennen und mit Rest dividieren. Wir behandeln Rechengesetze, Potenzen und die Reihenfolge der Rechenschritte in Termen mit Klammern."
---

## Natürliche Zahlen und ihre Ordnung

:::definizione{#numeri-naturali titolo="Natürliche Zahlen"}
Die Zahlen, mit denen wir Gegenstände zählen, heißen **natürliche Zahlen**. Die erste ist die Null. Sie bedeutet, dass kein Gegenstand vorhanden ist. Dann zählt man weiter, indem man jedes Mal eins addiert:
$$
0, \ 1, \ 2, \ 3, \ 4, \ 5, \ \ldots
$$
Die Punkte zeigen, dass die Liste für immer weitergeht. Die Sammlung aller natürlichen Zahlen wird als die Menge der natürlichen Zahlen bezeichnet und wird durch das Symbol $\mathbb{N}$ bezeichnet.

Jede natürliche Zahl hat einen **Nachfolger**, erhalten durch Hinzufügung von $1$. Die nächste von $7$ ist $8$ und die nächste von $99$ ist $100$. Da es immer möglich ist, $1$ hinzuzufügen, gibt es keine größte natürliche Zahl. Jede natürliche Zahl außer $0$ hat auch einen **Vorgänger**, der durch Abziehen von $1$ erreicht wird. Der Vorgänger von $40$ ist $39$, während Null keinen Vorgänger unter den natürlichen Zahlen hat.
:::

:::definizione{#ordine-numeri-naturali titolo="Ordnung der natürlichen Zahlen"}
Da zwei verschiedene natürliche Zahlen, die **minor**ist das, was Sie zuerst mit der Zählung von $0$, und die andere ist die**maggiore**. Es wird $a < b$ geschrieben, was heißt "$a$ ist kleiner als $b$" oder $b > a$, das heißt "$b$ ist größer als $a$." Die Spitze des Symbols ist immer auf die kleinere Zahl gerichtet. Zum Beispiel $3 < 8$ und $15 > 11$.

Symbole $\leq$ und $\geq$ "Kleiner oder gleich" und "größer oder gleich" werden gelesen. Die Schrift $a \leq 5$ zeigt, dass $a$ weniger als $5$ oder $5$ beträgt, also ist $a$ einer der Nummern $0$, $1$, $2$, $3$, $4$, $5$.

Diese Bestellung lässt uns eine Liste von Zahlen von kleinsten bis größten, wie wir mit Preisen oder Punkten tun könnten. Die Zahlen $12$, $5$, $30$ und $9$, in wachsender Reihenfolge angeordnet, geben $5 < 9 < 12 < 30$.
:::

:::definizione{#retta-dei-numeri titolo="Zahlengerade"}
Natürliche Zahlen stehen auf einer Gerade. Sie wählen einen Punkt für $0$ und eine Strecke als **Maßeinheit**; dann, beginnend mit $0$, bringen Sie die Einheit so oft nach rechts, wie sie benötigt werden. Im ersten Schritt steht der Punkt der Zahl $1$, im zweiten Schritt der Punkt der Zahl $2$, und so weiter. Der Pfeil zeigt den Vers, in dem die Zahlen wachsen.

Auf dieser **Zahlengerade** ist die kleinere Zahl immer links von der größeren. Der Abstand zwischen den Punkten für zwei Zahlen, gemessen in Schritten, ist der Unterschied zwischen der größeren und der kleineren Zahl.

::grafico{assi=0 uguale=1 linee="-0.4,0 10.8,0;10.5,0.18 10.8,0 10.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12" punti="2,0,pieno;7,0,pieno" segmenti="2,0.45,7,0.45" etichette="-0.13,-0.55,0;0.87,-0.55,1;1.87,-0.55,2;2.87,-0.55,3;3.87,-0.55,4;4.87,-0.55,5;5.87,-0.55,6;6.87,-0.55,7;7.87,-0.55,8;8.87,-0.55,9;9.74,-0.55,10;3.7,0.65,5 passi" xmin=-0.8 xmax=11.2 ymin=-1 ymax=1.1 titolo="Auf der Zahlengeraden liegt $2$ links von $7$, also gilt $2 < 7$. Von $2$ bis $7$ sind es $5$ Schritte"}

:::

## Das dezimale Stellenwertsystem

:::definizione{#sistema-decimale titolo="Dezimales Stellenwertsystem"}
Wir schreiben Zahlen mit zehn Symbolen namens **Ziffern**:
$$
0, \ 1, \ 2, \ 3, \ 4, \ 5, \ 6, \ 7, \ 8, \ 9 .
$$
Zehn machen einen *zehn*, zehn Zehnen machen einen *hundert* und zehn Hunderten machen einen *tausend*. In einer Zahl mit mehreren Ziffern zählt die rechte Stelle die eine, die linke die Zehnen, und dann kommen die Hunderttausende. Der Wert einer Ziffer hängt daher von ihrer Position ab, weshalb das System ein **place-value**-System genannt wird. Es wird **dezimal** genannt, weil die Einheiten in Zehnen gruppiert sind.

In der Zahl $234$ stellt die Zahl $2$ $2$ Hunderte dar, die Zahl $3$ $3$ Zehner und die Zahl $4$ $4$ Zehner
$$
234 = 200 + 30 + 4 .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,5 0,5;6,0 11,0 11,5 6,5;12,0 12.5,0 12.5,5 12,5;13,0 13.5,0 13.5,5 13,5;14,0 14.5,0 14.5,5 14,5;15.5,0 16,0 16,0.5 15.5,0.5;15.5,0.8 16,0.8 16,1.3 15.5,1.3;15.5,1.6 16,1.6 16,2.1 15.5,2.1;15.5,2.4 16,2.4 16,2.9 15.5,2.9" linee="0,0 5,0 5,5 0,5 0,0;0.5,0 0.5,5;1,0 1,5;1.5,0 1.5,5;2,0 2,5;2.5,0 2.5,5;3,0 3,5;3.5,0 3.5,5;4,0 4,5;4.5,0 4.5,5;0,0.5 5,0.5;0,1 5,1;0,1.5 5,1.5;0,2 5,2;0,2.5 5,2.5;0,3 5,3;0,3.5 5,3.5;0,4 5,4;0,4.5 5,4.5;6,0 11,0 11,5 6,5 6,0;6.5,0 6.5,5;7,0 7,5;7.5,0 7.5,5;8,0 8,5;8.5,0 8.5,5;9,0 9,5;9.5,0 9.5,5;10,0 10,5;10.5,0 10.5,5;6,0.5 11,0.5;6,1 11,1;6,1.5 11,1.5;6,2 11,2;6,2.5 11,2.5;6,3 11,3;6,3.5 11,3.5;6,4 11,4;6,4.5 11,4.5;12,0 12.5,0 12.5,5 12,5 12,0;12,0.5 12.5,0.5;12,1 12.5,1;12,1.5 12.5,1.5;12,2 12.5,2;12,2.5 12.5,2.5;12,3 12.5,3;12,3.5 12.5,3.5;12,4 12.5,4;12,4.5 12.5,4.5;13,0 13.5,0 13.5,5 13,5 13,0;13,0.5 13.5,0.5;13,1 13.5,1;13,1.5 13.5,1.5;13,2 13.5,2;13,2.5 13.5,2.5;13,3 13.5,3;13,3.5 13.5,3.5;13,4 13.5,4;13,4.5 13.5,4.5;14,0 14.5,0 14.5,5 14,5 14,0;14,0.5 14.5,0.5;14,1 14.5,1;14,1.5 14.5,1.5;14,2 14.5,2;14,2.5 14.5,2.5;14,3 14.5,3;14,3.5 14.5,3.5;14,4 14.5,4;14,4.5 14.5,4.5;15.5,0 16,0 16,0.5 15.5,0.5 15.5,0;15.5,0.8 16,0.8 16,1.3 15.5,1.3 15.5,0.8;15.5,1.6 16,1.6 16,2.1 15.5,2.1 15.5,1.6;15.5,2.4 16,2.4 16,2.9 15.5,2.9 15.5,2.4" etichette="1.2,-0.8,2 centinaia;12.1,-0.8,3 decine;15.1,-0.8,4 Einheiten" xmin=-0.5 xmax=17.5 ymin=-1.5 ymax=5.5 titolo="Die Zahl $234$ besteht aus $2$ Hundertern, $3$ Zehnern und $4$ Einern, also $234 = 200 + 30 + 4$"}

Auf diese Weise können nur zehn Stellen jede natürliche Zahl darstellen, wie groß sie auch sein mag.
:::

:::esempio{titolo="Die Ziffern einer Zahl lesen"}
Die Zahl $4\,256$ enthält $4$ Tausende, $2$ Hunderte, $5$ Zehner und $6$:
$$
4\,256 = 4\,000 + 200 + 50 + 6 .
$$
Zahlen mit mehr als vier Ziffern werden mit einem kleinen Raum geschrieben, um Gruppen von drei Ziffern zu trennen, von rechts aus zählend, wie in $4\,256$ und $1\,250\,000$. Der Platz macht die Zahl leichter zu lesen und ändert nicht ihren Wert.
:::

:::attenzione
Eine Null in einer Zahl zeigt an, dass es keine Zehnen oder Hunderte in dieser Position gibt, und sie kann nicht ausgelassen werden. Die Zahl $305$ hat $3$ Hunderte, $0$ Zehner und $5$ Einer, also ist ihr Wert $300 + 5$. Die Zahl $35$ hingegen hat $3$ Zehner und $5$ und ist gleich $30 + 5$, was viel kleiner ist.
:::

:::osservazione{#confronto-numeri titolo="Vergleich von in Ziffern geschriebenen Zahlen"}
Das Positionierungssystem erlaubt einen Vergleich zweier Zahlen ohne Zählung. Zwischen zwei Zahlen mit einer anderen Zahl von Zahlen ist die Zahl, die mehrere Ziffern hat, denn zum Beispiel ist jede vierstellige Zahl mindestens $1\,000$, während jede dreistellige Zahl mehr als $999$ beträgt. Wenn die beiden Zahlen die gleiche Zahl haben, werden die Zahlen von links nach links verglichen, und die größte Zahl ist die, die die größte in der ersten Position hat, wo die Zahlen unterschiedlich sind. Zum Beispiel $3\,482 > 3\,429$, weil die Tausende und Hunderte gleich sind und in den Zehnern $8$ größer als $2$ ist.
:::

## Addition und Subtraktion

:::definizione{#addizione titolo="Addition"}
**Addition** kombiniert zwei Mengen in einer. Die hinzugefügten Zahlen werden **addends** genannt, und das Ergebnis wird **sum** genannt:
$$
\underbrace{3}_{\text{Summand}} + \underbrace{4}_{\text{Summand}} = \underbrace{7}_{\text{Summe}} .
$$
Auf der Zahlenzeile bedeutet das Hinzufügen von $4$, $4$ Schritte nach rechts zu bewegen. Die Summe von zwei natürlichen Zahlen ist immer eine natürliche Zahl. Zum Beispiel, wenn es $3$ Äpfel in einem Korb und $4$ weitere hinzugefügt werden, gibt es $3 + 4 = 7$ Äpfel in dem Korb.
:::

:::definizione{#sottrazione titolo="Subtraktion"}
Subtraktion ist die Kehrseite der Addition. Bei zwei Zahlen $a$ und $b$ mit $a \geq b$ ist der Unterschied $a - b$ die Zahl, die, wenn sie zu $b$ hinzugefügt wird, $a$ ergibt. Die erste Zahl wird **minuend**, die zweite **subtrahend** und das Ergebnis **differenz** genannt:
$$
\underbrace{7}_{\text{Minuend}} - \underbrace{4}_{\text{Subtrahend}} = \underbrace{3}_{\text{Differenz}} ,
\qquad
\text{denn} \quad 4 + 3 = 7 .
$$
Auf der Zahlenzeile bedeutet Subtrahieren von $4$, $4$ Schritte nach links zu bewegen. Subtraktion lässt uns eine Quantität von der anderen wegnehmen und finden, wie viel fehlt. Wenn ein Buch $100$ Seiten hat und $38$ gelesen wurden, sind $100 - 38 = 62$ Seiten übrig, weil $38 + 62 = 100$.

::grafico{assi=0 uguale=1 linee="-0.4,0 10.8,0;10.5,0.18 10.8,0 10.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12" punti="3,0,pieno;7,0,pieno" vettori="3,0.5,7,0.5,+4;7,1.2,3,1.2,−4" etichette="-0.13,-0.55,0;0.87,-0.55,1;1.87,-0.55,2;2.87,-0.55,3;3.87,-0.55,4;4.87,-0.55,5;5.87,-0.55,6;6.87,-0.55,7;7.87,-0.55,8;8.87,-0.55,9;9.74,-0.55,10" xmin=-0.8 xmax=11.2 ymin=-1 ymax=1.8 titolo="Von $3$ nach $7$ geht man $4$ Schritte nach rechts. Daher gilt $3 + 4 = 7$. Von $7$ nach $3$ geht man $4$ Schritte nach links zurück. Daher gilt $7 - 4 = 3$"}

:::

:::esempio{titolo="Die Probe der Subtraktion"}
Die Definition gibt auch eine Möglichkeit, das Ergebnis zu kontrollieren, genannt **Test**. Das ist $52 - 17 = 35$. Der Beweis besteht darin, dass der Unterschied zu subtrahiert, und tatsächlich $17 + 35 = 52$, das ist der Minuend. Hätte er nicht $52$ gegeben, wäre die Subtraktion falsch gewesen.
:::

:::attenzione
Unter den natürlichen Zahlen die Subtraktion $a - b$ kann durchgeführt werden *nur dann* $a \geq b$. $3 - 5$ ist zum Beispiel keine natürliche Zahl, da keine natürliche Zahl, die $5$ hinzugefügt wird, $3$ ergibt. Subtraktionen dieser Art erfordern negative Zahlen, die im Kapitel über Ganzzahlen behandelt werden.
:::

## Multiplikation und Division

:::definizione{#moltiplicazione titolo="Multiplikation"}
**Multiplikation** ist wiederholte Zugabe von gleichen Addends. Das Produkt $3 \cdot 4$ bezeichnet die Summe aus $3$ Zusätzen in Höhe von jeweils $4$:
$$
3 \cdot 4 = 4 + 4 + 4 = 12 .
$$
Die Zahlen, die sich vermehren, werden **Faktoren** genannt und das Ergebnis wird **Produkt** genannt. Das Vorzeichen der Multiplikation ist Punkt $\cdot$, der "für" lautet. Die Vermehrung dient zur Zählung von Objekten, die in gleiche Gruppen angeordnet sind, z. B. $3$ Reihen mit $4$ Quadraten oder $5$ Packungen mit $6$ Flaschen, die $5 \cdot 6 = 30$ Flaschen sind.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" etichette="4.4,1.3,3 file;1.1,-0.7,4 quadretti per fila" xmin=-0.5 xmax=6.5 ymin=-1.2 ymax=3.4 titolo="Drei Reihen mit je $4$ Kästchen enthalten $4 + 4 + 4 = 12$ Kästchen. Daher gilt $3 \cdot 4 = 12$"}

:::

:::definizione{#divisione titolo="Division"}
Division ist die umgekehrte Operation der Multiplikation. Bei zwei Zahlen $a$ und $b$ mit $b \neq 0$ ist der Quotient $a : b$ die Zahl, die, wenn sie mit $b$ multipliziert wird, $a$ ergibt. Die erste Zahl wird **dividend**, die zweite **divisor** und das Ergebnis **quotient** genannt:
$$
\underbrace{12}_{\text{Dividend}} : \underbrace{3}_{\text{Divisor}} = \underbrace{4}_{\text{Quotient}} ,
\qquad
\text{denn} \quad 4 \cdot 3 = 12 .
$$
Das Vorzeichen $:$ wird "geteilt" gesagt. Die Division teilt eine Menge in gleiche Teile. Wenn sich $12$ Süßigkeiten zwischen $3$ Kindern teilen, erhält jeder $12 : 3 = 4$. Wenn der Quotient eine natürliche Zahl ist, wie in diesem Fall, wird die Division als **genau** bezeichnet.
:::

:::teorema{#divisione-con-resto titolo="Division mit Rest"}
Die Division der natürlichen Zahlen ist nicht immer genau. $17$ Stück Süßigkeiten können beispielsweise nicht gleichmäßig unter $5$ Kindern geteilt werden, da keine natürliche Zahl, multipliziert mit $5$, $17$ ergibt. In diesem Fall finden wir, wie oft der Divisor in die Dividende passt und wie viel übrig bleibt.

Bei zwei natürlichen Zahlen $a$ und $b$ mit $b \neq 0$ gibt es ein einzigartiges Paar von natürlichen Zahlen $q$ und $r$, so dass
$$
a = b \cdot q + r ,
\qquad
\text{mit } r < b .
$$
Die Zahl $q$ wird als **quotient**bezeichnet, und die Zahl $r$ wird als**reminder** bezeichnet. Der Rest ist weniger als der Divisor, weil, wenn er gleich oder größer als der Divisor wäre, würde der Divisor in die Dividende noch einmal passen. Die Division ist genau, wenn der Rest $0$ ist.

Für $17 : 5$ hat man $5 \cdot 3 = 15$ und $5 \cdot 4 = 20$. Die Zahl $20$ übersteigt $17$, also passt $5$ $3$ mal in $17$ und der Quotient ist $3$. Der Rest ist $17 - 15 = 2$, das ist weniger als $5$. Daher gilt
$$
17 = 5 \cdot 3 + 2 ,
$$
und jedes Kind erhält $3$ Stück Süßigkeiten, $2$ übrig.

::grafico{assi=0 uguale=1 linee="-0.4,0 18.8,0;18.5,0.18 18.8,0 18.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12;11,-0.12 11,0.12;12,-0.12 12,0.12;13,-0.12 13,0.12;14,-0.12 14,0.12;15,-0.12 15,0.12;16,-0.12 16,0.12;17,-0.12 17,0.12;18,-0.12 18,0.12" punti="17,0,pieno" vettori="0,0.6,5,0.6,5;5,0.6,10,0.6,5;10,0.6,15,0.6,5" unicolore=1 segmenti="15,0.6,17,0.6" etichette="-0.17,-0.55,0;4.83,-0.55,5;9.66,-0.55,10;14.66,-0.55,15;16.66,-0.55,17;15.2,1.25,resto 2" xmin=-1 xmax=19.5 ymin=-1.1 ymax=1.8 titolo="In $17$ ist die Zahl $5$ genau $3$ Mal enthalten. Es bleiben $2$ Einheiten übrig. Daher gilt $17 = 5 \cdot 3 + 2$"}

:::

:::esempio{titolo="Eine Division mit Rest im Alltag"}
Eine Gruppe von $58$ Personen muss in Lieferwagen mit je $8$ Sitzplätzen reisen. Wir berechnen $58 : 8$. Da $8 \cdot 7 = 56$ und $8 \cdot 8 = 64$ beträgt der Quotient $7$ und der Rest $58 - 56 = 2$, also
$$
58 = 8 \cdot 7 + 2 .
$$
Sieben Vans sind voll und $2$ Menschen sind übrig. Ein weiterer Transporter ist für diese beiden Personen erforderlich, also ist die Gesamtzahl der benötigten Transporter $8$. Je nach Fragestellung ist die Antwort auf ein solches Problem entweder der Quotient oder der Quotient plus $1$.
:::

## Rechengesetze

:::teorema{#proprieta-commutativa titolo="Kommutativgesetz"}
Zusätzlich und Multiplikation, die Änderung der Reihenfolge der Terme lässt das Ergebnis unverändert. Für alle natürlichen Zahlen $a$ und $b$, haben wir
$$
a + b = b + a ,
\qquad
a \cdot b = b \cdot a .
$$
Zum Beispiel $3 + 4 = 4 + 3 = 7$ und $3 \cdot 4 = 4 \cdot 3 = 12$. Betrachten Sie das Rechteck kleiner Quadrate nach Zeilen oder Spalten, um dies für die Multiplikation zu sehen. Es hat $3$ Reihen von $4$ Quadraten, oder $4$ Spalten von $3$ Quadraten, so dass $3 \cdot 4$ und $4 \cdot 3$ die gleichen Quadrate zählen. Diese Eigenschaft lässt uns wählen, welche Bestellung ist bequemer. Wir können $2 \cdot 37$ als $37 \cdot 2$ berechnen, das heißt $37 + 37 = 74$.
:::

:::attenzione
Subtraktion und Teilung haben keine wechselwirkende Eigenschaft. Zum Beispiel $8 - 2 = 6$, während $2 - 8$ nicht einmal eine natürliche Zahl ist; ebenso $8 : 2 = 4$, während $2 : 8$ keine natürliche Zahl ist.
:::

:::teorema{#proprieta-associativa titolo="Assoziativgesetz"}
In einer Summe von drei oder mehr Addends können zwei angrenzende Addends zusammengefügt und durch ihre Summe ersetzt werden, ohne das Ergebnis zu verändern. Das gleiche gilt für die Faktoren in einem Produkt. Für alle natürlichen Zahlen $a$, $b$, $c$ gelten
$$
(a + b) + c = a + (b + c) ,
\qquad
(a \cdot b) \cdot c = a \cdot (b \cdot c) .
$$
Zusammen mit der penmutativen Eigenschaft lässt uns diese Eigenschaft Terme gruppieren, in welcher Weise auch immer für die mentale Arithmetik am bequemsten ist. Zum Beispiel
$$
25 \cdot 7 \cdot 4 = 7 \cdot (25 \cdot 4) = 7 \cdot 100 = 700 ,
$$
wo wir $25$ und $7$ umgestellt und dann das Produkt $25 \cdot 4 = 100$ zuerst berechnet haben.
:::

::::teorema{#proprieta-distributiva titolo="Distributivgesetz"}
Um eine Zahl mit einer Summe zu multiplizieren, können wir die Zahl mit jedem Addend multiplizieren und dann die Produkte hinzufügen. Für alle natürlichen Zahlen $a$, $b$, und $c$ haben wir
$$
a \cdot (b + c) = a \cdot b + a \cdot c ,
$$
und wenn $b \geq c$, haben wir auch $a \cdot (b - c) = a \cdot b - a \cdot c$. Multiplikation soll über Addition und Subtraktion verteilen.

Diese Eigenschaft kann verwendet werden, um sich geistig zu multiplizieren, indem man einen Faktor in eine Summe oder einen Unterschied bricht. Zum Beispiel
$$
7 \cdot 23 = 7 \cdot (20 + 3) = 140 + 21 = 161 ,
\qquad
6 \cdot 98 = 6 \cdot (100 - 2) = 600 - 12 = 588 .
$$
Lesen Sie von rechts nach links, die gleiche Gleichheit lässt uns **Faktor heraus** ein gemeinsamer Faktor, wie in $17 \cdot 6 + 17 \cdot 4 = 17 \cdot (6 + 4) = 17 \cdot 10 = 170$. In Algebra wird dieser Schritt als Faktoring aus einem gemeinsamen Faktor und wird im Kapitel über die Faktorisierung verwendet.

:::dimostrazione
Ein Rechteck aus kleinen Quadraten illustriert die Eigenschaft für $3 \cdot (4 + 2)$. Das Rechteck hat $3$ Zeilen und jede Zeile enthält $4 + 2 = 6$ Quadrate, so dass das Rechteck $3 \cdot 6 = 18$ Quadrate enthält.

Nun das Rechteck nach den ersten $4$ Spalten mit einer vertikalen Geraden teilen. Der linke Teil hat $3$ Reihen von $4$ Quadraten oder $3 \cdot 4 = 12$ Quadraten, und der rechte Teil hat $3$ Reihen von $2$ Quadraten oder $3 \cdot 2 = 6$ Quadraten. Die beiden Teile bilden das gesamte Rechteck, so dass die Anzahl der Quadrate auch $12 + 6 = 18$ ist.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 6,0 6,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;4,0 4,3;5,0 5,3;0,1 6,1;0,2 6,2;4,-0.3 4,3.3" etichette="1.2,3.4,3 · 4;4.5,3.4,3 · 2" xmin=-0.5 xmax=6.5 ymin=-0.6 ymax=4.1 titolo="Das Rechteck aus $3$ Reihen mit je $4 + 2$ Kästchen enthält $3 \cdot 4 + 3 \cdot 2 = 12 + 6 = 18$ Kästchen. Daher gilt $3 \cdot (4 + 2) = 3 \cdot 4 + 3 \cdot 2$"}

Beide Zählungen geben die Anzahl der Quadrate im gleichen Rechteck an, also $3 \cdot (4 + 2) = 3 \cdot 4 + 3 \cdot 2$. Das gleiche gilt für ein Rechteck mit $a$ Zeilen von $b + c$ Quadraten, für beliebig viele Zeilen und Spalten.
:::
::::

:::teorema{#elemento-neutro titolo="Neutrales Element"}
Die Zahl $0$ ist das **Identitätselement** für die Addition, und die Zahl $1$ ist das Identitätselement für die Multiplikation. Das bedeutet, dass für jede natürliche Zahl $a$,
$$
a + 0 = a ,
\qquad
a \cdot 1 = a .
$$
Das Hinzufügen von Null-Objekten lässt die Menge unverändert, und $a$ Gruppen eines Objekts enthalten $a$ Objekte. Zum Beispiel $45 + 0 = 45$ und $45 \cdot 1 = 45$. Wir haben auch $a - 0 = a$ und $a : 1 = a$, wie in $45 - 0 = 45$ und $45 : 1 = 45$.
:::

:::teorema{#zero-moltiplicazione-divisione titolo="Die Null bei Multiplikation und Division"}
- Für jede natürliche Zahl $a$ haben wir $a \cdot 0 = 0$, weil $a$ Gruppen von Nullobjekten keine Objekte enthalten. Zum Beispiel $8 \cdot 0 = 0$.
- Für jede natürliche Zahl $a \neq 0$ haben wir $0 : a = 0$ weil $0 \cdot a = 0$. Wenn $0$ Süßigkeiten gleichmäßig unter $5$ Kindern verteilt werden, erhält jedes Kind $0$ Stücke.
- Die Division $a : 0$ kann nicht ausgeführt werden, d.h. die Division durch Null hat keine Bedeutung. Wenn $a \neq 0$, keine Zahl multipliziert mit $0$ gibt $a$, weil jede Zahl multipliziert mit $0$ gibt $0$; zum Beispiel $5 : 0$ nicht ergibt. Wenn $a = 0$, jede Zahl multipliziert mit $0$ ergibt $0$, dann ist der Quotient $0 : 0$ keine bestimmte Zahl.

Aus der ersten Regel folgt, dass ein Produkt $0$ wert ist, wenn einer der Faktoren $0$; z. B. $37 \cdot 0 \cdot 12 = 0$, ohne weitere Berechnungen erforderlich. Außerdem ist ein Produkt von Faktoren alle anders als $0$ unterscheidet sich von $0$, wie $3 \cdot 5 = 15$. Die beiden Regeln bilden zusammen das **Produkt-Stornierungsgesetz**, das im Thema "Zusammensetzung in Faktoren" verwendet wird, um die Definitionsbedingungen zu finden.
:::

## Potenzen

:::definizione{#potenza titolo="Potenz"}
Eine **Power** ist eine Multiplikation von Faktoren, die alle gleich sind, kurz geschrieben. Wenn $a$ und $n$ natürliche Zahlen mit $n \geq 2$ sind, ist die Potenz $a^n$ das Produkt von $n$ Faktoren, die jeweils $a$ entsprechen:
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ Faktoren}} .
$$
Die Zahl $a$ wird **base**genannt, und die Zahl $n$, die kleiner geschrieben und über der Geraden angehoben wird, wird**exponent** genannt. Der Anwender zeigt an, wie oft die Basis als Faktor erscheint. Nach Vereinbarung, $a^1 = a$. Zum Beispiel
$$
2^3 = 2 \cdot 2 \cdot 2 = 8 ,
\qquad
5^2 = 5 \cdot 5 = 25 ,
\qquad
3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81 .
$$
Die Potenz $2^3$ ist "zwei zu dreit." Eine Potenz mit exponentiellem $2$ wird auch als *quadrat*bezeichnet und eine Potenz mit exponentiellem $3$ wird als*cubo* bezeichnet, denn $a^2$ ist die Anzahl der Quadrate eines Quadrats mit $a$ Quadraten pro Seite und $a^3$ ist die Anzahl der Würfel eines Würfels mit $a$ Würfeln pro Kanten.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;5,0 9,0 9,4 5,4" linee="0,0 3,0 3,3 0,3 0,0;1,0 1,3;2,0 2,3;0,1 3,1;0,2 3,2;5,0 9,0 9,4 5,4 5,0;6,0 6,4;7,0 7,4;8,0 8,4;5,1 9,1;5,2 9,2;5,3 9,3" etichette="0.6,-0.7,3² = 9;6.1,-0.7,4² = 16" xmin=-0.5 xmax=9.5 ymin=-1.3 ymax=4.4 titolo="Ein Quadrat mit $3$ Kästchen pro Seite enthält $3^2 = 9$ Kästchen, eines mit $4$ Kästchen pro Seite enthält $4^2 = 16$"}

::grafico{assi=0 uguale=1 poligoni="0,5.2 2,5.2 2,6.2 0,6.2;0,3.9000000000000004 4,3.9000000000000004 4,4.9 0,4.9;0,2.6 8,2.6 8,3.6 0,3.6;0,1.3 16,1.3 16,2.3 0,2.3;0,0.0 32,0.0 32,1.0 0,1.0" linee="0,5.2 2,5.2 2,6.2 0,6.2 0,5.2;1,5.2 1,6.2;0,3.9000000000000004 4,3.9000000000000004 4,4.9 0,4.9 0,3.9000000000000004;1,3.9000000000000004 1,4.9;2,3.9000000000000004 2,4.9;3,3.9000000000000004 3,4.9;0,2.6 8,2.6 8,3.6 0,3.6 0,2.6;1,2.6 1,3.6;2,2.6 2,3.6;3,2.6 3,3.6;4,2.6 4,3.6;5,2.6 5,3.6;6,2.6 6,3.6;7,2.6 7,3.6;0,1.3 16,1.3 16,2.3 0,2.3 0,1.3;1,1.3 1,2.3;2,1.3 2,2.3;3,1.3 3,2.3;4,1.3 4,2.3;5,1.3 5,2.3;6,1.3 6,2.3;7,1.3 7,2.3;8,1.3 8,2.3;9,1.3 9,2.3;10,1.3 10,2.3;11,1.3 11,2.3;12,1.3 12,2.3;13,1.3 13,2.3;14,1.3 14,2.3;15,1.3 15,2.3;0,0.0 32,0.0 32,1.0 0,1.0 0,0.0;1,0.0 1,1.0;2,0.0 2,1.0;3,0.0 3,1.0;4,0.0 4,1.0;5,0.0 5,1.0;6,0.0 6,1.0;7,0.0 7,1.0;8,0.0 8,1.0;9,0.0 9,1.0;10,0.0 10,1.0;11,0.0 11,1.0;12,0.0 12,1.0;13,0.0 13,1.0;14,0.0 14,1.0;15,0.0 15,1.0;16,0.0 16,1.0;17,0.0 17,1.0;18,0.0 18,1.0;19,0.0 19,1.0;20,0.0 20,1.0;21,0.0 21,1.0;22,0.0 22,1.0;23,0.0 23,1.0;24,0.0 24,1.0;25,0.0 25,1.0;26,0.0 26,1.0;27,0.0 27,1.0;28,0.0 28,1.0;29,0.0 29,1.0;30,0.0 30,1.0;31,0.0 31,1.0" etichette="2.8,5.5,2¹ = 2;4.8,4.2,2² = 4;8.8,2.9,2³ = 8;16.8,1.6,2⁴ = 16;32.8,0.3,2⁵ = 32" xmin=-0.5 xmax=42 ymin=-0.5 ymax=6.3 titolo="Erhöht man den Exponenten um $1$ bei der Basis $2$, verdoppelt sich die Zahl der Kästchen. Es ergeben sich $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$"}

Die Eigenschaften der Kräfte, der Exponent $0$ und negative Exponenten sind im Kapitel über Kräfte und Wurzeln behandelt.
:::

:::esempio{titolo="Potenzen von 10, 1 und 0"}
- Eine Potenz von $10$ wird als die Zahl $1$ geschrieben, gefolgt von so vielen Nullen wie der Exponent zeigt. Zum Beispiel $10^2 = 10 \cdot 10 = 100$ und $10^4 = 10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$.
- Jede Grundleistung von $1$ ist $1$, weil $1 \cdot 1 = 1$; z. B. $1^7 = 1$.
- Jede Grundleistung von $0$ mit mindestens $1$ Exponat beträgt $0$, da ein Produkt mit einem Faktor $0$ $0$ wert ist; z. B. $0^3 = 0$.

Die Kräfte von $10$ geben einen kompakten Weg, um den Wert der Ziffern in eine Zahl zu schreiben. Zum Beispiel $4\,256 = 4 \cdot 10^3 + 2 \cdot 10^2 + 5 \cdot 10 + 6$.
:::

:::attenzione
Der Exponent ist kein Faktor. Die Potenz $2^3$ entspricht $2 \cdot 2 \cdot 2 = 8$, während $2 \cdot 3 = 6$. $5^2 = 25$ unterscheidet sich ebenfalls von $5 \cdot 2 = 10$.
:::

## Reihenfolge der Rechenoperationen

:::definizione{#espressione titolo="Zahlenterm"}
Ein **numerischer Ausdruck** ist eine Folge von Zahlen, die durch die Vorzeichen der Operationen gebunden sind, wie etwa $20 - 2 \cdot 3^2 + 8 : 4$. **Berechnen Sie** den Ausdruck oder den Ausdruck **Wert**, bedeutet, alle Operationen durchführen, bis eine einzige Zahl erreicht ist. Der Ausdruck $3 + 5$ hat zum Beispiel den Wert $8$.
:::

:::teorema{#ordine-delle-operazioni titolo="Reihenfolge der Rechenoperationen"}
In einem Ausdruck ohne Klammern werden die Operationen in dieser Reihenfolge ausgeführt:

1. Befugnisse;
2. Multiplikation und Division in der Reihenfolge, in der sie von links nach rechts erscheinen;
3. Addition und Subtraktion, in der Reihenfolge, in der sie von links nach rechts erscheinen.

Diese Regel ist eine Konvention. Jeder benutzt es, so dass jeder Ausdruck einen einzigen Wert hat, der gleiche für jeden, der ihn auswertet. Zum Beispiel finden wir im Ausdruck $3 + 5 \cdot 2$ zuerst das Produkt, $5 \cdot 2 = 10$, und dann hinzufügen, also ist der Wert $3 + 10 = 13$. Im folgenden Ausdruck bewerten wir zunächst die Potenz $3^2 = 9$, dann die Multiplikation $2 \cdot 9 = 18$ und die Division $8 : 4 = 2$, und schließlich die Subtraktion und Addition von links nach rechts:
$$
\begin{aligned}
20 - 2 \cdot 3^2 + 8 : 4
&= 20 - 2 \cdot 9 + 8 : 4 \\[6pt]
&= 20 - 18 + 2 \\[6pt]
&= 2 + 2 = 4 .
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1 0,1;4,0 9,0 9,2 4,2" linee="0,0 3,0 3,1 0,1 0,0;1,0 1,1;2,0 2,1;4,0 9,0 9,2 4,2 4,0;5,0 5,2;6,0 6,2;7,0 7,2;8,0 8,2;4,1 9,1" etichette="0.9,-0.7,3;5.2,-0.7,5 · 2 = 10" xmin=-0.5 xmax=9.5 ymin=-1.3 ymax=2.6 titolo="Der Term $3 + 5 \cdot 2$ zählt $3$ Kästchen und $5$ Gruppen zu je $2$ Kästchen, insgesamt $3 + 10 = 13$ Kästchen"}
:::

:::attenzione
Die Operationen auf der gleichen Ebene werden von links nach rechts ausgeführt, auch wenn die zweite bequemer erscheint. Zum Beispiel $24 : 4 \cdot 2 = 6 \cdot 2 = 12$; die erste Multiplikation $4 \cdot 2 = 8$ würde $24 : 8 = 3$, was ein falscher Wert ist, erhalten. Ebenso würde man $10 - 4 + 3 = 6 + 3 = 9$, wenn man die Addition zuerst ausführt, $10 - 7 = 3$ erreichen.
:::

## Terme mit Klammern

:::teorema{#espressioni-con-parentesi titolo="Terme mit Klammern"}
**Gruppierungssymbole** geben an, welche Operationen zuerst ausgeführt werden sollen. Es gibt drei Arten: Klammern $(\ )$, eckige Klammern $[\ ]$ und Klammern $\{\ \}$. Klammern gehen in eckige Klammern, und eckige Klammern gehen in Klammern. Ein Ausdruck mit gruppierenden Symbolen wird wie folgt ausgewertet:

1. die Ausdrücke in den Klammern zu bewerten;
2. die Ausdrücke in den eckigen Klammern, die inzwischen keine Klammern enthalten, bewerten;
3. die Ausdrücke innerhalb der Klammern bewerten;
4. den restlichen Ausdruck bewerten.

Folgen Sie der Reihenfolge der Operationen innerhalb jeder dieser Ausdrücke. Sobald ein Ausdruck innerhalb eines Paares von Gruppierungssymbolen auf eine einzelne Zahl reduziert wurde, können die Symbole entfernt werden. Zum Beispiel $(3 + 5) \cdot 2 = 8 \cdot 2 = 16$, während ohne Klammern $3 + 5 \cdot 2 = 13$, so dass die beiden Ausdrücke haben unterschiedliche Werte.
:::

:::esempio{titolo="Ein Term mit runden, eckigen und geschweiften Klammern"}
Man berechnet
$$
\{ 30 - [ 2 \cdot (7 - 3) + 6 ] : 7 \} \cdot 2 .
$$
Beginnen Sie mit dem Ausdruck in den Klammern, $7 - 3 = 4$. Im Ausdruck $2 \cdot 4 + 6$, innerhalb der eckigen Klammern, zuerst das Produkt, $2 \cdot 4 = 8$ und dann die Summe, $8 + 6 = 14$ finden. Im Ausdruck $30 - 14 : 7$, innerhalb der Klammern, finden Sie zuerst den Quotient, $14 : 7 = 2$, und dann den Unterschied, $30 - 2 = 28$. Schließlich multiplizieren mit $2$:
$$
\begin{aligned}
\{ 30 - [ 2 \cdot (7 - 3) + 6 ] : 7 \} \cdot 2
&= \{ 30 - [ 2 \cdot 4 + 6 ] : 7 \} \cdot 2 \\[6pt]
&= \{ 30 - 14 : 7 \} \cdot 2 \\[6pt]
&= \{ 30 - 2 \} \cdot 2 \\[6pt]
&= 28 \cdot 2 = 56 .
\end{aligned}
$$
:::

:::esempio{titolo="Ein Term für die Kosten eines Einkaufs"}
In einem Supermarkt kauft ein Käufer $3$ Notebooks zu $2$ Euro und $2$ Stifte zu $1$ Euro und zahlt mit einer $20$-Euro-Rechnung. Die Gesamtkosten betragen $3 \cdot 2 + 2 \cdot 1$ Euro, und die Änderung ist die Differenz zwischen $20$ Euro und den Gesamtkosten. Da die gesamten Kosten abgezogen werden müssen, ist der Ausdruck $3 \cdot 2 + 2 \cdot 1$ in Klammern eingeschlossen:
$$
20 - (3 \cdot 2 + 2 \cdot 1) = 20 - (6 + 2) = 20 - 8 = 12 .
$$
Die Änderung beträgt daher $12$ Euro. Ohne Klammern entspricht der Ausdruck $20 - 3 \cdot 2 + 2 \cdot 1$ $20 - 6 + 2 = 16$, da die Kosten der Stifte anstelle von subtrahiert werden.
:::

:::osservazione{#proprieta-ed-espressioni titolo="Rechengesetze beim Auswerten von Termen"}
Die Eigenschaften der Operationen können manchmal die Auswertung eines Ausdrucks vereinfachen, was das gleiche Ergebnis wie die Reihenfolge der Operationen ergibt. Zum Beispiel können wir im Ausdruck $4 \cdot (25 + 3)$ erst $25 + 3 = 28$ und dann $4 \cdot 28 = 112$ berechnen oder die Verteilungseigenschaft $4 \cdot 25 + 4 \cdot 3 = 100 + 12 = 112$ anwenden. Im Ausdruck $36 + 58 + 64$ lassen uns die komutativen und assoziativen Eigenschaften zuerst $36$ und $64$ hinzufügen, um $100$ zu erhalten und dann $100 + 58 = 158$ zu berechnen.
:::
