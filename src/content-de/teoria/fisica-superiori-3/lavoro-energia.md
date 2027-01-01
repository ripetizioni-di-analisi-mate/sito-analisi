---
titolo: "Arbeit, Energie und Leistung"
sommario: "Vorzeichen der Arbeit, Bilanzen der mechanischen Energie, Reibung, Leistung und Wirkungsgrad."
---

## Arbeit einer konstanten Kraft

:::definizione{#lavoro titolo="Komponente entlang der Verschiebung"}
Die **Arbeit** einer Kraft ist die Energie, die sie überträgt, während sich ihr **Angriffspunkt** verschiebt. Das ist der Punkt am Körper, an dem die Kraft ansetzt. Wir betrachten eine konstante Kraft $\vec F$. Ihr Betrag, ihre Richtung und ihr Richtungssinn bleiben während der Bewegung unverändert. Der **Betrag** eines Vektors gibt seine Größe an, bei einer Kraft in Newton. Die Verschiebung des Angriffspunkts ist der Vektor $\Delta\vec r$ von der Anfangs- zur Endposition. Der griechische Buchstabe $\Delta$ („Delta“) bezeichnet eine Änderung. Bezeichnen wir den Betrag der Verschiebung mit $s=|\Delta\vec r|$ und den Winkel zwischen beiden Vektoren mit $\theta$ („Theta“), so beträgt die Arbeit
$$
W=\vec F\cdot\Delta\vec r=(F\cos\theta)s .
$$
Das Symbol $\vec F\cdot\Delta\vec r$ bezeichnet das **dot-Produkt** der beiden Vektoren, d.h. das Produkt ihrer Größen und das Kosinus des Winkels zwischen ihnen. Der Faktor $F_s=F\cos\theta$ ist die **Komponente** der Kraft entlang der Verschiebung, d.h. die Projektion von $\vec F$ auf die Gerade der Verschiebung, die mit einem Zeichen aufgenommen wird. Das Vorzeichen ist das des Kosinus:
- bei einem akuten Winkel ($\theta<90^\circ$) ist der Kosinus positiv, so dass die Arbeit positiv ist;
- bei einem schiefen Winkel ($90^\circ<\theta\le180^\circ$) ist der Kosinus negativ, so dass die Arbeit negativ ist;
- für $\theta=90^\circ$ ist der Kosinus gleich Null, also ist die Arbeit gleich Null.

Wenn der Anwendungsort noch bleibt, $s=0$ und die Arbeit ist Null, auch für eine große Kraft. Die Arbeit ist ein **scalar**, d.h. eine signierte Zahl ohne Richtung, und sie wird in Joule ($\mathrm J$) mit $1\,\mathrm J=1\,\mathrm{N\cdot m}$ gemessen; ein Joule ist die Arbeit, die durch eine Kraft eines Newtons über eine Verschiebung von einem Meter in derselben Richtung und demselben Sinne durchgeführt wird.

Wenn Kraft und Verschiebung durch ihre Komponenten entlang zwei senkrechten Achsen, $\vec F=(F_x,F_y)$ und $\Delta\vec r=(\Delta x,\Delta y)$, gegeben werden, ist das Skalarprodukt die Summe der Produkte der entsprechenden Komponenten, $W=F_x\Delta x+F_y\Delta y$. Mit $\vec F=(6,2)\,\mathrm N$ und $\Delta\vec r=(3,-1)\,\mathrm m$ bekommen wir zum Beispiel $W=(6\cdot3-2\cdot1)\,\mathrm J=16\,\mathrm J$.

Wenn mehrere Kräfte wirken, findet sich die Gesamtarbeit auf zwei Arten:
- die Arbeit jeder Kraft berechnen und die Ergebnisse mit ihren Vorzeichen hinzufügen;
- Die **Ergebnis**, d. h. die Vektorzahl der Kräfte, wird zunächst berechnet und die Komponente wird entlang der Verschiebung genommen.

Die beiden Verfahren geben den gleichen Wert, weil das Dot-Produkt ist distributiv: $(\vec F_1+\vec F_2)\cdot\Delta\vec r=\vec F_1\cdot\Delta\vec r+\vec F_2\cdot\Delta\vec r$. Auf einer stationären horizontalen Oberfläche sind beispielsweise das Gewicht und die **Normalkraft** (die Kraft, die die Oberfläche senkrecht zu sich ausübt) senkrecht, also senkrecht zur horizontalen Verschiebung, und ihre Arbeit ist gleich Null. Die beiden Kräfte treten noch in das vertikale Kräftegleichgewicht ein, das den Wert der Normalkraft und somit der Reibung gibt.
:::

:::esempio{titolo="Schräger Zug und horizontaler Widerstand"}
Ein Seil zieht eine Kiste mit $20\,\mathrm N$ bei $60^\circ$ über die Horizontale. Die Kiste bewegt $4\,\mathrm m$ nach rechts und Reibung, entgegen der Bewegung, hat eine Helligkeit $6\,\mathrm N$. Die Spannung ist $20\cos 60^\circ\,\mathrm N=20\cdot0{,}5\,\mathrm N=10\,\mathrm N$ entlang der Verschiebung, also erreicht die Spannung $10\cdot4\,\mathrm J=40\,\mathrm J$. Reibung macht einen Winkel von $180^\circ$ mit der Verschiebung und macht $-6\cdot4\,\mathrm J=-24\,\mathrm J$. Die Gesamtarbeit (Unterschrift "net") ist
$$
W_{\mathrm{net}}=10\cdot4\,\mathrm J-6\cdot4\,\mathrm J=16\,\mathrm J.
$$
Die Gesamtarbeit ist positiv, so dass die kinetische Energie der Kiste steigt, wie die Arbeits-Kinetik-Energie-Theorem besagt. Der $40\,\mathrm J$ durch den Zug gelieferte Überschuß übersteigt die $24\,\mathrm J$ durch Reibung mit der Oberfläche entfernt.

::grafico{assi=0 uguale=1 vettori="0,0,4,0,s;0,0,1.7,2.944,F;0,0,-1,0,f" xmin=-2 xmax=5 ymin=-1 ymax=4 titolo="Die Zugkraft bildet mit der Verschiebung einen Winkel von $60^\circ$"}
:::

:::esempio{#trazione-inversa titolo="Die Zugkraft aus der Arbeitsbilanz bestimmen"}
Ein Schlitten fährt $6\,\mathrm m$ horizontal, von einem Seil gezogen, das bei $60^\circ$ zur Horizontalen geneigt ist, während ein konstanter Widerstand von $4\,\mathrm N$ der Bewegung entgegenwirkt. Die Gesamtarbeit beträgt $36\,\mathrm J$ und die Seilspannung $F$ ist erforderlich. Der Widerstand macht $-4\cdot6\,\mathrm J=-24\,\mathrm J$ der Arbeit. Die Gesamtarbeit ist die Summe der beiden Werke, so dass der Zug $36\,\mathrm J-(-24\,\mathrm J)=60\,\mathrm J$. Durch die Teilung durch die Verschiebung und dann durch $\cos60^\circ=0{,}5$ erhalten Sie:
$$
F\cos60^\circ=\dfrac{60\,\mathrm J}{6\,\mathrm m}=10\,\mathrm N,\qquad F=20\,\mathrm N.
$$
Das Gleichgewicht gibt die Horizontalkomponente, und die Größe erfordert auch den Winkel. Ein Seil senkrecht zur Verschiebung würde Null Arbeit tun, unabhängig von seiner Größe, so dass die Gesamtarbeit nicht $36\,\mathrm J$ sein könnte.

Für eine konstante Kraft entspricht die Summe der über mehrere Segmente durchgeführten Arbeit der Arbeit, die mit der **net-Verschiebung** berechnet wird, d.h. dem Vektor vom Ausgangspunkt zum Endpunkt. Der Grund ist die Verteilungseigenschaft: $\vec F\cdot\Delta\vec r_1+\vec F\cdot\Delta\vec r_2+\vec F\cdot\Delta\vec r_3=\vec F\cdot(\Delta\vec r_1+\Delta\vec r_2+\Delta\vec r_3)$. Im Diagramm geht der Weg $4\,\mathrm m$ nach rechts, $3\,\mathrm m$ nach oben und $3\,\mathrm m$ nach links. Die ersten und letzten Segmente stornieren über drei Meter, so dass die Nettoverdrängung von A bis B hat Komponenten $(1,3)\,\mathrm m$. Die zurückgelegte Distanz, $10\,\mathrm m$, bestimmt stattdessen die Arbeit eines Widerstands, der sich immer gegen Bewegung stellt, weil diese Kraft mit der Bewegung die Richtung ändert und daher nicht konstant ist.

::grafico{assi=0 uguale=1 vettori="0,0,4,0;4,0,4,3;4,3,1,3" segmenti="0,0,1,3" punti="0,0,pieno,A;1,3,pieno,B" xmin=-.52 xmax=4.51 ymin=-.50 ymax=3.56 titolo="Die gestrichelte Linie verbindet die Endpunkte A und B. Die Summe der Verschiebungen auf den Teilstrecken ergibt diesen Vektor."}
:::

## Arbeit in Diagrammen

:::osservazione{#lavoro-variabile titolo="Fläche unter der Kurve im Kraft-Ort-Diagramm"}
Betrachten Sie Gerade Bewegung entlang der $x$ Achse mit einer Kraftkomponente $F_x$, die von Punkt zu Punkt ändert. Über ein kurzes Segment $\Delta x$ ist die Kraft fast konstant, so dass die Arbeit über dieses Segment ist etwa $F_x\,\Delta x$, das heißt, die Fläche eines dünnen Rechtecks mit Basis $\Delta x$ und Höhe $F_x$. Die Rechtecke werden hinzugefügt und immer enger, die Summe wird zum **-signierten Bereich** zwischen dem Graphen von $F_x$ und der Positionsachse. "Unterzeichnet" bedeutet, dass jede Region ein Zeichen hat. Für die Erhöhung der $x$:
- Regionen oberhalb der Achse, bei denen $F_x>0$ positiv zählen;
- Regionen unterhalb der Achse, wo $F_x<0$ negativ zählen.

Wenn das gleiche Intervall in umgekehrter Richtung durchquert wird, sind die Verschiebungen $\Delta x$ negativ, so dass die Arbeit des gleichen Kraftgesetz $F_x(x)$ das Zeichen ändert.

Auf einem Kraft-Positions-Diagramm ist die horizontale Koordinatenposition. Der Bereich unter einem Kraftzeitgraphen stellt stattdessen **Impulse** dar, d.h. die Summe der Produkte von Kraft und Dauer, da seine Einheiten $\mathrm{N\cdot s}$ anstatt $\mathrm{N\cdot m}$ betragen. Wenn der $F_x$-$x$ Graph aus geraden Segmenten besteht, wird der Bereich mit Dreiecken, Rechtecken und Trapez gefunden. Intervalle mit konstanter Kraft entsprechen Rechtecken. Für ein Intervall, in dem die Kraft linear von $2$ auf $4\,\mathrm N$ über $3\,\mathrm m$ steigt, ist die Fläche ein Trapez, und die Arbeit ist die Grundzeiten der Mittelwert der beiden Höhen, $\dfrac{(2+4)\cdot3}{2}\,\mathrm J=9\,\mathrm J$.
:::

:::esempio{titolo="Bereiche mit entgegengesetzten Vorzeichen"}
Von $0$ bis $2\,\mathrm m$ steigt die Kraft linear von Null auf $6\,\mathrm N$. Von $2$ bis $4\,\mathrm m$ ist es $-1\,\mathrm N$. Das erste Intervall bildet ein Dreieck über der Achse mit Fläche $\dfrac{2\cdot6}{2}\,\mathrm J=6\,\mathrm J$. Das Rechteck unterhalb der Achse trägt $-1\cdot2\,\mathrm J=-2\,\mathrm J$ bei. Die algebraische Summe ist daher $6\,\mathrm J-2\,\mathrm J=4\,\mathrm J$. Die plötzliche Kraftänderung bei $x=2\,\mathrm m$ fügt keine Arbeit hinzu, da sie an einer einzigen Position auftritt und die entsprechende Region eine Nullbreite hat.

::grafico{linee="0,0 2,6;2,-1 4,-1" area="3*x;0;0;2|-1;0;2;4" punti="2,6,pieno;4,-1,pieno" xmin=0 xmax=5 ymin=-3 ymax=7 nomi="x (m),F_x (N)" titolo="Das Dreieck trägt $+6\,\mathrm J$ bei und das Rechteck $-2\,\mathrm J$"}
:::

:::esempio{#lavoro-accumulato titolo="Punkt, an dem die bis dahin verrichtete Gesamtarbeit null ist"}
Ein Cursor fährt von $x=0$ zu $x=6\,\mathrm m$ während die Kraft entlang der Achse folgt $F_x=(6-2x)\,\mathrm N$, mit dem Wert von $x$ in Metern ausgedrückt. Die **Erwerbe** bis zu einer Position ist die Arbeit, die von der Abfahrt bis zu dieser Position geleistet wird. Die Kraft wird aufgehoben, wo $6-2x=0$, d.h. $x=3\,\mathrm m$. Bis zu diesem Punkt bildet das Diagramm ein Dreieck über der Basisachse $3\,\mathrm m$ und Höhe $6\,\mathrm N$, so dass die angesammelte Arbeit um $\dfrac{3\cdot6}{2}\,\mathrm J=9\,\mathrm J$ wächst. Von $3$ zu $6\,\mathrm m$ Die Kraft ist negativ und bildet ein gleich dreieck unter der Achse, die trägt $-9\,\mathrm J$. Am Ende der Arbeit sind es insgesamt $9\,\mathrm J-9\,\mathrm J=0$. Die angesammelte Arbeit wächst, bis die Kraft positiv ist und wenn die Kraft negativ ist, also ist sie am größten, wo die Kraft abnimmt, und sie kehrt zu Null zurück, wo sich beide Bereiche ausgleichen.

::grafico{linee="0,6 6,-6" area="6-2*x;0;0;3|0;6-2*x;3;6" punti="0,6,pieno;3,0,pieno;6,-6,pieno" xmin=0 xmax=7 ymin=-7 ymax=8 nomi="x (m),F_x (N)" titolo="Die bis dahin verrichtete Arbeit nimmt bis 3 m zu und geht bei 6 m auf null zurück"}

Die Flächenregel funktioniert für andere Mengenpaare. Die Einheit der Fläche ist das Produkt der Einheiten der **ordinate**(vertikale Achse) und der **abscissa** (horizontale Achse) und es identifiziert, was addiert wird; ein Watt mal eine Sekunde ist ein Joule.

| Grafik | Gebietseinheit | Größe |
| --- | --- | --- |
| $F_x$ zu $x$ | $\mathrm{N\,m}$ | Arbeit |
| $F_x$ zu $t$ | $\mathrm{N\,s}$ | Kraftstoß |
| $P$ zu $t$ | $\mathrm{W\,s}$ | Übertragung von Energie |
:::

## Kinetische Energie

:::teorema{#energia-cinetica titolo="Arbeitssatz"}
Die**kinetische Energie** Es ist die Energie, die ein Körper besitzt, weil er sich bewegt. Für einen **Teil** (ein Körper, dessen Größe vernachlässigt wird) mit konstanter Masse $m$, $K=\dfrac12mv^2$, wobei $v$ die Geschwindigkeit in Metern pro Sekunde ist. Eine Geschwindigkeit in $\mathrm{km/h}$ wird in $\mathrm{m/s}$ geteilt durch $3{,}6$, weil $1\,\mathrm{km/h}=\dfrac{1000\,\mathrm m}{3600\,\mathrm s}$; z.B. $18\,\mathrm{km/h}=5\,\mathrm{m/s}$. Wenn die Geschwindigkeit durch seine Komponenten entlang zwei senkrechten Achsen gegeben wird, gibt Pythagoras' Satz $v^2=v_x^2+v_y^2$. Das **Impuls** eines Körpers ist der Vektor $\vec p=m\vec v$ von der Größenordnung $p=mv$. $v=\dfrac pm$ in die kinetische Energie zu ersetzen, ergibt $K=\dfrac{p^2}{2m}$, zum Beispiel mit $p=6\,\mathrm{kg\cdot m/s}$ und $m=2\,\mathrm{kg}$, $K=\dfrac{6^2}{2\cdot2}\,\mathrm J=9\,\mathrm J$.

Das **work-kinetische Energietheorem** besagt, dass in einem Inertialsystem (ein Bezugssystem, in dem das Gesetz der Trägheit gehalten wird) die Arbeit, die durch die resultierende Kraft zwischen zwei Positionen durchgeführt wird, der Veränderung der kinetischen Energie gleichkommt:
$$
W_{\mathrm{tot}}=K_f-K_i.
$$
Die Subskripte $i$ und $f$ bezeichnen die Anfangs- und Endzustände. Das Theorem wird für eine konstante Kraft entlang einer Achse mit der gleichen positiven Richtung für Kraft, Verschiebung und Geschwindigkeit nachgewiesen. Nach Newtons zweitem Gesetz ist die resultierende Kraft $ma$, also ist ihre Arbeit $W_{\mathrm{tot}}=ma\Delta x$. In gleichmäßig beschleunigter Bewegung hält das Gesetz $v_f^2-v_i^2=2a\Delta x$; beide Seiten mit $\dfrac12m$ multiplizieren gibt $ma\Delta x=\dfrac12m(v_f^2-v_i^2)=K_f-K_i$. Bei einer variablen Kraft wird dieselbe Argumentation auf kurze Intervalle angewandt, über die die Kraft fast konstant ist. Wenn die Intervalle hinzugefügt werden, erscheint jede Zwischenenergie einmal als Endenergie und einmal als Ausgangsenergie, so dass sie abbricht und $K_f-K_i$ bleibt.

Ein bewegter Körper hat eine positive kinetische Energie, deren Wert von der Geschwindigkeit abhängt, die im gewählten Bezugssystem gemessen wird. In einem Bezugssystem, das sich mit konstanter Geschwindigkeit $\vec u$ bewegt, beträgt die Körpergeschwindigkeit $\vec v-\vec u$; beispielsweise hat ein Wagen, der sich mit $9\,\mathrm{m/s}$ von einem Zug bewegt, der mit $4\,\mathrm{m/s}$ in derselben Richtung fährt, Geschwindigkeit $5\,\mathrm{m/s}$. Zwei Geschwindigkeiten gleicher Größenordnung und entgegengesetzter Richtung geben die gleichen $K$, weil $v$ Quadrat ist. Wenn das Netz Null ist, dann $K_f=K_i$, so sind die Anfangs- und Endgeschwindigkeiten gleich. Die Richtung kann sich jedoch ändern, wie in einer Kurve, die bei konstanter **Geschwindigkeit** (der Größe der Geschwindigkeit) genommen wird. In diesem Fall ist die resultierende Kraft senkrecht zur Geschwindigkeit in jedem Augenblick, so dass sie keine Arbeit und ändert nur die Richtung der Bewegung.
:::

:::esempio{titolo="Anhalten bei konstanter Kraft"}
Ein $4\,\mathrm{kg}$ Wagen bewegt sich bei $5\,\mathrm{m/s}$ und eine $10\,\mathrm N$ Widerstandskraft hält ihn fest. Seine Ausgangsenergie ist $\dfrac12\cdot4\cdot5^2\,\mathrm J=50\,\mathrm J$ und seine Endenergie ist Null. Die Kraft ist gegen die Verschiebung $d$, so dass die Widerstandsarbeit $-10d$ Joule, wenn $d$ in Metern gemessen wird. Durch die Arbeit-Kinetik Energie Theorem diese Arbeit entspricht $K_f-K_i=-50\,\mathrm J$, so $-10d=-50$ gibt $d=5\,\mathrm m$. Bei fester Masse und Kraft ist der Bremsweg proportional zur Ausgangsenergie, d.h. zu $v^2$, also verdoppelt sich die Geschwindigkeit vervierfacht den Bremsweg. Die Vorhersage gilt nicht mehr, wenn sich die Widerstandskraft beim Bremsen ändert. Die Grafik zeigt die Parabel $K=2v^2$ für diesen Wagen (SI bezeichnet das Internationale System der Einheiten).

::grafico{f="2*x^2" punti="5,50,pieno,A;0,0,pieno,B" xmin=0 xmax=6 ymin=0 ymax=74 nomi="v (m/s),K (J)" titolo="Für diesen Wagen gilt in SI-Einheiten $K=2v^2$"}
:::

:::esempio{#frenata-parziale titolo="Auf halber Strecke unterbrochene Bremsung"}
Eine konstante Widerstandskraft von der Größenordnung $F$ würde einen Körper in $12\,\mathrm m$ zur Ruhe bringen; durch die arbeit-kinetische Energie Theorem seine Arbeit über jene $12\,\mathrm m$, das heißt, $-F\cdot12\,\mathrm m$, entspricht $-K_i$. Nach $6\,\mathrm m$ beträgt die Widerstandsarbeit $-F\cdot6\,\mathrm m$, die Hälfte dieses Wertes, also bleibt die Hälfte der anfänglichen kinetischen Energie. Kinetische Energie ist proportional zu $v^2$, also ist das Verhältnis der Geschwindigkeiten die Quadratwurzel des Verhältnisses der Energien:
$$
\dfrac{K}{K_i}=\dfrac{1}{2},\qquad \dfrac{v}{v_i}=\dfrac{1}{\sqrt 2}.
$$
Die Reststrecke ist immer noch die Hälfte der Absperrstrecke, aber die Geschwindigkeit ist $\dfrac{1}{\sqrt2}\simeq0{,}71$ Das ist ein sehr wichtiger Punkt. Das Ergebnis erfordert weder die Kraft noch die Masse, solange der Widerstand auf dem Pfad konstant bleibt.

::grafico{curve="t,1-t/12,0,12;t,sqrt(1-t/12),0,12" punti="6,.5,pieno;6,.707107,pieno" segmenti="6,0,6,.707107" xmin=0 xmax=13 ymin=0 ymax=1.15 nomi="s (m),Bruch" legenda="K/K_i;v/v_i" titolo="Nach der Hälfte des Bremswegs bleibt die Hälfte der kinetischen Energie. Der Geschwindigkeitsbetrag beträgt etwa 71 % des Anfangswerts."}
:::

## Konservative Kräfte und potenzielle Energie

:::definizione{#potenziale titolo="Von der Anordnung abhängige Energie"}
Eine Kraft ist **konservativ**, wenn die Arbeit, die sie zwischen zwei **Konfigurationen** (die Positionen der Körper im System) nur von der ursprünglichen und endgültigen Konfigurationen, und nicht von dem Pfad gefolgt. Gewicht und die Kraft einer Feder sind konservativ; Reibung ist nicht, weil seine Arbeit wächst mit der Länge des Weges. Jede Konfiguration wird mit einer **potentialen Energie** $U$ versehen, die so gewählt wird, dass die Arbeit der konservativen Kraft das Gegenteil der Veränderung $\Delta U=U_f-U_i$ ist:
$$
W_c=-\Delta U .
$$
Wenn die Kraft positiv wirkt, sinkt die potentielle Energie um dieselbe Menge. Auf einem geschlossenen Pfad fällt die endgültige Konfiguration mit der ersten zusammen, also $\Delta U=0$ und die Gesamtarbeit der konservativen Kraft ist Null. Die Nullstufe von $U$ wird frei gewählt. Die Änderung der Nullebene verschiebt jeden Wert von $U$ um den gleichen Betrag und lässt die Unterschiede $\Delta U$ und die Arbeit unverändert.

In der Nähe der Erdoberfläche ist die Schwerkraft ungefähr **uniform**, d. h. sie hat den gleichen Wert wie $g=9{,}81\,\mathrm{m/s^2}$ an jedem Punkt (in Übungen sogar $10\,\mathrm{m/s^2}$). Für das Körper-Erde-System verwenden $U_g=mgh$, wobei $h$ die Höhe im Verhältnis zu dem als Null gewählten Niveau ist; unterhalb dieser Ebene ist die Höhe $h$ negativ und $U_g$ auch negativ. Mit dem Körper steigt, $U_g$ erhöht und Gewicht tut negative Arbeit. Mit dem Abstieg nimmt $U_g$ ab und das Gewicht wirkt positiv. Nur die vertikale Höhendifferenz tritt in die Formel ein; auf einer Rampe der Länge $s$, die unter einem Winkel $\alpha$ ("alpha") geneigt ist, beträgt sie $h=s\sin\alpha$. Diese Formel ist über Pfade viel kürzer als der Radius der Erde, etwa $6400\,\mathrm{km}$ gültig. Über größere Entfernungen ändert sich $g$ mit der Höhe spürbar, und das Gravitationspotenzial des Gravitationskapitels wird genutzt.

Eine ideale Feder übt die Kraft $F_x=-kx$ (Hookes Gesetz) aus, wobei $k$ die **Federkonstante**ist, in $\mathrm{N/m}$, und $x$ die Verformung im Verhältnis zur**natürlichen Länge**, d.h. die Länge der Feder in Ruhe. Die Verformung ist positiv für eine Verlängerung und negativ für eine Verformung; das Minuszeichen zeigt, dass die Kraft der Verformung entgegenwirkt. Der Graph von $F_x$ ist eine Gerade durch den Ursprung, so dass von $x=0$ bis $x=d$ der Bereich zwischen der Geraden und der Achse ein Dreieck mit Basis $d$ und Höhe $-kd$ ist. Die Arbeit der Feder von $x=0$ bis $x=d$ ist daher $-\dfrac12 kd^2$. Da $W_c=-\Delta U$ folgt es dem $U_e=\dfrac12 kx^2$, mit Null an der natürlichen Länge. Eine Erweiterung und eine Kompression gleicher Größenordnung speichern dieselbe Energie, weil die Verformung quadratisch ist. Ihre elastischen Kräfte haben entgegengesetzte Vorzeichen.
:::

:::esempio{titolo="Von der Stauchung zur Dehnung"}
Für $k=200\,\mathrm{N/m}$ haben die Konfigurationen $x=-0{,}10\,\mathrm m$ und $x=+0{,}10\,\mathrm m$ beide elastische Energie $\dfrac12\cdot200\cdot0{,}10^2\,\mathrm J=1\,\mathrm J$. Während der Bewegung kehrt die Feder zuerst zu ihrer natürlichen Länge zurück und macht $+1\,\mathrm J$ Arbeit, dann dehnt sich und tut $-1\,\mathrm J$. Die Gesamtarbeit der Feder ist Null, da die potentielle Energie an den beiden Endpunkten den gleichen Wert hat, obwohl sie sich über jedes Segment ändert. Auf dem Diagramm sind die Punkte A und B, bei $-10$ und $+10\,\mathrm{cm}$, auf der Parabel in gleicher Höhe.

::grafico{f=".01*x^2" punti="-10,1,pieno,A;10,1,pieno,B" xmin=-18 xmax=18 ymin=0 ymax=3.5 nomi="x (cm),Uₑ (J)" titolo="Beide Verformungen entsprechen derselben Spannenergie"}
:::

:::osservazione{#molla-verticale titolo="Gleichgewichtslage einer senkrechten Feder"}
Betrachten Sie eine Masse $m$, die von einer vertikalen Feder aufgehängt wird. Nehmen Sie die Verlängerung $x$ als positive nach unten und setzen Sie Gravitationspotentialenergie auf Null bei der natürlichen Länge der Feder. Wenn die Feder um $x$ verlängert wird, ist die Masse in der Höhe $-x$, also $U_g=-mgx$. Die **Gesamtpotenzial** Das heißt, die Summe der elastischen Energie und der Gravitationsenergie ist
$$
U=\dfrac{1}{2}kx^2-mgx
  =\dfrac{1}{2}k\left(x-\dfrac{mg}{k}\right)^2-\dfrac{(mg)^2}{2k}.
$$
Die zweite Form wird durch die Erweiterung des Quadrats, das gibt $\dfrac12kx^2-mgx+\dfrac{(mg)^2}{2k}$, und subtrahiert den letzten Term überprüft. Die erste Bezeichnung der zweiten Form ist nie negativ und ist für $x=\dfrac{mg}{k}$ gleich Null, so dass das Minimum bei $x=\dfrac{mg}{k}$ auftritt. An diesem Punkt $kx=mg$, d.h. die elastische Kraft gleicht das Gewicht aus. Konfigurationen haben von diesem Punkt aus die gleiche Gesamtenergie. In Berechnungen kann das Minimum als Null der gesamten potentiellen Energie dienen, indem man die Konstante $\dfrac{(mg)^2}{2k}$ zu jedem Wert addiert. Der Unterschied zwischen den Konfigurationen ist unverändert, da die Konstante sowohl im Anfangs- als auch im Endzustand erscheint.

Mit $k=200\,\mathrm{N/m}$, Masse $3\,\mathrm{kg}$ und $g=10\,\mathrm{m/s^2}$, ist das Gleichgewicht bei $\dfrac{3\cdot10}{200}\,\mathrm m=0{,}15\,\mathrm m=15\,\mathrm{cm}$. A $5\,\mathrm{cm}$ und $25\,\mathrm{cm}$ ist das gleiche Potenzial, wobei die gewählte Null bei der natürlichen Länge:
$$
\begin{aligned}
U(0{,}05\,\mathrm m)&=\left(100\cdot0{,}05^2-30\cdot0{,}05\right)\mathrm J=(0{,}25-1{,}5)\,\mathrm J=-1{,}25\,\mathrm J,\\[6pt]
U(0{,}25\,\mathrm m)&=\left(100\cdot0{,}25^2-30\cdot0{,}25\right)\mathrm J=(6{,}25-7{,}5)\,\mathrm J=-1{,}25\,\mathrm J.
\end{aligned}
$$
Mindest- E Das Potenzial ist $-\dfrac{30^2}{2\cdot200}\,\mathrm J=-2{,}25\,\mathrm J$.

::grafico{f=".01*x^2-.3*x" punti="5,-1.25,pieno;15,-2.25,pieno,E;25,-1.25,pieno" segmenti="5,-1.25,25,-1.25;15,0,15,-2.25" xmin=0 xmax=34 ymin=-2.75 ymax=2 nomi="x (cm),U (J)" titolo="Die gesamte potenzielle Energie hat bei E unterhalb der Ruhelänge ein Minimum. Punkte in gleichem Abstand von E haben dieselbe Energie."}
:::

## Erhaltung und Dissipation

:::teorema{#bilancio-energia titolo="Bilanz der mechanischen Energie"}
Die **mechanische Energie** eines Systems ist die Summe seiner kinetischen Energie und der zur Beschreibung gewählten potentiellen Energien, $E=K+U$. Die Gesamtarbeit spaltet sich in zwei Teile, die Arbeit $W_c$ der konservativen Kräfte und die Arbeit $W_{\mathrm{nc}}$ der anderen Kräfte, die als nichtkonservativ bezeichnet wird (Reibung, Schubs, Spannungen). Der Arbeits-Kinetik-Energie-Theorem gibt die erste Gleichung; ersetzen $W_c=-\Delta U$ und $\Delta U$ bewegen auf der linken Seite gibt die zweite:
$$
\Delta K=W_c+W_{\mathrm{nc}},
\qquad
\Delta(K+U)=W_{\mathrm{nc}}.
$$
Zuerst werden das System und die initialen und endgültigen Konfigurationen ausgewählt, dann wird entschieden, welche Interaktionen in $U$ gehören. Jede Kraft wird einmal gezählt. Wenn die Schwerkraft bereits in $U_g$ ist, würde die Arbeit, die nach Gewicht auf der rechten Seite durchgeführt wird, die gleiche Übertragung zweimal zählen. Wenn alle nichtkonservativen Arbeiten auf Null, $E_i=E_f$, d.h. mechanische Energie ist **konserviert**. Die Normalkraft einer festen Spur ist senkrecht zur Verschiebung in jedem Augenblick, so dass sie nicht funktioniert und nicht in das Gleichgewicht eintritt. Für ein Objekt, das durch eine Höhe $h$ ohne Reibung absteigt und von der Ruhe beginnt, nehmen $K_i=0$ und $U$ um $mgh$ ab, so dass das Gleichgewicht $\dfrac12mv^2=mgh$ ergibt. Die Masse erscheint auf beiden Seiten und storniert, also $v=\sqrt{2gh}$. Wenn der Körper mit Geschwindigkeit $v_i$ beginnt, ergibt die gleiche Balance $v_f^2=v_i^2+2gh$.

Die **Dynamische Reibung** ist die Kraft, die eine Oberfläche auf einem Körper ausübt, der darauf kriecht. Er ist gegen die Bewegung und hat die Stärke $\mu_dN$, wobei $\mu_d$ ("mu d") der Gleitreibungskoeffizient ist, eine dimensionslose Zahl und $N$ die Größe der Normalkraft. Gleitreibung auf einer stationären Oberfläche löst mechanische Energie ab, das heißt, sie verwandelt sie in innere Energie der Körper in Kontakt, die sich aufwärmen. Auf einer horizontalen Fläche, mit Gewicht und der Normalkraft als einzige vertikale Kräfte, gibt die vertikale Balance $N=mg$, und die Reibungsarbeit über einen Pfad der Länge $s$ ist $W_{\mathrm{attr}}=-\mu_dmg\,s$. Auf einem Hin- und Rückweg kehrt beispielsweise Reibung mit der Bewegung die Richtung um und ihre Arbeit ist auf beiden Beinen negativ. Auf einem Pfad mit mehreren Segmenten wird diese Arbeit auf jedem Segment mit seiner eigenen Länge und seiner Normalkraft berechnet, und die Ergebnisse werden hinzugefügt. Wenn die Ebene in einem Winkel $\alpha$ geneigt ist und keine andere Kraft eine Komponente senkrecht zur Ebene hat, $N=mg\cos\alpha$. Zieht stattdessen eine Kraft den Körper mit einem nach oben senkrechten Bauteil $F_y$, fällt die Normalkraft auf eine horizontale Oberfläche auf $N=mg-F_y$. Nichtkonservative Arbeit kann auch positiv sein, wie bei einer Person, die eine Kiste schiebet. Was in der Bilanz zählt, ist die Summe aller nicht konservativen Arbeiten.
:::

:::esempio{titolo="Weg mit einem dissipativen Abschnitt"}
Ein Wagen von $2\,\mathrm{kg}$ fährt von der Haltestelle und fällt von $3\,\mathrm m$ ohne Reibung ab. Auf einem späteren horizontalen Segment arbeitet Reibung $-12\,\mathrm J$. Mit $g=9{,}81\,\mathrm{m/s^2}$ wird die potenzielle Energie im Abstieg um $mgh=2\cdot9{,}81\cdot3\,\mathrm J=58{,}86\,\mathrm J$ verringert. Der Wagen fährt von der Bremse und es gibt keine Reibung, also ist die kinetische Energie am Ende des Abstiegs $58{,}86\,\mathrm J$ wert. Nach dem horizontalen Abschnitt bleiben $(58{,}86-12)\,\mathrm J=46{,}86\,\mathrm J$ kinetische Energie übrig. Mit $m=2\,\mathrm{kg}$ ist es $K=\dfrac12\cdot2\cdot v^2=v^2$ in SI-Einheiten, also $v=\sqrt{46{,}86}\,\mathrm{m/s}\simeq6{,}85\,\mathrm{m/s}$. Wenn die zugewiesene widerstandsfähige Arbeit $58{,}86\,\mathrm J$ übersteigt, würde der Wagen vor dem Endpunkt stehen bleiben. In diesem Fall würde das Gleichgewicht eine negative kinetische Energie geben, und ein negativer Radicand zeigt, dass der Punkt unter den Bedingungen des Problems nicht erreichbar ist.

::grafico{linee="0,3 3,0 6,0" punti="0,3,pieno,A;3,0,pieno,B;6,0,pieno,C" xmin=-.6 xmax=6.7 ymin=-.8 ymax=3.9 nomi="s,h (m)" titolo="Auf den Abstieg von A nach B folgt der Abschnitt mit Energieverlust von B nach C. Die waagerechte Lage ist schematisch dargestellt"}
:::

:::esempio{#contorno-sistema titolo="Reibung, Systemgrenze und thermische Energie"}
Ein Skate beginnt mit $50\,\mathrm J$ kinetischer Energie und beendet eine horizontale Dehnung mit $32\,\mathrm J$, so dass seine kinetische Energie um $(32-50)\,\mathrm J=-18\,\mathrm J$ verändert. Das Gleichgewicht hängt davon ab, welche Körper in das System einbezogen sind.
- Wenn das System ist das Skate allein, behandelt wie ein Teilchen, die Arbeits-Kinetik Energie Theorem weist $-18\,\mathrm J$ der Arbeit auf die resultierende Kraft. Wenn Reibung von der Schiene ist die einzige Kraft, die Arbeit, die Arbeit, die durch Reibung hat diesen Wert.
- Wenn das System den Schlittschuh und die Strecke umfasst und der Austausch mit der Umgebung vernachlässigbar ist, entspricht der mechanische Verlust von $18\,\mathrm J$ einer Zunahme der **inneren Energie** des Ganzen, d.h. der Energie der Agitation der Teilchen der beiden Körper, die als Temperaturanstieg beobachtet wird.

Wenn eine externe Kraft auch auf dem System arbeitet, ist die Zunahme der inneren Energie der mechanische Verlust plus diese Arbeit. Die Energiebilanz bestimmt den Gesamtanstieg. Wie viel sich jeder Körper erwärmt, hängt von Informationen über den Kontakt und die Materialien ab.
:::

:::esempio{#vincolo-guida titolo="Energie und Kontakt in einer kreisförmigen Führung"}
Ein Teilchen beginnt in der Höhe $H$ relativ zum Boden einer Kreisbahn mit Radius $R$, d.h. eine Schiene in Form eines vertikalen Kreises, verläuft innen. Die Schiene ist fest und drehfest, so dass die Normalkraft keine Arbeit und mechanische Energie wird konserviert. Oben, das ist in der Höhe $2R$, zeigen sowohl die Normalkraft als auch das Gewicht in Richtung Zentrum. In kreisförmiger Bewegung entspricht die resultierende Kraft in Richtung Schwerpunkt mal der Zentripetalbeschleunigung $\dfrac{v^2}{R}$, also oben $N+mg=\dfrac{mv^2}{R}$. Am Kontaktlimit ist die Normalkraft Null, also $\dfrac{v^2}{R}=g$, das heißt $v^2=gR$. Die Energiebilanz von der Freisetzung nach oben, geteilt durch die Masse, ergibt $gH=2gR+\dfrac{v^2}{2}$. $v^2=gR$ zu ersetzen, ergibt $gH=2gR+\dfrac{gR}{2}=\dfrac{5gR}{2}$ und damit $H_{\rm min}=\dfrac{5R}{2}$. Während der Schleife ist die Geschwindigkeit oben am niedrigsten, so dass die erforderliche Kraft in Richtung Mitte dort am kleinsten ist, während die innere Komponente des Gewichts am größten ist. Die Normalkraft ist daher oben am kleinsten, und die obere setzt die Kontaktanforderung. Die Energiebilanz gibt die Geschwindigkeit, während die Radialgleichung bestimmt, ob die Spur die erforderliche Kraft ausüben kann.

::grafico{assi=0 uguale=1 linee="-3,2.5 -2.65,2.5;-1.08,0 0,0" curve="-2.65+1.57*t,2.5*(1-3*t^2+2*t^3),0,1;cos(t),1+sin(t),0,6.283185" segmenti="-3,0,-.15,0;-2.95,0,-2.95,2.5;0,1,1,1" vettori="0,2,0,1.39,mg" punti="-2.65,2.5,pieno,A;0,2,pieno;0,0,pieno" etichette="-2.85,1.52,H;.44,1.08,R" xmin=-3.45 xmax=1.45 ymin=-.28 ymax=2.88 titolo="Im Grenzfall des Kontakts am höchsten Punkt wirkt radial nur die Gewichtskraft. Die Höhen werden vom tiefsten Punkt aus gemessen."}
:::

## Leistung und Wirkungsgrad

:::definizione{#potenza titolo="Rate der Energieübertragung"}
**Leistung** ist die übertragene Energie oder die erledigte Arbeit pro Zeiteinheit. Die durchschnittliche **Leistung** einer Übertragung über einen Zeitraum von $\Delta t$ beträgt $P_m=\dfrac{W}{\Delta t}$. Die momentane Kraft einer Kraft ist das Skalarprodukt $P=\vec F\cdot\vec v=Fv\cos\theta$, mit $\theta$ der Winkel zwischen Kraft und Geschwindigkeit. Über einen kurzen Zeitraum ist die Verschiebung $\Delta\vec r\simeq\vec v\,\Delta t$, also die Arbeit $\vec F\cdot\Delta\vec r\simeq\vec F\cdot\vec v\,\Delta t$ und die Teilung durch $\Delta t$ ergibt $\vec F\cdot\vec v$. Sein Vorzeichen hängt von der Komponente der Kraft entlang der Geschwindigkeit ab. Eine auf einen beweglichen Körper wirkende Kraft liefert negative mechanische Kraft. **watt** ($\mathrm W$) entspricht einem Joule pro Sekunde. Der **kilowattora** ($\mathrm{kWh}$) misst Energie, weil er eine Leistung mit einer Zeit multipliziert, und es beträgt $1000\,\mathrm W\cdot3600\,\mathrm s=3{,}6\cdot10^6\,\mathrm J$.

Das **Rendition** $\eta$ ("Eta") einer Maschine ist das Verhältnis zwischen der Nutzenergie, die die Maschine liefert, und der Energie, die sie im gleichen Bereich erhält, $\eta=\dfrac{E_{\mathrm{utile}}}{E_{\mathrm{fornita}}}$. Das Schreiben des Verhältnisses gibt an, welche Transfers im Zähler als nützlich eingestuft werden. Effizienz ist eine dimensionslose Zahl, nicht größer als $1$ und wird auch als Prozentsatz geschrieben. Für eine Maschine im **steady-Betrieb**, d.h. immer unter den gleichen Bedingungen, kann das Verhältnis der mittleren Kräfte verwendet werden, da die beiden Durchschnittswerte auf die gleiche Zeit beziehen. Eine Leistung von $80\%$ bedeutet, dass der nützliche Teil $0{,}80$ mal die empfangene Energie ist. Wenn Sie den nützlichen Teil kennen, erhalten Sie die Energie in der Eingangsstelle durch $0{,}80$ geteilt. Wenn die Energie durch zwei Maschinen nach der anderen geht, ist der Ausgang der ersten der Eintritt der zweiten, dann ist die Gesamtleistung das Produkt der beiden Erträge; zum Beispiel, mit $0{,}90$ und $0{,}50$ erhalten Sie $0{,}90\cdot0{,}50=0{,}45$.
:::

:::esempio{titolo="Erforderliche Leistung beim Anstieg"}
Ein Hubwerk erhöht $50\,\mathrm{kg}$ Masse bei konstanter Geschwindigkeit durch $8\,\mathrm m$ in $10\,\mathrm s$. Bei konstanter Geschwindigkeit ändert sich die kinetische Energie nicht, so dass die nützliche Arbeit die Erhöhung der potentiellen Energie ist. Mit $g=9{,}81\,\mathrm{m/s^2}$ ist die Arbeit nützlich $mgh=50\cdot9{,}81\cdot8\,\mathrm J=3924\,\mathrm J$ und die durchschnittliche Nutzleistung $\dfrac{3924\,\mathrm J}{10\,\mathrm s}=392{,}4\,\mathrm W$. Wenn die Gesamtleistung $0{,}75$ beträgt, muss die Eingangsleistung $\dfrac{392{,}4\,\mathrm W}{0{,}75}=523{,}2\,\mathrm W$ betragen. Der Unterschied von $(523{,}2-392{,}4)\,\mathrm W=130{,}8\,\mathrm W$ ist die Leistung, die nicht als Massenerhöhung wiedergefunden wird. Wenn es eine Beschleunigungsphase gäbe, wäre die kinetische Energieänderung ein zusätzlicher Begriff in der nützlichen Arbeit.
:::

:::esempio{#potenza-ciclo titolo="Mittlere Leistung in den Phasen eines Zyklus"}
Eine Maschine liefert $300\,\mathrm W$ für $4\,\mathrm s$ und stoppt dann für $6\,\mathrm s$, ohne dass während der Pause eine sinnvolle Übertragung erfolgt. Die nützliche Arbeit über den Zyklus ist $300\cdot4\,\mathrm J=1200\,\mathrm J$. Die durchschnittliche Leistung muss über die vollen zehn Sekunden berechnet werden, Pause inklusive.
$$
P_m=\dfrac{300\cdot4\,\mathrm J}{10\,\mathrm s}=120\,\mathrm W.
$$
Eine Maschine, die eine konstante $120\,\mathrm W$ liefert, würde nach einem Zyklus die gleiche Energie liefern, $1200\,\mathrm J$. In den ersten vier Sekunden jedoch würde seine Nutzenergie $120\cdot4\,\mathrm J=480\,\mathrm J$, weniger als die $1200\,\mathrm J$ der ersten Maschine sein. Die gleichen mittleren Kräfte bedeuten daher nur zwischen den Endpunkten des Mittelwertintervalls gleiche Energietransfers. Auf dem Graphen ist die Energie die Fläche unter der Leistungskurve, und die beiden Rechtecke haben den gleichen Bereich.

::grafico{linee="0,300 4,300;4,0 10,0" area="300;0;0;4" segmenti="0,120,10,120;4,0,4,300" xmin=0 xmax=11 ymin=0 ymax=330 nomi="t (s),P (W)" titolo="Die Rechtecksfläche bis 4 s entspricht der Fläche für 120 W während der gesamten 10 s."}
:::
