---
titolo: "Gleichungen, Ungleichungen und Gleichungssysteme"
sommario: "Polynom- und Bruchgleichungen lösen, die Vorzeichen von Produkten und quadratischen Trinomen bestimmen sowie Gleichungssysteme und Parameter untersuchen."
---

## Definitionsmenge und Lösungen

:::definizione{#equazioni titolo="Lösungsmenge"}
Beide Seiten einer Gleichung müssen für denselben Wert der Unbekannten definiert sein. Die Menge aller Werte, für die sich beide Seiten berechnen lassen, heißt **Definitionsmenge** der Gleichung. Diejenigen Zahlen aus der Definitionsmenge, für die beide Seiten gleich sind, bilden die **Lösungsmenge**. Man bezeichnet sie mit $S$.

In der Gleichung $\dfrac{x+2}{x-1}=3$ ist der Nenner bei $x=1$ Null, also ist die Domäne $\mathbb R\setminus\{1\}$. Für jede Zahl in der Domäne können wir mit $x-1$ multiplizieren und den Schritt umkehren, indem wir durch denselben Faktor dividieren.

$$
\begin{aligned}
\frac{x+2}{x-1}=3
&\iff x+2=3(x-1) \\[4pt]
&\iff 2x=5 \\[4pt]
&\iff x=\frac52.
\end{aligned}
$$

Da $\dfrac52$ zur Domäne gehört, beträgt die Lösungsmenge $S=\left\{\dfrac52\right\}$. Das Symbol $\iff$ wird nur *if und if* gelesen. Jede Zeile impliziert die vorangegangene Zeile unter der Bedingung $x\neq1$.
:::

:::teorema{#equivalenza titolo="Äquivalenzumformungen"}
Zwei Gleichungen sind **äquivalent**, wenn sie die gleiche Lösung auf dem zu prüfenden Bereich haben. Der gleiche Ausdruck zu beiden Seiten hinzuzufügen ist reversibel, wenn der Ausdruck definiert ist. Das Multiplizieren oder Trennen beider Seiten durch denselben Ausdruck ist reversibel, wenn sein Wert ungleich Null ist.

Wenn ein Faktor Null sein kann, müssen die beiden Fälle vor der Teilung in Betracht gezogen werden. In $x(x-4)=0$ beispielsweise erfüllt der Wert $x=0$ die Gleichung. Für $x\neq0$ können wir durch $x$ teilen, um $x=4$ zu erhalten. Das gibt beiden Lösungen.
:::

:::esempio{titolo="Das Nullprodukt"}
Für jedes Paar von reellen Zahlen $u,v$ ist das Produkt $uv$ Null, wenn mindestens ein Faktor Null ist. Umgekehrt ergibt $u\neq0$, wenn die Division der Gleichung $uv=0$ durch $u$ $v=0$ ergibt.

$(x+3)(2x-5)=0$ entspricht somit $x+3=0$ oder $2x-5=0$. Die Lösungen sind $-3$ und $\dfrac52$. Der erste Wert macht den ersten Faktor Null, und der zweite macht den zweiten Faktor Null. Ein Nullfaktor reicht aus, damit das Produkt Null ist.
:::

:::esempio{titolo="Identität auf einer eingeschränkten Definitionsmenge"}
In Gleichung $\dfrac{x^2-4}{x-2}=x+2$ ist die Domäne $\mathbb R\setminus\{2\}$. Da $x^2-4=(x-2)(x+2)$ können wir Zähler und Nenner durch $x-2$ auf dieser Domäne teilen. Die Gleichung wird $x+2=x+2$ und hält für jeden zulässigen Wert. Der Punkt $x=2$ bleibt ausgeschlossen, da die linke Seite eine Teilung um Null beinhaltet. Eine Gleichheit, die für jeden Wert des betreffenden Bereichs gilt, wird als **Identität** bezeichnet.

Wenn die rechte Seite stattdessen $x+3$ ist, ergibt die gleiche Stornierung $x+2=x+3$. Durch die Subtrahierung von $x$ erhalten Sie $2=3$. Die Lösungsmenge ist daher leer. Geometrisch ändert sich die Situation von zwei Graphen, die eine y-Koordinate bei jeder zulässigen x-Koordinate teilen, auf zwei parallele Geraden, die durch $1$ vertikal getrennt sind.

::grafico{f="(x^2-4)/(x-2);x+3" xmin=-3 xmax=5 ymin=-2 ymax=9 punti="2,4,vuoto" titolo="Bis auf den offenen Punkt stimmt der Graph des Bruchterms mit der Geraden auf Höhe $x+2$ überein"}

:::

## Quadratische Gleichungen

::::teorema{#secondo-grado titolo="Lösungsformel"}
$a,b,c\in\mathbb R$ mit $a\neq0$. Der Punkt $\Delta=b^2-4ac$ ist der **Diskriminant**. Die Anzahl der reellen Wurzeln von $ax^2+bx+c=0$ hängt vom Vorzeichen $\Delta$ ab.

- Wenn $\Delta>0$, gibt es zwei unterschiedliche Lösungen, $\dfrac{-b+\sqrt\Delta}{2a}$ und $\dfrac{-b-\sqrt\Delta}{2a}$.
- Wenn $\Delta=0$, gibt es eine Lösung, $-\dfrac b{2a}$, eine doppelte Nullstelle genannt.
- Wenn $\Delta<0$, die eigentliche Lösung ist leer.

:::dimostrazione
Die Gleichung kann neu angeordnet werden, um das Quadrat von $2ax+b$ zu erzeugen. Da $4a\neq0$ können wir mit $4a$ multiplizieren und dann $b^2-4ac$ zu beiden Seiten hinzufügen.

$$
\begin{aligned}
ax^2+bx+c=0
&\iff 4a^2x^2+4abx+4ac=0 \\[4pt]
&\iff 4a^2x^2+4abx+b^2=b^2-4ac \\[4pt]
&\iff (2ax+b)^2=\Delta.
\end{aligned}
$$

Das Quadrat einer reellen Zahl ist immer größer oder gleich Null. Für $\Delta>0$ sind die Möglichkeiten $2ax+b=\sqrt\Delta$ und $2ax+b=-\sqrt\Delta$. Für $\Delta=0$ brauchen wir $2ax+b=0$. Die Lösung dieser linearen Gleichungen gibt die angegebenen Wurzeln.
:::
::::

:::esempio{titolo="Von der Formel zur Faktorisierung"}
Für $2x^2-x-3=0$ sind die Koeffizienten $a=2$, $b=-1$, $c=-3$. Die Formel gibt

$$
\begin{aligned}
\Delta &=(-1)^2-4\cdot 2\cdot(-3)=25,\\[4pt]
x_{1,2} &=\frac{1\pm5}{4}.
\end{aligned}
$$

Die Wurzeln sind $-1$ und $\dfrac32$. Das Polynom kann als $2(x+1)\left(x-\dfrac32\right)=(x+1)(2x-3)$ geschrieben werden. Der Koeffizient $2$ in der ersten Form erhält den Koeffizienten $x^2$ im ursprünglichen Ausdruck. Diese Faktorisierung wird helfen, festzustellen, wo das Trinom positiv ist.
:::

:::teorema{#somma-prodotto titolo="Summe und Produkt der Nullstellen"}
Wenn das Trinom $ax^2+bx+c$ mit $a\neq0$ reelle Wurzeln $r$ und $s$ hat, die zusammenfallen können, kann es als $a(x-r)(x-s)$ geschrieben werden. Die Entwicklung des Produkts wird $ax^2-a(r+s)x+ars$ erreicht. Vergleich der Koeffizienten ergibt

$$
r+s=-\frac ba,\qquad rs=\frac ca.
$$

$x^2+2x-15$ hat zum Beispiel Wurzeln $3$ und $-5$, weil ihre Summe $-2$ ist und ihr Produkt $-15$ ist. Dies kann durch Erweiterung $(x-3)(x+5)=x^2+2x-15$ überprüft werden. Wenn zwei Zahlen mit der erforderlichen Summe und Produkt zu lange dauert, ist die Lösungsformel für quadratische Gleichungen verfügbar.
:::

::::teorema{#segno-delle-radici titolo="Vorzeichen der Lösungen aus Summe und Produkt"}
Angenommen, das Trinom hat zwei reelle Wurzeln $r,s$, gezählt, auch wenn sie zusammenfallen. Wenn das Produkt $rs$ negativ ist, haben die Wurzeln entgegengesetzte Vorzeichen. Wenn $rs>0$, die Wurzeln haben das gleiche Vorzeichen, und die Summe $r+s$ identifiziert es. Wenn $rs=0$ mindestens eine Wurzel Null ist und die andere gleich der Summe ist.

:::dimostrazione
Für $rs<0$ ist das Produkt negativ, so dass beide Faktoren ungleich Null sind und sie entgegengesetzte Vorzeichen haben. Für $rs>0$ stimmen die Zeichen überein. Die Summe von zwei positiven Zahlen ist positiv, und die Summe von zwei negativen Zahlen ist negativ, so dass das Vorzeichen von $r+s$ ist ihr gemeinsames Zeichen. Für $rs=0$ verwenden Sie die Eigenschaft Nullprodukt. Wenn zum Beispiel $r=0$, die Summe $s$ beträgt.
:::
::::

:::esempio{titolo="Zwei negative Lösungen ohne Berechnung erkennen"}
Für $3x^2+13x+4=0$ ist die Diskriminante $\Delta=13^2-4\cdot3\cdot4=121>0$, also gibt es zwei deutliche reelle Wurzeln. Ihr Produkt ist $\dfrac43>0$ und ihre Summe ist $-\dfrac{13}{3}<0$. Beide Wurzeln sind daher negativ. Das sehen wir auch aus $(3x+1)(x+4)=3x^2+13x+4$. Die Faktoren geben Wurzeln $-\dfrac13$ und $-4$.

Die Differenzierbarkeit zu überprüfen, wenn keine reellen Wurzeln vorhanden sind. Für $x^2+2x+5$ wäre die formale Summe $-2$ und das Produkt $5$. $\Delta=4-20<0$, also beschreiben diese beiden Werte kein Paar echter Wurzeln. Das Diagramm von $(x+1)^2+4$ hat tatsächlich ein absolut positives Minimum.

::grafico{f="(x+1)^2+4" xmin=-4 xmax=2 ymin=-1 ymax=12 punti="-1,4,pieno,V" titolo="Ein positives Minimum schließt reelle Nullstellen aus. Damit entfällt die Untersuchung ihrer Vorzeichen"}

:::

## Vorzeichen eines Produkts

:::teorema{#prodotti titolo="Vorzeichentabelle"}
Ein Produkt von realen Faktoren ist null, wenn mindestens ein Faktor Null wert ist. Wenn alle Faktoren ungleich Null sind, kehrt jeder negative Faktor das Zeichen um. Daher ist das Produkt positiv, wenn die Anzahl der negativen Faktoren gleich und negativ ist, wenn diese Zahl seltsam ist.

Für jeden linearen Faktor $x-r$ ist das Zeichen nach links um $r$ negativ und nach rechts positiv. Für den Faktor $-2(x-r)$ werden die Zeichen umgekehrt, weil $-2<0$. Wenn die Faktoren nicht Null Polynome sind, teilen ihre Nullen die reelle Zahlenlinie in Intervalle. Jeder Faktor hat innerhalb jedes Intervalls ein konstantes Zeichen, so dass das Vorzeichen des Produkts ein Intervall nach dem anderen gefunden werden kann.
:::

:::esempio{titolo="Eine einfache und eine doppelte Nullstelle"}
Um $(x+1)^2(x-2)<0$ zu lösen, markieren Sie $-1$ und $2$ auf der Zahlengerade. Der Faktor $(x+1)^2$ ist auf beiden Seiten positiv von $-1$. Der Faktor $x-2$ ist für $x<2$ negativ.

$$
\begin{array}{c|ccc}
x & (-\infty,-1) & (-1,2) & (2,+\infty)\\ \hline
(x+1)^2 & + & + & +\\
x-2 & - & - & +\\ \hline
(x+1)^2(x-2) & - & - & +
\end{array}
$$

Da die Ungleichung streng ist, sind beide Nullen ausgeschlossen. Die Lösung ist $(-\infty,-1)\cup(-1,2)$. Bei $-1$ berührt der Graph die Achse und bleibt auf beiden Seiten darunter. Bei $2$ kreuzt der Graph die Achse und das Zeichen ändert sich.

::grafico{f="(x+1)^2*(x-2)" xmin=-3.1 xmax=3.1 ymin=-13 ymax=12 punti="-1,0,pieno;2,0,pieno" titolo="Vor $2$ ist das Produkt bis auf die doppelte Nullstelle bei $x=-1$ negativ"}

:::

:::osservazione
Die **Vielfalt** einer Wurzel $r$ ist die Anzahl der Male, die der Faktor $x-r$ in der Faktorisierung aufscheint. Bei $r$ behalten die anderen Faktoren ihre Zeichen. Eine ebene Vielfachheit gibt also auf beiden Seiten dasselbe Zeichen, während eine ungerade Vieldeutigkeit entgegengesetzte Vorzeichen gibt. In einer nicht-strikten Ungleichung gehört die Null in beiden Fällen zur Lösung, sofern sie in der Domäne ist.
:::

::::teorema{#segno-potenza-prodotto titolo="Warum das Vorzeichen an Nullstellen ungerader Vielfachheit wechselt"}
$P(x)=(x-r)^mQ(x)$, wo $m$ eine positive Ganzzahl ist und $Q(x)$ ein Produkt von realen polynomischen Faktoren ist, die bei $r$ ungleich Null sind. In einem ausreichend kleinen Intervall um $r$ ändert sich das Polynom $P$ über $r$, wenn und nur, wenn $m$ seltsam ist.

:::dimostrazione
Jeder Faktor von $Q$ ist bei $r$ ungleich Null und hält dieses Zeichen durch Stetigkeit in einem Intervall um $r$. Auf dem gemeinsamen Teil dieser Intervalle ist das Vorzeichen $Q$ fixiert. Auf der rechten Seite von $r$, $x-r$ ist positiv und so alle seine Potenzen. Links ist $x-r$ negativ, also hat die Potenz $(-1)^m$. Wenn $m$ gleich ist, ist dieses Zeichen positiv. Wenn $m$ seltsam ist, ist es $-1$ und kehrt das Vorzeichen des Produkts.
:::
::::

:::esempio{titolo="Strenge Ungleichung und isolierter Punkt"}
Das Polynom $P(x)=-(x+2)^2(x-1)$ ist bei $x<1$ positiv, außer bei $x=-2$ und bei $x>1$ negativ. Das Quadrat ist außerhalb seiner Null positiv, während $-(x-1)$ links von $1$ positiv ist. $P(x)>0$ gibt also $(-\infty,-2)\cup(-2,1)$. Der Vergleich $P(x)\leq0$ gibt stattdessen $\{-2\}\cup[1,+\infty)$. Die Doppelnull ist in diesem zweiten Satz isoliert, da Punkte sofort auf beide Seiten positives Zeichen haben.

::grafico{f="-(x+2)^2*(x-1)" xmin=-4 xmax=3 ymin=-9 ymax=9 punti="-2,0,pieno;1,0,pieno" titolo="Der Graph des Polynoms berührt die Achse bei $-2$ und schneidet sie bei $1$"}

:::

## Quadratische Ungleichungen

:::teorema{#disequazioni titolo="Vorzeichen des Trinoms"}
Nachdem alle Terme auf eine Seite verschoben werden, vergleicht eine quadratische Ungleichung das trinomiale $ax^2+bx+c$ mit Null. $a\neq0$ und $\Delta$ sollen die Diskriminante sein.

- Wenn $\Delta>0$ und die Wurzeln $r<s$ sind, hat der Ausdruck $a(x-r)(x-s)$ das Vorzeichen $a$ außerhalb $[r,s]$. Bei $(r,s)$ haben die linearen Faktoren entgegengesetzte Vorzeichen, so dass das Trinom das entgegengesetzte Vorzeichen zu $a$ hat.
- Wenn $\Delta=0$ und die doppelte Wurzel $r$ sind, entspricht das Trinom $a(x-r)^2$. Es ist Null bei $r$ und hat das Vorzeichen $a$ für jeden $x\neq r$.
- Wenn $\Delta<0$, die Identität $4a(ax^2+bx+c)=(2ax+b)^2-\Delta$ hält. Da $-\Delta>0$ ist die rechte Seite für jeden $x$ positiv. Das Trinom hat daher das Vorzeichen von $a$ auf der gesamten reellen Zahlenlinie.
:::

:::esempio{titolo="Negativer quadratischer Koeffizient"}
In $-x^2+x+6\geq0$ entspricht das Trinom $-(x+2)(x-3)$. Für $-2<x<3$ ist der erste lineare Faktor positiv und der zweite negativ. Das Minuszeichen vor dem Produkt macht daher das trinomiale Positiv auf diesem Intervall. Außerhalb davon haben die linearen Faktoren das gleiche Vorzeichen und das Trinom ist negativ. Einschließlich der Nullen ergibt $[-2,3]$.

::grafico{f="-x^2+x+6" xmin=-4 xmax=5 ymin=-10 ymax=8 punti="-2,0,pieno;3,0,pieno" titolo="Die Parabel liegt für $-2<x<3$ über der Achse und trifft sie an beiden Intervallgrenzen"}

:::

:::esempio{titolo="Zwei Graphen vergleichen"}
Die Ungleichung $x^2\leq x+2$ fragt, wo die Punkte auf der Parabel $y=x^2$ auf oder unter der Höhe der Geraden $y=x+2$ liegen. Der Unterschied ist $x^2-x-2=(x+1)(x-2)$. Das Produkt ist negativ zwischen den Nullstellen $-1$ und $2$. Da die Gleichheit an den beiden Schnittpunkten hält, ist die Lösungsmenge $[-1,2]$.

::grafico{f="x^2;x+2" xmin=-2.5 xmax=3.2 ymin=-1 ymax=8 punti="-1,1,pieno,A;2,4,pieno,B" titolo="Zwischen den Abszissen von $A$ und $B$ liegt die Parabel unterhalb der Geraden"}

:::

:::esempio{titolo="Der Schwellenwert liegt im Scheitelpunkt"}
Die Ungleichung $-2x^2+8x-5\geq3$ vergleicht eine nach unten öffnende Parabel mit einer horizontalen Geraden. Nach Subtraktion der Schwelle, Faktor $-2$ und erkennen Sie das Quadrat.

$$
\begin{aligned}
-2x^2+8x-5-3&=-2(x^2-4x+4)\\[4pt]
&=-2(x-2)^2.
\end{aligned}
$$

Das Ergebnis ist immer kleiner oder gleich Null und erreicht nur für $x=2$ Null. $x=2$ ist daher die einzige Lösung. Die drei Vergleiche $\geq3$, $>3$ und $\leq3$ für die ursprüngliche Parabel ergeben $\{2\}$, $\varnothing$ bzw. $\mathbb R$. Diese Sätze unterscheiden sich, weil die Schwelle die maximale y-Koordinate ist.

::grafico{f="-2*x^2+8*x-5;3" xmin=-0.4 xmax=4.5 ymin=-6 ymax=5 punti="2,3,pieno,V" titolo="Die Gerade auf Höhe $3$ berührt den Graphen in seinem höchsten Punkt"}

:::

## Bruchgleichungen und Bruchungleichungen

:::teorema{#fratte titolo="Vorzeichen des Quotienten"}
$N(x)$ und $D(x)$ seien echte Ausdrücke. Wo $D(x)\neq0$, der Anteil $\dfrac{N(x)}{D(x)}$ ist Null, wenn $N(x)=0$. Es ist positiv, wenn der Zähler und Nenner das gleiche Vorzeichen haben, und negativ, wenn sie entgegengesetzte Vorzeichen haben.

Wenn der Bruch mit einem nicht Null-Ausdruck verglichen wird, verschieben Sie alle Terme auf eine Seite und verwenden einen gemeinsamen Nenner. Die Domäne kommt von den Nennern im Originalausdruck. Ein Faktor kann während der Berechnungen verschwinden, während der Ausschluss von seiner Null bleibt.
:::

:::esempio{titolo="Eine Ungleichung mit zwei Schwellenwerten"}
Um $\dfrac{2}{x-1}\leq1$ zu lösen, benötigen wir $x\neq1$. Subtrahieren Sie $1$ von beiden Seiten und drücken Sie den Unterschied als einen einzigen Bruch aus.

$$
\frac{2}{x-1}-1=\frac{2-(x-1)}{x-1}=\frac{3-x}{x-1}.
$$

Für $x<1$ ist der Zähler positiv und der Nenner negativ. Für $1<x<3$ sind beide positiv. Für $x>3$ ist der Zähler negativ und der Nenner positiv. Der Zähler ist bei $3$ Null, während der Nenner nicht Null bleibt. Die Lösung ist also $(-\infty,1)\cup[3,+\infty)$.
:::

:::attenzione
Die Vervielfachung einer Ungleichung durch eine negative Zahl kehrt ihre Richtung um. In $\dfrac{2}{x-1}\leq1$ ändert sich das Faktor $x-1$ Zeichen. $x=0$ erfüllt beispielsweise $-2\leq1$. Multiplikation ohne Umkehrung der Ungleichung würde die Bedingung $2\leq x-1$ geben, die bei $x=0$ falsch ist. Die Zeichenanalyse des Bruchs macht beide Fälle aus.
:::

:::esempio{titolo="Der ausgeschlossene Punkt nach einer Vereinfachung"}
Der Ausdruck $\dfrac{x^2-9}{x-3}$ ist für $x\neq3$ definiert. Auf dieser Domäne ist der Zähler $(x-3)(x+3)$, also reduziert sich der Bruch auf $x+3$. Um $\dfrac{x^2-9}{x-3}\geq0$ zu lösen, kreuzen Sie $[-3,+\infty)$ mit der Domäne. Die Lösung ist $[-3,3)\cup(3,+\infty)$.

::grafico{f="(x^2-9)/(x-3)" xmin=-5 xmax=6 ymin=-2 ymax=10 punti="-3,0,pieno;3,6,vuoto" titolo="Für $x=3$ ist der Bruchterm undefiniert, wie der offene Punkt zeigt"}

:::

::::teorema{#moltiplicazione-quadrato-denominatore titolo="Mit dem Quadrat des Nenners multiplizieren"}
Wenn $N(x)$ und $D(x)$ definiert sind und $D(x)\neq0$, dann hat $\dfrac{N(x)}{D(x)}$ das gleiche Vorzeichen wie $N(x)D(x)$. Der Vergleich zu Null kann daher in einen Vergleich eines Produktes umgewandelt werden, wobei die Bedingung $D(x)\neq0$ explizit erhalten bleibt.

:::dimostrazione
$D(x)^2$ ist auf der Domain streng positiv. Die Multiplikation dieser Menge bewahrt Gleichheit und die Richtung der Ungleichungen. Der linke Ausdruck wird $\dfrac{N(x)}{D(x)}D(x)^2=N(x)D(x)$. Wir können die Operation rückgängig machen, indem wir durch die gleiche positive Menge teilen. Die Transformation ist daher äquivalent im gesamten Bereich.
:::
::::

:::esempio{titolo="Doppelte Zählernullstelle und einfache Nennernullstelle"}
Für $\dfrac{(x-2)^2}{x+1}\leq0$ schließt die Domäne $-1$ aus. Auf dem Gebiet ist die äquivalente Produktungleichheit $(x-2)^2(x+1)\leq0$. Das Quadrat ist positiv für $x\neq2$, so dass das Produkt negativ ist, wenn $x+1<0$ oder für $x<-1$. Es ist auch gleich Null bei $x=2$. Das algebraische Produkt ist bei $x=-1$ gleich Null, wobei der ursprüngliche Quotient nicht definiert ist. Das Ergebnis ist $(-\infty,-1)\cup\{2\}$.

::grafico{f="(x-2)^2/(x+1)" xmin=-5 xmax=6 ymin=-16 ymax=10 asintoti="x=-1" punti="2,0,pieno" titolo="Die Nullstelle $2$ ist zulässig und die Abszisse $-1$ liegt außerhalb des Definitionsbereichs"}

:::

## Gleichzeitig zu erfüllende Bedingungen

:::definizione{#sistemi titolo="Schnittmenge der Lösungen"}
In einem **System** müssen der gleiche Wert oder das gleiche Wertepaar alle Bedingungen erfüllen. Für ein System von Ungleichungen in einem Unbekannten, lösen Sie jede Ungleichung und nehmen die Kreuzung der Lösungsmengen. Wenn mindestens eine Bedingung erfüllt ist, nehmen Sie die Gewerkschaft.

Die Bedingungen $x^2\leq 9$ und $x>1$ geben $[-3,3]\cap(1,+\infty)=(1,3]$. Das Ersetzen von *und*mit*oder* ergibt $[-3,3]\cup(1,+\infty)=[-3,+\infty)$, weil jeder Wert größer als $3$ die zweite Bedingung erfüllt.
:::

:::esempio{titolo="Zwei Mengen aus mehreren Intervallen schneiden"}
Betrachten wir das System

$$
\begin{cases}
(x+2)(x-4)\geq0,\\
(x+5)(x-1)<0.
\end{cases}
$$

Die erste Ungleichung ergibt $(-\infty,-2]\cup[4,+\infty)$. Die zweite gibt $(-5,1)$. Das Intervall $[4,+\infty)$ liegt ganz rechts von $1$. Der Schnittpunkt mit dem ersten Intervall läuft von $-5$, ausgenommen, bis $-2$, enthalten, so dass die Lösungsmenge $(-5,-2]$ ist.
:::

:::esempio{titolo="System aus zwei Gleichungen mit zwei Unbekannten"}
Die Paare $(x,y)$, die $y=x^2$ und $y=x+2$ erfüllen, liegen auf beiden Graphen. Da die zweite Gleichung bereits gibt $y$, ersetzen $x+2$ in die erste. Das ergibt $(x+1)(x-2)=0$, also $x=-1$ oder $x=2$.

Für $x=-1$ ergibt die zweite Gleichung $y=1$, und für $x=2$ ergibt sie $y=4$. Beide Paare erfüllen auch $y=x^2$. Die Lösungsmenge ist $\{(-1,1),(2,4)\}$. Die x-Koordinaten geben die Lage der Schnittpunkte entlang der $x$-Achse an, während das System beide Koordinaten benötigt.
:::

:::esempio{titolo="Zwei Bedingungen können einen einzigen Punkt übrig lassen"}
Im System bestehend aus $x^2-2x-3\leq0$ und $x\geq3$, die trinomialen Faktoren als $(x+1)(x-3)$. Das erste Lösungsset ist $[-1,3]$. Die zweite Amtszeit ist $[3,+\infty)$. Beide enthalten $3$, während jede Zahl weniger als $3$ versagt die zweite Bedingung und jede Zahl größer als $3$ schlägt die erste. Das Ergebnis ist $\{3\}$. Wäre die zweite Ungleichung streng, wäre die Kreuzung leer. Auf dem Graphen durchläuft die vertikale Gerade $x=3$ die zweite Null des Trinoms.

::grafico{f="x^2-2*x-3" xmin=-3 xmax=6 ymin=-5 ymax=9 punti="-1,0,pieno;3,0,pieno" segmenti="3,-5,3,8" titolo="Die Bedingung $x\geq3$ gilt ab dem Punkt, an dem das Intervall mit nichtpositiven Werten endet"}

:::

## Die Rolle des Parameters

:::teorema{#parametri titolo="Vor der Division die Fälle unterscheiden"}
Ein **Parameter** ist eine für jede Gleichung der Familie bestimmte Zahl. In $(k-2)x=k-2$ ist der Parameter $k$ und der Unbekannte $x$. Für jeden $k\neq2$, dividiert durch $k-2$ ergibt $x=1$. Für $k=2$ wird die Gleichung $0=0$, also ist jede reelle Zahl eine Lösung.

Es gibt drei Möglichkeiten für die Gleichung $A(k)x=B(k)$.

- Wenn $A(k)\neq0$, die einzige Lösung $x=\dfrac{B(k)}{A(k)}$ ist.
- Wenn $A(k)=0$ und $B(k)=0$, jeder reale Wert von $x$ der Gleichung entspricht.
- Wenn $A(k)=0$ und $B(k)\neq0$, kein realer Wert von $x$ erfüllt die Gleichung.

Bei einem quadratischen Ausdruck mit einem Parameter trennen Sie zunächst den Fall, in dem der Koeffizient von $x^2$ Null ist. Verwenden Sie die Diskriminante in den Fällen, in denen die Gleichung tatsächlich Grad zwei hat.
:::

:::esempio{titolo="Gradverringerung bei einem bestimmten Parameterwert"}
In der Gleichung $(k-1)x^2-2x+1=0$, Einstellung $k=1$ Blätter $-2x+1=0$. Dies ist eine lineare Gleichung mit Lösung $x=\dfrac12$. Für $k\neq1$ berechnen wir

$$
\Delta=(-2)^2-4(k-1)=4(2-k).
$$

Für $k<2$ mit $k\neq1$ gibt es zwei deutliche reelle Wurzeln. Für $k=2$ wird die Gleichung $x^2-2x+1=(x-1)^2=0$, also ist $x=1$ eine doppelte Wurzel. Für $k>2$ ist die Diskriminante negativ und es gibt keine reellen Wurzeln. Die Werte $1$ und $2$ verändern aus unterschiedlichen Gründen die Anzahl der Lösungen. Die erste ändert den Grad, und die zweite macht die Diskriminanz Null.
:::

:::esempio{titolo="Der Parameter verschiebt eine waagerechte Gerade"}
Um $x^2-4x+1=k$ zu analysieren, füllen Sie das Quadrat aus. Die Bedingung wird $(x-2)^2=k+3$. Wenn $k>-3$, sind die beiden Lösungen $2-\sqrt{k+3}$ und $2+\sqrt{k+3}$. Wenn $k=-3$, die beiden Werte übereinstimmen mit $2$. Wenn $k<-3$, die rechte Seite negativ ist und die Gleichung keine Lösung hat. Der Koeffizient von $x^2$ bleibt $1$ für jeden Parameterwert, so dass kein Wert den Grad hier senkt.

Auf dem Diagramm, suchen Sie nach den Schnittpunkte der Geraden $y=k$ und der Parabel $y=(x-2)^2-3$. Der Scheitelpunkt ist $(2,-3)$, und der Parameter kreuzt seine Höhe bei $-3$. Bei $k=1$ ist das Quadrat $4$ und die Schnittpunkte $(0,1)$ und $(4,1)$ symmetrisch um die vertikale Achse der Parabel.

::grafico{f="(x-2)^2-3;1;-3" xmin=-1.5 xmax=5.5 ymin=-5 ymax=8 punti="0,1,pieno;2,-3,pieno,V;4,1,pieno" titolo="Die Gerade auf Höhe $1$ liefert zwei Schnittpunkte. Auf Scheitelhöhe fallen die beiden Abszissen zusammen"}

:::

## Sachaufgaben und Ergebniskontrolle

:::esempio{#problemi titolo="Abmessungen eines Rechtecks"}
Ein Rechteck hat eine Fläche von $40\,\mathrm{cm^2}$ und die lange Seite übertrifft die kurze Seite von $3\,\mathrm{cm}$. Wenn $x$ die Länge der kürzeren Seite in Zentimetern ist, hat die andere Seite die Länge $x+3$. Eine Länge ist positiv, so dass Sie eine Lösung mit $x>0$ suchen.

$$
\begin{aligned}
x(x+3)&=40 \\[4pt]
x^2+3x-40&=0 \\[4pt]
(x-5)(x+8)&=0.
\end{aligned}
$$

Die Wurzel $-8$ erfüllt die Gleichung, liegt aber außerhalb der Gruppe der zulässigen Längen. Die Wurzel $5$ gibt Seiten von $5\,\mathrm{cm}$ und $8\,\mathrm{cm}$. Das Produkt der Längen ist $40$ und ihr Unterschied ist $3$, wie erforderlich.
:::

:::esempio{titolo="Mindestfläche bei festgelegter Länge"}
Ein rechteckiger Raum, der an eine Wand gehängt wird, wird mit $12\,\mathrm m$ Netzwerk auf den drei freien Seiten geschlossen. Wenn die beiden Seiten senkrecht zur Wand jeweils Länge $x$ Meter haben, hat die parallele Seite Länge $12-2x$ Meter. Beide Längen sind positiv, also $0<x<6$. Wir suchen die Werte, für die die Fläche mindestens $16\,\mathrm{m^2}$ beträgt.

$$
\begin{aligned}
x(12-2x)&\geq16 \\[4pt]
-2x^2+12x-16&\geq0 \\[4pt]
-2(x-2)(x-4)&\geq0 \\[4pt]
(x-2)(x-4)&\leq0.
\end{aligned}
$$

Die letzte Ungleichung ergibt $[2,4]$, die innerhalb der geometrischen Domäne liegt. An beiden Endpunkten ist die Fläche genau $16\,\mathrm{m^2}$. Am Mittelpunkt $x=3$ ist die parallele Seite $6\,\mathrm m$ lang und die Fläche $18\,\mathrm{m^2}$.

::grafico{f="x*(12-2*x)+0*sqrt(x*(6-x));16" xmin=-0.4 xmax=6.5 ymin=-3 ymax=21 punti="0,0,vuoto;2,16,pieno;4,16,pieno;6,0,vuoto" legenda="y=x(12-2x);y=16" titolo="Der Graph der Flächenfunktion liegt mindestens auf der Höhe $16$, wenn $2\leq x\leq4$ gilt"}

:::
