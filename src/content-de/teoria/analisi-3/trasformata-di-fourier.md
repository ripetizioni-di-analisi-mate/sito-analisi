---
titolo: "Fourier-Transformation und Faltung"
sommario: "Konvention für die Fouriertransformation, Eigenschaften, Faltung, Umkehrung, Satz von Plancherel, Distributionen und Anwendungen auf Gleichungen."
---

## Konvention und Voraussetzungen für die Fourier-Transformation

Für eine periodische Funktion sind die Fourier-Frequenzen diskret. Für eine Funktion auf der reellen Linie kann die Frequenz jeden reellen Wert annehmen.

:::definizione{#fourier titolo="Fourier-Transformation"}
Für $f\in L^1(\mathbb R)$ nehmen wir das Übereinkommen an
$$
\widehat f(\xi)=\int_{\mathbb R}f(x)e^{-i\xi x}\,dx.
$$
Die Variable $\xi$ ist Winkelfrequenz. Die Transformation ist beschränkt und stetig, erfüllt $\|\widehat f\|_\infty\le\|f\|_1$ und neigt zum Null-$|\xi|\to\infty$ durch das Riemann-Lebesgue-Lemma. Stetigkeit ergibt sich aus der dominierten Konvergenz. Der Verfall bei Unendlichkeit wird erst für kompakt unterstützte Schrittfunktionen und dann durch Dichte in $L^1$ nachgewiesen.

Die Konvention legt die Faktoren $2\pi$ in Fourier-Inversion und Plancherels Satz fest. Alle Übungen in diesem Kapitel verwenden diese Definition.
:::

:::osservazione
Der Wert $\widehat f(0)=\int_{\mathbb R} f$ ist das signierte Integral der ursprünglichen Funktion. Ist die Funktion reell, so erhalten wir bei $\xi\ne0$ den reellen Teil, indem wir $f$ mit $\cos(\xi x)$ und den Imaginärteil mit $-\sin(\xi x)$ gewichten. Wenn $f$ reell und sogar ist, ist der zweite Integrand seltsam und integriert sich auf Null, während das erste Integral doppelt so groß ist wie die positive Halbgerade. Dies gibt einen Weg, um einen falschen imaginären Term zu erkennen, bevor die Berechnung abgeschlossen wird.

Für die Stetigkeit, wenn $\xi_n\to\xi$ Faktor $e^{-i\xi_nx}$ konvergiert für jede $x$ und ist Betrag eins. Der gemeinsame obere Schranke ist $|f|$, so dass die dominierte Konvergenz gibt $\widehat f(\xi_n)\to\widehat f(\xi)$. Für die unendliche Grenzwert ist das Integral auf dem Indikator von $[a,b]$ eine Differenz von zwei Exponentialen, geteilt durch $i\xi$ und hat Betrag zu mehr als $\dfrac2{|\xi|}$. Für eine generische Angabe, wird $f$ in $L^1$ mit einer $g$-Schrittfunktion geschätzt. Die Schätzung $\|\widehat f-\widehat g\|_\infty\le\|f-g\|_1$ steuert den Fehler bei allen Frequenzen, selbst wenn sie sich in unendliche Neigung neigen.
:::

:::osservazione
Tatsächlich ist die Transformation gleichmäßig stetig auf der gesamten reellen Linie. Um zwei Frequenzen zu vergleichen, einen Abstand $|h|$ auseinander, Faktor aus $e^{-i\xi x}$, die Betrag eins hat, und Schätzung
$$
\left|\widehat f(\xi+h)-\widehat f(\xi)\right|
\le \int_{\mathbb R}|f(x)|\left|e^{-ihx}-1\right|\,dx .
$$
Der zweite Faktor rechts neigt zu Null für jeden $x$ und ist höchstens zwei. Die Dominierte Konvergenz gibt daher eine von $\xi$ unabhängige Grenzwert. Wenn $f$ außerhalb von $[-A,A]$ verschwindet, erhalten wir mit $A>0$ auch eine explizite Schätzung. Tatsächlich, $\left|e^{-ihx}-1\right|=2\left|\sin\left(\dfrac{hx}{2}\right)\right|\le |hx|$, so dass die Differenz zwischen den Transformationswerten ist höchstens $A|h|\|f\|_1$. Dies beschränkt die Veränderung der Transformation unter einer Frequenzverschiebung, während das Riemann-Lebesgue-Lemma seinen Wert bei hohen Frequenzen beschreibt.
:::

## Elementare Fourier-Transformierte

:::esempio{#esempi-fourier titolo="Intervalle, Exponentialfunktionen und Gaußfunktionen"}
für $a>0$,
$$
\widehat{\mathbf1_{[-a,a]}}(\xi)=\frac{2\sin(a\xi)}{\xi},\qquad
\widehat{\mathbf1_{[-a,a]}}(0)=2a.
$$
Integrieren Sie das Exponential von $-a$ bis $a$. Der Wert bei Null wird durch Stetigkeit ermittelt. Die Integration über die beiden Halbgeraden gibt
$$
\widehat{e^{-a|x|}}(\xi)=\frac1{a+i\xi}+\frac1{a-i\xi}
=\frac{2a}{a^2+\xi^2}.
$$
Für die Gaussianer,
$$
\widehat{e^{-ax^2}}(\xi)=\sqrt{\frac\pi a}\,e^{-\frac{\xi^2}{4a}}.
$$
Ein Beweis unterscheidet die Transformation in Bezug auf $\xi$, integriert sich durch Teile und erhält die Gleichung $F'=-\dfrac{\xi}{2a}F$. Der Anfangswert ist der Gaußsche Integral $F(0)=\sqrt{\dfrac\pi a}$.
:::

:::osservazione
Um die Gaußsche Formel zu beweisen, setzen Sie $g(x)=e^{-ax^2}$ und $F=\widehat g$. Wir können in Bezug auf Frequenz unterscheiden, weil $xg$ integrierbar ist. Da $g'=-2axg$ erreicht wird
$$
F'(\xi)=\frac{i}{2a}\int_{\mathbb R}g'(x)e^{-i\xi x}\,dx.
$$
Die Integration durch Teile gibt $i\xi F(\xi)$ für das Integral rechts. Das Minuszeichen in der Gleichung $F'=-\dfrac{\xi}{2a}F$ stammt also von $i^2=-1$. Die Multiplikation um $e^{\frac{\xi^2}{4a}}$ zeigt, dass $F(\xi)e^{\frac{\xi^2}{4a}}$ konstant ist. Sein Wert wird bei Null bestimmt. Diese Berechnung vermeidet eine Verschiebung des Integrationspfades in der komplexen Ebene und nutzt nur die beiden Operationen, die durch die Integrierbarkeitsschätzungen gerechtfertigt sind.
:::

:::esempio{titolo="Von der Impulsdauer zum Abstand der Nullstellen"}
Für den Impuls auf $[-a,a]$ hat die Transformation den Wert $2a$ in der Mitte. Sie verschwindet bei $\xi=\dfrac{k\pi}{a}$ für $k\in\mathbb Z\setminus\{0\}$. Die Verdoppelung $a$ verdoppelt den Wert bei Null und halbiert den Abstand zwischen den aufeinander folgenden Nullstellen auf beiden Seiten des Ursprungs. Der zentrale Scheitelpunkt ist daher höher und schmaler. Die Transformation wechselt im Vorzeichen zwischen den aufeinander folgenden Nullstellen, weil der Nenner sein Vorzeichen auf jeder Halbgerade hält, während der Sinus das Vorzeichen ändert.

::grafico{f="2*sin(x)/x;2*sin(2*x)/x" punti="0,2,pieno;0,4,pieno;1.570796,0,pieno;3.141593,0,pieno" nomi="ξ,F" xmin=-10 xmax=10 ymin=-1.25 ymax=4.65 legenda="\frac{2\sin(\xi)}{\xi};\frac{2\sin(2\xi)}{\xi}" titolo="Die Fouriertransformierten der Rechteckimpulse auf $[-1,1]$ und $[-2,2]$ haben ihre ersten positiven Nullstellen bei $\pi$ bzw. $\dfrac{\pi}{2}$"}
:::

:::esempio{titolo="Zwei unterschiedliche Abklingraten bei hohen Frequenzen"}
Mit $a=1$ haben bilaterale Exponential und Gaußiana positive Veränderungen bewirkt. Die Transformation des ersten hat einen Rest von $\xi^{-2}$, weil das Produkt für $\xi^2$ bei $2$ liegt. Die Gaußiana in der Frequenz sinkt schneller als jede andere Potenz: für jeden $m>0$, $|\xi|^m e^{-\dfrac{\xi^2}{4}}\to0$. Der Unterschied kann auch auf die Regularität der Daten zurückgeführt werden. Die Gaussiana erlaubt integrierbare Ableitungen jeder Reihenfolge, während die Daten $e^{-|x|}$ eine Ableitung zuerst mit einem Sprung in Null hat.

::grafico{f="2/(1+x^2);sqrt(pi)*exp(-x^2/4)" nomi="ξ,F" xmin=-7 xmax=7 ymin=-0.2 ymax=2.3 legenda="\frac{2}{1+\xi^2};\sqrt{\pi}e^{-\frac{\xi^2}{4}}" titolo="Im Frequenzbereich fällt die Gaußkurve schneller ab als die Fouriertransformierte der zweiseitigen Exponentialfunktion"}
:::

:::esempio{titolo="Zwei Impulse mit entgegengesetzten Vorzeichen"}
$p$ sei der Indikator von $[0,1]$ abzüglich des Indikators von $[1,2]$. Die Intervalle haben die gleiche Länge, so dass das Integral von $p$ Null und $\widehat p(0)=0$ ist. Für $\xi\ne0$ ergibt die Integration auf die beiden Intervalle
$$
\begin{aligned}
\widehat p(\xi)
&=\frac{1-e^{-i\xi}}{i\xi}
  -\frac{e^{-i\xi}-e^{-2i\xi}}{i\xi}\\[6pt]
&=\frac{(1-e^{-i\xi})^2}{i\xi}.
\end{aligned}
$$
Der erste Faktor $1-e^{-i\xi}$ kommt von der Integration über einen Bereich von Länge eins. Der zweite erscheint, weil der Beitrag des zweiten, von einem translierten Bereichs abgezogen wird. Bei $\xi$ bei Null liegt das Verhältnis $\dfrac{1-e^{-i\xi}}{\xi}$ bei $i$, also $\widehat p(\xi)=i\xi+o(\xi)$. Die Streichung der Komponenten der beiden Impulse erklärt die Null am Ursprung, während der lineare Term misst, wie die Transformation in der Nähe der Null variiert.
:::

## Verschiebungen, Modulationen und Skalierungen

::::teorema{#proprieta-fourier titolo="Algebraische Eigenschaften"}
für $f\in L^1$, $a,b\in\mathbb R$ und $c\ne0$,
$$
\begin{aligned}
\mathcal F[f(x-a)](\xi)&=e^{-ia\xi}\widehat f(\xi),\\
\mathcal F[e^{ibx}f(x)](\xi)&=\widehat f(\xi-b),\\
\mathcal F[f(cx)](\xi)&=\frac1{|c|}\widehat f\left(\frac\xi c\right).
\end{aligned}
$$
Die Transformation ist linear. Wenn $f$ reell und sogar ist, ist seine Transformation reell und gleichmäßig. Wenn es reell und seltsam ist, ist seine Transformation rein imaginär und seltsam. Eine Verschiebung im Raum führt also einen Phasenfaktor ein, während die Betragation die Frequenzen verschiebt.

:::dimostrazione
Alle drei Integrale können auf die Definition von $\widehat f$ reduziert werden. Verschiebung und Skalierung bewahren Integrierbarkeit, und Betragation multipliziert das integrand um einen Faktor Betrag eins. Für Verschiebung, Satz $y=x-a$ zu erhalten
$$
\begin{aligned}
\mathcal F[f(x-a)](\xi)
&=\int_{\mathbb R} f(y)e^{-i\xi(y+a)}\,dy\\
&=e^{-ia\xi}\widehat f(\xi).
\end{aligned}
$$
Für die Betragation, Hinzufügen der Exponenten gibt
$$
\begin{aligned}
\mathcal F[e^{ibx}f(x)](\xi)
&=\int_{\mathbb R} f(x)e^{-i(\xi-b)x}\,dx\\
&=\widehat f(\xi-b).
\end{aligned}
$$
Für die Skalierung führt die Substitution $y=cx$ den Messfaktor $\dfrac1{|c|}$ ein, da die Grenzwerte bei $c<0$ umgekehrt werden. Der Kern wird $e^{-i\frac{\xi}{c}y}$, also
$$
\mathcal F[f(cx)](\xi)
=\frac1{|c|}\int_{\mathbb R} f(y)e^{-i\frac{\xi}{c}y}\,dy
=\frac1{|c|}\widehat f\left(\frac{\xi}{c}\right).
$$
Die Linearität folgt der Linearität des absolut konvergenten Integrals. Wenn die Zahl reell und gleich ist, ist das Produkt mit des Sinus ungerade und das mit dem Kosinus ist gleich $x$. Die erste Integral-Stornierung, und die zweite hängt in gleicher Weise von $\xi$. Für eine reelle und ungerade Zahl wird anstelle des Beitrags des Kosinus aufgehoben und bleibt das des Sinus, imaginär und ungerade in $\xi$.
:::
::::

:::esempio{titolo="Ein Frequenzband verschieben"}
Nehmen Sie $g(x)=e^{-x^2}$ und setzen Sie $f(x)=e^{3ix}g(x)$. Die Multiplikation um $e^{-i\xi x}$ und die Kombination der Exponenten ergibt $e^{-i(\xi-3)x}g(x)$. Die Transformation von $f$ ist daher die Gaußsche $\widehat g(\xi-3)$, mit ihrem Maximum bei $\xi=3$. Ein reeller Faktor $\cos(3x)$ enthält jeweils die Hälfte der beiden Modulationen $e^{3ix}$ und $e^{-3ix}$. So erhalten wir für $g(x)\cos(3x)$ zwei verschobene Kopien, zentriert auf $3$ und $-3$, jeweils mit dem Koeffizienten $\dfrac12$. Die Symmetrie stimmt mit der Tatsache überein, dass die ursprüngliche Funktion reell und gleichmäßig ist.

::grafico{f="sqrt(pi)*exp(-x^2/4);sqrt(pi)*exp(-(x-3)^2/4);sqrt(pi)/2*(exp(-(x-3)^2/4)+exp(-(x+3)^2/4))" nomi="ξ,F" xmin=-8 xmax=8 ymin=-0.15 ymax=2.2 legenda="\widehat g(\xi);\widehat g(\xi-3);\mathcal F[g\cos(3x)]" titolo="Die komplexe Modulation verschiebt die Gaußkurve im Frequenzbereich. Die Modulation mit einem Kosinus ergibt die Summe zweier symmetrisch verschobener Kopien"}
:::

:::osservazione
Das Skalierungsgesetz muss auch $c<0$ betragen. Bei $u=cx$ wird die Integrationsrichtung umgekehrt, so dass die Substitution den Faktor $\dfrac1{|c|}$ ergibt. Das Vorzeichen $c$ bleibt im Argument $\dfrac{\xi}{c}$ und spiegelt damit die Häufigkeit wider. Wenn $c>1$ die ursprüngliche Funktion auf die reelle Linie komprimiert wird, während sich ihre Transformation ausbreitet und ihr Wert bei Null um den Faktor $c$ sinkt. Der Wert bei Null kann direkt durch Integration der skalierten Funktion überprüft werden.
:::

:::osservazione
Für eine wirkliche integrale Funktion, ob auch, ungerade oder weder, konjugieren das Integral gibt $\overline{\widehat f(\xi)}=\widehat f(-\xi)$. Gegenüberliegenden Frequenzen haben daher den gleichen Betrag, gleiche reelle Teile und gegenüber Imaginärteile. Wenn zum Beispiel $g$ reell ist und wir $f(x)=g(x-1)$ setzen, dann
$$
\widehat f(\xi)=(\cos\xi-i\sin\xi)\widehat g(\xi).
$$
Verschiebung führt im Allgemeinen einen Imaginärteil ein. Da $\widehat g$ reell und sogar ist, gibt der Kosinusfaktor den sogar wirklichen Teil und der Sinusfaktor gibt den seltsamen Imaginärteil. Insbesondere die Transformation eines verschobenen zweiseitigen Exponentials hat sogar Betrag, auch wenn die ursprüngliche Funktion vom Ursprung entfernt zentriert ist.
:::

## Ableitungen und Multiplikationen

::::teorema{#derivate-fourier titolo="Differentiation und Frequenz"}
Wenn $f$ absolut stetig auf jedem kompakten Intervall und $f,f'\in L^1(\mathbb R)$ ist, dann
$$
\widehat{f'}(\xi)=i\xi\widehat f(\xi).
$$
Wenn $f$ und $xf$ zu $L^1$ gehören, dann
$$
\frac d{d\xi}\widehat f(\xi)=-i\,\widehat{xf}(\xi),\qquad
\widehat{xf}(\xi)=i\,\widehat f'(\xi).
$$
Für Schwartz-Funktionen können diese Operationen zu jeder beliebigen Reihenfolge wiederholt werden. Insbesondere $\widehat{f''}=-\xi^2\widehat f$.

:::dimostrazione
Um die erste Identität zu beweisen, integrieren Sie durch Teile in Bezug auf $x$. Auf $[-R,R]$, mit $R>0$, ergibt sich
$$
\int_{-R}^{R}f'(x)e^{-i\xi x}\,dx
=\big[f(x)e^{-i\xi x}\big]_{-R}^{R}
+i\xi\int_{-R}^{R}f(x)e^{-i\xi x}\,dx .
$$
Der Grenzwert von $f$ an beiden Enden der Linie besteht, weil die Änderung zwischen zwei Punkten in einem Rest durch das Integral des Betrags von $f'$ zwischen diesen Punkten beschränkt wird. Beide Grenzwerte sind Null, weil $f$ integrierbar ist. So neigt der Randterm zu Null und die Integrale konvergieren absolut. Für die zweite Identität, unterscheiden mit Bezug auf $\xi$. Der Differenzquotienten des Exponentialfaktors hat höchstens $|x|$ Betrag, so dass sein Produkt mit $f$ von $|xf(x)|$ dominiert wird. Unter der Grenzwert unter dem Integral führt den Faktor $-ix$ und beweist die Formel.
:::
::::

:::esempio{titolo="Ableitung einer Gaußfunktion"}
Für $g(x)=e^{-x^2}$ gilt $g'(x)=-2xe^{-x^2}$. Da $g$ und $g'$ sowohl integrierbar sind als auch $g$ an beiden Enden der Linie eher Null sind, können wir durch Teile in einem endlichen Intervall integrieren und dann an der Grenzwert übergeben. Das ergibt $\widehat{g'}(\xi)=i\xi\sqrt{\pi}e^{-\dfrac{\xi^2}{4}}$. Die Transformation ist rein imaginär, wie für eine wirklich ungerade Ableitung erwartet. Es verschwindet auch bei Null, weil das Integral von $g'$ der Unterschied zwischen zwei Nullgrenzen ist. Um die Transformation selbst zu differenzieren, unterscheiden wir uns stattdessen unter dem Integral. Der Betrag des Differenzquotienten des Exponentials wird durch $|x|$ beschränkt, so dass die erforderliche Dominierungsfunktion $|xg(x)|$ beträgt.

::grafico{f="sqrt(pi)*exp(-x^2/4);sqrt(pi)*x*exp(-x^2/4)" nomi="ξ,F" xmin=-6 xmax=6 ymin=-1.9 ymax=2.05 legenda="\widehat g(\xi);\operatorname{Im}\widehat{g'}(\xi)" titolo="Ableiten entspricht der Multiplikation mit $i\xi$. Der Graph zeigt den Imaginärteil von $\widehat{g'}$"}
:::

:::esempio{titolo="Krümmung der Transformierten bei der Frequenz null"}
Für $f=\mathbf1_{[-2,2]}$ sind die Daten, Ihr Produkt für $x$ und Ihr Produkt für $x^2$ integrieren. Man kann also zweimal im Vergleich zu $\xi$ auftreten. Jedes Ableitung des exponentiellen Faktors führt einen Faktor $-ix$ ein. Wenn man nach der Ableitung $\xi=0$ setzt, erhält man
$$
\begin{aligned}
\widehat f'(0)&=-i\int_{-2}^{2}x\,dx=0,\\[6pt]
\widehat f''(0)&=-\int_{-2}^{2}x^2\,dx=-\frac{16}{3}.
\end{aligned}
$$
Das erste Integral verschwindet, weil der Integrand seltsam ist. Die zweite hat ein Minuszeichen weil $(-i)^2=-1$. Da $\widehat f(0)=4$ gibt die Taylor-Erweiterung bei Null $\widehat f(\xi)=4-\dfrac83\xi^2+o(\xi^2)$ an. Die Erweiterung des Sinus in der Formel $\dfrac{2\sin(2\xi)}{\xi}$ ergibt den gleichen Koeffizienten. Die Berechnung mit Momenten funktioniert auch, wenn das Fourier Integral keine elementare geschlossene Form hat.
:::

## Faltung

:::definizione{#convoluzione titolo="Faltung und Fourier-Transformation"}
Für $f,g\in L^1(\mathbb R)$ ist die **Faltung**
$$
(f*g)(x)=\int_{\mathbb R}f(x-y)g(y)\,dy.
$$
Für Indikatorfunktionen misst dieser integrale die Überlappung ihrer Stützen. So hat der Schnittpunkt von $[0,1]$ und $[x-1,x]$ eine Länge von $x=1$.
:::

::::teorema{#teorema-convoluzione titolo="Fourier-Transformierte einer Faltung"}
Wenn $f,g\in L^1(\mathbb R)$, die Faltung fast überall existiert, zu $L^1$ gehört und $\|f*g\|_1\le\|f\|_1\|g\|_1$ zufrieden stellt. Außerdem
$$
\widehat{f*g}=\widehat f\,\widehat g.
$$
Zum Beispiel, zusammenführen zwei identische Intervall-Indikatoren gibt eine dreieckige Funktion, deren Transformation ist das Quadrat der Transformation des Indikators.

:::dimostrazione
Zuerst zeigen wir, dass das Produkt absolut in die beiden Variablen integriert ist. Die Substitution $u=x-y$ bewahrt das Maß in $x$. Bei Tonellis Satz,
$$
\begin{aligned}
\int_{\mathbb R}\int_{\mathbb R}|f(x-y)|\,|g(y)|\,dy\,dx
&=\int_{\mathbb R}|g(y)|
 \left(\int_{\mathbb R}|f(u)|\,du\right)dy\\
&=\|f\|_1\|g\|_1.
\end{aligned}
$$
Diese Menge ist endlich. Das innere Integral existiert also für fast alle $x$, und die Dreiecksungleichung gibt der Grenzwert auf $\|f*g\|_1$. Der Fourier-Kern hat Betrag eins, so dass Fubinis Satz auch für das komplexe Integral gilt. Die gleiche Substitution ergibt
$$
\begin{aligned}
\widehat{f*g}(\xi)
&=\int_{\mathbb R}\int_{\mathbb R}f(u)g(y)e^{-i\xi(u+y)}\,du\,dy\\
&=\left(\int_{\mathbb R}f(u)e^{-i\xi u}\,du\right)
 \left(\int_{\mathbb R}g(y)e^{-i\xi y}\,dy\right)\\
&=\widehat f(\xi)\widehat g(\xi).
\end{aligned}
$$
:::
::::

:::osservazione
Für Schwartz-Funktionen haben wir auch $\widehat{fg}=\dfrac1{2\pi}\widehat f*\widehat g$. Die Faltung von zwei Intervallindikatoren entspricht der Länge ihrer Überlappung nach der Verschiebung. Für $\mathbf1_{[0,a]}*\mathbf1_{[0,a]}$ ergibt sich die dreieckige Funktion gleich $x$ auf $[0,a]$, $2a-x$ auf $[a,2a]$ und auf Null anderswo.
:::

:::esempio{titolo="Überlappung zweier Intervalle unterschiedlicher Länge"}
Für $f=\mathbf1_{[0,2]}$ und $g=\mathbf1_{[0,1]}$, bei $x$ Fix, entspricht die Bedingung $f(x-y)=1$ $x-2\le y\le x$. Der Integrand ist daher einer an der Kreuzung von $[x-2,x]$ und $[0,1]$ und Null anderswo. Mit $x$ nimmt die Länge der Kreuzung von Null auf einen auf $[0,1]$ zu, bleibt bei einem auf $[1,2]$ und sinkt von einem auf Null auf $[2,3]$. Der Graph ist ein Trapez. Die Fläche darunter ist $2$, gleich dem Produkt der Massen $\int f=2$ und $\int g=1$.

::grafico{linee="0,0 1,1 2,1 3,0" poligoni="0,0 1,1 2,1 3,0" punti="1,1,pieno;2,1,pieno" xmin=-0.4 xmax=3.55 ymin=-0.2 ymax=1.4 titolo="Die Faltung von $\mathbf1_{[0,2]}$ und $\mathbf1_{[0,1]}$ ist dort konstant, wo sich das kürzere Intervall vollständig mit dem längeren überlappt"}
:::

:::osservazione
Um den Austausch der Bestandteile in der Formel der Transformation von $f*g$ zu rechtfertigen, wird zunächst die doppelte Ergänzung des Betrags berücksichtigt. Mit $u=x-y$ erhalten Sie $\int |g(y)|\int|f(u)|\,du\,dy=\|f\|_1\|g\|_1$. Die Feinigkeit dieses Produkts ermöglicht es Fubini auch mit dem Faktor $e^{-i\xi x}$ zu verwenden. Nach dem Wechsel der Variablen $e^{-i\xi x}=e^{-i\xi u}e^{-i\xi y}$ hängt jeder Faktor von einer einzigen Variable ab und die beiden Ganzen trennen sich.
:::

:::esempio{titolo="Mittelwert einer Exponentialfunktion auf einem beweglichen Intervall"}
$f(x)=e^{-|x|}$ und $g=\mathbf1_{[0,1]}$. In der Faltung, integrieren Sie zunächst in Bezug auf die Variable in den Indikator, dann setzen $u=x-y$. Das ergibt sich
$$
(f*g)(x)=\int_0^1 e^{-|x-y|}\,dy
=\int_{x-1}^{x} e^{-|u|}\,du.
$$
Das Intervall hat die Länge eins, also ist dieses Integral der Durchschnitt von $f$ über das Intervall, das bei $x$ endet. Wenn $x\le0$, das gesamte Intervall liegt auf der negativen Halbgerade und der Integrand ist $e^u$. Wenn $x\ge1$, liegt das Intervall auf der positiven Halbgerade und der Integrand ist $e^{-u}$. Für $0<x<1$ ist das Intervall gleich Null, so dass wir die beiden Beiträge separat bewerten. Das Ergebnis ist
$$
(f*g)(x)=\begin{cases}
e^x-e^{x-1},&x\le 0,\\
2-e^{x-1}-e^{-x},&0<x<1,\\
e^{1-x}-e^{-x},&x\ge1.
\end{cases}
$$
Die Funktion ist auch außerhalb $[0,1]$ positiv, da das Exponential überall positiv auf der reellen Linie ist. Das fundamentale Theorem der Kalkül gibt auch $f(x)-f(x-1)$ für die Ableitung des Durchschnitts. Da $f$ auch bei Null stetig ist, ist die Ableitung der Faltung an beiden Punkten, an denen sich die Formel ändert, stetig.
:::

## Umkehrformel und Satz von Plancherel

::::teorema{#inversione-fourier titolo="Umkehrformel und Plancherelsche Identität"}
Wenn $f,\widehat f\in L^1$, dann
$$
f(x)=\frac1{2\pi}\int_{\mathbb R}\widehat f(\xi)e^{i\xi x}\,d\xi
$$
fast überall und an jedem Punkt, wo $f$ stetig ist. Die Transformation erstreckt sich um die Dichte von $L^1\cap L^2$ bis zu allen $L^2$. Schreiben $\langle f,g\rangle=\int_{\mathbb R}f(x)\overline{g(x)}\,dx$ für das Skalarprodukt, haben wir
$$
\|\widehat f\|_2^2=2\pi\|f\|_2^2,\qquad
\langle\widehat f,\widehat g\rangle=2\pi\langle f,g\rangle.
$$
Das ist Plancherels Satz. Für eine Funktion, die nur zu $L^2$ gehören soll, wird ihre Transformation durch eine Normgrenze definiert, ohne anzunehmen, dass das gewöhnliche Integral zusammenläuft. Mit dem Faktor $\dfrac1{\sqrt{2\pi}}$ ist die Transformation ein gleichmäßiger Operator.

:::dimostrazione
**Verkehr.** Es multipliziert $\widehat f(\xi)$ mit $e^{-\varepsilon \xi^2}$, mit $\varepsilon>0$, um das Integral inverse auf eine Revolution zurückzubringen. Die Substitution der Definition von $\widehat f$ und die Verflechtung der Integrale ergibt
$$
\frac1{2\pi}\int_{\mathbb R} e^{-\varepsilon\xi^2}\widehat f(\xi)e^{i\xi x}\,d\xi
=\int_{\mathbb R}\frac{e^{-\frac{(x-y)^2}{4\varepsilon}}}{\sqrt{4\pi\varepsilon}}f(y)\,dy.
$$
Der Austausch ist durch $\|f\|_1\int e^{-\varepsilon\xi^2}\,d\xi<\infty$ gerechtfertigt, und die Gaußsche Formel bewertet das innere Integral. Als $\varepsilon\downarrow0$, die Bedingung $\widehat f\in L^1$ erlaubt der Grenzwert unter dem Integral auf der linken Seite passieren. Rechts hat der Kern Masse eins und konzentriert sich auf $y=x$. An einem Punkt der Stetigkeit ist das Integral des Unterschieds $f(y)-f(x)$ klein in einer Umgebung von $x$. Außerhalb dieses Viertels wird der Term $f(y)$ durch $\|f\|_1$ mal das Maximum des Kerns dort beschränkt, der auf Null neigt. Die Restmasse mal $|f(x)|$ neigt auch zu Null. Das beweist die punktweise Umkehrung an jedem Punkt der Stetigkeit.

Die gleiche Berechnung gibt Gleichheit fast überall für jede Funktion in $L^1$ mit einer integralen Transformation. Schreiben Sie $K_\varepsilon$ für den Gaußschen Kern in der Identität und $F$ für das inverse Integral ohne Faktor $e^{-\varepsilon \xi^2}$. Konvergenz auf $F$ ist gleichmäßig, da für jedes $x$ der Fehler beschränkt wird durch
$$
\frac{1}{2\pi}\int_{\mathbb R}|\widehat f(\xi)|\big|e^{-\varepsilon\xi^2}-1\big|\,d\xi,
$$
die auf Null neigt. Auf der anderen Seite, da der Kern hat integrale ein, die Dreiecksungleichung und Tonelli's Satz geben
$$
\|K_\varepsilon*f-f\|_1
\le\int_{\mathbb R}K_\varepsilon(y)\|f(\cdot-y)-f\|_1\,dy.
$$
Die Übertragung erfolgt in der Regel $L^1$. Dies geschieht zuerst bei stetigen Funktionen mit kompaktem Träger und dann mit ihrer Dichte, da die Übertragung einer Funktion ihre Norm behält. Nahe Null ist der Unterschied nach rechts so klein, während weit von Null ist auf Plus $2\|f\|_1$ und die Kernmasse neigt zu Null. Danach folgt die Konvergenz in der Regel $L^1$ zu $f$. Auf jedem beschränkten Bereich bedeutet gleichmäßige Konvergenz auch Konvergenz in der Regel $L^1$ zu $F$ auf diesem Bereich. Für die Eindeutigkeit der Grenzwert, $F=f$ fast überall.

**Plancherel's Theorem.** Wir beweisen erstmals die Skalarproduktidentität für Schwartz-Funktionen, die glatt und schnell zusammen mit all ihren Ableitungen zerfallen. Schreibe die Inversionsformel für $g$, nimm ihr komplexes Konjugat und ersetze es in $\int f(x)\overline{g(x)}\,dx$. Der Faktor $e^{-i\xi x}$, der nach der Konjugation erscheint, ist der in der Definition von $\widehat f$. Die Reihenfolge der Integration kann umgekehrt werden, weil $f$ und $\widehat g$ beide zu $L^1$ gehören, also
$$
\int_{\mathbb R} f(x)\overline{g(x)}\,dx
=\frac1{2\pi}\int_{\mathbb R}\widehat f(\xi)\overline{\widehat g(\xi)}\,d\xi.
$$
Die $g=f$-Einnahme gibt die Schätzung an, die erforderlich ist, um das Ergebnis auf Funktionen in $L^2$ zu erweitern. Wenn $(f_n)$ eine Folge von Schwartz-Funktionen ist, die sich in $L^2$ bis $f$ zusammenfinden, zeigt die Anwendung der Identität auf $f_n-f_m$, dass ihre Transformationen eine Cauchy-Folge in $L^2$ bilden. Wenn eine andere Näherungssequenz gewählt wird, gibt die Anwendung der Identität auf die Differenz der beiden Näherungslinien denselben Grenzwert. In diesem Sinne hängt die Transformation in $L^2$ nur von der Äquivalenzklasse von $f$ ab.

Wenn $f$ zu $L^1\cap L^2$ gehört, stimmen die beiden Definitionen ihrer Transformation fast überall überein. Um dies zu überprüfen, ungefähr $f$ durch glatte Funktionen der kompakten Unterstützung, zuerst Beschneiden der Funktion und dann Glätten jeder Beschneidung. Die Annäherungen können in beiden Normen konvergiert werden. Die Ungleichung $\|\widehat f_n-\widehat f\|_\infty\le\|f_n-f\|_1$ gibt der durch das Integral definierten Transformation gleichmäßige Konvergenz. Plancherels Identität gibt Konvergenz in $L^2$ der erweiterten Transformation. In jedem beschränkten Intervall werden auch beide Grenzwerte in der $L^2$ Norm erreicht, so dass sie fast überall übereinstimmen. Wenn also beide Voraussetzungen halten, können wir die Transformation durch Integration berechnen und dann die Normidentität auf das Ergebnis anwenden.

Die normalisierte Transformation bewahrt die Norm und hat einen geschlossenen Bereich, weil $L^2$ vollständig ist. Die inverse durch die inversion Formel gegeben auch Abbildungen Schwartz Funktionen Schwartz Funktionen. Tatsächlich können die Differenzierungs- und Multiplikationsidentitäten iteriert werden, weil jede Ableitung einer Schwartz-Funktion, multipliziert mit jeder Potenz der Variable, integrierbar ist. Der Bereich der normalisierten Transformation enthält daher die Schwartz-Funktionen. Da sie im Jahre $L^2$ dicht sind, ist der Bereich alle $L^2$.
:::
::::

:::esempio{titolo="Ein Integral mit dem Satz von Plancherel berechnen"}
Mit $f(x)=e^{-|x|}$ gilt $\int|f|^2=2\int_0^\infty e^{-2x}\,dx=1$. Die Transformation ist $\dfrac2{1+\xi^2}$. Die Norm-Identität gibt
$$
4\int_{\mathbb R}\frac{d\xi}{(1+\xi^2)^2}=2\pi,
\qquad
\int_{\mathbb R}\frac{d\xi}{(1+\xi^2)^2}=\frac{\pi}{2}.
$$
Der Faktor $4$ entsteht aus dem Quadrat des Zählers der Transformation. Der Faktor $2\pi$ hängt von der gewählten Konvention ab. Mit der gleichen Zahl kann die Umkehrungskonstante in $x=0$: $\dfrac1{2\pi}\int_{\mathbb R}\dfrac2{1+\xi^2}\,d\xi=1=f(0)$ auftreten, da die Integralmenge von $\dfrac1{1+\xi^2}$ mit dem Argent berechnet wird.

::grafico{f="4/(1+x^2)^2" area="4/(1+x^2)^2;0;-4;4" nomi="ξ,E" xmin=-5 xmax=5 ymin=-0.25 ymax=4.55 titolo="Die Energiedichte im Frequenzbereich ist $|\widehat f(\xi)|^2$. Ihr Integral über die gesamte reelle Achse beträgt $2\pi$"}
:::

:::attenzione
Für $f=\mathbf1_{[-1,1]}$ gehört die Transform $\dfrac{2\sin \xi}{\xi}$ zu $L^2$, aber nicht zu $L^1$. Tatsächlich haben wir in den Intervallen mit fester Länge rund um die Punkte $|\sin\xi|=1$, wo wir $|\sin\xi|\ge\dfrac12$ haben. Der Beitrag aus diesen Intervallen zum Integral des Betrags wird unten durch eine positive konstante Zeit der harmonischen Reihe beschränkt. Plancherels Satz gilt immer noch, weil $f$ quadratisch integrierbar ist. Die absolute Integrierbarkeit, die durch die hier angegebene Inversionsformel gefordert wird, muss separat überprüft werden.
:::

## Temperierte Distributionen

:::definizione{#distribuzioni titolo="Distributionen und Dirac-Delta"}
Der Schwartz Raum $\mathcal S$ besteht aus glatten Funktionen, deren Ableitungen jeder Ordnung schneller zerfallen als jede inverse Macht. Eine gemäßigte Verteilung ist ein linearer stetiger Funktionsumfang von $\mathcal S$. Das Dirac-Delta ist $\langle\delta_a,\varphi\rangle=\varphi(a)$, und die distributionelle Ableitung wird durch
$$
\langle T',\varphi\rangle=-\langle T,\varphi'\rangle.
$$
Die Transformation erstreckt sich über Dualität, $\langle\widehat T,\varphi\rangle=\langle T,\widehat\varphi\rangle$, mit Hilfe der Zwei-Linien-Versammlung der Distributionen. Es wird $\widehat{\delta_a}(\xi)=e^{-ia\xi}$, $\widehat1=2\pi\delta_0$ und $\widehat{T'}=i\xi\widehat T$ erreicht. Die Funktion von Heaviside abgeleitete Verteilung $\delta_0$: der Sprung wird eine konzentrierte Masse.
:::

:::esempio{titolo="Der Sprung der Heaviside-Funktion in der distributionellen Ableitung"}
Bei einer Testfunktion $\varphi$ wirkt die mit $H=\mathbf1_{(0,+\infty)}$ verbundene Verteilung durch Integration von $\varphi$ auf die positive Halbgerade. Daher
$$
\langle H',\varphi\rangle=-\int_0^\infty\varphi'(x)\,dx=\varphi(0),
$$
weil $\varphi(x)\to0$ in Unendlichkeit. Die klassische Ableitung von $H$ verschwindet vom Ursprung. Die distributionelle Ableitung zeichnet auch den Sprung auf. In der Figur markiert der Pfeil den Punkt, an dem das Delta der Masse eins wirkt.

::grafico{linee="-2,0 0,0;0,1 2,1" punti="0,0,pieno;0,1,vuoto" vettori="0,0,0,1.6,δ₀" xmin=-2.2 xmax=2.25 ymin=-0.25 ymax=1.9 titolo="Der Sprung der Heaviside-Funktion um eins im Ursprung ergibt in der distributionellen Ableitung die Punktmasse $\delta_0$"}
:::

:::esempio{titolo="Sprung der Ableitung einer zweiseitigen Exponentialfunktion"}
Lass $g(x)=e^{-a|x|}$, mit $a>0$. Die Funktion ist stetig und absolut stetig auf jedem Kompakt. Die erste Ableitung in der Verteilungsrichtung fällt somit mit der gewöhnlichen Ableitung fast überall zusammen. Auf der linken Seite des Ursprungs ist die Ableitung $ae^{ax}$ wert und hat $a$ Limit. Rechts ist es $-ae^{-ax}$ und hat $-a$. Die Definition der distributionellen Ableitung in $g'$ gilt nun und wird in Teilen auf den beiden Halbebenen integriert. Für eine Testfunktion $\varphi$ erhalten Sie
$$
\begin{aligned}
\langle g'',\varphi\rangle
&=a^2\int_{\mathbb R}g(x)\varphi(x)\,dx
+(-a-a)\varphi(0),\\[6pt]
g''&=a^2g-2a\delta_0.
\end{aligned}
$$
Die Masse hat Koeffizient $-2a$, da der Sprung berechnet wird, indem der linksseitige Grenzwert von des rechtsseitigen Grenzwerts abgezogen wird. Der Term $a^2g$ stellt hingegen die zweite gewöhnliche Ableitung auf die beiden Halb geraden dar. Die Transformation ist $-\xi^2\widehat g=a^2\widehat g-2a$. Da $a^2+\xi^2$ positiv ist, folgt es $\widehat g(\xi)=\dfrac{2a}{a^2+\xi^2}$. Damit wird das Ergebnis wiedererlangt, indem man es direkt einfügt. Bei dieser Berechnung bestimmt der Term, der im Ursprung konzentriert ist, den Zähler der Transformation.
:::

## Anwendung auf die Wärmeleitungsgleichung

:::esempio{#calore-fourier titolo="Transformation eines Anfangswertproblems"}
Für $u_t=\kappa u_{xx}$ auf der reellen Linie, mit $\kappa>0$ und Schwartz erste Daten $u_0$, nehmen die Transformation in der Variable $x$ zu erhalten:
$$
\partial_t\widehat u=-\kappa\xi^2\widehat u,\qquad
\widehat u(t,\xi)=e^{-\kappa t\xi^2}\widehat u_0(\xi).
$$
Fourier-Inversion und die Faltung Theorem geben
$$
u(t,x)=G_t*u_0(x),\qquad
G_t(x)=\frac1{\sqrt{4\pi\kappa t}}e^{-\frac{x^2}{4\kappa t}}.
$$
Der Kern hat einen integralen $1$ und konzentriert sich auf Null als $t\downarrow0$. Die Lösung ist glatt für $t>0$ und konvergiert mit den ursprünglichen Daten im Limit.
:::


:::esempio{titolo="Zeitliche Entwicklung eines gaußförmigen Anfangsprofils"}
Für $u_0(x)=e^{-x^2}$ und $\kappa=1$ starten Sie mit $\widehat u_0(\xi)=\sqrt{\pi}e^{-\dfrac{\xi^2}{4}}$. Die Multiplikation um $e^{-t\xi^2}$ ändert den Exponenten auf $-(t+\dfrac14)\xi^2$. Um sich umzukehren, erkennen Sie einen Gaussian mit räumlichem Parameter $a=\dfrac1{1+4t}$. Der erforderliche Faktor, der die Transformation von diesem Gaußian multipliziert ist $\dfrac1{\sqrt{1+4t}}$, so
$$
u(t,x)=\frac1{\sqrt{1+4t}}e^{-\frac{x^2}{1+4t}}.
$$
Mit $t$ steigt der Wert bei Null und die Breite steigt. Das Integral in $x$ bleibt $\sqrt{\pi}$, da der Amplitudenfaktor den Faktor vom Gaußschen Integral abhebt. Im Frequenzbereich sehen wir die gleiche Erhaltung, indem wir bei $\xi=0$ bewerten, wo der Multiplikator $e^{-t\xi^2}$ einem entspricht.

::grafico{f="exp(-x^2);exp(-x^2/2)/sqrt(2);exp(-x^2/5)/sqrt(5)" xmin=-4 xmax=4 ymin=-0.1 ymax=1.18 legenda="t=0;t=\frac14;t=1" titolo="Durch Wärmeleitung verbreitert sich das Anfangsprofil. Alle drei Kurven haben dieselbe Masse $\sqrt{\pi}$"}
:::

:::osservazione
Um zu zeigen, wie der Kern $G_t$ die ersten Daten wiederherstellt, schreiben Sie $(G_t*u_0)(x)-u_0(x)$ als Integral von $G_t(y)[u_0(x-y)-u_0(x)]$. Für $|y|<\delta$ ist der Unterschied durch eine gleichmäßige Stetigkeit von $u_0$ gering. Für $|y|\ge\delta$ beträgt der Unterschied höchstens $2\|u_0\|_\infty$, und die Kernmasse außerhalb von $(-\delta,\delta)$ neigt zu Null. Um dies zu sehen, verwenden Sie $y=\sqrt{4\kappa t}\,z$, das die Endpunkte der äußeren Intervalle in der Variable $z$ in Unendlichkeit sendet. Die beiden Schätzungen geben eine gleichmäßige Konvergenz für die ersten Schwartz-Daten.

::grafico{f="exp(-x^2);exp(-x^2/4)" nomi="ξ,m" xmin=-5 xmax=5 ymin=-0.12 ymax=1.18 legenda="t=1;t=\frac14" titolo="Der Multiplikator $e^{-t\xi^2}$ hat im Ursprung stets den Wert eins und dämpft hohe Frequenzen stärker"}
:::

:::osservazione
Diffusion bewahrt auch den ersten Moment, das Integral des Profils mal $x$. Für die Schwartz-Anfangsdaten ist das Profil zu jeder positiven Zeit auch eine Schwartz-Funktion, so dass wir seine Transformation unterscheiden können. Bei Nullfrequenz ist die Ableitung des Faktors $e^{-\kappa t\xi^2}$ Null und der Faktor selbst eins. Die Produktregel gibt daher
$$
\partial_\xi\widehat u(t,0)=\widehat u_0'(0),\qquad
\int_{\mathbb R}x\,u(t,x)\,dx=\int_{\mathbb R}x\,u_0(x)\,dx .
$$
Zum Beispiel integriert sich das Anfangsprofil $u_0(x)=(x+1)e^{-(x+1)^2}$ auf Null, weil es ungefähr $-1$ seltsam ist. Um den ersten Moment zu berechnen, gibt die Substitution $y=x+1$ das Integral von $(y^2-y)e^{-y^2}$. Der ungerade Term verschwindet, und die Integration durch Teile gibt $\dfrac{\sqrt\pi}{2}$ für den quadratischen Term. Die Lösung hat somit immer Nullmasse und den ersten Moment $\dfrac{\sqrt\pi}{2}$. Diese Integrale beschreiben verschiedene Eigenschaften der Ausgangsdaten und entsprechen dem Wert bzw. der Ableitung der Transformation bei Null.
:::
