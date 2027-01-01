---
titolo: "Elektrische Schwingungen und Wechselstromkreise"
sommario: "Ladungsschwingungen im LC-Kreis, Dämpfung im RLC-Kreis, Verhalten von Widerstand, Kondensator und Spule bei sinusförmiger Spannung, Strom und Phasenverschiebung aus Zeigern und Impedanz, Resonanz, Leistungsfaktor und Transformation von Wechselspannungen."
---

## LC-Kreis und elektrische Schwingungen

Wir betrachten quasistationäre Stromkreise. Zu jedem Zeitpunkt ist die Stromstärke an allen Stellen eines Zweigs gleich. Diese Annahme ist erfüllt, wenn die Laufzeit eines elektromagnetischen Signals durch den Stromkreis gegenüber der Periodendauer der veränderlichen Größen vernachlässigbar ist. Abgesehen von ausdrücklich eingezeichneten Widerständen vernachlässigen wir den Widerstand der Leitungen.

:::richiamo{titolo="Kondensator und Induktor"}
Ein $C$ Kapazität Kondensator mit Ladung $q$ auf positive Kondensatorplatte hat die Spannung $\dfrac{q}{C}$ und speichert Energie $\dfrac{q^2}{2C}$. In einem Induktor der Induktivität $L$, der den Strom $i(t)$ führt, beträgt die selbstinduzierte Emf $-L\,\dfrac{di}{dt}$, also der potentielle Tropfen über den Induktor in Richtung des Stromes $L\,\dfrac{di}{dt}$; die gespeicherte Energie $\dfrac{1}{2} L i^2$. Die Argumente für Leiter, Kondensatoren und dielektrischen Strom sowie für die elektromagnetische Induktion sind zu nennen.
:::

:::richiamo{titolo="Bewegungsgleichung der harmonischen Schwingung"}
Die lineare Differentialgleichung der zweiten Ordnung $\ddot{x} + \omega^2 x = 0$ mit $\omega > 0$ hat die allgemeine Lösung $x(t) = A\cos(\omega t + \varphi)$, mit $A$ und $\varphi$ Konstanten, die durch die Ausgangsbedingungen fixiert sind. Siehe das Thema Mathematische Analyse 1 über Differentialgleichungen und das Thema Physik 1 über Schwingungen und harmonische Bewegung.
:::

::::teorema{#circuito-lc titolo="Oszillierende LC-Schleife"}
Betrachten Sie einen Kondensator der Kapazität $C$ mit Anfangsladung $Q_0$, der mit der Zeit $t = 0$ an einen idealen Induktivitäts-Induktivität $L$ angeschlossen ist, in einem Stromkreis mit vernachlässigbarem Widerstand. $q(t)$ sei die Ladung der zunächst positiven Platte und $i = \dfrac{dq}{dt}$ sei der Strom, wobei die positive Richtung diejenige sei, die Ladung auf diese Platte trage. Dann gilt
$$
q(t) = Q_0 \cos(\omega_0 t) , \qquad i(t) = -\omega_0 Q_0 \sin(\omega_0 t) , \qquad \omega_0 = \frac{1}{\sqrt{LC}} .
$$
Die Ladung oszilliert in harmonischer Bewegung mit **natürlicher Kreisfrequenz** $\omega_0$, Periode $T = 2\pi\sqrt{LC}$ und Frequenz $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$, und der Strom hat eine Amplitude $I_0 = \omega_0 Q_0$. Der $LC$-Kreis ist der einfachste elektrische Oszillator und wird zur Erzeugung von Signalen fester Frequenz verwendet. Mit $L = 10\,\mathrm{mH}$ und $C = 1{,}0\,\mu\mathrm{F}$ hat es $\omega_0 = \dfrac{1}{\sqrt{10^{-2} \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^4\,\mathrm{rad/s}$ und $f_0 \approx 1{,}6\,\mathrm{kHz}$.

::grafico{assi=0 uguale=1 linee="-0.42,1.63 0.42,1.63;-0.42,1.37 0.42,1.37;0,1.63 0,3 4,3 4,2.1;4,0.9 4.05,0.91 4.09,0.93 4.12,0.96 4.14,1 4.15,1.05 4.14,1.1 4.12,1.14 4.09,1.17 4.05,1.19 4,1.2 4,1.2 4.05,1.21 4.09,1.23 4.12,1.26 4.14,1.3 4.15,1.35 4.14,1.4 4.12,1.44 4.09,1.47 4.05,1.49 4,1.5 4,1.5 4.05,1.51 4.09,1.53 4.12,1.56 4.14,1.6 4.15,1.65 4.14,1.7 4.12,1.74 4.09,1.77 4.05,1.79 4,1.8 4,1.8 4.05,1.81 4.09,1.83 4.12,1.86 4.14,1.9 4.15,1.95 4.14,2 4.12,2.04 4.09,2.07 4.05,2.09 4,2.1;4,0.9 4,0 0,0 0,1.37" vettori="2.4,3,1.6,3,i" etichette="-0.95,1.38,C;0.6,1.75,+q;0.6,1.0,−q;4.6,1.38,L" xmin=-1.4 xmax=5.4 ymin=-0.5 ymax=3.6 titolo="Im $LC$-Kreis ist die positive Richtung von $i$ diejenige, in der der Strom Ladung auf die Platte mit Ladung $q$ bringt. Daher gilt $i = \dfrac{dq}{dt}$"}

:::dimostrazione
Wir durchqueren die Schleife in der positiven Richtung des Stroms. Der potentielle Tropfen über den Induktor ist $L\,\dfrac{di}{dt}$, und über den Kondensator, von der Platte mit Ladung $q$ zum anderen, es ist $\dfrac{q}{C}$. Es gibt keine Quellen in der Schleife, so dass durch die **Loop-Regel** die Summe der beiden Tropfen ist Null; mit $i = \dfrac{dq}{dt}$ erhalten wir
$$
L\,\frac{d^2 q}{dt^2} + \frac{q}{C} = 0
\quad\Longrightarrow\quad
\frac{d^2 q}{dt^2} + \omega_0^2\, q = 0 , \qquad \omega_0^2 = \frac{1}{LC} .
$$
Dies ist die Gleichung der harmonischen Bewegung, daher $q(t) = A\cos(\omega_0 t + \varphi)$. Im ersten Moment ist die Ladung $Q_0$ und der Strom ist Null, da vor dem Schließen der Schaltung kein Strom durch den Induktor fließt und der Strom in einem Induktor kontinuierlich variiert. Die Ausgangsbedingungen bilden das System
$$
\begin{cases}
A\cos\varphi = Q_0 \\[4pt]
-\omega_0 A \sin\varphi = 0
\end{cases}
$$
die mit $A > 0$ $\varphi = 0$ und $A = Q_0$ ergibt. $q(t)$ unterscheiden wir erhalten $i(t)$.
:::
::::

::::teorema{#energia-circuito-lc titolo="Energiespeicherung im LC-Stromkreis"}
Im $LC$ Stromkreis ist die Summe der elektrischen Energie des Kondensators und der magnetischen Energie des Induktors konstant:
$$
U = \frac{q^2}{2C} + \frac{1}{2} L i^2 = \frac{Q_0^2}{2C} .
$$
Die Energie fließt vom elektrischen Feld des Kondensators zweimal pro Periode zum Magnetfeld des Induktors und zurück. Wenn der Kondensator entladen wird, ist die gesamte Energie im Induktor, und der Strom ist maximal in der Größenordnung; Gleichsetzung der beiden Ausdrücke der Energie erhalten wir $\dfrac{Q_0^2}{2C} = \dfrac{1}{2} L I_0^2$, das heißt $I_0 = \dfrac{Q_0}{\sqrt{LC}} = \omega_0 Q_0$. In der Schaltung mit $L = 10\,\mathrm{mH}$ und $C = 1{,}0\,\mu\mathrm{F}$, wenn der Kondensator auf $10\,\mathrm{V}$ geladen ist, haben wir $Q_0 = 10\,\mu\mathrm{C}$, $U = 50\,\mu\mathrm{J}$ und $I_0 = 0{,}10\,\mathrm{A}$.

::grafico{f="cos(x);-sin(x)" xmin=-0.5 xmax=13 ymin=-1.5 ymax=1.6 nomi="t," legenda="q(t);i(t)" titolo="Ladung $q(t) = Q_0 \cos(\omega_0 t)$ und Strom $i(t) = -\omega_0 Q_0 \sin(\omega_0 t)$ in Einheiten von $Q_0$ und $\omega_0 Q_0$ mit der Zeit in Einheiten von $\dfrac{1}{\omega_0}$. Der Strombetrag ist maximal, wenn der Kondensator entladen ist"}

:::dimostrazione
Unterschiedlich $U$ in Bezug auf Zeit und mit $i = \dfrac{dq}{dt}$ erhalten wir
$$
\frac{dU}{dt} = \frac{q}{C}\,\frac{dq}{dt} + L\,i\,\frac{di}{dt} = i \left( \frac{q}{C} + L\,\frac{di}{dt} \right) = 0 ,
$$
weil der Ausdruck $\dfrac{q}{C} + L\,\dfrac{di}{dt}$ durch die Regel der Schleife Null ist. $U$ ist also konstant und gleich dem Anfangswert $\dfrac{Q_0^2}{2C}$, berechnet wenn der Strom Null ist.
:::
::::

:::osservazione{#analogia-meccanica titolo="Analogie mit dem Masse-Fol-Oszillator"}
Die Gleichung $L\ddot{q} + \dfrac{q}{C} = 0$ hat dieselbe Form wie die Gleichung $m\ddot{x} + kx = 0$ des Massenfederoszillators, so dass jedes Ergebnis auf einem in das andere mit der folgenden Entsprechung übersetzt wird.

| Federpendel | Kreis $LC$ |
|---|---|
| Position $x$ | $q$ |
| Geschwindigkeit $v = \dot{x}$ | Strom $i = \dot{q}$ |
| Masse $m$ | Induktivität $L$ |
| Elastische Konstante $k$ | Umgekehrte Kapazität $\dfrac{1}{C}$ |
| kinetische Energie $\dfrac{1}{2} m v^2$ | Magnetische Energie $\dfrac{1}{2} L i^2$ |
| Energiepotenzial $\dfrac{1}{2} k x^2$ | Strom $\dfrac{q^2}{2C}$ |
| Dämpfungskoeffizient $b$ | Widerstand $R$ |

So wird zum Beispiel die Kreisfrequenz $\sqrt{\dfrac{k}{m}}$ des Oszillators $\sqrt{\dfrac{1}{LC}}$. Induktivität spielt die Rolle der Trägheit, weil sie sich gegen Veränderungen im Strom stellt, da Masse sich gegen Änderungen in der Geschwindigkeit stellt. Siehe das Thema Physik 1 über Schwingungen und harmonische Bewegung.
:::

## RLC-Reihenschaltung und gedämpfte Schwingungen

:::richiamo{titolo="Lineare Gleichungen der zweiten Ordnung mit konstanten Koeffizienten"}
Die Gleichung $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$, mit $\gamma > 0$ und $\omega_0 > 0$, hat die charakteristische Gleichung $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$, mit Wurzeln $\lambda = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Wenn $\gamma < \omega_0$ die Wurzeln komplexe Konjugate sind, mit dem realen Teil $-\gamma$ und dem imaginären Teil $\pm\omega_s$, wo $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$, und die allgemeine Lösung $A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$; wenn $\gamma > \omega_0$ ist es eine Kombination von zwei echten Exponentialen; wenn $\gamma = \omega_0$ ist es $(c_1 + c_2 t)\,e^{-\gamma t}$. Siehe auch das Thema "Differenzgleichungen der Analyse 1."
:::

::::teorema{#circuito-rlc-libero titolo="Geschwächte Oszillationen des RLC-Stromkreises"}
Betrachten Sie einen Kondensator der Kapazität $C$ mit anfänglicher Ladung $Q_0$, der durch einen Induktor der Induktivität $L$ und einen Widerstand $R$, verbunden in Reihe entladung. Die Ladung erfüllt die Gleichung
$$
L\,\frac{d^2 q}{dt^2} + R\,\frac{dq}{dt} + \frac{q}{C} = 0 ,
\qquad\text{also}\qquad
\ddot{q} + 2\gamma\,\dot{q} + \omega_0^2\, q = 0 ,
\qquad
\gamma = \frac{R}{2L} , \quad \omega_0 = \frac{1}{\sqrt{LC}} .
$$
Das Verhalten hängt vom Vergleich zwischen $R$ und dem **kritischen Widerstand** $R_c = 2\sqrt{\dfrac{L}{C}}$ ab, der $\gamma = \omega_0$ entspricht.

- Wenn $R < R_c$ (unterlaufen) schwingt die Ladung mit abnehmender Amplitude, $q(t) = A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$, mit Kreisfrequenz $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$ kleiner als $\omega_0$.
- Wenn $R = R_c$ (kritische Dämpfung), neigt die Ladung zu Null ohne oszillieren; unter den Regimen ohne Schwingungen ist es das, in dem die Ladung am schnellsten verschwindet.
- Wenn $R > R_c$ (überschäumend), neigt die Ladung zu Null ohne oszillieren, langsamer als im kritischen Fall.

Der Widerstand spielt im Stromkreis die Rolle der zähflüssigen Reibung im mechanischen Oszillator. Mit $L = 10\,\mathrm{mH}$, $C = 1{,}0\,\mu\mathrm{F}$ und $R = 2{,}0\,\Omega$ haben wir $R_c = 200\,\Omega$, also ist die Schaltung unterbewertet, mit $\gamma = 100\,\mathrm{s^{-1}}$ und $\omega_s \approx \omega_0 = 1{,}0 \cdot 10^4\,\mathrm{rad/s}$.

::grafico{f="exp(-0.12*x)*cos(2*x)" curve="t-21*floor(t/21),(1-2*floor(t/21))*exp(-0.12*(t-21*floor(t/21))),0,41.9" xmin=-0.5 xmax=20 ymin=-1.3 ymax=1.4 nomi="t,q" legenda="q(t);\pm Q_0 e^{-\gamma t}" titolo="Entladung eines schwach gedämpften $RLC$-Kreises. Die Ladung schwingt mit Kreisfrequenz $\omega_s$ und ihre Amplitude fällt wie $Q_0 e^{-\gamma t}$ mit $\gamma = \dfrac{R}{2L}$ ab"}

:::dimostrazione
Wir durchqueren die Schleife in der positiven Richtung des Stroms, mit $i = \dfrac{dq}{dt}$. Der mögliche Rückgang über den Widerstand ist $Ri$ nach Ohm's Gesetz, und die Tropfen über den Kondensator und den Induktor sind die der $LC$ Schaltung. Durch die Regel der Schleife ist die Summe der drei Tropfen Null, also $L\ddot{q} + R\dot{q} + \dfrac{q}{C} = 0$, und dividieren durch $L$ erhalten wir die zweite Form. Die charakteristische Gleichung $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$ hat Diskriminant $4\left( \gamma^2 - \omega_0^2 \right)$. Wenn $\gamma < \omega_0$ die Wurzeln komplexe Konjugate mit realem Teil $-\gamma$ sind, ist die Ladung eine Schwingung der Kreisfrequenz $\omega_s$ multipliziert mit $e^{-\gamma t}$. Wenn $\gamma \geq \omega_0$ die Wurzeln real und negativ sind, sind die Lösungen seit $\sqrt{\gamma^2 - \omega_0^2} < \gamma$ also Kombinationen von abnehmenden Exponentialen, die möglicherweise mit $t$ multipliziert werden, die nicht oszillieren. $\gamma < \omega_0$ ist schließlich $\dfrac{R}{2L} < \dfrac{1}{\sqrt{LC}}$ gleich, das heißt $R < 2\sqrt{\dfrac{L}{C}}$.
:::
::::

:::osservazione{#energia-rlc titolo="Energie im Widerstandskörper abgeführt"}
Die Differenzierung der Energie $U = \dfrac{q^2}{2C} + \dfrac{1}{2} L i^2$ und mit Hilfe der Gleichung des Stromkreises erhalten wir
$$
\frac{dU}{dt} = i \left( \frac{q}{C} + L\,\frac{di}{dt} \right) = -R\,i^2 ,
$$
Die Energie wird also mit der Geschwindigkeit $R i^2$ abgeführt, die durch **Joule-Heizung** im Widerstand abgeführt wird. In der unterbelasteten Regelung und $\gamma$ viel kleiner als $\omega_0$ ist die Energie die eines $LC$-Kreises mit maximaler Ladung $Q_0 e^{-\gamma t}$, das heißt,
$$
U(t) \approx \frac{Q_0^2}{2C}\,e^{-2\gamma t} = U_0\, e^{-\frac{R}{L} t} .
$$
Die Energiehälften nach der Zeit $\dfrac{L \ln 2}{R}$; in der Schaltung mit $R = 2{,}0\,\Omega$ und $L = 10\,\mathrm{mH}$ beträgt diese Zeit etwa $3{,}5\,\mathrm{ms}$, entspricht etwa fünfeinhalb Perioden.
:::

## Wechselspannungen und Wechselströme

:::definizione{#grandezza-alternata titolo="Spannung und Wechselstrom"}
Eine Spannung wird **sinusförmige sinusförmige Alternative** genannt, wenn sie die Form hat
$$
v(t) = V_0 \sin(\omega t + \alpha) ,
$$
wobei $V_0 > 0$ die Amplitude oder Spitzenwert ist, $\omega$ die Pulsierung, in $\mathrm{rad/s}$ und $\alpha$ die Anfangsphase ist. Die Frequenz beträgt $f = \dfrac{\omega}{2\pi}$, im Hertz, und die Periode ist $T = \dfrac{1}{f}$. Ähnlich hat ein Wechselstrom die Form $i(t) = I_0 \sin(\omega t + \beta)$. Eine Wechselspannung wird von einem Lichtmaschiner gewonnen, in dem eine Spule mit konstanter Winkelgeschwindigkeit in einem homogenen Magnetfeld rotiert; siehe das Thema elektromagnetische Induktion. Das europäische Haushaltsnetz hat Frequenz $f = 50\,\mathrm{Hz}$, daher Kreisfrequenz $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$.
:::

:::definizione{#valore-efficace titolo="Effektivwert"}
Der **rms-Wert** (Wurzelmittel-Quadrat) eines periodischen Stroms $i(t)$ des Perioden-$T$ ist die Quadratwurzel des Mittelwerts von $i^2$ über einen Zeitraum:
$$
I_{\text{eff}} = \sqrt{\frac{1}{T}\int_0^T i^2(t)\,dt} .
$$
Der rms-Wert $V_{\text{eff}}$ einer Spannung ist auf die gleiche Weise definiert. Die physische Bedeutung folgt dem Joule-Effekt. Ein $R$-Weg-Widerstand vom $i(t)$-Strom löst die Instantleistung $R\,i^2$ ab, so dass die mittlere Leistung über einen Zeitraum von $R\,I_{\text{eff}}^2$; der effektive Wert ist daher die Intensität des Gleichstroms, der in einem Widerstandswiderstand die gleiche mittlere Leistung wie der Wechselstrom ausschüttet.
:::

::::teorema{#efficace-sinusoidale titolo="Wirksamer Wert einer sinusförmigen Größe"}
Für einen sinusförmigen Strom $i(t) = I_0 \sin(\omega t + \beta)$ und für eine sinusförmige Spannung $v(t) = V_0 \sin(\omega t + \alpha)$ haben wir
$$
I_{\text{eff}} = \frac{I_0}{\sqrt{2}} , \qquad V_{\text{eff}} = \frac{V_0}{\sqrt{2}} .
$$
Die für das Netz und für Geräte angegebenen Werte von Wechselspannung und Strom sind rms-Werte, und Wechselstrom-Voltmeter und -Amperemeter werden darauf kalibriert. Die Netzspannung von $230\,\mathrm{V}$ hat daher eine Amplitude $V_0 = 230\sqrt{2}\,\mathrm{V} \approx 325\,\mathrm{V}$.

:::dimostrazione
Mit der Doppelwinkelformel $\sin^2\theta = \dfrac{1 - \cos(2\theta)}{2}$, so
$$
\frac{1}{T}\int_0^T I_0^2 \sin^2(\omega t + \beta)\,dt = \frac{I_0^2}{2} - \frac{I_0^2}{2T}\int_0^T \cos(2\omega t + 2\beta)\,dt = \frac{I_0^2}{2} ,
$$
weil der Kosinus zwei volle Perioden im Intervall $[0, T]$ vollendet und sein Integral Null ist. Die Quadratwurzel nehmen wir, wir erhalten den Anspruch; für die Spannung ist die Berechnung identisch.
:::
::::

## Widerstand, Kondensator und Spule im Wechselstromkreis

In diesem Abschnitt wird die Spannung $v(t) = V_0 \sin(\omega t)$ über eine einzelne Komponente aufgetragen, und der Gleichstrom wird bestimmt.

:::teorema{#resistore-in-alternata titolo="Wechselstromwiderständer"}
Wenn die Spannung über einen Widerstand $R$ $v(t) = V_0 \sin(\omega t)$ beträgt, ist der Strom
$$
i(t) = \frac{V_0}{R}\,\sin(\omega t) ,
$$
dann hat es Amplitude $I_0 = \dfrac{V_0}{R}$ und ist **in Phase** mit Spannung. Das Ergebnis folgt dem Ohm-Gesetz, das sofort hält, und das Verhältnis der rms-Werte ist ebenfalls $\dfrac{V_{\text{eff}}}{I_{\text{eff}}} = R$. Für die Definition des effektiven Wertes ist die durchschnittliche abgestrahlte Leistung $R\,I_{\text{eff}}^2 = \dfrac{V_{\text{eff}}^2}{R}$; eine $60\,\mathrm{W}$-Glühlampe mit $230\,\mathrm{V}$ hat somit $R = \dfrac{230^2}{60}\,\Omega \approx 8{,}8 \cdot 10^2\,\Omega$ und wird von der effektiven Leistung $\dfrac{60}{230}\,\mathrm{A} \approx 0{,}26\,\mathrm{A}$ angetrieben.
:::

::::teorema{#condensatore-in-alternata titolo="Wechselstrom-Kondensator"}
Wenn die Spannung über einen Kondensator der Kapazität $C$ $v(t) = V_0 \sin(\omega t)$ ist, ist der Strom
$$
i(t) = \omega C V_0 \cos(\omega t) = \frac{V_0}{X_C}\,\sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_C = \frac{1}{\omega C} .
$$
Der Strom ist **im Voraus** von $\dfrac{\pi}{2}$ auf der Spannung, dh erreicht das Maximum ein Viertel vor, und die Breiten sind durch $V_0 = X_C I_0$ gebunden. Die Menge $X_C$ wird **kapazitive Reaktanz** genannt und wird in Ohm gemessen; im Verhältnis der Amplitude spielt sie die Rolle des Widerstands, aber der Kondensator löst keine Energie ab. Ein Kondensator von $10\,\mu\mathrm{F}$ bei einer Frequenz von $50\,\mathrm{Hz}$ hat $X_C = \dfrac{1}{314 \cdot 10^{-5}}\,\Omega \approx 318\,\Omega$, und unter der Netzspannung wird durch den effektiven Strom $\dfrac{230}{318}\,\mathrm{A} \approx 0{,}72\,\mathrm{A}$ gefahren.

::grafico{f="1.5*sin(x);cos(x)" segmenti="6.283,0,6.283,1;7.854,0,7.854,1.5" xmin=-0.5 xmax=13 ymin=-1.9 ymax=2.1 nomi="t," legenda="v(t);i(t)" titolo="Am Kondensator erreicht der Strom sein Maximum eine Viertelperiode vor der Spannung. Er eilt ihr also um $\dfrac{\pi}{2}$ voraus"}

:::dimostrazione
In jedem Augenblick ist die Ladung des Kondensators $q = Cv = CV_0\sin(\omega t)$, also
$$
i = \frac{dq}{dt} = \omega C V_0 \cos(\omega t) .
$$
Da $\cos(\omega t) = \sin\left( \omega t + \dfrac{\pi}{2} \right)$ hat der Strom eine Amplitude von $\omega C V_0 = \dfrac{V_0}{X_C}$ und Phase $\dfrac{\pi}{2}$.
:::
::::

::::teorema{#induttore-in-alternata titolo="Wechselstrom"}
Wenn die Spannung über einen idealen Induktivitäts-$L$ $v(t) = V_0 \sin(\omega t)$ beträgt, ist der Gleichstrom
$$
i(t) = -\frac{V_0}{\omega L}\cos(\omega t) = \frac{V_0}{X_L}\,\sin\left( \omega t - \frac{\pi}{2} \right) ,
\qquad
X_L = \omega L .
$$
Die Stromstärke **lags** die Spannung um $\dfrac{\pi}{2}$ und die Amplitude sind durch $V_0 = X_L I_0$ verbunden. Die Menge $X_L$ wird **induktive Reaktanz** genannt und wird in Ohm gemessen, seit $1\,\mathrm{H} \cdot 1\,\mathrm{s^{-1}} = 1\,\Omega$. Ein Induktor von $0{,}50\,\mathrm{H}$ bei der Frequenz von $50\,\mathrm{Hz}$ hat $X_L = 314 \cdot 0{,}50\,\Omega \approx 157\,\Omega$.

:::dimostrazione
Der potentielle Rückgang über den Induktor beträgt $L\,\dfrac{di}{dt}$, also $\dfrac{di}{dt} = \dfrac{V_0}{L}\sin(\omega t)$ und,
$$
i(t) = -\frac{V_0}{\omega L}\cos(\omega t) + c .
$$
Die Konstante $c$ ist ein Gleichstrom, der auf dem Wechselstrom überlagert wird; wegen des Widerstandes, wie klein, eines realen Induktors verschwindet diese Komponente nach einem Transienten, also im Gleichstrom $c = 0$. Da $-\cos(\omega t) = \sin\left( \omega t - \dfrac{\pi}{2} \right)$ hat der Strom eine Amplitude von $\dfrac{V_0}{\omega L}$ und Phase $-\dfrac{\pi}{2}$.
:::
::::

:::osservazione{#reattanze-e-frequenza titolo="Reaktionen und Frequenz"}
Die induktive Reaktanz $X_L = \omega L$ wächst mit der Kreisfrequenz, während die kapazitive Reaktanz $X_C = \dfrac{1}{\omega C}$ abnimmt. Bei niedrigen Frequenzen ist die kapazitive Reaktanz groß und die induktive ist klein, so dass der Kondensator wenig Strom durchlässt und der Induktor eine kleine Spannung darüber hat; bei hohen Frequenzen passiert das Gegenteil. Im Grenzwert $\omega \to 0$, also im Gleichstrom im steady state, unterbricht der Kondensator den Stromkreis und der ideale Induktor hat eine Nullspannung über ihn. Filter, die die Komponenten eines Signals bei unterschiedlichen Frequenzen trennen, basieren auf dieser Abhängigkeit.
:::

## Zeiger

:::definizione{#fasore titolo="Faser"}
Mit einer sinusförmigen Größe $a(t) = A_0 \sin(\omega t + \alpha)$ verbindet sich sein **Schalter**, der Träger der Ebene der Länge $A_0$, der mit der horizontalen Achse den Winkel $\omega t + \alpha$ bildet und dann mit der Winkelgeschwindigkeit $\omega$ gegen den Uhrzeigersinn dreht. Die Vertikalkomponente des Phasors ist in jedem Augenblick $a(t)$.

Der Phasor macht Operationen auf sinusförmigen Größen mit der gleichen Kreisfrequenz geometrisch. Ihre Phasoren rotieren zusammen, so dass die Phasenverschiebung zwischen zwei Größen der feste Winkel zwischen den Phasoren ist. Außerdem ist die Vertikalkomponente einer Vektorsumme die Summe der Komponenten, daher ist der Phasor von $a(t) + b(t)$ die Vektorsumme der Phasoren. So hat $3\sin(\omega t) + 4\sin\left( \omega t + \dfrac{\pi}{2} \right)$ als Phasor die Summe von zwei senkrechten Vektoren der Länge $3$ und $4$, also ist es ein Sinusoid der Amplitude $5$ und der Phase $\arctan\dfrac{4}{3} \approx 0{,}93\,\mathrm{rad}$. In Diagrammen werden die Phasoren zum Zeitpunkt $t = 0$ gezeichnet; die Längen sind oft die rms-Werte anstelle der Amplitude, da erstere sich vom letzteren durch den gemeinsamen Faktor $\sqrt{2}$ unterscheiden und die Winkel gleich bleiben.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" uguale=1 vettori="0,0,1.286,1.532,A₀" segmenti="1.286,1.532,0,1.532" punti="0,1.532,pieno" etichette="0.5,0.22,ωt + α;-0.45,1.68,a(t)" xmin=-2.7 xmax=2.9 ymin=-2.5 ymax=2.8 legenda=0 titolo="Der Zeiger von $a(t) = A_0 \sin(\omega t + \alpha)$ hat die Länge $A_0$ und dreht sich gegen den Uhrzeigersinn mit Winkelgeschwindigkeit $\omega$. Seine Projektion auf die vertikale Achse ist $a(t)$"}

:::

:::richiamo{titolo="Exponentielle Form komplexer Zahlen"}
Für jede echte $\theta$ Euler Formel $e^{j\theta} = \cos\theta + j\sin\theta$ hält, und jede nicht Null komplexe Zahl kann als $z = |z|\,e^{j\theta}$ geschrieben werden. Das Produkt aus zwei komplexen Zahlen hat als Modul das Produkt der Moduli und als Argument die Summe der Argumente; insbesondere, Multiplikation mit $j = e^{j\frac{\pi}{2}}$ dreht eine Zahl um $\dfrac{\pi}{2}$ gegen den Uhrzeigersinn in der komplexen Ebene. In der Elektrotechnik wird die imaginäre Einheit mit $j$ bezeichnet, weil der Buchstabe $i$ den Strom bezeichnet. Siehe das Thema Mathematische Analyse 1 über komplexe Zahlen.
:::

:::definizione{#impedenza-complessa titolo="Komplexe Impeßwirkung"}
Die Identifikation der Ebene der Phasoren mit der komplexen Ebene, der Phasor von $a(t) = A_0 \sin(\omega t + \alpha)$ zum Zeitpunkt $t = 0$ ist die komplexe Zahl $\tilde{A} = A_0\, e^{j\alpha}$, und $a(t)$ ist der imaginäre Teil von $\tilde{A}\,e^{j\omega t}$. Die **komplexe Impedanz** einer Komponente ist das Verhältnis $Z = \dfrac{\tilde{V}}{\tilde{I}}$ des Phasors der Spannung, die über sie zum Phasor des Stroms durch sie hindurch geht. Aus den Theoremen auf dem Widerstand, dem Kondensator und dem Induktor in AC folgt, dass
$$
Z_R = R , \qquad Z_L = j\omega L , \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C} .
$$
Der Betrag der Impedanz ist das Verhältnis der Amplitude, und das Argument ist die Leitung der Spannung über den Strom; für den Induktor $|Z_L| = X_L$ und die Spannungsführung durch $\dfrac{\pi}{2}$, für den Kondensator $|Z_C| = X_C$ und die Spannung verzögert sich um $\dfrac{\pi}{2}$.

Kirchhoffs Gesetze halten sofort und der Phasor einer Summe ist die Summe der Phasoren, so dass Kirchhoffs Gesetze auch für Phasoren halten. Daraus folgt, dass Bauteile in Reihe Impedanz $Z = Z_1 + Z_2 + \dots$ haben und Bauteile parallel $\dfrac{1}{Z} = \dfrac{1}{Z_1} + \dfrac{1}{Z_2} + \dots$ haben, mit den gleichen Regeln wie Widerstände im Gleichstrom. Zum Beispiel hat ein $30\,\Omega$ Widerstand in Reihe mit einem Induktor der Reaktion $40\,\Omega$ eine Impedanz $Z = (30 + 40j)\,\Omega$, des Betrags $50\,\Omega$.
:::

## RLC-Reihenschaltung bei sinusförmiger Anregung

::::teorema{#impedenza-rlc titolo="Impedanz des RLC-Stromkreises in der Reihe"}
Ein Wechselstromgenerator $v(t) = V_0 \sin(\omega t)$ versorgt einen $R$-Widerstandsgerät, einen $L$-Induktor und einen $C$-Kondensator, der in Reihe angeschlossen ist. Bei Drehzahl ist der Strom
$$
i(t) = I_0 \sin(\omega t - \varphi) ,
\qquad
I_0 = \frac{V_0}{Z} ,
$$
wobei die **Impedanz**$Z$ und die**Phasenverschiebung** $\varphi$
$$
Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left( \omega L - \frac{1}{\omega C} \right)^2} ,
\qquad
\tan\varphi = \frac{X_L - X_C}{R} , \quad -\frac{\pi}{2} < \varphi < \frac{\pi}{2} .
$$
Die gleiche Relation zwischen den rms-Werten, $I_{\text{eff}} = \dfrac{V_{\text{eff}}}{Z}$. Das Theorem gilt auch für Schaltungen mit nur zwei Komponenten, Einstellung $X_L = 0$ für einen $RC$ Stromkreis und $X_C = 0$ für einen $RL$ Stromkreis. Der Steady State wird nach einem transienten, das eine Lösung des freien $RLC$ Stromkreises ist, erreicht und zerfällt als $e^{-\gamma t}$.

::grafico{assi=0 uguale=1 linee="0.42,1.5 0.41,1.57 0.4,1.63 0.37,1.69 0.34,1.75 0.3,1.8 0.25,1.84 0.19,1.87 0.13,1.9 0.07,1.91 0,1.92 -0.07,1.91 -0.13,1.9 -0.19,1.87 -0.25,1.84 -0.3,1.8 -0.34,1.75 -0.37,1.69 -0.4,1.63 -0.41,1.57 -0.42,1.5 -0.41,1.43 -0.4,1.37 -0.37,1.31 -0.34,1.25 -0.3,1.2 -0.25,1.16 -0.19,1.13 -0.13,1.1 -0.07,1.09 0,1.08 0.07,1.09 0.13,1.1 0.19,1.13 0.25,1.16 0.3,1.2 0.34,1.25 0.37,1.31 0.4,1.37 0.41,1.43 0.42,1.5;-0.25,1.5 -0.23,1.54 -0.2,1.57 -0.18,1.6 -0.15,1.62 -0.13,1.63 -0.1,1.62 -0.08,1.6 -0.05,1.57 -0.03,1.54 0,1.5 0.03,1.46 0.05,1.43 0.08,1.4 0.1,1.38 0.13,1.37 0.15,1.38 0.18,1.4 0.2,1.43 0.23,1.46 0.25,1.5;0,1.92 0,3 1,3;1,3 1.06,3.18 1.18,2.82 1.29,3.18 1.41,2.82 1.52,3.18 1.64,2.82 1.76,3.18 1.88,2.82 1.99,3.18 2.11,2.82 2.22,3.18 2.34,2.82 2.4,3;2.4,3 3.4,3;3.4,3 3.41,3.05 3.43,3.1 3.47,3.14 3.52,3.17 3.57,3.17 3.63,3.17 3.68,3.14 3.72,3.1 3.74,3.05 3.75,3 3.75,3 3.76,3.05 3.78,3.1 3.82,3.14 3.87,3.17 3.92,3.17 3.98,3.17 4.03,3.14 4.07,3.1 4.09,3.05 4.1,3 4.1,3 4.11,3.05 4.13,3.1 4.17,3.14 4.22,3.17 4.28,3.17 4.33,3.17 4.38,3.14 4.42,3.1 4.44,3.05 4.45,3 4.45,3 4.46,3.05 4.48,3.1 4.52,3.14 4.57,3.17 4.62,3.17 4.68,3.17 4.73,3.14 4.77,3.1 4.79,3.05 4.8,3;4.8,3 6,3 6,1.63;5.58,1.63 6.42,1.63;5.58,1.37 6.42,1.37;6,1.37 6,0 0,0 0,1.08" vettori="3.4,0,2.6,0,i" etichette="1.55,3.5,R;3.95,3.65,L;6.6,1.38,C;-1.5,1.38,v(t)" xmin=-1.7 xmax=7.2 ymin=-0.6 ymax=4.0 titolo="$RLC$-Reihenschaltung mit Wechselspannungsquelle $v(t) = V_0 \sin(\omega t)$"}

:::dimostrazione
Der gleiche Strom fließt durch die drei Komponenten in Reihe, und sein Phasor ist $\tilde{I} = I_0\,e^{-j\varphi}$. Durch die Definition der komplexen Impedanz sind die Phasoren der Spannungen über die Komponenten $R\,\tilde{I}$, $jX_L\,\tilde{I}$ und $-jX_C\,\tilde{I}$, und durch die Regel der Schleife ist ihre Summe der Phasor $\tilde{V} = V_0$ der Quellspannung:
$$
V_0 = \left( R + j(X_L - X_C) \right) I_0\, e^{-j\varphi} .
$$
Die komplexe Zahl $R + j(X_L - X_C)$ hat den Betrag $Z$ und Argument $\varphi$, mit $\tan\varphi = \dfrac{X_L - X_C}{R}$ und $\varphi \in \left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$, weil der reale Teil $R$ positiv ist. Also $V_0 = Z\,e^{j\varphi} \cdot I_0\,e^{-j\varphi} = Z I_0$, also $I_0 = \dfrac{V_0}{Z}$. Geometrisch gesehen hat der Phasor der Spannung über den Widerstand die Richtung des Stroms, die Phasoren der Spannungen über den Induktor und den Kondensator sind senkrecht zueinander und einander gegenüber, und die Ausgangsspannung ist die Hypotenuse des rechten Dreiecks mit Beinen $R I_0$ und $(X_L - X_C)\, I_0$.
:::
::::

:::osservazione{#carattere-induttivo-capacitivo titolo="Induktiver Stromkreis und kapazitiver Stromkreis"}
Das Vorzeichen der Phasenverschiebung hängt davon ab, welche Reaktion vorherrscht.

- Wenn $X_L > X_C$, dann $\varphi > 0$ und der Strom verzögert die Spannung; die Schaltung wird **induktiv** genannt.
- Wenn $X_L < X_C$, dann $\varphi < 0$ und der Strom führt die Spannung; die Schaltung wird **kapazitiv** genannt.
- Wenn $X_L = X_C$, dann $\varphi = 0$ und $Z = R$, so sind Strom und Spannung in Phase wie in einem Widerstand; dies ist die Resonanzbedingung.
:::

:::esempio{titolo="RLC-Stromkreis, der vom Netzwerk betrieben wird"}
Ein $40\,\Omega$ Widerstandsschalter, ein $0{,}20\,\mathrm{H}$ Induktor und ein $100\,\mu\mathrm{F}$-Kondensator werden mit $V_{\text{eff}} = 230\,\mathrm{V}$ und $f = 50\,\mathrm{Hz}$ vom Netz angetrieben. Die Reaktanzen sind $X_L = 314 \cdot 0{,}20\,\Omega \approx 62{,}8\,\Omega$ und $X_C = \dfrac{1}{314 \cdot 10^{-4}}\,\Omega \approx 31{,}8\,\Omega$, also
$$
Z = \sqrt{40^2 + 31{,}0^2}\,\Omega \approx 50{,}6\,\Omega ,
\qquad
I_{\text{eff}} = \frac{230}{50{,}6}\,\mathrm{A} \approx 4{,}5\,\mathrm{A} ,
\qquad
\varphi = \arctan\frac{31{,}0}{40} \approx 38^\circ .
$$
Die Schaltung ist induktiv und der Strom verzögert die Spannung um ca. $38^\circ$. Die rms Spannungen über die Komponenten sind $V_R = R I_{\text{eff}} \approx 182\,\mathrm{V}$, $V_L = X_L I_{\text{eff}} \approx 286\,\mathrm{V}$ und $V_C = X_C I_{\text{eff}} \approx 145\,\mathrm{V}$.

::grafico{assi=0 uguale=1 vettori="0,0,3.03,2.35,V;0,0,0,4.76,VL;0,0,0,-2.41,VC;0,0,3.03,0" segmenti="3.03,0,3.03,2.35;0,2.35,3.03,2.35" etichette="0.42,0.12,φ;1.31,-0.45,VR" xmin=-4 xmax=7.4 ymin=-2.9 ymax=5.4 titolo="Zeiger der Effektivspannungen im Beispiel. $V_R$ zeigt in Stromrichtung, $V_L$ eilt um $\dfrac{\pi}{2}$ voraus, $V_C$ hinkt um $\dfrac{\pi}{2}$ nach. Die Summe $V$ bildet mit dem Strom den Winkel $\varphi$"}

:::

:::attenzione{#tensioni-sfasate}
Die rms Spannungen über Komponenten in Reihe fügen *nicht* als Zahlen hinzu, weil sie aus der Phase heraus sind. In der $RLC$ Schaltung, die vom Netz geliefert wird, haben wir $V_R + V_L + V_C \approx 612\,\mathrm{V}$, während die Quelle $230\,\mathrm{V}$ liefert; die richtige Beziehung ist die zwischen den Phasoren, $V_{\text{eff}} = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{182^2 + 141^2}\,\mathrm{V} \approx 230\,\mathrm{V}$. Insbesondere die Spannung über den Induktor, $286\,\mathrm{V}$, übersteigt die der Quelle.
:::

## Resonanz

::::teorema{#risonanza-rlc titolo="RLC-Reihenschaltung-Resistenz"}
In der Reihenschaltung $RLC$ Schaltung mit einer Spannung von festem Amplitude $V_0$ und variabler Kreisfrequenz $\omega$, die Stromamplitude
$$
I_0(\omega) = \frac{V_0}{\sqrt{R^2 + \left( \omega L - \frac{1}{\omega C} \right)^2}}
$$
ist maximal für $\omega = \omega_0 = \dfrac{1}{\sqrt{LC}}$, die natürliche Kreisfrequenz des $LC$ Schaltung. Bei **Resonanz** haben wir $X_L = X_C$, $Z = R$, $\varphi = 0$ und $I_0 = \dfrac{V_0}{R}$. Die Resonanz ermöglicht die Frequenzwahl; z.B. wählt ein Radioempfänger eine Station, indem er die Kapazität eines Schwingungskreises so lange einstellt, bis $f_0$ mit der Frequenz der Station übereinstimmt. Mit $L = 0{,}25\,\mathrm{mH}$ benötigt eine Station bei $1{,}0\,\mathrm{MHz}$ $C = \dfrac{1}{(2\pi f_0)^2 L} \approx 1{,}0 \cdot 10^{-10}\,\mathrm{F} = 100\,\mathrm{pF}$.

::grafico{f="500/sqrt(50^2+(20*x-2000/x)^2)+0*sqrt(x);500/sqrt(100^2+(20*x-2000/x)^2)+0*sqrt(x)" asintoti="x=10" xmin=-0.4 xmax=19.5 ymin=-0.5 ymax=12 nomi="ω,I" legenda="R = 50\,\Omega;R = 100\,\Omega" titolo="Effektivstrom in Abhängigkeit von der Kreisfrequenz ($\omega$ in $10^3\,\mathrm{rad/s}$, $I_{\text{eff}}$ in $\mathrm{mA}$) für $L = 20\,\mathrm{mH}$, $C = 0{,}50\,\mu\mathrm{F}$ und $V_{\text{eff}} = 0{,}50\,\mathrm{V}$. Das Maximum liegt bei $\omega_0 = 10^4\,\mathrm{rad/s}$. Bei geringerem Widerstand ist die Spitze höher und schmaler"}

:::dimostrazione
Der Zähler $V_0$ ist nicht von $\omega$ abhängig, also ist $I_0$ maximal, wenn der Nenner minimal ist. Der Radicand ist die Summe der Konstante $R^2$ und des Quadrats $\left( \omega L - \dfrac{1}{\omega C} \right)^2 \geq 0$, die verschwindet, wenn und nur wenn $\omega L = \dfrac{1}{\omega C}$, das heißt, für $\omega^2 = \dfrac{1}{LC}$. An diesem Punkt nimmt der Nenner seinen Mindestwert $R$ und $\tan\varphi = 0$.
:::
::::

:::definizione{#fattore-di-qualita titolo="Gütefaktor und Bandbreite"}
Der **Gütefaktor** der Reihenschaltung $RLC$ Schaltung ist die dimensionslose Zahl
$$
Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} .
$$
Die **Bandbreite** ist das Intervall der Kreisfrequenzen, in denen $I_0 \geq \dfrac{I_{0,\max}}{\sqrt{2}}$, d.h. die im Widerstand abgeführte Leistung mindestens die Hälfte der Resonanz ist. Am Endpunkt haben wir $Z = \sqrt{2}\,R$, das heißt $\omega L - \dfrac{1}{\omega C} = \pm R$; die positiven Lösungen dieser beiden quadratischen Gleichungen in $\omega$ sind $\omega_\pm = \sqrt{\omega_0^2 + \dfrac{R^2}{4L^2}} \pm \dfrac{R}{2L}$, also ist die Breite des Bandes
$$
\Delta\omega = \omega_+ - \omega_- = \frac{R}{L} = \frac{\omega_0}{Q} .
$$
Ein großer Gütefaktor entspricht einer engen Resonanz, das heißt einem sehr selektiven Stromkreis. Die Radioempfängerschaltung mit $L = 0{,}25\,\mathrm{mH}$ und $f_0 = 1{,}0\,\mathrm{MHz}$, wenn sie $R = 10\,\Omega$ hat, hat $Q = \dfrac{2\pi \cdot 10^6 \cdot 2{,}5 \cdot 10^{-4}}{10} \approx 157$ und $\Delta\omega = 4{,}0 \cdot 10^4\,\mathrm{rad/s}$, das heißt, ein Band etwa $6{,}4\,\mathrm{kHz}$ breit in der Frequenz.
:::

:::osservazione{#tensioni-alla-risonanza titolo="Spannung am Getriebe und Kondensator bei Resonanz"}
Bei der Resonanz haben die Spannungen über den Induktor und den Kondensator die gleiche Amplitude $X_L I_0 = \omega_0 L\,\dfrac{V_0}{R} = Q\,V_0$ und befinden sich in entgegengesetzter Phase, so dass ihre Summe zu jedem Augenblick Null ist und die Ausgangsspannung die Spannung über den Widerstand gleicht. Bei $Q$ ist jede der beiden Spannungen größer als die der Quelle; bei $V_{\text{eff}} = 5{,}0\,\mathrm{V}$ und $Q = 20$ wird der Kondensator beispielsweise einer Rms-Spannung von $100\,\mathrm{V}$ ausgesetzt, und dies wird bei der Auswahl der Komponenten berücksichtigt.
:::

## Leistung im Wechselstromkreis

::::teorema{#potenza-media titolo="Mittlere Leistung"}
Ein Stromkreis, der von der Spannung $v(t) = V_0 \sin(\omega t)$ angetrieben und vom Strom $i(t) = I_0 \sin(\omega t - \varphi)$ geleitet wird, absorbiert die Instantleistung $p(t) = v(t)\,i(t)$, deren Mittelwert über einen Zeitraum von
$$
P = \frac{1}{2} V_0 I_0 \cos\varphi = V_{\text{eff}}\, I_{\text{eff}} \cos\varphi .
$$
Die durchschnittliche Leistung hängt daher von der Phasenverschiebung sowie von den rms-Werten ab. Für einen Widerstand $\varphi = 0$ und $P = V_{\text{eff}} I_{\text{eff}}$. Für einen idealen Induktor oder Kondensator $\varphi = \pm\dfrac{\pi}{2}$ und $P = 0$, da die während eines Viertelzeitraums gespeicherte Energie im folgenden Quartal an die Quelle zurückgeführt wird.

::grafico{f="3*sin(x)*sin(x-pi/3);0.75" xmin=-0.5 xmax=13 ymin=-1 ymax=2.6 nomi="t,p" legenda="p(t);P" titolo="Die Momentanleistung $p(t) = v(t)\,i(t)$ mit Phasenverschiebung $\varphi = \dfrac{\pi}{3}$ schwingt mit doppelter Frequenz um den Mittelwert $P = \dfrac{1}{2} V_0 I_0 \cos\varphi$. Sie ist negativ, wenn die Schaltung Energie an die Quelle zurückgibt"}

:::dimostrazione
Mit Werners Produkt-zu-Summe Formel $\sin a \sin b = \dfrac{1}{2}\left( \cos(a - b) - \cos(a + b) \right)$ haben wir
$$
p(t) = V_0 I_0 \sin(\omega t)\sin(\omega t - \varphi) = \frac{1}{2} V_0 I_0 \cos\varphi - \frac{1}{2} V_0 I_0 \cos(2\omega t - \varphi) .
$$
Der erste Begriff ist konstant; der zweite oszilliert mit Kreisfrequenz $2\omega$, schließt zwei volle Perioden in einem Zeitraum $T$ ab und hat somit Nullmittel. Daher $P = \dfrac{1}{2} V_0 I_0 \cos\varphi$, und durch den rms Wert einer sinusförmigen Menge $\dfrac{1}{2} V_0 I_0 = \dfrac{V_0}{\sqrt{2}} \cdot \dfrac{I_0}{\sqrt{2}} = V_{\text{eff}} I_{\text{eff}}$.
:::
::::

:::definizione{#fattore-di-potenza titolo="Leistungsfaktor"}
Der **Leistungsfaktor** einer Schaltung ist $\cos\varphi$, wobei $\varphi$ die Phasenverschiebung zwischen Spannung und Strom ist; für einen passiven Stromkreis liegt er zwischen $0$ und $1$. In der Reihenschaltung $RLC$ Schaltung gibt das Phasor Dreieck $\cos\varphi = \dfrac{R}{Z}$, und seit $V_{\text{eff}} = Z I_{\text{eff}}$ erhalten wir
$$
P = V_{\text{eff}}\, I_{\text{eff}}\,\frac{R}{Z} = R\, I_{\text{eff}}^2 .
$$
Die gesamte durchschnittliche Leistung wird im Widerstand abgeführt, während der Induktor und der Kondensator Energie mit der Quelle austauschen, ohne durchschnittlich irgendwelchen aufzunehmen. Im $RLC$ Stromkreis, der vom Netz geliefert wird, haben wir $\cos\varphi = \dfrac{40}{50{,}6} \approx 0{,}79$ und $P = 40 \cdot 4{,}54^2\,\mathrm{W} \approx 8{,}3 \cdot 10^2\,\mathrm{W}$.
:::

:::osservazione{#rifasamento titolo="Blindleistungskompensation"}
Ein Benutzer, der die mittlere Leistung $P$ bei Spannung $V_{\text{eff}}$ absorbiert, benötigt von der Leitung den Strom $I_{\text{eff}} = \dfrac{P}{V_{\text{eff}} \cos\varphi}$ um so mehr, je kleiner der Leistungsfaktor ist. Ein $2{,}0\,\mathrm{kW}$-Motor, der mit $230\,\mathrm{V}$ betrieben wird, absorbiert etwa $12\,\mathrm{A}$ mit $\cos\varphi = 0{,}70$ und etwa $9{,}2\,\mathrm{A}$ mit $\cos\varphi = 0{,}95$. Die in den Leitungen der Leitung abgeführte Leistung ist proportional zu $I_{\text{eff}}^2$, daher sind die Verluste kleiner, wenn der Leistungsfaktor nahe $1$ liegt. Die Motoren sind induktive Lasten, und ihr Leistungsfaktor wird durch den Anschluss eines Kondensators parallel erhöht, dessen Leitstrom die nachgelagerte Komponente des Motorstroms ausgleicht; dieser Vorgang wird **Leistungsfaktorkorrektur** genannt.
:::

## Transformator

:::richiamo{titolo="Gesetz von Faraday-Neumann-Lenz"}
In einer Spule von $N$ Umdrehungen, die jeweils durch den magnetischen Fluss $\Phi_B(t)$ verbunden sind, wird die Emf $\mathcal{E} = -N\,\dfrac{d\Phi_B}{dt}$ induziert. Siehe das Thema elektromagnetische Induktion.
:::

::::teorema{#trasformatore titolo="Idealer Transformator"}
Ein Transformator besteht aus zwei Wicklungen, dem **primären**mit $N_1$ Spire und dem**spiralen** mit $N_2$ Spire, die auf einen gleichen Eisenkern eingewickelt sind. Angenommen, dass alle magnetischen Fluss durch beide Wicklungen, dass ihre Widerstände sind zu vernachlässigen und dass es keine Energieverluste im Kern. Wird eine Wechselspannung auf die Primärspannung aufgebracht, so erscheint eine Wechselspannung derselben Frequenz an der Sekundärspannung, und die rms Werte erfüllen
$$
\frac{V_{2,\text{eff}}}{V_{1,\text{eff}}} = \frac{N_2}{N_1} ,
\qquad
\frac{I_{2,\text{eff}}}{I_{1,\text{eff}}} = \frac{N_1}{N_2} ,
$$
wenn die zweite Beziehung den Fall betrifft, in dem eine Last an die Sekundärlast angeschlossen ist. Mit $N_2 > N_1$ erhöht der Transformator die Spannung und reduziert den Strom, mit $N_2 < N_1$ steigt er die Spannung ab und erhöht den Strom, und das Produkt $V_{\text{eff}} I_{\text{eff}}$ ist in den beiden Wicklungen gleich. Ein Netzteil, das Netzspannung von $230\,\mathrm{V}$ zu $6{,}0\,\mathrm{V}$ mit $N_1 = 920$ spire ha $N_2 = 920 \cdot \dfrac{6{,}0}{230} = 24$ Spire. Der Transformator benötigt eine unterschiedliche Spannung, da eine Gleichspannung am Primärstrom im steady state einen konstanten Fluss erzeugt, der im Sekundärstrom keine Emf induziert.

::grafico{assi=0 uguale=1 poligoni="1,0 2,0 2,4 1,4;4,0 5,0 5,4 4,4;2,3 4,3 4,4 2,4;2,0 4,0 4,1 2,1" linee="-0.5,0.8 0.8,0.8 2.2,1 0.8,1.2 2.2,1.4 0.8,1.6 2.2,1.8 0.8,2 2.2,2.2 0.8,2.4 2.2,2.6 0.8,2.8 2.2,3 0.8,3.2 -0.5,3.2;6.5,1.3 5.2,1.3 3.8,1.53 5.2,1.77 3.8,2 5.2,2.23 3.8,2.47 5.2,2.7 6.5,2.7" punti="-0.5,0.8,vuoto;-0.5,3.2,vuoto;6.5,1.3,vuoto;6.5,2.7,vuoto" etichette="-1.25,1.9,V₁;6.75,1.9,V₂;1.15,4.35,N₁;4.15,4.35,N₂" xmin=-1.5 xmax=7.5 ymin=-0.4 ymax=4.8 titolo="Im Transformator sitzen die Primärwicklung mit $N_1$ Windungen und die Sekundärwicklung mit $N_2$ Windungen auf demselben Eisenkern, der den magnetischen Fluss zwischen ihnen leitet"}

:::dimostrazione
$\Phi_B(t)$ sei der Fluss des Magnetfeldes durch eine Umdrehung, gleich durch Voraussetzung in allen Kurven der beiden Wicklungen. Nach dem**Faraday-Neumann-Lenz-Gesetz** ist die Emf induziert in der Primäre $-N_1\,\dfrac{d\Phi_B}{dt}$ und die induziert induziert in der Sekundäre $-N_2\,\dfrac{d\Phi_B}{dt}$. Der Widerstand des Primären ist vernachlässigbar, so dass durch die Regel der Schleife die Spannung $v_1$ gleich groß ist wie die Emf, die in der Primären induziert wird; die Sekundäre hat auch einen vernachlässigbaren Widerstand, so dass die Spannung $v_2$ über sie gleich groß ist wie die induzierte Emf. Deshalb in jedem Augenblick
$$
v_2(t) = \pm \frac{N_2}{N_1}\, v_1(t) ,
$$
mit dem durch die Wicklungsrichtung fixierten Zeichen und das gleiche Verhältnis zwischen den rms-Werten. Im idealen Transformator gibt es keine Verluste und die beiden Ströme haben die gleiche Phasenverschiebung hinsichtlich ihrer jeweiligen Spannungen, so dass die durchschnittliche Leistung, die von der Primäre absorbiert wird, gleich der Leistung, die der Last geliefert wird, $V_{1,\text{eff}} I_{1,\text{eff}} = V_{2,\text{eff}} I_{2,\text{eff}}$. Daraus folgt, dass $\dfrac{I_{2,\text{eff}}}{I_{1,\text{eff}}} = \dfrac{V_{1,\text{eff}}}{V_{2,\text{eff}}} = \dfrac{N_1}{N_2}$.
:::
::::

:::osservazione{#trasporto-energia titolo="Transport von Hochspannungsstrom"}
Ein Kraftwerk, das die Leistung $P$ entlang einer Widerstandslinie $R_\ell$, mit einer effektiven Spannung $V$ und einem Leistungsfaktor $1$ sendet, kreist den effektiven Strom $I = \dfrac{P}{V}$ in die Linie und verliert dort die Leistung
$$
P_{\text{Verlust}} = R_\ell\, I^2 = \frac{R_\ell\, P^2}{V^2} .
$$
Bei Übertragungsgleichwert sind die Verluste umgekehrt proportional zum Spannungsquadrat. $P = 1{,}0\,\mathrm{MW}$ und $R_\ell = 5{,}0\,\Omega$, $50\,\mathrm{kW}$ sind bei $10\,\mathrm{kV}$ und nur $500\,\mathrm{W}$ bei $100\,\mathrm{kV}$ verloren. Aus diesem Grund wird elektrische Energie bei hoher Spannung übertragen; Transformatoren erhöhen die Spannung am Ausgang des Kraftwerks und treten sie in der Nähe der Nutzer ab, und die Möglichkeit dazu ist einer der Gründe, warum das Verteilernetz im Wechselstrom arbeitet.
:::
