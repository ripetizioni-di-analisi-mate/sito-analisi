---
titolo: "Ähnlichkeit und Strahlensätze"
sommario: "Proportionale Strecken, Strahlensätze, Ähnlichkeitssätze, einander entsprechende Seiten, Umfangs- und Flächenverhältnisse und Maßstäbe."
---

## Zuordnungen zwischen Figuren

:::definizione{#rapporto titolo="Das Ähnlichkeitsverhältnis"}
Zwei Figuren sind **ähnlich**, wenn sie dieselbe Form haben und sich höchstens in der Größe unterscheiden, wie ein Foto und seine Vergrößerung. Bei Vielecken vergleicht man **einander entsprechende** oder **zugeordnete** Winkel und Seiten. Das sind diejenigen, die in beiden Figuren dieselbe Position einnehmen. Zwei Vielecke sind ähnlich, wenn die entsprechenden Winkel **kongruent**, also gleich groß sind und die entsprechenden Seiten **proportional** sind. Das bedeutet, dass das Verhältnis einer Seitenlänge der zweiten Figur zur entsprechenden Seitenlänge der ersten Figur für alle Seitenpaare gleich ist. Diese Zahl bezeichnet man mit $k$ und nennt sie den **Ähnlichkeitsfaktor** von der ersten zur zweiten Figur. Sie ist positiv, weil sie das Verhältnis zweier Längen ist.

Wenn eine Seite von $4$ auf $10$ geht, beträgt der Skalierungsfaktor $k=\dfrac{10}{4}=\dfrac52$. Eine andere Seite mit $6$ wird dann $6\cdot\dfrac52=15$. Um von der zweiten Abbildung zur ersten zurückzukommen, wird das umgekehrte Verhältnis $\dfrac25$ verwendet, das heißt, das gegenseitige Verhältnis von $\dfrac52$, und tatsächlich $10\cdot\dfrac25=4$.

Mit $k>1$ ist die zweite Zahl eine **Vergrößerung**der ersten, und mit $k<1$ ist sie eine**Reduktion**. Bei $k=1$ sind die entsprechenden Seiten gleich, so dass die beiden ähnlichen Figuren kongruent sind, d.h. sie können genau übereinander platziert werden.
:::

:::esempio{titolo="Gleiche Winkel oder gleiche Seiten"}
Das erste Rechteck hat Seiten $2$ und $3$, und das zweite hat Seiten $2$ und $4$. Alle Winkel sind rechtwinklig, so dass die entsprechenden Winkel kongruent sind. Die kürzere Seite geht von $2$ bis $2$, mit dem Verhältnis $\dfrac22=1$, während die längere Seite von $3$ bis $4$, mit dem Verhältnis $\dfrac43$. Die beiden Verhältnisse sind unterschiedlich, so dass es keinen einzigen Faktor gibt, der das erste Rechteck in das zweite umwandelt, und die Rechtecke sind nicht ähnlich.

Umgekehrt haben ein Quadrat und ein Rhombus (viereckig mit vier gleichen Seiten) mit einem $60^\circ$ Winkel, dessen Seiten die gleiche Länge haben, alle Seitenverhältnisse gleich $1$. Ihre Winkel sind jedoch unterschiedlich, $90^\circ$ im Quadrat und $60^\circ$ und $120^\circ$ im Rhombus, so dass diese beiden Figuren sind nicht ähnlich. Bei Polygonen mit mehr als drei Seiten werden daher beide Bedingungen in der Definition überprüft.

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=9.6 ymin=-0.65 ymax=2.75 linee="0,0 3,0 3,2 0,2 0,0;5,0 9,0 9,2 5,2 5,0" etichette="1.5,-0.32,3;-0.25,1,2;7,-0.32,4;4.75,1,2" titolo="Beide Rechtecke haben gleiche Winkel und unterschiedliche Seitenverhältnisse"}
:::

## Proportionale Strecken

:::teorema{#proporzioni titolo="Reihenfolge der Glieder"}
Ein **Anteil** ist eine Gleichheit zwischen zwei Beziehungen. Es wird $a:b=c:d$ oder $\dfrac ab=\dfrac cd$ geschrieben und heißt "$a$ ist bis $b$ wie $c$ ist bis $d$", mit den Nennern $b$ und $d$ nicht Null. Die Zahlen $a$ und $d$ sind die **Extreme**und $b$ und $c$ sind die**Mittel**. Die Vervielfachung beider Seiten von $\dfrac ab=\dfrac cd$ durch $bd$ ergibt $ad=bc$, so dass der Anteil der Gleichheit zwischen dem Produkt der Extreme und dem Produkt der Mittel entspricht. Dieser Schritt wird auch **cross multiplication** genannt. Bei geometrischen Problemen sind die Längen positiv.

Wenn $\dfrac{x}{6}=\dfrac{4}{3}$, Kreuzvermehrung ergibt $3x=6\cdot4=24$, also $x=\dfrac{24}{3}=8$. Wenn ein Verhältnis umgekehrt ist, ist das andere auch umgekehrt, und zwar $\dfrac6x=\dfrac68=\dfrac34$.

Korrespondenz ist Teil der angegebenen Daten. Das Symbol $\sim$ wird "ist ähnlich" gelesen, und $\triangle$ bezeichnet ein Dreieck. In $\triangle ABC\sim\triangle DEF$ entsprechen die Eckpunkte in derselben Position, d.h. $A$ und $D$, $B$ und $E$, $C$ und $F$. $AB$ entspricht somit $DE$, $BC$ bis $EF$ und $AC$ bis $DF$.
:::

:::esempio{titolo="Die entsprechende Seite an den Eckpunkten ablesen"}
Angenommen $ABC\sim DEF$, mit $AB=4$, $BC=6$, $AC=5$ und $DE=10$. Die Reihenfolge der Buchstaben stellt fest, dass $AB$ und $DE$ entsprechende Seiten sind, so
$$
k=\frac{DE}{AB}=\frac{10}{4}=\frac52.
$$
Die anderen Seiten des zweiten Dreiecks werden durch Multiplikation der entsprechenden Seiten des ersten mit $k$ erhalten:
$$
EF=\frac52\cdot6=15,\qquad DF=\frac52\cdot5=\frac{25}{2}.
$$
In umgekehrter Richtung, vom zweiten Dreieck zum ersten, sind alle Verhältnisse gleich $\dfrac25$:
$$
\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}=\frac25.
$$
Die Berechnung beginnt mit zwei Paaren entsprechender Seiten, die aus den Namen der Dreiecke gelesen werden, und erst dann werden die Zahlen ersetzt.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=16 ymin=-0.75 ymax=13.2 linee="0,0 4,0 0.625,4.960783708 0,0;5.3,0 15.3,0 6.8625,12.40195927 5.3,0" etichette="-0.21,-0.31,A;4.19,-0.31,B;0.56,5.27,C;5.11,-0.31,D;15.56,-0.31,E;6.76,12.72,F" titolo="Zuordnung der Seiten"}
:::

:::osservazione{titolo="Alle Brüche im selben Schritt umkehren"}
Bei zwei positiven entsprechenden Längen ist das umgekehrte Verhältnis das Gegenstück der Vorwärts-Richtung. Von $\dfrac{DE}{AB}=\dfrac{EF}{BC}$, die beide Brüche umkehren, folgt also dieser $\dfrac{AB}{DE}=\dfrac{BC}{EF}$. Mit $AB=4$, $DE=10$, $BC=6$ und $EF=15$ sind beide Brüche in erster Richtung gleich $\dfrac52$ und beide in umgekehrter Richtung gleich $\dfrac25$. Wenn die Richtungen in einem Vergleich gemischt werden, wird die Gleichheit $\dfrac{DE}{AB}=\dfrac{BC}{EF}$, das heißt $\dfrac52=\dfrac25$, was falsch ist. Der Faktor von der kleinen Figur bis zur großen und der Faktor von der großen Figur bis zur kleinen beschreibt tatsächlich zwei verschiedene Transformationen, eine Erweiterung und eine Reduktion.
:::

## Ähnlichkeitskriterien für Dreiecke

:::teorema{#criteri titolo="Drei Wege zum Erkennen der Ähnlichkeit"}
Für Dreiecke reichen weniger Bedingungen als die in der Definition. Zwei Dreiecke sind ähnlich, wenn eine der folgenden drei Bedingungen gilt.
- **Erstes Kriterium (zwei Ecken).** Zwei passende Ecken sind kongruent. Dann ist auch das dritte Paar kongruent, da die Winkel jedes Dreiecks bis zu $180^\circ$ addieren.
- **Nach Kriterium (LAL, zwei Seiten und der Winkel enthalten).** Zwei entsprechende Seiten sind proportional und der Winkel *einschließlich* zwischen ihnen, das heißt der Winkel, der diese beiden Seiten als Seiten hat, ist kongruent.
- **Drittes Kriterium (LLL, drei Seiten).** Die drei entsprechenden Seiten sind proportional.

Dreiecke mit Seiten $3$, $4$, $5$ und $6$, $8$, $10$ sind nach dem dritten Kriterium ähnlich, weil
$$
\frac63=\frac84=\frac{10}{5}=2,
$$
und der Skalierungsfaktor ist $2$. Drei Längen sind die Seiten eines Dreiecks, wenn das größte weniger als die Summe der beiden anderen ist (die **Dreiecksungleichung**), wie es bei $10<6+8$ der Fall ist.

Ein einziger kongruenter Winkel bestimmt keine Form, also braucht man eine andere Zahl von Kriterien. Im zweiten Kriterium liegt der Winkel zwischen den beiden Seiten, deren Verhältnis bekannt ist.
:::

:::dimostrazione{titolo="Die Kriterien auf Kongruenz zurückführen"}
Die Idee ist, eines der beiden Dreiecke zu vergrößern oder zu reduzieren, bis ein Paar der entsprechenden Seiten die gleiche Länge hat, und dann einen Kongruenztest zu verwenden. Das Werkzeug ist die **Dilation** mit Mitte $O$ und Faktor $k$, die jeden Punkt $X$ auf den Punkt $X'$ auf Strahl $OX$ mit $OX'=k\cdot OX$ sendet. Wenn ein Punkt $3$ Einheiten rechts und $2$ über $O$ befindet, dann ist sein Bild $3k$ Einheiten rechts und $2k$ über $O$. Daher hält jedes Strecke seine Richtung und hat seine Länge mit $k$ multipliziert, und so bleiben Winkelmaße gleich.

Die Übereinstimmungstests für Dreiecke sind SAS (zwei Seiten und der mitgelieferte Winkel), ASA (eine Seite und die beiden Winkel an ihren Endpunkten) und SSS (drei Seiten), wo S für Seite steht und A für Winkel.
- Wenn zwei Winkel übereinstimmen, dann auch der dritte. Nach der Gleichsetzung zweier entsprechender Seiten mit einer Dilatation sind die Winkel an ihren Endpunkten gleich und ASA gilt.
- Wenn zwei gleiche Verhältnisse und der enthaltene Winkel bekannt sind, so ist die Dilatation mit dem Faktor gleich diesem Verhältnis, und der Winkel zwischen ihnen bleibt kongruent, so SAS gilt.
- Mit drei gleichen Verhältnissen macht die Dilation alle entsprechenden Seiten gleich und SSS gilt.

In jedem Fall ist das erweiterte Dreieck dem ersten ähnlich und kongruent zum zweiten, so dass die beiden ursprünglichen Dreiecke ähnlich sind.
:::

:::attenzione{titolo="Der Winkel muss zwischen den beiden gegebenen Seiten liegen"}
Von Punkt $A$ geht ein Halb gerader Teil, der in $C_1$ und $C_2$ den Umfang der Mitte $B$ und des Radius $\sqrt{13}$ (Quadratwurzel von $13$) trifft. Jeder Punkt des Kreises ist in der Entfernung $\sqrt{13}$ vom Zentrum, also $BC_1=BC_2=\sqrt{13}$. Im Diagramm, $AB=5$, $AC_1=2$ und $AC_2=6$. Dreiecke $ABC_1$ und $ABC_2$ haben daher dieselbe Seite $AB$, dieselbe Seite der Länge $\sqrt{13}$ und denselben Winkel bei $A$.

Der Winkel bei $A$ ist weder zwischen den Seiten $AB$ und $BC_1$ noch zwischen $AB$ und $BC_2$ enthalten, da diese Seiten bei $B$ zusammentreffen. Das zweite Kriterium gilt daher nicht, und die beiden Dreiecke haben auch unterschiedliche Formen. Die Seiten des ersten Dreiecks sind $2$, $\sqrt{13}\approx3{,}61$ und $5$, die Seiten des zweiten sind $\sqrt{13}$, $5$ und $6$. Das Verhältnis zwischen den größeren Seiten beträgt $\dfrac65=1{,}2$, das Verhältnis zwischen den kleineren Seiten ist $\dfrac{\sqrt{13}}{2}\approx1{,}80$, so dass die Seiten nicht proportional sind und die beiden Abbildungen nicht ähnlich sind.

::grafico{assi=0 uguale=1 legenda=0 xmin=-0.7 xmax=9.1 ymin=-3.9 ymax=4.55 linee="0,0 5,0 4.8,3.6 0,0;5,0 1.6,1.2" curve="5+sqrt(13)*cos(t),sqrt(13)*sin(t),0,6.2831853072" punti="0,0;5,0;1.6,1.2;4.8,3.6" etichette="-0.23,-0.29,A;5.16,-0.28,B;1.49,1.61,C₁;4.69,3.96,C₂" titolo="Gleiche Längen zweier Seiten und gleicher nicht eingeschlossener Winkel, aber zwei verschiedene Dreiecke"}
:::

## Die Strahlensätze

:::teorema{#talete titolo="Parallelen und Schnittgeraden"}
Ein **Bündel paralleler Geraden** ist eine Reihe paralleler Geraden untereinander, und eine **quer** ist eine Gerade, die alle schneidet. Das **Intercept-Theorem** besagt, dass eine Familie von parallelen Geraden zwei Quergänge in proportionale korrespondierende Strecken schneidet. Wenn die parallelen Geraden die erste Transversale bei $A,B,C$ und die zweite bei den entsprechenden Punkten $A',B',C'$ (siehe „$A$ Grundlinien" usw.) erreichen, dann
$$
\frac{AB}{BC}=\frac{A'B'}{B'C'}.
$$
Mit den Strecken $AB=2$, $BC=3$, und $A'B'=6$ erhalten wir $\dfrac23=\dfrac{6}{B'C'}$, also $2\cdot B'C'=18$ und $B'C'=9$.

Entsprechende Strecken werden durch die gleichen Paare von parallelen Geraden bestimmt: $AB$ und $A'B'$ liegen zwischen der ersten und der zweiten, und $BC$ und $B'C'$ zwischen der zweiten und der dritten. Wenn ein ganzes Strecke mit einem Teil auf einem Querfeld verglichen wird, wird der gleiche Vergleich auf dem anderen gemacht, das heißt, $\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}$. Mit den Zahlen oben sind beide Verhältnisse gleich $\dfrac25$, weil $AC=2+3=5$ und $A'C'=6+9=15$.

In einem Dreieck teilt eine Gerade parallel zur einen Seite die anderen beiden in proportionale Teile. Dies ist der Fall am häufigsten in den Übungen verwendet.
:::

:::dimostrazione{titolo="Abstände zwischen Parallelen und Längen auf den Schnittgeraden"}
Die Idee ist, jedes Strecke mit der Breite des Streifens zu vergleichen, den es überquert. $h_1$ und $h_2$ seien die Entfernungen zwischen den ersten beiden und zwischen den letzten beiden parallelen Geraden, die senkrecht zu den Geraden gemessen werden. Auf einem schrägen Querfeldzug sind die beiden aufeinanderfolgenden Strecken die Hypotenusen von zwei rechtwinkligen Dreiecken mit einer Kathete senkrecht zu den parallelen Geraden, der Länge $h_1$ im ersten Streifen und $h_2$ im zweiten. Der akute Winkel zwischen den transversalen und den parallelen Geraden ist in beiden Streifen gleich, da alle parallelen Geraden die gleiche Richtung haben. Die beiden rechtwinkligen Dreiecke sind daher durch das erste Kriterium ähnlich, und so $\dfrac{AB}{BC}=\dfrac{h_1}{h_2}$.

Die gleiche Berechnung auf der anderen Querseite ergibt $\dfrac{A'B'}{B'C'}=\dfrac{h_1}{h_2}$, auch wenn es anders schräg. Auf einer senkrechten Querschiene haben die Strecken direkt die Längen $h_1$ und $h_2$. In jedem Fall hängt das Verhältnis der beiden Strecken auf einem Querfeld nur von den Abständen zwischen den parallelen Geraden ab, so dass es auf allen Querfeldern gleich ist.
:::

:::esempio{titolo="Verhältnis zwischen Gesamtstrecke und Teilstrecke"}

Auf der ersten Transversale, $AB=3$ und $BC=6$. Auf der zweiten, $A\prime B\prime=5$. Die Kreuzvervielfachung des Anteils des Achsenabschnittsatzes ergibt $AB\cdot B\prime C\prime=BC\cdot A\prime B\prime$ und, dividieren durch $AB\cdot BC$, $\dfrac{A\prime B\prime}{AB}=\dfrac{B\prime C\prime}{BC}$. Jedes Strecke auf der zweiten Transversale ist also das entsprechende auf der ersten multipliziert mit der gleichen Zahl $\dfrac{A\prime B\prime}{AB}=\dfrac53$. Das gesamte Strecke $AC$ misst $3+6=9$, das entsprechende ganze Strecke misst $15$. Das Subtrahieren des bekannten Segments $A\prime B\prime$ ergibt das verbleibende Segment, $B\prime C\prime=10$.

$$
\begin{aligned}
A\prime C\prime&=\frac53(3+6)=15 \\[5pt]
B\prime C\prime&=15-5=10
\end{aligned}
$$

Im Diagramm sind die drei parallelen Geraden horizontal, die erste transversal ist vertikal, und die zweite ist schräg.

::grafico{assi=0 uguale=1 linee="-0.6,0 14,0;-0.6,3 14,3;-0.6,9 14,9;0,0 0,9;1,0 13,9" punti="0,0,pieno,A;0,3,pieno,B;0,9,pieno,C;1,0;5,3;13,9" etichette="1,-0.45,A';5.22,2.6,B';13.24,9.36,C'" xmin=-1 xmax=14.6 ymin=-1 ymax=10 titolo="Die drei Parallelen bestimmen auf beiden Schnittgeraden dieselbe Reihenfolge von Strecken"}
:::

## Eine Parallele zur Grundseite

:::teorema{#parallela titolo="Ineinanderliegende Dreiecke"}
Im Dreieck $ABC$ liegt Punkt $D$ auf der Seite $AB$, Punkt $E$ auf der Seite $AC$ und $DE\parallel BC$, wo das Symbol $\parallel$ "gleichwertig" steht. Dann sind $ADE$ und $ABC$ ähnlich. Tatsächlich teilen sie den Winkel bei $A$. Darüber hinaus durchquert die Gerade $AB$ die parallelen Geraden $DE$ und $BC$, so dass Winkel $\angle ADE$ und $\angle ABC$ kongruent sind, da sie entsprechende Winkel sind, die durch zwei parallele Geraden und eine transversale gebildet werden. Durch das erste Kriterium sind die Dreiecke ähnlich.

Daraus folgt, dass
$$
\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}.
$$
Wenn $AD=3$, $AB=9$ und $BC=12$, das Verhältnis ist $\dfrac{AD}{AB}=\dfrac39=\dfrac13$, also $DE=\dfrac13\cdot12=4$.

::grafico{assi=0 uguale=1 linee="0,0 12,0 0,9 0,0;0,6 4,6" punti="0,9,pieno,A;0,0,pieno,B;12,0,pieno,C;0,6,pieno,D;4,6,pieno,E" xmin=-1 xmax=13 ymin=-1 ymax=10 titolo="Die Parallele $DE$ erzeugt zwei ähnliche Dreiecke"}

Das Verhältnis der Strecken des kleinen Dreiecks zu denen des großen Dreiecks ist für alle drei Seiten gleich. Der Nenner ist die ganze Seite $AB$ des großen Dreiecks. Die Strecke $DB$ ist nur der Teil von $AB$ außerhalb des kleinen Dreiecks und ist nicht eine Seite eines der beiden Dreiecke.
:::

:::esempio{titolo="Beim Vergleich mit der ganzen Seite ändert sich der Nenner"}
Wenn $\dfrac{AD}{DB}=\dfrac23$, Seite $AB$ in gleiche Teile der Länge $t$ unterteilt ist, so dass $AD$ $2$ davon und $DB$ $3$ enthält. Also $AD=2t$, $DB=3t$ und $AB=5t$. Das Verhältnis des kleinen Dreiecks zum großen ist $\dfrac{AD}{AB}=\dfrac{2t}{5t}=\dfrac25$. Mit $DE\parallel BC$ und $BC=15$ hat man $DE=\dfrac25\cdot15=6$. Auf der anderen Seite $\dfrac{AE}{AC}=\dfrac25$ und $\dfrac{AE}{EC}=\dfrac23$. Das erste Verhältnis vergleicht die beiden Dreiecke, das zweite die beiden Teile der gleichen Seite.
:::

:::esempio{titolo="Ein Abschnitt nahe der Parallelen kann ein anderes Verhältnis ergeben"}
Im gezeigten Dreieck teilt Punkt $D$ $AB$ mit $\dfrac{AD}{AB}=\dfrac13$. $AC$, Punkt $E$, ergibt ein Drittel des Weges von $A$ $DE\parallel BC$. Es bewegt sich $E$ zu einem neuen Punkt $F$ mit $\dfrac{AF}{AC}=\dfrac5{12}$. Die Verhältnisse werden anders, weil $\dfrac13=\dfrac4{12}$ anders ist als $\dfrac5{12}$. Strecke $DF$ sieht im Vergleich zu $DE$ nur leicht geneigt aus. Wenn es parallel zu $BC$ wäre, würde das verschachtelte Dreieckstheorem $\dfrac{AF}{AC}=\dfrac{AD}{AB}$ geben, also $DF$ ist nicht parallel zu $BC$. Die Tatsache, dass die Punkte auf den Seiten liegen, garantiert nicht allein, dass die gebildeten Dreiecke ähnlich sind.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=13 ymin=-0.7 ymax=9.85 linee="0,0 12,0 0,9 0,0;0,6 4,6" segmenti="0,6,5,5.25" punti="0,9;0,0;12,0;0,6;4,6;5,5.25" etichette="-0.25,9.29,A;-0.25,-0.31,B;12.24,-0.32,C;-0.26,6.23,D;4.38,6.31,E;5.28,5.56,F" titolo="DE ist parallel zur Grundseite. DF verbindet Punkte mit unterschiedlichen Teilungsverhältnissen auf den Seiten"}
:::

:::dimostrazione{titolo="Wann die Verhältnisse Parallelität garantieren"}
Der umgekehrte Satz besagt, dass gleiche Verhältnisse auf beiden Seiten Parallelität garantieren. $D$ in $AB$ und $E$ in $AC$ liegen lassen, mit $\dfrac{AD}{AB}=\dfrac{AE}{AC}$. Für $D$ wird die Parallele zu $BC$ gezogen und mit $E_0$ wird der Schnitt mit $AC$ angezeigt. Durch das direkte Theorem $\dfrac{AE_0}{AC}=\dfrac{AD}{AB}$, also $\dfrac{AE_0}{AC}=\dfrac{AE}{AC}$ und damit $AE_0=AE$. Die beiden Punkte liegen auf dem gleichen Strahl von $A$ im gleichen Abstand von $A$, also $E_0=E$. $DE$ ist also parallel zu $BC$. Wenn sich stattdessen die Verhältnisse unterscheiden, ist Parallelismus unmöglich, weil eine Parallellinie gleiche Verhältnisse durch das direkte Theorem ergeben würde.
:::

## Umfänge und Höhen

:::teorema{#perimetri titolo="Längenverhältnisse"}
Alle entsprechenden Längen in ähnlichen Zahlen werden mit $k$ multipliziert. Dies gilt für:
- Seiten,
- **Höhen**, wobei die Höhe zu einer Seite die Strecke ist, das vom gegenüberliegenden Winkel senkrecht zur Geraden dieser Seite gezogen wird;
- **Median**, wobei der Median zu einer Seite die Strecke ist, das den Mittelpunkt dieser Seite zum gegenüberliegenden Scheitelpunkt verbindet;
- **Perimeter**, das heißt, die Summen der Seiten.

Wenn die Seiten mit $3$ multipliziert werden, wird auch ihre Summe mit $3$ multipliziert. Ein Dreieck mit einem Umfang von $14$ hat also ein ähnliches mit einem Umfang von $3\cdot14=42$.

Eine kohärente Korrespondenz schließt auch die gegensätzlichen Eckpunkttreffen mit den genannten Grundlagen zusammen. Die Höhe einer Seite entspricht der Höhe der entsprechenden Seite des anderen Dreiecks, die aus dem entsprechenden Scheitelpunkt gezogen wird.
:::

:::dimostrazione{titolo="Entsprechende Umfänge, Höhen und Projektionen"}
Jede Seite des zweiten Polygons ist $k$ mal die entsprechende Seite im ersten. Für ein Dreieck mit Seiten $a$, $b$, $c$, die Seiten des ähnlichen Dreiecks sind $ka$, $kb$, $kc$, und fügen sie
$$
P_2=ka+kb+kc=k(a+b+c)=kP_1.
$$
Die gleiche Dilatation bewahrt Winkel, so dass sie eine Gerade senkrecht zu einer Seite zur Geraden senkrecht zur entsprechenden Seite durch den entsprechenden Scheitelpunkt sendet. Die Höhe und die **Projektionen**auf die entsprechenden Seiten werden daher mit $k$ multipliziert; eine Projektion ist die Strecke von einem Endpunkt der Seite bis zum**Fuß** der Höhe, der Punkt, an dem die Höhe die Gerade der Seite trifft. Dies gilt auch, wenn der Fuß der Höhe auf der Verlängerung der Seite liegt, wie in stumpfen Dreiecken. Die Dilatation multipliziert auch die beiden Hälften einer Seite um $k$, so dass sie den Mittelpunkt zum Mittelpunkt der entsprechenden Seite sendet, und die Medianwerte werden auch mit $k$ multipliziert.
:::

## Projektionen im rechtwinkligen Dreieck

:::teorema{#proiezioni titolo="Projektionen der Katheten auf die Hypotenuse"}
Im Dreieck $ABC$ mit einem rechten Winkel bei $A$, Seite $BC$, gegenüber dem rechten Winkel, ist die **Hypotenuse**, und $AB$, $AC$ sind die **Katheten**. $H$ sei der Fuß des Senkrechten von $A$ bis $BC$. Die Längen $BH$ und $CH$ sind die Projektionen der Katheten $AB$ und $AC$ auf die Hypotenuse.

Dreiecke $ABH$ und $CBA$ sind durch das erste Kriterium ähnlich, weil sie den Winkel bei $B$ teilen und rechte Winkel bei $H$ und bei $A$ haben. In dieser Korrespondenz entspricht $BH$ $BA$, und $AB$ $CB$. Ähnlich verhält es sich mit $ACH\sim BCA$, mit dem gemeinsamen Winkel bei $C$. Die beiden Korrespondenzen geben

$$
\frac{BH}{AB}=\frac{AB}{BC},\qquad
\frac{CH}{AC}=\frac{AC}{BC}.
$$

Kreuzvermehrung gibt $AB^2=BH\cdot BC$ und $AC^2=CH\cdot BC$, das Euklid ist der erste Satz. Die erste Gleichheit durch die zweite zu dividieren, der gemeinsame Faktor $BC$ storniert und wir sind mit
$$
\frac{BH}{CH}=\frac{AB^2}{AC^2}.
$$

Wenn $AB=6$, $AC=8$ und $BC=10$, die Projektionen sind $BH=\dfrac{36}{10}=3{,}6$ und $CH=\dfrac{64}{10}=6{,}4$. Sie addieren zu $10$, die Hypotenuse, und ihr Verhältnis ist $\dfrac{36}{64}=\dfrac9{16}$, während das Verhältnis der Katheten ist $\dfrac68=\dfrac34$. Tatsächlich gilt $\left(\dfrac34\right)^2=\dfrac9{16}$.

::grafico{assi=0 uguale=1 xmin=-0.75 xmax=10.8 ymin=-0.65 ymax=5.75 linee="0,0 10,0 3.6,4.8 0,0;3.6,0.28 3.88,0.28 3.88,0" segmenti="3.6,0,3.6,4.8" punti="0,0;10,0;3.6,4.8;3.6,0" etichette="-0.22,-0.31,B;10.22,-0.31,C;3.55,5.16,A;3.57,-0.35,H;1.78,0.29,3.6;7.1,0.29,6.4" titolo="Die Kathetenprojektionen ergeben zusammen die Hypotenuse"}
:::

:::osservazione
Die Argumentation funktioniert auch rückwärts. Wenn $\dfrac{BH}{CH}=\dfrac49$, das Verhältnis $\dfrac{AB}{AC}$ die positive Quadratwurzel $\sqrt{\dfrac49}=\dfrac23$ ist. Wenn die Hypotenuse $13$ ist, sind die Projektionen $4$ und $9$, weil sie im Verhältnis $\dfrac49$ sein müssen und ihre Summe $4+9=13$ betragen muss. Die Kathetenlängen folgen dann aus Euklids erstem Satz:
$$
AB=\sqrt{13\cdot4}=\sqrt{52},\qquad AC=\sqrt{13\cdot9}=\sqrt{117}.
$$
Das Verhältnis $\dfrac49$ vergleicht zwei Strecken desselben Dreiecks und ist das Quadrat von $\dfrac{AB}{AC}$. Der Skalierungsfaktor hingegen vergleicht zwei verschiedene Zahlen.
:::

## Flächenverhältnisse

:::teorema{#aree titolo="Das Quadrat des Verhältnisses"}
Das Verhältnis der Flächen ähnlicher Zahlen ist $k^2$. Ein Grunddreieck $b$ und Höhe $h$ hat $A_1=\dfrac{bh}{2}$. In dem ähnlichen Dreieck werden sowohl die Basis als auch die Höhe mit $k$ multipliziert, so dass
$$
A_2=\frac{(kb)(kh)}2=k^2A_1.
$$
Das gleiche Ergebnis gilt für ähnliche Polygone, indem sie in Dreiecke zerfallen, weil jedes Dreieck seine Fläche mit $k^2$ multipliziert hat und ebenso ihre Summe.

Mit einem Längenverhältnis von $3$ wird eine Fläche von $8$ zu $3^2\cdot8=72$. Wenn das Flächenverhältnis $25$ ist, das heißt, $k^2=25$, ist das Längenverhältnis $k=\sqrt{25}=5$. Wir nehmen die positive Quadratwurzel des Flächenverhältnisses, weil $k$ ein Verhältnis von Längen ist.

Im Diagramm ist das Längenverhältnis $2$ und die Bereiche gehen von $2$ bis $8$, d.h. sie werden mit $2^2=4$ multipliziert.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1;4,0 8,0 8,2 4,2" xmin=-1 xmax=9 ymin=-1 ymax=3 titolo="Beim Längenverhältnis $2$ betragen die Rechteckflächen $2$ und $8$"}
:::

:::esempio{titolo="Flächeninhalt des verbleibenden Teils"}

Eine Parallele zur Seite $BC$ schneidet das Dreieck $ADE$ aus einem Dreieck $ABC$ von Fläche $45$. Wenn $\dfrac{AD}{AB}=\dfrac23$, die beiden Dreiecke sind ähnlich mit dem Verhältnis $\dfrac23$ und die Fläche von $ADE$ ist $\left(\dfrac23\right)^2\cdot45=\dfrac49\cdot45=20$. **trapez** $DBCE$, d.h. das Viereck mit den beiden parallelen Seiten $DE$ und $BC$, nimmt den Teil der Fläche $45-20=25$. Das Quadrat des Verhältnisses gilt für die beiden ähnlichen Dreiecke, während die Fläche des Trapezes durch Subtraktion gefunden wird.

::grafico{assi=0 uguale=1 poligoni="0,0 10,0 7,3 0.3333,3" linee="0,0 10,0 1,9 0,0;0.3333,3 7,3" punti="1,9,pieno,A;0,0,pieno,B;10,0,pieno,C;0.3333,3,pieno,D;7,3,pieno,E" xmin=-1 xmax=11 ymin=-1 ymax=10 titolo="Das Trapez ist der Teil des großen Dreiecks unter der parallelen Strecke"}
:::

:::esempio{titolo="Gegenseitige Kontrolle von Flächeninhalt und Umfang"}
Wenn zwei ähnliche Zahlen Umfang $28$ und $42$ haben, ist der Längenfaktor von der ersten bis zur zweiten $\dfrac{42}{28}=\dfrac32$. Für eine erste Fläche von $40$ ist die neue Fläche $\left(\dfrac32\right)^2\cdot40=\dfrac94\cdot40=90$. In umgekehrter Richtung kehrt der Perimeter auf $28$ durch Faktor $\dfrac23$ zurück und das Gebiet auf $40$ durch Faktor $\left(\dfrac23\right)^2=\dfrac49$. Diese Abzüge verwenden die gegebene Ähnlichkeit. Zwei beliebige Figuren mit dem gleichen Bereich können unterschiedliche Formen und Umfang haben. Zum Beispiel haben ein Rechteck mit Seiten $2$ und $8$ und ein Quadrat mit Seiten $4$ beide Fläche $16$, aber Umfang $20$ und $16$.
:::

:::esempio{titolo="Wenn der Flächeninhalt des Trapezes gegeben ist"}
Wenn $k=\dfrac{AD}{AB}$ für verschachtelte Dreiecke mit $DE\parallel BC$, das kleine Dreieck den Bruch $k^2$ des ursprünglichen Bereichs und das trapezoid den restlichen Bruch $1-k^2$ besetzt. Wenn $k=\dfrac23$, dieser Anteil $1-\dfrac49=\dfrac59$ beträgt. Wenn das Trapez $50$ hat, dann entspricht $\dfrac59$ der Fläche des gesamten Dreiecks $50$, also hat das ganze Dreieck die Fläche $50\cdot\dfrac95=90$ und das abgeschnittene Dreieck die Fläche $90-50=40$. Als Scheck, $\dfrac{40}{90}=\dfrac49$.
:::

## Maßstäbe und Anwendungen

:::osservazione{#scale titolo="Kartenlängen und tatsächliche Längen"}
Eine **Skala** $1:N$, die "eins bis $N$" lautet, bedeutet, dass eine Länge auf der Darstellung $\dfrac1N$ der entsprechenden reellen Länge beträgt, wobei die beiden Längen in der gleichen Einheit ausgedrückt sind. Also gilt $l_{\mathrm{reale}}=N\cdot l_{\mathrm{carta}}$.

Im Maßstab $1:200$ repräsentiert eine Strecke von $3\,\mathrm{cm}$ $200\cdot3=600\,\mathrm{cm}$, das heißt $6\,\mathrm m$, weil $1\,\mathrm m=100\,\mathrm{cm}$. Die Zeichnung und Realität sind ähnliche Zahlen mit dem Verhältnis $N$, also sind die Flächen im Verhältnis $1:N^2$ und die Umwandlung einer Fläche verwendet das Quadrat des Faktors.

Ähnlichkeit wird auch für indirekte Messungen verwendet, d.h., eine Länge zu finden, ohne sie direkt zu messen. Mit parallelen Sonnenstrahlen und ebenem Boden bilden die Höhe eines vertikalen Objekts und sein Schatten ein rechter Dreieck ähnlich dem, das durch ein Objekt bekannter Höhe gebildet wird.
:::

:::esempio{titolo="Von Zentimetern im Grundriss zu Quadratmetern"}
Auf der Skala $1:500$ steht jeder Zentimeter auf dem Plan $500\,\mathrm{cm}=5\,\mathrm m$. Ein ein Zentimeter großes Quadrat auf der Zeichnung stellt also ein echtes Quadrat mit Seiten $5\,\mathrm m$ und Fläche $5\cdot5=25\,\mathrm{m}^2$ dar. Wenn eine Region auf der Pflanze $3{,}2\,\mathrm{cm}^2$ besetzt, die reale Region $3{,}2\cdot25=80\,\mathrm{m}^2$. Das gleiche Ergebnis wird mit der Skala zwischen Flächen in Quadratzentimetern, $1:500^2$, die gibt $3{,}2\cdot250\,000=800\,000\,\mathrm{cm}^2$. Da $1\,\mathrm{m}^2=100\cdot100\,\mathrm{cm}^2$, am Ende durch $100^2$ dividiert, ergibt $80\,\mathrm{m}^2$.
:::

:::esempio{titolo="Gleichzeitig gemessene Schatten"}
Eine vertikale Stange von $1{,}5\,\mathrm m$ ist ein horizontaler Schatten von $2\,\mathrm m$. Im gleichen Moment wirft ein senkrechter Baum auf dem gleichen Boden einen Schatten von Länge $6\,\mathrm m$. Jedes Objekt bildet mit seinem Schatten und dem Sonnenstrahl durch seine Spitze ein rechtwinkliges Dreieck, weil die Vertikalen senkrecht zum Boden sind. Die parallelen Strahlen bilden den gleichen akuten Winkel mit dem Boden, so dass die Dreiecke durch das erste Kriterium ähnlich sind. Das Verhältnis der Schatten beträgt $\dfrac62=3$, also sind auch die Höhen im Verhältnis $3$ und der Baum ist $1{,}5\cdot3=4{,}5\,\mathrm m$ hoch.

::grafico{assi=0 uguale=1 xmin=-0.86 xmax=11.8 ymin=-0.7 ymax=5.4 linee="0,0 11.5,0;0.5,0 0.5,1.5 2.5,0;4.7,0 4.7,4.5 10.7,0;0.5,0.2 0.7,0.2 0.7,0;4.7,0.22 4.92,0.22 4.92,0" etichette="0.15,0.84,1.5;1.5,-0.34,2;4.33,2.28,4.5;7.7,-0.34,6" titolo="Die schrägen Strahlen sind parallel und die Höhen stehen senkrecht zum Boden"}
:::

:::attenzione
Die Schattendreiecke sind ähnlich, wenn die Objekte vertikal sind, die Schatten gleichzeitig und in derselben Richtung gemessen werden und sie mit derselben Neigung auf den Boden fallen. Wenn der Pol kippt, ändert sich der Winkel am Grund, und wenn die Schatten auf Oberflächen mit unterschiedlichen Neigungen fallen, ändert sich der Winkel zwischen Strahl und Boden, so dass die Messungen nicht zwei ähnliche Dreiecke bilden müssen. Für eine Papierskala wird der Faktor durch die Darstellung festgelegt. Die Einheiten werden zunächst umgerechnet, dann $N$ für Längen und $N^2$ für Flächen.
:::
