---
titolo: "Kinematik des Massenpunkts und Relativbewegungen"
sommario: "Bahn, Geschwindigkeit und Beschleunigung eines Massenpunkts, Zerlegung der Beschleunigung in Tangential- und Normalkomponente und Umrechnung von Geschwindigkeit und Beschleunigung zwischen festen und bewegten Bezugssystemen."
---

## Bewegung, Bahnkurve und Ort-Zeit-Gesetz

:::definizione{#moto-di-un-punto titolo="Punktbewegung, Bahnkurve und Bewegungsgleichungen"}
Wir wählen das Bezugssystem $(O; x, y, z)$ mit den zeitlich konstanten Einheitsvektoren $\hat{\imath}$, $\hat{\jmath}$ und $\hat{k}$. Die **Bewegung** eines Massenpunkts $P$ in einem Zeitintervall $I$ ist die Abbildung, die jedem Zeitpunkt $t \in I$ die Position von $P$ zuordnet. Den Ortsvektor schreiben wir als Differenz zwischen dem Punkt und dem Ursprung:
$$
P - O = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} + z(t)\,\hat{k} ,
$$
mit $x$, $y$, $z$ doppelt differenzierbar in $I$. Die drei Funktionen sind die **Bewegungsgleichungen**, und die Einstellung der Positionen, die $P$ besetzt ist, ist die **Trajektorie**.

Die Bewegungsgleichungen enthalten zwei verschiedene Informationen: Die Bahnkurve sagt, durch welche Punkte des Raumes $P$ geht, während das Gesetz, durch das die Koordinaten von der Zeit abhängig sind, sagt, zu welchem Zeitpunkt $P$ durch jeden von ihnen hindurchgeht. Ein Punkt, der den gleichen Umfang mit konstanter Geschwindigkeit und einen Punkt beschreibt, der sie verlangsamt, haben die gleiche Bahnkurve und zwei verschiedene Moti.
:::

:::richiamo{titolo="Länge einer regulären Kurve"}
Sowohl $\gamma : [a, b] \to \mathbb{R}^3$ Klasse $C^1$ mit $\gamma'(\tau) \neq \vec{0}$ pro $\tau \in [a, b]$. Dann ist die Länge von $\gamma$ gleich
$$
L = \int_a^b \big| \gamma'(\tau) \big|\,d\tau .
$$
Siehe das Thema Kurven und Linienintegrale in der Analyse 2.
:::

:::definizione{#ascissa-curvilinea titolo="Bogenlängenparameter und Ort-Zeit-Gesetz"}
Angenommen, die Bahnkurve ist eine regelmäßige Kurve und wählen Sie darauf eine Richtung der Reise und einen Punkt $P_0$ als Ursprung der Bogen. Die **Assisse curvine** $s$ eines Bahnkurvepunkts ist die Länge des Bogens von $P_0$ bis zu diesem Punkt, die mit dem positiven Zeichen in der gewählten Richtung genommen wird und in der entgegengesetzten Richtung negativ. Während der Bewegung wird die Bogenlängenkoordinate zu einer Funktion der Zeit $s(t)$, das **Zeitgesetz** genannt wird, und die Position wird durch das Komponieren der Kurve mit dem Zeitgesetz erreicht.

Die Ableitung $\dot{s}$ ist die **skalare Geschwindigkeit** des Teilchens, und sie ist positiv, wenn $P$ in die gewählte Richtung entlang der Bahn und negativ, wenn sie zurückgeht, vorrückt. Für ein Teilchen, das einen Radius von $R$ entlang bewegt, mit $\vartheta$ dem gegen den Uhrzeigersinn gemessenen Zentralwinkel, entspricht der Bogen $s = R\,\vartheta$, also $\dot{s} = R\,\dot{\vartheta}$.
:::

:::definizione{#velocita-e-accelerazione titolo="Geschwindigkeit und Beschleunigung"}
Die **Velocity** und die **Beschleunigung** von $P$ im Rahmen $(O; x, y, z)$ sind die ersten und zweiten Ableitungen des Positionsvektors:
$$
\vec{v}_P = \frac{d}{dt}(P - O) = \dot{x}\,\hat{\imath} + \dot{y}\,\hat{\jmath} + \dot{z}\,\hat{k} ,
\qquad
\vec{a}_P = \frac{d\vec{v}_P}{dt} = \ddot{x}\,\hat{\imath} + \ddot{y}\,\hat{\jmath} + \ddot{z}\,\hat{k} .
$$
Die Einheitsvektoren des Rahmens sind konstant, daher wird die Ableitung des Positionsvektors durch Differenzierung der einzelnen Komponenten berechnet. Die Geschwindigkeit wird in $\mathrm{m/s}$ und die Beschleunigung in $\mathrm{m/s^2}$ gemessen.

Die beiden Größen werden in der Mechanik verwendet, die folgt: das Momentum und die kinetische Energie sind mit $\vec{v}_P$ geschrieben, Newtons Gleichungen und die Grundgleichungen mit $\vec{a}_P$. Für die ebene Bewegung mit $x = \ell\,\omega t$ und $y = \dfrac{1}{2}\,\ell\,\omega^2 t^2$ erhält man $\vec{v}_P = \ell\omega\,\hat{\imath} + \ell\omega^2 t\,\hat{\jmath}$ und $\vec{a}_P = \ell\omega^2\,\hat{\jmath}$, daher ist die Beschleunigung konstant; die Entfernung der Zeit zwischen den beiden Gleichungen, die Bahn stellt sich als die Parabel $y = \dfrac{x^2}{2\ell}$.

::grafico{curve="0.7*t,0.9+sin(0.9*t),0,4.5" vettori="0.7,1.68,1.56,2.37,vₚ;0,0,0.7,1.68,P − O" punti="0.7,1.68,pieno,P;2.24,1.16,pieno,Q" etichette="1.9,1.3,s" uguale=1 xmin=-0.4 xmax=3.6 ymin=-0.4 ymax=2.9 legenda=0 titolo="Der Vektor $P - O$ bestimmt den Ort. Die Geschwindigkeit $\vec{v}_P$ verläuft tangential zur Bahn und $s$ ist der von $P$ nach $Q$ zurückgelegte Bogen"}
:::

## Begleitendes Dreibein und Beschleunigungskomponenten

Die kartesischen Komponenten der Geschwindigkeit und der Beschleunigung hängen vom gewählten Rahmen ab. Entlang der Bahnkurve gibt es stattdessen eine Triade von Einheitsvektoren, die nur von der Kurve abhängt, und in Bezug darauf teilt sich die Beschleunigung in zwei Terme mit unterschiedlichen Bedeutungen auf.

:::definizione{#terna-intrinseca titolo="Einheitsvektoren der Tangente, Normalen und Binormalen"}
Lassen Sie die Bahnbahn eine regelmäßige Kurve parametrisiert durch die Bogenlänge Koordinaten $s$. Der **unit Tangent Vektor** ist
$$
\hat{t} = \frac{d}{ds}(P - O) ,
$$
und hat die Größe eins, weil die Ableitung in Bezug auf die Bogenlängenkoordinate einer Kurve parametrisiert durch Bogenlänge ein Einheitsvektor ist. Da $\hat{t} \cdot \hat{t} = 1$, die Unterscheidung in Bezug auf $s$ erhält man $\hat{t} \cdot \dfrac{d\hat{t}}{ds} = 0$, daher $\dfrac{d\hat{t}}{ds}$ ist orthogonal bis $\hat{t}$. An den Punkten, an denen dieser Vektor nicht Null ist, setzt man
$$
\frac{d\hat{t}}{ds} = \frac{1}{\rho}\,\hat{n} ,
$$
$\hat{n}$ ist der Normalvektor **der Einheit**der Größe eins und $\rho > 0$ der**radius der Krümmung**der Bahn an dem betrachteten Punkt; sein Gegenwert $\dfrac{1}{\rho}$ ist die**curvatur**. Die **zweinormaler Vers** ist $\hat{b} = \hat{t} \wedge \hat{n}$, und die sterne $(\hat{t}, \hat{n}, \hat{b})$ ist die **begleitendes Dreibein**.

Der Krümmungsradius misst, wie stark die Bahnkurve von einer geraden Linie abweicht. Der Normalvektor zeigt auf die konkave Seite der Kurve, und der Kreis mit Zentrum $C = P + \rho\,\hat{n}$ und Radius $\rho$, genannt Oskulierkreis, ist der Kreis, der am besten die Bahnkurve nahe $P$ annähert. Für eine Gerade $\hat{t}$ ist konstant, also $\dfrac{d\hat{t}}{ds} = \vec{0}$ und die Krümmung ist Null; für einen Kreis von Radius $R$ entspricht der Krümmungsradius an jedem Punkt $R$.

::grafico{curve="t,0.8*t*t,-1.5,1.5;-0.32+1.31*cos(t),1.23+1.31*sin(t),0,6.29" vettori="0.5,0.2,1.2,0.76;0.5,0.2,0.16,0.63" segmenti="0.5,0.2,-0.32,1.23" punti="0.5,0.2,pieno,P;-0.32,1.23,pieno,C" etichette="1.16,0.5,t;0.05,0.52,n;-0.62,0.92,ρ" uguale=1 xmin=-1.9 xmax=1.9 ymin=-0.35 ymax=2.75 legenda=0 titolo="Tangenteneinheitsvektor $\hat{t}$, Normaleneinheitsvektor $\hat{n}$ und Krümmungskreis mit Mittelpunkt $C$ und Radius $\rho$"}
:::

::::teorema{#componenti-intrinseche titolo="Tangential- und Normalkomponente der Beschleunigung"}
Die Bewegung von $P$ sei der Klasse $C^2$, mit $\vec{v}_P \neq \vec{0}$ und mit dem Radius der Krümmung $\rho$ an der Stelle, die zum Zeitpunkt besetzt ist. Dann gilt
$$
\vec{v}_P = \dot{s}\,\hat{t} ,
\qquad
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} .
$$
Die beiden Komponenten werden als **Tangentialbeschleunigung**$a_t = \ddot{s}$ und die**Normalbeschleunigung** oder Zentripetalbeschleunigung $a_n = \dfrac{\dot{s}^2}{\rho}$ bezeichnet; die Komponente entlang von $\hat{b}$ ist Null, daher gehört die Beschleunigung immer zur Ebene von $\hat{t}$ und $\hat{n}$.

Die Zersetzung trennt zwei Effekte: $a_t$ misst die Veränderung der Geschwindigkeitsgröße, $a_n$ misst die Änderung der Richtung. Da $a_n \ge 0$ zeigt die Beschleunigung immer auf die konkave Seite der Bahnkurve. In einer rektilinearen Bewegung hat man $\dfrac{1}{\rho} = 0$, also $\vec{a}_P = \ddot{s}\,\hat{t}$ und ist parallel zur Geschwindigkeit; in einer Bewegung mit $|\vec{v}_P|$ Konstanten hat man $\ddot{s} = 0$, also $\vec{a}_P = \dfrac{\dot{s}^2}{\rho}\,\hat{n}$ und ist orthogonal zur Geschwindigkeit.

::grafico{curve="t,0.35*t*t,-1,2.4" vettori="1,0.35,1.07,2.35;1,0.35,1.98,1.04;1,0.35,0.08,1.66" segmenti="1.98,1.04,1.07,2.35;0.08,1.66,1.07,2.35" punti="1,0.35,pieno,P" etichette="1.18,1.85,a;1.62,0.55,aₜ;0.08,1.28,aₙ" uguale=1 xmin=-1.3 xmax=2.7 ymin=-0.4 ymax=2.8 legenda=0 titolo="Die Beschleunigung zerfällt in $a_t\,\hat{t}$, das den Geschwindigkeitsbetrag ändert, und $a_n\,\hat{n}$, das die Richtung ändert"}

:::dimostrazione
Schreiben Sie die Position als Funktion der Bogenlängenkoordinate und der Bogenlängenkoordinate als Funktion der Zeit. Für die Ableitungsregel der zusammengesetzten Funktion
$$
\vec{v}_P = \frac{d}{dt}(P - O) = \frac{d}{ds}(P - O)\,\dot{s} = \dot{s}\,\hat{t} ,
$$
und das ist die erste Gleichheit. Unterschiedlich in Bezug auf die Zeit, die man erhält
$$
\vec{a}_P = \frac{d}{dt}\big( \dot{s}\,\hat{t} \big) = \ddot{s}\,\hat{t} + \dot{s}\,\frac{d\hat{t}}{dt} .
$$
Der Einheitstangenvektor hängt von der Zeit bis $s$ ab, also $\dfrac{d\hat{t}}{dt} = \dfrac{d\hat{t}}{ds}\,\dot{s}$ und durch die Definition des Einheitsnormalvektors $\dfrac{d\hat{t}}{ds} = \dfrac{1}{\rho}\,\hat{n}$. Die Ersetzung hat
$$
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} ,
$$
Das ist die zweite Gleichheit.
:::
::::

::::teorema{#formula-raggio-curvatura titolo="Krümmungsradius aus Geschwindigkeit und Beschleunigung"}
Lassen Sie die Bewegung von $P$ so sein, dass $\vec{v}_P \wedge \vec{a}_P \neq \vec{0}$ im Moment betrachtet. Dann gilt
$$
a_t = \frac{\vec{v}_P \cdot \vec{a}_P}{|\vec{v}_P|} ,
\qquad
a_n = \frac{|\vec{v}_P \wedge \vec{a}_P|}{|\vec{v}_P|} ,
\qquad
\rho = \frac{|\vec{v}_P|^3}{|\vec{v}_P \wedge \vec{a}_P|} .
$$
Die drei Formeln erlauben es, die intrinsischen Komponenten und den Krümmungsradius allein von den kartesischen Komponenten der Bewegung ausgehend zu berechnen, ohne zunächst die Bogenlängenkoordinate zu bestimmen. Für die ebene Bewegung mit $x = v_0 t$ und $y = -\dfrac{1}{2}\,g t^2$ hat man $\vec{v}_P \wedge \vec{a}_P = -v_0 g\,\hat{k}$ und $|\vec{v}_P| = \sqrt{v_0^2 + g^2t^2}$, daher
$$
\rho = \frac{\big( v_0^2 + g^2t^2 \big)^{\frac{3}{2}}}{v_0\,g} ,
$$
die im Moment $t = 0$ $\dfrac{v_0^2}{g}$ entspricht.

:::dimostrazione
Durch den Satz auf den intrinsischen Komponenten der Beschleunigung hat man $\vec{v}_P = \dot{s}\,\hat{t}$, also $|\vec{v}_P| = |\dot{s}|$. Das Skalarprodukt von Geschwindigkeit und Beschleunigung ist gleich
$$
\vec{v}_P \cdot \vec{a}_P = \dot{s}\,\hat{t} \cdot \left( \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} \right) = \dot{s}\,\ddot{s} ,
$$
seit $\hat{t} \cdot \hat{t} = 1$ und $\hat{t} \cdot \hat{n} = 0$; dividiert durch $|\vec{v}_P| = |\dot{s}|$ erhält man $\ddot{s}$ bis zum Zeichen $\dot{s}$, und mit der Richtung der Reise gewählt, so dass $\dot{s} > 0$ man die erste Formel hat. Das cross product entspricht
$$
\vec{v}_P \wedge \vec{a}_P = \dot{s}\,\hat{t} \wedge \left( \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} \right) = \frac{\dot{s}^3}{\rho}\,\hat{b} ,
$$
weil $\hat{t} \wedge \hat{t} = \vec{0}$ und $\hat{t} \wedge \hat{n} = \hat{b}$. Unter der Größenordnung erhält man $|\vec{v}_P \wedge \vec{a}_P| = \dfrac{|\dot{s}|^3}{\rho}$, von denen es die dritte Formel, dividieren durch $|\vec{v}_P|^3 = |\dot{s}|^3$ und die zweite, dividieren durch $|\vec{v}_P| = |\dot{s}|$.
:::
::::

:::attenzione
Ein Bewegung mit konstantem Geschwindigkeitsbetrag hat nichts zu beschleunigen, nur wenn die Bahnkurve gerade ist. In der gleichmäßigen Kreisbewegung des Radius $R$ und der Winkelgeschwindigkeit $\omega$ hat man $|\vec{v}_P| = R\,\omega$ Konstante, also $a_t = 0$; der Krümmungsradius gleich $R$, also
$$
|\vec{a}_P| = a_n = \frac{(R\omega)^2}{R} = R\,\omega^2 \neq 0 .
$$
Die Beschleunigung ist in Richtung Zentrum gerichtet und ändert die Richtung der Geschwindigkeit, ohne ihre Größe zu ändern.
:::

## Ebene Bewegungen in Polarkoordinaten

Wenn die Bahnkurve eben ist und das Problem eine Symmetrie in Bezug auf einen Punkt hat, wie in zentralen Bewegungen oder für Partikel, die auf eine rotierende Führung beschränkt sind, ist es bequem, Geschwindigkeit und Beschleunigung entlang der Richtung des Radius und entlang der orthogonalen Richtung zu lösen.

:::definizione{#coordinate-polari titolo="Polarkoordinaten, radialer und transversaler Einheitsvektor"}
Lassen Sie die Bewegung in der Ebene $Oxy$ enthalten sein und lassen $P \neq O$. $r = |P - O| > 0$ und $\vartheta$ den Winkel setzen, der $P - O$ mit der $x$ Achse bildet, gemessen gegen den Uhrzeigersinn, so dass $P - O = r\,\hat{u}_r$ mit
$$
\hat{u}_r = \cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath} ,
\qquad
\hat{u}_\vartheta = -\sin\vartheta\,\hat{\imath} + \cos\vartheta\,\hat{\jmath} .
$$
Der **Radial-Umkehrer**$\hat{u}_r$ hat die Richtung und die Vers $P - O$; der**Transversale Umkehrer** $\hat{u}_\vartheta$ wird durch Drehen von $\hat{u}_r$ um $\dfrac{\pi}{2}$ gegen den Uhrzeigersinn erreicht, so dass das Drehmoment $(\hat{u}_r, \hat{u}_\vartheta)$ orthonormal ist. Entlang der Bewegung hängt der Winkel von der Zeit ab, daher ändern die beiden Einheitsvektoren die Richtung und ihre Ableitungen gleich
$$
\dot{\hat{u}}_r = \dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\dot{\hat{u}}_\vartheta = -\,\dot{\vartheta}\,\hat{u}_r ,
$$
als eine Überprüfung, indem sie sich in Bezug auf die Zeit die beiden oben geschriebenen Ausdrücke differenzieren. Diese Ableitungen sind der Grund, warum die Formeln für Geschwindigkeit und Beschleunigung in Polarkoordinaten Terme enthalten, die nicht in kartesischen Koordinaten erscheinen.

::struttura{nodi="O,0,0;P,2.01,1.41" punti="0,0;2.01,1.41" linee="0,0 2.01,1.41;0.7,0.0 0.7,0.05 0.69,0.11 0.68,0.16 0.67,0.21 0.65,0.26 0.63,0.31 0.6,0.36 0.57,0.4" frecce="0,0,3.2,0,x;0,0,0,2.6,y;2.01,1.41,2.83,1.98,u_r;2.01,1.41,1.44,2.23,u_ϑ" etichette="1.0,0.85,r;0.82,0.14,ϑ" riferimento=0 titolo="Bei ebenen Polarkoordinaten zeigt der radiale Einheitsvektor $\hat{u}_r$ in Richtung $P - O$. Der transversale Einheitsvektor $\hat{u}_\vartheta$ ist um $\dfrac{\pi}{2}$ gegen den Uhrzeigersinn gedreht"}
:::

::::teorema{#velocita-accelerazione-polari titolo="Geschwindigkeit und Beschleunigung in Polarkoordinaten"}
Die Bewegung von $P$ sei eben, der Klasse $C^2$, mit $r(t) > 0$. Dann gilt
$$
\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\vec{a}_P = \big( \ddot{r} - r\,\dot{\vartheta}^2 \big)\,\hat{u}_r + \big( r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} \big)\,\hat{u}_\vartheta .
$$
Die Komponenten werden die Radialgeschwindigkeit $\dot{r}$ und die Quergeschwindigkeit $r\dot{\vartheta}$, die Radialbeschleunigung $\ddot{r} - r\dot{\vartheta}^2$ und die Querbeschleunigung $r\ddot{\vartheta} + 2\dot{r}\dot{\vartheta}$ genannt. Der Term $-r\dot{\vartheta}^2$ ist die Zentripetalbeschleunigung der Kreisbewegung und der Term $2\dot{r}\dot{\vartheta}$ der Coriolis-Begriff, der jedes Mal erscheint, wenn sich das Teilchen vom Zentrum entfernt, während sich der Radius dreht.

Für ein Teilchen, das sich auf einer rotierenden Geradenführung bewegt, mit $r = u t$ und $\vartheta = \omega t$, erhält man $\vec{v}_P = u\,\hat{u}_r + u\omega t\,\hat{u}_\vartheta$ und $\vec{a}_P = -u\omega^2 t\,\hat{u}_r + 2u\omega\,\hat{u}_\vartheta$, daher hat die Beschleunigung eine konstante Querkomponente, obwohl sich das Teilchen mit gleichmäßiger Bewegung entlang der Führung bewegt.

:::dimostrazione
Starten Sie von $P - O = r\,\hat{u}_r$ und unterscheiden Sie das Produkt der Funktion $r$ und des Einheitsvektors $\hat{u}_r$ in Bezug auf die Zeit:
$$
\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\hat{u}}_r = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ,
$$
wenn die Ableitung $\dot{\hat{u}}_r = \dot{\vartheta}\,\hat{u}_\vartheta$ verwendet wurde. Ein zweites Mal unterscheidet man
$$
\begin{aligned}
\vec{a}_P &= \ddot{r}\,\hat{u}_r + \dot{r}\,\dot{\hat{u}}_r + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + r\,\ddot{\vartheta}\,\hat{u}_\vartheta + r\,\dot{\vartheta}\,\dot{\hat{u}}_\vartheta \\[6pt]
&= \ddot{r}\,\hat{u}_r + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + r\,\ddot{\vartheta}\,\hat{u}_\vartheta - r\,\dot{\vartheta}^2\,\hat{u}_r \\[6pt]
&= \big( \ddot{r} - r\,\dot{\vartheta}^2 \big)\,\hat{u}_r + \big( r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} \big)\,\hat{u}_\vartheta ,
\end{aligned}
$$
in der zweiten Zeile die Ableitungen der beiden Einheitsvektoren ersetzt wurden und in der dritten die Terme entlang $\hat{u}_r$ und entlang $\hat{u}_\vartheta$ gesammelt wurden.
:::
::::

:::definizione{#velocita-areolare titolo="Flächengeschwindigkeit"}
Lassen Sie die Bewegung von $P$ sein Ebene und $A(t)$ die Fläche von dem Segment $OP$ zwischen dem ersten Augenblick und dem sofortigen $t$ fegt. Die **areale Geschwindigkeit** in Bezug auf den Pol $O$ ist
$$
\frac{dA}{dt} = \frac{1}{2}\,\big| (P - O) \wedge \vec{v}_P \big| = \frac{1}{2}\,r^2\,\big| \dot{\vartheta} \big| ,
$$
die zweite Gleichheit folgt durch Ersatz von $P - O = r\,\hat{u}_r$ und der polaren Expression der Geschwindigkeit, seit $\hat{u}_r \wedge \hat{u}_r = \vec{0}$ und $\hat{u}_r \wedge \hat{u}_\vartheta = \hat{k}$. Der Bereich, der in einem kurzen Intervall fegt, ist der des Dreiecks mit den Eckpunkten $O$, $P(t)$ und $P(t + \Delta t)$, was $\dfrac{1}{2}\,|(P - O) \wedge \Delta P|$ bis zu unendlichen Höhenwerten entspricht.

Die Flächengeschwindigkeit misst, wie schnell der Positionsvektor die Fläche fegt, daher ist es groß, wo das Teilchen weit vom Pol entfernt ist und sich schnell dreht. Für die gleichmäßige Kreisbewegung von Radius $R$ und Winkelgeschwindigkeit $\omega$ entspricht sie $\dfrac{1}{2}\,R^2\omega$, Konstante.

::struttura{nodi="O,0,0;P,2.27,0.92;Q,2.01,1.41" punti="0,0;2.27,0.92;2.01,1.41" poligoni="0,0 2.27,0.92 2.01,1.41" linee="1.73,1.73 1.83,1.63 1.93,1.51 2.02,1.39 2.11,1.25 2.18,1.11 2.25,0.96 2.3,0.81 2.35,0.65 2.39,0.49 2.42,0.33" frecce="0,0,3.2,0,x;0,0,0,2.6,y" etichette="1.3,0.72,ΔA" riferimento=0 titolo="Die Strecke $OP$ überstreicht zwischen zwei nahen Zeitpunkten die gezeigte Fläche. Die Flächengeschwindigkeit beträgt $\dfrac{1}{2}\,r^2\,\dot{\vartheta}$"}
:::

:::osservazione{#accelerazione-trasversa titolo="Transversalbeschleunigung und Flächengeschwindigkeit"}
Aus dem polaren Ausdruck der Beschleunigung folgt die Identität
$$
r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} = \frac{1}{r}\,\frac{d}{dt}\big( r^2\,\dot{\vartheta} \big) ,
$$
das Produkt nach rechts absteigen. Da $r > 0$ ist die Querbeschleunigung in jedem Augenblick Null, wenn und nur wenn $r^2\dot{\vartheta}$ konstant ist, das heißt, wenn und nur wenn die Flächengeschwindigkeit konstant ist. Diese Äquivalenz ist der kinematische Inhalt des zweiten Gesetzes Keplers und wird in der Untersuchung zentraler Bewegungen, im Thema der Dynamik eines Teilchens, verwendet werden.
:::

## Wichtige Bewegungsformen

:::esempio{#moto-rettilineo-uniformemente-accelerato titolo="Gleichmäßig beschleunigte geradlinige Bewegung"}
Die Bahn ist eine Gerade, die als $x$ Achse genommen wird, und die Beschleunigung ist konstant, $\ddot{x} = a_0$. Zweifach mit den Anfangsdaten $x(0) = x_0$ und $\dot{x}(0) = v_0$ integriert man
$$
\dot{x}(t) = v_0 + a_0 t ,
\qquad
x(t) = x_0 + v_0 t + \frac{1}{2}\,a_0 t^2 ,
$$
und, die Zeit zwischen den beiden, die Beziehung $\dot{x}^2 = v_0^2 + 2\,a_0\,(x - x_0)$ zu beseitigen. Der Krümmungsradius ist unendlich, daher $a_n = 0$ und die Beschleunigung ist völlig tangential.
:::

:::definizione{#moto-armonico titolo="Harmonische Schwingung"}
Ein Punkt bewegt sich von **Moto harmonisch** Puls $\omega > 0$ entlang der Achse $x$, wenn
$$
\ddot{x} = -\,\omega^2 x .
$$
Die allgemeine Lösung dieser linearen Differentialgleichung der zweiten Ordnung ist $x(t) = A\cos(\omega t + \varphi)$, mit $A \ge 0$ der **Amplitude**und $\varphi$ der**Anfangsphase**; die Bewegung ist periodisch mit **Periode** $T = \dfrac{2\pi}{\omega}$ und Frequenz $\nu = \dfrac{1}{T}$. Aus den Anfangsdaten $x(0) = x_0$ und $\dot{x}(0) = v_0$ erhält man
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}} ,
$$
und die Maximalwerte der Geschwindigkeits- und Beschleunigungsgröße $A\omega$ und $A\omega^2$ betragen.

Einfache harmonische Schwingung beschreibt die Schwingungen eines Teilchens, das an einer Feder befestigt ist, und allgemein die kleinen Schwingungen eines Systems über eine stabile Gleichgewichtskonfiguration, wie das Thema Gleichgewicht, Stabilität und kleine Schwingungen zeigt.

::grafico{f="2*cos(1.5*x-0.6)" segmenti="0,2,9,2;0,-2,9,-2;0.4,0,0.4,2;4.59,0,4.59,2" etichette="2.2,0.3,T;8.2,2.25,A;7.9,-2.5,−A" xmin=0 xmax=9 ymin=-2.7 ymax=2.7 nomi="t,x" legenda=0 titolo="Harmonische Schwingung mit Amplitude $A$ und Periodendauer $T = \dfrac{2\pi}{\omega}$"}
:::

:::esempio{#moto-circolare titolo="Kreisbewegung"}
Das Teilchen bewegt sich entlang des Kreises mit Zentrum $O$ und Radius $R$ in der Ebene $Oxy$, daher in Polarkoordinaten $r = R$ ist konstant und die einzige Koordinaten, die variiert $\vartheta(t)$. Aus den Formeln in Polarkoordinaten, mit $\dot{r} = \ddot{r} = 0$,
$$
\vec{v}_P = R\,\dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\vec{a}_P = -R\,\dot{\vartheta}^2\,\hat{u}_r + R\,\ddot{\vartheta}\,\hat{u}_\vartheta .
$$
Die Geschwindigkeit ist tangential zum Kreis, also $\hat{u}_\vartheta = \hat{t}$ wenn $\dot{\vartheta} > 0$, und $-\hat{u}_r = \hat{n}$; der Vergleich mit den intrinsischen Komponenten ergibt $a_t = R\ddot{\vartheta}$ und $a_n = R\dot{\vartheta}^2$, in Übereinstimmung mit $\rho = R$ und $\dot{s} = R\dot{\vartheta}$. Die Bewegung ist gleichförmig, wenn $\dot{\vartheta} = \omega$ konstant ist, und in diesem Fall entspricht die Beschleunigung $-R\omega^2\,\hat{u}_r$.
:::

:::esempio{#moto-elicoidale titolo="Schraubbewegung"}
Das Teilchen bewegt sich entlang der kreisförmigen Helix von Radius $R$ und Seillänge $2\pi h$:
$$
P - O = R\cos(\omega t)\,\hat{\imath} + R\sin(\omega t)\,\hat{\jmath} + h\,\omega t\,\hat{k} .
$$
Durch Ableiten erhält man $\vec{v}_P = \omega\big( -R\sin(\omega t)\,\hat{\imath} + R\cos(\omega t)\,\hat{\jmath} + h\,\hat{k} \big)$ und $\vec{a}_P = -R\omega^2 \big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big)$, daher
$$
|\vec{v}_P| = \omega\sqrt{R^2 + h^2} ,
\qquad
s(t) = \omega t \sqrt{R^2 + h^2} ,
\qquad
\rho = \frac{R^2 + h^2}{R} .
$$
Der Betrag der Geschwindigkeit ist konstant, daher $a_t = 0$ und die Beschleunigung ist völlig normal, in Richtung der Achse der Helix und des Betrags $R\omega^2$. Der Krümmungsradius ist größer als $R$ und hängt nur von der Geometrie der Helix ab, nicht von dem Zeitgesetz, mit dem sie zurückgelegt wird.
:::

## Bewegtes Bezugssystem und Ableitung eines Vektors

Ein Punkt, der an eine drehbare oder von einer fahrbaren Plattform beobachtete Führung gebunden ist, wird leichter in der Referenz beschrieben, die sich mit der Verbindung bewegt. Um die beiden Beschreibungen zu vergleichen, muss man wissen, wie sich die Ableitung eines Vektors ändert, wenn der Rahmen verändert wird.

:::definizione{#riferimento-mobile titolo="Festes und bewegtes Bezugssystem"}
Die Triade $(O; x, y, z)$ mit konstanten Einheitsvektoren $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ wird als **fixed frame**bezeichnet, und eine Triade $(\Omega; \xi, \eta, \zeta)$, deren Ursprung $\Omega$ und deren Einheitsvektoren $\hat{e}_1(t)$, $\hat{e}_2(t)$, $\hat{e}_3(t)$ von der Zeit abhängig sind, die in jedem Augenblick orthonormal bleiben, wird als**moving frame** bezeichnet. Die Position einer Ziffer $P$ teilt sich wie folgt:
$$
P - O = (\Omega - O) + (P - \Omega) ,
$$
wobei $\Omega - O$ die Bewegung des bewegten Ursprungs und $P - \Omega = \xi\,\hat{e}_1 + \eta\,\hat{e}_2 + \zeta\,\hat{e}_3$ die Position $P$ vom bewegten Rahmen aus beschreibt.

Die Koordinaten $\xi$, $\eta$, $\zeta$ sind die, die von einem Beobachter am bewegten Bezugssystem gemessen werden. Die Ableitungen von $\xi$, $\eta$, $\zeta$ geben daher die Bewegung von $P$ für diesen Beobachter, während die Ableitungen von $x$, $y$, $z$ geben die Bewegung für den festen Beobachter; die beiden Bewegungen sind unterschiedlich und die Verbindung zwischen ihnen ist das Objekt der Theoreme, die folgen.

::struttura{nodi="O,0,0;Ω,2.6,1.1;P,4.3,2.5" punti="0,0;2.6,1.1;4.3,2.5" frecce="0,0,1.5,0,x;0,0,0,1.5,y;2.6,1.1,3.8,1.5,ξ;2.6,1.1,2.2,2.3,η;0,0,2.6,1.1;2.6,1.1,4.3,2.5;0,0,4.3,2.5" etichette="1.25,0.28,Ω − O;3.05,2.05,P − Ω;1.75,1.2,P − O" riferimento=0 titolo="Festes Bezugssystem mit Ursprung $O$ und bewegtes mit Ursprung $\Omega$. Für die Lage von $P$ gilt die Zerlegung $(\Omega - O) + (P - \Omega)$"}
:::

::::teorema{#formule-di-poisson titolo="Winkelgeschwindigkeit eines bewegten Bezugssystems"}
$\hat{e}_1(t)$, $\hat{e}_2(t)$, $\hat{e}_3(t)$ werden die Einheitsvektoren eines bewegten Bezugssystems, differenzierbar und orthonormal in jedem Augenblick. Dann existiert ein und nur ein Vektor $\vec{\omega}(t)$, die **Winkelgeschwindigkeit** des bewegten Rahmens genannt, so dass
$$
\dot{\hat{e}}_h = \vec{\omega} \wedge \hat{e}_h ,
\qquad h = 1, 2, 3 ,
$$
Gleichmäßigkeiten, die als **Poissonsche Formeln**.

Das Theorem reduziert die neun Ableitungen der beweglichen Einheitsvektoren auf drei Zahlen, die Komponenten von $\vec{\omega}$. Bei Flugzeugproblemen dreht sich der bewegliche Rahmen um die $z$ Achse um einen Winkel $\vartheta(t)$ und dann um $\vec{\omega} = \dot{\vartheta}\,\hat{k}$. Der gleiche Vektor $\vec{\omega}$ ist die Winkelgeschwindigkeit des starren Körpers, der an der sich bewegenden Triade befestigt ist, wie das Thema der Kinematik eines starren Körpers zeigt.

:::dimostrazione
Schreibe jedes Ableitung in die bewegte Basis, $\dot{\hat{e}}_h = \displaystyle\sum_{k=1}^{3} a_{kh}\,\hat{e}_k$ mit $a_{kh} = \dot{\hat{e}}_h \cdot \hat{e}_k$. Von den Orthonormalitätsbedingungen $\hat{e}_h \cdot \hat{e}_k = \delta_{hk}$, die sich in Bezug auf die Zeit unterscheiden, erhält man
$$
\dot{\hat{e}}_h \cdot \hat{e}_k + \hat{e}_h \cdot \dot{\hat{e}}_k = 0 ,
\qquad \text{also} \qquad
a_{kh} + a_{hk} = 0 ,
$$
Die Matrix der Koeffizienten ist daher skewsymmetrisch und ihre diagonalen Einträge sind Null. Es bleiben drei unabhängige Koeffizienten, die als
$$
\omega_1 = a_{32} , \qquad \omega_2 = a_{13} , \qquad \omega_3 = a_{21} ,
$$
und ein Satz $\vec{\omega} = \omega_1\,\hat{e}_1 + \omega_2\,\hat{e}_2 + \omega_3\,\hat{e}_3$. Mit dieser Wahl berechnet man
$$
\vec{\omega} \wedge \hat{e}_1 = \omega_2\,(\hat{e}_2 \wedge \hat{e}_1) + \omega_3\,(\hat{e}_3 \wedge \hat{e}_1) = \omega_3\,\hat{e}_2 - \omega_2\,\hat{e}_3 ,
$$
während aus der Skew-Symmetrie $\dot{\hat{e}}_1 = a_{21}\,\hat{e}_2 + a_{31}\,\hat{e}_3 = \omega_3\,\hat{e}_2 - \omega_2\,\hat{e}_3$; die beiden Vektoren zusammenfallen. Ebenso werden die Gleichwertigkeiten für $\hat{e}_2$ und für $\hat{e}_3$ überprüft. Wenn $\vec{\omega}\,'$ schließlich auch die drei Gleichheiten erfüllt, dann ist $(\vec{\omega} - \vec{\omega}\,') \wedge \hat{e}_h = \vec{0}$ für $h = 1, 2, 3$, also der Vektor $\vec{\omega} - \vec{\omega}\,'$ parallel zu drei linear unabhängigen Richtungen; daher ist er Null und die Winkelgeschwindigkeit ist einzigartig.
:::
::::

::::teorema{#derivata-relativa titolo="Ableitung eines Vektors in beiden Bezugssystemen"}
$\vec{u}(t)$ sei ein Vektor und $u_1$, $u_2$, $u_3$ sei seine Komponenten in der bewegten Basis, so dass $\vec{u} = u_1\hat{e}_1 + u_2\hat{e}_2 + u_3\hat{e}_3$. Es wird als **Relative Ableitung** von $\vec{u}$ Vektor
$$
\frac{d^{*}\vec{u}}{dt} = \dot{u}_1\,\hat{e}_1 + \dot{u}_2\,\hat{e}_2 + \dot{u}_3\,\hat{e}_3 ,
$$
Das ist das vom bewegten Beobachter berechnete Ableitung, für das die Einheitsvektoren $\hat{e}_h$ konstant sind. Dann gilt
$$
\frac{d\vec{u}}{dt} = \frac{d^{*}\vec{u}}{dt} + \vec{\omega} \wedge \vec{u} .
$$
Die Formel ist das Werkzeug, mit dem man von einem Rahmen zum anderen übergeht: Das absolute Ableitung unterscheidet sich vom relativen durch den Term $\vec{\omega} \wedge \vec{u}$, aufgrund der Rotation der bewegten Basis. Auf $\vec{u} = \vec{\omega}$ wird $\dot{\vec{\omega}} = \dfrac{d^{*}\vec{\omega}}{dt}$, seit $\vec{\omega} \wedge \vec{\omega} = \vec{0}$, angewendet, d.h. die Ableitung der Winkelgeschwindigkeit ist in den beiden Rahmen gleich.

:::dimostrazione
Differenzieren Sie in Bezug auf die Zeit den Ausdruck von $\vec{u}$ in der bewegten Basis, unter Hinweis darauf, dass die Einheitsvektoren von der Zeit abhängen:
$$
\frac{d\vec{u}}{dt} = \sum_{h=1}^{3} \dot{u}_h\,\hat{e}_h + \sum_{h=1}^{3} u_h\,\dot{\hat{e}}_h .
$$
Die erste Summe ist die relative Ableitung. In der zweiten Form ist Poissons Formel $\dot{\hat{e}}_h = \vec{\omega} \wedge \hat{e}_h$ zu ersetzen und $\vec{\omega}$ aus der Summe zu nehmen, was legitim ist, weil das Kreuzprodukt im zweiten Faktor linear ist:
$$
\sum_{h=1}^{3} u_h\,\big( \vec{\omega} \wedge \hat{e}_h \big) = \vec{\omega} \wedge \sum_{h=1}^{3} u_h\,\hat{e}_h = \vec{\omega} \wedge \vec{u} .
$$
Hinzufügen der beiden Beiträge erhält man die Formel.
:::
::::

## Addition von Geschwindigkeiten

:::definizione{#moti-assoluto-relativo-trascinamento titolo="Absolut-, Relativ- und Führungsbewegung"}
$P$ sei ein Teilchen in Bewegung und $(\Omega; \xi, \eta, \zeta)$ sei ein beweglicher Rahmen der Winkelgeschwindigkeit $\vec{\omega}$. Die Vektoren
$$
\vec{v}_a = \frac{d}{dt}(P - O) ,
\qquad
\vec{v}_r = \frac{d^{*}}{dt}(P - \Omega) ,
\qquad
\vec{v}_\tau = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega)
$$
werden jeweils die **Absolutgeschwindigkeit**, die **Relativgeschwindigkeit** und die **transportgeschwindigkeit** von $P$ genannt. Die Relativgeschwindigkeit ist die vom bewegten Beobachter gemessene und berechnete, indem die Koordinaten $\xi$, $\eta$, $\zeta$ unterschieden werden. Die Führungsgeschwindigkeit ist die Geschwindigkeit, die $P$ haben würde, wenn sie an dem bewegten Bezugssystem an der im Moment besetzten Position starr befestigt wäre.

Der Punkt, der zum Zeitpunkt $t$ die Position von $P$ einnimmt und an der sich bewegenden Triade befestigt wird, wird Transportpunkt genannt, und seine Geschwindigkeit wird aus der grundlegenden Formel der starren Kinematik, die auf die sich bewegende Triade angewendet wird, in dem Thema auf der Kinematik eines starren Körpers behandelt erhalten.
:::

::::teorema{#composizione-velocita titolo="Satz über die Addition der Geschwindigkeiten"}
Für jedes Teilchen $P$ in Bewegung und für jeden bewegten Bezugssystem
$$
\vec{v}_a = \vec{v}_\tau + \vec{v}_r = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) + \vec{v}_r .
$$
Das Theorem wird in beiden Richtungen verwendet: um die Absolutgeschwindigkeit eines Teilchens zu erhalten, dessen relative Bewegung einfach ist, wie z.B. ein Schieber, der entlang einer rotierenden Führung verläuft, und um die Relativgeschwindigkeit zu erhalten, wenn die absolute Bewegung bekannt ist. Wenn die mobile Referenz dann $\vec{\omega} = \vec{0}$ bewegt, dann $\vec{v}_a = \vec{v}_\Omega + \vec{v}_r$ und die Geschwindigkeiten werden wie in der galileischen Zusammensetzung addiert.

:::dimostrazione
Unterschiedlich in Bezug auf die Zeit, im raumfesten Bezugssystem, die Zersetzung $P - O = (\Omega - O) + (P - \Omega)$:
$$
\vec{v}_a = \frac{d}{dt}(\Omega - O) + \frac{d}{dt}(P - \Omega) = \vec{v}_\Omega + \frac{d}{dt}(P - \Omega) .
$$
Auf den Vektor $P - \Omega$ wird der Satz auf den Ableitung eines Vektors in den beiden Rahmen angewendet, der
$$
\frac{d}{dt}(P - \Omega) = \frac{d^{*}}{dt}(P - \Omega) + \vec{\omega} \wedge (P - \Omega) = \vec{v}_r + \vec{\omega} \wedge (P - \Omega) .
$$
Die Stelle in der vorherigen Gleichheit und die Sammlung der Terme, die Form $\vec{v}_\tau$ erhält man die These.
:::
::::

:::esempio{titolo="Gleitstein auf einer rotierenden Führung"}
Eine gerade Führung dreht sich in der Ebene $Oxy$ um $O$ mit dem Winkel $\vartheta = \omega t$ und ein Cursor $P$ fließt mit $|P - O| = s_0 + u t$ darüber. Nehmen Sie den bewegten Bezugssystem mit Ursprung bei $O$ und ersten Einheitsvektor $\hat{e}_1$ entlang der Führung, so dass $\vec{\omega} = \omega\,\hat{k}$ und $P - O = (s_0 + ut)\,\hat{e}_1$. Da $\vec{v}_\Omega = \vec{0}$ und $\hat{k} \wedge \hat{e}_1 = \hat{e}_2$,
$$
\vec{v}_r = u\,\hat{e}_1 ,
\qquad
\vec{v}_\tau = \omega\,(s_0 + ut)\,\hat{e}_2 ,
\qquad
\vec{v}_a = u\,\hat{e}_1 + \omega\,(s_0 + ut)\,\hat{e}_2 .
$$
Die beiden Komponenten stimmen mit der Radialgeschwindigkeit und der Quergeschwindigkeit des Theorems in Polarkoordinaten überein, mit $r = s_0 + ut$ und $\dot{\vartheta} = \omega$, da $\hat{e}_1 = \hat{u}_r$ und $\hat{e}_2 = \hat{u}_\vartheta$.
:::

## Zusammensetzung der Beschleunigungen und Coriolisbeschleunigung

::::teorema{#composizione-accelerazioni titolo="Satz über die Zusammensetzung der Beschleunigungen"}
Für jedes Teilchen $P$ in Bewegung und für jeden bewegten Bezugssystem
$$
\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c ,
$$
wobei
$$
\vec{a}_\tau = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) ,
\qquad
\vec{a}_r = \frac{d^{*2}}{dt^2}(P - \Omega) ,
\qquad
\vec{a}_c = 2\,\vec{\omega} \wedge \vec{v}_r
$$
die **Zugbeschleunigung**, die **Relativbeschleunigung** und **Coriolis-Beschleunigung** oder die zusätzliche Beschleunigung.

In Bezug auf die Zusammensetzung der Geschwindigkeiten erscheint ein weiterer Begriff, $\vec{a}_c$, der von der Rotation des Rahmens und von der Relativgeschwindigkeit des Teilchens abhängt. Bei Flugzeugproblemen mit $\vec{\omega} = \omega\,\hat{k}$ Konstanten reduziert sich die Führungsbeschleunigung auf $-\omega^2\,(P - \Omega)$, wenn $\Omega$ sich in Ruhe befindet, d.h. allein auf die Zentripetalbeschleunigung.

:::dimostrazione
Unterschiedlich in Bezug auf die Zeit, im raumfesten Bezugssystem, die Gleichheit $\vec{v}_a = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) + \vec{v}_r$, Behandlung der drei summands getrennt. Die erste gibt $\vec{a}_\Omega$. Die zweite, durch die Regel zur Unterscheidung eines cross product und durch das Theorem auf der Ableitung eines Vektors in den beiden Frames, gibt
$$
\frac{d}{dt}\Big[ \vec{\omega} \wedge (P - \Omega) \Big] = \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \Big[ \vec{v}_r + \vec{\omega} \wedge (P - \Omega) \Big] .
$$
Der dritte, der denselben Satz auf den Vektor $\vec{v}_r$ anwendet, gibt
$$
\frac{d\vec{v}_r}{dt} = \frac{d^{*}\vec{v}_r}{dt} + \vec{\omega} \wedge \vec{v}_r = \vec{a}_r + \vec{\omega} \wedge \vec{v}_r .
$$
Die drei Beiträge addieren sich zu den beiden Termen $\vec{\omega} \wedge \vec{v}_r$ und geben $2\,\vec{\omega} \wedge \vec{v}_r$; die anderen werden in $\vec{a}_\tau$ und $\vec{a}_r$ gruppiert, daher
$$
\vec{a}_a = \underbrace{\vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big)}_{\vec{a}_\tau} + \vec{a}_r + \underbrace{2\,\vec{\omega} \wedge \vec{v}_r}_{\vec{a}_c} .
$$
:::
::::

:::osservazione{#annullamento-coriolis titolo="Wann die Coriolisbeschleunigung verschwindet"}
Das cross product $2\,\vec{\omega} \wedge \vec{v}_r$ ist in drei Fällen gleich Null:
- der bewegliche Rahmen bewegt sich mit translationaler Bewegung, daher $\vec{\omega} = \vec{0}$;
- das Teilchen in relativer Ruhe ist, also $\vec{v}_r = \vec{0}$ und dann $\vec{a}_a = \vec{a}_\tau$;
- Die Relativgeschwindigkeit ist parallel zur Winkelgeschwindigkeit, wie bei einem Teilchen, das sich entlang der Drehachse des bewegten Rahmens bewegt.

Außerhalb dieser Fälle ist die Beschleunigung von Coriolis anders als Null, und ist orthogonal sowohl bei $\vec{\omega}$ als auch bei $\vec{v}_r$. Für ein Teilchen, das sich auf einer radialen Führung einer rotierenden Plattform in einer Ebene orthogonal bis $\vec{\omega}$ bewegt, beträgt seine Größe $2\,\omega\,|\vec{v}_r|$ und seine Ausrichtung ist die von $\hat{u}_\vartheta$, wenn sich das Teilchen vom Zentrum entfernt.
:::

:::esempio{titolo="Massenpunkt auf der radialen Führung einer Drehplattform"}
Eine Plattform dreht sich um die Achse $z$ mit konstanter Winkelgeschwindigkeit $\vec{\omega} = \omega\,\hat{k}$ und ein Punkt $P$ bewegt sich auf einer Radialführung mit $|P - O| = u t$, wobei $u$ konstant ist. Im Bezugssystem, das an der Plattform befestigt ist, ist die Bewegung gleichmäßig geradlinig, daher $\vec{v}_r = u\,\hat{e}_1$ und $\vec{a}_r = \vec{0}$. Daraus folgt, dass
$$
\vec{a}_\tau = -\,\omega^2\,u t\,\hat{e}_1 ,
\qquad
\vec{a}_c = 2\,\omega u\,\hat{e}_2 ,
\qquad
\vec{a}_a = -\,\omega^2 u t\,\hat{e}_1 + 2\,\omega u\,\hat{e}_2 .
$$
Das gleiche Ergebnis ergibt sich aus den Formeln in Polarkoordinaten mit $r = ut$ und $\vartheta = \omega t$, seit $\ddot{r} - r\dot{\vartheta}^2 = -\omega^2 u t$ und $r\ddot{\vartheta} + 2\dot{r}\dot{\vartheta} = 2\omega u$. Der an der Plattform befestigte Beobachter sieht eine Bewegung ohne Beschleunigung, während der fixierte Beobachter eine nicht Nullbeschleunigung sieht.

::struttura{cerchi="0,0,2.4" punti="0,0,O,centro;1.23,1.03,P" linee="0,0 1.84,1.54" frecce="1.23,1.03,1.84,1.54,v_r;1.23,1.03,0.62,1.76,a_c" coppie="-1.2 -1.1,1,ω" titolo="Radiale Führung auf einer mit Winkelgeschwindigkeit $\omega$ rotierenden Plattform. Die Relativgeschwindigkeit ist radial, die Coriolisbeschleunigung transversal"}
:::

## Wichtige Fälle der Relativbewegung

:::osservazione{#riferimento-traslante titolo="Translatorisch bewegtes Bezugssystem"}
Wenn die Einheitsvektoren $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ konstant sind, dann reduzieren $\vec{\omega} = \vec{0}$ und die beiden Zusammensetzungstheoreme auf
$$
\vec{v}_a = \vec{v}_\Omega + \vec{v}_r ,
\qquad
\vec{a}_a = \vec{a}_\Omega + \vec{a}_r .
$$
Insbesondere wenn $\Omega$ sich mit gleichmäßiger rektilinearer Bewegung bewegt, dann fallen $\vec{a}_\Omega = \vec{0}$ und die in den beiden Rahmen gemessenen Beschleunigungen zusammen. Dies ist die Eigenschaft, die Inertialsystem in der Dynamik eines Teilchens gleichsetzt.
:::

:::osservazione{#traiettoria-relativa titolo="Relative und absolute Bahnkurve"}
Die **relative Bahnkurve** ist die Einstellung der Positionen, die $P$ im bewegten Bezugssystem einnimmt, d.h. das Bild der Funktionen $\xi(t)$, $\eta(t)$, $\zeta(t)$; es ist eine Kurve, die sich von der absoluten Bahnkurve unterscheidet. Ein fester Punkt in der Referenz, der sich $d$ von der Drehachse einer beweglichen Drehnine mit konstanter Winkelgeschwindigkeit $\omega$, entfernt befindet, hat $\vec{v}_a = \vec{0}$, dann
$$
\vec{v}_r = -\,\vec{v}_\tau = -\,\vec{\omega} \wedge (P - \Omega) ,
$$
und seine relative Bahnkurve ist der Kreis von Radius $d$ mit Winkelgeschwindigkeit $-\omega$ gereist. Ein gleichmäßiger gerader Punkt, der durch den Ursprung geht, hat eine relative Spiralbahn, mit $r = u t$ und einem relativen Winkel $-\omega t$.
:::
