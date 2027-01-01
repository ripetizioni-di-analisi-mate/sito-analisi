---
titolo: "Maßtheorie und Lebesgue-Integral"
sommario: "Messbarkeit, einfache Funktionen, Integral, Satz von der monotonen Konvergenz, Lemma von Fatou, Satz von der majorisierten Konvergenz und die Sätze von Tonelli und Fubini."
---

## Sigma-Algebren und Maße

:::definizione{#misura titolo="Maßraum"}
Eine Sigma-Algebra $\mathcal A$ von $X$ enthält $X$ und ist für ergänzende und nummerierbare Verbindungen geschlossen. Eine **Messung** ist eine Funktion $\mu:\mathcal A\to[0,+\infty]$ mit $\mu(\varnothing)=0$ und
$$
\mu\left(\bigcup_{n=1}^{\infty}E_n\right)=\sum_{n=1}^{\infty}\mu(E_n)
$$
für paarweise disjunkt messbare Mengen. Der Triple $(X,\mathcal A,\mu)$ ist ein Maßraum. Monotonie und zählbare Subadditivität folgen. Eine Eigenschaft ist fast überall gültig, wenn die Ausnahmen in einem messbare Menge von Null enthalten sind. Zählmaß weist jede Zahl der Elemente zu, so dass Integrale zu Summen werden.
:::

:::osservazione
Die Sigma-Algebra gibt an, welche Teilmengen gemessen werden können. Die Schließung für ergänzende und nummerierbare Verbindungen führt auch zu einer Schließung für nummerierbare Schnitte. Wenn z. B. $E_n$ die Bedingung beschreibt, dass ein Wert eine Schwelle in Schritt $n$ überschreitet, ist das Ereignis, bei dem der Zustand unendlich oft auftritt, $\bigcap_{k=1}^\infty\bigcup_{n\ge k}E_n$. Die beiden Vorgänge der Sigma-Algebra gewährleisten, dass auch diese Kombination messbar ist.

Zählbare Zusatzfähigkeit gilt für eine disjunkte Familie. Überlappen sich die Sets, ersetzen sie zuerst durch die aufeinander folgenden neuen Stücke $E_1$, $E_2\setminus E_1$, $E_3\setminus(E_1\cup E_2)$ und so weiter. Die Vereinigung ist unverändert und jeder Punkt wird nur einmal gezählt.
:::

:::esempio{titolo="Ein Maß auf den Blöcken einer Zerlegung"}
Lassen Sie $X=\{1,2,3,4,5,6\}$ und betrachten Sie die Blöcke $A=\{1,2\}$, $B=\{3\}$ und $C=\{4,5,6\}$. Die Familie aller Vereinigungen dieser Blöcke ist eine Sigma-Algebra. Die Ergänzung einer Vereinigung ist die Vereinigung der Blöcke, die ausgelassen sind, und jede zählbare Vereinigung wählt höchstens drei Blöcke aus. Die Zuordnung der Blöcke Massen $\dfrac14$, $\dfrac13$ bzw. $\dfrac5{12}$ ergibt ein Maß für die Gesamtmasse eins. $A\cup C$ ist $\dfrac14+\dfrac5{12}=\dfrac23$. Der Satz $\{1,3\}$ gehört nicht zum Sigma-Algebra, da er nur einen Teil des Blocks $A$ enthält. Um eine Teilmenge in diesem Raum zu messen, muss man zunächst feststellen, ob es sich um eine Vereinigung der verfügbaren Blöcke handelt. Mit dem Sigma-Algebra aller Teilmengen konnte man stattdessen den einzelnen Tonnen separate Massen zuweisen.
:::

:::esempio{titolo="Zwei überlappende Intervalle"}
Die Intervalle $[0,3]$ und $[2,4]$ haben die Maße $3$ und $2$. Ihr gemeinsamer Teil $[2,3]$ hat Maß $1$. Wir können das Maß von $[0,3]$ zu der des neuen Teils $(3,4]$ hinzufügen. Das Maß der Vereinigung ist daher $4$. Dieser Wert wird durch Abziehen der Schnittmenge von der Summe der beiden Maße ermittelt.

::grafico{linee="0,1 3,1;2,2 4,2;0,3 4,3" segmenti="0,0,0,3;2,0,2,2;3,0,3,3;4,0,4,3" etichette="1,1.25,A;2.7,2.25,B;1.7,3.25,A ∪ B" xmin=-0.5 xmax=4.6 ymin=-0.3 ymax=3.8 titolo="Die Projektionen der Strecken markieren die Endpunkte von $A=[0,3]$ und $B=[2,4]$ sowie die Endpunkte ihrer Vereinigung."}

:::

## Lebesgue-Maß

:::definizione{#lebesgue titolo="Äußeres Maß und Messbarkeit"}
Für $E\subseteq\mathbb R$ definieren
$$
m^*(E)=\inf\left\{\sum_n|I_n|:E\subseteq\bigcup_n I_n,\ I_n\text{ offene Intervalle}\right\}.
$$
Eine $E$-Einheit ist nach Lebesgue messbar, wenn sie für jeden $A\subseteq\mathbb R$ $m^*(A)=m^*(A\cap E)+m^*(A\setminus E)$ wert ist. Bei messbaren Kombinationen ist die Beschränkung $m=m^*$ eine vollständige Messung: Auch jede Teilmenge eines Nullmengees ist messbar und nichtig.

Das Maß eines Intervalls entspricht seiner Länge. Singletons haben das Maß Null, also hat jeder zählbare Satz das Maß Null. Insbesondere $\mathbb Q\cap[0,1]$ hat das Maß Null, obwohl es dicht ist. In $\mathbb R^d$ verwendet die Konstruktion Abdeckungen durch Rechtecke.
:::

:::esempio{titolo="Eine dichte Nullmenge"}
Die rationalen Zahlen in $[0,1]$ als $q_1,q_2,\ldots$ aufzählen. $\varepsilon>0$ fixieren und $q_k$ mit einem offenen Intervall von $\varepsilon 2^{-k}$ umgeben. Die resultierende Abdeckung enthält alle rationalen im Intervall und hat eine Gesamtlänge $\varepsilon$. Die Definition der äußeren Maß gibt $m^*(\mathbb Q\cap[0,1])\le\varepsilon$. Da dieser Grenzwert für jeden $\varepsilon>0$ gilt, ist das Maß Null. Dichte bedeutet, dass jedes Subinterval eine rationale enthält. Die Schätzung für die Deckung betrifft die Summe der Längen, die allen Vernunftgründen zugeordnet sind.

::grafico{linee="0.2,1 0.8,1;0.05,2 0.35,2;0.725,3 0.875,3" punti="0.5,1,pieno;0.2,2,pieno;0.8,3,pieno" etichette="0.51,1.28,q₁;0.22,2.28,q₂;0.8,3.28,q₃" xmin=-0.15 xmax=1.15 ymin=-0.1 ymax=3.65 titolo="Die ersten drei Intervalle um die aufgezählten rationalen Zahlen. Die Intervalllängen nehmen ab, und die Überdeckung setzt sich für alle weiteren Indizes fort."}

:::

:::osservazione
Für eine zunehmende Abfolge messbarer Mengen ist das Maß ihrer Vereinigung der Grenzwert ihrer Maße. Um dies zu sehen, schreiben Sie die Vereinigung als die ungemeinsame Vereinigung des ersten Satzes und der aufeinander folgenden Schritte. Für eine degressive Reihenfolge erhält man die gleiche Stetigkeit von oben, wenn die erste Einheit endlich ist. In der Tat, wenden Sie den zunehmenden Fall auf die Ergänzungen im Vergleich zu der ersten Reihe. Die Finiteness erlaubt es uns, die Maße zu subtrahieren. Für die Intervalle $(n,+\infty)$ ist jedes Maß unendlich und die Kreuzung ist leer.
:::

:::esempio{titolo="Eine Nullmenge durch Entfernen offener mittlerer Drittel"}
Beginn von $C_0=[0,1]$. Im ersten Schritt entfernen Sie den offenen mittleren Drittel und behalten die beiden verbleibenden geschlossenen Intervalle. Bei jedem Schritt wird die gleiche Operation in jedem Bereich wiederholt. Nach $n$ Schritten ist der Satz $C_n$ die disjunkt-Verbindung von $2^n$ Intervallen der Länge $3^{-n}$, also $m(C_n)=\left(\dfrac23\right)^n$. Die Sätze sinken und $m(C_0)=1$. Stetigkeit von oben gibt daher Maß Null für ihre Kreuzung $C=\bigcap_n C_n$. Jeder Punkt von $C$ kann beschrieben werden, indem man das linke oder das rechte Intervall in jedem Schritt wählt. Jede unendliche Reihenfolge von Entscheidungen bestimmt einen Punkt, weil die Intervalle geschlossen und verschachtelt sind und ihre Längen auf Null neigen. Zwei Folgen, die sich zuerst in einem Schritt unterscheiden, geben verschiedene Punkte, da die beiden in diesem Schritt gewählten Intervalle disjunkt sind. Der Satz hat somit so viele Punkte wie es unendliche binäre Folgen gibt, obwohl es Maß Null hat.
:::

## Messbare und einfache Funktionen

:::definizione{#semplici titolo="Messbarkeit und Integral einfacher Funktionen"}
Eine echte Funktion $f$ ist messbar, wenn $\{x:f(x)>t\}\in\mathcal A$ pro $t\in\mathbb R$. Stetige Funktionen auf $\mathbb R$ sind Borel messbar, und punktweise Grenzwerte bewahren Messbarkeit. Eine einfache Funktion ist eine Endsumme $s=\sum_{j=1}^k a_j\mathbf1_{E_j}$ mit messbaren, voneinander getrennten Sätzen. für $a_j\ge0$,
$$
\int s\,d\mu=\sum_{j=1}^k a_j\mu(E_j),
$$
mit dem Übereinkommen $0\cdot\infty=0$. $2\mathbf1_{[0,1]}+3\mathbf1_{(1,3]}$ hat zum Beispiel einen integralen $2+6=8$. Jede nichtnegative messbare Funktion ist der punktweise Grenzwert einer zunehmenden Abfolge nichtnegativer einfacher Funktionen.
:::

:::esempio{titolo="Subniveaumengen und Approximation von unten"}
Für $f(x)=x$ von $[0,1)$ ist die Menge, in der $f>\dfrac12$ der rechte Abschnitt von $\dfrac12$ ist. Seine Ergänzung in der Definitionsmenge gibt die Punkte, in denen $f\le\dfrac12$. Wenn Sie die Achse der Werte in Amplitudenschritte schneiden $\dfrac14$, Sie erhalten vier Bänder und Sie werden jedem Punkt das untere Ende des Bandes, in dem Ihr Wert fällt. Die resultierende einfache Funktion ist $0$, $\dfrac14$, $\dfrac12$ und $\dfrac34$ in vier gleichen Messintervallen. Das Integral ist daher $\dfrac38$.

::grafico{curve="t,t,0,1" punti="1,1,vuoto" linee="0,0 0.25,0;0.25,0.25 0.5,0.25;0.5,0.5 0.75,0.5;0.75,0.75 1,0.75" segmenti="0.25,0,0.25,0.25;0.5,0,0.5,0.5;0.75,0,0.75,0.75" xmin=-0.1 xmax=1.12 ymin=-0.1 ymax=1.15 titolo="Stufen der Höhe ein Viertel unter dem Graphen von $f(x)=x$ auf $[0,1)$. Der Funktionswert jeder Stufe entspricht der unteren Grenze des jeweiligen Streifens."}

Bei einer nicht negativen messbaren Funktion wird dieselbe Konstruktion auf mehrere $2^{-n}$ heruntergefahren und über die Stufe $n$ abgeschnitten. Die Vorbilder der Bänder sind messbar. Mit $n$ steigt die Trinkation an und jeder Schritt wird in zwei geteilt. Die Näherung bleibt unter der Funktion und erhöht sich zu ihrem Wert an jedem Punkt.
:::

:::osservazione
Zur Überprüfung der Messbarkeit genügt es, rationale Schwellenwerte zu überprüfen. Wenn $f(x)>t$, dann ist es ein rationaler $q$ streng zwischen $t$ und $f(x)$. $f(x)>q>t$ impliziert dagegen $f(x)>t$. Daher
$$
\{f>t\}=\bigcup_{\substack{q\in\mathbb Q\\q>t}}\{f>q\}.
$$
Die Vereinigung rechts ist zählbar. Das gleiche Kriterium erklärt, warum das Supremum einer Folge messbarer Funktionen messbar ist. Sein Wert übersteigt $t$ genau, wenn mindestens ein Wert in der Reihenfolge $t$ übersteigt. Die entsprechende Niveaumenge ist daher die Vereinigung der Mengen $\{f_n>t\}$. Die Schlussfolgerung bleibt bestehen, wenn das Supremum den Wert Unendlichkeit nimmt. Die Anwendung auf die Negative der Funktionen gibt die Messbarkeit von Infima. Insbesondere das Infima der Reste einer messbaren Folge ist messbar. Sie können daher integriert werden, und das monotone Konvergenztheorem kann auf sie in den Beweis von Fatou's Lemma angewendet werden.
:::

## Lebesgue-Integral

:::definizione{#integrale-lebesgue titolo="Integral einer messbaren Funktion"}
Für messbare $f\ge0$ definieren
$$
\int f\,d\mu=\sup\left\{\int s\,d\mu:0\le s\le f,\ s\text{ einfach}\right\}.
$$
Für real-valued $f$, schreiben Sie $f=f^+-f^-$, wo $f^+=\max(f,0)$ und $f^-=\max(-f,0)$. Das Integral ist definiert, wenn mindestens eines der beiden Integrale endlich ist. Die Funktion ist **integrierbar** wenn $\int|f|<\infty$, in diesem Fall $\int f=\int f^+-\int f^-$. Für komplexe Funktionen integrieren Sie die reellen und Imaginärteile separat.

Zwei messbare Funktionen, die fast überall übereinstimmen, haben das gleiche Integral, wann immer es definiert wird. Also gilt $\int_0^1\mathbf1_{\mathbb Q}\,dm=0$. Für eine Riemann-integrierbare Funktion in einem kompakten Intervall stimmt das Lebesgue-Integral mit dem Riemann-Integral überein. Ein unpassender Integral, der nur bedingt konvergiert, gibt nicht die absolute Integrierbarkeit, die für $L^1$ erforderlich ist.
:::

:::esempio{titolo="Orientierter Flächeninhalt und Integral des Betrags"}
Für $f(x)=x-1$ auf $[0,2]$ ergibt der positive Teil $x-1$ rechts von $1$, während der negative Teil $1-x$ links von der Seite entspricht. Beide Bereiche entsprechen $\dfrac12$. Das Integral von $f$ ist ihr Unterschied und entspricht Null. Das Integral von $|f|$ ist ihre Summe und entspricht einer. Diese Summe bestimmt die Integrierbarkeit.

::grafico{f="x-1" area="0;x-1;0;1|x-1;0;1;2" punti="1,0,pieno" xmin=-0.2 xmax=2.2 ymin=-1.3 ymax=1.3 titolo="Beide Flächen haben den Inhalt $\dfrac12$. Die linke Fläche geht mit negativem Vorzeichen in das Integral von $f$ ein."}

:::

:::attenzione
Bei $f(x)=\dfrac1x$ von $(-1,1)$ ist der symmetrische Hauptwert Null. Die Menge des positiven und des negativen Teils ist jedoch $+\infty$ wert. Die Subtraktion dieser beiden unendlichen ist unbestimmt, so dass die vollständige Lebesgue von $f$ ist unbestimmt. Der Hauptwert schreibt eine Verbindung zwischen den beiden Schnitten der Integration vor. Die Definition des Terms "Integral" hingegen kontrolliert die beiden Teile getrennt.
:::

:::esempio{titolo="Vergleich zwischen einer Singularität und dem Verhalten im Unendlichen"}
Betrachten wir $x^{-\alpha}$ für $x>0$, mit $\alpha$ reell. Die Funktion ist stetig auf jedem geschlossenen Intervall in der positiven Halbgerade. Bei Null, zuerst über $[\varepsilon,1]$ mit $0<\varepsilon<1$ integrieren. Für $\alpha\ne1$ wird $\dfrac{1-\varepsilon^{1-\alpha}}{1-\alpha}$ erreicht. Wenn $\alpha<1$, die Potenz von $\varepsilon$ neigt zu Null und das Integral entspricht $\dfrac1{1-\alpha}$. Wenn $\alpha>1$, der gleiche Ausdruck neigt zur Unendlichkeit. Für $\alpha=1$ entspricht das abgeschnittene Integral $-\log\varepsilon$ und divergiert, da die Cutoff-Skala auf Null neigt. Für den Rest, integrieren Sie über $[1,R]$ statt. Für $\alpha\ne1$ erhalten wir $\dfrac{R^{1-\alpha}-1}{1-\alpha}$, das hat der endliche Grenzwert $\dfrac1{\alpha-1}$ genau, wenn $\alpha>1$. Für $\alpha=1$ wird $\log R$ erreicht. In beiden Fällen ist der Integrand nicht negativ, so dass die Grenzwerte der abgeschnittenen Integrale geben die Lebesgue Integral durch monotone Konvergenz. Die beiden Integrierbarkeitsbedingungen sind unvereinbar, so dass das Integral über die gesamte Halbgerade für jeden $\alpha$ unendlich ist.
:::

## Monotone Konvergenz und Lemma von Fatou

::::teorema{#convergenza-monotona titolo="Monotone Konvergenz"}
$f_n$ und $f$ sollen messbar sein. Wenn $0\le f_n\le f_{n+1}$ und $f_n\to f$ fast überall, dann
$$
\int f\,d\mu=\lim_n\int f_n\,d\mu,
$$
auch wenn der Wert unendlich ist. Daraus folgt, dass Integration mit Summen für nichtnegative Funktionen ausgetauscht werden kann.

:::dimostrazione
Monotonizität ergibt $\lim\int f_n\le\int f$. Für eine einfache Funktion $0\le s\le f$ und $0<c<1$ wachsen und bedecken die $E_n=\{f_n\ge cs\}$-Baugruppen fast überall $\{s>0\}$. Also gilt $\int f_n\ge c\int_{E_n}s\to c\int s$. Nehmen Sie das Supremum über $s$, dann lassen $c$ neigen zu $1$.
:::
::::

::::teorema{#fatou titolo="Lemma von Fatou"}
$(f_n)$ sei eine Folge nichtnegativ messbarer Funktionen. Dann gilt
$$
\int\liminf_n f_n\,d\mu\le\liminf_n\int f_n\,d\mu.
$$
Das Lemma beschränkt das Integral der Grenzwert minderwertig, auch wenn es keine integrierbaren Majorante gibt. Für $f_n=n\mathbf1_{(0,\frac1n)}$ ist der Grenzwert fast überall gleich Null und die Integrale gleich $1$, so dass die Ungleichung streng ist.

:::dimostrazione
Ungefähr der Grenzwert unter dem Infima der Reste. Für jeden $n$ sind es $h_n=\inf_{k\ge n} f_k$. Die Funktion $h_n$ ist messbar, weil sie das Infimum einer zählbaren Familie messbarer Funktionen ist. Außerdem $0\le h_n\le h_{n+1}$ und, per Definition, $h_n\to\liminf_n f_n$ Punktweise. Das **Monoton-Konvergenz-Theorem** gilt daher für $(h_n)$.

Für jeden $k\ge n$ ist es $h_n\le f_k$, also $\int h_n\,d\mu\le\int f_k\,d\mu$ wert. Die Annahme des Infimums über alle diese Indizes und dann der Grenzwert in $n$ gibt
$$
\begin{aligned}
\int\liminf_n f_n\,d\mu
&=\lim_{n\to\infty}\int h_n\,d\mu \\
&\le\lim_{n\to\infty}\inf_{k\ge n}\int f_k\,d\mu \\
&=\liminf_n\int f_n\,d\mu.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Monoton wachsende Abschneidungen ohne integrierbare Majorante"}
Auf $(0,1)$ setzen Sie sich $f_n(x)=\min(n,\dfrac1x)$. Jede $f_n$ hat endliche Integral und die Folge erhöht sich punktweise auf $\dfrac1x$. Das konstante Teil vom Teil, in dem die Funktion $\dfrac1x$ ergibt, trennen
$$
\int_0^1 f_n(x)\,dx
=\int_0^{\frac1n}n\,dx+\int_{\frac1n}^1\dfrac{dx}{x}
=1+\log n.
$$
Der Grenzwert ist unendlich, wie durch monotone Konvergenz vorhergesagt. Das Theorem gilt, weil die Funktionen nicht negativ sind und an jedem Punkt zunehmen. Seine Voraussetzungen erlauben das Fehlen eines integrierbaren Majorante.

::grafico{f="min(2,1/x);min(4,1/x);min(8,1/x)" punti="0.5,2,pieno;0.25,4,pieno;0.125,8,pieno" xmin=0.005 xmax=1 ymin=0 ymax=9 legenda="f_2;f_4;f_8" titolo="Mit wachsendem $n$ steigt die Abschneidegrenze. Der Flächeninhalt wächst wie $1+\log n$ gegen unendlich."}

:::

:::osservazione
In den Rechtecken im Beispiel für Fatous Lemma schrumpft die Stütze, während die Höhe wächst. Das Produkt der Basis und Höhe bleibt eins. Für jeden $x>0$ ist der Index, über den der Träger $x$ ausschließt, vom Punkt abhängig, also ist der punktweise Grenzwert Null, obwohl jeder Integral gleich einer ist.

::grafico{linee="0,2 0.5,2 0.5,0;0,4 0.25,4 0.25,0;0,8 0.125,8 0.125,0" etichette="0.49,2.4,n = 2;0.27,4.38,n = 4;0.18,8.3,n = 8" xmin=-0.05 xmax=0.65 ymin=-0.2 ymax=9.1 titolo="Die Rechtecke der Folge im Beispiel zum Lemma von Fatou haben alle den Flächeninhalt $1$. Ihre Träger ziehen sich auf $0$ zusammen."}

:::

:::esempio{titolo="Eine Summe von Stufen mit zunehmender Höhe"}
Für jede positive ganze Zahl $k$, lass $I_k=(2^{-k},2^{1-k}]$. Diese disjunkte Intervalle decken $(0,1]$. $f(x)=k$ setzen, wenn $x\in I_k$. Die Funktion ist messbar und wächst ohne Schranke, da $x$ von rechts Null annähert. Die Teilsumme $s_N=\sum_{k=1}^N k\mathbf1_{I_k}$ ist Null in den ausgelassenen Intervallen, so dass $s_N$ punktweise auf $f$ erhöht. Da jedes Intervall Länge $2^{-k}$ hat,
$$
\int_0^1s_N\,dm=\sum_{k=1}^N \frac{k}{2^k}
=2-\frac{N+2}{2^N}.
$$
Die letzte Gleichheit folgt durch die Induktion. Es hält für $N=1$, und vorbei von $N$ bis $N+1$ fügt $\dfrac{N+1}{2^{N+1}}$ auf beiden Seiten. Da $\dfrac{N+2}{2^N}$ auf Null neigt, gibt die monotone Konvergenz ein Integral von zwei. In diesem Beispiel kompensierten die Schrumpfbreiten der Intervalle die wachsenden Höhen.
:::

## Dominierte Konvergenz

::::teorema{#dominata titolo="Dominierte Konvergenz"}
$f_n$ und $f$ sollen messbar sein. Wenn $f_n\to f$ fast überall und es gibt $g\in L^1(\mu)$ so dass $|f_n|\le g$ fast überall für jeden $n$, dann $f\in L^1(\mu)$ und
$$
\int|f_n-f|\,d\mu\to0,\qquad \int f_n\,d\mu\to\int f\,d\mu.
$$
Bei $f_n(x)=\dfrac{e^{-x}}{1+\dfrac{x}{n}}$ auf $(0,\infty)$ ist die dominierende Funktion $e^{-x}$ integrierbar und fällt mit dem Limit zusammen. Das Theorem gibt daher der Grenzwert der Integralen, ohne uns zu verpflichten, jeden Quotient zu integrieren.

:::dimostrazione
Wenden Sie Fatous Lemma auf den Unterschied zwischen einer integralen oberen Schranke und dem Fehler an. Außerhalb der Vereinigung der außergewöhnlichen Sätze, alle Grenzwerte und Punktweise Konvergenz halten, so $|f|\le g$ hält auch dort. Die Grenzfunktion und jeder Term der Folge sind daher integrierbar. Die Dreiecksungleichung gibt $0\le |f_n-f|\le 2g$ fast überall. Die Funktionen $2g-|f_n-f|$ sind daher messbar, nicht negativ fast überall und konvergieren fast überall auf $2g$. Wir können sie auf einem gemeinsamen Nullmenge neu definieren, bevor wir **Fatous Lemma** anwenden, was
$$
\begin{aligned}
\int 2g\,d\mu
&\le\liminf_n\int (2g-|f_n-f|)\,d\mu \\
&=\int 2g\,d\mu-\limsup_n\int|f_n-f|\,d\mu.
\end{aligned}
$$
Da $\int 2g\,d\mu$ endlich ist, folgt daraus $\limsup_n\int|f_n-f|\,d\mu\le0$. Die Fehlerintegratoren sind nicht negativ und neigen daher zu Null. Schließlich, $\left|\int f_n\,d\mu-\int f\,d\mu\right|\le\int|f_n-f|\,d\mu$, so dass die Integrale der Funktionen zusammenlaufen als auch.
:::
::::

:::esempio{titolo="Wahl einer Majorante auf einer Halbgeraden"}
Um die Dominanz in diesem Beispiel zu überprüfen, beachten Sie, dass der Nenner mindestens einer für jeden $n$ und jeden $x>0$ ist. Das Exponential ist daher eine obere Schranke unabhängig vom Index. Da $\int_0^\infty e^{-x}\,dx=1$ ist die dominierende Funktion über die betreffende Definitionsmenge integrierbar. Für jeden festen $x$ tendiert $\dfrac xn$ zu Null. Das Theorem gibt der Grenzwert ohne die quotient getrennt für jeden $n$.

::grafico{f="exp(-x);exp(-x)/(1+x);exp(-x)/(1+x/4)" xmin=0 xmax=5 ymin=0 ymax=1.12 legenda="e^{-x};f_1;f_4" titolo="Die Funktion $e^{-x}$ ist eine gemeinsame Majorante von $f_1$ und $f_4$ und stimmt mit dem punktweisen Grenzwert überein."}

Wenn eine Funktion eine Singularität hat oder ihre Definitionsmenge frei ist, können unterschiedliche Grenzwerte für verschiedene Teile der Definitionsmenge verwendet werden. Für $f_n(x)=\dfrac{1}{(1+x^2)(1+\dfrac{x}{n})}$ auf $(0,\infty)$ zum Beispiel die dominierende Funktion $1$ auf $(0,1]$ und $x^{-2}$ auf $(1,\infty)$. Beide Stücke sind integrierbar und der punktweise Grenzwert ist $\dfrac1{1+x^2}$. Der Grenzwert der Integrale ist daher $\dfrac{\pi}{2}$.
:::

:::osservazione
Die Konvergenz in der $L^1$ Norm beschränkt den absoluten Fehler, so dass positive und negative Beiträge nicht vor der Schätzung annullieren können. Der punktweise Grenzwert identifiziert der Grenzwertsfunktion, und die Integrierbarkeit von $g$ macht die Subtraktion im Beweis gültig.

Eine Folge, die wie $\mathbf1_{(n,n+1)}$ auf der Geraden übertragen wurde, zeigt, dass auch ohne wachsende Spitzen der Austausch scheitern kann. Die Höhe bleibt ein und jedes Integral gleich eins, aber das Rechteck passiert jeden festen Punkt höchstens einmal, so dass der Grenzwert Null ist. Eine gemeinsame obere Schrankein muss mindestens einen in all diesen Abständen und hat daher völlig unendlich.
:::

:::esempio{titolo="Variablenwechsel vor Anwendung des Satzes von der dominierten Konvergenz"}
Auf $(0,\infty)$, betrachten $f_n(x)=\dfrac{ne^{-x}}{1+n^2x^2}$. Für jeden $x>0$ neigt die Funktion zu Null, weil der Nenner in $n$ quadratisch wächst, während der Zähler linear wächst. Die Substitution $u=nx$ ergibt
$$
\int_0^\infty f_n(x)\,dx
=\int_0^\infty \frac{e^{-\frac un}}{1+u^2}\,du .
$$
Für feststehende $u$ neigt der rechts liegende Integrand zu $\dfrac1{1+u^2}$. Diese Funktion ist ein integrierbare Majorante auf der gesamten Halbgerade, seit $e^{-\dfrac un}\le1$. Dominierte Konvergenz ergibt daher $\lim_n\int_0^\infty f_n\,dx=\dfrac{\pi}{2}$. In den ursprünglichen Koordinaten hat die Grenzfunktion jedoch Integral Null. Die Änderung der Skala zeigt den Beitrag von Werten von $x$ nahe Null. So entspricht das Integral von $f_n$ über $(0,\dfrac1n)$ dem Integral des neuen Integrands über $(0,1)$ und neigt zu $\dfrac{\pi}{4}$. Die positive Grenzwert des Integral schließt einen gemeinsamen Integral-obere Schranken in der Variable $x$ aus.
:::

## Die Sätze von Tonelli und Fubini

:::teorema{#fubini titolo="Integrale auf Produkträumen"}
Auf sigma-finite Maßräumen entspricht **Tonellis Satz** dem Doppelintegralen und den iterierten Integralen für nichtnegative messbare Funktionen, auch wenn der Wert unendlich ist. Wenn $\int|f|<\infty$, **Fubini's Satz** gibt integrierbare Abschnitte fast überall und
$$
\int_{X\times Y}f\,d(\mu\otimes\nu)
=\int_X\left(\int_Y f\,d\nu\right)d\mu
=\int_Y\left(\int_X f\,d\mu\right)d\nu.
$$
Für $e^{-x-2y}$ auf dem positiven Quadranten, Tonelli Theorem ermöglicht es, die beiden Integrale getrennt werden und gibt $\dfrac12$. Für eine Funktion, die Vorzeichen ändert, überprüfen Sie zuerst die absolute Integrierbarkeit.
:::

:::esempio{titolo="Zwei Integrationsreihenfolgen für dasselbe Dreieck"}
Integrieren Sie $x$ über die Definitionsmenge $D=\{(x,y):0<y<x<1\}$. Der Integrand $x\mathbf1_D$ ist messbar und nicht negativ, so dass Tonellis Theorem entweder Ordnung erlaubt. A $x$ festgelegt ist der vertikale Schnitt $0<y<x$. A $y$ bestimmt den horizontalen Abschnitt $y<x<1$. Beide Aufträge geben den gleichen Wert an:
$$
\int_0^1\int_0^x x\,dy\,dx
=\int_0^1x^2\,dx=\dfrac13,
\qquad
\int_0^1\int_y^1 x\,dx\,dy
=\int_0^1\dfrac{1-y^2}{2}\,dy=\dfrac13.
$$

::grafico{poligoni="0,0 1,0 1,1" linee="0,0 1,1 1,0 0,0;0.7,0 0.7,0.7;0.3,0.3 1,0.3" xmin=-0.12 xmax=1.22 ymin=-0.12 ymax=1.16 uguale=1 titolo="Das Dreieck $D$ mit einem vertikalen Schnitt bei $x=\dfrac7{10}$ und einem horizontalen Schnitt bei $y=\dfrac3{10}$."}

:::

:::attenzione
Um zu sehen, warum absolute Integrierbarkeit zählt, betrachten $a(i,j)=\mathbf1_{\{j=i\}}-\mathbf1_{\{j=i+1\}}$ auf Paare von positiven Ganzzahl, mit Zählmaß in beiden Variablen. Summen über $j$ für fest $i$ ergibt Null, da jede Zeile eine $1$ und eine $-1$ enthält. Die Summe über $i$ für festes $j$ ergibt einen, wenn $j=1$ und Null, wenn $j\ge2$, da die erste Spalte fehlt der negative Beitrag. Die beiden iterierten Beträge geben daher Null und einen. Die Summe von $|a(i,j)|$ ist unendlich, so dass die Voraussetzung von Fubini's Satz scheitert.
:::

:::esempio{titolo="Das Integral aus dem Maß der Niveaumengen bestimmen"}
$f(x)=\sqrt{x}$ auf $(0,4)$. Für festes $x$ hat der Indikator des Zustands $0<t<f(x)$ Integral in Bezug auf $t$ gleich $f(x)$. Der Indikator ist messbar und nicht negativ, so dass Tonellis Theorem ermöglicht es uns, zuerst in Bezug auf $x$ integrieren. Für $0<t<2$ entspricht die Bedingung $\sqrt{x}>t$ $t^2<x<4$. Die Sektion hat daher Maß $4-t^2$. Für $t\ge2$ ist der Abschnitt leer. Folgende
$$
\int_0^4\sqrt{x}\,dx
=\int_0^2 (4-t^2)\,dt
=\frac{16}{3}.
$$
Diese Berechnung drückt das Integral in Bezug auf das Maß des Satzes aus, in dem die Funktion jede Höhe überschreitet. Die gleiche Konstruktion gilt für eine nichtnegative messbare Funktion auf einem Sigma-End-Messraum. Für jede Höhe $t$ ist der Beitrag die Maßzahl $\{f>t\}$. Die Formel ist nützlich, wenn diese Maße bekannt sind, auch wenn $f$ seine Werte auf unregulär geformten Sätzen nimmt.
:::

## Parameterabhängige Integrale

::::teorema{#parametri titolo="Differentiation unter dem Integralzeichen"}
$I$ ist ein offenes Intervall. Angenommen, $F(t,x)$ ist reell bewertet, in $x$ für jeden $t$ messbar und in $x$ für einen Wert $t_0$ integriert. Es wird angenommen, dass $t\mapsto F(t,x)$ bei $I$ für jede $x$ außerhalb einer festgelegten Null-Einheit abgestuft werden kann. Schließlich, nehmen Sie an, dass auf jedem kompakten Teil interval von $I$ gibt es eine integrale Funktion dominieren $|\partial_tF(t,x)|$ für alle Parameter im Subinterval gleichzeitig, außer auf einem Null-Satz von Werten von $x$. Dann gilt
$$
\frac d{dt}\int F(t,x)\,d\mu(x)=\int\partial_tF(t,x)\,d\mu(x).
$$
Für $t>0$ ergibt die Unterscheidung $\int_0^\infty e^{-tx}\,dx=\dfrac1t$ $\int_0^\infty xe^{-tx}\,dx=\dfrac1{t^2}$.

:::dimostrazione
Verwenden Sie den Majorante für die Ableitung, um die Differenzquotienten zu binden. Für jedes $t\in I$ liegt das Segment, das $t_0$ und $t$ verbindet, in einem kompakten Teilintervall $J$ von $I$. Die Anwendung des **Mittelwertes Satz** in $t$ ergibt $|F(t,x)-F(t_0,x)|\le |t-t_0|g_J(x)$ fast überall, wo $g_J$ der integrierbare Majorante auf diesem kompakten Intervall ist. Da $F(t_0,\cdot)$ integrierbar ist, ist $F(t,\cdot)$ ebenfalls.

Fix $t$ und wählen Sie ein kompaktes Intervall $K\subset I$ mit $t$ in seinem Inneren. Für ausreichend kleine $h\ne0$ liegt das Segment von $t$ bis $t+h$ in $K$. Eine zweite Anwendung des mittleren Valors gibt
$$
\left|\frac{F(t+h,x)-F(t,x)}{h}\right|\le g_K(x)
$$
Fast überall, mit der gleichen Mehrheit für all diese Erhöhungen. Die Verhältnisse sind in $x$ meßbar und konvergieren fast überall zu $\partial_tF(t,x)$ für die Differenzierung. Für jede Folge von Schritten, die auf Null ansteigen, gilt die dominierte **Konvergenz**. Der Grenzwert der Verhältnisintegrität ist das vollständige Element der Teilabgeleitetheit, so dass der Grenzwert des Integralverhältnis existiert und den angegebenen Wert hat.
:::
::::

:::osservazione
Die Schranke an den Ableitung kann von der Umgebung des Parameters abhängen, bei dem man differenziert. Im exponentiellen Beispiel, fix $t_*>0$ und nehmen $t$ zwischen $\dfrac{t_*}{2}$ und $\dfrac{3t_*}{2}$. Mit dem Mittelwert Theorem, $x e^{-\dfrac{t_*}{2}x}$ dominiert die Differenz Quotienten. Diese Verpflichtung gilt vor der Übernahme der Grenzwert. Für jeden $x$er ist der Differenzquotienten auf $-xe^{-t_*x}$ konvergiert. Dominierte Konvergenz rechtfertigt daher das Schreiben der Ableitung des Integrals als Integral der Ableitung.

::grafico{f="x*exp(-x/2);x*exp(-x);x*exp(-3*x/2)" xmin=0 xmax=9 ymin=0 ymax=0.84 legenda="xe^{-x/2};xe^{-x};xe^{-3x/2}" titolo="Für $t$ zwischen $\dfrac12$ und $\dfrac32$ ist $xe^{-\dfrac x2}$ eine Majorante von $|\partial_t e^{-tx}|$."}

Ein Integral aus einem Stammfunktion im Parameter zu finden, erfordert ebenfalls einen Anfangswert. Set $G(t)=\int_0^1\dfrac{\log(1+tx)}{x}\,dx$ für $t>-1$. In einem kompakten Intervall von $(-1,\infty)$ ist die Ableitung des Integrand $\dfrac1{1+tx}$ und wird gleichmäßig auf $(0,1)$ beschränkt. $G'(t)=\dfrac{\log(1+t)}{t}$ für $t\ne0$, und $G'(0)=1$. Der Wert $G(0)=0$ gibt dann $G(t)=\int_0^t\dfrac{\log(1+s)}{s}\,ds$ an, wobei die Funktion um Stetigkeit bei Null erweitert wird.
:::

:::esempio{titolo="Differenz zweier Exponentialfunktionen geteilt durch die Variable"}
Für $t>0$ ist zu prüfen, ob
$$
H(t)=\int_0^\infty \frac{e^{-x}-e^{-tx}}{x}\,dx .
$$
Der Integrand ist in $x$ messbar und in $t$ für jeden $x>0$ differenzierbar. Bei $t=1$ verschwindet er identisch und ist daher für mindestens einen Parameterwert integrierbar. Seine Ableitung in Bezug auf $t$ ist $e^{-tx}$. In einem kompakten Intervall $[a,b]\subset(0,\infty)$ dominiert die Funktion $e^{-ax}$ die Ableitung für jeden $t$ und hat integrale $\dfrac1a$. Die Voraussetzungen zur Differenzierung unter dem integralen Vorzeichen sind daher erfüllt, und
$$
H'(t)=\int_0^\infty e^{-tx}\,dx=\frac1t .
$$
Die Integration in den Parameter zwischen $1$ und $t$ ergibt $H(t)=\log t$. Ein Anfangswert, bei dem der Zähler verschwindet, erlaubt es, das Theorem direkt auf die Differenz anzuwenden. Die Trennung der Exponentiale würde stattdessen zwei Integrale geben, die sich in der Nähe von Null unterscheiden, da jeder Zähler zu einem neigt.
:::
