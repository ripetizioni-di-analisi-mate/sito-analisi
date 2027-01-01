---
titolo: "Zahlen, Brüche und Grundrechenarten"
sommario: "Terme mit ganzen Zahlen, Brüchen und Dezimalzahlen berechnen, ggT und kgV bestimmen sowie Potenzen, Wurzeln, wissenschaftliche Schreibweise und Rundungen in Multiple-Choice-Aufgaben anwenden."
---

## Zahlenmengen

:::definizione{#numeri-naturali-e-interi titolo="Natürliche und ganze Zahlen"}
Die **natürlichen Zahlen** sind die Zahlen, mit denen wir zählen, also $0, 1, 2, 3, \ldots$. Ihre Menge bezeichnet man mit $\mathbb{N}$. Die Summe und das Produkt zweier natürlicher Zahlen sind wieder natürliche Zahlen. Für die Differenz gilt das nicht immer. Zum Beispiel ist $3 - 5$ keine natürliche Zahl. Daher führt man die **ganzen Zahlen** $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$ ein. Ihre Menge bezeichnet man mit $\mathbb{Z}$. Eine ganze Zahl hat ein Vorzeichen und einen **Betrag**, also den Zahlenwert ohne Vorzeichen. Der Betrag von $-7$ ist $7$. Man schreibt $|-7| = 7$. Mit ganzen Zahlen lassen sich Größen wie ein Kontostand beschreiben, die positiv oder negativ sein können. Hat ein Konto ein Guthaben von $120$ Euro und werden $150$ Euro abgebucht, beträgt der neue Kontostand $120 - 150 = -30$ Euro.
:::

:::definizione{#numeri-razionali titolo="Rationale Zahlen"}
Eine **rationale Zahl** ist eine Zahl, die Sie als Bruch schreiben können $\dfrac{a}{b}$, mit $a$ und $b$ ganz und $b \neq 0$. Ihre Menge wird durch $\mathbb{Q}$ bezeichnet. Jeder ist rational, weil zum Beispiel $5 = \dfrac{5}{1}$ und jede Zahl mit einer endlichen Zahl von Zahlen nach dem Komma rational ist, weil zum Beispiel $0{,}75 = \dfrac{75}{100} = \dfrac{3}{4}$. Auf einer Linie, die auf jeder rationalen Zahl ist ein Punkt, und zwischen zwei Zahlen ist größer, was am meisten rechts.

::grafico{assi=0 uguale=1 curve="1.2*cos(t),1.2*sin(t),0,6.2832;2.4*cos(t),2.4*sin(t),0,6.2832;3.6*cos(t),3.6*sin(t),0,6.2832" etichette="-0.3,0,ℕ;-0.4,1.8,ℤ;-0.4,3,ℚ;0.4,0.3,0;0.7,-0.6,5;-1.9,-0.6,−3;1.5,-2.9,0,75" punti="0.4,0,pieno;0.6,-0.5,pieno;-1.3,-0.9,pieno;1.4,-2.6,pieno" xmin=-4.2 xmax=4.2 ymin=-4 ymax=4 titolo="Die Zahlenmengen sind ineinander enthalten, es gilt $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$"}

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0;3.3,0.1 3.5,0 3.3,-0.1;-3,-0.08 -3,0.08;-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08" punti="-2,0,pieno;-0.5,0,pieno;0.75,0,pieno;2,0,pieno" etichette="-3.12,-0.4,−3;-2.12,-0.4,−2;-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;-0.82,0.25,−0,5;0.5,0.25,0,75" xmin=-3.8 xmax=3.8 ymin=-0.7 ymax=0.6 titolo="Auf der Zahlengeraden ist die weiter rechts liegende Zahl größer, also $-2 < -0{,}5 < 0{,}75 < 2$"}

:::

:::attenzione
Von zwei negativen Zahlen ist die mit dem kleineren Betrag größer. $-2 > -5$, obwohl $2 < 5$, weil $-2$ rechts von $-5$ auf der Zahlenzeile liegt. Eine Temperatur, die von $-2$ °C auf $-5$ °C geht, ist somit gesunken.
:::

## Rechenoperationen, Vorzeichen und Terme

:::teorema{#regole-dei-segni titolo="Vorzeichenregeln"}
Für das Produkt oder Quotient von zwei nicht Null Ganzzahlen hängt das Vorzeichen des Ergebnisses nur von den Zeichen der beiden Zahlen ab. Ein Produkt mit einem Nullfaktor ist Null. Null dividiert durch eine Zahl von nicht Null ist Null, und die Division durch Null ist undefiniert.

- Wenn die beiden Zahlen das gleiche Vorzeichen haben, ist das Ergebnis positiv, wie in $(-3) \cdot (-4) = 12$ und $\dfrac{-12}{-4} = 3$.
- Wenn die beiden Zahlen unterschiedliche Zeichen haben, ist das Ergebnis negativ, wie in $(-3) \cdot 4 = -12$ und $\dfrac{12}{-4} = -3$.

Multiplikation mit $-1$ bringt jede Zahl in ihrer symmetrischen im Vergleich zu Null, und wiederholen Sie die Operation zweimal auf die Startnummer; deshalb $(-1) \cdot (-1) = 1$ und das Produkt von zwei negativen Zahlen ist positiv. Bei einem Produkt von anderen Faktoren als Null ist das Ergebnis negativ, wenn die negativen Faktoren in der ungeraden Zahl sind, also $(-1) \cdot (-2) \cdot (-3) = -6$. In der Summe von zwei verschiedenen Zeichennummern werden die Beträge abgezogen. Wenn die Summe gleich ist, ist sie null, sonst hat das Ergebnis das Vorzeichen der Zahl mit dem höheren Absolutwert, wie in $-7 + 3 = -4$. Das Zeichen weniger vor einem Ausdruck wechselt das Vorzeichen aller seiner Glieder, also $10 - (3 - 8) = 10 - 3 + 8 = 15$.

::grafico{assi=0 uguale=1 linee="-8.5,0 3.5,0;3.3,0.15 3.5,0 3.3,-0.15;-8,-0.1 -8,0.1;-7,-0.1 -7,0.1;-6,-0.1 -6,0.1;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" vettori="0,0.9,-7,0.9,−7;-7,1.8,-4,1.8,+3" segmenti="-7,0,-7,1.8;-4,0,-4,1.8" punti="-4,0,pieno" etichette="-7.2,-0.5,−7;-4.2,-0.5,−4;-0.05,-0.5,0" xmin=-9 xmax=4 ymin=-1 ymax=2.4 titolo="Die Summe $-7 + 3$ auf der Zahlengeraden. Von $0$ geht man $7$ Stellen nach links und dann $3$ nach rechts und gelangt zu $-4$"}
:::

:::teorema{#ordine-operazioni titolo="Reihenfolge der Rechenoperationen"}
In einem Ausdruck, bewerten Sie zunächst Potenzen, dann Multiplikation und Teilung in der Reihenfolge, die sie von links nach rechts erscheinen, und schließlich Addition und Subtraktion, auch von links nach rechts. Wenn die Gruppierungssymbole verschachtelt sind, arbeiten Sie von der innersten Gruppe nach außen. In der üblichen Anordnung sind Klammern innerhalb von eckigen Klammern, die innerhalb von Klammern sind. Diese Konvention gibt jedem Ausdruck einen einzigen Wert. Zum Beispiel
$$
20 - 4 \cdot 3 = 20 - 12 = 8 ,
$$
während $(20 - 4) \cdot 3 = 48$.
:::

:::esempio{#espressioni-numeriche titolo="Term mit Klammern"}
Bewerten Sie einen Ausdruck mit Klammern und eckigen Klammern:
$$
\begin{aligned}
30 - 2 \cdot [\,4 + 3 \cdot (5 - 7)\,] &= 30 - 2 \cdot [\,4 + 3 \cdot (-2)\,] \\[6pt]
&= 30 - 2 \cdot [\,4 - 6\,] \\[6pt]
&= 30 - 2 \cdot (-2) \\[6pt]
&= 30 + 4 = 34 .
\end{aligned}
$$
Im Ausdruck $4 + 3 \cdot (-2)$ kommt die Multiplikation vor dem Zusatz, und das Produkt $-2 \cdot (-2)$ ist durch die Regeln der Zeichen positiv. Die Ausführung der Subtraktion $30 - 2$ gibt zuerst das falsche Ergebnis $28 \cdot (-2) = -56$.
:::

## Teilbarkeit, ggT und kgV

:::definizione{#multipli-e-divisori titolo="Vielfache und Teiler"}
Eine natürliche Zahl $a$ ist **teilbar** für eine natürliche Zahl $b \neq 0$, wenn die Division von $a$ durch $b$ Null übrig hat. In diesem Fall wird $b$ als **teiler**von $a$ und $a$ bezeichnet,**multiple** von $b$. Die Zahl $36$ ist durch $4$ teilbar, weil $36 = 4 \cdot 9$, während sie nicht durch $5$ teilbar ist, weil $36 = 5 \cdot 7 + 1$ und der Rest $1$ ist. Die Trennwände von $36$ sind $1, 2, 3, 4, 6, 9, 12, 18, 36$, während die Vielfachen von $4$ unendlich sind.
:::

:::teorema{#criteri-divisibilita titolo="Teilbarkeitsregeln"}
Eine natürliche Zahl ist teilbar:

- durch $2$, wenn seine letzte Ziffer gleich ist, d. h. $0$, $2$, $4$, $6$ oder $8$;
- durch $3$, wenn die Summe ihrer Ziffern durch $3$ teilbar ist;
- durch $4$, wenn die Zahl, die durch die letzten beiden Ziffern gebildet wird, durch $4$ teilbar ist;
- durch $5$, wenn seine letzte Punkt $0$ oder $5$ ist;
- durch $9$, wenn die Summe ihrer Ziffern durch $9$ teilbar ist;
- durch $10$, $100$ oder $1000$, wenn sie in mindestens einem, zwei oder drei Nullen endet;
- um $11$, wenn die Differenz zwischen der Summe der Ziffern in ungeraden Positionen und der Summe der Ziffern in gleichnumerierten Positionen ein Vielfaches von $11$ einschließlich Null ist.

Die Kriterien sagen, ob eine Division null bleibt, ohne sie auszuführen. Die von $3$ und $9$ gelten, weil $10$, $100$, $1000$,... $1$ ein Vielfaches von $9$ übersteigt, also haben eine Zahl und die Summe ihrer Zahlen den gleichen Rest in der Division für $9$ und $3$. Die Zahl $5\,742$ hat die Summe der Zahlen $18$, so dass sie durch $9$ und $3$ teilbar ist. Die letzten beiden Zahlen bilden $42$, die nicht mehr als $4$ sind, so dass $5\,742$ nicht durch $4$ teilbar ist.
:::

:::definizione{#numeri-primi titolo="Primzahlen"}
Eine natürliche Zahl von $1$ ist **prim**, wenn seine Trennwände $1$ und die Zahl selbst sind; sonst wird es **Kompost** genannt. Die ersten Zahlen unter $50$ sind
$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$
Um festzustellen, ob eine Zahl $n$ zuerst ist, wird versucht, sie durch die ersten Zahlen zu teilen, deren Quadrat $n$ nicht übersteigt. Der Test hält dort an, weil, wenn $n = a \cdot b$ mit $a \leq b$, dann $a \cdot a \leq n$. Für $97$ sind $2$, $3$, $5$ und $7$, da $11^2 = 121 > 97$; keine dieser Divisionen hat Null übrig, also $97$ ist zuerst. Die Zahl $91$ besteht, weil $91 = 7 \cdot 13$.
:::

:::teorema{#scomposizione titolo="Primfaktorzerlegung"}
Jede natürliche Zahl größer als $1$ kann in genau einer Weise geschrieben werden, bis zur Reihenfolge der Faktoren, als Produkt von Primzahlen. Um die Faktorisierung zu finden, teilen Sie die Zahl durch die kleinste Primzahl, die sie teilt und wiederholen Sie mit dem Quotient bis zu $1$. Schreiben Sie wiederholte Faktoren als Potenzen, wie in $2 \cdot 2 \cdot 2 = 2^3$:
$$
360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3 \cdot 15 = 2^3 \cdot 3^2 \cdot 5 .
$$
Die Prime-Fabrikisierung wird verwendet, um die GCD und LCM zu finden, Brüche zu reduzieren und die Divisoren einer Zahl zu zählen.
:::

:::osservazione{#numero-divisori titolo="Anzahl der Teiler"}
Wenn eine Anzahl Faktoren wie $p^a \cdot q^b \cdot r^c$, wo $p$, $q$ und $r$ sind unterschiedliche Primzahlen, hat es $(a + 1) \cdot (b + 1) \cdot (c + 1)$ Divisoren. Tatsächlich wird jeder Divisor gebildet, indem er wählt, wie oft der Faktor $p$ auftritt, von Null bis $a$ Mal, indem er $a + 1$ Entscheidungen gibt und dasselbe für $q$ und $r$ tut. Da $360 = 2^3 \cdot 3^2 \cdot 5$ sind die Teiler von $360$ $4 \cdot 3 \cdot 2 = 24$.
:::

:::definizione{#mcd titolo="Größter gemeinsamer Teiler"}
Die **höchste gemeinsame Trennfläche** von zwei oder mehr Zahlen, angegeben mit $\operatorname{MCD}$, ist die größte Zahl, die sie alle teilt. Um es zu finden, faktorieren Sie die Zahlen in Primzahlen und multiplizieren Sie die * gemeinsamen*Faktoren, die jeweils auf seinen*kleinsten * Exponent angehoben. Für $90 = 2 \cdot 3^2 \cdot 5$ und $126 = 2 \cdot 3^2 \cdot 7$ sind die gemeinsamen Faktoren $2$ und $3^2$, also
$$
\operatorname{MCD}(90, 126) = 2 \cdot 3^2 = 18 .
$$
Zwei Zahlen, deren GCD $1$ ist, sind **relativ prime**, ebenso $8$ und $15$.
:::

:::definizione{#mcm titolo="Kleinstes gemeinsames Vielfaches"}
Das **least common multiple** (LCM) von zwei oder mehr Zahlen, hier mit $\operatorname{mcm}$ bezeichnet, ist die kleinste Zahl, die nicht Null ist, die ein Vielfaches von allen ist. Um es zu finden, multiplizieren Sie *alle Hauptfaktoren, die in einer der Zahlen* auftreten, jede auf ihre *größte* Exponent angehoben. Für die gleichen Zahlen erhalten wir
$$
\operatorname{mcm}(90, 126) = 2 \cdot 3^2 \cdot 5 \cdot 7 = 630 .
$$
Für zwei Zahlen gilt der Bericht $\operatorname{MCD}(a, b) \cdot \operatorname{mcm}(a, b) = a \cdot b$, der eine Kontrolle der Berechnung bietet: $18 \cdot 630 = 11\,340$ und sogar $90 \cdot 126 = 11\,340$. Die mcm der Nenner ist auch der gemeinsame Nenner, der verwendet wird, um die Brüche zu addieren.
:::

:::osservazione{#problemi-mcd-mcm titolo="Aufgaben zu ggT und kgV"}
In einem Wort Problem, die Frage zeigt an, welche der beiden Zahlen zu finden.

- **mcm** wird für Ereignisse verwendet, die sich in regulären Abständen wiederholen, wenn man fragt, wie lange sie sich wieder aufeinander abstimmen. Zwei Kuriere verbringen heute beides durch ein Büro, einer alle $6$ Tage und der andere alle $8$ Tage, dann wiederholen sie sich nach $\operatorname{mcm}(6, 8) = 24$ Tagen.
- Verwenden Sie die **GCD**, wenn verschiedene Mengen in die größtmöglichen gleichen Teile mit nichts übrig sind. Zwei Bänder mit $90$ cm und $126$ cm sind in gleiche Stücke geschnitten $\operatorname{MCD}(90, 126) = 18$ cm lang, was insgesamt $5 + 7 = 12$ Stücke ergibt.

Die mcm ist größer oder gleich jeder Zahl und die MCD kleiner oder gleich, daher werden bei dieser Kontrolle die Optionen aus dem Austausch der beiden ausgeschlossen.

::grafico{assi=0 uguale=1 linee="0,0 26,0;25.4,0.3 26,0 25.4,-0.3;0,2.5 26,2.5;25.4,2.8 26,2.5 25.4,2.2" punti="0,2.5,pieno;6,2.5,pieno;12,2.5,pieno;18,2.5,pieno;24,2.5,pieno;0,0,pieno;8,0,pieno;16,0,pieno;24,0,pieno" segmenti="24,0,24,2.5;0,0,0,2.5" etichette="-0.3,1.6,0;5.6,1.6,6;11.4,1.6,12;17.4,1.6,18;23.4,1.6,24;-0.3,-0.9,0;7.6,-0.9,8;15.4,-0.9,16;23.4,-0.9,24;-7.5,2.3,ogni 6 giorni;-7.5,-0.2,ogni 8 giorni" xmin=-8 xmax=27 ymin=-1.6 ymax=3.4 titolo="Die beiden Zusteller kommen am Tag $0$ und dann wieder am Tag $24 = \operatorname{mcm}(6, 8)$ gleichzeitig"}

:::

## Brüche

:::definizione{#frazione titolo="Bruch"}
Eine **Bruch** $\dfrac{a}{b}$ mit $b \neq 0$ bedeutet, dass ein Ganzer in $b$ gleiche Teile geteilt wurde und $a$ davon genommen werden. Der Punkt $a$ heißt Zähler und der Punkt $b$ Nenner. Der Bruch ist *propria*wenn $a < b$, und dann ist er weniger als $1$, wie $\dfrac{3}{5}$; er ist*uneignie*wenn $a > b$, wie $\dfrac{7}{4} = 1 + \dfrac{3}{4}$; er ist*offensichtlich* wenn $a$ ein Vielfaches von $b$, wie $\dfrac{12}{4} = 3$ ist und dann eine ganze Zahl darstellt. Ein Bruch ist auch das Ergebnis der Teilung von $a$ mal $b$, also $\dfrac{3}{4} = 0{,}75$.
:::

:::teorema{#frazioni-equivalenti titolo="Werterhaltung beim Erweitern und Kürzen"}
Die Multiplikation oder Division des Zählers und Nenners eines Bruchs durch dieselbe nicht Nullzahl ergibt einen **äquivalenten**-Anteil, einer mit demselben Wert, wie in $\dfrac{3}{4} = \dfrac{6}{8} = \dfrac{75}{100}$. Das funktioniert, weil wenn wir die Anzahl der Teile verdoppeln, ist jeder Teil halb so groß, und wir nehmen doppelt so viele Teile, um die gleiche Menge zu erhalten. Die Teilung des Zählers und Nenners durch ihre GCD **vereinfacht** den Bruch oder reduziert ihn auf die niedrigsten Glieder. Da $\operatorname{MCD}(36, 48) = 12$, hat es
$$
\frac{36}{48} = \frac{3 \cdot 12}{4 \cdot 12} = \frac{3}{4} .
$$

::grafico{assi=0 uguale=1 poligoni="0,1.6 3,1.6 3,2.6 0,2.6;0,0 3,0 3,1 0,1" linee="0,1.6 4,1.6 4,2.6 0,2.6 0,1.6;1,1.6 1,2.6;2,1.6 2,2.6;3,1.6 3,2.6;0,0 4,0 4,1 0,1 0,0;0.5,0 0.5,1;1,0 1,1;1.5,0 1.5,1;2,0 2,1;2.5,0 2.5,1;3,0 3,1;3.5,0 3.5,1" etichette="4.3,2.0,3 parti su 4;4.3,0.4,6 parti su 8" xmin=-0.4 xmax=7 ymin=-0.4 ymax=3 titolo="Derselbe Anteil des Rechtecks ist $\dfrac{3}{4}$ und auch $\dfrac{6}{8}$. Die beiden Brüche sind gleichwertig"}

:::

:::teorema{#confronto-frazioni titolo="Vergleich von Brüchen"}
Zwischen zwei Brüche mit dem gleichen positiven Nenner ist größer als mit dem größten Zähler, z. B. $\dfrac{5}{7} > \dfrac{3}{7}$. Sind die Nenner unterschiedlich, werden zuerst die Brüche mit positivem Nenner geschrieben, dann wird die mcm der Nenner als gemeinsamer Nenner verwendet und die Zähler verglichen. Zum Vergleich $\dfrac{5}{6}$ und $\dfrac{7}{9}$ Nenner $\operatorname{mcm}(6, 9) = 18$:
$$
\frac{5}{6} = \frac{15}{18},
\qquad
\frac{7}{9} = \frac{14}{18},
$$
$\dfrac{5}{6} > \dfrac{7}{9}$. Für positive Nenner können wir auch **Kreuzprodukte** vergleichen: $\dfrac{a}{b} > \dfrac{c}{d}$ wenn und nur wenn $a \cdot d > b \cdot c$, wie wir sehen, indem wir beide Seiten mit $b \cdot d$ multiplizieren. $5 \cdot 9 = 45$ ist im Beispiel größer als $6 \cdot 7 = 42$.
:::

:::teorema{#operazioni-frazioni titolo="Bruchrechnung"}
- Um Brüche hinzuzufügen oder zu subtrahieren, schreiben Sie sie mit dem kleinsten gemeinsamen Nenner um und fügen oder subtrahieren Sie die Zähler, wie in $\dfrac{3}{4} + \dfrac{5}{6} = \dfrac{9}{12} + \dfrac{10}{12} = \dfrac{19}{12}$.
- Um Brüche zu multiplizieren, multiplizieren Sie die Zähler zusammen und die Nenner zusammen, und stornieren zunächst gemeinsame Faktoren zwischen einem Zähler und einem Nenner, wo immer möglich, wie in $\dfrac{4}{9} \cdot \dfrac{15}{8} = \dfrac{1 \cdot 5}{3 \cdot 2} = \dfrac{5}{6}$.
- Um Brüche zu teilen, multiplizieren Sie den ersten Bruch mit dem **reziprokalen** des zweiten, erhalten durch Vertauschen seines Zählers und Nenners. Der Quotient von $\dfrac{2}{3}$ dividiert durch $\dfrac{4}{9}$ ist daher $\dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{3}{2}$.

Addition erfordert einen gemeinsamen Nenner, da nur Teile der gleichen Größe hinzugefügt werden können. Multiplikation überprüft die Divisionsregel, weil $\dfrac{3}{2} \cdot \dfrac{4}{9} = \dfrac{2}{3}$.
:::

:::attenzione
Die Summe von zwei Brüche ist *nicht*, indem die Zähler und Nenner getrennt hinzugefügt werden. Zum Beispiel, $\dfrac{1}{2} + \dfrac{1}{2} = 1$, während das Hinzufügen der Zähler und Nenner separat würde $\dfrac{2}{4} = \dfrac{1}{2}$ geben.
:::

## Bruchteil einer Zahl

:::definizione{#frazione-di-un-numero titolo="Bruchteil einer Zahl"}
Der Bruch $\dfrac{a}{b}$ einer Zahl $N$ ist das Produkt $\dfrac{a}{b} \cdot N$. In der Praxis teilen $N$ durch den Nenner, um den Wert eines Teils zu erhalten, und multiplizieren Sie das Ergebnis mit dem Zähler. $\dfrac{3}{5}$ von $350$ Euro gibt
$$
\frac{350}{5} \cdot 3 = 70 \cdot 3 = 210 \text{ Euro} .
$$
Ein richtiger Bruch einer positiven Zahl ist kleiner als die Zahl, so dass wir in einem Quiz Entscheidungen ausschließen können, die größer sind als die ursprüngliche Zahl.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1 0,1" linee="0,0 5,0 5,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1" etichette="0.3,0.4,70;1.3,0.4,70;2.3,0.4,70;3.3,0.4,70;4.3,0.4,70;1.2,1.4,210 euro;5.3,0.4,350 euro" xmin=-0.5 xmax=7.5 ymin=-0.4 ymax=2 titolo="Für $\dfrac{3}{5}$ von $350$ Euro teilt man den Gesamtbetrag in $5$ Teile zu je $70$ Euro und nimmt davon $3$"}
:::

:::teorema{#problemi-inversi titolo="Umkehraufgabe"}
Wenn der Teil bekannt ist und der gesamte Teil gesucht wird, wird die Berechnung umgekehrt durchgeführt: Der Teil wird durch den Zähler geteilt, der Wert eines Teils erhält und mit dem Nenner multipliziert. Wenn die $\dfrac{3}{8}$ einer Zahl $45$ wert ist, ist ein Teil $\dfrac{45}{3} = 15$ wert, dann ist die Zahl
$$
15 \cdot 8 = 120 .
$$
Die Teilung durch den Bruch ergibt das gleiche Ergebnis, nämlich $45 \cdot \dfrac{8}{3} = 120$.
:::

:::esempio{#frazione-del-resto titolo="Aufeinanderfolgende Bruchteile"}
Wenn ein Bruch auf das trifft, was nach einem anfänglichen Aufwand bleibt, beziehen sich die beiden Brüche auf verschiedene ganze, und wir multiplizieren die verbleibenden Brüchen. Ein Mitarbeiter gibt $\dfrac{1}{4}$ von einem Gehaltscheck auf Miete und $\dfrac{2}{3}$ von dem Rest auf andere Ausgaben aus, so dass $400$ Euro. Nach der Miete bleibt $\dfrac{3}{4}$ der Gehaltsscheck, und die anderen Ausgaben lassen $\dfrac{1}{3}$ davon, so dass der Mitarbeiter hat
$$
\frac{1}{3} \cdot \frac{3}{4} = \frac{1}{4}
$$
der Lohnabrechnung links. Da $\dfrac{1}{4}$ der Gehaltsscheck $400$ Euro beträgt, beträgt der Gehaltsscheck $1\,600$ Euro. Statt dessen würde $\dfrac{1}{4} + \dfrac{2}{3} = \dfrac{11}{12}$ hinzugerechnet werden, was einen verbleibenden Bruch von $\dfrac{1}{12}$ und einen Gehaltsscheck von $4\,800$ Euro ergibt, was falsch ist.
:::

## Dezimalzahlen und Rundungen

:::definizione{#numeri-decimali titolo="Endliche und periodische Dezimalzahlen"}
In einer Dezimalstelle stellen die Ziffern nach dem Dezimalpunkt Zehntel, Hundertstel, Tausendstel usw. dar. Die Teilung des Zählers eines Bruchs durch seinen Nenner ergibt eine Dezimalzahl von einem von zwei Typen.

- Eine Dezimalstelle **limitiert** hat eine endliche Zahl von Ziffern nach dem Komma, wie $\dfrac{3}{8} = 0{,}375$. Dies geschieht, wenn die einzig möglichen Hauptfaktoren des Nenners in den niedrigsten Zahlen $2$ und $5$ sind.
- Eine Dezimalstelle **Zeitalter** hat eine Reihe von Zahlen, die sich unendlich wiederholt, wie $\dfrac{1}{3} = 0{,}333\ldots$, die $0{,}\overline{3}$ oder $\dfrac{7}{6} = 1{,}1666\ldots = 1{,}1\overline{6}$.

Um zwei Dezimalstellen zu vergleichen, vergleichen Sie ihre ganzen Teile und dann die Ziffern nach dem Dezimalpunkt eins nach dem anderen. Zum Beispiel $0{,}7 > 0{,}69$, weil die Zehntel sind $7$ gegenüber $6$, obwohl $0{,}69$ hat mehr Zahlen.
:::

:::teorema{#frazione-generatrice titolo="Zugehöriger Bruch"}
In einer regulären Dezimalstelle wird die Gruppe der Zahlen, die sich wiederholt, **Zeit** genannt, und die Zahlen zwischen Komma und Periode bilden den Vorzeitraum: in $1{,}1\overline{6}$ beträgt der Zeitraum $6$ und der Vorzeitraum $1$. Jede periodische Dezimalstelle ist gleich einem Bruch, der als **bildende Bruch** bezeichnet wird und so geschrieben wird.

- Für den Zähler schreiben Sie die Ziffern ohne den Dezimalpunkt durch das Ende des ersten sich wiederholenden Blocks, dann subtrahieren Sie die Zahl, die durch die Ziffern vor diesem Block gebildet wird.
- Für den Nenner, schreiben Sie eine $9$ für jede Ziffer in der wiederholenden Block, gefolgt von einer $0$ für jede Zahl in der nicht wiederholenden Teil.

$$
0{,}\overline{45} = \frac{45}{99} = \frac{5}{11},
\qquad
2{,}1\overline{6} = \frac{216 - 21}{90} = \frac{195}{90} = \frac{13}{6} .
$$
Die Regel gilt, weil, wenn $x = 0{,}\overline{45}$, dann $100\,x = 45{,}\overline{45}$; Abziehen $x$ Dezimalstellen werden, dann $99\,x = 45$.
:::

:::osservazione{#arrotondamento titolo="Runden und Abschneiden"}
Bei **runden** wird eine Zahl auf eine bestimmte Zahl als nächste Zahl betrachtet. Wenn es sich um $0$, $1$, $2$, $3$ oder $4$ handelt, bleibt die erhaltene Zahl gleich; wenn es sich um $5$, $6$, $7$, $8$ oder $9$ handelt, erhöht sich die erhaltene Zahl um $1$. Die nachfolgenden Zahlen werden gestrichen. Auf Zehntel gerundet, wird $3{,}47$ zu $3{,}5$, weil die Zahl der Cents $7$; auf Cent gerundet wird, $12{,}834$ wird $12{,}83$. **Tropf** entfernt die nachfolgenden Zahlen, ohne die letzte gespeicherte Zahl zu ändern, so dass $3{,}47$ auf die Zehntel gekürzt wird $3{,}4$. Die Rundung gibt den nächsten Wert unter denen mit der erforderlichen Zahl an Zahlen.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.25 0,0.25;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.2 5,0.2;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.25 10,0.25" punti="7,0,pieno" segmenti="7,0.6,10,0.6;0,1.2,7,1.2" etichette="-0.6,-0.8,3,40;4.4,-0.8,3,45;9.4,-0.8,3,50;6.5,-0.8,3,47;7.9,0.8,0,03;2.9,1.4,0,07" xmin=-1 xmax=11 ymin=-1.3 ymax=2 titolo="Die Zahl $3{,}47$ hat den Abstand $0{,}03$ von $3{,}5$ und $0{,}07$ von $3{,}4$. Auf Zehntel gerundet ergibt sich $3{,}5$"}

:::

## Potenzen und wissenschaftliche Schreibweise

:::definizione{#potenze titolo="Potenz"}
Die **Potenz** $a^n$ mit $n$ natürlichen Zahlen über $1$, ist das Produkt von $n$ Faktoren gleich $a$. Der Punkt $a$ heißt **base** und der Punkt $n$ ist exponentiell; sie steht außerdem $a^1 = a$. Zum Beispiel $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ und $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$. Bei der Zeichenregel ist eine negative Grundleistung positiv, wenn der Exponent gleich und negativ ist, wenn er ungerade ist, also $(-2)^4 = 16$ und $(-2)^3 = -8$. Die Potenz $10^n$ wird mit der Zahl $1$, gefolgt von $n$ Nullen, zum Beispiel $10^6 = 1\,000\,000$.
:::

:::teorema{#proprieta-potenze titolo="Potenzgesetze"}
Für Nicht-Null $a$ und $b$ und Exponenten $m$ und $n$ gelten folgende Identitäten:
$$
a^m \cdot a^n = a^{m+n},
\qquad
\frac{a^m}{a^n} = a^{m-n},
\qquad
(a^m)^n = a^{m \cdot n},
\qquad
a^n \cdot b^n = (a \cdot b)^n .
$$
Die Eigenschaften folgen der Definition, indem sie Faktoren zählen; z.B. ist $2^3 \cdot 2^2$ das Produkt von $3 + 2 = 5$ Faktoren gleich $2$. Sie ermöglichen es, einen Ausdruck ohne die Produkte zu berechnen, nachdem sie die Grundlagen als Potenzen der gleichen Zahl geschrieben haben:
$$
\frac{4^3 \cdot 2^5}{8^3} = \frac{2^6 \cdot 2^5}{2^9} = 2^{6 + 5 - 9} = 2^2 = 4 .
$$
:::

:::definizione{#esponente-negativo titolo="Exponent null und negative Exponenten"}
Für $a \neq 0$ und eine natürliche Zahl $n$, definieren
$$
a^0 = 1,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Die beiden Definitionen werden so gewählt, dass die Quotientregel für jedes Exponentenpaar gilt. Zum Beispiel, $\dfrac{a^3}{a^3} = 1$, und die Regel gibt $\dfrac{a^3}{a^3} = a^0$, also $a^0 = 1$. Um eine Potenz mit einem negativen Exponenten zu bewerten, nehmen Sie die gegenseitige der Basis, geben $2^{-3} = \dfrac{1}{8}$ und $\left(\dfrac{3}{5}\right)^{-2} = \left(\dfrac{5}{3}\right)^2 = \dfrac{25}{9}$. Mit den Potenzen von $10$ mit negativem Exponenten werden kleine Zahlen wie $10^{-3} = \dfrac{1}{1000} = 0{,}001$ geschrieben.

::grafico{f="2^x" punti="-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;3,8,pieno" xmin=-3 xmax=4 ymin=0 ymax=18 etichette="-2.9,2.2,2⁻² = 0,25;-2.9,4.2,2⁻¹ = 0,5;1.6,10.5,2³ = 8" titolo="Der Graph von $2^x$ liegt stets über der $x$-Achse. Es gilt $2^0 = 1$ und $2^{-n} = \dfrac{1}{2^n}$ bleibt positiv, wird aber immer kleiner"}
:::

:::attenzione
- Im Ausdruck $-3^2$ gilt der Exponent nur für $3$, also $-3^2 = -9$, während $(-3)^2 = 9$.
- Die Potenz einer Summe ist im Allgemeinen *nicht* die Summe der Potenzen. Beispielsweise gilt $(2 + 3)^2 = 25$, aber $2^2 + 3^2 = 13$.
- Die Summe von zwei Potenzen mit derselben Basis ist *nicht*, wenn man die Exponenten addiert: $2^3 + 2^3 = 2 \cdot 2^3 = 2^4 = 16$, während $2^6 = 64$.
- Ein negativer Exponent macht *nicht* das Ergebnis negativ: $2^{-3} = \dfrac{1}{8}$ ist positiv.
:::

:::definizione{#notazione-scientifica titolo="Wissenschaftliche Schreibweise"}
Eine positive Zahl wird in **wissenschaftliche Notation** geschrieben, wenn sie die Form $a \cdot 10^n$ hat, wobei $1 \leq a < 10$ und $n$ eine ganze Zahl ist. Diese Notation wird verwendet, um sehr große oder sehr kleine Zahlen zu schreiben und zu vergleichen:
$$
45\,000\,000 = 4{,}5 \cdot 10^7,
\qquad
0{,}000\,32 = 3{,}2 \cdot 10^{-4} .
$$
Der Exponent ist die Anzahl der Stellen, von denen das Komma bewegt wird, um $a$; es ist positiv, wenn das Komma nach links bewegt, wie bei den großen Zahlen, und negativ, wenn Sie nach rechts, wie bei den Zahlen unter $1$. Die Werte für die Produkte und die Quotienten werden getrennt berechnet mit den Zahlen $a$ und den Potenzsmerkmalen $10$, dann wird das Ergebnis in der Form mit $1 \leq a < 10$ angegeben:
$$
(3 \cdot 10^5) \cdot (4 \cdot 10^{-2}) = 12 \cdot 10^3 = 1{,}2 \cdot 10^4 .
$$
:::

:::osservazione{#ordine-di-grandezza titolo="Größenordnung"}
Die **Größenordnung** einer Zahl ist die Potenz von $10$, die sie ungefährt. Sobald die Zahl als $a \cdot 10^n$ geschrieben ist, weist eine gemeinsame Lehrbuchkonvention die Größenordnung $10^n$ bei $a < 5$ und $10^{n+1}$ bei $a \geq 5$ zu. Zum Beispiel hat $2{,}5 \cdot 10^{-4}$ Größe $10^{-4}$, während $7{,}8 \cdot 10^5$ Größe $10^6$ Größe. Einige Texte verwenden als Schwelle $\sqrt{10} \approx 3{,}16$ anstelle von $5$, so dass $a$ zwischen $3{,}16$ und $5$ unterschiedliche Ergebnisse erzielt werden. Die Größenordnung hilft, ein Ergebnis zu schätzen und Entscheidungen zu beseitigen, die sich von ihm durch einen Faktor von $10$ oder $100$ unterscheiden.
:::

## Quadrat- und Kubikwurzeln

:::definizione{#radici titolo="Quadratwurzel und Kubikwurzel"}
Die **Quadratwurzel** einer Zahl $a \geq 0$ ist die Zahl $\sqrt{a} \geq 0$, die auf das Quadrat erhöht gibt $a$; z.B. $\sqrt{49} = 7$, weil $7^2 = 49$. Die Zahl $a$ unter dem Wurzelzeichen wird als Wurzel bezeichnet. Die Quadratwurzel einer negativen Zahl ist nicht definiert, da jedes Quadrat größer oder gleich Null ist. Die **Kubikwurzel** $\sqrt[3]{a}$ ist die Zahl, die auf den Würfel steigern gibt $a$, und ist für jede $a$: $\sqrt[3]{64} = 4$ und $\sqrt[3]{-8} = -2$ definiert, weil $(-2)^3 = -8$. Die Quadrate $1, 4, 9, \ldots, 196, 225$ der Zahlen $1$ bis $15$ und $1, 8, 27, 64, 125, 216, 343, 512, 729, 1000$ der Würfel $1$ bis $10$ ermöglichen es, viele Wurzeln im Kopf zu berechnen. Die Zahl $\sqrt{2} = 1{,}4142\ldots$ hat unendliche nicht-periodische Dezimalstellen, also ist es nicht rational.
:::

:::teorema{#proprieta-radici titolo="Wurzelgesetze"}
Für $a \geq 0$ und $b > 0$ gelten folgende Identitäten:
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b},
\qquad
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} .
$$
Sie halten, weil die beiden Seiten nicht negative Zahlen mit dem gleichen Quadrat sind. Sie dienen **Vereinfachen** eine Wurzel, indem sie die perfekten Quadrate heraustragen:
$$
\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2},
\qquad
\sqrt{0{,}0009} = \sqrt{\frac{9}{10\,000}} = \frac{3}{100} = 0{,}03 .
$$
Radikale mit demselben Radikand können durch Hinzufügen ihrer Koeffizienten hinzugefügt werden, also $\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$. Um ein Radikal aus dem Nenner zu entfernen, multiplizieren Sie den Zähler und Nenner mit diesem Radikal, wie in $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.
:::

:::attenzione
Die Quadratwurzel einer Summe ist *nicht* die Summe der Quadratwurzeln. Zum Beispiel $\sqrt{9 + 16} = \sqrt{25} = 5$, während $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::esempio{#stima-radici titolo="Eine Quadratwurzel abschätzen"}
Wenn die Wurzel nicht ein perfektes Quadrat ist, platziert die Wurzel zwischen zwei aufeinanderfolgenden Ganzen mit den perfekten Quadraten in der Nähe. Da $9 < 12 < 16$, es ist $3 < \sqrt{12} < 4$. Da außerdem $3{,}5^2 = 12{,}25$ größer als $12$, hat es auch $\sqrt{12} < 3{,}5$; der Wert $\sqrt{12} \approx 3{,}46$.

::grafico{f="sqrt(x)" punti="4,2,pieno;9,3,pieno;16,4,pieno;12,3.4641,pieno" segmenti="12,0,12,3.4641;0,3.4641,12,3.4641;9,0,9,3;16,0,16,4" xmin=-2 xmax=18 ymin=-1 ymax=5 titolo="Wegen $\sqrt{9} = 3$ und $\sqrt{16} = 4$ liegt der Wert $\sqrt{12} \approx 3{,}46$ zwischen $3$ und $4$"}

:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Schnelle Ergebniskontrolle"}
In den Berechnungsquizs entstehen die falschen Optionen in der Regel aus typischen Fehlern, und einige Kontrollen ermöglichen es, sie zu erkennen, ohne das gesamte Konto zu führen.

- **Schätzung**: Die Zahlen kreisen und mental berechnen. Beispielsweise ist $\dfrac{4{,}02 \cdot 59{,}7}{0{,}298}$ ca. $\dfrac{4 \cdot 60}{0{,}3} = 800$ wert, so dass die Optionen, die sich von $800$ für einen Faktor $10$ unterscheiden, verworfen werden.
- **Letzte Ziffer**: Die letzte Ziffer eines Produkts hängt nur von den letzten Ziffern seiner Faktoren ab. Das Produkt $37 \cdot 48$ endet in $6$ weil $7 \cdot 8 = 56$, so dass der Wahl $1\,774$, $1\,776$ und $1\,778$, die richtige ist $1\,776$.
- **Zeichen und Reihenfolge**: Das Produkt aus drei negativen Zahlen ist negativ, ein Teil einer positiven Zahl ist kleiner als die Zahl, mcm ist nicht kleiner als die Zahlen und MCD nicht größer.

Die Prüfung der Divisibilität bietet noch eine weitere Prüfung. Das Produkt $27 \cdot 43$ ist ein Vielfaches von $9$, also muss auch die Summe der Ziffern des Ergebnisses $1\,161$ sein, und tatsächlich ist die Summe $9$.
:::

:::osservazione{#frazioni-e-decimali-noti titolo="Wichtige Brüche und Dezimalzahlen erkennen"}
Einige Brüche erscheinen ständig in Quizen, und die Bestimmung ihres Dezimalwerts ermöglicht es, sie zu vergleichen und im Kopf zu addieren:
$$
\frac{1}{2} = 0{,}5,
\qquad
\frac{1}{4} = 0{,}25,
\qquad
\frac{1}{5} = 0{,}2,
\qquad
\frac{1}{8} = 0{,}125,
\qquad
\frac{1}{3} = 0{,}\overline{3},
\qquad
\frac{1}{6} = 0{,}1\overline{6},
\qquad
\frac{1}{9} = 0{,}\overline{1} .
$$
Zum Vergleich $\dfrac{5}{8}$ und $\dfrac{2}{3}$ Es genügt zu beachten, dass $\dfrac{5}{8} = 0{,}625$ und $\dfrac{2}{3} = 0{,}\overline{6}$, also $\dfrac{2}{3}$ ist größer.
:::
