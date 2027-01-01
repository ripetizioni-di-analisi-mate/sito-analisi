---
titolo: "Folgen, insbesondere arithmetische und geometrische Folgen"
sommario: "Zahlenfolgen explizit oder rekursiv definieren, Monotonie und Beschränktheit untersuchen und vollständige Induktion anwenden. Wir behandeln Formeln für Glieder, Summen und Produkte arithmetischer und geometrischer Folgen sowie Anwendungen auf Zinsen, Raten und Geometrie. Zum Schluss geht es um die Summe einer geometrischen Reihe bei einem Quotienten vom Betrag kleiner als 1."
---

## Zahlenfolgen

:::definizione{#successione titolo="Zahlenfolge"}
Eine Zahlenfolge ist eine Vorschrift, die jeder natürlichen Zahl $n$ ab einem festgelegten Anfangsindex eine reelle Zahl $a_n$ zuordnet. Die Zahl $n$ heißt *Index* und gibt die Position an. Die Zahl $a_n$ heißt **Folgenglied** an der Stelle $n$ oder $n$-tes Glied. Sie ist der Wert an dieser Stelle. Die **Folge** schreibt man als $(a_n)$ oder durch Auflisten ihrer Glieder in der richtigen Reihenfolge, also $a_1, a_2, a_3, \ldots$ In diesem Kapitel beginnt der Index bei $1$, sofern in der Aufgabe nichts anderes angegeben ist.

Eine Folge ist daher eine Funktion, die natürliche Zahlen für die Domäne hat. Zum Beispiel weist die Reihenfolge der ungeraden Zahlen $1$ die Zahl $1$, $2$ die Zahl $3$, $3$ die Zahl $5$ usw. zu. Der Term in Position $10$ ist $19$.
:::

:::definizione{#termine-generale titolo="Allgemeines Folgenglied"}
Eine Folge wird mit dem **Allgemeinen Term** zugeordnet, wenn man eine Formel kennt, die $a_n$ in Funktion von $n$ gibt. Mit dieser Formel wird jeder Term direkt durch Ersetzen $n$ durch die Position des Terms, ohne dass zuvor irgendwelche Terme kennen.

Für die Reihenfolge der ungeraden Zahlen ist das allgemeine Glied $a_n = 2n - 1$, und der Term in Position $50$ ist $a_{50} = 2 \cdot 50 - 1 = 99$. Für $a_n = \dfrac{n}{n + 1}$ sind die ersten Glieder
$$
a_1 = \frac{1}{2}, \qquad a_2 = \frac{2}{3}, \qquad a_3 = \frac{3}{4}, \qquad a_4 = \frac{4}{5} ,
$$
und der Term in Position $99$ ist $a_{99} = \dfrac{99}{100}$.
:::

:::definizione{#successione-ricorsiva titolo="Rekursiv definierte Folge"}
Eine Folge wird definiert **durch Wiederholung** oder rekursiv, wenn das erste Glied oder die ersten Glieder und eine Regel, die jede Frist aus den vorhergehenden berechnet. Um $a_{10}$ zu finden, müssen wir alle Terme von $a_1$ bis $a_9$ in Ordnung berechnen.

Zum Beispiel die Folge
$$
\begin{cases}
a_1 = 3 \\[4pt]
a_{n+1} = 2a_n - 1
\end{cases}
$$
wird wie folgt geändert: $a_2 = 2 \cdot 3 - 1 = 5$, $a_3 = 2 \cdot 5 - 1 = 9$, $a_4 = 2 \cdot 9 - 1 = 17$. Die beiden Bedingungen des Systems dienen zusammen, weil die Regel allein nicht sagt, von welcher Zahl aus wir beginnen. In diesem Fall wird anerkannt, dass jede Frist um mehr als $1$ einer Potenz von $2$, und Sie erhalten das allgemeine Glied $a_n = 2^n + 1$; seine Prüfung für jede $n$ Es wird mit dem Induktionsprinzip gemacht.
:::

:::esempio{titolo="Die Folge von Fibonacci"}
Die **Fibonacci**-Folge wird durch die Angabe der ersten beiden Terme und einer Regel definiert, die die beiden vorhergehenden Terme verwendet:
$$
\begin{cases}
F_1 = 1 \\[4pt]
F_2 = 1 \\[4pt]
F_{n+2} = F_{n+1} + F_n
\end{cases}
$$
Jeder Term ist also die Summe der beiden vorhergehenden Terme. Die ersten Glieder sind $1, 1, 2, 3, 5, 8, 13, 21, 34$; z.B. $F_7 = F_6 + F_5 = 8 + 5 = 13$. Für diese Reihenfolge gibt es eine Formel des allgemeinen Glieds, die $\sqrt{5}$ enthält und in den Universitätskursen studiert wird; die Terme werden schneller mit dem Wiedereintritt berechnet.
:::

:::definizione{#grafico-successione titolo="Grafische Darstellung einer Folge"}
Die **graph** einer Folge ist die Menge von Punkten in der kartesischen Ebene mit Koordinaten $(n, a_n)$. Die Indizes sind natürliche Zahlen, so dass der Graph aus isolierten Punkten besteht, einer an jeder horizontalen Ganzzahlkoordinate und die Punkte sind *nicht* durch eine Gerade verbunden. Das Diagramm zeigt auf einen Blick, ob die Terme zunehmen, abnehmen oder oszillieren und ob sie sich einem Wert nähern.

Für $a_n = \dfrac{n}{n + 1}$ sind die Punkte $\left( 1, \dfrac{1}{2} \right)$, $\left( 2, \dfrac{2}{3} \right)$, $\left( 3, \dfrac{3}{4} \right)$ und so weiter. Die Terme steigen und bleiben unter $1$, weil der Zähler immer kleiner als der Nenner ist.

::grafico{punti="1,0.5,pieno;2,0.6667,pieno;3,0.75,pieno;4,0.8,pieno;5,0.8333,pieno;6,0.8571,pieno;7,0.875,pieno;8,0.8889,pieno;9,0.9,pieno" asintoti="y=1" xmin=0 xmax=10 ymin=0 ymax=1.3 nomi="n,a" titolo="Die ersten neun Glieder von $a_n = \dfrac{n}{n + 1}$. Die einzelnen Punkte steigen an und bleiben unter der Geraden $y = 1$"}

:::

## Monotone und beschränkte Folgen

:::definizione{#successione-monotona titolo="Monotone Folge"}
Eine Folge $(a_n)$ heißt es

- **wuchs**wenn $a_{n+1} \geq a_n$ für jeden $n$,*streng* erhöht, wenn $a_{n+1} > a_n$ für jeden $n$;
- **dezentriert**wenn $a_{n+1} \leq a_n$ für jeden $n$,*sehr monoton fallend* wenn $a_{n+1} < a_n$ für jeden $n$;
- **konstant** wenn $a_{n+1} = a_n$ für alle $n$

Eine zunehmende oder abnehmende Folge wird **monoton** genannt. Um festzustellen, ob eine Folge monoton ist, untersuchen Sie das Vorzeichen der Differenz $a_{n+1} - a_n$ zwischen jedem Term und dem vorhergehenden. Für $a_n = \dfrac{n}{n + 1}$ gilt
$$
a_{n+1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)} = \frac{1}{(n + 1)(n + 2)} .
$$
Der Zähler ist $1$ und der Nenner ist positiv, so dass der Unterschied für jeden $n$ positiv ist und die Folge **strikt steigt**.
:::

:::definizione{#successione-limitata titolo="Beschränkte Folge"}
Eine Folge $(a_n)$ heißt **übermäßig begrenzt**, wenn es eine Zahl $M$ gibt, die $a_n \leq M$ für jeden $n$ entspricht, und **unterhalb**, wenn es eine Zahl $m$ gibt, die $a_n \geq m$ für jeden $n$. Es ist **bounded**, wenn es sowohl oben als auch unten begrenzt ist, d.h. wenn alle seine Terme in einem Intervall $[m, M]$ liegen.

Zum Beispiel wird die Folge $a_n = \dfrac{2n + 3}{n + 1}$ $a_n = 2 + \dfrac{1}{n + 1}$ geschrieben, indem der Zähler durch den Nenner geteilt wird. Der $\dfrac{1}{n + 1}$-Anteil ist positiv und ist höchstens $\dfrac{1}{2}$, was $n = 1$ erreicht wird. Daher ist $2 < a_n \leq \dfrac{5}{2}$ für jeden $n$, und die Reihenfolge ist begrenzt. Die Folge $a_n = n^2$ ist weniger stark durch $1$ und ist nicht überdurchschnittlich begrenzt, weil es jede Nummer überschreitet, die vergeben wird; zum Beispiel $a_n > 10^6$ für alle $n > 1000$.
:::

:::esempio{titolo="Eine begrenzte und nicht eintönige Folge"}
Die Folge $a_n = \dfrac{(-1)^n}{n}$ hat Glieder
$$
-1, \quad \frac{1}{2}, \quad -\frac{1}{3}, \quad \frac{1}{4}, \quad -\frac{1}{5}, \quad \ldots
$$
Die ungeraden Ortsbedingungen sind negativ und die gleichen Orte sind positiv, so dass die Differenz $a_{n+1} - a_n$ bei jedem Schritt ein Zeichen ändert und die Reihenfolge * nicht* eintönig ist. Der Betrag jedes Wortes ist $\dfrac{1}{n} \leq 1$; außerdem ist der größte positive Term $a_2 = \dfrac{1}{2}$ und der kleinste negative Term $a_1 = -1$. So $-1 \leq a_n \leq \dfrac{1}{2}$ für alle $n$ und die Folge ist **bounded**.

::grafico{punti="1,-1,pieno;2,0.5,pieno;3,-0.3333,pieno;4,0.25,pieno;5,-0.2,pieno;6,0.1667,pieno;7,-0.1429,pieno;8,0.125,pieno;9,-0.1111,pieno" segmenti="0,0.5,10,0.5;0,-1,10,-1" xmin=0 xmax=10 ymin=-1.3 ymax=1 nomi="n,a" titolo="Die Glieder von $a_n = \dfrac{(-1)^n}{n}$ wechseln bei jedem Schritt das Vorzeichen und bleiben zwischen $-1$ und $\dfrac{1}{2}$"}

:::

:::osservazione{#monotonia-definitiva titolo="Monotone Folge von einem bestimmten Index"}
Das Vorzeichen $a_{n+1} - a_n$ kann sich für die ersten paar Indizes ändern und dann konstant bleiben. Wir sagen dann, dass die Folge einfarbig ist *von einem Index nach vorn*, oder **eventuell** monoton. Für $a_n = n^2 - 6n$ gilt
$$
a_{n+1} - a_n = (n + 1)^2 - 6(n + 1) - n^2 + 6n = 2n - 5 ,
$$
die negativ für $n = 1$ und $n = 2$ und positiv für $n \geq 3$ ist. Tatsächlich sind die Terme $-5, -8, -9, -8, -5, 0, 7, \ldots$, so dass die Reihenfolge bis zu $a_3 = -9$ und dann erhöht. Der Term $a_3 = -9$ ist das **Minimum** der Folge, so dass die Folge unterhalb von $-9$ begrenzt ist. Bei der Untersuchung des Ablaufs von großen $n$ wie im fünften Kapitel über Grenzwerte spielt die Wertbestimmung der ersten paar Terme keine Rolle.
:::

## Prinzip der vollständigen Induktion

:::teorema{#principio-induzione titolo="Prinzip der vollständigen Induktion"}
$P(n)$ sei eine Aussage, die von der natürlichen Zahl $n$ abhängt. Wenn die folgenden beiden Bedingungen bestehen:

- **Basisfall**: $P(1)$ ist wahr;
- **induktiver Schritt**: für jeden $n \geq 1$, wenn $P(n)$ wahr ist, dann ist $P(n + 1)$ auch wahr;

dann $P(n)$ gilt für *jede* $n \geq 1$. Wenn der Basisfall einen anderen Index $n_0$ verwendet, gilt die Schlussfolgerung für alle $n \geq n_0$.

Die Idee ist, eine Reihe von Dominokarten. Die erste fällt, für den Basisschritt; jede Karte, die fällt, fällt die nächste, für den induktiven Schritt; daher fallen alle. Das Prinzip ist eine Eigenschaft der natürlichen Zahlen, die als Axiom angenommen wird, und dient dazu, Formeln zu zeigen, die $n$ enthalten, ohne sie unendlich zu überprüfen. Im induktiven Schritt wird die Aussage $P(n)$ als **induktive Voraussetzung** bezeichnet und verwendet, um $P(n + 1)$ zu gewinnen.
:::

::::teorema{#somma-primi-naturali titolo="Summe der ersten n natürlichen Zahlen"}
Für jeden $n \geq 1$ gilt
$$
1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2} .
$$
Die Summe der Zahlen von $1$ bis $100$ ist $\dfrac{100 \cdot 101}{2} = 5050$, die Summe der Zahlen von $1$ bis $10$ $\dfrac{10 \cdot 11}{2} = 55$.

:::dimostrazione
Wir beweisen die Formel durch Induktion am $n$.

*Basisfall.* Für $n = 1$ ist die linke Seite $1$ und die rechte Seite $\dfrac{1 \cdot 2}{2} = 1$, also die Formel hält.

* Induktiver Schritt.* Angenommen, die Formel hält für etwa $n$, das heißt $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$. Die Summe bis $n + 1$ ergibt sich aus der Summe von $n + 1$ bis $n$, also durch die induktive Voraussetzung,
$$
\begin{aligned}
1 + 2 + \dots + n + (n + 1) &= \frac{n(n + 1)}{2} + (n + 1) \\[6pt]
&= \frac{n(n + 1) + 2(n + 1)}{2} \\[6pt]
&= \frac{(n + 1)(n + 2)}{2} .
\end{aligned}
$$
Der letzte Ausdruck ist die Formel mit $n + 1$ anstelle von $n$, so dass die Formel auch für $n + 1$ gilt. Nach dem Prinzip der Induktion gilt die Formel für alle $n \geq 1$.
:::
::::

::::teorema{#somma-quadrati titolo="Summe der Quadrate der ersten n natürlichen Zahlen"}
Für jeden $n \geq 1$ gilt
$$
1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6} .
$$
Zum Beispiel, $1 + 4 + 9 + 16 = 30$, und die Formel mit $n = 4$ ergibt $\dfrac{4 \cdot 5 \cdot 9}{6} = 30$. Die Summe der Quadrate von $1$ bis $10$ beträgt $\dfrac{10 \cdot 11 \cdot 21}{6} = 385$.

:::dimostrazione
Wir gehen mit der Induktion am $n$. Für $n = 1$ ist die linke Seite $1$ und die rechte Seite $\dfrac{1 \cdot 2 \cdot 3}{6} = 1$, so dass das Basisgehäuse hält.

Angenommen, die Formel gilt für $n$. $(n + 1)^2$ zu beiden Seiten der induktiven Voraussetzung hinzufügen und Faktor aus $n + 1$ zu erhalten
$$
\begin{aligned}
1^2 + \dots + n^2 + (n + 1)^2 &= \frac{n(n + 1)(2n + 1)}{6} + (n + 1)^2 \\[6pt]
&= \frac{(n + 1)\big( n(2n + 1) + 6(n + 1) \big)}{6} \\[6pt]
&= \frac{(n + 1)\left( 2n^2 + 7n + 6 \right)}{6} .
\end{aligned}
$$
Die trinomialen $2n^2 + 7n + 6$ Faktoren sind $(n + 2)(2n + 3)$, wie durch Multiplikation überprüft werden kann. So ist die Summe $\dfrac{(n + 1)(n + 2)(2n + 3)}{6}$, die Formel mit $n + 1$ an Stelle von $n$, weil $2(n + 1) + 1 = 2n + 3$. Nach dem Prinzip der Induktion gilt die Formel für alle $n \geq 1$.
:::
::::

::::teorema{#disuguaglianza-bernoulli titolo="Bernoulli-Ungleichung"}
$x$ sei eine reelle Zahl mit $x \geq -1$. Für jeden $n \geq 1$ gilt
$$
(1 + x)^n \geq 1 + nx .
$$
Ungleichung gibt eine Schätzung von unten nach unten der Potenzen. Zum Beispiel mit $x = 0{,}1$ und $n = 10$ man erhält $1{,}1^{10} \geq 1 + 10 \cdot 0{,}1 = 2$; der genaue Wert ist etwa $2{,}59$. Diese Schätzung wird dazu dienen, die Potenzen $q^n$ zu studieren, wenn $n$ groß wird.

:::dimostrazione
Wir gehen mit der Induktion am $n$. Für $n = 1$ sind beide Seiten gleich $1 + x$, also hält die Ungleichung.

Angenommen $(1 + x)^n \geq 1 + nx$. Die Idee ist, beide Seiten mit $1 + x$ zu multiplizieren. Da $x \geq -1$ ist die Zahl $1 + x$ größer oder gleich $0$, also behält die Multiplikation die Richtung der Ungleichung:
$$
\begin{aligned}
(1 + x)^{n+1} &\geq (1 + nx)(1 + x) \\[6pt]
&= 1 + x + nx + nx^2 \\[6pt]
&= 1 + (n + 1)x + nx^2 .
\end{aligned}
$$
Der Term $nx^2$ ist größer oder gleich $0$, also ist der letzte Ausdruck größer oder gleich $1 + (n + 1)x$. So ist $(1 + x)^{n+1} \geq 1 + (n + 1)x$, das ist die Ungleichung für $n + 1$. Für das Prinzip der Induktion gilt die Ungleichung für jeden $n \geq 1$.
:::
::::

:::attenzione
Der induktive Schritt allein *nicht* reicht. Die Aussage "$n^2 + n + 1$ ist eine gerade Zahl" erfüllt den induktiven Schritt, weil
$$
(n + 1)^2 + (n + 1) + 1 = \left( n^2 + n + 1 \right) + 2(n + 1) ,
$$
und die Summe einer geraden Zahl und $2(n + 1)$ ist gleich. Der Grundschritt ist nicht erwiesen, weil für $n = 1$ Sie $3$, das ist ungerade. $n^2 + n + 1 = n(n + 1) + 1$ ist nämlich immer seltsam, da $n(n + 1)$ das Produkt aus zwei aufeinander folgenden Zahlen ist und daher sogar ist.
:::

## Arithmetische Folgen

:::definizione{#progressione-aritmetica titolo="Arithmetische Folge"}
Eine **Arithmetische Folge** ist eine Folge, bei der die Differenz zwischen jedem Term und dem vorhergehenden immer gleich ist. Dieser konstante Unterschied wird als **gemeinsamer Unterschied** bezeichnet und wird mit $d$ bezeichnet:
$$
a_{n+1} - a_n = d \qquad \text{für alle } n \geq 1 .
$$
Jeder Term wird also durch Hinzufügung von $d$ zum vorhergehenden Term erreicht. $2, 5, 8, 11, 14, \ldots$ ist eine arithmetische Folge mit der gemeinsamen Differenz $d = 3$ und $20, 15, 10, 5, 0, -5, \ldots$ ist eine arithmetische Folge mit der gemeinsamen Differenz $d = -5$. Die Folge $1, 4, 9, 16$ der Quadrate ist keine arithmetische Folge, da die Unterschiede $3, 5, 7$ nicht gleich sind.

Aus der Definition ergibt sich, dass eine arithmetische Folge bei $d > 0$, bei $d < 0$ und bei $d = 0$, strikt abnimmt und konstant, weil $a_{n+1} - a_n = d$ das gleiche Vorzeichen wie $d$ hat.
:::

::::teorema{#termine-generale-aritmetica titolo="Allgemeiner Term für eine arithmetische Folge"}
In einer arithmetischen Folge mit dem ersten Term $a_1$ und dem gemeinsamen Unterschied $d$, für jeden $n \geq 1$ haben wir
$$
a_n = a_1 + (n - 1)\,d .
$$
Generell haben wir für zwei Indizes $n$ und $k$ $a_n = a_k + (n - k)\,d$. Die Formel sagt, dass, um vom ersten Term auf den Term in Position $n$ zu gehen, wir hinzufügen $d$ insgesamt $n - 1$ mal. In der Progression $2, 5, 8, \ldots$ haben wir $a_{20} = 2 + 19 \cdot 3 = 59$ und das allgemeine Glied ist $a_n = 2 + 3(n - 1) = 3n - 1$.

:::dimostrazione
Wir beweisen die erste Formel durch Induktion am $n$. Für $n = 1$ ist die rechte Seite $a_1 + 0 \cdot d = a_1$, also die Formel.

Angenommen $a_n = a_1 + (n - 1)\,d$. Für die Definition der arithmetischen Folge $a_{n+1} = a_n + d$, also für die induktive Voraussetzung,
$$
a_{n+1} = a_1 + (n - 1)\,d + d = a_1 + n\,d ,
$$
das ist die Formel für $n + 1$. Nach dem Prinzip der Induktion gilt die Formel für alle $n$.

Für die zweite Formel, schreiben $a_n = a_1 + (n - 1)\,d$ und $a_k = a_1 + (k - 1)\,d$ und subtrahieren. Das ergibt $a_n - a_k = (n - k)\,d$, das heißt $a_n = a_k + (n - k)\,d$.
:::
::::

:::esempio{titolo="Diagramm einer arithmetischen Folge"}
In der Progression $a_n = 3n - 1$ liegen die Punkte $(n, a_n)$ des Graphen auf der Geraden $y = 3x - 1$, deren Steigung der gemeinsame Unterschied $d = 3$ entspricht. Dies geschieht für jede arithmetische Folge, weil $a_n = a_1 + (n - 1)\,d = d\,n + (a_1 - d)$ ein linearer Ausdruck in $n$ ist. Der Graph besteht also aus kollinearen Punkten, und bei jedem Schritt nach rechts steigt die vertikale Koordinate um $d$.

::grafico{f="3*x-1" punti="1,2,pieno;2,5,pieno;3,8,pieno;4,11,pieno;5,14,pieno;6,17,pieno" segmenti="1,2,2,2;2,2,2,5" etichette="2.25,3.3,d = 3" xmin=0 xmax=7 ymin=-2 ymax=20 nomi="n,a" legenda="y = 3x - 1" titolo="Die Glieder der arithmetischen Folge $a_n = 3n - 1$ liegen auf der Geraden $y = 3x - 1$. Bei jedem Schritt nimmt die Ordinate um die Differenz $d = 3$ zu"}

:::

:::esempio{titolo="Zwei-Frist-Fortschritt"}
In einer arithmetischen Folge von $a_5 = 17$ und $a_{12} = 38$. Für die Formel $a_n = a_k + (n - k)\,d$ mit $n = 12$ und $k = 5$ ist
$$
38 = 17 + 7d ,
\qquad
\text{also}
\qquad
d = \frac{38 - 17}{7} = 3 .
$$
Das erste Glied folgt aus $a_5 = a_1 + 4d$, das heißt $17 = a_1 + 12$, also $a_1 = 5$ und das allgemeine Glied $a_n = 5 + 3(n - 1) = 3n + 2$. Der Nenner $7$ ist die Anzahl der Schritte vom fünften zum zwölften Semester.
:::

:::teorema{#termini-equidistanti-aritmetica titolo="Terme, die sich von Extremen unterscheiden"}
Unter den ersten $n$ Termen einer arithmetischen Folge entspricht die Summe von zwei Termen, die gleich lang sind, der Summe der ersten und letzten Terme:
$$
a_k + a_{n-k+1} = a_1 + a_n \qquad \text{für } 1 \leq k \leq n .
$$
Die Terme $a_k$ und $a_{n-k+1}$ werden gleich weit von den Enden genannt, weil die erste $k - 1$ Terme vor und die zweite $k - 1$ Terme nach ihm hat. Die Eigenschaft folgt aus der allgemeinen Term, weil $a_k + a_{n-k+1} = a_1 + (k - 1)\,d + a_1 + (n - k)\,d = 2a_1 + (n - 1)\,d = a_1 + a_n$. Zum Beispiel, unter den Termen $2, 5, 8, 11, 14, 17$ haben wir $2 + 17 = 5 + 14 = 8 + 11 = 19$.
:::

::::teorema{#somma-aritmetica titolo="Summe der ersten n Terme einer arithmetischen Folge"}
Die Summe $S_n = a_1 + a_2 + \dots + a_n$ der ersten $n$ Terme einer arithmetischen Folge ist
$$
S_n = \frac{n\,(a_1 + a_n)}{2} = \frac{n\,\big( 2a_1 + (n - 1)\,d \big)}{2} .
$$
Verwenden Sie die erste Form, wenn die ersten und letzten Terme bekannt sind, und die zweite, wenn das erste Glied und gemeinsame Unterschied bekannt sind. Für die Progression $2, 5, 8, \ldots, 59$, die $20$ Terme hat, beträgt die Summe $S_{20} = \dfrac{20 \cdot (2 + 59)}{2} = 610$.

:::dimostrazione
Die Idee ist, die Summe zweimal zu schreiben, das zweite Mal in umgekehrter Reihenfolge, und fügen Sie durch Spalten:
$$
\begin{aligned}
S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n \\[6pt]
S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 .
\end{aligned}
$$
Jede Spalte enthält zwei Terme, die von den Enden gleich weit entfernt sind, und durch den vorhergehenden Satz ist ihre Summe $a_1 + a_n$. Es gibt $n$ Spalten, also gibt es die beiden Zeilen
$$
2S_n = n\,(a_1 + a_n) ,
\qquad
\text{also}
\qquad
S_n = \frac{n\,(a_1 + a_n)}{2} .
$$
Die zweite Form wird durch Ersatz $a_n = a_1 + (n - 1)\,d$ erhalten.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 1,0 1,1 0,1;1,0 2,0 2,2 1,2;2,0 3,0 3,3 2,3;3,0 4,0 4,4 3,4;4,0 5,0 5,5 4,5" linee="0,0 5,0 5,6 0,6 0,0;0,1 1,1 1,2 2,2 2,3 3,3 3,4 4,4 4,5 5,5" etichette="2.5,-0.5,n = 5;5.7,3,a₁ + aₙ = 6" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Zwei Kopien der Summe $1 + 2 + 3 + 4 + 5$, eine davon umgedreht, bilden ein Rechteck $5 \times 6$. Somit gilt $2S_5 = 30$ und $S_5 = 15$"}

::::

:::teorema{#media-aritmetica titolo="arithmetisches Mittel und Worteinfügung"}
Drei Zahlen $a$, $b$ und $c$ sind aufeinanderfolgende Terme einer arithmetischen Folge, wenn und *nur, wenn* der mittlere Term das arithmetische Mittel der beiden anderen ist:
$$
b = \frac{a + c}{2} .
$$
Tatsächlich sind die beiden Unterschiede $b - a$ und $c - b$ gleich, wenn und nur wenn $2b = a + c$. Zum Beispiel, zwischen $4$ und $10$ fügen wir $\dfrac{4 + 10}{2} = 7$, und $4, 7, 10$ ist eine arithmetische Folge mit gemeinsamen Unterschied $3$.

Generell, um $k$ Zahlen zwischen $A$ und $B$ so dass $A$, die $k$ eingefügten Zahlen und $B$ bilden eine arithmetische Folge, zu beachten, dass $B$ ist der Term in Position $k + 2$. Die Formel für das allgemeine Glied ergibt $B = A + (k + 1)\,d$, so
$$
d = \frac{B - A}{k + 1} .
$$
Um drei Zahlen zwischen $2$ und $18$ hinzuzufügen, haben wir $d = \dfrac{18 - 2}{4} = 4$, und die Progression ist $2, 6, 10, 14, 18$. Die eingefügten Zahlen werden **arithmetische Mittel** zwischen $A$ und $B$ genannt.
:::

## Geometrische Folgen

:::definizione{#progressione-geometrica titolo="Geometrische Folge"}
Eine **geometrische Folge** ist eine Folge von anderen Zahlen als $0$ wobei der Quotient zwischen jedem Term und dem vorhergehenden immer der gleiche ist. Dieses konstante Verhältnis wird **häufiges Verhältnis** genannt und wird durch $q$ bezeichnet:
$$
\frac{a_{n+1}}{a_n} = q \qquad \text{für alle } n \geq 1 .
$$
Jeder Term wird also durch Multiplikation der vorhergehenden Bezeichnung mit $q$ erhalten, und der Quotient $q$ unterscheidet sich von $0$. $3, 6, 12, 24, \ldots$ ist eine geometrische Folge mit einem Quotienten $q = 2$ und $81, 27, 9, 3, 1, \ldots$ eine geometrische Folge mit einem Quotienten $q = \dfrac{1}{3}$. Die Folge $1, 2, 4, 7$ ist keine geometrische Folge, weil die Verhältnisse $2$, $2$ und $\dfrac{7}{4}$ nicht alle gleich sind.
:::

::::teorema{#termine-generale-geometrica titolo="Allgemeines Glied einer geometrischen Folge"}
In einer geometrischen Folge mit dem ersten Term $a_1$ und dem Quotienten $q$, für jeden $n \geq 1$ haben wir
$$
a_n = a_1 \cdot q^{n-1} .
$$
Generell haben wir für zwei Indizes $n$ und $k$ $a_n = a_k \cdot q^{n-k}$. Um vom ersten Term auf den Term in Position $n$ zu gehen, multiplizieren wir mit $q$ insgesamt $n - 1$ Mal. In der Progression $3, 6, 12, \ldots$ haben wir $a_8 = 3 \cdot 2^7 = 384$.

:::dimostrazione
Wir gehen mit der Induktion am $n$. Für $n = 1$ ist die rechte Seite $a_1 \cdot q^0 = a_1$, also die Formel. Angenommen $a_n = a_1 q^{n-1}$. Für die Definition der geometrischen Folge $a_{n+1} = a_n \cdot q$, dann für die induktive Voraussetzung, $a_{n+1} = a_1 q^{n-1} \cdot q = a_1 q^n$, die Formel ist für $n + 1$. Nach dem Prinzip der Induktion gilt die Formel für alle $n$.

Für die zweite Formel, teilen $a_n = a_1 q^{n-1}$ durch $a_k = a_1 q^{k-1}$, die sich von $0$ unterscheidet. Das ergibt $\dfrac{a_n}{a_k} = q^{n-k}$, das heißt $a_n = a_k\,q^{n-k}$.
:::
::::

:::attenzione
Der Exponent in der Formel für das allgemeine Glied ist $n - 1$, die Anzahl der Multiplikationen von $q$. In der Progression mit $a_1 = 3$ und $q = 2$, ist das vierte Glied $a_4 = 3 \cdot 2^3 = 24$, wie wir durch die Auflistung der Terme überprüfen können: $3, 6, 12, 24$. Mit dem Exponent $n$ würde geben $3 \cdot 2^4 = 48$, das ist das fünfte Glied.
:::

:::esempio{titolo="Zwei-Frist-Fortschritt"}
Geometrische Folge $a_2 = 6$ und $a_5 = 48$. Für die Formel $a_n = a_k\,q^{n-k}$ mit $n = 5$ und $k = 2$ ist
$$
48 = 6\,q^3 ,
\qquad
\text{also}
\qquad
q^3 = 8
\qquad
\text{und}
\qquad
q = 2 .
$$
Die Gleichung $q^3 = 8$ hat nur eine reelle Lösung, weil der Exponent seltsam ist. Das erste Glied ist $a_1 = \dfrac{a_2}{q} = 3$. Wenn der Exponent aber, wie in $q^2 = 9$, gleichwohl ist, gibt es zwei mögliche Quotientse, $q = 3$ und $q = -3$, und somit zwei unterschiedliche Folgen.
:::

:::osservazione{#andamento-geometrica titolo="Zeichen und Monotonie geometrischer Progression"}
Das Verhalten einer geometrischen Folge hängt von der Vernunft $q$ ab. Fall $a_1 > 0$; wenn $a_1 < 0$, die Terme alle Zeichen ändern und das Wachstum wird rückläufig.

- Wenn $q > 1$, jeder Term größer ist als der vorhergehende, und die Progression ist **stark ansteigend**, wie in $3, 6, 12, 24, \ldots$
- Wenn $q = 1$, ist die Progression konstant.
- Wenn $0 < q < 1$, jeder Term ein Bruch des vorhergehenden ist, und die Progression ist **eng mit positiven Gliedern**, wie in $8, 4, 2, 1, \dfrac{1}{2}, \ldots$
- Wenn $q < 0$, die Terme zweitrangig sind und die Progression nicht monoton ist, z.B. bei $a_1 = 4$ und $q = -\dfrac{1}{2}$ erhalten Sie $4, -2, 1, -\dfrac{1}{2}, \dfrac{1}{4}, \ldots$

Wenn zum Beispiel $0 < q < 1$, haben wir $a_{n+1} - a_n = a_n\,(q - 1)$, was negativ ist, weil $a_n > 0$ und $q - 1 < 0$. Die anderen Fälle folgen mit derselben Begründung.

::grafico{punti="1,8,pieno;2,4,pieno;3,2,pieno;4,1,pieno;5,0.5,pieno;6,0.25,pieno;7,0.125,pieno" xmin=0 xmax=8 ymin=-1 ymax=9 nomi="n,a" titolo="Geometrische Folge mit $a_1 = 8$ und $q = \dfrac{1}{2}$. Die Glieder bleiben positiv und jedes ist halb so groß wie sein Vorgänger"}

::grafico{punti="1,4,pieno;2,-2,pieno;3,1,pieno;4,-0.5,pieno;5,0.25,pieno;6,-0.125,pieno;7,0.0625,pieno" xmin=0 xmax=8 ymin=-3 ymax=5 nomi="n,a" titolo="Geometrische Folge mit $a_1 = 4$ und $q = -\dfrac{1}{2}$. Die Glieder wechseln bei jedem Schritt das Vorzeichen und nähern sich $0$"}

:::

:::teorema{#media-geometrica titolo="Geometrisches Mittel und Worteingabe"}
Drei positive Zahlen $a$, $b$ und $c$ sind aufeinanderfolgende Terme einer geometrischen Folge, wenn und *nur, wenn* der mittlere Term der geometrischen Mittel der beiden anderen ist:
$$
b = \sqrt{ac} .
$$
Die $\dfrac{b}{a}$ und $\dfrac{c}{b}$ Sie sind gleich, wenn und nur wenn $b^2 = ac$, und für positive Zahlen bedeutet diese Gleichheit $b = \sqrt{ac}$. Zum Beispiel ist der geometrische Mittelwert von $4$ und $9$ $\sqrt{36} = 6$ und $4, 6, 9$ eine geometrische Folge von $\dfrac{3}{2}$ Grund.

Um $k$ positive Zahlen zwischen zwei positiven Zahlen $A$ und $B$ zu einer geometrischen Folge hinzuzufügen, ist zu beachten, dass $B$ der Term in Position $k + 2$ ist. Die Formel für das allgemeine Glied ergibt $B = A\,q^{k+1}$, so
$$
q = \sqrt[k+1]{\frac{B}{A}} .
$$
Um drei positive Zahlen zwischen $3$ und $48$ geben Sie $q^4 = 16$, dann $q = 2$ und die Progression ist $3, 6, 12, 24, 48$. Die eingegebenen Zahlen heißen **Geometrische Mittel**. Wenn Sie nicht verlangen, dass die Terme positiv sind und der Exponent $k + 1$ gleich ist, ist auch der negative Grund $q = -2$, die $3, -6, 12, -24, 48$ gibt, akzeptabel.
:::

## Summe und Produkt der Glieder einer geometrischen Folge

::::teorema{#somma-geometrica titolo="Summe der ersten n Bedingungen einer geometrischen Folge"}
Die Summe der ersten $n$ Terme einer geometrischen Folge mit dem ersten Term $a_1$ und dem Quotienten $q \neq 1$ ist
$$
S_n = a_1 \cdot \frac{1 - q^n}{1 - q} .
$$
Wenn $q = 1$, jeder Term entspricht $a_1$, und $S_n = n\,a_1$. So ist $2 + 6 + 18 + 54 + 162$ die Summe der ersten $5$ Terme der Progression mit $a_1 = 2$ und $q = 3$, also
$$
S_5 = 2 \cdot \frac{1 - 3^5}{1 - 3} = 2 \cdot \frac{-242}{-2} = 242 .
$$
Genauso wie $1 + 2 + 4 + \dots + 2^9 = \dfrac{1 - 2^{10}}{1 - 2} = 1023$.

:::dimostrazione
Die Idee ist, die Summe mit $q$ multiplizieren und so subtrahieren, dass fast alle Bedingungen kündigen. Schreiben
$$
\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} \\[6pt]
q\,S_n &= a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} + a_1 q^n .
\end{aligned}
$$
Die Terme $a_1 q$ bis $a_1 q^{n-1}$ erscheinen in beiden Zeilen. Die zweite Reihe von der ersten zu subtrahieren, lässt nur die erste und die letzte Zeile der zweiten Reihe:
$$
S_n - q\,S_n = a_1 - a_1 q^n ,
\qquad
\text{also}
\qquad
S_n\,(1 - q) = a_1\,(1 - q^n) .
$$
Da $q \neq 1$ sich die Zahl $1 - q$ von $0$ unterscheidet und durch $1 - q$ geteilt wird, erhält man die Formel.
:::
::::

::::teorema{#prodotto-geometrica titolo="Produkt der ersten n Bedingungen geometrischer Progression"}
$P_n = a_1 \cdot a_2 \cdots a_n$ sei das Produkt der ersten $n$ Terme einer geometrischen Folge. Dann gilt
$$
P_n^2 = (a_1 \cdot a_n)^n ,
$$
und, wenn die Bedingungen positiv sind,
$$
P_n = \sqrt{(a_1 \cdot a_n)^n} .
$$
Zum Beispiel haben die Terme $3, 6, 12, 24$ produziert $5184$; mit der Formel erhalten Sie $\sqrt{(3 \cdot 24)^4} = 72^2 = 5184$. Die Formel ist nützlich, wenn die Terme sind viele und nur die erste und letzte kennen.

:::dimostrazione
Die Idee ist die gleiche wie für die Summe einer arithmetischen Folge, mit Multiplikation anstelle von Addition. Das Produkt aus zwei Termen gleich weit von den Enden gleicht dem Produkt der ersten und letzten Termen, weil
$$
a_k \cdot a_{n-k+1} = a_1 q^{k-1} \cdot a_1 q^{n-k} = a_1^2\,q^{n-1} = a_1 \cdot a_1 q^{n-1} = a_1 \cdot a_n .
$$
Schreiben Sie das Produkt zweimal, das zweite Mal in umgekehrter Reihenfolge, und multiplizieren Sie die Faktoren in jeder Spalte:
$$
P_n \cdot P_n = (a_1 a_n)(a_2 a_{n-1}) \cdots (a_n a_1) .
$$
Es gibt $n$ Faktoren auf der rechten Seite, die jeweils $a_1 a_n$ entsprechen, also $P_n^2 = (a_1 a_n)^n$. Wenn die Terme positiv sind, dann ist $P_n$ auch positiv, und $P_n$ ist die positive Quadratwurzel von $(a_1 a_n)^n$.
:::
::::

## Zinsen, Verzinsung und Raten

:::definizione{#interesse-semplice titolo="Einfache Verzinsung"}
Ein Kapital $C$ wird zu einem **jährlichen Zinssatz** $i$ hinterlegt, der als Dezimalzahl geschrieben wird, so dass ein Zinssatz von $5\%$ $i = 0{,}05$ entspricht. Mit **einfachen Zinsen** wird die Jahreszinse allein auf den ursprünglichen Kapitalbetrag berechnet und entspricht immer $C\,i$. Der **kumulierte Betrag**, d. h. der Hauptzins zuzüglich der Zinsen, nach $n$ Jahren beträgt
$$
M_n = C + n\,C\,i = C\,(1 + n\,i) .
$$
Die kumulierten Beträge $M_0, M_1, M_2, \ldots$ bilden daher eine arithmetische Folge mit dem ersten Term $C$ und der gemeinsamen Differenz $C\,i$. Mit $C = 1000$ Euro und $i = 0{,}05$ Euro ist das Jahreszinsniveau $50$ Euro, und nach $4$ Jahren ist der Ständer $M_4 = 1000 \cdot (1 + 4 \cdot 0{,}05) = 1200$ Euro.
:::

:::definizione{#interesse-composto titolo="Zinseszins"}
Mit **Zusammensetzung der Zinsen** wird jedes Jahr die Zinsen zum Hauptverzinsung hinzugerechnet und selbst im folgenden Jahr die Zinsen. Am Ende jedes Jahres wird der kumulierte Betrag mit $1 + i$ multipliziert, so dass die kumulierten Beträge eine geometrische Folge mit dem ersten Term $C$ und dem Quotienten $1 + i$ bilden:
$$
M_n = C\,(1 + i)^n .
$$
Die Indizes beginnen bei $0$, weil $M_0 = C$ der erste Hauptgrund ist. Mit $C = 1000$ Euro und $i = 0{,}05$, nach $4$ Jahren ist der Berg
$$
M_4 = 1000 \cdot 1{,}05^4 = 1215{,}51 \text{ Euro} ,
$$
auf den Cent gerundet, d. h. $15{,}51$ Euro mehr als mit dem einfachen Interesse. Der Unterschied ergibt sich aus dem Zinszins und steigt im Laufe der Zeit.

::grafico{punti="0,10,pieno;1,11,pieno;2,12,pieno;3,13,pieno;4,14,pieno;5,15,pieno;6,16,pieno;7,17,pieno;8,18,pieno;1,11,vuoto;2,12.1,vuoto;3,13.31,vuoto;4,14.641,vuoto;5,16.1051,vuoto;6,17.7156,vuoto;7,19.4872,vuoto;8,21.4359,vuoto" etichette="8.4,17.4,semplice;8.4,22.2,composto" xmin=0 xmax=10 ymin=0 ymax=24 nomi="n,M" titolo="Endkapital in Hunderten Euro bei $1000$ Euro Anfangskapital und $10\%$ Jahreszins. Bei einfacher Verzinsung ergeben die ausgefüllten Punkte eine arithmetische Folge, bei Zinseszins die offenen Punkte eine geometrische Folge"}

:::

:::esempio{titolo="Verdopplungszeit eines Kapitals"}
Nach wie vielen Jahren wird ein Kapital in Höhe von $5\%$ jährlich in einem zusammengesetzten Zinsniveau verdoppelt. Es muss $C \cdot 1{,}05^n \geq 2C$, d.h., geteilt durch $C > 0$,
$$
1{,}05^n \geq 2 .
$$
Wir lösen die exponentielle Ungleichung mit Logarithmen, wie im Kapitel über Logarithmen. Der natürliche Logarithmus ist immer größer, also entspricht die Ungleichung $n \ln 1{,}05 \geq \ln 2$ und da $\ln 1{,}05 > 0$,
$$
n \geq \frac{\ln 2}{\ln 1{,}05} \approx 14{,}2 .
$$
Die Anzahl der Jahre ist eine ganze Zahl, so dass die Investition verdoppelt sich nach $15$ Jahren. In der Tat ist $1{,}05^{14} \approx 1{,}98$ noch weniger als $2$, während $1{,}05^{15} \approx 2{,}08$.
:::

:::esempio{#rate-costanti titolo="Konstante Einzahlungen"}
Am Ende jedes Jahres für $n$ Jahre wird der gleiche Betrag $R$ auf einem Konto eingezahlt, das Zinszinsen mit einem jährlichen Zinssatz $i$ erzielt. Am Ende des letzten Jahres ist die soeben geleistete Anzahlung $R$ wert, die Anzahlung des Vorjahres beträgt $R\,(1 + i)$ und die erste Einzahlung, die seit $n - 1$ Jahren auf dem Konto liegt, beträgt $R\,(1 + i)^{n-1}$. Der Gesamtwert ist daher die Summe einer geometrischen Folge mit dem ersten Term $R$ und dem Quotienten $1 + i$:
$$
V = R + R\,(1 + i) + \dots + R\,(1 + i)^{n-1} = R \cdot \frac{(1 + i)^n - 1}{i} ,
$$
wobei der Nenner $(1 + i) - 1 = i$ ist. Mit $R = 1000$ Euro, $i = 0{,}02$ und $n = 5$ erhält man
$$
V = 1000 \cdot \frac{1{,}02^5 - 1}{0{,}02} = 5204{,}04 \text{ Euro} ,
$$
gerundet auf den nächsten Cent. Die Zahlungen betragen $5000$ Euro und die Zinsen sind $204{,}04$ Euro. Dasselbe gilt für Hypothekenzahlungen und reguläre Sparpläne.
:::

## Geometrische Aufgaben mit Folgen

:::esempio{titolo="rechtwinkliges Dreieck mit den Seiten im arithmetischen Fortschritt"}
Wir suchen rechtwinklige Dreiecke, deren Seitenlängen eine arithmetische Folge bilden. Schreibe die drei Seitenlängen als $a - d$, $a$, und $a + d$ mit $0 < d < a$, so dass der Mittelbegriff $a$ und der gemeinsame Unterschied $d$ ist. Die Hypotenuse ist die längste Seite, $a + d$, so dass die Pythagoreen Theorem gibt
$$
(a - d)^2 + a^2 = (a + d)^2 .
$$
Die Erweiterung der Quadrate ergibt $a^2 - 2ad + d^2 + a^2 = a^2 + 2ad + d^2$, das heißt $a^2 = 4ad$. Da $a > 0$ durch $a$ geteilt wird und $a = 4d$ erreicht wird. Die Seitenlängen sind daher $3d$, $4d$ und $5d$, also ist jedes rechtwinklige Dreieck, dessen Seitenlängen eine arithmetische Folge bilden, ähnlich dem Dreieck mit den Seitenlängen $3$, $4$ und $5$. Wenn der Umfang zum Beispiel $24$ ist, dann $12d = 24$, also $d = 2$ und die Seitenlängen $6$, $8$ und $10$.
:::

:::esempio{#quadrati-inscritti titolo="Quadrate ineinander geschrieben"}
Es beginnt mit einem Quadrat von Seite $4$ und baut ein zweites Quadrat, indem man die mittleren Punkte seiner Seiten erreicht; dann wiederholt man das Gebäude auf der zweiten Quadrat, und so weiter. Die Seite des neuen Quadrats ist die Hypotenuse eines gleichgeschlechtlichen rechtwinkliges Dreiecks mit die Katheten, die in der Mitte der vorhergehenden Seite gleich sind. Wenn die vorhergehende Seite $\ell$ ist, dann ist die neue Seite
$$
\sqrt{\left( \frac{\ell}{2} \right)^2 + \left( \frac{\ell}{2} \right)^2} = \frac{\ell}{\sqrt{2}} .
$$
Die Seiten bilden daher eine geometrische Folge mit dem Quotienten $\dfrac{1}{\sqrt{2}}$, und die Bereiche, die die Quadrate der Seiten sind, bilden eine geometrische Folge mit dem Quotienten $\dfrac{1}{2}$, d.h. $16, 8, 4, 2, \ldots$ Die Summe der Bereiche der ersten $5$ Quadrate ist
$$
S_5 = 16 \cdot \frac{1 - \left( \frac{1}{2} \right)^5}{1 - \frac{1}{2}} = 16 \cdot \frac{31}{32} \cdot 2 = 31 .
$$

::grafico{assi=0 uguale=1 poligoni="-2,-2 2,-2 2,2 -2,2" linee="-2,-2 2,-2 2,2 -2,2 -2,-2;0,-2 2,0 0,2 -2,0 0,-2;-1,-1 1,-1 1,1 -1,1 -1,-1;0,-1 1,0 0,1 -1,0 0,-1" etichette="0,-2.5,ℓ = 4" xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Die Ecken jedes Quadrats sind die Seitenmittelpunkte des vorherigen. Die Flächeninhalte $16$, $8$, $4$, $2$ bilden eine geometrische Folge mit Quotient $\dfrac{1}{2}$"}

:::

## Folgen für große n und unendliche Summe

::::teorema{#potenze-qn titolo="Das Verhalten von q erhöht n nach n nach n groß"}
$q$ ist eine reelle Zahl.

- Wenn $q > 1$, die Potenzen $q^n$ über eine gegebene positive Zahl $M$ für ausreichend groß $n$.
- Wenn $|q| < 1$, die $q^n$-Potenzen nähern sich $0$, das heißt für jede $\varepsilon > 0$ zugewiesene Distanz hat $|q^n| < \varepsilon$ mal $n$ ziemlich groß.
- Wenn $q = 1$ Potenzen immer $1$ wert sind, wenn $q \leq -1$ Potenzen an jedem Schritt ein Zeichen ändern und ihr Betrag nicht sinkt.

In der Sprache der Grenzen, die im fünften Jahr studiert wird, wird der erste Fall $\displaystyle\lim_{n \to +\infty} q^n = +\infty$ und der zweite $\displaystyle\lim_{n \to +\infty} q^n = 0$ geschrieben. Aus dem Theorem folgt, dass eine geometrische Folge $a_n = a_1 q^{n-1}$ mit $|q| < 1$ hat die Bedingungen, die näher an $0$, während mit $|q| > 1$ Die Terme wachsen in Beträgen ohne Grenzen; eine arithmetische Folge mit $d \neq 0$ aber in Beträgen übersteigt jede Zahl, die gegeben ist, weil die Bezeichnung $(n - 1)\,d$ Wachstum in Beträgen ohne Grenzen. Zum Beispiel $0{,}9^n < 0{,}01$ für jeden $n \geq 44$. Wie man mit $n > \dfrac{\ln 0{,}01}{\ln 0{,}9} \approx 43{,}7$ Logarithmen errechnen kann.

:::dimostrazione
Betrachten Sie zuerst $q > 1$ und schreiben Sie $q = 1 + x$ mit $x > 0$. Durch Bernoullis Ungleichung, $q^n \geq 1 + nx$. Die rechte Seite übersteigt $M$, wenn $n > \dfrac{M - 1}{x}$, also haben wir für diese Werte von $n$ auch $q^n > M$.

Wenn $0 < |q| < 1$, die Zahl $p = \dfrac{1}{|q|}$ größer ist als $1$. Der vorangegangene Fall, mit $M = \dfrac{1}{\varepsilon}$ angewendet, ergibt $p^n > \dfrac{1}{\varepsilon}$ für ausreichend groß $n$. Die gegenseitige Verwendung dieser positiven Mengen ergibt $|q|^n < \varepsilon$ und $|q^n| = |q|^n$. Wenn $q = 0$, sind alle Potenzen Null. Der letzte Fall ergibt sich aus $|q^n| = |q|^n \geq 1$ für $|q| \geq 1$.
:::
::::

:::teorema{#somma-geometrica-infinita titolo="Summe einer geometrischen Folge von weniger als 1 in Beträgen"}
$(a_n)$ eine geometrische Folge mit dem ersten Term $a_1$ und dem Quotienten $q$ befriedigend $|q| < 1$ sein. Mit $n$ wird groß, die Summe $S_n$ der ersten $n$ Terme nähert sich der Zahl
$$
S = \frac{a_1}{1 - q} ,
$$
die als **sum** der geometrischen Folge bezeichnet wird und als $S = a_1 + a_1 q + a_1 q^2 + \dots$ In der Tat, $S_n = \dfrac{a_1}{1 - q} - \dfrac{a_1}{1 - q}\,q^n$ geschrieben wird, und das zweite Glied nähert sich $0$, weil $q^n$ $0$ nähert. Die genaue Definition dieser unendlichen Summe ist im fünften Jahr mit den Grenzen versehen.

Zum Beispiel mit $a_1 = \dfrac{1}{2}$ und $q = \dfrac{1}{2}$ es gilt $S_n = 1 - \left( \dfrac{1}{2} \right)^n$, so dass die Partialsummen sind $\dfrac{1}{2}, \dfrac{3}{4}, \dfrac{7}{8}, \dfrac{15}{16}, \ldots$ und
$$
\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots = \frac{\frac{1}{2}}{1 - \frac{1}{2}} = 1 .
$$

::grafico{punti="1,0.5,pieno;2,0.75,pieno;3,0.875,pieno;4,0.9375,pieno;5,0.96875,pieno;6,0.984375,pieno;7,0.9921875,pieno;8,0.99609375,pieno" asintoti="y=1" xmin=0 xmax=9 ymin=0 ymax=1.3 nomi="n,S" titolo="Die Partialsummen $S_n = 1 - \left( \dfrac{1}{2} \right)^n$ von $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \ldots$ nähern sich $1$, ohne diesen Wert zu überschreiten"}

:::

:::esempio{titolo="Regelmäßige Zahlen als geometrische Summen"}
Die Zahl $0{,}\overline{3} = 0{,}333\ldots$ ist die Summe $\dfrac{3}{10} + \dfrac{3}{100} + \dfrac{3}{1000} + \dots$, d. h. eine geometrische Folge mit $a_1 = \dfrac{3}{10}$ und $q = \dfrac{1}{10}$. Da $|q| < 1$,
$$
0{,}\overline{3} = \frac{\frac{3}{10}}{1 - \frac{1}{10}} = \frac{\frac{3}{10}}{\frac{9}{10}} = \frac{1}{3} .
$$
Ebenso ist $0{,}\overline{12} = \dfrac{12}{100} + \dfrac{12}{10000} + \dots$ $a_1 = \dfrac{12}{100}$ und $q = \dfrac{1}{100}$ wert, also $\dfrac{12}{100} \cdot \dfrac{100}{99} = \dfrac{12}{99} = \dfrac{4}{33}$. Dies erklärt die Regel für die Umwandlung einer Wiederholungsdezimalstelle in einen Bruch.
:::

:::attenzione
Die Formel $\dfrac{a_1}{1 - q}$ gilt nur für $|q| < 1$. Mit $a_1 = 1$ und $q = -1$ würde die Formel $\dfrac{1}{2}$ geben, aber die Partialsummen von $1 - 1 + 1 - 1 + \dots$ wechseln zwischen $1$ und $0$ und nähern sich keiner Zahl. Mit $a_1 = 1$ und $q = 2$ würde die Formel $-1$ geben, während die Partialsummen $1, 3, 7, 15, \ldots$ positiv sind und ohne Bindung wachsen.
:::
