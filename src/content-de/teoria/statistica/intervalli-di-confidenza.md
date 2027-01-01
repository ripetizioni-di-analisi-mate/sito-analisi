---
titolo: "Konfidenzintervalle und Stichprobenumfang"
sommario: "Konfidenzintervalle für Mittelwerte, Anteilswerte und Varianzen, Stichprobenvergleich und Planung der Schätzgenauigkeit."
---

In Kapitel 9 haben wir den Stichprobenmittelwert als Schätzwert für den Mittelwert der Grundgesamtheit verwendet. Wiegt man 36 Teile aus einer Produktion und beträgt ihr Mittelwert $70\,\mathrm{g}$, so schätzt man die mittlere Masse $\mu$ aller Teile auf $70\,\mathrm{g}$. Eine andere Stichprobe von 36 Teilen würde jedoch einen anderen Mittelwert liefern. Der Schätzwert stimmt also nur zufällig mit $\mu$ überein. Ein Konfidenzintervall ergänzt den Schätzwert um eine Fehlerspanne. Bei einer Standardabweichung der Massen von $6\,\mathrm{g}$ ergibt sich aus den 36 Teilen das Intervall $[68{,}04,71{,}96]\,\mathrm{g}$. Wendet man dieses Verfahren auf viele verschiedene Stichproben an, so enthalten die so berechneten Intervalle in 95 von 100 Fällen den Wert $\mu$.

Dieses Kapitel berechnet Intervalle dieser Art für den Mittelwert einer Population, für einen Anteil, für eine Varianz und für den Unterschied zwischen zwei Mitteln. Sie beantworten Fragen wie "zwischen welchen Werten liegt der Prozentsatz der Schüler, die den Bus nehmen?". Wenn 64 von 200 Befragten den Bus benutzen, beträgt die Schätzung $0{,}32$ und der Bereich $95\,\%$ etwa $0{,}26$ bis $0{,}38$. Im letzten Abschnitt wird berechnet, wie viele Daten erhoben werden, damit der Spielraum einen vor der Erhebung festgelegten Wert nicht übersteigt, z. B. $0{,}03$.

Die Berechnungen basieren auf früheren Kapiteln. Die normalen, chi-square und Studenten t Verteilungen und ihre Quantilen sind in Kapitel 6. Die Verteilung des Stichprobenmittels, des Standardfehlers und des zentralen Grenzwertsatzes ist in Kapitel 8 enthalten. Kapitel 11 verwendet die gleichen Berechnungen, um zwischen zwei Hypothesen über einen Parameter zu entscheiden, und Kapitel 12 konstruiert Intervalle für die Steigung einer Regressionsgerade und für eine neue Beobachtung.

## Überdeckungswahrscheinlichkeit und beobachtetes Intervall

:::definizione{#confidenza titolo="Konfidenzverfahren"}
Eine normalverteilte Grundgesamtheit hat Standardabweichungen $\sigma=6\,\mathrm{g}$ und durchschnittliche $\mu$ unbekannt. Sie wiegen 36 Stück, berechnen Sie die durchschnittliche Probe $\bar X$ und nehmen Sie den Bereich von $\bar X-1{,}96$ bis $\bar X+1{,}96$. Vor dem Wiegen ist $\bar X$ eine zufällige Variable, so dass die beiden Endpunkte auch zufällig sind und von einer Stichprobe zur anderen wechseln. Das Theorem über den Normalbereich für den Durchschnitt zeigt, dass das so gebaute Intervall $\mu$ mit $0{,}95$ Wahrscheinlichkeit enthält, unabhängig von dem Wert von $\mu$. Nach dem Wiegen, mit dem Durchschnitt $\bar x=70\,\mathrm{g}$ beobachtet, werden die Extreme zu den Zahlen $68{,}04$ und $71{,}96$.

Im Allgemeinen wird der unbekannte Parameter mit $\theta$ bezeichnet, lesen Sie Theta; es kann zum Beispiel ein Mittelwert $\mu$ oder ein Anteil $p$ sein. Aus einer Zufallsstichprobe ergeben sich zwei Statistiken $L$ und $U$, die unteren und extremen Extreme genannt werden. Die Wahrscheinlichkeit, dass das Zufallsintervall $[L,U]$ $\theta$ enthält, ist die **-Erfassungswahrscheinlichkeit** bei $\theta$. Ein Verfahren hat $1-\alpha$, wobei $\alpha$, das Alpha liest, ist eine Zahl mit $0<\alpha<1$, wenn es garantiert
$$
P_\theta(L\leq\theta\leq U)\geq 1-\alpha
\qquad\text{für alle }\theta.
$$
Das Subskript in $P_\theta$ zeigt an, dass die Wahrscheinlichkeit berechnet wird, vorausgesetzt, dass der Parameter $\theta$ entspricht. Im Beispiel der Wägungen $\alpha=0{,}05$ und der Wert $0{,}95$, also $95\,\%$. Das Intervall, das durch ein Verfahren mit Stufe $1-\alpha$ erzeugt wird, wird als **Konfidenzintervall** auf Stufe $1-\alpha$ bezeichnet.

Wenn die Deckungswahrscheinlichkeit $1-\alpha$ für jeden $\theta$ entspricht, hat das Verfahren eine exakte Abdeckung gleich dem Niveau. Bei anderen Verfahren übersteigt die Abdeckung den Wert bei einigen Werten von $\theta$, wie es bei dem genauen binomialen Intervall im Abschnitt auf Proportionen der Fall ist.

Für ein einzelnes Intervall entspricht der **coverage Indikator** $1$, wenn das Intervall ansonsten $\theta$ und $0$ enthält. Mit $\theta=5$, das Intervall $[4,6]$ hat Indikator $1$ und das Intervall $[5{,}5,7]$ Indikator $0$. Vor der Erhebung der Daten ist der Indikator eine Bernoulli-Variable, wie in Kapitel 5, und sein Erwartungswert ist die Erfassungswahrscheinlichkeit. Wird die Stichprobenahme mehrfach mit derselben Regel wiederholt, so nähert sich der Intervallanteil mit Indikator $1$ der Deckungswahrscheinlichkeit, nach dem Gesetz großer Zahlen in Kapitel 8. Bei einem Verfahren mit exakter Abdeckung ist der Level $1-\alpha$ der Wert, der durch den Bruchteil der Intervalle, die den Parameter enthalten, wenn die gleiche Regel auf viele Stichproben angewendet wird, näher gebracht wird.
:::

:::esempio{titolo="Überdeckung bei wiederholten Stichproben"}
Ein Labor misst die Konzentration derselben Lösung unter kontrollierten Bedingungen und wiederholt $200$ Messreihen. In jeder Reihe berechnet sie ein Intervall für die mittlere Konzentration mit demselben $95\,\%$ Verfahren. Die Anzahl der Intervalle, die die mittlere Konzentration enthalten, ist die Summe der $200$ Erfassungsindikatoren. Wenn die Annahmen des Verfahrens erfüllt sind und die Abdeckung richtig ist, hat jeder Indikator $0{,}95$ gewartet, so dass die erwartete Anzahl von Pausen, die die mittlere Konzentration enthalten, für die Linearität der Wartezeit $200\cdot0{,}95=190$ beträgt. In einer bestimmten Sequenz der $200$er-Reihe kann die beobachtete Zahl abweichen, zum Beispiel $187$, weil $190$ die durchschnittliche Zahl über viele Wiederholungen der gesamten Sequenz ist. Die Erfassung ist daher Eigentum des Verfahrens, das nach seinen Annahmen berechnet wird.
:::

:::esempio{titolo="Zehn Intervalle aus demselben Verfahren"}
Eine normalverteilte Grundgesamtheit hat $\mu=70\,\mathrm{g}$ und $\sigma=6\,\mathrm{g}$ und aus ihr werden zehn unabhängige Stichproben von $36$ Einheiten entnommen. Der Standardfehler des Mittelwerts, d. h. die Standardabweichung von $\bar X$ in Kapitel 8, ist $\dfrac{6}{\sqrt{36}}=1\,\mathrm{g}$. Jeder Bereich bis $95\,\%$ hat somit Halbbreite, d.h. Abstand zwischen dem Zentrum und jedem Extrem, also $1{,}96\cdot1=1{,}96\,\mathrm{g}$. Die zehn beobachteten Durchschnittswerte sind $69{,}2$, $70{,}8$, $71{,}1$, $68{,}6$, $70{,}3$, $72{,}3$, $69{,}7$, $70{,}5$, $68{,}9$ und $70{,}1\,\mathrm{g}$. Der sechste Bereich ist $[70{,}34,74{,}26]\,\mathrm{g}$ und lässt $\mu$, weil $72{,}3-1{,}96=70{,}34>70$. Die anderen neun Intervalle enthalten $\mu$, also sind neun von zehn Tarnindikatoren $1$ wert. Die Zentren wechseln von einer Stichprobe zur anderen, während die Halbbreite gleich bleibt, weil sie nur von $\sigma$, $n$ und dem Niveau abhängt.

::grafico{assi=0 xmin=65.4 xmax=75.4 ymin=-1.3 ymax=11.6 linee="65.9,0 74.9,0;66,-0.15 66,0.15;68,-0.15 68,0.15;72,-0.15 72,0.15;74,-0.15 74,0.15;70,0 70,10.8;67.24,1 71.16,1;68.84,2 72.76,2;69.14,3 73.06,3;66.64,4 70.56,4;68.34,5 72.26,5;67.74,7 71.66,7;68.54,8 72.46,8;66.94,9 70.86,9;68.14,10 72.06,10" poligoni="70.34,5.82 74.26,5.82 74.26,6.18 70.34,6.18" punti="69.2,1;70.8,2;71.1,3;68.6,4;70.3,5;72.3,6;69.7,7;70.5,8;68.9,9;70.1,10" etichette="65.75,-0.7,66;67.75,-0.7,68;69.75,-0.7,70;71.75,-0.7,72;73.75,-0.7,74;70.25,11.2,μ = 70;72.6,6.75,esclude μ;74.5,-0.7,g" titolo="Jede horizontale Strecke zeigt das Intervall einer Stichprobe mit dem beobachteten Mittelwert in der Mitte. Nur die farbige Strecke der sechsten Stichprobe enthält $\mu=70$ nicht."}
:::

:::attenzione{titolo="Interpretation eines beobachteten Intervalls"}
Angenommen, ein beobachtetes $95\,\%$ Intervall ist $[8,12]$ und der Populationsparameter gleich $13$. Die Endpunkte sind nun feste Zahlen und das Ereignis $8\leq 13\leq 12$ ist falsch, also hat es Wahrscheinlichkeit $0$. Nach der Beobachtung enthält das Intervall $[8,12]$ den Parameter oder enthält ihn nicht, so dass die Aussage "der Parameter liegt bei $[8,12]$ mit Wahrscheinlichkeit $0{,}95$" falsch ist.

Die Wahrscheinlichkeit $0{,}95$ betrifft die Extreme $L$ und $U$ vor der Datenerhebung. Was über das Intervall $[8,12]$ gesagt werden kann, ist, dass es durch eine Regel erzeugt wurde, die ein Intervall gibt, das den Parameter in $95\,\%$ der Stichproben enthält.

::grafico{assi=0 xmin=6.8 xmax=14.5 ymin=-0.88 ymax=0.9 linee="7.2,0 14.0,0;8,-0.16 8,0.15;12,-0.16 12,0.15" poligoni="8,-0.13 12,-0.13 12,0.13 8,0.13" punti="13,0" etichette="7.93,-0.42,8;11.87,-0.42,12;12.87,-0.42,13;8.8,0.46,intervallo osservato;12.63,0.46,θ" titolo="Die farbige Strecke reicht von 8 bis 12. Der Punkt θ = 13 stellt den festen Parameter dar und liegt außerhalb der Strecke."}
:::

:::definizione{#pivot titolo="Pivotgröße und untere Quantile"}
Im Wiegebeispiel, mit $\sigma=6\,\mathrm{g}$ und $n=36$, die Menge berücksichtigen
$$
Z=\frac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}=\frac{\bar X-\mu}{1}.
$$
Die Menge $Z$ enthält die Daten bis $\bar X$ und den unbekannten Parameter $\mu$. Durch das Theorem "Mean and Variance in a normal sample" in Kapitel 8 hat $Z$ eine Standardnormalverteilung, unabhängig vom Wert von $\mu$. Die Wahrscheinlichkeit $P(-1{,}96\leq Z\leq1{,}96)\approx0{,}95$ wird dann ohne $\mu$ berechnet. Die Beseitigung der beiden Ungleichungen im Vergleich zu $\mu$ ergibt $\bar X-1{,}96\leq\mu\leq\bar X+1{,}96$, was die Regel der Wiegen ist.

Eine **Fähigkeit pivot** ist eine Funktion der Stichprobe und des gesuchten Parameters, wie $Z$, dessen Gesetz bekannt ist und nicht von unbekannten Parametern abhängt.

Die Wahrscheinlichkeiten für den Pivot werden durch Quantile ausgedrückt, die in Kapitel 6 definiert sind. Bei einer stetigen Verteilung mit zunehmender kumulativer Verteilungsfunktion ist das Quantil der Ordnung $p$ der Wert mit Wahrscheinlichkeit $p$ nach links. Für den Standard zum Beispiel ist die Bestellmenge $0{,}975$ ungefähr $1{,}96$, weil $P(Z\leq1{,}96)\approx0{,}975$. Die Symbole $z_p$, $t_{\nu,p}$ und $\chi^2_{\nu,p}$ bezeichnen die Quantilen der Ordnung $p$ der Normnormalen, die Verteilungen der Studierenden t und die Verteilungen des Chi-Quadrats, die drei in Kapitel 6 definierten Verteilungen. Das Symbol $\nu$, lesen nu, gibt den Freiheitsgrade für die letzten beiden Verteilungen. Diese Quantilen werden **untere Verteilungsrandquantile** genannt, weil $p$ die Wahrscheinlichkeit nach links ist.

Ein Bilateros-Intervall hat ein Extrem auf jeder Seite der Schätzung. Um ein gleichschweigendes zu konstruieren, nehmen Sie die Quantilen der Ordnungen $\dfrac{\alpha}{2}$ und $1-\dfrac{\alpha}{2}$, die Wahrscheinlichkeit $\dfrac{\alpha}{2}$ außen links und $\dfrac{\alpha}{2}$ rechts lassen. Bei $95\,\%$ hat es $\alpha=0{,}05$, und die Aufträge sind $0{,}025$ und $0{,}975$. Der Pivot fällt zwischen den beiden Quantilien mit Wahrscheinlichkeit $1-\alpha$. Die Wahrscheinlichkeiten werden aus der Verteilung des Pivots gelesen; die Lösung der beiden Ungleichungen für den Parameter gibt die Endpunkte des Intervalls. Die Reihenfolge der Endpunkte hängt von der Form des Pivots ab. Im Intervall für die Varianz gibt beispielsweise das größere Quantil den unteren Endpunkt an.
:::

:::osservazione
Ein Konfidenzintervall für den Durchschnitt bezieht sich auf eine feste Zahl, der Durchschnitt $\mu$ der Grundgesamtheit. Ein **Prognosebereich** ist ein Bereich, der mit einer festgelegten Wahrscheinlichkeit eine neue Beobachtung der Grundgesamtheit, z. B. die Masse des nächsten Wägungsstücks, enthält. Es ist in Kapitel 12, auf Regression.

Mit bekannten Standardabweichungen von $6\,\mathrm{g}$ und $36$ unabhängigen Messungen hat die mittlere Stichprobenabweichung $1\,\mathrm{g}$ Standardabweichungen und der Bereich $\mu$ bis $95\,\%$ hat halbbreite $1{,}96\,\mathrm{g}$. Ein neues Gewicht der gleichen Grundgesamtheit hat dagegen Standardabweichung $6\,\mathrm{g}$. Selbst wenn man genau $\mu=70\,\mathrm{g}$, $95\,\%$ der neuen Wägungen kennt, fällt das Gewicht zwischen $70-1{,}96\cdot6=58{,}24\,\mathrm{g}$ und $70+1{,}96\cdot6=81{,}76\,\mathrm{g}$, d.h. in einem Halbbreitenbereich $11{,}76\,\mathrm{g}$. Die Vorhersageendpunkte sind daher weiter vom Zentrum entfernt als die Konfidenzendpunkte für den Mittelwert, da die Variabilität einer einzelnen Beobachtung auch bei $\mu$ bekannt bleibt.
:::

## Mittelwert bei bekannter Standardabweichung

::::teorema{#media-nota titolo="Normalverteilungsintervall für den Mittelwert"}
$X_1,\ldots,X_n$ unabhängige Beobachtungen mit Verteilung $N(\mu,\sigma^2)$, wo $n\geq1$ und die Standardabweichung $\sigma>0$ bekannt sind. Das Stichprobenmittel ist $\bar X=\dfrac{1}{n}\sum_{i=1}^n X_i$. Schreiben $z=z_{1-\frac{\alpha}{2}}$, das Intervall
$$
\left[\bar X-z\frac{\sigma}{\sqrt n},\ \bar X+z\frac{\sigma}{\sqrt n}\right]
$$
hat exakte Abdeckung $1-\alpha$ für $\mu$. Die Menge $\dfrac{\sigma}{\sqrt n}$ ist der **Standardfehler** des Mittelwertes. Das Produkt $z\dfrac{\sigma}{\sqrt n}$ ist die **Halbbreite**des Intervalls, auch**margin** genannt; die Breite des Intervalls ist doppelt so groß wie der Rand.

Das Theorem gilt, wenn die Populationsstandardabweichung bekannt ist, beispielsweise aus den Spezifikationen eines lange verwendeten Messgeräts. Wenn $\sigma$ nicht bekannt ist, wird das t-Intervall des nächsten Abschnitts verwendet.

:::dimostrazione
Durch das Theorem "Mean and Variance in a normal ample" in Kapitel 8 hat das Mittel der unabhängigen normalen Beobachtungen eine Normalverteilung mit mittlerem $\mu$ und Varianz $\dfrac{\sigma^2}{n}$. Der Pivot $Z=\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}$ hat somit eine Standardnormalverteilung. Da die Norm normal symmetrisch ist, ist etwa $0$, das Quantil der Ordnung $\dfrac{\alpha}{2}$ $-z$, und
$$
P\!\left(-z\leq\frac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}\leq z\right)=1-\alpha.
$$
Der Nenner $\dfrac{\sigma}{\sqrt n}$ ist positiv, so dass die Multiplikation beider Ungleichungen mit $\dfrac{\sigma}{\sqrt n}$ hält ihre Richtung und gibt
$$
-z\frac{\sigma}{\sqrt n}\leq\bar X-\mu\leq z\frac{\sigma}{\sqrt n}.
$$
$\bar X$ von allen drei Teilen zu subtrahieren, ergibt $-\bar X-z\dfrac{\sigma}{\sqrt n}\leq-\mu\leq-\bar X+z\dfrac{\sigma}{\sqrt n}$. Die Multiplikation um $-1$ kehrt die Ungleichungen um,
$$
\bar X-z\frac{\sigma}{\sqrt n}\leq\mu\leq\bar X+z\frac{\sigma}{\sqrt n}.
$$
Dieses Ereignis entspricht dem Ereignis, das den Pivot beinhaltet, also hat es dieselbe Wahrscheinlichkeit $1-\alpha$. Die anderen Beweise im Kapitel lösen die Ungleichungen auf die gleiche Weise.
:::
::::

:::esempio{titolo="Das Quantil und die beiden Verteilungsränder"}
Für das Vertrauen in $95\,\%$ ist es $\alpha=0{,}05$, und jeder Verteilungsrand hat $\dfrac{\alpha}{2}=0{,}025$. Das positive Quantil ist $z_{0{,}975}\approx1{,}96$. Mit $n=36$, $\bar x=70\,\mathrm{g}$ und $\sigma=6\,\mathrm{g}$ ist der Standardfehler $\dfrac{6}{\sqrt{36}}=1\,\mathrm{g}$ und die Fehlerspanne $1{,}96\,\mathrm{g}$, so dass der Bereich ca. $[68{,}04,71{,}96]\,\mathrm{g}$. In der Abbildung, $\varphi(z)$, phi von z, ist die Standard-Norm-Dichte, die durch $f_Z$ in Kapitel 6. Der zentrale $95\,\%$ in der Abbildung bezieht sich auf den Drehpunkt, der eine Zahl ohne Einheiten ist. Die Intervallendpunkte werden in den Einheiten des Mittelwerts, Gramm, ausgedrückt.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-1.96;1.96" segmenti="-1.96,0,-1.96,0.05844;1.96,0,1.96,0.05844" etichette="-2.55,0.13,−1,96;2.06,0.108,1,96" xmin=-4 xmax=4 ymin=-0.04 ymax=0.48 nomi="z,y" legenda="\varphi(z)" titolo="Die farbige Fläche beträgt etwa 95 %. Es bleiben zwei Randbereiche von je 2,5 %."}

:::

:::osservazione
Betrachten Sie unabhängige und identisch verteilte Beobachtungen, mit endlicher bekannter Varianz, von einer nicht normalverteilten Grundgesamtheit. In diesem Fall hat die gleiche Formel asymptotische Abdeckung $1-\alpha$, das heißt, seine Abdeckung Wahrscheinlichkeit nähert sich $1-\alpha$ als $n$ wächst. Der Grund ist das **zentrale Limitsatz** von Kapitel 8, durch die die Verteilung von $Z$ nähert sich der Norm normal, wie $n$ wächst. Für einen festen $n$ ist die Deckung nicht garantiert, und seine Entfernung vom Niveau hängt von der Form der Grundgesamtheit ab. Bei stark verzerrter Grundgesamtheit, wie Wartezeiten oder Werten, die weit vom Mittelwert entfernt sind, der nicht vernachlässigbare Wahrscheinlichkeit hat, gibt eine Stichprobe von wenigen Beobachtungen weit vom Niveau entfernt Deckung.
:::

:::esempio{titolo="Einfluss des Stichprobenumfangs auf die Fehlerspanne"}
Mit $\sigma=10\,\mathrm{g}$, $z=1{,}96$ und $n=25$ ist der Standardfehler $\dfrac{10}{5}=2\,\mathrm{g}$ und die Halbbreite $1{,}96\cdot2=3{,}92\,\mathrm{g}$. Mit $n=100$ ist der Standardfehler $\dfrac{10}{10}=1\,\mathrm{g}$ und die Halbbreite wird $1{,}96\,\mathrm{g}$. Das Quadrupling $n$ hat die Halbbreite halbiert, weil es $\sqrt n$ verdoppelt hat. Zwei verschiedene Stichproben geben unterschiedliche beobachtete Mittel, so dass die beiden Intervalle unterschiedliche Zentren haben; das Verhältnis zu $\sqrt n$ betrifft nur die Breite, bei einem festen Konfidenzniveau und Standardabweichung.

Für die gleiche Stichprobe von $25$ Beobachtungen bleibt das Zentrum stattdessen das beobachtete Mittel und nur die Quantilveränderungen. Ich komme vorbei an $90\,\%$ bis $95\,\%$ Quantil Salz von $1{,}645$ zu $1{,}96$, die Halbbreite von $1{,}645\cdot2=3{,}29\,\mathrm{g}$ zu $3{,}92\,\mathrm{g}$, und der Bereich erweitert sich um den gleichen Durchschnitt.
:::

## Mittelwert bei unbekannter Standardabweichung

::::teorema{#student titolo="t-Intervall für den Mittelwert"}
Wenn $\sigma$ unbekannt ist, ersetzt Pivot $\sigma$ durch eine Schätzung, die anhand der Daten berechnet wird. Betrachten Sie eine Stichprobe von $n>1$ unabhängigen und identisch verteilten normalen Beobachtungen mit unbekannter positiver Varianz. Die erwartungstreue Varianz der Stichproben ist
$$
S^2=\frac{1}{n-1}\sum_{i=1}^{n}(X_i-\bar X)^2,
$$
und seine Quadratwurzel $S$ schätzt die Populationsstandardabweichung. Schreiben $\nu=n-1$ und $q=t_{\nu,1-\frac{\alpha}{2}}$, ein Quantil von Student's t, das Intervall $\left[\bar X-q\dfrac{S}{\sqrt n},\,\bar X+q\dfrac{S}{\sqrt n}\right]$ hat genaue Abdeckung $1-\alpha$ für $\mu$. Die Menge $\dfrac{S}{\sqrt n}$ ist der geschätzte Standardfehler des Mittelwertes.

:::dimostrazione
Schreiben Sie das standardisierte Mittel mit $S$ im Nenner als Verhältnis von zwei Mengen mit bekannten Verteilungen. Unter Normalität ist $Z=\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}$ normal. Durch das Theorem "Die t-Statistik und die Stichprobenvarianz" in Kapitel 8, $V=\dfrac{(n-1)S^2}{\sigma^2}$ hat eine Chi-Quadrat-Verteilung mit $\nu$ Freiheitsgraden und ist unabhängig von $\bar X$, daher von $Z$. In Kapitel 6 wird die Verteilung der Schüler mit $\nu$ Freiheitsgraden definiert als die Verteilung der $\dfrac{Z}{\sqrt{\frac{V}{\nu}}}$ mit $Z$ und $V$ unabhängig. $\sigma$ gibt an,
$$
T=\frac{Z}{\sqrt{\frac{V}{\nu}}}
 =\frac{\bar X-\mu}{\frac{S}{\sqrt n}},
$$
die daher die Verteilung des Studenten mit $\nu$ Freiheitsgraden hat und $\sigma$ nicht enthält. Durch die Symmetrie der t-Verteilung, $P(-q\leq T\leq q)=1-\alpha$. Die Ungleichungen werden für $\mu$ wie im Nachweis des normalen Intervalls gelöst, mit $S$ statt $\sigma$ und $q$ statt $z$. Das Ereignis $S=0$ hat die Wahrscheinlichkeit Null unter dem normalen Modell mit positiver Varianz.
:::
::::

:::esempio{titolo="Auswirkung der Streuungsschätzung"}
Eine normale Stichprobe von $9$ Bearbeitungszeiten hat Durchschnitt $\bar x=18\,\mathrm{min}$ und Standardabweichung $s=3\,\mathrm{min}$. Der geschätzte Standardfehler ist $\dfrac{3}{\sqrt9}=1\,\mathrm{min}$ und $\nu=9-1=8$. Bei $95\,\%$, $t_{8,0{,}975}\approx2{,}306$, so dass die Fehlerspanne $2{,}306\,\mathrm{min}$ und die Spanne ist ca. $[15{,}694,20{,}306]\,\mathrm{min}$. Mit dem gleichen Standardfehler würde das normale Quantil $1{,}96$ den engsten Bereich $[16{,}04,19{,}96]\,\mathrm{min}$ geben. Das t-Quantil ist größer, weil es die zusätzliche Variabilität von $\sigma$ bis $s$ ausmacht.

::grafico{f="0.38669*(1+x*x/8)^(-4.5);exp(-x*x/2)/sqrt(2*PI)" area="0.38669*(1+x*x/8)^(-4.5);0;-2.306;2.306" segmenti="-2.306,0,-2.306,0.039;2.306,0,2.306,0.039;-1.96,0,-1.96,0.0584;1.96,0,1.96,0.0584" etichette="2.38,0.085,2,306;0.95,0.03,1,96" xmin=-4 xmax=4 ymin=-0.04 ymax=0.46 nomi="t,y" legenda="f_{t_8}(t);\varphi(t)" titolo="Die farbige Fläche unter der t-Dichte mit $8$ Freiheitsgraden beträgt $0{,}95$ und liegt zwischen $-2{,}306$ und $2{,}306$. Die gestrichelte Standardnormaldichte hat dünnere Ränder und schließt $95\,\%$ zwischen $-1{,}96$ und $1{,}96$ ein."}
:::

:::osservazione
Die $n$ Abweichungen $X_i-\bar X$ von der mittleren Stichprobe Summe auf Null, so dass, sobald $n-1$ Abweichungen bekannt sind, die letzte bestimmt wird. Bei $n=3$ zum Beispiel, wenn die ersten beiden Abweichungen $-2$ und $1$ sind, ist die dritte $1$. In der Summe der Quadratabweichungen sind daher $n-1$ Werte frei, und es gibt $n-1$ Freiheitsgrade.

Mit $\nu$ erhöht sich die Zahl der t-Quantile auf die normalen Standardquantile. Zum Beispiel $t_{8,0{,}975}\approx2{,}306$, $t_{30,0{,}975}\approx2{,}042$ und $z_{0{,}975}\approx1{,}96$.

Ist die Population nicht normal, so hält die genaue t-Verteilung des Pivots nicht mehr. Mit unabhängigen und identisch verteilten Beobachtungen und positiven endlichen Varianzen nähert sich $S$ jedoch $\sigma$ als $n$ wächst, und die Verteilung des Mittelwertes standardisiert mit $S$ nähert sich dem Standardnormalen. Die t-Formel gibt dann ein ungefähres Verfahren an, mit Abdeckung nahe dem Niveau für große $n$.
:::

:::osservazione
Der Buchstabe $s$ bezeichnet den beobachteten Wert von $S$. Bei nur der Summe der Quadratabweichungen erhalten Sie $s$, indem Sie zuerst die Summe durch $n-1$ dividieren und dann die Quadratwurzel nehmen. Zum Beispiel für $n=10$ und eine Summe von $90\,\mathrm{mm}^2$, ergibt dies $s^2=\dfrac{90}{9}=10\,\mathrm{mm}^2$ und $s=\sqrt{10}\,\mathrm{mm}$. Der geschätzte Standardfehler ist daher $\dfrac{\sqrt{10}}{\sqrt{10}}=1\,\mathrm{mm}$. In der Berechnung erscheinen zwei verschiedene Teiler. Der Divisor $n-1=9$ wird zur Schätzung der Populationsvarianz verwendet, während die Division durch $\sqrt n=\sqrt{10}$ von der Standardabweichung einer einzelnen Beobachtung auf die der mittleren $n$ Beobachtungen geht.
:::

## Binomiale Anteilswerte

:::definizione{#proporzione titolo="Wald-Intervall und Prüfung der Anzahlen"}
Interview $200$ Studenten; $64$ sagen, dass sie den Bus nehmen. Jedes Interview ist ein Bernoulli-Test, wie in Kapitel 5, mit Erfolg "nimmt den Bus". Im allgemeinen ist zu beachten, dass $n$ unabhängige Bernoulli-Studien, jeweils mit Erfolg Wahrscheinlichkeit $p$. Die zufällige Erfolgsquote $K$ hat eine Binomialverteilung, und der Stichprobenanteil beträgt $\widehat p=\dfrac{K}{n}$, gelesen p Hut. Im Beispiel $\widehat p=\dfrac{64}{200}=0{,}32$.

Nach Kapitel 8 ist der Standardfehler von $\widehat p$ $\sqrt{\dfrac{p(1-p)}{n}}$, der den unbekannten Wert $p$ enthält. Die **Wald**-Prozedur schätzt den Standardfehler durch Ersetzen von $p$ durch $\widehat p$ und verwendet mit $z=z_{1-\frac{\alpha}{2}}$ das Intervall
$$
\widehat p\ \pm\ z\sqrt{\frac{\widehat p(1-\widehat p)}{n}}.
$$
Der geschätzte Standardfehler ist beispielsweise $\sqrt{\dfrac{0{,}32\cdot0{,}68}{200}}\approx0{,}0330$, und bei $95\,\%$ liegt die Fehlerspanne bei $1{,}96\cdot0{,}0330\approx0{,}0647$, so dass der Bereich etwa $[0{,}255,0{,}385]$ beträgt.

Die Erfassung des Waldintervalls ist ungefähr, weil sie auf der normalen Annäherung an das Binomial in Kapitel 8 beruht. Die beobachteten Erfolgs- und Misserfolge helfen zu beurteilen, ob die Annäherung plausibel ist. Die Faustregel verlangt nach mindestens zehn Erfolgen und mindestens zehn Misserfolgen und gibt keine genaue Garantie auf die Abdeckung. Im Beispiel gibt es $64$ Erfolge und $136$ Misserfolge, so dass die Regel erfüllt ist.
:::

:::attenzione{titolo="Stichproben mit identischen Ergebnissen"}
Bei $12$ Tests kann man Null-Erfolgs-Beweise beobachten, obwohl die Erfolgswahrscheinlichkeit $0{,}10$ beträgt; dies ist wahrscheinlich $0{,}9^{12}\approx0{,}28$. Für diese Daten hat das Wald-Intervall Mitte $\widehat p=0$ und Halbbreite $z\sqrt{\dfrac{0\cdot1}{12}}=0$ und gibt $[0,0]$ an. Die Nullschätzung der Variabilität ergibt sich nur aus dem beobachteten Wert $\widehat p=0$. Unter dem binomialen Modell mit $p=0{,}10$ ist die Variabilität positiv, und das Bereich $[0,0]$ schließt den echten Wert $0{,}10$ aus.
:::

::::teorema{#wilson titolo="Wilson-Intervall"}
Das Wald-Intervall berechnet den Standardfehler mit $\widehat p$ und mit $\widehat p=0$ ist er gleich Null. Das **Wilson**-Intervall berechnet stattdessen den Standardfehler mit jedem Wert von $p$, der bewertet wird, und enthält die Werte $p\in[0,1]$, für die
$$
\left|\widehat p-p\right|\leq z\sqrt{\frac{p(1-p)}{n}}.
$$
Für das gleiche Modell wie das Wald-Intervall bilden diese Werte das Intervall mit den Endpunkten $c-h$ und $c+h$, wobei
$$
\begin{aligned}
c&=\frac{\widehat p+\frac{z^2}{2n}}{1+\frac{z^2}{n}},\\[6pt]
h&=\frac{z}{1+\frac{z^2}{n}}
\sqrt{\frac{\widehat p(1-\widehat p)}{n}+\frac{z^2}{4n^2}}.
\end{aligned}
$$
Multiplizierender Zähler und Nenner durch $n$, die Halbbreite kann auch $h=\dfrac{z}{n+z^2}\sqrt{n\widehat p(1-\widehat p)+\dfrac{z^2}{4}}$ und die Mitte $c=\dfrac{n\widehat p+z^2\cdot\frac12}{n+z^2}$ geschrieben werden. Das Zentrum ist daher der gewichtete Durchschnitt des beobachteten Anteils und $\dfrac12$, mit Gewichten $n$ und $z^2$ und liegt zwischen $\widehat p$ und $\dfrac12$. Die Erfassung ist noch annähernd.

:::dimostrazione
Die Idee ist, die Werte von $p$, von denen der beobachtete Anteil ist höchstens $z$ Standardfehler entfernt, mit dem Standardfehler berechnet, dass die gleiche $p$. Die beiden Mitglieder der Bedingung $|\widehat p-p|\leq z\sqrt{\dfrac{p(1-p)}{n}}$ sind nicht negativ, so dass die Anhebung auf das Quadrat erhalten Sie eine gleichwertige Bedingung. Multiplikation dann durch $n>0$ gibt
$$
n(\widehat p-p)^2\leq z^2p(1-p).
$$
Erweiterung beider Seiten und Sammlungsgewalten von $p$ gibt
$$
(n+z^2)p^2-(2n\widehat p+z^2)p+n\widehat p^2\leq0.
$$
Der Koeffizient $p^2$ ist $n+z^2>0$, also die Ungleichung zwischen den beiden Wurzeln des Polynoms. Die Wurzeln sind im Durchschnitt $\dfrac{2n\widehat p+z^2}{2(n+z^2)}$, die Zähler und Nenner durch $n$ entspricht $c$. Der Diskriminant ist $(2n\widehat p+z^2)^2-4(n+z^2)n\widehat p^2=z^4+4nz^2\widehat p(1-\widehat p)$, also ist die Hälfte der Differenz der Wurzeln
$$
\frac{z\sqrt{z^2+4n\widehat p(1-\widehat p)}}{2(n+z^2)}
=\frac{z}{n+z^2}\sqrt{n\widehat p(1-\widehat p)+\frac{z^2}{4}},
$$
Das ist $h$. Die quadratische Ungleichung ist auch bei $p=0$ und $p=1$ definiert, so dass der Lösungssatz auch das Intervall an den Endpunkten gibt.
:::
::::

:::esempio{titolo="Obere Grenze bei null Erfolgen"}
Mit $n=12$ und $\widehat p=0$ wird die Wilson-Ungleichung $(12+z^2)p^2-z^2p\leq0$, das heißt $p\big((12+z^2)p-z^2\big)\leq0$. Die Wurzeln sind $0$ und $\dfrac{z^2}{12+z^2}$; mit $z=1{,}96$ ist die zweite $\dfrac{3{,}8416}{15{,}8416}\approx0{,}2425$. Wilsons Zweikampfbereich bei $95\,\%$ ist daher ungefähr $[0,0{,}2425]$, während Wald $[0,0]$ gab.

Das **genaue binomiale Intervall** mit gleichem Verteilungsrand verwendet die Binomialverteilung von $K$ direkt, ohne normale Annäherung. Bei $k$ beobachteten Erfolgen ist der obere Endpunkt der Wert $p$, für den $P_p(K\leq k)=\dfrac{\alpha}{2}$ und der untere Endpunkt der Wert $p$, für den $P_p(K\geq k)=\dfrac{\alpha}{2}$; mit $k=0$ der untere Endpunkt $0$. Mit Null-Erfolg bei $12$ Tests löst der obere Extrem $(1-p)^{12}=0{,}025$, also ist es $1-0{,}025^{\frac{1}{12}}\approx0{,}2646$ wert, und die genaue $[0,0{,}2646]$ ist größer als Wilsons. Die Ungenauigkeit von $K$, d. h. die Tatsache, dass $K$ nur ganz Werte annimmt, verhindert, dass eine Abdeckung von $0{,}95$ pro $p$ erreicht wird. Die genaue Konstruktion garantiert daher eine Abdeckung mindestens gleich dem angegebenen Niveau, und bei vielen Werten von $p$ ist die Abdeckung höher.

::grafico{f="15.8416*x^2-3.8416*x" area="0;15.8416*x^2-3.8416*x;0;0.2425" punti="0,0;0.2425,0" etichette="0.25,-0.09,0,2425" xmin=-0.04 xmax=0.36 ymin=-0.3 ymax=0.6 nomi="p,y" legenda="(12+z^2)p^2-z^2p" titolo="Für $z=1{,}96$ ist das Polynom $(12+z^2)p^2-z^2p$ zwischen den näherungsweisen Nullstellen $0$ und $0{,}2425$ kleiner oder gleich null. Die Werte von $p$ im farbigen Bereich bilden das Wilson-Intervall."}
:::

:::osservazione
Das Waldintervall kann Werte unter Null oder über einem enthalten. Mit $n=50$ und $2$ Erfolgen, zum Beispiel, $\widehat p=0{,}04$ und Wald auf $95\,\%$ gibt ca. $[-0{,}014,0{,}094]$. Der Schnitt mit $[0,1]$ führt zu $[0,0{,}094]$ und beseitigt die unzulässigen Werte. Die Abdeckung bleibt für jeden zulässigen $p$ gleich, da für einen festen $p\in[0,1]$, der zum ursprünglichen Intervall gehört, die Zugehörigkeit zu seinem Schnittpunkt mit $[0,1]$ gleich ist. Aus demselben Grund bleibt auch ein Deckungsdefizit bestehen. Hier gibt es $2$ Erfolge, weit weniger als die zehn Faustregel, so dass der Mangel nur durch eine Änderung der Konstruktion korrigiert wird. Mit den gleichen Daten gibt Wilson etwa $[0{,}011,0{,}135]$, bereits alles in $[0,1]$ enthalten.
:::

## Varianz einer normalverteilten Grundgesamtheit

::::teorema{#varianza titolo="Chi-Quadrat-Intervall für die Varianz"}
Bei einer Stichprobe von $n>1$ unabhängigen und identisch verteilten normalen Beobachtungen mit positiver Varianz lassen $a=\chi^2_{n-1,\frac{\alpha}{2}}$ und $b=\chi^2_{n-1,1-\frac{\alpha}{2}}$ die unteren Verteilungsrandquantile der Chi-Quadrat-Verteilung mit $n-1$ Freiheitsgraden bezeichnen. Die Bandbreite
$$
\left[\frac{(n-1)S^2}{b},\ \frac{(n-1)S^2}{a}\right]
$$
hat exakte Abdeckung $1-\alpha$ für $\sigma^2$. Die Chi-Quadratverteilung nimmt nur positive Werte ein, so dass beide Quantile positiv sind und die Divisionen möglich sind. Nehmen Sie die Quadratwurzel jedes Endpunktes, um das Intervall für $\sigma$ zu erhalten, da die Quadratwurzel wächst und Ordnung erhält.

:::dimostrazione
Die Stichprobenvarianz $S^2$ ändert sich von einer Stichprobe zur anderen. Durch das Theorem "Die t-Statistik und die Stichprobenvarianz" in Kapitel 8, unter Normalität $Q=\dfrac{(n-1)S^2}{\sigma^2}$ hat eine Chi-Quadrat-Verteilung mit $n-1$ Freiheitsgraden, die nicht von $\sigma$ abhängt; $Q$ ist daher ein Drehpunkt. Daher gilt $P(a\leq Q\leq b)=1-\alpha$. Mit dem Schreiben von $D=(n-1)S^2$ und Multiplikation mit $\sigma^2>0$, die beiden Ungleichungen sind $a\sigma^2\leq D$ und $D\leq b\sigma^2$. Die Aufteilung durch $a>0$ ergibt $\sigma^2\leq\dfrac{D}{a}$; die Aufteilung durch $b>0$, die zweite ergibt $\sigma^2\geq\dfrac{D}{b}$. Das größere Quantil $b$ erscheint daher im Nenner des unteren Endpunktes, weil die Aufteilung von $D$ durch eine größere Zahl eine kleinere Zahl ergibt.
:::
::::

:::esempio{titolo="Reihenfolge der Quantile"}
Mit $n=7$, $s^2=4\,\mathrm{mm}^2$ und $90\,\%$ Vertrauen, es ist $D=(7-1)\cdot4=24\,\mathrm{mm}^2$ und $\alpha=0{,}10$. Die unteren Mengen des Quadrats bei $6$ Freiheitsgrade sind $\chi^2_{6,0{,}05}\approx1{,}635$ und $\chi^2_{6,0{,}95}\approx12{,}592$. Mit abgerundeten Mengen beträgt der Bereich für die Varianz etwa $\left[\dfrac{24}{12{,}592},\dfrac{24}{1{,}635}\right]\approx[1{,}906,14{,}679]\,\mathrm{mm}^2$. Für die Standardabweichung nehmen Sie die Wurzeln und erhalten ca. $[1{,}38,3{,}83]\,\mathrm{mm}$. Die Schätzung $s^2=4$ steht nicht im Mittelpunkt des Intervalls, da die zentrale Region der Chi-Quadrat-Verteilung asymmetrisch ist, wie die Abbildung zeigt.

::grafico{f="x^2*exp(-x/2)/16" area="x^2*exp(-x/2)/16;0;1.635;12.592" segmenti="1.635,0,1.635,0.0738;12.592,0,12.592,0.0183" etichette="0.47,0.112,1,635;11.65,0.043,12,592" xmin=0 xmax=18 ymin=-0.012 ymax=0.17 nomi="q,y" legenda="f_{\chi^2_6}(q)" titolo="Die farbige Fläche beträgt etwa 90 % für die Chi-Quadrat-Verteilung mit sechs Freiheitsgraden."}

:::

:::osservazione
Das Chi-Quadrat-Intervall verwendet die exakte Verteilung der Stichprobenvarianz für normale Beobachtungen. Der zentrale Grenzwertsatz betrifft die Verteilung des Stichprobenmittels und sagt nichts über die Verteilung von $\dfrac{(n-1)S^2}{\sigma^2}$ aus. Die Variabilität von $S^2$ hängt von der Form der Grundgesamtheit ab, insbesondere davon, wie wahrscheinlich Werte weit vom Mittelwert entfernt sind. Wenn diese Werte wahrscheinlicher sind als in der Normalverteilung, bleibt die Abdeckung des Chi-Quadrat-Intervalls auch für große $n$ unter dem Niveau. Mit $n$ wächst, in der Tat, die Abdeckung nähert sich einem Wert kleiner als $1-\alpha$.
:::

:::esempio{titolo="Einheitenwechsel bei der Streuungsmessung"}
Ein Bereich für die Varianz, ausgedrückt in $\mathrm{cm}^2$, hat Extreme $0{,}04$ und $0{,}25$. Ein Abstand von $1\,\mathrm{cm}$ beträgt $10\,\mathrm{mm}$, also wird sein Quadrat von $1\,\mathrm{cm}^2$ auf $100\,\mathrm{mm}^2$ erhöht. Um das Intervall in $\mathrm{mm}^2$ auszudrücken, multiplizieren Sie daher beide Endpunkte mit $100$, was $[4,25]\,\mathrm{mm}^2$ ergibt. Das Intervall für die Standardabweichung ist daher $[2,5]\,\mathrm{mm}$. Die Freiheitsgrade und Chi-Quadrat-Quantile sind vom Wechsel der Einheiten nicht betroffen.
:::

## Differenz zweier unabhängiger Mittelwerte

:::teorema{#due-medie titolo="Vergleich bei bekannten Varianzen"}
Zwei unabhängige Stichproben der Größen $n_X$ und $n_Y$ werden von normalverteilten Grundgesamtheiten mit $\mu_X,\mu_Y$ und bekannten positiven Varianzen $\sigma_X^2,\sigma_Y^2$ beobachtet. Die Stichprobendifferenz $\bar X-\bar Y$ schätzt $\mu_X-\mu_Y$. Nach Kapitel 8 hat $\bar X$ Varianz $\dfrac{\sigma_X^2}{n_X}$ und $\bar Y$ Varianz $\dfrac{\sigma_Y^2}{n_Y}$; diese beiden Mengen sind die **Beiträge** der beiden Gruppen zur Varianz der Differenz. Die beiden Mittel sind unabhängig, so dass ihre Kovarianz Null ist und die Varianz der Differenz durch die Eigenschaften der Varianz in Kapitel 7 die Summe der Beiträge ist. Der Standardfehler der Differenz ist
$$
e=\sqrt{\frac{\sigma_X^2}{n_X}+\frac{\sigma_Y^2}{n_Y}}.
$$
Die Differenz zweier unabhängiger normaler Variablen ist normal. Die Standardisierung wie für einen einzigen Mittelwert ergibt das genaue Intervall $[\bar X-\bar Y-ze,\,\bar X-\bar Y+ze]$, wobei $z=z_{1-\frac{\alpha}{2}}$.

Mit $\sigma_X^2=20$, $n_X=5$, $\sigma_Y^2=9$ und $n_Y=9$ z. B. sind $\dfrac{20}{5}=4$ und $\dfrac99=1$ Beiträge zu leisten, also $e=\sqrt5\approx2{,}236$. Die Reihenfolge der Gruppen, d. h. die Schätzung $\mu_Y-\mu_X$, ändert die Zeichen beider Endpunkte und tauscht sie aus; das Intervall $[1,5]$ wird zum Beispiel zu $[-5,-1]$.
:::

:::definizione{#welch titolo="Welch-Intervall"}
Sind beide Variationen unbekannt, so wird für Proben, die von normalverteilten Grundgesamtheiten unabhängig sind, der **Bereich von Welch** verwendet, der unterschiedliche Variationen in beiden Populationen erlaubt. Es seien $n_X,n_Y>1$ und $S_X^2,S_Y^2$ die richtigen Stichprobenvarianten. indiziert mit $v_X=\dfrac{S_X^2}{n_X}$ und $v_Y=\dfrac{S_Y^2}{n_Y}$ die geschätzten Beiträge zur Varianz der Differenz,
$$
\begin{aligned}
e_W&=\sqrt{v_X+v_Y},\\[6pt]
\nu_W&=\frac{(v_X+v_Y)^2}{
\frac{v_X^2}{n_X-1}+\frac{v_Y^2}{n_Y-1}}.
\end{aligned}
$$
Der Unterschied $\bar X-\bar Y$ ist das Zentrum und $t_{\nu_W,1-\frac{\alpha}{2}}e_W$ die Halbbreite. Die t-Verteilung mit $\nu_W$ Freiheitsgraden entspricht der Verteilung des Pivots, so dass die Abdeckung ungefähr ist. Die Zahl $\nu_W$ ist in der Regel keine Ganzzahl, während Tabellen nur Ganzzahlgrade der Freiheit auflisten. Das Quantil t nimmt bei der Zunahme der Freiheitsgrade ab, so dass man das gesamte untere Mittel benutzt, das mindestens so groß wie das mit $\nu_W$ und damit einen nicht engeren Bereich gibt. Mit $\nu_W=18{,}4$ zum Beispiel wird $\nu=18$, mit $t_{18,0{,}975}\approx2{,}101$, anstelle von $t_{19,0{,}975}\approx2{,}093$.
:::

:::esempio{titolo="Zwei gleiche Varianzbeiträge"}
Zwei unabhängige Stichproben der Größe $10$ haben erwartungstreue Stichprobenvarianzen $40$ und $40$. Jeder Beitrag ist die durch den Stichprobenumfang dividierte Stichprobenvarianz, also $v_X=v_Y=\dfrac{40}{10}=4$ und der geschätzte Standardfehler ist $\sqrt{4+4}=\sqrt8$. Welchs Formel gibt $\nu_W=\dfrac{(4+4)^2}{\frac{16}{9}+\frac{16}{9}}=\dfrac{64}{\frac{32}{9}}=18$. Wenn die beobachtete Differenz $6$ und die Menge $t_{18,0{,}975}$ ca. $2{,}101$ beträgt, beträgt die Fehlerspanne $2{,}101\cdot\sqrt8\approx5{,}943$. Das Intervall beträgt also etwa $[0{,}057,11{,}943]$.
:::

:::osservazione
Betrachten Sie unabhängige Stichproben aus normalverteilten Grundgesamtheiten mit derselben unbekannten positiven Varianz und $n_X,n_Y>1$. In diesem Fall werden die Summen der Quadratabweichungen der beiden Gruppen gepoolt, und die **gepoolte Varianz** ist ihre Summe geteilt durch die Gesamtfreiheitsgrade $n_X+n_Y-2$:
$$
S_C^2=\frac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{n_X+n_Y-2}.
$$
So haben z.B. zwei Gruppen von Größen $5$ und $7$ mit Stichprobenvarianzen $4$ und $9$ eine gepoolte Varianz $\dfrac{4\cdot4+6\cdot9}{10}=7$. Der geschätzte Standardfehler der Differenz ist $S_C\sqrt{\dfrac1{n_X}+\dfrac1{n_Y}}$, und der Pivot für die Differenz hat eine t-Verteilung mit $n_X+n_Y-2$ Freiheitsgraden. Die Verteilung ist genau, weil unter Normalität und mit einer gemeinsamen Varianz $\sigma^2$ die Menge $\dfrac{(n_X-1)S_X^2+(n_Y-1)S_Y^2}{\sigma^2}$ die Summe zweier unabhängiger Chi-Quadrat-Variablen mit $n_X-1$ und $n_Y-1$ Freiheitsgraden ist, so dass sie eine Chi-Quadrat-Verteilung mit $n_X+n_Y-2$ Freiheitsgraden hat und unabhängig von den beiden Mitteln ist. Wenn sich die Populationsvarianzen unterscheiden können, wird stattdessen das Intervall von Welch verwendet.
:::

:::osservazione
Wenn die Zahl der Gruppen auf gleichem Niveau verändert werden kann, wird der Standardfehler durch die Erhöhung der Gruppe mit dem größten Beitrag noch geringer. Berücksichtigt werden die bekannten Beiträge $4$ und $1$ des Beispiels des Vergleichs mit bekannten Varianzen, mit Standardfehler $\sqrt5\approx2{,}236$. Vierfacher erster Beitrag wird der erste Beitrag zu $\dfrac44=1$ und die Summe sinkt von $5$ auf $2$, so dass der Standardfehler $\sqrt2\approx1{,}414$ wird. Vierfacher Beitrag wird der zweite Beitrag zu $\dfrac14=0{,}25$ und die Summe sinkt von $5$ auf $4{,}25$, so dass der Standardfehler $\sqrt{4{,}25}\approx2{,}062$ wird. Vergleichen Sie die Summen von Varianzen und nehmen Sie dann ihre quadratischen Wurzeln. Die Stichprobengröße allein bestimmt nicht, welcher Beitrag größer ist, da der Zähler jedes Beitrags auch die Varianz enthält.
:::

## Gepaarte Differenzen

:::teorema{#appaiate titolo="t-Intervall für die Differenzen"}
Werden die gleichen Einheiten zweimal gemessen, beispielsweise vor und nach einer Justierung, sind die beiden Messungen an einer Einheit nicht unabhängig. $(X_i,Y_i)$ seien beide voneinander unabhängige Paare, und $D_i=X_i-Y_i$ seien der Unterschied für Paar $i$. Wenn die $n>1$ Unterschiede die gleiche Normalverteilung mit positiver Varianz aufweisen, ist das genaue Intervall für ihren Populations-Mittelwert
$$
\left[\bar D-t_{n-1,1-\frac{\alpha}{2}}\frac{S_D}{\sqrt n},
\ \bar D+t_{n-1,1-\frac{\alpha}{2}}\frac{S_D}{\sqrt n}\right].
$$
Hier ist $\bar D$ das Stichprobenmittel der Differenzen und $S_D$ ihre Stichprobenstandardabweichung unter Verwendung der Grad-of-Freedom Korrektur. Das Ergebnis ist das t-Intervall für den Mittelwert der Differenzenprobe, da die analysierten Einheiten die $n$ Unterschiede sind, eine pro Paar.
:::

:::esempio{titolo="Vorher-nachher-Vergleich"}
An einer Anlage werden vor und nach einer Anpassung die gleichen vier Elemente gemessen. Die Unterschiede, nach minus vorher, sind $1$, $2$, $3$ und $2\,\mathrm{mm}$. Die Mittelwerte sind $2\,\mathrm{mm}$, die Abweichungen vom Mittelwert sind $-1$, $0$, $1$ und $0\,\mathrm{mm}$, und die Summe ihrer Quadrate ist $2\,\mathrm{mm}^2$. Also $s_D=\sqrt{\dfrac23}\,\mathrm{mm}$ und Standardfehler $\dfrac{s_D}{\sqrt4}=\sqrt{\dfrac16}\,\mathrm{mm}\approx0{,}408\,\mathrm{mm}$. Unter der Annahme der Normalität der Unterschiede und unter Verwendung $t_{3,0{,}975}\approx3{,}182$, die Fehlerspanne ist etwa $1{,}299\,\mathrm{mm}$ und das Intervall ist ca. $[0{,}701,3{,}299]\,\mathrm{mm}$. Es gibt vier unabhängige Einheiten, weil jeder Gegenstand einen Unterschied trägt.
:::

:::osservazione
Zwei Messungen an derselben Einheit haben in der Regel positive Kovarianz, da ein Element dicker als die anderen vor der Einstellung danach dicker bleibt. Die Varianz der Differenz ist
$$
\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)-2\operatorname{Cov}(X,Y).
$$
Mit $\operatorname{Var}(X)=25$, $\operatorname{Var}(Y)=16$, und $\operatorname{Cov}(X,Y)=18$ gibt dies zum Beispiel $25+16-36=5$, während die Kovarianz zu ignorieren $41$ ergibt. Das Modell der unabhängigen Stichprobe setzt den letzten Term auf Null. Bei gekoppelten Daten enthält der aus den Unterschieden berechnete Standardfehler bereits die Kovarianz zwischen Messungen auf derselben Einheit.
:::

:::attenzione{titolo="Prüfung der Paarbildung"}
Auf drei Instrumenten sind die ersten Messwerte $10$, $13$ und $16$, während die nächsten Messwerte in derselben Reihenfolge $12$, $14$ und $19$ betragen. Die beobachteten Unterschiede sind $2$, $1$ und $3$. Wenn man die letzten beiden Lesungen später austauschen kann, erhält man $2$, $6$ und $-2$. Die durchschnittlichen Unterschiede bleiben in beiden Fällen $2$, da die beiden Messwerte gleich bleiben. Es ändert jedoch die Streuung der Unterschiede. Im ersten Fall $s_D=1$ sind die Abweichungen in der zweiten Fallgruppe $0$, $4$ und $-4$, also $s_D^2=\dfrac{32}{2}=16$ und $s_D=4$. Mit $t_{2,0{,}975}\approx4{,}303$ wird der Abstand zwischen dem scheinbaren Bereich von etwa $2{,}48$ und $9{,}94$ erhöht.
:::

## Stichprobenumfang und einseitige Grenzen

:::definizione{#numerosita titolo="Stichprobenumfang für eine vorgegebene Fehlerspanne"}
Bevor Sie die Daten sammeln, wählen Sie die maximal zulässige Fehlerspanne $E>0$ und finden Sie die Anzahl der erforderlichen Beobachtungen. Wenn die Standardabweichung bekannt ist, hat das zweiseitige Intervall für den Mittelwert eine Halbbreite von $z\dfrac{\sigma}{\sqrt n}$, so lösen Sie $z\dfrac{\sigma}{\sqrt n}\leq E$ für $n$. Die kleinste Stichprobenumfang ist
$$
n_{\min}=\left\lceil\left(\frac{z\sigma}{E}\right)^2\right\rceil,
$$
wobei $\lceil\cdot\rceil$ die kleinste ganze Zahl größer oder gleich seinem Argument gibt.

Für einen Anteil an der Waldmarge verwenden Sie $n\geq\dfrac{z^2p_*(1-p_*)}{E^2}$. Der Wert $p_*$, gelesen p Stern, ist der Anteil, der in der Entwurfsphase gewählt wird, z. B. der Anteil, der in einer Pilotstudie, d. h. in einer kleinen Vorprobe, beobachtet wird. Ohne vorläufige Daten nehmen Sie $p_*=\dfrac12$, weil $\dfrac12$ das Produkt $p_*(1-p_*)$ maximiert und somit die größte Spanne gibt; der resultierende Stichprobenumfang entspricht der Spanne $E$ unabhängig vom tatsächlichen Anteil. Mit $z=1{,}96$, $E=0{,}03$ und $p_*=\dfrac12$ erhalten Sie $n\geq\dfrac{1{,}96^2\cdot0{,}25}{0{,}03^2}\approx1067{,}1$, so dass $1068$ Befragten benötigt werden. Die Berechnung behebt die Breite des Wald-Intervalls; die Deckungswahrscheinlichkeit bleibt die ungefähre eines Wald-Intervalls.

::grafico{f="x*(1-x)" punti="0.5,0.25" segmenti="0.5,0,0.5,0.25;0,0.25,0.5,0.25" etichette="0.56,0.272,massimo 0,25;0.44,-0.022,0,5" xmin=-0.12 xmax=1.18 ymin=-0.04 ymax=0.31 nomi="p*,y" legenda="p_*(1-p_*)" titolo="Das Produkt $p_*(1-p_*)$ verschwindet in $0$ und $1$ und erreicht seinen Höchstwert $\dfrac14$ bei $p_*=\dfrac12$."}
:::

:::esempio{titolo="Prüfung nach dem Runden"}
Für $z=1{,}96$, $\sigma=5\,\mathrm{g}$ und $E=1{,}4\,\mathrm{g}$ beträgt die Zahl $\left(\dfrac{1{,}96\cdot5}{1{,}4}\right)^2=7^2=49$. Die Fehlerspanne bei $n=49$ ist $\dfrac{9{,}8}{7}=1{,}4\,\mathrm{g}$, genau das Maximum, das wir zugewiesen haben. Mit $48$ Maßnahmen, $\sqrt{48}<7$, so dass die Fehlerspanne $\dfrac{9{,}8}{\sqrt{48}}$ übersteigt die maximale.

Wenn der theoretische Wert zwischen zwei Ganzzahlen liegt, gerundet. Mit $E=1{,}5\,\mathrm{g}$, zum Beispiel, $\left(\dfrac{9{,}8}{1{,}5}\right)^2\approx42{,}68$, und Sie nehmen $n=43$. Die Fehlerspanne mit $43$ Maßnahmen beträgt $\dfrac{9{,}8}{\sqrt{43}}\approx1{,}494\,\mathrm{g}$, unter dem Maximum, während bei $42$ Maßnahmen würde etwa $1{,}512\,\mathrm{g}$ über dem Maximum.

::grafico{assi=0 xmin=5.3 xmax=93 ymin=-0.4 ymax=4.4 unicolore=1 f="9.8/sqrt(x)" legenda="h=\dfrac{9{,}8}{\sqrt{n}}" vettori="5.7,0,91,0;5.7,0,5.7,4.28" segmenti="5.7,1.4,49,1.4;49,0,49,1.4" punti="49,1.4" etichette="47,-0.24,49;88,-0.24,n;7,4.19,h;13,1.57,E = 1,4" titolo="Die durchgezogene Kurve zeigt die Fehlerspanne. Bei 49 Messungen wird der Grenzwert erreicht und für alle größeren ganzzahligen Stichprobenumfänge eingehalten."}
:::

::::teorema{#unilateri titolo="Untere und obere Grenze"}
In einigen Problemen kommt nur eine Seite darauf an, beispielsweise zu gewährleisten, dass der Mittelwert einen Mindestwert übersteigt. In der gleichen normalen Modell für ein Mittel mit bekannten $\sigma$, die einseitige **obere gebunden** mit Konfidenzniveau $1-\alpha$ ist $U=\bar X+z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$, was das Vertrauen gesetzt $(-\infty,U]$. Der **niedrigere Anteil** ist $L=\bar X-z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$, was dem Vertrauensset $[L,+\infty)$ entspricht. Ein Konfidenzintervall ist ein Parameterwertsatz, der als ein Konfidenzintervall aufgebaut wird; hier ist ein Halbtakt. Das Quantile hat die Ordnung $1-\alpha$, weil die gesamte Wahrscheinlichkeit $\alpha$ des Ausschlusses auf einer Seite liegt. Für normale Stichproben mit unbekannter Varianz werden $S$ anstelle von $\sigma$ und $1-\alpha$ t Menge verwendet.

:::dimostrazione
Betrachten wir die obere Grenze. Indem Sie teilen Sie sich auf $\dfrac{\sigma}{\sqrt n}>0$, die Ereignis $\mu\leq\bar X+z_{1-\alpha}\dfrac{\sigma}{\sqrt n}$ entspricht $\dfrac{\bar X-\mu}{\frac{\sigma}{\sqrt n}}\geq-z_{1-\alpha}$, d.h. a $Z\geq-z_{1-\alpha}$ für normales Pivot. Durch die Symmetrie der Norm normal, $P(Z\geq-z_{1-\alpha})=P(Z\leq z_{1-\alpha})=1-\alpha$. Für die untere Grenze ist das Ereignis $\mu\geq L$ gleich $Z\leq z_{1-\alpha}$, das Wahrscheinlichkeit $1-\alpha$ hat.
:::
::::

:::esempio{titolo="Vergleich mit einem Mindestwert"}
Ein Dienst erfordert, dass der Durchschnitt einer normalen Grundgesamtheit die Schwelle von $48$ überschreitet. Mit $\bar x=52$ Standardfehler $2$ und $z_{0{,}95}\approx1{,}645$ ist die untere Grenze von $95\,\%$ $52-1{,}645\cdot2\approx48{,}71$. Die Konfidenzintervalle $[48{,}71,+\infty)$ enthalten daher nur Werte über $48$, und bei $95\,\%$ wird der Schluss gezogen, dass der Durchschnitt **die Schwelle überschreitet**. In Kapitel 11 über Hypothesenprüfung wird derselbe Vergleich zu einer einseitigen Prüfung des Mittelwertes auf der Grundlage desselben Pivots.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-4;1.645" segmenti="1.645,0,1.645,0.1031" etichette="1.72,0.14,1,645;-0.9,0.17,0,95" xmin=-4 xmax=4 ymin=-0.04 ymax=0.46 nomi="z,y" legenda="\varphi(z)" titolo="Für die Untergrenze ist das Ereignis $\mu\geq L$ gleichbedeutend mit $Z\leq1{,}645$. Die farbige Fläche beträgt $0{,}95$ und der ausgeschlossene Anteil von $5\,\%$ liegt vollständig im rechten Randbereich der Pivotgröße."}
:::

:::osservazione
Berechnen Sie aus der gleichen normalen Probe mit bekannter Standardabweichung eine untere und eine obere Grenze, jede mit Konfidenzniveau $95\,\%$. Die Daten des Beispiels der Schwelle ergeben $L\approx48{,}71$ und $U=52+1{,}645\cdot2\approx55{,}29$. Beide Behauptungen $\mu\geq L$ und $\mu\leq U$ Sie sind zusammen, wenn die Pivot zwischen $-z_{0{,}95}$ und $z_{0{,}95}$. Die zentrale Fläche zwischen diesen beiden Quantilen ist $90\,\%$, da $5\,\%$ von jeder Seite ausgeschlossen ist, also $[48{,}71,55{,}29]$ ist ein Zwei-Sterne-Intervall von $90\,\%$. Für einen $95\,\%$-Blattarbereich wird stattdessen $z_{0{,}975}\approx1{,}96$ verwendet.
:::
