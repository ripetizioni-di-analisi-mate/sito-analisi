---
titolo: "Funktionen, Definitionsbereiche und Transformationen von Graphen"
sommario: "Vom Definitionsbereich und dem Ablesen des Graphen zu Verkettungen, Umkehrfunktionen und Transformationen."
---

## Von den Angaben zum Funktionswert

:::definizione{#valori titolo="Definitionsmenge, Zielmenge und Bilder"}
Eine **Funktion** $f\colon A\to B$ ordnet jedem Element $x$ aus $A$ genau ein Element $f(x)$ aus $B$ zu. Die Menge $A$ ist die *Definitionsmenge*. Sie enthält alle zulässigen Eingabewerte. Die Menge $B$ ist die *Zielmenge*. Aus ihr stammen die Funktionswerte. Der Wert $f(x)$ heißt **Bild** von $x$. Die Menge aller Bilder wird mit $f(A)$ bezeichnet und ist eine Teilmenge von $B$.
:::

:::esempio{titolo="Eine Tabelle in zwei Richtungen lesen"}
$A=\{-2,0,2\}$ und $B=\{0,1,4,9\}$. Die folgende Tabelle beschreibt die Funktion $f(x)=x^2$ auf $A$.

| $x$ | $-2$ | $0$ | $2$ |
|---|---|---|---|
| $f(x)$ | $4$ | $0$ | $4$ |

Das Bild von $-2$ ist $4$ weil $(-2)^2=4$. Um die *Vorbilder* von $4$ zu finden, starten Sie in der zweiten Reihe. Der Wert $4$ tritt unter zwei Eingängen auf, so dass die Gleichung $f(x)=4$ zwei Lösungen in $A$ hat. Die einzigen Ausgänge in der Tabelle sind $0$ und $4$, also $f(A)=\{0,4\}$. Die Zahlen $1$ und $9$ gehören zur Codomain, liegen aber außerhalb des Bereichs.
:::

:::esempio{titolo="Eine negative Zahl ersetzen"}
$f(x)=x^2-3x+1$ bei $x=-2$ zu bewerten, jedes $x$ durch $-2$ ersetzen. Man erhält
$$
\begin{aligned}
f(-2)&=(-2)^2-3(-2)+1\\[4pt]
&=4+6+1\\[4pt]
&=11 .
\end{aligned}
$$
Das Quadrat gilt für die gesamte Zahl. Der Faktor $-3$ vervielfacht auch die gesamte Zahl, so dass der lineare Term $+6$ beiträgt. Auf der Grafik erscheint das Ergebnis unter Punkt $(-2,11)$.
:::

:::definizione{#grafico titolo="Abbildungen und vertikale Geraden"}
Die **graph** einer realen Funktion einer realen Variable ist der Satz von Paaren $(x,f(x))$ mit $x\in A$. Bei einer festen horizontalen Koordinaten $u$ trifft die vertikale Gerade $x=u$ genau einmal auf den Graphen, wenn $u$ zur Domäne gehört. Wenn eine vertikale Gerade an zwei Punkten auf eine Kurve trifft, hat ein Eingang zwei Ausgänge, so dass die Kurve nur eine Beziehung beschreiben kann.
:::

:::esempio{titolo="Eine Abszisse mit zwei bestellten"}
Im Umfang von $x^2+y^2=4$, indem man $x=0$ setzt, erhält man $y^2=4$. Die vertikale Gerade $x=0$ trifft somit auf den Kreis bei $(0,2)$ und $(0,-2)$. Wenn die Beziehung auf $y\geq 0$ beschränkt ist, hat jeder $x\in[-2,2]$ nur eine vertikale Koordinaten, $y=\sqrt{4-x^2}$. Der obere Halbkreis ist daher der Graph einer Funktion.
:::

:::esempio{titolo="Das Diagramm einer Funktion für einzelne Teile"}
Sowohl $f(x)=x+2$ für $-2\leq x<0$ und $f(x)=1-x$ für $0\leq x\leq2$. Die Domäne ist $[-2,2]$, weil die beiden Intervalle decken jeden Punkt von $-2$ bis $2$. Die zweite Bedingung enthält $x=0$, also $f(0)=1$. Das erste Stück, das nur für $x<0$ gilt, nähert sich dem Punkt $(0,2)$. $(0,2)$ ist auf dem Graphen mit einem offenen Kreis und $(0,1)$ mit einem gefüllten Punkt markiert. Die vertikale Gerade $x=0$ trifft somit genau einmal auf den Graphen.

Um die Vorbilder von $1$ zu finden, lösen Sie eine Gleichung für jedes Stück. Die erste gibt $x+2=1$, oder $x=-1$, die in $[-2,0)$ liegt. Die zweite ergibt $1-x=1$, oder $x=0$, die $[0,2]$ liegt. Die Menge der Vorbilder ist daher $\{-1,0\}$.

::grafico{curve="t,t+2,-2,0;t,1-t,0,2" legenda="y=x+2;y=1-x" xmin=-3 xmax=3 ymin=-2 ymax=3 punti="-2,0;0,2,vuoto;0,1;2,-1;-1,1" segmenti="-2,1,2,1" titolo="An der Stelle $0$ gilt der Funktionsterm für das Teilintervall, das diesen Randpunkt enthält."}

:::

:::esempio{titolo="Kurven, Domain und Lese einer vertikalen"}
Die Relation $x^2+y^2=4$ gibt die vertikalen Koordinaten, die die Gleichung an jedem Eingang erfüllen. Bei $x=1$ erhalten wir $y^2=3$, so dass die Gerade $x=1$ an zwei Punkten auf die Kurve trifft. Das gestrichelte Strecke unterstreicht, dass die Eingänge übereinstimmen und die Ausgänge sich unterscheiden. Wenn wir nur die Halbebene $y\geq0$ behalten, behält der gleiche Eingang nur den Wert $\sqrt3$. Bei Eingang $2$ fallen die beiden Kandidaten jedoch mit $y=0$ zusammen, so dass der Randpunkt auch zum oberen Halbkreis gehört. Auf der rechten Seite von $2$ trifft die vertikale nicht einmal den Kreis, weil die Gleichung ein negatives Quadrat erfordern würde. Diese Lesart gibt den richtigen Endpunkt der Domäne der Funktion an.

::grafico{curve="2*cos(t),2*sin(t),0,6.28318530718" legenda="x^2+y^2=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 segmenti="1,-1.732051,1,1.732051" punti="1,1.732051,pieno,A;1,-1.732051,pieno,B;2,0" titolo="Auf der Senkrechten $x=1$ liegen beide Kreispunkte mit ihren unterschiedlichen Ordinaten."}

:::

:::osservazione{titolo="Eine Einschränkung behält einen Graphen"}
Bei $f$ auf $A$, die Beschränkung von $f$ auf eine Teilmenge $S\subseteq A$ verwendet die gleiche Regel an jedem Punkt von $S$ und erlaubt nur die Eingänge in $S$. So hat $x\mapsto x^2$ auf $[0,2]$ zum Beispiel die gleiche Ausgabe wie der vollständige Graph, wo immer beide definiert sind. Die Ausgabe $9$ wird auf dem vollen Graphen erreicht und fehlt an der eingeschränkten. Der Output $1$ bleibt im Bereich, obwohl er eines seiner beiden Vorbilder verliert. Die Beschränkung der Domäne kann somit den Bereich und die Anzahl der Lösungen auf eine Gleichung $f(x)=c$ verändern.
:::

## Reelle Definitionsmenge einer Formel

:::teorema{#dominio titolo="Bedingungen für die Definitionsmenge"}
Um den größten realen Bereich einer Formel zu finden, muss jede Operation in der Formel definiert werden. Ein Nenner muss von Null abweichen, ein gleich bleibender Index muss größer oder gleich Null sein und das Argument eines Logarithmus muss absolut positiv sein. Wenn mehrere Bedingungen gelten, ist die Domäne der **Intersektion** ihrer Lösungsmengen.

Eine Domain, die von dem Verkündiger zugeteilt wird, kann kleiner sein. $s\mapsto 3s+2$ kann beispielsweise bei jeder realen $s$ ausgewertet werden, aber wenn $s$ die Anzahl der Tage seit Beginn einer Studie zählt, können die zulässigen Werte nur die Ganzzahl von $0$ bis $7$ sein.
:::

:::esempio{titolo="Zähler-Radiz"}
Für $f(x)=\dfrac{\sqrt{x-1}}{x-3}$ muss der Radikand nicht negativ sein und der Nenner nicht Null sein. Beide Anforderungen müssen gleichzeitig eingehalten werden.
$$
\begin{cases}
x-1\geq 0\\
x-3\neq 0
\end{cases}
\qquad\Longrightarrow\qquad
D_f=[1,3)\cup(3,+\infty).
$$
Bei $x=1$ ist der Zähler Null und der Nenner $-2$, also gehört $1$ zur Domäne. Der Punkt $3$ liegt in dem Intervall, das die Quadratwurzel erlaubt, aber er ist ausgeschlossen, weil er den Nenner Null macht.
:::

:::esempio{titolo="Wurzel im Nenner"}
Für $g(x)=\dfrac{1}{\sqrt{5-x}}$ muss die Quadratwurzel existieren und einen Wert von nicht Null haben. Die Quadratwurzel einer nichtnegativen Zahl ist nur Null, wenn die Zahl Null ist, so dass die beiden Bedingungen $5-x>0$ entsprechen. Das ergibt $D_g=(-\infty,5)$.

Für $h(x)=\sqrt{\dfrac{x-2}{x+1}}$ ist der gesamte Quotient unter der Quadratwurzel. Es ist für $x\neq-1$ definiert und ist nicht negativ, wenn $x-2$ und $x+1$ das gleiche Vorzeichen haben oder der Zähler Null ist. Daher gilt $D_h=(-\infty,-1)\cup[2,+\infty)$.
:::

:::attenzione{titolo="Vereinfachung kann einen Punkt ausschliesslich verbergen"}
Für $x\neq 2$ ist es $\dfrac{x^2-4}{x-2}=x+2$ wert. In der ursprünglichen Formel macht $2$ den Nenner Null, so bleibt er nach Vereinfachung ausgeschlossen. Die Formel $x+2$ gibt die Werte an den Punkten in der Domäne an und kann verwendet werden, um den Graphen zu zeichnen. Der Punkt $(2,4)$ muss offen gelassen werden.

::grafico{f="x+2" xmin=-4 xmax=5 ymin=-3 ymax=8 punti="2,4,vuoto" titolo="Der Punkt $(2,4)$ gehört nicht zum Graphen des Bruchterms."}

:::

:::esempio{titolo="Wurzeln in derselben Summe"}
Sowohl $f(x)=\sqrt{x+2}+\sqrt{4-x}$. Beide Quadratwurzeln müssen existieren, also $x+2\geq0$ und $4-x\geq0$. Die erste Bedingung gibt $x\geq-2$ und die zweite gibt $x\leq4$. Die Domäne ist das geschlossene Intervall $[-2,4]$. Am linken Endpunkt ist die erste Quadratwurzel Null und die zweite $\sqrt6$. Die Rückseite erfolgt am rechten Endpunkt, so dass beide Enden die gleiche Ausgabe haben. Der Fall einer Wurzel zum Nenner würde stattdessen eine enge Bindung in seinem Extrem geben. So wäre beispielsweise für $\dfrac{\sqrt{x+2}}{\sqrt{4-x}}$ der Punkt $4$ ausgeschlossen, während $-2$ im Bereich verbleiben würde.
:::

:::esempio{titolo="Wurzel eines Bruchs und Grenztests"}
Für $h(x)=\sqrt{\dfrac{x-2}{x+1}}$ sind die Intervalle durch $-1$ und $2$ begrenzt. Im mittleren Stück, zum Beispiel bei $x=0$, ist der Quotient $-2$, also ist kein Punkt in diesem Stück erlaubt. Links, bei $x=-2$ ist der Quotient $4$, rechts, bei $x=3$ $\dfrac14$. Jeder Faktor behält sein Zeichen innerhalb jedes Intervalls, so dass die beiden positiven Ergebnisse identifizieren beide Zweige. Die Grenze $2$ ist enthalten, weil der Quotient Null ist. Die Grenze $-1$ ist ausgeschlossen, da der Nenner Null ist.

::grafico{f="sqrt((x-2)/(x+1))" legenda="y=\sqrt{\dfrac{x-2}{x+1}}" xmin=-5 xmax=5 ymin=-1 ymax=5 punti="-2,2;2,0;3,0.5" asintoti="x=-1" titolo="Der Graph der Wurzelfunktion verläuft in beiden Intervallen des Definitionsbereichs und schließt die Abszisse $2$ ein."}

:::

## Nullstellen, Schnittpunkte und Vorzeichen

:::definizione{#zeri titolo="Schnitte mit Achsen"}
Ein **zero** von $f$ ist eine $x$ Nummer der Domain, für die $f(x)=0$. Das Diagramm entspricht der $x$-Achse bei der entsprechenden Punkt $(x,0)$. Wenn $0\in D_f$, sein $y$-Intercept ist $(0,f(0))$. Um das **Zeichen** zu studieren, finden Sie die Eingänge mit $f(x)>0$, $f(x)=0$ oder $f(x)<0$. Diese entsprechen auf dem Diagramm den Punkten oben, auf oder unterhalb der horizontalen Achse.
:::

:::esempio{titolo="Zeichen einer rationalen Funktion"}
Betrachten Sie $f(x)=\dfrac{x-2}{x+1}$. Der Nenner ist Null bei $-1$, also $D_f=\mathbb R\setminus\{-1\}$. Der Zähler ist bei $2$ Null, der zur Domäne gehört. $2$ ist also eine Null. $x=0$ zu ersetzen gibt $f(0)=-2$ an, also sind die Abschnitte $(2,0)$ und $(0,-2)$.

| Bereich | $x-2$ | $x+1$ | $f(x)$ |
|---|---|---|---|
| $(-\infty,-1)$ | $-$ | $-$ | $+$ |
| $(-1,2)$ | $-$ | $+$ | $-$ |
| $(2,+\infty)$ | $+$ | $+$ | $+$ |

Der Quotient ist positiv, wo der Zähler und Nenner das gleiche Vorzeichen haben. Für $f(x)\geq 0$ sind auch $2$ enthalten, wobei der Quotient gleich Null ist. Der Punkt $-1$ bleibt ausgeschlossen. Die Lösungsmenge ist $(-\infty,-1)\cup[2,+\infty)$.

::grafico{f="(x-2)/(x+1)" xmin=-6 xmax=6 ymin=-6 ymax=6 punti="2,0;0,-2" asintoti="x=-1" titolo="Der Quotient ist zwischen der ausgeschlossenen Abszisse und der Nullstelle negativ."}

:::

:::osservazione{titolo="Die Grafik kann die Achse berühren"}
Für $f(x)=(x-2)^2$ ist die einzige Lösung von $f(x)=0$ $2$. Das Quadrat ist für jeden $x\neq 2$ positiv, so dass der Graph die horizontale Achse bei $(2,0)$ erreicht und auf beiden Seiten dieses Punktes über ihm bleibt. Durch eine Null geht, wechselt das Vorzeichen nur, wenn die Werte auf beiden Seiten entgegengesetzte Vorzeichen haben.
:::

:::esempio{titolo="Eine Null, bei der das Zeichen gleich bleibt"}
Für $h(x)=(x-1)^2(x+2)$ verschwindet der quadratische Faktor nur bei $1$ und ist bei jedem anderen Eingang positiv. Der lineare Faktor verschwindet bei $-2$ und ändert sich dort. Daraus folgt, dass $h$ negativ auf $(-\infty,-2)$ und positiv auf $(-2,1)\cup(1,+\infty)$ ist. Die Eingänge $-2$ und $1$ sind beide Nullen, aber sie haben unterschiedliche Effekte. Bei $-2$ kreuzt der Graph die Achse, bei $1$ bleibt er über ihr und berührt die Achse bei $(1,0)$. Unter der Bedingung $h(x)\geq0$ sind die positiven Stücke durch $1$ verbunden und $-2$ ist ebenfalls enthalten.

::grafico{f="(x-1)^2*(x+2)" xmin=-3 xmax=3 ymin=-7 ymax=7 punti="-2,0,pieno,A;1,0,pieno,B" titolo="Der Graph schneidet die Achse bei $A$ und berührt sie bei $B$."}

:::

## Achsensymmetrie und Punktsymmetrie zum Ursprung

:::definizione{#simmetrie titolo="Gerade und ungerade Funktionen"}
Eine $D$-Einheit ist symmetrisch gegenüber $0$, wenn sie mit jeder $x$ auch $-x$ enthält. Auf einer symmetrischen Domäne ist eine Funktion **gerade**, wenn $f(-x)=f(x)$ für jeden $x\in D$. Der Punkt $(-x,f(x))$ ist die Spiegelung von $(x,f(x))$ über die $y$-Achse.

Eine Funktion ist **ungleich** wenn $f(-x)=-f(x)$ für jeden $x\in D$. Der Punkt $(-x,-f(x))$ ist die Spiegelung von $(x,f(x))$ durch den Ursprung. Wenn $0$ zur Domäne einer ungeraden Funktion gehört, dann $f(0)=-f(0)$, also $f(0)=0$.
:::

:::esempio{titolo="Die Summe verändert die Symmetrie"}
Für $f(x)=x^3-x$ auf $\mathbb R$ haben wir
$$
\begin{aligned}
f(-x)&=(-x)^3-(-x)\\[4pt]
&=-x^3+x\\[4pt]
&=-(x^3-x).
\end{aligned}
$$
Die Funktion ist daher seltsam. Für $g(x)=x^3-x+2$ sind die Werte $g(1)=2$, $g(-1)=2$, $g(2)=8$ und $g(-2)=-4$. Das erste Paar schließt Fremdheit aus und das zweite schließt Gleichheit aus. Ein Paar gleicher Werte, wie das Paar bei $\pm 1$, ist nicht ausreichend, um zu beweisen, dass die Funktion sogar überall ist.
:::

:::attenzione{titolo="Symmetrie erfordert auch Domain"}
Sowohl $f(x)=x^2$ mit $D=[0,2]$. $1\in D$ und $-1\notin D$, also ist $D$ nicht symmetrisch um $0$. Die gegebene Funktion ist nicht gleich, obwohl die Formel $x^2$ $(-x)^2=x^2$ erfüllt, wenn auf allen von $\mathbb R$ berücksichtigt.
:::

::::teorema{#prodotto-dispari titolo="Zwei ungerade Funktionen und ihr Produkt"}
$f$ und $g$ seien auf derselben symmetrischen Domäne $D$ seltsam. Ihr Produkt $h(x)=f(x)g(x)$ ist sogar auf $D$.

:::dimostrazione
Wählen Sie $x\in D$. $-x$ liegt dann auch in $D$, so dass beide Faktoren dort ausgewertet werden können. Die Unterschiede ergeben sich aus
$$
\begin{aligned}
h(-x)&=f(-x)g(-x)\\[4pt]
&=(-f(x))(-g(x))\\[4pt]
&=f(x)g(x)=h(x).
\end{aligned}
$$
Die Gleichheit gilt für jeden $x\in D$, was die Voraussetzung für Gleichmäßigkeit ist. $f(x)=x^3$ und $g(x)=x$ sind zum Beispiel auf $\mathbb R$ seltsam, während ihr Produkt $x^4$ ist, was den gleichen Ausgang an den entgegengesetzten Eingängen gibt.
:::
::::

:::esempio{titolo="Vergleichen Sie zwei Symmetrien vom gleichen Punkt"}
Die Schaubilder $f(x)=x^2$ und $g(x)=x^3$ enthalten jeweils $P(1,1)$. Beim Eingang $-1$ erhält die erste Funktion den Ausgang und die zweite ändert ihr Zeichen. Die resultierenden Punkte sind $A(-1,1)$ bzw. $B(-1,-1)$. Die Strecken $AP$ und $BP$ geben zwei geometrische Werte. Die erste ist horizontal, mit dem Mittelpunkt auf der $y$-Achse, während die zweite hat den Ursprung als Mittelpunkt. Dies zeigt Spiegelung an die Achse bzw. Punktsymmetrie.

::grafico{f="x^2;x^3" xmin=-2 xmax=2 ymin=-3 ymax=3 uguale=1 punti="1,1,pieno,P;-1,1,pieno,A;-1,-1,pieno,B" segmenti="-1,1,1,1;-1,-1,1,1" titolo="Aus $P$ folgt bei einer geraden Funktion $A$ und bei einer ungeraden Funktion $B$."}

:::

## Zwei Funktionen verketten

:::definizione{#composizione titolo="Der Ausgang der ersten Funktion wird der Eingang der zweiten"}
In der **Zusammensetzung** $g\circ f$ evaluieren Sie zunächst $f(x)$ und verwenden diesen Wert dann als Argument von $g$. Daher gilt
$$
(g\circ f)(x)=g(f(x)),
\qquad
D_{g\circ f}=\{x\in D_f\mid f(x)\in D_g\}.
$$
Die Zugehörigkeit in $D_f$ garantiert, dass der Zwischenwert existiert. Die Zugehörigkeit von $f(x)$ in $D_g$ garantiert, dass der nächste Schritt möglich ist. Die Änderung der Reihenfolge kann sowohl die Formel als auch die Domäne ändern.
:::

:::esempio{titolo="Eine Wurzel vor und nach der Translation"}
$f(x)=x-1$ und $g(x)=\sqrt{x}$. $g\circ f$ ist der Wert $x-1$ unter der Quadratwurzel, also $x-1\geq 0$ und das Ergebnis ist $\sqrt{x-1}$ für $x\in[1,+\infty)$. In $f\circ g$, erste Bewertung $\sqrt{x}$, die $x\geq 0$ erfordert. Dann subtrahieren $1$, um $\sqrt{x}-1$ für $x\in[0,+\infty)$ zu erhalten.
:::

:::esempio{titolo="Zusammensetzung mit zweitrangiger Erkrankung"}
$f(x)=x^2-4$ und $g(t)=\sqrt{t}$. Das Argument von $g$ ist $f(x)$, also $x^2-4\geq 0$. Da $x^2\geq 4$ $|x|\geq 2$ entspricht, ergibt sich folgendes:
$$
(g\circ f)(x)=\sqrt{x^2-4},
\qquad
D_{g\circ f}=(-\infty,-2]\cup[2,+\infty).
$$
Beide Endpunkte $\pm 2$ sind erlaubt. An jedem Endpunkt gibt die innere Funktion $0$ zurück und die äußere Funktion $\sqrt{0}=0$ zurück.
:::

:::attenzione{titolo="Das äußere Quadrat erweitert die Domain nicht"}
Wenn $f(x)=\sqrt{x}$ und $g(t)=t^2$, dann $(g\circ f)(x)=(\sqrt{x})^2=x$ nur für $x\geq 0$. Bei $x=-1$ existiert der Zwischenwert $f(-1)$ nicht in den reellen Zahlen, so dass die Zusammensetzung an diesem Eingang undefiniert ist.
:::

:::esempio{titolo="Ein Punkt, der nicht in der Domäne des Komposts steht"}
$f(x)=x^2-1$ und $g(t)=\dfrac1t$. Die Zusammensetzung hat die Regel
$$
(g\circ f)(x)=\frac1{x^2-1}.
$$
Der verbotene Eingang in die äußere Funktion ist $0$. Um zu sehen, wo diese Einschränkung die Zusammensetzung beeinflusst, finden Sie, wo die innere Funktion Null gibt. Die Lösungen von $x^2-1=0$ sind $-1$ und $1$, also ist die Domäne $\mathbb R\setminus\{-1,1\}$. Der Eingang $x=0$ ist erlaubt, weil $f(0)=-1$ und $g(-1)=-1$. Dies unterscheidet den verbotenen Eingang zu $g$ von den verbotenen Eingängen der Komposition.

::grafico{f="x^2-1" xmin=-3 xmax=3 ymin=-2 ymax=6 punti="-1,0,pieno,A;1,0,pieno,B;0,-1" titolo="Die Nullstellen der inneren Funktion zeigen, wo die Verkettung undefiniert ist."}

:::

## Das Argument mithilfe der Umkehrfunktion bestimmen

:::definizione{#iniettivita titolo="Injektive Funktion"}
Eine Funktion $f\colon A\to B$ ist **injizieren**, wenn bei unterschiedlichen Eingängen unterschiedliche Bilder übereinstimmen. $f(x_1)=f(x_2)$ impliziert $x_1=x_2$. Auf dem Graphen wählt jede horizontale Gerade $y=v$ die Vorbilder von $v$. Die Injektivität entspricht daher der Bedingung, dass jede horizontale Gerade höchstens einmal dem Graphen entspricht.
:::

::::teorema{#inversa titolo="Über das eigene Bild"}
Wenn $f$ injiziert ist, kann für jeden $y\in f(A)$ $f^{-1}(y)$ als die einzige $x\in A$ definiert werden, die $f(x)=y$. Die Domäne der **inverse** ist $f(A)$ und ihr Bereich ist $A$. Die Graphen von $f$ und $f^{-1}$ werden voneinander durch Austausch der Koordinaten, eine Spiegelung an der Geraden $y=x$, gewonnen.

:::dimostrazione
Für jeden $y$ im Bereich gibt es einen $x\in A$ mit $f(x)=y$ durch die Definition des Bereichs. Die Injektivität macht diesen $x$ einzigartig, so dass die Zuordnung $y\mapsto x$ eine Funktion ist. Wenn $(x,y)$ zum Graphen von $f$ gehört, dann gehören $x=f^{-1}(y)$ und $(y,x)$ zum Graphen des Inversen.
:::
::::

:::esempio{titolo="Gegen eine ähnliche Funktion"}
Für $f(x)=2x+3$ auf $\mathbb R$, fixieren Sie einen Ausgang $y$ und lösen Sie für den entsprechenden Eingang.
$$
y=2x+3\quad\Longleftrightarrow\quad
2x=y-3\quad\Longleftrightarrow\quad x=\frac{y-3}{2}.
$$
Die Division durch $2$ ist zulässig, da sie ungleich Null ist. Jeder $y\in\mathbb R$ gibt genau einen Eingang, also $f^{-1}(y)=\dfrac{y-3}{2}$ auf $\mathbb R$. Der Check $(f\circ f^{-1})(y)=2\cdot\dfrac{y-3}{2}+3=y$ zeigt, dass die Ersatzeingabe, die wir gefunden haben, die ursprüngliche Ausgabe zurückgibt.
:::

:::esempio{titolo="Wie Sie das Wurzelzeichen wählen"}
Für $f(x)=x^2$ auf $\mathbb R$, die Werte $-2$ und $2$ geben die gleiche Potenz $4$. Auf der begrenzten Domäne $[0,+\infty)$ wird die Gleichung $x^2=y$ mit $x\geq 0$ gelöst, was $x=\sqrt y$ ergibt. Bei $(-\infty,0]$ ist die Anforderung $x\leq 0$ und die inverse ist $y\mapsto-\sqrt y$. In beiden Fällen ist die Domäne des Inversen $[0,+\infty)$, weil die beiden Einschränkungen den gleichen Bereich haben.

::grafico{curve="t,t^2,0,3;t^2,t,0,3" f="x" legenda="y=x;y=x^2,\ x\geq0;y=\sqrt{x}" xmin=-1 xmax=7 ymin=-1 ymax=7 uguale=1 punti="2,4,pieno,P;4,2,pieno,Q" titolo="Die Spiegelung an $y=x$ bildet $(2,4)$ auf $(4,2)$ ab."}

:::

## Einen Graphen verschieben und spiegeln

::::teorema{#traslazioni titolo="Horizontale und vertikale Übertragung"}
Für $g(x)=f(x-h)+k$ entspricht jeder Punkt $(u,f(u))$ auf dem Diagramm $f$ $(u+h,f(u)+k)$ auf dem Diagramm $g$. Die Domäne verschiebt sich horizontal um $h$ und der Bereich verschiebt sich vertikal um $k$.

:::dimostrazione
Für $g$, um den Wert $f(u)$ zu verwenden, muss sein inneres Argument $u$ sein. Aus Gleichung $x-h=u$ ergibt sich $x=u+h$. An dieser Stelle ist die Ordinate $g(u+h)=f(u)+k$. Dieser hält für jeden $u$ in der ursprünglichen Domäne und identifiziert jeden Punkt des neuen Graphen.
:::
::::

:::esempio{titolo="Den Scheitelpunkt und einen zweiten Punkt verschieben"}
Sowohl $f(x)=x^2$ als auch $g(x)=(x-2)^2+1$. Da $g(x)=f(x-2)+1$ steigen die horizontalen Koordinaten um $2$ und die vertikalen Koordinaten um $1$. Der Scheitelpunkt $(0,0)$ wird $(2,1)$, und $(1,1)$ wird $(3,2)$. Die Substitution bestätigt, dass $g(3)=(3-2)^2+1=2$.

::grafico{f="x^2;(x-2)^2+1" xmin=-2 xmax=5 ymin=-1 ymax=8 punti="0,0,pieno,V;2,1,pieno,V';1,1,pieno,A;3,2,pieno,A'" titolo="Zwei entsprechende Punkte werden um denselben Vektor verschoben."}

:::

:::definizione{#riflessioni titolo="Spiegelungen und vertikale Skala"}
$f(x)$ mit $-f(x)$ zu ersetzen, nimmt jeden Punkt $(u,v)$ bis $(u,-v)$, was eine Spiegelung an die $x$-Achse gibt. Ersetzen mit $f(-x)$ nimmt den Punkt $(-u,v)$, weil $-(-u)=u$. Die Spiegelung erfolgt dann an der $y$-Achse. Für $g(x)=a f(x)$, wo $a>0$ die horizontalen Koordinaten gleich bleiben und die vertikalen Koordinaten mit $a$ multipliziert werden.
:::

:::esempio{titolo="Ein Diagramm ohne explizite Formel umwandeln"}
Enthält der Graph $f$ $P(3,-2)$, so ist der entsprechende Punkt auf $g(x)=-2f(x+1)+4$ zu finden. Um den Eingang $3$ wieder zu gewinnen, lösen Sie $x+1=3$, also ist die neue horizontale Koordinaten $2$. Die vertikale Koordinate ist $-2(-2)+4=8$, also der Punkt $(2,8)$. Die Transformation erfordert nur die Koordinaten von $P$.
:::

:::esempio{titolo="Eine horizontale Skala"}
Für $g(x)=f(2x)$ wird der Ausgang $f(u)$ von $2x=u$ gefunden, also ist er $x=\dfrac{u}{2}$. Jeder Punkt $(u,f(u))$ bewegt sich auf $\left(\dfrac{u}{2},f(u)\right)$. Wenn $f$ beispielsweise Domäne $[-2,4]$ hat, dann benötigt $g$ $-2\leq2x\leq4$, also $D_g=[-1,2]$. Der Bereich bleibt gleich, da jeder Eingang $u$ von $f$ von einem Eingang $x=\dfrac{u}{2}$ von $g$ erreicht wird. $2f(x)$ verdoppelt dagegen die vertikalen Koordinaten und hält die Domäne unverändert.
:::

## Bildmenge, Monotonieintervalle und Extremwerte

:::definizione{#immagine titolo="Angenommene Werte und Reihenfolge"}
Die "**Range**" von $f$ auf einem Menge $D$ ist $f(D)=\{f(x)\mid x\in D\}$. Das Minimum, wenn es existiert, ist die kleinste Zahl im Bereich. Das Maximum, wenn es existiert, ist das größte. Eine Funktion ist **sehr erhöht** auf einem Bereich, wenn für jede $x_1<x_2$ im Bereich $f(x_1)<f(x_2)$ Wert ist. Es ist strikt rückläufig, wenn $f(x_1)>f(x_2)$.
:::

:::esempio{titolo="Bild eines eng gefassten Parabel"}
Betrachten wir $f(x)=(x-1)^2$ für $x\in[0,3)$. Der Wert ist das Quadrat des Abstandes von $x$ bis $1$. Von $0$ bis $1$ nimmt diese Entfernung ab, so dass $f$ auf $[0,1]$ strikt abnimmt. Von $1$ auf $3$ steigt die Entfernung, so dass $f$ auf $[1,3)$ streng zunimmt. Das Minimum ist $0$ und wird bei $x=1$ erreicht.

Für jeden $y\in[0,4)$ gehört die Zahl $1+\sqrt y$ zu $[1,3)$ und erfüllt $f(1+\sqrt y)=y$. Für alle erlaubten Eingänge ist der Abstand von $1$ weniger als $2$, so dass der Bereich $[0,4)$ ist. Der Wert $4$ ist die niedrigste obere Grenze des Bereichs, und es gibt kein Maximum.

::grafico{curve="t,(t-1)^2,0,3" legenda="y=(x-1)^2,\ 0\leq x<3" xmin=-1 xmax=4 ymin=-1 ymax=5 punti="0,1;1,0;3,4,vuoto" titolo="Die Höhe $0$ wird im Scheitelpunkt erreicht, die Höhe $4$ bleibt ausgeschlossen."}

:::

:::esempio{titolo="Maximale Zeitintervalle"}
Die Höhe eines Objekts $H(t)=9-(t-2)^2$ in Metern wird für $t\in[0,4]$ mit $t$ in Sekunden beobachtet. Da $0\leq(t-2)^2\leq 4$, ergibt es $5\leq H(t)\leq 9$. Bei $t=2$ ist das Quadrat gleich Null und die Höhe ist $9$. Bei den Endpunkten $0$ und $4$ beträgt das Quadrat $4$, die Höhe $5$. Jede Höhe $y$ zwischen $5$ und $9$ wird durch die Wahl von $t=2+\sqrt{9-y}\in[2,4]$ erreicht. Der Wertebereich ist daher $[5,9]$.
:::

:::osservazione{titolo="Monotonie kann die Inhibivität gewährleisten"}
Wenn $f$ bei einem Intervall streng erhöht oder streng abnimmt, sind die Ausgänge für $x_1<x_2$ unterschiedlich. $f$ ist also injektiv in diesem Intervall. Für $f(x)=(x-1)^2$ hält dieser separat links und rechts von $1$. Die beiden Intervalle geben verschiedene Inversen an, weil die erste $1-\sqrt y$ und die zweite $1+\sqrt y$ zurückgibt.
:::

::::teorema{#monotonia-iniettiva titolo="Von Monotonie zur Inverterität auf dem Ast"}
Eine eng zunehmende oder eng monoton fallende Funktion auf einem Bereich wird über diesem Bereich injiziert. Strenge Monotonizität gibt eine Domäne, auf der die Gleichung $f(x)=y$ hat höchstens eine Lösung.

:::dimostrazione
$x_1$ und $x_2$ werden im Intervall deutliche Eingänge. Wenn nötig, nehmen Sie an, $x_1<x_2$. Wenn $f$ streng zunimmt, dann $f(x_1)<f(x_2)$. Wenn es streng abnimmt, dann $f(x_1)>f(x_2)$. Die Ausgänge unterscheiden sich in beiden Fällen. Wenn man das Kriterium für ein inverses auf dem Bereich anwendet, weist man daher jedem erreichten Output genau einen Eingang auf dem Zweig zu.
:::
::::

:::esempio{titolo="Monotonie ohne Ableitungen"}
Für $f(x)=(x-2)^2$, vergleichen Sie die Ausgänge bei $x_1$ und $x_2$ direkt, vorausgesetzt $x_1<x_2$. Es gilt
$$
\begin{aligned}
f(x_2)-f(x_1)
&=(x_2-2)^2-(x_1-2)^2\\[4pt]
&=(x_2-x_1)(x_1+x_2-4).
\end{aligned}
$$
Der erste Faktor ist positiv. Wenn $x_2\leq2$, dann $x_1+x_2<4$, so ist der Unterschied negativ. Wenn $x_1\geq2$, dann $x_1+x_2>4$, so ist es positiv. Die Parabel nimmt bis zu $2$ stark ab und steigt von $2$ an. Die horizontale Gerade $y=1$ entspricht dem Diagramm bei $(1,1)$ und $(3,1)$. Jeder Zweig hält nur einen Schnittpunkt, so dass der Umkehrpunkt vom ausgewählten Zweig abhängt.

::grafico{f="(x-2)^2;1" xmin=-1 xmax=5 ymin=-1 ymax=7 punti="1,1,pieno,A;2,0,pieno,V;3,1,pieno,B" titolo="Die Waagerechte trifft jeden Parabelast in einem Punkt."}

:::

:::esempio{titolo="Ein diskretes Bild"}
Ein Ticket kostet $4$ Euro und jeder zusätzliche Eintritt kostet $2$ Euro. Wenn Null bis drei zusätzliche Besuche erlaubt sind, ist das Modell $C(n)=4+2n$ mit $n\in\{0,1,2,3\}$. Die möglichen Ausgänge sind $\{4,6,8,10\}$. Die Nachfrage nach einem Preis von $7$ Euro würde zu $n=\dfrac32$, die nicht zu den Domain gehören. Die Ausgänge $4$ und $10$ sind minimal und maximal, aber der Bereich enthält nicht jeden Wert zwischen ihnen. Der Graph hat vier isolierte Punkte, weil die Anzahl der Besuche eine ganze Zahl ist.

::grafico{xmin=-1 xmax=4 ymin=-1 ymax=12 punti="0,4;1,6;2,8;3,10" segmenti="-1,7,4,7" titolo="Die Waagerechte auf Höhe $7$ verläuft zwischen zwei Punkten des Graphen."}

:::
