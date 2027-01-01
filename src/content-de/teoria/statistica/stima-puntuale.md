---
titolo: "Punktschätzung und Maximum-Likelihood-Methode"
sommario: "Schätzer, mittlerer quadratischer Fehler, Momentenmethode und Maximum-Likelihood-Methode mit Beispielen zu Konsistenz und Effizienz."
---

Eine technische Abteilung verzeichnet in fünf zufällig ausgewählten Schichten $1,0,2,1,1$ Einsatzanfragen. Sie möchte wissen, wie viele Anfragen im Durchschnitt pro Schicht eingehen, bezogen auf alle Schichten und nicht nur auf die fünf beobachteten. Der Mittelwert der fünf Anzahlen beträgt $1$. Wir verwenden ihn als Näherungswert für den Mittelwert aller Schichten. Eine solche aus den Daten berechnete Näherung für eine unbekannte Größe der Grundgesamtheit heißt Punktschätzung. Sie ist das Thema dieses Kapitels.

Das Kapitel beantwortet zwei Fragen. Die erste Frage ist, welche Regel die Schätzung gibt, und um sie zu beantworten, stellt das Kapitel die Methode der Momente und die Methode der maximalen Wahrscheinlichkeit dar, die eine Regel für jedes Modell geben, dessen Verteilung bis zu einem Parameter bekannt ist. Die zweite Frage ist, wie sehr die Regel sich irrt und um sie zu beantworten, berechnet das Kapitel die Verzerrung, das heißt, wie weit die Schätzung vom wahren Wert im Durchschnitt und dem mittleren Quadratfehler liegt. Für die Daten $2,5,8$ ist beispielsweise die Summe der quadrierten Abweichungen vom Mittelwert $18$. Die Trennung durch $3$ ergibt $6$, die Teilung durch $2$ ergibt $9$, und nur die zweite Regel hat im Durchschnitt den Wert der Populationsvarianz.

Die Berechnungen der Erwartungen und Varianzen verwenden die zufälligen Variablen der Kapitel 5 bis 7 und die Ergebnisse des Stichprobenmittels aus Kapitel 8. Kapitel 10 beginnt mit einem Schätzer und seiner Verteilung, um einen Wertbereich zu schaffen, der den Parameter mit einer festgelegten Wahrscheinlichkeit enthält, z. B. $0{,}95$. Die Versuche des Kapitels 11 und die Regression des Kapitels 12 verwenden die Schätzwerte dieses Kapitels, insbesondere den Stichprobenmittelwert $\bar X$ und die ungewollte Stichprobenvarianz $S^2$.

## Parameter, Schätzfunktion und Schätzwert

:::definizione{#stimatore titolo="Schätzfunktion und beobachteter Schätzwert"}
Auf $20$ in einer Produktionsleitung gesteuerten Werkstücken sind $3$ defekt. Die Wahrscheinlichkeit $p$, dass ein Element aus der Zeile defekt ist, ist unbekannt. Bei Position $i$ Satz $X_i=1$, wenn sie defekt ist und $X_i=0$, ansonsten, so dass $X_i$ eine Bernoulli-Verteilung mit Parameter $p$ (Kapitel 5) hat. Jeder Wert von $p$ zwischen $0$ und $1$ gibt eine andere Verteilung für die Daten. Zum Beispiel ist mit $p=0{,}1$ ein Stück wahrscheinlich $0{,}1$, mit $p=0{,}2$ wahrscheinlich $0{,}2$ defekt.

Die für die Daten mögliche Verteilungsmenge, eine für jeden Wert einer unbekannten Zahl, wird als statistisches Modell bezeichnet. Die unbekannte Zahl ist der **Parameter** des Modells und wird für ein allgemeines Modell mit $\theta$, les theta, im Beispiel $\theta=p$ bezeichnet. Der Satz zulässiger Werte von $\theta$ wird Parameterraum genannt und wird durch $\Theta$ kapital theta bezeichnet; im Beispiel $\Theta=[0,1]$. Der Parameter hat einen festen Wert, der vor der Beobachtung der Daten unbekannt ist.

Die Variablen $X_1,\ldots,X_n$ bezeichnen die Werte der $n$ Beobachtungen vor der Datenerhebung, und eine Statistik ist eine Funktion der Beobachtungen und der bekannten Mengen (Kapitel 8). Im Beispiel ist der Anteil der fehlerhaften Gegenstände in der Stichprobe, $\dfrac{X_1+\cdots+X_{20}}{20}$, eine Statistik, die ungefähr $p$ beträgt. Für einen allgemeinen Parameter ist ein **estimator** von $\theta$ eine Statistik $T=T(X_1,\ldots,X_n)$, die auf ungefähr $\theta$ gewählt wird. Die Ersetzung der beobachteten Werte von $x_1,\ldots,x_n$ ergibt **Schätzwert** $t=T(x_1,\ldots,x_n)$; in Beispiel $t=\dfrac{3}{20}=0{,}15$.

Der Schätzwert ist eine zufällige Variable, da weitere $20$ Elemente $1$ oder $5$ defekte enthalten und sich der Anteil ändert. Die Schätzung ist die aus der beobachteten Stichprobe bereits berechnete Zahl.

Bei der Schätzung eines Mittelwertes bezeichnet $\bar X$ den Stichprobenmittelwert als zufällige Variable und $\bar x$ den Mittelwert der beobachteten Werte. Für einen allgemeinen Parameter schreibt man auch $\widehat{\theta}$, lesen Sie Theta Hat; der Kontext gibt an, ob er sich auf die Regel oder auf ihren Wert für die beobachteten Daten bezieht.

Der Rest des Kapitels vergleicht verschiedene Schätzwerte desselben Parameters und stellt zwei Methoden für den Aufbau vor. Die Konfidenzintervalle von Kapitel 10 beginnen mit einem Schätzwert und dessen Verteilung.
:::

:::esempio{titolo="Zwei Schätzungen aus derselben Erhebung"}
Bei fünf unabhängig ausgewählten Schichten beträgt die Anzahl der Serviceanfragen $1,0,2,1,1$. Zur Schätzung der mittleren Anzahl der Anfragen pro Schicht verwenden Sie $\bar X$; diese Daten geben $\bar x=1$. Um die Wahrscheinlichkeit von mindestens einer Anforderung während einer Schicht zu schätzen, verwenden Sie stattdessen den Mittelwert der Indikatoren $\mathbf{1}_{\{X_i\ge 1\}}$, die $1$ für Schichten mit mindestens einer Anforderung und $0$ für die anderen gleichstellen. Die entsprechende Schätzung ist $\dfrac45$, weil vier Schichten von fünf den Zustand erfüllen. Die beiden Zahlen schätzen verschiedene Parameter ab. Die erste gibt an, wie viele Anfragen im Durchschnitt in einer Schicht ankommen, die zweite den Bruchteil der Schichten, in denen mindestens eine Anfrage kommt.

::grafico{xmin=-0.35 xmax=5.8 ymin=-0.35 ymax=2.6 nomi="i,xᵢ" punti="1,1;2,0;3,2;4,1;5,1" segmenti="1,0,1,1;3,0,3,2;4,0,4,1;5,0,5,1" linee="0.6,1 5.35,1" titolo="Die horizontale Linie zeigt den Mittelwert von einer Anfrage je Schicht. Die Punkte über null markieren die vier Schichten mit mindestens einer Anfrage."}
:::

:::osservazione
Auf weiteren fünf Schichten nimmt der Schätzer $\bar X$ einen anderen Wert ein. Die Verteilung eines Schätzers $T$, berechnet unter der Annahme, dass die Daten der Modellverteilung für einen bestimmten Wert von $\theta$ folgen, wird als Stichprobenverteilung von $T$ bezeichnet. Die Notation $E_\theta[T]$ und $\operatorname{Var}_\theta(T)$ zeigt an, dass die Erwartung und Varianz berechnet werden, vorausgesetzt, $\theta$ ist der wahre Wert des Parameters.

Zwei Regeln können für eine Stichprobe dieselbe Schätzung liefern und unterschiedliche Stichprobenverteilungen aufweisen. Mit den Daten $1,0,2,1,1$ ist der Mittelwert $1$ und die erste Beobachtung ist auch $1$, also geben die beiden Regeln die gleiche Schätzung an. Als zufällige Variablen hat $X_1$ jedoch Varianz $\sigma^2$, die Varianz einer einzigen Beobachtung, während $\bar X$ Varianz $\dfrac{\sigma^2}{5}$ aufweist (Kapitel 8, Verteilung des Mittelwertes). Wenn $\sigma^2>0$ bei einer anderen Stichprobe die erste Beobachtung daher weiter als der Mittelwert der Stichprobe vom Erwartungswert entfernt ist.
:::

:::attenzione
Ein Schätzwert wird nur aus den Beobachtungen und bekannten Mengen berechnet. Der Ausdruck $X_1-\mu$ hat Erwartung Null, wenn $E[X_1]=\mu$, aber er enthält den unbekannten Parameter $\mu$. Die Berechnung für die Daten $1,0,2,1,1$ würde den Wert $\mu$ erfordern, der genau das ist, was gesucht wird, also ist es keine Statistik und kann nicht als Schätzwert verwendet werden.

Der Ausdruck $X_1-\mu$ kann nur berechnet werden, wenn $\mu$ bekannt ist. Wenn zum Beispiel $\mu$ die zertifizierte Masse eines Bezugsgewichts ist und $X_1$ seine Messgröße auf einer Skala ist, ist $X_1-\mu$ der Messfehler. Die Abweichung $X_1-\bar X$ hingegen wird aus den Daten berechnet, und für die Verschiebungen entspricht sie $1-1=0$. Es ist eine Statistik, aber sie schätzt keinen Parameter, weil sie nur gibt, wie weit die erste Beobachtung vom Stichprobenmittel liegt.
:::

## Verzerrung und mittlerer quadratischer Fehler

:::definizione{#eqm titolo="Verzerrung und Erwartungstreue"}
$X_1,X_2,X_3$ seien drei Beobachtungen mit Mittelwert $\mu$ und betrachten den Schätzer $T=\dfrac{X_1+X_2+X_3}{4}$, der die Summe durch $4$ anstatt $3$ teilt. Für die Linearität der Wartezeit, $E[T]=\dfrac{3\mu}{4}$. Wenn $\mu=8$, dann $E[T]=6$, so dass die Schätzungen $6$ im Durchschnitt, während der Parameter $8$, und der Mittelwert Fehler $6-8=-2$ ist.

Wenn $T$ endliche Erwartung hat, ist die **bias** von $T$ der mittlere signierte Fehler zwischen dem Schätzwert und dem Parameter:
$$
b_\theta(T)=E_\theta[T]-\theta.
$$
In Beispiel $b_\mu(T)=\dfrac{3\mu}{4}-\mu=-\dfrac{\mu}{4}$, das $\mu=8$ wert ist $-2$. Wenn die Vorspannung positiv ist, überschreiten die Schätzungen den Parameter im Durchschnitt; wenn sie negativ sind, sind sie im Durchschnitt kleiner.

Der Schätzwert ist **erwartungstreu**, wenn die Verzerrung für jeden $\theta\in\Theta$ gleich Null ist. Zum Beispiel $\bar X=\dfrac{X_1+X_2+X_3}{3}$ hat den Erwartungswert $\mu$ für jeden $\mu$, so ist es erwartungstreu. Erwartungstreue ist eine Eigenschaft der Regel, und sie wird durch Berechnung der Erwartung als Funktion von $\theta$ überprüft, ohne den wahren Wert des Parameters zu kennen.

Die Verzerrung gibt an, wie viel eine Regel im Durchschnitt falsch ist. Der Satz auf der Varianz der Probe, später im Kapitel, verwendet er, um zwischen dem Divisor $n$ und dem Divisor $n-1$ zu wählen.
:::

::::teorema{#scomposizione-mse titolo="Zerlegung des mittleren quadratischen Fehlers"}
Ein erwartungstreuer Schätzwert mit Varianz $100$ gibt Schätzungen, die mit $\theta$ im Durchschnitt übereinstimmen, aber Standardabweichung $10$ um $\theta$ haben. Um Bias zu messen und gemeinsam zu verbreiten, verwendet man den Mittelwert des Quadrats des Fehlers $T-\theta$.

Für einen real-valued assemator $T$ mit endlichem $E_\theta[T^2]$ ist der **Mittelwert des Quadratfehlers** $MSE_\theta(T)=E_\theta[(T-\theta)^2]$. Es gilt
$$
MSE_\theta(T)=\operatorname{Var}_\theta(T)+b_\theta(T)^2.
$$
Die Varianz gibt an, wie stark sich die Schätzungen über den Erwartungswert des Schätzers ausbreiten. Die Quadrat-Bias gibt an, wie weit diese Erwartung vom Parameter entfernt ist. Für einen erwartungstreuen Schätzer ist der zweite Begriff Null, also ist der Vergleich der mittleren Quadratfehler von zwei erwartungstreuen Schätzern dem Vergleich ihrer Varianzen gleich. Der erwartungstreue Schätzer mit Varianz $100$ hat daher einen mittleren Quadratfehler $100$.

Der mittlere Quadratfehler erlaubt es auch, einen erwartungstreuen Schätzer mit einem verzerrten zu vergleichen, wie im folgenden Beispiel.

:::dimostrazione
Schreiben Sie den Fehler $T-\theta$ als Summe einer Abweichung von der Erwartung und einer Konstante. Einstellung $m=E_\theta[T]$, Erweiterung des Quadrats und Verwendung von Linearität der Erwartung gibt
$$
\begin{aligned}
E_\theta[(T-\theta)^2]
&= E_\theta[((T-m)+(m-\theta))^2]\\[6pt]
&= E_\theta[(T-m)^2]
+2(m-\theta)E_\theta[T-m]+(m-\theta)^2\\[6pt]
&= \operatorname{Var}_\theta(T)+(m-\theta)^2 .
\end{aligned}
$$
Der Begriff verschwindet, weil $E_\theta[T-m]=m-m=0$. Die Menge $m-\theta$ ist die Vorspannung.
:::
::::

:::esempio{titolo="Vergleich zweier Schätzregeln"}
Für einen bestimmten Wert von $\theta$ ist der Schätzwert $T$ mit der Varianz $5$ erwartungstreu. Der Schätzer $U$ hat den Erwartungswert $\theta-1$, damit Bias $-1$ und Varianz $3$. Die mittleren Quadratfehler sind
$$
MSE_\theta(T)=5+0^2=5,\qquad
MSE_\theta(U)=3+(-1)^2=4.
$$
Für diesen Wert von $\theta$ ist die Varianz von $U$ um $2$ kleiner als die von $T$, während die Quadrat-Bias nur $1$ addiert, so dass $U$ den kleineren Fehler hat. Um zu schließen, dass $U$ für jeden Parameterwert vorzuziehen ist, muss der Vergleich für jeden $\theta\in\Theta$ wiederholt werden; das letzte Beispiel des Kapitels zeigt einen Fall, in dem sich der Vergleich mit $\theta$ ändert.

::grafico{f="exp(-x*x/10)/sqrt(10*PI);exp(-(x+1)^2/6)/sqrt(6*PI)" xmin=-8 xmax=7 ymin=-0.03 ymax=0.29 nomi="t,y" punti="0,0,pieno,θ" segmenti="-1,0,-1,0.2303" legenda="f_T;f_U" titolo="Dichten der als normalverteilt angenommenen Größen $T$ und $U$ für $\theta=0$. Die Dichte von $T$ hat den Mittelwert $0$ und die Varianz $5$. Die von $U$ ist um $-1$ zentriert und mit Varianz $3$ schmaler."}
:::

## Stichprobenmittel und Stichprobenvarianz

:::teorema{#media-corretta titolo="Erwartungswert und Varianz des Stichprobenmittels"}
$X_1,\ldots,X_n$ unabhängig und identisch verteilt sein, mit mittlerem $\mu$ und endlicher Varianz $\sigma^2$. Der Stichprobenmittelwert ist ein erwartungstreuer Schätzwert von $\mu$ und hat eine Varianz
$$
E[\bar X]=\frac{1}{n}\sum_{i=1}^nE[X_i]=\mu,\qquad
\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}.
$$
Die Formel für die Erwartung folgt aus der Linearität der Erwartung. Die Formel für die Varianz folgt von der Unabhängigkeit, die die Kovarianzen zwischen den verschiedenen Beobachtungen Null (Kapitel 7) macht und mit dem Ergebnis von Kapitel 8 über die Verteilung des Mittelwertes übereinstimmt. Mit $n=16$ und $\sigma^2=36$ ist der Standardfehler von $\bar X$, d.h. seine Standardabweichung, $\sqrt{\dfrac{36}{16}}=1{,}5$ wert.

Da die Varianz $\dfrac{\sigma^2}{n}$ beträgt, sinkt der Standardfehler wie $\dfrac{1}{\sqrt n}$. Die Halbierung erfordert daher viermal so viele Beobachtungen. Zum Beispiel, mit $n=64$ und $\sigma^2=36$ Standardfehler ist gültig $\sqrt{\dfrac{36}{64}}=0{,}75$.

::grafico{f="exp(-(x-20)^2/72)/(6*sqrt(2*PI));exp(-(x-20)^2/18)/(3*sqrt(2*PI));exp(-(x-20)^2/4.5)/(1.5*sqrt(2*PI))" xmin=0 xmax=41 ymin=-0.03 ymax=0.31 nomi="x̄,y" legenda="n=1;n=4;n=16" titolo="Dichte von $\bar X$ für eine normalverteilte Grundgesamtheit mit $\mu=20$ und $\sigma^2=36$. Für $n=1$, $4$ und $16$ betragen die Standardabweichungen $6$, $3$ und $1{,}5$."}
:::

::::teorema{#varianza-corretta titolo="Erwartungstreue der Stichprobenvarianz"}
Zur Schätzung der Populationsvarianz $\sigma^2$ kann man von der beschreibenden Varianz des Kapitels 2 ausgehen, das durch $n$ die Summe der quadrierten Abweichungen vom Mittelwert teilt. Das Theorem zeigt, dass diese Regel im Durchschnitt einen Wert kleiner als $\sigma^2$ ergibt, z.B. bei $n=3$ liegt ihre Erwartung bei $\dfrac23\sigma^2$.

Betrachten Sie eine unabhängige und identisch verteilte Probe der Größe $n>1$, mit mittlerem $\mu$ und endlicher Varianz $\sigma^2$. $D=\sum_{i=1}^n(X_i-\bar X)^2$ die Summe der quadrierten Abweichungen vom Stichprobenmittel angeben. Dann gilt
$$
E[D]=(n-1)\sigma^2,\qquad
E[S^2]=\sigma^2,\qquad S^2=\frac{D}{n-1}.
$$
Die Statistik $S^2$ ist die **erwartungstreue Stichprobenvarianz** und ist ein erwartungstreuer Schätzwert von $\sigma^2$. Mit Divisor $n$ hat die Statistik $V_n=\dfrac{D}{n}$ stattdessen Erwartungswert $\dfrac{n-1}{n}\sigma^2$, so dass seine Neigung $\dfrac{n-1}{n}\sigma^2-\sigma^2=-\dfrac{\sigma^2}{n}$ ist.

Die Statistik $S^2$ ist der Varianz-Schätzer, der in den Konfidenzintervallen des Kapitels 10 und in den Versuchen des Kapitels 11 verwendet wird, wenn $\sigma^2$ unbekannt ist.

:::dimostrazione
Schreiben Sie die Abweichungen vom Stichprobenmittel in Bezug auf die Abweichungen vom Populationsmittel, $X_i-\bar X=(X_i-\mu)-(\bar X-\mu)$. Squaring und summieren über $i$ gibt
$$
D=\sum_{i=1}^n(X_i-\mu)^2-2(\bar X-\mu)\sum_{i=1}^n(X_i-\mu)+n(\bar X-\mu)^2.
$$
Da $\sum_i(X_i-\mu)=n\bar X-n\mu=n(\bar X-\mu)$, der mittlere Begriff entspricht $-2n(\bar X-\mu)^2$, so
$$
D=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X-\mu)^2.
$$
Jeder Begriff $(X_i-\mu)^2$ hat den Erwartungswert $\sigma^2$ durch die Definition der Varianz, so dass der erste summand Erwartungswert $n\sigma^2$ hat. Da $\bar X$ hat den Erwartungswert $\mu$ und Varianz $\dfrac{\sigma^2}{n}$, der zweite summand hat den Erwartungswert $nE[(\bar X-\mu)^2]=n\cdot\dfrac{\sigma^2}{n}=\sigma^2$. $E[D]=n\sigma^2-\sigma^2=(n-1)\sigma^2$, und die Division durch $n-1$ bekommt man $E[S^2]=\sigma^2$.
:::
::::

:::esempio{titolo="Dieselbe Summe mit zwei Divisoren"}
Für die Daten $2,5,8$ beträgt der beobachtete Mittelwert $5$. Die Abweichungen sind $-3,0,3$ und die Summe ihrer Quadrate ist $18$. Die beobachtete erwartungstreue Stichprobenvarianz beträgt $s^2=\dfrac{18}{2}=9$, während der Divisor $n$ $v_n=\dfrac{18}{3}=6$ ergibt. Die beiden Zahlen verwenden die gleichen Abweichungen und beantworten zwei verschiedene Fragen. Der Wert $6$ ist die beschreibende Varianz der drei Datenwerte, d. h. der Mittelwert ihrer Quadratabweichungen (Kapitel 2). Der Wert $9$ ist die Schätzung der Varianz der Grundgesamtheit, aus der die Daten stammen, die mit einer erwartungstreuen Regel ermittelt wird.
:::

:::attenzione
Ist das Populationsmittel $\mu$ bekannt, werden die Abweichungen von $\mu$ und nicht von $\bar X$ berechnet. Jede $(X_i-\mu)^2$ hat den Erwartungswert $\sigma^2$, also hat die Statistik $\dfrac1n\sum_i(X_i-\mu)^2$ Erwartungswert $\sigma^2$ und ist bereits erwartungstreu. Wenn zum Beispiel $\mu=4$ bekannt ist und die Daten $2,5,8$ sind, sind die Abweichungen von $4$ $-2,1,4$ und die Schätzung von $\sigma^2$ $\dfrac{4+1+16}{3}=7$. Der Divisor $n-1$ wird nur mit Abweichungen vom geschätzten Mittelwert $\bar X$ benötigt.
:::

:::attenzione
Die Standardabweichung $\sigma$ wird mit $S=\sqrt{S^2}$ geschätzt. Da $\operatorname{Var}(S)=E[S^2]-E[S]^2\ge0$, es $E[S]^2\le E[S^2]=\sigma^2$, dann $E[S]\le\sigma$. Gleichheit gilt nur, wenn $\operatorname{Var}(S)=0$, d.h. wenn $S$ immer den gleichen Wert hat. Daher $S$, obwohl es die Quadratwurzel eines erwartungstreuen Schätzers ist, hat negative Verzerrung, es sei denn, es ist konstant.

Ziehen Sie beispielsweise zwei unabhängige Beobachtungen aus einer Population, die die Werte $-1$ und $1$ mit der Wahrscheinlichkeit $\dfrac12$ mit der mittleren $0$ und der Varianz $\sigma^2=1$ nimmt. Dann $S^2=\dfrac{(X_1-X_2)^2}{2}$, was $0$ entspricht, wenn die beiden Beobachtungen gleich und $2$ sind, wenn sie sich unterscheiden, jeder Fall mit Wahrscheinlichkeit $\dfrac12$. Also $E[S^2]=1=\sigma^2$, während $E[S]=\dfrac12\cdot0+\dfrac12\sqrt2\approx0{,}71$, das ist weniger als $\sigma=1$.
:::

## Momentenmethode

:::definizione{#momenti titolo="Momentengleichungen"}
Angenommen, die Daten $1,4,7$ stammen aus einer einheitlichen Verteilung auf $[0,\theta]$ mit unbekannter $\theta$. Der Mittelwert dieser Verteilung beträgt $\dfrac\theta2$ (Kapitel 6), der beobachtete Mittelwert $\dfrac{1+4+7}{3}=4$. Einstellung $\dfrac\theta2=4$ gibt die Schätzung $\theta=8$.

Der Moment der Ordnung $j$ von $X$, wo $j$ eine positive Ganzzahl ist, ist $m_j(\theta)=E_\theta[X^j]$; der Moment der Ordnung $1$ ist der Mittelwert. Aus den Daten errechnet man den entsprechenden Mittelwert der Kräfte, den **Probemoment** der Ordnung $j$ genannt:
$$
m_j(\theta)=E_\theta[X^j],\qquad
\widehat m_j=\frac{1}{n}\sum_{i=1}^n X_i^j.
$$
Die **Methode von Momenten** nimmt als Schätzung den Wert $\theta$ an, für den die Momente der Verteilung den Beispielmomenten entsprechen. Man schreibt so viele Gleichungen wie es unbekannte Parameter gibt, mit den Momenten der Ordnung $1,2,\ldots$, die endlich sein müssen. Mit einem Parameter löst man die Gleichung $E_\theta[X]=\bar x$, wie im einheitlichen Beispiel. Mit zwei Parametern addiert man die Gleichung $E_\theta[X^2]=\widehat m_2$.

Das System kann mehrere Lösungen haben, oder eine Lösung außerhalb des Parameterraums; das zweite Beispiel unten zeigt einen solchen Fall.

Die Methode gibt einen Schätzer, wann immer die Momente der Verteilung in Bezug auf die Parameter geschrieben werden können, und es erfordert nur die Lösung von Gleichungen. Der Abschnitt "Parameterabhängige Träger" zeigt einen Fall, in dem seine Schätzung kleiner ist als ein beobachteter Wert, und maximale Wahrscheinlichkeit gibt eine bessere Schätzung.
:::

:::esempio{titolo="Ein Mittelwert mit zwei Deutungen"}
Für eine Poisson-Probe, $E_\lambda[X]=\lambda$, so dass die Methode der Momente gibt $\widehat\lambda=\bar X$. Für eine exponentielle Stichprobe mit Rate $\lambda>0$, stattdessen $E_\lambda[X]=\dfrac1\lambda$ (Kapitel 6), erhält man $\widehat\lambda=\dfrac{1}{\bar X}$ für $\bar X>0$. Wenn der beobachtete Mittelwert in beiden Fällen $4$ beträgt, betragen die Schätzungen $4$ und $\dfrac14$. Die Gleichung zur Lösung von Änderungen mit der Verteilung, weil der Mittelwert der Verteilung ist $\lambda$ im ersten Fall und $\dfrac1\lambda$ im zweiten. Im exponentiellen Modell $\dfrac1\lambda$ ist die mittlere Dauer, wenn also der Mittelwert in Minuten ausgedrückt wird, wird die Rate $\lambda$ in $\mathrm{min}^{-1}$ ausgedrückt, d.h. pro Minute.
:::

:::esempio{titolo="Zwei Momente für Mittelwert und Varianz"}
Für eine Normalverteilung $N(\mu,\sigma^2)$ mit beiden Parametern unbekannt, $E[X]=\mu$ und $E[X^2]=\operatorname{Var}(X)+E[X]^2=\sigma^2+\mu^2$. Die erste Gleichung ergibt $\widehat\mu=\bar X$. In die zweite zu ersetzen, bekommt
$$
\widehat{\sigma^2}=\frac{1}{n}\sum_{i=1}^n X_i^2-\bar X^2
=\frac{1}{n}\sum_{i=1}^n (X_i-\bar X)^2.
$$
Die zweite Gleichheit wird durch Erweiterung des Quadrats überprüft: $\dfrac1n\sum_i(X_i-\bar X)^2=\dfrac1n\sum_iX_i^2-2\bar X\cdot\bar X+\bar X^2=\dfrac1n\sum_iX_i^2-\bar X^2$. Für die Daten $1,3,5$, $\widehat\mu=3$ und $\widehat{\sigma^2}=\dfrac{1+9+25}{3}-9=\dfrac{35}{3}-9=\dfrac83$.

Der ermittelte Schätzwert teilt sich durch $n$, also fällt er mit dem Schätzwert $V_n$ des Theorems auf die Stichprobenvarianz zusammen und hat Bias $-\dfrac{\sigma^2}{n}$. Das normale Modell benötigt auch $\sigma^2>0$. Bei allen Daten gleich, zum Beispiel $2,2,2$, erhält man $\widehat{\sigma^2}=0$, der nicht zum Parameterraum gehört, so dass das System keine zulässige Lösung hat.
:::

## Likelihood und Maximierung

:::definizione{#verosimiglianza titolo="Likelihood und Log-Likelihood"}
Zwei Glühbirnen der gleichen Art waren im letzten $1$ Jahr und $3$ Jahre. Angenommen, die Lebensdauer hat eine Exponentialverteilung mit Rate $\lambda$, mit Dichte $\lambda e^{-\lambda x}$ für $x>0$ (Kapitel 6). Die beiden Lebensdauern sind unabhängig, so dass die bei den Daten ermittelte gemeinsame Dichte das Produkt der Dichten ist (Kapitel 7):
$$
\lambda e^{-\lambda\cdot1}\cdot\lambda e^{-\lambda\cdot3}=\lambda^2e^{-4\lambda}.
$$
Mit $\lambda=\dfrac12$ ist diese Menge $\dfrac{e^{-2}}{4}\approx0{,}034$, mit $\lambda=1$ beträgt $e^{-4}\approx0{,}018$. Die beobachteten Daten haben daher eine Dichte von etwa $1{,}8$ Mal, wenn $\lambda=\dfrac12$ als $\lambda=1$.

Für feste Beobachtungen $x_1,\ldots,x_n$ ist die **likelihood** die Funktion, die jedem Wert $\theta$ des Parameters die an den Daten ausgewertete gemeinsame Dichte oder die gemeinsame Wahrscheinlichkeit im diskreten Fall zuweist. für eine unabhängige Probe mit gemeinsamer Dichte $f_\theta$ oder mit gleicher Masse,
$$
L(\theta;x_1,\ldots,x_n)=\prod_{i=1}^n f_\theta(x_i).
$$
Im Leuchtkörperbeispiel $L(\lambda)=\lambda^2e^{-4\lambda}$ und mit $n$ Lebensdauern der Summe $s$ erhält man $L(\lambda)=\lambda^ne^{-\lambda s}$.

Eine **Größe der maximalen Verschiedenheit** ist ein Punkt im Parameterbereich, an dem $L$ den Höchstwert erreicht. Wo $L$ positiv ist, betrachtet man die Log-Likelihood $\ell(\theta)=\log L(\theta)$. Der Logarithmus nimmt streng zu, $L$ und $\ell$ haben also ihr Maximum an den gleichen Punkten. Der Logarithmus macht das Produkt auch in eine Summe, und die Ableitung einer Summe wird durch Term berechnet. Im Beispiel $\ell(\lambda)=2\log\lambda-4\lambda$; das Maximum liegt bei $\lambda=\dfrac12$, wie die Berechnung im Beispiel "Schätzung einer Exponentialrate" zeigt.

Die Methode kann in jedem Modell verwendet werden, dessen Dichte oder Masse notiert werden kann. Der nächste Abschnitt gilt für die Bernoulli, exponential, Poisson, und normale Modelle.
:::

:::osservazione
Eine additive Konstante in der Log-Likelihood, die nicht vom Parameter abhängt, lässt die Maximierungspunkte unverändert, weil sie alle Werte von $\ell$ um dieselbe Menge verschiebt und die Differenz zwischen den Werten an zwei Punkten unverändert lässt. Zum Beispiel, für $K$ binomial mit bekannter Größe $n$, beobachtet $K=k$ setzt den Koeffizienten $\binom nk$ in die Wahrscheinlichkeit. Mit $n=10$ und $k=3$ beträgt der Koeffizient $\binom{10}{3}=120$ und fügt $\log120$ zu jedem Wert von $\ell$ hinzu. Da der Koeffizient von den Daten abhängt und von $n$, aber nicht von $p$, erfolgt die Optimierung allein mit den Begriffen $k\log p$ und $(n-k)\log(1-p)$.
:::

:::attenzione
Die Gleichung $\ell'(\theta)=0$ findet die Maximierungspunkte, die im Inneren des Parameterraums liegen und bei denen $\ell$ differenzierbar ist. Das Maximum kann stattdessen an einem Endpunkt des Parameterraums liegen oder nicht existieren.

$L(\theta)=\theta^3$ ist bei $\Theta=[0,1]$ die Ableitung $3\theta^2$ positiv für $0<\theta<1$, so dass er nicht im Innenraum verschwindet und das Maximum am Endpunkt $\theta=1$ liegt, wo $L$ $1$ entspricht. Mit $\Theta=(0,1)$ nähert sich die Funktion $1$ als $\theta\to1$ ohne diesen Wert zu erreichen, so dass sie kein Maximum hat.
:::

:::osservazione
Die Wahrscheinlichkeit ist eine Funktion von $\theta$ berechnet mit den Daten fixiert, und seine Integral in Bezug auf $\theta$ kann von $1$ unterscheiden. Für die Glühbirnen $\int_0^{+\infty}\lambda^2e^{-4\lambda}\,d\lambda=\dfrac{2}{4^3}=\dfrac{1}{32}$. Der Wert $L\!\left(\dfrac12\right)\approx0{,}034$ ist daher nicht die Wahrscheinlichkeit, dass $\lambda$ $\dfrac12$ wert ist, und die Wahrhaftigkeit dient nur dazu, die Werte des Parameters miteinander zu vergleichen.
:::

:::esempio{titolo="Vergleich diskreter Parameter"}
Betrachten Sie nur die Erfolg Wahrscheinlichkeiten $\dfrac14$ und $\dfrac12$. In drei unabhängigen Bernoulli-Tests beobachtet man, um, zwei Erfolge und ein Scheitern. In diesem Modell enthält der Parameter Raum zwei Punkte, so dass die beiden Wahrscheinlichkeitswerte verglichen werden.

$$
L\!\left(\frac14\right)=\left(\frac14\right)^2\frac34=\frac{3}{64},
\qquad
L\!\left(\frac12\right)=\left(\frac12\right)^3=\frac18 .
$$

Da $\dfrac18=\dfrac{8}{64}>\dfrac{3}{64}$ beträgt der maximale Wahrscheinlichkeitswert $\dfrac12$. Wenn nur die Anzahl der Erfolge beobachtet würde, würde jeder der beiden Werte mit $3$ multipliziert werden, die Anzahl der Sequenzen mit zwei Erfolgen in drei Versuchen. Der Vergleich würde unverändert bleiben.

Wenn das Modell erlaubte alle $p\in[0,1]$, das Maximum wäre stattdessen bei $\dfrac23$, der beobachtete Anteil der Erfolge.

::grafico{curve="t,t*t*(1-t),0,1" xmin=-0.1 xmax=1.12 ymin=-0.02 ymax=0.19 nomi="p,L" punti="0.25,0.046875,pieno;0.5,0.125,pieno;0.666667,0.148148,vuoto" segmenti="0.25,0,0.25,0.046875;0.5,0,0.5,0.125;0.666667,0,0.666667,0.148148" etichette="0.21,-0.012,¼;0.47,-0.012,½;0.64,-0.012,⅔" legenda="L(p)=p^2(1-p)" titolo="Likelihood der beobachteten Daten. An den zulässigen Stellen beträgt sie $\dfrac{3}{64}$ in $\dfrac14$ und $\dfrac18$ in $\dfrac12$. Auf ganz $[0,1]$ erreicht sie das Maximum $\dfrac{4}{27}$ in $\dfrac23$."}
:::

:::osservazione{#invarianza-mle titolo="Schätzung nach einer Umparametrisierung"}
Das exponentielle Modell kann in Form der Rate $\lambda$ oder der mittleren Dauer $\eta=\dfrac1\lambda$ geschrieben werden, wobei $\eta$ gelesen wird. Wenn die Maximum-Likelihood-Schätzung $\dfrac14$ pro Minute beträgt, beträgt die mittlere Dauer $4$ Minuten.

Für ein allgemeines Modell soll $\eta=g(\theta)$ ein neuer Parameter sein, mit $g$ Eins-zu-Eins, d.h., jeder zulässige Wert von $\eta$ entspricht einem und nur einem Wert von $\theta$. Die Wahrscheinlichkeit in der Funktion von $\eta$ ist $L(g^{-1}(\eta))$, also nimmt sie an der Stelle $\eta=g(\theta)$ den gleichen Wert an, den $L$ bei $\theta$ nimmt. Wenn das Maximum in $\theta$ $\widehat\theta$ beträgt, dann liegt das Maximum in $\eta$ bei $g(\widehat\theta)$.

Erwartungstreue, die von der Erwartung abhängt, wird stattdessen für jeden Parameter separat überprüft. Im Exponentialmodell $\bar X$ ist ein erwartungstreuer Schätzer von $\eta=\dfrac1\lambda$, während $\dfrac1{\bar X}$ positive Schätzer von $\lambda$ ist (Bemerkung "Bias bei der Schätzung einer exponentiellen Rate").
:::

## Maximum-Likelihood-Schätzung in gängigen Modellen

::::teorema{#mle-bernoulli titolo="Maximum-Likelihood-Schätzung für die Bernoulli-Verteilung"}
$x_1,\ldots,x_n$ werden Beobachtungen unabhängiger Bernoulli-Studien mit Parameter $p\in[0,1]$. Bei $k=\sum_i x_i$, der Anzahl der Erfolge, beträgt die Maximum-Likelihood-Schätzung $\widehat p=\dfrac{k}{n}$, der Anteil der Erfolge in der Stichprobe. Mit $20$ kontrollierten und $3$ defekten Stücken erhalten Sie $\widehat p=\dfrac{3}{20}=0{,}15$.

:::dimostrazione
Die Wahrscheinlichkeit ist $L(p)=p^k(1-p)^{n-k}$. Wenn $0<k<n$, für $0<p<1$ die Log-Likelihood $\ell(p)=k\log p+(n-k)\log(1-p)$ und hat die Ableitung
$$
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}
=\frac{k-np}{p(1-p)}.
$$
Der Nenner ist positiv, also ist die Ableitung positiv für $p<\dfrac{k}{n}$ und negativ für $p>\dfrac{k}{n}$. Am Endpunkt ist die Wahrscheinlichkeit Null, weil $p^k=0$ bei $p=0$ bei $k>0$ und $(1-p)^{n-k}=0$ bei $p=1$ bei $n-k>0$. Das Maximum liegt somit bei $\dfrac kn$. Wenn $k=0$, die Wahrscheinlichkeit ist $(1-p)^n$, die verringert, und das Maximum ist bei $0$. Wenn $k=n$, es ist $p^n$, die erhöht, und das Maximum ist bei $1$.
:::
::::

:::esempio{titolo="Schätzung der Rate einer Exponentialverteilung"}
Für unabhängige exponentielle Beobachtungen mit Rate $\lambda>0$, lassen $s=\sum_i x_i$ und annehmen $s>0$. Die Wahrscheinlichkeit ist $L(\lambda)=\lambda^ne^{-\lambda s}$, also ist die Log-Likelihood $\ell(\lambda)=n\log\lambda-\lambda s$ und seine Ableitung $\ell'(\lambda)=\dfrac{n}{\lambda}-s$. Die einzige Null ist $\widehat\lambda=\dfrac ns$, und die Ableitung ist positiv vor diesem Punkt und negativ nach ihm, so $\dfrac ns$ ist das Maximum. Für die Zeiten $2,3,7$ Minuten, $s=12$ und $\widehat\lambda=\dfrac{3}{12}=\dfrac14\,\mathrm{min}^{-1}$. Die Schätzung $\dfrac14$ ist das Gegenstück des beobachteten Mittelwertes $4$, also fällt sie mit der Schätzung der Methode der Momente des Beispiels "Ein Mittelwert mit zwei Interpretationen" zusammen.

::grafico{f="3*log(x)-12*x" xmin=-0.06 xmax=0.9 ymin=-12.5 ymax=1.3 nomi="λ,ℓ" punti="0.25,-7.1589,pieno" segmenti="0.25,0,0.25,-7.1589" etichette="0.27,0.6,¼" legenda="\ell(\lambda)=3\log\lambda-12\lambda" titolo="Log-Likelihood der Zeiten $2$, $3$ und $7$ Minuten. Sie erreicht in $\lambda=\dfrac14$ ihr Maximum mit Wert $3\log\dfrac14-3\approx-7{,}16$."}
:::

:::osservazione{#mle-poisson titolo="Schätzung der Poisson-Intensität"}
Für unabhängige Poisson-Beobachtungen mit Parameter $\lambda\ge0$ ist das Produkt der Massen
$$
L(\lambda)=\frac{e^{-n\lambda}\lambda^{s}}{\prod_i x_i!},
\qquad s=\sum_i x_i.
$$
Kapitel 5 definiert die Poisson-Distribution für $\lambda>0$. Hier ist auch $\lambda=0$ erlaubt; es entspricht einer Variable gleich $0$ mit Wahrscheinlichkeit $1$, und diese Verteilung wird degeneriert genannt.

Wenn $s>0$, für $\lambda>0$ haben wir $\ell'(\lambda)=\dfrac{s}{\lambda}-n$. Die Ableitung ist positiv für $\lambda<\dfrac{s}{n}$ und negativ für $\lambda>\dfrac{s}{n}$, so dass die Schätzung $\dfrac{s}{n}=\bar x$ ist. Mit den Zählungen $1,0,2,1,1$, $s=5$ und $\widehat\lambda=\dfrac55=1$.

Wenn $s=0$, das heißt, wenn alle Zählungen Null sind, entspricht das Produkt $e^{-n\lambda}$, was in $\lambda$ sinkt. Wenn $\lambda=0$ erlaubt ist, beträgt das Maximum $\lambda=0$. Wenn das Modell $\lambda>0$ benötigt, nähert sich die Wahrscheinlichkeit $1$ als $\lambda\to0^+$, ohne diesen Wert zu erreichen, also hat es kein Maximum.
:::

:::osservazione{#correzione-tasso titolo="Verzerrung bei der Schätzung einer Exponentialrate"}
Das Gesetz von Form $n$ und Rate $\lambda$ (Kapitel 6) hat Dichte $\dfrac{\lambda^n}{\Gamma(n)}a^{n-1}e^{-\lambda a}$ für $a>0$. Für ganze $n$, $\Gamma(n)=(n-1)!$, weil $\Gamma(1)=1$ und $\Gamma(k+1)=k\Gamma(k)$. Die Summe $A=\sum_iX_i$ der $n$ unabhängigen exponentiellen Zeiten mit der Rate $\lambda$ hat diese Verteilung (Kapitel 8), so dass seine Dichte ist
$$
f_A(a)=\frac{\lambda^n a^{n-1}e^{-\lambda a}}{(n-1)!},\qquad a>0.
$$
Für $n>1$ wird den Erwartungswert von $\dfrac1A$ durch die Integration von $\dfrac1a f_A(a)$ erreicht. Da $(n-1)!=(n-1)\cdot(n-2)!$, hat es
$$
E\left[\frac1A\right]=\int_0^{+\infty}\frac{\lambda^n a^{n-2}e^{-\lambda a}}{(n-1)!}\,da=\frac{\lambda}{n-1}\int_0^{+\infty}\frac{\lambda^{n-1}a^{n-2}e^{-\lambda a}}{(n-2)!}\,da=\frac{\lambda}{n-1}.
$$
Das letzte Integral entspricht $1$, weil es das Integral der Gammadichte mit Form $n-1$ und Geschwindigkeit $\lambda$ ist.

Der Maximum-Likelihood-Schätzer $\dfrac nA$ hat daher Erwartungswert $\dfrac{n}{n-1}\lambda$ und positive Bias $\dfrac{\lambda}{n-1}$. Bei $n=4$ und $\lambda=3$ beträgt die Erwartungswert $\dfrac43\cdot3=4$ und die Tendenz $1$. Der Schätzer $\dfrac{n-1}{A}$ hat stattdessen Erwartungswert $\lambda$, also ist er erwartungstreu. Für die Zeiten $2,3,7$ Minuten beträgt die Maximum-Likelihood-Schätzung $\dfrac{3}{12}=\dfrac14$, während die erwartungstreue Schätzung $\dfrac{2}{12}=\dfrac16$ pro Minute beträgt.
:::

:::osservazione{#mle-normale titolo="Mittelwert und Varianz der Normalverteilung"}
Bei einer unabhängigen Normalprobe mit mittlerem $\mu$ und Varianz $v=\sigma^2>0$ ist der Logarithmus des Erzeugnisses der Dichten
$$
\ell(\mu,v)=-\frac n2\log(2\pi v)-\frac{1}{2v}\sum_{i=1}^n(x_i-\mu)^2 .
$$
Die Log-Likelihood hängt von $\mu$ nur bis $\sum_i(x_i-\mu)^2$ mit einem negativen Zeichen ab. Erweiterung des Quadrats und Verwendung von $\sum_i(x_i-\bar x)=0$ gibt
$$
\sum_{i=1}^n(x_i-\mu)^2
=\sum_{i=1}^n(x_i-\bar x)^2+n(\bar x-\mu)^2,
$$
das kleinste für $\mu=\bar x$ ist. Die maximale Varianz von $\mu$ beträgt also $\widehat\mu=\bar x$.

Wird die Varianz ebenfalls geschätzt, ersetzen Sie $\mu=\bar x$. indiziert mit $d$ die Summe der Quadrate der Abweichungen von $\bar x$, erhalten Sie
$$
\ell'(v)=-\frac{n}{2v}+\frac{d}{2v^2}
=\frac{d-nv}{2v^2}.
$$
Für $d>0$ ist die Ableitung positiv für $v<\dfrac dn$ und negativ für $v>\dfrac dn$, also ist das Maximum bei $v=\dfrac dn$. Der Divisierer ist $n$, also fällt die Schätzung mit der beschreibenden Varianz von Kapitel 2 zusammen und nicht mit $s^2$. Für die Daten $1,3,5$, $\widehat\mu=3$ und $\widehat v=\dfrac83$ gelten dieselben Werte wie die Methode der Momente. Ist der Mittelwert bekannt, wird die Summe der Quadrate über den bekannten Mittelwert berechnet und der Divisierer bleibt $n$.

Wenn $d=0$, d.h., wenn alle Daten gleich sind, wächst die Log-Likelihood ohne gebunden als $v\to0^+$. Da $v=0$ im normalen Modell nicht erlaubt ist, gibt es in diesem Fall kein Maximum.
:::

## Parameterabhängiger Träger

:::esempio{#uniforme titolo="Schätzung einer Intervallgrenze der Gleichverteilung"}
Zwei Zahlen, die unabhängig von einer gleichmäßigen Verteilung auf $[0,\theta]$, mit unbekannter $\theta>0$, sind $x_1=1$ und $x_2=2$. Die Wertemenge, bei der die Dichte positiv ist, wird als Träger bezeichnet, und hier ist es das Intervall $[0,\theta]$. In Kapitel 6 wird die Dichte von $U(0,\theta)$ als $\dfrac1\theta$ am $(0,\theta)$ definiert. Hier wird es gleich $\dfrac1\theta$ auch an den Endpunkten $0$ und $\theta$ und Null anderswo genommen. Der Wert einer Dichte an einem einzigen Punkt ändert sich nicht, da die Wahrscheinlichkeit eines einzelnen Punktes Null ist (Kapitel 6, Wahrscheinlichkeit an einem Punkt).

Wenn $\theta<2$, die Beobachtung $2$ außerhalb der Stütze liegt, ist ihre Dichte gleich Null und damit $L(\theta)=0$. Wenn $\theta\ge2$, beide Beobachtungen liegen in $[0,\theta]$ und $L(\theta)=\dfrac1\theta\cdot\dfrac1\theta=\theta^{-2}$. Die Nummer $(2,0)$ ist vom linken Zweig ausgeschlossen, während die Nummer $(2,\dfrac14)$ in den rechten Zweig einbezogen ist. Der Sprung erfolgt bei $\theta=2$, dem ersten Wert, für den die Beobachtung $2$ zu $[0,\theta]$ gehört.

Bei $n$ Beobachtungen werden $x_1,\ldots,x_n$ unabhängige Beobachtungen von $U(0,\theta)$, mit nicht negativen Daten und maximal $m>0$ beobachtet. Werte $\theta<m$ haben Wahrscheinlichkeit Null, während für $\theta\ge m$ man $L(\theta)=\theta^{-n}$ hat. Die Funktion ist streng reduziert für $\theta\ge m$, so dass das Maximum bei $\widehat\theta=m$ liegt.

Die gleiche Überprüfung, Beobachtung durch Beobachtung, ist erforderlich, wenn sich den Träger mit $\theta$ bewegt, wie im Beispiel "Ein Intervall von Maximierern" am Ende dieses Abschnitts.

::grafico{curve="t,0,0.1,2;t,1/(t*t),2,5.3" xmin=-0.35 xmax=5.5 ymin=-0.075 ymax=0.39 punti="2,0,vuoto;2,0.25,pieno" segmenti="2,0,2,0.25" nomi="θ,L" legenda="L(\theta)=0;L(\theta)=\theta^{-2}" titolo="Für die Daten 1 und 2 liegt das Maximum von L am Rand θ = 2."}
:::

::::teorema{#massimo-corretto titolo="Korrektur des Maximums bei Gleichverteilung"}
Bei vier Beobachtungen von $U(0,10)$ liegt das Maximum der Stichprobe nie über $10$, so dass es im Durchschnitt unter $10$ bleibt; seine Erwartung beträgt $8$. Die Maximum-Likelihood-Schätzung $m$ ist daher verzerrt, und das Theorem gibt den Faktor an, der es korrigiert.

Für eine unabhängige Stichprobe der Größe $n$ von $U(0,\theta)$ hat das Maximum $M=\max_i X_i$ Erwartungswert $E[M]=\dfrac{n}{n+1}\theta$. Der Schätzwert $\dfrac{n+1}{n}M$ ist daher für $\theta$ unbeeindruckt.

Die Schätzung $2\bar x$ der Methode der Änderungsanträge ergibt sich stattdessen aus dem theoretischen Mittelwert $\dfrac{\theta}{2}$. Die erwartungstreue Regel verwendet nur die größte Beobachtung, während die Schätzung der Methode der Momente den Mittelwert aller Daten verwendet. Mit den Daten $2,3,9$ gibt die erste $\dfrac43\cdot9=12$, die zweite $2\cdot\dfrac{14}{3}=\dfrac{28}{3}\approx9{,}33$.

::grafico{curve="t,4*t^3/10000,0,10" xmin=-0.8 xmax=12 ymin=-0.04 ymax=0.46 nomi="m,y" segmenti="10,0,10,0.4;8,0,8,0.2048" punti="8,0.2048,pieno;10,0.4,pieno" etichette="7.3,0.25,E[M] = 8" legenda="f_M(m)=\dfrac{4m^3}{10^4}" titolo="Dichte des Maximums von vier Beobachtungen aus $U(0,10)$. Sie konzentriert sich nahe dem Randpunkt $10$, ihr Erwartungswert beträgt jedoch $\dfrac45\cdot10=8$."}

:::dimostrazione
Das Ereignis $\{M\le m\}$ fällt mit dem Ereignis zusammen, dass alle Beobachtungen kleiner oder gleich $m$ sind. Für $0\le m\le\theta$ ist jede Beobachtung höchstens $m$ mit Wahrscheinlichkeit $\dfrac m\theta$ und durch Unabhängigkeit multiplizieren sich die $n$ Wahrscheinlichkeiten. Man erhält
$$
P_\theta(M\le m)=\left(\frac{m}{\theta}\right)^n .
$$
Die Dichte von $M$ ist die Ableitung der Verteilungsfunktion (Kapitel 6), so dass sie $0<m<\theta$ gleich $\dfrac{nm^{n-1}}{\theta^n}$ ist. Daher
$$
E[M]=\int_0^\theta m\cdot\frac{nm^{n-1}}{\theta^n}\,\mathrm dm=\frac{n}{\theta^n}\int_0^\theta m^n\,\mathrm dm
=\frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1}=\frac{n}{n+1}\theta .
$$
Die Multiplikation um $\dfrac{n+1}{n}$ gibt einen Schätzwert mit Erwartungswert $\theta$. Bei vier Beobachtungen ist der Faktor beispielsweise $\dfrac54$, und ein beobachtetes Maximum von $8$ ergibt eine Schätzung von $10$. Der Faktor $\dfrac{n+1}{n}$ nähert sich einem dem Wachstum von $n$, da die Wahrscheinlichkeit, mindestens eine Daten in der Nähe des Extrems zu beobachten, mit der Anzahl der unabhängigen Beobachtungen steigt; mit $n=20$ ist der Faktor $1{,}05$ wert.
:::
::::

:::attenzione
Die Schätzung der Methode der Momente kann einen Endpunkt ergeben, der kleiner ist als ein beobachteter Wert. Für die Daten $1,1,7$, $\bar x=3$ und damit $2\bar x=6$, während die Beobachtung $7$ einen Endpunkt von mindestens $7$ erfordert. Die Methode der Momente erfordert nur den Mittelwert der Verteilung, $\dfrac\theta2$, um den beobachteten Mittelwert zu entsprechen, und sie prüft nicht, ob jede Beobachtung in $[0,\theta]$ liegt. Höchstwahrscheinlich hat jede $\theta<7$ Wahrscheinlichkeit Null, also ist die Schätzung $7$.
:::

:::esempio{titolo="Ein Intervall von Maximalstellen"}
Für das Modell $U(\theta,\theta+2)$ wird die Dichte $\dfrac12$ auf dem geschlossenen Intervall $[\theta,\theta+2]$ verwendet, das den Träger ist. Die Beobachtungsstärke liegt bei $a$ dem beobachteten Minimum und bei $b$ dem beobachteten Maximum, alle Beobachtungen liegen genau in der Unterlage, wenn
$$
\begin{cases}
\theta\le a,\\
\theta+2\ge b.
\end{cases}
$$
Die Werte von $\theta$, die beide Bedingungen erfüllen, bilden das Intervall $[b-2,a]$, das bei $b-a\le2$ nicht leer ist. In diesem Intervall ist die gemeinsame Dichte konstant, da jede Beobachtung den gleichen Faktor $\dfrac12$ beisteuert. Für die Daten $3$ und $4$, $[b-2,a]=[2,3]$ maximieren alle Werte von $2$ bis $3$, Endpunkte eingeschlossen, die Wahrscheinlichkeit. In diesem Modell ist die Maximum-Likelihood-Schätzung nicht einzigartig, da jede $\theta\in[2,3]$ eine Schätzung ist. Wenn stattdessen $b-a>2$, kein Wert von $\theta$ alle Daten in den Träger platziert, und die Wahrscheinlichkeit ist Null für jeden $\theta$.
:::

## Konsistenz und Effizienz

:::definizione{#consistenza titolo="Konsistenz in Wahrscheinlichkeit"}
Für Bernoulli-Tests mit $p=0{,}4$, die relative Erfolgshäufigkeit $\bar X_n$ nach $n$ Prüfungen $0{,}4$ mindestens $0{,}1$ Wahrscheinlichkeit am höchsten $\dfrac{0{,}4\cdot0{,}6}{n\cdot0{,}1^2}$, für die Ungleichung von Chebyschev (Kapitel 8). Die Grenze ist $0{,}24$ für $n=100$ und $0{,}06$ für $n=400$ und neigt zu Null zu wachsen $n$.

Eine Folge von $T_n$ Schätzern, einer für jede Zahl $n$, ist **konsistent** für $\theta$, wenn sie in der Wahrscheinlichkeit mit dem Parameter (Kapitel 8, Gesetz der großen Zahlen) übereinstimmt, d.h. wenn sie für jeden $\varepsilon>0$ und jeden $\theta\in\Theta$ Wert hat
$$
\lim_{n\to\infty}P_\theta(|T_n-\theta|>\varepsilon)=0.
$$
Das Symbol $P_\theta$ bezeichnet eine berechnete Wahrscheinlichkeit, vorausgesetzt, dass $\theta$ der wahre Wert des Parameters ist, wie $E_\theta$. Das Ereignis $\{|T_n-\theta|>\varepsilon\}$ enthält die Stichproben, bei denen der Fehler der Schätzung die Schwelle $\varepsilon$ übersteigt.

Ein großer Schätzer gibt mit einer recht großen Zahl von Daten eine Schätzung, die von dem Parameter weniger als $\varepsilon$ mit einer Wahrscheinlichkeit von $1$ entfernt ist. Ungewolltheit betrifft stattdessen die Erwartung bei einem festen Stichprobenumfang. Die beiden Beispiele am Ende dieses Abschnitts zeigen einen Schätzer, der verzerrt und konsistent ist und einer, der erwartungstreu und nicht konsistent ist.
:::

:::teorema{#consistenza-mse titolo="Mittlerer quadratischer Fehler und Konsistenz"}
Wenn $MSE_\theta(T_n)\to 0$ für jeden $\theta\in\Theta$ ist, dann $T_n$ ist konsistent.

Markovs Ungleichung (Kapitel 8) besagt, dass, wenn $Y\ge0$ endliche Erwartung und $a>0$ hat, dann $P(Y\ge a)\le\dfrac{E[Y]}{a}$. Auf $Y=(T_n-\theta)^2$ mit $a=\varepsilon^2$ angewendet, da die Ereignis $\{|T_n-\theta|>\varepsilon\}$ in $\{(T_n-\theta)^2\ge\varepsilon^2\}$ enthalten ist, gibt es
$$
P_\theta(|T_n-\theta|>\varepsilon)
\le \frac{MSE_\theta(T_n)}{\varepsilon^2}.
$$
Die rechte Seite neigt zu Null, so dass die linke Seite auch. Da $MSE_\theta(T_n)=\operatorname{Var}_\theta(T_n)+b_\theta(T_n)^2$ hält die Bedingung, wenn die Vorspannung und die Varianz beide auf Null neigen. Für den Mittelwert einer unabhängigen Stichprobe mit endlicher Varianz beträgt der mittlere Quadratfehler $\dfrac{\sigma^2}{n}$ und neigt zu Null. Mit $\sigma^2=9$, $\varepsilon=0{,}5$ und $n=100$ gilt die Grenze $\dfrac{9}{100\cdot0{,}25}=0{,}36$.
:::

:::esempio{titolo="Verzerrung und Konsistenz können gleichzeitig auftreten"}
Die maximale $M_n$ einer Stichprobe von $U(0,\theta)$ hat den Erwartungswert $\dfrac{n}{n+1}\theta$, so dass sie für alle $n$ verzerrt ist. Jede Beobachtung liegt in $[0,\theta]$, also $M_n\le\theta$, und der Fehler $|M_n-\theta|$ übersteigt $\varepsilon$ nur, wenn $M_n<\theta-\varepsilon$. Für $0<\varepsilon<\theta$, mit $P_\theta(M_n\le m)=\left(\dfrac m\theta\right)^n$ mit $m=\theta-\varepsilon$,
$$
P_\theta(|M_n-\theta|>\varepsilon)
=P_\theta(M_n<\theta-\varepsilon)
=\left(1-\frac{\varepsilon}{\theta}\right)^n.
$$
Die Basis liegt zwischen Null und Eins, also neigt die Leistung zu Null. Für $\varepsilon\ge\theta$ ist die Wahrscheinlichkeit bereits Null. Das Stichprobenmaximum ist daher auch ohne Korrektur konsistent.

::grafico{xmin=-0.8 xmax=21.5 ymin=-0.08 ymax=1.1 nomi="n,P" punti="1,0.9;2,0.81;3,0.729;4,0.6561;5,0.5905;6,0.5314;7,0.4783;8,0.4305;9,0.3874;10,0.3487;11,0.3138;12,0.2824;13,0.2542;14,0.2288;15,0.2059;16,0.1853;17,0.1668;18,0.1501;19,0.1351;20,0.1216" titolo="Werte von $\left(1-\dfrac{\varepsilon}{\theta}\right)^n$ mit $\dfrac{\varepsilon}{\theta}=\dfrac{1}{10}$ für $n$ von $1$ bis $20$. Für $n=20$ beträgt die Wahrscheinlichkeit eines Fehlers größer als $\varepsilon$ etwa $0{,}12$."}
:::

:::attenzione
Betrachten wir eine Stichprobe aus einer Population mit positiver Varianz und dem Schätzer $T_n=X_1$, der nur die erste Beobachtung verwendet, was auch immer $n$ ist. Es ist für den Mittelwert erwartungstreu, weil $E[X_1]=\mu$. Die Verteilung von $X_1$ ändert sich jedoch nicht, wenn $n$ wächst. Wenn zum Beispiel die Grundgesamtheit normal ist mit Standardabweichung $\sigma=1$, haben Sie $P(|X_1-\mu|>1)\approx0{,}32$ pro $n$, und diese Wahrscheinlichkeit ist nicht auf Null. Der Schätzwert ist daher bei jeder Stichprobengröße erwartungstreu, aber nicht konsistent.
:::

:::osservazione{#efficienza titolo="Genauigkeitsvergleich unter festen Bedingungen"}
Für zwei unabhängige Beobachtungen mit der gleichen Mittelwert und Varianz $\sigma^2>0$, berücksichtigen $T=\dfrac{X_1+X_2}{2}$ und $U=\dfrac{3X_1+X_2}{4}$. Die Gewichte in beiden Kombinationen summieren sich auf eins, so dass beide Schätzer für den Mittelwert erwartungstreu sind. Die Varianzen sind in der Formel für die Varianz einer Linearkombination unabhängiger Variablen (Kapitel 7) ausgedrückt
$$
\operatorname{Var}(T)=\frac{1+1}{4}\sigma^2=\frac{\sigma^2}{2},\qquad
\operatorname{Var}(U)=\frac{9+1}{16}\sigma^2=\frac{5\sigma^2}{8}.
$$
Die mittlere $T$ ist mit den gleichen Daten genauer, da ihre Varianz kleiner ist.

Bei zwei erwartungstreuen Schätzwerten desselben Parameters, bei demselben Modell und mit derselben Stichprobengröße ist der **relative Wirkungsgrad** von $T$ gegenüber $U$ das Verhältnis der Varianzen $\dfrac{\operatorname{Var}(U)}{\operatorname{Var}(T)}$. Hier ist es $\dfrac{5}{8}\cdot2=\dfrac54$, also ist $T$ effizienter als $U$. Sind die beiden Beobachtungen nicht unabhängig, so enthält die Varianz auch den Kovarianzbegriff (Kapitel 7).

Wenn einer der beiden Schätzer verzerrt ist, werden die mittleren Quadratfehler verglichen, da sie auch die Schätzfehler enthalten, wie im folgenden Beispiel.
:::

:::esempio{titolo="Parameterabhängigkeit des Vergleichs"}
$X$ sei eine Messung mit mittlerem $\theta$ und Varianz $1$. Vergleich $T=X$ und $U=\dfrac X2$. Für $T$ beträgt der mittlere Quadratfehler $1$. Für $U$ beträgt die Varianz $\dfrac14$ und die Bias $\dfrac\theta2-\theta=-\dfrac{\theta}{2}$, also $MSE_\theta(U)=\dfrac14+\dfrac{\theta^2}{4}=\dfrac{1+\theta^2}{4}$. Für $\theta=0$ hat die zweite Regel einen Quadratfehler $\dfrac14$, für $\theta=2$ dagegen einen Quadratfehler $\dfrac54$. Der Schätzer $U$ halbiert die Messung, so dass er weniger als $T$ für jeden $\theta$ ändert, aber eine Verzerrung, die mit $|\theta|$ wächst. Man hat $\dfrac{1+\theta^2}{4}<1$ genau, wenn $\theta^2<3$, also $U$ den kleineren Fehler für $|\theta|<\sqrt3$ und den größeren Fehler für $|\theta|>\sqrt3$ hat.

::grafico{f="1;(1+x^2)/4" xmin=-3.1 xmax=3.1 ymin=-0.25 ymax=2.9 nomi="θ,R" punti="-1.73205,1;1.73205,1;0,0.25;2,1.25" segmenti="-1.73205,0,-1.73205,1;1.73205,0,1.73205,1" legenda="MSE_\theta(T);MSE_\theta(U)" titolo="Nahe null liegt die Kurve von U unter der Geraden von T. Bei θ gleich −√3 oder √3 stimmen die beiden Fehler überein."}
:::
