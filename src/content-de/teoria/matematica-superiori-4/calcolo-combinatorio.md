---
titolo: "Kombinatorik"
sommario: "Wie zählt man Auswahlmöglichkeiten, ohne sie alle aufzuzählen? Wir verwenden die Produktregel der Kombinatorik, Baumdiagramme, Variationen, Permutationen und Kombinationen. Binomialkoeffizienten, das Pascalsche Dreieck und der binomische Lehrsatz helfen bei Aufgaben zu Anagrammen, Ausschüssen, Codes und Händeschütteln."
---

## Grundprinzip des Zählens

:::teorema{#principio-fondamentale titolo="Grundprinzip des Zählens"}
Mit der Kombinatorik kannst du die Anzahl der Möglichkeiten einer Auswahl bestimmen, ohne alle Fälle einzeln aufzuschreiben. Oft trifft man eine Wahl in mehreren Schritten, zum Beispiel zuerst das T-Shirt und dann die Hose. Das grundlegende Zählprinzip gibt an, wie man die Anzahlen der Möglichkeiten aus den einzelnen Schritten miteinander verknüpft.

Eine Wahl wird in $k$ Schritten getroffen. Die erste Phase kann auf $n_1$ Wege durchgeführt werden; die zweite auf $n_2$ Wege, unabhängig vom Ergebnis der ersten; und so weiter, bis $k$-ste, die in $n_k$ Möglichkeiten, unabhängig von den Ergebnissen der vorhergehenden Phasen durchgeführt werden können. Die vollständige Wahl kann dann in
$$
n_1 \cdot n_2 \cdot \ldots \cdot n_k
$$
Ja, das ist gut. $3$ Hemden und $2$ Hosenpaare machen zum Beispiel $3 \cdot 2 = 6$ Outfits, da jedes der $3$ Hemden mit beiden Hosenpaaren getragen werden kann.
:::

:::definizione{#diagramma-albero titolo="Baumdiagramm"}
Ein **Baumdiagramm** ist das Design einer Wahl in mehreren Phasen. Von einem Startpunkt, der *root* genannt wird, erstreckt sich ein Zweig für jede Art und Weise, um die erste Stufe abzuschließen. Vom Ende jedes dieser Zweige, erstreckt sich ein Zweig für jede Weise, die zweite Stufe abzuschließen, und so weiter. Jeder Pfad von der Wurzel zum Endpunkt, der als *Blatt* bezeichnet wird, entspricht einer vollständigen Wahl, so dass die Anzahl der Wahlmöglichkeiten der Anzahl der Blätter entspricht.

Für Hemden $M_1$, $M_2$, $M_3$ und Hosenpaare $P_1$, $P_2$ gibt es $3$ Äste von der Wurzel und $2$ Äste von jedem dieser. Es gibt also $3 \cdot 2 = 6$ Blätter, wie das fundamentale Zählprinzip voraussagt.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,2;0,0 3,0;0,0 3,-2;3,2 6,2.6;3,2 6,1.4;3,0 6,0.6;3,0 6,-0.6;3,-2 6,-1.4;3,-2 6,-2.6" punti="0,0,pieno;3,2,pieno;3,0,pieno;3,-2,pieno;6,2.6,pieno;6,1.4,pieno;6,0.6,pieno;6,-0.6,pieno;6,-1.4,pieno;6,-2.6,pieno" etichette="2.8,2.45,M₁;2.8,0.45,M₂;2.8,-1.55,M₃;7,2.6,M₁ P₁;7,1.4,M₁ P₂;7,0.6,M₂ P₁;7,-0.6,M₂ P₂;7,-1.4,M₃ P₁;7,-2.6,M₃ P₂" xmin=-0.5 xmax=8 ymin=-3.2 ymax=3.2 titolo="Baumdiagramm für $3$ Oberteile und $2$ Hosen. Von jedem Oberteil gehen $2$ Äste aus, sodass es $3 \cdot 2 = 6$ Blätter gibt"}

Der Baum wird auch dann verwendet, wenn sich die Anzahl der Zweige von einem Knoten zum anderen ändert. In diesem Fall werden die Blätter nach Zweig gezählt.
:::

:::esempio{titolo="Ein Menü in drei Schritten"}
Ein Restaurant bietet $4$ erste, $5$ Sekunden und $3$ Desserts, und ein Menü besteht aus einer ersten, einer zweiten und einem Dessert. Jede Phase wird in der gleichen Anzahl von Möglichkeiten durchgeführt, wie die bisherigen Entscheidungen sind, also für das Prinzip sind die Menüs
$$
4 \cdot 5 \cdot 3 = 60 .
$$
Wenn Dessert optional ist, hat die dritte Stufe $4$ Ergebnisse, nämlich eine der drei Desserts oder kein Dessert. Die Anzahl der Mahlzeiten ist dann $4 \cdot 5 \cdot 4 = 80$.
:::

:::teorema{#principio-somma titolo="Additionsprinzip"}
A-male Fälle werden in Gruppen aufgeteilt, die nicht in gemeinsamen Fällen sind. Dann ist die Gesamtzahl der Fälle die Summe der Fälle der einzelnen Gruppen. In Symbolen wird mit $|A|$ Anzahl der Elemente eines endlichen Satzes $A$; wenn $A$ und $B$ sind endliche Sätze *ausgenommen*, d.h. mit $A \cap B = \varnothing$, ist gültig
$$
|A \cup B| = |A| + |B| .
$$
So gibt es $3$ Direktzüge und $2$ Busse von einer Stadt zur anderen. Wer nur ein Fahrzeug wählt, hat $3 + 2 = 5$ Möglichkeiten, weil eine Reise nicht zusammen mit dem Zug und dem Bus sein kann.
:::

:::esempio{titolo="Summe und Produkt in derselben Aufgabe"}
Die Zeichen aus einem, zwei oder drei Buchstaben, die zwischen $A$, $B$, $C$, mit zulässigen Wiederholungen ausgewählt wurden, sind zu zählen. Die Abkürzungen unterschiedlicher Länge bilden getrennte Gruppen, so dass sie getrennt gezählt werden und dann addieren. Für jede Länge wird jede Position in $3$ Möglichkeiten gefüllt, also für das Grundprinzip sind die Zeichen eines Buchstabens $3$, die zwei Buchstaben sind $3 \cdot 3 = 9$ und die drei Buchstaben sind $3 \cdot 3 \cdot 3 = 27$. Für das Prinzip der Summe sind die Abkürzungen in allen
$$
3 + 9 + 27 = 39 .
$$
:::

:::attenzione
Das Grundprinzip gilt, wenn jede Phase die gleiche Anzahl von Ergebnissen hat, unabhängig davon, wie die vorangegangenen Phasen verlaufen. Eine Münze wird geworfen: Wenn Kopf herauskommt ($T$), dann wird eine Würfelwürfel, wenn Kreuz herauskommt ($C$), dann wird die Münze wieder geworfen. Die zweite Phase hat $6$ Ergebnisse nach Kopf und $2$ Ergebnisse nach Kreuz, so dass das Produkt $2 \cdot 6$ ein falsches Ergebnis liefert. Die Blätter des Baumes zählen Zweige nach Zweig, und die Ergebnisse sind $6 + 2 = 8$.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,1.5;0,0 3,-2.2;3,1.5 6,3.5;3,1.5 6,2.7;3,1.5 6,1.9;3,1.5 6,1.1;3,1.5 6,0.3;3,1.5 6,-0.5;3,-2.2 6,-1.7;3,-2.2 6,-2.7" punti="0,0,pieno;3,1.5,pieno;3,-2.2,pieno;6,3.5,pieno;6,2.7,pieno;6,1.9,pieno;6,1.1,pieno;6,0.3,pieno;6,-0.5,pieno;6,-1.7,pieno;6,-2.7,pieno" etichette="2.8,1.95,T;2.8,-1.75,C;6.4,3.5,1;6.4,2.7,2;6.4,1.9,3;6.4,1.1,4;6.4,0.3,5;6.4,-0.5,6;6.4,-1.7,T;6.4,-2.7,C" xmin=-0.5 xmax=7.2 ymin=-3.2 ymax=4 titolo="Nach Kopf gibt es $6$ Äste und nach Zahl $2$. Damit gibt es $6 + 2 = 8$ Ergebnisse"}

:::

:::osservazione{#insiemi-non-disgiunti titolo="Gruppen mit gemeinsamen Fällen"}
Wenn die beiden Gruppen gemeinsam Fälle haben, zählt die Summe $|A| + |B|$ die Elemente von $A \cap B$ zweimal. Um die Anzahl zu korrigieren, subtrahieren Sie einmal die Anzahl dieser Elemente:
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Unter den Zahlen von $1$ bis $30$, die Zahl teilbar durch $2$ ist $15$, die Zahl teilbar durch $3$ ist $10$, und die Zahl teilbar durch beide, das heißt, durch $6$, ist $5$. Die Zahl ist also durch $2$ oder $3$ teilbar, $15 + 10 - 5 = 20$.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:10;ab:5;b:5" titolo="Bei den Zahlen von $1$ bis $30$ enthält $A$ die $15$ Vielfachen von $2$ und $B$ die $10$ Vielfachen von $3$. Die $5$ Vielfachen von $6$ liegen in $A \cap B$, also gilt $|A \cup B| = 10 + 5 + 5 = 20$"}

:::

## Variationen ohne Wiederholung

:::definizione{#disposizioni-semplici titolo="Variationen ohne Wiederholung"}
Viele Probleme beinhalten die Auswahl einiger Objekte und die Anordnung in Ordnung, wie bei der Aufnahme der Top drei Finisher in einem Rennen. Angenommen, es gibt $n$ verschiedene Objekte und eine natürliche Zahl $k$ mit $1 \leq k \leq n$. Bei $n$ Objekten und einer Auswahlgröße von $k$ ist eine **geordnete Auswahl ohne Wiederholung** eine Folge von $k$ Objekten, die aus den $n$ Objekten ausgewählt wurden, alle voneinander getrennt. Zwei Auswahlen sind unterschiedlich, wenn sie unterschiedliche Objekte enthalten oder wenn sie dieselben Objekte in einer anderen Reihenfolge enthalten. Die Anzahl der bestellten Auswahlen ohne Wiederholung wird mit $D_{n,k}$ bezeichnet.

Mit den Buchstaben $A$, $B$ und $C$ mit $k = 2$ werden die bestellten Auswahlen ohne Wiederholung
$$
AB, \quad AC, \quad BA, \quad BC, \quad CA, \quad CB ,
$$
$D_{3,2} = 6$. Die Folgen $AB$ und $BA$ sind unterschiedlich, da sie die gleichen Buchstaben in einer anderen Reihenfolge enthalten.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,2.2;0,0 3,0;0,0 3,-2.2;3,2.2 6,2.7;3,2.2 6,1.7;3,0 6,0.5;3,0 6,-0.5;3,-2.2 6,-1.7;3,-2.2 6,-2.7" punti="0,0,pieno;3,2.2,pieno;3,0,pieno;3,-2.2,pieno;6,2.7,pieno;6,1.7,pieno;6,0.5,pieno;6,-0.5,pieno;6,-1.7,pieno;6,-2.7,pieno" etichette="2.8,2.65,A;2.8,0.45,B;2.8,-1.75,C;6.6,2.7,AB;6.6,1.7,AC;6.6,0.5,BA;6.6,-0.5,BC;6.6,-1.7,CA;6.6,-2.7,CB" xmin=-0.5 xmax=7.5 ymin=-3.2 ymax=3.2 titolo="Baumdiagramm der Variationen ohne Wiederholung von $A$, $B$, $C$ der Länge $2$. Für den ersten Buchstaben gibt es $3$ Möglichkeiten, für den zweiten bleiben $2$, also $D_{3,2} = 3 \cdot 2 = 6$"}

:::

::::teorema{#numero-disposizioni-semplici titolo="Anzahl der Variationen ohne Wiederholung"}
Für $1 \leq k \leq n$ ist die Anzahl der bestellten Auswahlen von $n$ Objekten, die $k$ auf einmal ohne Wiederholung genommen wurden, das Produkt von $k$ aufeinander folgenden natürlichen Zahlen in abnehmender Reihenfolge, beginnend mit $n$:
$$
D_{n,k} = n \cdot (n - 1) \cdot (n - 2) \cdot \ldots \cdot (n - k + 1) .
$$
Zum Beispiel, in einem Rennen mit $10$ Athleten, die Anzahl der möglichen Podiumsplätze, das heißt, bestellt Dreifachen von Gold, Silber und Bronze Medaillengewinner, ist $D_{10,3} = 10 \cdot 9 \cdot 8 = 720$. Der letzte Faktor ist $n - k + 1 = 10 - 3 + 1 = 8$.

:::dimostrazione
Füllen Sie die $k$ Positionen in der Reihenfolge jeweils einzeln und wenden Sie das Grundzählprinzip an. Die erste Position kann mit jedem der $n$ Objekte gefüllt werden, so dass es $n$ Möglichkeiten gibt. Die Objekte müssen unterschiedlich sein, so bleiben $n - 1$ Objekte für die zweite Position, welche Objekt zuerst gewählt wurde. Für die dritte Position $n - 2$ bleiben, und so weiter. Vor dem Befüllen der $k$. Position wurden bereits $k - 1$ Objekte verwendet, so dass $n - (k - 1) = n - k + 1$ verbleiben. Die Anzahl der Ergebnisse in jeder Phase ist unabhängig von den vorherigen Entscheidungen, so dass nach dem Grundprinzip der Zählung die Anzahl der Folgen ist $n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)$.
:::
::::

:::esempio{titolo="Dreistellige Zahlen mit verschiedenen Ziffern"}
Zählen Sie die dreistelligen natürlichen Zahlen, deren Ziffern alle verschieden sind. Die Hunderten Ziffern müssen sich von $0$ unterscheiden, da sonst die Zahl nur zwei Ziffern hätte, so dass sie auf $9$ Arten gewählt werden kann. Die Zehnerzahl unterscheidet sich von der Hundertzahl und kann $0$ sein, also gibt es $9$ Wahlmöglichkeiten. Die Ziffern der Einheiten unterscheiden sich von beiden Ziffern, die bereits verwendet wurden, so dass $8$ Wahlmöglichkeiten bestehen. Nach dem Grundprinzip der Zählung ist die Gesamtsumme
$$
9 \cdot 9 \cdot 8 = 648 .
$$
Diese Zahl stimmt mit $D_{10,3} - D_{9,2} = 720 - 72 = 648$ überein, da wir aus den $720$ Folgen von drei verschiedenen Ziffern die $72$ subtrahieren, die mit $0$ beginnen.
:::

## Variationen mit Wiederholung

:::definizione{#disposizioni-ripetizione titolo="Variationen mit Wiederholung"}
In einem PIN-Code kann die gleiche Zahl mehrmals erscheinen. Angenommen, es gibt $n$ verschiedene Objekte und eine natürliche Zahl $k \geq 1$. Bei $n$ Objekten und einer Auswahlgröße von $k$ ist eine **geordnete Auswahl mit Wiederholung** eine Folge von $k$ Objekten, die aus den $n$ Objekten ausgewählt werden, in der jedes Objekt mehr als einmal erscheinen kann. Die Anzahl der bestellten Auswahlen mit Wiederholung wird mit $D'_{n,k}$ bezeichnet. Da Objekte wiederholen können, kann die Auswahlgröße $k$ $n$ überschreiten.

Mit den Buchstaben $A$ und $B$ mit $k = 3$ werden die bestellten Auswahlen mit Wiederholung
$$
AAA, \quad AAB, \quad ABA, \quad ABB, \quad BAA, \quad BAB, \quad BBA, \quad BBB ,
$$
$D'_{2,3} = 8$.
:::

::::teorema{#numero-disposizioni-ripetizione titolo="Anzahl der Variationen mit Wiederholung"}
Für alle $n \geq 1$ und $k \geq 1$
$$
D'_{n,k} = n^k .
$$
Zum Beispiel ist die Anzahl der PINs mit $4$ Ziffern, so dass $0$ auch in der ersten Position, $D'_{10,4} = 10^4 = 10\,000$. Die Anzahl der Ergebnisfolgen von $3$ Rollen einer Stanze beträgt $D'_{6,3} = 6^3 = 216$.

:::dimostrazione
Füllen Sie die $k$ Positionen eins nach dem anderen. Jedes Objekt kann wiederholt werden, so dass jede Position auf $n$ Weisen ausgefüllt werden kann, unabhängig von den Objekten in den vorhergehenden Positionen. Nach dem Grundprinzip der Zählung ist die Anzahl der Folgen $n \cdot n \cdot \ldots \cdot n$, mit $k$ Faktoren, oder $n^k$.
:::
::::

:::attenzione
In der Formel $n^k$ ist die Basis die Anzahl der möglichen Ergebnisse für *jede* Position und der Exponent die Anzahl der Positionen. Wenn eine Würfel $4$ mal gerollt wird, hat jede Rolle $6$ Ergebnisse, so dass die Anzahl der Folgen $6^4 = 1296$ ist. $4^6 = 4096$ Zählungen von $6$ Positionen mit jeweils $4$ Ergebnissen.
:::

:::esempio{titolo="Codes mit Buchstaben und Ziffern"}
Ein Passwort besteht aus $3$ Buchstaben, die in einem Alphabet von $26$ Buchstaben ausgewählt wurden, gefolgt von $2$ Ziffern; Buchstaben und Zahlen können wiederholt werden. Die Buchstaben bilden eine Wiederholung von $26$ Objekten der Klasse $3$ und die Zahlen eine Wiederholung von $10$ Objekten der Klasse $2$. Für das Grundprinzip sind Passwörter
$$
26^3 \cdot 10^2 = 17\,576 \cdot 100 = 1\,757\,600 .
$$
Wenn die $3$ Buchstaben anders sein müssen, wird der Buchstabenteil zu einer bestellten Auswahl ohne Wiederholung, und die Anzahl der Passwörter ist $D_{26,3} \cdot 10^2 = 26 \cdot 25 \cdot 24 \cdot 100 = 1\,560\,000$.
:::

:::osservazione{#numero-sottoinsiemi titolo="Anzahl der Teilmengen einer Menge"}
Lassen $S$ ein Menge mit $n$ Elementen sein. Eine Teilmenge von $S$ wird durch die Antwort auf die Frage "Dieses Element gehört der Teilmenge?" bestimmt, die für jeden der $n$ Elemente wiederholt wird. Die Folgen von $n$ Antworten sind geordnete Auswahlen mit Wiederholung von $2$ Objekten, die $n$ auf einmal aufgenommen wurden, so dass die Anzahl der Teilmengen von $S$, einschließlich des leeren Satzes und $S$ selbst,
$$
D'_{2,n} = 2^n .
$$
Für $S = \{a, b, c\}$ gibt es $2^3 = 8$ Teilmengen: $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a, b\}$, $\{a, c\}$, $\{b, c\}$, $\{a, b, c\}$. Das binomiale Theorem gibt die gleiche Anzahl.
:::

## Permutationen ohne Wiederholung und Fakultät

:::definizione{#permutazioni-semplici titolo="Permutationen ohne Wiederholung"}
Wenn *alle* die verfügbaren Objekte in Ordnung angeordnet sind, wie zum Beispiel $5$ Bücher auf einem Regal, enthält die Folge jedes Objekt genau einmal. Eine **einfache Permutation** von $n$ Unterschiedliche Objekte ist eine einfache Anordnung von $n$ Klassenobjekte $n$, d.h. eine Ordnung aller $n$ Gegenstände. Die Anzahl der Permutationen von verschiedenen Objekten wird durch $P_n$ bezeichnet. Die Permutationen der Buchstaben $A$, $B$, $C$ sind
$$
ABC, \quad ACB, \quad BAC, \quad BCA, \quad CAB, \quad CBA ,
$$
$P_3 = 6$.
:::

:::definizione{#fattoriale titolo="Fakultät"}
Für eine natürliche Zahl $n \geq 1$, die **faktorial** von $n$, lesen "$n$ faktorial", ist das Produkt der natürlichen Zahlen von $1$ bis $n$:
$$
n! = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1 .
$$
Die $0! = 1$; der Grund für diese Wahl ist in der Formel der Bestimmungen mit den Bauernhöfen. Die ersten Werte sind:
$$
1! = 1, \quad 2! = 2, \quad 3! = 6, \quad 4! = 24, \quad 5! = 120, \quad 6! = 720, \quad 7! = 5040 ,
$$
und Faktoriale sehr schnell wachsen; zum Beispiel, $10! = 3\,628\,800$. Die Definition gibt die Beziehung $n! = n \cdot (n - 1)!$ für $n \geq 1$ an, die zur Vereinfachung der Quotienten verwendet werden kann. Zum Beispiel
$$
\frac{8!}{6!} = \frac{8 \cdot 7 \cdot 6!}{6!} = 8 \cdot 7 = 56 ,
\qquad
\frac{(n + 1)!}{(n - 1)!} = (n + 1) \cdot n \quad \text{für } n \geq 1 .
$$
:::

::::teorema{#numero-permutazioni titolo="Anzahl der Permutationen ohne Wiederholung"}
Für jeden $n \geq 1$ ist die Anzahl der Permutationen von $n$ verschiedenen Objekten
$$
P_n = n! .
$$
So können $5$ verschiedene Bücher auf einem Regal in $5! = 120$ Möglichkeiten angeordnet werden und $7$ Personen können $7! = 5040$ Möglichkeiten aufstellen.

:::dimostrazione
Eine Permutation ist eine einfache Anordnung der Klasse $n$. Für das Theorem über die Anzahl der Variationen ohne Wiederholung mit $k = n$ ist der letzte Faktor $n - n + 1 = 1$, also
$$
P_n = D_{n,n} = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1 = n! .
$$
:::
::::

::::teorema{#disposizioni-fattoriali titolo="Variationen ohne Wiederholung mit Fakultäten"}
Für $1 \leq k \leq n$ gilt
$$
D_{n,k} = \frac{n!}{(n - k)!} .
$$
Diese Form ist in Gleichungen mit unbekannter $n$ und in Beweisen praktisch. Zum Beispiel $D_{7,3} = \dfrac{7!}{4!} = 7 \cdot 6 \cdot 5 = 210$. Mit $k = n$ ergibt die Formel $D_{n,n} = \dfrac{n!}{0!}$, und dieser Wert entspricht $P_n = n!$ genau, weil wir $0! = 1$ gesetzt haben.

:::dimostrazione
Die Idee ist, das Produkt $n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)$ auf $1$ zu erweitern. Wir multiplizieren und teilen mit $(n - k)! = (n - k) \cdot (n - k - 1) \cdot \ldots \cdot 1$:
$$
\begin{aligned}
D_{n,k} &= \frac{n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1) \cdot (n - k) \cdot \ldots \cdot 1}{(n - k) \cdot \ldots \cdot 1} \\[6pt]
&= \frac{n!}{(n - k)!} .
\end{aligned}
$$
Der Zähler enthält alle natürlichen Zahlen von $n$ bis $1$, also entspricht er $n!$.
:::
::::

:::osservazione{#permutazioni-circolari titolo="Kreisförmige Anordnungen"}
Es gibt $n$ Personen um einen runden Tisch herum, und es gelten zwei gleiche Bestimmungen, die sich durch eine Rotation unterscheiden, weil jeder die gleichen Nachbarn rechts und links hat. Es wird der Platz einer Person festgelegt; die anderen $n - 1$ Plätze in $(n - 1)!$ Möglichkeiten, und jede Anordnung um den Tisch erhalten Sie auf diese Weise nur einmal. Die **Rund-Permutationen** von $n$ Objekten sind somit
$$
(n - 1)! = \frac{n!}{n} .
$$
Für $4$ Personen ist die Zahl $3! = 6$. Die $4! = 24$ Reihen sind bei $4$ bis $4$ zusammengefasst, da die $4$ Drehungen einer Anordnung die gleiche Anordnung um den Tisch geben.

::grafico{assi=0 uguale=1 legenda=0 curve="1.5*cos(t),1.5*sin(t),0,6.29;5+1.5*cos(t),1.5*sin(t),0,6.29" punti="0,1.5,pieno;-1.5,0,pieno;0,-1.5,pieno;1.5,0,pieno;5,1.5,pieno;3.5,0,pieno;5,-1.5,pieno;6.5,0,pieno" etichette="0,1.95,A;-1.95,0,B;0,-1.95,C;1.95,0,D;5,1.95,D;3.05,0,A;5,-1.95,B;6.95,0,C" xmin=-2.5 xmax=7.5 ymin=-2.5 ymax=2.5 titolo="Die Anordnungen unterscheiden sich nur durch eine Drehung. Gegen den Uhrzeigersinn ergibt sich jeweils $A$, $B$, $C$, $D$ und damit dieselbe zyklische Permutation am Tisch"}

:::

## Permutationen mit wiederholten Elementen

::::teorema{#permutazioni-ripetute titolo="Permutationen mit wiederholten Elementen"}
Die Anagramme eines Wortes mit wiederholten Buchstaben sind weniger als $n!$, weil der Austausch zweier gleicher Buchstaben kein neues Wort hervorbringt. Es werden $n$ Objekte in $r$ Gruppen aufgeteilt gegeben: Objekte aus einer Gruppe sind gleich, Objekte aus verschiedenen Gruppen sind unterschiedlich. Die erste Gruppe hat $n_1$ Objekte, die zweite $n_2$, und so weiter, mit $n_1 + n_2 + \ldots + n_r = n$. Die Anzahl der **Permutationen mit wiederholten Elementen** ist
$$
P_n^{(n_1, n_2, \ldots, n_r)} = \frac{n!}{n_1! \cdot n_2! \cdot \ldots \cdot n_r!} .
$$
Zum Beispiel hat das Wort $ANNA$ $4$ Buchstaben, mit $2$ Vorkommen von $A$ und $2$ Vorkommen von $N$, also hat es $\dfrac{4!}{2! \cdot 2!} = \dfrac{24}{4} = 6$ Anagramme:
$$
AANN, \quad ANAN, \quad ANNA, \quad NAAN, \quad NANA, \quad NNAA .
$$

:::dimostrazione
Die Idee ist, die gleichen Objekte zu unterscheiden und dann zu zählen, wie oft jede Folge erscheint. Die Objekte jeder Gruppe werden nummeriert, z. B. $A_1$, $A_2$, $N_1$, $N_2$, so dass alle $n$ Objekte voneinander getrennt werden; ihre Permutationen sind $n!$. Fixieren einer Permutation mit wiederholten Elementen, zum Beispiel $ANNA$. Die Permutationen der nummerierten Objekte, die diese Folge geben, wenn die Zahlen gelöscht werden, werden durch Permutieren der $n_1$ Objekte in der ersten Gruppe auf $n_1!$ Weisen, der $n_2$ Objekte in der zweiten Gruppe auf $n_2!$ Weisen usw. erhalten. Daher entspricht jede Permutation mit wiederholten Elementen nach dem Grundprinzip $n_1! \cdot n_2! \cdot \ldots \cdot n_r!$ Permutationen der nummerierten Objekte. Somit erfüllt die erforderliche Nummer $P$
$$
P \cdot n_1! \cdot n_2! \cdot \ldots \cdot n_r! = n! ,
$$
und Division gibt die Formel.
:::
::::

:::esempio{titolo="Anagramme von MATEMATICA"}
Das Wort $MATEMATICA$ hat $10$ Buchstaben: $3$ Vorkommen von $A$, $2$ Vorkommen von $M$, $2$ Vorkommen von $T$ und jeweils eine Vorkommen von $E$, $I$, $C$. Buchstaben, die nur einmal auftreten, tragen Faktoren von $1! = 1$ zum Nenner bei, so dass die Anzahl der Anagramme ist
$$
\frac{10!}{3! \cdot 2! \cdot 2!} = \frac{3\,628\,800}{6 \cdot 2 \cdot 2} = \frac{3\,628\,800}{24} = 151\,200 .
$$
:::

:::esempio{titolo="Wege auf einem Gitter"}
In einem Straßengitter geht es von der Kreuzung $O$ bis zur Kreuzung $P$, die $4$ Blocks rechts und $3$ Blocks oben ist, nur nach rechts ($D$) und nach oben ($A$). Jeder Mindestlängenweg ist eine $7$-Schritt-Folge mit $4$-Schritten $D$ und $3$-Schritten $A$; zum Beispiel ist der Weg der Abbildung $DDADAAD$. Im Gegensatz dazu beschreibt jede Folge mit $4$ Buchstaben $D$ und $3$ Buchstaben $A$ einen Pfad von $O$ bis $P$. Die Pfade sind also die Permutationen mit wiederholten Elementen dieser $7$ Buchstaben:
$$
\frac{7!}{4! \cdot 3!} = \frac{5040}{24 \cdot 6} = 35 .
$$

::grafico{assi=0 uguale=1 legenda=0 unicolore=1 linee="0,0 0,3;1,0 1,3;2,0 2,3;3,0 3,3;4,0 4,3;0,0 4,0;0,1 4,1;0,2 4,2;0,3 4,3" vettori="0,0,1,0;1,0,2,0;2,0,2,1;2,1,3,1;3,1,3,2;3,2,3,3;3,3,4,3" punti="0,0,pieno,O;4,3,pieno,P" xmin=-0.8 xmax=4.8 ymin=-0.6 ymax=3.6 titolo="Der Weg $DDADAAD$ von $O$ nach $P$. Jeder kürzeste Weg umfasst $4$ Schritte nach rechts und $3$ nach oben. Somit gibt es $\dfrac{7!}{4! \cdot 3!} = 35$ Wege"}

:::

## Kombinationen ohne Wiederholung

:::definizione{#combinazioni-semplici titolo="Kombinationen ohne Wiederholung"}
Bei einem Ausschuss aus $3$ Personen kommt es nur darauf an, wer dazugehört. Die Reihenfolge der Auswahl spielt keine Rolle. Gegeben seien $n$ verschiedene Objekte und eine natürliche Zahl $k$ mit $1 \leq k \leq n$. Eine **Kombination ohne Wiederholung** aus $n$ Objekten der Klasse $k$ ist eine Gruppe von $k$ verschiedenen Objekten, die aus den $n$ Objekten ohne Berücksichtigung der Reihenfolge ausgewählt werden. Es handelt sich also um eine Teilmenge mit $k$ Elementen der Menge der $n$ Objekte. Zwei Kombinationen sind verschieden, wenn sie sich in mindestens einem Objekt unterscheiden. Die Anzahl der Kombinationen ohne Wiederholung wird mit $C_{n,k}$ bezeichnet.

Mit den Buchstaben $A$, $B$, und $C$ mit $k = 2$ sind die Kombinationen ohne Wiederholung $\{A, B\}$, $\{A, C\}$, $\{B, C\}$, also $C_{3,2} = 3$. Es gibt $D_{3,2} = 6$ bestellte Auswahlen von der gleichen Größe, doppelt so viele, da jedes Paar Briefe in $2$ Bestellungen geschrieben werden kann.
:::

::::teorema{#numero-combinazioni titolo="Anzahl der Kombinationen ohne Wiederholung"}
Für $1 \leq k \leq n$ gilt
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)}{k!} = \frac{n!}{k! \, (n - k)!} .
$$
So ist beispielsweise die Zahl der Ausschüsse von $3$ Personen, die aus $8$
$$
C_{8,3} = \frac{8 \cdot 7 \cdot 6}{3!} = \frac{336}{6} = 56 .
$$

:::dimostrazione
Die Idee ist, die Bestimmungen auf zwei Arten zu zählen. Jede einfache Anordnung der Klasse $k$ wird in zwei Stufen aufgebaut: Zuerst wird die Gruppe der $k$ Objekte, d.h. eine Kombination, in $C_{n,k}$ Möglichkeiten ausgewählt; dann werden die $k$ ausgewählten Objekte in $P_k = k!$ Möglichkeiten, unabhängig von der Gruppe, sortiert. Für das Grundprinzip
$$
D_{n,k} = C_{n,k} \cdot k! ,
$$
$C_{n,k} = \dfrac{D_{n,k}}{k!}$. $D_{n,k} = \dfrac{n!}{(n - k)!}$ zu ersetzen, gibt die endgültige Form der Formel.
:::
::::

:::attenzione
Das Zählmodell ändert sich, wenn die ausgewählten Objekte unterschiedliche Rollen haben. Unter $8$ Menschen ist die Zahl der Ausschüsse mit $3$ Mitgliedern $C_{8,3} = 56$. Wenn ein Präsident, ein Vizepräsident und ein Sekretär gewählt werden, dann ist die Ordnung wichtig und die Anzahl der Entscheidungen beträgt $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$, oder $56 \cdot 3!$, da die Rollen in jedem Ausschuss auf $3! = 6$ Weisen zugewiesen werden können.
:::

:::esempio{titolo="Händeschütteln und Diagonalen"}
In einer Gruppe von $n$ Personen drückt jeder die Hand eines jeden der anderen einmal. Ein Handschlag wird durch das Paar von Personen, die sie austauschen, und die Reihenfolge der beiden Personen zählt nicht, so dass die Handgriffe sind
$$
C_{n,2} = \frac{n \, (n - 1)}{2} .
$$
Mit $5$ Menschen gibt es $\dfrac{5 \cdot 4}{2} = 10$ Händedrucke. Wenn die Menschen durch die Eckpunkte eines Pentagons dargestellt werden, ist jeder Handschlag eine Strecke, das zwei Eckpunkte verbindet, also eine Seite oder eine Diagonale.

::grafico{assi=0 uguale=1 legenda=0 linee="0,2 -1.902,0.618 -1.176,-1.618 1.176,-1.618 1.902,0.618 0,2;0,2 -1.176,-1.618;0,2 1.176,-1.618;-1.902,0.618 1.176,-1.618;-1.902,0.618 1.902,0.618;-1.176,-1.618 1.902,0.618" punti="0,2,pieno;-1.902,0.618,pieno;-1.176,-1.618,pieno;1.176,-1.618,pieno;1.902,0.618,pieno" etichette="0,2.4,A;-2.3,0.7,B;-1.4,-2,C;1.4,-2,D;2.3,0.7,E" xmin=-3 xmax=3 ymin=-2.5 ymax=2.8 titolo="Der Händedruck zwischen je zwei der $5$ Personen entspricht einer Strecke zwischen zwei der $5$ Eckpunkte. Es gibt $5$ Seiten und $5$ Diagonalen, insgesamt $\dfrac{5 \cdot 4}{2} = 10$"}

Die Diagonalen des Polygons mit $n$ Seiten sind die Strecken, die Paare der nicht-adjazenten Vertiken verbinden, so dass es $\dfrac{n \, (n - 1)}{2} - n = \dfrac{n \, (n - 3)}{2}$ Diagonalen gibt. Für ein Dekagon werden $\dfrac{10 \cdot 7}{2} = 35$ Diagonalen hergestellt.
:::

:::esempio{titolo="Ausschüsse aus zwei Gruppen"}
Eine Klasse besteht aus $5$ Jungen und $4$ Mädchen. Ein Ausschuss soll aus $2$ Jungen und $2$ Mädchen bestehen. Die Jungen kann man auf $C_{5,2} = 10$ Arten und die Mädchen unabhängig davon auf $C_{4,2} = 6$ Arten auswählen. Nach dem grundlegenden Zählprinzip gibt es $10 \cdot 6 = 60$ mögliche Ausschüsse.
:::

:::teorema{#combinazioni-ripetizione titolo="Kombinationen mit Wiederholung"}
In einer **Kombination mit Wiederholung** von $n$ Objekten der Klasse $k$ werden $k$ Objekte aus $n$ Typen ausgewählt, jeder Typ kann mehrmals ausgewählt werden und die Bestellung zählt nicht. Ihre Zahl ist
$$
C'_{n,k} = \binom{n + k - 1}{k} = \frac{(n + k - 1)!}{k! \, (n - 1)!} ,
$$
wobei das Symbol $\dbinom{n + k - 1}{k}$ der Zwei-Zweck-Koeffizient von $C_{n + k - 1, k}$ ist. Zum Beispiel besteht eine Eisbecher mit $4$ Bällen, die aus $3$ Geschmacksrichtungen mit zulässiger Wiederholung ausgewählt werden, aus $\dbinom{6}{4} = 15$ Möglichkeiten. Die Formel wird durch die Darstellung jeder Wahl mit $k$ Kugeln und $n - 1$ Gittern, die die Typen trennen: die Wahl von $2$ Kugeln des ersten Geschmacks, keine der zweiten und $2$ Kugeln des dritten wird $\bullet\bullet\,|\,|\,\bullet\bullet$ geschrieben. Eine Wahl entspricht somit einer Art und Weise, wie die $k$ Positionen der Kugeln zwischen $n + k - 1$ Positionen gelegt werden.
:::

## Binomialkoeffizienten und ihre Eigenschaften

:::definizione{#coefficiente-binomiale titolo="Binomialkoeffizient"}
Die Anzahl der Kombinationen tritt in vielen Formeln auf, so dass es seine eigene Notation hat. Bei den natürlichen Zahlen $n$ und $k$ mit $0 \leq k \leq n$ ist der **binomiale Koeffizient** "$n$ choose $k$"
$$
\binom{n}{k} = \frac{n!}{k! \, (n - k)!} .
$$
Für $k \geq 1$ entspricht es $C_{n,k}$, also zählt er die Teilmengen von $k$ Elementen eines Satzes mit $n$ Elementen. Wir haben auch
$$
\binom{n}{0} = \binom{n}{n} = 1 ,
\qquad
\binom{n}{1} = n ,
$$
und der Wert $\dbinom{n}{0} = 1$ zählt die eindeutige Teilmenge mit $0$ Elementen, die leere Zahl. In Berechnungen kann der Faktor $(n - k)!$ vor dem Multiplizieren abgebrochen werden. Zum Beispiel
$$
\binom{6}{2} = \frac{6 \cdot 5}{2 \cdot 1} = 15 ,
\qquad
\binom{9}{4} = \frac{9 \cdot 8 \cdot 7 \cdot 6}{4 \cdot 3 \cdot 2 \cdot 1} = 126 .
$$
:::

::::teorema{#binomiali-complementari titolo="Komplementäre Binomialkoeffizienten"}
Für $0 \leq k \leq n$ gilt
$$
\binom{n}{k} = \binom{n}{n - k} .
$$
Diese Eigenschaft vereinfacht die Berechnung, wenn $k$ nahe $n$ liegt. Zum Beispiel
$$
\binom{20}{18} = \binom{20}{2} = \frac{20 \cdot 19}{2} = 190 .
$$

:::dimostrazione
Wenden Sie die Definition auf die rechte Seite an. Da $n - (n - k) = k$, hat es
$$
\binom{n}{n - k} = \frac{n!}{(n - k)! \, \big( n - (n - k) \big)!} = \frac{n!}{(n - k)! \, k!} = \binom{n}{k} .
$$
Die Identität hat auch eine Zählung Interpretation. Die Auswahl der $k$ Elemente, die zu einer Teilmenge gehören, entspricht der Auswahl der $n - k$ Elemente, die ausgelassen wurden, so dass es so viele Teilmengen mit $k$ Elementen gibt wie $n - k$ Elemente.
:::
::::

::::teorema{#legge-stifel titolo="Pascalsche Rekursionsformel"}
Für $1 \leq k \leq n - 1$ gilt
$$
\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k} .
$$
Diese Identität berechnet Binomialkoeffizienten mit oberem Index $n$ von denen mit oberem Index $n - 1$ allein mit Addition. Zum Beispiel
$$
\binom{5}{2} = \binom{4}{1} + \binom{4}{2} = 4 + 6 = 10 .
$$

:::dimostrazione
Schreiben Sie die beiden Terme auf der rechten Seite mit einem gemeinsamen Nenner. Nach Definition
$$
\binom{n - 1}{k - 1} = \frac{(n - 1)!}{(k - 1)! \, (n - k)!} ,
\qquad
\binom{n - 1}{k} = \frac{(n - 1)!}{k! \, (n - 1 - k)!} .
$$
Da $k! = k \cdot (k - 1)!$ und $(n - k)! = (n - k) \cdot (n - k - 1)!$ ist der gemeinsame Nenner $k! \, (n - k)!$. Multiplizieren Sie den Zähler und Nenner des ersten Bruchs um $k$ und den des zweiten Teils um $n - k$:
$$
\begin{aligned}
\binom{n - 1}{k - 1} + \binom{n - 1}{k} &= \frac{k \cdot (n - 1)!}{k! \, (n - k)!} + \frac{(n - k) \cdot (n - 1)!}{k! \, (n - k)!} \\[6pt]
&= \frac{(k + n - k) \cdot (n - 1)!}{k! \, (n - k)!} \\[6pt]
&= \frac{n \cdot (n - 1)!}{k! \, (n - k)!} = \frac{n!}{k! \, (n - k)!} = \binom{n}{k} .
\end{aligned}
$$
:::
::::

:::osservazione{#stifel-significato titolo="Kombinatorische Bedeutung der Pascalschen Rekursionsformel"}
Fixieren Sie eines der $n$ Elemente, sagen $a$. Die Teilmengen mit $k$ Elementen fallen in zwei Gruppen, die $a$ enthalten und die nicht. Eine Teilmenge, die $a$ enthält, wird durch die anderen $k - 1$ Elemente bestimmt, die unter den $n - 1$ anderen $a$, also $\dbinom{n - 1}{k - 1}$ Teilmengen. Eine Teilmenge, die nicht $a$ enthält, hat alle $k$ Elemente unter $n - 1$, die nicht $a$ sind, also sind es $\dbinom{n - 1}{k}$ Teilmengen. Das Additionsprinzip gibt Pascal nun seine Identität. Für $n = 5$, $k = 2$ und die Elemente $a$, $b$, $c$, $d$, $e$ sind die Paare, die $a$ enthalten, $4$ und die, die sie nicht enthalten, sind $\dbinom{4}{2} = 6$.
:::

## Pascalsches Dreieck

:::definizione{#triangolo-tartaglia titolo="Pascalsches Dreieck"}
Das **Triangeln von Tartaglia** ist die dreieckige Tabelle der Zweinom-Koeffizienten: Zeile $n$ ab $n = 0$, enthält in der Reihenfolge der Zahlen
$$
\binom{n}{0}, \quad \binom{n}{1}, \quad \ldots, \quad \binom{n}{n} .
$$
Jede Reihe beginnt und endet mit $1$, seit $\dbinom{n}{0} = \dbinom{n}{n} = 1$. Durch Pascals Identität ist jeder andere Eintrag die Summe der beiden Einträge in der vorhergehenden Zeile unmittelbar darüber links und rechts. In Zeile $5$ ist der Eintrag $10$ beispielsweise die Summe aus $4$ und $6$ in Zeile $4$.

::grafico{assi=0 uguale=1 legenda=0 etichette="0,0,1;-0.55,-0.9,1;0.55,-0.9,1;-1.1,-1.8,1;0,-1.8,2;1.1,-1.8,1;-1.65,-2.7,1;-0.55,-2.7,3;0.55,-2.7,3;1.65,-2.7,1;-2.2,-3.6,1;-1.1,-3.6,4;0,-3.6,6;1.1,-3.6,4;2.2,-3.6,1;-2.75,-4.5,1;-1.65,-4.5,5;-0.55,-4.5,10;0.55,-4.5,10;1.65,-4.5,5;2.75,-4.5,1;-3.3,-5.4,1;-2.2,-5.4,6;-1.1,-5.4,15;0,-5.4,20;1.1,-5.4,15;2.2,-5.4,6;3.3,-5.4,1;-4.6,0,n = 0;-4.6,-0.9,n = 1;-4.6,-1.8,n = 2;-4.6,-2.7,n = 3;-4.6,-3.6,n = 4;-4.6,-4.5,n = 5;-4.6,-5.4,n = 6" segmenti="-1,-3.85,-0.65,-4.25;-0.1,-3.85,-0.45,-4.25" xmin=-5.5 xmax=4 ymin=-6 ymax=0.5 titolo="Zeilen $n = 0$ bis $n = 6$ des Pascalschen Dreiecks. Nach der Pascalschen Formel ist jede innere Zahl die Summe der beiden darüberstehenden Zahlen, etwa $4 + 6 = 10$"}

:::

:::esempio{titolo="Aufbau der Zeile 7"}
Zeile $6$ ist $1, \ 6, \ 15, \ 20, \ 15, \ 6, \ 1$. Das Hinzufügen von benachbarten Einträgen gibt die Inneneinträge der Zeile $7$ an:
$$
1 + 6 = 7, \quad 6 + 15 = 21, \quad 15 + 20 = 35, \quad 20 + 15 = 35, \quad 15 + 6 = 21, \quad 6 + 1 = 7 .
$$
Beim Hinzufügen von $1$ am Anfang und am Ende ergibt sich Zeile $7$ als $1, \ 7, \ 21, \ 35, \ 35, \ 21, \ 7, \ 1$. Die Definition kann verwendet werden, um einen Wert zu überprüfen: $\dbinom{7}{3} = \dfrac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$.
:::

:::osservazione{#proprieta-tartaglia titolo="Symmetrie und Zeilensummen"}
Jede Zeile des Dreiecks ist symmetrisch zu seinem Zentrum, weil $\dbinom{n}{k} = \dbinom{n}{n - k}$ für die Eigenschaften der zusätzlichen binomialen Koeffizienten. Die Summe der Zahlen in Zeile $n$ beträgt $2^n$: z. B. $1 + 4 + 6 + 4 + 1 = 16 = 2^4$ und $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64 = 2^6$. Diese Eigenschaft zeigt sich durch Newtons Binomie.
:::

## Binomischer Lehrsatz

::::teorema{#binomio-newton titolo="Binomischer Lehrsatz"}
Die Koeffizienten $(a + b)^2 = a^2 + 2ab + b^2$ und $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ bilden die Zeilen $2$ und $3$ des Pascal-Dreiecks. Der binomiale Satz besagt, dass dasselbe für jeden Exponenten gilt. Für jede natürliche Zahl $n$ und jedes Paar von reellen Zahlen $a$, $b$,
$$
(a + b)^n = \binom{n}{0} a^n + \binom{n}{1} a^{n - 1} b + \binom{n}{2} a^{n - 2} b^2 + \ldots + \binom{n}{n} b^n ,
$$
die mit dem Summationssymbol $\sum$ geschrieben wird als
$$
(a + b)^n = \sum_{k = 0}^{n} \binom{n}{k} a^{n - k} b^k .
$$
Das Symbol $\sum$ bezeichnet die Summe der erhaltenen Terme, indem man $k$ die Werte $0, 1, \ldots, n$ nimmt. In jedem Term entspricht die Summe der Exponenten von $a$ und $b$ $n$. Zeile $4$ des Dreiecks
$$
(a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4ab^3 + b^4 .
$$

:::dimostrazione
Zählen Sie die Möglichkeiten, um jeden Term zu erhalten, wenn Sie die $n$ Faktoren multiplizieren. Die Potenz $(a + b)^n$ ist das Produkt von $n$ Faktoren gleich $a + b$. Durch die Vertriebseigenschaft ist das Produkt die Summe aller Terme, die durch die Wahl von $a$ oder $b$ in jedem Faktor und Multiplikation der gewählten Buchstaben erhalten werden. $b$ in $k$ Faktoren und $a$ in den übrigen $n - k$ gibt den Term $a^{n - k} b^k$. Es tritt einmal für jede Art der Wahl der $k$ Faktoren, aus denen $b$ nehmen, nämlich $\dbinom{n}{k}$ mal. Summing über $k = 0, 1, \ldots, n$ gibt die Formel. Für $n = 3$ wird der Term $a b^2$ durch die Wahl $b$ in der ersten und zweiten Faktoren, in der ersten und dritten, oder in der zweiten und dritten, so dass es $\dbinom{3}{2} = 3$ mal.
:::
::::

:::esempio{titolo="Entwicklung mit einem negativen Glied"}
$(2x - 1)^4$ mit $a = 2x$ und $b = -1$ erweitern. Die Koeffizienten in Zeile $4$ sind $1, 4, 6, 4, 1$, also
$$
\begin{aligned}
(2x - 1)^4 &= (2x)^4 + 4 \, (2x)^3 (-1) + 6 \, (2x)^2 (-1)^2 + 4 \, (2x) (-1)^3 + (-1)^4 \\[6pt]
&= 16x^4 - 32x^3 + 24x^2 - 8x + 1 .
\end{aligned}
$$
Da $b = -1$ hat der Term $b^k$ das Vorzeichen $(-1)^k$, so dass die Zeichen wechseln.
:::

:::attenzione
In den Befugnissen von $b$ und $a$ gilt der Exponent auch für das Zeichen und den Koeffizienten. In der Erweiterung von $(2x - 1)^4$ ist das zweite Glied $4 \, (2x)^3 (-1) = -32x^3$. Schreiben $4 \cdot 2x^3$ anstelle von $4 \, (2x)^3$ würde geben $8x^3$, da der Exponent $3$ dann nur auf $x$ und nicht auf den Koeffizienten $2$ gelten würde.
:::

:::teorema{#termine-generale titolo="Allgemeines Glied der Entwicklung"}
Ein individueller Term einer Erweiterung kann ohne die anderen zu schreiben gefunden werden. In der Erweiterung von $(a + b)^n$ in monoton fallenden Potenzen von $a$ ist der Term in Position $k + 1$
$$
T_{k + 1} = \binom{n}{k} a^{n - k} b^k ,
\qquad
0 \leq k \leq n .
$$
Der Wert $k$ ist der Exponent von $b$. Zum Beispiel wird der Koeffizient $x^3$ in der Ausdehnung von $(x + 2)^5$ erhalten, wenn der Exponent von $x$ $5 - k = 3$ ist, d.h. für $k = 2$ und gleich
$$
\binom{5}{2} \cdot 2^2 = 10 \cdot 4 = 40 .
$$
Der Term ist somit $40x^3$, die dritte Bezeichnung in der Expansion.
:::

:::esempio{titolo="Von x unabhängiges Glied"}
Bestimmen Sie den Term unabhängig von $x$ in der Erweiterung von $\left( x^2 + \dfrac{2}{x} \right)^6$, für $x \neq 0$. Mit $a = x^2$ und $b = \dfrac{2}{x} = 2x^{-1}$ ist das allgemeine Glied
$$
T_{k + 1} = \binom{6}{k} \left( x^2 \right)^{6 - k} \left( 2x^{-1} \right)^k = \binom{6}{k} \, 2^k \, x^{12 - 2k - k} = \binom{6}{k} \, 2^k \, x^{12 - 3k} .
$$
Der Term ist unabhängig von $x$, wenn der Exponent Null ist, das heißt, $12 - 3k = 0$, also $k = 4$. Die erforderliche Frist ist
$$
T_5 = \binom{6}{4} \cdot 2^4 = 15 \cdot 16 = 240 .
$$
:::

::::teorema{#somma-binomiali titolo="Summe der Binomialkoeffizienten"}
Für jede natürliche Zahl $n$,
$$
\binom{n}{0} + \binom{n}{1} + \ldots + \binom{n}{n} = 2^n ,
$$
und für $n \geq 1$ haben wir auch
$$
\binom{n}{0} - \binom{n}{1} + \binom{n}{2} - \ldots + (-1)^n \binom{n}{n} = 0 .
$$
Die erste Identität besagt, dass die Summe aus Zeile $n$ des Dreiecks von Pascal $2^n$ ist. Da $\dbinom{n}{k}$ Teilmengen von $k$ Elementen zählt, zählt dieselbe Identität alle Teilmengen einer Gruppe mit $n$ Elementen, in Übereinstimmung mit der Teilmenge, die aus geordneten Selektionen mit Wiederholungen gewonnen wird. Für $n = 4$ gilt $1 - 4 + 6 - 4 + 1 = 0$.

:::dimostrazione
Das Binomialtheorem für bestimmte Werte von $a$ und $b$ anwenden. Mit $a = b = 1$, jede Potenz von $a$ und $b$ entspricht $1$, so
$$
2^n = (1 + 1)^n = \sum_{k = 0}^{n} \binom{n}{k} .
$$
Mit $a = 1$ und $b = -1$ entspricht der Term in Position $k + 1$ $\dbinom{n}{k} (-1)^k$, also
$$
0 = 0^n = (1 - 1)^n = \sum_{k = 0}^{n} (-1)^k \binom{n}{k} ,
$$
$0^n = 0$ seit $n \geq 1$.
:::
::::

## Zählaufgaben

:::osservazione{#scelta-modello titolo="Das passende Modell erkennen"}
Das Zählmodell hängt von den Antworten auf drei Fragen zum Problem ab: Zählt die Reihenfolge der ausgewählten Objekte? Können sich die Gegenstände wiederholen? Wird alles verfügbare Objekte verwendet?

| Reihenfolge | Wiederholung | Modell | Anzahl |
| --- | --- | --- | --- |
| ja | nein | Variationen ohne Wiederholung | $D_{n,k} = \dfrac{n!}{(n - k)!}$ |
| ja | ja | Variationen mit Wiederholung | $D'_{n,k} = n^k$ |
| ja, alle Objekte | nein | Permutationen | $P_n = n!$ |
| nein | nein | Kombinationen ohne Wiederholung | $C_{n,k} = \dbinom{n}{k}$ |
| nein | ja | Kombinationen mit Wiederholung | $C'_{n,k} = \dbinom{n + k - 1}{k}$ |

Ein Podiumsfinale ist zum Beispiel eine geordnete Auswahl ohne Wiederholung, eine PIN ist eine geordnete Auswahl mit Wiederholung und eine fünfseitige Fußballmannschaft ist eine ungeordnete Auswahl ohne Wiederholung. Ein Problem mit Einschränkungen ist oft in Phasen oder Fälle unterteilt, und in jedem Teil wird das passende Modell verwendet.
:::

:::esempio{titolo="Anagramme mit Nebenbedingungen"}
Das Wort $LIBRO$ hat $5$ verschiedene Buchstaben, also $5! = 120$ Anagramme. Anagramme, die mit einem Konsonanten beginnen und enden, zählen in drei Phasen: Der erste Buchstabe wird zwischen den Konsonanten $L$, $B$, $R$ auf $3$ Weisen, der letzten zwischen den verbleibenden $2$ Konsonanten und $3$ Buchstaben auf $3! = 6$ Weisen bestellt. Die Anagramme sind also $3 \cdot 2 \cdot 6 = 36$.

Anagramme mit den Vokalen $I$, $O$ in der Nähe zählen, wenn man das Vokalpaar als einen Block betrachtet. Die zu bestellenden Objekte sind Block und $3$ Konsonanten, d.h. $4$ Objekte, die sich auf $4! = 24$ Arten bestellen; innerhalb des Blocks werden die Vokale auf $2! = 2$ Arten bestellt ($IO$ oder $OI$). Die Anagramme sind $24 \cdot 2 = 48$, die mit den getrennten Vokalen sind $120 - 48 = 72$.
:::

:::esempio{titolo="Ausschüsse mit mindestens einem Mitglied einer Gruppe"}
Von $6$ Jungen und $4$ Mädchen, wählen Sie ein Komitee von $3$ Personen mit mindestens einem Mädchen. Der umgekehrte Fall, keine Mädchen, ist leichter zu beschreiben, so zählen alle Ausschüsse und subtrahieren diejenigen, die ausschließlich aus Jungen:
$$
\binom{10}{3} - \binom{6}{3} = 120 - 20 = 100 .
$$
Die gleiche Zahl ergibt sich aus der Division der Ausschüsse in die einzelnen Fälle nach der Zahl der Mädchen und dem Additionsprinzip:
$$
\binom{4}{1} \binom{6}{2} + \binom{4}{2} \binom{6}{1} + \binom{4}{3} \binom{6}{0} = 4 \cdot 15 + 6 \cdot 6 + 4 \cdot 1 = 100 .
$$
:::

:::esempio{titolo="Vom Händeschütteln zur Personenzahl"}
Bei einem Treffen griff jeder die Hand an jedem der anderen einmal, und die Handgriffe waren $28$. Die Zahl $n$ der Menschen erfüllt
$$
\binom{n}{2} = \frac{n \, (n - 1)}{2} = 28 ,
\qquad
\text{also}
\qquad
n^2 - n - 56 = 0 .
$$
Die Lösungen der Gleichung sind $n = 8$ und $n = -7$. Die Zahl der Menschen ist eine natürliche Zahl größer oder gleich $2$, also gibt es $8$ Menschen.
:::
