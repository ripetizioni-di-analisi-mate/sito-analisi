---
titolo: "Schwingungen und harmonische Bewegung"
sommario: "Was ist eine harmonische Schwingung und wie erkennt man sie an der Gleichung $\\ddot{x} = -\\omega^2 x$? Wir berechnen Schwingungsdauer und Energie von Federpendeln und anderen Pendeln und untersuchen Resonanz bei erzwungenen, gedämpften Schwingungen."
---

## Periodische Bewegung und einfache harmonische Schwingung

:::definizione{#moto-periodico titolo="Regelmäßiges Fahren, Periode und Frequenz"}
Eine Bewegung heißt **periodisch**, wenn es ein Zeitintervall $T > 0$ gibt, für das zu jedem Zeitpunkt $t$ Folgendes gilt. Ort und Geschwindigkeit zum Zeitpunkt $t + T$ stimmen mit den entsprechenden Werten zum Zeitpunkt $t$ überein. Das kleinste $T$ mit dieser Eigenschaft ist die **Periodendauer**. Die Anzahl vollständiger Schwingungen pro Zeiteinheit ist die **Frequenz**:
$$
f = \frac{1}{T} ,
$$
die in Hertz gemessen wird ($1\,\mathrm{Hz} = 1\,\mathrm{s^{-1}}$). Periode und Frequenz werden durch Zählen von Schwingungen ermittelt; zum Beispiel hat ein Pendel, das $30$ vollständige Schwingungen in $45\,\mathrm{s}$ durchführt, $T = 1{,}5\,\mathrm{s}$ und $f = 0{,}67\,\mathrm{Hz}$.
:::

:::definizione{#moto-armonico-semplice titolo="Einfache harmonische Schwingung"}
Ein Punkt, der sich entlang der Achse $x$ bewegt, macht einen einfachen **harmonischen Bewegung**, wenn sein Zeitgesetz
$$
x(t) = A\cos(\omega t + \varphi) ,
$$
mit $A > 0$, $\omega > 0$ und $\varphi \in \mathbb{R}$ Konstanten. Die Zahl $A$ ist die **Amplitude**, d.h. der maximale Abstand des Teilchens von der Gleichgewichtsposition $x = 0$; $\omega$ ist die **Kreisfrequenz**, in $\mathrm{rad/s}$; das Argument $\omega t + \varphi$ ist die Phase und $\varphi$ die Anfangsphase. Da der Kosinus Periode $2\pi$ hat, ist die Bewegung periodisch mit
$$
T = \frac{2\pi}{\omega}, \qquad f = \frac{\omega}{2\pi} .
$$
Das Teilchen oszilliert zwischen $x = -A$ und $x = A$. Ein Ausdruck, der in Sinusform geschrieben wird, beschreibt dieselbe Bewegung mit einer anderen Anfangsphase, weil $\sin\alpha = \cos\left(\alpha - \dfrac{\pi}{2}\right)$. Für $x(t) = 0{,}20\cos(5t)\,\mathrm{m}$ lesen wir $A = 0{,}20\,\mathrm{m}$ und $\omega = 5\,\mathrm{rad/s}$, also $T = \dfrac{2\pi}{5}\,\mathrm{s} = 1{,}26\,\mathrm{s}$.

::grafico{f="2*cos(pi*x/2)" asintoti="y=2;y=-2" punti="0,2,pieno;4,2,pieno;8,2,pieno" segmenti="0,2.5,4,2.5;8.4,0,8.4,2" etichette="1.8,2.75,T;8.5,0.9,A" xmin=-0.6 xmax=9 ymin=-2.8 ymax=3.2 nomi="t,x" titolo="Zeitgesetz $x(t) = A\cos(\omega t)$ mit $A = 2$ und $T = 4$: Die Grafik liegt zwischen $-A$ und $A$ und wiederholt sich nach jedem Zeitraum gleich"}

:::

:::teorema{#velocita-e-accelerazione titolo="Geschwindigkeit und Beschleunigung in der harmonischen Bewegung"}
In der harmonischen Bewegung $x(t) = A\cos(\omega t + \varphi)$ sind Geschwindigkeit und Beschleunigung
$$
v(t) = \frac{dx}{dt} = -A\omega\sin(\omega t + \varphi),
\qquad
a(t) = \frac{dv}{dt} = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x(t) .
$$
Die Formeln folgen, indem die Positionsfunktion zweimal mit der Kettenregel differenziert wird. Die Maximalwerte der Größen sind $v_{\max} = A\omega$, die beim Durchqueren des Gleichgewichts erreicht werden, und $a_{\max} = A\omega^2$, die bei den Extremen $x = \pm A$ erreicht werden, wo die Geschwindigkeit Null ist. Die Relation $a = -\omega^2 x$ sagt, dass die Beschleunigung proportional zur Verschiebung und entgegengesetzt in Richtung ist, also zeigt sie immer in Richtung der Gleichgewichtsposition. Für $x(t) = 0{,}20\cos(5t)\,\mathrm{m}$ hat man $v_{\max} = 1{,}0\,\mathrm{m/s}$ und $a_{\max} = 5{,}0\,\mathrm{m/s^2}$.

::grafico{f="cos(pi*x/2);-(pi/2)*sin(pi*x/2);-(pi/2)^2*cos(pi*x/2)" xmin=-0.4 xmax=8.6 ymin=-2.8 ymax=2.8 nomi="t,x  v  a" titolo="Mit $A = 1$ und $T = 4$: Position $x(t)$ (in Farbe), Geschwindigkeit $v(t)$ (gemustert) und Beschleunigung $a(t)$ (in rot); die Geschwindigkeit wird ungültig, wo $|x|$ maximal ist und die Beschleunigung immer gegen $x$ ist"}

:::

:::osservazione{#velocita-e-posizione titolo="Geschwindigkeit in Abhängigkeit von der Position"}
Die Zeit wird aus den Ausdrücken für $x$ und $v$ eliminiert. Die Einstellung $\alpha = \omega t + \varphi$, wir haben $\cos\alpha = \dfrac{x}{A}$ und $\sin\alpha = -\dfrac{v}{A\omega}$; seit $\cos^2\alpha + \sin^2\alpha = 1$, folgt daraus, dass
$$
\frac{x^2}{A^2} + \frac{v^2}{A^2\omega^2} = 1,
\qquad\text{also}\qquad
|v| = \omega\sqrt{A^2 - x^2} .
$$
Die Formel gibt der Betrag der Geschwindigkeit an jeder Position an, ohne den Augenblick zu kennen; die Richtung hängt vom Teil der Schwingung ab, den das Teilchen bewegt. Für $A = 0{,}10\,\mathrm{m}$ und $\omega = 4\,\mathrm{rad/s}$ haben wir an der Position $x = 0{,}06\,\mathrm{m}$ $|v| = 4 \cdot 0{,}08\,\mathrm{m/s} = 0{,}32\,\mathrm{m/s}$.
:::

:::osservazione{#moto-circolare-e-armonico titolo="Harmonische Bewegung und gleichmäßige kreisförmige Bewegung"}
$P$ sei ein Punkt, der sich in gleichmäßiger kreisförmiger Bewegung bewegt, mit Winkelgeschwindigkeit $\omega$, entlang des Kreises mit Zentrum $O$ und Radius $A$, und $\omega t + \varphi$ sei der Winkel, den $\overrightarrow{OP}$ mit der $x$-Achse zum Zeitpunkt $t$ bildet. Die Projektion $Q$ von $P$ auf die $x$-Achse hat x-Koordinate $A\cos(\omega t + \varphi)$, so dass sie sich in einfacher harmonischer Bewegung bewegt. Die Kreisfrequenz der harmonischen Bewegung ist die Winkelgeschwindigkeit der kreisförmigen Bewegung, und die Phase ist der Winkel, der $P$ auf dem Kreis lokalisiert. Die Beschleunigung wird auch wieder zurückgewonnen, da die Zentripetalbeschleunigung von $P$ die Stärke $\omega^2 A$ und Punkte in Richtung $O$ hat und daher seine Komponente entlang $x$ $-\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$ ist. Für eine gleichförmige Kreisbewegung siehe das Thema Bewegung in der Ebene.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="0,0,1.414,1.414,A" segmenti="1.414,1.414,1.414,0" punti="1.414,1.414,pieno,P;1.414,0,pieno,Q" etichette="0.45,0.18,ωt + φ" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="Punkt $P$ führt den Radius $A$ mit Winkelgeschwindigkeit $\omega$ durch; seine Projektion $Q$ auf die Achse $x$ hat $A\cos(\omega t + \varphi)$ szizziert"}

:::

## Bewegungsgleichung der harmonischen Schwingung

:::richiamo{titolo="Lineare Gleichungen der zweiten Ordnung mit konstanten Koeffizienten"}
Die Gleichung $y'' + a\,y' + b\,y = 0$, mit $a, b \in \mathbb{R}$, hat eine charakteristische Gleichung $r^2 + ar + b = 0$, und die allgemeine Lösung hängt von den Wurzeln ab:

- deutliche echte Wurzeln $r_1, r_2$: $y = C_1 e^{r_1 t} + C_2 e^{r_2 t}$;
- Doppelte echte Wurzel $r$: $y = (C_1 + C_2 t)\,e^{r t}$;
- komplexe Wurzeln $\lambda \pm i\mu$: $y = e^{\lambda t}\bigl(C_1\cos(\mu t) + C_2\sin(\mu t)\bigr)$.

Bei $y(t_0)$ und $y'(t_0)$ hat das anfängliche Wertproblem eine und nur eine Lösung. Siehe das Thema über Differentialgleichungen in Mathematische Analyse 1.
:::

::::teorema{#equazione-del-moto-armonico titolo="Bewegungsgleichung der harmonischen Schwingung"}
Let $\omega > 0$ und bezeichnen durch $\dot{x} = \dfrac{dx}{dt}$ und $\ddot{x} = \dfrac{d^2 x}{dt^2}$ die erste und zweite Ableitungen in Bezug auf die Zeit. Die Lösungen der Differentialgleichung
$$
\ddot{x} = -\omega^2 x
$$
sind *genau* die Funktionen $x(t) = A\cos(\omega t + \varphi)$ mit $A \geq 0$ und $\varphi \in \mathbb{R}$. Das Theorem wird wie folgt verwendet. Wenn Newtons zweites Gesetz, das auf ein System angewendet wird, zu einer Gleichung der Form $\ddot{x} = -\omega^2 x$ führt, dann führt das System **harmonische Bewegung** mit Kreisfrequenz gleich der Quadratwurzel des Koeffizienten von $x$ und Periode $T = \dfrac{2\pi}{\omega}$ durch. $\ddot{x} = -25\,x$ beschreibt beispielsweise eine harmonische Bewegung mit $\omega = 5\,\mathrm{rad/s}$ und $T = 1{,}26\,\mathrm{s}$. Die gleiche Schlussfolgerung gilt für jede Menge, wie z.B. einen Winkel, der eine Gleichung dieser Form erfüllt.

:::dimostrazione
Die Gleichung kann $\ddot{x} + \omega^2 x = 0$ geschrieben werden und ist eine lineare Gleichung zweiter Ordnung mit konstanten Koeffizienten. Die charakteristische Gleichung $r^2 + \omega^2 = 0$ hat die komplexen Konjugatwurzeln $\pm i\omega$, so dass die allgemeine Lösung $x(t) = C_1\cos(\omega t) + C_2\sin(\omega t)$ mit $C_1, C_2 \in \mathbb{R}$ ist. Es stellt sich $A = \sqrt{C_1^2 + C_2^2}$. Wenn $A > 0$, die Nummer $\left(\dfrac{C_1}{A}, -\dfrac{C_2}{A}\right)$ liegt auf dem Kreis von Radius $1$, gibt es daher $\varphi$ solcher, dass $\cos\varphi = \dfrac{C_1}{A}$ und $\sin\varphi = -\dfrac{C_2}{A}$. Durch die Kosinuszusatzformel
$$
\begin{aligned}
A\cos(\omega t + \varphi) &= A\cos\varphi\cos(\omega t) - A\sin\varphi\sin(\omega t) \\[6pt]
&= C_1\cos(\omega t) + C_2\sin(\omega t) ,
\end{aligned}
$$
Also hat jede Lösung die Form des Behaupteten; wenn $A = 0$ die Lösung ist, dann ist sie nichts. Umgekehrt hat jede Funktion $A\cos(\omega t + \varphi)$ durch den Satz auf **Geschwindigkeit und Beschleunigung in harmonischer Bewegung** die zweite Ableitungen $-\omega^2 A\cos(\omega t + \varphi)$ und erfüllt damit die Gleichung.
:::
::::

:::teorema{#condizioni-iniziali titolo="Breite und Phase von den Ausgangsbedingungen"}
Wenn sich das Teilchen zum Zeitpunkt $t = 0$ bei $x_0$ mit Geschwindigkeit $v_0$ befindet, werden die Amplitude und die Anfangsphase der harmonischen Bewegung mit Kreisfrequenz $\omega$ durch
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}},
\qquad
\begin{cases}
\cos\varphi = \dfrac{x_0}{A} \\[10pt]
\sin\varphi = -\dfrac{v_0}{A\omega}
\end{cases}
$$
Die Formeln folgen durch das Auferlegen $x(0) = A\cos\varphi = x_0$ und $v(0) = -A\omega\sin\varphi = v_0$, und die Quadrate der beiden Gleichen hinzufügen. Die beiden Bedingungen am $\varphi$ müssen *zusammen* erfüllt sein; tatsächlich bestimmt der Tangente allein, $\tan\varphi = -\dfrac{v_0}{\omega x_0}$, $\varphi$ nur bis zu $\pi$, und das Vorzeichen von $\cos\varphi$ wählt den richtigen Wert. Ein Körper, der in der Position $x_0 > 0$ stehen gelassen wird, hat $A = x_0$ und $\varphi = 0$; ein Körper, der von der Position des Gleichgewichts mit der Geschwindigkeit $v_0 > 0$ gestartet wird, hat $A = \dfrac{v_0}{\omega}$ und $\varphi = -\dfrac{\pi}{2}$.
:::

## Federpendel

::::teorema{#massa-molla titolo="Federpendel"}
Ein Massekörper $m$, verbunden mit einer idealen Feder (vernachlässigbare Masse) der elastischen Konstante $k$, bewegt sich auf einer glatten horizontalen Ebene; die Achse $x$ ist entlang der Feder gerichtet, mit Ursprung in der Position, in der die Feder hat die Länge in Ruhe. Dann führt der Körper einfache harmonische Bewegung mit
$$
\omega = \sqrt{\frac{k}{m}},
\qquad
T = 2\pi\sqrt{\frac{m}{k}} .
$$
Die Periode hängt nur von der Masse und der elastischen Konstante ab und *nicht* hängt von der Amplitude ab, daher halten große Schwingungen und kleine Schwingungen gleichzeitig an (**Isochromismus**). Die Amplitude und Phase hängen stattdessen von den Ausgangsbedingungen ab. Ein Körper von $0{,}25\,\mathrm{kg}$, der an einer Feder mit $k = 100\,\mathrm{N/m}$ befestigt ist, bewegt sich mit $\omega = 20\,\mathrm{rad/s}$ und $T = 0{,}314\,\mathrm{s}$, ob man ihn um $1\,\mathrm{cm}$ verschiebt oder $5\,\mathrm{cm}$.

:::dimostrazione
Die Kräfte, die auf den Körper wirken, sind das Gewicht, die Normalkraft der Ebene und die elastische Kraft. Die Ebene ist glatt, also gibt es keine Reibung; die Bewegung ist horizontal, also das Gewicht und die Normalkraftbalance. Entlang $x$ bleibt nur die elastische Kraft, die nach Hookes Gesetz $F_x = -kx$ ist (siehe das Thema über Newtons Gesetze). Newtons zweites Gesetz entlang $x$ gibt
$$
m\ddot{x} = -kx,
\qquad\text{also}\qquad
\ddot{x} = -\frac{k}{m}\,x .
$$
Die Gleichung hat die Form $\ddot{x} = -\omega^2 x$ mit $\omega^2 = \dfrac{k}{m}$, daher durch die **Gleichung der harmonischen Bewegung** die Bewegung ist harmonisch mit $\omega = \sqrt{\dfrac{k}{m}}$ und Periode $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{m}{k}}$.
:::
::::

::::teorema{#molla-verticale titolo="Vertikale Feder"}
Ein Massekörper $m$ hängt an einer idealen vertikalen Feder der elastischen Konstante $k$. An der Gleichgewichtsposition wird die Feder durch
$$
\Delta\ell = \frac{mg}{k} ,
$$
und über diese Position führt der Körper harmonische Bewegungen mit der gleichen Kreisfrequenz $\omega = \sqrt{\dfrac{k}{m}}$ wie die horizontale Feder durch. Das Gewicht verschiebt die Mitte der Schwingung und lässt die Periode unverändert. Da $\dfrac{k}{m} = \dfrac{g}{\Delta\ell}$ kann die Periode auch aus der statischen Ausdehnung allein, $T = 2\pi\sqrt{\dfrac{\Delta\ell}{g}}$ erhalten werden; eine Feder, die sich um $10\,\mathrm{cm}$ unter dem Gewicht des Körpers erstreckt, gibt $T = 0{,}634\,\mathrm{s}$.

:::dimostrazione
Orientieren Sie die $x$-Achse vertikal nach unten, mit Ursprung an der Position des freien Endes der Feder in Ruhe. Die Kräfte, die auf den Körper wirken, sind das Gewicht $mg$, nach unten zeigend, und die elastische Kraft $-kx$, so Newtons zweites Gesetz gibt $m\ddot{x} = mg - kx$. Im Gleichgewicht ist die Beschleunigung Null, daher $k\,\Delta\ell = mg$. Mit der Variable $s = x - \Delta\ell$, die die Verschiebung von der Gleichgewichtsposition misst, haben wir $\ddot{s} = \ddot{x}$ und
$$
m\ddot{s} = mg - k\,(s + \Delta\ell) = -ks ,
$$
weil $mg - k\,\Delta\ell = 0$. Die Gleichung für $s$ fällt mit der der horizontalen Feder zusammen, so dass $s$ in harmonischer Bewegung mit $\omega = \sqrt{\dfrac{k}{m}}$ variiert.
:::
::::

:::teorema{#molle-in-serie-e-in-parallelo titolo="Federn in paralleler und serienmäßiger Ausführung"}
Zwei ideale Federn mit Konstanten $k_1$ und $k_2$ entsprechen einer einzigen Feder mit konstanter

- $k_p = k_1 + k_2$ wenn sie parallel sind, d. h. sie haben dieselbe Ausdehnung;
- $k_s = \dfrac{k_1 k_2}{k_1 + k_2}$, das heißt, $\dfrac{1}{k_s} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$, wenn sie in Reihe sind, das heißt, nacheinander verbunden.

Parallel dazu ergeben sich für die gleiche Verlängerung $x$ die Kräfte der beiden Federn, also $F = k_1 x + k_2 x$. In der Reihe ist die Kraft $F$ die gleiche in den beiden Federn und es ist die Erweiterungen, die sich addieren, so $x = \dfrac{F}{k_1} + \dfrac{F}{k_2}$. Die Periode des Oszillators wird dann mit der entsprechenden Konstante berechnet. Zwei gleiche Federn mit konstantem $k$ geben $2k$ parallel und $\dfrac{k}{2}$ in Reihe, und mit dem gleichen Körper sind die beiden Perioden im Verhältnis $1 : 2$.
:::

## Energie der harmonischen Schwingung

::::teorema{#energia-oscillatore titolo="Energie des harmonischen Oszillators"}
Im Massenfederoszillator, mit $x(t) = A\cos(\omega t + \varphi)$ und $\omega^2 = \dfrac{k}{m}$, sind die kinetische Energie $K = \dfrac{1}{2}mv^2$ und die elastische Potentialenergie $U = \dfrac{1}{2}kx^2$
$$
K = \frac{1}{2}kA^2\sin^2(\omega t + \varphi),
\qquad
U = \frac{1}{2}kA^2\cos^2(\omega t + \varphi),
$$
und ihre Summe konstant ist:
$$
E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 .
$$
Die **mechanische Energie** ist proportional zum Quadrat der Breite. Während der Bewegung geht die Energie von der potentiellen Form, die alle Energie an den Extremen $x = \pm A$ ist, zur kinetischen Form, die alle Energie ist, wenn sie durch Gleichgewicht geht, wo $\dfrac{1}{2}mv_{\max}^2 = \dfrac{1}{2}kA^2$. Mit $k = 200\,\mathrm{N/m}$ und $A = 0{,}050\,\mathrm{m}$ ist die Energie $0{,}25\,\mathrm{J}$.

::grafico{f="x^2;4" punti="-2,4,pieno,−A;2,4,pieno,A;1,1,pieno" segmenti="1,0,1,1" vettori="1,1,1,4" etichette="1.15,2.4,K;1.15,0.35,U;-2.9,4.35,E" xmin=-3 xmax=3 ymin=-0.6 ymax=5.6 nomi="x,E" titolo="Der Graph der potenziellen Energie $U = \dfrac{1}{2}kx^2$ ist eine Parabel. Die Gerade $E = \dfrac{1}{2}kA^2$ schneidet sie bei $x = \pm A$. An jeder Stelle entspricht die kinetische Energie $K = E - U$ dem vertikalen Abstand zwischen der Geraden und der Parabel."}

Im Laufe der Zeit oszillieren $K$ und $U$ mit Periode $\dfrac{T}{2}$, die Hälfte der Periode der Bewegung, und über einen Zeitraum haben sie den gleichen Mittelwert $\dfrac{E}{2}$, wie das Diagramm zeigt.

::grafico{f="4*cos(pi*x/2)^2;4*sin(pi*x/2)^2;4" xmin=-0.4 xmax=8.6 ymin=-0.6 ymax=5 nomi="t,E" titolo="Für $T = 4$ sind die potenzielle Energie $U(t)$ (farbig), die kinetische Energie $K(t)$ (gestrichelt) und ihre konstante Summe $E$ (rot) dargestellt."}

:::dimostrazione
Durch das Theorem auf Geschwindigkeit und Beschleunigung in harmonischer Bewegung $v = -A\omega\sin(\omega t + \varphi)$, so
$$
K = \frac{1}{2}mA^2\omega^2\sin^2(\omega t + \varphi) = \frac{1}{2}kA^2\sin^2(\omega t + \varphi) ,
$$
Wo $m\omega^2 = k$ angewendet wurde. $x(t)$ in $U = \dfrac{1}{2}kx^2$ zu ersetzen, gibt die zweite Formel, und addieren, seit $\sin^2\alpha + \cos^2\alpha = 1$, erhalten wir $E = \dfrac{1}{2}kA^2$. Das Ergebnis ist ein Fall von der **Konservation mechanischer Energie**, da die einzige Kraft, die wirkt, ist die elastische Kraft, die konservativ ist, während das Gewicht und die Normalkraft senkrecht zur Verschiebung sind; siehe das Thema Arbeit und Energie.
:::
::::

::::teorema{#piccole-oscillazioni titolo="Kleine Schwankungen um ein Minimum an potentieller Energie"}
Ein Massenmaterialpunkt $m$ bewegt sich entlang der Achse $x$, die einer konservativen Kraft mit potentieller Energie $U(x)$ unterliegt, die zweimal kontinuierlich abgeleitet werden kann. Wenn $x_e$ einen Mindestpunkt von $U$ mit $U''(x_e) > 0$ ist, ist die Bewegung bei kleinen Verschiebungen von $x_e$ ungefähr harmonisch mit
$$
\omega = \sqrt{\frac{U''(x_e)}{m}} .
$$
Der Satz erweitert den Massenfederoszillator auf jede Position des stabilen Gleichgewichts, und die Zahl $U''(x_e)$ spielt die Rolle der Federkonstante. Für eine Masse von $2{,}0\,\mathrm{kg}$ mit potentieller Energie $U(x) = x^4 - 2x^2$ ($x$ in Metern, $U$ in Joule) sind die Minima bei $x_e = \pm 1\,\mathrm{m}$, wo $U''(x_e) = 12 - 4 = 8\,\mathrm{N/m}$, also $\omega = 2{,}0\,\mathrm{rad/s}$.

:::dimostrazione
Da $x_e$ ein innerer Mindestpunkt ist, $U'(x_e) = 0$; daher ist die Kraft $F(x) = -U'(x)$ bei $x_e$ gleich Null, was eine Gleichgewichtsposition ist. Die erste Ordnung Taylor Formel für die Funktion $U'$ um $x_e$ (siehe das Thema Ableitungen in Mathematische Analyse 1) gibt
$$
\begin{aligned}
F(x) &= -U'(x_e) - U''(x_e)\,(x - x_e) + o(x - x_e) \\[6pt]
&= -U''(x_e)\,(x - x_e) + o(x - x_e) .
\end{aligned}
$$
Bei kleinen Verschiebungen wird der Rest vernachlässigt. Mit der Variable $s = x - x_e$ wird Newtons zweites Gesetz $m\ddot{s} = -U''(x_e)\,s$, das ist die **Gleichung der harmonischen Bewegung** mit $\omega^2 = \dfrac{U''(x_e)}{m}$. Für mögliche Energiekurven siehe das Thema Arbeit und Energie.
:::
::::

## Mathematisches Pendel

:::definizione{#pendolo-semplice titolo="Mathematisches Pendel"}
Das **einfache Pendel** ist ein Punktteilchen der Masse $m$, das an einer unausbringlichen Schnur, der vernachlässigbaren Masse und der Länge $\ell$ hängt, dessen anderes Ende an einem Punkt $O$ befestigt ist; das Teilchen bewegt sich in einer vertikalen Ebene und der Luftwiderstand ist vernachlässigbar. Die Position wird durch den Winkel $\theta$ beschrieben, der die Saite mit der vertikalen bis $O$ in einer festen Richtung bildet. Das Teilchen bewegt sich entlang eines Bogens eines Radius von $\ell$, und seine Bogenlängenkoordinate, gemessen vom niedrigsten Punkt, beträgt $s = \ell\theta$ mit $\theta$ in Radianten. Das Modell beschreibt einen kleinen, schweren Körper, der an einer leichten Schnur hängt, wie z.B. eine Metallkugel, die an einem dünnen Faden hängt. Für das Pendel wird die Periode mit $T_0$ bezeichnet, weil der Buchstabe $T$ die Stärke der Spannung in der Schnur bezeichnet.
:::

::::teorema{#periodo-del-pendolo titolo="Pendelzeit für kleine Schwingungen"}
Für ein einfaches Pendel der Länge $\ell$ erfüllt der Winkel die Gleichung
$$
\ddot{\theta} = -\frac{g}{\ell}\sin\theta .
$$
Bei kleinen Schwingungen, d.h. bei Winkelamplituden, so dass $\sin\theta \approx \theta$, die Bewegung mit
$$
\omega = \sqrt{\frac{g}{\ell}},
\qquad
T_0 = 2\pi\sqrt{\frac{\ell}{g}} .
$$
Die Zeit *nicht* hängt von der Masse ab und im Rahmen der kleinen Schwingungen auch nicht von der Breite. Die Formel dient sowohl zur Berechnung der Periode als auch, durch Messung $T_0$ und $\ell$, zur Erlangung der Gravitationsbeschleunigung $g = \dfrac{4\pi^2 \ell}{T_0^2}$. Ein $1{,}00\,\mathrm{m}$ langes Pendel hat $T_0 = 2{,}01\,\mathrm{s}$.

::grafico{assi=0 curve="3.5*sin(t),-3.5*cos(t),-0.6,0.6" linee="-1,0 1.2,0;0,0 1.75,-3.031" segmenti="0,0,0,-3.9" vettori="1.75,-3.031,0.75,-1.299,T;1.75,-3.031,1.75,-5.431,mg;1.75,-3.031,0.711,-3.631;1.75,-3.031,2.789,-4.831,mg cosθ" punti="0,0,pieno,O;1.75,-3.031,pieno" etichette="0.12,-1.5,θ;-0.15,-3.95,mg sinθ" xmin=-1.6 xmax=4 ymin=-5.9 ymax=0.6 uguale=1 titolo="Kräfte am Pendel: Spannung $\vec{T}$ entlang des Drahtes und des Gewichts $m\vec{g}$, die in $mg\cos\theta$ entlang des Fadens und $mg\sin\theta$ entlang der Tangente an der Flugbahn in Richtung der Gleichgewicht Position zerfällt"}

:::dimostrazione
Die Kräfte, die auf das Teilchen wirken, sind das Gewicht $m\vec{g}$ und die Spannung der Saite $\vec{T}$. Die Spannung ist entlang der Schnur gerichtet, so dass sie senkrecht zum Pfad ist und keine tangentiale Komponente hat. Der Bestandteil des Gewichts entlang der Tangente, in der Richtung, in die $\theta$ steigt, ist $-mg\sin\theta$. Die tangentiale Beschleunigung einer Bewegung entlang eines Radius von $\ell$ ist $\ddot{s} = \ell\ddot{\theta}$, daher Newtons zweites Gesetz entlang der Tangente gibt
$$
m\ell\ddot{\theta} = -mg\sin\theta,
\qquad\text{also}\qquad
\ddot{\theta} = -\frac{g}{\ell}\sin\theta .
$$
Die Masse löscht, weil sie sowohl im Gewicht als auch im Produkt der Masse und Beschleunigung erscheint. Für kleine Winkel $\sin\theta$ wird durch $\theta$ ersetzt, da $\sin\theta = \theta + o(\theta)$ als $\theta \to 0$, und wir erhalten $\ddot{\theta} = -\dfrac{g}{\ell}\,\theta$. Durch die **Gleichung der harmonischen Bewegung** schwingt der Winkel mit $\omega = \sqrt{\dfrac{g}{\ell}}$, also $T_0 = 2\pi\sqrt{\dfrac{\ell}{g}}$.
:::
::::

:::osservazione{#approssimazione-piccoli-angoli titolo="Gültigkeit der Annäherung"}
Die Näherung $\sin\theta \approx \theta$ erfordert den Winkel in Radianten. A $10^\circ$, das heißt $0{,}1745\,\mathrm{rad}$, ist $\sin\theta = 0{,}1736$, mit einer relativen Abweichung von $0{,}5\%$; daher ist die Formel der Periode für Breiten bis zu zehn Grad genau. Bei größeren Amplituden bleibt die Bewegung periodisch, ist aber nicht mehr harmonisch, und die Periode erhöht sich mit der Amplitude $\theta_0$; der erste Korrekturbegriff gibt
$$
T_0 \approx 2\pi\sqrt{\frac{\ell}{g}}\left(1 + \frac{\theta_0^2}{16}\right) .
$$
:::

:::osservazione{#tensione-del-filo titolo="Fadenspannung"}
Entlang der Schnur ist die Komponente des Gewichts $mg\cos\theta$, nach außen zeigend, und die Beschleunigung ist die Zentripetalbeschleunigung $\dfrac{v^2}{\ell}$, die in Richtung $O$ zeigt. Newtons zweites Gesetz entlang der Schnur gibt
$$
T - mg\cos\theta = m\,\frac{v^2}{\ell},
\qquad\text{also}\qquad
T = mg\cos\theta + m\,\frac{v^2}{\ell} .
$$
Die Spannung ist am niedrigsten Punkt, wo $\cos\theta = 1$ und die Geschwindigkeit am größten und am kleinsten an den Extremen, wo $v = 0$ ist. Bei einem Pendel, das bei der Ruhe im Winkel $\theta_0$ beginnt, ergibt die Einsparung mechanischer Energie die Geschwindigkeit am niedrigsten Punkt, $v^2 = 2g\ell\,(1 - \cos\theta_0)$. Für die Zentripetalkraft siehe das Thema über Newtons Gesetze.
:::

:::osservazione{#pendolo-in-un-sistema-accelerato titolo="Pendel in einem beschleunigten System"}
In einem Aufzug, der mit konstanter Beschleunigung $a$ nach oben bewegt, wird das Teilchen im Aufzugsrahmen auch durch die fiktive Kraft $-m\vec{a}$ nach unten eingegriffen, was das Gewicht erhöht. Das Pendel verhält sich also wie in einem Gravitationsfeld der Stärke $g + a$, und die Zeit für kleine Schwingungen wird
$$
T_0 = 2\pi\sqrt{\frac{\ell}{g + a}} ,
$$
kürzer als mit dem Aufzug in Ruhe. Wenn der Aufzug Beschleunigung $a < g$ nach unten zeigt, wird $g + a$ durch $g - a$ ersetzt. Für fiktive Kräfte siehe das Thema über Newtons Gesetze.
:::

## Physikalisches Pendel und Drehpendel

:::richiamo{titolo="Zweite Kardinal- und Theoretikgleichung von Steiner"}
Für einen starren, um eine feste Achse drehenden Körper haben wir $I\ddot{\theta} = M$, wobei $I$ das Trägheitsmoment um die Achse ist und $M$ das Drehmoment der äußeren Kräfte um die Achse. Das Trägheitsmoment um eine Achse im Abstand $d$ vom Massenschwerpunkt beträgt $I = I_{\mathrm{cm}} + md^2$, wobei $I_{\mathrm{cm}}$ das Moment um die parallele Achse durch das Massenschwerpunkt ist. Siehe das Thema über starre Körperdynamik.
:::

::::teorema{#pendolo-fisico titolo="Physikalisches Pendel"}
Ein **körperlicher Pendel** ist ein starrer Körper mit einer Masse von $m$, der frei ist, sich  Reibungslos um eine feste horizontale Achse zu drehen, die nicht durch ihre Mitte der Masse $G$ verläuft. $I$ sei das Trägheitsmoment um die Achse und $d$ der Abstand von $G$ zur Achse. Bei kleinen Schwingungen ist die Bewegung harmonisch mit
$$
\omega = \sqrt{\frac{mgd}{I}},
\qquad
T = 2\pi\sqrt{\frac{I}{mgd}} .
$$
Das physische Pendel oszilliert mit der gleichen Zeit wie ein einfaches Pendel der Länge $\ell_r = \dfrac{I}{md}$, die **gleichwertige Länge** genannt. Für ein einfaches Pendel der Länge $\ell$ haben wir $I = m\ell^2$ und $d = \ell$, und die Formel gibt die Periode $2\pi\sqrt{\dfrac{\ell}{g}}$ des einfachen Pendels zurück. Für einen gleichmäßigen Stab der Länge $L$, der von einem Ende aufgehängt wird, haben wir $I = \dfrac{1}{3}mL^2$ und $d = \dfrac{L}{2}$, also $T = 2\pi\sqrt{\dfrac{2L}{3g}}$; mit $L = 1{,}00\,\mathrm{m}$ erhalten wir $T = 1{,}64\,\mathrm{s}$, verglichen mit dem $2{,}01\,\mathrm{s}$ des einfachen Pendels der gleichen Länge.

:::dimostrazione
$\theta$ sei der Winkel zwischen der Vertikalen durch die Achse und dem Segment, das die Achse zu $G$ verbindet. Die äußeren Kräfte sind das Gewicht, das bei $G$ aufgetragen wird, und die von der Achse ausgeübte Kraft, die ein Nulldrehmoment hat, weil sie auf die Achse aufgetragen wird. Das Gewicht hat Hebelarm $d\sin\theta$ und neigt dazu, den Körper wieder in die Position $\theta = 0$ zu bringen, so dass sein Drehmoment $M = -mgd\sin\theta$ ist. Die **winkelige Impulsbilanz** ergibt
$$
I\ddot{\theta} = -mgd\sin\theta .
$$
Bei kleinen Schwingungen $\sin\theta \approx \theta$, also $\ddot{\theta} = -\dfrac{mgd}{I}\,\theta$, ist dies die Gleichung der harmonischen Bewegung mit $\omega^2 = \dfrac{mgd}{I}$.
:::
::::

:::osservazione{#pendolo-di-torsione titolo="Drehpendel"}
Ein starrer Körper, der an einem vertikalen Faden hängt und frei ist, um die Achse des Fadens zu drehen, unterliegt einem Moment des Rückrufs proportional zum Drehwinkel, $M = -\kappa\theta$, wobei $\kappa$ die Drehungskonstante des Fadens ist, in $\mathrm{N\cdot m/rad}$. Die Drehimpuls-Balance gibt $I\ddot{\theta} = -\kappa\,\theta$, so dass die Bewegung harmonisch mit
$$
T = 2\pi\sqrt{\frac{I}{\kappa}} .
$$
Hier wird die Annäherung $\sin\theta \approx \theta$ nicht benötigt, und die Formel hält so lange, wie das Drehmoment proportional zum Winkel bleibt. Die Messung der Periode mit einem Körper des bekannten Trägheitsmoments ergibt $\kappa$; mit demselben Draht werden dann unbekannte Trägheitsmomente gemessen.
:::

## Gedämpfte Schwingungen

:::definizione{#oscillatore-smorzato titolo="Gedämpfter Oszillator"}
Bewegt sich ein Federpendel mit geringer Geschwindigkeit in einem Fluid, so wirkt zusätzlich eine viskose Reibungskraft $\vec{F}_v = -b\,\vec{v}$ entgegen der Bewegungsrichtung. Dabei ist $b > 0$ der Dämpfungskoeffizient in $\mathrm{kg/s}$. Aus dem zweiten Newtonschen Gesetz folgt in $x$-Richtung die Bewegungsgleichung des **gedämpften Oszillators**:
$$
m\ddot{x} + b\dot{x} + kx = 0,
\qquad\text{also}\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0,
$$
$\omega_0 = \sqrt{\dfrac{k}{m}}$ ist die **natürliche Kreisfrequenz**, die das System ohne Dämpfung hätte, und $\gamma = \dfrac{b}{2m}$ ist die Dämpfungskonstante, in $\mathrm{s^{-1}}$. Der Faktor $2$ vor $\gamma$ vereinfacht die Wurzeln der charakteristischen Gleichung. Für $m = 0{,}50\,\mathrm{kg}$, $k = 50\,\mathrm{N/m}$ und $b = 1{,}0\,\mathrm{kg/s}$ haben wir $\omega_0 = 10\,\mathrm{rad/s}$ und $\gamma = 1{,}0\,\mathrm{s^{-1}}$.
:::

::::teorema{#regimi-di-smorzamento titolo="Systeme des abgefederten Oszillators"}
Die Lösungen von $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$ hängen vom Vergleich zwischen $\gamma$ und $\omega_0$ ab:

- Untermauerung, $\gamma < \omega_0$: $x(t) = A_0\,e^{-\gamma t}\cos(\omega_s t + \varphi)$, mit $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$;
- kritische Dämpfung, $\gamma = \omega_0$: $x(t) = (C_1 + C_2 t)\,e^{-\gamma t}$;
- Überdämpfend, $\gamma > \omega_0$: $x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}$, mit $r_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$ beiden negativen.

Im ersten Fall oszilliert der Körper mit Kreisfrequenz $\omega_s$, kleiner als $\omega_0$ und mit einer Amplitude $A_0 e^{-\gamma t}$, die exponentiell abnimmt; in jedem Intervall der Dauer $\dfrac{1}{\gamma}$ wird die Amplitude um den Faktor $e$ reduziert. In den beiden anderen Fällen kehrt der Körper ins Gleichgewicht zurück **ohne zu oszillieren**, und unter diesen Bewegungen ist die schnellste Rückkehr die mit kritischer Dämpfung.

::grafico{f="exp(-0.25*x)*cos(2*x);exp(-0.25*x);-exp(-0.25*x)" xmin=-0.4 xmax=14 ymin=-1.2 ymax=1.2 nomi="t,x" titolo="Bei schwacher Dämpfung schwingt $x(t) = e^{-\gamma t}\cos(\omega_s t)$ zwischen den Einhüllenden $\pm e^{-\gamma t}$ (gestrichelt und rot). Die Amplitude sinkt um den Faktor $e$ in jedem Zeitintervall der Länge $\dfrac{1}{\gamma}$."}

::grafico{f="exp(-0.5*x)*(cos(1.9365*x)+0.2582*sin(1.9365*x));(1+2*x)*exp(-2*x);1.0774*exp(-0.5359*x)-0.0774*exp(-7.4641*x)" xmin=-0.3 xmax=8 ymin=-0.8 ymax=1.3 nomi="t,x" titolo="Mit $\omega_0 = 2$, beginnend mit Festhaltestellen in $x = 1$: schwache Dämpfung mit $\gamma = \dfrac{1}{2}$ (Farbe), kritisch mit $\gamma = 2$ (gehandelt), stark mit $\gamma = 4$ (rot)"}

:::dimostrazione
Die charakteristische Gleichung $r^2 + 2\gamma r + \omega_0^2 = 0$ hat die Wurzeln $r = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Wenn $\gamma > \omega_0$ die Wurzeln real und deutlich sind und, seit $\sqrt{\gamma^2 - \omega_0^2} < \gamma$, sind sie beide negativ. Wenn $\gamma = \omega_0$ die doppelte Wurzel $-\gamma$ ist. Wenn $\gamma < \omega_0$ Wurzeln $-\gamma \pm i\omega_s$ sind, dann ist das allgemeine Integral $e^{-\gamma t}\bigl(C_1\cos(\omega_s t) + C_2\sin(\omega_s t)\bigr)$, das $A_0 e^{-\gamma t}\cos(\omega_s t + \varphi)$ mit dem gleichen Schritt wie der Beweis der **Gleichung der harmonischen Bewegung** geschrieben wird.
:::
::::

:::osservazione{#energia-oscillatore-smorzato titolo="Energieabsorbiert und Qualitätsfaktor"}
$E = \dfrac{1}{2}mv^2 + \dfrac{1}{2}kx^2$ unterscheiden und mit der Bewegungsgleichung erhalten wir $\dfrac{dE}{dt} = v\,(m\ddot{x} + kx) = -b\,v^2 \leq 0$, so dass die mechanische Energie aufgrund der Arbeit der zähflüssigen Kraft abnimmt. Bei unterdämpfendem und $\gamma$ viel kleiner als $\omega_0$ ist die Energie die eines harmonischen Oszillators mit Amplitude $A_0 e^{-\gamma t}$, d.h.,
$$
E(t) \approx \frac{1}{2}kA_0^2\,e^{-2\gamma t} ,
$$
und es sinkt mit konstanten $2\gamma$, zweimal so viel wie die Amplitude. Der **Qualitätsfaktor** $Q = \dfrac{\omega_0}{2\gamma}$ misst, wie schwach die Dämpfung ist; es ist die Anzahl der Radiante, durch die die Phase voranschreitet, während die Energie um den Faktor $e$ reduziert wird. Wenn die Breite von $A_1$ zu $A_2$ in einem Bereich $\Delta t$, dann
$$
\gamma = \frac{1}{\Delta t}\ln\frac{A_1}{A_2} ,
$$
und so wird $\gamma$ aus aufgezeichneten Schwingungen gemessen.
:::

## Erzwungene Schwingungen und Resonanz

:::definizione{#oscillatore-forzato titolo="Erzwungener Oszillator"}
Ein dämpfender Oszillator, der auch einer sinusförmigen äußeren Kraft unterworfen ist $F(t) = F_0\cos(\Omega t)$ ist ein **erzwungener Oszillator**; Puls $\Omega$ Der Kraftgeber ist im Allgemeinen anders als der eigene Puls $\omega_0$. Die Gleichung der Bewegung ist
$$
m\ddot{x} + b\dot{x} + kx = F_0\cos(\Omega t),
\qquad\text{also}\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\Omega t) .
$$
Es ist eine nichthomogene lineare Gleichung, so dass seine allgemeine Lösung die Summe der allgemeinen Lösung der zugehörigen homogenen Gleichung ist, die die gedämpfte Bewegung beschreibt, und einer bestimmten Lösung.
:::

:::teorema{#regime-stazionario titolo="Stationärer Zustand"}
Für $\gamma > 0$ fällt jede Lösung der Gleichung des angetriebenen Oszillators nach einem transienten, mit der Bewegung zusammen
$$
x(t) = A(\Omega)\cos(\Omega t - \delta),
\qquad
A(\Omega) = \frac{F_0}{m\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}},
$$
wenn die Phase Verzögerung $\delta \in (0, \pi)$ erfüllt $\tan\delta = \dfrac{2\gamma\Omega}{\omega_0^2 - \Omega^2}$. Der Körper schwingt bei der Kreisfrequenz der Antriebskraft, mit einer Amplitude, die von $\Omega$ abhängt und hinter der Kraft zurückbleibt. Das Transiente ist die Lösung der homogenen Gleichung, die exponentiell zu Null neigt (wie $e^{-\gamma t}$ im Falle von Unterbeschädigung); daher hängt der **steady Zustand** nicht von den Ausgangsbedingungen ab. Die besondere Lösung findet sich bei der Methode der unbestimmten Koeffizienten, in der Form $a\cos(\Omega t) + c\sin(\Omega t)$ (siehe das Thema über Differentialgleichungen in Mathematical Analysis 1). Als $\Omega \to 0$ neigt die Amplitude zu $\dfrac{F_0}{m\omega_0^2} = \dfrac{F_0}{k}$, der statischen Ausdehnung, die durch die Kraft $F_0$ erzeugt wird, und als $\Omega \to +\infty$ neigt sie zu $0$. Wenn die Dämpfung vernachlässigbar ist, setzen wir $\gamma = 0$, und für $\Omega \neq \omega_0$ hat die spezielle Lösung eine Amplitude $\dfrac{F_0}{m\,|\omega_0^2 - \Omega^2|}$.
:::

::::teorema{#risonanza titolo="Resonanz"}
Wenn $\gamma < \dfrac{\omega_0}{\sqrt{2}}$, die Amplitude des Steady States ist maximal für
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2},
\qquad
A_{\max} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} .
$$
Das Phänomen wird **Resonanz** genannt. Bei kleiner Dämpfung liegt $\Omega_r$ sehr nahe bei $\omega_0$ und $A_{\max} \approx \dfrac{F_0}{2m\gamma\omega_0} = Q\,\dfrac{F_0}{k}$, so dass bei Resonanz die Antriebskraft eine Amplitude von etwa $Q$ mal größer als die statische Verschiebung erzeugt. Mit $\gamma$ verringert sich der Peak wird immer höher und schmaler. Wenn $\gamma \geq \dfrac{\omega_0}{\sqrt{2}}$ die Amplitude mit $\Omega$ steigt und es keinen Peak gibt.

::grafico{f="16/sqrt((16-x^2)^2+0.64*x^2);16/sqrt((16-x^2)^2+4*x^2);16/sqrt((16-x^2)^2+16*x^2)" asintoti="x=4" xmin=-0.3 xmax=8 ymin=-0.4 ymax=5.8 nomi="Ω,A" titolo="Amplitude $A(\Omega)$ für $\omega_0 = 4$ und $\dfrac{F_0}{k} = 1$ bei $\gamma = 0{,}4$ (farbig), $\gamma = 1$ (gestrichelt) und $\gamma = 2$ (rot). Das Maximum nähert sich $\omega_0$ und wird höher, wenn $\gamma$ abnimmt."}

:::dimostrazione
Die Amplitude ist maximal, wenn der Radicand im Nenner minimal ist. $u = \Omega^2 \geq 0$ Ort, es wurde $h(u) = (\omega_0^2 - u)^2 + 4\gamma^2 u$, die abgeleitet $h'(u) = 2u - 2\omega_0^2 + 4\gamma^2$. Die Ableitung nimmt zu und verschwindet bei $u = \omega_0^2 - 2\gamma^2$, also dem Mindestpunkt von $h$; der Punkt ist zulässig, das heißt positiv, wenn und nur wenn $\gamma^2 < \dfrac{\omega_0^2}{2}$. Ersatz,
$$
h(\omega_0^2 - 2\gamma^2) = 4\gamma^4 + 4\gamma^2(\omega_0^2 - 2\gamma^2) = 4\gamma^2(\omega_0^2 - \gamma^2) ,
$$
die Formel für $A_{\max}$ gibt. Wenn stattdessen $\gamma^2 \geq \dfrac{\omega_0^2}{2}$, wir haben $h'(u) > 0$ für jeden $u > 0$, so $h$ steigt und die Amplitude sinkt.
:::
::::

:::osservazione{#risonanza-senza-smorzamento titolo="Resonanz- und Dämpfungs- reaktion"}
Wenn $\gamma = 0$ und die Antriebskraft genau die natürliche Kreisfrequenz, $\Omega = \omega_0$, hat die Gleichung $\ddot{x} + \omega_0^2 x = \dfrac{F_0}{m}\cos(\omega_0 t)$ die besondere Lösung
$$
x_p(t) = \frac{F_0}{2m\omega_0}\,t\sin(\omega_0 t) ,
$$
die mit der Resonanzregel der Methode der unbestimmten Koeffizienten gewonnen wird. Die Amplitude wächst *linear* in der Zeit, weil die treibende Kraft Energie in jedem Zyklus auf das System überträgt und keine Kraft sie ableitet. In realen Systemen begrenzt eine kleine Dämpfung das Wachstum auf den Wert $A_{\max}$ des Theorems auf Resonanz.
:::
