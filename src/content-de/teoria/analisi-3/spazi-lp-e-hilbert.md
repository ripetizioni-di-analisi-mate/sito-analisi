---
titolo: "Lᵖ-Räume und Hilberträume"
sommario: "Integralnormen, Höldersche Ungleichung, Konvergenz in Lᵖ, Skalarprodukt, Projektionen, Orthonormalbasen, Rieszscher Darstellungssatz und schwache Konvergenz."
---

## Lᵖ-Räume

:::definizione{#spazi-lp titolo="Integralnormen und Äquivalenzklassen"}
Auf einem Messraum, für $1\le p<\infty$ definieren
$$
L^p=\{f\text{ messbar}:\int|f|^p\,d\mu<\infty\}\big/\sim,
\qquad \|f\|_p=\left(\int|f|^p\,d\mu\right)^{\frac1p},
$$
wo $f\sim g$ bedeutet Gleichheit fast überall. Die Elemente des Raumes sind daher Äquivalenzklassen von Funktionen. In $L^\infty$ ist die Norm $\operatorname{ess\,sup}|f|$, die Nullmengen außer Acht lässt.

Auf $(0,1)$ gehört die Funktion $x^{-\alpha}$ mit $\alpha>0$ genau dann zu $L^p$, wenn $\alpha p<1$. Das Integral von $x^{-\alpha p}$ konvergiert nämlich nur in diesem Fall.
:::

:::esempio{titolo="Eine isolierte Spitze und das wesentliche Supremum"}
$[0,1]$, $f(x)=x$ für $x\ne\dfrac12$ und $f(\dfrac12)=3$. Der Satz, bei dem $|f|>1$ ein Singleton ist und daher Maß Null hat. Für jeden $0\le a<1$ Satz, bei dem $|f|>a$ das Intervall $(a,1]$ enthält und daher positives Maß hat. Das wesentliche Supremum ist $1$, das punktweise Maximum $3$. Die Klasse von $f$ hat die gleiche Norm wie die Klasse von dem Monomial $x$.

::grafico{linee="0,0 1,1" punti="0.5,0.5,vuoto;0.5,3,pieno;1,1,pieno" segmenti="0,1,1,1" xmin=-0.1 xmax=1.16 ymin=-0.1 ymax=3.4 titolo="Der Punkt auf der Höhe $3$ verändert das punktweise Maximum. Werte zwischen $0$ und $1$ werden auf Mengen positiven Maßes überschritten."}

:::

:::osservazione
Für $p<\infty$ bedeutet die Gleichheit $\|f-g\|_p=0$, dass das Integral von $|f-g|^p$ Null ist. Der Integrand ist nicht negativ, daher hat jeder Satz, auf dem er einen positiven Schwellenwert überschreitet, Maß Null. Die zählbare Einheit der Sätze, die den Schwellenwerten $\dfrac1k$ entsprechen, enthält alle Punkte, wo $f\ne g$ Punkte enthalten. Daher ist der Abstand genau Null, wenn die beiden Funktionen die gleiche Äquivalenzklasse repräsentieren.

Die singuläre Power-Funktion auf $(0,1)$ zeigt, wie der Exponent $p$ bestimmt, welche Spikes integrierbar sind. Für $f(x)=x^{-\dfrac13}$ wächst das integrand definierende $\|f\|_2^2$ wie $x^{-\dfrac23}$ und die Fläche nahe Null ist endlich. Der Integrand, der $\|f\|_3^3$ definiert, wächst stattdessen wie $x^{-1}$ und sein Gebiet ist auseinander. So $f\in L^2(0,1)$ aber $f\notin L^3(0,1)$.

::grafico{f="x^(-2/3);1/x" xmin=0.035 xmax=1.1 ymin=0 ymax=9 legenda="|f|^2;|f|^3" titolo="Beide Kurven steigen bei Annäherung an null an. Beim kritischen Exponenten $p=3$ zeigt die logarithmische Stammfunktion, dass das Integral divergiert."}

:::

:::esempio{titolo="Eine Funktion mit zwei Werten"}
$A$ und $B$ werden mit $\mu(A)=1$ und $\mu(B)=4$ messbare Mengen disjunkt. Die Funktion $f=3\mathbf1_A-\mathbf1_B$ entspricht drei auf dem ersten Satz und minus einer auf dem zweiten. Da die Norm den Betrag verwendet, addieren die beiden Beiträge. Das ergibt $\|f\|_1=7$, während $\|f\|_2^2=9+4=13$. Die wesentliche Überlagerungsnorm wird durch den größten Betrag bestimmt, der auf einer Reihe positiver Maßwerte erreicht wurde, also $\|f\|_\infty=3$. Die Maße von $A$ und $B$ treten mit endlichem Exponenten in die Normen ein und bestimmen, welche Ebenen zum wesentlichen Supremum beitragen.
:::

:::attenzione
Die Bedingung $p\geq1$ dient der dreieckigen Ungleichung. Bei $p=\dfrac12$ und zwei Indikatoren $f$ und $g$ von nicht miteinander verbundenen Messsätzen ist für jede Funktion eine Angabe $\left(\int |f|^{\frac12}\,d\mu\right)^2$ gültig. Die Summe ist vier wert, weil sein Betrag ist eins von einem Satz von zwei. Der Ausdruck für die Summe übersteigt somit die Summe der beiden Werte. Die gleiche Formel mit weniger Exponent als einer definiert eine Menge, die im Allgemeinen keine Norm ist.
:::

## Die Ungleichungen von Hölder und Minkowski

::::teorema{#holder titolo="Integralungleichungen und Vollständigkeit"}
Für $f\in L^p$ und $g\in L^q$, mit $1\le p,q\le\infty$ und $\dfrac1p+\dfrac1q=1$, haben wir
$$
\int|fg|\,d\mu\le\|f\|_p\|g\|_q.
$$
Für $p=q=2$ ist dies die Cauchy-Schwarze Ungleichung. Minkowskis Ungleichung gibt $\|f+g\|_p\le\|f\|_p+\|g\|_p$. Alle $L^p$, für $1\le p\le\infty$ ist abgeschlossen.

So sorgt beispielsweise Hölders Ungleichung dafür, dass das Produkt aus zwei Elementen von $L^2$ integral ist. Vollständigkeit garantiert, dass die Normgrenze einer Cauchy-Folge zum gleichen Raum gehört.

:::dimostrazione
Um Hölders Ungleichung für $1<p<\infty$ zu beweisen, normalisieren Sie die Faktoren, so dass ihre jeweiligen Befugnisse jeweils einen integralen haben. Wenn $\|f\|_p$ oder $\|g\|_q$ Null ist, verschwindet der entsprechende Faktor fast überall und die Gleichheit hält. Andernfalls, $a=\dfrac{|f|}{\|f\|_p}$ und $b=\dfrac{|g|}{\|g\|_q}$. Wenden Sie Youngs Ungleichung an und integrieren Sie.
$$
\begin{aligned}
\int ab\,d\mu
&\le \int\left(\frac{a^p}{p}+\frac{b^q}{q}\right)d\mu \\[5pt]
&= \frac{1}{p}+\frac{1}{q} \\[5pt]
&=1.
\end{aligned}
$$
Die Multiplikation um $\|f\|_p\|g\|_q$ gibt die Schätzung an. Für $p=1$ und $q=\infty$ ist die Ungleichung $|fg|\le |f|\|g\|_\infty$ integriert, die fast überall hält. Die Sache $p=\infty$ folgt durch Vertauschen von $f$ und $g$. Hölders Ungleichung ergibt Minkowskis Ungleichung, indem er die beiden Produkte in der nachstehenden Argumentation für die Norm einer Summe bundet. Um die Vollständigkeit zu beweisen, extrahieren Sie eine Folgefolge, für die die Normen der aufeinander folgenden Unterschiede summierbar sind.
:::
::::

:::esempio{titolo="Integrierbarkeit eines Produkts mithilfe konjugierter Exponenten"}
Auf $(0,1)$ gehört die Funktion $x^{-\dfrac14}$ zu $L^2$, da ihr Quadrat $x^{-\dfrac12}$ ist und integral $2$ hat. Die Funktion $x$ gehört ebenfalls zu $L^2$ und hat die Norm $\dfrac1{\sqrt3}$. Cauchy-Schwarz gibt daher $\int_0^1 x^{-\dfrac14}x\,dx\le\sqrt{\dfrac23}$. Direkte Berechnung ergibt $\dfrac47$. Die Ungleichung garantiert, dass das Produkt aus zwei Elementen von $L^2$ $L^1$ gehört, auch wenn wir die beiden Normen schätzen, ohne eine Stammfunktion des Produkts zu kennen.
:::

:::osservazione{titolo="Normierung und Gleichheit in der Hölder-Ungleichung"}
Für Konjugat $1<p,q<\infty$ und positive Normen ergibt sich die Gleichstellungsbedingung in Hölders Ungleichung aus Youngs Ungleichung für die normalisierten Faktoren $a=\dfrac{|f|}{\|f\|_p}$ und $b=\dfrac{|g|}{\|g\|_q}$. Gleichheit im Punkt ist beschränkt, wenn $a^p=b^q$. Da der Unterschied zwischen den beiden Seiten nicht negativ ist, erfordert die Gleichheit nach der Integration, dass der Unterschied fast überall verschwindet. Wenn also beide Normen positiv sind, ist Hölders Ungleichung eine Gleichheit, gerade wenn die beiden normalisierten Potenzen fast überall übereinstimmen. $(0,1)$, für $p=3$ und $q=\dfrac32$, $f(x)=x$ und $g(x)=x^2$. Beide Potenzen entsprechen $x^3$ und das Integral des Produkts ist $\dfrac14$, gleich dem Produkt der Normen.
:::

:::osservazione
$f,g\in L^p$ mit $1<p<\infty$. Da $|f+g|^p\le 2^{p-1}(|f|^p+|g|^p)$ gehört die Summe zu $L^p$. $|f+g|\le |f|+|g|$ durch $|f+g|^{p-1}$ multiplizieren und integrieren. Wenden Sie Hölders Ungleichung auf die beiden Produkte rechts an. Der gemeinsame Faktor hat Norm $\big\||f+g|^{p-1}\big\|_q=\|f+g\|_p^{p-1}$, weil $(p-1)q=p$. Wenn $\|f+g\|_p>0$, Teilung durch diesen Faktor gibt die Dreiecksungleichung. Wenn die Norm Null ist, folgt die Ungleichung aus der Nichtnegativität der rechten Seite.

Bei zweikomponentigen Vektoren mit Zählmaß ist die Einheitskugel für die $L^p$ Norm ein Diamant für $p=1$, eine Scheibe für $p=2$ und ein Quadrat für $p=\infty$. Die verschiedenen Unit-Kugeln erklären, warum die gleiche Vektor-Summe unterschiedliche Längen in verschiedenen Normen haben kann.

::grafico{curve="cos(t),sin(t),0,6.283185307179586" linee="1,0 0,1 -1,0 0,-1 1,0;-1,-1 1,-1 1,1 -1,1 -1,-1" xmin=-1.28 xmax=1.28 ymin=-1.28 ymax=1.28 uguale=1 titolo="Ränder der Einheitskugeln in $\mathbb R^2$. Die Raute gehört zu $p=1$, der Kreis zu $p=2$ und das Quadrat zu $p=\infty$."}

:::

:::osservazione
Um die Vollständigkeit zu beweisen, beginnen Sie mit einer Cauchy-Folge in $L^p$, mit $p<\infty$ und extrahieren Sie Terme $g_k$, so dass $\|g_{k+1}-g_k\|_p\le 2^{-k}$. Durch Minkowskis Ungleichung haben die Teilsummen der absoluten Unterschiede gleichmäßig Grenzwerte gesetzt. Die Anwendung der monotonen Konvergenz auf ihre $p$. Potenzen zeigt, dass die unendliche Summe der absoluten Unterschiede auch zu $L^p$ gehört. Diese Summe ist daher fast überall endlich, so dass $g_k$ punktweise außerhalb einer Nullmenge zusammenläuft. Sein Grenzwert $g$ erfüllt $|g-g_k|\le\sum_{j\ge k}|g_{j+1}-g_j|$. Minkowskis Ungleichung wieder auf die endlichen Summen anwenden und an der Grenzwert überschreiten gibt $\|g-g_k\|_p\le\sum_{j\ge k}2^{-j}$. Die gesamte Folge konvergiert in der Norm an denselben Grenzwert, weil es Cauchy ist.

Für $p=\infty$ erfüllen die Unterschiede die gleichen gleichmäßigen Grenzwerte außerhalb eines Nullmengees für jedes $k$. Die Vereinigung dieser Nullmengen hat noch Maß Null. Auf seiner Ergänzung halten die Grenzwerte gleichzeitig und die Folge konvergiert gleichmäßig. Der Grenzwert definiert eine Klasse in $L^\infty$, und die Reihenfolge konvergiert in der wesentlichen Supremumsnorm.
:::

## Inklusionen und Konvergenzarten

::::teorema{#convergenze-lp titolo="Inklusionen auf Räumen mit endlichem Maß"}
Wenn $\mu(X)<\infty$ und $1\le p<q\le\infty$ dann
$$
L^q\subseteq L^p,\qquad
\|f\|_p\le\mu(X)^{\frac1p-\frac1q}\|f\|_q.
$$
Zum Beispiel gibt die Schätzung auf einem Raum von Maß einen $\|f\|_1\le \|f\|_2$ an. Auf unendlichen Messräumen muss diese Einfügung nicht halten.

Für $p<\infty$ bedeutet Konvergenz in der $L^p$ Norm eine Konvergenz in Maß seit $\mu\{|f_n-f|>\varepsilon\}\le\dfrac{\|f_n-f\|_p^p}{\varepsilon^p}$, und es gibt eine Folge, die fast überall zusammenläuft.

:::dimostrazione
Um die Einbeziehung zu beweisen, schätzen Sie das Integral von $|f|^p$. Für $p<q<\infty$ die Ungleichung von Hölder mit den Exponenten $\dfrac qp$ und $\dfrac q{q-p}$ anwenden. Die benötigte Potenz des ersten Faktors $|f|^p$ ist Integrierbar, weil $f\in L^q$ und die benötigte Potenz der Konstante $1$ Integrierbar ist, weil $\mu(X)<\infty$. Folgen
$$
\begin{aligned}
\int_X |f|^p\,d\mu
 &\le \left(\int_X |f|^q\,d\mu\right)^{\frac pq}
      \left(\int_X 1\,d\mu\right)^{1-\frac pq} \\[5pt]
 &=\|f\|_q^p\,\mu(X)^{1-\frac pq}.
\end{aligned}
$$
Die rechte Seite ist endlich, also $f\in L^p$. Die $p$. Wurzel zu nehmen, gibt die Normschätzung an. Für $q=\infty$ ist die Ungleichung $|f|^p\le\|f\|_\infty^p$ integriert, die fast überall hält. Markovs Ungleichung gibt Konvergenz im Maß. Um eine nahezu überall geltende Grenzwert zu erreichen, wählen Sie eine Folge, für die die Maße der Ausnahmesätze summierbar sind.
:::
::::

:::esempio{titolo="Das Gesamtmaß beim Normvergleich"}
Bei $(0,2)$ mit Lebesgue-Messung hat die konstante Funktion $f=4$ $\|f\|_1=8$ und $\|f\|_2=4\sqrt2$. Hier ist die Norm mit dem kleineren Exponenten größer. Hölders Ungleichung ergibt $\|f\|_1\leq\sqrt2\|f\|_2$, und Gleichheit zeigt, dass Faktor $\sqrt2$ für eine für jede Funktion gültige Grenzwert benötigt wird. Wenn $\mu(X)$ positiv ist, können wir das Maß durch $\mu(X)$ teilen. Der resultierende Raum hat Maß eins, und der Faktor in der Schätzung wird eins. Mit dem normalisierten Maß lautet der Vergleich daher $\|f\|_p\leq\|f\|_q$.
:::

:::esempio{titolo="Konzentrierte Funktionenfolgen"}
für $f_n=n^\alpha\mathbf1_{(0,\dfrac1n)}$,
$$
\|f_n\|_p^p=n^{\alpha p-1},\qquad
\|f_n\|_p=n^{\alpha-\frac1p}.
$$
Somit hält Konvergenz auf Null in $L^p$, wenn und nur wenn $\alpha<\dfrac1p$. Für $\alpha=\dfrac1p$ bleibt die Norm $1$, während der punktweise Grenzwert auf $(0,1)$ Null ist.
:::

:::osservazione
Die Schätzung der Konvergenz in Maß folgt durch Integration $|f_n-f|^p$ gegenüber dem Satz, bei dem die absolute Differenz $\varepsilon$ übersteigt. Dort ist der Integrand mindestens $\varepsilon^p$. Um eine fast überall konvergierende Folge zu extrahieren, wählen Sie Indizes $n_k$ so, dass das Maß von $\{|f_{n_k}-f|>2^{-k}\}$ weniger als $2^{-k}$ ist. Die Vereinigung der Sätze mit $k\ge K$ hat dann Maß höchstens $\sum_{k\ge K}2^{-k}$, das neigt zu Null, wenn $K$ steigt. Fast jeder Punkt gehört nur endlich zu vielen dieser Sätze, so dass der Unterschied neigt zu Null an diesem Punkt.
:::

:::esempio{titolo="Indikatorfunktionen dyadischer Intervalle"}
Zunächst die Indikatoren der beiden Hälften von $[0,1)$, dann die Indikatoren der vier Viertel, und so weiter. Bei der Ebene $k$ hat jedes Intervall Maß $2^{-k}$ und sein Indikator hat die Norm $2^{-\dfrac kp}$, so dass die gesamte Folge neigt zu Null in $L^p$ für $p<\infty$. Jede $x\in[0,1)$ liegt in genau einem Intervall auf jeder Ebene. Der entsprechende Indikator entspricht dem einen, während die anderen auf dieser Ebene gleich Null sind. So gibt es an jedem Punkt unendlich viele Nullen und unendlich viele, also gibt es keine punktweise Grenzwert.

::grafico{linee="0,1 0.5,1;0.5,1.25 1,1.25;0,2 0.25,2;0.25,2.2 0.5,2.2;0.5,2.4 0.75,2.4;0.75,2.6 1,2.6" segmenti="0.65,0,0.65,2.8" punti="0.65,1.25,pieno;0.65,2.4,pieno" etichette="0.7,0.46,x = 0,65" xmin=-0.12 xmax=1.2 ymin=-0.1 ymax=3.05 titolo="Die Strecken stellen die Träger der ersten beiden Stufen dar. Der fest gewählte Punkt liegt auf jeder Stufe in genau einem Träger."}

:::

:::teorema{#stima-convergenza-misura titolo="Konvergenz nach Maß bei beschränkten Funktionen"}
Lass $X$ endliche Maß haben. Angenommen $f_n\to f$ in Maß und sowohl $|f_n|$ und $|f|$ sind fast überall durch die gleiche Konstante $M$ beschränkt. $f_n\to f$ in $L^p$ für jeden $1\leq p<\infty$.

Um die Norm zu schätzen, setzen Sie einen Schwellenwert $\varepsilon>0$ fest. Bei der Einstellung, bei der die absolute Differenz den Schwellenwert überschreitet, verwenden Sie die obere Schranke $2M$. Auf der Ergänzung, verwenden Sie $\varepsilon$. Den ersten Satz $E_n$ nennend, erhalten wir
$$
\|f_n-f\|_p^p\leq (2M)^p\mu(E_n)+\varepsilon^p\mu(X).
$$
Das erste Glied neigt zu Null durch Konvergenz in Maß. Da die Gesamtgröße endlich ist, kann das zweite Glied durch die Wahl von $\varepsilon$ ausreichend klein gemacht werden. So wird z.B. bei $(0,1)$ die Funktion $\mathbf1_{(0,\dfrac1n)}$ in Beträgen durch einen beschränkt und konvergiert im Maß auf Null. Die direkte Berechnung ergibt $\|f_n\|_p=n^{-\dfrac1p}$, was die Schlussfolgerung bestätigt.
:::

:::attenzione
Die Endgültigkeit des Maßes wird zur Schätzung des Beitrags unterhalb der Schwelle verwendet. Auf $\mathbb R$, nehmen Sie $f_n=\dfrac1n\mathbf1_{(0,n)}$. Für jeden positiven Schwellenwert ist der Wert, bei dem der Absolutwert überschritten wird, für alle ausreichend großen $n$ leer. Die Funktionen konvergieren daher im Maß bis Null und sind gleichmäßig beschränkt. In $L^1$, jedoch, die Basis der Länge $n$ kompensiert die Höhe $\dfrac1n$, so bleibt die Norm eine. Für $p>1$ entspricht die Norm $n^{\frac1p-1}$ und neigt zu Null.
:::

:::attenzione
Auf einer unendlichen Maß-Definitionsmenge können die Einschlüsse in beide Richtungen fehlschlagen. $(1,\infty)$, $x^{-\dfrac34}$ gehört zu $L^2$, aber nicht zu $L^1$. Auf $(0,\infty)$ gehört die Funktion $x^{-\dfrac34}\mathbf1_{(0,1)}$ zu $L^1$, nicht aber zu $L^2$. Im ersten Fall ist das Verhalten bei Unendlichkeit entscheidend. In der zweiten ist es Integrierbarkeit nahe dem Ursprung.
:::

## Hilberträume

:::definizione{#hilbert titolo="Skalarprodukt und Vollständigkeit"}
Ein komplexes Skalieren Produkt ist linear im ersten Argument, konjugiert-linear in der zweiten, hermitischen und als positiv definiert. Es induziert $\|x\|=\sqrt{\langle x,x\rangle}$. Ein vollständiger Raum für diese Norm ist ein **Hilbert** Raum.

$L^2$ haben wir $\langle f,g\rangle=\int f\overline g\,d\mu$ und $\ell^2$ $\langle x,y\rangle=\sum_nx_n\overline{y_n}$ gesetzt. Die Cauchy-Schwarz-Ungleichung hält, ebenso die Parallelogramm-Identität
$$
\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2.
$$
Letzteres charakterisiert Normen, die von einem Skalarprodukt stammen.
:::

:::esempio{titolo="Parallelogrammgleichung und quadratischer Fall"}
$\mathbb R^2$ mit der Euklidischen Norm, $u=(2,0)$ und $v=(1,2)$ nehmen. Es ist $\|u+v\|^2=13$ und $\|u-v\|^2=5$. Ihre Summe ist $18$, was $2\|u\|^2+2\|v\|^2=2\cdot4+2\cdot5$ entspricht. Tatsächlich werden die beiden Diagonalen des Parallelogramms bis zur Orientierung durch $u+v$ und $u-v$ dargestellt.

::grafico{vettori="0,0,2,0,u;0,0,1,2,v" linee="0,0 2,0 3,2 1,2 0,0;0,0 3,2;1,2 2,0" punti="3,2,pieno" xmin=-0.35 xmax=3.55 ymin=-0.42 ymax=2.52 uguale=1 titolo="Die Diagonalvektoren sind $u+v$ und $u-v$. Die Identität betrifft die Quadrate ihrer Längen."}

Die Norm $\ell^1$ für $u=(1,0)$ und $v=(0,1)$ ergibt $\|u+v\|_1^2+\|u-v\|_1^2=8$ und $2\|u\|_1^2+2\|v\|_1^2=4$. Da jede Skalarproduktnorm die Parallelogrammidentität erfüllt, kann diese Norm nicht von einem Skalarprodukt stammen.
:::

:::osservazione{titolo="Vom Normquadrat zum Skalarprodukt"}
Die Norm eines Hilbert-Raumes bestimmt auch sein Skalarprodukt. Wenn wir die Quadratnormen von $\|u+v\|$ und $\|u-v\|$ erweitern und den Unterschied nehmen, stornieren die Terme, die die einzelnen Quadratnormen betreffen. Der Unterschied, der bleibt, ist viermal der Realteil von $\langle u,v\rangle$. In einem reellen Raum bestimmt das das Skalarprodukt. In einem komplexen Raum, mit dem ersten Argument als linear, $\langle u,iv\rangle=-i\langle u,v\rangle$. Der eigentliche Teil des zweiten Skalarprodukts ist somit der Imaginärteil des ersten. Daher gilt
$$
\begin{aligned}
\operatorname{Re}\langle u,v\rangle
 &=\frac{\|u+v\|^2-\|u-v\|^2}{4},\\[6pt]
\operatorname{Im}\langle u,v\rangle
 &=\frac{\|u+iv\|^2-\|u-iv\|^2}{4}.
\end{aligned}
$$
Im Fall $H=\mathbb C$, mit $u=1$ und $v=i$, sind die ersten beiden Quadratnormen zwei. Die anderen beiden sind null und vier, seit $iv=-1$. Die Formeln geben $\langle 1,i\rangle=-i$, in Übereinstimmung mit Konjugation im zweiten Argument.
:::

## Orthogonale Projektion

::::teorema{#proiezione titolo="Beste Approximation in einem abgeschlossenen Unterraum"}
Wenn $M$ ein geschlossener linearer Unterraum eines Hilbert-Raums $H$ ist, dann gibt es für jeden $x\in H$ einen einzigartigen $p\in M$ Minimierungs-$\|x-p\|$. Es ist gekennzeichnet durch $x-p\perp M$. Für eine endliche orthonormale Basis $(e_j)$ von $M$,
$$
P_Mx=\sum_j\langle x,e_j\rangle e_j.
$$

:::dimostrazione
Die Parallelogramm-Identität zeigt, dass eine Minimierungssequenz Cauchy ist. Vollständigkeit und Geschlossenheit geben einen Grenzwert $p\in M$. Die Minimierung von $\|x-p-ty\|^2$ für $y\in M$ und reell $t$ und auch für rein imaginäre Werte, wenn $H$ komplex ist, gibt Orthogonalität. Schließlich
$$
\|x-y\|^2=\|x-p\|^2+\|p-y\|^2
$$
gibt Minimalität und Eindeutigkeit.
:::
::::

:::esempio{titolo="Approximation durch eine Konstante"}
$L^2(0,1)$ ist die Projektion von $x$ auf die Konstanten die mittlere $\dfrac12$. Der minimale Quadratfehler ist $\int_0^1(x-\dfrac12)^2\,dx=\dfrac1{12}$.
:::

:::esempio{titolo="Wie der Restvektor den minimalen Fehler bestimmt"}
$\mathbb R^2$, für $x=(3,2)$ und $M=\operatorname{span}(1,0)$ haben wir $p=(3,0)$. Für einen weiteren Kandidaten $q=(1,0)$ ist das Segment von $x$ bis $q$ die Hypotenuse des Dreiecks mit Beinen $x-p$ und $p-q$. Die Länge der Quadrate beträgt $8$, während die Reste der Orthogonal mit der Länge $4$ quadriert sind. Die Pythagoreische Identität isoliert den zusätzlichen Fehler, der durch die Bewegung entlang des Unterraums entsteht.

::grafico{vettori="0,0,3,2,x" linee="1,0 3,0 3,2 1,0;2.78,0 2.78,0.22 3,0.22" punti="1,0,pieno,q;3,0,pieno,p" xmin=-0.2 xmax=3.65 ymin=-0.42 ymax=2.6 uguale=1 titolo="Das Residuum $x-p$ steht senkrecht auf $M$. Die schräge Strecke von $q$ nach $x$ ist länger als das Residuum."}

Für die Annäherung einer reellen Funktion $f\in L^2(a,b)$ mit einer Konstante, mit $a<b$, ist der Rechtschreibzustand $\int_a^b(f-c)\,dx=0$. Die beste Konstante ist also $\dfrac1{b-a}\int_a^b f(x)\,dx$. Die positiven und negativen Teile des Residuums haben gleich große Integralwerte, während der quadratische Fehler das Restquadrat verwendet und positiv ist, außer wenn $f$ fast überall konstant ist.

::grafico{f="x;0.5" area="0.5;x;0;0.5|x;0.5;0.5;1" punti="0.5,0.5,pieno" xmin=0 xmax=1.12 ymin=0 ymax=1.14 legenda="x;\frac12" titolo="Beim Residuum $x-\dfrac12$ heben sich die Flächen mit entgegengesetzten Vorzeichen auf. Das Integral über das Quadrat des Residuums beträgt $\dfrac1{12}$."}

:::

:::osservazione
Im Beweis des Projektionssatzes, lassen $d$ das Infimum der Entfernungen bezeichnen, und nehmen zwei Terme $p_j,p_k$ einer Minimierungssequenz. Ihr Mittelpunkt liegt auch in $M$ und seine Entfernung von $x$ beträgt mindestens $d$. Durch die Parallelogramm-Identität,
$$
\|p_j-p_k\|^2
=2\|x-p_j\|^2+2\|x-p_k\|^2-4\left\|x-\dfrac{p_j+p_k}{2}\right\|^2
\le 2\|x-p_j\|^2+2\|x-p_k\|^2-4d^2.
$$
Das rechte Mitglied neigt zu Null. Die Reihenfolge konvergiert in $H$ und der Grenzwert gehört zu $M$, weil der Unterraum geschlossen ist. Die Schließung ist notwendig: in $\ell^2$ ist der Unterraum der Folgen mit endlichem Träger dicht, so dass der Abstand von $(2^{-n})_{n\ge1}$ von ihm Null ist. Der Vektor hat jedoch unendliche Komponenten, die nicht ungültig sind, und keine Folge mit Endträgern erreicht den Nullabstand.
:::

:::esempio{titolo="Affine Approximation mit nicht orthogonalen Erzeugern"}
Wir suchen die Projektion von $x^2$ auf den Unterraum, der $1$ und $x$ in $L^2(0,1)$ umfasst. Der Kandidat hat das Formular $a+bx$. Die Generatoren haben ein Skalarprodukt $\dfrac12$, so dass ihre Koeffizienten zusammen bestimmt werden müssen. Der Rest muss für beide Generatoren orthogonal sein. Die Integration des Rests und seines Erzeugnisses mit $x$ ergibt
$$
\begin{cases}
a+\dfrac b2=\dfrac13,\\[5pt]
\dfrac a2+\dfrac b3=\dfrac14.
\end{cases}
$$
Die Subtraktion der Hälfte der ersten Gleichung von der zweiten ergibt $\dfrac b{12}=\dfrac1{12}$. Also $b=1$ und $a=-\dfrac16$. Der Rest ist $r(x)=x^2-x+\dfrac16$. Da die Projektion im Unterraum liegt und der Rest orthogonal ist, wird der Quadratabstand durch Subtraktion von $\int_0^1(x-\dfrac16)^2\,dx=\dfrac7{36}$ von $\int_0^1x^4\,dx=\dfrac15$ erreicht. Man erhält $\|r\|_2^2=\dfrac1{180}$. Andere Generatoren geben den gleichen Systemtyp an, wobei die Skalarprodukte der gewählten Funktionen die entsprechenden Einträge enthalten.
:::

## Orthonormalbasen und Parsevalsche Gleichung

:::richiamo{titolo="Projektion auf einen abgeschlossenen Unterraum"}
$H$ sei ein Hilbert-Raum und $M$ ein geschlossener linearer Unterraum. Für jeden $x\in H$ gibt es ein einzigartiges $p\in M$ so dass $x-p\perp M$.
:::

::::teorema{#basi-hilbert titolo="Besselsche Ungleichung und Parsevalsche Gleichung"}
Für ein orthonormales System $(e_n)$, Bessels Ungleichung besagt, dass $\sum_n|\langle x,e_n\rangle|^2\le\|x\|^2$. Wenn seine lineare lineare Hülle dicht ist, ist das System eine orthonormale Basis und
$$
x=\sum_n\langle x,e_n\rangle e_n\quad\text{in der Norm},\qquad
\|x\|^2=\sum_n|\langle x,e_n\rangle|^2.
$$
Die zweite Identität ist Parseval. Jeder Hilbert, der getrennt werden kann, hat eine endliche oder nummerierbare Orthonormalbasis. In $L^2(-\pi,\pi)$ bilden die Funktionen $\dfrac{e^{inx}}{\sqrt{2\pi}}$, mit $n\in\mathbb Z$ eine orthonormale Basis, so dass die Konvergenz in der Fourierreihe erreicht wird.

:::dimostrazione
Berechnet die Norm des Rests nach dem Erhalt endlich viele Koeffizienten. Der Unterraum $M_N$ erzeugt von $e_1,\ldots,e_N$ hat endliche Größe und ist geschlossen, so dass das Projektionstheorem gilt. Die Projektion ist die Summe der ersten $N$ Koeffizienten, die jeweils ihren Vektoren malen. Durch Orthonormalität entspricht die Quadratnorm dieser Summe der Summe der Quadratabsolutwerte der Koeffizienten. Da der Rest orthogonal bis $M_N$ ist, gibt die Pythagoreische Identität
$$
\left\|x-\sum_{n=1}^N\langle x,e_n\rangle e_n\right\|^2
=\|x\|^2-\sum_{n=1}^N|\langle x,e_n\rangle|^2.
$$
Die linke Seite ist nicht negativ, so dass die Teilsummen der Quadratkoeffizientengrößen oben durch $\|x\|^2$ beschränkt werden. Der Grenzwert zu nehmen, gibt Bessels Ungleichung. Wenn das System vollständig ist, gibt es für jeden $\varepsilon>0$ eine endliche lineare Kombination seiner Vektoren, deren Abstand von $x$ weniger als $\varepsilon$ ist. Diese Kombination gehört zu $M_N$ für alle ausreichend großen $N$. Da die Projektion den Abstand minimiert, neigt der Rest in der Norm zu Null. Der Grenzwert in der Identität zu überschreiten, gibt Parsevals Identität.
:::
::::

:::esempio{titolo="Eine unvollständige trigonometrische Projektion"}
In $L^2(-\pi,\pi)$, betrachten $f(t)=\cos t+\dfrac12\cos(2t)$. Die beiden Kosinus sind orthogonal und haben die Quadratnorm $\pi$. Die Projektion auf den von $\cos t$ überspannten Unterraum ist $\cos t$. Der Quadratfehler ist $\dfrac{\pi}{4}$, der durch den zweiten Modus beigetragen wird. Sobald $\cos(2t)$ dem Unterraum hinzugefügt wird, entspricht die Projektion der Funktion selbst.

::grafico{f="cos(x)+cos(2*x)/2;cos(x)" xmin=-3.15 xmax=3.15 ymin=-1.1 ymax=1.62 legenda="f;\cos x" titolo="Die Projektion erhält die erste Harmonische. Die Differenz ist die zweite Harmonische mit Amplitude $\dfrac12$."}

:::

:::esempio{titolo="Erhaltene Energie und Abschneidefehler"}
In $\ell^2$, betrachten Sie die Folge $u_n=2^{-n}$ für $n\geq1$. Seine Quadratnorm ist die Summe der geometrischen Reihe $\sum_{n\geq1}4^{-n}$ und entspricht $\dfrac13$. Die Projektion auf die ersten drei Standardbasisvektoren behält die Komponenten $\dfrac12$, $\dfrac14$ und $\dfrac18$. Um den Quadratabstand zu finden, summieren Sie die Quadrate der Komponenten aus Index $n=4$ weiter. Das erste Glied des Restes ist $4^{-4}$ und das übliche Verhältnis ist $\dfrac14$, also ist die Summe $\dfrac1{192}$.

In diesem Beispiel wird der Fehler berechnet, ohne die gesamte Reihe erneut hinzuzufügen. Nach den ersten $N$ Termen ist die Entfernung $\dfrac{2^{-N}}{\sqrt3}$. Eine weitere Komponente ist halbiert, da auch die erste Komponente, die nicht enthalten ist, halbiert und die Form des Restes geometrischer bleibt. Bei einer Folge mit einem anderen Verlauf bleibt die Projektionsmethode gültig, während die Geschwindigkeit von der Summe der ausgeschlossenen Koeffizienten abhängt.
:::

## Rieszscher Darstellungssatz und schwache Konvergenz

::::teorema{#riesz-debole titolo="Funktionale und schwache Konvergenz"}
$H$ sei ein Hilbert-Raum über dem Skalarfeld $\mathbb K$. Für jeden stetigen linearen Funktions $\ell:H\to\mathbb K$ gibt es ein einzigartiges $y\in H$ wie $\ell(x)=\langle x,y\rangle$ und $\|\ell\|=\|y\|$. Das ist das Riesz-Darstellungstheorem. Für $\ell(f)=\int_0^1f(x)x\,dx$ ist der repräsentative Vektor $y(x)=x$ und die Norm $\dfrac1{\sqrt3}$.

Wir schreiben $x_n\rightharpoonup x$, wenn $\langle x_n,y\rangle\to\langle x,y\rangle$ für jeden $y\in H$. Durch die Ungleichung Bessels konvergiert eine orthonormale Folge schwach auf Null, obwohl sie konstante Norm $1$ hat. Schwache Konvergenz zusammen mit $\|x_n\|\to\|x\|$ impliziert die Normkonvergenz, wie folgt durch die Erweiterung des Quadrats von $\|x_n-x\|$.

:::dimostrazione
Um den repräsentativen Vektor zu konstruieren, isolieren Sie die Komponente orthogonal mit dem Kern des Funktionsapparats. Wenn $\ell=0$, nehmen Sie $y=0$. Wenn $\ell\ne0$, wählen Sie $v$ mit $\ell(v)\ne0$. Der Kern $K=\ker\ell$ wird durch Stetigkeit geschlossen, so dass wir $v$ auf $K$ projizieren können. Der Rest $u=v-P_Kv$ ist orthogonal bis $K$ und erfüllt $\ell(u)=\ell(v)\ne0$.

Für jeden $x$ gehört der Vektor $x-\dfrac{\ell(x)}{\ell(u)}u$ zu $K$. Sein Produkt mit $u$ zu klettern ist also null. Die
$$
\ell(x)=\frac{\ell(u)}{\|u\|^2}\langle x,u\rangle
       =\left\langle x,\frac{\overline{\ell(u)}}{\|u\|^2}u\right\rangle.
$$
Im letzten Schritt wird im zweiten Argument Konjugation verwendet. Wenn zwei Vektoren $\ell$ repräsentieren, hat ihr Unterschied mit jedem $x$ Null-Skalarprodukt. Der Unterschied selbst als Testvektor zu nehmen, zeigt, dass seine Norm Null ist. Der repräsentative Vektor ist daher einzigartig. Cauchy-Schwarz gibt $\|\ell\|\le\|y\|$, und wenn $y\ne0$, der Vektor $\dfrac{y}{\|y\|}$ erreicht Gleichheit. Für $y=0$ sind beide Normen gleich Null.
:::
::::

:::osservazione
Das Riesz-Darstellungstheorem erlaubt uns, eine Operatornorm aus einer Vektornorm zu berechnen. Für jeden Einheitsvektor $x$ gibt Cauchy-Schwarz $|\ell(x)|\le\|y\|$ an. Wenn $y\ne0$, unter $x=\dfrac{y}{\|y\|}$ gibt Gleichheit. Im komplexen Fall spielt die Position der Konjugation eine Rolle. Mit der hier verwendeten Konvention hat der funktionale $f\mapsto\int f h$ Vektor $\overline h$, während der funktionale $f\mapsto\int f\overline h$ Vektor $h$ repräsentiert.
:::

:::esempio{titolo="Skalarprodukt mit einem Testvektor und Norm"}
$\ell^2$ wählen $y=(1,\dfrac12,\dfrac13,\ldots)$ und lassen $e_n$ der Vektor sein, dessen einzige nicht Nullkomponente eine in Position $n$ ist. Es gilt $\langle e_n,y\rangle=\dfrac1n$. Für jeden Testvektor $z\in\ell^2$ neigen seine Komponenten $z_n$ zu Null, weil ihre Quadratabsolutwerte eine konvergente Reihe bilden. $\langle e_n,z\rangle\to0$, also kollidiert $e_n$ schwach auf Null. Doch jeder $\|e_n\|$ gleicht einem.

::grafico{punti="1,1,pieno;2,0.5,pieno;3,0.3333333333333333,pieno;4,0.25,pieno;5,0.2,pieno;6,0.1666666666666667,pieno;7,0.1428571428571429,pieno" asintoti="y=0" xmin=0 xmax=7.7 ymin=-0.08 ymax=1.13 nomi="n,Wert" titolo="Erste Werte des Skalarprodukts $\langle e_n,y\rangle=\dfrac1n$ für den gewählten Testvektor. Die Normen $\|e_n\|$ sind alle gleich $1$."}

Um zu sehen, wie Konvergenz der Normen die schwache Konvergenz ergänzt, erweitern $\|x_n-x\|^2=\|x_n\|^2+\|x\|^2-2\operatorname{Re}\langle x_n,x\rangle$. Schwache Konvergenz macht das letzte Skalarprodukt eher $\|x\|^2$. Wenn die Normen auch auf $\|x\|$ neigen, neigt die Quadratdistanz zu Null.
:::

:::teorema{#norma-limite-debole titolo="Abschätzung der Norm des schwachen Grenzwerts"}
Wenn $x_n\rightharpoonup x$ in einem Hilbert-Raum, dann $\|x\|\leq\liminf_n\|x_n\|$. Wenn $x=0$, folgt der Grenzwert aus der Nichtnegativität der Norm. Für $x\ne0$ den Testvektor $\dfrac{x}{\|x\|}$ verwenden. Die Skalarprodukte mit diesem Vektor neigen zu $\|x\|$, und ihre Beträge sind höchstens $\|x_n\|$ von Cauchy-Schwarz. Unter der Grenzwert unterlegen ist die Schlussfolgerung.

Zum Beispiel in $\ell^2$, setzen Sie $v_n=2e_1+3e_n$ für $n\geq2$. Für jeden festen Testvektor leistet die Komponente in $e_n$ Richtung einen Beitrag zum Skalarprodukt, das auf Null neigt. Die schwache Grenzwert ist daher $2e_1$. Die Terme haben die Norm $\sqrt{13}$, weil ihre beiden Komponenten orthogonal sind. Der Rand hat jedoch die Norm zwei. Hier ist die Ungleichung streng und die Entfernung von $2e_1$ bleibt drei.
:::
