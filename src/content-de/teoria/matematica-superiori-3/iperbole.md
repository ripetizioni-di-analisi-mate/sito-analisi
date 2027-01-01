---
titolo: "Hyperbeln und gebrochen-lineare Funktionen"
sommario: "Aus der Differenz der Abstände zu den Brennpunkten ergeben sich die Hyperbelgleichungen. Anhand der Normalform bestimmen wir Scheitelpunkte, Asymptoten und Schnittpunkte. Anschließend betrachten wir die gebrochen-lineare Funktion."
---

## Differenz der Abstände

:::definizione{#definizione titolo="Brennpunktdefinition"}
Es seien $F_1$ und $F_2$ zwei verschiedene Punkte, die sogenannten **Brennpunkte**, mit dem Abstand $2c$. Für ein festes $a$ mit $0<a<c$ ist die **Hyperbel** die Menge aller Punkte $P$, für die gilt
$$
|PF_1-PF_2|=2a.
$$
Wenn $PF_1-PF_2=2a$, der Punkt näher an $F_2$ liegt. Wenn $PF_1-PF_2=-2a$, ist es näher an $F_1$. Die beiden Zeichen bestimmen die **zwei Zweige**. Der senkrechte Winkelhalbierende von $F_1F_2$ trennt sie, weil jeder Punkt auf dieser Linie eine Distanzdifferenz von Null hat.
:::

:::esempio{titolo="Einen Zweig aus der Entfernung zu finden"}
$F_1=(-5,0)$ und $F_2=(5,0)$. Der Punkt $P=(3,0)$ ist $8$ Einheiten von $F_1$ und $2$ Einheiten von $F_2$, also gehört er zur Hyperbel mit konstantem $2a=6$. Die Entfernungen werden für $Q=(-3,0)$ umgekehrt, die auf dem anderen Zweig liegt. Der Punkt $R=(5,\frac{16}{3})$ ist auch auf der ersten Seite. Seine Entfernung von $F_2$ ist $\dfrac{16}{3}$ und seine Entfernung von $F_1$ ist
$$
\sqrt{10^2+\left(\frac{16}{3}\right)^2}
=\sqrt{\frac{900+256}{9}}=\frac{34}{3}.
$$
Der Unterschied ist $\dfrac{34}{3}-\dfrac{16}{3}=6$, so dass $R$ und $P$ den gleichen Zustand trotz unterschiedlicher Entfernungen von der Brennpunkte erfüllen.

::grafico{f="4*sqrt(x^2-9)/3;-4*sqrt(x^2-9)/3" xmin=-8 xmax=8 ymin=-6 ymax=8 uguale=1 punti="-5,0,pieno,F_1;5,0,pieno,F_2;3,0,pieno,P;-3,0,pieno,Q;5,5.333333333,pieno,R" segmenti="-5,0,5,5.333333333;5,0,5,5.333333333" legenda="y=\dfrac{4}{3}\sqrt{x^2-9};y=-\dfrac{4}{3}\sqrt{x^2-9}" titolo="Die Strecken $RF_1$ und $RF_2$ sind unterschiedlich lang. Die Längendifferenz beträgt $6$."}

:::

:::attenzione
Der absolute Unterschied ist höchstens $2c$, durch die Dreiecksungleichung, die auf $P,F_1,F_2$ angewendet wird. Wenn $2a>2c$, der Ort leer ist. Wenn $2a=2c$, besteht der Locus aus zwei Strahlen auf der Geraden durch die Brennpunkte, die sich nach außen vom Strecke und einschließlich seiner Endpunkte. Bei $a=0$ ist der Ort der senkrechte Winkelhalbierende der Strecke zwischen den Brennpunkten. Diese Grenzfälle erklären, warum die Definition $0<a<c$ erfordert.
:::

:::esempio{titolo="Lesen eines orientierten Unterschieds"}
Auf der Strecke durch die Brennpunkte $F_1=(-5,0)$ und $F_2=(5,0)$ hat ein Punkt mit Abszisse $-5\leq x\leq5$ Entfernungen $x+5$ und $5-x$. Der Unterschied, der in der Reihenfolge $PF_1-PF_2$ berücksichtigt wird, beträgt daher $2x$. Die Bedingung $|2x|=6$ gibt die Punkte $(-3,0)$ und $(3,0)$. Außerhalb der Strecke, das die Brennpunkte verbindet, liegt der absolute Unterschied immer bei $10$, da die Strecke zum weiteren Brennpunkt das gesamte Strecke $F_1F_2$ enthält. Dies macht beide Eckpunkte aus und erklärt die Beschränkung der Konstante $2a$. Diese Beobachtungen helfen auch bei dem umgekehrten Problem. Wenn eine Kurve mit diesen Brennpunkte einen Scissa-Scheitelpunkt $4$ hat, ist ihre Querhalbachse $4$ und die Konstante in ihrer Definition $8$.

::grafico{xmin=-7 xmax=7 ymin=-1.5 ymax=2 uguale=1 punti="-5,0,pieno,F_1;5,0,pieno,F_2;-3,0,pieno,V_1;3,0,pieno,V_2" segmenti="3,0,-5,0;3,0,5,0" titolo="Auf der Brennpunktgeraden sind es von $V_2$ bis $F_1$ genau $8$ Einheiten und von $V_2$ bis $F_2$ genau $2$."}

:::

## Normalformen und Scheitelpunkte

::::teorema{#assi titolo="Gleichung mit Mittelpunkt im Ursprung"}
Mit dem Brennpunkte bei $(-c,0)$ und $(c,0)$, Satz $b^2=c^2-a^2$. Die **transversale Semiaxis** $a$ ist der Abstand vom Mittelpunkt zu jedem Scheitelpunkt. Die Zahl $b$, die **conjugate semiaxis** genannt wird, bestimmt die Steigungen der Asymptote zusammen mit $a$. Die Gleichung ist
$$
\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,
\qquad a,b>0.
$$
Setze $y=0$, um die Eckpunkte zu finden, weil die Gerade durch die Brennpunkte an diesen Punkten die Äste trifft. Wenn die Brennpunkte stattdessen auf der $y$-Achse liegen, ist die Form $\dfrac{y^2}{a^2}-\dfrac{x^2}{b^2}=1$ und die Eckpunkte $(0,\pm a)$. Die Orientierung wird durch den **positiven Term** bestimmt, auch wenn sein Nenner der kleinere ist.

:::dimostrazione
Schreiben Sie $d_1$ und $d_2$ für die Entfernungen von $(-c,0)$ und $(c,0)$. Auf dem rechten Ast, $d_1-d_2=2a$. Die Quadrate der beiden Entfernungen geben
$$
\begin{aligned}
2a(d_1+d_2)&=d_1^2-d_2^2\\
&=(x+c)^2+y^2-(x-c)^2-y^2\\
&=4cx .
\end{aligned}
$$
Subtrahieren $d_1-d_2=2a$ von $d_1+d_2=\dfrac{2cx}{a}$ und teilen durch $2$, um $d_2=\dfrac{cx}{a}-a$ zu erhalten. Da $d_2^2=(x-c)^2+y^2$, folgt daraus, dass
$$
\begin{aligned}
\frac{c^2x^2}{a^2}-2cx+a^2&=x^2-2cx+c^2+y^2\\
\frac{c^2-a^2}{a^2}x^2-y^2&=c^2-a^2\\
\frac{x^2}{a^2}-\frac{y^2}{b^2}&=1.
\end{aligned}
$$
Umgekehrt impliziert die Standardgleichung $|x|\geq a$. Für $x\geq a$ gilt $\dfrac{cx}{a}\geq c>a$. $y^2=b^2(\dfrac{x^2}{a^2}-1)$ in die beiden Entfernungsformeln zu ersetzen, ergibt
$$
d_1^2=\left(\frac{cx}{a}+a\right)^2,
\qquad
d_2^2=\left(\frac{cx}{a}-a\right)^2.
$$
Die beiden Ausdrücke sind positiv, so dass die Entfernungen $\dfrac{cx}{a}+a$ und $\dfrac{cx}{a}-a$ betragen. Der Unterschied ist $2a$. Die Spiegelung an die $y$-Achse tauscht die Distanzen aus und gibt den anderen Zweig mit dem gleichen absoluten Unterschied.
:::
::::

:::esempio{titolo="Ausrichtung und Symmetrie"}
$9y^2-4x^2=36$ durch $36$ zu teilen, ergibt $\dfrac{y^2}{4}-\dfrac{x^2}{9}=1$. $a=2$, $b=3$, und die Eckpunkte sind $(0,2)$ und $(0,-2)$. Die Substitution $x\mapsto -x$ bewahrt die Gleichung und kartiert jeden Zweig zu sich selbst. Die Substitution $y\mapsto -y$ tauscht die beiden Filialen aus. Die Kombination der beiden Spiegelungen gibt Symmetrie durch den Ursprung.
:::

:::esempio{titolo="Vertikale Form und Band ohne Punkte"}
Für das Beispiel $9y^2-4x^2=36$, lösen Sie für die Ordinate in Funktion von $x$. Bei jeder Abscissa ergibt sich ein positiver und ein negativer Wert.

$$
\begin{aligned}
9y^2&=36+4x^2\\
y^2&=4+\frac{4x^2}{9}\\
y&=\pm2\sqrt{1+\frac{x^2}{9}}.
\end{aligned}
$$

Da $y^2\geq4$ liegen die beiden Zweige vollständig in den Halbebenen $y\geq2$ und $y\leq-2$. Das Vorzeichen $y$ identifiziert daher den Zweig. Bei $x=3$ sind es zum Beispiel $(3,2\sqrt2)$ und $(3,-2\sqrt2)$ Punkte auf verschiedenen Zweigen. Der Punkt $(3,0)$ ist der Mittelpunkt der rechten Seite des Referenz-Rechtecks, aber es ersetzt gibt $-36$ statt $36$ auf der linken Seite. Diese Berechnung unterscheidet Punkte, die zum Konstruieren des Rechtecks von Eckpunkten der Kurve verwendet werden.

::grafico{f="2*sqrt(1+x^2/9);-2*sqrt(1+x^2/9)" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="0,2,pieno,V_1;0,-2,pieno,V_2;3,2.8284271247,pieno,P;3,-2.8284271247,pieno,Q;3,0,vuoto" segmenti="3,-2.8284271247,3,2.8284271247" legenda="y=2\sqrt{1+\dfrac{x^2}{9}};y=-2\sqrt{1+\dfrac{x^2}{9}}" titolo="Die Senkrechte $x=3$ trifft beide Äste. Der Streifen zwischen den Höhen $-2$ und $2$ bleibt leer."}

:::

## Brennpunkte und Exzentrizität

:::teorema{#fuochi titolo="Brennweite und Exzentrizität"}
Jeder Brennpunkt ist in der Entfernung $c=\sqrt{a^2+b^2}$ vom Mittelpunkt. Für horizontale Äste sind die Brennpunkte $(\pm c,0)$ und für vertikale Äste $(0,\pm c)$. Das Verhältnis $e=\dfrac{c}{a}$ ist die **ekzentrizität**. Da $b^2>0$ haben wir $c>a$ und damit $e>1$. Die Multiplikation aller Längen mit demselben positiven Faktor lässt das Verhältnis unverändert, so dass es die Form der Hyperbel unabhängig von ihrer Skala beschreibt.
:::

:::esempio{titolo="Wiedererrichten von Halbachsen aus fokalen Daten"}
Die Brennpunkte sind $(0,-5)$ und $(0,5)$ und der absolute Unterschied zwischen den Entfernungen beträgt $8$. Der Abstand zwischen den Brennpunkten ergibt $2c=10$, und der Unterschied ergibt $2a=8$. Dann gilt
$$
\begin{aligned}
c&=5,\qquad a=4,\\
b^2&=c^2-a^2=25-16=9,\\
e&=\frac54,\qquad \frac{y^2}{16}-\frac{x^2}{9}=1.
\end{aligned}
$$
Der $y$-Term ist positiv, weil die Brennpunkte auf der vertikalen Achse liegen. Die Zahl $8$ ist doppelt so hoch wie die Querhalbachse. Der Abstand zwischen den Brennpunkten ist $10$. Zusammen bestimmen diese Daten die Positionen der Eckpunkte und wie weit die Zweige geöffnet sind.
:::

:::osservazione
Da $c^2=a^2+b^2$, ist es $e^2=1+\dfrac{b^2}{a^2}$ wert. Bei $a$, Erhöhung $e$ erhöht sich $b$ und ändert die Neigung der Asymptotiten. $a=3$ und $e=\sqrt2$ geben $b^2=9$, $a=3$ und $e=\dfrac53$ $b^2=16$. Der gleiche Abstand von den Eckpunkten zum Mittelpunkt kann daher verschiedene Formen geben.
:::

:::esempio{titolo="Schnur durch ein Brennpunkte"}
Für eine horizontale Hyperbel ist die vertikale Gerade durch den rechten Brennpunkt $x=c$. Die Substitution der Beziehung $c^2=a^2+b^2$ gibt die Koordinaten der Sehne durch diesen Brennpunkt.

$$
\begin{aligned}
\frac{y^2}{b^2}&=\frac{c^2}{a^2}-1
=\frac{b^2}{a^2}\\
y&=\pm\frac{b^2}{a}.
\end{aligned}
$$

Die Sehne ist $\dfrac{2b^2}{a}$ Einheiten lang. Für $a=4$ und $b=3$ liegt der Brennpunkt bei $F=(5,0)$ und die beiden Koordinaten bei $\pm\dfrac94$. Der Brennpunkt liegt am Mittelpunkt der Sehne, so dass jeder Endpunkt $\dfrac94$ Einheiten von $F$ beträgt. Der obere Endpunkt ist $\sqrt{10^2+(\dfrac94)^2}=\dfrac{41}{4}$ Einheiten vom linken Brennpunkt. Der Unterschied in den Entfernungen ist $\dfrac{41}{4}-\dfrac94=8=2a$, die auch die Brennpunktdefinition überprüft. Der Brennunterschied unterscheidet sich daher von der Sehnenlänge, die in diesem Beispiel $\dfrac92$ beträgt.

::grafico{f="3*sqrt(x^2-16)/4;-3*sqrt(x^2-16)/4" xmin=-7 xmax=8 ymin=-5 ymax=5 uguale=1 punti="-4,0;4,0;5,0,pieno,F;5,2.25,pieno,A;5,-2.25,pieno,B" segmenti="5,-2.25,5,2.25" legenda="y=\dfrac34\sqrt{x^2-16};y=-\dfrac34\sqrt{x^2-16}" titolo="Der Brennpunkt $F$ ist der Mittelpunkt der senkrechten Sehne mit den Endpunktordinaten $\pm\dfrac94$."}

:::

## Asymptoten und Hilfsrechteck

::::teorema{#asintoti titolo="Asymptotische zentrierte Hyperbläschen"}
Bei einer Hyperbel mit horizontaler Querachse nähern sich die Enden der Äste den Geraden $y=\pm\dfrac{b}{a}x$. Dies sind die Diagonalen des Rechtecks mit Ecken $(\pm a,\pm b)$. In vertikaler Form ist das Rechteck $2b$ Einheiten breit und $2a$ Einheiten hoch, so dass die Hänge $\pm\dfrac{a}{b}$ sind. In beiden Fällen ist die absolute Steigung die vertikale Halbseite, geteilt durch die horizontale Halbseite.

:::dimostrazione
Für $x\geq a$ ist die obere Koordinate $y=\dfrac{b}{a}\sqrt{x^2-a^2}$. Die vertikale Lücke zwischen der steigenden Linie und dem Teil der Kurve ist positiv. Multiplikation durch das Konjugat gibt
$$
\begin{aligned}
\frac{b}{a}x-\frac{b}{a}\sqrt{x^2-a^2}
&=\frac{b}{a}\left(x-\sqrt{x^2-a^2}\right)\\
&=\frac{ab}{x+\sqrt{x^2-a^2}} .
\end{aligned}
$$
Da $x$ ohne Bindung wächst, wächst der Nenner ohne Bindung und die Lücke nähert sich Null. Symmetrie gibt die anderen drei Teile der Kurve, zwei für jede Zeile. Durch das Umdrehen der Koordinaten wird das horizontale Gehäuse in das vertikale Gehäuse verwandelt und die Hänge durch ihre Wechselflächen ersetzt.
:::
::::

:::esempio{titolo="Von Diagonalen zum Diagrammentwurf"}
Für $\dfrac{x^2}{9}-\dfrac{y^2}{4}=1$ reicht das Rechteck von $x=-3$ bis $x=3$ und von $y=-2$ bis $y=2$. Die aufsteigende Diagonale durchquert die Mitte und $(3,2)$, so dass ihre Steigung $\dfrac{2}{3}$ beträgt. Die Eckpunkte sind $(\pm3,0)$, und von dort aus nähern sich die Äste den erweiterten Diagonalen. A $x=6$ der obere Punkt bestellte $2\sqrt3$, während die wachsende Gerade $4$ bestellte. Die vertikale Lücke ist immer noch positiv, wie der rationalisierte Ausdruck vorhersagt.

::grafico{f="2*sqrt(x^2-9)/3;-2*sqrt(x^2-9)/3;2*x/3;-2*x/3" xmin=-8 xmax=8 ymin=-6 ymax=6 uguale=1 punti="-3,0,pieno,V_1;3,0,pieno,V_2" segmenti="-3,-2,3,-2;3,-2,3,2;3,2,-3,2;-3,2,-3,-2;6,3.464101615,6,4" legenda="y=\dfrac{2}{3}\sqrt{x^2-9};y=-\dfrac{2}{3}\sqrt{x^2-9};y=\dfrac23x;y=-\dfrac23x" titolo="Das Rechteck bestimmt die Steigungen der Diagonalen. Die Scheitelpunkte liegen auf den Hyperbelästen."}

:::

:::esempio{titolo="Gleiche Asymptotische und Öffnung auf verschiedenen Achsen"}
Betrachten wir $\dfrac{x^2}{9}-\dfrac{y^2}{4}=1$ und $\dfrac{y^2}{4}-\dfrac{x^2}{9}=1$. Die beiden Nenner bleiben mit den gleichen Koordinaten, so dass das Referenz-Rechteck gleich bleibt. Für beide Gleichungen sind die Diagonalen $y=\pm\dfrac23x$. Im ersten ist der positive Term der $x$ Term, und die Eckpunkte liegen auf den $x$-Achsen $3$ Einheiten aus dem Mittelpunkt. Im zweiten ist der positive Term der $y$ Term, und die Eckpunkte liegen auf den $y$-Achsen $2$ Einheiten aus dem Mittelpunkt.

Das gleiche Geradenpaar grenzt also zwei verschiedene Regionenpaare. Die Rekonstruktion der Hyperbel aus ihren Asymptote allein lässt noch seine Orientierung und Skala zu bestimmen. Im horizontalen Fall z.B. fixiert die Steigung $\dfrac23$ das Verhältnis $\dfrac ba$, aber $a=3$, $b=2$ und $a=6$, $b=4$ geben die gleichen Geraden an. Ein bekannter Scheitelpunkt oder Punkt ermöglicht die Festlegung der Skala.

::grafico{f="2*sqrt(x^2-9)/3;-2*sqrt(x^2-9)/3;2*sqrt(1+x^2/9);-2*sqrt(1+x^2/9)" xmin=-7 xmax=7 ymin=-6 ymax=6 uguale=1 punti="-3,0;3,0;0,2;0,-2" segmenti="-7,-4.666666667,7,4.666666667;-7,4.666666667,7,-4.666666667" legenda="y=\dfrac23\sqrt{x^2-9};y=-\dfrac23\sqrt{x^2-9};y=2\sqrt{1+\dfrac{x^2}{9}};y=-2\sqrt{1+\dfrac{x^2}{9}}" titolo="Dieselben Diagonalen begrenzen die waagerecht und die senkrecht verlaufenden Äste."}

:::

## Punkte, Geraden und Schnittpunkte

:::teorema{#punti titolo="Vertikale und horizontale Abschnitte"}
Um die Punkte mit Abscissa $s$ auf einer horizontalen Hyperbel zu finden, ersetzen $x=s$ um $y^2=b^2(\dfrac{s^2}{a^2}-1)$ zu erhalten. Das Vorzeichen der rechten Seite bestimmt die Anzahl der Punkte.

- Wenn $|s|<a$, die rechte Seite negativ ist und es keinen Schnittpunkt gibt.
- Wenn $|s|=a$, die einzige Koordinaten $0$ und der Punkt ist ein Scheitelpunkt.
- Wenn $|s|>a$, die beiden Koordinaten haben entgegengesetzte Vorzeichen und die Punkte liegen auf dem gleichen Zweig.

Eine horizontale Gerade $y=t$ dagegen produziert $x^2=a^2(1+\dfrac{t^2}{b^2})>0$. In diesem Fall gibt es auf jedem Ast in jeder Höhe einen Punkt. Die Punkte können aus der Gleichung oder gesehen werden, wo die Gerade den Graphen durchquert.
:::

:::esempio{titolo="Ein vertikales Seil und seine Länge"}
Betrachten wir die Hyperbel $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$ und die Gerade $x=5$. Da $5>3$ erwarten wir zwei Punkte auf dem richtigen Zweig. Die Abszisse wird ersetzt
$$
\begin{aligned}
\frac{y^2}{16}&=\frac{25}{9}-1=\frac{16}{9}\\
y^2&=\frac{256}{9}\\
y&=\pm\frac{16}{3}.
\end{aligned}
$$
Die Punkte haben die gleiche Abszisse, so dass ihre Entfernung ist der Unterschied zwischen ihren Koordinaten, $\dfrac{32}{3}$. Die Strecke, das sie verbindet, ist ein **Chord** der Hyperbel mit Mittelpunkt $(5,0)$.

::grafico{f="4*sqrt(x^2-9)/3;-4*sqrt(x^2-9)/3" xmin=-6 xmax=7 ymin=-7 ymax=7 uguale=1 punti="5,5.333333333,pieno,A;5,-5.333333333,pieno,B;-3,0;3,0" segmenti="5,-5.333333333,5,5.333333333" legenda="y=\dfrac43\sqrt{x^2-9};y=-\dfrac43\sqrt{x^2-9}" titolo="Die Sehne $AB$ gehört zum rechten Ast und hat die Länge $\dfrac{32}{3}$."}

:::

:::attenzione
Für eine schräge Linie, ersetzen $y=mx+q$ und überprüfen Sie den Grad der resultierenden Gleichung. Mit $x^2-y^2=1$ und $y=x+1$, z.B. die $x^2$ Bedingungen stornieren und $-2x-1=1$ bleibt. Der einzige Punkt ist $(-1,0)$. Die Gerade ist parallel zu einer Asymptote und seine einzige Kreuzung kommt aus einer linearen Gleichung. Die Tangente am Scheitelpunkt $(-1,0)$ ist die vertikale Gerade $x=-1$.
:::

::::teorema{titolo="Hinter den Mittelpunkte"}
Eine Gerade $y=mx$ für die Mitte der horizontalen Hyperbel trifft die Äste an zwei Stellen, wenn $|m|<\dfrac ba$. Wenn $|m|\geq\dfrac ba$ gibt es keine gemeinsamen Punkte. Dieses Kriterium klassifiziert Geraden durch den Ursprung, ohne vorher Koordinaten zu finden.

:::dimostrazione
Die Substitution der Koordinaten der Geraden in der Hyperbel-Gleichung ergibt
$$
x^2\left(\frac{1}{a^2}-\frac{m^2}{b^2}\right)=1.
$$
Der Koeffizient von $x^2$ muss positiv sein, damit ein Quadrat einer positiven Zahl entspricht. Dies entspricht $m^2<\dfrac{b^2}{a^2}$. Die beiden Wurzeln haben entgegengesetzte Vorzeichen und geben Punkte auf verschiedenen Zweigen. Bei gleicher Höhe ist die linke Seite für jeden $x$ gleich Null, also trifft weder Asymptote die Kurve. Bei Steigungen größerer Größenordnung ist die linke Seite immer nicht positiv.
:::
::::

:::esempio{titolo="Eine Sektensäge und eine externe Gerade"}
Für $x^2-y^2=4$ gibt die Gerade $y=\dfrac{x}{2}$ $\dfrac34x^2=4$, also $x=\pm\dfrac{4}{\sqrt3}$ und $y=\pm\dfrac{2}{\sqrt3}$, mit passenden Schildern. Die Gerade $y=2x$ gibt stattdessen $-3x^2=4$, die keine reellen Lösungen hat. Das gleiche Ergebnis folgt, indem die beiden Pisten mit der absoluten Asymptote-Schräge von $1$ verglichen werden.

::grafico{f="sqrt(x^2-4);-sqrt(x^2-4);x/2;2*x" xmin=-5 xmax=5 ymin=-5 ymax=5 uguale=1 punti="-2,0;2,0;-2.309401077,-1.154700538,pieno,A;2.309401077,1.154700538,pieno,B" legenda="y=\sqrt{x^2-4};y=-\sqrt{x^2-4};y=\dfrac x2;y=2x" titolo="Die weniger steile Gerade schneidet beide Äste."}
:::

## Gleichseitige Hyperbel

:::definizione{#equilatera titolo="Rechteckige Asymptoten und konstantes Produkt"}
Hyperbel ist **equilata**, wenn die beiden Halbachsen die gleiche Länge haben. Die Hänge seiner Asymptoten sind dann $\pm1$, so dass die Geraden senkrecht sind. Die neuen Achsen geben die Form $uv=K$ mit $K\ne0$ mit den Asymptoten. Für $x^2-y^2=a^2$ können wir beispielsweise $u=\dfrac{x+y}{\sqrt2}$ und $v=\dfrac{x-y}{\sqrt2}$ wählen. Die Koordinaten werden entlang zwei senkrechten Richtungen mit der gleichen Skala gemessen, und ihr Produkt ist
$$
uv=\frac{(x+y)(x-y)}{2}=\frac{a^2}{2}.
$$
In Koordinaten $x,y$, basierend auf den Asymptoten, entspricht die Form $xy=K$ $y=\dfrac{K}{x}$ für $x\ne0$. Wenn $K>0$, die Koordinaten haben das gleiche Vorzeichen und die Zweige liegen im ersten und dritten Quadranten. Wenn $K<0$, die Zeichen sind entgegengesetzt und die Zweige liegen im zweiten und vierten Quadranten.
:::

:::esempio{titolo="Ein Punkt bestimmt das Produkt"}
Für eine rechteckige Hyperbel mit den Koordinatenachsen als Asymptoten ergibt der Punkt $P=(-2,3)$ $K=(-2)\cdot3=-6$. Die Kurve ist daher $xy=-6$. Die Projektion $P$ auf die beiden Achsen ergibt ein Rechteck mit Seitenlängen $2$ und $3$. Für jeden anderen Punkt der Kurve sind die Seitenlängen $|x|$ und $|y|$ und die Fläche bleibt $|xy|=6$. Die Gleichung kann daher als Konstanten-Fläche-Zustand gelesen werden.
:::

:::osservazione
Für $xy=-6$ haben die Punkte $(-2,3)$ und $(-3,2)$ das gleiche Produkt und liegen auf demselben Zweig. Die entsprechenden Rechtecke mit Seiten parallel zu den Achsen haben beide Fläche $6$. Die Entfernung vom Ursprung variiert. Zum Beispiel erfüllt $(-1,6)$ noch die Gleichung, aber ist $\sqrt{1+36}=\sqrt{37}$ Einheiten vom Ursprung, während $(-2,3)$ $\sqrt{13}$ Einheiten entfernt ist. Die Bedingung des konstanten Produkts zwingt die Fläche der Rechtecke, so dass die Entfernung von der Herkunft frei. Der Strahl entlang $y=-x$ trifft auf diesen Ast bei $x=-\sqrt6$, wo beide Seiten des Rechtecks Länge $\sqrt6$ haben. An dieser Stelle ist das Rechteck ein Quadrat.

::grafico{f="-6/x" xmin=-6 xmax=6 ymin=-5 ymax=6 uguale=1 punti="-2,3,pieno,P;-3,2,pieno,Q" segmenti="-2,0,-2,3;-2,3,0,3;-3,0,-3,2;-3,2,0,2" legenda="y=-\dfrac6x" titolo="Die durch $P$ und $Q$ bestimmten Rechtecke haben vertauschte Seitenlängen und denselben Flächeninhalt."}
:::

## Hyperbeln mit verschobenem Mittelpunkt

:::teorema{#traslata titolo="Mitte, Scheitelpunkt und Asymptome"}
Um den Mittelpunkt bei $C=(h,k)$ zu platzieren, messen Sie Koordinaten relativ zu $C$. $x-h$ ersetzt $x$ und $y-k$ ersetzt $y$ in der Gleichung zentriert am Ursprung. Insbesondere wird die horizontale Form
$$
\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,
\qquad
y-k=\pm\frac{b}{a}(x-h) .
$$
Die zweite Formel gibt den beiden Geraden durch $C$ mit den ursprünglichen Hängen. Die Eckpunkte sind $(h\pm a,k)$ und die Brennpunkte $(h\pm c,k)$. Da eine Translation alle Distanzen behält, behält sie auch $a$, $b$, $c$ und Exzentrizität. Tauschen Sie für die vertikale Form die Rollen der relativen Koordinaten aus und legen Sie die Eckpunkte und die Brennpunkte auf die Gerade $x=h$.
:::

:::esempio{titolo="Der Mittelpunkt durch die Vervollständigung der Quadrate erkennen"}
Betrachten wir $4x^2-9y^2-8x-36y-68=0$. Faktor der Koeffizient von jedem Paar von Termen in der gleichen Variable, einschließlich des Zeichens von $-9$. Dann füllen Sie die Quadrate.
$$
\begin{aligned}
4(x^2-2x)-9(y^2+4y)&=68\\
4\big((x-1)^2-1\big)-9\big((y+2)^2-4\big)&=68\\
4(x-1)^2-9(y+2)^2&=36\\
\frac{(x-1)^2}{9}-\frac{(y+2)^2}{4}&=1 .
\end{aligned}
$$
Sie geben $C=(1,-2)$ und $a=3$. Die Eckpunkte sind $(-2,-2)$ und $(4,-2)$. Die Asymptoten sind $y+2=\pm\dfrac23(x-1)$, so dass den Mittelpunkt die Abschnitte der Geraden ändert und ihre Hänge bewahrt.
:::

:::esempio{titolo="Der Mittelpunkt von der Kreuzung von den Asymptoten wieder aufbauen"}
Betrachten Sie eine horizontale Hyperbel mit Asymptoten $y=2x+1$ und $y=-2x+9$. Die Geraden treffen sich, wo $2x+1=-2x+9$. Das gibt $x=2$ und $y=5$, also ist den Mittelpunkt $(2,5)$. Die absolute Steigung ergibt $\dfrac ba=2$. Angenommen, die Hyperbel geht auch durch $P=(5,5)$. Da $P$ die gleiche Ordination wie den Mittelpunkt hat, verschwindet der negative Term und $P$ ist ein Scheitelpunkt. Seine Abszisse unterscheidet sich durch $3$, also $a=3$ und $b=6$.

$$
\frac{(x-2)^2}{9}-\frac{(y-5)^2}{36}=1 .
$$

Die Punktbedingung fixiert die Skala beider Längen. Um beide Pisten zu überprüfen, schreiben Sie $y-5=\pm2(x-2)$ und erweitern Sie jeden Fall. Diese reproduziert die beiden ursprünglichen Geraden, beide bis $(2,5)$.

::grafico{f="5+2*sqrt((x-2)^2-9);5-2*sqrt((x-2)^2-9);2*x+1;-2*x+9" xmin=-5 xmax=9 ymin=-7 ymax=16 uguale=1 punti="2,5,vuoto,C;-1,5;5,5,pieno,P" legenda="y=5+2\sqrt{(x-2)^2-9};y=5-2\sqrt{(x-2)^2-9};y=2x+1;y=-2x+9" titolo="Der Mittelpunkt ist der Schnittpunkt der Geraden. Der waagerechte Abstand von $C$ bis $P$ legt den Maßstab fest."}
:::

## Gebrochen-lineare Funktion

::::teorema{#omografica titolo="Translierte Form des gegenseitigen Lernens"}
$a,b,c,d$ sind die Koeffizienten von $f(x)=\dfrac{ax+b}{cx+d}$, mit $c\ne0$. Sein Gebiet ist durch $cx+d\ne0$ gegeben. Wenn $ad-bc\ne0$, entspricht die Graphengleichung
$$
(x-h)(y-k)=K,\qquad
h=-\frac dc,\qquad k=\frac ac,\qquad K=\frac{bc-ad}{c^2}.
$$
Der Graph ist daher eine rechteckige Hyperbel mit $(h,k)$ mit Asymptome $x=h$ und $y=k$. Die Domäne schließt $h$ und die Reichweite $k$ aus. Das Vorzeichen $K$ bestimmt, welche Regionen im Verhältnis zu den Asymptoten die beiden Zweige enthalten.

:::dimostrazione
Um den konstanten Teil abzutrennen, schreiben Sie den Zähler als Vielfaches des Nenners plus einer Konstante. Für $x\ne-\dfrac dc$ wird
$$
\begin{aligned}
\frac{ax+b}{cx+d}
&=\frac{\frac ac(cx+d)+b-\frac{ad}{c}}{cx+d}\\[4pt]
&=\frac ac+\frac{bc-ad}{c^2}\,\frac{1}{x+\frac dc}.
\end{aligned}
$$
Die Vervielfachung $y-\dfrac ac$ durch $x+\dfrac dc$ hinterlässt die Konstante $K$. Da $K\ne0$ kann das Produkt nicht mehr gleich Null sein und die Geraden $x=h$ und $y=k$ sind vom Diagramm ausgeschlossen. Dagegen wird jeder $y\ne k$ für $x=h+\dfrac{K}{y-k}$.
:::
::::

:::esempio{titolo="Asymptoten und Schnittwunden mit Achsen"}
Für $f(x)=\dfrac{2x+3}{x-1}$ ergibt die Identität $2x+3=2(x-1)+5$ $f(x)=2+\dfrac{5}{x-1}$. So $h=1$, $k=2$ und $K=5$. Die Unterschiede $x-1$ und $y-2$ haben das gleiche Vorzeichen, so dass ein Zweig über und rechts von der Mitte und der andere unten und links liegt. Das Einstellen $y=0$ gibt $2x+3=0$, wobei die Domäne die Lösung $x=-\dfrac32$ zugibt. Die Einstellung $x=0$ ergibt $y=-3$. Die Achsenabschnittmengen betragen daher $\left(-\dfrac32,0\right)$ und $(0,-3)$.

::grafico{f="2+5/(x-1)" xmin=-5 xmax=7 ymin=-5 ymax=9 uguale=1 asintoti="x=1;y=2" punti="1,2,vuoto,C;-1.5,0,pieno,A;0,-3,pieno,B" titolo="Die Asymptoten teilen die Ebene in vier Bereiche. Die Äste liegen dort, wo die Koordinaten bezüglich des Mittelpunkts dasselbe Vorzeichen haben."}

:::

:::attenzione
Wenn $ad-bc=0$, der gegenseitige Term verschwindet. $\dfrac{6x-12}{3x-6}=2$ hält zum Beispiel für $x\ne2$, weil der Faktor $x-2$ auf der ursprünglichen Domäne abgebrochen wird. Der Graph ist die horizontale Gerade $y=2$, wobei der Punkt $(2,2)$ entfernt wird. In diesem Fall ergibt die Domainbeschränkung ein Loch, während sie mit $K\ne0$ ein vertikales Asymptote ergibt.
:::

:::esempio{titolo="Das Zeichen und die Anteile einer homographischen Funktion lesen"}
Für $f(x)=3-\dfrac4{x+2}$ ist der Graph für $x\ne-2$ definiert und der Bereich schließt den Wert $3$ aus. Die Unterschiede $x+2$ und $f(x)-3$ weisen entgegengesetzte Vorzeichen auf. Für $x<-2$ liegt das Diagramm also über $y=3$, für $x>-2$ dagegen unter. Seine Position im Verhältnis zur $x$-Achse hängt vom Vorzeichen $f(x)$ ab, das eine separate Berechnung erfordert.

$$
f(x)=\frac{3(x+2)-4}{x+2}=\frac{3x+2}{x+2}.
$$

Numerator und Nenner ändern Zeichen in $-\dfrac23$ und in $-2$. Zwischen diesen Werten ist der Zähler negativ und der positive Nenner, also $f(x)<0$ genau für $-2<x<-\dfrac23$. Um herauszufinden, wo die Grafik $1$ hat, löst sich $3-\dfrac4{x+2}=1$, von denen $x+2=2$ und $x=0$. Der Punkt $(0,1)$ gehört zum rechten Zweig, unter der nicht die Quote $3$.

::grafico{f="3-4/(x+2)" xmin=-6 xmax=5 ymin=-5 ymax=9 uguale=1 asintoti="x=-2;y=3" punti="-2,3,vuoto,C;-0.666666667,0,pieno,Z;0,1,pieno,P" titolo="Der rechte Ast liegt stets unterhalb von $y=3$. Nur der Abschnitt zwischen der senkrechten Asymptote und $Z$ liegt unter der $x$-Achse."}
:::
