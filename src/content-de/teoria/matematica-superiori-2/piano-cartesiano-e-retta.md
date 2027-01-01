---
titolo: "Kartesisches Koordinatensystem und Geraden"
sommario: "Abstände, Mittelpunkt, Geradengleichungen, Steigung, Parallelität, Rechtwinkligkeit und Schnittpunkte."
---

Im kartesischen Koordinatensystem beschreiben zwei Zahlen, die Koordinaten, einen Punkt. Eine Gerade beschreibt man mit einer Gleichung. Zum Beispiel liegen die Punkte $(0;1)$ und $(2;5)$ auf der Geraden $y=2x+1$. Mit Koordinaten kannst du Längen, Mittelpunkte, Steigungen, Schnittpunkte und Abstände berechnen und sogar zwei Tarife vergleichen.

## Achsen, Quadranten und Ablesen von Punkten

:::definizione{#lettura-coordinate titolo="Zwei Koordinaten, zwei Richtungen"}
Die kartesische Ebene wird durch zwei senkrechte Geraden gebildet, das heißt Geraden, die sich im rechten Winkel treffen. Die horizontale Gerade ist die $x$-Achse, die vertikale Gerade die $y$-Achse. Der Punkt, an dem sie sich treffen, ist die **Herkunft** $O(0;0)$. Jeder Punkt hat zwei Koordinaten, die in Klammern geschrieben und durch ein Semikolon getrennt sind. Die erste ist **ascassi**und die zweite ist**ascassi**.

Die Abszisse wird entlang der horizontalen Achse mit positiven nach rechts und negativen nach links gelesen. Die Sortierung wird entlang der vertikalen Achse mit positiven und negativen Werten nach oben gelesen. Um $A(-3;2)$ zu finden, starten Sie am Ursprung und verschieben Sie drei Einheiten links und zwei nach oben.

Die beiden Achsen teilen die Ebene in vier **Quadranten**, nummeriert gegen den Uhrzeigersinn, beginnend von oben rechts.

- Im ersten Quadranten $x>0$ und $y>0$.
- Im zweiten Quadranten $x<0$ und $y>0$.
- Im dritten Quadranten $x<0$ und $y<0$.
- Im vierten Quadranten $x>0$ und $y<0$.

$A$ ist also im zweiten Quadranten, $B(2;-1)$ rechts und unten, im vierten.

Die Strecken in der Abbildung, die von jedem Punkt zu den Achsen gehen, sind die Projektionen des Punktes auf die Achsen. Die $A$ erreichen $-3$ und $2$, die Koordinaten.

::grafico{xmin=-4.6 xmax=3.6 ymin=-2.4 ymax=3.7 uguale=1 punti="-3,2,pieno,A;2,-1,pieno,B" segmenti="-3,0,-3,2;-3,2,0,2;2,0,2,-1;0,-1,2,-1" titolo="Die Projektionen auf die Achsen liefern die Koordinaten $A(-3;2)$ und $B(2;-1)$"}

Ein Punkt auf der horizontalen Achse hat null angeordnet, während ein Punkt auf der vertikalen Achse Null sägt. Die Reflexion eines Punktes über eine Achse bedeutet, dass der symmetrische Punkt auf der anderen Seite der Achse in demselben Abstand liegt. Die Reflexion von $A$ zur vertikalen Achse ändert nur das Axiszeichen und gibt $(3;2)$. Es in Bezug auf die Horizontalachse zu reflektieren ändert nur das Vorzeichen der Sortierung und gibt $(-3;-2)$.

Der Betrag einer Zahl ist die Zahl ohne Zeichen, z.B. $|-3|=3$ und $|2|=2$. Der Abstand eines Punktes zur vertikalen Achse ist der Betrag seiner Abszisse, also ist $A$ von der vertikalen Achse $3$ entfernt. Der Abstand zur Horizontalachse ist der Betrag der Sortierung, so dass $A$ von der Horizontalachse $2$ entfernt ist.
:::

## Koordinaten und Strecken

:::definizione{#coordinate titolo="Abstand und Mittelpunkt"}
Ein allgemeiner Punkt ist $P(x_P;y_P)$, wo $x_P$ (es heißt "x von P") ist seine Abszisse und $y_P$ ist seine Ordnung. Für zwei Punkte $A$ und $B$ sind die Unterschiede $x_B-x_A$ und $y_B-y_A$ die horizontalen und vertikalen Verschiebungen von $A$ bis $B$, auch geschrieben $\Delta x$ und $\Delta y$ ($\Delta$ ist der griechische Großbuchstaben delta). Valgono
$$
AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2},\qquad
M\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right).
$$
Die erste Formel gibt die Länge der Strecke $AB$ an, d.h. die **-Distanz** zwischen den beiden Punkten. Die Strecke $AB$ ist die Hypotenuse eines rechtwinkligen Dreiecks, dessen Katheten parallel zu den Achsen mit den Längen $|x_B-x_A|$ und $|y_B-y_A|$ liegen. Durch den Pythagoreen Satz ist das Quadrat der Hypotenuse die Summe der Quadrate der Katheten, die die Formel gibt. Der Betrag kann ausgelassen werden, da eine Zahl und ihr Gegenteil das gleiche Quadrat haben.

Die zweite Formel gibt den **-Mittelpunkt**$M$ an, d.h. den Punkt der Strecke auf halbem Wege zwischen $A$ und $B$; $M$ ist**-gleichwertig** von $A$ und $B$, d.h. er ist der gleiche Abstand von beiden. Um $M$ zu erreichen, deckt man die Hälfte der horizontalen und die Hälfte der vertikalen Verschiebung ab, so dass jede Koordinatenkoordinate von $M$ die Mittelwerte der Koordinaten der Endpunkte ist, d.h. ihre Summe geteilt durch $2$.

Für $A(1;2)$ und $B(4;6)$ erhält man
$$
\begin{aligned}
AB&=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=\sqrt{25}=5,\\[6pt]
M&=\left(\frac{1+4}2;\frac{2+6}2\right)=\left(\frac52;4\right).
\end{aligned}
$$
Ein horizontales Strecke hat die Extreme mit der gleichen Ordnung, und seine Länge ist der Betrag des Unterschieds der Abszisse. Ein vertikales Strecke hat die Extreme mit der gleichen Abszisse, und seine Länge ist der Betrag der Differenz der bestellten.

::grafico{linee="1,2 4,6;1,2 4,2 4,6" punti="1,2,pieno,A;4,6,pieno,B;2.5,4,pieno,M" xmin=0 xmax=6 ymin=0 ymax=8 uguale=1 titolo="Die Koordinatendifferenzen ergeben die Kathetenlängen und $M$ ist der Mittelpunkt"}
:::

:::esempio{titolo="Einen Endpunkt aus dem Mittelpunkt bestimmen"}
$M(1;3)$ ist der Mittelpunkt einer Strecke mit Endpunkt $A(-2;5)$. Von $A$ zu $M$ Die Aszitese steigt um $1-(-2)=3$ und die Ordnung nimmt ab $5-3=2$. Der Mittelpunkt teilt die Strecke in zwei gleiche Teile, so dass $B$ die gleiche Verschiebung wiederholt wird. Das ergibt $B(1+3;3-2)$, das heißt $B(4;1)$. Tatsächlich geben die Mittel $\dfrac{-2+4}2=1$ und $\dfrac{5+1}2=3$ zurück.

Die Methode funktioniert auch, wenn eine der beiden Verschiebungen Null ist. Wenn die Axt von $A$ und $M$ zusammenfällt, dann auch mit der Abszisse von $B$.
:::

:::esempio{titolo="Ein vorgegebener Abstand kann zwei Punkte ergeben"}
Wir suchen nach einem Punkt $Q(x;0)$ auf der horizontalen Achse im Abstand $5$ von $P(5;4)$. Die vertikale Verschiebung zwischen $Q$ und $P$ beträgt immer $4-0=4$, was auch immer $x$ ist. Die Distanzformel, mit beiden Seiten quadratisch, gibt
$$
(x-5)^2+16=25,\qquad (x-5)^2=9.
$$
Die Zahlen, deren Quadrat $9$ ist $3$ und $-3$, also $x-5=3$ oder $x-5=-3$. Die Abszisse von $Q$ ist also $8$ oder $2$. Die beiden Punkte sind gleich weit von $P$, weil die horizontalen Verschiebungen $3$ und $-3$ Gegensätze sind und das gleiche Quadrat haben. Wenn $x>5$ auch benötigt wird, bleibt nur noch $(8;0)$ übrig.
:::

## Explizite Geradengleichung

:::definizione{#pendenza titolo="Steigung und Achsenabschnitt"}
Eine nicht vertikale Gerade hat Gleichung $y=mx+q$, die als **Ausdrückliche Form** bezeichnet wird, weil $y$ im linken Seite, d.h. links vom gleichen Mitglied isoliert ist. Ein Punkt liegt auf der Linie, wenn seine Koordinaten die Gleichheit wahr machen. Die Zahl $m$ ist der **Steigung** oder Steigung, d. h. das Verhältnis zwischen der Veränderung der Sortierung und der Änderung der Aszites zwischen zwei Punkten der Gerade. Die Zahl $q$ ist der**Achsenabschnitt**, d. h. die Reihenfolge der Stelle, an der die Gerade die vertikale Achse trifft, da $x=0$ $y=m\cdot0+q=q$ beträgt.

Für zwei Punkte mit unterschiedlichen Abszisse,
$$
m=\frac{y_B-y_A}{x_B-x_A}.
$$
$A(0;1)$ und $B(2;5)$ betrug $m=\dfrac{5-1}{2-0}=\dfrac42=2$. Der Punkt $A$ hat $0$ swiss, also steht sie auf der vertikalen Achse und $q=1$. Die Gerade ist daher $y=2x+1$. Mit $x$ erhöht sich um eins, $y$ erhöht sich um zwei.

Eine Gerade wird immer größer, wenn sie nach rechts und abwärts geht, wenn sie abfällt.

- Für $m>0$ steigt die Gerade.
- Für $m<0$ nimmt die Gerade ab.
- Für $m=0$ ist die Gerade horizontal und hat die Gleichung $y=q$.

Die Punkte einer vertikalen Gerade haben alle die gleiche Abszisse $k$, also hat die Gerade Gleichung $x=k$. Zwischen zwei Punkten ist die Veränderung der Axt Null, und das Verhältnis kann nicht berechnet werden, so dass die vertikale Gerade keinen Steigung hat.

In der Abbildung $y=2x+1$ steigt und $y=-x+1$ fällt; beide passieren $(0;1)$, weil sie Achsenabschnitt $1$ haben.

::grafico{f="2*x+1;-x+1" xmin=-3 xmax=4 ymin=-4 ymax=7 titolo="Steigende und fallende Gerade mit demselben y-Achsenabschnitt"}
:::

::::teorema{#pendenza-costante titolo="Die vertikale Änderung je horizontaler Einheit ist konstant"}
Auf der Geraden $y=mx+q$ gilt für zwei verschiedene Punkte das Verhältnis zwischen der Veränderung der Ordnung und der Änderung der Abszissen immer $m$. Der Schnitt $q$ setzt die Höhe, das heißt die Ordnung, des Punkts der Geraden auf der vertikalen Achse fest und entfernt sich, wenn man die Sortierung von zwei Punkten abzieht.

:::dimostrazione
$A$ und $B$ sind zwei verschiedene Punkte der Geraden. Ihre Koordinaten erfüllen die Gleichung, also $y_A=mx_A+q$ und $y_B=mx_B+q$. Die erste Gleichheit von der zweiten abzuziehen, $q$ storniert und, Faktorisierung $m$, wir erhalten
$$
y_B-y_A=mx_B+q-mx_A-q=m(x_B-x_A).
$$
Die Assysses von $A$ und $B$ sind unterschiedlich, weil die Gleichung eine einzige Ordnung jedem Abszisse und zwei Punkte der Geraden mit derselben Abszisse zuordnen würde. Wir können also durch $x_B-x_A$ teilen, was $\dfrac{y_B-y_A}{x_B-x_A}=m$ ergibt. Das Verhältnis hält auch bei der Bewegung entlang der Geraden von $B$ bis $A$, weil Zähler und Nenner beide Änderungszeichen.
:::
::::

:::esempio{titolo="Steigung bei einer negativen Änderung"}
Auf der Geraden für $A(-2;4)$ und $B(2;2)$ steigt die Abszisse von $A$ auf $B$ um $4$ und die Ordentliche um $2$. Das Verhältnis ist

$$
m=\frac{2-4}{2-(-2)}=\frac{-2}{4}=-\frac12.
$$

Die Gerade fällt also für alle zwei Einheiten rechts um eine Einheit. Der Punkt $M$ der Abbildung shirt $0$, in der Mitte zwischen $-2$ und $2$; von $A$ steigt um $2$ und sinkt um $1$, dann auf $x=0$ entspricht $y=3$. Wenn wir von $B$ beginnen, ändern sich beide Unterschiede das Zeichen und das Verhältnis bleibt gleich, weil $\dfrac{4-2}{-2-2}=-\dfrac12$.

::grafico{f="-0.5*x+3" punti="-2,4,pieno,A;2,2,pieno,B;0,3,pieno,M" linee="-2,4 2,4 2,2" xmin=-4 xmax=4 ymin=0 ymax=6 uguale=1 titolo="Von A nach B geht es auf der Geraden 4 Einheiten nach rechts und 2 nach unten"}
:::

:::osservazione
Der Achsenabschnitt wird durch Einstellung $x=0$ gelesen, während die Steigung durch Vergleich zweier Punkte gemessen wird. Die Geraden $y=2x+1$ und $y=-x+1$ teilen der Punkt $(0;1)$. Ein Schritt einer Einheit nach rechts führt zur Höhe $2\cdot1+1=3$ auf der ersten Gerade und $-1+1=0$ auf der zweiten. Zwei Geraden mit der gleichen Steigung können stattdessen unterschiedliche Abschnitte haben. In diesem Fall wird jeder Schritt nach rechts die gleiche Reihenfolge hinzugefügt, jedoch ausgehend von verschiedenen Anfangswerten.
:::

## Allgemeine Form

:::teorema{#generale titolo="Implizite Gleichungen und Punktprobe"}
Jede Zeile, einschließlich einer vertikalen, kann in **implicit Form** oder allgemeiner Form, $ax+by+c=0$ geschrieben werden. Die Zahlen $a$ und $b$ sind die Koeffizienten $x$ und $y$, und mindestens einer von ihnen ist ungleich Null. Die Zahl $c$, die sich nicht vervielfacht, ist der **konstante Term**.

- Wenn $b\ne0$, $ax+c$ auf die rechte Seite und teilen durch $b$, was $y=-\dfrac abx-\dfrac cb$ gibt.
- Wenn $b=0$, die Gleichung wird $ax+c=0$, das heißt, $x=-\dfrac ca$, und die Gerade ist vertikal.

Für $2x+3y-6=0$ gilt
$$
\begin{aligned}
3y&=-2x+6,\\
y&=-\frac23x+2.
\end{aligned}
$$
Die Achsenabschnitte sind $(3;0)$ und $(0;2)$. Sie werden durch die Einstellung $y=0$, die $2x-6=0$ und $x=0$ ergibt, die $3y-6=0$ gefunden.

Ein Punkt gehört zur Gerade, wenn man durch die Substitution seiner Koordinaten eine wahre Gleichheit erreicht. $(0;2)$ gibt zum Beispiel $2\cdot0+3\cdot2-6=0$ an, was wahr ist. Die gleiche Prüfung überprüft auch eine Gleichung, die aus den angegebenen Daten aufgebaut ist.

Die Multiplikation jedes Terms mit der gleichen Zahl ungleich Null ergibt eine **gleichwertige** Gleichung, d.h. eine Gleichung, die für die gleichen Punkte gilt, also eine Gleichung derselben Zeile; zum Beispiel wird $2x+3y-6=0$ multipliziert mit $-2$ $-4x-6y+12=0$. Das Symbol $\Longleftrightarrow$, das "gleichwertig" ist, zeigt an, dass zwei Gleichungen äquivalent sind.
:::

:::esempio{titolo="Wenn eine Koordinate fest bleibt"}
Aus $3x-6=0$ folgt $x=2$. Die Bestellung erscheint nicht, so dass sie jeden Wert haben kann, und alle Punkte stehen auf der vertikalen Abszisse $2$. Aus $4y+8=0$ ergibt sich $y=-2$; in diesem Fall kann die Abszisse variieren und die Gerade ist horizontal.

Die Bedingung auf $a$ und $b$ ist notwendig, weil, wenn beide Null wären, würde die Gleichung $c=0$, die weder $x$ noch $y$ enthält.

- Wenn $c=0$, die Gleichheit $0=0$ wird durch jeden Punkt der Ebene erfüllt.
- Wenn $c\ne0$, kein Punkt erfüllt es.
:::

## Gerade durch vorgegebene Punkte

:::teorema{#per-un-punto titolo="Eine Richtung und ein Punkt"}
Die Steigungslinie $m$ bis $P(x_0;y_0)$ hat die Gleichung
$$
y-y_0=m(x-x_0).
$$
Hier sind $x_0$ und $y_0$ (lesen Sie "x nought" und "y nought") die Koordinaten des angegebenen Punktes, während $x$ und $y$ die Koordinaten eines beliebigen Punktes der Geraden sind. Für jeden Punkt $(x;y)$ der Linie, der nicht $P$ ist, beträgt das Verhältnis der Änderungen $m$, d.h. $\dfrac{y-y_0}{x-x_0}=m$. Die Multiplikation beider Seiten um $x-x_0$ gibt die Gleichung, die $P$ auch erfüllt, weil es $0=0$ gibt.

Für $P(2;3)$ und $m=-1$ ergibt dies $y-3=-(x-2)$, d.h. $y-3=-x+2$, also $y=-x+5$, die Gerade in der Figur.

Für zwei Punkte mit unterschiedlichen Abszisse wird zunächst $m$ mit der Formel des Steigungs berechnet und dann einer der beiden Punkte anstelle von $P$ verwendet. Wenn zwei verschiedene Punkte dieselbe Abszisse haben, ist die Gerade senkrecht und die Abszisse bleibt konstant.

Zwei verschiedene Punkte bestimmen genau eine Gerade. Wenn die beiden Punkte übereinstimmen, bestimmen die Daten keine Richtung, da unendlich viele Geraden durch einen Punkt gehen und weitere Informationen benötigt werden.

::grafico{f="-x+5" punti="2,3,pieno,P" xmin=-1 xmax=7 ymin=-2 ymax=7 titolo="Die Gerade $y=-x+5$ geht durch $(2;3)$"}
:::

:::esempio{titolo="Dieselbe Konstruktion auch für eine senkrechte Gerade"}
Für zwei verschiedene Punkte $A(x_A;y_A)$ und $B(x_B;y_B)$ Man kann eine Gleichung in allgemeiner Form schreiben, ohne durch den Unterschied zwischen den Assysses zu teilen, und somit auch dann gültig, wenn die Assyssysses gleich sind.

$$
(x_B-x_A)(y-y_A)-(y_B-y_A)(x-x_A)=0.
$$

- Wenn $x_B\ne x_A$, dividiert durch $x_B-x_A$ gibt $y-y_A=m(x-x_A)$ mit $m=\dfrac{y_B-y_A}{x_B-x_A}$ zurück.
- Wenn $x_B=x_A$, das erste Glied ist Null, weil es den Faktor $x_B-x_A=0$ enthält. Es bleibt $-(y_B-y_A)(x-x_A)=0$. Da die Punkte unterschiedlich sind, $y_B-y_A\ne0$, also müssen wir $x-x_A=0$ haben, das heißt $x=x_A$.

Für $A(2;5)$ und $B(2;-1)$ ist der erste numerische Faktor $2-2=0$ und der zweite $-1-5=-6$. Die Gleichung wird $6(x-2)=0$, was $x=2$ zurückgibt. Die Substitution der Koordinaten eines Endpunktes macht den Ausdruck links Null, weil an beiden Punkten $x-2=0$.
:::

## Parallele und senkrechte Geraden

:::teorema{#posizioni titolo="Vergleich der Richtungen"}
Zwei Geraden sind **parallel**, wenn sie die gleiche Richtung haben. Für zwei nichtvertikale Geraden, vergleichen Sie die Abhänge und Achsenabschnittabschnitte.

- Mit der gleichen Steigung und verschiedenen Abschnitten sind die Geraden parallel voneinander getrennt und haben keinen gemeinsamen Punkt.
- Mit der gleichen Steigung und dem gleichen Abschnitt beschreiben die Gleichungen dieselbe Linie, und die Geraden werden zufällig genannt.
- Bei unterschiedlichen Hängen haben die Geraden genau einen gemeinsamen Punkt und werden als Schnitt bezeichnet.

Zwei Geraden sind **senkrecht**, wenn sie sich im rechten Winkel treffen. Zwei nichtvertikale Geraden, mit Steigungen $m_1$ und $m_2$, sind senkrecht, wenn das Produkt $m_1m_2$ $-1$ entspricht. Die Neigung des Senkrechten ist also die **negative Gegenzahl** des gegebenen, d.h. Zähler und Nenner werden getauscht und das Zeichen geändert. Zum Beispiel hat ein rechtwinklig zu $y=2x+1$ Steigung $-\dfrac12$, und tatsächlich $2\cdot\left(-\dfrac12\right)=-1$. Eine horizontale und eine vertikale Gerade sind senkrecht, aber die vertikale Ebene hat keinen Steigung, so dass dieser Fall separat behandelt werden muss.

Um die Parallele zu $y=3x-2$ bis $(1;5)$ zu finden, halten Sie die Steigung $3$ und verwenden Sie die Punkt-Abschlag-Formel. Das ergibt $y-5=3(x-1)$, das heißt $y=3x-3+5$, also $y=3x+2$. Parallelität fixiert die Richtung und der gegebene Punkt fixiert die Position.
:::

::::teorema{#prodotto-pendenze titolo="Warum das Produkt minus eins ergibt"}
Für zwei nichtvertikale senkrechte Geraden erfüllen die Pisten $m_1m_2=-1$. Diese Beziehung gibt die Neigung des Senkrechten, bevor der Punkt auferlegt wird.

:::dimostrazione
Der Beweis vergleicht eine Verschiebung entlang der ersten Geraden mit der gleichen Verschiebung, die um eine Vierteldrehung gedreht wird ($90^\circ$). Eine Verschiebung wird als Paar $(u;v)$ mit $u$ Einheiten horizontal und $v$ vertikal geschrieben. Die Drehung um $90^\circ$ gegen den Uhrzeigersinn, d.h. in der entgegengesetzten Richtung zu den Händen einer Uhr, gibt die Verschiebung $(-v;u)$. $(2;1)$ wird zum Beispiel $(-1;2)$.

Auf der ersten Gerade kann man $1$ horizontal vorrücken, und dann variiert die Ordnung von $m_1$. Die Verschiebung beträgt daher $(1;m_1)$, die nach der Rotation $(-m_1;1)$ wird. Diese Drehverschiebung ist senkrecht zur ersten, also eine Verschiebung entlang der zweiten Geraden.

Da die zweite Linie nichtvertikal ist, ist die horizontale Änderung $-m_1$ nicht Null, also $m_1\ne0$. Das Verhältnis von vertikaler zu horizontaler Veränderung nach der Rotation ist

$$
m_2=\frac{1}{-m_1}.
$$

Durch Multiplikation beider Mitglieder mit $m_1$ erhalten Sie $m_1m_2=-1$. Umgekehrt hat eine Gerade mit dieser Steigung die Richtung der rotierten Verschiebung und ist daher senkrecht zur ersten Geraden.
:::

In der Abbildung enthält die Gerade $y=\dfrac12x$ die Verschiebung $(2;1)$ und die Gerade $y=-2x$ die gedrehte Verschiebung $(-1;2)$.

::grafico{f="0.5*x;-2*x" xmin=-2.7 xmax=3.4 ymin=-2.75 ymax=3.4 uguale=1 vettori="0,0,2,1;0,0,-1,2" punti="2,1,pieno;-1,2,pieno" legenda="m_1=\dfrac12;m_2=-2" titolo="Eine Vierteldrehung der Verschiebung $(2;1)$ ergibt $(-1;2)$"}
::::

:::osservazione
Das Produkt der Hänge wird nur verwendet, wenn beide Geraden eine Steigung haben. Für die vertikale Gerade $x=-1$ ist die durch $(2;4)$ hindurchgehende Vertikale horizontal und hält die Punktordinate, also $y=4$. Die parallele durch denselben Punkt verläuft vertikal und muss die Abszisse auf der gesamten Geraden halten, also ist es $x=2$. In beiden Fällen überprüfen wir die Richtung und die Koordinaten des gegebenen Punktes.
:::

## Schnittpunkte

:::teorema{#intersezioni titolo="Das Gleichungssystem der Geraden"}
Der **-Durchschnittspunkt** von zwei Geraden liegt auf beiden, so dass seine Koordinaten beide Gleichungen erfüllen. Deshalb lösen wir das System der beiden Gleichungen, das heißt, wir suchen $x$ und $y$, die sie zusammen wahr machen.

Für $y=2x+1$ und $y=-x+7$ ist das System
$$
\begin{cases}
y=2x+1\\
y=-x+7.
\end{cases}
$$
Am gemeinsamen Punkt sind die beiden Ausdrücke für $y$ gleich, also $2x+1=-x+7$, die $3x=6$ und $x=2$ ergibt. $y=2x+1$ gibt $y=5$. Der Punkt ist $P(2;5)$ in der Abbildung.

Wenn die Steigungen übereinstimmen, aber die Abschnitte unterscheiden sich, ist das System **inkonsistent**, das heißt, es hat keine Lösung, und die Geraden sind unterschiedlich und parallel. Wenn die Abhöre auch übereinstimmen, ist das System **abhängig**, das heißt, es hat unendlich viele Lösungen, weil die beiden Gleichungen die gleiche Linie beschreiben.

::grafico{f="2*x+1;-x+7" punti="2,5,pieno,P" xmin=-1 xmax=5 ymin=-1 ymax=9 titolo="Die Koordinaten von $P$ erfüllen beide Gleichungen"}
:::

:::esempio{#intersezioni-con-vincoli titolo="Prüfen, ob der gemeinsame Punkt auf den Strecken liegt"}
Auf der ersten Geraden $y=2x+1$ wird die Strecke der Punkte mit Abszisse $0$ bis $2$, d. h. $0\le x\le2$, berücksichtigt. Auf der zweiten Geraden $y=7-x$ betrachten wir die Strecke der Punkte mit $3\le x\le5$. Die vollen Geraden treffen bei $(2;5)$ aufeinander, weil $7-x$ und $-x+7$ der gleiche Ausdruck sind. Der Punkt $(2;5)$ hat $2$ scizza, also ein Extrem des ersten Segments. Es gehört nicht dem zweiten, weil seine Abszisse weniger als $3$ ist. Der einzige gemeinsame Punkt der beiden Geraden liegt nicht auf beiden Strecken, so dass die Schnittstelle der Strecken leer ist. Die Prüfung der Zugehörigkeit in einem Strecke erfordert daher die Gleichung der Geraden und der gebundenen Koordinaten der Strecke.
:::

## Abstand von einer Geraden

::::teorema{#distanza-retta titolo="Länge des Lots"}
Der Abstand von $P$ von einer Geraden $r$, geschrieben $d(P,r)$, ist die Länge der Strecke von $P$ zur Geraden senkrecht zu ihr. Der Punkt $H$, wo dieses Strecke die Gerade trifft, ist der **Fuß** des Senkrechten, und es ist der Punkt der Geraden am nächsten zu $P$. Für $P(x_0;y_0)$ und die Gerade $ax+by+c=0$ ist die Entfernung
$$
d(P,r)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
Der Nenner ist positiv, weil $a$ und $b$ nicht beide Null sind. Der Zähler ist genau Null, wenn der Punkt auf der Geraden liegt.

Für den Ursprung und die Gerade $3x+4y-10=0$ haben wir
$$
d=\frac{|3\cdot0+4\cdot0-10|}{\sqrt{3^2+4^2}}=\frac{|-10|}{\sqrt{25}}=\frac{10}{5}=2.
$$
Die Multiplikation der gesamten Geradengleichung mit der gleichen Zahl $k$, die nicht Null ist, lässt den Abstand unverändert. Tatsächlich wird der Zähler mit $|k|$ multipliziert und der Nenner mit $\sqrt{k^2}=|k|$, d. h. mit demselben Betrag.

:::dimostrazione
Eine Verschiebung von Komponenten $(b;-a)$ lässt den Wert von $ax+by$ unverändert, da sich dieser Wert um $a\cdot b+b\cdot(-a)=ab-ab=0$ ändert. $(b;-a)$ ist also eine Verschiebung entlang der Geraden. Die Drehung um eine Vierteldrehung mit der Regel $(u;v)\to(-v;u)$ ergibt $(a;b)$, was eine Verschiebung senkrecht zur Geraden ist. Der Fuß $H$ ist von $P$ mit einem Vielfachen dieser Verschiebung erreicht, so dass er als $H(x_0-ta;y_0-tb)$ für eine passende Nummer $t$ geschrieben werden kann. Da $H$ auf der Geraden liegt, erfüllen ihre Koordinaten die Gleichung.

$$
\begin{aligned}
a(x_0-ta)+b(y_0-tb)+c&=0,\\
ax_0+by_0+c-t(a^2+b^2)&=0,\\
t&=\frac{ax_0+by_0+c}{a^2+b^2}.
\end{aligned}
$$

Der Abstand von $P$ zu $H$ hat Komponenten $-ta$ und $-tb$, so dass durch den Pythagorean Satz seine Länge ist
$$
PH=\sqrt{t^2a^2+t^2b^2}=|t|\sqrt{a^2+b^2}.
$$
Der Wert von $t$ wird ersetzt, und seit $a^2+b^2=\left(\sqrt{a^2+b^2}\right)^2$ erhalten wir
$$
PH=\frac{|ax_0+by_0+c|}{a^2+b^2}\,\sqrt{a^2+b^2}=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
Die Berechnung funktioniert immer noch, wenn eine Komponente Null ist, also umfasst sie horizontale und vertikale Geraden.
:::

In der Abbildung hat die Gerade $3x+4y-10=0$, d.h. $y=-\dfrac34x+\dfrac52$, den rechten Fuß von $O$ in $H(1{,}2;1{,}6)$ und $OH=2$.

::grafico{f="-0.75*x+2.5" linee="0,0 1.2,1.6" punti="0,0,pieno,O;1.2,1.6,pieno,H" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 titolo="Die Strecke $OH$ steht senkrecht zur Geraden und hat die Länge $2$"}
::::

:::esempio{titolo="Abstand zwischen zwei Parallelen"}
Zwei parallele Geraden sind an jedem Punkt der gleiche Abstand voneinander, so dass der Abstand zwischen den Geraden der Abstand eines beliebigen Punktes der ersten Geraden von der zweiten ist. Für $3x+4y=5$ und $3x+4y=15$ ergibt sich an jedem Punkt der ersten Zeile $3x+4y$ $5$, also ergibt die Formel für den Abstand von der zweiten Zeile
$$
d=\frac{|5-15|}{\sqrt{3^2+4^2}}=\frac{10}{5}=2.
$$
In der Regel müssen die Koeffizienten $x$ und $y$ zunächst gleichgestellt werden, so dass die konstanten Terme auf der gleichen Skala verglichen werden; zum Beispiel wird $6x+8y-12=0$ geteilt durch $2$ $3x+4y-6=0$.
:::

## Flächeninhalte und lineare Modelle

:::osservazione{#applicazioni titolo="Von den Daten zum Graphen"}
In einem Dreieck mit horizontaler Basis ist die Basis der Abstand zwischen den beiden Ecken, die die gleiche Ordnung haben, und die Höhe ist der vertikale Abstand des dritten Etages von der Geraden der Basis. Für $A(0;0)$, $B(6;0)$ und $C(2;4)$ ist die Basis $AB$ misst $6$ und die Höhe ist die bestellte $4$ von $C$, so dass die Fläche $\dfrac{6\cdot4}{2}=12$.

Ein Tarif mit festen anfänglichen Kosten $q$ und $m$ pro Einheit wird durch $C(x)=mx+q$ beschrieben. Die Notation $C(x)$ wird mit "C x" bezeichnet und gibt die Kosten für die Menge $x$ an. Der Graph ist eine Gerade mit Steigung $m$ und Achsenabschnitt $q$. Die **Domain**, d.h. die Anzahl der zulässigen Werte von $x$, hängt von der Bedeutung von $x$ ab: zum Beispiel $x\ge0$, wenn $x$ eine zurückgelegte Strecke ist.

Die Durchkreuzung von zwei Kostenlinien gibt die Menge an, zu der die Pläne dasselbe kosten; das Vorzeichen der Differenz der Kosten zeigt, welche vor und nach dem Projekt billiger ist.
:::

:::esempio{titolo="Höhe eines Dreiecks mit geneigter Grundseite"}
Sia $A(0;1)$, $B(3;5)$ und $C(4;-1)$. Die Basis $AB$ hat eine Länge von $\sqrt{3^2+4^2}=5$. Die Gerade $AB$ hat Steigung $\dfrac{5-1}{3-0}=\dfrac43$ und durchquert $1$, also ist sie $y=\dfrac43x+1$. Multiplikation um $3$ und das Verschieben aller Terme auf die linke Seite ergibt $4x-3y+3=0$. Die relative Höhe von $AB$ ist der Abstand von $C$ von dieser Gerade:
$$
d=\frac{|4\cdot4-3\cdot(-1)+3|}{\sqrt{4^2+(-3)^2}}=\frac{|16+3+3|}{5}=\frac{22}{5}.
$$
Das Gebiet ist $\dfrac12\cdot5\cdot\dfrac{22}{5}=11$. Da die Basis geneigt ist, gibt der einzige Unterschied zwischen zwei Ecken sortiert nicht die Höhe, die senkrecht zur Basis ist.
:::

:::esempio{titolo="Zwei Tarife und ein ganzzahliger Schwellenwert"}
Zwei Fahrradverleih Pläne kosten $C_A(n)=5+3n$ und $C_B(n)=11+n$ Euro nach $n$ ganzen Stunden, mit $n\ge 1$. Die Kostendifferenz ist

$$
\begin{aligned}
C_A(n)-C_B(n)&=(5+3n)-(11+n)\\
&=2n-6.
\end{aligned}
$$

Der Unterschied ist Null, wenn $2n-6=0$, das heißt, für $n=3$, und tatsächlich beide Pläne $14$ Euro kosten. Für $n<3$ ist der Unterschied negativ, also kostet A weniger für ein oder zwei Stunden. Für $n>3$ ist der Unterschied positiv, so dass ab vier Stunden B Kosten weniger. In der Grafik, mit den Stunden $n$ horizontal und die Kosten $C$ vertikal, die Geraden treffen auf $P(3;14)$. Das Diagramm zeigt auch Zwischenwerte, während das Problem nur ganze Stunden erlaubt.

::grafico{f="5+3*x;11+x" punti="3,14,pieno,P" nomi="n,C" legenda="C_A(n)=5+3n;C_B(n)=11+n" xmin=0 xmax=6 ymin=0 ymax=24 titolo="Nach 3 Stunden kosten beide Tarife gleich viel"}
:::

:::osservazione
Wenn die feste Gebühr für B $12$ Euro wird, das heißt, $C_B(n)=12+n$, die Geraden treffen wo $5+3n=12+n$, also $2n=7$ und $n=\dfrac72$. Dieser Wert ist keine ganze Zahl, so dass die beiden benachbarten ganzen Zahlen verglichen werden.

- Für drei Stunden kostet A $5+9=14$ Euro und B $12+3=15$ Euro.
- Für vier Stunden kostet A $5+12=17$ Euro und B $12+4=16$ Euro.

Diese zwei Kontrollen bestimmen, aus welcher Anzahl von Stunden jeder Plan billiger ist, auch wenn der Punkt der gleichen Kosten mit Algebra gefunden außerhalb der Domäne liegt.
:::
