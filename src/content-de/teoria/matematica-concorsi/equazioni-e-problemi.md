---
titolo: "Gleichungen und Sachaufgaben"
sommario: "Mit Termen rechnen, lineare und quadratische Gleichungen, Systeme aus zwei Gleichungen und lineare Ungleichungen lösen. Wir übersetzen Textaufgaben zu Zahlen, Alter, Erbschaften, Münzen und Preisen in Gleichungen."
---

## Terme mit Variablen

:::definizione{#espressione-letterale titolo="Term mit Variablen"}
Ein **Term mit Variablen** ist ein Ausdruck, in dem für bestimmte Zahlen Buchstaben stehen. Jeder Buchstabe steht für eine beliebige Zahl. Setzt man für die Buchstaben Zahlen ein, erhält man den **Wert des Terms**. Für $a = 4$ und $b = -1$ hat der Term $3a + 2b$ den Wert
$$
3 \cdot 4 + 2 \cdot (-1) = 12 - 2 = 10 .
$$
Die wörtlichen Ausdrücke dienen dazu, eine Berechnung in einer einzigen Formel zu schreiben, die sich mit verschiedenen Zahlen wiederholt. Die Kosten für $n$ Tickets von $8$ Euro mit $2$ Euro Festgebühr beträgt $8n + 2$ Euro und für $n = 5$ Euro ist $42$ Euro.
:::

:::definizione{#monomi titolo="Monome und gleichartige Monome"}
Ein **Monom** ist das Produkt einer Zahl, so genannter Koeffizienten, und von Buchstaben mit natürlichen Exponent. In $-5a^2b$ beträgt der Koeffizient $-5$ und der variable Teil $a^2b$. Zwei Monomiale sind **ähnliche Glieder**, wenn sie den gleichen variablen Teil haben.

- Um ähnliche Glieder hinzuzufügen, halten Sie den gleichen variablen Teil und fügen Sie die Koeffizienten hinzu, wie in $3x^2 + 5x^2 = 8x^2$. Die Monomiale $3x^2$ und $5x$ sind anders als die Glieder, so dass ihre Summe bleibt $3x^2 + 5x$.
- Um zwei Monomiale zu multiplizieren, multiplizieren Sie ihre Koeffizienten und fügen Sie die Exponenten jeder Variable hinzu, wie in $(2a^2b) \cdot (3ab^3) = 6a^3b^4$.

Die Exponentenregel folgt aus der Definition einer Macht, weil $a^2 \cdot a = a \cdot a \cdot a = a^3$.
:::

:::definizione{#polinomi titolo="Polynome und ihr Produkt"}
Ein **Polynom** ist eine Summe von Monomen, wie $2x^2 - 3x + 1$. Um es zu vereinfachen, werden ähnliche Monome hinzugefügt, und die Operation wird als Reduzierung der ähnlichen Glieder bezeichnet. Das Produkt zweier Polynome wird mit **Vertriebsrecht** berechnet, wobei jede Bezeichnung des ersten mit jedem Ende der zweiten multipliziert wird:
$$
\begin{aligned}
(x + 3)(2x - 1) &= 2x^2 - x + 6x - 3 \\[6pt]
&= 2x^2 + 5x - 3 .
\end{aligned}
$$
Ein Minuszeichen vor einem Ausdruck kehrt das Vorzeichen jedes Terms um, also $5x - (2x - 4) = 5x - 2x + 4 = 3x + 4$. Diese Berechnungen helfen uns, eine Gleichung in ihrer einfachsten Form zu setzen, bevor sie gelöst wird.
:::

:::attenzione
Das Minuszeichen vor $x - 3$ ändert die Zeichen von *beiden* Termen, also $7 - (x - 3) = 10 - x$. Nur das Vorzeichen des ersten Glieds zu ändern, gibt $7 - x - 3 = 4 - x$ einen anderen Ausdruck. Tatsächlich ist bei $x = 1$ der erste Ausdruck gleich $9$ und der zweite gleich $3$.
:::

## Binomische Formeln

:::teorema{#prodotti-notevoli titolo="Binomische Formeln"}
Für alle zwei Zahlen $a$ und $b$ halten sich die folgenden Identitäten
$$
\begin{aligned}
(a + b)^2 &= a^2 + 2ab + b^2 , \\[6pt]
(a - b)^2 &= a^2 - 2ab + b^2 , \\[6pt]
(a + b)(a - b) &= a^2 - b^2 .
\end{aligned}
$$
Sie folgen, indem sie jedes Produkt mit der Vertriebseigenschaft erweitern. Zum Beispiel $(a + b)(a + b) = a^2 + ab + ba + b^2$, und die beiden Glieder $ab$ und $ba$ bilden die **doppeltes Produkt** $2ab$. Die Formeln verkürzen algebraische Berechnungen und können auch die mentale Arithmetik vereinfachen:
$$
103^2 = (100 + 3)^2 = 10\,000 + 600 + 9 = 10\,609 ,
$$
$$
51 \cdot 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499 .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="1.25,1.35,a²;3.75,3.85,b²;3.7,1.35,ab;1.2,3.85,ab;1.4,-0.55,a;3.9,-0.55,b;-0.6,1.35,a;-0.6,3.85,b" xmin=-1 xmax=6 ymin=-1 ymax=6 titolo="Das Quadrat der Seitenlänge $a + b$ besteht aus den Quadraten $a^2$ und $b^2$ sowie zwei Rechtecken mit je dem Flächeninhalt $ab$. Somit gilt $(a + b)^2 = a^2 + 2ab + b^2$. Für $a = 3$ und $b = 2$ ergeben sich die Teilflächen $9$, $4$, $6$ und $6$ mit der Summe $25 = 5^2$"}

:::

:::attenzione
Das Quadrat einer Summe ist im Allgemeinen *nicht* die Summe der Quadrate. Für $a = 3$ und $b = 2$ gilt $(3 + 2)^2 = 25$, aber $3^2 + 2^2 = 13$. Die Differenz $12$ ist das doppelte Produkt $2 \cdot 3 \cdot 2$. In Tests findet sich wegen dieses häufigen Fehlers oft die Antwort $a^2 + b^2$.
:::

:::osservazione{#scomposizione titolo="Ausklammern und Zerlegen"}
Lesen Sie von rechts nach links, diese Formeln lassen uns ein Polynom als Produkt schreiben, oder **Faktor** es.

- **Die Entwicklung eines gemeinsamen Faktors** nimmt den Faktor an, der von jedem Glied außerhalb der Klammern geteilt wird, wie in $4x^2 + 6x = 2x\,(2x + 3)$.
- Die Differenz von zwei Quadraten ist das Produkt der Summe und der Differenz ihrer Basen, wie in $x^2 - 9 = (x + 3)(x - 3)$.
- Ein Trinom bestehend aus zwei Quadraten und doppelt so viel wie das Produkt ihrer Basen ist das Quadrat eines Binomial, wie in $x^2 - 10x + 25 = (x - 5)^2$.

Factoring hilft, quadratische Gleichungen mit einem fehlenden Glied zu lösen und rationale Ausdrücke zu vereinfachen. Zum Beispiel, für $x \neq 3$ ist es $\dfrac{x^2 - 9}{x - 3} = x + 3$.
:::

## Lineare Gleichungen

:::definizione{#equazione titolo="Gleichung und Lösung"}
Eine**Gleichung** ist eine Gleichheit zwischen zwei Ausdrücken, die eine unbekannte Zahl enthalten, sagte **Unbekannte** und in der Regel mit $x$. Eine **Lösung** ist ein Wert der Unwissenheit, die die Gleichheit wahr macht, und die Gleichung zu lösen bedeutet, alle Lösungen zu finden. Die Zahl $4$ ist eine Lösung von $2x + 3 = 11$, weil $2 \cdot 4 + 3 = 11$, während $3$ nicht, weil $2 \cdot 3 + 3 = 9$. Ersetzen Sie einen Wert und überprüfen Sie die Gleichheit wird als Überprüfung, und es ist auch eine Möglichkeit, zwischen den Optionen eines Quiz zu wählen.
:::

:::teorema{#principi-di-equivalenza titolo="Äquivalenzprinzipien"}
Zwei Gleichungen sind **äquivalent**, wenn sie die gleichen Lösungen haben. Die folgenden beiden Operationen verwandeln eine Gleichung in eine gleichwertige.

- Zuerst fügen Sie beide Seiten dieselbe Zahl oder denselben Ausdruck hinzu oder subtrahieren Sie ihn von beiden Seiten. Daraus folgt, daß ein Glied möglich ist **Transport** von einem Mitglied zum anderen, indem es das Zeichen ändert.
- Zweitens multiplizieren oder teilen Sie beide Seiten mit der gleichen Zahl, die nicht Null ist.

Die Grundsätze gelten, weil zwei gleiche Mengen gleich bleiben, wenn auf beiden die gleiche Aufgabe ausgeführt wird. Um $5x - 7 = 2x + 8$ werden die Glieder mit $x$ zur linken Seite und die Zahlen pro Sekunde transportiert, erhalten Sie $3x = 15$ und, geteilt durch $3$, befindet sich $x = 5$.

::grafico{f="5*x-7;2*x+8" punti="5,18,pieno" segmenti="5,0,5,18" xmin=-1 xmax=8 ymin=-10 ymax=40 legenda="y = 5x - 7;y = 2x + 8" titolo="Beide Seiten von $5x - 7 = 2x + 8$ sind am Schnittpunkt der Geraden gleich, also für $x = 5$. Dort haben beide den Wert $18$"}

:::

:::teorema{#equazione-primo-grado titolo="Eine lineare Gleichung lösen"}
Eine lineare Gleichung enthält die Unbekannte nur mit exponentiellem $1$. Um diese zu lösen, werden Nenner durch Multiplikation jeder Bezeichnung mit ihrem gemeinsamen Minimum mehrfach, entwickeln Produkte, tragen die Glieder mit $x$ in einem Mitglied und Zahlen in das andere, und schließlich verringern sie die ähnlichen Glieder. Es ist so, dass es in Form $a\,x = b$ kommt, und die Fälle sind drei.

- Wenn $a \neq 0$, die Gleichung hat eine **unique Lösung**, $x = \dfrac{b}{a}$.
- Wenn $a = 0$ und $b \neq 0$, die Gleichung hat **keine Lösung**, weil $0 \cdot x = b$ falsch für jeden Wert von $x$ ist. $2x + 1 = 2x + 5$ reduziert sich zum Beispiel auf $0 \cdot x = 4$.
- Wenn $a = 0$ und $b = 0$, die Gleichung ist eine **Identität** und jede Zahl ist eine Lösung. $2\,(x + 1) = 2x + 2$ reduziert sich zum Beispiel auf $0 \cdot x = 0$.

::grafico{f="2*x+1;2*x+5" xmin=-4 xmax=4 ymin=-8 ymax=12 legenda="y = 2x + 1;y = 2x + 5" titolo="Die beiden Seiten von $2x + 1 = 2x + 5$ stellen parallele Geraden ohne gemeinsamen Punkt dar. Die Gleichung hat daher keine Lösung"}
:::

:::esempio{titolo="Gleichung mit Nennern"}
Zu lösen
$$
\frac{x}{2} + \frac{x + 1}{3} = 7
$$
jeden Term mit $6$ multiplizieren, das am wenigsten verbreitete Vielfache von $2$ und $3$, um
$$
\begin{aligned}
3x + 2\,(x + 1) &= 42 \\[6pt]
5x + 2 &= 42 \\[6pt]
5x &= 40 \\[6pt]
x &= 8 .
\end{aligned}
$$
Die Überprüfung ergibt $\dfrac{8}{2} + \dfrac{9}{3} = 4 + 3 = 7$, also ist die Lösung korrekt. Die rechte Seite $7$ wird auch $42$, weil jedes Glied mit $6$ multipliziert wird, einschließlich der Glieder ohne einen schriftlichen Nenner.
:::

## Vom Text zur Gleichung

:::osservazione{#impostare-un-problema titolo="Eine Sachaufgabe ansetzen"}
Ein Wortproblem mit einem Unbekannten kann in vier Schritten gelöst werden.

1. $x$ stellt die gesuchte Menge dar oder eine Menge, aus der sie direkt gefunden werden kann.
2. Schreiben Sie die anderen Mengen in das Problem in Bezug auf $x$.
3. Schreiben Sie eine Gleichung für die Aussage, die die Mengen bezieht.
4. Man löst die Gleichung und kontrolliert, ob das Ergebnis im Kontext akzeptabel ist; zum Beispiel ist eine ganze Anzahl von Personen oder Münzen nicht negativ, und auch ein Alter kann nicht negativ sein. Wenn der Text eine sehr positive Menge erfordert, wird auch Null ausgeschlossen.

Wenn zum Beispiel eine Zahl plus dreimal diese Zahl $48$ entspricht, schreiben Sie $x + 3x = 48$, also $4x = 48$ und $x = 12$.
:::

:::esempio{#traduzione-del-testo titolo="Häufige Formulierungen in Terme übersetzen"}
Die folgenden Sätze treten häufig in Wortproblemen auf.

- Das Doppelte, das Dreifache und die Hälfte einer Zahl sind $2x$, $3x$ und $\dfrac{x}{2}$; eine erhöhte Zahl von $5$ ist $x + 5$.
- Die Aussage "$a$ übersteigt $b$ durch $7$" wird $a = b + 7$, und "$a$ ist dreimal $b$" wird $a = 3b$.
- Drei aufeinanderfolgende natürliche Zahlen sind $x$, $x + 1$ und $x + 2$; zwei aufeinanderfolgende gleiche Zahlen sind $2n$ und $2n + 2$, zwei aufeinanderfolgende ungerade sind $2n + 1$ und $2n + 3$.

Wenn die Summe von drei aufeinanderfolgenden Ganzzahlen $72$ ist, haben wir $x + (x + 1) + (x + 2) = 72$ oder $3x + 3 = 72$, also $x = 23$ und die Ganzzahlen $23$, $24$ und $25$.
:::

:::esempio{#problemi-sulle-eta titolo="Altersaufgaben"}
Nach $n$ Jahren hat sich das Alter jeder Person um $n$ erhöht, so dass der Unterschied zwischen dem Alter von zwei Personen gleich bleibt. Ein Vater ist $40$ Jahre alt und sein Sohn $10$. Wie viele Jahre es sein wird, bevor der Vater doppelt so alt ist wie sein Sohn, lass $x$ die Zahl der Jahre sein und schreibe
$$
40 + x = 2\,(10 + x)
\iff
40 + x = 20 + 2x
\iff
x = 20 .
$$
In $20$ Jahren wird der Vater $60$ und der Sohn $30$ sein, und der Altersunterschied wird immer noch $30$ Jahre betragen. Für eine Frage über die Vergangenheit fragen "wie viele Jahre", subtrahieren $x$ von beiden Altersgruppen.
:::

:::esempio{#problemi-di-ripartizione titolo="Erbschaften und Aufteilungen"}
Drei Brüder teilen ein Erbe von $72\,000$ Euro. Der erste erhält doppelt so viel wie der zweite und der dritte erhält $8000$ Euro mehr als der zweite. Die zweite ist mit $x$ angegeben, da die anderen sich von ihr aus ausdrücken, und die Gleichung ist:
$$
2x + x + (x + 8000) = 72\,000
\iff
4x = 64\,000
\iff
x = 16\,000 .
$$
Die Aktien sind $32\,000$, $16\,000$ und $24\,000$ Euro, und ihre Summe ist $72\,000$. Wenn die Aktien als Brüche der Summe angegeben werden, verwenden Sie die Summe als das Unbekannte. Wenn der erste Geschwister $\dfrac{1}{3}$ des Erbes erhält, erhält der zweite $\dfrac{1}{4}$ und der dritte die restlichen $25\,000$ Euro, der dritte Geschwisteranteil des Gesamtes $1 - \dfrac{1}{3} - \dfrac{1}{4} = \dfrac{5}{12}$, also beträgt der Gesamtbetrag $25\,000 \cdot \dfrac{12}{5} = 60\,000$ Euro.
:::

:::esempio{#problemi-con-le-monete titolo="Münzen und Stückpreise"}
Eine Sparschweinbank enthält $30$ Münzen in $1$-Euro- und $2$-Euro-Münzen im Wert von $42$ Euro. Wenn $x$ die Zahl der $2$-Euro-Münzen ist, ist die Zahl der $1$-Euro-Münzen $30 - x$. Der Wert jeder Gruppe ist die Anzahl der Münzen, die mal der Wert pro Münze sind, also
$$
2x + 1 \cdot (30 - x) = 42
\iff
x + 30 = 42
\iff
x = 12 .
$$
Die Münzen von $2$ Euro $12$ und die $1$ Euro $18$; $24 + 18 = 42$. Das gleiche Schema gilt für Fahrkarten zu unterschiedlichen Preisen und für Waren, die zu unterschiedlichen Stückpreisen verkauft werden.
:::

## Systeme aus zwei linearen Gleichungen

:::definizione{#sistema-lineare titolo="System aus zwei Gleichungen mit zwei Unbekannten"}
Wenn ein Problem zwei unbekannte Mengen hat und zwei Informationen gibt, schreiben Sie ein **System**, ein Paar Gleichungen, die gleichzeitig halten müssen:
$$
\begin{cases}
x + y = 10 \\
x - y = 2
\end{cases}
$$
Eine **Lösung**des Systems ist ein Paar von $(x, y)$ Zahlen, die*beide* Gleichungen erfüllen. Hier ist die Lösung $x = 6$, $y = 4$, weil $6 + 4 = 10$ und $6 - 4 = 2$. Das Paar $x = 7$, $y = 3$ erfüllt die erste Gleichung, aber nicht die zweite, so dass es keine Lösung ist. In der Koordinatenebene stellt jede lineare Gleichung in $x$ und $y$ eine Gerade dar, und die Lösung dieses Systems ist der Punkt, an dem die Linien aufeinandertreffen.

::grafico{f="10-x;x-2" punti="6,4,pieno" segmenti="6,0,6,4;0,4,6,4" xmin=-2 xmax=12 ymin=-4 ymax=12 legenda="x + y = 10;x - y = 2" titolo="Die Geraden $x + y = 10$ und $x - y = 2$ schneiden sich im Punkt $(6, 4)$. Er ist die Lösung des Gleichungssystems"}

:::

:::teorema{#metodo-di-sostituzione titolo="Substitutionsverfahren"}
Lösen Sie eine Gleichung für eine unbekannte und ersetzen Sie die resultierende Expression in die andere Gleichung, so dass eine Gleichung in einer unbekannten. Im System
$$
\begin{cases}
y = 2x - 1 \\
3x + y = 14
\end{cases}
$$
Die erste Gleichung gibt bereits $y$. Die Substitution der zweiten ergibt $3x + 2x - 1 = 14$, das heißt $5x = 15$, also $x = 3$ und $y = 2 \cdot 3 - 1 = 5$. Die Methode funktioniert, weil die erste Gleichung besagt, dass $y$ und $2x - 1$ die gleiche Zahl sind und sich dadurch gegenseitig ersetzen können. Dies ist die schnellste Methode, wenn ein Unbekannter einen Koeffizienten $1$ hat.
:::

:::teorema{#metodo-di-riduzione titolo="Additionsverfahren"}
Die entsprechenden Seiten der Gleichungen hinzufügen oder subtrahieren, wobei sie bei Bedarf zunächst mit geeigneten Zahlen multipliziert werden, so dass ein Unbekannter gleiche oder entgegengesetzte Koeffizienten hat. Im System
$$
\begin{cases}
2x + 3y = 13 \\
2x - y = 1
\end{cases}
$$
Die Koeffizienten von $x$ sind gleich, so dass die Subtraktion der zweiten Gleichung von der ersten ergibt $4y = 12$, oder $y = 3$. Die Substitution in $2x - y = 1$ ergibt $2x = 4$ oder $x = 2$. Die Methode funktioniert, weil die gleiche Menge zu gleichen Mengen gleich ergibt.
:::

:::osservazione{#sistemi-impossibili titolo="Unlösbare Systeme und Systeme mit unendlich vielen Lösungen"}
Wenn die Elimination beide Unbekannten absagt, gibt es zwei Möglichkeiten.

- Eine falsche Aussage wie $0 = 2$ bedeutet, dass das System **inkonsistent** ist. In dem System, das durch $x + y = 3$ und $2x + 2y = 10$ gebildet wird, ergibt die Teilung der zweiten Gleichung durch $2$ $x + y = 5$, was der ersten widerspricht. Die beiden Linien sind parallel und haben keinen gemeinsamen Punkt.
- Eine Aussage, die immer wahr ist, wie $0 = 0$, bedeutet, dass das System **abhängig ist** und unendlich viele Lösungen hat. In dem System, das aus $x + y = 3$ und $2x + 2y = 6$ gebildet wird, ist die zweite Gleichung die erste multipliziert mit $2$, und die beiden Linien stimmen überein.

::grafico{f="3-x;5-x" xmin=-1 xmax=7 ymin=-3 ymax=7 legenda="x + y = 3;x + y = 5" titolo="Die Geraden $x + y = 3$ und $x + y = 5$ sind parallel. Das System aus beiden Gleichungen ist daher unlösbar"}

:::

:::esempio{#problemi-con-due-incognite titolo="Aufgaben mit zwei Unbekannten"}
Eines Abends verkauft ein Theater $40$ Tickets, einige zum vollen Preis von $12$ Euro und einige zum reduzierten Preis von $8$ Euro, die $412$ Euro. Wenn $x$ die Anzahl der Vollpreis-Tickets ist und $y$ die Anzahl der ermäßigten Tickets, die Anzahl der Tickets und die Gesamteinnahmen geben das System
$$
\begin{cases}
x + y = 40 \\
12x + 8y = 412
\end{cases}
$$
Die Multiplikation der ersten Gleichung mit $8$ ergibt $8x + 8y = 320$, und von der zweiten wird $4x = 92$, d.h. $x = 23$, abgezogen. Die Karten sind also $23$ und die reduzierten $17$; tatsächlich $12 \cdot 23 + 8 \cdot 17 = 276 + 136 = 412$. Das gleiche Problem löst sich auch mit nur einer Unwissenheit, indem man $40 - x$ anstelle von $y$ schreibt, wie im Münzproblem.
:::

## Quadratische Gleichungen

:::definizione{#equazione-secondo-grado titolo="Quadratische Gleichung"}
Eine Gleichung von **zweiter Grad** Sie können schreiben in Form
$$
a x^2 + b x + c = 0 , \qquad a \neq 0 .
$$
Der Punkt $\Delta = b^2 - 4ac$ heißt **Diskriminierend** und von seinem Zeichen hängt die Anzahl der Lösungen ab. Für $x^2 - 5x + 6 = 0$ ist es $a = 1$, $b = -5$, $c = 6$ und $\Delta = 25 - 24 = 1$. Zum Lesen der Koeffizienten werden zunächst alle Bedingungen an das erste Mitglied gegeben; zum Beispiel wird $x^2 = 3x + 4$ $x^2 - 3x - 4 = 0$, mit $b = -3$ und $c = -4$.
:::

:::teorema{#formula-risolutiva titolo="Lösungsformel"}
Die wahren Wurzeln von $a x^2 + b x + c = 0$, wenn sie existieren, sind
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$

- Wenn $\Delta > 0$, gibt es zwei verschiedene reelle Wurzeln.
- Wenn $\Delta = 0$, die beiden Wurzeln übereinstimmen und $x = -\dfrac{b}{2a}$ entsprechen.
- Wenn $\Delta < 0$, gibt es keine reellen Wurzeln, weil eine negative Zahl keine echte Quadratwurzel hat.

Die Formel folgt, indem das Quadrat auf der linken Seite, mit den speziellen Produkt Formeln. Für $x^2 - 5x + 6 = 0$ ist der Diskriminant $\Delta = 1$, also $x = \dfrac{5 \pm 1}{2}$, $x_1 = 2$ und $x_2 = 3$. Die Wurzeln sind die horizontalen Koordinaten der Punkte, an denen die Parabel $y = ax^2 + bx + c$ die $x$-Achse trifft.

::grafico{f="x^2-5*x+6" punti="2,0,pieno;3,0,pieno" xmin=-1 xmax=6 ymin=-2 ymax=12 legenda="y = x^2 - 5x + 6" titolo="Die Parabel $y = x^2 - 5x + 6$ schneidet die $x$-Achse bei $x = 2$ und $x = 3$. Das sind die Lösungen der Gleichung, weil $\Delta = 1 > 0$ gilt"}

::grafico{f="x^2-4*x+4;x^2-4*x+5" punti="2,0,pieno" xmin=-1 xmax=5 ymin=-2 ymax=10 legenda="y = x^2 - 4x + 4;y = x^2 - 4x + 5" titolo="Für $x^2 - 4x + 4 = 0$ gilt $\Delta = 0$ und die Parabel berührt die $x$-Achse nur bei $x = 2$. Für $x^2 - 4x + 5 = 0$ gilt $\Delta = -4 < 0$ und die Parabel trifft die $x$-Achse nicht"}

:::

:::teorema{#equazioni-incomplete titolo="Unvollständige quadratische Gleichungen"}
Wenn $b = 0$ oder $c = 0$, kann die Gleichung ohne die Lösungsformel für quadratische Gleichungen gelöst werden.

- Wenn $b = 0$, die Gleichung ist $a x^2 + c = 0$, also $x^2 = -\dfrac{c}{a}$. Von $x^2 - 49 = 0$ erhalten wir $x^2 = 49$, oder $x = 7$ oder $x = -7$. $x^2 + 4 = 0$ hat dagegen keine reellen Wurzeln, weil ein Quadrat niemals negativ ist.
- Wenn $c = 0$, Faktor aus $x$ zu erhalten $x\,(ax + b) = 0$. Ein Produkt ist Null, wenn und nur, wenn mindestens ein Faktor Null ist, also $x = 0$ oder $x = -\dfrac{b}{a}$. Von $3x^2 - 12x = 0$ erhalten wir $3x\,(x - 4) = 0$, oder $x = 0$ oder $x = 4$.

Die Eigenschaft, die im zweiten Fall verwendet wird, wird als **Produktstornierungsgesetz** bezeichnet und gilt für jede Gleichung, die als Produkt von Faktoren gleich Null geschrieben wird. Zum Beispiel hat Gleichung $(x - 2)(x + 5) = 0$ die Lösungen $x = 2$ und $x = -5$.
:::

:::attenzione
Die Division beider Seiten von $3x^2 = 12x$ durch $x$ ergibt $x = 4$ und verliert die Lösung $x = 0$, weil die Teilung durch $x$ $x \neq 0$ erfordert.
:::

:::teorema{#somma-e-prodotto titolo="Summe und Produkt der Lösungen"}
Wenn $\Delta \geq 0$, die Wurzeln $x_1$ und $x_2$ von $a x^2 + b x + c = 0$
$$
x_1 + x_2 = -\frac{b}{a} ,
\qquad
x_1 \cdot x_2 = \frac{c}{a} .
$$
Die Gleichheit folgt der Lösungsformel. In der Summe haben die beiden Glieder mit $\sqrt{\Delta}$ entgegengesetzte Vorzeichen und werden gelöscht; im Produkt wird das bemerkenswerte Produkt der Summe für die Differenz verwendet und erhalten $\dfrac{b^2 - \Delta}{4a^2} = \dfrac{4ac}{4a^2} = \dfrac{c}{a}$. Beziehungen sind auf zweierlei Weise erforderlich.

- Sie geben die Summe oder das Produkt der Wurzeln, ohne die Gleichung zu lösen. Für $2x^2 - 6x + 1 = 0$, die $\Delta = 28 > 0$ hat, ist die Summe der Wurzeln $3$ und ihr Produkt $\dfrac{1}{2}$.
- Wenn $a = 1$, können sie helfen, die Wurzeln geistig zu finden. Für $x^2 - 7x + 12 = 0$, suchen Sie zwei Zahlen mit Summe $7$ und Produkt $12$, nämlich $3$ und $4$.

Umgekehrt sind zwei Zahlen mit Summe $s$ und Produkt $p$ die Wurzeln von $x^2 - s\,x + p = 0$.
:::

:::esempio{#problemi-di-secondo-grado titolo="Aufgaben, die zu einer quadratischen Gleichung führen"}
Ein Rechteck hat Umfang $34\ \text{m}$ und Fläche $60\ \text{m}^2$. Die Summe aus zwei aufeinander folgenden Seiten ist die Hälfte des Bereichs, also wenn eine Seite $x$ die andere misst $17 - x$, und die Fläche gibt die Gleichung
$$
\begin{aligned}
x\,(17 - x) &= 60 \\[6pt]
x^2 - 17x + 60 &= 0 .
\end{aligned}
$$
Der Diskriminant ist $\Delta = 289 - 240 = 49$, also $x = \dfrac{17 \pm 7}{2}$, d.h. $x = 12$ oder $x = 5$. Die beiden Lösungen beschreiben das gleiche Rechteck mit Seiten von $12\ \text{m}$ und $5\ \text{m}$. Wenn die Unbekannte eine Länge, ein Alter oder eine Anzahl von Objekten ist, werden negative Lösungen verworfen. Wenn das Produkt aus zwei aufeinander folgenden natürlichen Zahlen $132$ beträgt, dann hat es $x\,(x + 1) = 132$, also $x^2 + x - 132 = 0$, mit Lösungen $11$ und $-12$; der akzeptable Wert ist $11$, und die Zahlen sind $11$ und $12$.
:::

## Lineare Ungleichungen

:::definizione{#disequazione titolo="Ungleichung"}
Eine **inequality** vergleicht zwei Ausdrücke, die einen unbekannten mit einem der Symbole $<$, $>$, $\leq$ oder $\geq$ enthalten. Die Lösungen einer linearen Ungleichung sind in der Regel alle Zahlen über oder unter einem festen Wert. $2x - 6 > 0$ hält beispielsweise für Zahlen größer als $3$. $x = 4$ zu ersetzen gibt $2 > 0$, was wahr ist, während $x = 1$ zu $-4 > 0$ gibt, was falsch ist. Ungleichungen können Fragen wie "Wie viele Gegenstände braucht es?" und "Was ist der größte zulässige Wert?" beantworten.

::grafico{f="2*x-6" area="2*x-6;0;3;8" punti="3,0,vuoto" xmin=-2 xmax=8 ymin=-9 ymax=12 legenda="y = 2x - 6" titolo="Die Gerade $y = 2x - 6$ liegt oberhalb der $x$-Achse für $x > 3$. Die Lösungen von $2x - 6 > 0$ sind daher alle Zahlen größer als $3$"}

:::

:::teorema{#principi-disequazioni titolo="Grundregeln für Ungleichungen"}
Die Regeln für die Lösung von Ungleichungen sind die gleichen wie für Gleichungen, mit einer Änderung der zweiten Regel.

- Die gleiche Zahl auf beiden Seiten hinzuzufügen oder zu subtrahieren, bewahrt die Richtung der Ungleichung.
- Die Multiplikation oder Teilung beider Seiten durch eine *positive* Zahl behält die Richtung der Ungleichung.
- Das ungleiche Vorzeichen wird durch eine *negative* Zahl **reverses** vervielfältigt oder geteilt, $<$ wird also $>$ und $\leq$ wird $\geq$.

Die dritte Regel gilt, weil die Zeichenänderung die Reihenfolge der Nummern ändert. Zum Beispiel $2 < 5$, während $-2 > -5$. Um $5 - 2x \geq 11$ zu lösen, wird $5$ befördert und $-2x \geq 6$; die Umleitung wird durch $-2$ geteilt, dann $x \leq -3$.
:::

:::esempio{#problemi-con-disequazioni titolo="Preisvergleiche"}
Ein Fitnessstudio kostet $8$ Euro pro Besuch. Es bietet auch eine Mitgliedschaft, die $50$ Euro plus $3$ Euro pro Besuch kostet. Bei $n$ Besuchen kostet die Mitgliedschaft weniger als die Bezahlung pro Besuch, wenn
$$
50 + 3n < 8n
\iff
50 < 5n
\iff
n > 10 .
$$
Bei $10$ Besuchen kosten beide Pläne $80$ Euro, so dass die Mitgliedschaft ab $11$ Besuchen weniger kostet. Wenn das Problem nach der Mindestanzahl von Besuchen fragt, wählen Sie die kleinste Ganzzahl aus, die die Ungleichung erfüllt und überprüfen Sie den Grenzwert separat.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#verifica-delle-opzioni titolo="Antwortmöglichkeiten prüfen"}
In den Mehrfachantworten ist die Lösung eine der Optionen, die vorgeschlagen werden, so dass sie oft die Optionen im Text ersetzen kann, ohne die Gleichung zu lösen. Ein Vater ist $36$ Jahre alt und sein Sohn $8$. Wenn man fragt, wie alt der Vater das Dreifache des Alters des Kindes hat und die Optionen $3$, $4$, $5$, $6$ und $8$ sind, dann sind die Werte zu prüfen.

- In $4$ Jahren ist der Vater $40$ Jahre alt und sein Sohn $12$ und $3 \cdot 12 = 36$ ist anders als $40$, also wird $4$ weggeworfen.
- In $6$ Jahren ist der Vater $42$ Jahre alt und sein Sohn $14$ und $3 \cdot 14 = 42$, also ist $6$ die Antwort.

Für ein System erfüllt die richtige Wahl *alle* die Gleichungen. Ein Paar, das nur eine Gleichung erfüllt, erscheint oft unter den falschen Entscheidungen, so überprüfen Sie jede Bedingung im Problem. Wenn die Entscheidungen in steigender Reihenfolge sind und der Unterschied zwischen den beiden Seiten streng zunehmen oder strikt abnehmen, versuchen Sie zuerst den mittleren Wert. Das Vorzeichen des Unterschieds und die Richtung, in der es sich ändert, zeigen, welche Seite zu suchen und können zwei Möglichkeiten auf einmal ausschließen.
:::

:::osservazione{#controlli-rapidi titolo="Abkürzungen und Kontrollen"}
Einige Beobachtungen können die Berechnung verkürzen und Entscheidungen ausschließen, ohne jeden Schritt zu durchlaufen.

- Die Summe einer ungeraden Zahl aufeinanderfolgender Ganzzahlen entspricht der mittleren Ganzzahl mal der Zahl der Ganzzahlen. Wenn drei aufeinanderfolgende ganze Zahlen $72$ ergeben, ist die mittlere $\dfrac{72}{3} = 24$.
- Wenn $x + y = s$ und $x - y = d$, Hinzufügen und Subtrahieren der Gleichungen ergibt $x = \dfrac{s + d}{2}$ und $y = \dfrac{s - d}{2}$. Daher sind zwei Zahlen mit Summe $40$ und Differenz $12$ $26$ und $14$.
- Eine Zahl von Menschen oder Münzen ist eine nichtnegative Ganzzahl. Es ist positiv, wenn das Problem mindestens eine Person oder Münze erfordert. Ein Kind ist jünger als der Elternteil, und wenn mehrere Erben positive Aktien erhalten, ist jeder Anteil weniger als die Summe. Sofort ausschließen, Entscheidungen, die diese Einschränkungen zu verletzen.

Falsche Entscheidungen geben oft ein Zwischenergebnis, wie wenn $3x = 15$ als $x = 15$ gelesen wird, oder der Wert des anderen Unbekannten.
:::
