---
titolo: "Hypothesentests, Teststärke und Chi-Quadrat-Tests"
sommario: "Von den Hypothesen zur statistischen Entscheidung, Teststärke, Tests für Mittelwerte, Anteile und Varianzen sowie Auswertung von Häufigkeiten."
---

Ein Unternehmen gibt an, seine Bauteile hätten eine mittlere Lebensdauer von mindestens $100$ Stunden. Bei $16$ geprüften Bauteilen beträgt die mittlere Lebensdauer $96$ Stunden und die Stichprobenstandardabweichung $8$ Stunden. Der Unterschied von $4$ Stunden kann darauf hindeuten, dass die Angabe falsch ist. Er kann aber auch allein durch die zufällige Auswahl der Bauteile bedingt sein, denn eine andere Stichprobe würde einen anderen Mittelwert liefern. Ein Hypothesentest ist eine vor der Betrachtung der Daten festgelegte Regel, mit der man entscheidet, ob die Daten der Angabe widersprechen. Die Regel wird so gewählt, dass die Wahrscheinlichkeit, eine wahre Aussage zu verwerfen, klein ist, zum Beispiel $0{,}05$. Bei den vorliegenden Daten wird die Angabe verworfen. Die Rechnung dazu folgt im Abschnitt über den Test für einen Mittelwert.

In diesem Kapitel wird die Schwelle der Regel berechnet, z. B. "die Angabe wird abgelehnt, wenn die durchschnittliche Probezeit $96{,}49$ Stunden beträgt," die Wahrscheinlichkeit, dass die Regel falsch ist und der p-Wert, d. h. die Wahrscheinlichkeit eines Ergebnisses, das zumindest so weit von der Erklärung entfernt ist, wenn diese wahr ist. Die Regeln betreffen einen Mittelwert, einen Anteil wie den Bruchteil fehlerhafter Posten, den Vergleich zweier Gruppen, eine Varianz und Zähltabellen.

Das Kapitel gehört zur statistischen Schlussfolgerung (Kapitel 8-12). Es wird die Verteilung des Stichprobenmittels aus Kapitel 8, den normalen, chi-Quadrat- und Studentendividationen aus Kapitel 6 sowie die Statistiken der Konfidenzintervalle aus Kapitel 10 verwendet; der letzte Abschnitt zeigt, dass ein Konfidenzintervall die Wertemenge ist, die ein Test nicht ablehnt. In Kapitel 12 wird nach demselben Verfahren entschieden, ob sich die Steigung einer Regressionsgerade von Null unterscheidet.

## Hypothesen und Entscheidungsregel

:::definizione{#ipotesi titolo="Null- und Alternativhypothese"}

Ein Unternehmen erklärt, dass die durchschnittliche Dauer seiner Komponenten $500$ Stunden ist. Die mittlere Lebensdauer aller produzierten Komponenten ist ein Parameter, der mit $\mu$ (read mu) bezeichnet wird, und der Anspruch besagt, dass $\mu=500$. Vor der Datenerhebung werden zwei gegenseitig ausschließende Aussagen über den Parameter niedergeschrieben. Die **null Hypothese** $H_0$ ist die Aussage, die getestet wird, hier $H_0:\mu=500$. Die **Alternativhypothese** $H_1$ sammelt die für die Forschungsfrage interessanten Werte, hier $H_1:\mu\ne500$. Die Stichprobe entscheidet anhand der Probe, ob $H_0$ zugunsten von $H_1$ abgelehnt werden soll.

In Symbolen soll $\theta$ (lesen Theta) der Parameter eines Wahrscheinlichkeitsmodells sein. Die Nullhypothese besagt, dass $\theta$ zu einem Satz $\Theta_0$ (Kapitaltheta Null) gehört, die Alternative zu einem Satz $\Theta_1$, und die beiden Sätze sind disjoint. Im Beispiel $\Theta_0=\{500\}$.

Die Nullhypothese wird als einfach bezeichnet, wenn sie eine einzelne Verteilung für die Stichprobe bestimmt, und zusammengesetzt, wenn sie mehr als eine erlaubt. Bei normalen Lebensdauern bekannter Standardabweichung $\sigma=40$, die Hypothese $H_0:\mu=500$ fixiert die einzelne Verteilung $N(500,40^2)$ und ist einfach. Mit $\sigma$ unbekannt, ermöglicht das gleiche $H_0$ die Verteilung $N(500,\sigma^2)$ für jeden $\sigma>0$ und ist zusammengesetzt. Die Hypothese $H_0:\mu\le500$ ist ebenfalls zusammengesetzt.

Bei einem Referenzwert von $\mu_0$ gibt es drei Hypothesenpaare für einen Mittelwert.

- Für eine Abfahrt in beide Richtungen, $H_0:\mu=\mu_0$ und $H_1:\mu\ne\mu_0$.
- Um eine Erhöhung zu erzielen, $H_0:\mu\le\mu_0$ und $H_1:\mu>\mu_0$.
- Um eine Abnahme festzustellen, $H_0:\mu\ge\mu_0$ und $H_1:\mu<\mu_0$.

Die erste Alternative enthält Werte auf beiden Seiten von $\mu_0$ und wird **zweiseitig** genannt; die anderen beiden werden einseitig genannt. Die entsprechende Prüfung wird zweiseitig, oberschwanzig, wenn $H_1:\mu>\mu_0$, und unterschwanzig, wenn $H_1:\mu<\mu_0$ genannt. Das gewählte Paar bestimmt, auf welcher Seite die Ergebnisse liegen, die zur Ablehnung führen.

Umfasst $H_0$ mehrere Werte, etwa $H_0:\mu\le\mu_0$, muss man für jeden davon die Wahrscheinlichkeit einer irrtümlichen Ablehnung berechnen. Der der Alternative am nächsten liegende Wert $\mu=\mu_0$ heißt Randwert der Nullhypothese. Im Abschnitt zum Testniveau wird gezeigt, dass bei einseitigen Tests für einen Mittelwert die Berechnung am Rand genügt.

:::

:::definizione{#regione-critica titolo="Teststatistik und kritischer Bereich"}

Um $H_0:\mu\le50$ gegenüber $H_1:\mu>50$ mit $25$ Beobachtungen zu überprüfen, ist eine Regel, die durchschnittliche Stichprobe $\bar X$ zu berechnen und $H_0$ abzulehnen, wenn $\bar X\ge53{,}29$; die Zahl $53{,}29$ wird im folgenden Abschnitt. Hier ist $\bar X$ der statistische Test und die Werte von $53{,}29$ oben bilden die kritische Region.

Ein **statistischer Test** $T$ ist eine Probefunktion. Der Wert $t_{\mathrm{oss}}$ (Oss wird als Beobachtung bezeichnet) wird durch Eingabe der gesammelten Daten in die Funktion erreicht. Die **Rejektionsregion**, auch kritische Region genannt, ist der Satz $C$ von Werten von $T$, für die die Regel $H_0$ ablehnt. Es ist aus der Verteilung von $T$ unter $H_0$ gebaut, das heißt, wenn $H_0$ wahr ist, indem man die Werte in $C$ setzt, die wahrscheinlicher werden, wenn $H_1$ wahr ist.

- Wenn große Werte von $T$ auf $H_1$ Punkte, wie $\bar X$ für eine Erhöhung des Mittelwertes, wählen Sie eine Schwelle $c$ und ablehnen, wenn $T\ge c$.
- Wenn kleine Werte von $T$ Punkt bis $H_1$, wie $\bar X$ für eine Abnahme des Mittelwertes tut, ablehnen, wenn $T\le c$.
- Wenn $T$ eine Verteilungssymmetrie von etwa Null unter $H_0$ hat und die Alternative zweiseitig ist, dann verwerfen Sie, wenn $|T|\ge c$, d.h., wenn $T\le-c$ oder $T\ge c$.

In den ersten beiden Fällen ist die Abstoßungsregion ein Verteilungsrand der Verteilung, in dem dritten besteht sie aus zwei Verteilungsrand. Berechnet $t_{\mathrm{oss}}$, besteht die Entscheidung darin zu prüfen, ob sie zu $C$ gehört.

:::

:::esempio{titolo="Durch die Fragestellung vorgegebene Testrichtung"}

Eine durchschnittliche Dauer von mindestens $500$ Stunden erfüllt die Projektanforderung. Wenn die Untersuchung Beweise für die Verletzung der Anforderung anstrebt, sind die Hypothesen $H_0:\mu\ge500$ und $H_1:\mu<500$ und die Ablehnung bei kleinen Stichprobenverfahren. Eine durchschnittliche Stichprobe von $510$ Stunden ist auf der anderen Seite, die zu Ablehnung führen würde, so dass die Regel nicht $H_0$ ablehnen würde.

Die Anforderung bestimmt die Alternative, die vor der Stichprobenziehung festgelegt wird. Wenn jeder Verteilungsrand $0{,}05$ ist, wenn $H_0$ wahr ist, dann lehnt jeder, der den Verteilungsrand nach dem Zeichen des Ergebnisses wählt, jedes Mal ab, wenn das Ergebnis in einen der beiden Verteilungsrand fällt. Er lehnt daher eine echte Hypothese mit Wahrscheinlichkeit $0{,}05+0{,}05=0{,}10$ ab, das Doppelte der angegebenen Hypothese.

:::

## Fehler und Teststärke

:::definizione{#errori titolo="Signifikanzniveau, Fehler zweiter Art und Teststärke"}

Die Regel des vorherigen Blocks lehnt $H_0:\mu\le50$ ab, wenn $\bar X\ge53{,}29$. Da die Entscheidung auf einer Stichprobe beruht, kann sie auf zweierlei Weise falsch sein.

- Wenn $\mu=50$, d.h. $H_0$ wahr ist, kann eine Stichprobe $\bar X\ge53{,}29$ geben und die Regel lehnt ab. Eine Annahme abzulehnen, ist ein **Fehler erster Art**.
- Wenn $\mu=54$, d.h. $H_1$ wahr ist, kann eine Stichprobe $\bar X<53{,}29$ geben und die Regel lehnt nicht ab. Eine falsche Nullhypothese kann nicht abgelehnt werden, ist ein Fehler Typ II.

Für jeden Wert $\theta$ ist die **power-Funktion** $\pi(\theta)=P_\theta(T\in C)$ (Lesepi der Theta) die Wahrscheinlichkeit, dass die Regel $H_0$ zurückweist, wenn der Parameter $\theta$ entspricht. Das Subskript auf $P_\theta$ identifiziert die Verteilung, die zur Berechnung der Wahrscheinlichkeit verwendet wird. Für $\theta\in\Theta_0$ ist $\pi(\theta)$ die Wahrscheinlichkeit eines Typ I-Fehlers. Für $\theta\in\Theta_1$ ist die Ablehnung die richtige Entscheidung, und der Fehler Typ II hat Wahrscheinlichkeit $\beta(\theta)=1-\pi(\theta)$ (beta of theta). Mit $\sigma=10$ gibt das folgende Theorem $\pi(50)=0{,}05$, $\pi(54)\approx0{,}639$ und dann $\beta(54)\approx0{,}361$.

Ein Test hat **Level** $\alpha$ (es ist Alpha zu lesen), wenn die Wahrscheinlichkeit eines Fehlers erster Art $\alpha$ bei keinem Wert von $H_0$ nicht überschreitet:
$$
\sup_{\theta\in\Theta_0}\pi(\theta)\le\alpha.
$$
Das Symbol $\sup$, das Supremum, ist die kleinste Zahl, die kein $\pi(\theta)$ mit $\theta\in\Theta_0$ übersteigt; wenn es ein Maximum gibt, ist das Supremum gleich ihm. Die Ebene, auch als Ebene der Bedeutung bezeichnet, wird vor der Datenerhebung festgelegt; in den Übungen werden in der Regel $0{,}05$ und $0{,}01$ verwendet. Wenn die maximale Wahrscheinlichkeit für Fehler erster Art deutlich unter $\alpha$ liegt, wird der Test als konservativer Test bezeichnet, wie der Zähltest am Ende dieses Abschnitts, der bei Level $0{,}05$ mit einer maximalen Wahrscheinlichkeit $0{,}03125$ durchgeführt wird.

Enthält $H_0:\mu\le50$ mehrere Werte, muss das Testniveau für alle geprüft werden. Beim Test für den Mittelwert wächst die Ablehnungswahrscheinlichkeit mit $\mu$, wie der folgende Satz zeigt. Für $\mu=48$ beträgt sie beispielsweise etwa $0{,}004$ und ist damit kleiner als $\pi(50)=0{,}05$. Das Maximum über $H_0$ wird folglich am Randwert $\mu=50$ angenommen. Es genügt daher, die Ablehnungswahrscheinlichkeit an dieser Stelle zu berechnen.

Die Wahrscheinlichkeit $\beta(\theta)$ hängt vom alternativen Wert $\theta$ ab. Es ist $\pi(52)\approx0{,}259$, also für einen echten Durchschnitt von $52$, nahe der Grenze, die Regel lehnt nicht in etwa $74$ Stichproben von $100$; für einen echten Durchschnitt von $58$ hat $\pi(58)\approx0{,}991$. Wenn ein Verfahren unter einem bestimmten alternativen Wert in $84$ Stichproben von $100$ langfristig ablehnt, ist seine Leistung in diesem Wert $0{,}84$ und $\beta$ $0{,}16$. Die Leistung bei einem Wert der Alternative ist daher die Wahrscheinlichkeit, $H_0$ zurückzuweisen, wenn der wahre Mittelwert dieser Wert ist; die Bemerkung zur Stichprobengröße wählt $n$, so dass die Leistung einen angegebenen Wert erreicht.

:::

::::teorema{#potenza-z titolo="Teststärke des rechtsseitigen z-Tests"}

$\bar X$ sei der Mittelwert von $n$ unabhängigen normalen Beobachtungen mit mittlerem $\mu$ und bekannter Standardabweichung $\sigma>0$. $z_p$ bezeichnen das normale Standardquantitil der Ordnung $p$, d.h. die Zahl mit Wahrscheinlichkeit $p$ nach links (Kapitel 6) und $\Phi$ (Kapitalphi) die normale Verteilungsfunktion. Um $H_0:\mu\le\mu_0$ gegen $H_1:\mu>\mu_0$ bei Stufe $\alpha$ zu testen, wird $H_0$ bei $\bar X\ge c$ abgelehnt, wobei $c$ so gewählt wurde, dass $P_{\mu_0}(\bar X\ge c)=\alpha$. Die Regel entspricht der Ablehnung, wenn $Z=\dfrac{(\bar X-\mu_0)\sqrt n}{\sigma}\ge z_{1-\alpha}$, und der Test auf der Grundlage dieser Statistik wird als **z-Test**. Der Schwellenwert für den Stichprobenmittelwert und die Leistung sind
$$
\begin{aligned}
c&=\mu_0+z_{1-\alpha}\frac{\sigma}{\sqrt n},\\[6pt]
\pi(\mu)&=1-\Phi\!\left(z_{1-\alpha}-
          \frac{(\mu-\mu_0)\sqrt n}{\sigma}\right).
\end{aligned}
$$

:::dimostrazione

Wenn $\mu=\mu_0$, der mittlere $\bar X$ mit mittlere $\mu_0$ und Varianz $\dfrac{\sigma^2}{n}$ (Kapitel 8) normal ist, ergibt die Standardisierung $P_{\mu_0}(\bar X\ge c)=1-\Phi\!\left(\dfrac{(c-\mu_0)\sqrt n}{\sigma}\right)$. Diese Wahrscheinlichkeit entspricht $\alpha$, wenn $\dfrac{(c-\mu_0)\sqrt n}{\sigma}=z_{1-\alpha}$ und Lösung für $c$ gibt die Schwelle. $\mu_0$ in $\bar X\ge c$ subtrahieren und mit der positiven Zahl $\dfrac{\sqrt n}{\sigma}$ multiplizieren macht die Ungleichung zu $Z\ge z_{1-\alpha}$.

Um die Leistung zu berechnen, halten Sie die Schwelle $c$ und verwenden Sie die Verteilung von $\bar X$, wenn der Mittelwert $\mu$ beträgt. Da $\dfrac{(\bar X-\mu)\sqrt n}{\sigma}$ hat eine Standardnormalverteilung,
$$
P_\mu(\bar X\ge c)=1-\Phi\!\left(\frac{(c-\mu)\sqrt n}{\sigma}\right).
$$
$c$ zu ersetzen, ergibt $\dfrac{(c-\mu)\sqrt n}{\sigma}=z_{1-\alpha}-\dfrac{(\mu-\mu_0)\sqrt n}{\sigma}$, was die Formel ist. Mit $\mu$ erhöht das Argument von $\Phi$ sinkt und $\Phi$ steigt, so dass die Leistung mit $\mu$ erhöht. Das Maximum von $\pi(\mu)$ über $\mu\le\mu_0$ beträgt daher $\pi(\mu_0)=\alpha$.

:::

Das Theorem gibt die Schwelle von der gewählten Ebene und die Abstoßungswahrscheinlichkeit für jeden Wert des Mittelwertes; die nächsten beiden Blöcke berechnen sie mit Zahlen.

::::

:::esempio{titolo="Ein Schwellenwert und zwei Stichprobenverteilungen"}

Mit $\mu_0=50$, $\sigma=10$, $n=25$ und $\alpha=0{,}05$ hat man $\dfrac{\sigma}{\sqrt n}=2$. Da $z_{0{,}95}\approx1{,}645$, ist der Schwellenwert im Durchschnitt $c\approx50+1{,}645\cdot2=53{,}29$. Wenn $\mu=54$, die Normgrenze im Vergleich zu $54$ ist $\dfrac{53{,}29-54}{2}\approx-0{,}355$. Die Wahrscheinlichkeit einer Ablehnung beträgt somit $1-\Phi(-0{,}355)\approx0{,}639$.

::grafico{f="exp(-x^2/2)/sqrt(2*PI);exp(-(x-2)^2/2)/sqrt(2*PI)" area="exp(-(x-2)^2/2)/sqrt(2*PI);0;1.645;5.5" segmenti="1.645,0,1.645,0.375" etichette="1.645,-0.072,c" xmin=-4 xmax=5.5 ymin=-0.095 ymax=0.48 nomi="z,y" legenda="\mu=50;\mu=54" titolo="Schwelle auf der Z-Skala und Ablehnungsfläche unter der Alternativhypothese."}

Auf der $Z$ Skala haben die beiden Verteilungen Zentren $0$ und $\dfrac{54-50}{2}=2$, und die Schwelle ist in beiden Fällen die gleiche. Reduziert $\alpha$ zu $0{,}01$ mit $n=25$, die Schwelle wird $50+2{,}326\cdot2\approx54{,}65$ und die Leistung in $\mu=54$ steigt auf etwa $0{,}372$. A Höhengleichungen, Erhöhung $n$ reduziert Standardfehler $\dfrac{\sigma}{\sqrt n}$, dh die Standardabweichung der durchschnittlichen Stichproben, und die beiden Verteilungen überlappen sich weniger.

:::

:::osservazione{titolo="Stichprobenumfang für eine vorgegebene Teststärke"}

Der obere Verteilungsrand z-Test sollte eine Erhöhung von $\delta=\mu-\mu_0>0$ (lesen Delta) mit Leistung von mindestens $1-\beta_\star$ erkennen. Beim Theorem geschieht dies, wenn $1-\Phi\!\left(z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\right)\ge1-\beta_\star$, das heißt, wenn $\Phi\!\left(z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\right)\le\beta_\star$. Da $\Phi$ steigt, entspricht die Bedingung $z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\le z_{\beta_\star}$. Durch die Symmetrie der Normalverteilung $z_{\beta_\star}=-z_{1-\beta_\star}$, so
$$
\frac{\delta\sqrt n}{\sigma}\ge z_{1-\alpha}+z_{1-\beta_\star}.
$$
Es ist $\sqrt n$; wenn $\alpha$ und $\beta_\star$ weniger als $0{,}5$ sind die beiden Quantile positiv, so dass sie sich auf das Quadrat der beiden Mitglieder und runden sich auf die gesamte obere.

Zum Beispiel mit $\delta=4$, $\sigma=10$, $\alpha=0{,}05$ und einer Mindestleistung von $0{,}80$, $z_{0{,}95}\approx1{,}645$ und $z_{0{,}80}\approx0{,}842$, mit Summe $2{,}487$. Daher sind $\sqrt n\ge2{,}487\cdot\dfrac{10}{4}$ und $n\ge(2{,}487\cdot 2{,}5)^2\approx38{,}66$ mindestens $39$ Beobachtungen erforderlich. Die Grenze von $n$ ist proportional zu $\dfrac{1}{\delta^2}$, so dass die Differenz zu erkennen, während die anderen Mengen festgelegt vierfach die theoretische Schwelle für $n$.

Mit $n=39$ ist die Leistung in $\mu=54$ $1-\Phi\!\left(1{,}645-\dfrac{4\sqrt{39}}{10}\right)=1-\Phi(-0{,}853)\approx0{,}803$, während mit $n=25$ ca. $0{,}639$. Die beiden Leistungsfunktionen sind beide $0{,}05$ in $\mu=50$ wert, da der Schwellenwert durch die Ebene festgelegt wird.

::grafico{f="1/(1+exp(1.5976*(1.6449-(x-50)/2)*(1+0.04417*(1.6449-(x-50)/2)^2)));1/(1+exp(1.5976*(1.6449-(x-50)*0.6245)*(1+0.04417*(1.6449-(x-50)*0.6245)^2)))" punti="50,0.05,pieno;54,0.639,pieno;54,0.803,pieno" segmenti="54,0,54,0.803;44,0.8,54,0.8" etichette="54.5,0.58,0,639;51.7,0.87,0,803" xmin=43.3 xmax=62 ymin=-0.1 ymax=1.12 nomi="μ,π" legenda="n=25;n=39" titolo="Gütefunktionen des Tests mit $\mu_0=50$, $\sigma=10$ und $\alpha=0{,}05$. Bei $\mu=54$ steigt die Teststärke von $0{,}639$ mit $n=25$ auf $0{,}803$ mit $n=39$."}

:::

:::esempio{titolo="Tatsächliches Signifikanzniveau bei diskreten Anzahlen"}

$X$ sei die Zahl der Erfolge in fünf unabhängigen Studien. Bei $H_0:p=\dfrac12$ gegen $H_1:p>\dfrac12$ lehnt die Prüfung nach oben ab, wenn $X=5$. Unter $H_0$ ist die Wahrscheinlichkeit der Ablehnung $\left(\dfrac12\right)^5=\dfrac1{32}$, das heißt $0{,}03125$. Wenn man die Ablehnung auf vier Erfolge ausdehnt, würde man die fünf Sequenzen mit nur einem Misserfolg hinzufügen, jede Wahrscheinlichkeit $\dfrac1{32}$, und die Wahrscheinlichkeit würde auf $\dfrac6{32}=0{,}1875$ steigen. Zwischen den beiden Regionen ist nur die erste auf $0{,}05$.

Die Wahrscheinlichkeit der Ablehnung unter $H_0$ der gewählten Regel, $0{,}03125$, wird als tatsächliche Ebene bezeichnet. Mit einer Zählung der kritischen Region wird der Wert von einem Wert zu einem, so dass die tatsächliche Höhe ändert sich zu Sprüngen und hier nicht genau $0{,}05$; der Test ist konservativer. Unter der Alternative $p=\dfrac34$ hat die Region eine Leistung von $\left(\dfrac34\right)^5\approx0{,}2373$. Beide Berechnungen fassen Wahrscheinlichkeiten über dieselbe Ablehnungsregion unter Verwendung der Binomialverteilung (Kapitel 5) zum angegebenen Wert von $p$.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.045 ymax=0.45 nomi="x,P" poligoni="4.62,0 4.62,0.03125 4.98,0.03125 4.98,0;5.02,0 5.02,0.2373 5.38,0.2373 5.38,0" linee="-0.38,0 -0.38,0.03125 -0.02,0.03125 -0.02,0;0.62,0 0.62,0.15625 0.98,0.15625 0.98,0;1.62,0 1.62,0.3125 1.98,0.3125 1.98,0;2.62,0 2.62,0.3125 2.98,0.3125 2.98,0;3.62,0 3.62,0.15625 3.98,0.15625 3.98,0;4.62,0 4.62,0.03125 4.98,0.03125 4.98,0;0.02,0 0.02,0.00098 0.38,0.00098 0.38,0;1.02,0 1.02,0.01465 1.38,0.01465 1.38,0;2.02,0 2.02,0.08789 2.38,0.08789 2.38,0;3.02,0 3.02,0.26367 3.38,0.26367 3.38,0;4.02,0 4.02,0.39551 4.38,0.39551 4.38,0;5.02,0 5.02,0.2373 5.38,0.2373 5.38,0" etichette="4.5,0.065,0,031;4.95,0.27,0,237" titolo="Für jeden Wert von $X$ steht links die Wahrscheinlichkeit mit $p=\dfrac{1}{2}$ und rechts die mit $p=\dfrac{3}{4}$. Die farbigen Balken bilden den kritischen Bereich $X=5$ mit Wahrscheinlichkeit $0{,}031$ unter $H_0$ und $0{,}237$ unter der Alternative."}

:::

## p-Wert und Signifikanz

:::definizione{#p-value titolo="p-Wert und Reihenfolge der Ergebnisse"}

Im Test mit $H_0:\mu\le50$ mit Standardfehler $2$ beobachtet $\bar x=54{,}5$, also $z_{\mathrm{oss}}=\dfrac{54{,}5-50}{2}=2{,}25$. Wenn es $\mu=50$ wäre, wäre die Wahrscheinlichkeit von mindestens $Z$ von $2{,}25$ $1-\Phi(2{,}25)\approx0{,}012$, d. h. etwa $1$ von $100$ Stichproben.

Der **p-Wert** ist die unter der Nullhypothese berechnete Wahrscheinlichkeit eines Ergebnisses, das mindestens so stark gegen $H_0$ spricht wie das beobachtete Ergebnis $t_{\mathrm{oss}}$. Welche Ergebnisse dazu zählen, hängt von der Alternativhypothese ab. Beim rechtsseitigen Test betrachtet man die Werte $T\ge t_{\mathrm{oss}}$, beim linksseitigen Test die Werte $T\le t_{\mathrm{oss}}$ und beim zweiseitigen Test mit symmetrisch verteilter Teststatistik $T$ die Werte $|T|\ge|t_{\mathrm{oss}}|$. Lässt die Nullhypothese mehrere Verteilungen zu, nimmt man das Maximum oder Supremum dieser Wahrscheinlichkeit über alle zulässigen Parameterwerte. Bei einseitigen Tests für einen Mittelwert liegt das Maximum wie bei der Berechnung des Testniveaus am Rand des Parameterbereichs.

Für eine Standardstatistik unter $H_0$ und einen Beobachtungswert von $z_{\mathrm{oss}}$ gelten die Formeln
- $p=1-\Phi(z_{\mathrm{oss}})$ für die obere Alternative.
- $p=\Phi(z_{\mathrm{oss}})$ für die untere Alternative.
- $p=2[1-\Phi(|z_{\mathrm{oss}}|)]$ für den symmetrischen Billaterium-Test.

$H_0$ wenn $p\le\alpha$ ablehnen; in diesem Fall wird das Ergebnis **signifikant** auf Stufe $\alpha$ genannt. In Beispiel $p\approx0{,}012$ ist das Ergebnis also signifikant auf Ebene $0{,}05$ und nicht auf Ebene $0{,}01$. Für die hier untersuchten Dauerversuche ist der p-Wert die kleinste Signifikanzstufe, bei der das beobachtete Ergebnis zur Abstoßung führt, so dass der p-Wert die Entscheidung auf jeder Ebene gibt.

Wenn nur einige Quantile bekannt sind, so liegt der p-Wert im Vergleich mit ihnen zwischen zwei Ebenen. Zum Beispiel ist $z_{\mathrm{oss}}=2{,}2$ über $z_{0{,}975}\approx1{,}96$ und weniger als $z_{0{,}995}\approx2{,}576$, so dass der Bilateraltest auf Level $0{,}05$ und nicht auf Level $0{,}01$ versagt. Der p-Bilateralwert liegt also zwischen $0{,}01$ und $0{,}05$; die Berechnung ergibt etwa $0{,}028$.

:::

:::esempio{titolo="Ein- und zweiseitiger Test für dieselbe Beobachtung"}

Es ist $z_{\mathrm{oss}}=-2$ zu beobachten. Da $\Phi(-2)\approx0{,}02275$ p ungefähr $0{,}02275$ für die untere Alternative, $0{,}97725$ für die obere und $0{,}04550$ für die bilaterale Alternative ist. Im zweiseitigen Fall liegen die Ergebnisse mindestens so extrem links von $-2$ oder rechts von $2$. Da die Standardnormalverteilung symmetrisch ist, sind die beiden Bereiche gleich und der p-Wert ist zweimal einer von ihnen. In der Abbildung $\varphi(z)$ (siehe phi) ist die normale Standarddichte.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;-4.5;-2|exp(-x^2/2)/sqrt(2*PI);0;2;4.5" segmenti="-2,0,-2,0.054;2,0,2,0.054" xmin=-4.5 xmax=4.5 ymin=-0.06 ymax=0.46 nomi="z,y" legenda="\varphi(z)" titolo="Beide farbigen Randbereiche tragen zum zweiseitigen p-Wert bei einem beobachteten z-Wert von −2 bei."}

:::

:::attenzione{titolo="Der p-Wert hängt vom Nullmodell ab"}

Ein p-Wert von $0{,}04$ gibt der Hypothese keine Wahrscheinlichkeit von $4\%$. Die Berechnung setzt die Nullverteilung voraus und gibt die Wahrscheinlichkeit einer Reihe möglicher Stichprobenergebnisse.

Außerdem deutet ein kleiner p-Wert nicht an sich auf einen großen Unterschied hin. Ein beobachteter Unterschied von $1$ Gramm mit Standardfehler $1$ gibt $z_{\mathrm{oss}}=1$ und bilateral p Wert ca. $0{,}317$; mit Standardfehler $0{,}25$, dh mit einer $16$-mal größeren Probe, gibt $z_{\mathrm{oss}}=4$ und p Wert ca. $0{,}00006$. Die praktische Bedeutung von $1$ Gramm wird anhand der Schätzung, ihrer Unsicherheit und ihrer Einheiten beurteilt.

Wenn der Test $p=0{,}18$ auf Level $0{,}05$ gibt, zeigt die Nicht-Ablehnung nicht, dass $H_0$ wahr ist, denn bei einer kleinen Probe ist die Leistung gegen kleine Unterschiede gering, und die Regel lehnt in vielen Stichproben nicht ab, selbst wenn der Unterschied besteht.

:::

## Tests für einen Mittelwert

::::teorema{#media titolo="Nullverteilungen von z- und t-Tests für einen Mittelwert"}

$X_1,\ldots,X_n$ seien unabhängige Beobachtungen mit Verteilung $N(\mu,\sigma^2)$, $\sigma>0$. Unter $H_0:\mu=\mu_0$, wenn $\sigma$ bekannt ist, ist die Statistik
$$
Z=\frac{(\bar X-\mu_0)\sqrt n}{\sigma}
$$
hat eine Standardnormalverteilung. Wenn $\sigma$ unbekannt ist und $n\ge2$ die Standardabweichung $S$ der Stichprobe verwenden, die Quadratwurzel der Stichprobenvarianz mit Divisor $n-1$. Dann gilt
$$
T=\frac{(\bar X-\mu_0)\sqrt n}{S}\sim t_{n-1},
$$
$t_{n-1}$ ist die Verteilung der Schüler mit $n-1$ Freiheitsgraden (Kapitel 6). Der Test auf $T$ wird t-Test genannt. Das Theorem gibt daher die Referenzverteilung für einen Mittelwert an: das Normale, wenn $\sigma$ bekannt ist, das t, wenn $\sigma$ aus den Daten geschätzt wird.

:::dimostrazione

Unter $H_0$ ist der Stichprobenmittelwert mit mittlerem $\mu_0$ und Varianz $\dfrac{\sigma^2}{n}$ normal, und die Standardisierung gibt die Verteilung von $Z$ an. In einer normalen Probe ist $\bar X$ außerdem unabhängig von $S^2$ und $U=\dfrac{(n-1)S^2}{\sigma^2}$ hat eine Chi-Quadrat-Verteilung mit $n-1$ Freiheitsgraden (Kapitel 8). Die Aufteilung des Zählers und Nenners von $T$ durch $\sigma$ ergibt $T=\dfrac{Z}{\sqrt{\dfrac{U}{n-1}}}$. Definitionsgemäß hat das Verhältnis einer normalen Standardvariable zur Quadratwurzel einer unabhängigen Chi-Quadratvariable, die durch ihre Freiheitsgrade geteilt wird, die Verteilung des Studenten mit denselben Freiheitsgraden.

:::

::::

:::osservazione

Schreiben Sie $t_{\nu,p}$ für das Quantil der Ordnung $p$ der Studenten t Verteilung mit $\nu$ (lesen nu) Grade der Freiheit. Für den Bilitero-Test wird abgelehnt, wenn $|t_{\mathrm{oss}}|\ge t_{\nu,1-\frac{\alpha}{2}}$ für die obere Alternative, wenn $t_{\mathrm{oss}}\ge t_{\nu,1-\alpha}$ und die untere Alternative, wenn $t_{\mathrm{oss}}\le t_{\nu,\alpha}$. Die gleichen Regeln mit Quantilien $z_p$ gelten für einen z-Test. Die t-Schwellenwerte sind größer, weil sie die zusätzliche Variabilität gegenüber der Schätzung von $\sigma$ ausmachen. Zum Beispiel, mit $15$ Freiheitsgraden hat man $t_{15,0{,}975}\approx2{,}131$ gegenüber $z_{0{,}975}\approx1{,}96$.

Wenn die Beobachtungen nicht normal sind, sondern unabhängig und gleichmäßig verteilt sind, mit positiver und endgültiger Varianz, $n$ groß $T$ hat unten $H_0$ liest ungefähr Standard. Dies ergibt sich aus dem zentralen Grenzwertsatz (Kapitel 8) und der Konsistenz von $S$, d. h., dass $S$ $\sigma$ mit $n$ wächst (Kapitel 9). Wie groß $n$ sein muss, hängt von der Form der Verteilung ab, und eine stark verzerrte Verteilung erfordert mehr Beobachtungen als eine nahezu symmetrische.

:::

:::esempio{titolo="Beobachteter Mittelwert unter dem Referenzwert"}

Von den $16$ normalen Beobachtungen wurden $\bar x=96$, $s=8$ und $H_0:\mu\ge100$ gegenüber $H_1:\mu<100$. Der geschätzte Standardfehler beträgt $\dfrac{8}{\sqrt{16}}=2$, also $t_{\mathrm{oss}}=\dfrac{96-100}{2}=-2$. Auf Ebene $0{,}05$ beträgt die untere Schwelle $t_{15,0{,}05}\approx-1{,}753$. Da $-2<-1{,}753$ sich weigert, $H_0$. Mit einer bilateralen Alternative auf der gleichen Ebene würde der Vergleich zwischen $|t_{\mathrm{oss}}|=2$ und $t_{15,0{,}975}\approx2{,}131$ liegen, und das Ergebnis wäre, dass es nicht abgelehnt.

::grafico{f="0.39235316*(1+x^2/15)^(-8)" area="0.39235316*(1+x^2/15)^(-8);0;-4.4;-1.753" segmenti="-1.753,0,-1.753,0.08834" punti="-2,0,pieno" xmin=-4.4 xmax=4.4 ymin=-0.06 ymax=0.45 nomi="t,f" legenda="t_{15}" titolo="Der beobachtete Wert −2 liegt links der Schwelle −1,753 im Ablehnungsbereich des einseitigen Tests."}

:::

## Anteile und Stichprobenvergleich

:::definizione{#proporzioni titolo="Score-Test für einen oder zwei Anteilswerte"}

Eine Münze $100$ mal geworfen gibt $60$ Köpfe. Wenn die Währung ausgewogen ist, hat der Anteil der Köpfe $\widehat p$ Durchschnitt $0{,}5$ und Standardabweichung $\sqrt{\dfrac{0{,}5\cdot0{,}5}{100}}=0{,}05$, dann ist die Abweichung $0{,}10$ $2$ Standardabweichungen und der Wert p bilatero $2[1-\Phi(2)]\approx0{,}046$.

Für $n$ unabhängige Bernoulli-Tests mit Erfolg Wahrscheinlichkeit $p$, lassen $X$ die Anzahl der Erfolge und gesetzt $\widehat p=\dfrac{X}{n}$. Unter $H_0:p=p_0$, mit $0<p_0<1$, ist die Varianz $\widehat p$ $\dfrac{p_0(1-p_0)}{n}$. Der **score-Test** standardisiert die Differenz mit dieser Varianz, berechnet mit dem Nullwert $p_0$:
$$
Z=\frac{\widehat p-p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}.
$$
Durch das zentrale Limit Theorem wird die Nullverteilung von $Z$ durch die Norm normal angenähert, wenn die erwarteten Zählungen $np_0$ und $n(1-p_0)$ groß genug sind; die Übungen erfordern beide mindestens $5$. Mit $p_0=0{,}04$ zum Beispiel, brauchen Sie mindestens $125$ Tests, weil $0{,}04\cdot125=5$.

Wenn eine der beiden Bedingungen nicht erfüllt ist, wird der p-Wert genau aus der Verteilung $X\sim\operatorname{Bin}(n,p_0)$ berechnet (Kapitel 5). Für einen zweiseitigen Binomialtest geben zwei gemeinsame Kriterien in einigen Fällen unterschiedliche p-Werte an. Mit $n=10$, $p_0=0{,}3$ und $X=0$ hat man $P(X=0)=0{,}7^{10}\approx0{,}0282$.

- Verdoppeln Sie den kleineren Verteilungsrand erhalten Sie $p\approx0{,}0565$.
- Die Wahrscheinlichkeit der Ergebnisse wird nicht höher sein als die Wahrscheinlichkeit, dass die Ergebnisse $X=0$ und $X\ge7$, erhalten Sie $p\approx0{,}0282+0{,}0106=0{,}0388$.

In der Stufe $0{,}05$ lehnt das erste Kriterium nicht ab, und das zweite Kriterium lehnt es ab, weshalb das Kriterium festgelegt werden muss.

Mit zwei unabhängigen Bernoulli-Stichproben der Größen $n_1,n_2$ und $x_1,x_2$ wird in der Hypothese $H_0:p_1=p_2$ festgestellt, dass die Proportionen gleich sind, ohne ihren Wert anzugeben. Wenn $H_0$ wahr ist, haben alle $n_1+n_2$ Versuche die gleiche Erfolg Wahrscheinlichkeit, so wird es durch den gepoolten Anteil $\widehat p_{\mathrm c}=\dfrac{x_1+x_2}{n_1+n_2}$ geschätzt, in dem jede Beobachtung das gleiche Gewicht erhält. Wenn $\widehat p_{\mathrm c}$ in $(0,1)$ liegt und die Erwartungswerte ausreichen, verwenden Sie
$$
Z=\frac{\widehat p_1-\widehat p_2}
{\sqrt{\widehat p_{\mathrm c}(1-\widehat p_{\mathrm c})
       \left(\frac1{n_1}+\frac1{n_2}\right)}}.
$$
Zum Beispiel, mit $60$ Erfolgen von $100$ und $20$ von $50$, die gemeinsame Schätzung ist $\dfrac{80}{150}\approx0{,}533$. Der Nenner ist $\sqrt{0{,}533\cdot0{,}467\cdot\left(\dfrac1{100}+\dfrac1{50}\right)}\approx0{,}0864$, was $Z\approx\dfrac{0{,}60-0{,}40}{0{,}0864}\approx2{,}31$ ergibt.

:::

:::definizione{#confronto-medie titolo="Welch-Test und gepaarter t-Test"}

Die Mittelwerte $\mu_1,\mu_2$ zweier Populationen mit unbekannten Variationen, z. B. zwei Klassen, werden mit zwei unabhängigen Stichproben mit $n_1,n_2\ge2$ Beobachtungen, $\bar X_1,\bar X_2$-Durchschnittsproben und $S_1^2,S_2^2$-korrigierten Stichprobenvarianzen verglichen. Die Nullhypothese ist $H_0:\mu_1-\mu_2=\Delta_0$ (delta null), normalerweise mit $\Delta_0=0$. Die Menge $V_i=\dfrac{S_i^2}{n_i}$, für $i=1,2$, ist die geschätzte Varianz des Mittelwertes der Gruppe $i$, und da die Gruppen unabhängig sind, beträgt die Varianz der Differenz der Mittel $V_1+V_2$. **Welchs Statistik** und seine ungefähren Freiheitsgrade sind
$$
T_W=\frac{\bar X_1-\bar X_2-\Delta_0}{\sqrt{V_1+V_2}},
\qquad
\nu=\frac{(V_1+V_2)^2}{\frac{V_1^2}{n_1-1}+\frac{V_2^2}{n_2-1}}.
$$
Der Test verwendet als Referenz die t des Student mit dem beobachteten Wert von $\nu$, das nicht unbedingt vollständig ist. Für normale Stichproben ist diese Annäherung sogar bei ungleichen Abweichungen genau; für nicht normale Daten wird sie bei großen Stichproben auf der Grundlage des zentralen Grenzwertsatzes verwendet.

Wenn die beiden Messungen von derselben Einheit stammen, sind die beiden Gruppen nicht unabhängig, weil ein Element dicker als die anderen vor einer Behandlung dicker bleibt als die anderen danach. Form die Unterschiede $D_i=X_{1i}-X_{2i}$, mit dem Zeichen nach der Frage gewählt. $\mu_D$ (mu mit D) sind der Mittelwert der Unterschiede in der Population, $\bar D$ ihr Stichprobenmittel und $S_D$ ihre Stichprobenstandardabweichung. Für $H_0:\mu_D=\Delta_0$ wird der **gepaarte t-Test** verwendet
$$
T=\frac{(\bar D-\Delta_0)\sqrt n}{S_D},
$$
wobei $n$ die Anzahl der Paare ist. Wenn die Unterschiede sind unabhängig zwischen Paaren und normal mit positiven Varianz, $T$ hat unter $H_0$ t Gesetz mit $n-1$ Freiheitsgrade genau. Die Varianz ist die der Differenzen, die aus den Differenzen selbst berechnet wird und somit bereits die Verbindung zwischen den beiden Messungen auf derselben Einheit ausmacht.

:::

:::esempio{titolo="Zwei Messungen an derselben Einheit"}

Neun Gegenstände werden vor und nach der Behandlung für Dicke gemessen. Wenn man $D$ als Dicke nach weniger Dicke vor definiert, erhält man $\bar d=0{,}6$ und $s_D=0{,}9$ in derselben Einheit. Prüfung $H_0:\mu_D\le0$ gegen $H_1:\mu_D>0$. Der geschätzte Standardfehler der Unterschiede beträgt $\dfrac{0{,}9}{\sqrt9}=0{,}3$ und die beobachtete Statistik ist $\dfrac{0{,}6}{0{,}3}=2$. Bei unabhängigen Paaren und normalerweise verteilten Unterschieden beträgt die Referenzverteilung $t_8$. Quantil $t_{8,0{,}95}\approx1{,}860$ ist weniger als $2$, also lehnt der Test $0{,}05$ ab. Die Stichprobenahmeeinheit ist der Gegenstand und die Stichprobengröße ist neun, obwohl es achtzehn Messungen gibt.

:::

:::esempio{titolo="Freiheitsgrade beim Welch-Vergleich"}

Zwei unabhängige Gruppen von neun normalen Beobachtungen liefern Stichproben mit $31$ und $26$ und Stichprobenstandardabweichungen $6$ und $3$, die mit der Grad-of-Freedom-Korrektur berechnet werden. Testgleichheit der Mittel gegen eine zweiseitige Alternative. Die geschätzten Schwankungen der Durchschnittswerte sind $\dfrac{36}{9}=4$ und $\dfrac{9}{9}=1$, also $t_W=\dfrac{5}{\sqrt5}\approx2{,}236$. Die Formel für $\nu$ gibt
$$
\nu=\frac{(4+1)^2}{\frac{4^2}{8}+\frac{1^2}{8}}
=\frac{200}{17}\approx11{,}765.
$$
Die Bestellmenge von $0{,}975$ der Referenz t ist ungefähr $2{,}184$. Da $2{,}236\ge2{,}184$ der beobachtete Wert zu Ablehnung auf Ebene $0{,}05$ führt. Die Freiheitsgrade sind weniger als $9+9-2=16$, die Freiheitsgrade des Sammelvarianztests (Kapitel 10), da die größere Unsicherheit im ersten Mittelwert die Berechnung von $\nu$ belastet.

::grafico{f="0.3905641*(1+x^2/11.7647)^(-6.382353)" area="0.3905641*(1+x^2/11.7647)^(-6.382353);0;-4.5;-2.184|0.3905641*(1+x^2/11.7647)^(-6.382353);0;2.184;4.5" segmenti="-2.184,0,-2.184,0.0445;2.184,0,2.184,0.0445" punti="2.236,0,pieno" etichette="2.5,0.09,2,236" xmin=-4.5 xmax=4.5 ymin=-0.06 ymax=0.45 nomi="t,f" legenda="t_{11{,}765}" titolo="t-Dichte mit $\nu\approx11{,}765$ Freiheitsgraden. Die Randbereiche jenseits von $-2{,}184$ und $2{,}184$ haben jeweils die Fläche $0{,}025$. Der beobachtete Wert $2{,}236$ liegt im rechten Randbereich."}

:::

## Anpassung und Unabhängigkeit

:::definizione{#chi-quadrato titolo="Pearson-Statistik und erwartete Häufigkeiten"}

In $90$ unabhängigen Studien fällt jedes Ergebnis in eine von drei Kategorien, denen die Nullhypothese Wahrscheinlichkeiten $\dfrac12$, $\dfrac13$ und $\dfrac16$ zuweist. Unter $H_0$ werden daher $45$, $30$ und $15$ erwartet, $50$, $25$ und $15$ werden beobachtet. Die Abweichungen $5$, $-5$ und $0$ sind in einer einzigen Zahl zusammengefasst.

$O_j$ die beobachteten Zählungen und $E_j>0$ die erwarteten Zählungen unter der Nullhypothese. Die **statistische chi Quadrat Pearson** ist
$$
Q=\sum_j\frac{(O_j-E_j)^2}{E_j}.
$$
Jeder Term ist die quadratische Abweichung einer Zählung von ihrem Erwartungswert, geteilt durch diesen Erwartungswert. Im Beispiel $Q=\dfrac{25}{45}+\dfrac{25}{30}+0\approx1{,}39$. Die Summe wächst, wenn die Abweichungen in beide Richtungen wachsen, so dass der Test den rechten Verteilungsrand verwendet.

Im **Adaptionstest** wird die Verteilung der Beobachtungen in $k$ Kategorien mit theoretischer Wahrscheinlichkeit $p_1,\ldots,p_k$ verglichen. Für $n$ unabhängige Einheiten und sich gegenseitig ausschließende, erschöpfende Kategorien, d. h. Kategorien, die jede Einheit in genau eine zerlegen, Satz $E_j=np_j$. Bei festen positiven Wahrscheinlichkeiten ist bei großen $n$ die Verteilung von $Q$ unter $H_0$ etwa Chi-Quadrat mit $k-1$ Freiheitsgraden (Kapitel 6). Die Beschränkung $\sum_jO_j=n$ entfernt einen Freiheitsgrad, weil einmal $k-1$ zählt bekannt sind, folgt die letzte durch Subtraktion, wie in $90-50-25=15$. Wenn die $p_j$ von $d$ Parametern abhängig sind, die von denselben Zählungen mit maximaler Wahrscheinlichkeit geschätzt werden (Kapitel 9), wird jede Schätzung einen anderen Freiheitsgrad beseitigen und $k-1-d$ verwendet. Um beispielsweise eine Poisson-Distribution mit Mittelwerten aus den Daten über $5$ Kategorien zu testen, verwenden Sie $5-1-1=3$ Freiheitsgrade.

Im Beispiel gibt es $3-1=2$ Freiheitsgrade. Mit $\chi^2_{\nu,p}$ die Ordnung des Quantils $p$ des Quadrats mit $\nu$ Freiheitsgraden angegeben, hat man $\chi^2_{2,0{,}95}\approx5{,}991$. Da $1{,}39<5{,}991$ auf Level $0{,}05$ nicht $H_0$ ablehnen.

:::

:::definizione{#indipendenza titolo="Unabhängigkeitstest in einer Kontingenztafel"}

Zwei Gruppen von $40$ Einheiten haben $30$ bzw. $10$ Erfolge, und die Frage ist, ob der Anteil der Erfolge von der Gruppe abhängt; die Daten bilden eine Zwei-Wege-Tabelle (Kapitel 1), und die Berechnung ist in dem folgenden Beispiel. In einer Tabelle mit $r$ Zeilen und $c$ Spalten bezeichnen sich durch $n_{i\cdot}$ Summe der Zeilen $i$, mit $n_{\cdot j}$ Summe der Spalte $j$ und mit $n$ die Gesamtzahl der Fälle. Unter Unabhängigkeit ist die Wahrscheinlichkeit einer Zelle das Produkt der Wahrscheinlichkeiten ihrer Zeile und ihrer Spalte (Kapitel 4). Schätzung dieser Wahrscheinlichkeiten mit marginalen Proportionen $\dfrac{n_{i\cdot}}{n}$ und $\dfrac{n_{\cdot j}}{n}$ und multipliziert mit $n$ daraus folgt
$$
E_{ij}=n\frac{n_{i\cdot}}n\frac{n_{\cdot j}}n
=\frac{n_{i\cdot}n_{\cdot j}}n.
$$
Pearson's Statistik wird durch Zusammenfassung der Begriffe über alle Zellen. Die Bedingungen sind unabhängige Einheiten, positive Reihen- und Spaltensummen, ausreichende erwartete Zählungen und keine strukturellen Nullen, d.h. keine Zelle, die durch Bau leer ist, wie "im ersten Jahr eingerollt" und "hat eine dritte Prüfung bestanden". Unter diesen Bedingungen ist die Referenzverteilung etwa Chi-Quadrat mit $(r-1)(c-1)$ Freiheitsgraden. Die Freiheitsgrade sind $(r-1)(c-1)$, weil die Zellen in den ersten $r-1$ Reihen und den ersten $c-1$ Spalten mit den festgelegten Summen ausreichen, um die Tabelle zu rekonstruieren; die anderen folgen durch Subtraktion.

:::

:::esempio{titolo="Unabhängigkeit in einer Vierfeldertafel"}

Zwei Gruppen von $40$ Einheiten haben $30$ bzw. $10$ beobachtete Erfolge. Die Erfolgssäule beträgt $40$ von $80$, so dass die erwartete Anzahl an Erfolgen in jeder Reihe $\dfrac{40\cdot40}{80}=20$ ist. Die erwartete Anzahl von Ausfällen ist auch $20$ in jeder Zeile. Alle vier absoluten Abweichungen entsprechen $10$, also $Q=4\cdot\dfrac{100}{20}=20$. Die Freiheitsgrade sind $(2-1)(2-1)=1$. Da $\chi^2_{1,0{,}95}\approx3{,}841$ und $20>3{,}841$ die Unabhängigkeit auf Level $0{,}05$ ablehnt.

::grafico{f="exp(-x/2)/sqrt(2*PI*x)" area="exp(-x/2)/sqrt(2*PI*x);0;3.841;22" segmenti="3.841,0,3.841,0.0298" punti="20,0,pieno" etichette="3.2,0.1,3,841;19.2,0.06,Q = 20" xmin=-0.6 xmax=22 ymin=-0.06 ymax=0.62 nomi="q,f" legenda="\chi^2_{1}" titolo="Chi-Quadrat-Dichte mit einem Freiheitsgrad. Der Ablehnungsbereich beginnt bei $3{,}841$ und hat den Flächeninhalt $0{,}05$. Der beobachtete Wert $Q=20$ liegt weit jenseits der Schwelle."}

:::

:::attenzione{titolo="Kleine Häufigkeiten und wiederholt erfasste Einheiten"}

In den Übungen ist eine erwartete Anzahl von mindestens fünf in jeder Zelle ein praktisches Kriterium für die Anwendung von Pearsons Näherung. Die Überprüfung erfolgt auf die erwarteten Zählungen und nicht auf die beobachteten, da eine geringe erwartete Zählung von den Gewinnen oder von den null Wahrscheinlichkeiten abhängt. Wenn zwei Kategorien geringe Erwartungswerte haben, werden sie zu einer Kategorie zusammengeführt, die für das Problem sinnvoll ist, und zwar sowohl die beobachteten als auch die Erwartungswerte.

In einer Tabelle $2\times2$ mit wenigen Daten wird der genaue Fisher-Test verwendet, der die Tabellen mit den gleichen Zeilen- und Spaltensummen wie die beobachtete, d. h. mit den Rändern, und die genauen Wahrscheinlichkeiten mit dem übergeometrischen Gesetz berechnet (Kapitel 5).

Wenn $50$ Personen vor und nach einem Kurs ja oder nein beantworten, enthält die Tabelle $100$ Antworten, aber nur $50$ Personen. Die beiden Antworten derselben Person sind nicht unabhängig, daher ändert die Behandlung als unabhängige Einheiten die Nullverteilung. Es wird ein Verfahren für die Daten verwendet, das die Personen, die von Ja zu Nein wechselten, mit den Daten, die von Ja zu Nein anstiegen, vergleicht.

:::

:::osservazione{titolo="Gesamtabweichung und Beiträge einzelner Zellen"}

Die Ablehnung in einem Güte-of-Fit-Test bedeutet, dass die Gesamtabweichungen im Vergleich zum Null-Modell groß sind. Um zu ermitteln, welche Kategorien am meisten beitragen, berechnen Sie die individuellen Verhältnisse $\dfrac{O_j-E_j}{\sqrt{E_j}}$. Das Quadrat jedes Verhältnisses ist sein Beitrag zur Statistik, während sein Zeichen einen Überschuss von einem Mangel unterscheidet. So wird beispielsweise mit zwei Zellen, die jeweils $10$ und $40$, eine Abweichung von $4$ trägt bei $\dfrac{16}{10}=1{,}6$ in der ersten und $\dfrac{16}{40}=0{,}4$ In der zweiten. Die gleiche absolute Abweichung wiegt daher mehr, wenn die erwartete Zahl gering ist. Der Gesamttest zeigt, ob die Häufigkeiten zusammengenommen vom Modell abweichen; eine gesonderte Überprüfung einer Zelle zeigt an, ob diese einzelne Kategorie abweicht, was eine andere Frage ist.

:::

## Varianz, Mehrfachvergleiche und Intervalle

:::teorema{#varianza-test titolo="Chi-Quadrat-Test für die Varianz"}

Ein Hersteller erklärt, dass das von einer Maschine abgegebene Volumen $4\,\mathrm{ml}^2$ und $10$ Flaschen die korrigierte Stichprobenvarianz $8\,\mathrm{ml}^2$ beträgt. Das Theorem gibt die Referenzverteilung für die Entscheidung, ob das Verhältnis der beiden Varianzen allein durch die Variabilität der Stichprobenziehung erklärt werden kann.

$S^2$ sei die erwartungstreue Stichprobenvarianz von $n\ge2$ unabhängigen Beobachtungen einer normalverteilten Grundgesamtheit. Unter $H_0:\sigma^2=\sigma_0^2$, mit $\sigma_0^2>0$ hat die Statistik $Q_\sigma=\dfrac{(n-1)S^2}{\sigma_0^2}$ Verteilung $\chi^2_{n-1}$, weil es die Menge $\dfrac{(n-1)S^2}{\sigma^2}$ von Kapitel 8 ist, die auf den Nullwert bewertet wird. $\chi^2_{\nu,p}$ soll das Quantil der Ordnung $p$ für $\nu$ Freiheitsgrade bezeichnen. Für die zweiseitige Prüfung mit gleicher Verteilungsrandhöhe, wenn $Q_\sigma\ge\chi^2_{n-1,1-\frac{\alpha}{2}}$ oder $Q_\sigma\le\chi^2_{n-1,\frac{\alpha}{2}}$ zurückweisen. Verwenden Sie nur den rechten Verteilungsrand, mit Schwelle $\chi^2_{n-1,1-\alpha}$, für eine obere einseitige Alternative, und nur den linken Verteilungsrand, mit Schwelle $\chi^2_{n-1,\alpha}$, für eine untere einseitige Alternative.

Da die Chi-Quadrat-Verteilung asymmetrisch ist, liegen die Cutoffs für zwei Randbereiche gleicher Wahrscheinlichkeit in unterschiedlichen Entfernungen vom Zentrum. Mit $\nu=9$ und $\alpha=0{,}05$ sind die Extreme des mittleren Bereichs etwa $2{,}700$ und $19{,}023$, während der Durchschnitt des Gesetzes $9$ beträgt. Bei den Flaschen $Q_\sigma=\dfrac{9\cdot8}{4}=18$, die zwischen den beiden Schwellenwerten liegen, lehnt der Billateriumtest auf Level $0{,}05$ $H_0$ nicht ab.

::grafico{f="0.00379945*max(0,x)^3.5*exp(-x/2)" area="0.00379945*max(0,x)^3.5*exp(-x/2);0;0;2.7|0.00379945*max(0,x)^3.5*exp(-x/2);0;19.023;31.6" segmenti="2.7,0,2.7,0.03186;19.023,0,19.023,0.00844" xmin=-0.4 xmax=31.6 ymin=-0.013 ymax=0.128 nomi="q,f" legenda="\chi^2_{9}" titolo="Bei der Chi-Quadrat-Verteilung mit neun Freiheitsgraden hat jeder farbige Bereich die Wahrscheinlichkeit 0,025. Die Grenzen sind 2,700 und 19,023."}

Der p-Wert des gleich-schweigenden zweiseitigen Tests ist doppelt so kleiner wie die Wahrscheinlichkeiten links und rechts vom beobachteten Wert. Für $Q_\sigma=18$ mit $9$ Freiheitsgrade die Wahrscheinlichkeit nach rechts ist über $0{,}035$ und die nach links ungefähr $0{,}965$, so ist der p-Wert etwa $2\cdot0{,}035=0{,}070$, größer als $0{,}05$.

:::

::::teorema{#multipli titolo="Kontrolle der familienweisen Fehlerwahrscheinlichkeit nach Bonferroni"}

Mit $5$ unabhängigen Tests auf Level $0{,}05$ auf Null-Annahmen alle wahr, die Wahrscheinlichkeit, dass kein Abfall-Test $0{,}95^5$. Die Wahrscheinlichkeit einer mindestens falschen Ablehnung beträgt daher $1-0{,}95^5\approx0{,}226$. Diese Wahrscheinlichkeit, die sich auf alle Entscheidungen zusammen bezieht, wird als **familienbezogener Fehlerwahrscheinlichkeit** bezeichnet.

Angenommen $m\ge1$ Tests werden durchgeführt und die Fehlerrate sollte bei der Familie höchstens $\alpha$ betragen. Wenn jeder Test auf Stufe $\dfrac{\alpha}{m}$ durchgeführt wird, beträgt die Fehlerquote für die Familie höchstens $\alpha$, selbst wenn die Teststatistik abhängig ist.

:::dimostrazione

Für jede wahre Nullhypothese wird $A_j$ das Ereignis sein, dass sie abgelehnt wird. Das Ereignis von mindestens einem Fehler ist die Vereinigung der Ereignisse $A_j$. Für zwei Ereignisse $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ (Kapitel 3), und seit $P(A\cap B)\ge0$ haben wir $P(A\cup B)\le P(A)+P(B)$. Wenn man ein Ereignis zu einer Zeit hinzufügt, ist die Wahrscheinlichkeit der Vereinigung mehrerer Ereignisse höchstens die Summe ihrer Wahrscheinlichkeiten, selbst für abhängige Ereignisse. Jeder Term ist höchstens $\dfrac{\alpha}{m}$ und es gibt höchstens $m$ Terme, also ist die Summe höchstens $\alpha$.

:::

Mit fünf Tests und Familienrisiko $0{,}05$ zum Beispiel trifft jede Entscheidung auf der Ebene $0{,}01$; mit unabhängigen Tests wird das Familienrisiko $1-0{,}99^5\approx0{,}049$. Derselbe Vergleich wird erzielt, indem jeder p-Wert mit fünf multipliziert wird und durch $1$ die höchsten $1$, und Vergleich mit $0{,}05$.

::::

:::osservazione{#dualita titolo="Umkehrung eines zweiseitigen Tests"}

Mit $\bar x=96$, $s=8$ und $n=16$ ist der Standardfehler $2$, und der Test t-Bilaterium auf Level $0{,}05$ verglichen $|t_{\mathrm{oss}}|$ mit $t_{15,0{,}975}\approx2{,}131$. Für $\mu_0=100$ haben Sie $|t_{\mathrm{oss}}|=2$ und der Test nicht ablehnen; für $\mu_0=101$ haben Sie $|t_{\mathrm{oss}}|=2{,}5$ und der Test lehnt ab. Die Werte $\mu_0$, die nicht abgelehnt werden, bilden ein Intervall.

Betrachten wir eine Familie von Level-$\alpha$ Tests, eine für jeden Parameter Wert $\theta_0$. Der Wert $\theta_0$, den der Test nicht zurückweist, ist ein Konfidenzwert, der mit einem Niveau von mindestens $1-\alpha$ festgelegt ist, d. h. er enthält den wahren Parameterwert mit einer Wahrscheinlichkeit von mindestens $1-\alpha$ (Kapitel 10). Wenn der Parameter $\theta$ entspricht, entspricht die Wahrscheinlichkeit, dass $\theta$ zum Satz gehört, der Wahrscheinlichkeit, dass die wahre Hypothese $\theta_0=\theta$, die mindestens $1-\alpha$ ist, nicht abgelehnt wird.

Bei normalem Mittel mit unbekannter Varianz ist bei der Bedingung $|t_{\mathrm{oss}}|<t_{n-1,1-\frac{\alpha}{2}}$ zu verlangen, dass $\mu_0$ zwischen den beiden Extremen $\bar x\pm t_{n-1,1-\frac{\alpha}{2}}\dfrac{s}{\sqrt n}$ liegt, d. h. im Bereich t von Kapitel 10. In Extremen $|t_{\mathrm{oss}}|$ ist gleich der Schwelle und die Regel lehnt ab. Ein einzelner Wert hat jedoch keine Wahrscheinlichkeit in einem kontinuierlichen Modell, so dass die Einbeziehung oder Ausschluss von Extremen die Ebene nicht verändert, und das Intervall wie in Kapitel 10 wird geschrieben. Die Korrespondenz gilt, wenn das Intervall und der Test auf dem gleichen Modell und der gleichen Statistik basieren.

Im Beispiel ist der Bereich bei $95\%$ $96\pm2{,}131\cdot2=96\pm4{,}262$, das heißt $[91{,}738;\ 100{,}262]$. Der Wert $\mu_0=100$ ist innerhalb des Bereichs, so dass der Bilateraltest auf Level $0{,}05$ nicht $H_0:\mu=100$ ablehnt.

::grafico{f="abs(96-x)/2;2.131" segmenti="91.738,0,91.738,2.131;100.262,0,100.262,2.131" linee="91.738,0 100.262,0" punti="91.738,0,pieno;100.262,0,pieno;100,2,pieno" etichette="100.4,1.6,μ₀ = 100" xmin=86.3 xmax=105 ymin=-0.5 ymax=4.6 nomi="μ₀,|t|" legenda="|t_{\mathrm{oss}}(\mu_0)|;t_{15,0{,}975}" titolo="Betrag der t-Statistik als Funktion des unter der Nullhypothese angenommenen Werts $\mu_0$ mit $\bar x=96$, $s=8$ und $n=16$. Die nicht verworfenen Werte von $\mu_0$ bilden das Intervall $[91{,}738;\ 100{,}262]$."}

Bei der linksseitigen Alternative lehnt der Test ab, wenn $\dfrac{(\bar x-\mu_0)\sqrt n}{s}\le-t_{n-1,1-\alpha}$, das heißt, wenn $\mu_0\ge\bar x+t_{n-1,1-\alpha}\dfrac{s}{\sqrt n}$ ist. Die Umkehrung des Tests ergibt daher einen ungebundenen Satz unterhalb des oberen Endpunkts $\bar x+t_{n-1,1-\alpha}\dfrac{s}{\sqrt n}$. Ein Nullwert über dem Extrem wird abgelehnt, weil der beobachtete Durchschnitt weit unter diesem Wert liegt. Das Quantil der Ordnung $1-\alpha$ wird verwendet, weil alle Abstoßungswahrscheinlichkeit an der Nullgrenze in einem Verteilungsrand liegt. Im Beispiel ist der Extremwert $96+1{,}753\cdot2\approx99{,}51$, so dass der untere Test $H_0:\mu\ge100$ ablehnt, wie im Beispiel des Tests t.

:::
