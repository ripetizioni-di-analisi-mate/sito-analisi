---
titolo: "Parallele Geraden und Vierecke"
sommario: "Winkel an Parallelen und einer Schnittgeraden, Parallelogramme, Rechtecke, Rauten, Quadrate und Trapeze. Eigenschaften, Erkennungsmerkmale und Aufgaben zu Seiten und Winkeln."
---

## Parallelen mit einer Schnittgeraden

:::definizione{#concetti titolo="Die Lage der Winkel erkennen"}
In der euklidischen Ebene, die du aus dem Geometrieunterricht kennst, heißen zwei verschiedene Geraden **parallel**, wenn sie keinen gemeinsamen Punkt haben. Sind die Geraden $r$ und $s$ parallel, schreibt man $r\parallel s$. Das liest man als „$r$ ist parallel zu $s$“.

Eine **traversale** ist eine dritte Gerade, die beide Geraden schneidet. Der Punkt, an dem die Transversale eine der beiden Geraden schneidet, wird als Schnittpunkt bezeichnet. An jedem Schnittpunkt werden vier Winkel gebildet, so dass es insgesamt acht Winkel gibt.

Die Winkel werden paarweise verglichen, einer am ersten Schnittpunkt und einer am zweiten. Der Name des Paares hängt von der Position der beiden Winkel ab.

- Zwei **korrespondierende Winkel** haben die gleiche Position an den beiden Schnittpunkten. Zum Beispiel sind beide über ihre eigene Linie und rechts vom Querfeldein.
- Zwei **alternate Innenwinkel** liegen zwischen den beiden Geraden und auf den gegenüberliegenden Seiten des Querfeldes.
- Zwei **gleiche Innenwinkel** liegen zwischen den beiden Geraden und auf der gleichen Seite des Querfeldes.

Die Position relativ zu den Geraden und das Querfeld identifiziert daher das Paar.

In der Abbildung bezeichnen die griechischen Buchstaben $\alpha$ (alpha) und $\beta$ (beta) zwei Winkel. Winkel $\alpha$ ist über der Geraden $r$ und rechts vom Querfeld, und Winkel $\beta$ ist über der Geraden $s$ und rechts vom Querfeld, so dass die beiden Winkel entsprechende Winkel sind. Zwei Winkel mit dem gleichen Maß werden **kongruent** genannt. Wenn $r\parallel s$, Winkel $\alpha$ und $\beta$ sind kongruent durch das Theorem auf Gleichheiten und Summen.

::grafico{assi=0 uguale=1 xmin=-2 xmax=5 ymin=-2 ymax=4 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-1,-1 3,3" punti="0,0;2,2" etichette="0.7,0.25,α;2.7,2.25,β;-1.2,0.25,r;-1.2,2.25,s" titolo="Für $r\parallel s$ sind die Stufenwinkel $\alpha$ und $\beta$ gleich groß"}
:::

:::esempio{titolo="Dieselbe Schnittgerade, zwei verschiedene Paare"}
Ein Winkel ist **akut**, wenn er weniger als $90^\circ$ misst, **rechts**, wenn er $90^\circ$ misst, und **obtuse**, wenn er mehr als $90^\circ$ und weniger als $180^\circ$ misst. In den beiden Figuren sind die horizontalen Geradenn parallel und die Transversale trifft sie bei $A$ und bei $B$ mit einer Steigung von $45^\circ$.

Die erste Figur markiert den akuten Innenwinkel bei $A$, rechts vom Querfeld und den akuten Innenwinkel bei $B$ nach links. Die beiden Winkel liegen zwischen den Geraden und auf den gegenüberliegenden Seiten des Querfeldes, so dass sie abwechselnd Innenwinkel sind. Beide Maße $45^\circ$ und $\alpha$ sind gekennzeichnet.

In der zweiten Figur bleibt der Winkel bei $A$ gleich. Um seinen gleichen Innenwinkel zu finden, wählen wir bei $B$ den Sektor, d.h. die Fläche der Ebene zwischen den beiden Seiten des Winkels, die zwischen den Geraden und rechts vom Querwinkel liegt, wie der Winkel bei $A$. Dieser Sektor ist unauffällig und trägt die Bezeichnung $\beta$. Das Maß beträgt $180^\circ-45^\circ=135^\circ$.

::grafico{assi=0 uguale=1 legenda=0 xmin=-1.7 xmax=4.8 ymin=-0.8 ymax=3.1 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-0.7,-0.7 3,3" curve="0.62*cos(t),0.62*sin(t),0,0.7853981634;2+0.62*cos(t),2+0.62*sin(t),3.1415926536,3.9269908170" punti="0,0;2,2" etichette="-0.22,-0.29,A;2.2,2.3,B;0.96,0.45,α;1.2,1.58,α" titolo="Innere Wechselwinkel sind gleich große Winkel auf verschiedenen Seiten der Schnittgeraden"}

::grafico{assi=0 uguale=1 legenda=0 xmin=-1.7 xmax=4.8 ymin=-0.8 ymax=3.1 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-0.7,-0.7 3,3" curve="0.62*cos(t),0.62*sin(t),0,0.7853981634;2+0.62*cos(t),2+0.62*sin(t),3.9269908170,6.2831853072" punti="0,0;2,2" etichette="-0.22,-0.29,A;2.2,2.3,B;0.96,0.45,α;2.41,1.14,β" titolo="Gleichseitige Innenwinkel liegen auf derselben Seite der Schnittgeraden"}
:::

## Eigenschaften und Kriterien der Parallelität

:::teorema{#regole titolo="Gleichheiten und Summen"}
Zwei Winkel sind **zusätzlich**, wenn ihre Maße bis zu $180^\circ$ addieren, wie es bei $70^\circ$ und $110^\circ$ der Fall ist.

Wenn zwei parallele Geraden von einem Querschnitt geschnitten werden, dann:

- die entsprechenden Winkel sind kongruent;
- die alternativen Innenwinkel kongruent sind;
- simultane Innenwinkel sind zusätzlich.

Wenn ein Winkel $64^\circ$ misst, misst sein entsprechender Winkel und sein alternativer Innenwinkel $64^\circ$. Sein gleichseitiger Innenwinkel misst $180^\circ-64^\circ=116^\circ$.

Die anderen Winkel sind mit zwei Beziehungen, die an jeder Kreuzung halten gefunden. Zwei **Scheitelwinkel** haben den gleichen Wirbel, und die Seiten des einen sind die Verlängerungen der Seiten des anderen; zwei Scheitelwinkel sind kongruent. Zwei **adjacent Winkel** haben eine Seite gemeinsam und die anderen beiden Seiten auf der gleichen Linie, auf den gegenüberliegenden Seiten des Wirbels. Zusammen bilden sie einen **geraden Winkel**, d.h. einen Winkel von $180^\circ$, also zwei nebeneinander liegende Winkel sind zusätzlich. Am Schnittpunkt, wo ein Winkel $64^\circ$ misst, misst der Scheitelwinkel $64^\circ$ und die beiden benachbarten Winkel $116^\circ$.

Die **converse** hält auch, und es wird verwendet, um zu beweisen, dass zwei Geraden parallel sind, beginnend mit den Winkeln. Zwei Geraden, die von einer Transversale geschnitten werden, sind parallel, wenn eine dieser Bedingungen erfüllt ist:

- zwei entsprechende Winkel sind kongruent;
- zwei alternative Innenwinkel kongruent sind;
- zwei gleichseitige Innenwinkel ergeben bis zu $180^\circ$.

Die Gleichheit oder die Summe beinhaltet eines der drei aufgelisteten Paare.

Zum Beispiel messen zwei gleiche Seitenwinkel $(3x+10)^\circ$ und $(2x+20)^\circ$, wobei $x$ eine Zahl ist. Die Geraden sind parallel, wenn die beiden Maße bis zu $180$ addieren:
$$
\begin{aligned}
(3x+10)+(2x+20)&=180\\[6pt]
5x+30&=180\\[6pt]
5x&=150\\[6pt]
x&=30.
\end{aligned}
$$
Im zweiten Schritt werden die Terme mit $x$ addiert und die Zahlen addiert, im dritten $30$ wird von beiden Seiten des gleichen Vorzeichens subtrahiert, und im vierten werden beide Seiten durch $5$ geteilt. Mit $x=30$ misst der Winkel $3\cdot30+10=100^\circ$ und $2\cdot30+20=80^\circ$ und $100^\circ+80^\circ=180^\circ$.
:::

:::dimostrazione{titolo="Warum Stufenwinkel an Parallelen gleich groß sind"}
$A$ und $B$ seien die Schnittpunkte eines Querfeldeins mit zwei parallelen Geraden. Eine **Übertragung** ist eine Verschiebung, bei der sich alle Punkte in dieselbe Richtung, in dieselbe Richtung und in dieselbe Länge bewegen. Der Pfeil, der die Bewegung beschreibt, wird als Verschiebungsvektor bezeichnet. Betrachten wir die Verschiebung, die $A$ bis $B$ dauert.

Eine Translation führt jede Gerade in eine parallele Gerade. Die erste Linie führt durch $A$, so dass sie zur parallelen Geraden durch $B$, das heißt zur zweiten Geraden, geführt wird. Der Translationsvektor liegt entlang des Transversalen, so dass das Transversale zu sich genommen wird.

Die beiden Seiten eines Winkels bei $A$ enden daher in derselben Position bei $B$ und der ermittelte Winkel ist der entsprechende Winkel des Anfangs. Eine Translation behält die Maße der Winkel, so dass die beiden entsprechenden Winkel kongruent sind.
:::

:::dimostrazione{titolo="Vom Stufenwinkelkriterium zu den beiden anderen Kriterien"}
Der entsprechende Winkeltest wird zuerst nachgewiesen. Zwei Geraden werden bei $A$ und bei $B$ durch eine Transversale geschnitten, und ein Winkel bei $A$ ist mit dem entsprechenden Winkel bei $B$ kongruent. Durch Punkt $B$ gibt es genau eine Gerade parallel zur Geraden durch $A$. Durch die direkte Eigenschaft bildet sich bei $B$ ein entsprechender Winkel, der dem angegebenen Winkel bei $A$ entspricht. Die zweite Linie bildet auch bei $B$ einen Winkel dieser Maß im gleichen Sektor. Eine **halb gerade** ist einer der beiden Teile, in denen ein Punkt eine Gerade teilt. Die Strahlen, die die beiden Winkel verbinden, beginnen bei $B$, liegen auf der gleichen Seite des Querfeldes und bilden denselben Winkel mit ihm, so dass sie zusammenfallen. Die beiden Geraden durch $B$ sind dann die gleiche Linie, und die zweite Linie ist parallel zur ersten.

Die beiden anderen Tests werden auf den entsprechenden Winkeltest reduziert. Ein Innenwinkel bei $A$ fixieren. Bei $B$ ist sein alternativer Innenwinkel senkrecht zu seinem entsprechenden Winkel, so dass er das gleiche Maß hat wie der entsprechende Winkel. Sind die beiden alternativen Innenwinkel kongruent, so sind auch die beiden entsprechenden Winkel kongruent, und es gilt die entsprechende Winkelprüfung.

Schließlich zwei gleiche Seitenwinkel, die bis zu $180^\circ$ ergeben. Bei $B$ wird der simpelartige Innenwinkel durch seinen benachbarten Winkel ersetzt, der zwischen den beiden Geraden, auf der anderen Seite des Querfeldes, liegt. Der Winkel bei $A$ und dieser angrenzende Winkel sind beide zusätzlich zum gleichen Seiteninnenwinkel, so dass sie das gleiche Maß haben. Sie sind alternative Innenwinkel, so dass der Test gerade bewiesen gilt.
:::

:::attenzione{titolo="Gleichheit allein kennzeichnet noch kein Winkelpaar"}
Zwei Scheitelwinkel sind an jedem einzelnen Schnittpunkt kongruent, unabhängig von der Richtung der zweiten Geraden. Ihre Gleichheit beinhaltet nur eine Kreuzung.

In der Abbildung durchläuft eine horizontale Gerade $A$ und eine schräge Linie durch $B$. Beide treffen auf eine vertikale Querung. Die beiden bei $A$ markierten rechten Winkel sind senkrechte Winkel und gleich. Die Linie durch $B$ ist schräg und die Linie durch $A$ horizontal, so dass die beiden Geraden nicht parallel sind.

::grafico{assi=0 uguale=1 xmin=-2.5 xmax=3.5 ymin=-1.2 ymax=3.7 linee="-2.3,0 3.3,0;-2.2,1.4 3.2,3.2;0,-0.9 0,3.4;0,0.24 0.24,0.24 0.24,0;-0.24,0 -0.24,-0.24 0,-0.24" punti="0,0;0,2.1333333333" etichette="-0.45,0.35,A;0.35,2.17,B" titolo="Die beiden Winkel in A sind Scheitelwinkel. Die Geraden haben verschiedene Richtungen"}
:::

## Vierecke und ihre Einteilung

:::definizione{#metodo titolo="Von allgemeinen Eigenschaften zu den einzelnen Gruppen"}
Ein **Quadrater** ist ein Polygon mit vier Seiten und vier Eckpunkten. Das Viereck $ABCD$ hat die Gipfel $A$, $B$, $C$, $D$ und die Seiten $AB$, $BC$, $CD$, $DA$. Zwei Seiten sind **consecutive**, wenn sie einen gemeinsamen Gipfel haben, wie $AB$ und $BC$, und sie sind **gegensätzlich**, wenn sie nicht haben, wie $AB$ und $CD$. Die Ecken in $A$ und in $B$, die Ecken auf einer Seite, sind aufeinander folgenden; die Ecken in $A$ und in $C$ sind entgegengesetzt. Eine **diagonale** ist ein Segment, das zwei gegensätzliche Eckpunkte verbindet. Die Diagonalen von $ABCD$ sind zwei, $AC$ und $BD$.

Ein Viereck ist **konvex**, wenn alle inneren Ecken weniger als $180^\circ$ messen; in diesem Fall sind die beiden Diagonalen in der Abbildung. Dieses Kapitel berücksichtigt konvexe Quadrilaterale. Eine Diagonale teilt das Viereck in zwei Dreiecke und die Summe der inneren Ecken eines Dreiecks ist $180^\circ$, so dass die Summe der inneren Ecken eines Vierecks $360^\circ$ beträgt.

Zwei Segmente sind kongruent, wenn sie die gleiche Länge haben.

| Familie | Eigenschaften, die diese Definition |
|---|---|
| Parallelogramm | Es hat beide parallel zueinanderliegenden Seitenpaare |
| Richtig | Es ist ein Parallelogramm mit vier geraden Ecken |
| Steinbutt | Es ist ein Parallelogramm mit vier kongruenten Seiten |
| Quadrat | Es ist ein Parallelogramm mit vier geraden Ecken und vier kongruenten Seiten |
| Trapez mit dem hier angenommenen Übereinkommen | Es hat genau ein Paar parallel zueinanderliegende Seiten |

Ein Quadrat hat vier Ecken gerade, also ist es auch ein Rechteck. Es hat vier kongruente Seiten, so dass es auch ein Rhombus ist. Es ist auch ein Parallelogramm. Ein Rechteck von Seiten $3$ und $2$ entspricht der Definition von Rechteck und hat zwei verschiedene Längen, also ist es ein Rechteck, das kein Quadrat ist.

Einige Lehrbücher nennen Trapez ein Viereck mit **mindestens** einer parallelen Seite. Mit dieser Definition sind Parallelogramme auch Trapezoide. Hier ist die Konvention genau ein Paar.
:::

:::dimostrazione{titolo="Die Diagonale erfasst jeden Winkel genau einmal"}
Im konvexen Viereck $ABCD$ liegt die Diagonale $AC$ in der Form und teilt sie in Dreiecke $ABC$ und $ACD$. Die Diagonale teilt den Winkel bei $A$ und den Winkel bei $C$ in zwei Teile auf. Die Winkel bei $B$ und bei $D$ bleiben in einem Dreieck zusammen. Die Summe der Winkel der beiden Dreiecke ist daher gleich der Summe der vier Winkel des Vierecks, und es ist
$$
180^\circ+180^\circ=360^\circ.
$$
Wenn zum Beispiel drei Winkel $80^\circ$, $95^\circ$ und $110^\circ$ messen, beträgt ihre Summe $285^\circ$ und der vierte Winkel $360^\circ-285^\circ=75^\circ$.
:::

## Eigenschaften des Parallelogramms

:::teorema{#esempi titolo="Seiten, Winkel und Diagonalen"}
In einem Parallelogramm:

- die gegenüberliegenden Seiten kongruent sind;
- die gegenüberliegenden Winkel übereinstimmen;
- aufeinanderfolgende Winkel sind ergänzende;
- Die Diagonalen **begreifen sich gegenseitig**, das heißt, jede teilt sich in zwei gleiche Teile.

Der **-Mittelpunkt** eines Segments ist der Punkt, der es in zwei gleiche Teile teilt, so dass die Diagonalen sich gegenseitig an ihren Mittenpunkten schneiden.

Wenn $ABCD$ ein Parallelogramm ist und die Diagonalen bei $O$ liegen, dann
$$
AB=CD,\quad BC=AD,\quad AO=OC,\quad BO=OD.
$$
Die Gleichheit $AO=OC$ bezieht die beiden Hälften der Diagonale $AC$ und die Gleichheit $BO=OD$ die beiden Hälften der Diagonale $BD$ ein. Im Parallelogramm in der Abbildung haben die Diagonalen unterschiedliche Längen und treffen sich in einem Winkel von $90^\circ$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=6.5 ymin=-1 ymax=3.5 linee="0,0 4,0 5.5,2.5 1.5,2.5 0,0" segmenti="0,0,5.5,2.5;4,0,1.5,2.5" punti="0,0;4,0;5.5,2.5,pieno,C;1.5,2.5,pieno,D;2.75,1.25" etichette="-0.2,-0.35,A;4.2,-0.35,B;2.75,1.7,O" titolo="Die Diagonalen eines Parallelogramms halbieren einander"}

Die Gleichheit der gegenüberliegenden Seiten wird durch das Zeichnen der Diagonale $AC$ bewiesen, die das Parallelogramm in Dreiecke $ABC$ und $CDA$ teilt. Das Symbol $\angle BAC$ bezeichnet den Winkel mit Scheitelpunkt $A$ und Seiten durch $B$ und $C$; der mittlere Buchstabe ist immer der Scheitelpunkt.

- Die Geraden $AB$ und $CD$ sind parallel und $AC$ eine Querschiene, so dass die alternativen Innenwinkel $\angle BAC$ und $\angle DCA$ kongruent sind.
- Die Geraden $BC$ und $AD$ sind parallel und $AC$ eine Querschiene, so dass die alternativen Innenwinkel $\angle BCA$ und $\angle DAC$ kongruent sind.
- Seite $AC$ wird von den beiden Dreiecken geteilt.

Das ASA-Kongruenzkriterium (Winkel, Seite, Winkel) besagt, dass zwei Dreiecke kongruent sind, d.h., sie können genau aufeinander platziert werden, wenn sie eine Seite und die beiden Winkel kongruent haben, deren Eckpunkte die Endpunkte dieser Seite sind. Dreiecke $ABC$ und $CDA$ sind daher von ASA kongruent. In zwei kongruenten Dreiecken haben die Seiten, die entsprechen, die gleiche Länge, also $AB=CD$ und $BC=AD$.
:::

:::dimostrazione{titolo="Von parallelen Seiten zum gemeinsamen Mittelpunkt"}
Die Diagonalen treffen bei $O$ aufeinander, und Dreiecke $ABO$ und $CDO$ werden verglichen. Die Geraden $AB$ und $CD$ sind parallel. Diagonal $AC$ ist ein Querfeldein, so dass die alternativen Innenwinkel $\angle BAO$ und $\angle DCO$ kongruent sind. Diagonal $BD$ ist auch ein Querfeldein, so dass die alternativen Innenwinkel $\angle ABO$ und $\angle CDO$ kongruent sind.

Die Seite $AB$ ist zwischen den beiden Winkeln des ersten Dreiecks, Seite $CD$ zwischen den beiden Winkeln des zweiten und $AB=CD$ enthalten, wie folgt aus der Übereinstimmung der beiden Dreiecke auf Diagonale $AC$ gebaut. Mit ASA sind Dreiecke $ABO$ und $CDO$ dann kongruent, mit $A$ entspricht $C$ und $B$ entspricht $D$. Entsprechende Seiten sind kongruent, also $AO=CO$ und $BO=DO$.
:::

:::esempio{titolo="Die vier Winkel rekonstruieren"}
Im Parallelogramm $ABCD$ misst der Winkel bei $A$ $58^\circ$, d.h. $\angle A=58^\circ$.

Die Geraden $AD$ und $BC$ sind parallel und die Gerade $AB$ eine Querschiene. Die aufeinanderfolgenden Winkel bei $A$ und bei $B$ liegen zwischen den beiden parallelen Geraden und auf der gleichen Seite von $AB$, so dass sie gleichseitige Innenwinkel sind und ergänzend sind:
$$
\angle B=180^\circ-58^\circ=122^\circ.
$$
Die gleiche Argumentation wird mit der transversalen $BC$ der parallelen Geraden $AB$ und $CD$ und dann mit der transversalen $CD$ der parallelen Geraden $BC$ und $AD$ wiederholt:
$$
\angle C=180^\circ-122^\circ=58^\circ,\qquad \angle D=180^\circ-58^\circ=122^\circ.
$$
Die gegenüberliegenden Winkel bei $A$ und bei $C$ sind beide zusätzlich zum Winkel bei $B$, und aus diesem Grund sind sie kongruent.
:::

## Ein Parallelogramm erkennen

:::teorema{#problemi titolo="Hinreichende Bedingungen"}
Eine Bedingung ist **ausreichend**, wenn, wenn sie geprüft wird, die Schlussfolgerung garantiert ist. Ein konvexes Viereck ist ein Parallelbild, wenn eine der folgenden Bedingungen erfüllt ist:

- Beide Paare von gegenüberliegenden Seiten sind kongruent.
- Ein Paar gegenüberliegender Seiten ist parallel und kongruent.
- Die Diagonalen sind einander gleich.

Das letzte Kriterium ist hier bewiesen. Die Diagonalen treffen bei $O$ und bei der Voraussetzung $AO=OC$ und $BO=OD$ aufeinander. Das SAS-Kongruenzkriterium (Seite, Winkel, Seite) besagt, dass zwei Dreiecke kongruent sind, wenn sie zwei Seiten kongruent haben und der Winkel zwischen ihnen enthalten ist. In Dreiecken $AOB$ und $COD$:

- $AO=CO$ und $BO=DO$ nach Voraussetzung;
- die zwischen diesen Seiten enthaltenen Winkel $\angle AOB$ und $\angle COD$, sind senkrechte Winkel und daher kongruent.

Durch SAS sind die beiden Dreiecke kongruent. Die entsprechenden Winkel sind kongruent, also $\angle OAB=\angle OCD$. Diese beiden Winkel sind alternative Innenwinkel für die Geraden $AB$ und $CD$ durch kreuzen $AC$ geschnitten. Bei der Gegenseite, $AB\parallel CD$. Die Wiederholung der Argumentation für Dreiecke $AOD$ und $COB$ ergibt $AD\parallel BC$. Beide Paare von gegenüberliegenden Seiten sind parallel, so dass das Viereck ein Parallelogramm ist.

Wenn die Diagonalen bei $O$ mit $AO=OC=4\,\mathrm{cm}$ und $BO=OD=6\,\mathrm{cm}$ zusammentreffen, ist das Viereck daher ein Parallelogramm. Allein diese Daten garantieren weder rechte Winkel noch vier gleiche Seiten.
:::

:::dimostrazione{titolo="Ein Paar paralleler und gleich langer Gegenseiten"}
Unter Voraussetzung $AB\parallel CD$ und $AB=CD$. Diagonal $AC$ wird gezeichnet und Dreiecke $BAC$ und $DCA$ werden verglichen.

- Seite $AC$ wird geteilt.
- Die Seiten $AB$ und $CD$ sind durch Voraussetzung kongruent.
- Die Winkel $\angle BAC$ und $\angle DCA$ sind alternative Innenwinkel für die parallelen Geraden $AB$ und $CD$, die um $AC$ geschnitten werden, so dass sie kongruent sind. Jede von ihnen ist zwischen den Seiten aufgeführt.

Durch SAS sind die beiden Dreiecke kongruent. Daraus folgt, dass $\angle BCA=\angle DAC$. Diese beiden Winkel sind abwechselnd Innenwinkel für die Geraden $BC$ und $AD$ durch $AC$ geschnitten. Auch bei der Umkehrung $BC\parallel AD$ ist das Viereck ein Parallelogramm.
:::

:::osservazione
Das erste Kriterium wird mit dem SSS-Kongruenzkriterium (Seite, Seite, Seite) belegt, das besagt, dass zwei Dreiecke mit ihren drei Seiten kongruent sind. Wenn beide Paare der gegenüberliegenden Seiten kongruent sind, haben die Dreiecke $ABC$ und $CDA$ auf der Diagonale $AC$ gebaut drei Paare kongruenter Seiten, so dass sie von SSS kongruent sind. Dies gibt den Gleichrangigkeiten $\angle BAC=\angle DCA$ und $\angle BCA=\angle DAC$. Die alternative Innenwinkelprüfung, die zweimal angewendet wird, ergibt $AB\parallel CD$ und $BC\parallel AD$.

Auch zwei Paar kongruente Gegenwinkel genügen. In diesem Fall $\angle A=\angle C$ und $\angle B=\angle D$, und die vier Winkel ergeben bis zu $360^\circ$. Somit gilt
$$
2(\angle A+\angle B)=360^\circ,\qquad \angle A+\angle B=180^\circ.
$$
Die aufeinanderfolgenden Winkel bei $A$ und bei $B$ sind simpel Innenwinkel für die Geraden $AD$ und $BC$, die um $AB$ geschnitten werden, und sind zusätzlich, also $AD\parallel BC$. $\angle B+\angle C=180^\circ$ gibt $AB\parallel CD$ auf die gleiche Weise an.
:::

## Rechtecke, Rauten und Quadrate

:::teorema{#casi-particolari titolo="Zusätzliche Eigenschaften der Diagonalen"}
Rechtecke, Rauten und Quadrate sind Parallelogramme, so dass sich ihre Diagonalen gegenseitig voneinander unterscheiden. Zwei Geraden sind **senkrecht**, wenn sie vier rechte Winkel bilden. Jede Familie hat noch ein weiteres Anwesen.

- In einem Rechteck sind die Diagonalen kongruent und bisect einander.
- In einem Rhombus sind die Diagonalen senkrecht, bisektionsartig und die Winkel an den Eckpunkten. Die **Biegemaschine** eines Winkels ist die Halb gerade, die sie in zwei kongruente Ecken teilt, so dass jede Diagonale des Steinbutts in den beiden Ecken, die sie verbindet, zweiseitig ist. Wenn ein Winkel des Rhombus $70^\circ$ misst, teilt die Diagonale von diesem Scheitelpunkt aus in zwei Winkel von $35^\circ$.
- In einem Quadrat sind die Diagonalen kongruent und senkrecht, und sie sind einander bisect.

In der Figur, links ist ein Rechteck mit Seiten $3$ und $2$. Seine Diagonalen sind kongruent und treffen sich in einem Winkel, der nicht $90^\circ$ ist, wie in jedem Rechteck, das kein Quadrat ist. In einem Rhombus, der kein Quadrat ist, haben die Diagonalen unterschiedliche Längen. Rechts ist ein Quadrat mit einem Gipfel oben. Seine Diagonalen, eine horizontale und eine vertikale, beide Maß $3$.

Die gleichen Eigenschaften werden verwendet, um die Formen zu erkennen. Wenn ein Viereck bereits als Parallelogramm bekannt ist:

- kongruente Diagonalen garantieren, dass es sich um ein Rechteck handelt;
- senkrechte Diagonalen garantieren, dass es sich um einen Rhombus handelt.

Beide Kriterien erfordern, dass das Viereck ein Parallelogramm ist.

::grafico{assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=4 linee="0,0 3,0 3,2 0,2 0,0;4,1.5 5.5,3 7,1.5 5.5,0 4,1.5" segmenti="0,0,3,2;3,0,0,2;4,1.5,7,1.5;5.5,0,5.5,3" titolo="Im Rechteck sind die Diagonalen gleich lang. Im Quadrat rechts stehen sie außerdem senkrecht aufeinander"}
:::

:::dimostrazione{titolo="Was die Angabe zu den Diagonalen zusätzlich verrät"}
Das erste Kriterium wird als erstes nachgewiesen. In einem Parallelogramm $ABCD$ mit $AC=BD$ werden die Dreiecke $ABC$ und $DCB$ verglichen.

- Seite $BC$ wird geteilt.
- Die Seiten $AB$ und $DC$ sind kongruent, da sie gegenüberliegenden Seiten eines Parallelogramms sind.
- Die Seiten $AC$ und $DB$ sind die Diagonalen, kongruent nach Voraussetzung.

Durch SSS sind die beiden Dreiecke kongruent, also $\angle ABC=\angle DCB$. Diese beiden Winkel sind im Parallelogramm aufeinander folgend, so dass sie auch ergänzende sind. Zwei kongruente Winkel, die bis zu $180^\circ$ Maß $90^\circ$ addieren. Gegenüberliegende Winkeln eines Parallelogramms sind kongruent, so dass alle vier Winkel rechte Winkel sind und die Form ein Rechteck ist.

Das zweite Kriterium wird als nächstes nachgewiesen. Das Symbol $\perp$ wird "rechtwinklig" gelesen. In einem Parallelogramm $ABCD$ mit $AC\perp BD$ soll $O$ der Punkt sein, an dem die Diagonalen aufeinandertreffen, und Dreiecke $AOB$ und $COB$ vergleichen.

- Seite $OB$ wird geteilt.
- $AO=CO$, weil sich die Diagonalen eines Parallelogramms gegenseitig gliedern.
- Die Winkel bei $O$, die zwischen diesen Seiten enthalten sind, sind rechte Winkel.

Durch SAS sind die beiden Dreiecke kongruent, also $AB=CB$. Gegenüberliegende Seiten eines Parallelogramms sind kongruent, d.h. $AB=CD$ und $CB=AD$. Alle vier Seiten haben dann die gleiche Länge und die Form ist ein Rhombus.
:::

:::esempio{titolo="Eine Raute mit unterschiedlich langen Diagonalen"}
In der Abbildung misst die horizontale Diagonale $AC$ $6$ und die vertikale Diagonale $BD$ $4$. Die Diagonalen sind senkrecht und treffen bei $O$, dem Mittelpunkt beider, also $AO=OC=3$ und $BO=OD=2$ aufeinander.

Die vier Hälften bilden Dreiecke $AOB$, $BOC$, $COD$ und $DOA$. Jedes hat einen rechten Winkel bei $O$, der zwischen einer Seite der Länge $3$ und einer Seite der Länge $2$ enthalten ist, so dass die vier Dreiecke von SAS kongruent sind. Die drei Seiten $AB$, $BC$, $CD$ und $DA$ haben die gleiche Länge, so dass die Form ein Rhombus ist. Ein Rechteck hat Kongruente Diagonalen, während hier $6$ und $4$ messen. Die Form ist also ein Rhombus, der kein Rechteck ist.

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-2.65 ymax=2.75 linee="-3,0 0,2 3,0 0,-2 -3,0;0.24,0 0.24,0.24 0,0.24" segmenti="-3,0,3,0;0,-2,0,2" etichette="-3.25,0.27,A;0,2.31,B;3.25,0.27,C;0,-2.31,D;0.29,-0.29,O" titolo="Der gemeinsame Mittelpunkt O und die senkrecht aufeinander stehenden Diagonalen kennzeichnen die Raute"}
:::

## Trapeze und Berechnung von Maßen

:::definizione{#applicazioni titolo="Grundseiten, Höhe und Umfang"}
Die parallelen Seiten eines Trapezoids werden **Basen** genannt. Die längere ist die längere und die kürzere die kürzere Basis. Die anderen beiden Seiten, die nicht parallel sind, werden **Beine** genannt. Die **Höhe** der Abstand zwischen den Geraden der Basen, gemessen entlang einer geraden senkrechten Ebene zu den Basen. Ein **isosceles trapezoid** hat kongruente Beine. In einem Isosceles trapezoid sind die beiden Winkel, die an die gleiche Basis angrenzen, d.h. diejenigen, deren Eckpunkte die Endpunkte dieser Basis sind, kongruent.

In Trapez $ABCD$ in der Abbildung ist die längere Basis $AB=6$ und die kürzere Basis $DC=3$. Segment $DH$, senkrecht zu $AB$, misst $3$ und ist die Höhe des Trapezes. Die Beine sind $AD$ und $BC$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=4 linee="0,0 6,0 4,3 1,3 0,0;1,0.25 1.25,0.25 1.25,0" segmenti="1,3,1,0" punti="0,0;6,0,pieno,B;4,3,pieno,C;1,3,pieno,D;1,0" etichette="-0.2,-0.35,A;1,-0.35,H" titolo="Die Grundseiten $AB$ und $DC$ sind parallel. Die Höhe $DH$ steht senkrecht auf $AB$"}

Das **Perimeter** eines Polygons ist die Summe der Längen seiner Seiten. In einem Parallelogramm mit aufeinanderfolgenden Seiten $a$ und $b$ erscheint jede Länge zweimal, da gegenüberliegende Seiten kongruent sind. Der Umfang ist daher $P=2(a+b)$. Die Summe $a+b$ ist die Hälfte des Umfangs und wird als **semiperimeter** bezeichnet. Wenn $P=34\,\mathrm{cm}$ und $a=7\,\mathrm{cm}$, der Semiperimeter $\dfrac{34}{2}=17\,\mathrm{cm}$ und die andere Seite misst
$$
b=\frac{34}{2}-7=17-7=10\,\mathrm{cm}.
$$
Ein Steinbutt hat vier kongruente Seiten, also ist sein Umfang viermal die Seite. Für einen Rhombus von Perimeter $28\,\mathrm{cm}$ misst jede Seite $\dfrac{28}{4}=7\,\mathrm{cm}$.

In einem Viereck mit drei Winkeln von $80^\circ$, $95^\circ$ und $105^\circ$ wird das vierte durch Subtraktion der drei Maßen von $360^\circ$ gefunden:
$$
360^\circ-80^\circ-95^\circ-105^\circ=80^\circ.
$$
:::

:::osservazione{titolo="Seitenlänge und Höhe"}
Das **-Gebiet** einer Form ist das Maß seiner Oberfläche. Für ein Parallelogramm mit Basis $b$ und Höhe $h$ beträgt die Fläche $A=bh$. Die Basis ist eine der Seiten, und die Höhe ist der Abstand, gemessen entlang einer senkrechten, zwischen der Linie, die die Basis und die Linie, die die gegenüberliegende Seite.

Die Formel wird durch die Umhüllung des Parallelogramms in einem Rechteck der Höhe $h$ bewiesen. Die Oberseite des Parallelogramms wird horizontal um eine Länge $u$ von der Unterseite verschoben, so dass das Rechteck Basis $b+u$ und Fläche $(b+u)h$ hat. Zwischen dem Rechteck und dem Parallelogramm gibt es zwei rechte Dreiecke, eins auf jeder Seite. Ein Rechteckdreieck hat einen rechten Winkel, und die beiden Seiten, die es bilden, werden **catetit** genannt. Jedes der beiden Dreiecke hat Beine $u$ und $h$ und Fläche $\dfrac{uh}{2}$. Die beiden Dreiecke aus dem Rechteck entfernen
$$
(b+u)h-2\cdot\frac{uh}{2}=bh+uh-uh=bh.
$$
Die Länge $u$ ist die **Projektion** der geneigten Seite auf die Linie mit der Basis. Die schräge Seite ist die längste Seite des rechten Dreiecks mit Beinen $u$ und $h$, das heißt seine **hypotenuse**. Durch das Pythagorean Theorem ist das Quadrat der Hypotenuse gleich der Summe der Quadrate der Beine. Wenn die schräge Seite $5$ misst und ihre Projektion $3$ misst, dann $h^2=5^2-3^2=25-9=16$ und die Höhe $h=4$.

In einem Rhombus mit Diagonalen der Längen $d_1$ und $d_2$ bilden die Diagonalen vier rechte Dreiecke mit Beinen $\dfrac{d_1}{2}$ und $\dfrac{d_2}{2}$. Die Fläche von jedem ist die Hälfte des Produkts der Beine. Die vier Bereiche hinzufügen
$$
A=4\cdot\frac{1}{2}\cdot\frac{d_1}{2}\cdot\frac{d_2}{2}=\frac{d_1d_2}{2}.
$$
Mit Diagonalen von $8\,\mathrm{cm}$ und $6\,\mathrm{cm}$ ist die Fläche $\dfrac{8\cdot6}{2}=24\,\mathrm{cm}^2$. Die Seite des Rhombus ist die Hypotenuse eines Dreiecks mit Beinen $4\,\mathrm{cm}$ und $3\,\mathrm{cm}$ und $4^2+3^2=25=5^2$, so dass die Seite $5\,\mathrm{cm}$ misst. Die Gleichheit der Seiten wird verwendet, um den Umfang zu finden, der hier $4\cdot5=20\,\mathrm{cm}$ ist. Für die Flächenformel reichen die senkrechten Diagonalen, die sich gegenseitig bisektieren.
:::

:::dimostrazione{titolo="Trapezfläche mithilfe einer gedrehten Kopie"}
$B$ sei die längere Basis, $b$ die kürzere Basis und $h$ die Höhe eines Trapezoids. An der Trapezseite wird eine zweite Kopie mit $180^\circ$ Umdrehungen um den mittleren Punkt einer schrägen Seite angebracht. Die Drehung nimmt das Bein zu sich, so dass die beiden Beine nebeneinander angebracht zusammenfallen.

Eine Drehung von $180^\circ$ bringt jede Gerade in eine parallele Gerade. An jeder der beiden horizontalen Kanten der kombinierten Form werden daher eine Basis von Länge $B$ und eine Basis von Länge $b$ an Ende platziert. Die anderen beiden äußeren Seiten sind ein Bein und sein Bild unter der Rotation, so dass sie parallel sind. Die kombinierte Form ist daher ein Parallelogramm mit Basis $B+b$ und Höhe $h$. Seine Fläche ist $(B+b)h$. Das Trapez nimmt die Hälfte dieses Bereichs ein, das heißt,
$$
A=\frac{(B+b)h}{2}.
$$
In der Figur hat der trapezförmige Schatten $B=7$, $b=4$ und $h=3$. Das Parallelogramm hat eine Basis von $11$ und $33$, also hat das Trapez $\dfrac{33}{2}=16{,}5$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=13 ymin=-0.8 ymax=3.9 linee="0,0 11,0 12,3 1,3 0,0" segmenti="7,0,5,3;1,0,1,3" poligoni="0,0 7,0 5,3 1,3" etichette="3.6,-0.38,B;9,-0.38,b;3,3.42,b;8.4,3.42,B;0.59,1.45,h" titolo="Ein Trapez und seine gedrehte Kopie bilden ein Parallelogramm"}
:::

:::esempio{titolo="Die Höhe aus dem Flächeninhalt bestimmen"}
Ein Trapez hat $12\,\mathrm{cm}$ und $8\,\mathrm{cm}$ und $70\,\mathrm{cm}^2$. Aus der Formel $A=\dfrac{(B+b)h}{2}$ ergibt sich die Höhe, indem die Fläche mit $2$ multipliziert und durch die Summe der Basen geteilt wird:
$$
h=\frac{2A}{B+b}=\frac{2\cdot70}{12+8}=\frac{140}{20}=7\,\mathrm{cm}.
$$
In der Formel $h$ ist der senkrechte Abstand zwischen den Basen. Eine schräge Seite, die nicht senkrecht zu den Stützen ist länger als die Höhe, so dass die Länge einer schrägen Seite, allein, ersetzt nicht $h$.
:::

## Zulässige Schlussfolgerungen überprüfen

:::osservazione{#controlli titolo="Eine Eigenschaft lässt sich nicht immer umkehren"}
Jedes Rechteck hat Diagonalen, die sich gegenseitig unterteilen. Allein der gemeinsame Mittelpunkt der Diagonalen garantiert, dass das Viereck ein Parallelogramm ist. Um zu schließen, dass es sich um ein Rechteck handelt, werden zusätzliche Informationen benötigt, wie etwa ein rechter Winkel oder kongruente Diagonalen.

Ein Quadrat erfüllt alle Eigenschaften des Steinbutts. Ein Steinbutt ist auch ein Quadrat, wenn er mindestens einen rechten Winkel hat. Gegenüberliegende Winkel sind kongruent und aufeinander folgende Winkel sind ergänzende. Wenn ein Winkel $90^\circ$ misst, misst der entgegengesetzte Winkel $90^\circ$ und die beiden aufeinander folgenden Winkel $180^\circ-90^\circ=90^\circ$. Ein rechter Winkel gibt den anderen drei.
:::

:::attenzione{titolo="Gleich lange Diagonalen in einem Trapez"}
Kongruente Diagonalen garantieren ein Rechteck nur in einem Parallelogramm. In den Isosceles trapezoid in der Abbildung sind die Seiten $AB$ und $CD$ parallel und haben unterschiedliche Längen, $6$ und $3$. Dreiecke $ABC$ und $BAD$ werden verglichen.

- Seite $AB$ wird geteilt.
- Die Beine $BC$ und $AD$ sind kongruent.
- Winkel $\angle ABC$ und $\angle BAD$, neben der längeren Basis und zwischen den Seiten aufgeführt enthalten, sind kongruent.

Die beiden Dreiecke sind daher von SAS kongruent, was $AC=BD$ ergibt. Das Trapez hat kongruente Diagonalen und genau ein Paar paralleler Seiten, also ist es kein Rechteck.

::grafico{assi=0 uguale=1 xmin=-1 xmax=7 ymin=-0.9 ymax=3.8 linee="0,0 6,0 4.5,3 1.5,3 0,0" segmenti="0,0,4.5,3;6,0,1.5,3" punti="0,0;6,0;4.5,3;1.5,3" etichette="-0.15,-0.35,A;6.15,-0.35,B;4.67,3.35,C;1.33,3.35,D" titolo="Die Diagonalen im gleichschenkligen Trapez sind gleich lang"}
:::

:::attenzione{titolo="Senkrechte Diagonalen mit nur einem Mittelpunkt"}
In der Viereck in der Abbildung, Diagonalen $AC$ und $BD$ sind senkrecht und treffen auf $O$. Die horizontale Diagonale $AC$ schneidet $BD$ an ihrem Mittelpunkt, seit $BO=OD=3$. Auf der Diagonale $AC$, jedoch, $AO=4$ und $OC=2$, so $O$ ist nicht der Mittelpunkt von $AC$. In einem Parallelogramm ist der Treffpunkt der Mittelpunkt beider Diagonalen, so dass diese Form kein Parallelogramm ist.

Die Form ist auch kein Rhombus, denn durch das Pythagorean Theorem $AB^2=4^2+3^2=25$ und $BC^2=2^2+3^2=13$. Aus diesem Grund reichen senkrechte Diagonalen erst dann aus, wenn sich die Form als Parallelogramm erwiesen hat, um einen Rauten zu erkennen.

::grafico{assi=0 uguale=1 xmin=-4.8 xmax=2.8 ymin=-3.6 ymax=3.7 linee="-4,0 0,3 2,0 0,-3 -4,0;0.25,0 0.25,0.25 0,0.25" segmenti="-4,0,2,0;0,-3,0,3" etichette="-4.26,0.28,A;0,3.3,B;2.28,0.3,C;0,-3.25,D;0.3,-0.27,O" titolo="O ist der Mittelpunkt von BD. Auf AC sind die beiden Teilstrecken unterschiedlich lang"}
:::
