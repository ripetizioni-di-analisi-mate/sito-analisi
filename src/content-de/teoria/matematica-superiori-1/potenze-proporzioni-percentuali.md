---
titolo: "Potenzen, Verhältnisse und Prozentrechnung"
sommario: "Potenzgesetze, Größenordnungen, Verhältnisse von Größen, proportionale Modelle und prozentuale Änderungen."
---

In diesem Kapitel rechnest du mit Potenzen, schreibst Zahlen wie $0{,}0032$ mithilfe von Zehnerpotenzen, löst Verhältnisgleichungen wie $2:3=8:x$ und berechnest Preisnachlässe und Erhöhungen. Exponenten begegnen dir später beim Rechnen mit Buchstaben wieder. Prozentsätze brauchst du in der Statistik für relative Häufigkeiten. Sie geben an, welcher Anteil einer Gruppe ein bestimmtes Merkmal hat.

## Basis, Exponent und Vorzeichen

:::definizione{#base-e-segno titolo="Die Basis einer Potenz"}
In einer Multiplikation werden die Zahlen multipliziert als Faktoren bezeichnet und das Ergebnis wird das Produkt genannt. Eine **Potenz** ist ein Produkt von allen gleichen Faktoren. Das Produkt $2\cdot2\cdot2\cdot2$ hat vier Faktoren gleich $2$ und ist geschrieben $2^4$, lesen Sie "zwei zum vierten", was $16$ entspricht. Die wiederholte Zahl ist die **Basis**. Die oben rechts geschriebene Zahl ist der **exponent** und zeigt an, wie viele Faktoren es gibt.

Bei Buchstaben, wenn $n$ eine positive Ganzzahl ist (eine der Zahlen $1,2,3,\dots$), ist die Potenz $a^n$ das Produkt von $n$ Faktoren gleich $a$. Insbesondere $a^1=a$.

Eine negative Grundlage wird in runden Klammern geschrieben. Im Ausdruck $(-2)^n$ ist jeder Faktor $-2$. Das Produkt von zwei negativen Zahlen ist positiv, so dass die ersten Werte sind

$$
\begin{aligned}
(-2)^1&=-2,\\[6pt]
(-2)^2&=(-2)\cdot(-2)=4,\\[6pt]
(-2)^3&=4\cdot(-2)=-8,\\[6pt]
(-2)^4&=(-8)\cdot(-2)=16.
\end{aligned}
$$

Wenn $n$ sogar (d.h. $2,4,6,\dots$) ist, werden die negativen Faktoren paarweise gruppiert und jedes Paar gibt ein positives Produkt, so dass die Potenz positiv ist. Wenn $n$ seltsam ist (d.h. $1,3,5,\dots$), bleibt ein negativer Faktor, nachdem die Paare gebildet wurden und die Potenz negativ ist. In der Abbildung liegen die Punkte $v=(-2)^n$ abwechselnd unterhalb und oberhalb der horizontalen Achse.

::grafico{xmin=0 xmax=4.6 ymin=-10 ymax=18 nomi="n,v" punti="1,-2,pieno;2,4,pieno;3,-8,pieno;4,16,pieno" segmenti="2,0,2,4;3,0,3,-8;4,0,4,16" titolo="Die Werte $v=(-2)^n$ wechseln für $n=1,2,3,4$ das Vorzeichen"}

Im Ausdruck $-2^4$, ohne Klammern, wird der Exponent allein an der Zahl $2$ befestigt, so dass die Basis der Potenz $2$ ist. Erst $2^4=16$ wird berechnet, dann wird sein Gegenteil genommen, d.h. dieselbe Zahl mit dem veränderten Zeichen. Das ergibt $-2^4=-16$, während $(-2)^4=16$.

Die Ausdrücke $(-2)^3$ und $-2^3$ entsprechen jeweils $-8$. Die beiden Werte stimmen überein, weil der Exponent seltsam ist, und in diesem Fall hat die Potenz mit der negativen Basis das gleiche Vorzeichen wie das Gegenteil von $2^3$.
:::

::::teorema{#potenze titolo="Produkt, Quotient und Potenz einer Potenz"}
Die vier folgenden Gesetze ermöglichen es, mit Befugnissen zu berechnen, ohne alle Faktoren zu schreiben. $m$ und $n$ sind in den Formeln positive Ganzzahlen. Das Symbol $\ne$ bedeutet "nicht gleich".

- **Produkt von Potenzen mit der gleichen Basis.** Die Exponenten werden hinzugefügt. Zum Beispiel $2^3\cdot2^2=(2\cdot2\cdot2)\cdot(2\cdot2)=2^5$. Als Formel, $a^m a^n=a^{m+n}$.
- **Potenz der Potenz.** Die Anzahl der Exponenten wird erhöht. Zum Beispiel $(2^3)^2=2^3\cdot2^3=2^6$. Als Formel, $(a^m)^n=a^{mn}$.
- **Anzahl der Potenzen mit der gleichen Basis.** Der Quotient ist das Ergebnis einer Teilung und wird mit den beiden Punkten oder mit der Bruchlinie geschrieben. Die Exponenten werden subtrahiert. Zum Beispiel $2^5:2^2=\dfrac{2\cdot2\cdot2\cdot2\cdot2}{2\cdot2}=2^3$. Als Formel haben wir $a\ne0$ und $m>n$ $\dfrac{a^m}{a^n}=a^{m-n}$. Die Bedingung $a\ne0$ ist erforderlich, weil die Teilung durch Null undefiniert ist.
- **Produkt von Potenzen mit demselben Exponenten.** Die Basen werden multipliziert. Zum Beispiel $2^3\cdot5^3=(2\cdot5)\cdot(2\cdot5)\cdot(2\cdot5)=10^3$. Als Formel, $a^n b^n=(ab)^n$.

Im Ausdruck $2^{3^2}$, ohne Klammern, wird zuerst der Exponent $3^2=9$ berechnet, also $2^{3^2}=2^9=512$. Die Potenz einer Potenz $(2^3)^2$ entspricht $2^6=64$.

:::dimostrazione
Im Produkt $a^m a^n$ werden zwei Faktorengruppen gleich $a$ nacheinander geschrieben. Die erste Gruppe enthält $m$ Faktoren und die zweite $n$, so dass es $m+n$ Faktoren in allen gibt.

In der Potenz $(a^m)^n$ wird die Gruppe von $m$ Faktoren $n$ Mal wiederholt, so dass es $mn$ Faktoren in allen gibt.

Im Quotient $\dfrac{a^m}{a^n}$ hat der Zähler $m$ Faktoren und der Nenner $n$. Annullieren bedeutet, den Zähler und den Nenner durch dieselbe Zahl ungleich Null zu teilen. Da $a\ne0$ künden die $n$ Faktoren des Nenners mit $n$ Faktoren des Zählers ab. Das lässt $m-n$ Faktoren im Zähler und $1$ im Nenner.

Im Produkt $a^n b^n$ gibt es $n$ Faktoren $a$ und $n$ Faktoren $b$. In einer Multiplikation kann die Reihenfolge der Faktoren geändert werden, so dass jeder Faktor $a$ mit einem Faktor $b$ gekoppelt ist, was $n$ Faktoren gleich $ab$ gibt.
:::
::::

:::esempio{titolo="Das passende Gesetz an der Produktform erkennen"}
Im Produkt $2^4\cdot5^4$ unterscheiden sich die Basen und die Exponenten sind gleich. Die Basen werden daher multipliziert, was $(2\cdot5)^4=10^4=10000$ ergibt.

Im Produkt $2^4\cdot 2^5$ sind die Basen gleich. Die erste Gruppe hat vier Faktoren von $2$ und die zweite fünf, so dass das Produkt $2^{4+5}=2^9=512$.

Die bisherigen Gesetze betreffen Produkte und Quotienten. In der Summe $2^4+2^5$ wird stattdessen das Factoring ausgenutzt. Da $2^5=2^4\cdot2$ erscheint der Faktor $2^4$ in beiden Worten der Summe und wird ausgerechnet, d.h. einmal vor der Summe dessen, was übrig bleibt.

$$
\begin{aligned}
2^4+2^5&=2^4\cdot1+2^4\cdot2\\[6pt]
&=2^4\cdot(1+2)\\[6pt]
&=16\cdot3=48.
\end{aligned}
$$
:::

## Exponent null und negative Exponenten

::::teorema{#esponenti-non-positivi titolo="Der Potenzwert beim Exponenten null"}
Die Potenzen von $2$ mit den Exponenten $3$, $2$ und $1$ entsprechen $8$, $4$ und $2$. Jedes Mal, wenn der Exponent um einen abnimmt, wird der Wert durch die Basis $2$ geteilt. Die Division durch $2$ ergibt den Exponenten $0$, $-1$ und $-2$ wieder einen Wert.

$$
2^1=2,\qquad 2^0=1,\qquad 2^{-1}=\frac12,\qquad 2^{-2}=\frac14.
$$

Mit Buchstaben, für eine Basis $a\ne0$ und eine positive Integer $n$ definieren wir

$$
a^0=1,\qquad a^{-n}=\frac{1}{a^n}.
$$

Das **reciproco** einer anderen Zahl als Null ist $1$ geteilt durch diese Zahl. Die Potenz $a^{-n}$ ist somit die Gegenkraft von $a^n$. Zum Beispiel $3^{-2}=\dfrac{1}{3^2}=\dfrac19$.

Mit diesen Definitionen gilt das Quotientgesetz $\dfrac{a^m}{a^n}=a^{m-n}$ für alle positiven Ganzzahlen $m$ und $n$, einschließlich wenn $m$ kleiner oder gleich $n$ ist. Zum Beispiel $\dfrac{3^2}{3^5}=3^{2-5}=3^{-3}=\dfrac1{27}$.

Die Gegenstelle eines Bruchs wird durch den Austausch des Zählers und des Nenners ermittelt. Für $a\ne0$ und $b\ne0$ haben wir daher $\left(\dfrac ab\right)^{-n}=\left(\dfrac ba\right)^n$. Zum Beispiel $\left(\dfrac23\right)^{-2}=\left(\dfrac32\right)^2=\dfrac94$.

Da jeder Schritt zu einem kleineren Exponent eine Teilung durch die Basis ist, sind das Zeichen und die Größe des Ergebnisses vor der Berechnung bekannt. $2^{-3}$ ist zum Beispiel positiv und weniger als $1$, weil es aus $1$ durch dreifaches durch $2$ erhalten wird.

:::dimostrazione
*Zero exponent.* $n$ eine positive Ganzzahl sein. Da $a\ne0$ ist die Potenz $a^n$ auch ungleich Null. Eine andere Zahl als Null, geteilt durch sich selbst, gibt $1$, dann $\dfrac{a^n}{a^n}=1$. Wird die Subtraktion von Exponenten auf denselben Quotient angewendet, so ergibt sich das Ergebnis $a^{n-n}=a^0$. Die beiden Ausdrücke bezeichnen denselben Quotient, so dass wir $a^0=1$.

*Negative Exponent.* Wir verlangen das Produktgesetz, um für den Exponent $-n$ auch zu halten, das heißt, $a^{-n}\cdot a^n=a^{-n+n}=a^0=1$. Die beiden Seiten einer Gleichheit sind die Ausdrücke links und rechts vom Vorzeichen $=$. Die Division beider Seiten durch $a^n$, das ist nicht Null, ergibt $a^{-n}=\dfrac1{a^n}$.

*Überprüfung des Produktgesetzes.* Lassen $r$ und $s$ positive Ganzzahlen sein. Wenn beide Exponenten negativ sind, dann $a^{-r}a^{-s}=\dfrac{1}{a^ra^s}=\dfrac1{a^{r+s}}=a^{-r-s}$. Wenn die Exponenten gegenüberliegenden Zeichen haben, ist das Produkt $a^{-r}a^s$ der Quotient $\dfrac{a^s}{a^r}$. Nach der Aufhebung der gemeinsamen Faktoren gibt es drei Fälle.

- Wenn $s>r$, es sind $s-r$ Faktoren im Zähler übrig.
- Wenn $s<r$, es sind $r-s$ Faktoren im Nenner.
- Wenn $s=r$, der Quotient $1$ beträgt.

In jedem Fall ergibt sich ein Ergebnis von $a^{s-r}$, und $s-r$ ist die Summe der Exponenten $-r$ und $s$.
:::

In der Abbildung ist jeder Punkt $v=2^n$, für $n$ von $-2$ bis $3$ doppelt so hoch wie der Punkt nach links.

::grafico{xmin=-2.6 xmax=3.6 ymin=-0.7 ymax=9.4 nomi="n,v" punti="-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno" titolo="Ein Schritt nach links halbiert den Wert $v=2^n$"}
::::

:::esempio{titolo="Kehrwert einer Potenz mit negativer Basis"}
Das ist $\left(-\dfrac23\right)^{-3}$. Die Potenz mit dem positiven Exponent $3$ wird zuerst berechnet, und dann wird ihr Gegenwert genommen.

$$
\begin{aligned}
\left(-\frac23\right)^3&=\left(-\frac23\right)\cdot\left(-\frac23\right)\cdot\left(-\frac23\right)=-\frac8{27},\\[6pt]
\left(-\frac23\right)^{-3}&=-\frac{27}{8}.
\end{aligned}
$$

Der Würfel, das heißt, die Potenz mit Exponenten $3$, ist negativ, weil der Exponent seltsam ist. Das Gegenstück hat das gleiche Vorzeichen, so dass das Ergebnis negativ bleibt.

Die Multiplikation der beiden Ergebnisse ergibt $\left(-\dfrac8{27}\right)\cdot\left(-\dfrac{27}8\right)=1$. Tatsächlich ist die Summe der Exponenten $3+(-3)=0$ und eine Potenz mit Exponenten Null gleich $1$.

Der Betrag einer Zahl ist die Zahl ohne ihr Zeichen. Der Betrag des Ergebnisses, $\dfrac{27}{8}$, ist größer als $1$, weil es die gegenseitige von $\dfrac8{27}$ ist, die weniger als $1$.
:::

:::attenzione
Null auf einen positiven Exponenten angehoben ist Null, zum Beispiel $0^2=0\cdot0=0$. Bei einem negativen Exponenten würde die Definition $0^{-2}=\dfrac{1}{0^2}=\dfrac10$ geben, und die Teilung durch Null ist undefiniert, so dass $0^{-2}$ keinen Wert hat. $0^0$ bleibt in diesem Kurs auch ohne Wert, weil der Quotient $\dfrac{a^n}{a^n}$ zur Rechtfertigung von $a^0=1$ eine nicht Nullbasis erfordert.
:::

## Zehnerpotenzen und wissenschaftliche Schreibweise

:::definizione{#notazione titolo="Koeffizient und Exponent in wissenschaftlicher Schreibweise"}
Eine Potenz von zehn mit positivem Exponent wird mit der Zahl $1$, gefolgt von so vielen Nullen wie der Exponent, z.B. $10^3=1000$. Mit negativem Exponent ist die gegenseitige, zum Beispiel $10^{-3}=\dfrac1{1000}=0{,}001$.

**Wissenschaftliche Notation** ist das Schreiben einer positiven Zahl als Produkt $c\cdot10^n$. Die Zahl $c$ wird als **koeffizient** bezeichnet und ist größer oder gleich $1$ und kleiner als $10$ in den Symbolen $1\le c<10$. Der Exponent $n$ ist eine positive, negative oder Nullinteger. Zum Beispiel

$$
4500=4{,}5\cdot1000=4{,}5\cdot10^3,\qquad
0{,}0032=3{,}2\cdot0{,}001=3{,}2\cdot10^{-3}.
$$

Der Exponent zählt, wie viele Orte der Dezimalpunkt bewegt hat, um den Koeffizienten zu erhalten. In $4500$ bewegt sich der Punkt drei Stellen nach links und der Exponent ist $3$. In $0{,}0032$ bewegt er sich um drei Sitze nach rechts und der Exponent ist $-3$.

Für eine negative Zahl wird ein Minuszeichen vor der wissenschaftlichen Notation seines Betrags geschrieben. Zero ist geschrieben $0$.

Die Bedingung $1\le c<10$ macht die Darstellung einzigartig. Tatsächlich ergibt die Multiplikation der drei Terme der Bedingung mit $10^n$ $10^n\le c\cdot10^n<10^{n+1}$, so dass die Zahl zwischen zwei aufeinander folgenden Potenzen von zehn liegt und der Exponent $n$ die der kleineren ist. Zum Beispiel ist $0{,}0032$ zwischen $10^{-3}=0{,}001$ und $10^{-2}=0{,}01$, so dass sein Exponent ist $-3$ und Schreiben ist $3{,}2\cdot10^{-3}$.
:::

:::esempio{titolo="Den Koeffizienten nach der Multiplikation normieren"}
Im Produkt $(3\cdot10^4)(4\cdot10^2)$ werden die Koeffizienten zusammen multipliziert und die Potenzen von zehn zusammen multipliziert.

$$
(3\cdot10^4)(4\cdot10^2)=(3\cdot4)\cdot(10^4\cdot10^2)=12\cdot10^{4+2}=12\cdot10^6.
$$

Der Koeffizient $12$ ist größer als $10$, also ist $12\cdot10^6$ noch nicht in wissenschaftlicher Notation. Um **normalisieren** bedeutet, den Koeffizienten zwischen $1$ und $10$ zurückzubringen, ohne die Zahl zu ändern. Da $12=1{,}2\cdot10$, hat es

$$
12\cdot10^6=1{,}2\cdot10\cdot10^6=1{,}2\cdot10^7.
$$

Der Koeffizient wurde durch zehn geteilt und die Potenz wurde mit zehn multipliziert, so dass das Produkt unverändert ist. In der Abbildung ist Punkt $12$ von $1$ bis $10$, während Punkt $1{,}2$ von innen ist.

::grafico{xmin=0 xmax=13.4 ymin=-1 ymax=3.1 assi=0 vettori="0,0,13,0" linee="1,-0.2 1,0.2;10,-0.2 10,0.2" punti="1.2,0,pieno;12,0,pieno" etichette="1,-0.55,1;10,-0.55,10;1.3,0.62,1.2;12,0.62,12;5.4,0.62,1 ≤ c < 10" titolo="$12\cdot10^6$ und $1{,}2\cdot10^7$ stellen dieselbe Zahl dar. Der zweite Vorfaktor liegt im vorgeschriebenen Bereich der wissenschaftlichen Schreibweise"}

Das gleiche Verfahren funktioniert mit einem negativen Exponenten. Zum Beispiel $38\cdot10^{-7}=3{,}8\cdot10\cdot10^{-7}=3{,}8\cdot10^{-6}$.

Für eine Summe werden die beiden Zahlen zuerst mit der gleichen Macht von zehn geschrieben. In $4{,}2\cdot10^5+8\cdot10^4$ wird die zweite Zahl neu geschrieben. Da $8=0{,}8\cdot10$, es ist $8\cdot10^4=0{,}8\cdot10\cdot10^4=0{,}8\cdot10^5$. Beide Koeffizienten zählen jetzt Hunderttausende und werden hinzugefügt.

$$
4{,}2\cdot10^5+0{,}8\cdot10^5=(4{,}2+0{,}8)\cdot10^5=5\cdot10^5.
$$

Der gemeinsame Exponent bleibt $5$.
:::

## Verhältnisse und Proportionen

::::teorema{#rapporti titolo="Äquivalenz zwischen Verhältnisgleichung und Produktgleichheit"}
Die **Verhältnis** zwischen zwei Zahlen $a$ und $b$, mit $b\ne0$, der Quotient $\dfrac ab$. Es ist auch geschrieben $a:b$ und lesen "$a$ ist bis $b$". Ein Verhältnis bleibt gleich, wenn sich seine beiden Terme vermehren oder sich durch eine andere Zahl als Null teilen. $3:5$ und $6:10$ sind zum Beispiel das gleiche Verhältnis.

Ein **Anteil** ist die Gleichheit zwischen zwei Beziehungen. Der Ausdruck $a:b=c:d$ bedeutet $\dfrac ab=\dfrac cd$, mit $b\ne0$ und $d\ne0$. Zum Beispiel $2:3=8:12$, weil $\dfrac8{12}$ auf $\dfrac23$ reduziert. Die ersten und letzten Terme, $a$ und $d$, werden **extremes** genannt. Die beiden mittleren Terme $b$ und $c$ werden **Mittel** genannt.

Mit $b\ne0$ und $d\ne0$ entspricht der Anteil $a:b=c:d$ der Gleichheit $ad=bc$. Mit Worten, das Produkt der Extreme ist gleich dem Produkt der Mittel. In $2:3=8:12$ sind die beiden Produkte $2\cdot12=24$ und $3\cdot8=24$.

:::dimostrazione
Eine Gleichheit bleibt wahr, wenn beide Seiten mit derselben Zahl multipliziert oder geteilt werden, die nicht Null ist.

Beginnen Sie mit $\dfrac ab=\dfrac cd$ und multiplizieren Sie beide Seiten mit $bd$. Auf der linken Seite vereinfacht sich $b$ und bleibt $ad$. Rechts vereinfacht sich $d$ und bleibt $bc$. Dann wird $ad=bc$ erreicht.

Umgekehrt, starten Sie bei $ad=bc$ und teilen beide Seiten durch $bd$. Auf der linken Seite vereinfacht sich $d$ und bleibt $\dfrac ab$. Rechts vereinfacht sich $b$ und bleibt $\dfrac cd$.

Die Zahl $bd$ ist nicht Null, weil $b\ne0$ und $d\ne0$. Jede der beiden Gleichheiten folgt daher aus der anderen.
:::

In $2:3=8:x$ ist der Buchstabe $x$ der unbekannte, das heißt die zu findende Zahl. Das Unbekannte ist ein Divisierer, daher ist $x\ne0$ erforderlich. Die Werte für die unbekannte Form der Definitionsmenge erlaubt. Die Gleichheit der Produkte ergibt $2\cdot x=3\cdot8$, das heißt $2x=24$. Die Division der beiden Seiten durch $2$ erhalten Sie $x=12$. Der Wert $12$ ist ungleich Null, also gehört er zur Definitionsmenge. Es gibt $\dfrac8{12}=\dfrac23$, also ist der Anteil wahr.

Im Verhältnis $0:5=3:x$ ergibt die Gleichheit der Produkte $0\cdot x=5\cdot3=15$. Das Produkt $0\cdot x$ entspricht $0$ pro $x$, so dass der Anteil keine Lösungen hat.

Zwei Verhältnisse mit einem gemeinsamen Term werden multipliziert, um ein drittes Verhältnis zu erhalten. Wenn $A:B=2:3$ und $B:C=3:7$, dann $\dfrac AC=\dfrac AB\cdot\dfrac BC=\dfrac23\cdot\dfrac37=\dfrac27$, das heißt $A:C=2:7$.
::::

:::esempio{titolo="Aufteilung in fünf gleiche Anteile"}
$60$ Euro im Verhältnis $2:3$ aufzuteilen bedeutet, zwei Beträge zu finden, deren Gesamtsumme $60$ Euro beträgt und deren Verhältnis $\dfrac23$ beträgt. Der erste Betrag wird durch zwei gleiche Aktien und der zweite durch drei Aktien gleich den ersten vertreten. Es gibt $2+3=5$ Aktien in allen und sie haben den gleichen Wert, so dass eine Aktie $\dfrac{60}{5}=12$ Euro. Die beiden Beträge sind

$$
2\cdot12=24\ \text{Euro},\qquad 3\cdot12=36\ \text{Euro}.
$$

Das Verhältnis der Beträge ist $\dfrac{24}{36}=\dfrac23$. Im Vergleich zu der Summe beträgt der erste Betrag $\dfrac{24}{60}=\dfrac25$, d.h. zwei von fünf Aktien. In der Abbildung ist die Bar in fünf gleiche Zellen, zwei für den Betrag von $24$ Euro (Symbol €) und drei für den Betrag von $36$ Euro unterteilt.

::struttura{riferimento=0 poligoni="0,0 2,0 2,0.8 0,0.8;2,0 5,0 5,0.8 2,0.8" linee="1,0 1,0.8;2,0 2,0.8;3,0 3,0.8;4,0 4,0.8" etichette="1,1.15,24 €;3.5,1.15,36 €" titolo="Die Summe von 60 Euro besteht aus fünf Anteilen zu 12 Euro. Die ersten beiden ergeben 24 Euro, die übrigen drei 36 Euro"}
:::

:::osservazione
Eine **Größe** ist eine Eigenschaft, die man misst, wie Länge, Zeit oder Kosten. Die **Messeinheit** ist die als Referenz gewählte Menge, z. B. der Meter (Symbol $\mathrm m$) oder der Zentimeter (Symbol $\mathrm{cm}$).

Für das Verhältnis von zwei Längen werden beide Maße in derselben Einheit geschrieben. Da $1\,\mathrm m=100\,\mathrm{cm}$ ist das Verhältnis von einem Meter zu $25\,\mathrm{cm}$ $\dfrac{100}{25}=4$. Das Ergebnis ist eine Zahl ohne Einheit.

Im Verhältnis der Mengen verschiedener Arten bleiben die Einheiten im Ergebnis. Eine Strecke von $180\,\mathrm{km}$ Kilometern in $3\,\mathrm h$ Stunden gibt die durchschnittliche Geschwindigkeit von $\dfrac{180}{3}=60$ Kilometern pro Stunde, die $60\,\mathrm{km/h}$ geschrieben wird. Der Wert ist die Zahl der zurückgelegten Kilometer in einer Stunde.
:::

## Direkte Proportionalität und Festbetrag

:::definizione{#proporzionalita titolo="Konstanter Quotient bei direkter Proportionalität"}
Ein Notebook kostet $3$ Euro. Zwei Notebooks kosten $6$ Euro und vier Notebooks kosten $12$ Euro. In jedem Paar ist das Verhältnis der Kosten zur Anzahl der Notebooks gleich, weil $\dfrac31=\dfrac62=\dfrac{12}4=3$.

Zwei Mengen $x$ und $y$ sind **direkt proportional** wenn $y=kx$, wobei $k$ eine Konstante ist, d.h. eine Zahl, die für alle Wertepaare gleich bleibt. Der Punkt $k$ wird als Konstante der Verhältnismäßigkeit bezeichnet. Für jeden $x\ne0$ ergibt der Quotient $\dfrac yx$ $k$. Wenn $x$ sich verdoppelt, verdoppelt sich $y$ ebenfalls.

$x$ ist die Anzahl der Notebooks, $y$ die Kosten in Euro und $y=3x$. Die Konstante $k=3$ wird in Euro pro Notebook gemessen und ist der **Einheitspreis**, d.h. der Preis eines einzelnen Notebooks.

Wenn die Werte von $x$ $x=0$ enthalten, dann $y=k\cdot0=0$. Der Graph von $y=kx$ ist also eine Gerade durch den Ursprung, d.h. durch den Punkt, an dem die beiden Achsen aufeinandertreffen.
:::

:::esempio{titolo="Stückkosten und Gesamtkosten"}
Ein Tarif ist die Regel, nach der man Kosten berechnet. Es werden zwei Preise verglichen, wobei $x$ die Anzahl der Artikel ist und $C$ die Kosten in Euro.

- Unter dem Satz $C=3x$ kostet jeder Artikel $3$ Euro.
- Unter dem Preis $C=3x+5$ kostet jeder Artikel immer noch $3$ Euro und zusätzlich gibt es eine **fixe Gebühr** von $5$ Euro, die gleiche für jede Anzahl von Artikeln.

Für vier Positionen gibt der erste Kurs $3\cdot4=12$ Euro und der zweite gibt $3\cdot4+5=17$ Euro.

Die durchschnittlichen Kosten pro Posten sind die Gesamtkosten, die durch die Anzahl der Posten geteilt werden. Unter dem ersten Preis ist es immer $3$ Euro. Im zweiten Stück ist es $\dfrac{3+5}{1}=8$ Euro mit einem Stück und $\dfrac{17}{4}=4{,}25$ Euro mit vier Stück.

In der Abbildung sind die beiden Sätze zwei parallele Geraden. Die erste beginnt am Ursprung und die zweite am Punkt der Höhe $5$.

::grafico{f="3*x;3*x+5" xmin=-0.55 xmax=5.5 ymin=-1 ymax=22 nomi="x,C" legenda="C=3x;C=3x+5" punti="0,0,pieno;0,5,pieno;4,12,pieno;4,17,pieno" segmenti="4,0,4,17" titolo="Beide Tarife steigen pro Stück um denselben Betrag. Der zweite beginnt bereits bei 5 Euro"}

Eine Tabelle unterscheidet ein konstantes Verhältnis von einer konstanten Zunahme. Wenn $x$ von $1$ auf $4$ geht, das heißt, um drei Einheiten erhöht, erhöhen sich beide Preise um $9$ Euro. Die Division der Kosten nach der Anzahl der Posten ergibt immer den gleichen Wert, also nur unter dem ersten Satz sind die Kosten direkt proportional zur Anzahl der Posten.

| Teile $x$ | Kosten $3x$ | Kosten $3x+5$ | Durchschnittlich pro Stück im zweiten Tarif |
| --- | --- | --- | --- |
| $1$ | $3$ | $8$ | $8$ |
| $4$ | $12$ | $17$ | $\dfrac{17}{4}$ |
:::

## Umgekehrte Proportionalität und gleichbleibende Größe

:::definizione{#proporzionalita-inversa titolo="Konstantes Produkt bei umgekehrter Proportionalität"}
Ein Rechteck aus Fläche $12$ hat Basis $2$ und Höhe $6$ oder Basis $3$ und Höhe $4$ oder Basis $4$ und Höhe $3$. In jedem Paar ist das Produkt das gleiche, weil $2\cdot6=3\cdot4=4\cdot3=12$.

Zwei positive Größen $x$ und $y$ sind **umgekehrt proportional** wenn ihr Produkt konstant ist, d. h. wenn $xy=k$ mit $k>0$ Fest. Die Division der beiden Seiten durch $x$ erhalten Sie $y=\dfrac{k}{x}$.

Wenn $x$ verdoppelt, wird $y$ halbiert. Mit jedem Faktor, der mit dem griechischen Buchstaben $\lambda$ (lesen Sie "Lambda") und größer als Null, multipliziert $x$ mit $\lambda$ dividiert $y$ durch $\lambda$. Das Produkt $(\lambda x)\cdot\dfrac{y}{\lambda}$ ist nämlich immer noch $xy=k$.

In der Abbildung von $y=\dfrac kx$, mit $x$ und $y$ positive, wenn $x$ steigt $y$ sinkt. In einer Tabelle wird die umgekehrte Verhältnismäßigkeit durch Multiplikation der beiden Werte jedes Paares erkannt, da die Produkte alle gleich $k$ sind.
:::

:::esempio{titolo="Gleiche Maschinen bei derselben Arbeit"}
Ein Job dauert $24$ Stunden an einer Maschine. Eine**h-Maschine** ist die Arbeit, die eine Maschine in einer Stunde leistet, also ist die gesamte Arbeit $24$h-Maschinenstunden wert.

Angenommen, $m$ identische Maschinen arbeiten in gleicher Geschwindigkeit zusammen und können unter ihnen geteilt werden. In $t$ Stunden machen die $m$ Maschinen $m\cdot t$ Maschinenstunden. Der Job ist endlich, wenn $m\cdot t=24$, also $t=\dfrac{24}{m}$. Die Anzahl der Maschinen und die Dauer sind umgekehrt proportional.

Mit $3$ Maschinen dauert es $\dfrac{24}3=8$ Stunden, mit $6$ Maschinen $\dfrac{24}6=4$. Die Produkte $3\cdot8$ und $6\cdot4$ entsprechen jeweils $24$. Die Figur markiert die Punkte für $2$, $3$, und $6$ Maschinen.

::grafico{f="24/x" xmin=0.9 xmax=8.4 ymin=-0.6 ymax=16.2 nomi="m,t" legenda="t=\dfrac{24}{m}" punti="2,12,pieno;3,8,pieno;6,4,pieno" segmenti="3,0,3,8;6,0,6,4" titolo="Die markierten Punkte zeigen die ganzen Zahlen $m=2,3,6$ und die zugehörigen Zeitspannen in Stunden"}

Maschinenstunden geben auch die Arbeit, die bleibt, wenn die Anzahl der Maschinen während des Jobs ändert. Wenn drei Maschinen zwei Stunden gearbeitet haben, haben sie $3\cdot2=6$ Maschinenstunden gemacht. Es sind $24-6=18$ Maschinenstunden übrig. Mit sechs Maschinen dauert es weitere $\dfrac{18}6=3$ Stunden.
:::

:::osservazione
Es wird angenommen, dass die Arbeit auch eine Stunde Vorbereitung erfordert, die für jede Anzahl von Maschinen gleich ist. Die Gesamtdauer beträgt dann $t=1+\dfrac{24}{m}$. Mit zwei Maschinen ist die Gesamtzahl $1+12=13$ Stunden und mit vier $1+6=7$ Stunden. Produkte $2\cdot13=26$ und $4\cdot7=28$ Die Gesamtdauer ist also nicht umgekehrt proportional zur Anzahl der Maschinen. Die Dauer der Bearbeitung allein, $\dfrac{24}m$, bleibt umgekehrt proportional zu $m$.
:::

## Prozentsatz, Prozentwert und Grundwert

:::definizione{#percentuali titolo="Der Grundwert, auf den sich der Prozentsatz bezieht"}
Ein **%** ist ein Bruch mit $100$ Nenner. Das Symbol $\%$ wird "Prozent" gelesen, also $20\%=\dfrac{20}{100}=\dfrac15$.

Die $p\%$ einer Menge $Q$ ist $Q\cdot\dfrac p{100}$, zum Beispiel $20\%$ von $80$ ist $16$.

In der anderen Richtung, wenn der Teil $P$ und die Summe $Q$ bekannt sind, mit $Q$ positiven, ist der Prozentsatz $p=100\cdot\dfrac PQ$. Das Verhältnis $\dfrac PQ$ des Teils zur Gesamtsumme wird auch die relative Häufigkeit genannt. In einer Gruppe von $80$ Studenten fehlen $16$. Da $\dfrac{16}{80}=\dfrac15$ und $100\cdot\dfrac15=20$ sind die abwesenden Schüler $20\%$ der Gruppe. Die Schüler stellen der Punkt $80-16=64$, das heißt $80\%$, weil $\dfrac{64}{80}=\dfrac45$.

Die beiden Prozentsätze haben den gleichen Gesamt-$Q=80$ wie Nenner und ihre Summe beträgt $100\%$. Jeder ist der komplementäre Prozentsatz des anderen, das heißt der, der benötigt wird, um $100\%$ zu erreichen. In der Abbildung ist der Abschnitt für die anwesenden Studenten viermal so lang wie der für die abwesenden Studenten, ebenso wie $80\%$ viermal $20\%$.

::struttura{riferimento=0 poligoni="0,0 8,0 8,0.9 0,0.9;8,0 10,0 10,0.9 8,0.9" linee="8,0 8,0.9" etichette="4,1.25,64 presenti;9,1.25,16 assenti;4,0.4,80%;9,0.4,20%" titolo="Die 80 Einheiten teilen sich in zwei Gruppen. Die Streckenlängen sind proportional zu den jeweiligen Prozentanteilen"}

Für den Prozentsatz von zwei Gruppen zusammen, ohne Personen gemeinsam, die Teile zusammen und die Summen zusammen addiert werden. In der ersten Gruppe nehmen $6$ von $20$ Personen teil, das heißt $30\%$. In der zweiten nehmen $18$ von $30$ Personen teil, das heißt $60\%$. Insgesamt nehmen $6+18=24$ Personen von $20+30=50$ teil, so dass der Gesamtanteil

$$
100\cdot\frac{6+18}{20+30}=100\cdot\frac{24}{50}=48.
$$

Das arithmetische Mittel von zwei Zahlen ist ihre Summe, geteilt durch zwei. Das arithmetische Mittel von $30\%$ und $60\%$ ist $45\%$ und unterscheidet sich von $48\%$, weil es gleich Gewicht gibt zwei Gruppen mit unterschiedlichen Zahlen von Menschen.

Die Prozentsätze der einzelnen Gruppen dienen als Check. Mindestens $30\%$ der Personen in jeder Gruppe nehmen teil, so dass mindestens $30\%$ an den beiden Gruppen teilnehmen, die zusammen sind. Ebenso nehmen höchstens $60\%$ an jeder Gruppe teil, so dass der Gesamtprozentsatz zwischen $30\%$ und $60\%$ liegt. Der Wert $48\%$ liegt näher an $60\%$, da die Gruppe mit $60\%$ die größere ist.
:::

:::esempio{titolo="Prozentpunkte und relative Änderung"}
Ein Teil der Gesamtquote, ausgedrückt in Prozent, steigt von $40\%$ auf $50\%$. Die Differenz zwischen den beiden Prozentsätzen beträgt $50-40=10$ und wird in **Prozentpunkte** gemessen.

Die **relative Änderung** ist die Differenz, die durch den Ausgangswert geteilt wird. In Prozent wird sie mit $100$ multipliziert.

$$
100\cdot\frac{50-40}{40}=100\cdot\frac{10}{40}=100\cdot\frac14=25.
$$

Der Anteil hat sich somit um $25\%$ seines ursprünglichen Wertes erhöht. Als Scheck, $40\cdot1{,}25=50$.
:::

## Aufeinanderfolgende Änderungen und Rückrechnung des Anfangswerts

::::teorema{#variazioni-successive titolo="Produkt der Änderungsfaktoren"}
Ein Preis von $200$ Euro steigt um $10\%$. $10\%$ von $200$ ist $20$, so dass der neue Preis $200+20=220$ Euro ist. Das gleiche Ergebnis ergibt sich durch eine einzige Multiplikation, $200\cdot1{,}1=220$. Die Zahl $1{,}1$ ist der **Variationsfaktor**, d. h. die Zahl, für die der Ausgangswert multipliziert wird, um den Endwert zu haben.

Für eine positive Menge $Q$ gelten folgende Formeln.

- Eine Erhöhung von $p\%$ ergibt $Q\left(1+\dfrac p{100}\right)$.
- Eine Reduzierung um $p\%$, mit $0\le p\le100$, gibt $Q\left(1-\dfrac p{100}\right)$.

In zwei aufeinanderfolgenden Änderungen wird die zweite auf den bereits durch die erste geänderten Wert berechnet. Jeder Faktor multipliziert den Wert, der bis zu diesem Punkt erreicht wurde, so dass der Gesamtfaktor das Produkt der beiden Faktoren ist.

:::dimostrazione
Die Erhöhung fügt zu $Q$ seinen $p\%$, das heißt, die Menge $Q\cdot\dfrac p{100}$ hinzu. Der neue Wert ist $Q+Q\cdot\dfrac p{100}$. Der Faktor $Q$ erscheint in beiden Termen und wird mit $Q\left(1+\dfrac p{100}\right)$ ausgerechnet.

In einer Abnahme wird der gleiche Betrag abgezogen. Der neue Wert ist $Q-Q\cdot\dfrac p{100}=Q\left(1-\dfrac p{100}\right)$.

Für zwei aufeinanderfolgende Änderungen, lassen $a$ und $b$ die beiden Faktoren sein. Nach der ersten Änderung ist der Wert $Qa$. Die zweite Änderung vervielfacht diesen Wert um $b$ und ergibt $(Qa)b=Q(ab)$.
:::
::::

:::esempio{titolo="Erhöhung und Senkung um denselben Prozentsatz"}
Beginn von $100$. Die Erhöhung um $10\%$ gibt $100\cdot1{,}1=110$. Die nachfolgende Abnahme von $10\%$ wird auf $110$ berechnet und beträgt $11$, so dass das Ergebnis $110-11=99$ ist.

Die Verringerung von $10\%$ führt zuerst zu $90$. Die Erhöhung von $10\%$ wird auf $90$ berechnet und beträgt $9$, so dass das Ergebnis wieder $99$ ist. Der Endwert ist der gleiche, da der Gesamtfaktor in beiden Fällen $1{,}1\cdot0{,}9=0{,}99$ beträgt.

In der Abbildung beginnen die beiden Wege von $100$, gehen durch die Zwischenwerte $110$ und $90$ und beide kommen bei $99$ an.

::grafico{xmin=-0.45 xmax=2.65 ymin=85 ymax=115 nomi="passo,Wert" linee="0,100 1,110 2,99;0,100 1,90 2,99" punti="0,100,pieno;1,110,pieno;1,90,pieno;2,99,pieno" etichette="1.02,112.5,110;1.02,87.6,90;2.28,97.6,99" titolo="Vom Ausgangswert 100 führen die Änderungen um je 10 % über zwei verschiedene Zwischenwerte zum Ergebnis 99"}

Um den ursprünglichen Wert zurückzugewinnen, wird der Endwert durch den Änderungsfaktor geteilt. Ein Rabatt ist eine Preisreduktion. Wenn ein Rabatt von $20\%$ bringt den Preis auf $64$ Euro, der Faktor ist $1-\dfrac{20}{100}=\dfrac{80}{100}=\dfrac45$. Die Division durch $\dfrac45$ ist gleich wie die Multiplikation mit dem reziproken $\dfrac54$, so dass der ursprüngliche Preis ist

$$
64\cdot\frac54=80\ \text{Euro}.
$$

Von $64$ auf $80$ Euro zurückzugehen bedeutet, $16$ Euro hinzuzufügen. Im Vergleich zu dem neuen Preis von $64$ Euro, ist das Wachstum $\dfrac{16}{64}=\dfrac14$, das heißt $25\%$. Der Rabatt von $20\%$ wird daher durch eine Erhöhung um $25\%$ aufgehoben, da die beiden Prozentsätze auf unterschiedliche Preise berechnet werden.
:::

:::attenzione
Eine Verringerung um $100\%$ hat $1-\dfrac{100}{100}=0$. Jeder Anfangswert wird Null, zum Beispiel $50$ und $80$. Der Ausgangswert kann daher nicht allein aus dem Endwert gewonnen werden.
:::

## Maßstäbe, Umrechnungen und Flächenmaße

:::definizione{#scale titolo="Verhältnis zwischen Zeichnungsmaß und tatsächlichem Maß"}
Die **Skala** einer Karte oder einer Zeichnung ist das Verhältnis einer Länge auf der Zeichnung zur entsprechenden reellen Länge, gemessen in derselben Einheit. In einer Skala von $1:k$, mit $k>0$, entspricht eine Einheit auf der Zeichnung in Wirklichkeit $k$ Einheiten derselben Art.

Im Maßstab $1:50000$ entspricht ein Zentimeter auf der Karte in Wirklichkeit $50000\,\mathrm{cm}$. Ein Meter enthält $100$ cm und ein Kilometer $1000$ Meter, also

$$
50000\,\mathrm{cm}=\frac{50000}{100}\,\mathrm m=500\,\mathrm m=0{,}5\,\mathrm{km}.
$$

Sechs Zentimeter auf dem Papier entsprechen also $6\cdot0{,}5\,\mathrm{km}=3\,\mathrm{km}$.

In der anderen Richtung, um zu finden, wie lange eine reelle Entfernung von $2\,\mathrm{km}$ auf der Karte ist, wird es zuerst in Zentimetern geschrieben. Es gilt $2\,\mathrm{km}=2000\,\mathrm m=200000\,\mathrm{cm}$. Die Teilung durch $50000$ ergibt $\dfrac{200000}{50000}=4$, das heißt $4\,\mathrm{cm}$ auf der Karte.

$c$ ist in der Abbildung die Länge auf der Karte in Zentimetern und $d$ die reelle Entfernung in Kilometern. Die beiden Größen sind direkt proportional, mit $d=0{,}5\,c$. Die beiden markierten Punkte sind die bereits berechneten.

::grafico{f="0.5*x" xmin=-0.35 xmax=7.2 ymin=-0.35 ymax=4.1 nomi="c,d" legenda="d=0{,}5c" punti="4,2,pieno;6,3,pieno" segmenti="4,0,4,2;0,2,4,2;6,0,6,3;0,3,6,3" titolo="Im Maßstab $1:50000$ entspricht jeder Zentimeter $c$ auf der Karte einem halben Kilometer $d$ in der Wirklichkeit"}
:::

:::esempio{titolo="Vom Längenfaktor zum Flächenfaktor"}
Auf einem Plan im Maßstab $1:200$ misst ein Rechteck $3\,\mathrm{cm}$ bis $5\,\mathrm{cm}$. Jede reelle Länge ist $200$ mal die auf der Zeichnung, so dass die reellen Seiten sind

$$
3\,\mathrm{cm}\cdot200=600\,\mathrm{cm}=6\,\mathrm m,\qquad
5\,\mathrm{cm}\cdot200=1000\,\mathrm{cm}=10\,\mathrm m.
$$

Der Bereich eines Rechtecks ist das Produkt seiner beiden Seiten. Die reelle Fläche beträgt $6\,\mathrm m\cdot10\,\mathrm m=60\,\mathrm{m}^2$ (Quadratmeter).

Das gleiche Ergebnis ergibt sich aus dem Bereich auf der Zeichnung, das $3\,\mathrm{cm}\cdot5\,\mathrm{cm}=15\,\mathrm{cm}^2$ (Quadratzentimeter) beträgt. Beide Seiten werden mit $200$ multipliziert, so dass die Fläche mit $200\cdot200=200^2=40000$ multipliziert wird.

$$
15\,\mathrm{cm}^2\cdot200^2=15\,\mathrm{cm}^2\cdot40000=600000\,\mathrm{cm}^2.
$$

Ein Quadratmeter ist ein Quadrat mit der Seite von $100\,\mathrm{cm}$, also enthält es $100\cdot100=10000$ Quadratzentimeter. Die Division ergibt $\dfrac{600000}{10000}=60$, das heißt $60\,\mathrm{m}^2$ wieder.
:::
