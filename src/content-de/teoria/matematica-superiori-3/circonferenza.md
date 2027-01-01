---
titolo: "Kreislinien, Geraden und Tangenten"
sommario: "Vom Mittelpunkt und Radius zur Kreisgleichung. Verfahren zur Bestimmung von Schnittpunkten, Tangenten, Sehnen und gemeinsamen Punkten zweier Kreise."
---

## Mittelpunkt, Radius und Gleichung

:::definizione{#centro titolo="Geometrischer Ort aller Punkte mit festem Abstand"}
Die **Kreislinie** mit Mittelpunkt $C(h,k)$ und Radius $r>0$ ist die Menge aller Punkte $P(x,y)$, für die $CP=r$ gilt. Die Buchstaben $h$ und $k$ bezeichnen die festen Koordinaten des Mittelpunkts. Dagegen ändern sich $x$ und $y$ mit der Lage von $P$. Der Abstand $CP$ ist die Länge der Hypotenuse eines rechtwinkligen Dreiecks, dessen waagerechte und senkrechte Kathete die Längen $|x-h|$ und $|y-k|$ haben. Nach dem Satz des Pythagoras gilt
$$
CP^2=(x-h)^2+(y-k)^2.
$$
Da $CP$ und $r$ beide nicht negativ sind, sind die Abstände genau dann gleich, wenn ihre Quadrate gleich sind. Dies gibt die Gleichung
$$
(x-h)^2+(y-k)^2=r^2 .
$$
Diese Form lässt uns die Gleichung aus der Mitte und einer einzigen Entfernung schreiben.
:::

:::esempio{titolo="Von Mittelpunkt und Radius zur Gleichung"}
Für $C(1,-2)$ und $r=3$ beträgt die Differenz zwischen den vertikalen Koordinaten $y-(-2)=y+2$. Die Gleichung ist daher $(x-1)^2+(y+2)^2=9$. Auf der horizontalen Geraden $y=-2$ ist das zweite Quadrat null, so dass die Axt der Extreme des horizontalen Durchmessers $1-3=-2$ und $1+3=4$ beträgt. Ebenso erhalten von $x=1$ die Bestellungen $-5$ und $1$. Diese vier Punkte helfen uns, die Kurve mit der gleichen Skala auf beiden Achsen zu zeichnen.

::grafico{curve="1+3*cos(t),-2+3*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-6 ymax=3 uguale=1 punti="1,-2,pieno,C;-2,-2;4,-2;1,-5;1,1" segmenti="-2,-2,4,-2;1,-5,1,1" legenda="(x-1)^2+(y+2)^2=9" titolo="Den waagerechten und den senkrechten Durchmesser erhält man, indem man jeweils eine Koordinate des Mittelpunkts festhält."}

:::

:::attenzione
In Gleichung $(x-1)^2+(y+2)^2=9$ ist die Sortierung des Mittelpunkts $-2$. $y=-2$ macht $y+2$ Null. Die Zahl $9$ ist das Quadrat des Radius, also der Radius $3$.
:::

:::osservazione{titolo="Verschiebung und Symmetrie am Mittelpunkt ablesen"}
Wenn die Kurve durch Vektor $(u,v)$ verschoben wird, wird den Mittelpunkt $(h+u,k+v)$. Tatsächlich bleiben die Koordinatenunterschiede zwischen einem Punkt und dem Mittelpunkt gleich, weil beide dieselbe Verschiebung erfahren. Die Spiegelung an eine Koordinatenachse bewahrt auch den Abstand vom Mittelpunkt. Über die $y$-Achse ändert sich nur das Vorzeichen der horizontalen Koordinaten. Für den Kreis $(x-2)^2+(y-1)^2=4$ wird den Mittelpunkt $(2,1)$ daher $(-2,1)$, und die reflektierte Gleichung ist $(x+2)^2+(y-1)^2=4$. Der Punkt $(2,3)$ entspricht $(-2,3)$, die noch zwei Einheiten über dem neuen Mittelpunkt liegt.

::grafico{curve="2+2*cos(t),1+2*sin(t),0,6.283185307;-2+2*cos(t),1+2*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-3 ymax=5 uguale=1 punti="2,1,pieno,C;-2,1,pieno,C';2,3,pieno,P;-2,3,pieno,P'" segmenti="-2,3,2,3;-2,1,2,1" legenda="(x-2)^2+(y-1)^2=4;(x+2)^2+(y-1)^2=4" titolo="Bei der Spiegelung an der $y$-Achse bleiben die Ordinaten und der Radius unverändert."}

:::

## Allgemeine Form und entartete Fälle

::::teorema{#generale titolo="Quadratische Ergänzung"}
$D,E,F$ sind reelle Zahlen in der Gleichung $x^2+y^2+Dx+Ey+F=0$. Wir fangen an
$$
q=\frac{D^2+E^2}{4}-F .
$$
Wenn $q>0$, die Gleichung den Kreis mit Mittelpunkt $C\left(-\dfrac D2,-\dfrac E2\right)$ und Radius $r=\sqrt q$ darstellt. Wenn $q=0$, der Ort ist der einzige Punkt $C$, auch als degenerierter Kreis. Wenn $q<0$, der wahre Ort leer ist. Das Vorzeichen $q$ bestimmt daher, ob es einen Kreis mit positivem Radius gibt.

:::dimostrazione
Um das Quadrat mit linearem Term $Dx$ zu erhalten, Quadrat die binomiale $x+\dfrac D2$. Seine Ausdehnung enthält die Konstante $\dfrac{D^2}{4}$, die auch subtrahiert werden muss, um das ursprüngliche Polynom zu halten. Die gleiche Berechnung gilt für $y^2+Ey$. Die Konstanten nach rechts verschieben
$$
\begin{aligned}
x^2+Dx+y^2+Ey&=-F,\\[4pt]
\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2
&=\frac{D^2}{4}+\frac{E^2}{4}-F.
\end{aligned}
$$
Die linke Seite ist eine Summe von zwei Quadraten. Es kann positiv oder null sein. Im zweiten Fall müssen beide Quadrate verschwinden, also ist der einzige Punkt $C$. Für eine positive rechte Seite gilt die Definition eines Kreises.
:::
::::

:::esempio{titolo="Mittelpunkt und Radius durch eine einzige quadratische Ergänzung"}
Für $x^2+y^2-2x+4y-4=0$, Gruppe die Terme in $x$ und in $y$. Es fügt $1$ hinzu, um das Quadrat in $x$ und $4$ für das in $y$ zu ergänzen.
$$
\begin{aligned}
x^2-2x+y^2+4y&=4,\\
(x^2-2x+1)+(y^2+4y+4)&=4+1+4,\\
(x-1)^2+(y+2)^2&=9 .
\end{aligned}
$$
Der Mittelpunkt ist $C(1,-2)$ und der Radius $3$. Die Familie $x^2+y^2-2x+4y+m=0$ ist die gleiche, die Mitte $q=5-m$. Für $m<5$ gibt es einen Kreis, für $m=5$ ist den Mittelpunkt der einzige Punkt, und für $m>5$ ist der Lokus leer.
:::

:::osservazione
Um die allgemeine Form zu erkennen, müssen die Koeffizienten $x^2$ und $y^2$ gleich und nicht Null sein, und der Koeffizient von $xy$ muss gleich sein. Zum Beispiel teilen Sie in $2x^2+2y^2-8x+6=0$ die gesamte Gleichung durch $2$ vor dem Ablesen $D=-4$ und $F=3$. Hier $q=1$ und den Mittelpunkt ist $(2,0)$. Das Schild von $q$ muss nach der Division noch überprüft werden.
:::

:::esempio{titolo="Konstantes Glied einer Schar"}
Betrachten wir $x^2+y^2-4x-2y+F=0$. Die Quadrate ergänzen $4$ und $1$, geben
$$
(x-2)^2+(y-1)^2=5-F .
$$
Der Mittelpunkt $(2,1)$ bleibt fest. Für $F=-4$ ist der Radius $3$, für $F=4$ $1$. Mit $F$ steigt von $-4$ auf $5$, der Quadratradius sinkt von $9$ auf $0$. Der größere Kreis umschließt den kleineren, weil jeder Punkt des letzteren $1<3$ Einheiten aus dem gemeinsamen Mittelpunkt hat. Bei $F=5$ müssen beide Quadrate Null sein, so dass nur Punkt $C$ bleibt.

::grafico{curve="2+3*cos(t),1+3*sin(t),0,6.283185307;2+cos(t),1+sin(t),0,6.283185307" xmin=-3 xmax=7 ymin=-3 ymax=5 uguale=1 punti="2,1,pieno,C;3,1;5,1" segmenti="2,1,5,1" legenda="F=-4;F=4" titolo="Die Kreise sind konzentrisch. Für $F=5$ bleibt nur der Mittelpunkt $C$."}

:::

## Punkte auf, innerhalb und außerhalb der Kreislinie

:::teorema{#punti titolo="Vergleich der Abstandsquadrate"}
Bei einem Kreis mit Radius $r>0$ und Mitte $C$ befindet sich ein Punkt $P$ auf dem Kreis, wenn $CP^2=r^2$, innen wenn $CP^2<r^2$ und außen bei $CP^2>r^2$. Vergleich der Quadrate vermeidet die Auswertung einer Quadratwurzel. Die **geschlossene Scheibe** besteht aus den Punkten mit $CP^2\leq r^2$.
:::

:::esempio{titolo="Drei Lagen relativ zum selben Mittelpunkt"}
Für den Kreis $x^2+y^2=25$, vergleichen Sie $25$ mit den Quadratabständen vom Ursprung zu $P(3,4)$, $Q(1,1)$ und $R(5,3)$.
$$
\begin{aligned}
CP^2 &= 3^2+4^2=25,\\
CQ^2 &= 1^2+1^2=2,\\
CR^2 &= 5^2+3^2=34 .
\end{aligned}
$$
$P$ ist auf der Kurve, $Q$ ist innen und $R$ nach außen. $R$ hat die gleiche Abszissene wie Punkt $(5,0)$ auf der Kurve. Seine ordentliche nichts erhöht die Entfernung von der Mitte, so dass es außerhalb des Kreises ist.

::grafico{curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;3,4,pieno,P;1,1,pieno,Q;5,3,pieno,R" segmenti="0,0,3,4" legenda="x^2+y^2=25" titolo="$P$ liegt auf der Kurve, $Q$ im Inneren und $R$ außerhalb."}

:::

:::teorema{#distanza-curva titolo="Abstand eines Punkts von der Kreislinie"}
Bei einem Punkt $P$ in der Ebene ist der Abstand zum Kreis mit Mittelpunkt $C$ und Radius $r$ das Minimum von $PQ$, da $Q$ entlang des Kreises variiert. Schreiben Sie $\rho=CP$ für die Entfernung vom Mittelpunkt. Die Anwendung der Dreiecksungleichung in beide Richtungen gibt
$$
PQ\geq CP-CQ=\rho-r,\qquad
PQ\geq CQ-CP=r-\rho .
$$
Daher $PQ\geq |\rho-r|$. Wenn $P\neq C$, der Strahl von $C$ bis $P$ einen Punkt des Kreises im Abstand $|\rho-r|$ von $P$ enthält. Dies erreicht das Minimum, so:
$$
d(P,\text{Kreis})=|\rho-r| .
$$
Wenn $P=C$, jeder Punkt des Kreises ist in Abstand $r$, und die Formel gibt das gleiche Ergebnis. Das Minimum ist genau an den Punkten auf dem Kreis Null.
:::

:::esempio{titolo="Ein Punkt nahe dem Rand einer Laufbahn"}
Die Kante einer Strecke wird mit $x^2+y^2=100$ modelliert, wobei die Koordinaten in Metern gemessen werden. $P(3,4)$ ist die Entfernung vom Mittelpunkt $5$. Der nächste Punkt am Rand wird gefunden, indem der Radius bis $P$ auf $10$ vom Mittelpunkt aus verlängert wird. Die Verdoppelung der Koordinaten ergibt $Q(6,8)$. Der Abstand von $P$ bis $Q$ beträgt $\sqrt{3^2+4^2}=5$, was $10-5$ entspricht. Da $P$ im Inneren ist, ist die Entfernung zur Scheibe als Region gleich Null.
:::

## Kreis aus gegebenen Daten bestimmen

:::teorema{#diametro titolo="Endpunkte des Durchmessers"}
Wenn $A$ und $B$ die unterschiedlichen Endpunkte eines Durchmessers sind, ist den Mittelpunkt $C$ ihr Mittelpunkt und der Radius $r=\dfrac{AB}{2}$. Jeder Durchmesser durchläuft den Mittelpunkt, was der gleiche Abstand von beiden Endpunkten ist. Die Zahl eines Durchmessers bestimmt somit nur einen Umfang.
:::

:::esempio{titolo="Ein schräger Durchmesser"}
Für $A(-1,2)$ und $B(5,6)$ sind der Mittelpunkt und das Quadrat des Radius
$$
\begin{aligned}
C&=\left(\frac{-1+5}{2},\frac{2+6}{2}\right)=(2,4),\\[5pt]
r^2&=\frac{(5-(-1))^2+(6-2)^2}{4}=\frac{36+16}{4}=13.
\end{aligned}
$$
Das Quadrat durch $4$ zu teilen, bedeutet, die Länge $AB$ zu halbieren, bevor es squaring. Die Gleichung ist $(x-2)^2+(y-4)^2=13$. Um die Zugehörigkeit von $A$ zu überprüfen, ersetzen Sie seine Koordinaten und erhalten $(-3)^2+(-2)^2=13$.
:::

:::teorema{#tre-punti titolo="Kreis durch drei Punkte"}
Drei nicht-kollineare Punkte bestimmen einen Kreis. Der Mittelpunkt ist gleich weit von zwei Punkten $A,B$ entfernt, so dass es auf dem senkrechten Winkelhalbierende von $AB$ liegt. Das gleiche gilt für die Strecke $AC$. Da $AB$ und $AC$ unterschiedliche Richtungen haben, treffen sich ihre senkrechten Winkelhalbierende an einem Punkt. Dieser Punkt ist der gleiche Abstand von allen drei Punkten, also ist er das erforderliche Mittelpunkt. Alternativ ersetzen Sie die drei Koordinatenpaare in die allgemeine Form und lösen ein lineares System für $D,E,F$.
:::

:::esempio{titolo="Drei gegebene Punkte mit einer waagerechten Sehne"}
Für $A(0,0)$ und $B(4,0)$ beträgt der rechtwinklige Winkelhalbierende $AB$ $x=2$. Mit einer dritten Punkt $Q(2,4)$ hat den Mittelpunkt die Form $C(2,k)$ und muss $CA^2=CQ^2$ erfüllen.
$$
\begin{aligned}
2^2+k^2&=(k-4)^2,\\
4+k^2&=k^2-8k+16,\\
k&=\frac{3}{2}.
\end{aligned}
$$
Da $r=CQ=4-\dfrac32=\dfrac52$ ist die Gleichung $(x-2)^2+\left(y-\dfrac32\right)^2=\dfrac{25}{4}$. Der Durchschnitt von $AB$ bestellte $0$, während den Mittelpunkt $\dfrac32$ bestellte. Die Sehne $AB$ hat keinen Durchmesser.
:::

:::esempio{titolo="Mittelpunkt als Schnittpunkt zweier Mittelsenkrechten"}
Sia $A(0,0)$, $B(4,0)$ und $Q(0,2)$. Für $CA=CB$ muss die horizontale Koordinate des Mittelpunkts $2$ betragen. Für $CA=CQ$ muss seine vertikale Koordinate $1$ betragen. Es wird $C(2,1)$ und $r^2=2^2+1^2=5$. Die anderen beiden Quadratabstände sind
$$
\begin{aligned}
CB^2&=(4-2)^2+(0-1)^2=5,\\
CQ^2&=(0-2)^2+(2-1)^2=5 .
\end{aligned}
$$
Die Gleichung ist daher $(x-2)^2+(y-1)^2=5$. Hier ist Dreieck $ABQ$ bei $A$ rechtwinklig. Der Mittelpunkt liegt auf Strecke $BQ$, was $BQ$ einen Durchmesser ergibt. Die drei Punkte lassen uns sowohl die Gleichung identifizieren und welche Paare diametral entgegengesetzt sind.

::grafico{curve="2+sqrt(5)*cos(t),1+sqrt(5)*sin(t),0,6.283185307" xmin=-1 xmax=5 ymin=-2 ymax=4 uguale=1 punti="0,0,pieno,A;4,0,pieno,B;0,2,pieno,Q;2,1,pieno,C" segmenti="2,-1,2,3;-0.5,1,4.5,1" linee="0,0 4,0 0,2 0,0" legenda="(x-2)^2+(y-1)^2=5" titolo="Die Mittelsenkrechten der Strecken $AB$ und $AQ$ bestimmen jeweils eine andere Koordinate des Mittelpunkts."}

:::

## Schnittpunkte mit einer Geraden

:::teorema{#intersezioni titolo="Substitution und Diskriminante"}
Betrachten Sie einen Kreis mit positivem Radius. Um seine gemeinsamen Punkte mit einer Geraden $y=mx+q$ zu finden, ersetzen Sie $y$ durch $mx+q$ in der Kreisgleichung. Der Koeffizient $x^2$ ist $1+m^2>0$, also ist die resultierende Gleichung quadratisch. Wenn die Diskriminante positiv ist, gibt es zwei reelle Lösungen und die Gerade ist ein **secant**. Mit Null-Diskriminierend gibt es nur einen Punkt und die Gerade ist **sexy**. Bei negativem Diskriminierungsverhalten ist die Gerade **Extern**. Für eine vertikale Gerade $x=t$ ersetzen $x$ und lösen eine Gleichung in $y$.
:::

:::esempio{titolo="Von den Lösungen zu den Koordinaten"}
Bestimmen Sie die Kreuzung von $x^2+y^2=25$ und $y=x+1$. Substitution und Vereinfachung
$$
\begin{aligned}
x^2+(x+1)^2&=25,\\
x^2+x-12&=0,\\
(x+4)(x-3)&=0.
\end{aligned}
$$
Die Axt beträgt $-4$ und $3$. Um die bestellten Werte zu ermitteln, wird die Gleichung der Geraden verwendet, die jedem Abszisse einen Wert zuweist. Die Punkte sind $A(-4,-3)$ und $B(3,4)$. Zur Kontrolle für $B$ haben wir $3^2+4^2=25$ und $4=3+1$.

::grafico{f="x+1" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=7 uguale=1 punti="-4,-3,pieno,A;3,4,pieno,B" legenda="y=x+1;x^2+y^2=25" titolo="Die Lösungen der Gleichung in $x$ liefern die Abszissen von $A$ und $B$."}

:::

:::esempio{titolo="Vergleich dreier senkrechter Geraden"}
Für $(x-1)^2+(y+2)^2=9$ und $x=t$ erhalten wir $(y+2)^2=9-(t-1)^2$. Wenn $t=1$, die rechte Seite $9$ ist, also $y=-5$ oder $y=1$. Mit $t=4$ ist es $0$ wert, also ist die einzige Bestellung $-2$. Wenn $t=5$, es ist $-7$, also kein wirklicher Punkt liegt auf beiden Kurven.
:::

::::teorema{#distanza-retta titolo="Projektion auf die Normale der Geraden"}
Für eine Zeile $\ell\colon ax+by+c=0$ mit $(a,b)\ne(0,0)$ ist der Normalenvektor $(a,b)$. Die Entfernung von $C(h,k)$ zur Geraden ist
$$
d(C,\ell)=\frac{|ah+bk+c|}{\sqrt{a^2+b^2}} .
$$
Der Zähler kommt von der Substitution der Koordinaten des Mittelpunkts. Der Nenner korrigiert die Skala der Koeffizienten. Die Multiplikation der Gleichung der gleichen Linie mit einer ungleich Nullzahl ergibt daher den gleichen Abstand.

:::dimostrazione
Der Fuß der Senkrechten ist auf der Geraden durch $C$ in Richtung $(a,b)$. Es kann als $H=(h+ta,k+tb)$ für etwa $t\in\mathbb R$ geschrieben werden. $H$ zu lügen auf $\ell$ gibt
$$
a(h+ta)+b(k+tb)+c=0
\quad\Longrightarrow\quad
t=-\frac{ah+bk+c}{a^2+b^2}.
$$
Der Vektor von $C$ bis $H$ ist $t(a,b)$, mit Länge $|t|\sqrt{a^2+b^2}$. Die Formel ist die Substitution für $t$.
:::
::::

:::esempio{titolo="Drei Parallelen mit unterschiedlicher Schnittpunktzahl"}
Für $x^2+y^2=16$ beträgt die Entfernung vom Mittelpunkt bis $y=q$ $|q|$. Substitution ergibt $x^2=16-q^2$. Bei $q=2$ ist das Quadrat $12$, also trifft die Gerade zweimal auf den Kreis. Bei $q=4$ bleibt nur noch $(0,4)$ übrig. Bei $q=5$ haben wir $x^2=-9$, also fehlt die Gerade dem Kreis. Die geometrische Prüfung gibt die gleichen drei Fälle durch Vergleich $|q|$ mit dem Radius $4$.

::grafico{f="2;4;5" curve="4*cos(t),4*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-5 ymax=6 uguale=1 punti="-3.464101615,2,pieno,A;3.464101615,2,pieno,B;0,4,pieno,T" legenda="y=2;y=4;y=5;x^2+y^2=16" titolo="Die Sekante geht durch $A$ und $B$, die Tangente durch $T$. Die letzte Gerade ist eine Passante."}

:::

## Tangenten in einem Punkt und mit vorgegebener Richtung

::::teorema{#tangenti titolo="Abstand des Mittelpunkts und Richtung des Radius"}
$C(h,k)$ die Mitte und $r>0$ den Radius. Die Gerade $\ell\colon ax+by+c=0$ mit $(a,b)\neq(0,0)$ ist genau dann tangent, wenn ihr Abstand $d(C,\ell)$ vom Mittelpunkt $r$ entspricht. Wenn bei $P_0(x_0,y_0)$ Berührungen auftreten, ist der Vektor $\overrightarrow{CP_0}$ senkrecht zur Geraden, so dass der Berührungente Gleichung hat
$$
(x_0-h)(x-h)+(y_0-k)(y-k)=r^2 .
$$

:::dimostrazione
$H$ sei der Fuß des Senkrechten von $C$ bis $\ell$. Jeder Punkt $P$ auf der Strecke erfüllt $CP^2=CH^2+HP^2$. Wenn $CH=r$, die einzige Möglichkeit, $CP=r$ zu erhalten, ist, $HP=0$ zu verlangen, also ist der gemeinsame Punkt $H$. Wenn $CH<r$, die beiden Positionen auf der Geraden in Abstand $\sqrt{r^2-CH^2}$ von $H$ liegen auf dem Kreis. Wenn $CH>r$, keine Position erfüllt die Gleichheit. Im Tangentenfall $P_0=H$ erhalten wir die Gleichung, indem wir das Skalarprodukt von $\overrightarrow{CP_0}$ und $\overrightarrow{P_0P}$ auf Null setzen. Die Konstanten neu zuordnen, verwendet $(x_0-h)^2+(y_0-k)^2=r^2$.
:::
::::

:::esempio{titolo="Tangente in einem gegebenen Punkt"}
Auf $x^2+y^2=25$ liegt der Punkt $P_0(3,4)$ auf dem Kreis, weil $3^2+4^2=25$. Der Radius hat Komponenten $(3,4)$, so dass die Tangente durch $P_0$ erfüllt
$$
3(x-3)+4(y-4)=0 \quad\Longleftrightarrow\quad 3x+4y=25 .
$$
Der Abstand vom Mittelpunkt zur Geraden beträgt je nach Bedarf $\dfrac{25}{\sqrt{3^2+4^2}}=5$. Die Methode gibt auch die vertikale Tangente bei $(5,0)$, wo die Gleichung wird $5(x-5)=0$.

::grafico{f="(25-3*x)/4" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-6 ymax=7 uguale=1 punti="0,0,pieno,C;3,4,pieno,P" segmenti="0,0,3,4" legenda="3x+4y=25;x^2+y^2=25" titolo="Der Radius $CP$ steht im Punkt $P$ senkrecht auf der Tangente."}

:::

:::esempio{titolo="Zwei parallele Tangenten"}
Um die Tangenten zu finden $(x-1)^2+(y+2)^2=9$ parallel zu $4x+3y=0$, suchen Sie $q$ in $4x+3y=q$. Der Zähler in der Entfernungsformel für $C(1,-2)$ ist $|4-6-q|=|q+2|$ und der Nenner ist $5$. Da der Radius $3$ ist, bekommen wir
$$
\frac{|q+2|}{5}=3 \quad\Longleftrightarrow\quad q=-2\pm15 .
$$
Die beiden Tangenten sind daher $4x+3y=13$ und $4x+3y=-17$. Die beiden Konstanten sind im Mittel $-2$, die Konstante für die parallele Gerade durch die Mitte.
:::

:::esempio{titolo="Tangenten durch einen äußeren Punkt"}
Betrachten wir den Kreis $x^2+y^2=9$ und den äußeren Punkt $T(5,0)$. Wenn $P_0(x_0,y_0)$ ein Kontaktpunkt ist, hat die Tangente bei $P_0$ die Gleichung $x_0x+y_0y=9$. Die Anforderung der Tangente zu enthalten $T$ gibt $5x_0=9$. Die Bedingung der Zugehörigkeit von $P_0$ zum Umfang bestimmt noch zwei bestellt.
$$
\begin{aligned}
x_0&=\frac95,\\
y_0^2&=9-\left(\frac95\right)^2=\frac{144}{25},\\[4pt]
y_0&=\pm\frac{12}{5}.
\end{aligned}
$$
Die Kontaktkoordinaten geben den beiden Tangenten $9x+12y=45$ und $9x-12y=45$. Sie sind symmetrisch um die $x$-Achse. In jedem rechtwinkligen Dreieck $CTP_0$ hat die Hypotenuse $CT$ Länge $5$ und der Radius $CP_0$ Länge $3$. Die Strecke von $T$ bis zu beiden Kontaktpunkten hat somit Länge $\sqrt{5^2-3^2}=4$.
:::

:::osservazione{titolo="Anzahl der Tangenten durch einen Punkt"}
Wenn $T$ ist der Ort, an dem die Tangenten in der Herkunftsangabe zu übergeben sind $C$ Kontaktstellen $P_0$ gleichzeitig $CP_0=r$ und $\overrightarrow{CP_0}\cdot\overrightarrow{CT}=r^2$. Die horizontale Achse mit $CT$ und Einstellung $d=CT>0$ ausrichten, wird die zweite Gleichung $dx_0=r^2$. Die vertikale Gerade $x_0=\dfrac{r^2}{d}$ trifft den Kreis zweimal, wenn $d>r$, einmal, wenn $d=r$, und überhaupt nicht, wenn $0<d<r$. Kein Tangentendurchgang durch $C$, weil jede Linie durch die Mitte einen Durchmesser ausschneidet.

::grafico{f="(45-9*x)/12;(9*x-45)/12" curve="3*cos(t),3*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-5 ymax=5 uguale=1 punti="0,0,pieno,C;5,0,pieno,T;1.8,2.4,pieno,P;1.8,-2.4,pieno,Q" segmenti="0,0,1.8,2.4;0,0,1.8,-2.4;1.8,-2.4,1.8,2.4" legenda="9x+12y=45;9x-12y=45;x^2+y^2=9" titolo="Die Berührpunkte $P$ und $Q$ haben dieselbe Abszisse $\dfrac95$ und liegen symmetrisch zur Geraden $CT$."}

:::

## Sehnen und Abstände vom Mittelpunkt

:::teorema{#corde titolo="Vom rechtwinkligen Dreieck zur Länge"}
$AB$ sei eine Sehne, eine Strecke, das zwei verschiedene Punkte desselben Kreises verbindet. Die senkrechte zur Geraden $AB$ durch die Mitte trifft auf die Sehne in seinem Mittelpunkt $H$. Tatsächlich haben rechtwinklige Dreiecke $CHA$ und $CHB$ gleiche Hypotenuse $r$ und teilen sich die Seite $CH$, also $HA=HB$. Einstellung $d=CH<r$, das Pythagorean Satz gibt
$$
AB=2\,HA=2\sqrt{r^2-d^2} .
$$
Wird die Sehnenlänge $L$ angegeben, ergibt die gleiche Gleichung $d=\sqrt{r^2-\left(\dfrac L2\right)^2}$. Der Fall $d=0$ gibt einen Durchmesser, den längsten Sehne.
:::

:::esempio{titolo="Von der Sehne zur Höhe einer Geraden"}
Ein Umfang von $(0,0)$ und Radius $5$ wird durch eine horizontale Gerade in einem Seil von $8$ Länge durchtrennt. Die Halbchorde misst $4$, also $d^2=25-16=9$. Der Abstand vom Ursprung zu $y=q$ beträgt $|q|$, also $q=3$ oder $q=-3$. Die beiden Sehnen sind kongruent und symmetrisch um die $x$-Achse.

::grafico{f="3;-3" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;0,3,pieno,H;4,3,pieno,B;-4,3,pieno,A;-4,-3;4,-3" segmenti="0,0,0,3;0,0,4,3" legenda="y=3;y=-3;x^2+y^2=25" titolo="Das Dreieck $CHB$ hat die Hypotenuse $5$ und die Katheten $3$ und $4$."}

:::

::::teorema{#corde-e-distanza titolo="Zwei Sehnen ohne Längenberechnung vergleichen"}
$L_1,L_2$ seien die Längen von zwei Sehnen desselben Kreises, und $d_1,d_2$ seien die Entfernungen ihrer Geraden von der Mitte. Wenn $d_1<d_2$, dann $L_1>L_2$. Wenn $d_1=d_2$, die Sehnen gleich lang sind. Der Test gilt für Sehnen in jeder Richtung.

:::dimostrazione
Für jedie Sehne ist die quadrierte Halblänge plus der quadrierte Abstand gleich $r^2$. Wenn $d_1<d_2$, dann $d_1^2<d_2^2$ weil Entfernungen nicht negativ sind. Subtrahiert von $r^2$ ergibt
$$
\left(\frac{L_1}{2}\right)^2=r^2-d_1^2
>
r^2-d_2^2=\left(\frac{L_2}{2}\right)^2 .
$$
Die Halblängen sind positiv, so dass die Reihenfolge ihrer Quadrate die Reihenfolge der Längen ist. Für $d_1=d_2$ ergibt die Berechnung stattdessen Gleichheit.
:::
::::

:::esempio{titolo="Eine schräge mit einer waagerechten Sehne vergleichen"}
Für $x^2+y^2=25$ sind $y=3$ und $3x+4y=20$ zu berücksichtigen. Die jeweiligen Entfernungen vom Ursprung sind $3$ und $\dfrac{20}{5}=4$. Die erste Sehne ist daher länger. Tatsächlich messen die Katheten entlang der Geraden $\sqrt{25-9}=4$ und $\sqrt{25-16}=3$, so dass die Sehnen Längen $8$ und $6$ haben.

::grafico{f="3;(20-3*x)/4" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;0,3,pieno,H_1;2.4,3.2,pieno,H_2" segmenti="0,0,0,3;0,0,2.4,3.2" legenda="y=3;3x+4y=20;x^2+y^2=25" titolo="Die näher an $C$ liegende Gerade schneidet die längere Sehne aus, auch wenn die Geraden verschiedene Richtungen haben."}

:::

## Gegenseitige Lage und Potenzgerade

:::teorema{#asse-radicale titolo="Subtraktion der Gleichungen"}
Betrachten Sie zwei Kreise in allgemeiner Form mit unterschiedlichen Mittelpunkte. Subtrahieren ihrer Gleichungen storniert die $x^2$ und $y^2$ Terme. Was bleibt, ist eine Geradengleichung, die **radikale Achse** genannt wird. Jeder gemeinsame Punkt liegt auf dieser Linie. Umgekehrt liegt jeder Punkt, der auf der radikalen Achse und auf jedem Kreis liegt, auch auf dem anderen, da die beiden Polynome an diesem Punkt den gleichen Wert haben. Um die gemeinsamen Punkte zu finden, kreuzen Sie die radikale Achse mit nur einem der Kreise.
:::

:::esempio{titolo="Zwei Schnittpunkte auf derselben Vertikalen"}
Für $x^2+y^2=25$ und $(x-6)^2+y^2=25$ ergibt die Abziehung der allgemeinen Formen $-12x+36=0$, also $x=3$. In der ersten Gleichung, $y^2=25-3^2=16$, die die gemeinsamen Punkte $(3,-4)$ und $(3,4)$. Die Achse ist halb zwischen den Mittelpunkte, weil die Radien gleich sind. Wenn die Radien unterschieden, würde auch die Differenz ihrer Quadrate in der Subtraktion erscheinen.
:::

:::osservazione{titolo="Richtung der Potenzgeraden"}
Schreiben Sie die beiden Kreisgleichungen als Summen von Quadraten mittig bei $C_1(h_1,k_1)$ und $C_2(h_2,k_2)$. Bei Subtraktion werden die Koeffizienten der Terme $x$ und $y$ zu $2(h_2-h_1)$ und $2(k_2-k_1)$ bis zu einem gemeinsamen Zeichen. Diese Koeffizienten bilden einen Vektor parallel zur Richtung von $C_1$ bis $C_2$. Die radikale Achse ist somit senkrecht zur Zentrierlinie. Wenn die Mittelpunkte fixiert bleiben und nur ein Radius verändert sich, ändert sich der konstante Term und die Achse bewegt sich ohne zu drehen. Sind die Radien gleich, so ist die Achse auch der senkrechte Winkelhalbierende der Strecke, das die Mittelpunkte verbindet, da die Gleichheit der beiden Polynome $PC_1^2=PC_2^2$ entspricht.
:::

:::osservazione{titolo="Klassifikation anhand der Radien"}
Für verschiedene Mittelpunkte, lassen $d>0$ ihre Entfernung auseinander sein und $r_1,r_2>0$ die Radien sein. Wenn es einen gemeinsamen Punkt gibt, bilden die drei Längensegmente $d,r_1,r_2$ ein Dreieck, möglicherweise mit kollinearen Eckpunkten.

- Wenn $|r_1-r_2|<d<r_1+r_2$, das Dreieck nicht degeneriert ist und sein dritter Scheitelpunkt auf beiden Seiten der Geraden durch die Mittelpunkte liegen kann. Es gibt also zwei gemeinsame Punkte.
- Wenn $d=r_1+r_2$, liegt der Berührpunkt zwischen den Mittelpunkte. Wenn $d=|r_1-r_2|$, ein Kreis liegt in der anderen und die Berührung ist intern.
- Wenn $d>r_1+r_2$ oder $d<|r_1-r_2|$ nicht schließen kann, sind die Kurven disjunkt.

Für die Zusammenschlüsse geben gleiche Radien zufällige Kreise und ungleiche Radien geben disjunkt Kreise. In diesen Fällen ergibt die Subtraktion der Gleichungen eine Konstante und kann daher keine Zeile definieren.
:::

:::esempio{titolo="Vom Kreisradius zur Anzahl gemeinsamer Punkte"}
Fix $x^2+y^2=16$ und die zweite Mitte $D(6,0)$. Subtraktion für den zweiten Radius $s>0$ gibt
$$
-12x+36=s^2-16
\quad\Longrightarrow\quad
x=\frac{52-s^2}{12}.
$$
Für $s=2$ ist die radikale Achse $x=4$ und enthält nur den Punkt $(4,0)$ des ersten Kreises. Die Mittelpunkte sind durch die Summe der Radien getrennt, was äußere Berührungen ergibt. Für $s=4$ wird die Achse $x=3$. Die beiden vertikalen Koordinaten sind $\pm\sqrt{16-9}=\pm\sqrt7$. Für $s=10$ wird die Achse $x=-4$ und der zweite Kreis umschließt den ersten und berührt sie bei $(-4,0)$. Die Kontaktpunkte in den beiden Tangenten liegen daher auf den gegenüberliegenden Seiten des ersten Zentrums.

::grafico{curve="4*cos(t),4*sin(t),0,6.283185307;6+2*cos(t),2*sin(t),0,6.283185307;6+4*cos(t),4*sin(t),0,6.283185307" xmin=-5 xmax=11 ymin=-5 ymax=5 uguale=1 punti="0,0,pieno,C;6,0,pieno,D;4,0,pieno,T;3,2.645751311,pieno,A;3,-2.645751311,pieno,B" legenda="x^2+y^2=16;(x-6)^2+y^2=4;(x-6)^2+y^2=16" titolo="Für $s=2$ gibt es nur einen Berührpunkt bei $T$. Für $s=4$ sind die Schnittpunkte $A$ und $B$."}

:::
