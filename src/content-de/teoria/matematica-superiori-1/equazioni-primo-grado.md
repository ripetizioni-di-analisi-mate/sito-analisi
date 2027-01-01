---
titolo: "Lineare Gleichungen"
sommario: "Äquivalenzprinzipien, Normalform, Definitionsbereich und Wahl der Unbekannten bei Sachaufgaben."
---

## Unbekannte, Definitionsmenge und Äquivalenzprinzipien

:::definizione{titolo="Gleichung und Lösungsmenge"}
Eine **Gleichung** besagt, dass zwei Terme denselben Wert haben. Darin steht ein Buchstabe, meist $x$, für eine gesuchte Zahl. Diesen Buchstaben nennt man **Unbekannte**. Der Term links vom Zeichen $=$ ist die linke **Seite** der Gleichung, der Term rechts davon die rechte Seite. Bei $2x+3=11$ steht links $2x+3$ und rechts $11$. Die Schreibweise $2x$ bedeutet das Produkt $2\cdot x$.

Eine **Lösung** ist eine Zahl, die den beiden Seiten den gleichen Wert gibt, ersetzt durch $x$. Der Punkt $4$ ist eine Lösung von $2x+3=11$, weil $2\cdot4+3=11$. Eine Gleichung zu lösen bedeutet, all seine Lösungen zu finden. Sie bilden den **Lösungsmenge**, geschrieben $S$. Für die Gleichung oben schreiben wir $S=\{4\}$. Wenn keine Zahl eine Lösung ist, schreiben wir $S=\varnothing$, wo $\varnothing$ das Symbol für die leere Menge ist.

Eine Gleichung ist **linear** (oder des ersten Grades), wenn nach der Durchführung der Berechnungen das Unbekannte nur mit einer Zahl multipliziert erscheint, wie in $2x+3=11$. In einer lineare Gleichung erscheint $x^2$ nicht.

Vor dem Lösen geben wir die **Definitionsmenge** $D$ an, in welcher Wertemenge wir eine Lösung suchen und für die beide Seiten definiert sind, d.h. berechnet werden können. Die Notation $x\in D$ wird mit "$x$ gehört zu $D$" bezeichnet. Das Symbol $\mathbb R$ bezeichnet den Satz von reellen Zahlen, d.h. alle Zahlen, die einen Platz auf der Zahlenzeile haben: die Ganzzahl, die Brüche und Zahlen wie $\sqrt2$. Wenn zum Beispiel $D=\mathbb R$, der Wert $\dfrac52$ $2x=5$ löst, weil $2\cdot\dfrac52=5$. Wenn nur ganz Lösungen benötigt werden, hat dieselbe Gleichung keine, weil $\dfrac52=2{,}5$ keine ganze Zahl ist.
:::

::::teorema{#equivalenza titolo="Umkehrbare Umformungen"}
Zwei Gleichungen sind **äquivalent**, wenn sie die gleiche Lösung haben. $2x+3=11$ und $2x=8$ sind zum Beispiel gleichwertig, da jede der Punkt $4$ als einzige Lösung hat. Wir schreiben $2x+3=11\iff2x=8$, wo das Symbol $\iff$ "wenn und nur wenn" steht.

In einem festen Bereich wird eine Gleichung in eine gleichwertige auf zwei Arten, die **Prinzipen der Äquivalenz** genannt.

- Erstes Prinzip: Wir fügen den gleichen Ausdruck zu beiden Seiten hinzu, vorausgesetzt, er ist in dieser gesamten Definitionsmenge definiert. Einen Ausdruck zu subtrahieren ist dasselbe wie das Hinzufügen seines Gegenteils, d.h. der gleiche Ausdruck mit seinem veränderten Zeichen: das Gegenteil von $3$ ist $-3$.
- Zweites Prinzip: Wir multiplizieren beide Seiten mit derselben Zahl, die nicht Null ist. Die Teilung mit $2$ ist gleich wie die Multiplikation mit $\dfrac12$.
:::dimostrazione
Schreiben Sie $H(x)$ für den Ausdruck, der hinzugefügt wird, und $c$ für die Zahl, mit der wir multiplizieren, mit $c\ne0$. Für jeden $x\in D$ gibt das Hinzufügen von $H(x)$ zu zwei gleichen Zahlen zwei gleiche Zahlen, so dass das Hinzufügen von $H(x)$ zu beiden Seiten die Gleichheit bewahrt. Die umgekehrte Operation subtrahiert $H(x)$. Ähnlich, Multiplikation beider Seiten mit $c\ne0$ behält die Gleichheit, und die Division durch $c$ umgekehrt den Schritt.

Jede Transformation funktioniert in beide Richtungen. Wenn die beiden Seiten etwa $x$ nach der Transformation gleich wären, würde der umgekehrte Schritt sie auch vor ihr gleich machen. Die Transformation bewahrt also auch die Werte, bei denen die beiden Seiten sich unterscheiden, und die beiden Gleichungen haben die gleichen Lösungen.
:::
::::

:::esempio{titolo="Dieselbe Änderung auf beiden Waagschalen"}
Eine zweigeschossige Waage ist in einem Gleichgewicht, wenn die Gewichte auf den beiden Tellern gleich sind. Im Diagramm trägt die linke Pfanne zwei identische Kästen, die zusammen mit $2x$ gekennzeichnet sind, und ein Gewicht von drei Einheiten. Die rechte Pfanne trägt elf Einheiten. Das Gewicht $x$ einer Box erfüllt somit $2x+3=11$.

Wir entfernen drei Einheiten aus jeder Pfanne. Zwei Kisten bleiben auf der einen Seite und acht auf der anderen, das heißt $2x=8$. Die Halbierung beider Gewichte ergibt $x=4$ und $2\cdot4+3=11$.

Drei Einheiten aus nur einer Pfanne zu entfernen würde die Balance stören, weil $8$ Einheiten links und $11$ rechts bleiben würden.

::grafico{xmin=-5.2 xmax=5.2 ymin=-0.45 ymax=3.75 assi=0 uguale=1 poligoni="0,1.48 -0.75,0 0.75,0;-4.2,1.28 -1.1,1.28 -1.28,1.04 -4.02,1.04;1.1,1.28 4.2,1.28 4.02,1.04 1.28,1.04;-3.92,1.28 -2.37,1.28 -2.37,2.01 -3.92,2.01;-2.16,1.28 -1.42,1.28 -1.42,1.82 -2.16,1.82;2.04,1.28 3.33,1.28 3.33,2.15 2.04,2.15" linee="-2.65,2.85 2.65,2.85;-2.65,2.85 -4.2,1.28;-2.65,2.85 -1.1,1.28;2.65,2.85 1.1,1.28;2.65,2.85 4.2,1.28;0,1.48 0,2.85" etichette="-3.35,1.54,2x;-1.98,1.46,3;2.48,1.57,11" titolo="Die Waage stellt die Gleichung 2x + 3 = 11 dar"}
:::

:::attenzione{titolo="Ein Schritt, bei dem Lösungen verloren gehen"}
Ein Produkt ist null wert, wenn mindestens einer seiner Faktoren null wert ist. Die Gleichung $x(x-2)=0$ hat daher zwei Lösungen: $x=0$, die den ersten Faktor Null macht, und $x=2$, die den zweiten Faktor Null macht.

In $x(x-2)=0$ können wir nur dann durch $x$ teilen, wenn $x\ne0$, weil die Teilung durch Null nicht definiert ist. Nach der Teilung würden wir mit $x-2=0$ übrig bleiben, was nur $x=2$ ergibt. Die ursprüngliche Gleichung hat auch die Lösung $x=0$. Um es wieder zu erlangen, überprüfen wir den Fall, der vor der Trennung ausgeschlossen wurde.

Ähnlich, Multiplizieren einer Gleichung mit Null gibt $0=0$, was auch immer seine beiden Seiten waren. $2x=5$ und $2x=7$ führen zur gleichen Gleichheit $0=0$, so dass der Schritt nicht umgekehrt werden kann.
:::

:::osservazione{titolo="Die Definitionsmenge gehört zur Gleichung"}
Die einzige Lösung von $x=0$ ist der Punkt $0$. Hinzugefügt $\dfrac1x$ zu beiden Seiten erhalten Sie

$$
x+\frac1x=\frac1x.
$$

Der Bruch $\dfrac1x$ ist nicht bei $x=0$ definiert, weil wir uns nicht durch Null teilen können. Die neue Gleichung ist daher nur für $x\ne0$ definiert, und der Wert, der die ursprüngliche Gleichung gelöst hat, ist jetzt ausgeschlossen. Die beiden Gleichungen sind nicht gleich.

Ein in der gesamten Definitionsmenge definierter Ausdruck, wie $x-1$, verursacht kein solches Problem. $x-1$ zu beiden Seiten von $x=0$ hinzuzufügen, gibt $2x-1=x-1$ und subtrahierend $x-1$ gibt uns zu $x=0$ zurück.
:::

## Normalform und grafische Deutung

::::teorema{#lineari titolo="Auf die Form ax = b bringen"}
In $5x+1$ ist die Zahl $5$, die das Unbekannte vervielfacht, der **Koeffizient** von $x$. Die Zahl $1$, die nicht mit $x$ multipliziert wird, ist der **konstante Term**. Ein solcher Ausdruck wird **linear** genannt.

In der Gleichung $5x+1=2x+7$ subtrahieren wir $2x$ und $1$ von beiden Seiten und erhalten $3x=6$. Hier sind $3=5-2$ und $6=7-1$. Die Division durch $3$ ergibt $x=2$, und tatsächlich $5\cdot2+1=11$ und $2\cdot2+7=11$.

Mit Buchstaben werden die vier Zahlen $\alpha$, $\beta$, $\gamma$, $\delta$ (griechische Buchstaben lesen Alpha, Beta, Gamma, Delta) geschrieben. Eine Gleichung mit Seiten $\alpha x+\beta$ und $\gamma x+\delta$ reduziert sich auf $ax=b$, wo $a=\alpha-\gamma$ und $b=\delta-\beta$. Die Form $ax=b$ ist die **Standardform** der Gleichung. Wenn $a\ne0$, der einzige Kandidat $x=\dfrac ba$ ist. Es wird als Kandidat der Wert genannt, der durch Berechnungen vor der Definitionsmenge-Kontrolle erzielt wurde. Es ist eine Lösung, wenn es zur Definitionsmenge gehört.
:::dimostrazione
Subtrahieren $\gamma x$ und $\beta$ von beiden Seiten.

$$
\begin{aligned}
\alpha x+\beta&=\gamma x+\delta\\[6pt]
\alpha x-\gamma x+\beta&=\delta\\[6pt]
\alpha x-\gamma x&=\delta-\beta\\[6pt]
(\alpha-\gamma)x&=\delta-\beta.
\end{aligned}
$$

In der letzten Zeile $x$ wurde herausgearbeitet, was $ax=b$ ergibt. Wenn $a\ne0$, Teilung durch $a$ durch das zweite Prinzip der Äquivalenz erlaubt ist und eine einzige Gleichung $x=\dfrac ba$ ergibt. Jeder Schritt bewahrt die Lösung. Die Formel umfasst auch $b=0$, was $x=0$ ergibt, wenn der Koeffizient nicht Null ist.
:::
::::

:::esempio{titolo="Gleicher y-Wert am Schnittpunkt der Geraden"}
Betrachten Sie $3x-2=x+4$. $x$ von beiden Seiten subtrahiert Blätter $2x-2=4$. $2$ zu beiden Seiten hinzufügen, Blätter $2x=6$, also $x=3$. Die Überprüfung in der ursprünglichen Gleichung ergibt $3\cdot3-2=7$ und $3+4=7$.

In der Koordinatenebene hat jeder Punkt zwei Koordinaten: die **horizontale Koordinatenzahl**$x$, die auf der horizontalen Achse gelesen wird, und die**vertikale Koordinatenzahl** $y$, die auf der vertikalen Achse gelesen wird. Die Graphen $y=3x-2$ und $y=x+4$ sind zwei Geraden. Jeder Punkt einer Geraden hat als vertikale Koordinaten den Wert der entsprechenden Seite, die an der horizontalen Koordinaten berechnet wird.

Die beiden Geraden kreuzen sich am Punkt $P$ mit Koordinaten $(3,7)$. Die horizontale Koordinaten $3$ ist die Lösung, und die vertikale Koordinaten $7$ ist der gemeinsame Wert der beiden Seiten. Im Diagramm erreichen die beiden Segmente ab $P$ die Achsen bei $3$ und bei $7$.

::grafico{f="3*x-2;x+4" xmin=-1 xmax=6 ymin=-4 ymax=15 punti="3,7,pieno,P" segmenti="3,0,3,7;0,7,3,7" titolo="In P ist die x-Koordinate die Lösung und die y-Koordinate der gemeinsame Wert"}
:::

## Klammern und Vorzeichen

:::esempio{#parentesi titolo="Die Seite mit negativem Koeffizienten ausmultiplizieren"}
Durch die Vertriebseigenschaft multipliziert eine Zahl, die eine Summe multipliziert, jede Laufzeit der Summe: $2(x+1)=2\cdot x+2\cdot1=2x+2$.

Um $-3(2x-5)+4=2(x+1)+1$ zu lösen, wird der Faktor $-3$ auf $2x$ und $-5$ verteilt. Das Produkt mit $-5$ ist positiv, weil das Produkt von zwei negativen Zahlen positiv ist: $(-3)\cdot(-5)=+15$. Rechts wird der $2$ aus der Erweiterung mit dem konstanten $1$ kombiniert.

$$
\begin{aligned}
-3(2x-5)+4&=2(x+1)+1\\[6pt]
-6x+15+4&=2x+2+1\\[6pt]
-6x+19&=2x+3\\[6pt]
16&=8x\\[6pt]
x&=2.
\end{aligned}
$$

Die vierte Linie fügt $6x$ hinzu und subtrahiert $3$ auf beiden Seiten.

Wenn $x=2$ in die ursprüngliche Gleichung ersetzt wird, ist der Ausdruck $2x-5$ $-1$ und die linke Seite $-3\cdot(-1)+4=7$. Rechts $x+1$ beträgt $3$ und $2\cdot3+1=7$ befindet sich.

In den Graphen $y=-6x+19$ und $y=2x+3$ wird der Koeffizient von $x$ als die **slope** der Linie bezeichnet. Bei einer positiven Steigung steigt die vertikale Koordinatenzahl mit $x$ und bei einer negativen Steigung sinkt sie. Links vom Schnittpunkt ist der Graph der linken Seite höher, weil seine Steigung negativ ist und die andere Linie eine positive Steigung aufweist. Bei $x=0$ sind die beiden Seiten zum Beispiel $19$ und $3$. Rechts von der Kreuzung ist die Ordnung umgekehrt, und bei $x=3$ sind sie $1$ und $9$.

::grafico{f="-6*x+19;2*x+3" xmin=-0.2 xmax=4.2 ymin=-6 ymax=20 punti="2,7,pieno" titolo="Bei x = 2 stimmen beide Seiten überein. Jenseits dieser Stelle ist die andere Seite größer"}
:::

:::osservazione{titolo="Eine Klammer unverändert lassen"}
In $4(x-3)=2(x-3)+10$ erscheint der Ausdruck $x-3$ auf beiden Seiten und wird als eine einzige Gruppe behandelt. $2(x-3)$ von beiden Seiten subtrahiert, verlässt $2(x-3)=10$, weil vier Gruppen minus zwei Gruppen zwei Gruppen bilden. Die Teilung durch $2$ ergibt $x-3=5$, und die Zugabe von $3$ ergibt $x=8$.

Die Erweiterung beider Produkte führt zur gleichen Antwort, weil $4x-12=2x-6+10$ $2x=16$ gibt. Bei der ersten Methode erscheinen die Produkte $4\cdot(-3)$ und $2\cdot(-3)$ nicht, so dass es keine zwei negativen Anzeichen gibt, die die Ausdehnungen kontrollieren.
:::

:::esempio{titolo="Den gesamten Wert einer Gruppe subtrahieren"}
In $11-[2(x+1)-3(x-2)]=17$ schließen die eckigen Klammern eine Gruppe ein, die als Ganzes von $11$ subtrahiert wird. Rufen Sie den Wert dieser Gruppe $G$ an. Die Gleichung wird $11-G=17$. $11$ von beiden Seiten subtrahiert ergibt $-G=6$, und das Multiplizieren mit $-1$ ergibt $G=-6$.

Erweiterung der Gruppe

$$
G=2x+2-3x+6=8-x,
$$

$+6$ ist das Produkt $(-3)\cdot(-2)$. Also gilt $8-x=-6$. Die Subtrahierung von $8$ hat $-x=-14$, und multipliziert mit $-1$ hat $x=14$.

$2(x+1)$ ergibt $2\cdot15=30$ und $3(x-2)$ $3\cdot12=36$. Die Gruppe ist $30-36=-6$, also negativ. Eine negative Zahl zu subtrahieren ist dieselbe wie das Gegenteil: $11-(-6)=11+6=17$. Die Subtraktion der Gruppe erhöht somit den Startwert $11$ auf $17$. Da $G=-6$ zuerst geschrieben wurde, ist das Vorzeichen der Gruppe bekannt, bevor $x$ berechnet wird.
:::

## Nenner und Definitionsbedingungen

::::teorema{#frazioni titolo="Nenner beseitigen"}
In einem Bruch ist der **numerator**die Zahl oder der Ausdruck über der Linie, und der**numerator** ist der unter der Linie. In $\dfrac{x-1}{4}$ ist der Zähler $x-1$ und der Nenner $4$. Ein **häufiges Mehrfach** von zwei Nennern ist eine teilbare Zahl für beide: $12$ und $24$ sind häufig mehrere von $4$ und $6$. Das kleinste, hier $12$, ist das **am wenigsten verbreitete Vielfache**, abgekürzt LCM.

Wir können beide Seiten mit einem gemeinsamen Vielfachen der Nenner multiplizieren, wenn es definiert ist und nicht Null bei jeder $x$ in der ursprünglichen Definitionsmenge. Das Ergebnis ist eine äquivalente Gleichung in derselben Definitionsmenge, in der die Brüche nicht mehr erscheinen.

Eine Gleichung mit dem Unbekannten in einem Nenner wird als **rationale Gleichung** bezeichnet. Ein Bruch mit Nullnenner ist nicht definiert. Aus diesem Grund werden in einer rationalen Gleichung die Werte von $x$, die einen Nenner Null bilden, von der Definitionsmenge ausgeschlossen. Die Bedingungen, die sie ausschließen, wie $x\ne-1$, sind die **domain Einschränkungen**. Die Definitionsmenge aus allen reellen Zahlen außer $-1$ ist $D=\mathbb R\setminus\{-1\}$ geschrieben.
:::dimostrazione
Schreiben Sie das gemeinsame Multiple als $M(x)$. Bei jedem erlaubten Wert ist $M(x)$ eine Zahl von nicht Null. Die Trennung durch $M(x)$ kehrt daher die Multiplikation durch $M(x)$ um, wie im zweiten Äquivalenzprinzip. Für numerische Nenner, wird jedes positive gemeinsame Multiple tun. Für Nenner, die das Unbekannte enthalten, werden zuerst die Werte, die sie Null machen, ausgeschlossen, und diese Einschränkungen werden auch nach dem Multiplizieren der Brüche beibehalten.
:::
::::

:::esempio{titolo="Alle Glieder multiplizieren"}
$\dfrac{x-1}{4}-\dfrac{x+2}{6}=1$ sind $4$ und $6$, und ihr am wenigsten häufiges Vielfaches ist $12$. Der Faktor $12$ multipliziert jeden Term der Gleichung, einschließlich des Terms $1$ rechts.

Da $12:4=3$ und $12:6=2$, die beiden Brüche werden $3(x-1)$ und $2(x+2)$.

$$
\begin{aligned}
3(x-1)-2(x+2)&=12\\[6pt]
3x-3-2x-4&=12\\[6pt]
x-7&=12\\[6pt]
x&=19.
\end{aligned}
$$

Das Minuszeichen vor dem zweiten Bruch gilt für beide Terme von $2(x+2)$.

Die Überprüfung in der ursprünglichen Gleichung mit $x=19$ ergibt $\dfrac{18}{4}-\dfrac{21}{6}=\dfrac92-\dfrac72=\dfrac22=1$.
:::

:::esempio{titolo="Zulässiger Kandidat und ausgeschlossener Wert"}
$\dfrac{x-3}{x+1}=\dfrac13$ ist der Nenner $x+1$ gleich Null bei $x=-1$. Wir schließen $x=-1$ auf einmal aus, also ist die Definitionsmenge $D=\mathbb R\setminus\{-1\}$. Das Multiplizieren durch das gemeinsame Mehrfach $3(x+1)$ storniert $x+1$ links und $3$ rechts.

$$
\begin{aligned}
3(x-3)&=x+1\\[6pt]
3x-9&=x+1\\[6pt]
2x&=10\\[6pt]
x&=5.
\end{aligned}
$$

Die dritte Linie subtrahiert $x$ und fügt $9$ auf beiden Seiten hinzu. Der Kandidat $5$ unterscheidet sich von $-1$, also gehört er zur Definitionsmenge, und Substitution gibt $\dfrac{5-3}{5+1}=\dfrac26=\dfrac13$. Das Diagramm zeigt die beiden Werte auf der Zahlenzeile.

::grafico{xmin=-3 xmax=7 ymin=-0.7 ymax=0.75 uguale=1 assi=0 vettori="-2.75,0,6.61,0" punti="-1,0,vuoto;5,0,pieno" etichette="-1.15,-0.34,−1;4.88,-0.34,5;6.7,0.13,x" titolo="Der offene Kreis markiert den ausgeschlossenen Wert und der ausgefüllte Punkt die Lösung"}
:::

:::attenzione{titolo="Beim Vereinfachen bleibt die ursprüngliche Definitionsmenge erhalten"}
In $\dfrac{x-3}{x-3}=0$ ist der Nenner gleich Null bei $x=3$, also schließt die Definitionsmenge $x=3$ aus. Bei jedem anderen Wert teilt der Bruch eine nicht Nullzahl von sich, also entspricht sie $1$ für jeden erlaubten $x$. Da $1\ne0$ ist kein Wert in der Definitionsmenge gleich. Die Gleichung hat daher keine Lösung und $S=\varnothing$. Eine Gleichung ohne Lösungen heißt **unmöglich**.

Die Multiplikation der gleichen Gleichung durch $x-3$ ergibt $x-3=0$ und der Kandidat $x=3$, die der Bereich ausschließt.

Das Diagramm zeigt die linke Seite, das heißt die horizontale Gerade $y=1$ mit einem fehlenden Punkt bei $x=3$, und die rechte Seite als Gerade $y=0$.

::grafico{f="1;0" xmin=-1 xmax=6 ymin=-0.75 ymax=1.85 punti="3,1,vuoto" titolo="Die linke Seite beträgt für alle x außer x = 3 genau 1 und erreicht nie null"}
:::

:::esempio{titolo="Über Kreuz multiplizieren bei einer Verhältnisgleichung"}
Ein **Anteil** ist eine Gleichheit zwischen zwei Beziehungen, d. h. zwischen zwei Brüche. Die Notation $x:4=8:2$ hat dieselbe Bedeutung wie $\dfrac x4=\dfrac82$.

In $\dfrac{x}{x+2}=\dfrac34$ benötigt der variable Nenner $x\ne-2$. Beide Seiten um $4(x+2)$ zu vervielfachen gibt $4x=3(x+2)$ an, weil $x+2$ links abgesagt und $4$ rechts abgesagt hat. Expanding gibt $4x=3x+6$, und subtrahierend $3x$ gibt $x=6$. Dieser Schritt ist in der erlaubten Definitionsmenge reversibel, $x=6$ ist also der einzige Kandidat. Die Prüfung $\dfrac6{6+2}=\dfrac68=\dfrac34$ prüft sowohl, dass der Ausdruck definiert ist, weil der Nenner $8$ ungleich Null ist, als auch, dass die Seiten gleich sind.

Der Term Kreuzmultiplikation beschreibt, was diese Multiplikation erzeugt, in der der Zähler jedes Bruchs mit dem Nenner des anderen multipliziert wird. Der Schritt ist gerechtfertigt, wenn die Nullstellen der Nenner ausgeschlossen sind, denn erst dann ist der Faktor $4(x+2)$ ungleich Null.
:::

## Eindeutig lösbare Gleichung, unlösbare Gleichung und Identität

::::teorema{#classificazione titolo="Die drei möglichen Ergebnisse der Umformung"}
Drei Gleichungen bereits in reduzierter Form zeigen die drei Ergebnisse.

- $2x=6$ hat die Einzellösung $x=3$. Eine Gleichung mit genau einer Lösung wird **determinieren** genannt.
- $0x=5$ hat keine Lösungen, weil $0x$ für jede $x$ und $0\ne5$ Null ist. Eine Gleichung ohne Lösungen heißt **unmöglich**.
- $0x=0$ gilt für alle $x$. Eine Gleichheit, die bei jedem Wert der Definitionsmenge gilt, wird als **Identität** bezeichnet.

Im Allgemeinen hat nach gleichwertigen Transformationen in Definitionsmenge $D$ die Form $ax=b$ höchstens eine Lösung, wenn $a\ne0$. Wenn $a=0$ und $b\ne0$, gibt es keine Lösung. Wenn $a=b=0$, jedes Element von $D$ eine Lösung ist, so ist die Gleichung eine Identität in $D$.
:::dimostrazione
Im ersten Fall ist der einzige Kandidat $\dfrac ba$, der die Gleichung löst, wenn sie zu $D$ gehört. Wenn es nicht zu $D$ gehört, gibt es keine Lösungen. Wenn $a=0$, das Produkt links ist Null für alle $x$. Die Gleichheit $0=b$ ist also immer falsch, wenn $b\ne0$ und immer wahr, wenn $b=0$. Die Gleichwertigkeit trägt diese Ergebnisse zurück zur ursprünglichen Gleichung, die die gleichen Lösungen wie die reduzierte Form hat.
:::
::::

:::esempio{titolo="Parallele oder identische Geraden"}
In $2(x+1)=2x+3$ ist die Entwicklung der linken Seite $2x+2$. Beide Seiten haben einen Koeffizienten $2$, aber unterschiedliche Konstanten. Die Subtrahierung von $2x$ bleibt $2=3$, was falsch ist, so dass die Gleichung unmöglich ist. Die entsprechenden Geraden $y=2x+2$ und $y=2x+3$ haben die gleiche Steigung und sind parallel. Sie bleiben vertikal eine Einheit auseinander, weil $(2x+3)-(2x+2)=1$ für jeden $x$. Im ersten Diagramm haben die markierten Punkte eine horizontale Koordinaten $0$, wobei die Seiten $2$ und $3$ gleich sind.

In $2(x+1)=2x+2$ ist die rechte Seite gleich der Ausdehnung der linken Seite. $2x+2$ lässt $0=0$ übrig, also ist die Gleichung eine Identität. Die Geraden stimmen überein, so dass beide Seiten an jeder horizontalen Koordinaten den gleichen Wert haben. Im zweiten Diagramm haben die markierten Punkte horizontale Koordinaten $-1$, $0$ und $1$, wobei beide Seiten $0$, $2$ und $4$ gleich sind.

::grafico{f="2*x+2;2*x+3" xmin=-3.2 xmax=3 ymin=-4.5 ymax=8.8 punti="0,2,pieno;0,3,pieno" titolo="Die beiden Seiten einer unlösbaren linearen Gleichung beschreiben zwei parallele Geraden"}

::grafico{f="2*x+2" xmin=-3.2 xmax=3 ymin=-4.5 ymax=8.8 punti="-1,0,pieno;0,2,pieno;1,4,pieno" titolo="Bei einer linearen Identität stellt eine einzige Gerade beide Seiten dar"}
:::

:::osservazione{titolo="Zwei verschiedene Lösungen bei linearen Gleichungsseiten"}
Angenommen, eine Gleichheit zwischen zwei linearen Seiten hält bei zwei verschiedenen Werten von $x$. Der Unterschied zwischen der linken und der rechten Seite hat die Form $ax-b$, und die Gleichheit hält genau, wenn dieser Unterschied Null ist. Der Unterschied verschwindet daher an zwei Punkten. Der Fall $a\ne0$ würde nur eine Null zulassen, nämlich $x=\dfrac ba$. Also gilt $a=0$. Der Unterschied verringert sich dann auf $-b$, und da es mindestens eine Lösung gibt, müssen wir auch $b=0$ haben. Die Gleichheit ist eine Identität in ihrem Bereich.

Die Annahme, dass die Seiten linear sind, ist notwendig. Die Gleichung $x^2=x$ enthält $x^2$ und hält bei $x=0$ und $x=1$, weil $0^2=0$ und $1^2=1$. Es ist keine Identität, denn bei $x=2$ bekommen wir $4\ne2$.
:::

## Gleichungen mit einem Parameter

:::esempio{#parametri titolo="Zuerst den Wert untersuchen, für den der Koeffizient null wird"}
Ein **Parameter** ist ein Buchstabe, der eine bestimmte, aber nicht bestimmte Zahl angibt.

$mx+4=2x+1$ ist das Unbekannte $x$ und $m$ ist eine feste Zahl, deren Wirkung wir untersuchen wollen. $2x$ und $4$ von beiden Seiten abzuziehen, ergibt $mx-2x=-3$. Die Ausmalung $x$ gibt die reduzierte Form $(m-2)x=-3$. Der Koeffizient $x$ ist $m-2$ und er entspricht Null, wenn $m=2$.

- Wenn $m=2$, bekommen wir $0x=-3$ ohne Lösungen.
- Wenn $m\ne2$, teilen wir durch $m-2$ und die einzige Lösung ist $x=\dfrac{-3}{m-2}$.

Wenn beispielsweise $m=1$, der Koeffizient $-1$ und $-x=-3$ $x=3$ ergibt. Die beiden Originalseiten entsprechen $1\cdot3+4=7$ und $2\cdot3+1=7$. Eine Trennung durch $m-2$ am Anfang würde uns daran hindern, den Fall $m=2$ zu klassifizieren, weil die Teilung nur erlaubt ist, wenn $m\ne2$.
:::

:::esempio{titolo="Ein Sonderfall, in dem alle Werte Lösungen sind"}
In $(m-2)x=m-2$, sowohl der Koeffizient als auch der konstante Term verschwinden bei $m=2$. Das gibt $0x=0$ und jede reelle Zahl löst die Gleichung. Wenn $m\ne2$, können wir durch $m-2$ teilen und erhalten $x=1$. Ersetzen $1$ ergibt $m-2$ in beiden Seiten für jede $m$, so ist $x=1$ eine Lösung für jeden Parameterwert. Die Lösung ist nur einmalig, wenn $m\ne2$.
:::

:::esempio{titolo="Parameter für eine vorgegebene Lösung bestimmen"}
Wir suchen $m$, damit $x=2$ $(m+1)x=3m-1$ löst. Die linke Seite ersetzt den vorgeschriebenen Wert und wird $(m+1)\cdot2=2m+2$. Die zu lösende Gleichung wird $2m+2=3m-1$, in der der zu findende Buchstabe $m$ ist. $2m$ subtrahieren und $1$ auf beiden Seiten hinzufügen ergibt $3=m$, das heißt $m=3$.

Mit diesem Parameter ist die ursprüngliche Gleichung $4x=8$, deren einzige Lösung $x=2$ ist. Für den Parameter $m=-1$ würden wir $0x=-4$ ohne Lösung bekommen.

Bei jedem Schritt ist nur ein Buchstabe zu finden. In der ersten Substitution $x$ ist bekannt und $m$ gesucht. In der letzten Prüfung $m$ ist bekannt und $x$ wird gesucht.
:::

## Modelle und Überprüfung der Aufgabenbedingungen

:::esempio{#problemi titolo="Eine algebraische Lösung muss im Sachzusammenhang möglich sein"}
Das **Modell** eines Problems ist die Gleichung, die seine Daten übersetzt.

Ein Labor benötigt $8$ Euro Anmeldung und $3$ Euro für jede Aktivität. Wenn $n$ die Anzahl der Aktivitäten ist, beträgt die Kosten $8+3n$ Euro. Die Anzahl der Aktivitäten ist $0$, $1$, $2$, $3$ usw., also besteht die Definitionsmenge aus den nicht negativen Ganzzahlen. Mit insgesamt $26$ Euro ist die Gleichung $8+3n=26$. $8$ ergibt $3n=18$, also $n=6$. Die Kontrolle ist $8+3\cdot6=26$.

Mit insgesamt $25$ Euro ergibt die gleiche Formel $3n=17$, das heißt $n=\dfrac{17}{3}$ Euro. Das liegt zwischen $5$ und $6$, weil $3\cdot5=15$ und $3\cdot6=18$, aber nur ganze Aktivitäten gekauft werden können. Fünf Aktivitäten kosten $8+15=23$ Euro und sechs kosten $26$ Euro, so dass es keine Möglichkeit gibt, genau $25$ Euro auszugeben.

Im Diagramm zeigt die horizontale Achse $n$ und die vertikale Achse die Kosten $C$. Die gefüllten Punkte sind die Kosten für $4$, $5$, $6$ und $7$ Aktivitäten. Das Segment in Höhe $25$ trifft die Linie am offenen Punkt, dessen horizontale Koordinaten $\dfrac{17}{3}$ betragen.

::grafico{xmin=3.25 xmax=7.55 ymin=17.2 ymax=32 assi=0 linee="3.65,18.25 7.3,18.25;3.65,18.25 3.65,31.25;3.65,18.95 7.25,29.75;4,18.12 4,18.38;5,18.12 5,18.38;6,18.12 6,18.38;7,18.12 7,18.38" segmenti="3.65,25,7.25,25" punti="4,20,pieno;5,23,pieno;6,26,pieno;7,29,pieno;5.666666667,25,vuoto" etichette="3.32,24.91,25;3.52,31.36,C;7.36,18.3,n;3.94,17.62,4;4.94,17.62,5;5.94,17.62,6;6.94,17.62,7" titolo="Die Modellgerade erreicht die Höhe 25 zwischen zwei zulässigen Anzahlen"}
:::

:::esempio{titolo="Aufeinanderfolgende Zahlen und gerade oder ungerade Zahlen"}
Zwei ganze Zahlen sind aufeinander folgende, wenn die zweite aus der ersten erhalten wird, indem $1$, wie $9$ und $10$. Wenn $n$ die kleinere von zwei aufeinanderfolgenden Ganzzahlen ist, ist die andere $n+1$ und ihre Summe $n+(n+1)=2n+1$. Die Forderung nach einer Summe von $19$ ergibt $2n+1=19$, also $2n=18$ und $n=9$. Die Ganzzahl ist $9$ und $10$.

Eine Summe von $20$ würde $2n=19$, das heißt $n=\dfrac{19}{2}$, die nicht vollständig ist, geben. Allgemeiner, für $n$ die ganze Zahl $2n$ Es ist quitt, weil es doppelt so viel ist wie ein Ganzer. Wenn man $1$ zu einer geraden Zahl addiert, ergibt sich eine ungerade Zahl, also ist $2n+1$ immer ungerade. Eine gerade Summe ist daher vor der Lösung ausgeschlossen.
:::

:::esempio{titolo="Der Mittelwert in einer Gleichung"}
Das **Mittel** mehrerer Zahlen ist ihre Summe, geteilt durch wie viele sie sind. Der Durchschnitt von drei Zahlen ist $8$ und die ersten beiden sind $5$ und $9$. Wenn $x$ die dritte ist, ist die Gleichung $\dfrac{5+9+x}{3}=8$. Die Multiplikation um $3$ ergibt $14+x=24$, also $x=10$. Die Kontrolle ist $\dfrac{5+9+10}{3}=\dfrac{24}{3}=8$.
:::

:::esempio{titolo="Den Gültigkeitsbereich eines Modells prüfen"}
Zwei Behälter haben zunächst $3$ und $15$ Liter Inhalt. Der erste erhält $2$ Liter pro Minute und der zweite verliert $1$ Liter pro Minute. Während beide Ströme weiter, nach $t$ Minuten die Volumen sind $3+2t$ und $15-t$. Die Bände sind gleich, wenn $3+2t=15-t$. $t$ addiert und $3$ subtrahiert ergibt $3t=12$, also $t=4$. Die beiden Bände sind $3+2\cdot4=11$ Liter und $15-4=11$ Liter.

Wenn das erste Behältnis $10$ Liter Fassungsvermögen hat, ist es voll, wenn $3+2t=10$, d. h. $t=\dfrac72$. Sein Zustrom stoppt in diesem Augenblick, und von dann an gibt der Ausdruck $3+2t$ nicht mehr sein Volumen. Dann $t=4$ ist außerhalb des Intervalls, in dem beide Ausdrücke gelten, weil $4>\dfrac72$.
:::

## Umstellen von Formeln

:::esempio{#formule titolo="Eine Seitenlänge aus dem Umfang bestimmen"}
Eine **Reverse Formel** wird aus einer bekannten Formel gewonnen, indem man einen anderen Buchstaben mit den gleichen Schritten isoliert, die zur Lösung einer Gleichung verwendet werden.

Der Umfang $P$ eines Rechtecks der Breite $b$ und Höhe $h$ erfüllt $P=2b+2h$. Wenn $P$ und $b$ bekannt sind, ist das Unbekannte $h$. Wir subtrahieren $2b$ von beiden Seiten und teilen durch $2$.

$$
2h=P-2b,\qquad h=\frac P2-b.
$$

Die Hälfte des Perimeters, $\dfrac P2$, wird als Halbperimeter bezeichnet und ist die Summe von einer Breite und einer Höhe. Mit $P=30\,\mathrm{cm}$ und $b=6\,\mathrm{cm}$ ist der Halbperimeter $15\,\mathrm{cm}$ und das ergibt $h=15-6=9\,\mathrm{cm}$. Der von beiden Seiten berechnete Umfang beträgt $2(6+9)=30$ Zentimeter.

Das Modell benötigt $b>0$ und $P>2b$, da die Höhe positiv sein muss. Wenn $P=2b$, die Formel gibt eine Höhe von Null, die nicht beschreiben kann ein Rechteck.

::grafico{xmin=-1.5 xmax=7.45 ymin=-1.03 ymax=10.28 uguale=1 assi=0 poligoni="0,0 6,0 6,9 0,9" etichette="2.8,-0.58,b;-0.75,4.4,h;2.29,9.45,6 cm;6.3,4.4,9 cm" titolo="Der halbe Umfang ist die Summe aus Grundseite und Höhe"}
:::

:::esempio{titolo="Die Zeit aus einer Messung bestimmen"}
Ein Wasserhahn enthält $V_0$ Liter, wenn ein Wasserhahn geöffnet wird. Das Symbol $V_0$ wird "V nought" gelesen und bezeichnet das Anfangsvolumen. Die **Durchflussrate** $q$ ist die Anzahl der Liter, die jede Minute eingeben. Während die konstante Durchsatz $q$ weiterhin aktiv ist, werden in $t$ Minuten $qt$ Liter und das Volumen in der Zeit $t$ $V=V_0+qt$, mit $t$ Minuten und $q$ Liter pro Minute. Der Unterschied $V-V_0$ misst das zugesetzte Wasser. $V_0$ von beiden Seiten zu subtrahieren ergibt $V-V_0=qt$. Wenn $q>0$, teilen wir durch $q$ und die Zeit benötigt, um Volumen $V$ zu erreichen ist

$$
t=\frac{V-V_0}{q}.
$$

Für $V_0=5$, $q=3$ und $V=17$ beträgt das zugesetzte Wasser $17-5=12$ Liter. Wir haben $t=\dfrac{12}{3}=4$ Minuten und die Rechnung ist $5+3\cdot4=17$. Nur das letzte Volumen durch die Durchflussmenge zu dividieren würde $\dfrac{17}{3}$ Minuten geben, was die Zeit ist, die benötigt wird, um den Tank aus leer zu füllen.

Wenn $q=0$, das Volumen bleibt bei $V_0$ in jedem Augenblick. Ein anderes Volumen als $V_0$ ist unerreichbar, während das Volumen $V_0$ Sie zu jeder Zeit haben und somit nicht erlauben, eine einzigartige Zeit zu gewinnen.
:::

:::osservazione{titolo="Verhältnisgleichung für Änderungen"}
$V=V_0+qt$ ist das Verhältnis $\dfrac Vt$ von $t$ abhängig, wenn $V_0\ne0$. Mit $V_0=5$ und $q=3$ ist das Verhältnis $t=1$ $8$ und $t=2$ $\dfrac{11}{2}$ wert. Wir verwenden stattdessen den Unterschied zwischen zwei Messungen $V_1$ und $V_2$, die bei Zeiten $t_1$ und $t_2$ gemacht wurden. Die beiden Formeln sind $V_1=V_0+qt_1$ und $V_2=V_0+qt_2$. Die Subtraktion der ersten von der zweiten eliminiert den Term $V_0$ und gibt $V_2-V_1=q(t_2-t_1)$. Wenn die Zeiten unterschiedlich sind, teilen wir uns durch $t_2-t_1$, und die Volumenänderung geteilt durch die vergangene Zeit ergibt den Durchfluss $q$. So bedeutet beispielsweise eine Erhöhung um $9$ Liter in $3$ Minuten $\dfrac93=3$ Liter pro Minute, unabhängig vom Ausgangsvolumen. Die Volumenänderung ist daher direkt proportional zur verstrichenen Zeit, d.h. ihr Verhältnis ist konstant.

Ist der Durchfluss bekannt, gibt die Messung entweder das Anfangsvolumen an, zum Beispiel $V_0=V_1-qt_1$.
:::
