---
titolo: "Mengen und Grundlagen der Logik"
sommario: "Mengenoperationen und Abzählen, Relationen und Funktionen, notwendige und hinreichende Bedingungen, Verneinungen und Gegenbeispiele."
---

## Elemente und Teilmengen

:::definizione{#concetti titolo="Element- und Teilmengenbeziehung"}
Eine **Menge** ist eine Sammlung von Objekten, bei der man für jedes Objekt sagen kann, ob es dazugehört oder nicht. Die Objekte der Menge heißen **Elemente**. Eine Menge bezeichnet man mit einem Großbuchstaben. Ihre Elemente schreibt man in geschweifte Klammern und trennt sie durch ein Semikolon. Die Reihenfolge spielt keine Rolle. Deshalb bezeichnen $\{1;2;3\}$ und $\{3;1;2\}$ dieselbe Menge.

Das Symbol $\in$ wird als "zugehörig" bezeichnet. Der Ausdruck $x\in A$ bedeutet, dass $x$ ein Element von $A$ ist. Das Symbol $\notin$ wird "nicht gehört". Für $A=\{1;2;3\}$ hat man $2\in A$ und $5\notin A$.

Ein Ganzes teilt sich auf zwei Arten zu.

- Durch die Auflistung, das heißt, durch das Schreiben aller Elemente, wie in $A=\{1;2;3\}$.
- Durch eine Eigenschaft, das heißt, durch Schreiben der Bedingung, dass seine Elemente erfüllen, wie in $A=\{x\in\mathbb Z\mid 1\le x<4\}$.

In der zweiten Notation wird der vertikale Balken "als". Das Symbol $\mathbb Z$ gibt die gesamte Zahl $\ldots,-2,-1,0,1,2,\ldots$ an, unter denen die Elemente gesucht werden. Die Ungleichung $1\le x<4$ zeigt die ganzen zu bewahrenden. Das Vorzeichen $\le$ wird "minor oder gleich" und umfasst $1$, während das Vorzeichen $<$ $4$ nicht gilt. Die ganzen, die die Bedingung erfüllen, sind $1$, $2$ und $3$, so dass die beiden Schriften zeigen die gleiche Einheit.

Eine $A$-Einheit ist ein **Sub-Komplex** von $B$, wenn jedes Element von $A$ auch $B$ gehört. Es schreibt $A\subseteq B$ und es heißt "$A$ ist in $B$ enthalten." Dieser Bericht nennt sich Einbeziehung. Zum Beispiel $\{1;3\}\subseteq\{1;2;3\}$. Wenn es auch ein Element von $B$ gibt, das nicht zu $A$ gehört, dann ist die Aufnahme eigenartig und wird $A\subsetneq B$ geschrieben. Im Beispiel ist die Einbeziehung eigenartig, weil $2$ zum zweiten und nicht zum ersten gehört.

Der **universale Satz** $U$ ist der Satz aller in einem Problem betrachteten Objekte. Die leere Menge $\varnothing$ ist der Satz, der Nullelemente hat, und er ist eine Teilmenge von jedem Satz $B$. Die Negation der Einschluss $\varnothing\subseteq B$ würde ein Element von $\varnothing$ erfordern, das nicht zu $B$ gehört und $\varnothing$ keine Elemente hat.
:::

:::esempio{titolo="Eine Eigenschaft und eine Teilmengenbeziehung erkennen"}
Sowohl $U=\{0;1;2;3;4;5;6;7\}$. Ein Vielfaches von $2$ ist eine Zahl, die durch Multiplikation von $2$ mit einem Ganzen erreicht wird, und das Gleiche gilt für die Vielfachen von $4$. $B$ sei der Satz von Vielfachen von $2$ in $U$ und $A$ der Satz von Vielfachen von $4$ in $U$.

Da $0=4\cdot0$ ist Null ein Vielfaches von $4$ und gehört zu $A$. Sie geben $A=\{0;4\}$ und $B=\{0;2;4;6\}$.

Jedes Vielfache von $4$ wird $4k$ geschrieben, wobei $k$ eine ganze Zahl ist. Da $4k=2(2k)$ ist die gleiche Zahl auch $2$ multipliziert mit der ganzen $2k$, also ist sie ein Vielfaches von $2$ und gehört zu $B$. Daraus folgt, dass $A\subseteq B$. Der Punkt $2$ gehört zu $B$ und gehört nicht zu $A$, also ist die Einfügung korrekt und $A\subsetneq B$.

In der Abbildung sind die Zahlen $1$, $3$, $5$, $7$ die Elemente von $U$ außerhalb $B$.

::venn{tipo="incluso" nomi="B,A" zone="ab" universo=1 elementi="a:2,6;ab:0,4;u:1,3,5,7" titolo="Der Bereich von $A$ liegt vollständig im Bereich von $B$"}
:::

::::teorema{#doppia-inclusione titolo="Gleichheit durch gegenseitige Inklusion"}
Zwei Sätze sind gleich, wenn sie die gleichen Elemente haben. Zwei Sätze $A$ und $B$ sind gleich, wenn und nur wenn $A\subseteq B$ und $B\subseteq A$. Der Ausdruck "wenn und nur wenn" bedeutet, dass jede der beiden Aussagen genau dann wahr ist, wenn die andere wahr ist. Dieses Kriterium ist nützlich, wenn derselbe Satz durch Eigenschaften beschrieben wird, die auf verschiedene Weise geschrieben werden.

:::dimostrazione
Wenn $A=B$, die beiden Sätze die gleichen Elemente haben, so gehört ein Element von beiden Sätzen zum anderen und beide Einschlüsse halten. Umgekehrt gehört, wenn beide Einschlüsse halten, ein Element von $A$ zu $B$ durch die erste Einschlüsse und ein Element von $B$ gehört zu $A$ durch die zweite. Die Mengen haben also die gleichen Elemente.
:::
::::

:::attenzione
Das Symbol $\in$ verbindet ein Element mit einem Set, während $\subseteq$ zwei Mengen verbindet.

Sowohl $A=\{0;2\}$. Zero ist ein Element von $A$, also $0\in A$. Die Notation $\{0\}$ bezeichnet stattdessen den Satz, dessen einziges Element Null ist. Der Satz $\{0\}$ ist eine Teilmenge von $A$, weil sein einziges Element zu $A$ gehört und wir $\{0\}\subseteq A$ schreiben.

Der Satz $\varnothing$ hat Nullelemente, während $\{0\}$ ein Element hat, also sind sie deutlich.

Eine Einheit kann als Element einer anderen Einheit erscheinen. In $C=\{\varnothing;4\}$ gibt es zwei Elemente, die leere Menge und die Zahl $4$, also $\varnothing\in C$.
:::

## Vereinigung, Schnittmenge und Differenz

:::definizione{#regole titolo="Operationen und Zugehörigkeit"}
$A$ und $B$ sollen zwei Teilmengen des Universal-Mengen $U$ sein. A von $A$ und $B$ werden vier neue Sätze gebaut.

- Die **Union** $A\cup B$ enthält die Elemente, die zu mindestens einer der beiden Gruppen gehören, einschließlich der Elemente, die zu beiden gehören.
- Der **Intersection** $A\cap B$ enthält die gemeinsamen Elemente, das heißt die zu $A$ und $B$ gehörenden.
- Der Unterschied $A\setminus B$ enthält die Elemente von $A$, die nicht zu $B$ gehören.
- Das **complement** $A^c=U\setminus A$ enthält alle Elemente von $U$, die nicht zu $A$ gehören.

Für $U=\{1;2;3;4;5\}$, $A=\{1;2;3\}$ und $B=\{3;4\}$ erhalten wir
$$
\begin{aligned}
A\cup B&=\{1;2;3;4\},& A\cap B&=\{3\},\\[6pt]
A\setminus B&=\{1;2\},& A^c&=\{4;5\}.
\end{aligned}
$$
Die Ergänzung hängt von $U$ ab, während der Unterschied $A\setminus B$ allein durch die beiden Mengen $A$ und $B$ bestimmt wird.

Ein Element $x$ von $U$ liegt in genau einer der vier Regionen, die durch $A$ und $B$ bestimmt werden. Die Tabelle unterscheidet die Regionen auch dann, wenn man leer ist.

| Anteil an $A$ | Anteil an $B$ | Gebiet $x$ |
|---|---|---|
| $x\in A$ | $x\in B$ | $x\in A\cap B$ |
| $x\in A$ | $x\notin B$ | $x\in A\setminus B$ |
| $x\notin A$ | $x\in B$ | $x\in B\setminus A$ |
| $x\notin A$ | $x\notin B$ | $x\in U\setminus(A\cup B)$ |

Die Union vereint die ersten drei Regionen. In der Anfrage "genau eine der beiden Sätze" kommen nur die zweite und die dritte. Zwei Sätze sind **disjoint**, wenn die erste Region leer ist, das heißt, wenn $A\cap B=\varnothing$.
:::

:::esempio{titolo="Vier Bereiche mit vorgegebenen Elementen"}
Sia $U=\{-2;0;1;2;3;4;5\}$, $A=\{-2;0;3\}$ und $B=\{0;2;4\}$. Der Punkt $0$ ist das einzige gemeinsame Element, also $A\cap B=\{0\}$. Die Verbindung wird durch die Erhaltung aller Elemente von $A$ und durch die Hinzufügung von $B$ nur $2$ und $4$ erreicht, weil $0$ bereits vorhanden ist. Man erhält $A\cup B=\{-2;0;2;3;4\}$.

::venn{tipo="due" zone="a,ab,b" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="Die Vereinigung umfasst die drei Bereiche innerhalb der Kreise"}

Für den Unterschied $A\setminus B$ starten wir von $A$ und entfernen das Element $0$, das ebenfalls zu $B$ gehört. Man erhält $A\setminus B=\{-2;3\}$. Umkehren der Bestellung, beginnen wir von $B$ und wieder entfernen $0$, also $B\setminus A=\{2;4\}$.

::venn{tipo="due" zone="b" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="Bei der Differenz $B\setminus A$ geht man vom Kreis für $B$ aus"}

Für das Komplement von $A$ starten wir von $U$ und entfernen $-2$, $0$ und $3$. Man erhält $U\setminus A=\{1;2;4;5\}$. Die Ergänzung enthält $2$ und $4$, die zu $B$ gehören, zusammen mit den Elementen außerhalb beider Sets. Die beiden Zahlen außerhalb beider Sätze sind $1$ und $5$.

::venn{tipo="due" zone="b,u" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="Das Komplement von $A$ umfasst alle Bereiche außerhalb des zugehörigen Kreises"}
:::

:::esempio{titolo="Wann die Schnittmenge leer ist"}
$U=\{1;2;3;4;5;6\}$, lass $P$ die Menge der geraden Zahlen sein und $D$ die Menge der ungeraden Zahlen, das heißt $P=\{2;4;6\}$ und $D=\{1;3;5\}$. Eine ganze Zahl hat einen einzigartigen Rest, wenn sie durch $2$ geteilt wird. Der Rest ist $0$ für gerade Zahlen und $1$ für ungerade Zahlen. Daher ist keine Zahl gleich und ungerade, und die beiden Sätze sind disjoint. Da jede Zahl in $U$ gleich oder ungerade ist, ist ihre Vereinigung alle von $U$.

::venn{tipo="disgiunti" nomi="P,D" zone="a,b" universo=1 elementi="a:2,4,6;b:1,3,5" titolo="Die Unterscheidung nach geraden und ungeraden Zahlen zerlegt $U$ in zwei disjunkte Mengen"}
:::

## Bereiche abzählen

::::teorema{#metodo titolo="Formel für die Vereinigung"}
Eine Menge ist endlich, wenn ihre Elemente zählen können bis zum letzten. Für endliche Sätze $A$ und $B$, schreiben $|A|$ für die Anzahl der Elemente von $A$, auch als die Kardinalität von $A$. Für $A=\{1;2;3\}$ gilt $|A|=3$. Die Formel lautet:
$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$
Die Summe $|A|+|B|$ zählt die gemeinsamen Elemente zweimal, einmal in $A$ und einmal in $B$. $|A\cap B|$ subtrahieren lässt jedes Element genau einmal gezählt. Für $A=\{1;2;3\}$ und $B=\{3;4\}$ ist die Gewerkschaft $\{1;2;3;4\}$ und die Formel gibt $3+2-1=4$.

Die drei rechts liegenden Werte bestimmen die Anzahl der Objekte, die mindestens eine der beiden Bedingungen erfüllen. Wenn die Summe $|A\cup B|$ bekannt ist, wird dieselbe Formel für $|A\cap B|$ gelöst, was $|A\cap B|=|A|+|B|-|A\cup B|$ ergibt.

:::dimostrazione
Wir zählen die Verbindung, indem wir mit $A$ beginnen und nur die Elemente von $B\setminus A$ hinzufügen, da diese die einzigen Elemente von $B$ sind, die noch gezählt werden. Also gilt $|A\cup B|=|A|+|B\setminus A|$. Die Menge $B$ teilt sich in den gemeinsamen Teil $A\cap B$ und den äußeren Teil $B\setminus A$ auf, die disjoint sind. So $|B|=|A\cap B|+|B\setminus A|$, das heißt, $|B\setminus A|=|B|-|A\cap B|$. Dieser Wert in die Summe $|A|+|B\setminus A|$ zu ersetzen, gibt die Formel an.
:::
::::

:::esempio{titolo="Vom Außenbereich zur Schnittmenge"}
Von $30$ Studenten besuchen $17$ das Theater und $14$ die Musik. Fünf Studenten besuchen weder den Workshop. Schreiben Sie $T$ für die Gruppe der Studenten, die Theater besuchen und $M$ für die Gruppe der Studenten, die Musik besuchen. Die fünf Studenten ohne Workshop sind außerhalb der Gewerkschaft $T\cup M$, also die Zahl, die mindestens einen besuchen ist $30-5=25$. Die Formel der Gewerkschaft gibt
$$
\begin{aligned}
|T\cap M|&=|T|+|M|-|T\cup M|\\[6pt]
&=17+14-25\\[6pt]
&=6.
\end{aligned}
$$
Sechs Studenten besuchen beide Workshops. Die Region mit $17-6=11$ Studenten und die Region mit $14-6=8$ Schülern. Wer genau an einem Labor teilnimmt, nimmt eine dieser beiden Regionen auf, so dass die Gesamtzahl $11+8=19$ in diesem Fall erforderlich wäre. Die vier Regionen rekonstruieren die ganze Klasse seit $11+6+8+5=30$.

In der Abbildung ist jede Zahl die Kardinalität einer Region.

::venn{tipo="due" nomi="T,M" zone="a,b" universo=1 elementi="a:11;ab:6;b:8;u:5" titolo="Die Schüler in den beiden farbigen Bereichen besuchen genau einen Kurs"}
:::

:::osservazione{titolo="Vereinbarkeit der Anzahlen prüfen"}
$A$ und $B$ seien Teilmengen eines endlichen Universalsatzes $U$. Die Schnittstelle ist in jeder der beiden Sätze enthalten, so dass sie höchstens so viele Elemente wie die kleinere enthält. Wir schreiben $|A\cap B|\le\min(|A|,|B|)$, wo $\min$ die kleinere der beiden Zahlen bezeichnet.

Die Gewerkschaft ist in $U$, also $|A\cup B|\le |U|$ enthalten. Mit der Formel der Gewerkschaft lautet diese Ungleichung $|A|+|B|-|A\cap B|\le|U|$, was $|A\cap B|\ge |A|+|B|-|U|$ ergibt.

Wenn in einer Gruppe von $20$ Personen $14$ einen Dienst und $12$ einen anderen nutzen, verwenden mindestens $14+12-20=6$ beide und mehr als $12$ Personen beide. Eine Zahl, die $4$ Personen am Schnittpunkt zuweist, würde eine Vereinigung von $14+12-4=22$ Personen bedeuten. Die Gruppe hat $20$ Personen, so dass Wert dem gegebenen universellen Satz widerspricht.
:::

## Verknüpfte Operationen und de Morgansche Gesetze

::::teorema{#applicazioni titolo="Komplemente von Mengenverknüpfungen"}
Ein Element ist außerhalb der Vereinigung von zwei Sätzen, wenn es außerhalb von beiden ist. Ein Element ist außerhalb der Kreuzung, wenn es sich außerhalb mindestens eines der beiden befindet. Diese beiden Regeln werden De Morgans Gesetze genannt. Für die Untersätze $A$ und $B$ von $U$ sind sie geschrieben
$$
\begin{aligned}
(A\cup B)^c&=A^c\cap B^c,\\[6pt]
(A\cap B)^c&=A^c\cup B^c.
\end{aligned}
$$
Die Gesetze übersetzen Anforderungen wie "weder Bedingung" unter Verwendung der Ergänzungen der individuellen Bedingungen.

:::dimostrazione
Wir zeigen, dass die beiden Sätze in jeder Gleichheit die gleichen Elemente haben. $x$ sei ein Element von $U$. Zu $(A\cup B)^c$ gehören bedeutet, außerhalb der Gewerkschaft zu sein, das heißt, außerhalb beider Sätze. Dies entspricht der Zugehörigkeit zu $A^c$ und $B^c$, also zu $A^c\cap B^c$.

Für die zweite Gleichheit gehört $x$ zu $(A\cap B)^c$, wenn sie außerhalb der gemeinsamen Portion liegt. In diesem Fall scheitert mindestens eine der beiden Zugehörigkeiten, d.h. $x\notin A$ oder $x\notin B$. Dies entspricht der Forderung, $x$ mindestens einer Ergänzung zuzuweisen, also $A^c\cup B^c$. In beiden Fällen gilt die Gleichwertigkeit für alle $x$ in $U$, so dass die beiden Sätze gleich sind.
:::
::::

:::esempio{titolo="Außerhalb des gemeinsamen Bereichs"}
Sia $U=\{0;1;2;3;4;5;6\}$, $A=\{0;2;4;6\}$ und $B=\{4;5;6\}$. Die gemeinsamen Elemente sind $4$ und $6$, also $A\cap B=\{4;6\}$. $4$ und $6$ von $U$ zu entfernen, gibt die Ergänzung $(A\cap B)^c=\{0;1;2;3;5\}$.

Die gleiche Menge wird durch die Berechnung der Ergänzungen zuerst und dann die Gewerkschaft erhalten. Es ist $A^c=\{1;3;5\}$ und $B^c=\{0;1;2;3\}$, also $A^c\cup B^c=\{0;1;2;3;5\}$. Der Punkt $5$ gehört zu $B$ und ist außerhalb $A$, so dass sie in der Ergänzung der Kreuzung bleibt.

::venn{tipo="due" zone="a,b,u" ambiente="U" elementi="a:0,2;ab:4,6;b:5;u:1,3" titolo="Außerhalb der Schnittmenge bleiben drei Bereiche von $U$"}
:::

::::teorema{#distributiva titolo="Distributivgesetz für Schnitt und Vereinigung"}
In einem Ausdruck mit mehreren Operationen wird zuerst die in Klammern geschriebene Operation durchgeführt. Für drei Teilmengen $A,B,C$ von $U$,
$$
A\cap(B\cup C)=(A\cap B)\cup(A\cap C).
$$
Der Ausdruck links vom gleichen Vorzeichen wird die linke Seite und die rechte Seite genannt.

:::dimostrazione
Wir zeigen die beiden Einschlüsse, und die Gleichheit folgt durch gegenseitige Einmischung. Ein Element der linken Seite liegt in $A$ und mindestens in einem von $B$ und $C$. Wenn es zu $B$ gehört, dann liegt es in $A\cap B$. Wenn es zu $C$ gehört, dann liegt es in $A\cap C$. Sie gehört daher zur Vereinigung auf der rechten Seite. Umgekehrt gehört ein Element der rechten Seite zu einem der beiden Schnittpunkte. Dies garantiert eine Zugehörigkeit in $A$ und in mindestens einem der $B$ und $C$, also in der linken Seite.
:::

Wir haben auch $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$. Die Zugehörigkeit zu $A$ reicht für die Zugehörigkeit in beiden Gewerkschaften aus. Außerhalb von $A$ ist eine Zugehörigkeit in $B$ und $C$ erforderlich, d.h. eine Zugehörigkeit in $B\cap C$. In beiden Fällen gehört das Element zu $A\cup(B\cap C)$.
::::

:::esempio{titolo="Eine gemeinsame Bedingung für zwei Möglichkeiten"}
Sia $A=\{1;2;3;4\}$, $B=\{2;3;5\}$ und $C=\{3;4;5;6\}$. Wir berechnen zuerst die Gewerkschaft $B\cup C=\{2;3;4;5;6\}$. Die Elemente von $A$, die zu dieser Vereinigung gehören, sind $2$, $3$ und $4$, also $A\cap(B\cup C)=\{2;3;4\}$.

Mit dem Verteilungsgesetz berechnen wir zuerst $A\cap B=\{2;3\}$ und $A\cap C=\{3;4\}$ und nehmen dann ihre Vereinigung ein. Das gibt $\{2;3;4\}$ wieder. Der Punkt $3$ erfüllt beide Alternativen und erscheint einmal im Ergebnis.

In der Abbildung enthält das Universal-Set auch $7$, die außerhalb der drei Sätze ist.

::venn{tipo="tre" zone="ab,ac,abc" universo=1 elementi="a:1;ab:2;ac:4;abc:3;bc:5;c:6;u:7" titolo="Farbig sind die Teile von $A$, die zu mindestens einer der Mengen $B$ und $C$ gehören"}
:::

## Paare, kartesisches Produkt und Relationen

:::definizione{#relazioni titolo="Geordnete Paare und kartesisches Produkt"}
Ein **geordnetes Paar** $(a;b)$ besteht aus zwei Objekten, die in einer festen Reihenfolge geschrieben werden. Das Objekt $a$ ist die erste und $b$ die zweite Koordinatenkoordinate. Die Paare $(a;b)$ und $(c;d)$ sind gleich, wenn beide Bedingungen erfüllt sind
$$
\begin{cases}
a=c\\
b=d
\end{cases}
$$
Die Paare $(1;2)$ und $(2;1)$ sind daher unterschiedlich, während die Sätze $\{1;2\}$ und $\{2;1\}$ gleich sind.

Das **Cartesische Produkt** $A\times B$ ist der Satz aller Paare, deren erste Koordinaten $A$ und deren zweite Koordinaten $B$ sind. Eine **Bericht** von $A$ zu $B$ ist eine Teilmenge von $A\times B$, das heißt, eine Auswahl von einigen dieser Paare.

Wenn $A$ und $B$ endlich sind, erzeugt jedes Element von $A$ genau $|B|$ Paare, eines für jedes Element von $B$. Paare, die durch zwei verschiedene Elemente von $A$ erzeugt werden, haben verschiedene erste Koordinaten, so dass sie verschiedene Paare sind. Die Zählungen summieren sich somit auf $|A\times B|=|A|\,|B|$. Wenn einer der beiden Sätze leer ist, steht für eine der beiden Koordinaten keine Wahl. Es wird kein Paar gebildet, also ist das Produkt leer.
:::

:::esempio{titolo="Sechs Paare und eine Relation"}
$A=\{-1;2\}$ und $B=\{0;1;3\}$. Das Produkt $A\times B$ hat $2\cdot3=6$ Paare. Die Paare mit der ersten Koordinaten $-1$ sind $(-1;0)$, $(-1;1)$ und $(-1;3)$. Die anderen drei haben die erste Koordinaten $2$ und sind $(2;0)$, $(2;1)$ und $(2;3)$.

Das Verhältnis, das $a<b$ erfordert, hält alle drei Paare mit $a=-1$, weil $-1$ weniger als $0$, $1$ und $3$ ist. Unter denen mit $a=2$ hält es nur $(2;3)$, weil $2<3$ während $2<0$ und $2<1$ falsch sind. Die Beziehung ist daher $\{(-1;0);(-1;1);(-1;3);(2;3)\}$.

Um zu entscheiden, ob $(3;2)$ zur Relation gehört, werden die Koordinaten zuerst überprüft. Da $3\notin A$ ist das Paar bereits außerhalb des Produktes $A\times B$.

In der kartesischen Ebene ist das Paar $(a;b)$ der Punkt mit $a$ auf der horizontalen $x$-Achse und $b$ auf der vertikalen $y$-Achse. Die erste Koordinierung eines Punktes heißt Abszisse und die zweite ordentliche. Die drei Punkte mit scissa $-1$ stehen auf einer vertikalen Geraden und die drei Punkte mit scissa $2$ auf einer anderen.

::grafico{xmin=-2 xmax=3 ymin=-1 ymax=4 punti="-1,0;-1,1;-1,3;2,0;2,1;2,3" titolo="Die sechs Punkte von $A\times B$ liegen auf zwei senkrechten Geraden"}
:::

## Relationen, die Funktionen sind

:::definizione{#funzioni titolo="Definitionsmenge, Zielmenge und Bilder"}
Eine **Funktion** $f$ von $A$ bis $B$ ist ein Verhältnis, das jedem Element $a$ von $A$ ein Element von $B$ zuweist. Dieses Element wird als Bild von $a$ und zeigt mit $f(a)$, die Sie lesen "$f$ von $a$." Die Menge $A$ ist **Definitionsmenge**und $B$ ist**Definitionsmenge**. Es wird $f:A\to B$ geschrieben. Der Pfeil $\mapsto$ verbindet ein Element mit seinem Bild, und $a\mapsto f(a)$ heißt "$a$ geht in $f(a)$."

Eine Funktion wird auch mit einer Formel zugeordnet. Für die Funktion $f(x)=2x+3$ wird das Bild von $-1$ berechnet, indem $-1$ für $x$ ersetzt wird, was $f(-1)=2\cdot(-1)+3=1$ ergibt. Wenn die Definitionsmenge und die Codomain der Satz $\mathbb R$ der reellen Zahlen sind, das heißt, von allen Zahlen, die auf der Zahlenzeile dargestellt sind, schreiben wir $f:\mathbb R\to\mathbb R$.

Das Bild $f(A)$ ist der Satz von Elementen von $B$ tatsächlich als das Bild von einigen Element von $A$ erhalten.

Um zu überprüfen, ob eine endliche Beziehung eine Funktion ist, werden die Paare nach erster Koordinatengruppe gruppiert. Die Relation ist eine Funktion, wenn jedes Element der Definitionsmenge als erste Koordinaten von genau einem Paar erscheint.
:::

:::esempio{titolo="Die Zielmenge enthält auch unerreichte Werte"}
Lassen Sie $A=\{0;1;2\}$ und $B=\{1;3;5;8\}$ und betrachten Sie die Regel $f(x)=2x+1$. Die Bilder sind
$$
\begin{aligned}
f(0)&=2\cdot0+1=1,\\[6pt]
f(1)&=2\cdot1+1=3,\\[6pt]
f(2)&=2\cdot2+1=5.
\end{aligned}
$$
Die Regel erzeugt die Paare $(0;1)$, $(1;3)$ und $(2;5)$. Jedes Element von $A$ tritt einmal als erste Koordinaten auf und jede zweite Koordinatenzahl gehört zu $B$, so dass die Regel eine Funktion von $A$ bis $B$ definiert. Die codomain enthält auch $8$, das ist nicht das Bild eines Elements, während das Bild $f(A)=\{1;3;5\}$ ist.

In der Grafik wird jeweils ein Wert von $x$ angegeben, der einen eindeutigen Punkt identifiziert.

::grafico{xmin=-1 xmax=3 ymin=0 ymax=9 punti="0,1;1,3;2,5" titolo="Der Graph enthält nur die Punkte des vorgegebenen Definitionsbereichs"}
:::

:::attenzione
$A=\{0;1;2\}$ und $B=\{3;4\}$.

- Die Beziehung $\{(0;3);(1;4)\}$ lässt $2$ aus, d.h. kein Paar hat $2$ als erste Koordinaten. Die Paare definieren daher keine Funktion von $A$ bis $B$.
- Die Relation $\{(0;3);(0;4);(1;3);(2;3)\}$ weist zwei Bilder zu $0$ und definiert eine Funktion aus einem anderen Grund nicht.
- Die Relation $\{(0;3);(1;3);(2;4)\}$ erfüllt beide Anforderungen und ist eine Funktion.

In der dritten Beziehung haben die beiden Elemente $0$ und $1$ das gleiche Bild $3$. Dies ist erlaubt, da jeder der beiden einen eindeutigen Wert zugewiesen wird.
:::

## Aussagen und Wahrheitstabellen

:::definizione{#esempi titolo="Aussagen und logische Verknüpfungen"}
Ein **Vorschlag**, auch als "Vermerk" bezeichnet, ist ein Satz, von dem man sagen kann, ob er wahr oder falsch ist. Wahr und falsch sind die beiden Werte der Wahrheit. "$7$ ist gleich" ist eine falsche Aussage. Der Term "$x>3$" hängt vom Wert von $x$ ab, so wird er nur dann ein Satz, wenn ein Wert von $x$ zugewiesen wird. Mit $x=5$ ist der resultierende Satz "$5>3$" wahr.

Die Buchstaben $p$ und $q$ stellen Sätze dar. Ein **Connectiv** ist ein Symbol, das einen neuen Satz aus einem oder zwei gegebenen Sätzen bildet.

- Die Konjunktion $p\land q$ heißt "$p$ und $q$." Es ist wahr, wenn $p$ und $q$ Beide sind echt.
- Die Auflösung $p\lor q$ lautet "$p$ oder $q$." Es ist wahr, wenn mindestens ein $p$ und $q$ Es ist wahr.
- Die Negation $\neg p$ heißt "nicht $p$." Es tauscht die beiden Werte aus, also ist es wahr, wenn $p$ falsch ist und wenn $p$ falsch ist.

Eine **Wahrheitstabelle** führt eine Zeile, alle Kombinationen der Werte von $p$ und $q$ mit dem Wert der zusammengesetzten Sätze auf.

| $p$ | $q$ | $p\land q$ | $p\lor q$ | $\neg p$ |
|---|---|---|---|---|
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

Die Zeilen werden mit **T** für true und **F** für false gelesen. In der ersten Zeile $p$ und $q$ sind beide wahr und die Disjunktion ist wahr, so dass das "oder" von $\lor$ verwendet wird, d.h. es deckt den Fall, in dem beide halten. Der Satz "genau eine von $p$ und $q$" entspricht nur den beiden mittleren Reihen.
:::

:::esempio{titolo="Einen zusammengesetzten Ausdruck lesen"}
Sia $p$ der Satz "$9$ ist ungerade" und $q$ der Satz "$9$ ist größer als $10$." Die erste ist wahr, die zweite ist falsch.

Für den Ausdruck $p\land\neg q$ berechnen wir zunächst $\neg q$. Da $q$ falsch ist, ist $\neg q$ wahr. Die Sätze $p$ und $\neg q$ sind beide wahr, also ist $p\land\neg q$ wahr.

Für den Ausdruck $\neg(p\land q)$ berechnen wir zunächst die Konjunktion $p\land q$. $q$ ist falsch, $p\land q$ ist falsch, $\neg(p\land q)$ also wahr.

Mit diesen Werten von $p$ und $q$ haben die beiden Ausdrücke den gleichen Wert. Zwei Ausdrücke sind **äquivalent**, wenn sie in jeder Zeile der Tabelle den gleichen Wert haben.

| $p$ | $q$ | $p\land\neg q$ | $\neg(p\land q)$ |
|---|---|---|---|
| V | V | F | F |
| V | F | V | V |
| F | V | F | V |
| F | F | F | V |

In der vierten Reihe, wo $p$ und $q$ beide falsch sind, ist der erste Ausdruck falsch und der zweite wahr. Die beiden Ausdrücke sind daher nicht gleichwertig. Eine einzige vereinbarte Zeile legt keine Gleichwertigkeit fest.
:::

## Implikation, Umkehrung und Kontraposition

::::teorema{#problemi titolo="Hinreichende und notwendige Bedingung"}
Die **-Implikation** $p\Rightarrow q$ lautet "wenn $p$ dann $q$" oder "$p$ bedeutet $q$." Die Aussage $p$ ist die Voraussetzung und $q$ ist die Schlussfolgerung. Die Implikation $p\Rightarrow q$ ist genau falsch, wenn $p$ wahr ist und $q$ falsch ist.

| $p$ | $q$ | $p\Rightarrow q$ | $\neg q$ | $\neg p$ | $\neg q\Rightarrow\neg p$ |
|---|---|---|---|---|---|
| V | V | V | F | F | V |
| V | F | F | V | F | F |
| F | V | V | F | V | V |
| F | F | V | V | V | V |

Betrachten Sie den Satz "wenn ein Ganzer mehrere $4$ ist, dann ist er gleich." Die Zahl $8$ ist mehrfach von $4$ und gleich, wie in der ersten Zeile. Die Zahl $6$ ist gleich, ohne dass sie mehrere $4$ beträgt, wie in der dritten Zeile. Die Zahl $3$ Sie ist in der vierten Zeile. Keiner von drei widerlegt den Satz. Es würde nur ein Vielfaches von $4$ ungeraden widerlegen, was der zweiten Zeile entspricht.

Wenn $p\Rightarrow q$ hält, ist $p$ eine **ausreichende** Bedingung für $q$, weil die Wahrheit von $p$ genug ist, $q$ zu haben. $q$ ist außerdem eine **notwendige** Bedingung für $p$, denn wenn $q$ falsch ist, ist $p$ auch falsch. Im Beispiel, Mehrfach sein von $4$ ist genug, um gleich zu sein, und Gleich sein ist notwendig, um Mehrfachsein von $4$.

Das **Kontrapositiv** von $p\Rightarrow q$ ist die Implikation $\neg q\Rightarrow\neg p$. Das Kontrapositiv hat immer den gleichen Wahrheitswert wie die ursprüngliche Implikation.

:::dimostrazione
Eine Implikation ist nur dann falsch, wenn ihre Voraussetzung wahr ist und ihre Schlussfolgerung falsch ist. Das Kontrapositiv hat Voraussetzung $\neg q$ und Schlußfolgerung $\neg p$, also ist es falsch, wenn $\neg q$ wahr ist und $\neg p$ falsch ist, das heißt, wenn $q$ falsch ist und $p$ wahr ist. Dies ist der gleiche Fall, in dem $p\Rightarrow q$ falsch ist. Beide Implikationen sind im gleichen Fall falsch und in den anderen auch wahr, so dass sie gleichwertig sind. In der Tabelle fallen die dritte und die sechste Spalte zusammen.
:::
::::

:::esempio{titolo="Richtung des Kriteriums"}
Jedes ganze Vielfache von $12$ ist ein Vielfaches von $4$. Ein Vielfaches von $12$ wird $12k$ mit $k$ Ganzen geschrieben, und aus dem Schreiben $12k=4(3k)$ ergibt sich die Teilung durch $4$. Das Vielfache von $12$ ist also ausreichend, um ein Vielfaches von $4$ zu sein.

Das **converse** einer Implikation tauscht die Voraussetzung und den Schluss aus. Hier sagt die Kehrseite, dass jedes Vielfache von $4$ ein Vielfaches von $12$ ist. Ein **Gegenbeispiel** ist ein Fall, der die Voraussetzung eines Satzes und nicht seine Schlussfolgerung erfüllt, und ein einziges Beispiel reicht aus, um den Satz für falsch zu erklären. Die ganze Zahl $8$ ist ein Vielfaches von $4$, weil $8=4\cdot2$ und nicht ein Vielfaches von $12$ ist. Die ganze Zahl $8$ erfüllt die Voraussetzung des Konversen und versagt seine Schlussfolgerung, so ist es ein Gegenbeispiel und das Konverse ist falsch.

Das Kontrapositiv des ursprünglichen Kriteriums sagt stattdessen, dass jede ganze Zahl, die kein Vielfaches von $4$ ist, kein Vielfaches von $12$ ist.

Schreiben $a\mid b$ heißt "$a$ teilt $b$" und bedeutet, dass $b$ ist mehrfach $a$. Schreiben $a\nmid b$ heißt "$a$ teilt nicht $b$." Mit diesen Symbolen $4\mid 8$ und $12\nmid 8$. Die Bar hat hier eine andere Bedeutung als das, was sie im Schreiben eines Satzes hat, wo sie "Talent als" lesen.
:::

## Quantoren und Verneinungen

:::definizione{#quantificatori titolo="Alle, mindestens eines, keines"}
Sowohl $D$ ein Satz und $P(x)$ eine Eigenschaft der Elemente von $D$, dh ein Satz, der wahr wird oder falsch, wenn $x$ ersetzt ein Element von $D$. Die **Quantifikatoren** sind die beiden Symbole $\forall$ und $\exists$, die darauf hinweisen, wie viele Elemente von $D$ die Eigenschaft erfüllen.

- Das Symbol $\forall$ wird "für jeden" gelesen. Der Satz $\forall x\in D,\ P(x)$ bedeutet, dass jedes Element von $D$ erfüllt die Eigenschaft und wird als universeller Satz.
- Das Symbol $\exists$ heißt "mindestens eins". Satz $\exists x\in D,\ P(x)$ bedeutet, dass mindestens ein Element von $D$ sie erfüllt und es existentiell genannt wird.

Sowohl $D$ Studenten einer Klasse und $P(x)$ die Eigenschaft "$x$ übergab die Aufgabe". "Niemand hat es geliefert," heißt es $\forall x\in D,\ \neg P(x)$.

Um "jedes Element erfüllt" zu leugnen, braucht man ein Element, das sie verletzt. Die Negation von "alle haben geliefert" ist "mindestens ein Student nicht geliefert." Um "mindestens ein Element zu leugnen, das es erfüllt," müssen alle Elemente die Geige tragen. Die Negation von "mindestens einer hat geliefert" ist "keiner hat geliefert".
$$
\begin{aligned}
\neg\bigl(\forall x\in D,\ P(x)\bigr)&\iff\exists x\in D,\ \neg P(x),\\[6pt]
\neg\bigl(\exists x\in D,\ P(x)\bigr)&\iff\forall x\in D,\ \neg P(x).
\end{aligned}
$$
Das Symbol $\iff$ wird entweder "gleich" oder "wenn und nur wenn" gelesen. Es zeigt an, dass beide Sätze wahr oder beide falsch sind.
:::

:::esempio{titolo="Ein Gegenbeispiel mit Angabe der Grundmenge finden"}
Lassen Sie $D=\{-2;-1;0;1;2\}$ und betrachten Sie die Eigenschaft $x^2>x$. Die Zahl $-1$ erfüllt sie, weil $(-1)^2=1$ und $1>-1$. Die existenzielle Aussage ist also wahr. Ein Element, das eine existenzielle Aussage wahr macht, wird Zeuge genannt, und hier $-1$ ist Zeuge.

Der Punkt $0$ versagt die Eigenschaft, weil $0^2=0$ und $0>0$ falsch sind. Die Zahl $0$ ist ein Gegenbeispiel zur universellen Aussage, die daher falsch ist.

Die Negation von $x^2>x$ ist $x^2\le x$. Die Gleichheit ist enthalten, weil eine strstrenge Ungleichung sowohl dann versagt, wenn die erste Zahl kleiner ist als die zweite und wenn die beiden Zahlen gleich sind.
:::

:::esempio{titolo="Reihenfolge zweier Quantoren"}
In $D=\{0;1\}$ ist es wahr, dass es für jedes $x\in D$ ein $y\in D$ mit $x+y=1$ gibt. In dieser Aussage $x$ wird zuerst fixiert, und dann wird ein $y$ passend zu diesem $x$ gesucht. Wenn $x=0$ wählen wir $y=1$, weil $0+1=1$. Wenn $x=1$ wir $y=0$ brauchen, weil $1+0=1$.

Das Lesen "es gibt eine $y\in D$" zuerst und dann "für jeden $x\in D$" erfordert eine einzige Wahl von $y$ für beide Tests zu arbeiten. Mit $y=0$ ergibt der Test $x=0$ $0+0=0$. Mit $y=1$ ergibt der Test $x=1$ $1+1=2$. Die beiden Tests erfordern unterschiedliche Werte von $y$, so dass diese zweite Aussage falsch ist.
:::

:::osservazione{titolo="Wenn die Grundmenge leer ist"}
In einer leeren Definitionsmenge ist eine universelle Aussage wahr, weil es falsch zu erklären ein Gegenbeispiel erfordert und die Definitionsmenge keine Elemente hat. Eine existenzielle Aussage ist falsch, weil es kein Element gibt, das die Eigenschaft befriedigen kann. Die gleiche Argumentation erklärt, warum $\varnothing$ eine Teilmenge von jedem Satz $B$ ist. Die Aussage "jedes Element von $\varnothing$ gehört zu $B$" ist eine universelle Aussage auf einer leeren Definitionsmenge.
:::

## Art der gesuchten Antwort bestimmen

:::osservazione{#controlli titolo="Menge, Element und Anzahl"}
Wenn $A=\{2;5\}$ und $B=\{5;6\}$, die Kreuzung ist der Satz $\{5\}$, sein einziges Element ist die Zahl $5$, und seine Kardinalität ist $1$. Die drei Antworten unterscheiden sich je nach Art des gewünschten Objekts.

In Fragen, die eine universelle Aussage beinhalten, wird mit derselben Prüfung identifiziert, was als Gegenbeispiel dienen kann. Die Aussage "jedes Element von $A$ gehört zu $B$" bezieht sich auf die Elemente von $A$, also ist ein Gegenbeispiel ein Element von $A$. Um es zu widerlegen, genügt die Zahl $2$, da sie in $A$ liegt und außerhalb $B$ liegt.
:::

:::esempio{titolo="Von der Aussage zu den Bereichen und zurück"}
$U=\{1;2;3;4;5;6;7;8\}$, lassen $A=\{2;4;6;8\}$ die gleichmäßigen Elemente und $B=\{5;6;7;8\}$ die Elemente größer als $4$ sein. Die Anforderung "gleich oder größer als $4$" wählt die Elemente aus, die in mindestens einem der beiden Sätze, d. h. $A\cup B$, liegen.

Seine Negation wählt die Ergänzung $(A\cup B)^c$. Nach De Morgans erstem Gesetz ist dieser Satz $A^c\cap B^c$. Die Elemente von $A^c$ sind die ungeraden Zahlen und die von $B^c$ sind die Zahlen kleiner oder gleich $4$, also $A^c\cap B^c$ besteht aus den ungeraden Zahlen, die höchstens $4$ sind. Das ergibt $\{1;3\}$, also ist die geforderte Kardinalität $2$. Die direkte Kontrolle bestätigt, dass $1$ und $3$ beide Sätze außen liegen.

::venn{tipo="due" zone="u" universo=1 elementi="a:2,4;ab:6,8;b:5,7;u:1,3" titolo="Die Verneinung der Oder-Verknüpfung beschreibt den Bereich außerhalb beider Kreise"}
:::
