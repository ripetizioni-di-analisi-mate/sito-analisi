---
titolo: "Kombinatorik"
sommario: "Auswahlmöglichkeiten und Anordnungen ohne Auflisten zählen. Wir nutzen die Produktregel, Permutationen, Variationen und Kombinationen und erkennen am Aufgabentext, welches Modell passt."
---

## Das grundlegende Zählprinzip

:::teorema{#principio-moltiplicazione titolo="Multiplikationsprinzip"}
Die Kombinatorik untersucht, auf wie viele Arten sich Objekte auswählen oder anordnen lassen, ohne jede Möglichkeit einzeln aufzuzählen. Das grundlegende Verfahren ist die **Produktregel**, auch fundamentales Zählprinzip genannt. Angenommen, eine Auswahl erfolgt in zwei Schritten. Für den ersten Schritt gibt es $m$ Möglichkeiten und in jedem dieser Fälle für den zweiten Schritt $n$ Möglichkeiten. Dann beträgt die Anzahl der Möglichkeiten für die gesamte Auswahl
$$
m \cdot n
$$
Ja, das ist gut. Das Prinzip gilt, weil jede der $m$ Entscheidungen der ersten Phase $n$ Entscheidungen der zweiten Stufe begleiten kann, so dass die vollständigen Entscheidungen $m$ Gruppen von $n$ Entscheidungen der zweiten Stufe bilden. Das Prinzip erstreckt sich auf mehr Stufen. Ein Restaurant bietet $3$ erste Kurse, $4$ Hauptgerichte und $2$ Desserts, so dass eine Mahlzeit, bestehend aus jeweils $3 \cdot 4 \cdot 2 = 24$ Möglichkeiten gewählt werden kann.
:::

:::esempio{#diagramma-ad-albero titolo="Baumdiagramm"}
Ein **Baumdiagramm** stellt die Phasenwahl pro Phase dar. Von einem Anfang an beginnen so viele Zweige, wie die Art und Weise der ersten Phase ist; vom Ende jedes Zweiges an beginnen so viele Zweige, wie die Art und Weise der zweiten Phase usw. Jeder Pfad vom Anfangspunkt bis zum Ende ist eine vollständige Wahl, so dass die Anzahl der Auswahlmöglichkeiten die Zahl der Endrunden ist. Mit $2$ ersten, Pasta und Reis, und $3$ Sekunden, Fleisch, Fisch und Gemüse, hat der Baum $2$ Zweige in der ersten Phase und $3$ Zweige aus jedem von ihnen, so dass die komplette Auswahl $2 \cdot 3 = 6$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=12 ymin=-0.8 ymax=5.8 linee="0,2.5 3,4;0,2.5 3,1;3,4 6,5;3,4 6,4;3,4 6,3;3,1 6,2;3,1 6,1;3,1 6,0" punti="0,2.5,pieno;3,4,pieno;3,1,pieno;6,5,pieno;6,4,pieno;6,3,pieno;6,2,pieno;6,1,pieno;6,0,pieno" etichette="1.9,4.3,pasta;2.1,0.35,riso;6.4,4.85,pasta e carne;6.4,3.85,pasta e pesce;6.4,2.85,pasta e verdure;6.4,1.85,riso e carne;6.4,0.85,riso e pesce;6.4,-0.15,riso e verdure" titolo="Baumdiagramm für $2$ erste und $3$ zweite Gänge. Es gibt $2 \cdot 3 = 6$ Pfade, einen pro Menü"}

Das Baumdiagramm ist auch dann nützlich, wenn die Anzahl der Entscheidungen einer Stufe von der Wahl abhängt, die in der vorhergehenden Phase getroffen wurde. In diesem Fall gilt das Prinzip der Vermehrung nicht unmittelbar, und die Endenden des Baumes werden gezählt.
:::

:::teorema{#principio-somma titolo="Additionsprinzip"}
Wenn sich die möglichen Entscheidungen in zwei Gruppen ohne gemeinsame Elemente teilen, dann sind die ersten mit $m$ Entscheidungen und die zweiten mit $n$ Entscheidungen in allen
$$
m + n .
$$
Der Grundsatz der Summe gilt, wenn *nur eine* die Wahl zwischen verschiedenen Alternativen; das Prinzip der Multiplikation gilt, wenn mehrere Entscheidungen nach dem anderen getroffen werden. Um von Rom nach Mailand zu fahren, kann eine Person einen der $5$ Morgenzüge oder einen der $3$ Flüge nehmen, so dass sie $5 + 3 = 8$ Möglichkeiten hat. Wenn Sie mit dem Zug von Rom nach Mailand und dann mit dem Bus von Mailand nach Como fahren, mit $4$ verfügbaren Bussen, sind es $5 \cdot 4 = 20$.
:::

## Fakultät und Permutationen

:::definizione{#fattoriale titolo="Fakultät"}
Der **faktor** einer natürlichen Zahl $n \geq 1$ ist das Produkt aller natürlichen Zahlen von $1$ bis $n$ und wird mit $n!$ angegeben:
$$
n! = n \cdot (n - 1) \cdot (n - 2) \cdots 2 \cdot 1 .
$$
Nach Vereinbarung, $0! = 1$. Die ersten Werte sind $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$ und $7! = 5040$. Die Faktoren wachsen schnell, aber wir können einen Quotient vereinfachen, ohne jedes Faktorial vollständig zu bewerten, weil $n! = n \cdot (n - 1)!$. Zum Beispiel
$$
\frac{8!}{6!} = \frac{8 \cdot 7 \cdot 6!}{6!} = 8 \cdot 7 = 56 .
$$
:::

:::definizione{#permutazioni-semplici titolo="Permutationen ohne Wiederholung"}
Eine **Permutation** von $n$ verschiedenen Objekten ist eine Art, sie in einer Reihe zu platzieren, d.h. eine Ordnung. Die Anzahl der Permutationen von $n$ Objekten ist
$$
P_n = n! .
$$
Die Formel folgt dem Multiplikationsprinzip. Es gibt $n$ Wahlmöglichkeiten für die erste Position, $n - 1$ Objekte für die zweite, $n - 2$ für die dritte, und so weiter, bis nur noch ein Objekt für die letzte Position bleibt. Permutationen zählen die Möglichkeiten, um Leute in der Reihe, Bücher auf einem Regal oder Prüfungen auf einem Zeitplan zu arrangieren. Fünf Personen können sich auf $P_5 = 5! = 120$ verschiedene Arten an einem Service-Zähler aufstellen.
:::

:::esempio{titolo="Permutationen dreier Buchstaben"}
Die Permutationen der Buchstaben $A$, $B$, $C$ sind $3! = 6$:
$$
ABC, \quad ACB, \quad BAC, \quad BCA, \quad CAB, \quad CBA .
$$
Die ersten beiden starten mit $A$, die nächsten zwei mit $B$ und die letzten beiden mit $C$. Sobald der erste Buchstabe fixiert ist, können die anderen beiden auf $2! = 2$ Weisen angeordnet werden, was $3 \cdot 2 = 6$ Permutationen ergibt.

::grafico{assi=0 uguale=1 xmin=-1 xmax=10 ymin=0 ymax=7 linee="0,3.5 3,5.5;3,5.5 6,6;3,5.5 6,5;0,3.5 3,3.5;3,3.5 6,4;3,3.5 6,3;0,3.5 3,1.5;3,1.5 6,2;3,1.5 6,1" punti="0,3.5,pieno;3,5.5,pieno;6,6,pieno;6,5,pieno;3,3.5,pieno;6,4,pieno;6,3,pieno;3,1.5,pieno;6,2,pieno;6,1,pieno" etichette="6.4,5.85,ABC;6.4,4.85,ACB;1.9,5.75,A;6.4,3.85,BAC;6.4,2.85,BCA;1.9,3.8,B;6.4,1.85,CAB;6.4,0.85,CBA;1.9,0.6,C" titolo="Permutationen von $A$, $B$, $C$ mit $3$ Ästen für den ersten Buchstaben, $2$ für den zweiten und $1$ für den dritten. Das ergibt $3 \cdot 2 \cdot 1 = 6$ Pfade"}

:::

:::osservazione{#vincoli-di-posizione titolo="Permutationen mit Nebenbedingungen"}
Wenn einige Gegenstände in der Nähe sein müssen, betrachten sie sich als ein Block. Wenn in einer Reihe von $5$ Personen Anna und Bruno müssen nebeneinander stehen, die Blockade von Anna und Bruno und die anderen $3$ Personen sind $4$ Elemente, die in $4!$ Möglichkeiten zu bestellen. In Block Anna und Bruno bestellen sich in $2!$ Möglichkeiten, also für das Prinzip der Multiplikation sind die Dateien
$$
4! \cdot 2! = 24 \cdot 2 = 48 .
$$
Wenn ein Objekt eine feste Position hat, müssen nur die anderen angeordnet werden. Wenn Anna zuerst stehen muss, gibt es $4! = 24$ Lineups.
:::

:::osservazione{#tavolo-rotondo titolo="Personen an einem runden Tisch"}
Um einen runden Tisch herum können zwei gleiche Bestimmungen betrachtet werden, die man mit einer Drehung von einander erhält, da beide beide die gleichen Nachbarn rechts und links haben. Mit dieser Vereinbarung wird der Platz einer Person festgelegt und die anderen $n - 1$ bestellt, so dass die Bestimmungen sind $(n - 1)!$. Sechs Freunde sitzen auf $5! = 120$ Wegen an einem runden Tisch. Wenn die Drehungen unterschiedlich sind, z. B. weil die Plätze nummeriert sind, sind $6! = 720$ vorgesehen.
:::

## Permutationen mit Wiederholung

:::teorema{#permutazioni-con-ripetizione titolo="Permutationen mit Wiederholung"}
Sie setzen sich in Reihe $n$ Objekte, von denen $k_1$ gleich sind, weitere $k_2$ sind gleich, und so weiter bis zu einer letzten Gruppe von $k_r$ gleichen Objekten, mit $k_1 + k_2 + \dots + k_r = n$. Die getrennten Dateien sind
$$
P_n^{(k_1, k_2, \dots, k_r)} = \frac{n!}{k_1! \cdot k_2! \cdots k_r!} .
$$
Wenn alle Objekte voneinander getrennt wären, wären die Dateien $n!$. Beim Austausch der $k_1$ gleichen Objekte der ersten Gruppe bleibt die Reihe gleich, und dieser Austausch beträgt $k_1!$; das gleiche gilt für die anderen Gruppen. Daher wird in $n!$ jede separate Reihe $k_1! \cdot k_2! \cdots k_r!$ Mal gezählt, und die Anzahl der getrennten Dateien wird durch Division für dieses Produkt erreicht. Mit $3$ roten und $2$ blauen Fahnen, die sich selbst von der gleichen Farbe, bilden sich
$$
\frac{5!}{3! \cdot 2!} = \frac{120}{12} = 10
$$
Getrennte Dateien.
:::

:::esempio{#anagrammi titolo="Anagramme"}
Ein **Anagramm** eines Wortes ist eine beliebige Reihe seiner Buchstaben, auch ohne Bedeutung. Wenn die Buchstaben alle verschieden sind, sind Anagramme die einfachen Permutationen der Buchstaben; wenn sich einige Buchstaben wiederholen, sind sie Permutationen mit Wiederholung.

- Das italienische Wort ROMA hat $4$ verschiedene Buchstaben und damit $4! = 24$ Anagramme.
- Das Wort CAMERA hat $6$ Buchstaben mit A wiederholt $2$ Mal, so dass es $\dfrac{6!}{2!} = 360$ Anagramme.
- Das Wort BANANA hat $6$ Buchstaben, mit A wiederholt $3$ Mal und N $2$ Mal, so hat es $\dfrac{6!}{3! \cdot 2!} = \dfrac{720}{12} = 60$ Anagramme.

Ein Buchstabe, der nur einmal vorkommt, würde den Faktor $1! = 1$ zum Nenner beitragen, so dass er vom Nenner weggelassen werden kann.
:::

## Variationen ohne Wiederholung

:::definizione{#disposizioni-semplici titolo="Variationen ohne Wiederholung"}
Eine **einfache Anordnung** von $n$ Getrennte Gegenstände, die zu $k$ zu $k$, mit $k \leq n$, ist eine Reihe von $k$ Verschiedene Objekte aus den $n$. Zwei Bestimmungen sind unterschiedlich, wenn sie verschiedene Objekte oder dieselben Objekte in unterschiedlicher Reihenfolge enthalten. Die Zahl der einfachen Bestimmungen ist
$$
D_{n,k} = n \cdot (n - 1) \cdot (n - 2) \cdots (n - k + 1) = \frac{n!}{(n - k)!} ,
$$
Das ist das Produkt von $k$ aufeinanderfolgenden Zahlen, die ab $n$ abfallen. Auch diese Formel folgt vom Prinzip der Multiplikation, weil der erste Platz in $n$ Möglichkeiten, die zweite in $n - 1$ Möglichkeiten und so weiter für $k$ Plätze. Die Bestimmungen zählen die verschiedenen Ranglisten, Poden und Ämter, die verschiedenen Personen zugeteilt werden. Mit $8$ Athleten im Rennen sind die Poden möglich $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-0.6 ymax=2.8 poligoni="0,0 2,0 2,1.5 0,1.5;3.5,0 5.5,0 5.5,1.5 3.5,1.5;7,0 9,0 9,1.5 7,1.5" etichette="0.75,0.55,8;4.25,0.55,7;7.75,0.55,6;2.6,0.55,·;6.1,0.55,·;0.45,1.95,1° posto;3.95,1.95,2° posto;7.45,1.95,3° posto" titolo="Möglichkeiten für die ersten drei Plätze bei $8$ Teilnehmenden ergeben $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$"}

:::

:::osservazione{#permutazioni-come-disposizioni titolo="Permutationen und Variationen"}
Wenn $k = n$ jede Anordnung alle Objekte verwendet, dann ist es eine Permutation, und tatsächlich $D_{n,n} = n! = P_n$. Die Formel mit den Bauernhöfen ergibt das gleiche Ergebnis dank der Konvention $0! = 1$, weil $\dfrac{n!}{0!} = n!$.
:::

:::esempio{#cifre-diverse titolo="Zahlen mit lauter verschiedenen Ziffern"}
Mit den Zahlen $1$, $2$, $3$, $4$, $5$ werden $D_{5,3} = 5 \cdot 4 \cdot 3 = 60$ Zahlen von $3$ verschiedenen Ziffern geschrieben, weil die Reihenfolge der Zahlen ($123$ und $321$ verschiedene Zahlen) zählt und keine Zahl wiederholt wird. Wenn es $0$ gibt, dann hat der erste Platz eine geringere Wahl, weil eine dreistellige Zahl nicht mit $0$ beginnt. Mit Zahlen von $0$ zu $9$ Die erste Ziffer wird zwischen den $9$ Ziffern von $1$ zu $9$, die zweite zwischen $9$ Restzahlen, einschließlich $0$, und die dritte zwischen $8$ Ich bin nicht hier. Die Zahlen von $3$ verschiedenen Zahlen sind also $9 \cdot 9 \cdot 8 = 648$.
:::

## Variationen mit Wiederholung

:::definizione{#disposizioni-con-ripetizione titolo="Variationen mit Wiederholung"}
Eine **Verlegung mit Wiederholung** von $n$ Objekten, die bei $k$ bis $k$ genommen wurden, ist eine Reihe von $k$ Plätzen, die jeweils von einem der $n$ Objekte besetzt sind, in denen das gleiche Objekt mehrmals erscheinen kann. In diesem Fall kann $k$ auch größer als $n$ sein. Die Zahl der Wiederholungsbestimmungen ist
$$
D'_{n,k} = n^k ,
$$
Denn jeder der $k$ Plätze ist unabhängig von anderen $n$-Wege besetzt, und nach dem Prinzip der Multiplikation werden $k$ Faktoren von $n$ multipliziert. Mit Wiederholungen zählen Codes, PINs und Passwörter, in denen sich ein Symbol wiederholen kann. Die NRP von $4$ Ziffern, jeweils $0$ bis $9$, betragen $10^4 = 10\,000$.
:::

:::esempio{#codici-e-totocalcio titolo="Codes und Tippspalten beim Fußballtoto"}
Wenn die Plätze nicht alle die gleiche Anzahl von Möglichkeiten haben, gilt das Prinzip der Multiplikation unmittelbar. Ein Code aus $2$ Buchstaben, die zwischen $21$ Buchstaben des italienischen Alphabets ausgewählt wurden, gefolgt von $3$ Ziffern, mit Buchstaben und Ziffern, die sich wiederholen können, besteht aus
$$
21^2 \cdot 10^3 = 441 \cdot 1000 = 441\,000
$$
Ja, das ist gut. Im italienischen Fußballbecken Totocalcio wird jedem Spiel eins der drei Symbole $1$, $X$ oder $2$ zugewiesen. Für $14$ Treffer sind $3^{14} = 4\,782\,969$ Einträge möglich.
:::

:::attenzione
Bei geordneten Auswahlen mit Wiederholung ist die Basis der Macht die Anzahl der verfügbaren Symbole und der Exponent die Anzahl der Positionen. Die Anzahl der Folgen von $3$ Münzumschlägen, mit Köpfen, die mit T und Randbereichen mit C gekennzeichnet sind, beträgt $2^3 = 8$, *nicht* $3^2 = 9$:
$$
TTT, \quad TTC, \quad TCT, \quad TCC, \quad CTT, \quad CTC, \quad CCT, \quad CCC .
$$

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-0.8 ymax=7.8 linee="0,3.5 3,5.5;0,3.5 3,1.5;3,5.5 6,6.5;3,5.5 6,4.5;3,1.5 6,2.5;3,1.5 6,0.5;6,6.5 9,7;6,6.5 9,6;6,4.5 9,5;6,4.5 9,4;6,2.5 9,3;6,2.5 9,2;6,0.5 9,1;6,0.5 9,0" punti="0,3.5,pieno;3,5.5,pieno;3,1.5,pieno;6,6.5,pieno;6,4.5,pieno;6,2.5,pieno;6,0.5,pieno;9,7,pieno;9,6,pieno;9,5,pieno;9,4,pieno;9,3,pieno;9,2,pieno;9,1,pieno;9,0,pieno" etichette="2.6,5.85,T;2.6,0.75,C;5.6,6.85,T;5.6,4.85,C;5.6,2.85,T;5.6,0.85,C;9.3,6.85,TTT;9.3,5.85,TTC;9.3,4.85,TCT;9.3,3.85,TCC;9.3,2.85,CTT;9.3,1.85,CTC;9.3,0.85,CCT;9.3,-0.15,CCC" titolo="Drei Münzwürfe mit $2$ Möglichkeiten bei jedem der $3$ Würfe ergeben $2^3 = 8$ Folgen"}

:::

## Kombinationen und Binomialkoeffizient

:::definizione{#combinazioni-semplici titolo="Kombinationen ohne Wiederholung"}
Eine **einfache Kombination** von $n$ Getrennte Gegenstände, die zu $k$ zu $k$, mit $k \leq n$, ist eine Gruppe von $k$ Verschiedene Objekte aus den $n$, ohne Berücksichtigung der Bestellung. Zwei Kombinationen sind nur unterschiedlich, wenn sie verschiedene Objekte enthalten. Die Anzahl der einfachen Kombinationen ist
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n!}{k! \, (n - k)!} .
$$
Teilen Sie durch $k!$, weil jede Gruppe von $k$ Objekten in allen $k!$ möglichen Bestellungen unter den bestellten Auswahlen erscheint, aber nur einmal unter den Kombinationen. Kombinationen zählen Ausschüsse, Teams, Kartenhände und Gruppen von Fragen aus einer Liste ausgewählt. Von $6$ Personen wählen Sie eine Delegation von $2$ Personen in
$$
C_{6,2} = \frac{6 \cdot 5}{2 \cdot 1} = 15
$$
Ja, das ist gut.
:::

:::definizione{#coefficiente-binomiale titolo="Binomialkoeffizient"}
Die Zahl $C_{n,k}$ auch mit dem Symbol $\dbinom{n}{k}$, das heißt "$n$ nach $k$"und es heißt **Binomialkoeffizient**:
$$
\binom{n}{k} = \frac{n!}{k! \, (n - k)!} = \frac{n \cdot (n - 1) \cdots (n - k + 1)}{k!} .
$$
Bei der manuellen Berechnung ist die zweite Form die schnellste, wobei $k$ Faktoren ab $n$ am Zähler und $k!$ am Nenner abfallen. Zum Beispiel
$$
\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \frac{720}{6} = 120 .
$$
:::

:::teorema{#proprieta-binomiale titolo="Eigenschaften des Binomialkoeffizienten"}
Die folgenden drei Gleichheiten halten für jede natürliche Zahl $n \geq 1$ und für jede $k$ so dass $0 \leq k \leq n$.

- $\dbinom{n}{0} = \dbinom{n}{n} = 1$, weil es nur eine Möglichkeit gibt, keine Objekte zu wählen und nur eine Möglichkeit, alle von ihnen zu wählen.
- $\dbinom{n}{1} = n$, denn die Wahl eines Objekts bedeutet, welches zu spezifizieren.
- $\dbinom{n}{k} = \dbinom{n}{n - k}$, weil die Wahl der $k$ Objekte zu nehmen entspricht der Wahl der $n - k$ Objekte zu verlassen.

Die dritte Eigenschaft heißt **symmetrie** und ermöglicht es, $k$ durch $n - k$ zu ersetzen, wenn $n - k$ kleiner ist. Zum Beispiel $\dbinom{20}{18} = \dbinom{20}{2} = \dfrac{20 \cdot 19}{2} = 190$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-1.6 ymax=5 poligoni="0,0 1.1,0 1.1,0.2 0,0.2;1.5,0 2.6,0 2.6,1.2 1.5,1.2;3,0 4.1,0 4.1,3 3,3;4.5,0 5.6,0 5.6,4 4.5,4;6,0 7.1,0 7.1,3 6,3;7.5,0 8.6,0 8.6,1.2 7.5,1.2;9,0 10.1,0 10.1,0.2 9,0.2" etichette="0.3,0.55,1;0.45,-0.5,0;1.8,1.55,6;1.95,-0.5,1;3.3,3.35,15;3.45,-0.5,2;4.8,4.35,20;4.95,-0.5,3;6.3,3.35,15;6.45,-0.5,4;7.8,1.55,6;7.95,-0.5,5;9.3,0.55,1;9.45,-0.5,6;9.4,-1.2,k" titolo="Koeffizienten $\dbinom{6}{k}$ für $k = 0, 1, \dots, 6$. Die Werte $1$, $6$, $15$, $20$, $15$, $6$, $1$ sind von links und rechts gelesen gleich, weil $\dbinom{6}{k} = \dbinom{6}{6 - k}$ gilt"}

:::

:::esempio{#strette-di-mano titolo="Händeschütteln und Spiele einer Turnierrunde"}
Wenn jedes der $n$ Menschen einmal mit jeder anderen Person die Hände schüttelt, entspricht jeder Handschlag einem Paar und die Ordnung innerhalb eines Paares spielt keine Rolle. Die Anzahl der Handshakes ist daher
$$
\binom{n}{2} = \frac{n \, (n - 1)}{2} .
$$
Mit $4$ Personen sind es $\dbinom{4}{2} = 6$, mit $10$ Personen sind es $\dfrac{10 \cdot 9}{2} = 45$. Das gleiche Konto gibt die Anzahl der Spiele einer einzigen italienischen Runde, in der jedes Team einmal zusammenkommt. Mit Hin- und Rückfahrt spielt jedes Teampaar zwei Spiele, eines im Haus jedes Teams, und dann zählt die Bestellung und die Spiele sind $D_{n,2} = n \, (n - 1)$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=4 ymin=-0.8 ymax=3.8 linee="0,0 3,0 3,3 0,3 0,0;0,0 3,3;3,0 0,3" punti="0,0,pieno;3,0,pieno;3,3,pieno;0,3,pieno" etichette="-0.45,-0.45,A;3.15,-0.45,B;3.15,3.2,C;-0.45,3.2,D" titolo="Vier Personen $A$, $B$, $C$, $D$. Jede Strecke steht für einen Händedruck. Insgesamt gibt es $\dbinom{4}{2} = 6$ Strecken"}

:::

:::esempio{#diagonali-di-un-poligono titolo="Diagonalen eines Vielecks"}
Eine **diagonale** eines Polygons ist eine Strecke, das zwei nicht aufeinander folgende Eckpunkte verbindet. In einem Polygon mit $n$ Eckpunkten verbinden sich $\dbinom{n}{2}$ Strecken zu Paaren von Eckpunkten, und $n$ dieser Strecken sind Seiten. Die Anzahl der Diagonalen ist daher
$$
\binom{n}{2} - n = \frac{n \, (n - 1)}{2} - n = \frac{n \, (n - 3)}{2} .
$$
Das gleiche Ergebnis ergibt sich aus der Feststellung, dass bei jedem Gipfel $n - 3$ Diagonalen beginnen, eine Richtung zu jedem Gipfel, der weder der Gipfel selbst noch einer der beiden Nachbarländer ist; in dem Produkt $n \, (n - 3)$ wird jede Diagonale zweimal gezählt, eine nach Extremen, also durch $2$ geteilt. Das Pentagon hat $\dfrac{5 \cdot 2}{2} = 5$ Diagonalen, das Hexagon $\dfrac{6 \cdot 3}{2} = 9$, das Dekan $\dfrac{10 \cdot 7}{2} = 35$.

::grafico{assi=0 uguale=1 xmin=-3 xmax=3 ymin=-2.4 ymax=2.6 poligoni="0,2 -1.902,0.618 -1.176,-1.618 1.176,-1.618 1.902,0.618" linee="0,2 -1.176,-1.618;0,2 1.176,-1.618;-1.902,0.618 1.902,0.618;-1.902,0.618 1.176,-1.618;1.902,0.618 -1.176,-1.618" punti="0,2,pieno;-1.902,0.618,pieno;-1.176,-1.618,pieno;1.176,-1.618,pieno;1.902,0.618,pieno" titolo="Das Fünfeck hat $\dfrac{5 \cdot (5 - 3)}{2} = 5$ Diagonalen, weil von jeder Ecke $2$ ausgehen und jede Diagonale zwei Endpunkte hat"}

:::

## Das passende Modell erkennen

:::osservazione{#scelta-del-modello titolo="Zählt die Reihenfolge? Sind Wiederholungen erlaubt?"}
Zwei Fragen zum Problem bestimmen, welche Zählmethode zu verwenden ist.

- Die erste Frage lautet: *Zählt die Bestellung*, wenn man zwei ausgewählte Objekte austauscht, dann ergibt sich eine andere Situation. Auf einem Podium zählt die Ordnung, weil die erste oder zweite ist nicht die gleiche; in einem Ausschuss, dessen Mitglieder alle die gleiche Rolle spielen, die Ordnung zählt nicht.
- Die zweite Frage ist, ob *Wiederholungen sind zulässig*, das heißt, wenn das gleiche Objekt kann man mehrmals wählen. In einer PIN kann man eine Zahl wiederholen; auf einem Podium nimmt ein Sportler eine Stufe ein.

Wenn die Bestellung zählt und Wiederholungen nicht erlaubt sind, zählen einfache $D_{n,k}$ Bestimmungen, die zu Permutationen $P_n$ werden, wenn alle Objekte verwendet werden. Wenn die Bestellung zählt und Wiederholungen erlaubt sind, zählen die Bestimmungen mit Wiederholung $D'_{n,k} = n^k$. Wenn die Bestellung nicht zählt und Wiederholungen nicht erlaubt sind, sind die Kombinationen $C_{n,k}$ zu zählen.
:::

:::esempio{titolo="Zwei von fünf Personen auf drei verschiedene Arten zählen"}
Betrachten Sie drei Möglichkeiten, zwei Personen aus einer Gruppe von $5$ zu wählen.

- Ein Präsident und ein Sekretär haben verschiedene Ämter, also Ordnungsangelegenheiten und es gibt $D_{5,2} = 5 \cdot 4 = 20$ Möglichkeiten, sie zu wählen.
- Bei der Wahl $2$ Vertreter, die die gleiche Rolle haben, Ordnung spielt keine Rolle, und es gibt $C_{5,2} = \dfrac{5 \cdot 4}{2} = 10$ Möglichkeiten.
- Wenn Sie den Preis von Januar und Februar, die gehen können, um die gleiche Person, die Bestellung zählt und Wiederholungen sind erlaubt, dann sind die Möglichkeiten $D'_{5,2} = 5^2 = 25$.
:::

:::osservazione{#scelte-composte titolo="Mehrstufige Auswahl und alternative Fälle"}
Wenn eine Auswahl mehrere unabhängige Entscheidungen beinhaltet, zählen Sie jede mit der entsprechenden Methode und multiplizieren Sie die Ergebnisse mit dem Multiplikationsprinzip. Ein Ausschuß von $2$ Männern, die aus $5$ und $3$ Frauen aus $6$ ausgewählt wurden, bildet sich in
$$
\binom{5}{2} \cdot \binom{6}{3} = 10 \cdot 20 = 200
$$
Ja, das ist gut. Wenn eine Frage mehrere alternative Fälle, wie "genau $2$ Männer oder genau $3$ Männer, erlaubt, zählen Sie jeden Fall getrennt und fügen Sie die Ergebnisse durch das Additionsprinzip.
:::

## Zählen über die Komplementärmenge

:::teorema{#conteggio-per-complementare titolo="Zählen über die Komplementärmenge"}
Wenn zwischen $N$ möglichen Fällen, die *nicht* eine bestimmte Eigenschaft haben, sind $M$ Fälle, die die Eigenschaft haben,
$$
N - M .
$$
Die Regel gilt, weil jeder Fall entweder Eigentum hat oder nicht, und die beiden Möglichkeiten ausschließen, so dass für den Grundsatz der Summe $N$ ist die Summe der beiden Konten. Die Methode ist die schnellste in Fragen mit den Worten "mindestens eins": *mindestens einem* Element einer bestimmten Art sind alle Fälle weniger als diejenigen mit *Keine* Dieses Element. Die $3$ Punkten $0$ bis $9$, die sogar wiederholt wurden, sind $10^3 = 1000$; die ohne $7$ sind $9^3 = 729$, weil für jeden Platz $9$ Ziffern übrig bleiben. Codes mit mindestens einer Punkt $7$ sind daher
$$
1000 - 729 = 271 .
$$
:::

:::esempio{#almeno-una-donna titolo="Ausschüsse mit mindestens einer Frau"}
Aus einer Gruppe von $4$ Männern und $3$ Frauen wird ein Komitee von $3$ gewählt. Es gibt insgesamt $\dbinom{7}{3} = 35$ mögliche Ausschüsse, von denen $\dbinom{4}{3} = 4$ nur aus Männern bestehen. Die Zahl der Ausschüsse mit mindestens einer Frau beträgt daher $35 - 4 = 31$. Eine direkte Zählung berücksichtigt drei Fälle, mit ein, zwei, oder drei Frauen, und gibt das gleiche Ergebnis:
$$
\binom{3}{1} \binom{4}{2} + \binom{3}{2} \binom{4}{1} + \binom{3}{3} \binom{4}{0} = 18 + 12 + 1 = 31 .
$$

::venn{tipo="incluso" zone="a" nomi="comitati,soli uomini" elementi="a:31;ab:4" titolo="Von den $\dbinom{7}{3} = 35$ möglichen Ausschüssen bestehen $4$ nur aus Männern und $35 - 4 = 31$ haben mindestens eine Frau"}

:::

:::attenzione
Die Wahl einer Frau zuerst und dann die Wahl der anderen beiden Menschen von allen, die übrig bleibt zählt einige Ausschüsse mehr als einmal. Bei den Zahlen in diesem Beispiel ergibt sich daraus $3 \cdot \dbinom{6}{2} = 3 \cdot 15 = 45$, die $31$ übersteigt. Ein Komitee von zwei Frauen und einem Mann erscheint beispielsweise zweimal, weil eine Frau zuerst gewählt werden kann.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Schnelle Ergebniskontrolle"}
Bei einer zeitlichen Prüfung helfen die folgenden Prüfungen, eine Zählung zu überprüfen.

- **Erkennen Sie das Modell** vor der Berechnung, mit den beiden Fragen über die Reihenfolge und Wiederholungen. Die Ergebnisse anderer Modelle werden häufig in einem Quiz-Optionen angezeigt: Wenn die richtige Antwort $C_{8,3} = 56$ ist, dann sind unter den Optionen auch $D_{8,3} = 336$ und $8^3 = 512$ leicht zu finden.
- **Vergleichen Sie Größenreihen**. Bei gleicher Höhe wie $n$ und $k$ ist $C_{n,k} \leq D_{n,k} \leq n^k$ gültig, da Kombinationen nicht unterscheiden die Reihenfolge und die Bestimmungen mit Wiederholung alle Dateien ohne Wiederholungen zulassen. Eine Option, die diese Ungleichungen nicht respektiert, ist ein falsches Modell.
- **Vereinfachung der Faktoren** vor Multiplikation: $\dfrac{10!}{7! \cdot 3!} = \dfrac{10 \cdot 9 \cdot 8}{6} = 120$, ohne Berechnung $10!$.
- **Versuchen Sie mit kleinen Zahlen**. Wenn die richtige Formel unklar ist, lösen Sie dasselbe Problem mit $3$ oder $4$ Objekten, indem Sie die Ergebnisse von Hand auflisten, dann vergleichen Sie das Ergebnis mit den Formeln.
- **Vergleichen Sie die Optionen**. In umgekehrten Fragen, wie "hat ein Polygon $20$ Diagonalen: Wie viele Seiten hat es?", ersetzen Sie die Optionen in der Formel, und mit $n = 8$ erhalten Sie $\dfrac{8 \cdot 5}{2} = 20$.

Die Richtung des Ergebnisses bietet eine zusätzliche Kontrolle, weil die Hinzufügung einer Bindung (zwei nahe stehende Personen, eine verbotene Zahl) kann nicht erhöhen die Zahl der Fälle, während die Zulassung Wiederholungen kann nicht verringern.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=11 ymin=-1 ymax=6.2 poligoni="0,0 2.6,0 2.6,0.56 0,0.56;3.6,0 6.2,0 6.2,3.36 3.6,3.36;7.2,0 9.8,0 9.8,5.12 7.2,5.12" etichette="0.1,0.96,C₈,₃ = 56;0.1,-0.5,combinazioni;3.7,3.76,D₈,₃ = 336;3.7,-0.5,disposizioni;7.3,5.52,8³ = 512;7.3,-0.5,con ripetizione" titolo="Für $n = 8$ und $k = 3$ erfüllen die drei Anzahlen die Beziehung $C_{8,3} \leq D_{8,3} \leq 8^3$. Es ergibt sich $56 \leq 336 \leq 512$"}
:::
