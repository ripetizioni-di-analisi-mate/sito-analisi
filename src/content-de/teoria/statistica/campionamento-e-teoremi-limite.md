---
titolo: "Stichproben, Gesetz der großen Zahlen und zentraler Grenzwertsatz"
sommario: "Wie sich eine Stichprobenfunktion von Stichprobe zu Stichprobe ändert und wie man exakte Wahrscheinlichkeiten, Normalapproximationen und obere Schranken berechnet."
---

Ein Unternehmen misst die Länge von $36$ zufällig ausgewählten Teilen aus einer Produktion von mehreren Tausend Stück. Der Mittelwert beträgt $81{,}5\,\mathrm{mm}$. Die mittlere Länge aller hergestellten Teile ist eine andere, unbekannte Größe. Bei $36$ anderen Teilen hätte man einen anderen Mittelwert erhalten, zum Beispiel $79{,}8\,\mathrm{mm}$. In diesem Kapitel berechnen wir, wie stark der Stichprobenmittelwert von Stichprobe zu Stichprobe schwankt. Haben die Längen der einzelnen Teile zum Beispiel die Standardabweichung $12\,\mathrm{mm}$, so beträgt die Standardabweichung der Mittelwerte von Stichproben mit je $36$ Teilen $2\,\mathrm{mm}$. Die Wahrscheinlichkeit, dass ein solcher Mittelwert den Mittelwert der gesamten Produktion um mehr als $4\,\mathrm{mm}$ übersteigt, liegt bei etwa $0{,}0228$.

Die Werkzeuge sind von drei Arten. Die erste ist die genaue Verteilung des Mittelwertes, der bei der Verteilung der einzelnen Messungen in der Regel ermittelt wird. Die zweite besteht aus Markows und Tschebischews Ungleichungen, die die obere Grenze für die Wahrscheinlichkeit von der mittleren und Varianz allein geben. Das dritte besteht aus zwei Theoremen über das Verhalten des Mittelwertes, wenn die Anzahl der Beobachtungen wächst, das Gesetz der großen Zahl und das zentrale Limit-Theorem. Das Kapitel umfaßt auch Proportionen, wie z.B. den Anteil der defekten Teile einer Stichprobe, und Proben, die ohne Zurücklegen aus einer endlichen Population entnommen wurden.

Dieses Kapitel eröffnet den Teil des Kurses zur statistischen Schlussfolgerung, d.h. zur Weitergabe von der Stichprobe an die gesamte Grundgesamtheit. Die Population, die Stichprobe, die Parameter und die Statistik wurden in Kapitel 1 und die Mittelwerte und Abweichungen eines Datensatzes in Kapitel 2 definiert. Aus den Wahrscheinlichkeitskapiteln verwenden wir zufällige Variablen und ihre Verteilungen (Kapitel 5 und 6, insbesondere die Normalverteilung) und die Regeln für den Mittelwert und die Varianz einer Summe (Kapitel 7). Die Ergebnisse dieses Kapitels werden in den folgenden Kapiteln verwendet: in Kapitel 9 zur Beurteilung der Genauigkeit einer Schätzung, in Kapitel 10 zur Konfidenzintervallbildung und in Kapitel 11 zur Hypothesenprüfung.

## Von der Stichprobe zur Stichprobenfunktion

:::definizione{#campione titolo="Zufallsstichprobe und Stichprobenfunktion"}
Ziehen Sie $5$ Studenten zufällig, einer nach dem anderen, von einer großen Universität und messen ihre Höhen. Vor dem Ziehen ist die Höhe des ersten gezogenen Schülers eine zufällige Zahl. Seine möglichen Werte und ihre Wahrscheinlichkeiten sind die der Höhen aller eingeschriebenen Studenten. Wenn $30\,\%$ der Absolventen mehr als $180\,\mathrm{cm}$ betragen, liegt der erste Auszug bei $180\,\mathrm{cm}$ wahrscheinlich $0{,}3$, und dasselbe gilt für den zweiten, dritten und so weiter. Wahrscheinlichkeiten einer einzelnen Beobachtung stimmen daher mit den relativen Häufigkeiten in der Grundgesamtheit überein.

Bei $n$ Beobachtungen lassen $X_1,\ldots,X_n$ zufällige Variablen mit der gleichen Verteilung sein, wobei $X_i$ der Wert der Beobachtung $i$ ist. Die Variablen werden unabhängig genannt, wenn für jede Auswahl von Sätzen $A_1,\ldots,A_n$,
$$
P(X_1\in A_1,\ldots,X_n\in A_n)=P(X_1\in A_1)\cdots P(X_n\in A_n).
$$
Für $n=2$ ist dies die Definition der Unabhängigkeit eines Paares, die in Kapitel 7 angegeben ist. Im Beispiel ist die Wahrscheinlichkeit, dass alle fünf Schüler über $180\,\mathrm{cm}$ verfügen, $0{,}3^5=0{,}00243$ wert. Variablen, die unabhängig sind und dieselbe Verteilung haben, werden unabhängig und identisch verteilt, abgekürzt i.i.d. genannt; die Sequenz $X_1,\ldots,X_n$ bildet dann eine **i.i.d. Stichprobe** der Größe $n$.

Eine **statistische** ist eine Funktion der bekannten Daten und Konstanten. Der Mittelwert, der Maximalwert und die Anzahl der Beobachtungen, die einen bekannten Schwellenwert überschreiten, sind alle Statistiken. Die Menge $\bar X_n-\mu$, wo $\bar X_n$ der Mittelwert der Beobachtungen ist und $\mu$ (lesen Sie mu) das unbekannte Populationsmittel ist, ist keine Statistik, weil es $\mu$ Rechenaufwand erfordert. Bevor die Daten erhoben werden, sind Statistiken zufällige Variablen, weil sie verschiedene Werte unter wiederholter Stichprobenziehung nehmen. Nach der Erhebung der Daten bilden die Zahlen $x_1,\ldots,x_n$ eine Realisierung der Stichprobe und geben den beobachteten Wert der Statistik an. Wenn die fünf beobachteten Höhen $172$, $181$, $168$, $185$ und $174\,\mathrm{cm}$ sind, beträgt der beobachtete Durchschnitt $\dfrac{880}{5}=176\,\mathrm{cm}$, der maximale Wert $185\,\mathrm{cm}$ und die Beobachtungen über $180\,\mathrm{cm}$ $2$.

Die Verteilung einer Statistik, die als Stichprobenverteilung bezeichnet wird, gibt die Wahrscheinlichkeit, dass die Statistik in jeden Wertesatz fällt, wobei alle möglichen Stichproben berücksichtigt werden. Der Rest des Kapitels berechnet diese Verteilung für den Mittelwert und für den Anteil.
:::

:::esempio{titolo="Verteilung des Mittelwerts zweier Versuche"}
Zwei unabhängige Messungen nehmen jeweils die Werte $0$ und $1$ mit gleicher Wahrscheinlichkeit, wie die Ergebnisse von zwei Münzwürfen, in denen $1$ Köpfe bezeichnet. Die vier geordneten Ergebnisse sind ebenso wahrscheinlich. Der Mittelwert entspricht $0$ für Ergebnis $(0,0)$, entspricht $\dfrac12$ für Ergebnisse $(0,1)$ und $(1,0)$ und entspricht $1$ für Ergebnis $(1,1)$. Seine Verteilung weist daher Wahrscheinlichkeiten $\dfrac14$, $\dfrac12$ und $\dfrac14$ den drei Werten zu. Wenn die beobachtete Probe $(1,0)$ beträgt, beträgt der beobachtete Mittelwert $\bar x=\dfrac12$.

::grafico{xmin=-0.27 xmax=1.35 ymin=-0.05 ymax=0.66 nomi="m,p" linee="0,0 0,0.25;0.5,0 0.5,0.5;1,0 1,0.25" punti="0,0.25;0.5,0.5;1,0.25" etichette="0.08,0.31,¼;0.5,0.56,½;1,0.31,¼;0.5,-0.035,½" titolo="Bei einem Mittelwert von einem Halb ist die Wahrscheinlichkeitsmasse doppelt so groß, weil zwei geordnete Ergebnisse dazu führen."}
:::

:::attenzione
Beobachtungen können dieselbe Verteilung haben und immer noch abhängig sein. $Y$ ein Indikator sein, der $1$ mit Wahrscheinlichkeit $\dfrac12$ entspricht und $X_1=X_2=Y$ gesetzt hat. Jede Beobachtung hat die gleiche Verteilung wie im Beispiel, aber das Paar nimmt nur die Werte $(0,0)$ und $(1,1)$. Der Mittelwert ergibt dann $Y$ und hat Varianz $\dfrac14$, während der Mittelwert zweier unabhängiger Versuche Varianz $\dfrac18$ hat. Die Formeln dieses Kapitels für den Mittelwert erfordern daher Unabhängigkeit.

Diese Abhängigkeit entsteht, wenn dieselbe Einheit mehrmals gemessen wird, oder in Cluster-Stichprobenziehung, wo Gruppen von Einheiten, sogenannte Cluster, zufällig gezeichnet und jede Einheit in jeder ausgewählten Gruppe gemessen wird. Die drei Dickenmessungen einer einzelnen Fliese in Kapitel 1 sind ein Beispiel: Wenn die Fliese dicker als der Durchschnitt ist, sind die drei Messungen in der Regel alle hoch.
:::

## Stichprobenmittel und Standardfehler

::::teorema{#media-campionaria titolo="Verteilung des Mittelwerts"}
Im Beispiel von zwei Versuchen hat jede Messung einen Mittelwert von $\dfrac12$ und eine Varianz von $\dfrac14$. Der Mittelwert der beiden Messungen ist noch im Mittel $\dfrac12$, während seine Varianz $\dfrac14\cdot\left(-\dfrac12\right)^2+\dfrac12\cdot0^2+\dfrac14\cdot\left(\dfrac12\right)^2=\dfrac18$ beträgt, d.h. die Hälfte der Varianz einer Messung. Im folgenden Satz heißt es, dass bei $n$ unabhängigen Beobachtungen die Varianz des Mittelwertes die Varianz einer Messung ist, geteilt durch $n$.

$X_1,\ldots,X_n$ sei eine i.i.d. Probe aus einer Verteilung mit mittlerem $\mu$ und endlicher Varianz $\sigma^2$ (gelesenes Sigma Quadrat), wobei $\sigma$ die Standardabweichung der einzelnen Beobachtungen ist. Der **Probe-Mittelwert** ist $\bar X_n=\dfrac{1}{n}\sum_{i=1}^nX_i$. Der **Standardfehler** einer Statistik $T$ mit endlicher Varianz ist die Standardabweichung seiner Stichprobenverteilung, die mit $SE(T)$ bezeichnet wird. Schreiben $E$ für den Erwartungswert und $\operatorname{Var}$ für die Varianz einer zufälligen Variable (Kapitel 5), für den Mittelwert
$$
E[\bar X_n]=\mu,\qquad
\operatorname{Var}(\bar X_n)=\frac{\sigma^2}{n},\qquad
SE(\bar X_n)=\frac{\sigma}{\sqrt n}.
$$
Der Wert $\sigma$ gibt an, wie weit die einzelnen Beobachtungen typischerweise von $\mu$ liegen. Die Menge $SE(\bar X_n)$ gibt an, wie weit die Mittel der Stichproben gleicher Größe von $\mu$ in den gleichen Einheiten wie die Daten liegen. Am Beispiel der Einführung haben die Längen der einzelnen Teile $\sigma=12\,\mathrm{mm}$, während die Mittel von $36$ Teilen Standardfehler $2\,\mathrm{mm}$ haben. Der Standardfehler ist das Maß für die Genauigkeit eines Mittelwerts, der in den Kapiteln 9, 10 und 11 verwendet wird.

:::dimostrazione
Für die Mitte der Verteilung, verwenden Sie Linearität der Erwartung (Kapitel 7). Jeder $X_i$ hat den Erwartungswert $\mu$, also $E[\bar X_n]=\dfrac{n\mu}{n}=\mu$. Für die Verbreitung, verwenden Sie Unabhängigkeit. Die Kovarianzen zwischen den einzelnen Beobachtungen sind Null, also ist die Varianz der Summe die Summe der Varianzen (Kapitel 7), das heißt $n\sigma^2$. Die Vervielfachung einer Variable um $\dfrac1n$ vervielfacht ihre Varianz um $\dfrac1{n^2}$, so dass die Varianz des Mittelwertes $\dfrac{n\sigma^2}{n^2}=\dfrac{\sigma^2}{n}$ beträgt. Seine Quadratwurzel ist der Standardfehler.
:::
::::

:::esempio{titolo="Genauigkeit einer neuen Stichprobenziehung"}
Individuelle Messungen haben Standardabweichung $12\,\mathrm{mm}$. Bei einer Stichprobe von $36$ unabhängigen Messungen hat der Mittelwert Standardfehler $\dfrac{12}{\sqrt{36}}\,\mathrm{mm}=\dfrac{12}{6}\,\mathrm{mm}=2\,\mathrm{mm}$. $1\,\mathrm{mm}$ erreicht werden muss, erfordert mindestens $144$ Messungen, da $\dfrac{12}{\sqrt n}\le1$ entspricht $\sqrt n\ge12$, das heißt, $n\ge144$. Da $144=4\cdot36$ ist die Halbierung des Standardfehlers viermal so viele Beobachtungen erforderlich, wenn die Populationsverteilung gleich bleibt.

::grafico{curve="t,12/sqrt(t),4,156" xmin=0 xmax=160 ymin=-0.3 ymax=6.6 nomi="n,SE" legenda="SE=\dfrac{12}{\sqrt n}" punti="36,2;144,1" segmenti="36,0,36,2;144,0,144,1" etichette="44,2.5,n = 36;144,1.5,n = 144" titolo="Der Standardfehler $\dfrac{12}{\sqrt n}$ in Millimetern beträgt $2$ für $n=36$ und $1$ für $n=144$."}
:::

:::osservazione{titolo="Schätzung des Standardfehlers"}
Die Formel $\dfrac{\sigma}{\sqrt n}$ enthält die Populationsstandardabweichung $\sigma$, die normalerweise unbekannt ist. An ihrer Stelle wird für $n\ge2$ die Standardabweichung der Stichprobe $S$ verwendet, d. h. die Quadratwurzel der korrigierten Stichprobenvarianz des Kapitels 2:
$$
S^2=\frac{1}{n-1}\sum_{i=1}^n(X_i-\bar X_n)^2.
$$
Der Schätzwert des Standardfehlers ist $\dfrac{S}{\sqrt n}$. Wenn eine Stichprobe von $25$ Messungen $s=10\,\mathrm{mm}$ ergibt, beträgt die Schätzung $\dfrac{10}{5}\,\mathrm{mm}=2\,\mathrm{mm}$. Eine neue Probe der gleichen Größe gibt einen weiteren Wert von $s$, z. B. $s=12\,\mathrm{mm}$, und damit die Schätzung $2{,}4\,\mathrm{mm}$. Die Schätzung ändert sich mit den Daten, während der theoretische Standardfehler von $n$ und der Grundgesamtheit bestimmt wird.
:::

:::osservazione{titolo="Genauigkeit bei einer gemeinsamen Komponente"}
Ein Gerät führt den gleichen Kalibrierfehler $B$ in alle Messungen einer Sitzung ein: Wenn das Gerät in einer Sitzung $0{,}5\,\mathrm{mm}$ zusätzlich markiert, sind alle Messungen dieser Sitzung länger als $0{,}5\,\mathrm{mm}$. Angenommen, die Beobachtung $i$ hat die Form $X_i=\mu+B+E_i$, wo die Fehler $E_i$ voneinander und $B$ unabhängig sind. Wenn $\operatorname{Var}(B)=\tau^2$ ($\tau$ gelesen wird) und jede $E_i$ Varianz $\sigma_E^2$ hat, dann
$$
\operatorname{Var}(\bar X_n)=\tau^2+\frac{\sigma_E^2}{n}.
$$
Tatsächlich ist der Mittelwert $\mu+B+\bar E_n$, wo $\bar E_n$ das Mittel der Fehler $E_i$ ist. Da $B$ und $\bar E_n$ unabhängig sind, addieren sich ihre Varianzen. Die Varianz von $\bar E_n$ entspricht der eines individuellen Fehlers, geteilt durch $n$, durch das vorherige Theorem. Die gleiche Komponente $B$ hingegen erscheint mit einem Koeffizienten in jedem Mittelwert, so dass sie ihre Varianz $\tau^2$ behält.

Daraus folgt, dass die Varianz des Mittelwertes über $\tau^2$ bleibt, jedoch wird groß $n$: Die Aufnahme von Messungen zu einer Sitzung reduziert nur das Teil $\dfrac{\sigma_E^2}{n}$. Wenn Sitzungen unabhängig voneinander wiederholt werden, ändert sich die Kalibrierkomponente über die Sitzungen hinweg und trägt zur Variation ihrer Mittel bei. Zum Beispiel mit $\tau=1$, $\sigma_E=4$ und $n=16$, die Varianz des Mittels ist $1+\dfrac{16}{16}=2$, und mit $n=1600$ ist $1+\dfrac{16}{1600}=1{,}01$. Die Behandlung aller Messungen als unabhängig würde $\dfrac{17}{16}$ für $n=16$ geben, weil jede Messung Varianz $1+16=17$ hat. Der korrekte Wert $2$ ist größer, weil zwei Messungen aus derselben Sitzung eine positive Kovarianz haben, gleich $\tau^2$.

::grafico{curve="t,1+16/t,1,48;t,17/t,1,48" xmin=-0.45 xmax=49 ymin=-0.22 ymax=6.8 nomi="n,V" legenda="1+\dfrac{16}{n};\dfrac{17}{n}" segmenti="16,0,16,2" punti="16,2;16,1.0625" asintoti="y=1" titolo="Bei gemeinsamem Fehler strebt die Varianz des Mittelwerts gegen 1. Bei 16 Messungen beträgt sie 2. Bei unabhängigen Messungen mit Einzelvarianz 17 wären es 17 Sechzehntel."}
:::

## Exakte Verteilungen bei normalverteilter Grundgesamtheit

::::teorema{#normale-campione titolo="Mittelwert und Varianz einer normalverteilten Stichprobe"}
Messung $36$ Teile, deren Länge normalerweise mit mittlerem $80\,\mathrm{mm}$ und Standardabweichung $12\,\mathrm{mm}$ verteilt wird. Mit dem vorherigen Satz hat der Mittelwert der $36$ Teile Mitte $80\,\mathrm{mm}$ und Standardfehler $2\,\mathrm{mm}$. Der folgende Satz fügt hinzu, dass der Mittelwert auch normalerweise verteilt wird, so dass die Wahrscheinlichkeit, dass er $83\,\mathrm{mm}$ nicht überschreitet, aus der kumulativen Verteilungsfunktion der Standardnormalverteilung, die mit $\Phi$ (Lesen Sie phi) bezeichnet wird und mit der Tabelle in Kapitel 6 berechnet wird. Diese Wahrscheinlichkeit beträgt $\Phi\!\left(\dfrac{83-80}{2}\right)=\Phi(1{,}5)\approx0{,}9332$.

In Kapitel 6 wird darauf hingewiesen, dass $X\sim N(\mu,\sigma^2)$ eine Variable mit einer Normalverteilung mit mittlerem $\mu$ und Varianz $\sigma^2$ und $N(0,1)$ als Standard-Normalverteilung bezeichnet. Wenn $X_1,\ldots,X_n$ unabhängig sind und jeder von ihnen $N(\mu,\sigma^2)$ mit $\sigma>0$ verteilt, dann
$$
\bar X_n\sim N\!\left(\mu,\frac{\sigma^2}{n}\right).
$$
Daher
$$
P(\bar X_n\le a)=\Phi\!\left(\frac{a-\mu}{\dfrac{\sigma}{\sqrt n}}\right).
$$
Der Nenner ist der Standardfehler des Mittelwertes. Die Formel gibt die genaue Wahrscheinlichkeit für jede Stichprobengröße, auch für $n=4$. Das zentrale Limit-Theorem, später im Kapitel, gibt stattdessen einen ungefähren Wert, der für nicht-normalverteilte Grundgesamtheiten gilt, wenn $n$ groß ist.

:::dimostrazione
Wir verwenden folgende Tatsache, die ohne Beweis akzeptiert wird: Wenn $Y_1,\ldots,Y_n$ unabhängige normale Variablen sind und $a_1,\ldots,a_n$ reelle Zahlen sind, nicht alle Null, wird die Linearkombination $a_1Y_1+\cdots+a_nY_n$ normalerweise verteilt. Für zwei Begriffe kann dies durch Auswertung des Integrals in der Konvolutionsformel von Kapitel 7 überprüft werden. Wenn $Y_1\sim N(1,4)$ und $Y_2\sim N(2,9)$ zum Beispiel unabhängig sind, hat die Summe $Y_1+Y_2$ die Verteilung $N(3,13)$.

Das Stichprobenmittel ist eine Linearkombination, bei der jeder Koeffizient $\dfrac1n$ entspricht, so dass er normalerweise verteilt wird. Ein normales Gesetz wird durch den Durchschnitt und die Varianz bestimmt, die für das frühere Theorem $\mu$ und $\dfrac{\sigma^2}{n}$ wert sind. Die Subtraktion $\mu$ und die Teilung durch $\dfrac{\sigma}{\sqrt n}$ ergibt eine normale Standardvariable, die in Kapitel 6 durch die Standardisierung der Normalverteilung bestimmt wird. Die Formel für $P(\bar X_n\le a)$ folgt.
:::
::::

:::osservazione{titolo="Untere Quantile"}
Schreiben Sie $z_q$ für das Standardnormalquantile der Ordnung $q\in(0,1)$, definiert durch $\Phi(z_q)=q$. Zum Beispiel $z_{0{,}95}\approx1{,}645$, weil der Standard nach links $1{,}645$ eine Fläche von $0{,}95$ hinterlässt. Das Quantil der Ordnung $q$ des normalerweise verteilten Stichprobenmittels ist der Wert $x$, für den $P(\bar X_n\le x)=q$ gilt. Mit dem vorhergehenden Satz bedeutet dies $\Phi\!\left(\dfrac{x-\mu}{\dfrac{\sigma}{\sqrt n}}\right)=q$, d.h. $\dfrac{x-\mu}{\dfrac{\sigma}{\sqrt n}}=z_q$, und damit
$$
x=\mu+z_q\frac{\sigma}{\sqrt n}.
$$
Wenn zum Beispiel $\mu=80$, $\sigma=12$ und $n=36$, das Quantil der Ordnung $0{,}95$ ist etwa $83{,}29$, weil $80+1{,}645\cdot2=83{,}29$. Bei wiederholter Stichprobenziehung überschreiten $5\,\%$ der Stichprobenmittel diesen Schwellenwert.
:::

:::teorema{#student-campione titolo="t-Statistik und Stichprobenvarianz"}
Wenn $\sigma$ unbekannt ist, ersetzt der standardisierte Durchschnitt $\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$ $\sigma$ durch die Standardabweichung $S$. Bei neun Messungen, $\mu=16$, $\bar x=18$, und $s=6$ beispielsweise beträgt der beobachtete Wert $\dfrac{18-16}{\dfrac63}=1$. Der resultierende Quotient ist nicht mehr normal, weil sich der Nenner von einer Stichprobe zur anderen ändert. Seine Verteilung ist eine der Verteilungen des Kapitels 6, hier erinnert.

- Wenn $Z_1,\ldots,Z_\nu$ unabhängige Standardnormalvariablen sind, hat die Summe $Z_1^2+\cdots+Z_\nu^2$ eine Chi-Quadrat-Verteilung mit $\nu$ Freiheitsgraden, die mit $\chi^2_\nu$ ($\nu$ wird nu gelesen, $\chi$ wird chi gelesen).
- Wenn $Z\sim N(0,1)$ und $U\sim\chi^2_\nu$ unabhängig sind, hat der Quotient $\dfrac{Z}{\sqrt{\dfrac{U}{\nu}}}$ eine Studentenverteilung mit $\nu$ Freiheitsgraden, die mit $t_\nu$ bezeichnet wird.

Unter den normalen Stichprobenannahmen sind für $n\ge2$ die mittleren $\bar X_n$ und die Stichprobenvarianz $S^2$ unabhängig und
$$
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},
\qquad
\frac{\bar X_n-\mu}{\dfrac{S}{\sqrt n}}\sim t_{n-1}.
$$
Die Anzahl der Freiheitsgrade ist $n-1$, weil die $n$ Abweichungen $X_i-\bar X_n$ Summe auf Null, seit $\sum_{i=1}^n(X_i-\bar X_n)=\sum_{i=1}^nX_i-n\bar X_n=0$. Wenn also $n-1$ Abweichungen bekannt sind, wird die letzte bestimmt. Der Nachweis der ersten Verteilung und der Unabhängigkeit von $\bar X_n$ und $S^2$ verwendet eine Änderung der Koordinaten im Raum der $n$ Beobachtungen, die den Vektor der standardisierten Beobachtungen entlang der Richtung $(1,\ldots,1)$ und der senkrechten Richtungen zersetzt; es erfordert lineare Algebra und wird hier weggelassen.

Die zweite Verteilung ergibt sich aus der ersten und der Definition von $t_\nu$. Set $Z=\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$, die Verteilung $N(0,1)$ durch den vorherigen Satz, und $U=\dfrac{(n-1)S^2}{\sigma^2}$, die Verteilung $\chi^2_{n-1}$ und ist unabhängig von $Z$. Da $\sqrt{\dfrac{U}{n-1}}=\dfrac{S}{\sigma}$ erreicht wird
$$
\frac{Z}{\sqrt{\dfrac{U}{n-1}}}
=\frac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}\cdot\frac{\sigma}{S}
=\frac{\bar X_n-\mu}{\dfrac{S}{\sqrt n}},
$$
die daher Verteilung hat $t_{n-1}$. Diese beiden Verteilungen werden verwendet, um Intervalle für die Varianz und für den Mittelwert einer normalverteilten Grundgesamtheit mit unbekannter $\sigma$ (Kapitel 10) und bei Versuchen mit dem Mittelwert (Kapitel 11) zu konstruieren.
:::

:::esempio{titolo="Freiheitsgrade einer Stichprobe mit neun Messungen"}
Für neun unabhängige normale Beobachtungen hat die Statistik $\dfrac{\bar X_9-\mu}{\dfrac{S}{3}}$ eine Verteilung von $t_8$. Die Zahl $8$ ist auch die Anzahl der Freiheitsgrade von $\dfrac{8S^2}{\sigma^2}$. Abweichungen von der mittleren Summe der Stichprobe auf Null, so dass die anderen acht einen von ihnen bestimmen: wenn acht Abweichungen $-3$ ergeben, entspricht der neunte $3$.

Die Dichte von $t_8$ ist ungefähr $0{,}387$ in Null, gegenüber $0{,}399$ in Standard, und in $3$ ist es etwa $0{,}013$, gegenüber $0{,}0044$. Die $t_8$ Verteilung weist den Randbereichen daher mehr Wahrscheinlichkeit zu, da der Nenner der Statistik die Schätzung $S$ anstelle von $\sigma$ verwendet und in Proben, bei denen $S$ sich als klein herausstellt, der Quotient groß wird.

::grafico{f="0.386699*(1+x^2/8)^(-4.5);exp(-x^2/2)/sqrt(2*PI)" xmin=-4.2 xmax=4.2 ymin=-0.03 ymax=0.46 nomi="t,f" legenda="t_8;N(0,1)" titolo="Dichten der $t_8$ und der Standardnormalverteilung. Die Dichte der $t_8$ ist in den Randbereichen höher."}
:::

## Wahrscheinlichkeitsschranken aus Mittelwert und Varianz

::::teorema{#markov titolo="Markow-Ungleichung"}
Eine nicht-negative Wartezeit ist durchschnittlich $6\,\mathrm{min}$. Wenn mehr als $25\,\%$ der Erwartungen mindestens $24\,\mathrm{min}$ dauern würden, würden diese Erwartungen allein für mehr als $0{,}25\cdot24=6\,\mathrm{min}$ zum Durchschnitt beitragen, und der Durchschnitt würde $6\,\mathrm{min}$ übersteigen, da die anderen Erwartungen nicht negativ sind. Die Wahrscheinlichkeit eines Wartens von mindestens $24\,\mathrm{min}$ ist also bei Plus $0{,}25$. Die gleiche Argumentation gilt für jede nichtnegative Variable.

$Y$ sei eine nichtnegative Zufallsvariable mit endlicher Erwartung. Für jeden Schwellenwert von $a>0$,
$$
P(Y\ge a)\le\frac{E[Y]}{a}.
$$
Die Ungleichung gibt eine obere Grenze für die Wahrscheinlichkeit, dass eine Messung eine Schwelle erreicht oder überschreitet, nur mit ihrer Erwartung, ohne zu wissen, seine Verteilung.

:::dimostrazione
$\mathbf 1_{\{Y\ge a\}}$ bezeichnen den Indikator des Ereignisses $Y\ge a$, d.h. die Variable, die $1$ entspricht, wenn das Ereignis auftritt und $0$ sonst. Bei dem Ereignis entspricht der Indikator $1$ und $Y$ mindestens $a$. Aus dem Ereignis heraus ist der Indikator $0$ und $Y$ nicht negativ. In beiden Fällen $Y\ge a\mathbf 1_{\{Y\ge a\}}$. Die Erwartung bewahrt Ungleichungen, und die Erwartung eines Indikators ist die Wahrscheinlichkeit seines Ereignisses, so $E[Y]\ge aP(Y\ge a)$. Da $a$ positiv ist, können wir durch $a$ teilen.
:::
::::

:::esempio{titolo="Mittlere Wartezeit und lange Verzögerungen"}
Eine nicht-negative Wartezeit ist durchschnittlich $6\,\mathrm{min}$. Die Wahrscheinlichkeit, dass es mindestens $24\,\mathrm{min}$ ist, beträgt $\dfrac{6}{24}=0{,}25$. Wenn die Zeit nur $0$ und $24\,\mathrm{min}$ und die zweite $0{,}25$ Wahrscheinlichkeit ist, ist der Durchschnitt $0{,}25\cdot24=6\,\mathrm{min}$ und die Grenze erreicht. Bei einer anderen Verteilung mit demselben Mittelwert ist die Wahrscheinlichkeit kleiner: Wenn das Warten immer genau $6\,\mathrm{min}$ ist, ist die Wahrscheinlichkeit, $24\,\mathrm{min}$ zu erreichen, gleich Null.
:::

::::teorema{#chebyshev titolo="Tschebyscheff-Ungleichung"}
Eine Maßnahme hat $50$ und Standardabweichung $3$, und ihre Verteilung ist unbekannt. Die folgende Ungleichung sagt, dass eine Abweichung vom Durchschnitt von mindestens $6$ in der einen oder anderen Richtung bei mehr als $\dfrac{3^2}{6^2}=0{,}25$ wahrscheinlich ist.

$X$ sei eine zufällige Variable mit mittlerem $\mu$ und endlicher Varianz $\sigma^2$. Für alle $\varepsilon>0$ ($\varepsilon$ wird Epsilon gelesen),
$$
P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}.
$$
Das Ereignis $|X-\mu|\ge\varepsilon$ beinhaltet beide Randbereiche um das Zentrum $\mu$, das heißt $X\le\mu-\varepsilon$ und $X\ge\mu+\varepsilon$. Wenn der Schwellenwert $k\sigma$ mit $k>0$ und $\sigma>0$ beträgt, ist der obere Grenzwert $\dfrac{\sigma^2}{k^2\sigma^2}=\dfrac{1}{k^2}$: für $k=2$, wie im Beispiel, beträgt $0{,}25$.

:::dimostrazione
Die Quadratabweichung $Y=(X-\mu)^2$ ist nicht negativ und hat eine Erwartungswert $\sigma^2$, durch die Definition der Varianz. Das Ereignis $|X-\mu|\ge\varepsilon$ entspricht $Y\ge\varepsilon^2$, weil das Quadratieren die Ordnung von zwei nicht negativen Zahlen bewahrt. Die Anwendung der Ungleichung Markov auf $Y$ mit Schwelle $\varepsilon^2$ ergibt $P(Y\ge\varepsilon^2)\le\dfrac{\sigma^2}{\varepsilon^2}$.
:::
::::

:::esempio{titolo="Wahrscheinlichkeitsgarantie für ein Stichprobenmittel"}
Betrachten Sie $16$ i.i.d. Messungen mit Standardabweichung $8\,\mathrm{g}$. Die Varianz ihres Mittelwertes ist $\dfrac{64}{16}=4\,\mathrm{g}^2$. Daher ist der Schwellenwert in Gramm von $P(|\bar X_{16}-\mu|\ge5)\le\dfrac4{25}=0{,}16$. Die zusätzliche Ereignis nehmen Sie $P(|\bar X_{16}-\mu|<5)\ge1-0{,}16=0{,}84$. Ist der Schwellenwert so gering, dass das Verhältnis $1$ übersteigt, so ist die einzige obere Grenze, die diese Berechnung ergibt, die allgemeine Grenze $1$: mit dem Schwellenwert $1\,\mathrm{g}$ beträgt das Verhältnis $\dfrac41=4$, und eine Wahrscheinlichkeit liegt in jedem Fall höchstens $1$.
:::

:::esempio{titolo="Wann die Tschebyscheff-Schranke erreicht wird"}
Eine zentrierte Variable $X$ ist $-5$, $0$ und $5$ mit Wahrscheinlichkeit $0{,}08$, $0{,}84$ und $0{,}08$. Für Symmetrie $E[X]=0$ und die Varianz $E[X^2]=25\cdot0{,}16=4$. Bei der Schwelle von $5$ ist das Ereignis $|X|\ge5$ wahrscheinlich $0{,}16$, das dem Grenzwert von $\dfrac4{25}$ entspricht.

Wenn man nur den Verteilungsrand $X\ge5$ betrachtet, ist die Wahrscheinlichkeit $0{,}08$ wert. Die Grenze von Chebyschew gilt auch für einen einzigen Verteilungsrand, weil $\{X\ge5\}\subseteq\{|X|\ge5\}$ und damit $P(X\ge5)\le P(|X|\ge5)\le0{,}16$. Die mittlere und die Varianz allein bestimmen nicht die Wahrscheinlichkeit eines einzelnen Verteilungsendes. Die Variable von $-\dfrac53$, $0$ und $5$ mit Wahrscheinlichkeit $0{,}36$, $0{,}52$ und $0{,}12$ hat immer noch $0$ und $4$, aber $P(X\ge5)=0{,}12$.

::grafico{xmin=-7 xmax=7 ymin=-0.06 ymax=1 nomi="x,p" linee="-5,0 -5,0.08;0,0 0,0.84;5,0 5,0.08" punti="-5,0.08;0,0.84;5,0.08" etichette="-5,0.15,0,08;0.9,0.84,0,84;5,0.15,0,08" titolo="Die beiden Randbereiche $|X|\ge5$ haben zusammen die Wahrscheinlichkeit $0{,}16$, genau die Tschebyscheff-Schranke $\dfrac{4}{25}$."}
:::

## Schwaches Gesetz der großen Zahlen

::::teorema{#legge-grandi-numeri titolo="Konvergenz des Mittelwerts in Wahrscheinlichkeit"}
Individuelle Messungen haben Varianz $4$. Der Durchschnitt von $100$ Messungen hat $\dfrac{4}{100}=0{,}04$ Varianz, und die Ungleichung Chebyschew mit der Toleranz $0{,}5$ gibt $P(|\bar X_{100}-\mu|\ge0{,}5)\le\dfrac{0{,}04}{0{,}25}=0{,}16$. Mit $1000$ Messungen fällt die Grenze auf $\dfrac{0{,}004}{0{,}25}=0{,}016$. Mit steigender Messzahl neigt die Bindung zu Null für jede feste Toleranz.

Sowohl $X_1,X_2,\ldots$ eine Folge i.i. mit einem Durchschnitt von $\mu$ und einer endgültigen Varianz $\sigma^2$. Dann wird $\bar X_n$ in der Wahrscheinlichkeit auf $\mu$, d.h. für jede bestimmte Toleranz $\varepsilon>0$
$$
\lim_{n\to\infty}P(|\bar X_n-\mu|>\varepsilon)=0.
$$
Mit steigender Stichprobengröße wird die Wahrscheinlichkeit, dass der Stichprobenmittelwert außerhalb des Intervalls von $\mu-\varepsilon$ auf $\mu+\varepsilon$ fällt, so gering wie gewünscht. Dieses Ergebnis wird als das **schwache Gesetz großer Zahlen** bezeichnet; das Wort "schwach" unterscheidet es von einer stärkeren Aussage über den gleichen Mittelwert, der in diesem Kurs nicht abgedeckt wird.

:::dimostrazione
Wenden Sie die Ungleichung Chebyschews auf jeden Stichprobenmittelwert an. Seine Verteilung hat Zentrum $\mu$ und Varianz $\dfrac{\sigma^2}{n}$. Da die Ereignis $|\bar X_n-\mu|>\varepsilon$ in der Ereignis $|\bar X_n-\mu|\ge\varepsilon$ enthalten ist,
$$
0\le P(|\bar X_n-\mu|>\varepsilon)
\le\frac{\sigma^2}{n\varepsilon^2}.
$$
Mit $\varepsilon$ Fix steigt der Nenner mit $n$ und die obere Bindung neigt zu Null. Das Squeeze Theorem für Grenzen gibt das Ergebnis.
:::
::::

:::esempio{titolo="Relative Häufigkeiten eines Ergebnisses"}
$X_i$ gleich $1$, wenn die Studie $i$ ein bestimmtes Ergebnis und $0$ sonst erzeugt. Für unabhängige Versuche mit Erfolgswahrscheinlichkeit $p$ sind die Indikatoren i.d. mit Erwartungswert $p$ und Varianz $p(1-p)$, wie jede Bernoulli-Variable (Kapitel 5). Ihr Mittelwert ist die relative Häufigkeit von Erfolgen und konvergiert wahrscheinlich auf $p$. Wenn $p=0{,}4$ und $n=400$, die Wahrscheinlichkeit einer Abweichung von mindestens $0{,}1$ ist $\dfrac{0{,}4\cdot0{,}6}{400\cdot0{,}1^2}=\dfrac{0{,}24}{4}=0{,}06$. Die Bindung verwendet nur die Parameter des Bernoulli-Modells. Das Ergebnis rechtfertigt das Lesen der Wahrscheinlichkeit eines Ergebnisses als seine relative Häufigkeit über eine große Anzahl von wiederholten Versuchen.

::grafico{curve="t,24/t,24,990" xmin=0 xmax=1000 ymin=-0.06 ymax=1.12 nomi="n,L" legenda="L=\dfrac{24}{n}" punti="400,0.06" segmenti="400,0,400,0.06" etichette="400,0.17,n = 400" titolo="Tschebyscheff-Schranke $\dfrac{0{,}4\cdot0{,}6}{n\cdot0{,}1^2}=\dfrac{24}{n}$ für eine Abweichung von mindestens $0{,}1$. Für $n=400$ beträgt sie $0{,}06$."}
:::

:::attenzione
Im schwachen Gesetz wird die Toleranz vor $n$ festgelegt, neigt zur Unendlichkeit. Wenn die Toleranz zusammen mit $n$ sinkt, neigt die Wahrscheinlichkeit nicht zu Null. Wenn die Beobachtungen beispielsweise die Verteilung $N(0,1)$ haben, dann hat $\bar X_n$ die Verteilung $N\!\left(0,\dfrac1n\right)$ und die Standardabweichung $\dfrac{1}{\sqrt n}$. $\varepsilon_n=\dfrac{1}{\sqrt n}$ selbst als Toleranz zu nehmen gibt $P(|\bar X_n|>\varepsilon_n)=P(|Z|>1)$ mit $Z=\sqrt n\,\bar X_n\sim N(0,1)$. Die Wahrscheinlichkeit ist $2\bigl(1-\Phi(1)\bigr)\approx0{,}3173$ pro $n$.
:::

## Zentraler Grenzwertsatz

:::teorema{#tcl titolo="Normalverteilung als Grenzverteilung des standardisierten Mittelwerts"}
Das Ergebnis eines Messediebstahls hat eine gleichmäßige Verteilung auf die Werte von $1$ bis $6$, weit entfernt von der Glockenform der Normalverteilung. Der Durchschnitt zweier Muttern ist bereits $3{,}5$ mit Wahrscheinlichkeit $\dfrac{6}{36}$ und $1$ mit Wahrscheinlichkeit $\dfrac1{36}$ wert, so dass die mittleren Werte am wahrscheinlichsten sind. Mit steigender Würfelzahl nähert sich die Verteilung des Mittelwertes, zentriert und geteilt durch den Standardfehler, der Standardnormalverteilung. Im folgenden Satz heißt es, dass dasselbe bei jeder Verteilung mit endlicher und positiver Varianz geschieht.

$X_1,X_2,\ldots$ i.I.d., im Durchschnitt $\mu$ und $0<\sigma^2<\infty$. Die Standarddurchschnitte $Z_n=\dfrac{\bar X_n-\mu}{\dfrac{\sigma}{\sqrt n}}$ werden für jeden $z\in\mathbb R$
$$
\lim_{n\to\infty}P(Z_n\le z)=\Phi(z).
$$
Diese Konvergenz betrifft die kumulativen Verteilungsfunktionen der Variablen $Z_n$. Wenn die kumulativen Verteilungsfunktionen einer Sequenz von Variablen auf diese Weise zu der einer Variable $Z$ zusammenlaufen, wird die Sequenz mit **konverge in der Verteilung** zu $Z$ bezeichnet; das Theorem besagt daher, dass $Z_n$ in der Verteilung zu einer normalen Standardvariable konverge.

Für große $n$, dann $P(Z_n\le z)\approx\Phi(z)$, unabhängig von der Verteilung der einzelnen Beobachtungen, vorausgesetzt, sie haben endliche und positive Varianz. $\bar X_n$ hat wieder die Verteilung $N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$. Die beiden Limit Theoreme sagen verschiedene Dinge. Das schwache Gesetz sagt, $\bar X_n$ konzentriert sich auf $\mu$. Das mittlere Konzept der Grenze sagt, wie die in Standardfehlern gemessenen Abweichungen von $\bar X_n-\mu$ verteilt werden: z. B. ist der Durchschnitt von $\mu$ mehr als zwei Standardfehlern mit einer Wahrscheinlichkeit von $2\bigl(1-\Phi(2)\bigr)\approx0{,}0455$, für jede große $n$. Die Konfidenzintervalle und Tests für nicht normalverteilte Grundgesamtheiten der Kapitel 10 und 11 basieren darauf.
:::

:::osservazione{titolo="Berechnung mit der Normalapproximation"}
Bei $n$ ist die Verteilung von $\bar X_n$ ungefähr $N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$. Das Theorem sagt nicht, aus welchem $n$ die Annäherung gut ist: die Warnung nach dem nächsten Beispiel zeigt einen Fall, in dem $n=30$ nicht genug ist, und für binomiale Zählungen gibt der Abschnitt auf Proportionen eine Faustregel.

Für die Summe $T_n=\sum_{i=1}^nX_i=n\bar X_n$ wird das Zentrum $n\mu$ und die Standardabweichung $\sigma\sqrt n$. Die Wahrscheinlichkeiten für Mittelwert und Summe stimmen überein, wenn ihre Schwellenwerte mit demselben Faktor $n$ umgerechnet werden. Mit $n=64$, $\mu=5$ und $\sigma=2$ zum Beispiel entspricht das Ereignis $T_{64}>352$ $\bar X_{64}>\dfrac{352}{64}=5{,}5$, und die beiden standardisierten Schwellenwerte sind gleich: $\dfrac{352-320}{16}=2$ und $\dfrac{5{,}5-5}{0{,}25}=2$. Für ein Intervall standardisieren Sie beide Endpunkte und subtrahieren Sie die Verteilungsfunktion am unteren Endpunkt von ihrem Wert am oberen Endpunkt.
:::

:::esempio{titolo="Ein Schwellenwert für den Gesamtverbrauch"}
Der tägliche Energieverbrauch von jeweils $64$ unabhängigen Geräten hat die gleiche Verteilung, mit mittlerem $5\,\mathrm{kWh}$ und Standardabweichung $2\,\mathrm{kWh}$. Der Gesamtverbrauch $T_{64}$ hat einen Mittelwert von $64\cdot5=320\,\mathrm{kWh}$ und eine Standardabweichung von $2\sqrt{64}=16\,\mathrm{kWh}$. Der Schwellenwert von $352\,\mathrm{kWh}$ liegt zwei Standardfehler über dem Mittelwert, weil $\dfrac{352-320}{16}=2$. Mit dem zentralen Theorem der Grenze erhalten Sie $P(T_{64}>352)\approx1-\Phi(2)\approx0{,}0228$.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;2;3.9" segmenti="2,0,2,0.05399" xmin=-3.9 xmax=4 ymin=-0.035 ymax=0.46 nomi="z,f" legenda="N(0,1)" etichette="2.1,0.11,352 kWh;0.1,0.42,320 kWh" titolo="Die Schwelle $352\,\mathrm{kWh}$ entspricht $z=2$. Die farbige Fläche nähert $P(T_{64}>352)\approx0{,}0228$ an."}
:::

:::attenzione
Das Theorem ist asymptotisch, das heißt, es beschreibt, was geschieht, als $n$ neigt zur Unendlichkeit, und es sagt nicht, von welcher Stichprobenumfang die Annäherung gut ist. Zum Beispiel ist bei $30$ Bernoulli-Tests mit $p=0{,}01$, die Anzahl der Erfolge mit $0{,}99^{30}\approx0{,}7397$ wahrscheinlich null. Die Verteilung stellt eine erhebliche Masse an einem einzigen Punkt. Die Norm mit dem gleichen Durchschnitt $0{,}3$ und der gleichen Standardabweichung $\sqrt{0{,}297}\approx0{,}545$ weist auf Werte unter $0{,}5$ zu, das heißt, die Werte liegen näher bei $0$ als $1$, die Wahrscheinlichkeit $\Phi\!\left(\dfrac{0{,}5-0{,}3}{0{,}545}\right)\approx0{,}643$, weit entfernt vom exakten Wert $0{,}7397$. Für die Wahrscheinlichkeit der Endfälligkeit bei einer festen Stichprobengröße wird, wenn die Binomialverteilung verfügbar ist, der genaue Wert berechnet.
:::

:::esempio{titolo="Vergleich mit einer exakten asymmetrischen Verteilung"}
Betrachten Sie $36$ unabhängige, exponentiell verteilte Zeiten mit mittlerer und Standardabweichung, die beide gleich einer Minute sind, d.h. mit einer Rate von $1$ pro Minute (Kapitel 6). Die $T_{36}$ hat einen Mittelwert von $36\,\mathrm{min}$ und eine Standardabweichung von $\sqrt{36}=6\,\mathrm{min}$. Die Schwelle $45$ ist $9$ Minuten vom Durchschnitt entfernt, das heißt $\dfrac96=1{,}5$ Standardabweichungen, also gibt das zentrale Theorem der Grenze $P(T_{36}>45)\approx1-\Phi(1{,}5)\approx0{,}0668$.

In diesem Fall ist auch die genaue Verteilung der Gesamtsumme bekannt. Die Summe von $n$ unabhängigen exponentiellen Variablen mit Rate $\lambda$ ($\lambda$ wird Lambda gelesen) hat eine Gammaverteilung mit Form $n$ und Rate $\lambda$, die in Kapitel 6 definiert ist. Für $n=2$ kann dies mit der Konvolutionsformel des Kapitels 7 überprüft werden: Wenn $Y_1$ und $Y_2$ unabhängige exponentielle Variablen mit einer Rate $\lambda$ sind, ist die Dichte der Summe $Y_1+Y_2$ bei einem Punkt $s>0$
$$
f_{Y_1+Y_2}(s)=\int_0^s\lambda e^{-\lambda x}\,\lambda e^{-\lambda(s-x)}\,dx=\lambda^2se^{-\lambda s},
$$
die Gammadichte mit Form $2$; man fügt dann einen Begriff nach dem anderen hinzu. Hier hat die Summe daher eine exakte Gammaverteilung mit Form $36$ und Geschwindigkeit $1$ pro Minute. Der Gammaschwanz ist etwa $0{,}0742$ wert. Die Wahrscheinlichkeit, die sich ungefähr und genau unterscheidet, ist um etwa $0{,}0074$ unterschiedlich, da die Summe der Exponentials bei einer endgültigen Zahl asymmetrisch bleibt, wobei die rechte Verteilungsrandlänge länger ist als die linke. Wenn das Gammamodell bekannt ist, misst der genaue Wert den Näherungsfehler: Hier unterschätzt die Normalverteilung den Verteilungsrand um etwa $10\,\%$.

::grafico{f="exp(35*log(x+1e-12)-x-92.1361756);exp(-((x-36)/6)^2/2)/(6*sqrt(2*PI))" area="exp(35*log(x)-x-92.1361756);0;45;60" segmenti="45,0,45,0.02018" xmin=0 xmax=60 ymin=-0.005 ymax=0.078 nomi="t,f" legenda="\text{gammaverteilt mit Formparameter }36;N(36,36)" titolo="Exakte Dichte der Summe und approximierende Normaldichte. Die farbige Fläche zeigt die exakte Randwahrscheinlichkeit $P(T_{36}>45)\approx0{,}0742$."}
:::

## Anteilswerte und Stetigkeitskorrektur

:::teorema{#proporzioni titolo="Verteilung des Stichprobenanteils"}
Es werden $400$ Stücke kontrolliert, die je $0{,}2$ Stücke, unabhängig von den anderen, defekt sein werden. Wenn $K$ die Anzahl der gefundenen defekten Stücke ist, ist der Anteil der defekten in der Stichprobe $\dfrac{K}{400}$: mit $K=86$ beträgt $0{,}215$. Das folgende Theorem sagt, dass diese Quote $0{,}2$ und Standardfehler $\sqrt{\dfrac{0{,}2\cdot0{,}8}{400}}=0{,}02$ hat.

Es seien $X_1,\ldots,X_n$ Erfolgsanzeigen i.i.d. mit Wahrscheinlichkeit $p$, d.h. die Variablen Bernoulli (Kapitel 5). Die Zahl $K=\sum_{i=1}^nX_i$ hat die Binomialverteilung $\operatorname{Bin}(n,p)$, und der **Stichprobenanteil** $\hat p=\dfrac{K}{n}$ ($\hat p$ wird p-Hut gelesen) erfüllt
$$
E[\hat p]=p,\qquad
\operatorname{Var}(\hat p)=\frac{p(1-p)}{n}.
$$
Diese Formeln folgen aus denen für den Stichprobenmittelwert, da $\hat p$ der Mittelwert der Indikatoren ist und ein Indikator $p$ und Varianz $p(1-p)$ bedeutet. Wenn $0<p<1$, die Varianz $p(1-p)$ positiv ist und der zentrale Grenzwertsatz gilt. Eine praktische Regel für die normale Annäherung der Binome erfordert, daß $np$ sei $n(1-p)$ mindestens $10$: in Beispiel $np=80$ und $n(1-p)=320$. Der Stichprobenanteil ist die Statistik, mit der Kapitel 9 einen Populationsanteil schätzt, wie z. B. den Anteil der defekten Teile in der gesamten Produktion.
:::

:::definizione{#correzione-continuita titolo="Stetigkeitskorrektur"}
Sowohl $K\sim\operatorname{Bin}(100,0{,}5)$, mit Durchschnitt $50$ und Varianz $100\cdot0{,}5\cdot0{,}5=25$. Die Wahrscheinlichkeit $P(K=50)$ ist positiv, während eine Normalverteilung Wahrscheinlichkeit Null jedem einzelnen Punkt zuweist. Im Histogramm der Binomialverteilung hat jeder Stab die Breite $1$, ist zentriert auf die Zählung $k$ und hat die Höhe $P(K=k)$, also ist sein Bereich gleich der Masse bei $k$. Die Masse in $50$ ist daher die Fläche des Rechtecks zwischen $49{,}5$ und $50{,}5$, und die normale Masse wird in diesem Bereich integriert. Ebenso decken die drei Rechtecke der Zählungen $49$, $50$ und $51$ den Bereich von $48{,}5$ bis $51{,}5$ ab, in dem die normale Dichte des Mittels $50$ und $25$ ineinander integriert wird.

Die Zahl $K$ einer Binomialverteilung nimmt ganze Werte ein. In seiner Nähe durch normale $Y$ mittlere $np$ und Varianz $np(1-p)$, die Masse in $k$ wird von der Fläche über dem Bereich nah $(k-0{,}5,k+0{,}5)$. Diese Wahl wird als **Kontinuitätskorrektur** bezeichnet.

- Für das Ereignis $a\le K\le b$ werden die Schwellenwerte mit $a,b$ Ganzen zu $a-0{,}5$ und $b+0{,}5$.
- Für $K\ge k$ ist der rechte Verteilungsrand von $k-0{,}5$ zu verwenden.
- Für $K\le k$ ist der linke Verteilungsrand von $k+0{,}5$ zu verwenden.

Ein Ereignis mit einer strengen Ungleichung wird zuerst als eine Menge von Ganzzahl geschrieben. Zum Beispiel entspricht $K>72$ $K\ge73$, also ist der korrekte Verteilungsrand Teil $72{,}5$; ähnlich $K<65$ $K\le64$ und der linke Verteilungsrand $64{,}5$.

::grafico{f="exp(-((x-50)/5)^2/2)/(5*sqrt(2*PI))" area="exp(-((x-50)/5)^2/2)/(5*sqrt(2*PI));0;48.5;51.5" linee="41.5,0 41.5,0.02229 42.5,0.02229 42.5,0;42.5,0 42.5,0.03007 43.5,0.03007 43.5,0;43.5,0 43.5,0.03895 44.5,0.03895 44.5,0;44.5,0 44.5,0.04847 45.5,0.04847 45.5,0;45.5,0 45.5,0.05796 46.5,0.05796 46.5,0;46.5,0 46.5,0.06659 47.5,0.06659 47.5,0;47.5,0 47.5,0.07353 48.5,0.07353 48.5,0;48.5,0 48.5,0.07803 49.5,0.07803 49.5,0;49.5,0 49.5,0.07959 50.5,0.07959 50.5,0;50.5,0 50.5,0.07803 51.5,0.07803 51.5,0;51.5,0 51.5,0.07353 52.5,0.07353 52.5,0;52.5,0 52.5,0.06659 53.5,0.06659 53.5,0;53.5,0 53.5,0.05796 54.5,0.05796 54.5,0;54.5,0 54.5,0.04847 55.5,0.04847 55.5,0;55.5,0 55.5,0.03895 56.5,0.03895 56.5,0;56.5,0 56.5,0.03007 57.5,0.03007 57.5,0;57.5,0 57.5,0.02229 58.5,0.02229 58.5,0" xmin=37.2 xmax=61 ymin=-0.006 ymax=0.095 nomi="k,p" legenda="N(50,25)" titolo="Histogramm von $\operatorname{Bin}(100,0{,}5)$ und Normaldichte. Die farbige Fläche von $48{,}5$ bis $51{,}5$ nähert die Gesamtwahrscheinlichkeit der Anzahlen $49$, $50$ und $51$ an."}
:::

:::esempio{titolo="Fläche unter der Normalverteilung für drei ganzzahlige Anzahlen"}
Sowohl $K\sim\operatorname{Bin}(100,0{,}5)$. Das Ereignis $49\le K\le51$ umfasst drei Ganzen, so dass die normale $Y\sim N(50,25)$ von $48{,}5$ bis $51{,}5$ integriert wird. Die Standardschwellen sind $\dfrac{48{,}5-50}{5}=-0{,}3$ und $\dfrac{51{,}5-50}{5}=0{,}3$. Man erhält
$$
P(49\le K\le51)
\approx \Phi(0{,}3)-\Phi(-0{,}3)
\approx 0{,}2358.
$$
Die genaue Summe der drei Binomialmassen beträgt etwa $0{,}2356$. Das Diagramm stellt den Bereich zwischen $-0{,}3$ und $0{,}3$ auf der standardisierten Skala dar, der den Schwellenwerten $48{,}5$ und $51{,}5$ auf der Zählskala entspricht.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;-0.3;0.3" segmenti="-0.3,0,-0.3,0.38139;0.3,0,0.3,0.38139" xmin=-3.5 xmax=3.5 ymin=-0.04 ymax=0.46 nomi="z,f" legenda="N(0,1)" titolo="Fläche zwischen −0,3 und 0,3 zur Approximation der Wahrscheinlichkeiten für die Anzahlen 49, 50 und 51"}

:::

:::esempio{titolo="Vom Prozentsatz zur Randwahrscheinlichkeit der Anzahl"}
In $n=120$ unabhängigen Tests mit Erfolgswahrscheinlichkeit $p=0{,}55$, ist die Wahrscheinlichkeit, dass der Erfolgsanteil $60\,\%$ übersteigt, annähernd zu schätzen. Die Faustregel ist erfüllt, denn $np=66$ und $n(1-p)=54$ sind mindestens $10$. Das Ereignis $\hat p>0{,}60$ entspricht $K>0{,}60\cdot120$, d.h. $K>72$. Da $K$ vollständig ist, ist die erste zugelassene Zählung $73$, dann wird die normale Näherung von $72{,}5$ nach rechts integriert. Auf der Proportionsskala beträgt diese Schwellenanpassung die Hälfte eines Schritts der Größe $\dfrac1{120}$.

Die normale hat $66$ und Standardabweichung $\sqrt{120\cdot0{,}55\cdot0{,}45}=\sqrt{29{,}7}\approx5{,}45$. Man erhält
$$
P(K>72)\approx1-\Phi\!\left(\frac{72{,}5-66}{5{,}45}\right)\approx1-\Phi(1{,}19)\approx0{,}117.
$$
:::

## Zufallsstichproben aus endlichen Grundgesamtheiten

::::teorema{#popolazione-finita titolo="Korrektur für endliche Grundgesamtheiten"}
Eine Population enthält die Werte $2$, $4$ und $6$, im Durchschnitt $4$ und $\dfrac{4+0+4}{3}=\dfrac83$. Das Zeichnen zweier Einheiten mit Zurücklegen, d. h. die gezogene Einheit vor dem nächsten Ziehen zurückzusetzen, hat die Varianz des Stichprobenmittels $\dfrac{8}{3\cdot2}=\dfrac43$ durch den Theorem auf dem Stichprobenmittel. Das Beispiel "Exakte Verteilung für eine Population von drei Einheiten" zeichnet zwei unterschiedliche Einheiten, später findet stattdessen die Varianz $\dfrac23$, das heißt halb so viel. Der folgende Satz berechnet diese Reduktion im Allgemeinen.

$y_1,\ldots,y_N$ seien die Werte einer endlichen Grundgesamtheit mit $N\ge2$. Sein Mittelwert beträgt $\mu_N=\dfrac1N\sum_{i=1}^Ny_i$ und seine Populationsvarianz $\sigma_N^2=\dfrac1N\sum_{i=1}^N(y_i-\mu_N)^2$. In einer einfachen Zufallsstichprobe ohne Zurücklegen, die in Kapitel 1 definiert ist, sind alle Teilmengen von $n$ Einheiten mit $1\le n\le N$ gleich wahrscheinlich. Für den Stichprobenmittelwert
$$
E[\bar X_n]=\mu_N,
\qquad
\operatorname{Var}(\bar X_n)=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
$$
Die Quadratwurzel von $\dfrac{N-n}{N-1}$ ist der Korrekturfaktor, der auf den Standardfehler angewendet wird, der unter unabhängigen Ziehungen aus derselben Population ermittelt wird. Der Faktor ist wichtig, wenn die Stichprobe ein großer Teil der Grundgesamtheit ist. Wenn $n=200$ Studenten von $N=12000$ abgeholt werden, wie in Kapitel 1, ändert Faktor $\dfrac{11800}{11999}\approx0{,}983$ die Varianz um weniger als $2\,\%$.

:::dimostrazione
Betrachten Sie die Ziehungen in Ordnung und berechnen Sie die Kovarianz zwischen zwei verschiedenen Positionen. Jede Position mustert die Populationswerte gleichmäßig, so dass sie Erwartungswert $\mu_N$ und Varianz $\sigma_N^2$ hat. Platz $d_i=y_i-\mu_N$, es ist $\sum_i d_i=0$. Die Summe der Produkte $d_id_j$ über die bestellten Paare mit $i\ne j$ ist das Quadrat der Summe abzüglich der Quadrate der einzelnen Begriffe:
$$
\sum_{i\ne j}d_id_j=\Bigl(\sum_i d_i\Bigr)^2-\sum_i d_i^2=-\sum_i d_i^2=-N\sigma_N^2.
$$
Die $N(N-1)$ bestellten Paare verschiedener Einheiten sind ebenso wahrscheinlich, so dass die Kovarianz das Mittel der Produkte $d_id_j$ ist und $-\dfrac{N\sigma_N^2}{N(N-1)}=-\dfrac{\sigma_N^2}{N-1}$ entspricht.

Die Varianz der Probensumme enthält $n$ Varianzen und $n(n-1)$ Covarianz-Bedingungen für unterschiedliche Positionen. Durch $n^2$ zu teilen, um von der Summe auf den Mittelwert zu gehen gibt
$$
\begin{aligned}
\operatorname{Var}(\bar X_n)
&=\frac{1}{n^2}
\left(n\sigma_N^2-\frac{n(n-1)\sigma_N^2}{N-1}\right)\\[6pt]
&=\frac{\sigma_N^2}{n}\frac{N-n}{N-1}.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Genauigkeit mit und ohne Zurücklegen"}
Ziehen $20$ Einheiten aus einer Grundgesamtheit von $81$ Einheiten mit $\sigma_N^2=80$. Ohne Zurücklegen beträgt die mittlere Abweichung $\dfrac{80}{20}\cdot\dfrac{81-20}{81-1}=4\cdot\dfrac{61}{80}=3{,}05$. Bei unabhängiger Stichprobenziehung mit Zurücklegen ist es $\dfrac{80}{20}=4$. Werden alle $81$ Einheiten ohne Zurücklegenproben genommen, ergibt sich der Faktor $\dfrac{81-81}{80}=0$ und der Standardfehler ist Null, da die Stichprobe die gesamte Population einschließt.
:::

:::osservazione{titolo="Zwei Konventionen für die Varianz der Grundgesamtheit"}
Wenn die Varianz als $S_N^2=\dfrac1{N-1}\sum_{i=1}^N(y_i-\mu_N)^2$ definiert ist, dann $S_N^2=\dfrac{N}{N-1}\sigma_N^2$, weil die Summe der quadrierten Abweichungen die gleiche ist und nur der Divisierer sich ändert. $\sigma_N^2=\dfrac{N-1}{N}S_N^2$ ersetzen, wird die Varianz des Mittelwertes
$$
\frac{N-1}{N}\cdot\frac{S_N^2}{n}\cdot\frac{N-n}{N-1}=\frac{S_N^2}{n}\left(1-\frac nN\right).
$$
Für eine Population von Indikatoren mit einem Anteil von $p$ Werten von $1$ beträgt der Mittelwert $p$ und die Varianz mit Divisor $N$ $p(1-p)$, wie für eine Bernoulli-Variable. Die endliche Populationsformel gilt daher auch für den Stichprobenanteil unter der Stichprobenziehung ohne Zurücklegen.
:::

:::esempio{titolo="Exakte Verteilung bei drei Einheiten"}
Eine Population enthält die Werte $2$, $4$ und $6$. Zwei Einheiten werden ohne Zurücklegen gezogen. Die drei ungeordneten Stichproben $\{2,4\}$, $\{2,6\}$ und $\{4,6\}$ sind mit $3$, $4$ und $5$ ebenfalls wahrscheinlich. Das Mittel dieser drei Möglichkeiten ist $4$ und ihre Varianz ist $\dfrac{1+0+1}{3}=\dfrac23$. Die ursprüngliche Populationsvarianz ist $\dfrac{4+0+4}{3}=\dfrac83$. Die Formel mit der endlichen Populationskorrektur ergibt
$$
\frac{\sigma_N^2}{n}\frac{N-n}{N-1}
=\frac{8}{3\cdot2}\cdot\frac12
=\frac23,
$$
in Übereinstimmung mit der direkten Zählung. Für $n=1$ entspricht der Korrekturfaktor $\dfrac{N-1}{N-1}=1$, da ein Einzelstrich die gleiche Verteilung mit oder ohne Zurücklegen hat.
:::

:::esempio{titolo="Anteile in einem endlichen Los"}
Ein Los enthält $20$ Stücke, von denen vier defekt sind. Drei Elemente werden durch einfache Zufallsstichproben ohne Zurücklegen ausgewählt. Zählt $K$ defekte Gegenstände, so ist die Wahrscheinlichkeit, mindestens einen zu finden, ein minus dem Verhältnis der Zahl der Dreifachen, die nur gute Gegenstände enthalten, zur Gesamtzahl der möglichen Dreifachen. Mit den binomialen Koeffizienten des Kapitels 3 ergibt sich
$$
P(K\ge1)=1-\frac{\binom{16}{3}}{\binom{20}{3}}=1-\frac{560}{1140}\approx0{,}5088.
$$
Die genaue Anzahl folgt einer hypergeometrischen Verteilung (Kapitel 5). Bei der Streuung des Anteils $\hat p=\dfrac K3$ wird die Grundgesamtheitszahl der Indikatoren von $0{,}2\cdot0{,}8=0{,}16$ und $\operatorname{Var}(\hat p)=\dfrac{0{,}16}{3}\cdot\dfrac{17}{19}\approx0{,}0477$ geteilt. Bei Reintegration würde die Varianz $\dfrac{0{,}16}{3}\approx0{,}0533$ betragen.
:::

## Wahl des Modells und des passenden Ergebnisses

:::esempio{titolo="Derselbe Schwellenwert bei unterschiedlicher Informationslage"}
Betrachten Sie $25$ unabhängige Messungen mit mittlere $50$ und Standardabweichung $10$. Das Sample Mean hat Mitte $50$ und Standardfehler $\dfrac{10}{5}=2$. Wir wollen die Wahrscheinlichkeit, dass sich das Sample-Mittel um mindestens $4$ von seinem Zentrum unterscheidet.

- Von Moment zu Moment, Chebyshev bietet die obere Grenze $\dfrac{2^2}{4^2}=0{,}25$. Der gebundene Wert hält für jede Verteilung mit mittlerem $50$ und Standardabweichung $10$.
- Wenn man weiß, dass die einzelnen Maßnahmen normal sind, ist der Durchschnitt $N(50,4)$ und die gleiche Wahrscheinlichkeit ist genau $2\bigl(1-\Phi(2)\bigr)\approx0{,}0455$ wert.

Ist die Verteilung der einzelnen Messungen unbekannt, so ist der Wert $0{,}0455$ eine Annäherung, die durch das zentrale Konzept der Grenze gegeben wird. Mit $n=25$ hängt seine Qualität von der Verteilung der einzelnen Messungen ab, wie die Warnung vor Bernoulli-Tests und der Vergleich mit der Gamma-Verteilung zeigen.
:::

:::osservazione{titolo="Feste und standardisierte Schwellenwerte"}
Für eine feste Toleranz, verdoppelt $n$ Hälften Chebyschew an die Wahrscheinlichkeit einer Abweichung des Mittelwertes gebunden. Mit $\sigma=10$ und $4$ gilt die Grenze für $\dfrac{100}{25\cdot16}=0{,}25$ für $n=25$ und $\dfrac{100}{50\cdot16}=0{,}125$ für $n=50$. Die entsprechende Schwelle in der standardisierten Skala wächst, weil der Standardfehler sinkt: Die Toleranz $4$ ist $2$ Standardfehler für $n=25$ und etwa $2{,}83$ Standardfehler für $n=50$, wobei der Standardfehler $\dfrac{10}{\sqrt{50}}\approx1{,}41$ ist.

Wird stattdessen die Anzahl der Standardfehler fixiert, z.B. bei $2$, wird die Toleranz in den ursprünglichen Einheiten $\dfrac{2\sigma}{\sqrt n}$, d.h. $4$ für $n=25$ und $2$ für $n=100$. Die Wahrscheinlichkeit, sie zu überschreiten, liegt dann bei $2\bigl(1-\Phi(2)\bigr)\approx0{,}0455$ für das zentrale Theorem der Grenze, und nicht bei Null. Ob die Toleranz in den ursprünglichen Einheiten oder in Standardfehlern ausgedrückt wird, bestimmt daher, welche Wahrscheinlichkeit berechnet wird.
:::

:::esempio{titolo="Summe, Mittelwert und Anzahl der Erfolge"}
Bei $80$ Bauteilen wird eine Wahrscheinlichkeit berechnet, die entweder ihr Gesamtgewicht oder die Anzahl der Bauteile betrifft, die eine Gewichtsgrenze überschreiten. Die beiden Fragen erfordern unterschiedliche Modelle.

- Wenn die beobachtete Menge Gewicht ist und die Messungen i.d. mit Standardabweichung $\sigma$ sind, hat die Summe Standardfehler $\sigma\sqrt{80}$.
- Wird für jede Komponente ein Indikator aufgezeichnet, der $1$ entspricht, wenn die Komponente die Grenze überschreitet, so hat die Zahl eine Binomialverteilung, sofern die Indikatoren mit einer gemeinsamen Wahrscheinlichkeit unabhängig sind.
- Ist die Charge endlich und die Einheiten ohne Zurücklegen ausgewählt, gilt stattdessen das endliche Populationsmodell.

Die anwendbare Formel wird daher aus zwei Informationen ermittelt: Welche Menge wird an jeder Einheit gemessen und wie die Einheiten ausgewählt wurden.
:::
