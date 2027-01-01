---
titolo: "Beschleunigung und freier Fall"
sommario: "Geschwindigkeitsänderung, Berechnung von Ort und Zeit bei konstanter Beschleunigung sowie Beschreibung von Bremsen, freiem Fall und senkrechtem Wurf."
---

## Die Geschwindigkeitsänderung

:::definizione{#accelerazione-media titolo="Mittlere Beschleunigung"}
Ein Körper kann sich geradlinig bewegen und dabei seine Geschwindigkeit ändern. Um diese Änderung zu beschreiben, vergleicht man die Endgeschwindigkeit mit der Anfangsgeschwindigkeit und berücksichtigt die verstrichene Zeit.

Die **mittlere Beschleunigung** das Verhältnis zwischen der Geschwindigkeitsänderung und dem Zeitintervall, in dem sie stattfindet. Wenn $v_i$ die Anfangsgeschwindigkeit, $v_f$ die Endgeschwindigkeit und $\Delta t$ die verstrichene Zeit ist, dann
$$
a_m = \frac{v_f-v_i}{\Delta t},
\qquad \Delta t>0.
$$
Das Symbol $\Delta$ bezeichnet einen Unterschied. Die Geschwindigkeiten sind Komponenten entlang einer Achse mit einer gewählten positiven Richtung, so dass sie positiv oder negativ sein können. Die Beschleunigung wird in $\mathrm{m/s^2}$ gemessen, als Meter pro Sekunde quadriert gelesen. Bleibt eine Beschleunigung von $2\,\mathrm{m/s^2}$ konstant, steigt die Geschwindigkeit um $2\,\mathrm{m/s}$ jede Sekunde.

Zum Beispiel ändert sich die Geschwindigkeit eines Wagens von $3\,\mathrm{m/s}$ auf $11\,\mathrm{m/s}$ in $4\,\mathrm{s}$. Die Geschwindigkeitsschwankungen sind $8\,\mathrm{m/s}$, also
$$
a_m=\frac{11-3}{4}\,\mathrm{m/s^2}=2\,\mathrm{m/s^2}.
$$
Dieser Wert beschreibt die Gesamtänderung über das Intervall. Um zu bestimmen, wie die Geschwindigkeit während dieser vier Sekunden variiert, brauchen wir mehr Informationen über die Bewegung.
:::

:::osservazione{#segni titolo="Vorzeichen von Geschwindigkeit und Beschleunigung"}
Das Vorzeichen der Geschwindigkeit gibt die Bewegungsrichtung an. Das Beschleunigungszeichen zeigt die Richtung der Geschwindigkeitsänderung an. Um festzustellen, ob ein Körper seine Geschwindigkeit erhöht oder verringert, vergleichen sie die Geschwindigkeit und Beschleunigung gleichzeitig. Die folgenden Regeln beschreiben einen gesamten Bereich, wenn die beiden Zeichen die angegebenen bleiben; der einzige Wert der mittleren Beschleunigung beschreibt nicht alle internen Veränderungen des Bereichs.

- Wenn Geschwindigkeit und Beschleunigung dasselbe Vorzeichen haben, steigt der Betrag der Geschwindigkeit.
- Wenn Geschwindigkeit und Beschleunigung entgegengesetzte Vorzeichen haben, sinkt der Betrag der Geschwindigkeit, bis das Objekt aufhört, wenn ein Stop auftritt.

Ein Wagen, dessen Geschwindigkeit von $-2\,\mathrm{m/s}$ auf $-8\,\mathrm{m/s}$ in $3\,\mathrm{s}$ ändert, hat eine durchschnittliche Beschleunigung von $-2\,\mathrm{m/s^2}$. Die Geschwindigkeit steigt von $2$ auf $8\,\mathrm{m/s}$ und ihre Geschwindigkeit steigt. Ein negatives Vorzeichen allein deutet nicht auf Bremsen hin.
:::

## Bewegung mit konstanter Beschleunigung

:::definizione{#accelerazione-costante titolo="Gleichmäßig beschleunigte Bewegung"}
Die Bewegung entlang einer geraden Linie wird **gleichmäßig beschleunigt** wenn die Beschleunigung über das betrachtete Intervall konstant bleibt. Die Geschwindigkeit ändert sich dann um dieselbe Menge in gleichen Zeitintervallen.

Setze $t=0$ am Beginn des Intervalls und lasse $v_0$ die Anfangsgeschwindigkeit bezeichnen. Ab $a=\dfrac{v-v_0}{t}$ für $t>0$, multipliziert mit $t$ und zugesetzt $v_0$ ergibt
$$
v=v_0+at.
$$
Die Formel gilt auch bei $t=0$, wenn sie $v=v_0$ ergibt. Das Produkt $at$ hat Geschwindigkeitseinheiten, weil $\mathrm{m/s^2}$ multipliziert mit $\mathrm{s}$ $\mathrm{m/s}$ ergibt.

Bei $v_0=2\,\mathrm{m/s}$ und $a=3\,\mathrm{m/s^2}$, zum Beispiel, sind die Geschwindigkeiten nach $1$, $2$ und $3\,\mathrm{s}$ $5$, $8$ bzw. $11\,\mathrm{m/s}$. Die Zunahme jeder Sekunde ist $3\,\mathrm{m/s}$. Der Geschwindigkeits-Zeit-Diagramm ist eine Gerade, deren Steigung die Beschleunigung gibt.

::grafico{f="2+3*x+0*sqrt(x*(3-x))" punti="0,2,pieno;1,5,pieno;2,8,pieno;3,11,pieno" xmin=-1 xmax=4 ymin=-1 ymax=13 nomi="t,v" legenda="v=2+3t" titolo="Geschwindigkeit in $\mathrm{m/s}$ und Zeit in Sekunden. Die Geschwindigkeit steigt jede Sekunde um $3\,\mathrm{m/s}$ im Intervall von $0$ bis $3\,\mathrm{s}$"}
:::

:::osservazione{#tempo-da-velocita titolo="Für eine Geschwindigkeitsänderung benötigte Zeit"}
Wenn $a$ konstant und nicht Null ist, gibt die Lösung der Geschwindigkeitsgleichung für Zeit
$$
t=\frac{v-v_0}{a}.
$$
Für einen Körper, der von $4\,\mathrm{m/s}$ zu $10\,\mathrm{m/s}$ mit Beschleunigung $2\,\mathrm{m/s^2}$, die Zeit ist $t=\dfrac{10-4}{2}\,\mathrm{s}=3\,\mathrm{s}$. Eine negative Zeit würde einen Moment vor der gewählten zeitlichen Herkunft beschreiben; in einem Problem, das die Bewegung nach dem Start betrifft, werden die nicht-negativen Zeiten betrachtet.
:::


:::osservazione{titolo="Zeitnullpunkt in einem späteren Intervall"}
Wenn wir Bewegung ab einer Zeit von $t_0$ anderen als Null studieren, verwenden die Formeln die abgelaufene Zeit $t-t_0$. Die Anfangsgeschwindigkeit $v_0$ und die Ausgangsposition $x_0$ beziehen sich beide auf die Startzeit:
$$
v=v_0+a(t-t_0),
\qquad
x=x_0+v_0(t-t_0)+\frac{1}{2}a(t-t_0)^2.
$$
Wenn zum Beispiel die Beschleunigung beginnt, wenn die Uhr $5\,\mathrm{s}$ markiert, sind in der Sekunde $8\,\mathrm{s}$ drei Sekunden mit dem beschleunigten Motorrad vergangen. Acht Sekunden würden einen längeren Zeitraum beschreiben, als wir ihm zugewiesen haben. Die Wahl, die Uhr am Anfang des Abschnitts auf Null zu setzen, erlaubt es, $t$ direkt anstelle von $t-t_0$ zu schreiben; beide Beschreibungen geben die gleichen Ergebnisse, wenn die ursprünglichen Daten der gleichen körperlichen Situation entsprechen.
:::

## Ort bei beschleunigter Bewegung

::::teorema{#legge-oraria titolo="Ort-Zeit-Gesetz bei konstanter Beschleunigung"}
Wenn zum Moment $t=0$ ein Objekt die Position $x_0$ und die Geschwindigkeit $v_0$ hat und seine Beschleunigung $a$ konstant ist, dann ist seine Position zum Moment $t$
$$
x=x_0+v_0t+\frac{1}{2}at^2.
$$
Der Unterschied $x-x_0$ ist die Verschiebung. Der Begriff $v_0t$ beschreibt die Verschiebung, die die Anfangsgeschwindigkeit beibehalten würde; der Begriff $\dfrac{1}{2}at^2$ berücksichtigt die Veränderung.

:::dimostrazione
Wir verwenden die Durchschnittsgeschwindigkeit über ein Intervall, in dem die Geschwindigkeit linear variiert. In diesem Fall ist die mittlere Geschwindigkeit das arithmetische Mittel der Anfangs- und Endwerte,
$$
v_m=\frac{v_0+v}{2}.
$$
Das folgt, weil auf dem Geschwindigkeits-Zeit-Diagramm die Verschiebung der gezeichneten Fläche des Trapezes zwischen der Geraden und der Zeitachse ist. Die Vervielfachung des Mittels der beiden Höhen durch die Basis ergibt die Fläche. $v=v_0+at$ ersetzen
$$
\begin{aligned}
x-x_0 &= v_m t \\[6pt]
&=\frac{v_0+v_0+at}{2}\,t \\[6pt]
&=v_0t+\frac{1}{2}at^2.
\end{aligned}
$$
Wenn die Geschwindigkeitsänderung Zeichen, fügen wir die Bereiche über der Achse und subtrahieren Sie diejenigen unter ihr, so dass die gleiche Verschiebungsgleichung noch hält.
:::
::::

:::esempio{titolo="Ein anfangs bereits bewegter Wagen"}
Ein Wagen ist zunächst bei $x_0=1\,\mathrm{m}$, mit Geschwindigkeit $v_0=2\,\mathrm{m/s}$ und konstanter Beschleunigung $a=2\,\mathrm{m/s^2}$. Nach $3\,\mathrm{s}$ ist seine Position
$$
\begin{aligned}
x&=1\,\mathrm{m}+2\,\mathrm{m/s}\cdot3\,\mathrm{s}
+\frac{1}{2}\cdot2\,\mathrm{m/s^2}\cdot(3\,\mathrm{s})^2\\[6pt]
&=1\,\mathrm{m}+6\,\mathrm{m}+9\,\mathrm{m}\\[6pt]
&=16\,\mathrm{m}.
\end{aligned}
$$
Der Hubraum ist $16-1=15\,\mathrm{m}$. Die endgültige Position und Verschiebung unterscheiden sich, weil der Ausgangspunkt des Objekts vom Ursprung entfernt ist.

::grafico{f="1+2*x+x^2+0*sqrt(x*(3-x))" punti="0,1,pieno;1,4,pieno;2,9,pieno;3,16,pieno" xmin=-1 xmax=4 ymin=-1 ymax=18 nomi="t,x" legenda="x=1+2t+t^2" titolo="Ort in Metern und Zeit in Sekunden. In den Einsekundenintervallen betragen die Ortsänderungen $3$, $5$ und $7\,\mathrm{m}$"}
:::

## Geschwindigkeit und Verschiebung ohne Zeitangabe

::::teorema{#velocita-spostamento titolo="Beziehung zwischen den beiden Geschwindigkeiten und der Verschiebung"}
Für Bewegung mit konstanter Beschleunigung können wir die Anfangs- und Endgeschwindigkeiten auch dann mit der Verschiebung in Beziehung setzen, wenn die Zeit unbekannt ist. Die Beziehung ist
$$
v^2-v_0^2=2a\Delta x.
$$
Hier bezeichnet $\Delta x=x-x_0$ die Verschiebung entlang der gewählten Achse. Geschwindigkeit und Beschleunigung behalten ihre Zeichen relativ zu dieser Achse. Diese Beziehung ist nützlich, wenn beispielsweise der für die Bremsung verfügbare Abstand bekannt ist und wir die erforderliche Beschleunigung finden wollen, um zu stoppen.

:::dimostrazione
Die Verschiebung in Form des arithmetischen Mittels der Geschwindigkeiten ausdrücken, was gilt, weil die Beschleunigung konstant ist. Dann multiplizieren Sie mit $2a$ und verwenden Sie $at=v-v_0$, um:
$$
\begin{aligned}
\Delta x&=\frac{v_0+v}{2}\,t,\\[6pt]
2a\Delta x&=(v_0+v)at,\\[6pt]
&=(v_0+v)(v-v_0),\\[6pt]
&=v^2-v_0^2.
\end{aligned}
$$
Wenn das letzte Produkt in vier Terme erweitert wird, stornieren die beiden Querbegriffe $v_0v$ und $-vv_0$. Das bleibt das Quadrat der letzten Geschwindigkeit minus das Quadrat der Anfangsgeschwindigkeit.
:::
::::

:::esempio{titolo="Erforderliche Beschleunigung zum Anhalten auf einer vorgegebenen Strecke"}
Ein Wagen, der bei $8\,\mathrm{m/s}$ fährt, ruht nach $16\,\mathrm{m}$ mit konstanter Beschleunigung. Wir nehmen die Bewegungsrichtung als positiv, so dass die Verschiebung positiv ist und die Endgeschwindigkeit Null ist. Man erhält
$$
\begin{aligned}
a&=\frac{v^2-v_0^2}{2\Delta x}\\[6pt]
&=\frac{0-(8\,\mathrm{m/s})^2}{2\cdot16\,\mathrm{m}}\\[6pt]
&=-2\,\mathrm{m/s^2}.
\end{aligned}
$$
Das negative Vorzeichen steht im Einklang mit der Bremse. Nach dem Gesetz der Geschwindigkeit ist die Abschaltzeit $4\,\mathrm{s}$; die durchschnittliche Geschwindigkeit ist $4\,\mathrm{m/s}$, so dass das Produkt die $16\,\mathrm{m}$ zugewiesenen zurückgibt.
:::

:::osservazione{titolo="Vorzeichen nach dem Ziehen der Quadratwurzel"}
Wenn man aus dem Bericht $v^2$ ergibt, gibt die Quadratwurzel das Formular. Die Bewegungsrichtung bestimmt dann das Vorzeichen der Komponente $v$. Zum Beispiel, bei einem Stopp-Fall von $5\,\mathrm{m}$ mit $g=10\,\mathrm{m/s^2}$ das Endgeschwindigkeit der Betrag ist $10\,\mathrm{m/s}$. Mit einer positiven Achse nach unten wird $v=10\,\mathrm{m/s}$ geschrieben, mit einer positiven Achse nach oben wird $v=-10\,\mathrm{m/s}$. In beiden Beschreibungen bewegt sich der Körper auf die gleiche Weise. Sie ändern die Vorzeichen der Komponenten, weil sie die Richtung der gewählten Achse verändern.
:::

## Verschiebung aus dem Geschwindigkeit-Zeit-Diagramm

:::osservazione{#area-grafico titolo="Fläche mit Vorzeichen und Verschiebung"}
Auf einem Geschwindigkeits-Zeit-Graph hat ein Rechteck mit Basis $\Delta t$ und Höhe $v$ eine Fläche $v\Delta t$. Das Produkt hat Einheiten von $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$, so dass die Fläche eine Verschiebung darstellt. Für konstante Geschwindigkeit gibt das Rechteck genau $\Delta x=v\Delta t$ an.

Wenn die Geschwindigkeit linear von Null steigt, ist die Region ein Dreieck. Die Fläche ist halb so groß wie die Basis. Ein Objekt, dessen Geschwindigkeit gleichmäßig von $0$ auf $6\,\mathrm{m/s}$ in $3\,\mathrm{s}$ steigt, hat Verschiebung
$$
\Delta x=\frac{3\,\mathrm{s}\cdot6\,\mathrm{m/s}}{2}=9\,\mathrm{m}.
$$
Regionen über der Zeitachse tragen positiv bei, und die Regionen unter ihnen tragen negativ bei. Um die zurückgelegte Strecke zu finden, fügen wir die Größen der Bereiche für alle Segmente hinzu. Dies unterscheidet Verschiebung von der Länge des Pfades, wenn das Objekt zurückverdoppelt.

::grafico{f="2*x+0*sqrt(x*(3-x))" area="2*x;0;0;3" punti="0,0,pieno;3,6,pieno" segmenti="3,0,3,6" xmin=-1 xmax=4 ymin=-1 ymax=8 nomi="t,v" legenda="v=2t" titolo="Die Dreiecksfläche bei Zeit in Sekunden und Geschwindigkeit in $\mathrm{m/s}$ entspricht der Ortsänderung von $9\,\mathrm{m}$"}
:::

## Bremsen und Anhalten

:::teorema{#frenata titolo="Bremszeit und Bremsweg"}
Betrachten Sie ein Objekt, das sich zunächst in die positive Richtung mit Geschwindigkeit $v_0>0$ bewegt und mit konstanter Beschleunigung $a<0$ verlangsamt. Seine Geschwindigkeit ist Null, wenn sie aufhört, also
$$
0=v_0+at_{\mathrm{arresto}},
\qquad
 t_{\mathrm{arresto}}=-\frac{v_0}{a}.
$$
Während der Bremsung beträgt die mittlere Geschwindigkeit $\dfrac{v_0}{2}$, so dass der Bremsweg
$$
s_{\mathrm{frenata}}=\frac{v_0}{2}\,t_{\mathrm{arresto}}
=-\frac{v_0^2}{2a}.
$$
Beide Ergebnisse sind positiv, weil $a$ negativ ist. Mit $v_0=12\,\mathrm{m/s}$ und $a=-3\,\mathrm{m/s^2}$ erhalten $t_{\mathrm{arresto}}=4\,\mathrm{s}$ und $s_{\mathrm{frenata}}=24\,\mathrm{m}$. Diese Relationen beschreiben das Bremsen *bis zum Moment, an dem das Objekt stoppt*.
:::

:::attenzione{titolo="Gültigkeitsintervall des Gesetzes"}
Die Verlängerung der Formel $v=12-3t$, mit Geschwindigkeit in $\mathrm{m/s}$ und Zeit in Sekunden, auf $t=5\,\mathrm{s}$ ergibt $v=-3\,\mathrm{m/s}$. Dieser Wert beschreibt die Rückwärtsbewegung, während ein Fahrzeug nach dem Bremsen in Ruhe bleiben kann. In diesem Fall gilt die Bremsgleichung nur bis $4\,\mathrm{s}$, und die Geschwindigkeit ist zu allen späteren Zeiten gleich Null. Die Bewegungsgleichungen gelten über das Intervall, in dem die gegebenen Annahmen enthalten.
:::

## Freier Fall aus der Ruhe

:::teorema{#caduta-libera titolo="Freier Fall nahe der Erdoberfläche"}
Ein Objekt ist in **freier Fall**, wenn die Schwerkraft die einzige Kraft ist, die darauf wirkt. Wenn die Höhe im Vergleich zur Größe der Erde gering ist und der Luftwiderstand vernachlässigbar ist, ist die Beschleunigung konstant, vertikal und nach unten gerichtet. Der Betrag beträgt etwa $g=9{,}81\,\mathrm{m/s^2}$.

Nehmen Sie die Achse nach unten zeigen, mit seinem Ursprung an der Freisetzungspunkt. Wenn das Objekt von der Ruhe beginnt, dann nach einer Zeit $t$ seine Geschwindigkeit und die Entfernung, die es gefallen ist, sind
$$
v=gt,
\qquad
h=\frac{1}{2}gt^2.
$$
Die Messe erscheint nicht in diesen Beziehungen. Zwei Objekte, die gleichzeitig aus derselben Höhe freigesetzt werden, fallen auf dieselbe Weise, wenn der Luftwiderstand für beide vernachlässigbar ist. Eine Feder, die durch die Luft fällt, benötigt ein Modell, das auch Luftwiderstand ausmacht.
:::

:::esempio{titolo="Fallzeit aus einer vorgegebenen Höhe"}
Ab $h=\dfrac{1}{2}gt^2$, multiplizieren mit $2$ und dividieren mit $g$ ergibt $t^2=\dfrac{2h}{g}$. Die Zeit ist nicht negativ, also
$$
t=\sqrt{\frac{2h}{g}}.
$$
Die Quadratwurzel einer nichtnegativen Zahl ist die nichtnegative Zahl, die die ursprüngliche Zahl beim Quadrat ergibt. Für $h=20\,\mathrm{m}$, mit $g=10\,\mathrm{m/s^2}$ gibt $4\,\mathrm{s^2}$ für das Quadrat der Zeit, so $t=2\,\mathrm{s}$. Die Geschwindigkeit kurz vor dem Erreichen des Objekts ist $v=10\cdot2=20\,\mathrm{m/s}$ nach unten. Das Modell endet beim ersten Kontakt mit dem Boden.
:::

## Senkrechter Wurf nach oben

:::teorema{#lancio-verticale titolo="Aufstieg und Abstieg mit derselben Achse"}
Nehmen Sie die vertikale Achse positiv nach oben, mit seinem Ursprung am Startpunkt. Ist der Luftwiderstand vernachlässigbar, hat ein Objekt, das mit der Anfangsgeschwindigkeit $v_0>0$ nach oben gestartet wird, während seines gesamten Fluges eine Beschleunigung von $a=-g$. Seine Gleichungen der Bewegung sind
$$
v=v_0-gt,
\qquad
 y=v_0t-\frac{1}{2}gt^2.
$$
Während des Aufstiegs ist die Geschwindigkeit positiv und sinkt. Es ist am höchsten Punkt und negativ während der Abfahrt. Die Beschleunigung bleibt $-g$, auch an der höchsten Stelle, weil die Schwerkraft weiter wirkt.

Mit dem Einstellungspunkt $v=0$ ist die Zeit gekommen, den höchsten Punkt, $t_s=\dfrac{v_0}{g}$ zu erreichen. Die Substitution dieser Zeit in die Positionsgleichung ergibt die maximale Höhe über dem Startpunkt, $h_{\max}=\dfrac{v_0^2}{2g}$. Das Objekt kehrt bei $t_r=\dfrac{2v_0}{g}$ auf seine Starthöhe zurück, sofern es diese Höhe erreichen kann, ohne auf ein Hindernis zu stoßen.
:::

:::esempio{titolo="Ein Wurf mit zehn Metern pro Sekunde Anfangsgeschwindigkeit"}
Mit $g=10\,\mathrm{m/s^2}$ und $v_0=10\,\mathrm{m/s}$ ergibt sich eine Aufstiegszeit von $1\,\mathrm{s}$ und eine maximale Höhe von $5\,\mathrm{m}$. Nach $2\,\mathrm{s}$ kehrt das Objekt mit der Geschwindigkeit $-10\,\mathrm{m/s}$ in seine Anfangshöhe zurück. Während dieses Intervalls ist die Gesamtverschiebung Null, während die zurückgelegte Entfernung $5+5=10\,\mathrm{m}$ beträgt.

::grafico{f="10*x-5*x^2+0*sqrt(x*(2-x))" punti="0,0,pieno;1,5,pieno;2,0,pieno" xmin=-1 xmax=3 ymin=-1 ymax=7 nomi="t,y" legenda="y=10t-5t^2" titolo="Höhe in Metern und Zeit in Sekunden. Der Körper erreicht $5\,\mathrm{m}$ zum Zeitpunkt $1\,\mathrm{s}$ und kehrt bei $2\,\mathrm{s}$ zur Ausgangshöhe zurück"}
:::
