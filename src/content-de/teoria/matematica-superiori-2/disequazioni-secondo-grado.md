---
titolo: "Quadratische Ungleichungen und Bruchungleichungen"
sommario: "Vorzeichen quadratischer Terme und Quotienten, Intervalle mit ausgeschlossenen Punkten, Ungleichungssysteme und Definitionsbereiche von Wurzeltermen."
---

In einer quadratischen Ungleichung kommt die Unbekannte im Quadrat vor, zum Beispiel in $x^2-5x+6>0$. In diesem Kapitel bestimmen wir, für welche Werte von $x$ eine solche Ungleichung erfüllt ist. Dazu suchen wir die Nullstellen des Terms und untersuchen sein Vorzeichen in den einzelnen Intervallen. Das gleiche Verfahren funktioniert auch bei Bruchtermen. Dabei müssen wir zusätzlich die Werte ausschließen, bei denen der Nenner null wird.

## Definitionsmenge, Vorzeichen und Darstellung

:::definizione{#intervalli titolo="Vergleich mit null in der vorgegebenen Definitionsmenge"}
Eine **Dispensation** ist ein Vergleich von zwei Ausdrücken mit einem der Symbole $<$ (mind.), $\le$ (mind. oder gleich), $>$ (muß.), $\ge$ (höher oder gleich). $x^2\le3x+4$ ist zum Beispiel eine Ungleichung. Der Ausdruck links vom Symbol ist die **linke Seite**, der rechts ist die **rechte Seite**. Die Symbole $<$ und $>$ geben einen **strikt**-Vergleich, der die Gleichheit ausschließt; die Symbole $\le$ und $\ge$ geben einen **strikt**-Vergleich, der es erlaubt. Das **Vergleich** der Ungleichung ist die Ungleichungsrichtung des Symbols.

Die **domain** ist der Wertsatz von $x$, für den beide Ausdrücke definiert sind. $\dfrac1x$ ist beispielsweise nicht bei $x=0$ definiert, da man sich nicht durch Null teilen kann. Eine Ungleichung zu lösen bedeutet, alle Werte in der Domäne zu finden, die den Vergleich wahr machen. Diese Werte bilden den **Lösungsmenge**, der mit $S$ bezeichnet wird.

Um $A(x)$ und $B(x)$ zu vergleichen, untersucht man das Vorzeichen der Differenz $A(x)-B(x)$ an Punkten, an denen beide Ausdrücke definiert sind. Die Ungleichung $A(x)\le B(x)$ ist wahr, wenn dieser Unterschied kleiner oder gleich Null ist. Gleichheit ist nur dann enthalten, wenn das Symbol es erlaubt und der Punkt zur Domäne gehört.

Lösungsmengen werden mit **Intervallen** geschrieben. Die beiden Zahlen, die ein Intervall binden, sind seine **Endpunkte**; eckige Klammern markieren einen enthaltenen Endpunkt, runde Klammern einen ausgeschlossenen Endpunkt.

- $[2,5]$ ist der Satz von Zahlen $x$ mit $2\le x\le5$.
- $(2,5)$ ist der Satz von Zahlen $x$ mit $2<x<5$.
- $[2,5)$ enthält $2$ und schließt $5$ aus.
- $(-\infty,3]$ enthält alle Zahlen kleiner oder gleich $3$; $(5,+\infty)$ enthält alle Zahlen größer $5$. Das Symbol $\infty$ wird als "Unendlichkeit" bezeichnet und hat immer eine runde Klammer daneben, weil es keine Zahl ist.

Die anderen Symbole, die in diesem Kapitel verwendet werden, sind die folgenden.

- $x\in[2,5]$ wird gelesen "$x$ gehört zu $[2,5]$".
- $\mathbb R$ ist der Satz aller reellen Zahlen.
- $\{3\}$ ist die Menge, das allein aus der Nummer $3$ besteht.
- $\varnothing$ ist der **leere Menge**, der keine Zahlen enthält; es ist die Lösungsmenge einer Ungleichung, die nie wahr ist.
- $A\cup B$ ist die **Union** von $A$ und $B$, das heißt, die Menge der Zahlen liegt in mindestens einer der beiden. $(-\infty,1]\cup[3,+\infty)$ enthält zum Beispiel $0$ und $4$, nicht aber $2$.
- $A\cap B$ ist der **Querschnitt** von $A$ und $B$, d.h. die Zahl, die in beiden liegt.
- $\mathbb R\setminus\{3\}$ ist der Satz von reellen Zahlen mit $3$ entfernt.
- $\forall x$ wird "für alle $x$" gelesen.
- $\lor$ wird "oder" gelesen.
:::

:::esempio{titolo="Ablesen, wo eine Kurve unter der anderen liegt"}
Der Graph von $y=x^2$ ist eine Kurve, die als **Parabola** bezeichnet wird; der Graph von $y=3x+4$ ist eine Gerade. Ein Punkt des Plans hat zuerst die **Ascassia**$x$ und danach die**Ordnete** $y$ koordiniert. Die Ungleichung $x^2\le3x+4$ fragt, wo die Parabel unterhalb der Geraden liegt oder sie trifft.

Alles auf die linke Seite zu verschieben gibt den Unterschied
$$
x^2-3x-4=(x+1)(x-4).
$$
Die Faktorisierung wird durch Erweiterung des Produkts überprüft: $(x+1)(x-4)=x^2-4x+x-4=x^2-3x-4$. Das Produkt ist gleich Null für $x=-1$ und $x=4$, also treffen sich die beiden Graphen an den Punkten mit horizontalen Koordinaten $-1$ und $4$. Bei $x=0$ liegt die Parabel bei $0$ und die Gerade bei $4$. Da $0\le4$ gehört der Ursprung zum Lösungsset. Zwischen $-1$ und $4$ ist der Faktor $x+1$ positiv und $x-4$ negativ, so dass das Produkt negativ ist; außerhalb dieser Spanne haben die beiden Faktoren das gleiche Vorzeichen und das Produkt positiv. Die Lösung ist daher $[-1,4]$, wie die Abbildung zeigt.

::grafico{f="x^2;3*x+4" xmin=-2.2 xmax=5.3 ymin=-2.3 ymax=26.6 nomi="x,y" legenda="y=x^2;y=3x+4" punti="-1,1,pieno;4,16,pieno;0,0,pieno;0,4,pieno" segmenti="-1,0,-1,1;4,0,4,16" titolo="Die x-Koordinaten der Schnittpunkte sind die Grenzwerte der Ungleichung"}
:::

## Zwei verschiedene reelle Nullstellen

::::teorema{#segno titolo="Vorzeichenwechsel an den beiden Nullstellen"}
Ein **Trinom zweiten Grades**ist ein Ausdruck $P(x)=ax^2+bx+c$, wobei**Koeffizienz**$a$, $b$, $c$ Zahlen und $a\ne0$; $a$ der Haupt-**Koeffizienz** sind. Der Graph von $y=P(x)$ ist eine Parabel, die sich nach oben öffnet, wenn $a>0$ und nach unten, wenn $a<0$. Eine **wurzel**oder**zero** des Trinoms ist ein Wert von $x$, bei dem das Trinom Null ist. Wenn der Quadratus zwei verschiedene reelle Wurzeln $r_1<r_2$ (lesen Sie "r eins" und "r zwei") hat, dann hat er das Vorzeichen von $a$ außerhalb des Intervalls zwischen den Wurzeln und dem entgegengesetzten Vorzeichen darin. Bei $r_1$ und $r_2$ ist es gleich Null.

:::dimostrazione
Ein Trinom mit Wurzeln $r_1$ und $r_2$ zerfällt wie $P(x)=a(x-r_1)(x-r_2)$. Der Faktor $x-r_1$ ist negativ, wenn $x<r_1$ und positiv, wenn $x>r_1$; das gleiche gilt für $x-r_2$ im Vergleich zu $r_2$.

- Wenn $x<r_1$, die Zahl $x$ ist weniger als beide Wurzeln, so sind beide Faktoren negativ.
- Wenn $r_1<x<r_2$, ist der erste Faktor positiv und der zweite negativ.
- Wenn $x>r_2$, sind beide Faktoren positiv.

Das Produkt aus zwei Zahlen mit demselben Zeichen ist positiv, und das Produkt aus zwei Zahlen mit entgegengesetzten Vorzeichen ist negativ. Vor der Multiplikation mit $a$ ist das Produkt daher positiv auf die beiden äußeren Intervalle und negativ auf die mittlere. Wenn $a>0$ die Zeichen bleiben, wie sie sind. Wenn $a<0$, dieser letzte Faktor alle drei Zeichen umkehrt.
:::

| Bereich | $x<r_1$ | $r_1<x<r_2$ | $x>r_2$ |
| --- | --- | --- | --- |
| $x-r_1$ | $-$ | $+$ | $+$ |
| $x-r_2$ | $-$ | $-$ | $+$ |
| $(x-r_1)(x-r_2)$ | $+$ | $-$ | $+$ |
::::

:::esempio{titolo="Dasselbe Nullstellenpaar bei entgegengesetzten Koeffizienten"}
Der quadratische $P(x)=(x-2)(x-3)$ hat $a=1>0$, also ist er negativ zwischen seinen Wurzeln. $P(x)\le0$ hat daher Lösungsset $[2,3]$, Endpunkte eingeschlossen, weil der Quadratik gleich Null bei $2$ und $3$ ist.

Die Ungleichung $-P(x)<0$ entspricht $P(x)>0$, weil die Multiplikation beider Seiten mit $-1$ die Richtung umkehrt. Man erhält $(-\infty,2)\cup(3,+\infty)$. Die Endpunkte sind in diesem letzten Vergleich ausgeschlossen, da der Wert Null nicht unbedingt negativ ist.

In der Abbildung sind die beiden Parabeln gleich Nullen $2$ und $3$; in Punkt $x=2{,}5$ ist die erste $-0{,}25$ und die zweite $0{,}25$.

::grafico{f="(x-2)*(x-3);-(x-2)*(x-3)" xmin=0.2 xmax=4.8 ymin=-5.2 ymax=5.2 nomi="x,y" legenda="P(x);-P(x)" punti="2,0,pieno;3,0,pieno;2.5,-0.25,pieno;2.5,0.25,pieno" titolo="Beide Parabeln haben dieselben Nullstellen und in allen drei Intervallen entgegengesetzte Vorzeichen"}
:::

:::esempio{titolo="Kleinster Flächeninhalt zwischen zwei Randwerten"}
Ein Rechteck hat Seiten $x$ und $12-x$, in Metern, mit $0<x<12$, weil beide Seiten sind positive Längen. Die Fläche ist das Produkt der Seiten. Um mindestens $35\,\mathrm{m}^2$ zu erreichen, benötigt man $x(12-x)\ge35$. $35$ auf die linke Seite zu verschieben gibt
$$
x(12-x)-35=-x^2+12x-35=-(x^2-12x+35)=-(x-5)(x-7).
$$
Zwischen den Wurzeln $5$ und $7$ ist das Produkt $(x-5)(x-7)$ negativ und das Minuszeichen macht es positiv. Der Bereich erreicht den genauen Schwellenwert an den beiden Endpunkten, so dass die Werte $[5,7]$ erlaubt sind und sie bereits zwischen $0$ und $12$ liegen. Für $x=6$ ist die Fläche $6\cdot6=36\,\mathrm{m}^2$ wert. Für $x=8$ ist es $8\cdot4=32\,\mathrm{m}^2$, unter dem Minimum.
:::

## Doppelte Nullstelle und fehlende reelle Nullstellen

::::teorema{#discriminante titolo="Vorzeichen bei verschwindender oder negativer Diskriminante"}
Für den quadratischen $ax^2+bx+c$, mit $a\ne0$, ist der **Diskriminant** die Zahl $\Delta=b^2-4ac$ (der griechische Buchstabe $\Delta$ wird "delta" gelesen). Das Vorzeichen des Diskriminanten bestimmt, wie viele reelle Wurzeln der Quadratisch hat: zwei wenn $\Delta>0$, ein wenn $\Delta=0$, keine wenn $\Delta<0$.

Wenn $\Delta=0$, gibt es eine **doppelte Wurzel** $r=-\dfrac{b}{2a}$, so genannt, weil die quadratische kann als $a(x-r)^2$ geschrieben werden und der Faktor $x-r$ erscheint zweimal. Der Quadratische gleicht nur bei $r$ Null. Überall sonst hat es das Vorzeichen $a$. Wenn $\Delta<0$, das Quadrat hat das Vorzeichen $a$ für jedes echte $x$.

:::dimostrazione
Ein Faktor aus $a$ und **vervollständigt das Quadrat**, das heißt, man fügt und subtrahiert die gleiche Zahl hinzu, um das Quadrat eines Binomial zu erhalten:
$$
\begin{aligned}
ax^2+bx+c&=a\left[x^2+\frac ba x+\frac ca\right]\\[4pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{b^2}{4a^2}+\frac ca\right]\\[4pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right].
\end{aligned}
$$

Die Gleichheit gilt für alle $x$ und wird durch Erweiterung des Quadrats überprüft, da der konstante Teil innerhalb der Quadratwinkel $\dfrac{b^2-\Delta}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$ beträgt. Wenn $\Delta=0$, was in den eckigen Klammern bleibt, ist ein Quadrat, das nur Null ist, wenn $x=-\dfrac b{2a}$ und positiv anderswo. Wenn $\Delta<0$, die Zahl $-\Delta$ positiv ist und $4a^2$ positiv ist, so hat das Quadrat $\dfrac{-\Delta}{4a^2}>0$ hinzugefügt. Der Ausdruck in eckigen Klammern ist dann immer positiv, so dass das Vorzeichen der quadratischen ist, dass von $a$.
:::
::::

:::esempio{titolo="Die isolierte Nullstelle beim Vergleich mit einem Quadrat"}
Das Quadrat einer reellen Zahl ist immer größer oder gleich Null. Für $(x-2)^2>0$ ist jede reelle Zahl, die nicht $2$ ist, eine Lösung, das heißt $S=\mathbb R\setminus\{2\}$. Bei $2$ ist das Quadrat gleich Null und muss ausgeschlossen werden. Wenn der Vergleich $(x-2)^2\le0$ ist, ist der einzige zulässige Wert $2$, das heißt $S=\{2\}$. In der Figur ist die doppelte Nullstelle ein **Tangentiativer** Punkt: die Parabel berührt die $x$-Achse bei $2$ ohne sie zu überqueren. Das Schild bleibt links und rechts positiv.

::grafico{f="(x-2)^2" xmin=-0.7 xmax=4.7 ymin=-0.8 ymax=7 nomi="x,y" punti="2,0,pieno" titolo="Die Parabel berührt die Achse bei $2$ und liegt sonst oberhalb"}
:::

:::esempio{titolo="Eine Intervallgrenze, die keine Nullstelle ist"}
Der quadratische $-x^2+4x-5$ entspricht $-(x-2)^2-1$, wie die Erweiterung zeigt: $-(x^2-4x+4)-1=-x^2+4x-5$. Da ein Quadrat immer größer oder gleich Null ist, ist $-(x-2)^2$ höchstens $0$. Der Quadratisch hat daher maximal $-1$, erreicht bei $x=2$. Die Ungleichung $-x^2+4x-5\ge0$ hat also eine leere Lösung, während der strenge Vergleich $-x^2+4x-5<0$ für jede reelle Zahl gilt. Das gleiche Ergebnis ergibt der Diskriminant: Mit $a=-1$, $b=4$, $c=-5$ hat man $\Delta=4^2-4(-1)(-5)=16-20=-4<0$ und $a<0$, so dass der Quadratisch immer negativ ist.

::grafico{f="-(x-2)^2-1" xmin=-0.5 xmax=4.5 ymin=-7.6 ymax=1.2 nomi="x,y" punti="2,-1,pieno" segmenti="2,0,2,-1" titolo="Der höchste Punkt $(2,-1)$ liegt noch unter der x-Achse"}
:::

## Von der Ausgangsform zur Lösung

:::esempio{#procedimento titolo="Auf eine Seite bringen und Intervallgrenzen prüfen"}
Die Ungleichung ist $4-2x^2\ge0$.

1. Füge $2x^2$ zu beiden Seiten hinzu: $4\ge2x^2$, das heißt $2x^2\le4$.
2. Teilen Sie beide Seiten durch $2$, was positiv ist, so bleibt die Richtung gleich: $x^2\le2$, das heißt, $2-x^2\ge0$.
3. Der Ausdruck $2-x^2$ ist ein Unterschied von Quadraten, weil $2=(\sqrt2)^2$; daher ist er als $(\sqrt2-x)(\sqrt2+x)$ Faktoren.
4. Zwischen $-\sqrt2$ und $\sqrt2$ sind beide Faktoren nicht negativ, das heißt positiv oder null. Außerhalb des Intervalls ist ein Faktor negativ und der andere positiv.

Dann wird $[-\sqrt2,\sqrt2]$ erreicht.

Um die Lösung zu überprüfen, verwendet man den Originalausdruck $4-2x^2$. Beim Ursprung ist es $4$ erlaubt. An den beiden Endpunkten entspricht es $4-2\cdot2=0$, erlaubt durch $\ge$. Für $x=2$ entspricht es $4-8=-4$, ausgenommen. Ein **Testpunkt** ist ein Wert, der in einem Bereich ausgewählt wird, um das Vorzeichen des Ausdrucks zu lesen. Es ist nützlich, das Zeichen zu überprüfen, das einem Intervall zugewiesen wurde, nachdem alle Nullen gefunden wurden, und es wurde festgestellt, dass das Zeichen zwischen zwei aufeinander folgenden Nullstellen konstant bleibt.
:::

:::osservazione
Der **Grad** einer Ungleichung ist die höchste Macht des Unbekannten, die bleibt, nachdem alles auf die linke Seite verschoben und ähnliche Terme kombiniert wurde. $2x^2+3x\ge 2x^2+5$ enthält zum Beispiel zwei gleich quadratische Terme. $2x^2$ von beiden Seiten subtrahieren lässt $3x\ge5$, die die einzige Grenze $\dfrac53$ hat. Wenn die linearen Terme, d. h. die Terme des ersten Grades, auch gleich wären, würde ein Vergleich zwischen Zahlen bleiben, was auf dem gesamten Gebiet (wie $0\ge-1$) oder unmöglich (wie $0\ge5$) zutreffen würde. Die anfängliche Reduktion entscheidet, ob man nach zwei Wurzeln sucht oder einen Vergleich von geringerem Grad löst.
:::

## Brüche und ausgeschlossene Punkte

::::teorema{#fratte titolo="Vorzeichen des Quotienten in seiner Definitionsmenge"}
Eine **Fruchtgleichung** enthält die Unbekannte am Nenner. Für einen Quotient $\dfrac{P(x)}{Q(x)}$, also einen Bruch zwischen zwei Ausdrücken, benötigt man zuerst $Q(x)\ne0$, weil man sich nicht durch Null teilen kann. Der Quotient ist positiv, wenn Zähler und Nenner dasselbe Zeichen und Negativ haben, wenn sie entgegengesetzte Vorzeichen haben, wie bei $\dfrac{-6}{-2}=3$ und $\dfrac{6}{-2}=-3$. Der Quotient entspricht nur Null an den Nullstellen des Zählers, der zur Domäne gehört.

:::dimostrazione
Auf der Domäne $Q(x)\ne0$ ist $Q(x)^2$ also das Quadrat einer nichtzero-Zahl und ist streng positiv. Die Vervielfachung beider Seiten des Vergleichs mit Null durch eine positive Zahl hält die Richtung. Da $\dfrac{P(x)}{Q(x)}\cdot Q(x)^2=P(x)\,Q(x)$ wird $\dfrac{P(x)}{Q(x)}$ mit Null verglichen, $P(x)Q(x)$ mit Null. Das Produkt zeigt, wie sich die Zeichen kombinieren. Selbst wenn das Produkt direkt verwendet wird, ist die Bedingung $Q(x)\ne0$ noch notwendig, da das Produkt selbst dort definiert wird, wo der Bruch nicht vorhanden ist.
:::
::::

:::esempio{titolo="Nullstelle und Nennernullstelle unterscheiden"}
Für $\dfrac{x+2}{x-1}\le0$ die **kritischen Punkte**, d.h. die Werte, bei denen der Zähler oder der Nenner Null ist, sind $-2$ und $1$. Bei $-2$ ist der Quotient gleich Null; bei $1$ ist der Quotient nicht definiert. Der erste ist ein Kandidat für die Aufnahme, weil der Vergleich die Gleichheit erlaubt. Das zweite ist ausgeschlossen, unabhängig vom Vergleichssymbol. Die Tabelle gibt das Zeichen für jeden Faktor in den drei Intervallen.

| Bereich | $(-\infty,-2)$ | $(-2,1)$ | $(1,+\infty)$ |
| --- | --- | --- | --- |
| Nummerierung | $-$ | $+$ | $+$ |
| Name | $-$ | $-$ | $+$ |
| Bericht | $+$ | $-$ | $+$ |

Der Quotient ist nur negativ auf $(-2,1)$; man fügt hinzu $-2$, wo er Null gleicht. Man erhält $[-2,1)$. Das Vorzeichen des Quotients ändert sich bei $1$, aber der Graph hat keinen Punkt mit dieser horizontalen Koordinaten. In der Abbildung sind die gestrichelten Geraden $x=1$ und $y=1$ **asymptotes**, das heißt Geraden, die die Kurve nähert, ohne sie zu berühren. Ein Prüfwert im Bereich von $0$, für den das Verhältnis $\dfrac{2}{-1}=-2$ beträgt.

::grafico{f="(x+2)/(x-1)" asintoti="x=1;y=1" xmin=-5 xmax=5 ymin=-7 ymax=7 punti="-2,0,pieno" titolo="Der Quotient ist zwischen einschließlich $-2$ und ausschließlich $1$ nichtpositiv"}
:::

:::attenzione{#buco titolo="Die ursprüngliche Definitionsmenge bleibt beim Vereinfachen erhalten"}
Im Bruch $\dfrac{(x-1)(x+3)}{x-1}$ wird der Wert $x=1$ ausgeschlossen. An den erlaubten Punkten ist der Faktor $x-1$ ungleich Null, so dass er zwischen Zähler und Nenner absagt und $x+3$ bleibt. Der Vergleich mit Null, mit dem Symbol $\ge$, ergibt $x\ge-3$ und $x\ne1$. Die Lösung ist $[-3,1)\cup(1,+\infty)$. Bei $1$ hätte die vereinfachte Linie eine vertikale Koordinatenlinie $4$, aber der Wert des Bruchs bleibt undefiniert; die Figur markiert sie mit einem offenen Punkt.

::grafico{f="x+3" xmin=-4.6 xmax=3.1 ymin=-1.75 ymax=6.6 punti="-3,0,pieno;1,4,vuoto" titolo="Der offene Punkt bei $(1,4)$ markiert den auch nach dem Kürzen ausgeschlossenen Wert"}

Wenn der ursprüngliche Vergleich eine nicht Null rechte Seite hat, bewegt man alles nach links und verwendet einen gemeinsamen Nenner. Zum Beispiel mit $x\ne1$,
$$
\frac{2}{x-1}\le1
\quad\Longleftrightarrow\quad
\frac{2}{x-1}-\frac{x-1}{x-1}\le0
\quad\Longleftrightarrow\quad
\frac{3-x}{x-1}\le0.
$$
Das Symbol $\Longleftrightarrow$ zeigt an, dass die beiden Ungleichungen die gleichen Lösungen haben. Der Zähler $3-x$ ist für $x<3$ positiv, der Nenner für $x>1$ positiv.

- Für $x<1$ ist der Quotient negativ.
- Für $1<x<3$ ist es positiv.
- Für $x>3$ ist es negativ.

Die Zeichenanalyse ergibt daher $(-\infty,1)\cup[3,+\infty)$. Bei $3$ ist der ursprüngliche Quotient $\dfrac22=1$, wie der nicht-strenge Vergleich erfordert.
:::

:::esempio{titolo="Positiver Nenner mit einem ausgeschlossenen Punkt"}
In der Ungleichung $\dfrac{x+1}{(x-2)^2}\ge0$ ist die Domäne $x\ne2$. Der Nenner ist das Quadrat einer nicht Nullzahl, also ist es für jeden erlaubten $x$ absolut positiv. Beide Seiten werden dann mit diesem Nenner multipliziert, was $x+1\ge0$ mit der Richtung gibt, die gehalten wird. Die Bedingung gibt $x\ge-1$, von dem $2$ entfernt wird. Das Ergebnis ist $[-1,2)\cup(2,+\infty)$. Der quadratische Faktor im Nenner hat das gleiche Vorzeichen auf beiden Seiten seiner Null. Der Punkt $2$ trennt noch zwei Intervalle, da der Bruch dort nicht definiert ist.
:::

## Produkte und Vielfachheiten

:::teorema{#prodotti titolo="Gerader oder ungerader Exponent entscheidet über den Vorzeichenwechsel"}
Die **Vielfachheit** einer Wurzel $r$ ist die Anzahl der Male, die der Faktor $x-r$ in der Faktorisierung aufscheint. In $(x-1)^2(x+2)$ hat die Wurzel $1$ Vielfachheit $2$ und die Wurzel $-2$ Vielfachheit $1$.

Wenn der Faktor $x-r$ genau $m$ Mal erscheint, wird das Polynom $(x-r)^mG(x)$ mit $G(r)\ne0$ geschrieben. Der Wert $G(r)$ ist ungleich Null und durch Stetigkeit des Polynoms bleibt das Vorzeichen $G$ bei $r$ gleich, d.h. die Werte $G$ bei den Punkten nahe $r$ sind nahe $G(r)$ und haben daher sein Zeichen. Wenn $m$ seltsam ist, haben $x-r$ und $(x-r)^m$ das gleiche Vorzeichen, wie bei $(-2)^3=-8$. Wenn $m$ gleich ist, ist $(x-r)^m$ auf beiden Seiten von $r$ positiv, wie bei $(-2)^2=4$ und $2^2=4$. Eine Wurzel ungerader Vielfachheit verändert somit das Vorzeichen des Polynoms, eine der gleichen Vielfachheit. Aus diesem Grund teilt eine Wurzel aus sogar Vielfachheit die Lösungsmenge eines strengen Vergleichs, während das Zeichen unverändert bleibt.
:::

:::esempio{titolo="Einfache und doppelte Nullstelle im selben Produkt"}
In $(x-1)^2(x+2)>0$ ist der Quadratfaktor für $x\ne1$ positiv. Das Zeichen hängt daher von $x+2$ ab, was für $x>-2$ positiv ist. An den Punkten rechts von $-2$ ist das Produkt positiv, außer bei $1$, wo es Null ist. Die Lösung ist $(-2,1)\cup(1,+\infty)$. Mit dem Vergleich $\ge0$ wären auch die beiden Nullstellen erlaubt und das Ergebnis wäre $[-2,+\infty)$.
:::

## Systeme und Schnittmengen

:::definizione{#sistemi titolo="Jeder Wert muss alle Bedingungen erfüllen"}
Ein **Differenzsystem** ist eine Kombination von Unfixierungen, die gleichzeitig wahr sein müssen; es wird mit der Risse geschrieben. Seine Lösungen sind die gemeinsamen Lösungen, das heißt die Kreuzung der Lösungsmengen. Ein Endpunkt wird nur dann berücksichtigt, wenn er jede Ungleichung des Systems erfüllt. Zum Beispiel
$$
\begin{cases}
x>1\\
x\le4
\end{cases}
$$
hat Lösungsset $(1,+\infty)\cap(-\infty,4]=(1,4]$. Für alternative Bedingungen, verbunden mit "oder", wird die Gewerkschaft stattdessen verwendet, weil es ausreicht, mindestens einem der Mengen zu gehören.
:::

:::esempio{titolo="Ein Intervall und ein isolierter Punkt"}
Wir lösen das System
$$
\begin{cases}
x^2-4x+3\ge0\\
0\le x\le3
\end{cases}
$$
Da der Quadratisch $(x-1)(x-3)$ entspricht, ist der erste Satz $(-\infty,1]\cup[3,+\infty)$. Die Intersektion mit $[0,3]$ ergibt $[0,1]$ und der einzige Punkt $3$, d. h. $S=[0,1]\cup\{3\}$. Der Wert $3$ erfüllt beide Bedingungen mit Gleichheit und ist enthalten. In der Abbildung zeigt die erste Zeile die Lösungsmenge der Ungleichung, die zweite die Bedingung $[0,3]$ und die dritte deren Schnittpunkt.

::grafico{assi=0 xmin=-1.8 xmax=4.9 ymin=-0.25 ymax=3.28 vettori="-1.47,2.66,4.53,2.66;-1.47,1.64,4.53,1.64;-1.47,0.59,4.53,0.59" area="2.74;2.58;-1.4;1|2.74;2.58;3;4.38|1.72;1.56;0;3|0.67;0.51;0;1" punti="1,2.66,pieno;3,2.66,pieno;0,1.64,pieno;3,1.64,pieno;0,0.59,pieno;1,0.59,pieno;3,0.59,pieno" etichette="0,0.15,0;1,0.15,1;3,0.15,3" titolo="Für das System bleiben das Intervall $[0,1]$ und der isolierte Punkt $3$"}
:::

:::esempio{titolo="Eine Bruchungleichung mit einer linearen Bedingung kombinieren"}
Die beiden Bedingungen $\dfrac{x-1}{x+1}>0$ und $x\le0$ müssen gemeinsam gelöst werden. Die erste gibt $(-\infty,-1)\cup(1,+\infty)$, weil Zähler und Nenner sind beide negativ vor $-1$ und beide positiv nach $1$; zwischen $-1$ und $1$ haben sie entgegengesetzte Vorzeichen. Durchsickern mit $(-\infty,0]$ Blättern nur $(-\infty,-1)$. Der Endpunkt $-1$ bleibt ausgeschlossen, da die neue Bedingung nur den Wert $x$ betrifft und der Bruch an diesem Punkt noch nicht existiert. Zero erfüllt auch die Bedingung $x\le0$, aber der Quotient bei Null entspricht $\dfrac{-1}{1}=-1$, so dass Null nicht die erste Bedingung erfüllt.
:::

## Quadratwurzeln und Aufgabenbedingungen

:::osservazione{#domini titolo="Die Definitionsbedingungen gleichzeitig erfüllen"}
Der **radicand** ist der Ausdruck unter dem Wurzelzeichen. In den reellen Zahlen existiert die Quadratwurzel einer negativen Zahl nicht, da kein Quadrat negativ ist. Daher erfordert die Quadratwurzel $\sqrt{A(x)}$ $A(x)\ge0$. Wenn die Wurzel der ganze Nenner oder einer ihrer Faktoren ist, ist der Nenner nur ungleich Null, wenn die Wurzel auch nicht Null ist, so ist $A(x)>0$ erforderlich. So ist $\sqrt{x^2-4}$ auch bei den Nullstellen $-2$ und $2$ des Radikand definiert. Für $\dfrac{1}{\sqrt{x^2-4}}$ sind diese beiden Werte ausgeschlossen, und das Ergebnis ist $(-\infty,-2)\cup(2,+\infty)$.

Wenn die Wurzel ein **term** des Nenners ist, also einer der Addends einer Summe, überprüft man den Wert der gesamten Summe. Für $\dfrac{1}{\sqrt{x}+1}$ reicht die Bedingung $x\ge0$, denn auf dem Gebiet der Wurzel $\sqrt x\ge0$ und so ist der Nenner immer mindestens einer. Der Wert $x=0$ ist erlaubt und der Bruch entspricht $1$.

Für $\dfrac{\sqrt{(x-1)(4-x)}}{x-2}$ erlaubt der nichtnegative Radikand $[1,4]$, weil das Produkt $(x-1)(4-x)$ $-(x-1)(x-4)$ entspricht und daher nichtnegativ zwischen den Wurzeln $1$ und $4$ ist. Der Nenner ohne $2$. Daher ist die Domäne $D=[1,2)\cup(2,4]$. Bei $1$ und bei $4$ ist die Wurzel im Zähler gleich Null und der Nenner bleibt ungleich Null. In der Abbildung sind die gefüllten Punkte $1$ und $4$ enthalten, und der offene Punkt $2$ ist ausgeschlossen.

::grafico{assi=0 xmin=-0.5 xmax=5.5 ymin=-0.85 ymax=0.9 vettori="-0.15,0,5.18,0" area="0.075;-0.075;1;2|0.075;-0.075;2;4" punti="1,0,pieno;2,0,vuoto;4,0,pieno" etichette="1,-0.35,1;2,-0.35,2;4,-0.35,4;5.01,-0.35,x" titolo="Die Nullstellen des Radikanden an den Rändern sind zulässig. Der Nenner schließt den inneren Punkt $2$ aus"}
:::

:::esempio{titolo="Betrag und Definitionsbedingung"}
Der **Betrag** $|a|$ einer Zahl ist die Zahl selbst, wenn $a\ge0$ und ihr Gegenteil, wenn $a<0$: $|3|=3$ und $|-3|=3$. Die Wurzel $\sqrt{(x-1)^2}$ ist für jede reelle Zahl definiert und entspricht $|x-1|$, weil sie die nichtnegative Menge zurückgibt, deren Quadrat der Radikand ist. Zum Beispiel mit $x=-2$ ist es $\sqrt{(-3)^2}=\sqrt9=3=|-3|$. Im Bruch $\dfrac{\sqrt{(x-1)^2}}{x-1}$ muss jedoch $1$ ausgeschlossen werden. Für $x>1$ entspricht der Zähler $x-1$, also der Quotient $1$. Für $x<1$ entspricht der Zähler $1-x$, also der Quotient $-1$. Der Punkt, an dem sich die beiden Formeln ändern, ist genau der ausgeschlossene.
:::

:::esempio{titolo="Algebraische Grenze und positive Länge"}
Ein Rechteck hat Seiten $x$ und $x+3$ Meter und Fläche auf maximal $40\,\mathrm{m}^2$. Man braucht $x>0$, weil $x$ eine Länge und $x(x+3)\le40$ ist. Alles nach links zu bewegen gibt $x^2+3x-40\le0$. Zwei Nummern mit Produkt $-40$ und Summe $3$ sind $8$ und $-5$, also $x^2+3x-40=(x+8)(x-5)$. Der Quadratisch hat $a=1>0$ und ist zwischen seinen Wurzeln nicht positiv, mit Lösungsmenge $[-8,5]$. Durchsickern mit $x>0$ Blättern $(0,5]$. Fünf Meter sind erlaubt, weil die Fläche $5\cdot8=40\,\mathrm{m}^2$ ist. Wenn die kürzere Seite eine ganze Anzahl von Metern sein muss, sind nur die Längen von eins bis fünf möglich.
:::

## Eine Parabelschar mit Parameter

:::esempio{#parametri titolo="Vor der Nullstellenberechnung den Höchstwert prüfen"}
Ein **Parameter** ist ein Buchstabe hier $k$, der eine bestimmte, aber nicht angegebene Zahl anzeigt; die Lösung wird für jeden möglichen Wert von $k$ geschrieben. Betrachten wir $k-(x-1)^2\ge0$, mit $k$ eine feste reelle Zahl. Für jeden $x$ ist das Quadrat nicht negativ, so dass der größte Wert der linken Seite $k$ ist, erreicht bei $x=1$. Der höchste Punkt der Parabel, $(1,k)$, ist der **Scheitelpunkt**.

- Für $k<0$ erfüllt nicht einmal das Maximum den Vergleich und das Lösungsset ist leer.
- Für $k=0$ ist der einzige zulässige Wert $x=1$, der das Quadrat Null macht.
- Für $k>0$ gibt die Bedingung $(x-1)^2\le k$ $-\sqrt k\le x-1\le\sqrt k$ an, das heißt $[1-\sqrt{k},1+\sqrt{k}]$.

Im letzten Fall sind beide Endpunkte enthalten. Mit $k=1$ erhält man zum Beispiel $[0,2]$. Wird das Symbol $>$ verwendet, sind diese beiden Punkte ausgeschlossen und mit $k=0$ bleibt keine Lösung übrig. Der Parameter trennt daher drei Konfigurationen, und das Symbol bestimmt, wie die Schnittpunkte mit der Achse gelesen werden. In der Abbildung entsprechen die drei Parabel $k=-1$, $k=0$ und $k=1$.

::grafico{f="-1-(x-1)^2;-(x-1)^2;1-(x-1)^2" xmin=-1.34 xmax=3.34 ymin=-4.8 ymax=1.55 nomi="x,y" legenda="k=-1;k=0;k=1" punti="1,-1,pieno;1,0,pieno;1,1,pieno;0,0,pieno;2,0,pieno" titolo="Der Scheitel steigt mit $k$. Die drei Parabeln haben keinen, einen bzw. zwei Punkte auf der Achse"}
:::

:::esempio{titolo="Wann das Trinom für einen Parameter stets nichtnegativ ist"}
Wir suchen nach den Werten von $k$, für die $(k-1)x^2-2x+1\ge0$ für jede reelle Zahl gilt. Bei $x=1$ ergibt die linke Seite $(k-1)-2+1=k-2$. Wenn $k<2$ dieser Wert negativ ist, so ist die Bedingung $k\ge2$ **notwendig**: ohne ihn hält die Ungleichung nicht für jede reelle Zahl. Unter dieser Bedingung kann der Quadratisch als
$$
(k-1)x^2-2x+1=(x^2-2x+1)+(k-2)x^2=(x-1)^2+(k-2)x^2.
$$
Beide Terme sind für jeden $x$ nicht negativ, daher ist die Bedingung auch **ausreichend**: Es reicht, um zu gewährleisten, dass die Ungleichung für jede reelle Zahl gilt. Für $k=2$ bleibt ein Quadrat, das bei $1$ Null ist. Für $k=1$ ist der quadratische Koeffizient Null und das Ergebnis ist die lineare Ungleichung $-2x+1\ge0$, die nur für $x\le\dfrac12$ gilt.
:::
