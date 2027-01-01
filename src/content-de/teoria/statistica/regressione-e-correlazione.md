---
titolo: "Lineare Regression und Korrelation"
sommario: "Aus Wertepaaren bestimmen wir die Regressionsgerade mit der Methode der kleinsten Quadrate. Wir untersuchen Residuen und Korrelation und berechnen Konfidenzintervalle für die Steigung und den mittleren Wert der Zielgröße sowie Prognoseintervalle für neue Beobachtungen."
---

In einer Werkstatt werden für fünf Werkstücke die Materialdicke in Millimetern und die Schneidzeit in Sekunden erfasst. Aus diesen Daten wollen wir ermitteln, um wie viele Sekunden die Schneidzeit je zusätzlichem Millimeter Materialdicke im Mittel zunimmt und welche Zeit bei einer bestimmten Dicke zu erwarten ist. Dazu berechnen wir die Gerade, die den Punkten (Dicke, Zeit) am nächsten kommt. Für die fünf Werkstücke im durchgehenden Beispiel lautet ihre Gleichung $\hat y=1{,}3+0{,}9x$. Jeder zusätzliche Millimeter verlängert die Schneidzeit also im Mittel um $0{,}9$ Sekunden. Anschließend berechnen wir zwei Kennzahlen, die angeben, wie eng die Punkte an der Geraden liegen, das Bestimmtheitsmaß $R^2=0{,}81$ und den Korrelationskoeffizienten $r=0{,}9$.

Die fünf Stücke sind eine Probe: fünf weitere Stücke würden eine andere Steigung als $0{,}9$ geben. Der zweite Teil des Kapitels beantwortet daher die Fragen der statistischen Schlussfolgerung. Wir bauen ein Intervall für die Steigung der Population, verwenden einen Test, um zu überprüfen, ob die Daten ausreichen, um zu schließen, dass die Zeit wirklich von der Dicke abhängt, und berechnen das Intervall, in dem die Zeit eines neuen Stücks mit einer gegebenen Wahrscheinlichkeit fallen wird.

Das Kapitel verwendet den Mittelwert und die Standardabweichung von Kapitel 2. Die aus den Daten berechnete Steigung entspricht der Steigung $\dfrac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}$ der Regressionsgerade für zwei zufällige Variablen, und die Korrelation $r$ entspricht dem Koeffizienten $\rho$, beides siehe Kapitel 7. Der Schlussfolgerungsteil verwendet die Normalverteilung des Kapitels 6, die Verteilungen des Chi-Quadrat- und Studenten-T des Kapitels 8, die Konfidenzintervalle des Kapitels 10 und die Tests des Kapitels 11. Dies ist das letzte Kapitel des Kurses, und es gilt für eine Zeile die Werkzeuge, die Kapitel 8 bis 11 für einen einzigen Mittelwert gebaut.

## Gepaarte Daten und Streudiagramm

:::definizione{#dati titolo="Gepaarte Daten"}
In einer Werkstatt werden die Materialdicke und die Zeit, die zum Schneiden benötigt wird, für jedes Stück aufgezeichnet. Jedes Stück liefert daher zwei Messungen, und Daten dieser Art werden **gepaarte Daten** genannt. $(x_i,y_i)$ bezeichnen das Paar, das auf Einheit $i$ mit $i=1,\ldots,n$ beobachtet wird; für Stück $i$ ist $x_i$ die Dicke und $y_i$ die Zeit.

Die **Regression** von $y$ auf $x$ sucht in diesem Kapitel eine Funktion von $x$, in diesem Kapitel eine Zeile, die den Mittelwert von $y$ für jeden Wert von $x$ ergibt. In der Werkstatt gibt die Linie die mittlere Schnittzeit für jede Dicke an. Die Variable $x$, von der wir starten, wird als Prädiktor bezeichnet; die Variable $y$, die wir vorhersagen wollen, wird als Antwort bezeichnet. Im Beispiel ist der Prädiktor die Dicke und die Antwort die Zeit.

In einem **scatterplot** wird jedes Paar durch einen Punkt in der Ebene dargestellt, mit $x_i$ auf der horizontalen und $y_i$ auf der vertikalen Achse. Es gibt eine positive Assoziation zwischen $x$ und $y$, wenn die vertikalen Koordinaten neigen, zu erhöhen, wenn wir durch die Punkte von links nach rechts bewegen; es gibt eine negative Assoziation, wenn sie neigen, zu verringern. Die Streuung wird für drei Kontrollen vor jeder Berechnung verwendet.

- Wenn die Punkte um eine Zeile liegen, beschreibt eine Zeile gut, wie die Antwort im Durchschnitt variiert.
- Wenn sie um eine Kurve liegen, beschreibt eine Linie die Beziehung schlecht.
- Wenn die Höhe der Punktwolke bei allen Vorhersagewerten ähnlich ist, ist die Ausbreitung der Reaktion um den Mittelwert ungefähr konstant.
:::

:::esempio{titolo="Auswertung von fünf Beobachtungen"}
Für die Paare $(1,2)$, $(2,3)$, $(3,5)$, $(4,4)$ und $(5,6)$ ist die letzte Antwort höher als die erste, so dass der Verein positiv ist. Zwischen $x=3$ und $x=4$ fällt die Reaktion von $5$ auf $4$, so dass die Erhöhung für die Punkte als Ganzes und nicht für jedes Paar von benachbarten Punkten hält. Eine Gerade beschreibt den mittleren Trend und hinterlässt einen vertikalen Abstand zu jedem Daten.

::grafico{xmin=-0.4 xmax=6 ymin=-0.5 ymax=7.5 punti="1,2;2,3;3,5;4,4;5,6" titolo="Streudiagramm der fünf beobachteten Wertepaare"}
:::

:::attenzione
Die Sortierung der beiden Spalten paart die Messungen getrennt von verschiedenen Einheiten. Zum Beispiel zeigen die Paare $(1,5)$, $(2,3)$ und $(3,1)$ eine abnehmende Beziehung. Die Sortierung der vertikalen Koordinaten ergibt $(1,1)$, $(2,3)$, und $(3,5)$, und der Verein wird immer größer. Die Mittel und Abweichungen der einzelnen Spalten sind unverändert, da jede Spalte die gleichen Zahlen enthält. Nur die Art, wie diese Zahlen paart sind, hat sich geändert.
:::

:::definizione{#somme-centrate titolo="Zentrierte Summen"}
Für die fünf Beobachtungen des Beispiels sind die Mittel $\bar x=\dfrac{1+2+3+4+5}{5}=3$ und $\bar y=\dfrac{2+3+5+4+6}{5}=4$. Die Subtraktion der Mittel gibt die Abweichungen
$$
\begin{aligned}
x_i-\bar x&\colon\ -2,\ -1,\ 0,\ 1,\ 2,\\[6pt]
y_i-\bar y&\colon\ -2,\ -1,\ 1,\ 0,\ 2.
\end{aligned}
$$
Die Summe der Quadratabweichungen der Prädiktorwerte beträgt $4+1+0+1+4=10$, und dasselbe gilt für die Antworten. Die Summe der Produkte der Abweichungen, Paar für Paar, ist $4+1+0+0+4=9$.

Im Allgemeinen lassen $\bar x$ und $\bar y$ die Mittel der horizontalen und vertikalen Koordinaten bezeichnen und die Unterschiede $x_i-\bar x$ und $y_i-\bar y$ zentrierte Abweichungen nennen. Definieren Sie die **zentrierten Summen**
$$
\begin{aligned}
S_{xx}&=\sum_{i=1}^n(x_i-\bar x)^2,\\[6pt]
S_{yy}&=\sum_{i=1}^n(y_i-\bar y)^2,\\[6pt]
S_{xy}&=\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y).
\end{aligned}
$$
Für die fünf Beobachtungen $S_{xx}=S_{yy}=10$ und $S_{xy}=9$.

Die ersten beiden Summen messen die Verteilung jeder Variable um ihren Mittelwert: geteilt durch $n-1$, geben sie die korrigierten Abweichungen von Kapitel 2. Im dritten tragen zwei Abweichungen desselben Zeichens zu einem positiven Term bei, während entgegengesetzte Zeichen einen negativen Term geben. $S_{xy}>0$, wenn beide Messungen über dem Mittelwert oder unter dem Mittelwert liegen, wie es in einer positiven Assoziation der Fall ist. Geteilt durch $n-1$, $S_{xy}$ gibt die Kovarianz der Stichprobe, die in den fünf Daten $\dfrac{9}{4}=2{,}25$ wert ist. Die drei Summen werden zur Berechnung der Steigung der Geraden, des Koeffizienten $R^2$ und der Korrelation $r$ dieses Kapitels verwendet.

::grafico{xmin=-2.7 xmax=2.7 ymin=-2.7 ymax=2.7 nomi="u,v" punti="-2,-2;-1,-1;0,1;1,0;2,2" titolo="Diagramm der zentrierten Abweichungen u und v. Die drei Punkte außerhalb der Achsen haben gleichnamige Abweichungen und liefern die Beiträge 4, 1 und 4."}
:::

:::osservazione
Bei den Summen $\sum_i x_i$, $\sum_i y_i$ und $\sum_i x_i y_i$ kann man $S_{xy}$ ohne die Abweichungen zu schreiben, mit der Formel berechnen
$$
S_{xy}=\sum_{i=1}^n x_i y_i-n\bar x\bar y.
$$
Die Formel folgt durch Erweiterung des Produkts und mit $\sum_i x_i=n\bar x$ und $\sum_i y_i=n\bar y$:
$$
\begin{aligned}
S_{xy}&=\sum_i x_iy_i-\bar y\sum_i x_i-\bar x\sum_i y_i+n\bar x\bar y\\[6pt]
&=\sum_i x_iy_i-n\bar x\bar y-n\bar x\bar y+n\bar x\bar y\\[6pt]
&=\sum_i x_iy_i-n\bar x\bar y.
\end{aligned}
$$
Für die fünf Beobachtungen, $\sum_i x_iy_i=2+6+15+16+30=69$, so $S_{xy}=69-5\cdot3\cdot4=9$. Die Einstellung $y_i=x_i$ ergibt $S_{xx}=\sum_i x_i^2-n\bar x^2$.

Wenn Messungen sehr groß und dicht zusammen sind, ist die Berechnung aus den Abweichungen sicherer. Für die Prädiktorwerte $1\,000\,001$, $1\,000\,002$ und $1\,000\,003$ werden die Zahlen $\sum_i x_i^2=3\,000\,012\,000\,014$ und $n\bar x^2=3\,000\,012\,000\,012$ auf einem zehnstelligen Rechner gleich, was also $S_{xx}=0$ ergibt, während die Abweichungen $-1$, $0$, $1$ $S_{xx}=2$ ergeben.
:::

## Regressionsgerade nach der Methode der kleinsten Quadrate

:::definizione{#criterio-minimi-quadrati titolo="Kriterium der kleinsten Quadrate"}
Betrachten wir die Zeile $y=1+x$ für die fünf Beobachtungen. Bei den Prädiktorwerten $1,2,3,4,5$ gibt die Zeile die Werte $2,3,4,5,6$ an, während die beobachteten Antworten $2,3,5,4,6$ betragen. Die vertikalen Abweichungen, d.h. die beobachtete Antwort minus Wert der Linie, sind $0$, $0$, $1$, $-1$, $0$ und die Summe ihrer Quadrate ist $2$. Eine andere Zeile gibt eine andere Summe, und wir suchen nach der Linie, für die diese Summe so klein wie möglich ist.

Für die Gerade $a+bx$ schreiben Sie $a$ für den Abschnitt und $b$ für den Abhang. Bei der Prädiktorwertzahl $i$ ergibt die Gerade $a+bx_i$, so dass die vertikale Abweichung von der Beobachtung $y_i-a-bx_i$ beträgt. Das Kriterium **am wenigsten quadratisch** wählt $a$ und $b$ zur Minimierung der Summe
$$
Q(a,b)=\sum_{i=1}^n(y_i-a-bx_i)^2.
$$
Die Squaring-Werte geben positive Beiträge aus Abweichungen gegenüber den Zeichen: zwei Abweichungen $-2$ und $2$ tragen $4+4=8$ bei, während ihre Summe ohne Quadrate $0$ betragen würde.

Die Abweichung wird vertikal gemessen, d.h. entlang der Reaktion. Wenn Vorhersager und Reaktion ausgetauscht werden, werden die Abweichungen horizontal und das Minimierungsproblem ändert sich, so dass die gefundene Zeile auch ändert.
:::

::::teorema{#retta titolo="Regressionsgerade mit Achsenabschnitt"}
Betrachten Sie $n\ge 2$ Paare mit $S_{xx}>0$, das heißt, mit mindestens zwei verschiedenen Prädiktorwerten. Das Minimum von $Q(a,b)$ ist einzigartig und tritt bei
$$
b=\frac{S_{xy}}{S_{xx}},
\qquad
a=\bar y-b\bar x.
$$
Schreib $\hat y(x)=a+bx$ (lesen Sie "y hut") für den **fitted Wert** bei jedem Prädiktorwert $x$, d.h. den Wert, den die angepasste Zeile zu diesem Prädiktorwert gibt. Die Linie durchläuft den Punkt von Mittel $(\bar x,\bar y)$, weil $\bar x$ ersetzt wird, gibt $\hat y(\bar x)=\bar y-b\bar x+b\bar x=\bar y$.

:::dimostrazione
Die Idee ist, $Q$ als Summe eines Begriffs zu schreiben, der den Achsenabschnitt und ein quadratisches Polynom in der Steigung allein enthält. Jede Abweichung teilt sich wie
$$
y_i-a-bx_i=\big[(y_i-\bar y)-b(x_i-\bar x)\big]+(\bar y-a-b\bar x).
$$
Der erste Teil ergibt sich aus dem Wert von $i$, weil $\sum_i(y_i-\bar y)=n\bar y-n\bar y=0$ und auf die gleiche Weise $\sum_i(x_i-\bar x)=0$. Der zweite Teil hängt nicht von $i$ ab. Das Quadrat erweitern und über $i$ summieren, der Querbegriff entspricht $2(\bar y-a-b\bar x)$ mal der Summe des ersten Teils, also ist es Null. Bleib hier
$$
\begin{aligned}
Q(a,b)&=\sum_i\big[(y_i-\bar y)-b(x_i-\bar x)\big]^2+n(\bar y-a-b\bar x)^2\\[6pt]
&=S_{yy}-2bS_{xy}+b^2S_{xx}+n(\bar y-a-b\bar x)^2.
\end{aligned}
$$
Der Begriff $n(\bar y-a-b\bar x)^2$ ist nicht negativ und entspricht nur für $a=\bar y-b\bar x$ Null. Der quadratische $S_{xx}b^2-2S_{xy}b+S_{yy}$ hat einen Leitkoeffizienten $S_{xx}>0$, also ist er ein nach oben öffnender Parabel mit einem einzigartigen Minimum am Scheitel $b=\dfrac{S_{xy}}{S_{xx}}$. $Q$ ist daher am kleinsten, wenn der Quadratik an seinem Vertex ist und gleichzeitig der erste Term Null ist, das heißt für das Paar in der Aussage. Für jedes andere Paar ist entweder das Quadratische sein Minimum überschreitet oder der erste Term positiv, so dass das Minimum einzigartig ist.

Der Mindestpunkt erfüllt zwei Gleichungen, die zur Untersuchung von Resten verwendet werden. Bei der Steigung ist $Q$ ein Quadrat im Abschnitt, und bei der Steigung ist $a$ mindestens gleich Null; bei der Steigung ist es gleich, dass die Ableitung bei der Steigung $b$ gehalten wird. Die berechneten Ableitungen, die den anderen Buchstaben festhalten, sind $-2\sum_i(y_i-a-bx_i)$ und $-2\sum_i x_i(y_i-a-bx_i)$. Die beiden Bedingungen werden als **normale Gleichungen** bezeichnet:
$$
\begin{cases}
\sum_i(y_i-a-bx_i)=0,\\
\sum_i x_i(y_i-a-bx_i)=0.
\end{cases}
$$
:::
::::

:::esempio{titolo="Steigung, Achsenabschnitt und Maßeinheiten"}
Für die fünf Beobachtungen mit $\bar x=3$, $\bar y=4$, $S_{xx}=10$ und $S_{xy}=9$ erhalten wir
$$
\begin{aligned}
b&=\frac{9}{10}=0{,}9,\\[6pt]
a&=4-0{,}9\cdot3=1{,}3,\\[6pt]
\hat y(x)&=1{,}3+0{,}9x.
\end{aligned}
$$
Wenn $x$ in Millimetern gemessen und $y$ In Sekunden wird die Steigung in Sekunden je Millimeter gemessen: ein Millimeter mehr Dicke entspricht einer geschätzten Zeit, die höher ist als $0{,}9\,\mathrm{s}$. Der Achsenabschnitt wird in Sekunden gemessen und ist der Wert, der auf $x=0$, d. h. $1{,}3\,\mathrm{s}$, angepasst ist. Die beobachteten Daten weisen jedoch eine Dicke zwischen $1$ und $5\,\mathrm{mm}$ auf, so dass $1{,}3\,\mathrm{s}$ die Schnittzeit eines Stücks von Nulldicke nur dann ist, wenn die Gerade bis $x=0$ gültig bleibt, außerhalb der beobachteten Assusen.
:::

:::osservazione
In der Regression von $x$ auf $y$ wird der Prädiktor $y$, also die Steigung $\dfrac{S_{xy}}{S_{yy}}$, wenn $S_{yy}>0$. Mit $S_{xx}=20$, $S_{yy}=45$ und $S_{xy}=18$ sind die beiden Pisten zum Beispiel
$$
\frac{S_{xy}}{S_{xx}}=\frac{18}{20}=0{,}9,\qquad \frac{S_{xy}}{S_{yy}}=\frac{18}{45}=0{,}4.
$$
Die Rendite von $x$ aus der Gerade von $y$ zu $x$ würde eine Steigung von $\dfrac{1}{0{,}9}\approx1{,}11$ ergeben, die sich von $0{,}4$ unterscheidet. Der Unterschied spiegelt die Abweichungen wider. In der Regression von $y$ auf $x$ messen wir Abweichungen in $y$ auf fest $x$; in der Regression von $x$ auf $y$ messen wir Abweichungen in $x$ auf fest $y$.
:::

## Residuen und Anpassungsgüte

:::definizione{#residui titolo="Angepasste Werte und Residuen"}
Der **geeignete Wert** bei Vorhersagerbeobachtung $i$ ist $\hat y_i=a+bx_i$. Das **residual** ist der Unterschied $e_i=y_i-\hat y_i$ zwischen dem beobachteten Ansprechen und dem eingebauten Wert. Es ist positiv, wenn der beobachtete Punkt über der Linie liegt und negativ, wenn er unten liegt.

Die erste normale Gleichung ist $\sum_i(y_i-a-bx_i)=0$, das heißt $\sum_i e_i=0$; die zweite ist $\sum_i x_i e_i=0$. Die erste gibt $\sum_i\hat y_i=\sum_i y_i-\sum_i e_i=\sum_i y_i$ an, so dass der Mittelwert der eingebauten Werte dem Mittelwert $\bar y$ der beobachteten Antworten entspricht. Die beiden Nullsummen überprüfen auch die Berechnungen: Wenn die berechneten Reste nicht auf Null summieren, enthält die Zeile einen Fehler.
:::

:::esempio{titolo="Vertikaler Abstand von der Geraden"}
Für die Gerade $\hat y(x)=1{,}3+0{,}9x$ bei Assisse $4$ ist der angepasste Wert $1{,}3+3{,}6=4{,}9$. Die beobachtete Zahl beträgt $4$, so dass der Rückstand $4-4{,}9=-0{,}9$ beträgt. Bei $3$ ist der Einbauwert $4$ und die beobachtete Reaktion $5$, also der Rest $1$. Die gestrichelten Segmente in der Abbildung stellen diese beiden vertikalen Unterschiede dar.

Für alle fünf Daten sind die angepassten Werte $2{,}2$, $3{,}1$, $4$, $4{,}9$, $5{,}8$ und die Rückstände $-0{,}2$, $-0{,}1$, $1$, $-0{,}9$, $0{,}2$. Ihre Summe ist $0$ und sogar $\sum_i x_ie_i=-0{,}2-0{,}2+3-3{,}6+1=0$. Die Summe der Restquadrate ist $0{,}04+0{,}01+1+0{,}81+0{,}04=1{,}9$ weniger als $2$ der Linie $y=1+x$.

::grafico{f="1.3+0.9*x" xmin=-0.4 xmax=6 ymin=-0.5 ymax=7.5 punti="1,2;2,3;3,5;4,4;5,6" segmenti="3,4,3,5;4,4,4,4.9" legenda="\hat y=1{,}3+0{,}9x" titolo="Angepasste Gerade und vertikale Abweichungen bei den Abszissen 3 und 4"}
:::

::::teorema{#scomposizione-regressione titolo="Zerlegung der Streuung"}
Für die fünf Beobachtungen, die horizontale Linie $y=\bar y=4$, die jedem Stück die mittlere Zeit gibt, lässt Abweichungen mit der Summe der Quadrate $S_{yy}=10$. Die Ausgleichsgerade hinterlässt Rückstände mit der Summe der Quadrate $1{,}9$. Der Unterschied $10-1{,}9=8{,}1$ ist der Teil der Variabilität, den die Gerade der Änderung der Dicke zuschreibt.

Für eine am wenigsten quadratische Linie mit einem Achsenabschnitt und $S_{xx}>0$, lassen
- $SST=\sum_i(y_i-\bar y)^2=S_{yy}$ die Summe der Quadrate (aus Englisch *total sum of squares*);
- $SSR=\sum_i(\hat y_i-\bar y)^2$ die Summe der Regressionsquadrate (*regresion*);
- $SSE=\sum_i e_i^2$ die Summe der Restquadrate (*error*).

Es gilt
$$
SST=SSR+SSE,\qquad SSR=b^2S_{xx}.
$$
Für die fünf Beobachtungen $SSR=0{,}9^2\cdot10=8{,}1$ und $10=8{,}1+1{,}9$.

:::dimostrazione
Da $a=\bar y-b\bar x$ kann der Wert $\hat y_i=\bar y+b(x_i-\bar x)$ geschrieben werden, also $\hat y_i-\bar y=b(x_i-\bar x)$. Squaring und summing gibt $SSR=b^2S_{xx}$.

Jede Abweichung vom Mittelwert kann als $y_i-\bar y=(\hat y_i-\bar y)+e_i$ geschrieben werden. Die Erweiterung des Quadrats und die Summe über $i$ ergibt $SSR$, $SSE$ und den Querbegriff $2\sum_i(\hat y_i-\bar y)e_i$. Die Ersetzung von $\hat y_i-\bar y=b(x_i-\bar x)$ ist die
$$
2b\left(\sum_i x_i e_i-\bar x\sum_i e_i\right)=0,
$$
weil beide Summen durch die normalen Gleichungen verschwinden. Somit bleiben nur $SSR$ und $SSE$ übrig.
:::
::::

:::definizione{#coefficiente-determinazione titolo="Bestimmtheitsmaß"}
In den fünf Zahlen ist die Gesamtzahl der Quadrate $SST=10$, und die Gerade weist sie der Dicke $SSR=8{,}1$ zu, d.h. einer Quote von $\dfrac{8{,}1}{10}=0{,}81$.

Wenn $SST>0$, der **Bestimmtheitsmaß**
$$
R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST}.
$$
$SSR$ und $SSE$ sind mit einem Achsenabschnitt und einem Mindestmaß an Platz nicht negativ und addieren sich zu $SST$, also liegt $R^2$ in $[0,1]$. Der Wert $R^2=1$ tritt auf, wenn alle Reste Null sind, das heißt, wenn die Punkte auf einer Linie liegen; der Wert $R^2=0$ tritt auf, wenn $b=0$ und die Linie mit den geringsten Quadraten horizontal ist.

Die Bedingung $SST>0$ schließt den Fall aus, in dem alle Antworten gleich sind. Wenn alle Antworten $5$ entsprechen, dann $SST=0$ und das Verhältnis hat einen Null-Nennator, obwohl die horizontale Linie $y=5$ durch jeden Punkt geht.
:::

:::attenzione
Der Wert $0{,}81$ ist eine Summe der Quadrate, und es sagt nicht, wie viele Vorhersagen in der Nähe der Daten fallen. In den fünf Daten sind $-0{,}2$, $-0{,}1$, $1$, $-0{,}9$, $0{,}2$, also die angepassten Werte, die nicht mehr als ein halbes Mal nach der beobachteten Zeit liegen, $3$ von $5$, d. h. $60\%$. Dieser Prozentsatz wird durch Zählen der Reste, die den Schwellenwert erfüllen; $R^2$ nicht vorgesehen.
:::

## Pearson-Korrelation

:::definizione{#pearson titolo="Korrelationskoeffizient nach Pearson"}
Die Summe $S_{xy}$ hängt von den Maßeinheiten ab. In den fünf Daten $S_{xy}=9$ mit der Dicke in Millimetern; mit der Dicke in Zentimetern teilen sich die Abschläge der Assisse durch $10$ und erhalten $S_{xy}=0{,}9$, obwohl die Stücke die gleichen sind. Um eine Zahl zu haben, die nicht von Einheiten abhängt, teilt sich $S_{xy}$ durch $\sqrt{S_{xx}S_{yy}}$, die mit Einheiten auf die gleiche Weise wechselt: in $\dfrac{9}{\sqrt{10\cdot10}}=0{,}9$ Millimeter, in Zentimeter $\dfrac{0{,}9}{\sqrt{0{,}1\cdot10}}=0{,}9$.

Wenn $S_{xx}>0$ und $S_{yy}>0$ der **Probe Pearson Korrelationskoeffizient** ist
$$
r=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}.
$$
Die Zahl $r$ ist eine reine Zahl, ohne Einheiten. Sein Zeichen ist, dass von $S_{xy}$, so dass es mit dem Zeichen von der Steigung von der Linie von $y$ auf $x$ übereinstimmt. Die Regression weist dem Ansprechen und dem Prädiktor unterschiedliche Rollen zu, während sich die Formel für $r$ nicht ändert, wenn $x$ und $y$ ausgetauscht werden. Der aus Daten berechnete Koeffizient $r$ entspricht dem Koeffizienten $\rho$, der in Kapitel 7 für zwei zufällige Variablen definiert ist.

Der folgende Satz zeigt, dass $-1\le r\le1$ und $|r|=1$, wenn die Punkte auf einer Linie liegen. Ein Wert von $r$ bei $1$ sagt nicht, welche der beiden Variablen die andere beeinflusst. Bei Daten, die ohne Fixierung des Vorhersagers erhoben werden, steigen $x$ und $y$ zusammen, auch wenn sie weder die andere noch die andere betreffen und beide von einer dritten Variable abhängen.
:::

::::teorema{#pearson-determinazione titolo="Korrelation und Bestimmtheitsmaß"}
Für Daten mit $S_{xx}>0$ und $S_{yy}>0$, ergibt eine einfache lineare Regression mit einem Achsenabschnitt $R^2=r^2$. Die folgenden Nummern $|r|\le 1$ und
$$
|S_{xy}|\le\sqrt{S_{xx}S_{yy}}.
$$
Zwei Datensätze mit $r=0{,}9$ und $r=-0{,}9$ haben beide $R^2=0{,}81$, weil $R^2$ ein Quadrat ist; nur das Zeichen von $r$ sagt, ob die geraden steigt oder fällt.

:::dimostrazione
Durch das Theorem auf zersetzende Variabilität, $SSR=b^2S_{xx}$ und darüber hinaus $SST=S_{yy}$. $b=\dfrac{S_{xy}}{S_{xx}}$ in die Formel für $R^2$ zu ersetzen, ergibt
$$
R^2=\frac{b^2S_{xx}}{S_{yy}}
=\frac{S_{xy}^2}{S_{xx}^2}\cdot\frac{S_{xx}}{S_{yy}}
=\frac{S_{xy}^2}{S_{xx}S_{yy}}
=r^2.
$$
Da $R^2\le 1$ haben wir $r^2\le1$, das heißt $|r|\le 1$; $|r|\le1$ mit $\sqrt{S_{xx}S_{yy}}>0$ multiplizieren gibt die Ungleichung für $|S_{xy}|$. Wenn $|r|=1$, dann $R^2=1$ und $SSE=0$, so dass alle Reste Null und die Punkte liegen genau auf der Linie.
:::
::::

:::osservazione
Wenn man alle Vorhersagewerte, z.B. $x$ bis $x+100$, mit einer Konstante versehen hat, erhöht sich auch ihr Mittelwert um $100$, so dass die Abweichungen vom Mittelwert unverändert und $r$ unverändert sind. Die Multiplikation der Vorhersagewerte durch eine positive Konstante $c$ vervielfacht die Abweichungen und $S_{xy}$ durch $c$, während $S_{xx}$ mit $c^2$ multipliziert wird. Der Nenner $\sqrt{S_{xx}S_{yy}}$ wird daher mit $c$ multipliziert und der Faktor storniert im Verhältnis. Für $c<0$ wird der Nenner mit $|c|=-c$ multipliziert und der Zähler mit $c$, also das Zeichen von $r$ umgekehrt. Durch die Umrechnung von Meter zu Zentimeter werden die Vorhersagewerte um $100$ multipliziert: $r$ bleibt unverändert und teilt die Steigung um $100$, was zu einer Veränderung pro Zentimeter wird.
:::

:::osservazione
Die Standardisierung einer Variable bedeutet, dass ihr Mittelwert abgezogen und durch die korrigierte Standardabweichung der Stichprobe nach Kapitel 2, $s_x=\sqrt{\dfrac{S_{xx}}{n-1}}$ geteilt wird. Die standardisierten Vorhersagewerte $u_i=\dfrac{x_i-\bar x}{s_x}$ haben den Mittelwert Null und die Summe der Quadrate $\dfrac{S_{xx}}{s_x^2}=n-1$; dasselbe gilt für die standardisierten Antworten $v_i$. In der Regression von $v$ auf $u$ ist der Achsenabschnitt daher Null, weil beide Mittel Null sind und die Steigung
$$
\frac{\sum_i u_iv_i}{\sum_i u_i^2}=\frac{\dfrac{S_{xy}}{s_xs_y}}{n-1}.
$$
Pearsons Nenner, der auf den standardisierten Variablen berechnet wird, entspricht $\sqrt{(n-1)(n-1)}=n-1$, der gleiche wie für die Steigung, also ist die standardisierte Steigung $r$. Wenn $r=0{,}6$, eine zusätzliche Standardabweichung im Prädiktor $0{,}6$ zusätzliche Standardabweichungen in der angepassten Antwort entspricht.
:::

:::attenzione
Die drei Punkte $(-1,1)$, $(0,0)$ und $(1,1)$ haben $\bar x=0$ und $\bar y=\dfrac23$, also $S_{xy}=(-1)\cdot\dfrac13+0+1\cdot\dfrac13=0$ und $r=0$. Der Vorhersager bestimmt die Reaktion noch bis $y=x^2$. Ein Nullfaktor bedeutet, dass es keine lineare Assoziation gibt, d. h. dass die Ausgleichsgerade horizontal ist; um eine Kurve Beziehung zu erkennen, dient das Streuungsdiagramm. Da $b=0$ ist die Linie am wenigsten quadratisch die Gerade $\hat y=\bar y=\dfrac23$.

::grafico{f="x^2;2/3" xmin=-1.8 xmax=1.8 ymin=-0.4 ymax=2.2 punti="-1,1;0,0;1,1" legenda="y=x^2;\hat y=\frac{2}{3}" titolo="Die drei Punkte liegen auf der Parabel $y=x^2$. Die Regressionsgerade verläuft jedoch horizontal und es gilt $r=0$."}
:::

## Lineares Modell und Inferenz über die Steigung

:::definizione{#modello-lineare titolo="Lineares Modell mit unabhängigen Fehlern"}
Wenn in der Werkstatt drei Stücke derselben Dicke, $3\,\mathrm{mm}$, geschnitten werden, sind die Zeiten nicht gleich: z.B. $4{,}1$, $3{,}8$ und $4{,}4$ Sekunden. Bei festgelegter Dicke ist die Zeit daher eine aleatorische Variable, die sich um eine durchschnittliche Zeit variiert; die durchschnittliche Zeit ändert sich mit der Dicke. Die Dicke dagegen wird vor dem Schneiden gewählt und ist nicht zufällig: Die Prädiktorwerte sollen fixiert sein.

Im **linearen einfachen Modell** mit festgelegten Prädiktoren sind die Zahlen $x_1,\ldots,x_n$ bekannt und die Antwort $Y_i$ ist eine aleatorische Variable, die die
$$
Y_i=\alpha+\beta x_i+\varepsilon_i.
$$
Die Parameter $\alpha$ und $\beta$ (lesen Alpha und Beta) sind der Achsenabschnitt und die Steigung der mittleren Ansprechlinie der Population, die unbekannt ist. Der Fehler $\varepsilon_i$ (lesende Epsilon) ist die Abweichung von $Y_i$ von dieser mittleren Zeile. Die Fehler haben Null, also $E[Y_i]=\alpha+\beta x_i$: Die Gerade $\alpha+\beta x$ gibt die mittlere Zeit für jede Dicke. Die Verfahren in diesem Abschnitt gehen weiter davon aus, dass die Fehler unabhängig sind und alle die gleiche Varianz $\sigma^2>0$ haben ($\sigma$ ist Sigma gelesen).

Das Modell und die berechnete Zeile sind in der gleichen Weise wie Parameter und Statistik in Kapitel 1 verwandt. Die Parameter $\alpha$ und $\beta$ sind fest und unbekannt; $a$ und $b$ werden aus der Stichprobe berechnet und sind ihre Schätzungen. In gleicher Weise ist der Fehler $\varepsilon_i$ unbekannt, weil er von der wahren Linie abhängt, während der Rest $e_i$ nach dem Anpassen der Linie an die Daten berechnet wird.

Wenn die Fehler zusätzlich die Normalverteilung $N(0,\sigma^2)$ von Kapitel 6 haben, folgen die Statistiken in diesem Abschnitt genau der Verteilung von Kapitel 8 der Studierenden, und die Intervalle und Tests haben genau das angegebene Niveau.
:::

:::teorema{#inferenza titolo="Standardfehler und Test für die Steigung"}
Im Modell des Fix-Predictors mit unabhängigen Fehlern $N(0,\sigma^2)$, $n>2$ und $S_{xx}>0$ wird die Fehlervarianz durch die **Residualvarianz** geschätzt
$$
s_e^2=\frac{SSE}{n-2},
$$
und seine Quadratwurzel $s_e$ wird die Reststandardabweichung genannt. Der Divisierer ist $n-2$, und nicht $n$, weil die Reste die beiden normalen Gleichungen $\sum_ie_i=0$ und $\sum_ix_ie_i=0$ erfüllen; zum Beispiel, mit fünf Beobachtungen, sind einmal drei Reste bekannt, die anderen beiden folgen aus den beiden Gleichungen. $n-2$ Reste bleiben daher frei, so genannte Freiheitsgrade, wie die $n-1$ Abweichungen vom Mittelwert in Kapitel 8. Für die fünf Beobachtungen $s_e^2=\dfrac{1{,}9}{3}$ und $s_e\approx0{,}796$.

Der geschätzte **Standardfehler** der Steigung, d. h. die geschätzte Standardabweichung von $b$, die sich von einer Stichprobe zur anderen ändert, ist
$$
SE(b)=\frac{s_e}{\sqrt{S_{xx}}}.
$$
In den fünf Daten $SE(b)=\dfrac{0{,}796}{\sqrt{10}}\approx0{,}252$. Bei $s_e$ gleich, science weiter auseinander geben sie eine größere $S_{xx}$ und damit eine genauere Steigung.

In diesem Satz $b$, $s_e$ und $SE(b)$ sind die aus einer noch zu beobachtenden Stichprobe berechneten Mengen und somit zufällige Variablen. Unter der Nullhypothese $H_0\colon\beta=\beta_0$ ist die Statistik
$$
T=\frac{b-\beta_0}{SE(b)}
$$
hat Verteilung $t_{n-2}$, Student's t mit $n-2$ Freiheitsgrade. Die Bedeutungsebene wird hier als $\gamma$ (lesen Gamma) geschrieben, weil der Buchstabe $\alpha$, der für die Ebene in den Kapiteln 10 und 11 verwendet wird, bereits der Achsenabschnitt des Modells ist. Schreiben Sie $t_{\nu,p}$ für das Quantil der Ordnung $p$ der Studenten t Verteilung mit $\nu$ Freiheitsgrade. Mit bilateraler Alternative $H_1\colon\beta\ne\beta_0$ (in Kapitel 11, "bilaterale" genannt) lehnt sie $H_0$ ab, wenn
$$
|T|\ge t_{n-2,1-\frac{\gamma}{2}}.
$$
Der häufigste Fall ist $\beta_0=0$. Die Hypothese $\beta=0$ besagt, dass die mittlere Antwort für jeden $x$ gleich ist; wenn sie abgelehnt wird, zeigen die Daten, dass sich die mittlere Antwort linear mit $x$ ändert. In den fünf Daten $T=\dfrac{0{,}9}{0{,}252}\approx3{,}57$ und in der Ebene $\gamma=0{,}05$, $t_{3;0{,}975}\approx3{,}182$; da $3{,}57\ge3{,}182$ abgelehnt $\beta=0$.

Ein Bereich der Konfidenzintervalle $1-\gamma$ für $\beta$ ist
$$
b\pm t_{n-2,1-\frac{\gamma}{2}}SE(b).
$$
In den fünf Daten, bei $95\%$, $0{,}9\pm3{,}182\cdot0{,}252$ gibt es etwa $[0{,}10;\,1{,}70]$. Die Halbbreite ist proportional zu $SE(b)$, also halbiert sich der Standardfehler auf dem gleichen Konfidenzniveau.
:::

:::osservazione
Schreiben Sie $B$ für die Steigung als zufällige Variable, das heißt $B=\dfrac{\sum_i(x_i-\bar x)Y_i}{S_{xx}}$; in der Tat $\sum_i(x_i-\bar x)(Y_i-\bar Y)=\sum_i(x_i-\bar x)Y_i$, weil $\bar Y\sum_i(x_i-\bar x)=0$. Die Ersetzung des Modells $Y_i=\alpha+\beta x_i+\varepsilon_i$ gibt drei Beiträge.
- Der Achsenabschnitt gibt $\alpha\sum_i(x_i-\bar x)=0$.
- Die Steigung ergibt $\beta\sum_i(x_i-\bar x)x_i=\beta S_{xx}$, weil $\sum_i(x_i-\bar x)x_i=\sum_i(x_i-\bar x)(x_i-\bar x)$.
- Die Fehler geben $\sum_i(x_i-\bar x)\varepsilon_i$.

Daher gilt
$$
B=\beta+\frac{\sum_i (x_i-\bar x)\varepsilon_i}{S_{xx}}.
$$
Die Fehler haben Null, also $E[B]=\beta$. Die Fehler sind unabhängig mit der Varianz $\sigma^2$, so dass die Formel für die Varianz einer Linearkombination in Kapitel 7, der Zufallszähler hat Varianz $\sigma^2\sum_i(x_i-\bar x)^2=\sigma^2S_{xx}$ und die Steigung hat Varianz $\dfrac{\sigma^2S_{xx}}{S_{xx}^2}=\dfrac{\sigma^2}{S_{xx}}$. Bei normalen Fehlern ist $B$ normal, weil es eine Linearkombination von unabhängigen normalen Variablen ist und $Z=\dfrac{B-\beta}{\dfrac{\sigma}{\sqrt{S_{xx}}}}$ Standardnormal ist.

Man kann auch beweisen, dass $V=\dfrac{SSE}{\sigma^2}$ eine Chi-Quadrat-Verteilung mit $n-2$ Freiheitsgraden hat und unabhängig von $B$ ist. Der Beweis verwendet die gleiche Zersetzung des Vektors von Beobachtungen in senkrechte Richtungen, die die Verteilung der Stichprobenvarianz in Kapitel 8 gibt; hier verwenden wir das Ergebnis. Nach der Definition der Verteilung der Studierenden in Kapitel 8 ist das Verhältnis
$$
\frac{Z}{\sqrt{\dfrac{V}{n-2}}}=\frac{\dfrac{B-\beta}{\dfrac{\sigma}{\sqrt{S_{xx}}}}}{\dfrac{s_e}{\sigma}}=\frac{B-\beta}{\dfrac{s_e}{\sqrt{S_{xx}}}}
$$
hat Verteilung $t_{n-2}$, weil $\sqrt{\dfrac{V}{n-2}}=\sqrt{\dfrac{SSE}{\sigma^2(n-2)}}=\dfrac{s_e}{\sigma}$. Bei $\beta=\beta_0$ ist das Verhältnis die Statistik $T$ des Theorems.
:::

:::esempio{titolo="Prüfung einer angenommenen Steigung"}
Mit $n=11$, $b=1{,}8$ und $SE(b)=0{,}3$ wird $H_0\colon\beta=1{,}2$ gegen eine bilaterale Alternative zu $5\%$ in Betracht gezogen. Die beobachtete Statistik ist
$$
T=\frac{1{,}8-1{,}2}{0{,}3}=2.
$$
Die Freiheitsgrade sind $11-2=9$. Da $|T|=2<2{,}262=t_{9;0{,}975}$, der Test nicht $H_0$ ablehnen. Mit der gleichen Menge ist das Intervall bei $95\%$ $1{,}8\pm2{,}262\cdot0{,}3=1{,}8\pm0{,}6786$, das heißt $[1{,}1214;\,2{,}4786]$. Der Wert $1{,}2$ gehört zum Bereich, entsprechend dem bilateralen Test auf demselben Niveau, wie es in Kapitel 11 in Verbindung mit dem bilateralen Test mit dem Konfidenzintervall vorgesehen ist.

::grafico{f="0.388035*(1+x^2/9)^(-5)" area="0.388035*(1+x^2/9)^(-5);0;-4.6;-2.262|0.388035*(1+x^2/9)^(-5);0;2.262;4.6" punti="2,0.0617,pieno,T" segmenti="2,0,2,0.0617" xmin=-4.6 xmax=4.8 ymin=-0.035 ymax=0.45 nomi="t,f" legenda="t_9" titolo="Student-Dichte mit $9$ Freiheitsgraden. Die farbigen Randbereiche jenseits von $\pm 2{,}262$ bilden den Ablehnungsbereich zum Niveau $5\%$. Der beobachtete Wert $T=2$ liegt zwischen den beiden Grenzen."}
:::

:::osservazione
Einseitige Alternativen werden wie in Kapitel 11 behandelt. Für die untere Variante $H_1\colon\beta<\beta_0$, ablehnen, wenn $T\le t_{n-2,\gamma}$. Für die obere einseitige Alternative $H_1\colon\beta>\beta_0$, ablehnen, wenn $T\ge t_{n-2,1-\gamma}$.

In gleicher Weise wie in Kapitel 10 ist die obere Konfidenzgrenze mit dem Niveau $1-\gamma$ für $\beta$ $b+t_{n-2,1-\gamma}SE(b)$ und die untere Grenze $b-t_{n-2,1-\gamma}SE(b)$. Im Beispiel $t_{9;0{,}95}\approx1{,}833$ beträgt die Obergrenze von $95\%$ $1{,}8+1{,}833\cdot0{,}3\approx2{,}35$.

Im Beispiel mit $T=2$ und $9$ Freiheitsgrade ist der bilaterale Wert $p$ ungefähr $0{,}077$, während der für die rechte Alternative ungefähr $0{,}038$ ist, die Hälfte. Auf der Ebene von $5\%$ lehnt der einseitige rechts-Test daher $H_0$, weil $0{,}038<0{,}05$, während der bilaterale Test nicht ablehnen, weil $0{,}077>0{,}05$. Der Unterschied entsteht, weil der beidseitige Test auch Abweichungen derselben Größenordnung in die entgegengesetzte Richtung zählt, wie dies bei $H_0$ der Fall ist. Die Richtung der Alternative ist Teil der Frage und wird vor dem Sichten des Zeichens der Schätzung fixiert.
:::

## Mittlere Antwort und Einzelprognose

:::teorema{#previsione titolo="Intervalle für die mittlere Antwort und eine neue Beobachtung"}
In der Werkstatt, für die Dicke $x_0=4\,\mathrm{mm}$, wollen wir die mittlere Schnittzeit und den Zeitraum kennen, in dem die Zeit des nächsten Stücks dieser Dicke fallen wird. Beide Schätzungen beginnen mit dem angepassten Wert von $1{,}3+0{,}9\cdot4=4{,}9$ Sekunden, aber der zweite Bereich ist größer, weil die Zeit eines einzelnen Stückes um den Durchschnitt variiert.

Nehmen Sie das normale Modell mit unabhängigen Fehlern, gemeinsame Varianz, $n>2$ und $S_{xx}>0$. Bei einem festen Vorhersagewert $x_0$ beträgt der Einbauwert $\hat y_0=a+bx_0$. Schreiben Sie $h_0$ für den Begriff
$$
h_0=\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}},
$$
die kleinste, gleich $\dfrac1n$ ist, bei $x_0=\bar x$ und mit dem Abstand von $x_0$ vom mittleren Vorhersagewert erhöht. Das Intervall mit Konfidenzniveau $1-\gamma$ für das **mittlere Ansprechen** $\alpha+\beta x_0$ beträgt
$$
\hat y_0\pm t_{n-2,1-\frac{\gamma}{2}}s_e\sqrt{h_0}.
$$
Bei einer neuen Beobachtung $Y_0$, unabhängig von der Stichprobe und mit derselben Fehlervarianz, ist das **Prädiktionsintervall** mit Ebene $1-\gamma$
$$
\hat y_0\pm t_{n-2,1-\frac{\gamma}{2}}s_e\sqrt{1+h_0}.
$$
Das Zentrum ist das gleiche, weil der neue Fehler hat Mittel Null. Die Vorhersagemarge ist breiter, weil sie auch die Varianz des Fehlers dieser einzelnen Beobachtung enthält, dargestellt durch den Begriff $1$ unter der Quadratwurzel.

Liegt $x_0$ außerhalb des Bereichs der beobachteten Prädiktorwerte, wird unter Verwendung der Linie **Extrapolation** genannt. In diesem Fall zeigen die Daten nicht, ob die Beziehung bis $x_0$ linear bleibt, so dass die Intervalle nur gültig sind, wenn die Linie bis zu diesem Punkt gültig bleibt.
:::

:::osservazione
Da $a=\bar y-b\bar x$ kann die Schätzung der mittleren Antwort $\hat y_0=\bar y+b(x_0-\bar x)$ geschrieben werden. Im Modell, mit $\bar Y$ der Mittelwert der zufälligen Antworten, geben die Fehler $\bar Y$ mit den Koeffizienten $\dfrac1n$ und $B$ mit den Koeffizienten $\dfrac{x_i-\bar x}{S_{xx}}$ ein. Die Kovarianz von Kapitel 7 ist in jeder Variable linear, und zwei verschiedene Fehler sind unabhängig, so dass ihre Kovarianz Null ist, während jeder Fehler Varianz $\sigma^2$ hat. Daher gilt
$$
\operatorname{Cov}(\bar Y,B)=\sigma^2\sum_i\frac1n\cdot\frac{x_i-\bar x}{S_{xx}}=\frac{\sigma^2}{nS_{xx}}\sum_i(x_i-\bar x)=0.
$$
Durch die Formel für die Varianz einer Linearkombination, mit Null-Kovarianz, addieren die Varianzen:
$$
\operatorname{Var}\big(\bar Y+B(x_0-\bar x)\big)=\frac{\sigma^2}{n}+(x_0-\bar x)^2\frac{\sigma^2}{S_{xx}}=\sigma^2h_0.
$$
Für die neue Antwort betrachten wir den Unterschied $Y_0-\hat Y_0$. Der Fehler von $Y_0$ hat Varianz $\sigma^2$ und ist unabhängig von der Probe, so dass die Varianz des Unterschieds $\sigma^2+\sigma^2h_0=\sigma^2(1+h_0)$ ist. $\sigma$ durch $s_e$ und das normale Quantil durch das Student Quantil ersetzen, ergibt die beiden Intervalle. Der Rand für den Mittelwert ist bei $x_0=\bar x$ am kleinsten, wo der Neigungsbeitrag $(x_0-\bar x)^2\dfrac{\sigma^2}{S_{xx}}$ verschwindet.
:::

:::esempio{titolo="Band für die mittlere Antwort bei fünf Datenpunkten"}
Für die fünf Daten mit $\hat y(x)=1{,}3+0{,}9x$ ist es $SSE=1{,}9$, also
$$
s_e^2=\frac{1{,}9}{5-2}=\frac{19}{30},\qquad s_e\approx0{,}796.
$$
Mit $t_{3;0{,}975}\approx3{,}182$ beträgt die durchschnittliche Fehlerspanne von $95\%$ für die Assisi-Response $x_0$
$$
3{,}182\cdot0{,}796\sqrt{\frac15+\frac{(x_0-3)^2}{10}}.
$$
A $x_0=3$ ist der Begriff unter Wurzel $\dfrac15$ und die Fehlerspanne ist ca. $1{,}13$. A $x_0=0$ und $x_0=6$ sind $\dfrac15+\dfrac{9}{10}=\dfrac{11}{10}$ wert, so dass die Fehlerspanne auf ca. $2{,}66$ steigt. Da $x_0$ variiert, zeichnen die Intervallendpunkte zwei Zweige einer Hyperbel auf, die am nächsten am Zentrum der Daten liegen.

::grafico{f="1.3+0.9*x" area="1.3+0.9*x+2.5323*sqrt(0.2+(x-3)^2/10);1.3+0.9*x-2.5323*sqrt(0.2+(x-3)^2/10);0;6" punti="1,2;2,3;3,5;4,4;5,6" segmenti="3,0,3,4" xmin=-0.4 xmax=6.4 ymin=-1.8 ymax=10 legenda="\hat y=1{,}3+0{,}9x" titolo="Konfidenzband zum Niveau $95\%$ für die mittlere Antwort. Am Mittelwert $\bar x=3$ der erklärenden Variablen ist es am schmalsten."}
:::

:::esempio{titolo="Zwei Fehlerspannen beim selben x-Wert"}
Sia $n=16$, $s_e=2$ und $\hat y(\bar x)=20$. Für $x_0=\bar x$ gilt $h_0=\dfrac1{16}$. Die geschätzten Standardfehler sind daher
$$
\begin{aligned}
SE_{\mathrm{media}}&=2\sqrt{\frac1{16}}=\frac12,\\[6pt]
SE_{\mathrm{pred}}&=2\sqrt{1+\frac1{16}}=\frac{\sqrt{17}}2.
\end{aligned}
$$
Bei $95\%$ multiplizieren sie sich mit $t_{14;0{,}975}\approx2{,}145$, mit $16-2=14$ Freiheitsgraden. Die erste Fehlerspanne beträgt etwa $1{,}073$ und die zweite etwa $4{,}422$. Der Mittelwert wird daher mit einer Fehlerspanne von etwa $1$ geschätzt, während eine einzige neue Antwort eine Fehlerspanne von etwa vier Mal größer erfordert.

::grafico{assi=0 xmin=14 xmax=26 ymin=0 ymax=3 linee="18.927,2 21.073,2;15.578,1 24.422,1" punti="18.927,2;21.073,2;15.578,1;24.422,1;20,2;20,1" segmenti="20,0.7,20,2.3" etichette="18.4,2.3,M;15.3,1.3,P;20.1,2.5,20" titolo="95%-Intervalle an derselben Stelle. M bezeichnet die mittlere Antwort und P die Einzelprognose. Die gestrichelte Vertikale markiert das gemeinsame Zentrum 20."}
:::

:::attenzione
Das Konfidenzniveau ist die Häufigkeit, mit der das Verfahren den Zielwert abdeckt, wenn die Stichprobenahme unter den gleichen Bedingungen wiederholt wird. Für die mittlere Antwort ist der zu erfassende Wert der feste Parameter $\alpha+\beta x_0$. Für die Vorhersage enthält jede Wiederholung eine neue unabhängige Zufallsreaktion. Das Intervall für den Mittelwert ist für eine individuelle Reaktion zu eng. Im vorhergehenden Beispiel, wenn die Standardabweichung der Fehler $2$ und der Durchschnitt $20$ wäre, würde eine neue Antwort aus $20\pm1{,}073$ mit der Wahrscheinlichkeit von etwa $0{,}59$ fallen, viel mehr als die $5\%$ angegeben.
:::

## Diagnostik und Grenzen des Modells

:::definizione{#diagnostica titolo="Residuendiagramm"}
Das lineare Modell geht davon aus, dass die mittlere Antwort eine Zeile ist und dass die Fehler konstante Varianz haben und unabhängig sind. Reststoffe werden verwendet, um diese Annahmen nach der Anpassung der Zeile zu überprüfen. Im **Abfalldiagramm** wird der Rückstand $e_i$ und der slip $x_i$ oder der angepasste Wert $\hat y_i$ in Ordnung gebracht. Wenn die Annahmen halten, bilden die Punkte ein horizontales Band von konstanter Höhe um Null, ohne Muster. Drei Muster deuten auf ein Problem hin.

- Positive Reste an den Extremen und Negativen in der Mitte oder umgekehrt zeigen, dass die mittlere Reaktion einer Kurve folgt: Die Linie hinterlässt systematische Variation.
- Ein vertikaler Band, das von links nach rechts wächst, zeigt, dass die Fehlervarianz mit $x$ wächst.
- Wenn die Beobachtungen eine Zeitreihenfolge haben, werden auch Reste gegen diese Reihenfolge aufgetragen. Lange Durchläufe desselben Zeichens, z.B. sechs positive Reste in einer Reihe gefolgt von sechs negativen, deuten darauf hin, dass ein großer Fehler tendenziell von einem Fehler desselben Zeichens gefolgt wird, so dass die Fehler nicht unabhängig sind.
:::

:::esempio{titolo="Eine Residuensumme von null ist auch bei einem gekrümmten Verlauf möglich"}
Auf den Assisses $1,2,3,4,5$ Rückstände werden beobachtet $2,-1,-2,-1,2$. Ihre Summe beträgt $2-1-2-1+2=0$, und ihre Summe, die mit den Vorhersagewerten gewichtet wird, beträgt $2-2-6-4+10=0$. Die normalen Gleichungen sind daher erfüllt. Dennoch zeigt die Parzelle positive Reste an den Extremen und negative Reste in der Mitte. Dieses Muster zeigt eine konvexe mittlere Reaktion, wie eine nach oben öffnende Parabel, die die Linie nur teilweise einfängt.

::grafico{f="0" xmin=-0.4 xmax=6 ymin=-2.8 ymax=2.8 nomi="x,e" punti="1,2;2,-1;3,-2;4,-1;5,2" legenda="e=0" titolo="Positive Residuen an den Rändern und negative in der Mitte"}
:::

:::definizione{#leva titolo="Hebelwirkung und Einfluss"}
In einem Modell mit einem Achsenabschnitt ist die **-Leverage** der Beobachtung $i$
$$
h_i=\frac1n+\frac{(x_i-\bar x)^2}{S_{xx}}.
$$
Der Wert $h_i$ entspricht dem Begriff $h_0$ der Intervalle für die mittlere Antwort, berechnet bei $x_0=x_i$, und hängt nur von der horizontalen Entfernung des Vorhersagewerts vom Zentrum der Daten ab. In den fünf Daten mit $\bar x=3$ und $S_{xx}=10$ sind die Hebel $0{,}6$, $0{,}3$, $0{,}2$, $0{,}3$, $0{,}6$: Extreme Assisses haben dreifacher Hebel als der Mittelhebel.

Die Hebelwirkung misst, wie eng der bei $x_i$ angegebene Wert dem Ansprechen $y_i$ folgt. Wenn sich nur die Antwort $y_i$ ändert, ändert sich um $\Delta$ der Wert $\hat y_i$ um $h_i\Delta$. mit Hebel $0{,}6$, Aufstehen $1$ die Angabe zur Abszisse $5$ Höhen $0{,}6$ seinen angepassten Wert; mit Hebel $0{,}2$, bei der Abszisse $3$, hebt es nur auf $0{,}2$.

Eine Beobachtung ist **influential**, wenn sie entfernt ändert sich die angepasste Gerade wesentlich, wie im nächsten Beispiel. Hohe Hebelwirkung ermöglicht einen starken Einfluss, insbesondere wenn der Punkt vom Trend der anderen Beobachtungen abweicht. Wenn andererseits der Extrempunkt genau auf der Linie liegt, die von den anderen Punkten bestimmt wird, so bleibt die Passung unverändert: die Paare $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$ und $(10,11)$ liegen alle auf der Linie $y=1+x$, die die am wenigsten quadratische Linie bleibt.
:::

:::esempio{titolo="Ein Punkt mit hoher Hebelwirkung und abweichendem y-Wert"}
Die Paare $(1,2)$, $(2,3)$, $(3,4)$ und $(4,5)$ liegen auf der Linie $y=1+x$ mit Steigung $1$. Fügen Sie die Ziffer $(10,4)$ hinzu, obwohl die ursprüngliche Zeile $11$ zu diesem Prädiktorwert voraussagt. Für die fünf Paare $\bar x=\dfrac{20}{5}=4$ und $\bar y=\dfrac{18}{5}$. Außerdem $\sum_i x_i^2=1+4+9+16+100=130$ und $\sum_i x_iy_i=2+6+12+20+40=80$, so sind die zentrierten Summen
$$
\begin{aligned}
S_{xx}&=130-5\cdot4^2=50,\\[6pt]
S_{xy}&=80-5\cdot4\cdot\frac{18}{5}=8,
\end{aligned}
$$
und die neue Steigung ist $b=\dfrac{8}{50}=0{,}16$. Die Hebelwirkung des hinzugefügten Punktes ist
$$
h=\frac15+\frac{(10-4)^2}{50}=\frac{23}{25}=0{,}92.
$$
Eine Änderung $\Delta$ der zusätzlichen Stelle ändert daher ihren angepassten Wert um $0{,}92\,\Delta$: Die Gerade geht fast durch diesen Punkt. Der Wert auf $x=10$ ist $2{,}96+0{,}16\cdot10=4{,}56$, im Abstand von $0{,}56$ von der Daten angepasst. Allein die Anwesenheit dieses Punktes reduziert die Steigung von $1$ auf $0{,}16$.

::grafico{f="1+x;2.96+0.16*x" xmin=-0.5 xmax=11 ymin=-0.5 ymax=12.5 punti="1,2;2,3;3,4;4,5;10,4" segmenti="10,4,10,11" legenda="y=1+x;\hat y=2{,}96+0{,}16x" titolo="Der Punkt $(10,4)$ hat den Hebelwert $0{,}92$. Die ursprüngliche Gerade ist $7$ vom Punkt entfernt, die neu berechnete gestrichelte nur $0{,}56$."}
:::

:::osservazione
Die Hebel sind auf $2$ zu erhöhen. Die konstanten Fristen $\dfrac1n$ sind $n$ und addieren $1$, während die Zähler $(x_i-\bar x)^2$ $S_{xx}$ betragen, die zweiten addieren $\dfrac{S_{xx}}{S_{xx}}=1$. In den fünf Daten $0{,}6+0{,}3+0{,}2+0{,}3+0{,}6=2$. Die durchschnittliche Hebelwirkung beträgt daher $\dfrac2n$.

Die Eigenschaft $\Delta\hat y_i=h_i\Delta$ folgt dem Ausdruck $\hat y_i=\bar y+b(x_i-\bar x)$. Eine Änderung von $\Delta$ von $y_i$ erhöht $\bar y$ von $\dfrac{\Delta}{n}$ und $S_{xy}$ von $(x_i-\bar x)\Delta$, dann ändert $b$ von $\dfrac{(x_i-\bar x)\Delta}{S_{xx}}$. Die Gesamtänderung in $\hat y_i$ ist daher
$$
\frac{\Delta}{n}+\frac{(x_i-\bar x)\Delta}{S_{xx}}(x_i-\bar x)=h_i\Delta.
$$
:::

:::attenzione
Ein hoher Wert von $R^2$ sagt, dass die Geraden nahe an den beobachteten Daten ist, und sagt nichts über die Beziehung außerhalb der Axt beobachtet. Die Extrapolation erfordert auch, dass die lineare Form außerhalb des Bereichs der Vorhersagewerte in der Stichprobe gültig bleibt. So gibt beispielsweise eine Linie $\hat y=500-6x$, die die tägliche Nachfrage nach einem Service zu Preisen von $x$ zwischen $10$ und $20$ Euro gut beschreibt, mit Werten zwischen $440$ und $380$, bei $100$ Euro die Forderung $500-600=-100$, was unmöglich ist. Die Intervalle des Theorems am mittleren Ansprechwert messen nur die Unsicherheit aufgrund der Stichprobe, wobei angenommen wird, dass das lineare Modell auch am neuen Prädiktorwert liegt.

Auch die Kausalinterpretation, d. h. die Behauptung, dass sich $x$ ändert, ist eine Änderung von $y$, die weitere Informationen erfordert. In Beobachtungsdaten wird der Wert $x$ nicht von dem, der die Daten sammelt, wie die Dicke der Stücke ist, sondern wie sie auftritt, erfasst. Bei den Reisen eines Transportunternehmens steigen beispielsweise die Fahrzeit und der Kraftstoffverbrauch zusammen, weil beide von der zurückgelegten Strecke abhängen. Allein die Korrelation zwischen Zeit und Kraftstoffverbrauch lässt die Rolle dieser dritten Variable ungelöst.
:::

## Rangkorrelation

:::definizione{#spearman titolo="Spearman-Koeffizient"}
Der **rank** eines Wertes ist seine Position in der wachsenden Reihenfolge der Werte derselben Variable: bei den Werten $7$, $3$, $9$ sind die Ränge $2$, $1$, $3$. Wenn mehr Werte gleich, also gleich wertig sind, wird jedem der Durchschnitt der Positionen zugewiesen, die er einnimmt: $3$, $5$, $5$, $8$ die beiden Werte $5$ nehmen die Positionen $2$ und $3$ ein und erhalten beide den Rang $\dfrac{2+3}{2}=2{,}5$.

Der **Spearman-Koeffizient** $r_S$ ist die Korrelation von Pearson, berechnet auf den Reihen der beiden Variablen, wobei jedes Paar beibehalten wird. Der Koeffizient wird definiert, wenn beide Reihengruppen positive Varianz haben, d.h. wenn weder die Prädiktorwerte noch die Antworten gleich sind. Es entspricht $1$, wenn die beiden Variablen in der gleichen Weise und $-1$ angeordnet werden, wenn die Reihenfolge der einen die Rückseite der Reihenfolge der anderen ist. Der Koeffizient misst somit die Übereinstimmung zwischen den beiden Rechtsordnungen, selbst wenn die Beziehung Kurve ist: $(1,1)$, $(2,4)$, $(3,9)$ Pearsons Korrelation ist etwa $0{,}990$, während $r_S=1$. Da es nur die Reihenfolge verwendet, gilt es auch für die Ordinaldaten des Kapitels 1, wie die Ratings unzureichend, ausreichend, ausgezeichnet codiert mit den Rängen $1$, $2$, $3$.
:::

:::esempio{titolo="Ränge mit einer Rangbindung"}
$x=(10,20,20,40)$, die Reihen sind $(1;\,2{,}5;\,2{,}5;\,4)$, weil die beiden mittleren Werte sich auf den zweiten und dritten Platz verteilen. Für $y=(8,4,6,2)$ sind die Ränge $(4,2,3,1)$. Die mittleren Reihen sind beide $2{,}5$. Die Abweichungen der Reihen vom Durchschnitt betragen $(-1{,}5;\,0;\,0;\,1{,}5)$ mal $x$ und $(1{,}5;\,-0{,}5;\,0{,}5;\,-1{,}5)$ mal $y$. Die zentrierten Beträge der Quadrate sind $2{,}25+0+0+2{,}25=4{,}5$ und $2{,}25+0{,}25+0{,}25+2{,}25=5$ wert, und die Summe der zentrierten Produkte beträgt $-2{,}25+0+0-2{,}25=-4{,}5$. Daher gilt
$$
r_S=\frac{-4{,}5}{\sqrt{4{,}5\cdot 5}}=-\sqrt{0{,}9}\approx-0{,}949.
$$
Der Wert liegt bei $-1$, da steigende Ränge von $x$ meist mit abnehmenden Rängen von $y$ übereinstimmen.
:::

:::osservazione
Eine streng zunehmende Transformation, wie der Logarithmus positiver Zeiten, behält die Ordnung und die gleichen Verdienste, so lässt die Reihen und der Koeffizient von Spearman gleich. Pearsons Korrelation ändert sich dagegen, weil sich die Abstände zwischen den Werten ändern. Für die $1$, $10$, $100$ Zeiten, die mit den $1$, $2$, $3$ Antworten in Verbindung stehen, ist Pearsons Korrelation etwa $0{,}904$; mit Logarithmen auf $10$ Zeiten, $0$, $1$, $2$ Punkte liegen auf einer Gerade und $1$ Wert. Spearmans Koeffizient ist in beiden Fällen $1$. Eine streng degressive Umwandlung, die auf eine der beiden Variablen angewandt wird, um die Positionen umzukehren, ändert dann das Zeichen des Spearmans Koeffizienten.
:::
