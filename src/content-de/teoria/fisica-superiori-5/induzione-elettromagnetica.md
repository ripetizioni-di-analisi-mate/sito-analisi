---
titolo: "Elektromagnetische Induktion"
sommario: "Wie Änderungen des magnetischen Flusses eine Spannung und einen Strom induzieren. Wir berechnen mittlere und momentane Induktionsspannungen mit dem Faradayschen Induktionsgesetz und bestimmen die Stromrichtung mit der Lenzschen Regel. Weitere Themen sind die Spannung am bewegten Leiterstab und seine Energiebilanz, Wirbelströme und induzierte elektrische Felder."
---

## Faradays Versuche

:::osservazione{#esperienza-magnete-bobina titolo="Magnet- und Spule"}
Eine Spule mit vielen Windungen ist an ein Galvanometer angeschlossen. Dieses Messgerät weist sehr schwache Ströme nach und zeigt ihre Richtung an. Der Stromkreis enthält keine Spannungsquelle. Faraday machte die folgenden Beobachtungen.

- Wenn ein Stabmagnet sich der Spule nähert, lenkt die Galvanometernadel ab, so dass ein Strom in den Kreis fließt.
- Wenn der Magnet in Ruhe ist, sogar innerhalb der Spule, ist der Strom gleich Null.
- Wenn sich der Magnet weg bewegt, fließt der Strom in die entgegengesetzte Richtung.
- Je schneller sich der Magnet bewegt, desto stärker wird der Strom.

Dasselbe passiert, wenn der Magnet in Ruhe bleibt und sich die Spule bewegt. So bestimmt die *relative* Bewegung des Magneten und der Spule, ob sich das Feld an der Spule mit der Zeit ändert.

::grafico{assi=0 uguale=1 poligoni="0.4,-0.35 1.6,-0.35 1.6,0.35 0.4,0.35;1.6,-0.35 2.8,-0.35 2.8,0.35 1.6,0.35" linee="4.140,0.000 4.137,0.195 4.129,0.383 4.116,0.556 4.099,0.707 4.078,0.831 4.054,0.924 4.027,0.981 4.000,1.000 3.973,0.981 3.946,0.924 3.922,0.831 3.901,0.707 3.884,0.556 3.871,0.383 3.863,0.195 3.860,0.000 3.863,-0.195 3.871,-0.383 3.884,-0.556 3.901,-0.707 3.922,-0.831 3.946,-0.924 3.973,-0.981 4.000,-1.000 4.027,-0.981 4.054,-0.924 4.078,-0.831 4.099,-0.707 4.116,-0.556 4.129,-0.383 4.137,-0.195 4.140,-0.000;4.440,0.000 4.437,0.195 4.429,0.383 4.416,0.556 4.399,0.707 4.378,0.831 4.354,0.924 4.327,0.981 4.300,1.000 4.273,0.981 4.246,0.924 4.222,0.831 4.201,0.707 4.184,0.556 4.171,0.383 4.163,0.195 4.160,0.000 4.163,-0.195 4.171,-0.383 4.184,-0.556 4.201,-0.707 4.222,-0.831 4.246,-0.924 4.273,-0.981 4.300,-1.000 4.327,-0.981 4.354,-0.924 4.378,-0.831 4.399,-0.707 4.416,-0.556 4.429,-0.383 4.437,-0.195 4.440,-0.000;4.740,0.000 4.737,0.195 4.729,0.383 4.716,0.556 4.699,0.707 4.678,0.831 4.654,0.924 4.627,0.981 4.600,1.000 4.573,0.981 4.546,0.924 4.522,0.831 4.501,0.707 4.484,0.556 4.471,0.383 4.463,0.195 4.460,0.000 4.463,-0.195 4.471,-0.383 4.484,-0.556 4.501,-0.707 4.522,-0.831 4.546,-0.924 4.573,-0.981 4.600,-1.000 4.627,-0.981 4.654,-0.924 4.678,-0.831 4.699,-0.707 4.716,-0.556 4.729,-0.383 4.737,-0.195 4.740,-0.000;5.040,0.000 5.037,0.195 5.029,0.383 5.016,0.556 4.999,0.707 4.978,0.831 4.954,0.924 4.927,0.981 4.900,1.000 4.873,0.981 4.846,0.924 4.822,0.831 4.801,0.707 4.784,0.556 4.771,0.383 4.763,0.195 4.760,0.000 4.763,-0.195 4.771,-0.383 4.784,-0.556 4.801,-0.707 4.822,-0.831 4.846,-0.924 4.873,-0.981 4.900,-1.000 4.927,-0.981 4.954,-0.924 4.978,-0.831 4.999,-0.707 5.016,-0.556 5.029,-0.383 5.037,-0.195 5.040,-0.000;4.000,-1.000 4.000,-2.200 4.100,-2.200;4.800,-2.200 4.900,-2.200 4.900,-1.000;4.800,-2.200 4.793,-2.132 4.773,-2.066 4.741,-2.006 4.697,-1.953 4.644,-1.909 4.584,-1.877 4.518,-1.857 4.450,-1.850 4.382,-1.857 4.316,-1.877 4.256,-1.909 4.203,-1.953 4.159,-2.006 4.127,-2.066 4.107,-2.132 4.100,-2.200 4.107,-2.268 4.127,-2.334 4.159,-2.394 4.203,-2.447 4.256,-2.491 4.316,-2.523 4.382,-2.543 4.450,-2.550 4.518,-2.543 4.584,-2.523 4.644,-2.491 4.697,-2.447 4.741,-2.394 4.773,-2.334 4.793,-2.268 4.800,-2.200" vettori="1.6,0.8,3.0,0.8,v;4.45,-2.2,4.65,-2.0" etichette="0.85,-0.12,S;2.05,-0.12,N;4.33,-2.95,G;4.2,1.35,bobina" xmin=0 xmax=5.6 ymin=-3.2 ymax=1.7 titolo="Der Magnet nähert sich der Spule mit der Geschwindigkeit $\vec{v}$. Solange er sich bewegt, zeigt das angeschlossene Galvanometer $G$ einen Strom an"}

:::

:::osservazione{#esperienza-due-circuiti titolo="Zwei miteinander verbundene Stromkreise"}
Faraday umwickelte zwei Rollen auf dem gleichen Eisenring. Der erste, sogenannte **Primärkreis**, war über einen Schalter mit einem Stapel verbunden; der zweite, der sogenannte **Sekundärkreis**, war nur mit einem Galvanometer verbunden. Die beiden Stromkreise haben keinen elektrischen Kontakt.

- Wenn der Schalter schließt, registriert das Galvanometer im Sekundärkreis einen kurzen Strom, der dann auf Null fällt.
- Solange ein konstanter Strom im Primärkreis fließt, ist der Strom im Sekundärkreis gleich Null.
- Wenn der Schalter sich öffnet, registriert das Galvanometer erneut einen kurzen Strom, diesmal in entgegengesetzter Richtung.

Der Strom im Primärkreis erzeugt ein Magnetfeld, das auch durch den Sekundärkreis hindurchgeht. Ein Strom fließt nur in der Sekundärschaltung, während sich der Primärstrom und damit sein Feld verändert. So wird in einem Stromkreis ein Strom erzeugt, wenn sich das Magnetfeld, das durch ihn fließt, ändert, ob sich ein Magnet bewegt oder ein naher Strom.
:::

:::definizione{#corrente-indotta titolo="Induktionsstrom und induzierter Strom"}
Das Phänomen, das Faraday beobachtete, heißt **elektromagnetische Induktion**. Der Strom, der ohne Generator in den Stromkreis fließt, wird **induzierter Strom** genannt, und die elektrische Kraft, die die Energie erzeugt, wird **induzierte elektrische Kraft** (z. B. induzierter Strom) genannt, die mit $\mathcal{E}$ angegeben ist. Wenn der Stromkreis insgesamt Widerstand $R$ hat, ist der induzierte Strom für das erste Gesetz von Ohm
$$
i = \frac{\mathcal{E}}{R} .
$$
Wenn die Schaltung geöffnet ist, ist der Strom gleich Null, aber die mögliche Differenz, die über den Spalt gemessen wird, entspricht dem induzierten EMK. Ein $0{,}60\,\mathrm{V}$-induziertes EMK in einem Widerstandskreis $3{,}0\,\mathrm{\Omega}$ erzeugt beispielsweise einen Strom von $\dfrac{0{,}60}{3{,}0}\,\mathrm{A} = 0{,}20\,\mathrm{A}$.
:::

## Verketteter magnetischer Fluss

:::richiamo{titolo="Magnetfeldstrom über eine flache Oberfläche"}
Wenn sich eine flache Fläche von $S$ in einem einheitlichen magnetischen Feld $\vec{B}$ befindet und $\theta$ der Winkel zwischen $\vec{B}$ und dem normalen Vers $\hat{n}$ zur Oberfläche ist, beträgt der magnetische Feldstrom $\Phi(\vec{B}) = B S \cos\theta$. Es wird in Weber, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$ gemessen. Es wird auf das Thema der Quellen des Magnetfeldes verwiesen.
:::

:::definizione{#flusso-concatenato titolo="Verketteter Fluss einer Leiterschleife und einer Spule"}
Der **Flow mit einem Leiterschleife verbunden** ist der magnetische Feldstrom durch die Oberfläche, die die Splinte als Kontur hat; es wird mit $\Phi_B$ angezeigt. Für eine flache Luft von Fläche $S$ in einem homogenen Feld gilt
$$
\Phi_B = B S \cos\theta .
$$
Eine **Bobine** besteht aus $N$ gleichen Spiren, die durch das gleiche Feld kreuzt. Die Flussverkettung der Spule ist die Summe der Flusse durch die einzelnen Drehungen, also $N$ mal der Fluss durch eine Drehung:
$$
\Phi_B = N B S \cos\theta .
$$
Die induzierte Spannung hängt von der Flussverkettung ab. Für eine quadratische Seite Leiterschleife $10\,\mathrm{cm}$ in einem Feld von $0{,}40\,\mathrm{T}$, mit $\theta = 60^\circ$, hat es $\Phi_B = 0{,}40 \cdot 0{,}010 \cdot \cos 60^\circ\,\mathrm{Wb} = 2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Eine Spule mit $250$ Kreissprünge im Radius $2{,}0\,\mathrm{cm}$, senkrecht zu einem Feld von $0{,}12\,\mathrm{T}$, hat stattdessen $\theta = 0^\circ$ und
$$
\Phi_B = 250 \cdot 0{,}12 \cdot \pi \cdot 0{,}020^2\,\mathrm{Wb} \approx 3{,}8 \cdot 10^{-2}\,\mathrm{Wb} .
$$

::grafico{assi=0 uguale=1 unicolore=1 poligoni="1.849,2.207 4.101,0.907 4.151,0.993 1.899,2.293" vettori="-0.4,0.4,1.2,0.4;-0.4,1.4,1.2,1.4,B;-0.4,2.4,1.2,2.4;-0.4,3.4,1.2,3.4;3.0,1.6,3.7,2.812,n̂" segmenti="3.0,1.6,4.6,1.6" punti="3.0,1.6,pieno" etichette="3.75,1.75,θ;1.55,2.6,spira" xmin=-0.7 xmax=5 ymin=0 ymax=3.8 titolo="Leiterschleife von der Seite in einem homogenen Feld $\vec{B}$. Die Flussverkettung beträgt $B S \cos\theta$, wobei $\theta$ der Winkel zwischen $\vec{B}$ und der Normalen $\hat{n}$ ist. In der Abbildung gilt $\theta = 60^\circ$"}

:::

:::attenzione{#angolo-normale}
Der Winkel $\theta$ der Formel ist der Winkel zwischen dem Feld und dem *normal* am Luftweg, nicht der Winkel zwischen dem Feld und der Ebene des Luftspirums. Eine Leiterschleife mit einer Neigung von $30^\circ$ gegenüber einem $0{,}50\,\mathrm{T}$-Feld hat die normale Neigung von $60^\circ$ gegenüber dem Feld. Mit dem Bereich $0{,}020\,\mathrm{m^2}$ ist der Fluss daher $0{,}50 \cdot 0{,}020 \cdot \cos 60^\circ\,\mathrm{Wb} = 5{,}0 \cdot 10^{-3}\,\mathrm{Wb}$; mit dem Fehler $\cos 30^\circ$ würde $8{,}7 \cdot 10^{-3}\,\mathrm{Wb}$ erreicht.
:::

:::osservazione{#modi-variare-flusso titolo="Möglichkeiten, den Fluss zu verändern"}
In der Formel $\Phi_B = N B S \cos\theta$ erscheinen drei Größen, die sich im Laufe der Zeit verändern können, und jede entspricht einer Art und Weise, wie ein Strom induziert wird.

- Die Feldstärke $B$ ändert sich, wenn sich ein Magnet näher oder weiter weg bewegt, oder wenn sich der Strom in einem nahen Kreis ändert.
- Der Stromkreisbereich $S$ ändert sich, wenn sich eine Seite des Stromkreises bewegt, wie wenn ein Stab zwei Schienen entlang gleitet.
- Der Winkel $\theta$ ändert sich, wenn sich die Schleife im Feld dreht, wie im im Kapitel über Wechselstrom untersuchten Lichtmaschine.

Jedes der Experimente Faradays fällt in eine dieser Kategorien, und Faradays Gesetz beschreibt sie alle mit einer einzigen Formel.
:::

## Faraday-Neumann-Gesetz

:::teorema{#legge-faraday-neumann titolo="Faraday-Neumann-Gesetz"}
Es ist ein experimentelles Gesetz. Wenn der mit einem Stromkreis verkettete Stromfluss von $\Delta\Phi_B$ im Zeitintervall $\Delta t$, im Stromkreis wird ein induziertes F.E.m. erzeugt, dessen Mittelwert
$$
\mathcal{E}_m = -\frac{\Delta\Phi_B}{\Delta t} .
$$
Die EMK hängt nur von der *rate* ab, bei der sich der Fluss ändert, so dass ein großer, konstanter Fluss NullEMK ergibt. Lenz' Gesetz erklärt das Minuszeichen. Faradays Gesetz kann verwendet werden, um das EMK zu berechnen, wenn der Fluss bekannt ist. Zum Beispiel ist eine Spule von $100$ Fläche $40\,\mathrm{cm^2}$ Spirie senkrecht zu einem Feld, das von $0{,}10\,\mathrm{T}$ zu $0{,}50\,\mathrm{T}$ in $0{,}20\,\mathrm{s}$ wächst. Die Veränderung der Flussverflechtung ist
$$
\Delta\Phi_B = 100 \cdot 40 \cdot 10^{-4} \cdot (0{,}50 - 0{,}10)\,\mathrm{Wb} = 0{,}16\,\mathrm{Wb} ,
$$
Also hat der Durchschnitt $\dfrac{0{,}16}{0{,}20}\,\mathrm{V} = 0{,}80\,\mathrm{V}$. Wenn die Spule auf einem Gesamtwiderstand von $4{,}0\,\mathrm{\Omega}$ geschlossen ist, beträgt der durchschnittliche induzierte Strom $0{,}20\,\mathrm{A}$.
:::

:::definizione{#fem-istantanea titolo="Momentane Induktionsspannung"}
Um das EMK bei einem Moment $t$ zu finden, lassen Sie das Intervall $\Delta t$ Null nähern. Die Grenze des Verhältnisses $\dfrac{\Delta\Phi_B}{\Delta t}$ zu $\Delta t \to 0$ ist die Ableitung des Stroms im Vergleich zur Zeit, wie im Thema Mathe-Abfälle 5.Jahr gezeigt. Die **momentane EMK** beträgt daher
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} .
$$
Wenn der Strom gleichmäßig variiert, d. h. zu gleichen Zeiten wächst oder abnimmt, ist der momentane EMK konstant und entspricht dem Durchschnitt. Wenn beispielsweise der mit einer Leiterschleife verkettete Strom $\Phi_B(t) = 2{,}0 \cdot 10^{-3}\,t^2$ beträgt, mit $\Phi_B$ im Weber und $t$ in Sekunden, dann ist der abgeleitete Strom $4{,}0 \cdot 10^{-3}\,t$, also
$$
\mathcal{E}(t) = -4{,}0 \cdot 10^{-3}\,t ,
\qquad
\mathcal{E}(3{,}0\,\mathrm{s}) = -1{,}2 \cdot 10^{-2}\,\mathrm{V} = -12\,\mathrm{mV} .
$$
Im gleichen Beispiel ist der mittlere EMK zwischen $0$ und $3{,}0\,\mathrm{s}$ $-\dfrac{18 \cdot 10^{-3}\,\mathrm{Wb}}{3{,}0\,\mathrm{s}} = -6{,}0\,\mathrm{mV}$, anders als der momentane Wert, da der Durchfluss nicht gleichmäßig variiert.

::grafico{f="(x>=0?1:NaN)*2*x^2;12*x-18;6*x" punti="3,18,pieno" segmenti="3,0,3,18" xmin=-0.5 xmax=4.5 ymin=-4 ymax=36 nomi="t,Φ" legenda="\Phi_B(t) = 2t^2;\text{Tangente in } t = 3;\text{Sekante zwischen } 0 \text{ und } 3" titolo="Fluss $\Phi_B$ in $\mathrm{mWb}$ als Funktion von $t$ in $\mathrm{s}$. Die momentane Induktionsspannung bei $t = 3\,\mathrm{s}$ ist die negative Tangentensteigung $-12\,\mathrm{mV}$. Die mittlere Induktionsspannung zwischen $0$ und $3\,\mathrm{s}$ ist die negative Sekantensteigung $-6\,\mathrm{mV}$"}

:::

:::esempio{#lettura-grafico-flusso titolo="Induktionsspannung aus dem Flussdiagramm"}
Die Flussverkettung einer Schleife steigt gleichmäßig von $0$ auf $12\,\mathrm{mWb}$ zwischen $t = 0$ und $t = 2\,\mathrm{s}$, bleibt bis $t = 3\,\mathrm{s}$ konstant und kehrt dann gleichmäßig auf Null zwischen $t = 3\,\mathrm{s}$ und $t = 4\,\mathrm{s}$ zurück. Jeder Teil des Graphen ist ein gerades Geradensegment, so dass die EMK in jedem Intervall konstant ist und aus dem Mittelwert EMK zu finden ist:
$$
\mathcal{E} =
\begin{cases}
-\dfrac{12\,\mathrm{mWb}}{2\,\mathrm{s}} = -6\,\mathrm{mV} & \text{falls } 0 < t < 2\,\mathrm{s} \\[10pt]
0 & \text{falls } 2\,\mathrm{s} < t < 3\,\mathrm{s} \\[10pt]
-\dfrac{-12\,\mathrm{mWb}}{1\,\mathrm{s}} = 12\,\mathrm{mV} & \text{falls } 3\,\mathrm{s} < t < 4\,\mathrm{s}
\end{cases}
$$
Die EMK ändert Zeichen, wenn der Strom vom Wachstum zum Rückgang wechselt, und seinen Betrag ist im letzten Abschnitt doppelt so groß, weil der Strom in der Mitte der Zeit um die gleiche Menge variiert. Wo der Fluss konstant ist, ist die EMK nichts, obwohl der Fluss $12\,\mathrm{mWb}$ wert ist.

::grafico{f="x<0?NaN:(x<=2?6*x:(x<=3?12:(x<=4?12-12*(x-3):0)))" xmin=-0.5 xmax=5 ymin=-2 ymax=14 nomi="t,Φ" legenda="\Phi_B(t)" titolo="Flussverkettung $\Phi_B$ in $\mathrm{mWb}$ als Funktion der Zeit $t$ in $\mathrm{s}$. Die Induktionsspannung beträgt im ersten Abschnitt $-6\,\mathrm{mV}$, im zweiten $0$ und im dritten $12\,\mathrm{mV}$"}

:::

## Lenzsche Regel

:::teorema{#legge-di-lenz titolo="Lenzsche Regel"}
Es ist ein experimentelles Gesetz. Der induzierte Strom fließt in eine Richtung, so dass das Magnetfeld, das es erzeugt, gegen die **Änderung** im Fluss, der den Strom erzeugt.

Das Lenzer Gesetz gibt die Bedeutung des weniger Zeichens im Faraday-Neumann Gesetz, das mit diesem Zeichen heißt **Faraday-Neumann-Lenz Gesetz**. Es dient dazu, die Richtung des induzierten Stroms in drei Schritten zu finden:

1. Bestimmen Sie, ob die Flussverkettung zunimmt oder abnimmt.
2. Die Richtung des im Stromkreis induzierten Feldes wird abgeleitet, die dem Außenfeld gegenübersteht, wenn der Strom steigt und sich einigt, wenn der Strom abnimmt.
3. Verwenden Sie die rechte Regel, um die Richtung des Stroms zu finden, der dieses Feld erzeugt.

Zum Beispiel liegt eine Schleife in der Ebene der Seite in einem Feld, das von der Seite verweist ($\odot$) und steigt. Der äußere Fluss nimmt zu, so dass das induzierte Feld innerhalb der Schleife in die Seite hinein zeigt ($\otimes$). Mit dem rechten Daumen, der auf die Seite zeigt, locken die Finger im Uhrzeigersinn, so dass der induzierte Strom **im Uhrzeigersinn** fließt.

Das Vorzeichen der EMK ist im Vergleich zu der normalen $\hat{n}$ Wahl, um den Fluss zu berechnen. Ein positiver EMK kreist den Strom in die Richtung, die durch die rechte Handregel ein übereinstimmendes Feld mit $\hat{n}$; ein negatives EMK kreist es in die entgegengesetzte Richtung. Im Beispiel, mit $\hat{n}$ aus dem Weg, der Fluss wächst, so dass die EMK ist negativ und der Strom erzeugt ein Eingabefeld.
:::

:::esempio{#magnete-anello titolo="Ein Magnet, der sich einem Ring nähert"}
Der Nordpol eines Magneten nähert sich einem Leitring entlang seiner Achse. Das Magnetfeld kommt aus dem Nordpol, dann kreuzt es den Ring, indem es sich vom Magneten entfernt, und der Strom wächst, weil der Magnet immer näher kommt. Nach dem Lenzer Gesetz ist das Feld im Ring zum Magneten getrieben. Wenn man den Ring auf der Seite des Magneten anschaut, kommt das induzierte Feld zu dem, der es ansieht, also fließt der Strom durch die rechte Handregel gegen den Uhrzeigersinn. Die Fläche des Ringes, der zum Magneten gerichtet ist, verhält sich dann wie ein Nordpol und lehnt den nahenden Magneten ab.

::grafico{assi=0 uguale=1 poligoni="0.2,-0.3 1.2,-0.3 1.2,0.3 0.2,0.3;1.2,-0.3 2.2,-0.3 2.2,0.3 1.2,0.3" linee="4.110,0.000 4.108,0.250 4.102,0.494 4.093,0.726 4.079,0.940 4.063,1.131 4.044,1.294 4.023,1.426 3.999,1.522 3.975,1.580 3.950,1.600 3.925,1.580 3.901,1.522 3.877,1.426 3.856,1.294 3.837,1.131 3.821,0.940 3.807,0.726 3.798,0.494 3.792,0.250 3.790,0.000 3.792,-0.250 3.798,-0.494 3.807,-0.726 3.821,-0.940 3.837,-1.131 3.856,-1.294 3.877,-1.426 3.901,-1.522 3.925,-1.580 3.950,-1.600 3.975,-1.580 3.999,-1.522 4.023,-1.426 4.044,-1.294 4.063,-1.131 4.079,-0.940 4.093,-0.726 4.102,-0.494 4.108,-0.250 4.110,-0.000" vettori="1.2,0.75,2.4,0.75,v;2.6,0,3.5,0,B;4.6,-0.45,3.4,-0.45,B′" etichette="0.6,-0.1,S;1.6,-0.1,N;3.2,1.5,N;4.45,1.5,S" xmin=0 xmax=5.6 ymin=-2.2 ymax=2.2 titolo="Der Nordpol nähert sich dem Ring. Das Feld $\vec{B}$ des Magneten durchsetzt ihn und der Fluss nimmt zu. Das induzierte Feld $\vec{B}\,'$ zeigt zum Magneten und die ihm zugewandte Ringseite wird zum Nordpol"}

:::

:::osservazione{#lenz-energia titolo="Lenzer Gesetz und Energieerhaltung"}
Das Lenz-Gesetz ist eine Folge der Energieerhaltung. Im Beispiel des Magneten und des Rings lehnt der induzierte Strom den Magneten ab, so dass der Drucker eine positive Arbeit gegen diese Kraft leistet und die Arbeit die elektrische Energie des induzierten Stroms wird, die sich in Wärme im Ring verwandelt. Wenn der induzierte Strom in die entgegengesetzte Richtung fließt, würde der Ring den Magneten anziehen; der Magnet würde sich beschleunigen, die Flussschwankungen würden schneller und der Strom intensiver werden, und kinetische Energie und elektrische Energie würden ohne Arbeit von außen gegen das Prinzip der Energieerhaltung entstehen.
:::

:::attenzione{#lenz-variazione}
Das diktierte Feld widersetzt sich der *Veränderung* Der Durchfluss ist nicht im Außenfeld. Wenn der Strom abnimmt, wird das induzierte Feld mit dem äußeren Feld übereinstimmen. Wenn das Ausgangsfeld des Beispiels der Luft in das Blatt abnimmt, verringert sich der Ausgangsstrom; das in das Innere der Luft geleitete Feld ist dann ausgestoßen, und der Strom fließt gegen den Uhrzeigersinn.
:::

## Induzierter Strom und durch den Stromkreis fließende Ladung

:::teorema{#corrente-indotta-flusso titolo="Induktionsstrom und magnetischer Fluss"}
In einem Stromkreis mit Gesamtwiderstand $R$, dessen Flussverkettung sich ändert, ist der induzierte Strom
$$
i = \frac{\mathcal{E}}{R} = -\frac{1}{R}\,\frac{d\Phi_B}{dt} .
$$
Der Bericht folgt dem ersten Ohm-Gesetz und dem Faraday-Neumann-Lenz-Gesetz; das Magnetfeld, das durch den induzierten Strom erzeugt wird, wird gegenüber dem äußeren Feld als vernachlässigbar angesehen. Der induzierte Strom ist proportional zur Geschwindigkeit, mit der der Strom schwankt, und existiert nur so lange wie der Strom variiert. Wenn eine induzierte EMK von $12\,\mathrm{mV}$ in einer Widerstandsatmung $0{,}040\,\mathrm{\Omega}$ wirkt, beträgt der induzierte Strom $\dfrac{12 \cdot 10^{-3}}{0{,}040}\,\mathrm{A} = 0{,}30\,\mathrm{A}$.
:::

::::teorema{#carica-indotta titolo="Die Last durch den Stromkreis"}
$R$ sei der Gesamtwiderstand einer Schaltung, und $\Delta\Phi_B$ sei die Veränderung in ihrer Flussverkettung während eines Zeitintervalls, in dem sich der Fluss in nur einer Richtung ändert, entweder in der ganzen Richtung zunehmen oder im ganzen Verlauf abnehmen. Der Betrag der Ladung, die während dieses Intervalls durch einen Querschnitt des Stromkreises geht, ist
$$
q = \frac{|\Delta\Phi_B|}{R} .
$$

Die Ladung hängt nur von der Änderung des magnetischen Flusses und nicht von der Zeit ab, die verwendet wird. Eine langsame Veränderung erzeugt einen schwachen Strom für eine lange Zeit, eine schnelle Änderung ein starker Strom für eine kurze Zeit, und das Produkt ist das gleiche. Zum Beispiel ist ein Kreisstrahl mit Radius $4{,}0\,\mathrm{cm}$ und Widerstand $0{,}050\,\mathrm{\Omega}$ senkrecht zu einem Bereich von $0{,}30\,\mathrm{T}$ und wird aus dem Feld extrahiert. Der Fluss wird von $0{,}30 \cdot \pi \cdot 0{,}040^2\,\mathrm{Wb} \approx 1{,}51 \cdot 10^{-3}\,\mathrm{Wb}$ auf Null erhöht, also
$$
q = \frac{1{,}51 \cdot 10^{-3}}{0{,}050}\,\mathrm{C} \approx 3{,}0 \cdot 10^{-2}\,\mathrm{C} ,
$$
unabhängig davon, wie schnell die Schleife entfernt wird. Das Magnetfeld kann somit durch Messung der Ladung bestimmt werden.

:::dimostrazione
Die Idee ist, das Zeitintervall in viele kurze Intervalle zu teilen und die Ladungen, die während jeder einzelnen Schaltung durch den Stromkreis gehen, zusammenzufügen.

Das Intervall in Intervalle von $\Delta t_1$, $\Delta t_2$,... so kurz, dass der Strom während jeder einzelnen Zeit als konstant behandelt werden kann. Während des ersten Intervalls ändert sich der Fluss um $\Delta\Phi_1$, so dass Faradays Gesetz mit Lenz' Zeichenkonvention eine Strömung von $i_1 = -\dfrac{\Delta\Phi_1}{R\,\Delta t_1}$ gibt. Die Ladung, die während dieses Intervalls durch den Stromkreis fließt, ist der Strom multipliziert mit der Zeit:
$$
q_1 = i_1\,\Delta t_1 = -\frac{\Delta\Phi_1}{R\,\Delta t_1} \cdot \Delta t_1 = -\frac{\Delta\Phi_1}{R} .
$$
Das gleiche gilt für jedes Intervall, so dass die Gesamtladung ist
$$
q_1 + q_2 + \ldots = -\frac{\Delta\Phi_1 + \Delta\Phi_2 + \ldots}{R} = -\frac{\Delta\Phi_B}{R} ,
$$
weil die Veränderungen des Flusses über die einzelnen Intervalle bis zur Gesamtänderung $\Delta\Phi_B$ addieren. Der Fluss ändert sich in nur eine Richtung, so dass die Ladungen $q_1$, $q_2$,... alle dasselbe Vorzeichen haben und Ladung immer in die gleiche Richtung fließt. Die Größenordnung der Ladung ist daher $\dfrac{|\Delta\Phi_B|}{R}$.
:::
::::

## Bewegungsinduktion

:::richiamo{titolo="Lorentzkraft"}
Eine Ladung $q$, die sich mit Geschwindigkeit $\vec{v}$ in einem Magnetfeld $\vec{B}$ bewegt, erfährt die Kraft $\vec{F} = q\,\vec{v} \times \vec{B}$ von der Magnitude $|q|\,v B \sin\alpha$, wobei $\alpha$ der Winkel zwischen $\vec{v}$ und $\vec{B}$ ist. Ein gerader Draht der Länge $\ell$, der Strom $I$ trägt, erfährt die Kraft $\vec{F} = I\,\vec{\ell} \times \vec{B}$. Siehe das Thema über das Magnetfeld und die Lorentz-Kraft.
:::

::::teorema{#fem-cinetica titolo="EMK eines bewegte Leiterstäbe"}
Ein leitfähiges Gitter von $\ell$ Länge bewegt sich mit konstanter Geschwindigkeit $\vec{v}$ in einem homogenen Magnetfeld $\vec{B}$ und das Gitter $\vec{v}$ und $\vec{B}$ sind senkrecht zu zwei zu zwei. Dann entsteht zwischen den Enden des Gitters das EMK
$$
\mathcal{E} = B \ell v .
$$
Es wird **EMK kinetische** (oder optional) genannt, weil es auf die Bewegung des Leiters zurückzuführen ist. Wenn das Gitter auf zwei leitfähigen Gleisen fließt, die durch einen Widerstandskörper $R$ geschlossen sind, kreist der Strom $I = \dfrac{B \ell v}{R}$ im Stromkreis. Zum Beispiel hat ein $25\,\mathrm{cm}$ langer Gitter, das sich bei $4{,}0\,\mathrm{m/s}$ in einem $0{,}60\,\mathrm{T}$ Feld bewegt, an den Enden die EMK $0{,}60 \cdot 0{,}25 \cdot 4{,}0\,\mathrm{V} = 0{,}60\,\mathrm{V}$ und mit $R = 1{,}5\,\mathrm{\Omega}$ ist der Strom $0{,}40\,\mathrm{A}$.

::grafico{assi=0 uguale=1 linee="0,2.4 7,2.4;0,0 7,0;0,2.4 0,1.9 0.3,1.8 -0.3,1.6 0.3,1.4 -0.3,1.2 0.3,1.0 -0.3,0.8 0.3,0.6 0,0.5 0,0" poligoni="3.92,-0.3 4.08,-0.3 4.08,2.7 3.92,2.7" vettori="4.2,1.8,5.4,1.8,v;3.8,0.6,2.6,0.6,F;2.8,2.7,1.6,2.7,i;4.25,0.9,4.25,1.5" etichette="-0.8,1.2,R;1.2,1.7,⊗;2.4,1.7,⊗;1.2,0.7,⊗;5.6,0.6,⊗;6.4,1.7,⊗;6.4,0.6,⊗;4.4,1.15,i;4.15,-0.45,ℓ;6.4,2.8,B ⊗" xmin=-1.2 xmax=7.2 ymin=-0.8 ymax=3.2 titolo="Leiterstab auf zwei Schienen im Feld $\vec{B}$ in die Zeichenebene hinein ($\otimes$). Der Stab bewegt sich nach rechts, der induzierte Strom fließt im Stab nach oben und im Kreis gegen den Uhrzeigersinn. Die Magnetkraft $\vec{F}$ auf den Stab zeigt nach links"}

:::dimostrazione
Die EMK kann auf zwei Arten berechnet werden, die beide das gleiche Ergebnis liefern.

*Mit Lorentz' Kraft.* Die Leitungselektronen und die Ionen des Gitters bewegen sich zusammen mit dem Gitter mit $\vec{v}$ Geschwindigkeit. Auf einer $q$-Lade des Gitters wirkt dann die **Lorentz-Kraft** $q\,\vec{v} \times \vec{B}$. Da $\vec{v}$ und $\vec{B}$ sind senkrecht, die Kraft hat den Betrag $q v B$; außerdem ist es senkrecht zu $\vec{v}$ und $\vec{B}$Also ist er auf dem Weg zum Gitter. Die EMK ist die Arbeit, die an einer Stelle geleistet wird, die von einem Ende zum anderen durch das Ende der Ladung verläuft. Die Kraft ist konstant und parallel zu der Verschiebung $\ell$, also ist die Arbeit $W = q v B\,\ell$ und
$$
\mathcal{E} = \frac{W}{q} = \frac{q v B\,\ell}{q} = B \ell v .
$$

*Mit der Änderung des Flusses.* Berücksichtigt wird die Schaltung, die aus Gitter, Gleisen und Widerstandselementen besteht. Sowohl $x$ der Abstand des Gitters vom Widerstandskörper; die Fläche des Stromkreises ist $S = \ell x$, und das Feld ist senkrecht zum Stromkreis, so dass der Strom verbunden ist $\Phi_B = B \ell x$. Im Bereich von $\Delta t$ fließt der Gitterschrank $\Delta x = v\,\Delta t$, und der Fluss variiert von
$$
\Delta\Phi_B = B \ell\,\Delta x = B \ell v\,\Delta t .
$$
Für das **Gesetz von Faraday-Neumann** ist der Betrag der EMK $\dfrac{\Delta\Phi_B}{\Delta t} = B \ell v$ entsprechend der ersten Berechnung.
:::
::::

:::osservazione{#verso-corrente-sbarretta titolo="Strom im Gitter"}
Der Vers des induzierten Stroms ist mit Lorentzs Kraft oder dem Lenzer Gesetz zu finden, und die beiden Methoden sind konsequent. In der Abbildung ist das Feld eindringend und das Gitter bewegt sich nach rechts. Für die rechte Handregel wird das Produkt $\vec{v} \times \vec{B}$ nach oben des Blattes gerichtet, so dass die positiven Ladungen nach oben gedrückt werden und der Strom entlang des Gitters steigt. Das Lenzer Gesetz sagt so: Die Kreisfläche steigt, so dass der Zustrom steigt; das im Kreis induzierte Feld ist ausgestorben, und ein Gegenstrom erzeugt ein eigenes Ausgangsfeld. In beiden Fällen steigt der Strom in das Gitter und kreist gegen den Uhrzeigersinn.
:::

## Bremskraft und Energiebilanz

::::teorema{#forza-frenante titolo="Bremskraft und Energiebilanz"}
Ein Stab der Länge $\ell$ gleitet mit konstanter Geschwindigkeit $v$ entlang zwei Schienen, die durch einen Widerstand $R$ verbunden sind, in einem homogenen Feld $\vec{B}$ senkrecht zur Ebene der Schienen. Die Widerstände von Stangen und Schienen sowie Reibung sind vernachlässigbar. Die Stange erfährt eine magnetische Kraft, die ihrer Geschwindigkeit, der Größe, entgegengesetzt ist
$$
F = \frac{B^2 \ell^2 v}{R} ,
$$
und die von der äußeren Kraft gelieferte Kraft, die die konstante Geschwindigkeit aufrecht erhält, gleich der im Widerstand abgeführten Leistung:
$$
P_{\text{mech}} = F v = R I^2 = P_{\text{diss}} .
$$
Die gesamte Arbeit beim Ziehen des Stabes wird in elektrische Energie umgewandelt und dann durch Joule Heizung im Widerstand erhitzt. Mit den Beispieldaten der kinetischen EMK, $B = 0{,}60\,\mathrm{T}$, $\ell = 0{,}25\,\mathrm{m}$, $v = 4{,}0\,\mathrm{m/s}$ und $R = 1{,}5\,\mathrm{\Omega}$, ist der Strom $I = 0{,}40\,\mathrm{A}$ und
$$
F = I \ell B = 0{,}40 \cdot 0{,}25 \cdot 0{,}60\,\mathrm{N} = 0{,}060\,\mathrm{N} ,
\qquad
F v = 0{,}24\,\mathrm{W} ,
\qquad
R I^2 = 1{,}5 \cdot 0{,}40^2\,\mathrm{W} = 0{,}24\,\mathrm{W} .
$$

:::dimostrazione
Aus dem Ergebnis für die EMK über einen beweglichen Stab, ist die EMK in der Schaltung $B \ell v$, so dass der Strom ist
$$
I = \frac{B \ell v}{R} .
$$
Die Stange fungiert als Draht der Länge $\ell$ mit einer Stromstärke $I$ senkrecht zu $\vec{B}$, so dass sie die magnetische Kraft $I\,\vec{\ell} \times \vec{B}$ erfährt, deren Stärke
$$
F = I \ell B = \frac{B \ell v}{R} \cdot \ell B = \frac{B^2 \ell^2 v}{R} .
$$
Nach dem Gesetz von Lenz, die Kraft widersetzt sich der Bewegung, die den Fluss erhöht, so zeigt sie entgegen der Geschwindigkeit. Im Diagramm der Stange fließt der Strom nach oben und das Feld zeigt in die Seite, so $\vec{\ell} \times \vec{B}$ Punkte nach links, während die Stange nach rechts bewegt.

Die Geschwindigkeit ist konstant, so dass die äußere Kraft nach Newtons erstem Gesetz die magnetische Kraft balanciert und den Betrag $F$ hat. Seine Die Leistung ist
$$
P_{\text{mech}} = F v = \frac{B^2 \ell^2 v^2}{R} .
$$
Die im Widerstand abgeführte Kraft ist
$$
P_{\text{diss}} = R I^2 = R \cdot \frac{B^2 \ell^2 v^2}{R^2} = \frac{B^2 \ell^2 v^2}{R} ,
$$
Das entspricht $P_{\text{mech}}$.
:::
::::

:::osservazione{#sbarretta-libera titolo="Gitter frei gelassen und Geschwindigkeit begrenzt"}
Wenn die äußere Kraft aufhört zu handeln, bleibt auf dem Gitter nur die Bremskraft, die gegen die Geschwindigkeit ist; das Gitter verlangsamt, und seine kinetische Energie verwandelt sich in Wärme in den Widerstand. Ein Gitter von $50\,\mathrm{g}$, das sich bei $2{,}0\,\mathrm{m/s}$ zerstreut im Widerstandskörper, bis zum Stopp, Energie $\dfrac{1}{2} \cdot 0{,}050 \cdot 2{,}0^2\,\mathrm{J} = 0{,}10\,\mathrm{J}$.

Wenn die Gleise vertikal sind und das Gitter $m$ Masse fällt, ist das Gewicht $mg$ konstant und die Bremskraft wächst mit der Geschwindigkeit. Die Geschwindigkeit wächst, bis die Bremskraft das Gewicht ausgräbt, dann konstant bleibt; diese **Grenzgeschwindigkeit** ergibt sich aus dem Zustand
$$
\frac{B^2 \ell^2 v_{\text{Grenz}}}{R} = m g
\qquad
\Longrightarrow
\qquad
v_{\text{Grenz}} = \frac{m g R}{B^2 \ell^2} .
$$
Mit $m = 10\,\mathrm{g}$, $R = 0{,}50\,\mathrm{\Omega}$, $B = 0{,}50\,\mathrm{T}$ und $\ell = 20\,\mathrm{cm}$ erhalten wir $v_{\text{Grenz}} = \dfrac{0{,}010 \cdot 9{,}81 \cdot 0{,}50}{0{,}50^2 \cdot 0{,}20^2}\,\mathrm{m/s} \approx 4{,}9\,\mathrm{m/s}$. Bei einer Geschwindigkeitsbegrenzung ändert sich die kinetische Energie nicht, so dass die Leistung des Gewichts $m g\,v_{\text{Grenz}} \approx 0{,}48\,\mathrm{W}$ im Widerstandskörper vollständig abgeführt wird.
:::

## Wirbelströme

:::definizione{#correnti-foucault titolo="Wirbelströme"}
Wenn sich ein Metallblock in einem Magnetfeld bewegt oder sich in einem weichen Magnetfeld befindet, variiert der Strom durch alle geschlossenen Strecken innerhalb des Metalls. Im Metall zirkulieren dann geschlossene, sogenannte Induktionsströme, die **Foucault-Fluss** oder parasite Ströme. Nach dem Lenzer Gesetz sind diese Ströme gegen die Ursache, die sie erzeugt, und Joule erhitzt das Metall.

Zur Schätzung der Intensität wird ein Kreispfad mit einem Radius von $3{,}0\,\mathrm{cm}$ in einer Platte betrachtet, der senkrecht zu einem um $2{,}0\,\mathrm{T}$ pro Sekunde wachsenden Feld verläuft, und es wird angenommen, dass dieser Weg $1{,}0 \cdot 10^{-3}\,\mathrm{\Omega}$ Widerstand hat. Die EMK entlang der Strecke ist
$$
\mathcal{E} = \pi \cdot 0{,}030^2 \cdot 2{,}0\,\mathrm{V} \approx 5{,}7 \cdot 10^{-3}\,\mathrm{V} ,
$$
Der Strom ist also etwa $5{,}7\,\mathrm{A}$ und die Energie ist etwa $\dfrac{\left( 5{,}7 \cdot 10^{-3} \right)^2}{1{,}0 \cdot 10^{-3}}\,\mathrm{W} \approx 32\,\mathrm{mW}$. Ein solides Stück Metall hat eine sehr geringe Beständigkeit, so dass auch ein kleiner EMK große Ströme erzeugt.
:::

:::osservazione{#applicazioni-foucault titolo="Magnetbremse und Induktionsplatten"}
Die Foucault-Stürme haben zwei Effekte, die Bremskraft und die Wärme, und jeder hat eine Anwendung.

- In den **magnetischen Bremsen**, die bei Zügen, LKWs und Vergnügungsparks verwendet werden, geht eine mit den Rädern verbundene Metallscheibe oder Platte zwischen den Stangen eines Elektromagneten. Nach Lenz' Gesetz erzeugen die Wirbelströme im Metall eine Kraft, die der Bewegung entgegensteht. Die Kraft ist proportional zur Geschwindigkeit, so dass die Bremse bei hohen Geschwindigkeiten wirksam ist. Das Metall berührt das Elektromagnet nicht, so dass es keine Bremsbeläge zum Ausnutzen gibt.
- In **Induktionskochplatten** erzeugt ein Wechselstrom in einer Spule unter der Kochfläche ein Magnetfeld, das sich tausendmal pro Sekunde verändert. Das Feld durchläuft die Metallbasis der Pfanne, wo Wirbelströme Energie durch Joule Heizung ableiten. Die Pfanne erwärmt sich daher, während die Kochfläche fast kühl bleibt.

In Geräten, bei denen die Foucault-Stromströme eine Energieverschwendung sind, wie z. B. die Kerne der Transformatoren, teilt sich Eisen in dünne Bleche, die sich voneinander unterscheiden, so dass die geschlossenen Bahnen klein und die schwachen Ströme sind.
:::

## Induziertes elektrisches Feld

:::osservazione{#origine-campo-indotto titolo="Was bewegt die Ladungen in einer ruhenden Leiterschleife"}
In einem beweglichen Stab erzeugt die Lorentzkraft die EMK, weil sich die Ladungen mit dem Stab bewegen. In einem *stationären* Schleifengewinde, der durch ein sich veränderndes Magnetfeld gefädelt wird, sind die Ladungen zunächst in Ruhe, und die magnetische Kraft auf einer stationären Ladung ist Null. Doch der induzierte Strom zeigt, dass eine Kraft auf die Ladungen entlang des Drahtes wirkt. Daraus folgt, dass das sich verändernde Magnetfeld ein **elektrisches Feld** erzeugt, das die Ladungen in der Schleife in Bewegung setzt.
:::

:::definizione{#campo-elettrico-indotto titolo="Induziertes elektrisches Feld"}
Ein magnetisches Feld, das sich im Laufe der Zeit ändert, erzeugt im Raum umgeben einen **induzierten elektrischen Feld**. Dieses Feld existiert auch ohne das Atmen; die Luft zeigt seine Anwesenheit mit dem induzierten Strom. Die EMK entlang einer geschlossenen Strecke ist die **Zyluierung** des elektrischen Feldes, d.h. die Summe der Beiträge $\vec{E} \cdot \Delta\vec{\ell}$ entlang der Strecke, geteilt in kurze Abschnitte $\Delta\vec{\ell}$:
$$
\mathcal{E} = \Gamma(\vec{E}) = \sum \vec{E} \cdot \Delta\vec{\ell} .
$$
Das Faraday-Neumann-Lenz-Gesetz wird dann $\Gamma(\vec{E}) = -\dfrac{d\Phi_B}{dt}$ und gilt für jeden geschlossenen Weg, auch ohne Maßstab. Die Leitungen des induzierten elektrischen Feldes sind **geschlossene Geraden**, die sich um die Region drehen, in der das Magnetfeld variiert.

Wenn das Feld symmetrischer ist, wird es leicht berechnet. In einer runden Region ist das Magnetfeld gleichmäßig, senkrecht zum Blatt und variiert schnell $\dfrac{dB}{dt}$. Die Geraden des induzierten elektrischen Feldes sind Umgrenzungen mit dem gleichen Zentrum der Region, und entlang eines Radius von $r$ innerhalb der Region hat das Feld konstante Form und ist tangential. Die Kreisrunde ist daher $E \cdot 2\pi r$ und der Fluss durch den Kreis ist $B\,\pi r^2$. Die Größen, die wir erhalten, werden gleichgestellt
$$
E \cdot 2\pi r = \pi r^2\,\frac{dB}{dt}
\qquad
\Longrightarrow
\qquad
E = \frac{r}{2}\,\frac{dB}{dt} .
$$
Für $r = 5{,}0\,\mathrm{cm}$ und $\dfrac{dB}{dt} = 0{,}20\,\mathrm{T/s}$ Das übertragene Feld gilt $\dfrac{0{,}050}{2} \cdot 0{,}20\,\mathrm{V/m} = 5{,}0 \cdot 10^{-3}\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 unicolore=1 linee="1.000,0.000 0.991,0.131 0.966,0.259 0.924,0.383 0.866,0.500 0.793,0.609 0.707,0.707 0.609,0.793 0.500,0.866 0.383,0.924 0.259,0.966 0.131,0.991 0.000,1.000 -0.131,0.991 -0.259,0.966 -0.383,0.924 -0.500,0.866 -0.609,0.793 -0.707,0.707 -0.793,0.609 -0.866,0.500 -0.924,0.383 -0.966,0.259 -0.991,0.131 -1.000,0.000 -0.991,-0.131 -0.966,-0.259 -0.924,-0.383 -0.866,-0.500 -0.793,-0.609 -0.707,-0.707 -0.609,-0.793 -0.500,-0.866 -0.383,-0.924 -0.259,-0.966 -0.131,-0.991 -0.000,-1.000 0.131,-0.991 0.259,-0.966 0.383,-0.924 0.500,-0.866 0.609,-0.793 0.707,-0.707 0.793,-0.609 0.866,-0.500 0.924,-0.383 0.966,-0.259 0.991,-0.131 1.000,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000;3.000,0.000 2.974,0.392 2.898,0.776 2.772,1.148 2.598,1.500 2.380,1.826 2.121,2.121 1.826,2.380 1.500,2.598 1.148,2.772 0.776,2.898 0.392,2.974 0.000,3.000 -0.392,2.974 -0.776,2.898 -1.148,2.772 -1.500,2.598 -1.826,2.380 -2.121,2.121 -2.380,1.826 -2.598,1.500 -2.772,1.148 -2.898,0.776 -2.974,0.392 -3.000,0.000 -2.974,-0.392 -2.898,-0.776 -2.772,-1.148 -2.598,-1.500 -2.380,-1.826 -2.121,-2.121 -1.826,-2.380 -1.500,-2.598 -1.148,-2.772 -0.776,-2.898 -0.392,-2.974 -0.000,-3.000 0.392,-2.974 0.776,-2.898 1.148,-2.772 1.500,-2.598 1.826,-2.380 2.121,-2.121 2.380,-1.826 2.598,-1.500 2.772,-1.148 2.898,-0.776 2.974,-0.392 3.000,-0.000" vettori="1,-0.25,1,0.35;-1,0.25,-1,-0.35;2,-0.4,2,0.6,E;-2,0.4,-2,-0.6;0,3,-1.4,3;0,-3,1.4,-3" etichette="0.45,1.45,⊗;-0.75,1.45,⊗;0.45,-1.6,⊗;-0.75,-1.6,⊗;1.35,2.35,⊗;-1.65,2.35,⊗;1.35,-2.5,⊗;-1.65,-2.5,⊗;-0.25,-0.1,⊗;3.1,2.5,B ⊗ cresce" xmin=-4 xmax=4.6 ymin=-3.5 ymax=3.5 titolo="Feldlinien des induzierten elektrischen Felds bei zunehmendem Magnetfeld in die Zeichenebene hinein ($\otimes$). Sie verlaufen kreisförmig gegen den Uhrzeigersinn. Die Feldstärke beträgt $E = \dfrac{r}{2}\,\dfrac{dB}{dt}$"}

:::

:::attenzione{#campo-indotto-non-conservativo}
Das induzierte elektrische Feld ist *nicht* konservativ, im Gegensatz zum elektrostatischen Feld, das durch stationäre Ladungen erzeugt wird, deren Durchblutung null ist. In diesem Fall ist die $r = 5{,}0\,\mathrm{cm}$ und $\dfrac{dB}{dt} = 0{,}20\,\mathrm{T/s}$ die Kreisläufe entlang des Umfanges sind
$$
\Gamma(\vec{E}) = \pi \cdot 0{,}050^2 \cdot 0{,}20\,\mathrm{V} \approx 1{,}6 \cdot 10^{-3}\,\mathrm{V} .
$$
Ein Elektron, das eine vollständige Fahrt durchführt, erhält dann die Arbeit $e\,\Gamma(\vec{E}) \approx 2{,}5 \cdot 10^{-22}\,\mathrm{J}$ und bei jeder Fahrt die gleiche Arbeit, auch wenn es an derselben Stelle zurückkommt. Dieses Feld kann nicht allein durch ein elektrisches Potential beschrieben werden. Das induzierte elektrische Feld erscheint in Maxwells Gleichungen, die im Kapitel über Maxwells Gleichungen und elektromagnetische Wellen behandelt werden.
:::
