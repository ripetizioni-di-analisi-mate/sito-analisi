---
titolo: "Vielfache, Teiler, Primzahlen, ggT und kgV"
sommario: "Vielfache und Teiler, Teilbarkeitsregeln für 2, 3, 4, 5, 9, 10, 11 und 25 ohne Division, Primzahlen und Primfaktorzerlegung. Wir berechnen den größten gemeinsamen Teiler und das kleinste gemeinsame Vielfache auch bei Aufgaben zu Fliesen, Schichten und Verpackungen."
---

## Vielfache und Teiler

:::definizione{#multipli-e-divisori titolo="Vielfache und Teiler"}
Es seien $a$ und $b$ zwei natürliche Zahlen, wobei $b$ von $0$ verschieden ist. Die Zahl $a$ ist ein **Vielfaches** von $b$, wenn man sie erhält, indem man $b$ mit einer natürlichen Zahl multipliziert. Es gilt also $a = b \cdot k$ für eine passende natürliche Zahl $k$. Dann sagt man auch, dass $b$ ein **Teiler** von $a$ ist oder dass $a$ durch $b$ **teilbar** ist.

$b$ ist also ein Teiler von $a$, wenn die Division $a : b$ noch $0$ hat. Zum Beispiel $35 = 7 \cdot 5$, dann $35$ ist mehr als $7$ und $7$ ist ein $35$-Teiler. $35$ ist nicht mehrfach $4$, weil $35 : 4$ $8$ und $3$ gibt, da $4 \cdot 8 + 3 = 35$.
:::

:::esempio{titolo="Vielfache von 3"}
Die Vielfache von $3$ wird durch Multiplikation von $3$ mit $0$, $1$, $2$, $3$ usw. gewonnen:
$$
0, \quad 3, \quad 6, \quad 9, \quad 12, \quad 15, \quad 18, \quad \dots
$$
Die Liste geht für immer weiter, weil wir immer mit einer größeren Zahl multiplizieren können. Auf der Zahlengerade werden die Vielfache von $3$ gefunden, indem man bei $0$ beginnt und $3$ Einheiten gleichzeitig vorwärts bewegt.

::grafico{assi=0 uguale=1 linee="0,0 21.5,0;21,0.3 21.5,0 21,-0.3;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.15 10,0.15;11,-0.15 11,0.15;12,-0.15 12,0.15;13,-0.15 13,0.15;14,-0.15 14,0.15;15,-0.15 15,0.15;16,-0.15 16,0.15;17,-0.15 17,0.15;18,-0.15 18,0.15;19,-0.15 19,0.15;20,-0.15 20,0.15" punti="0,0,pieno;3,0,pieno;6,0,pieno;9,0,pieno;12,0,pieno;15,0,pieno;18,0,pieno" etichette="-0.25,-0.9,0;2.75,-0.9,3;5.75,-0.9,6;8.75,-0.9,9;11.5,-0.9,12;14.5,-0.9,15;17.5,-0.9,18" xmin=-1 xmax=22 ymin=-1.6 ymax=1 titolo="Die Vielfachen von $3$ bis $18$ auf der Zahlengeraden. Zwei benachbarte Vielfache haben den Abstand $3$ Einheiten"}

:::

:::esempio{#divisori-di-un-numero titolo="Teiler von 12"}
Eine andere Zahl als $0$ hat jedoch nur endlich viele Teiler, weil kein Teiler größer ist als die Zahl selbst. Um die Teiler von $12$ zu finden, suchen Sie nach Zahlenpaaren, deren Produkt $12$ ist:
$$
12 = 1 \cdot 12, \qquad 12 = 2 \cdot 6, \qquad 12 = 3 \cdot 4 .
$$
Die Teiler von $12$ sind daher $1, 2, 3, 4, 6, 12$. Die gleichen Paare geben die Seitenlängen der Rechtecke an, die mit $12$ gleichen Quadraten gemacht werden können.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,1 0,1;0,2.5 6,2.5 6,4.5 0,4.5;8,2.5 12,2.5 12,5.5 8,5.5" linee="0,0 12,0 12,1 0,1 0,0;0,2.5 6,2.5 6,4.5 0,4.5 0,2.5;8,2.5 12,2.5 12,5.5 8,5.5 8,2.5" segmenti="1,0,1,1;2,0,2,1;3,0,3,1;4,0,4,1;5,0,5,1;6,0,6,1;7,0,7,1;8,0,8,1;9,0,9,1;10,0,10,1;11,0,11,1;1,2.5,1,4.5;2,2.5,2,4.5;3,2.5,3,4.5;4,2.5,4,4.5;5,2.5,5,4.5;0,3.5,6,3.5;9,2.5,9,5.5;10,2.5,10,5.5;11,2.5,11,5.5;8,3.5,12,3.5;8,4.5,12,4.5" etichette="0,1.35,12 · 1;0,4.85,6 · 2;8,5.85,4 · 3" xmin=-0.5 xmax=12.5 ymin=-0.5 ymax=6.6 titolo="Aus $12$ gleichen Quadraten lassen sich drei Rechtecke mit den Seitenlängen $12$ und $1$, $6$ und $2$ sowie $4$ und $3$ bilden. Die Seitenlängen sind die Teiler von $12$"}

:::

:::osservazione{#casi-particolari titolo="Die Zahlen 0 und 1"}
Die Zahl $1$ ist ein Divisor jeder natürlichen Zahl $a$, weil $a = 1 \cdot a$. Jede andere Zahl $a$ als $0$ ist aus demselben Grund ein Teiler von sich selbst. Die Zahl $0$ ist ein Vielfaches von jeder Zahl $b$, weil $0 = b \cdot 0$. Die Null ist jedoch kein Teiler irgendeiner Zahl, da die Teilung durch $0$ nicht definiert ist, wie im Kapitel über natürliche Zahlen erklärt.
:::

:::richiamo{titolo="Distributivgesetz"}
Für alle natürlichen Zahlen $a$, $b$, und $c$ haben wir $a \cdot (b + c) = a \cdot b + a \cdot c$.
:::

:::teorema{#somma-di-multipli titolo="Summe und Differenz von Vielfachen"}
Wenn zwei Zahlen Vielfache von $b$ sind, dann ist ihre Summe auch ein Vielfaches von $b$ und das gleiche gilt für ihre Differenz (die größere Zahl minus die kleinere).

$12 = 3 \cdot 4$ und $18 = 3 \cdot 6$ sind zum Beispiel Vielfache von $3$. Für die Verteilungseigenschaften hat man $12 + 18 = 3 \cdot 4 + 3 \cdot 6 = 3 \cdot (4 + 6) = 3 \cdot 10$, also ist auch $30$ mehrfach von $3$. Genauso wie $18 - 12 = 3 \cdot (6 - 4) = 3 \cdot 2 = 6$. Diese Eigenschaft erklärt, warum die Teilbarkeitstests funktionieren.
:::

## Teilbarkeitsregeln

:::teorema{#criteri-2-5-10 titolo="Teilbarkeit durch 2, 5 und 10"}
Eine natürliche Zahl ist teilbar:

- durch $2$, wenn seine letzte Ziffer $0$, $2$, $4$, $6$ oder $8$ ist;
- durch $5$, wenn seine letzte Ziffer $0$ oder $5$ ist;
- um $10$, wenn seine letzte Ziffer $0$ ist.

Ein **Unteilbarkeitskriterium** ist eine Regel, die sagt, ob eine Division $0$ übrig hat, ohne sie auszuführen. Die Zahlen, die durch $2$ teilbar sind, werden **gerade**genannt, und die anderen werden**ungerade** genannt. $4\,358$ ist zum Beispiel sogar, weil es $8$ endet, aber es ist weder durch $5$ noch $10$ teilbar. Die Zahl $1\,275$ ist durch $5$ teilbar, weil sie in $5$ endet und nicht durch $2$ teilbar ist.

Die Regel funktioniert, weil eine Zahl aus ihren Zehnen plus ihrer einen Ziffer besteht. $4\,358 = 435 \cdot 10 + 8$ und $435 \cdot 10$ sind beispielsweise ein Vielfaches von $10$ und somit auch $2$ und $5$. Die Teilbarkeit hängt also nur von der letzten Ziffer ab.
:::

:::teorema{#criteri-4-25 titolo="Teilbarkeit durch 4 und 25"}
Eine natürliche Zahl mit mindestens drei Ziffern ist teilbar:

- durch $4$, wenn die Zahl, die durch die letzten beiden Ziffern gebildet wird, durch $4$ teilbar ist;
- $25$, wenn es in $00$, $25$, $50$ oder $75$ endet.

Die Argumentation ist die gleiche wie für den vorherigen Test, mit Hunderten an Stelle von Zehnen. Die Zahl $7\,316$ kann als $73 \cdot 100 + 16$ geschrieben werden, und $100 = 4 \cdot 25$ ist ein Vielfaches von $4$ und $25$. Da $16 = 4 \cdot 4$, die Zahl $7\,316$ ist **teilbar** für $4$. $16$ ist jedoch kein Vielfaches von $25$, also ist $7\,316$ nicht durch $25$ teilbar. Die Zahl $3\,450$ ist durch $25$ teilbar, weil sie in $50$ endet.
:::

:::attenzione
Für die Teilbarkeit durch $4$, schauen Sie sich die letzten *zwei * Ziffern an. Die Zahl $34$ endet in $4$, aber sie ist nicht teilbar durch $4$, weil $34 : 4$ gibt Quotient $8$ und Rest $2$.
:::

::::teorema{#criteri-3-9 titolo="Teilbarkeit durch 3 und 9"}
Eine natürliche Zahl ist durch $3$ teilbar, wenn die Summe ihrer Ziffern durch $3$ teilbar ist, und sie durch $9$ teilbar, wenn die Summe ihrer Ziffern durch $9$ teilbar ist.

Die Zahlen von $5\,742$ haben zum Beispiel die Summe $5 + 7 + 4 + 2 = 18$. Da $18$ ist mehr als $9$, die Zahl $5\,742$ ist **teilbar** für $9$, und damit auch für $3$. Die Zahlen von $1\,204$ haben Summe $7$, die nicht ein Vielfaches von $3$ ist, also ist $1\,204$ nicht durch $3$ teilbar.

:::dimostrazione
Die Idee ist, die Zahl in Bezug auf ihre einzelnen Ziffern zu schreiben. Für $5\,742$ gilt
$$
\begin{aligned}
5\,742 &= 5 \cdot 1000 + 7 \cdot 100 + 4 \cdot 10 + 2 \\[6pt]
&= 5 \cdot (999 + 1) + 7 \cdot (99 + 1) + 4 \cdot (9 + 1) + 2 \\[6pt]
&= (5 \cdot 999 + 7 \cdot 99 + 4 \cdot 9) + (5 + 7 + 4 + 2) .
\end{aligned}
$$
Die Zahlen $9$, $99$ und $999$ sind mehrfach von $9$, also ist die erste Gruppe von Addenden mehrere von $9$ und sogar $3$. Die zweite Gruppe ist die Summe der Zahlen, also $18$. Für die Eigenschaft der Summe der Vielfachen, wenn auch $18$ ist mehrfach von $9$ dann ist die ganze Zahl mehrfach von $9$. Wenn die Summe der Zahlen nicht mehr als $9$ ist, ist die Zahl nicht mehr so, denn sonst wäre die Summe der Zahlen, die die Differenz zwischen der Zahl und der ersten Gruppe ist, mehr als $9$. Das gleiche Argument gilt mit $3$ anstelle von $9$.
:::
::::

:::teorema{#criterio-11 titolo="Teilbarkeit durch 11"}
Nummerieren Sie die Ziffern von rechts, beginnend mit der einen Ziffer in Position $1$. Die Zahl ist durch $11$ teilbar, wenn die Differenz zwischen der Summe der Ziffern in ungeraden Positionen und der Summe der Ziffern in geraden Positionen (die größere Summe minus die kleinere) $0$ oder ein Vielfaches von $11$ beträgt.

Zum Beispiel sind in $8\,294$ die ungeraden Stellenzahlen $4$ und $2$ mit $6$ Summe, und die gleichen Plätze sind $9$ und $8$ mit $17$ Summe. Der Unterschied ist $17 - 6 = 11$, also $8\,294$ ist **teilbar** durch $11$, tatsächlich $8\,294 = 11 \cdot 754$. In der Zahl $5\,203$ sind die beiden Beträge $3 + 2 = 5$ und $0 + 5 = 5$, im Unterschied $0$, also ist auch $5\,203$ durch $11$ teilbar, und tatsächlich $5\,203 = 11 \cdot 473$. Die Regel ist so gerechtfertigt wie die von $9$, indem sie die Tatsache verwendet, dass $10 = 11 - 1$, $100 = 99 + 1$ und $1000 = 1001 - 1$, wo $99$ und $1001 = 11 \cdot 91$ sind mehrere von $11$.
:::

## Primzahlen und zusammengesetzte Zahlen

:::definizione{#numeri-primi titolo="Primzahlen und zusammengesetzte Zahlen"}
Eine natürliche Zahl größer als $1$ wird **prime** genannt, wenn sie genau zwei Teiler hat, nämlich $1$ und sich selbst. Eine Zahl größer als $1$, die andere Teiler hat, wird **composit** genannt.

$7$ ist zum Beispiel prime, weil seine einzigen Teiler $1$ und $7$ sind. Die Zahl $15$ ist zusammengesetzt, weil sie auch durch $3$ und $5$ teilbar ist. Die Zahl $1$ ist weder prime noch composite, weil sie nur einen Divisor hat. Prime Zahlen werden verwendet, um alle anderen Zahlen durch Multiplikation zu bauen, wie wir in der Prime Factorization sehen.
:::

:::teorema{#crivello-di-eratostene titolo="Sieb des Eratosthenes"}
Das **Eratostene-Kribbel** ist eine Methode, um alle ersten Zahlen bis zu einer bestimmten Zahl zu finden. Schreib die Zahlen ab $2$ auf und wiederhole zwei Schritte:

- Sie nehmen die erste Nummer der Liste, die nicht gelöscht wird, und diese Nummer ist die erste;
- alle nachfolgenden Vielfaches durchkreuzen.

Für Zahlen bis $50$, kreuzen Sie die Vielfache von $2$ (d.h. $4$, $6$, $8$,...), dann die Vielfache von $3$ ($9$, $15$, $21$,..., da die Gleichen bereits ausgefahren sind), und dann die Vielfache von $5$ und $7$. Nach $7$ gibt es nichts mehr zu durchqueren, denn das erste Vielfache von $11$, das noch aus gestrichelt werden müsste, ist $11 \cdot 11 = 121$, das $50$ übersteigt. Die restlichen Zahlen sind die Primzahlen weniger als $50$:
$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$

::grafico{assi=0 uguale=1 poligoni="1,4 2,4 2,5 1,5;2,4 3,4 3,5 2,5;4,4 5,4 5,5 4,5;6,4 7,4 7,5 6,5;0,3 1,3 1,4 0,4;2,3 3,3 3,4 2,4;6,3 7,3 7,4 6,4;8,3 9,3 9,4 8,4;2,2 3,2 3,3 2,3;8,2 9,2 9,3 8,3;0,1 1,1 1,2 0,2;6,1 7,1 7,2 6,2;0,0 1,0 1,1 0,1;2,0 3,0 3,1 2,1;6,0 7,0 7,1 6,1" linee="0,0 10,0;0,1 10,1;0,2 10,2;0,3 10,3;0,4 10,4;0,5 10,5;0,0 0,5;1,0 1,5;2,0 2,5;3,0 3,5;4,0 4,5;5,0 5,5;6,0 6,5;7,0 7,5;8,0 8,5;9,0 9,5;10,0 10,5" etichette="0.33,4.32,1;1.33,4.32,2;2.33,4.32,3;3.33,4.32,4;4.33,4.32,5;5.33,4.32,6;6.33,4.32,7;7.33,4.32,8;8.33,4.32,9;9.18,4.32,10;0.18,3.32,11;1.18,3.32,12;2.18,3.32,13;3.18,3.32,14;4.18,3.32,15;5.18,3.32,16;6.18,3.32,17;7.18,3.32,18;8.18,3.32,19;9.18,3.32,20;0.18,2.32,21;1.18,2.32,22;2.18,2.32,23;3.18,2.32,24;4.18,2.32,25;5.18,2.32,26;6.18,2.32,27;7.18,2.32,28;8.18,2.32,29;9.18,2.32,30;0.18,1.32,31;1.18,1.32,32;2.18,1.32,33;3.18,1.32,34;4.18,1.32,35;5.18,1.32,36;6.18,1.32,37;7.18,1.32,38;8.18,1.32,39;9.18,1.32,40;0.18,0.32,41;1.18,0.32,42;2.18,0.32,43;3.18,0.32,44;4.18,0.32,45;5.18,0.32,46;6.18,0.32,47;7.18,0.32,48;8.18,0.32,49;9.18,0.32,50" xmin=-0.3 xmax=10.3 ymin=-0.3 ymax=5.3 titolo="Sieb des Eratosthenes bis $50$. Die farbigen Felder zeigen die Primzahlen"}

:::

:::teorema{#riconoscere-un-primo titolo="Wie erkennt man eine Primzahl?"}
Um festzustellen, ob $n$ prime ist, teilen $n$ durch die Primzahlen $2$, $3$, $5$, $7$, $11$,... in Ordnung. Stoppen Sie, wenn Sie eine Primzahl erreichen, deren Quadrat $n$ übersteigt, ohne diese Primzahl zu testen. Wenn keine der Divisionen hat Rest $0$, die Zahl $n$ ist prime.

Die Probe hält an, weil es so ist. Wenn $n$ zusammengesetzt ist, wird als Produkt von zwei Faktoren über $1$, $n = a \cdot b$ mit $a$ kleiner oder gleich $b$ geschrieben. Dann $a \cdot a$ nicht mehr als $a \cdot b = n$. Ein erster Faktor $p$ von $a$ nicht mehr als $a$Also nicht einmal $p \cdot p$ übertrifft $n$, und deshalb $p$ ist *zwischen* die Zahlen, die wir getestet haben. Da $p$ $a$ und $a$ $n$ teilt, hat die Division $n$ durch $p$ $0$ übrig. Zum Beispiel werden für $89$ $2$, $3$, $5$ und $7$ getestet, da $11 \cdot 11 = 121$ mehr als $89$ beträgt. Keine dieser Divisionen hat $0$ übrig, also $89$ ist **prim**. Für $91$ gibt der Test mit $7$ $91 = 7 \cdot 13$, so $91$ ist zusammengesetzt.
:::

## Primfaktorzerlegung

:::teorema{#scomposizione-in-fattori-primi titolo="Primfaktorzerlegung"}
Jede natürliche Zahl größer als $1$ kann als Produkt von Primzahlen geschrieben werden, und dieses Produkt ist einzigartig bis zur Reihenfolge seiner Faktoren. Wiederholte Faktoren können als Potenz geschrieben werden, zum Beispiel $2 \cdot 2 \cdot 2 = 2^3$.

Eine Zahl in Primzahlen zu faktorieren bedeutet, sie in dieser Form zu schreiben. Zum Beispiel $60 = 2 \cdot 2 \cdot 3 \cdot 5 = 2^2 \cdot 3 \cdot 5$. Ob wir bei $60 = 6 \cdot 10$ oder $60 = 4 \cdot 15$ anfangen, wir erhalten die gleichen Faktoren, weil $6 \cdot 10 = 2 \cdot 3 \cdot 2 \cdot 5$ und $4 \cdot 15 = 2 \cdot 2 \cdot 3 \cdot 5$. Die Prime Factorization wird verwendet, um den größten gemeinsamen Teiler und das kleinste gemeinsame Vielfache zu finden und die Brüche zu vereinfachen, wie im Kapitel über Brüche erklärt.
:::

:::definizione{#schema-in-colonna titolo="Spaltenschema"}
Um eine Zahl zu bestimmen, können wir eine **-Zweispalt-Tabelle** verwenden. Schreibe die Nummer links von einer vertikalen Geraden. Auf der rechten Seite, schreiben Sie die kleinste Primzahl, die es teilt, und schreiben Sie den Quotient unter die ursprüngliche Zahl. Wiederholen Sie mit dem Quotient, bis Sie $1$ erreichen. Für $360$:
$$
\begin{array}{r|l}
360 & 2 \\
180 & 2 \\
90 & 2 \\
45 & 3 \\
15 & 3 \\
5 & 5 \\
1 &
\end{array}
$$
Die Hauptfaktoren sind die Zahlen in der rechten Spalte, also $360 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = 2^3 \cdot 3^2 \cdot 5$. Mit den Teilbarkeitstests wählen Sie den Divisierer für jede Zeile. Die Zahl $360$ endet in $0$, also ist sie eben. Die Zahl $45$ ist ungerade und ihre Ziffern addieren sich zu $9$, so dass sie durch $3$ teilbar ist.
:::

:::esempio{titolo="Zerlegung von 1 386"}
$$
\begin{array}{r|l}
1386 & 2 \\
693 & 3 \\
231 & 3 \\
77 & 7 \\
11 & 11 \\
1 &
\end{array}
$$
Die Zahl $1\,386$ ist gleich, also gibt die Division durch $2$ $693$ an. Die Zahlen von $693$ addieren sich zu $18$, also ist $693$ durch $3$ und $693 : 3 = 231$ teilbar. Die Zahlensumme von $231$ ist auch ein Vielfaches von $3$, nämlich $6$ und $231 : 3 = 77$. Schließlich, $77 = 7 \cdot 11$, also $1\,386 = 2 \cdot 3^2 \cdot 7 \cdot 11$.
:::

## Größter gemeinsamer Teiler

:::definizione{#massimo-comune-divisore titolo="Größter gemeinsamer Teiler"}
Ein **gemeinsamer Teiler** von zwei oder mehr Zahlen ist eine Zahl, die sie alle teilt. Die **höchste gemeinsame Trennfläche** von zwei oder mehr Zahlen ist der größte ihrer gemeinsamen Trennflächen. Der größte gemeinsame Teiler von $a$ und $b$ wird durch $\operatorname{MCD}(a, b)$ bezeichnet.

Die Divisoren von $12$ sind zum Beispiel $1, 2, 3, 4, 6, 12$ und die Divisoren von $18$ $1, 2, 3, 6, 9, 18$. Die üblichen Divisoren sind $1, 2, 3, 6$, also $\operatorname{MCD}(12, 18) = 6$. Der größte gemeinsame Teiler wird verwendet, um verschiedene Mengen in gleiche Teile zu teilen, die so groß wie möglich sind.
:::

::::teorema{#regola-mcd titolo="ggT durch Primfaktorzerlegung berechnen"}
Der größte gemeinsame Teiler von zwei oder mehr Zahlen ist das Produkt von nur den Hauptfaktoren *Common* für alle Faktorisierungen, jede auf ihre *kleinste* Exponent angehoben.

Zum Beispiel $60 = 2^2 \cdot 3 \cdot 5$ und $84 = 2^2 \cdot 3 \cdot 7$. Die häufigsten Faktoren sind $2$ und $3$; $2$ erscheint mit Exponenten $2$ in beiden und $3$ mit Exponenten $1$. Also gilt
$$
\operatorname{MCD}(60, 84) = 2^2 \cdot 3 = 12 .
$$
Für große Zahlen, diese Methode vermeidet die Auflistung aller Teiler.

:::dimostrazione
Ein $60$-Teiler wird durch Multiplikation von *einigen* der ersten Faktoren von $60$. Zum Beispiel $10 = 2 \cdot 5$ und $12 = 2^2 \cdot 3$ sind Teiler von $60$. Ein $60$-Teiler enthält daher nur die Faktoren $2$, $3$ und $5$, wobei $2$ zweimal mehr als zweimal. Ein gemeinsamer Teiler von $60$ und $84$ kann nur die Faktoren enthalten, die in beiden Teilen vorhanden sind, nämlich $2$ und $3$, und jeder nicht mehr als in der weniger großen Zahl. Das größte ist, wenn man all diese Faktoren, nämlich $2^2 \cdot 3 = 12$, übernimmt.
:::
::::

:::esempio{titolo="ggT dreier Zahlen"}
Das ist $\operatorname{MCD}(90, 150, 210)$. Die Hauptfaktorisierungen sind
$$
90 = 2 \cdot 3^2 \cdot 5, \qquad 150 = 2 \cdot 3 \cdot 5^2, \qquad 210 = 2 \cdot 3 \cdot 5 \cdot 7 .
$$
Die häufigsten Faktoren für alle drei sind $2$, $3$ und $5$. Der Faktor $7$ erscheint nur in $210$, so dass er nicht in die GCD eintritt. Der kleinere Exponent von $3$ ist $1$, weil $3$ mit Exponenten $1$ in $150$ und in $210$ erscheint; aus dem gleichen Grund nimmt auch $5$ mit Exponenten $1$. Daher gilt $\operatorname{MCD}(90, 150, 210) = 2 \cdot 3 \cdot 5 = 30$.
:::

## Kleinstes gemeinsames Vielfaches

:::definizione{#minimo-comune-multiplo titolo="Kleinstes gemeinsames Vielfaches"}
Ein **häufiges Mehrfach** von zwei oder mehr Zahlen ist eine Zahl, die von allen mehrfach ist. Das **am wenigsten verbreitete Vielfache** von zwei oder mehr Zahlen, die nicht $0$ sind, ist das kleinste ihrer häufigsten Vielfache außer $0$. Das kleinste gemeinsame Vielfache von $a$ und $b$ wird durch $\operatorname{mcm}(a, b)$ bezeichnet.

Die Vielfache von $4$ sind $0, 4, 8, 12, 16, 20, 24, \dots$, die Vielfache von $6$ $0, 6, 12, 18, 24, \dots$. Die häufigsten Multiples außer $0$ sind $12, 24, 36, \dots$, also $\operatorname{mcm}(4, 6) = 12$. Wir schließen $0$ aus, weil es ein Vielfaches jeder Zahl ist. Die häufigsten Multiples, die wir gefunden haben, sind genau die Multiples von $12$, und im Allgemeinen sind die gemeinsamen Multiples von zwei oder mehr Zahlen die Multiples von ihrem am wenigsten häufigen Multiple. Das kleinste gemeinsame Vielfache wird für Ereignisse verwendet, die sich in regelmäßigen Abständen wiederholen und für die Addition von Brüchen, wie im Kapitel über Brüche erklärt.

::grafico{assi=0 uguale=1 linee="0,2 25.5,2;25,2.3 25.5,2 25,1.7;0,0 25.5,0;25,0.3 25.5,0 25,-0.3" punti="0,2,pieno;4,2,pieno;8,2,pieno;12,2,pieno;16,2,pieno;20,2,pieno;24,2,pieno;0,0,pieno;6,0,pieno;12,0,pieno;18,0,pieno;24,0,pieno" segmenti="0,0,0,2;12,0,12,2;24,0,24,2" etichette="-0.3,2.6,0;3.7,2.6,4;7.7,2.6,8;11.4,2.6,12;15.4,2.6,16;19.4,2.6,20;23.4,2.6,24;-0.3,-0.9,0;5.7,-0.9,6;11.4,-0.9,12;17.4,-0.9,18;23.4,-0.9,24;-8,1.8,multipli di 4;-8,-0.2,multipli di 6" xmin=-8.5 xmax=26 ymin=-1.8 ymax=3.4 titolo="Vielfache von $4$ oben und von $6$ unten. Die ersten gemeinsamen Vielfachen außer $0$ sind $12$ und $24$. Das kleinste ist $\operatorname{mcm}(4, 6) = 12$"}

:::

::::teorema{#regola-mcm titolo="kgV durch Primfaktorzerlegung berechnen"}
Das am wenigsten verbreitete Vielfache von zwei oder mehr Zahlen ist das Produkt aller Hauptfaktoren in ihren Faktorisierungen, *sowohl geteilt als auch nicht geteilt*, jede nur einmal mit ihrem *größten* Exponenten genommen.

Für $60 = 2^2 \cdot 3 \cdot 5$ und $84 = 2^2 \cdot 3 \cdot 7$ sind die Faktoren $2$, $3$, $5$ und $7$. Der größte Exponent von $2$ ist $2$, und die anderen haben Exponent $1$. Also gilt
$$
\operatorname{mcm}(60, 84) = 2^2 \cdot 3 \cdot 5 \cdot 7 = 420 .
$$

:::dimostrazione
Die Hauptfaktorisierung eines Vielfachen von $60$ muss alle Faktoren von $60$, nämlich $2^2$, $3$ und $5$ enthalten. Ein Vielfaches von $84$ muss $2^2$, $3$ und $7$ enthalten. Ein gemeinsames Vielfaches muss daher $2^2$, $3$, $5$ und $7$ enthalten, und das kleinste ist das eine, das keine anderen Faktoren enthält, nämlich $2^2 \cdot 3 \cdot 5 \cdot 7 = 420$. Tatsächlich sind es $420 = 60 \cdot 7$ und $420 = 84 \cdot 5$.
:::
::::

:::teorema{#prodotto-mcd-mcm titolo="Produkt aus ggT und kgV"}
Für zwei natürliche Zahlen $a$ und $b$ andere als $0$, haben wir
$$
\operatorname{MCD}(a, b) \cdot \operatorname{mcm}(a, b) = a \cdot b .
$$
Für $60$ und $84$ es gilt $12 \cdot 420 = 5\,040$ und $60 \cdot 84 = 5\,040$. Die Regel gilt, weil jeder erste Faktor in der ggT mit dem kleineren Exponent und im kgV mit dem größten Exponent erscheint, so dass im Produkt die Summe der beiden Vertreter erscheint, wie im Produkt $a \cdot b$. Der Faktor $5$ erscheint beispielsweise in $60$ und nicht in $84$; im ggT gibt es keinen und im kgV erscheint er einmal, wie in $60 \cdot 84$. Die Regel erlaubt es, die Berechnungen zu überprüfen, oder das kgV von der ggT zu finden. Zum Beispiel, $\operatorname{MCD}(12, 18) = 6$, so $\operatorname{mcm}(12, 18) = \dfrac{12 \cdot 18}{6} = 36$.
:::

:::attenzione
Die Regel gilt für *zwei* Zahlen. Für drei Zahlen unterscheidet sich das Produkt der GCD und LCM im Allgemeinen vom Produkt der Zahlen. Für $2$, $4$, und $8$ haben wir $\operatorname{MCD} = 2$ und $\operatorname{mcm} = 8$, also $2 \cdot 8 = 16$, während $2 \cdot 4 \cdot 8 = 64$.
:::

## Teilerfremde Zahlen

:::definizione{#numeri-primi-tra-loro titolo="Teilerfremde Zahlen"}
Zwei natürliche Zahlen werden **coprime** genannt, wenn ihr größter gemeinsamer Divisor $1$ ist, das heißt, wenn ihr einziger gemeinsamer Divisor $1$ ist.

$8 = 2^3$ und $15 = 3 \cdot 5$ sind zum Beispiel Coprime, weil ihre Hauptfaktorisierungen keine gemeinsamen Faktoren haben. $14 = 2 \cdot 7$ und $21 = 3 \cdot 7$ dagegen sind nicht coprime, weil $\operatorname{MCD}(14, 21) = 7$. Zwei Coprime-Nummern haben GCD $1$, so dass die Regel für das Produkt der GCD und LCM gibt $\operatorname{mcm}(a, b) = a \cdot b$. Zum Beispiel $\operatorname{mcm}(8, 15) = 120$.
:::

:::attenzione
Zwei Coprime-Zahlen können beide zusammengesetzt sein. Die Zahlen $8$ und $15$ sind zusammengesetzt, aber sie sind coprime. Zwei unterschiedliche Primzahlen, wie $5$ und $13$, sind immer coprime, weil die einzigen Teiler von jedem $1$ und die Zahl selbst sind.
:::

:::osservazione{#consecutivi-primi-tra-loro titolo="Aufeinanderfolgende Zahlen"}
Zwei aufeinanderfolgende Zahlen, wie $27$ und $28$, sind immer coprime. Ein gemeinsamer Divisierer von $27$ und $28$ teilt auch ihre Differenz durch die Eigenschaft von Unterschieden von Multiplen, und dieser Unterschied ist $28 - 27 = 1$. Da der einzige Teiler von $1$ $1$ ist, ist die GCD $1$. Tatsächlich $27 = 3^3$ und $28 = 2^2 \cdot 7$ Sie haben keine gemeinsamen Faktoren.
:::

## Aufgaben zu ggT und kgV

:::osservazione{#problemi-con-il-mcd titolo="Aufgaben zum ggT"}
Der größte gemeinsame Teiler löst Probleme, bei denen unterschiedliche Mengen in *gleiche* Teile unterteilt werden, die so groß wie möglich sind, ohne dass es übrig bleibt.

Ein rechteckiger Boden misst $480$ cm x $360$ cm und ist mit den größtmöglichen identischen quadratischen Fliesen zu bedecken, ohne dass einer davon geschnitten wird. Die Seitenlänge einer Fliese muss ein Divisierer von $480$ sein, so dass eine ganze Anzahl von Fliesen auf der längeren Seite passt, und es muss auch ein Divisierer von $360$ für die kürzere Seite sein. Die größtmögliche Seitenlänge ist daher $\operatorname{MCD}(480, 360)$. Da $480 = 2^5 \cdot 3 \cdot 5$ und $360 = 2^3 \cdot 3^2 \cdot 5$, hat es
$$
\operatorname{MCD}(480, 360) = 2^3 \cdot 3 \cdot 5 = 120 .
$$
Die Fliesen haben eine Seitenlänge von $120$ cm. Es gibt $480 : 120 = 4$ Fliesen entlang der längeren Seite und $360 : 120 = 3$ entlang der kürzeren Seite, so dass $4 \cdot 3 = 12$ Fliesen benötigt werden.

::grafico{assi=0 uguale=1 poligoni="0,0 8,0 8,6 0,6" linee="0,0 8,0 8,6 0,6 0,0" segmenti="2,0,2,6;4,0,4,6;6,0,6,6;0,2,8,2;0,4,8,4" etichette="3.3,-0.8,480 cm;-2.3,2.9,360 cm;0.15,6.35,120 cm" xmin=-2.6 xmax=8.5 ymin=-1.4 ymax=7 titolo="Ein Boden von $480$ cm mal $360$ cm mit $4 \cdot 3 = 12$ quadratischen Fliesen der Seitenlänge $\operatorname{MCD}(480, 360) = 120$ cm"}

Ebenso werden mit $36$ Pens und $48$ Bleistiften maximal $\operatorname{MCD}(36, 48) = 12$ gleiche Kartons mit jeweils $36 : 12 = 3$ Pens und $48 : 12 = 4$ Bleistiften vorbereitet.
:::

:::osservazione{#problemi-con-il-mcm titolo="Aufgaben zum kgV"}
Das am wenigsten verbreitete Vielfache löst Probleme, bei denen zwei oder mehr Ereignisse in regelmäßigen Abständen wiederholen und wir wollen wissen, wann sie wieder *zusammen* passieren werden, oder Probleme, die nach der kleinsten Menge fragen, die mit unterschiedlichen Packungsgrößen erhalten werden kann.

Luca arbeitet alle $6$ Tage nachts und Sara alle $10$ Tage, und heute Nacht arbeiten beide. Lukas Schichten fallen nach $6, 12, 18, 24, 30, \dots$ Tagen, das heißt in den Vielfachen von $6$; die von Sara in den Vielfachen von $10$. Der erste Tag, an dem sie wieder zusammen arbeiten, ist somit das kleinste gewöhnliche Vielfache. Da $6 = 2 \cdot 3$ und $10 = 2 \cdot 5$, es ist $\operatorname{mcm}(6, 10) = 2 \cdot 3 \cdot 5 = 30$, und die nächste gemeinsame Schicht ist in $30$ Tagen.

::grafico{assi=0 uguale=1 linee="0,2 31.5,2;31,2.3 31.5,2 31,1.7;0,0 31.5,0;31,0.3 31.5,0 31,-0.3" punti="0,2,pieno;6,2,pieno;12,2,pieno;18,2,pieno;24,2,pieno;30,2,pieno;0,0,pieno;10,0,pieno;20,0,pieno;30,0,pieno" segmenti="0,0,0,2;30,0,30,2" etichette="-0.3,2.6,0;5.7,2.6,6;11.4,2.6,12;17.4,2.6,18;23.4,2.6,24;29.4,2.6,30;-0.3,-0.9,0;9.4,-0.9,10;19.4,-0.9,20;29.4,-0.9,30;-6,1.8,Luca;-6,-0.2,Sara" xmin=-6.5 xmax=32 ymin=-1.8 ymax=3.4 titolo="Luca hat alle $6$ Tage Nachtdienst und Sara alle $10$ Tage. Nach $\operatorname{mcm}(6, 10) = 30$ Tagen fallen ihre Nachtdienste wieder zusammen"}

Die LCM ist größer oder gleich jeder der angegebenen Zahlen, und die GCD ist kleiner oder gleich jeder. Damit können wir prüfen, ob die Antwort auf ein Problem sinnvoll ist.
:::
