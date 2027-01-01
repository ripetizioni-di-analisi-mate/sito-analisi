---
titolo: "Deskriptive Statistik und bivariate Daten"
sommario: "Von Häufigkeitstabellen bis zur Regression mit durchgerechneten Beispielen zur Auswertung, zum Vergleich und zur Vorhersage."
---

## Daten, Häufigkeiten und Prozentsätze

:::definizione{#frequenze titolo="Absolute und relative Häufigkeit"}
Bei einer Erhebung steht jede Zeile für eine **statistische Einheit**, etwa einen Schüler oder eine Schülerin. In jeder Spalte wird ein Merkmal erfasst. Das Verkehrsmittel ist ein qualitatives Merkmal. Die Anzahl der Fahrten ist quantitativ und diskret, weil sie gezählt wird. Die Fahrtdauer ist quantitativ und stetig, weil sie gemessen wird.

Für einen Wert oder eine Kategorie zählt die **absolute Häufigkeit** $n_i$ die Beobachtungen der Kategorie $i$. Gehört jede Beobachtung zu genau einer Kategorie und die Kategorien decken alle Daten ab, addieren sich die absoluten Häufigkeiten zur Gesamtzahl der Beobachtungen $N$. Wenn $N>0$, die relative Häufigkeit $f_i$ und die prozentuale Häufigkeit $p_i$ angegeben werden, wird
$$
f_i=\frac{n_i}{N},\qquad p_i=100f_i\,\%,\qquad \sum_i f_i=1.
$$
Der Nenner ist die Summe der in der Tabelle beschriebenen Gruppe. Abgerundete Prozentsätze können bis zu etwas mehr oder weniger als $100\,\%$ betragen.
:::

:::esempio{titolo="Vergleich von Gruppen unterschiedlicher Größe"}
Mit dem Fahrrad kommen $8$ von $20$ Schülern in der Klasse A und $9$ von $30$ in der Klasse B. Um die Verbreitung des Mediums zu vergleichen, werden die beiden Quoten verglichen.
$$
\begin{aligned}
f_A&=\frac{8}{20}=\frac25=0{,}40,\\[4pt]
f_B&=\frac{9}{30}=\frac3{10}=0{,}30.
\end{aligned}
$$
Die Klasse B hat einen zusätzlichen Radfahrer, während der Anteil in der Klasse A höher ist als $10$ Prozentpunkte. In beiden Klassen sind $17$ von $50$ Schülern mit einem Zyklus von $34\,\%$ Schülern beschäftigt. Der kombinierte Nenner macht die verschiedenen Klassengrößen aus.
:::

:::definizione{#cumulata titolo="Kumulierte Häufigkeiten"}
Wenn die Variable geordnete Werte $v_1<\cdots<v_k$ annimmt, ist die **kumulierte Häufigkeit** bei $v_i$ die Anzahl der Beobachtungen mit einem Wert von höchstens $v_i$. Fügen Sie die Häufigkeiten von der ersten Zeile bis zur und einschließlich der Zeile für $v_i$ hinzu. Die durch $N$ geteilte Zahl gibt den Anteil der Beobachtungen an oder unterhalb der Schwelle an.
:::

:::esempio{titolo="Eine Schwelle in der Tabelle lesen"}
Die Tabelle fasst die Zahl der Abwesenheiten für $20$ Studenten in einem Monat zusammen.

| Abwesenheit | Absolute Häufigkeit | Kumulierte Häufigkeit |
| --- | --- | --- |
| $0$ | $5$ | $5$ |
| $1$ | $8$ | $13$ |
| $2$ | $4$ | $17$ |
| $3$ | $3$ | $20$ |

Bei $13$ Studenten wurde höchstens eine Abwesenheit registriert, so dass der Anteil $\dfrac{13}{20}=65\,\%$ beträgt. Studenten mit mehr als einer Abwesenheit bilden die komplementäre Gruppe, so dass $20-13=7$ Studenten zwei oder drei Abwesenheiten hatten.
:::

:::esempio{titolo="Die kumulativen Häufigkeiten in einem Stufendiagramm"}
In der Abwesenheitstabelle hat ein Schwellenwert zwischen $1$ und $2$ die gleiche kumulative Häufigkeit wie der Schwellenwert $1$. Die nächste Beobachtung hat zwei Abwesenheiten und wird nur gezählt, wenn die Schwelle $2$ erreicht. An diesem Punkt steigt das Chart von $13$ auf $17$, so dass der Sprung von Größe $4$ die absolute Häufigkeit von zwei Abwesenheiten wiederherstellt. Bei Schwelle $3$ erreicht das Diagramm $20$ und bleibt dann konstant, weil jeder Schüler gezählt wurde. Für eine diskrete Variable geben die Sprünge daher die Häufigkeiten an und die horizontalen Strecken zeigen Intervalle von Schwellenwerten, bei denen keine neue Beobachtung gezählt wird.

::grafico{xmin=-0.7 xmax=4.05 ymin=-1.1 ymax=22.4 nomi="x,F" linee="-0.7,0 0,0;0,5 1,5;1,13 2,13;2,17 3,17;3,20 3.89,20" punti="0,0,vuoto;0,5,pieno;1,5,vuoto;1,13,pieno;2,13,vuoto;2,17,pieno;3,17,vuoto;3,20,pieno" etichette="1.44,14.4,13;2.48,18.35,17" titolo="Bei $x=2$ kommt die Gruppe mit zwei Fehlzeiten hinzu. Die kumulierte Häufigkeit steigt von $13$ auf $17$."}

:::

## Diagramme für Einzelwerte und Intervalle

:::osservazione{#grafici titolo="Bars für Kategorien und diskrete Werte"}
Ein **Bargelddiagramm** gibt eine Bar für jede Kategorie oder jeden diskreten Wert. Die Balken sind getrennt, weil verschiedene Kategorien unterschiedliche Positionen einnehmen. Für eine kategorische Variable ohne natürliche Reihenfolge können die Balken so lange umgeordnet werden, wie jedes Etikett mit seiner Häufigkeit bleibt.

Das Diagramm zeigt die in der Tabelle aufgeführten Abwesenheiten. Der Vergleich der Balkenhöhen gibt die häufigste Anzahl von Abwesenheiten. Die höchste Stange entspricht einer Abwesenheit.

::grafico{xmin=-0.6 xmax=3.8 ymin=-0.7 ymax=9.4 nomi="x,studenti" poligoni="-0.24,0 0.24,0 0.24,5 -0.24,5;0.76,0 1.24,0 1.24,8 0.76,8;1.76,0 2.24,0 2.24,4 1.76,4;2.76,0 3.24,0 3.24,3 2.76,3" titolo="Auf der waagerechten Achse liest man die Zahl der Fehlzeiten ab. Genau einmal fehlten $8$ Schülerinnen und Schüler."}

:::

:::definizione{#istogramma titolo="Histogramm und Häufigkeitsdichte"}
Wenn die Messungen in Intervalle der Breite $w_i>0$ gruppiert werden, erstreckt sich das Rechteck für jede Klasse über das gesamte Intervall. Der Anteil der Beobachtungen in einer Klasse ist proportional zum **-Bereich des Rechtecks**. Um die Flächen den absoluten Häufigkeiten $n_i$ gleichzustellen, verwenden Sie **Häufigkeitsdichte** $d_i$ für die Höhen.
$$
d_i=\frac{n_i}{w_i},\qquad w_i d_i=n_i.
$$
Relative Häufigkeiten können auch anstelle absoluter Häufigkeiten verwendet werden. Die Gesamtfläche beträgt dann $1$. Mit der Konvention $[a,b)$ gehört eine Messung gleich $b$ zum folgenden Intervall, so dass jede Messung einmal gezählt wird.
:::

:::esempio{titolo="Klassen unterschiedlicher Größen"}
Zwei Dauerintervalle enthalten $12$ Stops in $[0,4)$ und $18$ Stops in $[4,13)$. Das erste Intervall ist $4$ Minuten breit und das zweite $9$ Minuten breit.
$$
\begin{aligned}
d_1&=\frac{12}{4}=3,\\[4pt]
d_2&=\frac{18}{9}=2.
\end{aligned}
$$
Das erste Rechteck ist größer, weil es mehr Stopps pro Minute Intervallbreite enthält. Das zweite Rechteck hat eine größere Fläche, weil das Intervall breit genug ist, um $18$ Stopps bei seiner niedrigeren Dichte zu enthalten.

::grafico{xmin=-1 xmax=15 ymin=-0.35 ymax=4 nomi="min,densità" poligoni="0,0 4,0 4,3 0,3;4,0 13,0 13,2 4,2" etichette="1.4,1.3,12;8,1.1,18;4,0.23,4" titolo="Die Häufigkeiten $12$ und $18$ ergeben sich aus den Flächeninhalten. Die Klassengrenze liegt bei $4$ Minuten."}

:::

## Mittelwert und Gewichte

:::definizione{#media titolo="arithmetisches und mittleres Mittel mit Häufigkeiten"}
Das **arithmetische Mittel** ist der Wert, der durch die Division der Summe der Beobachtungen in $N$ gleiche Teile ermittelt wird. Für numerische Beobachtungen $x_1,\ldots,x_N$ mit $N>0$,
$$
\bar x=\frac{x_1+\cdots+x_N}{N}.
$$
Wenn die Tabelle jeden einzelnen Wert $v_i$ einmal mit ihrer Häufigkeit $n_i$ auflistet, trägt $v_i$ $n_i v_i$ zur Summe bei. Daher
$$
\bar x=\frac{\sum_i n_i v_i}{\sum_i n_i}.
$$
Die gleiche Idee kombiniert zwei Gruppen mit ihren Mitteln. Multiplizieren Sie den Mittelwert jeder Gruppe durch ihre Größe, da dieses Produkt die Summe der Beobachtungen in dieser Gruppe gibt.
:::

:::esempio{titolo="Gesamtmittelwert von zwei Gruppen"}
Eine Gruppe von $10$ Studenten erhält durchschnittlich $8$ Punkte und eine Gruppe von $20$ Studenten erhält durchschnittlich $6$ Punkte. Die Summen werden wieder aufgebaut, bevor wir teilen.
$$
\begin{aligned}
S&=10\cdot 8+20\cdot 6=200,\\[4pt]
\bar x&=\frac{200}{30}=\frac{20}{3}.
\end{aligned}
$$
Das kombinierte Mittel ist näher an $6$, weil die zweite Gruppe doppelt so viele Studenten hat. Die beiden Mittel würden gleich beitragen, wenn die Gruppen gleich groß wären.
:::

:::attenzione
Wenn eine Tabelle nur Klassenintervalle gibt, sind die einzelnen Beobachtungen innerhalb jeder Klasse unbekannt. Die Substitution der Beobachtungen durch ihre Klassenmittenpunkte ergibt eine **Schätzung**. Zum Beispiel können zwei Messungen in $[0,10)$ $1$ und $3$ oder $7$ und $9$ sein. Der Mittelpunkt ist $5$, während die reellen Mittel wären $2$ und $8$.
:::

::::teorema{#bilancio-media titolo="Die Abweichungen vom Durchschnitt addieren Null"}
Für Beobachtungen $x_1,\ldots,x_N$ mit $N>0$ ist der Mittelwert die einzige Zahl $m$, für die die unterzeichneten Abweichungen $\sum_i(x_i-m)$ auf Null summieren. Diese Eigenschaft überprüft einen berechneten Mittelwert oder stellt eine fehlende Beobachtung wieder her, wenn den Mittelpunkt bekannt ist.

:::dimostrazione
Die Summe der Abweichungen subtrahiert $m$ einmal für jede Beobachtung, so
$$
\sum_i(x_i-m)=\sum_i x_i-Nm=N(\bar x-m).
$$
Da $N>0$ ist das Produkt genau gleich Null, wenn $m=\bar x$.
:::
::::

:::esempio{titolo="Der Mittelwert als Gleichgewichtspunkt"}
Für die Daten $2,3,7$ ist der Mittelwert $4$, weil die Abweichungen $-2,-1,3$ zu Null addieren. Die Beobachtung $7$ gleicht die beiden unter dem Mittelwert aus, obwohl es nur eine Beobachtung auf der rechten Seite gibt. Der Median ist $3$, die zweite Position mit einer Beobachtung auf beiden Seiten. Bei drei Beobachtungen fallen Mittelwert und Median zusammen, wenn beide Endpunkte in gleicher Entfernung vom mittleren Wert liegen.

::grafico{xmin=-0.4 xmax=8.7 ymin=-0.4 ymax=3.5 nomi="x," punti="2,1;3,1;7,1" asintoti="x=4" segmenti="2,1.8,4,1.8;3,2.4,4,2.4;4,1.8,7,1.8" etichette="2.7,1.95,−2;3.22,2.56,−1;5.3,1.95,+3" titolo="Berücksichtigt man die Vorzeichen, so ergeben die Abweichungen vom Mittelwert in der Summe null."}

:::

## Median, Modus und Quartile

:::definizione{#mediana titolo="Zentrale Position und häufigere Wert"}
Das **median** wird durch numerische Beobachtungen in Ordnung gebracht. Wenn $N$ seltsam ist, ist es die Beobachtung in Position $\dfrac{N+1}{2}$. Wenn $N$ gleich ist, ist es das Mittel der Beobachtungen in den Positionen $\dfrac N2$ und $\dfrac N2+1$. Jede Beobachtung zählt zu einer Position, einschließlich Wiederholungen. Die **moda** ist jede maximale Häufigkeit oder -kategorie. Wenn zwei Werte die höchste Häufigkeit teilen, sind beide Modi.
:::

:::esempio{titolo="Den Median aus den kumulierten Zahlen lesen"}
In einer Verteilung von $12$ Punkten haben die Werte $4$, $6$ und $9$ Häufigkeiten $3$, $4$ bzw. $5$. Die ersten drei Positionen enthalten $4$. Die Positionen vier bis sieben enthalten $6$, also sind die sechsten und siebten Beobachtungen $6$. Der Median beträgt $6$. Der Modus ist $9$, da $5$ die höchste Häufigkeit ist, obwohl mehr als die Hälfte der Beobachtungen höchstens $6$ sind.
:::

:::definizione{#quartili titolo="Quartil und Interquartilbereich"}
Die **Quartilen** identifizieren Positionen in der bestellten Reihenfolge. Mit mindestens zwei Beobachtungen nimmt eine Schulkonvention $Q_1$ als Median der unteren Hälfte und $Q_3$ als Median der oberen Hälfte, wobei der mittlere Median von beiden Hälften ausgeschlossen wird, wenn $N$ ungerade ist. Der Unterschied $Q_3-Q_1$ ist die **Interquartilbreite**. Messen Sie den Abstand zwischen den beiden Quartilen. Wenn Quartils von internen Positionen abhängen, ändern Sie ein Extrem, ohne die Daten in diesen Positionen zu ändern, bleibt die interquartile Amplitude unverändert.
:::

:::esempio{titolo="Ein weit entfernter Wert erhöht den Durchschnitt"}
Für die geordneten Beobachtungen $2,3,4,5,6$ ist der Median $4$ und die Quartile $\dfrac52$ und $\dfrac{11}{2}$. $6$ durch $36$ ersetzen lässt den Median bei $4$, da dieselbe Beobachtung die mittlere Position einnimmt. Die Summe steigt um $30$, so dass der Mittelwert um $\dfrac{30}{5}=6$ von $4$ auf $10$ steigt. Der Median beschreibt den Mittelpunkt nach Position, während der Mittelwert auch widerspiegelt, wie weit die Extremwerte davon entfernt sind.
:::

:::esempio{titolo="Fünf Positionen in einem Kastendiagramm"}
Betrachten Sie die sortierten Beobachtungen $1,2,4,4,6,8,9,12$. Der Median beträgt $\dfrac{4+6}{2}=5$. Die Medianwerte der beiden Hälften ergeben $Q_1=\dfrac{2+4}{2}=3$ und $Q_3=\dfrac{8+9}{2}=\dfrac{17}{2}$. Diese drei Werte auf eine Achse zeichnen. Im einfachsten Kastendiagramm erstrecken sich die äußeren Strecken auf das Minimum $1$ und maximal $12$. Die Box hat eine Breite von $\dfrac{17}{2}-3=\dfrac{11}{2}$, die Interquartil-Reihe. Seine Innenlinie markiert den Median. Zum Vergleich: Die gesamte Reichweite ist $12-1=11$.

::grafico{xmin=-0.45 xmax=14 ymin=-0.5 ymax=2.7 nomi="x," poligoni="3,0.65 8.5,0.65 8.5,1.65 3,1.65" linee="1,1.15 3,1.15;8.5,1.15 12,1.15;1,0.88 1,1.43;12,0.88 12,1.43;5,0.65 5,1.65" etichette="2.8,1.96,Q_1;4.8,1.96,Me;8.3,1.96,Q_3" titolo="Die Box reicht von $3$ bis $\dfrac{17}{2}$. Der Strich im Inneren markiert den Median $5$."}

:::

:::attenzione
Für eine ungerade Anzahl von Datenpunkten umfassen einige Konventionen die zentrale Beobachtung in beiden Hälften oder interpolieren zwischen benachbarten Positionen. Für $1,3,7,11,15$, ausgenommen $7$ ergibt $Q_1=2$ und $Q_3=13$. Einschließlich gibt es $Q_1=3$ und $Q_3=11$. Die Änderung des Übereinkommens kann also auch die interquartile Breite verändern. Wenn eine Methode angegeben wird, wenden Sie sie konsequent auf beide Hälften an.
:::

## Streuung und Maßeinheiten

:::definizione{#varianza titolo="Beschreibungsvarianz und Standardabweichung"}
Zwei Gruppen können den gleichen Mittelwert haben, wobei sie sich in der Entfernung ihrer Beobachtungen vom Mittelpunkt unterscheiden. Der **Abweichung** vom Durchschnitt beträgt $x_i-\bar x$. Die signierten Abweichungen summieren sich auf Null, also nehmen Sie den Mittelwert ihrer Quadrate, um die Ausbreitung zu messen. Zur Beschreibung der $N$ aufgezeichneten Beobachtungen verwenden Sie bitte
$$
\sigma^2=\frac1N\sum_i(x_i-\bar x)^2,\qquad \sigma=\sqrt{\sigma^2}.
$$
Für eine Häufigkeitstabelle multiplizieren Sie jede quadratische Abweichung mit der Häufigkeit $n_i$. Bei Messungen in Zentimetern wird die Varianz in Quadratzentimetern und die Standardabweichung in Zentimetern gemessen. Der Divisor $N$ wird hier verwendet, weil die Varianz die beobachteten Daten beschreibt.
:::

::::teorema{#formula-varianza titolo="Durchschnitt der Quadrate und Quadrate des Mittelwerts"}
Für $N>0$ kann auch Varianz aus
$$
\sigma^2=\frac{1}{N}\sum_i x_i^2-\bar x^2.
$$
Diese Formel ist praktisch, wenn die Summe der Beobachtungen und die Summe ihrer Quadrate bereits bekannt sind.

:::dimostrazione
Erweitern Sie das Quadrat jeder Abweichung. Da $\sum_i x_i=N\bar x$, der gemischte Term $-2\bar x^2$ nach der Teilung nach $N$.
$$
\begin{aligned}
\sigma^2
&=\frac{\sum_i x_i^2}{N}
-\frac{2\bar x\sum_i x_i}{N}+\bar x^2\\[5pt]
&=\frac{\sum_i x_i^2}{N}-2\bar x^2+\bar x^2\\[5pt]
&=\frac{\sum_i x_i^2}{N}-\bar x^2 .
\end{aligned}
$$
:::
::::

:::esempio{titolo="Gleiches Mittelpunkt und verschiedene Dispersionen"}
Die Daten $2,4,6$ und $3,4,5$ haben beide einen Mittelwert von $4$. Ihre Quadratabweichungen sind $4,0,4$ bzw. $1,0,1$, also
$$
\sigma_A^2=\frac83,\qquad \sigma_B^2=\frac23.
$$
Die Varianz von A ist viermal so hoch wie B, während das Verhältnis ihrer Standardabweichungen $\sqrt{4}=2$ beträgt. Die Quadratwurzel gibt das Maß der Ausbreitung auf die Skala der Beobachtungen zurück.
:::

## Einheitenwechsel und affine Transformationen

::::teorema{#trasformazioni titolo="Auswirkungen einer ähnlichen Transformation"}
Wenn jede Beobachtung $y_i=ax_i+b$, mit $a,b\in\mathbb R$ wird, dann
$$
\bar y=a\bar x+b,\qquad \sigma_y^2=a^2\sigma_x^2,\qquad
\sigma_y=|a|\sigma_x.
$$
Der Term $b$ verschiebt die Beobachtungen und den Mittelwert um den gleichen Betrag. Der Faktor $a$ vervielfacht die Abweichungen, und sein Absolutwert vervielfacht die Entfernungen.

:::dimostrazione
Fügen Sie die $N$ Gleichungen $y_i=ax_i+b$ und dividieren durch $N$, um die Formel für $\bar y$ zu erhalten. Subtrahieren Sie diesen Mittelwert von $y_i$, um die neue Abweichung zu finden.
$$
\begin{aligned}
y_i-\bar y
&=(ax_i+b)-(a\bar x+b)\\
&=a(x_i-\bar x).
\end{aligned}
$$
Die Quadratabweichung enthält den Faktor $a^2$. Dieser Faktor ist allen Beobachtungen gemein und kann daher außerhalb des Mittelwertes genommen werden. Die Standardabweichung enthält somit den Faktor $\sqrt{a^2}=|a|$.
:::
::::

:::esempio{titolo="Umrechnen Meter in Zentimeter"}
Eine Längenreihe hat $2{,}4\,\mathrm{m}$ und Standardabweichung $0{,}15\,\mathrm{m}$. Die Zahlenwerte in Zentimetern werden mit $a=100$ und $b=0$ ermittelt. Der neue Mittelwert ist $240\,\mathrm{cm}$ und die Standardabweichung $15\,\mathrm{cm}$. Der numerische Wert der Varianz ändert sich von $0{,}0225$ auf $225$, da sein Umrechnungsfaktor $100^2$ beträgt.
:::

## Wertepaare, Kovarianz und Korrelation

:::definizione{#covarianza titolo="Kovarianz und Streuungsdiagramm"}
Wenn für jede Einheit zwei Messungen durchgeführt werden, wie z.B. Trainingsstunden und zurückgelegte Strecke, sind die Beobachtungen **Paar** $(x_i,y_i)$. In einem Streudiagramm ist jedes Paar ein Punkt und die Geraden $x=\bar x$ und $y=\bar y$ teilen die Ebene in vier Regionen auf. Das Produkt der Abweichungen ist positiv, wenn beide Werte über ihren jeweiligen Mitteln liegen oder beide unten liegen. In den beiden anderen Regionen ist sie negativ.

**Die Kovarianz** ist das Mittel dieser Produkte. Sein Zeichen zeigt an, welcher Beitrag größer ist.
$$
\operatorname{cov}(x,y)
=\frac1N\sum_i (x_i-\bar x)(y_i-\bar y).
$$
Wenn $\sigma_x$ und $\sigma_y$ positiv sind, ergibt die Kovarianz geteilt durch ihr Produkt den **linearen Korrelationskoeffizienten** $r$.
$$
r=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y},
\qquad -1\le r\le 1.
$$
Der Nenner hat die gleichen Einheiten wie die Kovarianz, $r$ ist also dimensionslos. Werte von $|r|$ nahe $1$ zeigen Punkte nahe einer linearen Beziehung an. Wenn eine Variable konstant ist, ist der Nenner Null und $r$ ist undefiniert.
:::

:::esempio{titolo="Das Vorzeichen der Abfallprodukte"}
Für die Paare $(1,1)$, $(2,4)$ und $(3,4)$ sind die Mittel $\bar x=2$ und $\bar y=3$. Die Produkte der Abweichungen sind
$$
(1-2)(1-3)=2,\qquad
(2-2)(4-3)=0,\qquad
(3-2)(4-3)=1.
$$
Die Kovarianz ist $\dfrac{2+0+1}{3}=1$. Der erste und dritte Punkt tragen positiv dazu bei, weil ihre Abweichungen das gleiche Vorzeichen haben. Am zweiten Punkt ist die horizontale Abweichung Null, also der Beitrag Null.

::grafico{xmin=-0.4 xmax=4.4 ymin=-0.4 ymax=5.3 punti="1,1;2,4;3,4" asintoti="x=2;y=3" titolo="Die gestrichelten Geraden markieren die Mittelwerte der beiden Variablen."}

:::

::::teorema{#limiti-correlazione titolo="Warum die Korrelation zwischen -1 und 1 liegt"}
Die Mengen $u_i=\dfrac{x_i-\bar x}{\sigma_x}$ und $v_i=\dfrac{y_i-\bar y}{\sigma_y}$ messen Abweichungen in Einheiten der Standardabweichung. Definitionsgemäß entspricht das mittlere Quadrat $u_i$ und das mittlere Quadrat $v_i$ jeweils $1$. Der Durchschnitt der Produkte $u_iv_i$ ist $r$.

:::dimostrazione
Das mittlere Quadrat von $u_i-v_i$ ist $2-2r$, das von $u_i+v_i$ $2+2r$. Beide Mittel sind nicht negativ, also $r\le1$ und $r\ge-1$. Wenn $r=1$, der erste Mittelwert Null ist, was $u_i=v_i$ für jeden $i$ ergibt. Wenn $r=-1$, der zweite Mittelwert Null und $u_i=-v_i$ ist. In beiden Fällen liegen die Paare genau auf einer Geraden.
:::
::::

:::attenzione
Eine Korrelation nichts betrifft die lineare Komponente. Die Paare $(-2,4)$, $(-1,1)$, $(0,0)$, $(1,1)$ und $(2,4)$ erfüllen alle $y=x^2$. Der Mittelwert von $x$ ist Null und die Beiträge zur Kovarianz an gegenüberliegenden horizontalen Koordinaten stornieren, also $r=0$.

::grafico{xmin=-2.6 xmax=2.7 ymin=-0.6 ymax=5.3 punti="-2,4;-1,1;0,0;1,1;2,4" titolo="Die Punkte erfüllen $y=x^2$ und haben eine lineare Korrelation von null."}

:::

## Lineare Regression und Residuen

::::teorema{#regressione titolo="Y-Reduktions-Richtung auf x"}
Die Regressionslinie verwendet $x$, um $y$ vorherzusagen. Für ein Paar $(x_i,y_i)$ ist die Vorhersage $\hat y_i=mx_i+q$ und das **Residual** ist $e_i=y_i-\hat y_i$. Das Kriterium der kleinsten Quadrate wählt die Gerade aus, die die Summe $\sum_i e_i^2$ minimiert. Wenn $\sigma_x^2>0$, sind seine Koeffizienten
$$
m=\frac{\operatorname{cov}(x,y)}{\sigma_x^2},\qquad
q=\bar y-m\bar x.
$$
Die Gleichung für $q$ impliziert, dass die Gerade durch den Punkt von $(\bar x,\bar y)$ bedeutet.

:::dimostrazione
Für eine feste Steigung $m$ den Wert $q$ suchen, der die quadratischen Unterschiede zwischen $y_i-mx_i$ und $q$ minimiert. Ihre Summe wird minimiert, wenn $q$ ihrem Mittelwert $\bar y-m\bar x$ entspricht. Tatsächlich für die Zahlen $u_i$ mit mittlerem $\bar u$,
$$
\sum_i(u_i-q)^2=\sum_i(u_i-\bar u)^2+N(\bar u-q)^2 ,
$$
weil der Querbegriff $\sum_i(u_i-\bar u)=0$ enthält. $q=\bar y-m\bar x$ ergibt den Rest $(y_i-\bar y)-m(x_i-\bar x)$. Das Mittel seines Quadrats ist
$$
\sigma_y^2-2m\operatorname{cov}(x,y)+m^2\sigma_x^2 .
$$
Dies ist eine Parabel in $m$ mit einem positiven quadratischen Koeffizienten. Sein Scheitelpunkt hat horizontale Koordinaten $\dfrac{\operatorname{cov}(x,y)}{\sigma_x^2}$, was das Minimum gibt.
:::
::::

:::esempio{titolo="Eine Prognose und ihr Rückstand"}
Rückkehr zu den Paaren $(1,1)$, $(2,4)$ und $(3,4)$. Es ist $\sigma_x^2=\dfrac{1+0+1}{3}=\dfrac23$ und $\operatorname{cov}(x,y)=1$. Die Koeffizienten und der Rest für den Mittelpunkt sind
$$
\begin{aligned}
m&=\frac{1}{\dfrac23}=\frac32,\\[5pt]
q&=3-\frac32\cdot 2=0,\\[5pt]
e_2&=4-\frac32\cdot 2=1.
\end{aligned}
$$
Bei $x=2$ prognostiziert die Gerade $3$, während der beobachtete Wert $4$ ist. Der Rest ist positiv, weil der Punkt eine Einheit über der Geraden liegt.

::grafico{f="1.5*x" xmin=-0.4 xmax=4.4 ymin=-0.4 ymax=5.5 punti="1,1;2,4;3,4" segmenti="2,3,2,4" titolo="Die senkrechte Strecke bei $x=2$ zeigt das Residuum $e_2=1$."}

:::

## Das Modell interpretieren

:::osservazione{#lettura titolo="Beobachteter Bereich und häufige Faktoren"}
Eine Vorhersage für eine Abszisse zwischen der kleinsten und der größten beobachteten Abszisse ist eine **Interpolation**. Eine externe Vorhersage ist eine **Extrapolation**. Beide verwenden dieselbe Gleichung, aber die Extrapolation geht davon aus, dass die beobachtete Beziehung über die Daten hinausgeht.

Kovarianz und Korrelation sind symmetrisch, wenn $x$ und $y$ ausgetauscht werden. Die Regression von $y$ auf $x$ minimiert die Summe der quadrierten vertikalen Reste. Nach dem Wechseln der Variablen minimiert die neue Regression die Summe der quadrierten Reste entlang der horizontalen Achse des ursprünglichen Plots.
:::

:::esempio{titolo="Vorhersage innerhalb der Daten und außerhalb des Maßstabs"}
In einem hypothetischen Experiment beträgt die Heizzeit $2$ bis $8$ Minuten. Ein lineares Modell sieht einen Temperaturanstieg von $3\,\mathrm{^\circ C}$ pro Minute vor. Es bei $5$ Minuten anzuwenden ist Interpolation. A $40$ Minuten ist eine Extrapolation, da das Experiment auf $8$ Minuten endet. Eine physische Grenze oder automatische Einstellung kann die Neigung über den gemessenen Abschnitt hinaus verändern.
:::

:::esempio{titolo="Eine neue Beobachtung ändert die Steigung"}
Die Punkte $(1,2)$, $(2,3)$ und $(3,4)$ liegen auf $y=x+1$, so dass die Regression auf diesen drei Punkten Neigung $1$ hat. Das Paar $(8,0)$ hinzufügen. Die mittlere x-Koordinate ist jetzt $\dfrac72$ und die mittlere y-Koordinate $\dfrac94$. $x_iy_i$ ist $\dfrac{2+6+12+0}{4}=5$. Die Erweiterung des Produktes der Abweichungen zeigt, dass die Kovarianz das Mittel der Produkte abzüglich des Produkts der Mittel ist.

$$
\begin{aligned}
\operatorname{cov}(x,y)
&=5-\frac72\cdot\frac94=-\frac{23}{8},\\[4pt]
\sigma_x^2&=\frac{1+4+9+64}{4}-\left(\frac72\right)^2=\frac{29}{4},\\[4pt]
m&=\frac{-\dfrac{23}{8}}{\dfrac{29}{4}}=-\frac{23}{58},\\[4pt]
q&=\frac94+\frac{23}{58}\cdot\frac72=\frac{211}{58}.
\end{aligned}
$$

Die neue Steigung ist negativ. Die x-Koordinate $8$ ist weit von der ursprünglichen Gruppe entfernt und die entsprechende y-Koordinate ist niedrig, so dass das Produkt seiner Abweichungen negativ und im Betrag groß ist. Vor der Interpretation der Steigung ist es daher wert zu überprüfen, ob eine Beobachtung einen deutlichen Effekt hat und herauszufinden, wie sie gemessen wurde.

::grafico{f="x+1;(-23*x+211)/58" xmin=-0.4 xmax=9 ymin=-0.55 ymax=6 punti="1,2;2,3;3,4;8,0,pieno,P" legenda="y=x+1;y=-\dfrac{23}{58}x+\dfrac{211}{58}" titolo="Die durchgezogene Gerade beruht auf den ersten drei Punkten. Die gestrichelte berücksichtigt auch $P$."}

:::

:::attenzione
Allein eine beobachtete Assoziation lässt die Frage der Verursachung offen. Ein Kiosk kann mehr Eis verkaufen, an den Tagen, wo der Pool am meisten Eingang hat. Wärmere Tage können sowohl Besuche als auch Verkäufe erhöhen, so dass die beiden Serien zusammen steigen können, auch wenn Besuche keine Auswirkungen auf Kaufentscheidungen haben. Die Bewertung des Vereins erfordert die Kenntnis des Kontextes, in dem die Daten erhoben wurden.
:::

:::esempio{titolo="Rückstände mit erkennbarem Verlauf"}
Die Regressionslinie für die Punkte $(1,6)$, $(2,4)$, $(3,6)$ und $(4,12)$ ist $\hat y=2x+2$. Ihre Reste sind $2,-2,-2,2$. Ihre Summe ist Null, und Gewichtung durch die x-Koordinaten gibt auch $1\cdot2+2(-2)+3(-2)+4\cdot2=0$. Die beiden Gleichungen bestätigen die vertikale Balance und die mit der Steigung verbundene Balance. Im Restdiagramm liegen die äußeren Punkte jedoch über Null und die beiden mittleren Punkte darunter. Die Reaktion wird am Ende unterschätzt und in der Mitte überschätzt. Ein solches Muster schlägt vor, zu überprüfen, ob ein gekrümmtes Modell die Beziehung besser beschreibt.

::grafico{xmin=-0.5 xmax=5 ymin=-3.5 ymax=3.75 nomi="x,residuo" punti="1,2;2,-2;3,-2;4,2" segmenti="1,0,1,2;2,0,2,-2;3,0,3,-2;4,0,4,2" titolo="Die positiven Residuen an beiden Enden und die negativen in der Mitte gleichen sich aus, zeigen aber ein regelmäßiges Muster."}

:::
