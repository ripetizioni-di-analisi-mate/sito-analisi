---
titolo: "Banachräume und lineare Operatoren"
sommario: "Vollständigkeit, Operatornormen, Dualraum, Fixpunktsatz, Satz von Baire, Prinzip der gleichmäßigen Beschränktheit, Satz von der offenen Abbildung, Satz von Hahn-Banach und Kompaktheit."
---

## Normierte Räume und Vollständigkeit

:::definizione{#banach titolo="Banachraum"}
Eine Norm über einen reellen oder komplexen Vektorraum erfüllt Nicht-Negativität, Nichtigkeit nur auf dem Nullträger, absolute Homogenität und dreieckige Ungleichung. Eine Folge $(x_n)$ ist Cauchy, wenn für jede $\varepsilon>0$ $\|x_n-x_m\|<\varepsilon$ für $n,m$ groß genug ist. Ein Standardraum, in dem jede Folge von Cauchy konvergiert ist ein **Banach-Raum**.

Die Räume $\mathbb R^d$, $L^p$ für $1\le p\le\infty$ und $C([a,b])$ mit der maximalen Norm sind Banach. Der Raum der Polynome mit der Regel des Maximums auf $[0,1]$ ist nicht vollständig: Taylors Summen des Exponentials sind Cauchy und konvergieren gleichmäßig zu einer Funktion, die nicht ein Polynom ist.
:::

:::esempio{titolo="Zwei Normen in der Ebene"}
In der Ebene ist die Euklidische Norm von $(x,y)$ ihre Entfernung vom Ursprung, während die maximale Norm die größere der Beträge seiner beiden Koordinaten ist. Der Euklidische Einheitsball ist eine Scheibe. Für die maximale Norm beschreiben die Bedingungen $|x|\le1$ und $|y|\le1$ ein Quadrat. Der Vektor $(1,1)$ hat die maximale Norm eins und die Euklidische Norm $\sqrt{2}$. Allgemein
$$
\|(x,y)\|_\infty\le\|(x,y)\|_2\le\sqrt{2}\|(x,y)\|_\infty.
$$
Eine Folge von Cauchy in einer der beiden Normen ist es auch in der anderen, weil jede Entfernung von einem festen Vielfachen der anderen kontrolliert wird. Die beiden Grenzwerte sind unabhängig von der Reihenfolge, so dass die Vollständigkeit von einer Norm zur anderen überführt.

::grafico{curve="cos(t),sin(t),0,6.283185" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" punti="1,1,pieno,P" uguale=1 xmin=-1.45 xmax=1.65 ymin=-1.45 ymax=1.55 titolo="Die euklidische Einheitskreisscheibe ist dem Einheitsquadrat der Maximumsnorm einbeschrieben"}
:::

:::esempio{titolo="Eine Cauchy-Folge mit Grenzwert außerhalb des Polynomraums"}
$p_n(x)=\sum_{k=0}^n \dfrac{x^k}{k!}$ auf $[0,1]$. Die Differenz zwischen zwei Teilsummen wird durch den entsprechenden Rest von $\sum_k\dfrac{1}{k!}$ beschränkt, da $x^k\le1$ im gesamten Intervall. Die gebundenen hält an jedem Punkt gleichzeitig, so dass die Teilsummen sind Cauchy in der Supremumsnorm. Ihre Grenzwert im größeren Raum $C([0,1])$ ist $e^x$. Wäre der Rand ein Polynom von Grad $d$, würde seine Ableitung von Ordnung $d+1$ im Inneren des Intervalls verschwinden, während die gleiche Ableitung von $e^x$ wieder $e^x$ ist. Dieses Beispiel zeigt, warum man überprüfen muss, dass der Grenzwert zum gewählten Raum gehört, bevor man einen Existenzsatz anwendet.

::grafico{f="exp(x);1+x;1+x+x^2/2" xmin=0 xmax=1.1 ymin=-0.06 ymax=3.1 legenda="e^x;1+x;1+x+\dfrac{x^2}{2}" titolo="Die ersten Näherungspolynome nähern sich $e^x$ auf dem gesamten Intervall $[0,1]$ an"}
:::

:::esempio{titolo="Abschneiden einer quadratsummierbaren Folge"}
$c_{00}$ sei der Raum der Folgen mit nur endlich vielen nichtzero Koordinaten, ausgestattet mit der $\ell^2$ Norm. Für jede positive ganze Zahl $n$, betrachten Sie den Vektor $x^{(n)}$, dessen Koordinaten $2^{-k}$ für $1\le k\le n$ und Null bei allen nachfolgenden Indizes sind. Wenn $m>n$, die beiden Vektoren durch Koordinaten $n$ übereinstimmen, so hängt ihre Entfernung nur vom Rest ab. Insbesondere
$$
\bigl\|x^{(m)}-x^{(n)}\bigr\|_2^2
=\sum_{k=n+1}^m 4^{-k}
\le\sum_{k=n+1}^{\infty}4^{-k}
=\frac{4^{-n}}3.
$$
Die Folge ist Cauchy. Die Norm eines Vektors beschränkt den Betrag jeder Koordinaten. Wenn also die Folge einen Grenzwert in $c_{00}$ hat, wäre ihre $k$ste Koordinaten der Grenzwert der entsprechenden Koordinaten der Trinkationen und würde $2^{-k}$ entsprechen. Der resultierende Vektor gehört zu $\ell^2$, weil die Quadrate seiner Koordinaten eine konvergente geometrische Reihe bilden. Es hat jedoch unendlich viele nicht-null Koordinaten, so dass die Cauchy-Folge nicht in $c_{00}$ zusammenläuft. Die gleiche Restschätzung zeigt, dass jeder Vektor in $\ell^2$ der Grenzwert seiner Beschneidungen ist, wobei die Konvergenz der Quadratkoordinaten an Stelle der geometrischen Reihe verwendet wird.
:::

## Stetige lineare Operatoren

::::teorema{#operatori titolo="Beschränktheit und Norm eines Operators"}
Für einen linearen Operator $T:X\to Y$, Stetigkeit bei Null, Stetigkeit überall und die Existenz einer Konstante $C$, so dass $\|Tx\|_Y\le C\|x\|_X$ gleich sind. Die Operatornorm ist
$$
\|T\|=\sup_{\|x\|\le1}\|Tx\|.
$$
Die beschränkten Operatoren bilden den Raum $\mathcal L(X,Y)$, der vollständig ist, wenn $Y$ ein Banach-Raum ist. Wann immer die Zusammensetzung definiert ist, $\|ST\|\le\|S\|\|T\|$.

Für $Tf(x)=\int_0^x f(t)\,dt$ auf $C([0,1])$, haben wir $|Tf(x)|\le x\|f\|_\infty$, also $\|T\|\le1$. Die Funktion $f=1$ erreicht die Gleichheit, was $\|T\|=1$ ergibt.

:::dimostrazione
Homogenität macht eine lokale Schätzung bei Null zu einer globalen. Wenn $T$ stetig bei Null ist, gibt es $\delta>0$ solcher $\|Tv\|_Y<1$ wann immer $\|v\|_X<\delta$. Für jeden $x\ne0$ hat der Vektor $v=\dfrac{\delta}{2\|x\|_X}x$ die Norm $\dfrac{\delta}{2}$. Daher
$$
\begin{aligned}
\|Tx\|_Y
&=\frac{2\|x\|_X}{\delta}\|Tv\|_Y\\
&\le\frac{2}{\delta}\|x\|_X.
\end{aligned}
$$
Durch Linearität hält die Schätzung auch bei Null. Umgekehrt, wenn eine globale Schätzung mit konstanten $C$ hält, dann $\|Tx-Ty\|_Y=\|T(x-y)\|_Y\le C\|x-y\|_X$. Dies gibt Stetigkeit an jedem Punkt, insbesondere an Null.

Jede zulässige Konstante ist mindestens das Supremum über der Einheitskugel. Für $x\ne0$, die Anwendung des auf $\dfrac{x}{\|x\|_X}$ gebundenen Supremums und die Verwendung von Homogenität ergibt sich die globale Schätzung. Das Supremum ist somit die kleinste zulässige Konstante.
:::
::::

:::esempio{titolo="Obere Schranke und eine Funktion, die sie erreicht"}
Für einen stetigen Multiplikator $m$ auf $[0,1]$ erfüllt der Operator $Tf=mf$ $\|Tf\|_\infty\le\|m\|_\infty\|f\|_\infty$. Um die Norm zu bestimmen, brauchen wir auch eine niedrigere Grenzwert. $f=1$ gibt genau $Tf=m$, also $\|T\|=\|m\|_\infty$. Für $m(x)=x(1-x)$ gibt das Quadrat:
$$
x(1-x)=\frac{1}{4}-\left(x-\frac{1}{2}\right)^2.
$$
Das Maximum ist $\dfrac{1}{4}$ und wird im Innenraum des Intervalls erreicht. Nur die Endpunkte zu testen würde Null ergeben und die vom Operator erzeugte Verstärkung verpassen.

::grafico{f="x*(1-x)" punti="0.5,0.25,pieno,M" segmenti="0.5,0,0.5,0.25" xmin=0 xmax=1 ymin=-0.04 ymax=0.33 titolo="Beim Multiplikator $x(1-x)$ ist die Norm der Funktionswert an der Maximumstelle"}
:::

:::osservazione
Um zu sehen, warum $\mathcal L(X,Y)$ vollständig ist, nehmen Sie eine Folge von Operatoren $(T_n)$, die Cauchy in der Operatornorm ist. Für jedes feste $x$ macht die Schätzung $\|(T_n-T_m)x\|\le\|T_n-T_m\|\|x\|$ $(T_nx)$ eine Cauchy-Folge in $Y$. Definieren Sie $Tx$ als Rand. Der Grenzwert respektiert lineare Kombinationen, weil jede $T_n$. Die Schätzung, die für alle ausreichend großen $m$ hält, geht bis zum Limit, da $m$ zur Unendlichkeit neigt, mit der gleichen Konstante für alle $x$ in der Einheitskugel. Für alle $\varepsilon>0$ und alle ausreichend großen $n$ haben wir $\|(T-T_n)x\|\le\varepsilon\|x\|$. Unter einem solchen Index ergibt $\|Tx\|\le(\|T_n\|+\varepsilon)\|x\|$, also ist $T$ beschränkt. Die gleiche Schätzung ergibt $\|T-T_n\|\le\varepsilon$ und damit Konvergenz in der Operatornorm. Dieses Argument verwendet die Vollständigkeit des Zielraums $Y$.
:::

:::esempio{titolo="Die von der Maximumsnorm induzierte Matrixnorm"}
In der Ebene mit der maximalen Norm, betrachten $T(x,y)=(2x-y,x+y)$. Wenn beide Eingangskoordinaten maximal einen Betrag haben, hat die erste Ausgangskoordinate maximal drei und die zweite höchstens zwei Beträge. Das Bild jedes Vektors im Unit Ball hat daher höchstens drei Norm. Für $(x,y)=(1,-1)$ ergibt die erste Ausgangskoordinate drei und die zweite Null. Da der Abgangsunternehmen Standard eins hat, erhält er $\|T\|=3$.

Die gleiche Berechnung gibt die Norm einer reellen Matrix an, wenn sowohl Definitionsmenge als auch Codomain die maximale Norm tragen. In jeder Zeile die Beträge der Einträge hinzufügen, da jede Eingabekoordinate einen Betrag haben kann. Die größte Zeile grenzet die Norm jedes Bildes eines Vektors in der Einheitskugel. Wählen Sie eine Zeile, die das Maximum erreicht und geben Sie jedem Eingabekoordinaten das Vorzeichen des entsprechenden Eintrags in dieser Zeile. Alle Produkte in der Reihe sind dann nicht negativ, so dass die entsprechende Ausgangskoordinate die obere Schranke erreicht.
:::

## Funktionale und Dualraum

:::definizione{#duale titolo="Dualraum"}
Der **Dualraum** $X^*$ besteht aus den stetigen linearen Funktionen $\ell:X\to\mathbb K$, mit der Norm $\|\ell\|=\sup_{\|x\|\le1}|\ell(x)|$. Es ist immer ein Banach-Raum. Die funktionale $\ell(f)=f(t_0)$ auf $C([0,1])$ hat die Norm $1$. In $L^p$ stellen Funktionen, die fast überall übereinstimmen, dasselbe Element dar, so dass Punktbewertung im Allgemeinen nicht gut definiert ist.

Für $\ell(f)=\int_0^1f(t)g(t)\,dt$ und $g\in L^q$ mit konjugierten Exponenten ergibt Hölders Ungleichung $|\ell(f)|\le\|f\|_p\|g\|_q$. Im reellen Fall $1<p<\infty$ gibt die Annahme einer Funktion proportional zu $\operatorname{sgn}(g)|g|^{q-1}$ Gleichheit, also $\|\ell\|=\|g\|_q$.
:::

:::esempio{titolo="Auswertungen mit Koeffizienten unterschiedlichen Vorzeichens"}
Von $C([0,1])$ bis $\ell(f)=f(0)-f(1)$. Die Dreiecksungleichung gibt $|\ell(f)|\le2\|f\|_\infty$. Eine konstante Funktion hat Werte, die den beiden Extremen entsprechen, also gibt es hier Null. Der Rand wird erreicht, indem $f(x)=1-2x$ gewählt wird, die zwischen $-1$ und $1$ bleibt und $f(0)=1$ und $f(1)=-1$ erfüllt. Daher $\|\ell\|=2$. Das Vorzeichen des Koeffizienten einer Punktauswertung bestimmt den Wert, der der Prüffunktion an diesem Punkt zuzuordnen ist.

::grafico{linee="0,1 1,-1" punti="0,1,pieno;1,-1,pieno" segmenti="0,1,1,1;0,-1,1,-1" xmin=-0.12 xmax=1.2 ymin=-1.35 ymax=1.35 titolo="Die Funktion $1-2x$ liegt in der Einheitskugel und maximiert $f(0)-f(1)$"}
:::

:::esempio{titolo="Norm eines Integralfunktionals in zwei Räumen"}
Betrachten wir $\ell(f)=\int_0^1 t f(t)\,dt$. Auf $L^2([0,1])$ gibt die Ungleichung von Cauchy-Schwarz einen Aufschlag, der von der quadratischen Norm des Gewichts $t$ abhängt. Bei $C([0,1])$ mit der Supremumsnorm können wir $|f(t)|$ stattdessen durch die Norm der Eingangsfunktion im gesamten Intervall binden. Dies gibt die Schätzungen
$$
|\ell(f)|\le \frac{\|f\|_2}{\sqrt{3}},
\qquad
|\ell(f)|\le \frac{\|f\|_\infty}{2},
$$
in ihren jeweiligen Räumen. Für die erste nehmen Sie $f(t)=\sqrt{3}\,t$, die quadratische Standard ein und für die $\ell(f)=\dfrac{1}{\sqrt{3}}$. Für die zweite, nehmen $f=1$, deren Supremumsnorm ist ein und für die $\ell(f)=\dfrac{1}{2}$. Somit sind die beiden Grenzwerte die exakten Normen der Funktionalität auf den jeweiligen Räumen. Die Testvektoren unterscheiden sich, weil im ersten Fall die Gleichwertigkeit die Eingabe proportional zum Gewicht erfordert, während im zweiten Fall ein Unit-Input sein Maximum überall erreichen kann, wo das Gewicht positiv ist.
:::

## Kontraktionen und Neumann-Reihen

::::teorema{#punto-fisso titolo="Banachscher Fixpunktsatz"}
$X$ sei ein nicht leerer vollständiger metrischer Raum und $T:X\to X$ eine Kontraktion, was bedeutet, dass $d(Tx,Ty)\le qd(x,y)$ mit $0\le q<1$. Es gibt einen einzigartigen festen Punkt $x_*$, und die Iterate $x_{n+1}=Tx_n$ konvergieren zu ihm. Es gilt
$$
d(x_n,x_*)\le\frac{q^n}{1-q}d(x_1,x_0).
$$

:::dimostrazione
Wir schätzen die Entfernungen zwischen aufeinander folgenden Iteraten, so dass wir die Vollständigkeit von $X$ verwenden können. Für jeden $k\ge0$ ergibt die Kontraktionsungleichheit $d(x_{k+1},x_k)\le q^k d(x_1,x_0)$. Für $m>n$ ergibt sich daraus, dass
$$
\begin{aligned}
d(x_m,x_n)
&\le\sum_{k=n}^{m-1} d(x_{k+1},x_k)\\
&\le d(x_1,x_0)\sum_{k=n}^{m-1}q^k\\
&\le\frac{q^n}{1-q}d(x_1,x_0).
\end{aligned}
$$
Da $0\le q<1$ neigt die obere Schranke zu Null, wenn $n$ steigt, und die Reihenfolge ist Cauchy. $x_*$ sei sein Grenzwert in $X$. Die Kontraktion ist stetig, so dass $x_{n+1}=Tx_n$ auch zu $Tx_*$ konvergiert. Die Eindeutigkeit der Grenzwert gibt $Tx_*=x_*$. Wenn $y_*$ ein weiterer fester Punkt ist, dann $(1-q)d(x_*,y_*)\le0$. Die Entfernung ist also Null und die beiden Punkte stimmen überein. Schließlich, lassen $m$ neigen zur Unendlichkeit in der oberen Schranke für $d(x_m,x_n)$ gibt die angegebene Schätzung.
:::
::::

::::teorema{#neumann titolo="Neumann-Reihe"}
Wenn $A\in\mathcal L(X)$, $X$ ein Banach-Raum ist und $\|A\|<1$, dann
$$
(I-A)^{-1}=\sum_{n=0}^{\infty}A^n,\qquad
\|(I-A)^{-1}\|\le\frac{1}{1-\|A\|}.
$$
Die Summe auf $b$ Löset $x=Ax+b$ an. Wenn zum Beispiel $A=\dfrac{1}{2} I$, die Lösung $2b$ ist.

:::dimostrazione
Wir konstruieren das umgekehrte als Operator Norm Grenzwert der Teilsummen $S_N=\sum_{j=0}^{N}A^j$. Die Normungleichheit für Produkte ergibt $\|A^j\|\le\|A\|^j$ und, für $M>N$,
$$
\begin{aligned}
\|S_M-S_N\|&\le\sum_{j=N+1}^M\|A\|^j\\
&\le\frac{\|A\|^{N+1}}{1-\|A\|}.
\end{aligned}
$$
Die obere Schranke neigt zu Null, weil $\|A\|<1$, so dass die Teilsummen bilden eine Cauchy-Folge. Der Raum $\mathcal L(X)$ ist vollständig, weil $X$ ein Banach-Raum ist, so dass das Limit $S$ existiert. Trigonometrische Identitäten
$$
(I-A)S_N=S_N(I-A)=I-A^{N+1}
$$
durch Annullierung der Bedingungen von Grad eins bis $N$ folgen. Die Multiplikation durch $I-A$ ist in der Operatornorm stetig und $\|A^{N+1}\|\le\|A\|^{N+1}\to0$. Die Überführung an der Grenzwert ergibt $(I-A)S=S(I-A)=I$. Schließlich geht die Schätzung $\|S_N\|\le\sum_{j=0}^{N}\|A\|^j$ an der Grenzwert und gibt die obere Schranke für die Norm des Inversen.
:::
::::

:::esempio{titolo="Iteration, Fehler und Invarianz des Intervalls"}
Für $T(x)=1+\dfrac{x}{2}$ können wir an dem geschlossenen Intervall $[0,3]$ arbeiten. Das Bild liegt zwischen $1$ und $\dfrac{5}{2}$, so dass jede Iteration im Raum bleibt, auf den das Theorem zutrifft. Der feste Punkt entspricht $x=1+\dfrac{x}{2}$ und entspricht $2$. Mit $x_0=0$ sind die ersten drei Iterate $1$, $\dfrac{3}{2}$ und $\dfrac{7}{4}$. $2$ vom Wiederauftreten abzuziehen, ergibt $x_{n+1}-2=\dfrac{1}{2}(x_n-2)$. Der genaue Fehler in diesem Fall ist $2^{1-n}$. Wäre der Fixpunkt unbekannt, würde ein praktisches Stoppkriterium $d(x_n,x_*)\le \dfrac{q}{1-q}d(x_n,x_{n-1})$ verwenden, da der nächste Schritt höchstens $q$ mal die zuletzt beobachtete Erhöhung hat.

::grafico{f="x;1+x/2" linee="0,0 0,1 1,1 1,1.5 1.5,1.5 1.5,1.75 1.75,1.75" punti="2,2,pieno,P" uguale=1 xmin=-0.2 xmax=2.6 ymin=-0.2 ymax=2.6 titolo="Bei jedem Schritt liest man $T(x_n)$ an der Geraden ab und kehrt zur Diagonalen zurück, um $x_{n+1}$ zu erhalten"}
:::

:::esempio{titolo="Abschätzung des Restglieds der Neumann-Reihe"}
Für $A=\dfrac{1}{2} I$ sind die Teilsummen $\sum_{j=0}^N A^j$ Vielfache der Identität mit den Koeffizienten $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$ und konvergieren zu $2I$. Im Allgemeinen, $\|A^j\|\le\|A\|^j$, so dass der Rest nach der Dauer der Ordnung $N$ hat Norm bei höchstens $\dfrac{\|A\|^{N+1}}{1-\|A\|}$. Dies beschränkt den Fehler bei der Annäherung an den inversen Operator. Wenn wir das Inverse auf $b$ anwenden, um $x=Ax+b$ zu lösen, wird der Fehler in der Lösung durch die gleiche Restschätzung mit $\|b\|$ beschränkt. Der Rest kann kleiner sein, wenn einige Potenzen von $A$ verschwinden.

::grafico{punti="0,1,pieno;1,1.5,pieno;2,1.75,pieno;3,1.875,pieno;4,1.9375,pieno" asintoti="y=2" nomi="N,s" xmin=-0.4 xmax=4.8 ymin=-0.06 ymax=2.25 titolo="Die skalaren Partialsummen für $A=\dfrac{1}{2}I$ konvergieren gegen $2$"}
:::

:::esempio{titolo="Potenzen eines Integraloperators und Konvergenz der Reihe"}
Auf $C([0,1])$ mit der Supremumsnorm, lass $Af(x)=\int_0^x f(t)\,dt$. Die Norm von $A$ ist eine. Um die Potenzen zu schätzen, schreiben Sie $A^n$ für die Zusammensetzung von $A$ mit sich $n$ mal. Beginn von $|Af(x)|\le x\|f\|_\infty$. Wenn die Potenz der Ordnung $n$ die erste Ungleichung unten erfüllt, gibt die Integration die Schätzung für die nächste Macht:
$$
|A^n f(x)|\le\frac{x^n}{n!}\|f\|_\infty,
\qquad
|A^{n+1} f(x)|
\le\int_0^x\frac{t^n}{n!}\|f\|_\infty\,dt
=\frac{x^{n+1}}{(n+1)!}\|f\|_\infty.
$$
Die ständige Funktion gibt man bei jedem Schritt Gleichheit. Insbesondere ergibt die Einnahme von $x=1$ $\|A^n\|=\dfrac{1}{n!}$. Die Reihe der Normen konvergiert und der Operatorraum ist vollständig, so dass die Teilsummen in der Operatornorm konvergieren. Jede Teilsumme um $I-A$ zu multiplizieren, ergibt $I-A^{N+1}$. Der Grenzwert ist $I$, ob wir uns rechts oder links vermehren, also ist die Summe die Umkehrung. Es auf die konstante Funktion anzuwenden, gibt man die Lösung $u(x)=\sum_{n=0}^\infty\dfrac{x^n}{n!}=e^x$ von $u=1+Au$. Die Grenzwerte der einzelnen Potenzen erklären, warum die Reihe zusammenläuft, obwohl die Norm von $A$ einer gleicht.
:::

## Satz von Baire und Prinzip der gleichmäßigen Beschränktheit

::::teorema{#baire titolo="Satz von Baire und Prinzip der gleichmäßigen Beschränktheit"}
In einem vollständigen metrischen Raum hat eine zählbare Vereinigung geschlossener Sätze mit leerem Innenraum einen leeren Innenraum. Das ist das Baire-Theorem.

Ist $X$ ein Banachraum, $Y$ ein normierter Raum und die Familie $(T_\alpha)\subset\mathcal L(X,Y)$ punktweise beschränkt, also $\sup_\alpha\|T_\alpha x\|<\infty$ pro $x$, dann $\sup_\alpha\|T_\alpha\|<\infty$. Es ist das Prinzip der **uniforme limitiert**. Es gilt für die Schließfächer $E_n=\{x:\sup_\alpha\|T_\alpha x\|\le n\}$; eine enthält einen Ball, und Linearität, die Sie eine Schätzung auf dem gesamten Ball erhalten.

Eine schwach konvergente Folge $(x_n)$ ist in der Regel beschränkt. Tatsächlich sind die Bewertungsfunktionen $J(x_n)$, definiert durch $J(x_n)(\ell)=\ell(x_n)$ auf dem dualen Raum $X^*$, punktuell durch schwache Konvergenz beschränkt. Die Anwendung des Prinzips auf den Banach Raum $X^*$ gibt eine Uniform für $\|J(x_n)\|$ gebunden. Durch das Hahn-Banach-Theorem ergibt diese Norm $\|x_n\|$. Punktweise Grenzziehung betrifft jeden festen Vektor getrennt, während der gleichmäßige Grenzwert auf der gesamten Einheit Ball hält.

:::dimostrazione
Um das Baire-Theorem zu beweisen, konstruieren wir einen Punkt in einem nicht leeren offenen Menge $U$ außerhalb jedes geschlossenen Mengen $F_n$ mit leerer Innenausstattung. Wählen Sie einen geschlossenen Ball $B_1$ positiven Radius bei maximal $\dfrac{1}{2}$ enthalten in $U\setminus F_1$. Sobald $B_n$ gewählt wurde, enthält sein Inneres sein Zentrum und ist daher nicht leer. Da $F_{n+1}$ leer ist, enthält das Innere von $B_n$ eine nichtleere offene Trennvorrichtung von $F_{n+1}$. In dieser Menge wählen Sie einen geschlossenen Ball $B_{n+1}$ mit Radius von höchstens $2^{-(n+1)}$. Die Zentren bilden eine Cauchy-Folge, weil diejenigen mit mindestens $n$ Index alle zu $B_n$ gehören, deren Durchmesser auf Null neigt. Durch Vollständigkeit konvergieren sie zu einem Punkt $x$, der zu jedem $B_n$ gehört, weil die Kugeln geschlossen sind. $x\in U$ und $x\notin F_n$ für jeden $n$.

Um das gleichmäßige Grenzüberschreitungsprinzip zu beweisen, wenden Sie den Satz der Kategorie Baire auf die Sätze $E_n$ an. Jeder $E_n$ ist geschlossen, weil er die Kreuzung der geschlossenen Sätze $\{x:\|T_\alpha x\|\le n\}$ ist. Punktweiser Grenzwert gibt $\bigcup_{n\ge1}E_n=X$, so dass mindestens einer der Sätze $E_n$ hat nicht leer Innen. Sowohl $B(x_0,r)\subseteq E_n$. Wenn $\|h\|<r$, sowohl $x_0$ als auch $x_0+h$ zu $E_n$ gehören, so
$$
\begin{aligned}
\|T_\alpha h\|
&\le\|T_\alpha(x_0+h)\|+\|T_\alpha x_0\|\\
&\le2n .
\end{aligned}
$$
Für jeden Einheitsvektor $u$ erfüllt der Vektor $h=\dfrac{r}{2}u$ $\|h\|<r$. Durch Linearität, $\|T_\alpha u\|\le\dfrac{4n}{r}$, mit der gleichen Konstante für jeden Index $\alpha$ und jeden Einheitsvektor. Daher $\sup_\alpha\|T_\alpha\|\le\dfrac{4n}{r}$.

::grafico{uguale=1 curve="1.7*cos(t),1.7*sin(t),0,6.283185;0.55+0.95*cos(t),0.95*sin(t),0,6.283185;0.82+0.45*cos(t),0.45*sin(t),0,6.283185" punti="0,0,pieno;0.55,0,pieno;0.82,0,pieno" xmin=-2 xmax=2 ymin=-1.95 ymax=1.95 titolo="Drei ineinander geschachtelte abgeschlossene Kugeln. Jeder weitere Mittelpunkt liegt in allen zuvor gewählten Kugeln"}
:::
::::

:::osservazione
Lassen $(T_n)$ eine Folge von stetigen linearen Operatoren aus einem Banachraum $X$ zu einem normierten Raum $Y$ sein. Wenn $T_nx$ in $Y$ für jede $x\in X$, dann bilden die Bilder für jede gegebene Zahl eine beschränkte Reihenfolge. Das gleichmäßige Grenzziehungsprinzip gibt daher eine gemeinsame Konstante $M$, so dass $\|T_nx\|\le M\|x\|$ für jeden $n$. Der Grenzwert gibt $\|Tx\|\le M\|x\|$, wobei $Tx$ der Grenzwert der Bilder ist. Linearität geht unter Addition und skalare Multiplikation an der Grenzwert. Der Grenzoperator ist daher linear und stetig.
:::

:::attenzione
Die Konvergenz von $T_nx$ für jeden $x$ kann auch dann eingehalten werden, wenn die Norm-Abstand des Operators konstant bleibt. $\ell^2$, lass $P_n$ die Verkürzung der ersten $n$ Koordinaten bezeichnen. Für jeden festen $x$ haben wir
$$
\|x-P_nx\|_2^2=\sum_{k=n+1}^{\infty}|x_k|^2\longrightarrow0,
$$
weil die Reihen der Quadratkoordinaten konvergieren. Der Einheitsvektor $e_{n+1}$, dessen einzige nichtzero-Koordinate eine Einheit in Position $n+1$ ist, wird jedoch durch $P_n$ auf Null gemappt. Sein Bild unter $I-P_n$ hat noch die Norm eins. Da die Rückwurfkoordinaten die Norm nicht erhöhen können, kommen wir zu dem Schluss, dass $\|I-P_n\|=1$ für jeden $n$er-Wert. Der Input, der diesen Fehler erreicht, ändert sich mit $n$, während die punktweise Konvergenz einen festen Input betrifft.
:::

## Offene Abbildungen, abgeschlossene Graphen und der Satz von Hahn-Banach

:::teorema{#teoremi-banach titolo="Offene Abbildung und abgeschlossener Graph"}
Ein stetiger und suritiver linearer Operator zwischen Banach ist offen. Wenn es auch injektive ist, ist sein umgekehrter daher stetig. Ein linearer Operator $T:X\to Y$, definiert auf allen Banach $X$ und in einem Banach $Y$, ist stetig, wenn und nur, wenn das Diagramm in $X\times Y$ geschlossen ist. Beide Ergebnisse folgen aus dem Baire-Theorem.

Vollständigkeit und Definitionsmenge des Operators sind zu überprüfende Annahmen erforderlich. Die Ableitung $D:C^1([0,1])\to C([0,1])$ ist für die Norm $\|f\|_\infty+\|f'\|_\infty$ beschränkt, ist jedoch unbeschränkt, wenn nur $\|f\|_\infty$ auf der Definitionsmenge verwendet wird: $f_n(x)=\sin(nx)$ beträgt $\|f_n\|_\infty\le1$ und $\|f_n'\|_\infty=n$.
:::

:::teorema{#hahn-banach titolo="Fortsetzungssatz von Hahn-Banach"}
Wenn $M$ ein Unterraum eines normierten Raumes $X$ und $\ell:M\to\mathbb K$ linear und stetig ist, hat es eine stetige Verlängerung $\widetilde\ell:X\to\mathbb K$ derselben Norm. Insbesondere für jeden $x\ne0$ gibt es $\ell\in X^*$ solcher $\|\ell\|=1$ und $\ell(x)=\|x\|$.

Beginnen Sie mit dem Unterraum, der von $x$ spannt, definieren Sie dort $\ell(\alpha x)=\alpha\|x\|$ und wenden Sie das Theorem an. So trennen stetige lineare Funktionen die Punkte des Raumes.
:::

:::attenzione
Betrachten Sie die gleiche Familie $C^1([0,1])$ mit zwei Regeln. Der Raum mit $\|f\|_\infty+\|f'\|_\infty$ ist vollständig: eine Folge von Cauchy gibt zwei gleichmäßige Grenzwerte $f$ und $g$ der Funktionen und der Ableitungen. Identität $f_n(x)-f_n(0)=\int_0^x f_n'(t)\,dt$ geht an der Grenzwert, also $f'=g$. Mit der einzigen gleichmäßigen Norm ist der Raum unvollständig, wie man sieht, wenn man $|x-\dfrac{1}{2}|$ mit $\sqrt{(x-\dfrac{1}{2})^2+n^{-2}}$ annähert. Die Identität vom ersten Raum zum zweiten ist stetig und zweikugelig, aber ihr umgekehrt ist unbeschränkt: $\sin(nx)$ hat eine gleichmäßige Norm von mehr als eins und eine Norm im ersten Raum von mindestens $n$. Das Theorem des ständigen Umkehrens verlangt, dass auch die Zielmenge vollständig ist.
:::

:::esempio{titolo="Projektion einer offenen Kugel"}
Die Projektion $P(x,y)=x$ ist stetig und surig von $\mathbb R^2$ bis $\mathbb R$. Das Bild des offenen Euclida Balls ist $(-1,1)$. Tatsächlich, wenn $x^2+y^2<1$ dann $|x|<1$, und für jede $|x|<1$ gibt Punkt $(x,0)$ eine Vorbild in den Ball. Generell stellt das Theorem der offenen Anwendung sicher, dass das Bild des Balls eine Null-Umgebung enthält. Wenn der Operator auch injektiv ist, entspricht diese Aufnahme einer Schätzung des Vorbildes je nach Daten, also der Stetigkeit des umgekehrten. Für die geschlossene Grafik wird im Produktbereich gearbeitet: Wenn $x_n\to x$ und $Tx_n\to y$, ist der zu prüfende Zustand $y=Tx$.

::grafico{curve="cos(t),sin(t),0,6.283185" linee="-1,0 1,0" punti="-1,0,vuoto;1,0,vuoto;0.55,0,pieno" segmenti="0.55,0,0.55,0.75" uguale=1 xmin=-1.45 xmax=1.55 ymin=-1.25 ymax=1.25 titolo="Die Projektion der offenen Kreisscheibe auf die horizontale Achse ist das offene Intervall $(-1,1)$"}
:::

:::esempio{titolo="Ein Funktional der Norm eins auf der Diagonalen"}
In $\mathbb R^2$ mit Euclide-Norm sowohl $u=\dfrac{(1,1)}{\sqrt2}$ und $M$ die Linie erzeugt von $u$. Auf $M$ setzt sich $\ell(tu)=t$, die Regel eins. Eine Erweiterung ist $\widetilde\ell(x,y)=\dfrac{x+y}{\sqrt2}$: Cauchy-Schwarz gibt $|\widetilde\ell(v)|\le\|v\|_2$ und Gleichheit gilt in $v=u$. Die Linie der Ebene $\widetilde\ell(v)=1$ berührt den Ball in $u$. Die Berechnung verwendet das auf der Ebene verfügbare Skalierungsprodukt. Das Hahn-Banach-Theorem garantiert die normale Erweiterung auch dann, wenn die Norm nicht von einem kletternden Produkt stammt.

::grafico{curve="cos(t),sin(t),0,6.283185" f="x;sqrt(2)-x" vettori="0,0,0.707107,0.707107,u" uguale=1 xmin=-1.25 xmax=1.8 ymin=-1.25 ymax=1.8 titolo="Die Niveaugerade $x+y=\sqrt2$ berührt den Einheitskreis an der Spitze des Vektors $u$"}
:::

:::osservazione
Um das geschlossene Diagrammtheorem aus dem offenen Mappingtheorem zu entnehmen, ist der Graph $G=\{(x,Tx):x\in X\}$ mit der Produktnorm $\|(x,y)\|=\|x\|_X+\|y\|_Y$ zu betrachten. Der Produktraum ist vollständig, weil eine Cauchy-Folge in beiden Koordinaten Cauchy ist. Wenn $G$ geschlossen ist, dann ist $G$ ebenfalls vollständig. Die Projektion $P:G\to X$ durch $P(x,Tx)=x$ ist stetig, da die Norm der ersten Koordinaten höchstens die Norm des Paares ist. Es ist bijektiv, weil jeder $x$ genau einen Punkt des Graphen bestimmt. Das offene Mapping-Theorem gibt dann Stetigkeit von $P^{-1}$. Die umgekehrte Schätzung kontrolliert $\|x\|_X+\|Tx\|_Y$ mit einem Vielfachen von $\|x\|_X$, also $T$ ist stetig. Umgekehrt, wenn die Paare $(x_n,Tx_n)$ zu $(x,y)$ konvergieren und $T$ stetig ist, dann konvergiert $Tx_n$ auch zu $Tx$. Die Eindeutigkeit der Grenzwert gibt $y=Tx$, also gehört das Paar zum Graphen.
:::

:::esempio{titolo="Verschiedene Fortsetzungen mit derselben Norm"}
Bei $\mathbb R^2$ mit der Norm $\|(x,y)\|_1=|x|+|y|$ nehmen Sie die funktionale $\ell(x,0)=x$ auf der horizontalen Achse. Jede lineare Erweiterung hat die Form $\widetilde\ell_a(x,y)=x+ay$, wobei $a$ der dem Vektor $(0,1)$ zugewiesene Wert ist. Es gilt
$$
|x+ay|\le\max(1,|a|)(|x|+|y|).
$$
Der Betrag der Funktion ist auf $(1,0)$ und auf $(0,1)$ ist es $|a|$. Beide sind Einheitsvektoren, so dass die Norm der Erweiterung genau $\max(1,|a|)$ ist. Die ursprüngliche Norm ist eine und wird für alle $a\in[-1,1]$ erhalten. So erlaubt in diesem Beispiel die Normbeschränkung eine Reihe von Werten auf dem zweiten Standardbasisvektor.
:::

## Kompakte Operatoren und der Satz von Arzelà-Ascoli

:::definizione{#compatti titolo="Kompaktheit und Kriterium von Arzelà-Ascoli"}
Ein linearer Operator ist **kompakte**, wenn er in relativ kompakten Sätzen beschränkte Sätze sendet. Entsprechend haben die Bilder einer beliebigen geschränkten Folge eine konvergente Folge. Beschränkte Operatoren endlichen Ranges sind kompakt. Die Identität auf einem unendlichen Raum der Banach ist nicht kompakt.

Für einen kompakten metrischen Raum $K$ ist eine Familie in $C(K)$ bezüglich der Supremumsnorm genau dann relativ kompakt, wenn sie gleichgradig stetig und punktweise beschränkt ist. Das ist der Satz von **Ascoli-Arzelà**. Der Operator $Tf(x)=\int_0^x f(t)\,dt$ sendet den Ball in gleichmäßig beschränkten Funktionen und mit Lipschitz Konstante auf mehr als $1$, so ist er kompakt. Auf $\ell^2$ ist ein diagonaler $(x_n)\mapsto(a_nx_n)$-Operator kompakt, wenn und nur wenn $a_n\to0$, weil er in der Regel durch die endlichen Schnitte herannaht.
:::


:::esempio{titolo="Gleichmäßige Beschränktheit und Gleichgradigkeit der Stetigkeit getrennt prüfen"}
Die Familie $f_n(x)=x^n$ auf $[0,1]$ ist gleichmäßig durch eine beschränkt. Wäre es relativ kompakt, hätte die Folge eine gleichmäßig konvergente Folgesequenz. Jede Folge hat die gleiche punktweise Grenzwert, Null für $x<1$ und eine bei $x=1$. Dieser Grenzwert ist unstetig, während einen gleichmäßigen Grenzwert der stetigen Funktionen stetig ist. Die Familie ist daher nicht relativ kompakt. Wir können auch den Punkt finden, an dem die Gleichwertigkeit versagt. $x_n=2^{-\dfrac{1}{n}}$ nehmen, haben wir $x_n\to1$, doch $|f_n(1)-f_n(x_n)|=\dfrac{1}{2}$ für jeden $n$.

::grafico{f="x;x^4;x^12" xmin=0 xmax=1 ymin=-0.12 ymax=1.14 titolo="Die Funktionen $x$, $x^4$ und $x^{12}$ bleiben durch eins beschränkt, doch der Anstieg nahe $1$ wird immer steiler"}
:::

::::teorema{#diagonali-compatti titolo="Kriterium für Diagonaloperatoren"}
$(a_n)$ sei eine beschränkte Skalarsequenz und definiere $D:\ell^2\to\ell^2$ durch $(Dx)_n=a_nx_n$. Der Operator $D$ ist kompakt, wenn und nur wenn $a_n\to0$. So gibt die Wahl $a_n=\dfrac{1}{n}$ beispielsweise einem kompakten Operator der Norm einen.

:::dimostrazione
Für die Ausgeglichenheit ungefähr $D$ durch die Beschneidungen $D_N$, die die ersten $N$ Koordinaten von $Dx$ behalten. Jeder $D_N$ ist beschränkt und hat endlichen Rang, so dass er kompakt ist. Für jede $x\in\ell^2$
$$
\|(D-D_N)x\|_2^2
=\sum_{n>N}|a_n|^2|x_n|^2
\le\left(\sup_{n>N}|a_n|\right)^2\|x\|_2^2.
$$
Für $n>N$ hat man auch $\|(D-D_N)e_n\|_2=|a_n|$. Da die Luftfahrtunternehmen $e_n$ Einheit sind, geben die beiden Schätzungen $\|D-D_N\|=\sup_{n>N}|a_n|$. Wenn $a_n\to0$, der Rest neigt zu Null in der Regel. Das Bild des Universalballs unter $D$ ist völlig beschränkt, da für jeden Radius eine endliche Bildabdeckung unter einer ausreichend nahe gelegenen $D_N$ verwendet werden kann. Die Zielmengerung $\ell^2$ ist vollständig, also ist die Schließung dieses Bildes kompakt.

Wenn die Koeffizienten nicht auf Null neigen, gibt es notfalls $\varepsilon>0$ und verschiedene Indizes $n_k$, so dass $|a_{n_k}|\ge\varepsilon$. Die Bilder von zwei der entsprechenden Standardbasisvektoren haben nicht Null-Koordinaten in verschiedenen Positionen, so
$$
\|De_{n_k}-De_{n_j}\|_2
=\sqrt{|a_{n_k}|^2+|a_{n_j}|^2}
\ge\sqrt2\,\varepsilon\qquad(k\ne j).
$$
Die Bilder haben keine Cauchy-Abfolge, obwohl alle Eingabevektoren eine Norm haben. Das schließt Kompaktheit aus.
:::
::::

:::esempio{titolo="Approximation eines Integraloperators durch Operatoren endlichen Ranges"}
Betrachten wir noch einmal $Tf(x)=\int_0^x f(t)\,dt$ auf $C([0,1])$. Für eine ganze Zahl $N\ge1$ wählen Sie die Knoten $t_j=\dfrac{j}{N}$ mit $0\le j\le N$ und definieren $T_N f$ als die stückweise lineare Funktion, die mit $Tf$ an den Knoten übereinstimmt. Der Operator ist linear, weil die Nodalwerte linear vom $f$ abhängen. Seine Bilder gehören zum endlich-dimensionalen Raum stückweiser linearer Funktionen mit diesen Knoten. In jedem Intervall zwischen den Knoten ist der interpolierte Wert eine konvexe Kombination der Endpunktwerte, also $\|T_N f\|_\infty\le\|Tf\|_\infty$.

Für $g=Tf$ gilt $|g(x)-g(y)|\le\|f\|_\infty|x-y|$. Wenn $x=t_j+\dfrac{\theta}{N}$ mit $0\le\theta\le1$, dann
$$
\begin{aligned}
|Tf(x)-T_N f(x)|
&\le (1-\theta)|g(x)-g(t_j)|+\theta|g(x)-g(t_{j+1})|\\[6pt]
&\le\frac{2\theta(1-\theta)}{N}\|f\|_\infty
\le\frac{\|f\|_\infty}{2N}.
\end{aligned}
$$
Die Schätzung ist sowohl im Punkt als auch bei der Wahl des Eingabebereichs gleichmäßig. $T_N$ konvergiert also in der Operatornorm auf $T$. Jeder $T_N$ ist kompakt, weil er beschränkt ist und endlichen Rang hat. Die Normgrenze ist kompakt, weil für jeden positiven Radius, aber klein, das Bild der Einheitskugel mit endlich vielen Kugeln dieses Radius mit einer endlichen Abdeckung für eine ausreichend enge Annäherung abgedeckt werden kann. Die Vollständigkeit der Codomain gibt dann die Kompaktheit des Verschlusses.
:::
