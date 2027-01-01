---
titolo: "Bewegung von Ladungen in elektrischen und magnetischen Feldern"
sommario: "Bewegung geladener Teilchen in homogenen elektrischen und magnetischen Feldern mit Beschleunigung, parabelförmiger Ablenkung, Kreis- und Schraubenbahnen. Anwendungen sind Geschwindigkeitsfilter, Thomson-Versuch, Massenspektrometer, Zyklotron und Hall-Effekt."
---

## Bewegung in einem homogenen elektrischen Feld

:::richiamo{titolo="Elektrisches Feld zwischen zwei Kondensatorplatten"}
Zwischen zwei ebenen, parallelen Platten mit dem Abstand $d$ und der Potenzialdifferenz $\Delta V$ ist das elektrische Feld homogen. Es steht senkrecht auf den Platten, zeigt von der positiven zur negativen Platte und hat den Betrag $E = \dfrac{\Delta V}{d}$. Auf eine Ladung $q$ im Feld wirkt die Kraft $\vec{F} = q\,\vec{E}$. Bewegt sich die Ladung von einer Platte zur anderen, verrichtet das Feld an ihr die Arbeit $W = q\,\Delta V$. Die Arbeit bezeichnen wir mit $W$.
:::

:::richiamo{titolo="Arbeitssatz"}
Die Gesamtarbeit der Kräfte, die auf ein Objekt der Masse $m$ wirken, entspricht der Veränderung seiner kinetischen Energie $K = \dfrac{1}{2} m v^2$.
:::

::::teorema{#accelerazione-tra-armature titolo="Beschleunigte Partikel zwischen zwei Kondensatorplatten"}
Ein Teilchen der Masse $m$ und geladen $q$ beginnt von der Station in der Nähe einer Kondensatorplatte und durchquert den Unterschied von Potential $\Delta V$, in der Richtung, in der das elektrische Feld beschleunigt. Wenn die einzige elektrische Kraft ist, bewegt sich das Teilchen von gleichmäßig beschleunigt geraden Bewegung mit Beschleunigung und Endgeschwindigkeit
$$
a = \frac{|q|\,E}{m} = \frac{|q|\,\Delta V}{m\,d} ,
\qquad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
Platten mit einem kleinen Loch werden verwendet, um Strahlen von Partikeln mit einer bekannten Geschwindigkeit zu produzieren, wie in einem Kathodenstrahlrohr. Ein durch Stoppen beschleunigter Elektron mit $\Delta V = 100\,\mathrm{V}$ erreicht Geschwindigkeit
$$
v = \sqrt{\frac{2 \cdot 1{,}60 \cdot 10^{-19} \cdot 100}{9{,}11 \cdot 10^{-31}}}\,\mathrm{m/s} \approx 5{,}9 \cdot 10^6\,\mathrm{m/s} ,
$$
das ist etwa $2\,\%$ der Lichtgeschwindigkeit.

::grafico{assi=0 uguale=1 linee="0,-1.5 0,1.5;3,-1.5 3,-0.15;3,0.15 3,1.5" vettori="0.6,1.0,2.4,1.0,E;0.6,-1.0,2.4,-1.0,E;0.3,0,1.3,0,F;3.2,0,4.4,0,v" punti="0.3,0,pieno" etichette="-0.45,1.1,+;-0.45,0.1,+;-0.45,-0.9,+;3.2,1.1,−;3.2,-0.9,−;0.15,-0.45,+q" xmin=-0.8 xmax=4.8 ymin=-1.8 ymax=1.8 titolo="Eine nahe der positiven Platte aus der Ruhe losgelassene positive Ladung erfährt die Kraft $q\vec{E}$, beschleunigt zur negativen Platte und tritt mit der Geschwindigkeit $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$ durch die Öffnung aus"}

:::dimostrazione
Die elektrische Kraft $q\,\vec{E}$ ist konstant, weil das Feld gleichmäßig ist, so dass die Beschleunigung für das zweite Prinzip der Dynamik konstant ist und $a = \dfrac{|q|\,E}{m}$ wert ist. Das Teilchen startet von der Kreisscheibe und die Kraft hat die Richtung des Feldes, so dass die Bewegung ist gerade gleichmäßig beschleunigt. $E = \dfrac{\Delta V}{d}$ zu ersetzen, gibt die erste Formel.

Um die endgültige Geschwindigkeit zu finden, verwenden Sie den Arbeitssatz. Das Feld arbeitet $W = |q|\,\Delta V$, und die anfängliche kinetische Energie ist Null, so
$$
|q|\,\Delta V = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v^2 = \frac{2\,|q|\,\Delta V}{m}
\quad\Longrightarrow\quad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
:::
::::

:::definizione{#elettronvolt titolo="Elektronenvolt"}
Ein **Elektronvolt** ist die Energie, die ein Teilchen mit Ladung $e$ erhält, wenn es sich durch einen möglichen Unterschied von $1\,\mathrm{V}$ bewegt:
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 1\,\mathrm{V} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} .
$$
Die Multiples $1\,\mathrm{keV} = 10^3\,\mathrm{eV}$ und $1\,\mathrm{MeV} = 10^6\,\mathrm{eV}$ werden ebenfalls verwendet. Partikelenergien sind sehr kleine Zahlen in Joule, nehmen aber bequemere numerische Werte in Elektronvolt. Darüber hinaus hat ein Teilchen mit Ladung $e$ beschleunigt von der Ruhe durch $\Delta V$ Volt eine kinetische Energie von $\Delta V$ Elektronvolt. Zum Beispiel hat ein $5{,}0\,\mathrm{kV}$-beschleunigtes Proton $K = 5{,}0\,\mathrm{keV} = 5{,}0 \cdot 10^3 \cdot 1{,}60 \cdot 10^{-19}\,\mathrm{J} = 8{,}0 \cdot 10^{-16}\,\mathrm{J}$, während ein Alphateilchen mit einer Ladung $2e$, die durch die gleiche Potentialdifferenz beschleunigt wird, $K = 10\,\mathrm{keV}$ beträgt.
:::

:::osservazione{#peso-trascurabile titolo="vernachlässigbares Gewicht und geringe Geschwindigkeit im Vergleich zu c"}
Das Gewicht der Partikel wird in diesem ganzen Thema vernachlässigt. Für ein Elektron in einem Feld von $6{,}0 \cdot 10^3\,\mathrm{V/m}$ ist die elektrische Kraft $e E = 1{,}60 \cdot 10^{-19} \cdot 6{,}0 \cdot 10^3\,\mathrm{N} = 9{,}6 \cdot 10^{-16}\,\mathrm{N}$, während das Gewicht $m_e\,g = 9{,}11 \cdot 10^{-31} \cdot 9{,}8\,\mathrm{N} \approx 8{,}9 \cdot 10^{-30}\,\mathrm{N}$, etwa $10^{14}$ Mal weniger. Es wird auch angenommen, dass die Geschwindigkeiten kleiner als $c = 3{,}00 \cdot 10^8\,\mathrm{m/s}$ sind, so dass die Gesetze der klassischen Mechanik gelten. Wenn $v$ ein Zehntel von $c$ überschreitet, brauchen wir die Formeln der Relativität, für die wir uns auf das Thema der begrenzten Relativität beziehen: Dynamik und Energie.
:::

## Ablenkung in einem elektrischen Feld

::::teorema{#deflessione-campo-elettrico titolo="Ablenkung in einem homogenen elektrischen Feld"}
Ein $m$-Massenteilchen, das $q$ geladen wird, tritt mit $v_0$-Geschwindigkeit zwischen zwei $L$-Langarmaturen parallel zu den Kondensatorplatten, d. h. senkrecht zum $\vec{E}$-Standardfeld, ein. Die Achse $x$ in Richtung $\vec{v}_0$ und die Achse $y$ in Richtung der elektrischen Kraft. Dann beschreibt das Teilchen einen Bogen von **Parabol**, Gleichung
$$
y = \frac{|q|\,E}{2 m v_0^2}\, x^2 ,
$$
Am Ende der Platten, wo $x = L$, seine Verschiebung $y_L$ ist, und seine Geschwindigkeit einen Winkel $\theta$ mit seiner Anfangsrichtung, wo
$$
y_L = \frac{|q|\,E\,L^2}{2 m v_0^2} ,
\qquad
\tan\theta = \frac{|q|\,E\,L}{m v_0^2} .
$$
Dies ist dieselbe Bewegung wie die eines Projektils, das horizontal gestartet wird, wobei die elektrische Kraft an die Stelle der Schwerkraft tritt. Ein Elektron kommt mit $v_0 = 2{,}0 \cdot 10^7\,\mathrm{m/s}$ langen Kondensatorplatten $5{,}0\,\mathrm{cm}$, $1{,}5\,\mathrm{cm}$ entfernt, mit $\Delta V = 90\,\mathrm{V}$. Das Feld beträgt $E = \dfrac{90}{0{,}015}\,\mathrm{V/m} = 6{,}0 \cdot 10^3\,\mathrm{V/m}$ und somit
$$
y_L = \frac{1{,}60 \cdot 10^{-19} \cdot 6{,}0 \cdot 10^3 \cdot (0{,}050)^2}{2 \cdot 9{,}11 \cdot 10^{-31} \cdot (2{,}0 \cdot 10^7)^2}\,\mathrm{m} \approx 3{,}3 \cdot 10^{-3}\,\mathrm{m} ,
\qquad
\tan\theta \approx 0{,}13 ,
$$
$\theta \approx 7{,}5^\circ$. Die Verschiebung von $3{,}3\,\mathrm{mm}$ ist weniger als die Hälfte der Entfernung zwischen den Kondensatorplatten, dann das Elektron, auf der Hälfte der Straße eingedrungen, kommt ohne sie zu schockieren.

::grafico{assi=0 uguale=1 linee="0,1 4,1;0,-1 4,-1;-1.4,0 0,0;7,-1.4 7,2.2" curve="t,0.0375*t^2,0,4;4+t,0.6+0.3*t,0,3" legenda=0 vettori="0,0,1,0,v₀;1.5,-0.25,1.5,-0.85,E;3,-0.25,3,-0.85;2.2,0.18,2.2,0.85,F" segmenti="0,0,7,0;4,0,4,0.6" punti="0,0,pieno" etichette="0.5,1.15,+;1.5,1.15,+;2.5,1.15,+;3.5,1.15,+;0.5,-1.4,−;1.5,-1.4,−;2.5,-1.4,−;3.5,-1.4,−;4.15,0.25,yₗ;1.9,-1.75,L;7.2,1.6,schermo;-0.6,0.3,e⁻" xmin=-1.6 xmax=8.2 ymin=-2 ymax=2.4 titolo="Ein Elektron tritt mit der Geschwindigkeit $\vec{v}_0$ senkrecht zu $\vec{E}$ zwischen die Platten ein. Die Kraft wirkt entgegen dem Feld. Nach einem Parabelbogen zwischen den Platten verläuft die Bahn geradlinig bis zum Schirm"}

:::dimostrazione
Die elektrische Kraft hat eine konstante Helligkeit von $|q|\,E$ und Punkte entlang der $y$-Achse. Keine Kraft wirkt entlang der $x$-Achse, also ist die Bewegung in der $x$-Richtung konstant:
$$
x = v_0\, t .
$$
Entlang der Achse $y$ die Beschleunigung konstant ist, $a = \dfrac{|q|\,E}{m}$, und die Anfangsgeschwindigkeit ist nichts, also die lange Bewegung $y$ wird gleichmäßig beschleunigt:
$$
y = \frac{1}{2}\, a\, t^2 = \frac{|q|\,E}{2m}\, t^2 ,
\qquad
v_y = a\, t = \frac{|q|\,E}{m}\, t .
$$
Die erste Gleichung ergibt $t = \dfrac{x}{v_0}$. Die zweite Gleichung ersetzt dies, ergibt $y = \dfrac{|q|\,E}{2 m v_0^2}\, x^2$, die Gleichung einer Parabel mit ihrem Wirbel am Eingang.

Das Teilchen verlässt die Platten zum Moment $t_L = \dfrac{L}{v_0}$. $x = L$ in die Parabelgleichung zu ersetzen, ergibt $y_L$. In diesem Moment ist die Geschwindigkeitskomponente entlang $y$ $v_y = \dfrac{|q|\,E\,L}{m v_0}$, während die Komponente entlang $x$ noch $v_0$ ist, also
$$
\tan\theta = \frac{v_y}{v_0} = \frac{|q|\,E\,L}{m v_0^2} .
$$
:::
::::

:::osservazione{#moto-dopo-le-armature titolo="Die Bewegung nach den Kondensatorplatten und dem Schirm"}
Über die Platten hinaus ist das Feld gleich Null, so dass das Teilchen mit konstanter Geschwindigkeit in einer geraden Linie in der Richtung weiterfährt, in der es sich bewegte, als es die Platten verließ. Auf einem Schirm ist der Abstand $D$ vom Ende der Platten, der Gesamtverschiebung daher
$$
Y = y_L + D \tan\theta .
$$
Im Beispiel des Elektrons mit $D = 20\,\mathrm{cm}$ ist es $Y \approx 3{,}3 \cdot 10^{-3}\,\mathrm{m} + 0{,}20 \cdot 0{,}132\,\mathrm{m} \approx 3{,}0 \cdot 10^{-2}\,\mathrm{m}$. Die Verschiebung auf dem Schirm ist proportional zu $E$ und damit zur Spannung über die Platten. Nach diesem Prinzip betriebene Kathodenstrahloszilloskope: Die Position des Lichtflecks auf dem Schirm verfolgte die gemessene Spannung.
:::

## Bewegung in einem homogenen Magnetfeld

:::richiamo{titolo="Lorentzkraft"}
Eine Ladung $q$, die sich mit Geschwindigkeit $\vec{v}$ in einem Magnetfeld $\vec{B}$ bewegt, erleidet die Kraft $\vec{F} = q\,\vec{v} \times \vec{B}$ des Betrags $F = |q|\,v B \sin\varphi$, wobei $\varphi$ der Winkel zwischen $\vec{v}$ und $\vec{B}$ ist. Die Kraft ist senkrecht zu $\vec{v}$ und $\vec{B}$, mit der Versen, die durch die rechte Handregel für eine positive Ladung gegeben wird, und der Gegenverkehr für eine negative Ladung. Seine Arbeit ist null, also wenn er nur Lorentz' Stärke beeinflusst, bleibt der Geschwindigkeitsbetrag konstant. Siehe das Thema über das Magnetfeld und die Lorentz-Kraft.
:::

:::osservazione{#velocita-parallela titolo="Geschwindigkeit parallel zum Feld"}
Wenn die Geschwindigkeit parallel oder antiparallel zu $\vec{B}$ ist, ist der Winkel $\varphi$ $0$ oder $180^\circ$ und $\sin\varphi = 0$. Die Lorentzkraft ist also Null, und das Teilchen geht in einer geraden Linie mit konstanter Geschwindigkeit weiter, als ob es kein Feld gäbe. Ein Proton, das sich entlang der Geraden eines homogenen Feldes bewegt $0{,}50\,\mathrm{T}$ mit $v = 1{,}0 \cdot 10^6\,\mathrm{m/s}$ hält diese Geschwindigkeit in Richtung und in Form.
:::

:::richiamo{titolo="Gleichförmige Kreisbewegung"}
Ein Objekt der Masse $m$, das sich entlang eines Radius von $r$ bei konstanter Geschwindigkeit $v$ bewegt, hat eine Zentripetalbeschleunigung von der Größenordnung $\dfrac{v^2}{r}$, die in Richtung Zentrum gerichtet ist, und seine Periode ist $T = \dfrac{2\pi r}{v}$. Wenn ein Objekt eine Kraft von konstanter Größe erfährt, die immer in einer einzigen Ebene liegt und senkrecht zu seiner Geschwindigkeit ist, erfährt das Objekt eine gleichmäßige kreisförmige Bewegung in dieser Ebene.
:::

::::teorema{#moto-circolare-campo-magnetico titolo="Kreismotor in einem homogenen Magnetfeld"}
Ein $m$-Massenteilchen mit $q$-Aufladung dringt mit $\vec{v}$-Geschwindigkeit in ein $\vec{B}$-Standardmagnetfeld mit $\vec{v}$ senkrecht zu $\vec{B}$ ein und wirkt nur auf Lorentzs Stärke. Dann bewegt sich das Teilchen von gleichmäßigem Kreisbewegung, in einer Ebene senkrecht zu $\vec{B}$, entlang einem Radius von
$$
r = \frac{m v}{|q|\,B} .
$$
Der Radius ist proportional zur Geschwindigkeit und Masse und umgekehrt proportional zur Größe der Ladung und der Magnetfeldstärke. Für ein Elektron mit $v = 1{,}0 \cdot 10^7\,\mathrm{m/s}$ in einem $2{,}0 \cdot 10^{-3}\,\mathrm{T}$ Feld wird
$$
r = \frac{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{-3}}\,\mathrm{m} \approx 2{,}8 \cdot 10^{-2}\,\mathrm{m} .
$$

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" legenda=0 vettori="0,-2,-1.4,-2,v;0,-2,0,-0.9,F;-1.73,1,-1.48,1.43" segmenti="0,0,1.414,1.414" punti="0,-2,pieno;0,0,pieno,C" etichette="0.3,-2.45,+q;0.85,0.5,r;-3.17,-3.17,⊙;-3.17,-1.67,⊙;-3.17,-0.17,⊙;-3.17,1.33,⊙;-3.17,2.53,⊙;-1.67,-0.17,⊙;-1.67,2.53,⊙;-0.17,-3.17,⊙;-0.17,1.33,⊙;-0.17,2.53,⊙;1.33,-3.17,⊙;1.33,-0.17,⊙;1.33,2.53,⊙;2.83,-3.17,⊙;2.83,-1.67,⊙;2.83,-0.17,⊙;2.83,1.33,⊙;2.83,2.53,⊙" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3 titolo="Eine positive Ladung durchläuft in einem homogenen Feld aus der Zeichenebene heraus ($\odot$) einen Kreis vom Radius $r = \dfrac{mv}{|q|\,B}$ im Uhrzeigersinn. Die Lorentzkraft zeigt stets zum Mittelpunkt $C$"}

:::dimostrazione
Die Lorentz-Kraft ist senkrecht zu $\vec{B}$ und hat daher keine Komponente entlang des Feldes. Die Anfangsgeschwindigkeit hat keine Komponente entlang $\vec{B}$, also bleibt diese Komponente Null und das Teilchen bewegt sich in der Ebene senkrecht zu $\vec{B}$.

Lorentzs Kraft ist nicht mehr aktiv, also bleibt der Betrag $v$ der Geschwindigkeit konstant. In jedem Moment ist $\vec{v}$ senkrecht zu $\vec{B}$, daher $\sin\varphi = 1$ und die Kraft hat der Betrag $|q|\,vB$, und die Kraft ist immer senkrecht zur Geschwindigkeit. Für die gleichmäßige Bewegung auf dem Kreismotor fährt das Teilchen dann durch einen Umfang, und Lorentzs Kraft ist die Zentripete Kraft. Nach dem zweiten Newtonschen Gesetz
$$
|q|\,v B = m\,\frac{v^2}{r} .
$$
Beidseitig durch $v$ dividieren und für $r$ lösen:
$$
|q|\,B = \frac{m v}{r}
\quad\Longrightarrow\quad
r = \frac{m v}{|q|\,B} .
$$
:::
::::

::::teorema{#periodo-frequenza-ciclotrone titolo="Periodendauer und Frequenz der Kreisbewegung"}
Unter den Bedingungen für eine kreisförmige Bewegung in einem homogenen Magnetfeld sind Periode und Frequenz
$$
T = \frac{2\pi m}{|q|\,B} ,
\qquad
f = \frac{1}{T} = \frac{|q|\,B}{2\pi m} .
$$
Die Frequenz $f$ heißt **Zyklotronfrequenz**. Umlaufdauer und Frequenz hängen nur vom Teilchen und vom Magnetfeld ab, *nicht* von der Geschwindigkeit. Ein schnelleres Teilchen durchläuft einen größeren Kreis, benötigt für einen Umlauf aber dieselbe Zeit. Darauf beruht die Funktionsweise des Zyklotrons. Für das Elektron aus dem vorigen Beispiel gilt
$$
T = \frac{2\pi \cdot 9{,}11 \cdot 10^{-31}}{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{-3}}\,\mathrm{s} \approx 1{,}8 \cdot 10^{-8}\,\mathrm{s} ,
\qquad
f \approx 5{,}6 \cdot 10^7\,\mathrm{Hz} .
$$

:::dimostrazione
Die Bewegung ist einheitlich und kreisförmig, so dass die Zeit ist die Zeit benötigt, um um den Umfang zu reisen, $T = \dfrac{2\pi r}{v}$. Der Radius wird ersetzt $r = \dfrac{m v}{|q|\,B}$:
$$
T = \frac{2\pi}{v} \cdot \frac{m v}{|q|\,B} = \frac{2\pi m}{|q|\,B} .
$$
Die Geschwindigkeit $v$ erscheint sowohl im Zähler als auch im Nenner und löscht ab. Die Frequenz ist die gegenseitige der Periode.
:::
::::

:::osservazione{#verso-di-rotazione titolo="Drehsinn"}
Um die Drehrichtung zu finden, wenden Sie die rechte Regel an einem Punkt auf dem Pfad an, der verlangt, dass die Kraft in Richtung Zentrum zeigt. Wie auf der Seite zu sehen, ergeben sich folgende Richtungen:

- in einem Feld, das **auf die Seite** gerichtet ist ($\otimes$), rotiert eine positive Ladung gegen den Uhrzeigersinn und eine negative Ladung im Uhrzeigersinn;
- in einem Feld, das **von der Seite** ($\odot$) gerichtet ist, rotiert eine positive Ladung im Uhrzeigersinn und eine negative Ladung im Uhrzeigersinn.

Im Kreisbewegungsdiagramm bewegt sich die positive Ladung am niedrigsten Punkt nach links. Mit dem rechten Daumen entlang $\vec{v}$ und den Fingern, die auf den Leser entlang $\vec{B}$ zeigen, ist die Handfläche der Mitte gegenüber, so dass die Ladung im Uhrzeigersinn dreht. Ein Elektron an derselben Position mit derselben Geschwindigkeit würde eine Abwärtskraft erfahren und sich gegen den Uhrzeigersinn drehen.
:::

:::esempio{#raggio-ed-energia titolo="Radius eines beschleunigten Teilchens"}
Oft kommt das Teilchen in das Magnetfeld, nachdem es durch die Differenz des Potentials $\Delta V$ beschleunigt wurde. Die Geschwindigkeit ist dann $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$, und ersetzen Sie in der Formel des Radius erhalten Sie
$$
r = \frac{m}{|q|\,B}\sqrt{\frac{2\,|q|\,\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
$$
wo im letzten Schritt $m$ und $|q|$ unter die Quadratwurzel als $m^2$ und $q^2$ genommen wurden. Ein $100\,\mathrm{V}$-beschleunigtes Elektron in einem $1{,}0 \cdot 10^{-3}\,\mathrm{T}$-Feld geht durch einen Radius
$$
r = \frac{1}{1{,}0 \cdot 10^{-3}}\sqrt{\frac{2 \cdot 9{,}11 \cdot 10^{-31} \cdot 100}{1{,}60 \cdot 10^{-19}}}\,\mathrm{m} \approx 3{,}4 \cdot 10^{-2}\,\mathrm{m} .
$$
:::

## Schraubbewegung

::::teorema{#moto-elicoidale titolo="Schraubbewegung"}
Ein $m$-Massenteilchen, das $q$ geladen wird, dringt in ein gleichmäßiges magnetisches Feld $\vec{B}$ mit $\vec{v}$-Geschwindigkeit ein, das mit $\vec{B}$ einen Winkel $\varphi$ bildet, der sich von $0$ und $180^\circ$ unterscheidet, und wirkt nur Lorentzs Kraft darauf. Die Geschwindigkeit wird in parallelen und senkrecht zum Feld liegenden Komponenten zerlegt.
$$
v_\parallel = v \cos\varphi ,
\qquad
v_\perp = v \sin\varphi .
$$
Dann beschreibt das Teilchen einen **Helix** mit der parallelen Achse zu $\vec{B}$, Radius $r$, mit Periode $T$ und Schritt $p$ Daten von
$$
r = \frac{m v_\perp}{|q|\,B} ,
\qquad
T = \frac{2\pi m}{|q|\,B} ,
\qquad
p = v_\parallel\, T = \frac{2\pi m\, v_\parallel}{|q|\,B} .
$$
Die **Pitch** einer Helix ist die Strecke, die entlang seiner Achse in einer Umdrehung zurückgelegt wird. Für ein Proton mit $v = 2{,}0 \cdot 10^6\,\mathrm{m/s}$ zu $60^\circ$ aus einem Feld von $0{,}20\,\mathrm{T}$ es gilt $v_\perp = 1{,}73 \cdot 10^6\,\mathrm{m/s}$ und $v_\parallel = 1{,}0 \cdot 10^6\,\mathrm{m/s}$, also
$$
r = \frac{1{,}67 \cdot 10^{-27} \cdot 1{,}73 \cdot 10^6}{1{,}60 \cdot 10^{-19} \cdot 0{,}20}\,\mathrm{m} \approx 9{,}0\,\mathrm{cm} ,
\qquad
T \approx 3{,}3 \cdot 10^{-7}\,\mathrm{s} ,
\qquad
p \approx 33\,\mathrm{cm} .
$$

::grafico{assi=0 uguale=1 linee="0.000,1.000 0.129,0.991 0.256,0.966 0.380,0.924 0.500,0.866 0.614,0.793 0.720,0.707 0.818,0.609 0.906,0.500 0.984,0.383 1.051,0.259 1.107,0.131 1.150,0.000 1.182,-0.131 1.201,-0.259 1.209,-0.383 1.206,-0.500 1.193,-0.609 1.170,-0.707 1.139,-0.793 1.100,-0.866 1.055,-0.924 1.006,-0.966 0.954,-0.991 0.900,-1.000 0.846,-0.991 0.794,-0.966 0.745,-0.924 0.700,-0.866 0.661,-0.793 0.630,-0.707 0.607,-0.609 0.594,-0.500 0.591,-0.383 0.599,-0.259 0.618,-0.131 0.650,-0.000 0.693,0.131 0.749,0.259 0.816,0.383 0.894,0.500 0.982,0.609 1.080,0.707 1.186,0.793 1.300,0.866 1.420,0.924 1.544,0.966 1.671,0.991 1.800,1.000 1.929,0.991 2.056,0.966 2.180,0.924 2.300,0.866 2.414,0.793 2.520,0.707 2.618,0.609 2.706,0.500 2.784,0.383 2.851,0.259 2.907,0.131 2.950,0.000 2.982,-0.131 3.001,-0.259 3.009,-0.383 3.006,-0.500 2.993,-0.609 2.970,-0.707 2.939,-0.793 2.900,-0.866 2.855,-0.924 2.806,-0.966 2.754,-0.991 2.700,-1.000 2.646,-0.991 2.594,-0.966 2.545,-0.924 2.500,-0.866 2.461,-0.793 2.430,-0.707 2.407,-0.609 2.394,-0.500 2.391,-0.383 2.399,-0.259 2.418,-0.131 2.450,-0.000 2.493,0.131 2.549,0.259 2.616,0.383 2.694,0.500 2.782,0.609 2.880,0.707 2.986,0.793 3.100,0.866 3.220,0.924 3.344,0.966 3.471,0.991 3.600,1.000 3.729,0.991 3.856,0.966 3.980,0.924 4.100,0.866 4.214,0.793 4.320,0.707 4.418,0.609 4.506,0.500 4.584,0.383 4.651,0.259 4.707,0.131 4.750,0.000 4.782,-0.131 4.801,-0.259 4.809,-0.383 4.806,-0.500 4.793,-0.609 4.770,-0.707 4.739,-0.793 4.700,-0.866 4.655,-0.924 4.606,-0.966 4.554,-0.991 4.500,-1.000 4.446,-0.991 4.394,-0.966 4.345,-0.924 4.300,-0.866 4.261,-0.793 4.230,-0.707 4.207,-0.609 4.194,-0.500 4.191,-0.383 4.199,-0.259 4.218,-0.131 4.250,0.000 4.293,0.131 4.349,0.259 4.416,0.383 4.494,0.500 4.582,0.609 4.680,0.707 4.786,0.793 4.900,0.866 5.020,0.924 5.144,0.966 5.271,0.991 5.400,1.000" segmenti="-0.6,0,6.4,0;0,1.3,1.8,1.3;0.9,0,0.9,-1" vettori="3.4,1.9,5.4,1.9,B" etichette="0.75,1.45,p;1.05,-0.55,r" xmin=-1 xmax=6.6 ymin=-1.6 ymax=2.4 titolo="Bei schräg zu $\vec{B}$ gerichteter Geschwindigkeit beschreibt das Teilchen eine Schraubenbahn mit feldparalleler Achse, Radius $r = \dfrac{m v_\perp}{|q|\,B}$ und Ganghöhe $p = v_\parallel\, T$"}

:::dimostrazione
Betrachten wir die Bewegung entlang des Feldes getrennt von der Bewegung in der Ebene senkrecht zu ihr. Die Geschwindigkeit ist die Summe $\vec{v} = \vec{v}_\parallel + \vec{v}_\perp$, also ist die Lorentzkraft
$$
\vec{F} = q\,\vec{v}_\parallel \times \vec{B} + q\,\vec{v}_\perp \times \vec{B} = q\,\vec{v}_\perp \times \vec{B} ,
$$
weil $\vec{v}_\parallel$ parallel zu $\vec{B}$ ist und sein Kreuzprodukt mit $\vec{B}$ Null ist.

- Die Kraft ist senkrecht zu $\vec{B}$, also gibt es keine Beschleunigung entlang des Feldes. $v_\parallel$ bleibt also konstant und die Bewegung entlang der Achse ist konstant.
- Die Geschwindigkeit $v$ bleibt konstant, weil die Lorentzkraft nicht funktioniert, und $v_\parallel$ ist auch konstant. Da $v_\perp^2 = v^2 - v_\parallel^2$ ist $v_\perp$ ebenfalls konstant. In der Ebene senkrecht zum Feld ist die Bewegung daher die eines Teilchens mit Geschwindigkeit $v_\perp$ senkrecht zu $\vec{B}$: gleichmäßige kreisförmige Bewegung des Radius $\dfrac{m v_\perp}{|q|\,B}$ und Periode $\dfrac{2\pi m}{|q|\,B}$.

Durch die Kombination von gleichmäßiger Kreisbewegung in der Ebene senkrecht zu $\vec{B}$ mit Bewegung bei konstanter Geschwindigkeit entlang $\vec{B}$ entsteht eine Helix. In einer Periode $T$, das Teilchen geht entlang der Achse durch $v_\parallel\,T$, die Tonhöhe der Helix.
:::
::::

:::osservazione{#fasce-van-allen-aurore titolo="Van Allen-Schichten und Polarlicht"}
Aufgeladene Teilchen, die von der Sonne kommen, hauptsächlich Elektronen und Protonen, treten mit Geschwindigkeiten in schrägen Winkeln zu den Feldlinien in das Magnetfeld der Erde ein, so dass sie sich um diese Geraden spiralieren. Bei einem Elektron von $1{,}0\,\mathrm{keV}$ mit $v \approx 1{,}9 \cdot 10^7\,\mathrm{m/s}$ ist der Radius in einem Bereich von $5{,}0 \cdot 10^{-5}\,\mathrm{T}$ maximal
$$
r = \frac{m_e v}{e B} = \frac{9{,}11 \cdot 10^{-31} \cdot 1{,}87 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 5{,}0 \cdot 10^{-5}}\,\mathrm{m} \approx 2{,}1\,\mathrm{m} ,
$$
sehr klein im Vergleich zur Größe der Erde, daher folgt das Elektron der Feldlinie. Ein Teil der Partikel bleibt in den **Fass Van Allen**, zwei Donut-ähnliche Regionen um die Erde gefangen und bewegt sich in einem Propeller hin und her zwischen den Bereichen, die den Polen nahestehen, wo das Feld intensiver ist. Die Luft wird durch die Luft durch die Luft getrieben, die Luft wird durch die Luft getrieben **Polaraur**.
:::

## Geschwindigkeitsfilter

::::teorema{#selettore-di-velocita titolo="Geschwindigkeitsfilter"}
Eine Region enthält ein homogenes elektrisches Feld $\vec{E}$ und ein homogenes Magnetfeld $\vec{B}$ senkrecht zueinander (**gekreuzte Felder**). Ein geladenes Teilchen tritt mit der Geschwindigkeit $\vec{v}$ senkrecht zu beiden Feldern in die Region ein, wobei es sich in die Richtung bewegt, in der sich die elektrischen und magnetischen Kräfte einander entgegenstellen. Das Teilchen durchquert dann die Region in einer geraden Linie ohne Ablenkung, wenn und nur wenn
$$
v = \frac{E}{B} .
$$
Ein Bruch am Ausgang lässt nur Partikel mit einer Geschwindigkeit von $\dfrac{E}{B}$ passieren, unabhängig von ihrer Masse und Ladung. Mit entfernten Kondensatorplatten $1{,}5\,\mathrm{cm}$ und $\Delta V = 300\,\mathrm{V}$ Das elektrische Feld ist $E = \dfrac{300}{0{,}015}\,\mathrm{V/m} = 2{,}0 \cdot 10^4\,\mathrm{V/m}$; mit $B = 0{,}050\,\mathrm{T}$ Partikel durch
$$
v = \frac{2{,}0 \cdot 10^4}{0{,}050}\,\mathrm{m/s} = 4{,}0 \cdot 10^5\,\mathrm{m/s} .
$$

::grafico{assi=0 uguale=1 linee="0,1.2 6,1.2;0,-1.2 6,-1.2;7,-1.5 7,-0.15;7,0.15 7,1.5" curve="t,0.03*t^2,0,6;t,-0.03*t^2,0,6" legenda=0 segmenti="-1.4,0,8,0" vettori="-1.2,0,0,0,v;3,0,3,0.9,qvB;3,0,3,-0.9,qE" punti="3,0,pieno" etichette="0.6,1.4,+;1.8,1.4,+;3,1.4,+;4.2,1.4,+;5.4,1.4,+;0.6,-1.7,−;1.8,-1.7,−;3,-1.7,−;4.2,-1.7,−;5.4,-1.7,−;0.63,0.48,⊗;0.63,-0.82,⊗;1.73,0.48,⊗;1.73,-0.82,⊗;5.23,0.18,⊗;5.23,-0.52,⊗;7.2,1.2,fenditura" xmin=-1.6 xmax=8.4 ymin=-2.1 ymax=1.9 titolo="Im Geschwindigkeitsfilter sind elektrische Kraft $q\vec{E}$ und Lorentzkraft $q\vec{v} \times \vec{B}$ entgegengesetzt. Nur das Teilchen mit $v = \dfrac{E}{B}$ erreicht den Spalt geradlinig. Schnellere Teilchen werden nach oben und langsamere nach unten abgelenkt"}

:::dimostrazione
Die Vektoren $\vec{v}$, $\vec{E}$ und $\vec{B}$ sind senkrecht zueinander. Die magnetische Lorentzkraft, senkrecht zu $\vec{v}$ und $\vec{B}$, wirkt daher entlang der gleichen Linie wie $\vec{E}$ und hat eine Helligkeit $|q|\,vB$, während die elektrische Kraft die Stärke $|q|\,E$ hat. Wegen der gewählten Richtung von $\vec{v}$ zeigen die beiden Kräfte in entgegengesetzte Richtungen. Das Teilchen geht in einer geraden Linie mit konstanter Geschwindigkeit weiter, wenn und nur wenn die Gesamtkraft Null ist, das heißt
$$
|q|\,E = |q|\,v B
\quad\Longleftrightarrow\quad
v = \frac{E}{B} .
$$
Die Ladung $|q|$ wird vereinfacht, und die Masse erscheint nicht, so dass die Bedingung ist die gleiche für alle Partikel. Wenn $v > \dfrac{E}{B}$ die magnetische Kraft größer ist als die elektrische und das Teilchen in Richtung der magnetischen Kraft gebogen; wenn $v < \dfrac{E}{B}$ passiert das Gegenteil.
:::
::::

:::osservazione{#selettore-segno-carica titolo="Der Auswahl- und das Vorzeichen der Ladung"}
In der Abbildung des Auswahlfeldes gibt die rechte Handregel für ein Proton, das sich mit dem kommenden Feld nach rechts bewegt, eine Lorentz-Kraft nach oben; das elektrische Feld wird von der positiven bis zur negativen Kondensatorplatte geleitet, und die elektrische Kraft ist dann nach unten. Bei einem Elektron mit derselben Geschwindigkeit wechseln beide Kräfte in Richtung und bleiben dagegen, so dass auch das Elektron durch den geraden Auswahlschalter fließt, wenn $v = \dfrac{E}{B}$.
:::

## Thomson-Versuch und Verhältnis von Ladung zu Masse

:::osservazione{#esperimento-thomson titolo="Thomsons Experiment"}
Im Jahre 1897 schrieb J. J. Thomson untersuchte **Kathodenstrahlen**, die Strahlen, die aus der Kathode eines evakuierten Glasrohrs entstehen, wenn ein hoher potentieller Unterschied zwischen Kathode und Anode aufgetragen wird. Der Strahl, beschleunigt auf die Anode, ging zwischen zwei Platten und durch eine Region, wo das Magnetfeld war senkrecht zum elektrischen Feld, und schlug auf einen Leuchtstoff-Schirm.

Thomson maß mit diesem Gerät das Verhältnis zwischen der Ladung und der Masse der Teilchen des Strahls. Er fand den gleichen Wert mit Kathoden verschiedener Metalle und mit verschiedenen Gasen im Rohr und einem Wert, der mehr als tausendmal höher ist als das Verhältnis zwischen Ladung und Masse des Wasserstoffion. Daraus wurde geschlossen, dass die Kathodenstrahlstrahlen aus Partikeln mit einer negativen Ladung bestehen, die viel leichter sind als die Atome und in allen Atomen vorhanden sind. Diese Partikel sind die **Elektronen**.
:::

::::teorema{#misura-e-su-m titolo="Messung des Verhältnisses zwischen Ladung und Masse des Elektrons"}
Ein Elektronenstrahl durchquert eine $L$ lange Region mit $\vec{E}$ und $\vec{B}$ Querfeldern. Die Felder werden so eingestellt, dass der Strahl nicht abgelenkt wird; dann wird das Magnetfeld ausgeschaltet und die Verschiebung des $y$ des Strahls am Ausgang der Region gemessen. Dann gilt
$$
\frac{e}{m_e} = \frac{2\, y\, E}{B^2 L^2} .
$$
Mit $E = 1{,}0 \cdot 10^4\,\mathrm{V/m}$, $B = 5{,}0 \cdot 10^{-4}\,\mathrm{T}$, $L = 5{,}0\,\mathrm{cm}$ und $y = 5{,}5\,\mathrm{mm}$ erhalten Sie
$$
\frac{e}{m_e} = \frac{2 \cdot 5{,}5 \cdot 10^{-3} \cdot 1{,}0 \cdot 10^4}{(5{,}0 \cdot 10^{-4})^2 \cdot (0{,}050)^2}\,\mathrm{C/kg} \approx 1{,}76 \cdot 10^{11}\,\mathrm{C/kg} ,
$$
in Übereinstimmung mit dem Wert $\dfrac{1{,}60 \cdot 10^{-19}}{9{,}11 \cdot 10^{-31}}\,\mathrm{C/kg} \approx 1{,}76 \cdot 10^{11}\,\mathrm{C/kg}$, der aus den aktuellen Konstanten erzielt wird.

:::dimostrazione
Wenn der Strahl nicht geedelt ist, wirken die gekreuzten Felder als Geschwindigkeitsauswahl, so dass die Geschwindigkeit der Elektronen $v = \dfrac{E}{B}$ ist.

Mit dem elektrischen Feld allein werden die Elektronen senkrecht zum Feld hineingeschleudert und durch die Ablenkung in ein homogenes elektrisches Feld am Ausgang werden sie um
$$
y = \frac{e\,E\,L^2}{2 m_e v^2} .
$$
Ersatz $v^2 = \dfrac{E^2}{B^2}$:
$$
y = \frac{e\,E\,L^2}{2 m_e} \cdot \frac{B^2}{E^2} = \frac{e}{m_e} \cdot \frac{B^2 L^2}{2E} .
$$
Die Multiplikation beider Seiten um $\dfrac{2E}{B^2 L^2}$ gibt die Formel für $\dfrac{e}{m_e}$.
:::
::::

:::esempio{#e-su-m-con-il-raggio titolo="Ladung-Masse-Verhältnis aus dem Bahnradius"}
Man kann auch das elektrische Feld ausschalten und das Magnetfeld nur anlassen. Die Elektronen laufen mit $v = \dfrac{E}{B}$ Geschwindigkeit durch einen Radius von $r = \dfrac{m_e v}{e B}$ und ersetzen die Geschwindigkeit, die Sie haben
$$
r = \frac{m_e E}{e B^2}
\quad\Longrightarrow\quad
\frac{e}{m_e} = \frac{E}{B^2 r} .
$$
Mit den Feldern des vorherigen Beispiels wird $r \approx 22{,}8\,\mathrm{cm}$ gemessen und $\dfrac{e}{m_e} = \dfrac{1{,}0 \cdot 10^4}{(5{,}0 \cdot 10^{-4})^2 \cdot 0{,}228}\,\mathrm{C/kg} \approx 1{,}75 \cdot 10^{11}\,\mathrm{C/kg}$ erreicht. Für Proton ist das Verhältnis $\dfrac{e}{m_p} \approx 9{,}58 \cdot 10^{7}\,\mathrm{C/kg}$, etwa $1800$ mal kleiner, weil $\dfrac{m_p}{m_e} \approx 1833$. Millikans spätere Messung der Ladung $e$ ermöglichte es, die Elektronenmasse aus diesem Verhältnis zu bestimmen.
:::

## Massenspektrometer und Isotope

::::teorema{#spettrometro-di-massa titolo="Massenspektrometer"}
Massenione $m$ und Ladung $q$, die mit vernachlässigbarer Geschwindigkeit gestartet werden, werden durch die Differenz des Potentials $\Delta V$ beschleunigt und durch einen Bruch in einem gleichmäßigen magnetischen Feld $\vec{B}$ senkrecht zu ihrer Geschwindigkeit eindringen. Nach einer halben Umdrehung treffen die Ionen eine Platte, die in der Risseebene, in der Entfernung $D = 2r$ vom Risse, liegt
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
\qquad
m = \frac{|q|\,B^2 D^2}{8\,\Delta V} .
$$
Das **Massenspektrometer** misst dann die Masse eines Ions von der Position des Aufschlagpunkts aus. Für eine bestimmte Ladung folgen schwerere Ionen größeren Halbkreisen, so dass Ionen verschiedener Massen die Platte an verschiedenen Punkten treffen.

::grafico{assi=0 uguale=1 curve="1.8-1.8*cos(t),1.8*sin(t),0,3.1416;2.2-2.2*cos(t),2.2*sin(t),0,3.1416" legenda=0 linee="-1.2,0 -0.15,0;0.15,0 5.2,0;-0.8,-1.8 0.8,-1.8;-0.8,-0.9 -0.15,-0.9;0.15,-0.9 0.8,-0.9" vettori="0,-0.75,0,-0.1,v" punti="3.6,0,pieno,m₁;4.4,0,pieno,m₂;0,0,vuoto,O" segmenti="1.8,0,1.8,1.8" etichette="1.9,0.9,r₁;1,-1.45,ΔV;-0.97,0.33,⊙;-0.97,1.63,⊙;0.83,0.43,⊙;2.83,0.43,⊙;1.83,2.53,⊙;4.63,0.43,⊙;4.63,1.63,⊙;3.53,2.53,⊙;4.6,-0.5,lastra" xmin=-1.4 xmax=5.4 ymin=-2.1 ymax=3 titolo="Massenspektrometer mit Feld aus der Zeichenebene heraus ($\odot$). Die durch $\Delta V$ beschleunigten positiven Ionen treten bei $O$ ein und treffen nach einem Halbkreis im Abstand $2r$ auf die Platte. Das schwerere Ion $m_2 > m_1$ beschreibt den größeren Halbkreis"}

:::dimostrazione
Aus dem Ergebnis für ein Teilchen, das zwischen zwei Platten beschleunigt wird, gelangt das Ionen mit Geschwindigkeit $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$ in das Magnetfeld. Seine Geschwindigkeit ist senkrecht zu $\vec{B}$, so dass das Ergebnis für kreisförmige Bewegung in einem homogenen Magnetfeld gibt einen Kreis von Radius $r = \dfrac{m v}{|q|\,B}$. Die Ersetzung der Geschwindigkeit, wie im Beispiel auf dem Orbitalradius eines beschleunigten Teilchens, gibt
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} .
$$
Nach einer halben Umdrehung ist das Ionen an dem Punkt diametral gegenüber dem Schlitz, eine Entfernung $D = 2r$ entfernt. Um die Masse zu finden, Quadrat $r = \dfrac{D}{2}$:
$$
\frac{D^2}{4} = \frac{2 m\,\Delta V}{|q|\,B^2}
\quad\Longrightarrow\quad
m = \frac{|q|\,B^2 D^2}{8\,\Delta V} .
$$
:::
::::

:::definizione{#isotopi titolo="Isotope"}
Die **Isotope** eines Elements sind Atome mit der gleichen Anzahl Protonen im Kern und einer anderen Anzahl von Neutronen. Sie haben die gleichen chemischen Eigenschaften, weil sie die gleiche Anzahl von Elektronen haben, aber ihre Massen unterscheiden sich. Die Zahl der Protonen und Neutronen wird als Massezahl bezeichnet $A$, und die Masse eines Atoms ist etwa $A$ n**atomare Masseneinheit**, $1\,\mathrm{u} = 1{,}66 \cdot 10^{-27}\,\mathrm{kg}$. Zum Beispiel besteht natürliche Neon hauptsächlich aus Neon-20 und Neon-22, mit Massen von etwa $20\,\mathrm{u}$ und $22\,\mathrm{u}$. Ein Massenspektrometer trennt Isotope, weil der Radius des Pfades von der Masse abhängt.
:::

:::esempio{#separazione-isotopi titolo="Trennung der Neonisotope"}
Ioni $^{20}\mathrm{Ne}^+$ und $^{22}\mathrm{Ne}^+$, mit $e$ Ladung, werden von $\Delta V = 1{,}0\,\mathrm{kV}$ beschleunigt und in ein Feld von $0{,}20\,\mathrm{T}$ eindringen. Für Neon-20, mit $m = 20 \cdot 1{,}66 \cdot 10^{-27}\,\mathrm{kg} = 3{,}32 \cdot 10^{-26}\,\mathrm{kg}$,
$$
r_{20} = \frac{1}{0{,}20}\sqrt{\frac{2 \cdot 3{,}32 \cdot 10^{-26} \cdot 1{,}0 \cdot 10^3}{1{,}60 \cdot 10^{-19}}}\,\mathrm{m} \approx 10{,}19\,\mathrm{cm} ,
$$
und auf die gleiche Weise $r_{22} \approx 10{,}68\,\mathrm{cm}$. Die Auswirkungen sind $2\,(r_{22} - r_{20}) \approx 9{,}9\,\mathrm{mm}$ weit entfernt. Der Radius ist verhältnismässig zu $\sqrt{m}$, also ist das Verhältnis der Strahlen $\sqrt{\dfrac{22}{20}} \approx 1{,}05$.
:::

:::osservazione{#spettrometro-con-selettore titolo="Spektralmesser mit Geschwindigkeitsregler"}
Wenn die Ionen zuerst einen Geschwindigkeitsregler durchqueren, kommen alle mit $v = \dfrac{E}{B}$ im zweiten Magnetfeld $B'$, und der Radius $r = \dfrac{m v}{|q|\,B'}$ ist *direkt* Verhältnis zur Masse. Mit $v = 2{,}0 \cdot 10^5\,\mathrm{m/s}$ und $B' = 0{,}40\,\mathrm{T}$ Ionen $^{16}\mathrm{O}^+$ und $^{18}\mathrm{O}^+$ mit einer $8{,}30\,\mathrm{cm}$ und $9{,}34\,\mathrm{cm}$, und die Auswirkungen auf die $2{,}1\,\mathrm{cm}$.
:::

## Zyklotron

:::definizione{#ciclotrone titolo="Zyklotron"}
**Cyclotron** ist ein Teilchenbeschleuniger, bestehend aus zwei D förmigen, kabelförmigen Elektroden, die *dees* genannt werden, die entlang des Durchmessers liegen und durch einen schmalen Spalt getrennt sind und in ein homogenes Magnetfeld $\vec{B}$ eingetaucht sind, das senkrecht zu ihrer Ebene verläuft. Zwischen den beiden Elektroden besteht ein Unterschied in der Wechselstromleistung $\Delta V$. Die Ionen beginnen aus einer Quelle in der Nähe der Mitte.

- In jeder Elektrode ist das elektrische Feld Null, so dass das Ionen einem Halbkreis allein im Magnetfeld folgt.
- Jedes Mal, wenn es die Lücke überquert, wird das Ionen durch das elektrische Feld beschleunigt und gewinnt Energie $|q|\,\Delta V$, so dass der nächste Halbkreis einen größeren Radius hat.

Aus der Periode und Frequenz der kreisförmigen Bewegung ist die Zeit für eine halbe Umdrehung in jedem Radius gleich. Wenn die Wechselspannung bei der Cyclotronfrequenz $f = \dfrac{|q|\,B}{2\pi m}$ oszilliert, zeigt das Feld im Spalt daher in die Richtung, die das Ionen an jedem Übergang beschleunigt. Der Pfad ist eine Leiterschleife, die aus Halbkreisen mit zunehmendem Radius besteht. Für Protonen in einem Feld von $1{,}0\,\mathrm{T}$ muss die Spannung mit $f = \dfrac{1{,}60 \cdot 10^{-19} \cdot 1{,}0}{2\pi \cdot 1{,}67 \cdot 10^{-27}}\,\mathrm{Hz} \approx 1{,}5 \cdot 10^{7}\,\mathrm{Hz}$ schwingen, was eine Radiofrequenz ist.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="0.150,2.100 0.315,2.094 0.479,2.074 0.640,2.042 0.799,1.997 0.954,1.940 1.103,1.871 1.247,1.791 1.384,1.699 1.514,1.597 1.635,1.485 1.747,1.364 1.849,1.234 1.941,1.097 2.021,0.953 2.090,0.804 2.147,0.649 2.192,0.490 2.224,0.329 2.244,0.165 2.250,0.000 2.244,-0.165 2.224,-0.329 2.192,-0.490 2.147,-0.649 2.090,-0.804 2.021,-0.953 1.941,-1.097 1.849,-1.234 1.747,-1.364 1.635,-1.485 1.514,-1.597 1.384,-1.699 1.247,-1.791 1.103,-1.871 0.954,-1.940 0.799,-1.997 0.640,-2.042 0.479,-2.074 0.315,-2.094 0.150,-2.100;-0.150,2.100 -0.315,2.094 -0.479,2.074 -0.640,2.042 -0.799,1.997 -0.954,1.940 -1.103,1.871 -1.247,1.791 -1.384,1.699 -1.514,1.597 -1.635,1.485 -1.747,1.364 -1.849,1.234 -1.941,1.097 -2.021,0.953 -2.090,0.804 -2.147,0.649 -2.192,0.490 -2.224,0.329 -2.244,0.165 -2.250,0.000 -2.244,-0.165 -2.224,-0.329 -2.192,-0.490 -2.147,-0.649 -2.090,-0.804 -2.021,-0.953 -1.941,-1.097 -1.849,-1.234 -1.747,-1.364 -1.635,-1.485 -1.514,-1.597 -1.384,-1.699 -1.247,-1.791 -1.103,-1.871 -0.954,-1.940 -0.799,-1.997 -0.640,-2.042 -0.479,-2.074 -0.315,-2.094 -0.150,-2.100" linee="0.150,0.620 0.231,0.615 0.310,0.599 0.387,0.573 0.460,0.537 0.527,0.492 0.588,0.438 0.642,0.377 0.687,0.310 0.723,0.237 0.749,0.160 0.765,0.081 0.770,0.000 0.765,-0.081 0.749,-0.160 0.723,-0.237 0.687,-0.310 0.642,-0.377 0.588,-0.438 0.527,-0.492 0.460,-0.537 0.387,-0.573 0.310,-0.599 0.231,-0.615 0.150,-0.620 -0.150,-0.620 -0.264,-0.612 -0.377,-0.590 -0.486,-0.553 -0.588,-0.503 -0.684,-0.439 -0.770,-0.363 -0.846,-0.277 -0.909,-0.182 -0.960,-0.079 -0.997,0.030 -1.019,0.142 -1.027,0.257 -1.019,0.371 -0.997,0.484 -0.960,0.592 -0.909,0.695 -0.846,0.791 -0.770,0.877 -0.684,0.952 -0.588,1.016 -0.486,1.067 -0.377,1.104 -0.264,1.126 -0.150,1.134 0.150,1.134 0.290,1.124 0.428,1.097 0.561,1.052 0.687,0.990 0.804,0.912 0.909,0.819 1.002,0.713 1.080,0.597 1.142,0.471 1.187,0.338 1.215,0.200 1.224,0.060 1.215,-0.080 1.187,-0.218 1.142,-0.351 1.080,-0.477 1.002,-0.594 0.909,-0.700 0.804,-0.792 0.687,-0.870 0.561,-0.932 0.428,-0.978 0.290,-1.005 0.150,-1.014 -0.150,-1.014 -0.312,-1.004 -0.471,-0.972 -0.625,-0.920 -0.770,-0.848 -0.905,-0.758 -1.027,-0.651 -1.134,-0.529 -1.224,-0.394 -1.296,-0.249 -1.348,-0.095 -1.379,0.064 -1.390,0.226 -1.379,0.388 -1.348,0.547 -1.296,0.700 -1.224,0.846 -1.134,0.981 -1.027,1.103 -0.905,1.210 -0.770,1.300 -0.625,1.371 -0.471,1.424 -0.312,1.455 -0.150,1.466 0.150,1.466 0.331,1.454 0.509,1.419 0.681,1.360 0.843,1.280 0.994,1.179 1.130,1.060 1.250,0.923 1.351,0.773 1.431,0.610 1.489,0.438 1.525,0.260 1.536,0.080 1.525,-0.101 1.489,-0.279 1.431,-0.451 1.351,-0.614 1.250,-0.764 1.130,-0.901 0.994,-1.020 0.843,-1.121 0.681,-1.201 0.509,-1.260 0.331,-1.295 0.150,-1.307 -0.150,-1.307 -0.348,-1.294 -0.543,-1.255 -0.731,-1.191 -0.909,-1.103 -1.075,-0.993 -1.224,-0.862 -1.355,-0.713 -1.465,-0.548 -1.553,-0.369 -1.617,-0.181 -1.656,0.014 -1.669,0.212 -1.656,0.410 -1.617,0.605 -1.553,0.793 -1.465,0.971 -1.355,1.136 -1.224,1.286 -1.075,1.417 -0.909,1.527 -0.731,1.615 -0.543,1.679 -0.348,1.718 -0.150,1.731 0.150,1.731 0.364,1.716 0.575,1.675 0.778,1.606 0.970,1.511 1.149,1.392 1.310,1.250 1.451,1.089 1.571,0.910 1.666,0.718 1.734,0.515 1.776,0.304 1.790,0.090 1.776,-0.124 1.734,-0.334 1.666,-0.538 1.571,-0.730 1.451,-0.908 1.310,-1.070 1.149,-1.211 0.970,-1.330 0.778,-1.425 0.575,-1.494 0.364,-1.536 0.150,-1.550 -0.150,-1.550" vettori="-0.150,-1.550,-1.3,-1.550,v" punti="0,0.62,pieno,S" etichette="1.6,1.8,D₁;-2.0,1.8,D₂;-0.35,2.35,ΔV" xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.6 titolo="Zyklotron von oben mit $\vec{B}$ senkrecht zur Zeichenebene. Das Ion startet bei $S$, wird bei jedem Durchqueren des Elektrodenspalts beschleunigt und durchläuft Halbkreise mit wachsendem Radius jeweils in derselben Zeit $\dfrac{T}{2}$"}

:::

::::teorema{#energia-massima-ciclotrone titolo="Maximale Energie eines Zyklotrons"}
In einem Cyclotron mit Radius $R$ mit einem Magnetfeld $B$, einem Ionen der Masse $m$ und Ladung $q$ Ausgänge mit Geschwindigkeit und kinetische Energie
$$
v_{\max} = \frac{|q|\,B R}{m} ,
\qquad
K_{\max} = \frac{q^2 B^2 R^2}{2m} ,
$$
unabhängig von der Spannung $\Delta V$. In einer Umdrehung gewinnt das Ionen $2\,|q|\,\Delta V$, so dass die Windungszahl, die benötigt werden, um $K_{\max}$ zu erreichen, $\dfrac{K_{\max}}{2\,|q|\,\Delta V}$ ist. Für Protonen mit $B = 1{,}0\,\mathrm{T}$ und $R = 0{,}30\,\mathrm{m}$ wird eine
$$
v_{\max} = \frac{1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 0{,}30}{1{,}67 \cdot 10^{-27}}\,\mathrm{m/s} \approx 2{,}9 \cdot 10^7\,\mathrm{m/s} ,
\qquad
K_{\max} \approx 6{,}9 \cdot 10^{-13}\,\mathrm{J} \approx 4{,}3\,\mathrm{MeV} .
$$
Mit $\Delta V = 20\,\mathrm{kV}$ bietet jede Umdrehung $40\,\mathrm{keV}$, so dass etwa $108$ Umdrehungen benötigt werden.

:::dimostrazione
Der letzte Halbkreis vor dem Ionenaustritt hat den Cyclotronradius $R$. Für kreisförmige Bewegung in einem homogenen Magnetfeld, $R = \dfrac{m v_{\max}}{|q|\,B}$, also $v_{\max} = \dfrac{|q|\,B R}{m}$. Die entsprechende kinetische Energie ist
$$
K_{\max} = \frac{1}{2}\, m\, v_{\max}^2 = \frac{1}{2}\, m \cdot \frac{q^2 B^2 R^2}{m^2} = \frac{q^2 B^2 R^2}{2m} .
$$
In einer Umdrehung durchquert das Ion zweimal den Spalt, und für das beschleunigte Teilchen zwischen zwei Kondensatorplatten liefert ihm jede Durchquerung die Energie $|q|\,\Delta V$; daher liefert eine Umdrehung $2\,|q|\,\Delta V$.
:::
::::

:::osservazione{#limite-ciclotrone titolo="Relativistische Grenze des Cyclotrons"}
Im Beispiel geht das Proton mit $v \approx 0{,}096\,c$ aus, so dass die klassische Mechanik gilt. Bei höheren Energien steigt die Umlaufbahnzeit mit Energie, wie durch Relativitätstheorie vorhergesagt, und das Ionen gelangt mit der Spannung an den Spalt aus der Phase. Dies begrenzt einen Zyklotron auf Protonenenergien von höchstens einigen Dutzend Megaelektronvolt. Cyclotrone werden in Krankenhäusern zur Herstellung radioaktiver Isotope und zur Protonen-Strahl-Krebs-Therapie verwendet.
:::

## Hall-Effekt

:::richiamo{titolo="Strom und Driftgeschwindigkeit"}
In einem Leiter, der $n$ Ladungsträger pro Volumeneinheit enthält, jeder mit Ladung von der Stärke $e$ und bewegt sich mit der Driftgeschwindigkeit $v_d$, der Strom durch einen Querschnitt der Fläche $A$ ist $I = n\, e\, v_d\, A$.
:::

::::teorema{#tensione-di-hall titolo="Hall-Effekt"}
Eine leitfähige Platte mit einer Breite von $w$ und einer Dicke von $s$, mit $n$ Ladeträgern pro Volumeneinheit, jede Modulladung $e$, wird durch den Strom $I$ entlang seiner Länge hindurchgestreckt und ist in ein homogenes Magnetfeld $\vec{B}$ senkrecht zur Platte eingetaucht. Dann wird zwischen den beiden Kanten der Platte ein Potentialdifferenz, die **Hallspannung**, festgestellt.
$$
\Delta V_H = \frac{I B}{n\, e\, s} .
$$
Dieses Phänomen wird als **Hall-Effekt** bezeichnet. Die Spannung ist in Metallen klein, wo $n$ sehr groß und in Halbleitern viel größer ist. Ein Kupferblech, mit $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$ und $s = 0{,}20\,\mathrm{mm}$, durch $10\,\mathrm{A}$ in einem Feld von $0{,}80\,\mathrm{T}$ geflogen, hat
$$
\Delta V_H = \frac{10 \cdot 0{,}80}{8{,}5 \cdot 10^{28} \cdot 1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{-4}}\,\mathrm{V} \approx 2{,}9 \cdot 10^{-6}\,\mathrm{V} .
$$
Für ein bekanntes Material ergibt das Messgerät $\Delta V_H$ den Wert $B$. **Hall-Sonden** verwenden dieses Prinzip zur Messung von Magnetfeldern.

::grafico{assi=0 uguale=1 poligoni="0,-1.1 6.4,-1.1 6.4,1.1 0,1.1" linee="-1.4,0 0,0;6.4,0 7.6,0" vettori="-1.3,0.25,-0.2,0.25,I;3,0,4.2,0,v;3,0,3,0.8,F;5,0.6,5,-0.4,Eₕ" punti="3,0,pieno" etichette="0.6,0.75,+;1.6,0.75,+;2.6,0.75,+;3.6,0.75,+;4.6,0.75,+;5.6,0.75,+;0.6,-0.95,−;1.6,-0.95,−;2.6,-0.95,−;3.6,-0.95,−;4.6,-0.95,−;5.6,-0.95,−;0.33,1.43,⊗;0.33,-1.77,⊗;1.83,1.43,⊗;1.83,-1.77,⊗;3.33,1.43,⊗;3.33,-1.77,⊗;4.83,1.43,⊗;4.83,-1.77,⊗;6.6,-0.6,w" xmin=-1.6 xmax=7.8 ymin=-2.1 ymax=2.1 titolo="Hall-Effekt mit positiven Ladungsträgern im Feld in die Zeichenebene hinein ($\otimes$). Die Lorentzkraft drängt die Ladungsträger zum oberen Rand. Er lädt sich positiv auf und das nach unten gerichtete Hall-Feld $\vec{E}_H$ entsteht"}

:::dimostrazione
Die Träger bewegen sich mit der Driftgeschwindigkeit $v_d$, senkrecht zu $\vec{B}$, entlang des Streifens, so dass sie eine magnetische Lorentzkraft von der Stärke $e\, v_d B$ erleben, die über die Breite des Streifens gerichtet ist. Die Träger sammeln sich daher entlang einer Kante, so dass eine Ladung des gegenüberliegenden Schildes entlang der anderen Kante. Diese Ladungen erzeugen ein elektrisches Feld $\vec{E}_H$ zwischen den Kanten, das **Hall-Feld**, das eine Kraft auf die Träger gegenüber der magnetischen Kraft ausübt. Ladung sammelt sich weiter, bis die beiden Kräfte gleich groß sind, also im Gleichgewicht
$$
e\, E_H = e\, v_d B
\quad\Longrightarrow\quad
E_H = v_d B .
$$
Das Hall-Feld ist über die Breite $w$ gleichmäßig, so dass die Spannung zwischen den Kanten $\Delta V_H = E_H\, w = v_d B w$ beträgt. Die Querschnittsfläche des Streifens beträgt $A = w s$, so dass das Verhältnis für die Driftgeschwindigkeit $v_d = \dfrac{I}{n\, e\, w s}$ ergibt. Ersetzen wird erreicht
$$
\Delta V_H = \frac{I}{n\, e\, w s} \cdot B w = \frac{I B}{n\, e\, s} .
$$
:::
::::

:::osservazione{#segno-dei-portatori titolo="Zeichen der Ladeträger"}
Bei gleicher Strömung bewegen sich positive Träger in Richtung des Stroms und negative in Richtung der Gegenrichtung. In Lorentz' Stärke $q\,\vec{v}_d \times \vec{B}$ entweder Zeichen ändern $q$ sei $\vec{v}_d$, so dass die Stärke hat *selbst* In beiden Fällen häufen sich die Träger an derselben Kante. Das Vorzeichen der Ladung an dieser Kante ist das Vorzeichen der Träger. In der Abbildung des Hall-Effekts ist der obere Rand positiv und mit größerem Potential, wenn die Träger positiv sind; wenn die Träger negativ sind, ist der obere Rand negativ und mit geringerem Potential. Das Vorzeichen der Spannung von Hall ergibt sich dann aus den Trägern. In Metallen wie Kupfer zeigt die Messung negative Träger, Elektronen; in Halbleitern des Typs $p$ zeigt positive Träger, so genannte *Lücken*.
:::
