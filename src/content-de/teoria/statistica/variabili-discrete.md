---
titolo: "Diskrete Zufallsvariablen und Verteilungen"
sommario: "Von der Wahrscheinlichkeitsfunktion zur Wahl zwischen Bernoulli-, Binomial-, geometrischer, Poisson- und hypergeometrischer Verteilung."
---

In den Kapiteln 3 und 4 haben wir die Wahrscheinlichkeit von Ereignissen wie „Das Teil ist fehlerhaft“ berechnet. In vielen Aufgaben interessiert uns eine Zahl, die vom Ergebnis abhängt, etwa die Anzahl fehlerhafter Teile in einer Stichprobe oder die Anzahl der Anrufe, die in einer Stunde in einer Telefonzentrale eingehen. Eine solche Größe heißt Zufallsvariable. In diesem Kapitel betrachten wir Zufallsvariablen, die diskrete Werte wie die Anzahlen $0,1,2,\ldots$ annehmen. Für jede berechnen wir die Wahrscheinlichkeit der einzelnen Werte, den Erwartungswert und die Streuung um diesen Wert.

Zum Beispiel ist jedes von einer Maschine hergestellte Stück wahrscheinlich $0{,}02$ defekt, unabhängig von anderen, und bei einer Kontrolle werden 100 Stücke untersucht. Die Wahrscheinlichkeit, dass mehr als 4 Mängel gefunden werden, ergibt sich aus dem Binomgesetz und ist etwa $0{,}05$; die durchschnittliche Anzahl der Mängel ist $100\cdot0{,}02=2$.

Der Erwartungswert und die Varianz sind der Mittelwert und die Varianz der Daten in Kapitel 2, wobei die Wahrscheinlichkeit an Stelle der relativen Häufigkeiten liegt. Kapitel 6 behandelt zufällige Variablen, die jeden Wert in einem Intervall, wie z. B. eine Dauer, einnehmen; Kapitel 7 berechnet Wahrscheinlichkeiten, die zwei oder mehr zufällige Variablen zusammen beinhalten und die hier genannten Regeln für Summen nachweist. Die Binomialverteilung ergibt sich in Kapitel 8, weil der Anteil der Erfolge in einer Stichprobe eine binomiale Zahl ist, geteilt durch die Stichprobengröße, und von dort geht sie in die Schätzungen und Tests der Kapitel 9-11 ein.

## Mögliche Werte und Wahrscheinlichkeitsfunktion

:::definizione{#variabile-discreta titolo="Diskrete Zufallsvariable"}
Zwei Münzen werden geworfen. Die vier Ergebnisse Kopf-Kopf, Kopf–Zahl, Zahl–Kopf und Verteilungsrand-Verteilungsrand haben jeweils die Wahrscheinlichkeit $\dfrac14$, und Zählköpfe weisen eine Zahl zu jedem Ergebnis: $2$, $1$, $1$ und $0$.

$\Omega$ sei der Ergebnisraum eines Experiments, das heißt der Satz seiner Ergebnisse (Kapitel 3). Eine **variable Aliatorie** $X$ ist eine Regel, die jedem Ergebnis eine reelle Zahl von $\Omega$ zuweist. Die zufällige Variable ist **diskret**, wenn die Werte, die sie mit positiver Wahrscheinlichkeit nimmt, einen endlichen oder zählbaren Satz bilden und ihre Wahrscheinlichkeiten auf $1$ summieren. Eine nummerierbare Einheit ist ein unendliches Ganzes, dessen Elemente sich nach dem anderen auflisten lassen, wie die natürlichen Zahlen $0,1,2,\ldots$ (Kapitel 1).

Der diskrete **support** ist der Wertsatz $S_X$ mit einer streng positiven Wahrscheinlichkeit. Für die Anzahl der Köpfe, $S_X=\{0,1,2\}$.

Für eine Zahl $x$ bezeichnet $\{X=x\}$ das Ereignis, das aus allen Ergebnissen besteht, denen $X$ den Wert $x$ zuweist. Im Beispiel enthält $\{X=1\}$ Kopf–Zahl und Zahl–Kopf, also $P(X=1)=\dfrac14+\dfrac14=\dfrac12$.
:::

:::definizione{#massa titolo="Wahrscheinlichkeitsfunktion"}
Für die Nummer $X$ der Köpfe in zwei Zehen, $P(X=0)=\dfrac14$, $P(X=1)=\dfrac12$ und $P(X=2)=\dfrac14$. Jede andere Wahrscheinlichkeit um $X$ ergibt sich aus diesen dreien; zum Beispiel ist die Wahrscheinlichkeit von mindestens einem Kopf $P(X=1)+P(X=2)=\dfrac34$.

Die **Wahrscheinlichkeitsmassefunktion** von $X$ weist jeder reellen Zahl $x$ die Wahrscheinlichkeit $p_X(x)=P(X=x)$ zu. Die Werte $p_X(x)$ werden Massen genannt. Außerhalb der Halterung ist die Masse Null; in Beispiel $p_X(1{,}5)=0$. Die Massen sind nicht negativ und summieren sich auf $1$ über den Träger.

Für einen Wertsatz $A$ ist die Wahrscheinlichkeit, dass $X$ in $A$ fällt, die Summe der Massen der Werte in $A$:
$$
P(X\in A)=\sum_{x\in S_X\cap A}p_X(x).
$$
Die Formel gilt, weil die Ereignisse $\{X=x\}$ für verschiedene Werte disjoint sind, so dass ihre Wahrscheinlichkeiten addieren.

Die Art, wie die Gesamtwahrscheinlichkeit $1$ unter den Werten von $X$ geteilt wird, wird die **Verteilung** von $X$ genannt; für eine diskrete Zufallsvariable wird die Verteilung durch die Wahrscheinlichkeitsmassenfunktion gegeben. Die häufigsten Distributionen haben Namen, und die Notation $X\sim\ldots$, lesen Sie "$X$ hat Verteilung...", sagt die Verteilung von $X$.
:::

:::esempio{titolo="Normierung einer Verteilung"}
Die Anzahl $X$ der von einem Zähler gemeldeten Fehler nimmt die Werte $0$, $1$ und $3$ mit den Massen $c$, $3c$ bzw. $4c$. Da dies alle möglichen Werte sind, summieren sich die drei Massen auf $1$. Man erhält
$$
c+3c+4c=1,\qquad c=\frac18.
$$
Die Konstante ist positiv, so dass alle Massen nicht negativ sind und die Tabelle eine Wahrscheinlichkeits-Massenfunktion ist. Im Bereich von $(0,3]$ fallen $1$ und $3$, also $P(0<X\le 3)=\dfrac38+\dfrac48=\dfrac78$. Der offene Endpunkt schließt die Masse bei $0$ aus, während der geschlossene Endpunkt die Masse bei $3$ enthält.

::grafico{xmin=-0.7 xmax=3.8 ymin=-0.09 ymax=0.66 nomi="x,p_X(x)" legenda=0 linee="0,0 0,0.125;1,0 1,0.375;3,0 3,0.5" punti="0,0.125,pieno;1,0.375,pieno;3,0.5,pieno" etichette="0.16,0.17,⅛;1.16,0.42,⅜;3.13,0.545,½" titolo="Die Wahrscheinlichkeitsmassen bei 1 und 3 tragen zur Intervallwahrscheinlichkeit bei. Die Masse bei 0 ist ausgeschlossen."}
:::

:::attenzione
Eine Tabelle mit Zahlen, die auf $1$ erhöht werden, ist nur dann eine Massenfunktion, wenn jede Zahl nicht negativ ist. Die Zahlen $-\dfrac14$, $\dfrac12$, und $\dfrac34$ Summe zu $1$, aber die erste ist negativ und daher keine Wahrscheinlichkeit.

Wenn die Massen von einem Parameter abhängen, muss auch das Zeichen jeder einzelnen Masse überprüft werden. Die Massen $\dfrac{1+c}{2}$ und $\dfrac{1-c}{2}$ betragen $1$ für jeden $c$, aber beide sind nur für $-1\le c\le1$ nicht negativ.
:::

## Verteilungsfunktion und Sprünge

:::definizione{#ripartizione-discreta titolo="Verteilungsfunktion"}
Für die Zahl $X$ der Köpfe in zwei Wölfe beträgt die Wahrscheinlichkeit höchstens einen Kopf $P(X\le1)=\dfrac14+\dfrac12=\dfrac34$. Auch $P(X\le1{,}5)=\dfrac34$, weil es zwischen $1$ und $1{,}5$ keine möglichen Werte gibt.

Die **Verteilungsfunktion** von $X$ ist $F_X(t)=P(X\le t)$, wobei $t$ eine beliebige reale Schwelle ist. Es wird durch Hinzufügen der Massen der Werte, die nicht die Schwelle überschreiten, erhalten. Außerdem ist für jedes $a<b$ das Ereignis $\{X\le b\}$ die Vereinigung der beiden disjoint Ereignisse $\{X\le a\}$ und $\{a<X\le b\}$, also ist die Wahrscheinlichkeit eines Intervalls die Differenz von zwei Werten der kumulativen Verteilungsfunktion:
$$
F_X(t)=\sum_{\substack{x\in S_X\\x\le t}}p_X(x),
\qquad P(a<X\le b)=F_X(b)-F_X(a).
$$

Die Funktion ist nicht abzunehmen, da mit $t$ erhöht, Werte mit nichtnegativer Masse hinzugefügt werden. Der Wert, den die Funktion kurz vor $t$, also der linken Grenze, nimmt, wird $F_X(t^-)$ geschrieben und entspricht der Wahrscheinlichkeit $P(X<t)$ der Werte, die streng unter $t$ liegen. Dann gilt
$$
p_X(t)=F_X(t)-F_X(t^-),
$$
Das heißt, die Masse bei $t$ ist die Höhe des Sprungs der kumulativen Verteilungsfunktion bei $t$. Alle Massen können daher von der kumulativen Verteilungsfunktion zurückgewonnen werden; tatsächlich werden in Tabellen der häufigsten Verteilungen die Werte von $F_X$ aufgeführt.
:::

:::esempio{titolo="Ablesen einer Verteilungsfunktion"}
$X$ sei die Anzahl der über einen kurzen Zeitraum beobachteten Anfragen, wobei $\dfrac14$, $\dfrac12$ und $\dfrac14$ bei $0$, $1$ bzw. $2$ Massen zu beobachten seien. Die Verteilungsfunktion entspricht $0$ unter $0$, $\dfrac14$ von $0$ inklusive bis $1$ exklusiv, $\dfrac34$ von $1$ inklusive bis $2$ exklusiv und $1$ von $2$ weiter. Insbesondere $F_X(1)=\dfrac34$, weil die Masse bei $1$ bereits enthalten ist. $F_X(1^-)=\dfrac14$. Der Sprung zwischen den beiden Ebenen ist $\dfrac34-\dfrac14=\dfrac12$, gleich $P(X=1)$.

::grafico{linee="-1,0 0,0;0,0.25 1,0.25;1,0.75 2,0.75;2,1 3.2,1" punti="0,0,vuoto;0,0.25,pieno;1,0.25,vuoto;1,0.75,pieno;2,0.75,vuoto;2,1,pieno" xmin=-1 xmax=3.2 ymin=-0.15 ymax=1.2 nomi="t,F_X(t)" etichette="-0.25,0.25,¼;0.7,0.75,¾" legenda=0 titolo="Verteilungsfunktion mit Sprüngen bei 0, 1 und 2"}

Die Wahrscheinlichkeit $P(1<X\le 2)$ ist $F_X(2)-F_X(1)=1-\dfrac34=\dfrac14$. Einschließlich des unteren Endpunkts ergibt $P(1\le X\le 2)=F_X(2)-F_X(1^-)=1-\dfrac14=\dfrac34$. Der Unterschied zwischen den beiden Antworten ist die Masse bei $1$.
:::

## Erwartungswert, Varianz und Transformationen

:::definizione{#momenti titolo="Momente einer diskreten Variablen"}
Für die Zahl $X$ der Köpfe in zwei Wölfen ist der Mittelwert der Werte $0$, $1$, $2$, gewichtet durch ihre Wahrscheinlichkeiten,
$$
0\cdot\frac14+1\cdot\frac12+2\cdot\frac14=1.
$$
Dies ist der gewichtete Mittelwert von Kapitel 2, wobei die Wahrscheinlichkeiten anstelle relativer Häufigkeiten liegen.

Der **Erwartungswert** $E[X]$, auch als Mittelwert von $X$ bezeichnet, ist dieser gewichtete Mittelwert:
$$
E[X]=\sum_{x\in S_X}x\,p_X(x).
$$
Wenn den Träger unendlich ist, ist die Summe eine Reihe, und der Erwartungswert wird nur definiert, wenn die Serie absolut konvergiert, das heißt, wenn $\sum_{x\in S_X}|x|p_X(x)<\infty$. Wenn $X$ keine negativen Werte nimmt und die Serie auseinander geht, setzt man $E[X]=+\infty$.

Für eine Funktion $g$ wird der Erwartungswert $g(X)$ aus der Tabelle für $X$ berechnet, indem jeder Wert $x$ durch $g(x)$ ersetzt wird:
$$
E[g(X)]=\sum_{x\in S_X}g(x)\,p_X(x),
$$
wenn die Summe absolut zusammenläuft. Mit $g(x)=x^2$ ergibt dies $E[X^2]$; für die beiden Münzen $E[X^2]=0^2\cdot\dfrac14+1^2\cdot\dfrac12+2^2\cdot\dfrac14=\dfrac32$, die sich von $(E[X])^2=1$ unterscheidet. Die Nummer $E[X^k]$ wird als Moment der Ordnung $k$ bezeichnet; $E[X]$ ist der erste Moment und $E[X^2]$ der zweite.

Mit $g(x)=a+bx$ ergibt die vorherige Formel $E[a+bX]=a\sum_{x}p_X(x)+b\sum_{x}x\,p_X(x)=a+bE[X]$, weil die Massen $1$ betragen. Außerdem werden für zwei zufällige Variablen $X$ und $Y$ mit endlichen Erwartungswerten
$$
E[X+Y]=E[X]+E[Y],
$$
Auch wenn $X$ und $Y$ voneinander abhängen, ist das Ergebnis in Kapitel 7 nachgewiesen. Für die Summe der Ergebnisse von zwei Würfeln, zum Beispiel, $E[X+Y]=3{,}5+3{,}5=7$, weil jeder Würfel hat Durchschnitt $\dfrac{1+2+\cdots+6}{6}=3{,}5$. Diese Eigenschaft wird **Linearität** der Erwartung genannt.

Let $\mu=E[X]$; der griechische Buchstabe $\mu$ wird mu gelesen. Die Abweichungen von $X$ von ihrem Mittelwert betragen $X-\mu$. Wenn $E[X^2]<\infty$, die **varianz** von $X$ der Mittelwert der Quadratabweichungen ist:
$$
\operatorname{Var}(X)=E[(X-\mu)^2]=E[X^2]-\mu^2.
$$
Der zweite Ausdruck folgt durch Erweiterung des Quadrats, $(X-\mu)^2=X^2-2\mu X+\mu^2$, und Anwendung Linearität: $E[X^2]-2\mu E[X]+\mu^2=E[X^2]-\mu^2$. Für die beiden Münzen sind die Abweichungen $-1$, $0$, $1$, also $\operatorname{Var}(X)=1\cdot\dfrac14+0\cdot\dfrac12+1\cdot\dfrac14=\dfrac12$, und die zweite Formel gibt $\dfrac32-1=\dfrac12$. Die Quadratwurzel der Varianz wird Standardabweichung genannt und hat die gleichen Einheiten wie $X$; sie gibt an, wie weit die Werte von $X$ typischerweise vom Mittelwert liegen.

Zwei zufällige Variablen $X$ und $Y$ sind unabhängig, wenn für jedes Paar von Werten $x$ und $y$ die Ereignisse $\{X=x\}$ und $\{Y=y\}$ im Sinne von Kapitel 4, d. h. $P(X=x,\,Y=y)=P(X=x)\,P(Y=y)$, unabhängig sind, wobei das Komma bedeutet, dass beide Ereignisse auftreten. Die Ergebnisse von zwei separaten Würfeln sind unabhängig. Mehrere zufällige Variablen $X_1,\ldots,X_n$ sind unabhängig, wenn sich bei jeder Wahl der Werte $x_1,\ldots,x_n$ die Ereignisse $\{X_1=x_1\},\ldots,\{X_n=x_n\}$ gegenseitig unabhängig sind (Kapitel 4). Bei unabhängigen Zufallsvariablen mit endlichen Varianzen ist die Varianz der Summe die Summe der Varianzen, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$; auch dies wird in Kapitel 7 nachgewiesen.
:::

:::esempio{titolo="Erwartungswert eines Gewinns"}
Ein Preis $X$ ist $0\,\mathrm{EUR}$ mit Wahrscheinlichkeit $\dfrac12$, $4\,\mathrm{EUR}$ mit Wahrscheinlichkeit $\dfrac14$ und $8\,\mathrm{EUR}$ $\dfrac14$. In Euro bekommt man
$$
\begin{aligned}
E[X]&=0\cdot\frac12+4\cdot\frac14+8\cdot\frac14=3,\\[6pt]
E[X^2]&=0^2\cdot\frac12+4^2\cdot\frac14+8^2\cdot\frac14=20,\\[6pt]
\operatorname{Var}(X)&=20-3^2=11.
\end{aligned}
$$
Der Mittelwert ist $3\,\mathrm{EUR}$, obwohl der eigentliche Preis nur die drei angegebenen Beträge nimmt. Die Varianz beträgt $11\,\mathrm{EUR}^2$ und die Standardabweichung $\sqrt{11}\approx3{,}32\,\mathrm{EUR}$. Mit einem Ticket kostet $3\,\mathrm{EUR}$ der Nettogewinn ist $X-3$, und durch Linearität der erwartete Nettogewinn ist $E[X]-3=0$. Der Gewinn aus einem einzigen Spiel ist stattdessen $-3$, $1$, oder $5\,\mathrm{EUR}$, je nach Ergebnis.

::grafico{xmin=-0.8 xmax=9.3 ymin=-0.07 ymax=0.66 nomi="x,p_X(x)" legenda=0 linee="0,0 0,0.5;4,0 4,0.25;8,0 8,0.25" punti="0,0.5,pieno;4,0.25,pieno;8,0.25,pieno" segmenti="3,0,3,0.56" etichette="3,0.61,E[X] = 3;0.35,0.54,½;4.35,0.29,¼;8.35,0.29,¼" titolo="Wahrscheinlichkeitsmassen des Gewinns in Euro. Der Mittelwert $E[X]=3$ liegt zwischen den möglichen Werten $0$ und $4$ und wird von $X$ nicht angenommen."}
:::

::::teorema{#momenti-affini titolo="Momente einer affinen Transformation"}
Wenn die Preise im vorherigen Beispiel verdoppelt und $1\,\mathrm{EUR}$ hinzugefügt werden, ist der neue Preis $Y=1+2X$ wert $1$, $9$ und $17\,\mathrm{EUR}$ mit Wahrscheinlichkeiten $\dfrac12$, $\dfrac14$ und $\dfrac14$. Direkte Berechnung ergibt $E[Y]=7=1+2\cdot3$ und $E[Y^2]=93$, also $\operatorname{Var}(Y)=93-49=44=2^2\cdot11$. Die hinzugefügte Konstante ändert die Varianz nicht, während der Faktor $2$ sie um $4$ multipliziert.

Im Allgemeinen, $Y=a+bX$, wo $a,b\in\mathbb R$. Wenn $X$ einen endlichen Mittelwert hat, $E[Y]=a+bE[X]$. Wenn sein zweiter Moment auch endlich ist, $\operatorname{Var}(Y)=b^2\operatorname{Var}(X)$.

:::dimostrazione
Die Formel für das Mittel ist Linearität der Erwartung. Die Abweichung von $Y$ von ihrem Mittelwert ist daher
$$
Y-E[Y]=a+bX-a-bE[X]=b(X-E[X]).
$$
Squaring gibt $(Y-E[Y])^2=b^2(X-E[X])^2$. Die Annahme der Erwartungswerte und die Bewegung der Konstante $b^2$ nach außen durch Linearität ergibt $\operatorname{Var}(Y)=b^2\operatorname{Var}(X)$.
:::

Die Verdoppelung der Preise verdoppelt daher die Standardabweichung, die die Quadratwurzel der Varianz ist. Mit $a=0$ und $b=-1$ erhalten wir $\operatorname{Var}(-X)=\operatorname{Var}(X)$. Wenn $X$ und $Y$ unabhängig sind, so sind $X$ und $-Y$ und $\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$; mit den Varianzen $1$ und $4$ hat der Unterschied eine Varianz $5$.
::::

## Bernoulli-Versuche und binomialverteilte Anzahl

:::definizione{#bernoulli titolo="Indikatorvariable und Bernoulli-Verteilung"}
Wenn eine Würfel rollt, die zufällige Variable, die $1$ entspricht, wenn ein $6$ kommt und $0$ sonst den Wert $1$ mit Wahrscheinlichkeit $\dfrac16$ und den Wert $0$ mit Wahrscheinlichkeit $\dfrac56$ nimmt.

Bei einem Ereignis $A$ mit Wahrscheinlichkeit $p$ ist der **Indikator** $I_A$ die zufällige Variable, die $1$ entspricht, wenn $A$ auftritt und $0$, ansonsten; es ist derselbe Indikator, der verwendet wird, um Daten in Kapitel 1 zu zählen. Dann hat $I_A$ die **Bernoulli**-Distribution mit Parameter $p$, wo $0\le p\le 1$ geschrieben $I_A\sim\operatorname{Bernoulli}(p)$. Der Erwartungswert beträgt $E[I_A]=1\cdot p+0\cdot(1-p)=p$. Da $0^2=0$ und $1^2=1$, ist es $I_A^2=I_A$, dann $E[I_A^2]=p$ und
$$
E[I_A]=p,\qquad
\operatorname{Var}(I_A)=p-p^2=p(1-p).
$$
Für das Ereignis „Augenzahl $6$“ beim Würfeln gilt $E[I_A]=\dfrac16$ und $\operatorname{Var}(I_A)=\dfrac5{36}$.

Indikatoren geben eine Zählung als Summe an. Wenn $A_i$ das Ereignis ist, das Einheit $i$ eine Inspektion passiert, ist die Anzahl der Einheiten, die passieren $I_{A_1}+\cdots+I_{A_n}$: mit drei Einheiten und Ergebnisse passieren, scheitern, passieren, ist die Summe $1+0+1=2$. Durch Linearität ist die erwartete Anzahl der Einheiten, die passieren, $P(A_1)+\cdots+P(A_n)$; diese Berechnung gibt den Mittelwert der binomialen und hypergeometrischen Verteilungen.
:::

::::teorema{#binomiale titolo="Binomialverteilung"}
Dreimal würfelt man eine Mutter und zählt die Zahl von $6$. Genau eine $6$ ergibt sich aus drei Sequenzen, je nachdem, ob die $6$ auf die erste, zweite oder dritte Rolle kommt. Durch die Unabhängigkeit der Rollen hat jede Sequenz Wahrscheinlichkeit $\dfrac16\left(\dfrac56\right)^2=\dfrac{25}{216}$, so dass die Wahrscheinlichkeit von genau einem $6$ $3\cdot\dfrac{25}{216}=\dfrac{25}{72}$ ist.

Jede Wiederholung des Experiments wird als Versuch bezeichnet, und das Ergebnis wird gezählt (hier wird die $6$) als Erfolg bezeichnet. Im Allgemeinen führen $n\ge 1$ unabhängige Versuche durch, d. h. Versuche, deren Ergebnisse im Sinne von Kapitel 4 voneinander unabhängig sind, wobei jeweils die gleiche Erfolgswahrscheinlichkeit $p$ zu berücksichtigen ist. Die Zahl $X$ der Erfolge hat die **binomiale** Verteilung mit den Parametern $n$ und $p$, geschrieben $X\sim\operatorname{Bin}(n,p)$. für $0<p<1$,
$$
P(X=k)=\binom nk p^k(1-p)^{n-k},
\qquad k=0,\ldots,n,
$$
wobei $\binom nk$ der binomiale Koeffizient von Kapitel 3, d. h. die Anzahl der Möglichkeiten zur Auswahl von $k$ Objekten aus $n$ ist. Sein Mittelwert ist $np$ und seine Varianz ist $np(1-p)$. Wenn $p=0$ oder $p=1$, die Zahl konstant ist, entspricht $0$ bzw. $n$, und die Mittelwert- und Varianzformeln halten noch. Für die drei Rollen der Stanze ist der Mittelwert $3\cdot\dfrac16=\dfrac12$.

:::dimostrazione
Befestigen Sie die $k$ Positionen der erfolgreichen Versuche. Durch Unabhängigkeit hat die Sequenz mit Erfolgen in diesen Positionen und Misserfolgen anderswo Wahrscheinlichkeit $p^k(1-p)^{n-k}$. Es gibt $\binom nk$ Wahlmöglichkeiten von Positionen, und sie geben verschiedene Sequenzen, das heißt, disjoint Ereignisse, also die Masse ist die Anzahl der Wahlmöglichkeiten mal die Wahrscheinlichkeit von jedem.

$I_i$ sei der Indikator für den Erfolg in der Studie $i$, für $i=1,\ldots,n$. Dann $X=I_1+\cdots+I_n$, und jedes $I_i$ ist Bernoulli mit dem Parameter $p$. Durch Linearität der Erwartung, $E[X]=p+\cdots+p=np$. Die Indikatoren sind unabhängig, weil die Versuche sind; für unabhängige Zufallsvariablen ist die Varianz der Summe die Summe der Varianzen, also $\operatorname{Var}(X)=n\,p(1-p)$.
:::

In Kapitel 8 wird der Anteil der Erfolge $\dfrac Xn$ zur Schätzung $p$ herangezogen, wenn er unbekannt ist.
::::

:::esempio{titolo="Vom Schwellenereignis zum Gegenereignis"}
Vier faire Würfel werden unabhängig geworfen, und $X$ ist die Zahl der $6$er. Jede Studie gelingt mit Wahrscheinlichkeit $\dfrac16$, also $X\sim\operatorname{Bin}\left(4,\dfrac16\right)$. Das Ereignis, das mindestens ein $6$ erscheint, ist die Ergänzung aller Versuche, die fehlschlagen, so
$$
P(X\ge 1)=1-P(X=0)=1-\left(\frac56\right)^4.
$$
Numerisch $P(X=0)=\dfrac{625}{1296}$, also $P(X\ge1)=\dfrac{671}{1296}\approx0{,}518$.

Für das Ereignis $X\ge2$ ist die Ergänzung $X\le1$, die die beiden Werte $0$ und $1$ enthält. Sie nehmen sich also von $1$ die beiden Massen $P(X=0)$ und $P(X=1)=4\cdot\dfrac16\left(\dfrac56\right)^3=\dfrac{500}{1296}$, und Sie erhalten $P(X\ge2)=\dfrac{171}{1296}\approx0{,}132$.

::grafico{xmin=-0.7 xmax=4.8 ymin=-0.06 ymax=0.6 nomi="k,P(X = k)" legenda=0 linee="0,0 0,0.482253;1,0 1,0.385802;2,0 2,0.115741;3,0 3,0.015432;4,0 4,0.000772" punti="0,0.482253,pieno;1,0.385802,pieno;2,0.115741,pieno;3,0.015432,pieno;4,0.000772,pieno" segmenti="0.5,0,0.5,0.52" etichette="2.4,0.47,X ≥ 1" titolo="Wahrscheinlichkeitsmassen von $\operatorname{Bin}\left(4,\dfrac16\right)$. Rechts der Linie liegen die Anzahlen zum Ereignis „mindestens ein $6$“, links die zum Gegenereignis."}
:::

:::attenzione
Die binomiale Formel gilt nur, wenn jede Prüfung die gleiche Erfolgswahrscheinlichkeit hat. Wenn zwei unabhängige Versuche Wahrscheinlichkeiten $\dfrac14$ und $\dfrac34$ haben, ist die Wahrscheinlichkeit zweier Erfolge $\dfrac14\cdot\dfrac34=\dfrac{3}{16}$ und die mittlere Anzahl der Erfolge $\dfrac14+\dfrac34=1$. Eine $\operatorname{Bin}\left(2,\dfrac12\right)$ hat den gleichen Durchschnitt, das ist $1$, aber wahrscheinlich $\dfrac14$ von zwei Erfolgen. Zwei Zählungen mit demselben Mittelwert haben daher in diesem Fall unterschiedliche Verteilungen.
:::

## Geometrische Verteilung und Wartezeit bis zu mehreren Erfolgen

:::definizione{#geometrica titolo="Geometrische Verteilung"}
Er wirft eine Mutter, bis $6$ rauskommt. Die erste $6$ kommt auf die dritte Rolle mit Wahrscheinlichkeit $\left(\dfrac56\right)^2\dfrac16=\dfrac{25}{216}$, weil die ersten beiden Rollen scheitern und die dritte erfolgreich ist. Es kommt nach der zweiten Rolle mit Wahrscheinlichkeit $\left(\dfrac56\right)^2=\dfrac{25}{36}$, weil es genug ist, dass die ersten beiden Rollen scheitern.

Im Allgemeinen wiederholen unabhängige Versuche mit konstanter Erfolg Wahrscheinlichkeit $p$, wo $0<p<1$. $T$ sei die Zahl der Studie, auf der der erste Erfolg eintritt, wobei dieser Versuch gezählt wird; $T$ wird die Wartezeit für den ersten Erfolg genannt und hat die **geometrische** Verteilung mit Parameter $p$. Einstellung $q=1-p$ gibt
$$
P(T=k)=q^{k-1}p,\quad k=1,2,\ldots,
\qquad P(T>m)=q^m,\quad m=0,1,\ldots.
$$
Die Ereignis $T=k$ erfordert $k-1$ Ausfälle, gefolgt von einem Erfolg. Das Ereignis $T>m$ erfordert stattdessen alle ersten $m$ Versuche zum Scheitern. Die Wahrscheinlichkeit $P(T>m)$ wird als **tail** der Verteilung jenseits von $m$ bezeichnet, weil sie die Summe der Massen aller Werte größer als $m$ ist.

Die mittlere ist $E[T]=\dfrac1p$ und die Varianz ist $\operatorname{Var}(T)=\dfrac{1-p}{p^2}$; für die Würfel kommt die erste $6$ im Durchschnitt auf der sechsten Rolle. In dem Fall $p=1$, ausgeschlossen von der Hypothese, gelingt jede Prüfung, so $T=1$ mit Sicherheit, und die Formeln geben immer noch $E[T]=1$ und $\operatorname{Var}(T)=0$. Die zufällige Variable $T-1$ zählt nur die Ausfälle vor dem ersten Erfolg und beginnt bei $0$.
:::

:::osservazione
Die Formeln für den Mittelwert und die Varianz der geometrischen Verteilung folgen aus den Randbereichen. Wenn $T$ $k$ entspricht, sind die Ereignisse $\{T>m\}$, die auftreten, jene mit $m=0,1,\ldots,k-1$, das heißt, genau $k$ von ihnen. $T$ ist daher die Summe der Indikatoren der Ereignisse $\{T>m\}$, für $m=0,1,2,\ldots$, und ihr Erwartungswert ist die Summe der Verteilungsrandschwänze:
$$
E[T]=\sum_{m=0}^{\infty}P(T>m)=\sum_{m=0}^{\infty}q^m=\frac{1}{1-q}=\frac1p.
$$
Die Summe hat unendlich viele Begriffe; der Austausch von Erwartung und Summe ist zulässig, weil die Begriffe nicht negativ sind.

Für die Varianz wird dieselbe Idee auf $T(T-1)$ angewandt. Wenn $T=k$, dann $k(k-1)=2\,(0+1+\cdots+(k-1))=2\sum_{m=0}^{k-1}m$, so $T(T-1)$ ist die Summe der Zahlen $2m$ für die $T>m$, und
$$
E[T(T-1)]=2\sum_{m\ge0}m\,P(T>m)=2\sum_{m\ge0}m\,q^m.
$$
Sowohl $S=\sum_{m\ge0}m\,q^m$. Die Multiplikation um $q$ ergibt $qS=\sum_{m\ge0}m\,q^{m+1}=\sum_{m\ge1}(m-1)q^m$, also $S-qS=\sum_{m\ge1}q^m=\dfrac{q}{1-q}$. Da $1-q=p$ folgt es diesen $S=\dfrac{q}{p^2}$ und $E[T(T-1)]=\dfrac{2q}{p^2}$. Dann gilt
$$
E[T^2]=E[T(T-1)]+E[T]=\frac{2q}{p^2}+\frac1p,
\qquad
\operatorname{Var}(T)=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac{2q+p-1}{p^2}=\frac{q}{p^2},
$$
weil $p-1=-q$.
:::

:::esempio{titolo="Punkt- und Randwahrscheinlichkeit"}
$T$ sei die Nummer des ersten Erfolgsversuchs, mit $p=\dfrac14$. Die Wahrscheinlichkeit, dass der erste Erfolg auf die vierte Prüfung fällt, ist $\left(\dfrac34\right)^3\dfrac14=\dfrac{27}{256}\approx0{,}105$. Die Wahrscheinlichkeit, dass er nach der vierten Prüfung fällt, ist der Verteilungsrand $\left(\dfrac34\right)^4=\dfrac{81}{256}\approx0{,}316$. Der vierte Versuch gelingt in der ersten Berechnung und scheitert in der zweiten. Für einen Erfolg im vierten Versuch gibt die Ergänzung $1-\left(\dfrac34\right)^4=\dfrac{175}{256}$.

::grafico{xmin=-0.6 xmax=9.5 ymin=-0.035 ymax=0.31 nomi="k,P(T = k)" legenda=0 linee="1,0 1,0.25;2,0 2,0.1875;3,0 3,0.140625;4,0 4,0.105469;5,0 5,0.079102;6,0 6,0.059326;7,0 7,0.044495;8,0 8,0.033371" punti="1,0.25,pieno;2,0.1875,pieno;3,0.140625,pieno;4,0.105469,pieno;5,0.079102,pieno;6,0.059326,pieno;7,0.044495,pieno;8,0.033371,pieno" segmenti="4.5,0,4.5,0.27" etichette="2.5,0.29,T ≤ 4;6.7,0.29,T > 4" titolo="Erste acht Wahrscheinlichkeitsmassen der geometrischen Verteilung mit $p=\dfrac14$. Die unendliche Summe der Massen rechts der Linie beträgt $\left(\dfrac34\right)^4$."}
:::

::::teorema{#geometrica-memoria titolo="Gedächtnislosigkeit"}
Er wirft eine Mutter, bis $6$ herauskommt, und die ersten drei Werfe haben nicht $6$ gegeben. Da die Rollen unabhängig sind, ist die Wahrscheinlichkeit, dass die beiden nächsten Rollen auch keine $6$ produzieren, $\left(\dfrac56\right)^2$, die gleiche wie die Wahrscheinlichkeit am Anfang der ersten beiden Rollen.

Im Allgemeinen, lassen $T$ haben eine geometrische Verteilung mit $0<p<1$. Für ganze Zahlen $m,k\ge 0$, $P(T>m+k\mid T>m)=P(T>k)$. Die Wahrscheinlichkeit, noch mehr als $k$ Tests zu warten, da man weiß, dass die ersten $m$ gescheitert sind, ist die gleiche wie vor dem Start.

:::dimostrazione
Nach Definition der bedingten Wahrscheinlichkeit (Kapitel 4), $P(T>m+k\mid T>m)=\dfrac{P(\{T>m+k\}\cap\{T>m\})}{P(T>m)}$, mit $P(T>m)=q^m>0$. Wenn die ersten $m+k$ Versuche fehlgeschlagen sind, ist auch die erste $m$ gescheitert, also ist $\{T>m+k\}$ in $\{T>m\}$ enthalten und der Schnittpunkt $\{T>m+k\}$. Man erhält
$$
P(T>m+k\mid T>m)
=\frac{P(T>m+k)}{P(T>m)}
=\frac{q^{m+k}}{q^m}=q^k.
$$
:::

Die Exponentialverteilung von Kapitel 6 hat dieselbe Eigenschaft für kontinuierlich gemessene Wartezeiten.
::::

:::definizione{#binomiale-negativa titolo="Wartezeit bis zum r-ten Erfolg"}
Er wirft eine Mutter, bis zwei $6$ rauskommen. Die zweite $6$ kommt auf die vierte Rolle, wenn die ersten drei Rollen genau eine $6$ in einer von $\binom31=3$ Positionen enthalten, und die vierte Rolle eine $6$; die Wahrscheinlichkeit ist $3\left(\dfrac16\right)^2\left(\dfrac56\right)^2=\dfrac{25}{432}$.

Im Allgemeinen, lassen $T_r$ die Zahl der Studie, auf der die $r$th Erfolg auftritt, mit $r\ge1$ festgelegt. Unter den gleichen Bedingungen wie bei der geometrischen Verteilung hat $T_r$ eine **negative binomiale** Verteilung. für $k\ge r$,
$$
P(T_r=k)=\binom{k-1}{r-1}p^r(1-p)^{k-r}.
$$
In den ersten $k-1$ Tests müssen genau $r-1$ Erfolge auftreten, und die letzte muss erfolgreich sein.

Die Anzahl der Versuche $T_r$ ist die Summe von $r$ Wartezeiten: die Versuche bis zum ersten Erfolg, dann die vom ersten bis zum zweiten Erfolg, usw. Die Versuche sind unabhängig und haben die gleiche Wahrscheinlichkeit $p$, so dass jede Wartezeit geometrisch mit Parameter $p$ und Mittelwert $\dfrac1p$ ist. Durch Linearität der Erwartung, $E[T_r]=\dfrac rp$; für zwei $6$er mit einem Stempel werden im Durchschnitt $12$ Rollen benötigt. Wenn $r=1$, reduziert sich dies auf die geometrische Verteilung.
:::

## Poisson-Verteilung

:::definizione{#poisson titolo="Poisson-Verteilung"}
Anrufe an eine Schalttafel kommen jeweils einzeln an, und ihre Anzahl in einer Stunde hat kein festgelegtes Maximum. Zählungen dieser Art werden durch die Poisson-Distribution beschrieben.

Die **Poisson-Verteilung** mit Parameter $\lambda>0$ (der griechische Buchstabe $\lambda$ wird Lambda gelesen) weist den Zählungen $k=0,1,2,\ldots$ die Massen zu
$$
P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}.
$$
Es wird $X\sim\operatorname{Pois}(\lambda)$ geschrieben. Da die exponentielle Serie $\sum_{k\ge 0}\dfrac{\lambda^k}{k!}=e^\lambda$ ergibt, werden die Massen auf $e^{-\lambda}e^{\lambda}=1$ summiert. Auch $E[X]=\operatorname{Var}(X)=\lambda$, also der Parameter $\lambda$ ist die mittlere Anzahl der Eintreffen im betrachteten Intervall. Mit $\lambda=2$ zum Beispiel ist die Wahrscheinlichkeit, dass keine Ankunft $e^{-2}\approx0{,}135$.

Das Verhältnis von zwei aufeinander folgenden Massen beträgt $\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{\lambda}{k+1}$, so dass die Massen bis $k+1<\lambda$ zunehmen und dann abnehmen; wenn $\lambda$ eine ganze Zahl ist, haben die Werte $\lambda-1$ und $\lambda$ die gleiche Masse, die größte. Die Parameter Poisson $np$ zeige die Binom $\operatorname{Bin}(n,p)$, wenn die Tests viele und $p$ klein sind, z.B. $n=100$ und $p=0{,}02$; nur Poisson weist jedoch positive Masse auf die Zählungen größer als $n$ zu.

Ein **gleicher Poisson-Prozess** mit einer Intensität von $r$ ist ein Muster von Ankünften, die jeweils nacheinander stattfinden, mit zwei Eigenschaften.

- Die Anzahl der Eintreffen in einem Intervall von Länge $t$ hat eine Poisson-Distribution mit Parameter $rt$.
- Die Anzahl der Eintreffen in disjoint Intervallen, d.h. Intervalle ohne Dehnung sind unabhängig.

Der Preis $r$ ist also die mittlere Anzahl der Ankünfte pro Einheit Zeit, und $r$ und $t$ müssen die gleiche Zeiteinheit verwenden. Durch die zweite Eigenschaft, zu wissen, wie viele Ankünfte in einer Stunde stattgefunden hat, ändert nicht die Verteilung der Anzahl der Ankünfte in der nächsten Stunde.
:::

:::esempio{titolo="Änderung der Beobachtungsdauer"}
Anfragen an einen Server kommen nach einem homogenen Poisson-Prozess mit Rate $6$ Ankunft pro Stunde. In $20\,\mathrm{min}$ oder $\dfrac13\,\mathrm{h}$ ist der Parameter $6\cdot\dfrac13=2$. Wenn $X$ die Zahl in diesen zwanzig Minuten ist,
$$
P(X\le 1)=P(X=0)+P(X=1)=e^{-2}+2e^{-2}=3e^{-2}\approx0{,}406.
$$
Die Zählung von mindestens zwei ist das ergänzende Ereignis und hat $1-3e^{-2}\approx0{,}594$ Wahrscheinlichkeit.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.045 ymax=0.37 nomi="k,p_X(k)" legenda=0 linee="0,0 0,0.135335;1,0 1,0.270671;2,0 2,0.270671;3,0 3,0.180447;4,0 4,0.090224;5,0 5,0.036089" punti="0,0.135335,pieno;1,0.270671,pieno;2,0.270671,pieno;3,0.180447,pieno;4,0.090224,pieno;5,0.036089,pieno" segmenti="1.5,0,1.5,0.3" etichette="0.67,0.327,fino a 1;3.5,0.327,da 2 in poi" titolo="Erste sechs Werte der Poisson-Wahrscheinlichkeitsfunktion mit Parameter 2. Die Linie trennt die beiden Summanden von den Massen des Gegenereignisses."}
:::

:::osservazione
Das Verhältnis $P(X=k+1)=\dfrac{\lambda}{k+1}P(X=k)$ ergibt sich aus dem Verhältnis der beiden Massen, seit $\lambda^{k+1}=\lambda\cdot\lambda^k$ und $(k+1)!=(k+1)\,k!$. Ab $P(X=0)=e^{-\lambda}$ und jedes Mal mit $\dfrac{\lambda}{k+1}$ multiplizieren produziert alle Massen.

Wenn $\lambda=3$, das Verhältnis $3$ für $k=0$ und $\dfrac32$ für $k=1$ ist, so steigen die Massen von $0$ auf $2$ an. Für $k=2$ ist das Verhältnis $1$, also $P(X=2)=P(X=3)=\dfrac92e^{-3}\approx0{,}224$. Für $k\ge3$ ist das Verhältnis weniger als $1$ und die Massen sinken. $P(X=2)$ und $P(X=3)$ sind daher die beiden größten Massen.
:::

:::osservazione
Für $n=100$ und $p=0{,}02$ die genaue Wahrscheinlichkeit von Null Erfolgen ist $0{,}98^{100}\approx0{,}1326$, während die Poison Parameter $np=2$ gibt $e^{-2}\approx0{,}1353$.

Fix $\lambda>0$ und setzen $p_n=\dfrac{\lambda}{n}$, so dass die mittlere $np_n=\lambda$ bleibt die gleiche wie $n$ wächst. Für jedes feststehende $k$ konvergiert die binomiale Masse bei $k$ mit der Poisson-Masse als $n\to\infty$, da ihre beiden Faktoren diese Grenzwerte haben:
$$
\binom nk\left(\frac{\lambda}{n}\right)^k=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda^k}{k!}\longrightarrow\frac{\lambda^k}{k!},
\qquad
\left(1-\frac{\lambda}{n}\right)^{n-k}\longrightarrow e^{-\lambda}.
$$
Die erste Grenze gilt, weil jedes der $k$ Verhältnisse $\dfrac nn,\dfrac{n-1}n,\ldots$ auf $1$ tendiert; die zweite ist die Standardgrenze für das Exponential.

Für Zählungen von $0$ zu $5$ Die Massen der beiden Gesetze unterscheiden sich weniger als $0{,}003$, aber die Träger bleiben unterschiedlich, weil die binomial mit $n=100$ unterstützt $\{0,1,\ldots,100\}$, während Poisson hat als Träger alle natürlichen Zahlen.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.035 ymax=0.33 nomi="k,massa" legenda=0 linee="-0.1,0 -0.1,0.13262;0.9,0 0.9,0.270652;1.9,0 1.9,0.273414;2.9,0 2.9,0.182276;3.9,0 3.9,0.090208;4.9,0 4.9,0.035347" punti="-0.1,0.13262,pieno;0.9,0.270652,pieno;1.9,0.273414,pieno;2.9,0.182276,pieno;3.9,0.090208,pieno;4.9,0.035347,pieno;0.1,0.135335,vuoto;1.1,0.270671,vuoto;2.1,0.270671,vuoto;3.1,0.180447,vuoto;4.1,0.090224,vuoto;5.1,0.036089,vuoto" segmenti="0.1,0,0.1,0.135335;1.1,0,1.1,0.270671;2.1,0,2.1,0.270671;3.1,0,3.1,0.180447;4.1,0,4.1,0.090224;5.1,0,5.1,0.036089" titolo="Wahrscheinlichkeitsmassen von $\operatorname{Bin}(100;\,0{,}02)$ (durchgezogen) und der Poisson-Verteilung mit $\lambda=2$ (gestrichelt) für $k$ von $0$ bis $5$. Die Unterschiede sind kleiner als $0{,}003$."}
:::

::::teorema{#momenti-poisson titolo="Berechnung der Momente der Poisson-Verteilung"}
Lassen Sie $X$ eine Poisson-Distribution mit Parameter $\lambda>0$ haben. Der erste Moment ist $E[X]=\lambda$, und der Erwartungswert des Produkts $X(X-1)$ ist $\lambda^2$. Das Produkt $X(X-1)$ zählt die bestellten Paare unterschiedlicher Ankünfte in einer Beobachtung: bei $3$ Ankünften gibt es $3\cdot2=6$ Paare. Sein Erwartungswert gibt den zweiten Moment und damit die Varianz.

:::dimostrazione
Bei der Berechnung von $E[X]$ ist der Begriff für $k=0$ gleich Null. Für $k\ge1$, $\dfrac{k}{k!}=\dfrac{1}{(k-1)!}$; Faktor aus $\lambda$ und Verschiebung des Index durch Einstellung $j=k-1$. Man erhält
$$
E[X]=e^{-\lambda}\sum_{k=1}^{\infty}\frac{k\lambda^k}{k!}
=\lambda e^{-\lambda}\sum_{j=0}^{\infty}\frac{\lambda^j}{j!}
=\lambda e^{-\lambda}e^{\lambda}=\lambda.
$$
Bei der Berechnung von $E[X(X-1)]$ sind die Begriffe $k=0$ und $k=1$ gleich Null. Für $k\ge2$, $\dfrac{k(k-1)}{k!}=\dfrac{1}{(k-2)!}$; Faktor aus $\lambda^2$ und verschieben Sie den Index durch die Einstellung $j=k-2$, so dass die gleiche Reihe multipliziert mit $\lambda^2 e^{-\lambda}$ ergibt $\lambda^2$. Da $X^2=X(X-1)+X$ gibt Linearität $E[X^2]=\lambda^2+\lambda$ und schließlich $\operatorname{Var}(X)=E[X^2]-(E[X])^2=\lambda^2+\lambda-\lambda^2=\lambda$.
:::

Bei einer Poisson-Zählung mit mittlerem $4$ beträgt die Varianz $4$ und die Standardabweichung $\sqrt4=2$. Die Standardabweichung wird in der gleichen Einheit wie die Zählung, d. h. in der Anzahl der Ankünfte, ausgedrückt.
::::

## Stichprobenziehung ohne Zurücklegen

:::definizione{#ipergeometrica titolo="Hypergeometrische Verteilung"}
Aus einer Charge von $10$ Stück mit $3$ defekten Stücken werden $2$ Stück ohne Zurücklegen gezogen, wobei alle Paare gleichermaßen wahrscheinlich sind. Es gibt $\binom{10}2=45$ Paare; jene mit genau einer defekten Artikelnummer $\binom31\binom71=21$, weil der defekte Artikel aus $3$ und der andere aus $7$ gewählt wird. Die Wahrscheinlichkeit eines genau fehlerhaften Gegenstandes ist daher $\dfrac{21}{45}=\dfrac7{15}$, wie in den Ziehungen ohne Zurücklegen von Kapitel 3.

Im Allgemeinen enthält eine Grundgesamtheit von $N\ge1$ Einheiten $R$ Einheiten von Interesse, mit $0\le R\le N$. Es wird eine gleichmäßige Untergruppe von $n$ Einheiten mit $1\le n\le N$ gewählt, d. h. alle $\binom Nn$ Teilgruppen von $n$ Einheiten haben die gleiche Wahrscheinlichkeit. Die Anzahl $X$ der an der Stichprobe interessierten Einheiten hat eine **hypergeometrische** Verteilung. Für
$$
\max(0,n-(N-R))\le k\le\min(n,R)
$$
es gilt
$$
P(X=k)=\frac{\binom Rk\binom{N-R}{n-k}}{\binom Nn}.
$$
Wählen Sie $k$ Einheiten von Interesse aus den $R$ verfügbaren und $n-k$ Einheiten aus den anderen $N-R$. Der Nenner zählt alle gleich wahrscheinlichen Stichproben.

Die Endpunkte des Trägers stammen aus der Zusammensetzung der Grundgesamtheit. Es ist $k\le n$ und $k\le R$, also $k\le\min(n,R)$. Die anderen $n-k$ Einheiten in der Stichprobe sind höchstens $N-R$ verfügbar, also $k\ge n-(N-R)$ und $k\ge0$.
:::

:::esempio{titolo="Grenzen des Trägers und exakte Wahrscheinlichkeit"}
Ein Los enthält $7$ konforme und $3$ fehlerhafte Stücke. Ziehen Sie $8$ Artikel gleichmäßig ohne Zurücklegen, und lassen $X$ die Anzahl der defekten Artikel gezogen werden. Da nur $7$ nichtdefektive Artikel verfügbar sind, muss mindestens ein gezogener Artikel defekt sein. Da es nur $3$ defekte Artikel gibt, ist den Träger von $X$ $\{1,2,3\}$. Die Wahrscheinlichkeit, genau ein defektes Element zu zeichnen, ist
$$
P(X=1)=\frac{\binom31\binom77}{\binom{10}8}
=\frac{3}{45}=\frac1{15}.
$$
Dieses Ereignis erfordert alle sieben nicht-defektiven Gegenstände, so dass die drei günstigen Muster nur unterscheiden, in dem defekten Gegenstand gezogen wurde. Das gleiche Argument gibt $P(X=2)=P(X=3)=\dfrac{21}{45}=\dfrac7{15}$, weil $\binom32\binom76=\binom33\binom75=21$.

::grafico{xmin=-0.6 xmax=4.3 ymin=-0.06 ymax=0.6 nomi="k,P(X = k)" legenda=0 linee="1,0 1,0.066667;2,0 2,0.466667;3,0 3,0.466667" punti="1,0.066667,pieno;2,0.466667,pieno;3,0.466667,pieno" etichette="1.3,0.11,1⁄15;2.3,0.51,7⁄15;3.3,0.51,7⁄15" titolo="Anzahl defekter Teile unter $8$ Ziehungen aus $7$ einwandfreien und $3$ defekten Teilen. Der Wert $0$ hat die Wahrscheinlichkeit null, da es nur $7$ einwandfreie Teile gibt."}
:::

:::osservazione
$p=\dfrac RN$ sei der Anteil der Anteile an der Grundgesamtheit; dann $E[X]=np$. Wenn die $n$ Einheiten jeweils einzeln gezogen werden, ist die Einheit in Position $i$ ebenfalls wahrscheinlich eine der $N$ Einheiten, also eine Zinseinheit mit Wahrscheinlichkeit $p$. Die Zahl ist die Summe der $n$ Positionsindikatoren, und die Linearität der Erwartung ergibt $E[X]=np$, obwohl die Indikatoren abhängig sind. für $N>1$,
$$
\operatorname{Var}(X)=np(1-p)\frac{N-n}{N-1}.
$$
Der Faktor $\dfrac{N-n}{N-1}$ wird die endliche Populationskorrektur genannt. Wenn $n=N$, die Zahl ist immer $R$; in der Tat ist der Faktor Null und so ist die Varianz. Beim Ziehen mit Zurücklegen sind die Ziehungen unabhängig, so dass die Zahl binomial ist und seine Varianz $np(1-p)$ ist. Mit $N=10$, $R=3$ und $n=2$ ist die Varianz $0{,}42\cdot\dfrac89=\dfrac{28}{75}\approx0{,}373$ ohne Zurücklegen und $0{,}42$ mit Zurücklegen wert.
:::

::::teorema{#dipendenza-campionamento titolo="Abhängigkeit bei Stichproben aus endlichen Grundgesamtheiten"}
Aus einer Charge von $10$ Stück mit $3$ defekten Stücken werden zwei Stück ohne Zurücklegen gezogen. Der erste ist mit Wahrscheinlichkeit $\dfrac3{10}$ defekt; wenn er es ist, bleiben $2$ defekt auf $9$ Stück, so dass beide mit Wahrscheinlichkeit $\dfrac3{10}\cdot\dfrac29=\dfrac1{15}\approx0{,}067$ defekt sind. Bei unabhängiger Ziehung wäre die gleiche Wahrscheinlichkeit $\left(\dfrac3{10}\right)^2=0{,}09$.

Im allgemeinen sei $X$ die Zahl der an einer einheitlichen Stichprobe ohne Zurücklegen gezogenen Einheiten, mit $N>1$. $I_i$ sei der Indikator, dass Position $i$ eine Zinseinheit enthält. Für zwei verschiedene Positionen ist die Wahrscheinlichkeit, dass beide Indikatoren gleich $1$ sind,
$$
E[I_i I_j]=\frac{R(R-1)}{N(N-1)}.
$$
Da jeder Indikator einen Mittelwert von $p=\dfrac RN$ hat, beträgt der Unterschied zwischen dieser gemeinsamen Wahrscheinlichkeit und $p^2$ $-\dfrac{p(1-p)}{N-1}$. Die hypergeometrische Varianz $np(1-p)\dfrac{N-n}{N-1}$ folgt aus dieser Differenz.

:::dimostrazione
Durch Symmetrie der Positionen genügt es, die ersten beiden Ziehungen zu berücksichtigen. Die erste gehört mit Wahrscheinlichkeit $\dfrac RN$ zur Interessengruppe. Wenn es zu dieser Gruppe gehört und $R>0$, ist die Wahrscheinlichkeit, dass die zweite zu ihr gehört, $\dfrac{R-1}{N-1}$, da sowohl die Anzahl der Anteile und die Gesamtzahl der Einheiten um einen gesunken sind. Die Multiplikation der Wahrscheinlichkeiten gibt die Formel, die auch für $R=0$ gilt, weil beide Indikatoren dann immer Null sind. Der Unterschied zu $p^2$ ist
$$
\frac RN\cdot\frac{R-1}{N-1}-\frac RN\cdot\frac RN
=\frac RN\cdot\frac{N(R-1)-R(N-1)}{N(N-1)}
=\frac RN\cdot\frac{R-N}{N(N-1)}
=-\frac{p(1-p)}{N-1},
$$
weil $\dfrac{R-N}{N}=-(1-p)$.

Für die Varianz ist $X-np$ die Summe der Abweichungen $I_i-p$, für $i=1,\ldots,n$ und $\operatorname{Var}(X)=E[(X-np)^2]$. Die Erweiterung des Quadrats der Summe gibt $n$ individuelle Begriffe $(I_i-p)^2$ und $n(n-1)$ Produkte $(I_i-p)(I_j-p)$ für unterschiedliche Positionen, in Reihenfolge gezählt. Jeder einzelne Begriff hat einen Mittelwert von $E[(I_i-p)^2]=\operatorname{Var}(I_i)=p(1-p)$. Jedes Produkt hat
$$
E[(I_i-p)(I_j-p)]=E[I_iI_j]-p\,E[I_j]-p\,E[I_i]+p^2=E[I_iI_j]-p^2=-\frac{p(1-p)}{N-1}.
$$
Ich füge hinzu:
$$
\operatorname{Var}(X)=np(1-p)-\frac{n(n-1)p(1-p)}{N-1}=np(1-p)\left(1-\frac{n-1}{N-1}\right)=np(1-p)\frac{N-n}{N-1}.
$$
:::

Wenn $0<R<N$, ist die Abhängigkeit negativ. Nach dem Zeichnen einer Maßeinheit fällt die Wahrscheinlichkeit, einen anderen zu zeichnen (von $\dfrac3{10}$ auf $\dfrac29$ im Beispiel), während sie nach dem Zeichnen von der anderen Gruppe (bis $\dfrac39$) steigt. Diese Änderungen behalten die gleiche Wahrscheinlichkeit $p$ an jeder Position, aber machen extreme Zählungen weniger wahrscheinlich als bei unabhängigen Ziehungen mit der gleichen $p$. Im Beispiel ist neben zwei Fehlern auch kein Fehler weniger wahrscheinlich: $\dfrac7{10}\cdot\dfrac69=\dfrac7{15}\approx0{,}467$ gegenüber $0{,}7^2=0{,}49$. Wenn eine Kategorie zu wenige Einheiten für eine extreme Zählung hat, ist diese Zählung ohne Zurücklegen unmöglich, wie Null defekte Gegenstände unter $8$ aus $7$ nichtdefektiven und $3$ defekten Stücken gezogen.
::::

## Summen von Anzahlen und Wahl der Verteilung

::::teorema{#somme titolo="Summen unabhängiger Zählvariablen"}
Die Anzahl der Köpfe in drei Würfen einer Münze beträgt $\operatorname{Bin}\left(3,\dfrac12\right)$, die Zahl in fünf weiteren Würfen $\operatorname{Bin}\left(5,\dfrac12\right)$, und die Gesamtzahl ist die Anzahl der Köpfe in acht Würfen, das heißt $\operatorname{Bin}\left(8,\dfrac12\right)$.

Im Allgemeinen, wenn $X$ und $Y$ unabhängige binomiale Zufallsvariablen mit der gleichen Erfolgswahrscheinlichkeit $p$ und die Testzahlen $n$ und $m$ sind, hat ihre Summe Verteilung $\operatorname{Bin}(n+m,p)$. Wenn es sich um unabhängige Poisson Zufallsvariablen mit den Parametern $\lambda_1$ und $\lambda_2$ handelt, hat ihre Summe eine Verteilung von $\operatorname{Pois}(\lambda_1+\lambda_2)$.

:::dimostrazione
Für die erste Behauptung, da $X$ und $Y$ unabhängig sind, ist die Wahrscheinlichkeit jedes Paars von Werten $X=j$, $Y=i$ das Produkt der beiden Massen (die Verteilung des Paares, die gemeinsame Verteilung genannt, ist Gegenstand von Kapitel 7). Die gleichen Wahrscheinlichkeiten ergeben sich aus der Zählung von Erfolgen in zwei Gruppen von $n$ und $m$ Versuchen, die alle unabhängig mit dem gleichen $p$, so $X+Y$ hat die Verteilung der Anzahl der Erfolge in $n+m$ Versuchen.

Für die zweite, die Ereignis $\{X+Y=k\}$ ist die Vereinigung der disjoint Ereignisse $\{X=j,\,Y=k-j\}$, für $j=0,\ldots,k$. Durch Unabhängigkeit hat jeder Wahrscheinlichkeit $P(X=j)\,P(Y=k-j)$, also
$$
\begin{aligned}
P(X+Y=k)
&=\sum_{j=0}^k e^{-\lambda_1}\frac{\lambda_1^j}{j!}\,e^{-\lambda_2}\frac{\lambda_2^{k-j}}{(k-j)!}\\[6pt]
&=e^{-(\lambda_1+\lambda_2)}\sum_{j=0}^k\frac{\lambda_1^j\lambda_2^{k-j}}{j!(k-j)!}\\[6pt]
&=\frac{e^{-(\lambda_1+\lambda_2)}}{k!}
\sum_{j=0}^k\binom kj\lambda_1^j\lambda_2^{k-j}\\[6pt]
&=e^{-(\lambda_1+\lambda_2)}\frac{(\lambda_1+\lambda_2)^k}{k!}.
\end{aligned}
$$
Der dritte Schritt vervielfacht und teilt sich durch $k!$, mit $\dfrac{k!}{j!(k-j)!}=\binom kj$. Die letzte Gleichheit ist das binomiale Theorem für die Teststärke einer Summe, $(a+b)^k=\sum_{j=0}^k\binom kj a^j b^{k-j}$, mit $a=\lambda_1$ und $b=\lambda_2$.
:::

Wenn zwei unabhängige Ströme in der gleichen Stunde durchschnittlich zwei bzw. drei Eingänge erzeugen und ihre Anzahl Poisson ist, ist die Stundensumme Poisson mit Parameter $2+3=5$. Die Wahrscheinlichkeit, dass die Stunde ohne Ankunft vergeht, ist daher $e^{-5}\approx0{,}0067$.
::::

:::osservazione
Linearität, $E[X+Y]=E[X]+E[Y]$, gilt auch für abhängige Zufallsvariablen, während die Regel $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ Unabhängigkeit erfordert. Mit Abhängigkeit wird der Begriff $2\operatorname{Cov}(X,Y)$ der Summe der Varianzen hinzugefügt, wobei $\operatorname{Cov}$ die Kovarianz von Kapitel 7 ist. Im Extremfall $Y=X$ beträgt die Summe $2X$ und, nach der Regel für affine Transformationen, $\operatorname{Var}(2X)=4\operatorname{Var}(X)$, zweimal $\operatorname{Var}(X)+\operatorname{Var}(X)$.
:::

:::esempio{titolo="Vier Fragen zur selben Kontrolle"}
Ein Inspektor testet Geräte und nennt einen Pass einen Erfolg.

- Die Zahl der Geräte, die unter $10$ unabhängigen Inspektionen, die jeweils mit der gleichen Wahrscheinlichkeit des Durchgehens, hat eine Binomialverteilung.
- Die Anzahl der Inspektionen bis zum ersten Durchgang unter den gleichen Bedingungen hat eine geometrische Verteilung.
- Die Anzahl der nicht-defektiven Geräte unter $10$, die ohne Zurücklegen aus einer Charge durch eine bekannte Anzahl von nicht-defektiven Geräten ausgewählt wurden, hat eine hypergeometrische Verteilung.
- Die Anzahl der in einer Stunde aufgezeichneten Alarme, wenn die Ankunft einen homogenen Poisson-Prozess bildet, hat eine Poisson-Distribution.

In allen vier Fällen ist die zufällige Variable eine Zählung, während den Träger und das Verfahren zur Erfassung der Daten die Verteilung bestimmen.
:::
