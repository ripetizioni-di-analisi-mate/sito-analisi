---
titolo: "Newton’sche Gesetze"
sommario: "Kräftebilder, Newtonsche Gesetze, gekoppelte Systeme, scheinbare Gewichtskraft und resultierende Radialkraft."
---

## Kräfte und betrachteter Körper

:::definizione{#risultante titolo="Kräftediagramm"}
Eine **Kraft** ist eine Einwirkung eines Körpers auf einen anderen, zum Beispiel ein Stoß, ein Zug oder die Anziehung durch die Erde. Sie ist ein Vektor, also eine Größe mit Betrag, Richtung und Richtungssinn. Man misst sie in Newton (Zeichen $\mathrm N$). Eine Kraft von $1\,\mathrm N$ erteilt einer Masse von $1\,\mathrm{kg}$ eine Beschleunigung von $1\,\mathrm{m/s^2}$. Daher gilt $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$.

Das **Freikörperdiagramm** eines Körpers ist die Zeichnung aller Kräfte, die *andere* Körper darauf ausüben. Wenn der Körper als Teilchen behandelt wird, das heißt, als ein Punkt, der die Masse des Körpers hat und dessen Größe vernachlässigt wird, können die Pfeile von einem gemeinsamen Punkt aus beginnen. Wird auch die Rotation untersucht, so beginnt jeder Pfeil von seinem Anwendungsort, da das Drehmoment der Kraft, d.h. seine Fähigkeit, den Körper rotieren zu lassen, von diesem Punkt abhängt.

Zwei Kräfte handeln auf einem Buch, das auf einem Tisch liegt.
- Das **Gewicht** ist die Gravitations-Attraktion der Erde auf dem Buch.
- Die **Normalkraft** ist der Druck der Tabelle auf das Buch, senkrecht zur Tischoberfläche ("normal" bedeutet senkrecht).

Die Kraft, mit der das Buch auf den Tisch drückt, wirkt auf den Tisch, so dass es in das Diagramm der Tabelle gehört.

Die **resultante** ist die **Vektor** Summe der äußeren Kräfte, die auf den gewählten Körper wirken. Bei Kräften entlang der gleichen Linie wird eine positive Richtung fixiert und die Werte mit ihren Vorzeichen hinzugefügt. Mit rechts positiver Kraft ergibt $8\,\mathrm N$ nach rechts und $3\,\mathrm N$ nach links $8-3=5\,\mathrm N$, also $5\,\mathrm N$ nach rechts. Die Summe hängt nur von den Kräften ab, also hält sie zu diesem Zeitpunkt die Geschwindigkeit des Buches.

Ein **System** ist eine Gruppe von Körpern, die Sie sich für ein gemeinsames Studium entscheiden. Eine Kraft zwischen zwei Körpern des Systems ist **intern**; eine Kraft, die von einem Körper außerhalb ausgeübt wird, ist **extern**. Die inneren Kräfte sind gleich und entgegengesetzte Paare (drittes Gesetz), so dass sie absagen, wenn die Gleichungen der einzelnen Körper hinzugefügt werden. Die Unterscheidung hängt vom gewählten System ab. Bei zwei mit einem String verbundenen Wagen sind die String-Kart-Kräfte intern, wenn das System die Karren und den String enthält. Wenn stattdessen ein einzelner Wagen isoliert ist, erscheint die **tension**, d.h. die Kraft, mit der der String zieht, als äußere Kraft in seinem Diagramm.

In der Abbildung wird das Buch durch die Kraft $F$ auf einer glatten Oberfläche nach rechts gedrückt, das heißt einer mit vernachlässigbarer Reibung. Gewicht $P$ und Normalkraft $N$ haben die gleiche Länge und entgegengesetzte Richtungen, so dass sie stornieren und das Ergebnis ist $F$.
:::

::grafico{assi=0 uguale=1 poligoni="-0.6,-0.4 0.6,-0.4 0.6,0.4 -0.6,0.4" segmenti="-2,-0.4,2,-0.4" vettori="0,0,0,1.5,N;0,0,0,-1.5,P;0,0,1.8,0,F" xmin=-2.7 xmax=2.7 ymin=-2 ymax=2 titolo="Auf das nach rechts geschobene Buch wirken Gewichtskraft, Normalkraft und Schubkraft. Die Ebene ist reibungsfrei."}

:::esempio{#confine-sistema titolo="Wenn die Körper unterschiedliche Beschleunigungen haben"}
Zwei Wagen mit Massen $m_1=2\,\mathrm{kg}$ und $m_2=4\,\mathrm{kg}$ drücken oder ziehen sich gegenseitig auf der gleichen Spur, zum Beispiel durch eine Feder. Im gleichen Moment geben Messungen entlang der gleichen Achse, nach rechts gerichtet, $a_1=+3\,\mathrm{m/s^2}$ und $a_2=-1\,\mathrm{m/s^2}$. Der erste Wagen beschleunigt somit nach rechts und der zweite nach links.

Für jeden Wagen sagt das zweite Gesetz (Abschnitt "Newtons zweites Gesetz"), dass das Ergebnis Massenzeiten Beschleunigung gleicht. Die beiden Gleichungen werden hinzugefügt. Die Kraft des ersten Wagens auf der zweiten und der zweiten auf der ersten sind gleich und entgegengesetzt, so dass sie absagen, so dass die resultierende der äußeren Kräfte allein:

$$
\sum F_{\mathrm{ext},x}=m_1a_1+m_2a_2=(2\cdot3+4\cdot(-1))\,\mathrm N=+2\,\mathrm N.
$$

Das Symbol $\sum$ (Kapitalsigma) wird als "Summe von" bezeichnet; das Unterskript $\mathrm{ext},x$ zeigt an, dass die $x$-Komponenten der äußeren Kräfte hinzugefügt werden.

Das externe Ergebnis ist positiv, obwohl ein Wagen nach links beschleunigt. Das Produkt der Gesamtmasse und einer einzigen Beschleunigung macht nur dann Sinn, wenn eine Verbindung, wie z.B. ein straffer String, die Beschleunigungen gleich macht. Im allgemeinen wird die Beschleunigung des **Schwerpunkts** verwendet, das der massengewichtete Mittelwert der Beschleunigungen ist:

$$
a_{\mathrm{CM},x}=\frac{m_1a_1+m_2a_2}{m_1+m_2}=\frac{2}{6}\,\mathrm{m/s^2}.
$$

Daher gilt $\sum F_{\mathrm{ext},x}=(m_1+m_2)\,a_{\mathrm{CM},x}$. In der Abbildung die Pfeile $a_1$ und $a_2$, auf der gleichen Achse gemessen, in entgegengesetzte Richtungen zeigen.
:::

::grafico{assi=0 uguale=1 linee="-3.8,0 3.8,0" poligoni="-2.2,0 -1.2,0 -1.2,0.7 -2.2,0.7;0.7,0 2.3,0 2.3,0.7 0.7,0.7" vettori="-1.7,1,-0.2,1,a₁;1.5,1,1.0,1,a₂" etichette="-1.9,0.43,2 kg;1.29,0.43,4 kg" xmin=-3.2 xmax=3.2 ymin=-0.44 ymax=1.65 titolo="Die beiden Wagen können in entgegengesetzte Richtungen beschleunigen. Zur Addition der Beiträge verwendet man dieselbe Achse."}

## Das erste newtonsche Gesetz

:::teorema{#inerzia titolo="Trägheitsprinzip"}
Ein **Bezugssystem** ist der Standpunkt, aus dem Positionen und Geschwindigkeiten gemessen werden, z. B. das Labor oder die Kabine eines Zuges. Ein Bezugssystem ist **inertial**, wenn jeder Körper mit Null-Resultant einen konstanten Geschwindigkeitsvektor darin hält, d.h. konstante Größe, Richtung und Sinn. Das **Gericht der Trägheit** besagt, dass in einem Inertialsystem ein Körper mit Null-Resultant in Ruhe bleibt oder sich mit gleichmäßiger Geradenbewegung bewegt (entlang einer geraden Linie bei konstanter Geschwindigkeit). Ruhe ist der Sonderfall $v=0$.

Der auf der Erde fixierte Bezugssystem wird als Trägheitsmoment für kurze Bewegungen in einem Labor behandelt, obwohl sich die Erde dreht. Das Bezugssystem eines Beschleunigungszuges dagegen ist nicht in Trägheit. Ein Puck, der auf dem glatten Boden des Wagens liegt, ohne horizontale Kräfte, bewegt sich relativ zum Wagen (nächstes Beispiel).

Ein Ergebnis ist erforderlich, um die Geschwindigkeit zu ändern; Bewegung bei konstanter Geschwindigkeit erfolgt mit Null Ergebnis. Auf einer idealen glatten horizontalen Oberfläche reißen Gewicht und die Normalkraft ab; daher fährt ein bereits bewegter Puck auch nach den Druckenden in gleichmäßiger Gerade-Geraden-Bewegung fort. In einem echten Experiment verlangsamt sich der Puck wegen Reibung. Die Verlangsamung zeigt ein Resultat, das der Geschwindigkeit entgegengesetzt ist. Es wird von der Steigung des Geschwindigkeits-Zeit-Diagramms gemessen, das ist die Beschleunigung.

Eine Kurve, die bei konstanter Geschwindigkeit genommen wird (die **Geschwindigkeit** ist den Betrag der Geschwindigkeit) erfordert einen nicht Null-Resultanten, da sich die Richtung der Geschwindigkeit ändert. Um zu entscheiden, ob eine Bewegung mit Null-Ergebnis erfolgt, werden daher sowohl die Größe als auch die Richtung der Geschwindigkeit überprüft.
:::

:::esempio{#riferimenti titolo="Dieselbe Scheibe vom Boden und aus der Kabine vermessen"}
Ein Puck ist im Verhältnis zum Labor ruhig, liegt auf dem horizontalen glatten Boden des Wagens. Der Wagen, zunächst in Ruhe, geht mit Beschleunigung $2\,\mathrm{m/s^2}$ nach rechts. Aus dem Labor ist die horizontale Geschwindigkeit des Pucks gleich Null, weil er auf dem glatten Boden keine horizontale Kraft erhält.

Die Position des Pucks im Verhältnis zum Wagen ist der Unterschied zwischen der Position des Pucks und der Position des Wagens, beide gemessen aus dem Labor: $x_{\mathrm{rel}}=x-x_{\mathrm c}$. In gleicher Weise ist die Geschwindigkeit im Verhältnis zum Wagen die Differenz der Geschwindigkeiten. Nach einer Zeit $t$ hat der Wagen Geschwindigkeit $2t$ (in $\mathrm{m/s}$, mit $t$ in Sekunden) und der Puck hat Nullgeschwindigkeit, so

$$
v_{\mathrm{rel}}=0-2t=-2t.
$$

Die Puckgeschwindigkeit, die vom Wagen gemessen wird, hat also Steigung $-2\,\mathrm{m/s^2}$, d.h. der Puck bewegt sich im Verhältnis zum Wagen immer schneller nach hinten. Nach $3\,\mathrm s$ ist es $-2\cdot3=-6\,\mathrm{m/s}$, der gefüllte Punkt in der Figur. Die beiden Messungen sind nicht übereinstimmend, weil der Wagen beschleunigt. Wenn der Wagen mit konstanter Geschwindigkeit weitergeführt würde, wäre die Differenz der Geschwindigkeiten konstant und die beiden gemessenen Beschleunigungen würden übereinstimmen.
:::

::grafico{linee="0,0 3,0;0,0 3,-6" punti="3,-6,pieno" etichette="1.3,0.43,terra;1.2,-3.36,cabina" xmin=0 xmax=3.6 ymin=-7.1 ymax=1.7 nomi="t (s),vₓ (m/s)" titolo="Vom Boden aus ist die waagerechte Geschwindigkeit der Scheibe konstant. Von der Kabine aus nimmt sie jede Sekunde um 2 m/s ab."}

## Das zweite newtonsche Gesetz

:::teorema{#secondo-principio titolo="Kraft und Beschleunigung"}
Für einen Körper mit konstanter Masse $m$ in einem Inertialsystem gilt Newtons zweites Gesetz:
$$
\sum\vec F=m\vec a.
$$
Links ist das Ergebnis, rechts die Masse mal die Beschleunigung. In einer Ebene sind zwei senkrechte Achsen $x$ und $y$ fixiert und die Gleichheit für jede Komponente, d.h. für die signierte Projektion jedes Vektors auf die Achse, steht geschrieben: $\sum F_x=ma_x$ und $\sum F_y=ma_y$. Die Masse ist positiv, also haben Beschleunigung und Ergebnis die gleiche Richtung und den gleichen Sinn. Ein Resultat gegenüber der Bewegung reduziert zunächst die Geschwindigkeit. Wenn die Kraft weiterwirkt, nachdem die Geschwindigkeit Null erreicht hat, beginnt der Körper sich in die andere Richtung zu bewegen.

Für $m=4\,\mathrm{kg}$ und daraus resultierende $(12,-16)\,\mathrm{N}$, d. h. $12\,\mathrm N$ entlang $x$ und $-16\,\mathrm N$ entlang $y$, wird jeder Bestandteil durch die Masse geteilt:
$$
a_x=\frac{12}{4}\,\mathrm{m/s^2}=3\,\mathrm{m/s^2},\qquad a_y=\frac{-16}{4}\,\mathrm{m/s^2}=-4\,\mathrm{m/s^2}.
$$
Also gilt $\vec a=(3,-4)\,\mathrm{m/s^2}$. Durch Pythagoras' Satz ist die Größe $\sqrt{3^2+(-4)^2}\,\mathrm{m/s^2}=\sqrt{25}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Wird die Masse mit unveränderten Kräften verdoppelt, werden beide Komponenten halbiert und die Richtung bleibt gleich. Wird stattdessen nur ein Teil der Kraft umgekehrt, so wird auch die entsprechende Komponente der Beschleunigung umgekehrt.

In der Nähe der Erdoberfläche ist das Gewicht $\vec P=m\vec g$, wo $\vec g$ die Erdbeschleunigung ist, nach unten gerichtet, von Betrag $g=9{,}81\,\mathrm{m/s^2}$ (in den Übungen oft $10\,\mathrm{m/s^2}$). Ein $2\,\mathrm{kg}$-Massenobjekt hat dann das Gewicht von Betrag $2\cdot9{,}81\,\mathrm N=19{,}62\,\mathrm N$. Masse misst die Trägheit des Körpers, d.h. wie schwer es ist, seine Geschwindigkeit zu ändern, und hängt nicht vom Ort ab; Gewicht hingegen hängt von $g$ ab. An einem Ort mit unterschiedlicher Schwerkraft bleiben daher die Masse und die Beschleunigung, die durch dasselbe Ergebnis erzeugt werden, gleich, während sich das Gewicht ändert. Eine Federwaage (Kraftmesser) misst die Kontaktkraft, die sie auf den Körper ausübt. Sein Ablesen entspricht dem Gewicht, wenn nur Gewicht und die Normalkraft wirken und die vertikale Beschleunigung Null ist.

Im Diagramm der Kraft $F$ gegen Beschleunigung $a$ durchläuft die Gerade den Ursprung und ihre Steigung ist die Masse. A $3\,\mathrm{m/s^2}$ werden $4\cdot3=12\,\mathrm N$ mal $4\,\mathrm{kg}$ und $8\cdot3=24\,\mathrm N$ mal $8\,\mathrm{kg}$ benötigt.
:::

::grafico{f="4*x;8*x" punti="3,12,pieno;3,24,pieno" etichette="3.42,11.6,4 kg;3.2,26.8,8 kg" xmin=0 xmax=5 ymin=0 ymax=38 nomi="a (m/s²),F (N)" titolo="Bei gleicher Beschleunigung steigt die erforderliche Kraft mit der Masse"}

:::esempio{#proiezioni-rampa titolo="Eine Rampe mit an der Auflage ausgerichteten Achsen untersuchen"}
Eine glatte Rampe ist bei $30^\circ$ zur Horizontalen geneigt. Ein $50\,\mathrm N$ schwerer Block bleibt auf ihm ruhen, gehalten von einer Schnur parallel zur Steigung. Eine Achse wird entlang der Steigung und eine senkrechte zu ihr gewählt, da auf diesen Achsen Spannung und Normalkraft jeweils eine einzelne Komponente haben. Das Gewicht, das senkrecht ist, wird in zwei Teile aufgeteilt. Mit $\alpha$ (alpha) der Winkel der Rampe, die Komponente entlang der Steigung hat den Betrag $P\sin\alpha$ und die senkrechte eine hat die Stärke $P\cos\alpha$; Sinus und Kosinus sind die Verhältnisse der gegenüberliegenden Seite zur Hypotenuse und der angrenzenden Seite zur Hypotenuse in einem rechtwinkligen Dreieck.

Entlang der Steigung, mit bergauf positiv, hat das Gewicht Komponente $-50\sin30^\circ=-50\cdot\dfrac12=-25\,\mathrm N$. Der Block ist in Ruhe, so dass die Summe entlang der Steigung ist Null und die Saite übt $T=25\,\mathrm N$. Vor allem auf der Ebene ist die Beschleunigung nichts, also wägt die normale Komponente die andere: $N=50\cos30^\circ=50\cdot\dfrac{\sqrt3}{2}\simeq43{,}3\,\mathrm N$. In der Abbildung sind die beiden gestrichelten Beine die Bestandteile des Gewichts. Die eine parallel zur Rampe ist so lang wie der $T$ Pfeil, der senkrechte eins so lang wie der $N$ Pfeil.

Die Normalkraft wird aus der Projektion aller anderen Kräfte auf die senkrechte Achse gefunden. Auf einer horizontalen Fläche entspricht es dem Gewicht, wenn keine andere Kraft einen vertikalen Bestandteil hat. Selbst auf einer horizontalen Oberfläche reduziert ein nach oben geneigter Zug mit vertikaler Komponente $F_y$ die Normalkraft auf $N=P-F_y$ und senkt so die Grenze für Haftreibung.
:::

::grafico{assi=0 uguale=1 linee="-2.5,-1.943376 2.5,0.943376" vettori="0,0,0,-2,P;0,0,0.866025,0.5,T;0,0,-0.866025,1.5,N" segmenti="0,-2,-0.866025,-0.5;0,0,-0.866025,-0.5" punti="0,0,pieno" xmin=-2.7 xmax=2.7 ymin=-2.5 ymax=1.97 titolo="Die gestrichelte Kathete parallel zur Rampe ist so lang wie der Pfeil für T."}

:::osservazione{#attrito titolo="Die Haftreibungsgrenze hängt von der Normalkraft ab"}
Die **Reibung** ist die Kraft, die eine Oberfläche auf einem Kontaktkörper parallel zur Oberfläche ausübt. Es ist **statisch** wenn der Körper nicht rutscht und **kinetische** wenn er rutscht. Die Koeffizienten $\mu_{\mathrm s}$ und $\mu_{\mathrm d}$ ($\mu$ wird "mu" gelesen) sind Zahlen ohne Einheiten, die von den beiden Oberflächen abhängen.

Haftreibung nimmt jeden Wert, der benötigt wird, um das Gleiten des Körpers zu stoppen, bis zu einem maximalen Wert. Es wird daher durch die Forderung, dass es kein Schieben. Wenn die Oberfläche fixiert ist und der Block in Ruhe beginnt, wird die Beschleunigung entlang der Oberfläche auf Null gesetzt. Der auf diese Weise erhaltene Wert ist möglich, wenn $|F_{\mathrm s}|\leq\mu_{\mathrm s}N$, wo $|F_{\mathrm s}|$ die Größe der Reibung ist und $\mu_{\mathrm s}N$ die statische Grenze ist. Wenn der erforderliche Wert die Grenze überschreitet, gelten die Blockrutsche und das Gleitmodell: Reibung hat den Betrag $|F_{\mathrm d}|=\mu_{\mathrm d}N$ und Richtung gegenüber der Relativgeschwindigkeit der Oberflächen.

Bei $m=4\,\mathrm{kg}$ horizontal, $g=10\,\mathrm{m/s^2}$, $\mu_{\mathrm s}=0{,}50$ und $\mu_{\mathrm d}=0{,}30$ ist die Normalzahl $N=mg=40\,\mathrm N$. Die statische Grenze ist somit $0{,}50\cdot40\,\mathrm N=20\,\mathrm N$ und das Reibungsmodul ist $0{,}30\cdot40\,\mathrm N=12\,\mathrm N$. $F$ sei die Größe des horizontalen Schubs nach rechts.

| Sperrzustand | Angewandte Kraft | Ergebnis |
| --- | --- | --- |
| Anfangs nicht stillstehen | $0\leq F\leq20\,\mathrm N$ | Ruhe, Reibung des Betrags $F$ |
| Anfangs nicht stillstehen | $F>20\,\mathrm N$ | Nach rechts scrollen |
| Nach rechts springen | $F>12\,\mathrm N$ | Die Geschwindigkeit steigt |
| Nach rechts springen | $F=12\,\mathrm N$ | Die Geschwindigkeit bleibt konstant |
| Nach rechts springen | $0\leq F<12\,\mathrm N$ | Langsamer, wenn der Schub konstant bleibt |

Ein Schub von $16\,\mathrm N$ kann daher den Block in Ruhe halten oder seine Geschwindigkeit erhöhen, je nach Ausgangszustand. Im zweiten Fall beträgt das Ergebnis $16-12=4\,\mathrm N$ und
$$
a_x=\frac{16-12}{4}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}.
$$
Wenn der Druck entfernt wird, während der Block gleitet, verlangsamt sich der Block. Wenn es aufhört, wird die statische Grenze erneut verwendet, um zu überprüfen, ob sie in Ruhe bleibt, bevor die Berechnung verlängert wird. In der Abbildung ist das schräge Segment die Reibung im Ruhezustand, gleich dem Schub bis zu $20\,\mathrm N$; das horizontale Segment ist die Reibung beim Schieben, konstant bei $12\,\mathrm N$.
:::

::grafico{curve="t,t,0,20;t,12,0,31" segmenti="20,0,20,20" punti="20,20,pieno;16,16,pieno;16,12,pieno" etichette="11.8,17.4,quiete;24,12.9,scorrimento" xmin=0 xmax=31 ymin=0 ymax=25 nomi="F (N),|attrito| (N)" titolo="Für F = 16 N beträgt die Reibungskraft 16 N bei ruhendem Block und 12 N beim Gleiten."}

:::esempio{#attrito-su-carrello titolo="Haftreibung bei einer Beschleunigung ungleich null"}
Ein Paket von $5\,\mathrm{kg}$ ist auf der horizontalen Ebene (der Ladefläche) eines Wagens, der nach rechts auf $2\,\mathrm{m/s^2}$ beschleunigt, aufgestellt. Wenn es nicht rutscht, hat das Paket die gleiche Beschleunigung wie der Wagen im Verhältnis zum Laborboden. Seine einzige horizontale Kraft ist die Haftreibung, die daher $5\cdot2=10\,\mathrm N$ nach rechts sein muss.

Mit $\mu_{\mathrm s}=0{,}30$ und $g=10\,\mathrm{m/s^2}$ die Grenze ist $0{,}30\cdot5\cdot10\,\mathrm N=15\,\mathrm N$. Da $10\,\mathrm N\leq15\,\mathrm N$ bleibt das Paket auf dem Bett. Die größte Beschleunigung, die Reibung geben kann das Paket ist $\dfrac{15}{5}\,\mathrm{m/s^2}=3\,\mathrm{m/s^2}$. Wenn der Wagen über $3\,\mathrm{m/s^2}$ beschleunigt wurde, konnte die verfügbare Reibung das Paket damit nicht mehr beschleunigen. Das Paket würde im Verhältnis zum Bett nach hinten gleiten; im Vergleich zum Labor würde es sich immer noch nach rechts beschleunigen, weil die Gleitreibung auf ihm immer noch nach rechts zeigt.
:::

## Das dritte newtonsche Gesetz

:::teorema{#azione-reazione titolo="Kräfte zwischen zwei Körpern"}
Wenn $A$ - $B$ Kraft $\vec F_{A\to B}$ (Der Pedici heißt: " $A$ nach $B$") $B$ - $A$ Kraft $\vec F_{B\to A}=-\vec F_{A\to B}$. Die beiden Aktionen sind gleichzeitig, gleich groß und in Richtung entgegengesetzt, und sie erscheinen in den Diagrammen verschiedener Körper, eine in $B$ und die andere in $A$. Um zu entscheiden, ob zwei Kräfte ein Aktions-Reaktionspaar bilden, werden die beiden interagierenden Körper identifiziert, sowie Betrag und Richtung verglichen.

Auf einem Buch in Ruhe, Gewicht und die Normalkraft kann gleich und entgegengesetzt sein, aber beide handeln auf das Buch, so dass sie nicht ein drittes Gesetz Paar. Die Reaktion auf das Gewicht des Buches ist die Gravitationsbewegung des Buches auf der Erde. Die Reaktion auf die Normalkraft ist die Kraft, mit der das Buch auf den Tisch drückt.

Für einen LKW und ein Auto, das kollidiert, haben die Kontaktkräfte gleiche Größenordnung. Wenn diese Kräfte viel größer sind als die anderen und daher fast das ganze Ergebnis auf jedem Fahrzeug ausmachen, ist die Beschleunigung jedes einzelnen die Kraft, die durch seine Masse geteilt wird. Der LKW hat die größere Masse, so dass seine Beschleunigung kleiner ist. Gleichmäßige gegenseitige Kräfte erzeugen daher sehr unterschiedliche Beschleunigungen.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.5 -1,-0.5 -1,0.5 -2,0.5;1,-0.5 2,-0.5 2,0.5 1,0.5" vettori="-1.5,0,-0.2,0,F_BA;1.5,0,0.2,0,F_AB" etichette="-1.63,-0.27,A;1.35,-0.27,B" xmin=-2.5 xmax=2.5 ymin=-1 ymax=1 titolo="F_BA ist die Kraft von B auf A. F_AB ist die Kraft von A auf B."}

## Verbundene Körper

:::osservazione{#sistemi-collegati titolo="Seilkraft und gemeinsame Beschleunigung"}
Eine **ideale**-Schnur hat eine vernachlässigbare Masse und ist **inextensible**, d.h. ihre Länge ändert sich nicht. Solange es straff ist, also, wenn sich ein Ende um $1\,\mathrm{cm}$ bewegt, bewegt sich auch das andere Ende um $1\,\mathrm{cm}$. Für zwei Karren auf derselben Spur gibt diese Beschränkung die gleiche Beschleunigung. Ein **Karren** ist ein Rad, auf dem der Faden durchläuft und die Richtung ändert. Wenn sich die Enden auf verschiedenen Seiten einer Riemenscheibe bewegen, kann man aufsteigen, während die andere fällt, so dass die Bewegungsrichtungen entgegengesetzt sein können. Die Spannung hat die gleiche Größe in beiden Zweigen, wenn Schnur und Riemenscheibe eine vernachlässigbare Masse haben und die Riemenscheibe sich ohne Reibung dreht.

Auf einer glatten horizontalen Oberfläche zieht eine Kraft $F$ den Wagen $m_1$, verbunden mit einer Schnur zum Wagen $m_2$.
- Im System der beiden Wagen ist die Spannung intern, also $F=(m_1+m_2)a$ und $a=\dfrac{F}{m_1+m_2}$.
- Auf dem zweiten Wagen, isoliert von der ersten, ist die einzige horizontale Kraft $T$, also $T=m_2a$.

Mit $m_1=2\,\mathrm{kg}$, $m_2=3\,\mathrm{kg}$ und $F=10\,\mathrm{N}$ ist die Lösung $a=\dfrac{10}{2+3}\,\mathrm{m/s^2}=2\,\mathrm{m/s^2}$ und $T=3\cdot2\,\mathrm N=6\,\mathrm N$. Auf dem gezogenen Wagen, $F$ wirkt vorwärts und $T$ rückwärts, was eine Folge von $10-6=4\,\mathrm N$, die auf $2\,\mathrm{kg}$ gibt die gleiche Beschleunigung. Wenn der zweite Wagen vorne platziert und mit $F$ gezogen wird, bleibt die übliche Beschleunigung gleich, aber die Spannung zieht den anderen Wagen und ist $T=m_1a=4\,\mathrm N$.

Eine **Atwood Maschine** besteht aus zwei Massen, die an den Enden einer Schnur hängen, die über eine Riemenscheibe geht. Mit $m_2>m_1$ fällt die schwerere Masse und die leichtere steigt. Für jede Masse wird die Richtung, in der sie sich bewegt, als positiv genommen, d.h. für das Schwerere nach unten und nach oben für das Feuerzeug; auf diese Weise haben die beiden Beschleunigungen den gleichen Wert $a$. Auf jeder Masse wirkt das Gewicht nach unten und die Spannung nach oben, so dass die Gleichungen
$$
m_2g-T=m_2a,\qquad T-m_1g=m_1a.
$$
Hinzu kommen $T$ Stornierungen und $(m_2-m_1)g=(m_1+m_2)a$ bleibt, das heißt $a=g\dfrac{m_2-m_1}{m_1+m_2}$. Da $m_2-m_1$ weniger als $m_1+m_2$ ist, ist die Beschleunigung weniger als $g$. Die Spannung wird aus einer Gleichung gewonnen: $T=m_1(g+a)$ ist größer als das Gewicht der steigenden Masse, und $T=m_2(g-a)$ ist kleiner als das Gewicht der fallenden Masse. Wenn die Berechnung die Rückseite ergibt, sollte das Zeichen $a$ im separaten Diagramm erneut überprüft werden.
:::

::grafico{assi=0 uguale=1 poligoni="-1.8,0 -0.8,0 -0.8,0.8 -1.8,0.8;0.8,0 1.8,0 1.8,0.8 0.8,0.8" segmenti="-2.5,0,3.4,0;-0.8,0.4,0.8,0.4" vettori="1.8,0.4,3.0,0.4,F" etichette="-1.3,0.5,m_2;1.3,0.5,m_1" xmin=-2.6 xmax=3.4 ymin=-0.5 ymax=1.3 titolo="Die Zugkraft der Verbindung ist eine innere Kraft des Systems aus beiden Wagen"}

:::osservazione{#massa-carrucola titolo="Wenn sich die Seilkräfte in beiden Abschnitten unterscheiden"}
Wenn die Riemenscheibe Masse hat, ist ein Drehmoment erforderlich, um ihre Winkelgeschwindigkeit zu ändern (wie schnell sie sich dreht). Das Trägheitsmoment $I$ misst, wie sehr die Riemenscheibe einer Änderung ihrer Rotation widersteht, ebenso wie die Masse einer Änderung der Geschwindigkeit widersteht. Mit Radius $R$ und einer reibungslosen Achse geben die Spannungen $T_1$ und $T_2$ der beiden Äste das Drehmoment $(T_2-T_1)R$, das $(T_2-T_1)R=I\alpha$ erfüllt, wobei $\alpha$ die Winkelbeschleunigung ist. Wenn die Schnur nicht auf der Riemenscheibe rutscht, bewegt sich der Rand mit der Saite, also $\alpha=\dfrac{a}{R}$ und $T_2-T_1=\dfrac{I}{R^2}\,a$. Die Gleichungen der Massen werden $m_2g-T_2=m_2a$ und $T_1-m_1g=m_1a$. Hinzufügen und Ersetzen der Spannungsdifferenz ergibt

$$
(m_2-m_1)g=\left(m_1+m_2+\frac{I}{R^2}\right)a.
$$

Der Begriff $\dfrac{I}{R^2}$ wird in $\mathrm{kg\cdot m^2/m^2}=\mathrm{kg}$ gemessen, das heißt, er hat Masseeinheiten. Mit den gleichen Gewichten erhöht es die Menge, die einer Änderung der Bewegung widersteht, so dass die Beschleunigung sinkt. Das Setting $I=0$ erholt sich wieder und die beiden Seilspannungen stimmen überein.
:::

:::osservazione{#contatto-unilaterale titolo="Prüfen, ob die Bindung die Kraft ausüben kann"}
Blocks $A$ und $B$ berühren eine glatte Spur, mit $A$ auf der linken Seite. Ein einfacher Kontakt kann nur drücken, d.h. eine Kompression ausüben. Ein Rechtsdruck auf $A$ kann daher beides beschleunigen, da die von $A$ ausgeübte Kompression $B$ nach rechts drückt (oben der Abbildung). Wenn derselbe Push nur auf $B$ wirkt, wird die Annahme der geteilten Beschleunigung auf Block $A$ getestet. $A$ müssten nach rechts beschleunigen, $B$ müssten es ziehen. Ohne Kleber oder Anhängsel kann der Kontakt nicht ziehen, so dass der Kontakt geöffnet wird, die Kontaktkraft abbricht und $B$ von $A$ bei $\dfrac{F}{m_B}$ Beschleunigung entfernt wird (siehe unten).

Eine straffe Schnur hingegen kann nur ziehen, d.h. sie überträgt Spannung. Wenn die Spannung berechnet wird, wenn eine feste Stringlänge negativ ist, muss der String drücken. In diesem Fall geht die Saite nachgelassen, die Spannung ist Null und die Beschleunigungen der beiden Körper werden separat neu berechnet.
:::

::grafico{assi=0 uguale=1 linee="-2.9,0 2.9,0;-2.9,1.8 2.9,1.8" poligoni="-0.9,0 0,0 0,0.65 -0.9,0.65;0.36,0 1.26,0 1.26,0.65 0.36,0.65;-0.9,1.8 0,1.8 0,2.45 -0.9,2.45;0,1.8 0.9,1.8 0.9,2.45 0,2.45" vettori="-2.3,2.125,-0.9,2.125,F;1.26,0.325,2.55,0.325,F" etichette="-0.55,2.24,A;0.38,2.24,B;-0.55,0.44,A;0.74,0.44,B" xmin=-3.1 xmax=3.1 ymin=-0.35 ymax=2.8 titolo="Oben wird die Schubkraft auf A durch Druck auf B übertragen. Unten entfernt sich B von A."}

## Anwendungen auf vertikale Bewegungen und Kreisbewegungen

:::teorema{#dinamica-circolare titolo="Scheinbares Gewicht und Radialkraft"}
Eine Person steht auf einer Skala in einem Aufzug. Während die Person in Kontakt mit der Skala bleibt, sind die vertikalen Kräfte auf ihnen das Gewicht $mg$ nach unten und die Normalkraft $N$ nach oben. Der Kraftmesser zeigt $N$, auch **scheinliches Gewicht** genannt. Mit nach oben positiven gibt das zweite Gesetz $N-mg=ma$, also $N=m(g+a)$.
- Wenn der Lift beim Steigen verlangsamt, zeigt die Geschwindigkeit auf und sinkt, so dass die Beschleunigungspunkte nach unten, $a<0$, und die Messung ist unter dem Gewicht.
- Wenn der Lift beim Absteigen verlangsamt, $a>0$ und die Ablesung über dem Gewicht.
- Wenn der Lift mit konstanter Geschwindigkeit steigt oder absteigt, $a=0$ und die Ablesung gleicht dem Gewicht.

Die Richtung der Beschleunigung ist daher wichtig, und sie kann von der Richtung der Geschwindigkeit abweichen.

Bei $m=60\,\mathrm{kg}$, $g=10\,\mathrm{m/s^2}$ und nach unten Beschleunigung $2\,\mathrm{m/s^2}$, das heißt $a=-2\,\mathrm{m/s^2}$, beträgt die Normalkraft $60\cdot(10-2)\,\mathrm N=480\,\mathrm N$, während das Gewicht bei $60\cdot10\,\mathrm N=600\,\mathrm N$ bleibt. Im freien Fall wirkt nur das Gewicht, also $a=-g$ und $N=m(g-g)=0$. Der Boden kann nur schieben, so dass das Bodenkontaktmodell keine negative Normalkraft haben kann. Wenn die Gleichung eine benötigt, hätte die Person den Kontakt verloren und das Modell müsste sich ändern. In der Abbildung geht die Gerade $N=60\,(10+a)$ durch $480\,\mathrm N$ auf $a=-2\,\mathrm{m/s^2}$, $600\,\mathrm N$ auf $a=0$ und wird bei $a=-10\,\mathrm{m/s^2}$ aufgehoben.

In kreisförmiger Bewegung mit einer Geschwindigkeit von nicht Null hat die radiale Komponente des resultierenden, d.h. die Komponente entlang des Radius in Richtung Zentrum, den Betrag $\dfrac{mv^2}{r}$. Es ist die Masse mal die **zentripetale Beschleunigung** $\dfrac{v^2}{r}$ der kreisförmigen Bewegung; mit der Winkelgeschwindigkeit $\omega$ (Omega, gemessen in Radianten pro Sekunde, $\mathrm{rad/s}$) hat man $v=\omega r$, so dass die Zentripetalbeschleunigung auch $\omega^2r$ geschrieben werden kann. Die radiale Komponente ist die Summe entlang des Radius der realen Kräfte, so dass die tatsächlichen Kräfte zuerst gezogen und dann entlang des Radius projiziert werden. Wenn sich die Geschwindigkeit ändert, hat der resultierende Bestandteil auch eine richtungsmäßige Komponente auf dem Pfad, und seine Größe übersteigt die der radialen Komponente.

Für ein Fahrzeug auf einer waagerechten Kurve ohne Ausrutschen kann die Kraft in Richtung Mitte durch die Haftreibung der Reifen entstehen. Auf einer vertikalen Kurve können Gewicht und die Normalkraft mit verschiedenen Zeichen beitragen, wobei die Richtung in Richtung Zentrum als positiv zu betrachten ist.
- Am unteren Rand eines Tauchgangs befindet sich die Mitte oben, also $N-mg=\dfrac{mv^2}{r}$.
- Am Kamm eines analogen Hügels ist das Zentrum unter, also $mg-N=\dfrac{mv^2}{r}$, während der Kontakt dauert.
:::

::grafico{f="60*(10+x)" punti="-10,0,pieno;-2,480,pieno;0,600,pieno" xmin=-10 xmax=4 ymin=0 ymax=860 nomi="a (m/s²),N (N)" titolo="Bei einer Beschleunigung von −2 m/s² zeigt die Waage 480 N an"}

:::esempio{#soglia-curva titolo="Die mit dem Kontakt vereinbare Geschwindigkeit"}
Mit $m=3\,\mathrm{kg}$, $r=4\,\mathrm m$, $v=4\,\mathrm{m/s}$ und $g=10\,\mathrm{m/s^2}$ ist die erforderliche radiale Komponente $\dfrac{mv^2}{r}=\dfrac{3\cdot4^2}{4}\,\mathrm N=12\,\mathrm N$ und das Gewicht $30\,\mathrm N$. Am unteren Rand des Dip $N$ ist das Gewicht um $12\,\mathrm N$ und $30+12=42\,\mathrm N$ höher. Am Kamm $N$ liegt unter dem Gewicht von $12\,\mathrm N$ und $30-12=18\,\mathrm N$. In der Abbildung ist das Gewicht an beiden Punkten gleich und der Normalkraftpfeil ist länger im Dip.

Mit zunehmender Geschwindigkeit nimmt die Normalkraft am Kamm, $N=mg-\dfrac{mv^2}{r}$, ab. Sie stornieren, wenn $mg=\dfrac{mv^2}{r}$, das heißt, durch einfaches Massenmaterial, für $v=\sqrt{gr}$; hier $\sqrt{10\cdot4}\,\mathrm{m/s}\simeq6{,}3\,\mathrm{m/s}$. Bei höheren Geschwindigkeiten würde die Verfolgung der Straße eine nach unten Normalkraft erfordern, die eine einfache Stütze nicht liefern kann, so dass der Körper die Oberfläche verlässt. Auf einer horizontalen Schiene betrifft die Prüfung stattdessen die verfügbare Reibung, die höchstens $\mu_{\mathrm s}mg$ ist. Zustand $\dfrac{mv^2}{r}\leq\mu_{\mathrm s}mg$ dann gibt $v\leq\sqrt{\mu_{\mathrm s}gr}$.
:::

::grafico{assi=0 uguale=1 curve="-2.4+t,-0.18+0.275*t^2,-1.6,1.6;2.4+t,-0.18-0.275*t^2,-1.6,1.6" vettori="-2.4,0,-2.4,1.68,N;-2.4,0,-2.4,-1.2,P;2.4,0,2.4,0.72,N;2.4,0,2.4,-1.2,P" punti="-2.4,0,pieno;2.4,0,pieno" etichette="-3.6,-1.6,conca;2.65,-1.6,sommità" xmin=-4.3 xmax=4.3 ymin=-1.93 ymax=2.08 titolo="Die Gewichtskraft ist in beiden Punkten gleich, die Normalkräfte sind verschieden. In der Senke liegt der Krümmungsmittelpunkt oben, auf der Kuppe unten."}
