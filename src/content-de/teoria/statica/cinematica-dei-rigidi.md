---
titolo: "Kinematik ebener Starrkörpersysteme und Momentanpol"
sommario: "Infinitesimale Verschiebungen einer starren Scheibe und einer Kette starrer Körper mithilfe von Absolut- und Relativpolen, Polsätzen für kinematische Ketten und Verschiebungsplänen."
---

## Freiheitsgrade eines starren Körpers in der Ebene

:::definizione{#corpo-rigido-piano titolo="Starrkörper flach"}
Ein **ebener starrer Körper** ist eine Menge von Punkten der Ebene $xy$, deren gegenseitige Abstände bei jeder Bewegung unverändert bleiben. Balken, Stützen und Scheiben ebener Tragwerke lassen sich als starre Körper modellieren, wenn ihre Verformungen im Vergleich zu den Bewegungen des gesamten Körpers vernachlässigbar sind. Diese Annahme gilt im gesamten Statikkurs. Die $x$-Achse zeigt waagerecht nach rechts, die $y$-Achse senkrecht nach oben und die $z$-Achse aus der Zeichenebene heraus. Drehungen gegen den Uhrzeigersinn zählen positiv.
:::

:::definizione{#spostamento-rigido titolo="Starre Verschiebung"}
Eine Verschiebung bringt jeden Punkt $P$ des Körpers in die Position $P'$. Die Verschiebung ist **rigid**, wenn es einen Punkt $O$ des Körpers und einen Winkel $\theta$ so, dass für jeden Punkt $P$,
$$
P' = O' + R(\theta)\,(P - O) ,
\qquad
R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} .
$$
Mit anderen Worten, der Körper zieht zusammen mit $O$ und dreht sich um $\theta$ um $O$. Die Matrix $R(\theta)$ ist die Drehung um den Ursprung, die im Thema über lineare Algebra-Anwendungen behandelt wird; da $R(\theta)$ Längen behält, bleiben die Entfernungen zwischen den Körperpunkten konstant. Es zeigt sich, dass jede Verschiebung, die Abstand hält, ohne den Körper zu kippen, diese Form hat. Der Vektor $\vec{s}_P = P' - P$ von Komponenten $u_P$ (horizontal) und $v_P$ (vertikal) ist die **Versetzung** von Nummer $P$.
:::

:::definizione{#gradi-di-liberta titolo="Freiheitsgrade"}
Die **Freiheitsgrade** eines Systems sind die unabhängigen Parameter, die die Bewegungen des Systems erkennen. Eine starre flache Verschiebung wird durch die Komponenten $u_O$, $v_O$ der Verschiebung eines $O$ und vom Drehwinkel erkannt, so dass ein starrer flacher Körper frei hat **drei Grad der Freiheit**, zwei Translationen und eine Drehung. Ein System von $n$ nicht miteinander verbundenen starren Körpern hat $3n$ Grad Freiheit. Die Bindungen (z. B. Gelenke, Gelenke) verlangen Bedingungen für die Bewegung und verringern die Freiheitsgrade; ihre Klassifizierung und die Berechnung einfacher Bindungen werden in dem Thema der Bindungen und der kinematografischen Analyse behandelt. In diesem Zusammenhang werden die Bindungen nur aufgrund der Auswirkungen auf die Drehzentrum-Bewegung betrachtet.
:::

## Infinitesimale Starrkörperverschiebungen

Die Strukturen werden für kleine Bewegungen im Vergleich zu Körpergröße untersucht, und für kleine Bewegungen werden die Formeln der starren Verschiebung linear.

:::richiamo{titolo="Taylor-Formel auf der ersten Bestellung"}
Für $\theta \to 0$, mit dem Winkel gemessen in Radianten, $\sin\theta = \theta + o(\theta)$ und $\cos\theta = 1 + o(\theta)$. Siehe das Mathematische Analyse 1 Thema über Differentialrechnung und Taylor.
:::

:::richiamo{titolo="Kreuzprodukt mit Achse z-Richtung"}
Für die Achsenpfade gelten $\hat{k} \times \hat{\imath} = \hat{\jmath}$ und $\hat{k} \times \hat{\jmath} = -\hat{\imath}$, also für einen Vektor der Ebene $\hat{k} \times (a\,\hat{\imath} + b\,\hat{\jmath}) = -b\,\hat{\imath} + a\,\hat{\jmath}$: der Vektor, der um einen rechten Winkel gegen den Uhrzeigersinn gedreht wurde. Wir beziehen uns auf das Thema Vektoren in der Ebene und im Raum in Linear Algebra.
:::

::::teorema{#spostamenti-infinitesimi titolo="Infinitesimale Starrkörperverschiebungen"}
$O = (x_O, y_O)$ sei ein Punkt des Körpers mit Verschiebung $(u_O, v_O)$, und $\varphi$ sei die Rotation des Körpers. Vernachlässigende Bedingungen von der Ordnung höher als die erste in $\varphi$, die Verschiebung von dem Punkt $P = (x, y)$ ist
$$
u = u_O - \varphi\,(y - y_O) ,
\qquad
v = v_O + \varphi\,(x - x_O) ,
$$
und Vektorform $\vec{s}_P = \vec{s}_O + \varphi\,\hat{k} \times \overrightarrow{OP}$. Die Bewegungen dieser Form werden als **unendliche starre Bewegungen** (oder starre Bewegungshandlungen) bezeichnet. Sie sind in den Koordinaten des Punktes und in den drei Parametern $u_O$, $v_O$, $\varphi$, linear, so dass die Summe von zwei unendlichen starren Verschiebungen immer noch eine unendliche starre Verschiebung ist. Wenn z. B. $O = (0, 0)$ $u_O = 2\,\mathrm{mm}$, $v_O = 0$ und der Körper $\varphi = 0{,}001\,\mathrm{rad}$ dreht, hat $P = (3, 4)\,\mathrm{m}$ $u = 2\,\mathrm{mm} - 0{,}001 \cdot 4\,\mathrm{m} = -2\,\mathrm{mm}$ und $v = 0{,}001 \cdot 3\,\mathrm{m} = 3\,\mathrm{mm}$.

:::dimostrazione
Schreiben Sie die Definition einer starren Verschiebung mit $\theta = \varphi$ und subtrahieren Sie $P$ von beiden Seiten. Da $O' = O + \vec{s}_O$ erreicht wird
$$
\vec{s}_P = P' - P = \vec{s}_O + \big( R(\varphi) - I \big)(P - O) ,
\qquad
R(\varphi) - I = \begin{pmatrix} \cos\varphi - 1 & -\sin\varphi \\ \sin\varphi & \cos\varphi - 1 \end{pmatrix} .
$$
Die Taylor-Erweiterung gibt $\cos\varphi - 1 = o(\varphi)$ und $\sin\varphi = \varphi + o(\varphi)$, so dass erste Ordnung
$$
R(\varphi) - I = \begin{pmatrix} 0 & -\varphi \\ \varphi & 0 \end{pmatrix} .
$$
Das Produkt dieser Matrix für Vektor $P - O$, der Komponenten $x - x_O$ und $y - y_O$, hat Komponenten $-\varphi\,(y - y_O)$ und $\varphi\,(x - x_O)$; die Addition von $\vec{s}_O$ ergibt die beiden Formeln. Zur Rückruf auf das Kreuzprodukt hat $\hat{k} \times \overrightarrow{OP}$ die Komponenten $-(y - y_O)$ und $x - x_O$, aus denen die Vektorform besteht.
:::
::::

:::teorema{#proiezioni-uguali titolo="Zwei-Punkte-Bewegung entlang der Verbindungsleitung"}
Bei einer unendlichen starren Körperverdrängung haben zwei Punkte $P$ und $Q$ des Körpers gleiche Verschiebungskomponenten entlang der Linie $PQ$:
$$
(\vec{s}_P - \vec{s}_Q) \cdot \overrightarrow{QP} = 0 .
$$
Es folgt vom Theorem der endlosen starren Bewegungen mit $O = Q$, weil $\vec{s}_P - \vec{s}_Q = \varphi\,\hat{k} \times \overrightarrow{QP}$ senkrecht zu $\overrightarrow{QP}$ ist. Es ist die unendliche Form des Zustandes, dass der Abstand zwischen $P$ und $Q$ konstant bleibt. Für einen horizontalen Balken bedeutet das, dass alle Punkte die gleiche horizontale Verschiebung haben; wenn ein Extrem $u = 0$ hat, hat der gesamte Balken $u = 0$.
:::

## Momentanpol

Eine unendliche starre Körperverschiebung mit $\varphi \neq 0$ ist eine Rotation um einen Punkt. Sobald dieser Punkt bekannt ist, folgen die Verschiebungen aller anderen Punkte direkt.

::::teorema{#centro-di-rotazione titolo="Vorhandensein des Drehzentrums"}
Es wird eine unendliche starre Verschiebung mit Drehung $\varphi \neq 0$ gegeben. Dann gibt es einen und nur einen Punkt $C$ der Ebene mit Nullverschiebung, genannt **Drehzentrum**, Koordinaten
$$
x_C = x_O - \frac{v_O}{\varphi} ,
\qquad
y_C = y_O + \frac{u_O}{\varphi} ,
$$
und die Verschiebung von jedem Punkt $P = (x, y)$ ist
$$
u = -\varphi\,(y - y_C) ,
\qquad
v = \varphi\,(x - x_C) .
$$
Die Verschiebung von $P$ ist senkrecht zum Segment $CP$, hat den Betrag $|\varphi|\,\overline{CP}$ und Punkte in Drehrichtung. Das Zentrum kann außerhalb des Körpers liegen, weil die Verschiebung Formeln gelten in der gesamten Ebene, als ob der Körper durch eine Platte starr daran befestigt verlängert wurden.

:::dimostrazione
Eine Ziffer $(x, y)$ hat keine Verschiebung, wenn und nur dann
$$
\begin{cases}
u_O - \varphi\,(y - y_O) = 0 \\
v_O + \varphi\,(x - x_O) = 0
\end{cases}
$$
Da $\varphi \neq 0$ die erste Gleichung die einzige Lösung $y = y_O + \dfrac{u_O}{\varphi}$ und die zweite die einzige Lösung $x = x_O - \dfrac{v_O}{\varphi}$ hat. Die so gefundene Ziffer $C$ hat keine Verschiebung, so das Theorem der endlosen starren Bewegungen, angewendet mit $C$ anstelle von $O$, gibt $\vec{s}_P = \varphi\,\hat{k} \times \overrightarrow{CP}$, d.h. die Formeln der These. Der Vektor $\hat{k} \times \overrightarrow{CP}$ ist $\overrightarrow{CP}$, der um einen rechten Winkel gegen den Uhrzeigersinn gedreht wird, so dass er senkrecht zu $CP$ ist und seine Länge hat.
:::
::::

:::esempio{titolo="Verschiebungen eines Winkelträgers"}
Der Winkelträger $ABD$ in der Abbildung Rad $\varphi = 0{,}002\,\mathrm{rad}$ um die Mitte $C = (1, 3)\,\mathrm{m}$. Die Mittel-of-Rotations Formeln geben, in Millimetern,
$$
\begin{aligned}
A = (0, 0) &: \quad u_A = -0{,}002 \cdot (0 - 3)\,\mathrm{m} = 6\,\mathrm{mm} , \quad v_A = 0{,}002 \cdot (0 - 1)\,\mathrm{m} = -2\,\mathrm{mm} \\[4pt]
B = (4, 0) &: \quad u_B = 6\,\mathrm{mm} , \quad v_B = 0{,}002 \cdot (4 - 1)\,\mathrm{m} = 6\,\mathrm{mm} \\[4pt]
D = (4, 2) &: \quad u_D = -0{,}002 \cdot (2 - 3)\,\mathrm{m} = 2\,\mathrm{mm} , \quad v_D = 6\,\mathrm{mm}
\end{aligned}
$$
Die Punkte $A$ und $B$ haben die gleiche Ordnung und damit die gleiche $u$; die Punkte $B$ und $D$ haben die gleiche Abszisse und damit die gleiche $v$. $|\vec{s}_A| = \sqrt{6^2 + 2^2}\,\mathrm{mm} \approx 6{,}32\,\mathrm{mm}$ fällt als Check mit $\varphi\,\overline{CA} = 0{,}002 \cdot \sqrt{10}\,\mathrm{m} \approx 6{,}32\,\mathrm{mm}$ zusammen.

::struttura{nodi="A,0,0;B,4,0;D,4,2" aste="A-B;B-D" punti="1,3,C,centro" linee="1,3 0,0;1,3 4,0;1,3 4,2" frecce="0,0,1.05,-0.35,s_A;4,0,4.9,0.9,s_B;4,2,4.3,2.9,s_D" tratteggi="0.36,-0.12 4.36,0.36 4.12,2.36" titolo="Die Verschiebungen von $A$, $B$ und $D$ stehen senkrecht zu den Verbindungsstrecken zum Drehpol $C$. Die gestrichelte Lage zeigt die Verschiebungen überhöht"}

:::

:::definizione{#centro-improprio titolo="Übertragung und Falschgeld"}
Wenn $\varphi = 0$ die unendliche starre Verschiebung eine **Translation** ist: alle Punkte haben die gleiche Verschiebung $(u_O, v_O)$, und wenn diese von Null abweicht, bleibt kein Punkt still. Wann $\varphi \to 0$ mit $(u_O, v_O)$ Das Zentrum $C = O + \dfrac{1}{\varphi}(-v_O,\ u_O)$ fährt unendlich in Richtung des Vektors $(-v_O,\ u_O)$, die senkrecht zur Verschiebung ist. Daher wird gesagt, dass eine Übertragung eine Drehung um ein **unsachgemäßes Zentrum** ist, der unendliche Punkt der Richtung senkrecht zu den Bewegungen. Ein Balken, der vertikal fließt, zum Beispiel, hat das unsachgemäße Zentrum in der horizontalen Richtung. Mit dieser Konvention hat jede unzählige unflexible Verschiebung einen Mittelpunkt, sei es nun in der eigenen oder inkorrekten Richtung, und in den Gebäuden mit den Zentren ist die Gerade für ein unsachgemäßes Zentrum die Gerade parallel zu seiner Richtung.
:::

## Konstruktion des Momentanpols

In einer Struktur kann das Drehzentrum in der Regel geometrisch aus den Verschiebungsrichtungen durch die Bindungen erlaubt gefunden werden.

:::teorema{#centro-da-due-direzioni titolo="Zentrum aus den Richtungen der zwei Punkte"}
Es seien $A$ und $B$ zwei Körperstellen mit nicht-null-Wege von bekannten Richtungen. Dann liegt das Drehzentrum auf der Geraden für $A$ senkrecht zu $\vec{s}_A$ und auf der Geraden für $B$ senkrecht zu $\vec{s}_B$. Wenn diese beiden Geraden voneinander getrennt sind, ist das Zentrum ihr Schnittpunkt, nur wenn sich die Geraden treffen und wenn sie parallel sind. Es folgt aus dem Theorien der Existenz des Drehzentrums, für das jede Verschiebung senkrecht zum Segment ist, das den Punkt mit dem Mittelpunkt verbindet; wenn die beiden Geraden parallel sind die Bewegungen parallel und der Körper zieht. Wenn die beiden Geraden aufeinandertreffen, nämlich ob $A$, $B$ und das Zentrum aufeinander abgestimmt sind, reichen die Richtungen nicht aus und dienen auch dem Verhältnis zwischen den Fahrmodulen, die proportional zum Abstand zum Zentrum sind.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" punti="2,3,C,centro" frecce="0,0,1.2,-0.8,s_A;5,0,6,1,s_B" tratteggi="0,0 2.4,3.6;5,0 1.6,3.4" titolo="Der Drehpol $C$ ist der Schnittpunkt der Geraden durch $A$ und $B$ senkrecht zu den jeweiligen Verschiebungen"}

:::

:::osservazione{#vincoli-e-centro titolo="Auswirkungen externer Zwänge auf das Zentrum"}
Eine äußere Stütze schreibt die Richtung der Verschiebung eines Punktes und damit eine Linie vor, auf der das Zentrum des Stützkörpers liegen muss.

- **Festkreis** in $A$: Die Verschiebung von $A$ ist null, also wenn der Körper dreht sich der Mittelpunkt ist $A$.
- **Karren** in $A$: Der Punkt $A$ bewegt sich entlang der Gleitebene, so dass die Mitte auf der Linie $A$ normal zur Gleitebene liegt.
- **Pendolo** (Gelenke an den Extremen, das andere feste Extrem) in $A$: Punkt $A$ bewegt sich senkrecht zur Gelenke, so dass die Mitte auf der Gerade der Gelenke liegt.
- **Doppelpendel**: Der Körper kann sich nicht drehen und nur senkrecht zu den Bielles ziehen, so dass die Mitte der unsachgemäße Punkt der Richtung der Bielle ist.

Mit zwei Loslager oder einem Loslager und einem Pendel ist das Zentrum der Schnittpunkt der beiden Geraden. Mit einem festem Gelenk in $A$ und einem Loslager in $B$ sollte das Zentrum $A$ sein und auf dem normalen für $B$; wenn der normale für $B$ nicht durch $A$ geht, bleibt der Körper still. Auf dieser Grundlage wird die Filmanalyse durchgeführt, die in diesem Zusammenhang auf die Zwänge und die Labilität eingegangen ist.
:::

:::esempio{titolo="Stab auf Boden und Wand"}
Die Stange $AB$ in der Abbildung hat in $A = (4, 0)$ ein Loslager, der auf dem horizontalen Boden fließt und in $B = (0, 3)$ ein Loslager, der auf der vertikalen Wand fließt. Der normale Boden für $A$ ist die Gerade $x = 4$, die Normale an der Wand für $B$ ist die Gerade $y = 3$, also ist der Mittelpunkt $C = (4, 3)$. Wenn sich $A$ nach rechts um $u_A = 6\,\mathrm{mm}$ bewegt, ergibt sich aus der Formel $u_A = -\varphi\,(y_A - y_C) = 3\,\mathrm{m} \cdot \varphi$ $\varphi = 0{,}002\,\mathrm{rad}$ gegen den Uhrzeigersinn. Dann $v_B = \varphi\,(x_B - x_C) = 0{,}002 \cdot (-4)\,\mathrm{m} = -8\,\mathrm{mm}$, dann $B$ um $8\,\mathrm{mm}$. Die beiden Bewegungen haben die gleiche Komponente entlang des Stabs, wie das Theorem auf den Komponenten entlang der Verbindungsleitung erfordert: $(\vec{s}_A - \vec{s}_B) \cdot \overrightarrow{BA} = 6 \cdot 4 + 8 \cdot (-3) = 0$.

::struttura{nodi="A,4,0;B,0,3" aste="A-B" vincoli="A,carrello;B,carrello,180" punti="4,3,C,centro" tratteggi="4,0 4,3.5;0,3 4.5,3" frecce="4,0,5.3,0,s_A;0,3,0,1.6,s_B" titolo="Die Normalen auf die Gleitflächen beider Loslager schneiden sich im Drehpol $C$"}

:::

## Starrkörpersysteme und Relativpole

Eine Struktur, die aus mehreren Körpern besteht, die durch innere Bindungen verbunden sind, die sich bewegen können, wird **kinematische Kette** genannt. Jeder Körper hat seine eigene unendliche starre Körperverlagerung, mit seiner eigenen Rotation und Mitte.

:::definizione{#centro-relativo titolo="Relatives Drehzentrum"}
$i$ und $j$ seien zwei Körper in einem System, das sich in unendlichen starren Körperverschiebungen $\vec{s}_i$ und $\vec{s}_j$ mit Rotationen $\varphi_i$ und $\varphi_j$ auf die gesamte Ebene erstreckt. Das **relative Drehzentrum** $C_{ij}$ ist der Punkt, an dem die beiden Verschiebungen zusammenfallen:
$$
\vec{s}_i(C_{ij}) = \vec{s}_j(C_{ij}) .
$$
Der Unterschied $\vec{s}_j - \vec{s}_i$ ist eine unendliche starre Verschiebung mit Drehung $\varphi_j - \varphi_i$, das heißt, die Verschiebung des Körpers $j$ von einem Beobachter gesehen solidarisch mit Körper $i$, und $C_{ij}$ ist der Mittelpunkt. Für das Theorie der Existenz des Drehzentrums $C_{ij}$ existiert und ist einzigartig, wenn $\varphi_i \neq \varphi_j$, und es ist unsachgemäß, wenn $\varphi_i = \varphi_j$; außerdem $C_{ij} = C_{ji}$. Um sie von den relativen Zentren zu unterscheiden, werden die Zentren $C_1$, $C_2$,... der einzelnen Körper **absoluten Zentren** genannt.
:::

:::osservazione{#vincoli-interni-e-centro titolo="Auswirkungen der internen Zwänge auf das relative Zentrum"}
- Ein **Innenscharnier** in $B$ zwischen den Körpern $i$ und $j$ schiebt $B$ als Punkt der beiden Körper auf, also $C_{ij} = B$.
- Ein **Pendol**, das heißt eine Zweierschraube, die die beiden Körper verbindet, erlaubt nur relative Verschiebungen senkrecht zur Zweierschraube, so dass $C_{ij}$ auf der Gerade der Zweierschraube steht.
- Eine **interne Parallelverbindung** verhindert eine relative Rotation, so dass $\varphi_i = \varphi_j$ und $C_{ij}$ der Punkt in Unendlichkeit in Richtung der Pendelstäbe ist.
:::

## Polsätze für kinematische Ketten

Die Zentren einer Kette können mit zwei kollinearen Theoremen gefunden werden, die von der Definition eines relativen Zentrums folgen.

::::teorema{#primo-teorema-catene titolo="Erster Polsatz"}
Es seien $1$ und $2$ zwei starre Körper mit absoluten Zentren $C_1$, $C_2$ und relative Mitte $C_{12}$, in einer Verschiebung mit Drehungen $\varphi_1$, $\varphi_2$ Nicht beides ist unwichtig. Dann sind $C_1$, $C_2$ und $C_{12}$ ausgerichtet. Wenn die absoluten Zentren endlich sind, erfüllen die Rotationen
$$
\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}} .
$$
Das Theorem dient dazu, ein Zentrum zu finden, wenn die anderen beiden bekannt sind, oder wenn eines davon und eine Gerade, auf der die dritte steht, bekannt sind. Das Verhältnis zwischen den Vektoren gibt das Verhältnis zwischen den Drehungen: Wenn $C_{12}$ innerhalb des Segments $C_1 C_2$ ist, drehen die beiden Körper in entgegengesetzten Versen, wenn sie außen sind, drehen sie in derselben Richtung. Mit einem absoluten unpassenden Zentrum bedeutet die Ausrichtung, dass die Gerade für $C_{12}$ und für das andere Zentrum die Richtung des falschen Zentrums hat.

:::dimostrazione
Schreib die Verschiebung von $C_{12}$ auf zwei Arten. Angenommen, beide absoluten Zentren sind endlich. Als ein Punkt des Körpers $1$ rotierend um $C_1$ und des Körpers $2$ rotierend um $C_2$, hat Punkt $C_{12}$ Verschiebungen
$$
\vec{s}_1(C_{12}) = \varphi_1\,\hat{k} \times \overrightarrow{C_1 C_{12}} ,
\qquad
\vec{s}_2(C_{12}) = \varphi_2\,\hat{k} \times \overrightarrow{C_2 C_{12}} .
$$
Die beiden Bewegungen sind nach Definition des relativen Zentrums gleich, also $\hat{k} \times \big( \varphi_1\,\overrightarrow{C_1 C_{12}} - \varphi_2\,\overrightarrow{C_2 C_{12}} \big) = \vec{0}$. Das Produkt $\hat{k} \times \vec{w}$ ist der $\vec{w}$-Wandler, der in einem rechten Winkel gedreht wurde und nur für $\vec{w} = \vec{0}$; daher $\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}}$ abgesagt wird. Wenn die beiden Drehungen nicht null sind, sind die Vektoren $\overrightarrow{C_1 C_{12}}$ und $\overrightarrow{C_2 C_{12}}$ parallel und haben die extreme $C_{12}$ gemeinsam, so dass $C_1$, $C_2$ und $C_{12}$ auf einer Gerade stehen. Wenn $\varphi_2 = 0$, der Bericht $\varphi_1\,\overrightarrow{C_1 C_{12}} = \vec{0}$ zu $\varphi_1 \neq 0$ gibt, dann $C_{12} = C_1$ und die drei Punkte sind noch in Einklang.

Man nimmt an, dass der Körper $2$ mit $\vec{d} \neq \vec{0}$ Verschiebungen transliert, das heißt, dass $C_2$ unsachgemäß ist. Die Gleichheit der Bewegungen in $C_{12}$ wird $\varphi_1\,\hat{k} \times \overrightarrow{C_1 C_{12}} = \vec{d}$, so $\overrightarrow{C_1 C_{12}}$ ist senkrecht zu $\vec{d}$ und die Gerade $C_1 C_{12}$ hat die Richtung senkrecht zu den Bewegungen des Körpers $2$, das ist die Richtung der unsachgemäßen Mitte $C_2$.
:::
::::

:::osservazione{#centri-non-allineati titolo="Nicht synchronisierte Zentren"}
Wenn die Bindungen $C_1$, $C_2$ und $C_{12}$ drei eigene Positionen nicht ausgerichtet, das erste Theorem der kinematischen Ketten ist nur mit $\varphi_1 = \varphi_2 = 0$ zufrieden, dann können die beiden Körper am meisten ziehen. In drei Gelenken, mit den festen Gelenken $A$, $B$ und dem nicht ausgerichteten inneren Gelenk $C$, sind die Zentren $C_1 = A$, $C_2 = B$, $C_{12} = C$ und der Bogen bleibt stehen, weil die festen Gelenke auch die Übertragung verhindern. Auf dieser Grundlage wird die Methode der Zentren der kinematographischen Analyse angewandt, bei der auf die Zwänge und die Labilität verwiesen wird.
:::

:::esempio{titolo="Portale mit einem inneren Gelenk"}
Das Portal in der Abbildung besteht aus dem Gehäuse $1$ mit dem Recht $AB$ und dem Querabschnitt $BD$ und dem Oberkörper $2$ mit dem Querabschnitt $DE$ und dem Recht $EF$; $A = (0, 0)$ ist ein festes Gelenk, $D = (3, 4)$ ein innerer Gelenk, $F = (6, 0)$ ein Loslager, der auf einer horizontalen Ebene fließt. Der feste Gelenk gibt $C_1 = A$ und das innere Gelenk gibt $C_{12} = D$. Das Zentrum $C_2$ steht auf der vertikalen $F$, normal auf der Gleitfläche, und, für das erste Theorem der kinematischen Ketten, auf der Geraden $AD$ Gleichung $y = \dfrac{4}{3}x$; $C_2 = (6, 8)$. Die Beziehung zwischen den Drehungen gibt
$$
\varphi_1 \begin{pmatrix} 3 \\ 4 \end{pmatrix} = \varphi_2 \begin{pmatrix} 3 - 6 \\ 4 - 8 \end{pmatrix}
\quad\Longrightarrow\quad
\varphi_2 = -\varphi_1 .
$$
Die Körper drehen sich in entgegengesetzte Richtungen, weil $D$ im Segment $C_1 C_2$ liegt. Das Loslager $F$ bewegt sich um $u_F = -\varphi_2\,(y_F - y_{C_2}) = -8\,\mathrm{m} \cdot \varphi_1$, nach links, wenn $\varphi_1 > 0$.

::struttura{nodi="A,0,0;B,0,4;D,3,4;E,6,4;F,6,0" aste="A-B;B-D;D-E;E-F" cerniere="D" vincoli="A,cerniera;F,carrello" punti="6,8,C_2,centro" etichette="-1,0.5,C_1;2.4,4.6,C_12" tratteggi="0,0 6.3,8.4;6,0 6,8.5" titolo="Der Drehpol $C_2$ ist der Schnittpunkt der Vertikalen durch das Loslager $F$ mit der Verbindungsgeraden von $C_1 = A$ und $C_{12} = D$"}

:::

::::teorema{#secondo-teorema-catene titolo="Zweiter Polsatz"}
Sian $1$, $2$, $3$ drei starre Körper in einer Verschiebung mit Drehung $\varphi_1$, $\varphi_2$, $\varphi_3$ nicht alle gleich. Dann werden die drei relativen Zentren $C_{12}$, $C_{13}$, $C_{23}$ ausgerichtet. Das Theorem gibt das relative Zentrum von zwei nicht direkt miteinander verbundenen Körpern, wie die beiden Rittime eines Portals; zusammen mit dem ersten Theorem, das auf jedes der drei Körperpaare angewendet wird, liefert es die Geraden, auf denen die Zentren einer Kette von drei Körpern stehen.

:::dimostrazione
Es handelt sich um Bewegungen im Zusammenhang mit Körper $1$, d. h. $\vec{s}_2 - \vec{s}_1$ und $\vec{s}_3 - \vec{s}_1$: Es handelt sich um unzählige starre Bewegungen mit Drehungen $\varphi_2 - \varphi_1$ und $\varphi_3 - \varphi_1$, die nicht beide null sind. Für die Definition des relativen Zentrums ist das Zentrum von $\vec{s}_2 - \vec{s}_1$ $C_{12}$ und das Zentrum von $\vec{s}_3 - \vec{s}_1$ $C_{13}$. Die beiden relativen Verschiebungen sind an dem Punkt, wo $\vec{s}_2 - \vec{s}_1 = \vec{s}_3 - \vec{s}_1$, d. h. wo $\vec{s}_2 = \vec{s}_3$, also ihr relatives Zentrum ist $C_{23}$. Das erste Theorem der kinematischen Ketten, das auf die beiden relativen Bewegungen angewandt wird, als ob sie die von zwei Körpern wären, stellt daher sicher, dass $C_{12}$, $C_{13}$ und $C_{23}$ aufeinander abgestimmt sind.
:::
::::

:::esempio{titolo="Gelenkviereck"}
Im abgebildeten Rahmen werden die Karosserien $1 = AB$, $2 = BC$ und $3 = CD$ durch innere Gelenke $B = (0, 4)$ und $C = (3, 4)$ verbunden, und $A = (0, 0)$ und $D = (6, 0)$ sind feste Stifte. So $C_1 = A$, $C_3 = D$, $C_{12} = B$ und $C_{23} = C$. $C_2$ liegt auf der Linie $C_1 C_{12}$, d.h. $x = 0$, und auf der Linie $C_3 C_{23}$ mit der Gleichung $y = -\dfrac{4}{3}(x - 6)$, was $C_2 = (0, 8)$ ergibt. Das Zentrum $C_{13}$ liegt auf der Linie $C_1 C_3$, das heißt $y = 0$, und, durch das zweite Theorem, auf $C_{12} C_{23}$, das heißt $y = 4$. Die beiden Linien sind parallel, $C_{13}$ ist also der Punkt in der Unendlichkeit in horizontaler Richtung und die beiden Säulen haben die gleiche Rotation, $\varphi_3 = \varphi_1$. Die Anwendung des ersten Satzes auf Körper $1$ und $2$ ergibt $\varphi_1 \cdot (0, 4) = \varphi_2 \cdot (0, -4)$, also $\varphi_2 = -\varphi_1$.

::struttura{nodi="A,0,0;B,0,4;C,3,4;D,6,0" aste="A-B;B-C;C-D" cerniere="B;C" vincoli="A,cerniera;D,cerniera" punti="0,8,C_2,centro" tratteggi="0,4 0,8.4;6,0 -0.3,8.4" titolo="Der Drehpol $C_2$ des Riegels ist der Schnittpunkt der beiden Stielachsen. Der Relativpol $C_{13}$ der Stiele liegt im Unendlichen, da die Geraden $AD$ und $BC$ parallel sind"}

:::

## Verschiebungspläne

Bei Körpern einer Kette hängen vertikale Bewegungen nur von der Assisse und horizontalen nur von der Sortierung ab und sind durch segmentförmige gerade Diagramme dargestellt.

:::teorema{#diagrammi-spostamenti titolo="Vertikale und horizontale Verschiebungen eines Körpers"}
$i$ sei ein Körper mit endlichem Zentrum $C_i = (x_{C_i}, y_{C_i})$ und Rotation $\varphi_i$. Die vertikale Verschiebung eines beliebigen Punktes hängt nur von seiner horizontalen und die horizontale Verschiebung nur von seiner vertikalen Koordinaten ab:
$$
v = \varphi_i\,(x - x_{C_i}) ,
\qquad
u = -\varphi_i\,(y - y_{C_i}) .
$$
Dies ergibt sich aus den Formeln zur Rotationsmitte. Im **vertikalen Verschiebungsdiagramm** $v(x)$ einer Kette, die entlang eines horizontalen Ausgangslinie gezeichnet ist, trägt jeder Körper daher ein Liniensegment mit Steigung $\varphi_i$ und Nullwert auf der vertikalen Linie durch seine Mitte $C_i$ bei. In der **horizontalen Verschiebungsdiagramm** $u(y)$, die entlang einer vertikalen Basislinie gezeichnet wurde, hat jedes Körpersegment Steigung $-\varphi_i$ und Nullwert auf der horizontalen Linie durch seine Mitte. Für einen Körper in der Verschiebung sind $u$ und $v$ konstant. An einem inneren Gelenk sind die Diagramme kontinuierlich, weil das Gelenk die gleiche Verschiebung hat, die als ein Punkt von jedem Körper betrachtet wird.
:::

:::osservazione{#spostamenti-di-una-catena titolo="Verschiebungen einer Kette in einen Grad der Freiheit"}
In einer Kette mit einem Grad der Freiheit hängt die Bewegung von einem einzigen Parameter ab, in der Regel die Rotation $\varphi_1$ eines Körpers. Nachdem man die absoluten und relativen Zentren gefunden hat, werden die Drehungen der anderen Körper aus $\varphi_1$ mit dem Bericht $\varphi_i\,\overrightarrow{C_i C_{ij}} = \varphi_j\,\overrightarrow{C_j C_{ij}}$ des ersten Theorems der kinematisierten Ketten gewonnen, wobei man von einem Körper zum nächsten geht; die Verschiebungen der Punkte werden dann mit den Formeln des Zentrums geschrieben. Die Verschiebung eines inneren Gelenkes, der mit den beiden Körpern berechnet wird, die er verbindet, muß gleich sein, und das ist die Kontrolle der Konten. Das vertikale Bewegungsdiagramm eines Mechanismus ist das Instrument zur Berechnung der virtuellen Arbeiten der vertikalen Lasten und - nach der kinematischen Methode - der Einflusslinien: Es wird auf die Argumente zum Prinzip der virtuellen Arbeit und zu den Einflusslinien verwiesen.
:::

:::esempio{titolo="Zweiteiliger Balken"}
Der Balken in der Abbildung hat einen festen Gelenk in $A = (0, 0)$, ein inneres Gelenk in $B = (4, 0)$ und ein Loslager in $C = (7, 0)$, der auf einer horizontalen Ebene fließt. Die Zentren sind $C_1 = A$ und $C_{12} = B$; das Zentrum $C_2$ steht auf der Vertikalen für $C$ und auf der Gerade $AB$, also $C_2 = C$. Vom ersten Theorem der kinematischen Ketten $\varphi_1 \cdot 4\,\mathrm{m} = \varphi_2 \cdot (4 - 7)\,\mathrm{m}$, also $\varphi_2 = -\dfrac{4}{3}\varphi_1$. Die vertikalen Bewegungen sind
$$
\begin{aligned}
v(x) &= \varphi_1\,x & &(0 \le x \le 4\,\mathrm{m}) \\[4pt]
v(x) &= -\frac{4}{3}\varphi_1\,(x - 7) & &(4\,\mathrm{m} \le x \le 7\,\mathrm{m})
\end{aligned}
\ ,
$$
und bei Gelenk $B$ ergeben beide Segmente den gleichen Wert $v_B = 4\,\mathrm{m} \cdot \varphi_1$.

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,carrello" tratteggi="0,0 4,1 7,0" titolo="Zweiteiliger Balken und verschobene Lage (gestrichelt) für $\varphi_1 > 0$"}

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,carrello" diagramma="0,0,4,0,s;4,0,7,0,4-4*s/3" titolo="Verlauf der vertikalen Verschiebungen $\dfrac{v}{\varphi_1}$ ($\mathrm{m}$)"}

:::

:::esempio{titolo="Balken mit einem Doppelpendel"}
Im Balken in der Abbildung hat der Körper $1$ einen festen Gelenk in $A = (0, 0)$, das innere Gelenk $B = (4, 0)$ verbindet ihn mit dem Körper $2$, und in $C = (7, 0)$ hat der Körper $2$ ein doppeltes Pendel mit horizontalen Beilen. Das Doppelpendel verhindert, dass der Körper $2$ sich dreht und horizontal streift, so dass $C_2$ der unsachgemäße Punkt der horizontalen Richtung ist. Die Linie $C_1 C_{12}$ ist die Gerade $AB$, horizontal, so dass die drei Zentren ausgerichtet sind und die Kette bewegt sich. Der Körper $1$ dreht sich um $A$ und der Körper $2$ zieht vertikal mit dem Verschieben von $B$, $v = 4\,\mathrm{m} \cdot \varphi_1$. Das vertikale Bewegungsdiagramm ist ein Segment, das auf $AB$ und ein horizontales Segment auf $BC$ geneigt ist.

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,doppio-pendolo,0" tratteggi="0,0 4,1 7,1" titolo="Der Körper $BC$ mit horizontalem Fernpol verschiebt sich vertikal (verschobene Lage gestrichelt)"}

:::
