---
titolo: "Parabeln und quadratische Sachaufgaben"
sommario: "Vom Brennpunkt zum Graphen mit Beispielen zu Scheitelpunkt, Schnittpunkten, Tangenten und Maximierungsaufgaben."
---

## Brennpunkt, Leitlinie und Symmetrieachse

:::definizione{#fuoco titolo="Brennpunkte und Leitgeraden"}
Die **Parabel** ist die Menge aller Punkte der Ebene, die von einem festen Punkt $F$, dem Brennpunkt, und einer festen Geraden $d$, der Leitgeraden, gleich weit entfernt sind. Der Brennpunkt liegt nicht auf der Leitgeraden. Den Abstand von $d$ misst man entlang der Senkrechten zu $d$ durch den betrachteten Punkt.

Wenn $d$ horizontal ist, ist die vertikale für $F$ die Symmetrieachse des Parabel. Wenn man mit $h$ die Asse scissa und mit $k$ die Höhenbestellung anführt, kann man das Brennpunkte wie $F(h,k+p)$ und die Leitgeraden wie $y=k-p$ schreiben. Die Zahl $p\ne 0$ ist die vertikale Verschiebung vom Scheitelpunkt $V(h,k)$ ins Brennpunkte. Im Betrag ist auch der Abstand von $V$ zur Leitgeraden.
:::

::::teorema{#equazione-distanze titolo="Gleichung von Entfernungen"}
Mit $F(h,k+p)$ und $d:y=k-p$ ist die Gleichung der Parabel
$$
(x-h)^2=4p(y-k).
$$
Da $(x-h)^2\ge 0$ je $p>0$ Punkt $y\ge k$ und $p<0$ $y\le k$ Punkte erreicht. Auf der Achse $x=h$ erhalten wir $y=k$, so dass der Scheitelpunkt der einzige Punkt der Parabel auf dieser Achse ist.

:::dimostrazione
Für einen Punkt $P(x,y)$, schreiben Sie die beiden Entfernungen und quadrieren sie. Beide Entfernungen sind nicht negativ, also ist die Gleichheit der Quadrate der ursprünglichen Gleichheit gleich.
$$
\begin{aligned}
\sqrt{(x-h)^2+(y-k-p)^2}&=|y-k+p|\\[6pt]
(x-h)^2&=(y-k+p)^2-(y-k-p)^2\\[6pt]
&=4p(y-k).
\end{aligned}
$$
$x=h+s$ oder $x=h-s$ zu ersetzen, macht das Quadrat links gleich $s^2$. Die beiden x-Koordinaten im gleichen Abstand zur Achse haben somit die gleiche y-Koordinate.
:::
::::

:::esempio{titolo="Vom Design zur Gleichung"}
$F(0,1)$ und $d:y=-1$. Der Scheitelpunkt liegt auf halbem Weg zwischen $F$ und $D(0,-1)$, wo die Achse auf den Directrix trifft, also $V=(0,0)$ und $p=1$. Die Gleichung ist $x^2=4y$. Der Punkt $P(2,1)$ gehört zur Kurve, weil $2^2=4\cdot 1$. Das horizontale Strecke $PF$ und das senkrechte von $P$ bis zum Directrix haben beide Länge $2$.

::grafico{f="x^2/4;-1" legenda="y=\dfrac{x^2}{4};y=-1" xmin=-4 xmax=5 ymin=-2 ymax=4.5 uguale=1 punti="0,1,pieno,F;0,0,pieno,V;0,-1,pieno,D;2,1,pieno,P;2,-1,pieno,H" segmenti="0,1,2,1;2,-1,2,1" titolo="Die Abstände PF und PH sind gleich, weil P auf der Parabel liegt"}
:::

:::esempio{titolo="Die Leitgerade über dem Brennpunkte"}
$F(1,-2)$ und $d:y=2$. Die Achse ist die vertikale Gerade durch den Brennpunkt, also $x=1$. Es trifft die Leitgerade um $D(1,2)$. Der Scheitelpunkt ist gleich weit von $F$ und $D$ entlang dieser Achse, so dass seine Höhe der Durchschnitt von $-2$ und $2$ ist. Man erhält $V(1,0)$. Der Parameter $p$ ist die signierte Verschiebung vom Scheitelpunkt zum Brennpunkt, also hier ist es $-2$ und die Gleichung ist $(x-1)^2=-8y$.

Um zu überprüfen, wie sich die Parabel öffnet, finden Sie einen Punkt in der Höhe des Brennpunkts. Die Einstellung $y=-2$ gibt $(x-1)^2=16$ an, so dass die möglichen x-Koordinaten $-3$ und $5$ sind. Für $P(5,-2)$ hat das horizontale Strecke bis $F$ Länge $5-1=4$. Das vertikale Strecke von $P$ bis zur Leitgerade hat eine Länge von $2-(-2)=4$. Die Kurve verläuft somit auf der Brennpunkteite durch $P$. Die gleiche Gleichung schließt positive Höhen aus, weil für $y>0$ seine rechte Seite negativ wäre.

::grafico{f="-(x-1)^2/8;2" legenda="y=-\dfrac{(x-1)^2}{8};y=2" xmin=-4 xmax=7 ymin=-4 ymax=3 uguale=1 segmenti="1,-2,5,-2;5,-2,5,2" punti="1,-2,pieno,F;1,0,pieno,V;1,2,pieno,D;5,-2,pieno,P;5,2,pieno,H; -3,-2" titolo="Der Brennpunkt liegt unter dem Scheitelpunkt. Die Strecken von P nach F und von P senkrecht zur Leitgeraden sind beide 4 Einheiten lang"}
:::

## Vom Trinom zur Scheitelpunktform

::::teorema{#vertice titolo="Quadratische Ergänzung"}
Für $y=ax^2+bx+c$ mit $a\ne 0$, kann Trinom wie $a(x-h)^2+k$ geschrieben werden. In dieser Form $V=(h,k)$ und die Symmetrieachse ist $x=h$. Mit $\Delta=b^2-4ac$ wird der Diskriminierungshelfer angegeben, und es wird
$$
h=-\frac{b}{2a},
\qquad
k=c-\frac{b^2}{4a}=-\frac{\Delta}{4a}.
$$
Das Schild von $a$ gibt die Richtung an, in die sich die Parabel öffnet. Wenn $a>0$, die kleinste y-Koordinate $k$ beträgt. Wenn $a<0$, die größte y-Koordinate $k$ ist. In beiden Fällen tritt der Extremwert bei $x=h$ auf.

:::dimostrazione
Es wird $a$ in $x$ ausgedrückt, um ein Quadrat mit einem Koeffizienten von $1$ vor $x^2$ zu erhalten. Im Quadrat $(x+u)^2$ ist der Koeffizient $x$ $2u$. Um $\dfrac{b}{a}$ zu erhalten, nehmen Sie $u=\dfrac{b}{2a}$.
$$
\begin{aligned}
ax^2+bx+c
&=a\left(x^2+\frac{b}{a}x\right)+c\\[6pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2
-\left(\frac{b}{2a}\right)^2\right]+c\\[6pt]
&=a\left(x+\frac{b}{2a}\right)^2
+c-\frac{b^2}{4a}.
\end{aligned}
$$
Das Quadrat ist nur Null, wenn $x=-\dfrac{b}{2a}$. Dies ist also der Punkt, an dem der Quadratisch seinen extremen Wert erreicht.
:::
::::

:::esempio{titolo="Eine Parabel nach unten"}
Für $y=-2x^2+8x-5$, Faktor $-2$ aus den Termen in $x$ und fügen Sie $4$, um das Quadrat zu bilden. Die gleiche Menge vor der Verteilung des Faktors $-2$ subtrahieren.
$$
\begin{aligned}
y&=-2(x^2-4x)-5\\
 &=-2\bigl[(x-2)^2-4\bigr]-5\\
 &=-2(x-2)^2+3.
\end{aligned}
$$
Daraus folgt, dass $V=(2,3)$. Im Abstand von $1$ von der Achse, d. h. $x=1$ und $x=3$, ist der Term $-2(x-2)^2$ $-2$ wert, und die Punkte haben beide $1$ bestellt. Die gleiche Gleichheit gilt für jedes Paar symmetrischer x-Koordinaten. Da $a=-2$ gibt die Brennpunkt-Leitgeraden-Form $p=\dfrac{1}{4a}=-\dfrac18$ an. Der Brennpunkt liegt daher unter dem Scheitel und dem direkten Rand darüber.

::grafico{f="-2*(x-2)^2+3" xmin=-0.5 xmax=4.5 ymin=-8 ymax=4.5 punti="1,1,pieno,A;2,3,pieno,V;3,1,pieno,B" asintoti="x=2" titolo="A und B haben dieselbe Ordinate, weil ihre Abszissen jeweils den Abstand 1 von der Symmetrieachse haben"}
:::

:::esempio{titolo="Gleiche Konkavität, verschiedene Öffnungen"}
Die Parabel $y=x^2$ und $y=4x^2$ haben beide einen Scheitelpunkt am Ursprung und sind nach oben geöffnet. In der Höhe $y=1$ trifft die erste die horizontale Gerade bei den x-Koordinaten $-1$ und $1$. Für die zweite, $4x^2=1$, so dass die x-Koordinaten $-\dfrac12$ und $\dfrac12$. In gleicher Höhe ist die zweite Sehne halb so breit. Der Koeffizient von $x^2$ ist in beiden Gleichungen positiv. Der Unterschied in der Blende ergibt sich aus seinem Betrag.
:::

:::osservazione
In $f(x)=a(x-h)^2+k$ ist die Menge $(x-h)^2$ das Quadrat des Abstands von der Achse. Auf der linken Seite der Achse verringert sich dieser Abstand, wenn $x$ in Richtung $h$ steigt. Rechts von der Achse steigt, wenn $x$ von $h$ entfernt wird. Bei $a>0$ folgen die Koordinaten dem gleichen Muster, so dass die Funktion bei $x\le h$ abnimmt und bei $x\ge h$ zunimmt. Mit $a<0$ kehrt die Multiplikation um $a$ den Vergleich um und gibt die entgegengesetzte Monotonie.

So sind beispielsweise für $f(x)=-3(x-4)^2+2$ die Punkte an x-Koordinaten $3$ und $5$ jeweils $1$ Einheiten von der Achse entfernt. Ihre Koordinaten sind $-1$ und $f(4)=2$. Die Ordinate steigt zwischen $3$ und $4$ und fällt zwischen $4$ und $5$. Die gleichen Koordinaten an den Endpunkten von $[3,5]$ spiegeln die Symmetrie wider, obwohl die Koordinaten innerhalb des Intervalls variieren. Dies hilft zu erkennen, wann es ausreicht, die Endpunkte zu vergleichen und wann der Scheitelpunkt auch ausgewertet werden muss.
:::

::::teorema{#punti-stessa-ordinata titolo="Achse von zwei Punkten zur gleichen Höhe"}
Sowohl $f(x)=ax^2+bx+c$ mit $a\ne0$. Wenn $u$ und $v$ verschiedene x-Koordinaten und $f(u)=f(v)$ sind, ist die Symmetrieachse bei $\dfrac{u+v}{2}$. Dies ermöglicht es Ihnen, den Scheitelpunkt zu finden, wenn die Grafik oder eine Tabelle zwei Punkte in der gleichen Höhe zeigen, auch wenn beide außerhalb der Achse $x$ liegen.

:::dimostrazione
Die beiden Werte von $f$ werden subtrahieren, um den Faktor $v-u$ zu isolieren.
$$
\begin{aligned}
0 &= f(v)-f(u)\\
  &= a(v^2-u^2)+b(v-u)\\
  &= (v-u)\bigl(a(u+v)+b\bigr).
\end{aligned}
$$
Da $v-u\ne0$ ist der zweite Faktor Null. So $\dfrac{u+v}{2}=-\dfrac{b}{2a}$, das ist die x-Koordinate der Achse.
:::
::::

:::esempio{titolo="Die quadratische Koeffizient aus drei Werten"}
Es ist bekannt, dass $f(0)=f(4)=1$ und $f(2)=-3$. Die ersten beiden Werte geben die Achse $x=2$ an. Die dritte ist die Koordinaten auf der Achse selbst, so dass die direkteste Form ist $f(x)=a(x-2)^2-3$. Die Bedingung $f(0)=1$ gibt $1=4a-3$, also $a=1$. Die andere X-Koordinate zu ersetzen, ergibt $f(4)=(4-2)^2-3=1$, wie erforderlich. Die Punkte bei $0$ und $4$ sind zwei Einheiten von der Achse. In der Formel ist das Quadrat dieses Abstandes $4$, gleich dem Anstieg von $-3$ bis $1$.

::grafico{f="(x-2)^2-3;1" xmin=-1 xmax=5 ymin=-4.1 ymax=5.3 asintoti="x=2" punti="0,1,pieno,A;4,1,pieno,B;2,-3,pieno,V" titolo="Die waagerechte Sehne AB bestimmt die durch ihren Mittelpunkt verlaufende Symmetrieachse"}
:::

## Nullstellen, Achsenabschnitt und Vorzeichen

:::teorema{#zeri titolo="Schnitte mit Achsen"}
Das Diagramm von $f(x)=ax^2+bx+c$ mit $a\ne 0$ trifft Achse $y$ in $(0,c)$, weil in diesem Punkt $x=0$. Die Punkte der Achse $x$ haben nichts bestellt, also sind ihre Abszisse die wirklichen Lösungen von $f(x)=0$.

- Wenn $\Delta>0$, die Grafik trifft die Achse $x$ an zwei verschiedenen Stellen. Wenn $x_1<x_2$ ihre x-Koordinaten sind, dann $f(x)=a(x-x_1)(x-x_2)$. Das Vorzeichen $f$ stimmt mit dem von $a$ außerhalb $[x_1,x_2]$ überein und ist zwischen den Wurzeln gegenübergestellt.
- Wenn $\Delta=0$, die Grafik die Achse $x$ im Scheitelpunkt berührt. Der Quadratisch ist $a(x-h)^2$, also hat er das Vorzeichen $a$ für jeden $x\ne h$.
- Wenn $\Delta<0$ das Diagramm vollständig über der Achse $x$ bleibt, wenn $a>0$ unterhalb der Achse $a<0$ liegt. $k=-\dfrac{\Delta}{4a}$ hat nämlich das gleiche Vorzeichen wie $a$, und $a(x-h)^2$ hat entweder dieses Zeichen oder ist gleich Null.
:::

:::esempio{titolo="Eine Ungleichung auf dem Diagramm gelesen"}
Es wird $x^2-4x+3\le 0$ gelöst. Die Zerteilen $x^2-4x+3=(x-1)(x-3)$ liefert die Nullstellen $1$ und $3$. Bei $x<1$ sind die beiden Faktoren negativ, so dass das Produkt positiv ist. Für $1<x<3$ Faktoren haben das Gegenteil Zeichen und das Produkt ist negativ. Bei $x>3$ sind die beiden Faktoren positiv. Da die Ungleichung auch Gleichheit zulässt, ist die Lösung $[1,3]$.

Die x-Koordinate des Scheitelpunkts ist der Mittelpunkt der beiden Wurzeln, nämlich $2$. $x=2$ ersetzt, ergibt die y-Koordinate $-1$. Das Diagramm zeigt die Wurzeln, das Zeichen und den minimalen Wert zusammen.

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=8 punti="1,0;3,0;2,-1,pieno,V;0,3" titolo="Im abgeschlossenen Intervall [1, 3] liegt der Graph auf oder unter der x-Achse"}
:::

:::attenzione
Die Gleichung $(x-2)^2=0$ hat die einzige Lösung $2$, die eine doppelte Wurzel ist. Der Graph von $y=(x-2)^2$ berührt die Achse bei $(2,0)$. Da das Quadrat auf beiden Seiten positiv ist, bleibt das Zeichen für $x\ne2$ positiv.
:::

:::esempio{titolo="Wie viele Schnitte bei unterschiedlichen Parametern"}
Betrachten wir $f_q(x)=(x-1)^2+q$ mit real $q$. Der Parameter $q$ ist die minimale Koordinate der Parabel. Die Verschiebung nach oben oder unten ändert daher die Anzahl der Nullen, während die Achse $x=1$ bleibt. Die Lösung $f_q(x)=0$ ergibt $(x-1)^2=-q$. Der Abstand von der Achse an der Lösung hängt vom $-q$ ab.

- Wenn $q=-1$, der Abstand $1$, ergibt x-Koordinaten $0$ und $2$. Zwischen ihnen ist das Quadrat weniger als $1$, also $f_{-1}(x)<0$.
- Wenn $q=0$, ist die Entfernung Null. Der einzige gemeinsame Punkt ist $V(1,0)$ und die Achse $x$ ist tangent.
- Wenn $q=2$, das Quadrat würde $-2$ entsprechen müssen. Der Graph bleibt über der Achse und jede Koordinate mindestens $2$.

Die Ausweitung und Berechnung des Diskriminanten ergibt die gleichen drei Fälle, weil $b=-2$, $a=1$ und $c=1+q$ $\Delta=-4q$ geben. Die Scheitelpunktform zeigt den Effekt der vertikalen Verschiebung direkt.

::grafico{f="(x-1)^2-1;(x-1)^2;(x-1)^2+2" xmin=-2 xmax=4 ymin=-2.4 ymax=6.5 punti="0,0;2,0;1,0" titolo="Bei gleicher senkrechter Symmetrieachse gibt es zwei Schnittpunkte, einen Berührpunkt oder keinen gemeinsamen Punkt mit der x-Achse"}
:::

## Gleichung aus den Angaben bestimmen

:::teorema{#equazione titolo="Scheitelpunkt und Punkt"}
Wenn eine Parabel mit einer vertikalen Achse einen Scheitelpunkt $V(h,k)$ hat und $P(x_P,y_P)$ mit $x_P\ne h$ durchläuft, beginnen Sie mit $y=a(x-h)^2+k$. Die Substitution der Ziffer ergibt
$$
a=\frac{y_P-k}{(x_P-h)^2}.
$$
Wenn $y_P=k$, die Berechnung ergibt $a=0$ und die Daten sind unvereinbar mit einer Parabel mit einer vertikalen Achse. Wenn $x_P=h$, liegt der Punkt auf der Parabel nur, wenn es der Scheitel ist. In diesem Fall gilt die Punktbedingung bereits für alle $a\ne0$.
:::

:::esempio{titolo="Ein Scheitelpunkt und ein Punkt"}
$V=(1,-2)$ und $P=(3,6)$. Die Stelle der Koordinaten des Punktes gibt
$$
\begin{aligned}
6&=a(3-1)^2-2\\
8&=4a\\
a&=2 .
\end{aligned}
$$
Die erforderliche Parabel ist $y=2(x-1)^2-2$. Der Punkt $Q=(-1,6)$ liegt im gleichen Abstand von der Achse $x=1$ und hat daher die gleiche y-Koordinate wie $P$. Um zu überprüfen, ob die Kurve durch $P$ verläuft, ersetzen Sie, um $2\cdot 2^2-2=6$ zu erhalten, wie erforderlich.
:::

:::esempio{titolo="Drei Punkte mit unterschiedlichen Abszissen"}
Finden Sie einen quadratischen Graphen bis $(0,1)$, $(1,0)$ und $(3,4)$. Da drei Punkte und kein Scheitelpunkt angegeben werden, beginnen Sie mit $y=ax^2+bx+c$ und ersetzen die drei Koordinatenpaare.
$$
\begin{cases}
c=1\\
a+b+c=0\\
9a+3b+c=4
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
c=1\\
a+b=-1\\
3a+b=1 .
\end{cases}
$$
Die Subtraktion der zweiten Gleichung im System rechts vom dritten ergibt $2a=2$, also $a=1$ und $b=-2$. Das Ergebnis ist $y=x^2-2x+1$. Der Koeffizient $a$ ist ungleich Null, die Werte bei $x=0,1,3$ sind $1,0,4$ bzw.

Im Allgemeinen bestimmen drei Punkte mit verschiedenen x-Koordinaten höchstens ein Polynom von Grad höchstens zwei. Wenn zwei Polynome dieses Grades durch die gleichen Punkte hindurchgingen, hätte ihr Unterschied drei unterschiedliche Wurzeln und müsste das Nullpolynom sein. Wenn die drei Punkte kollinear sind, hat das erhaltene Polynom höchstens einen Grad, so dass die Daten keine Parabel bestimmen.
:::

:::esempio{titolo="Zwei Nullen und ein Punkt auf eine bekannte Höhe"}
Bestimmen Sie die Parabel mit Wurzeln $-1$ und $3$ bis $P(1,4)$. Die Wurzeln fixieren die Faktoren $x+1$ und $x-3$. Es bleibt der Koeffizient zu finden, der die Koordinaten vertikal skaliert.
$$
\begin{aligned}
y&=a(x+1)(x-3),\\
4&=a(1+1)(1-3)=-4a,\\
a&=-1,\qquad y=-(x+1)(x-3).
\end{aligned}
$$
Da $1$ der Mittelpunkt zwischen den Wurzeln ist, ist $P$ der Scheitelpunkt. Die Höhe ist positiv und $a<0$, so dass die Kurve über der Achse zwischen den Wurzeln und unter der Achse außerhalb davon liegt. $a=1$ würde beide Abschnitte beibehalten, aber bei $x=1$ wäre die Koordinaten $-4$. Der dritte Punkt unterscheidet zwei Parabel mit den gleichen Wurzeln.

::grafico{f="-(x+1)*(x-3);(x+1)*(x-3)" xmin=-2.3 xmax=4.3 ymin=-6 ymax=6 punti="-1,0;3,0;1,4,pieno,P" titolo="Beide Parabeln haben die vorgegebenen Nullstellen. Die Kurve durch P ist nach unten geöffnet"}
:::

## Sekanten, Tangenten und Passanten

::::teorema{#intersezioni titolo="Systemwechsel"}
Um die gleichen Punkte wie die Parabola $y=ax^2+bx+c$ und die Gerade $y=mx+q$ zu finden, setzen Sie die beiden Ausdrücke für $y$ gleich. Die x-Koordinaten sind somit die Lösungen von
$$
ax^2+(b-m)x+c-q=0.
$$
Die Diskriminante ist $(b-m)^2-4a(c-q)$. Es ist positiv für einen Sekanten, Null für eine Tangente und Negativ für eine Gerade, die die Parabel verpasst. Diese Klassifikation gilt für **nichtvertikale Geraden**, für die die Ersatzgleichung quadratisch ist.

:::dimostrazione
Jede Lösung $x$ enthält eine gemeinsame Punkt $(x,mx+q)$. Wenn die Diskriminante Null ist, ist der Unterschied zwischen den y-Koordinaten der Parabola und den Geradenfaktoren wie $a(x-t)^2$, wobei $t$ die doppelte Wurzel ist. Die Gerade entspricht dem Graphen bei $t$, und der Unterschied hält das gleiche Vorzeichen auf beiden Seiten. Das ist die Berührung einer nichtvertikalen Geraden.
:::
::::

:::esempio{titolo="Eine Sektensäge und ihr Seil"}
Für $y=x^2$ und $y=x+2$ erhält man
$$
\begin{aligned}
x^2&=x+2\\
x^2-x-2&=0\\
(x+1)(x-2)&=0 .
\end{aligned}
$$
Die Axt beträgt $-1$ und $2$. Die in die Gerade einzufügende Linie gibt die Punkte $A(-1,1)$ und $B(2,4)$. Der Mittelpunkt der Sehne $AB$ ist $\left(\dfrac12,\dfrac52\right)$. Es liegt auf der Geraden weil $\dfrac12+2=\dfrac52$. Die Parabel hat y-Koordinate $\dfrac14$ an der gleichen x-Koordinate, so dass der Mittelpunkt über dem Graphen liegt.

::grafico{f="x^2;x+2" xmin=-2.5 xmax=3.5 ymin=-1 ymax=8.5 punti="-1,1,pieno,A;2,4,pieno,B;0.5,2.5,pieno,M" titolo="Die Sehne AB liegt auf der Sekante. Ihr Mittelpunkt M liegt über der Parabel"}
:::

:::attenzione
Die Vertikale $x=1$ trifft $y=x^2$ nur in $(1,1)$. Die doppelte Nullstellebedingung gilt, wenn die Gerade Gleichung $y=mx+q$ hat. Hier ist die x-Koordinate bereits bei $1$ fixiert, so dass das System einen einzigen Punkt ergibt, ohne eine Tangente zu geben. Die Tangente in $(1,1)$ ist $y=2x-1$.
:::

## Tangente in einem Punkt und Tangenten durch einen Punkt

::::teorema{#tangenti titolo="doppelte Nullstelle-Bedingungen"}
Die Tangente bis $y=ax^2+bx+c$, $a\ne0$, an der Stelle mit x-Koordinate $t$ hat Gleichung
$$
y=(2at+b)x+c-at^2.
$$
Der Punkt $t$ identifiziert den Punkt, an dem die Gerade die Parabel berührt. Um eine Tangente durch einen bestimmten Punkt $P$ zu finden, halten Sie $t$ als unbekannt und setzen die Bedingung, dass die Gerade durch $P$ passieren.

:::dimostrazione
Für $t$ muss der Unterschied zwischen Parabola und Gerade $y=mx+q$ $a(x-t)^2$ entsprechen. Die Berücksichtigung der linearen und konstanten Koeffizienten ergibt
$$
\begin{aligned}
ax^2+(b-m)x+c-q&=a(x-t)^2\\
&=ax^2-2atx+at^2,\\[4pt]
\begin{cases}
b-m=-2at\\
c-q=at^2
\end{cases}
&\quad\Longrightarrow\quad
\begin{cases}
m=2at+b\\
q=c-at^2 .
\end{cases}
\end{aligned}
$$
Diese Koeffizienten geben die einzige Zeile an, für die der Unterschied die doppelte Wurzel $t$ hat.
:::
::::

:::esempio{titolo="Zwei Tangenten von einem äußeren Punkt aus"}
Für die Parabel $y=x^2$ ist die Tangente bei $(t,t^2)$ $y=2tx-t^2$. Bestimmen Sie die Tangenten bis $P(0,-4)$. $P$ zu ersetzen, ergibt $-4=-t^2$, also $t=2$ oder $t=-2$. Die beiden Geraden sind $y=4x-4$ und $y=-4x-4$.

Für die erste Gerade ist der Unterschied $x^2-(4x-4)$ $(x-2)^2$. Die zweite fehlt $(x+2)^2$. Die Doppelkreuzungen sind somit $(2,4)$ bzw. $(-2,4)$. Der Punkt $P$ liegt auf beiden Geraden, weil beide y-Intercept $-4$ haben.

::grafico{f="x^2;4*x-4;-4*x-4" xmin=-4 xmax=4 ymin=-5.5 ymax=8.5 punti="0,-4,pieno,P;2,4,pieno,A;-2,4,pieno,B" titolo="Die Tangenten durch P berühren die Parabel in A und B"}
:::

:::osservazione
Für eine Tangente parallel zu einer bestimmten Linie ist die Steigung $m$ bereits bekannt. Finden Sie $t$ von $2at+b=m$. Zum Beispiel hat eine horizontale Tangente $m=0$, also $t=-\dfrac{b}{2a}$. Der Punkt der Berührung ist der Scheitelpunkt und die Gerade hat Gleichung $y=k$.
:::

::::teorema{#corda-tangente-parallela titolo="Seil und Tangenten parallel"}
Sowohl $f(x)=ax^2+bx+c$ mit $a\ne0$. Die Tangente parallel zum Sehne, der die Punkte an den einzelnen x-Koordinaten $u$ und $v$ berührt, berührt bei $t=\dfrac{u+v}{2}$. Die Tangente durchläuft $(t,f(t))$, während der Mittelpunkt der Sehne im Allgemeinen eine andere Koordinaten hat.

:::dimostrazione
Die Änderung der Koordinaten wird durch $v-u$ geteilt, um die Steigung der Sehne zu erhalten.
$$
\begin{aligned}
m_{\mathrm{corda}}&=\frac{f(v)-f(u)}{v-u}\\[4pt]
&=\frac{(v-u)\bigl(a(v+u)+b\bigr)}{v-u}\\[4pt]
&=a(v+u)+b.
\end{aligned}
$$
Die Steigung der Tangente bei $t$ beträgt $2at+b$. Da die beiden Geraden parallel sind, sind ihre Steigungen gleich. Die Subtraktion $b$ und die Division durch $2a$ ergibt den Durchschnitt der beiden x-Koordinaten.
:::
::::

:::esempio{titolo="Tangente eines schrägen Seils"}
Auf $f(x)=x^2+1$ sind die Punkte bei x-Koordinaten $0$ und $4$ $A(0,1)$ und $B(4,17)$. Die Sehne hat eine Steigung von $\dfrac{17-1}{4-0}=4$ und liegt auf $y=4x+1$. Der parallele Tangenspunkt hat $2$ shirt. Da $f(2)=5$ ist die Tangente $y=4(x-2)+5=4x-3$. Die Sehne mit $x=2$ hat $9$ bestellt. Die beiden Geraden haben die gleiche Steigung, so dass ihre Koordinaten bei jeder x-Koordinate um $4$ variieren. Um die Berührung zu überprüfen, $x^2+1-(4x-3)=(x-2)^2$, das ist Null nur an der Kontaktstelle.

::grafico{f="x^2+1;4*x+1;4*x-3" xmin=-1 xmax=5 ymin=-4.5 ymax=20 punti="0,1,pieno,A;4,17,pieno,B;2,5,pieno,T;2,9,pieno,M" segmenti="2,5,2,9" titolo="Der Berührpunkt T und der Sehnenmittelpunkt M haben dieselbe Abszisse. Die beiden Geraden sind parallel"}
:::

:::osservazione
Um die Tangenten bis $P(u,v)$ zu zählen, ersetzen Sie diese in die Formel für die Tangenten bei $t$. Mit $f$ für den Quadratisch kann die Bedingung wieder als Quadrat geschrieben werden.
$$
\begin{aligned}
v&=(2at+b)u+c-at^2\\
 &=f(u)-a(t-u)^2,\\[3pt]
(t-u)^2&=\frac{f(u)-v}{a}.
\end{aligned}
$$
Das Vorzeichen der letzten rechten Seite bestimmt die Anzahl der Berührpunkte. Wenn es positiv ist, gibt es zwei Werte von $t$, also zwei Geraden unterschiedlicher Steigungen. Wenn es Null ist, liegt $P$ auf der Parabel und die Tangente berührt dort. Wenn es negativ ist, gibt es keine wirklichen Tangenten bis $P$. Zum Beispiel für $f(x)=4-x^2$ und $P(0,5)$ ist das Verhältnis $\dfrac{4-5}{-1}=1$, also $t=\pm1$. Der quadratische Koeffizient ist negativ, also ist in diesem Fall der Punkt, der zwei Tangenten gibt, über der Kurve bei der gleichen x-Koordinate. Die beiden Geraden sind $y=5+2x$ und $y=5-2x$.
:::

## Parabeln mit waagerechter Achse

:::definizione{#orizzontale titolo="Austausch von Koordinaten"}
Eine Parabel mit einer horizontalen Achse wird geschrieben
$$
x=a(y-k)^2+h,\qquad a\ne0.
$$
Der Scheitelpunkt ist $V(h,k)$ und die Achse hat die Gleichung $y=k$. Das Quadrat ist Null, wenn $y=k$, so dass für $a>0$ die kleinste x-Koordinate $h$ und die Parabel öffnet sich nach rechts. Für $a<0$ ist die größte x-Koordinate $h$ und die Parabel öffnet sich nach links.

$(y-k)^2=4p(x-h)$ gibt $p=\dfrac{1}{4a}$ an. Die Verschiebung vom Scheitelpunkt zum Brennpunkt ist nun horizontal. Der Brennpunkt liegt auf $F(h+p,k)$ und der Directrix liegt bei $x=h-p$.
:::

:::esempio{titolo="Von einer Abszisse bis zu zwei bestellten"}
Für $x=(y-1)^2-2$ ist der Scheitelpunkt $(-2,1)$. Die Einstellung $x=2$ gibt $(y-1)^2=4$, also $y=1\pm2$. Die vertikale Gerade $x=2$ trifft daher auf die Parabel bei $(2,-1)$ und $(2,3)$. Beide Punkte sind im Abstand $2$ von der Achse $y=1$.

Die Kurve ist die Grafik von $x$ in Abhängigkeit von $y$. Die gleiche Abszisse kann jedoch zwei bestellten entsprechen, wie die vertikale, die durch die beiden Punkte geht zeigt. Der Graph einer Funktion $y=f(x)$ weist jeder x-Koordinate in ihrer Domäne genau eine y-Koordinate zu.

::grafico{curve="(t-1)^2-2,t,-2,4.3" legenda="x=(y-1)^2-2" xmin=-3.5 xmax=6 ymin=-2.5 ymax=4.5 asintoti="y=1" segmenti="2,-1,2,3" punti="-2,1,pieno,V;2,-1,pieno,A;2,3,pieno,B" titolo="A und B haben dieselbe Abszisse und liegen symmetrisch zur Geraden y = 1"}
:::

:::esempio{titolo="Die beiden Zweige eines horizontalen Parabel"}
Betrachten Sie $x=5-2(y-1)^2$. Der Scheitelpunkt ist $(5,1)$ und der Graph liegt links von der senkrechten Linie durch ihn. Um die Koordinaten als Funktion der x-Koordinate auszudrücken, zuerst das Quadrat isolieren.
$$
\begin{aligned}
(y-1)^2 &= \frac{5-x}{2},\\[4pt]
y_+(x) &= 1+\sqrt{\frac{5-x}{2}},\\[4pt]
y_-(x) &= 1-\sqrt{\frac{5-x}{2}} .
\end{aligned}
$$
Beide Quadratwurzeln erfordern $x\le5$. Die Funktion $y_+$ beschreibt die Punkte über der horizontalen Achse und $y_-$ die Punkte unten. Für $x<5$ geben sie zwei verschiedene Höhen an, und bei $x=5$ beide geben $1$. A $x=3$ bestellt sind $2$ und $0$ und die vertikale Seilgröße $2$. Der Koeffizient $2$ in der Quadratwurzel kommt von der Teilung, die das Quadrat isoliert, so dass es nach dem Ersatz für $x$ in der Wurzel bleibt.

::grafico{curve="5-2*(t-1)^2,t,1,3.5;5-2*(t-1)^2,t,-1.5,1" legenda="y_+;y_-" xmin=-4 xmax=6 ymin=-1.6 ymax=3.6 segmenti="3,0,3,2;-4,1,5,1" punti="5,1,pieno,V;3,2,pieno,A;3,0,pieno,B" titolo="Beide Funktionsgraphen haben den Scheitelpunkt V gemeinsam. Die senkrechte Sehne AB verbindet je einen Punkt der beiden Äste"}
:::

## Extremwerte und Nebenbedingungen bei Sachaufgaben

:::esempio{#massimi titolo="Bereich eines Zauns mit einer Seite an der Wand"}
Es gibt $24\,\mathrm{m}$ Fechtungen für drei Seiten eines Rechtecks. Die vierte Seite ist gegen eine Wand. Wenn $x$ die Länge in Metern jeder Seite senkrecht zur Wand ist, ist die parallele Seite $24-2x$. Beide Längen müssen positiv sein, also $0<x<12$.
$$
\begin{aligned}
A(x)&=x(24-2x)\\
&=-2(x^2-12x)\\
&=-2\bigl[(x-6)^2-36\bigr]\\
&=72-2(x-6)^2 .
\end{aligned}
$$
Da das Quadrat nicht negativ ist, $A(x)\le72$. Die Gleichstellung gilt für $x=6$, die sich in der zulässigen Zeitspanne befindet. Die Seite parallel zur Wand ist $12\,\mathrm{m}$ lang und die maximale Fläche ist $72\,\mathrm{m}^2$. Die Beschränkung verwendet $x$ zweimal, so dass die Dimensionen, die die Fläche maximieren, im Verhältnis von $2$ zu $1$ liegen.

::grafico{f="72-2*(x-6)^2" xmin=0 xmax=12 ymin=0 ymax=85 punti="0,0,vuoto;6,72,pieno,V;12,0,vuoto" titolo="Der Scheitelpunkt liegt im zulässigen Intervall. Dort erreicht der Flächeninhalt sein Maximum von 72 Quadratmetern"}
:::

:::esempio{titolo="Wenn der Scheitelpunkt außerhalb des Bereichs liegt"}
Ein Bogen ist nach dem Vorbild von $y=9-(x-3)^2$. Der Weg des Interesses nimmt nur die Sektion $4\le x\le 6$ ein. Der Scheitelpunkt hat x-Koordinate $3$, außerhalb dieses Abschnitts. Für $4\le x\le 6$ steigt der Abstand $x-3$ von $1$ auf $3$. Sein Quadrat nimmt damit zu, so dass $9-(x-3)^2$ abnimmt. Daher
$$
y(4)=9-1^2=8,
\qquad
y(6)=9-3^2=0 .
$$
Auf dem angegebenen Abschnitt ist das Maximum $8$ und das Minimum $0$. Das Maximum des vollen Graphen wäre $9$, aber dieser Punkt ist außerhalb des Gehweges.
:::

:::esempio{titolo="Der Preis muss zwischen ganzen Zahlen gewählt werden"}
Eine Schule bietet ein Labor an und kann das Ticket auf eine ganze Anzahl von Euros zwischen $4$ und $12$ festlegen. Die prognostizierte Anzahl der Tickets zum Preis $p$ beträgt $30-2p$. Umsatz in Euro ist der Preis mal die Anzahl der Tickets, so dass das Modell gibt
$$
\begin{aligned}
R(p)&=30p-2p^2\\
    &=\frac{225}{2}-2\left(p-\frac{15}{2}\right)^2 .
\end{aligned}
$$
Für reale Preise hätte der Scheitelpunkt x-Koordinate $\dfrac{15}{2}$, zwischen $7$ und $8$. Der Preis muss jedoch eine ganze Zahl sein. Um $R$ zu maximieren, finden Sie den zulässigen Preis am nächsten zu $\dfrac{15}{2}$. $7$ und $8$ liegen in der Entfernung $\dfrac12$, so dass sie die gleichen Einnahmen. Direkte Berechnung ergibt $R(7)=7\cdot16=112$ und $R(8)=8\cdot14=112$. Jeder andere erlaubte Preis ist weiter vom Scheitel entfernt und erzielt weniger Einnahmen. Die Beschränkung auf die Preise ganzer Zahlen ändert sowohl den Höchstwert als auch die Anzahl der Preise, die sie produzieren.
:::
