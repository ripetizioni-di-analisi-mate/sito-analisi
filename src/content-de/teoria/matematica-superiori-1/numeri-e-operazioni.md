---
titolo: "Zahlen, Rechenoperationen und Brüche"
sommario: "Zahlenmengen, Anordnung, Rechnen mit Vorzeichen, Teilbarkeit und Darstellungsformen rationaler Zahlen."
---

## Natürliche, ganze und rationale Zahlen

:::definizione{#insiemi-numerici titolo="Zahlenmengen und gleichwertige Schreibweisen"}
Eine Menge fasst mehrere Objekte unter einem Namen zusammen. In diesem Kapitel sind diese Objekte Zahlen.

- Die **natürlichen Zahlen** sind die Zahlen, die für die Zählung verwendet werden, nämlich $0,1,2,3,\ldots$, wo die drei Punkte darauf hindeuten, dass die Liste ohne Ende weitergeht. Ihre Menge wird durch $\mathbb N$ bezeichnet. In diesem Kurs gehört Null zu $\mathbb N$.
- Die **integer** sind die natürlichen Zahlen und ihre Gegensätze. Das Gegenteil einer Zahl ist dieselbe Zahl mit einem veränderten Zeichen, zum Beispiel ist das Gegenteil von $2$ $-2$. Die Anzahl der Zahlen ist $\mathbb Z=\{\ldots,-2,-1,0,1,2,\ldots\}$, wobei die Klammern die Liste der Zahlen im Satz umschließen.
- Die **rationalen Zahlen** sind die Zahlen, die als Bruch $\dfrac ab$ geschrieben werden können, mit $a$ und $b$ Ganzzahlen und $b$ von Null. Die Zahl oben, $a$, ist der Zähler und die Zahl darunter, $b$, ist der Nenner. Der Bruch steht für das Ergebnis der Division $a:b$, zum Beispiel $\dfrac32=3:2$. Ihre Menge ist $\mathbb Q$.

In Symbolen sind die Bedingungen auf $a$ und $b$ $a,b\in\mathbb Z$ und $b\ne0$, wo $\in$ "zugehörig" und $\ne$ "anders als" gelesen wird. Der Nenner wird immer positiv gewählt, d.h. $b>0$, da das Ändern der Zeichen des Zählers und Nenners das Ergebnis der Teilung unverändert lässt. Zum Beispiel $\dfrac{3}{-4}=\dfrac{-3}{4}=-\dfrac34$.

Jede ganze Zahl $a$ ist auch eine rationale Zahl, weil sie als $\dfrac a1$ geschrieben werden kann, zum Beispiel $5=\dfrac51$. In Symbolen, $\mathbb N\subsetneq\mathbb Z\subsetneq\mathbb Q$, wo $\subsetneq$ gelesen wird "ist enthalten, ohne gleich zu sein" und zeigt, dass die zweite Menge hat alle Zahlen der ersten und anderen als gut. Eine solche Einbeziehung wird streng genannt. Die erste ist streng, weil $-1$ eine ganze Zahl ist und links von Null liegt, wo es keine natürlichen Zahlen gibt. Die zweite ist streng, weil $\dfrac12$ rational ist und zwischen $0$ und $1$ liegt, also zwei aufeinanderfolgende Ganzzahlen, also eine unmittelbar nach der anderen.
:::

:::osservazione{titolo="Wann eine Rechenoperation in derselben Menge bleibt"}
Allein bei den natürlichen Zahlen hat die Subtraktion $5-8$ kein Ergebnis, weil die zu entfernende Zahl $8$ größer ist als die Startnummer $5$. In den Ganzzahlen existiert das Ergebnis und entspricht $5-8=-3$.

In einer Division $a:b$ ist die Zahl $a$ das **Dividend**, die Zahl $b$ der **Divisor**, und das Ergebnis ist der **quotient**. In den ganzen Zahlen ist der Quotient nur in einigen Fällen eine ganze Zahl. $6:3=2$ ist zum Beispiel eine ganze Zahl. Der Quotient $7:3=\dfrac73$ ist keine Ganzzahl, weil $2\cdot3=6$ und $3\cdot3=9$, also zwischen $2$ und $3$ liegen.

In $\mathbb Q$, das heißt, unter den rationalen Zahlen, die Summe, die Differenz, und das Produkt von zwei Zahlen sind wieder rationale Zahlen. Das gleiche gilt für den Quotient, wenn der Divisierer sich von Null unterscheidet. Um zu überprüfen, dass ein Ergebnis rational ist, genügt es, es als Bruch mit einem Integer-Zähler und einem Integer-Nennator zu schreiben.
:::

:::esempio{titolo="Brüche zwischen aufeinanderfolgenden ganzen Zahlen einordnen"}
Die **Zahlengerade** ist eine Zeile, auf der jede Zahl ihren eigenen Punkt hat. Null ist der Ausgangspunkt, die positiven Zahlen liegen rechts und die negativen Zahlen links. Die Dehnung zwischen zwei aufeinanderfolgenden Ganzzahlen ist die **Einheit**.

Um $-\dfrac32$ zu platzieren, wird jede Einheit in zwei gleiche Teile geteilt, weil der Nenner $2$ ist und der Schritt von Null drei Halbeinheiten nach links ist. Zwei Halbeinheiten führen genau zu $-1$ und das dritte führt zu Punkt $P$, halbwegs zwischen $-2$ und $-1$. Auf der rechten Seite der Null führt eine halbe Einheit zu Punkt $Q$, was $\dfrac12$ entspricht.

Es gibt keine ganze Zahl zwischen $0$ und $1$, d.h. zwischen den beiden Zahlen, ohne dass sie einer von ihnen gleich sind. Es gibt jedoch andere rationale Zahlen, zum Beispiel $\dfrac13$ und $\dfrac23$.

::grafico{xmin=-2.65 xmax=2.55 ymin=-0.62 ymax=0.67 uguale=1 assi=0 vettori="-2.43,0,2.28,0" linee="-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08" punti="-1.5,0,pieno,P;0.5,0,pieno,Q" etichette="-2.11,-0.27,−2;-1.11,-0.27,−1;-0.05,-0.27,0;0.97,-0.27,1;1.97,-0.27,2;2.35,0.09,x" titolo="P steht für minus drei Halbe und Q für ein Halb"}
:::

## Ordnung, Betrag und Abstand

:::definizione{#retta titolo="Ordnung und Abstand auf der Zahlengeraden"}
Die Zahl, die einem Punkt auf der Zahlenzeile entspricht, ist die **Koordinate** des Punktes. Der Punkt mit der Koordinaten $0$ ist der Ursprung. Von zwei Punkten hat der weiter rechts die größere Koordinierung. Das Symbol $<$ wird "unter" und das Symbol $>$ wird "über" gelesen. Der Punkt $-5$ liegt links von der Nummer $-2$, also $-5<-2$, obwohl $-5$ weiter vom Ursprung entfernt ist.

Der **Betrag** einer Zahl $a$, auch seine Größe genannt, ist $|a|$ geschrieben und ist der Abstand seines Punktes vom Ursprung. Eine Distanz ist eine Länge, also ist sie positiv oder gar nicht. Zum Beispiel $|4|=4$. Mit Buchstaben ist die Regel

$$
|a|=\begin{cases}a&\text{falls }a\ge0\\-a&\text{falls }a<0.\end{cases}
$$

Das Symbol $\ge$ wird "über oder gleich" gelesen. Im zweiten Fall $a$ ist negativ, so dass sein gegenüberliegender $-a$ positiv ist, wie in $|-4|=-(-4)=4$.

Die Punkte mit den Koordinaten $-4$ und $4$ sind gleich weit von Null und stellen gegenüberliegende Zahlen dar. In der Abbildung beginnen die beiden Pfeile bei Null und enden bei $-4$ und bei $4$.

::grafico{xmin=-5.45 xmax=5.45 ymin=-0.82 ymax=1.15 uguale=1 assi=0 vettori="-5.17,0,5.06,0;0,0.51,-4,0.51;0,0.51,4,0.51" punti="-4,0,pieno;0,0,pieno;4,0,pieno" segmenti="-4,0.05,-4,0.53;0,0.05,0,0.53;4,0.05,4,0.53" etichette="-4.18,-0.38,−4;-0.07,-0.38,0;3.91,-0.38,4;-2.13,0.78,4;1.88,0.78,4;5.13,0.12,x" titolo="Die Punkte bei −4 und 4 liegen beide 4 Einheiten von null entfernt"}
:::

::::teorema{titolo="Mittelpunktformel"}
Der **-Mittelpunkt** zwischen zwei Punkten auf der Linie ist der Punkt, der in der gleichen Entfernung von beiden liegt.

$a$ und $b$ sind die Koordinaten der beiden Punkte, die Endpunkte genannt werden, mit $a\le b$. Das Symbol $\le$ wird als "unter oder gleich" bezeichnet. Der Mittelpunkt hat die Koordinaten $m=\dfrac{a+b}{2}$, das ist das **arithmetische Mittel** der beiden Endpunkte, d.h. ihre Summe geteilt durch zwei. Der Abstand des Mittelpunkts von jedem Endpunkt beträgt die Hälfte von $b-a$.

Der Abstand zwischen $a$ und $b$ wird $|b-a|$ geschrieben, da dieser Ausdruck unverändert bleibt, wenn die Endpunkte ausgetauscht werden. Zum Beispiel $|5-2|=|3|=3$ und $|2-5|=|-3|=3$.
:::dimostrazione
Der erforderliche Punkt wird durch die Ablösung bei $a$ und die Bewegung in Richtung $b$ durch die Hälfte der Entfernung $b-a$ erreicht. Die

$$
m=a+\frac{b-a}{2}=\frac{2a}{2}+\frac{b-a}{2}=\frac{2a+b-a}{2}=\frac{a+b}{2}.
$$

Im zweiten Schritt wird die Zahl $a$ als $\dfrac{2a}{2}$ geschrieben, so dass die beiden Brüche den gleichen Nenner haben und die Zähler hinzugefügt werden.

Der Abstand des Punktes von $a$ ist $m-a=\dfrac{b-a}{2}$. Die Entfernung von $b$ beträgt $b-m=(b-a)-\dfrac{b-a}{2}=\dfrac{b-a}{2}$. Die beiden Entfernungen sind gleich, der Punkt mit der Koordinaten $m$ ist also der Mittelpunkt. Wenn $a=b$, die Formel gibt $m=\dfrac{a+a}{2}=a$ und beide Entfernungen sind Null.
:::
::::

:::esempio{titolo="Gleicher Abstand, unterschiedliche Koordinaten"}
Die Punkte $A$ und $B$ haben die Koordinaten $-3$ und $5$. Ihre Entfernung beträgt $5-(-3)=5+3=8$. Die Hälfte der Distanz beträgt $4$, also liegt der Mittelpunkt $M$ vier Einheiten rechts von $A$ und hat die Koordinaten $m=-3+4=1$. Der Mittelpunkt liegt rechts von Null, weil der rechte Endpunkt $5$ weiter vom Ursprung entfernt ist als der linke Endpunkt $-3$.

Die Punkte in der Entfernung $d>0$ von einem Punkt mit der Koordinaten $m$, das Zentrum genannt, haben Koordinaten $m-d$ und $m+d$.

::grafico{xmin=-5 xmax=7 ymin=-1 ymax=1 uguale=1 assi=0 vettori="-4.6,0,6.5,0" punti="-3,0,pieno,A;1,0,pieno,M;5,0,pieno,B" linee="0,-0.08 0,0.08" segmenti="-3,0.09,-3,0.45;-3,0.45,1,0.45;1,0.09,1,0.45;1,0.45,5,0.45;5,0.09,5,0.45" etichette="-3.12,-0.28,−3;-0.11,-0.28,0;0.89,-0.28,1;4.89,-0.28,5;-1.05,0.59,4;2.95,0.59,4;6.63,0.08,x" titolo="Der Mittelpunkt M teilt die Strecke von A nach B in zwei je 4 Einheiten lange Teilstrecken"}
:::

:::esempio{titolo="Zwei negative Brüche vergleichen"}
Wenn zwei Brüche den gleichen positiven Nenner haben, ist der kleinere der mit dem kleineren Zähler. Um $-\dfrac56$ und $-\dfrac79$ zu vergleichen, wird der gemeinsame positive Nenner $18$ gewählt, das ist ein Vielfaches von $6$ und $9$.

$$
-\frac56=-\frac{5\cdot3}{6\cdot3}=-\frac{15}{18},\qquad
-\frac79=-\frac{7\cdot2}{9\cdot2}=-\frac{14}{18}.
$$

Die Zähler sind $-15$ und $-14$. Da $-15<-14$ ist der erste Teil kleiner, das heißt $-\dfrac56<-\dfrac79$.

Die gleiche Schlussfolgerung folgt, indem man die Entfernungen von Null, $\dfrac{15}{18}$ und $\dfrac{14}{18}$ vergleicht, weil zwei negative Zahlen die kleinere ist die eine weiter von Null. $P$ repräsentiert $-\dfrac56$ und $Q$ $-\dfrac79$.

::grafico{xmin=-0.908 xmax=-0.697 ymin=-0.067 ymax=0.084 uguale=1 assi=0 vettori="-0.894,0,-0.712,0" punti="-0.833333333,0,pieno,P;-0.777777778,0,pieno,Q" etichette="-0.844,-0.035,−5⁄6;-0.787,-0.035,−7⁄9;-0.71,0.018,x" titolo="Minus fünf Sechstel liegt links von minus sieben Neunteln"}

Das **reciproco** einer Zahl $a$, die nicht von Null ist, ist die Zahl, die mit $a$ multipliziert wird, ergibt $1$, d.h. $\dfrac1a$. Von zwei positiven Zahlen hat das kleinere das grössere gegenseitige, das heißt, für $0<a<b$ erfüllen die gegenseitigen $\dfrac1a>\dfrac1b$. In der Tat, ihr Unterschied ist

$$
\frac1a-\frac1b=\frac{b}{ab}-\frac{a}{ab}=\frac{b-a}{ab}>0,
$$

weil sowohl der Zähler $b-a$ als auch der Nenner $ab$ positiv sind. Die Schrift $ab$ zeigt das Produkt $a\cdot b$. Dieser Vergleich gibt einen direkten Weg, um positiver Bruchen mit demselben Zähler zu ordnen. Zum Beispiel $\dfrac37>\dfrac38$, weil $7<8$.
:::

## Vorzeichen, Klammerung und Rechenreihenfolge

:::definizione{#operazioni titolo="Summe, Differenz und Rechenreihenfolge"}
Die hinzugefügten Zahlen werden Addends genannt und die multiplizierten sind Faktoren. Auf der Zahlenzeile entspricht das Hinzufügen einer positiven Zahl einem Schritt nach rechts. Ein negatives Verhältnis ist dagegen eine Verschiebung nach links.

Die **Differenz** zwischen $a$ und $b$ ist die Zahl, die, wenn sie zu $b$ hinzugefügt wird, $a$ ergibt. $b$ zu subtrahieren entspricht dem Hinzufügen seines Gegenteils, d.h. $a-b=a+(-b)$. Tatsächlich gilt $(a+(-b))+b=a$. Zum Beispiel $5-(-3)=5+3=8$.

Ein Ausdruck ist ein Stück Schrift, das mehrere Operationen enthält. Die Klammern bilden eine **Gruppierung**, d.h. sie markieren einen Teil des zu berechnenden Ausdrucks und zuerst. Innerhalb einer Gruppierung und dann im ganzen Ausdruck folgen die Berechnungen dieser Reihenfolge.

1. Potenzen. Eine **Potenz** ist ein Produkt gleicher Faktoren, z.B. $2^3=2\cdot2\cdot2=8$. Die oben geschriebene Zahl $3$ ist der Exponent und zählt die Faktoren.
2. Multiplikationen und Divisionen, von links nach rechts.
3. Ergänzungen und Subtraktionen, von links nach rechts.

Zum Beispiel $20-2\cdot3^2=20-2\cdot9=20-18=2$. Der Punkt $\cdot$ steht für Multiplikation und der Doppelpunkt $:$ für Division.
:::

:::definizione{#proprieta-operazioni titolo="Kommutativ-, Assoziativ- und Distributivgesetz"}
Drei Eigenschaften ändern die Form einer Berechnung und lassen das Ergebnis gleich.

- Eigenschaften **komputativ**. Das Umtauschen der Addends einer Summe oder der Faktoren eines Produkts lässt das Ergebnis unverändert. Zum Beispiel $3+5=5+3$ und $3\cdot5=5\cdot3$. Mit Buchstaben, $a+b=b+a$ und $ab=ba$.
- Eigenschaften **assoziativ**. In einer Summe von drei Addends oder in einem Produkt aus drei Faktoren ist das Ergebnis das gleiche, je nachdem, welches Paar von benachbarten Termen zuerst berechnet wird. Zum Beispiel $(2+3)+4=2+(3+4)=9$. Mit Buchstaben, $(a+b)+c=a+(b+c)$ und $(ab)c=a(bc)$.
- Eigenschaften **distributiv**. Eine Zahl mit einer Summe zu multiplizieren entspricht der Multiplikation mit jedem Addend und dem Hinzufügen der beiden Produkte. Zum Beispiel $2\cdot(3+4)=2\cdot3+2\cdot4=14$. Mit Buchstaben, $a(b+c)=ab+ac$. Die gleiche Gleichheit, gelesen von rechts nach links, wird verwendet, um einen gemeinsamen Faktor zu berücksichtigen, wie in $6+8=2\cdot3+2\cdot4=2\cdot(3+4)$.

Die Subtraktion erlaubt nicht die gleichen Swaps oder Gruppierungen. Zum Beispiel $(9-5)-2=4-2=2$, während $9-(5-2)=9-3=6$. Um einen Unterschied mit den Eigenschaften der Addition zu berechnen, wird jede Subtraktion zuerst als Addition des Gegenteils geschrieben. Zum Beispiel $9-5-2=(9+(-5))+(-2)$ und, durch das assoziative Eigentum, $9+((-5)+(-2))=9+(-7)=2$. Mit Buchstaben dauert dies $(a+(-b))+(-c)$ bis $a+((-b)+(-c))$.
:::

:::esempio{titolo="Zwei aufeinanderfolgende Verschiebungen"}
Der Ausgangspunkt ist $-5$; dann wird $8$ hinzugefügt und $2$ subtrahiert. In der Figur ist der erste Pfeil $8$ Einheiten lang und geht von $-5$ nach rechts. Um Null zu erreichen, brauchen wir $5$ Einheiten und $8-5=3$ Einheiten, also ist die erste Verschiebung mehr als drei Einheiten und sie ist $3$. Der zweite Pfeil, $2$ Einheiten lang nach links, führt von $3$ auf $1$. Als Formel, $-5+8-2=3-2=1$.

Die beiden Züge werden zuerst hinzugefügt, die Gesamtänderung beträgt $8-2=6$, und so $-5+6=1$.

::grafico{xmin=-6.5 xmax=4.5 ymin=-0.65 ymax=1.55 uguale=1 assi=0 vettori="-6.1,0,4.18,0;-5,0.54,3,0.54;3,1.13,1,1.13" punti="-5,0,pieno;1,0,pieno;3,0,pieno" segmenti="-5,0.05,-5,0.56;1,0.05,1,1.13;3,0.05,3,1.13" etichette="-5.17,-0.29,−5;0.92,-0.29,1;2.93,-0.29,3;-1.24,0.77,+8;1.84,1.35,−2;4.24,0.09,x" titolo="Addition mit Vorzeichen auf der Zahlengeraden"}
:::

::::teorema{titolo="Vorzeichen von Produkt und Quotient"}
Zwei Zahlen, die sich von Null unterscheiden **haben dasselbe Zeichen**, wenn beide positiv sind oder beide negativ sind, und **haben andersartige Zeichen**.

Das Produkt von zwei Faktoren, die sich von Null unterscheiden, ist positiv, wenn die Faktoren dasselbe Zeichen und negativ haben, wenn sie entgegengesetzte Vorzeichen haben. Die gleiche Regel gilt für einen Quotient, wenn Dividende und Dividendengeber sich von Null unterscheiden.

Zum Beispiel $(-3)\cdot(-4)=12$, $3\cdot(-4)=-12$ und $(-12):4=-3$.
:::dimostrazione
$a$ und $b$ seien zwei positive Zahlen. Die Summe einer Zahl und ihr Gegenteil ist Null, also $b+(-b)=0$. Dies wird mit $a$ multipliziert und die Vertriebseigenschaft wird angewendet.

$$
ab+a(-b)=a\cdot(b+(-b))=a\cdot0=0.
$$

Die Zahlen $ab$ und $a(-b)$ haben die Summe Null, also $a(-b)$ ist das Gegenteil von $ab$, das heißt $a(-b)=-ab$. Da $ab$ positiv ist, ist das Produkt $a(-b)$ negativ. Das ergibt sich aus dem gleichen $(-a)b=-ab$.

Für das Produkt von zwei negativen Zahlen wird die Verteilungsstärke wieder auf $(-a)(b+(-b))$ angewendet. Man erhält $(-a)b+(-a)(-b)=(-a)\cdot0=0$. Das Produkt $(-a)(-b)$ ist also das Gegenteil von $(-a)b=-ab$, d.h. $(-a)(-b)=ab$, was positiv ist.

Das Vorzeichen des Quotient folgt dem des Produkts, weil $a:b$ die Zahl ist, die mit $b$ multipliziert wird, muss $a$ geben.
:::
::::

:::attenzione{titolo="Divisor null und Vorrangregeln"}
Für $b\ne0$ gilt $0:b=0$. Zum Beispiel $0:5=0$, weil $0\cdot5=0$.

Der Quotient $a:0$ ist immer undefiniert.

- Wenn $a\ne0$, zum Beispiel in $7:0$, keine Zahl ergibt $7$, wenn sie mit Null multipliziert wird, weil jede Zahl multipliziert mit Null gibt Null.
- Wenn $a=0$, das heißt, in $0:0$, jede Zahl gibt Null, wenn multipliziert mit Null. Der Quotient wäre nicht einzigartig, das heißt, es wäre keine einzige Zahl.

In der Kette $24:6\cdot2$ haben Teilung und Multiplikation den gleichen Vorrang, so dass die Berechnung von links geht und $(24:6)\cdot2=4\cdot2=8$ ist. Wenn $6\cdot2$ der Divisierer sein soll, ist der Ausdruck $24:(6\cdot2)$ und das Ergebnis $24:12=2$. Die beiden Gruppierungen geben verschiedene Berechnungen an.
:::

:::esempio{titolo="Ein Vorzeichen auf eine Summe verteilen"}
Betrachten wir $14-(9-2(4-7))$. Die Berechnung beginnt mit der innersten Gruppierung, die $4-7$ ist.

$$
\begin{aligned}
4-7&=-3\\[6pt]
2(4-7)&=2\cdot(-3)=-6\\[6pt]
9-2(4-7)&=9-(-6)=9+6=15\\[6pt]
14-(9-2(4-7))&=14-15=-1.
\end{aligned}
$$

Das negative Vorzeichen über die subtrahierte Gruppe zu verteilen, ergibt den gleichen Wert. Der Subtrakt $9-2(4-7)$ entspricht der Multiplikation mit $-1$ und der Zugabe. Durch die Verteilungseigenschaft ändert der Faktor $-1$ das Zeichen für jeden Term, also $-(9-2(4-7))=-9+2(4-7)$. Man erhält

$$
14-9+2(4-7)=5+2\cdot(-3)=5-6=-1.
$$
:::

## Teilbarkeit und gemeinsame Vielfache

:::definizione{#divisibilita titolo="Teiler, größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches"}
In diesem Block sind die Zahlen positive Ganzzahlen. Die Zahl $d$ ist ein **Divisor** von $a$, wenn $a=dq$ für einige ganze $q$, das heißt, wenn $a:d$ eine ganze Zahl ist. Wir sagen auch, dass $a$ ein Vielfaches von $d$ ist. $4$ ist zum Beispiel ein Divisor von $12$, weil $12=4\cdot3$.

- Die **maximale gemeinsame Trennfläche** $\operatorname{MCD}(a,b)$, in der Kurzbezeichnung ggT, ist der größte der gemeinsamen positiven Trennwände.
- Das **minimum häufig mehrfach** $\operatorname{mcm}(a,b)$ ist das kleinere der meisten positiven.

Für $8$ und $12$ gemeinsame Trennflächen sind $1,2,4$, also $\operatorname{MCD}(8,12)=4$. Die Vielfachen von $8$ sind $8,16,24,\ldots$ und die von $12$ sind $12,24,\ldots$, also $\operatorname{mcm}(8,12)=24$.

Wenn der größte gemeinsame Divisierer $1$ ist, sind die beiden Zahlen coprime oder relativ prime. $9$ und $10$ sind zum Beispiel Coprime, weil die Teiler von $9$ $1,3,9$ und die von $10$ $1,2,5,10$ sind. Sie sind coprime, obwohl jeder hat richtige Teiler, das heißt, Teiler unterscheiden sich von $1$ und von der Zahl selbst.

Eine erste Zahl ist ein ganzes größer als $1$, die als Teiler nur $1$ und sich, wie $2,3,5,7,11$. Jede ganze Zahl größer als $1$ kann als Produkt von Primzahlen geschrieben werden, und diese Art des Schreibens ist ihre Hauptfaktorisierung. Für $72$ wird die Zahl durch die kleinste Primzahl geteilt, solange die Division eine ganze Zahl ergibt, und dann durch die nächste Primzahl.

$$
72=2\cdot36=2\cdot2\cdot18=2\cdot2\cdot2\cdot9=2\cdot2\cdot2\cdot3\cdot3=2^3\cdot3^2.
$$

Genauso wie $120=2^3\cdot3\cdot5$. Die GCD und die LCM werden aus den Faktorisierungen gelesen.

- Ein gemeinsamer Teiler nimmt jede erste am meisten mit dem kleineren Exponent, weil er beide Zahlen teilen muss. Die GCD ist daher das Produkt der gemeinsamen Primzahlen mit dem kleineren Exponenten.
- Ein häufiges Vielfaches enthält mindestens jede erste mit dem Hauptexponent, da es durch beide Zahlen teilbar sein muss. Das LCM ist daher das Produkt aller Primzahlen, die mit dem größeren Exponenten auftreten.

Für $72$ und $120$ erhält man

$$
\operatorname{MCD}(72,120)=2^3\cdot3=24,\qquad
\operatorname{mcm}(72,120)=2^3\cdot3^2\cdot5=360.
$$

Die Quotienten $72:24=3$ und $120:24=5$ sind Coprime, weil die Teilung durch die GCD den gesamten gemeinsamen Faktor entfernt.
:::

::::teorema{titolo="Euklidischer Algorithmus"}
Ein **Algorithmus** ist ein Verfahren, das aus Schritten besteht, die bis zum Erreichen des Ergebnisses wiederholt werden. Der Euklidische Algorithmus findet die GCD durch eine Reihe von Divisionen, ohne Prime Faktorisierung.

Die **Division mit Rest**von $a$ durch $b$ findet den Quotient $q$, das heißt, wie oft $b$ in $a$ geht, und die**remainder** $r$, das heißt, wie viel übrig bleibt. $a=bq+r$ mit $0\le r<b$. Zum Beispiel $17=5\cdot3+2$.

Für zwei positive Ganzzahl $a$ und $b$, mit $a=bq+r$ ihre Teilung mit Rest, haben wir

$$
\operatorname{MCD}(a,b)=\begin{cases}\operatorname{MCD}(b,r)&\text{falls }r>0\\ b&\text{falls }r=0.\end{cases}
$$

Die Teilung wird daher wiederholt, jedes Mal zwischen dem Divisierer und dem Rest des vorherigen Schritts, bis der Rest Null ist.
:::dimostrazione
Wenn eine Zahl $d$ zwei Zahlen $dh$ und $dk$ teilt, dann teilt sie auch ihre Summe und ihren Unterschied, weil durch die Verteilungseigenschaft $dh+dk=d(h+k)$ und $dh-dk=d(h-k)$. Wenn $d$ $b$ teilt, teilt es auch sein Mehrfach $bq$.

$d$ sei ein Teiler von $a$ und $b$. Dann teilt $d$ $bq$ und teilt damit auch den Unterschied $a-bq=r$. Umgekehrt soll $d$ ein Divisor von $b$ und $r$ sein. Dann teilt $d$ $bq$ und teilt damit auch die Summe $bq+r=a$. Die beiden Paare haben also die gleichen gemeinsamen Teiler.

Wenn $r=0$, dann $a=bq$ und so $b$ teilt $a$. Da kein Divisor von $b$ größer als $b$ ist, ist der größte gemeinsame Divisor $b$.

In jeder Division ist der Rest weniger als der Divisierer, und der Divisierer ist der Rest des vorherigen Schritts. Bei wiederholter Teilung nehmen die positiven Reste bei jedem Schritt ab, so dass ein Rest schließlich Null sein muss. Der letzte verwendete Divisor ist der größte gemeinsame Divisor.
:::
::::

:::esempio{titolo="Den ggT mithilfe der Reste berechnen"}
Für $132$ und $84$ werden die Divisionen mit Resten berechnet. In jeder Zeile werden der Divisor und der Rest zur Dividende und der Divisor der nächsten Reihe.

$$
\begin{aligned}
132&=84\cdot1+48\\
84&=48\cdot1+36\\
48&=36\cdot1+12\\
36&=12\cdot3+0.
\end{aligned}
$$

Die letzte Division hat Rest Null, so dass der größte gemeinsame Divisor der letzte Divisor verwendet wird und $12$ entspricht. Die Zahlen $132:12=11$ und $84:12=7$, die durch die Division des ursprünglichen Paares durch $12$ erhalten wurden, haben nur $1$ als gemeinsamen Divisor.
:::

:::esempio{titolo="Einen gemeinsamen Zeitpunkt bestimmen"}
Zwei Signale, A und B, starten zusammen mit der Zeit $0$ und wiederholen alle $8$ und alle $12$ Sekunden. Die Frage ist das erste Mal, nach dem Start, zu dem sie sich gemeinsam wiederholen.

Die ersten positiven Zeiten des Signals A sind $8$, $16$ und $24$, Vielfache von $8$. Die Signal B sind $12$ und $24$, Vielfache von $12$. Das Treffen erfordert einen gemeinsamen Moment für die beiden Folgen, das heißt ein gemeinsames Vielfaches von $8$ und $12$, und das erste ist $\operatorname{mcm}(8,12)=24$. Die Signale treten also nach $24\,\mathrm{s}$ wieder zusammen, wo $\mathrm{s}$ das Symbol für die zweite ist.

Die **Periode** eines Signals ist die Zeit zwischen einer Wiederholung und der nächsten, und die Zeit $24\,\mathrm{s}$ entspricht $24:8=3$ Signalperioden A und $24:12=2$ Signalperioden B. In der Abbildung zeigt die obere Reihe die Zeiten von A und die untere Reihe die von B.

::grafico{xmin=-2 xmax=27 ymin=-1.2 ymax=3.2 assi=0 vettori="-1,0,25.9,0" linee="0,2 24,2;0,1 24,1" punti="0,2,pieno;8,2,pieno;16,2,pieno;24,2,pieno;0,1,pieno;12,1,pieno;24,1,pieno" segmenti="24,0.05,24,2.13" etichette="-1,2.56,A;-1,1.47,B;0,-0.67,0;7.65,-0.67,8;11.5,-0.67,12;15.55,-0.67,16;23.5,-0.67,24;26,0.25,t" titolo="Das erste Treffen nach dem Start erfolgt nach 24 Sekunden"}
:::

## Gleichwertige Brüche und Rechenoperationen

::::teorema{#frazioni titolo="Gleichwertigkeit und Vergleich von Brüchen"}
Zwei Brüche sind **äquivalent**, wenn sie dieselbe Zahl repräsentieren. Die Multiplikation des Zählers und des Nenners mit derselben Zahl, die sich von Null unterscheidet, ergibt einen äquivalenten Bruch, zum Beispiel $\dfrac23=\dfrac{2\cdot2}{3\cdot2}=\dfrac46$. Der umgekehrte Schritt, geteilt durch einen gemeinsamen Divisor, wird als Vereinfachung des Bruchs bezeichnet.

Für $a,b,c,d\in\mathbb Z$ mit $b\ne0$ und $d\ne0$ haben wir $\dfrac ab=\dfrac cd$ *if und nur wenn* $ad=bc$. Der Satz "wenn und nur wenn" zeigt an, dass die beiden Gleichheiten beide wahr oder beide falsch sind. Die Produkte $ad$ und $bc$ werden **Cross-Products** genannt. Für $\dfrac23$ und $\dfrac46$ sind es $2\cdot6=12$ und $3\cdot4=12$.

Wenn außerdem die beiden Nenner positiv sind, ist die Reihenfolge der Brüche die gleiche wie die Reihenfolge der $ad$ und $bc$. Für $\dfrac23$ und $\dfrac34$ sind die Produkte $2\cdot4=8$ und $3\cdot3=9$. Da $8<9$, ergibt es $\dfrac23<\dfrac34$.
:::dimostrazione
Die beiden **Seiten** einer Gleichheit sind die Ausdrücke links und rechts des gleichen Vorzeichens. Beide Seiten von $\dfrac ab=\dfrac cd$ werden mit $bd$ multipliziert, was sich von Null unterscheidet, weil $b$ und $d$ sich unterscheiden. Auf der linken Seite wird $b$ vereinfacht und $ad$ bleibt, auf der rechten Seite $d$ vereinfacht und $bc$ bleibt. Damit wird die Gleichheit zwischen den Brüchen in die Gleichheit zwischen den Produkten umgewandelt $ad=bc$. Umgekehrt, Division durch $bd$ beide Seiten von $ad=bc$ Sie zurück zum ursprünglichen Schreiben.

Der Vergleich benutzt eine Eigenschaft von Ungleichungen. Die Vervielfachung beider Seiten durch eine positive Zahl bewahrt die Richtung. Wenn $b>0$ und $d>0$, der Faktor $bd$ ist auch positiv, so multiplizieren mit $bd$ behält die Richtung. Also $\dfrac ab<\dfrac cd$ ergibt $ad<bc$.
:::
::::

:::esempio{titolo="Kürzen und einen gemeinsamen Nenner wählen"}
Eine Bruch **auf die niedrigsten Terme** zu reduzieren bedeutet, den Zähler und den Nenner durch ihren größten gemeinsamen Divisor zu teilen. Für $\dfrac{18}{24}$ ist der größte gemeinsame Teiler von $18$ und $24$ $6$, also

$$
\frac{18}{24}=\frac{18:6}{24:6}=\frac34.
$$

Zähler und Nenner sind nun coprime.

Um $\dfrac23$ und $\dfrac14$ hinzuzufügen, wird eine Teilung der Einheit in Teile gewählt, die für beide Addends funktionieren, d.h. eine Teilung der Einheit in gleiche Teile, die sowohl Drittel als auch Viertel messen. Zwölftel arbeiten, weil $12$ ein Vielfaches von $3$ und $4$ ist.

$$
\frac23=\frac{2\cdot4}{3\cdot4}=\frac8{12},\qquad
\frac14=\frac{1\cdot3}{4\cdot3}=\frac3{12}.
$$

Zwei Drittel nehmen acht Zwölftel und ein Viertel drei. Mit dem gleichen Nenner werden die Zähler hinzugefügt.

$$
\frac23+\frac14=\frac8{12}+\frac3{12}=\frac{11}{12}.
$$

In der Abbildung ist die Einheit in $12$ Teile unterteilt und die beiden Mengen nebeneinander platziert. Der letzte Teil ist leer, weil man einen weiteren zwölften benötigt.

::grafico{xmin=-0.8 xmax=12.8 ymin=-0.65 ymax=2.25 assi=0 poligoni="0,0.68 8,0.68 8,1.45 0,1.45;8,0.68 11,0.68 11,1.45 8,1.45" linee="0,0.68 12,0.68 12,1.45 0,1.45 0,0.68;1,0.68 1,1.45;2,0.68 2,1.45;3,0.68 3,1.45;4,0.68 4,1.45;5,0.68 5,1.45;6,0.68 6,1.45;7,0.68 7,1.45;8,0.68 8,1.45;9,0.68 9,1.45;10,0.68 10,1.45;11,0.68 11,1.45" etichette="3.31,1.84,8 parti;8.71,1.84,3 parti;0,-0.05,0;11.79,-0.05,1" titolo="Summe aus acht Zwölfteln und drei Zwölfteln derselben Einheit"}
:::

::::teorema{titolo="Multiplikation und Division von Brüchen"}
Das Produkt aus zwei Brüche hat das Produkt der Zähler als Zähler und das Produkt der Nenner als Nenner. Zum Beispiel $\dfrac23\cdot\dfrac45=\dfrac{2\cdot4}{3\cdot5}=\dfrac8{15}$.

Die gegenseitige Abweichung eines Bruchs von Null wird durch den Austausch des Zählers und des Nenners erreicht. Der Gegenwert von $\dfrac45$ ist $\dfrac54$, weil $\dfrac45\cdot\dfrac54=\dfrac{20}{20}=1$. Die Teilung durch einen Bruch entspricht der Multiplikation mit seinem Gegenwert. Zum Beispiel $\dfrac23:\dfrac45=\dfrac23\cdot\dfrac54=\dfrac{10}{12}=\dfrac56$.

Mit Buchstaben, lassen $\dfrac ab$ und $\dfrac cd$ rationale Zahlen mit $b\ne0$ und $d\ne0$ sein. Das Produkt ist $\dfrac{ac}{bd}$. Wenn $c\ne0$, ihr Quotient $\dfrac ab\cdot\dfrac dc$ beträgt. Der Punkt $\dfrac dc$ ist die Gegenstelle des Divisierers.
:::dimostrazione
Der Bruch $\dfrac ab$ ist das Produkt von $a$ und $\dfrac1b$, das die gegenseitige von $b$ ist. Also gilt $\dfrac ab\cdot\dfrac cd=a\cdot\dfrac1b\cdot c\cdot\dfrac1d$. Zur Berechnung des Produkts werden die Zähler und die Gegensätze der Nenner getrennt gruppiert, da Multiplikation assoziativ und komutativ ist. Man erhält $(ac)\cdot\left(\dfrac1b\cdot\dfrac1d\right)$. Die Zahl $\dfrac1b\cdot\dfrac1d$ ist die Gegenzahl von $bd$, weil die Multiplikation mit $bd$ $1$ ergibt. Dies gibt das Produkt der Zähler geteilt durch das Produkt der Nenner, $\dfrac{ac}{bd}$.

Für die Teilung ist das Ziel eine rationale Zahl $q$, die $q\cdot\dfrac cd=\dfrac ab$ erfüllt, d.h. die Zahl, die die Dividende gibt, wenn sie mit dem Divisor multipliziert wird. Da $\dfrac cd\cdot\dfrac dc=1$, beide Seiten mit $\dfrac dc$ Blätter $q$ auf der linken Seite multiplizieren und gibt $q=\dfrac ab\cdot\dfrac dc$. Das Multiplying des Ergebnisses durch den Divisor bestätigt, dass es die Dividende zurückgibt, weil $\dfrac ab\cdot\dfrac dc\cdot\dfrac cd=\dfrac ab\cdot1=\dfrac ab$.
:::
::::

:::esempio{titolo="Ein Bruchteil eines Bruchs"}
Nehmen Sie drei Viertel von zwei Dritteln eines Einheits-Rechtecks, das heißt, von Fläche $1$. Unter "drei Viertel" einer Menge, bedeutet die Multiplikation mit $\dfrac34$. Das Rechteck ist in drei gleiche Spalten und vier gleiche Reihen unterteilt. Diese bildet $3\cdot4=12$ gleiche Zellen. Zwei Spalten repräsentieren $\dfrac23$ des Rechtecks. In diesen beiden Spalten, d.h. $\dfrac34$, wählen drei Reihen von vier Zeilen aus, die $2\cdot3=6$ der zwölf Zellen auswählen. Das sind die schattigen Zellen in der Figur. Die gewählte Fläche ist also $\dfrac{6}{12}=\dfrac12$, was die Produktregel gibt, $\dfrac34\cdot\dfrac23=\dfrac{3\cdot2}{4\cdot3}=\dfrac6{12}$.

::grafico{xmin=-0.45 xmax=3.45 ymin=-0.35 ymax=4.65 uguale=1 assi=0 poligoni="0,0 2,0 2,3 0,3" linee="0,0 3,0 3,4 0,4 0,0;1,0 1,4;2,0 2,4;0,1 3,1;0,2 3,2;0,3 3,3" titolo="Zwei Spalten mit je drei Zeilen ergeben sechs der zwölf Zellen"}
:::

:::attenzione{titolo="Einen gemeinsamen Faktor aller Glieder kürzen"}
In einem Bruch wird eine Zahl nur dann storniert, wenn sie ein Faktor des gesamten Zählers und des gesamten Nenners ist. Im Bruch $\dfrac{6+9}{3}$ ist der Zähler eine Summe. Die Zahl $3$ ist ein Faktor beider Addends, also wird sie aus der gesamten Summe, $6+9=3(2+3)$, herausgenommen und mit dem Nenner abgesagt.

$$
\frac{6+9}{3}=\frac{3(2+3)}3=2+3=5.
$$

Die Berechnung $\dfrac{6+9}{6}=1+9$ ist falsch, da der $6$ im Nenner nur mit dem ersten Addend gestrichen wurde. Die Division durch sechs Mittel, die Verteilung jedes Addend durch sechs, so dass der Wert ist $\dfrac{15}{6}=\dfrac52$, während $1+9=10$.
:::

## Endliche und periodische Dezimalzahlen

::::teorema{#decimali titolo="Divisionsrest und Dezimalschreibweise"}
Die Dezimaldarstellung eines Bruchs wird durch Division des Zählers durch den Nenner ermittelt. Es gibt zwei Fälle.

- Die Division endet. Das Schreiben ist **end**, d.h. es hat eine endgültige Zahl von Zahlen nach dem Komma, wie in $\dfrac34=0{,}75$.
- Die Teilung endet nicht, und von einem Punkt an, auf eine Gruppe von Ziffern, der **wiederholt Teil** oder Periode, wiederholt sich ohne Ende. Schreiben ist **periodisch**, wie in $\dfrac13=0{,}333\ldots$, und die Periode wird einmal mit einem Bindestrich über, $\dfrac13=0{,}\overline3$ geschrieben.

Ein rationales hat endliche oder periodische Dezimalstellen.

Bei einem reduzierten Bruchsanteil mit positivem Nenner endet die Darstellung genau dann, wenn die Primfaktorisierung des Nenners nur die Primzahlen $2$ und $5$ enthält. Als Formel hat der Nenner die Form $2^u5^v$, wobei $u,v$ nichtnegative Ganzzahlen sind, d.h. größer oder gleich Null. Eine Potenz mit Nullexponent beträgt $1$, also erfüllt auch der Nenner $1=2^0\cdot5^0$ die Bedingung.

$\dfrac7{40}$ hat beispielsweise eine Schlussdarstellung, weil $40=2^3\cdot5$, während $\dfrac7{24}$ eine Wiederholungsdarstellung hat, weil $24=2^3\cdot3$ die Grundform $3$ enthält.
:::dimostrazione
Nach dem ganzen Teil wird jede Dezimalstelle durch Multiplikation des Rests mit $10$ und Division durch den Nenner $b$ erreicht. Der Rest einer Division um $b$ ist weniger als $b$, so dass die möglichen Reste $0,1,\ldots,b-1$ sind. Wenn Null auftritt, endet die Division und die Darstellung endet. Ansonsten liegen die Reste zwischen $1$ und $b-1$, so dass innerhalb von $b$ Schritten ein Rest zurückkommt. Die folgenden Schritte wiederholen sich, weil sie von dem gleichen Wert beginnen und die Darstellung wiederholt sich.

Eine Dezimalstelle mit $k$ Ziffern nach dem Komma ist ein Bruch mit dem Nenner $10^k$, z. B. $0{,}175=\dfrac{175}{1000}$ mit $k=3$. Da $10=2\cdot5$, es ist $10^k=2^k5^k$. In den niedrigsten Zahlen teilt der Nenner $10^k$, so dass die einzig möglichen Primzahlen $2$ und $5$ sind.

Umgekehrt, wenn der Nenner $2^u5^v$ ist, wählen Sie $k\ge\max(u,v)$, wo $\max(u,v)$ die größer von $u$ und $v$ bezeichnet. Der Nenner teilt $10^k=2^k5^k$, weil seine Exponenten kleiner oder gleich $k$ sind. Die Multiplikation des Zählers und des Nenners durch den Quotient von $10^k$ und $2^u5^v$ ergibt eine äquivalente Bruch mit dem Nenner $10^k$, so dass die Dezimalzahl endet. Für $\dfrac7{40}$ hat man $k=3$ und $\dfrac7{40}=\dfrac{7\cdot25}{40\cdot25}=\dfrac{175}{1000}=0{,}175$.
:::
::::

:::esempio{titolo="Eine Periode an den Resten erkennen"}
Es teilt sich $7$ durch $24$. Die Zahl $24$ geht in $7$ Null-Zeiten, so dass der ganze Teil Null ist und der erste Rest $7$ ist. Bei jedem Schritt wird der Rest durch $10$ multipliziert und durch $24$ geteilt. Der Quotient ist die neue Dezimalstelle und der Rest bewegt sich in die nächste Zeile der Tabelle.

| Eingang | Zehnmal mehr als alles andere | Verschlüsselung | Neuer Rest |
| --- | --- | --- | --- |
| $7$ | $70$ | $2$ | $22$ |
| $22$ | $220$ | $9$ | $4$ |
| $4$ | $40$ | $1$ | $16$ |
| $16$ | $160$ | $6$ | $16$ |

In der letzten Reihe reproduziert der Rest $16$, so dass der Punkt $6$ bei jedem späteren Schritt produziert wird. Das Schreiben ist $0{,}291666\ldots=0{,}291\overline6$. Der Zeitraum ist $6$. Die Punkte $291$ bilden den Teil der Dezimalstelle vor dem wiederholenden Teil, den **nicht wiederholenden Teil** genannt.
:::

:::esempio{titolo="Von der periodischen Dezimalzahl zum Bruch"}
Der Bruch, der eine gegebene Dezimaldarstellung hat, wird als seine **generierende Bruch** bezeichnet. Sie suchen nach dem von $z=0{,}2\overline{15}=0{,}2151515\ldots$ Die Anti-Periode ist $2$ und der Zeitraum ist $15$.

Die Multiplikation um $10$ bringt den Punkt zum Anfang des Wiederholungsteils. Eine weitere Multiplikation mit $100$ bewegt das Komma um zwei Stellen, wie viele Zahlen der Periode sind, und hinterlässt nach dem Komma die gleiche Reihenfolge. Daher gilt

$$
\begin{aligned}
10z&=2{,}\overline{15}\\
1000z&=215{,}\overline{15}\\
1000z-10z&=215{,}\overline{15}-2{,}\overline{15}\\
990z&=213\\
z&=\frac{213}{990}=\frac{71}{330}.
\end{aligned}
$$

Die sich wiederholenden Teile stornieren im Unterschied. Im letzten Schritt werden beide Seiten durch $990$ geteilt und der Bruch durch $3$ vereinfacht. Der erzielte Wert ist größer als $0{,}2$ und ist weniger als $0{,}22$, entsprechend den ersten beiden Ziffern der ursprünglichen Schrift.
:::

## Rechenoperationen und ihre Deutung in Sachaufgaben

:::esempio{#problemi titolo="Den Quotienten wählen und den Rest deuten"}
Eine Schachtel enthält $31$ rote und $23$ blaue Pens. Jede Packung enthält $4$ rote Pens und $3$ blaue Pens. Die Frage ist die Anzahl der kompletten Packungen und die Anzahl der Pens übrig.

Die Divisionen mit Rest $31=7\cdot4+3$ und $23=7\cdot3+2$ zeigen, dass sowohl der rote als auch der blaue Stift für $7$ Packungen ausreichen. Ein Achter würde $8\cdot4=32$ rote Stifte und $8\cdot3=24$ blaue Stifte erfordern, mehr als verfügbar sind. So bleiben drei rote Stifte und zwei blaue Stifte außerhalb der Packungen. Mit zwei verschiedenen Quotienten wäre die Anzahl der kompletten Packungen die kleinere der beiden.

Nach dem Verschenken von zwei Packungen bleiben $7-2=5$ Packungen und die $3+2=5$ losen Pens übrig. Jede Packung enthält $4+3=7$ Pens, so dass insgesamt $5\cdot7+5=40$ Pens sind. Die Ablösung der $2\cdot7=14$ Pens weg von der ursprünglichen $31+23=54$ ergibt das gleiche Ergebnis, weil $54-14=40$.

Der Quotient zählt komplette Packungen, der Rest einzelne Pens. Die Packungen und Pens sind zwei verschiedene Maßeinheiten, so dass die $5$ Packungen mit dem Produkt $5\cdot7$ in Pens umgewandelt werden, bevor die $5$ lose Pens hinzugefügt werden. Die beiden Einheiten unterscheiden auch die Schritte im Check.
:::

:::esempio{titolo="Das Ganze erkennen, auf das sich ein Bruch bezieht"}
Ein Behälter ist für $\dfrac34$ des Fassungsvermögens, d. h. der maximalen Menge, die es enthält, mit Wasser gefüllt. Dann wird $\dfrac13$ des darin enthaltenen Wassers entfernt. Da das dritte auf das Wasser bezieht, beträgt die Menge entfernt $\dfrac13\cdot\dfrac34=\dfrac3{12}=\dfrac14$ der Gesamtkapazität. Der Bruch, der bleibt, ist

$$
\frac34-\frac14=\frac24=\frac12.
$$

Als Check wird einmal $\dfrac13$ des Wassers entfernt, $1-\dfrac13=\dfrac23$ davon bleibt übrig. Das Produkt $\dfrac23\cdot\dfrac34=\dfrac6{12}=\dfrac12$ gibt den gleichen Anteil der Kapazität an.

In der Abbildung ist der Behälter in vier gleiche Teile unterteilt. Die ersten beiden bleiben voll und die dritte stellt das Wasser entfernt.

::grafico{xmin=-0.6 xmax=4.6 ymin=-0.65 ymax=1.85 assi=0 poligoni="0,0.08 2,0.08 2,0.86 0,0.86;2,0.08 3,0.08 3,0.86 2,0.86" linee="0,0.08 4,0.08 4,0.86 0,0.86 0,0.08;1,0.08 1,0.86;2,0.08 2,0.86;3,0.08 3,0.86" etichette="0.48,1.22,Resta;2.14,1.22,Prelievo" titolo="Der dritte Teil steht für das entnommene Wasser"}
:::
