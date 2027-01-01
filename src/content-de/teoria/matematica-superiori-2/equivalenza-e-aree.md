---
titolo: "Flächengleichheit und Flächenberechnung"
sommario: "Flächengleiche Figuren, Zerlegungen, Flächen von Drei- und Vierecken, regelmäßige Vielecke, Umkehraufgaben und zusammengesetzte Figuren."
---

## Eine Fläche messen

:::definizione{#equivalenza titolo="Flächengleichheit und Kongruenz"}
Der **Flächeninhalt** einer ebenen Figur gibt an, wie groß ihre Fläche ist. Man misst ihn mit der Anzahl der Einheitsquadrate (Quadrate mit der Seitenlänge $1$), die man zum Bedecken der Figur braucht. Der **Umfang** ist die Länge des Randes, bei einem Vieleck also die Summe aller Seitenlängen.

Zwei Zahlen haben **gleiche Fläche**, wenn ihre Gebiete gleich sind. Zwei Figuren sind **kongruent**, wenn sie dieselbe Form und dieselbe Größe haben, d.h. wenn man sie so bewegen kann, dass sie genau über dem anderen liegt. Zwei kongruente Figuren decken dieselbe Fläche ab, so dass sie auch eine gleiche Fläche haben. Zwei Figuren mit gleicher Fläche können dagegen unterschiedliche Umfange haben.

Ein Rechteck der Seiten $2$ und $6$ hat $2\cdot6=12$ Bereich und $2+6+2+6=16$ Umfang. Ein Rechteck der Seiten $3$ und $4$ hat die gleiche Fläche $3\cdot4=12$, aber Umfang $3+4+3+4=14$. Daher bestimmen gleiche Bereiche nicht die gleichen Grenzen.

Die Fläche wird in **Quadrateinheiten** angegeben. Ein Quadratzentimeter ($\mathrm{cm}^2$) ist die Fläche eines Quadrats der Seite $1\,\mathrm{cm}$, ein Quadratmeter ($\mathrm m^2$) ist die Fläche eines Quadrats der Seite $1\,\mathrm m$. Da $1\,\mathrm m=100\,\mathrm{cm}$, das Quadrat der Seite $1\,\mathrm m$ enthält $100$ Reihen von $100$ Quadraten der Seite $1\,\mathrm{cm}$, so
$$
1\,\mathrm m^2=100\cdot100\,\mathrm{cm}^2=10000\,\mathrm{cm}^2.
$$
Um eine Fläche zu konvertieren, multipliziert man sich daher durch das Quadrat des Faktors, der die Längen umwandelt. In gleicher Weise, seit $1\,\mathrm{cm}=10\,\mathrm{mm}$ (Millimeter), folgt es, dass $1\,\mathrm{cm}^2=10\cdot10\,\mathrm{mm}^2=100\,\mathrm{mm}^2$.
:::

:::esempio{titolo="Gleicher Flächeninhalt, unterschiedliche Umrisse"}
Das Diagramm zeigt zwei Rechtecke, die jeweils aus zwölf Quadraten zusammen bestehen. Die erste Seite hat Seiten $6$ und $2$, die zweite Seite hat Seiten $4$ und $3$. Sie sind die gleichen zwölf Quadrate in zwei verschiedenen Weisen angeordnet, so dass beide Bereiche gleich $12$. Die Kanten der kleinen Quadrate, die auf der Grenze liegen, zählen, geben stattdessen $16$ für das erste Rechteck und $14$ für das zweite. Zwei kongruente Rechtecke hätten ebenfalls gleiche Seiten. Diese beiden haben unterschiedliche Seiten, also haben sie einen gleichen Bereich, ohne kongruent zu sein.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=12.8 ymin=-0.7 ymax=3.8 linee="0,0 6,0 6,2 0,2 0,0;8,0 12,0 12,3 8,3 8,0;0,1 6,1;1,0 1,2;2,0 2,2;3,0 3,2;4,0 4,2;5,0 5,2;8,1 12,1;8,2 12,2;9,0 9,3;10,0 10,3;11,0 11,3" etichette="3,-0.34,6;-0.25,1.1,2;10,-0.34,4;7.73,1.59,3" titolo="Zwölf Einheitsquadrate in zwei Rechtecken angeordnet"}
:::

:::attenzione{titolo="Gleicher Umfang, unterschiedliche Flächeninhalte"}
Zwei Figuren mit dem gleichen Umfang können auch verschiedene Flächeninhalte haben. Die Rechtecke $4\times8$ und $5\times7$ (die Notation $4\times8$ bedeutet ein Rechteck mit Seiten $4$ und $8$) haben beide einen Umfang von $2(4+8)=2(5+7)=24$, aber ihre Bereiche sind $32$ und $35$.

Unter den Rechtecken, in denen die Summe $s$ von zwei benachbarten Seiten gleich ist (diese Summe ist das **-Semiperimeter**, das heißt die Hälfte des Umfangs), hat das Quadrat der Seite $\dfrac s2$ die größte Fläche. Für ein Rechteck mit Seiten $a$ und $b$ und $a+b=s$ ist der Unterschied zwischen den beiden Bereichen
$$
\left(\frac s2\right)^2-ab=\frac{(a+b)^2}{4}-ab=\frac{a^2+2ab+b^2-4ab}{4}=\frac{(a-b)^2}{4}.
$$
Das Quadrat einer Zahl ist nie negativ, so dass der Unterschied größer oder gleich Null ist. Es entspricht nur Null, wenn $a=b$, das heißt, wenn das Rechteck ein Quadrat ist.
:::

## Zerlegen und neu zusammensetzen

:::teorema{#scomposizioni titolo="Additivität des Flächeninhalts"}
Zwei Teile einer Figur haben **Discoint-Innenräume**, wenn sie sich nicht überlappen, das heißt, wenn sie sich höchstens einige Teile der Grenze teilen. Wenn eine Figur in Teile mit geteilten Innenräumen unterteilt ist, ist ihr Bereich die Summe der Bereiche dieser Teile. Wird eine Innenfigur aus einer Figur entfernt, ist der Bereich der restlichen Region der ursprüngliche Bereich minus der entfernte Bereich.

Ein Rechteck $8\times5$ mit einem rechteckigen Loch $3\times2$ hat einen Bereich $8\cdot5-3\cdot2=40-6=34$. Sein Umfang erfordert eine separate Berechnung, da die Grenze auch den Rand des Lochs einschließt.

Bewegende kongruente Stücke ohne Überlappung erhalten die Gesamtfläche, weil jedes Stück seinen eigenen Bereich behält. Diese Eigenschaft rechtfertigt das Umordnen eines Parallelogramms in ein Rechteck, und viele Flächenformeln für Planfiguren folgen daraus.
:::

:::esempio{titolo="Eine L-Form mit zwei Zerlegungen"}
Die L-Form im Diagramm liegt im vollen $10\times7$ Rechteck. Im Vergleich zu diesem Rechteck fehlt das Rechteck mit Seiten $4$ und $3$ in der oberen rechten Ecke, so dass der Bereich $10\cdot7-4\cdot3=70-12=58$ ist.

Der gleiche Bereich kann auch ohne Subtrahieren gefunden werden. Der im Diagramm markierte vertikale Schnitt teilt die Figur in ein $6\times7$ Rechteck und ein $4\times4$ Rechteck. Die beiden Stücke haben ein disjunkt Innenausstattung, so dass die Fläche $6\cdot7+4\cdot4=42+16=58$. Der Schnitt liegt innerhalb der Region, so dass er nicht zur äußeren Grenze gehört.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=10.9 ymin=-0.8 ymax=7.9 poligoni="0,0 10,0 10,4 6,4 6,7 0,7" linee="0,0 10,0 10,4 6,4 6,7 0,7 0,0" segmenti="6,0,6,4;6,7,10,7;10,4,10,7" etichette="5,-0.35,10;-0.28,3.5,7;8,7.35,4;10.26,5.5,3" titolo="Man kann beide Teile addieren oder das fehlende Rechteck abziehen"}
:::

:::osservazione{titolo="Loch und Ausschnitt verringern die Fläche um denselben Betrag"}
Aus einem Rechteck $8\times5$ wird ein Rechteck $3\times2$ entfernt. Der verbleibende Bereich ist $40-6=34$, wenn das entfernte Stück ein Loch ganz innen ist und wenn es ein Ausschnitt an einer Ecke ist. Die äußere Grenze des ursprünglichen Rechtecks misst $2(8+5)=26$, und die beiden Gehäuse geben verschiedene Umfange.

- Mit dem Innenloch wird die Kante des Lochs, der Länge $2(3+2)=10$, an die äußere Grenze hinzugefügt. Das Gesamtergebnis beträgt $26+10=36$.
- Mit dem Eckausschnitt verschwinden zwei äußere Stücke der Längen $3$ und $2$ von der Grenze, und die beiden Innenseiten der Ausschnitte erscheinen, auch von den Längen $3$ und $2$. Die neue Grenze ist daher noch immer das Maß $26$.
:::

:::esempio{titolo="Wie man überlappende Teilflächen berücksichtigt"}
Zwei Rechtecke, eines mit Seiten $7$ und $3$ und eines mit Seiten $4$ und $5$, überlappen sich. Der gemeinsame Teil, der **-Intersektion** genannt wird, ist das $2\times3$ Rechteck, das im Diagramm mit dem Bereich $6$ hervorgehoben wird. Die Summe der Flächen $7\cdot3+4\cdot5=21+20$ zählt die sechs Quadrate der Kreuzung zweimal. Die Subtraktion einer Kopie gibt den Bereich an, der mindestens mit einem der beiden Rechtecke abgedeckt ist:
$$
21+20-6=35.
$$
Um nur den Teil zu zählen, der genau mit einem der beiden Rechtecke bedeckt ist, wird der Schnittpunkt stattdessen zweimal subtrahiert, was $41-2\cdot6=29$ ergibt.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=9.8 ymin=-0.7 ymax=5.8 linee="0,0 7,0 7,3 0,3 0,0;5,0 9,0 9,5 5,5 5,0" poligoni="5,0 7,0 7,3 5,3" etichette="3.5,-0.33,7;-0.26,1.5,3;7,5.33,4;9.28,2.5,5;6,1.5,6" titolo="Der markierte Bereich gehört zu beiden Rechtecken"}
:::

:::osservazione{titolo="Eine gemeinsame Kante entfällt am Außenrand"}
Zwei Rechtecke sind **verbunden** entlang einer Strecke der Länge $s$, wenn sie dieses Stück Grenze und keinen inneren Punkt teilen. Die Fläche der kombinierten Zahl ist die Summe der beiden Bereiche. Das Verbindungssegment wurde sowohl im Umfang $P_1$ des ersten Rechtecks als auch im Umfang $P_2$ des zweiten gezählt. In der kombinierten Figur liegt dieses Segment, abgesehen von seinen Endpunkten, innerhalb, also nicht mehr zur Grenze. Der neue Umfang ist daher
$$
P=P_1+P_2-2s.
$$
Zum Beispiel haben ein $6\times2$ Rechteck und ein $4\times3$ Rechteck, die entlang eines Stücks der Länge $2$ verbunden sind, die Umfänge $16$ und $14$. Die kombinierte Figur hat einen Umfang von $16+14-2\cdot2=26$ und eine Fläche von $12+12=24$.
:::

## Rechtecke und Parallelogramme

:::teorema{#parallelogramma titolo="Grundseite mal Höhe"}
Ein **parallelogramm** ist ein Viereck mit parallelen gegenüberliegenden Seiten. Eine Seite wird als **Basis** gewählt. Die **Höhe** für diese Basis ist der Abstand zwischen der Geraden der Basis und der Geraden der gegenüberliegenden Seite, gemessen an einer senkrechten Linie, d. h. an einer Gerade, die gerade Winkel mit der Basis bildet.

Ein Grund Rechteck $b$ und Höhe $h$ hat $A=bh$. Zum Beispiel besteht ein Rechteck mit Basis $4$ und Höhe $2$ aus $2$ Reihen von $4$ Quadraten, so dass seine Fläche $4\cdot2=8$ ist. Ein Parallelogramm mit derselben Basis und Höhe ist dem Rechteck gleichwertig, so dass seine Fläche mit der gleichen Formel $A=bh$ berechnet wird.

Der Grund ist, dass ein Dreieck von einer Seite des Parallelogramms aus geschnitten und auf die andere Seite verschoben werden kann, um ein Rechteck zu bilden. Im Diagramm ist die Höhe das vertikale Segment, das von $D$ auf die Basis $AB$ herabgeht.

Ein Parallelogramm mit Basis $7$, schräge Seite $5$ und Höhe $4$ hat $7\cdot4=28$. Die **flanierte Seite** ist die geneigte Seite, die nicht senkrecht zur Basis ist. Aus diesem Grund ist das Produkt $7\cdot5=35$ nicht die richtige Region.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 8,3 2,3" linee="2,0 2,3" punti="0,0,pieno,A;6,0,pieno,B;8,3,pieno,C;2,3,pieno,D" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="Die Höhe steht senkrecht auf der Grundseite des Parallelogramms"}
:::

:::dimostrazione{titolo="Das Teildreieck des Parallelogramms verschieben"}
Das Parallelogramm im Diagramm hat Basis $6$ und Höhe $3$. Der vertikale Schnitt von $D$ auf den Sockel trennt links ein rechtwinkliges Dreieck mit Basis $2$ und Höhe $3$. Dieses Dreieck wird nach rechts bewegt, ohne es zu drehen, um einen Abstand gleich der Basis. Seine Kanten passen dann den leeren Raum rechts von Seite $BC$. Die rekonstruierte Figur ist ein Rechteck mit Basis $6$ und Höhe $3$, wie das Parallelogramm, und das Diagramm rechts zeigt das bewegte Stück. Das verschobene Dreieck hält seine Fläche, so dass die beiden Figuren gleichen Bereich haben.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=18 ymin=-0.65 ymax=3.7 linee="0,0 6,0 8,3 2,3 0,0;2,0 2,3;11,0 17,0 17,3 11,3 11,0;15,0 17,3" poligoni="0,0 2,0 2,3;15,0 17,0 17,3" etichette="4,-0.34,6;14,-0.34,6;17.38,1.48,3" titolo="Das linke Dreieck füllt die Lücke rechts ohne Überlappung"}

Die **Projektion** von $D$ auf die Basis ist der Punkt, an dem die senkrechte von $D$ gezogene Linie der Basis entspricht. Wenn die Projektion von $D$ über die Basis fällt, d.h. außerhalb der Strecke $AB$, kann der gleiche einzelne Schnitt ein Rechteck nicht bilden. Die Figur ist dann in einem Rechteck der Basis $b+u$ eingeschlossen, wo $u$ die horizontale Verschiebung der Oberseite in Bezug auf die Basis ist. Im Inneren des Rechtecks und außerhalb des Parallelogramms befinden sich zwei kongruente rechtwinklige Dreiecke, jeweils mit **Katheten** (die beiden Seiten, die den rechten Winkel bilden) $u$ und $h$ und Fläche $\dfrac{uh}{2}$. Entfernen Sie sie Blätter
$$
(b+u)h-2\cdot\frac{uh}{2}=bh+uh-uh=bh.
$$
:::

## Dreiecke

:::teorema{#triangolo titolo="Die Hälfte des Parallelogramms"}
In einem Dreieck wird eine Seite als Basis gewählt. Die **korrespondierende Höhe** ist das senkrechte Strecke vom gegenüberliegenden Scheitel zur Geraden der Basis, und ihr **Fuß** ist der Punkt, an dem sie diese Linie trifft. Ein Grunddreieck $b$ und seine Höhe $h$ hat $A=\dfrac{bh}{2}$. Der Grund dafür ist, dass zwei kongruente Kopien des Dreiecks ein Parallelogramm mit der gleichen Basis und der gleichen Höhe, der Fläche $bh$, bilden und jede Kopie die Hälfte davon füllt.

Dreiecke mit der gleichen Basis und kongruente Höhen haben gleiche Flächen. Dies gilt auch, wenn die Eckpunkte gegenüber der Basis an verschiedenen Positionen auf einer Geraden parallel zur Basis liegen, weil alle Punkte dieser Linie im gleichen Abstand zur Basis liegen. Für Basis $10$ und Höhe $3$ ist die Fläche immer $\dfrac{10\cdot3}{2}=15$.

Ein Dreieck ist **ottuswinkel**, wenn es einen Winkel von mehr als $90^\circ$ hat. In einem schiefen Dreieck kann der Fuß einer Höhe auf der **Verlängerung** einer Seite liegen, das heißt auf der Geraden der Seite, aber außerhalb der Strecke. Die Formel verwendet noch als Höhe den senkrechten Abstand vom Scheitel zur Geraden der Basis.

Im Diagramm misst die Basis $AB$ $6$ und die Höhe $CH$ $4$, so dass die Fläche $\dfrac{6\cdot4}{2}=12$ ist.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 2,4" linee="2,0 2,4" punti="0,0,pieno,A;6,0,pieno,B;2,4,pieno,C;2,0,pieno,H" xmin=-1 xmax=7 ymin=-1 ymax=5 titolo="Grundseite $6$ und Höhe $4$ ergeben die Fläche $12$"}
:::

:::esempio{titolo="Außen liegende Höhe im stumpfwinkligen Dreieck"}

Dreieck $ABC$ hat Basis $AB=6\,\mathrm{cm}$ und einen abgeschrägten Winkel bei $A$. Der Fuß $H$ der Höhe von $C$ liegt auf der Verlängerung von $AB$ über $A$ hinaus, mit $HA=2\,\mathrm{cm}$ und $CH=3\,\mathrm{cm}$. Dreieck $HBC$ hat Basis $HB=2+6=8\,\mathrm{cm}$, und das kleinere Dreieck $HAC$ hat Basis $2\,\mathrm{cm}$. Beide haben eine Höhe von $3\,\mathrm{cm}$. Dreieck $ABC$ wird durch Entfernen $HAC$ von $HBC$ erhalten, so dass sein Bereich ist der Unterschied ihrer Bereiche.

$$
\begin{aligned}
\mathcal A_{ABC}&=\frac{8\cdot3}{2}-\frac{2\cdot3}{2} \\[5pt]
&=12-3 \\[5pt]
&=\frac{6\cdot3}{2}=9\,\mathrm{cm}^2
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 -2,3" linee="-2,3 -2,0 0,0;-2,0.3 -1.7,0.3 -1.7,0" punti="0,0,pieno,A;6,0,pieno,B;-2,3,pieno,C;-2,0" etichette="-1,-0.27,2;3,-0.27,6;-2.35,1.35,3;-2.15,-0.37,H" xmin=-3 xmax=7 ymin=-1 ymax=4 titolo="Die Höhe $CH$ trifft die Verlängerung der Grundseite"}
:::

:::dimostrazione{titolo="Das Dreieck durch Drehung verdoppeln"}
Nehmen Sie eine zweite Kopie des Dreiecks $ABC$ und drehen Sie es um $180^\circ$, das heißt, um eine halbe Drehung, um den Mittelpunkt von $BC$. Der Mittelpunkt liegt auf halbem Weg zwischen $B$ und $C$, so dass die Rotation dauert $B$ bis $C$ und $C$ bis $B$. Scheitelpunkt $A$ geht auf einen Punkt $D$ auf der anderen Seite von $BC$. Eine Drehung einer halben Drehung verwandelt jede Gerade in eine parallele Gerade. Strecke $AB$ wird Strecke $DC$, also $AB$ und $CD$ parallel. $AC$ wird auf dieselbe Weise $DB$, also $AC$ und $BD$ parallel. Die Verbindung der beiden Kopien ist daher ein Parallelogramm mit Basis $AB$ und der gleichen Höhe wie das Dreieck. Die beiden Kopien sind kongruent, so dass jede die Hälfte des Bereichs des Parallelogramms, das heißt, $\dfrac{bh}{2}$.
:::

:::osservazione
Der **Mittepunkt** $M$ von $AB$ ist der Punkt, der $AB$ in zwei gleiche Teile teilt. Dreiecke $AMC$ und $MBC$ haben gleich Basen, $AM=MB$ und teilen sich die Höhe, das heißt, die Entfernung von $C$ zur Geraden $AB$. Ihre Flächen sind also auch bei unterschiedlichen Seiten $AC$ und $BC$ gleich.

Wenn ein Punkt $M$ die Basis in zwei Teile teilt, sind die Flächen der beiden Dreiecke im gleichen Verhältnis wie die beiden Teile, weil die Höhe für beide gleich ist. Wenn zum Beispiel $AM=1$, $MB=2$ und die Fläche von $ABC$ $30$ ist, hat Dreieck $AMC$ die Fläche $30\cdot\dfrac{1}{3}=10$ und Dreieck $MBC$ die Fläche $30\cdot\dfrac{2}{3}=20$.
:::

:::esempio{titolo="Eine außen liegende Höhe aus einer schrägen Seite bestimmen"}
Der Fuß $H$ der Höhe von $C$ liegt auf der Verlängerung von $AB$ über $B$ hinaus. Triangle $BHC$ ist dann bei $H$ rechts-Winkel mit Hypotenuse $BC$. Sia $AB=10$, $BH=4$ und $BC=5$. Das **Pythagoreen-Theorem** besagt, dass in einem rechtwinkligen Dreieck das Quadrat der Hypotenuse die Summe der Quadrate der Katheten entspricht, so
$$
CH=\sqrt{BC^2-BH^2}=\sqrt{5^2-4^2}=\sqrt{25-16}=\sqrt9=3.
$$
Die Fläche von $ABC$ beträgt daher $\dfrac{10\cdot3}{2}=15$. Strecke $BH$ liegt auf der Geraden der Basis und wird nur verwendet, um die senkrechte Länge $CH$ zu finden. Subtraktion gibt den gleichen Wert an. Triangle $AHC$ hat Basis $10+4=14$ und Fläche $\dfrac{14\cdot3}{2}=21$, Dreieck $BHC$ hat Fläche $\dfrac{4\cdot3}{2}=6$ und $21-6=15$.
:::

:::esempio{titolo="Eine andere Grundseite erfordert eine andere Höhe"}
Wenn $AB=12$ und die Höhe von $C$ $5$ ist, hat das Dreieck eine Fläche $\dfrac{12\cdot5}{2}=30$. Seite $AC=10$ kann auch als Basis verwendet werden. Die Höhe entspricht $AC$ der Entfernung von $B$ zur Geraden $AC$. Die Fläche ist noch $30$, so dass aus $\dfrac{10\cdot h}{2}=30$ folgt, dass
$$
h=\frac{2\cdot30}{10}=6.
$$
Das Produkt der Basis und der Höhe ist in beiden Fällen $60$, also, wenn die Basis kürzer wird, wird die entsprechende Höhe länger. Jede Höhe ist mit der Geraden verbunden, die ihre eigene Seite enthält, weil sie senkrecht zu dieser Linie ist und vom gegenüberliegenden Scheitel beginnt.
:::

## Trapeze

:::teorema{#trapezio titolo="Summe der Grundseiten"}
Ein **Trapez** ist ein Viereck mit zwei parallelen Seiten, genannt **Base**. Die längere Basis ist $B$ und die kürzere Basis $b$ geschrieben. Die Höhe $h$ ist der Abstand zwischen den Geraden der beiden Basen. Der Flächeninhalt des Trapezes ist
$$
A=\frac{(B+b)h}{2}.
$$
Eine **diagonale** ist eine Strecke, das zwei nicht aufeinander folgende Eckpunkte verbindet. Das Zeichnen einer Diagonale gibt zwei Dreiecke mit disjunkt Innenausstattung, eines mit Basis $B$ und eines mit Basis $b$. Beide haben die Höhe $h$, weil der Scheitel gegenüber jeder Basis auf der Geraden der anderen Basis liegt. Die Hinzufügung ihrer Bereiche beweist die Formel:
$$
\frac{Bh}{2}+\frac{bh}{2}=\frac{(B+b)h}{2}.
$$
Die Formel entspricht der Multiplikation der mittleren Länge der Basen, $\dfrac{B+b}{2}$, mit der Höhe.

Für Basen $9$ und $5$ und Höhe $4$ ist die Fläche $\dfrac{(9+5)\cdot4}{2}=\dfrac{56}{2}=28$, wie im Diagramm. Die Multiplikation der Formel durch $2$ und die Division durch $B+b$ ergibt die **inverse Formel** für die Höhe
$$
h=\frac{2A}{B+b}.
$$
Die Basen sind positive Längen, also $B+b$ ist nicht Null und die Teilung ist definiert.

::grafico{assi=0 uguale=1 poligoni="0,0 9,0 7,4 2,4" linee="2,0 2,4" xmin=-1 xmax=10 ymin=-1 ymax=5 titolo="Ein Trapez mit den Grundseiten $9$ und $5$ und der Höhe $4$ hat die Fläche $28$"}
:::

:::esempio{titolo="Eine Grundseite bestimmen und ihre Rolle prüfen"}
Ein Trapez hat eine Fläche von $52\,\mathrm{cm}^2$, Höhe $4\,\mathrm{cm}$ und Unterseite $10\,\mathrm{cm}$. Die Multiplikation der Flächenformel durch $2$ und die Division durch $h$ ergibt die Summe der Basen:
$$
B+b=\frac{2A}{h}=\frac{2\cdot52}{4}=26\,\mathrm{cm}.
$$
Die andere Basis ist daher $26-10=16\,\mathrm{cm}$. $\dfrac{(16+10)\cdot4}{2}=52$ ist die gegebene Fläche, und $16>10$ bestätigt, dass $10\,\mathrm{cm}$ die kürzere Basis ist. Wenn die Berechnung eine positive Länge kleiner als $10$ ergibt, wären die Daten **inkonsistent**, das heißt, sie könnten nicht alle gleichzeitig wahr sein. In diesem Fall wäre die bekannte Basis die längere, im Widerspruch zu der gegebenen "kürzeren Basis", auch wenn das Produkt mit der Höhe gab die Fläche zurück.
:::

## Rauten und Diagonalen

:::teorema{#rombo titolo="Senkrechte Diagonalen"}
Ein **Rumbo** ist ein Viereck mit den gleichen vier Seiten. Die Diagonalen eines Rhombus sind senkrecht und bisektionieren sich gegenseitig, d.h. sie treffen sich im rechten Winkel an ihrem gemeinsamen Mittelpunkt. Wenn die Diagonalen $D$ und $d$ messen, ihre Hälften, genannt **semi-diagonal**, messen $\dfrac D2$ und $\dfrac d2$. Die Diagonalen teilen den Rhombus in vier rechtwinklige Dreiecke mit Katheten $\dfrac D2$ und $\dfrac d2$, so dass die Summe der Bereiche ist
$$
A=4\cdot\frac12\cdot\frac D2\cdot\frac d2=\frac{4Dd}{8}=\frac{Dd}{2}.
$$
Die Steinbuttfläche ist daher das **Halbprodukt** der Diagonalen, d. h. die Hälfte ihres Produktes. Bei Diagonalen $12$ und $16$ messen die Halbdiagonale $6$ und $8$ und die Fläche $\dfrac{12\cdot16}{2}=96$. Das Steinbutt ist auch ein Parallelogramm, so bleibt die Formel $A=bh$ gültig, wenn sie eine Seite und ihre Höhe bekannt sind.

Die Formel, die das halbe Produkt der Diagonalen verwendet, hält für viereckige mit senkrechten Diagonalen und gilt nicht automatisch für jedes Viereck. Das Quadrat ist ein Steinbutt mit den gleichen Diagonalen, so dass ein Quadrat von $d$ diagonal hat Fläche $\dfrac{d\cdot d}{2}=\dfrac{d^2}{2}$. Für $d=8$ ist die Fläche $\dfrac{64}{2}=32$.

::grafico{assi=0 uguale=1 poligoni="-8,0 0,6 8,0 0,-6" linee="-8,0 8,0;0,-6 0,6" xmin=-9 xmax=9 ymin=-7 ymax=7 titolo="Die Diagonalen $16$ und $12$ zerlegen die Raute in vier rechtwinklige Dreiecke"}
:::

:::dimostrazione{titolo="Warum die Rechtwinkligkeit genügt"}
Ein Viereck ist **konvex**, wenn jedes Segment, das zwei Punkte verbindet, innerhalb der Abbildung bleibt. In einem konvexen Viereck treffen sich die beiden Diagonalen an einem Innenpunkt. $ABCD$ sei ein konvexes Viereck mit senkrechten Diagonalen $AC$ und $BD$, die sich an Punkt $O$ treffen. Diagonal $AC$ ist die gemeinsame Basis der Dreiecke $ABC$ und $ACD$. Diagonal $BD$ ist senkrecht zu $AC$, so dass die Höhen der beiden Dreiecke entsprechend $AC$ Strecken $BO$ und $DO$ sind, mit ihrem Fuß an der gleichen Stelle $O$. Die beiden Bereiche hinzufügen
$$
\frac{AC\cdot BO}{2}+\frac{AC\cdot DO}{2}=\frac{AC\,(BO+DO)}{2}=\frac{AC\cdot BD}{2},
$$
weil $BO+DO=BD$. Das Argument verwendet nur die Rechtsperpendiktion, so dass Punkt $O$ die Diagonalen nicht aufwiegen muss. Im Diagramm $AC=6$ und $BD=4$ ist die Fläche $\dfrac{6\cdot4}{2}=12$, obwohl $O$ nicht der Mittelpunkt einer Diagonale ist.

::grafico{assi=0 uguale=1 xmin=-4.8 xmax=2.8 ymin=-1.7 ymax=3.8 poligoni="-4,0 0,3 2,0 0,-1" linee="-4,0 0,3 2,0 0,-1 -4,0;0,0.22 0.22,0.22 0.22,0" segmenti="-4,0,2,0;0,-1,0,3" etichette="-4.28,0.28,A;0,3.27,B;2.29,0.27,C;0,-1.3,D;0.34,-0.34,O" titolo="Die Diagonalen liefern die Fläche auch dann, wenn O kein Mittelpunkt ist"}
:::

:::attenzione{titolo="Zwei gleich lange Diagonalen können sich schräg schneiden"}
Ein Rechteck $4\times2$ hat zwei kongruente Diagonalen, beide $\sqrt{4^2+2^2}=\sqrt{20}$ lang für das Theorem von Pythagoras. Die Hälfte ihres Produkts ist $\dfrac{\sqrt{20}\cdot\sqrt{20}}{2}=\dfrac{20}{2}=10$, die Fläche ist $4\cdot2=8$. Die Diagonalen dieses Rechtecks sind nicht senkrecht, so dass die Halbproduktformel nicht gilt. Gleiche Diagonallängen allein geben nicht die im vorherigen Nachweis verwendeten Höhen an.
:::

## Regelmäßige Vielecke

:::teorema{#regolari titolo="Umfang und Inkreisradius"}
Ein **Normales Polygon** hat alle gleichen Seiten und alle gleichen Winkel, wie das gleichseitige Dreieck, das Quadrat und das reguläre Exagon. Sein **Zentrum** ist der Punkt im gleichen Abstand von allen Eckpunkten und von allen Seiten. Das **apothem** $a$ ist der Abstand vom Zentrum zur Seite, d.h. die Länge des senkrechten Segments vom Zentrum zum Mittelpunkt der Seite.

Die Verbindung des Zentrums zu den Eckpunkten teilt das Polygon in Dreiecke, deren Basen die Seiten sind und deren Höhen alle gleich dem Apothem $a$ sind. Addieren der Flächeninhalte und Schreiben $P$ für den Umfang gibt
$$
A=\frac{Pa}{2}.
$$
Ein regulärer Sechseck der Seite $6$ hat den Umfang $6\cdot6=36$ und die apothema $3\sqrt3$, d.h. die Höhe eines gleichseitigen Dreiecks der Seite $6$. Bei dem Pythagoreen-Theorem ist diese Höhe $\sqrt{6^2-3^2}=\sqrt{27}=3\sqrt3$. Seine Fläche ist $\dfrac{36\cdot3\sqrt3}{2}=54\sqrt3$. In einem Quadrat der Seitenlänge $l$ ist das Apothem $\dfrac l2$ und der Umfang $4l$, so dass die Formel gibt $\dfrac{4l}{2}\cdot\dfrac l2=l^2$.

Ein Polygon ist **umschrieben** in einem Umfang, wenn alle seine Seiten **tangenti** im Umfang sind, d.h. sie berühren ihn an einem Punkt. Der Umfang heißt also: **geschrieben** Im Polygon. Der gleiche Ausdruck $A=\dfrac{Pa}{2}$ gilt für ein konvexes Polygon, das um einen Kreis herum umschrieben ist, wobei $a$ dem Radius entspricht, da der Abstand vom Zentrum zu jeder Seite der Radius des eingeschriebenen Kreises ist.
:::

:::esempio{titolo="Inkreisradius mithilfe einer Konstruktion bestimmen"}

Die Verbindung des Zentrums $O$ zu den Eckpunkten eines regulären Sechsecks der Seitenlänge $4$ ergibt sechs Dreiecke. Jede hat zwei gleiche Seiten, von der Mitte bis zu zwei Eckpunkte, und der Winkel zwischen ihnen misst $\dfrac{360^\circ}{6}=60^\circ$. Die anderen beiden Winkel sind gleich, weil sie gegenüber den beiden gleichen Seiten stehen und zusammen $180^\circ-60^\circ=120^\circ$ messen. Jedes misst daher $60^\circ$, also sind die sechs Dreiecke gleichseitig. Das Apothem ist die Höhe eines dieser Dreiecke. In der Höhenhöhe $O$, $A$, $B$, teilt der Fuß $H$ der Höhe $AB$ in der Mitte. Im rechtwinkligen Dreieck $OHA$ hat Kathete $AH$ Länge $2$ und Hypotenuse $OA$ Länge $4$.

$$
\begin{aligned}
a&=\sqrt{4^2-2^2}=\sqrt{12}=2\sqrt3 \\[5pt]
\mathcal A&=\frac{(6\cdot4)\,2\sqrt3}{2}=\frac{48\sqrt3}{2}=24\sqrt3
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="4,0 2,3.464102 -2,3.464102 -4,0 -2,-3.464102 2,-3.464102" linee="-4,0 4,0;2,3.464102 -2,-3.464102;-2,3.464102 2,-3.464102;0,0 3,1.732051" punti="0,0;4,0,pieno,A;2,3.464102,pieno,B;3,1.732051,pieno,H" etichette="-0.55,0.3,O" xmin=-5 xmax=5 ymin=-4.3 ymax=4.3 titolo="Der Inkreisradius $OH$ ist die Höhe des gleichseitigen Dreiecks $OAB$"}
:::

:::dimostrazione{titolo="Wann eine einzige Höhe für die ganze Fläche genügt"}
Die Grundlinien der Dreiecke mit dem Knoten in der Mitte sind die Seiten des Polygons, der Längen $l_1,l_2,\dots,l_n$, wobei $n$ die Anzahl der Seiten ist. Wenn die Höhe in jedem Dreieck die gleiche $a$ ist, ist die Summe der Flächen
$$
\frac{l_1a}{2}+\frac{l_2a}{2}+\dots+\frac{l_na}{2}=\frac{a\,(l_1+l_2+\dots+l_n)}{2}=\frac{aP}{2},
$$
weil die Summe der Seiten ist der Umfang $P$. In einem regulären Polygon haben alle Seiten das gleiche Apothem, so dass Regularität genügt. Tangenz zu einem gemeinsamen Kreis gibt auch eine gemeinsame Höhe, gleich dem Radius, auch für ungleiche Seiten. In einem allgemeinen Konvexpolygon können sich dagegen die Entfernungen von einem Innenpunkt zu den verschiedenen Seiten unterscheiden. In diesem Fall hat jedes Dreieck seine eigene Höhe, und die Bereiche der Dreiecke werden separat berechnet und dann hinzugefügt.
:::

## Umkehraufgaben und zusammengesetzte Figuren

:::osservazione{#problemi titolo="Unbekannte und Einheiten"}
In einem **gegenseitigen Problem** wird der Bereich angegeben und eine der Maße, aus denen er berechnet wird, wird angestrebt. Die Flächenformel wird dann für die fehlende Maß gelöst. Von $A=\dfrac{bh}{2}$, multipliziert beide **Side** der Gleichung (die Ausdrücke links und rechts des gleichen Vorzeichens) mit $2$ ergibt $2A=bh$. Durch die Teilung durch $b$ erhalten Sie $h=\dfrac{2A}{b}$. Wenn $A=42\,\mathrm{cm}^2$ und $b=12\,\mathrm{cm}$, dann $h=\dfrac{2\cdot42}{12}=\dfrac{84}{12}=7\,\mathrm{cm}$.

Wenn zwei Längen von demselben Unbekannten abhängen, kann der Bereich zu einer **quadratischen Gleichung** führen, d.h. einer Gleichung, in der das Unbekannte quadratisch erscheint. Für ein Rechteck mit Seiten $x$ und $x+3$ und Bereich $40$ löst man $x(x+3)=40$. Die positive Lösung ist $5$.

Eine **zusammengesetzte Abbildung** besteht aus mehreren einfachen Figuren, wie Rechtecke und Dreiecke. In einer zusammengesetzten Figur werden zuerst die zu addierenden oder subtrahierenden Teile identifiziert. Die Längen werden vor der Berechnung der Flächen in eine gemeinsame Einheit umgewandelt.
:::

:::esempio{titolo="Von der algebraischen Lösung zum Maß"}
Für das Rechteck der Fläche $40$ wird das Produkt erweitert und alles auf die linke Seite verschoben:
$$
x(x+3)=40\quad\Longrightarrow\quad x^2+3x-40=0.
$$
Die beiden Zahlen mit Produkt $-40$ und Summe $3$ sind $8$ und $-5$, so dass die Gleichung $(x-5)(x+8)=0$ wird. Ein Produkt ist null, wenn einer der Faktoren null ist, also sind algebraische Lösungen $5$ und $-8$. Eine Länge ist positiv, also nur die erste Länge ist eine Länge und die Seiten sind $5$ und $5+3=8$. Ihr Produkt $5\cdot8=40$ überprüft die Fläche und deren Differenz $8-5=3$ überprüft den ursprünglichen Zustand. Das gleiche Setup schließt jeden Wert aus, der eine Dimension Null oder negativ macht.
:::

:::esempio{titolo="Alle Längen in dieselbe Einheit umrechnen"}
Eine rechteckige Platte misst $120\,\mathrm{cm}$ mal $0{,}8\,\mathrm m$. Die beiden Längen sind in verschiedenen Einheiten, so dass sie zunächst in die gleiche Einheit umgewandelt werden.

- In Metern, $120\,\mathrm{cm}=1{,}2\,\mathrm m$ und die Fläche ist $1{,}2\cdot0{,}8=0{,}96\,\mathrm{m}^2$.
- In Zentimetern, $0{,}8\,\mathrm m=80\,\mathrm{cm}$ und die Fläche ist $120\cdot80=9600\,\mathrm{cm}^2$.

Die beiden Schriften stimmen überein, weil sie sich aufteilen $9600$ für $100^2=10000$ man erhält $0{,}96$. Das Produkt $120\cdot0{,}8=96$ der geschriebenen Zahlen ohne Konvertierung gibt nicht direkt einen Wert in Quadratmetern oder in Quadratzentimetern.
:::

| Verfügbare Daten | Berechnung | Zu prüfender Zustand |
|---|---|---|
| Basis und Dreiecksbereich | $h=\dfrac{2A}{b}$ | Höhe senkrecht zur Grundlinie |
| Steinbuttfläche und -diagonale | $d=\dfrac{2A}{D}$ | Senkrechte Diagonalen |
| Fläche, Höhe und eine Basis des Trapezs | $B=\dfrac{2A}{h}-b$ | Positive Basis und Reihenfolge der Basis |
| Bereich und Umfang eines regulären Polygons | $a=\dfrac{2A}{P}$ | Höhe aller Dreiecke |
