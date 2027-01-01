---
titolo: "Ausfluss aus Öffnungen und Überfälle"
sommario: "Ausfluss durch scharfkantige Öffnungen unter Druck, Strahlkontraktion und Ausflussbeiwerte, große Öffnungen, Ausfluss unter Schützen und durch eingestaute Öffnungen, Behälterentleerung bei veränderlichem Wasserstand, scharf- und breitkronige Wehre, Düsen und Strahlleistung."
---

## Ausflussöffnungen und Strahleinschnürung

Die Ausflusslehre untersucht das Ausströmen einer Flüssigkeit durch eine Öffnung in der Wand eines Behälters oder eines Gerinnes. Als einzige hydraulische Größe ist dabei die oberwasserseitige Energiehöhe gegeben.

:::definizione{#luce titolo="Ausflussöffnung"}
Ein **Licht** ist eine Öffnung, die in der Wand oder dem Boden eines Behälters durchgeführt wird und durch die die Flüssigkeit in die Atmosphäre oder in ein anderes Behältnis gelangt. Die Ausflussöffnung wird als *a pulsierendes* bezeichnet, wenn seine Beilage vollständig unter dem freien Wasserspiegel der Bergflüssigkeit liegt, und *a tramazo*, wenn der freie Wasserspiegel die Ausflussöffnung schneidet, so dass die Flüssigkeit mit der freien Oberfläche in Kontakt mit der Atmosphäre herauskommt. Die Wand sagt man *dünn* wenn die Dicke der Ausflussöffnung weniger als etwa die Hälfte der Mindestlichtgröße beträgt, da die Flüssigkeit in diesem Fall nur an der inneren Ecke die Wand berührt; es heißt: *groß* wenn die Dicke größer ist, da die Vene dann an der Wand haften bleibt. Ein Schwenklicht ist *frei*, wenn es in die Atmosphäre abfällt und *gestoßen*, wenn es unter der freie Wasserspiegel eines zweiten Behälters abfällt.
:::

:::definizione{#vena-contratta titolo="Eingeschnürter Strahl"}
Die Lichtbahnen kommen aus allen Richtungen und sind nicht parallel zur Lichtachse, so dass die Vene auch nach dem Verlassen der Wand weiter schrumpft. Der Abschnitt, in dem die Verengung endet und die Strecken parallel werden, wird **Erfasster Abschnitt** genannt. Die Messungen haben eine Entfernung von der Wand von etwa der Hälfte der Mindestlichtgröße zu erreichen. In diesem Abschnitt sind die Strecken gerade und parallel, so dass die Verteilung der Druck auf den Abschnitt hydrostatisch ist; da der Strahl von der Atmosphäre umgeben ist, ist der relative Druck an jedem Punkt des Abschnittes, der geschlossen wird, nichts. Auf diesen beiden Tatsachen beruht die Berechnung des Umfangs.

::schema{solidi="-0.3,-0.4 5.3,-0.4 5.3,0 -0.3,0;-0.3,0 0,0 0,4.2 -0.3,4.2;5,0 5.3,0 5.3,1.15 5,1.15;5,1.65 5.3,1.65 5.3,4.2 5,4.2" acqua="0,0 5,0 5,3.8 0,3.8;5,1.15 5.6,1.24 7,1.2 7,1.5 5.6,1.56 5,1.65" pelo="0,5,3.8,pelo libero" tratteggi="5.6,0.9 5.6,1.9" frecce="6.1,1.37,6.9,1.37,v_c" quote="5 1.4,5 3.8,h,-0.7" etichette="6.5,2.1,sezione contratta" titolo="Bei einer scharfkantigen Öffnung unter Druck verengt sich der Strahl bis zum kleinsten Querschnitt etwa eine halbe Öffnungsweite hinter der Wand. Dort ist der Relativdruck null"}
:::

:::definizione{#coefficienti-di-efflusso titolo="Kontraktions-, Geschwindigkeits- und Ausflussbeiwert"}
$A$ bezeichnen die Öffnungsfläche, $A_c$ die Fläche am Venenkontrakta, $v_c$ die mittlere Geschwindigkeit dort und $h$ die Energiehöhe am Öffnungszentroid, gemessen von der vorgelagerten freien Oberfläche. Der **Koeffizient der Kontraktion**, **Geschwindigkeitskoeffizient** und **Ausflussbeiwert** sind definiert durch
$$
C_c = \frac{A_c}{A} ,
\qquad
C_v = \frac{v_c}{\sqrt{2 g h}} ,
\qquad
\mu = C_c\,C_v .
$$
Die erste Messung der Verengung der Vene, die zweite die Verringerung der Geschwindigkeit durch die Ablösung im Einlass und die dritte gruppiert die beiden Wirkungen. Bei den Ausflussöffnungenn in dünner, lebendiger Kantenwand sind alle drei weniger als $1$ und werden aus Labormessungen gewonnen. Die drei Koeffizienten sind durch den Bericht $\mu = C_c C_v$ gebunden, so dass zwei von ihnen folgen, und ein Test, bei dem der Umfang und der Durchmesser der behandelten Vene gemessen werden, bestimmt auch $C_v$.
:::

## Durchfluss durch eine kleine Öffnung

:::richiamo{titolo="Bernoulli-Gleichung für ein reales Fluid"}
Für den gleichmäßigen Durchfluss einer nichtkompressiblen Flüssigkeit zwischen zwei Abschnitten mit geraden, parallelen Stromlinien und Korrekturfaktor $\alpha = 1$,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H ,
$$
wobei $\Delta H \geq 0$ der Höhenverlust zwischen den vor- und nachgelagerten Abschnitten ist. Es wird auf das Thema über Bernoulli Theorem und die gesamte Last verwiesen.
:::

::::teorema{#portata-di-una-luce titolo="Durchfluss durch eine kleine Öffnung unter dem Wasserspiegel"}
Sowohl eine Schwenkleuchte mit einer Fläche von $A$, die in einer vertikalen dünnen Wand eines Behälters in konstanter Höhe betrieben wird, als auch die Luftentladung; und $h$ die Belastung auf dem Mittelpunkt der Ausflussöffnung und die vertikale Größe des kleinen Lichts im Vergleich zu $h$. Dann ist der Dungstrom wert
$$
Q = \mu\,A\,\sqrt{2 g h} .
$$
Die Formel wird in zwei Versen verwendet: mit $\mu$ von der Tabelle genommen gibt die Durchflußmenge einer zugewiesenen Leuchte, und mit der gemessenen Volumenstrom gibt der Lichtfaktor in der Prüfung. Für eine runde Leuchte mit einem Durchmesser von $D = 50\,\mathrm{mm}$ mit $h = 1{,}80\,\mathrm{m}$ und $\mu = 0{,}61$ ergibt sich $A = 1{,}96 \cdot 10^{-3}\,\mathrm{m^2}$, $\sqrt{2gh} = 5{,}94\,\mathrm{m/s}$ und $Q = 7{,}12\,\mathrm{L/s}$.

:::dimostrazione
Die Idee ist, Bernoullis Theorem zwischen dem freien Wasserspiegel und dem geschlossenen Abschnitt zu schreiben, wo der relative Druck nichts ist, und dann von der Geschwindigkeit in die Durchflußrate durch die beiden Koeffizienten zu wechseln.

Als Bezugsebene der Höhen ist die horizontale Ebene zu verwenden, die durch den Lichtschwerpunkt verläuft, und der Abschnitt $1$ über der freie Wasserspiegel des Behälters und der Abschnitt $2$, der mit dem geschlossenen Abschnitt zusammenfällt. Auf Abschnitt $1$ ergibt sich $z_1 = h$, außerdem $p_1 = 0$, weil der freie Wasserspiegel in Kontakt mit der Atmosphäre steht und $v_1 = 0$, weil der Stand konstant ist und die Tankfläche deutlich größer ist als die Öffnungsfläche; daher ist die gesamte Berglast $H_1 = h$. Im Abschnitt wird der relative Druck eingestellt, wie man gesehen hat, und die Ausflussöffnung ist klein, so nimmt man $z_2 = 0$ an allen Punkten und die Geschwindigkeit entspricht dem Mittelwert $v_c$; folgt $H_2 = \dfrac{v_c^2}{2g}$.

Bernoullis Gleichung zwischen den beiden Abschnitten gibt
$$
h = \frac{v_c^2}{2g} + \Delta H .
$$
Schreiben Sie den Verlust als Bruchteil der Energiehöhe durch Einstellung $\Delta H = \left(1 - C_v^2\right) h$ mit $0 < C_v < 1$, seit $0 \leq \Delta H < h$. Die Substitution ergibt $\dfrac{v_c^2}{2g} = C_v^2\,h$ oder
$$
v_c = C_v\sqrt{2 g h} ,
$$
die Definition des Geschwindigkeitskoeffizienten. Bei der Vena contracta ist die Geschwindigkeit gleich und normal zum Abschnitt, so dass die Durchflussrate gleich dem Abschnittsbereich mal die Geschwindigkeit:
$$
Q = A_c\,v_c = C_c A \cdot C_v \sqrt{2 g h} = \mu\,A\,\sqrt{2 g h} .
$$
:::
::::

:::osservazione{#valori-dei-coefficienti titolo="Experimentell bestimmte Beiwerte"}
Die drei Koeffizienten werden aus Labormessungen abgeleitet und hängen von der Lichtform, dem Verhältnis zwischen Lichtlast und Lichtgröße und der Anzahl der Reynolds ab. Für ein kreisförmige Öffnung in dünner Wand mit einer schmalen Kantenspitze und einer Belastung, die einigen Durchmessern entspricht, werden $C_c$ zwischen $0{,}61$ und $0{,}64$, $C_v$ zwischen $0{,}96$ und $0{,}99$ und $\mu$ zwischen $0{,}59$ und $0{,}63$; in den Berechnungen $\mu = 0{,}61$ angenommen, sofern nicht anders angegeben. Ein verstopfter Einlass unterdrückt die Kontraktion, also ist es $C_c = 1$ und $\mu = C_v \approx 0{,}97$; ein addiktives Rohr, das im Inneren des Behälters vorrückt, verstärkt die Kontraktion und bringt $\mu$ um $0{,}50$. Die Werte bleiben konstant, solange das Bewegungsverhalten in der Vene turbulent ist, d. h. für Reynolds-Zahlen im Abschnitt über $10^4$.
:::

:::osservazione{#traiettoria-del-getto titolo="Strahlbahn und Messung des Geschwindigkeitsbeiwerts"}
Neben dem Abschnitt, der den Strahl behandelt, ist nur Gewicht, daher, bei vernachlässigbarem Luftwiderstand, seine Partikel beschreiben Parabolwege. Mit der Herkunft in der Mitte des Abschnittes, der horizontalen Achse $x$ und der Achse $y$ nach unten, ist die Strömung ein schweres, horizontal mit Geschwindigkeiten $v_c$ geworfen:
$$
\begin{cases}
x = v_c\,t \\[4pt]
y = \dfrac{1}{2}\,g\,t^2
\end{cases}
$$
Die Zeit zu beenden gibt $y = \dfrac{g\,x^2}{2\,v_c^2}$, so
$$
v_c = x\,\sqrt{\frac{g}{2\,y}} .
$$
Die Koordinaten eines Strahlpunkts werden daher $v_c$ und, wie bekannt, der Geschwindigkeitskoeffizient $C_v = \dfrac{v_c}{\sqrt{2gh}}$ gemessen. Dies ist der einfachste Weg, um $C_v$ im Labor zu bestimmen, da es nicht erforderlich ist, den Durchmesser der transplantierten Vene zu messen.
:::

## Große Ausflussöffnungen

Wenn die Lichthöhe mit der Last vergleichbar ist, ändert sich die theoretische Geschwindigkeit $\sqrt{2gy}$ von der Oberkante zum unteren Rand, so dass der Volumenstrom durch die Integration auf die Lichthöhe erreicht wird.

::::teorema{#luce-di-grandi-dimensioni titolo="Durchfluss durch eine große Rechtecköffnung"}
Sowohl eine rechteckige Flügelleuchte in der vertikalen dünnen Wand, Breite $b$, mit der Oberkante der Tiefe $h_1$ und unter der Tiefe $h_2$ unter dem freien Wasserspiegel des Berges, und $\mu$ seine Volumenstromzahl. Dann gilt
$$
Q = \frac{2}{3}\,\mu\,b\,\sqrt{2g}\,\left(h_2^{\frac{3}{2}} - h_1^{\frac{3}{2}}\right) .
$$
Die Formel gilt für untere Tore und hohe Öffnungen in Dämmen, für die die Näherung der kleinen Öffnungen unzureichend genau ist. Für $b = 1{,}00\,\mathrm{m}$, $h_1 = 0{,}50\,\mathrm{m}$, $h_2 = 1{,}50\,\mathrm{m}$ und $\mu = 0{,}62$ ergibt sich $Q = 2{,}72\,\mathrm{m^3/s}$ gegenüber $2{,}75\,\mathrm{m^3/s}$ der Formel für kleine Ausflussöffnungen.

::schema{solidi="-3.3,-0.4 0.3,-0.4 0.3,0 -3.3,0;-3.3,0 -3,0 -3,4.4 -3.3,4.4;0,0 0.3,0 0.3,1 0,1;0,3 0.3,3 0.3,4.4 0,4.4" acqua="-3,0 0,0 0,4 -3,4" pelo="-3,0,4,pelo libero" frecce="0,3,0.6,3,;0,2.5,0.74,2.5,;0,2,0.85,2,;0,1.5,0.95,1.5,;0,1,1.04,1,√(2gy)" quote="0 3,0 4,h_1,-0.5;0 1,0 4,h_2,-1.4" titolo="Bei einer großen Öffnung steigt die theoretische Geschwindigkeit $\sqrt{2 g y}$ mit der Tiefe $y$. Der Durchfluss ergibt sich aus der Summe der Beiträge waagerechter Streifen"}

:::dimostrazione
Teilen Sie die Öffnung in horizontale Streifen dünn genug, um als kleine Öffnungen zu behandeln, dann fügen Sie ihre Beiträge.

Betrachten Sie den Streifen zwischen den Tiefen $y$ und $y + dy$: sein Bereich ist $b\,dy$ und die Belastung auf seinem Schwerpunkt ist $y$, wenn nicht unendlich, also ist der Durchfluss, der durch ihn fließt,
$$
dQ = \mu\,b\,\sqrt{2 g y}\;dy .
$$
Verwenden Sie die gleiche $\mu$ für alle Streifen, weil Kontraktion hängt von der Form der Kante und nicht von ihrer Tiefe. Die Integration zwischen den Tiefen der beiden Kanten ergibt
$$
Q = \int_{h_1}^{h_2} \mu\,b\,\sqrt{2 g y}\;dy
= \mu\,b\,\sqrt{2g}\,\left[\frac{2}{3}\,y^{\frac{3}{2}}\right]_{h_1}^{h_2}
= \frac{2}{3}\,\mu\,b\,\sqrt{2g}\,\left(h_2^{\frac{3}{2}} - h_1^{\frac{3}{2}}\right) .
$$
:::
::::

:::osservazione{#errore-luce-piccola titolo="Wann gilt eine Ausflussöffnung als klein?"}
$a = h_2 - h_1$ sei die Öffnungshöhe, $h_G = \dfrac{h_1 + h_2}{2}$ der Zentrioidkopf und $\varepsilon = \dfrac{a}{2\,h_G}$. Das Verhältnis der exakten Ableitung zu der durch die Näherung der kleinen Brennelemente angegebenen
$$
\frac{Q}{\mu\,b\,a\,\sqrt{2 g h_G}}
= \frac{(1 + \varepsilon)^{\frac{3}{2}} - (1 - \varepsilon)^{\frac{3}{2}}}{3\,\varepsilon}
= 1 - \frac{\varepsilon^2}{24} - \frac{\varepsilon^4}{128} - \dots
$$
Daher ist die Formel für kleine Ausflussöffnungen überschätzt die Durchflussrate von etwa $\dfrac{\varepsilon^2}{24}$. Bei einer hohen Lichtstärke beträgt die Hälfte der Belastung auf dem Schwerpunkt $\varepsilon = 0{,}25$ und die Abweichung $0{,}26\%$; bei einer hohen Lichtstärke beträgt die Belastung $\varepsilon = 0{,}75$ und die Abweichung $2\%$. Solange also die Lichthöhe geringer ist als die Belastung auf dem Schwerpunkt, bleibt der Abstand bei etwa einem Prozent, und in diesem Bereich wird die einfachste Formel verwendet.
:::

## Abfluss unter einem Schütz und rückgestauter Ausfluss

:::definizione{#efflusso-sotto-paratoia titolo="Abfluss unter einem ebenen Schütz"}
Eine vertikale flache Schütztafel, die um $a$ auf dem Boden eines rechteckigen Kanals $b$ breit angehoben wird, hinterlässt eine Ausflussöffnung von Fläche $A = b\,a$. Wenn die nachgeschaltete freie Fläche unterhalb der unteren Kante des Tors bleibt, ist die Durchflussrate **frei** und wird durch
$$
Q = \mu\,b\,a\,\sqrt{2 g h} ,
$$
wobei $h$ die vom Boden gemessene Höhe des Bergwassers und $\mu$ der Durchflussbeiwert der Schütztafel ist, zwischen $0{,}55$ und $0{,}60$ bei $\dfrac{a}{h}$ weniger als $\dfrac{1}{3}$. Im Tal der Schlosswand kreist die Vene senkrecht ab und erreicht die Höhe $a_c = C_c\,a$ mit $C_c$ um $0{,}61$: in diesem Abschnitt ist die Zahl der Froude größer als einer, so dass der Abfluss schießend ist, und die Verbindung mit dem Talstrom erfolgt durch einen hydraulischen Highlight. Es wird auf das Thema der Profile der ständigen Bewegung und der hydraulischen Wechselsprung verwiesen.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;2.9,0.5 3.1,0.5 3.1,2.9 2.9,2.9" acqua="0,0 2.9,0 2.9,2.2 0,2.2;2.9,0 3.1,0.5 3.5,0.33 6,0.28 6,0 3.1,0" pelo="0,2.9,2.2,;3.9,5.1,0.28," tratteggi="3.5,0 3.5,0.75" frecce="3.9,0.14,4.8,0.14,v_c" etichette="5.3,0.6,a_c" quote="3 0,3 0.5,a,-0.45;0 0,0 2.2,h,-0.5" titolo="Beim freien Ausfluss unter einem ebenen Schütz zieht sich der Strahl auf die Höhe $a_c = C_c\,a$ zusammen"}
:::

::::teorema{#luce-rigurgitata titolo="Durchfluss durch eine rückgestaute Öffnung"}
Sowohl eine Ausflussöffnung von Fläche $A$ und Volumenstrom $\mu$, die in der Wand, die zwei Behälter trennt und vollständig von beiden Seiten untergetaucht, und $\Delta h$ der Höhenunterschied zwischen den beiden freien Wasserspiegeln praktiziert. Dann gilt
$$
Q = \mu\,A\,\sqrt{2 g\,\Delta h} .
$$
Der Ausdruck hat die gleiche Form wie für die freie Durchflussrate, wobei der Unterschied in den freien Oberflächenhöhen die Energiehöhe am Zentrioid ersetzt. Es gilt für Öffnungen zwischen Tanks, untergetauchten Schleusentoren und Durchgängen, die Becken verbinden.

::schema{solidi="-0.35,-0.4 9.35,-0.4 9.35,0 -0.35,0;-0.35,0 0,0 0,3.6 -0.35,3.6;9,0 9.35,0 9.35,3.6 9,3.6;4.4,0 4.6,0 4.6,0.8 4.4,0.8;4.4,1.2 4.6,1.2 4.6,3.6 4.4,3.6" acqua="0,0 4.4,0 4.4,3 0,3;4.6,0 9,0 9,1.8 4.6,1.8;4.4,0.8 4.6,0.8 4.6,1.2 4.4,1.2" pelo="0,4.4,3,;4.6,9,1.8," tratteggi="4.6,3 7.6,3" frecce="4.1,1,5.2,1,v_c" quote="7 1.8,7 3,Δh,0.6" titolo="Bei einer eingestauten Öffnung hängt der Durchfluss vom Höhenunterschied $\Delta h$ zwischen den Wasserspiegeln ab"}

:::dimostrazione
Man schreibt Bernoullis Theorem zwischen einem Punkt $1$ des freien Oberwasserspiegels und dem $2$-Abschnitt der Vene, die etwas über die Ausflussöffnung hinaus genommen wird, mit der Bezugsebene, die durch den Schwerpunkt der Ausflussöffnung hindurchgeht.

Im Abschnitt "Bearbeitung" sind die Strecken gerade und parallel, so dass die Verteilung der Drucke auf diesem Abschnitt hydrostatisch ist. Die Vene ist in die Talflüssigkeit eingetaucht, die sich in der Umgebung der Ausflussöffnung praktisch in Ruhe befindet, so dass der Druck im umschlossenen Abschnitt der hydrostatische Druck des Talgefäßes ist: mit $h_v$ wird die Belastung des freien Unterwasserspiegels auf dem Schwerpunkt der Ausflussöffnung angegeben, ergibt sich $\dfrac{p_2}{\gamma} = h_v$ und $z_2 = 0$. Mit $h_m$ zeigt das Buch Bernoullis, wie bei freiem Licht, die Last des freien Oberwasserspiegels an
$$
h_m = h_v + \frac{v_c^2}{2g} + \Delta H .
$$
Platz $\Delta h = h_m - h_v$ und ausgedrückt Verlust als $\Delta H = \left(1 - C_v^2\right)\Delta h$, folgt $v_c = C_v\sqrt{2 g\,\Delta h}$, dann
$$
Q = A_c\,v_c = \mu\,A\,\sqrt{2 g\,\Delta h} .
$$
:::
::::

:::attenzione
In der Formel eines aufstoßenden Lichts ist die Last der *Höhenunterschied* zwischen den beiden freien Wasserspiegeln, nicht die Tiefe der Ausflussöffnung unter dem freien Oberwasserspiegel.

Bei zwei Behältern mit freiem Wasserspiegel bei $4{,}00\,\mathrm{m}$ und $2{,}50\,\mathrm{m}$ über dem Schwerpunkt einer Fläche von $A = 0{,}0314\,\mathrm{m^2}$ und $\mu = 0{,}60$ ergibt sich ein Wert von $\Delta h = 1{,}50\,\mathrm{m}$ und $Q = 102\,\mathrm{L/s}$. Mit $4{,}00\,\mathrm{m}$ würde man $167\,\mathrm{L/s}$, das ist der Lichtdurchfluss, wenn es in die Atmosphäre abgeladen wird.
:::

## Behälterentleerung bei veränderlichem Wasserstand

:::richiamo{titolo="Differenzialgleichungen mit trennbaren Variablen"}
Betrachten Sie $\dfrac{dh}{dt} = f(h)$ mit $f$ kontinuierlich und nicht Null auf das Intervall der Zinsen. Trennen Sie die Variablen und integrieren Sie von der ersten Minute auf Ebene $h_0$ bis Zeit $t$ auf Ebene $h$ zu erhalten
$$
t = \int_{h_0}^{h} \frac{ds}{f(s)} .
$$
Siehe auch das Thema "Differenzgleichungen der Analyse 1."
:::

::::teorema{#svuotamento titolo="Entleerungszeit eines prismatischen Behälters"}
Sowohl ein konstanter, nicht angetriebener, $\Omega$-Prismatik-Raumtank mit einer Fläche von $A$ und einem Durchflussfaktor von $\mu$, der auf dem Boden oder in der Wand praktiziert wird, als auch $h$ die Belastung auf dem Schwerpunkt der Ausflussöffnung. Wenn die Last von $h_0$ auf $h_1$, mit $0 \leq h_1 < h_0$, erhöht, ist die erforderliche Zeit
$$
t = \frac{2\,\Omega\left(\sqrt{h_0} - \sqrt{h_1}\right)}{\mu\,A\,\sqrt{2g}} .
$$
Die Abflusszeit variiert direkt mit dem Tankplanbereich und umgekehrt mit dem Öffnungsbereich. Für vollständige Entleerung, Set $h_1 = 0$, was $t = \dfrac{2\,\Omega\sqrt{h_0}}{\mu A \sqrt{2g}}$ ergibt.

::schema{solidi="-0.3,0 0,0 0,4 -0.3,4;3,0 3.3,0 3.3,4 3,4;-0.3,-0.3 1.3,-0.3 1.3,0 -0.3,0;1.7,-0.3 3.3,-0.3 3.3,0 1.7,0" acqua="0,0 3,0 3,2.6 0,2.6;1.3,0 1.7,0 1.64,-1.4 1.36,-1.4" pelo="0,3,2.6," tratteggi="0,3.4 3,3.4" quote="3 0,3 2.6,h(t),0.6" etichette="1.5,3.6,h_0;1.5,-1.75,Q = μA√(2gh)" titolo="Bei der Entleerung mit sinkendem Wasserstand nehmen die Druckhöhe über der Öffnung und damit der Ausfluss mit der Zeit ab"}

:::dimostrazione
Da der Wasserstand langsam fällt, behandeln Sie den Fluss als stetig in jedem Augenblick und schreiben Sie eine Volumenbilanz für den Tank.

Die Strömung wird *graduell variiert* genannt: Der Dungdurchsatz wird mit der Formel der Ausflussöffnung bei der Last $h$ dieses Moments, d.h. $Q = \mu A \sqrt{2 g h}$, berechnet. Die Voraussetzung ist erfüllt, wenn die Öffnungsfläche deutlich kleiner ist als die Fläche im Tank, denn dann ist die Geschwindigkeit, mit der der freie Wasserspiegel fällt, vernachlässigbar im Vergleich zu der im Licht, und der kinetische Begriff des Berges bleibt wie bei der konstanten Ebene.

Während $dt$ verlässt ein Volumen $Q\,dt$ die Öffnung und der Pegel sinkt um $-dh$, mit $dh < 0$. Das Durchflussratevolumen entspricht dem Volumen, das aus dem Tank verloren geht, also
$$
\Omega\,(-dh) = \mu\,A\,\sqrt{2 g h}\;dt .
$$
Trennen von Variablen und Integration zwischen den beiden Köpfen ergibt:
$$
t = \frac{\Omega}{\mu A \sqrt{2g}}\int_{h_1}^{h_0} \frac{dh}{\sqrt{h}}
= \frac{\Omega}{\mu A \sqrt{2g}}\Big[\,2\sqrt{h}\,\Big]_{h_1}^{h_0}
= \frac{2\,\Omega\left(\sqrt{h_0} - \sqrt{h_1}\right)}{\mu A \sqrt{2g}} .
$$
:::
::::

:::osservazione{#portata-media-svuotamento titolo="Mittlerer Durchfluss während der Entleerung"}
Daraus folgt, dass die mittlere Durchflussrate über das Entleerungsintervall das arithmetische Mittel der Anfangs- und Enddurchflussraten ist:
$$
Q_m = \frac{\Omega\left(h_0 - h_1\right)}{t}
= \frac{\mu A \sqrt{2g}\left(h_0 - h_1\right)}{2\left(\sqrt{h_0} - \sqrt{h_1}\right)}
= \frac{\mu A \sqrt{2g}\left(\sqrt{h_0} + \sqrt{h_1}\right)}{2}
= \frac{Q_0 + Q_1}{2} ,
$$
Wo $h_0 - h_1 = \left(\sqrt{h_0} - \sqrt{h_1}\right)\left(\sqrt{h_0} + \sqrt{h_1}\right)$ angewendet wurde. Bei der vollständigen Entleerung ergibt sich $Q_m = \dfrac{Q_0}{2}$, so dass die Zeit doppelt so hoch ist wie bei der Beibehaltung des Durchflusses beim ursprünglichen Wert. Der Bericht dient als Steuerung einer Entleerung Berechnung, da das freigegebene Volumen geteilt durch die Zeit den Durchschnitt der beiden Durchgänge geben muss.
:::

:::esempio{titolo="Entleerung eines Beckens"}
Ein prismatischer Bereich in der Anlage $\Omega = 10{,}0\,\mathrm{m^2}$ hat ein rundes Grundlicht mit Durchmesser $D = 100\,\mathrm{mm}$ mit $\mu = 0{,}60$, und der Anfangsgrad ist $h_0 = 2{,}50\,\mathrm{m}$ auf dem Schwerpunkt der Ausflussöffnung. Das gibt $A = 7{,}85 \cdot 10^{-3}\,\mathrm{m^2}$ und $\mu A \sqrt{2g} = 0{,}0209\,\mathrm{m^{5/2}/s}$, also
$$
t = \frac{2 \cdot 10{,}0 \cdot \sqrt{2{,}50}}{0{,}0209}\,\mathrm{s} = 1515\,\mathrm{s} \approx 25\,\mathrm{min} .
$$
Die Anfangsdurchfluss beträgt $Q_0 = 0{,}0209 \cdot \sqrt{2{,}50} = 33{,}0\,\mathrm{L/s}$ und die mittlere Durchflussrate ist $16{,}5\,\mathrm{L/s}$, die mit dem Volumen $25{,}0\,\mathrm{m^3}$ geteilt durch $1515\,\mathrm{s}$ übereinstimmt.
:::

:::osservazione{#travaso titolo="Überströmen zwischen zwei Behältern"}
Es sind zwei prismatische Tanks von Flächen in der Anlage $\Omega_1$ und $\Omega_2$, die mit einem untergetauchten Licht von Fläche $A$ und Koeffizient $\mu$ verbunden sind. Der Höhenunterschied $\Delta$ zwischen den freien Wasserspiegeln nimmt ab, weil der erste Tank abfällt und der zweite im Bereich $dt$ aufsteigt
$$
-d\Delta = \frac{Q\,dt}{\Omega_1} + \frac{Q\,dt}{\Omega_2} ,
\qquad
Q = \mu A \sqrt{2 g\,\Delta} .
$$
Trennen von Variablen und Integration gibt
$$
t = \frac{2\left(\sqrt{\Delta_0} - \sqrt{\Delta_1}\right)}{\mu A \sqrt{2g}\left(\dfrac{1}{\Omega_1} + \dfrac{1}{\Omega_2}\right)} ,
$$
die auf die Entleerungsmethode reduziert wird, wenn der zweite Behälter so groß ist, dass er den konstanten Wert, d. h. $\Omega_2 \to \infty$, aufrechterhält. Das Volumen, das durch die Erhöhung des Höhenunterschieds von $\Delta_0$ auf $\Delta_1$ fließt, beträgt $V = \dfrac{\Omega_1\,\Omega_2}{\Omega_1 + \Omega_2}\left(\Delta_0 - \Delta_1\right)$: Der erste Tank sinkt um $\dfrac{V}{\Omega_1}$, der zweite um $\dfrac{V}{\Omega_2}$ und die Summe der beiden Bewegungen ist die Verringerung des Höhenunterschieds.
:::

## Scharfkantige Überfälle

:::definizione{#stramazzo titolo="Überfall"}
Ein **Strack** ist eine Ausflussöffnung, dessen obere Beilage geöffnet ist, d. h. eine Schwelle, die die Flüssigkeit mit der freien Oberfläche in Kontakt mit der Atmosphäre überschreitet. Der obere Rand der Schwelle wird *Ziege* genannt und die Vene, die sie überschreitet, wird *Säureblatt* genannt. Die **Belastung auf dem Überfall** $h$ ist die Höhe des freien Wasserspiegels über dem Wimpern, gemessen am Vorhang, in einem Abstand von einigen Belastungen von der Schwelle, wo der freie Wasserspiegel noch nicht durch den Stromaufruf gesenkt wird. Der Überfall wird *in dünner Wand* genannt, wenn die Klinge nur am Rand der Schwelle berührt; in diesem Fall hängt der Volumenstrom von der Last allein ab, so dass der Überfall in dünner Wand als Durchflussmesser in Kanälen und Labors verwendet wird.
:::

::::teorema{#stramazzo-rettangolare titolo="Durchfluss über einen scharfkantigen Rechtecküberfall"}
Betrachten Sie ein rechteckiges scharfes, gekrachtes Wehr in einer dünnen vertikalen Platte mit einem horizontalen Kamm von $b$, Energiehöhe $h$ und einem belüfteten Napf, so dass Luft unter dem Wasserblatt eindringen kann. Dann gilt
$$
Q = \mu\,b\,h\,\sqrt{2 g h} ,
$$
mit einem Volumenstrom von $\mu$, um $0{,}42$. Dies ist die **Formulierung von Bazin**, die zur Berechnung des Volumenstromes einer zugewiesenen Schwelle und in den Laboratorien zur Messung eines Volumenstromes durch das Lesen der Last allein verwendet wird. $b = 1{,}00\,\mathrm{m}$, $h = 0{,}20\,\mathrm{m}$ und $\mu = 0{,}42$ betrug $Q = 0{,}166\,\mathrm{m^3/s}$.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;2.9,0 3.1,0 3.1,1.5 2.9,1.5" acqua="0,0 2.9,0 2.9,2.1 0,2.1;2.9,2.1 3.3,2.0 3.7,1.6 3.95,1.05 4.1,0.35 4.15,0 3.65,0 3.6,0.55 3.4,1.1 3.2,1.42 3.1,1.5" pelo="0,2.9,2.1," tratteggi="2.0,2.1 4.6,2.1;2.0,1.5 4.6,1.5" quote="3 1.5,3 2.1,h,-0.55;3 0,3 1.5,p,-1.15" etichette="5.1,1.2,lama stramazzante" titolo="Beim scharfkantigen Rechteckwehr misst man die Überfallhöhe $h$ oberhalb des Absenkbereichs über der Wehrkrone der Höhe $p$"}

:::dimostrazione
Wiederholen Sie die groß-Orifice Ableitung, wobei die obere Kante an der freien Oberfläche, so $h_1 = 0$ und $h_2 = h$.

Der Streifen zwischen Tiefen $y$ und $y + dy$ unter der freien Oberfläche trägt $dQ = \mu'\,b\,\sqrt{2 g y}\;dy$ bei, daher
$$
Q = \mu'\,b\,\sqrt{2g}\int_0^{h} \sqrt{y}\;dy
= \frac{2}{3}\,\mu'\,b\,\sqrt{2g}\;h^{\frac{3}{2}}
= \frac{2}{3}\,\mu'\,b\,h\,\sqrt{2 g h} ,
$$
Die Einstellung $\mu = \dfrac{2}{3}\,\mu'$ gibt den angegebenen Ausdruck an. Die Ableitung erklärt die Form des Ausdrucks, insbesondere seine Abhängigkeit von der $\dfrac{3}{2}$ Leistung der Energiehöhe. $\mu$ wird gemessen, weil die Nappe Kurve stromlinienförmig und die Druckverteilung nicht hydrostatisch ist.
:::
::::

:::osservazione{#coefficiente-bazin titolo="Ausflussbeiwert von Rechtecküberfällen"}
Der Koeffizient $\mu$ wird aus Labormessungen gewonnen. Bazin repräsentierte seine Messungen durch
$$
\mu = 0{,}405 + \frac{0{,}003}{h} ,
$$
gültig bei $h$ in Metern für Ladungen zwischen $0{,}05$ und $0{,}60\,\mathrm{m}$ und der Schwelle hoch zur Last, und bei einer zweiten Korrektur, die die Höhe $p$ der Schwelle am Kanalboden berücksichtigt. Für $h = 0{,}20\,\mathrm{m}$ gibt die Formel $\mu = 0{,}420$. Wenn der Überfall nicht die gesamte Breite des Kanals einnimmt, wird die Klinge auch seitlich zusammengezogen, so dass bei der Berechnung die reduzierte Breite von $b - 0{,}2\,h$ nach Francis oder ein geringerer Koeffizient aus den Tabellen verwendet wird.
:::

::::teorema{#stramazzo-triangolare titolo="Durchfluss über einen Dreiecküberfall"}
Betrachten Sie ein scharfes Dreieckswerk mit seinem Vertex nach unten, eine vertikale Mittellinie, Kerbwinkel $\theta$ und Energiehöhe $h$ gemessen vom Vertex. Dann gilt
$$
Q = \frac{8}{15}\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\;h^{\frac{5}{2}} .
$$
Dies ist die **Formulierung von Thomson**. Für $\theta = 90^\circ$, d.h. $\tan\dfrac{\theta}{2} = 1$, und $\mu = 0{,}60$ wird die aktuelle Nutzungsform $Q = 1{,}42\,h^{\frac{5}{2}}$ mit $Q$ in $\mathrm{m^3/s}$ und $h$ in Metern, für $h = 0{,}15\,\mathrm{m}$ ergibt sie $Q = 12{,}4\,\mathrm{L/s}$.

::schema{solidi="0,0 3,0 3,0.6 0.6,3 0,3;3,0 6,0 6,3 5.4,3 3,0.6" acqua="3,0.6 4.8,2.4 1.2,2.4" pelo="1.2,4.8,2.4," tratteggi="-0.5,0.6 3,0.6;-0.5,2.4 1.2,2.4" quote="0 0.6,0 2.4,h,-0.55" etichette="3,1.05,θ" titolo="Thomson-Dreieckswehr von unterstrom. Die Überfallhöhe $h$ misst man ab der Dreiecksspitze. Die Öffnungsbreite nimmt mit der Höhe zu"}

:::dimostrazione
In einer Tiefe von $y$ unterhalb der Oberfläche hat die Öffnung eine Breite von $2\,(h - y)\tan\dfrac{\theta}{2}$, da die Dreiecksseiten am Scheitel in der Tiefe von $h$ beginnen. Der Streifen zwischen $y$ und $y + dy$ trägt dazu bei
$$
dQ = 2\,\mu\,(h - y)\,\tan\frac{\theta}{2}\,\sqrt{2 g y}\;dy ,
$$
Die Integration zwischen $0$ und $h$ mit $\displaystyle\int_0^h (h - y)\sqrt{y}\;dy = \frac{2}{3}h^{\frac{5}{2}} - \frac{2}{5}h^{\frac{5}{2}} = \frac{4}{15}h^{\frac{5}{2}}$ ergibt
$$
Q = 2\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\cdot\frac{4}{15}h^{\frac{5}{2}}
= \frac{8}{15}\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\;h^{\frac{5}{2}} .
$$
:::
::::

## Überfälle zur Durchflussmessung

:::osservazione{#sensibilita-stramazzi titolo="Wahl des Überfalls und Messempfindlichkeit"}
Beide Formeln haben die Form $Q = k\,h^{n}$, mit $n = \dfrac{3}{2}$ für das rechteckige Wehr und $n = \dfrac{5}{2}$ für das Dreieckswehr. Unterschiedlichkeit ergibt
$$
\frac{dQ}{Q} = n\,\frac{dh}{h} ,
$$
Ein Fehler $dh$ bei der Lastablese führt daher zu einem relativen Fehler bei der Last, je geringer die Last ist. Bei gleichem Umfang arbeitet der dreieckige Überfall mit einer höheren Last, und das ausgleicht seinen höchsten Exponenten. Für $Q = 85\,\mathrm{L/s}$ erfordert ein Bazin-Racker mit $b = 0{,}80\,\mathrm{m}$ und $\mu = 0{,}42$ $h = 0{,}148\,\mathrm{m}$, während ein Thomson-Racker mit $\theta = 90^\circ$ $h = 0{,}324\,\mathrm{m}$ benötigt; mit einem Lesefehler von $1\,\mathrm{mm}$ beträgt der Durchflussfehler $1{,}0\%$ im ersten Fall und $0{,}77\%$ im zweiten Fall. Deshalb ist der Dreiecks-Racker lieber als kleine Gänge.

::grafico{f="1.860368*x^1.5;0.01417423*x^2.5" xmin=0 xmax=42 ymin=0 ymax=500 nomi="h,Q" punti="30,305.7,pieno;30,69.9,pieno" titolo="Abflusskurven mit Überfallhöhe $h$ in Zentimetern und Durchfluss $Q$ in Litern pro Sekunde für ein Rechteckwehr mit $b = 1{,}00\,\mathrm{m}$ und $\mu = 0{,}42$ (farbig) und ein Dreieckswehr mit $\theta = 90^\circ$ und $\mu = 0{,}60$ (gestrichelt). Bei $h = 30\,\mathrm{cm}$ betragen die Abflüsse $306\,\mathrm{L/s}$ und $69{,}9\,\mathrm{L/s}$"}
:::

:::attenzione
Die Last wird vorn gemessen, mindestens viermal vom Rand entfernt. Über der Schwelle wird der freie Wasserspiegel bereits durch den Stromaufruf gesenkt, sodass eine zu nahe an der Schwelle abgelesene Lektüre eine geringere Belastung als die eigentliche verursacht.

Für einen Bazin-Rüpel mit $b = 1{,}00\,\mathrm{m}$ und echtem Last $0{,}20\,\mathrm{m}$ ist der Durchfluss $0{,}166\,\mathrm{m^3/s}$, während eine $0{,}17\,\mathrm{m}$-Lese würde $0{,}130\,\mathrm{m^3/s}$, mit einem Fehler $22\%$.
:::

## Breitkronige Überfälle und Schwellen

:::richiamo{titolo="Grenztiefe"}
In einem rechteckigen Kanal der Breite $b$, der Durchflussrate $Q$ trägt, erreicht die spezifische Energie $E = h + \dfrac{Q^2}{2 g b^2 h^2}$ ein Minimum in der Grenztiefe
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} ,
$$
mit der Froude-Nummer $1$, Geschwindigkeit ist $\sqrt{g\,h_c}$ und $E_{\min} = \dfrac{3}{2}\,h_c$. Siehe Kapitel über den offenen Kanalfluss und spezifische Energie.
:::

::::teorema{#stramazzo-parete-grossa titolo="Durchfluss über einen breitkronigen Überfall"}
Sowohl eine horizontale Schwelle von $b$ Breite und Dicke größer als etwa das Dreifache der Last, mit dem freien Oberwasserspiegel auf der Höhe $H$ über der Schwelle und der vernachlässigbaren Höhengeschwindigkeit. Wenn die Verluste vernachlässigt werden und der Strom an der Schwelle den kritischen Zustand erreicht, ist der Durchfluss
$$
Q = \left(\frac{2}{3}\right)^{\frac{3}{2}} b\,\sqrt{g}\;H^{\frac{3}{2}} = 0{,}385\,b\,H\,\sqrt{2 g H} .
$$
Der Koeffizient $0{,}385$ entspricht dem, der an den Schwellen mit lebendigen Kanten gemessen wird, so dass das Ergebnis auch in der experimentellen Form $Q = \mu\,b\,H\sqrt{2 g H}$ mit $\mu$ zwischen $0{,}35$ und $0{,}40$ nach der Form des Wimperns verwendet wird. Für $b = 1{,}50\,\mathrm{m}$ und $H = 0{,}40\,\mathrm{m}$ ergeben $Q = 0{,}647\,\mathrm{m^3/s}$ und $h_c = 0{,}267\,\mathrm{m}$.

:::dimostrazione
Die Nappe greift wieder auf den Kamm, so dass die Strömungen sind gerade und parallel und der Fluss hat einen Rechteckquerschnitt der Breite $b$ und Tiefe $h$. Bei vernachlässigbaren Verlusten und vorgelagertem Geschwindigkeitshöhe wird die spezifische Energie im Verhältnis zum Kamm konserviert und entspricht $E = H$.

Der Strom fließt langsam bis schnell über die Schwelle, so dass im Absatz der kritische Zustand erreicht wird, in dem die spezifische Energie minimal ist. Von $E_{\min} = \dfrac{3}{2}h_c$ und $E = H$ dann folgen $h_c = \dfrac{2}{3}H$. Im kritischen Zustand ist die Geschwindigkeit $\sqrt{g\,h_c}$ wert, also
$$
Q = b\,h_c\sqrt{g\,h_c} = b\,\sqrt{g}\left(\frac{2}{3}H\right)^{\frac{3}{2}} .
$$
Der Vergleich mit der Form $\mu\,b\,H\sqrt{2 g H}$ gibt schließlich $\mu = \dfrac{1}{\sqrt{2}}\left(\dfrac{2}{3}\right)^{\frac{3}{2}} = 0{,}385$.
:::
::::

:::osservazione{#soglie titolo="Schwellen und Wehre"}
Eine große Wandschwelle, die die gesamte Breite eines Kanals erfasst, setzt den Volumenstrom in Abhängigkeit von der einzigen Höhe des Berges voraus, bis die Talebene niedrig genug ist, um die Schwelle nicht zu ertrinken; deshalb werden die Schwellen als Kontrollquerschnitte in den Kanälen und als Meßorgane in den Anlagen verwendet. Die Form der Wimper ändert den Koeffizienten: Eine Schwelle mit lebendigen Kanten gibt $\mu \approx 0{,}385$, eine abgerundete Wimper reduziert die Ablösung am Eingang und führt $\mu$ zu $0{,}40$, während die Profile der Flusswege höher sind. Wenn die Talebene über den Rand steigt, wird die Schwelle *ertrunken* genannt und die Durchflussrate hängt auch vom Talstand ab, so dass die Schwelle nicht mehr ein Kontrollbereich ist.
:::

## Düsen und Strahlleistung

::::teorema{#potenza-del-getto titolo="Leistung eines Strahls"}
Sowohl ein Strahl mit $Q$ Durchflussrate mit gleichmäßiger Geschwindigkeit $v$ auf dem Abschnitt und relativer Druck nichts, und sowohl die Bezugsebene der Höhen die der Strahlachse. Dann ist die Kraft des Stroms, d.h. die Energie, die den Abschnitt durchquert, in der Zeiteinheit, wert
$$
P = \gamma\,Q\,\frac{v^2}{2g} = \frac{1}{2}\,\rho\,Q\,v^2 .
$$
Die Leistung des Strahls ist die Leistung, die eine wirkungsfähige Turbine oder eine hydraulische Maschine am besten vom Strahl empfangen kann und die die Speere und Düsen der Anlagen dimensioniert.

:::dimostrazione
Im Intervall $dt$ durchläuft ein Volumen $Q\,dt$ des Gewichts $\gamma\,Q\,dt$ den Abschnitt. Jede Einheit Gewicht trägt Energie gleich der Gesamtenergiehöhe, der für diesen Jet ist
$$
H = 0 + 0 + \frac{v^2}{2g} ,
$$
Da der Anteil auf der gewählten Bezugsebene nichts ist und der relative Druck in allen Punkten des Abschnitts nichts ist, ist er nicht mehr vorhanden. Die Energie, die den Abschnitt im Bereich $dt$ durchläuft, beträgt $\gamma\,Q\,dt\,\dfrac{v^2}{2g}$, und die Division durch $dt$ ergibt die Leistung. Die Gleichheit mit $\dfrac{1}{2}\rho\,Q\,v^2$ folgt $\gamma = \rho\,g$.
:::
::::

:::definizione{#ugello titolo="Düse"}
Eine **Düse** ist ein konvergenter Anschluss, der am Ende einer Leitung angebracht ist und so geformt ist, dass die Vene bis zum Ausschnitt an der Wand klebt. Die Kontraktion wird abgeschafft, also ist sie $C_c = 1$ und der Durchflussbeiwert entspricht dem Geschwindigkeitskoeffizienten $\mu = C_v$ zwischen $0{,}96$ und $0{,}98$. Ist $H$ die Gesamtenergiehöhe unmittelbar vor der Düse, gemessen im Verhältnis zur Austrittsachse, so sind die Strahlgeschwindigkeit und die Durchflussrate
$$
v = C_v\sqrt{2 g H} ,
\qquad
Q = C_v\,A\,\sqrt{2 g H} ,
$$
mit $A$ Flächen im Auslassabschnitt. Das Verhältnis zwischen der Strahlleistung und der verfügbaren Leistung $\gamma Q H$ beträgt $C_v^2$, so dass eine Düse mit $C_v = 0{,}97$ $94\%$ der Stromleistung zurückgibt. Ein Strahl nach oben salzt, ohne den Widerstand der Luft, bis zu Höhe $\dfrac{v^2}{2g} = C_v^2\,H$.

::schema{nodi="A,0,1.5;B,4,1.5" condotte="A-B,0.6,D" acqua="4.7,1.37 8,1.37 8,1.63 4.7,1.63" linee="4,1.8 4.7,1.63;4,1.2 4.7,1.37" energia="0,3.2 4,3.2 4.7,3.05 8,3.05" frecce="5.3,1.5,6.5,1.5,v" quote="4 1.5,4 3.2,H,-0.5" tratteggi="7.4,1.5 7.4,3.05" etichette="2,3.45,linea dei carichi totali;6.0,2.45,altezza cinetica" riferimento=0 titolo="In einer Düse am Leitungsende wandelt sich die Gesamtenergiehöhe $H$ abzüglich des Düsenverlusts in Geschwindigkeitshöhe des Strahls um"}
:::

:::esempio{titolo="Leistung eines Strahls"}
Eine Düse mit einem Auslassabschnitt von $d = 30\,\mathrm{mm}$ und $C_v = 0{,}97$ Durchmesser erhält einen Strom mit einer Gesamtenergiehöhe von $H = 25{,}0\,\mathrm{m}$ in Bezug auf ihre Achse. Das gibt
$$
v = 0{,}97\,\sqrt{2 \cdot 9{,}81 \cdot 25{,}0} = 21{,}5\,\mathrm{m/s} ,
\qquad
A = 7{,}07 \cdot 10^{-4}\,\mathrm{m^2} ,
\qquad
Q = 15{,}2\,\mathrm{L/s} ,
$$
und die Strahlleistung ist
$$
P = \gamma\,Q\,\frac{v^2}{2g} = 9810 \cdot 0{,}0152 \cdot 23{,}5\,\mathrm{W} = 3{,}50\,\mathrm{kW} ,
$$
gegen $3{,}72\,\mathrm{kW}$ der verfügbaren Leistung $\gamma Q H$.
:::

:::osservazione{#ugello-su-condotta titolo="Düse am Ende einer verlustbehafteten Rohrleitung"}
Wenn die Düse am Ende einer langen Leitung liegt, ist die Gesamtenergiehöhe $H$ unmittelbar vor der Düse nicht der geodätische Höhenunterschied $H_0$ zwischen dem Behälter und der Düse, da ein Teil dieser Höhenunterschied in den Leitungsverlusten investiert wird. Empfohlen mit $v_t$ die Geschwindigkeit der Durchmesserleitung $D$ und Länge $L$, die beiden unbekannten $Q$ und $H$ erfüllen
$$
\begin{cases}
H = H_0 - \lambda\,\dfrac{L}{D}\,\dfrac{v_t^2}{2g} \\[8pt]
Q = C_v\,A\,\sqrt{2 g H}
\end{cases}
$$
mit $v_t = \dfrac{Q}{A_t}$ und $A_t$ Bereich der Leitung. Die Ersetzung der ersten in der zweiten ergibt eine Gleichung in der einzigen $Q$, die explizit gelöst wird, weil beide Verluste proportional zum Quadrat des Durchflusses sind. Durch die Verringerung des Durchmessers der Düse erhöht sich die Geschwindigkeit des Strahls und der Volumenstrom verringert sich, so dass es einen Durchmesser gibt, der die Leistung des Strahls maximiert.
:::
