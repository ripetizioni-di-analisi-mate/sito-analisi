---
titolo: "Selbstinduktion, RL-Schaltungen und magnetische Energie"
sommario: "Induktivität eines Stromkreises und Berechnung für eine lange Spule, Anstieg und Abklingen des Stroms in einer RL-Schaltung, gespeicherte Energie in Spule und Magnetfeld und gegenseitige Induktion zweier Stromkreise."
---

## Selbstinduktion und Induktivität

:::osservazione{#esperimento-autoinduzione titolo="Verzögerte Zündung einer Glühbirne"}
Zwei gleiche Glühlampen sind in zwei parallelen Zweigen an dieselbe Spannungsquelle angeschlossen. Mit der ersten Lampe ist eine Spule mit vielen Windungen auf einem Eisenkern in Reihe geschaltet. Mit der zweiten liegt ein Widerstand in Reihe, dessen Widerstandswert gleich dem ohmschen Widerstand der Spule ist. Beim Schließen des Schalters leuchtet die zweite Lampe sofort auf. Die erste erreicht dieselbe Helligkeit erst mit einer deutlich sichtbaren Verzögerung. Im stationären Zustand leuchten beide gleich hell, weil die beiden Zweige denselben Widerstand haben.

Dies zeigt, dass sich mit steigendem Strom eine elektrische Kraft in der Spule entwickelt und der Zunahme entgegenwirkt. Der Strom in der Spule erzeugt ein Magnetfeld, und der Fluss dieses Feldes durch die eigenen Wendungen der Spule ändert sich mit dem Strom. Durch Faradays Gesetz der Induktion entsteht daher eine EMK in dem Kreis, der das Feld hervorbringt. Dieses Phänomen wird **Selbstinduktion** genannt.
:::

:::richiamo{titolo="Gesetz von Faraday-Neumann-Lenz"}
Wenn der $\Phi_B$-Durchfluss des mit einem Stromkreis verbundenen Magnetfelds sich im Laufe der Zeit ändert, entsteht im Stromkreis die elektromotorische Kraft $\mathcal{E} = -\dfrac{d\Phi_B}{dt}$. Das weniger Zeichen drückt das Lenzer Gesetz aus, wonach der induzierte Strom der Veränderung des Stroms, der ihn erzeugt, entgegensteht.
:::

:::definizione{#induttanza titolo="Induktivität"}
Ein Stromkreis, der durch den Strom $i$ gezeichnet wird, erzeugt ein Magnetfeld, und der Strom dieses Feldes durch den Stromkreis selbst wird **selbstverketteter Fluss** genannt. In der Luft ist das erzeugte Feld proportional zum Strom an jedem Punkt, wie die Formeln des Feldes eines Drahtes, einer Leiterschleife und eines Magnets zeigen; daher ist auch der selbstverkettete Strom proportional zu $i$. Die **Induktion** des Stromkreises, auch Selbstinduktionskoeffizient genannt, ist das Verhältnis
$$
L = \frac{\Phi_B}{i} .
$$
In der Luft hängt die Induktivität nur von der Form und den Abmessungen der Schaltung ab und ist unabhängig vom Strom. Es wird in **henry**, mit $1\,\mathrm{H} = 1\,\mathrm{Wb/A}$ gemessen. Wenn beispielsweise eine $2{,}0\,\mathrm{A}$-Rundspule einen selbstverketteten Strom von $6{,}0 \cdot 10^{-3}\,\mathrm{Wb}$ hat, ist ihre Induktivität
$$
L = \frac{6{,}0 \cdot 10^{-3}\,\mathrm{Wb}}{2{,}0\,\mathrm{A}} = 3{,}0 \cdot 10^{-3}\,\mathrm{H} = 3{,}0\,\mathrm{mH} .
$$
Die Induktivität kann verwendet werden, um die selbstinduzierte Spannung, die Dauer der Schaltungstransienten und die Energie in einer Spule gespeichert berechnen.
:::

::::teorema{#fem-autoindotta titolo="Selbstinduktionsspannung"}
$L$ sei die konstante Induktivität einer Schaltung, die einen Strom von $i(t)$ aufführt. Die **selbstinduzierte Spannung** in der Schaltung ist dann
$$
\mathcal{E}_L = -L\,\frac{di}{dt} .
$$
Das Produkt eines Henry für ein Ampere pro Sekunde ist ein Volt, weil $1\,\mathrm{H \cdot A/s} = 1\,\mathrm{Wb/s} = 1\,\mathrm{V}$. Wenn der Strom gleichmäßig variiert $\Delta i$ im Bereich von $\Delta t$, die Ableitung ist gleich dem Verhältnis $\dfrac{\Delta i}{\Delta t}$ und Sie haben $\mathcal{E}_L = -L\,\dfrac{\Delta i}{\Delta t}$; Wenn die Änderung nicht einheitlich ist, gibt dieses Verhältnis die durchschnittliche selbstinduzierte EMK Wenn z.B. der Strom in einer Spule mit $L = 0{,}20\,\mathrm{H}$ gleichmäßig von $0$ bis $3{,}0\,\mathrm{A}$ in $50\,\mathrm{ms}$ wächst, hat man
$$
\frac{\Delta i}{\Delta t} = \frac{3{,}0\,\mathrm{A}}{0{,}050\,\mathrm{s}} = 60\,\mathrm{A/s} ,
\qquad
\mathcal{E}_L = -0{,}20 \cdot 60\,\mathrm{V} = -12\,\mathrm{V} .
$$
Das Minuszeichen zeigt an, dass der selbstinduzierte Spannung in der Richtung wirkt, die dem Strom in diesem Beispiel entgegengesetzt ist.

:::dimostrazione
Die Selbstfluss-Verbindung ist $\Phi_B = L\,i$. Anwendung **Faradays Gesetz der Induktion** und unter der konstanten $L$ außerhalb der Ableitung gibt:
$$
\mathcal{E}_L = -\frac{d\Phi_B}{dt} = -\frac{d\,(L\,i)}{dt} = -L\,\frac{di}{dt} .
$$
:::
::::

:::osservazione{#verso-fem-autoindotta titolo="Auf dem Weg zur selbstgeführten EMK"}
Nach dem Lenzschen Gesetz widersetzt sich das selbstinduzierte Spannung dem *Veränderung* in des Stroms.

- Wenn der Strom steigt, $\dfrac{di}{dt} > 0$ und $\mathcal{E}_L < 0$, so wirkt der selbstinduzierte Spannung in der Richtung gegenüber dem Strom und verlangsamt seinen Aufstieg.
- Wenn der Strom abnimmt, $\dfrac{di}{dt} < 0$ und $\mathcal{E}_L > 0$, so wirkt der selbstinduzierte Spannung in die gleiche Richtung wie der Strom und verlangsamt seinen Zerfall.
- Ist der Strom konstant, ist der selbstinduzierte Spannung gleich Null.

In mechanischer Weise widersetzt sich die Masse eines Körpers den Schwankungen seiner Geschwindigkeit. Ebenso widersetzt sich die Induktivität eines Stromkreises den Schwankungen des Stroms, und die Induktivität wird durch diese Analogie mit der Masse verglichen.
:::

:::esempio{titolo="Ein Strom, der wächst, konstant bleibt und abnimmt"}
In einer Spule mit $L = 20\,\mathrm{mH}$ wächst der Strom gleichmäßig von $0$ bis $3{,}0\,\mathrm{A}$ in den ersten $5{,}0\,\mathrm{ms}$, bleibt für weitere $5{,}0\,\mathrm{ms}$ konstant und sinkt dann gleichmäßig bis $0$ in $10\,\mathrm{ms}$. In jedem Intervall ist die Ableitung des Stroms die Neigung des entsprechenden Geradensegments auf dem Graphen.

- Für $0 < t < 5{,}0\,\mathrm{ms}$ gilt $\dfrac{di}{dt} = \dfrac{3{,}0\,\mathrm{A}}{5{,}0 \cdot 10^{-3}\,\mathrm{s}} = 600\,\mathrm{A/s}$, also $\mathcal{E}_L = -0{,}020 \cdot 600\,\mathrm{V} = -12\,\mathrm{V}$.
- Für $5{,}0\,\mathrm{ms} < t < 10\,\mathrm{ms}$ ist der Strom konstant, also $\mathcal{E}_L = 0$.
- Für $10\,\mathrm{ms} < t < 20\,\mathrm{ms}$ gilt $\dfrac{di}{dt} = \dfrac{-3{,}0\,\mathrm{A}}{1{,}0 \cdot 10^{-2}\,\mathrm{s}} = -300\,\mathrm{A/s}$, also $\mathcal{E}_L = -0{,}020 \cdot (-300)\,\mathrm{V} = 6{,}0\,\mathrm{V}$.

Die EMK ist negativ, während die aktuelle steigt und positiv, während sie fällt, wie Lenz' Gesetz voraussagt. Im ersten Intervall, wo sich der Strom schneller ändert, ist seine Größe größer.

::grafico{f="max(0,min(0.6*x,3,3-0.3*(x-10)))+0*sqrt(x)" segmenti="5,0,5,3;10,0,10,3" xmin=-3 xmax=24 ymin=-1 ymax=4 nomi="t,i" legenda=0 titolo="Spulenstrom in Ampere und Zeit in Millisekunden. Die Selbstinduktionsspannung beträgt im steigenden Abschnitt $-12\,\mathrm{V}$, im waagerechten $0$ und im fallenden $6{,}0\,\mathrm{V}$"}

:::

:::attenzione
Die selbsteingeführte EMK hängt von der Geschwindigkeit ab, mit der der Strom schwankt, und *nicht* vom Stromwert. In der Spule mit $L = 20\,\mathrm{mH}$ Beispiel, unmittelbar nach der Anfangsmoment ist der Strom fast nichts und die EMK ist $-12\,\mathrm{V}$, während zwischen $5{,}0\,\mathrm{ms}$ und $10\,\mathrm{ms}$ der Strom $3{,}0\,\mathrm{A}$ und die EMK ist nichts.
:::

## Induktivität einer Zylinderspule

:::richiamo{titolo="Magnetfeld eines Magnets"}
Innerhalb eines Solenoids in der Luft von $\ell$ Länge, mit $N$ Spire, die durch den Strom $i$ und entlang des Spiri-Strahls, das Magnetfeld ist gleichmäßig, parallel zur Achse und Betrag $B = \mu_0\,\dfrac{N}{\ell}\,i$, außen ist das Feld vernachlässigbar.
:::

::::teorema{#induttanza-solenoide titolo="Induktivität einer Zylinderspule"}
Ein Solenoid in der Luft Länge $\ell$ besteht aus $N$ Spirie Fläche $S$ und ist lang im Vergleich zum Radius der Spirie. Dann ist seine Induktivität
$$
L = \frac{\mu_0 N^2 S}{\ell} .
$$
Die Induktivität hängt nur von der Geometrie des Magneten ab und ist proportional zum *square* der Anzahl der Drehungen. Für eine $25\,\mathrm{cm}$-lange Solenoid mit $500$ Spirie im Radius $1{,}0\,\mathrm{cm}$, ist die Fläche einer Leiterschleife $S = \pi \cdot (0{,}010\,\mathrm{m})^2 = 3{,}14 \cdot 10^{-4}\,\mathrm{m^2}$ und
$$
L = \frac{4\pi \cdot 10^{-7} \cdot 500^2 \cdot 3{,}14 \cdot 10^{-4}}{0{,}25}\,\mathrm{H} = 3{,}95 \cdot 10^{-4}\,\mathrm{H} \approx 0{,}39\,\mathrm{mH} .
$$

::grafico{assi=0 linee="0,1.2 6,1.2;0,-1.2 6,-1.2" vettori="0.6,0.5,2.2,0.5,B;0.6,-0.5,2.2,-0.5;3.4,0.5,5.0,0.5;3.4,-0.5,5.0,-0.5" etichette="0.25,1.2,⊙;0.75,1.2,⊙;1.25,1.2,⊙;1.75,1.2,⊙;2.25,1.2,⊙;2.75,1.2,⊙;3.25,1.2,⊙;3.75,1.2,⊙;4.25,1.2,⊙;4.75,1.2,⊙;5.25,1.2,⊙;5.75,1.2,⊙;0.25,-1.2,⊗;0.75,-1.2,⊗;1.25,-1.2,⊗;1.75,-1.2,⊗;2.25,-1.2,⊗;2.75,-1.2,⊗;3.25,-1.2,⊗;3.75,-1.2,⊗;4.25,-1.2,⊗;4.75,-1.2,⊗;5.25,-1.2,⊗;5.75,-1.2,⊗;3,-2.05,ℓ" segmenti="0,-1.75,6,-1.75;0,-1.6,0,-1.9;6,-1.6,6,-1.9" unicolore=1 xmin=-0.5 xmax=6.5 ymin=-2.4 ymax=1.9 uguale=1 titolo="Schnitt durch eine lange Spule. Oben fließt der Strom aus der Zeichenebene heraus ($\odot$), unten hinein ($\otimes$). Das homogene achsenparallele Feld $\vec{B}$ im Inneren durchsetzt alle $N$ Windungen"}

:::dimostrazione
Um die Induktivität zu finden, berechnen Sie die Selbstfluss-Verbindung und teilen Sie sich durch den Strom. $i$ sei der Strom im Magneten. Die Feldformel für ein Magnet gibt ein einheitliches inneres Feld von der Magnitude $B = \mu_0\,\dfrac{N}{\ell}\,i$. Das Feld ist senkrecht zur Ebene jeder Drehung, so dass der Fluss durch eine Drehung das Produkt $B S$ ist. Es gibt $N$ Drehungen, also ist die Flussverkettung des gesamten Magneten $N$ mal der Fluss durch eine Drehung:
$$
\Phi_B = N B S = N \cdot \mu_0\,\frac{N}{\ell}\,i \cdot S = \frac{\mu_0 N^2 S}{\ell}\,i .
$$
Die Definition von Induktivität gibt dann
$$
L = \frac{\Phi_B}{i} = \frac{\mu_0 N^2 S}{\ell} .
$$
Die Zahl $N$ erscheint zweimal, eins, weil das Feld verhältnismäßig $N$ ist und eins, weil der Strom auf $N$ Spire fließt; von hier kommt der Faktor $N^2$.
:::
::::

:::osservazione{#nucleo-ferromagnetico titolo="Solenoid mit Eisenkern"}
Ein ferromagnetischer Kern mit relativer magnetischer Durchlässigkeit $\mu_r$ erhöht das innere Feld um den Faktor $\mu_r$, wie im Kapitel über Quellen von Magnetfeldern und Ampères Gesetz diskutiert. Die Selbstfluss-Verbindung erhöht sich um denselben Faktor, so dass auch die Induktivität steigt:
$$
L = \frac{\mu_r \mu_0 N^2 S}{\ell} .
$$
Mit einem Kern von $\mu_r = 200$ wird das Solenoid von $500$ Spire von $0{,}39\,\mathrm{mH}$ auf etwa $79\,\mathrm{mH}$ erhöht. Ein Kern ermöglicht es daher, eine große Induktivität mit relativ wenigen Kurven zu erhalten. In ferromagnetischen Materialien $\mu_r$ hängt vom Feld ab, so dass die Formel nur eine Schätzung der Induktivität gibt.
:::

## Spule und RL-Schaltung

:::definizione{#induttore titolo="Spule"}
Ein **Induktor** ist ein Teil eines Stromkreises, in der Regel eine Spule, die für eine nicht zu vernachlässigende Induktivität gebaut wurde; in den Diagrammen zeichnet man es als eine Spirallinie. Ein Induktor sagt sich *ideal*, wenn seine Stärke nichts ist. Eine echte Induktivität-Spule $L$ und Widerstand $R_b$ stellt sich als idealer $L$-Serie-Induktor mit einem $R_b$ Widerstandsschalter dar, und mit diesem Modell werden auch die realen Rollen mit den Gesetzen der Stromkreise studiert. Die Verbindungsleitungen und die Widerstandsleitungen haben eine viel kleinere Induktivität als die einer Spule, und in den Problemen wird sie als nichts betrachtet. Zum Beispiel ist eine $L = 50\,\mathrm{mH}$-Spule, die mit einem Widerstandsdraht $4{,}0\,\mathrm{\Omega}$ umwickelt ist, ein idealer $50\,\mathrm{mH}$-Serie-Induktor mit einem Widerstandswiderstand von $4{,}0\,\mathrm{\Omega}$.
:::

:::osservazione{#equazione-circuito-rl titolo="RL-Stromkreisgleichung"}
Ein **RL-Stromkreis** besteht aus einem idealen Konstanten-EMK-Generator $\mathcal{E}$, einem $R$-Resistenzwidersprecher und einem $L$-Serie-Induktor mit einem Schalter; wenn die Spule einen eigenen Widerstand hat, ist $R$ die Summe der Widerstande des Stromkreises. Wenn der Strom schwankt, wirken zwei EMK im Stromkreis, der Generator und der selbst angetriebene EMK $-L\,\dfrac{di}{dt}$. Für das Gesetz der Maschen ist die Summe der EMK gleich dem Spannungsabfall $R\,i$ auf dem Widerstandsschalter, also
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i .
$$
Dies ist die **Gleichung des RL-Schaltungen**. Die Unbekannte ist die Funktion $i(t)$ und in der Gleichung erscheint seine Ableitung, also ist es eine Differenzgleichung. Geschrieben in Form $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, sagt die Gleichung, dass die Spannung des Generators die Summe der Spannung $R\,i$ zu den Leitern des Widerstands und der Spannung $L\,\dfrac{di}{dt}$ zu den Leitern des Induktors ist. Zum Beispiel mit $\mathcal{E} = 6{,}0\,\mathrm{V}$ und $R = 2{,}0\,\mathrm{\Omega}$, wenn der Strom $1{,}0\,\mathrm{A}$ wert ist, hat der Widerstandsgeber die Kapitel $2{,}0\,\mathrm{V}$, und der Induktor hat die Kapitel $4{,}0\,\mathrm{V}$.

::grafico{assi=0 curve="5+0.35*abs(sin(t)),2.1-0.3*t/pi,0,12.566" linee="0,0 0,1.4;-0.22,1.4 0.22,1.4;-0.45,1.6 0.45,1.6;0,1.6 0,3 1.0,3;1.0,3 1.6,3.35;1.7,3 2.1,3 2.2,3.2 2.4,2.8 2.6,3.2 2.8,2.8 3.0,3.2 3.2,2.8 3.3,3 5,3 5,2.1;5,0.9 5,0 0,0" punti="1.0,3,pieno;1.7,3,pieno" vettori="3.2,-0.35,1.8,-0.35,i" etichette="0.75,1.5,ℰ;-0.7,1.8,+;-0.7,1.2,−;2.7,3.6,R;5.8,1.5,L;1.3,3.75,T" xmin=-1.2 xmax=6.6 ymin=-0.8 ymax=4.1 uguale=1 titolo="RL-Schaltung mit Spannungsquelle $\mathcal{E}$, Schalter $T$, Widerstand $R$ und Spule $L$ in Reihe. Bei geschlossenem Schalter fließt der Strom im Uhrzeigersinn"}

:::

:::richiamo{titolo="Anfangswertproblem für eine lineare Gleichung mit konstanten Koeffizienten"}
$a \neq 0$, $b$ und $y_0$ sind echte Zahlen. Das anfängliche Wertproblem
$$
\begin{cases}
y'(t) + a\,y(t) = b \\
y(0) = y_0
\end{cases}
$$
hat genau eine Lösung, nämlich $y(t) = \dfrac{b}{a} + \left( y_0 - \dfrac{b}{a} \right) e^{-a t}$. Es wird auf das Thema der Differenzgleichungen der Mathematik 5. Jahr verwiesen.
:::

## Einschalten der RL-Schaltung

::::teorema{#chiusura-rl titolo="Strom zum Schließen eines RL-Stromkreises"}
Der Schalter in einem RL-Schalter schließt zum Moment $t = 0$, wenn der Strom gleich Null ist. Dann, für $t \geq 0$, ist der Strom
$$
i(t) = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) ,
\qquad
\tau = \frac{L}{R} .
$$
Die Menge $\tau$ wird als **time constant** des Kreises bezeichnet. Der Strom beginnt bei $0$ und steigt in Richtung des Steady-State-Wertes $I = \dfrac{\mathcal{E}}{R}$, dem Strom, der ohne Induktor in den Stromkreis fließen würde. Zum Beispiel, mit $\mathcal{E} = 6{,}0\,\mathrm{V}$, $R = 2{,}0\,\mathrm{\Omega}$ und $L = 4{,}0\,\mathrm{mH}$
$$
\tau = \frac{4{,}0 \cdot 10^{-3}\,\mathrm{H}}{2{,}0\,\mathrm{\Omega}} = 2{,}0 \cdot 10^{-3}\,\mathrm{s} ,
\qquad
I = \frac{6{,}0\,\mathrm{V}}{2{,}0\,\mathrm{\Omega}} = 3{,}0\,\mathrm{A} ,
$$
und sofort $t = \tau = 2{,}0\,\mathrm{ms}$ ist der Strom $3{,}0 \cdot \left( 1 - e^{-1} \right)\,\mathrm{A} = 1{,}9\,\mathrm{A}$ wert.

::grafico{f="3*(1-exp(-x/2))+0*sqrt(x)" asintoti="y=3" segmenti="0,0,2,3;2,0,2,1.896" punti="2,1.896,pieno" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,i" legenda="i = 3{,}0 \left( 1 - e^{-\frac{t}{2{,}0}} \right)" titolo="Einschaltstrom für $\tau = 2{,}0\,\mathrm{ms}$ und $I = 3{,}0\,\mathrm{A}$ mit Zeit in Millisekunden. Die Tangente im Ursprung trifft die Gerade $i = 3{,}0\,\mathrm{A}$ zum Zeitpunkt $t = \tau$, zu dem der Strom $1{,}9\,\mathrm{A}$ beträgt"}

:::dimostrazione
Wir überprüfen durch Substitution, dass die Funktion $i(t)$ sowohl die Schaltungsgleichung als auch die Ausgangsbedingung erfüllt, dann verwenden Sie Eindeutigkeit für das anfängliche Wertproblem. Die Verteilung durch $L$ in der RL-Schaltung Gleichung, $\mathcal{E} - L\,\dfrac{di}{dt} = R\,i$, gibt das Problem
$$
\frac{di}{dt} + \frac{R}{L}\,i = \frac{\mathcal{E}}{L} , \qquad i(0) = 0 .
$$
Die vorgeschlagene Lösung kann mit $i(t) = \dfrac{\mathcal{E}}{R} - \dfrac{\mathcal{E}}{R}\,e^{-\frac{t}{\tau}}$ geschrieben werden. Durch die Kettenregel und seit $\dfrac{1}{\tau} = \dfrac{R}{L}$ ist sein Ableitung
$$
\frac{di}{dt} = -\frac{\mathcal{E}}{R} \cdot \left( -\frac{1}{\tau} \right) e^{-\frac{t}{\tau}} = \frac{\mathcal{E}}{R} \cdot \frac{R}{L}\,e^{-\frac{t}{\tau}} = \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} .
$$
$i(t)$ und seine Ableitung in die linke Seite der Gleichung gibt:
$$
\begin{aligned}
\frac{di}{dt} + \frac{R}{L}\,i
&= \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} + \frac{R}{L} \cdot \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) \\[6pt]
&= \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} + \frac{\mathcal{E}}{L} - \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} \\[6pt]
&= \frac{\mathcal{E}}{L} .
\end{aligned}
$$
Also erfüllt die Funktion die Gleichung. Außerdem $i(0) = \dfrac{\mathcal{E}}{R} \left( 1 - e^{0} \right) = 0$ erfüllt sie daher auch die Ausgangsbedingung. Die Gleichung ist linear mit konstanten Koeffizienten mit $a = \dfrac{R}{L} \neq 0$ und $b = \dfrac{\mathcal{E}}{L}$ und für das **Anfangswertproblem** hat sie eine Lösung mit $i(0) = 0$. Der Strom im Stromkreis ist also $i(t)$. Die gleiche Funktion erhält man aus der Lösungsformel des Anfangswertproblems mit $\dfrac{b}{a} = \dfrac{\mathcal{E}}{R}$ und $y_0 = 0$.
:::
::::

:::osservazione{#costante-di-tempo titolo="Bedeutung der Zeitkonstante"}
Die Zeitkonstante wird in Sekunden gemessen, weil $1\,\mathrm{H} = 1\,\mathrm{V \cdot s/A}$ und $1\,\mathrm{\Omega} = 1\,\mathrm{V/A}$, also $1\,\mathrm{H/\Omega} = 1\,\mathrm{s}$. Die Zeitkonstante erzählt uns drei Dinge über den Strom, kurz nachdem der Schalter geschlossen ist und der Strom steigt.

- Zur Zeit $t = 0$ ist der Strom gleich Null, also $R\,i = 0$ und die Schaltungsgleichung ergibt $L\,\dfrac{di}{dt} = \mathcal{E}$. Der Strom steigt also mit der Geschwindigkeit $\dfrac{\mathcal{E}}{L}$ an, und die volle Quelle EMK erscheint am Induktor.
- Wenn der Strom mit seiner anfänglichen Rate weiter ansteigt, würde er seinen Steady-State-Wert zu der Zeit $t_1$ erreichen, für die $\dfrac{\mathcal{E}}{L}\,t_1 = \dfrac{\mathcal{E}}{R}$, das heißt $t_1 = \dfrac{L}{R} = \tau$. Auf dem Graphen schneidet die Tangente am Ursprung daher die Gerade $i = \dfrac{\mathcal{E}}{R}$ an der horizontalen Koordinaten $\tau$.
- Nach einer Zeit $\tau$ ist der Strom $63\,\%$ des Drehzahlwertes, weil $1 - e^{-1} \approx 0{,}63$; nach $5\tau$ ist es mehr als $99\,\%$, weil $1 - e^{-5} \approx 0{,}993$. Daher wird der Stromkreis nach einigen Zeitkonstanten als Drehzahl betrachtet.

Im Stromkreis mit $\mathcal{E} = 6{,}0\,\mathrm{V}$ und $L = 4{,}0\,\mathrm{mH}$ der Strom startet schnell $\dfrac{6{,}0\,\mathrm{V}}{4{,}0 \cdot 10^{-3}\,\mathrm{H}} = 1{,}5 \cdot 10^3\,\mathrm{A/s}$, und nach $5\tau = 10\,\mathrm{ms}$ Unterschied vom Drehzahlwert kleiner als$1\,\%$.
:::

:::esempio{titolo="Spannungen an den Leitern des Widerstands und des Induktoren"}
Während der Schließung ist die Spannung an den Leitern des Widerstands $V_R = R\,i = \mathcal{E} \left( 1 - e^{-\frac{t}{\tau}} \right)$. An den Leitern des Induktors ist die Spannung $V_L = L\,\dfrac{di}{dt}$, und da $\dfrac{di}{dt} = \dfrac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}}$ $V_L = \mathcal{E}\,e^{-\frac{t}{\tau}}$ erreicht wird. Die Summe der beiden Spannungen beträgt $\mathcal{E}$ in jedem Moment, wie die Gleichung des Stromkreises voraussieht. Anfangs ist die Spannung ganz an den Führern des Induktors, an der Herrschaft ganz an den Führern des Widerstands gelegen. Die beiden Spannungen sind gleich, wenn $e^{-\frac{t}{\tau}} = \dfrac{1}{2}$, d.h. sofort $t = \tau \ln 2$; mit $\tau = 2{,}0\,\mathrm{ms}$ geschieht dies nach $1{,}4\,\mathrm{ms}$.
:::

## Ausschalten der RL-Schaltung

::::teorema{#apertura-rl titolo="Strom bei Öffnung eines RL-Stromkreises"}
Ein RL-Stromkreis trägt einen Gleichstrom $I_0$. Mit $t = 0$ wird die Quelle durch einen Umschalter getrennt und der Induktor über den Widerstand $R$ verbunden, der eine geschlossene Schleife bildet. Dann, für $t \geq 0$, ist der Strom
$$
i(t) = I_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{L}{R} .
$$
Der Strom bricht nicht plötzlich ab, weil die selbst gesteuerte EMK gegen ihre Abnahme ist. Nach einer Zeit von $\tau$ sank der Strom auf $37\,\%$ des Anfangswertes, da $e^{-1} \approx 0{,}37$ sich im Zeitverlauf $\tau \ln 2$ halbiert. In der Schaltung mit $I_0 = 3{,}0\,\mathrm{A}$, $R = 2{,}0\,\mathrm{\Omega}$ und $L = 4{,}0\,\mathrm{mH}$ wird der Strom in $2{,}0 \cdot 0{,}693\,\mathrm{ms} = 1{,}4\,\mathrm{ms}$ und nach $4{,}0\,\mathrm{ms}$, d.h. nach $2\tau$, halbiert
$$
i = 3{,}0 \cdot e^{-2}\,\mathrm{A} = 0{,}41\,\mathrm{A} .
$$

::grafico{f="3*exp(-x/2)+0*sqrt(x)" segmenti="0,3,2,0;2,0,2,1.104;4,0,4,0.406" punti="2,1.104,pieno;4,0.406,pieno" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,i" legenda="i = 3{,}0\,e^{-\frac{t}{2{,}0}}" titolo="Ausschaltstrom für $I_0 = 3{,}0\,\mathrm{A}$ und $\tau = 2{,}0\,\mathrm{ms}$ mit Zeit in Millisekunden. Die Anfangstangente trifft die Zeitachse bei $t = \tau$. Dort beträgt der Strom $1{,}1\,\mathrm{A}$ und bei $t = 2\tau$ beträgt er $0{,}41\,\mathrm{A}$"}

:::dimostrazione
Nach dem Trennen der Quelle ist das einzige EMK in der Schleife, das durch den Induktor und Widerstand gebildet wird, das selbstinduzierte Spannung. Kirchhoffs Regel gibt daher
$$
-L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{R}{L}\,i = 0 .
$$
Die Ausgangsbedingung ist $i(0) = I_0$, weil ein Stromsprung seine Ableitung $\dfrac{di}{dt}$ und damit die selbstinduzierte Spannung unendlich machen würde. Die Ableitung der Funktion $i(t) = I_0\,e^{-\frac{t}{\tau}}$ ist $\dfrac{di}{dt} = -\dfrac{I_0}{\tau}\,e^{-\frac{t}{\tau}} = -\dfrac{R}{L}\,I_0\,e^{-\frac{t}{\tau}}$. Die Gleichung ersetzt
$$
\frac{di}{dt} + \frac{R}{L}\,i = -\frac{R}{L}\,I_0\,e^{-\frac{t}{\tau}} + \frac{R}{L}\,I_0\,e^{-\frac{t}{\tau}} = 0 ,
$$
und darüber hinaus $i(0) = I_0\,e^{0} = I_0$. Das **Anfangswertproblem** mit $a = \dfrac{R}{L}$ und $b = 0$ hat eine einzigartige Lösung, so dass der Strom $i(t) = I_0\,e^{-\frac{t}{\tau}}$ ist.
:::
::::

:::osservazione{#extratensione titolo="Abschaltüberspannung"}
Beim Öffnen ist der Strom im Induktor noch $I_0$ wert und durchquert den Widerstandsgeber, auf dem der Induktor geschlossen wird. Wenn dieser Widerstandswiderstand $R'$ hat, erscheint die Spannung $R' I_0$, die viel größer sein kann als die EMK des Generators. In der Schaltung mit $L = 4{,}0\,\mathrm{mH}$ und $I_0 = 3{,}0\,\mathrm{A}$, angetrieben mit $6{,}0\,\mathrm{V}$, wenn der Induktor bei der Öffnung auf einem Widerstandswiderstand von $200\,\mathrm{\Omega}$ schließt, ist die anfängliche Spannung zu seinen Führern
$$
R' I_0 = 200 \cdot 3{,}0\,\mathrm{V} = 600\,\mathrm{V} ,
$$
hundertmal die EMK des Generators, und die neue Konstante der Zeit ist $\dfrac{L}{R'} = 2{,}0 \cdot 10^{-5}\,\mathrm{s}$. Diese Spannung wird als **-Ausschalterspannungsspitze** bezeichnet. Wird eine Schaltung mit einem Induktor geöffnet, ohne einen Pfad für den Strom zu verlassen, ist der Widerstand zwischen den Trennkontakten sehr hoch. Die resultierende Spannung kann die Luft zwischen den Kontakten leitend machen, wodurch ein sichtbarer Funke entsteht.
:::

## In einer Spule gespeicherte Energie

::::teorema{#energia-induttore titolo="In einer Spule gespeicherte Energie"}
Ein Induktor der Induktivität $L$ mit dem aktuellen $I$ speichert die Energie
$$
U = \frac{1}{2} L I^2 .
$$
Diese Energie entspricht der Arbeit, die mit $W$ bezeichnet wird, weil $L$ Induktivität bedeutet, dass die Quelle gegen die selbstinduzierte Spannung tut, um den Strom von $0$ auf $I$ zu erhöhen. Wenn der Strom auf Null zurückgeht, gibt der Induktor diese Energie auf den Stromkreis zurück. Für den Induktor mit $L = 4{,}0\,\mathrm{mH}$ Weg von $3{,}0\,\mathrm{A}$ haben Sie
$$
U = \frac{1}{2} \cdot 4{,}0 \cdot 10^{-3} \cdot 3{,}0^2\,\mathrm{J} = 1{,}8 \cdot 10^{-2}\,\mathrm{J} = 18\,\mathrm{mJ} .
$$

::grafico{f="4*x+0*sqrt(x)" area="4*x;0;0;3" punti="3,12,pieno" segmenti="3,0,3,12;0,12,3,12" etichette="2.1,4,U" xmin=-1 xmax=5 ymin=-2 ymax=18 nomi="i,Φ" legenda="\Phi_B = 4{,}0\,i" titolo="Eigene Flussverkettung $\Phi_B = L\,i$ in Milliweber in Abhängigkeit vom Strom in Ampere für $L = 4{,}0\,\mathrm{mH}$. Die Dreiecksfläche bis $I = 3{,}0\,\mathrm{A}$ beträgt $\dfrac{1}{2} \cdot 3{,}0 \cdot 12\,\mathrm{mJ} = 18\,\mathrm{mJ}$, also $\dfrac{1}{2} L I^2$"}

:::dimostrazione
Wir fügen die Arbeit der Quelle gegen die selbstinduzierte Spannung über viele kleine Zeitintervalle hinzu. Betrachten Sie ein Intervall $\Delta t$, in dem der Strom ungefähr $i$ beträgt und um $\Delta i$ steigt. In diesem Intervall passiert eine Ladung $\Delta q = i\,\Delta t$ den Stromkreis, und die Größe des selbstinduzierten Spannung ist $L\,\dfrac{\Delta i}{\Delta t}$. Die Arbeit, die getan wird, um eine Ladung gegen ein EMK zu bewegen, entspricht dem EMK mal die Ladung, so
$$
\Delta W = L\,\frac{\Delta i}{\Delta t} \cdot i\,\Delta t = L\,i\,\Delta i .
$$
Auf einem Graphen von $L\,i$ mit $i$ auf der horizontalen Achse ist das Produkt $L\,i\,\Delta i$ die Fläche eines schmalen Rechtecks der Breite $\Delta i$ und Höhe $L\,i$. Wir fügen diese Beiträge hinzu, da der Strom von $0$ auf $I$ ansteigt und die Intervalle Null nähern lassen. Die Summe nähert sich dann dem Bereich unter dem Diagramm, gegeben durch die definitive integrale
$$
W = \int_0^I L\,i\,di = L \left[ \frac{i^2}{2} \right]_0^I = \frac{1}{2} L I^2 .
$$
Dies ist die Fläche eines Dreiecks der Basis $I$ und Höhe $L I$. Die Quelle liefert auch die Energie, die der Widerstand durch Joule Heizung in Wärme umwandelt und in die Umgebung abgibt. Die Arbeit gegen die selbstinduzierte Spannung wird im Induktor gespeichert, also $U = W = \dfrac{1}{2} L I^2$.
:::
::::

:::osservazione{#bilancio-energetico-rl titolo="Energiebilanz des RL-Kreisses"}
Die Multiplikation beider Seiten der Schaltungsgleichung durch $i$, mit der Gleichung, die als $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$ geschrieben wird, ergibt
$$
\mathcal{E}\,i = R\,i^2 + L\,i\,\frac{di}{dt} .
$$
Das erste Mitglied ist die Leistung des Generators. Der Begriff $R\,i^2$ ist die im Widerstandswiderstand durch Joule-Effekt zerstreute Leistung. Der Begriff $L\,i\,\dfrac{di}{dt}$ ist die Ableitung von $\dfrac{1}{2} L i^2$, für die Regel der zusammengesetzten Funktion, so dass es die Schnelligkeit, mit der die Energie des Induktors wächst. Während der Schließung verwandelt sich ein Teil der Energie, die der Generator liefert, in Wärme und ein Teil in den Induktor; bei Drehzahl $\dfrac{di}{dt} = 0$ und die gesamte Leistung geht in den Widerstandsgeber.

Wenn die Quelle getrennt wird, wird die im Induktor gespeicherte Energie in Wärme im Widerstand umgewandelt. Bei $i(t) = I_0\,e^{-\frac{t}{\tau}}$ ist die Energie, die abgeführt wird, das unpassende Integral
$$
\int_0^{+\infty} R\,I_0^2\,e^{-\frac{2t}{\tau}}\,dt = R\,I_0^2 \left[ -\frac{\tau}{2}\,e^{-\frac{2t}{\tau}} \right]_0^{+\infty} = R\,I_0^2\,\frac{\tau}{2} = \frac{1}{2} L I_0^2 ,
$$
wo wir im letzten Schritt $R\,\tau = L$ verwendet haben. Für $L = 4{,}0\,\mathrm{mH}$ und $I_0 = 3{,}0\,\mathrm{A}$ der korrosive Widerstand $18\,\mathrm{mJ}$Das ist genau die Energie, die im Induktor gespeichert wurde.
:::

## Energiedichte des Magnetfelds

::::teorema{#densita-energia-magnetica titolo="Energiedichte des Magnetfelds"}
In einem Bereich von Vakuum oder Luft, in dem das Magnetfeld den Betrag $B$ hat, ist die Energie pro Volumeneinheit
$$
u_B = \frac{B^2}{2\mu_0} .
$$
Die Energie eines Induktors befindet sich dann in dem magnetischen Feld, das durch den Strom erzeugt wird. Die Formel wird für das Magnetfeld gewonnen und es wird zugegeben, dass sie für jedes Magnetfeld gilt; wenn das Feld in einem Volumen $V$ gleich ist, beträgt die Energiemenge $u_B\,V$. Die Maßeinheit ist korrekt, weil $\mathrm{T^2/(T \cdot m/A)} = \mathrm{T \cdot A/m}$ und $1\,\mathrm{T} = 1\,\mathrm{N/(A \cdot m)}$ dann $\mathrm{N/m^2} = \mathrm{J/m^3}$ erreicht werden. Zum Beispiel hat ein Feld von $0{,}50\,\mathrm{T}$ Energiedichte
$$
u_B = \frac{0{,}50^2}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} = 9{,}9 \cdot 10^4\,\mathrm{J/m^3} ,
$$
und in einem Kubikzentimeter, das heißt $1{,}0 \cdot 10^{-6}\,\mathrm{m^3}$, wird die Energie $9{,}9 \cdot 10^{-2}\,\mathrm{J}$ gespeichert.

:::dimostrazione
Betrachten Sie ein Magnet von Länge $\ell$ mit $N$ Umdrehungen von Fläche $S$, die eine aktuelle $I$. Aus den Ergebnissen für die **Induktivität eines Magnetoids** und die **Energie, die in einem Induktor** gespeichert ist,
$$
U = \frac{1}{2} L I^2 = \frac{1}{2} \cdot \frac{\mu_0 N^2 S}{\ell} \cdot I^2 .
$$
Das interne Feld ist $B = \mu_0\,\dfrac{N}{\ell}\,I$, also $N I = \dfrac{B \ell}{\mu_0}$ und $N^2 I^2 = \dfrac{B^2 \ell^2}{\mu_0^2}$. $N^2 I^2$ erhält man
$$
U = \frac{1}{2} \cdot \frac{\mu_0 S}{\ell} \cdot \frac{B^2 \ell^2}{\mu_0^2} = \frac{B^2}{2\mu_0}\,S \ell .
$$
Das Feld ist innerhalb des Magnets, das Volumen $S \ell$ hat, gleichmäßig und außen vernachlässigbar. Die Energie wird daher gleichmäßig über das Volumen $S \ell$ verteilt und die Energie pro Stück beträgt $u_B = \dfrac{U}{S \ell} = \dfrac{B^2}{2\mu_0}$.
:::
::::

:::esempio{titolo="Energie im Solenoid von 500 Spire"}
Das $25\,\mathrm{cm}$-lange Solenoid mit $500$ Spirie im Radius $1{,}0\,\mathrm{cm}$ und Induktivität $3{,}95 \cdot 10^{-4}\,\mathrm{H}$ wird vom $I = 4{,}0\,\mathrm{A}$-Strom geleitet. Die interne Feld- und Energiedichte sind
$$
B = 4\pi \cdot 10^{-7} \cdot \frac{500}{0{,}25} \cdot 4{,}0\,\mathrm{T} = 1{,}0 \cdot 10^{-2}\,\mathrm{T} ,
\qquad
u_B = \frac{\left( 1{,}0 \cdot 10^{-2} \right)^2}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} = 40\,\mathrm{J/m^3} .
$$
Das innere Volumen ist $S \ell = 3{,}14 \cdot 10^{-4} \cdot 0{,}25\,\mathrm{m^3} = 7{,}9 \cdot 10^{-5}\,\mathrm{m^3}$, also ist die Energie $U = 40 \cdot 7{,}9 \cdot 10^{-5}\,\mathrm{J} = 3{,}2 \cdot 10^{-3}\,\mathrm{J}$. Mit der Induktivität erhält man den gleichen Wert, $U = \dfrac{1}{2} \cdot 3{,}95 \cdot 10^{-4} \cdot 4{,}0^2\,\mathrm{J} = 3{,}2 \cdot 10^{-3}\,\mathrm{J}$.
:::

:::osservazione{#confronto-energia-elettrica titolo="Vergleich mit der Energie des elektrischen Feldes"}
Wie wir in der Studie von Kondensatoren gesehen haben, ist die Energiedichte eines elektrischen Feldes $u_E = \dfrac{1}{2} \varepsilon_0 E^2$. In einem elektrischen Feld von $1{,}0 \cdot 10^6\,\mathrm{V/m}$ unter dem Wert von ca. $3 \cdot 10^6\,\mathrm{V/m}$, zu dem die Luft wird leitend, die Dichte der Energie ist
$$
u_E = \frac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot \left( 1{,}0 \cdot 10^6 \right)^2\,\mathrm{J/m^3} = 4{,}4\,\mathrm{J/m^3} ,
$$
während ein magnetisches Feld von $0{,}50\,\mathrm{T}$, das mit einem Laborelektromagneten erzeugt wird, Energiedichte von $9{,}9 \cdot 10^4\,\mathrm{J/m^3}$ hat. Beide Energiedichten werden zur Berechnung der von einer elektromagnetischen Welle getragenen Energie verwendet, wie es im Kapitel über Maxwells Gleichungen und elektromagnetische Wellen besprochen wird.
:::

## Gegenseitige Induktion

:::definizione{#mutua-induttanza titolo="Gegeninduktivität"}
Zwei Stromkreise sind in der Nähe, und im ersten Stromkreis fließt der $i_1$. Das magnetische Feld, das von $i_1$ erzeugt wird, führt auch durch den zweiten Kreis, und der $\Phi_{21}$-Durchfluss dieses mit dem zweiten Kreis verketteten Feldes ist proportional zu $i_1$. Die Verhältnismäßigkeitskonstante ist die **Mutua Induttanz** $M$ der beiden Stromkreise:
$$
\Phi_{21} = M\,i_1 .
$$
Wenn $i_1$ sich ändert, gibt Faradays Gesetz der Induktion die EMK induziert in der zweiten Schaltung:
$$
\mathcal{E}_2 = -M\,\frac{di_1}{dt} .
$$
Dieses Phänomen wird als **mutual Induktion** bezeichnet. Die gegenseitige Induktivität wird in Hühnern gemessen und hängt von der Form der beiden Schaltungen und ihrer relativen Position ab. Es hat auch das Eigentum von *Kehrwert*, die wir ohne Beweise akzeptieren. Nach dieser Eigenschaft, wenn im zweiten Stromkreis Strom $i_2$ kreist, ist der mit dem ersten verkettete Strom $M\,i_2$, mit der gleichen Konstante $M$. Wenn z. B. $M = 2{,}0\,\mathrm{mH}$ und der Strom im ersten Stromkreis gleichmäßig um $50\,\mathrm{A}$ pro Sekunde wachsen, entsteht im zweiten Stromkreis einen Betrag $2{,}0 \cdot 10^{-3} \cdot 50\,\mathrm{V} = 0{,}10\,\mathrm{V}$.
:::

::::teorema{#mutua-induttanza-solenoidi titolo="Industrialisierung von zwei koaxialen Solenoiden"}
Ein Solenoid in der Luft von $\ell_1$ Länge, mit $N_1$ Spirie und lange im Vergleich zum Radius, enthält in seinem Inneren, weit weg von den Enden, eine Koaxialspule von $N_2$ Spirie Fläche $S_2$. Die gegenseitige Induktivität ist also
$$
M = \frac{\mu_0 N_1 N_2 S_2}{\ell_1} .
$$
Zum Beispiel, mit $2000$ Spirie pro Meter in der äußeren Solenoid, nämlich $\dfrac{N_1}{\ell_1} = 2000\,\mathrm{m^{-1}}$, und einer inneren Spule von $100$ Spirie im Radius $1{,}5\,\mathrm{cm}$, hat man
$$
M = 4\pi \cdot 10^{-7} \cdot 2000 \cdot 100 \cdot \pi \cdot 0{,}015^2\,\mathrm{H} = 1{,}8 \cdot 10^{-4}\,\mathrm{H} .
$$
Wenn der Strom im äußeren Magnetfeld um $40\,\mathrm{A}$ pro Sekunde wächst, entsteht in der inneren Spule einen Betrag $1{,}78 \cdot 10^{-4} \cdot 40\,\mathrm{V} = 7{,}1 \cdot 10^{-3}\,\mathrm{V}$.

::grafico{assi=0 linee="0,1.4 7,1.4;0,-1.4 7,-1.4;2.5,0.6 4.5,0.6;2.5,-0.6 4.5,-0.6" vettori="0.3,0,2.1,0,B₁;4.9,0,6.7,0" etichette="0.25,1.4,⊙;0.75,1.4,⊙;1.25,1.4,⊙;1.75,1.4,⊙;2.25,1.4,⊙;2.75,1.4,⊙;3.25,1.4,⊙;3.75,1.4,⊙;4.25,1.4,⊙;4.75,1.4,⊙;5.25,1.4,⊙;5.75,1.4,⊙;6.25,1.4,⊙;6.75,1.4,⊙;0.25,-1.4,⊗;0.75,-1.4,⊗;1.25,-1.4,⊗;1.75,-1.4,⊗;2.25,-1.4,⊗;2.75,-1.4,⊗;3.25,-1.4,⊗;3.75,-1.4,⊗;4.25,-1.4,⊗;4.75,-1.4,⊗;5.25,-1.4,⊗;5.75,-1.4,⊗;6.25,-1.4,⊗;6.75,-1.4,⊗;7.4,1.4,1;3.5,0.15,2" unicolore=1 xmin=-0.5 xmax=7.9 ymin=-2 ymax=2 uguale=1 titolo="Schnitt durch zwei koaxiale Spulen. In der äußeren Spule $1$ erzeugt der Strom $i_1$ das homogene Feld $\vec{B}_1$, das alle Windungen der inneren Spule $2$ durchsetzt"}

:::dimostrazione
Der Strom $i_1$ im äußeren Magneten erzeugt ein gleichmäßiges inneres Feld $B_1 = \mu_0\,\dfrac{N_1}{\ell_1}\,i_1$ parallel zur Achse. Das Feld ist senkrecht zur Ebene der Drehungen der inneren Spule, so dass der Fluss durch jede Drehung $B_1 S_2$ ist und die Flussverkettung seiner $N_2$ Drehungen ist
$$
\Phi_{21} = N_2 B_1 S_2 = \frac{\mu_0 N_1 N_2 S_2}{\ell_1}\,i_1 .
$$
Die Definition der gegenseitigen Induktivität gibt $M = \dfrac{\Phi_{21}}{i_1} = \dfrac{\mu_0 N_1 N_2 S_2}{\ell_1}$.
:::
::::

:::osservazione{#verso-mutua-induzione titolo="Auf dem Weg zum Strom und zum Transformator"}
Wenn die innere Spule auf einer Schaltung geschlossen ist, wird die Richtung des induzierten Stroms durch das Lenzer Gesetz abgeleitet. Wenn der Strom im äußeren Magnetfeld wächst, steigt der Strom durch die Spule, dann kreist der induzierte Strom in entgegengesetzter Richtung zu $i_1$ und sein Feld ist gegen die Zunahme. Wenn $i_1$ abnimmt, kreist der induzierte Strom in die gleiche Richtung von $i_1$.

Wenn die beiden Spulen auf dem gleichen Rohr gewickelt werden und ihre Drehungen den gleichen Bereich haben, geht der gleiche Fluss durch jede Drehung. Die selbstinduzierten Spannung in der ersten Spule und die in der zweiten induzierten Spannung sind dann proportional zu ihren jeweiligen Drehzahlen, $\dfrac{\mathcal{E}_2}{\mathcal{E}_1} = \dfrac{N_2}{N_1}$. Dies ist das Funktionsprinzip des Transformators, das im Kapitel über Wechselstrom und Transformatoren behandelt wird.
:::
