---
titolo: "Kurven und Kurvenintegrale"
sommario: "Parametrisierte Kurven in der Ebene und im Raum, Regularität und Tangentenvektor, Länge und Bogenlängenparameter sowie Kurvenintegrale erster und zweiter Art zur Berechnung von Masse, Schwerpunkt und Arbeit."
---

## Parametrisierte Kurven

:::definizione{#curva-parametrica titolo="Parametrisierte Kurve und ihre Spur"}
Eine **parametrische Kurven** ist eine ununterbrochene Funktion $\gamma : [a, b] \to \mathbb{R}^2$ (ebene Kurven) oder $\gamma : [a, b] \to \mathbb{R}^3$ (Raumkurve). In Komponenten schreibt man $\gamma(t) = (x(t), y(t))$ oder $\gamma(t) = (x(t), y(t), z(t))$; die Variable $t$ wird Parameter genannt. Das **Trace** von $\gamma$ ist das Bild $\gamma([a, b])$, d.h. der Satz von Punkten, die durchquert wurden. Die Kurve ist die *Funktion*, nicht die Menge der Punkte: die Parametrisierung enthält auch die Richtung und das Gesetz, mit dem die Spur durchquert wird, und aus diesem Grund zwei verschiedene Kurven können die gleiche Spur haben. Alle Integrale in diesem Kapitel werden ausgehend von einer Parametrisierung berechnet.
:::

:::esempio{titolo="Gleiche Spur bei verschiedenen Parametrisierungen"}
Die Kurven
$$
\gamma(t) = (\cos t, \sin t), \quad t \in [0, 2\pi],
\qquad
\delta(t) = (\cos 2t, \sin 2t), \quad t \in [0, \pi],
$$
haben die **gleiche Spur**, den Einheitskreis, der ab dem Punkt $(1, 0)$ gegen den Uhrzeigersinn durchquert wird. Der zweite durchquert es in der Hälfte der Zeit, daher mit doppelter Geschwindigkeit.

::grafico{xmin=-2.5 xmax=2.5 ymin=-1.5 ymax=2.5 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="1,0,1,2,δ′(0);1,0,1,1,γ′(0)" punti="1,0" titolo="Der gleichmäßige Umfang: in Punkt $(1, 0)$ ist der Geschwindigkeitsträger $\delta$ doppelt so hoch wie $\gamma$"}

:::

:::definizione{#curva-semplice-chiusa titolo="Einfache und geschlossene Kurven"}
Eine Kurve $\gamma : [a, b] \to \mathbb{R}^n$ ist **geschlossen** wenn $\gamma(a) = \gamma(b)$, d. h. wenn der Endpunkt mit dem Ausgangspunkt übereinstimmt. Es ist **einfach**, wenn es nicht zweimal durch denselben Punkt geht, d.h. wenn $\gamma$ auf $[a, b]$ injektiv ist; für eine geschlossene Kurve ist Injektivität auf $[a, b)$ erforderlich, da der Zufall der Endpunkte Teil der Definition ist. Der Kreis $(\cos t, \sin t)$ auf $[0, 2\pi]$ ist geschlossen und einfach. Einfache geschlossene Kurven gebunden Regionen der Ebene und erscheinen im Kapitel über Grün's Satz.

::grafico{xmin=-5 xmax=5 ymin=-1.8 ymax=2.2 uguale=1 curve="-3.2+1.1*cos(t),1.1*sin(t),0,6.29;t-0.1,0.9*sin(2.5*t),-1,1;3.2+1.4*sin(t),1.1*sin(2*t),0,6.29" punti="-1.1,-0.539;0.9,0.539" etichette="-4.6,1.6,chiusa e semplice;-1.7,1.6,non chiusa;1.8,1.6,chiusa, non semplice" titolo="Eine geschlossene und einfache Kurve, eine nicht geschlossene Kurve und eine geschlossene Kurve, die zweimal durch denselben Punkt verläuft"}

:::

:::osservazione
Die Graphen einer Funktion $f : [a, b] \to \mathbb{R}$ sind die Spuren der Kurve $\gamma(t) = (t, f(t))$, die als **Cartessche Kurve** bezeichnet wird. Jedes Ergebnis auf parametrischen Kurven gilt daher auch für Graphen; bei kartesischen Kurven nehmen die Formeln des Kapitels eine einfachere Form an, weil $x'(t) = 1$.
:::

## Reguläre Kurven und Tangentenvektor

:::definizione{#curva-regolare titolo="Reguläre Kurve"}
Eine Kurve $\gamma : [a, b] \to \mathbb{R}^n$ ist **regulär**, wenn sie der Klasse $C^1$ und $\gamma'(t) \neq \mathbf{0}$ für *jedes * $t \in (a, b)$ entspricht, wobei
$$
\gamma'(t) = (x'(t), y'(t)) \qquad \text{oder} \qquad \gamma'(t) = (x'(t), y'(t), z'(t)).
$$
Wenn $\gamma(t)$ die Position eines Punktes zur Zeit $t$ ist, ist der Vektor $\gamma'(t)$ seine Geschwindigkeit. Die Bedingung $\gamma'(t) \neq \mathbf{0}$ garantiert, dass die Kurve an jedem Punkt eine genau definierte Bewegungsrichtung hat, also eine Tangente; diese Bedingung macht den Aufbau von Kurvenintegralen möglich.
:::

:::definizione{#vettore-tangente titolo="Tangentenvektor und Tangente"}
$\gamma$ regulär sein und $t_0 \in (a, b)$ lassen. Der Vektor $\gamma'(t_0)$ wird als **Tangent Vektor**bis $\gamma$ bei $\gamma(t_0)$ bezeichnet; der**Unit Tangent Vektor** ist
$$
T(t_0) = \frac{\gamma'(t_0)}{\lVert \gamma'(t_0) \rVert}.
$$
Die **Tangente** zur Kurve an der Stelle $\gamma(t_0)$ ist die Linie durch $\gamma(t_0)$ mit Richtung $\gamma'(t_0)$, mit parametrischer Gleichung
$$
r(s) = \gamma(t_0) + s\, \gamma'(t_0), \qquad s \in \mathbb{R}.
$$
Der Einheitstangentialvektor zeigt die Richtung und die Orientierung der Reise an; er erscheint in der Beziehung zwischen den beiden Arten von Kurvenintegralen.

::grafico{xmin=-3 xmax=3.5 ymin=-1.5 ymax=2.2 uguale=1 curve="2*cos(t),sin(t),0,6.29;1.414-1.414*t,0.707+0.707*t,-1.2,1.6" vettori="1.414,0.707,0,1.414,γ′(t₀)" punti="1.414,0.707,pieno,γ(t₀)" titolo="Ellipse $\gamma(t) = (2\cos t, \sin t)$ mit Tangentialvektor und Tangente in Punkt $\gamma(t_0)$, für $t_0 = \dfrac{\pi}{4}$"}

:::

:::esempio{titolo="Die kreisförmige Schraubenlinie"}
Die Kurve $\gamma(t) = (\cos t, \sin t, t)$, $t \in [0, 2\pi]$, ist die kreisförmige Helix: Ihre Projektion auf die $xy$-Ebene durchquert den Einheitskreis, während die Höhe linear steigt. Da
$$
\gamma'(t) = (-\sin t, \cos t, 1), \qquad \lVert \gamma'(t) \rVert = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2},
$$
Der Tangentialvektor ist *nie* Null, daher ist die Kurve **normal**. Die konstante Norm des Geschwindigkeitsvektors macht die Helix zu einem wiederkehrenden Beispiel in Übungen auf Längen und Kurvenintegralen.
:::

:::definizione{#curva-regolare-a-tratti titolo="Stückweise reguläre Kurve"}
Eine Kurve $\gamma : [a, b] \to \mathbb{R}^n$ ist **regulär abschnittweise**, wenn eine Unterteilung $a = t_0 < t_1 < \dots < t_k = b$ besteht, die die Beschränkung von $\gamma$ auf jeden Bereich $[t_{i-1}, t_i]$ regulär darstellt. Polygonale Pfade, die durch aufeinander folgende Segmente gebildet werden, und Verkettungen von Bogen von regulären Kurven sind stückweise regulär. Länge und Linienintegrität einer regulären Kurve werden durch Berechnung **die Beiträge** der einzelnen Abschnitte zusammengerechnet; an den Punkten der Verbindung kann die Kurve eine Kantenlinie haben.
:::

:::esempio{titolo="Eine Spitze"}
Die Kurve $\gamma(t) = (t^2, t^3)$, $t \in [-1, 1]$, hat $\gamma'(t) = (2t, 3t^2)$, die für $t = 0$ verschwindet. Die Kurve **ist nicht normal**auf $[-1, 1]$, aber sie ist**stückweise regulär**, mit der Partition in die beiden Intervalle $[-1, 0]$ und $[0, 1]$. Die Spur hat eine Spitze am Ursprung: die Kurve erreicht den Ursprung entlang des Asts mit $y < 0$ nach links bewegen, seit $x'(t) = 2t < 0$ für $t < 0$, und Blätter entlang des Asts mit $y > 0$ nach rechts bewegen, mit einer Umkehrung der horizontalen Richtung der Bewegung.

::grafico{xmin=-0.8 xmax=1.8 ymin=-1.2 ymax=1.2 uguale=1 curve="t^2,t^3,-1,1" vettori="0.72,-0.61,0.38,-0.18;0.72,0.61,1.06,1.05" punti="0,0;1,-1,pieno,γ(−1);1,1,pieno,γ(1)" titolo="Bei der Kurve $\gamma(t) = (t^2, t^3)$ verschwindet die Geschwindigkeit für $t = 0$. Die Bahnkurve hat im Ursprung eine Spitze."}

:::

:::attenzione
Verschwindet $\gamma'$ an einer Stelle, so muss die Spur dort *keinen* singulären Punkt haben. Die Kurve $\gamma(t) = (t^3, t^3)$ mit $t \in [-1, 1]$ erfüllt $\gamma'(0) = (0, 0)$. Ihre Spur ist jedoch die Strecke auf der Geraden $y = x$ zwischen $(-1, -1)$ und $(1, 1)$, die keinen Knick hat. Dieselbe Strecke ist die Spur der regulären Kurve $\delta(t) = (t, t)$. Regularität ist eine **Eigenschaft der Parametrisierung**, die sich nicht allein an der Spur ablesen lässt.
:::

## Äquivalente Kurven und Orientierung

:::definizione{#curve-equivalenti titolo="Äquivalente Kurven"}
Zwei reguläre Kurven $\gamma : [a, b] \to \mathbb{R}^n$ und $\delta : [c, d] \to \mathbb{R}^n$ sind **äquivalent**, wenn eine Funktion $\varphi : [c, d] \to [a, b]$ der Klasse $C^1$, bijektiv und mit $\varphi'(u) \neq 0$ für alle $u$, so dass
$$
\delta(u) = \gamma(\varphi(u)) \qquad \text{für alle } u \in [c, d].
$$
Die Funktion $\varphi$ wird als **Änderung des Parameters**und die Kurve $\delta$ als**Reparametrierung** von $\gamma$ bezeichnet. Zwei äquivalente Kurven haben die gleiche Spur, die mit unterschiedlichen Gesetzen durchquert wird. Der Term dient dazu, die Linienintegritäten zu verstehen: Die geometrischen und physikalischen Größen des Kapitels, wie Länge und Masse, *nicht* hängen von der gewählten Parametrierung ab, und diese Unabhängigkeit muss überprüft werden.
:::

:::definizione{#orientazione titolo="Orientierung und entgegengesetzt durchlaufene Kurve"}
Da $\varphi'$ stetig ist und nie Null auf einem Intervall, ist sein Vorzeichen konstant. Wenn $\varphi' > 0$ die beiden gleichwertigen Kurven die Unterstützung in derselben Richtung und **orientiertes Equi** erhalten, wenn $\varphi' < 0$ sie in entgegengesetzten Versen durchqueren. Die **entgegengesetzte Krümmung** von $\gamma : [a, b] \to \mathbb{R}^n$ ist
$$
-\gamma(t) = \gamma(a + b - t), \qquad t \in [a, b],
$$
die dieselbe Spur vom letzten Punkt zum ersten durchquert. Die Orientierung ist *irrelevant* für Integrale der ersten Art und bestimmt das Vorzeichen der zweiten Art.

::grafico{xmin=-1.8 xmax=1.8 ymin=-0.5 ymax=1.8 uguale=1 curve="cos(t),sin(t),0,3.1416" vettori="0.707,0.707,0,1.414,γ′;0.707,0.707,1.414,0,(−γ)′" punti="1,0,pieno,γ(a);-1,0,pieno,γ(b)" titolo="Eine Kurve und dieselbe Kurve mit umgekehrter Orientierung haben dieselbe Spur und entgegengesetzt gerichtete Tangentialvektoren."}

:::

## Länge einer Kurve

:::definizione{#lunghezza-di-una-curva titolo="Länge einer Kurve"}
$\gamma : [a, b] \to \mathbb{R}^n$ ist eine Kurve. Mit jeder Unterteilung von $a = t_0 < t_1 < \dots < t_k = b$ wird die Polygonale der Scheitelpunkt $\gamma(t_0), \gamma(t_1), \dots, \gamma(t_k)$ kombiniert, deren Länge die Summe der Längen der Segmente ist. Die Kurve ist **rektivierbar**wenn die Längen dieser polygonalen Pfade oben beschränkt sind, und in diesem Fall ist ihre**Länge** $L(\gamma)$ das Supremum dieser Gruppe. Die Definition formalisiert die Idee, die Kurve mit immer feineren polygonalen Pfaden anzunähern; für die eigentliche Berechnung verwendet man die Längenformel.

::grafico{xmin=-0.5 xmax=4 ymin=-0.5 ymax=3.6 uguale=1 curve="3*cos(t),3*sin(t),0,1.5708" segmenti="3,0,2.598,1.5;2.598,1.5,1.5,2.598;1.5,2.598,0,3" punti="3,0,pieno,γ(t₀);2.598,1.5,pieno,γ(t₁);1.5,2.598,pieno,γ(t₂);0,3,pieno,γ(t₃)" titolo="Ein Kreisbogen und ein mehreckiger Eingravierungsbogen: Die Länge der Kurve ist das obere Ende der Längen dieser Polygone"}

:::

:::teorema{#formula-della-lunghezza titolo="Formel für die Kurvenlänge"}
Wenn $\gamma : [a, b] \to \mathbb{R}^n$ stückweise regulär ist, dann ist $\gamma$ **rektivierbar** und
$$
L(\gamma) = \int_a^b \lVert \gamma'(t) \rVert \, dt ,
$$
das heißt, in Komponenten,
$$
L(\gamma) = \int_a^b \sqrt{x'(t)^2 + y'(t)^2} \, dt
\qquad \text{oder} \qquad
L(\gamma) = \int_a^b \sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} \, dt .
$$
Für eine kartesische Kurve $\gamma(t) = (t, f(t))$, $t \in [a, b]$, wird die Formel
$$
L(\gamma) = \int_a^b \sqrt{1 + f'(t)^2} \, dt .
$$
Der Beweis vergleicht die Länge der inschriftsmäßigen polygonalen Pfade mit dem Integral der Geschwindigkeit, und wir beziehen uns auf Standardlehrbücher dafür. Die Formel besagt, dass die Länge das **Integral der Geschwindigkeitsgröße ist**, in Übereinstimmung mit der kinematischen Interpretation: Die zurückgelegte Distanz entspricht dem Integral der Geschwindigkeit.
:::

:::esempio{titolo="Kreisumfang"}
Für den Kreis von Radius $r$, $\gamma(t) = (r \cos t, r \sin t)$ mit $t \in [0, 2\pi]$ hat man $\gamma'(t) = (-r \sin t, r \cos t)$, daher $\lVert \gamma'(t) \rVert = r$ und
$$
L(\gamma) = \int_0^{2\pi} r \, dt = 2\pi r ,
$$
in Übereinstimmung mit elementarer Geometrie.
:::

::::teorema{#invarianza-della-lunghezza titolo="Invarianz der Länge bei Umparametrisierung"}
Wenn $\gamma$ und $\delta$ gleichwertige reguläre Kurven sind, dann $L(\gamma) = L(\delta)$. Die Länge ist also eine **geometrische Eigenschaft** der Kurve, unabhängig von der Parametrisierung und der Fahrtrichtung, und sie kann mit der bequemsten Parametrisierung berechnet werden.

:::dimostrazione
Lassen $\delta(u) = \gamma(\varphi(u))$ mit $\varphi : [c, d] \to [a, b]$ eine Änderung des Parameters und $\varphi' > 0$. Durch die **-Kettenregel** $\delta'(u) = \gamma'(\varphi(u))\, \varphi'(u)$, also $\lVert \delta'(u) \rVert = \lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u)$. Mit der Substitution $t = \varphi(u)$, $dt = \varphi'(u)\, du$, erhält man
$$
L(\delta) = \int_c^d \lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u) \, du
= \int_a^b \lVert \gamma'(t) \rVert \, dt = L(\gamma).
$$
Im Fall $\varphi' < 0$ hat man $\lVert \delta'(u) \rVert = -\lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u)$ und die gleiche Substitution tauscht die Integrationsgrenzen, daher stornieren die beiden minus Vorzeichen und der **Schluss ändert sich nicht**.
:::
::::

:::attenzione
Die Formel misst den **Weg Weg Weg** durch Parametrierung,*nicht* die Länge der Stütze. Die Kurve $\gamma(t) = (\cos t, \sin t)$ auf $[0, 4\pi]$ durchquert den Einheitskreis zweimal und die Formel ergibt $4\pi$, das Doppelte der Länge der Spur. Die Gleichheit zwischen den beiden Mengen ist bei einfachen **Kurven gewährleistet**.
:::

## Bogenlängenparameter

:::definizione{#ascissa-curvilinea titolo="Bogenlängenparameter"}
$\gamma : [a, b] \to \mathbb{R}^n$ soll regulär sein. Die Funktion **arc length** ist
$$
s(t) = \int_a^t \lVert \gamma'(\tau) \rVert \, d\tau , \qquad t \in [a, b],
$$
Das heißt, die Länge des Bogens von der Anfangszeit bis zur Zeit $t$ durchquert. Durch das fundamentale Theorem des Kalküls $s'(t) = \lVert \gamma'(t) \rVert > 0$, daher $s$ ist streng erhöht und invertible von $[a, b]$ auf $[0, L(\gamma)]$. Die Reparametrisierung $\tilde{\gamma}(s) = \gamma(t(s))$, wo $t(s)$ die Umkehrung ist, wird die **arc Länge Parametrisierung** genannt und hat eine Geschwindigkeit von konstanter Größenordnung gleich $1$: Der Parameter fällt mit der Strecke entlang der Kurve. Der Ausdruck $ds = \lVert \gamma'(t) \rVert \, dt$ ist das **Länge-Element** und gibt seinen Namen dem Symbol $ds$ in den Kurvenintegralen an.
:::

:::esempio
Für den Kreis von Radius $r$, $\gamma(t) = (r\cos t, r\sin t)$, hat man $\lVert \gamma'(t) \rVert = r$, also $s(t) = rt$ und $t(s) = \dfrac{s}{r}$. Die Lichtbogenlänge Parametrisierung ist
$$
\tilde{\gamma}(s) = \left( r\cos \frac{s}{r},\; r\sin \frac{s}{r} \right), \qquad s \in [0, 2\pi r],
$$
und in der Tat $\lVert \tilde{\gamma}'(s) \rVert = 1$ für *alle* $s$.
:::

## Kurvenintegrale erster Art

:::definizione{#integrale-prima-specie titolo="Kurvenintegral erster Art"}
$\gamma : [a, b] \to \mathbb{R}^n$ eine normale Kurve und $f$ eine skalare Funktion stetig auf der Spur von $\gamma$ sein. Das **Kurvenintegral der ersten Art** von $f$ entlang $\gamma$ ist
$$
\int_\gamma f \, ds = \int_a^b f(\gamma(t))\, \lVert \gamma'(t) \rVert \, dt .
$$
Wenn $\gamma$ stückweise regulär ist, ist das Integral die Summe der Integrale über die einzelnen Stücke. Die Berechnung folgt immer dem gleichen Schema: man ersetzt die Komponenten der Parametrisierung in die Funktion, berechnet $\lVert \gamma'(t) \rVert$ und integriert $t$. Für $f = 1$ gibt das Integral die Länge der Kurve zurück. Mit der gleichen Änderung der Variablen für die Länge verwendet man überprüft, dass die Integral **nicht von der Parametrisierung** unter den gleichwertigen ausgewählt hängt.
:::

:::esempio
Wir berechnen $\displaystyle\int_\gamma y \, ds$ auf dem Segment $\gamma(t) = (t, 2t)$, $t \in [0, 1]$, das den Ursprung auf den Punkt $(1, 2)$ verbindet. Da $\gamma'(t) = (1, 2)$ und $\lVert \gamma'(t) \rVert = \sqrt{5}$ erhalten Sie
$$
\int_\gamma y \, ds = \int_0^1 2t \cdot \sqrt{5} \, dt = \sqrt{5}.
$$
:::

:::definizione{#massa-e-baricentro titolo="Masse und Schwerpunkt eines Drahts"}
Ein Werkstoffdraht wird durch eine reguläre Kurve in den Abschnitten $\gamma$ mit einer linearen Dichte $\delta(P) \geq 0$, stetig auf der Stütze beschrieben. Die **Masse** des Drahtes ist
$$
m = \int_\gamma \delta \, ds ,
$$
und das **Massenzentrum** ist der Punkt $G = (\bar{x}, \bar{y})$ mit Koordinaten
$$
\bar{x} = \frac{1}{m} \int_\gamma x\, \delta \, ds , \qquad
\bar{y} = \frac{1}{m} \int_\gamma y\, \delta \, ds ,
$$
mit der analogen dritten Koordinaten für Raumkurven. Wenn der Draht homogen ist, d.h. $\delta$ konstant ist, wird die Dichte abgebrochen und die Koordinaten werden $\bar{x} = \dfrac{1}{L} \displaystyle\int_\gamma x \, ds$, mit $L$ die Länge der Kurve. Die Masse eines Drahtes gehört nicht *im Allgemeinen* zur Spur: für einen homogenen Halbkreis liegt er auf der Symmetrieachse, im Inneren des Bogens.

::grafico{xmin=-1.6 xmax=1.6 ymin=-0.4 ymax=1.4 uguale=1 curve="cos(t),sin(t),0,3.1416" punti="0,0.6366,pieno,G" titolo="Eine homogene Halbkreis: Der Schwerpunkt $G$ gehört zur Symmetrieachse und nicht zum Bogen"}

:::

:::osservazione
Symmetrien vereinfachen die Berechnung des Massenzentrums. Ist die Spur eines homogenen Drahtes symmetrisch gegenüber einer Linie, so gehört der Massenschwerpunkt **zu dieser Linie**, da im Integral die symmetrischen Beiträge der Koordinatenorthogonal zur Linie absagen. In Übungen ist es praktisch, die Symmetrien zu identifizieren, bevor die Integrale eingerichtet werden.
:::

## Kurvenintegrale zweiter Art

:::definizione{#campo-vettoriale titolo="Vektorfeld"}
Ein **Viktorfeld** von $A \subseteq \mathbb{R}^2$ ist eine Funktion $F : A \to \mathbb{R}^2$, $F(x, y) = \bigl( F_1(x, y),\, F_2(x, y) \bigr)$, die einen Vektor an jedem Punkt verbindet; im Raum hat das Feld drei Komponenten. Das Feld ist stetig (oder der Klasse $C^1$), wenn seine Komponenten sind. Das Referenzobjekt ist ein Kraftfeld: an jedem Punkt des Raumes wirkt eine Potenz, die vom Punkt abhängt, wie das Gravitationsfeld.
:::

:::definizione{#integrale-seconda-specie titolo="Kurvenintegral zweiter Art und Arbeit"}
$\gamma : [a, b] \to \mathbb{R}^n$ eine normale Kurve und $F$ ein Vektorfeld stetig auf der Spur von $\gamma$ sein. Das **Kurvenintegral der zweiten Art** von $F$ entlang $\gamma$ ist
$$
\int_\gamma F \cdot d\gamma = \int_a^b F(\gamma(t)) \cdot \gamma'(t) \, dt ,
$$
wenn der Punkt das skalare Produkt bezeichnet; in der Ebene ist der Integrand $F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t)$. Für eine stückweise reguläre Kurve werden die Beiträge der Stücke hinzugefügt. Wenn $F$ ein Kraftfeld ist, ist das Integral das **Werk**, das durch das Feld auf dem Punkt, der entlang der Kurve verläuft, durchgeführt wird: In jedem Augenblick *nur* zählt die Komponente der Kraft in Bewegungsrichtung, und in der Tat ist das Integral das skalare Produkt von Kraft und Geschwindigkeit.
:::

:::definizione{#forma-differenziale titolo="Schreibweise mit Differentialformen"}
Der Ausdruck $\omega = F_1 \, dx + F_2 \, dy$ wird die **differenzielle Form** genannt, die mit dem Feld $F = (F_1, F_2)$ verbunden ist, und das Integral der zweiten Art wird auch geschrieben
$$
\int_\gamma F_1 \, dx + F_2 \, dy = \int_a^b \bigl( F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t) \bigr) \, dt ,
$$
mit dem Zusatzbegriff $F_3\, dz$ im Raum. Die Notation erinnert an die Berechnungsregel, da $dx$ durch $x'(t)\, dt$ und $dy$ durch $y'(t)\, dt$ ersetzt wird. Es ist die Notation, die in **Greens Satz** und in der Studie von **genauen Formen** verwendet wird, für die wir auf die folgenden Kapitel verweisen.
:::

:::esempio
Wir berechnen die Arbeit des Feldes $F(x, y) = (y, x)$ entlang des Segments $\gamma(t) = (t, t)$, $t \in [0, 1]$. Da $\gamma'(t) = (1, 1)$ und $F(\gamma(t)) = (t, t)$ erhalten Sie
$$
\int_\gamma F \cdot d\gamma = \int_0^1 (t \cdot 1 + t \cdot 1) \, dt = \int_0^1 2t \, dt = 1 .
$$
:::

:::osservazione
Die beiden Arten von Integralen sind durch den **unit Tangent Vektor** verbunden. Da $\gamma'(t) = \lVert \gamma'(t) \rVert \, T(t)$, hat es
$$
\int_\gamma F \cdot d\gamma = \int_a^b \bigl( F(\gamma(t)) \cdot T(t) \bigr) \lVert \gamma'(t) \rVert \, dt = \int_\gamma (F \cdot T) \, ds ,
$$
Das Integral der zweiten Art ist daher das Integral der ersten Art der **tangentialen Komponente** des Feldes. Die Abhängigkeit von der Fahrtrichtung tritt durch $T$ ein, die mit der Orientierung das Vorzeichen ändert.

::grafico{xmin=-1 xmax=3 ymin=-0.4 ymax=3.4 uguale=1 curve="t,t^2,-0.6,1.8" vettori="1,1,0,2,F;1,1,2,3,γ′(1);1,1,1.2,1.4" segmenti="0,2,1.2,1.4" punti="1,1" titolo="Zum Beispiel, Feld $F(x, y) = (-y, x)$ in Punkt $(1, 1)$ der Parabel $\gamma(t) = (t, t^2)$: Im Integral der zweiten Art zählt nur die Projektion von $F$ auf die Tangente Richtung, grau"}

:::

## Orientierung und Vorzeichen der Integrale

:::osservazione{#orientazione-e-segno titolo="Abhängigkeit von der Orientierung"}
Die beiden Arten von Integral reagieren unterschiedlich auf eine Änderung der Ausrichtung.

- Das Integral der ersten Art ist **invariant** unter Reparametrisierungen,*even* mit einer Richtungsänderung: der Integrand enthält die Stärke $\lVert \gamma'(t) \rVert$, die vom Vorzeichen $\varphi'$ nicht beeinflusst wird, und dieselbe Änderung der für die Länge gesehenen Variable gilt. Insbesondere $\displaystyle\int_{-\gamma} f \, ds = \int_\gamma f \, ds$: Die Masse eines Drahtes hängt nicht von der Richtung ab, in der es durchquert wird.
- Das Integral der zweiten Art **wechselt das Vorzeichen** auf der umgekehrten Kurve: das Integrand enthält den Vektor $\gamma'(t)$, der mit der Richtung der Reise umgekehrt wird, also $\displaystyle\int_{-\gamma} F \cdot d\gamma = -\int_\gamma F \cdot d\gamma$. Die Arbeit, die das Feld entlang des umgekehrten Pfades durchführt, ist das Negativ der Arbeit entlang des Vorwärtspfades.

Aus diesem Grund wird ein Integral der zweiten Art auf eine **orientierte Kurve** zugeordnet: die Anweisung der Übung gibt die Richtung an, zum Beispiel durch Angabe des Anfangs- und des Endpunktes oder der Gegenuhrzeigersinnrichtung auf eine geschlossene Kurve.
:::
