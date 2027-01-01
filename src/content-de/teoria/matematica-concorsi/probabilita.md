---
titolo: "Wahrscheinlichkeit"
sommario: "Wahrscheinlichkeiten bei Würfeln, Münzen, Karten und Urnen berechnen. Wir nutzen Gegenereignisse, Additions- und Multiplikationssatz, Ziehungen mit und ohne Zurücklegen, bedingte Wahrscheinlichkeit und Kombinatorik und verknüpfen Wahrscheinlichkeiten mit relativen Häufigkeiten und Prozentangaben."
---

## Zufallsexperimente und Ereignisse

:::definizione{#esperimento-aleatorio titolo="Zufallsexperiment und Ereignisraum"}
Ein **Zufallsexperiment** ist ein Vorgang, dessen Ergebnis man vorher nicht mit Sicherheit vorhersagen kann. Beispiele sind ein Würfelwurf, ein Münzwurf oder das Ziehen einer Kugel aus einer Urne. Die Menge aller möglichen Ergebnisse heißt **Ergebnisraum** oder Stichprobenraum und wird mit $\Omega$ bezeichnet. Beim Wurf eines sechsseitigen Würfels gilt
$$
\Omega = \{1, 2, 3, 4, 5, 6\},
$$
während für eine Münze werfen, $\Omega = \{T, C\}$, wo $T$ bedeutet Köpfe und $C$ bedeutet Schwänze. Die Elemente des Ergebnisraums sind die möglichen Ergebnisse, die zur Berechnung der Wahrscheinlichkeiten verwendet werden.
:::

:::definizione{#evento titolo="Ereignis"}
Ein **Ereignis** ist eine Aussage über das Ergebnis eines Experiments, das entweder wahr oder falsch ist, sobald das Experiment endlich ist. Jedes Ereignis entspricht dem Ergebnis, für das die Aussage wahr ist, einer Teilmenge von $\Omega$. Beim Rollen einer Würfelung entspricht das Ereignis "die Zahl ist gleich" $\{2, 4, 6\}$. Ein Ergebnis, für das das Ereignis auftritt, wird **günstig** zu diesem Ereignis genannt.

- Das Ereignis **sicher** ist für jedes Ergebnis zutreffend und entspricht $\Omega$; z. B. "besteht weniger als $7$."
- Das Ereignis **Kann nicht** hat keine günstigen Ergebnisse und entspricht dem leeren Satz $\emptyset$; zum Beispiel "besteht $8$."
:::

:::esempio{titolo="Wurf mit zwei Würfeln"}
Wenn zwei Würfel gewürfelt werden, ist ein Ergebnis ein bestelltes Paar $(a, b)$, wobei $a$ die Zahl auf dem ersten Würfel und $b$ die Zahl auf dem zweiten ist. Jeder Würfel hat $6$ Ergebnisse, so dass das Multiplikationsprinzip aus dem Kapitel über Kombinatorik $6 \cdot 6 = 36$ Paare ergibt. Das Ereignis "die Summe ist $7$" hat $6$ günstige Ergebnisse:
$$
(1, 6),\quad (2, 5),\quad (3, 4),\quad (4, 3),\quad (5, 2),\quad (6, 1) .
$$
Paare $(1, 6)$ und $(6, 1)$ Sie sind unterschiedlich, weil die erste Mutter und die zweite sich auch dann unterscheiden, wenn sie im Aussehen gleich sind, als wären sie in zwei verschiedenen Farben.

::grafico{punti="1,1,vuoto;1,2,vuoto;1,3,vuoto;1,4,vuoto;1,5,vuoto;1,6,pieno;2,1,vuoto;2,2,vuoto;2,3,vuoto;2,4,vuoto;2,5,pieno;2,6,vuoto;3,1,vuoto;3,2,vuoto;3,3,vuoto;3,4,pieno;3,5,vuoto;3,6,vuoto;4,1,vuoto;4,2,vuoto;4,3,pieno;4,4,vuoto;4,5,vuoto;4,6,vuoto;5,1,vuoto;5,2,pieno;5,3,vuoto;5,4,vuoto;5,5,vuoto;5,6,vuoto;6,1,pieno;6,2,vuoto;6,3,vuoto;6,4,vuoto;6,5,vuoto;6,6,vuoto" segmenti="1,6,6,1" xmin=0 xmax=6.8 ymin=0 ymax=6.8 uguale=1 nomi="a,b" titolo="Die $36$ Ergebnisse beim Wurf zweier Würfel. $a$ ist die Augenzahl des ersten Würfels und $b$ die des zweiten. Die ausgefüllten Punkte zeigen die $6$ Ergebnisse mit der Summe $7$"}

:::

## Klassische Definition der Wahrscheinlichkeit

:::definizione{#probabilita-classica titolo="Klassische Wahrscheinlichkeit"}
Betrachten Sie ein Experiment mit einer endlichen Anzahl von Ergebnissen, alle **equibable**, das heißt mit der gleichen Möglichkeit, wie es zu geschehen: eine Mutter nicht manipuliert, eine reguläre Münze, Kugeln gleich Berührung. Die **Wahrscheinlichkeit** eines Ereignisses $E$ das Verhältnis zwischen der Zahl der günstigen und der Zahl der möglichen Fälle:
$$
P(E) = \frac{\text{günstige Fälle}}{\text{mögliche Fälle}} .
$$
Diese Definition reduziert eine Wahrscheinlichkeitsberechnung auf zwei Zählungen. Die Wahrscheinlichkeit, eine gerade Zahl auf einem Würfel zu rollen, ist $\dfrac{3}{6} = \dfrac{1}{2}$, weil die günstigen Ergebnisse $2$, $4$ und $6$ sind und es $6$ mögliche Ergebnisse gibt. Beim Rollen zwei Würfel, die Wahrscheinlichkeit, dass die Summe $7$ ist $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::teorema{#proprieta-della-probabilita titolo="Werte der Wahrscheinlichkeit"}
Für jede Veranstaltung $E$,
$$
0 \leq P(E) \leq 1 .
$$
Die positiven Fälle sind nämlich mindestens $0$ und so weit wie möglich. Das unmögliche Ereignis hat Wahrscheinlichkeit $0$ und das bestimmte Ereignis hat Wahrscheinlichkeit $1$. Die Eigenschaft bietet eine erste Kontrolle der Ergebnisse, da ein Wert von mehr als $1$, wie $\dfrac{7}{6}$, oder negativ einen Fehler in der Zählung anzeigt.

::grafico{assi=0 uguale=1 linee="0,0 10,0;0,-0.2 0,0.2;2.5,-0.2 2.5,0.2;5,-0.2 5,0.2;7.5,-0.2 7.5,0.2;10,-0.2 10,0.2" punti="0,0,pieno;1.67,0,pieno;5,0,pieno;10,0,pieno" etichette="0,-0.8,0;1.67,0.8,esce 6;5,0.8,testa;10,-0.8,1;0,1.5,impossibile;10,0.8,certo;5,-0.8,0,5;1.67,-0.8,0,17" xmin=-1.5 xmax=11.5 ymin=-1.6 ymax=1.6 titolo="Wahrscheinlichkeitsskala von $0$ bis $1$. Die Wahrscheinlichkeit für eine $6$ beim Würfeln beträgt $\dfrac{1}{6} \approx 0{,}17$, die für Kopf beim Münzwurf $\dfrac{1}{2}$"}

:::

:::attenzione
Die klassische Definition gilt *nur* wenn die möglichen Fälle vergleichbar sind. Wenn zwei Würfel gewürfelt werden, sind die möglichen Summen die $11$ Zahlen von $2$ bis $12$, aber die Wahrscheinlichkeit einer Summe von $7$ ist *nicht* $\dfrac{1}{11}$. Eine Summe von $2$ tritt nur mit dem Paar $(1, 1)$ auf, während sechs Paare eine Summe von $7$ geben, so dass die Summen nicht gleich wahrscheinlich sind. Die $36$ geordneten Paare sind ebenso wahrscheinlich, so zählen die günstigen Ergebnisse unter diesen Paaren.

::grafico{poligoni="1.6,0 2.4,0 2.4,1 1.6,1;2.6,0 3.4,0 3.4,2 2.6,2;3.6,0 4.4,0 4.4,3 3.6,3;4.6,0 5.4,0 5.4,4 4.6,4;5.6,0 6.4,0 6.4,5 5.6,5;6.6,0 7.4,0 7.4,6 6.6,6;7.6,0 8.4,0 8.4,5 7.6,5;8.6,0 9.4,0 9.4,4 8.6,4;9.6,0 10.4,0 10.4,3 9.6,3;10.6,0 11.4,0 11.4,2 10.6,2;11.6,0 12.4,0 12.4,1 11.6,1" xmin=0 xmax=13 ymin=0 ymax=7 nomi="s,casi" titolo="Anzahl der geordneten Paare unter den $36$ möglichen, die beim Wurf zweier Würfel die jeweilige Summe $s$ von $2$ bis $12$ ergeben. Für die Summe $7$ gibt es $6$ günstige Fälle, für $2$ und $12$ je einen"}

:::

## Münzen, Würfel, Karten und Urnen

:::osservazione{#lancio-di-monete-e-dadi titolo="Münzen und Würfel"}
In einer regulären Münze sind Kopf und Kreuz $\dfrac{1}{2}$ Chancen; in einer Würfel ohne Sechs-Face-Maske ist jedes Gesicht $\dfrac{1}{6}$ Chancen. Wenn Sie mehrmals starten, ist ein Ergebnis die geordnete Reihenfolge der Ergebnisse. Für das Prinzip der Multiplikation von $n$ Münzwürfeln ergeben sich $2^n$ Ergebnisse und $n$ Würfelwürfel $6^n$. Zwei Münzen zusammen zu werfen, bedeutet, eine zu werfen zweimal, weil die beiden Münzen unterscheiden können.

Für drei Münzwürfe gibt es $2^3 = 8$ Ergebnisse:
$$
TTT,\quad TTC,\quad TCT,\quad CTT,\quad TCC,\quad CTC,\quad CCT,\quad CCC .
$$
Das Ereignis "genau zwei Köpfe" hat $3$ günstige Ergebnisse, $TTC$, $TCT$ und $CTT$, so dass seine Wahrscheinlichkeit $\dfrac{3}{8}$ ist.
:::

:::definizione{#mazzi-di-carte titolo="Kartenspiele"}
Die Fragen verwenden zwei Arten von Decks und geben an, welche gemeint ist.

- Das Kartenspiel von $40$ **Italienische Karten** hat $4$ Samen (Scheunen, Denaren, Stöcke und Schwerter) von jeweils $10$ Karten: ass, $2$, $3$, $4$, $5$, $6$, $7$ Buben, Pferd und König. Die **Abbildungen** sind Buben, Pferde und Könige, also sind es $3$ pro Samen und $12$ in allem.
- Das Bündel von $52$ **Französische Karten** hat $4$ Samen (Herzen und Gemälde, rot; Blumen und Pik, schwarz) von jeweils $13$ Karten: Ass, Zahlen von $2$ bis $10$, Jack, Frau und König. Die Figuren sind Jack, Frau und König, also sind es $12$ in allem, und die roten Karten sind $26$.

Man nimmt immer an, dass das Deck gut gemischt ist, so dass jedes Papier die gleiche Wahrscheinlichkeit hat, extrahiert zu werden. Die Wahrscheinlichkeit, einen König zu extrahieren, ist $\dfrac{4}{40} = \dfrac{1}{10}$ mit dem italienischen Deck und $\dfrac{4}{52} = \dfrac{1}{13}$ mit dem französischen Deck; die Wahrscheinlichkeit, eine Herzkarte aus dem französischen Deck zu extrahieren ist $\dfrac{13}{52} = \dfrac{1}{4}$.
:::

:::definizione{#urne titolo="Urnen und Auslosungen"}
Eine **urna** ist ein Behälter aus gleichgroßen Kugeln, die sich nur durch die oben beschriebene Farbe oder Zahl unterscheiden. Wenn ein Ball ohne Blick gezogen wird, wird jeder Ball ebenso wahrscheinlich ausgewählt, so dass die Anzahl der möglichen Ergebnisse die Gesamtzahl der Bälle ist. In einer Urne mit $3$ roten Kugeln, $5$ weißen Kugeln und $2$ grünen Kugeln ist die Wahrscheinlichkeit, einen weißen Ball zu zeichnen, $\dfrac{5}{10} = \dfrac{1}{2}$ und die Wahrscheinlichkeit, einen grünen Ball zu zeichnen, $\dfrac{2}{10} = \dfrac{1}{5}$.

Viele Auswahlprüfung Fragen beschreiben eine zufällige Auswahl von Menschen, wie die Auswahl eines Mitarbeiters nach dem Zufallsprinzip von den $40$ Personen in einem Büro. Die Berechnung ist die gleiche wie für eine Urne mit einer Kugel für jede Person.
:::

## Gegenereignis und unvereinbare Ereignisse

:::teorema{#evento-contrario titolo="Wahrscheinlichkeit des Gegenereignisses"}
Das **complement** von $E$, das mit $\overline{E}$ bezeichnet wird, tritt auf, wenn $E$ nicht auftritt. Seine günstigen Ergebnisse sind die möglichen Ergebnisse, die nicht günstig auf $E$ sind, so
$$
P(\overline{E}) = 1 - P(E) .
$$
Tatsächlich, wenn es $n$ mögliche Ergebnisse und die Zahl günstig auf $E$ ist $f$, dann ist die Zahl günstig auf $\overline{E}$ $n - f$ und $\dfrac{n - f}{n} = 1 - \dfrac{f}{n}$. Durch die Einführung eines Würfels, die Wahrscheinlichkeit, *nicht* erhalten $6$ ist $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

Die Regel ist besonders nützlich für "mindestens ein" Ereignisse. Das Gegenereignis zu "mindestens eine $6$ in zwei Rollen einer Stanze" ist "no $6$ in zwei Rollen", die $5 \cdot 5 = 25$ günstige Ergebnisse aus $36$ hat. Daher gilt
$$
P(\text{mindestens eine } 6) = 1 - \frac{25}{36} = \frac{11}{36} .
$$
Die direkte Zählung würde bedeuten, dass die Fälle mit nur einem $6$ von den Fällen mit zwei $6$ zu unterscheiden wären, während das Gegenteil nur ein Produkt wäre.

::grafico{punti="1,1,vuoto;1,2,vuoto;1,3,vuoto;1,4,vuoto;1,5,vuoto;1,6,pieno;2,1,vuoto;2,2,vuoto;2,3,vuoto;2,4,vuoto;2,5,vuoto;2,6,pieno;3,1,vuoto;3,2,vuoto;3,3,vuoto;3,4,vuoto;3,5,vuoto;3,6,pieno;4,1,vuoto;4,2,vuoto;4,3,vuoto;4,4,vuoto;4,5,vuoto;4,6,pieno;5,1,vuoto;5,2,vuoto;5,3,vuoto;5,4,vuoto;5,5,vuoto;5,6,pieno;6,1,pieno;6,2,pieno;6,3,pieno;6,4,pieno;6,5,pieno;6,6,pieno" segmenti="0.5,5.5,5.5,5.5;5.5,0.5,5.5,5.5" xmin=0 xmax=6.8 ymin=0 ymax=6.8 uguale=1 nomi="a,b" titolo="Die $36$ Paare beim Wurf zweier Würfel. Die $11$ ausgefüllten Punkte in der Zeile und Spalte der $6$ zeigen Fälle mit mindestens einer $6$. Die $25$ offenen Punkte mit beiden Augenzahlen von $1$ bis $5$ bilden das Gegenereignis"}
:::

:::definizione{#eventi-incompatibili titolo="Unvereinbare Ereignisse"}
Das Ereignis "$A$ oder $B$", angegeben mit $A \cup B$, es ist wahr, wenn mindestens einer der beiden Ereignisse wahr ist; das Ereignis "$A$ und $B$", angegeben mit $A \cap B$Das stimmt, wenn beide echt sind. Zwei Ereignisse $A$ und $B$ sind **unvereinbar** Wenn sie nicht zusammen wahr sein können, das heißt, wenn sie nicht gemeinsam günstige Fälle haben. Beim Start eines Würfels sind die Ereignisse "aus $1$" und "aus einer geraden Zahl" unvereinbar. Die "Ausgabe von gleich" und "Ausgabe von mehr als $3$" sind hingegen kompatibel, da die Ergebnisse $4$ und $6$ beides begünstigen.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" universo=1 ambiente="Ω" titolo="Zwei unvereinbare Ereignisse. Die Mengen der günstigen Ergebnisse für $A$ und $B$ haben keine gemeinsamen Elemente"}

:::

:::teorema{#regola-della-somma titolo="Additionssatz für unvereinbare Ereignisse"}
Wenn $A$ und $B$ sich gegenseitig ausschließen, dann
$$
P(A \cup B) = P(A) + P(B) .
$$
Tatsächlich ist die Anzahl der Ergebnisse günstig auf $A \cup B$ die Zahl günstig auf $A$ plus die Zahl günstig auf $B$, ohne Ergebnis zweimal gezählt. In einem italienischen Kartenspiel von $40$ Karten ist die Wahrscheinlichkeit, ein Ass oder einen König zu zeichnen,
$$
\frac{4}{40} + \frac{4}{40} = \frac{8}{40} = \frac{1}{5} .
$$
Die Regel gilt auch für mehr als zwei Ereignisse, sofern sie sich paarweise gegenseitig ausschließen.
:::

:::teorema{#somma-eventi-compatibili titolo="Additionssatz für beliebige Ereignisse"}
Für alle zwei Veranstaltungen $A$ und $B$,
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Hinzufügen der Ergebnisse günstig $A$ und die Ergebnisse günstig $B$ zählt die Ergebnisse günstig zu beiden zweimal, so subtrahieren sie einmal. In einem französisch angeglichenen Kartenspiel von $52$ Karten ist die Wahrscheinlichkeit, einen König oder ein Herz zu zeichnen,
$$
\frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13},
$$
weil der Herzkönig für beide Ereignisse günstig ist. Wenn die Ereignisse sich gegenseitig ausschließen, folgen $P(A \cap B) = 0$ und die vorherige Regel.

::venn{zone="a,ab,b" nomi="re,cuori" elementi="a:3;ab:1;b:12" titolo="Könige und Herzkarten im französischen Blatt. Es gibt $3$ Könige anderer Farben, den Herzkönig im Schnittbereich und $12$ weitere Herzkarten. Insgesamt gibt es $16$ günstige Karten"}

:::

## Unabhängige Ereignisse

:::definizione{#eventi-indipendenti titolo="Unabhängige Ereignisse"}
Zwei Ereignisse sind **unabhängig**, wenn das Auftreten eines Ereignisses die Wahrscheinlichkeit des anderen nicht ändert. Die Ergebnisse der getrennten Münzwürfe oder -walzen sind unabhängig, da die Bedingungen für jede Werfe oder Rolle unabhängig von den vorherigen Ergebnissen dieselben sind. Auch können Ereignisse, die separate Experimente beinhalten, unabhängig sein, wie z.B. beim Werfen einer Münze und Rollen einer Würfelung oder bei der Beobachtung von Verzögerungen auf zwei verschiedenen Buslinien, wenn die Frage die Unabhängigkeit bestimmt.
:::

:::teorema{#regola-del-prodotto titolo="Multiplikationssatz für unabhängige Ereignisse"}
Wenn $A$ und $B$ unabhängig sind, dann
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Eine Münze zu werfen und eine Münze zu rollen, gibt $2 \cdot 6 = 12$ mögliche Paare, und das Ereignis "Kopf und ein $6$" hat $1 \cdot 1 = 1$ günstiges Ergebnis. Die Zahl der Ergebnisse ist ein Produkt sowohl im Zähler als auch im Nenner, also
$$
P(T \text{ und } 6) = \frac{1}{12} = \frac{1}{2} \cdot \frac{1}{6} .
$$
Die Regel gilt auch für mehrere unabhängige Ereignisse; die Wahrscheinlichkeit, drei Köpfe in drei Werfen einer Münze zu erhalten, ist $\left( \dfrac{1}{2} \right)^{3} = \dfrac{1}{8}$.

::grafico{assi=0 uguale=1 linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;0,1 6,1" poligoni="0,0 3,0 3,1 0,1" etichette="1.5,-0.7,T;4.5,-0.7,C;-1.6,0.5,esce 6;-1.6,3.5,altro;1.5,0.5,T e 6" xmin=-3 xmax=7 ymin=-1.5 ymax=7 titolo="Das Quadrat stellt alle Fälle dar. Die Grundseite ist für die Münze in $\dfrac{1}{2}$ und $\dfrac{1}{2}$ geteilt, die Höhe für den Würfel in $\dfrac{1}{6}$ und $\dfrac{5}{6}$. Das farbige Rechteck mit Flächeninhalt $\dfrac{1}{2} \cdot \dfrac{1}{6} = \dfrac{1}{12}$ entspricht Kopf und $6$"}
:::

:::esempio{titolo="Keines, beide, mindestens eines, genau eines"}
Zwei Lampen versagen innerhalb eines Jahres mit $0{,}1$ und $0{,}2$ Wahrscheinlichkeit unabhängig. Die Chancen sind $0{,}9$ und $0{,}8$.

- Beides wird wahrscheinlich $0{,}1 \cdot 0{,}2 = 0{,}02$ verderben.
- Es gibt keine $0{,}9 \cdot 0{,}8 = 0{,}72$.
- Es bricht mindestens eine $1 - 0{,}72 = 0{,}28$ Wahrscheinlichkeit für die Regel des Gegenteils.
- Es ist genau eine $0{,}1 \cdot 0{,}8 + 0{,}9 \cdot 0{,}2 = 0{,}08 + 0{,}18 = 0{,}26$, weil die Fälle "nur die erste" und "nur die zweite" nicht miteinander vereinbar sind und ihre Wahrscheinlichkeiten addieren.

Als Kontrolle $0{,}02 + 0{,}26 + 0{,}72 = 1$, da die drei "beide" Fälle, "genau eine" und "keine" unvereinbar sind und alle Möglichkeiten abdecken.
:::

:::attenzione
Zwei nicht miteinander vereinbare Ereignisse, beide mit einer Wahrscheinlichkeit von über Null, *nicht* sind unabhängig. Auf einer Rolle einer Würfel, die Ereignisse "rollen $1$" und "rollen $2$" schließen sich gegenseitig aus. Wenn $1$ herauskommt, wird der Ausgang von $2$ unmöglich, dann ändert das Auftreten des ersten Ereignisses die Wahrscheinlichkeit der Sekunde von $\dfrac{1}{6}$ auf $0$. Bei dem Ereignis "$A$ oder $B$" mit nicht miteinander vereinbaren Ereignissen werden die Chancen addiert; bei dem Ereignis "$A$ und $B$" mit unabhängigen Ereignissen multiplizieren sich die Chancen.
:::

## Ziehungen und bedingte Wahrscheinlichkeit

:::definizione{#estrazioni-con-reimmissione titolo="Ziehen mit Zurücklegen"}
Bei der Stichprobenziehung **mit Zurücklegen** wird die gezogene Kugel vor dem nächsten Ziehen wieder in die Urne zurückgeführt. Die Zusammensetzung der Urne bleibt gleich, so dass die Ziehungen unabhängig sind und die Multiplikationsregel gilt. Aus einer Urne mit $3$ roten Kugeln und $2$ weißen Kugeln, ist die Wahrscheinlichkeit, zwei rote Kugeln mit Zurücklegen zu zeichnen,
$$
\frac{3}{5} \cdot \frac{3}{5} = \frac{9}{25} .
$$
:::

:::definizione{#estrazioni-senza-reimmissione titolo="Ziehen ohne Zurücklegen"}
Beim Zeichnen **ohne Zurücklegen** bleibt der gezogene Ball aus der Tasche. Die Zusammensetzung der Urne ändert sich nach jeder Ziehung, daher hängt die Wahrscheinlichkeit einer Farbe bei der zweiten Ziehung vom Ergebnis der ersten ab. Mit der gleichen Urne wie $3$ Rot und $2$ Weiß ist der erste Ball wahrscheinlich $\dfrac{3}{5}$; wenn er rot ist, bleiben $2$ Rot auf $4$ Bälle in der Urne, so dass der zweite Ball wahrscheinlich $\dfrac{2}{4}$ Rot ist. Daher gilt
$$
P(\text{zwei rote Kugeln}) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} .
$$
Wenn man mehrere Kugeln zusammen, "zusammen" auszieht, dann schneidet man sie nach dem anderen aus, ohne sie wieder einzuschalten. Die Ziehungen sind mit einem **Baumdiagramm** dargestellt: Auf jeder Baustelle wird die Wahrscheinlichkeit dieses Ergebnisses angegeben, und die Wahrscheinlichkeit eines Pfads ist das Ergebnis der Wahrscheinlichkeit seiner Zweige.

::grafico{assi=0 uguale=1 linee="0,0 2.7,1.4;0,0 2.7,-1.4;3.5,1.5 6,2.25;3.5,1.5 6,0.75;3.5,-1.5 6,-0.75;3.5,-1.5 6,-2.25" punti="0,0,pieno" etichette="2.85,1.35,R;2.85,-1.65,B;6.15,2.1,P(RR) = 0,3;6.15,0.6,P(RB) = 0,3;6.15,-0.9,P(BR) = 0,3;6.15,-2.4,P(BB) = 0,1;0.9,1.0,0,6;0.9,-1.35,0,4;4.3,2.25,0,5;4.3,0.55,0,5;4.3,-0.75,0,75;4.3,-2.4,0,25" xmin=-0.5 xmax=9 ymin=-2.9 ymax=2.9 titolo="Zweimaliges Ziehen ohne Zurücklegen aus einer Urne mit $3$ roten (R) und $2$ weißen (B) Kugeln. An den Ästen der ersten Stufe stehen $\dfrac{3}{5} = 0{,}6$ und $\dfrac{2}{5} = 0{,}4$, an denen der zweiten Stufe die Wahrscheinlichkeiten für die $4$ verbleibenden Kugeln, etwa $\dfrac{2}{4} = 0{,}5$. Am Ende jedes Pfads steht das Produkt seiner Astwahrscheinlichkeiten"}

:::

:::definizione{#probabilita-condizionata titolo="Bedingte Wahrscheinlichkeit"}
Die **bedingte Wahrscheinlichkeit** von $A$ gegeben $B$, bezeichnet durch $P(A \mid B)$, ist die Wahrscheinlichkeit von $A$, wenn wir wissen, dass $B$ aufgetreten ist. Mit ebenso wahrscheinlichen Ergebnissen, beschränken Sie die möglichen Ergebnisse auf diejenigen, die günstig auf $B$:
$$
P(A \mid B) = \frac{\text{günstige Fälle für } A \text{ und für } B}{\text{günstige Fälle für } B} = \frac{P(A \cap B)}{P(B)},
\qquad P(B) > 0 .
$$
Wenn ein Würfel gerollt wird, ist die Wahrscheinlichkeit, $6$ gerollt zu haben, gegeben eine gerade Zahl $\dfrac{1}{3}$, weil die möglichen Ergebnisse jetzt $2$, $4$ und $6$ sind. In einem Baumdiagramm für Ziehungen ohne Zurücklegen sind die Wahrscheinlichkeiten auf der zweiten Reihe von Zweigen bedingte Wahrscheinlichkeiten.

::venn{tipo="incluso" zone="ab" nomi="pari,6" universo=1 elementi="a:2,4;ab:6;u:1,3,5" titolo="Bei gerader Augenzahl bleiben beim Würfeln nur $2$, $4$ und $6$ möglich. Für eine $6$ gibt es einen günstigen Fall. Die bedingte Wahrscheinlichkeit beträgt daher $\dfrac{1}{3}$"}
:::

:::teorema{#regola-del-prodotto-generale titolo="Multiplikationssatz für beliebige Ereignisse"}
Für alle zwei Veranstaltungen $A$ und $B$ mit $P(A) > 0$,
$$
P(A \cap B) = P(A) \cdot P(B \mid A) .
$$
Die Formel wird aus der Definition der bedingten Wahrscheinlichkeit, geschrieben durch Austausch von $A$ und $B$ und multipliziert mit $P(A)$. Wenn $A$ und $B$ Sie sind unabhängig, dann $P(B \mid A) = P(B)$ und die Produktregel für unabhängige Veranstaltungen wiederzufinden. In einem Büro mit $20$ Personen, davon $12$ Frauen, werden zwei Personen für eine Schicht ausgelost; die Wahrscheinlichkeit, dass beide Frauen sind, ist
$$
\frac{12}{20} \cdot \frac{11}{19} = \frac{132}{380} = \frac{33}{95},
$$
weil nach der ersten Frau gewählt wird, bleiben $11$ Frauen unter $19$ Menschen.
:::

:::esempio{titolo="Bedingte Wahrscheinlichkeit aus einer Tabelle"}
Ein Büro hat $50$ Mitarbeiter, verteilt wie in der Tabelle gezeigt.

| | Teilzeit | Vollzeit | Gesamtsumme |
| --- | --- | --- | --- |
| Männer | $5$ | $15$ | $20$ |
| Frauen | $12$ | $18$ | $30$ |
| Gesamtsumme | $17$ | $33$ | $50$ |

Ein Arbeitnehmer wird zufällig aus den Teilzeitbeschäftigten ausgewählt. Die möglichen Ergebnisse sind die $17$ Teilzeitbeschäftigten, und $12$ sind Frauen, so
$$
P(\text{Frau} \mid \text{Teilzeit}) = \frac{12}{17} .
$$
Die anderen in der Tabelle aufgeführten Möglichkeiten beantworten unterschiedliche Fragen. Die Wahrscheinlichkeit, dass ein von allen gewählter Arbeitnehmer eine Teilzeit-Frauen ist, ist $\dfrac{12}{50}$, und die Wahrscheinlichkeit, dass eine Teilzeit-Arbeitnehmer-Beschäftigte eine Teilzeit-Beschäftigte ist, ist $\dfrac{12}{30} = \dfrac{2}{5}$.
:::

## Wahrscheinlichkeit und Kombinatorik

:::teorema{#probabilita-e-combinatoria titolo="Mögliche und günstige Fälle mit Kombinatorik zählen"}
Wenn es zu viele Ergebnisse zu Liste, verwenden Sie die Zählformeln aus dem Kapitel über Kombinatorik. Wenn $k$ Objekte aus $n$ ausgewählt werden, spielt die Reihenfolge keine Rolle, also ist die Anzahl der möglichen Ergebnisse die Anzahl der Kombinationen
$$
C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
Aus einer Urne mit $r$ roten und $b$ weißen Kugeln, die $k$ zusammen extrahiert, ist die Wahrscheinlichkeit, dass sie alle rot sind,
$$
P = \frac{C_{r,k}}{C_{r+b,k}} .
$$
Mit $4$ roten Kugeln und $6$ weißen Kugeln, zwei zusammen zeichnen gibt
$$
P(\text{zwei rote Kugeln}) = \frac{C_{4,2}}{C_{10,2}} = \frac{6}{45} = \frac{2}{15} .
$$
Die Multiplikationsregel gibt das gleiche Ergebnis, weil $\dfrac{4}{10} \cdot \dfrac{3}{9} = \dfrac{12}{90} = \dfrac{2}{15}$. Die Zählkombinationen sind schneller, wenn die ausgewählte Gruppe Objekte unterschiedlicher Typen enthalten muss.
:::

:::esempio{titolo="Gruppen mit vorgegebener Zusammensetzung"}
Von $5$ Männern und $4$ Frauen wird eine Provision von $3$ Personen ausgelost. Die möglichen Fälle sind $C_{9,3} = 84$. Um genau eine Frau zu haben, wählen Sie $2$ Männer zwischen $5$, in $C_{5,2} = 10$ Möglichkeiten, und $1$ Frauen zwischen $4$ Möglichkeiten, in $C_{4,1} = 4$ Möglichkeiten; für das Prinzip der Multiplikation sind $10 \cdot 4 = 40$ Fälle günstig. Daher gilt
$$
P(\text{genau eine Frau}) = \frac{40}{84} = \frac{10}{21} .
$$
:::

:::esempio{titolo="Anordnungen"}
Wenn die Bestellung zählt, zählen die Fälle mit Permutationen oder Bestimmungen. Sie wählen zufällig eines der Anagramme des Wortes BUCH, das $5$ verschiedene Buchstaben hat, so dass die möglichen Fälle sind $P_5 = 5! = 120$. Die Anagramme, die mit einem Vokal beginnen und enden, haben entweder den ersten Platz I oder O, den letzten Platz den anderen und den mittleren Platz zwischen den $3$ Konsonanten in einer beliebigen Reihenfolge, so dass sie $2 \cdot 1 \cdot 3! = 12$. Die Wahrscheinlichkeit ist $\dfrac{12}{120} = \dfrac{1}{10}$.
:::

## Relative Häufigkeit und Wahrscheinlichkeit in Prozent

:::definizione{#frequenza-relativa titolo="Relative Häufigkeit"}
Wird ein Experiment $n$ mal wiederholt und ein Ereignis $k$ mal auftritt, so ist die **relative Häufigkeit** des Ereignisses
$$
f = \frac{k}{n} .
$$
Bei einer großen Anzahl von Tests wird die relative Häufigkeit der Wahrscheinlichkeit nahe gebracht; dies wird als **empirisches Fallgesetz** bezeichnet. Durch die Würfelbildung $600$ Mal, $6$ kommt in der Regel eine Anzahl von Malen in der Nähe von $\dfrac{600}{6} = 100$.

Relative Häufigkeit ist auch in umgekehrter Richtung nützlich. Wenn Ergebnisse nicht ebenso wahrscheinlich sind, wie bei einer Zugverzögerung oder einem defekten Teil, schätzen wir die Wahrscheinlichkeit mit der beobachteten Häufigkeit. Ein Zug, der $30$ Mal in $200$ Tagen verspätet angekommen ist, hat eine geschätzte Verspätungswahrscheinlichkeit in $\dfrac{30}{200} = 0{,}15$.
:::

:::osservazione{#probabilita-in-percentuale titolo="Wahrscheinlichkeit in Prozent und erwartete Anzahl"}
Eine Wahrscheinlichkeit ist eine Zahl zwischen $0$ und $1$, so dass sie als Bruch, Dezimalstelle oder Prozentsatz geschrieben werden kann:
$$
\frac{1}{4} = 0{,}25 = 25\%,
\qquad
\frac{3}{8} = 0{,}375 = 37{,}5\% .
$$
Um eine Dezimalzahl als Prozentsatz auszudrücken, multiplizieren Sie die Zahl mit $100$ und fügen Sie ein Prozentzeichen an. Um die Zahl vor dem Prozentzeichen wieder in eine Dezimalstelle umzuwandeln, teilen Sie die Zahl durch $100$. Das Kapitel über die Verhältnisse, Proportionen und Prozentsätze umfaßt die Prozentrechnungen.

Wenn ein Ereignis wahrscheinlich ist $p$ in jedem $n$ Die Anzahl der zu erwartenden Prüfzeiten ist $n \cdot p$. Wenn jedes Stück eine Wahrscheinlichkeit von $3\%$ in einer Charge von $2000$ Stücke die erwartete Anzahl von defekten Stücken ist $2000 \cdot 0{,}03 = 60$. Die beobachtete Zahl kann von der erwarteten Zahl abweichen.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Kontrollen und Abkürzungen"}
Viele falsche Entscheidungen können vor Abschluss der Berechnung identifiziert werden.

- **Die Werte werden kontrolliert**: eine Wahrscheinlichkeit liegt zwischen $0$ und $1$. Die Wahrscheinlichkeit von "$A$ und $B$" darf weder $P(A)$ noch $P(B)$ überschreiten, und die Wahrscheinlichkeit von "$A$ oder $B$" ist nicht geringer als die der beiden.
- **Versuchsereignis**: Für "mindestens eins" wird "nicht alle" und "keine" $1 - P(\overline{E})$ berechnet, was normalerweise nur ein Produkt erfordert.
- **Simmetrie**: Ohne Wiederverwendung ist die Wahrscheinlichkeit, dass der *zweite* Ball rot ist, gleich der Wahrscheinlichkeit, dass er rot ist, da jeder Ball die gleiche Wahrscheinlichkeit hat, sich in jeder Position der Ziehungsreihen zu befinden. Mit $3$ Rot und $2$ Weiß haben Sie tatsächlich $\dfrac{3}{5} \cdot \dfrac{2}{4} + \dfrac{2}{5} \cdot \dfrac{3}{4} = \dfrac{12}{20} = \dfrac{3}{5}$.
- Falsche Entscheidungen kommen normalerweise aus **üblichen Fehlern** wie das Hinzufügen von Wahrscheinlichkeiten, die multipliziert werden sollten, wobei das Ergebnis für die Stichprobenahme mit Zurücklegen verwendet wird, wenn es keinen Ersatz gibt, Würfel zählen ohne ihre Reihenfolge zu unterscheiden, oder Zählen "beide" statt "mindestens eins".

Die Optionen können den gleichen Wert in verschiedenen Formen, wie $\dfrac{3}{20}$, $0{,}15$ und $15\%$. Konvertieren Sie sie in die gleiche Form, bevor Sie vergleichen.
:::

:::esempio{titolo="Eine Testaufgabe mit dem Gegenereignis lösen"}
Durch das Starten einer Münze $5$ mal, die Wahrscheinlichkeit, mindestens einen Kopf zu bekommen, ist zwischen $\dfrac{5}{32}$, $\dfrac{1}{2}$, $\dfrac{31}{32}$, $\dfrac{1}{32}$ und $\dfrac{5}{2}$. Option $\dfrac{5}{2}$ ist größer als $1$, daher wird sie ausgeschlossen. Das gegenteilige Ereignis "kein Kopf" hat den einzigen günstigen Fall $CCCCC$ von $2^5 = 32$, so dass die Wahrscheinlichkeit $1 - \dfrac{1}{32} = \dfrac{31}{32}$ ist gesucht.
:::
