---
titolo: "Ebene Geometrie und Dreiecke"
sommario: "Strecken, Winkel, Kongruenz und Konstruktion von Dreiecken mit Beweisen und Gegenbeispielen."
---

## Punkte, Geraden und Strecken

:::definizione{#concetti titolo="Ausgehend von zwei verschiedenen Punkten"}

Eine **Gerade** ist eine gerade Linie, die in beiden Richtungen unbegrenzt weiterläuft. Punkte bezeichnet man mit Großbuchstaben. Durch zwei verschiedene Punkte $A$ und $B$, also zwei Punkte, die nicht zusammenfallen, verläuft genau eine Gerade. Man nennt sie die Gerade $AB$.

Die gleichen beiden Punkte bestimmen auch:

- die **Halbgerade** Ursprung $A$ durch $B$ ist der Teil der Geraden, der in beginnt $A$ und setzt sich ohne Ende auf der Seite von $B$. Nummer $A$ ist der **Ursprung** des Strahls;
- Das **Segment** $AB$ ist der Teil der Linie aus $A$, $B$ und die Punkte zwischen ihnen. Die Punkte $A$ und $B$ sind die **Endpunkte** des Segments.

Die Notation $AB$ bezeichnet das Segment und, in einer Gleichheit wie $AB=6$, seine Länge, gemessen zum Beispiel in Zentimetern (Symbol $\mathrm{cm}$). Die **Abstand** zwischen zwei Punkten ist die Länge des Segments, das sie verbindet.

Drei oder mehr Punkte sind **kollinear**, wenn sie zur gleichen Linie gehören.

Ein Punkt $M$ des Segments $AB$ teilt ihn in die Abschnitte $AM$ und $MB$, und die Länge des Segments ist die Summe ihrer Längen:

$$
AB=AM+MB.
$$

Der **-Mittelpunkt** von $AB$ ist der Punkt $M$ des Segments, für das $AM=MB$. Jeder Teil ist somit die Hälfte des Segments:

$$
AM=MB=\frac{AB}{2}.
$$

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=8.8 ymin=-0.85 ymax=0.85 linee="0,0 8,0" punti="0,0;3,0;6,0;8,0" etichette="0,-0.44,A;3,-0.44,M;6,-0.44,B;8,-0.44,C;1.5,0.36,3;4.5,0.36,3;7,0.36,2" titolo="$M$ ist der Mittelpunkt von $AB$ und $AC=AB+BC$"}

In der Abbildung $AB=6$ und $M$ ist der Mittelpunkt von $AB$, also $AM=MB=\dfrac{6}{2}=3$. Punkt $B$ liegt zwischen $A$ und $C$, also $AC=AB+BC=6+2=8$.

Nur wissend, dass $A,B,C$ kollineare Blätter die Reihenfolge der Punkte auf der Linie öffnen, von denen die Summe zu schreiben abhängt. Wenn $C$ zwischen $A$ und $B$ liegt, dann $AB=AC+CB$. Bei $AB=8$ und $AC=5$, wenn $C$ zwischen $A$ und $B$ liegt, dann $BC=8-5=3$, während $A$ zwischen $B$ und $C$ liegt, dann $BC=8+5=13$.

Bei der Definition des Mittelpunktes ist eine Zugehörigkeit zum Segment notwendig, da es auch Punkte außerhalb der Geraden $AB$ im gleichen Abstand von $A$ und $B$ gibt.

:::

## Winkelbeziehungen

::::teorema{#regole titolo="Komplementär-, Supplementär- und Scheitelwinkel"}

Ein **Winkel** ist der Teil der Ebene zwischen zwei Strahlen, die den gleichen Ursprung haben. Die beiden Strahlen sind die **Side** des Winkels und ihre gemeinsame Herkunft ist das **Scheitelpunkt**. Die **Maße** eines Winkels zeigt, wie weit auseinander seine Seiten geöffnet sind und in Grad ausgedrückt werden (Symbol $^\circ$).

Die Winkel sind mit den Kleinbuchstaben $\alpha$ (alpha), $\beta$ (beta), $\gamma$ (gamma), $\delta$ (delta) benannt. Der Winkel mit dem Scheitelpunkt $O$, dessen Seiten durch $A$ und $B$ gehen, ist mit dem Buchstaben des Scheitelpunkt in der Mitte geschrieben $\widehat{AOB}$. Zwei Winkel sind **kongruent**, wenn sie das gleiche Maß haben. Zwei Segmente sind kongruent, wenn sie die gleiche Länge haben.

Winkel werden nach ihrem Maß benannt.

- Ein **akuter** Winkel ist weniger als $90^\circ$, zum Beispiel $40^\circ$.
- Ein Winkel **gerade** misst $90^\circ$.
- Ein Winkel von **obtuse** ist größer als $90^\circ$ und kleiner als $180^\circ$, z.B. $130^\circ$.
- Ein Winkel **Pitto** misst $180^\circ$. Seine Seiten sind **Semrette entgegengesetzt**, d.h. zwei Halb gerade mit dem gleichen Ursprung, die zusammen eine Gerade bilden.
- Ein Winkel **Schwindel** misst $360^\circ$.

Die folgenden Beziehungen halten zwischen zwei Winkeln.

- Zwei Winkel sind **ergänzend**, wenn ihre Maße zu $90^\circ$ hinzugerechnet werden. Winkel von $23^\circ$ und $67^\circ$ ergänzen sich, weil $23^\circ+67^\circ=90^\circ$.
- Zwei Winkel sind **zusätzlich**, wenn ihre Maße $180^\circ$ hinzufügen.
- Zwei Winkel sind **konsekutiv**, wenn sie den gleichen Wirbel und eine Seite gemeinsam haben und auf entgegengesetzten Seiten dieser gemeinsamen Seite liegen.
- Zwei Winkel bilden ein **lineares Paar**, wenn sie aufeinander folgen und ihre beiden anderen Seiten entgegengesetzte Strahlen sind. Zusammen bilden sie einen geraden Winkel, so dass die beiden Winkel eines linearen Paares zusätzlich sind.
- Zwei **-Durchschnitte** Geraden, d.h. zwei Geraden, die sich genau an einem Punkt treffen, bilden vier Winkel um diesen Punkt. Zwei dieser Winkel sind **Scheitelwinkel**, wenn die Seiten des einen die Strahlen sind, die den Seiten des anderen gegenüber stehen. Zwei Scheitelwinkel sind kongruent.

Zwei Geraden sind **senkrecht**, wenn sie vier rechte Winkel bilden.

:::dimostrazione

In der Abbildung treffen die beiden Geraden auf $O$. Winkel $\alpha$ und $\gamma$ sind Scheitelwinkel, und Winkel $\beta$ bildet mit jedem von ihnen ein lineares Paar.

Winkel $\alpha$ und $\beta$ bilden ein lineares Paar, also $\alpha+\beta=180^\circ$. Winkel $\beta$ und $\gamma$ bilden auch ein lineares Paar, also $\beta+\gamma=180^\circ$. Die beiden Summen sind also gleich, $\alpha+\beta=\beta+\gamma$, und Abziehen $\beta$ auf der linken und auf der rechten Seite des gleichen Vorzeichens Blätter $\alpha=\gamma$.

Die Argumentation gilt auch, wenn die beiden Geraden senkrecht sind und alle vier Winkel $90^\circ$ messen.

:::

::grafico{assi=0 uguale=1 xmin=-3 xmax=3 ymin=-2.25 ymax=2.25 linee="-2.7,0 2.7,0;-2.4,-1.75 2.4,1.75" punti="0,0" etichette="1.35,0.43,α;-0.28,1.05,β;-1.35,-0.58,γ;0.3,-0.25,O" titolo="Die Winkel $\alpha$ und $\gamma$ ergänzen jeweils $\beta$ zu einem gestreckten Winkel"}

::::

:::esempio{titolo="Winkelhalbierende und Nebenwinkel"}

Der **-Bib-Sektor** eines Winkels ist der Strahl, der am Scheitel beginnt, innerhalb des Winkels liegt und ihn in zwei kongruente Winkel teilt. Wenn der Winkel $68^\circ$ misst, misst jedes Teil $\dfrac{68^\circ}{2}=34^\circ$.

Die Verlängerung einer Seite des Winkels $68^\circ$ über den Scheitelpunkt gibt dem Winkel, der ein lineares Paar mit ihm bildet, das heißt, seine Ergänzung, die $180^\circ-68^\circ=112^\circ$ misst. Sein Zweisektor teilt es in zwei Teile von $\dfrac{112^\circ}{2}=56^\circ$.

Der Winkel zwischen den beiden Teilsektoren besteht aus den beiden Hälften neben der geteilten Seite, also misst er $34^\circ+56^\circ=90^\circ$.

:::

## Dreiecke und Kongruenzsätze

:::definizione{titolo="Eckpunkte und Zuordnung"}

Ein **Dreieck**besteht aus drei nicht ausgerichteten Punkten, den**Vertikalen**und den drei miteinander verbundenen Segmenten, den**laten**. Das Dreieck mit den Eckpunkten $A$, $B$, $C$ ist $ABC$ geschrieben. Seine **Innenen Winkel** haben den Gipfel in $A$, in $B$ und in $C$. Der Winkel bei $A$ ist $\widehat A$ oder $\widehat{BAC}$ geschrieben.

Jede Seite ist **opposit** der Scheitelpunkt, der nicht zu ihm gehört, und der Winkel an diesem Scheitelpunkt. Seite $BC$ ist gegenüber dem Wirbel $A$. Der **Perimeter** ist die Summe der Längen der drei Seiten. Ein Dreieck mit den Seiten von $3$, $4$ und $5$ cm hat einen Umfang von $3+4+5=12\,\mathrm{cm}$.

An seinen Seiten ist ein Dreieck

- **Skala**, wenn die drei Seiten unterschiedliche Längen haben, wie $3$, $4$, $5$;
- **Isoschelen** wenn mindestens zwei Seiten kongruent sind, wie $5$, $5$, $6$;
- **quilatero** wenn alle drei Seiten kongruent sind, wie $4$, $4$, $4$. Ein gleichseitiges Dreieck ist daher auch Isoskelen.

Durch seine Winkel ist ein Dreieck

- **akut** bei akuten Winkeln;
- **rechts** wenn ein Winkel ein rechter Winkel ist. Die beiden Seiten, die den rechten Winkel bilden, werden **Beine** genannt, und die Seite gegenüber dem rechten Winkel wird **Hypotenuse** genannt;
- **ottuswinkel** wenn ein Winkel stumpf ist.

Zwei Dreiecke sind **kongruent**, wenn sie eins auf das andere legen können, so dass sie Punkt für Punkt zusammenfallen. Dies geschieht mit **rigid Bewegungen**, die Längen und Winkelmaße unverändert lassen: die Verschiebung (die Figur gleitet ohne Drehen), die Rotation um einen Punkt und die Reflexion über eine Gerade, wie in einem Spiegel. Die Seiten und Winkel, die zusammenfallen, wenn die Dreiecke auf der einen Seite platziert werden, werden **korrespondierend** genannt und sind kongruent.

Das Symbol $\cong$ wird als "entsprechend" bezeichnet. In der Notation $ABC\cong DEF$ zeigt die Reihenfolge der Buchstaben, welche Eckpunkte übereinstimmen. Scheitelpunkt $A$ entspricht $D$, $B$ bis $E$ und $C$ bis $F$. Die Seite $AB$ entspricht somit $DE$, die Seite $BC$ bis $EF$ und die Seite $AC$ bis $DF$. Die gleiche Übereinstimmung wird auch $BCA\cong EFD$ geschrieben, weil sich die Reihenfolge der Eckpunkte in beiden Dreiecken in der gleichen Weise verändert hat.

:::

::::teorema{#metodo titolo="Hinreichende Angaben für Kongruenz"}

Ein Dreieck hat sechs Elemente, drei Seiten und drei Ecken. Ein **Kongruenzkriterium** ist eine Gruppe von drei gleichen Elementen, die ausreichen, um zu dem Schluss zu kommen, dass zwei Dreiecke kongruent sind. Jedes der drei Kriterien hat eine Abkürzung, in der S für Seite steht und A für Winkel. Die Reihenfolge der Buchstaben zeigt die Position der Elemente. In SAS liegt der Winkel zwischen den beiden Seiten, in ASA liegt die Seite zwischen den beiden Winkeln.

| Kriterium | Zu überprüfende Daten |
|---|---|
| Seite-Seite-Seite-Seite, LAL | Zwei Seiten und der Winkel zwischen den beiden Seiten |
| Winkel-Seite-Ecke, ALA | Eine Seite und die beiden Ecken an seinen Enden |
| LLL-Latein-lato-lato-lato | Alle drei Seiten |

Der **inklusive Winkel** zwischen zwei Seiten ist der Winkel, dessen Scheitel der Punkt ist, der den beiden Seiten gemeinsam ist. Im Dreieck $ABC$ ist der im Lieferumfang enthaltene Winkel zwischen $AB$ und $AC$ der Winkel bei $A$.

Die Gleichheit betrifft immer entsprechende Elemente. Sobald die Übereinstimmung hergestellt ist, sind auch die anderen drei Paare der entsprechenden Elemente kongruent.

:::dimostrazione

Die Idee ist zu zeigen, dass die Daten jedes Kriteriums nur eine mögliche Position für den dritten Wirbel hinterlassen.

Eine Seite des ersten Dreiecks wird auf die entsprechende Seite der Sekunde gelegt, die die gleiche Länge hat. Die Linie dieser Seite teilt die Ebene in zwei Teile, die **Halbebenen** genannt werden. Die dritten Eckpunkte der beiden Dreiecke werden in die gleiche Halbebene gebracht, die bei Bedarf eines der Dreiecke über diese Linie reflektiert.

- **SAS.** Der enthaltene Winkel fixiert den Strahl, beginnend bei einem Endpunkt der abgestimmten Seite, auf der die zweite Seite liegt. Auf einem Strahl befindet sich nur ein Punkt in einer bestimmten Entfernung vom Ursprung. Die Länge der zweiten Seite fixiert daher den dritten Wirbel.
- **ASA.** Die beiden Winkel an den Endpunkten der abgestimmten Seite fixieren zwei Strahlen, eine beginnend bei jedem Endpunkt. Zwei Strahlen, die auf verschiedenen Geraden liegen, haben höchstens einen Punkt gemeinsam, das heißt eine oder keine. Es gibt einen gemeinsamen Punkt, weil Dreiecke existieren, und das ist der dritte Gipfel.
- **LLL.** Die Längen der anderen beiden Seiten sind die Entfernungen des dritten Gipfels von den beiden Extremen der überlappenden Seite. Der **Kreis** mit Zentrum $P$ und Radius $r$ besteht aus den Punkten in der Entfernung $r$ von $P$. Der dritte Wirbel gehört daher zu zwei Kreisen, deren Zentren die beiden Endpunkte sind und deren Radien die beiden Längen sind. Zwei solcher Kreise haben höchstens einen gemeinsamen Punkt in jeder Halbebene. Die beiden Punkte, einer in jeder Halbebene, sind Spiegelbilder über die Linie der Seite, so dass die beiden Dreiecke erhalten sind kongruent.

In allen drei Fällen fallen die dritten Eckpunkte zusammen, so dass die beiden Dreiecke genau eins auf dem anderen liegen und daher kongruent sind.

:::

::::

:::esempio{titolo="Seiten und Eckpunkte zuordnen"}

In den beiden Dreiecken in der ersten Abbildung sind $AB=DE=3$, $AC=DF=2$ und die Winkel bei $A$ und $D$ rechtwinklig. Jeder der beiden rechten Winkel ist zwischen den beiden angegebenen Seiten enthalten, so dass wir von SAS $ABC\cong DEF$ haben. Die Seiten $BC$ und $EF$ verbinden entsprechende Eckpunkte, also $BC=EF$, auch ohne ihre Länge zu kennen.

::grafico{assi=0 uguale=1 xmin=-0.9 xmax=9 ymin=-0.85 ymax=2.9 linee="0,0 3,0 0,2 0,0;5,0 8,0 5,2 5,0;0,0.25 0.25,0.25 0.25,0;5,0.25 5.25,0.25 5.25,0" punti="0,0;3,0;0,2;5,0;8,0;5,2" etichette="-0.15,-0.42,A;3.1,-0.42,B;-0.18,2.35,C;4.85,-0.42,D;8.1,-0.42,E;4.82,2.35,F;1.5,-0.42,3;6.5,-0.42,3;-0.45,1,2;4.55,1,2" titolo="Die rechten Winkel liegen zwischen den beiden vorgegebenen Seiten"}

Die zweite Abbildung zeigt die Konstruktion eines Dreiecks mit Seiten $AB=6$ und die anderen beiden Seiten der Länge $5$. Der dritte Scheitelpunkt ist $5$ von $A$ und $B$, also gehört er zu den beiden Kreisen des Radius $5$ mit den Zentren $A$ und $B$. Die Abbildung zeigt nur zwei Bögen von ihnen. Es gibt zwei gemeinsame Punkte, $C$ über den Zeilen $AB$ und $C'$ (siehe "C prime") darunter.

Dreiecke $ABC$ und $ABC'$ haben Seitenlängen von $6$, $5$ und $5$. Mit der SS sind sie kongruent. Die beiden Dreiecke sind Spiegelbilder über Zeile $AB$, das heißt, eine Reflexion über diese Linie stellt eine auf die andere.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=6.75 ymin=-4.8 ymax=4.8 curve="5*cos(t),5*sin(t),-1.04,1.04;6+5*cos(t),5*sin(t),2.1,4.18" linee="0,0 6,0 3,4 0,0;0,0 3,-4 6,0" punti="0,0;6,0;3,4;3,-4" etichette="-0.25,0.04,A;6.25,0.04,B;3,4.4,C;3,-4.55,C′" titolo="Nach dem Kongruenzsatz SSS ergeben beide Schnittpunkte kongruente Dreiecke"}

:::

:::attenzione{titolo="Zwei Seiten und ein nicht eingeschlossener Winkel"}

Zwei Seiten und ein Winkel, der nicht ** zwischen ihnen enthalten ist, reichen nicht für Übereinstimmung aus. Dies zeigt ein **counterexample**, d.h. ein Fall, in dem die Daten gleich sind und die Schlussfolgerung falsch ist.

Auf einem Strahl ab $A$, nehmen Sie die Punkte $B_1$, $H$, $B_2$ in dieser Reihenfolge, mit $AH=5$ und $HB_1=HB_2=4$. Somit $AB_1=5-4=1$ und $AB_2=5+4=9$. Auf der rechten Seite zum Strahl bei $H$, nehmen Sie einen Punkt $C$ mit $HC=3$.

Dreiecke $HB_1C$ und $HB_2C$ haben Seite $HC$ gemeinsam, kongruente Seiten $HB_1$ und $HB_2$, und rechte Winkel bei $H$. Jeder rechte Winkel ist zwischen den beiden Seiten berücksichtigt. Durch SAS sind die beiden Dreiecke kongruent, also $CB_1=CB_2$.

Jetzt Vergleich Dreiecke $AB_1C$ und $AB_2C$. Sie haben Seite $AC$ gemeinsam, kongruente Seiten $CB_1$ und $CB_2$ und der Winkel bei $A$ gemeinsam. Die beiden gleichen Seiten treffen sich jedoch bei Scheitelpunkt $C$, so dass der Winkel bei $A$ nicht der mitgelieferte Winkel ist und SAS nicht gilt. Die dritte Seite ist unterschiedlich, $AB_1=1$ und $AB_2=9$, daher sind die beiden Dreiecke nicht kongruent.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=9.9 ymin=-0.85 ymax=3.8 linee="0,0 9,0;0,0 5,3 1,0;5,3 9,0;5,0.23 5.23,0.23 5.23,0" segmenti="5,0,5,3" punti="0,0;1,0;5,0;9,0;5,3" etichette="-0.14,-0.4,A;1,-0.47,B_1;5,-0.44,H;9,-0.47,B_2;5,3.36,C" titolo="Die beiden Möglichkeiten für $B$ ergeben verschiedene Grundseiten bei gleichem Winkel in $A$"}

Drei gleiche Winkel sind auch nicht genug. Zwei gleichseitige Dreiecke mit Seiten $3$ und Seiten $6$ haben alle entsprechenden Winkel des gleichen Maßes und unterschiedliche Umfange, $9$ und $18$. Die drei Winkel fixieren die Form des Dreiecks und lassen seine Größe frei.

:::

## Winkelsumme und Außenwinkel

::::teorema{#esempi titolo="Ein gestreckter Winkel in jedem Dreieck"}

In jedem Dreieck addieren sich die drei Innenwinkel zu $180^\circ$, das heißt zu einem geraden Winkel. Wenn die Innenwinkel $\alpha$, $\beta$ und $\gamma$ sind, dann

$$
\alpha+\beta+\gamma=180^\circ.
$$

Jeder Innenwinkel hat Maß größer als $0^\circ$.

Ein **Außenwinkel** eines Dreiecks ist der Winkel, der von einer Seite gebildet wird und die Verlängerung einer anderen Seite hinter ihrem gemeinsamen Wirbel. Es bildet ein lineares Paar mit dem Innenwinkel am gleichen Scheitel. Jeder Außenwinkel entspricht der Summe der beiden Innenwinkel, die nicht angrenzend an ihn sind. In der zweiten Abbildung wird der Außenwinkel bei $B$ durch den griechischen Buchstaben $\varepsilon$ (Epsilon) und

$$
\varepsilon=\alpha+\gamma.
$$

:::dimostrazione

Zwei Geraden sind **parallel**, wenn sie in der gleichen Ebene liegen und nicht aufeinandertreffen. Wenn eine dritte Linie zwei parallele Geraden durchquert, werden zwei Winkel, die zwischen den Parallelen liegen, auf gegenüberliegenden Seiten der dritten Linie und mit verschiedenen Eckpunkten **alternate innere Winkel** genannt und kongruent sind.

In der ersten Abbildung wird nach $C$ die gerade parallel zur Seite $AB$. Die Gerade $AC$ durchquert die beiden Parallelen, der Winkel $\alpha$ bei $A$ und der Winkel $C$ zwischen der Parallele und $AC$, links von $AC$, sind alternative Innenwinkel. Dieser Winkel misst daher $\alpha$. In gleicher Weise misst mit der Geraden $BC$ der Winkel bei $C$ zwischen der Parallele und $BC$ rechts von $BC$ $\beta$.

Unterhalb der Parallele, um $C$, liegen die drei Winkel $\alpha$, $\gamma$ und $\beta$ nebeneinander und bilden den geraden Winkel mit Scheitelpunkt $C$ und Seiten an der Parallele. Daher gilt $\alpha+\gamma+\beta=180^\circ$.

Für den Außenwinkel wird in der zweiten Figurseite $AB$ nach $B$ bis $D$ verlängert. Der Außenwinkel $\varepsilon=\widehat{CBD}$ und der Innenwinkel $\beta$ bilden ein lineares Paar, also $\varepsilon+\beta=180^\circ$, d.h. $\varepsilon=180^\circ-\beta$. Die Summe der Innenwinkel ergibt $\alpha+\gamma=180^\circ-\beta$. Beide Ausdrücke entsprechen $180^\circ-\beta$, also $\varepsilon=\alpha+\gamma$.

:::

::grafico{assi=0 uguale=1 xmin=-1.6 xmax=5.5 ymin=-0.8 ymax=2.9 linee="0,0 4,0 1,2 0,0;-1.2,2 5.15,2" punti="0,0;4,0;1,2" etichette="-0.12,-0.4,A;4.18,-0.4,B;1,2.39,C;0.58,0.28,α;3.12,0.19,β;0.35,1.62,α;1.23,1.48,γ;2.25,1.68,β" titolo="Die Winkel $\alpha$, $\gamma$ und $\beta$ bilden in $C$ einen gestreckten Winkel"}

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=6.4 ymin=-0.75 ymax=2.65 linee="0,0 6,0;0,0 1.5,2 4,0" punti="0,0;4,0;1.5,2;6,0" etichette="-0.13,-0.38,A;4,-0.38,B;1.46,2.36,C;6,-0.38,D;0.63,0.29,α;3.2,0.2,β;1.5,1.43,γ;4.37,0.49,ε" titolo="Durch die Verlängerung bis $D$ entsteht der Außenwinkel $\varepsilon=\alpha+\gamma$"}

::::

:::esempio{titolo="Den dritten Winkel berechnen und überprüfen"}

Zwei Innenwinkel eines Dreiecks sind bekannt, von $48^\circ$ und $67^\circ$. Ihre Summe ist $48^\circ+67^\circ=115^\circ$. Der dritte Winkel ist, was fehlt, um $180^\circ$ zu erreichen:

$$
180^\circ-115^\circ=65^\circ.
$$

Die drei Winkel, $48^\circ$, $67^\circ$, und $65^\circ$, sind alle weniger als $90^\circ$, so dass das Dreieck ist akut.

In einem rechten Dreieck misst der rechte Winkel $90^\circ$, so dass $180^\circ-90^\circ=90^\circ$ für die anderen beiden Winkel übrig bleibt. Die beiden akuten Winkel eines rechten Dreiecks ergänzen sich daher. Wenn einer $31^\circ$ misst, dann der andere $90^\circ-31^\circ=59^\circ$.

In einem Dreieck $ABC$ misst der Außenwinkel bei $B$ $124^\circ$ und der Innenwinkel bei $A$ $46^\circ$. Der Innenwinkel bei $B$ bildet ein lineares Paar mit dem Außenwinkel, so dass er $180^\circ-124^\circ=56^\circ$ misst. Der Außenwinkel bei $B$ ist die Summe der Innenwinkel bei $A$ und $C$, so dass der Winkel bei $C$ $124^\circ-46^\circ=78^\circ$ misst. Als Kontrolle ist die Summe der drei Innenwinkel $46^\circ+56^\circ+78^\circ=180^\circ$.

:::

## Seitenhalbierende, Höhe und Winkelhalbierende

:::definizione{#segmenti-triangolo titolo="Drei Strecken vom selben Eckpunkt aus"}

Drei benannte Segmente beginnen von jedem Winkel eines Dreiecks. Für den Winkel $A$ des Dreiecks $ABC$ sind sie:

- **median** ist das Segment, das $A$ mit dem mittleren Punkt $M$ der gegenüberliegenden Seite verbindet $BC$.
- Die **Höhe** ist das Segment, das bei $A$ beginnt und mit der Geraden $BC$ einen rechten Winkel bildet. Der Punkt $H$, wo er ankommt, wird als **Fuß** der Höhe bezeichnet.
- Der **Winkel-Winkelhalbierende** bei $A$ trifft Seite $BC$ bei einem Punkt $D$ und die beiden Winkel $\widehat{BAD}$ und $\widehat{DAC}$ sind kongruent. Der Name Winkel zwei Sektor des Dreiecks bezieht sich auch auf das Segment $AD$.

Jedes dieser Segmente soll *bis* Seite $BC$ gezeichnet sein, das heißt, zur Seite, die es erreicht.

::grafico{assi=0 uguale=1 xmin=-1.75 xmax=5.65 ymin=-0.85 ymax=3.25 linee="-1,2.6 0,0 5,0 -1,2.6 2.5,0;-1,0 0,0;-1,0.24 -0.76,0.24 -0.76,0" segmenti="-1,2.6,-1,0" punti="-1,2.6;-1,0;0,0;2.5,0;5,0" etichette="-1.14,2.97,A;-1.06,-0.43,H;-0.03,-0.43,B;2.5,-0.43,M;5.12,-0.43,C" titolo="In diesem Dreieck verläuft $AM$ zum Mittelpunkt und die Höhe $AH$ liegt außerhalb"}

Im Dreieck in der Abbildung $BC=5$. Der Punkt $M$ ist der Mittelwert von $BC$, also $BM=MC=2{,}5$ und $AM$ Das ist der Median. Der Winkel bei $B$ ist schräg, daher trifft die senkrechte Linie aus $A$ auf die Gerade $BC$ auf die Verlängerung der Seite nach $B$, und die Höhe $AH$ liegt außerhalb des Dreiecks. Der Fuß liegt stattdessen auf der Seite $BC$, wenn die Winkel bei $B$ und $C$ akut sind. Wenn der Winkel bei $B$ ein rechter Winkel ist, fällt der Fuß mit $B$ zusammen und die Höhe ist die Bein $AB$.

Jedes Segment wird aus einer anderen Information erkannt.

- Die Gleichheit $BM=MC$, mit $M$ auf der Seite $BC$, zeigt, dass $AM$ der Median ist.
- Ein gerader Winkel zwischen dem Segment und der Geraden $BC$ zeigt die Höhe an.
- Die Gleichwertigkeit $\widehat{BAD}=\widehat{DAC}$ zwischen den Winkeln bei $A$, zeigt den Winkel-Winkelhalbierende. Die Winkel, die $AD$ mit $BC$ bei $D$ bildet, werden stattdessen verwendet, um eine Höhe zu erkennen.

:::

## Das gleichschenklige Dreieck

::::teorema{#problemi titolo="Gleich lange Seiten, Basiswinkel und Strecke von der Spitze aus"}

In einem Isoskelendreieck werden die beiden kongruenten Seiten **Beine** und die dritte Seite **Basis** genannt. Der Winkel **vertex** ist der Winkel zwischen den beiden Beinen. Die **Basiswinkel** sind die anderen beiden, deren Eckpunkte die Endpunkte der Basis sind.

Wenn im Dreieck $ABC$ $AB=AC$ ist, ist die Basis $BC$ und zwei Eigenschaften sind gültig.

- Die Grundwinkel, d.h. die Winkel bei $B$ und $C$ sind kongruent.
- Der Winkelhalbierende des Winkels an der Spitze bei $A$ ist auch der Median und die Höhe zur Basis.

Im Dreieck in der Abbildung $BC=4$ und im Winkelhalbierende $AD$ erreicht der Mittelpunkt der Basis, wobei $BD=DC=2$ einen rechten Winkel bildet.

:::dimostrazione

Zeichne den Zweiteiler des Winkels bei $A$ und rufe $D$ an, wo er Seite $BC$ trifft. Drei Gleichheiten halten in den beiden Dreiecken $ABD$ und $ACD$.

- $AB=AC$ durch Voraussetzung, das heißt, weil die Aussage sagt, so.
- $\widehat{BAD}=\widehat{DAC}$, weil $AD$ der Zweisektor ist.
- Die Seite $AD$ ist gemeinsam.

Zwischen diesen Seiten sind Winkel $\widehat{BAD}$ und $\widehat{DAC}$ enthalten, so dass wir von SAS $ABD\cong ACD$, mit $A$ entsprechend $A$, $B$ bis $C$ und $D$ bis $D$ haben. Entsprechende Elemente sind kongruent, daher

$$
\widehat{ABD}=\widehat{ACD},\qquad BD=DC,\qquad \widehat{ADB}=\widehat{ADC}.
$$

Die erste Gleichheit besagt, dass die Grundwinkel kongruent sind. $D$ ist der mittlere Punkt von $BC$, also $AD$ der mittlere. Im dritten bilden die beiden Winkel bei $D$ ein lineares Paar und so ist ihre Summe $180^\circ$. Da sie kongruent sind, misst jede Maß $\dfrac{180^\circ}{2}=90^\circ$. Segment $AD$ ist somit senkrecht zu $BC$, also die Höhe.

:::

::grafico{assi=0 uguale=1 xmin=-2.8 xmax=2.8 ymin=-0.95 ymax=3.7 linee="-2,0 2,0 0,3 -2,0;0,3 0,0;0,0.24 0.24,0.24 0.24,0;-1,-0.1 -1,0.1;1,-0.1 1,0.1" punti="0,3;-2,0;2,0;0,0" etichette="0,3.36,A;-2.14,-0.38,B;2.14,-0.38,C;0,-0.43,D" titolo="Die Winkelhalbierende $AD$ ist zugleich Höhe und Seitenhalbierende"}

::::

::::teorema{#isoscele-converso titolo="Von den Basiswinkeln zu den Seiten"}

Wenn in einem Dreieck $ABC$ die Winkel in $B$ und in $C$ kongruent sind, dann $AB=AC$. Das Dreieck ist daher Isoskelen mit Basis $BC$.

Dieses Theorem ist das Konversum des Theorems auf Basiswinkeln und wird verwendet, um ein Isoskelen-Dreieck von seinen Winkeln zu erkennen. Ein Dreieck mit den Ecken von $70^\circ$, $70^\circ$ und $40^\circ$ hat die beiden Seiten gegenüber den Ecken von $70^\circ$ kongruent.

:::dimostrazione

Das Dreieck wird mit sich selbst verglichen, gelesen mit den Eckpunkten $B$ und $C$ ausgetauscht, das heißt $ABC$ mit $ACB$. Das Symbol $\leftrightarrow$ wird mit "entspricht" gelesen. Die Korrespondenzen sind $A\leftrightarrow A$, $B\leftrightarrow C$ und $C\leftrightarrow B$.

- Seite $BC$ der ersten entspricht Seite $CB$ der zweiten. Es ist das gleiche Segment, also sind die Längen gleich.
- Der Winkel bei $B$ der ersten entspricht dem Winkel bei $C$ der zweiten. Die beiden Winkel sind durch Voraussetzung kongruent.
- Der Winkel bei $C$ der ersten entspricht dem Winkel bei $B$ der zweiten. Diese sind auch kongruent durch Voraussetzung.

Eine Seite und die beiden Winkel an ihren Endpunkten sind gleich, so ASA gibt $ABC\cong ACB$. In dieser Übereinstimmungsseite $AB$ des ersten Dreiecks entspricht Seite $AC$ des zweiten, also $AB=AC$.

:::

::::

:::esempio{titolo="Welcher Winkel kommt zweimal vor?"}

Wenn der Winkel des Scheitelpunkt $44^\circ$ misst, misst jeder Grundwinkel

$$
\frac{180^\circ-44^\circ}{2}=\frac{136^\circ}{2}=68^\circ.
$$

Ist stattdessen ein Grundwinkel von $52^\circ$ bekannt, misst der andere Grundwinkel auch $52^\circ$ und der Winkel an der Spitze misst

$$
180^\circ-2\cdot52^\circ=180^\circ-104^\circ=76^\circ.
$$

Wenn ein Winkel von $40^\circ$ eines Isoskelendreiecks bekannt ist, ohne zu wissen, welches es ist, sind die Winkel $40^\circ$, $70^\circ$, $70^\circ$, wenn dieser Winkel der Winkel und $40^\circ$, $40^\circ$, $100^\circ$ ist, wenn es ein Grundwinkel ist.

Ein Winkel an der Basis eines gleichschenkligen Dreiecks ist immer scharf. Zwei Grundwinkel von $90^\circ$ oder mehr würden mindestens $180^\circ$ hinzufügen, und ein Null- oder negatives Maß würde für den Winkel des Scheitelpunkt übrig bleiben.

:::

## Dreieck aus drei Seitenlängen konstruieren

::::teorema{#disuguaglianza titolo="Die Dreiecksungleichung"}

In jedem Dreieck ist jede Seite kleiner als die Summe der anderen beiden und größer als ihre Differenz. Diese Eigenschaft wird als die **Dreiecksungleichung** bezeichnet.

$a$ und $b$ sind die Längen von zwei Seiten, beide positiv. Eine Länge $c$ ist die dritte Seite eines Dreiecks, wenn und nur wenn

$$
|a-b|<c<a+b.
$$

Das Symbol $|a-b|$ ist der **Betrag** von $a-b$ und bezeichnet die Differenz zwischen der größeren und der kleineren Länge, zum Beispiel $|3-5|=5-3=2$. Der Ausdruck "wenn und nur wenn" bedeutet, dass das Dreieck existiert, wenn $c$ die doppelte Ungleichung erfüllt und in den anderen Fällen nicht existiert.

:::dimostrazione

Der erste Schritt ist zu zeigen, dass die Ungleichungen in einem Dreieck halten. Der kürzeste Weg zwischen zwei Punkten ist das Segment, das sie verbindet. Die Seite der Länge $c$ verbindet zwei Eckpunkte, während der Pfad zwischen den gleichen Eckpunkten, die durch den dritten Eckpunkt geht, aus den anderen beiden Seiten besteht und die Länge $a+b$ hat. Der dritte Scheitelpunkt ist von der Seite ab, so dass dieser Pfad länger ist als die Seite und $c<a+b$. Die gleiche Argumentation auf den beiden anderen Seiten ergibt $a<b+c$ und $b<a+c$. $b$ links und rechts in $a<b+c$ subtrahieren ergibt $a-b<c$ und $a$ in $b<a+c$ subtrahieren ergibt $b-a<c$. Eine der beiden Zahlen $a-b$ und $b-a$ ist $|a-b|$, also $|a-b|<c$.

Der zweite Schritt ist, zu zeigen, wie das Dreieck konstruiert ist. Zeichne ein Segment $AB$ mit der Länge $c$ und zwei Kreise, einer mit der Mitte $A$ und dem Radius $a$, der andere mit der Mitte $B$ und dem Radius $b$. Der dritte Wirbel ist ein Punkt, der den beiden Kreisen gemeinsam ist. Die Anzahl der gemeinsamen Punkte hängt von der Entfernung $c$ zwischen den Zentren ab.

- Wenn $|a-b|<c<a+b$, die Kreise an zwei Punkten kreuzen, einer in jeder Halbebene in Bezug auf Gerade $AB$. Jeder der beiden Punkte ist ein möglicher dritter Wirbel. Durch SSS sind die beiden erhaltenen Dreiecke kongruent.
- Wenn $c=a+b$ oder $c=|a-b|$, berühren die Kreise an einem einzigen Punkt, genannt der Punkt der Tangentialität, der auf Gerade $AB$ liegt. In diesem Fall ergibt sich das Ergebnis aus drei kollinearen Punkten und keinem Dreieck. Die Abbildung zeigt den Fall $a=5$, $b=3$ und $c=8=5+3$.
- In den anderen Fällen haben die Kreise keine gemeinsamen Punkte.

:::

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=8.7 ymin=-1.75 ymax=1.8 curve="5*cos(t),5*sin(t),-0.30,0.30;8+3*cos(t),3*sin(t),2.66,3.62" linee="0,0 8,0" punti="0,0;5,0;8,0" etichette="0,-0.35,A;5,-0.43,C;8,-0.35,B;2.5,0.28,5;6.5,0.28,3" titolo="Bei $AB=5+3$ berühren sich die Kreisbögen in einem Punkt auf der Verbindungsgeraden"}

::::

:::esempio{titolo="Überprüfung der Angaben"}

Zwei Seiten messen $4$ und $7$ Zentimeter. Wir haben $|4-7|=3$ und $4+7=11$, also ist die Bedingung auf der dritten Seite $3<c<11$. Die Werte von $c$ größer als $3$ und weniger als $11$ bilden einen **Intervall**, ebenfalls geschrieben $\left(3,\,11\right)$. Die Werte $3$ und $11$ sind Endpunkte des Intervalls und werden ausgeschlossen.

Längen von $5$ und $10$ Zentimetern erfüllen den Zustand. Mit $c=3$ gilt $7=4+3$. Die längste Seite würde die Summe der beiden anderen gleich, so dass die drei Punkte kollinear sein würde.

Wenn drei positive Längen bereits bekannt sind, genügt ein einziger Vergleich, der eine zwischen der größten Länge und der Summe der beiden anderen. Die Ungleichungen bei den beiden kleineren Längen sind in jedem Fall wahr, weil die rechte Seite die größte Länge enthält, die einer positiven Zahl hinzugefügt wird.

:::

## Vom Umfang zu den Seitenlängen

:::esempio{#applicazioni titolo="Die Basis von den gleich langen Schenkeln unterscheiden"}

Ein Isoskelen-Dreieck hat einen Umfang von $32\,\mathrm{cm}$ und Basis $8\,\mathrm{cm}$. $l$ sei die Länge in Zentimetern jeder der beiden Beine. Der Umfang ist die Summe der drei Seiten, also $l+l+8=32$:

$$
\begin{aligned}
2l+8&=32,\\[6pt]
2l&=32-8=24,\\[6pt]
l&=\frac{24}{2}=12.
\end{aligned}
$$

Im zweiten Schritt $8$ wird links und rechts vom gleichen Vorzeichen subtrahiert. Im dritten sind beide Seiten durch $2$ geteilt. Die Seiten sind $12$, $12$ und $8$ Zentimeter groß. Die Dreiecksungleichung ist erfüllt, denn die größte Seite überprüft $12<12+8$. Die Seite von $8\,\mathrm{cm}$ ist bekannt, dass sie die Basis ist, also gibt es nur eine Gleichung zu schreiben.

Ein anderes Isoskelendreieck hat einen Umfang von $36\,\mathrm{cm}$ und eine Seite von $10\,\mathrm{cm}$, ohne zu wissen, ob diese Seite die Basis ist. Es gibt zwei Fälle.

- Wenn die Seite von $10\,\mathrm{cm}$ ist die Basis, $2l+10=36$ gibt $2l=26$ und jedes Bein misst $l=\dfrac{36-10}{2}=13\,\mathrm{cm}$. Die Seiten sind $13$, $13$ und $10$ mit $13<13+10$.
- Wenn die Seite von $10\,\mathrm{cm}$ ein Bein ist, misst das andere Bein auch $10\,\mathrm{cm}$ und die Basis $36-10-10=16\,\mathrm{cm}$. Die Seiten sind $10$, $10$ und $16$ mit $16<10+10$.

Beide Dreifach-Takte erfüllen die Dreiecksungleichung, so dass das Problem zwei Lösungen hat. Die Dreiecksungleichung stellt fest, welche Lösungen der Gleichung einem Dreieck entsprechen, das tatsächlich konstruiert werden kann.

:::

## Einen Beweis aufbauen und überprüfen

:::esempio{#controlli titolo="Voraussetzung, Behauptung und Anwendung der Kongruenz"}

Eine **Demostribution** ist eine Argumentation, die von dem ausgeht, was bekannt ist und kommt, einen Schritt nach dem anderen, zu dem, was man fühlen will. Die **Voraussetzung** ist das, was die Aussage als bekannt. Die **Ziel** (oder Behauptung) ist das, was bewiesen werden soll. Jeder Schritt wird durch eine Voraussetzung, durch eine Definition oder durch ein Theorem bereits bewiesen gerechtfertigt.

Im Beispiel ist die Voraussetzung, dass die Segmente $AB$ und $CD$ auf zwei verschiedenen Geraden liegen und sich an Punkt $M$, also dem Mittelpunkt beider Geraden, treffen. Die Schlussfolgerung lautet $AC=BD$.

1. $M$ ist der Mittelpunkt von $AB$, also $AM=MB$ durch die Definition von Midpoint.
2. $M$ ist der Mittelpunkt von $CD$, also $CM=MD$ mit derselben Definition.
3. Die Geraden $AB$ und $CD$ kreuzen sich mit $M$. Winkel $\widehat{AMC}$ und $\widehat{BMD}$ sind Scheitelwinkel, also $\widehat{AMC}=\widehat{BMD}$.
4. Im Dreieck $AMC$ ist der Winkel $\widehat{AMC}$ zwischen den Seiten $AM$ und $CM$ enthalten. Im Dreieck $BMD$ ist der Winkel $\widehat{BMD}$ zwischen den Seiten $MB$ und $MD$ enthalten. Durch SAS haben wir $AMC\cong BMD$, mit $A$ entsprechend $B$, $M$ bis $M$ und $C$ bis $D$.
5. Die Seiten $AC$ und $BD$ verbinden entsprechende Eckpunkte, also $AC=BD$.

::grafico{assi=0 uguale=1 xmin=-2.8 xmax=2.8 ymin=-3.8 ymax=3.8 linee="-2,-1 2,1;1,-3 -1,3;-2,-1 1,-3;2,1 -1,3" punti="-2,-1;2,1;1,-3;-1,3;0,0" etichette="-2.28,-1.08,A;2.28,1.12,B;1.05,-3.43,C;-1.03,3.43,D;0.4,-0.19,M" titolo="Die beim Kongruenzsatz SWS verwendeten Winkel in $M$ sind Scheitelwinkel"}

SAS in Schritt 4 erfordert alle drei Gleichheiten der Stufen 1, 2 und 3. Wäre $M$ nur die Schnittstelle der beiden Segmente, wären die Scheitelwinkel noch kongruent, während die Gleichen $AM=MB$ und $CM=MD$ mehr Daten benötigen würden.

Bei dieser Prüfung wird Schritt für Schritt die durch die Voraussetzung gegebene Information von den Eigenschaften unterschieden, die der Beweis noch zu ermitteln hat.

:::
