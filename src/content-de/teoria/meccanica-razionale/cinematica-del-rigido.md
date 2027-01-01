---
titolo: "Kinematik des starren Körpers"
sommario: "Geschwindigkeitsverteilung im starren Körper und Winkelgeschwindigkeit, Einteilung momentaner Bewegungen mithilfe der kinematischen Invariante und der Schraubachse nach Mozzi, Momentanpol, Rast- und Gangpolbahn sowie Rollbedingungen."
---

## Starrheitsbedingung und momentaner Bewegungszustand

:::definizione{#corpo-rigido titolo="Starrer Körper und Starrheitsbedingung"}
Ein **starrer Körper** ist ein System von Massenpunkten, bei dem der Abstand zwischen je zwei Punkten während der Bewegung konstant bleibt. Die **Starrheitsbedingung** lautet für jedes Punktepaar $P$ und $Q$ des Körpers:
$$
|P - Q| = \text{konstant} .
$$
Die Bindung reduziert die Anzahl der Parameter, die für die Anordnung der Konfiguration benötigt werden, stark, weil sechs Zahlen ausreichen, um die Position eines freien starren Körpers im Raum zu fixieren, drei für die Position eines seiner Punkte und drei für die Ausrichtung, während in der Ebene drei genügen. Die Klassifizierung von Zwängen und die Zählung der Freiheitsgrade sind im Thema über Bindungen und Lagrange-Koordinaten zu sehen; worauf es hier ankommt, ist die kinematische Konsequenz, das heißt die Form, die die Bindung dem Geschwindigkeitsfeld auferlegt.
:::

:::definizione{#atto-di-moto titolo="Momentaner Bewegungszustand"}
Der **Bewegungszustand** eines starren Körpers zum Zeitpunkt $t$ ist das Feld, das mit jedem Punkt $P$ des Körpers seine Geschwindigkeit $\vec{v}_P(t)$ zu diesem Zeitpunkt verbindet. Der Bewegungszustand betrifft einen einzigen Augenblick, daher können zwei verschiedene Bewegungen den gleichen Bewegungszustand in einem Augenblick haben.

Es wird eine feste Referenz $(O; x, y, z)$ mit $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ und **solidale Referenz** mit dem Körper $(\Omega; \xi, \eta, \zeta)$ gewählt, deren Verläufe $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ von der Zeit abhängig sind, da sie sich mit dem Körper bewegen. Ein Punkt $P$ des Körpers hat konstante Koordinaten in der solidarischen Referenz, also
$$
P - \Omega = \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3
$$
mit $\xi_P$, $\eta_P$, $\zeta_P$ unabhängig von der Zeit. Die gesamte Kinematik des starren Körpers wird durch Differenzierung dieses Ausdrucks gewonnen.

::struttura{poligoni="0,0 3,0.4 3.6,2 2,3 0.3,2.2" punti="1.2,1.2,Ω;2.8,2.2,P" frecce="1.2,1.2,2.4,0.5,v_Ω;2.8,2.2,4.1,2.6,v_P;1.2,1.2,1.7,2.6,ω" titolo="Die momentane Bewegung ordnet jedem Körperpunkt seine Geschwindigkeit im betrachteten Augenblick zu"}
:::

:::teorema{#rigidita-differenziale titolo="Differenzialform der Starrheitsbedingung"}
Für jedes Paar von Punkten $P$ und $Q$ eines starren Körpers
$$
(P - Q) \cdot (\vec{v}_P - \vec{v}_Q) = 0 .
$$
Die Bedingung folgt, indem sie sich hinsichtlich der Zeit die Gleichheit $|P - Q|^2 = \text{konstant}$, seit $\dfrac{d}{dt}\,|P-Q|^2 = 2\,(P-Q) \cdot (\vec{v}_P - \vec{v}_Q)$ unterscheidet. Die Relativgeschwindigkeit von zwei Punkten eines starren Körpers ist daher orthogonal zur Linie, die sie verbindet, und dies ist die kinematische Art zu sagen, dass ihre Entfernung konstant bleibt.
:::

:::teorema{#equiproiettivita titolo="Gleichheit der Geschwindigkeitsprojektionen"}
$P$ und $Q$ sollen zwei Punkte eines starren Körpers sein und $\hat{u} = \dfrac{P-Q}{|P-Q|}$ den Einheitsvektor der Linie sein, die sie verbindet. Dann gilt
$$
\vec{v}_P \cdot \hat{u} = \vec{v}_Q \cdot \hat{u} ,
$$
Das heißt, die Geschwindigkeiten von zwei Punkten haben die *gleiche* Komponente entlang der Linie, die sie verbindet. Die Gleichheit ergibt sich aus der unterschiedlichen Form der Starrheitsbedingung, wenn sie durch $|P-Q|$ geteilt wird. Die Equiprojektivität bietet die schnellste Prüfung eines bestimmten Geschwindigkeitsfeldes, da jeder starre Bewegungszustand es für *jedes* Punktepaar erfüllt; in den Übungen wird es als letzte Prüfung der berechneten Geschwindigkeiten verwendet.

::struttura{nodi="A,0,0;B,5,2.5" aste="A-B" punti="0,0;5,2.5" frecce="0,0,0.8,2.2,v_A;5,2.5,7.65,1,v_B" tratteggi="0.8,2.2 1.52,0.76;7.65,1 6.52,3.26" etichette="0.95,0.1,p;5.95,2.6,p" titolo="Die Projektionen $p$ von $\vec{v}_A$ und $\vec{v}_B$ auf die Gerade $AB$ sind gleich"}
:::

## Die Grundgleichung der Starrkörperkinematik

:::richiamo{titolo="Kreuzprodukt"}
Das Kreuzprodukt $\vec{a} \wedge \vec{b}$ von zwei Vektoren, die den Winkel $\varphi$ bilden, ist orthogonal zu beiden, hat den Betrag $ab\sin\varphi$ und die Richtung, die durch die rechte Regel gegeben wird. Es verschwindet, wenn und nur, wenn die beiden Vektoren parallel sind, es ist antisymmetrisch, $\vec{b} \wedge \vec{a} = -\,\vec{a} \wedge \vec{b}$, und es ist distributiv in Bezug auf die Addition. Außerdem ist die Identität
$$
\vec{a} \wedge (\vec{b} \wedge \vec{c}) = (\vec{a} \cdot \vec{c})\,\vec{b} - (\vec{a} \cdot \vec{b})\,\vec{c} .
$$
Siehe das Thema Vektoren im Raum in Linear Algebra.
:::

:::richiamo{titolo="Einer schiefsymmetrischen Matrix zugeordneter Vektor"}
$\mathbb{A}$ sei eine $3 \times 3$ antisymmetrische Matrix, das heißt, mit $\mathbb{A}^T = -\mathbb{A}$. Dann gibt es einen einzigartigen Vektor $\vec{w}$, so dass $\mathbb{A}\,\vec{u} = \vec{w} \wedge \vec{u}$ für jeden $\vec{u} \in \mathbb{R}^3$, und seine Komponenten sind
$$
\vec{w} = (-a_{23},\; a_{13},\; -a_{12}) .
$$
Siehe das Thema auf Matrizen und lineare Karten von Linear Algebra.
:::

::::teorema{#formula-fondamentale titolo="Grundgleichung der Starrkörperkinematik"}
Lassen Sie einen starren Körper in Bewegung gegeben werden und $\Omega$ einer seiner Punkte sein. Dann gibt es in jedem Augenblick einen Vektor $\vec{\omega}$, der **Winkelgeschwindigkeit** des Körpers genannt wird, so dass für jeden Punkt $P$ des Körpers
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) .
$$
Der Vektor $\vec{\omega}$ ist vom Augenblick, aber nicht vom Punkt $\Omega$ abhängig, der als Referenz gewählt wird. Die Formel besagt, dass der Bewegungszustand eines starren Körpers nur von zwei Vektoren bestimmt wird, nämlich von der Geschwindigkeit eines seiner Punkte und der Winkelgeschwindigkeit, also von sechs Zahlen: Die Geschwindigkeit aller anderen Punkte wird durch ein Kreuzprodukt ermittelt. Bei Flugzeugproblemen setzt man $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, wobei $\vartheta$ der Winkel ist, den eine Linie mit der $x$-Achse am Körper bildet, wobei der gegen den Uhrzeigersinn positiv ist.

:::dimostrazione
Die Idee ist, den Ausdruck von $P - \Omega$ in der beigefügten Basis zu differenzieren und die Orthonormalität der Basis zu nutzen, um eine antisymmetrische Matrix zu erkennen.

Man beginnt mit
$$
P - \Omega = \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3 ,
$$
wo die drei Koordinaten konstant sind. Unterschiedlich in Bezug auf die Zeit, die man erhält
$$
\vec{v}_P - \vec{v}_\Omega = \xi_P\,\dot{\hat{e}}_1 + \eta_P\,\dot{\hat{e}}_2 + \zeta_P\,\dot{\hat{e}}_3 .
$$
Betrachten wir jetzt die neun Zahlen $a_{ij} = \hat{e}_i \cdot \dot{\hat{e}}_j$. Die Basis ist in jedem Augenblick orthonormal, daher ist $\hat{e}_i \cdot \hat{e}_j$ konstant und seine Ableitung verschwindet:
$$
\dot{\hat{e}}_i \cdot \hat{e}_j + \hat{e}_i \cdot \dot{\hat{e}}_j = 0 ,
\qquad \text{also} \qquad
a_{ji} + a_{ij} = 0 .
$$
Die Matrix $\mathbb{A} = (a_{ij})$ ist daher antisymmetrisch, und durch das zurückgerufene Ergebnis gibt es einen einzigartigen Vektor $\vec{\omega}$, so dass $\mathbb{A}\,\vec{u} = \vec{\omega} \wedge \vec{u}$ für jeden $\vec{u}$, die Komponenten auf die beigefügte Basis verwiesen. $\dot{\hat{e}}_j$ auf dieser Grundlage aufgelöst werden, erhält man $\dot{\hat{e}}_j = \sum_i a_{ij}\,\hat{e}_i$, d. h. die $j$-te Spalte von $\mathbb{A}$; daher
$$
\dot{\hat{e}}_j = \mathbb{A}\,\hat{e}_j = \vec{\omega} \wedge \hat{e}_j
\qquad (j = 1, 2, 3) .
$$
Die Substitution in der Ausdrucksweise von $\vec{v}_P - \vec{v}_\Omega$ und unter Verwendung der Verteilung des kreuzseitigen Produkts erhält man
$$
\vec{v}_P - \vec{v}_\Omega = \vec{\omega} \wedge \big( \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3 \big) = \vec{\omega} \wedge (P - \Omega) ,
$$
die Forderung. Der Vektor $\vec{\omega}$ wurde allein aus der beigefügten Basis aufgebaut, daher hängt er nicht von der Ziffer $\Omega$ ab.
:::
::::

::::teorema{#unicita-omega titolo="Eindeutigkeit der Winkelgeschwindigkeit"}
Der Bewegungszustand eines starren Körpers, dessen Punkte nicht alle kollinear sind, soll gegeben werden. Wenn für jeden Punkt $P$ des Körpers
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega)
\qquad \text{und} \qquad
\vec{v}_P = \vec{v}_\Omega + \vec{\omega}\,' \wedge (P - \Omega) ,
$$
dann $\vec{\omega} = \vec{\omega}\,'$. Die Winkelgeschwindigkeit ist daher eine Menge des Bewegungszustandes und hängt nicht von dem angehängten Rahmen ab, der verwendet wird, um ihn einzuführen.

:::dimostrazione
Wenn man die beiden gleichen Punkte unterzieht, erhält man $(\vec{\omega} - \vec{\omega}\,') \wedge (P - \Omega) = \vec{0}$ für jeden Punkt $P$ des Körpers. Die Punkte des Körpers sind nicht alle kollinear, daher unter den Vektoren $P - \Omega$ gibt es zwei, die linear unabhängig sind. Der Vektor $\vec{\omega} - \vec{\omega}\,'$ ist dann parallel zu zwei unabhängigen Richtungen, und dies geschieht nur für den Nullvektor, also $\vec{\omega} = \vec{\omega}\,'$.
:::
::::

## Das Beschleunigungsfeld

::::teorema{#campo-accelerazioni titolo="Beschleunigung der Punkte eines starren Körpers"}
$\Omega$ und $P$ sollen zwei Punkte eines starren Körpers mit Winkelgeschwindigkeit $\vec{\omega}$ sein. Dann gilt
$$
\vec{a}_P = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) .
$$
Das Beschleunigungsfeld wird daher durch $\vec{a}_\Omega$, durch $\vec{\omega}$ und durch seine Ableitung $\dot{\vec{\omega}}$, die **Winkelbeschleunigung**, bestimmt. Die Formel wird jedes Mal benötigt, wenn die Gleichungen der Dynamik für einen anderen Punkt als den Mittelpunkt der Masse, zum Beispiel der Kontaktpunkt einer Walzscheibe geschrieben werden.

:::dimostrazione
Man unterscheidet die Grundformel in Bezug auf die Zeit. Der erste Begriff gibt $\vec{a}_\Omega$ und der zweite, durch die Regel für die Unterscheidung eines Kreuzprodukt, gibt
$$
\dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \frac{d}{dt}\,(P - \Omega) .
$$
Die Ableitung von $P - \Omega$ ist $\vec{v}_P - \vec{v}_\Omega$, das nach der Grundformel $\vec{\omega} \wedge (P - \Omega)$ entspricht. Die Stelle, die man erhält, erhält die These.
:::
::::

:::osservazione{#accelerazioni-nel-piano titolo="Der ebene Fall"}
In einer ebenen Bewegung hat man $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ und der Vektor $P - \Omega$ gehört zur Ebene $Oxy$, daher ist er orthogonal bis $\vec{\omega}$. In der Identität des Vektor-Dreifach-Produkts verschwindet der Term $\vec{\omega} \cdot (P - \Omega)$, daher
$$
\vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) = -\,\dot{\vartheta}^{\,2}\,(P - \Omega)
$$
und die Beschleunigung Formel wird
$$
\vec{a}_P = \vec{a}_\Omega + \ddot{\vartheta}\,\hat{k} \wedge (P - \Omega) - \dot{\vartheta}^{\,2}\,(P - \Omega) .
$$
Der zweite Begriff ist orthogonal zu $P - \Omega$ und der dritte wird von $P$ in Richtung $\Omega$ gerichtet, daher erkennt man den tangentialen Begriff und den zentripetalen Begriff der kreisförmigen Bewegung von $P$ um $\Omega$, behandelt im Thema auf der Kinematik von dem Punkt.
:::

## Kinematische Invariante und Satz von Mozzi

:::definizione{#invariante-cinematico titolo="Kinematische Invariante"}
Der **kinematische Invariant** eines starren Bewegungszustandes ist die Zahl
$$
I = \vec{\omega} \cdot \vec{v}_P ,
$$
die nicht von der Ziffer $P$ des Körpers abhängt. Tatsächlich für zwei Punkte $P$ und $\Omega$ des Körpers
$$
\vec{\omega} \cdot \vec{v}_P = \vec{\omega} \cdot \vec{v}_\Omega + \vec{\omega} \cdot \big( \vec{\omega} \wedge (P - \Omega) \big) = \vec{\omega} \cdot \vec{v}_\Omega ,
$$
weil ein skalares Dreifachprodukt mit zwei gleichen Faktoren verschwindet. Die Invariante misst die Komponente der Geschwindigkeit entlang der Drehachse, so dass er sagt, ob der Körper neben dem Drehen $\vec{\omega}$ voranschreitet.
:::

::::teorema{#teorema-di-mozzi titolo="Satz von Mozzi"}
Lassen Sie einen starren Bewegungszustand mit $\vec{\omega} \neq \vec{0}$ gegeben werden und lassen Sie $\Omega$ ein Punkt des Körpers sein. Dann bilden die Punkte, deren Geschwindigkeit parallel zu $\vec{\omega}$ ist, eine Linie parallel zu $\vec{\omega}$, die **Mozzi-Achse** genannt wird, die durch den Punkt verläuft
$$
P^* = \Omega + \frac{\vec{\omega} \wedge \vec{v}_\Omega}{|\vec{\omega}|^2} ,
$$
und die gemeinsame Geschwindigkeit seiner Punkte ist
$$
\vec{v}_{\min} = \frac{I}{|\vec{\omega}|^2}\;\vec{\omega} .
$$
Für jeden anderen Punkt $P$ hat man $\vec{v}_P = \vec{v}_{\min} + \vec{\omega} \wedge (P - P^*)$, mit den beiden Termen orthogonal, also $|\vec{v}_P| \ge |\vec{v}_{\min}|$. Der allgemeinste Bewegungszustand eines starren Körpers ist daher die Summe einer Verschiebung entlang einer Achse und einer Rotation um dieselbe Achse, d.h. ein helicaler Bewegungszustand; die Zahl $p = \dfrac{I}{|\vec{\omega}|^2}$ ist der **Pitch** der Helix und entspricht dem Vortrieb pro Radiant der Rotation.

::struttura{linee="-0.4,0 3.6,0" tratteggi="0,1 0.18,1.01 0.34,0.86 0.46,0.59 0.55,0.22 0.59,-0.18 0.59,-0.55 0.55,-0.84 0.5,-1 0.45,-1.01 0.41,-0.86 0.41,-0.59 0.45,-0.22 0.54,0.18 0.66,0.55 0.82,0.84 1,1 1.18,1.01 1.34,0.86 1.46,0.59 1.55,0.22 1.59,-0.18 1.59,-0.55 1.55,-0.84 1.5,-1 1.45,-1.01 1.41,-0.86 1.41,-0.59 1.45,-0.22 1.54,0.18 1.66,0.55 1.82,0.84 2,1" punti="0.3,0,P*,centro" frecce="0.3,0,1,0,v_min;2.2,0,3.1,0,ω" etichette="3,-0.4,asse di Mozzi;2.15,1.2,P" riferimento=0 titolo="Auf der Schraubachse nach Mozzi haben die Punkte die Geschwindigkeit $\vec{v}_{\min}$ parallel zu $\vec{\omega}$. Ein Punkt $P$ außerhalb der Achse beschreibt eine Schraubenlinie"}

:::dimostrazione
Man sucht nach den Punkten $P$, für die $\vec{v}_P = \lambda\,\vec{\omega}$ für einige Nummer $\lambda$. Eine erste Überprüfung, dass $P^*$ einer von ihnen ist. Aus der Grundformel und aus der Identität des Vektors Dreifachprodukt
$$
\begin{aligned}
\vec{v}_{P^*} &= \vec{v}_\Omega + \vec{\omega} \wedge \frac{\vec{\omega} \wedge \vec{v}_\Omega}{|\vec{\omega}|^2} \\[6pt]
&= \vec{v}_\Omega + \frac{(\vec{\omega} \cdot \vec{v}_\Omega)\,\vec{\omega} - (\vec{\omega} \cdot \vec{\omega})\,\vec{v}_\Omega}{|\vec{\omega}|^2} \\[6pt]
&= \frac{I}{|\vec{\omega}|^2}\;\vec{\omega} ,
\end{aligned}
$$
Die Geschwindigkeit von $P^*$ ist also parallel zu $\vec{\omega}$ und entspricht $\vec{v}_{\min}$. Wenn dann $P = P^* + t\,\vec{\omega}$, man $\vec{\omega} \wedge (P - P^*) = \vec{0}$ und $\vec{v}_P = \vec{v}_{P^*}$ hat, hat die ganze Linie durch $P^*$ parallel zu $\vec{\omega}$ die gleiche Geschwindigkeit.

Es bleibt zu ausschließen, dass es andere Punkte gibt. $\vec{v}_P$ parallel zu $\vec{\omega}$ und $\vec{d} = P - P^*$ einstellen. Aus der Grundformel $\vec{v}_P = \vec{v}_{\min} + \vec{\omega} \wedge \vec{d}$ und der Vektor $\vec{\omega} \wedge \vec{d}$ ist orthogonal bis $\vec{\omega}$. Da $\vec{v}_P$ und $\vec{v}_{\min}$ parallel zu $\vec{\omega}$ sind, ist ihr Unterschied $\vec{\omega} \wedge \vec{d}$ parallel zu $\vec{\omega}$ und orthogonal zu $\vec{\omega}$, daher verschwindet er; dann ist $\vec{d}$ parallel zu $\vec{\omega}$ und $P$ liegt auf der Linie gefunden. Die Ungleichung $|\vec{v}_P| \ge |\vec{v}_{\min}|$ folgt aus dem Pythagoreen-Theorem, das auf die beiden orthogonalen Terme $\vec{v}_{\min}$ und $\vec{\omega} \wedge (P - P^*)$ angewendet wird.
:::
::::

:::osservazione{#atti-di-moto-notevoli titolo="Klassifikation momentaner Bewegungszustände"}
Mozzi's Satz, zusammen mit dem Wert des Invariants gelesen, gibt die drei möglichen Fälle für den Bewegungszustand eines starren Körpers in einem gegebenen Zeitpunkt.

- $\vec{\omega} = \vec{0}$: Alle Punkte haben die gleiche Geschwindigkeit $\vec{v}_\Omega$ und der Bewegungszustand ist **translational**. Die Mozzi-Achse ist nicht definiert.
- $\vec{\omega} \neq \vec{0}$ und $I = 0$: man hat $\vec{v}_{\min} = \vec{0}$, daher sind die Punkte der Mozzi-Achse in Ruhe und der Bewegungszustand ist **rotational**. Die Achse wird dann die Momentandrehachse genannt, und für jeden Punkt $\vec{v}_P = \vec{\omega} \wedge (P - P^*)$.
- $\vec{\omega} \neq \vec{0}$ und $I \neq 0$: Der Bewegungszustand ist **helisch**, mit Seillänge $p = \dfrac{I}{|\vec{\omega}|^2}$ und kein Ruhepunkt.

In einem starren Körper mit einem festen Punkt $\Omega$ ist die Geschwindigkeit von $\Omega$ Null, also $I = 0$ und der Bewegungszustand ist rotierend in jedem Augenblick, und die Momentandrehachse durchläuft den festen Punkt. Dies ist der Fall der Bewegungen, die im Thema über die Dynamik des starren Körpers mit Eulers Gleichungen untersucht wurden.
:::

## Ebene Starrkörperbewegung und Momentanpol

:::definizione{#moto-rigido-piano titolo="Ebene Starrkörperbewegung"}
Eine starre Bewegung ist **Plan**, wenn es eine feste Ebene, die als $Oxy$, so dass jeder Punkt des Körpers bewegt sich in einer parallelen Ebene zu ihr. In einer ebenen Bewegung sind die Geschwindigkeiten parallel zu $Oxy$ und die Winkelgeschwindigkeit ist orthogonal zur Ebene:
$$
\vec{\omega} = \dot{\vartheta}\,\hat{k} ,
$$
wobei $\vartheta$ der Winkel zwischen einer Linie am Körper und der $x$-Achse ist, positiv gegen den Uhrzeigersinn. Der kinematische Invariant ist dann $I = \vec{\omega} \cdot \vec{v}_P = 0$, weil $\vec{\omega}$ orthogonal zu allen Geschwindigkeiten ist; daher ist ein ebener starrer Bewegungszustand entweder translational oder rotationsförmig. Die Bewegung der Ebene ist der Fall der Prüfung Übungen mit Stäben, Scheiben und Platten in der vertikalen Ebene, und alles reduziert sich auf die Untersuchung der Funktion $\vartheta(t)$ und der Bewegung eines Punktes.
:::

::::teorema{#centro-di-istantanea-rotazione titolo="Momentanpol"}
Lassen Sie einen ebenen starren Bewegungszustand mit $\dot{\vartheta} \neq 0$ gegeben werden und lassen Sie $\Omega$ ein Punkt des Körpers sein. Dann existiert ein und nur ein Punkt $C$ der Ebene der Bewegung mit Nullgeschwindigkeit, genannt das **instantane Drehzentrum**, gegeben durch
$$
C = \Omega + \frac{\hat{k} \wedge \vec{v}_\Omega}{\dot{\vartheta}} ,
$$
und für jeden Punkt $P$ des Körpers
$$
\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C) .
$$
$\vec{v}_P$ ist insbesondere orthogonal zum Segment $CP$ und hat den Betrag $|\dot{\vartheta}|\,|P - C|$. Das momentane Rotationszentrum reduziert daher die Berechnung der Geschwindigkeiten auf die einer kreisförmigen Bewegung, denn sobald $C$ gefunden wurde, wird jede Geschwindigkeit als Produkt von $|\dot{\vartheta}|$ durch den Abstand von $C$, mit der Richtung orthogonal zum Verbindungssegment, erhalten. Der Punkt $C$ gehört zur Ebene, die am Körper befestigt ist und außerhalb des materiellen Körpers fallen kann.

:::dimostrazione
Der Momentanpol ist der Schnittpunkt der Mozzi-Achse mit der Ebene der Bewegung, weil die Invarianz verschwindet und die Achse orthogonal bis $Oxy$ ist; sie wird jedoch direkt erhalten. Man sucht $C$ mit $\vec{v}_C = \vec{0}$ und setzt $\vec{d} = C - \Omega$, einen Vektor der Ebene $Oxy$. Die Grundformel gibt
$$
\vec{0} = \vec{v}_\Omega + \dot{\vartheta}\,\hat{k} \wedge \vec{d} .
$$
Eine vervielfacht sich links von $\hat{k}$ im Sinne des Kreuzprodukts und nutzt die Identität des Vektor-Dreifach-Produkts mit $\hat{k} \cdot \vec{d} = 0$:
$$
\hat{k} \wedge (\hat{k} \wedge \vec{d}) = (\hat{k} \cdot \vec{d})\,\hat{k} - (\hat{k} \cdot \hat{k})\,\vec{d} = -\,\vec{d} .
$$
Daraus folgt, dass $\vec{0} = \hat{k} \wedge \vec{v}_\Omega - \dot{\vartheta}\,\vec{d}$, und seit $\dot{\vartheta} \neq 0$ erhält man $\vec{d} = \dfrac{\hat{k} \wedge \vec{v}_\Omega}{\dot{\vartheta}}$, das ist der angekündigte Ausdruck. Der so ermittelte Punkt ist einzigartig, weil $\vec{d}$ die einzige Lösung der Gleichung ist. Schließlich, das Schreiben der grundlegenden Formel mit Pol $C$ und $\vec{v}_C = \vec{0}$ erhält man $\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C)$.
:::
::::

:::osservazione{#costruzione-del-centro titolo="Konstruktion des Momentanpols"}
Aus dem Verhältnis $\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C)$ folgt, dass $C$ durch $P$ orthogonal bis $\vec{v}_P$ zur Linie gehört. Die Richtungen der Geschwindigkeiten von zwei Punkten $A$ und $B$ kennend, ist das Zentrum daher der Schnittpunkt der Linie durch $A$ orthogonal bis $\vec{v}_A$ mit der Linie durch $B$ orthogonal bis $\vec{v}_B$. Bei den Problemen werden die Richtungen von den Bindungen abgelesen: ein Punkt auf einer Führung hat Geschwindigkeit parallel zur Führung, ein Punkt, der zum Boden klappbar ist, ist in Ruhe und fällt mit der Mitte zusammen, ein Körper, der ohne Abrutschen auf einer festen Führung rollt, hat die Mitte an des Berührpunkts.

Die beiden Linien orthogonal zu den Geschwindigkeiten können sich auch als parallel und deutlich erweisen. In diesem Fall sind die Geschwindigkeiten von $A$ und $B$ parallel zueinander, und durch die Gleichprojektivität sind sie gleich, daher $\dot{\vartheta} = 0$ und der Bewegungszustand ist translational; in diesem Fall sagt man, dass der Momentanpol in Unendlichkeit ist, in der Richtung orthogonal zu den Geschwindigkeiten.

::struttura{nodi="A,0,0;B,4.5,1.6" aste="A-B" punti="0,0;4.5,1.6;2.2,-2.2,C,centro" frecce="0,0,1.2,1.2,v_A;4.5,1.6,6.57,0.35,v_B" tratteggi="0,0 2.2,-2.2;4.5,1.6 2.2,-2.2" titolo="Der Momentanpol $C$ ist der Schnittpunkt der Senkrechten auf $\vec{v}_A$ und $\vec{v}_B$"}
:::

:::esempio{#esempio-guide-ortogonali titolo="Stab mit Enden auf zwei orthogonalen Führungen"}
Eine $AB$ Stange der Länge $\ell$ hat die extreme $A$ auf einer horizontalen Führung und die extreme $B$ auf einer vertikalen Führung und bildet mit der Horizontalen den Winkel $\vartheta$. Dann gilt
$$
A - O = \ell\cos\vartheta\;\hat{\imath} ,
\qquad
B - O = \ell\sin\vartheta\;\hat{\jmath} ,
$$
$\vec{v}_A = -\,\ell\dot{\vartheta}\sin\vartheta\;\hat{\imath}$ und $\vec{v}_B = \ell\dot{\vartheta}\cos\vartheta\;\hat{\jmath}$. Die Geschwindigkeit von $A$ ist horizontal und die von $B$ ist vertikal, daher ist der Momentanpol der Schnittpunkt der vertikalen Linie durch $A$ mit der horizontalen Linie durch $B$:
$$
C - O = \ell\cos\vartheta\;\hat{\imath} + \ell\sin\vartheta\;\hat{\jmath} .
$$
Die Entfernung $|A - C| = \ell\sin\vartheta$ multipliziert mit $|\dot{\vartheta}|$ gibt $|\vec{v}_A|$ zurück, wie es muss. Die Stange gehört zur befestigten Ebene, in der $C$ der vierte Scheitel des Rechtecks $OACB$ ist und die Winkelgeschwindigkeit des Stabes $\vec{\omega} = -\,\dot{\vartheta}\,\hat{k}$ ist, denn wenn $\vartheta$ den Endpunkt $B$ erhöht, steigt und der Stab im Uhrzeigersinn dreht.

::struttura{nodi="A,2.6,0;B,0,1.5" aste="A-B" linee="-0.3,0 3.4,0;0,-0.3 0,2.3" punti="2.6,0;0,1.5;2.6,1.5,C,centro" frecce="2.6,0,1.7,0,v_A;0,1.5,0,2.1,v_B" tratteggi="2.6,0 2.6,1.5;0,1.5 2.6,1.5" etichette="2.15,0.22,ϑ" riferimento=0 titolo="Stab zwischen zwei orthogonalen Führungen. Der Momentanpol $C$ vervollständigt das Rechteck $OACB$"}
:::

## Rastpolbahn und Gangpolbahn

:::definizione{#base-e-rulletta titolo="Rastpolbahn und Gangpolbahn"}
In einer ebenen starren Bewegung mit $\dot{\vartheta} \neq 0$ ändert sich der Momentanpol von sofort zu sofort. Die Kurve, die $C$ in der festen Ebene beschrieben wird, wird als **fixed centrode**oder Space centrode bezeichnet; die Kurve, die $C$ in der Ebene beschrieben wird, die am Körper befestigt ist, wird als**moving centrode** oder Body centrode bezeichnet. Die feste Zentrode wird durch Schreiben der Koordinaten $x_C$, $y_C$ als Funktionen des Parameters, der die Konfiguration lokalisiert und den Parameter eliminiert, die bewegte Zentrode wird durch Rechnen der Koordinaten $\xi_C$, $\eta_C$ von $C$ im angeschlossenen Rahmen und die Beseitigung des gleichen Parameters erhalten.
:::

:::richiamo{titolo="Addition von Geschwindigkeiten"}
Bei einem bewegten Rahmen ist die Absolutgeschwindigkeit eines Punktes die Summe der Führungsgeschwindigkeit und der Relativgeschwindigkeit:
$$
\vec{v}_a = \vec{v}_\tau + \vec{v}_r .
$$
Es wird auf das Thema der Filmtheorie des Punktes und die damit verbundenen Bewegungen verwiesen.
:::

::::teorema{#rotolamento-rulletta titolo="Die Gangpolbahn rollt ohne Gleiten auf der Rastpolbahn ab"}
In einer ebenen starren Bewegung mit $\dot{\vartheta} \neq 0$ tangieren die feste Zentrode und die bewegliche Zentrode an der Stelle $C$ und die Bewegung des Körpers wird durch Rollen des bewegten Zentrodes ohne Abrutschen auf der festen Zentrode erreicht.

:::dimostrazione
Betrachten Sie den geometrischen Punkt $C(t)$. Als Punkt des festen Zentroden hat er Geschwindigkeit $\vec{u}_b = \dfrac{dC}{dt}$, berechnet im raumfesten Bezugssystem. Als Punkt des bewegten Zentroden hat er eine Geschwindigkeit $\vec{u}_r$ in Bezug auf den angebrachten Rahmen. Der Satz über die Zusammensetzung der Geschwindigkeiten, der auf den geometrischen Punkt $C$ angewendet wird, ergibt
$$
\vec{u}_b = \vec{v}_\tau + \vec{u}_r ,
$$
wobei $\vec{v}_\tau$ die Geschwindigkeit des Punktes des Körpers ist, der zu diesem Zeitpunkt die Position $C$ einnimmt. Dieser Punkt ist der Momentanpol, also $\vec{v}_\tau = \vec{0}$ und $\vec{u}_b = \vec{u}_r$. Die beiden Kurven haben daher den gleichen Tangentialvektor am gemeinsamen Punkt $C$, daher sind sie Tangenten, und die Bogenlängen, die im gleichen Zeitintervall zurückgelegt werden, sind gleich, weil die Größen der beiden Geschwindigkeiten in jedem Augenblick zusammenfallen. Der Kontakt zwischen der bewegten Zentrode und der festen Zentrode erfolgt dann ohne Gleiten.
:::
::::

:::esempio{#esempio-base-rulletta titolo="Rast- und Gangpolbahn eines Stabs zwischen zwei orthogonalen Führungen"}
Für die Stange mit ihren Endpunkten auf den beiden orthogonalen Führungen hat man $C - O = \ell\cos\vartheta\;\hat{\imath} + \ell\sin\vartheta\;\hat{\jmath}$ gefunden, daher $x_C^2 + y_C^2 = \ell^2$, daher ist der **fixierte Zentrode** der Kreis mit Zentrum $O$ und Radius $\ell$.

Für die bewegte Zentrode nimmt man den befestigten Rahmen mit Ursprung bei $A$ und ersten Unit Vektor $\hat{e}_1 = \dfrac{B-A}{\ell}$, das heißt $\hat{e}_1 = -\cos\vartheta\;\hat{\imath} + \sin\vartheta\;\hat{\jmath}$ und $\hat{e}_2 = -\sin\vartheta\;\hat{\imath} - \cos\vartheta\;\hat{\jmath}$. Von $C - A = \ell\sin\vartheta\;\hat{\jmath}$ erhält man
$$
\xi_C = (C-A) \cdot \hat{e}_1 = \ell\sin^2\vartheta ,
\qquad
\eta_C = (C-A) \cdot \hat{e}_2 = -\,\ell\sin\vartheta\cos\vartheta .
$$
Dann $\xi_C^2 + \eta_C^2 = \ell^2\sin^2\vartheta = \ell\,\xi_C$, das heißt,
$$
\left( \xi_C - \frac{\ell}{2} \right)^{2} + \eta_C^{2} = \frac{\ell^2}{4} .
$$
Der **bewegte Zentrode** ist daher der Kreis mit Durchmesser $\ell$, dessen Mitte im Mittelpunkt der Stange liegt. Die Bewegung der Stange wird dadurch erreicht, dass ein Kreis von Radius $\dfrac{\ell}{2}$ innerhalb eines Kreises von Radius $\ell$ rollt.

::struttura{nodi="A,2.6,0;B,0,1.5" aste="A-B" linee="-0.4,0 3.3,0;0,-0.4 0,3.3;2.8,0.75 2.75,1.14 2.6,1.5 2.36,1.81 2.05,2.05 1.69,2.2 1.3,2.25 0.91,2.2 0.55,2.05 0.24,1.81 0,1.5 -0.15,1.14 -0.2,0.75 -0.15,0.36 0,0 0.24,-0.31 0.55,-0.55 0.91,-0.7 1.3,-0.75 1.69,-0.7 2.05,-0.55 2.36,-0.31 2.6,0 2.75,0.36 2.8,0.75" tratteggi="2.97,-0.42 2.99,-0.18 3,0.05 2.99,0.29 2.95,0.52 2.9,0.75 2.84,0.98 2.75,1.2 2.65,1.41 2.53,1.61 2.4,1.81 2.25,1.99 2.08,2.16 1.91,2.31 1.72,2.46 1.52,2.58 1.32,2.7 1.1,2.79 0.88,2.87 0.65,2.93 0.42,2.97 0.18,2.99 -0.05,3 -0.29,2.99 -0.52,2.95" punti="2.6,1.5,C,centro;1.3,0.75,M;0,0,O" etichette="0.35,3.2,base;1.2,-1.1,rulletta" riferimento=0 titolo="Rastpolbahn mit Radius $\ell$ und Gangpolbahn mit Radius $\dfrac{\ell}{2}$ berühren sich im Momentanpol $C$"}
:::

## Rollen ohne Gleiten

:::definizione{#rotolamento-senza-strisciamento titolo="Rollen ohne Gleiten"}
Zwei starre Körper, die an einem Punkt $C$ **roll ohne Abrutschen** in Berührung sind, wenn der Punkt des ersten Körpers und der Punkt des zweiten Körpers, der die Position $C$ belegt, in jedem Augenblick dieselbe Geschwindigkeit haben:
$$
\vec{v}_C^{\,(1)} = \vec{v}_C^{\,(2)} .
$$
Die Bedingung betrifft die Geschwindigkeiten der beiden Massenpunkte, die die Position $C$ im Moment einnehmen, während sich die geometrische Berührpunkt im Allgemeinen bewegt. Wenn der zweite Körper fixiert ist, wird der Zustand $\vec{v}_C^{\,(1)} = \vec{0}$, also $C$ ist der Momentanpol des ersten Körpers.
:::

:::teorema{#disco-su-guida-rettilinea titolo="Auf einer festen geraden Führung rollende Scheibe"}
Eine Platte mit Radius $R$ und Mitte $G$ rollt ohne zu kriechen auf einer festen horizontalen Führung, mit $G - O = s\,\hat{\imath} + R\,\hat{\jmath}$. Dann gilt
$$
\vec{\omega} = -\,\frac{\dot{s}}{R}\;\hat{k} ,
$$
und die Geschwindigkeit des Punkts $T$ diametral gegenüber dem Kontakt $\vec{v}_T = 2\dot{s}\;\hat{\imath}$ beträgt. Die erste Gleichheit ergibt sich aus der Bedingung $\vec{v}_C = \vec{0}$, die mit Hilfe der Grundformel geschrieben wurde. Einstellung $\vec{\omega} = \omega\,\hat{k}$ und $C - G = -R\,\hat{\jmath}$, hat man
$$
\vec{v}_C = \dot{s}\,\hat{\imath} + \omega\,\hat{k} \wedge (-R\,\hat{\jmath}) = (\dot{s} + \omega R)\,\hat{\imath} ,
$$
die verschwindet, wenn und nur, wenn $\omega = -\dfrac{\dot{s}}{R}$. Das Minuszeichen sagt, dass sich eine nach rechts vorrückende Scheibe im Uhrzeigersinn dreht. Die Geschwindigkeit von $T$ wird aus der gleichen Formel mit $T - G = R\,\hat{\jmath}$ und gleich doppelt so hoch wie die der Mitte, weil $T$ doppelt so weit von $C$ wie $G$ ist. Die Bedingung $\dot{s} = -\omega R$ integriert sich in $s = -R\vartheta + \text{konstant}$, mit $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, daher ist die Bindung des reinen Rollens auf einer geraden Führung holonom und die Scheibe hat einen einzigen Freiheitsgrad.

::struttura{cerchi="2,1,1" linee="-0.3,0 4.6,0" punti="2,1,G,baricentro;2,0,C,centro;2,2,T" frecce="2,1,2.9,1,v_G;2,2,3.8,2,v_T" coppie="1.4 0.5,-1,ω" titolo="Ohne Gleiten rollende Scheibe mit $\vec{v}_C = \vec{0}$ und $|\vec{v}_T| = 2\,|\vec{v}_G|$"}
:::

:::attenzione
Der Kontaktpunkt einer Scheibe, die ohne Rutschen rollt, hat Nullgeschwindigkeit, während ihre Beschleunigung nicht Null ist. Für die Scheibe, die auf der horizontalen Führung rollt, mit $\vec{a}_G = \ddot{s}\,\hat{\imath}$ und $\dot{\vec{\omega}} = -\dfrac{\ddot{s}}{R}\,\hat{k}$, ergibt die Beschleunigungsformel
$$
\vec{a}_C = \ddot{s}\,\hat{\imath} - \frac{\ddot{s}}{R}\,\hat{k} \wedge (-R\,\hat{\jmath}) - \frac{\dot{s}^{\,2}}{R^2}\,(-R\,\hat{\jmath}) = \frac{\dot{s}^{\,2}}{R}\;\hat{\jmath} ,
$$
von $C$ in Richtung Zentrum $G$. Eine Diskette, die mit konstanter Geschwindigkeit vorankommt, beschleunigt sich dann nichts in der Mitte und beschleunigt $\dfrac{\dot{s}^{\,2}}{R}$ in des Berührpunkts.
:::

## Eulersche Winkel und Poissonsche Formeln

:::definizione{#angoli-di-eulero titolo="Eulersche Winkel"}
Lassen Sie einen starren Körper mit einem festen Punkt $\Omega$ gegeben werden, und nehmen Sie den festen Rahmen $(\Omega; x, y, z)$ und den befestigten Rahmen $(\Omega; \xi, \eta, \zeta)$ mit Einheitsvektoren $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$. Wenn $\hat{e}_3 \neq \pm\hat{k}$, die beiden Ebenen $xy$ und $\xi\eta$ in einer Linie kreuzen, die **Linie der Knoten** genannt wird, mit Einheitsvektor
$$
\hat{N} = \frac{\hat{k} \wedge \hat{e}_3}{|\hat{k} \wedge \hat{e}_3|} .
$$
Die **Eulerwinkel** sind die folgenden drei Winkel.

- Die **Präzession** $\psi$, der Winkel zwischen $\hat{\imath}$ und $\hat{N}$, gemessen in der Ebene $xy$ um $\hat{k}$.
- Die **Anmutung** $\vartheta$, der Winkel zwischen $\hat{k}$ und $\hat{e}_3$, gemessen etwa $\hat{N}$.
- Die **-Prozent-Drehung** $\varphi$, der Winkel zwischen $\hat{N}$ und $\hat{e}_1$, gemessen in der Ebene $\xi\eta$ um $\hat{e}_3$.

Die drei Winkel lokalisieren die Ausrichtung des Körpers, und sie sind daher drei Lagrange-Koordinaten für einen starren Körper mit einem festen Punkt; die Konfiguration wird von der Ausgangsposition durch die Rotation von $\psi$ um $\hat{k}$ erreicht, dann die von $\vartheta$ über die Knotenlinie, dann die von $\varphi$ um $\hat{e}_3$.

::struttura{linee="0,0 3.2,0;0,0 0,2.8;0,0 -1.5,-1.1;0,0 1.1,2.3;0,0 2.6,-0.8" tratteggi="-1.5,-1.1 2.6,-0.8" punti="0,0,Ω" etichette="3.3,0.1,x;-1.9,-1.3,y;0.1,2.9,z;1.15,2.45,ζ;2.75,-0.85,N;0.45,0.5,ϑ;1.3,-0.35,ψ" riferimento=0 titolo="Knotenlinie $\hat{N}$, Nutationswinkel $\vartheta$ zwischen $z$ und $\zeta$ sowie Präzessionswinkel $\psi$ zwischen $x$ und $\hat{N}$"}
:::

:::teorema{#formule-di-poisson titolo="Poissonsche Formeln"}
$\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ sind die Vektoren eines Rahmens, der an einem starren Körper mit Winkelgeschwindigkeit $\vec{\omega}$ befestigt ist. Dann gilt
$$
\dot{\hat{e}}_i = \vec{\omega} \wedge \hat{e}_i
\qquad (i = 1, 2, 3) .
$$
Die Formeln folgen der Grundformel, die auf die Punkte $P_i = \Omega + \hat{e}_i$ angewendet wird, die Punkte des Körpers sind. Auf der einen Seite $\vec{v}_{P_i} = \vec{v}_\Omega + \vec{\omega} \wedge \hat{e}_i$, auf der anderen Seite $\vec{v}_{P_i} = \dfrac{d}{dt}\,(\Omega + \hat{e}_i) = \vec{v}_\Omega + \dot{\hat{e}}_i$; Vergleich, man erhält die These. Sie werden jedes Mal benötigt, wenn ein Vektor, der am Körper befestigt ist, differenziert wird, z.B. die Achse eines Gyroskops oder der Einheitsvektor einer Stange, und sie sind der Schlüsselschritt bei der Berechnung der Winkelgeschwindigkeit aus den Eulerwinkeln.
:::

:::teorema{#omega-con-gli-angoli-di-eulero titolo="Winkelgeschwindigkeit als Funktion der Eulerschen Winkel"}
Bei einem starren Körper mit einem festen Punkt löst sich die Winkelgeschwindigkeit entlang der drei Achsen der drei Drehungen, die die Euler-Winkel definieren:
$$
\vec{\omega} = \dot{\psi}\,\hat{k} + \dot{\vartheta}\,\hat{N} + \dot{\varphi}\,\hat{e}_3 .
$$
Seine Komponenten in der beigefügten Basis sind
$$
\begin{aligned}
\omega_\xi &= \dot{\psi}\sin\vartheta\sin\varphi + \dot{\vartheta}\cos\varphi , \\[4pt]
\omega_\eta &= \dot{\psi}\sin\vartheta\cos\varphi - \dot{\vartheta}\sin\varphi , \\[4pt]
\omega_\zeta &= \dot{\psi}\cos\vartheta + \dot{\varphi} ,
\end{aligned}
$$
und die Größe gleich
$$
|\vec{\omega}|^2 = \dot{\psi}^{\,2} + \dot{\vartheta}^{\,2} + \dot{\varphi}^{\,2} + 2\,\dot{\psi}\dot{\varphi}\cos\vartheta .
$$
Die erste Gleichheit wird durch die Anwendung von Poisson Formeln auf die Zusammensetzung der drei Rotationen erreicht; die Komponenten folgen durch die Projektion $\hat{k}$ und $\hat{N}$ auf der beigefügten Basis. Diese Ausdrücke werden benötigt, um die kinetische Energie eines starren Körpers mit einem festen Punkt in Lagrange-Koordinaten zu schreiben, wie es in dem Thema auf Lagrange-Gleichungen zu sehen ist.
:::

:::osservazione{#precessioni titolo="Reguläre Präzessionen"}
Eine starre Bewegung mit einem festen Punkt wird **Präzession**genannt, wenn der Nutationswinkel $\vartheta$ konstant bleibt, d. h. wenn die Achse $\zeta$, die mit dem Körper solidarisch ist, einen konstanten Winkel mit der festen Achse $z$; die Vorwegnahme ist**regelmäßig**, wenn auch $\dot{\psi}$ und $\dot{\varphi}$ konstant sind. In einer regelmäßigen Präzession $\dot{\vartheta} = 0$, daher
$$
\vec{\omega} = \dot{\psi}\,\hat{k} + \dot{\varphi}\,\hat{e}_3 ,
\qquad
|\vec{\omega}| = \sqrt{\dot{\psi}^{\,2} + \dot{\varphi}^{\,2} + 2\,\dot{\psi}\dot{\varphi}\cos\vartheta} ,
$$
und die Größe der Winkelgeschwindigkeit konstant ist. Der Vektor $\vec{\omega}$ bildet konstante Winkel mit $\hat{k}$ und mit $\hat{e}_3$, daher beschreibt die Momentandrehachse einen Kegel um die feste Achse, den festen Kegel genannt, und einen Kegel um die befestigte Achse, den beweglichen Kegel genannt; die Bewegung wird durch Rollen des beweglichen Kegels ohne Abrutschen auf den festen Kegel realisiert. Die Winkel $\alpha$ zwischen $\vec{\omega}$ und $\hat{k}$ und $\beta$ zwischen $\vec{\omega}$ und $\hat{e}_3$ erfüllen $\alpha + \beta = \vartheta$, wenn $\vec{\omega}$ zwischen den beiden Achsen liegt, und sie werden berechnet durch
$$
\cos\alpha = \frac{\dot{\psi} + \dot{\varphi}\cos\vartheta}{|\vec{\omega}|} ,
\qquad
\cos\beta = \frac{\dot{\psi}\cos\vartheta + \dot{\varphi}}{|\vec{\omega}|} .
$$
:::

## Systeme gekoppelter starrer Körper

:::osservazione{#sistemi-collegati titolo="Gekoppelte starre Körper"}
Ein System aus mehreren starren Körpern hat eine Winkelgeschwindigkeit für jeden Körper, und die Verbindungen erfordern eine Beziehung zwischen Winkelgeschwindigkeiten und Punktgeschwindigkeiten. Die Beziehungen, die in den Übungen wieder auftreten, sind diese.

- Innenscharnier an einem Punkt $A$, der zwei Körpern gemeinsam ist: Der Punkt $A$ gehört sowohl zum Körper $1$ als auch zum Körper $2$, also $\vec{v}_A^{\,(1)} = \vec{v}_A^{\,(2)}$. Die Grundformel ist für jeden Körper mit Pol $A$ geschrieben.
- Roller oder Hülse auf einer festen Führung: Die Geschwindigkeit des eingeschränkten Punktes ist parallel zur Führung.
- Kontakt mit dem Walzen ohne Abrutschen: Die Geschwindigkeit des Kontaktpunktes ist für die beiden Körper gleich; wenn einer von ihnen fixiert ist, ist der Kontaktpunkt der Momentanpol des anderen.
- Unerweiterbare Zeichenkette, die zwischen zwei Körpern gestreckt wird: Die Komponenten der Geschwindigkeiten der beiden Endpunkte entlang der Zeichenkette sind gleich.

Die Prozedur ist immer die gleiche: Man wählt die Parameter, die die Konfiguration lokalisieren, schreibt die Position der bemerkenswerten Punkte als Funktion davon, unterscheidet und auferlegt die Verbindungen. Die Winkelgeschwindigkeiten werden dann aus der Grundformel oder in ebenen Bewegungen aus dem Momentanpol jedes Körpers gewonnen.
:::

:::esempio{#esempio-disco-asta titolo="Scheibe mit einem im Mittelpunkt angelenkten Stab"}
Eine $R$- und $G$-Scheibe rollt ohne zu kriechen auf einer festen horizontalen Führung, und in der Mitte $G$ ist eine $GB$-Stange der Länge $\ell$, frei zu drehen in der vertikalen Ebene. Man nimmt als Parameter die Abszisse $s$ von $G$ und den Winkel $\vartheta$ zwischen der Stange und der Senkrechten, so dass das System zwei Freiheitsgrade hat. Dann gilt
$$
G - O = s\,\hat{\imath} + R\,\hat{\jmath} ,
\qquad
B - O = (s + \ell\sin\vartheta)\,\hat{\imath} + (R - \ell\cos\vartheta)\,\hat{\jmath} ,
$$
und unterscheidet man erhält
$$
\vec{v}_B = (\dot{s} + \ell\dot{\vartheta}\cos\vartheta)\,\hat{\imath} + \ell\dot{\vartheta}\sin\vartheta\,\hat{\jmath} .
$$
Das Rollen ohne Abrutschen der Scheibe ergibt $\vec{\omega}_{\text{Scheibe}} = -\dfrac{\dot{s}}{R}\,\hat{k}$, während der Stab $\vec{\omega}_{\text{Stab}} = \dot{\vartheta}\,\hat{k}$ hat, weil der Winkel zwischen der Stange und der $x$ Achse $\vartheta - \dfrac{\pi}{2}$ ist und seine Ableitung $\dot{\vartheta}$ ist. Die beiden Winkelgeschwindigkeiten sind unabhängig, wie es bei einem System mit zwei Freiheitsgraden der Fall sein muss.

::struttura{cerchi="2,1.4,1.4" linee="-0.3,0 5,0" aste="G-B" nodi="G,2,1.4,-;B,3.46,0.18" punti="2,1.4,G,baricentro;2,0,C,centro" tratteggi="2,1.4 2,0.25" etichette="2.3,0.75,ϑ" frecce="2,1.4,2.9,1.4,v_G" titolo="Eine rollende Scheibe mit im Zentrum angelenktem Stab $GB$ hat die beiden Freiheitsgrade $s$ und $\vartheta$"}
:::
