---
titolo: "Potenzen, Wurzeln und wissenschaftliche Schreibweise"
sommario: "Mit ganzzahligen und gebrochenen Exponenten rechnen, Messwerte in wissenschaftlicher Schreibweise angeben und Größenordnung und Genauigkeit der Ergebnisse prüfen."
---

## Potenzen mit ganzzahligen Exponenten

:::definizione{#potenze titolo="Basis, Exponent und Vorzeichen"}
Eine **Potenz** mit positivem ganzzahligem Exponenten ist die Kurzschreibweise für ein Produkt gleicher Faktoren. Im Ausdruck $a^n$ ist die reelle Zahl $a$ die Basis. Die positive ganze Zahl $n$ gibt an, wie oft $a$ als Faktor vorkommt. Zum Beispiel gilt $4^3=4\cdot4\cdot4=64$. So erkennt man die Faktoren schon vor dem Ausrechnen. Kommt eine Geschwindigkeit $v$ in einer Formel zweimal als Faktor vor, schreibt man das Produkt $v\cdot v$ als $v^2$.

Wenn die Basis negativ ist, zeigen Klammern, dass das Vorzeichen für jeden Faktor gilt. In $(-3)^2=(-3)(-3)=9$ sind beide Faktoren negativ. In $(-3)^3=(-3)(-3)(-3)=-27$ bleibt ein negativer Faktor, nachdem zwei paarweise gekoppelt wurden. Eine negative Basis gibt also eine positive Kraft, wenn der Exponent gleichmäßig ist, und eine negative Kraft, wenn sie seltsam ist. Die Schaubilder $y=x^2$ und $y=x^3$ verdeutlichen diese Zeichen. Bei $x=-2$ hat der erste Graph eine vertikale Koordinaten von $4$ und der zweite eine vertikale Koordinaten von $-8$.

::grafico{f="x^2;x^3" xmin=-2.5 xmax=2.5 ymin=-10 ymax=10 punti="-2,4;-2,-8;2,4;2,8" titolo="Das Quadrat behält beim Übergang von $2$ zu $-2$ denselben Wert. Die dritte Potenz wechselt das Vorzeichen."}

:::

:::attenzione
In $-3^2$ gilt der Exponent für $3$. Dann wird $-(3^2)=-9$ erreicht. In $(-3)^2$ ist die Basis $-3$ und das Ergebnis ist $9$. Die Klammern bewahren diese Unterscheidung auch dann auf, wenn die Basis aus einer Messung oder Zwischenberechnung stammt.
:::

:::definizione{#esponente-negativo titolo="Exponent null und Kehrwert"}
Für eine Basis $a\ne0$, definieren Sie $a^0=1$. Wenn $n$ eine positive Ganzzahl ist, definieren Sie $a^{-n}=\dfrac{1}{a^n}$. Die gegenseitige ist die Zahl, die eine gibt, wenn sie mit $a^n$ multipliziert wird. Also $5^{-2}=\dfrac{1}{25}$ und $(-5)^{-2}=\dfrac{1}{25}$. Wenn die Basis Null ist, ist jede Energie mit einem positiven Integer Exponenten gleich Null. Die Definition mit einem Gegenwert erfordert eine nicht Null-Basis, da der Nenner nicht Null sein muss. Die Konvention für einen Null-Exponenten gilt auch hier für nicht Null-Basis.

Die Kräfte einer festgelegten Basis bilden eine Folge, in der jeder Schritt in Richtung auf den nächsten Exponent den Wert mit der Basis multipliziert. Für Basis zwei sind die Werte für die Exponenten $-2$, $-1$, $0$, $1$, $2$ bzw. $\dfrac{1}{4}$, $\dfrac{1}{2}$, $1$, $2$, $4$. Zurück von $2^0=1$, der Wert teilt sich durch zwei bis zu jedem Schritt. Diese Lektüre erklärt, warum eine Potenz von zehn mit negativem Exponenten einen positiven Bruch zwischen Null und einem darstellt.

::grafico{f="2^x" xmin=-2.75 xmax=2.65 ymin=-0.5 ymax=6 punti="-2,0.25;-1,0.5;0,1;1,2;2,4" nomi="n,2ⁿ" legenda="y=2^n" titolo="Die ganzzahligen Potenzen von zwei entsprechen den Kurvenpunkten mit ganzzahliger Abszisse."}

:::

:::esempio{titolo="Werte und Bedeutung eines negativen Messwerts"}
Ein Objekt hat eine Verschiebung $\Delta x=-2\,\mathrm{m}$ entlang einer orientierten Achse, wobei $\Delta x$ die Endposition minus Ausgangsposition bedeutet. Das negative Vorzeichen gibt die Richtung an. Wenn eine Formel für das Quadrat der Verschiebung, Quadrat sowohl den numerischen Wert und die Einheit.
$$
\begin{aligned}
(\Delta x)^2 &=(-2\,\mathrm{m})^2\\[6pt]
&=(-2)^2\cdot\mathrm{m^2}\\[6pt]
&=4\,\mathrm{m^2}.
\end{aligned}
$$
Die quadratische Einheit sagt uns, welche Art von Menge das Ergebnis darstellt. Die Verschiebung ist eine Länge mit Vorzeichen. Sein Quadrat ist eine nichtnegative Menge, ausgedrückt in Quadratmetern. In der umgekehrten Berechnung gibt die Quadratwurzel den Betrag der Verschiebung an, so dass das Originalzeichen benötigt wird, um seine Richtung zurückzugewinnen.
:::

## Produkte, Quotienten und Potenzen von Potenzen

::::teorema{#proprieta titolo="Potenzgesetze für gleiche Basen"}
Für jede reale Basis $a\ne0$ und ganze Zahlen $m$ und $n$,
$$
\begin{aligned}
a^m a^n &= a^{m+n},\\[6pt]
\frac{a^m}{a^n} &= a^{m-n},\\[6pt]
(a^m)^n &= a^{mn}.
\end{aligned}
$$
Multiplikation kombiniert Faktoren, Division löscht Faktoren ab und die Erhöhung einer Potenz zu einer Potenz wiederholt Gruppen von Faktoren. Diese drei Operationen lassen uns getrennt mit den Exponenten und den Koeffizienten arbeiten.

:::dimostrazione
Für positive Vertreter enthält das Produkt $a^m a^n$ $m$ Kopien von $a$, gefolgt von $n$ Kopien, und enthält $m+n$ Kopien von $a$. Die gleiche Idee gilt für $(a^m)^n$, die $n$ Gruppen von $m$ Faktoren enthält, dann $mn$ Faktoren. Um zu teilen $a^m$ für $a^n$ multipliziert mit $a^{-n}$. Die Definition des negativen Exponents erlaubt es, ein Paar $a\cdot a^{-1}$ pro Paar zu löschen, da jedes Paar eins wert ist. Die verbleibenden Faktoren zählen somit $m-n$, wenn die Faktoren $a$ überwiegen, und das Ergebnis ist das Ergebnis der entsprechenden Potenz, wenn die Faktoren $a^{-1}$ vorherrschen. Die gleiche Zählung mit den gegenseitigen Ausdehnung der Produktregel auf die negativen Vertreter. Bei der Potenz einer Potenz nimmt ein negativer externer Exponent das gegenseitige des bereits berechneten Produkts und kehrt dann das Vorzeichen seines Exponents um. Wenn ein Exponent Null ist, gilt $a^0=1$.
:::

::::

:::esempio{titolo="Quotient von Potenzen mit negativen Exponenten"}
Betrachten Sie den Quotient mit Zähler $10^{-4}$ und Nenner $10^{-7}$. Beide Exponenten sind negativ, aber der Nenner ist kleiner als der Zähler. Der Quotient muss daher größer sein als eins.
$$
\begin{aligned}
\frac{10^{-4}}{10^{-7}}
&=10^{-4-(-7)}\\[6pt]
&=10^3.
\end{aligned}
$$
Das Ergebnis stimmt mit dem ersten Vergleich überein. Die Klammern im Exponenten zeigen, welche Zahl subtrahiert wird.
:::

:::osservazione{#basi-diverse titolo="Potenzen von Produkten und Quotienten"}
Für $a,b\ne0$ und eine ganze Zahl $n$, haben wir $(ab)^n=a^nb^n$ und $\left(\dfrac{a}{b}\right)^n=\dfrac{a^n}{b^n}$. Für einen positiven Exponenten, einfach die Faktoren neu zu ordnen. Für einen negativen Exponenten nehmen Sie die gegenseitige der entsprechenden positiven Kraft. Zum Beispiel,
$$
\begin{aligned}
(2\cdot5)^3 &= 2^3\cdot5^3\\[6pt]
&=8\cdot125\\[6pt]
&=1000.
\end{aligned}
$$
Ein gemeinsamer Exponent erlaubt die Kombination von Potenzen mit unterschiedlichen Basen. Zum Beispiel, $3^4\cdot2^4=(3\cdot2)^4=6^4$. Wenn die Exponenten unterscheiden, kann die Faktorisierung der Basen eine gemeinsame Basis geben. In $4^3\cdot2^{-4}$, seit $4=2^2$, entspricht das Produkt $2^6\cdot2^{-4}=2^2$. Das Ergebnis kann auch durch die Division $64$ durch $16$ überprüft werden.
:::

:::esempio{titolo="Potenzen desselben Längenmaßes"}
Ein Würfel der Seite $\ell=2\cdot10^{-3}\,\mathrm{m}$ hat Volumen $V=\ell^3$. Der numerische Koeffizient, die Potenz von zehn und die Einheit erscheinen alle in jedem der drei gleichen Faktoren. Daher
$$
\begin{aligned}
V &=\bigl(2\cdot10^{-3}\,\mathrm{m}\bigr)^3\\[6pt]
&=2^3\cdot\bigl(10^{-3}\bigr)^3\,\mathrm{m^3}\\[6pt]
&=8\cdot10^{-9}\,\mathrm{m^3}.
\end{aligned}
$$
Der Exponent von zehn wird mit drei multipliziert, weil die gleiche Potenz in allen drei Faktoren erscheint. Wenn die Kante zehnmal so lang wäre, wäre das Volumen tausendmal so groß, da der Faktor zehn in jeder der drei Kantenlängen erscheinen würde, die multipliziert werden. Diese Überprüfung des Verhältnisses der Volumen bestätigt die Änderung von drei im Exponenten.
:::

:::attenzione
Die Hinzufügen von Kräften mit der gleichen Basis erfordert einen anderen Schritt als die Multiplikation. Zum Beispiel $10^2+10^3=100+1000=1100$, wohingegen $10^5=100000$. Man kann eine gemeinsame Potenz ausklammern. In diesem Fall $10^2+10^3=10^2(1+10)$, so dass die Berechnung kombiniert zwei Koeffizienten auf der gleichen Skala. Mit einer anderen Basis, wie in $2^3+2^4$, beträgt die Summe $2^3(1+2)=24$.
:::

## Wissenschaftliche Schreibweise und Normierung

:::definizione{#scientifica titolo="Koeffizient und Zehnerexponent"}
Jede positive reelle Zahl kann in **wissenschaftliche Notation** in Form $a\cdot10^n$ geschrieben werden, wobei $n$ eine ganze Zahl und $1\le a<10$ ist. Die Zahl $a$ ist der Koeffizient und $n$ der Exponent von zehn. Für eine negative Zahl normalisieren Sie den Betrag und legen ein Minuszeichen vor das Produkt. Zero ist geschrieben $0$.

Normalisierung bedeutet die Auswahl des einzigartigen Paars von aufeinander folgenden Befugnissen von zehn für die
$$
10^n\le x<10^{n+1}.
$$
Tatsächlich ergibt die Division aller drei Teile der Ungleichung durch die positive Zahl $10^n$ $1\le\dfrac{x}{10^n}<10$. Der Quotient ist daher der erforderliche Koeffizient. $4600$ ist beispielsweise mindestens $1000$ und weniger als $10000$. Man erhält dann $n=3$ und, geteilt durch $4600$ durch $1000$, ergibt $a=4{,}6$. Dieses gleiche Intervall umfasst $1000$ und hält kurz $10000$ an, das zum nächsten Intervall gehört.

::grafico{xmin=-0.5 xmax=11.4 ymin=-1.7 ymax=3 punti="1,1.2,pieno;10,1.2,vuoto" linee="1,1.2 10,1.2" segmenti="1,0,1,1.2;10,0,10,1.2" etichette="1,2.05,10³;10,2.05,10⁴;5.5,1.9,n = 3" titolo="Eine Einheit auf der waagerechten Achse entspricht $1000$. Das Skalenintervall $n=3$ enthält $10^3$ und endet vor $10^4$."}

:::

:::esempio{titolo="Zahlen kleiner als eins und Vorzeichen des Messwerts"}
Betrachten Sie $x=0{,}00038$. Da $10^{-4}=0{,}0001$ und $10^{-3}=0{,}001$, es ist $10^{-4}\le x<10^{-3}$. Der Koeffizient ist daher
$$
\begin{aligned}
a &= \frac{0{,}00038}{0{,}0001}\\[6pt]
&=3{,}8.
\end{aligned}
$$
Daher gilt $0{,}00038=3{,}8\cdot10^{-4}$. Zur Überprüfung des Ergebnisses multiplizieren Sie den Koeffizienten mit dem Gegenwert $10^4$, d. h. teilen Sie ihn mit $10000$.

Eine Positionsänderung von $-0{,}00038\,\mathrm{m}$ wird $-3{,}8\cdot10^{-4}\,\mathrm{m}$ geschrieben. Das Minuszeichen gibt die Richtung der Änderung im Verhältnis zur gewählten Achse an. Der Exponent $-4$ gibt die Zehnerpotenz seines Betrags an. Eine einzelne Messung kann daher beide Zeichen enthalten, die jeweils eine eigene Rolle haben.
:::

:::osservazione{#confronto-scientifico titolo="Werte auf derselben Skala vergleichen"}
Um zwei positive Zahlen in normalisierter Form zu vergleichen, vergleichen Sie zunächst ihre Exponenten. Wenn die Exponenten gleich sind, vergleichen Sie die Koeffizienten. Zum Beispiel ist $9{,}8\cdot10^{-6}$ weniger als $1{,}2\cdot10^{-5}$, weil der erste Wert zu dem Bereich gehört, der bei $10^{-5}$ endet und der zweite zu dem, der bei $10^{-5}$ beginnt. Die beiden Werte in Einheiten von $10^{-6}$ werden $9{,}8$ bzw. $12$ ausgedrückt, was den Vergleich bestätigt.
:::

:::esempio{titolo="Skalen in einer Tabelle erkennen"}
Eine Tabelle zeigt zwei Mengen von $0{,}0000024\,\mathrm{mol}$ bzw. $0{,}000017\,\mathrm{mol}$. Für die erste, multiplizieren Sie den Wert mit $10^6$ gibt $2{,}4$, so ist das normale Schreiben $2{,}4\cdot10^{-6}\,\mathrm{mol}$. Für die zweite reicht der Faktor $10^5$, dann ergibt er $1{,}7\cdot10^{-5}\,\mathrm{mol}$. Wir können auch den Faktor finden, durch den die Beträge sich unterscheiden. Die Koeffizienten von $10^{-6}$ sind $2{,}4$ und $17$, so dass das Verhältnis zwischen der zweiten und der ersten Menge zwischen sieben und acht liegt. Ein Exponent größer um einen zeigt eine Verschiebung auf das nächste Power-of-Ten-Intervall an. Die Koeffizienten sind auch erforderlich, um festzustellen, ob der zweite Betrag zehnmal so hoch ist wie der erste.
:::

## Rechnen mit Koeffizienten und Exponenten

:::osservazione{#operazioni titolo="Produkte und Quotienten in wissenschaftlicher Schreibweise"}
Um zwei Zahlen in wissenschaftlicher Notation zu multiplizieren, multiplizieren Sie die Koeffizienten und fügen Sie die Exponenten hinzu. Um die Koeffizienten zu teilen, teilen Sie die Koeffizienten und subtrahieren Sie den Exponenten des Nenners von dem des Zählers. Überprüfen Sie den resultierenden Koeffizienten und normalisieren Sie bei Bedarf. Für eine zusammengesetzte Messung kombinieren Sie auch die Einheiten.

Zum Beispiel enthält eine homogene Lösung $4{,}0\cdot10^{-2}\,\mathrm{g/L}$ Lösung. In $6{,}0\cdot10^{-3}\,\mathrm{L}$ Lösung gilt die Lösungsmasse
$$
\begin{aligned}
m &= (4{,}0\cdot10^{-2}\,\mathrm{g/L})
      (6{,}0\cdot10^{-3}\,\mathrm{L})\\[6pt]
  &= 24\cdot10^{-5}\,\mathrm{g}\\[6pt]
  &= 2{,}4\cdot10^{-4}\,\mathrm{g}.
\end{aligned}
$$
Die Liter stornieren, so dass eine Einheit Masse. Da der mittlere Koeffizient $24$ $2{,}4\cdot10$ beträgt, steigt der Exponent von $-5$ auf $-4$.
:::

::::teorema{#esponente-del-prodotto titolo="Exponent eines normierten Produkts und Quotienten"}
$x=a\cdot10^m$ und $y=b\cdot10^n$ seien zwei positive Zahlen in wissenschaftlicher Notation, mit $1\le a<10$ und $1\le b<10$. Die folgenden Ausdrücke halten dann, und in jedem ist der Koeffizient mindestens $1$ und weniger als $10$.

- Wenn $ab<10$, dann $xy=ab\cdot10^{m+n}$.
- Wenn $ab\ge10$, dann $xy=\dfrac{ab}{10}\cdot10^{m+n+1}$.
- Wenn $a\ge b$, dann $\dfrac{x}{y}=\dfrac{a}{b}\cdot10^{m-n}$.
- Wenn $a<b$, dann $\dfrac{x}{y}=\dfrac{10a}{b}\cdot10^{m-n-1}$.

Nach Multiplikation oder Teilung ändert die Normalisierung also den Exponenten höchstens um einen. Zum Beispiel hat $(3\cdot10^4)(4\cdot10^{-2})$ $ab=12\ge10$, so dass der Ergebnisexponent $4-2+1=3$ und das Produkt $1{,}2\cdot10^3$ wert ist.

:::dimostrazione
Die Idee ist, das Produkt und den Quotient der Koeffizienten mit den Ungleichungen, die sie definieren, zu schätzen. Da $1\le a<10$ und $1\le b<10$, multipliziert Mitglieder zu Mitgliedern Ungleichungen zwischen positiven Zahlen erhalten $1\le ab<100$. Wenn $ab<10$, der Koeffizient $ab$ bereits normalisiert ist. Wenn $10\le ab<100$ geteilt durch $10$, ergibt sich $1\le\dfrac{ab}{10}<10$, und der Faktor $10$ wird zum Exponent, der $m+n+1$ wird, abgezogen.

Für den Quotient, da $a\ge1$ und $b<10$ $\dfrac{a}{b}>\dfrac{1}{10}$ sind und $a<10$ und $b\ge1$ $\dfrac{a}{b}<10$. Wenn $a\ge b$, dann $\dfrac{a}{b}\ge1$ und der Koeffizient ist normal. Wenn $a<b$, dann $\dfrac{1}{10}<\dfrac{a}{b}<1$, dann $1<\dfrac{10a}{b}<10$, und der Faktor $10$, der dem Koeffizienten hinzugefügt wird, wird mit dem Exponent $m-n-1$ ausgeglichen.
:::

::::

:::esempio{titolo="Normierung bei einem Koeffizienten kleiner als eins"}
Betrachten wir den Quotient von $2\cdot10^{-6}$ und $8\cdot10^{-4}$.
$$
\begin{aligned}
\frac{2\cdot10^{-6}}{8\cdot10^{-4}}
&=\frac{2}{8}\cdot10^{-6-(-4)}\\[6pt]
&=0{,}25\cdot10^{-2}\\[6pt]
&=2{,}5\cdot10^{-3}.
\end{aligned}
$$
Der Koeffizient $0{,}25$ wird $2{,}5$ Und das durch zehn. Um den Wert des Produkts zu erhalten, teilen Sie die Potenz von zehn durch zehn.
:::

:::osservazione{#somma-scala-comune titolo="Summen und Differenzen mit gemeinsamem Exponenten"}
In einer Summe oder Differenz dient die Potenz von zehn als Zähleinheit. Expressieren Sie die Terme mit der gleichen Potenz, dann addieren oder subtrahieren Sie ihre Koeffizienten. Die Auswahl der kleineren der Exponenten oft verhindert, dass zusätzliche Dezimalstellen in Berechnungen von Hand.

Zum Beispiel, $2\cdot10^{-3}=20\cdot10^{-4}$. Wenn dieser zu $7\cdot10^{-4}$ hinzugefügt wird, trägt der erste Term $20$ Einheiten auf der Skala $10^{-4}$ und der zweite trägt $7$ bei.
$$
\begin{aligned}
2\cdot10^{-3}+7\cdot10^{-4}
&=(20+7)\cdot10^{-4}\\[6pt]
&=27\cdot10^{-4}\\[6pt]
&=2{,}7\cdot10^{-3}.
\end{aligned}
$$

::grafico{xmin=-2 xmax=30 ymin=-1.2 ymax=5 punti="0,2;20,2;27,2" vettori="0,2,20,2;20,2,27,2" segmenti="20,0,20,2;27,0,27,2" etichette="10,3,20 Einheiten;23.5,3,7 Einheiten;20.15,0.55,20;27.15,0.55,27" titolo="Die Summanden messen 20 und 7 Einheiten derselben Skala $10^{-4}$."}

In einem Unterschied kann die führende Ziffer absagen, so dass der Exponent nach Subtraktion der Koeffizienten neu berechnet wird. Zum Beispiel, $3{,}14\cdot10^5-3{,}11\cdot10^5=0{,}03\cdot10^5=3\cdot10^3$. Der Exponent des Ergebnisses ist zwei weniger als die der ursprünglichen Terme, die mit Exponenten fünf geschrieben wurden. Mit einem gemeinsamen Exponenten zeigt, welche Ziffern absagen.
:::

:::esempio{titolo="Differenz zweier Massenmesswerte"}
Zwei Messwerte haben exakte Werte von $m_1=7{,}10\cdot10^{-3}\,\mathrm{g}$ und $m_2=6{,}85\cdot10^{-3}\,\mathrm{g}$. Finde, wie viel kleiner die zweite Messwert ist als die erste. Die Exponenten sind bereits gleich, so subtrahieren Sie die Koeffizienten direkt.
$$
\begin{aligned}
m_1-m_2
&=(7{,}10-6{,}85)\cdot10^{-3}\,\mathrm{g}\\[6pt]
&=0{,}25\cdot10^{-3}\,\mathrm{g}\\[6pt]
&=2{,}5\cdot10^{-4}\,\mathrm{g}.
\end{aligned}
$$
Der Unterschied ist positiv, weil die erste Messwert größer ist. Um zu überprüfen, fügen Sie den Unterschied zu $m_2$ hinzu. In Einheiten von $10^{-3}\,\mathrm{g}$ wird $6{,}85+0{,}25=7{,}10$, das ist der Koeffizient der ersten Messwert.
:::

## Wurzeln und gebrochene Exponenten

:::definizione{#radici titolo="Quadratwurzel und Betrag"}
Für $x\ge0$ ist die **Quadratwurzel** $\sqrt{x}$ die nichtnegative reelle Zahl, deren Quadrat $x$ entspricht. Zum Beispiel, $\sqrt{49}=7$. Die Gleichung $y^2=49$ hat zwei Lösungen, $7$ und $-7$. Die Notation $\sqrt{49}$ bezeichnet die nichtnegative Lösung.

Für jeden echten $a$ haben wir $\sqrt{a^2}=|a|$. $|a|$ ist nicht negativ und sein Quadrat ist $a^2$. Zum Beispiel, $\sqrt{(-6)^2}=6$. Auf dem Graphen von $y=x^2$ haben die Punkte mit vertikaler Koordinaten $9$ horizontale Koordinaten $-3$ und $3$. Die Definition der Quadratwurzel wählt $3$ aus. Diese Wahl gilt für die Berechnung einer Länge aus einem Bereich oder einer Geschwindigkeit aus einer Energie.

::grafico{f="x^2;9" xmin=-3.9 xmax=3.9 ymin=0 ymax=10 punti="-3,9,pieno,A;3,9,pieno,B" segmenti="-3,0,-3,9;3,0,3,9" titolo="Beide Punkte haben die Ordinate $9$. Die Wurzel $\sqrt{9}$ ist die positive Abszisse, also $3$."}

:::

:::definizione{#radici-e-potenze-frazionarie titolo="Wurzeln mit geradem und ungeradem Wurzelexponenten"}
Für einen Integerindex $q\ge2$ ist die Wurzel $\sqrt[q]{x}$ eine Zahl, deren Potenz mit Exponenten $q$ $x$ entspricht. Für selbst $q$ benötigen wir $x\ge0$ und wählen die nichtnegative Wurzel. Für ungerade $q$ hat jede reelle Zahl eine einzigartige reelle Wurzel mit dem gleichen Vorzeichen wie der Radikand. Zum Beispiel $\sqrt[3]{-27}=-3$, seit $(-3)^3=-27$.

Für $x>0$, eine ganze Zahl $p$, und $q\ge2$ haben wir $x^{\frac{p}{q}}=\left(\sqrt[q]{x}\right)^p$. Wir können also zuerst die Wurzel nehmen und sie dann zu einer Potenz erheben. Zum Beispiel, $16^{\frac{3}{4}}=\left(\sqrt[4]{16}\right)^3=2^3=8$. Ist der Zähler negativ, so nehmen Sie die Gegenseite des Ergebnisses für die positive Kraft, also $16^{-\frac{3}{4}}=\dfrac{1}{8}$.

:::

::::teorema{#radice-prodotto titolo="Wurzel eines Produkts"}
$a\ge0$ und $b\ge0$ und $q\ge2$ seien eine ganze Zahl. Dann gilt
$$
\sqrt[q]{ab}=\sqrt[q]{a}\,\sqrt[q]{b}.
$$
Wenn der Index $q$ seltsam ist, gilt die Gleichheit für zwei reelle Zahlen $a$ und $b$. Diese Eigenschaft erlaubt es, den Koeffizienten von der Potenz von zehn zu trennen, wenn man eine Wurzel einer Zahl in wissenschaftlicher Notation nimmt. Zum Beispiel $\sqrt{4\cdot10^{-6}}=\sqrt{4}\,\sqrt{10^{-6}}=2\cdot10^{-3}$, weil $\left(10^{-3}\right)^2=10^{-6}$.

:::dimostrazione
Wir prüfen, ob die rechte Seite die beiden Eigenschaften hat, die die $q$. Wurzel von $ab$ definieren. Nach dem Potenzgesetz für Produkte,
$$
\left(\sqrt[q]{a}\,\sqrt[q]{b}\right)^q=\left(\sqrt[q]{a}\right)^q\left(\sqrt[q]{b}\right)^q=ab.
$$
Wenn $a\ge0$ und $b\ge0$, die beiden Wurzeln sind nicht negativ, so ist auch ihr Produkt nicht negativ. Die Zahl $\sqrt[q]{a}\,\sqrt[q]{b}$ ist also die nicht-negative Zahl, deren Potenz $q$-sechszig $ab$, d. h. $\sqrt[q]{ab}$, beträgt. Wenn $q$ ungerade ist, ist die reelle Wurzel von $ab$ einzigartig, dann fällt sie mit der einzigen Zahl zusammen, deren Potenz $q$-sechs $ab$ wert ist, und die vorherige Berechnung genügt ohne Bedingungen auf dem Vorzeichen.
:::

::::

:::attenzione
Die Wurzel einer Summe unterscheidet sich im Allgemeinen von der Summe der Wurzeln. Zum Beispiel $\sqrt{9+16}=\sqrt{25}=5$, wohingegen $\sqrt{9}+\sqrt{16}=3+4=7$. Aus diesem Grund addieren in $\sqrt{2{,}5\cdot10^{-7}+1{,}1\cdot10^{-7}}$ zuerst die beiden Terme der Wurzel und erst nach der Wurzel.
:::

:::esempio{titolo="Quadratwurzel bei ungeradem Zehnerexponenten"}
Betrachten Sie $\sqrt{3{,}6\cdot10^{-5}}$. Um die Quadratwurzel der Potenz von zehn zu nehmen, schreiben Sie den Radikand mit einem gleichmäßigen Exponenten um.
$$
\begin{aligned}
\sqrt{3{,}6\cdot10^{-5}}
&=\sqrt{36\cdot10^{-6}}\\[6pt]
&=\sqrt{36}\,\sqrt{10^{-6}}\\[6pt]
&=6\cdot10^{-3}.
\end{aligned}
$$
Der Übergang von $3{,}6$ zu $36$ wird durch die Abnahme des Exponenten einer Einheit ausgeglichen. Der Koeffizient $36$ hat eine ganze Quadratwurzel, und der Exponent $-6$ ist durch zwei teilbar. Sie können das Ergebnis durch Berechnung $\left(6\cdot10^{-3}\right)^2=36\cdot10^{-6}=3{,}6\cdot10^{-5}$ überprüfen.
:::

:::osservazione{#esponente-della-radice titolo="Zerlegung des Radikanden"}
Wenn $x=a\cdot10^n$ mit $a>0$ und $n$ ein Vielfaches des Index $q$ ist, dann $\sqrt[q]{x}=\sqrt[q]{a}\cdot10^{\frac{n}{q}}$. Potenziert man das Produkt mit dem Exponenten $q$, ergibt sich $a\cdot10^n$. Die gleiche Faktorisierung gilt für $a<0$, wenn der Index $q$ ungerade ist. Zum Beispiel erhalten wir $\sqrt[3]{-64\cdot10^{-9}}$, $\sqrt[3]{-64}=-4$, und die Division des Exponenten $-9$ durch den Index drei ergibt $-3$. Die Wurzel ist daher $-4\cdot10^{-3}$.

Wenn $n$ kein Vielfaches von $q$ ist, können wir einen anderen Exponenten wählen und durch Anpassung des Koeffizienten kompensieren. Für die kubische Wurzel von $2{,}7\cdot10^{-5}$ wird die Wurzel wie $27\cdot10^{-6}$ neu geschrieben. Der Exponent $-6$ ist ein Vielfaches von drei, und die Kubikwurzel von $27$ ist drei. Dann wird $3\cdot10^{-2}$ erreicht.
:::

## Abschätzungen und Größenordnungen

:::definizione{#stime titolo="Ein Ergebnis abschätzen"}
Eine **Schätzung** ist ein ungefährer Wert, der aus abgerundeten Daten oder einfachen Grenzen ermittelt wird. Es kann verwendet werden, um die Skala eines Ergebnisses vor der genauen Berechnung zu überprüfen. Zum Beispiel ist der $\dfrac{5{,}8\cdot10^6}{2{,}1\cdot10^3}$-Verhältnis nahe $\dfrac{6}{2}\cdot10^3=3\cdot10^3$. Zwei Ungleichungen können auch verwendet werden, um die Größe des Quotienten zu überprüfen. Der Zähler liegt zwischen $5\cdot10^6$ und $6\cdot10^6$, der Nenner liegt zwischen $2\cdot10^3$ und $2{,}5\cdot10^3$. Alle Werte sind positiv. Die Untergrenze für den Zähler durch die obere Schranke für den Nenner zu dividieren, ergibt $2\cdot10^3$. Die Unterteilung der oberen Schranke für den Zähler durch die Untergrenze für den Nenner ergibt $3\cdot10^3$. Der genaue Quotient liegt also zwischen diesen Werten.

Schätzungen sind auch nützlich, wenn man eine Wurzel von Hand findet. Da $4^2=16$ bis $5^2=25$, $\sqrt{20}$ zwischen $4$ und $5$ liegt. Außerdem gilt $4{,}5^2=20{,}25$, also $\sqrt{20}<4{,}5$. Ebenso liegt $\sqrt{20\cdot10^{-8}}$ zwischen $4\cdot10^{-4}$ und $4{,}5\cdot10^{-4}$.
:::

:::definizione{#ordini-di-grandezza titolo="Nächstgelegene Zehnerpotenz auf einer multiplikativen Skala"}
Hier ist die **Größenordnung** einer positiven Zahl die Potenz von zehn, die ihr auf einer multiplikativen Skala am nächsten ist. Wenn $x=a\cdot10^n$ normalisiert wird, sind die beiden zu vergleichenden Kräfte $10^n$ und $10^{n+1}$. Der Faktor zwischen $10^n$ und $x$ ist $a$. Der Faktor zwischen $x$ und $10^{n+1}$ ist $\dfrac{10}{a}$. Wir wählen daher die mit dem kleineren Faktor verbundene Potenz.

Die Faktoren entsprechen $a^2=10$, d.h. $a=\sqrt{10}\approx3{,}16$. Für $a<\sqrt{10}$ ist es $10^n$ näher. Für $a>\sqrt{10}$ ist es $10^{n+1}$ näher. Wenn die Faktoren gleich sind, sind die beiden Kräfte auf der multiplikativen Skala ebenso weit entfernt. $2\cdot10^4$ ist zum Beispiel zweimal $10^4$ und ein Fünftel von $10^5$. Seine Größenordnung beträgt daher $10^4$. Für $8\cdot10^4$ sind die Faktoren $8$ und $1{,}25$, so dass es näher $10^5$.

::grafico{f="x;10/x" xmin=0 xmax=8.4 ymin=0 ymax=9 punti="3.16227766,3.16227766,pieno" segmenti="3.16227766,0,3.16227766,3.16227766" nomi="a,fattore" legenda="a;\dfrac{10}{a}" titolo="Die beiden Faktoren $a$ und $\dfrac{10}{a}$ stimmen für $a=\sqrt{10}$ überein."}

:::

:::esempio{titolo="Produkt gemessener Größen abschätzen"}
Ein kleiner Körper hat eine Masse von $7{,}9\cdot10^{-4}\,\mathrm{kg}$. Es wirkt auf sie eine Beschleunigung des Betrags $4{,}2\cdot10^2\,\mathrm{m/s^2}$. Um den Betrag der Resultierenden abzuschätzen, kann man die Koeffizienten acht und vier verwenden. Das ungefähre Produkt ist
$$
(8\cdot10^{-4})(4\cdot10^2)\,\mathrm{N}
=32\cdot10^{-2}\,\mathrm{N}
=3{,}2\cdot10^{-1}\,\mathrm{N}.
$$
Das Ergebnis liegt auf der Reihenfolge von ein paar Zehnteln eines Newton. Ein Ergebnis mehrerer Newtons wäre etwa zehnmal so hoch wie diese Schätzung. Die genaue Berechnung des Koeffizienten ergibt $7{,}9\cdot4{,}2=33{,}18$. So kann die Skala auch vor der Entscheidung, wie viele Ziffern zu melden.
:::

## Signifikante Stellen und Rundungen

:::definizione{#cifre-significative titolo="Signifikante Stellen eines Messwerts"}
In einer in Dezimalform ausgedrückten Messung beginnen die **signifikanten Stellen** mit der ersten nicht Null-stelligen Zahl. Die Nullstellen vor dieser Zahl lokalisieren den Dezimalpunkt. Nullen zwischen nicht Null-stelligen Zahlen. Die Nullstellen nach dem Dezimalpunkt zählen auch, wenn sie die angegebene Genauigkeit der Messung angeben.

Zum Beispiel, $0{,}00450\,\mathrm{m}$ wird $4{,}50\cdot10^{-3}\,\mathrm{m}$ geschrieben und hat drei signifikante Stellen. Das Schreiben $4{,}5\cdot10^{-3}\,\mathrm{m}$ zeigt den gleichen numerischen Wert mit zwei signifikanten Ziffern an. Wenn eine ganze Zahl wie $4500$ verwendet wird, um eine Messung zu melden, unterscheidet die wissenschaftliche Notation $4{,}5\cdot10^3$ von $4{,}500\cdot10^3$. Eine genaue Anzahl von $4500$ Objekten hat eine andere Bedeutung als eine abgerundete Messung.
:::

:::osservazione{#arrotondamenti titolo="Genauigkeit von Summen, Produkten und Quotienten"}
Für Berechnungen mit Messdaten gilt eine gemeinsame Rundungskonvention. Für Summen und Unterschiede, rund bis zum gröbsten Platzwert der letzten signifikanten Ziffern der Messungen kombiniert. Zum Beispiel, wenn man $2{,}46\,\mathrm{m}$ und $1{,}3\,\mathrm{m}$ zusammenzählt, erhält man $3{,}76\,\mathrm{m}$ vor dem Aufrunden. Die zweite Messung kommt bis zum Zehnten, also wird $3{,}8\,\mathrm{m}$ geschrieben.

Bei Produkten und Quotienten hat das Ergebnis in der Regel so viele signifikante Werte wie die Messung mit den wenigsten. Zum Beispiel, Division $12{,}0\,\mathrm{m}$ für $3{,}5\,\mathrm{s}$ Sie erhalten etwa $3{,}42857\,\mathrm{m/s}$. Die Zeit hat zwei signifikante Stellen, also ist das konventionelle Ergebnis $3{,}4\,\mathrm{m/s}$. Ein exakter Faktor, wie $100$ im Verhältnis zwischen Meter und Zentimeter, lässt die Präzision unverändert. Zwischenstellen bis zum Endergebnis aufbewahren, da das Runden zu früh die letzte gemeldete Ziffer ändern kann.

Um eine positive Zahl zu kreisen, schauen Sie auf die erste Ziffer, die fallen gelassen werden soll. Wenn es weniger als fünf ist, lassen Sie die letzte gespeicherte Ziffer unverändert. Wenn es größer als fünf ist, oder wenn es fünf gefolgt von mindestens einer nicht Null-stellig, erhöhen Sie die letzte gespeicherte Zahl um eine. Ein genauer halber Fall erfordert eine Konvention. In den folgenden Übungen, wenn eine positive Zahl auf halbem Weg zwischen zwei Werten liegt, wählen Sie die größere.
:::

:::esempio{titolo="Runden mit Wechsel der Größenordnung"}
Es wird vorgeschlagen, $9{,}96\cdot10^{-3}\,\mathrm{m}$ mit zwei signifikanten Stellen zu protokollieren. Zunächst behalten die neun in der einen Stelle und die neun in der zehnten Stelle des Koeffizienten. Da die erste Ziffer sechs ist, wird ein Zehntel zu $9{,}9$ hinzugefügt. Dies gibt $10$ auf der ursprünglichen Skala, so normalisieren Sie den Koeffizienten wieder. Das Ergebnis ist also $1{,}0\cdot10^{-2}\,\mathrm{m}$. Die Null im Koeffizienten ist die zweite signifikante Zahl. Das Schreiben $1\cdot10^{-2}\,\mathrm{m}$ würde die Angabe der erforderlichen Präzision verlieren.
:::

:::osservazione
Wenn zwei eng voneinander getrennte Messungen subtrahiert werden, können führende Ziffern absagen. Zum Beispiel unterscheiden sich zwei Massen, die auf die Gramm-Cents, $7{,}86\,\mathrm{g}$ und $7{,}61\,\mathrm{g}$, übertragen wurden, von $0{,}25\,\mathrm{g}$. Beide Messungen haben drei signifikante Stellen. Ihr Unterschied ist immer noch auf die nächste Hundertstel gegeben, aber hat zwei signifikante Stellen, weil es weniger als ein Gramm. In diesem Fall zeigt die beibehaltene Dezimalstelle die Genauigkeit der Subtraktion an.
:::

## Anwendungen auf Messwerte und Formeln

:::esempio{titolo="Masse aus Konzentration und Volumen"}
In einer homogenen Lösung beträgt die Massenkonzentration $c_m=\dfrac{m}{V}$, wobei $m$ die Masse der Lösung ist und $V$ das Volumen der Lösung. Wenn $c_m=3{,}20\cdot10^{-2}\,\mathrm{g/L}$ und $V=2{,}5\cdot10^{-3}\,\mathrm{L}$ die Masse durch Multiplikation der Konzentration mit dem Volumen entsteht.
$$
\begin{aligned}
m &= c_m V\\[6pt]
  &= (3{,}20\cdot2{,}5)\cdot10^{-2+(-3)}\,\mathrm{g}\\[6pt]
  &= 8{,}0\cdot10^{-5}\,\mathrm{g}.
\end{aligned}
$$
Die Konzentration hat drei signifikante Stellen und das Volumen hat zwei. Das Ergebnis ergibt sich daher aus zwei signifikanten Stellen. Die Schätzung mit den Koeffizienten $3$ und $3$ ergibt $9\cdot10^{-5}\,\mathrm{g}$, die mit der Skala des Ergebnisses übereinstimmen. Die beiden Checks beantworten verschiedene Fragen. Das Löschen von Litern überprüft die Einheit, und das ungefähre Produkt überprüft die Größe des numerischen Ergebnisses.
:::

:::esempio{titolo="Geschwindigkeitsbetrag aus kinetischer Energie und Masse"}
Bei einem Objekt der Masse $m>0$ beträgt die kinetische Energie $E_c=\dfrac{1}{2}mv^2$, wobei $v$ die Geschwindigkeit ist. Die Daten $E_c=9{,}0\cdot10^{-4}\,\mathrm{J}$ und $m=2{,}0\cdot10^{-1}\,\mathrm{kg}$ sind zu berücksichtigen. Isolieren Sie das Quadrat der Geschwindigkeit, bevor Sie die Quadratwurzel.
$$
\begin{aligned}
v^2 &= \frac{2E_c}{m}\\[6pt]
&= \frac{2\cdot9{,}0}{2{,}0}\cdot10^{-4-(-1)}\,\mathrm{J/kg}\\[6pt]
&=9{,}0\cdot10^{-3}\,\mathrm{m^2/s^2},\\[6pt]
v &=\sqrt{9{,}0\cdot10^{-3}}\,\mathrm{m/s}\\[6pt]
&\approx9{,}5\cdot10^{-2}\,\mathrm{m/s}.
\end{aligned}
$$
Ein Joule ist ein Kilogramm mal ein Quadratmeter geteilt durch ein zweites Quadrat, so dass das Verhältnis $\mathrm{J/kg}$ Einheiten von $\mathrm{m^2/s^2}$ hat. Die Quadratwurzel gibt $\mathrm{m/s}$. Der Wert $v^2$ ist etwas kleiner als $10^{-2}\,\mathrm{m^2/s^2}$, also muss $v$ etwas kleiner als $10^{-1}\,\mathrm{m/s}$ sein. Diese Schätzung bestätigt die Skala vor der Abrundung auf zwei signifikante Stellen.
:::
