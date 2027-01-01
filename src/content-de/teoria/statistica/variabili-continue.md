---
titolo: "Stetige Zufallsvariablen und Verteilungen"
sommario: "Berechnung von Wahrscheinlichkeiten, Quantilen und Momenten aus einer Dichte und Anwendung der wichtigsten stetigen Verteilungen."
---

In Kapitel 5 nahmen die Zufallsvariablen einzelne, voneinander getrennte Werte an, etwa die Anzahl fehlerhafter Teile in einem Los. Jedem Wert war eine Wahrscheinlichkeit zugeordnet. Viele Größen wie die Wartezeit an einem Schalter oder das Gewicht einer Packung können dagegen jeden Wert eines Intervalls annehmen. Bei diesen stetigen Zufallsvariablen hat jeder einzelne exakte Wert die Wahrscheinlichkeit null. Die Wahrscheinlichkeit eines Intervalls berechnet man als Fläche unter dem Graphen einer Funktion, der sogenannten Dichte. Beträgt zum Beispiel die mittlere Lebensdauer einer Glühlampe $4$ Stunden und folgt die Lebensdauer der hier behandelten Exponentialverteilung, so ist die Wahrscheinlichkeit, dass die Lampe länger als $8$ Stunden hält, gleich $e^{-2}\approx0{,}135$.

Aus der Dichte erhält man anstelle der Summen aus Kapitel 5 die Verteilungsfunktion, die Quantilien (z. B. die Schwelle, innerhalb derer $90\%$ der Wartezeiten enden), den Erwartungswert und die Varianz. Dann kommen die stetigen Verteilungen, die im Rest des Kurses verwendet werden: Uniform, exponentiell, normal, Gamma, Chi-Quadrat, Student's t und F.

Das Kapitel gehört zum Teil des Kurses über Wahrscheinlichkeit (Kapitel 3 bis 7), der verwendet wird, um den Fehler beim Übergang von einer Stichprobe zur gesamten Grundgesamtheit zu messen. Kapitel 7 erweitert die Dichte auf mehrere Variablen. In Kapitel 8 ist die Normalverteilung die ungefähre Verteilung des Mittelwerts einer großen Stichprobe, und in den Kapiteln 10 und 11 geben die Quantilen dieser Verteilungen die Endpunkte der Konfidenzintervalle und die Testschwellen an.

## Dichte und Intervallwahrscheinlichkeiten

:::definizione{#densita titolo="Dichte einer Zufallsvariablen"}
Wie in Kapitel 5 weist eine zufällige Variable $X$ jedem Ergebnis eines Experiments eine Zahl zu; hier ist die Zahl eine Messung, die an jedem Punkt eines Intervalls fallen kann, wie z. B. die Dauer eines Tests. Das **Gesetz** von $X$, auch als Verteilung von $X$ bezeichnet, ist die Regel, die für jeden Zahlenbereich die Wahrscheinlichkeit gibt, dass $X$ auf sie fällt.

Ein Bus fährt alle $10$ Minuten und ein Student kommt zu der Haltestelle in einem zufälligen Moment. Die Wartezeit $X$ liegt in Minuten zwischen $0$ und $10$ und die Wartezeiten derselben Länge haben die gleiche Wahrscheinlichkeit. $P(2<X\le5)=\dfrac{3}{10}$, weil das Intervall von $2$ bis $5$ $3$ der $10$ Minuten umfasst. Die gleiche Zahl ist die Fläche $3\cdot\dfrac1{10}$ des Rechtecks mit Basis von $2$ bis $5$ und Höhe $\dfrac1{10}$. Jede Wahrscheinlichkeit für das Warten ist daher eine Fläche unter der Funktion gleich $\dfrac1{10}$ zwischen $0$ und $10$ und Null anderswo; die Gesamtfläche ist $1$. Wo die Werte wahrscheinlicher sind, ist die Funktion höher.

Eine **Dichte** ist eine integrierbare Funktion $f_X$, die $f_X(x)\ge 0$ für jeden $x$, $\displaystyle\int_{-\infty}^{+\infty}f_X(x)\,dx=1$ und
$$
P(a<X\le b)=\int_a^b f_X(x)\,dx
\qquad\text{für alle }a<b.
$$
Wenn $X$ eine Dichte hat, wird seine Verteilung **absolut kontinuierlich** genannt. Die Dichte ist nicht negativ, weil Wahrscheinlichkeiten nicht negativ sind, und seine Gesamtfläche ist $1$, weil dies die Wahrscheinlichkeit ist, dass $X$ einen Wert nimmt.

Die Anzahl der Punkte, bei denen die Dichte positiv ist, wird als Träger von $X$ bezeichnet, wie im diskreten Fall von Kapitel 5; für den Bus ist es $(0,10)$. Wird $X$ in Sekunden gemessen, wird $f_X(x)$ in $\mathrm{s}^{-1}$ ausgedrückt, da die Höhenzeitenbasis eine reine Zahl geben muss. Eine Dichteänderung an endlich vielen Punkten lässt alle Bereiche unverändert, weil ein Punkt eine Nullbreite hat; daher wird der Wert an den Endpunkten der Stücke, wie bei $x=0$ und $x=10$, zur Bequemlichkeit gewählt.
:::

:::esempio{titolo="Berechnung der Normierungskonstanten"}
$f_X(x)=cx$ für $0<x<2$ und $f_X(x)=0$ anderswo. Die Konstante $c$ muss so gewählt werden, dass die Gesamtfläche $1$ beträgt; aus diesem Grund wird sie als die Normalisierungskonstante bezeichnet. Man erhält
$$
1=\int_0^2 cx\,dx
  =\left[\frac{cx^2}{2}\right]_0^2=2c.
$$
Daraus folgt, dass $c=\dfrac12$, und mit diesem Wert die Funktion ist nicht negativ über die gesamte Träger. Um $P(1<X<2)$ zu finden, integrieren Sie nur von $1$ bis $2$. Die Fläche von $0$ bis $1$ ist die des Dreiecks mit Basis $1$ und Höhe $f_X(1)=\dfrac12$, also entspricht es $\dfrac{1\cdot\frac12}{2}=\dfrac14$. Die beiden Bereiche fügen sich zu $1$ hinzu, so dass die Fläche von $1$ bis $2$ $1-\dfrac14=\dfrac34$ ist.

::grafico{curve="t,t/2,0,2" legenda="f_X(x)=\dfrac{x}{2}" segmenti="2,0,2,1" area="x/2;0;1;2" xmin=-0.4 xmax=2.6 ymin=-0.12 ymax=1.22 nomi="x,y" titolo="Die farbige Fläche zeigt die Wahrscheinlichkeit, dass X zwischen 1 und 2 liegt"}

:::

::::teorema{#probabilita-puntuale titolo="Wahrscheinlichkeit an einem Punkt"}
Für den Bus hat ein Warten zwischen $3$ und $3+h$ Minuten Wahrscheinlichkeit $\dfrac{h}{10}$. Eine Wartezeit von genau $3$ Minuten ist wahrscheinlich mehr als $\dfrac h{10}$ pro $h>0$, also ist es null.

Wenn $X$ eine Dichte hat, dann $P(X=x_0)=0$ für jeden $x_0\in\mathbb R$. Folglich ist die Wahrscheinlichkeit eines Intervalls dieselbe, je nachdem, welche Endpunkte enthalten sind:
$$
P(a<X<b)=P(a\le X<b)=P(a<X\le b)=P(a\le X\le b).
$$
Für die diskreten Variablen von Kapitel 5 hingegen, einschließlich der Endpunkte, ändert sich das Ergebnis.
:::dimostrazione
Das Ereignis $\{X=x_0\}$ ist in $\{x_0-h<X\le x_0\}$ für alle $h>0$ enthalten, also $P(X=x_0)$ nicht das Integral von $f_X$ über $(x_0-h,x_0]$ überschreiten. Da $f_X$ integrierbar ist, neigt das Integral über $(x_0-h,x_0]$ zu Null als $h\to0^+$. Die Wahrscheinlichkeit des einzelnen Punktes liegt zwischen Null und einer Menge, die auf Null neigt, also ist sie Null.
:::
::::

:::attenzione{titolo="Die Dichte kann größer als eins sein"}
Der Wert $f_X(x)$ ist eine Höhe, während Wahrscheinlichkeiten Flächen sind. Die konstante Dichte auf $(0,\dfrac14)$ hat die Höhe $4$, weil seine Fläche $4\cdot\dfrac14=1$ entsprechen muss. Die Normalisierungsbedingung beschränkt somit das Integral der Dichte und lässt seine Höhe frei.

Eine positive Wahrscheinlichkeit auf einem einzelnen Wert, stattdessen, wird nicht aus keiner Dichte, für das Theorem auf die Wahrscheinlichkeit an einem Punkt. Wenn eine Wartezeit mit Wahrscheinlichkeit $\dfrac14$ Null ist, weil ein Kunde in vier Jahren den Gegenwert frei findet, hat seine Verteilung keine Dichte.
:::

## Verteilungsfunktion, Quantile und Momente

:::definizione{#ripartizione titolo="Verteilungsfunktion"}
Wie in Kapitel 5, ergibt die **Verteilungsfunktion** $F_X$ für jeden Schwellenwert $x$ die Wahrscheinlichkeit, dass $X$ $x$ nicht übersteigt. Für den Bus warten, zum Beispiel, $F_X(4)=P(X\le4)=\dfrac4{10}$, das ist der Bereich des Rechtecks zwischen $0$ und $4$. Bei einer Variable mit einer Dichte ist die Verteilungsfunktion der links vom Schwellenwert angesammelte Bereich:
$$
F_X(x)=P(X\le x)=\int_{-\infty}^x f_X(t)\,dt.
$$
Die Funktion hat drei Eigenschaften.

- $F_X$ ist nicht rückläufig, weil $x$ das Intervall der Integration erhöht und der Integral nicht negativ ist.
- $F_X$ ist kontinuierlich, weil die Fläche über Intervalle, deren Längen näher Null neigt zu Null.
- Als $x\to-\infty$ neigt die Funktion zu $0$, weil die nach links angesammelte Fläche von $x$ auf Null schrumpft. Als $x\to+\infty$ neigt es zu $1$, weil die gesamte Fläche der Dichte angesammelt wird.

Sobald $F_X$ bekannt ist, folgt die Wahrscheinlichkeit eines Intervalls aus zwei seiner Werte, ohne Integrale zu berechnen:
$$
P(a<X\le b)=F_X(b)-F_X(a),
$$
weil der zweite Begriff die bis zu $a$ angesammelte Fläche entfernt.
:::

:::esempio{titolo="Verteilungsfunktion auf drei Intervallen"}
$f_X(x)=2x$ für $0<x<1$ und Null anderswo. Wenn $0<x<1$, die angesammelte Fläche $\displaystyle\int_0^x 2t\,dt=x^2$ beträgt. Auf der linken Seite des Trägers ist die Fläche null, während auf der rechten Seite ist bereits alles aufgehäuft. Die Verteilungsfunktion entspricht somit $0$ für $x\le 0$, $x^2$ für $0<x<1$ und $1$ für $x\ge1$. Die Berechnung $F_X(1)-F_X(\dfrac12)=1-\dfrac14=\dfrac34$ gibt die Wahrscheinlichkeit, dass $X$ zwischen dem Mittelpunkt des Intervalls und seinem rechten Endpunkt fällt.
:::

:::osservazione{titolo="Von der Verteilungsfunktion zur Dichte"}
Wahrscheinlichkeiten und Schwellenwerte werden direkt aus der kumulativen Verteilungsfunktion abgelesen; der Erwartungswert und die Varianz des nächsten Abschnitts erfordern stattdessen die Dichte, die aus der Verteilungsfunktion gewonnen wird. An einem Punkt, wo $f_X$ kontinuierlich ist, gibt das grundlegende Theorem der Kalkül $F_X'(x)=f_X(x)$. Zum Beispiel hat die Verteilungsfunktion $x^2$ auf $(0,1)$ die Ableitung $2x$, die Dichte, die wir begonnen haben. Ist die Verteilungsfunktion kontinuierlich und differenzierbar auf einer endlichen Anzahl von Stücken, wird die Dichte durch Differenzierung Stück für Stück ermittelt. Ein horizontaler Verteilungsabschnitt, wie $F_X(x)=0$ mal $x\le0$, abgeleitete Null und entspricht einem Null-Wahrscheinlichkeitsintervall.

Wenn die Verteilungsfunktion einen Sprung an einem Punkt $x_0$ hat, ist die Größe des Sprungs die Wahrscheinlichkeit des Punktes, wie bei diskreten Variablen:
$$
P(X=x_0)=F_X(x_0)-F_X(x_0^-),
$$
wobei $F_X(x_0^-)$ die linke Grenze von Kapitel 5 ist. Da bei einer Dichte jeder Punkt Wahrscheinlichkeit Null hat, hat eine Variable, deren Verteilungsfunktion einen Sprung hat, keine Dichte. Für das Warten, das mit Wahrscheinlichkeit $\dfrac14$ Null ist, springt die Verteilungsfunktion von $0$ auf $\dfrac14$ bei $0$ und die Unterscheidung der Stücke ohne Sprünge gibt eine Funktion mit Bereich $\dfrac34$.
:::

:::definizione{#quantili-continui titolo="Unteres Quantil"}
Um zu wissen, wie viele Minuten der Bus in $90\%$ der Fälle ankommt, suchen Sie die Schwelle $x$ mit $F_X(x)=\dfrac{x}{10}=0{,}90$, das heißt $x=9$ Minuten.

Die Wahrscheinlichkeit links von einer Schwelle, $P(X\le x)=F_X(x)$, wird als **niedrigerer Verteilungsrand**; die Wahrscheinlichkeit rechts, $P(X>x)=1-F_X(x)$, wird als oberer Verteilungsrand bezeichnet. Sowohl $p\in(0,1)$. Das **Mengenverhältnis** $p$ ist die kleinste Schwelle, bei der der untere Verteilungsrand mindestens $p$ erreicht:
$$
q_p=\inf\{x\in\mathbb R:F_X(x)\ge p\}.
$$
Das Symbol $\inf$ bezeichnet das Infimum des Satzes. Wenn die Verteilungsfunktion kontinuierlich und um die Schwelle genau erhöht wird, ist das Quantil die einzigartige Lösung von $F_X(x)=p$, wie für den Bus.

Der **median** ist das Quantil $q_{\frac12}$, das die Wahrscheinlichkeit in zwei Hälften teilt; für den Bus beträgt es $5$ Minuten. Eine Schwelle mit Wahrscheinlichkeit $0{,}10$ rechts hat weniger als $1-0{,}10=0{,}90$ Verteilungsrand, weil die beiden Randbereiche zu einem addieren, also ist es Quantil $q_{0{,}90}$.
:::

:::esempio{titolo="Ablesen des Quantils aus der Verteilungsfunktion"}
Für eine Verteilungsfunktion in Höhe von $x^2$ zwischen $0$ und $1$ erfüllt das Quantil der Ordnung $\dfrac14$ $q_{\frac14}^2=\dfrac14$. Die Wurzel $\dfrac12$ gehört zum Intervall, also ist sie die erforderliche Schwelle. Die negative Wurzel liegt außerhalb des Intervalls, auf dem die Verteilungsfunktion $x^2$ entspricht.

::grafico{curve="t,0,-0.35,0;t,t*t,0,1;t,1,1,1.4" punti="0.5,0.25,pieno" segmenti="0,0.25,0.5,0.25;0.5,0,0.5,0.25" etichette="0.46,-0.10,0,5;-0.25,0.25,0,25" xmin=-0.35 xmax=1.42 ymin=-0.16 ymax=1.18 nomi="x,F_X" legenda=0 titolo="Die Verteilungsfunktion erreicht das Niveau $p=\dfrac14$ an der Schwelle $x=\dfrac12$"}

Das Infimum wird benötigt, wenn die Verteilungsfunktion über ein ganzes Intervall konstant auf dem Niveau $p$ bleibt. Wenn die Dichte $\dfrac12$ auf $(0,1)$ und $(3,4)$ und Null anderswo entspricht, entspricht die Verteilungsfunktion $\dfrac12$ für jede $x$ zwischen $1$ und $3$, so dass alle diese Schwellenwerte $F_X(x)=\dfrac12$ lösen. Die Definition wählt die kleinste, daher $q_{\frac12}=1$.
:::

## Erwartungswert und Varianz

:::definizione{#momenti-continui titolo="Momente einer Verteilung mit Dichte"}
In Kapitel 5 war der Erwartungswert einer diskreten Variable die Summe der Werte, die durch ihre Wahrscheinlichkeiten gewichtet wurden, $E[X]=\sum x\,p_X(x)$. Mit einer Dichte hat das Intervall von $x$ bis $x+dx$ eine Wahrscheinlichkeit von etwa $f_X(x)\,dx$, so dass die Summe zu einem Integral wird. Wenn $\int_{\mathbb R}|x|f_X(x)\,dx$ endlich ist, ist der **Erwartungswert**
$$
E[X]=\int_{\mathbb R}x f_X(x)\,dx.
$$
Wenn $\int_{\mathbb R}x^2f_X(x)\,dx$ auch endlich ist, definieren wir
$$
\begin{aligned}
E[X^2]&=\int_{\mathbb R}x^2 f_X(x)\,dx,\\[6pt]
\operatorname{Var}(X)&=E[X^2]-E[X]^2.
\end{aligned}
$$
Die erste Formel integriert die Quadratwerte, die durch die Dichte gewichtet werden. Die Integrale von $x^k f_X(x)$ werden **Momente** der Verteilung genannt: $E[X]$ ist der erste Moment und $E[X^2]$ der zweite Moment.

Die **Varianz** ist der Erwartungswert der quadrierten Abweichung vom Mittelwert, $\operatorname{Var}(X)=E[(X-E[X])^2]$. Die Berechnungsformel folgt durch Erweiterung des Quadrats und Verwendung der Linearität der Erwartung, $E[aU+bW]=aE[U]+bE[W]$. Die Standardabweichung ist die Quadratwurzel der Varianz. Der Erwartungswert gibt das Zentrum der Verteilung an, wie z.B. die mittlere Wartezeit an einem Zähler, und die Standardabweichung gibt den typischen Abstand der Werte von diesem Zentrum an. Wenn $X$ in Metern gemessen wird, haben $E[X]$ und die Standardabweichung Einheiten von $\mathrm m$, während die Varianz Einheiten von $\mathrm{m}^2$ hat.
:::

:::esempio{titolo="Momente einer wachsenden Dichte"}
Für $f_X(x)=2x$ auf $(0,1)$ haben wir
$$
E[X]=\int_0^1 x\cdot2x\,dx=\left[\frac{2x^3}{3}\right]_0^1=\frac23,
\qquad
E[X^2]=\int_0^1 x^2\cdot2x\,dx=\left[\frac{x^4}{2}\right]_0^1=\frac12.
$$
Die Varianz ist daher $\dfrac12-\dfrac49=\dfrac1{18}$. Der Mittelwert liegt über dem Mittelpunkt $\dfrac12$ des Intervalls, da die Dichte in Intervallen rechts höher ist als bei ihren Gegenstücken links.
:::

:::osservazione{titolo="Wirkung einer affinen Transformation"}
Wenn $Y=aX+b$ und $E[X^2]$ endlich sind, ergibt die Linearität der Erwartungswert $E[Y]=aE[X]+b$. Die Subtraktion der Mittel ergibt $Y-E[Y]=a(X-E[X])$, also $\operatorname{Var}(Y)=a^2\operatorname{Var}(X)$. Für die Standardabweichung beträgt der Faktor $|a|$, die Quadratwurzel von $a^2$.

Eine Umwandlung von Sekunden zu Minuten teilt die Werte und die Standardabweichung durch $60$, während die Varianz durch $60^2=3600$ geteilt wird; eine Standardabweichung von $30\,\mathrm s$ wird $0{,}5\,\mathrm{min}$, und die Varianz wird von $900\,\mathrm{s}^2$ auf $0{,}25\,\mathrm{min}^2$ erhöht.
:::

## Gleichverteilung

:::definizione{#uniforme titolo="Gleichverteilung auf einem Intervall"}
Die Buswarte hat eine konstante Dichte auf $(0,10)$, und eine solche Verteilung wird Uniform genannt. Für $a<b$, die Notation $X\sim U(a,b)$, lesen "$X$ hat eine **uniform** Verteilung auf $(a,b)$", bedeutet, dass $X$ konstante Dichte $\dfrac1{b-a}$ auf $(a,b)$ und Null Dichte anderswo. Die Höhe ist die gegenseitige der Intervalllänge $b-a$, so dass das Dichte-Rechteck eine Fläche hat.

Um eine Wahrscheinlichkeit zu finden, nehmen Sie die Länge des Teils des gewünschten Intervalls, der innerhalb $(a,b)$ liegt und teilen Sie es durch $b-a$, wie für den Bus, dessen Wartezeit hat Verteilung $U(0,10)$.
:::

:::esempio{titolo="Über den Träger hinausreichendes Intervall"}
Eine Lieferung kommt zwischen $8$ und $12$ Uhr mit einheitlicher Zeit in diesem Bereich, d.h. mit Gesetz $U(8,12)$. Eine Ankunft nach $10$ und vor $13$ hat die gleiche Wahrscheinlichkeit wie eine Ankunft zwischen $10$ und $12$, da die Dichte nach $12$ gleich Null ist. Der Teil des Intervalls innerhalb des Trägers dauert zwei Stunden, so dass die Wahrscheinlichkeit $\dfrac24=\dfrac12$. Die einheitliche Verteilung gibt den gleichen Wahrscheinlichkeiten für die gleichen Intervalle innerhalb des Trägers.

::grafico{linee="0,0 8,0;8,0.25 12,0.25;12,0 14.4,0" area="0.25;0;10;12" segmenti="8,0,8,0.25;12,0,12,0.25;13,0,13,0.12;0,0.25,8,0.25" etichette="13,0.15,13;0.9,0.27,0,25" xmin=-0.6 xmax=14.6 ymin=-0.04 ymax=0.34 nomi="x,f_X" legenda=0 titolo="Dichte von $U(8,12)$ mit Höhe $\dfrac14$. Vom Intervall von $10$ bis $13$ zählt nur der Teil bis $12$ mit Fläche $2\cdot\dfrac14=\dfrac12$"}

:::

::::teorema{#parametri-uniforme titolo="Quantile und Momente der Gleichverteilung"}
Wenn $X\sim U(a,b)$ mit $a<b$, dann
$$
q_p=a+p(b-a),\qquad E[X]=\frac{a+b}{2},
\qquad \operatorname{Var}(X)=\frac{(b-a)^2}{12}.
$$
Das Quantil wird durch Verschieben eines Bruchteils $p$ der Länge des Intervalls von $a$ gefunden. Die Varianz hängt nur von der Länge $b-a$ des Intervalls ab. Für die Lieferung mit Gesetz $U(8,12)$ erhalten Sie $q_{0{,}25}=8+0{,}25\cdot4=9$, $E[X]=10$ und $\operatorname{Var}(X)=\dfrac{16}{12}=\dfrac43$.
:::dimostrazione
Für $a<x<b$ ist die Verteilungsfunktion der Bereich des Rechtecks zwischen $a$ und $x$, d. h. $\dfrac{x-a}{b-a}$. Die Lösung $\dfrac{q_p-a}{b-a}=p$ gibt die Quantilformel. Für den Mittelwert, integrieren $x$ über $(a,b)$ und teilen durch $b-a$. Man erhält $\dfrac{b^2-a^2}{2(b-a)}=\dfrac{a+b}{2}$. Für die Varianz, Satz $V=\dfrac{X-a}{b-a}$, die Verteilung $U(0,1)$ hat. Da $E[V]=\dfrac12$ und $E[V^2]=\displaystyle\int_0^1 v^2\,dv=\dfrac13$ haben wir $\operatorname{Var}(V)=\dfrac13-\dfrac14=\dfrac1{12}$. Es hat $X=a+(b-a)V$, also für die Wirkung einer nah aneinander orientierten Transformation, die Varianz von $X$ ist $(b-a)^2\operatorname{Var}(V)=\dfrac{(b-a)^2}{12}$.
:::
::::

## Exponentialverteilung

:::definizione{#esponenziale titolo="Exponentialverteilte Wartezeit"}
Bei einem Schalter kommen die Kunden nach einem homogenen Poisson-Prozess der Intensität $2$ Ankünfte pro Minute (Kapitel 5), so dass die Anzahl der Ankünfte in $t$ Minuten Poissons Parameter $2t$ liest. Die Zeit $X$ bis zur ersten Ankunft beträgt $t$ Minuten, genau wenn niemand in den ersten $t$ Minuten ankommt. Die Poisson-Masse bei Null ist $e^{-2t}\dfrac{(2t)^0}{0!}=e^{-2t}$, daher
$$
P(X>t)=P(\text{keine Ankunft in }t\text{ Minuten})=e^{-2t},\qquad t\ge0.
$$
Die Verteilungsfunktion ist daher $F_X(t)=1-e^{-2t}$ für $t\ge0$ und, differenzierend, die Dichte von $X$ ist $2e^{-2t}$ für $t>0$.

Eine Variable $X$ hat **exponentielles Gesetz** mit $\lambda>0$ Rate, wenn seine Dichte $\lambda e^{-\lambda x}$ mal $x>0$ und Null an anderer Stelle ist. Die Rate $\lambda$ (lesen Lambda) ist die durchschnittliche Anzahl der Ereignisse pro Zeiteinheit, wie die Intensität des Poisson-Prozesses, und seine Einheiten sind die Gegenseitigkeit der Zeiteinheiten; an der Zähler $\lambda=2\,\mathrm{min}^{-1}$. Für $t\ge0$ ergibt die Integration der Dichte von $t$ bis Unendlichkeit
$$
P(X>t)=\int_t^{+\infty}\lambda e^{-\lambda x}\,dx=\Bigl[-e^{-\lambda x}\Bigr]_t^{+\infty}=e^{-\lambda t},
\qquad F_X(t)=1-e^{-\lambda t}.
$$
Die Funktion $t\mapsto P(X>t)$ wird als **Überlebende Funktion** bezeichnet; der Name stammt von Lebenszeiten, für die $P(X>t)$ die Wahrscheinlichkeit ist, dass ein Bauteil noch zum Zeitpunkt $t$ arbeitet. Für $0\le a<b$ ist die Wahrscheinlichkeit zwischen $a$ und $b$ $e^{-\lambda a}-e^{-\lambda b}$, weil der Verteilungsrand jenseits von $b$ vom Verteilungsrand jenseits von $a$ subtrahiert wird.
:::

:::osservazione{titolo="Skala, Varianz und Quantil"}
Die Integration von $x\lambda e^{-\lambda x}$ und $x^2\lambda e^{-\lambda x}$ durch Teile über $(0,+\infty)$ ergibt $E[X]=\dfrac1\lambda$ und $E[X^2]=\dfrac{2}{\lambda^2}$. Also gilt $\operatorname{Var}(X)=\dfrac{2}{\lambda^2}-\dfrac{1}{\lambda^2}=\dfrac1{\lambda^2}$. Der reziproke $\dfrac1\lambda$ der Rate wird als Parameter **scale** bezeichnet und entspricht der mittleren Wartezeit, z.B. $\dfrac12$ Minuten am Zähler. Aus der Gleichung $1-e^{-\lambda q_p}=p$ erhalten wir $e^{-\lambda q_p}=1-p$ und, unter Logarithmen,
$$
q_p=-\frac{\log(1-p)}{\lambda}.
$$
Hier bezeichnet $\log$ den natürlichen Logarithmus. Wenn die Rate $\dfrac14\,\mathrm{min}^{-1}$ beträgt, ist der Durchschnitt $4\,\mathrm{min}$ und der Median $-4\log\dfrac12=4\log 2\approx2{,}77\,\mathrm{min}$. Der Median ist kleiner als der Mittelwert, weil $\log 2<1$.

::grafico{curve="t,exp(-t/4)/4,0,16" area="exp(-x/4)/4;0;0;2.7726" segmenti="2.7726,0,2.7726,0.125;4,0,4,0.09197" etichette="3.9,0.14,mediana;5.1,0.105,media" xmin=-0.6 xmax=16.5 ymin=-0.025 ymax=0.3 nomi="x,f_X" legenda="f_X(x)=\dfrac14e^{-x/4}" titolo="Exponentialdichte mit Rate $\dfrac14$. Die farbige Fläche beträgt $\dfrac12$ und endet am Median $4\log 2\approx2{,}77$ links vom Mittelwert $4$"}

:::

::::teorema{#assenza-di-memoria titolo="Gedächtnislosigkeit"}
Eine Glühbirne hat exponentielle Lebensdauer mit Durchschnitt $4\,\mathrm{h}$, dann Rate $\dfrac14\,\mathrm{h}^{-1}$ und dauert mehr als $4$ Stunden mit Wahrscheinlichkeit $e^{-\frac14\cdot4}=e^{-1}$. Wenn es bereits seit $10$ Stunden, die Wahrscheinlichkeit, dass es dauert weitere $4$ Stunden ist
$$
P(X>14\mid X>10)=\frac{e^{-\frac{14}{4}}}{e^{-\frac{10}{4}}}=e^{-1},
$$
die gleiche wie für eine neue Glühbirne. Die bereits abgelaufenen Stunden ändern nicht die Wahrscheinlichkeit der folgenden; daher der Name Gedächtnislosigkeit.

Wenn $X$ eine Exponentialverteilung mit Rate $\lambda>0$ hat, dann für jeden $s,t\ge0$,
$$
P(X>s+t\mid X>s)=P(X>t).
$$
:::dimostrazione
Die bedingte Wahrscheinlichkeit von Kapitel 4 ist $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$. Da $\{X>s+t\}\subseteq\{X>s\}$ ist die Schnittmenge der beiden Ereignisse $\{X>s+t\}$. Außerdem $P(X>s)=e^{-\lambda s}>0$, so dass das Verhältnis, das die bedingte Wahrscheinlichkeit definiert ist
$$
\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}.
$$
Das Ergebnis hängt nur von $t$ und nicht von $s$ ab, so dass die verbleibende Wartezeit, abhängig vom Überleben bis $s$, dieselbe Verteilung wie die ursprüngliche Wartezeit hat.
:::
::::

:::attenzione{titolo="Gedächtnislosigkeit als Modelleigenschaft"}
Wenn $X\sim U(0,10)$, dann $P(X>6\mid X>5)=\dfrac45$ weil die Konditionierung ein Intervall von Länge fünf, vier Einheiten von denen über $6$ liegen. $P(X>1)=\dfrac9{10}$. Die exponentielle, memoryless Eigenschaft hält daher nicht für jede kontinuierliche Lebensdauer.
:::

:::esempio{titolo="Umrechnung der Zeiteinheit"}
Eine Antwortzeit von $T$ hatte Exponentialverteilung mit Durchschnitt $30\,\mathrm{s}$. In Sekunden ist die Rate $\dfrac1{30}\,\mathrm{s}^{-1}$. Für einen Schwellenwert von $90\,\mathrm{s}$, die Rate mal die Dauer ist $\dfrac{90}{30}=3$, also $P(T>90\,\mathrm{s})=e^{-3}$. In Minuten beträgt die mittlere Wartezeit $\dfrac12\,\mathrm{min}$ und die Rate $2\,\mathrm{min}^{-1}$, während die Schwelle $\dfrac32\,\mathrm{min}$ beträgt. Das Produkt ist wieder $2\cdot\dfrac32=3$. Die Wahrscheinlichkeit bleibt gleich, weil die Schwelle und die Rate in der gleichen Zeiteinheit ausgedrückt werden.
:::

## Normalverteilung und Standardisierung

:::definizione{#normale titolo="Normalverteilung"}
Die Gewichte der Pakete, die von einem Maschinenhaufen um einen zentralen Wert gefüllt werden, werden seltener, wenn sie sich von ihm entfernen, in gleicher Weise nach rechts und links. Die Mengen dieser Art werden durch die Normalverteilung beschrieben, deren Dichte bellförmig ist.

Wir schreiben $X\sim N(\mu,\sigma^2)$, wenn $X$ eine **Normalverteilung** mit Mittelwert $\mu$ (Lese mu) und Varianz $\sigma^2$ hat, wobei $\sigma>0$ (Lese sigma) die Standardabweichung ist. Seine Dichte ist
$$
f_X(x)=\frac{1}{\sigma\sqrt{2\pi}}
          \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right),
$$
wobei $\exp(u)$ $e^u$ bedeutet. Der Exponent hängt von der Quadratdistanz von $\mu$ ab, so dass Punkte, die vom Zentrum gleichermaßen entfernt sind, gleiche Dichten haben: $f_X(\mu+d)=f_X(\mu-d)$ pro $d$. Ein Gesetz mit dieser Eigenschaft heißt **symmetrisch** gegenüber $\mu$ und für jeden $d>0$ ist es $P(X<\mu-d)=P(X>\mu+d)$ wert. Insbesondere hat jede der beiden durch $\mu$ getrennten Halblinien Wahrscheinlichkeit $\dfrac12$.

Die Höhe in der Mitte ist $\dfrac{1}{\sigma\sqrt{2\pi}}$, so dass die Erhöhung $\sigma$ erhöht die Ausbreitung und senkt die Höhe in der Mitte, während die Gesamtfläche bleibt ein. Die Normalverteilung mit $\mu=0$ und $\sigma=1$, die mit $N(0,1)$ bezeichnet wird, wird als die **normale Normalverteilung** bezeichnet.
:::

::::teorema{#standardizzazione-normale titolo="Standardisierung der Normalverteilung"}
Die normale Dichte hat keine elementare Stammfunktion, so dass ihre Wahrscheinlichkeiten aus einer Tabelle gelesen werden. Die Standardisierung reduziert jede Normalverteilung auf die normale Norm, so dass eine einzelne Tabelle ausreicht.

Wenn $X\sim N(\mu,\sigma^2)$ mit $\sigma>0$, dann $Z=\dfrac{X-\mu}{\sigma}$ hat Verteilung $N(0,1)$. Die Schrift $\Phi$ (lesen Sie phi) für die Verteilungsfunktion der Norm normal gibt, für $a<b$,
$$
P(a<X<b)=
\Phi\!\left(\frac{b-\mu}{\sigma}\right)
-\Phi\!\left(\frac{a-\mu}{\sigma}\right).
$$
Eine Tabelle der Standard-Norm zeigt $\Phi(z)$, die Fläche links von $z$, mit einem positiven Wert von $z$; z. B. $\Phi(1{,}00)\approx0{,}8413$. Die Wahrscheinlichkeit nach rechts von $z$ ist $1-\Phi(z)$.

Umgekehrt, wenn $Z$ Standard normal ist, dann $\mu+\sigma Z$ hat Verteilung $N(\mu,\sigma^2)$. Jetzt lass $Y=aX+b$ mit $a\ne0$. Da $X=\mu+\sigma Z$, es ist $Y=(a\mu+b)+a\sigma Z$.

- Wenn $a>0$, die vorherige Regel mit Standardabweichung $a\sigma$ ergibt $Y\sim N(a\mu+b,a^2\sigma^2)$.
- Wenn $a<0$, schreiben Sie $Y=(a\mu+b)+|a|\sigma\,(-Z)$. Zwei Variablen haben die gleiche Verteilung, wenn sie jedem Intervall die gleiche Wahrscheinlichkeit zuweisen. Die Variable $-Z$ hat die gleiche Verteilung wie $Z$, weil $P(c<-Z<d)=P(-d<Z<-c)=P(c<Z<d)$, wo die letzte Gleichheit, weil die Standarddichte symmetrisch ist, etwa $0$. $-Z$ ist somit wieder normal und noch einmal $Y\sim N(a\mu+b,a^2\sigma^2)$.
:::dimostrazione
$\mu$ subtrahieren und durch $\sigma>0$ dividieren, so dass die Richtung der Ungleichungen erhalten, so $P(Z\le z)=P(X\le\mu+\sigma z)$. Im Integral für $P(X\le x)$, ersetzen $u=\dfrac{t-\mu}{\sigma}$. Das Differential $dt=\sigma\,du$ löscht den Dichtefaktor $\dfrac1\sigma$. Was bleibt, ist die Standard-Normaldichte bis $\dfrac{x-\mu}{\sigma}$ integriert, das heißt $P(X\le x)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$. Mit $x=\mu+\sigma z$ ergibt dies $P(Z\le z)=\Phi(z)$ für jeden $z$, also $Z$ hat die Standard-Normalverteilungsfunktion und $Z\sim N(0,1)$. Unter der Differenz von zwei Werten der Verteilungsfunktion ergibt sich die Intervallformel.

Für das Gegenteil, lass $Z\sim N(0,1)$ und $X=\mu+\sigma Z$. Da $\sigma>0$, es ist $P(X\le x)=P\!\left(Z\le\dfrac{x-\mu}{\sigma}\right)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$. Die Dichte von $X$ ist $\dfrac1\sigma$ mal so hoch wie die Standarddichte von $\dfrac{x-\mu}{\sigma}$, also die Dichte von $N(\mu,\sigma^2)$.
:::
::::

:::esempio{titolo="Zwei symmetrische Randbereiche"}
Für $X\sim N(40,25)$ beträgt die Standardabweichung $\sqrt{25}=5$. Die Schwellenwerte $35$ und $45$ entsprechen den standardisierten Werten $\dfrac{35-40}{5}=-1$ und $\dfrac{45-40}{5}=1$. Die Standarddichte ist symmetrisch um $0$, also entspricht die Fläche links von $-1$ der Fläche rechts von $1$, d.h. $\Phi(-1)=1-\Phi(1)$. Mit $\Phi(1)\approx0{,}84134$ ist also die Wahrscheinlichkeit des Bereichs
$$
P(35<X<45)=\Phi(1)-\Phi(-1)=2\Phi(1)-1\approx0{,}6827.
$$
Die externe Wahrscheinlichkeit ist die Summe der beiden Randbereiche und ist etwa $1-0{,}6827=0{,}3173$ wert.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-1;1" segmenti="-1,0,-1,0.24197;1,0,1,0.24197" xmin=-3.8 xmax=3.8 ymin=-0.045 ymax=0.46 nomi="z,y" legenda="f_Z(z)" titolo="Fläche zwischen den standardisierten Werten −1 und 1"}

:::

:::osservazione{titolo="Quantile der Normalverteilung"}
Sowohl $z_p$ die Bestellmenge $p$ des Standards; z.B. $z_{0{,}95}\approx1{,}645$ und $z_{0{,}975}\approx1{,}96$. Für Symmetrie gegenüber $0$ ist es $z_{1-p}=-z_p$, also $z_{0{,}025}\approx-1{,}96$. Wenn $X\sim N(\mu,\sigma^2)$, dann $q_p=\mu+\sigma z_p$, da die Vereinheitlichung dieser Schwelle gibt genau $z_p$.

Ein zentraler Bereich bei $95\%$ ist der Bereich mit Zentrum $\mu$, der $0{,}95$ Wahrscheinlichkeit enthält. Lassen Sie die $2{,}5\%$ in jedem Verteilungsrand, so dass seine Extreme sind die Mengen der Ordnung $0{,}025$ und $0{,}975$; für $N(40,25)$ geht es von $40-5\cdot1{,}96=30{,}2$ bis $40+5\cdot1{,}96=49{,}8$. Eine einzige obere Schwelle, die die $5\%$ rechts hinterlässt, verlangt das Quantil der Ordnung $0{,}95$, die $N(40,25)$ $40+5\cdot1{,}645\approx48{,}2$ wert ist.

::grafico{f="exp(-x*x/2)/sqrt(2*PI)" area="exp(-x*x/2)/sqrt(2*PI);0;-4;-1.96|exp(-x*x/2)/sqrt(2*PI);0;1.96;4" segmenti="-1.96,0,-1.96,0.05844;1.96,0,1.96,0.05844" etichette="-1.96,0.1,−1,96;1.96,0.1,1,96" xmin=-4 xmax=4 ymin=-0.045 ymax=0.46 nomi="z,f_Z" legenda="f_Z(z)" titolo="Beide farbigen Randbereiche jenseits von $z_{0{,}025}\approx-1{,}96$ und $z_{0{,}975}\approx1{,}96$ haben je die Fläche $0{,}025$"}

:::

## Gamma-, Chi-Quadrat-, Student- und Fisher-Verteilung

:::definizione{#famiglie titolo="Gamma-Verteilung und Verteilungen für die Inferenz"}
Am Zähler mit $2$ Ankunft pro Minute ist die Zeit bis zur ersten Ankunft exponentiell mit Rate $2$, während die Zeit bis zur dritten Ankunft hat eine Gamma-Verteilung mit Form $3$ und Rate $2$. In Kapitel 8 erscheint die Gammaverteilung mit Form $k$ und Geschwindigkeit $\lambda$ wieder als Verteilung der Summe von $k$ exponentiellen Wartezeiten mit Geschwindigkeit $\lambda$.

Die **Gamma Verteilung** mit Form $k>0$ und Geschwindigkeit $\lambda>0$ hat eine Dichte
$$
f_X(x)=\frac{\lambda^k}{\Gamma(k)}x^{k-1}e^{-\lambda x}
\qquad\text{für }x>0,
$$
und Nulldichte anderswo. Wenn $k$ eine Ganzzahl ist, ist die Gammaverteilung die Verteilung der Zeit bis zum $k$-ten Ankunft; mit $k=1$ nimmt die Dichte von $x=0$ aufwärts ab, während sie mit $k>1$ von Null auf ein Maximum steigt und dann abnimmt.

Das Symbol $\Gamma$ ist gelesenes Haupt-Gamma und bezeichnet die Gamma-Funktion, $\Gamma(k)=\int_0^\infty t^{k-1}e^{-t}\,dt$. Für ganze $k$, $\Gamma(k)=(k-1)!$, zum Beispiel $\Gamma(3)=2$. Die Substitution $t=\lambda x$ macht das Integral der Dichte zu $\dfrac{1}{\Gamma(k)}\displaystyle\int_0^{\infty}t^{k-1}e^{-t}\,dt=1$. Die Einstellung $k=1$ gibt die Exponentialverteilung, weil $\Gamma(1)=1$ und $x^0=1$. Mit Form $k$ und Geschwindigkeit $\lambda$, $E[X]=\dfrac{k}{\lambda}$ und $\operatorname{Var}(X)=\dfrac{k}{\lambda^2}$. Mit Form $3$ und Geschwindigkeit $2$, die Dichte ist $\dfrac{2^3}{2}x^2e^{-2x}=4x^2e^{-2x}$, das Mittel ist $\dfrac32$, und die Varianz ist $\dfrac34$. Die Ableitung $4(2x-2x^2)e^{-2x}$ verschwindet bei $x=1$, wo die Dichte am größten ist; dieser Punkt wird als Modus der Verteilung bezeichnet, wie die Art der Daten in Kapitel 2.

::grafico{curve="t,4*t*t*exp(-2*t),0,5" segmenti="1.5,0,1.5,0.44808" punti="1,0.54134,pieno" etichette="1.85,0.5,media 1,5;0.7,0.6,moda 1" xmin=-0.25 xmax=5.2 ymin=-0.06 ymax=0.68 nomi="x,f_X" legenda="f_X(x)=4x^2e^{-2x}" titolo="Gammadichte mit Formparameter $3$ und Rate $2$. Das Maximum liegt bei $x=1$, der Mittelwert bei $x=\dfrac32$"}

:::

:::osservazione{titolo="Momente der Gamma-Verteilung"}
Das Integral von $x f_X(x)$ unterscheidet sich von dem Normalisieren Integral durch eine zusätzliche Leistung von $x$. Nach der Substitution $t=\lambda x$, $E[X]=\dfrac{\Gamma(k+1)}{\lambda\Gamma(k)}$. $t^ke^{-t}$ Stück zu integrieren ergibt $\Gamma(k+1)=k\Gamma(k)$, also $E[X]=\dfrac{k}{\lambda}$. Zwei zusätzliche Befugnisse geben $E[X^2]=\dfrac{\Gamma(k+2)}{\lambda^2\Gamma(k)}=\dfrac{k(k+1)}{\lambda^2}$. Subtrahieren des Quadrats der mittleren Blätter $\operatorname{Var}(X)=\dfrac{k(k+1)-k^2}{\lambda^2}=\dfrac{k}{\lambda^2}$. Mit $k=1$ gewinnen wir die exponentielle mittlere $\dfrac1\lambda$ und die Varianz $\dfrac1{\lambda^2}$.
:::

:::definizione{#chi-quadrato-student-fisher titolo="Chi-Quadrat-, Student-t- und Fisher-F-Verteilung"}
Die folgenden drei Verteilungen sind aus Standard-Normalvariablen aufgebaut; Studenten t, zum Beispiel, gibt in Kapitel 10 das Konfidenzintervall für einen Mittelwert, wenn die Varianz unbekannt ist.

Zwei zufällige Variablen $X$ und $Y$ werden **unabhängig** genannt, wenn jedes Ereignis, das nur $X$ betrifft, unabhängig ist, im Sinne von Kapitel 4, von jedem Ereignis, das nur $Y$ umfasst; zum Beispiel $P(X\le1,\,Y\le2)=P(X\le1)\,P(Y\le2)$. Die Definition für mehrere Variablen ist in Kapitel 7 enthalten.

Wenn $Z_1,\ldots,Z_\nu$ unabhängige Standardnormalvariablen sind, mit $\nu$ (lesen Sie nu) einer positiven Ganzzahl, hat die Summe $\sum_{i=1}^\nu Z_i^2$ eine **chi-Quadrat** Verteilung mit $\nu$ Freiheitsgraden, die mit $\chi^2_\nu$ bezeichnet wird (der Buchstabe $\chi$ wird chi gelesen). Die Zahl $\nu$ der summierten Quadrate wird als die Zahl der **Freiheitsgrade** bezeichnet. In Kapitel 8 hat die Stichprobenvarianz von $n$ normalen Beobachtungen, multipliziert mit $\dfrac{n-1}{\sigma^2}$, eine Chi-Quadrat-Verteilung mit $n-1$ Freiheitsgraden. Die $\chi^2_\nu$ Verteilung ist eine Gammaverteilung mit Form $\dfrac\nu2$ und Geschwindigkeit $\dfrac12$, so dass die Formeln $\dfrac{k}{\lambda}$ und $\dfrac{k}{\lambda^2}$ geben Mittelwert $\nu$ und Varianz $2\nu$. Insbesondere hat die Summe der Quadrate von drei unabhängigen Standardnormalvariablen $3$ und Varianz $6$.

- Wenn $Z\sim N(0,1)$ und $U\sim\chi^2_\nu$ unabhängig sind, hat die Variable $T=\dfrac{Z}{\sqrt{\frac{U}{\nu}}}$ die Verteilung der Studierenden $t_\nu$ mit $\nu$ Freiheitsgraden.
- Wenn $U\sim\chi^2_r$ und $V\sim\chi^2_s$ unabhängig sind, hat die Variable $\dfrac{\frac{U}{r}}{\frac{V}{s}}$ die $F_{r,s}$ Verteilung.

Die Chi-Quadrat- und F-Verteilungen nehmen nichtnegative Werte an. Die Verteilung der Schüler nimmt Werte beider Zeichen und ist symmetrisch um $0$. $-T=\dfrac{-Z}{\sqrt{\frac{U}{\nu}}}$ und $-Z$ haben die gleiche Verteilung wie $Z$ und sind unabhängig von $U$, so dass $-T$ die gleiche Verteilung wie $T$ hat. Mit wenigen Freiheitsgraden gibt die Verteilung der Schüler mehr Wahrscheinlichkeit als die Norm, die bei Werten weit von $0$ liegt, wie die Abbildung für $t_3$ zeigt. Die Kapitel über Konfidenzintervalle und Tests verwenden die Quantilen dieser Verteilungen, wie für die normale Tabelle gelesen. In der $F_{r,s}$ Verteilung gehört der erste Index zur Zählervariable.

::grafico{f="0.367553*(1+x^2/3)^(-2);exp(-x^2/2)/sqrt(2*PI)" area="0.367553*(1+x^2/3)^(-2);0;-4.5;-1.96|0.367553*(1+x^2/3)^(-2);0;1.96;4.5" segmenti="-1.96,0,-1.96,0.07067;1.96,0,1.96,0.07067" xmin=-4.5 xmax=4.5 ymin=-0.04 ymax=0.46 nomi="t,f" legenda="t_3;N(0,1)" titolo="Dichten der $t_3$ und der Standardnormalverteilung. Jenseits von $\pm1{,}96$ entfallen auf die Normalverteilung $5\%$, auf die farbigen Randbereiche der $t_3$ zusammen etwa $0{,}145$"}

:::

## Monotone Transformationen

::::teorema{#trasformazioni titolo="Dichte bei einer monotonen Transformation"}
$X\sim U(0,1)$ sei die Seite eines Quadrats und $Y=X^2$ sei seine Fläche. Für $0<y<1$, $Y\le y$ genau wenn $X\le\sqrt y$, also $F_Y(y)=\sqrt y$ und, unterscheidend, $f_Y(y)=\dfrac{1}{2\sqrt y}$. Das gleiche Verfahren, durchgeführt für jede monotone Transformation, gibt die allgemeine Formel.

Lassen $X$ eine Dichte haben, die Null außerhalb eines Intervalls $I$ ist und $Y=g(X)$ lassen. Angenommen $g$ ist streng monoton und der Klasse $C^1$, das heißt, differenzierbar mit kontinuierlicher Ableitung, im Inneren von $I$, mit einem nicht Null-Ableitung im gesamten Inneren. Schreiben Sie $g^{-1}$ für die inverse Funktion und $g(I)$ für den Wertesatz $g$ auf $I$. Dann, für jeden $y$ im Inneren von $g(I)$, außer höchstens endlich viele Punkte,
$$
f_Y(y)=f_X\bigl(g^{-1}(y)\bigr)
       \left|\frac{d}{dy}g^{-1}(y)\right|.
$$
Die Dichte ist null außerhalb des transformierten Intervalls. Der Ableitungfaktor wandelt die Länge eines Intervalls in $y$ in die entsprechende Länge in der ursprünglichen Variable um.
:::dimostrazione
Wenn $g$ steigt, ist das Ereignis $\{Y\le y\}$ gleich $\{X\le g^{-1}(y)\}$. So $F_Y(y)=F_X(g^{-1}(y))$. Die Unterscheidung mit der Kettenregel ergibt die Dichte, die am Inversen bewertet wird, multipliziert mit der Ableitung des Inversen, die positiv ist. Wenn $g$ sinkt, kehrt sich die Ungleichung um und das Ereignis $\{Y\le y\}$ ist das gleiche wie $\{X\ge g^{-1}(y)\}$. Da einzelne Punkte Null Wahrscheinlichkeit haben, $F_Y(y)=1-F_X(g^{-1}(y))$. Die Differenzierung führt ein Minuszeichen ein, das das Produkt positiv macht, weil die Ableitung des Inversen negativ ist. In beiden Fällen wird das Ergebnis mit dem absoluten Wert der Ableitung geschrieben.
:::
::::

:::esempio{titolo="Fallende affine Transformation"}
Wenn $X\sim U(1,4)$ und $Y=9-2X$ die transformierten Endpunkte $7$ und $1$ sind. Die Dichte von $Y$ verschwindet also außerhalb von $(1,7)$. Die Inverse ist $x=\dfrac{9-y}{2}$ und die Ableitungen $-\dfrac12$. Die Dichte von $X$ entspricht $\dfrac13$ auf $(1,4)$, also im Inneren der Stütze $f_Y(y)=\dfrac13\cdot\left|-\dfrac12\right|=\dfrac16$. Die Fläche ist immer noch $6\cdot\dfrac16=1$, weil sich die Länge der Stütze von $3$ auf $6$ verdoppelt hat und die Höhe halbiert hat.
:::

:::esempio{titolo="Zwei Zweige bei einer quadratischen Transformation"}
Sowohl $X\sim U(-2,2)$ als auch $Y=X^2$. Die Funktion $x^2$ verringert sich auf $(-2,0)$ und erhöht sich auf $(0,2)$, so dass es nicht monoton ist und das Theorem auf monotonen Transformationen nicht gilt. Stattdessen berechnen wir die Verteilungsfunktion. Für $0<y<4$ entspricht $X^2\le y$ $-\sqrt y\le X\le\sqrt y$. Das Intervall hat Länge $2\sqrt y$ und die Dichte von $X$ entspricht $\dfrac14$, also $F_Y(y)=\dfrac{2\sqrt y}{4}=\dfrac{\sqrt y}{2}$ für $0<y<4$. Die Dichte ist $f_Y(y)=\dfrac1{4\sqrt y}$ im gleichen Intervall. Draußen sind $F_Y$ gleich $0$ links und $1$ rechts. Zufällige Vektoren und Transformationen, die mehrere Komponenten betreffen, werden in Kapitel 7 über gemeinsame Verteilungen diskutiert.

::grafico{curve="t,t*t,-2,2" linee="-2,1 2,1" punti="-1,1,pieno;1,1,pieno" segmenti="-1,0,-1,1;1,0,1,1" poligoni="-1,0 1,0 1,-0.21 -1,-0.21" xmin=-2.4 xmax=2.4 ymin=-0.45 ymax=4.55 nomi="x,y" legenda="y=x^2" titolo="Zur Schwelle $y=1$ gehören zwei Wurzeln. Der Streifen auf der horizontalen Achse zeigt die Werte von $X$ mit $Y\le 1$"}
:::

:::osservazione{titolo="Wahrscheinlichkeit und Dichte der transformierten Variablen"}
Für eine einzige Wahrscheinlichkeit von $Y=g(X)$ genügt es, das Ereignis in Bezug auf $X$ umzuschreiben. $X\sim U(-2,2)$, zum Beispiel, $X^2>1$ entspricht $X<-1$ oder $X>1$; die beiden Ereignisse sind disjoint, so
$$
P(X^2>1)=P(X<-1)+P(X>1)=\frac14+\frac14=\frac12.
$$
Die vollständige Verteilung von $Y$ wird statt dessen durch Berechnung der kumulativen Verteilungsfunktion an einer variablen Schwelle $y$ und Differenzierung auf den einzelnen Teilen, wo sie variiert, gefunden. Wenn die Transformation mehrere Zweige hat und die Frage eine einzige Schwelle betrifft, vermeidet die erste Methode die Berechnung der gesamten Verteilungsfunktion.
:::
