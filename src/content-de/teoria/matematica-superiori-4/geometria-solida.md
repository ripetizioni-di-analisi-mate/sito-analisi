---
titolo: "Euklidische Raumgeometrie"
sommario: "Lagebeziehungen von Punkten, Geraden und Ebenen im Raum, Orthogonalität, Abstände und Winkel zwischen Geraden und Ebenen. Wir berechnen Oberflächeninhalte und Volumina von Polyedern und Rotationskörpern und untersuchen das Prinzip von Cavalieri sowie ein- und umbeschriebene Körper."
---

## Punkte, Geraden und Ebenen im Raum

:::definizione{#postulati-spazio titolo="Postulate der Zugehörigkeit im Raum"}
Die Grundbegriffe der Raumgeometrie sind **Punkt**, **Gerade** und **Ebene**. Grundbegriffe werden nicht definiert. Ihre Eigenschaften legt man durch Axiome fest. Es gelten die folgenden Inzidenzaxiome.
- Genau eine Ebene durchläuft alle drei nicht-kollinearen Punkte.
- Wenn zwei Punkte auf einer Geraden in einer Ebene liegen, dann liegt die gesamte Linie in dieser Ebene.
- Wenn zwei verschiedene Ebenen einen Punkt teilen, dann teilen sie eine Gerade, die durch diesen Punkt führt.

Postulate entscheiden, wann mehrere Punkte oder mehr gerade in einer gleichen Ebene liegen. Ein Tisch mit drei Katheten steht immer auf dem Boden, denn die Katheten sind drei Punkte, die nicht ausgerichtet sind, und dann erkennen sie eine Ebene; mit vier Katheten kann der vierte Punkt aus dieser Ebene heraus bleiben.
:::

:::teorema{#individuare-piano titolo="Wie ein Plan zu erkennen ist"}
Ein Plan wird in einem und nur einem Weg durch drei nicht aufeinander abgestimmte Punkte, durch eine Gerade und einen äußeren Punkt, durch zwei gerade Unfälle oder durch zwei voneinander getrennte parallele Geraden bestimmt. Die letzten drei Fälle reduzieren sich auf den ersten, indem sie drei nicht-kollineare Punkte von den angegebenen Geraden und Punkten wählen. In Würfel $ABCDEFGH$, mit Basis $ABCD$ und seitlichen Kanten $AE$, $BF$, $CG$ und $DH$ bestimmen die parallelen Kanten $AE$ und $CG$ eine Ebene, die den Würfel im Rechteck $ACGE$ schneidet.
:::

:::definizione{#posizioni-rette titolo="Lagebeziehungen zweier Geraden"}
Zwei verschiedene Geraden im Raum sind:
- **Intersecting** wenn sie genau einen Punkt gemeinsam haben.
- **parallel**, wenn sie auf einer Ebene stehen und keine gemeinsamen Punkte haben;
- **Steinen**, wenn es keinen Plan gibt, der beide enthält.

Die gleichen Unfälle und die gleichen sind **komplementär**, d.h. sie befinden sich in einem gleichen Stockwerk. Zwei Rätsel haben keine gemeinsamen Punkte, wie zwei parallele Geraden, und die beiden Fälle unterscheiden sich von Plan, weil zwei parallele Geraden in einem Stockwerk und zwei parallele Geraden nicht. Im Würfel der Abbildung die Kanten $AB$ und $BC$ sind Unfälle in $B$, die Kanten $AB$ und $HG$ Sie sind parallel, weil sie im Plan sind $ABGH$ und sie haben keine gemeinsamen Punkte, und die Kanten $AB$ und $CG$ Sie sind Schurken.

::grafico{assi=0 uguale=1 linee="0,0 4,0 5.41,1.41;0,0 0,4 4,4 4,0;4,4 5.41,5.41 5.41,1.41;0,4 1.41,5.41 5.41,5.41" segmenti="0,0,1.41,1.41;1.41,1.41,5.41,1.41;1.41,1.41,1.41,5.41" etichette="-0.5,-0.5,A;4.15,-0.5,B;5.61,1.11,C;0.86,1.56,D;-0.5,4.1,E;4.15,3.55,F;5.56,5.56,G;0.96,5.61,H" xmin=-1.1 xmax=6.21 ymin=-1.1 ymax=6.21 legenda=0 titolo="Im Würfel $ABCDEFGH$ haben die Geraden $AB$ und $CG$ keinen gemeinsamen Punkt und liegen nicht in einer gemeinsamen Ebene. Sie sind also windschief"}

:::

:::attenzione
Zwei Gerade ohne gemeinsame Punkte sind vielleicht nicht parallel. Wenn $AB$ und $CG$ Sie würden in einem Plan stehen, der $A$, $B$ und $C$, d.h. im Basisplan; $G$ Aber es ist nicht im Plan der Basis, also sind die beiden geraden **Schambeine**.
:::

:::definizione{#posizioni-retta-piano titolo="Positionen einer Geraden und einer Ebene und zweier Etagen"}
Eine Gerade und ein Stockwerk können in drei Positionen liegen:
- Die Gerade **liegt in** der Ebene, wenn mindestens zwei Punkte der Geraden in der Ebene liegen.
- Die Gerade **intersektiert** die Ebene, wenn sie genau einen Punkt mit der Ebene gemeinsam hat.
- Die Gerade ist **parallel** zur Ebene, wenn sie keine Punkte mit der Ebene hat.

Zwei getrennte Ebenen sind hingegen **Unfälle**, wenn sie gemeinsam eine Gerade haben, oder **parallel**, wenn sie keine gemeinsamen Punkte haben; andere Fälle sind vom dritten Postulat ausgeschlossen. Eine Linie außerhalb einer Ebene ist parallel zur Ebene, wenn sie parallel zu einer Geraden der Ebene ist. Im Würfel ist die Ecke $EF$ parallel zur Ecke $AB$ des Stützpunkts, so ist sie parallel zur Ebene der Basis, während die Ecke $AE$ auf der Etage der Basis $A$ passiert ist. Die Grund- und Gesichtsplatte $ABFE$ sind Unfälle entlang der Geraden $AB$; die Boden- und die Gesichtebene $EFGH$ sind parallel.
:::

## Rechtwinkligkeit zwischen Geraden und Ebenen

:::definizione{#retta-perpendicolare-piano titolo="Gerade senkrecht zu einer Ebene"}
Eine Gerade $r$, die eine Ebene $\alpha$ im Punkt $H$ schneidet, steht **senkrecht** auf der Ebene, wenn sie zu *jeder* Geraden in $\alpha$ durch $H$ senkrecht ist. Der Punkt $H$ heißt **Lotfußpunkt**. Ein senkrecht im Boden stehender Pfahl bildet beispielsweise mit jeder Geraden in der Bodenebene durch seinen Fußpunkt einen rechten Winkel.

Genau eine Gerade durch einen bestimmten Punkt im Raum ist senkrecht zu einer bestimmten Ebene, und genau eine Ebene durch einen bestimmten Punkt ist senkrecht zu einer bestimmten Linie. Diese beiden Eigenschaften erlauben es uns, von einem Punkt zum anderen vom Senkrechten zu sprechen.
:::

:::teorema{#criterio-perpendicolarita titolo="Rechteckige Ebene"}
Wenn eine Gerade $r$ die Ebene $\alpha$ an Punkt $H$ durchschneidet und senkrecht zu zwei voneinander unterschiedenen Geraden in $\alpha$ bis $H$ ist, dann ist $r$ senkrecht zur Ebene $\alpha$.

Das Kriterium reduziert die Kontrolle von unendlichen Geraden auf zwei Sonnen. Im Eckwürfel $4$ ist die Ecke $AE$ senkrecht zu den Ecken $AB$ und $AD$, da die Seiten quadratisch sind; daher ist $AE$ senkrecht zur Ebene der Basis und insbesondere zur Diagonale $AC$. Das Dreieck $ACE$ ist daher Rechteck in $A$. Da $AC = 4\sqrt{2}$, die Diagonale des Würfels misst
$$
CE = \sqrt{AE^2 + AC^2} = \sqrt{16 + 32} = \sqrt{48} = 4\sqrt{3} .
$$
:::

:::teorema{#tre-perpendicolari titolo="Satz von den drei Senkrechten"}
$PH$ sei eine Strecke senkrecht zur Ebene $\alpha$, mit $H$ in $\alpha$, und $r$ sei eine Gerade in $\alpha$, die nicht durch $H$ geht. Wenn $A$ der Fuß des Senkrechten von $H$ bis $r$ ist, dann ist Strecke $PA$ senkrecht zur Geraden $r$.

::grafico{assi=0 uguale=1 curve="1.89+(7.4)*t,1.59+(0)*t,0,1" poligoni="0,0 8,0 10.12,2.12 2.12,2.12" linee="0,0 8,0 10.12,2.12 2.12,2.12 0,0;3.42,4.42 3.42,0.42;3.42,0.42 4.59,1.59;3.42,4.42 4.59,1.59;3.58,0.58 3.58,1.03 3.42,0.87;4.43,1.43 4.88,1.43 5.04,1.59" punti="3.42,4.42,pieno,P;4.59,1.59,pieno,A;3.42,0.42,pieno" etichette="2.72,0.12,H;9.29,1.84,r;7.31,0.11,α" xmin=-0.6 xmax=10.72 ymin=-0.6 ymax=5.02 legenda=0 titolo="Satz von den drei Senkrechten. $PH$ steht senkrecht auf der Ebene $\alpha$ und $HA$ senkrecht auf der Geraden $r$. Somit steht auch $PA$ senkrecht auf $r$"}

Die drei senkrechten sind $PH$ zur Ebene, $HA$ zur Geraden $r$ und $PA$ zur Geraden $r$. Das Theorem kann verwendet werden, um den Abstand von einem Punkt zu einer Geraden in einer Ebene zu finden. Wenn $PH = 3$ und der Abstand von $H$ zu Gerade $r$ $HA = 4$ beträgt, dann ist $PA$ senkrecht zu $r$ und Dreieck $PHA$ hat einen rechten Winkel bei $H$, so dass der Abstand von $P$ zu $r$
$$
PA = \sqrt{3^2 + 4^2} = 5 .
$$
Wir werden diesen Satz verwenden, um die Höhe einer seitlichen Seite einer Pyramide zu identifizieren.
:::

## Projektionen und Abstände

::::teorema{#perpendicolare-obliqua titolo="Strecke von senkrechten und schrägen Strecken"}
Es sei $P$ einem Punkt außerhalb des Bodens $\alpha$ und $H$ der Fuß des senkrechten, von $P$ a $\alpha$; Punkt $H$ Ja **orthogonale Projektion** von $P$ nach $\alpha$, und die Strecke $HA$ ist die Projektion des schrägen Segments $PA$. Dann:
- für jeden Punkt $A$ in $\alpha$, der von $H$ unterscheidet, haben wir $PA > PH$.
- zwei schräge Strecken $PA$ und $PB$ sind kongruent, wenn und nur wenn ihre Projektionen $HA$ und $HB$ kongruent sind.

::grafico{assi=0 uguale=1 curve="3.71+(4)*t,4.71+(-4)*t,0,1" poligoni="0,0 9,0 11.12,2.12 2.12,2.12" linee="0,0 9,0 11.12,2.12 2.12,2.12 0,0;3.71,4.71 3.71,0.71;3.71,0.71 7.71,0.71;4.16,0.71 4.16,1.16 3.71,1.16" punti="3.71,4.71,pieno,P;3.71,0.71,pieno,H;7.71,0.71,pieno,A" etichette="8.31,0.11,α" xmin=-0.6 xmax=11.72 ymin=-0.6 ymax=5.31 legenda=0 titolo="Die Lotstrecke $PH$ und eine schräge Strecke $PA$. Das Dreieck $PHA$ hat bei $H$ einen rechten Winkel, daher gilt $PA > PH$"}

Der Satz besagt, dass $PH$ das kürzeste Strecke von $P$ zur Ebene ist. So hat das schräge Strecke mit $PH = 5$ und $HA = 12$ die Länge $PA = \sqrt{25 + 144} = 13$, was größer als $5$ ist. Der zweite Teil zeigt, dass die Punkte der Ebene in einem festen Abstand von $P$ einen Kreis mit Zentrum $H$ bilden.

:::dimostrazione
Die Idee ist, das Pythagorean Theorem in Dreieck $PHA$ zu verwenden. Die Gerade $PH$ ist senkrecht zu $\alpha$, so dass sie senkrecht zur Geraden $HA$, die $\alpha$ liegt und durch $H$ verläuft, verläuft. Daher hat Dreieck $PHA$ einen rechten Winkel bei $H$, und
$$
PA^2 = PH^2 + HA^2 .
$$
Da $A \neq H$ haben wir $HA^2 > 0$, also $PA^2 > PH^2$ und $PA > PH$. Für den zweiten Teil, schreiben Sie die gleiche Beziehung für $B$, nämlich $PB^2 = PH^2 + HB^2$. So $PA = PB$ wenn und nur wenn $HA^2 = HB^2$, das heißt, wenn und nur wenn $HA = HB$.
:::
::::

:::definizione{#distanze titolo="Entfernungen im Raum"}
Die **Distanz eines Punktes von einer Ebene** ist die Länge der Strecke des senkrechten $PH$, das das kürzeste der Strecken ist, die den Punkt mit der Ebene verbinden. Die anderen Entfernungen reduzieren sich auf diese.
- Der Abstand zwischen zwei parallelen Ebenen ist der Abstand von jedem Punkt in einer Ebene zur anderen Ebene.
- Der Abstand zwischen einer Geraden und einer Ebene parallel zu ihr ist der Abstand von jedem Punkt auf der Geraden zur Ebene.
- Der Abstand zwischen zwei Rillen ist die Länge der Strecke, das sie verbindet und senkrecht zu beiden ist; dieses Strecke wird als **gemeine Perpendikular** bezeichnet und existiert und ist einzigartig für jedes Paar von Rändern.

Im Ecke Würfel $4$ ist der Gipfel $G$ $4$ vom Boden und die obere Seite $4$ vom Boden entfernt. Für gerade Schambeine $AB$ und $CG$ Die übliche Vertikale ist die Kantenspitze $BC$, die senkrecht zu $AB$ in der Basis und $CG$ im Gesicht $BCGF$; also ist ihre Entfernung $BC = 4$.
:::

## Winkel zwischen Geraden und Ebenen sowie Flächenwinkel

:::definizione{#angolo-retta-piano titolo="Winkel zwischen einer Geraden und einer Ebene"}
Schneidet eine Gerade $r$ die Ebene $\alpha$ schräg, also nicht senkrecht, so ist der **Winkel zwischen Gerade und Ebene** der spitze Winkel zwischen $r$ und ihrer orthogonalen Projektion auf $\alpha$. Steht $r$ senkrecht auf $\alpha$, so ist der Winkel ein rechter Winkel. Verläuft $r$ parallel zu $\alpha$ oder liegt sie in $\alpha$, so beträgt der Winkel null Grad.

Im rechtwinkligen Dreieck $PHA$ kann der Winkel $\theta$ bei $A$ mit Trigonometrie gefunden werden, da $PH = PA \sin\theta$ und $HA = PA \cos\theta$. Im Würfel mit Kantenlänge $4$ projiziert sich diagonal $CE$ auf die Basisdiagonale $CA$, da $A$ die Projektion von $E$ ist. Der Winkel $\theta$ zwischen der Raumdiagonale und der Basis erfüllt somit
$$
\tan\theta = \frac{AE}{AC} = \frac{4}{4\sqrt{2}} = \frac{\sqrt{2}}{2} ,
\qquad
\theta = \arctan\frac{\sqrt{2}}{2} \approx 35{,}3° .
$$
:::

:::definizione{#diedro titolo="Diedro und seine normale Querschnitt"}
Zwei Halbplaner $\alpha$ und $\beta$ mit der gleichen Linie des Ursprungs $s$ teilen den Raum in zwei Teile; jeder Teil wird zusammen mit den beiden Halbplanern **diedro** genannt. Die Gerade $s$ ist der **Spieß**des Dieders und die Halbplaner sind die**Fasen**. Der normale **Bereich des Dieders** ist der Winkel, der durch Schneiden mit einer Ebene senkrecht zur Kantenspitze entsteht, d. h. der Winkel, der aus zwei Halb geraden, einem je Gesicht, senkrecht zu $s$ an der gleichen Stelle besteht.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 7.12,2.12 2.12,2.12;0,0 2.5,4.33 4.62,6.45 2.12,2.12" linee="0,0 5,0 7.12,2.12 2.12,2.12;0,0 2.5,4.33 4.62,6.45 2.12,2.12;-0.28,-0.28 2.4,2.4;5.06,1.06 1.06,1.06 3.06,4.52;2.16,1.06 2.16,1.16 2.14,1.25 2.12,1.35 2.09,1.44 2.06,1.53 2.01,1.61 1.96,1.69 1.9,1.77 1.84,1.84 1.77,1.9 1.69,1.96 1.61,2.01" etichette="2.29,1.71,θ;2.5,2.5,s;4.54,0.14,α;2.44,3.87,β" xmin=-0.88 xmax=7.72 ymin=-0.88 ymax=7.05 legenda=0 titolo="Flächenwinkel mit Kante $s$ und Flächen $\alpha$ und $\beta$. Der Normalschnitt ergibt den Winkel $\theta$ zwischen zwei Halbgeraden, die senkrecht auf der Kante stehen"}

Alle normalen Abschnitte eines Dieders sind kongruent, so dass die **Breite des Dieders** als die Breite seines normalen Abschnitts definiert wird. Ein Dieder ist gerade, wenn sein normaler Abschnitt ein gerader Winkel ist; in diesem Fall werden die Ebenen der Gesichter als **perpendikular** bezeichnet. Zum Beispiel bilden zwei Seiten eines Würfels einen rechten Dieder, weil der normale Querschnitt entlang der Ecke $AB$ der Winkel $\widehat{DAE}$, der gerade ist.
:::

:::esempio{titolo="Dieder zwischen der Basis und einer Seite einer Pyramide"}
Eine reguläre Pyramide hat das Quadrat $ABCD$ Seite $6$ und Höhe $VH = 4$, wo $H$ ist die Mitte des Quadrats. Wir suchen das Maß des Dihedra-Winkels mit Rand $AB$, gebildet durch die Basis und die Oberfläche $VAB$. $M$ sei der Mittelpunkt von $AB$. Strecke $HM$ ist senkrecht zu $AB$ und hat eine Länge von $3$, die Hälfte der Seitenlänge. Durch das **drei senkrechte Theorem**, angewendet auf $VH$ senkrecht zur Basis und $HM$ senkrecht zu $AB$, folgt, dass $VM$ auch senkrecht zu $AB$ ist. Winkel $\widehat{VMH}$ ist daher der normale Abschnitt des Dihedralewinkels, und im Dreieck $VHM$, mit einem rechten Winkel bei $H$, haben wir
$$
\tan\widehat{VMH} = \frac{VH}{HM} = \frac{4}{3} ,
\qquad
\widehat{VMH} = \arctan\frac{4}{3} \approx 53{,}1° .
$$

::grafico{assi=0 uguale=1 curve="0+(-1.06)*t,4+(-5.06)*t,0,1" linee="-4.06,-1.06 1.94,-1.06 4.06,1.06;-4.06,-1.06 0,4 1.94,-1.06;0,4 4.06,1.06" segmenti="4.06,1.06,-1.94,1.06;-1.94,1.06,-4.06,-1.06;0,4,-1.94,1.06;0,4,0,0;0,0,-1.06,-1.06" etichette="-4.56,-1.56,A;2.09,-1.56,B;4.26,0.86,C;-2.49,1.16,D;0.1,4.2,V;0.15,-0.1,H;-1.01,-1.66,M;-1.13,-0.48,3;0.15,2,4" xmin=-5.16 xmax=4.86 ymin=-2.26 ymax=4.8 legenda=0 titolo="In der regelmäßigen quadratischen Pyramide $ABCD$ stehen die Seitenhöhe $VM$ und die Strecke $HM$ senkrecht auf der Kante $AB$. Der Winkel $\widehat{VMH}$ ist der Schnittwinkel an der Kante $AB$"}

:::

## Polyeder, Prismen und Parallelepipede

:::definizione{#poliedro titolo="Polyeder"}
Ein **Polyeder** ist der Teil des Raumes, der durch eine endliche Anzahl von Polygonen begrenzt ist, so dass jede Seite eines Polygons Seite eines und nur eines anderen Polygons ist. Die Polygone sind die **Flächen**, ihre Seiten die **Edge** und ihre Eckpunkte die **Vertiken** des Polyeders. Ein Polyeder ist **konvex**, wenn für jedes Gesicht der Polyeder auf einem Teil der Ebene dieses Gesichts steht. Der Würfel ist ein konvexer Polyäder mit $6$ quadratischen Flächen, $12$ Kanten und $8$ Ecken.
:::

:::definizione{#prisma titolo="Prisma"}
Ein **Prisma** ist ein Polyeder, der durch zwei kongruente Polygone auf parallelen Ebenen, die **Basen**, und durch Parallelogramme, die die entsprechenden Seiten der Basen, die **Seitenfronten**, miteinander verbinden, begrenzt wird. Die **Höhe** des Prismas ist der Abstand zwischen den Grundebenen. Das Prisma ist **retto**, wenn die Seitenkanten senkrecht zu den Füßen sind; in diesem Fall sind die Mantelflächen rechteckig und die Höhe ist gleich der Seitenkante. Ein rektiver Prisma ist **regulär**, wenn die Basen regulär Polygone sind. Ein reguläres Prisma mit sechseckigem Basis hat $8$ Gesichter, $18$ Kanten und $12$ Eckpunkte.
:::

::::teorema{#aree-prisma titolo="Mantelfläche und Gesamtbereich des Rektalprisma"}
Betrachten Sie ein richtiges Prisma mit Grundfläche $B$, Grundfläche $2p$ und Höhe $h$. Seine seitliche Oberfläche $A_l$ und die Gesamtfläche $A_t$ sind
$$
A_l = 2p \cdot h ,
\qquad
A_t = A_l + 2B .
$$
Zum Beispiel, ein ritthohes Prisma $10$ mit Basis ein Dreieck von $3$ und $4$ Katheten hat Grundhypotenus $5$, Umfang $2p = 12$ und Basisfläche $B = 6$. Also $A_l = 12 \cdot 10 = 120$ und $A_t = 120 + 12 = 132$.

:::dimostrazione
Die Mantelflächen eines rechten Prisma sind rechteckig, die eine Basisseite des Basispolygons und für Höhe die seitliche Kantenspitze haben, die $h$ misst. Wenn die Seiten der Basis $l_1, l_2, \dots, l_n$ sind, ist die Summe der Mantelflächen $l_1 h + l_2 h + \dots + l_n h = (l_1 + l_2 + \dots + l_n)\, h = 2p \cdot h$. Die Fläche der beiden Basen wird durch die Fläche der beiden Basen ergänzt, die kongruent sind und jeweils $B$ messen.
:::
::::

:::definizione{#parallelepipedo titolo="Parallelpiped"}
Ein **parallelpipedo** ist ein Prisma, das zwei Parallelogramme hat; alle seine sechs Seiten sind daher parallel und die gegenüberliegenden Seiten sind kongruent und stehen auf parallelen Ebenen. Eine rechteckige Parallelpfeife mit rechteckiger Basis wird **parallelepipedo Rechteck**genannt: seine Gesichter sind sechs Rechtecke und die drei Kanten, die aus einem Gipfel kommen, von den Längen $a$, $b$ und $c$, werden**Größe** genannt. Der **cubo** ist das Rechteck mit den drei gleichen Dimensionen. Die Gesamtfläche eines Rechtecks ist $A_t = 2\,(ab + ac + bc)$, da die Gesichter drei kongruente Rechtecke sind. Für $a = 3$, $b = 4$ und $c = 12$ befindet sich $A_t = 2\,(12 + 36 + 48) = 192$.
:::

::::teorema{#diagonale-parallelepipedo titolo="Diagonale des Rechtecks"}
In einem rechteckigen Prisma mit den Dimensionen $a$, $b$, und $c$ hat die Raumdiagonale Länge
$$
d = \sqrt{a^2 + b^2 + c^2} .
$$
Insbesondere hat die Raumdiagonale eines Würfels mit Kantenlänge $l$ Länge $d = \sqrt{3l^2} = l\sqrt{3}$. Für die Dimensionen $3$, $4$ und $12$ erhalten wir $d = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$. Die Formel kann auch in umgekehrter Richtung verwendet werden, um eine Dimension zu finden, wenn die Diagonale und die anderen beiden Dimensionen gegeben sind.

::grafico{assi=0 uguale=1 curve="0+(7.41)*t,0+(1.41)*t,0,1;0+(7.41)*t,0+(4.41)*t,0,1" linee="0,0 6,0 7.41,1.41;0,0 0,3 6,3 6,0;6,3 7.41,4.41 7.41,1.41;0,3 1.41,4.41 7.41,4.41" segmenti="0,0,1.41,1.41;1.41,1.41,7.41,1.41;1.41,1.41,1.41,4.41" etichette="-0.5,-0.5,A;6.15,-0.5,B;7.61,1.11,C;0.86,1.56,D;-0.5,3.1,E;6.15,2.55,F;7.56,4.56,G;0.96,4.61,H;3,-0.55,a;6.91,0.51,b;6.15,1.5,c" xmin=-1.1 xmax=8.21 ymin=-1.15 ymax=5.21 legenda=0 titolo="Die Raumdiagonale $AG$ des Quaders ist die Hypotenuse des Dreiecks $ACG$ mit rechtem Winkel bei $C$. Die Strecke $AC$ ist die Grundflächendiagonale"}

:::dimostrazione
Die Idee ist, das Pythagorean Theorem zweimal anzuwenden, zuerst in der Basis und dann in Dreieck $ACG$. Sia $AB = a$, $BC = b$ und $CG = c$. Dreieck $ABC$ hat einen rechten Winkel bei $B$, so dass die Basisdiagonale Länge hat
$$
AC^2 = a^2 + b^2 .
$$
Die Ecke $CG$ ist senkrecht zu den Kanten $CB$ und $CD$, die in der Basis liegen und durch $C$ verlaufen; das Kriterium der Rechtschaffenheit $CG$ ist senkrecht zur Ebene der Basis und damit zur Gerade $CA$. Das Dreieck $ACG$ ist daher Rechteck in $C$, und
$$
AG^2 = AC^2 + CG^2 = a^2 + b^2 + c^2 .
$$
Die Quadratwurzel zu nehmen, gibt die Formel.
:::
::::

## Pyramiden und Pyramidenstümpfe

:::definizione{#piramide titolo="Pyramide, gerade Pyramide und reguläre Pyramide"}
Eine **pyramide**ist ein Polyeder, der durch ein Polygon, die**base**, und durch Dreiecke begrenzt ist, die die Seiten des Polygons und für den gemeinsamen Gipfel einen Punkt $V$ außerhalb des Grundplans haben. Die **Höhe** ist der Abstand $VH$ des Gipfels zur Grundebene. Eine Pyramide mit dreieckiger Basis heißt **tetraedro**.

Eine Pyramide ist **gerade**, wenn man in der Basis einen Umfang einschreiben kann und der Fuß $H$ der Höhe der Mittelpunkt dieses Umfanges ist; sie ist **regulär**, wenn auch die Basis ein reguläres Polygon ist. In einer geraden Pyramide sind die Höhen der Mantelflächen von $V$ kongruent, und ihre gemeinsame Länge wird **apothema** der Pyramide genannt.
:::

:::richiamo{titolo="Satz von den drei Senkrechten"}
Wenn $PH$ senkrecht zur Ebene $\alpha$, mit $H$ in $\alpha$, und $HA$ senkrecht zur Geraden $r$ in $\alpha$, mit $A$ auf $r$, ist $PA$ senkrecht zu $r$.
:::

::::teorema{#apotema-piramide titolo="Apothema der geraden Pyramide"}
Betrachten Sie eine rechte Pyramide der Höhe $h$, und lassen Sie $r$ der Radius des Kreises in seiner Basis eingeschrieben sein. Die schräge Höhe $a$ der Pyramide erfüllt
$$
a = \sqrt{h^2 + r^2} .
$$
In der regulären quadratischen Basispyramide mit der Seite $6$ und der Höhe $4$ ist der Radius des in das Quadrat eingeschriebenen Umfanges die Hälfte der Seite, d.h. $3$, also ist das Apothema $a = \sqrt{16 + 9} = 5$. Die Seitenkante $VA$ befindet sich mit dem Abstand $HA = 3\sqrt{2}$, die Hälfte der Diagonale des Quadrats und misst $VA = \sqrt{16 + 18} = \sqrt{34}$.

:::dimostrazione
Die Idee ist, die Höhe einer seitlichen Gesicht mit den drei senkrechten Theorem zu identifizieren. $M$ sei der Punkt, an dem der in der Basis eingeschriebene Kreis Seite $AB$ berührt. Radius $HM$ ist senkrecht zu $AB$, da ein Radius senkrecht zur Tangente am Berührpunkt liegt und Länge $r$ hat. Strecke $VH$ ist senkrecht zur Ebene der Basis, so dass durch die drei senkrechten Theorem, $VM$ ist auch senkrecht zu $AB$. $VM$ ist somit die Höhe des Strebs $VAB$, das heißt die Schräghöhe $a$. Dreieck $VHM$ hat einen rechten Winkel bei $H$, weil $VH$ senkrecht zu jeder Geraden in der Basis durch $H$ ist, und das Pythagorean Theorem gibt $a^2 = h^2 + r^2$.
:::
::::

:::teorema{#aree-piramide titolo="Mantelfläche und Gesamtfläche der geraden Pyramide"}
Für eine rechte Pyramide mit Grundfläche $B$, Grundfläche $2p$ und schräge Höhe $a$ haben wir
$$
A_l = p \cdot a ,
\qquad
A_t = A_l + B .
$$
Die Formel folgt aus der Tatsache, dass die Mantelflächen Dreiecke sind, die die Seiten des Basis-Polygons und alle die gleiche Höhe $a$; die Summe ihrer Flächen ist $\dfrac{1}{2}\,(l_1 + \dots + l_n)\,a = \dfrac{2p \cdot a}{2} = p \cdot a$. Für die quadratische Pyramide mit der Seite $6$ und apothema $5$ ist das Halbperimeter $p = 12$, also $A_l = 12 \cdot 5 = 60$ und $A_t = 60 + 36 = 96$.
:::

:::teorema{#sezione-parallela-piramide titolo="Abschnitt einer Pyramide parallel zur Basis"}
Schneiden Sie eine Pyramide der Höhe $h$ und Grundfläche $B$ mit einer Ebene parallel zu seiner Basis in einem Abstand von $x$ von der Spitze, mit $0 < x < h$. Der Querschnitt ist ein Polygon, ähnlich der Basis mit Skalenfaktor $\dfrac{x}{h}$, und seine Fläche $B'$ ist
$$
B' = B \left( \frac{x}{h} \right)^2 .
$$
Das Verhältnis der Flächen ist das Quadrat des Skalenfaktors, wie bei ähnlichen Polygonen in der Ebene. Für eine Pyramide der Höhe $12$ mit Grundfläche $81$ hat der Abschnitt in einem Abstand von $8$ vom Scheitelbereich $81 \cdot \left( \dfrac{8}{12} \right)^2 = 81 \cdot \dfrac{4}{9} = 36$.
:::

:::definizione{#tronco-piramide titolo="Pyramidenstumpf"}
Das **Frustum einer Pyramide** ist der Teil der Pyramide zwischen ihrer Basis und einem Querschnitt parallel zur Basis. Die beiden Basen sind in parallelen Ebenen gleich Polygone, die Mantelflächen sind Trapeze, und die Höhe des Frustums ist der Abstand zwischen seinen Basen. Wenn die ursprüngliche Pyramide regulär ist, sind die Seitenwände kongruente Isosceles trapezoids und ihre Höhe wird die **slant Höhe des Frustums** genannt. Die seitliche Oberfläche des Frustums einer regulären Pyramide ist
$$
A_l = (p + p') \cdot a ,
$$
wobei $p$ und $p'$ die Halbperimeter der Basen und $a$ ist das Apothema, denn jeder Trapez hat eine Fläche, die der Halbsumme der Basis für die Höhe entspricht. Für einen Stamm mit quadratischen Seitenbasen $10$ und $4$ und Höhe $4$ wird mit der Ebene für die Mitten der Basen senkrecht zu zwei gegenüberliegenden Seiten geschnitten. Der Abschnitt ist ein hoher Isoschneckentrapez $4$, mit Basis $10$ und $4$, und seine schrägen Seiten sind apothema; der Unterschied der Halbbase ist $5 - 2 = 3$, also $a = \sqrt{16 + 9} = 5$. Die Halbperimeter sind $20$ und $8$, also $A_l = 28 \cdot 5 = 140$ und $A_t = 140 + 100 + 16 = 256$.
:::

## Regelmäßige Polyeder und Euler’scher Polyedersatz

:::definizione{#poliedro-regolare titolo="Normales Polyäder"}
Ein konvexer Polyäder ist **regulär**, wenn seine Gesichter kongruente reguläre Polygone sind und an jedem Gipfel dieselbe Anzahl von Gesichtern mitspielen. Der Würfel ist regulär, weil er sechs kongruente quadratische Flächen hat und sich an jedem Scheitel drei Gesichter treffen. Ein gerades Prisma mit gleichseitigen Dreiecksbasis und quadratischen Mantelflächen *nicht* ist normal, weil es zwei verschiedene Gesichter hat.
:::

::::teorema{#cinque-poliedri-regolari titolo="Die fünf regulären Polyeder"}
Es gibt nur fünf reguläre Polyäder: **tetraedro**, **octaedro** und **icosaedro**, mit dreieckigen Gesichtern, **cubo**, mit quadratischen Gesichtern und **Dodecaedro**, mit fünfeckigen Gesichtern.

| Polyeder | Flächen $F$ | Gipfel $V$ | Kanten $S$ | Gesichter auf einem Gipfel |
| --- | --- | --- | --- | --- |
| Tetraeder | $4$ | $4$ | $6$ | $3$ Dreiecke |
| Oktaheder | $8$ | $6$ | $12$ | $4$ Dreiecke |
| Icosaedro | $20$ | $12$ | $30$ | $5$ Dreiecke |
| Würfel | $6$ | $8$ | $12$ | $3$ Quadrate |
| Dodecaeder | $12$ | $20$ | $30$ | $3$ Pentagone |

:::dimostrazione
Die Idee ist, wie viele Gesichter auf einem Gipfel teilnehmen können. In einem konvexen Polyäder ist die Summe der Winkel der Gesichter, die in einem Gipfel zusammenspielen, weniger als $360°$; diese Eigenschaft wird ohne Beweis akzeptiert, und es wird mit einem Papiermodell gesehen, weil mit einer Summe von $360°$ die Gesichter in einem Stockwerk liegen und bilden keine Spitze. Auf einem Gipfel treffen sie auch mindestens drei Gesichter zusammen, weil zwei Gesichter nicht einen Teil des Raumes einschließen. Wenn in einem Gipfel $k$ Gesichter mit einem Winkel $\varphi$ zusammenlaufen, dann muss es $k \cdot \varphi < 360°$, mit $k \geq 3$ wert sein.
- Mit gleichseitigen Dreiecken $\varphi = 60°$, dann $k \cdot 60° < 360°$ gibt $k < 6$; mögliche Werte sind $k = 3, 4, 5$, die dem Tetraeder, Oktaeder und Ikosaeder entsprechen.
- Für Quadrate, $\varphi = 90°$, also $k < 4$, und der einzige Wert ist $k = 3$, entsprechend dem Würfel.
- Mit regulären Pentagonen $\varphi = 108°$, dann $k < \dfrac{360}{108} \approx 3{,}3$ und der einzige Wert ist $k = 3$, was dem Dodecaeder entspricht.
- Mit regulären Sechsecken $\varphi = 120°$ und schon $3 \cdot 120° = 360°$ erfüllt kein Wert $k \geq 3$ die Bedingung; bei Polygonen mit mehreren Seiten ist der Winkel noch größer.

Somit gibt es fünf mögliche Kombinationen. Die Konstruktion der fünf Polyeder bestätigt ihre Existenz.
:::
::::

:::teorema{#relazione-eulero titolo="Euler’scher Polyedersatz"}
In jedem konvexen Polyeder erfüllen die Anzahl $F$ der Flächen, die Zahl $V$ der Eckpunkte und die Zahl $S$ der Kanten
$$
F + V - S = 2 .
$$
Der Bericht findet sich in der Tabelle der regulären Polyeder: für Würfel $6 + 8 - 12 = 2$ und Icosaedro $20 + 12 - 30 = 2$. Das gilt auch für Polyeder, die nicht regulär sind; das sechseckige Prisma hat $8 + 12 - 18 = 2$. Der Bericht dient dazu, eine der drei Zahlen zu erhalten, die wir kennen. Der Dodekaeder hat $12$ pentagonale Gesichter; jede Ecke ist zwei Seiten, dann $S = \dfrac{12 \cdot 5}{2} = 30$, und aus dem Bericht von Euler $V = 2 - F + S = 2 - 12 + 30 = 20$.
:::

## Rotationskörper

:::definizione{#solidi-rotazione titolo="Rotationskörper"}
Ein **-Rotationsfest** ist der Körper, der durch eine flache Abbildung beschrieben wird, die eine vollständige Drehung um eine Gerade seiner Ebene, die so genannte **-Rotationsachse**, durchführt.
- Das **Zylinder** wird aus einem Rechteck erzeugt, das sich um eine Seite dreht.
- Der **con** wird aus einem rechtwinkligen Dreieck erzeugt, das sich um einen Kathete dreht.
- Der **Kolbenhülsen** wird durch einen Rechtecktrapez erzeugt, der sich um die senkrechte Seite der Basen dreht.
- Die **sphäre** wird von einem Halbkreis erzeugt, der sich um den Durchmesser dreht.

Die Seite, die die Mantelfläche beim Drehen ausfegt, wird als **generator** bezeichnet. Schnitte eines Festkörpers der Drehung durch die Ebene senkrecht zu seiner Achse sind Scheiben. So erzeugt z.B. ein Drehen eines Rechtecks mit Seitenlängen $3$ und $5$ um die Seite der Länge $5$ einen Zylinder mit Radius $3$ und Höhe $5$.
:::

:::teorema{#aree-cilindro titolo="Seiten- und Zylindergesamtfläche"}
Für einen Zylinder mit Grundradius $r$ und Höhe $h$, haben wir
$$
A_l = 2\pi r h ,
\qquad
A_t = 2\pi r h + 2\pi r^2 = 2\pi r\,(h + r) .
$$
Wenn Sie die Mantelfläche entlang einer Generator und auf einer Ebene ausstrecken, erhalten Sie ein Basis-Winkel $2\pi r$, die Länge des Basisumfangs und Höhe $h$; von hier aus kommt die erste Formel. Der Zylinder im Radius von $3$ und Höhe von $5$ hat $A_l = 30\pi$ und $A_t = 30\pi + 18\pi = 48\pi$. Der Zylinder wird **quilatero** genannt, wenn $h = 2r$, d. h. wenn sein Abschnitt mit einer Ebene, die die Achse enthält, ein Quadrat ist.

::grafico{assi=0 uguale=1 curve="0+(3)*t,5+(0)*t,0,1" linee="-3,0 -2.97,-0.12 -2.9,-0.23 -2.77,-0.34 -2.6,-0.45 -2.38,-0.55 -2.12,-0.64 -1.83,-0.71 -1.5,-0.78 -1.15,-0.83 -0.78,-0.87 -0.39,-0.89 0,-0.9 0.39,-0.89 0.78,-0.87 1.15,-0.83 1.5,-0.78 1.83,-0.71 2.12,-0.64 2.38,-0.55 2.6,-0.45 2.77,-0.34 2.9,-0.23 2.97,-0.12 3,0;3,5 2.97,5.12 2.9,5.23 2.77,5.34 2.6,5.45 2.38,5.55 2.12,5.64 1.83,5.71 1.5,5.78 1.15,5.83 0.78,5.87 0.39,5.89 0,5.9 -0.39,5.89 -0.78,5.87 -1.15,5.83 -1.5,5.78 -1.83,5.71 -2.12,5.64 -2.38,5.55 -2.6,5.45 -2.77,5.34 -2.9,5.23 -2.97,5.12 -3,5 -2.97,4.88 -2.9,4.77 -2.77,4.66 -2.6,4.55 -2.38,4.45 -2.12,4.36 -1.83,4.29 -1.5,4.22 -1.15,4.17 -0.78,4.13 -0.39,4.11 0,4.1 0.39,4.11 0.78,4.13 1.15,4.17 1.5,4.22 1.83,4.29 2.12,4.36 2.38,4.45 2.6,4.55 2.77,4.66 2.9,4.77 2.97,4.88 3,5;-3,0 -3,5;3,0 3,5" segmenti="3,0,2.94,0.18;2.94,0.18,2.77,0.34;2.77,0.34,2.49,0.5;2.49,0.5,2.12,0.64;2.12,0.64,1.67,0.75;1.67,0.75,1.15,0.83;1.15,0.83,0.59,0.88;0.59,0.88,0,0.9;0,0.9,-0.59,0.88;-0.59,0.88,-1.15,0.83;-1.15,0.83,-1.67,0.75;-1.67,0.75,-2.12,0.64;-2.12,0.64,-2.49,0.5;-2.49,0.5,-2.77,0.34;-2.77,0.34,-2.94,0.18;-2.94,0.18,-3,0;0,0,0,5;0,0,3,0" etichette="1.2,5.25,r;0.15,2.5,h;0.15,-0.45,O;0.15,5.15,O′" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=6.5 legenda=0 titolo="Zylinder mit Radius $r$ und Höhe $h$. Die Achse $OO'$ steht senkrecht auf Grund- und Deckfläche"}

:::

::::teorema{#aree-cono titolo="Seiten- und Kegelgesamtfläche"}
Für einen Kegel mit Basisradius $r$ und Höhe $h$, die **Slant-Höhe**, d.h. die Länge eines Generators, beträgt $a = \sqrt{h^2 + r^2}$, und
$$
A_l = \pi r a ,
\qquad
A_t = \pi r a + \pi r^2 = \pi r\,(a + r) .
$$
Der Kegel des Radius $3$ und der Höhe $4$ hat apothema $a = \sqrt{16 + 9} = 5$, dann $A_l = 15\pi$ und $A_t = 15\pi + 9\pi = 24\pi$.

::grafico{assi=0 uguale=1 curve="3+(-3)*t,0+(4)*t,0,1" linee="-3,0 -2.97,-0.12 -2.9,-0.23 -2.77,-0.34 -2.6,-0.45 -2.38,-0.55 -2.12,-0.64 -1.83,-0.71 -1.5,-0.78 -1.15,-0.83 -0.78,-0.87 -0.39,-0.89 0,-0.9 0.39,-0.89 0.78,-0.87 1.15,-0.83 1.5,-0.78 1.83,-0.71 2.12,-0.64 2.38,-0.55 2.6,-0.45 2.77,-0.34 2.9,-0.23 2.97,-0.12 3,0;-3,0 0,4 3,0" segmenti="3,0,2.94,0.18;2.94,0.18,2.77,0.34;2.77,0.34,2.49,0.5;2.49,0.5,2.12,0.64;2.12,0.64,1.67,0.75;1.67,0.75,1.15,0.83;1.15,0.83,0.59,0.88;0.59,0.88,0,0.9;0,0.9,-0.59,0.88;-0.59,0.88,-1.15,0.83;-1.15,0.83,-1.67,0.75;-1.67,0.75,-2.12,0.64;-2.12,0.64,-2.49,0.5;-2.49,0.5,-2.77,0.34;-2.77,0.34,-2.94,0.18;-2.94,0.18,-3,0;0,0,0,4;0,0,3,0" etichette="1.3,-0.5,r;0.15,1.7,h;1.75,2.2,a;0.15,4.1,V" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=4.7 legenda=0 titolo="Kegel mit Radius $r$ und Höhe $h$. Die Mantellinie $a$ ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten $r$ und $h$"}

:::dimostrazione
Die Idee ist, die Mantelfläche auf eine Ebene zu rollen. Das Schneiden entlang eines Generators gibt einen Kreisbereich von Radius $a$, dessen Bogen die Länge $2\pi r$ hat, den Umfang der Basis. Die Fläche eines Kreisbereichs entspricht der Hälfte des Produkts seiner Bogenlänge und seines Radius, genauso wie die Fläche eines Dreiecks die Hälfte des Produkts seiner Basis und seiner Höhe entspricht. Also gilt
$$
A_l = \frac{1}{2} \cdot 2\pi r \cdot a = \pi r a .
$$
Für einen Kegel mit Radius $3$ und schräger Höhe $5$ hat der Sektor einen Zentralwinkel von $\dfrac{2\pi r}{a} = \dfrac{6\pi}{5}$ Radianten, oder $216°$.
:::
::::

:::teorema{#aree-tronco-cono titolo="Mantelfläche des Kegelstumpfs"}
Für einen Kegelstumpf mit Basisstrahlen $R$ und $r$, mit $R > r$, und Höhe $h$ ist die Apothema $a = \sqrt{h^2 + (R - r)^2}$ und die Mantelfläche ist
$$
A_l = \pi\,(R + r)\,a .
$$
Die schräge Höhe ist die Hypotenuse eines rechtwinkligen Dreiecks, dessen Katheten die Höhe und die Differenz der Radien sind, wie im rechten Trapez gesehen, der das Frustum erzeugt. Die Fläche Formel folgt, indem die seitlichen Flächen der beiden Kegel subtrahiert werden. Für $R = 6$, $r = 3$, und $h = 4$ erhalten wir $a = \sqrt{16 + 9} = 5$, also $A_l = 45\pi$ und die Gesamtfläche beträgt $A_t = 45\pi + 36\pi + 9\pi = 90\pi$.
:::

::::teorema{#sezione-sfera titolo="Flache Kugelabschnitte"}
Die **sphärische Fläche**von Zentrum $O$ und Radius $R$ ist die Menge der Punkte des Raumes, die $R$ von $O$; die**sphäre** besteht aus der sphärischen Fläche und den inneren Punkten. Eine Ebene im Abstand von $d$ von der Mitte, mit $0 \leq d < R$, schneidet die Kugel in einen Kreis des Radius
$$
r = \sqrt{R^2 - d^2} .
$$
Wenn $d = R$ die Ebene **silbern** zur Kugel ist und mit ihr nur einen Punkt teilt; wenn $d > R$ die Ebene außen ist. Für $d = 0$ ist der Abschnitt ein **maximaler Kreis**, Radius $R$. Für $R = 5$ und $d = 3$ Der Abschnitt hat Radius $4$ und Bereich $16\pi$.

::grafico{assi=0 uguale=1 linee="5,0 4.98,0.44 4.92,0.87 4.83,1.29 4.7,1.71 4.53,2.11 4.33,2.5 4.1,2.87 3.83,3.21 3.54,3.54 3.21,3.83 2.87,4.1 2.5,4.33 2.11,4.53 1.71,4.7 1.29,4.83 0.87,4.92 0.44,4.98 0,5 -0.44,4.98 -0.87,4.92 -1.29,4.83 -1.71,4.7 -2.11,4.53 -2.5,4.33 -2.87,4.1 -3.21,3.83 -3.54,3.54 -3.83,3.21 -4.1,2.87 -4.33,2.5 -4.53,2.11 -4.7,1.71 -4.83,1.29 -4.92,0.87 -4.98,0.44 -5,0 -4.98,-0.44 -4.92,-0.87 -4.83,-1.29 -4.7,-1.71 -4.53,-2.11 -4.33,-2.5 -4.1,-2.87 -3.83,-3.21 -3.54,-3.54 -3.21,-3.83 -2.87,-4.1 -2.5,-4.33 -2.11,-4.53 -1.71,-4.7 -1.29,-4.83 -0.87,-4.92 -0.44,-4.98 0,-5 0.44,-4.98 0.87,-4.92 1.29,-4.83 1.71,-4.7 2.11,-4.53 2.5,-4.33 2.87,-4.1 3.21,-3.83 3.54,-3.54 3.83,-3.21 4.1,-2.87 4.33,-2.5 4.53,-2.11 4.7,-1.71 4.83,-1.29 4.92,-0.87 4.98,-0.44 5,0;-5,0 -4.96,-0.2 -4.83,-0.39 -4.62,-0.57 -4.33,-0.75 -3.97,-0.91 -3.54,-1.06 -3.04,-1.19 -2.5,-1.3 -1.91,-1.39 -1.29,-1.45 -0.65,-1.49 0,-1.5 0.65,-1.49 1.29,-1.45 1.91,-1.39 2.5,-1.3 3.04,-1.19 3.54,-1.06 3.97,-0.91 4.33,-0.75 4.62,-0.57 4.83,-0.39 4.96,-0.2 5,0;-4,3 -3.97,2.84 -3.86,2.69 -3.7,2.54 -3.46,2.4 -3.17,2.27 -2.83,2.15 -2.44,2.05 -2,1.96 -1.53,1.89 -1.04,1.84 -0.52,1.81 0,1.8 0.52,1.81 1.04,1.84 1.53,1.89 2,1.96 2.44,2.05 2.83,2.15 3.17,2.27 3.46,2.4 3.7,2.54 3.86,2.69 3.97,2.84 4,3" segmenti="5,0,4.9,0.29;4.9,0.29,4.62,0.57;4.62,0.57,4.16,0.83;4.16,0.83,3.54,1.06;3.54,1.06,2.78,1.25;2.78,1.25,1.91,1.39;1.91,1.39,0.98,1.47;0.98,1.47,0,1.5;0,1.5,-0.98,1.47;-0.98,1.47,-1.91,1.39;-1.91,1.39,-2.78,1.25;-2.78,1.25,-3.54,1.06;-3.54,1.06,-4.16,0.83;-4.16,0.83,-4.62,0.57;-4.62,0.57,-4.9,0.29;-4.9,0.29,-5,0;4,3,3.92,3.23;3.92,3.23,3.7,3.46;3.7,3.46,3.33,3.67;3.33,3.67,2.83,3.85;2.83,3.85,2.22,4;2.22,4,1.53,4.11;1.53,4.11,0.78,4.18;0.78,4.18,0,4.2;0,4.2,-0.78,4.18;-0.78,4.18,-1.53,4.11;-1.53,4.11,-2.22,4;-2.22,4,-2.83,3.85;-2.83,3.85,-3.33,3.67;-3.33,3.67,-3.7,3.46;-3.7,3.46,-3.92,3.23;-3.92,3.23,-4,3;0,0,0,3;0,3,4,3;0,0,4,3" etichette="0.15,-0.6,O;-0.55,3.15,O′;0.25,1.4,d;1.8,3.15,r;2.3,1,R" xmin=-5.6 xmax=5.6 ymin=-5.6 ymax=5.6 legenda=0 titolo="Die Ebene im Abstand $d$ vom Mittelpunkt $O$ schneidet die Kugel mit Radius $R$ in einem Kreis mit Mittelpunkt $O'$ und Radius $r = \sqrt{R^2 - d^2}$"}

:::dimostrazione
$O'$ sei die Projektion von $O$ auf die Ebene, so dass $OO' = d$, und $P$ ein Punkt sein, der der Ebene und der sphärischen Oberfläche gemeinsam sei. Gerade $OO'$ ist senkrecht zur Ebene, so dass Dreieck $OO'P$ einen rechten Winkel bei $O'$ hat. Bei dem Satz des Pythagoras
$$
O'P^2 = OP^2 - OO'^2 = R^2 - d^2 .
$$
Jeder Punkt, der der Ebene und der Oberfläche gemeinsam ist, liegt somit im gleichen Abstand $\sqrt{R^2 - d^2}$ von $O'$, also ist der Querschnitt die Scheibe mit Mitte $O'$ und Radius $\sqrt{R^2 - d^2}$.
:::
::::

## Volumina und Prinzip von Cavalieri

:::teorema{#principio-cavalieri titolo="Prinzip von Cavalieri"}
Betrachten Sie zwei Körper und eine Ebene $\pi$. Wenn jede Ebene parallel zu $\pi$ die beiden Festkörper in gleichwertigen Querschnitten, also in gleich großen Abschnitten, schneidet, dann haben die beiden Festkörper gleiches Volumen.

Zwei Körper mit dem gleichen Volumen werden **äquivalent** genannt, und dieses Prinzip lässt uns einen Körper mit einem vergleichen, dessen Volumen wir bereits kennen. Ein aufrechter Stapel Münzen und derselbe Stapel seitwärts geschoben haben gleiche Volumen, weil die Fläche jeder Münze auf jeder Höhe gleich bleibt. Ebenso haben ein schräges Prisma und ein rechtes Prisma mit gleichmässigen Basen in derselben Ebene und gleichen Höhen gleiche Volumen, da jeder Abschnitt parallel zu jeder Basis dieser Basis entspricht.
:::

:::teorema{#volume-prisma-cilindro titolo="Volumen des Prisma und des Zylinders"}
Ein Prisma, gerade oder schräg, und ein Zylinder mit einer Grundfläche von $B$ und Höhe $h$ haben Volumen
$$
V = B \cdot h .
$$
Der Ausgangsfall ist das Rechteck der Dimensionen $a$, $b$ und $c$, das mit den ganzen Dimensionen in $abc$ Würfel mit $1$ Kanten zerfällt und $V = abc$ Volumen hat. Die anderen Fälle folgen dem Prinzip der Ritter, indem sie den Körper mit einem parallelen Quadrat der Basis und der gleichen Höhe vergleichen. Für den Zylinder $B = \pi r^2$, dann $V = \pi r^2 h$. Das hohe Rektal prisma $10$ mit der Basis des Dreiecks der Katheten $3$ und $4$ hat das Volumen $6 \cdot 10 = 60$; der Zylinder des Radius $3$ und der Höhe $5$ hat das Volumen $\pi \cdot 9 \cdot 5 = 45\pi$.
:::

:::teorema{#volume-piramide-cono titolo="Volumen der Pyramide und des Kegels"}
Eine Pyramide und ein Kegel mit Basisfläche $B$ und Höhe $h$ haben Volumen
$$
V = \frac{1}{3}\, B \cdot h .
$$
Ein Dreieck-Prisma zerfällt in drei Pyramiden, die bei zwei zu zwei gleichen Grundlagen und Höhen haben und somit gleichwertig sind; eine der drei hat die gleiche Basis und Höhe wie das Prisma, so dass sein Volumen ein Drittel des Prisma-Prismas ist. Das Prinzip der Ritter erweitert dann die Formel auf alle Pyramiden und Kegel. Die quadratische Pyramide mit der Seite $6$ und der Höhe $4$ hat das Volumen $\dfrac{1}{3} \cdot 36 \cdot 4 = 48$; der Kegel des Radius $3$ und die Höhe $4$ hat das Volumen $\dfrac{1}{3}\,\pi \cdot 9 \cdot 4 = 12\pi$, ein Drittel des Volumens des Zylinders mit der gleichen Basis und der gleichen Höhe.
:::

:::teorema{#volume-tronchi titolo="Baumbestand"}
Ein Pyramidenstumpf mit Basis von Flächen $B$ und $B'$ und Höhe $h$ und ein Kegelstumpf mit Strahlen $R$ und $r$ und Höhe $h$ haben Volumen
$$
V = \frac{h}{3} \left( B + B' + \sqrt{B B'} \right) ,
\qquad
V = \frac{\pi h}{3} \left( R^2 + R r + r^2 \right) .
$$
Die Formeln folgen, indem sie das Volumen der kompletten Pyramide oder des Kegels vom Volumen der kleineren Pyramide oder des Kegels abziehen, der durch den Abschnitt abgeschnitten wird. Der Pyramidenstumpf mit quadratischen Seitenbasen $10$ und $4$ und Höhe $4$ hat Volumen $\dfrac{4}{3}\,(100 + 16 + 40) = 208$. Der Kegelstumpf mit $R = 6$, $r = 3$ und $h = 4$ hat ein Volumen von $\dfrac{4\pi}{3}\,(36 + 18 + 9) = 84\pi$.
:::

::::teorema{#volume-sfera titolo="Kugelvolumen"}
Die Kugel des Radius $R$ hat Volumen
$$
V = \frac{4}{3}\,\pi R^3 .
$$
Die Kugel im Radius von $3$ hat Volumen $\dfrac{4}{3}\,\pi \cdot 27 = 36\pi$. Das Volumen der Kugel ist zwei Drittel des Volumens seines umschriebenen Zylinders, der Radius $R$ und Höhe $2R$ hat, seit $\dfrac{4}{3}\,\pi R^3 = \dfrac{2}{3} \cdot 2\pi R^3$.

:::dimostrazione
Die Idee ist, mit dem Prinzip der Ritter die Halbkugel des Radius $R$ mit einem festen zu vergleichen, von dem Sie wissen, wie man das Volumen zu berechnen. Dieser Körper ist der**-Scheibenkörper**, d. h. der Zylinder im Radius von $R$ und der Höhe von $R$, aus dem der Kegel entfernt wird, der die Oberseite des Zylinders bildet, und der Mitte der Unterseite durch den Gipfel. Die Halbkugel und die Antikletterplatte stehen auf derselben Ebene und schneiden sich mit einer parallelen Ebene im Abstand von $d$ mit $0 \leq d \leq R$ ab.

Der Abschnitt der Halbkugel ist ein Kreis von Radius $\sqrt{R^2 - d^2}$ für das Theorem auf den Abschnitten der Kugel, und hat Fläche $\pi\,(R^2 - d^2)$. Der Abschnitt der Anti-Kreuzung ist eine runde Krone mit Außenradius $R$; der innere Radius ist $d$, weil der Kegel den gleichen Radius hat wie die Höhe und daher $d$ vom Gipfel entfernt hat der Abschnitt $d$. Die Krone ist daher $\pi R^2 - \pi d^2 = \pi\,(R^2 - d^2)$.

::grafico{assi=0 uguale=1 poligoni="-2.4,1.7 2.4,1.7 2.4,1.9 -2.4,1.9;5,1.7 6.2,1.7 6.2,1.9 5,1.9;9.8,1.7 11,1.7 11,1.9 9.8,1.9" linee="3,0 2.99,0.2 2.97,0.39 2.94,0.59 2.9,0.78 2.84,0.96 2.77,1.15 2.69,1.33 2.6,1.5 2.49,1.67 2.38,1.83 2.26,1.98 2.12,2.12 1.98,2.26 1.83,2.38 1.67,2.49 1.5,2.6 1.33,2.69 1.15,2.77 0.96,2.84 0.78,2.9 0.59,2.94 0.39,2.97 0.2,2.99 0,3 -0.2,2.99 -0.39,2.97 -0.59,2.94 -0.78,2.9 -0.96,2.84 -1.15,2.77 -1.33,2.69 -1.5,2.6 -1.67,2.49 -1.83,2.38 -1.98,2.26 -2.12,2.12 -2.26,1.98 -2.38,1.83 -2.49,1.67 -2.6,1.5 -2.69,1.33 -2.77,1.15 -2.84,0.96 -2.9,0.78 -2.94,0.59 -2.97,0.39 -2.99,0.2 -3,0;-3,0 3,0;5,0 11,0 11,3 5,3 5,0;5,3 8,0 11,3" segmenti="0,0,0,1.8;8,0,8,1.8" etichette="-0.1,-0.55,O;7.9,-0.55,O′;-1.3,3.35,semisfera;5.4,3.3,anticlessidra;0.12,0.7,d;8.12,0.7,d" xmin=-3.6 xmax=11.6 ymin=-1.15 ymax=3.95 legenda=0 titolo="Achsenschnitte der Halbkugel mit Radius $R$ und des Zylinders mit ausgespartem Kegel. Im Abstand $d$ von der Grundebene haben beide farbigen Querschnitte denselben Flächeninhalt $\pi\left(R^2 - d^2\right)$"}

Die Querschnitte haben gleiche Flächen für alle $d$, so dass nach Cavalieri Prinzip die beiden Körper gleiche Volumen haben. Das Volumen der Halbkugel ist dann
$$
\pi R^2 \cdot R - \frac{1}{3}\,\pi R^2 \cdot R = \frac{2}{3}\,\pi R^3 ,
$$
und das Volumen der Kugel ist doppelt so groß, nämlich $\dfrac{4}{3}\,\pi R^3$.
:::
::::

:::teorema{#area-sfera titolo="Fläche der Kugeloberfläche"}
Die Kugelfläche im Radius $R$ hat einen Bereich $A = 4\pi R^2$, viermal so groß wie die Fläche eines maximalen Kreises. Die Formel ist gerechtfertigt, indem man die Oberfläche in viele kleine Teile teilt und sie mit dem Zentrum verbindet. Sie erhalten Körper, die fast Pyramiden der Höhe $R$, deren Summe der Volumen $\dfrac{1}{3}\,A R$; gleich $\dfrac{4}{3}\,\pi R^3$ befindet sich $A = 4\pi R^2$. Für $R = 3$ ist die Fläche $36\pi$.
:::

:::osservazione{#solidi-simili titolo="Flächen und Volumen ähnlicher Körper"}
Wenn zwei Körper mit einem Verhältnis von $k$ Ähnlichkeit ähnlich sind, d.h. wenn die Längen der Sekunde $k$ mal so hoch sind wie die Länge der ersten, dann liegen die Bereiche im Verhältnis $k^2$ und die Volumen im Verhältnis $k^3$. Durch Verdoppelung des Radius einer Kugel wird die Fläche $4$ Mal größer und das Volumen $8$ Mal größer; für $R = 3$ und $R = 6$ sind die Volumen $36\pi$ und $288\pi$. Das gleiche gilt für den Wechsel der Maßeinheit, da $1\,\mathrm{m} = 100\,\mathrm{cm}$ $1\,\mathrm{m}^2 = 10^4\,\mathrm{cm}^2$ und $1\,\mathrm{m}^3 = 10^6\,\mathrm{cm}^3$ gibt.
:::

## Ein- und umbeschriebene Körper

:::definizione{#inscritto-circoscritto titolo="Ein- und umbeschriebene Körper"}
Ein Polyeder ist **in einer Kugel geschrieben**, wenn alle seine Eckpunkte auf der Kugeloberfläche liegen; die Kugel wird dann **umgeschrieben** zum Polyeder gesagt. Eine Kugel ist **in einem Polyeder geschrieben**, wenn sie tangent zu allen Gesichtern ist. Die gleiche Sprache wird für Drehkörper verwendet. Ein Kegel ist in eine Kugel eingeschrieben, wenn der Gipfel und der Basisumfang auf der Kugeloberfläche liegen, und ein Zylinder in einen Kegel eingeschrieben wird, wenn eine Basis auf der Basis des Kegels und der Umfang der anderen Basis auf der Seite Fläche liegt.

Die Probleme mit diesen Körpern lösen sich fast immer in einem axialen **Schnitt**, d.h. mit einem Plan, der die Symmetrieachse enthält; in diesem Abschnitt wird das Problem zu einer flachen Geometrie. Für einen Eckwürfel $2$ hat die eingeprägte Kugel einen Radius von $1$, die Hälfte der Ecke, und die begrenzte Kugel einen Radius von $\sqrt{3}$, die Hälfte der Diagonale $2\sqrt{3}$.
:::

::::teorema{#raggio-sfera-inscritta titolo="Kugelstrahl in einem Polyeder"}
Wenn ein Polyeder des Volumens $V$ und die Gesamtfläche $A_t$ eine beschriftete Kugel hat, ist sein Radius
$$
r = \frac{3V}{A_t} .
$$
Für die quadratische Pyramide mit Seite $6$ und Höhe $4$ ist das Volumen $48$ und die Gesamtfläche $96$, also $r = \dfrac{3 \cdot 48}{96} = \dfrac{3}{2}$. Das Ergebnis wird im Abschnitt mit der Ebene, die durch $V$ geht und ist senkrecht zu zwei gegenüberliegenden Seiten der Basis überprüft. Dieser Abschnitt ist ein gleichgeschlechtliches Dreieck mit einer Basis von $6$ und Seiten $5$, dessen Radius des eingeschriebenen Umfanges der Bereich ist, der durch das Halbperimeter geteilt wird, d. h. $\dfrac{12}{8} = \dfrac{3}{2}$.

::grafico{assi=0 uguale=1 curve="1.5*cos(t),1.5+1.5*sin(t),0,6.29;0+(1.2)*t,1.5+(0.9)*t,0,1" linee="-3,0 3,0 0,4 -3,0" segmenti="0,0,0,4" etichette="0.12,-0.5,H;0.12,4.1,V;3.1,-0.4,M;-0.45,1.5,O;0.45,2.15,r" xmin=-3.6 xmax=3.7 ymin=-1.1 ymax=4.7 legenda=0 titolo="Schnitt der quadratischen Pyramide mit Grundkante $6$ und Höhe $4$ durch die Ebene, die durch $V$ verläuft und auf zwei gegenüberliegenden Grundkanten senkrecht steht. Der Kreis mit Mittelpunkt $O$ und Radius $r = \dfrac{3}{2}$ ist der Schnitt der einbeschriebenen Kugel"}

:::dimostrazione
Die Idee ist, Polyeder in Pyramiden mit dem Gipfel in der Mitte $O$ der eingeprägten Kugel zu zerlegen. Sie verbinden sich mit den Spitzen des Polyeders mit $O$; man erhält eine Pyramide für jedes Gesicht, mit Basis dieses Gesicht und Gipfel $O$. Die Kugel ist an jedem Gesicht tangent, so dass der Abstand von $O$ von der Ebene jedes Gesichtes ist der Radius $r$, und alle Pyramiden haben Höhe $r$. Wenn $B_1, B_2, \dots, B_n$ Flächen der Gesichter sind, ist die Summe der Volumen
$$
V = \frac{1}{3}\,B_1 r + \frac{1}{3}\,B_2 r + \dots + \frac{1}{3}\,B_n r = \frac{1}{3}\,A_t \, r .
$$
Die Lösung für $r$ ergibt $r = \dfrac{3V}{A_t}$.
:::
::::

:::esempio{titolo="Einer Kugel einbeschriebener Kegel"}
Ein Kegel der Höhe $h$ ist in eine Kugel des Radius $R$, mit $R < h < 2R$, so dass die Mitte der Kugel in den Kegel. Im axialen Abschnitt liegt das Zentrum $O$ der Kugel auf der Höhe $VK$ des Kegels, in einem Abstand von $h - R$ vom Zentrum $K$ der Basis, und ein Punkt $P$ auf dem Kreis, der den Sockel begrenzt, liegt in einem Abstand von $R$ von $O$. Dreieck $OKP$ hat einen rechten Winkel bei $K$, so dass der Grundradius $r$ des Kegels erfüllt
$$
r^2 = R^2 - (h - R)^2 = 2Rh - h^2 .
$$
Für $R = 5$ und $h = 8$ erhalten wir $r^2 = 80 - 64 = 16$, das heißt $r = 4$, und das Volumen des Kegels ist $\dfrac{1}{3}\,\pi \cdot 16 \cdot 8 = \dfrac{128}{3}\,\pi$.
:::
