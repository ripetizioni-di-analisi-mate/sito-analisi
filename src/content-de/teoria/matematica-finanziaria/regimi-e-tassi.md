---
titolo: "Zinsmodelle und äquivalente Zinssätze"
sommario: "Anfangskapital, Endwert und Barwert ermitteln und Zinssätze für unterschiedliche Laufzeiten vergleichen."
---

## Kapital, Zins und Laufzeit

:::definizione{#semplice titolo="Einfache Verzinsung"}
Bei einem einfachen Finanzgeschäft wird ein Anfangskapital $C>0$ gegen einen zu einem späteren Zeitpunkt verfügbaren Betrag getauscht. Dieser Betrag ist das **Endkapital** $M$. Die Differenz $I=M-C$ entspricht den aufgelaufenen Zinsen. Die Laufzeit $t\geq 0$ wird in derselben Zeiteinheit gemessen, auf die sich der Zinssatz $i$ bezieht. Bei einem Jahreszinssatz entspricht ein Halbjahr $\dfrac{1}{2}$ Jahr.

Unter **einfachen Zinsen** beträgt die an jeder Zeiteinheit erzielte Zinsen $Ci$. Da der Hauptzinssatz, auf den die Zinsen berechnet werden, über die gesamte Laufzeit $C$ beträgt, steigt der Gesamtzinssatz im Verhältnis zu $t$. Daher
$$
I=Cit,\qquad M=C+I=C(1+it).
$$
Die Menge $1+it$ ist der Aufzinsungsfaktor. Wenn $C>0$, nehmen wir $1+it>0$ an, so dass der Endwert positiv ist. Die gleiche Formel kann verwendet werden, um eine fehlende Menge zu finden, wie der Hauptbedarf, um einen bestimmten Endwert zu erreichen.
:::

:::esempio{titolo="Laufzeit in Monaten und Jahreszinssatz"}
Ein Lager $2000\,\mathrm{euro}$ wird bis zum $4\%$ für neun Monate ein einfaches Jahr. Die Laufzeit in Jahren ist $\dfrac{9}{12}=\dfrac{3}{4}$, so dass der Satz auf die Einzahlung über die Laufzeit angewendet wird $3\%$. Man erhält
$$
I=2000\cdot 0{,}04\cdot\frac{3}{4}=60\,\mathrm{euro},
\qquad M=2060\,\mathrm{euro}.
$$
Jeder Monat wird ein Zwölftel des Jahreszinses von $80\,\mathrm{euro}$ fällig. Der Wert von $60\,\mathrm{euro}$ wird auch durch Addition von neun monatlichen Quoten wiedergefunden.

::grafico{curve="t,2000+80*t,0,3.3" xmin=-0.4 xmax=3.3 ymin=1800 ymax=2300 nomi="t,M" legenda="M(t)=2000\,(1+0{,}04\,t)" punti="0,2000,pieno;0.75,2060,pieno" segmenti="0.75,1800,0.75,2060;0,2060,0.75,2060" etichette="0.82,2030,2060" titolo="Endwert in Euro für $2000$ Euro bei einfacher Verzinsung mit $4\%$ pro Jahr in Abhängigkeit von der Laufzeit $t$ in Jahren. Bei $t=\dfrac{3}{4}$ beträgt der Endwert $2060$ Euro."}
:::

:::osservazione
Wird die Laufzeit in Tagen angegeben, so hängt der Jahresanteil von der Vereinbarung des Vertrags ab. Im Actual/365 Fixed-Übereinkommen wird die Anzahl der Tage durch $365$ geteilt. Im Actual-360-Übereinkommen wird dieselbe Anzahl von Tagen durch $360$ geteilt. Das Übereinkommen 30/360 ändert auch den Zähler, da bei der Tageszählung Monate zu je dreißig Tagen zugrunde gelegt werden. Daher bezeichnet "Basis 360" den Nenner und lässt zu, wie Tage gezählt werden.

Für $36$ tatsächliche Tage ist der tatsächliche/360 Jahresanteil $\dfrac{36}{360}=\dfrac{1}{10}$. Zum einfachen Jahr $5\%$ ergibt das Kapital von $8000\,\mathrm{euro}$ folglich $40\,\mathrm{euro}$ Zinsen. Auf einer Basis der tatsächlichen/365 Fest, wäre der Jahresanteil $\dfrac{36}{365}$ und die Zinsen wären niedriger, weil der gleiche Zähler durch einen größeren Nenner geteilt wird.
:::

:::esempio{titolo="Gleiche Termine und unterschiedliche Konventionen"}
Eine einfache Anzahlung von $6000\,\mathrm{euro}$ bis $6\%$ jährlich reicht vom 1. Oktober bis 1. Februar. Es gibt $123$ tatsächliche Tage zwischen den beiden Daten. Unter Actual/360 ist der Jahresanteil $\dfrac{123}{360}$. Unter 30/360 zählen vier Monate, die am ersten Tag des Monats beginnen, $120$ Tage. Die Zinsen sind
$$
\begin{aligned}
I_{\mathrm{effettivi}}
&=6000\cdot0{,}06\cdot\frac{123}{360}
=123\,\mathrm{euro}\\[6pt]
I_{\mathrm{convenzionali}}
&=6000\cdot0{,}06\cdot\frac{120}{360}
=120\,\mathrm{euro}.
\end{aligned}
$$
Der Nenner ist in beiden Berechnungen gleich. Die Differenz von $3\,\mathrm{euro}$ hängt von den drei zusätzlichen Tagen der tatsächlichen Zählung ab, die jeweils einen Euro wert sind.
:::

:::esempio{titolo="Impliziter Zinssatz und Schwellenwert für das Endkapital"}
Von $M-C=Cit$ erhalten wir $i=\dfrac{M-C}{Ct}$ für $t>0$. Wenn $2400\,\mathrm{euro}$ in sechs Monaten $2460\,\mathrm{euro}$ werden, beträgt die Rendite $\dfrac{60}{2400}=2{,}5\%$. Sechs Monate sind ein halbes Jahr, also ist die einfache jährliche Rate $5\%$.

Wenn die Rate $i>0$ angegeben wird, können wir stattdessen die Zeit finden, die benötigt wird, um einen Endwert $M\geq C$ zu erreichen. Der Begriff ist $t=\dfrac{M-C}{Ci}$. Bei dieser Berechnung ist $Ci$ der Zins, der in einem Jahr erzielt wird, wenn $i$ jährlich ist. Die Aufteilung der erforderlichen Zinsen durch die jährlichen Zinsen gibt die Laufzeit in den Jahren direkt.
:::

## Verzinsung mit Zinseszins

:::definizione{#composto titolo="Verzinsung mit Zinseszins"}
Unter **Zusammenschlusszins** schließt das Kapital am Ende einer Periode die gerade verdienten Zinsen ein. Im nächsten Zeitraum gilt der Satz daher für den neuen Saldo. Wenn $i>-1$ die effektive Rate pro Periode ist, dann $q=1+i$ der Aufzinsungsfaktor für diesen Zeitraum.

Für $n$ ganze Perioden beträgt der Endwert $M=Cq^n$. Nach dem Exponentialübereinkommen gilt dasselbe Gesetz für jeden wirklich wertmäßigen Begriff $t\geq 0$. Der Ein-Zeit-Abzinsungsfaktor ist $v=q^{-1}$. Daher wird der Hauptgrund, der bei Fälligkeit auf $M$ anwächst, durch
$$
M=Cq^t,\qquad C=Mv^t .
$$
Diese beiden Gleichungen beschreiben die gleiche Transaktion an ihren beiden Terminen. Um vom ersten Datum zur Fälligkeit zu wechseln, multiplizieren Sie mit $q^t$. Um auf das ursprüngliche Datum zurückzugreifen, verwenden Sie den Gegenwert dieses Faktors.
:::

:::esempio{titolo="Zinsen über zwei Perioden"}
Ein Lagerplatz von $1000\,\mathrm{euro}$ macht die $10\%$ pro Jahr zusammengesetzt. Am Ende des ersten Jahres ist der Endwert $1100\,\mathrm{euro}$. Im zweiten Jahr beträgt die Zinsen $10\%$ von $1100\,\mathrm{euro}$, also $110\,\mathrm{euro}$. Der letzte Halt ist $1210\,\mathrm{euro}$. Die $10\,\mathrm{euro}$ zusätzlichen als $200\,\mathrm{euro}$ von einfacher Verzinsung sind die Zinsen, die auf $100\,\mathrm{euro}$ im ersten Jahr gereift sind.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=2.8 ymin=-1.3 ymax=1.55 linee="-0.2,0 2.45,0" vettori="2,0,2,1.21,+1210;0,0,0,-1,−1000;2.4,0,2.65,0" etichette="-0.14,-0.17,0;0.92,-0.17,1;1.92,-0.17,2;2.7,-0.12,t" segmenti="1,-0.06,1,0.06" titolo="Zeitachse aus Sicht des Anlegers in Jahren. Der Pfeil nach unten zeigt die Auszahlung von $1000$ Euro zum Zeitpunkt $0$, der Pfeil nach oben den Eingang von $1210$ Euro zum Zeitpunkt $2$."}
:::

:::osservazione
Das Verhältnis $\dfrac{M}{C}$ ist der beobachtete Aufzinsungsfaktor über den gesamten Zeitraum. Wenn $t>0$, die Wurzel der Ordnung $t$ gibt den Faktor ein-Periode. Wenn die Rate bekannt ist und nicht Null, Logarithmen nimmt, bringt die unbekannte Exponent als Multiplikator nach unten. So wird es hergestellt
$$
i=\left(\frac{M}{C}\right)^{\frac{1}{t}}-1,
\qquad
t=\frac{\log\left(\frac{M}{C}\right)}{\log(1+i)}.
$$
In der Formel für den Begriff, der Zähler und Nenner muss das gleiche Zeichen für $t>0$. Wenn $-1<i<0$, der Endwert sinkt, liegt das Verhältnis $\dfrac{M}{C}$ für jeden positiven Term in $(0,1)$.
:::

:::esempio{titolo="Laufzeit aus einer Potenz"}
Ein Kapital von $2500\,\mathrm{euro}$ wird $3025\,\mathrm{euro}$ bis $10\%$ pro Jahr zusammengesetzt. Das Verhältnis zwischen den Summen beträgt $1{,}21=1{,}1^2$. Da Funktion $t\mapsto 1{,}1^t$ stark wächst, ist die einzige Duration, die dieses Verhältnis produziert $2$ Jahre.
:::

:::osservazione
Bei $i>0$ liegen die einfachen und zusammengesetzten Faktoren bei $t=0$ und $t=1$. Für $0<t<1$ ist die Zinsverzinsungskurve streng konvex und liegt unterhalb des Liniensegments, das diese beiden Punkte verbindet. Für $t>1$ liegt es oberhalb der Verlängerung derselben Linie. Der Vergleich hängt daher davon ab, ob die Laufzeit vor oder nach Ablauf eines Zeitraums sinkt.

::grafico{f="1+0.2*x;1.2^x" xmin=0 xmax=4.1 ymin=0 ymax=2.25 nomi="t,fattore" legenda="\text{Einfach};\text{Mit Zinseszins}" punti="0,1,pieno;1,1.2,pieno" etichette="2.85,1.91,Composto;3.15,1.55,Semplice" titolo="Aufzinsungsfaktoren bei einfacher Verzinsung und Zinseszins mit 20 % pro Jahr"}
:::

:::esempio{titolo="Derselbe Zinssatz für ganze Perioden und Periodenbruchteile"}
Eine Kaution macht die $21\%$ tatsächlich jährlich und das Übereinkommen ist exponentiell. In sechs Monaten ist der Faktor $\sqrt{1{,}21}=1{,}1$, also werden $5000\,\mathrm{euro}$ zu $5500\,\mathrm{euro}$. In einem Vertrag, der die einfache Verzinsung an Jahresfraktionen anwendet, wäre der halbjährliche Faktor $1+0{,}21\cdot\dfrac{1}{2}=1{,}105$. Der jährliche Satz bestimmt den Endwert zu einem Jahr. Das Bruchzeit-Übereinkommen bestimmt, welchen Faktor innerhalb des Jahres für eine Laufzeit zu verwenden ist.
:::

## Kaufmännischer Diskont

:::definizione{#sconto-commerciale titolo="Barwert bei kaufmännischem Diskont"}
Ein Wertpapier verspricht einen zukünftigen Betrag $M>0$. Vorwegnehmen bedeutet, heute einen Barwert $V$ zu erhalten. Der Unterschied $D=M-V$ ist der Diskont. Bei einem Diskont von $d\geq 0$ pro Zeiteinheit ist der Diskont bei **Handelskonto** proportional zum zukünftigen Betrag und der Laufzeit $t$:
$$
D=Mdt,\qquad V=M(1-dt).
$$
Die Bedingung $dt<1$ sorgt dafür, dass $V$ positiv ist. Der Koeffizient $1-dt$ ist der kommerzielle Abzinsungsfaktor für den Begriff $t$.
:::

:::esempio{titolo="Vorschuss auf eine Forderung"}
Ein Kredit von $5000\,\mathrm{euro}$ läuft in sechs Monaten ab und wird auf $6\%$ jährlicher kaufmännischer Diskont vorgezogen. Da $t=\dfrac{1}{2}$ beträgt der Diskont für die tatsächliche Laufzeit $3\%$ des Fälligkeitswerts. Die
$$
D=5000\cdot0{,}06\cdot\frac{1}{2}=150\,\mathrm{euro},
\qquad V=4850\,\mathrm{euro}.
$$
Das Verhältnis $\dfrac{150}{5000}$ misst den Diskont im Verhältnis zur zukünftigen Zahlung. Das Verhältnis $\dfrac{150}{4850}$ misst die Kosten des Vorschusses im Verhältnis zum heutigen Betrag. Beide Verhältnisse verwenden den gleichen Unterschied in Euro, mit unterschiedlichen Grundlagen für den Vergleich.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=7.4 ymin=-3.4 ymax=3.5 linee="-0.4,0 6.6,0" vettori="6,0,6,3,+5000;0,0,0,-2.91,−4850;6.5,0,7,0" etichette="-0.28,-0.4,0;5.85,-0.4,6;6.85,-0.4,Monate" segmenti="1,-0.08,1,0.08;2,-0.08,2,0.08;3,-0.08,3,0.08;4,-0.08,4,0.08;5,-0.08,5,0.08" titolo="Zahlungsstrom der Bank, die die Forderung vorfinanziert. Zum Zeitpunkt $0$ zahlt sie $4850$ Euro aus (nach unten). Nach sechs Monaten erhält sie $5000$ Euro (nach oben)."}
:::

:::attenzione
A $d=25\%$ Jahre und $t=4$ Jahre werden $dt=1$ Jahre, also $V=0$ Jahre. Längerfristig wäre der Barwert einer positiven künftigen Zahlung negativ. Die Beschränkung $dt<1$ gibt genau an, welche Bedingungen in diesem Tempo zulässig sind.
:::

## Mathematischer Diskont und Vergleich der Vorschüsse

:::definizione{#sconto-razionale titolo="Barwert bei mathematischem Diskont"}
Unter **rational discount** ist der Barwert der Hauptgrund, der zur zukünftigen Zahlung $M>0$ wachsen würde, wenn er zu einfachen Zinsen bis zur Fälligkeit investiert würde. Mit einem Zinssatz von $i$ pro Zeiteinheit, einer Laufzeit von $t\geq 0$ und $1+it>0$ lösen wir $M=V(1+it)$, um:
$$
V=\frac{M}{1+it},\qquad
D=M-V=\frac{Mit}{1+it}.
$$
Der Diskont kann auch als $D=Vit$ geschrieben werden. Der Betrag, auf den Zinsen berechnet werden, ist daher der Barwert.
:::

:::esempio{titolo="Vergleich bei gleichem angegebenem Zinssatz"}
Für einen Kredit von $1100\,\mathrm{euro}$ bis zu einem Jahr, der rationale Zinssatz von $10\%$ gibt einen Barwert von $1000\,\mathrm{euro}$. Der kaufmännische Diskont von $10\%$ ergibt einen Barwert von $990\,\mathrm{euro}$. Im ersten Fall beträgt der Diskont $10\%$ von $1000\,\mathrm{euro}$ und im zweiten Fall $10\%$ von $1100\,\mathrm{euro}$. Deshalb ist der Barwert unter rationalen Diskont größer.

::grafico{f="100*(1-0.1*x);100/(1+0.1*x)" xmin=0 xmax=11 ymin=0 ymax=100 nomi="t,V (%)" legenda="\text{Kaufmännisch};\text{Rationell}" punti="1,90,pieno;1,90.909,pieno;10,0,pieno;10,50,pieno" titolo="Barwert in Prozent des Fälligkeitsbetrags bei $10\%$ Jahreszins und $t$ in Jahren. Die kaufmännische Diskontgerade $100\,(1-0{,}1\,t)$ erreicht bei $t=10$ null. Die Kurve der mathematischen Diskontierung $\dfrac{100}{1+0{,}1\,t}$ bleibt positiv und hat bei $t=10$ den Wert $50$."}
:::

:::osservazione
Ein kaufmännischer Diskontsatz $d$ und ein einfacher Zinssatz $i$ sind für eine Laufzeit von $t>0$ gleich, wenn sie denselben Barwert für einen identischen Fälligkeitswert ergeben. Die Anpassung der Abzinsungsfaktoren und die Lösung für den gewünschten Kurs ergibt:
$$
1-dt=\frac{1}{1+it},
\qquad
d=\frac{i}{1+it},
\qquad
i=\frac{d}{1-dt}.
$$
Das Aussehen von $t$ in den Umrechnungsformeln zeigt, dass Äquivalenz vom Begriff abhängt. Für einen halbjährlichen Kredit bei $10\%$ einfachen, der entsprechende Jahreszins beträgt $\dfrac{0{,}10}{1{,}05}$, d.h. ca. $9{,}52\%$. Für einen jährlichen Kredit zum gleichen einfachen Zinssatz beträgt $\dfrac{0{,}10}{1{,}10}$, d.h. etwa $9{,}09\%$.
:::

:::osservazione
Die Gleichwertigkeit der beiden Diskontbeträge kann auch in Bezug auf den Diskontbetrag in Euro verstanden werden. Wenn beide Verträge den gleichen Barwert aufweisen, ist $D=M-V$ in jedem Fall gleich. Für einen Begriff $t>0$ haben wir also $Mdt=Vit$, was $d=i\dfrac{V}{M}$ ergibt. Wenn $i>0$, der Barwert unter rationalen Abzinsung ist weniger als der Endwert, so ist der gleichwertige kommerzielle Abzinsung Kurs niedriger. Diese Beziehung erklärt, wie die zu unterschiedlichen Zinssätzen notierten Fortschritte die gleichen Kosten in Euro haben können.
:::

## Äquivalente Effektivzinssätze

::::teorema{#tassi-equivalenti titolo="Zinsäquivalenz bei Zinseszins"}
Zwei Sätze sind **äquivalent**, wenn sie bei Anwendung über ihre jeweiligen Zeiträume den gleichen Endwert aus demselben Kapital bei gleicher Laufzeit aufweisen. Der effektive Jahreszins beträgt $i>-1$ und der effektive Jahreszins $i_m>-1$ eines Teilzeitraums mit $m\geq 1$ gleichen Teilzeiträumen pro Jahr. Bei Verzinsung mit Zinseszins sind die Zinssätze äquivalent, wenn und nur, wenn
$$
1+i=(1+i_m)^m .
$$
Der Äquivalentsatz pro Teilzeitraum beträgt daher $i_m=(1+i)^{\dfrac{1}{m}}-1$. Diese Umwandlung ermöglicht es uns, einen monatlichen Zinssatz für eine monatliche Zahlung und einen jährlichen Zinssatz für eine jährliche Zahlung zu verwenden, wobei das gleiche Aufzinsungsgesetz beibehalten wird.

:::dimostrazione
Geben Sie den einjährigen Endwert des gleichen Kapitals unter Verwendung jeder Zeiteinheit an. Der jährliche Satz gilt einmal, so dass der Endwert $C(1+i)$ ist. Der Teilzeitraum gilt $m$ Mal, so dass der Endwert $C(1+i_m)^m$ beträgt. Da $C>0$ sind die angesammelten Werte genau dann gleich, wenn die Faktoren gleich sind. Beide Faktoren sind positiv, so dass die positive Wurzel der Ordnung $m$ einen einzigartigen Wert von $i_m$ bestimmt. Die Erhöhung beider jährlicher Faktoren auf dieselbe Leistung ergibt für jeden durch die exponentielle Konvention erlaubten Term identische Endwerte.
:::
::::

:::esempio{titolo="Vom Halbjahr zum Jahr"}
Eine Einlage wird $5\%$ tatsächlich pro Halbjahr verzinst. Die jährliche Laufzeit umfasst zwei Semester, so dass der jährliche Faktor $1{,}05^2=1{,}1025$ beträgt. Der entsprechende Jahreszins beträgt $10{,}25\%$. Im Vergleich zu $10\%$ ergibt sich aus der Differenz von $0{,}25$ Prozentpunkten ein Betrag von zwei halbjährlichen Zinsen auf das Anfangskapital, der sich auf das zweite Halbjahr bezieht.
:::

:::osservazione
Um direkt von einem effektiven Quartalssatz $i_4$ zu einem monatlichen Satz $i_{12}$ umzuwandeln, können wir ein Viertel als den gemeinsamen Begriff wählen. Da ein Viertel enthält drei Monate, $1+i_4=(1+i_{12})^3$. Die Equation der jährlichen Faktoren gibt die gleiche Gleichung, da beide Seiten auf die vierte Macht angehoben werden würde. Die Auswahl des gemeinsamen Begriffs reduziert so die Anzahl der Berechnungen.
:::

## Nominal- und Effektivzinssatz

:::definizione{#tasso-nominale titolo="Nominaljahreszinssatz mit unterjähriger Verzinsung"}
Die **Nominale jährliche Konvertierungsrate $m$ mal** ist der Wert $j^{(m)}=mi_m$, wobei $i_m$ der effektive Zinssatz ist, der auf jeden der $m$ Teilzeiträume des Jahres angewandt wird. Wenn $1+\dfrac{j^{(m)}}{m}>0$, der effektive jährliche Zinssatz durch
$$
i_m=\frac{j^{(m)}}{m},
\qquad
i=\left(1+\frac{j^{(m)}}{m}\right)^m-1.
$$
Die erste Formel bezeichnet den in jedem Teilzeitraum angewandten Satz. Die zweite Rechnung für die Zahl der Male, die der entsprechende Faktor während des Jahres angewendet wird.
:::

:::esempio{titolo="Derselbe angegebene Zinssatz bei zwei Verzinsungshäufigkeiten"}
Ein jährlicher Nenner von $12\%$ Umrechnungen pro Monat entspricht dem tatsächlichen monatlichen effektiven $1\%$, so dass der effektive Jahreszins ca. $12{,}6825\%$ beträgt. Mit demselben vierteljährlichen Nennbetrag beträgt der vierteljährliche Zinssatz $3\%$ und der effektive Jahreszins $1{,}03^4-1$, d. h. etwa $12{,}5509\%$. Bei positiver Nennung ist eine höhere Frequenz eher als die Zinsen zu reifen und erhöht den jährlichen Faktor.
:::

:::osservazione
Ist der Ausgangsdatenwert das jährliche Ergebnis, so wird der $m$-fache Nennwert, der dem Wert entspricht, in zwei Schritten ermittelt. Der tatsächliche Prozentsatz des Teilzeitraums wird zuerst durch die Wurzel ermittelt und dann mit $m$ multipliziert:
$$
j^{(m)}=m\left[(1+i)^{\frac{1}{m}}-1\right].
$$
Für $i=21\%$ und $m=2$, der halbjährliche Faktor ist $\sqrt{1{,}21}=1{,}1$. Der nominale jährliche Wandelkurs ist zweimal jährlich $20\%$. Beim Vergleich von Verträgen mit unterschiedlichen Compoundierfrequenzen können wir ihre Nominalsätze vergleichen, indem wir zunächst die jeweiligen effektiven Zinssätze für einen gemeinsamen Begriff finden.
:::

:::osservazione
Mit einem jährlichen Nominalsatz von $j>0$ kann der Übergang von $m$ auf $2m$ Umrechnungen unter Berücksichtigung der Duration eines Teilzeitraums des ersten Vertrags verglichen werden. Der erste Vertrag nutzt den Faktor $1+\dfrac{j}{m}$. Die zweite teilt den Teilzeitraum in die Hälfte und wendet den Faktor $1+\dfrac{j}{2m}$ auf jede Hälfte an. Der Gesamtfaktor für den ursprünglichen Teilzeitraum ist:
$$
\left(1+\frac{j}{2m}\right)^2=1+\frac{j}{m}+\frac{j^2}{4m^2}.
$$
Der zusätzliche Begriff ist positiv. Die Erhöhung beider Faktoren auf die Macht $m$ behält den Vorteil des zweiten Vertrags im einjährigen Endwert. Dieser Vergleich enthält den nominalen Satz, der zur Messung der Wirkung der Compoundierfrequenz festgelegt ist.

::grafico{xmin=0 xmax=13 ymin=118 ymax=128.6 nomi="m,euro" punti="1,120,pieno;2,123.6,pieno;3,124.864,pieno;4,125.509,pieno;6,126.162,pieno;12,126.825,pieno" asintoti="y=127.497" titolo="Jahreszinsen auf $1000$ Euro beim Nominalzins $j=12\%$ mit $m$ Zinsperioden, also $1000\left[\left(1+\dfrac{0{,}12}{m}\right)^m-1\right]$. Die Werte steigen mit $m$ und bleiben unter der gestrichelten Geraden bei $1000\,(e^{0{,}12}-1)\approx127{,}50$ Euro."}
:::

:::attenzione
Ein jährlicher Nennsatz von $12\%$ wechselbar monatlich und ein tatsächlicher Jahreszins von $12\%$ beschreiben unterschiedliche Jahresraten. Im ersten Fall werden $1000\,\mathrm{euro}$ zu $1000\cdot1{,}01^{12}\,\mathrm{euro}$, d.h. etwa $1126{,}83\,\mathrm{euro}$. Im zweiten werden sie $1120\,\mathrm{euro}$. Für eine halbjährliche Laufzeit wendet der erste Vertrag sechsmal den monatlichen Faktor $1{,}01$ an. Die zweite verwendet die Quadratwurzel des jährlichen Faktors $1{,}12$ mit exponentiellem Abkommen.
:::

## Momentane Zinsintensität

:::definizione{#capitalizzazione-continua titolo="Zinsintensität und stetige Verzinsung"}
$r(t)>0$ sei der Aufzinsungsfaktor von Zeit Null zu Zeit $t$, mit $r(0)=1$. Wenn $r$ differenzierbar ist, ist die **Zinsstärke** $\delta(t)$ die momentane relative Wachstumsrate des Endwertes, angegeben durch:
$$
\delta(t)=\frac{r'(t)}{r(t)}.
$$
Der Zähler misst die Veränderung des Aufzinsungsfaktors pro Zeiteinheit. Der Nenner drückt diese Änderung im Verhältnis zum gleichzeitig erreichten Wert aus. Wenn $\delta$ kontinuierlich ist, gibt die Identität $\delta(t)=(\log r)'(t)$
$$
r(t)=\exp\left(\int_0^t\delta(u)\,du\right),
$$
wobei $u$ die Variable der Integration ist. Der Exponent ist das Integral der Zinsenskraft über den tatsächlichen Begriff.
:::

:::esempio{titolo="Konstante Zinsintensität und effektiver Jahreszins"}
Bei konstanter Jahreszinskraft $\delta$ beträgt der Aufzinsungsfaktor über $t$ Jahre $e^{\delta t}$. In einem Jahr beträgt der Faktor $e^\delta$, also beträgt der effektive Jahressatz $i=e^\delta-1$. Für $\delta=0{,}05$ beträgt die effektive Rate etwa $5{,}1271\%$. Das gleiche Kapital wie $1000\,\mathrm{euro}$ nach zwei Jahren ist $1000e^{0{,}10}\,\mathrm{euro}$, ca. $1105{,}17\,\mathrm{euro}$ wert. Umgekehrt ergibt eine effektive Jahresverzinsung $i>-1$ eine äquivalente konstante Zinsintensität $\delta=\log(1+i)$.
:::

:::esempio{titolo="Zeitlich zunehmende Zinsintensität"}
Betrachten Sie $\delta(u)=0{,}02+0{,}01u$ mit $u$ in Jahren ausgedrückt. In den ersten beiden Jahren ist das
$$
\int_0^2 (0{,}02+0{,}01u)\,du
=0{,}02\cdot 2 + \frac{0{,}01}{2}\cdot 2^2
=0{,}06.
$$
Der Aufzinsungsfaktor ist $e^{0{,}06}$. Die durchschnittliche jährliche Zinsintensität für die Zweijahre beträgt $\dfrac{0{,}06}{2}=0{,}03$. Der Endwert $\delta(2)=0{,}04$ beschreibt das relative Wachstum am Ende der zwei Jahre. Mit diesem Wert für das gesamte Intervall würde der Endwert überbewertet.

::grafico{f="2+x" area="2+x;0;0;2" xmin=0 xmax=2.6 ymin=0 ymax=5 nomi="u,δ (%)" legenda="100\,\delta(u)=2+u" punti="0,2,pieno;2,4,pieno" titolo="Zinsintensität $\delta(u)=0{,}02+0{,}01u$ in Prozentpunkten mit $u$ in Jahren. Die farbige Fläche zwischen $0$ und $2$ beträgt $6$ Prozentpunkte, also $0{,}06$, und ist der Exponent des Aufzinsungsfaktors für zwei Jahre."}
:::

## Zerlegbarkeit und Wiederanlage

::::teorema{#scindibilita titolo="Homogene zerlegbare Zinsmodelle"}
Ein Aufzinsungsgesetz ist **zeithomogen**, wenn sein Faktor nur von der Länge der Laufzeit abhängt und unverändert bleibt, wenn beide Daten der Transaktion um den gleichen Betrag verschoben werden. $r(t)>0$ sei ein zeithomogenes Aufzinsungsgesetz, kontinuierlich für $t\geq0$, mit $r(0)=1$. Das Gesetz ist **multiplikativ** wenn, für alle $s,t\geq0$,
$$
r(s+t)=r(s)r(t).
$$
Unter diesen Annahmen ist Multiplikativität gleichbedeutend mit der Existenz einer realen Konstante $\delta$, so dass $r(t)=e^{\delta t}$. Bei konstanten Zinserträgen ergibt sich für die Direktinvestitionen in zwei aufeinander folgenden Abständen der gleiche Endbetrag wie für die Reinvestierung des gesamten Endwertes zum Zwischentermin.

:::dimostrazione
Logarithmen machen die Multiplikation von Faktoren zu einer Ergänzung. Die Einstellung $g(t)=\log r(t)$, Multiplikativität wird $g(s+t)=g(s)+g(t)$. Die Anwendung der Identität $n$ mal gibt $g(nu)=ng(u)$ für jede ganze Zahl $n\geq1$ und alle $u\geq0$. Insbesondere $g(1)=n g\left(\dfrac{1}{n}\right)$. Für ganze $m\geq0$ folgt daraus, dass
$$
g\left(\frac{m}{n}\right)
=m g\left(\frac{1}{n}\right)
=\frac{m}{n}g(1).
$$
Durch Kontinuität hält die Identität für jede reale $t\geq0$, da jede solche Zahl die Grenze einer Sequenz nichtnegativer rationaler Zahlen ist. So $r(t)=e^{tg(1)}$. Umgekehrt, wenn $r(t)=e^{\delta t}$, dann $e^{\delta(s+t)}=e^{\delta s}e^{\delta t}$, so ist das Gesetz multiplikativ.
:::
::::

:::esempio{titolo="Verlängerung einer Einlage mit einfacher Verzinsung"}
Bei $10\%$ einfachen jährlichen, direkt für zwei Jahre investieren gibt den Faktor $1{,}2$. Nach einem Jahr erneuern, indem Sie den gesamten Endwert gibt $1{,}1^2=1{,}21$ neu investieren. Im allgemeinen enthält das Produkt der einfachen Zinsfaktoren für zwei Begriffe $s,t>0$ einen zusätzlichen Begriff, da:
$$
(1+is)(1+it)=1+i(s+t)+i^2st.
$$
Wenn $i\neq0$, ist der Begriff $i^2st$ positiv. Die beiden Endwerte unterscheiden sich, obwohl der Zinssatz und der ursprüngliche Kapitalbetrag gleich sind. Wenn $i=0$, beide Faktoren gleich $1$ sind.
:::

:::osservazione
Wenn die Zinsintensität vom Datum abhängt, ist der Faktor zwischen den Daten $a$ und $b$, mit $0\leq a\leq b$, $r(a,b)=\exp\left(\int_a^b\delta(u)\,du\right)$. Für ein Zwischendatum $c$ haben wir $r(a,b)=r(a,c)r(c,b)$, da das Integral über die beiden benachbarten Intervalle additiv ist. Der Faktor für das zweite Intervall muss zwischen $c$ und $b$ berechnet werden. Mit $\delta(u)=0{,}02+0{,}01u$ beträgt der Exponent auf dem Bereich von $0$ bis $1$ $0{,}025$, während von $1$ bis $2$ $0{,}035$. Die Intervalle sind gleich lang, aber ihre Faktoren hängen von ihren Daten ab.
:::
