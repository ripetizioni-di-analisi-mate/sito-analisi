---
titolo: "Bewegung in der Ebene, schiefer Wurf und Kreisbewegung"
sommario: "Ort, Geschwindigkeit und Beschleunigung als Vektoren in der Ebene, Wurfbewegung sowie gleichförmige und ungleichförmige Kreisbewegung. Wie ändern sich Geschwindigkeiten und Bahnen beim Wechsel zwischen gegeneinander translatorisch bewegten Bezugssystemen?"
---

## Orts-, Geschwindigkeits- und Beschleunigungsvektor

:::definizione{#vettore-posizione titolo="Positions- und Flugbahnlenker"}
In der Bewegungsebene wählen wir ein kartesisches Koordinatensystem $Oxy$ mit den Einheitsvektoren $\hat{\imath}$ und $\hat{\jmath}$. Der Ort eines Massenpunkts $P$ zum Zeitpunkt $t$ ist durch den **Ortsvektor** gegeben:
$$
\vec{r}(t) = \overrightarrow{OP} = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} .
$$
Die Funktion $t \mapsto \vec{r}(t)$ ist die **Positionsfunktion**, und die Skalarfunktionen $x(t)$ und $y(t)$ sind die Positionsfunktionen der Projektionen von $P$ auf die beiden Achsen. Die Anzahl der Punkte, die $P$ als $t$ variiert, ist die **Trajektorie**. Die Beseitigung $t$ zwischen $x(t)$ und $y(t)$ gibt die kartesische Gleichung der Flugbahn; zum Beispiel, mit $x$ und $y$ in Metern und $t$ in Sekunden, von $x = 2t$ und $y = t^2$ erhält man $t = \dfrac{x}{2}$, daher ist die Flugbahn die Parabel $y = \dfrac{x^2}{4}$.
:::

:::definizione{#velocita-media titolo="Bewegung und mittlere Geschwindigkeit"}
Der **Verlagerung** zwischen den Zeiten $t$ und $t + \Delta t$ ist der Vektor $\Delta\vec{r} = \vec{r}(t + \Delta t) - \vec{r}(t)$, der von der Ausgangsposition zur Endposition geht. Die **mittlere Geschwindigkeit** Im Bereich von
$$
\vec{v}_m = \frac{\Delta\vec{r}}{\Delta t} ,
$$
ein Vektor parallel zu und zeigt in die gleiche Richtung wie die Verschiebung, gemessen in $\mathrm{m/s}$. Die Verschiebung hängt nur von der Ausgangs- und Endposition ab, so dass ihre Größe im Allgemeinen kleiner ist als die Länge der zurückgelegten Flugbahn. Nach einer vollständigen Umdrehung auf einem Kreis ist die Verschiebung gleich Null, und deshalb ist die Durchschnittsgeschwindigkeit gleich Null.
:::

:::definizione{#velocita-istantanea titolo="Momentangeschwindigkeit"}
Die **Geschwindigkeit** sofort $t$ ist die durchschnittliche Geschwindigkeitsbegrenzung für $\Delta t \to 0$, d. h. die Ableitung des Vektors:
$$
\vec{v}(t) = \lim_{\Delta t \to 0} \frac{\Delta\vec{r}}{\Delta t} = \frac{d\vec{r}}{dt} = \frac{dx}{dt}\,\hat{\imath} + \frac{dy}{dt}\,\hat{\jmath} .
$$
Wenn $\Delta t$ die Richtung des Seils $\Delta\vec{r}$ auf Null neigt, dann ist die Geschwindigkeit **tangent auf der Flugbahn** an der besetzten Stelle und hat die Richtung der Bewegung. Die Stärke $v = |\vec{v}| = \sqrt{v_x^2 + v_y^2}$ ist die Geschwindigkeit, d.h. die Zeitabfolge der Länge des Bogens. Für $\vec{r}(t) = 2t\,\hat{\imath} + t^2\,\hat{\jmath}$ hat man $\vec{v}(t) = 2\,\hat{\imath} + 2t\,\hat{\jmath}$ und zur Zeit $t = 1\,\mathrm{s}$ hat die Geschwindigkeit die Stärke $\sqrt{8}\,\mathrm{m/s} \approx 2{,}83\,\mathrm{m/s}$.

::grafico{f="x^2/4" vettori="0,0,2,1,r(t);0,0,4,4,r(t+Δt);2,1,4,4,Δr;2,1,3.2,2.2,v" punti="2,1,pieno;4,4,pieno" xmin=-0.6 xmax=5 ymin=-0.6 ymax=5 uguale=1 titolo="Auf der Flugbahn $y = \dfrac{x^2}{4}$ ist die Verschiebung $\Delta\vec{r}$ das Seil zwischen den Positionen $t = 1\,\mathrm{s}$ und $t = 2\,\mathrm{s}$; die Geschwindigkeit $\vec{v}$ in $(2, 1)$ ist tangential zur Flugbahn"}

:::

:::richiamo{titolo="Ableitung eines Vektors"}
Wenn $\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath}$, mit festen Einheiten Vektoren $\hat{\imath}$ und $\hat{\jmath}$ und differenzierbare Komponenten, dann $\dfrac{d\vec{r}}{dt} = \dfrac{dx}{dt}\,\hat{\imath} + \dfrac{dy}{dt}\,\hat{\jmath}$, das heißt, unterscheidet man Komponente nach Komponente. Für die Differenzierungsregeln siehe das Thema Ableitungen in der Mathematischen Analyse 1 und für die Ableitung eines Vektors siehe das Thema physikalische Größen und Vektoren.
:::

:::definizione{#accelerazione titolo="Beschleunigung"}
Die **durchschnittliche Beschleunigung**über das Intervall $[t, t + \Delta t]$ beträgt $\vec{a}_m = \dfrac{\Delta\vec{v}}{\Delta t}$, und die**beschleunigung** zum Zeitpunkt $t$ ist die Ableitung der Geschwindigkeit:
$$
\vec{a}(t) = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2} = \frac{dv_x}{dt}\,\hat{\imath} + \frac{dv_y}{dt}\,\hat{\jmath} ,
$$
gemessen in $\mathrm{m/s^2}$. Die Beschleunigung erfasst jede Änderung des Geschwindigkeitsvektors, sowohl in der Größenordnung als auch in Richtung; daher hat ein Punkt, der entlang einer Kurve mit konstanter Geschwindigkeit fährt, eine Beschleunigung von nicht Null. Für $\vec{r}(t) = 2t\,\hat{\imath} + t^2\,\hat{\jmath}$ erhält man $\vec{a} = 2\,\hat{\jmath}\ \mathrm{m/s^2}$, Konstante, während die Geschwindigkeit sowohl in der Größe als auch in Richtung ändert.
:::

:::osservazione{#indipendenza-dei-moti titolo="Die Projektionen"}
Da Ableitungen nach Komponenten berechnet werden, beziehen sich die Beziehungen $v_x = \dfrac{dx}{dt}$ und $a_x = \dfrac{dv_x}{dt}$ nur auf Mengen entlang der $x$ Achse, und die gleichen halten entlang der $y$ Achse. Die Bewegung in der Ebene entspricht also zwei gleichzeitigen geraden Bewegungen, der Projektion auf $x$ und der Projektion auf $y$, die nur Zeit gemeinsam haben. Auf jeder Achse halten die Gesetze der eindimensionalen Kinematik, für die das Thema Kinematik in einer Dimension zu sehen. Zeit ist die Variable, die die beiden Bewegungen verbindet, so dass sie im Allgemeinen aus einer Gleichung auf einer Achse gewonnen und in die Gleichung der anderen ersetzt wird.
:::

## Bewegung mit konstanter Beschleunigung

::::teorema{#moto-accelerazione-costante titolo="Stundenbücher mit konstanter Beschleunigung"}
Sowohl $\vec{a}$ Konstante und $\vec{r}_0$ und $\vec{v}_0$ Position und Geschwindigkeit in Augenblick $t = 0$. Dann für jeden $t$
$$
\vec{v}(t) = \vec{v}_0 + \vec{a}\,t, \qquad \vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \frac{1}{2}\,\vec{a}\,t^2 .
$$
In den Komponenten gibt es zwei gleichmäßig beschleunigte Bewegungen, $x(t) = x_0 + v_{0x}\,t + \dfrac{1}{2}\,a_x t^2$ und $y(t) = y_0 + v_{0y}\,t + \dfrac{1}{2}\,a_y t^2$, und auf jeder Achse das Verhältnis, das keine Zeit $v_x^2 = v_{0x}^2 + 2a_x\,(x - x_0)$ hält, und ähnlich für $y$. Die Formeln beschreiben jede Bewegung mit konstanter Beschleunigung; der wichtigste Fall ist die Bewegung von Körpern in der Nähe der Erdoberfläche, mit $\vec{a} = -g\,\hat{\jmath}$.

:::dimostrazione
Durch Definition der Beschleunigung $\dfrac{dv_x}{dt} = a_x$, mit $a_x$ Konstante. Durch das **fundamentale Theorem der Kalkül**
$$
v_x(t) - v_{0x} = \int_0^t a_x\,dt' = a_x\,t ,
$$
$v_x(t) = v_{0x} + a_x t$. Da $\dfrac{dx}{dt} = v_x$, wieder integriert erhält man
$$
x(t) - x_0 = \int_0^t \left( v_{0x} + a_x t' \right) dt' = v_{0x}\,t + \frac{1}{2}\,a_x t^2 .
$$
Die gleiche Berechnung gilt für die $y$-Komponente und die Rekombination der Komponenten mit den Einheitsvektoren gibt die Vektorformeln an. Für das Verhältnis, das keine Zeit mit sich bringt, erhält man $a_x \neq 0$ vom Geschwindigkeitsgesetz $t = \dfrac{v_x - v_{0x}}{a_x}$ und ersetzt es in das Positionsgesetz; bei der Berechnung erhält man $x - x_0 = \dfrac{v_x^2 - v_{0x}^2}{2a_x}$, das ist der Anspruch. Wenn $a_x = 0$ das Verhältnis auf $v_x = v_{0x}$ reduziert, was wahr ist.
:::
::::

:::richiamo{titolo="Grundkonzept der vollständigen Berechnung"}
Wenn $f$ kontinuierlich auf $[a, b]$ und $F$ ist eine Stammfunktion von ihm, das heißt, $F' = f$, dann $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Siehe das Thema Integrale in Mathematische Analyse 1.
:::

:::osservazione{#forma-della-traiettoria titolo="Flugbahnform"}
Bei konstanter Beschleunigung ungleich Null ist die Bahn ein Liniensegment oder ein Bogen einer Parabel. Wenn $\vec{v}_0$ gleich Null oder parallel zu $\vec{a}$ ist, erfolgt die Bewegung entlang der Linie durch den Anfangspunkt mit der Richtung $\vec{a}$, und es ist eine gleichmäßig beschleunigte Geradenbewegung. Wenn $\vec{v}_0$ und $\vec{a}$ nicht parallel sind, wird die $y$ Achse parallel zu $\vec{a}$ gewählt; dann $a_x = 0$ und $v_{0x} \neq 0$, also $x$ ist eine lineare Funktion von $t$ und $y$ eine quadratische Funktion. Erträge $t$ von $x$ und ersetzt, $y$ Es wird eine Polynom- $x$, also ist die Flugbahn eine **Parabel** mit paralleler Achse $\vec{a}$. Projektile Bewegung ist das Hauptbeispiel dieses Falles.
:::

## Wurfbewegung

:::definizione{#moto-del-proiettile titolo="Wurfbewegung"}
**Projektive Bewegung** ist die Bewegung eines Körpers, der in der Nähe der Erdoberfläche unter folgenden Annahmen gestartet wird: Der Körper kann als Punktteilchen behandelt werden, der Luftwiderstand ist vernachlässigbar, und die Gravitationsbeschleunigung $\vec{g}$ ist konstant, nach unten gerichtet und von der Stärke $g = 9{,}81\,\mathrm{m/s^2}$. Die letzte Annahme ist akzeptabel, wenn die zurückgelegten Entfernungen im Vergleich zum Radius der Erde klein sind. Die $x$ Achse wird horizontal in Richtung Start gewählt, die $y$ Achse vertikal und nach oben und der Ursprung am Startpunkt. Die Anfangsgeschwindigkeit $\vec{v}_0$ hat den Betrag $v_0$ und bildet mit der Horizontalen den Winkel $\theta$, also
$$
v_{0x} = v_0\cos\theta, \qquad v_{0y} = v_0\sin\theta ,
$$
und die Beschleunigung ist $\vec{a} = -g\,\hat{\jmath}$ in jedem Augenblick des Fluges, auf dem Weg nach oben wie auf dem Weg nach unten.
:::

:::teorema{#leggi-orarie-del-proiettile titolo="Stundenbücher der Kugel"}
Unter den Annahmen der Projektilbewegung, mit dem Start von der Herkunft zum Zeitpunkt $t = 0$, der folgende Halt:
$$
x(t) = v_0\cos\theta\; t, \qquad y(t) = v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 ,
$$
$$
v_x(t) = v_0\cos\theta, \qquad v_y(t) = v_0\sin\theta - g\,t .
$$
Die Formeln folgen aus den **-Kinematischen Gleichungen mit konstanter Beschleunigung** mit $a_x = 0$ und $a_y = -g$. Die horizontale Projektion bewegt sich mit gleichmäßiger Geradenbewegung, die vertikale Projektion mit gleichmäßig beschleunigter Bewegung, wie ein Körper, der mit Geschwindigkeit $v_0\sin\theta$ vertikal geworfen wird. Die Horizontalkomponente der Geschwindigkeit bleibt daher während des Fluges konstant, während die Vertikalkomponente jede Sekunde um $9{,}81\,\mathrm{m/s}$ abnimmt.

::grafico{curve="6*t,8*t-4.905*t^2,0,1.631" vettori="0,0,1.5,2,v₀;4.893,3.262,6.393,3.262,v;9.786,0,11.286,-2,v" segmenti="4.893,0,4.893,3.262" punti="4.893,3.262,pieno;9.786,0,pieno" etichette="4.3,1.5,H" xmin=-0.8 xmax=12 ymin=-2.6 ymax=4.4 uguale=1 titolo="Geschoss mit $v_{0x} = 6\,\mathrm{m/s}$ und $v_{0y} = 8\,\mathrm{m/s}$. Die Geschwindigkeitsvektoren sind maßstabsgetreu eingezeichnet. Die Horizontalkomponente bleibt konstant. Die Vertikalkomponente wird am höchsten Punkt null und danach negativ."}

:::

::::teorema{#traiettoria-parabolica titolo="Wurfparabel"}
Unter den Annahmen der Projektilbewegung, mit $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$, ist die Flugbahn die Parabel
$$
y = \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2 ,
$$
mit vertikaler Achse und konkav nach unten. Die Gleichung gibt die Höhe des Projektils als Funktion des horizontalen Abstands vom Startpunkt an, ohne Zeit als Zwischenvariable zu verwenden; daher wird sie verwendet, um festzustellen, ob das Projektil ein Hindernis löscht oder ein Ziel mit vorgegebenen Koordinaten erreicht. Für $\theta = \dfrac{\pi}{2}$ ist die Startrampe vertikal und die Flugbahn ein Segment der $y$ Achse.

:::dimostrazione
Da $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$ hat man $\cos\theta > 0$ und aus der Positionsfunktion für $x$ erhält man $t = \dfrac{x}{v_0\cos\theta}$. Ersetzen in die Positionsfunktion für $y$ erhält man
$$
\begin{aligned}
y &= v_0\sin\theta\,\frac{x}{v_0\cos\theta} - \frac{1}{2}\,g\,\frac{x^2}{v_0^2\cos^2\theta} \\[6pt]
&= \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2 ,
\end{aligned}
$$
Das ist ein quadratisches Polynom in $x$ mit negativem Koeffizienten von $x^2$.
:::
::::

## Maximale Höhe, Flugzeit und Wurfweite

::::teorema{#altezza-massima titolo="Maximale Höhe"}
Unter den Annahmen der Projektilbewegung erreicht das Projektil mit $0 < \theta \le \dfrac{\pi}{2}$ den höchsten Punkt der Flugbahn zum Zeitpunkt $t_H = \dfrac{v_0\sin\theta}{g}$, und die **maximale Höhe** über dem Startpunkt ist
$$
H = \frac{v_0^2\sin^2\theta}{2g} .
$$
Die maximale Höhe hängt nur von der vertikalen Komponente der Anfangsgeschwindigkeit, $H = \dfrac{v_{0y}^2}{2g}$, ab, und es ist die gleiche, die man durch werfen des Körpers vertikal mit Geschwindigkeit $v_{0y}$ erreichen würde. Für $v_{0x} = 6\,\mathrm{m/s}$ und $v_{0y} = 8\,\mathrm{m/s}$ erhält man $t_H = 0{,}815\,\mathrm{s}$ und $H = 3{,}26\,\mathrm{m}$.

:::dimostrazione
Am höchsten Punkt hat die Höhe $y(t)$ ein Maximum, daher verschwindet ihr Ableitung $v_y(t) = v_0\sin\theta - g\,t$. Dies geschieht für $t_H = \dfrac{v_0\sin\theta}{g}$, was positiv ist, weil $\sin\theta > 0$; vor $t_H$ hat man $v_y > 0$ und das Geschosse steigt, nachdem es $v_y < 0$ hat und es absteigt. $t_H$ in die Positionsfunktion für $y$ einlösen erhält
$$
\begin{aligned}
H = y(t_H) &= v_0\sin\theta\,\frac{v_0\sin\theta}{g} - \frac{1}{2}\,g\,\frac{v_0^2\sin^2\theta}{g^2} \\[6pt]
&= \frac{v_0^2\sin^2\theta}{g} - \frac{v_0^2\sin^2\theta}{2g} = \frac{v_0^2\sin^2\theta}{2g} .
\end{aligned}
$$
:::
::::

::::teorema{#tempo-di-volo-e-gittata titolo="Flugzeit und Flugzeit"}
Unter den Annahmen der Projektilbewegung, mit $0 < \theta < \dfrac{\pi}{2}$ und dem Landepunkt in der gleichen Höhe wie der Startpunkt, sind die **Flugzeit** und die **Range**, d. h. die horizontale Distanz zwischen dem Startpunkt und dem Landepunkt,
$$
T = \frac{2\,v_0\sin\theta}{g}, \qquad R = \frac{v_0^2\sin 2\theta}{g} .
$$
Die Flugzeit beträgt zweimal $t_H$, daher dauert der Aufstieg und die Abfahrt gleichzeitig und die Flugbahn ist symmetrisch um die vertikale Linie durch den höchsten Punkt. Mit $v_{0x} = 6\,\mathrm{m/s}$ und $v_{0y} = 8\,\mathrm{m/s}$ hat es $T = 1{,}63\,\mathrm{s}$ und $R = v_{0x}\,T = 9{,}79\,\mathrm{m}$. Die Formeln halten * nur*, wenn die Landehöhe mit der Starthöhe übereinstimmt; in den anderen Fällen wird die Landezeit aus der Gleichung $y(t) = y_f$, mit $y_f$ der Landehöhe ermittelt.

:::dimostrazione
Das Projektil kehrt in die Starthöhe zurück, wenn $y(t) = 0$, d.h. wenn
$$
v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 = t \left( v_0\sin\theta - \frac{1}{2}\,g\,t \right) = 0 .
$$
Die Lösung $t = 0$ ist die Startzeit, daher beträgt die Landezeit $T = \dfrac{2\,v_0\sin\theta}{g}$. In diesem Moment ist die horizontale Koordinaten
$$
R = x(T) = v_0\cos\theta\,\frac{2\,v_0\sin\theta}{g} = \frac{v_0^2 \cdot 2\sin\theta\cos\theta}{g} = \frac{v_0^2\sin 2\theta}{g} ,
$$
für **Doppelformel** $\sin 2\theta = 2\sin\theta\cos\theta$.
:::
::::

:::osservazione{#gittata-massima titolo="Maximale Auszahlung und ergänzende Ecken"}
Bei $v_0$, die Strecke hängt von $\theta$ durch $\sin 2\theta$ ab, die maximal $1$ für $2\theta = 90^\circ$. Der **maximale Bereich** wird daher mit $\theta = 45^\circ$ erreicht und entspricht $R_{\max} = \dfrac{v_0^2}{g}$. Außerdem $\sin(180^\circ - 2\theta) = \sin 2\theta$, so dass die komplementären Winkel $\theta$ und $90^\circ - \theta$ geben den gleichen Bereich. Der Start mit dem größeren Winkel steigt höher und bleibt länger im Flug, mit einem kleineren horizontalen Teil der Geschwindigkeit. Mit $v_0 = 20\,\mathrm{m/s}$ Starts bei $30^\circ$ und $60^\circ$ haben die Reichweite $35{,}3\,\mathrm{m}$, während der Start bei $45^\circ$ $40{,}8\,\mathrm{m}$ erreicht.

::grafico{curve="14.142*t,14.142*t-4.905*t^2,0,2.8832;17.3205*t,10*t-4.905*t^2,0,2.0387;10*t,17.3205*t-4.905*t^2,0,3.5312" punti="35.31,0,pieno;40.77,0,pieno" etichette="21,11.2,45°;24,5.4,30°;19.5,15.8,60°" xmin=-5 xmax=45 ymin=-2 ymax=18 uguale=1 titolo="Starts mit $v_0 = 20\,\mathrm{m/s}$ bis $30^\circ$, $45^\circ$ und $60^\circ$: die zusätzlichen Ecken geben die gleiche Länge $35{,}3\,\mathrm{m}$, der Start bei $45^\circ$ kommt weiter"}

:::

## Würfe aus erhöhter Position

:::osservazione{#lancio-orizzontale titolo="Waagerechter Wurf"}
Wenn der Körper horizontal aus einer Höhe $h$ über dem Boden gestartet wird, wird der Ursprung senkrecht unter dem Startpunkt auf dem Boden platziert, und die Positionsfunktionen sind
$$
x(t) = v_0\,t, \qquad y(t) = h - \frac{1}{2}\,g\,t^2 .
$$
Der Körper trifft auf den Boden, wenn $y = 0$, daher die **Fallzeit** und die horizontale Strecke zurückgelegt werden
$$
t_c = \sqrt{\frac{2h}{g}}, \qquad d = v_0\,\sqrt{\frac{2h}{g}} .
$$
Die Fallzeit hängt nicht von $v_0$ ab, denn in jedem Fall beginnt die vertikale Bewegung mit Null vertikaler Geschwindigkeit; ein Körper, der horizontal gestartet wird und einer, der im gleichen Augenblick aus derselben Höhe fiel, trifft den Boden zusammen. Zum Zeitpunkt des Aufpralls $v_x = v_0$ und $v_y = -g\,t_c$ und der Winkel $\beta$ der Geschwindigkeit unterhalb der Horizontalen erfüllt $\tan\beta = \dfrac{|v_y|}{v_x}$. Für $h = 20\,\mathrm{m}$ und $v_0 = 8{,}0\,\mathrm{m/s}$ hat man $t_c = 2{,}02\,\mathrm{s}$ und $d = 16{,}2\,\mathrm{m}$.

::grafico{curve="8*t,20-4.905*t^2,0,2.0193" punti="0,20,pieno;4,18.774,pieno;8,15.095,pieno;12,8.964,pieno;16,0.38,pieno" segmenti="4,18.774,4,0;8,15.095,8,0;12,8.964,12,0;16,0.38,16,0;4,18.774,0,18.774;8,15.095,0,15.095;12,8.964,0,8.964" xmin=-2 xmax=18 ymin=-3 ymax=24 uguale=1 titolo="Horizontale Lanze von $h = 20\,\mathrm{m}$ mit $v_0 = 8{,}0\,\mathrm{m/s}$, Positionen alle $0{,}5\,\mathrm{s}$: Horizontale Bewegungen sind gleich, vertikale Bewegungen wachsen im Laufe der Zeit"}

:::

:::osservazione{#lancio-da-quota titolo="Start aus einer beliebigen Höhe mit Ecke"}
Wenn der Landepunkt in einer Höhe $y_f$ liegt, die sich von der Starthöhe $y_0$ unterscheidet, gelten die Formeln für die Flugzeit und die Reichweite nicht. Die Landezeit wird durch Lösung der quadratischen Gleichung ermittelt
$$
y_0 + v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 = y_f ,
$$
und die Lösung in $x(t)$ zu ersetzen, gibt den horizontalen Abstand. Ist der Landepunkt niedriger als der Startpunkt, ist das Produkt der Lösungen negativ, so hat die Gleichung nur eine positive Lösung, die die gesuchte ist. Ist der Landepunkt höher und erreichbar, gibt es zwei positive Lösungen, und die erste entspricht dem Gang während des Aufstiegs, die zweite dem Gang während des Abstiegs. Wenn der horizontale Abstand eines Ziels bekannt ist, gibt die Gleichung der **parabolischen Bahn** direkt die Höhe an, in der das Projektil vorübergeht.
:::

::::teorema{#velocita-e-quota titolo="Höhengeschwindigkeit"}
Unter den Annahmen der Projektilbewegung, wenn der Körper von der Höhe $y_0$ mit Geschwindigkeit der Magnitude $v_0$ beginnt, ist er im Moment in Höhe $y$ die Größe seiner Geschwindigkeit
$$
v = \sqrt{v_0^2 - 2g\,(y - y_0)} ,
$$
Wie auch immer die Richtung des Starts. Der Betrag der Geschwindigkeit hängt daher nur von der Höhendifferenz ab. Ein Körper, der von $h = 20\,\mathrm{m}$ mit $v_0 = 8{,}0\,\mathrm{m/s}$ an Land mit $v = \sqrt{64 + 2 \cdot 9{,}81 \cdot 20}\,\mathrm{m/s} = 21{,}4\,\mathrm{m/s}$, sowohl beim horizontalen Start als auch in jede andere Richtung. Dieselbe Beziehung findet sich wieder als Erhaltung mechanischer Energie, für die das Thema Arbeit und Energie zu sehen ist.

:::dimostrazione
Die Horizontalkomponente der Geschwindigkeit ist konstant, $v_x = v_{0x}$. Für die Vertikalkomponente gilt das Verhältnis aus den **-Kinematischen Gleichungen mit konstanter Beschleunigung**, das keine Zeit mit $a_y = -g$, also $v_y^2 = v_{0y}^2 - 2g\,(y - y_0)$, einbezieht. Hinzufügen der Quadrate der Komponenten, die man erhält
$$
v^2 = v_x^2 + v_y^2 = v_{0x}^2 + v_{0y}^2 - 2g\,(y - y_0) = v_0^2 - 2g\,(y - y_0) ,
$$
Der Anspruch folgt, indem er die Quadratwurzel nimmt.
:::
::::

## Gleichförmige Kreisbewegung

:::definizione{#posizione-angolare titolo="Winkelposition und drehe curvline"}
Ein Punkt bewegt sich um **kreisförmiger Bewegung**, wenn seine Flugbahn ein Umfang ist. Mit dem Ursprung in der Mitte und Radius $R$, die Position des Punktes wird durch den Winkel $\theta(t)$, dass die Position Vektor mit der $x$ Achse, gemessen in Radiant und positive gegen den Uhrzeigersinn:
$$
\vec{r}(t) = R\cos\theta(t)\,\hat{\imath} + R\sin\theta(t)\,\hat{\jmath} .
$$
Die Länge des Bogens zwischen der $x$ Achse und dem Punkt ist die **arc Längenkoordinate** $s = R\,\theta$; die Relation hält, weil das radiale Maß eines Winkels das Verhältnis des Bogens zum Radius ist. So bewegt ein Punkt auf einem Radiuskreis $2\,\mathrm{m}$, der um $1\,\mathrm{rad}$ rotiert, einen Bogen von $2\,\mathrm{m}$.

::grafico{curve="2*cos(t),2*sin(t),0,1;2*cos(t),2*sin(t),1,6.29" segmenti="0,0,2,0;0,0,1.081,1.683" punti="1.081,1.683,pieno,P" etichette="0.45,0.18,θ;2.02,1.08,s;0.2,1.05,R" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="Die Winkelposition $\theta$ zeigt Punkt $P$ auf dem Radius von $R$, und der farbige Bogen hat Länge $s = R\,\theta$"}

:::

:::definizione{#velocita-angolare titolo="Winkelgeschwindigkeit"}
Die **Winkelgeschwindigkeit** ist die Ableitung der Winkelposition,
$$
\omega = \frac{d\theta}{dt} ,
$$
gemessen in $\mathrm{rad/s}$. Für Gegenuhrzeigersinn $\omega > 0$ und, unterscheidend $s = R\,\theta$, die Geschwindigkeit ist $v = \dfrac{ds}{dt} = \omega R$; für Uhrzeigersinn Bewegung $\omega < 0$ und $v = |\omega|\,R$. Die Kreisbewegung wird als **uniform** bezeichnet, wenn $\omega$ konstant ist; in diesem Fall $\theta(t) = \theta_0 + \omega\,t$ und der Punkt bewegt gleiche Bögen in gleichen Zeiten. Alle Punkte einer starren rotierenden Scheibe haben dieselbe Winkelgeschwindigkeit, während ihre Geschwindigkeit proportional zum Abstand von der Achse wächst.
:::

:::definizione{#periodo-e-frequenza titolo="Zeitraum und Frequenz"}
In einer gleichförmigen Kreisbewegung ist die **Periode**$T$ die Zeit, die man nimmt, um eine Umdrehung abzuschließen, und die**Frequenz** $f$ ist die Anzahl der in einer Sekunde vollendeten Umdrehungen:
$$
T = \frac{2\pi}{\omega} = \frac{2\pi R}{v}, \qquad f = \frac{1}{T} = \frac{\omega}{2\pi} .
$$
Die Frequenz wird in Hertz mit $1\,\mathrm{Hz} = 1\,\mathrm{s^{-1}}$ gemessen; in Engineering-Umdrehungen pro Minute werden auch verwendet, und eine Umdrehung pro Minute entspricht $\dfrac{1}{60}\,\mathrm{Hz}$. Ein Punkt $0{,}50\,\mathrm{m}$ von der Achse eines Rades, das eine Drehung in $2{,}0\,\mathrm{s}$ durchführt, hat $f = 0{,}50\,\mathrm{Hz}$, $\omega = \pi\,\mathrm{rad/s} \approx 3{,}14\,\mathrm{rad/s}$ und $v = \omega R = 1{,}57\,\mathrm{m/s}$.
:::

::::teorema{#accelerazione-centripeta titolo="Zentripetalbeschleunigung"}
In gleichmäßiger Kreisbewegung von Radius $R$ und Winkelgeschwindigkeit $\omega$ richtet sich die Beschleunigung auf jeden Augenblick in Richtung Zentrum des Kreises und hat eine Größe
$$
a_n = \omega^2 R = \frac{v^2}{R} .
$$
In Vektorform, mit dem Ursprung in der Mitte, $\vec{a} = -\omega^2\,\vec{r}$. Diese Beschleunigung wird **zentripetale Beschleunigung** genannt. Der Betrag der Geschwindigkeit bleibt konstant, und die Beschleunigung misst, wie schnell sich die Geschwindigkeitsrichtung dreht. Für das Rad, das eine Umdrehung in $2{,}0\,\mathrm{s}$ ab der Achse beendet, hat man bei $0{,}50\,\mathrm{m}$ $a_n = \pi^2 \cdot 0{,}50\,\mathrm{m/s^2} = 4{,}93\,\mathrm{m/s^2}$. Ein Körper bewegt sich von gleichmäßigen kreisförmigen Bewegung nur, wenn die resultierende Kraft, die auf sie wirkt, ist in Richtung der Mitte gerichtet, und in diesem Aspekt wird auf das Thema der Newton-Gesetze verwiesen.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="1.732,1,1.032,2.212,v;1.732,1,0.693,0.4,a" segmenti="0,0,1.732,1" punti="1.732,1,pieno,P;0,0,pieno" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="In der gleichmäßigen Kreisbewegung ist die Geschwindigkeit tangential zum Umfang und die Beschleunigung wird entlang des Radius in Richtung der Mitte gerichtet"}

:::dimostrazione
Setze $\varphi(t) = \omega t + \theta_0$, damit die Positionsfunktion $\vec{r}(t) = R\cos\varphi\,\hat{\imath} + R\sin\varphi\,\hat{\jmath}$ ist. Differenzierung von Bauteil nach Bauteil mit der Kettenregel erhält man
$$
\vec{v}(t) = -\omega R\sin\varphi\,\hat{\imath} + \omega R\cos\varphi\,\hat{\jmath} ,
$$
der Betrag $|\omega|\,R$ hat und bei $\vec{r}$ orthogonal ist, da $\vec{r} \cdot \vec{v} = -\omega R^2\cos\varphi\sin\varphi + \omega R^2\sin\varphi\cos\varphi = 0$. Noch immer kommen Sie
$$
\vec{a}(t) = -\omega^2 R\cos\varphi\,\hat{\imath} - \omega^2 R\sin\varphi\,\hat{\jmath} = -\omega^2\,\vec{r}(t) .
$$
$\vec{a}$ Punkte gegenüber $\vec{r}$, das heißt, in Richtung Zentrum, und seine Größe ist $\omega^2 R$. Da $v = |\omega|\,R$ hat man auch $\omega^2 R = \dfrac{v^2}{R}$.
:::
::::

:::richiamo{titolo="Ableitungen verketteter Sinus- und Kosinusfunktionen"}
Für die Ableitungsregel der zusammengesetzten Funktion, $\dfrac{d}{dt}\cos(\omega t + \theta_0) = -\omega\sin(\omega t + \theta_0)$ und $\dfrac{d}{dt}\sin(\omega t + \theta_0) = \omega\cos(\omega t + \theta_0)$. Siehe das Thema Ableitungen in Mathematische Analyse 1.
:::

## Ungleichförmige Kreisbewegung

:::definizione{#accelerazione-angolare titolo="Winkelbeschleunigung"}
Wenn die Winkelgeschwindigkeit mit der Zeit variiert, ist die kreisförmige Bewegung **nichtuniform** und die **winkelbeschleunigung** ist
$$
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} ,
$$
gemessen in $\mathrm{rad/s^2}$. Wenn $\alpha$ das gleiche Zeichen wie $\omega$ hat, beschleunigt sich die Rotation, wenn es das entgegengesetzte Zeichen hat, verlangsamt es sich. Eine Scheibe, die gleichmäßig von der Stille zu $\omega = 12\,\mathrm{rad/s}$ in $4{,}0\,\mathrm{s}$ wechselt, hat eine Winkelbeschleunigung $\alpha = 3{,}0\,\mathrm{rad/s^2}$.
:::

:::teorema{#moto-circolare-uniformemente-accelerato titolo="Gleichmäßig beschleunigte Kreisbewegung"}
Wenn $\alpha$ konstant ist und zum Zeitpunkt $t = 0$ die Winkelposition $\theta_0$ und die Winkelgeschwindigkeit $\omega_0$ ist, dann
$$
\begin{aligned}
\omega(t) &= \omega_0 + \alpha\,t \\[6pt]
\theta(t) &= \theta_0 + \omega_0\,t + \frac{1}{2}\,\alpha\,t^2 \\[6pt]
\omega^2 &= \omega_0^2 + 2\alpha\,(\theta - \theta_0) .
\end{aligned}
$$
Dies sind die kinematischen Gleichungen für gleichmäßig beschleunigte Geradenbewegung mit $\theta$, $\omega$, $\alpha$ anstelle von $x$, $v$, $a$, und sie werden durch die gleiche Integration wie die **kinematische Gleichungen mit konstanter Beschleunigung** abgeleitet. Die Anzahl der abgeschlossenen Umdrehungen ist $\dfrac{\theta - \theta_0}{2\pi}$. Die Scheibe, die mit $\alpha = 3{,}0\,\mathrm{rad/s^2}$ von der Ruhe beginnt, dreht sich in $4{,}0\,\mathrm{s}$ bis $\dfrac{1}{2} \cdot 3{,}0 \cdot 4{,}0^2\,\mathrm{rad} = 24\,\mathrm{rad}$, d.h. $3{,}8$ Umdrehungen.
:::

::::teorema{#accelerazione-tangenziale-e-normale titolo="Beschleunigung der Ring- und Zentripetalbeschleunigung"}
Betrachten Sie einen Punkt in kreisförmiger Bewegung des Radius $R$ gegen den Uhrzeigersinn, mit Winkelgeschwindigkeit $\omega(t) > 0$ und Winkelbeschleunigung $\alpha(t)$. Bemerkenswert ist durch $\hat{u}_t$ der Einheit Tangentialvektor in Bewegungsrichtung und durch $\hat{u}_n$ der Einheitsvektor, der vom Punkt in Richtung Zentrum gerichtet ist, ist die Beschleunigung
$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n, \qquad a_t = \frac{dv}{dt} = \alpha R, \qquad a_n = \frac{v^2}{R} = \omega^2 R ,
$$
und seine Größe ist $|\vec{a}| = \sqrt{a_t^2 + a_n^2}$. Die **Tangentialbeschleunigung**$a_t$ misst die Veränderung der Geschwindigkeitsgröße, die**Zentripetalbeschleunigung** $a_n$ die Änderung in ihrer Richtung. Für einen Punkt bei $R = 0{,}40\,\mathrm{m}$ von der Achse, zum Zeitpunkt, wenn $\omega = 5{,}0\,\mathrm{rad/s}$ und $\alpha = 2{,}0\,\mathrm{rad/s^2}$, hat man $a_t = 0{,}80\,\mathrm{m/s^2}$, $a_n = 10\,\mathrm{m/s^2}$ und $|\vec{a}| = 10{,}0\,\mathrm{m/s^2}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="1,1.732,0.221,2.182,aₜ;1,1.732,0.25,0.433,aₙ;1,1.732,-0.529,0.883,a" segmenti="0.221,2.182,-0.529,0.883;0.25,0.433,-0.529,0.883" punti="1,1.732,pieno;0,0,pieno" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="In einem Kreismotor, der gegen den Uhrzeigersinn beschleunigt, ist die Beschleunigung $\vec{a}$ die Summe der Tangentialkomponente $a_t$ und der Zentripete-Komponente $a_n$"}

:::dimostrazione
Mit dem Ursprung im Zentrum ist der radiale Einheitsvektor $\hat{u}_r = \cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath}$, also $\hat{u}_n = -\hat{u}_r$ und der tangente Einheitsvektor im Gegenuhrzeigersinn $\hat{u}_t = -\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath}$. $\vec{r} = R\,\hat{u}_r$, mit $R$ Konstante und $\theta = \theta(t)$, man erhält $\vec{v} = R\,\omega\,\hat{u}_t = v\,\hat{u}_t$. Unterscheidung des Produkts $v\,\hat{u}_t$ man hat
$$
\vec{a} = \frac{dv}{dt}\,\hat{u}_t + v\,\frac{d\hat{u}_t}{dt} ,
$$
und nach der Kettenregel
$$
\frac{d\hat{u}_t}{dt} = -\omega\cos\theta\,\hat{\imath} - \omega\sin\theta\,\hat{\jmath} = -\omega\,\hat{u}_r = \omega\,\hat{u}_n ,
$$
$\vec{a} = \dfrac{dv}{dt}\,\hat{u}_t + v\,\omega\,\hat{u}_n$. Schließlich folgt ab $v = \omega R$ dies $\dfrac{dv}{dt} = \alpha R$ und $v\,\omega = \omega^2 R = \dfrac{v^2}{R}$. Da $\hat{u}_t$ und $\hat{u}_n$ orthogonal sind, folgt die Größe aus dem Pythagoreen-Theorem.
:::
::::

:::osservazione{#raggio-di-curvatura titolo="Bestandteile, die auf einer beliebigen Flugbahn enthalten sind"}
Die Zersetzung hält für jede normale Ebene Bahn, und an jedem Punkt hat man $\vec{a} = \dfrac{dv}{dt}\,\hat{u}_t + \dfrac{v^2}{\rho}\,\hat{u}_n$, wo $\rho$ ist der **radius der Krümmung**, das heißt, der Radius des Kreises, der am besten die Bahn nahe dem Punkt annähert, und $\hat{u}_n$ ist in Richtung der Mitte dieses Kreises gerichtet. Im Allgemeinen werden $a_t$ und $a_n$ berechnet, indem $\vec{a}$ auf die Richtung $\vec{v}$ mit $a_t = \dfrac{\vec{a} \cdot \vec{v}}{v}$ und $a_n = \sqrt{|\vec{a}|^2 - a_t^2}$ projiziert werden und dann $\rho = \dfrac{v^2}{a_n}$. Am höchsten Punkt der Projektilbahn ist die Geschwindigkeit horizontal und entspricht $v_{0x}$, während die Beschleunigung $g$ vertikal und damit vollständig zentripetal ist; also an diesem Punkt $\rho = \dfrac{v_{0x}^2}{g}$, was für $v_{0x} = 6{,}0\,\mathrm{m/s}$ $3{,}67\,\mathrm{m}$ entspricht.
:::

## Relativbewegungen und Galilei-Transformationen

:::definizione{#sistemi-in-moto-relativo titolo="Relativ zueinander bewegte Bezugssysteme"}
Position, Geschwindigkeit und Flugbahn eines Punktes hängen von der **Bezugssystem** des Beobachters. Als zwei Systeme gelten zwei Systeme, $S$ mit Ursprung in $O$ und $x$, $y$ und $S'$ mit Ursprung in $O'$ und $x'$, $y'$. Es wird gesagt, dass $S'$ in **durchschleppender Bewegung**im Vergleich zu $S$ ist, wenn seine Achsen parallel zu $S$ bleiben; die $\vec{V}$-Geschwindigkeit des Ursprungs $O'$, gemessen in $S$, wird als**Ziehengeschwindigkeit** bezeichnet. Der Waggon von einem Zug auf einem geraden Gleis und dem Kai von der Station sind zwei Systeme von dieser Art, und ein Passagier sitzt im System von dem Waggon und in Bewegung im System von dem Kai fest.
:::

::::teorema{#trasformazioni-di-galileo titolo="Galilei-Transformationen"}
$S'$ in translationaler Bewegung relativ zu $S$ mit konstanter Geschwindigkeit $\vec{V}$ sein und lassen die Ursprünge zur Zeit $t = 0$ zusammenfallen. Dann hat ein Punkt $P$, der in $S'$ Positionsvektor $\vec{r}\,'$ in $S$ Positionsvektor hat
$$
\vec{r} = \vec{r}\,' + \vec{V}\,t, \qquad t = t' .
$$
Wenn $\vec{V}$ auf die $x$ Achse ausgerichtet ist, sind die Transformationen in Komponenten $x = x' + V t$ und $y = y'$. Die Gleichheit $t = t'$ drückt die Annahme aus, dass die Zeit für die beiden Beobachter auf die gleiche Weise fließt; die Annahme ist mit einer sehr guten Annäherung für Geschwindigkeiten kleiner als mit der Geschwindigkeit des Lichts zufrieden, während für vergleichbare Geschwindigkeiten die Galileischen Transformationen durch die von besonderer Relativität ersetzt werden.

::grafico{vettori="0,0,3,1,V t;0,0,6,3.5,r;3,1,6,3.5,r'" segmenti="3,1,7.6,1;3,1,3,4.6" punti="6,3.5,pieno,P" etichette="7.35,0.62,x';2.55,4.45,y';2.45,0.62,O'" xmin=-0.5 xmax=8 ymin=-0.5 ymax=5 uguale=1 titolo="Die Nummer $P$ hat $\vec{r}$ im System $S$ und $\vec{r}\,'$ im System $S'$, dessen Ursprung um $\vec{V}\,t$ verschoben wurde, also $\vec{r} = \vec{r}\,' + \vec{V}\,t$"}

:::dimostrazione
Durch die Tip-to-Tail-Regel für Vektorzusatz hat man $\overrightarrow{OP} = \overrightarrow{OO'} + \overrightarrow{O'P}$. Der Vektor $\overrightarrow{O'P}$ ist die Position von $P$ in $S'$, das heißt $\vec{r}\,'$, weil die Achsen der beiden Rahmen parallel sind und daher ein Vektor die gleichen Komponenten in $S$ und in $S'$ hat. Der Ursprung $O'$ bewegt sich in $S$ mit gleichmäßiger Geradenbewegung mit Geschwindigkeit $\vec{V}$ ab $O$, also $\overrightarrow{OO'} = \vec{V}\,t$; man erhält den Anspruch, den man ersetzt.
:::
::::

::::teorema{#composizione-delle-velocita titolo="Addition von Geschwindigkeiten"}
Unter den Annahmen der Galileischen Transformationen werden Geschwindigkeit und Beschleunigung eines in $S$ und $S'$ gemessenen Punktes durch
$$
\vec{v} = \vec{v}\,' + \vec{V}, \qquad \vec{a} = \vec{a}\,' .
$$
Die Geschwindigkeit relativ zu $S$ ist die Vektorsumme der Geschwindigkeit relativ zu $S'$ und die Geschwindigkeit des bewegten Rahmens. Insbesondere wenn $A$ und $B$ Es sind zwei Körper mit Geschwindigkeit $\vec{v}_A$ und $\vec{v}_B$, Auswahl $S'$ solidarisch mit $A$ Sie erhalten die **Relativgeschwindigkeit** von $B$ zu $A$, $\vec{v}_{B,A} = \vec{v}_B - \vec{v}_A$. Ein Passagier, der in Richtung des Zugkopfes $1{,}5\,\mathrm{m/s}$ im Vergleich zum Waggon fährt, während der Zug $20\,\mathrm{m/s}$ fährt, hat im Vergleich zu den Geschwindigkeitsschienen $21{,}5\,\mathrm{m/s}$.

:::dimostrazione
Unterschiedlich in Bezug auf die Zeit die Gleichheit $\vec{r} = \vec{r}\,' + \vec{V}\,t$. Da $\vec{V}$ konstant ist und $t' = t$, erhält man $\dfrac{d\vec{r}}{dt} = \dfrac{d\vec{r}\,'}{dt} + \vec{V}$, das heißt $\vec{v} = \vec{v}\,' + \vec{V}$. Die Ableitung von $\vec{V}$ ist erneut differenzierend und somit gleich Null, also $\vec{a} = \vec{a}\,'$.
:::
::::

:::esempio{titolo="Boot über einen Fluss"}
Ein Boot zeigt senkrecht zu den Ufern mit Geschwindigkeit $v' = 4{,}0\,\mathrm{m/s}$ im Vergleich zum Wasser, und der Strom hat $V = 3{,}0\,\mathrm{m/s}$ Geschwindigkeit parallel zu den Ufern. Im Rahmen der Bank ist die Geschwindigkeit des Bootes $\vec{v} = \vec{v}\,' + \vec{V}$; da die beiden Vektoren orthogonal sind, ist die Größe $v = \sqrt{4{,}0^2 + 3{,}0^2}\,\mathrm{m/s} = 5{,}0\,\mathrm{m/s}$ und die Richtung bildet mit dem senkrechten zu den Banken den Winkel $\varphi$ mit $\tan\varphi = \dfrac{3{,}0}{4{,}0}$, das heißt $\varphi \approx 36{,}9^\circ$. Die Überquerungszeit hängt nur von der Komponente der Geschwindigkeit senkrecht zu den Banken ab, die $v'$ ist, während der Strom den Landepunkt nach unten verschiebt.

::grafico{vettori="0,0,0,4,v';0,4,3,4,V;0,0,3,4,v" etichette="0.25,1.5,φ" xmin=-0.8 xmax=4.2 ymin=-0.8 ymax=4.8 uguale=1 titolo="Geschwindigkeit in $\mathrm{m/s}$, mit der Achse $x$ entlang des Stroms: Die Geschwindigkeit $\vec{v}$ des Bootes im Vergleich zum Ufer ist die Summe von $\vec{v}\,'$, im Vergleich zum Wasser, und der Geschwindigkeit $\vec{V}$ des Stroms"}

:::

:::osservazione{#invarianza-dell-accelerazione titolo="Unveränderte Beschleunigung"}
Zwei Rahmen in einheitlicher translationaler Bewegung relativ zueinander messen die gleiche Beschleunigung für jeden Körper, obwohl sie unterschiedliche Geschwindigkeiten und Bahnen messen. Ein Stein, der von einem Passagier eines Zugs mit gleichmäßiger gerader Bewegung fallen gelassen wird, fällt vertikal in das Waggonsystem und beschreibt einen Parabelbogen im Gleissystem mit der gleichen Beschleunigung $\vec{g}$ in den beiden Systemen. Das Prinzip der galilischen Relativität basiert auf dieser Invarianz, für die das Thema Newtons Gesetze und Trägheitsrahmen zu sehen. Wenn $S'$ stattdessen mit variabler Geschwindigkeit $\vec{V}(t)$, $\vec{v} = \vec{v}\,' + \vec{V}(t)$ immer noch hält und man unterscheidet, erhält man $\vec{a} = \vec{a}\,' + \dfrac{d\vec{V}}{dt}$; die Beschleunigungen in den beiden Rahmen gemessen dann unterscheiden sich durch die Beschleunigung des bewegten Rahmens.
:::
