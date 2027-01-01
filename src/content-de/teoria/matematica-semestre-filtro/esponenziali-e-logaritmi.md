---
titolo: "Exponentialfunktionen, Logarithmen und Anwendungen"
sommario: "Exponential- und Logarithmusfunktionen, Gleichungen und Anwendungen auf pH-Wert, Schallintensität und Halbwertszeit."
---

## Exponentielles Wachstum und exponentielle Abnahme

:::definizione{#esponenziale titolo="Exponentialfunktion"}
Sei $a$ eine positive reelle Zahl, die von eins verschieden ist. Die **Exponentialfunktion** zur Basis $a$ ordnet jedem reellen Exponenten $x$ den Wert $a^x$ zu. Die Basis bleibt fest, während sich der Exponent ändert. Der Definitionsbereich ist $\mathbb R$, die Wertemenge ist $(0,+\infty)$. Wegen $a^0=1$ verläuft der Graph durch den Punkt $(0,1)$.

Die Erhöhung um $x$ multipliziert den Wert um $a$ seit $a^{x+1}=a^x\cdot a$. Wenn $a>1$, die Funktion ist streng erhöht. Wenn $0<a<1$, ist es streng rückläufig. In beiden Fällen ist die horizontale Achse ein Asymptote. Die Kurve nähert sich im ersten Fall als $x\to-\infty$ und im zweiten als $x\to+\infty$.
:::

:::esempio{titolo="Potenzen von zwei und von einem Halb"}
Für $x=-1,0,1,2$ nimmt die Funktion $y=2^x$ die Werte $\dfrac12,1,2,4$ bzw. Bei den gleichen Exponenten nimmt die Funktion $y=\left(\dfrac12\right)^x$ die Werte $2,1,\dfrac12,\dfrac14$ ein. Die zweite Kurve ist die Reflexion der ersten über die vertikale Achse, seit $\left(\dfrac12\right)^x=2^{-x}$. Ein negativer Exponent gibt also den Kehrwert der entsprechenden Potenz. So entspricht beispielsweise der Punkt $(1,2)$ der ersten Kurve dem Punkt $(-1,2)$ der zweiten.

::grafico{f="2^x;2^(-x)" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="-1,2;0,1;1,2" legenda="y=2^x;y=\left(\dfrac12\right)^x" titolo="Die beiden Kurven sind Spiegelbilder an der senkrechten Achse."}

:::

:::definizione{#fattore titolo="Änderungsfaktor pro Intervall"}
Eine Folge positiver Messungen hat einen **konstanten Faktor** $q>0$, wenn das Verhältnis jeder Messung zur vorhergehenden immer $q$ über gleiche Intervalle beträgt. Wenn die Anfangsmessung $Q_0$ ist, dann haben wir nach $n$ Intervallen $Q_n=Q_0q^n$. Der Faktor $q$ ist dimensionslos, weil er das Verhältnis von zwei Werten derselben physikalischen Größe ist. Eine Erhöhung um $12\%$ in jedem Bereich entspricht $q=1{,}12$. Ein Rückgang um $12\%$ entspricht $q=0{,}88$.
:::

:::esempio{titolo="Änderungen mit unterschiedlichen Bezugswerten"}
In einem Modell mit konstanten Faktoren verliert ein Sensor während jedes Betriebsintervalls $20\%$ seiner Empfindlichkeit. Nach dem ersten Intervall bleibt $80\%$ seiner anfänglichen Empfindlichkeit. Der Verlust während des zweiten Intervalls beträgt $20\%$ der bereits reduzierten Empfindlichkeit. Die nach zwei Intervallen verbleibende Fraktion ist daher
$$
\frac{Q_2}{Q_0}
=\left(\frac45\right)^2
=\frac{16}{25}
=0{,}64.
$$
Der Gesamtverlust beträgt $36\%$. Um den Faktor über zwei Intervalle zu finden, multiplizieren Sie die beiden Faktoren, da das zweite Intervall mit dem am Ende des ersten erreichten Wert beginnt.
:::

:::osservazione{titolo="Interpolation zwischen zwei Intervallen"}
Ein konstanter Faktor über ganze Intervalle bestimmt die Reihenfolge der Messungen an ihren Endpunkten. Um es zu einem Zwischenzeitpunkt zu verwenden, müssen wir davon ausgehen, dass das exponentielle Modell auch für nicht integere Intervallzahlen gilt. $\Delta t>0$ sei die Dauer eines Intervalls. In diesem Fall schreiben wir $Q(t)=Q_0q^{\frac{t}{\Delta t}}$. Das Verhältnis $\dfrac{t}{\Delta t}$ zählt, wie viele Intervalle abgelaufen sind und ist daher dimensionslos. Wenn $Q_0=50$ und die Menge vierfach alle zwei Stunden, der Faktor über eine Stunde ist $\sqrt4=2$. Das stetige Modell prognostiziert somit $100$ nach einer Stunde und $200$ nach zwei Stunden. Ohne eine Annahme über die Beziehung zwischen den Messungen, die Ausgangs-und Endwerte sind auch im Einklang mit einem linearen Trend.
:::

## Logarithmen, Definitionsbereich und Umkehrfunktion

:::definizione{#logaritmo titolo="Logarithmus zur Basis a"}
Für $a>0$, $a\ne1$, und $x>0$ ist der **logarithmus** $\log_a x$ der einzigartige Exponent $u$, so dass $a^u=x$. Die Bedingung $x>0$ folgt aus dem Bereich der exponentiellen Funktion. Die Basis $a$ gibt an, welche Familie von Potenzen zu nutzen ist. Das Argument $x$ gibt die zu erhaltende Zahl an. Das Ergebnis $u$ ist der Exponent.

Zum Beispiel $\log_{10}1000=3$ seit $10^3=1000$. $\log_{10}(0{,}01)=-2$, weil $10^{-2}=0{,}01$. Das Schreiben $\ln x$ zeigt den Logarithmus auf Basis $e$, wobei $e\approx2{,}718$. Mit Basis zehn und $e$ beide Notationen in Anwendungen treffen. Basis zehn ist bequem für Dezimalstellen. Die Basis $e$ erscheint, wenn das Modell mit dem natürlichen Exponential geschrieben wird.
:::

:::esempio{titolo="Den Exponenten bestimmen"}
Um $\log_4\left(\dfrac18\right)$ zu berechnen, hilft es, die Basis und das Argument als zweier Potenzen auszudrücken. Einstellung $u$ entspricht dem Ergebnis
$$
\begin{aligned}
4^u &= \frac18,\\[6pt]
2^{2u} &= 2^{-3},\\[6pt]
u &= -\frac32.
\end{aligned}
$$
Die Basis zwei ist größer als eins, also erfordert die Gleichheit der Kräfte die Gleichheit ihrer Exponenten. Ein negatives Ergebnis entspricht einem Argument weniger als einem und einer Basis größer als einem.
:::

:::osservazione{#inverse titolo="Graphen von Umkehrfunktionen"}
Durch die Durchfahrt von $y=a^x$ auf $x=\log_a y$ wird die gegebene Menge und das Unbekannte ausgetauscht. So entspricht auf dem Graphen ein Punkt $(x,y)$ auf der exponentiellen Kurve dem Punkt $(y,x)$ auf der logarithmischen Kurve. Die beiden Graphen sind Reflexionen von einander über die Gerade $y=x$. Der Punkt $(0,1)$ auf der Exponentialkurve entspricht dem Punkt $(1,0)$ auf der logarithmischen Kurve. Das horizontale Asymptote der Exponentialkurve entspricht dem vertikalen Asymptote $x=0$ der logarithmischen Kurve.

::grafico{f="2^x;log(x)/log(2);x" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 punti="0,1;1,0;1,2;2,1" legenda="y=2^x;y=\log_2 x;y=x" titolo="Die Spiegelung an der Winkelhalbierenden vertauscht die Punktkoordinaten."}

Für $a>1$ nimmt der Logarithmus zu. Es ist negativ für $0<x<1$, Null für $x=1$ und positiv für $x>1$. Für $0<a<1$ nimmt der Logarithmus ab, so dass er für $0<x<1$ positiv und für $x>1$ negativ ist. Zum Beispiel $\log_{\frac12}4=-2$ seit $\left(\dfrac12\right)^{-2}=4$. Das Vorzeichen muss daher sowohl aus dem Argument als auch aus der Basis bestimmt werden.
:::

:::attenzione{titolo="Argumente gleich null oder negativ"}
Über die reellen Zahlen sind die Logarithmen von Null und von negativen Zahlen undefiniert. $\log_2(3-x)$ erfordert zum Beispiel $3-x>0$, also $x<3$. Für $x=4$ ist das Argument $-1$. Keine reelle Potenz von zwei hat diesen Wert.
:::

:::esempio{titolo="Anordnung der Argumente bei einer Basis kleiner als eins"}
Betrachten wir die Ungleichung $\log_{\frac12} x>2$. Zuerst benötigen Sie $x>0$. Da $\left(\dfrac12\right)^2=\dfrac14$ ist die rechte Seite $\log_{\frac12}\left(\dfrac14\right)$. Die logarithmische Funktion mit der Basis eine Hälfte ist streng abnehmend. Der Wert ist daher größer als zwei, wenn sein Argument weniger als ein Viertel beträgt. Die beiden Bedingungen, die gleichzeitig zu halten sind
$$
\begin{cases}
x>0,\\
x<\frac14.
\end{cases}
$$
Das Argument $\dfrac18$ liegt in diesem Intervall und sein Logarithmus ist drei. Der Wert $\dfrac12$ liegt außerhalb des Intervalls und sein Logarithmus ist eins. Wenn die Basis größer als eine wäre, würden die Argumente in die gleiche Richtung wie ihre Logarithmen angeordnet werden.
:::

## Eigenschaften und Basiswechsel

::::teorema{#proprieta titolo="Logarithmen von Produkten, Quotienten und Potenzen"}
Für $a>0$, $a\ne1$, $x>0$, $y>0$ und $r\in\mathbb R$ halten die folgenden Identitäten
$$
\begin{aligned}
\log_a(xy)&=\log_a x+\log_a y,\\[6pt]
\log_a\left(\frac{x}{y}\right)&=\log_a x-\log_a y,\\[6pt]
\log_a(x^r)&=r\log_a x.
\end{aligned}
$$
Die drei Identitäten verwandeln Operationen auf positive Mengen in Operationen auf Exponenten. Zum Beispiel erlauben sie uns in wissenschaftlicher Notation, den Beitrag eines Koeffizienten von dem einer Potenz von zehn zu trennen.

:::dimostrazione
Die beiden Argumente als Potenzen derselben Basis ausdrücken. $u=\log_a x$ und $v=\log_a y$. Durch Definition $x=a^u$ und $y=a^v$. Die Regeln für die Befugnisse
$$
xy=a^{u+v},\qquad \frac{x}{y}=a^{u-v},\qquad x^r=a^{ur}.
$$
Für jedes positive Argument gibt der Logarithmus zu Basis $a$ den Exponenten von $a$ in der entsprechenden Gleichung an. Die Ergebnisse sind also in Ordnung $u+v$, $u-v$ und $ur$.
:::
::::

:::esempio{titolo="Vorfaktor und Größenordnung trennen"}
Sowohl $w=2\cdot10^{-3}$. Der Koeffizient $2$ liegt zwischen $1$ und $10$. Da der Basis-ten Logarithmus steigt, liegt $\log_{10}2$ zwischen $0$ und $1$. Daraus folgt, dass $\log_{10}w$ zwischen $-3$ und $-2$ liegt. Für eine numerische Berechnung, gegeben $\log_{10}2\approx0{,}301$, ergibt sich
$$
\begin{aligned}
\log_{10}w
&=\log_{10}2+\log_{10}(10^{-3})\\[6pt]
&\approx 0{,}301-3=-2{,}699.
\end{aligned}
$$
Die Schätzung liegt im vorausgesagten Intervall. Diese Schätzung ermöglicht es, einen Zeichenfehler zu erfassen, bevor das Ergebnis in einer späteren Berechnung verwendet wird.
:::

:::osservazione{#cambio-base titolo="Basiswechsel"}
$a$ und $b$ seien zwei positive Basen, die nicht eine sind, und $x>0$. Die Einstellung $u=\log_a x$ ergibt $a^u=x$. Nehmen Sie den Logarithmus auf Basis $b$ von beiden Seiten und verwenden Sie das Potenzgesetz. Es ist bekannt, dass
$$
u\log_b a=\log_b x,\qquad
\log_a x=\frac{\log_b x}{\log_b a}.
$$
Da $a\ne1$ ist der Nenner ungleich Null. Zum Beispiel,
$\log_8 4=\dfrac{\ln 4}{\ln 8}=\dfrac{2\ln 2}{3\ln 2}=\dfrac23$. Die Basisänderungsformel erlaubt uns auch die Verwendung einer Basis, die auf einem Rechner verfügbar ist, vorausgesetzt, wir verwenden dieselbe Basis im Zähler und Nenner.
:::

::::teorema{#scambio-base titolo="Basis und Argument vertauschen"}
$a$ und $b$ sind zwei positive Zahlen, die nicht eine sind. Dann gilt
$$
\log_a b\cdot\log_b a=1,\qquad \log_a b=\frac{1}{\log_b a}.
$$
Diese Beziehung ist nützlich, wenn die Basis und das Argument eines bekannten Logarithmus ausgetauscht werden. Zum Beispiel $\log_8 2=\dfrac{1}{\log_2 8}=\dfrac13$, seit $\log_2 8=3$. Ebenso ergibt sich $\log_2 3\approx1{,}585$, wenn man $\log_3 2\approx0{,}631$ ergibt.

:::dimostrazione
Wenden Sie die Änderung-der-Basis Formel auf $\log_a b$ an, wählen $b$ als neue Basis. Da $\log_b b=1$ erreicht wird
$$
\log_a b=\frac{\log_b b}{\log_b a}=\frac{1}{\log_b a}.
$$
Der Nenner ist seit $a\ne1$ nicht mehr Null. Beide Seiten um $\log_b a$ zu vermehren, gibt die erste Gleichheit.
:::
::::

:::attenzione{titolo="Summen innerhalb des Logarithmus"}
Die Produktregel gilt nicht für eine Summe von Argumenten. Zum Beispiel $\log_{10}(1+9)=1$, wohingegen $\log_{10}1+\log_{10}9=\log_{10}9<1$. Der erste Ausdruck fordert den Logarithmus von zehn. Das zweite ist der Logarithmus des Produkts von eins und neun.
:::

:::esempio{titolo="Logarithmus eines Messwertverhältnisses"}
Zwei Proben haben Massen $m_1=12\,\mathrm g$ und $m_2=3\,\mathrm g$. Wir wollen den Grund-Zwei-Logarithmus ihres Verhältnisses. Da die Einheiten gleich sind, ist das Verhältnis die Zahl vier und ihr Logarithmus zwei. Um die gleiche Berechnung mit der zweiten Masse in Milligramm ausgedrückt durchzuführen, schreiben Sie zuerst die erste Masse als $12000\,\mathrm{mg}$ um. Das Ergebnis sind immer noch zwei. Um den Logarithmus einer gemessenen Menge zu nehmen, nehmen wir den Logarithmus seines Verhältnisses zu einem Referenzwert für die gleiche Menge. Das Ergebnis ist somit unabhängig von der Wahl der Einheit, sofern beide Werte konvertiert werden.
:::

## Exponential- und Logarithmusgleichungen

:::osservazione{#equazioni titolo="Die Potenz isolieren"}
Für $a>0$, $a\ne1$ und $b>0$ hat die Gleichung $a^x=b$ die Lösung $x=\log_a b$. Wenn $b$ eine erkennbare Potenz von $a$ ist, können wir die Exponenten gleichsetzen. In anderen Fällen gibt ein Logarithmus noch eine genaue Lösung. Bevor man den Logarithmus nimmt, isolieren Sie die Potenz, da das Argument das Verhältnis oder die positive Quantität sein muss, die dieser Potenz entspricht.
:::

:::esempio{titolo="Unbekannte im Exponenten"}
Um $3\cdot2^{x-1}=15$ zu lösen, teilen Sie sich durch drei und nehmen Sie den Basis-zwei Logarithmus. Es gilt
$$
\begin{aligned}
2^{x-1}&=5,\\[6pt]
x-1&=\log_2 5,\\[6pt]
x&=1+\log_2 5.
\end{aligned}
$$
Da $2^2<5<2^3$, wird $3<x<4$ erreicht. Dieses Verhältnis entspricht dem ursprünglichen Problem, da die linke Seite zwölf Mitglieder für $x=3$ und vierundzwanzig für $x=4$.

::grafico{f="3*2^(x-1);15" xmin=0 xmax=5 ymin=0 ymax=26 punti="3.321928,15" segmenti="3.321928,0,3.321928,15" legenda="y=3\cdot2^{x-1};y=15" titolo="Die Abszisse des Schnittpunkts ist die Lösung der Gleichung."}

:::

:::esempio{titolo="Gleichzeitige Bedingungen an die Argumente"}
Um $\log_2(x-2)+\log_2(x-4)=3$ zu lösen, müssen beide Argumente positiv sein. $x>2$ und $x>4$ müssen daher gleichzeitig halten, so dass die Definitionsmenge $(4,+\infty)$ ist. Auf dieser Definitionsmenge kann die Summe der Logarithmen als Logarithmus des Produkts geschrieben werden. Folgende
$$
\begin{aligned}
\log_2((x-2)(x-4))&=3,\\[6pt]
(x-2)(x-4)&=8,\\[6pt]
x^2-6x&=0,\\[6pt]
x(x-6)&=0.
\end{aligned}
$$
Die algebraischen Wurzeln sind Null und Sechs. Nur sechs gehören zur Definitionsmenge. Tatsächlich sind für $x=6$ die Argumente vier und zwei, also sind ihre Logarithmen zwei bzw. eins. Für $x=0$ ist das Produkt positiv, aber beide Faktoren sind negativ. Deshalb beschreibt die Bedingung auf dem Produkt allein nicht den Bereich der ursprünglichen Gleichung.
:::

:::esempio{titolo="Anfangswert und Gleichgewichtsniveau"}
Für $t\ge0$ folgt eine in beliebigen Einheiten gemessene Menge dem Modell $Q(t)=10+32e^{-kt}$, mit $k>0$. Wenn $Q(t)=18$In diesem Zusammenhang ist zu beachten, dass die $e^{-kt}=\dfrac14$. Also gilt $t=\dfrac{\ln 4}{k}$. Der Teil, der exponentiell zerfällt, ist der Überschuß über dem Gleichgewichtslevel, nämlich $Q(t)-10$. Da das Exponential zu jeder endlichen Zeit positiv ist, gibt das Modell Werte größer als zehn an. Mit der Zeit steigt die Menge nähert sich einer Schwelle von genau zehn. Wir können das feststellen, bevor wir eine Berechnung mit Logarithmen versuchen.
:::

## pH-Wert und Konzentration

:::definizione{#ph titolo="pH-Wert und Aktivität der Wasserstoffionen"}
Der **pH** ist das Negativ des Basis-ten Logarithmus der Wasserstoffionenaktivität. Die Aktivität $a_{\mathrm{H^+}}>0$ ist dimensionslos. Bei Übungen mit ausreichend verdünnten, etwa idealen wässrigen Lösungen verwenden wir das Verhältnis der Molkonzentration $c=[\mathrm{H_3O^+}]$ zur Referenzkonzentration $c^\circ=1\,\mathrm{mol/L}$. Es gilt
$$
\mathrm{pH}=-\log_{10}a_{\mathrm{H^+}}
\approx -\log_{10}\left(\frac{c}{c^\circ}\right).
$$
Die Konzentration hat Einheiten, während das Verhältnis $\dfrac{c}{c^\circ}$ eine reine Zahl ist. Wenn zum Beispiel $c=10^{-3}\,\mathrm{mol/L}$, das Verhältnis $10^{-3}$ und der pH-Wert etwa drei ist. Das Minuszeichen macht den negativen Exponenten der Potenz von zehn in einen positiven Wert auf der pH-Skala.
:::

:::esempio{titolo="Konzentration aus dem pH-Wert abschätzen"}
In einer verdünnten Lösung von pH $5{,}30$ beträgt der Dezimallogogarithmus von $\dfrac{c}{c^\circ}$ etwa $-5{,}30$. Angenommen $\log_{10}2\approx0{,}30$, man kann schreiben
$$
\begin{aligned}
c &\approx 10^{-5{,}30}c^\circ\\[6pt]
&\approx \frac{10^{-5}}{2}c^\circ\\[6pt]
&=5\cdot10^{-6}\,\mathrm{mol/L}.
\end{aligned}
$$
Die Dezimalleistung wird im Produkt von $10^{-5}$ und $10^{-0{,}30}$ getrennt. Der zweite Faktor ist etwa die Hälfte. Die resultierende Konzentration liegt daher, wie bei einem pH-Wert zwischen fünf und sechs, zwischen $10^{-6}$ und $10^{-5}\,\mathrm{mol/L}$.
:::

:::osservazione{#confronto-ph titolo="pH-Änderung und Aktivitätsverhältnis"}
$a_1,a_2>0$ seien die Aktivitäten in zwei Lösungen. Die Subtraktion der beiden pH-Werte und die Verwendung des Logarithmus eines Quotienten ergibt
$$
\begin{aligned}
\mathrm{pH}_2-\mathrm{pH}_1
&=-\log_{10}\left(\frac{a_2}{a_1}\right),\\[6pt]
\frac{a_2}{a_1}
&=10^{-(\mathrm{pH}_2-\mathrm{pH}_1)}.
\end{aligned}
$$
Ändert sich der pH-Wert von vier auf sechs, so beträgt die letzte Aktivität einhundertstel der ursprünglichen Aktivität. In der Verdünnungs-Ideallösungsannäherung gilt etwa das gleiche Verhältnis für die Hydroniumkonzentrationen. Auf dem Graphen ist die horizontale Koordinate $z=\log_{10}\left(\dfrac{c}{c^\circ}\right)$. Daher entspricht jeder horizontale Schritt einer Einheit einem Faktor von zehn in der Konzentration.

::grafico{f="-x" xmin=-8 xmax=0.8 ymin=0 ymax=8.7 nomi="z,pH" punti="-6,6;-4,4;-2,2" segmenti="-6,0,-6,6;-4,0,-4,4;-2,0,-2,2" legenda="\mathrm{pH}=-\log_{10}\left(\dfrac{c}{c^\circ}\right)" titolo="Die waagerechte Achse zeigt den Logarithmus der relativen Konzentration."}

:::

:::attenzione{titolo="Mittelwert von pH-Werten"}
Das arithmetische Mittel der pH-Werte unterscheidet sich vom pH-Wert des arithmetischen Mittels der Aktivitäten. So entsprechen beispielsweise die pH-Werte von drei und fünf den Aktivitäten von $10^{-3}$ und $10^{-5}$. Ihr arithmetisches Mittel ist $5{,}05\cdot10^{-4}$, die sich von der Tätigkeit unterscheidet $10^{-4}$ der pH-Wert vier entspricht. Die Berechnung des pH-Wertes eines Gemisches erfordert auch chemische Informationen, die die Konzentration oder Aktivität nach dem Mischen bestimmen.
:::

:::esempio{titolo="Verdünnung bei konstanter Menge des gelösten Stoffs"}
In einer idealisierten Übung wird eine verdünnte Lösung einer starken Monoprotinsäure von $20$ auf $200\,\mathrm{mL}$ verdünnt, während die Menge an gelöstem Sauerstoff konstant bleibt. Nehmen Sie vollständige Dissoziation und einen vernachlässigbaren Beitrag aus Wasser auch nach Verdünnung. Da das Endvolumen zehnmal so hoch ist wie das Ausgangsvolumen, sinkt die Hydroniumkonzentration auf ein Zehntel ihres Ausgangswertes. Wenn der anfängliche pH-Wert drei ist, erhalten wir
$$
\mathrm{pH}_{\mathrm f}\approx 3-\log_{10}\left(\frac1{10}\right)=4.
$$
Hier lassen uns die Annahmen über Dissoziation und Wasser den Faktor finden, durch den sich die Hydroniumkonzentration direkt vom Verdünnungsfaktor ändert. In anderen Übungen hängt der neue pH-Wert auch von chemischen Gleichgewichten ab, so dass der Volumenfaktor allein nicht ausreicht.
:::

## Schallintensität und Dezibel

:::definizione{#decibel titolo="Schallintensitätspegel"}
$I>0$ die Schallintensität und $I_0>0$ die Bezugsintensität, ausgedrückt in den gleichen Einheiten. Der **Schaustärkepegel** ist
$$
L=10\log_{10}\left(\frac{I}{I_0}\right)\,\mathrm{dB}.
$$
Wenn $I$ in $\mathrm{W/m^2}$ gemessen wird, beträgt ein konventioneller Bezug $I_0=10^{-12}\,\mathrm{W/m^2}$. Das Verhältnis ist dimensionslos. Wenn $I=I_0$, das Verhältnis ist ein und das Niveau ist Null Dezibel. Wenn $I$ unterhalb der Referenz liegt, ist der Wert negativ, obwohl die Intensität positiv ist. $I=\dfrac{I_0}{10}$ entspricht beispielsweise $-10\,\mathrm{dB}$.
:::

:::esempio{titolo="Pegel mit demselben Bezugswert"}
$I_1$ und $I_2$ seien zwei Intensitäten und $L_1=40\,\mathrm{dB}$ und $L_2=70\,\mathrm{dB}$ die gemessenen Werte im Vergleich zu den gleichen $I_0$. Die Referenz löscht in der Differenz der Logarithmen. Man erhält
$$
\begin{aligned}
L_2-L_1
&=10\log_{10}\left(\frac{I_2}{I_1}\right)\,\mathrm{dB},\\[6pt]
30\,\mathrm{dB}
&=10\log_{10}\left(\frac{I_2}{I_1}\right)\,\mathrm{dB},\\[6pt]
\frac{I_2}{I_1}&=10^3.
\end{aligned}
$$
Eine Zunahme von dreißig Dezibel entspricht daher einer tausendfachen Zunahme der Intensität. Wenn die Werte ausgetauscht würden, wäre die Differenz negativ und das Verhältnis von End- zu Anfangsintensität eintausendstel.
:::

:::osservazione{#scala-sonora titolo="Eine Skala für Intensitätsverhältnisse"}
Die Einstellung $z=\log_{10}\left(\dfrac{I}{I_0}\right)$ gibt einen Dezibelwert von $10z$. Somit ergeben zwei Intensitäten, die sich durch einen bestimmten Faktor unterscheiden, unabhängig von den Anfangswerten denselben Unterschied in der Ebene. Von $I_0$ auf $10I_0$ steigen die Werte um zehn Dezibel. Von $100I_0$ auf $1000I_0$ zu gehen, erzeugt auch eine Zunahme von zehn Dezibel.

::grafico{f="10*x" xmin=-0.6 xmax=4.8 ymin=0 ymax=49 nomi="z,L (dB)" punti="0,0;1,10;2,20;3,30;4,40" segmenti="1,0,1,10;2,0,2,20;3,0,3,30;4,0,4,40" legenda="L=10z\,\mathrm{dB}" titolo="Jede zusätzliche Einheit von z entspricht einer Verzehnfachung der Intensität."}

:::

:::esempio{titolo="Addition von Intensitäten"}
Angenommen, zwei inkohärente Quellen erzeugen jeweils einen Wert von $60\,\mathrm{dB}$ am Messpunkt im Verhältnis zu derselben Referenz. In diesem Modell werden die Intensitäten addiert. Jeder ist $I_0\,10^6$, also ist die Gesamtintensität $2I_0\,10^6$. Daten $\log_{10}2\approx0{,}301$, ergibt sich
$$
\begin{aligned}
L_{\mathrm{tot}}
&=10\log_{10}(2\cdot10^6)\,\mathrm{dB}\\[6pt]
&\approx 10(0{,}301+6)\,\mathrm{dB}\\[6pt]
&=63{,}01\,\mathrm{dB}.
\end{aligned}
$$
Der Beitrag der zweiten Quelle verdoppelt die Anfangsintensität und fügt etwa drei Dezibel hinzu. Die Intensitäten ergänzen sich unter der Annahme der im Problem angegebenen Inkohärenz.
:::

:::esempio{titolo="Abstand und Schallintensitätspegel"}
In einem Modell ohne Absorption oder Reflexion strahlt eine Punktquelle gleichmäßig in alle Richtungen aus. Die Intensität bei der Entfernung $r>0$ ist proportional zu $\dfrac{1}{r^2}$. Wenn sich der Messpunkt von $r_1$ auf $r_2=2r_1$ bewegt, ist das Verhältnis der Intensitäten
$$
\begin{aligned}
\frac{I_2}{I_1}&=\left(\frac{r_1}{r_2}\right)^2=\frac14,\\[6pt]
\Delta L&=10\log_{10}\left(\frac14\right)\,\mathrm{dB}
=-20\log_{10}2\,\mathrm{dB}.
\end{aligned}
$$
Da $\log_{10}2\approx0{,}301$, die Verringerung ist etwa $6{,}02\,\mathrm{dB}$. Der Koeffizient von zwanzig in diesem Ausdruck kommt aus dem Quadrat der Entfernung. Die ursprüngliche Formel für das Verhältnis der Intensitäten behält den Koeffizienten von zehn.
:::

## Zerfall und Halbwertszeit

:::definizione{#dimezzamento titolo="Halbwertszeit bei exponentiellem Zerfall"}
$N_0>0$ sei die Anfangsmenge, $t\ge0$ die verstrichene Zeit und $k>0$ die Zerfallskonstante. Das Modell ist $N(t)=N_0e^{-kt}$. Die Konstante $k$ hat Einheiten von inverser Zeit, so dass das Produkt $kt$ dimensionslos ist. Die **Halbwertszeit** $T_{\frac12}$ die Dauer, in der die Menge auf die Hälfte reduziert wird. Unter dem natürlichen Logarithmus des Verhältnisses $\dfrac{N(T_{\frac12})}{N_0}$ ergibt
$$
e^{-kT_{\frac12}}=\frac12,\qquad
T_{\frac12}=\frac{\ln 2}{k}.
$$
Das Verhältnis $\dfrac{N(t+T_{\frac12})}{N(t)}=e^{-kT_{\frac12}}=\dfrac12$ gilt für alle $t\ge0$. Die Halbwertszeit ist also die gleiche, auch wenn wir nach dem ersten Moment mit dem Timing beginnen.
:::

::::teorema{#frazione-residua titolo="Verbleibender Anteil nach einer vorgegebenen Zeit"}
Im Modell $N(t)=N_0e^{-kt}$ mit $N_0>0$, $k>0$ und Halbwertszeit $T_{\frac12}$ gilt für jede $t\ge0$
$$
\frac{N(t)}{N_0}=\left(\frac12\right)^{\frac{t}{T_{\frac12}}}.
$$
Der Exponent $\dfrac{t}{T_{\frac12}}$ zählt verstrichene Halbwertszeiten, einschließlich fraktionierter. Diese Formel lässt uns ein Zerfallsproblem direkt von $T_{\frac12}$ lösen, ohne $k$ zu berechnen. Zum Beispiel, mit $T_{\frac12}=4\,\mathrm h$, nach $12\,\mathrm h$ bleibt $\left(\dfrac12\right)^3=\dfrac18$ der ursprünglichen Menge, während nach $2\,\mathrm h$ Bleibt $\left(\dfrac12\right)^{\frac12}=\dfrac{1}{\sqrt2}\approx0{,}71$.

:::dimostrazione
Schreiben Sie $k$ in Bezug auf die Halbwertszeit und schreiben $e^{-kt}$ als eine Potenz von einer Hälfte. Der $T_{\frac12}=\dfrac{\ln 2}{k}$-Bericht folgt $k=\dfrac{\ln 2}{T_{\frac12}}$. Also gilt
$$
\begin{aligned}
\frac{N(t)}{N_0}=e^{-kt}&=e^{-\frac{t}{T_{\frac12}}\ln 2}\\[6pt]
&=\left(e^{\ln 2}\right)^{-\frac{t}{T_{\frac12}}}\\[6pt]
&=2^{-\frac{t}{T_{\frac12}}}\\[6pt]
&=\left(\frac12\right)^{\frac{t}{T_{\frac12}}}.
\end{aligned}
$$
Der zweite Schritt benutzt die Regel für eine Potenz, die zu einer Potenz erhoben wird. Der dritte benutzt die Gleichheit $e^{\ln 2}=2$, die sich aus der Definition des natürlichen Logarithmus ergibt.
:::
::::

:::esempio{titolo="Mengen nach gleich langen Zeitintervallen"}
Bei einer Anfangsmenge von $80\,\mathrm{mg}$ und einer Halbwertszeit von $3\,\mathrm{h}$ sind die Mengen bei $0$, $3$, $6$ und $9\,\mathrm{h}$ jeweils $80$, $40$, $20$ und $10\,\mathrm{mg}$. Der während jedes Intervalls verlorene Betrag ist die Hälfte des zu Beginn des Intervalls vorhandenen Betrags. Der absolute Verlust liegt daher im ersten Intervall bei $40\,\mathrm{mg}$, im zweiten $20\,\mathrm{mg}$ und im dritten $10\,\mathrm{mg}$. Gleiche Intervalle geben gleiche Verhältnisse an.

::grafico{curve="t,80*2^(-t/3),0,9.5" xmin=-0.4 xmax=9.5 ymin=0 ymax=94 nomi="t,N (mg)" punti="0,80;3,40;6,20;9,10" segmenti="3,0,3,40;6,0,6,20;9,0,9,10" legenda="N(t)=80\cdot2^{-\frac{t}{3\,\mathrm{h}}}\,\mathrm{mg}" titolo="Die Zeit t ist in Stunden angegeben. Alle drei Stunden halbiert sich die verbleibende Menge."}

:::

:::esempio{titolo="Zeit bis zum Erreichen eines vorgegebenen Anteils"}
Mit $T_{\frac12}=6\,\mathrm{h}$ kann die Zeit, die für die Menge benötigt wird, um auf ein Fünftel seines Anfangswertes zu sinken, von
$$
\begin{aligned}
\left(\frac12\right)^{\frac{t}{6\,\mathrm{h}}}&=\frac15,\\[6pt]
-\frac{t}{6\,\mathrm{h}}\ln 2&=-\ln 5,\\[6pt]
t&=\frac{\ln 5}{\ln 2}\cdot6\,\mathrm{h}\approx13{,}93\,\mathrm{h}.
\end{aligned}
$$
Nach zwei Halbwertszeiten bleibt ein Viertel der ursprünglichen Menge. Nach drei, ein Achtel bleibt. Da zwischen einem Achtel und einem Viertel ein Fünftel liegt, muss die berechnete Zeit zwischen zwölf und achtzehn Stunden liegen.
:::

:::esempio{titolo="Die Konstante aus zwei Messwerten bestimmen"}
Lassen Sie $N(2\,\mathrm{h})=90\,\mathrm{mg}$ und $N(6\,\mathrm{h})=30\,\mathrm{mg}$ und nehmen exponentielle Zerfall. Die zweite Messung durch die erste zu dividieren eliminiert das unbekannte $N_0$. Die Zeit, die im Verhältnis zu verwenden ist das Intervall zwischen den Messungen, das sind vier Stunden. Es gilt
$$
\begin{aligned}
e^{-k\cdot4\,\mathrm{h}}&=\frac{30}{90}=\frac13,\\[6pt]
k&=\frac{\ln 3}{4}\,\mathrm{h}^{-1},\\[6pt]
T_{\frac12}&=\frac{4\ln 2}{\ln 3}\,\mathrm{h}\approx2{,}52\,\mathrm{h}.
\end{aligned}
$$
Die Menge fällt auf ein Drittel ihres Wertes in vier Stunden, so dass sie ein halbes Mal früher erreichen muss. Nach zwei Halbwertszeiten blieb ein Viertel übrig. Da ein Drittel mehr als ein Viertel beträgt, müssen zwei Halbwertszeiten zusammen länger als vier Stunden dauern.
:::

## Das Modell anhand einer Tabelle erkennen

:::osservazione{#linearizzazione titolo="Konstante Verhältnisse und logarithmisches Diagramm"}
Wenn die Messungen $Q(t)>0$ $Q(t)=Q_0e^{\lambda t}$ mit konstanten $\lambda$ folgen, dann
$$
\ln\left(\frac{Q(t)}{Q_0}\right)=\lambda t.
$$
Auf einem Graphen mit der Zeit auf der horizontalen Achse und dem Logarithmus des Verhältnisses auf der vertikalen Achse gibt das Modell daher eine Gerade durch den Ursprung. Die Steigung $\lambda$ hat Einheiten der inversen Zeit. Es ist positiv, wenn die Menge steigt und negativ, wenn sie sinkt. Messungen, die innerhalb der experimentellen Unsicherheit auf einer Geraden liegen, stimmen mit diesem Gesetz über das beobachtete Intervall überein.

Der numerische Wert der Steigung hängt von der Zeiteinheit ab. Zum Beispiel, eine Steigung von $-0{,}6\,\mathrm{h}^{-1}$ entspricht $-0{,}01\,\mathrm{min}^{-1}$, denn eine Stunde hat sechzig Minuten. Nach zwei Stunden ist der Logarithmus des Verhältnisses $-0{,}6\cdot2=-1{,}2$ wert. Der gleiche Wert wird erzielt, indem man $-0{,}01$ mal hundertundzwanzig Minuten multipliziert.
:::

:::esempio{titolo="Differenzen und Verhältnisse unterscheiden"}
Im Modell A sind die Werte bei den Zeiten $0$, $1$ und $2$ $81$, $54$ und $36$. Die aufeinanderfolgenden Unterschiede sind $-27$ und $-18$, beide Verhältnisse sind $\dfrac23$. Ein mit diesen drei Datenpunkten übereinstimmendes Modell mit konstanten Faktoren prognostiziert $24$ zum Zeitpunkt $3$. Im Modell B sind die Werte gleichzeitig $81$, $66$ und $51$. Beide Unterschiede sind $-15$, während die Verhältnisse unterschiedlich sind. Ein Modell der konstanten Differenz sagt daher $36$ zum Zeitpunkt $3$ voraus.

::grafico{f="81*(2/3)^x;81-15*x" xmin=-0.4 xmax=3.6 ymin=0 ymax=95 punti="0,81;1,54;2,36;3,24;1,66;2,51;3,36" legenda="y=81\left(\dfrac23\right)^x;y=81-15x" titolo="Bei gleichen Messabständen zeigt die Kurve konstante Verhältnisse und die Gerade konstante Differenzen."}

Die beiden Modelle beginnen mit dem gleichen Wert und beschreiben beide eine Abnahme über das betrachtete Intervall. Der Anfangswert und die Richtung der Veränderung reichen daher nicht aus, um die beiden Gesetze zu unterscheiden. Der Vergleich der Verhältnisse und der Unterschiede berücksichtigt auch, wie weit die Messungen in der Zeit auseinander liegen.
:::

:::esempio{titolo="Steigung zwischen Messpunkten mit unterschiedlichen Abständen"}
Drei positive Messungen einer Menge sind $4$, $12$, und $108$ bei Zeiten von Null, eine Stunde und drei Stunden. Die Zeitintervalle sind ein und zwei Stunden, so dass aufeinander folgende Verhältnisse nicht übereinstimmen müssen. Um sie zu vergleichen, berechnen Sie die Änderung des Logarithmus pro Zeiteinheit.
$$
\begin{aligned}
\lambda_1&=\frac{\ln\left(\frac{12}{4}\right)}{1\,\mathrm h}=\ln 3\,\mathrm h^{-1},\\[6pt]
\lambda_2&=\frac{\ln\left(\frac{108}{12}\right)}{2\,\mathrm h}=\frac{\ln 9}{2}\,\mathrm h^{-1}=\ln 3\,\mathrm h^{-1}.
\end{aligned}
$$
Die Steigungen sind gleich. Die Messungen sind mit einem Modell übereinstimmen, bei dem sich die Menge jede Stunde verdreifacht. Das zweite Intervall dauert zwei Stunden, also ist der Faktor neun. Der direkte Vergleich der Verhältnisse würde die Wirkung der verschiedenen Intervalllängen auf eine Änderung der Rate falsch zuschreiben.
:::

:::osservazione{titolo="Vergleich mit einem späteren Messwert"}
Eine Steigung von zwei Punkten geschätzt gibt ein Modell, das durch beide geht. Eine dritte Messung erlaubt es uns, die Vorhersage zu überprüfen. Im Modell aus dem Beispiel ist die vorhergesagte Messung nach zwei Stunden $36$. Wenn die beobachtete Messung $27$ mit einer Unsicherheit einer Einheit wäre, wäre die Diskrepanz zu groß, um dieser Unsicherheit zuzuschreiben. Die Gerade auf der logarithmischen Parzelle bietet daher eine Möglichkeit, mehrere Messungen mit einer einzigen Rate zu vergleichen.
:::
