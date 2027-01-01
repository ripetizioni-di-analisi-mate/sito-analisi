---
titolo: "Funktionen, Geometrie und Trigonometrie"
sommario: "Funktionen und Graphen, Exponential- und Logarithmusfunktionen, ebene und analytische Geometrie, Trigonometrie."
---

## Definitionsbereich, Werte und Graph

:::definizione{#dominio-e-grafico titolo="Funktion und Definitionsbereich"}
Eine **Funktion** ordnet jedem zulässigen Wert der Variablen $x$ genau einen Wert $f(x)$ zu. Die Menge der zulässigen Werte heißt **Definitionsbereich** und wird mit $D_f$ bezeichnet. Die Menge der Werte, die $f$ tatsächlich annimmt, heißt Bildmenge. Gilt $f(x)=x^2+1$ auf ganz $\mathbb{R}$, dann ist der Definitionsbereich $\mathbb{R}$ und die Bildmenge $[1,+\infty)$, denn es gilt $x^2\geq 0$ und jeder Wert $y\geq 1$ wird für $x=\sqrt{y-1}$ angenommen.
:::

:::osservazione
Wenn eine Formel die einzige gegebene Information ist, besteht die maximale Definitionsmenge aus den reellen Zahlen, für die jede Operation definiert ist. Eine Division erfordert einen Nenner von nicht Null. Eine gerade Wurzel erfordert einen nicht negativen Radikand. Ein Logarithmus erfordert ein streng positives Argument. Alle diese Bedingungen müssen sofort eingehalten werden. Ein angewandtes Problem kann weitere Einschränkungen aufwerfen. So beschreibt beispielsweise die Fläche $A(s)=s^2$ eines Quadrats mit Seitenlänge $s$ ein Quadrat mit einer positiven Seitenlänge, obwohl das Polynom auch für $s\leq 0$ sinnvoll ist.
:::

:::esempio{titolo="Zwei Bedingungen für dieselbe Variable"}
Für $f(x)=\dfrac{\sqrt{3-x}}{x+2}$ müssen sowohl $3-x\geq 0$ als auch $x+2\neq 0$ halten. Die erste Bedingung entspricht $x\leq 3$. Die zweite Ausnahme von $x=-2$. Die Definitionsmenge ist daher $(-\infty,-2)\cup(-2,3]$. Der Eingang $x=3$ ist zulässig und gibt $f(3)=0$ an, da der Nenner $5$ entspricht.
:::

:::definizione{titolo="Den Graphen ablesen"}
Der **graph** von $f$ besteht aus den Koordinaten $(x,f(x))$ für $x\in D_f$. Eine vertikale Gerade zeigt an mehr als einem Punkt des Diagramms, weil eine gleiche Achse nur eine Ordnung haben kann. Nullen sind die Punkte auf der horizontalen Achse, da sie $0$ bestellt haben. Wenn $0\in D_f$, die Grafik trifft die vertikale Achse bei $(0,f(0))$.
:::

:::esempio{titolo="Nullstellen, Vorzeichen und Bildmenge"}
Für $f(x)=x^2-4$ reduziert sich die Gleichung $f(x)=0$ auf $x^2=4$, so dass die Nullstellen $-2$ und $2$ sind. Zwischen den Nullen liegt der Graph unter der horizontalen Achse, weil $x^2<4$ bei $|x|<2$. Das Minimum ist $-4$ bei $x=0$, also ist der Bereich $[-4,+\infty)$.

::grafico{f="x^2-4" xmin=-3 xmax=3 ymin=-5 ymax=5 punti="-2,0,pieno;0,-4,pieno;2,0,pieno" titolo="Der Graph schneidet die waagerechte Achse bei $x=-2$ und $x=2$ und hat sein Minimum bei $(0,-4)$."}

:::

## Verkettung und Umkehrfunktion

:::definizione{#composizione-e-inversa titolo="Verkettung zweier Funktionen"}
Die **Zusammensetzung** $f\circ g$ gilt zuerst $g$ und dann $f$ für das Ergebnis. Es wird $(f\circ g)(x)=f(g(x))$ geschrieben. Die Eingangsgeschwindigkeit $x$ muss für $g$ zulässig sein, und die Ausgangsgeschwindigkeit $g(x)$ muss für $f$ zulässig sein. Der Bereich der Zusammensetzung ist daher
$$
D_{f\circ g}=\{x\in D_g : g(x)\in D_f\}.
$$
Die Reihenfolge der Operationen ist wichtig, weil der Tausch von $f$ und $g$ die Formel und im Allgemeinen die Definitionsmenge verändert.
:::

:::esempio{titolo="Reihenfolge vertauschen"}
Mit $f(t)=\sqrt t$ und $g(x)=x-4$ haben wir $(f\circ g)(x)=\sqrt{x-4}$, definiert für $x\geq 4$. In der anderen Reihenfolge ist das Ergebnis $(g\circ f)(x)=\sqrt{x}-4$, definiert für $x\geq 0$. Selbst wenn beide definiert sind, können die Werte abweichen. Bei $x=4$ sind die beiden Ergebnisse zum Beispiel $0$ bzw. $-2$.
:::

:::definizione{titolo="Umkehrung auf einem Bereich, in dem die Funktion injektiv ist"}
Eine Funktion ist **one-to-one**, wenn verschiedene Eingänge unterschiedliche Ausgänge erzeugen. Für eine Funktion, die eins zu eins auf $D_f$ ist, zeigt die **inverse** $f^{-1}$ die Ausgabe $y$ auf den einzigartigen Eingang $x$ für die $f(x)=y$. Die Definitionsmenge $f^{-1}$ ist die Reichweite von $f$. Aus der Sicht des Diagramms ist der Punkt $(x,y)$ wird $(y,x)$ in der Reflexion über die Gerade $y=x$.
:::

:::esempio{titolo="Umkehrfunktion einer auf einer Halbgeraden definierten Funktion"}
Sowohl $f(x)=(x-2)^2$ mal $x\geq 2$. Aus Gleichung $y=(x-2)^2$ ergibt sich $x=2+\sqrt y$, weil die Definitionsmenge $x-2\geq 0$ wert ist. Die Umkehrung ist daher $f^{-1}(y)=2+\sqrt y$ für $y\geq 0$. Wenn die gleiche Formel für $f$ auf allen $\mathbb R$ definiert wäre, dann $x=1$ und $x=3$ würde das gleiche Bild haben. Die Beschränkung der Definitionsmenge auf $[2,+\infty)$ macht die Wahl der Quadratwurzel einzigartig.

::grafico{f="(x-2)^2+0*sqrt(x-2);2+sqrt(x);x" xmin=-0.5 xmax=6 ymin=-0.5 ymax=6 uguale=1 punti="3,1,pieno;1,3,pieno" legenda="y=(x-2)^2,\ x\ge2;y=2+\sqrt{x};y=x" titolo="Die Punkte $(3,1)$ und $(1,3)$ liegen symmetrisch zu $y=x$."}

:::

:::attenzione
Die Notation $f^{-1}$ bezeichnet das Inverse. Für $f(x)=2x$ auf der gesamten realen Linie, $f^{-1}(x)=\dfrac{x}{2}$, während die gegenseitige Funktion $\dfrac{1}{f(x)}=\dfrac{1}{2x}$ für $x\neq 0$ ist. Die beiden Ausdrücke beschreiben verschiedene Operationen.
:::

## Potenzen, Betrag und Transformationen

:::definizione{#potenze-e-valore-assoluto titolo="Graphen von Potenzfunktionen"}
Für eine positive Ganzzahl $n$ ist $x^n$ auf $\mathbb{R}$ definiert. Wenn $n$ gleich ist, $(-x)^n=x^n$, so ist der Graph symmetrisch um die vertikale Achse. Wenn $n$ seltsam ist, $(-x)^n=-x^n$, so ist der Graph symmetrisch über den Ursprung. Mit einem negativen Integer Exponenten, $x^{-n}=\dfrac{1}{x^n}$, so dass $x=0$ ausgeschlossen ist. Eine Quadratwurzel $x^{\frac12}=\sqrt{x}$ erfordert stattdessen $x\geq 0$.
:::

:::osservazione
::grafico{f="x^2;x^3" xmin=-2 xmax=2 ymin=-4.2 ymax=4.4 punti="-1,1,pieno;-1,-1,pieno;0,0,pieno;1,1,pieno" titolo="Auf dem Graphen von $x^2$ bleibt die Ordinate bei einem Vorzeichenwechsel von $x$ gleich. Bei $x^3$ wechselt auch die Ordinate das Vorzeichen."}
:::

:::definizione{titolo="Betrag und Abstand"}
Der absolute Wert $|x|$ ist der Abstand von $x$ bis $0$. Für $x\geq 0$ haben wir $|x|=x$, für $x<0$ $|x|=-x$. Daraus folgt, dass $|x-a|$ der Abstand von $x$ bis $a$ ist. Die Ungleichung $|x-a|\leq r$ mit $r\geq 0$ entspricht somit $x\in[a-r,a+r]$.
:::

:::esempio{titolo="Verschiebungen und Spiegelungen"}
Das Diagramm von $f(x-h)+k$ wird durch Verschiebung des Diagramms von $f$ um $h$ Einheiten horizontal und $k$ Einheiten vertikal ermittelt. Die Ziffer $(u,f(u))$ wird auf $(u+h,f(u)+k)$ verschoben. Das Zeichen vor $f$ ändert die Reihenfolge. Der Graph von $y=1-|x-2|$ hat einen Scheitelpunkt $(2,1)$, weil der absolute Wert bei $x=2$ am kleinsten ist. Die Nullstellen folgen aus $|x-2|=1$, also sind sie $x=1$ und $x=3$.

::grafico{f="abs(x);1-abs(x-2)" xmin=-3 xmax=5 ymin=-3 ymax=5 punti="2,1,pieno;1,0,pieno;3,0,pieno" titolo="Die senkrechte Gerade $x=2$ ist die Symmetrieachse der Kurve $y=1-|x-2|$."}

:::

:::osservazione
Der vertikale Maßstabwechsel $y=cf(x)$ multipliziert jede bestellte Skala mit $c$. $y=3x^2$ durchläuft zum Beispiel $(1,3)$ und $(2,12)$, $y=x^2$ durch $(1,1)$ und $(2,4)$. Die Transformation $y=f(cx)$ ändert die horizontale Skala. Für $c>0$ liegt ein Abszisse-Punkt $u$ im ursprünglichen Diagramm bei Abszisse $\dfrac{u}{c}$ in dem umgewandelten, da $cx=u$.
:::

## Exponentialfunktionen und Logarithmen

:::definizione{#esponenziali-e-logaritmi titolo="Exponential- und Logarithmusfunktion"}
Für eine Basis $a>0$ mit $a\neq 1$ ist die exponentielle $a^x$ für jeden $x\in\mathbb{R}$ definiert, nimmt nur positive Werte und geht durch $(0,1)$. Sie nimmt für $a>1$ zu und für $0<a<1$ ab. Seine Umkehrung ist der **logaritmo** basierend auf $a$. Für $b>0$ hat das Verhältnis zwei gleichwertige Formen
$$
\log_a b=c \quad\Longleftrightarrow\quad a^c=b.
$$
Der Graph von $\log_a x$ durchläuft $(1,0)$, ist für $x>0$ definiert und hat die vertikale Asymptote $x=0$. Der exponentielle und logarithmische Zustand mit der gleichen Basis nimmt entweder zu oder ab.
:::

:::esempio{titolo="Grafischer Vergleich bei gebrochener Basis"}
Um $\left(\dfrac12\right)^x\geq \dfrac14$ zu lösen, schreiben Sie $\dfrac14=\left(\dfrac12\right)^2$. Da Funktion $(\dfrac12)^x$ abnimmt, ist die Sortierung mindestens $\dfrac14$ mal $x\leq 2$. Die horizontale Gerade $y=\dfrac14$ kennzeichnet die Ebene für den Vergleich.

::grafico{f="(1/2)^x;1/4" xmin=-1.5 xmax=4 ymin=-0.15 ymax=2.5 punti="2,0.25,pieno" titolo="Der Kurvenabschnitt auf oder über der Geraden $y=\dfrac14$ entspricht $x\leq 2$."}

:::

:::osservazione
Für $u,v>0$ und $r\in\mathbb R$ geben die Logarithmusgesetze
$$
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\
\log_a\left(\frac{u}{v}\right)&=\log_a u-\log_a v,\\
\log_a(u^r)&=r\log_a u.
\end{aligned}
$$
Die erste Identität folgt aus den Exponentengesetzen. Wenn $u=a^p$ und $v=a^q$, ihr Produkt $a^{p+q}$, so ist sein Logarithmus $p+q$. Für Quotient und Potenz gilt dasselbe Prinzip. Um auf eine neue Basis $b>0$, $b\neq 1$ zu wechseln, verwenden Sie $a^{\log_a u}=u$, um $(\log_a u)\log_b a=\log_b u$ zu erhalten, also $\log_a u=\dfrac{\log_b u}{\log_b a}$.
:::

:::esempio{titolo="Eine Gleichung mit zwei Argumenten"}
In der Gleichung $\log_2(x-1)+\log_2(x+1)=3$ sind beide Argumente positiv, wenn $x>1$. Auf dieser Menge entspricht die Gleichung $\log_2(x^2-1)=3$. Es in exponentieller Form umzuschreiben ergibt $x^2-1=8$, also $x^2=9$. Die zulässige Lösung ist $x=3$, da $x=-3$ außerhalb der Definitionsmenge liegt.
:::

:::esempio{titolo="Logarithmische Ungleichung mit einer Basis kleiner als eins"}
Für $\log_{\frac13}(x-2)<-1$ ist die Definitionsmenge $x>2$. Die Ebene $-1$ ist der Logarithmus von $3$ bis Basis $\dfrac13$. Da die Funktion abnimmt, entspricht $\log_{\frac13}(x-2)<\log_{\frac13}3$ $x-2>3$. Unter Berücksichtigung der Definitionsmenge gibt $x>5$.
:::

:::esempio{titolo="Nullstelle der verschobenen Logarithmusfunktion"}
Das Diagramm von $y=\log_3(x+2)$ wird durch Verschiebung des Diagramms von $y=\log_3 x$ zwei Einheiten nach links ermittelt. Die vertikale Asymptote ist $x=-2$ und der Graph kreuzt die horizontale Achse bei $-1$, weil $\log_3 1=0$. Rechts von $-1$ liegt der Graph über der horizontalen Achse, so dass die Ungleichung $\log_3(x+2)>0$ Lösung $x>-1$ hat.

::grafico{f="log(x+2)/log(3);0" xmin=-3 xmax=6 ymin=-2.5 ymax=2.3 asintoti="x=-2" punti="-1,0,pieno;1,1,pieno" legenda="y=\log_3(x+2);y=0" titolo="Für $x>-1$ liegt die steigende Kurve oberhalb der waagerechten Achse."}

:::

## Ebene Geometrie

:::definizione{#geometria-piana titolo="Umfang, Flächeninhalt und Höhe"}
Der **Perimeter** misst die Länge der Grenze. Das **Gebiet** misst die Größe der Region in ihr. Ein Dreieck mit Basis $b$ und Höhe $h$ hat eine Fläche $\dfrac{bh}{2}$. Die Höhe ist der senkrechte Abstand vom gegenüberliegenden Scheitel zur Geraden, die die Basis enthält. Zwei Kopien des Dreiecks, die zusammen gestellt werden, bilden ein Parallelogramm mit Basis $b$ und Höhe $h$, so dass jede Kopie die Hälfte der Fläche $bh$ hat.
:::

:::osservazione
Ein Rechteck mit Seitenlängen $a,b$ hat einen Umfang von $2(a+b)$ und eine Fläche von $ab$. Ein Quadrat mit Seitenlänge $s$ hat einen Umfang von $4s$, Fläche $s^2$ und Diagonale $s\sqrt 2$ durch das Pythagorean Theorem. Ein Trapez mit parallelen Seiten der Längen $B,b$ und Höhe $h$ hat eine Fläche $\dfrac{(B+b)h}{2}$. Zwei kongruente Kopien mit den in umgekehrter Reihenfolge angeordneten Basen bilden ein Parallelogramm mit Basis $B+b$ und Höhe $h$.
:::

:::esempio{titolo="Höhe eines gleichschenkligen Trapezes"}
Eine Isosceles trapezoid hat Basen der Längen $14$ und $8$ und Beine der Länge $5$. Der Unterschied zwischen den Grundlängen ist $6$. Jeder horizontale Offset entlang der längeren Basis ist $3$, weil die Dreiecke an den Seiten kongruent sind. Bei dem Pythagoreensatz ist ihre Höhe $\sqrt{5^2-3^2}=4$. Die Fläche beträgt daher $\dfrac{(14+8)\cdot 4}{2}=44$ Quadrateinheiten.

::grafico{linee="0,0 14,0 11,4 3,4 0,0" segmenti="3,0,3,4;11,0,11,4" punti="0,0,pieno;3,4,pieno;11,4,pieno;14,0,pieno" xmin=-1 xmax=15 ymin=-1 ymax=5.5 uguale=1 assi=0 etichette="7,-0.55,14;7,4.5,8;1,2.55,5;3.9,1.9,4" titolo="Die beiden Höhen trennen vom rechteckigen Teil zwei Dreiecke mit waagerechter Kathete $3$ ab."}

:::

:::definizione{titolo="Kreis, Bogen und Sektor"}
Ein Kreis mit Radius $r$ hat eine Fläche von $\pi r^2$ und einen Umfang von $2\pi r$. Ein Sektor mit Zentralwinkel $\alpha$ in Grad nimmt den Bruchteil $\dfrac{\alpha}{360^\circ}$ des Kreises ein. Die Vervielfachung des Umfangs um den gleichen Bruchteil ergibt die Bogenlänge. Für $r=6$ und $\alpha=120^\circ$ hat der Sektor eine Fläche von $\dfrac13\cdot 36\pi=12\pi$ und die Bogenlänge $\dfrac13\cdot 12\pi=4\pi$.
:::

:::osservazione
Für ähnliche Zahlen ergibt ein Verhältnis $k>0$ zwischen entsprechenden Längen ein Verhältnis $k^2$ zwischen Flächen, da sowohl die Basis als auch die Höhe mit $k$ multipliziert werden. Wenn die entsprechenden Seiten von zwei Zahlen im Verhältnis $\dfrac32$ sind, dann sind ihre Flächen im Verhältnis $\dfrac94$. Die Umrisse sind noch im Verhältnis $\dfrac32$.
:::

:::esempio{titolo="Die Strecke zwischen zwei Mittelpunkten"}
In einem Dreieck $ABC$, lassen $M$ und $N$ die Mittelpunkte von $AB$ und $AC$ sein. Dreiecke $AMN$ und $ABC$ teilen sich den Winkel bei $A$, $AM=\dfrac12 AB$ und $AN=\dfrac12 AC$. Die Dreiecke sind daher durch das seitliche Winkel-Seite-Kriterium ähnlich. Daraus folgt, dass $MN$ parallel zu $BC$ ist und die Hälfte von $BC$ misst. Die Fläche von $AMN$ beträgt ein Viertel der Fläche von $ABC$.
:::

## Koordinaten, Abstände und Geraden

:::definizione{#rette-e-distanze titolo="Abstand zwischen zwei Punkten"}
Für $A=(x_A,y_A)$ und $B=(x_B,y_B)$ ergeben sich bei den Koordinatendifferenzen die Komponenten der Verschiebung von $A$ bis $B$. Der Abstand $d(A,B)$ ist die Hypotenuse des rechtwinkligen Dreiecks mit Beinen von Längen $|x_B-x_A|$ und $|y_B-y_A|$. Also gilt
$$
d(A,B)=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}.
$$
Die Koordinaten des Mittelpunkts werden durch den Durchschnitt der Assysses und der Ordinaten erreicht, da jede Koordinaten die Hälfte der entsprechenden Verschiebungen ausmachen.
:::

:::osservazione
Die gleiche Idee wie für einen Mittelpunkt gilt für jeden Teil der Strecke. Für $0\leq t\leq 1$ hat der Punkt, der $t$ mal die Länge von $AB$ entfernt von $A$ in Richtung $B$ hat Koordinaten
$$
P=\bigl(x_A+t(x_B-x_A),\, y_A+t(y_B-y_A)\bigr).
$$
Zum Beispiel, zwischen $A=(1,1)$ und $B=(9,5)$, unter $t=\dfrac14$ ergibt $P=(3,2)$. Die Entfernung von $A$ beträgt ein Viertel von $AB$ und die Entfernung von $B$ drei Viertel, so dass das Verhältnis der beiden Entfernungen $\dfrac13$ beträgt.
:::

:::definizione{titolo="Steigung und Geradengleichung"}
Wenn $x_A\neq x_B$, die **slope** der Linie durch $A$ und $B$ ist
$$
m=\frac{y_B-y_A}{x_B-x_A}.
$$
Erhöht man die Abszisse um eine Einheit, ändert sich die Ordinate um $m$. Die Linie mit Steigung $m$ bis $A$ wird durch $y-y_A=m(x-x_A)$ angegeben. Wenn die Assysse übereinstimmen und die beiden Punkte voneinander getrennt sind, ist die Gerade vertikal und hat Gleichung $x=x_A$. Eine Zeile mit $y=mx+q$ entspricht der vertikalen Achse bei $(0,q)$.
:::

:::esempio{titolo="Steigung und Verlauf durch einen Punkt"}
Die Linie durch $A=(-1,4)$ und $B=(3,2)$ hat Steigung
$$
m=\frac{2-4}{3-(-1)}=-\frac12.
$$
Aus $y-4=-\dfrac12(x+1)$ ergibt sich $y=-\dfrac12x+\dfrac72$. Um den Punkt mit der Abszisse $5$ zu finden, setzt man $x=5$ in die Formel ein. Das ergibt $y=1$, also ist der Punkt $(5,1)$.
:::

:::osservazione
Zwei verschiedene Linien mit gleichen Steigungen sind parallel. Zwei nichtvertikale Geraden sind senkrecht, wenn und nur, wenn das Produkt ihrer Hänge $-1$ ist. Ihre Richtungsvektoren $(1,m_1)$ und $(1,m_2)$ haben Skalarprodukt $1+m_1m_2$, und die Rechtsradikularität entspricht dem Nullprodukt. Eine vertikale Gerade ist senkrecht zu einer horizontalen Geraden. Eine Linie senkrecht zu $y=-\dfrac12x+\dfrac72$ hat beispielsweise Steigung $2$.
:::

:::esempio{titolo="Schnittpunkt"}
Um den gemeinsamen Punkt zwischen $y=2x+1$ und $y=-x+7$ zu finden, sind die gleichen Ordinationen wie die gleiche Abszisse. Gleichung $2x+1=-x+7$ gibt $x=2$. Die Substitution in eine der beiden Zeilen ergibt $y=5$. Der Punkt $(2,5)$ liegt auf beiden Linien, weil er beide Gleichungen erfüllt.

::grafico{f="2*x+1;7-x" xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=8 punti="2,5,pieno,P" titolo="Der Punkt $P=(2,5)$ ist der einzige Schnittpunkt, weil die Steigungen verschieden sind."}

:::

## Parabeln und Kreise

:::definizione{#parabole-e-circonferenze titolo="Parabel mit senkrechter Achse"}
Sowohl $a\neq 0$. In der Form $y=a(x-h)^2+k$ hat die Parabel einen Scheitelpunkt $(h,k)$ und eine Symmetrie $x=h$. Der Knoten ist der Minimalpunkt, wenn $a>0$ und der Maximalpunkt, wenn $a<0$, weil $(x-h)^2\geq 0$. Um $y=ax^2+bx+c$ in dieser Form, füllen Sie das Quadrat. Der Scheitelpunkt hat die Abszisse $h=-\dfrac{b}{2a}$ und die Ordinate $k=ah^2+bh+c$.
:::

:::esempio{titolo="Schnitt und Berührung von Gerade und Parabel"}
Für den Schnittpunkt von $y=x^2-2x+3$ und $y=2x-1$ muss $x^2-2x+3=2x-1$ gelten. Alle Bedingungen nach links zu verschieben gibt $(x-2)^2=0$. Die einzige Wurzel ist eine doppelte Wurzel, so dass die nichtvertikale Gerade bei $(2,3)$ tangent ist. Im Allgemeinen wird bei einer nichtvertikalen Geraden die Anzahl der Schnittpunkte durch die Diskriminante der resultierenden quadratischen Gleichung bestimmt. Eine vertikale Gerade $x=c$ trifft die Parabel an einem Punkt für jeden $c$. Diese Zahl allein bedeutet keine Berührung.

::grafico{f="x^2-2*x+3;2*x-1" xmin=-0.5 xmax=4.5 ymin=-1 ymax=8 punti="2,3,pieno" titolo="Die Differenz der Ordinaten beträgt $(x-2)^2$. Die Gerade hat nur einen gemeinsamen Punkt mit der Parabel und berührt sie in $(2,3)$."}

:::

:::definizione{titolo="Kreis mit vorgegebenem Mittelpunkt und Radius"}
Die Punkte im Abstand $r>0$ von $C=(h,k)$ bilden den Kreis mit Gleichung
$$
(x-h)^2+(y-k)^2=r^2.
$$
Wird die Gleichung erweitert, können Mitte und Radius durch Ausfüllen des Quadrats in $x$ und $y$ wieder zurückgewonnen werden. $x^2+y^2-4x+2y-4=0$ gibt zum Beispiel $(x-2)^2+(y+1)^2=9$ an, also ist das Zentrum $(2,-1)$ und der Radius $3$.
:::

:::osservazione
Eine Linie im Abstand $d$ vom Zentrum eines Kreises ist sekant, wenn $d<r$, tangent, wenn $d=r$, und extern, wenn $d>r$. Lassen $H$ der Fuß des senkrechten von der Mitte zur Geraden sein. Für jeden Punkt $P$ auf der Strecke, $CP^2=d^2+HP^2$ durch den Pythagoreensatz. Die Einstellung $CP=r$ gibt $HP^2=r^2-d^2$ an, aus denen die drei Fälle folgen. Für den Kreis $(x-2)^2+(y+1)^2=9$ ist die Linie $x=5$ $3$ Einheiten aus der Mitte und tangent bei $(5,-1)$.
:::

## Trigonometrie im rechtwinkligen Dreieck

:::definizione{#trigonometria titolo="Winkel und Einheitskreis"}
Ein Winkel eines Radiants untergräbt einen Bogen der Länge $1$ auf dem Einheitskreis. Eine volle Revolution misst $2\pi$ Radiante, $180^\circ$ entspricht $\pi$ Radianten. Die Koordinaten des Punktes auf dem Einheitskreis, der mit dem Winkel $\theta$ verbunden ist, sind $(\cos\theta,\sin\theta)$. Daraus folgt, dass $\sin^2\theta+\cos^2\theta=1$. Wenn $\cos\theta\neq 0$, Tangente als $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ definiert ist.
:::

:::osservazione
Sinus und Kosinus haben einen Bereich von $[-1,1]$ und $2\pi$. Der Sinus ist seltsam und Kosinus ist quitt. Zum Beispiel, $\cos(-\theta)=\cos\theta$, weil die Reflexion über die horizontale Achse lässt die Abszisse unverändert. Tangens hat den Zeitraum $\pi$ und ist bei $\theta=\dfrac{\pi}{2}+k\pi$ für $k\in\mathbb Z$ undefiniert, da dort der Kosinus Null ist. An diesen ausgenommenen Eingängen gibt es vertikale Asymptoten.

::grafico{f="sin(x);cos(x)" xmin=-3.4 xmax=6.6 ymin=-1.3 ymax=1.3 punti="0,0,pieno;0,1,pieno;1.5708,1,pieno;3.1416,-1,pieno" titolo="Bei $0$ beträgt der Sinus $0$ und der Kosinus $1$. Der Sinus erreicht $1$ bei $\dfrac{\pi}{2}$ und der Kosinus hat den Wert $-1$ bei $\pi$."}

::grafico{f="tan(x)" xmin=-3.4 xmax=3.4 ymin=-3.2 ymax=3.2 asintoti="x=-1.5708;x=1.5708" punti="0,0,pieno" titolo="Im dargestellten Ausschnitt hat die Tangensfunktion bei $\pm\dfrac{\pi}{2}$ senkrechte Asymptoten."}

:::

:::definizione{titolo="Umkehrfunktionen der trigonometrischen Funktionen"}
Um den Sinus, Kosinus und Tangente umzukehren, setzen sie die Intervalle, in denen jede Funktion injektiv ist. $\arcsin$ hat Definitionsmenge $[-1,1]$ und gibt einen Winkel in $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$. $\arccos$ hat die gleiche Definitionsmenge und gibt einen Winkel in $[0,\pi]$. $\arctan$ hat Definitionsmenge $\mathbb R$ und gibt einen Winkel in $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$. Zum Beispiel $\arcsin\left(\dfrac12\right)=\dfrac{\pi}{6}$ weil in diesem Bereich den Sinus $\dfrac12$ nur in diesem Winkel nimmt.
:::

:::osservazione
::grafico{f="asin(x);acos(x);atan(x)" xmin=-2.8 xmax=2.8 ymin=-1.9 ymax=3.4 punti="-1,-1.5708,pieno;-1,3.1416,pieno;0,0,pieno;0,1.5708,pieno;1,0,pieno;1,1.5708,pieno" titolo="Arkussinus und Arkuskosinus sind für $-1\leq x\leq 1$ definiert. Der Arkustangens ist auf der ganzen reellen Achse definiert."}
:::

:::osservazione
In einem Isoskelen rechtwinkligen Dreieck sind die Beine gleich und die Hypotenuse ist $\sqrt2$ mal so lang wie jede Kathete. Dies gibt Sinus und Kosinus bei $45^\circ$. Die Aufteilung eines gleichseitigen Dreiecks der Seitenlänge $2$ entlang seiner Höhe gibt ein rechtwinkliges Dreieck mit Beinen $1$ und $\sqrt3$ und Hypotenuse $2$. Die Seitenverhältnisse geben die Werte für $30^\circ$ und $60^\circ$ an.

| $\theta$ | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
| --- | --- | --- | --- |
| $30^\circ=\dfrac{\pi}{6}$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt3}{3}$ |
| $45^\circ=\dfrac{\pi}{4}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ | $1$ |
| $60^\circ=\dfrac{\pi}{3}$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ | $\sqrt3$ |
:::

:::esempio{titolo="Längen aus einem spitzen Winkel"}
In einem rechtwinkligen Dreieck macht eine Leiter $10\,\mathrm{m}$ lang einen Winkel von $60^\circ$ mit dem horizontalen Boden. Die erreichte Höhe ist die Seite gegenüber dem Winkel. Da Sinus das Verhältnis der gegenüberliegenden Seite zur Hypotenuse ist, ist die Höhe $10\sin60^\circ=5\sqrt3\,\mathrm{m}$. Der horizontale Abstand zur Wand ist die angrenzende Seite und entspricht $10\cos60^\circ=5\,\mathrm{m}$. Die Relation $5^2+(5\sqrt3)^2=10^2$ überprüft diese Werte mit dem Pythagoreen-Theorem.
:::

:::osservazione
Bei einem Akutwinkel in einem rechtwinkligen Dreieck ist Tangente das Verhältnis der gegenüberliegenden Seite zur benachbarten Seite. Wenn eine Rampe $3\,\mathrm{m}$ über einen horizontalen Abstand von $4\,\mathrm{m}$ steigt, ist ihr Neigungswinkel $\arctan\left(\dfrac34\right)$. Wenn der Kosinus eines akuten Winkels bekannt ist, gibt die Pythagorean Identität den Sinus, indem sie die positive Quadratwurzel nimmt. Zum Beispiel mit $\cos\theta=\dfrac45$ und $0<\theta<\dfrac{\pi}{2}$, bekommen wir $\sin\theta=\sqrt{1-\dfrac{16}{25}}=\dfrac35$ und damit $\tan\theta=\dfrac34$.
:::

:::osservazione
Die Additionstheoreme $\sin(u+v)=\sin u\cos v+\cos u\sin v$ und $\cos(u+v)=\cos u\cos v-\sin u\sin v$ geben die Doppelwinkelformeln durch Einstellung $u=v=\theta$ an. Für Kosinus, die Pythagorean Identität gibt gleichwertige Formen, so
$$
\begin{aligned}
\sin(2\theta)&=2\sin\theta\cos\theta,\\
\cos(2\theta)&=\cos^2\theta-\sin^2\theta\\
&=1-2\sin^2\theta=2\cos^2\theta-1.
\end{aligned}
$$
Zum Beispiel, wenn $\cos\theta=\dfrac13$, dann $\cos(2\theta)=2\cdot\dfrac19-1=-\dfrac79$. Die Form, die nur Kosinus enthält, reicht aus, wenn $\cos\theta$ gegeben wird.
:::

:::osservazione
Für $A\neq 0$ und $b\neq 0$ hat die Funktion $y=A\cos(bx)+c$ die kleinste positive Periode $\dfrac{2\pi}{|b|}$, da sich das Argument über diesen Zeitraum um eine volle Drehung in beide Richtungen ändert. Die gleiche Regel gilt für Sinus. Der Koeffizient $A$ steuert die Amplitude und $c$ verschiebt den Graphen vertikal. So wiederholt sich die Funktion $y=2\sin(4x)+1$ beispielsweise alle $\dfrac{\pi}{2}$.
:::
