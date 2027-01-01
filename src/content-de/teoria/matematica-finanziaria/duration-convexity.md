---
titolo: "Duration, Konvexität und Kurssensitivität"
sommario: "Berechnung der Duration und Schätzung von Kursänderungen bei Wertpapieren und Portfolios infolge von Renditeänderungen."
---

## Mittlere Kapitalbindungsdauer

:::definizione{#duration-macaulay titolo="Macaulay-Duration"}
Wir betrachten ein Wertpapier mit sicheren Zahlungen $C_k>0$ zu den Zeitpunkten $t_k\geq 0$, gemessen in Jahren ab dem Bewertungsstichtag. Mit $y>-1$ bezeichnen wir die effektive Jahresrendite, mit der alle Zahlungen abgezinst werden. Der jährliche Abzinsungsfaktor ist $v=(1+y)^{-1}$. Der Barwert der Zahlung $k$ beträgt $A_k=C_kv^{t_k}$ und der Preis des Wertpapiers ist $P(y)=\sum_k A_k$. Die **Macaulay-Duration** $D$ ist der gewichtete Mittelwert der Zahlungszeitpunkte. Die Gewichte entsprechen den Anteilen der jeweiligen Barwerte am Preis des Wertpapiers.

$$
\begin{aligned}
w_k&=\frac{A_k}{P(y)},\\[6pt]
D(y)&=\sum_k t_kw_k=\frac{\sum_k t_k C_kv^{t_k}}{P(y)}.
\end{aligned}
$$

Die Gewichte sind positiv und Summe zu einem, so Duration wird in Jahren gemessen und liegt zwischen dem ersten und letzten Zahlungstermin. Eine Zahlung, die den Preis stark beeinflusst, wirkt sich auch auf den Durchschnitt der Daten aus. Die Gewichte basieren auf den Barwerten, da alle Beträge zum Bewertungsdatum angegeben werden müssen.
:::

:::esempio{titolo="Vom Zahlungsplan zur Duration"}
Ein Wertpapier zahlt $55\,\mathrm{euro}$ zwischen einem Jahr und $121\,\mathrm{euro}$ in zwei Jahren. Bei einer effektiven Jahresrendite von $10\%$ sind die derzeitigen Werte

$$
A_1=\frac{55}{1{,}1}=50\,\mathrm{euro},
\qquad
A_2=\frac{121}{1{,}1^2}=100\,\mathrm{euro}.
$$

Der Preis ist $150\,\mathrm{euro}$, also sind die Preise $\dfrac13$ und $\dfrac23$ wert. Duration ist $1\cdot\dfrac13+2\cdot\dfrac23=\dfrac53\,\mathrm{anni}$. Die Bindung reift in zwei Jahren. Die gewichtete durchschnittliche Zahlungszeit beträgt weniger als zwei Jahre, da die erste Zahlung auch zum Preis beiträgt.

::grafico{xmin=0 xmax=2.6 ymin=0 ymax=150 nomi="t,euro" vettori="1,0,1,55,55;2,0,2,121,121" unicolore=1 punti="1,50,pieno,50;2,100,pieno,100;1.6667,0,pieno,D" legenda=0 titolo="Die Pfeile zeigen die Zahlungen zu den Zeitpunkten $1$ und $2$, die ausgefüllten Punkte deren Barwerte bei $10\%$. Der Punkt $D$ auf der Zeitachse entspricht der Duration $\dfrac{5}{3}\,\mathrm{anni}$."}
:::

:::osservazione
Zwei Anleihen mit den gleichen Zahlungstermine können unterschiedliche Laufzeiten haben. Mit den Daten $1$ und $2$ und den Barwerten $100$ bzw. $100\,\mathrm{euro}$ beträgt die Duration $1{,}5\,\mathrm{anni}$. Wenn der erste Wert um $40\,\mathrm{euro}$ abfällt und der zweite Wert um die gleiche Zahl steigt, bleibt der Preis $200\,\mathrm{euro}$ und die Duration steigt auf $1{,}7\,\mathrm{anni}$. Bei unverändertem Preis erhöht sich der Durchschnittswert durch die Gewichtserhöhung der längsten Laufzeit.
:::

:::osservazione
Die Gewichte ändern sich, wenn sich die Rendite ändert. Wenn zwei Zahlungsströme bei $t_1<t_2$ fällig sind, beträgt das Verhältnis des Barwerts der späteren Zahlung zu den früheren Zahlungen $\dfrac{C_2}{C_1}(1+y)^{-(t_2-t_1)}$. Mit $y$ steigt das Verhältnis, weil $t_2-t_1>0$ sinkt. Die spätere Zahlung dann für einen kleineren Anteil des Preises, so Macaulay-Duration fällt. Mit einem einzigen Zahlungsstrom ist sein Gewicht immer eins, und die Duration bleibt gleich der Zeit bis zur Fälligkeit.

::grafico{f="(55/(1+x/100)+242/(1+x/100)^2)/(55/(1+x/100)+121/(1+x/100)^2)" xmin=0 xmax=100 ymin=0 ymax=2.5 nomi="y,D" asintoti="y=1;y=2" punti="10,1.6667,pieno" legenda="D(y)" titolo="Duration einer Anleihe mit Zahlungen von $55\,\mathrm{euro}$ zum Zeitpunkt $1$ und $121\,\mathrm{euro}$ zum Zeitpunkt $2$, bei Rendite $y$ in Prozentpunkten. Die Kurve fällt und bleibt zwischen dem ersten und dem letzten Zahlungstermin. Bei $10\%$ beträgt die Duration $\dfrac{5}{3}$."}
:::

:::osservazione
Die Berechnung für zwei Zahlungsströme erstreckt sich auf eine beliebige endliche Anzahl positiver Zahlungen. Unterscheiden Sie den Zähler und Nenner des Gewichts $w_k=\dfrac{A_k}{P(y)}$ mit der Quotient-Regel. Da $A'_k=-t_k \dfrac{A_k}{1+y}$ und $P'=-\dfrac{D P}{1+y}$ ergibt sich daraus

$$
w'_k=\frac{D-t_k}{1+y}w_k.
$$

Ein Zahlungsstrom mit Ablauf vor der Duration gewinnt Gewicht bei steigender Leistung. Einer mit späterer Frist verliert Gewicht. Die gewogene durchschnittliche Zahlungsfrist wird daher von der

$$
\begin{aligned}
D'(y)&=\frac{D^2-\sum_k w_k t_k^2}{1+y}\\[6pt]
&=-\frac{\sum_k w_k(t_k-D)^2}{1+y}.
\end{aligned}
$$

Die Summe im Zähler misst die Verteilung der Zahlungszeiten um die Duration. Es ist Null, wenn alle Zahlungen am gleichen Tag fallen, und positiv, wenn mindestens zwei Daten unterscheiden. Die Laufzeit verringert sich somit strikt in der Rendite für jeden Zahlungsstrom mit mehr als einem gesonderten Zahlungsdatum. Dieses Ergebnis betrifft den gewichteten Durchschnitt, wobei alle Gewichte mit derselben Rendite neu berechnet werden.
:::

## Modifizierte Duration

::::teorema{#duration-modificata titolo="Kursableitung und modifizierte Duration"}
Angenommen, die Zahlungsströme sind fest und positiv, die Laufzeiten sind in Jahren ausgedrückt, und mindestens eine Zahlung ist in der Zukunft. Der Preis $P(y)$ ist für $y>-1$ differenzierbar. **Die modifizierte Duration** ist in Bezug auf die effektive Jahresrendite $y$ die negative Ableitung des Preises, geteilt durch den Preis selbst.

$$
D_{\mathrm{mod}}(y)=-\frac{P'(y)}{P(y)}=\frac{D(y)}{1+y}.
$$

Die Ableitungen messen die Veränderung in Euro pro Stück Renditeänderung. Die Preisdifferenz gibt die relative Veränderung an, die Vergleiche zwischen Anleihen und verschiedenen Preisen ermöglicht. Da $P'(y)<0$ reduziert eine höhere Rendite den Preis.

::grafico{f="100*1.05/(1+x/100);100*(1.05/(1+x/100))^5" xmin=0 xmax=10 ymin=50 ymax=150 nomi="y,P" punti="5,100,pieno" legenda="T=1;T=5" titolo="Preise in Euro zweier Nullkuponanleihen mit Fälligkeiten $1$ und $5\,\mathrm{anni}$ in Abhängigkeit von der Rendite $y$ in Prozentpunkten. Beide kosten $100\,\mathrm{euro}$ bei einer Rendite von $5\%$. Am Schnittpunkt ist die Kurve mit $T=5$ steiler, da $D_{\mathrm{mod}}=\dfrac{5}{1{,}05}$ gegenüber $\dfrac{1}{1{,}05}$ steht."}

:::dimostrazione
Die Summe der Barwerte unter Festhalten der Zahlungen und der festgelegten Termine differenzieren. Für jeden Zahlungsstrom

$$
\frac{\mathrm d}{\mathrm dy}\bigl[C_k(1+y)^{-t_k}\bigr]
=-\frac{t_k}{1+y}\,C_k(1+y)^{-t_k}.
$$

Alle Begriffe enthalten den Faktor $-\dfrac{1}{1+y}$. Die Berechnung der Differenz ergibt sich aus der Summe der durch ihre Zahlungszeiten gewichteten Barwerte. Diese Summe durch $P(y)$ zu dividieren, ergibt $D(y)$.
:::
::::

:::esempio{titolo="Ein Halbjahr als Zinsperiode"}
Ein Wertpapier zahlt nach drei Semester, so dass seine Macaulay-Duration $1{,}5\,\mathrm{anni}$ ist. Seine effektive halbjährliche Rendite beträgt $2\%$. Wenn $j$ die nominale Jahresrendite halbjährlich erhöht ist, dann $j=4\%$ und der Preis ist proportional zu $\left(1+\dfrac{j}{2}\right)^{-3}$. Seine relative Empfindlichkeit gegenüber $j$ ist

$$
D_{\mathrm{mod},j}
=\frac{3}{2(1+0{,}02)}
=\frac{1{,}5}{1{,}02}\approx 1{,}4706.
$$

Im Vergleich zum Halbjahreszins von $i=\dfrac{j}{2}$ beträgt die relative Empfindlichkeit $\dfrac{3}{1{,}02}$, da bei einer gleichen numerischen Veränderung von $i$ eine Veränderung von $j$ doppelten Werten zu verzeichnen ist. Die Zeiteinheit für den Mittelwert und die Variable der Differenzierung müssen beide angegeben werden.
:::

:::osservazione
Wenn eine effektive Jahresrendite von $10\%$ $11\%$ wird, beträgt die absolute Veränderung $\Delta y=0{,}01$, d. h. ein Prozentpunkt oder hundert Basispunkte. Die Rate stieg um $10\%$ gegenüber dem ursprünglichen Wert, weil $\dfrac{0{,}01}{0{,}10}=0{,}10$. Um den Preis mit der Ableitung zu schätzen, wird die absolute Differenz $0{,}01$ verwendet.
:::

## Konvexität

::::teorema{#convexity titolo="Krümmung der Kursfunktion bezüglich der Rendite"}
Die **Konvexität** im Vergleich zur tatsächlichen Jahresrendite $y$ ist das Verhältnis zwischen der zweiten Preisabfolge und dem Preis. Bei festen Zahlungsströmen zu Zeiten von $t_k\geq 0$ und zumindest einer künftigen Laufzeit ist die

$$
\mathcal C(y)
=\frac{P''(y)}{P(y)}
=\frac{\sum_k t_k(t_k+1)w_k}{(1+y)^2}>0.
$$

Die Kurskurve ist streng konvex, so dass sie über ihrer Tangente weg vom Tangentienpunkt liegt. Auch eine Anleihe mit einer einzigen Zahlung zeigt diese Differenz, weil der Abzinsungsfaktor eine nichtlineare Funktion der Rendite ist.

::grafico{f="88/(1+x/100)+145.2/(1+x/100)^2;200-320/110*(x-10)" xmin=0 xmax=30 ymin=140 ymax=240 nomi="y,P" punti="10,200,pieno" legenda="P(y);\text{Tangente}" titolo="Preis in Euro in Abhängigkeit von der Rendite $y$ in Prozentpunkten für eine Anleihe mit Zahlungen von $88\,\mathrm{euro}$ zum Zeitpunkt $1$ und $145{,}20\,\mathrm{euro}$ zum Zeitpunkt $2$. Die Tangente bei einer Rendite von $10\%$ mit $P=200\,\mathrm{euro}$ liegt auf beiden Seiten unter der Kurve."}

:::dimostrazione
Der Barwert jeder Zahlung wird ein zweites Mal differenziert. Die Unterscheidung $(1+y)^{-t_k-1}$ führt den Faktor $-t_k-1$ ein, so dass die zweite Ableitung des Begriffs $t_k(t_k+1)C_k(1+y)^{-t_k-2}$ ist. Die Aufteilung der Summe um $P(y)$ macht den Barwert jeder Zahlung zu ihrem Gewicht $w_k$. Mindestens ein $t_k$ ist positiv, so dass der Zähler in der gewichteten Formel streng positiv ist.
:::
::::

:::esempio{titolo="Konvexität bei zwei abgezinsten Zahlungsströmen"}
Die tatsächliche jährliche Rendite von $10\%$, zwei Zahlungsströmen zu Zeiten $1$ und $2$ tragen zum Preis mit $80$ und $120\,\mathrm{euro}$. Der Durchschnitt der Faktoren $t_k(t_k+1)$ ist $2\cdot 0{,}4+6\cdot 0{,}6=4{,}4$. Nach der Teilung durch $1{,}1^2$ ist die Konvexität $\dfrac{4{,}4}{1{,}21}\approx 3{,}6364$. Die zweite Zahlung produziert $60\%$ des Preises und trägt zu $3{,}6$ von $4{,}4$ im Zähler bei. Die zweite Ableitung gibt entfernten Fälligkeitenn mehr Gewicht, weil die Faktoren mit der Zeit quadratisch wachsen.
:::

:::attenzione
Die Konvexität hängt vom Parameter ab, der zur Expression der Rendite verwendet wird. Wird die Zinslast $\delta=\log(1+y)$ verwendet, so beträgt jeder Barwert $C_k e^{-\delta t_k}$. Mit dieser Variable geben die beiden normalisierten Ableitungen mit ihren üblichen Zeichen $\sum_k w_k t_k$ und $\sum_k w_k t_k^2$. Zum Beispiel hat ein Nullkuponanleihe mit zwei Jahren Konvexität $4$ im Vergleich zu $\delta$ und $\dfrac{6}{(1+y)^2}$ im Vergleich zu $y$. Sie beschreiben denselben Preis, der in zwei verschiedenen Variablen ausgedrückt wird.
:::

## Lineare Kursänderung

:::definizione{#sensibilita-prezzo titolo="Relative Änderung, Änderung in Euro und DV01"}
Bei der anfänglichen Rendite $y$ ist eine Verschiebung $\Delta y$ so zu betrachten, dass $y+\Delta y>-1$. Set $\Delta P=P(y+\Delta y)-P(y)$. Die gleiche Bewegung hat zwei Schätzungen erster Ordnung.

$$
\begin{aligned}
\frac{\Delta P}{P(y)}&\approx -D_{\mathrm{mod}}(y)\Delta y,\\[6pt]
\Delta P&\approx -P(y)D_{\mathrm{mod}}(y)\Delta y.
\end{aligned}
$$

Die erste drückt die Änderung als Bruchteil des Preises und die zweite in Euro aus. In diesem Kapitel ist **DV01** der positive Betrag des geschätzten Verlusts für einen Ein-Basis-Anstieg, nämlich $P(y)D_{\mathrm{mod}}(y)10^{-4}$. Der genaue Verlust für einen Basispunkt wird durch die Neubewertung aller Zahlungsströme bei der Rendite $y+10^{-4}$ ermittelt.
:::

:::esempio{titolo="Von Basispunkten zu Euro"}
Ein Wertpapier ist $1200\,\mathrm{euro}$ und hat $4{,}5$ modifiziert. Die DV01 ist $1200\cdot 4{,}5\cdot10^{-4}=0{,}54\,\mathrm{euro}$ pro Basispunkt. Ein Abstieg von $25$ Basispunkten entspricht $\Delta y=-0{,}0025$. Die Ersetzung im linearen Ausdruck ergibt $+0{,}01125$ als relative Veränderung und $+13{,}50\,\mathrm{euro}$ als absolute Veränderung. Das positive Zeichen deutet auf einen Preisanstieg hin.
:::

:::osservazione
Die modifizierte Duration reiht sich in die Prozentsätze ein, während DV01 auch den investierten Betrag ausmacht. Ein $1000\,\mathrm{euro}$-Titel mit geänderter Duration $6$ hat DV01 = $0{,}60\,\mathrm{euro}$. Ein $3000\,\mathrm{euro}$-Titel mit geänderter Duration $3$ hat DV01 = $0{,}90\,\mathrm{euro}$. Für die gleiche Renditenverschiebung hat die erste die größere prozentuale Preisänderung. Die zweite hat die größere Veränderung in Euro, weil ihr Ausgangswert größer ist.
:::

## Zweite Ordnung

::::teorema{#taylor-prezzo titolo="Näherung mit Duration und Konvexität"}
Bei festen Zahlungen und einer effektiven Jahresrendite $y>-1$ ist der Preis in einem Viertel von $y$ dreimal differenzierbar. Für $\Delta y$ nahe Null, die zweite Bestellung Taylor Erweiterung gibt

$$
\frac{\Delta P}{P(y)}
=-D_{\mathrm{mod}}(y)\Delta y
+\frac{\mathcal C(y)}{2}(\Delta y)^2
+O\bigl((\Delta y)^3\bigr).
$$

Der Begriff $O\bigl((\Delta y)^3\bigr)$ bezeichnet einen Rest, dessen Absolutwert in einer Nachbarschaft von Null durch eine konstante Zeit von $|\Delta y|^3$ begrenzt wird. Bei positiven Zahlungsströme ist die quadratische Korrektur positiv für eine Verschiebung in beide Richtungen. Für zwei zulässige Verschiebungen von entgegengesetztem Zeichen und gleicher Größe ergibt die strenge Konvexität $P(y-h)+P(y+h)>2P(y)$ für $h>0$. Somit übersteigt der Gewinn aus der Ertragsverringerung den Verlust aus der Ertragsverringerung.

:::dimostrazione
Wenden Sie Taylors Satz auf $P$ bei $y$. Subtrahieren $P(y)$ und teilen durch den ursprünglichen Preis. Die Koeffizienten für die erste und die zweite Frist werden $-D_{\mathrm{mod}}(y)$ bzw. $\dfrac{\mathcal C(y)}{2}$. Das dritte Ableitung ist kontinuierlich und auf einem kleinen geschlossenen Intervall um $y$ begrenzt, so dass der Rest die angegebene Reihenfolge hat.
:::
::::

:::esempio{titolo="Vergleich mit dem exakten neuen Kurs"}
Ein zweijähriger Titel zahlt $110{,}25\,\mathrm{euro}$ pro Laufzeit. Bei der Rendite von $5\%$ ist der Preis $100\,\mathrm{euro}$. Wenn die Rendite auf $9\%$ steigt, ist sie $\Delta y=0{,}04$ wert. Der lineare Preis ist $100\bigl(1-\dfrac{2}{1{,}05}\cdot 0{,}04\bigr)\approx92{,}38\,\mathrm{euro}$. Die Konvexität ist $\dfrac{6}{1{,}05^2}$ und der quadratische Begriff fügt ca. $0{,}435\,\mathrm{euro}$ hinzu. Der Preis pro zweite Bestellung ist ca. $92{,}82\,\mathrm{euro}$ und der genaue Preis ist $\dfrac{110{,}25}{1{,}09^2}\approx92{,}80\,\mathrm{euro}$. Vor dem Runden unterscheiden sich der genaue Preis und der Preis auf der zweiten Ordnung um etwa $0{,}021\,\mathrm{euro}$.
:::

::grafico{f="110.25/(1.05+x/100)^2-100;-200/1.05*x/100;100*(-2/1.05*x/100+3/1.05^2*(x/100)^2)" xmin=-16 xmax=16 ymin=-32 ymax=44 nomi="h,ΔP" legenda="\text{Exakte Änderung};\text{Erste Ordnung};\text{Zweite Ordnung}" titolo="Zweijährige Nullkuponanleihe mit Anfangsrendite $5\%$. Die Verschiebung $h$ steht in Prozentpunkten und die Preisänderung $\Delta P$ in Euro."}

:::osservazione
Die Halbierung der Schicht reduziert den quadratischen Begriff auf ein Viertel seiner ursprünglichen Größe. Um Schätzungen numerisch zu vergleichen, berechnen Sie den Fehler in Euro, indem Sie den genauen Preis von der Schätzung abziehen. Das Schaubild zeigt die Ertragsverschiebung in Prozentpunkten auf der horizontalen Achse und die Preisänderung in Euro auf der vertikalen Achse. Alle drei Kurven passieren den Punkt für eine Nullverschiebung und haben dort die gleiche Steigung. Die genaue Preiskurve und die Annäherung an die zweite Ordnung weisen auch die gleiche lokale Krümmung auf. Die Konvexitätsformel gibt eine lokale Schätzung an. Für eine große Schicht, exakte Repreciing auch für höher-Order-Begriffe.
:::

## Portfolios

::::teorema{#duration-portafoglio titolo="Marktwertgewichte und Portfoliosensitivität"}
$x_j\geq0$ sind die Bestände und $P_j(s)>0$ die Preise der einzelnen Anleihen, wenn die Renditen mit einem gemeinsamen Parameter $s$ variieren. Ein Beispiel ist eine Parallelverschiebung $s$, die als Dezimalzahl ausgedrückt wird und zu jeder anfänglichen Rendite addiert wird. Lassen Sie $V(s)=\sum_j x_jP_j(s)>0$ der Portfoliowert sein. Die normalisierten Empfindlichkeiten in Bezug auf $s$ kombinieren sich mit den **Markt-Wert-Gewichten** $\omega_j=\dfrac{x_jP_j(s)}{V(s)}$.

$$
\begin{aligned}
D_{\mathrm{mod},V}&=\sum_j\omega_jD_{\mathrm{mod},j},\\[6pt]
\mathcal C_V&=\sum_j\omega_j\mathcal C_j.
\end{aligned}
$$

Insbesondere ist das Portfolio DV01 die Summe der Position DV01s. Das Gewicht einer Lizenz hängt von der Menge und dem Preis pro Einheit ab. Selbst gleiche Bestände an zwei Anleihen können unterschiedliche Gewichte haben.

:::dimostrazione
Die Betriebe sind so fest, $V'=\sum_j x_jP_j'$ und $V''=\sum_j x_jP_j''$. Die Verteilung mit $V$ und die Multiplikation jeder Summe mit $\dfrac{P_j}{P_j}$ ergibt die Gewichte $\omega_j$. Die DV01 Formel folgt durch Multiplikation der Portfolio-modifizierten Duration mit $V\cdot 10^{-4}$.
:::
::::

:::esempio{titolo="Gleiche Mengen und unterschiedliche Werte"}
Ein Portfolio enthält eine Einheit eines $300\,\mathrm{euro}$-Titels mit geänderter Duration $2$ und eine Einheit eines $700\,\mathrm{euro}$-Titels mit geänderter Duration $5$. Für eine gemeinsame Verschiebung der Renditen beträgt die modifizierte Duration des Portfolios $0{,}3\cdot2+0{,}7\cdot5=4{,}1$. Die DV01 ist $0{,}41\,\mathrm{euro}$. Für eine Erhöhung um $20$ Basispunkte ist der geschätzte Verlust $8{,}20\,\mathrm{euro}$. Der gleiche Verlust wird durch Addition von $300\cdot 2\cdot0{,}002=1{,}20$ und $700\cdot 5\cdot0{,}002=7\,\mathrm{euro}$ erzielt.
:::

:::attenzione
Wenn die Ertragsverschiebungen sich unterscheiden, ist die Änderung erster Ordnung $\Delta V\approx-\sum_j x_jP_jD_{\mathrm{mod},j}\Delta y_j$. Ein Wertpapier mit dem geänderten Preis $300\,\mathrm{euro}$ und Duration $2$ verliert ungefähr $6\,\mathrm{euro}$, wenn seine Rendite um einen Prozentpunkt steigt. Ein weiterer Titel mit dem Preis $600\,\mathrm{euro}$ und modifizierten Duration $2$ verdient etwa $6\,\mathrm{euro}$, wenn seine Rendite um einen halben Prozentpunkt fällt. Die Änderungen erster Ordnung werden ausgeglichen, obwohl beide Durationen positiv sind. Immunization untersucht die Bedingungen, unter denen Änderungen von Vermögenswerten und Verbindlichkeiten unter bestimmten Annahmen über Renditeverschiebungen kompensiert werden.
:::

## Nullkuponanleihen und Renten

:::teorema{#duration-zcb titolo="Sensitivität einer Einmalzahlung"}
Ein Nullkuponanleihe, mit ZCB angegeben, zahlt nur einen positiven Betrag $C$ zur Zeit $T>0$. Da der gesamte Preis der Zahlung mit $T$ entspricht, beträgt die Macaulay-Duration $D=T$. Bei einer effektiven Jahresrendite $y>-1$ halten sich die folgenden Identitäten

$$
D_{\mathrm{mod}}=\frac{T}{1+y},
\qquad
\mathcal C=\frac{T(T+1)}{(1+y)^2}.
$$

Die erste Identität ergibt sich aus dem Verhältnis der Ableitung des Preises zum Preis. $C(1+y)^{-T}$ zu unterscheiden, gibt die zweite. Der Betrag $C$ storniert in den Verhältnissen, also sind beide relativen Maßen von $T$ und $y$ abhängig.
:::

:::esempio{titolo="Eine Kuponanleihe und eine Nullkuponanleihe"}
Zwei Anleihen reifen in drei Jahren. Der erste ist ein Nullkuponanleihe, also seine Macaulay-Dura ist $3\,\mathrm{anni}$. Zweitens: Die Anteile der Zahlungen an den Zeiten $1$, $2$ und $3$ am Barwert betragen $0{,}1$, $0{,}1$ und $0{,}8$. Duration ist $0{,}1+0{,}2+2{,}4=2{,}7\,\mathrm{anni}$. Bei gleicher effektiver Jahresrendite hat die Kuponanleihe auch eine niedrigere modifizierte Laufzeit, da der Divisor $1+y$ für beide Anleihen gleich ist.

::grafico{xmin=0 xmax=3.6 ymin=0 ymax=1.2 nomi="t,peso" vettori="1,0,1,0.1,10%;2,0,2,0.1,10%;3,0,3,0.8,80%" unicolore=1 punti="2.7,0,pieno,D" legenda=0 titolo="Barwertanteile einer Anleihe mit Kupons zu den Zeitpunkten $1$, $2$ und $3$. Die Duration $2{,}7\,\mathrm{anni}$ liegt vor der Fälligkeit. Bei einer Nullkuponanleihe entfällt das gesamte Gewicht auf den Zeitpunkt $3$."}
:::

:::osservazione
Für eine Duration mit Niveau jährliche Zahlungen $R>0$ in Verzug und Rendite $y>0$, der Preis ist $P(y)=\dfrac R y$. Das erste Ableitung ist $-\dfrac R {y^2}$ und das zweite ist $\dfrac{2R}{y^3}$. Daher $D_{\mathrm{mod}}=\dfrac1y$, $D=\dfrac{1+y}{y}$ und $\mathcal C=\dfrac{2}{y^2}$. Mit $y=5\%$ ist die Macaulay Duration $21\,\mathrm{anni}$ wert. Der Durchschnitt ist endlich, weil die Barwerte der fernen Zahlungen geometrisch absinken.

::grafico{f="(1+x/100)/(x/100)" xmin=0 xmax=20 ymin=0 ymax=50 nomi="y,D" asintoti="y=1" punti="5,21,pieno" legenda="D=\dfrac{1+y}{y}" titolo="Macaulay-Duration einer nachschüssigen ewigen Rente mit Rendite $y$ in Prozentpunkten. Bei $5\%$ beträgt sie $21\,\mathrm{anni}$. Mit steigender Rendite nähert sie sich dem Zeitpunkt $1$ der ersten Zahlung."}
:::

## Überprüfung mithilfe von Ableitungen

:::definizione{#derivate-prezzo titolo="Zentrale finite Differenzen"}
Angesichts der Preise zu drei nahe gelegenen Renditen können die Ableitungen ohne Berechnung der einzelnen Gewichte geschätzt werden. $h>0$ sei ein Ertragszuwachs, ausgedrückt als Dezimalzahl, und nehme an $y-h>-1$. Die **zentrierten endlichen Unterschiede** sind

$$
\begin{aligned}
P'(y)&\approx\frac{P(y+h)-P(y-h)}{2h},\\[6pt]
P''(y)&\approx\frac{P(y+h)-2P(y)+P(y-h)}{h^2}.
\end{aligned}
$$

Wenn die Preise um $y$ erweitert werden, stornieren die konstanten und gleichmäßigen Bestellbedingungen im Unterschied. Der lineare Begriff storniert in der Summe und subtrahiert zweimal $P(y)$ entfernt den konstanten Begriff auch. Der Nenner $2h$ ist der Abstand zwischen den beiden äußeren Erträgen.

::grafico{f="5/(x/100)" xmin=2 xmax=8 ymin=0 ymax=200 nomi="y,P" punti="3,166.67,pieno;5,100,pieno;7,71.43,pieno;5,119.05,vuoto" segmenti="3,166.67,7,71.43;5,100,5,119.05" legenda="P(y)=\dfrac{5}{y}" titolo="Ewige Rente mit Rate $5\,\mathrm{euro}$ und Rendite $y$ in Prozentpunkten. Preise bei den Renditen $3\%$, $5\%$ und $7\%$ ($h=0{,}02$). Die Sekantensteigung schätzt $P'$. Der Sehnenmittelpunkt bei $119{,}05\,\mathrm{euro}$ liegt über dem mittleren Preis von $100\,\mathrm{euro}$. Der Abstand beträgt die Hälfte von $P(y+h)-2P(y)+P(y-h)$."}
:::

:::esempio{titolo="Sensitivitätsschätzung aus drei Kursen"}
Bei der anfänglichen Rendite von $4\%$ ist ein Wertpapier $100\,\mathrm{euro}$ wert. A $3{,}9\%$ ist $100{,}402\,\mathrm{euro}$ und $4{,}1\%$ beträgt $99{,}602\,\mathrm{euro}$. Mit $h=0{,}001$ erhalten Sie

$$
\begin{aligned}
P'(y)&\approx \frac{99{,}602-100{,}402}{0{,}002}=-400,\\[6pt]
P''(y)&\approx \frac{99{,}602-200+100{,}402}{0{,}001^2}=4000.
\end{aligned}
$$

Die Aufteilung nach dem ursprünglichen Preis ergibt eine modifizierte Duration von etwa $4$ und eine Konvexität von etwa $40$. Der erste Unterschied erfasst die Richtung der Preisänderung. Der zweite vergleicht den Hauptpreis mit dem Durchschnitt der beiden äußeren Preise, der höher ist, weil die Preiskurve konvex ist.
:::

:::attenzione
Wenn die Preise abgerundet werden, kann ein kleinerer Schritt eine schlechtere Schätzung ergeben. Wenn man die drei Preise des Beispiels auf die Cent aufrundt, erhält man $100{,}40$, $100{,}00$ und $99{,}60\,\mathrm{euro}$. Der zweite Unterschied wird Null, weil Rundungen die Differenz von vier Tausendsteln entfernen. Die Messung der Krümmung erfordert für die gewählte Schrittgröße ausreichend genaue Preise.
:::
