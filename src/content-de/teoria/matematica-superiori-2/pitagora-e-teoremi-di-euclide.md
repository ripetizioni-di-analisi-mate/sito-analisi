---
titolo: "Satz des Pythagoras, Kathetensatz und Höhensatz"
sommario: "Satz des Pythagoras und seine Umkehrung, Diagonalen, Kathetenprojektionen, Katheten- und Höhensatz des Euklid sowie Abstandsberechnungen."
---

## Katheten und Hypotenuse

:::definizione{#triangolo titolo="Vom rechten Winkel ausgehen"}

Ein **rechtwinkliges Dreieck** hat einen Winkel von $90^\circ$, also einen **rechten Winkel**. In Zeichnungen kennzeichnet man ihn mit einem kleinen Quadrat. Die beiden Seiten, die den rechten Winkel bilden, heißen **Katheten**. Die Seite gegenüber dem rechten Winkel heißt **Hypotenuse**. Liegt der rechte Winkel bei $A$, so bezeichnen wir in diesem Kapitel die Katheten mit $a=AB$ und $b=AC$ und die Hypotenuse mit $c=BC$. Somit bezeichnet $c$ immer die Seite, die $A$ nicht als Endpunkt hat. Je nachdem, wie das Dreieck gedreht ist, kann die Hypotenuse schräg, waagerecht oder senkrecht verlaufen.

Der rechte Winkel wird auf drei Arten erkannt:

- es wird im Text des Problems angegeben;
- aus der Tatsache, dass zwei Geraden **senkrecht** sind, d. h. sie treffen auf die rechten Winkel;
- Es wird aus den Längen der drei Seiten abgeleitet, mit dem Konversum des Pythagoreen-Theorems.

Die Beziehungen zwischen den Seiten in diesem Kapitel halten nur in rechtwinkligen Dreiecken, so dass der erste Schritt in jedem Problem ist, den richtigen Winkel zu identifizieren.

::grafico{assi=0 uguale=1 xmin=-0.85 xmax=5.65 ymin=-0.82 ymax=4.61 poligoni="0,0 5,0 0,3.75" linee="0.28,0 0.28,0.28 0,0.28" punti="0,0;5,0;0,3.75" etichette="-0.23,-0.38,A;5.19,-0.37,B;-0.2,4.13,C;2.5,-0.39,a;-0.42,1.85,b;2.67,2.25,c" titolo="Die Markierung in $A$ kennzeichnet die Katheten und die gegenüberliegende Seite $BC$"}

:::

## Der Satz des Pythagoras

::::teorema{#pitagora titolo="Ein Zusammenhang zwischen Quadraten"}

Wenn ein Dreieck rechts ist, entspricht das Quadrat der Hypotenuse der Summe der Quadrate der Katheten.

$$
c^2=a^2+b^2.
$$

Das **Quadrat** einer Länge ist die mit sich selbst multiplizierte Länge ($c^2=c\cdot c$) und ist die Fläche des Quadrats, das diese Seite hat. Da $a^2$ und $b^2$ positiv sind, ist $c^2$ größer als $a^2$ und $b^2$; daher ist die Hypotenuse die längste Seite eines rechtwinkligen Dreiecks.

:::dimostrazione

Baue ein Quadrat der Seite $a+b$ und lege eine Kopie des Dreiecks in jede seiner vier Ecken, so dass jede Seite des großen Quadrats in eine Strecke $a$ und eine Strecke $b$ unterteilt ist. In der Mitte ist ein Viereck, und jede Seite ist eine Hypotenuse von $c$ Länge.

Die Winkel eines Dreiecks addieren sich zu $180^\circ$, so dass die beiden akuten Winkel eines rechtwinkligen Dreiecks zusammen $180^\circ-90^\circ=90^\circ$ messen. An jedem Eckpunkt des zentralen Vierecks, an der Seite des großen Quadrats, befindet sich ein gerader Winkel von $180^\circ$, der aus einem akuten Winkel eines Dreiecks, dem anderen akuten Winkel des benachbarten Dreiecks und dem Winkel des Vierecks besteht. Der Winkel des Vierecks misst daher $180^\circ-90^\circ=90^\circ$. Das zentrale Viereck hat vier Seiten, gleich $c$ und vier rechte Winkel, so dass es ein Quadrat der Seite $c$ und seine Fläche ist $c^2$.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=7.62 ymin=-0.66 ymax=7.67 poligoni="0,0 4,0 0,3;4,0 7,0 7,4;7,4 7,7 3,7;3,7 0,7 0,3" linee="4,0 7,4 3,7 0,3 4,0" etichette="2,-0.39,a;5.5,-0.39,b;4.95,2.15,c" titolo="Nach Entfernen der vier Dreiecke bleibt das mittlere Quadrat"}

Die Fläche des zentralen Quadrats ist die Fläche des großen Quadrats, $(a+b)^2$, abzüglich der Fläche der vier farbigen Dreiecke. Jedes Dreieck hat seine Katheten als Basis und Höhe, so dass seine Fläche $\dfrac{ab}{2}$ ist. Das Quadrat eines Binomial erweiternd, $(a+b)^2=a^2+2ab+b^2$, gibt

$$
\begin{aligned}
c^2&=(a+b)^2-4\cdot\dfrac{ab}{2}\\[6pt]
&=a^2+2ab+b^2-2ab\\[6pt]
&=a^2+b^2 .
\end{aligned}
$$

:::

::::

:::esempio{titolo="Die richtige Seite finden"}

Bei Katheten von $6$ cm und $8$ cm ist das Unbekannte die Hypotenuse, so dass die Quadrate hinzugefügt werden und die Quadratwurzel genommen wird:

$$
c=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10\,\mathrm{cm}.
$$

Der Wert $10$ cm ist länger als bei beiden Katheten. Wenn die angegebenen Werte $c=13$ cm und $a=5$ cm sind, ist das Unbekannte eine Kathete. $a^2$ von beiden Seiten (die beiden Teile der Gleichheit) von $c^2=a^2+b^2$ zu subtrahieren, ergibt $b^2=c^2-a^2$:

$$
b=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\,\mathrm{cm}.
$$

Die Zahl unter dem Wurzelzeichen wird **radicand** genannt. In dieser zweiten Berechnung muss der Radikand positiv sein, weil das fehlende Kathete eine positive Länge hat; dies geschieht, weil die Hypotenuse länger ist als die bekannte Kathete.

Die Zahlen unter der Quadratwurzel sind quadratische Längen. Bei beiden bekannten Seiten in Zentimetern liegt der Radikand in Quadratzentimetern ($\mathrm{cm}^2$) und das Ergebnis in Zentimetern. Auf den Quadraten werden Additionen und Subtraktionen durchgeführt, dann wird die positive Quadratwurzel genommen. Die direkte Seitensumme, $6+8=14$ cm, ist die Länge der Strecke entlang der beiden Katheten und ist länger als die Hypotenuse, die $10$ cm misst.

:::

## Die Umkehrung des Satzes

::::teorema{#inverso titolo="Von drei Seitenlängen zum rechten Winkel"}

Der Pythagore-Theorem beginnt aus dem rechten Winkel und kommt zu einem Verhältnis zwischen den Seiten. Das **konverse Theorem** geht umgekehrt: von den Seitenlängen leitet es den rechten Winkel ab.

Wenn drei positive Längen $a,b,c$ ein Dreieck bilden und $c^2=a^2+b^2$, ist das Dreieck rechts mit dem rechten Winkel gegenüber der Seite $c$.

:::dimostrazione

Baue ein zweites Dreieck mit zwei Seiten der Längen $a$ und $b$ auf zwei senkrechte Strahlen, so dass sie einen rechten Winkel bilden. Dieses Dreieck ist recht, so durch die Pythagoraean Theorem seine dritte Seite misst $\sqrt{a^2+b^2}$. Mit der Voraussetzung $a^2+b^2=c^2$ misst die dritte Seite $c$. Die beiden Dreiecke haben dann ihre drei Seiten bzw. gleich. Nach dem Kriterium **SS** (Seitenseite) sind zwei Dreiecke mit drei gleichen Seiten kongruent, d.h. sie können genau übereinander platziert werden, und sie haben die gleichen Winkel. Daher ist auch der Winkel gegenüber $c$ im gegebenen Dreieck recht.

:::

In der Abbildung hat die Konstruktion Katheten $5$ und $12$; die dritte Seite misst $\sqrt{25+144}=\sqrt{169}=13$. Die drei Längen $5$, $12$, $13$ bilden daher ein rechtwinkliges Dreieck.

::grafico{assi=0 uguale=1 xmin=-1.05 xmax=13.03 ymin=-0.82 ymax=6.25 linee="0,0 12,0 0,5 0,0;0,0.37 0.37,0.37 0.37,0" punti="0,0;12,0;0,5" etichette="6,-0.44,12;-0.48,2.49,5;6.02,2.85,13" titolo="Die Konstruktion mit den Katheten $5$ und $12$ passt zum vorgegebenen Zahlentripel"}

::::

:::attenzione{titolo="Das Zahlentripel vor der Entscheidung prüfen"}

Drei Längen bilden ein Dreieck nur, wenn das größte kleiner ist als die Summe der anderen beiden. Diese Bedingung wird als die **Dreiecksungleichung** bezeichnet.

Für $4,5,6$ erfüllt die längste Seite $6<4+5=9$, so dass ein Dreieck existiert. Die Quadrate geben $4^2+5^2=16+25=41$ und $6^2=36$; seit $41\ne36$ ist der Winkel gegenüber $6$ nicht richtig. Für $2,3,5$ haben wir $2+3=5$, also ist die Dreiecksungleichung nicht zufrieden; die drei Punkte wären kollinear und deshalb existiert das Dreieck nicht. Die Existenzprüfung und die Rechts-Winkel-Prüfung beantworten daher zwei verschiedene Fragen.

Wenn drei positive Längen $c^2=a^2+b^2$ erfüllen, wird die Dreiecksungleichung automatisch erfüllt. Tatsächlich

$$
(a+b)^2=a^2+2ab+b^2=c^2+2ab>c^2,
$$

und von zwei positiven Längen ist das grössere mit dem grösseren Quadrat, also $a+b>c$. Um zu entscheiden, ob drei positive Längen ein rechtwinkliges Dreieck bilden, genügt es daher, das Quadrat der größten Länge mit der Summe der Quadrate der beiden anderen zu vergleichen. Die größte wird gewählt, weil die Hypotenuse die längste Seite ist.

:::

:::osservazione{titolo="Pythagoreische Tripel und Maßstabsänderungen"}

Eine **terna pythagorica** besteht aus drei ganz positiven Zahlen, die die Gleichheit des Theorems erfüllen, wie $3,4,5$: tatsächlich $9+16=25$. Von $3,4,5$ erhält man $9,12,15$, indem man jede Seite mit $3$ multipliziert. Jedes Quadrat wird mit $3^2=9$ multipliziert, und zwar $81+144=225=15^2$; die beiden Seiten der Gleichheit bleiben gleich, so dass der rechte Winkel erhalten bleibt. Die Diagonale eines Quadrats der Seite $1$ misst stattdessen $\sqrt{1^2+1^2}=\sqrt2$, was keine Ganzzahl ist. Es ist die Hypotenuse eines rechtwinkligen Dreiecks, aber seine drei Längen $1,1,\sqrt2$ bilden nicht ein Dreifach von Ganzzahlen.

:::

## Quadrate und gleichseitige Dreiecke

::::teorema{#notevoli titolo="Diagonale, Höhe und besondere Winkel"}

In einem Quadrat von Seite $l$ misst die Diagonale $l\sqrt2$. In einem **equilateralen** Dreieck (drei gleiche Seiten und drei $60^\circ$ Winkel) derselben Seitenlänge misst die Höhe $\dfrac{\sqrt3}{2}l$ und die Fläche $\dfrac{\sqrt3}{4}l^2$.

Die **Höhe** eines Dreiecks ist die Strecke, das bei einem Scheitelpunkt beginnt und senkrecht zur gegenüberliegenden Seite trifft. Diese beiden Formeln geben die Diagonale, die Höhe und die Fläche direkt, ohne das Pythagoreen-Theorem jedes Mal zu wiederholen: für $l=4$ cm ist die Diagonale des Quadrats $4\sqrt2$ cm und die Höhe des gleichseitigen Dreiecks $2\sqrt3$ cm.

:::dimostrazione

Die Diagonale $d$ des Quadrats teilt das Quadrat in zwei rechtwinklige Dreiecke, deren Katheten beide Länge $l$ haben. Bei dem Satz des Pythagoras

$$
d^2=l^2+l^2=2l^2,\qquad d=\sqrt{2l^2}=l\sqrt2 .
$$

Im gleichseitigen Dreieck $ABC$ die Höhe $AH$ zeichnen. Ein gleichseitiges Dreieck ist insbesondere Isoskelen, und in einem Isoskelendreieck ist die Höhe zur Basis auch ein **median**(er erreicht den Mittelpunkt der gegenüberliegenden Seite) und ein Winkel**bissektor** (er teilt den Winkel des Scheitelpunkts in zwei gleiche Winkel). $HC=\dfrac l2$ und Dreieck $AHC$ sind also bei $H$, bei Hypotenuse $AC=l$ richtig. Bei dem Satz des Pythagoras

$$
h^2=l^2-\left(\dfrac l2\right)^2=l^2-\dfrac{l^2}{4}=\dfrac{3l^2}{4},\qquad h=\dfrac{\sqrt3}{2}l .
$$

Die Fläche ist Grundzeiten Höhe geteilt durch zwei:

$$
\mathcal A=\dfrac12\cdot l\cdot\dfrac{\sqrt3}{2}l=\dfrac{\sqrt3}{4}l^2 .
$$

:::

::grafico{assi=0 uguale=1 xmin=-0.75 xmax=4.83 ymin=-0.78 ymax=4.75 linee="0,0 4,0 4,4 0,4 0,0;0,0 4,4;0,0.24 0.24,0.24 0.24,0" etichette="2,-0.41,l;-0.37,2,l;2.34,1.7,d" titolo="Die Diagonale $d$ ist die Hypotenuse des Dreiecks mit zwei gleich langen Seiten"}

::grafico{assi=0 uguale=1 xmin=-0.82 xmax=6.79 ymin=-0.85 ymax=6.03 linee="0,0 6,0 3,5.196152 0,0;3,5.196152 3,0;3,0.27 3.27,0.27 3.27,0" punti="0,0;6,0;3,5.196152;3,0" etichette="-0.17,-0.35,B;6.16,-0.35,C;3,5.63,A;3,-0.4,H;1.5,-0.38,l/2;4.5,-0.38,l/2;3.33,2.45,h" titolo="Eine Seite des gleichseitigen Dreiecks ist die Hypotenuse des Dreiecks $AHC$"}

::::

:::esempio{titolo="Die Diagonale oder einen Winkel von dreißig Grad nutzen"}

Wenn die Diagonale eines Quadrats $10$ cm beträgt, wird die Seite aus $l\sqrt2=10$ gewonnen; Multiplizieren von Zähler und Nenner mit $\sqrt2$ entfernt die Wurzel aus dem Nenner:

$$
l=\dfrac{10}{\sqrt2}=\dfrac{10\sqrt2}{2}=5\sqrt2\,\mathrm{cm},\qquad \mathcal A=l^2=25\cdot2=50\,\mathrm{cm}^2 .
$$

Der Wert $100$ cm$^2$ ist das Quadrat der Diagonale, d.h. das Doppelte der Fläche.

Die Höhe des gleichseitigen Dreiecks ist auch ein Winkel-Winkelhalbierende, so dass es den $60^\circ$ Scheitelpunkt-Winkel in zwei $30^\circ$ Winkel teilt. Das rechtwinklige Dreieck $AHC$ hat also Winkel von $90^\circ$, $60^\circ$ und $30^\circ$. Die Seite gegenüber dem $30^\circ$ Winkel ist $HC=\dfrac l2$, die Hälfte der Hypotenuse $AC=l$. Die Kathete $AH$, gegenüber dem Winkel $60^\circ$, ist die Höhe des gleichseitigen Dreiecks und misst $\dfrac{\sqrt3}{2}$ der Hypotenuse.

Diese Beziehungen halten für jedes rechtwinklige Dreieck mit $30^\circ$ Winkel. Ein solches Dreieck hat die gleichen Winkel wie $AHC$, so dass es ähnlich wie $AHC$ durch das **Winkel-Winkel-Ähnlichkeitskriterium** ist: zwei Dreiecke mit zwei gleichen Winkeln haben die gleiche Form und proportionale Seiten. Bei einer Hypotenuse $10$ cm misst die Kathete gegenüber $30^\circ$ $5$ cm und die Kathete gegenüber $60^\circ$ $5\sqrt3$ cm.

:::

## Projektionen auf die Hypotenuse

:::definizione{#proiezioni titolo="Die Endpunkte der Kathete projizieren"}

Die **Projektion** eines Punktes auf einer Geraden ist der **Fuß** des senkrechten, von Punkt zu Gerade geleiteten Punktes, d. h. der Punkt, an dem die Gerade trifft. Die Projektion einer Strecke ist die Strecke, dessen Endpunkte die Projektion seiner beiden Endpunkte sind.

$ABC$ rechts bei $A$, die **Höhe zur Hypotenuse** ist die Strecke $AH$ senkrecht zur Geraden $BC$, und $H$ ist sein Fuß. Der Fuß $H$ liegt im Inneren der Strecke $BC$. Wenn $H$ auf die Verlängerung über $B$ fällt, wäre Dreieck $AHB$ bei $H$ richtig und sein Winkel bei $B$ wäre scharf. Winkel $\widehat{ABC}$, der zusammen mit ihm einen geraden Winkel bildet, wäre dann schräg, und Dreieck $ABC$ hätte einen rechten Winkel und einen schrägen Winkel, mit einer Summe größer als $180^\circ$; das ist unmöglich. Das gleiche gilt für über $C$.

Wenn die Kathete $AB$ auf Gerade $BC$ projiziert wird, liegt Endpunkt $B$ bereits auf der Geraden und bleibt dort, wo sie ist, während $A$ auf $H$ geht. Die Projektion der Kathete $AB$ ist daher $BH$, $p$ lang. In der gleichen Weise ist die Projektion von $AC$ $HC$, der Länge $q$. Schreib $h=AH$ für die Höhe. Beide Projektionen sind positiv und liegen, da $H$ innerhalb $BC$ liegt, $p+q=c$.

::grafico{assi=0 uguale=1 xmin=-1.25 xmax=26.35 ymin=-1.35 ymax=13.84 linee="0,0 25,0 9,12 0,0;9,12 9,0;9,0.6 9.6,0.6 9.6,0" punti="0,0;25,0;9,12;9,0" etichette="-0.39,-0.65,B;25.37,-0.66,C;9,12.84,A;9,-0.72,H;4.5,-0.65,p;17,-0.65,q;9.99,5.64,h" titolo="$BH$ beginnt am selben Endpunkt $B$ wie die Kathete $AB$"}

Die Höhe $AH$ teilt $ABC$ in zwei kleinere Dreiecke, $HBA$ und $HAC$. Zwei Dreiecke sind **ähnlich** (Symbol $\sim$), wenn sie gleiche Winkel haben; dann sind die Seiten gegenüber gleichen Winkeln proportional. Die Korrespondenzen werden aus den Blickwinkeln gelesen:

- das ganze Dreieck hat seinen rechten Winkel bei $A$, die beiden kleineren haben es bei $H$;
- der Winkel bei $B$ wird durch $ABC$ und $HBA$ geteilt;
- der Winkel bei $C$ wird von $ABC$ und $HAC$ geteilt.

Die drei Dreiecke haben daher zwei gleiche Winkel paarweise, und der dritte Winkel ist gleich, weil die Summe immer $180^\circ$ ist. Das gibt den Ähnlichkeiten

$$
ABC\sim HBA\sim HAC,
$$

geschrieben, damit die entsprechenden Eckpunkte die gleiche Position einnehmen: in $ABC\sim HBA$ Eckpunkt $A$ entspricht $H$, $B$ bis $B$ und $C$ bis $A$.

:::

## Der Kathetensatz des Euklid

::::teorema{#euclide-primo titolo="Kathete, Hypotenuse und zugehörige Projektion"}

In einem rechtwinkligen Dreieck ist das Quadrat jede Kathetes das Produkt der Hypotenuse und der Projektion dieses Beins auf sie.

$$
a^2=cp,\qquad b^2=cq.
$$

Zum Beispiel mit Hypotenuse $c=25$ und Projektion $p=9$ misst die Kathete $a$ $\sqrt{25\cdot9}=15$.

:::dimostrazione

In der Ähnlichkeit $ABC\sim HBA$ sind die entsprechenden Seiten im gleichen Verhältnis. Vergleichen Sie die Hypotenusen $BC$ und $AB$, dann die Katheten neben dem Winkel bei $B$, die $AB$ und $BH$ sind. Dies ergibt den Anteil

$$
\dfrac{BC}{AB}=\dfrac{AB}{BH}.
$$

Das Kreuzvermehren, d.h., beide Seiten mit $AB\cdot BH$ multiplizieren, ergibt $AB^2=BC\cdot BH$, das heißt $a^2=cp$. In der gleichen Weise gibt die Ähnlichkeit $ABC\sim HAC$ $\dfrac{BC}{AC}=\dfrac{AC}{HC}$, also $AC^2=BC\cdot HC$, das heißt $b^2=cq$. Jedes Kathete ist mit einer eigenen Projektion gekoppelt: $AB$ mit $BH$, die Endpunkt $B$ und $AC$ mit $HC$, die Endpunkt $C$ teilt.

:::

::::

:::esempio{titolo="Nach einer Projektion auflösen"}

Mit $c=17$ cm und $a=8$ cm teilen Sie das Quadrat von $8$ durch $17$, um die Projektion von $a$ zu finden; die andere Projektion ist der Rest der Hypotenuse:

$$
\begin{aligned}
p&=\dfrac{a^2}{c}=\dfrac{64}{17}\,\mathrm{cm},\\[6pt]
q&=17-\dfrac{64}{17}=\dfrac{289-64}{17}=\dfrac{225}{17}\,\mathrm{cm}.
\end{aligned}
$$

Das Anwenden des Theorems wieder auf die andere Kathete ergibt $b=\sqrt{cq}=\sqrt{17\cdot\dfrac{225}{17}}=\sqrt{225}=15$ cm. Beide Projektionen sind kürzer als $c$, und $8^2+15^2=64+225=289=17^2$ überprüft die Kathetenlängen mit dem Pythagoreen-Theorem.

In der Formel $p=\dfrac{a^2}{c}$ werden Zentimeter durch Zentimeter geteilt. Das Ergebnis ist daher in Zentimetern, wie es für eine Strecke der Hypotenuse sein muss.

:::

:::osservazione{titolo="Katheten und Projektionen vergleichen"}

Die linke Seite von $a^2=cp$ durch die linke Seite von $b^2=cq$ und die rechte Seite durch die rechte Seite, der Faktor $c$ storniert und wir finden

$$
\dfrac{a^2}{b^2}=\dfrac pq .
$$

Die Längen sind positiv, so dass das Verhältnis der Katheten die Quadratwurzel des Verhältnisses der Projektionen ist. Wenn $p:q=4:9$, dann $\dfrac ab=\sqrt{\dfrac49}=\dfrac23$, das heißt, $a:b=2:3$. Die längere Kathete entspricht somit der längeren Projektion.

Das Hinzufügen der beiden Formeln gibt stattdessen eine andere Prüfung:

$$
a^2+b^2=cp+cq=c(p+q)=c\cdot c=c^2,
$$

das ist genau das Pythagoreische Theorem. Diese Summe allein sagt nicht, welche Projektion zu welchem Kathete gehört. Um sie zu treffen, schauen Sie sich die Endpunkte $B$ und $C$ in der Abbildung an.

:::

## Der Höhensatz des Euklid

::::teorema{#euclide-secondo titolo="Höhe und Produkt der Projektionen"}

Das Quadrat der Höhe bis zur Hypotenuse eines rechtwinkligen Dreiecks ist das Produkt der beiden Projektionen.

$$
h^2=pq.
$$

So misst bei Projektionen $p=9$ und $q=16$ die Höhe $\sqrt{9\cdot16}=\sqrt{144}=12$.

:::dimostrazione

In der Ähnlichkeit $HBA\sim HAC$ entspricht der Scheitelpunkt $H$ $H$, $B$ bis $A$ und $A$ bis $C$. So entspricht Seite $BH$ des ersten Dreiecks der Seite $AH$ des zweiten, während Seite $AH$ des ersten dem $HC$ des zweiten entspricht. Die gleiche Reihenfolge ergibt den Anteil

$$
\dfrac{BH}{AH}=\dfrac{AH}{HC}.
$$

In einem Verhältnis entspricht das Produkt der Mittel (die beiden inneren Terme, hier $AH$ und $AH$) dem Produkt der Extreme (die beiden äußeren Terme $BH$ und $HC$). Also $AH^2=BH\cdot HC$, das ist $h^2=pq$. Die Höhe erscheint zweimal, als Mittelbegriff des Verhältnisses, weil sie eine Seite ist, die von den beiden Dreiecken mit einer unterschiedlichen Rolle in jedem geteilt wird; aus diesem Grund wird die Höhe als das **Mittelwertproportional** zwischen den beiden Projektionen bezeichnet.

:::

::::

:::esempio{titolo="Projektionen rekonstruieren und überprüfen"}

Mit $h=6$ cm und $p=4$ cm gibt der zweite Satz $q=\dfrac{h^2}{p}=\dfrac{36}{4}=9$ cm. Die Hypotenuse ist $c=p+q=4+9=13$ cm. Da $p=BH$ liegt Punkt $H$ auf der Hypotenuse $4$ cm ab $B$. Die Namen der Projektionen tauschen die entsprechenden Katheten aus und lassen $h$ und $c$ unverändert.

Wenn nur $c$ bekannt ist, finden sich die möglichen Höhenwerte durch Schreiben $q=c-p$, so dass $h^2=p(c-p)=cp-p^2$. **Füllen Sie das Quadrat**: seit $\left(p-\dfrac c2\right)^2=p^2-cp+\dfrac{c^2}{4}$ haben wir $cp-p^2=\dfrac{c^2}{4}-\left(p-\dfrac c2\right)^2$. Also gilt

$$
h^2=p(c-p)=\left(\dfrac c2\right)^2-\left(p-\dfrac c2\right)^2.
$$

Ein Quadrat ist nie negativ, also $h^2\le\left(\dfrac c2\right)^2$ und $h\le\dfrac c2$. Gleichheit gilt, wenn $p=\dfrac c2$, das heißt, wenn die Projektionen gleich sind; durch das erste Theorem, dann $a^2=cp=cq=b^2$ und die Katheten sind auch gleich. Für $c=10$ cm beträgt das Maximum $h=5$ cm. Die Grafik zeigt $h^2=p(10-p)$ für $p$ zwischen $0$ und $10$, und sein höchster Punkt ist $(5;25)$. Die Werte an den Endpunkten des Graphen würden eine Nullprojektion geben und stellen keine Dreiecke mit zwei positiven Katheten dar; daher sind sie mit einem leeren Kreis markiert.

::grafico{xmin=-0.8 xmax=10.9 ymin=-3.7 ymax=28.3 curve="t,t*(10-t),0,10" nomi="p,y" legenda="y=h^2=p(10-p)" punti="0,0,vuoto;5,25,pieno;10,0,vuoto" segmenti="5,0,5,25" titolo="Bei $c=10$ ist das Quadrat der Höhe für $p=q=5$ maximal"}

:::

::::teorema{#euclide-inverso titolo="Ein Kriterium zum Erkennen eines rechten Winkels"}

Der zweite Satz kann auch umgekehrt werden. In jedem Dreieck $ABC$ ziehen die Höhe $AH$ bis $BC$, auch ohne das Maß des Winkels bei $A$ zu kennen. Wenn $H$ innerhalb $BC$ und $AH^2=BH\cdot HC$ liegt, dann ist das Dreieck bei $A$ genau richtig.

:::dimostrazione

Set $p=BH$, $q=HC$ und $h=AH$. Dreiecke $ABH$ und $AHC$ sind bei $H$, also durch das Pythagoreen-Theorem $AB^2=p^2+h^2$ und $AC^2=q^2+h^2$. Hinzufügen und Verwendung der Voraussetzung $h^2=pq$,

$$
AB^2+AC^2=p^2+q^2+2h^2=p^2+q^2+2pq=(p+q)^2 .
$$

Da $H$ liegt innerhalb $BC$, wir haben $p+q=BC$, also $AB^2+AC^2=BC^2$. Durch die Konverse des Pythagoreen-Theorems ist der Winkel gegenüber $BC$, d.h. der Winkel bei $A$, rechts.

:::

::::

:::esempio{titolo="Von der Höhe und der Hypotenuse ausgehen"}

Wenn $c=20$ cm und $h=8$ cm, ist die Höhe unter der gebundenen $\dfrac c2=10$ cm. Das gerade erhaltene ausgefüllte quadratische Formular gibt

$$
\begin{aligned}
64&=100-(p-10)^2,\\[6pt]
(p-10)^2&=100-64=36,\\[6pt]
p-10&=6\quad\text{oder}\quad p-10=-6 .
\end{aligned}
$$

$p$ ist also entweder $16$ cm oder $4$ cm, und $q$ ist der andere Wert. Prüfen Sie sowohl $4+16=20$ als auch $4\cdot16=64=8^2$. Dann auf der rechten Seite $A$ auf $BC$ bei $H$, in der Entfernung $h$ von $H$ markieren; der Test hat gerade bewiesen, dass der Winkel bei $A$ richtig ist.

Um zu wissen, welche der beiden Strecken $BH$ ist, sind Informationen über die Katheten erforderlich. Wenn zum Beispiel $AB<AC$ die Projektion von $AB$ die kürzere ist, so $p<q$ und $p=4$ cm. Wenn stattdessen $h=11$ cm gegeben würden, würden wir $(p-10)^2=100-121=-21$ erhalten; kein Quadrat ist negativ, also mit diesen Daten existiert das Dreieck nicht.

:::

## Flächeninhalt und Umkehraufgaben

:::osservazione{#problemi titolo="Zwei Möglichkeiten für die Grundseite"}

Die Fläche eines Dreiecks ist Basis mal Höhe durch zwei geteilt, und jede Seite kann als Basis gewählt werden, mit der Höhe zu dieser Seite. In einem rechtwinkligen Dreieck:

- wenn die Basis eine Kathete ist, ist die Höhe die andere Kathete;
- Wenn die Basis die Hypotenuse ist, ist die Höhe $AH$.

Das gleiche Gebiet $\mathcal A$ hat daher zwei Ausdrücke. Die gleiche Einstellung, multipliziert mit $2$ und geteilt durch $c$ gibt die Höhe der Hypotenuse:

$$
\mathcal A=\dfrac{ab}{2}=\dfrac{ch}{2},\qquad h=\dfrac{ab}{c}.
$$

Für Katheten von $9$ cm und $12$ cm beträgt die Hypotenuse $c=\sqrt{81+144}=\sqrt{225}=15$ cm und die Fläche $\dfrac{9\cdot12}{2}=54$ cm$^2$. Die Division des doppelten Bereichs durch $c$ ergibt $h=\dfrac{108}{15}=7{,}2$ cm. Diese Messung ist weniger als die Hälfte der Hypotenuse, $7{,}5$ cm, die die Grenze aus dem zweiten Theorem.

:::

:::esempio{titolo="Vom Flächeninhalt zu einer möglichen Höhe"}

Wenn ein rechtwinkliges Dreieck eine Fläche von $42$ cm$^2$ und eine Hypotenuse von $14$ cm hat, kann die Höhe der Hypotenuse auch ohne Kenntnis der Katheten gefunden werden:

$$
h=\dfrac{2\mathcal A}{c}=\dfrac{2\cdot42}{14}=6\,\mathrm{cm}.
$$

Die Prüfung $6\le\dfrac{14}{2}=7$ bestätigt, dass die Höhe innerhalb ihrer Grenze liegt.

$h\le\dfrac c2$ in der Fläche Formel ergibt $\mathcal A=\dfrac{ch}{2}\le\dfrac{c}{2}\cdot\dfrac c2=\dfrac{c^2}{4}$. Bei Hypotenuse $14$ cm ist die größte Fläche $\dfrac{196}{4}=49$ cm$^2$, erreicht mit gleichen Katheten. Ein zugewiesener Bereich von $50$ cm$^2$ wäre mit dem Hypotenuse von $14$ cm unvereinbar. Die Gleichung $ch=2\mathcal A$ würde noch eine Zahl, $h=\dfrac{100}{14}=\dfrac{50}{7}$ cm, aber dieser Wert übersteigt $7$ cm und entspricht keinem rechtwinkligen Dreieck.

:::

:::esempio{titolo="Eine Höhe im gleichschenkligen Dreieck"}

Ein **isosceles** Dreieck hat zwei gleiche Seiten, die Seitenseite genannt; die dritte Seite ist die Basis. In einem Isoskelendreieck ist die Höhe zur Basis ebenfalls ein Median, so dass sie die Basis in ihrem Mittelpunkt trifft.

Hat ein Isoschenel eine Seitenlänge von $13$ cm und eine Basis von $10$ cm, so teilt die Höhe an der Unterseite ihn in zwei gleiche rechtwinklige Dreiecke. In jeder Hälfte der Basis ist $\dfrac{10}{2}=5$ cm wert und ist ein Kathet, während die Seite von $13$ cm ist die Hypotenuse. Also gilt

$$
h=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\,\mathrm{cm},\qquad \mathcal A=\dfrac{10\cdot12}{2}=60\,\mathrm{cm}^2 .
$$

Der rechte Winkel, der im Pythagoreensatz verwendet wird, ist der mit $H$, dem Fuß der Höhe, und es kommt von der Konstruktion, weil die Höhe senkrecht zur Basis ist.

::grafico{assi=0 uguale=1 xmin=-0.94 xmax=10.91 ymin=-0.9 ymax=13.05 linee="0,0 10,0 5,12 0,0;5,12 5,0;5,0.32 5.32,0.32 5.32,0" punti="0,0;10,0;5,12;5,0" etichette="2.5,-0.44,5;7.5,-0.44,5;1.83,6.26,13;8.24,6.22,13;5.36,5.72,h" titolo="Die Seitenhalbierende zur Grundseite erzeugt zwei kongruente rechtwinklige Dreiecke"}

:::

## Abstände in der Ebene

:::esempio{#distanze titolo="Zwei zueinander senkrechte Verschiebungen"}

Auf einer Pflanze geht man zu $P$ zu $Q$ für $0{,}3$ km östlich, dann von $Q$ zu $R$ für $400$ M Richtung Norden. Auf der Karte sind die östlichen und nördlichen Richtungen senkrecht, so dass es einen rechten Winkel bei $Q$. Es wird $0{,}3$ km in $0{,}3\cdot1000=300$ m umgewandelt, so dass die beiden Maße die gleiche Einheit haben. Die Strecke entlang der beiden Strecken ist $300+400=700$ m lang. Das direkte Strecke $PR$ ist die Hypotenuse des Dreiecks $PQR$:

$$
PR=\sqrt{300^2+400^2}=\sqrt{90\,000+160\,000}=\sqrt{250\,000}=500\,\mathrm{m}.
$$

::grafico{assi=0 uguale=1 xmin=-0.73 xmax=4.02 ymin=-0.77 ymax=4.79 linee="0,0 3,0 3,4;2.76,0 2.76,0.24 3,0.24" segmenti="0,0,3,4" punti="0,0;3,0;3,4" etichette="-0.18,-0.38,P;3.18,-0.38,Q;3.19,4.35,R;1.47,-0.38,300 m;3.56,2,400 m" titolo="Die gestrichelte Strecke zeigt den direkten Abstand"}

Die direkte Strecke ist länger als jedes Segment, aber kürzer als die Strecke bis $Q$. Wenn sich die Richtung der zweiten Verschiebung änderte, würden die beiden Längen allein nicht ausreichen, um das Pythagorean-Theorem anzuwenden, weil es die Informationen über die Richtungen sind, die den rechten Winkel bilden. Die gleiche Berechnung ergibt das **Diagonal eines Rechtecks**: zwei aufeinanderfolgende Seiten eines Rechtecks sind senkrecht, so dass ein Rechteck mit Seiten von $300$ m und $400$ m eine Diagonale von $500$ m hat.

:::

:::esempio{titolo="Koordinatendifferenzen verwenden"}

In der kartesischen Ebene ist ein Punkt mit seinen **koordinierten**$(x,y)$ zu bezeichnen:**scissa**$x$ ist die horizontale Position,**scizza** $y$ die vertikale. Die Punkte $P=(2,-3)$ und $R=(8,5)$ werden durch ein horizontales Strecke von $P$ bis $Q=(8,-3)$ und ein vertikales Strecke von $Q$ bis $R$ verbunden. Die Längen der beiden Strecken sind die Unterschiede der Koordinaten, die in **Betrag**, das heißt, ohne Zeichen ($|-6|=6$) aufgenommen werden:

$$
\left|8-2\right|=6,\qquad \left|5-(-3)\right|=8 .
$$

Die Richtungen der Achsen sind senkrecht, so dass Dreieck $PQR$ bei $Q$ rechts ist und der Abstand

$$
PR=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10 .
$$

Die Unterschiede der Koordinaten werden oft $\Delta x$ und $\Delta y$ (lesen Sie "delta x") geschrieben: hier $\Delta x=8-2=6$ und $\Delta y=5-(-3)=8$. Die Reihenfolge der Punkte ändert die Vorzeichen der Unterschiede und lässt ihre Quadrate unverändert; zum Beispiel $(2-8)^2=(-6)^2=36$.

Wenn eine Koordinateneinheit stimmt, hat eine Strecke Länge Null. In diesem Fall liegen die beiden Punkte auf derselben horizontalen oder vertikalen Geraden und der Abstand ist der Betrag der anderen Differenz.

::grafico{xmin=-0.6 xmax=9 ymin=-4.1 ymax=6.2 punti="2,-3,pieno,P;8,5,pieno,R;8,-3,pieno,Q" segmenti="2,-3,8,-3;8,-3,8,5" linee="2,-3 8,5" titolo="Die Kathetenlängen sind die horizontale und die vertikale Differenz"}

:::
