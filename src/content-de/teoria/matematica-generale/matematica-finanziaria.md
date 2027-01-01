---
titolo: "Verzinsung, Rentenrechnung und Tilgung"
sommario: "Kapitalwachstum bei einfacher, zusammengesetzter und stetiger Verzinsung, Barwert und äquivalente Zinssätze für den Vergleich zu einem Stichtag, Renten und Tilgungspläne sowie Investitionsbewertung mit Kapitalwert und internem Zinsfuß."
---

## Einfache Verzinsung und Zinseszins

:::definizione{#capitale-montante titolo="Anfangskapital, Zins und Endwert"}
Wer heute ein **Anfangskapital** $C$ verleiht, erhält nach einer in Jahren gemessenen Laufzeit $t$ einen höheren Betrag zurück, das **Endkapital** $M$. Die Differenz $I = M - C$ sind die **Zinsen**. Sie sind das Entgelt dafür, dass man während der Laufzeit auf die Verfügbarkeit des Geldes verzichtet. Der **Jahreszinssatz** $i$ gibt die Zinsen an, die ein Kapital von $1$ Euro in einem Jahr einbringt. Er wird als Dezimalzahl oder in Prozent angegeben. Beispielsweise entspricht $i = 0{,}05$ dem Wert $i = 5\%$. Der **Aufzinsungsfaktor** ist der Quotient $\dfrac{M}{C}$. Er gibt an, welchen Wert nach der Laufzeit $t$ ein heute angelegter Betrag von $1$ Euro hat. Die Vorschrift, die diesen Faktor in Abhängigkeit von $t$ angibt, heißt **Verzinsungsmodell**. Die beiden in der Praxis gebräuchlichen Modelle unterscheiden sich darin, wie sie bereits angefallene Zinsen behandeln.
:::

:::definizione{#interesse-semplice titolo="Einfache Verzinsung"}
Unter **einfache Verzinsung** ist der Zinssatz proportional zum Hauptverzinsungswert und zur Zeit, $I = C\,i\,t$, also der Endwert ist
$$
M = C\,(1 + i\,t), \qquad t \geq 0 .
$$
Die aufgelaufenen Zinsen wiederum haben keine Zinsen, so dass das Kapital jedes Jahr dasselbe Interesse erhält wie $C\,i$ und der Bergbau eine lineare Zeitfunktion mit Steigung $C\,i$. Es wird für Operationen verwendet, die weniger als das Jahr dauern. Ein Kapital von $2000$ Euro zu $4\%$ für $3$ Jahre erzeugt ein Interesse von $2000 \cdot 0{,}04 \cdot 3 = 240$ Euro, so dass der Berg ist $2240$ Euro; für $9$ Monate stellt sich $t = \dfrac{9}{12} = \dfrac{3}{4}$, und das Interesse ist $60$ Euro.
:::

:::definizione{#interesse-composto titolo="Verzinsung mit Zinseszins"}
Unter **Zusammenschlußzins** wird der am Ende jedes Jahres erzielte Zins zum Hauptverzinsungsfaktor addiert und in den folgenden Jahren verzinst. Am Ende jedes Jahres wird der Endwert daher mit $1 + i$ multipliziert, und nach $n$ Jahren entspricht er $C\,(1 + i)^{n}$, d.h. der Term einer geometrischen Folge mit dem Quotienten $1 + i$. Die Formel erstreckt sich auf jedes Mal $t \geq 0$:
$$
M = C\,(1 + i)^{t} .
$$
Der Endwert ist eine Exponentialfunktion der Zeit. Mit $C = 2000$ Euro und $i = 4\%$ hat man nach $3$ Jahren $M = 2000 \cdot 1{,}04^{3} = 2249{,}73$ Euro, das heißt $9{,}73$ Euro mehr als unter einfacher Zinsen, und die Differenz ist auf die Zinsen der ersten beiden Jahre zurückzuführen.

::grafico{f="1000*1.1^x+0*sqrt(x);1000*(1+0.1*x)+0*sqrt(x)" punti="1,1100,pieno" xmin=-1 xmax=5 ymin=-200 ymax=1800 nomi="t,M" legenda="M = 1000 \cdot 1{,}1^{t};M = 1000\,(1 + 0{,}1\,t)" titolo="Endwert von $1000$ Euro bei $10\%$ Jahreszins mit Zinseszins und einfacher Verzinsung. Beide Endwerte stimmen für $t = 1$ überein"}

:::

:::teorema{#confronto-regimi titolo="Vergleich beider Verzinsungsarten"}
Sowohl $i > 0$. Dann gilt
$$
\begin{cases}
(1 + i)^{t} < 1 + i\,t & \text{falls } 0 < t < 1 , \\[4pt]
(1 + i)^{t} > 1 + i\,t & \text{falls } t > 1 ,
\end{cases}
$$
und die beiden Aufzinsungsfaktoren fallen für $t = 0$ und für $t = 1$ zusammen. Das Ergebnis ergibt sich aus der Konvexität der exponentiellen Funktion, die im Thema Kurvenskizze und -optimierung behandelt wird; tatsächlich liegt der Graph von $(1 + i)^{t}$ unterhalb der Linie durch die Punkte mit horizontalen Koordinaten $0$ und $1$ zwischen diesen Punkten und darüber außerhalb dieses Intervalls. Für Dauern, die kürzer als ein Jahr sind, ergibt sich daher ein einfacher Zins, der den größeren Endwert ergibt. Mit $1000$ Euro bei $10\%$ Euro für sechs Monate erhält man $1050$ Euro unter einfacher Zinsen und $1000 \cdot \sqrt{1{,}1} \approx 1048{,}81$ Euro unter Zinseszins.
:::

## Barwert und Diskont

:::definizione{#valore-attuale titolo="Barwert"}
Der **Barwert** $V$ eines $M$-Betrags, der in $t$ Jahren verfügbar ist, ist das Kapital, das heute $M$ nach $t$ Jahren investiert hat. Es wird durch Lösung der Endwert Formel für $C$ erhalten:
$$
V = M\,(1 + i)^{-t} \quad \text{(Zinseszins)},
\qquad
V = \frac{M}{1 + i\,t} \quad \text{(einfache Verzinsung)} .
$$
Der Übergang von $M$ zu $V$ Ja **Abzinsung**, und die Zahl $v = \dfrac{1}{1 + i}$ ist der **Abzinsungsfaktor** jährlich, mit $V = M\,v^{t}$. Der Barwert dient dazu, die verfügbaren Beträge zu verschiedenen Zeitpunkten zu vergleichen und alle auf den heutigen Tag zurückzubringen. Bei $3\%$ komponiert, $5000$ Euro in $4$ Jahren sind heute $5000 \cdot 1{,}03^{-4} \approx 4442{,}44$ Euro. Da $0 < v < 1$ der Barwert abnimmt, wenn sich das Glied verschiebt, liegt er bei $0$ mal $t \to +\infty$.

::grafico{f="1000*1.05^(-x)+0*sqrt(x);1000*1.1^(-x)+0*sqrt(x)" xmin=-4 xmax=36 ymin=-125 ymax=1125 nomi="t,V" legenda="V = 1000 \cdot 1{,}05^{-t};V = 1000 \cdot 1{,}1^{-t}" titolo="Barwert von $1000$ Euro, die in $t$ Jahren verfügbar sind, bei $5\%$ und $10\%$. Der höhere Zinssatz führt zum niedrigeren Barwert"}

:::

:::definizione{#sconto titolo="Diskont und Diskontsatz"}
Der **Account** ist die Differenz $D = M - V$ zwischen dem Fälligkeitsbetrag und dem Barwert; es ist der Zinssatz, den der Zahlungsempfänger sieht. Der **jährliche Diskontsatz** $d$ ist der in einem Jahr fällige Rabatt auf $1$ Euro, also
$$
d = 1 - v = 1 - \frac{1}{1 + i} = \frac{i}{1 + i} .
$$
Unter **kommerzieller Rabatt**, verwendet für kurze Transaktionen, ist der Rabatt proportional zu dem Betrag und der Zeit, $D = M\,d\,t$, so
$$
V = M\,(1 - d\,t), \qquad 0 \leq t < \frac{1}{d} .
$$
Die Beschränkung auf $t$ hält den Barwert positiv. Ein Wechsel von $5000$ Euro, der zwischen $9$ Monaten abläuft, heute zu dem Handelskurs $d = 4\%$ verblieb, gibt einen Barwert von $5000 \left( 1 - 0{,}04 \cdot \dfrac{3}{4} \right) = 4850$ Euro. Mit rationalen Rabatt, das heißt, Rabatt unter einfachen Zinsen, und der Preis $i = 4\%$ würde man stattdessen erhalten $\dfrac{5000}{1{,}03} \approx 4854{,}37$ Euro.
:::

:::teorema{#tempo-e-tasso titolo="Unbekannte Laufzeit und unbekannter Zinssatz"}
Bei Zinserträgen, die $C$, $M$ mit $M > C > 0$ und $i > 0$ gegeben werden, ist die Zeit, die für $C$ bis $M$ benötigt wird,
$$
t = \frac{\ln \dfrac{M}{C}}{\ln(1 + i)} ;
$$
Die entsprechende Rate ist bei $C$, $M$ und $t > 0$
$$
i = \left( \frac{M}{C} \right)^{\frac{1}{t}} - 1 .
$$
Die Formeln folgen aus $(1 + i)^{t} = \dfrac{M}{C}$, indem man den Logarithmus beider Seiten im ersten Fall und die $t$-te Wurzel im zweiten, wie im Thema über reelle Funktionen und ökonomische Modelle, nimmt. Zum Beispiel $1000$ Euro bei $4\%$ werden $1500$ Euro nach $t = \dfrac{\ln 1{,}5}{\ln 1{,}04} \approx 10{,}34$ Jahren, und ein Kapital, das in $2$ Jahren von $1000$ auf $1210$ Euro erhöht wurde, wurde zu $\sqrt{1{,}21} - 1 = 10\%$ Kurs investiert.
:::

## Äquivalente Zinssätze und Nominalzinssatz

:::definizione{#tassi-equivalenti titolo="Äquivalente Zinssätze"}
Das Jahr ist in $k$ gleiche Zeiträume unterteilt (z. B. $k = 2$ für sechs Monate, $k = 4$ für Quartale, $k = 12$ für Monate). Der periodische Satz $i_k$ ist **äquivalent** zum jährlichen Satz $i$, wenn ein für ein Jahr investierter Kapitalgeber in den beiden Fällen den gleichen Endwert ergibt, d. h. wenn
$$
(1 + i_k)^{k} = 1 + i .
$$
Mit anderen Worten, die Vermischung $k$ mal im Jahr mit der Rate $i_k$ ergibt das gleiche Ergebnis wie die Vermischung einmal mit der Rate $i$. Lösen gibt die Umrechnung Formeln
$$
i_k = (1 + i)^{\frac{1}{k}} - 1,
\qquad
i = (1 + i_k)^{k} - 1 .
$$
Der Jahressatz von $8{,}16\%$ entspricht dem Halbjahressatz $i_2 = \sqrt{1{,}0816} - 1 = 4\%$. Der monatliche Satz von $6\%$ pro Jahr beträgt $1{,}06^{\frac{1}{12}} - 1 \approx 0{,}487\%$, etwas weniger als $\dfrac{6\%}{12} = 0{,}5\%$. Bei einfachen Zinsen sind die entsprechenden Sätze proportional, $i_k = \dfrac{i}{k}$, weil der Endwert linear in der Zeit ist.
:::

:::definizione{#tasso-nominale titolo="Nominalzinssatz bei k Zinsperioden pro Jahr"}
Der **Nominalwert der Convertablen Jahresrate** $k$ mal die Zahl $j_k = k\,i_k$, d.h. die Zahl der Perioden multipliziert mit der Zahl der Zeiträume. Dies ist der in den Verträgen angegebene Zinssatz (TAN), während der effektive Jahreszins $i$ (TAE) der entsprechende Satz ist:
$$
i = \left( 1 + \frac{j_k}{k} \right)^{k} - 1 .
$$
Da die Erweiterung des $\left( 1 + \dfrac{j_k}{k} \right)^{k}$ um das binomiale Theorem neben $1 + j_k$ weitere positive Terme enthält, ist die effektive Rate für $k \geq 2$ höher als die nominale Rate. Ein Konto mit einem nominalen Satz von $12\%$ monatlich ergänzt gilt einen Satz von $1\%$ pro Monat, so dass der effektive Satz $1{,}01^{12} - 1 \approx 12{,}68\%$. Der nominale Zinssatz von $8\%$ vierteljährlich umgerechnet entspricht dem effektiven Zinssatz $1{,}02^{4} - 1 \approx 8{,}24\%$.
:::

## Stetige Verzinsung

:::richiamo{titolo="Wichtige Grenzwerte"}
Für jede reelle Zahl $r$
$$
\lim_{x \to +\infty} \left( 1 + \frac{r}{x} \right)^{x} = e^{r} .
$$
:::

::::teorema{#capitalizzazione-continua titolo="Stetige Verzinsung"}
$\delta > 0$ eine nominale jährliche Rate mit einer Vervielfachung von $k$ mal im Jahr mit der periodischen Rate $\dfrac{\delta}{k}$. Mit $k$ Zuwächse neigt der Endwert eines Hauptverzinslichen $C$ nach $t$ Jahren dazu,
$$
M = C\,e^{\delta t} .
$$
Dieses Gesetz wird **stetige Compoundierung**genannt, und $\delta$ ist die**Zwangskraft**. Stetige Compoundierung entspricht Zinseszins zum Jahreszins $i$, wenn $e^{\delta} = 1 + i$, d. h
$$
\delta = \ln(1 + i),
\qquad
i = e^{\delta} - 1 .
$$
Der nominale Zinssatz von $12\%$ gibt nach einem Jahr $1120$ EUR für einmal kapitalisierte $1000$ EUR, $1126{,}83$ EUR monatlich und $1000\,e^{0{,}12} \approx 1127{,}50$ EUR stetig kapitalisiert. Der Jahressatz von $5\%$ entspricht der Intensität $\delta = \ln 1{,}05 \approx 4{,}879\%$. Die stetige Verzinsung wird in theoretischen Modellen verwendet, weil die Funktion $e^{\delta t}$ bequem zu kommen und zu integrieren ist, wie im Barwert eines stetigen Stroms, der im Thema der Vollberechnung behandelt wird.

::grafico{punti="1,1120,pieno;2,1123.6,pieno;3,1124.864,pieno;4,1125.509,pieno;5,1125.882,pieno;6,1126.162,pieno;7,1126.351,pieno;8,1126.493,pieno;9,1126.603,pieno;10,1126.691,pieno;11,1126.763,pieno;12,1126.825,pieno" asintoti="y=1127.497" xmin=-2 xmax=14 ymin=1116 ymax=1130 nomi="k,M" titolo="Endwert nach einem Jahr für $1000$ Euro bei einem Nominalzins von $12\%$ mit $k$ Zinsgutschriften. Die Werte steigen mit $k$ und nähern sich $1000\,e^{0{,}12} \approx 1127{,}50$ Euro"}

:::dimostrazione
Die Idee ist, den angesammelten Wert nach $t$ Jahren als Potenz eines Ausdrucks zu schreiben, für den den bekannten Grenzwert gilt. Nach $t$ Jahren gibt es $k\,t$ Perioden, daher ist der Endwert
$$
C \left( 1 + \frac{\delta}{k} \right)^{k t} = C \left[ \left( 1 + \frac{\delta}{k} \right)^{k} \right]^{t} .
$$
Bei des Standardgrenzwerts mit $r = \delta$ neigt der Ausdruck in eckigen Klammern zu $e^{\delta}$ als $k \to +\infty$, und die Funktion $y \mapsto y^{t}$ ist stetig, so dass der Endwert auf $C\,(e^{\delta})^{t} = C\,e^{\delta t}$ neigt. Die Gleichwertigkeit mit der Jahresrate $i$ erfordert, dass die beiden Endwerte nach einem Jahr übereinstimmen, d.h. $e^{\delta} = 1 + i$; unter der Annahme des Logarithmus ergibt $\delta = \ln(1 + i)$, und dann $e^{\delta t} = (1 + i)^{t}$ für alle $t$.
:::
::::

## Finanzielle Äquivalenz und mittlere Fälligkeit

:::definizione{#equivalenza-finanziaria titolo="Finanzielle Äquivalenz"}
Zwei Beträge, $C_1$ zum Zeitpunkt der Verfügbarkeit verfügbar $t_1$ und $C_2$ zum Zeitpunkt der Verfügbarkeit $t_2$, sind **finanzieller Gegenwert** zum Zinssatz $i$, bei Zinseszins, wenn sie den gleichen Barwert haben:
$$
C_1\,(1 + i)^{-t_1} = C_2\,(1 + i)^{-t_2} .
$$
Im allgemeinen sind zwei Mengen gleich, wenn die Summen ihrer gegenwärtigen Werte übereinstimmen. Die Gleichwertigkeit ermöglicht es, einen Zahlungsplan durch einen anderen zu ersetzen, ohne dass eine Partei davon profitiert. Mit $5\%$, $1000$ Euro in einem Jahr entspricht $1050$ Euro in zwei Jahren, weil $1000 \cdot 1{,}05^{-1} = 1050 \cdot 1{,}05^{-2}$.
:::

::::teorema{#equivalenza-data titolo="Unabhängigkeit vom Bewertungsstichtag"}
Bei Zinserträgen, wenn zwei Mengen den gleichen Wert am Bewertungsdatum $\tau$ haben, dann haben sie den gleichen Wert zu jedem anderen Zeitpunkt.

Aus diesem Grund kann Äquivalenz allein mit dem Barwert definiert werden, und in Problemen kann man das bequemste Vergleichsdatum, zum Beispiel das Fälligkeitsdatum der letzten Zahlung, wählen und negative Exponenten vermeiden.

:::dimostrazione
Die Idee ist, dass die Verschiebung aller Beträge von einem Datum zum anderen bedeutet, sie mit dem gleichen Faktor zu multiplizieren. Der Wert in $\tau$ eines $C_h$ Betrags, der zur Zeit $t_h$ verfügbar ist, ist $C_h\,(1 + i)^{\tau - t_h}$, sowohl für $t_h \leq \tau$ (Endwert) als auch für $t_h > \tau$ (derzeitiger Wert). Es gilt
$$
\sum_h C_h\,(1 + i)^{\tau' - t_h} = (1 + i)^{\tau' - \tau} \sum_h C_h\,(1 + i)^{\tau - t_h} ,
$$
Der Wert bei $\tau'$ jeder Menge ist also der Wert bei $\tau$ multipliziert mit $(1 + i)^{\tau' - \tau}$. Wenn die Werte bei $\tau$ übereinstimmen, stimmen auch die Werte bei $\tau'$ überein.
:::
::::

:::attenzione
Unter einfacher Zinsgleichwert *abhängig* vom gewählten Datum. Bei $10\%$ einfachen Zinsen haben heute $1000$ Euro und $1100$ Euro in einem Jahr den gleichen Wert zum Zeitpunkt $1$, weil $1000 \cdot (1 + 0{,}1) = 1100$. Zum Zeitpunkt $2$, stattdessen ist der erste Betrag wert $1000 \cdot (1 + 0{,}2) = 1200$ Euro und der zweite $1100 \cdot (1 + 0{,}1) = 1210$ Euro, so dass die beiden Beträge sind nicht mehr gleich.
:::

:::definizione{#scadenza-media titolo="Mittlere Fälligkeit"}
$C_1, \dots, C_n$ sind positive Beträge, die bei $t_1, \dots, t_n$ mal verfügbar sind, mit insgesamt $S = C_1 + \dots + C_n$. Der **durchschnittliche Fälligkeitstermin** ist der Zeitpunkt $t^*$, zu dem die einmalige Zahlung von $S$ den ursprünglichen Zahlungen entspricht. Unter Zinseszins ist die Bedingung
$$
S\,(1 + i)^{-t^*} = \sum_{h=1}^{n} C_h\,(1 + i)^{-t_h} ,
$$
und das Nehmen des Logarithmus gibt
$$
t^* = \frac{\ln S - \ln \displaystyle\sum_{h=1}^{n} C_h\,(1 + i)^{-t_h}}{\ln(1 + i)} .
$$
Es wird verwendet, um mehrere Schulden durch eine einzige Zahlung in der gleichen Summe zu ersetzen. Mit $2000$ Euro in einem Jahr fällig, $3000$ Euro in drei Jahren und $i = 5\%$, der Barwert von den zwei Schulden ist $2000 \cdot 1{,}05^{-1} + 3000 \cdot 1{,}05^{-3} \approx 4496{,}27$ Euro, also
$$
t^* = \frac{\ln 5000 - \ln 4496{,}27}{\ln 1{,}05} \approx 2{,}18 \text{ Jahre} .
$$
:::

:::teorema{#scadenza-media-aritmetica titolo="Mittlere Fälligkeit bei kaufmännischem Diskont"}
Werden die Beträge mit einem Rabatt von $d$, mit einem Satz von $\dfrac{1}{d}$, verzinst, so ist das durchschnittliche Fälligkeitsdatum das gewichtete arithmetische Mittel der Zahlungszeiten, wobei die Beträge als Gewichte gelten;
$$
t^* = \frac{C_1 t_1 + \dots + C_n t_n}{C_1 + \dots + C_n} ,
$$
und es hängt nicht von $d$ ab. Tatsächlich reduziert sich die Bedingung $S\,(1 - d\,t^*) = \sum_h C_h\,(1 - d\,t_h)$ auf $S\,d\,t^* = d \sum_h C_h\,t_h$, weil $S = \sum_h C_h$ und man durch $S\,d$ teilt. Im vorhergehenden Beispiel beträgt der gewichtete Mittelwert $\dfrac{2000 \cdot 1 + 3000 \cdot 3}{5000} = 2{,}2$ Jahre, ein Wert nahe dem Wert unter Zinszinsen, und die Formel wird oft als Annäherung verwendet.
:::

## Renten

:::definizione{#rendita titolo="Rente"}
Ein **Annuity** ist eine Abfolge von Beträgen, die **Zahlungen**, in regulären Abständen verfügbar. Hier sind die Zahlungen konstant, gleich $R$, und der Zeitraum ist der, auf den sich die Aussage $i$ bezieht. Die Rente ist:

- **nach dem Zeitpunkt der Zahlung** wenn jede Rate am Ende ihrer Periode gezahlt wird,**nach dem Zeitpunkt der Zahlung** nach dem Beginn der Zahlung;
- **nicht abgesprochen** wenn die erste Periode heute beginnt, oder **abgeleitet** um $p$ Perioden, wenn sie in $p$ Perioden beginnt;
- a **Befristete Rente** bei $n$ Zahlungen oder **Perpetuität** bei unbefristeten Zahlungen.

Der **Barwert** der Rente ist die Summe der aktuellen Ratenwerte, der **Endwert** ist die Summe ihrer Werte am Ende des letzten Zeitraums. Eine zu Beginn eines jeden Monats gezahlte Miete ist eine vorschüssige Rente; die am Ende eines jeden Zeitraums gezahlten Hypothekenraten bilden eine aufgeschobene Rente.
:::

:::richiamo{titolo="Summe der Glieder einer geometrischen Folge"}
Wenn $q \neq 1$, dann $a_1 + a_1 q + \dots + a_1 q^{\,n-1} = a_1\,\dfrac{1 - q^{\,n}}{1 - q}$.
:::

::::teorema{#rendita-posticipata titolo="Sofort beginnende nachschüssige Rente"}
$i > 0$ und $n \geq 1$. Der Barwert und der Endwert einer nicht abgeleiteten gewöhnlichen Rente mit $n$ Zahlungen von $R$ sind
$$
V = R\,a_{\overline{n}|i},
\qquad
M = R\,s_{\overline{n}|i},
\qquad
\text{mit} \quad
a_{\overline{n}|i} = \frac{1 - (1 + i)^{-n}}{i},
\quad
s_{\overline{n}|i} = \frac{(1 + i)^{n} - 1}{i} .
$$
Die Zahlen $a_{\overline{n}|i}$ und $s_{\overline{n}|i}$ (siehe "$a$ Winkel $n$ bei $i$ Satz") sind der Barwert und der Endwert einer Rente mit Zahlungen von $1$ und $s_{\overline{n}|i} = (1 + i)^{n}\,a_{\overline{n}|i}$. Zehn Zahlungen zum Jahresende von $1000$ Euro bei $4\%$ haben einen Barwert von $1000\,a_{\overline{10}|0{,}04} \approx 8110{,}90$ Euro und einen Endwert von $1000\,s_{\overline{10}|0{,}04} \approx 12\,006{,}11$ Euro, wie im Beispiel von periodischen Einlagen im Thema über Folgen, Progressionen und Reihen.

::grafico{assi=0 uguale=1 linee="-0.4,0 6.2,0" vettori="1,0,1,1.4,R;2,0,2,1.4,R;3,0,3,1.4,R;4,0,4,1.4,R;5,0,5,1.4,R" unicolore=1 punti="0,0,pieno;5,0,pieno" etichette="0,-0.45,0;1,-0.45,1;2,-0.45,2;3,-0.45,3;4,-0.45,4;5,-0.45,n;0,0.45,V;5.4,0.35,M" xmin=-1 xmax=7 ymin=-1 ymax=2 titolo="Sofort beginnende nachschüssige Rente mit $n$ Raten der Höhe $R$, zahlbar am Ende der Perioden $1, 2, \dots, n$. Der Barwert $V$ bezieht sich auf den Zeitpunkt $0$ und der Endwert $M$ auf den Zeitpunkt $n$"}

:::dimostrazione
Die Idee ist, den Barwert als Summe einer geometrischen Folge zu erkennen. Die Zahlung zur Zeit gemacht $h$ ist heute wert $R\,v^{h}$, mit $v = (1 + i)^{-1}$, so
$$
V = R\,v + R\,v^{2} + \dots + R\,v^{n} .
$$
Dies ist die Summe von $n$ Termen einer geometrischen Folge mit dem Anfangsglied $R\,v$ und dem Quotienten $v \neq 1$, daher
$$
V = R\,v\,\frac{1 - v^{n}}{1 - v} = R\,\frac{1 - (1 + i)^{-n}}{i} ,
$$
weil $1 - v = \dfrac{i}{1 + i}$ und damit $\dfrac{v}{1 - v} = \dfrac{1}{i}$. Der Endwert ist der Wert $V$, der in die Zeit $n$ übertragen wird, d.h. $M = V\,(1 + i)^{n} = R\,\dfrac{(1 + i)^{n} - 1}{i}$.
:::
::::

:::teorema{#rendita-anticipata titolo="Sofort beginnende vorschüssige Rente"}
Unter den gleichen Voraussetzungen hat die mit $n$ Zahlungen von $R$ fällige nicht abgeleitete Rente Barwert und kumulierter Wert
$$
V = R\,(1 + i)\,a_{\overline{n}|i},
\qquad
M = R\,(1 + i)\,s_{\overline{n}|i} .
$$
Jede Zahlung wird eine Zeit früher als in der gewöhnlichen Rente geleistet, so dass jeder Wert mit $1 + i$ multipliziert werden muss. Die zehn Raten von $1000$ EUR zu $4\%$ zu Beginn jedes Jahres gezahlt sind heute $1{,}04 \cdot 8110{,}90 \approx 8435{,}33$ EUR.
:::

:::teorema{#rendita-differita titolo="Aufgeschobene Rente"}
Eine normale Rente mit $n$ Zahlungen von $R$ aufgeschoben durch $p$ Zeiträume, mit der ersten Zahlung zum Zeitpunkt $p + 1$, hat Barwert
$$
V = R\,(1 + i)^{-p}\,a_{\overline{n}|i} .
$$
Die Rente ist zur Zeit $p$ eine aufgeschobene unmittelbare Rente, die zu diesem Zeitpunkt $R\,a_{\overline{n}|i}$ beträgt; Faktor $(1 + i)^{-p}$ bringt sie auf die Zeit $0$ zurück. Die zehn Raten von $1000$ Euro zum $4\%$ ab dem $2$-Jahr sind heute $1{,}04^{-2} \cdot 8110{,}90 \approx 7498{,}98$ Euro wert.

::grafico{assi=0 uguale=1 linee="-0.4,0 6.6,0" vettori="3,0,3,1.4,R;4,0,4,1.4,R;5,0,5,1.4,R;6,0,6,1.4,R" unicolore=1 punti="0,0,pieno;2,0,pieno" etichette="0,-0.45,0;1,-0.45,1;2,-0.45,p;3,-0.45,p + 1;6,-0.45,p + n;0,0.45,V;1,0.45,differimento" segmenti="0,0.2,2,0.2" xmin=-1 xmax=7 ymin=-1 ymax=2 titolo="Um $p$ Perioden aufgeschobene nachschüssige Rente mit erster Zahlung zum Zeitpunkt $p + 1$ und letzter zum Zeitpunkt $p + n$"}

:::

::::teorema{#rendita-perpetua titolo="Ewige Rente"}
Sowohl $i > 0$. Die aufgeschobene ewige Rente von $R$ und die vorschüssige Rente sind Barwert
$$
V = \frac{R}{i}
\qquad \text{und} \qquad
V = \frac{R\,(1 + i)}{i} .
$$
Eine ewige Rente hat keinen Sinn, weil sie keine letzte Frist hat. Der Barwert wird verwendet, um einen Vermögenswert zu bewerten, der ein konstantes Einkommen ohne Enddatum, wie z. B. ein gemietetes Grundstück, erzeugt. Bei $5\%$ ist eine jährliche Miete von $500$ Euro am Jahresende $\dfrac{500}{0{,}05} = 10\,000$ Euro wert, und wenn sie im Voraus bezahlt wird, ist sie $10\,500$ Euro wert.

:::dimostrazione
Der Barwert der Dauerzahlungen mit dem Ende des Zeitraums ist der Grenzwert in Höhe von $n \to +\infty$ des Barwerts der Rente von $n$ Zahlungen. Da $0 < (1 + i)^{-1} < 1$, am Rand der geometrischen Folge hat man $(1 + i)^{-n} \to 0$, so
$$
R\,a_{\overline{n}|i} = R\,\frac{1 - (1 + i)^{-n}}{i} \to \frac{R}{i} .
$$
Dies ist das gleiche Ergebnis wie die geometrische Reihe im Thema Folgen, Progressionen und Reihen. Für die Dauer der fälligen Zahlung wird jede Zahlung einen Zeitraum früher und eine Vervielfachung bis $1 + i$.
:::
::::

:::esempio{titolo="Rate und Anzahl der Raten"}
Die Formel $V = R\,a_{\overline{n}|i}$ verbindet vier Mengen, und jede davon kann von den anderen drei gefunden werden. Ein Darlehen in Höhe von $20\,000$ EUR, das in $5$ auf $3\%$ verschobenen Jahrestranchen zurückzuzahlen ist, erfordert die Tranche
$$
R = \frac{20\,000}{a_{\overline{5}|0{,}03}} = \frac{20\,000 \cdot 0{,}03}{1 - 1{,}03^{-5}} \approx 4367{,}09 \text{ Euro} .
$$
Wenn stattdessen die Zahlung festgelegt ist, erhält man von $1 - (1 + i)^{-n} = \dfrac{V\,i}{R}$
$$
n = -\frac{\ln\left( 1 - \dfrac{V\,i}{R} \right)}{\ln(1 + i)} ,
$$
was Sinn macht *nur* wenn $R > V\,i$, d.h. wenn die Zahlung die Zinsen der ersten Periode übersteigt; sonst sinkt die Schuld nie. Im Allgemeinen ist $n$ keine Ganzzahl, und es wird auf die nächste Ganzzahl durch Anpassung der letzten Zahlung aufgerundet.
:::

## Kredittilgung

:::definizione{#ammortamento titolo="Tilgungsplan"}
Eine $S$ Schuld auf Zeit $0$ zum Satz $i$ **Abschreibung** mit $n$ Raten $R_1, \dots, R_n$ am Ende jedes Zeitraums bezahlt. Jede Rate teilt sich in zwei Teile,
$$
R_k = Q_k + I_k ,
$$
wenn der **Zinsanteil**$I_k = i\,S_{k-1}$ die Zinsen für den Zeitraum auf den unbezahlten Restbetrag zahlt und der**Hauptanteil** $Q_k$ die Schulden reduziert. Die **Restschuld** nach Zahlung der Tranche $k$ ist $S_k = S_{k-1} - Q_k$, mit $S_0 = S$. Vollständige Rückzahlung erforderlich
$$
S_n = 0,
\qquad \text{also} \qquad
Q_1 + Q_2 + \dots + Q_n = S .
$$
Der **amortisations-Schema** ist die Tabelle, die Periode für Periode die Raten, Hauptanteil, Zinsanteil und ausstehendes Gleichgewicht auflistet. Die beiden am häufigsten verwendeten Zeitpläne sind französische Amortisation und italienische Amortisation.
:::

::::teorema{#debito-residuo titolo="Restschuld"}
In einem Amortisationsplan erfüllt die ausstehende Balance $S_k = (1 + i)\,S_{k-1} - R_k$, und nach $k$ Raten entspricht es
$$
S_k = \sum_{h=k+1}^{n} R_h\,(1 + i)^{-(h - k)}
\qquad \text{(prospektive Methode)} ,
$$
Das heißt, der Wert, zum Zeitpunkt $k$, der Raten noch zu zahlen. Insbesondere $S = S_0$ ist der Barwert aller Raten, so dass das Darlehen und die Raten sind finanziell gleichwertig. Der ausstehende Restbetrag ist der Betrag, der zur vorzeitigen Rückzahlung des Darlehens unmittelbar nach der Ratenzahlung $k$ zu zahlen ist.

:::dimostrazione
Die Idee ist, eine Beziehung zwischen zwei aufeinander folgenden ausstehenden Salden abzuleiten und sie ab $S_n = 0$ rückwärts anzuwenden. Da $Q_k = R_k - I_k = R_k - i\,S_{k-1}$, hat es
$$
S_k = S_{k-1} - Q_k = S_{k-1} + i\,S_{k-1} - R_k = (1 + i)\,S_{k-1} - R_k .
$$
Daraus folgt, dass $S_{k-1} = \dfrac{S_k + R_k}{1 + i}$. Die Anwendung dieser Beziehung mit $k = n$ und $S_n = 0$ ergibt $S_{n-1} = R_n\,(1 + i)^{-1}$; die Anwendung gibt $S_{n-2} = R_{n-1}\,(1 + i)^{-1} + R_n\,(1 + i)^{-2}$ an und die Fortsetzung auf den Index $k$ gibt die Formel.
:::
::::

::::teorema{#ammortamento-francese titolo="Annuitätentilgung"}
Unter **Französische Amortisation** haben alle $n$ Zahlungen den gleichen Betrag. Dann gilt
$$
R = \frac{S}{a_{\overline{n}|i}},
\qquad
Q_1 = R - i\,S,
\qquad
Q_{k+1} = Q_k\,(1 + i),
\qquad
S_k = R\,a_{\overline{n-k}|i} .
$$
Die Hauptanteile bilden eine zunehmende geometrische Folge mit dem Quotienten $1 + i$, während die Zinsanteile abnehmen, weil die Schulden, auf die sie berechnet werden, sinken. Dies ist der Zeitplan für Hypotheken mit festen Zahlungen verwendet. Mit $S = 3000$ Euro, $n = 3$ und $i = 10\%$ beträgt die Ratensumme $R = \dfrac{3000}{a_{\overline{3}|0{,}1}} \approx 1206{,}34$ Euro, und der Zeitplan ist der folgende (Beträge in Euro, auf den Cent abgerundet).

| $k$ | $R_k$ | $Q_k$ | $I_k$ | $S_k$ |
| --- | --- | --- | --- | --- |
| $0$ | | | | $3000{,}00$ |
| $1$ | $1206{,}34$ | $906{,}34$ | $300{,}00$ | $2093{,}66$ |
| $2$ | $1206{,}34$ | $996{,}98$ | $209{,}37$ | $1096{,}68$ |
| $3$ | $1206{,}34$ | $1096{,}68$ | $109{,}67$ | $0{,}00$ |

:::dimostrazione
Durch den Satz auf der ausstehenden Balance, $S$ ist der Barwert der Raten, die eine nicht abgeleitete gewöhnliche Rente bilden, so dass $S = R\,a_{\overline{n}|i}$ und man erhält $R$. $S_k$ ist in gleicher Weise der Wert zum Zeitpunkt $k$ der $n - k$ verbleibenden Raten, d.h. $R\,a_{\overline{n-k}|i}$. Der erste Hauptanteil ist die Ratenzahlung abzüglich der Zinsen auf die ursprüngliche Schuld. Für zwei aufeinander folgende Raten hat man $R = Q_k + i\,S_{k-1} = Q_{k+1} + i\,S_k$; Subtrahierung gibt $Q_{k+1} - Q_k = i\,(S_{k-1} - S_k) = i\,Q_k$, also $Q_{k+1} = Q_k\,(1 + i)$.
:::
::::

:::teorema{#ammortamento-italiano titolo="Ratentilgung"}
Unter **Ratentilgung** hat der Hauptanteil jeder Zahlung den gleichen Betrag. Dann gilt
$$
Q = \frac{S}{n},
\qquad
S_k = S \left( 1 - \frac{k}{n} \right),
\qquad
I_k = i\,S\,\frac{n - k + 1}{n},
\qquad
R_k = \frac{S}{n} + I_k .
$$
Die Formeln folgen den Definitionen, denn nach $k$ Raten ist die Verschuldung um $k$ gleiche Anteile gesunken. Die Raten bilden eine abnehmende arithmetische Folge mit gemeinsamer Differenz $-\dfrac{i\,S}{n}$, so dass die ersten Raten höher sind als die des französischen Zeitplans mit den gleichen Daten. Mit $S = 12\,000$ Euro, $n = 4$ und $i = 5\%$ beträgt der Hauptanteil $3000$ Euro, und der Zeitplan ist der folgende.

| $k$ | $R_k$ | $Q_k$ | $I_k$ | $S_k$ |
| --- | --- | --- | --- | --- |
| $0$ | | | | $12\,000$ |
| $1$ | $3600$ | $3000$ | $600$ | $9000$ |
| $2$ | $3450$ | $3000$ | $450$ | $6000$ |
| $3$ | $3300$ | $3000$ | $300$ | $3000$ |
| $4$ | $3150$ | $3000$ | $150$ | $0$ |

Die Gesamtzinssumme beträgt $1500$ Euro. In der französischen Zeitplanung sinkt die Verschuldung zu Beginn langsamer, da die ersten Hauptanteile klein sind und der ausstehende Saldo über dem italienischen Zeitplan bleibt, wie das Schaubild zeigt.

::grafico{f="1000*(1-1.1^(-(10-x)))/(1-1.1^(-10))+0*sqrt(x*(10-x));1000*(1-x/10)+0*sqrt(x*(10-x))" punti="5,616.93,pieno;5,500,pieno" xmin=-2 xmax=12 ymin=-125 ymax=1125 nomi="k,S" legenda="\text{französisch};\text{italienisch}" titolo="Restschuld eines Darlehens von $1000$ Euro mit $10$ Raten bei $10\%$ Zins. Nach $5$ Raten verbleiben $616{,}93$ Euro bei französischer und $500$ Euro bei italienischer Tilgung"}

:::

## Kapitalwert und interner Zinsfuß

:::definizione{#van titolo="Kapitalwert"}
Eine Investition wird durch die Cashflows $a_0, a_1, \dots, a_n$ zu Zeiten $0, 1, \dots, n$ beschrieben, mit Abflüssen negativ und Zuflüssen positiv. Der **Nettogegenwartswert** zum Bewertungssatz $i$ ist
$$
\operatorname{VAN}(i) = \sum_{k=0}^{n} a_k\,(1 + i)^{-k} = a_0 + \frac{a_1}{1 + i} + \dots + \frac{a_n}{(1 + i)^{n}} .
$$
Der Zinssatz $i$ ist die Rendite auf die verfügbaren Alternativen, z. B. die Rate, mit der man in eine risikofreie Sicherheit investieren kann. Nach dem **-Kriterien des VAN** ist die Investition dann sinnvoll, wenn $\operatorname{VAN}(i) > 0$, weil die bis heute gemeldeten Einnahmen die Ausgaben übersteigen; zwischen zwei Investitionen wird die mit dem größten VAN bevorzugt. Eine Investition, die $1000$ Euro kostet und $400$ Euro am Ende der folgenden drei Jahre zurückgibt, hat $5\%$ Euro,
$$
\operatorname{VAN}(0{,}05) = -1000 + 400\,a_{\overline{3}|0{,}05} \approx 89{,}30 \text{ Euro} ,
$$
so lohnt es sich im Vergleich zu Investitionen bei $5\%$.
:::

:::definizione{#tir titolo="Interner Zinsfuß"}
Der **interne Renditesatz** (IRR) einer Investition ist der Zinssatz $i^* > -1$, der den Nettogegenwartswert Null macht:
$$
\operatorname{VAN}(i^*) = 0 .
$$
Die Kapitalzuflüsse und die Abflüsse sind mit $i^*$ finanziell gleichzusetzen, so dass $i^*$ die Rendite der Investition selbst darstellt. Nach dem Kriterium **IRR** lohnt sich die Investition, wenn ihr IRR die auf Alternativen verfügbare Rendite übersteigt. Mit nur zwei Perioden ist die Gleichung quadratisch in der unbekannten $v = (1 + i^*)^{-1}$; zum Beispiel $-100 + 60\,v + 60\,v^{2} = 0$ gibt $v = \dfrac{-3 + \sqrt{69}}{6} \approx 0{,}8844$, also $i^* \approx 13{,}07\%$. Im Allgemeinen kann die Gleichung nicht mit einer Formel gelöst werden, und der IRR wird angenähert.
:::

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Lassen $f$ auf dem geschlossenen Intervall $[a, b]$ mit $f(a)$ und $f(b)$ gegenüberliegendem Vorzeichen stetig sein. Dann gibt es mindestens einen Punkt $c \in (a, b)$, so dass $f(c) = 0$.
:::

::::teorema{#esistenza-tir titolo="Existenz und Eindeutigkeit des internen Zinsfußes"}
Betrachten Sie eine Investition mit $a_0 < 0$, mit $a_k \geq 0$ für $k = 1, \dots, n$ und nicht alle Null, und mit
$$
a_0 + a_1 + \dots + a_n > 0 .
$$
Dann ist die Funktion $\operatorname{VAN}(i)$ stetig und ist streng monoton fallend für $i \geq 0$ und hat eine und nur eine Null $i^* > 0$. Außerdem $\operatorname{VAN}(i) > 0$ mal $0 \leq i < i^*$ und $\operatorname{VAN}(i) < 0$ mal $i > i^*$.

Für eine solche Investition mit einem anfänglichen Ausgang, gefolgt von Einnahmen, die insgesamt über dem Wert liegen, geben die beiden Kriterien somit die gleiche Antwort, da der VAN bei $i$ positiv ist * wenn und nur wenn* $i < i^*$. Darüber hinaus kann der IRR mit der **bisection Methode** angenähert werden, da der NPV stetig ist und sich das Vorzeichen ändert.

::grafico{f="-1000+400/(1+x/100)+400/(1+x/100)^2+400/(1+x/100)^3+0*sqrt(x)" punti="0,200,pieno;5,89.3,pieno;9.701,0,vuoto" segmenti="5,0,5,89.3" xmin=-4 xmax=36 ymin=-500 ymax=500 nomi="i,VAN" legenda="\operatorname{VAN}(i) = -1000 + 400\,a_{\overline{3}|i}" titolo="Der Kapitalwert der Investition $(-1000, 400, 400, 400)$ sinkt mit steigendem Zinssatz. Er beträgt $89{,}30$ Euro bei $5\%$ und verschwindet beim internen Zinsfuß $i^* \approx 9{,}70\%$ (Zinssatz in Prozent auf der horizontalen Achse)"}

:::dimostrazione
Die Idee ist, den Zwischenwertsatz für Nullen auf einem Intervall $[0, b]$ mit $b$ groß genug anzuwenden und Eindeutigkeit aus der Monotonie zu erhalten. Jedas Glied $a_k\,(1 + i)^{-k}$ ist für $i > -1$, so $\operatorname{VAN}$ ist stetig. Für $k \geq 1$ mit $a_k > 0$ sinkt das Glied $a_k\,(1 + i)^{-k}$ strikt, weil $(1 + i)^{k}$ zunimmt; die Terme mit $a_k = 0$ sind Null. Mindestens $a_k$ ist positiv, daher ist $\operatorname{VAN}$ streng monoton fallend.

Für $i = 0$ ist es $\operatorname{VAN}(0) = a_0 + a_1 + \dots + a_n > 0$ pro Voraussetzung. Für $i \to +\infty$ jeder Term mit $k \geq 1$ strebt gegen $0$, dann $\operatorname{VAN}(i) \to a_0 < 0$, und für die Definition der Grenzwert gibt es $b > 0$ mit $\operatorname{VAN}(b) < 0$. Das Nullentheorem gilt für Funktion $\operatorname{VAN}$ im Bereich $[0, b]$, und garantiert eine Null $i^* \in (0, b)$. Eine streng monoton fallende Funktion nimmt jeden Wert auf einmal, so dass die Null ist einzigartig, und das Vorzeichen von $\operatorname{VAN}$ ist positiv vor $i^*$ und negativ nach.
:::
::::

:::esempio{titolo="Interner Zinsfuß mit dem Bisektionsverfahren"}
Für die Investition $(-1000, 400, 400, 400)$ hat es $\operatorname{VAN}(0) = 200 > 0$ und $\operatorname{VAN}(0{,}2) \approx -157{,}41 < 0$, so dass das TIR $(0;\ 0{,}2)$ liegt. Bei jedem Schritt wird der VAN am Mittelpunkt berechnet und die Hälfte des Abstands gehalten, dem der VAN gegenübersteht.

| Intervall | Mittelpunkt | VAN im Mittelpunkt | Hälfte gehalten |
| --- | --- | --- | --- |
| $[0;\ 0{,}2]$ | $0{,}1$ | $-5{,}26$ | links |
| $[0;\ 0{,}1]$ | $0{,}05$ | $89{,}30$ | rechts |
| $[0{,}05;\ 0{,}1]$ | $0{,}075$ | $40{,}21$ | rechts |
| $[0{,}075;\ 0{,}1]$ | $0{,}0875$ | $17{,}05$ | rechts |
| $[0{,}0875;\ 0{,}1]$ | $0{,}09375$ | $5{,}79$ | rechts |

Nach fünf Schritten liegt der IRR in $[0{,}09375;\ 0{,}1]$, einem Abstand von $0{,}00625$ Breite; weiter findet man $i^* \approx 9{,}70\%$. Jeder Schritt halbiert die Breite des Intervalls, so dass der IRR bis innerhalb $0{,}01\%$ ab einem Intervall von $0{,}2$, $11$ Schritten, seit $\dfrac{0{,}2}{2^{11}} < 0{,}0001$ ausreichend ist.
:::

:::attenzione
Wenn die Cashflows mehr als einmal das Vorzeichen wechseln, ist der IRR möglicherweise nicht eindeutig. Die Transaktion $(-10\,000,\ 26\,000,\ -16\,800)$ hat
$$
\operatorname{VAN}(i) = -10\,000 + 26\,000\,v - 16\,800\,v^{2}, \qquad v = (1 + i)^{-1},
$$
die für $v = \dfrac{5}{6}$ und für $v = \dfrac{5}{7}$ verschwindet, das heißt für $i = 20\%$ und für $i = 40\%$. In diesem Fall ergibt das IRR-Kriterium keine eindeutige Rendite, so dass das NPV-Kriterium verwendet wird.

::grafico{f="-10000+26000/(1+x/100)-16800/(1+x/100)^2+0*sqrt((x-10)*(50-x))" punti="20,0,vuoto;40,0,vuoto" xmin=0 xmax=50 ymin=-400 ymax=100 nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="Der Kapitalwert des Geschäfts $(-10\,000,\ 26\,000,\ -16\,800)$ mit Zinssatz in Prozent auf der horizontalen Achse verschwindet bei $i = 20\%$ und $i = 40\%$"}

:::
