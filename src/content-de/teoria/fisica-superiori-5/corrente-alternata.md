---
titolo: "Wechselstrom und Transformatoren"
sommario: "Erzeugung sinusförmiger Spannungen im Wechselstromgenerator, Effektivwerte und Verhalten von Widerständen, Spulen und Kondensatoren bei Wechselstrom. Wir berechnen Impedanz, Phasenverschiebung, Resonanz und mittlere Leistung einer RLC-Reihenschaltung und betrachten Transformatoren und Ladungsschwingungen im LC-Kreis."
---

## Wechselstromgenerator und sinusförmige Quellenspannung

:::richiamo{titolo="Magnetfeldstrom durch eine Leiterschleife"}
Es sei $\vec{B}$ ein homogenes Magnetfeld und $S$ der Flächeninhalt einer ebenen Leiterschleife. Ihr Einheitsnormalenvektor $\hat{n}$ bildet den Winkel $\theta$ mit $\vec{B}$. Dann beträgt der Fluss von $\vec{B}$ durch die Leiterschleife $\Phi_B = B S \cos\theta$.
:::

:::richiamo{titolo="Ableitung der verketteten Funktion"}
Wenn $g$ bei $t$ und $f$ bei $g(t)$ differenzierbar ist, dann ist $f\big( g(t) \big)$ bei $t$ differenzierbar und sein Ableitung $f'\big( g(t) \big) \cdot g'(t)$.
:::

:::richiamo{titolo="Faraday-Neumann-Gesetz"}
Wenn der magnetische Fluss, der mit einem Stromkreis verbunden ist, eine differenzierbare Funktion $\Phi_B(t)$ ist, dann beträgt die induzierte Spannung in der Schaltung $\mathcal{E}(t) = -\dfrac{d\Phi_B}{dt}$.
:::

::::teorema{#alternatore titolo="Elektromotorische Kraft des Generators"}
Eine Spule von $N$ planaren Drehungen, jede Fläche $S$, rotiert mit einer konstanten Winkelgeschwindigkeit $\omega$ in einem homogenen Magnetfeld $\vec{B}$. Die Drehachse ist senkrecht zu $\vec{B}$, und zum Moment $t = 0$ die normale $\hat{n}$ zu den Drehpunkten in der gleichen Richtung wie $\vec{B}$. Dann ist das induzierte Spannung in der Spule
$$
\mathcal{E}(t) = N B S \omega \sin(\omega t) .
$$
Eine solche Einrichtung wird als **Generator** bezeichnet. Die EMK ändert bei jeder Drehung zweimal und hat einen maximalen Wert von $\mathcal{E}_0 = N B S \omega$; ihre Frequenz ist gleich der Drehfrequenz der Spule. Zum Beispiel eine Spule von $50$ Spirie Fläche $0{,}040\,\mathrm{m^2}$, die $50$ Drehungen pro Sekunde in einem Feld von $0{,}25\,\mathrm{T}$ ha $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$ macht, dann
$$
\mathcal{E}_0 = 50 \cdot 0{,}25 \cdot 0{,}040 \cdot 314\,\mathrm{V} \approx 157\,\mathrm{V} .
$$

::grafico{assi=0 uguale=1 vettori="-3,1.7,3,1.7,B;-3,-1.7,3,-1.7;0,0,1.149,0.964,n̂" unicolore=1 linee="0.836,-0.996 -0.836,0.996" segmenti="0,0,1.7,0" curve="0.6*cos(t),0.6*sin(t),0,0.698" punti="0,0,pieno" etichette="0.72,0.22,θ;-0.6,-0.35,⊙" legenda=0 xmin=-3.2 xmax=3.4 ymin=-2.2 ymax=2.3 titolo="Blick auf die Spule entlang der Drehachse senkrecht zur Zeichenebene ($\odot$). Die Strecke zeigt eine Windung von der Seite. Die Normale $\hat{n}$ bildet mit $\vec{B}$ den Winkel $\theta = \omega t$"}

:::dimostrazione
Die Radspule des gleichmäßigen Kreisrades, dann in der Sekunde $t$ die normale $\hat{n}$ drehte um den Winkel $\theta = \omega t$ aus der Richtung $\vec{B}$.

Das Feld ist gleichförmig und jede Runde ist planar, so dass der Fluss durch eine Runde ist $B S \cos(\omega t)$. Der gleiche Fluss durchläuft jede der $N$ Umdrehungen, so dass die gesamte Flussverkettung der Spule ist
$$
\Phi_B(t) = N B S \cos(\omega t) .
$$
Nach der Kettenregel ist die Ableitung $\cos(\omega t)$ $-\omega \sin(\omega t)$. Anwendung **Faradays Gesetz der Induktion** gibt daher
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} = -N B S \cdot \big( -\omega \sin(\omega t) \big) = N B S \omega \sin(\omega t) .
$$
:::
::::

:::osservazione{#flusso-e-fem titolo="Maximaler Strom und keine"}
Der Strom ist maximal, wenn die Spirieebene senkrecht zu $\vec{B}$, d.h. zu $\omega t = 0$, ist und in diesem Moment ist die EMK nichts. Die EMK ist maximal in Form, wenn die Spirieebene parallel zu $\vec{B}$ ist, d.h. wenn der Strom null ist und sich mit der höchsten Geschwindigkeit ändert.

::grafico{f="cos(0.314*x);sin(0.314*x)" xmin=0 xmax=42 ymin=-1.5 ymax=1.6 nomi="t," legenda="\dfrac{\Phi_B}{NBS};\dfrac{\mathcal{E}}{\mathcal{E}_0}" titolo="Flussverkettung und Induktionsspannung eines Wechselstromgenerators bei $50\,\mathrm{Hz}$, jeweils auf den Höchstwert normiert, mit $t$ in Millisekunden. Die Periode beträgt $20\,\mathrm{ms}$. Beim größten Flussbetrag ist die Spannung null"}

In den Kraftwerken wird die Spule durch eine Turbine gedreht. Wenn die Spule an einen Stromkreis angeschlossen ist, wird sie von Strom geleitet, und nach dem Gesetz von Lenz sind die magnetischen Kräfte darauf gegen die Drehung. Die Turbine erfüllt somit eine Arbeit, die sich in elektrische Energie verwandelt.
:::

:::definizione{#grandezze-alternate titolo="Spannung und Wechselstrom"}
Eine Spannung wird **sinusförmige sinusförmige Alternative** genannt, wenn sie die Form hat
$$
v(t) = V_0 \sin(\omega t + \alpha) ,
$$
$V_0 > 0$ ist die **Amplitude**, oder Spitzenwert, $\omega$ ist die **Kreisfrequenz**, gemessen in $\mathrm{rad/s}$, und $\alpha$ ist die Anfangsphase. Die Frequenz ist $f = \dfrac{\omega}{2\pi}$ und die Periode ist $T = \dfrac{1}{f}$. Ähnlich hat ein sinusförmiger Wechselstrom die Form $i(t) = I_0 \sin(\omega t + \beta)$. Das italienische Stromnetz arbeitet mit einer Frequenz von $f = 50\,\mathrm{Hz}$, also seine Periode ist $T = \dfrac{1}{50}\,\mathrm{s} = 20\,\mathrm{ms}$ und seine Kreisfrequenz ist $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$.
:::

## Effektivwerte

:::definizione{#valore-efficace titolo="Effektivwert"}
Der **root-mean-square (rms) Wert** $I_{\text{eff}}$ eines Wechselstroms ist die Größe des Gleichstroms, der dieselbe mittlere Leistung im gleichen Widerstand ableitet.

Ein Widerstand $R$ mit einem Strom $i(t)$ löst durch Joule-Heizung eine momentane Leistung $R\,i^2$ ab. $R\,I_{\text{eff}}^2$ entspricht also dem Durchschnitt von $R\,i^2$ über einen Zeitraum und $I_{\text{eff}}$ ist die Quadratwurzel des Durchschnitts von $i^2$. Der rms-Wert $V_{\text{eff}}$ einer Wechselspannung wird auf die gleiche Weise definiert. Mit Hilfe von rms-Werten können wir die mittlere Leistung mit der gleichen Formel wie für Gleichstrom, $P = R\,I_{\text{eff}}^2$ berechnen.
:::

:::richiamo{titolo="Mittelwert einer Funktion"}
$f$ wird im Intervall $[a, b]$ kontinuierlich sein. Der Durchschnittswert von $f$ auf $[a, b]$ ist die Zahl $\dfrac{1}{b - a} \displaystyle\int_a^b f(x)\,dx$.
:::

::::teorema{#efficace-sinusoidale titolo="Wirksamer Wert einer sinusförmigen Größe"}
Für eine Strom $i(t) = I_0 \sin(\omega t)$ und eine Spannung $v(t) = V_0 \sin(\omega t)$ halten sich folgende Verhältnisse:
$$
I_{\text{eff}} = \frac{I_0}{\sqrt{2}} ,
\qquad
V_{\text{eff}} = \frac{V_0}{\sqrt{2}} .
$$
Die für das Stromnetz und Haushaltsgeräte angegebenen Werte sind rms-Werte, und AC-Meter messen rms-Werte. Die Netzspannung von $230\,\mathrm{V}$ hat daher eine Amplitude $V_0 = 230\sqrt{2}\,\mathrm{V} \approx 325\,\mathrm{V}$.

::grafico{f="2*sin(0.314*x);4*sin(0.314*x)^2" asintoti="y=2" xmin=0 xmax=42 ymin=-3 ymax=4.6 nomi="t," legenda="i(t);i^2(t)" titolo="Strom mit Amplitude $I_0 = 2\,\mathrm{A}$ und Frequenz $50\,\mathrm{Hz}$ bei $t$ in Millisekunden sowie sein Quadrat. Der Mittelwert von $i^2$ ist $2\,\mathrm{A^2}$, die Hälfte des Maximums $4\,\mathrm{A^2}$. Somit gilt $I_{\text{eff}} = \sqrt{2}\,\mathrm{A}$"}

:::dimostrazione
Wir berechnen den Durchschnitt von $\sin^2(\omega t)$ über einen Zeitraum von $T$ mit $\omega T = 2\pi$. Die Doppel-Winkel-Identität $\cos(2x) = 1 - 2\sin^2 x$ gibt $\sin^2(\omega t) = \dfrac{1 - \cos(2\omega t)}{2}$, so
$$
\begin{aligned}
\frac{1}{T} \int_0^T \sin^2(\omega t)\,dt
&= \frac{1}{T} \int_0^T \frac{1}{2}\,dt - \frac{1}{2T} \int_0^T \cos(2\omega t)\,dt \\[6pt]
&= \frac{1}{2} - \frac{1}{2T} \left[ \frac{\sin(2\omega t)}{2\omega} \right]_0^T \\[6pt]
&= \frac{1}{2} - \frac{1}{2T} \cdot \frac{\sin(4\pi) - \sin 0}{2\omega} = \frac{1}{2} .
\end{aligned}
$$
Die momentane Leistung, die in einem Widerstand $R$ abgeführt wird, ist $R\,i^2 = R\,I_0^2 \sin^2(\omega t)$, also ist ihr Durchschnitt über einen Zeitraum $\dfrac{1}{2} R\,I_0^2$. Nach der Definition des rms-Wertes entspricht dieser Durchschnitt $R\,I_{\text{eff}}^2$, also $I_{\text{eff}}^2 = \dfrac{I_0^2}{2}$ und $I_{\text{eff}} = \dfrac{I_0}{\sqrt{2}}$. Die Berechnung für die Spannung ist die gleiche, mit $V_0$ an Stelle von $I_0$.
:::
::::

:::esempio{titolo="Ein Wasserkocher mit Netzwerkanschluss"}
Ein $2000\,\mathrm{W}$ Wasserkocher arbeitet bei einer effektiven Spannung von $230\,\mathrm{V}$. Die durchschnittliche Leistung beträgt $P = V_{\text{eff}}\,I_{\text{eff}}$, wie bei Gleichstrom, also
$$
I_{\text{eff}} = \frac{P}{V_{\text{eff}}} = \frac{2000}{230}\,\mathrm{A} \approx 8{,}70\,\mathrm{A} ,
\qquad
R = \frac{V_{\text{eff}}^2}{P} = \frac{230^2}{2000}\,\Omega \approx 26{,}5\,\Omega .
$$
Die Strombreite beträgt $I_0 = \sqrt{2}\,I_{\text{eff}} \approx 12{,}3\,\mathrm{A}$, d. h. $-12{,}3\,\mathrm{A}$ bis $12{,}3\,\mathrm{A}$.
:::

## Rein ohmsche, induktive und kapazitive Schaltungen

:::teorema{#circuito-resistivo titolo="Rein widerstandsfähiger Stromkreis"}
Wenn die Spannung über einen Widerstand $R$ $v(t) = V_0 \sin(\omega t)$ beträgt, ist der Strom
$$
i(t) = \frac{V_0}{R} \sin(\omega t) .
$$
Der Strom hat eine Amplitude $I_0 = \dfrac{V_0}{R}$ und ist **in Phase** mit der Spannung: die beiden Größen passieren durch Null und erreichen ihre Spitzen gleichzeitig. Dieses Ergebnis folgt aus Ohms Gesetz, das in jedem Augenblick gilt. Die Amplituden durch $\sqrt{2}$ zu teilen, ergibt $V_{\text{eff}} = R\,I_{\text{eff}}$. Zum Beispiel wird ein $46\,\Omega$-Netz-Widerstand durch den effektiven Strom $I_{\text{eff}} = \dfrac{230}{46}\,\mathrm{A} = 5{,}0\,\mathrm{A}$ gefahren und die mittlere Leistung $P = 230 \cdot 5{,}0\,\mathrm{W} = 1{,}15\,\mathrm{kW}$ abschaffen.
:::

:::richiamo{titolo="Selbstinduktionsspannung"}
Die EMK induziert in einem Induktor der Induktivität $L$ mit einem Strom $i(t)$ ist $\mathcal{E} = -L\,\dfrac{di}{dt}$.
:::

:::teorema{#circuito-induttivo titolo="Rein induktive Schaltung"}
Eine Wechselspannungsquelle ist an einen idealen Induktor mit Induktivität $L$ und vernachlässigbarem Widerstand angeschlossen. Ist der Strom $i(t) = I_0 \sin(\omega t)$, so ist die Spannung am Induktor
$$
v(t) = \omega L I_0 \cos(\omega t) = X_L I_0 \sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_L = \omega L .
$$
Die Spannung ist **im Vorgriff** von $\dfrac{\pi}{2}$ auf den Strom, d.h. erreicht das Maximum ein Viertel der Vorperiode; in gleicher Weise ist der Strom $\dfrac{\pi}{2}$ auf der Spannung verzögert. Die Größe $X_L$ wird als **induktive Reaktanz** bezeichnet und in ohm gemessen, weil $1\,\mathrm{H} = 1\,\mathrm{V \cdot s/A}$. Die effektiven Breiten und Werte sind durch $V_0 = X_L I_0$ und $V_{\text{eff}} = X_L I_{\text{eff}}$ gebunden, wie im Gesetz von Ohm.

Das Ergebnis folgt dem Gesetz der Maschen. Der Widerstand des Stromkreises ist nichts, also die Spannung des Generators und die selbstgesteuerte EMK haben nichts, das heißt $v = L\,\dfrac{di}{dt}$; die Ableitung $i(t)$ ergibt die Formel. Zum Beispiel hat ein $0{,}30\,\mathrm{H}$-Induktor, der an das Netzwerk angeschlossen ist, $X_L = 314 \cdot 0{,}30\,\Omega \approx 94{,}2\,\Omega$ und wird von der effektiven $I_{\text{eff}} = \dfrac{230}{94{,}2}\,\mathrm{A} \approx 2{,}44\,\mathrm{A}$-Strom gefahren.

::grafico{f="1.5*cos(x);sin(x)" segmenti="6.283,0,6.283,1.5;7.854,0,7.854,1" xmin=0 xmax=13 ymin=-2 ymax=2.2 nomi="ωt," legenda="v(t);i(t)" titolo="Rein induktiver Stromkreis. Die Spannung erreicht ihr Maximum bei $\omega t = 2\pi$, der Strom eine Viertelperiode später bei $\omega t = \dfrac{5\pi}{2}$. Der Strom eilt um $\dfrac{\pi}{2}$ nach"}

:::

:::teorema{#circuito-capacitivo titolo="Rein kapazitive Schaltung"}
Wenn die Spannung über einen Kondensator der Kapazität $C$ $v(t) = V_0 \sin(\omega t)$ ist, ist der Strom in der Schaltung
$$
i(t) = \omega C V_0 \cos(\omega t) = \frac{V_0}{X_C} \sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_C = \frac{1}{\omega C} .
$$
Der Strom ist **im Voraus** von $\dfrac{\pi}{2}$ auf Spannung. Die Größe $X_C$ wird **kapazitive Reaktanz** genannt, wird in Ohm gemessen und beträgt $V_{\text{eff}} = X_C I_{\text{eff}}$.

Das Ergebnis folgt dem Verhältnis zwischen Ladung und Spannung des Kondensators. Die Ladung auf den Kondensatorplatten beträgt $q = C v = C V_0 \sin(\omega t)$ und der Strom in den Drähten ist seine Ableitung, $i = \dfrac{dq}{dt}$. Die Ladungen gehen nicht durch die elektri sche Strömung; der Strom in den Drähten ist darauf zurückzuführen, dass sich die Kondensatorplatten aufladen und zweimal pro Periode entladen. Zum Beispiel hat ein $20\,\mu\mathrm{F}$-Kondensator, der an das Netz angeschlossen ist, $X_C = \dfrac{1}{314 \cdot 20 \cdot 10^{-6}}\,\Omega \approx 159\,\Omega$, und der effektive Strom ist $I_{\text{eff}} = \dfrac{230}{159}\,\mathrm{A} \approx 1{,}45\,\mathrm{A}$.

::grafico{f="1.5*sin(x);cos(x)" segmenti="7.854,0,7.854,1.5;6.283,0,6.283,1" xmin=0 xmax=13 ymin=-2 ymax=2.2 nomi="ωt," legenda="v(t);i(t)" titolo="Rein kapazitiver Stromkreis. Der Strom erreicht sein Maximum bei $\omega t = 2\pi$, die Spannung eine Viertelperiode später. Der Strom eilt um $\dfrac{\pi}{2}$ voraus"}

:::

:::osservazione{#reattanze-frequenza titolo="Reaktionen und Frequenz"}
Induktive Reaktanz $X_L = 2\pi f L$ ist proportional zur Frequenz, während die kapazitive Reaktanz $X_C = \dfrac{1}{2\pi f C}$ umgekehrt proportional zur Frequenz ist. A $5\,\mathrm{kHz}$, hundertmal Netzfrequenz, $0{,}30\,\mathrm{H}$ Induktor hat $X_L \approx 9{,}42\,\mathrm{k\Omega}$ und $20\,\mu\mathrm{F}$ Kondensator hat $X_C \approx 1{,}59\,\Omega$. Im Gleichstrom-Grenzwert, wie $f$ $0$ nähert sich die kapazitive Reaktanz der Unendlichkeit und der Kondensator fungiert als offener Stromkreis, während die induktive Reaktanz $0$ nähert und sich der ideale Induktor wie ein Draht verhält.
:::

## Zeiger

:::definizione{#fasori titolo="Faser"}
Mit einer sinusförmigen Größe von $a(t) = A_0 \sin(\omega t + \alpha)$ wird ein Vektor, genannt **phasen**, mit einer Länge von $A_0$, der mit der Achse $x$ den Winkel $\omega t + \alpha$ bildet, verbunden. Der Phasor dreht sich gegen den Uhrzeigersinn mit Winkelgeschwindigkeit $\omega$, und sein Bauteil entlang der $y$-Achse ist $A_0 \sin(\omega t + \alpha) = a(t)$, der momentane Wert der Menge.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" uguale=1 vettori="0,0,1.638,1.147,A₀" segmenti="1.638,1.147,0,1.147;0,0,1.9,0" punti="0,1.147,pieno" etichette="0.55,0.12,ωt + α;-0.75,1.25,a(t)" legenda=0 xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Der Zeiger von $a(t) = A_0 \sin(\omega t + \alpha)$ dreht sich gegen den Uhrzeigersinn. Seine Komponente auf der $y$-Achse ist der Momentanwert $a(t)$"}

Phasoren können verwendet werden, um sinusförmige Größen der gleichen Kreisfrequenz zu vergleichen und hinzuzufügen. Zwei Phasoren mit dem gleichen $\omega$ rotieren zusammen, so dass der Winkel zwischen ihnen konstant bleibt und die **Phasendifferenz** zwischen den Mengen entspricht. Auch die $y$-Komponente einer Vektor-Summe entspricht der Summe der Komponenten, so dass der Phasor, der die Summe von zwei Größen darstellt, die Vektor-Summe ihrer Phasoren ist. Der Phasor für $5 \sin(\omega t) + 12 \sin\left( \omega t + \dfrac{\pi}{2} \right)$ ist zum Beispiel die Summe von zwei senkrechten Vektoren der Längen $5$ und $12$, so dass das Ergebnis ein Sinusoid der Amplitude $\sqrt{5^2 + 12^2} = 13$ und der Anfangsphase $\arctan \dfrac{12}{5} \approx 67^\circ$ ist.
:::

:::osservazione{#fasori-componenti titolo="Spannungs- und Stromschalter in den drei Stromkreisen"}
Die Phasoren werden zum Moment $t = 0$ gezeichnet. Ihre Längen stellen oft rms Werte anstelle von Amplituden dar, weil die beiden Skalen um den Faktor $\sqrt{2}$ differieren und die Winkel gleich bleiben. Die Ergebnisse für einkomponentige Schaltungen geben die Position des Spannungsphasors im Verhältnis zum Stromphasor an.

- In einem Widerstand zeigen die beiden Phasoren in die gleiche Richtung.
- In einem Induktor wird der Spannungs-Phasor gegen den Uhrzeigersinn um $90^\circ$ relativ zum Strom-Phasor gedreht.
- In einem Kondensator wird der Spannungs-Phasor im Uhrzeigersinn um $90^\circ$ relativ zum Strom-Phasor gedreht.
:::

## RLC-Reihenschaltung

:::teorema{#impedenza-rlc titolo="Impedanz des RLC-Stromkreises in der Reihe"}
Eine Wechselspannungsquelle liefert einen Widerstand $R$, einen Induktor $L$ und einen Kondensator $C$, der in Reihe angeschlossen ist. Im steady-state ist der Strom $i(t) = I_0 \sin(\omega t)$ und die Quellspannung $v(t) = V_0 \sin(\omega t + \varphi)$, wobei
$$
V_0 = Z\,I_0 ,
\qquad
Z = \sqrt{R^2 + (X_L - X_C)^2} ,
\qquad
\tan\varphi = \frac{X_L - X_C}{R} ,
$$
wobei $X_L = \omega L$, $X_C = \dfrac{1}{\omega C}$ und $\varphi$ zwischen $-\dfrac{\pi}{2}$ und $\dfrac{\pi}{2}$ liegen. Die Größe $Z$ wird **Impedanz** des Stromkreises genannt und wird in ohm gemessen; das gleiche Verhältnis gilt zwischen den effektiven Werten $V_{\text{eff}} = Z\,I_{\text{eff}}$. Der Winkel $\varphi$ ist der **Schad** zwischen Spannung und Strom. Das Theorem gilt auch für einen $RL$ Kreis mit $X_C = 0$ und für einen $RC$ Kreis mit $X_L = 0$.

Das Ergebnis ist mit den Maurern. Die drei Komponenten sind in Reihe, also werden sie von demselben Strom gezeichnet, und der Stromfasor zeichnet sich entlang der Achse $x$. Der Spannung Faser auf dem Widerstandsschalter, der Länge $R\,I_0$, hat die gleiche Richtung; die Spannungen auf dem Induktor und Kondensator, Längen $X_L I_0$ und $X_C I_0$, sind senkrecht zum Strom und haben entgegengesetzte Verse. Die Spannung des Generators ist die Summe der drei Spannungen, so dass sein Fassor die Hypotenuse eines Dreiecks aus Kathetern $R\,I_0$ und $(X_L - X_C)\,I_0$ ist. Für das Theorem von Pythagora $V_0^2 = R^2 I_0^2 + (X_L - X_C)^2 I_0^2 = Z^2 I_0^2$ und die Tangens des Winkels zwischen hypotenusa und Achse $x$ ist $\dfrac{X_L - X_C}{R}$.
:::

:::esempio{titolo="Ein RGC-Stromkreis mit Netzwerkanschluss"}
Ein $60\,\Omega$ Widerstandsschalter, ein $0{,}40\,\mathrm{H}$ Induktor und ein $50\,\mu\mathrm{F}$-Kondensator in der Serie sind mit dem Netz verbunden, mit $V_{\text{eff}} = 230\,\mathrm{V}$ und $f = 50\,\mathrm{Hz}$. Die Reaktionsreaktionen sind
$$
X_L = 314 \cdot 0{,}40\,\Omega \approx 126\,\Omega ,
\qquad
X_C = \frac{1}{314 \cdot 50 \cdot 10^{-6}}\,\Omega \approx 63{,}7\,\Omega ,
$$
$X_L - X_C \approx 62{,}0\,\Omega$ und
$$
Z = \sqrt{60^2 + 62{,}0^2}\,\Omega \approx 86{,}3\,\Omega ,
\qquad
I_{\text{eff}} = \frac{230}{86{,}3}\,\mathrm{A} \approx 2{,}67\,\mathrm{A} ,
\qquad
\varphi = \arctan \frac{62{,}0}{60} \approx 46^\circ .
$$
Die rms Spannungen über die Komponenten sind $V_R = R\,I_{\text{eff}} \approx 160\,\mathrm{V}$, $V_L = X_L I_{\text{eff}} \approx 335\,\mathrm{V}$ und $V_C = X_C I_{\text{eff}} \approx 170\,\mathrm{V}$.

::grafico{assi=0 uguale=1 vettori="0,0,1.6,0,VR;0,0,0,3.35,VL;0,0,0,-1.7,VC;0,0,1.6,1.65,V" segmenti="1.6,0,1.6,1.65;0,1.65,1.6,1.65" etichette="0.42,0.18,φ" xmin=-1.6 xmax=3.6 ymin=-2.2 ymax=3.8 titolo="Effektivspannungszeiger in Hunderten Volt. $V_R$ zeigt in Stromrichtung, $V_L$ und $V_C$ stehen senkrecht dazu und sind entgegengesetzt. Die Vektorsumme $V$ bildet mit dem Strom den Winkel $\varphi \approx 46^\circ$"}

:::

:::attenzione{#tensioni-sfasate}
Die rms Spannungen über Komponenten in Reihe nicht addieren arithmetisch, weil sie aus der Phase sind. Im vorhergehenden Beispiel $V_R + V_L + V_C \approx 665\,\mathrm{V}$, während die Quelle $230\,\mathrm{V}$ liefert. Die richtige Beziehung ist die zwischen den Phasoren, $V_{\text{eff}} = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{160^2 + 165^2}\,\mathrm{V} \approx 230\,\mathrm{V}$. Die Spannung am Induktor, $335\,\mathrm{V}$, übersteigt die Quellspannung.
:::

:::osservazione{#carattere-circuito titolo="Induktiver Stromkreis und kapazitiver Stromkreis"}
Das Vorzeichen der Phasendifferenz hängt davon ab, welche Reaktion größer ist.

- Wenn $X_L > X_C$, dann $\varphi > 0$ und der Strom verzögert die Spannung; die Schaltung wird **induktiv** genannt.
- Wenn $X_L < X_C$, dann $\varphi < 0$ und der Strom führt die Spannung; die Schaltung wird **kapazitiv** genannt.
- Wenn $X_L = X_C$, dann $\varphi = 0$ und $Z = R$, so sind Strom und Spannung in der Phase, wie in einem Widerstand.

Der Kreis des Beispiels, mit $X_L \approx 126\,\Omega$ und $X_C \approx 63{,}7\,\Omega$, ist induktive.
:::

## Resonanz

:::teorema{#risonanza titolo="RLC-Reihenschaltung-Resistenz"}
In einer Reihenschaltung $RLC$, die mit einer festen rms Spannung und variabler Frequenz versorgt wird, ist der rms Strom am größten, wenn $X_L = X_C$, d.h. bei der Kreisfrequenz und der Frequenz, die durch
$$
\omega_0 = \frac{1}{\sqrt{LC}} ,
\qquad
f_0 = \frac{1}{2\pi\sqrt{LC}} .
$$
Diese Bedingung wird **Resonanz** genannt. Bei Resonanz, $Z = R$, $\varphi = 0$ und $I_{\text{eff}} = \dfrac{V_{\text{eff}}}{R}$. Dies ergibt sich aus der Impedanzformel. Der Begriff $R^2$ ist frequenzunabhängig und der Begriff $(X_L - X_C)^2$ nicht negativ, so dass $Z$ klein und der Strom am größten ist, wenn $X_L - X_C = 0$. Die Gleichheit $\omega L = \dfrac{1}{\omega C}$ entspricht $\omega^2 = \dfrac{1}{LC}$.

Das MRT dient zur Frequenzwahl. Ein Funkempfänger wählt eine Station, indem er die Kapazität eines Stromkreises so lange einstellt, wie $f_0$ die Frequenz des Senders ist; mit $L = 0{,}20\,\mathrm{mH}$, eine Station mit $900\,\mathrm{kHz}$ erfordert
$$
C = \frac{1}{4\pi^2 f_0^2 L} = \frac{1}{4\pi^2 \cdot \left( 9{,}0 \cdot 10^5 \right)^2 \cdot 2{,}0 \cdot 10^{-4}}\,\mathrm{F} \approx 1{,}6 \cdot 10^{-10}\,\mathrm{F} .
$$
:::

:::esempio{titolo="Resonanzkurve"}
Ein Kreis mit $L = 0{,}050\,\mathrm{H}$ und $C = 20\,\mu\mathrm{F}$ wird mit $V_{\text{eff}} = 20\,\mathrm{V}$ betrieben. Die Resonanzwinkelfrequenz ist
$$
\omega_0 = \frac{1}{\sqrt{0{,}050 \cdot 20 \cdot 10^{-6}}}\,\mathrm{rad/s} = \frac{1}{\sqrt{1{,}0 \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^3\,\mathrm{rad/s} ,
$$
$f_0 \approx 159\,\mathrm{Hz}$. Mit $R = 10\,\Omega$ ist der effektive Resonanzstrom $\dfrac{20}{10}\,\mathrm{A} = 2{,}0\,\mathrm{A}$; mit $R = 20\,\Omega$ ist $1{,}0\,\mathrm{A}$. Weit entfernt von Resonanz ist die Reaktanz $|X_L - X_C|$ viel größer als $R$, so dass die beiden Ströme fast gleich sind.

::grafico{f="20/sqrt(100+(50*x-50/x)^2)+0*sqrt(x);20/sqrt(400+(50*x-50/x)^2)+0*sqrt(x)" asintoti="x=1" xmin=0 xmax=3.2 ymin=-0.5 ymax=2.6 nomi="ω,I" legenda="R = 10\,\Omega;R = 20\,\Omega" titolo="Effektivstrom in Ampere als Funktion der Kreisfrequenz mit $\omega$ in $10^3\,\mathrm{rad/s}$ für $L = 0{,}050\,\mathrm{H}$, $C = 20\,\mu\mathrm{F}$ und $V_{\text{eff}} = 20\,\mathrm{V}$. Das Maximum liegt bei $\omega_0 = 1{,}0 \cdot 10^3\,\mathrm{rad/s}$. Bei kleinerem Widerstand ist die Spitze höher und schmaler"}

:::

:::osservazione{#tensioni-risonanza titolo="Spannung am Getriebe und Kondensator bei Resonanz"}
Beim Resonanz der Spannung auf dem Induktor und dem Kondensator haben den gleichen effektiven Wert $X_L I_{\text{eff}} = X_C I_{\text{eff}}$ und sind im Gegensatz zu der Phase, so dass ihre Summe ist nichts zu jeder Zeit und die Spannung des Generators ist alles an den Leitern des Widerstands. Jede der beiden Spannungen kann viel größer sein als die des Generators. Im Stromkreis der Resonanzkurve mit $R = 10\,\Omega$ ist $X_L = 1{,}0 \cdot 10^3 \cdot 0{,}050\,\Omega = 50\,\Omega$ und damit $V_L = V_C = 50 \cdot 2{,}0\,\mathrm{V} = 100\,\mathrm{V}$, fünfmal die Spannung des Generators.
:::

## Mittlere Leistung und Leistungsfaktor

:::teorema{#potenza-media titolo="Mittlere Wechselstromleistung"}
Ein Stromkreis mit rms Spannung $V_{\text{eff}}$, rms Strom $I_{\text{eff}}$ und Phasendifferenz $\varphi$ zwischen Spannung und Strom absorbiert eine durchschnittliche Leistung von
$$
P = V_{\text{eff}}\, I_{\text{eff}} \cos\varphi .
$$
Die Formel folgt, indem die momentane Leistung $v(t)\,i(t)$ über einen Zeitraum durchschnittlich nach demselben Verfahren wie für den Durchschnitt $\sin^2(\omega t)$ ermittelt wird. Für einen Widerstand $\varphi = 0$ und $P = V_{\text{eff}} I_{\text{eff}}$. Für einen idealen Induktor oder Kondensator, $\varphi = \pm\dfrac{\pi}{2}$, also $\cos\varphi = 0$ und $P = 0$, weil die Energie, die während eines Viertels einer Periode gespeichert wird, im nächsten Quartal wieder an die Quelle zurückgeht. Zum Beispiel, ein $230\,\mathrm{V}$ angetriebener Motor mit effektivem Strom $4{,}0\,\mathrm{A}$ und $\varphi = 30^\circ$ Abschaltung absorbiert $P = 230 \cdot 4{,}0 \cdot \cos 30^\circ\,\mathrm{W} \approx 797\,\mathrm{W}$.
:::

:::definizione{#fattore-di-potenza titolo="Leistungsfaktor"}
Die Nummer $\cos\varphi$ wird als **Leistungsfaktor** der Schaltung bezeichnet und liegt zwischen $0$ und $1$. In der Reihenschaltung $RLC$ Schaltung gibt das Phasor Dreieck $\cos\varphi = \dfrac{R}{Z}$, und seit $V_{\text{eff}} = Z\,I_{\text{eff}}$ erhalten wir
$$
P = Z\,I_{\text{eff}} \cdot I_{\text{eff}} \cdot \frac{R}{Z} = R\,I_{\text{eff}}^2 .
$$
So wird die gesamte durchschnittliche Leistung im Widerstand aufgelöst. In der $RLC$ Schaltung ist $\cos\varphi = \dfrac{60}{86{,}3} \approx 0{,}70$ und $P = 60 \cdot 2{,}67^2\,\mathrm{W} \approx 4{,}3 \cdot 10^2\,\mathrm{W}$ angeschlossen.

Der Faktor Leistung ist auch für die Stromversorgung wichtig. Eine Vorrichtung, die die Leistung $P$ bei Spannung $V_{\text{eff}}$ zeichnet, benötigt einen Strom $I_{\text{eff}} = \dfrac{P}{V_{\text{eff}} \cos\varphi}$, der mit $\cos\varphi$ sinkt. Ein höherer Strom löst mehr Energie in den Übertragungsleitungen ab, so dass Versorgungsunternehmen Industriekunden bitten, einen Leistungsfaktor nahe $1$ zu halten.
:::

## Transformator

:::teorema{#trasformatore titolo="Idealer Transformator"}
Ein **Transformator** besteht aus zwei Rollen, die auf den gleichen Eisenkern gewickelt sind. Die **primary**, mit $N_1$ Umdrehungen, ist mit der Quelle verbunden, und die **sekundär**, mit $N_2$ Umdrehungen, ist mit der Last verbunden. Ein Transformator ist ideal, wenn der gesamte magnetische Fluss durch beide Spulen fließt, der Widerstand jeder Spule ist vernachlässigbar, und keine Energie im Kern verloren geht. In einem idealen Transformator erfüllen die rms Spannungen und Ströme
$$
\frac{V_2}{V_1} = \frac{N_2}{N_1} ,
\qquad
\frac{I_2}{I_1} = \frac{N_1}{N_2} .
$$
Die erste Beziehung folgt aus Faradays Gesetz der Induktion. Der gleiche Fluss $\Phi_B(t)$ durchläuft jede Umdrehung beider Wicklungen, so dass die induzierten Spannungs $-N_1 \dfrac{d\Phi_B}{dt}$ und $-N_2 \dfrac{d\Phi_B}{dt}$ sind und ihr Verhältnis $\dfrac{N_2}{N_1}$ beträgt. Die zweite Beziehung ergibt sich aus der Energieerhaltung: Die zur Primärenergie gelieferte Leistung $V_1 I_1$ entspricht der Leistung $V_2 I_2$, die zur Last geliefert wird.

::grafico{assi=0 uguale=1 poligoni="0,0 0.8,0 0.8,4 0,4;5.2,0 6,0 6,4 5.2,4;0.8,3.2 5.2,3.2 5.2,4 0.8,4;0.8,0 5.2,0 5.2,0.8 0.8,0.8" linee="-1.2,1 -0.3,1 1.1,1.33 -0.3,1.67 1.1,2 -0.3,2.33 1.1,2.67 -0.3,3 -1.2,3;7.2,1.4 6.3,1.4 4.9,1.7 6.3,2 4.9,2.3 6.3,2.6 7.2,2.6" punti="-1.2,1,vuoto;-1.2,3,vuoto;7.2,1.4,vuoto;7.2,2.6,vuoto" vettori="2.5,3.6,3.5,3.6,Φ" etichette="-1.9,1.9,V₁;7.4,1.9,V₂;0.1,4.4,N₁;5.3,4.4,N₂" legenda=0 xmin=-2.2 xmax=8 ymin=-0.4 ymax=4.9 titolo="Transformator mit $N_1$ Primärwindungen und $N_2$ Sekundärwindungen auf demselben Eisenkern, der den magnetischen Fluss $\Phi_B$ von einer Spule zur anderen führt"}

Ein Transformator mit $N_2 > N_1$ erhöht die Spannung und reduziert den Strom; mit $N_2 < N_1$ senkt er die Spannung und erhöht den Strom. Zum Beispiel hat ein Netzteil, das Spannung von $230\,\mathrm{V}$ auf $12\,\mathrm{V}$, mit $N_1 = 1150$, hat $N_2 = 1150 \cdot \dfrac{12}{230} = 60$ Spire. Wenn der Anwender $2{,}0\,\mathrm{A}$ absorbiert, wird der Primärteil von $I_1 = 2{,}0 \cdot \dfrac{60}{1150}\,\mathrm{A} \approx 0{,}10\,\mathrm{A}$ gedreht.
:::

:::attenzione
Ein mit einer konstanten Gleichspannung versorgter Transformator erzeugt keine Sekundärspannung im Gleichstrom. Der Primärstrom ist dann konstant, so dass der Fluss im Kern konstant ist und induziert keine EMK in der Sekundäre. Ein $9\,\mathrm{V}$-Stack, der mit dem Primär eines Transformators verbunden ist, mit $N_2 = 10\,N_1$ gibt dem Sekundären eine Nullspannung und nicht $90\,\mathrm{V}$.
:::

:::osservazione{#trasporto-energia titolo="Transport von Hochspannungsstrom"}
Ein Kraftwerk überträgt die Leistung $P$ entlang einer Widerstandslinie $R_\ell$ bei rms Spannung $V$ und Leistungsfaktor $1$. Die Leitung trägt einen Strom von $I = \dfrac{P}{V}$, und die Leistung wird als Wärme in den Drähten abgeführt
$$
P_{\text{Verlust}} = R_\ell\, I^2 = \frac{R_\ell\, P^2}{V^2} .
$$
Bei Übertragung von Leistungsgleichungen ist die verlorene Leistung umgekehrt proportional zum Spannungsquadrat. Mit $P = 2{,}0\,\mathrm{MW}$ und $R_\ell = 4{,}0\,\Omega$, bei $20\,\mathrm{kV}$ ist der Strom $100\,\mathrm{A}$ und verlieren $40\,\mathrm{kW}$; bei $200\,\mathrm{kV}$ ist der Strom $10\,\mathrm{A}$ und $400\,\mathrm{W}$. Deshalb wird Strom mit hoher Spannung transportiert. Die Transformatoren erhöhen die Spannung am Ausgang des Kraftwerks und senken sie in der Nähe der Benutzer, und die Möglichkeit, dies zu tun, ist einer der Gründe, warum das Stromnetz im Wechselstrom arbeitet.
:::

## LC-Kreis und elektrische Schwingungen

:::richiamo{titolo="Das Theorie der Existenz und Eindeutigkeit für die Gleichungen der zweiten Ordnung"}
$a$, $b$, und $c$ sind echte Zahlen mit $a \neq 0$ und $y_0$ und $y_1$ echte Zahlen. Die Gleichung $a\,y'' + b\,y' + c\,y = 0$ hat dann genau eine Lösung, die die Bedingungen $y(0) = y_0$ und $y'(0) = y_1$ erfüllt.
:::

::::teorema{#circuito-lc titolo="Oszillierende LC-Schleife"}
Ein Kondensator mit $C$ Kapazität mit $Q_0$ Ausgangsladung wird in einem vernachlässigbaren Widerstandskreis $t = 0$ an einen idealen Induktor $L$ angeschlossen. $q(t)$ sei die Ladung auf der zunächst positiven Platte und $i = \dfrac{dq}{dt}$ der Strom. Dann gilt
$$
q(t) = Q_0 \cos(\omega_0 t) ,
\qquad
i(t) = -\omega_0 Q_0 \sin(\omega_0 t) ,
\qquad
\omega_0 = \frac{1}{\sqrt{LC}} .
$$
Die Ladung und der Strom schwingen bei der **natürlichen Kreisfrequenz** $\omega_0$, gleich der Resonanzwinkelfrequenz des $RLC$-Kreises, mit Periode $T = 2\pi\sqrt{LC}$ und Frequenz $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. Der Strom hat eine Amplitude $I_0 = \omega_0 Q_0$ und unterscheidet sich in der Phase von der Ladung um ein Viertel eines Zeitraums. Zum Beispiel, mit $L = 0{,}25\,\mathrm{H}$ und $C = 4{,}0\,\mu\mathrm{F}$ hat es $\omega_0 = \dfrac{1}{\sqrt{1{,}0 \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^3\,\mathrm{rad/s}$, $f_0 \approx 159\,\mathrm{Hz}$ und $T \approx 6{,}28\,\mathrm{ms}$. Wenn der Kondensator auf $5{,}0\,\mathrm{V}$ geladen wurde, ist es $Q_0 = C V_0 = 20\,\mu\mathrm{C}$ und $I_0 = 1{,}0 \cdot 10^3 \cdot 20 \cdot 10^{-6}\,\mathrm{A} = 20\,\mathrm{mA}$.

::grafico{f="20*cos(x);-20*sin(x)" xmin=0 xmax=13 ymin=-24 ymax=30 nomi="t," legenda="q(t);i(t)" titolo="Ladung in $\mu\mathrm{C}$ und Strom in $\mathrm{mA}$ im LC-Kreis mit $\omega_0 = 1{,}0 \cdot 10^3\,\mathrm{rad/s}$ und $Q_0 = 20\,\mu\mathrm{C}$ bei $t$ in Millisekunden. Der Strombetrag ist am größten, wenn der Kondensator entladen ist"}

:::dimostrazione
Die Schaltung enthält keine Quellen oder Widerstände, so durch Kirchhoffs Schleife Regel die Spannung $\dfrac{q}{C}$ über den Kondensator und die Spannung $L\,\dfrac{di}{dt}$ über den Induktor zu Null. Da $i = \dfrac{dq}{dt}$ haben wir $\dfrac{di}{dt} = q''(t)$ und die Ladung erfüllt die Differentialgleichung
$$
L\,q''(t) + \frac{q(t)}{C} = 0 .
$$
Die Substitution zeigt, dass $q(t) = Q_0 \cos(\omega_0 t)$ eine Lösung ist. Seine Ableitungen sind $q'(t) = -\omega_0 Q_0 \sin(\omega_0 t)$ und $q''(t) = -\omega_0^2 Q_0 \cos(\omega_0 t)$, so
$$
L\,q'' + \frac{q}{C} = \left( -L\,\omega_0^2 + \frac{1}{C} \right) Q_0 \cos(\omega_0 t) = \left( -\frac{L}{LC} + \frac{1}{C} \right) Q_0 \cos(\omega_0 t) = 0 .
$$
Der Kondensator hat $Q_0$ Ladung und der Strom ist leer, also sind die Ausgangsbedingungen $q(0) = Q_0$ und $q'(0) = 0$ und die Funktion erfüllt sie. Für das Theorem der Existenz und Eindeutigkeit, das im Thema der Differenzgleichungen der Mathematik 5. Jahr gesehen wurde, ist dies die einzige Lösung. Der Strom ist die Ableitung $q'(t)$.
:::
::::

:::osservazione{#energia-lc titolo="Energie im LC-Stromkreis"}
In einem LC-Stromkreis bewegt sich Energie zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld des Induktors hin und her, während die Gesamtenergie konstant bleibt. Tatsächlich, mit den Ausdrücken im Theorem und $L\,\omega_0^2 = \dfrac{1}{C}$,
$$
\frac{q^2}{2C} + \frac{1}{2} L i^2 = \frac{Q_0^2}{2C} \cos^2(\omega_0 t) + \frac{1}{2} L\,\omega_0^2 Q_0^2 \sin^2(\omega_0 t) = \frac{Q_0^2}{2C} \left( \cos^2(\omega_0 t) + \sin^2(\omega_0 t) \right) = \frac{Q_0^2}{2C} .
$$
Wenn der Kondensator entladen wird, ist die gesamte Energie im Induktor, also $\dfrac{1}{2} L I_0^2 = \dfrac{Q_0^2}{2C}$. In der Schaltung mit $L = 0{,}25\,\mathrm{H}$ und $C = 4{,}0\,\mu\mathrm{F}$ geladen $5{,}0\,\mathrm{V}$ ist die Energie $\dfrac{1}{2} C V_0^2 = 50\,\mu\mathrm{J}$ und in der Tat $\dfrac{1}{2} \cdot 0{,}25 \cdot \left( 0{,}020 \right)^2\,\mathrm{J} = 50\,\mu\mathrm{J}$. In einem realen Stromkreis löst der Widerstand in den Drähten Energie durch Joule-Heizung und dämpft die Schwingungen.
:::

:::osservazione{#analogia-massa-molla titolo="Analogie mit Masse und Feder"}
Die Gleichung $L\,q'' + \dfrac{q}{C} = 0$ hat die gleiche Form wie die Gleichung $m\,x'' + k\,x = 0$ für eine Masse $m$, die an einer Feder der Federkonstante $k$ befestigt ist, so dass die beiden Systeme Term für Term entsprechen.

| Masse und Feder | LC-Stromkreis |
| --- | --- |
| Position $x$ | $q$ |
| Geschwindigkeit $v = x'$ | Strom $i = q'$ |
| Masse $m$ | Induktivität $L$ |
| Elastische Konstante $k$ | Umgekehrte Kapazität $\dfrac{1}{C}$ |
| kinetische Energie $\dfrac{1}{2} m v^2$ | Magnetische Energie $\dfrac{1}{2} L i^2$ |
| elastische Energie $\dfrac{1}{2} k x^2$ | Strom $\dfrac{q^2}{2C}$ |

Die Kreisfrequenz $\sqrt{\dfrac{k}{m}}$ der Feder entspricht beispielsweise $\sqrt{\dfrac{1}{LC}}$. Induktivität spielt die Rolle der Masse, weil sie sich gegen Veränderungen im Strom stellt, ebenso wie Masse gegen Änderungen in der Geschwindigkeit.
:::
