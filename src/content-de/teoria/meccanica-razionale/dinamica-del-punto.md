---
titolo: "Dynamik des freien und gebundenen Massenpunkts"
sommario: "Aufstellen und Integrieren der Bewegungsgleichung eines Massenpunkts, Arbeitssatz und Erhaltung der mechanischen Energie, eindimensionale Bewegung, reibungsfreie Bahnführung, Zentralbewegung und Bewegung in einem Nichtinertialsystem."
---

## Grundgesetz der Dynamik und Bewegungsaufgabe

:::definizione{#punto-materiale titolo="Massenpunkt, Masse und Kraft"}
Ein **Massenpunkt** ist ein Körper, dessen Abmessungen im Vergleich zu den zurückgelegten Strecken vernachlässigbar sind. Seine Lage ist daher allein durch die Position $P$ bestimmt. Dem Punkt wird eine positive Zahl $m$ zugeordnet, die **Masse**, die ein Maß für seine Trägheit ist. Als **Kraft** bezeichnet man den Vektor $\vec{F}$, der die Einwirkung der Umgebung auf den Punkt beschreibt.

In diesem Thema ist der Rahmen $(O; x, y, z)$ mit den Einheitsvektoren $\hat{\imath}$, $\hat{\jmath}$ und $\hat{k}$ **inertial**, d.h. ein Rahmen, in dem sich ein Teilchen ohne Kraft mit gleichmäßiger rektilinearer Bewegung bewegt. Bei flachen Problemen ist die Ebene der Bewegung $Oxy$, mit $x$ nach rechts und $y$ nach oben, also ist das Gewicht $-mg\,\hat{\jmath}$, mit $g = 9{,}81\,\mathrm{m/s^2}$.
:::

:::definizione{#equazione-fondamentale titolo="Grundgleichung der Dynamik"}
In einem Trägheits-Rahmen erfüllt die Bewegung eines Teilchens der Masse $m$, das der Kraft $\vec{F}$ unterliegt
$$
m\,\vec{a}_P = \vec{F} .
$$
Die Kraft wird in Abhängigkeit von der Position, der Geschwindigkeit und der Zeit, $\vec{F} = \vec{F}(P, \vec{v}_P, t)$, zugeordnet: das Gewicht ist konstant, die elastische Kraft hängt von der Position ab, der Widerstand einer Flüssigkeit hängt von der Geschwindigkeit ab, der Schub eines Motors kann von der Zeit abhängen. Wenn das Teilchen eingeschränkt wird, fügt man der zugewiesenen Kraft $\vec{F}$ die **constraint Reaktion** $\vec{\Phi}$ hinzu, die unbekannt ist, und die Gleichung wird
$$
m\,\vec{a}_P = \vec{F} + \vec{\Phi} .
$$
Die Zwangskraft wird zusammen mit der Bewegung bestimmt, indem man die Eigenschaften der Bindung, die im Thema über Bindungen und Lagrange-Koordinaten behandelt wird, der Gleichung hinzufügt.
:::

:::richiamo{titolo="Existenz und Eindeutigkeit bei Differenzialgleichungssystemen"}
Lassen $\vec{g}(\vec{z}, t)$ in einem Viertel von $(\vec{z}_0, t_0)$ kontinuierlich sein und haben kontinuierliche partielle Ableitungen im Vergleich zu $\vec{z}$. Dann das Anfangswertproblem
$$
\begin{cases}
\dot{\vec{z}} = \vec{g}(\vec{z}, t) \\[4pt]
\vec{z}(t_0) = \vec{z}_0
\end{cases}
$$
gibt eine und nur eine Lösung, definiert in einem Viertel von $t_0$. Siehe das Thema über Differentialgleichungen in Mathematische Analyse 1 und Mathematische Analyse 2.
:::

:::osservazione{#problema-del-moto titolo="Bestimmung der Bewegung"}
In Komponenten ist die grundlegende Gleichung ein System von drei zweiten Ordnung Differentialgleichungen in den Unbekannten $x(t)$, $y(t)$, $z(t)$. Einstellung $\vec{z} = (P - O, \vec{v}_P)$ Das System wird in erster Ordnung neu geschrieben
$$
\begin{cases}
\dot{\vec{z}}_1 = \vec{z}_2 \\[4pt]
\dot{\vec{z}}_2 = \dfrac{1}{m}\,\vec{F}(\vec{z}_1, \vec{z}_2, t)
\end{cases}
$$
ist $\vec{F}$ also regelmäßig, gilt die Existenz und Eindeutigkeit Theorem. Daraus folgt, dass die Position und die Geschwindigkeit in einem Moment $t_0$ die Bewegung bestimmen. Die sechs Zahlen $P(t_0)$ und $\vec{v}_P(t_0)$ sind die **ursprünglichen Daten**.

Es gibt zwei Probleme, die sich gegenteilig darstellen. Im direkten Problem wird die Kraft zugewiesen und die Bewegung gesucht, daher ist die Gleichung integriert; im umgekehrten Problem wird die Bewegung zugewiesen und die Kraft gesucht, daher wird das Gesetz der Bewegung zweimal differenziert und mit $m$ multipliziert.
:::

## Zeit- und geschwindigkeitsabhängige Kräfte

Die ersten vierfachen Fälle sind diejenigen, in denen die Kraft eine einzelne nicht-null-Komponente hat und von der Zeit oder von der Geschwindigkeit abhängt.

::::teorema{#forza-costante titolo="Bewegung unter konstanter Kraft"}
$\vec{F}$ konstant sein und $P_0$ und $\vec{v}_0$ die Anfangsdaten bei $t = 0$ sein lassen. Dann gilt
$$
\vec{v}_P(t) = \vec{v}_0 + \frac{\vec{F}}{m}\,t ,
\qquad
P(t) - O = (P_0 - O) + \vec{v}_0\,t + \frac{\vec{F}}{2m}\,t^2 .
$$
Die Bahn ist eine Gerade, wenn $\vec{v}_0$ parallel zu $\vec{F}$ ist oder Null ist, und in jedem anderen Fall ist es eine Parabel mit Achse parallel zu $\vec{F}$. Der häufigste Fall ist die Bewegung eines Körpers unter Schwerkraft, mit $\vec{F} = -mg\,\hat{\jmath}$: die Höhe ist $y(t) = y_0 + v_{0y}t - \dfrac{1}{2}g t^2$ und die horizontale Koordinaten gleichmäßig wächst, $x(t) = x_0 + v_{0x}t$.

:::dimostrazione
Die Grundgleichung ergibt $\vec{a}_P = \dfrac{\vec{F}}{m}$, was ein konstanter Vektor ist. Die Integration zwischen $0$ und $t$ erhält man $\vec{v}_P(t) - \vec{v}_0 = \dfrac{\vec{F}}{m}\,t$, und die Integration wieder erhält man die zweite Formel. Um die Bahnkurve zu finden, wählt man die Achsen mit $\hat{\jmath}$ parallel zu $\vec{F}$ und $\vec{v}_0$ in der Ebene $Oxy$; dann $x = v_{0x}t$ und $y = v_{0y}t + \dfrac{F}{2m}t^2$, und wenn $v_{0x} \neq 0$ man $t = \dfrac{x}{v_{0x}}$ zwischen den beiden Beziehungen eliminiert, die Gleichung einer Parabel zu erhalten. Wenn $v_{0x} = 0$ die Bewegung auf der Linie $x = 0$ stattfindet.
:::
::::

::::teorema{#resistenza-viscosa titolo="Bewegung mit viskosem Widerstand"}
Ein Punkt, der nur der viskose Widerstand $-h\,\vec{v}_P$, mit $h > 0$, und mit Geschwindigkeit $\vec{v}_0$ gestartet wird, bewegt sich von geraden Bewegung mit
$$
\vec{v}_P(t) = \vec{v}_0\,e^{-\frac{h}{m}t} ,
\qquad
P(t) - O = (P_0 - O) + \frac{m\,\vec{v}_0}{h}\Big( 1 - e^{-\frac{h}{m}t} \Big) ,
$$
Die Geschwindigkeit neigt daher zu Null, ohne in einem endlichen Moment zu verschwinden und das Teilchen bewegt sich die endliche Entfernung $\dfrac{m\,v_0}{h}$. Wenn neben dem Widerstand eine konstante Kraft $\vec{F}$ wirkt, neigt die Geschwindigkeit zur **terminalen Geschwindigkeit** $\vec{v}_\ell = \dfrac{\vec{F}}{h}$, nach
$$
\vec{v}_P(t) = \vec{v}_\ell + (\vec{v}_0 - \vec{v}_\ell)\,e^{-\frac{h}{m}t} .
$$
Für einen Körper, der vertikal unter der Schwerkraft fällt, beträgt die Endgeschwindigkeit $v_\ell = \dfrac{mg}{h}$, und die Zeit $\dfrac{m}{h}$ misst, wie schnell er erreicht wird.

::grafico{f="1-exp(-x)" xmin=0 xmax=5 ymin=-0.1 ymax=1.3 asintoti="y=1" nomi="t,v" titolo="Geschwindigkeit beim Fall mit viskosem Widerstand in Einheiten von $v_\ell = \dfrac{mg}{h}$ und $\dfrac{m}{h}$. Die Grenzgeschwindigkeit bildet eine horizontale Asymptote"}

:::dimostrazione
Allein mit dem Widerstand ist die Grundgleichung $m\,\dot{\vec{v}}_P = -h\,\vec{v}_P$. Jede Komponente erfüllt dieselbe lineare Gleichung $\dot{v} = -\dfrac{h}{m}v$, deren Lösung mit dem Anfangsdatum $v_0$ $v_0\,e^{-\frac{h}{m}t}$ ist; $\vec{v}_P$ bleibt also parallel zu $\vec{v}_0$ und die Bewegung ist rektilinear. Die Geschwindigkeit zwischen $0$ und $t$ zu integrieren, erhält die Verschiebung und geht an die Grenze, da $t \to +\infty$ man die zurückgelegte Strecke $\dfrac{m\,v_0}{h}$ erhält.

Mit der konstanten Kraft ist die Gleichung $m\,\dot{\vec{v}}_P = \vec{F} - h\,\vec{v}_P$. Man setzt $\vec{w} = \vec{v}_P - \dfrac{\vec{F}}{h}$, so dass $\dot{\vec{w}} = \dot{\vec{v}}_P$ und die Gleichung $m\,\dot{\vec{w}} = -h\,\vec{w}$ bereits gelöst wird. Daher $\vec{w}(t) = \vec{w}(0)\,e^{-\frac{h}{m}t}$, die die Formel der Aussage.
:::
::::

## Der harmonische Oszillator

:::richiamo{titolo="Lineare Gleichungen zweiter Ordnung mit konstanten Koeffizienten"}
Die Gleichung $\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = 0$ hat als allgemeine Integral eine lineare Kombination von $e^{\lambda_1 t}$ und $e^{\lambda_2 t}$, wobei $\lambda_1$ und $\lambda_2$ die Wurzeln von $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$ sind; wenn die Wurzeln zusammenfallen, sind die beiden Lösungen $e^{\lambda t}$ und $t\,e^{\lambda t}$, und wenn sie komplexe Konjugat $-\gamma \pm i\,\mu$ sind, sind die realen Lösungen $e^{-\gamma t}\cos\mu t$ und $e^{-\gamma t}\sin\mu t$. Siehe das Thema lineare Differentialgleichungen in Mathematische Analyse 2.
:::

::::teorema{#oscillatore-armonico titolo="Harmonischer Oszillator"}
Ein Teilchen der Masse $m$ soll auf die $x$ Achse beschränkt werden und der elastischen Kraft $-k\,x\,\hat{\imath}$, mit $k > 0$ unterliegen. Platz
$$
\omega_0 = \sqrt{\frac{k}{m}} ,
$$
die Bewegung ist $x(t) = A\cos(\omega_0 t + \varphi)$, mit der Amplitude $A$ und der Phase $\varphi$, die durch die Anfangsdaten bestimmt wird:
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega_0^2}} ,
\qquad
\tan\varphi = -\frac{v_0}{\omega_0\,x_0} .
$$
Die Bewegung ist daher **periodisch** mit Periode $T = \dfrac{2\pi}{\omega_0} = 2\pi\sqrt{\dfrac{m}{k}}$, und die Periode hängt nicht von den ursprünglichen Daten ab. Der harmonische Oszillator ist das Modell jedes Systems, das leicht über eine Konfiguration des stabilen Gleichgewichts oszilliert, wie es im Thema Gleichgewicht, Stabilität und kleine Schwingungen zu sehen ist. Eine Masse von $0{,}50\,\mathrm{kg}$ an einer Feder von $k = 200\,\mathrm{N/m}$ konstant hat $\omega_0 = 20\,\mathrm{rad/s}$ und $T = 0{,}31\,\mathrm{s}$.

:::dimostrazione
Die Grundgleichung entlang $x$ ist $m\,\ddot{x} = -k\,x$, das heißt $\ddot{x} + \omega_0^2\,x = 0$. Die charakteristische Gleichung $\lambda^2 + \omega_0^2 = 0$ hat Wurzeln $\pm i\,\omega_0$, daher ist das allgemeine Integral $x(t) = c_1\cos\omega_0 t + c_2\sin\omega_0 t$. Imposing $x(0) = x_0$ und $\dot{x}(0) = v_0$ erhält man $c_1 = x_0$ und $c_2 = \dfrac{v_0}{\omega_0}$. Man setzt dann $A = \sqrt{c_1^2 + c_2^2}$ und wählt $\cos\varphi = \dfrac{c_1}{A}$ und $\sin\varphi = -\dfrac{c_2}{A}$; dann
$$
A\cos(\omega_0 t + \varphi) = A\cos\varphi\,\cos\omega_0 t - A\sin\varphi\,\sin\omega_0 t = c_1\cos\omega_0 t + c_2\sin\omega_0 t ,
$$
die Form der Erklärung. Schließlich $x(t + T) = x(t)$ für jeden $t$, wenn und nur wenn $\omega_0 T$ ein Vielfaches von $2\pi$ ist und der kleinste positive Wert $T = \dfrac{2\pi}{\omega_0}$ ist.
:::
::::

::::teorema{#oscillatore-smorzato titolo="Gedämpfter harmonischer Oszillator"}
Ein Teilchen der Masse $m$ auf der $x$ Achse soll der elastischen Kraft $-k\,x$ und dem zähflüssigen Widerstand $-h\,\dot{x}$ mit $h > 0$ unterliegen. Die Gleichung der Bewegung ist die Einstellung $\omega_0 = \sqrt{\dfrac{k}{m}}$ und $\gamma = \dfrac{h}{2m}$,
$$
\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = 0 ,
$$
und die Bewegung hängt vom Vergleich zwischen $\gamma$ und $\omega_0$ ab.

- Wenn $\gamma < \omega_0$ (**underdamping**), $x(t) = A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$ mit $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$: das Teilchen oszilliert mit Pseudo-Periode $\dfrac{2\pi}{\omega_s}$ und Amplitude, die als $e^{-\gamma t}$ abnimmt.
- Wenn $\gamma = \omega_0$ (**kritische Dämpfung**), $x(t) = (c_1 + c_2\,t)\,e^{-\gamma t}$.
- Wenn $\gamma > \omega_0$ (**überschädigt**), $x(t) = c_1\,e^{\lambda_1 t} + c_2\,e^{\lambda_2 t}$ mit $\lambda_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$, beide negativ.

In allen drei Fällen $x(t) \to 0$ als $t \to +\infty$, weil die Exponentiale Exponent mit negativem realen Teil haben. In den letzten beiden Fällen passiert das Teilchen höchstens einmal den Ursprung, daher ist die Bewegung nicht oszillatorisch. Der Wert $h = 2\sqrt{mk}$ trennt die beiden Verhaltensweisen und ist das in Stoßdämpfern gesuchte, weil es das Teilchen in kürzester Zeit ohne Schwingungen wieder zum Ursprung bringt.

::grafico{f="exp(-0.3*x)*(cos(0.9539*x)+0.3145*sin(0.9539*x));(1+x)*exp(-x);1.0774*exp(-0.2679*x)-0.0774*exp(-3.732*x)" xmin=0 xmax=20 ymin=-0.5 ymax=1.15 nomi="t,x" titolo="Gedämpfte Bewegung mit $x(0) = 1$ und $\dot{x}(0) = 0$ in Einheiten von $\dfrac{1}{\omega_0}$ bei schwacher $\gamma = 0{,}3\,\omega_0$ (durchgezogen), kritischer $\gamma = \omega_0$ (gestrichelt) und starker Dämpfung $\gamma = 2\,\omega_0$ (rot)"}

:::dimostrazione
Die Grundgleichung entlang $x$ ist $m\,\ddot{x} = -k\,x - h\,\dot{x}$ und dividiert durch $m$ erhält man die Form der Aussage. Die charakteristische Gleichung ist $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$ mit diskriminierender $4(\gamma^2 - \omega_0^2)$. Wenn $\gamma < \omega_0$ die Wurzeln $-\gamma \pm i\,\omega_s$ sind, ist das allgemeine Integral $e^{-\gamma t}(c_1\cos\omega_s t + c_2\sin\omega_s t)$, das in der Form mit der Amplitude und der Phase wie für den harmonischen Oszillator umgeschrieben wird. Wenn $\gamma = \omega_0$ die Wurzel $-\gamma$ ist doppelt und die Lösungen sind $e^{-\gamma t}$ und $t\,e^{-\gamma t}$. Wenn $\gamma > \omega_0$ die Wurzeln real und unterschiedlich sind; ihr Produkt ist $\omega_0^2 > 0$ und ihre Summe ist $-2\gamma < 0$, daher sind sie beide negativ.

In den letzten beiden Fällen benötigt $x(t) = 0$ im kritischen Fall $c_1 + c_2 t = 0$, d.h. einen einzigen Wert von $t$ und $c_1\,e^{(\lambda_1 - \lambda_2)t} = -c_2$ im überbewerteten Fall, das heißt wiederum einen einzigen Wert von $t$, weil $\lambda_1 \neq \lambda_2$ und das Exponential injektiv sind.
:::
::::

::::teorema{#oscillatore-forzato titolo="Erzwungener Oszillator und Resonanz"}
Lassen Sie den unterlegten Oszillator auch der Kraft $F_0\cos\Omega t$ unterworfen werden. Dann gilt
$$
\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = \frac{F_0}{m}\cos\Omega t ,
$$
und als $t \to +\infty$ neigt jede Lösung zur **stabilen Bewegung**
$$
x_r(t) = A(\Omega)\cos(\Omega t - \delta) ,
\qquad
A(\Omega) = \frac{\dfrac{F_0}{m}}{\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}} ,
\qquad
\tan\delta = \frac{2\gamma\Omega}{\omega_0^2 - \Omega^2} .
$$
Wenn $\gamma < \dfrac{\omega_0}{\sqrt{2}}$ die Amplitude $A(\Omega)$ einen maximalen Wert bei der **resonanten Kreisfrequenz** hat
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2} ,
\qquad
A(\Omega_r) = \frac{F_0}{2m\,\gamma\sqrt{\omega_0^2 - \gamma^2}} ,
$$
und das Maximum wächst jenseits jeder Grenze als $\gamma \to 0$. Resonanz ist der Grund, warum eine Zwingung der kleinen Intensität zu breiten Schwingungen führt, vorausgesetzt, dass seine Kreisfrequenz nahe an der natürlichen eines des Systems liegt.

::grafico{f="1/sqrt((1-x^2)^2+0.04*x^2);1/sqrt((1-x^2)^2+0.25*x^2);1/sqrt((1-x^2)^2+x^2)" xmin=0 xmax=2.5 ymin=0 ymax=5.5 nomi="Ω,A" titolo="Stationäre Amplitude als Funktion von $\Omega$ in Einheiten von $\omega_0$ und $\dfrac{F_0}{m\,\omega_0^2}$ für $\gamma = 0{,}1\,\omega_0$ (durchgezogen), $\gamma = 0{,}25\,\omega_0$ (gestrichelt) und $\gamma = 0{,}5\,\omega_0$ (rot)"}

:::dimostrazione
Das allgemeine Integral ist die Summe des allgemeinen Integral der homogenen Gleichung und einer bestimmten Lösung. Die erste neigt zu Null als $t \to +\infty$, weil der gedämpfte Oszillator $x(t) \to 0$ hat; daher neigt jede Lösung zur speziellen Lösung, die in Form $x_r = A\cos(\Omega t - \delta)$ gesucht wird. Ersetzen und Sammeln erhält man
$$
A\big[ (\omega_0^2 - \Omega^2)\cos(\Omega t - \delta) - 2\gamma\Omega\sin(\Omega t - \delta) \big] = \frac{F_0}{m}\cos\Omega t .
$$
Man schreibt $\cos\Omega t = \cos\big( (\Omega t - \delta) + \delta \big)$ und erweitert; Gleichsetzung der Koeffizienten von $\cos(\Omega t - \delta)$ und von $\sin(\Omega t - \delta)$ erhält man
$$
\begin{cases}
A\,(\omega_0^2 - \Omega^2) = \dfrac{F_0}{m}\cos\delta \\[6pt]
2\gamma\Omega\,A = \dfrac{F_0}{m}\sin\delta
\end{cases}
$$
Der Quotient der beiden Gleichungen gibt $\tan\delta$ an, und die Summe ihrer Quadrate ergibt $A^2\big[ (\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2 \big] = \dfrac{F_0^2}{m^2}$, woher der Ausdruck von $A(\Omega)$ kommt.

Das Maximum von $A$ wird am Mindestpunkt der Funktion $\Omega \mapsto (\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2$ erreicht. Sein Ableitung ist $4\Omega\,(\Omega^2 - \omega_0^2 + 2\gamma^2)$, das für $\Omega > 0$ verschwindet nur bei $\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2}$, vorausgesetzt, dass der Radicand positiv ist, das heißt $\gamma < \dfrac{\omega_0}{\sqrt{2}}$. Die Ableitung ist vor $\Omega_r$ negativ und nach, also $\Omega_r$ ist ein Mindestpunkt. $\Omega_r$ erhält man $(\omega_0^2 - \Omega_r^2)^2 + 4\gamma^2\Omega_r^2 = 4\gamma^4 + 4\gamma^2(\omega_0^2 - 2\gamma^2) = 4\gamma^2(\omega_0^2 - \gamma^2)$, von wo aus der Wert $A(\Omega_r)$ ist.
:::
::::

## Arbeit, kinetische Energie und Potenzial

::::teorema{#teorema-energia-cinetica titolo="Arbeitssatz"}
$T = \dfrac{1}{2}\,m\,v_P^2$ sei die **kinetische Energie**des Teilchens und $\Pi = \vec{F} \cdot \vec{v}_P$ sei die**Kraft** der Kraft. Dann in jedem Augenblick
$$
\frac{dT}{dt} = \Pi ,
$$
und Integration zwischen zwei Soforten $t_1$ und $t_2$
$$
T(t_2) - T(t_1) = L ,
\qquad
L = \int_{t_1}^{t_2} \vec{F} \cdot \vec{v}_P\,dt = \int_{\gamma} \vec{F} \cdot d\vec{r} ,
$$
wo $L$ das **Werk** ist, das die Kraft entlang des Bogens der Bahnkurve $\gamma$ zwischen den beiden Augenblicken durchgeführt hat. Das Theorem verbindet die Änderung der Geschwindigkeit mit der Arbeit, so dass es die Geschwindigkeit gibt, ohne die Bewegungsgleichung zu integrieren, wann immer die Arbeit vorher berechnet werden kann. Wenn auch eine Zwangskraft auf das Teilchen wirkt, muss auch seine Arbeit einbezogen werden.

:::dimostrazione
Man unterscheidet $T = \dfrac{1}{2}\,m\,\vec{v}_P \cdot \vec{v}_P$ in Bezug auf die Zeit:
$$
\frac{dT}{dt} = m\,\vec{v}_P \cdot \dot{\vec{v}}_P = \vec{v}_P \cdot m\,\vec{a}_P .
$$
Durch die Grundgleichung $m\,\vec{a}_P = \vec{F}$, also $\dfrac{dT}{dt} = \vec{F} \cdot \vec{v}_P = \Pi$. Die Integration zwischen $t_1$ und $t_2$ erhält man $T(t_2) - T(t_1) = \displaystyle\int_{t_1}^{t_2}\Pi\,dt$; da $\vec{v}_P\,dt = d\vec{r}$ die elementare Verschiebung entlang der Bahn ist, wird das Integral als eine Linie Integral von $\vec{F}$ entlang $\gamma$ geschrieben.
:::
::::

:::definizione{#forze-conservative titolo="Konservative Kräfte, Potenzial und potenzielle Energie"}
Eine Positionskraft $\vec{F} = \vec{F}(P)$ ist **konservativ**, wenn eine Skalierungsfunktion $U(P)$, genannt **Potential**, vorhanden ist, die
$$
\vec{F} = \operatorname{grad} U .
$$
Die **potentielle Energie** ist $V = -U$, und in der gesamten rationalen Mechanik wird diese Konvention verwendet: das Potential ist $U$ Und die potenzielle Energie ist das Gegenteil. Die beiden Fälle, die in fast allen Problemen auftreten, sind das Gewicht und die Feder:
$$
U_{\text{Gewicht}} = -m g\,y_P ,
\qquad
U_{\text{Feder}} = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 ,
$$
$y_P$ ist die Höhe des Teilchens, $\ell$ die Länge der Feder und $\ell_0$ seine Ruhelänge. Die Arbeit einer konservativen Kraft entlang eines Bogens von $P_1$ bis $P_2$ entspricht $L = U(P_2) - U(P_1)$, daher hängt sie nur von den Endpunkten ab und wird berechnet, indem das Potential zweimal ausgeschätzt wird, ohne die Linie integral auszuführen. Für eine konstante Feder $k = 100\,\mathrm{N/m}$ und die Länge in Ruhe nichts, von $0$ bis $0{,}20\,\mathrm{m}$ verlängert, ist die Arbeit $-\dfrac{1}{2} \cdot 100 \cdot 0{,}04 = -2\,\mathrm{J}$.
:::

::::teorema{#conservazione-energia titolo="Erhaltung der mechanischen Energie"}
Lassen Sie das Teilchen konservativen Kräften von Potential $U$ und, wenn es eingeschränkt wird, einer eingeschränkten Reaktion von Nullkraft unterworfen werden. Dann die **mechanische Energie**
$$
E = T + V = \frac{1}{2}\,m\,v_P^2 - U(P)
$$
ist während der Bewegung konstant. Die Gleichheit $T + V = E$ ist ein **erstes Integral**: Sie verbindet die Geschwindigkeit mit der Position, daher gibt sie die Geschwindigkeit an jedem Punkt an, der von der Bewegung erreicht wird, sobald $E$ aus den Anfangsdaten bekannt ist.

:::dimostrazione
Mit dem kinetischen Energiesatz $\dfrac{dT}{dt} = \vec{F} \cdot \vec{v}_P + \vec{\Phi} \cdot \vec{v}_P$ und mit der Voraussetzung $\vec{\Phi} \cdot \vec{v}_P = 0$. Die Kraft ist konservativ, daher $\vec{F} = \operatorname{grad} U$ und, durch die Kettenregel,
$$
\vec{F} \cdot \vec{v}_P = \operatorname{grad} U \cdot \vec{v}_P = \frac{d}{dt}\,U\big( P(t) \big) .
$$
$\dfrac{d}{dt}(T - U) = 0$, d.h. $T - U = T + V$ ist also konstant.
:::
::::

:::osservazione{#reazioni-lisce titolo="Wann die Leistung einer Zwangskraft verschwindet"}
Wenn die Bindung **smooth und fix** ist, ist die Reaktion $\vec{\Phi}$ orthogonal auf die konstruierende Kurve oder Oberfläche, während die Geschwindigkeit tangent ist, um sie; daher $\vec{\Phi} \cdot \vec{v}_P = 0$ und die Voraussetzung des Erhaltungstheorems ist erfüllt. Das gleiche gilt für eine straffe, an einem Ende fixierte, unausdehnbare Saite, da die Spannung entlang des Fadens gerichtet ist und die Geschwindigkeit des Teilchens orthogonal darauf ist. Bei einer sich bewegenden Bindung oder bei Reibung ist die Kraft der Reaktion im Allgemeinen nicht gleich Null.
:::

## Eindimensionale konservative Bewegungen

Wenn sich das Teilchen auf einer geraden Linie oder auf einer zugewiesenen Kurve bewegt und die Kräfte konservativ sind, genügt die Energieerhaltung, um die Bewegung zu beschreiben, ohne die Differentialgleichung zu integrieren.

::::teorema{#moto-unidimensionale titolo="Untersuchung einer eindimensionalen konservativen Bewegung"}
Sowohl ein Massenpunkt $m$, der an die Achse $x$ durch eine glatte, feste und bilaterale Bindung gebunden ist, der Kraft $F(x)\,\hat{\imath}$ mit potentieller Energie $V(x)$ unterliegt, d. h. $F = -V'(x)$. Aus den Anfangsdaten $x_0$ und $v_0$ errechnet man $E = \dfrac{1}{2}\,m\,v_0^2 + V(x_0)$ und hält, dass
$$
\frac{1}{2}\,m\,\dot{x}^2 = E - V(x) .
$$
Dann sind die folgenden Tatsachen enthalten.

- Die Bewegung findet im Satz $\{ x : V(x) \leq E \}$ statt, und das Teilchen bleibt in der angeschlossenen Komponente, die $x_0$ enthält.
- Die Konfigurationen **Equilibrium** sind die Lösungen von $V'(x) = 0$: Wenn $x_0$ eine davon und $v_0 = 0$ ist, ist die Bewegung Ruhe.
- Ein Punkt $\bar{x}$ mit $V(\bar{x}) = E$ und $V'(\bar{x}) \neq 0$ ist ein **Umkehrpunkt**: Der Punkt erreicht mit Nullgeschwindigkeit und kehrt zurück.
- Liegt $x_0$ zwischen zwei Wendepunkten $x_1 < x_2$ und $V(x) < E$ für $x_1 < x < x_2$, so ist die Bewegung periodisch zwischen $x_1$ und $x_2$.

::grafico{f="x^4/4-x^2/2;-0.1;0.4" punti="-1.332,-0.1;-0.4748,-0.1;0.4748,-0.1;1.332,-0.1;-1.6163,0.4;1.6163,0.4" xmin=-2 xmax=2 ymin=-0.55 ymax=0.85 nomi="x,V" titolo="Potenzielle Energie mit zwei Mulden. Auf dem Niveau $E = -0{,}1$ ist die Bewegung in einer Mulde periodisch. Auf dem Niveau $E = 0{,}4$ durchquert der Punkt den Ursprung und schwingt zwischen den äußeren Umkehrpunkten"}

:::dimostrazione
Die Kraft ist konservativ mit dem Potential $U = -V$, und die Reaktion der glatten und festen Bindung hat Nullkraft; daher durch die Erhaltung der mechanischen Energie, $\dfrac{1}{2}\,m\,\dot{x}^2 + V(x) = E$, das ist das Verhältnis der Aussage.

Die linke Seite ist nicht negativ, daher $V(x) \leq E$ an jeder durch die Bewegung erreichten Position, daher findet die Bewegung im angegebenen Satz statt. Die Funktion $t \mapsto x(t)$ ist kontinuierlich, daher ist ihr Bild ein Intervall, und ein solches Intervall enthält $x_0$: das Teilchen bleibt in der angeschlossenen Komponente von $x_0$.

Wenn $V'(x_0) = 0$ und $v_0 = 0$, die konstante Funktion $x(t) = x_0$ erfüllt die Gleichung $m\,\ddot{x} = -V'(x)$ und die Anfangsdaten; durch die Eindeutigkeit der Lösung ist es die gewünschte Bewegung.

$\bar{x}$ sei so, dass $V(\bar{x}) = E$ und $V'(\bar{x}) \neq 0$, und $\bar{t}$ ein Augenblick sein, in dem $x(\bar{t}) = \bar{x}$. Aus dem Energieverhältnis folgt dieser $\dot{x}(\bar{t}) = 0$ und aus der Bewegungsgleichung jener $m\,\ddot{x}(\bar{t}) = -V'(\bar{x}) \neq 0$. $\bar{t}$ ist also ein Punkt von striktem Maximum oder Minimum für $x(t)$, daher kehrt das Teilchen die Bewegungsrichtung um.

Im letzten Fall, solange $x$ zwischen $x_1$ und $x_2$ liegt, hat man $\dot{x} \neq 0$ und die Richtung der Bewegung ändert sich nicht; so erreicht der Punkt eines der beiden Extreme in einer fertigen Zeit, weil die Geschwindigkeit hat positives Minimum Modul auf jedem geschlossenen Bereich in $(x_1, x_2)$ enthalten, umkehrt die Bewegung und für Eindeutigkeit symmetrisch den Weg zurück. Die Bewegung ist daher periodisch.
:::
::::

:::teorema{#periodo-unidimensionale titolo="Periodendauer einer eindimensionalen Bewegung"}
Unter den Voraussetzungen des vorherigen Postens, mit $x_1$ und $x_2$ aufeinanderfolgenden Wendepunkten, entspricht der Zeitraum
$$
T = \sqrt{2m}\,\int_{x_1}^{x_2} \frac{dx}{\sqrt{E - V(x)}} .
$$
Die Formel folgt aus der Energierelation: man erhält $\dot{x} = \sqrt{\dfrac{2}{m}\big( E - V(x) \big)}$ auf der Strecke, in der das Teilchen von $x_1$ bis $x_2$ geht, man trennt die Variablen und integriert; die Zeit der Rückkehr ist gleich der der nach außen gehenden Reise, daher ist die Periode doppelt das Integral zwischen $x_1$ und $x_2$ der Gegenseitigkeit der Geschwindigkeit. Für $V = \dfrac{1}{2}\,k\,x^2$ und $E = \dfrac{1}{2}\,k\,A^2$ wird das Integral mit der Substitution $x = A\sin\vartheta$ berechnet und gibt $T = 2\pi\sqrt{\dfrac{m}{k}}$ zurück, d.h. die Periode des harmonischen Oszillators.
:::

:::attenzione
Ein Wendepunkt, bei dem auch $V'$ null ist, wird nicht in einer Endzeit erreicht. Lassen Sie zum Beispiel $V(x) = -\dfrac{1}{2}\,k\,x^2$ und $E = 0$, mit Anfangsdaten $x_0 < 0$ und $v_0 = \sqrt{\dfrac{k}{m}}\,|x_0|$ in Richtung der Herkunft. Die Energiegleichung gibt $\dot{x} = \sqrt{\dfrac{k}{m}}\,|x|$, deren Lösung $x(t) = x_0\,e^{-\sqrt{k/m}\,t}$ ist, die zu Null neigt, ohne in jedem endlichen Augenblick zu verschwinden. Das Maximum der potentiellen Energie wird daher nur asymptotisch erreicht, und die Bewegung ist nicht periodisch.
:::

## Massenpunkt auf einer glatten Kurve oder Fläche

:::richiamo{titolo="Begleitendes Dreibein und Beschleunigungskomponenten"}
$s$ die Bogenlänge auf einer regelmäßigen Kurve sein und $\hat{t}$ den Einheitstangentialvektor, $\hat{n}$ den Hauptnormal-Einheitsvektor und $\varrho$ den Krümmungsradius sein. Dann gilt
$$
\vec{v}_P = \dot{s}\,\hat{t} ,
\qquad
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\varrho}\,\hat{n} ,
$$
und der Binormale Einheitsvektor ist $\hat{b} = \hat{t} \wedge \hat{n}$. Es wird auf das Thema der Filmtheorie des Punktes und die damit verbundenen Bewegungen verwiesen.

::grafico{f="0.18*x^2" legenda=0 uguale=1 vettori="2,0.72,3.22,1.59;2,0.72,1.125,1.936,n" etichette="2.98,1.0,t" punti="2,0.72,pieno,P" xmin=-3.2 xmax=4.0 ymin=-0.6 ymax=2.4 titolo="Tangenteneinheitsvektor $\hat{t}$ und Hauptnormaleneinheitsvektor $\hat{n}$ im Punkt $P$ einer ebenen Kurve"}
:::

::::teorema{#equazioni-intrinseche titolo="Bewegungsgleichungen in natürlichen Koordinaten"}
Ein Teilchen der Masse $m$ soll auf eine glatte und feste Kurve beschränkt werden, abhängig von der zugewiesenen Kraft $\vec{F}$ und der Reaktion $\vec{\Phi}$. Da die Bindung glatt ist, ist $\vec{\Phi}$ orthogonal zur Kurve, also $\vec{\Phi} \cdot \hat{t} = 0$, und die Projektion der Grundgleichung auf den intrinsischen Rahmen erhält man
$$
\begin{cases}
m\,\ddot{s} = \vec{F} \cdot \hat{t} \\[4pt]
m\,\dfrac{\dot{s}^2}{\varrho} = \vec{F} \cdot \hat{n} + \vec{\Phi} \cdot \hat{n} \\[4pt]
0 = \vec{F} \cdot \hat{b} + \vec{\Phi} \cdot \hat{b}
\end{cases}
$$
Die erste Gleichung enthält die einzelne unbekannte $s(t)$, daher bestimmt sie die Bewegung; die anderen beiden geben dann die Bindung Reaktion, sobald das Gesetz der Bewegung bekannt ist. Die erste Gleichung ist daher die **reine Bewegungsgleichung** und die anderen beiden sind die **gleichungen der Reaktionen**.

::grafico{f="0.18*x^2" legenda=0 uguale=1 vettori="2,0.72,2,-0.38,mg;2,0.72,1.125,1.936,Φ" punti="2,0.72,pieno,P" xmin=-3.2 xmax=4.0 ymin=-0.9 ymax=2.4 titolo="Punkt auf glatter Führung mit Gewichtskraft $m g$ und zur Führung senkrechter Zwangskraft $\vec{\Phi}$"}

:::dimostrazione
Die Grundgleichung für das eingeengte Teilchen ist $m\,\vec{a}_P = \vec{F} + \vec{\Phi}$. Man ersetzt den intrinsischen Ausdruck der Beschleunigung und multipliziert skalarly durch die drei Einheitsvektoren des Rahmens, die orthonormal sind. Die tangentiale Komponente der Beschleunigung ist $\ddot{s}$, die normale ist $\dfrac{\dot{s}^2}{\varrho}$ und die binormale ist Null; die tangentiale Komponente von $\vec{\Phi}$ ist Null durch die Voraussetzung einer glatten Bindung. Man erhält so die drei Gleichungen der Aussage.
:::
::::

:::osservazione{#distacco titolo="Einseitige Bindung und Ablösen"}
Eine **unilaterale Bindung**, wie eine Unterstützung oder eine Führung, die von einer Seite aus geschoben wird, übt eine Reaktion mit einem normalen Zeichen-Komponenten-Zusatz aus: Wenn die Oberfläche nur den Punkt drücken kann, ist die Komponente von $\vec{\Phi}$ nach dem normalen Auslass nicht negativ. Man geht dann in zwei Schritten vor: man löst das Problem, als ob die Bindung bilateral wäre, dann setzt man die Zeichenbedingung auf die gefundene Reaktion. Der Moment, in dem die Reaktion verschwindet, ist der Moment der **Ablösung**, und danach geht die Bewegung als freie Bewegung weiter, wobei die Anfangsdaten von der Position und der Geschwindigkeit im Moment der Ablösung gegeben werden.
:::

## Das mathematische Pendel und die schiefe Ebene

::::teorema{#pendolo-semplice titolo="Mathematisches Pendel"}
Ein Massenpunkt $m$ wird an einem unausdauerbaren Draht von $\ell$, die in $O$ und gespannt befestigt ist, aufgehängt und bewegt sich in der vertikalen Ebene $Oxy$. $\vartheta$ sei der Winkel, den die Schnur mit der Senkrechten macht. Dann ist die reine Gleichung der Bewegung
$$
\ddot{\vartheta} + \frac{g}{\ell}\sin\vartheta = 0 ,
$$
die mechanische Energie $E = \dfrac{1}{2}\,m\,\ell^2\,\dot{\vartheta}^2 - m g \ell\cos\vartheta$ ist konstant und die Spannung der Schnur gleich
$$
\Phi = m g\cos\vartheta + m\,\ell\,\dot{\vartheta}^2 .
$$
Wenn das Teilchen von der Ruhe im Winkel $\vartheta_0 < \pi$ beginnt, dann $\ell^2\dot{\vartheta}^2 = 2 g \ell\,(\cos\vartheta - \cos\vartheta_0)$ und die Spannung gleich $\Phi = m g\,(3\cos\vartheta - 2\cos\vartheta_0)$; bei der niedrigsten Stelle $\Phi = m g\,(3 - 2\cos\vartheta_0)$, die für $\vartheta_0 = \dfrac{\pi}{2}$ $3 m g$ entspricht.

::struttura{nodi="O,0,3;P,1.491,0.869" catene="O-P" vincoli="O,cerniera,90" tratteggi="0,3 0,0.3" forze="P,0,-1,mg" reazioni="P,-0.52,0.74,Φ" etichette="0.33,2.35,ϑ" quote="O,P,ℓ,-0.5" punti="1.491,0.869" titolo="Beim mathematischen Pendel zeigt die Seilkraft $\vec{\Phi}$ längs des Fadens nach $O$ und die Gewichtskraft hat die Tangentialkomponente $-m g\sin\vartheta$"}

:::dimostrazione
Der Faden ist straff und unausdehnbar, daher bewegt sich das Teilchen auf dem Kreis von Mitte $O$ und Radius $\ell$, mit Bogenlänge $s = \ell\,\vartheta$ und Radius der Krümmung $\varrho = \ell$. Der Tangente Unit Vektor, der in Richtung der Erhöhung $\vartheta$ ausgerichtet ist, hat die Komponente $-\sin\vartheta$ entlang der Senkrechten, also $\vec{F} \cdot \hat{t} = -m g\sin\vartheta$; der Hauptnormal Unit Vektor ist von $P$ auf $O$ gerichtet, und die Komponente des Gewichts entlang ist $-m g\cos\vartheta$, während die Spannung $\Phi$ ist, positiv, weil die Schnur in Richtung $O$ zieht.

Die erste intrinsische Gleichung ergibt $m\,\ell\,\ddot{\vartheta} = -m g\sin\vartheta$, das heißt die Gleichung der Aussage. Die zweite
$$
m\,\frac{\ell^2\dot{\vartheta}^2}{\ell} = \Phi - m g\cos\vartheta ,
$$
woher der Ausdruck der Spannung. Das Gewicht ist konservativ mit Potential $U = -m g\,y_P = m g \ell\cos\vartheta$ und die Spannung hat null Leistung, so dass die mechanische Energie erhalten bleibt. Imposing $\dot{\vartheta} = 0$ bei $\vartheta_0$ erhält man $E = -m g \ell\cos\vartheta_0$ und ersetzt in das erste integrale findet man $\ell^2\dot{\vartheta}^2 = 2 g \ell\,(\cos\vartheta - \cos\vartheta_0)$. Diesen Ausdruck in die Spannung zu ersetzen, die man erhält $\Phi = m g\cos\vartheta + 2 m g\,(\cos\vartheta - \cos\vartheta_0) = m g\,(3\cos\vartheta - 2\cos\vartheta_0)$.
:::
::::

:::osservazione{#piccole-oscillazioni-pendolo titolo="Kleine Schwingungen des Pendels"}
Für $|\vartheta|$ kleine ersetzt man $\sin\vartheta$ durch $\vartheta$, weil die Taylor-Erweiterung $\sin\vartheta = \vartheta + o(\vartheta^2)$ ergibt und die Gleichung des Pendels zur der harmonischen Oszillator
$$
\ddot{\vartheta} + \frac{g}{\ell}\,\vartheta = 0 ,
\qquad
T = 2\pi\sqrt{\frac{\ell}{g}} .
$$
Die Zeit der kleinen Schwingungen hängt weder von der Amplitude noch von der Masse ab. Ein $1{,}00\,\mathrm{m}$ langes Pendel hat $T = 2{,}01\,\mathrm{s}$. Für Amplituden, die nicht klein sind, wächst die Periode mit der Amplitude und wird mit der Formel für die Periode einer eindimensionalen Bewegung berechnet, die in diesem Fall zu einem elliptischen Integral führt.
:::

:::esempio{#piano-inclinato titolo="Massenpunkt auf einer glatten schiefen Ebene"}
Ein $m$-Massenpunkt fällt auf eine glatte, feste geneigte Ebene, die den Winkel $\alpha$ mit der Horizontalen bildet. Man nimmt die Abscissa $\sigma$ entlang der Linie der steilsten Steigung, die nach unten steigt. Das Gewicht hat tangentielle Komponente $m g\sin\alpha$ und normale Komponente $-m g\cos\alpha$, daher geben die intrinsischen Gleichungen
$$
m\,\ddot{\sigma} = m g\sin\alpha ,
\qquad
\Phi = m g\cos\alpha ,
$$
Die Bahn ist rektilinear und der Zentripetal-Begriff Null. Die Bewegung wird daher mit Beschleunigung $g\sin\alpha$ gleichmäßig beschleunigt und ab der Ruhe bewegt sich das Teilchen die Dehnung $d$ in einer Zeit $\sqrt{\dfrac{2 d}{g\sin\alpha}}$ bis zur Geschwindigkeit $\sqrt{2 d g\sin\alpha}$. Bei $d\sin\alpha = h$, also bei einer Differenz in Höhe $h$, beträgt die Geschwindigkeit $\sqrt{2 g h}$, der gleiche Wert, der aus der Erhaltung der mechanischen Energie gewonnen wird und nicht von der Neigung abhängt.

::struttura{linee="0,0 4,3 4,0 0,0" punti="2,1.5,P" forze="2 1.5,0,-1,mg" reazioni="2 1.5,-0.6,0.8,Φ" etichette="0.95,0.26,α" quote="0 0,4 3,d,-0.75" riferimento=0 titolo="Punkt auf glatter schiefer Ebene mit Gewichtskraft $m g$ und Normalkraft $\vec{\Phi}$ senkrecht zur Ebene"}

:::

## Zentralbewegungen

:::definizione{#moto-centrale titolo="Zentralbewegung"}
Die Bewegung eines Teilchens $P$ ist **zentrale** mit Mitte $O$ wenn die Kraft in jedem Augenblick parallel zu $P - O$ ist, das heißt,
$$
\vec{F} = f(P)\,\hat{u}_r ,
\qquad
\hat{u}_r = \frac{P - O}{|P - O|} ,
$$
mit $f < 0$, wenn die Kraft attraktiv ist und $f > 0$, wenn sie abstoßend ist. Zentrale Kräfte sind die Gravitationskraft $f = -\dfrac{G M m}{r^2}$, die Coulomb-Kraft und die elastische Kraft $f = -k\,r$ einer Feder mit einem Ende bei $O$ und Null Ruhelänge. Zentrale Bewegung ist das Modell der planetarischen Bewegungen und, allgemeiner, der Bewegung zweier Körper, die sich gegenseitig anziehen.
:::

::::teorema{#velocita-areolare titolo="Drehimpuls und Flächengeschwindigkeit bei einer Zentralbewegung"}
In einer zentralen Bewegung mit Zentrum $O$ ist der Drehimpuls $\vec{K}_O = (P - O) \wedge m\,\vec{v}_P$ konstant. Folglich sind folgende Tatsachen zu beachten.

- Wenn $\vec{K}_O \neq \vec{0}$, die Bewegung ist flach und findet in der Ebene durch $O$ orthogonal bis $\vec{K}_O$.
- In den Polarkoordinaten $(r, \vartheta)$ dieser Ebene ist die Menge $c = r^2\,\dot{\vartheta}$ konstant und $|\vec{K}_O| = m\,|c|$.
- Die **areale Geschwindigkeit**, d.h. die Ableitung in Bezug auf die Zeit des vom Positionsvektor fegten Bereichs, entspricht $\dfrac{c}{2}$ und ist konstant: das ist Keplers zweites Gesetz.

:::dimostrazione
Man unterscheidet den Drehimpuls in Bezug auf die Zeit:
$$
\frac{d\vec{K}_O}{dt} = \vec{v}_P \wedge m\,\vec{v}_P + (P - O) \wedge m\,\vec{a}_P = (P - O) \wedge \vec{F} .
$$
Der erste Summand ist Null, weil er das Kreuzprodukt von zwei parallelen Vektoren ist. Die zweite ist Null, weil die Kraft parallel zu $P - O$ ist, die Bewegung ist zentral. $\vec{K}_O$ ist also konstant.

Sowohl $\vec{K}_O \neq \vec{0}$. Aus der Definition folgt, dass $(P - O) \cdot \vec{K}_O = 0$ in jedem Augenblick, daher $P$ immer gehört zur Ebene durch $O$ orthogonal zum konstanten Vektor $\vec{K}_O$. In polaren Koordinaten dieser Ebene $\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta$, also
$$
\vec{K}_O = r\,\hat{u}_r \wedge m\,( \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ) = m\,r^2\,\dot{\vartheta}\,\hat{k} ,
$$
und die Beständigkeit von $\vec{K}_O$ entspricht der von $c = r^2\dot{\vartheta}$. Schließlich ist der Bereich zwischen den Momenten $t$ und $t + dt$ fegte, dass der Sektor von Radius $r$ und Winkel $d\vartheta$, das heißt, $dA = \dfrac{1}{2}\,r^2\,d\vartheta$ bis zu unendlichen Simalen höherer Ordnung; Division durch $dt$ erhält man $\dot{A} = \dfrac{1}{2}\,r^2\,\dot{\vartheta} = \dfrac{c}{2}$.
:::
::::

::::teorema{#formula-di-binet titolo="Binetsche Formel"}
Lassen Sie eine Ebene zentrale Bewegung mit $c = r^2\dot{\vartheta} \neq 0$ und setzen $u = \dfrac{1}{r}$ gegeben werden, als Funktion von $\vartheta$. Dann ist der radiale Bestandteil der Kraft gleich
$$
f = -m\,c^2\,u^2\left( \frac{d^2 u}{d\vartheta^2} + u \right) .
$$
Die Formel wird im umgekehrten Problem verwendet: Angesichts der Umlaufbahn $r = r(\vartheta)$ gibt sie die Kraft, die sie erzeugt, ohne das Gesetz der Bewegung zu durchlaufen. Für eine Kreisbahn von Radius $r_0$ hat man $u = \dfrac{1}{r_0}$ Konstante, also $f = -\dfrac{m\,c^2}{r_0^3}$, die mit $c = r_0\,v$ reduziert auf $f = -\dfrac{m\,v^2}{r_0}$, die bekannte Zentripetalkraft.

:::dimostrazione
Die radiale Beschleunigung in Polarkoordinaten beträgt $a_r = \ddot{r} - r\,\dot{\vartheta}^2$, die Kraft ist radial, also $f = m\,(\ddot{r} - r\,\dot{\vartheta}^2)$. Aus $c = r^2\dot{\vartheta}$ folgt $\dot{\vartheta} = c\,u^2$. Man unterscheidet $r = \dfrac{1}{u}$ in Bezug auf die Zeit mit $\dfrac{d}{dt} = \dot{\vartheta}\,\dfrac{d}{d\vartheta}$:
$$
\dot{r} = -\frac{1}{u^2}\,\frac{du}{d\vartheta}\,\dot{\vartheta} = -c\,\frac{du}{d\vartheta} ,
$$
$$
\ddot{r} = -c\,\frac{d^2u}{d\vartheta^2}\,\dot{\vartheta} = -c^2\,u^2\,\frac{d^2u}{d\vartheta^2} .
$$
Außerdem gilt $r\,\dot{\vartheta}^2 = \dfrac{1}{u}\,c^2u^4 = c^2u^3$. Ersetzen in den Ausdruck von $f$ erhält man
$$
f = m\left( -c^2u^2\,\frac{d^2u}{d\vartheta^2} - c^2u^3 \right) = -m\,c^2\,u^2\left( \frac{d^2u}{d\vartheta^2} + u \right) .
$$
:::
::::

:::osservazione{#orbite-kepleriane titolo="Keplerbahnen"}
Für die Newtonsche Kraft gibt $f = -\dfrac{\mu\,m}{r^2}$ Binet's Formel $\dfrac{d^2u}{d\vartheta^2} + u = \dfrac{\mu}{c^2}$ an, die die Gleichung des harmonischen Oszillators mit einem konstanten forcing Term ist. Das allgemeine Integral ist
$$
u = \frac{\mu}{c^2} + C\cos(\vartheta - \vartheta_0) ,
\qquad\text{also}\qquad
r = \frac{p}{1 + e\cos(\vartheta - \vartheta_0)} ,
\qquad
p = \frac{c^2}{\mu} ,
\qquad
e = \frac{C\,c^2}{\mu} .
$$
Die Umlaufbahn ist also ein Konik mit einem Fokus im Zentrum der Kraft, und es ist eine Ellipse für $e < 1$, eine Parabel für $e = 1$ und eine Hyperbel für $e > 1$: Dies ist Keplers erstes Gesetz. Für die Kreisbahn des Radius $r_0$ beträgt die Geschwindigkeit $\sqrt{\dfrac{\mu}{r_0}}$ und die Periode $2\pi\sqrt{\dfrac{r_0^3}{\mu}}$, daher hat $\dfrac{T^2}{r_0^3}$ den gleichen Wert für alle Kreisbahnen um das gleiche Zentrum: das ist Keplers drittes Gesetz.

::grafico{curve="cos(t)/(1+0.5*cos(t)),sin(t)/(1+0.5*cos(t)),0,6.283" uguale=1 vettori="0,0,-0.667,1.1547,r" punti="0,0,pieno,O;-0.667,1.1547,pieno,P" xmin=-2.3 xmax=1.3 ymin=-1.5 ymax=1.5 titolo="Elliptische Bahn $r = \dfrac{p}{1 + e\cos\vartheta}$ mit $e = \dfrac{1}{2}$ und einem Brennpunkt im Kraftzentrum $O$"}

:::

## Relativdynamik und Scheinkräfte

:::richiamo{#teorema-di-coriolis titolo="Satz über die Zusammensetzung der Beschleunigungen"}
$(O; x, y, z)$ ein fester Rahmen und $(\Omega; \xi, \eta, \zeta)$ ein beweglicher Rahmen mit Winkelgeschwindigkeit $\vec{\omega}$ sein. Dann zersetzt sich die absolute Beschleunigung eines Punktes $P$ wie
$$
\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c ,
\qquad
\vec{a}_\tau = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) ,
\qquad
\vec{a}_c = 2\,\vec{\omega} \wedge \vec{v}_r ,
$$
$\vec{a}_\tau$ ist die Führungsbeschleunigung, $\vec{a}_r$ die relative und $\vec{a}_c$ die Coriolis. Es wird auf das Thema der Filmtheorie des Punktes und die damit verbundenen Bewegungen verwiesen.
:::

::::teorema{#forze-apparenti titolo="Bewegungsgleichung in einem nicht inertialen Bezugssystem"}
$(\Omega; \xi, \eta, \zeta)$ sei ein Rahmen in Bewegung gegenüber einem Inertialsystem, mit Winkelgeschwindigkeit $\vec{\omega}$. Dann erfüllt die relative Bewegung eines Teilchens der Masse $m$, das der Kraft $\vec{F}$ unterliegt
$$
m\,\vec{a}_r = \vec{F} + \vec{F}_\tau + \vec{F}_c ,
\qquad
\vec{F}_\tau = -m\,\vec{a}_\tau ,
\qquad
\vec{F}_c = -m\,\vec{a}_c = -2m\,\vec{\omega} \wedge \vec{v}_r .
$$
Die beiden addierten Vektoren sind die **Transportkraft** und die **Corioliskraft**, die scheinbare Kräfte genannt werden, weil sie Handlungen anderer Körper nicht beschreiben und nur in einem nicht-Inertialsystem erscheinen. Im bewegten Rahmen hält die Grundgleichung daher in derselben Form, vorausgesetzt, dass die scheinbaren Kräfte zu den wahren hinzukommen.

Wenn $\Omega$ fixiert ist, ist $\vec{\omega}$ konstant und parallel zu einer festen Achse, verringert sich die Transportkraft auf die **Zentrifugalkraft** $m\,\omega^2\,\vec{d}$, wobei $\vec{d}$ der Vektor ist, der von der Drehachse auf $P$, orthogonal zur Achse geht. Eine solche Kraft ist konservativ mit dem Potential $U_c = \dfrac{1}{2}\,m\,\omega^2 d^2$, daher werden bei Problemen auf Führungen, die mit konstanter Winkelgeschwindigkeit rotieren, die relative mechanische Energie, berechnet mit dem Gesamtpotential $U + U_c$, konserviert. Die Coriolis-Kraft hat in der relativen Bewegung Nullkraft, weil sie orthogonal bis $\vec{v}_r$ ist.

:::dimostrazione
Im Inertialsystem $m\,\vec{a}_a = \vec{F}$ hält. Durch das Theorem auf der Zusammensetzung der Beschleunigungen $\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c$, daher
$$
m\,\vec{a}_r = \vec{F} - m\,\vec{a}_\tau - m\,\vec{a}_c ,
$$
Das ist die Erklärung. Wenn $\Omega$ auf der Drehachse ist und $\vec{\omega}$ konstant ist, dann $\vec{a}_\Omega = \vec{0}$ und $\dot{\vec{\omega}} = \vec{0}$, also $\vec{a}_\tau = \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big)$. Eine zersetzt $P - \Omega = \vec{d} + \vec{z}$ mit $\vec{z}$ parallel zu $\vec{\omega}$ und $\vec{d}$ orthogonal; das Doppelkreuzprodukt ergibt $\vec{\omega} \wedge (\vec{\omega} \wedge \vec{d}) = -\omega^2\,\vec{d}$, weil $\vec{\omega} \wedge \vec{z} = \vec{0}$. Also gilt $-m\,\vec{a}_\tau = m\,\omega^2\,\vec{d}$.

Diese Kraft hat die Richtung von $\vec{d}$ und Betrag $m\,\omega^2 d$, und der Gradient von $\dfrac{1}{2}\,m\,\omega^2 d^2$ in Bezug auf die Position ist $m\,\omega^2\,\vec{d}$; daher ist die Zentrifugalkraft konservativ mit diesem Potential. Schließlich $\vec{F}_c \cdot \vec{v}_r = -2m\,(\vec{\omega} \wedge \vec{v}_r) \cdot \vec{v}_r = 0$, weil das Kreuzprodukt orthogonal bis $\vec{v}_r$ ist.
:::
::::

:::osservazione{#deviazione-verso-oriente titolo="Ostabweichung"}
Die Erdreferenz dreht sich mit Winkelgeschwindigkeit $\omega_T = 7{,}29 \cdot 10^{-5}\,\mathrm{rad/s}$, also ist sie nicht Trägheit. Die Fliehkraft erhöht die Gravitation und gibt das effektive Gewicht, mit dem Wert von $g$ gemessen an der Stelle. Die Coriolis-Kraft erzeugt statt dessen Effekte, die von der Geschwindigkeit abhängen: Ein Teilchen, das aus einer Höhe von $h_0$ am Äquator fällt, berührt den nach Osten verschobenen Boden durch
$$
d = \frac{\omega_T\,g\,t_c^3}{3} = \frac{2\sqrt{2}}{3}\,\omega_T\,\sqrt{\frac{h_0^3}{g}} ,
\qquad
t_c = \sqrt{\frac{2 h_0}{g}} ,
$$
für $h_0 = 100\,\mathrm{m}$ $2{,}2\,\mathrm{cm}$ ergibt. Der gleiche Begriff erklärt die langsame Rotation der Schwingungsebene des Pendels von Foucault.
:::
