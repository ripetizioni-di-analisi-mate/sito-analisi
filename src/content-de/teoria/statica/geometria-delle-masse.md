---
titolo: "Schwerpunkte und Flächenträgheitsmomente"
sommario: "Fläche, statische Momente, Schwerpunkt und Flächenträgheitsmomente von Balkenquerschnitten, auch bei zusammengesetzten oder gelochten Querschnitten, sowie Bestimmung der Hauptachsen und Hauptträgheitsmomente."
---

## Ebene Flächen und statisches Moment

:::definizione{#figura-piana titolo="Abschnitt und ebenes Bild"}
Der **Querschnitt** eines Balkens ist die vom Material eingenommene Fläche, die bei einem Schnitt senkrecht zur Balkenachse entsteht. Zur Berechnung der geometrischen Querschnittsgrößen betrachten wir ihn als ebene Figur. Wir bezeichnen die Figur und ihren Flächeninhalt mit $A$ und wählen in ihrer Ebene ein kartesisches Koordinatensystem mit den Achsen $x$ und $y$. Wir zerlegen die Figur gedanklich in so kleine Flächenelemente $dA$, dass für jedes Element nur noch seine Lage $(x, y)$ maßgeblich ist.

Die hier untersuchten Mengen hängen nur von der Form und den Abmessungen des Abschnitts ab. Die Verbindung mit der Massengeometrie ergibt sich aus der Analogie zu einer homogenen Platte, in der die Masse jedes Teils proportional zu seinem Bereich ist. Die Längen werden in $\mathrm{cm}$ (oder $\mathrm{mm}$) und die Fläche in $\mathrm{cm^2}$ gemessen.
:::

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Für eine Funktion $f$ setzt auf $[a, b]$, die Integral $\displaystyle\int_a^b f(t)\,dt$ ist die Obergrenze der Summen $\sum_k f(t_k)\,\Delta t_k$, wenn die Breite der Intervalle $\Delta t_k$ bei Null liegt; wenn $F$ eine primitive $f$ ist, ist $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$ wert. Siehe auch das Argument zur vollständigen Berechnung der Analyse 1.
:::

:::definizione{#momento-statico titolo="Statisches Moment"}
Die **statischen Momente** der Abbildung $A$ gegenüber den Achsen $x$ und $y$ sind
$$
S_x = \int_A y\,dA ,
\qquad
S_y = \int_A x\,dA ,
$$
und messen sich in $\mathrm{cm^3}$. Jedes Element trägt mit seiner Fläche, multipliziert mit der Entfernung mit Zeichen von der Achse, bei: $S_x$ zählt die bestellte $y$, das heißt der Abstand von der Achse $x$. Die Elemente der beiden Teile der Achse geben Beiträge des Gegenteils, so dass ein statischer Moment positiv, negativ oder null sein kann. Der statische Moment ist **Zusatzstoff**: Ist die Abbildung ohne Überschneidung in Teile unterteilt, so ist ihr statischer Moment die Summe der Teile.

Wenn die zu mischende Menge nur von $y$ abhängt, wird die Abbildung in ihrer Abbildung in dünne Streifen geteilt, die parallel zur Achse $x$ verlaufen. Der Streifen bei der bestellten $y$ hat eine Breite von $b(y)$ und eine Höhe von $dy$, dann Fläche $dA = b(y)\,dy$, und das Integral auf der Abbildung wird ein integraler in eine Variable. Für ein Basis-Winkel $b$ und Höhe $h$ mit der Basis auf der Achse $x$ ist die Breite konstant, daher
$$
S_x = \int_0^h y\,b\,dy = \frac{b h^2}{2} .
$$
Für ein Rechteck der Breite $6\,\mathrm{cm}$ und Höhe $10\,\mathrm{cm}$ ergibt sich $S_x = 300\,\mathrm{cm^3}$. Der erste Moment wird verwendet, um den Schwerpunkt und, in der Mechanik der Materialien, um die Scherspannungen aufgrund einer Querscherkraft zu berechnen.

::struttura{poligoni="1,1 7,0.5 8.6,3.6 6,6.2 2,5.6" punti="5.5,3.2,dA;0,0,O" tratteggi="5.5,3.2 5.5,0;5.5,3.2 0,3.2" frecce="0,0,10,0,x;0,0,0,7.6,y" etichette="5.85,1.5,y;2.6,3.55,x" riferimento=0 titolo="Jedes Flächenelement $dA$ im Punkt $(x, y)$ trägt zu $S_x$ den Wert $y\,dA$ und zu $S_y$ den Wert $x\,dA$ bei"}

:::

## Schwerpunkt

:::definizione{#baricentro titolo="Schwerpunkt"}
Der **Schwerpunkt** eines Flugzeugbereichs ist der Punkt $G$ mit Koordinaten
$$
x_G = \frac{S_y}{A} ,
\qquad
y_G = \frac{S_x}{A} .
$$
Mit anderen Worten, alle Bereiche können auf $G$ konzentriert werden, ohne die ersten Momente zu ändern, seit $S_x = A\,y_G$ und $S_y = A\,x_G$. Für ein Rechteck der Basis $6\,\mathrm{cm}$ und Höhe $10\,\mathrm{cm}$ mit einem Scheitel am Ursprung und seinen Seiten entlang der Achsen, $S_y = 180\,\mathrm{cm^3}$ und $S_x = 300\,\mathrm{cm^3}$, was $G = (3, 5)\,\mathrm{cm}$, die Mitte des Rechtecks. Die Achsen durch $G$ parallel zu $x$ und $y$ werden **zentroidale Achsen** genannt und sind mit $x_G$ und $y_G$ bezeichnet.
:::

::::teorema{#momento-statico-baricentro titolo="Statische Momente im Vergleich zu einer barizentrischen Achse"}
Lassen $r$ eine Linie in der Ebene einer Figur und $d_G$ die signierte Entfernung seines Schwerpunkts von $r$ sein. Dann ist der statische Moment etwa $r$
$$
S_r = A\,d_G .
$$
Insbesondere ist der erste Moment, der eine Linie durch $G$ umgibt, Null, und jede Zeile, über die der erste Moment Null ist, durchläuft $G$. Dies gibt eine sofortige Überprüfung eines berechneten Schwerpunkts: die ersten Momente der Komponentenbereiche um die berechnete Schwerachse müssen auf Null summieren.

:::dimostrazione
Die Referenz mit der Achse $x$ auf der Linie $r$, die so ausgerichtet ist, dass die positiven Entfernungen die mit $y > 0$ sind. Dann ist der Abstand mit dem Zeichen von $G$ durch $r$ $d_G = y_G$ und für die Definition des Schwerpunkts $S_r = S_x = A\,y_G = A\,d_G$. Wenn $r$ durch $G$, dann $d_G = 0$ und dann $S_r = 0$. Wenn $S_r = 0$, dann $A\,d_G = 0$, und da $A > 0$ $d_G = 0$ ist, das heißt $G$ ist auf $r$.
:::
::::

::::teorema{#simmetria-baricentro titolo="Schwerpunkt einer symmetrischen Abbildung"}
Hat eine Abbildung eine Symmetrieachse, liegt ihr Schwerpunkt auf der Symmetrieachse. Wenn zwei davon vorhanden sind, ist der Schwerpunkt ihr Schnittpunkt. So ist der Schwerpunkt eines Rechtecks, eines Kreises, einer Kreiskrone und eines Doppel-T-Abschnitts mit gleich hohen Flügeln der Mittelpunkt der Abbildung, und für einen T- oder C-Abschnitt genügt es, eine einzige Koordinatenkoordinierung des Schwerpunkts zu berechnen.

:::dimostrazione
Nehmen Sie die $y$-Achse entlang der Symmetrieachse. Für jedes Element $dA$ bei $(x, y)$ liefert Symmetrie ein Element gleicher Fläche bei $(-x, y)$. Ihre Beiträge zu $S_y$ sind $x\,dA$ und $-x\,dA$, die Summe auf Null, so $S_y = 0$. $x_G = \dfrac{S_y}{A} = 0$ und $G$ liegen somit auf der $y$-Achse. Mit zwei Achsen der Symmetrie liegt $G$ auf beiden und muss daher deren Schnittpunkt sein.
:::
::::

::::teorema{#baricentro-per-composizione titolo="Schwerpunkt einer zusammengesetzten Figur"}
Teilen Sie die Region in nicht überlappende Teile $A_1, \ldots, A_n$ und lassen $(x_i, y_i)$ der Schwerpunkt von Teil $A_i$ sein. Dann gilt
$$
x_G = \frac{\sum_i A_i\,x_i}{\sum_i A_i} ,
\qquad
y_G = \frac{\sum_i A_i\,y_i}{\sum_i A_i} .
$$
Ein Loch ist wie ein Teil der negativen Fläche: die Abbildung mit dem Loch ist die volle Figur abzüglich der Bohrung, und die Fläche und der statische Moment des Loches werden entfernt. Mit dieser Formel ist der Schwerpunkt eines Querschnitts aus Rechtecken ohne Ganzheit.

:::dimostrazione
Für die Zusatzstoffizität im statischen Moment $S_x = \sum_i S_{x,i}$ und für die Definition des Schwerpunkts auf jedem Teil $S_{x,i} = A_i\,y_i$. Die Gesamtfläche ist $A = \sum_i A_i$, also $y_G = \dfrac{S_x}{A} = \dfrac{\sum_i A_i\,y_i}{\sum_i A_i}$; für $x_G$ ist die gleiche Argumentation mit $S_y$. Wenn die Abbildung $A_1$ vom Forum $A_2$ ist, ist die volle Abbildung die Verbindung der Abbildung mit dem Loch und der Bohrung selbst, so dass die statischen Momente der Abbildung mit dem Loch durch die $A_2$ von den $A_1$ entfernt werden.
:::
::::

:::esempio{titolo="Schwerpunkt eines T-Abschnitts"}
Der abgebildete T-Querschnitt besteht aus einem Flansch mit $8 \times 2\,\mathrm{cm}$ und einem Steg mit $2 \times 8\,\mathrm{cm}$. Die Achse $y$ ist Symmetrieachse, also $x_G = 0$. Unter der $x$-Achse entlang der unteren Kante hat das Netz Fläche $16\,\mathrm{cm^2}$ und Schwerpunkt in der Höhe $4\,\mathrm{cm}$, während der Flansch Fläche $16\,\mathrm{cm^2}$ und Schwerpunkt in der Höhe $9\,\mathrm{cm}$ hat. Daher gilt
$$
y_G = \frac{16 \cdot 4 + 16 \cdot 9}{16 + 16}\,\mathrm{cm} = \frac{208}{32}\,\mathrm{cm} = 6{,}5\,\mathrm{cm} .
$$
Als Kontrolle, im Vergleich zu Achse $x_G$ sind die statischen Momente der beiden Teile $16 \cdot (4 - 6{,}5) = -40\,\mathrm{cm^3}$ und $16 \cdot (9 - 6{,}5) = 40\,\mathrm{cm^3}$, und ihre Summe ist null.

::struttura{poligoni="-1,0 1,0 1,8 4,8 4,10 -4,10 -4,8 -1,8" punti="0,6.5,G,baricentro" tratteggi="-5.5,6.5 5.5,6.5" frecce="-5.5,0,6,0,x;0,-0.6,0,11.6,y" etichette="6.1,6.8,x_G" quote="-4 10,4 10,8 cm,-1.9;-1 0,1 0,2 cm,1.1;4 0,4 10,10 cm,1.3;-4 8,-4 10,2 cm,-0.8" riferimento=0 titolo="T-Querschnitt mit Symmetrieachse $y$. Der Schwerpunkt $G$ liegt im Abstand $y_G = 6{,}5\,\mathrm{cm}$ vom unteren Rand"}

:::

::::teorema{#baricentri-notevoli titolo="Dreiecks- und Halbkreisbarizentriken"}
- Der Schwerpunkt eines Dreiecks liegt ein Drittel der entsprechenden Höhe von jeder Seite, an der Kreuzung der Medianen. Für ein rechtes Dreieck mit Beinen $b$ und $h$ entlang der $x$- und $y$-Achsen und dem rechten Winkel am Ursprung, $G = \left( \dfrac{b}{3}, \dfrac{h}{3} \right)$.
- Der Schwerpunkt eines Halbkreises von Radius $r$ liegt auf seiner Symmetrieachse, einem Abstand von $\dfrac{4r}{3\pi}$ zu seinem Durchmesser.

Für ein Rechteckdreieck mit $6\,\mathrm{cm}$ Katheten von $x$ Länge und $9\,\mathrm{cm}$ Länge $y$ ist der Schwerpunkt $G = (2, 3)\,\mathrm{cm}$; für einen Halbkreis von $6\,\mathrm{cm}$ Radius ist der Schwerpunkt $\dfrac{8}{\pi}\,\mathrm{cm} = 2{,}55\,\mathrm{cm}$ vom Durchmesser entfernt. Diese Werte dienen in zusammengesetzten Abschnitten, die dreieckige oder halbeckige Teile enthalten.

::struttura{poligoni="0,0 6,0 2,9" frecce="0,0,8,0,x;0,0,0,10.4,y" tratteggi="0.89,4 4.22,4;0.8,3.6 4.4,3.6;-0.6,3 6.6,3" punti="2.67,3,G,baricentro" etichette="2.55,4.35,b(y);4.9,3.85,dy" quote="0 0,6 0,b,0.8;6 0,6 9,h,1" riferimento=0 titolo="Der Streifen auf der Höhe $y$ hat die Breite $b(y) = b\left(1 - \dfrac{y}{h}\right)$. Der Schwerpunkt liegt im Abstand $\dfrac{h}{3}$ von der Grundseite"}

:::dimostrazione
Platzieren Sie die Basis des Dreiecks $b$ auf der $x$-Achse, mit dem gegenüberliegenden Wirbel in Höhe $h$. Der Streifen in Höhe $y$ ist parallel zur Basis, und ähnliche Dreiecke geben seine Breite als $b(y) = b\left(1 - \dfrac{y}{h}\right)$. Also gilt
$$
S_x = \int_0^h y\,b\left(1 - \frac{y}{h}\right) dy = b\left( \frac{h^2}{2} - \frac{h^2}{3} \right) = \frac{b h^2}{6} ,
\qquad
y_G = \frac{S_x}{A} = \frac{\dfrac{b h^2}{6}}{\dfrac{b h}{2}} = \frac{h}{3} .
$$
Die gleiche Berechnung gilt für jede der drei Seiten als Grundlage genommen. Der Halbkreis hat den Durchmesser auf der Achse $x$ und das Zentrum in der Herkunft; der Streifen in der Höhe $y$ hat die Breite $2\sqrt{r^2 - y^2}$, also
$$
S_x = \int_0^r 2y\sqrt{r^2 - y^2}\,dy = \left[ -\frac{2}{3}\,(r^2 - y^2)^{\frac{3}{2}} \right]_0^r = \frac{2r^3}{3} ,
\qquad
y_G = \frac{\dfrac{2r^3}{3}}{\dfrac{\pi r^2}{2}} = \frac{4r}{3\pi} .
$$
:::
::::

## Flächenträgheitsmomente

Der Schwerpunkt bestimmt die mittlere Position des Gebiets; die Trägheitsmomente messen, wie weit der Bereich von einer Achse entfernt ist.

:::definizione{#momenti-d-inerzia titolo="Axiale, zentrifugale und Polare Trägheitsmomente"}
Die **zweiten Momente der Fläche**um die $x$- und $y$-Achsen, das**Produkt der Trägheit**und das**polare Moment** um den Ursprung $O$ sind
$$
I_x = \int_A y^2\,dA ,
\qquad
I_y = \int_A x^2\,dA ,
\qquad
I_{xy} = \int_A x y\,dA ,
\qquad
I_p = \int_A (x^2 + y^2)\,dA = I_x + I_y ,
$$
und messen sich in $\mathrm{cm^4}$. In $I_p$ erscheint das Quadrat des Abstands $\sqrt{x^2 + y^2}$ des Elements von $O$. Die Momente $I_x$, $I_y$ und $I_p$ sind immer positiv, weil sie Quadrate integrieren; der zentrifugale Moment kann jedes Zeichen haben. Alle sind Zusatzstoffe, wie der statische Moment.

Der Trägheitsmoment wächst, je weiter die Fläche von der Achse entfernt ist, denn jedes Element zählt mit dem Quadrat der Entfernung. In der Bauwissenschaft ist die Steifigkeit eines steifen Balkens proportional zur Trägheit des Abschnitts zu der barizentrischen Achse, um die sich der Querschnitt dreht; deshalb haben die Stahlbalken einen Doppel-T-Bereich, mit einem großen Teil des Bereichs in den Flügeln, weit weg von der Achse. Für ein Basis-Winkel $b$ und Höhe $h$ mit der Basis auf der Achse $x$, die horizontalen Streifen geben
$$
I_x = \int_0^h y^2\,b\,dy = \frac{b h^3}{3} .
$$
:::

::::teorema{#centrifugo-simmetria titolo="Zentrifugalmoment und Symmetrie"}
Wenn eine der beiden Achsen $x$ und $y$ ist Symmetrieachse der Abbildung, dann $I_{xy} = 0$. Daraus folgt, dass in den T-, Doppel-T- und C-Abschnitten mit Symmetrieachse der Zentrifugalmoment gegenüber den parallel zur Seite liegenden barizentrischen Achsen null ist; in den L- und Z-Abschnitten ohne Symmetrieachsen ist zu berechnen.

:::dimostrazione
Die Achse $y$ ist eine Symmetrieachse. Dann entspricht jedem Element $dA$ in Punkt $(x, y)$ das symmetrische Element gleicher Fläche in Punkt $(-x, y)$. Ihre Beiträge zu $I_{xy}$ sind $x y\,dA$ und $-x y\,dA$, und ihre Summe ist null, also $I_{xy} = 0$. Wenn die Symmetrieachse $x$ beträgt, tauschen sie die Loslager $x$ und $y$ aus.
:::
::::

:::attenzione
Der zentrifugale Moment hängt von den Achspaaren ab, und ein Rechteck hat Zentrifugal Moment anders als Null als die Achsen, die nicht Symmetrie sind. Für das Grund Rechteck $b$ und die Höhe $h$ mit einem Bezug in der Herkunft und den Seiten auf den positiven Achsen, der Streifen auf der Höhe $y$ beträgt von $x = 0$ bis $x = b$, dann
$$
I_{xy} = \int_0^h y \left( \int_0^b x\,dx \right) dy = \frac{b^2}{2} \cdot \frac{h^2}{2} = \frac{b^2 h^2}{4} > 0 .
$$
:::

## Satz von Huygens-Steiner

Das folgende Theorem bezieht sich den zweiten Moment um eine beliebige Achse auf die über die parallele Schwerachse, die für elementare Formen bekannt ist.

::::teorema{#huygens-steiner titolo="Satz von Huygens-Steiner"}
$G = (x_G, y_G)$ sei der Schwerpunkt einer Fläche von $A$ und $x_G$ und $y_G$ die Schwerachsen parallel zu den $x$- und $y$-Achsen. Dann gilt
$$
I_x = I_{x_G} + A\,y_G^2 ,
\qquad
I_y = I_{y_G} + A\,x_G^2 ,
\qquad
I_{xy} = I_{x_G y_G} + A\,x_G\,y_G .
$$
Der Trägheitsmoment gegenüber einer Achse ist somit der Moment der Parallelachse des Barizenters und der Fläche für das Quadrat des Abstands zwischen den beiden Achsen; zwischen allen Achsen parallel zu einer Richtung hat die Barizentrale den Moment der minimalen Trägheit. Innerhalb der Beförderungsfrist des Zentrifugalmoments $x_G$ und $y_G$ Sie sind mit Zeichen koordiniert. Für das Grund Rechteck $12\,\mathrm{cm}$ und die Höhe $20\,\mathrm{cm}$, im Vergleich zur Basis $I_x = 8000 + 240 \cdot 10^2 = 32\,000\,\mathrm{cm^4}$, das mit $\dfrac{b h^3}{3}$ zusammenfällt.

::struttura{poligoni="1,2 5,2 5,8 1,8" punti="3,5,G,baricentro" tratteggi="-0.5,5 7,5" frecce="-0.5,0,7.5,0,x" etichette="7.4,5.3,x_G" quote="6 0,6 5,y_G,0.8" riferimento=0 titolo="Die Achsen $x$ und $x_G$ sind parallel im Abstand $y_G$, daher gilt $I_x = I_{x_G} + A\,y_G^2$"}

:::dimostrazione
Schreibe die Koordinaten jedes Elements als $x = x_G + u$ und $y = y_G + v$, wobei $(u, v)$ die Koordinaten relativ zu den Schwerachsen sind. Dann gilt
$$
I_x = \int_A (y_G + v)^2\,dA = y_G^2 \int_A dA + 2y_G \int_A v\,dA + \int_A v^2\,dA .
$$
Der erste Term ist $A\,y_G^2$ und der letzte $I_{x_G}$. Die Gesamtzeit von $\displaystyle\int_A v\,dA$ ist der statische Moment im Vergleich zur Barizenterachse $x_G$, die für das Theorem im statischen Moment im Vergleich zu einer Barizenterachse null ist; daher $I_x = I_{x_G} + A\,y_G^2$. Für $I_y$ ist die Berechnung mit $u$ gleich. Im Moment Zentrifugal
$$
I_{xy} = \int_A (x_G + u)(y_G + v)\,dA = A\,x_G\,y_G + x_G \int_A v\,dA + y_G \int_A u\,dA + \int_A u v\,dA ,
$$
und die beiden mittleren Integralzellen verschwinden, weil sie erste Momente über Schwerachsen sind. Es bleibt $I_{xy} = I_{x_G y_G} + A\,x_G\,y_G$.
:::
::::

:::attenzione
Das Theorem verbindet eine beliebige Achse mit der parallelen barizentrischen Achse. Zwischen zwei parallelen Achsen, die nicht durch $G$ gehen, geht es durch die barizentrische Achse. Für das Grund Rechteck $b$ und die Höhe $h$ ist der Trägheitsmoment im Vergleich zur Oberseite $\dfrac{b h^3}{3}$ gleich dem der Basis; $A h^2$ würde dagegen im Vergleich zur Unterseite $\dfrac{4 b h^3}{3}$ falscher Wert ergeben.
:::

## Flächenträgheitsmomente einfacher Formen

::::teorema{#momenti-notevoli titolo="Trägheitsmomente von Rechteck, Dreieck, Kreis und Krone"}
Die folgenden zweiten Momente beziehen sich auf die angegebenen Schwerachsen.

- Grundwinkel $b$ (lang $x$) und Höhe $h$: $I_{x_G} = \dfrac{b h^3}{12}$, $I_{y_G} = \dfrac{h b^3}{12}$, $I_{x_G y_G} = 0$; im Vergleich zur Basis $I = \dfrac{b h^3}{3}$.
- Dreieck der Basis $b$ und Höhe $h$: der zweite Moment um die zentroidale Achse parallel zur Basis ist $I = \dfrac{b h^3}{36}$, und um die Basis ist es $I = \dfrac{b h^3}{12}$. Für ein rechtes Dreieck mit Bein $b$ parallel zu $x$, Bein $h$ parallel zu $y$ und dem rechten Winkel unten links, $I_{x_G y_G} = -\dfrac{b^2 h^2}{72}$.
- Radiuskreis $r$: $I_{x_G} = I_{y_G} = \dfrac{\pi r^4}{4}$, mit Polarmoment $I_p = \dfrac{\pi r^4}{2}$ um dessen Mitte.
- Annulus mit Radien $R$ und $r < R$: $I_{x_G} = I_{y_G} = \dfrac{\pi (R^4 - r^4)}{4}$.

Das Grund Rechteck $12\,\mathrm{cm}$ und die Höhe $20\,\mathrm{cm}$ hat $I_{x_G} = \dfrac{12 \cdot 20^3}{12} = 8000\,\mathrm{cm^4}$ und $I_{y_G} = \dfrac{20 \cdot 12^3}{12} = 2880\,\mathrm{cm^4}$: der gleiche Abschnitt, der um die Achse parallel zur kurzen Seite steif ist, ist fast dreimal steifer. Eine Krone der Balken $6\,\mathrm{cm}$ und $5\,\mathrm{cm}$ hat $I_{x_G} = \dfrac{\pi (1296 - 625)}{4} = 527\,\mathrm{cm^4}$ mit Fläche $34{,}6\,\mathrm{cm^2}$, während der Kreis mit gleicher Fläche, Radius $3{,}32\,\mathrm{cm}$, hat $I_{x_G} = 95\,\mathrm{cm^4}$.

::struttura{poligoni="0,0 4,0 4,6 0,6;9,0 13,0 9,6" cerchi="19,3,2.2;26.5,3,2.2;26.5,3,1.6,foro" punti="2,3,G,baricentro;10.33,2,G,baricentro;19,3,G,baricentro;26.5,3,G,baricentro" frecce="-0.6,3,5,3,x_G;2,-0.6,2,7.2,y_G;8.4,2,14,2,x_G;10.33,-0.6,10.33,7.2,y_G;16.3,3,21.9,3,x_G;19,0.3,19,6.2,y_G;23.8,3,29.4,3,x_G;26.5,0.3,26.5,6.2,y_G" quote="0 0,4 0,b,0.8;0 0,0 6,h,-0.8;9 0,13 0,b,0.8;9 0,9 6,h,-0.8" riferimento=0 titolo="Rechteck, rechtwinkliges Dreieck, Kreis und Kreisring mit Schwerpunktachsen parallel zu den Achsen $x$ und $y$"}

:::dimostrazione
Für das Rechteck mit den Barizentriken hat der Streifen in der Höhe $y$ Breite $b$, dann $I_{x_G} = \displaystyle\int_{-\frac{h}{2}}^{\frac{h}{2}} y^2\,b\,dy = \dfrac{b h^3}{12}$; die Loslager von $b$ und $h$ zu tauschen, ergibt $I_{y_G}$ und $I_{x_G y_G} = 0$ für das Theorem auf dem Zentrifugalmoment und Symmetrie. Für das **Theorem von Huygens-Steiner** im Vergleich zur Basis $I = \dfrac{b h^3}{12} + b h \left( \dfrac{h}{2} \right)^2 = \dfrac{b h^3}{3}$.

Für das Dreieck mit der Basis auf der Achse $x$ hat der Streifen in der Höhe $y$ Breite $b\left(1 - \dfrac{y}{h}\right)$, also
$$
I_{\text{Grundseite}} = \int_0^h y^2\,b\left(1 - \frac{y}{h}\right) dy = b\left( \frac{h^3}{3} - \frac{h^3}{4} \right) = \frac{b h^3}{12} .
$$
Der Schwerpunkt liegt $\dfrac{h}{3}$ vom Basisgelände, also für das Theorem von Huygens-Steiner $I = \dfrac{b h^3}{12} - \dfrac{b h}{2} \cdot \dfrac{h^2}{9} = \dfrac{b h^3}{36}$. Für das Rechteckdreieck mit dem rechten Winkel im Ursprung und den Kathetern auf den positiven Achsen beträgt der Streifen auf der Höhe $y$ $x = 0$ bis $x = b\left(1 - \dfrac{y}{h}\right)$, dann
$$
I_{xy} = \int_0^h y\,\frac{b^2}{2}\left(1 - \frac{y}{h}\right)^2 dy = \frac{b^2}{2}\left( \frac{h^2}{2} - \frac{2h^2}{3} + \frac{h^2}{4} \right) = \frac{b^2 h^2}{24} ;
$$
Der Schwerpunkt ist $\left( \dfrac{b}{3}, \dfrac{h}{3} \right)$, und das parallel-Achsen-Theorem gibt $I_{x_G y_G} = \dfrac{b^2 h^2}{24} - \dfrac{b h}{2} \cdot \dfrac{b}{3} \cdot \dfrac{h}{3} = -\dfrac{b^2 h^2}{72}$.

Für den Kreis wird zuerst der Polarmoment berechnet, indem der Kreis in dünne Ringe mit Radius $\rho$ und $d\rho$, mit einer Fläche von $2\pi\rho\,d\rho$ geteilt wird, deren Punkte alle $\rho$ vom Zentrum entfernt sind:
$$
I_p = \int_0^r \rho^2 \cdot 2\pi\rho\,d\rho = \frac{\pi r^4}{2} .
$$
Der Kreis ist symmetrisch zu jedem Durchmesser, also $I_{x_G} = I_{y_G}$; da $I_{x_G} + I_{y_G} = I_p$, jeder $\dfrac{\pi r^4}{4}$ wert ist. Die Krone ist der Kreis des Radius $R$, der vom konzentrischen Kreis des Radius $r$ entfernt ist, und seine Trägheit ist der Unterschied zwischen den beiden.
:::
::::

## Zusammengesetzte T-, L-, Doppel-T- und C-Profile

Die Balkenabschnitte sind fast immer in Rechtecke zerlegt; das Verfahren ist für jede Form gleich.

:::osservazione{#sezioni-composte titolo="Verfahren für die zusammengesetzten Kammern"}
Um den Schwerpunkt- und den Schwerpunkt-Zweitmoment eines Verbundabschnitts zu berechnen, verwenden Sie die folgenden Schritte.

1. Der Abschnitt wird ohne Überschneidung in Elementarfiguren $A_i$ unterteilt; die Löcher sind negative Flächenfiguren.
2. Verwenden Sie beliebige Achsen der Symmetrie, dann finden Sie die Schwerpunkt $G$ aus der Formel für den Schwerpunkt eines Verbundbereichs.
3. Für jeden Teil werden die Momente im Vergleich zu den eigenen barizentrischen Achsen geschrieben und auf den barizentrischen Achsen $x_G$, $y_G$ des gesamten Abschnitts mit dem Huygens-Steiner Theorem mit den Entfernungen $y_i - y_G$ und $x_i - x_G$ transportiert.
4. Fügen Sie die Beiträge aus den Bestandteilen hinzu, wobei die Beiträge von den Löchern abgezogen werden.

Die Entfernungen von Schritt 3 werden vom Schwerpunkt des gesamten Abschnitts gemessen; ihr Zeichen zählt nur im Zentrifugalmoment.
:::

:::esempio{titolo="Trägheitsmomente des T-Abschnitts"}
Für den T-Abschnitt des Beispiels "Zentrifugal" mit $y_G = 6{,}5\,\mathrm{cm}$ ist der Schwerpunkt des Flügels $9 - 6{,}5 = 2{,}5\,\mathrm{cm}$ von der Achse $x_G$ und der Schwerpunkt des Stegs $4 - 6{,}5 = -2{,}5\,\mathrm{cm}$ entfernt. Also gilt
$$
\begin{aligned}
I_{x_G} &= \left( \frac{8 \cdot 2^3}{12} + 16 \cdot 2{,}5^2 \right) + \left( \frac{2 \cdot 8^3}{12} + 16 \cdot 2{,}5^2 \right) \\[6pt]
&= (5{,}33 + 100) + (85{,}33 + 100) = 290{,}67\,\mathrm{cm^4} ,
\end{aligned}
$$
in der Erwägung, dass bei $y_G$, die die Schwerpunkte beider Teile durchläuft, die Parallelachsenbegriffe verschwinden:
$$
I_{y_G} = \frac{2 \cdot 8^3}{12} + \frac{8 \cdot 2^3}{12} = 85{,}33 + 5{,}33 = 90{,}67\,\mathrm{cm^4} .
$$
:::

:::esempio{titolo="Doppel-T-Abschnitt als Rechteckunterschied"}
Ein $16\,\mathrm{cm}$ hoher Doppelt-Abschnitt mit $8 \times 2\,\mathrm{cm}$ Flügeln und $2\,\mathrm{cm}$ dicker Steg hat zwei Symmetrieachsen, so dass $G$ die Mitte ist. Im Vergleich zu $x_G$ ist der Abschnitt das volle Rechteck $8 \times 16\,\mathrm{cm}$ abzüglich der zwei leeren Rechtecke von $3 \times 12\,\mathrm{cm}$ an den Seiten des Stegs, die den Schwerpunkt auf der Achse $x_G$ haben. Daher gilt
$$
I_{x_G} = \frac{8 \cdot 16^3}{12} - 2 \cdot \frac{3 \cdot 12^3}{12} = 2730{,}67 - 864 = 1866{,}67\,\mathrm{cm^4} .
$$
Für $y_G$ sind die Schwerpunkte der rechteckigen Hohlräume von der Achse entfernt, so dass es einfacher ist, die drei festen Teile hinzuzufügen, jeweils mit seinem Schwerpunkt auf $y_G$:
$$
I_{y_G} = 2 \cdot \frac{2 \cdot 8^3}{12} + \frac{12 \cdot 2^3}{12} = 170{,}67 + 8 = 178{,}67\,\mathrm{cm^4} .
$$
:::

:::esempio{titolo="L-Querschnitt"}
Der L-Bereich in der Abbildung besteht aus einem horizontalen Rechteck von $10 \times 2\,\mathrm{cm}$ mit Schwerpunkt $(5, 1)$ und einem vertikalen Rechteck von $2 \times 10\,\mathrm{cm}$ mit Schwerpunkt $(1, 7)$; beide haben eine Fläche von $20\,\mathrm{cm^2}$. Dann gilt
$$
x_G = \frac{20 \cdot 5 + 20 \cdot 1}{40} = 3\,\mathrm{cm} ,
\qquad
y_G = \frac{20 \cdot 1 + 20 \cdot 7}{40} = 4\,\mathrm{cm} .
$$
Die Entfernungen der Barizentriken der Teile von $G$ sind $(2, -3)\,\mathrm{cm}$ und $(-2, 3)\,\mathrm{cm}$, und jedes Rechteck hat jetzt keine Zentrifugalbahn mehr als seine eigenen Barizentriken;
$$
\begin{aligned}
I_{x_G} &= \left( \frac{10 \cdot 2^3}{12} + 20 \cdot 3^2 \right) + \left( \frac{2 \cdot 10^3}{12} + 20 \cdot 3^2 \right) = \frac{1600}{3}\,\mathrm{cm^4} = 533{,}33\,\mathrm{cm^4} , \\[6pt]
I_{y_G} &= \left( \frac{2 \cdot 10^3}{12} + 20 \cdot 2^2 \right) + \left( \frac{10 \cdot 2^3}{12} + 20 \cdot 2^2 \right) = \frac{1000}{3}\,\mathrm{cm^4} = 333{,}33\,\mathrm{cm^4} , \\[6pt]
I_{x_G y_G} &= 20 \cdot 2 \cdot (-3) + 20 \cdot (-2) \cdot 3 = -240\,\mathrm{cm^4} .
\end{aligned}
$$
Das Trägheitsprodukt ist negativ, weil der größte Teil der Fläche im zweiten und vierten Quadranten der Schwerachsen liegt.

::struttura{poligoni="0,0 10,0 10,2 2,2 2,12 0,12" punti="3,4,G,baricentro" tratteggi="-1,4 11.5,4;3,-1 3,13.5" frecce="0,0,12.5,0,x;0,0,0,14,y" etichette="12,4.3,x_G;3.4,13.6,y_G" quote="0 0,10 0,10 cm,0.9;0 0,0 12,12 cm,-0.9;10 0,10 2,2 cm,0.8;0 12,2 12,2 cm,-0.8" riferimento=0 titolo="L-Querschnitt mit Schwerpunkt $G = (3, 4)\,\mathrm{cm}$ und Schwerpunktachsen $x_G$ und $y_G$"}

:::

## Achsendrehung

:::richiamo{titolo="Doppelwinkelformeln"}
Für jeden Winkel $\alpha$ halten die Identitäten $\cos^2\alpha = \dfrac{1 + \cos 2\alpha}{2}$, $\sin^2\alpha = \dfrac{1 - \cos 2\alpha}{2}$ und $2\sin\alpha\cos\alpha = \sin 2\alpha$. Siehe Kapitel über trigonometrische Funktionen im Vorbereitungskurs.
:::

::::teorema{#rotazione-degli-assi titolo="Trägheitsmomente gegenüber gedrehten Achsen"}
$\xi$ und $\eta$ werden Achsen mit dem gleichen Ursprung wie $x$ und $y$, die gegen den Uhrzeigersinn durch einen Winkel $\alpha$ gedreht werden. Dann gilt
$$
\begin{aligned}
I_\xi &= \frac{I_x + I_y}{2} + \frac{I_x - I_y}{2}\cos 2\alpha - I_{xy}\sin 2\alpha , \\[6pt]
I_\eta &= \frac{I_x + I_y}{2} - \frac{I_x - I_y}{2}\cos 2\alpha + I_{xy}\sin 2\alpha , \\[6pt]
I_{\xi\eta} &= \frac{I_x - I_y}{2}\sin 2\alpha + I_{xy}\cos 2\alpha .
\end{aligned}
$$
Die Summe der ersten beiden ist $I_\xi + I_\eta = I_x + I_y$: Die Summe der Trägheitsmomente im Vergleich zu zwei orthogonalen Achsen hängt nicht von der Rotation ab, da es der Polarzeit in Bezug auf den Ursprung ist. Die Formeln geben den Trägheitsmoment gegenüber einer schrägen Achse ohne Wiederholung der Vollkommenheit. Für ein Quadrat der Seite $a$ mit den Barizentrikachsen parallel zu den Seiten $I_x = I_y = \dfrac{a^4}{12}$ und $I_{xy} = 0$, dann $I_\xi = \dfrac{a^4}{12}$ für jede $\alpha$.

::struttura{poligoni="-3,-2 2.5,-2.6 4,0.5 2,3.2 -2.2,2.4" punti="0,0,O" frecce="0,0,5.5,0,x;0,0,0,5,y;0,0,4.76,2.75,ξ;0,0,-2.5,4.33,η" linee="1.6,0 1.6,0.08 1.59,0.17 1.58,0.25 1.57,0.33 1.55,0.41 1.52,0.49 1.49,0.57 1.46,0.65 1.43,0.73 1.39,0.8" etichette="1.95,0.45,α" riferimento=0 titolo="Die Achsen $\xi$ und $\eta$ sind um $\alpha$ gegen den Uhrzeigersinn gegenüber den Achsen $x$ und $y$ gedreht"}

:::dimostrazione
Die Koordinaten eines Elements, das auf die rotierten Achsen verweist, sind
$$
\xi = x\cos\alpha + y\sin\alpha ,
\qquad
\eta = -x\sin\alpha + y\cos\alpha .
$$
Der zweite Moment um die $\xi$-Achse ist das Integral des Quadratabstands von dieser Achse, nämlich $\eta^2$:
$$
I_\xi = \int_A (-x\sin\alpha + y\cos\alpha)^2\,dA = I_x\cos^2\alpha + I_y\sin^2\alpha - 2 I_{xy}\sin\alpha\cos\alpha .
$$
Die Doppelwinkel-Identitäten geben die erste Formel. Ebenso, $I_\eta = \displaystyle\int_A \xi^2\,dA = I_x\sin^2\alpha + I_y\cos^2\alpha + 2 I_{xy}\sin\alpha\cos\alpha$, und schließlich
$$
I_{\xi\eta} = \int_A \xi\,\eta\,dA = (I_x - I_y)\sin\alpha\cos\alpha + I_{xy}(\cos^2\alpha - \sin^2\alpha) ,
$$
die die dritte Formel nach der Anwendung der Doppelwinkel-Identitäten gibt.
:::
::::

## Hauptachsen und Hauptträgheitsmomente

:::definizione{#assi-principali titolo="Hauptträgheitsachsen"}
Zwei orthogonale Achsen $\xi$ und $\eta$ Ja **Hauptträgheitsachsen** wenn der Zentrifugalmoment im Vergleich zu diesen Null ist, $I_{\xi\eta} = 0$. Die Hauptachsen, die durch den Schwerpunkt gehen, werden als "Boden" bezeichnet **Hauptachsen der Bariken**, und die Trägheitsmomente gegenüber ihnen sind **Hauptmomente der Trägheit**, angegeben mit $I_\xi$ und $I_\eta$, oder mit $I_1 \geq I_2$. Für das Theorem über den Zentrifugalmoment und die Symmetrie sind eine Symmetrieachse der Abbildung und die senkrechte Achse die Hauptachsen; in den Abschnitten T, Dual T und C sind die Hauptachsen Barizentrik $x_G$ und $y_G$.
:::

::::teorema{#momenti-principali titolo="Richtung der Hauptachsen und Hauptmomente"}
Angenommen, $I_x$, $I_y$ und $I_{xy}$ sind für zwei senkrechte Achsen durch einen Punkt $O$, mit $I_x \neq I_y$ bekannt. Die Hauptachsen durch $O$ werden im Verhältnis zu $x$ und $y$ durch einen Winkel $\alpha_0$ nachgedreht
$$
\tan 2\alpha_0 = -\frac{2 I_{xy}}{I_x - I_y} ,
$$
und die wichtigsten Momente sind
$$
I_{1,2} = \frac{I_x + I_y}{2} \pm \sqrt{\left( \frac{I_x - I_y}{2} \right)^2 + I_{xy}^2} .
$$
Bei der Richtungsschwankungen der Achse für $O$, $I_1$ ist die maximale und $I_2$ die niedrigste Trägheitsmomente. Wenn $I_x = I_y$ und $I_{xy} \neq 0$ Die Hauptachsen sind Bisekten; $\alpha_0 = 45^\circ$; wenn $I_x = I_y$ und $I_{xy} = 0$ jedes Paar von orthogonalen Achsen für $O$ Das ist der Hauptpunkt. Um zu wissen, welche der beiden Achsen die Zeit $I_1$ hat, wird $I_\xi$ mit $\alpha = \alpha_0$ in der Formel der Drehung der Achsen berechnet.

:::dimostrazione
Durch die Achsenrotationsformeln kann die Bedingung $I_{\xi\eta} = 0$ geschrieben werden $\dfrac{I_x - I_y}{2}\sin 2\alpha + I_{xy}\cos 2\alpha = 0$, die für $I_x \neq I_y$ die Formel für $\tan 2\alpha_0$ gibt. Differenzierung der Formel für $I_\xi$ gibt
$$
\frac{dI_\xi}{d\alpha} = -(I_x - I_y)\sin 2\alpha - 2 I_{xy}\cos 2\alpha = -2 I_{\xi\eta} ,
$$
$I_\xi$ erreicht sein Maximum und Minimum genau in jene Richtungen, für die $I_{\xi\eta} = 0$. $C = \dfrac{I_x + I_y}{2}$ und $D = \dfrac{I_x - I_y}{2}$. Die Rotationsformeln geben
$$
(I_\xi - C)^2 + I_{\xi\eta}^2 = (D\cos 2\alpha - I_{xy}\sin 2\alpha)^2 + (D\sin 2\alpha + I_{xy}\cos 2\alpha)^2 = D^2 + I_{xy}^2 ,
$$
weil die Cross-Bedingungen kündigen. Wenn $I_{\xi\eta} = 0$, folgt es diesem $I_\xi = C \pm \sqrt{D^2 + I_{xy}^2}$.
:::
::::

:::esempio{titolo="Die Hauptachsen des Abschnitts L"}
Für Abschnitt A des vorhergehenden Beispiels $I_{x_G} = 533{,}33\,\mathrm{cm^4}$, $I_{y_G} = 333{,}33\,\mathrm{cm^4}$ und $I_{x_G y_G} = -240\,\mathrm{cm^4}$. Dann $C = 433{,}33\,\mathrm{cm^4}$, $D = 100\,\mathrm{cm^4}$ und
$$
\sqrt{D^2 + I_{x_G y_G}^2} = \sqrt{100^2 + 240^2} = 260\,\mathrm{cm^4} ,
\qquad
I_1 = 693{,}33\,\mathrm{cm^4} ,
\qquad
I_2 = 173{,}33\,\mathrm{cm^4} .
$$
Die Richtung ist $\tan 2\alpha_0 = \dfrac{480}{200} = \dfrac{12}{5}$, dann $2\alpha_0 = 67{,}38^\circ$ und $\alpha_0 = 33{,}69^\circ$. Mit $\cos 2\alpha_0 = \dfrac{5}{13}$ und $\sin 2\alpha_0 = \dfrac{12}{13}$ die Rotationsformel gibt $I_\xi = 433{,}33 + 100 \cdot \dfrac{5}{13} + 240 \cdot \dfrac{12}{13} = 693{,}33\,\mathrm{cm^4}$, also die Achse $\xi$ schräg $33{,}69^\circ$ Es ist die Achse des maximalen Moments. Die Summe $I_1 + I_2 = 866{,}67\,\mathrm{cm^4}$ ergibt $I_{x_G} + I_{y_G}$.

::struttura{poligoni="0,0 10,0 10,2 2,2 2,12 0,12" punti="3,4,G,baricentro" tratteggi="-1,4 11,4;3,-1 3,13;-1.16,1.23 3,4;5.77,-0.16 3,4" frecce="3,4,8.82,7.88,ξ;3,4,-0.69,9.53,η" linee="5,4 5,4.12 4.99,4.23 4.97,4.35 4.94,4.47 4.91,4.58 4.88,4.69 4.83,4.8 4.78,4.91 4.73,5.01 4.66,5.11" etichette="5.6,4.55,α_0;11.4,4.3,x_G;3.4,13.2,y_G" riferimento=0 titolo="Hauptachsen $\xi$ und $\eta$ durch den Schwerpunkt des L-Querschnitts, um $\alpha_0 = 33{,}69^\circ$ gegenüber den Achsen $x_G$ und $y_G$ gedreht"}

:::

## Mohrscher Trägheitskreis

::::teorema{#cerchio-di-mohr titolo="Mohrscher Trägheitskreis"}
In einer Ebene mit dem Trägheitsmoment in der Abszisse und dem Zentrifugalmoment in der Ordnung, wird jeder Achse $\xi$ gedreht $\alpha$ gegenüber $x$ Punkt $P(\alpha) = (I_\xi, I_{\xi\eta})$. $\alpha$ variiert, $P(\alpha)$ zeichnet einen Kreis mit Zentrum $\left( \dfrac{I_x + I_y}{2}, 0 \right)$ und Radius $\sqrt{\left( \dfrac{I_x - I_y}{2} \right)^2 + I_{xy}^2}$, genannt **Mohrs Kreis**. Außerdem:

- die $x$-Achse entspricht $X = (I_x, I_{xy})$ und die $y$-Achse der gegenüberliegenden, diametral gegenüberliegenden Position $Y = (I_y, -I_{xy})$;
- wenn die Achsen sich gegen den Uhrzeigersinn durch $\alpha$ drehen, bewegt sich der Punkt gegen den Uhrzeigersinn durch $2\alpha$ auf dem Kreis;
- Die Schnittpunkte mit der horizontalen Achse geben die Hauptmomente $I_1$ und $I_2$.

Der Kreis fasst die Rotationsformeln in einem Design zusammen. Sie markieren $X$ und $Y$, das Zentrum ist der Durchschnitt von $XY$ und der Radius ist die Entfernung der Mitte von $X$; Die wichtigsten Momente werden auf der Achse der Assisse, und der Winkel in der Mitte zwischen $X$ und die $(I_1, 0)$ ist doppelt so groß wie der Winkel, um den die Achse dreht $x$ um die Achse des maximalen Moments zu erhalten. Andere Texte sind in Ordnung $-I_{\xi\eta}$; in diesem Fall kehrt die Drehrichtung auf dem Kreis um.

::struttura{linee="6.93,0 6.92,0.23 6.89,0.45 6.84,0.67 6.78,0.89 6.69,1.1 6.58,1.3 6.46,1.49 6.33,1.67 6.17,1.84 6,1.99 5.82,2.13 5.63,2.25 5.43,2.36 5.22,2.44 5.01,2.51 4.78,2.56 4.56,2.59 4.33,2.6 4.11,2.59 3.88,2.56 3.66,2.51 3.44,2.44 3.23,2.36 3.03,2.25 2.84,2.13 2.66,1.99 2.49,1.84 2.34,1.67 2.2,1.49 2.08,1.3 1.98,1.1 1.89,0.89 1.82,0.67 1.77,0.45 1.74,0.23 1.73,0 1.74,-0.23 1.77,-0.45 1.82,-0.67 1.89,-0.89 1.98,-1.1 2.08,-1.3 2.2,-1.49 2.34,-1.67 2.49,-1.84 2.66,-1.99 2.84,-2.13 3.03,-2.25 3.23,-2.36 3.44,-2.44 3.66,-2.51 3.88,-2.56 4.11,-2.59 4.33,-2.6 4.56,-2.59 4.78,-2.56 5.01,-2.51 5.22,-2.44 5.43,-2.36 5.63,-2.25 5.82,-2.13 6,-1.99 6.17,-1.84 6.33,-1.67 6.46,-1.49 6.58,-1.3 6.69,-1.1 6.78,-0.89 6.84,-0.67 6.89,-0.45 6.92,-0.23 6.93,0;4.64,-0.74 4.71,-0.7 4.78,-0.66 4.84,-0.62 4.9,-0.56 4.95,-0.51 5,-0.44 5.04,-0.38 5.07,-0.31 5.1,-0.23 5.12,-0.16 5.13,-0.08 5.13,0" frecce="0,0,8,0,I;0,-3.2,0,3.3,I_ξη" tratteggi="5.33,-2.4 3.33,2.4;5.33,-2.4 5.33,0;3.33,2.4 3.33,0" punti="5.33,-2.4,X;3.33,2.4,Y;4.33,0,C;6.93,0,I_1;1.73,0,I_2" etichette="5.55,-0.75,2α_0" riferimento=0 titolo="Mohrscher Kreis des L-Querschnitts mit $X = (I_{x_G}, I_{x_G y_G})$, $Y = (I_{y_G}, -I_{x_G y_G})$ und Mittelpunkt $C$ an der Stelle $\dfrac{I_{x_G} + I_{y_G}}{2}$"}

:::dimostrazione
$C = \dfrac{I_x + I_y}{2}$ und $D = \dfrac{I_x - I_y}{2}$. Die Formeln für die Achse-Rotation geben
$$
\begin{cases}
I_\xi - C = D\cos 2\alpha - I_{xy}\sin 2\alpha \\[4pt]
I_{\xi\eta} = D\sin 2\alpha + I_{xy}\cos 2\alpha
\end{cases}
$$
Das heißt, der Vektor $(I_\xi - C, I_{\xi\eta})$ ist der $(D, I_{xy})$-Wandler des Winkels $2\alpha$ gegen den Uhrzeigersinn. Eine Drehung behält die Länge, so dass $P(\alpha)$ immer $\sqrt{D^2 + I_{xy}^2}$ von Punkt $(C, 0)$ entfernt ist. Für $\alpha = 0$ wird $X = (I_x, I_{xy})$; für $\alpha = 90^\circ$ wird der Vektor $(D, I_{xy})$ Rad $180^\circ$ und $Y = (I_y, -I_{xy})$ erreicht. Die Punkte mit nichts geordnet entsprechen den Hauptachsen, und ihre Axt beträgt $C \pm \sqrt{D^2 + I_{xy}^2}$.
:::
::::

## Trägheitsradien und zentrale Trägheitsellipse

:::definizione{#raggi-d-inerzia titolo="Trägheitsradien"}
Der **radius der Gyration** eines ebenen Bereichs um eine Achse $r$ ist die Länge
$$
\rho_r = \sqrt{\frac{I_r}{A}} ,
\qquad\text{also}\qquad
I_r = A\,\rho_r^2 .
$$
Es ist der Abstand von der Achse, auf die sich der gesamte Bereich konzentrieren könnte, um den gleichen zweiten Moment zu geben. Für die Achsen $x$ und $y$ sind die Radien $\rho_x$ und $\rho_y$ geschrieben, für die Hauptachsen $\rho_\xi$ und $\rho_\eta$. Für ein Rechteck in der Höhe von $h$ ist es $\rho_{x_G} = \sqrt{\dfrac{b h^3}{12\,b h}} = \dfrac{h}{2\sqrt{3}}$, und für $h = 20\,\mathrm{cm}$ wird es $\rho_{x_G} = 5{,}77\,\mathrm{cm}$. Der kleinste Kreisradius eines Abschnitts tritt in das schlanke Verhältnis der Kompressionsglieder in der Studie des Knickens in der Mechanik der Materialien ein.
:::

:::osservazione{#ellisse-centrale titolo="Zentrale Trägheitsellipse"}
Die **zentrale Trägheitsellipse** hat das Zentrum im Schwerpunkt $G$ und die Bretter entlang der Hauptachsen der Barikons $\xi$ und $\eta$; die lange Halbachse $\xi$ ist $\rho_\eta$ und die lange Halbachse $\eta$ ist $\rho_\xi$:
$$
\frac{\xi^2}{\rho_\eta^2} + \frac{\eta^2}{\rho_\xi^2} = 1 .
$$
Für jede Linie $r$ durch $G$, ist der Abstand von $r$ jeder der beiden Tangente zur Ellipse parallel zu $r$ der Trägheitsradius $\rho_r$ und damit $I_r = A\,\rho_r^2$. Die Ellipse fasst somit alle Momente der barizentrischen Trägheit zusammen; sie wird in die Richtung gestreckt, in die der Bereich der Abteilung am weitesten verteilt ist. Für das Rechteck von $12 \times 20\,\mathrm{cm}$ sind die Halbachsen $\rho_{y_G} = 3{,}46\,\mathrm{cm}$ entlang der kurzen Seite und $\rho_{x_G} = 5{,}77\,\mathrm{cm}$ entlang der langen Seite.

::struttura{poligoni="-6,-10 6,-10 6,10 -6,10" tratteggi="3.46,0 3.45,0.5 3.41,1 3.35,1.49 3.26,1.97 3.14,2.44 3,2.89 2.84,3.31 2.65,3.71 2.45,4.08 2.23,4.42 1.99,4.73 1.73,5 1.46,5.23 1.18,5.43 0.9,5.58 0.6,5.69 0.3,5.75 0,5.77 -0.3,5.75 -0.6,5.69 -0.9,5.58 -1.18,5.43 -1.46,5.23 -1.73,5 -1.99,4.73 -2.23,4.42 -2.45,4.08 -2.65,3.71 -2.84,3.31 -3,2.89 -3.14,2.44 -3.26,1.97 -3.35,1.49 -3.41,1 -3.45,0.5 -3.46,0 -3.45,-0.5 -3.41,-1 -3.35,-1.49 -3.26,-1.97 -3.14,-2.44 -3,-2.89 -2.84,-3.31 -2.65,-3.71 -2.45,-4.08 -2.23,-4.42 -1.99,-4.73 -1.73,-5 -1.46,-5.23 -1.18,-5.43 -0.9,-5.58 -0.6,-5.69 -0.3,-5.75 0,-5.77 0.3,-5.75 0.6,-5.69 0.9,-5.58 1.18,-5.43 1.46,-5.23 1.73,-5 1.99,-4.73 2.23,-4.42 2.45,-4.08 2.65,-3.71 2.84,-3.31 3,-2.89 3.14,-2.44 3.26,-1.97 3.35,-1.49 3.41,-1 3.45,-0.5 3.46,0" frecce="-6.7,0,8.5,0,x_G;0,-10.5,0,12.5,y_G" punti="0,0,G,baricentro" quote="0 0,3.46 0,ρ_y,7;0 0,0 5.77,ρ_x,-4.5;-6 -10,6 -10,12 cm,0.9;-6 -10,-6 10,20 cm,-1.2" riferimento=0 titolo="Zentrale Trägheitsellipse des Rechtecks $12 \times 20\,\mathrm{cm}$ mit den Halbachsen $\rho_{y_G}$ längs $x_G$ und $\rho_{x_G}$ längs $y_G$"}

:::
