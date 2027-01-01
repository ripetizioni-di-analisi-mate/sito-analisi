---
titolo: "Beträge und Wurzelgleichungen"
sommario: "Den Betrag als Abstand deuten und Gleichungen sowie Ungleichungen mit Beträgen und reellen Wurzeln lösen."
---

## Der Betrag als Abstand

:::definizione{#assoluto titolo="Betrag"}
Der **Betrag** einer reellen Zahl $u$ ist ihr Abstand von null. Für $u\geq0$ beträgt dieser Abstand $u$. Für $u<0$ beträgt er $-u$, und dieser Wert ist in diesem Fall positiv. Somit gelten $|-5|=5$ und $|5|=5$. Allgemein ist $|u|$ nichtnegativ und nur dann null, wenn $u=0$ gilt.

Der Unterschied $x-a$ ist der signierte Verdrängung von $a$ bis $x$. $|x-a|$ ist daher der Abstand zwischen den beiden Punkten. $|1-4|=3$ und $|7-4|=3$ sind also $1$ und $7$ auf den gegenüberliegenden Seiten von $4$ im gleichen Abstand.
:::

:::esempio{titolo="Die Grafik der beiden Abschnitte"}
Für $y=|x-2|$ ist das Argument $x-2$ links von $2$ negativ und rechts nicht negativ. Das Diagramm ist daher der Strahl $y=2-x$ für $x<2$ und der Strahl $y=x-2$ für $x\geq2$. Die beiden Geraden treffen sich in $(2,0)$. Eine Einheit von $2$ in beide Richtungen zu bewegen, erhöht die y-Koordinate um eine Einheit.

::grafico{f="abs(x-2)" xmin=-2 xmax=6 ymin=-1 ymax=5 punti="1,1,pieno;2,0,pieno;3,1,pieno" titolo="Die Punkte mit den Abszissen $1$ und $3$ haben beide den Abstand $1$ von $2$"}

:::

::::teorema{#distanza-proprieta titolo="Entfernungssymmetrie und konstante Faktoren"}
Für jede reelle Zahlen $u,v$ haben wir $|-u|=|u|$ und $|uv|=|u||v|$. Daraus folgt, dass $a\neq0$, der Betrag von $ax+b$ $|a|\left|x+\dfrac ba\right|$ ist. Somit wird der Abstand von $-\dfrac ba$ gemessen und mit $|a|$ multipliziert.

:::dimostrazione
Für jede reelle Zahl $u$ ist das Produkt $u^2$ nicht negativ und seine Quadratwurzel ist der Abstand von $u$ von Null. Da $(-u)^2=u^2$, es ist $|-u|=|u|$. $|u||v|$ ist nicht negativ und sein Quadrat ist $u^2v^2=(uv)^2$, also entspricht es $|uv|$. Im affinen Fall, Faktor aus $a$, $ax+b=a\left(x+\dfrac ba\right)$ zu erhalten und die Produktregel anwenden.
:::
::::

:::esempio{titolo="Lesen Sie die Mitte und Amplitude von der gleichen Formel"}
Wir schreiben $|6-2x|=2|x-3|$. Der Faktor $2$ vervielfacht den Abstand von $3$. Die Höhe $4$ entspricht somit einem horizontalen Abstand von $2$ von diesem Mittelpunkt. Die x-Koordinaten sind $1$ und $5$. Um zu überprüfen, ist das Argument in $x=1$ $4$ und in $x=5$ $-4$ wert. Die Kurve hat Steigungen $-2$ und $2$ an seinen beiden Zweigen. Von $3$ auf eine der beiden x-Koordinaten verschieben wir zwei Einheiten horizontal und steigen vier Einheiten vertikal.

::grafico{f="abs(6-2*x);4" xmin=-0.3 xmax=6.3 ymin=-1 ymax=7 punti="1,4,pieno;3,0,pieno,V;5,4,pieno" titolo="Der Faktor $2$ macht aus einem waagerechten Abstand von $2$ eine Ordinate von $4$"}

:::

## Betragsgleichungen

:::teorema{#equazioni titolo="Zwei Möglichkeiten für die Entfernung"}
Angenommen $f$ ist für die Werte von $x$ definiert. Für $r>0$ entspricht die Gleichung $|f(x)|=r$ $f(x)=r$ oder $f(x)=-r$. Wenn $r=0$, bleibt nur die Bedingung $f(x)=0$. Wenn $r<0$, gibt es keine Lösungen, weil der Betrag immer nicht negativ ist.

Wenn die rechte Seite ein Ausdruck $g(x)$ ist, hängt ihr Zeichen von $x$ ab. Arbeiten Sie an der gemeinsamen Domäne unter der Beschränkung $g(x)\geq0$, dann lösen Sie die beiden Gleichungen $f(x)=g(x)$ und $f(x)=-g(x)$. Behalten Sie nur die Wurzeln in der Domäne, die die Einschränkung erfüllen.
:::

:::esempio{titolo="Ein rechte Seite, das Zeichen ändert"}
In $|2x-3|=x$ ist die rechte Seite für $x\geq0$ nicht negativ. Im ersten Fall $2x-3=x$, also $x=3$. Im zweiten Fall $2x-3=-x$, also $3x=3$ und $x=1$. Beide Kandidaten erfüllen $x\geq0$, und tatsächlich $|6-3|=3$ und $|2-3|=1$.

::grafico{f="abs(2*x-3);x" xmin=-1 xmax=4.5 ymin=-1 ymax=6 punti="1,1,pieno;3,3,pieno" titolo="Die beiden Schnittpunkte liefern die Lösungen von $|2x-3|=x$"}

:::

:::esempio{titolo="Wie viele Schnitte erzeugt der Parameter?"}
Betrachten wir $|x-1|=k+2$ für real $k$. Auf dem Diagramm schneidet man die Kurve $y=|x-1|$ mit der horizontalen Geraden $y=k+2$. Die niedrigste Höhe der Kurve ist $0$, erreicht bei $x=1$. Der Parameterwert, der die Gerade auf diese Höhe legt, ist $k=-2$.

- Für $k<-2$ ist die Gerade unterhalb des Scheitelpunkts, also gibt es keinen Schnittpunkten.
- Für $k=-2$ trifft es nur auf den Scheitelpunkt und die Lösung ist $x=1$.
- Für $k>-2$ kreuzt die Gerade beide Äste. Die Lösung $x-1=k+2$ oder $x-1=-(k+2)$ ergibt $x=k+3$ und $x=-k-1$.

$k=0$ gibt beispielsweise die Höhe $2$ und die Lösungen $-1$ und $3$. Die Grafik zeigt, warum die Anzahl der Lösungen von der Höhe abhängt und warum die beiden x-Koordinaten im Grenzfall zusammenfallen.

::grafico{f="abs(x-1);2;-1" xmin=-3 xmax=5 ymin=-2 ymax=5 punti="-1,2,pieno;1,0,pieno;3,2,pieno" titolo="Auf Höhe $2$ gibt es zwei Schnittpunkte, auf Höhe $0$ nur den Scheitelpunkt und auf Höhe $-1$ keinen Schnittpunkt"}

:::

:::esempio{titolo="Zwei gleiche Entfernungen erfordern einen mittleren Punkt"}
Die Gleichung $|x+2|=|x-6|$ fragt nach Punkten, die gleich weit von $-2$ und $6$ liegen. Ihr Durchschnitt ist $2$. Um zu überprüfen, dass es die einzige Lösung ist, Quadrat beide Seiten, die nicht negativ sind.

$$
\begin{aligned}
(x+2)^2&=(x-6)^2\\[4pt]
x^2+4x+4&=x^2-12x+36\\[4pt]
16x&=32\\[4pt]
x&=2.
\end{aligned}
$$

Die Polynome haben die gleiche $x^2$ Term, die absagt. Ersetzen Sie $|2+2|=|2-6|=4$. Die beiden Graphen sind symmetrisch um die vertikale Gerade durch den Mittelpunkt. Bei $x=0$ sind es zum Beispiel $2$ und $6$, bei $x=4$ $6$ und $2$.

::grafico{f="abs(x+2);abs(x-6)" xmin=-4 xmax=8 ymin=-1 ymax=8 punti="-2,0,pieno;6,0,pieno;2,4,pieno,P" titolo="Die Abstände zu $-2$ und zu $6$ sind bei $x=2$ gleich"}

:::

## Abstände unter einem Schwellenwert

:::teorema{#interne titolo="Weniger Abstand als ein Radius"}
Für $r>0$ entspricht die Bedingung $|f(x)|<r$ $-r<f(x)<r$. Der Punkt $f(x)$ muss rechts von $-r$ und links von $r$ gleichzeitig sein. Für $|f(x)|\leq r$ sind die beiden Ungleichungen nicht eng genug, so dass die Endpunkte erlaubt sind. Bei $r=0$ ist der strenge Vergleich unmöglich, während der nicht-strikte Vergleich nur die Nullstellen von $f$ erlaubt. Für $r<0$ sind beide Vergleiche unmöglich.
:::

:::esempio{titolo="Zeichen des Koeffizients der Unbekannten"}
In $|5-2x|<3$ ist die doppelte Ungleichung $-3<5-2x<3$. Durch die Subtrahierung von $5$ erhalten Sie $-8<-2x<-2$. Die Trennung durch $-2$ kehrt beide Ungleichungen um und gibt $4>x>1$. Die Lösungsmenge ist $(1,4)$. Bei $x=4$ erhalten wir $|5-8|=3$, so dass dieser Punkt ausgeschlossen ist. Der Wert $x=2$ liegt innerhalb des Intervalls und gibt $|5-4|=1<3$ an.
:::

::::teorema{#modulo-minore-variabile titolo="Eine Grenze, die von der Unwissenheit abhängt"}
Angenommen $f$ und $g$ sind am gleichen Punkt definiert. Die Bedingung $|f(x)|\leq g(x)$ entspricht sowohl $-g(x)\leq f(x)$ als auch $f(x)\leq g(x)$. Für eine enge Konfrontation sind beides notwendig. Diese beiden Grenzen selbst implizieren, dass $g(x)$ im ersten Fall nicht negativ und im zweiten positiv ist.

:::dimostrazione
Wenn $|f(x)|\leq g(x)$, sowohl $f(x)$ als auch $-f(x)$, höchstens $g(x)$ sind, weil der Betrag der größere von beiden ist. $-f(x)\leq g(x)$ durch $-1$ zu multiplizieren, ergibt $f(x)\geq-g(x)$. Umgekehrt bedeuten die beiden Ungleichungen, dass sowohl $f(x)$ als auch $-f(x)$ höchstens $g(x)$ betragen, so dass auch ihr Maximum erreicht wird. Die gleiche Argumentation gilt, wenn beide Ungleichungen streng sind.
:::
::::

:::esempio{titolo="Der Vergleich reduziert sich auf zwei lineare Bedingungen"}
Für $|2x-1|\leq x+2$, setzen $-x-2\leq2x-1$ und $2x-1\leq x+2$. Die erste ergibt $-1\leq3x$, oder $x\geq-\dfrac13$. Die zweite gibt $x\leq3$. Das Ergebnis ist $\left[-\dfrac13,3\right]$. Während dieses Intervalls ist die rechte Seite $x+2$ positiv. Bei $x=-\dfrac13$ haben der Absolutwert und die Gerade die Höhe $\dfrac53$. Bei $x=3$ haben sie $5$ Höhen. Zwischen den beiden x-Koordinaten liegt der Betraggraph an oder unter der Linie, obwohl sich die gebundene Linie mit $x$ ändert.

::grafico{f="abs(2*x-1);x+2" xmin=-2 xmax=4.5 ymin=-1 ymax=8 punti="-0.3333333333,1.6666666667,pieno;3,5,pieno" titolo="Die Schwelle steigt mit $x$ und schneidet beide Äste des Graphen der Betragsfunktion"}

:::

:::esempio{titolo="Zwei Toleranzen auf der gleichen Messgröße"}
Ein Stück Länge $x$ in Millimeter ist von der ersten Prüfung erlaubt, wenn es bis zu $2$ von $50$. Eine zweite Prüfung erfordert eine Entfernung von $2$ von $51$. Die Bedingungen sind $|x-50|\leq2$ und $|x-51|<2$. Die erste gibt $[48,52]$. Die zweite gibt $(49,53)$. Um beide Inspektionen zu passieren, nehmen Sie die Kreuzung, also $x\in(49,52]$.

Der Wert $49$ besteht die erste Prüfung, da seine Abweichung $1$ beträgt. Die Abweichung vom zweiten Mittelpunkt beträgt $2$, so dass $49$ ausgeschlossen ist. Bei $52$ sind die Abweichungen von den ersten und zweiten Mittelpunkte $2$ und $1$ erlaubt. Wenn mindestens eine Inspektion ausreichte, wäre die Gewerkschaft stattdessen $[48,53)$. Änderung der Anforderungsänderungen, welche Endpunkte beibehalten werden.
:::

## Abstände über einem Schwellenwert

:::teorema{#esterne titolo="Abstand größer als ein Radius"}
Für $r>0$ entspricht die Bedingung $|f(x)|>r$ $f(x)<-r$ oder $f(x)>r$. Es gibt zwei getrennte Strahlen auf der Zahlengerade, also nehmen Sie ihre Vereinigung. Für $|f(x)|\geq r$ die Werte hinzufügen, bei denen $f(x)=-r$ oder $f(x)=r$. Wenn $r=0$, der Vergleich $|f(x)|>0$ schließt die Nullstellen von $f$, während $|f(x)|\geq0$ hält in der gesamten Domäne. Wenn $r<0$, beide Vergleiche halten in der gesamten Domäne.
:::

:::esempio{titolo="Eine Schwelle mit zwei Intervallen"}
Die Disequatur $|x+1|\geq2$ verlangt mindestens $2$ Punkte von $-1$. Der erste Zweig ist $x+1\leq-2$, also $x\leq-3$. Die zweite ist $x+1\geq2$, also $x\geq1$. Der Abstandsdiagramm und die Gerade $y=2$ entsprechen $x=-3$ und $x=1$. Die Lösung ist die Gewerkschaft $(-\infty,-3]\cup[1,+\infty)$.

::grafico{f="abs(x+1);2" xmin=-5 xmax=3 ymin=-1 ymax=5 punti="-3,2,pieno;1,2,pieno" titolo="Der Abstand ist mindestens $2$ links von $-3$ und rechts von $1$, jeweils einschließlich der Randpunkte"}

:::

:::esempio{titolo="Das Äußere eines Bereichs mit einem hinzugefügten Punkt"}
Für $|x^2-9|\geq9$ ist eine Abweichung von $9$ von mindestens $9$ erforderlich. Ein Fall ist $x^2-9\leq-9$. $9$ ergibt $x^2\leq0$, und damit nur $x=0$. Der andere Fall ist $x^2-9\geq9$, entspricht $x^2\geq18$. Da $\sqrt{18}=3\sqrt2$ ergibt sich die Strahlen $x\leq-3\sqrt2$ und $x\geq3\sqrt2$. Die Lösung ist die Vereinigung dieser Strahlen und der Punkt $0$. Bei $x=1$ ist der Betrag $8$, was zeigt, warum der Mittelpunkt vom rechten Zweig getrennt bleibt. Durch Symmetrie des Quadrats hält sich das gleiche links.

::grafico{f="abs(x^2-9);9" xmin=-5.2 xmax=5.2 ymin=-1 ymax=18 punti="-4.2426406871,9,pieno;0,9,pieno;4.2426406871,9,pieno" titolo="Die Höhe $9$ wird auch bei $x=0$ erreicht. Diese Lösung ist isoliert"}

:::

## Wurzelterme und Definitionsmenge

:::definizione{#radicali titolo="Quadratwurzel"}
Für $u\geq0$ ist $\sqrt u$ die einzigartige nichtnegative reelle Zahl, deren Quadrat $u$ ist. Die Zahl $u$ wird als **radicand** bezeichnet. Zum Beispiel $\sqrt9=3$, weil $3\geq0$ und $3^2=9$. Mit derselben Definition, $\sqrt{x^2}=|x|$. Insbesondere, wenn $x=-4$ dann $\sqrt{x^2}=4$.

Eine gerade Indexwurzel erfordert einen Radikand größer oder gleich Null. Eine ungerade Indexwurzel, wie $\sqrt[3]{x}$, ist selbst für $x<0$ definiert. Wenn es einen Nenner gibt, muss es auch ungleich Null sein. $\dfrac1{\sqrt{x-2}}$ bedeutet das $x-2>0$.
:::

:::esempio{titolo="Zwei Voraussetzungen für die Existenz"}
Im Ausdruck $\dfrac{\sqrt{x+2}}{\sqrt{5-x}}$ existiert der Zähler, wenn $x+2\geq0$ vorhanden ist. Der Nenner muss vorhanden sein und positiv sein, also $5-x>0$. Die beiden Bedingungen erfordern $x\geq-2$ bzw. $x<5$. Der Definitionsbereich ist $[-2,5)$. Bei $-2$ ist der Zähler Null und der Quotient ist definiert. Bei $5$ ist der Nenner gleich Null, der Quotient ist also undefiniert.
:::

:::esempio{titolo="Ein Quotient unter der Wurzel"}
Um die Domäne von $\sqrt{\dfrac{x-1}{x+2}}$ zu finden, muss der Quotient definiert und nicht negativ sein. Sein Nenner ist Null bei $-2$ und sein Zähler ist Null bei $1$. Die beiden Punkte teilen die Zahlengerade in drei Intervalle. Für $x<-2$ sind sowohl $x-1$ als auch $x+2$ negativ, so dass der Quotient positiv ist. Für $-2<x<1$ ist der Zähler negativ und der Nenner positiv. Für $x>1$ sind beide positiv. Bei $x=1$ ist der Quotient gleich Null und erlaubt. Das ergibt $(-\infty,-2)\cup[1,+\infty)$.

Wäre die Quadratwurzel selbst im Nenner, müsste der Radikand streng positiv sein, so wäre $1$ auch ausgeschlossen. Bei $x=0$ ist der Quotient zum Beispiel $-\dfrac12$ und keine Funktion ist real. Bei $x=1$ ist die Funktion mit nur der Quadratwurzel gleich Null, während die Funktion mit der Gegenseitigkeit nicht definiert ist.

::grafico{f="sqrt((x-1)/(x+2))" xmin=-6 xmax=6 ymin=-0.5 ymax=4 asintoti="x=-2" punti="1,0,pieno" titolo="Der rechte Ast beginnt im Punkt $x=1$, in dem der Radikand null ist"}

:::

## Gleichungen mit einer Wurzel

::::teorema{#irrazionali titolo="Höhenverhältnis"}
Lassen $f$ und $g$ real-valued Ausdrücke auf der gemeinsamen Domäne definiert werden, die in Betracht gezogen wird. Die Gleichung $\sqrt{f(x)}=g(x)$ entspricht

$$
\begin{cases}
g(x)\geq0,\\
f(x)=g(x)^2.
\end{cases}
$$

:::dimostrazione
Wenn die Gleichheit hält, ist die rechte Seite nicht negativ, weil sie eine Quadratwurzel gleicht. Squaring gibt $f(x)=g(x)^2$. Umgekehrt, wenn $f(x)=g(x)^2$, dann $f(x)\geq0$ und die Quadratwurzel existiert. Da $g(x)\geq0$, $g(x)$ die nicht-negative Zahl ist, deren Quadrat $f(x)$ wert ist. Daher ist es gleich $\sqrt{f(x)}$.
:::
::::

:::esempio{titolo="Ein Fremder Kandidat nach dem Quadrat"}
In der Gleichung $\sqrt{x+2}=x$ brauchen wir $x\geq0$. Squaring gibt $x^2-x-2=(x-2)(x+1)=0$. Die Kandidaten sind $2$ und $-1$. Bei $-1$ ist der Radikand positiv, aber die Seiten der ursprünglichen Gleichung gleich $1$ und $-1$. Bei $x=2$ sind beide Seiten gleich $2$, so dass das Lösungsset $\{2\}$ ist.

::grafico{f="sqrt(x+2);x" xmin=-3 xmax=4 ymin=-2 ymax=4 punti="2,2,pieno;-1,1,pieno;-1,-1,pieno" segmenti="-1,-1,-1,1" titolo="Bei $x=-1$ sind die Quadrate gleich und die Ordinaten entgegengesetzt"}

:::

:::esempio{titolo="Zwei Wurzelterme und das Zeichen vor dem Quadrat"}
$\sqrt{x+4}=2-\sqrt x$ lösen. Beide Wurzeln existieren für $x\geq0$. Außerdem muss die rechte Seite nicht negativ sein, also $\sqrt x\leq2$ und die Beschränkung wird $0\leq x\leq4$. In diesem Intervall können beide Seiten quadriert werden.

$$
\begin{aligned}
x+4&=(2-\sqrt x)^2\\[4pt]
&=4-4\sqrt x+x,\\[4pt]
4\sqrt x&=0,\\[4pt]
x&=0.
\end{aligned}
$$

Bei $x=0$ sind beide Originalseiten gleich $2$. Für alle $x>0$ im Bereich, $\sqrt{x+4}>2$ und $2-\sqrt x<2$. So bewegen sich die Kurven von ihrer gemeinsamen Höhe weg, sobald wir uns nach rechts von $0$ bewegen. Der Punkt $(0,2)$ ist ihre einzige Kreuzung.

::grafico{f="sqrt(x+4)+0*sqrt(x);2-sqrt(x)" legenda="y=\sqrt{x+4};y=2-\sqrt{x}" xmin=-0.8 xmax=6 ymin=-1 ymax=4 punti="0,2,pieno" titolo="Nur an der Grenze $x=0$ haben die Kurven dieselbe Ordinate"}

:::

::::teorema{#uguaglianza-di-radici titolo="Zwei Quadratwurzeln in derselben Gleichung"}
$f$ und $g$ werden auf einem Satz $D$ definiert. Die Gleichung $\sqrt{f(x)}=\sqrt{g(x)}$ entspricht $f(x)=g(x)$ genau bei Werten, für die beide Radikande nicht negativ sind. Die Domain-Check ist immer noch notwendig, wenn sich die beiden Radikanden nach der Berechnung als gleich herausstellen.

:::dimostrazione
Wenn die Wurzeln gleich sind, werden sie definiert und jede ist nicht negativ. Sie zu quadrieren gibt $f(x)$ bzw. $g(x)$, so dass die Radikanden gleich sind. Umgekehrt, wenn die Radikanden gleich und nicht negativ sind, haben sie per Definition die gleiche Quadratwurzel. Das beweist beide Richtungen auf dem gemeinsamen Gebiet.
:::
::::

:::esempio{titolo="Der gemeinsame Kandidat kann außerhalb der Domäne sein"}
Betrachten wir $\sqrt{x+1}=\sqrt{2x-1}$. Die gemeinsame Domäne ist $x\geq\dfrac12$. Die Einstellung der Radikanden gleich ergibt $x+1=2x-1$, also $x=2$. Der Kandidat ist in der Domäne und gibt $\sqrt3$ auf beiden Seiten.

Wenn wir stattdessen $\sqrt{x-5}$ und $\sqrt{2x-6}$ vergleichen, ist die gemeinsame Domäne $x\geq5$. Die Begleichung ihrer Radikanden ergibt $x-5=2x-6$, also $x=1$. Bei dieser x-Koordinate sind beide Radikanden gleich $-4$, also ist keine Wurzel real. Beide Graphen existieren von $5$ an, und die zweite bleibt über dem ersten weil $2x-6-(x-5)=x-1>0$ während dieses Intervalls.

::grafico{f="sqrt(x-5);sqrt(2*x-6)" xmin=0 xmax=10 ymin=-1 ymax=4 punti="5,0,pieno;3,0,pieno;5,2,pieno" titolo="Wo beide Wurzeln definiert sind, haben sie unterschiedliche Werte"}

:::

:::esempio{titolo="Unterschied zwischen zwei Wurzeln und verheirateter Summe"}
In $\sqrt{x+16}-\sqrt x=2$ gibt es beide Quadratwurzeln für $x\geq0$. Wir setzen $u=\sqrt{x+16}$ und $v=\sqrt x$. Die Anforderung $u-v=2$ kann auch zur Rückforderung der Summe verwendet werden. Tatsächlich ist der Unterschied der Quadrate $16$, unabhängig von der x-Koordinate.

$$
\begin{aligned}
u^2-v^2&=(x+16)-x=16,\\[4pt]
(u-v)(u+v)&=16,\\[4pt]
u+v&=8.
\end{aligned}
$$

Die Division von $u-v$ ist gültig, weil ihr Wert bei einer Lösung $2$ beträgt. $u-v=2$ von $u+v=8$ zu subtrahieren ergibt $2v=6$, also $\sqrt x=3$ und $x=9$. Die Überprüfung in der ursprünglichen Gleichung ergibt $\sqrt{25}-\sqrt9=5-3=2$. In diesem Fall genügt ein lineares System in den beiden Quadratwurzeln. Die abschließende Prüfung bestätigt, dass $u=5$ und $v=3$ beide vom gleichen Wert von $x$ stammen.
:::

## Ungleichungen mit einer Wurzel

:::teorema{#confronti titolo="Vergleich der nicht-negativen Mengen"}
Die Squaring-Funktion erhöht sich streng auf nichtnegative Zahlen. Für $v>u\geq0$ haben wir $v^2-u^2=(v-u)(v+u)>0$. Wenn beide Seiten einer Ungleichung nicht negativ sind, behält das Squaring die Richtung des Vergleichs.

Sowohl $c\geq0$. Dann ist $\sqrt{f(x)}\leq c$ gleich $0\leq f(x)\leq c^2$. Die erste Ungleichung gibt den Bereich an und die zweite verlangt den Vergleich. Wenn $c$ durch $g(x)$ ersetzt wird, wenn $g(x)<0$ nicht mehr $\sqrt{f(x)}\leq g(x)$ verglichen werden kann. Im gleichen Fall hält $\sqrt{f(x)}>g(x)$ automatisch die Domäne der Quadratwurzel. Für $g(x)\geq0$, vergleichen Sie die Quadrate, während Sie die Domäne Bedingung.
:::

:::esempio{titolo="Gerade durch die Achse"}
Für $\sqrt{x+2}>x$ ist die Domain $x\geq-2$. Auf $[-2,0)$ ist die linke Seite nicht negativ und die rechte Seite negativ, so dass die Ungleichung hält. Für $x\geq0$ können Sie auf das Quadrat und erhalten Sie

$$
\begin{aligned}
x+2>x^2&\iff (x-2)(x+1)<0 \\[4pt]
&\iff -1<x<2.
\end{aligned}
$$

Die Abzweigung des zweiten Falles mit $x\geq0$ ergibt $[0,2)$. Die Lösung ist $[-2,2)$, wenn man die beiden Fälle zusammenführt. Wir schließen $-2$ weil $0>-2$ ein und schließen $2$ aus, weil die y-Koordinaten gleich sind.
:::

:::esempio{titolo="Eine Schwelle zwischen Null und Eins"}
Für $\sqrt{x}\leq x$ ist die Domain $[0,+\infty)$. Die rechte Seite ist auch nicht negativ, so dass das Squaring die Ungleichung bewahrt. Das ergibt $x\leq x^2$, das heißt $x(x-1)\geq0$. Das Produkt ist positiv für $x<0$ oder $x>1$. Es entspricht Null bei $0$ und $1$. Die Intersektion mit der Domain gibt $\{0\}\cup[1,+\infty)$. Die Lösung ist in Punkt $0$ isoliert, da die Wurzel zwischen $0$ und $1$ ihren Radikand überschreitet. Bei $x=\dfrac14$ ist die linke Seite zum Beispiel $\dfrac12$, größer als $\dfrac14$. Bei $x=4$ ist die Quadratwurzel $2$ und der Vergleich hält.

::grafico{f="sqrt(x);x" xmin=-0.5 xmax=4 ymin=-0.5 ymax=4 punti="0,0,pieno;1,1,pieno;0.25,0.5,pieno" titolo="Der Graph der Wurzelfunktion und die Gerade schneiden sich in $0$ und $1$"}

:::

## Abschnittsweise definierte Terme

:::esempio{#tratti titolo="Eine Summe von Distanzen"}
In $|x-1|+|x-4|$ werden die Entfernungen von $x$ bis $1$ und bis $4$ hinzugefügt. Auf der Strecke $1\leq x\leq4$ decken die beiden Distanzen die Strecke von $1$ bis $4$ ab, so dass ihre Summe immer $3$ beträgt. Links von $1$ sind die beiden Argumente negativ und die Summe ist $5-2x$. Rechts von $4$ sind die Argumente positiv und die Summe beträgt $2x-5$.

Um $|x-1|+|x-4|=5$ zu lösen, gibt das erste Stück $5-2x=5$, also $x=0$. Das Mittelstück hat die Höhe $3$ und enthält keine Lösungen. Die dritte gibt $2x-5=5$, also $x=5$. Die Kandidaten $0$ und $5$ liegen in den Stücken, auf denen sie gefunden wurden. Bei einer Schwelle von $3$ wäre jedoch jeder Punkt in $[1,4]$ eine Lösung.

::grafico{f="abs(x-1)+abs(x-4);5" xmin=-2 xmax=7 ymin=-1 ymax=9 punti="0,5,pieno;1,3,pieno;4,3,pieno;5,5,pieno" titolo="Die Summe der Abstände ist zwischen $1$ und $4$ konstant"}

:::

:::osservazione
Wenn zwei Beträge Formeln an verschiedenen Punkten ändern, teilen Sie die Zahlengerade an den Nullstellen aller Argumente. Jedes Stück gibt eine Formel, die auf diesem Stück gültig ist. Nach der Lösung der Gleichung oder Ungleichung für ein Stück, schneiden Sie seine Lösung mit diesem Stück, bevor die Vereinigung der Ergebnisse. Diese Prüfung verhindert, dass eine Formel außerhalb ihres eigenen Intervalls verwendet werden, um Fremdlösungen zu produzieren.
:::

:::esempio{titolo="Zwei Distanzen mit unterschiedlichen Gewichten"}
Betrachten wir $F(x)=|x|+2|x-3|$. Die Formel ändert sich, wenn die Argumente Null sind, bei $0$ und $3$. Für $x<0$ ist die Formel $-x+2(3-x)=6-3x$. Für $0\leq x\leq3$ ist es $x+2(3-x)=6-x$. Für $x>3$ wird es $x+2(x-3)=3x-6$. Bei $x=0$ geben die ersten beiden Formeln $6$ und bei $x=3$ die letzten beiden $3$ an. Auf den beiden linken Teilen von $3$ sinkt der Wert. Auf der rechten Seite steigt es. Das Minimum ist daher $F(3)=3$, wo der Abstand mit dem doppelten Gewicht Null ist.

Um $F(x)\leq5$ zu lösen, gibt der erste Zweig keine Werte an, weil $6-3x>6$ für $x<0$. Der mittlere Zweig benötigt $6-x\leq5$, also $x\geq1$ innerhalb $[0,3]$. Auf dem rechten Zweig gibt $3x-6\leq5$ $x\leq\dfrac{11}{3}$ innerhalb von $x>3$. Die zulässigen Portionen bilden $\left[1,\dfrac{11}{3}\right]$. Die linke Grenze gibt $1+2\cdot2=5$. An der rechten Grenze ist der Wert $3\cdot\dfrac{11}{3}-6=5$. Beide Endpunkte sind enthalten.

::grafico{f="abs(x)+2*abs(x-3);5" xmin=-1.5 xmax=5 ymin=-1 ymax=10 punti="0,6,pieno;1,5,pieno;3,3,pieno;3.6666666667,5,pieno" titolo="Die Summe der beiden gewichteten Abstände erreicht bei $x=3$ ihr Minimum und bleibt zwischen den beiden Schnittpunkten unter der Schwelle"}

:::
