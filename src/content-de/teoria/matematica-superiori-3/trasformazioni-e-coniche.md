---
titolo: "Transformationen und Aufgaben zu Kegelschnitten"
sommario: "Verschiebungen, Spiegelungen und zentrische Streckungen ändern die Koordinaten von Punkten und Kurven. Mit quadratischer Ergänzung, Gleichungssystemen und Berührbedingungen lassen sich Kegelschnitte erkennen und ihre geometrischen Eigenschaften bestimmen."
---

## Verschiebungen von Punkten und Kurven

::::teorema{#traslazioni titolo="Koordinaten eines Punktes und neue Gleichung"}
Bei einer Verschiebung um den Vektor $(h,k)$ addiert man $h$ zu jeder Abszisse und $k$ zu jeder Ordinate. Liegt der Punkt $P=(u,v)$ auf der ursprünglichen Kurve, so ist sein Bildpunkt $P'=(u+h,v+k)$. Wird die ursprüngliche Kurve durch $F(u,v)=0$ beschrieben, so hat die verschobene Kurve die Gleichung
$$
F(x-h,y-k)=0.
$$
Hier bezeichnen $x$ und $y$ die Koordinaten *nach* die Verschiebung. Die gleiche Regel verschiebt einen Graphen, einen Kegelschnitt oder einen anderen Ort, der durch eine Gleichung beschrieben wird.

:::dimostrazione
Ein Punkt $(x,y)$ gehört zur Bildkurve, wenn der Punkt, von dem er stammt, der ursprünglichen Gleichung entspricht. Um diesen Punkt wieder zu erreichen, lösen Sie das System
$$
\begin{cases}
x=u+h,\\
y=v+k.
\end{cases}
\qquad\Longrightarrow\qquad
\begin{cases}
u=x-h,\\
v=y-k.
\end{cases}
$$
Die Substitution dieser Werte in $F(u,v)=0$ charakterisiert genau die Bildpunkte. $h$ und $k$ werden also subtrahiert, weil die Gleichung die inverse Transformation verwendet.
:::
::::

:::esempio{titolo="Ein um zwei Einheiten nach rechts verschobener Umfang"}
Der Kreis $u^2+v^2=9$ wird durch $(2,-1)$ verschoben. Der Mittelpunkt bewegt sich von $(0,0)$ bis $(2,-1)$. Der Punkt $(3,0)$ bewegt sich durch denselben Vektor und wird $(5,-1)$. Die Gleichung ist $(x-2)^2+(y+1)^2=9$. $(5,-1)$ ergibt $9$ Quadrateinheiten, entsprechend dem Radius $3$.

::grafico{curve="3*cos(t),3*sin(t),0,6.283185307;2+3*cos(t),-1+3*sin(t),0,6.283185307" xmin=-4 xmax=7 ymin=-5 ymax=4 uguale=1 punti="0,0;2,-1,pieno,C;3,0,pieno,P;5,-1,pieno,P'" vettori="0,0,2,-1;3,0,5,-1" legenda="x^2+y^2=9;(x-2)^2+(y+1)^2=9" titolo="Der Mittelpunkt und der Punkt $P$ werden um denselben Vektor verschoben."}

:::

:::osservazione
Eine Übertragung behält die Entfernungen, da die Unterschiede zwischen den Koordinaten zweier Punkte gleich bleiben. Zum Beispiel ist der Unterschied der Absciss nach der Verschiebung $(u_2+h)-(u_1+h)=u_2-u_1$. Die gleiche Kündigung gilt für die Koordinaten. Eine Verschiebung bewahrt daher den Radius eines Kreises, die Öffnung eines Parabels und die Steigungen der Geraden, die mit der Kurve bewegt wurden.
:::

:::esempio{titolo="Übertragung auf einem Scheitelpunkt"}
Die Parabola $y=2x^2$ und $y=2(x+3)^2-4$ haben den gleichen quadrat-term-Koeffizienten und die Eckpunkte $(0,0)$ bzw. $(-3,-4)$. Der Vektor, der die Eckpunkte verbindet, ist $(-3,-4)$, also gibt die Verschiebung der ersten Parabel durch diesen Vektor die zweite. Die Übertragung erfolgt auch an einem anderen Punkt als dem Scheitelpunkt. Der Punkt $P=(1,2)$ bewegt sich auf $P'=(-2,-2)$, und die Substitution in die Bildgleichung ergibt $2(-2+3)^2-4=-2$. Das positive Vorzeichen in $x+3$ zeigt, dass die Wiederherstellung der ursprünglichen Abscissa erfordert, dass $3$ hinzuzufügen. Der Punkt selbst hat $3$ Einheiten nach links verschoben. Der Koeffizient $2$ misst die Änderung der Koordinaten einer horizontalen Einheit vom Scheitelpunkt und ist für beide Parabole gleich.

::grafico{f="2*x^2;2*(x+3)^2-4" xmin=-5 xmax=3 ymin=-5 ymax=6 uguale=1 punti="0,0,pieno,V;-3,-4,pieno,V';1,2,pieno,P;-2,-2,pieno,P'" vettori="0,0,-3,-4;1,2,-2,-2" titolo="Der Scheitelpunkt $V$ und der Punkt $P$ werden jeweils drei Einheiten nach links und vier nach unten verschoben."}
:::

## Achsen- und Punktspiegelungen

:::teorema{#simmetrie titolo="Koordinaten widerlegen"}
Die Spiegelung an eine Gerade sendet jeden Punkt auf die gegenüberliegende Seite im gleichen Abstand entlang der senkrecht zur Geraden verlaufenden Linie. In den folgenden Fällen folgen die Koordinaten direkt.

- Über die $x$-Achse wird $(x,y)$ $(x,-y)$.
- Über die $y$-Achse wird $(x,y)$ $(-x,y)$.
- Über den Winkel Winkelhalbierende $y=x$ wird $(x,y)$ $(y,x)$.
- Über die vertikale Gerade $x=h$ wird $(x,y)$ $(2h-x,y)$.

In einer Punktspiegelung durch $C=(h,k)$ ist der Punkt $C$ der Mittelpunkt zwischen $P=(x,y)$ und dessen Bild $P'=(2h-x,2k-y)$. Insbesondere verändern sich beide Zeichen unter Spiegelung am Ursprung. Die Anwendung einer Spiegelung zweimal kehrt zum Ausgangspunkt zurück, so dass die gleiche Substitution verwendet werden kann, um die Bildgleichung zu schreiben.
:::

:::esempio{titolo="Eine Parabel, das in der Winkelhalbierendein reflektiert wurde"}
Reflektieren $v=u^2$ durch $y=x$. Ein Bildpunkt hat Koordinaten $x=v$ und $y=u$, so dass die Bildkurve Gleichung $x=y^2$ hat. $(2,4)$ wird zum Beispiel $(4,2)$ und $(-2,4)$ wird zum $(4,-2)$. Die ursprüngliche Kurve hat eine vertikale Symmetrieachse, während das Bild eine horizontale hat. Die beiden Koordinaten der neuen Kurve bei $x=4$ entsprechen den beiden Abszissen des ursprünglichen Graphen bei $y=4$.

::grafico{f="x^2;x" curve="t^2,t,-2.4,2.4" xmin=-3 xmax=6 ymin=-3 ymax=6 uguale=1 punti="2,4,pieno,P;4,2,pieno,P'" segmenti="2,4,4,2" legenda="y=x^2;y=x;x=y^2" titolo="Die Strecke $PP'$ steht senkrecht auf der Winkelhalbierenden $y=x$."}

:::

:::esempio{titolo="Spiegelung an eine vertikale Translation"}
Der Kreis $(u-1)^2+(v+2)^2=4$ ist auf $(1,-2)$ zentriert. Reflektieren über $x=3$ bewegt sich den Mittelpunkt auf $(5,-2)$, weil $3$ der Durchschnitt von $1$ und $5$ ist. Der Radius bleibt $2$. Die Substitution $u=6-x$, $v=y$ ergibt tatsächlich $(5-x)^2+(y+2)^2=4$. Da $(5-x)^2=(x-5)^2$ kann den Mittelpunkt aus der üblichen Form gelesen werden.
:::

::::teorema{titolo="Spiegelung und Translation"}
Reflektieren über die $x$-Achse und dann übersetzen durch $(0,k)$ erzeugt Spiegelung an der Geraden $y=\dfrac k2$. Die Umkehrung der Ordnung gibt Spiegelung an der Geraden $y=-\dfrac k2$. Die beiden Transformationen stimmen überein, wenn $k=0$.

:::dimostrazione
Die Abscissa bleibt in beiden Operationen gleich. Bei der Spiegelung ist die Endordinate $-y+k$, und der Mittelpunkt zwischen den Original- und Endordinaten hat die Höhe $\dfrac{y-y+k}{2}=\dfrac k2$. Die beiden Punkte sind vertikal ausgerichtet und spiegeln sich daher über diese horizontale Gerade hinweg wider. In der umgekehrten Reihenfolge ist die Endordinate $-(y+k)$, was der Mittelpunkthöhe $-\dfrac k2$ entspricht.
:::
::::

:::esempio
Für $P=(1,2)$ und $k=4$, die zuerst reflektiert, gibt $(1,-2)$, die Verschiebung sendet zurück zu $(1,2)$. Der Ausgangspunkt ist somit auf $y=\dfrac42=2$, wo die kombinierte Spiegelung jeden Punkt fixiert. Die Verschiebung ergibt zuerst $(1,6)$ und dann $(1,-6)$. Der Durchschnitt der Koordinaten $2$ und $-6$ beträgt $-2$, wie für die zweite Spiegelachse erwartet.
:::

## Zentrische Streckungen und Maßstabsverhältnisse

:::definizione{#omotetie titolo="Mittelpunkt Omotetia zugewiesen"}
Ein **homotetia** von Mittelpunkt $C$ und $\lambda\ne0$ multipliziert den Vektor mit $\lambda$ von Mittelpunkt zu Punkt. Für $C=(h,k)$ und $P=(u,v)$ sind die Bildkoordinaten
$$
P'=\big(h+\lambda(u-h),\ k+\lambda(v-k)\big).
$$
Für $\lambda>0$ liegt das Bild auf demselben Strahl aus $C$, während es für $\lambda<0$ auf dem entgegengesetzten Strahl liegt. Der Abstand von $C$ wird mit $|\lambda|$ multipliziert. Für jedes Paar von Punkten werden die Koordinatenunterschiede mit $\lambda$ multipliziert, so dass alle Längen mit $|\lambda|$ und Flächen mit $\lambda^2$ multipliziert werden.
:::

:::esempio{titolo="Sonstiger Ort als Ursprung"}
Der Kreis der Mitte $A=(4,1)$ und Radius $2$ wird einer Homothetie der Mitte $C=(1,1)$ und dem Verhältnis $-\dfrac12$ unterzogen. Der Vektor von $C$ bis $A$ ist $(3,0)$. Das Bild von $A$ ist daher $A'=(1-\dfrac32,1)=(-\dfrac12,1)$. Der Radius wird $2\cdot\dfrac12=1$. Die Bildgleichung ist $(x+\dfrac12)^2+(y-1)^2=1$. Die Richtung von $C$ bis $A'$ ist gegenüber der von $C$ bis $A$, wie das negative Vorzeichen zeigt.

::grafico{curve="4+2*cos(t),1+2*sin(t),0,6.283185307;-0.5+cos(t),1+sin(t),0,6.283185307" xmin=-3 xmax=7 ymin=-2 ymax=4 uguale=1 punti="4,1,pieno,A;1,1,pieno,C;-0.5,1,pieno,A'" segmenti="-0.5,1,4,1" legenda="(x-4)^2+(y-1)^2=4;(x+\dfrac12)^2+(y-1)^2=1" titolo="Die Mittelpunkte $A$ und $A'$ liegen auf entgegengesetzten Halbgeraden mit Anfangspunkt $C$."}

:::

:::esempio{titolo="Auswirkungen auf die Gleichung einer Parabel"}
Für eine Dilation um den Ursprung mit dem Skalierungsfaktor $2$ kommt ein Bildpunkt $(x,y)$ aus $(\dfrac{x}{2},\dfrac{y}{2})$. Die Substitution in $v=u^2$ ergibt $\dfrac{y}{2}=\left(\dfrac{x}{2}\right)^2$ oder $y=\dfrac{x^2}{2}$. Der Punkt $(1,1)$ bewegt sich auf $(2,2)$, die neue Gleichung zu befriedigen. Der Faktor $2$ multipliziert die Koordinaten der Punkte. Nach der Substitution in der Gleichung ist der Koeffizient $x^2$ stattdessen $\dfrac12$.
:::

::::teorema{titolo="Umkehrhomotetie und Zentrumskontrolle"}
Für eine Dilatation von $C$ mit dem Skalenfaktor $\lambda\ne0$ hat der Inverse denselben Mittelpunkt und Faktor $\dfrac1\lambda$. Diese Regel erholt den ursprünglichen Punkt von seinem Bild und hilft, die Bildgleichung eines Lokus zu schreiben.

:::dimostrazione
Nach Definition $\overrightarrow{CP'}=\lambda\overrightarrow{CP}$. Die Unterteilung nach dem Nicht-Null-$\lambda$ ergibt $\overrightarrow{CP}=\dfrac1\lambda\overrightarrow{CP'}$. Die Anwendung der Faktoren $\lambda$ und $\mu$ in Folge etwa denselben Mittelpunkt multipliziert den Vektor aus diesem Mittelpunkt durch $\mu\lambda$. Insbesondere $\mu=\dfrac1\lambda$ stellt den ursprünglichen Vektor wieder her.
:::
::::

:::esempio
Für $C=(1,1)$, $\lambda=2$ und $P'=(7,5)$ ist der Vektor von $C$ bis $P'$ $(6,4)$. Die Hälfte gibt $(3,2)$, also ist der ursprüngliche Punkt $P=(4,3)$. Dies überprüft, weil $P-C=(3,2)$, und die Verdoppelung dieses Vektors auf $P'$ zurückgibt. Die Hälfte $(7,5)$ direkt würde den Ursprung als Mittelpunkt verwenden. Die Zahl überprüft die Reihenfolge der Punkte auf einen positiven Faktor größer als $1$. Punkt $P$ liegt zwischen $C$ und $P'$.

::grafico{xmin=-1 xmax=9 ymin=-1 ymax=7 uguale=1 punti="1,1,pieno,C;4,3,pieno,P;7,5,pieno,P'" segmenti="1,1,7,5" titolo="Der Vektor von $C$ nach $P'$ ist das Doppelte des Vektors von $C$ nach $P$."}
:::

## Kegelschnitte ohne gemischtes Glied erkennen

:::teorema{#riconoscimento titolo="Anzeichen und Fälle von Fehlbildung"}
Betrachten wir $Ax^2+Cy^2+Dx+Ey+F=0$, ohne gemischten Term $xy$. Wenn $A$ und $C$ sind beide ungleich Null, das Ausfüllen des Quadrats ergibt $A(x-h)^2+C(y-k)^2=R$. An diesem Punkt zählen die Vorzeichen der drei Zahlen $A,C,R$.

- Wenn $A$ und $C$ das gleiche Vorzeichen haben, machen Sie die linke Seite nicht negativ, indem Sie das Vorzeichen der gesamten Gleichung umkehren, wenn nötig. Bei $R>0$ ist die Kurve eine Ellipse oder ein Kreis, wenn $A=C$. Mit $R=0$ bleibt nur noch der Punkt $(h,k)$ übrig. Mit $R<0$ ist der Ort leer. Unter diesen drei Bedingungen wird der Wert nach jeder Zeichenumkehr mit $R$ bezeichnet.
- Wenn $A$ und $C$ mit entgegengesetzten Vorzeichen, mit $R\ne0$ die Teilung nach $R$ Es gibt eine Hyperbel. Der positive Term nach der Teilung bestimmt die Querachse. Mit $R=0$ ist die linke Seite ein Unterschied von Quadraten und gibt zwei sich überschneidende Geraden.
- Wenn nur ein quadratischer Koeffizient ungleich Null ist, dann untersuchen Sie den linearen Term in der anderen Variable. So gibt beispielsweise bei $A\ne0$ und $C=0$ die Bedingung $E\ne0$ eine Parabel, weil $y$ isoliert werden kann. Wenn $E=0$ auch, bleibt eine quadratische Gleichung in $x$ allein. Je nach den reellen Wurzeln besteht der Ort aus zwei vertikalen, einem vertikalen oder keinem Punkt.

Wenn $A=C=0$, die Gleichung ist linear in den Koordinaten. Es beschreibt eine Zeile, wenn mindestens eine von $D,E$ ungleich Null ist. Wenn beide verschwinden, beschreibt es die gesamte Ebene für $F=0$ oder keine Punkte für $F\ne0$.
:::

:::esempio{titolo="Eine Familie, die sich verändert"}
In der Familie $(x-1)^2-4(y+2)^2=t$, wenn $t>0$ der $x$ Term bleibt positiv nach der Teilung und die Hyperbel hat eine horizontale Querachse. Wenn $t<0$ der $y$ Term positiv wird, ist die Querachse senkrecht. Wenn $t=0$, Faktoring gibt
$$
\big(x-1-2(y+2)\big)\big(x-1+2(y+2)\big)=0 .
$$
Die beiden Geraden durchqueren $(1,-2)$ und haben Pisten $\pm\dfrac12$. Sie sind auch die Asymptoten der Familienmitglieder mit $t\ne0$.
:::

:::esempio{titolo="Eine Familie mit zwei parallelen Geraden"}
In der Familie $x^2-4x+3+ty=0$ ist der einzige quadratische Term der $x$ Term. Wenn $t\ne0$, die Variable $y$ isoliert werden kann, so gibt eine Parabel. Wenn $t=0$, die Gleichung reduziert sich auf eine Beschränkung auf die abscissa allein.

$$
\begin{aligned}
(x-2)^2-1+ty&=0\\
ty&=1-(x-2)^2 .
\end{aligned}
$$

Für $t\ne0$ ist der Scheitelpunkt $\left(2,\dfrac1t\right)$. Die Parabel öffnet sich für $t>0$ und für $t<0$ nach oben. Bei $t=0$ wird die Gleichung $(x-2)^2=1$, also $x=1$ oder $x=3$ an jeder Ordination. Die Mitglieder bei $t=1$ und $t=-1$ sind Spiegelungen über die $x$-Achse und treffen sie jeweils an den gleichen zwei Punkten. Die vertikalen Geraden für $t=0$ passieren nur diese beiden Punkte.

::grafico{f="1-(x-2)^2;(x-2)^2-1" xmin=-1 xmax=5 ymin=-5 ymax=5 uguale=1 segmenti="1,-4,1,4;3,-4,3,4" punti="1,0;3,0;2,1;2,-1" legenda="y=1-(x-2)^2;y=(x-2)^2-1" titolo="Die beiden Parabeln entsprechen $t=1$ und $t=-1$. Für $t=0$ besteht die Ortslinie aus den beiden gestrichelten Senkrechten."}
:::

## Quadratische Ergänzung

:::teorema{#quadrati titolo="Von der allgemeinen Form bis zur Koordinaten des Mittelpunkts"}
Bevor Sie das Quadrat, den Koeffizienten des quadratischen Terms aus. Für $A\ne0$ gilt
$$
Ax^2+Dx=A\left(x+\frac{D}{2A}\right)^2-\frac{D^2}{4A}.
$$
Der Querbegriff im erweiterten Quadrat muss $Dx$ geben. $Cy^2+Ey$ auf dieselbe Weise behandeln, wenn $C\ne0$. Wenn beide Quadrate vorhanden sind, ist den Mittelpunkt $(-\dfrac{D}{2A},-\dfrac{E}{2C})$. Berechnen Sie vor der Teilung durch die rechte Seite den reellen Wert von $R$, da er sowohl die Skala der Achsen bestimmt als auch ob die Kurve degeneriert ist.
:::

:::esempio{titolo="Mitte und Halbachsen einer Ellipse"}
Für $4x^2+9y^2-8x+36y+4=0$, Faktor aus $4$ und $9$, bevor Sie hinzufügen und subtrahieren die Terme erforderlich, um die Quadrate zu bilden. Dann werden die konstanten Beiträge mit denselben Koeffizienten multipliziert.
$$
\begin{aligned}
4(x^2-2x)+9(y^2+4y)+4&=0\\
4\big((x-1)^2-1\big)+9\big((y+2)^2-4\big)+4&=0\\
4(x-1)^2+9(y+2)^2&=36\\
\frac{(x-1)^2}{9}+\frac{(y+2)^2}{4}&=1 .
\end{aligned}
$$
Der Mittelpunkt ist $(1,-2)$. Die Schnittpunkte mit der horizontalen Geraden $y=-2$ sind $3$ Einheiten vom Mittelpunkt entfernt, und die mit $x=1$ sind $2$ Einheiten entfernt. Die Semiaxe sind somit horizontal $3$ und $2$ vertikal.

::grafico{curve="1+3*cos(t),-2+2*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-6 ymax=3 uguale=1 punti="1,-2,pieno,C;-2,-2;4,-2;1,-4;1,0" segmenti="-2,-2,4,-2;1,-4,1,0" legenda="\dfrac{(x-1)^2}{9}+\dfrac{(y+2)^2}{4}=1" titolo="Der waagerechte und der senkrechte Durchmesser bestimmen die beiden Halbachsen."}

:::

:::esempio{titolo="Nur ein Quadrat ausfüllen"}
Im Jahr $3x^2-12x+2y+8=0$, nur das Quadrat mit $x$. Die Variable $y$ bleibt linear, so dass sie isoliert werden kann.
$$
\begin{aligned}
3(x^2-4x)+2y+8&=0\\
3\big((x-2)^2-4\big)+2y+8&=0\\
2y&=4-3(x-2)^2\\
y&=2-\frac32(x-2)^2 .
\end{aligned}
$$
Der Scheitel ist $(2,2)$ und die Parabel öffnet sich nach unten. Die Abscissa $2$ lässt das Quadrat verschwinden und gibt somit den größten Wert von $y$.
:::

:::esempio{titolo="Die rechte Seite entscheidet, ob die Kurve existiert"}
In der Familie $x^2+y^2-4x+2y+t=0$ gibt das Ausfüllen der Quadrate Korrekturen $-4$ und $-1$. Das Ergebnis ist $(x-2)^2+(y+1)^2=5-t$. Das Paar $(2,-1)$ lässt beide Quadrate bei jedem Parameterwert verschwinden und ist den Mittelpunkt, wenn ein Kreis existiert. Für $t=1$ ist die rechte Seite $4$ und der Radius $2$. Für $t=4$ ist es $1$, so dass der Radius halbiert wird. Bei $t=5$ bleibt nur $(2,-1)$ übrig, und bei $t=6$ würde die Gleichung eine negative Summe von Quadraten erfordern. Dieses Beispiel zeigt, warum die Quadrate vor der Teilung von der rechten Seite abgeschlossen werden. Mit $t=5$ würde dieser Schritt durch Null teilen und den isolierten Punktfall verlieren.
:::

## Schnittpunkte zweier Kurven

:::teorema{#intersezioni titolo="Gemeinsame Punkte wie Lösungen für ein System"}
Ein gemeinsamer Punkt mit zwei Kurven entspricht beiden Gleichungen. Wenn jede Gleichung $y$ als Funktion von $x$ ergibt, setzen Sie die Koordinaten gleich und ersetzen dann die resultierenden Abscissen in eine der ursprünglichen Formeln. Bei impliziten Gleichungen kann eine Summe oder Differenz einen Term eliminieren, während die andere Gleichung im System bleibt. Die resultierenden Koordinaten müssen beide ursprünglichen Gleichungen erfüllen.
:::

:::esempio{titolo="Zwei Parabeln mit gegensätzlichen Öffnungen"}
Für $y=x^2$ und $y=2-x^2$ ergibt die Gleichsetzung der Koordinaten $x^2=2-x^2$. Man erhält $2x^2=2$, also $x=\pm1$. Die Substitution in die erste Gleichung gibt in beiden Fällen die Ordinate $1$ an. Die gemeinsamen Punkte sind $(-1,1)$ und $(1,1)$. Zwischen diesen beiden Abscissen liegt der Graph von $y=2-x^2$ über $y=x^2$, weil der Unterschied $2(1-x^2)$ positiv für $|x|<1$ ist.

::grafico{f="x^2;2-x^2" xmin=-2.5 xmax=2.5 ymin=-2 ymax=4 uguale=1 punti="-1,1,pieno,A;1,1,pieno,B" titolo="Die Parabeln schneiden sich in $A=(-1,1)$ und $B=(1,1)$."}

:::

:::esempio{titolo="Quadrate zwischen zwei Kreisläufen entfernen"}
Für $x^2+y^2=5$ und $(x-2)^2+y^2=5$ erweitern Sie die zweite Gleichung als $x^2-4x+4+y^2=5$. Subtrahieren der ersten gibt $-4x+4=0$. So hat jeder gemeinsame Punkt $x=1$. Die erste Gleichung ersetzt $y^2=4$ und ergibt $(1,2)$ und $(1,-2)$. Die Gerade $x=1$ enthält beide Punkte, aber das System setzt auch die Kreisgleichung auf und wählt nur diese beiden Koordinaten aus.
:::

:::esempio{titolo="Schnitte zwischen Umfang und Hyperbel"}
Bestimmen Sie die gemeinsamen Punkte von $x^2+y^2=5$ und $x^2-y^2=3$. Die Gleichungen haben die gleichen Quadrat-Terme, mit entgegengesetzten Vorzeichen für den $y$ Term. Ihre Summe und Differenz bestimmen die Quadrate der Koordinaten getrennt.
$$
\begin{aligned}
2x^2&=5+3=8,\qquad x^2=4,\\
2y^2&=5-3=2,\qquad y^2=1 .
\end{aligned}
$$
Die Abszisse kann $-2$ oder $2$ und die Ordinate $-1$ oder $1$ sein. Die Zeichen sind unabhängig, da jedes Paar ersetzt $4+1=5$ und $4-1=3$. Es gibt vier Schnittpunkte, zwei pro Hyperbelast. Nur Paare mit passenden Zeichen zu halten würde $(2,-1)$ und $(-2,1)$ verlieren, obwohl beide die gleichen Bedingungen erfüllen. Die Abbildung überprüft die Zählung, indem sie Symmetrie über beide Achsen zeigt.

::grafico{f="sqrt(x^2-3);-sqrt(x^2-3)" curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.283185307" xmin=-3.5 xmax=3.5 ymin=-3.5 ymax=3.5 uguale=1 punti="-2,1,pieno,A;2,1,pieno,B;-2,-1,pieno,C;2,-1,pieno,D" legenda="y=\sqrt{x^2-3};y=-\sqrt{x^2-3};x^2+y^2=5" titolo="Die vier gemeinsamen Punkte bilden ein achsenparalleles Rechteck."}
:::

## Berührung und Parameter

:::teorema{#tangenza titolo="doppelte Nullstelle und Kontaktstelle"}
Um eine Tangente in einer Familie von Geraden zu finden, ersetzen Sie die Gerade in die Kegelschnitt Gleichung. Wenn die Schnittgleichung quadratisch ist und der Kegelschnitt nicht degeneriert ist, identifiziert eine wiederholte Wurzel den Berührpunkt. Die Parameterwerte finden Sie durch Einstellung $\Delta=0$ und ersetzen Sie die Wurzel in die Geradengleichung. Das ergibt den Berührpunkt sowie die Tangente.
:::

:::esempio{titolo="Tangente zu einem Parabel mit fest angebrachter Steigung"}
Für $y=x^2$ und $y=2x+q$ ergibt das System $x^2-2x-q=0$. Der Koeffizient von $x^2$ ist $1$ für jeden $q$, also gilt die Diskriminante.
$$
\Delta=(-2)^2-4(1)(-q)=4+4q=0
\qquad\Longrightarrow\qquad q=-1.
$$
Bei diesem Wert wird die Gleichung $(x-1)^2=0$. Die Kontaktstelle ist $(1,1)$ und die Tangente $y=2x-1$. Da $x^2-(2x-1)=(x-1)^2\geq0$ bleibt die Parabel über der Tangente und hat nur am berechneten Punkt die gleiche Koordinaten.
:::

:::attenzione
Die Bedingung $\Delta=0$ erfordert einen nichtzero quadratischen Koeffizienten. Für $x^2-y^2=1$ und $y=x+1$ wird der quadratische Term abgesagt, $-2x-1=1$. Die einzige Kreuzung ist $(-1,0)$, aber die Gerade hat Steigung $1$ und ist parallel zu einer Asymptote. Die Tangente am Scheitelpunkt ist die vertikale Gerade $x=-1$. Es ist daher notwendig, den Grad der Gleichung vor dem Zählen von Wurzeln zu bestimmen.
:::

::::teorema{titolo="Berührunga zu einem Parabel für die Fertigstellung des Quadrats"}
Für die Parabel $y=x^2$ und eine feste Steigung $m$ ist die Tangente $y=mx-\dfrac{m^2}{4}$ und berührt die Kurve bei Abscissa $\dfrac m2$. Diese Formel gibt die Gerade ohne Berechnung der Diskriminante.

:::dimostrazione
Der Unterschied zwischen den Koordinaten von $y=x^2$ und $y=mx+q$ kann wie folgt geschrieben werden:
$$
x^2-mx-q=\left(x-\frac m2\right)^2-\left(q+\frac{m^2}{4}\right).
$$
Ein gemeinsamer Punkt mit doppelter Wurzel wird erreicht, wenn der Term aus dem Quadrat ist null. $q=-\dfrac{m^2}{4}$ und die Wurzel ist $x=\dfrac m2$. Wenn $q+\dfrac{m^2}{4}$ positiv ist, gibt es zwei unterschiedliche Wurzeln. Wenn es negativ ist, bleibt der ordinate Unterschied positiv und die Gerade bleibt unterhalb der Parabel.
:::
::::

:::esempio
Für $m=2$ ist die Tangente $y=2x-1$. Die Erhöhung des Abschnitts von $-1$ auf $0$ ergibt $(0,0)$ und $(2,4)$. Die Herabsetzung von $-1$ auf $-2$ gibt keine gemeinsamen Punkte, weil das Quadrat $(x-1)^2$ gleich $-1$ hätte. Die drei Geraden sind parallel, so dass nur ihre vertikale Verschiebung die Anzahl der Schnittpunkte bestimmt.

::grafico{f="x^2;2*x-1;2*x" xmin=-2 xmax=3.5 ymin=-3 ymax=6 uguale=1 punti="1,1,pieno,T;0,0;2,4" segmenti="-0.5,-3,3.5,5" legenda="y=x^2;y=2x-1;y=2x" titolo="Die Tangente geht durch $T=(1,1)$. Die obere Parallele ist eine Sekante. Die untere gestrichelte Parallele trifft die Kurve nicht."}
:::

## Geometrische Orte und Abstände

:::teorema{#luoghi titolo="Übersetzen eines Zustands in der Entfernung"}
Um einen Ort zu finden, weisen Sie Koordinaten $(x,y)$ dem variablen Punkt zu und schreiben Sie die entsprechenden Distanzen. Gleiche Längen haben gleiche Quadrate. Umgekehrt sind zwei Längen mit gleichen Quadraten gleich, weil beide nicht negativ sind. Dadurch können Quadratwurzeln aus der Entfernung von Gleichen entfernt werden, ohne Fremdpunkte einzuführen.
:::

:::esempio{titolo="Punkte von zwei festen Punkten"}
Für $A=(-2,0)$ und $B=(4,0)$, die Bedingung $PA=PB$ und die Entfernung Formel geben
$$
\begin{aligned}
(x+2)^2+y^2&=(x-4)^2+y^2\\
x^2+4x+4&=x^2-8x+16\\
12x&=12\\
x&=1 .
\end{aligned}
$$
Die Quadrate stornieren, weil sie die gleichen Koeffizienten haben. Der Lokus ist eine senkrechte Linie bis $AB$ an seinem Mittelpunkt $(1,0)$. Jeder Punkt auf dieser Linie erfüllt die Gleichheit der Quadrate und damit der Distanzen selbst.
:::

:::esempio{titolo="Abstand von einem Punkt und einer Gerade"}
Die Punkte von $F=(0,2)$ und die Gerade $y=-2$ entsprechen $\sqrt{x^2+(y-2)^2}=|y+2|$. Der Betrag misst die Entfernung von der Geraden selbst für Punkte unterhalb. Auf dem Quadrat ist es
$$
\begin{aligned}
x^2+(y-2)^2&=(y+2)^2\\
x^2+y^2-4y+4&=y^2+4y+4\\
x^2&=8y .
\end{aligned}
$$
Dies ist die Parabel mit Scheitelpunkt $(0,0)$ und einer vertikalen Achse. Der Punkt $(4,2)$ liegt auf der Kurve. Es sind $4$ Einheiten aus dem Brennpunkt und dem Directrix, wie der Lokus es benötigt.

::grafico{f="x^2/8;-2" xmin=-6 xmax=6 ymin=-4 ymax=6 uguale=1 punti="0,0,pieno,V;0,2,pieno,F;4,2,pieno,P;4,-2,pieno,H" segmenti="0,2,4,2;4,2,4,-2" legenda="y=\dfrac{x^2}{8};y=-2" titolo="Die Strecken $FP$ und $PH$ haben beide die Länge $4$."}

:::

:::esempio{titolo="Abstand von zwei parallelen Geraden"}
$r$ und $s$ sind die Geraden $y=1$ und $y=5$. Ein Punkt $P=(x,y)$ hat Entfernungen $|y-1|$ und $|y-5|$, da die Strecken senkrecht zu den Geraden senkrecht sind. Da beide Entfernungen nicht negativ sind, bewahrt die Gleichwertigkeit der beiden Systeme die Lösungen.
$$
\begin{aligned}
(y-1)^2&=(y-5)^2\\
y^2-2y+1&=y^2-10y+25\\
8y&=24\\
y&=3 .
\end{aligned}
$$
Die Abszisse bleibt frei, so dass der Ort die gesamte horizontale Gerade halb zwischen ihnen ist. Jeder Punkt auf dieser Linie ist tatsächlich $2$ Einheiten von jeder gegebenen Linie. Die gleiche Argumentation gilt für die verschiedenen horizontalen Geraden $y=u$ und $y=v$ durch Änderung der Konstanten. Der Ort hat immer die Koordinaten $\dfrac{u+v}{2}$. Für verschiedene vertikale Geraden gilt dieselbe Beziehung zwischen den Abscissen.
:::
