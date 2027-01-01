---
titolo: "Quadratische Gleichungen"
sommario: "Lösungsformel, Diskriminante, Satz von Vieta, Definitionsbereich und Auswahl der passenden Lösungen in Sachaufgaben."
---

## Normalform und Bedeutung der Lösungen

:::definizione{#forma titolo="Koeffizienten und Lösungen"}
Bei einer **quadratischen Gleichung** kommt die Unbekannte $x$ im Quadrat vor, aber in keiner höheren Potenz. Durch Ausmultiplizieren und Zusammenfassen erhält man immer die **Normalform**
$$
ax^2+bx+c=0\qquad\text{mit } a\ne0,
$$
wobei $a$, $b$, $c$ reelle Zahlen sind, die **Koeffizienten** heißen:

- $a$ ist der Koeffizient von $x^2$, auch als der führende Koeffizient bezeichnet;
- $b$ ist der Koeffizient von $x$, der lineare Koeffizient genannt;
- $c$ ist der konstante Term, das heißt die Zahl, die das Unbekannte nicht multipliziert.

Die Bedingung $a\ne0$ wird benötigt, weil bei $a=0$ der Term $x^2$ verschwindet und die Gleichung linear wird (erster Grad). Die linke Seite $ax^2+bx+c$ ist ein Polynom von Grad zwei; wenn es drei Terme hat, wird es auch als Trinom bezeichnet.

Um $a$, $b$ und $c$ zu identifizieren, erweitern Sie die Produkte, bringen alle Terme auf die linke Seite (links vom gleichen Vorzeichen) und fügen Sie die Terme des gleichen Grades hinzu. Das Zeichen ist Teil des Koeffizienten: in $x^2-7=0$ haben wir $a=1$, $b=0$, $c=-7$. Ein fehlender Term hat somit Null-Koeffizient. Wenn die Bedingungen in $x^2$ stornieren, wird der Grad nach der Stornierung bestimmt. $(x+1)^2=x^2+3$ wird zum Beispiel $x^2+2x+1=x^2+3$, das heißt $2x-2=0$, was linear ist.

Eine **Wurzel** (oder Lösung) ist ein Wert von $x$, so dass Polynom Null ist. Die Lösungen werden im Lösungsset, geschrieben $S=\{\ldots\}$, gesammelt; wenn es keine gibt, schreiben wir $S=\varnothing$ (die leere Menge). Zwei Gleichungen mit den gleichen Lösungen werden **äquivalent** genannt, und zwischen ihnen schreiben wir das Symbol $\iff$, lesen "ist gleich". Wenn die Gleichung aus einem Bruch oder aus einem Problem kommt, bei dem die Messungen Einschränkungen aufweisen, muss der Wert auch zur ursprünglichen Domäne gehören, d.h. zu der Wertemenge von $x$, für die die Ausgangsgleichung Sinn macht.
:::

:::esempio{titolo="Eine Gleichheit als Schnitt zweier Graphen"}
Für $x(x+1)=12$ erweitern Sie das Produkt und subtrahieren $12$ von beiden Seiten:
$$
x^2+x=12\iff x^2+x-12=0,
$$
$a=1$, $b=1$ und $c=-12$. Da $(x+4)(x-3)=x^2+x-12$ sind die Wurzeln $-4$ und $3$: $(-4)\cdot(-3)=12$ und $3\cdot4=12$.

An einem Punkt der Ebene ist die Abszisse die horizontale und die vertikale Koordination. Der Graph von $y=x^2+x$ ist eine U-förmige Kurve, die als **Parabola** bezeichnet wird; der Graph von $y=12$ ist eine horizontale Gerade. An ihren Kreuzungen sind beide vertikale Koordinaten gleich $12$, und die horizontalen Koordinaten dieser Punkte sind $-4$ und $3$. Die reduzierte Gleichung subtrahiert $12$ von jeder vertikalen Koordinaten des ersten Graphen, also an den gleichen Punkten gleich Null das Polynom $x^2+x-12$. Die Lösungen können daher auch als Nullen des neuen Polynoms gelesen werden.

::grafico{f="x^2+x;12" legenda="y=x^2+x;y=12" xmin=-5 xmax=4 ymin=-2 ymax=17 punti="-4,12,pieno;3,12,pieno" segmenti="-4,0,-4,12;3,0,3,12" titolo="Die Lösungen sind die x-Koordinaten −4 und 3 der beiden Schnittpunkte"}
:::

## Quadratische Gleichungen ohne lineares oder ohne konstantes Glied

::::teorema{#incomplete titolo="Das fehlende Glied nutzen"}
Eine quadratische Gleichung, bei der es keinen Term gibt, löst sich ohne Formel.

- Wenn $b=0$ (es gibt keinen Term in $x$), die Gleichung wird **pure**. Aus $ax^2+c=0$ folgt $x^2=-\dfrac ca$.
- Wenn $c=0$ (es gibt keinen konstanten Term) wird die Gleichung als Gleichung **ohne konstanten Term** bezeichnet. Zusammennahme $x$ Es wird geschrieben $x(ax+b)=0$.
:::dimostrazione
Reine Gleichung. Subtrahieren $c$ und dividieren durch $a$, das ist nicht Null, um $x^2=-\dfrac ca$ zu erhalten. Die rechte Seite um $u$ zu beschriften. Die Quadratwurzel $\sqrt u$ einer Zahl $u>0$ ist die positive Zahl, deren Quadrat $u$ ist.

- Wenn $u>0$, die Wurzeln $\sqrt u$ und $-\sqrt u$ sind, weil beide Quadrate $u$ gleich sind. Kurz gesagt schreiben wir $x=\pm\sqrt u$ ("plus oder minus root $u$").
- Wenn $u=0$, ist der einzige Wert Null.
- Wenn $u<0$, gibt es keine reellen Wurzeln, weil das Quadrat einer reellen Zahl nie negativ ist.

Gleichung ohne konstanten Term. Durch die Eigenschaft **null Produkt** ist ein Produkt von reellen Zahlen Null genau dann, wenn mindestens ein Faktor Null ist. Aus $x(ax+b)=0$ ergibt sich daher dies: $x=0$ oder $ax+b=0$. Die zweite Gleichung gibt $ax=-b$, das heißt $x=-\dfrac ba$. Wenn $b=0$ auch, stimmen die beiden Werte überein.
:::
::::

:::esempio{titolo="Zwei entgegengesetzte Lösungen und exakte Probe"}
Von $3x^2=18$, teilen Sie durch $3$ zu bekommen $x^2=6$, also $x=\pm\sqrt6$. Die beiden Wurzeln sind gegenüber, d.h. sie haben den gleichen Betrag und verschiedene Zeichen; der Betrag $|x|$ ist der Abstand von $x$ von Null. Da $\sqrt{x^2}=|x|$, von $x^2=6$ folgt dieser $|x|=\sqrt6$.

Um zu finden, wo sie liegen, vergleichen Sie $6$ mit den Quadraten $2^2=4$ und $3^2=9$. Da $4<6<9$ liegt der Betrag jeder Wurzel zwischen $2$ und $3$. Die Substitution der Wurzel in die ursprüngliche Gleichung ergibt $3(\pm\sqrt6)^2=3\cdot6=18$. Das Minuszeichen gibt die zweite Lösung: Auf dem Graphen sind die beiden Punkte symmetrisch über die vertikale Achse. Ein Wert, der wie $2{,}45$ abgerundet ist, dient dazu, die Wurzeln auf das Diagramm zu legen; die genaue Überprüfung verwendet den Wurzeltermen $\sqrt6$.

::grafico{f="3*x^2;18" legenda="y=3x^2;y=18" xmin=-3.2 xmax=3.2 ymin=-2 ymax=24 punti="-2.449489743,18,pieno;2.449489743,18,pieno" titolo="Die beiden x-Werte sind entgegengesetzt und haben dasselbe Quadrat"}
:::

:::esempio{titolo="Die Lösung null beibehalten"}
$3x^2+2x=0$ teilen sich die beiden Terme den Faktor $x$. $x$ ausfaktorieren gibt $x(3x+2)=0$. Durch die Null-Produkteigenschaft $x=0$ oder $3x+2=0$, das ist $x=-\dfrac23$. Die Wurzeln sind daher $0$ und $-\dfrac23$.

Die Division durch $x$ am Anfang ist nur für $x\ne0$ gültig, und der ausgeschlossene Fall selbst ist eine Lösung; daher würde die Teilung nur $-\dfrac23$ geben. Der Graph von $y=3x^2+2x$ entspricht an zwei Punkten der horizontalen Achse. Am Ursprung ist der erste Faktor $x$ Null; an der Stelle mit horizontaler Koordinaten $-\dfrac23$ ist der zweite Faktor $3x+2$ Null.

::grafico{f="3*x^2+2*x" xmin=-1.4 xmax=0.7 ymin=-0.55 ymax=2.4 punti="-0.666666667,0,pieno;0,0,pieno" etichette="-0.79,-0.2,−2⁄3" titolo="Durch Ausklammern werden beide Nullstellen sichtbar"}
:::

## Lösungsformel

::::teorema{#formula titolo="Quadratisch ergänzen"}
Sowohl $ax^2+bx+c=0$ mit $a\ne0$. Die Zahl
$$
\Delta=b^2-4ac
$$
wird **diskriminant** genannt und wird durch den griechischen Buchstaben $\Delta$, "delta" genannt. Wenn $\Delta\ge0$, die Wurzeln sind
$$
x_1=\frac{-b+\sqrt\Delta}{2a},\qquad x_2=\frac{-b-\sqrt\Delta}{2a},
$$
zusammen geschrieben als $x=\dfrac{-b\pm\sqrt\Delta}{2a}$ (die **Lösungsformel für quadratische Gleichungen**). Wenn $\Delta<0$, gibt es keine reellen Wurzeln.
:::dimostrazione
Die Idee ist, die linke Seite in das Quadrat eines Binomials zu verwandeln, mit $(p+q)^2=p^2+2pq+q^2$.

Von beiden Seiten $c$ subtrahieren, mit $4a$ multiplizieren und dann $b^2$ zu beiden Seiten hinzufügen:

$$
\begin{aligned}
ax^2+bx&=-c\\[6pt]
4a^2x^2+4abx&=-4ac\\[6pt]
4a^2x^2+4abx+b^2&=b^2-4ac.
\end{aligned}
$$

Die linke Seite ist das Quadrat von $2ax+b$, weil $(2ax)^2=4a^2x^2$ und das Doppelprodukt $2\cdot2ax\cdot b=4abx$ sind. Wir bekommen daher
$$
(2ax+b)^2=\Delta.
$$

Die Multiplikation durch $4a$ wird rückgängig gemacht, indem sie durch $4a$ geteilt wird, was ungleich Null ist, so dass sich die Lösungen nicht ändern. Ein echtes Quadrat ist nie negativ, also gibt es keine Lösungen für $\Delta<0$. Wenn $\Delta\ge0$, die Zahl $2ax+b$ $\sqrt\Delta$ oder $-\sqrt\Delta$ entspricht. $b$ ergibt $2ax=-b\pm\sqrt\Delta$, und die Division durch $2a$ ergibt die Formel. Mit $\Delta=0$ führen beide Zeichen zum gleichen Wert.
:::
::::

:::esempio{titolo="Exakte Lösungen und Vorzeichen"}
$3x^2-2x-2=0$ sind $a=3$, $b=-2$, $c=-2$ Koeffizienten. Der Diskriminant ist
$$
\Delta=(-2)^2-4\cdot3\cdot(-2)=4+24=28.
$$
Da $28=4\cdot7$ haben wir $\sqrt{28}=2\sqrt7$, und die Formel gibt
$$
x=\frac{2\pm2\sqrt7}{6}=\frac{1\pm\sqrt7}{3},
$$
nach der Teilung des Zählers und des Nenners durch $2$. Die Zahl $28$ ist kein perfektes Quadrat (das Quadrat einer Ganzzahl), also ist $\sqrt{28}$ irrational und die Wurzeln sind in dieser exakten Form übrig. Da $\sqrt7>1$ ist der Zähler $1+\sqrt7$ positiv und $1-\sqrt7$ negativ, so dass eine Wurzel positiv und die andere negativ ist.

Um die Arithmetik zu überprüfen, verwenden Sie das ausgefüllte Quadrat aus dem Beweis, in dem $2ax+b=6x-2$. Wenn $x=\dfrac{1\pm\sqrt7}{3}$, dann $6x-2=2(1\pm\sqrt7)-2=\pm2\sqrt7$ und in beiden Fällen $(6x-2)^2=4\cdot7=28$.
:::

:::osservazione{titolo="Vereinfachte Lösungsformel bei geradem linearen Koeffizienten"}
Wenn $b$ gleich ist, schreiben Sie $b=2d$, also $d$ ist die Hälfte von $b$. Der Diskriminant wird
$$
\Delta=4d^2-4ac=4(d^2-ac).
$$
Wenn $d^2-ac\ge0$, wir haben $\sqrt{4(d^2-ac)}=2\sqrt{d^2-ac}$, so dass im Zähler der Formel der Faktor $2$ erscheint sowohl in $-2d$ und in der Wurzel. Mit dem $2$ in $2a$ wird es abgesagt
$$
x=\frac{-d\pm\sqrt{d^2-ac}}{a}.
$$
In $2x^2+8x+6=0$ ist es $d=4$. Das ergibt $d^2-ac=16-12=4$, also $x=\dfrac{-4\pm2}{2}$, nämlich $-1$ und $-3$. Die direkte Berechnung mit $\Delta=64-48=16$ gibt die gleichen Wurzeln.
:::

## Diskriminante, Scheitelpunkt und doppelte Nullstelle

::::teorema{#discriminante titolo="Anzahl der Schnittpunkte ablesen"}
Das Vorzeichen des Diskriminanten sagt, wie viele wahre Wurzeln es gibt:

- mit $\Delta>0$ gibt es zwei deutliche reelle Wurzeln;
- $\Delta=0$ gibt es eine deutliche Wurzel, $-\dfrac b{2a}$, die eine **doppelte** Wurzel ist;
- mit $\Delta<0$ sind keine Wurzeln real.

Eine Wurzel ist doppelt, wenn Polynom zweimal den Faktor enthält, der sie produziert, wie $x-4$ in $(x-4)^2$; es wird auch gesagt, dass es **Multiplikarität** zwei hat. Eine Wurzel, die aus einem einzigen Faktor hergestellt wird, ist einfach.
:::dimostrazione
Der Graph von $y=ax^2+bx+c$ ist eine Parabel. Er öffnet sich nach oben, wenn $a>0$ und nach unten, wenn $a<0$. Sein **Verlauf**ist der niedrigste (wenn $a>0$) oder höher (wenn $a<0$) und die vertikale Gerade, die durch den Eckpunkt geht, ist die** Symmetrieachse**.

Das Quadrat erweitern zeigt, dass
$$
a\left(x+\frac b{2a}\right)^2-\frac{\Delta}{4a}=ax^2+bx+\frac{b^2}{4a}-\frac{b^2-4ac}{4a}=ax^2+bx+c.
$$
Das Quadrat ist Null für $x=-\dfrac b{2a}$, also hat der Scheitelpunkt eine horizontale Koordinaten $-\dfrac b{2a}$ und vertikale Koordinaten $-\dfrac{\Delta}{4a}$.

- Wenn $\Delta=0$, das Polynom $a\left(x+\dfrac b{2a}\right)^2$ ist, das heißt, ein Vielfaches des Quadrats eines linearen Faktors.
- Wenn $\Delta>0$, die Gleichung entspricht $\left(x+\dfrac b{2a}\right)^2=\dfrac{\Delta}{4a^2}$, mit einer positiven rechten Seite. Die Zahl $x+\dfrac b{2a}$ ist der gezeichnete Abstand von $x$ zur Symmetrieachse, so dass es zwei horizontale Koordinaten gibt, eine nach rechts und eine nach links zur Achse in derselben Entfernung. Aus diesem Grund liegt die Achse auf halbem Weg zwischen den beiden Wurzeln, d.h. $-\dfrac b{2a}=\dfrac{x_1+x_2}{2}$.
- Wenn $\Delta<0$, die rechte Seite $\dfrac{\Delta}{4a^2}$ negativ ist, ist die Gleichung unmöglich.
:::
::::

:::esempio{titolo="Scheitelpunkt durch Änderung des konstanten Glieds verschieben"}
Die Polynome $x^2-4x+5$, $x^2-4x+4$ und $x^2-4x+3$ unterscheiden sich nur im konstanten Term und teilen sich die gleiche Achse $x=2$. Da $(x-2)^2=x^2-4x+4$, das Ausfüllen des Quadrats gibt
$$
(x-2)^2+1,\qquad (x-2)^2,\qquad (x-2)^2-1.
$$
Das Quadrat $(x-2)^2$ ist mindestens Null, so dass der Mindestwert jedes Polynoms bei $x=2$ und $1$, $0$, $-1$ entspricht.

- Im ersten Fall ist das Minimum positiv und die Parabel entspricht nicht der horizontalen Achse.
- Im zweiten Fall berührt der Scheitelpunkt die Achse bei $x=2$, die eine doppelte Wurzel ist.
- Im dritten Fall ist das Minimum negativ und die Nullstellen sind $1$ und $3$, weil $(x-2)^2=1$ $x-2=\pm1$ gibt.

Die drei Parabel im Graphen sind die gleiche Kurve nach oben oder unten (eine vertikale Verschiebung). Die drei Ergebnisse hängen nur von der Höhe des Scheitels ab.

::grafico{f="(x-2)^2+1;(x-2)^2;(x-2)^2-1" legenda="y=(x-2)^2+1;y=(x-2)^2;y=(x-2)^2-1" xmin=-0.6 xmax=4.7 ymin=-1.8 ymax=5.1 punti="1,0,pieno;2,0,pieno;3,0,pieno" titolo="Bei gleicher Symmetrieachse bestimmt die Scheitelhöhe die Anzahl der Nullstellen"}
:::

:::osservazione{titolo="Nach unten geöffnete Parabel"}
Für $-x^2-2x-3=0$ haben wir $a=-1$, $b=-2$, $c=-3$ und deshalb
$$
\Delta=(-2)^2-4\cdot(-1)\cdot(-3)=4-12=-8.
$$
Das Quadrat komplettieren, $-x^2-2x-3=-(x^2+2x+1)-2=-(x+1)^2-2$. Die Kurve $y=-(x+1)^2-2$ öffnet sich nach unten, weil $a<0$ und hat maximal $-2$ am Scheitel $V=(-1,-2)$. Sie bleibt daher vollständig unter der horizontalen Achse. Im Allgemeinen haben wenn der Diskriminant negativ ist, alle Werte des Polynoms das Vorzeichen $a$.

Wenn es zwei unterschiedliche Wurzeln gibt, ist der Abstand zwischen ihren horizontalen Koordinaten $\dfrac{\sqrt\Delta}{|a|}$. Es wird durch Subtraktion der beiden Werte von der Formel,
$$
\frac{-b+\sqrt\Delta}{2a}-\frac{-b-\sqrt\Delta}{2a}=\frac{2\sqrt\Delta}{2a}=\frac{\sqrt\Delta}{a},
$$
und den Betrag zu nehmen, was die Distanz auch bei $a<0$ positiv macht.

::grafico{f="-(x+1)^2-2" xmin=-3.8 xmax=1.8 ymin=-9.6 ymax=1.15 punti="-1,-2,pieno,V" titolo="Das Maximum beträgt −2. Die Parabel erreicht die x-Achse nicht"}
:::

:::osservazione{titolo="Skalierung ohne Änderung der Nullstellen"}
Multiplizieren Sie alle Koeffizienten mit einer Zahl $\lambda\ne0$ (ein griechischer Buchstabe liest "lambda"). Die Lösungen ändern sich nicht, denn die Division durch $\lambda$ gibt die ursprüngliche Gleichung zurück. Die neue Diskriminante ist
$$
(\lambda b)^2-4(\lambda a)(\lambda c)=\lambda^2b^2-4\lambda^2ac=\lambda^2\Delta.
$$
Da $\lambda^2>0$ bleibt das Zeichen gleich.

$x^2-5x+4=0$ hat zum Beispiel Diskriminant $25-16=9$ und Wurzeln $1$ und $4$. Die Multiplikation um $-2$ ergibt $-2x^2+10x-8=0$, mit Diskriminant $100-64=36=(-2)^2\cdot9$. Die Wurzeln sind immer noch $1$ und $4$ und ihre Entfernung ist immer noch $3$, weil im zweiten Fall $\dfrac{\sqrt{36}}{|-2|}=\dfrac62=3$. Der Wert des Diskriminanten hängt daher von der gewählten Form ab, während sein Zeichen und der Abstand zwischen den Nullstellen gleich bleiben.
:::

## Satz von Vieta und Aufstellen einer Gleichung aus ihren Lösungen

::::teorema{#viete titolo="Summe, Produkt und Faktorisierung"}
$x_1$ und $x_2$ (lesen Sie "$x$ eins" und "$x$ zwei") seien die wahren Wurzeln von $ax^2+bx+c=0$, wobei eine doppelte Wurzel zweimal gezählt wird. Dann **Viète's Beziehungen** halten, benannt nach dem französischen Mathematiker François Viète:

$$
x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca.
$$

Außerdem wird der Polynom als $a(x-x_1)(x-x_2)$ faktorisiert.
:::dimostrazione
Fall von zwei verschiedenen Wurzeln. Betrachten wir den Unterschied zwischen $ax^2+bx+c$ und $a(x-x_1)(x-x_2)$. Die Terme in $x^2$ entsprechen $ax^2$ in beiden und kündigen, so dass der Unterschied hat die Form $mx+q$. Es ist Null bei $x_1$ und bei $x_2$, weil beide Polynome dort verschwinden. Von $mx_1+q=0$ und $mx_2+q=0$ ergibt das Subtrahieren $m(x_1-x_2)=0$. Da $x_1\ne x_2$ folgt es diesem $m=0$ und damit auch $q=0$. Der Unterschied ist also Null für jedes $x$, und die beiden Polynome stimmen überein.

Fall einer doppelten Wurzel. Das endliche Quadrat mit $\Delta=0$ gibt $ax^2+bx+c=a(x-x_1)^2$ mit $x_1=x_2=-\dfrac b{2a}$.

In beiden Fällen, erweitern Sie das Produkt:
$$
a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2.
$$
Vergleich mit $ax^2+bx+c$ Die $x$ und die konstanten Glieder haben Sie $b=-a(x_1+x_2)$ und $c=ax_1x_2$. Die Division durch $a$ ergibt die beiden Beziehungen.
:::
::::

:::esempio{titolo="Vorgegebene Nullstellen und Leitkoeffizient"}
Wir wollen ein quadratisches Polynom mit Wurzeln $-1$ und $3$. Durch die Faktorisierung $a(x-x_1)(x-x_2)$ brauchen wir die Faktoren $x+1$ und $x-3$. Ein Polynom mit Hauptfaktor $1$ wird **monic** genannt: hier ist
$$
(x+1)(x-3)=x^2-3x+x-3=x^2-2x-3.
$$
Wenn der Leitwert $2$ sein muss, multiplizieren Sie mit $2$: das erforderliche Trinom ist $2x^2-4x-6$. Die beiden Graphen haben verschiedene vertikale Koordinaten, weil jede vertikale Koordinaten der Sekunde verdoppelt wird, aber sie haben die gleichen Nullen. Die Beziehungen geben in beiden Fällen $2$ und $-3$: $-\dfrac{-4}{2}=2$ und $\dfrac{-6}{2}=-3$. Die Verhältnisse $-\dfrac ba$ und $\dfrac ca$ sind unverändert, wenn alle Koeffizienten mit derselben Zahl ungleich Null multipliziert werden.

::grafico{f="(x+1)*(x-3);2*(x+1)*(x-3)" legenda="y=(x+1)(x-3);y=2(x+1)(x-3)" xmin=-2 xmax=4 ymin=-9 ymax=9 punti="-1,0,pieno;3,0,pieno" titolo="Durch Verdoppeln aller y-Werte bleiben die Nullstellen erhalten"}
:::

:::esempio{titolo="Die Umkehraufgabe zu Summe und Produkt lösen"}
Man sucht nach zwei Zahlen von Summe $s$ und Produkt $p$. Wenn die Zahlen $x_1$ und $x_2$ sind, dann
$$
(t-x_1)(t-x_2)=t^2-(x_1+x_2)t+x_1x_2=t^2-st+p,
$$
also sind die beiden Zahlen die Wurzeln von $t^2-st+p=0$. Der Diskriminant $s^2-4p$ bestimmt, ob zwei reelle Zahlen mit diesen Werten existieren.

- Für $s=5$ und $p=7$ bekommen wir $25-28=-3<0$, also gibt es kein solches Paar.
- Für $s=-7$ und $p=10$ erhalten wir $t^2+7t+10=(t+2)(t+5)$, und die beiden Zahlen sind $-2$ und $-5$.

Die Summe der Quadrate kann auch ohne die einzelnen Werte gefunden werden. Da $(x_1+x_2)^2=x_1^2+2x_1x_2+x_2^2$ haben wir $x_1^2+x_2^2=s^2-2p$, was im zweiten Fall $49-20=29$ entspricht; tatsächlich $4+25=29$. Wenn $s^2=4p$ der Diskriminant Null ist und die beiden Zahlen übereinstimmen.
:::

:::esempio{titolo="Eine bekannte Lösung bestimmt die andere und einen Koeffizienten"}
Angenommen $3$ ist eine Wurzel von $2x^2+bx-24=0$. Das Produkt der Wurzeln ist $\dfrac ca=\dfrac{-24}{2}=-12$, also die andere Wurzel ist $\dfrac{-12}{3}=-4$. Ihre Summe ist $3+(-4)=-1$, also $-\dfrac b2=-1$ und $b=2$.

Als Kontrolle, ersetzen $3$ in die Gleichung: $2\cdot9+3b-24=0$, das heißt $3b=6$, was den gleichen Koeffizienten $b=2$ gibt. $3$ zu ersetzen bestimmt $b$, während die Produktbeziehung auch die andere Wurzel ohne die Lösungsformel für quadratische Gleichungen gibt. Diese Methode teilt sich durch die bekannte Wurzel, so dass sie verlangt, dass die Wurzel ungleich Null ist.
:::

## Bruchgleichungen und Überprüfung der Definitionsmenge

::::teorema{#fratte titolo="Nur Lösungskandidaten aus der Definitionsmenge zulassen"}
Eine Gleichung ist **rational** (fractional), wenn das Unbekannte in einem Nenner erscheint. Seine Domäne besteht aus den Werten von $x$, die keinen Nenner Null machen; die Anforderungen $x\ne\ldots$ werden **domain Einschränkungen** genannt. Die Domain wird durch Entfernen der ausgeschlossenen Werte aus $\mathbb R$ (der Satz von reellen Zahlen) zum Beispiel $\mathbb R\setminus\{2\}$ geschrieben.

Nach Ausschluss der Nullen der Nenner multiplizieren Sie beide Seiten mit einem gemeinsamen Vielfachen der Nenner, das in der Domäne nicht Null ist. Die Lösungen der resultierenden Gleichung werden **canditates** genannt. Die Lösungen sind nur die Kandidaten, die zur ursprünglichen Domäne gehören.
:::dimostrazione
Für jeden $x$ in der Domäne ist das gemeinsame Vielfache ungleich Null, so dass die Trennung durch es die Anfangsgleichung zurückgibt. Die beiden Gleichungen sind daher im Bereich äquivalent. Außerhalb des Bereichs ist mindestens eine Seite der ursprünglichen Gleichung undefiniert. Folglich ist ein Kandidat, der einen Nenner Null macht, keine Lösung, auch wenn er die Gleichung ohne Brüche erfüllt.
:::
::::

:::esempio{titolo="Nach dem Kürzen eines gemeinsamen Faktors bleibt eine Lücke"}
$\dfrac{x^2-5x+6}{x-2}=0$ ist der Nenner für $x=2$ Null, $x=2$ also ausgeschlossen. Ein Bruch ist null, wenn der Zähler Null ist und der Nenner nicht. Die Zählerfaktoren $(x-2)(x-3)$ und seine Nullen sind $2$ und $3$. Die erste ist ausgeschlossen, so dass nur $x=3$ bleibt.

Für $x\ne2$ wird der Faktor $x-2$ abgebrochen und die linke Seite wird $x-3$. Der Graph ist also die Gerade $y=x-3$ ohne den Punkt mit horizontaler Koordinaten $2$. In der Abbildung ist der Punkt $(2,-1)$ offen und der einzige zulässige Nullpunkt ist $(3,0)$. Die Überprüfung der ursprünglichen Gleichung ergibt $\dfrac{9-15+6}{3-2}=\dfrac01=0$.

::grafico{f="x-3" xmin=-0.6 xmax=5.4 ymin=-4 ymax=2.6 punti="2,-1,vuoto;3,0,pieno" titolo="Die linke Seite hat eine Nullstelle und eine Definitionslücke"}
:::

:::esempio{titolo="Zwei Nenner mit einem gemeinsamen Faktor"}
In der Gleichung $\dfrac{x+1}{x-2}=\dfrac{18}{(x-2)(x+1)}$ sind die Werte $2$ und $-1$ ausgeschlossen, weil sie die Nenner Null machen. Multiplizieren Sie beide Seiten um $(x-2)(x+1)$, die beide Nenner enthält:
$$
\begin{aligned}
(x+1)^2&=18\\[6pt]
x+1&=\pm\sqrt{18}=\pm3\sqrt2\\[6pt]
x&=-1\pm3\sqrt2.
\end{aligned}
$$
Hier $\sqrt{18}=\sqrt{9\cdot2}=3\sqrt2$. Weder Wurzel ist $-1$, denn bei $-1$ ist das Quadrat $(x+1)^2$ gleich Null und nicht $18$. $2$ ist auch nicht, denn bei $2$ ist das Quadrat $9$. Beide Wurzeln gehören daher zur Domäne. Da für diese Werte die Multiplikation durch Teilung rückgängig gemacht wird, erfüllen die beiden Wurzeln auch die ursprüngliche Gleichung.
:::

## Parameter und Bedingungen an die Lösungen

:::esempio{#parametri titolo="Gradverlust und verschwindende Diskriminante unterscheiden"}
Ein **Parameter** ist ein Buchstabe, hier $k$, der eine bestimmte, aber nicht zugewiesene Zahl anzeigt; man untersucht, wie sich die Lösungen ändern, wenn sie um $k$ variieren.

$(k-1)x^2+x-1=0$ beträgt der Koeffizient $x^2$ $k-1$, der für $k=1$ Null ist. Mit $k=1$ erhalten wir $x-1=0$, eine lineare Gleichung mit Lösung $1$. Für $k\ne1$ ist die Gleichung quadratisch mit $a=k-1$, $b=1$, $c=-1$, also
$$
\Delta=1^2-4(k-1)(-1)=1+4(k-1)=4k-3.
$$

- Wenn $k<\dfrac34$, dann $\Delta<0$ und es gibt keine reellen Wurzeln.
- Wenn $k=\dfrac34$, ist der Diskriminant gleich Null. Die Gleichung ist $-\dfrac14x^2+x-1=0$; multiplizieren mit $-4$ wird es $x^2-4x+4=(x-2)^2=0$, mit doppelter Wurzel $2$.
- Wenn $k>\dfrac34$ und $k\ne1$, gibt es zwei unterschiedliche Wurzeln.

$k=1$ und $k=\dfrac34$ geben aus unterschiedlichen Gründen eine eindeutige Lösung. Im ersten Fall ist die Parabel zu einer Geraden geworden; im zweiten berührt sie die Achse an einem einzigen Punkt, den Punkt der Tangentialität genannt.
:::

:::esempio{titolo="Zwei verschiedene positive Lösungen fordern"}
$x^2-6x+k=0$ haben wir $a=1$, also durch Viète's Beziehungen ist die Summe der Wurzeln $6$ und das Produkt $k$. Es sind zwei Bedingungen erforderlich:
$$
\begin{cases}
\Delta=36-4k>0\\
k>0.
\end{cases}
$$
Die erste Bedingung gewährleistet zwei deutliche reelle Wurzeln und gibt $4k<36$, das ist $k<9$. Das positive Produkt $k$ verlangt, dass die Wurzeln das gleiche Vorzeichen haben, und die positive Summe $6$ besagt, dass das positive Vorzeichen ist. Dies gibt $0<k<9$, auch geschrieben als das offene Intervall $(0,9)$.

Die Endpunkte sind ausgeschlossen, da bei $k=0$ eine Wurzel Null und bei $k=9$ die Wurzeln zusammenfallen. Für $k<0$ haben die Wurzeln entgegengesetzte Vorzeichen, weil $36-4k>0$ und das Produkt negativ ist. Die Abbildung zeigt die Werte von $k$ auf einer gerichteten Linie. Die Strecke zwischen $0$ und $9$ ist das erlaubte, und die beiden offenen Kreise markieren die ausgeschlossenen Endpunkte.

::grafico{xmin=-1.4 xmax=10.6 ymin=-0.72 ymax=0.9 uguale=1 assi=0 vettori="-1.05,0,10.1,0" linee="0,0.28 9,0.28" segmenti="0,0,0,0.28;9,0,9,0.28" punti="0,0,vuoto;9,0,vuoto" etichette="-0.07,-0.33,0;8.93,-0.33,9;10.2,0.08,k" titolo="Die zulässigen Parameter liegen zwischen 0 und 9 ohne die beiden Randwerte"}
:::

:::esempio{titolo="Wenn alle Koeffizienten verschwinden"}
In $(k-2)(x^2+x+1)=0$ stürzt Fall $k=2$ das gesamte linke Mitglied, das $0\cdot(x^2+x+1)=0$ wird. Die Gleichung gilt für jede reelle Zahl: eine solche Gleichung wird als **Identität** bezeichnet. Nur wenn $k\ne2$ können wir durch $k-2$ teilen, um $x^2+x+1=0$ zu erhalten, die diskriminiert $1-4=-3$ und keine reellen Wurzeln hat. Daher geht die Gleichung von $k\ne2$ bis $k=2$ von keiner Lösung zu unendlich vielen Lösungen. Die Überprüfung des Koeffizienten $x^2$ vor der Berechnung des Diskriminanten unterscheidet den Fall einer Identität von der einer doppelte Nullstelle.
:::

## Sachaufgaben und Deutung der Lösungen

:::esempio{#problemi titolo="Ein physikalisch mögliches Maß auswählen"}
Ein Rechteck hat eine Fläche von $45\,\mathrm{cm}^2$ und eine längere Basis als die Höhe von $4\,\mathrm{cm}$. Wenn $h$ die Höhe in Zentimetern ist, beträgt die Breite $h+4$ und die Fläche $h(h+4)=45$. Die Standardform und ihre Faktorisierung sind
$$
h^2+4h-45=0\iff(h-5)(h+9)=0.
$$
Die Kandidaten sind $5$ und $-9$. Wählen Sie $h=5$, weil die Seiten eines Rechtecks positiv sind. Die Breite ist $5+4=9$ und die Kontrolle $5\cdot9=45$ erholt sich die Fläche, wie in der $9\,\mathrm{cm}$ durch $5\,\mathrm{cm}$ Rechteck in der Abbildung. Der Kandidat $-9$ ist eine Wurzel der Gleichung, aber es ist außerhalb des Bereichs des Problems, das heißt, die Werte, die eine Länge nehmen kann.

::grafico{assi=0 uguale=1 xmin=-1.14 xmax=10.25 ymin=-1 ymax=5.9 poligoni="0,0 9,0 9,5 0,5" linee="0,0 9,0 9,5 0,5 0,0" etichette="4.17,-0.53,9 cm;-0.85,2.35,5 cm" titolo="Die zulässige Höhe und Grundseite ergeben wieder den Flächeninhalt 45 cm²"}
:::

:::esempio{titolo="Vorgegebener Flächeninhalt bei festem Umfang"}
Ein Rechteck hat einen Umfang von $28\,\mathrm{cm}$. Der **halbperimeter**, d. h. die Hälfte des Perimeters, ist die Summe aus Breite und Höhe: $14\,\mathrm{cm}$. Für die Fläche $48\,\mathrm{cm}^2$ müssen die beiden Seiten Summe $14$ und Produkt $48$ haben, so dass sie die Wurzeln von $t^2-14t+48=0$ sind. Der Diskriminant ist $196-192=4$, also $t=\dfrac{14\pm2}{2}$ und die Seiten sind $6$ und $8$, beide positiv. Sie zu tauschen ändert nur, welche Seite die Breite genannt wird.

Wenn die benötigte Fläche $50\,\mathrm{cm}^2$ ist, wird der Diskriminant $196-200=-4$, so dass kein echtes Paar die beiden Bedingungen erfüllt. Im Allgemeinen ist die Gleichung mit Halbperimeter $s$ und Fläche $A$ $t^2-st+A=0$, und die Bedingung $s^2-4A\ge0$ erfordert $A\le\dfrac{s^2}{4}$. An dieser Grenze fallen die Wurzeln zusammen, so dass das Rechteck der größten Fläche an einem festen Umfang ein Quadrat ist. Mit $s=14$ ist die größte Fläche $\dfrac{196}{4}=49\,\mathrm{cm}^2$.
:::

:::esempio{titolo="Eine Lösung vor Beginn des Modellzeitraums"}
Ein Modell ist eine Formel, die ein reales Phänomen innerhalb bestimmter Grenzen beschreibt. Die Höhe eines Objekts in Metern nach $t$ Sekunden folgt dem Modell $h(t)=-t^2+6t+7$, gültig vom Start ($t=0$) bis zum Bodenbeschuss. Um diese Zeit zu finden, lösen Sie $h(t)=0$. Da
$$
-(t-7)(t+1)=-(t^2-6t-7)=-t^2+6t+7,
$$
Die Kandidaten sind $-1$ und $7$. Die erste ist vor dem Start, so dass es außerhalb der Domäne des Modells ist; die zweite gibt einen Einfluss nach $7$ Sekunden. Für $0\le t<7$ ist der Faktor $t-7$ negativ und $t+1$ positiv, so dass ihr Produkt negativ und $h(t)$, sein Gegenteil, positiv ist. $7$ ist also tatsächlich das erste Mal nach dem Start, wenn das Objekt den Boden erreicht.
:::
