---
titolo: "Bindungen, Freiheitsgrade und generalisierte Koordinaten"
sommario: "Bindungsgleichungen mechanischer Systeme, Anzahl der Freiheitsgrade und Wahl der verallgemeinerten Koordinaten, Unterschied zwischen möglichen und virtuellen Verschiebungen und Reaktionskräfte üblicher Bindungen."
---

## Konfigurationen und Bindungen

:::definizione{#configurazione titolo="Konfiguration eines Systems"}
Gegeben sei ein System aus $N$ Massenpunkten $P_1, \dots, P_N$. Die **Konfiguration** des Systems zu einem bestimmten Zeitpunkt ist das geordnete Tupel der Positionen seiner Punkte. Im raumfesten Bezugssystem $(O; x, y, z)$ wird sie durch die $3N$ kartesischen Koordinaten beschrieben:
$$
x_1,\, y_1,\, z_1,\; \dots,\; x_N,\, y_N,\, z_N .
$$
Wenn die Punkte frei sind, ist jeder Punkt von $\mathbb{R}^{3N}$ eine Konfiguration des Systems. Ein starrer Körper ist eine ständige Anzahl von Punkten, aber er wird mit einer endlichen Anzahl von Parametern identifiziert, da die Entfernungen auf Gegenseitigkeit seiner Punkte zugewiesen werden.
:::

:::definizione{#vincolo titolo="Bindung und Bindungsgleichung"}
Ein **Vincolo** ist eine a priori festgelegte Begrenzung auf die Konfigurationen, die das System annehmen kann, oder auf die Geschwindigkeit, mit der sich seine Punkte bewegen können. Eine Bindung der Konfigurationen wird als **Bindungsgleichung** geschrieben
$$
f(P_1, \dots, P_N, t) = 0
$$
oder als Ungleichung $f(P_1, \dots, P_N, t) \geq 0$, wo $f$ eine glatte Funktion der Koordinaten der Punkte und möglicherweise der Zeit ist. Eine Geschwindigkeitsbegrenzung wird als Beziehung zwischen den Koordinaten und ihren Ableitungen beschrieben.

Ein Punkt, der auf dem Mittelumfang $O$ und dem Radius $R$ der Ebene $Oxy$ stehen muss, erfüllt die Gleichung $x^2 + y^2 - R^2 = 0$, und zwei Punkte, die durch eine starre Stange mit einer Länge $\ell$ verbunden sind, entsprechen $|P_2 - P_1|^2 - \ell^2 = 0$. Ein Punkt, der an einem unausdauerbaren Draht von $\ell$ Länge hängt, der in $O$ befestigt ist, erfüllt die Degleichung $\ell^2 - |P - O|^2 \geq 0$, da der Draht nicht von $O$ über $\ell$ entfernt wird und den Punkt der Annäherung freilässt.
:::

## Klassifikation der Bindungen

:::definizione{#vincolo-olonomo titolo="Holonome und nichtholonome Bindung"}
Eine Bindung ist **olonym**, wenn sie sich in einem Verhältnis zwischen den einzelnen Punktpositionen und der Zeit ausgedrückt wird, d. h. in einer Gleichung oder Disgleichung der Form $f(P_1, \dots, P_N, t) = 0$ oder $f(P_1, \dots, P_N, t) \geq 0$. Eine Geschwindigkeitsbeschränkung ist **anolonom**, wenn sie nicht auf eine Beziehung zwischen den Positionen beschränkt ist, d. h. wenn keine Funktion der Koordinaten und der Zeit besteht, die während aller zulässigen Bewegungshandlungen gespeichert wird.

Die Unterscheidung liegt in den erreichbaren Konfigurationen. Eine Holonom-Bindung reduziert die Anzahl der zulässigen Konfigurationen, während eine anolonomische Verbindung alle Konfigurationen erreicht und nur die Art und Weise, wie sie erreicht werden, begrenzt; die Räder eines Autos verhindern eine sofortige Seitenverschiebung, aber jede Position des Parkplatzes wird mit den entsprechenden Manövern erreicht. Eine Bindung der sich integrierenden Geschwindigkeiten, wie z. B. das reine Rollen einer Scheibe auf einer Gerade, ist in jeder Hinsicht eine holonome Bindung. Die Systeme der folgenden Themen, von den Grundgleichungen bis zu den Lagrange-Gleichungen, werden als holonom angenommen.
:::

:::definizione{#vincolo-bilaterale titolo="Zweiseitige und einseitige Bindung"}
Eine Bindung ist **bilaterale**, wenn sie durch eine Gleichung $f = 0$ und **unilaterale** ausgedrückt wird, wenn sie durch eine Disparität $f \geq 0$ ausgedrückt wird. Ein Gelenk, eine starre Stange und ein Hülse sind bilaterale Bindungen; eine Stütze, ein unausdauerlicher Faden und ein Stopp sind einseitige Bindungen.

Bei einer einseitigen Bindung unterscheidet man zwei Arten von Konfigurationen. In **inneren Konfigurationen** gilt die strenge Ungleichung $f > 0$ und die Bindung übt keine Kraft aus. In **Randkonfigurationen** gilt $f = 0$ und die Bindung wirkt wie die entsprechende zweiseitige Bindung. Ein Massenpunkt, der auf einer horizontalen Ebene liegt und seiner Gewichtskraft unterliegt, bleibt am Rand $y = 0$, wo die Ebene ihn stützt.
:::

:::definizione{#vincolo-fisso titolo="Feste und bewegliche Bindung"}
Eine Bindung ist **fest**oder zeitunabhängig, wenn ihre Gleichung nicht ausdrücklich $t$ enthält, d. h. wenn $\dfrac{\partial f}{\partial t} = 0$; sie ist**mobil**, wenn $t$ explizit erscheint. Eine gerade, stille Führung ist eine feste Bindung; dieselbe Führung, die sich um $O$ mit konstanter Winkelgeschwindigkeit $\omega$ dreht, ist eine bewegliche, gleichbare Verbindung
$$
x \sin(\omega t) - y \cos(\omega t) = 0 .
$$
Die Unterscheidung ist in der Lagrangeschen Mechanik von Bedeutung. Bei festen Bindungen ist die kinetische Energie eine quadratische Form in den allgemeinen Geschwindigkeiten und die mechanische Energie wird unter konservativer Belastung konserviert, während mit beweglichen Bindungen Terme des ersten Grades und des Grades Null erscheinen, wie in dem Thema über die Lagrange-Gleichungen.
:::

:::definizione{#vincolo-liscio titolo="Reibungsfreie und reibungsbehaftete Bindung"}
Eine Verbindung ist **leicht** oder frei von Reibung, wenn die Kraft, die sie auf dem System ausübt, bei jeder durch die Verbindung erlaubten Verschiebung orthogonal ist; sie ist **scabero**, wenn diese Kraft auch eine Komponente hat, die entlang der zulässigen Bewegungen, d. h. wenn die Verbindung Reibung ausübt. Ein Ring, der auf einem Führer reibungslos fließt, erhält von ihm eine orthogonale Kraft beim Fahren; ein auf einem steilen Boden ruhender Block erhält vom Boden auch eine tangentiale Kraft, die sich gegen das Rillen richtet.

Sofern nicht anders angegeben, werden Bindungen als glatt angenommen, da in diesem Fall die Kraft der Bindung eine bekannte Richtung und einen einzigen Skalar unbekannt hat.
:::

## Freiheitsgrade und generalisierte Koordinaten

:::richiamo{titolo="Satz über implizite Funktionen"}
$F : A \subseteq \mathbb{R}^{n+m} \to \mathbb{R}^m$ werden von der Klasse $C^1$ auf dem offenen Satz $A$, $F(u_0, w_0) = 0$ mit $u_0 \in \mathbb{R}^n$ und $w_0 \in \mathbb{R}^m$, und lassen die Jacobian Matrix $\dfrac{\partial F}{\partial w}(u_0, w_0)$, der Ordnung $m$, invertibel sein. Dann gibt es eine Umgebung $U$ von $u_0$, eine Umgebung $W$ von $w_0$ und eine einzigartige Funktion $g : U \to W$ der Klasse $C^1$, so dass für $(u, w) \in U \times W$, die Gleichheit $F(u, w) = 0$ hält, wenn und nur, wenn $w = g(u)$. Siehe das Thema über implizite Funktionen der Mathematischen Analyse 2.
:::

::::teorema{#gradi-di-liberta titolo="Freiheitsgrade eines holonomen Systems"}
Lassen Sie ein System von $N$ Massenpunkten, vorbehaltlich $m$ bilateralen holonomen Bindungen gegeben werden
$$
f_\alpha(x_1, y_1, z_1, \dots, x_N, y_N, z_N, t) = 0 ,
\qquad \alpha = 1, \dots, m ,
$$
mit der $f_\alpha$ der Klasse $C^1$ und mit der Jacobian Matrix $\Big( \dfrac{\partial f_\alpha}{\partial x_i} \Big)$, $m$ Reihen und $3N$ Spalten, Rang $m$ in einer Konfiguration $\mathcal{C}_0$, zulässig zum Zeitpunkt $t_0$. Platz
$$
n = 3N - m ,
$$
Es gibt dann eine Umgebung von $\mathcal{C}_0$ und $n$ Parametern $q_1, \dots, q_n$, so dass die zulässigen Konfigurationen dieser Umgebung geschrieben werden
$$
P_i = P_i(q_1, \dots, q_n, t) ,
\qquad i = 1, \dots, N ,
$$
mit Eins-zu-eins-Korrespondenz und mit Funktionen der Klasse $C^1$. Die Zahl $n$ wird als die Zahl der **Freiheitsgrade** des Systems bezeichnet.

Die Anzahl der Parameter, die zur Fixierung der Konfiguration zugewiesen werden sollen, wird daher durch Subtraktion der Anzahl der unabhängigen Bindungen von der Anzahl der Koordinaten ermittelt. Zwei Punkte der Ebene, die durch einen starren Stab verbunden sind, haben $N = 2$, $m = 1$ und damit $n = 4 - 1 = 3$ Freiheitsgrade, die die beiden Koordinaten eines Endes und den Winkel des Stabes sind.

:::dimostrazione
Die Voraussetzung auf dem Rang sagt, dass die Jacobian Matrix $m$ linear unabhängige Spalten in der Konfiguration $\mathcal{C}_0$ besitzt. $w = (w_1, \dots, w_m)$ die $m$ Koordinaten, die jenen Spalten entsprechen, und $u = (u_1, \dots, u_n)$ die restlichen $n = 3N - m$. Die Matrix $\dfrac{\partial f}{\partial w}$ ist daher in $\mathcal{C}_0$ umkehrbar, daher gilt der implizite Funktionssatz für das System $f(u, w, t) = 0$ und garantiert die Existenz eines Viertels von $\mathcal{C}_0$ und einer Funktion $g$ der Klasse $C^1$, so dass in dieser Umgebung die zulässigen Konfigurationen alle und nur diejenigen mit $w = g(u, t)$ sind. Die $n$ Koordinaten $u$ bleiben frei, da zu jedem ihrer Werte in der Umgebung eine und nur eine zulässige Konfiguration entspricht; man setzt dann $q_h = u_h$ für $h = 1, \dots, n$ und erhält die Darstellung der Aussage, weil die Koordinaten jedes Punktes entweder eine der $u$ oder eine Komponente von $g(u, t)$ sind.
:::
::::

:::definizione{#coordinate-lagrangiane titolo="Generalisierte Koordinaten"}
Die Parameter $q_1, \dots, q_n$, die die Konfiguration eines holonomen Systems mit $n$ Freiheitsgraden identifizieren, werden **Lagrangische Koordinaten**oder freie Koordinaten genannt, und ihre Ableitungen $\dot{q}_1, \dots, \dot{q}_n$ werden**allgemeine Geschwindigkeiten** genannt. Die Positionen der Punkte des Systems sind bekannte Funktionen der Lagrange-Koordinaten und der Zeit, $P_i = P_i(q, t)$, und die Geschwindigkeiten werden durch Differenzierung erhalten:
$$
\vec{v}_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\dot{q}_h + \frac{\partial P_i}{\partial t} .
$$
Die Wahl der Lagrange-Koordinaten ist nicht einzigartig, und es wird so gemacht, dass die Positionen der Punkte den einfachsten Ausdruck haben. In den Übungen der Ebene verwendet man die Winkel, die die Stäbe mit einer festen Richtung bilden, die Abszisse der Punkte, die auf geraden Führungen schieben und die Drehwinkel der Scheiben. Mit diesen Koordinaten schreibt man die kinetische Energie und das Potential, die die Ausgangsdaten der Lagrange-Gleichungen sind.
:::

:::osservazione{#gdl-corpo-rigido titolo="Freiheitsgrade starrer Körper und Gelenksysteme"}
Ein freier starrer Körper hat $6$ Grad Freiheit im Raum, die drei Koordinaten eines Punktes und die drei Ecken von Eulero sind, und hat $3$ in der Ebene, die die beiden Koordinaten eines Punktes und der Drehwinkel sind. Eine Stab, die als Segment konzipiert ist, hat $5$ Grad Freiheit im Raum, weil die Drehung um ihre Achse die Position ihrer Punkte nicht ändert.

Bei einem aus $c$ starren Körpern bestehenden System beginnt man mit $3c$ und subtrahiert die skalaren Bedingungen, die durch die Bindungen auferlegt werden:
$$
\begin{aligned}
&\text{ortsfestes Gelenk: } 2 , \qquad \text{inneres Gelenk zwischen zwei Körpern: } 2 , \\[4pt]
&\text{Loslager: } 1 , \qquad \text{feste Einspannung: } 3 , \\[4pt]
&\text{Schiebehülse auf fester Führung: } 2 , \qquad \text{ohne Gleiten rollende Scheibe: } 2 .
\end{aligned}
$$
Die beiden Bedingungen der Walzscheibe sind der Kontakt mit der Führung und das Fehlen von Rutschen. Zwei aufklappbare Stäbe, am ersten Ende ein Gelenk zum Boden und am zweiten eine Rollenstütze, haben $3 \cdot 2 - (2 + 2 + 1) = 1$ Freiheitsgrad. Die Zahl gilt, wenn die Bindungen unabhängig sind, d.h. wenn die Jacobian Matrix Rang gleich ihrer Zahl hat; wenn sie nicht, wie bei zwei Rollenstützen, die die gleiche Verschiebung verhindern, ist die Anzahl der Freiheitsgrade größer als die von der Zählung gegebene.
:::

## Wichtige ebene Systeme

:::esempio{#punto-su-una-curva titolo="Massenpunkt auf einer Kurve und auf einer Fläche"}
Ein Punkt, der an eine glatte und feste Kurve der Ebene gebunden ist, hat einen Freiheitsgrad, und als koordiniertes Lagrange-Funktiona nimmt man einen Kurvenparameter. Für die Parabel der Gleichung $y = \dfrac{x^2}{2a}$ nimmt man $q = x$, also
$$
P - O = x\,\hat{\imath} + \frac{x^2}{2a}\,\hat{\jmath} ,
\qquad
\vec{v}_P = \dot{x}\,\Big( \hat{\imath} + \frac{x}{a}\,\hat{\jmath} \Big) .
$$
Die Geschwindigkeit ist parallel zum Vektor $\hat{\imath} + \dfrac{x}{a}\,\hat{\jmath}$, der zur Kurve tangent ist; für eine glatte Bindung ist die Reaktion dann parallel zu $-\dfrac{x}{a}\,\hat{\imath} + \hat{\jmath}$, der orthogonal zum Tangent ist.

::struttura{linee="-3.5,3.06 -3,2.25 -2.5,1.56 -2,1 -1.5,0.56 -1,0.25 -0.5,0.06 0,0 0.5,0.06 1,0.25 1.5,0.56 2,1 2.5,1.56 3,2.25 3.5,3.06" punti="2,1,P,pieno" reazioni="2 1,-0.85,0.85,Φ" frecce="2,1,2.95,1.95,δP" titolo="Punkt auf glatter Führung. Die virtuelle Verschiebung $\delta P$ verläuft tangential und die Zwangskraft $\vec{\Phi}$ senkrecht zur Führung"}

Ein Punkt, der an eine feste Oberfläche gebunden ist, hat zwei Grade Freiheit. Auf der sphärischen Oberfläche des Zentrums $O$ und des Radius $R$ nimmt man die Kolonität $\vartheta$ und die Länge $\varphi$, daher
$$
P - O = R\,\big( \sin\vartheta \cos\varphi\,\hat{\imath} + \sin\vartheta \sin\varphi\,\hat{\jmath} + \cos\vartheta\,\hat{k} \big) ,
$$
und der Betrag der Geschwindigkeit stellt sich als $|\vec{v}_P| = R\,\sqrt{\dot{\vartheta}^2 + \dot{\varphi}^2 \sin^2\vartheta}$.
:::

:::esempio{#asta-su-due-guide titolo="Stab mit Enden auf zwei orthogonalen Führungen"}
Eine $AB$ Stange der Länge $\ell$ hat die extreme $A$ auf einer vertikalen Führung und die extreme $B$ auf einer horizontalen Führung, und die beiden Führungen treffen sich in $O$. Der Stab ist ein starrer Körper in der Ebene, daher beginnt er von drei Freiheitsgraden; die beiden Rollenstützen setzen $x_A = 0$ und $y_B = 0$ auf, daher bleibt ein Grad Freiheit. Der Winkel $\vartheta$, den der Stab mit der horizontalen Führung bildet, wird als Lagrange-Koordinate genommen, und dann
$$
A - O = \ell \sin\vartheta\,\hat{\jmath} ,
\qquad
B - O = \ell \cos\vartheta\,\hat{\imath} ,
\qquad
G - O = \frac{\ell}{2}\,\big( \cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath} \big) ,
$$
$G$ ist der Mittelpunkt der Stange. Da $|G - O| = \dfrac{\ell}{2}$ für jeden $\vartheta$ fährt der Mittelpunkt entlang des Kreises von Mitte $O$ und Radius $\dfrac{\ell}{2}$.

::struttura{nodi="A,0,3;B,4,0" aste="A-B" vincoli="A,carrello,180;B,carrello,270" linee="0,-0.4 0,4.2;-0.4,0 5,0" punti="2,1.5,G,baricentro" etichette="3.45,0.28,ϑ" quote="A,B,ℓ,-0.9" titolo="Stab mit Enden auf zwei orthogonalen Führungen und einem Freiheitsgrad mit verallgemeinerter Koordinate $\vartheta$"}
:::

:::esempio{#biella-manovella titolo="Schubkurbel"}
Die Kurbel $OA$, Länge $r$, dreht sich um das feststehende Gelenk $O$; die Verbindungsstange $AB$, Länge $\ell > r$, ist mit $A$ an das andere Ende klappbar und hat das Ende $B$ gezwungen, auf der horizontalen Führung durch $O$ zu schieben. Die beiden starren Körper geben $3 \cdot 2 = 6$, und die Bindungen setzen $2 + 2 + 1 = 5$ Bedingungen, so dass das System hat ein Maß an Freiheit. Der Winkel $\vartheta$ der Kurbel wird als Lagrange-Koordinate genommen und die Position des Verbindungsstabes ergibt sich aus der Gleichung $|B - A| = \ell$:
$$
x_B = r \cos\vartheta + \sqrt{\ell^2 - r^2 \sin^2\vartheta} .
$$
Der Winkel $\varphi$ der Verbindungsstange mit der Führungsleitung ist keine unabhängige Koordinaten, da der Zustand $y_A = y_B + \ell \sin\varphi$ mit $y_B = 0$ $\sin\varphi = \dfrac{r}{\ell}\,\sin\vartheta$ ergibt. Mit $\ell = 2r$ erhält man $x_B = 3r$ für $\vartheta = 0$ und $x_B = r$ für $\vartheta = \pi$, so dass der Hub des Anschlussstabes $2r$ entspricht.

::struttura{nodi="O,0,0;A,0.75,1.3;B,3.45,0" aste="O-A;A-B" cerniere="A" vincoli="O,cerniera;B,carrello,270" linee="-0.6,0 4.4,0" quote="A,B,ℓ,-0.7" etichette="0.2,0.85,r;0.62,0.3,ϑ;3.05,0.3,φ" titolo="Schubkurbelgetriebe mit einem Freiheitsgrad und verallgemeinerter Koordinate $\vartheta$"}
:::

:::esempio{#pendolo-doppio titolo="Doppelpendel"}
Zwei Stangen $OA$ und $AB$, der Längen $\ell_1$ und $\ell_2$, sind bei $A$ zueinander klappbar, und der Stangen $OA$ ist bei der festen Stelle $O$ klappbar. Der Graf gibt $3 \cdot 2 - (2 + 2) = 2$ Grad Freiheit. Die Winkel $\vartheta_1$ und $\vartheta_2$, die sich aus den beiden Stäben mit der nach unten senkrechten bilden, werden daher als Lagrange-Koordinaten genommen
$$
A - O = \ell_1\,\big( \sin\vartheta_1\,\hat{\imath} - \cos\vartheta_1\,\hat{\jmath} \big) ,
\qquad
B - A = \ell_2\,\big( \sin\vartheta_2\,\hat{\imath} - \cos\vartheta_2\,\hat{\jmath} \big) .
$$
Die beiden Winkel sind unabhängig, da jedes Wertepaar eine zulässige Konfiguration identifiziert. Das Doppelpendel ist das Standardbeispiel eines Systems mit zwei Freiheitsgraden, und es findet sich wieder in dem Thema über die Lagrange-Gleichungen und in dem auf kleinen Schwingungen.

::struttura{nodi="O,0,0;A,1,-1.73;B,2.03,-2.96" aste="O-A;A-B" cerniere="A" vincoli="O,cerniera,90" tratteggi="0,0 0,-2.3;1,-1.73 1,-3.3" etichette="0.32,-1.05,ϑ_1;1.3,-2.6,ϑ_2" titolo="Doppelpendel mit zwei Freiheitsgraden und verallgemeinerten Koordinaten $\vartheta_1$ und $\vartheta_2$"}
:::

## Reines Rollen und nichtholonome Bindungen

:::richiamo{titolo="Grundgleichung der Starrkörperkinematik"}
Lassen Sie einen starren Körper in Bewegung sein und lassen $\Omega$ und $P$ zwei seiner Punkte sein. Dann gibt es einen Vektor $\vec{\omega}$, die Winkelgeschwindigkeit, je nach dem Moment und nicht auf die beiden Punkte, so dass
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) .
$$
In der Ebene der starren Bewegung in der Ebene $Oxy$ hat man $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, wo $\vartheta$ der Drehwinkel des Körpers ist, positiv gegen den Uhrzeigersinn. Siehe das Thema über die Kinematik des starren Körpers.
:::

::::teorema{#puro-rotolamento titolo="Reines Rollen einer Scheibe auf einer Geraden"}
Eine Schallplatte mit Radius $R$ bewegt sich in der Ebene $Oxy$ und hält sich in Kontakt mit der festen Gerade $y = 0$; ihr Zentrum hat dann $C = (x_C, R)$ Koordinaten und ihre Drehung wird vom Winkel $\vartheta$ gemessen, positiv gegen den Uhrzeigersinn. Die Bedingung des **reinen Rollens**, d.h. der Zustand, dass der Punkt der mit der Linie in Kontakt stehenden Scheibe Nullgeschwindigkeit hat, wird geschrieben
$$
\dot{x}_C + R\,\dot{\vartheta} = 0 ,
$$
und es entspricht der holonomen Bindung
$$
x_C + R\,\vartheta = \text{konstant} .
$$
Die Scheibe, die ohne Abrutschen auf einer Linie rollt, hat daher einen Freiheitsgrad, und entweder $x_C$ oder $\vartheta$ wird als Lagrange-Koordinate genommen. Das Zeichen sagt, dass eine gegen den Uhrzeigersinn-Rotation einem Vormarsch in Richtung der negativen Abszisse entspricht, im Einklang mit der Konvention über die positiven Sinne. Wenn die Scheibe nach rechts rollt, $\dot{x}_C > 0$, dann $\dot{\vartheta} < 0$ und die Scheibe dreht sich im Uhrzeigersinn.

::struttura{cerchi="3,1.2,1.2" linee="-0.3,0 6,0" punti="3,1.2,C,baricentro;3,0,H,centro" coppie="3 1.2,1,ϑ" tratteggi="0,-1.3 0,0.5" quote="0 0,3 0,x_C,0.9" etichette="3.3,0.6,R;-0.3,0.3,O" riferimento=0 titolo="Beim Rollen ohne Gleiten ruht der Berührungspunkt $H$ der Scheibe momentan. Daher gilt $\dot{x}_C = -R\,\dot{\vartheta}$"}

:::dimostrazione
Der Punkt der Scheibe, die mit der Linie in Kontakt steht, ist $H = C - R\,\hat{\jmath}$. Die Mitte bewegt sich auf einer Linie parallel zur Linie, daher $\vec{v}_C = \dot{x}_C\,\hat{\imath}$. Nach der Grundformel der starren Kinematik, die auf die Punkte $C$ und $H$ der Scheibe angewendet wird,
$$
\vec{v}_H = \vec{v}_C + \dot{\vartheta}\,\hat{k} \wedge (H - C) = \dot{x}_C\,\hat{\imath} + \dot{\vartheta}\,\hat{k} \wedge (-R\,\hat{\jmath}) = \big( \dot{x}_C + R\,\dot{\vartheta} \big)\,\hat{\imath} ,
$$
Wo $\hat{k} \wedge \hat{\jmath} = -\hat{\imath}$ angewendet wurde. Die Bedingung $\vec{v}_H = \vec{0}$ entspricht somit $\dot{x}_C + R\,\dot{\vartheta} = 0$. Die linke Seite ist die Ableitung der Funktion $x_C + R\,\vartheta$, daher hält die Bedingung in jedem Augenblick, wenn und nur, wenn diese Funktion entlang der Bewegung konstant ist, d.h. wenn und nur, wenn die holonome Bindung der Aussage erfüllt ist.
:::
::::

::::teorema{#slitta-anolonoma titolo="Nichtholonome Bindung eines Schlittens"}
Eine Stange $AB$ bewegt sich in der Ebene $Oxy$ und seine extreme $A$ ist verpflichtet, parallel zur Stange Geschwindigkeit, wie die Klinge eines nicht gleitenden Schuhes. Platz $A = (x, y)$ und mit $\vartheta$ der Winkel der Stange mit der Achse $x$, die Bindung wird geschrieben
$$
\dot{x} \sin\vartheta - \dot{y} \cos\vartheta = 0 ,
$$
und es ist **nicht** auf eine Beziehung zwischen $x$, $y$ und $\vartheta$ reduzierbar, daher ist die Bindung nichtholonom. Das System hat drei freie Koordinaten und zwei kinematische Freiheitsgrade, denn in jeder Konfiguration bilden die zulässigen Geschwindigkeiten einen Subraum der Dimension $2$ des Raumes der Dreifachen $(\dot{x}, \dot{y}, \dot{\vartheta})$.

:::dimostrazione
Der Einheitsvektor des Stabes ist $\cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath}$, daher ist die Geschwindigkeit $\vec{v}_A = \dot{x}\,\hat{\imath} + \dot{y}\,\hat{\jmath}$ parallel zur Stange, wenn und nur, wenn der Determinant verschwindet,
$$
\dot{x} \sin\vartheta - \dot{y} \cos\vartheta = 0 ,
$$
die Gleichung der Aussage. Angenommen, es gibt jetzt, im Widerspruch, eine Funktion $f(x, y, \vartheta)$ der Klasse $C^2$ und eine nirgends verschwindende Funktion $\lambda$, sodass
$$
\lambda\,\big( \dot{x} \sin\vartheta - \dot{y} \cos\vartheta \big) = \frac{df}{dt} = \frac{\partial f}{\partial x}\,\dot{x} + \frac{\partial f}{\partial y}\,\dot{y} + \frac{\partial f}{\partial \vartheta}\,\dot{\vartheta}
$$
für jeden Dreifach $(\dot{x}, \dot{y}, \dot{\vartheta})$. Die Koeffizienten der drei Geschwindigkeiten, die man erhält, werden durch das System berechnet
$$
\begin{cases}
\dfrac{\partial f}{\partial x} = \lambda \sin\vartheta \\[8pt]
\dfrac{\partial f}{\partial y} = -\lambda \cos\vartheta \\[8pt]
\dfrac{\partial f}{\partial \vartheta} = 0
\end{cases}
$$
Aus der dritten Gleichung ergibt sich, dass die gemischten zweiten Ableitungen $\dfrac{\partial^2 f}{\partial \vartheta\,\partial x}$ und $\dfrac{\partial^2 f}{\partial \vartheta\,\partial y}$ Null sind. Da $f$ der Klasse $C^2$ entspricht, hängen die gemischten zweiten Ableitungen nicht von der Reihenfolge der Differenzierung ab, so dass die Differentiation der ersten beiden Gleichungen in Bezug auf $\vartheta$ eine
$$
\begin{cases}
\dfrac{\partial \lambda}{\partial \vartheta}\,\sin\vartheta + \lambda \cos\vartheta = 0 \\[8pt]
-\dfrac{\partial \lambda}{\partial \vartheta}\,\cos\vartheta + \lambda \sin\vartheta = 0
\end{cases}
$$
Die erste Gleichung wird durch $\cos\vartheta$, die zweite durch $\sin\vartheta$ multipliziert und die beiden Gleichungen hinzugefügt; die Terme in $\dfrac{\partial \lambda}{\partial \vartheta}$ stornieren und $\lambda\,(\cos^2\vartheta + \sin^2\vartheta) = 0$ bleibt, d.h. $\lambda = 0$. Dies widerspricht der Voraussetzung, dass $\lambda$ nirgendwo Null ist, daher existiert die Funktion $f$ nicht und die Bindung ist nicht auf eine Beziehung zwischen den Koordinaten absetzbar.
:::
::::

:::osservazione{#disco-su-un-piano titolo="Auf einer horizontalen Ebene rollende Scheibe"}
Eine Platte mit Radius $R$, die vertikal bleibt und ohne auf einer horizontalen Ebene zu kriechen rollt, wird mit vier Parametern identifiziert: die Koordinaten $x$ und $y$ des Berührungspunktes, der Winkel $\psi$, der die Platte mit der Achse $x$ bildet, und der Drehwinkel $\varphi$. Reines Rollen setzt dann die beiden Bedingungen auf
$$
\begin{cases}
\dot{x} + R\,\dot{\varphi} \cos\psi = 0 \\[4pt]
\dot{y} + R\,\dot{\varphi} \sin\psi = 0
\end{cases}
$$
die nichtholonom sind. Tatsächlich kehrt die Scheibe, indem sie durch eine Länge von $s$ vorwärts rollt, eine halbe Drehung um die Vertikale durch den Kontaktpunkt dreht, wieder durch $s$ rollt und eine halbe Drehung rückwärts dreht, mit derselben $\psi$ zur ursprünglichen Konfiguration zurück und mit $\varphi$ um $\dfrac{2s}{R}$ verringert; da $s$ willkürlich ist, wird kein Verhältnis zwischen den vier Parametern entlang der zulässigen Bewegungen konserviert. Die Scheibe hat daher vier Konfigurationsparameter und zwei kinematische Freiheitsgrade, und der Flugzeugfall wird durch die Einstellung $\psi$ Konstante wiederhergestellt.
:::

## Mögliche und virtuelle Verschiebungen

:::definizione{#spostamento-possibile titolo="Mögliche Verschiebung"}
Lassen Sie das System in einer zulässigen Konfiguration im Moment $t$ sein. Eine **Verschieben möglich** ist die Gesamtheit der unendlichen Bewegungen
$$
dP_i = \vec{v}_i\,dt ,
\qquad i = 1, \dots, N ,
$$
wo $(\vec{v}_1, \dots, \vec{v}_N)$ ein mit den Bindungen im Moment $t$ kompatibeler Bewegungszustand ist. In Lagrange-Koordinaten erhält man durch Ableiten von $P_i = P_i(q, t)$
$$
dP_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,dq_h + \frac{\partial P_i}{\partial t}\,dt .
$$
Die mögliche Verschiebung ist diejenige, die das System in einem unendlichen Zeitintervall durchführt, und es berücksichtigt die Bewegung der Bindungen durch den Term $\dfrac{\partial P_i}{\partial t}\,dt$.
:::

:::definizione{#spostamento-virtuale titolo="Virtuelle Verschiebung"}
Ein **virtuelles Verschieben** des Systems in der betreffenden Konfiguration und in der betreffenden Zeit ist eine Reihe von Vektoren
$$
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
\qquad i = 1, \dots, N ,
$$
mit $\delta q_1, \dots, \delta q_n$ willkürlich. Die virtuelle Verschiebung ist die Verschiebung, die mit den Bindungen, die im Moment $t$ als bewegungslos angesehen werden, kompatibel ist, d.h. mit eingefrorener Zeit, und sie dient als Testverschiebung für das Schreiben der Gleichgewichtsbedingungen.

Die virtuellen Verschiebungen eines Systems mit bilateralen Bindungen bilden einen Vektorraum der Dimension $n$, da die $\delta q_h$ beliebig sind; insbesondere, wenn $(\delta P_i)$ virtuell ist, so ist $(-\delta P_i)$. Mit einer einseitigen Bindung $f \geq 0$ in der Grenzkonfiguration $f = 0$ sind die virtuellen Verschiebungen vielmehr jene, die die linearisierte Ungleichung $\sum_i \operatorname{grad}_{P_i} f \cdot \delta P_i \geq 0$ erfüllen und einen halben Raum bilden. Auf diesen Verschiebungen wird die virtuelle Arbeit aufgebaut, mit der die Gleichgewichtskonfigurationen im Thema virtuelle Arbeit gefunden werden.
:::

::::teorema{#spostamenti-virtuali-e-vincoli titolo="Virtuelle Verschiebungen und Bindungsgleichungen"}
Es soll ein System gegeben werden, das $m$ unabhängigen bilateralen holonomen Zwängen unterliegt $f_\alpha(P_1, \dots, P_N, t) = 0$. Dann sind die virtuellen Verschiebungen in der Konfiguration und im Moment berücksichtigt sind alle und nur die Lösungen des homogenen linearen Systems
$$
\sum_{i=1}^{N} \operatorname{grad}_{P_i} f_\alpha \cdot \delta P_i = 0 ,
\qquad \alpha = 1, \dots, m ,
$$
wobei $\operatorname{grad}_{P_i} f_\alpha$ der Vektor der Ableitungen von $f_\alpha$ in Bezug auf die Koordinaten von $P_i$ ist. Wenn die Bindungen festgelegt sind, fallen die möglichen Verschiebungen mit den virtuellen Verschiebungen bis zum Faktor $dt$ zusammen; wenn sich mindestens eine Bindung bewegt, sind die beiden Sätze unterschiedlich.

Das Theorem gibt die praktische Art der Berechnung der virtuellen Verschiebungen, wenn die Lagrange-Koordinaten noch nicht gewählt wurden, da es genug ist, um die Bindung Gleichungen zu unterscheiden, die Zeit fixiert halten.

:::dimostrazione
Man ersetzt die Darstellung $P_i = P_i(q, t)$ in die Zwangsgleichungen, die sich in $q$ und $t$ als identisch befriedigt erweisen. Unterschiedlich in Bezug auf $q_h$ gibt
$$
\sum_{i=1}^{N} \operatorname{grad}_{P_i} f_\alpha \cdot \frac{\partial P_i}{\partial q_h} = 0 ,
\qquad h = 1, \dots, n .
$$
Man multipliziert mit $\delta q_h$ und summiert über $h$; durch die Definition von virtueller Verschiebung erhält man dann $\sum_i \operatorname{grad}_{P_i} f_\alpha \cdot \delta P_i = 0$, wodurch jede virtuelle Verschiebung dem linearen System entspricht. Umgekehrt hat das lineare System $3N$ Unbekannte und $m$ unabhängige Gleichungen, daher hat sein Lösungsraum die Dimension $3N - m = n$; da die virtuellen Verschiebungen einen im Raum der Lösungen enthaltenen Subraum der Dimension $n$ bilden, fallen die beiden Subräume zusammen.

Im zweiten Teil vergleicht man die beiden Ausdrücke. Wenn die Bindungen behoben sind, dann ist $P_i$ nicht explizit von $t$ abhängig, daher $\dfrac{\partial P_i}{\partial t} = \vec{0}$ und die mögliche Verschiebung $dP_i = \sum_h \dfrac{\partial P_i}{\partial q_h}\,dq_h$ ist die virtuelle Verschiebung mit $\delta q_h = dq_h$. Wenn sich stattdessen eine Bindung bewegt, enthält die mögliche Verschiebung den zusätzlichen Term $\dfrac{\partial P_i}{\partial t}\,dt$, der nicht Null ist und nicht der Form $\sum_h \dfrac{\partial P_i}{\partial q_h}\,\delta q_h$ entspricht.
:::
::::

:::attenzione
Bei einer beweglichen Bindung ist die virtuelle Verschiebung nicht die Verschiebung, die das System durchführt. Ein Punkt $P$ fließt auf einer geraden Führung, die um $O$ dreht, mit konstanter Winkelgeschwindigkeit $\omega$ zugewiesen, und nimmt als koordiniert Lagrange-Funktiona die Entfernung $s = |P - O|$. Dann gilt
$$
P - O = s\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) ,
$$
die virtuelle Verschiebung wird daher entlang der Führung gerichtet,
$$
\delta P = \delta s\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) ,
$$
in der Erwägung, dass die mögliche Verschiebung gleich
$$
dP = ds\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) + s\,\omega\,dt\,\big( -\sin(\omega t)\,\hat{\imath} + \cos(\omega t)\,\hat{\jmath} \big)
$$
und hat eine Komponente orthogonal zur Führung, aufgrund der Rotation der Führung selbst. Im Moment $t = 0$, mit $s = 2\,\mathrm{m}$ und $\omega = 3\,\mathrm{rad/s}$, ist die virtuelle Verschiebung $\delta s\,\hat{\imath}$ und die mögliche Verschiebung $ds\,\hat{\imath} + 6\,dt\,\hat{\jmath}$.

::struttura{nodi="O,0,0;P,3,1.5,-" linee="-0.4,-0.2 4.4,2.2" tratteggi="-0.3,-0.55 4,3.6" vincoli="O,cerniera" punti="3,1.5,P,pieno" frecce="3,1.5,4.1,2.05,δP;3,1.5,2.45,2.6,dP" coppie="1.3 0.65,1,ω" titolo="Punkt auf rotierender Führung. $\delta P$ verläuft längs der Führung, die mögliche Verschiebung $dP$ enthält zusätzlich den Rotationsanteil"}
:::

## Ideale Bindungen und Zwangskräfte

:::definizione{#reazione-vincolare titolo="Zwangskraft"}
Die Kräfte, die auf ein eingeschränktes System wirken, werden in **aktive** Kräfte unterteilt, die als Funktionen der Positionen, der Geschwindigkeiten und der Zeit und **beschränkte Reaktionen**, d.h. die Kräfte, mit denen die Zwänge auf die Punkte des Systems wirken, zugeordnet sind. Die Reaktion, die die Bindung auf die Ziffer $P_i$ ausübt, wird durch $\vec{\Phi}_i$ bezeichnet.

Die Bindungen sind unbekannt, da sie von den aktiven Kräften und von der Bewegung abhängen. Was die Bindung a priori bestimmt, ist die Richtung, in der die Reaktion wirken kann.
:::

:::definizione{#vincolo-ideale titolo="Ideale Bindung"}
Ein System von Bindungen wird als **ideal** oder perfekt bezeichnet, wenn die virtuelle Arbeit der Bindung Reaktionen erfüllt
$$
\delta L^{(v)} = \sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i \geq 0
$$
für jede virtuelle Verschiebung des Systems. Wenn die Bindungen bilateral sind, dann ist zusammen mit $(\delta P_i)$ auch $(-\delta P_i)$ virtuell, und die Ungleichung, die auf die beiden Verschiebungen angewendet wird, ergibt $\delta L^{(v)} = 0$.

Die Bedingung der idealen Bindung ist die Voraussetzung, auf der das Prinzip der virtuellen Arbeit und die Lagrange-Gleichungen, die in den entsprechenden Themen behandelt werden, gegründet werden, da sie die Bindungen Reaktionen aus den Gleichungen des Gleichgewichts und der Bewegung beseitigt. Glatte bilaterale Bindungen sind ideal, und so ist reines Rollen, obwohl der Kontakt ist rau.
:::

::::teorema{#reazione-di-un-vincolo-liscio titolo="Reaktionskraft einer reibungsfreien zweiseitigen Bindung"}
Lassen Sie einen Punkt $P$ auf die feste und regelmäßige Oberfläche der Gleichung $f(P) = 0$ beschränkt werden und lassen Sie die Bindung glatt und bilateral sein. Dann ist die Zwangskraft parallel zu $\operatorname{grad} f$, d.h. orthogonal zur Oberfläche:
$$
\vec{\Phi} = \Phi\,\frac{\operatorname{grad} f}{|\operatorname{grad} f|} ,
$$
mit $\Phi$ einem unbekannten Skalar. Das gleiche gilt für einen Punkt, der auf eine feste und glatte Kurve begrenzt ist, wobei die Reaktion orthogonal auf die Tangente ist. Das Ergebnis reduziert die Unbekannten der Reaktion von drei auf eins, daher wird die Bewegung eines Punktes auf einer glatten Oberfläche durch die drei Newtongleichungen in den Unbekannten bestimmt, die durch die beiden Parameter der Oberfläche und durch $\Phi$ gegeben sind.

:::dimostrazione
Die Bindung ist glatt und bilateral, daher ist sie ideal und die virtuelle Arbeit der Reaktion ist Null, das heißt $\vec{\Phi} \cdot \delta P = 0$ für jede virtuelle Verschiebung $\delta P$. Die Bindung wird fixiert, daher sind durch den Satz auf virtuellen Verschiebungen die virtuellen Verschiebungen alle Vektoren $\delta P$ mit $\operatorname{grad} f \cdot \delta P = 0$, d.h. alle Vektoren der Ebene, die bei $P$ zur Oberfläche Tangente sind. Der Vektor $\vec{\Phi}$ ist daher zu jedem Vektor dieser Ebene orthogonal, daher parallel zu $\operatorname{grad} f$.
:::
::::

:::osservazione{#reazioni-dei-vincoli-elementari titolo="Reaktionskräfte elementarer Bindungen"}
In ebenen Systemen wirken die am häufigsten verwendeten glatten Bindungen auf die folgenden Reaktionen, die im Freikörperdiagramm des Körpers, das von seinen Zwängen befreit ist, gezeichnet werden.

- **Unterstützung** einfach, einseitig: eine normale Kraft auf der Ebene, $\Phi_n \geq 0$, von der Ebene zum Körper geleitet; $\Phi_n = 0$ signalisiert die Ablösung.
- **Karren** auf einem bilateralen Führer: eine normale Kraft am Steuer, mit beliebigem Zeichen.
- Fix **Hintergrund**: die beiden Komponenten $\Phi_{Ax}$ und $\Phi_{Ay}$ am Pin und Nullmoment aufgetragen, da das Gelenk die Drehung frei lässt.
- **Spannungshalter**: Die beiden Kraftkomponenten und der Reaktionsmoment $\Gamma_A$, da die Spannhalterung auch die Rotation verhindert.
- **Sleeve** auf einer geraden Führung: eine normale Kraft zur Führung und ein Reaktionsmoment, da nur die Verschiebung entlang der Führung frei bleibt.
- Inextensible **string**, unilateral: eine Kraft, die entlang des Fadens zum Befestigungspunkt gerichtet ist, dem Betrag $T \geq 0$; $T = 0$ Signale, dass der Faden nachlässig ist.
- **Innen-Scheiben** zwischen zwei Körpern: zwei entgegengesetzte Kräfte, die im Stift für das Prinzip der Wirkung und Reaktion angewendet werden.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay;B,0,1.2,Φ_B" titolo="Die Reaktionen von Fest- und Loslager ergeben drei skalare Unbekannte"}

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay" coppie="0.9 0,1,Γ_A" titolo="Die Einspannung liefert zwei Kraftkomponenten und das Einspannmoment $\Gamma_A$"}
:::

:::teorema{#rotolamento-ideale titolo="Reines Rollen ist eine ideale Bindung"}
Eine Scheibe, die ohne Knicken auf eine feste Führung rollt, erhält vom Führer eine Reaktion $\vec{\Phi}$, die am Berührungspunkt $H$ mit einer normalen Komponente und einer Zugkraftkomponente angewendet wird. Die virtuelle Arbeit dieser Reaktion ist Null, daher ist die Bindung ideal. Tatsächlich hat der Punkt der in Kontakt befindlichen Scheibe in jedem Bewegungszustand, der mit der Bindung kompatibel ist, Nullgeschwindigkeit, und die Bindung ist fixiert; daher ist ihre virtuelle Verschiebung Null, $\delta H = \vec{0}$, und die virtuelle Arbeit entspricht $\vec{\Phi} \cdot \delta H = 0$. Das Ergebnis ergibt sich aus dem Theorem auf reinem Rollen und aus dem Theorem auf virtuellen Verschiebungen, und es ermöglicht Systeme mit Scheiben, die ohne Rutschen rollen, mit den Lagrange-Gleichungen studiert werden, trotz der Anwesenheit von Reibung.
:::

:::attenzione
Ein scharfer Kontakt mit einem Kriegen ist nicht ideal. Ein Block, der auf einem rauen Boden kriecht, erhält eine tangentiale Reibungskraft $\vec{\Phi}_t$ gegenüber dem Ranken, und die virtuelle Verschiebung des Kontaktpunkts ist auf dem Boden gerichtet; die virtuelle Arbeit $\vec{\Phi}_t \cdot \delta P$ ist daher nicht ungültig. Für diese Systeme wird Reibung als zugeordnete aktive Kraft behandelt.
:::

## Haftreibung und Reibungsgesetz nach Coulomb und Morin

:::definizione{#attrito-statico titolo="Normalkomponente und Reibungskomponente"}
Der Körper soll an des Berührpunkts an der Stelle $A$ mit einer festen Oberfläche, die $\hat{n}$ normal ist, in Kontakt kommen. Die Eingeschränktheitsreaktion spaltet sich in die **normale Komponente** und die **tangentiale Komponente**, die Reibungskraft genannt:
$$
\vec{\Phi} = \Phi_n\,\hat{n} + \vec{\Phi}_t ,
\qquad
\Phi_n = \vec{\Phi} \cdot \hat{n} ,
\qquad
\vec{\Phi}_t = \vec{\Phi} - \Phi_n\,\hat{n} .
$$
Der Kontakt ist einseitig, also $\Phi_n \geq 0$, mit dem Sinne von $\hat{n}$ von der Oberfläche in Richtung Körper gewählt. Die Reibungskomponente ist für einen glatten Kontakt gleich Null und unterscheidet sich von Null für einen rauen Kontakt.
:::

::::teorema{#coulomb-morin titolo="Gesetz von Coulomb und Morin und Reibungskegel"}
Der Körper soll in Kontakt mit einer festen rauen Oberfläche ruhen, und $f_s > 0$ soll der **Haftreibungskoeffizient** des Kontaktpaares sein. Ruhe ist mit dem Kontakt kompatibel, wenn und nur wenn
$$
|\vec{\Phi}_t| \leq f_s\,\Phi_n ,
$$
und diese Bedingung entspricht der geometrischen Bedingung, dass die Reaktion $\vec{\Phi}$ zum **Kreuzungskegel** gehört, d.h. zum Kegel von Eckpunkt $A$, Achse $\hat{n}$ und Halbapertur
$$
\rho = \arctan f_s ,
$$
der als Reibungswinkel bezeichnet wird. Im Gleichheitsfall ist die Haftgrenze erreicht. Das Gesetz schränkt die Richtung der Reaktionskraft ein, legt sie aber nicht eindeutig fest. In der Ebene bleiben daher zwei Unbekannte. Sie ergeben sich aus den Gleichgewichtsbedingungen, die im Kapitel zur Statik des Massenpunkts und der Systeme behandelt werden.

::struttura{linee="-0.3,0 6.3,0;3,0 1.4,2.8;3,0 4.6,2.8" tratteggi="3,0 3,3.1" reazioni="3 0,-0.5,1.4,Φ" etichette="3.22,1.95,ρ;2.8,2.95,n" punti="3,0,A,pieno" titolo="Beim Reibungskegel mit halbem Öffnungswinkel $\rho = \arctan f_s$ ist Ruhe genau dann möglich, wenn $\vec{\Phi}$ im Kegel liegt"}

:::dimostrazione
$\phi \in \Big[ 0, \dfrac{\pi}{2} \Big)$ den Winkel bezeichnen lassen, den die Reaktion $\vec{\Phi}$ mit dem normalen $\hat{n}$ bildet, einen Winkel, der weil $\Phi_n > 0$ definiert ist. Aus der Zersetzung der Reaktion ergibt sich, dass
$$
\tan\phi = \frac{|\vec{\Phi}_t|}{\Phi_n} .
$$
Die Tangente-Funktion steigt streng an $\Big[ 0, \dfrac{\pi}{2} \Big)$, daher hält die Ungleichung $\tan\phi \leq f_s = \tan\rho$, wenn und nur wenn $\phi \leq \rho$, das heißt, wenn und nur wenn $\vec{\Phi}$ im Kegel der Achse $\hat{n}$ und Halbapertur $\rho$ liegt. Multiplikation mit $\Phi_n > 0$ Ungleichung $\tan\phi \leq f_s$ wird schließlich erreicht $|\vec{\Phi}_t| \leq f_s\,\Phi_n$, die beiden Bedingungen sind daher gleichwertig.
:::
::::

:::esempio{#blocco-su-piano-inclinato titolo="Körper auf einer rauen schiefen Ebene"}
Ein Massekörper $m$ wird auf einer geneigten Ecke des Winkels $\alpha$ auf der Horizontalen mit statischem Reibungskoeffizienten $f_s$ aufgestellt, und die einzigen aktiven Kräfte sind das Gewicht und die Reaktionskraft der Ebene. Das Gleichgewicht des Körpers erfordert die Reaktion, um gegen das Gewicht, daher seine Komponenten gleich
$$
\Phi_n = m g \cos\alpha ,
\qquad
|\vec{\Phi}_t| = m g \sin\alpha .
$$
Das Coulomb-Morin-Gesetz gibt dann $m g \sin\alpha \leq f_s\,m g \cos\alpha$, das heißt,
$$
\tan\alpha \leq f_s .
$$
Die Bedingung enthält nicht die Masse, daher bleibt der Körper für jede Masse ruhen, wenn und nur, wenn die Neigung den Reibungswinkel $\rho = \arctan f_s$ nicht überschreitet. Mit $f_s = 0{,}5$ erhalten Sie $\alpha \leq 26{,}57^\circ$. Das gleiche Ergebnis wird auf dem Reibkegel abgelesen, da die Reaktion dem Gewicht entgegengesetzt ist und den Winkel $\alpha$ mit der Normalen zur Ebene bildet.
:::
