---
titolo: "Arbeit, Energie und Leistung"
sommario: "Vorzeichen der Arbeit, kinetische und potenzielle Energie, Energiebilanzen mit und ohne Reibung, Leistung und Wirkungsgrad."
---

## Arbeit einer konstanten Kraft

:::definizione{#lavoro titolo="Kraft und Verschiebung"}
Die **Arbeit** ist die Energie, die eine Kraft bei der Verschiebung eines Körpers auf diesen überträgt. Kraft und Verschiebung sind Vektoren. Solche Größen beschreibt man durch einen Zahlenwert (den **Betrag**), eine Richtung und einen Richtungssinn. Wir bezeichnen die konstante Kraft mit $\vec F$, die Verschiebung mit $\vec s$, ihre Beträge mit $F$ und $s$ und den Winkel zwischen den beiden Vektoren mit $\theta$ (gesprochen „Theta“). Die Arbeit bezeichnen wir mit $W$. Sie beträgt
$$
W=Fs\cos\theta=F_\parallel s,\qquad 1\,\mathrm{J}=1\,\mathrm{N\,m}.
$$
- $\cos\theta$ (siehe "Kosinus der Theta") ist die Zahl, mit der die Länge eines Vektors, der bei $\theta$ geneigt ist, multipliziert wird, um seine Projektion zu erhalten. Es ist $1$ für $0^\circ$, $\dfrac12$ für $60^\circ$, $0$ für $90^\circ$ und $-1$ für $180^\circ$.
- $F_\parallel=F\cos\theta$ ist die **parallel-Komponente** der Kraft, d.h. ihre Projektion auf die Gerade der Verschiebung, die mit dem Zeichen $+$ aufgenommen wird, wenn sie in Richtung der Verschiebung zeigt und mit dem Zeichen $-$, wenn sie den entgegengesetzten Weg zeigt.
- Die Arbeit wird in **joules** ($\mathrm J$) gemessen, der Energieeinheit des Internationalen Einheitensystems (SI). Ein Joule ist die Arbeit, die von einer Kraft eines Newtons ($\mathrm N$, die Krafteinheit) über einen Meter in seine eigene Richtung ausgeführt wird.

$F$ und $s$ sind Größen, das heißt positive Zahlen, also das Vorzeichen der Arbeit kommt von der Projektion $F_\parallel$.
- Wenn der Winkel weniger als $90^\circ$ ist, ist der Kosinus positiv und die Arbeit ist **positiv**. Die Kraft hat einen Teil in Richtung Bewegung und gibt dem Objekt Energie.
- Wenn der Winkel größer als $90^\circ$ ist, ist der Kosinus negativ und die Arbeit ist **negativ**. Die Kraft hat einen gegenläufigen Teil der Bewegung und nimmt Energie vom Objekt weg. Mit $\theta=180^\circ$ hat man $\cos180^\circ=-1$, also eine Kraft von $8\,\mathrm N$ gegenüber einer Verschiebung von $5\,\mathrm m$ tut $-40\,\mathrm J$.
- Wenn die Kraft senkrecht zur Verschiebung ist ($\theta=90^\circ$), ist die Projektion Null und die Arbeit Null.

Die Arbeit ist eine **scalar**-Menge, d.h. eine Zahl mit einer Einheit und keiner Richtung. Sein Vorzeichen zeigt, ob Energie in das Objekt eindringt oder es verlässt, nicht eine Richtung im Raum. Aus diesem Grund wird das Produkt $Fs\cos\theta$ das **Scalar Produkt** oder Skalarprodukt der Vektoren $\vec F$ und $\vec s$ genannt und ist $\vec F\cdot\vec s$ geschrieben.

Wenn mehrere Kräfte wirken, wird die Arbeit jeder einzelnen berechnet und die Ergebnisse werden dann mit ihren Vorzeichen hinzugefügt. Die **net-Kraft** ist die Einheitskraft, die allen angewandten Kräften entspricht. Für konstante Kräfte entspricht seine Arbeit der Summe der einzelnen Werke, weil die Projektion der resultierenden Kraft die Summe der Projektionen der einzelnen Kräfte ist.

Eine konstante Kraft, d.h. eine, deren Größe, Richtung und Sinn sich nie ändern, kann auch auf einem gekrümmten Pfad wirken, der in kurze, fast gerade Abschnitte unterteilt ist. Die Arbeit an jedem Abschnitt verwendet die Projektion dieses Abschnitts auf die feste Richtung der Kraft. Die Projektionen der Abschnitte fügen sich in die Projektion der Gesamtverschiebung, d.h. des Segments vom Ausgangspunkt zum Endpunkt, ein. So macht beispielsweise eine horizontale Kraft von $12\,\mathrm N$ entlang eines Bogens, der $3\,\mathrm m$ rechts vom Ausgangspunkt endet, $36\,\mathrm J$, unabhängig von der Länge des Bogens. Wenn das Objekt zum Ausgangspunkt zurückkehrt, ist die Gesamtverschiebung Null und die Gesamtarbeit Null.
:::

:::esempio{titolo="Wirksame Projektion einer schräg angreifenden Kraft"}
Ein Koffer bewegt $3\,\mathrm{m}$ entlang eines Bodens. Ein Seil zieht es mit $20\,\mathrm{N}$ bei $60^\circ$ zum Verschieben. Da $\cos60^\circ=\dfrac12$ ist die Projektion entlang des Bodens $20\cos60^\circ\,\mathrm{N}=10\,\mathrm{N}$, so dass das Seil $10\cdot3\,\mathrm J=30\,\mathrm{J}$ Arbeit leistet.

Der vertikale Teil des Zugs ist senkrecht zur horizontalen Verschiebung, so dass seine Arbeit ist Null. Es ändert nur die Kontaktkräfte, das heißt, wie hart der Koffer auf dem Boden drückt. Gewicht und die **Normalkraft** (die Kraft, mit der der Boden den Koffer senkrecht zum Boden stützt) sind ebenfalls vertikal und arbeiten für diese Verschiebung nicht. Wenn der Koffer mit Reibung gleitet, widersetzt sich Reibung der Bewegung und wirkt zusätzlich negativ.

::grafico{assi=0 uguale=1 linee="-0.7,0 4.2,0" vettori="0,0,3,0,s;0,0,1.3,2.25,F" segmenti="1.3,0,1.3,2.25" xmin=-0.8 xmax=4.3 ymin=-0.6 ymax=2.8 titolo="Kraft und Verschiebung bilden einen Winkel von 60°. Die waagerechte Komponente beträgt die Hälfte des Kraftbetrags."}
:::

:::osservazione{#area-lavoro titolo="Arbeit als Fläche mit Vorzeichen"}
Betrachten Sie einen Graphen mit der Position $x$ des Objekts entlang der Bewegung auf der horizontalen Achse und der parallelen Komponente der Kraft auf der vertikalen Achse. In einem Abschnitt, in dem die Kraft konstant ist, ist der Graph ein horizontales Segment und die Arbeit $F_\parallel\cdot\Delta x$ ist der Bereich des Rechtecks zwischen dem Segment und der Achse ($\Delta x$, "delta x", ist die Länge des Abschnitts). Die Basis wird in Metern und die Höhe in Newton gemessen, so dass die Fläche in Joule gemessen wird. Der Bereich ist **signiert**: ein Rechteck über der Achse zählt als positives Werk, eins unterhalb der Achse als negatives Werk.

Für eine Reihe von Abschnitten werden die Bereiche mit ihren Vorzeichen hinzugefügt. Eine Kraft, die linear wächst, d.h., um gleiche Mengen über gleiche Distanzen, hat ein abfallendes Segment als Graph.
- Wenn es von Null anfängt, ist der Bereich ein Dreieck, und die Arbeit ist die Hälfte der Grundzeiten Höhe.
- Wenn es von einem Wert von nicht Null ausgeht, ist der Bereich ein Trapez. Die Arbeit ist die **durchschnittliche Kraft**, das heißt das Mittel der Anfangs- und Endkräfte, multipliziert mit der Länge des Abschnitts. Eine Kraft, die von $4$ auf $10\,\mathrm N$ über $3\,\mathrm m$ steigt, macht $\dfrac{4+10}{2}\cdot3\,\mathrm J=21\,\mathrm J$.

Diese Interpretation wird verwendet, um die Energie einer Feder abzuleiten.
:::

:::esempio{titolo="Positive und negative Fläche"}
Ein Wagen bewegt sich vorwärts auf einer horizontalen Spur. Die Komponente der Kraft entlang der Bewegung ist $6\,\mathrm N$ über die ersten $4\,\mathrm m$ und $-4\,\mathrm N$ über die nächsten $3\,\mathrm m$.
- Im ersten Abschnitt überträgt die Kraft $6\cdot4\,\mathrm J=24\,\mathrm J$ auf den Wagen.
- Im zweiten Abschnitt entfernt es $4\cdot3\,\mathrm J=12\,\mathrm J$, das heißt, es tut $-12\,\mathrm J$.

Die Gesamtarbeit beträgt $(24-12)\,\mathrm J=12\,\mathrm J$, über eine zurückgelegte Strecke von $7\,\mathrm m$. Das Hinzufügen der beiden Bereiche ohne Zeichen würde $36\,\mathrm J$ ergeben und würde nicht die Änderung der Richtung der Kraft erklären, daher zählt das Rechteck unterhalb der Achse als negativ.

::grafico{linee="0,6 4,6;4,-4 7,-4" area="6;0;0;4|0;-4;4;7" segmenti="4,0,4,6;4,0,4,-4;7,0,7,-4" xmin=-0.3 xmax=7.8 ymin=-5.5 ymax=7.5 nomi="x (m),F (N)" titolo="Der orientierte Flächeninhalt von 0 bis 4 m beträgt +24 J und der von 4 bis 7 m beträgt −12 J."}
:::

## Kinetische Energie

::::teorema{#cinetica titolo="Die Gesamtarbeit verändert die kinetische Energie"}
Ein **Materialpunkt** ist ein Körper, dessen Größe nicht in dem untersuchten Problem zählt. Die **Geschwindigkeit** $v$ ist der Betrag der Geschwindigkeit, d.h. wie viele Meter das Objekt in einer Sekunde ohne Zeichen bedeckt. Ein Teilchen mit Masse $m$ und Geschwindigkeit $v$ hat **kinetische Energie**
$$
K=\frac12mv^2.
$$
Bei Masse in Kilogramm und Geschwindigkeit in Metern pro Sekunde ergibt sich das Ergebnis in $\mathrm{kg\,m^2/s^2}$, das ist das Joule. Die Geschwindigkeit erscheint quadratisch, wenn sie sich also verdreifacht, wird die kinetische Energie neunmal größer.

Die **net-Arbeit** $W_{\mathrm{tot}}$ ist die Summe der Arbeit, die von allen Kräften, die auf das Objekt über einem Bein wirken, durchgeführt wird. Das **Arbeits-Kinetik-Theorem** besagt, dass die Netzarbeit der Veränderung der kinetischen Energie entspricht, d.h. der Endenergie minus Ausgangsenergie:
$$
W_{\mathrm{tot}}=\Delta K=K_f-K_i.
$$
Das Symbol $\Delta$ ("delta") bedeutet immer Endwert minus Ausgangswert. Eine Kraft kann positive Arbeit leisten, während andere negative Arbeit tun. Die Veränderung der kinetischen Energie hängt von der Summe ab. Wenn das Netz positiv arbeitet, beschleunigt das Objekt, wenn es negativ ist, verlangsamt das Objekt, und wenn es Null ist, endet das Objekt mit der gleichen Geschwindigkeit, mit der es begann.
:::dimostrazione
Betrachten Sie ein gerades Segment, entlang einer Achse, auf der die resultierende Kraft $F_R$ konstant ist und entlang der Achse gerichtet ist. Das Netz ist das Werk der resultierenden Kraft, d.h. $F_R\Delta x$.

Newtons zweites Gesetz besagt, dass $F_R=ma$, wo $a$ die Beschleunigung ist, mit Zeichen entlang der Achse. Also gilt $W_{\mathrm{tot}}=ma\Delta x$.

Bei konstanter Beschleunigung hält das Verhältnis $v_f^2-v_i^2=2a\Delta x$, also $a\Delta x=\dfrac{v_f^2-v_i^2}{2}$. Ersetzen wird erreicht
$$
W_{\mathrm{tot}}=ma\Delta x=\frac12m(v_f^2-v_i^2)=K_f-K_i.
$$
Das Ergebnis gilt auch, wenn die Kraft variiert. In diesem Fall wird die Bewegung in kurze Abschnitte unterteilt, auf denen die Kraft fast konstant ist, und die Energieänderungen der Abschnitte werden hinzugefügt. Die Zwischenbedingungen stornieren, weil die Energie am Ende jedes Abschnitts die Anfangsenergie des nächsten Abschnitts ist, und $K_f-K_i$ bleibt.
:::
::::

:::esempio{titolo="Bremsen durch Verringerung der kinetischen Energie"}
Ein Wagen von $2\,\mathrm{kg}$ verlangsamt sich von $6$ auf $4\,\mathrm{m/s}$. Seine kinetischen Energien an den Endpunkten sind
$$
K_i=\frac12\cdot2\cdot6^2\,\mathrm J=36\,\mathrm J,\qquad K_f=\frac12\cdot2\cdot4^2\,\mathrm J=16\,\mathrm J.
$$
Das Netz ist $(16-36)\,\mathrm J=-20\,\mathrm{J}$. Das Vorzeichen ist negativ, weil die Geschwindigkeit sinkt.

Wenn die einzige horizontale Kraft Reibung von konstanter Helligkeit $f$ ist und der Wagen $5\,\mathrm{m}$ fährt, ist die Arbeit der Reibung $-f\cdot5\,\mathrm m$. Das Setzen dieser gleich $-20\,\mathrm J$ gibt den Betrag $f=\dfrac{20}{5}\,\mathrm{N}=4\,\mathrm{N}$.

Mit $m=2\,\mathrm{kg}$ hat man $K=\dfrac12\cdot2\cdot v^2=v^2$ in Joule. Im Diagramm I ist der erste Punkt und F der letzte Punkt.

::grafico{f="x^2" punti="4,16,pieno,F;6,36,pieno,I" xmin=0 xmax=6.7 ymin=0 ymax=44 nomi="v (m/s),K (J)" titolo="Bei 2 kg ist der Zahlenwert der Energie in Joule das Quadrat des Zahlenwerts der Geschwindigkeit in m/s."}
:::

:::esempio{titolo="Energie von einem Abschnitt zum nächsten übertragen"}
Ein Wagen von $2\,\mathrm{kg}$ kommt in eine $3\,\mathrm{m/s}$ Strecke, also mit $K_i=\dfrac12\cdot2\cdot3^2\,\mathrm J=9\,\mathrm J$.
- Über die ersten $4\,\mathrm m$ leistet die resultierende Kraft $16\,\mathrm J$ Arbeit. Am Übergang hat der Wagen $(9+16)\,\mathrm J=25\,\mathrm J$. Da $v^2=\dfrac{2K}{m}=25\,\mathrm{m^2/s^2}$ ist es auf $5\,\mathrm{m/s}$.
- Über die nächsten $3\,\mathrm m$ macht eine Bremse $-9\,\mathrm J$. Der zweite Abschnitt beginnt mit dem $25\,\mathrm J$ bereits erreicht, so bleiben $(25-9)\,\mathrm J=16\,\mathrm J$ und die Endgeschwindigkeit beträgt $4\,\mathrm{m/s}$.

In der Grafik von $K$ gegen Position $x$ ist die **Slope** eines Segments das Verhältnis, wie stark die Energie zur Länge des Abschnitts ansteigt. Auf jedem Abschnitt ist die resultierende Kraft konstant, so dass die Steigung der Komponente der resultierenden Kraft entlang der Bewegung entspricht. Das erste Segment steigt um $16\,\mathrm J$ über $4\,\mathrm m$, so dass die resultierende Kraft $\dfrac{16}{4}\,\mathrm N=4\,\mathrm N$ beträgt. Die zweite fällt um $9\,\mathrm J$ über $3\,\mathrm m$, also ist es $-3\,\mathrm N$. Zwischen A und C steigt die Energie um $(16-9)\,\mathrm J=7\,\mathrm J$, d.h. durch das Netz auf dem gesamten Weg.

::grafico{linee="0,9 4,25 7,16" punti="0,9,pieno,A;4,25,pieno,B;7,16,pieno,C" xmin=-0.4 xmax=7.8 ymin=0 ymax=31 nomi="x (m),K (J)" titolo="In B endet der Schub und die Bremsphase beginnt. Die Energie bleibt beim Übergang stetig."}
:::

## Potentielle Energie im Gravitationsfeld

:::definizione{#potenziale titolo="Höhenabhängige Energie"}
Das Gewicht eines Gegenstandes der Masse $m$ ist die Kraft $mg$ nach unten gerichtet, wobei $g$ die Beschleunigung durch die Schwerkraft ist. In der Nähe des Bodens $g$ wird als konstant genommen. Es ist etwa $9{,}8\,\mathrm{m/s^2}$ und in den Übungen wird es oft auf $10\,\mathrm{m/s^2}$ gerundet.

Sie wählen eine Ebene von **Tit Null**, z. B. der Boden. Die **Tasso** $h$ eines Punktes ist seine Höhe, gemessen in der vertikalen von dieser Ebene, und ist positiv über der gewählten Ebene und negativ unten. Die **Gravitationspotentialenergie** des Objekts ist
$$
U_g=mgh.
$$

Zwischen einer Anfangshöhe $h_i$ und einer Endhöhe $h_f$ halten sich folgende Verhältnisse:
$$
\Delta U_g=mg(h_f-h_i),\qquad W_g=mg(h_i-h_f)=-\Delta U_g.
$$
Die zweite Formel folgt aus der Definition der Arbeit. Das Gewicht ist vertikal und die Punkte nach unten, also nur die vertikale Verschiebung $h_f-h_i$, die nach oben gemessen wird, zählt und die Arbeit des Gewichts ist $-mg(h_f-h_i)$.
- Beim Absteigen von $h_f<h_i$ sinkt die potentielle Energie und das Gewicht funktioniert **positiv**.
- Wenn $h_f>h_i$ steigt, so steigt die potentielle Energie und Gewicht funktioniert **negativ**.
- Auf einem Pfad, der zur Starthöhe zurückkehrt, ist die Arbeit des Gewichts gleich Null.

Die Änderung der Nullebene fügt die gleiche Konstante zu der Energie an jedem Punkt hinzu. Der Unterschied zwischen zwei Höhen ändert sich nicht, so dass $\Delta U_g$ und die Arbeit des Gewichts auch unverändert sind.

Die Arbeit des Gewichts hängt nur von der Änderung der Höhe ab. Eine lange Rampe und eine kürzere mit den gleichen Endpunkten geben die gleiche Arbeit der Schwerkraft, obwohl Reibung entfernt unterschiedliche Mengen an Energie auf den beiden Rampen.
:::

:::esempio{titolo="Eine Endhöhe unterhalb des Nullniveaus"}
Ein Körper von $3\,\mathrm{kg}$ fällt von $h_i=2\,\mathrm{m}$ auf $h_f=-1\,\mathrm{m}$, mit $g=10\,\mathrm{m/s^2}$. Verhältnis zum gewählten Niveau
$$
U_i=3\cdot10\cdot2\,\mathrm J=60\,\mathrm{J},\qquad U_f=3\cdot10\cdot(-1)\,\mathrm J=-30\,\mathrm{J}.
$$
So $\Delta U_g=(-30-60)\,\mathrm J=-90\,\mathrm{J}$ und Gewicht $+90\,\mathrm{J}$ der Arbeit. Wenn die Null am Endpunkt gewählt wird, werden die Höhen $3\,\mathrm m$ und $0\,\mathrm m$, die Energien $90$ und $0\,\mathrm{J}$, und die Veränderung ist immer noch $-90\,\mathrm J$.

::grafico{f="30*x" punti="-1,-30,pieno,F;2,60,pieno,I" xmin=-1.6 xmax=2.5 ymin=-50 ymax=80 nomi="h (m),U (J)" titolo="Die Gewichtskraft verrichtet positive Arbeit, weil die potenzielle Energie von I nach F abnimmt."}
:::

:::esempio{titolo="Gleicher Höhenunterschied bei zwei Weglängen"}
Zwei Gleise verbinden die gleichen Punkte A und B. Beide fallen um $3\,\mathrm m$ (der **vertikale Tropfen**, das heißt der Höhenunterschied). Das erste ist das Segment AB, das $5\,\mathrm m$ lang ist von Pythagoras' Theorem, seit $\sqrt{3^2+4^2}=5$. Der zweite ist der gebogene Pfad, der $3\,\mathrm m$ gerade nach unten und dann $4\,\mathrm m$ horizontal geht, also ist er $7\,\mathrm m$ lang. Im Diagramm verwenden die vertikalen und horizontalen Richtungen die gleiche Skala, und die gebogene Linie stellt eine Spur mit einem sehr kurzen Übergang an der Ecke dar.

Für einen $2\,\mathrm{kg}$ Wagen mit $g=10\,\mathrm{m/s^2}$ arbeitet die Schwerkraft $2\cdot10\cdot3\,\mathrm J=60\,\mathrm J$ auf beiden Wegen.

Wenn ein **tangential** Widerstand, d.h. eine Kraft, die entlang der Strecke und entgegen der Bewegung gerichtet ist, von konstanter Helligkeit $4\,\mathrm N$ auch auf den Wagen wirkt, hängt seine Arbeit von der Länge der Strecke ab.
- Auf der ersten Strecke ist es $-4\cdot5\,\mathrm J=-20\,\mathrm J$ und das Netz ist $(60-20)\,\mathrm J=40\,\mathrm J$.
- Auf der zweiten ist es $-4\cdot7\,\mathrm J=-28\,\mathrm J$ und das Netz ist $(60-28)\,\mathrm J=32\,\mathrm J$.

Der Wagen erhält daher $8\,\mathrm J$ mehr Netzarbeit entlang der kürzeren Strecke. Dies setzt voraus, dass es beide Wege vervollständigen kann.

::grafico{assi=0 uguale=1 linee="0,3 4,0;0,3 0,0 4,0" punti="0,3,pieno,A;4,0,pieno,B" segmenti="-0.35,0,-0.35,3" etichette="-1.02,1.45,3 m;1.85,1.77,5 m;1.15,-0.35,4 m" xmin=-1.35 xmax=4.9 ymin=-0.7 ymax=3.6 titolo="Die Führungen verbinden A und B mit demselben Höhenunterschied. Der Streckenzug ist 3 m + 4 m lang."}
:::

## Spannenergie

:::teorema{#elastica titolo="Energie einer idealen Feder"}
Die **natürliche Länge** einer Feder ist ihre Länge, wenn niemand sie zieht oder drückt. Die **Deformation** $x$ ist der Unterschied zwischen der Länge der Feder und der natürlichen Länge. Es ist positiv, wenn die Feder gestreckt und negativ ist, wenn sie komprimiert wird.

Die Federkraft auf dem Objekt, das an seinem freien Ende befestigt ist, wird durch **Hookes Gesetz** gegeben
$$
F_e=-kx.
$$
- $k$ ist die **Federkonstante**, gemessen in Newton pro Meter ($\mathrm{N/m}$), und gibt an, wie viele Newtons benötigt werden, um die Feder um einen Meter zu verformen.
- Das Minuszeichen zeigt, dass die Federkraft der Verformung entgegengesetzt ist. Eine gespannte Feder zieht sich zurück, eine komprimierte drückt nach außen.
- Das Gesetz hält im **linearen Bereich**, d.h. solange die Verformung klein genug ist, um die Feder nicht zu beschädigen. Eine ideale Feder ist eine Feder von vernachlässigbarer Masse, für die das Gesetz immer hält.

Die Feder wird **lnterlang** verlängert, d.h. ohne kinetische Energie auf das Extrem, von $0$ auf eine Verformung $x>0$. Die benötigte äußere Kraft ist gleich und gegenüber $F_e$, so dass ihre Größe linear von Null auf $kx$ steigt. Seine Arbeit ist der Bereich unter der Geraden in der Kraft-Verformung Diagramm, das heißt, die Fläche eines Dreiecks der Basis $x$ und Höhe $kx$:
$$
\frac12\cdot x\cdot kx=\frac12kx^2.
$$
Diese Arbeit wird im Frühjahr als **elastische Potentialenergie** gespeichert,
$$
U_e=\frac12 kx^2.
$$
Eine Kompression der gleichen Größenordnung gibt die gleiche Energie, weil $(-x)^2=x^2$. Bei einer gegebenen Verformung ist die Energie proportional zu $k$. Bei einer gegebenen Feder wird die Energie, wenn die Verformung sich verdoppelt, viermal größer.

Wenn die Feder wieder auf ihre natürliche Länge zugeht, zeigt die Federkraft in Richtung der Bewegung des Endes und wirkt positiv. Zwischen einer ersten und einer endgültigen Verformung ist die Federkraft
$$
W_e=U_{e,i}-U_{e,f}.
$$
Der Faktor $\dfrac12$ erscheint, weil die Kraft variabel ist und sie beim Beladen erst am Ende $kx$ erreicht. Das Produkt $kx\cdot x$ der letzten Kraft und die ganze Verformung ist der Bereich des Rechtecks und ist doppelt so groß wie die Belastung.
:::

:::esempio{titolo="Fläche unter der Kraftkurve beim Spannen einer Feder"}
Eine Feder mit $k=100\,\mathrm{N/m}$ wird um $0{,}10\,\mathrm{m}$ verlängert. Die Lastkraft steigt auf $100\cdot0{,}10\,\mathrm N=10\,\mathrm{N}$. Die Energie ist die Fläche des Dreiecks bis zu Punkt A:
$$
U_e=\frac12\cdot0{,}10\cdot10\,\mathrm{J}=0{,}50\,\mathrm{J}.
$$
Der Faktor eine Hälfte erscheint, weil die Kraft linear steigt, so dass die durchschnittliche Kraft $5\,\mathrm N$ ist, die Hälfte der letzten Kraft.

::grafico{f="100*x" area="100*x;0;0;0.10" punti="0.1,10,pieno,A" etichette="0.086,-0.58,0,10 m" xmin=0 xmax=0.12 ymin=0 ymax=13 nomi="x (m),F (N)" titolo="Die Dreiecksfläche beim Spannen entspricht 0,50 J."}
:::

:::esempio{titolo="Eine Feder nur teilweise entspannen"}
Eine Feder mit $k=250\,\mathrm{N/m}$ wechselt von einer Kompression von $0{,}12\,\mathrm m$ auf eine von $0{,}04\,\mathrm m$. Die Verformungen sind negativ, $x_i=-0{,}12\,\mathrm m$ und $x_f=-0{,}04\,\mathrm m$, und das freie Extrem bewegt sich in Richtung positiv, das heißt in Richtung der natürlichen Länge.
- Die elastische Kraft ist zunächst $-250\cdot(-0{,}12)\,\mathrm N=30\,\mathrm N$ und sinkt bis zu $-250\cdot(-0{,}04)\,\mathrm N=10\,\mathrm N$.
- Die Energie an den beiden Extremen beträgt $\dfrac12\cdot250\cdot0{,}12^2\,\mathrm J=1{,}8\,\mathrm J$ und $\dfrac12\cdot250\cdot0{,}04^2\,\mathrm J=0{,}2\,\mathrm J$.
- Die elastische Kraft erfüllt somit die positive Arbeit $W_e=(1{,}8-0{,}2)\,\mathrm J=1{,}6\,\mathrm J$.

Im Diagramm ist die Kraft während des gesamten Intervalls positiv. Die Fläche ist ein Basistrapez $0{,}08\,\mathrm m$ und durchschnittliche Kraft $\dfrac{30+10}{2}\,\mathrm N=20\,\mathrm N$, also ist es $20\cdot0{,}08\,\mathrm J=1{,}6\,\mathrm J$, die gleiche Arbeit, die durch die Differenz zwischen den beiden Energien erhalten. Jede der beiden Energien wird mit ihrer eigenen Verformung berechnet, die von der natürlichen Länge gemessen wird, und erst dann wird die Subtraktion durchgeführt. Das Konto $\dfrac12\cdot250\cdot0{,}08^2\,\mathrm J=0{,}8\,\mathrm J$, das mit dem Unterschied der Verformungen gemacht wird, gibt einen anderen Wert.

::grafico{f="-250*x" area="-250*x;0;-0.12;-0.04" punti="-0.12,30,pieno,I;-0.04,10,pieno,F" etichette="-0.135,-2.25,−0,12 m;-0.054,-2.25,−0,04 m" xmin=-0.15 xmax=0.018 ymin=-4 ymax=38 nomi="x (m),F_e (N)" titolo="Die Feder verrichtet positive Arbeit, während sich das Ende von I nach F bewegt."}
:::

## Erhaltung der mechanischen Energie

:::teorema{#conservazione titolo="Umwandlungen zwischen kinetischer und potenzieller Energie"}
Die **mechanische Energie** eines Objekts ist die Summe seiner kinetischen Energie und der potentiellen Energien der anwesenden Kräfte, hier Gravitation und Elastizität:
$$
E_m=K+U_g+U_e.
$$
Angenommen, nur Gewicht und die Federkraft funktionieren. Dann ist das Netz Arbeit
$$
W_{\mathrm{tot}}=W_g+W_e=-\Delta U_g-\Delta U_e.
$$
Der Arbeits-Kinetik-Energie-Theorem gibt $\Delta K=W_{\mathrm{tot}}$, also $\Delta K=-\Delta U_g-\Delta U_e$, das heißt $\Delta K+\Delta U_g+\Delta U_e=0$. Mechanische Energie ändert sich daher nicht, $\Delta E_m=0$ und **Erhaltung mechanischer Energie** gilt:
$$
K_i+U_{g,i}+U_{e,i}=K_f+U_{g,f}+U_{e,f}.
$$
Das Ergebnis hält auch in Gegenwart einer **stationären Einschränkung**, d.h. einer festen Spur, Oberfläche oder Schnur, die das Objekt unterstützt, wenn seine Kraft immer senkrecht zur Verschiebung ist, weil dann seine Arbeit Null ist. Dies ist der Fall für die Normalkraft einer glatten Rampe, d.h. einer ohne Reibung.

Ein Objekt beginnt aus der Ruhe und steigt ohne Reibung eine Höhe $h$ ab. Die gesamte Abnahme der Gravitationsenergie wird zu kinetischer Energie:
$$
mgh=\frac12mv^2.
$$
Beide Seiten sind durch $m$ geteilt und mit $2$ multipliziert, also $v^2=2gh$ und $v=\sqrt{2gh}$. Die Masse stoppt, weil in diesem Fall alle beteiligten Energien proportional zu $m$ sind.
:::

:::osservazione{#energia-attrito titolo="Bilanz bei Einwirkung weiterer Kräfte"}
$W_{\mathrm{oth}}$ bezeichnet die Arbeit der **anderen Kräfte**, d.h. aller Kräfte, die arbeiten, außer Gewicht und Federkraft (das Subskript der anderen steht für *andere*). Das Netz ist $W_g+W_e+W_{\mathrm{oth}}$, und die gleiche Argumentation wie für die Erhaltung gibt
$$
\Delta E_m=W_{\mathrm{oth}}.
$$
- Reibungs gegenüber rutschen entlang einer stationären Oberfläche arbeitet negativ am Objekt und reduziert seine mechanische Energie. Die Energie, die entfernt wird, geht zum Beispiel in **innere Energie** des Objekts und der Oberfläche, das heißt, die Energie, die mit der Bewegung der Teilchen, aus denen sie bestehen, verbunden ist, die sich als Heizung zeigt.
- Ein Motor oder eine Hand kann stattdessen Energie auf das Objekt übertragen und $E_m$ erhöhen.

Die Arbeit des Gewichts ist bereits in $\Delta U_g$ und die der Feder in $\Delta U_e$ enthalten, daher sind diese beiden Werke nicht in $W_{\mathrm{oth}}$ enthalten. Auch sie dort hinzuzufügen würde sie zweimal zählen.

Zum Beispiel beginnt und endet ein an einer Feder befestigter Block auf einer horizontalen Spur, mit $4\,\mathrm J$ anfänglicher elastischer Energie. Die Hand macht $7\,\mathrm J$ und Reibung $-2\,\mathrm J$, also $E_m$ erhöht um $5\,\mathrm J$. Da $K$ und $U_g$ sich nicht ändern, ist die Endenergie $(4+5)\,\mathrm J=9\,\mathrm J$.
:::

:::esempio{titolo="Derselbe Höhenunterschied mit und ohne Reibung"}
Ein Wagen von $2\,\mathrm{kg}$ fährt von der Haltestelle und steigt von $5\,\mathrm{m}$ mit $g=10\,\mathrm{m/s^2}$. Die Abnahme der Gravitationsenergie beträgt $2\cdot10\cdot5\,\mathrm J=100\,\mathrm J$.
- Ohne Reibung $K_f=100\,\mathrm{J}$, also $v^2=\dfrac{2\cdot100}{2}\,\mathrm{m^2/s^2}=100\,\mathrm{m^2/s^2}$ und die Geschwindigkeit ist $10\,\mathrm{m/s}$.
- Wenn Reibung $-36\,\mathrm{J}$ macht, gibt das Gleichgewicht $\Delta E_m=W_{\mathrm{oth}}$ $K_f=(100-36)\,\mathrm J=64\,\mathrm{J}$, also $v^2=64\,\mathrm{m^2/s^2}$ und die Geschwindigkeit $8\,\mathrm{m/s}$.

Die Änderung der Höhe ist die gleiche, während die Arbeit der anderen Kräfte ändert. Das Ergebnis geht davon aus, dass der Wagen den Boden des Abstiegs erreicht.
:::

:::attenzione{titolo="Überprüfen, ob der Wagen den nächsten Abschnitt erreicht"}
Ein $2\,\mathrm{kg}$ Wagen betritt $4\,\mathrm{m/s}$ in einem horizontalen Abschnitt von $4\,\mathrm m$ mit einer konstanten Festigkeit von $5\,\mathrm N$. Die kinetische Energie beim Eintritt ist $\dfrac12\cdot2\cdot4^2\,\mathrm J=16\,\mathrm J$. Um den gesamten Abschnitt zu überqueren, müsste der Wagen $5\cdot4\,\mathrm J=20\,\mathrm J$ verlieren, mehr Energie als er hat, so dass er früher aufhört. Am Stopppunkt hat die $5\,\mathrm N\cdot d$ harte Arbeit alle $16\,\mathrm J$, also $5d=16$ und $d=3{,}2\,\mathrm m$ vom Eingang entfernt.

Ein Motor, der nach dem Abschnitt platziert wurde, würde nur dann mehr Energie liefern, wenn der Wagen ihn erreicht. Eine Balance zwischen Start und Ziel ist daher nur dann gültig, wenn die in jeder Zwischenphase berechnete kinetische Energie positiv ist.
:::

:::esempio{titolo="Abfahrt, rauer Abschnitt und Kompression"}
Ein Wagen von $2\,\mathrm{kg}$ beginnt in A, in $2{,}5\,\mathrm m$ Höhe gegenüber der horizontalen Ebene. Der Abstieg auf B ist glatt. Zwischen B und C gleitet er für $2\,\mathrm m$ gegen eine konstante Reibungskraft von $7\,\mathrm N$ (der **rough**-Abschnitt). Ab C tritt er in einen glatten Abschnitt ein und komprimiert eine Feder mit konstantem $200\,\mathrm{N/m}$ bis sie bei D momentan anhält. Nehmen Sie $g=10\,\mathrm{m/s^2}$ und die horizontale Spur als Null-Ebene.

::grafico{assi=0 uguale=1 linee="0,2.5 0.8,2.42 1.6,2 2.3,1 3.1,0.22 4,0 8,0;6.48,0.22 6.64,0.34 6.86,0.1 7.08,0.34 7.3,0.1 7.52,0.34 7.7,0.22;7.7,0 7.7,0.6" punti="0,2.5,pieno,A;4,0,pieno,B;6,0,pieno,C;6.6,0,pieno,D" segmenti="4,-0.3,6,-0.3" etichette="4.72,-0.56,2 m" xmin=-0.7 xmax=8.45 ymin=-0.82 ymax=3.15 titolo="Die Abfahrt ist reibungsfrei. Die Bremse wirkt nur zwischen B und C. Die Feder wird auf dem glatten Abschnitt zusammengedrückt."}

- In A ist die Energie alle Gravitations, $2\cdot10\cdot2{,}5\,\mathrm J=50\,\mathrm J$. Der Abstieg ist glatt, so dass bei B diese $50\,\mathrm J$ kinetische Energie geworden sind.
- Zwischen B und C Reibung macht $-7\cdot2\,\mathrm J=-14\,\mathrm J$. Bei C bleibt $(50-14)\,\mathrm J=36\,\mathrm J$ mechanische Energie, noch ganz kinetische, weil die Spur auf dem Nullstand ist und die Feder noch nicht komprimiert ist.

Die Tabelle fasst die Staaten zusammen, mit $U=U_g+U_e$.

| Punkt | $K$ (J) | $U$ (J) | $E_m$ (J) |
| --- | ---: | ---: | ---: |
| A | 0 | 50 | 50 |
| B | 50 | 0 | 50 |
| C | 36 | 0 | 36 |
| D | 0 | 36 | 36 |

Von C bis D ist der Abschnitt glatt, so dass mechanische Energie konserviert und vollständig in die Feder übertragen wird. Bei D, also
$$
\frac12\cdot200x^2=36,\qquad x^2=\frac{36}{100}=0{,}36,
$$
und die Kompression in Modul ist $0{,}60\,\mathrm m$. Auf dem vollen Weg entspricht der Rückgang von $E_m$ von $50$ auf $36\,\mathrm J$ der Arbeit der Reibung, der einzigen Kraft, die arbeitet, ohne durch eine potentielle Energie repräsentiert zu werden. Die Änderungen in $K$ auf den einzelnen Abschnitten sind stattdessen unterschiedlich, da die Geschwindigkeit bei B von der Geschwindigkeit bei C abweicht.

::grafico{linee="4,50 6,36 6.6,36" punti="4,50,pieno,B;6,36,pieno,C;6.6,36,pieno,D" xmin=3.65 xmax=7.25 ymin=28 ymax=56 nomi="x (m),E_m (J)" titolo="Auf der Ebene nimmt die mechanische Energie nur beim Gleiten über den rauen Abschnitt ab."}
:::

## Leistung und Wirkungsgrad

:::definizione{#potenza titolo="Pro Zeiteinheit übertragene Energie"}
**Durchschnittliche Leistung** $\mathcal P_m$ ist Arbeit geteilt durch die Dauer $\Delta t$, über die es getan wird:
$$
\mathcal P_m=\frac{W}{\Delta t}.
$$
Die Dauer ist positiv. Die Leistung wird in **Watts** gemessen. Ein Watt ($\mathrm W$, im aufrechten Typ, während Arbeit $W$ ist in Kursivschrift) ist ein Joule pro Sekunde. Ein Kilowatt ist $1\,\mathrm{kW}=1000\,\mathrm W$. Ein Motor, der $1400\,\mathrm J$ der Arbeit in $8\,\mathrm s$ macht, hat durchschnittliche Leistung $\dfrac{1400}{8}\,\mathrm W=175\,\mathrm W$.

Zwei Motoren können die gleiche Energie in verschiedenen Zeiten übertragen. Derjenige, der es in weniger Zeit liefert, hat größere durchschnittliche Leistung, weil es dieselbe Arbeit durch eine kürzere Dauer teilt.

Wenn die parallele Kraft und die Geschwindigkeit konstant sind, ist die Verschiebung $s=v\,\Delta t$. Ersatz in das Werk $W=F_\parallel s$ gibt
$$
\mathcal P=\frac{F_\parallel v\,\Delta t}{\Delta t}=F_\parallel v.
$$
:::

:::esempio{titolo="Zwei Zeitspannen und eine mittlere Leistung"}
Ein Motor liefert $120\,\mathrm W$ für $2\,\mathrm s$ und dann $45\,\mathrm W$ für $8\,\mathrm s$. Im Diagramm der Leistung gegen die Zeit ist jedes Intervall ein Rechteck mit der Dauer als Basis und der Leistung als Höhe, und sein Bereich ist die Arbeit, die in diesem Intervall durchgeführt wird.
- Das erste Rechteck gibt $120\cdot2\,\mathrm J=240\,\mathrm J$.
- Die zweite gibt $45\cdot8\,\mathrm J=360\,\mathrm J$.

Die Gesamtleistung beträgt $600\,\mathrm J$ und die durchschnittliche Leistung über $10\,\mathrm s$ Betriebsleistung $\dfrac{600}{10}\,\mathrm W=60\,\mathrm W$.

Das Intervall bei $45\,\mathrm W$ hält länger, so dass es mehr zum Durchschnitt beiträgt. Die durchschnittliche Leistung liegt somit näher bei $45\,\mathrm W$ als bei $120\,\mathrm W$. Wird zwischen den Intervallen eine Pause mit dem Motor ausgeschaltet, bleibt die Summe in Joule gleich, während die Dauer, über die der Mittelwert berechnet wird, steigt, so dass die durchschnittliche Leistung sinkt.

::grafico{linee="0,120 2,120;2,45 10,45" area="120;0;0;2|45;0;2;10" segmenti="2,0,2,120;10,0,10,45" xmin=-0.4 xmax=10.9 ymin=0 ymax=144 nomi="t (s),P (W)" titolo="Die Rechtecke entsprechen 240 J und 360 J. Im zweiten Fall wird trotz geringerer Leistung mehr Energie übertragen."}
:::

:::osservazione{titolo="Leistung einer Kraft und resultierende Leistung"}
Wenn die Geschwindigkeit variiert, gibt das Verhältnis $\dfrac{W}{\Delta t}$ immer noch die durchschnittliche Leistung über das Intervall. Das Produkt $F_\parallel v$ gibt stattdessen die Kraft dieser Kraft in einem einzigen Augenblick, mit der Komponente und Geschwindigkeit zu diesem Zeitpunkt. Eine Kraft senkrecht zur Geschwindigkeit hat $F_\parallel=0$, also ist in diesem Moment ihre Leistung gleich Null.

Ein Kran hebt bei konstanter Geschwindigkeit eine Masse von $100\,\mathrm{kg}$ bis $0{,}20\,\mathrm{m/s}$, mit $g=10\,\mathrm{m/s^2}$. Die Geschwindigkeit ist konstant, so dass die Kraft des Krans das Gewicht gleicht und $100\cdot10\,\mathrm N=1000\,\mathrm N$ nach oben ergibt. Seine Nutzleistung beträgt $1000\cdot0{,}20\,\mathrm W=200\,\mathrm W$. Gewicht widersetzt sich der Bewegung und arbeitet mit einer Geschwindigkeit von $-200\,\mathrm W$. Die Nettoleistung der Last ist somit gleich Null und ihre kinetische Energie bleibt konstant.
:::

:::definizione{#rendimento titolo="Nutzbarer Anteil der zugeführten Energie"}
Eine Maschine nimmt Energie (zum Beispiel elektrisch) auf und gibt einen Teil davon in der erforderlichen Form zurück, die **nützliche Energie** genannt wird; der Rest geht in andere Formen, zum Beispiel die Maschine zu erhitzen. **Wirkungsgrad** $\eta$ (lesen Sie "eta") ist das Verhältnis der Nutzenergie $E_u$ zur Eingangsenergie $E_i$ ("i" steht für Input) im gleichen Prozess, gemessen über das gleiche Intervall:
$$
\eta=\frac{E_u}{E_i}=\frac{\mathcal P_u}{\mathcal P_i}.
$$
- Das Leistungsverhältnis gilt, wenn beide über die gleiche Dauer durchschnittliche Kräfte sind, weil die beiden Energien durch dieselbe Dauer nicht ihr Verhältnis ändern.
- Die Nutzenergie ist Teil der Eingangsenergie, also $\eta$ ist eine Zahl zwischen $0$ und $1$. Der Prozentwert ist $100\eta\,\%$.
- Geht der gesamte nützliche Ausgang eines ersten Geräts in ein zweites, so ist der Wirkungsgrad der Kombination das Produkt der beiden Effizienzen. Zum Beispiel, mit $80\%$ und $75\%$ hat man $0{,}80\cdot0{,}75=0{,}60$, das heißt $60\%$.

Wenn ein Motor $500\,\mathrm{J}$ absorbiert und $350\,\mathrm{J}$ Nutzeffekte liefert, ist die Leistung $\dfrac{350}{500}=0{,}70$, d.h. $70\%$. Die restlichen $(500-350)\,\mathrm J=150\,\mathrm{J}$ sind nicht nützlich. Wenn der Prozess $5\,\mathrm{s}$ dauert, sind die beiden mittleren Mächte $\dfrac{500}{5}\,\mathrm W=100\,\mathrm{W}$ und $\dfrac{350}{5}\,\mathrm W=70\,\mathrm{W}$ wert, und ihr Verhältnis ist noch $0{,}70$.
:::
