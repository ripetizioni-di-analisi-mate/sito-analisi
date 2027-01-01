---
titolo: "Lage- und Streuungsmaße"
sommario: "Mittelwert, Median, Quantile und Streuungsmaße zur Beschreibung und zum Vergleich von Datengruppen."
---

In Kapitel 1 haben wir die erhobenen Daten in Häufigkeitstabellen und Diagrammen zusammengefasst. Hier beschreiben wir sie mithilfe einiger weniger Zahlen, der sogenannten Kennzahlen. Fünf Personen warten in einer Arztpraxis zum Beispiel $5$, $10$, $15$, $20$ und $50$ Minuten. Ihre mittlere Wartezeit beträgt $\dfrac{5+10+15+20+50}{5}=20$ Minuten. Der Median, also die mittlere Wartezeit in der sortierten Liste, beträgt $15$ Minuten. Zwischen der kürzesten und der längsten Wartezeit liegen $50-5=45$ Minuten.

Der Mittelwert und der Median sind Ortsmaße, weil jeder in einer einzigen Zahl die typische Länge eines Wartens gibt. Der Unterschied von $45$ Minuten ist ein Maß der Verbreitung, weil es sagt, wie unterschiedlich die Wartezeiten voneinander sind. Der Mittelwert übersteigt den Median, weil die einzige Wartezeit von $50$ Minuten die Summe erhöht; das Kapitel zeigt, wie sich jede Messung ändert, wenn eine Beobachtung weit von den anderen entfernt ist und wie die Messungen aus den Häufigkeitstabellen in Kapitel 1 berechnet werden. Das Kapitel definiert auch die Varianz und die Standardabweichung, zwei Spread-Messungen, die aus den Entfernungen der Daten vom Mittelwert berechnet werden.

In Kapitel 5 und 6 werden die Mittelwerte und die Varianz zur Erwartungswertzahl und zur Varianz einer Zahl, die vom Zufall abhängt. In Kapitel 8 bis 12 werden die Mittelwerte der Gesamtpopulation mit der durchschnittlichen Abweichung $\bar x$ und der Standardabweichung $s$ einer Stichprobe geschätzt und der Fehler dieser Schätzung berechnet. Die Eigenschaft des Mittelwertes, der in diesem Kapitel nachgewiesen wurde, dass er die Summe der Quadratabstände von den Daten minimiert, ist das Kriterium, das für die Konstruktion der Regressionsgerade von Kapitel 12 verwendet wird.

## Arithmetisches Mittel und gewichtete Mittelwerte

:::definizione{#media titolo="Arithmetisches Mittel"}
Vier Termine in einer Klinik dauern $20$, $25$, $35$ und $40$ Minuten, $120$ Minuten in allen. Wenn die Gesamtzeit gleichmäßig auf die vier Termine aufgeteilt würde, würde jeder $\dfrac{120}{4}=30$ Minuten dauern. Dieser Wert ist das arithmetische Mittel der vier Dauern.

In Symbolen sind $x_1,\ldots,x_n$ die $n\ge 1$ Beobachtungen einer quantitativen Variable (Kapitel 1). Das **arithmetische Mittel** $\bar x$, gelesen "x bar", ist die Summe der Beobachtungen, die durch ihre Zahl geteilt werden:
$$
\bar x=\frac{1}{n}\sum_{i=1}^n x_i.
$$
Das Symbol $\sum_{i=1}^n x_i$ bezeichnet die Summe $x_1+x_2+\cdots+x_n$.

Der Mittelwert hat die gleichen Einheiten wie die Daten. Die Multiplikation durch die Anzahl der Beobachtungen erholt sich wieder, denn $n\bar x=\sum_{i=1}^n x_i$, auch wenn die einzelnen Werte unbekannt sind. Wenn alles, was bekannt ist, über vier Termine ist, dass sie dauern $30\,\mathrm{min}$ im Durchschnitt, ihre Gesamtdauer beträgt $4\cdot30=120\,\mathrm{min}$. Dieser Schritt wird verwendet, um zwei Gruppen zu kombinieren und einen Mittelwert zu aktualisieren.
:::

:::definizione{#media-ponderata titolo="Gewichteter Mittelwert und Häufigkeiten"}
Ein Student nahm $24$ in einer Prüfung von $6$ Credits und $30$ in einer Prüfung von $12$ Credits. Die $12$-Prüfung zählt doppelt so viel, so dass jede Klasse mit ihren Gutschriften multipliziert wird und die Summe durch die Gesamtzahl der Gutschriften geteilt wird:
$$
\frac{6\cdot24+12\cdot30}{6+12}=\frac{144+360}{18}=28.
$$
Das einfache Mittel der beiden Klassen, $\dfrac{24+30}{2}=27$, behandelt die beiden Prüfungen, als ob sie die gleichen Credits trugen. Die Zahl $28$ ist ein gewichtetes Mittel der Noten, und die Gutschriften sind die Gewichte.

In Symbolen sollen $a_1,\ldots,a_k$ numerische Werte mit nicht negativen Gewichten $w_1,\ldots,w_k$ sein, deren Summe positiv ist. Der **gewichtete Mittelwert** ist
$$
\bar a_w=\frac{\sum_{j=1}^k w_j a_j}{\sum_{j=1}^k w_j}.
$$
Der Nenner ist die Summe der Gewichte, also multiplizieren jedes Gewicht mit der gleichen positiven Konstante lässt den Mittelwert unverändert.

Bei $w_j$ der absoluten Häufigkeit (Kapitel 1) des Wertes $a_j$ ist die Ware $w_ja_j$ die Summe der Beobachtungen in Höhe von $a_j$, und die Summe der Gewichte ist die Anzahl der Beobachtungen. Der aus der Häufigkeitstabelle berechnete Mittelwert entspricht somit dem Mittelwert der einzelnen Beobachtungen. Die Daten $2,2,2,5$ zum Beispiel haben die Tabelle "$2$ mit einer Häufigkeit von $3$, $5$ mit einer Häufigkeit von $1$" und $\dfrac{3\cdot2+1\cdot5}{4}=2{,}75$ ist auch Durchschnitt $\dfrac{2+2+2+5}{4}$.
:::

:::esempio{titolo="Gesamtsumme aus Gruppen rekonstruieren"}
Ein Labor hat eine mittlere Konzentration von $12\,\mathrm{mg/L}$ von zehn Stichproben und $16\,\mathrm{mg/L}$ an dreißig weiteren Reagenzgläsern. Die Gruppen sind disjoint und die Messungen sind in den gleichen Einheiten. Die Summe der Messungen beträgt $10\cdot12=120$ für die erste Gruppe und $30\cdot16=480$ für die zweite. Das Gesamtmittel ist daher
$$
\bar x=\frac{120+480}{40}\,\mathrm{mg/L}=15\,\mathrm{mg/L}.
$$
Dies ist der gewichtete Mittelwert der Mittelwerte $12$ und $16$ mit Gewichten in der Höhe der Gruppengrößen $10$ und $30$. Das Ergebnis liegt näher an $16$, da die zweite Gruppe dreimal so viele Reagenzgläser hat wie die erste. Das einfache Mittel der beiden Gruppenmittel würde $14\,\mathrm{mg/L}$ geben, weil es den beiden Gruppen das gleiche Gewicht geben würde.

::grafico{xmin=10.5 xmax=17.5 ymin=-0.7 ymax=35 nomi="x,n" poligoni="11.7,0 12.3,0 12.3,10 11.7,10;15.7,0 16.3,0 16.3,30 15.7,30" segmenti="15,0,15,30" etichette="11.85,12.1,10;15.85,32.2,30" titolo="Die Balken zeigen Mittelwert und Umfang beider Gruppen. Die Vertikale bei 15 markiert den gewichteten Mittelwert."}
:::

:::osservazione
Wenn Beobachtungen in Klassen gruppiert werden (Kapitel 1), ist die Anzahl der Beobachtungen in jeder Klasse bekannt, aber die einzelnen Werte sind es nicht. Die Beobachtung wird dann durch den Mittelwert ihrer Klasse ersetzt und der gewogene Mittelwert der Mittelwerte mit den gleichen Gewichten wie die Häufigkeiten berechnet; das Ergebnis wird als **Ungefähres Mittel** bezeichnet. Bei sechs Beobachtungen in $[0,10)$ und vier in $[10,30)$ sind die Mittelpunkte $5$ und $20$ und der ungefähre Mittelwert $\dfrac{6\cdot5+4\cdot20}{10}=11$.

Der tatsächliche Mittelwert hängt davon ab, wie die Werte innerhalb der Klassen liegen. Wenn die sechs Beobachtungen der ersten Klasse alle $0$ und die vier der zweiten $10$ entsprechen, ist der tatsächliche Mittelwert $\dfrac{4\cdot10}{10}=4$, weit von $11$ entfernt.

::grafico{xmin=-0.5 xmax=33 ymin=-0.07 ymax=0.78 nomi="x,densità" poligoni="0,0 10,0 10,0.6 0,0.6;10,0 30,0 30,0.2 10,0.2" linee="0,0.6 10,0.6 10,0;10,0.2 30,0.2 30,0" segmenti="11,0,11,0.7" punti="5,0,pieno;20,0,pieno" etichette="3.2,0.66,6 dati;17.2,0.26,4 dati;11.6,0.73,media 11" titolo="Histogramm beider Klassen. Die Höhen sind die Dichten $\dfrac{6}{10}$ und $\dfrac{4}{20}$, die Flächen die Häufigkeiten $6$ und $4$. Die Punkte auf der Achse markieren die Klassenmitten $5$ und $20$, die Vertikale den geschätzten Mittelwert $11$."}
:::

:::osservazione
Die Klassenendpunkte geben zwei Grenzen im tatsächlichen Mittelwert an. Eine Tabelle zeigt drei Zeiten in $[10,20)$ und zwei in $[20,25)$ Minuten. Jedes Mal in der ersten Klasse ist mindestens $10$ und weniger als $20$ und jedes Mal in der zweiten mindestens $20$ und weniger als $25$. Die Summe der fünf Mal beträgt also mindestens $3\cdot10+2\cdot20=70$ Minuten und streng unter $3\cdot20+2\cdot25=110$ Minuten. Die durchschnittliche Abweichung beträgt $5$, der Mittelwert mindestens $14\,\mathrm{min}$ und weniger als $22\,\mathrm{min}$. Der ungefähre Mittelwert der Punkte ist $\dfrac{3\cdot15+2\cdot22{,}5}{5}=18\,\mathrm{min}$, der Mittelpunkt dieses Bereichs.
:::

:::osservazione
Fünfmal haben $30\,\mathrm{min}$, also ist ihr Gesamtwert $150\,\mathrm{min}$. Es fügt eine sechste Zeit von $42\,\mathrm{min}$; die Gesamtzahl wird $192\,\mathrm{min}$ und der neue Durchschnitt ist $\dfrac{192}{6}=32\,\mathrm{min}$.

In Symbolen, wenn ein Wert $u$ zu $n$ Beobachtungen mit Mittelwert $\bar x$ hinzugefügt wird, ist der neue Mittelwert $\dfrac{n\bar x+u}{n+1}$. Subtrahieren des vorherigen Mittelwerts
$$
\bar x_{\rm nuova}-\bar x=\frac{n\bar x+u-(n+1)\bar x}{n+1}=\frac{u-\bar x}{n+1}.
$$
Der Mittelwert bewegt sich also auf den neuen Wert zu, und die Verschiebung ist kleiner, je größer die ursprüngliche Gruppe ist; im Beispiel ist es $\dfrac{42-30}{6}=2\,\mathrm{min}$. Wenn die Zeit von $42\,\mathrm{min}$ stattdessen ersetzt eine aufgezeichnete Zeit von $36\,\mathrm{min}$, bleibt die Zahl fünf und die Gesamtzahl steigt um $6\,\mathrm{min}$, so dass der Durchschnitt steigt um $\dfrac{42-36}{5}\,\mathrm{min}=1{,}2\,\mathrm{min}$. Wenn ein Wert hinzugefügt wird, ist der Nenner $n+1$; wenn ein Wert ersetzt wird, bleibt er $n$.
:::

## Median, Modus und Quantile

:::definizione{#quantili titolo="Median und empirische Quantile"}
Sieben Studenten nehmen $12$, $30$, $8$, $25$, $15$, $40$ und $18$ Minuten, um zur Universität zu gelangen. In steigender Reihenfolge sind die Zeiten $8,12,15,18,25,30,40$. Die Zeit in der Mitte der Liste, $18$, hat drei Mal vor und drei nach, und ist der Median der sieben Mal.

In Symbolen die $n\ge1$ Beobachtungen von klein bis groß anordnen und mit $x_{(k)}$ den Wert in Position $k$ der bestellten Liste bezeichnen. Die Position $k$ wird als Rang der Beobachtung bezeichnet. Wiederholte Werte nehmen separate Positionen ein; in der Liste $2,2,4$ hat der Wert $2$ beispielsweise die Ränge $1$ und $2$. Die **median** $\operatorname{Med}(x)$ ist die mittlere Beobachtung, wenn $n$ seltsam und der Mittelwert der beiden mittleren Beobachtungen, wenn $n$ gleich ist. Schreiben $n=2m+1$ im ersten Fall und $n=2m$ im zweiten,
$$
\begin{aligned}
\operatorname{Med}(x)&=x_{(m+1)} &&\text{falls }n=2m+1,\\[6pt]
\operatorname{Med}(x)&=\frac{x_{(m)}+x_{(m+1)}}{2} &&\text{falls }n=2m.
\end{aligned}
$$
Für die sieben mal $m=3$ und $\operatorname{Med}(x)=x_{(4)}=18$. In beiden Fällen ist mindestens die Hälfte der Beobachtungen kleiner oder gleich dem Median und mindestens die Hälfte größer oder gleich dem Median.

In der gleichen Weise kann man nach einem Wert suchen, der ein Viertel der Beobachtungen an oder unter ihm hat. Ein Viertel der sieben Zeiten entspricht $7\cdot0{,}25=1{,}75$ Daten. Bis zum Rang $1$ gibt es nur eine Zahl, weniger als $1{,}75$; bis zum Rang $2$ gibt es zwei, die mindestens $1{,}75$ sind. Der erforderliche Wert ist daher die Beobachtung von Rang $2$, nämlich $12$.

Das **empirische Quantil** der Ordnung $p$, mit $0<p<1$ ist die Beobachtung $q_p$ im ersten Rang $k$, bei der der Anteil $\dfrac kn$ der Beobachtungen bis zu dieser Position mindestens $p$ erreicht. Die Bedingung $\dfrac kn\ge p$ entspricht $k\ge np$, so dass der gesuchte Rang der kleinste ganze Rang größer oder gleich $np$ ist, was mit $\lceil np\rceil$ angegeben wird; z. B. $\lceil1{,}75\rceil=2$ und $\lceil2\rceil=2$. In einer Formel,
$$
q_p=x_{(\lceil np\rceil)}.
$$
Diese Regel wird als Regel des **aufgerundeter Rang** und ist die im gesamten Kurs verwendete; $p=0{,}5$ stattdessen wird der oben definierte Median verwendet. Die Ebenen $0{,}25$ und $0{,}75$ geben das erste und das dritte Quartil, angegeben mit $Q_1$ und $Q_3$, die zusammen mit dem Median die geordnete Liste in vier Teile mit etwa teilen $\dfrac n4$ Daten jeder Art. Das Quantil $q_p$ wird auch Perzentil der Ordnung $100p$ genannt.

Die Quartile werden verwendet, um die Verbreitung der mittleren Hälfte der Daten zu messen und die Box-Plot zu zeichnen, später in diesem Kapitel. Quantile einer zufälligen variablen Rendite in Kapitel 6 und in den Konfidenzintervallen in Kapitel 10.
:::

:::esempio{titolo="Rang und kumulierte Häufigkeiten"}
Die bestellten Daten sind $2,2,4,5,7,7,8,10$, also $n=8$. Das erste Quartil ist in der Rang $\lceil 8\cdot0{,}25\rceil=2$, also $Q_1=x_{(2)}=2$. Das dritte Quartil ist in der Rang $\lceil8\cdot0{,}75\rceil=6$, also $Q_3=x_{(6)}=7$. Der Median verwendet Rang $4$ und $5$, besetzt von $5$ und $7$, also $\operatorname{Med}(x)=\dfrac{5+7}{2}=6$.

In einer Häufigkeitstabelle ist die kumulative absolute Häufigkeit eines Wertes (Kapitel 1) der Rang der letzten Kopie dieses Wertes. Rang $6$ wird daher durch die Suche nach dem ersten Wert gefunden, dessen kumulative Zahl mindestens $6$ erreicht. Bei dem Wert $5$ beträgt die kumulative Zahl $2+1+1=4$, bei dem Wert $7$ $4+2=6$. Das gibt $Q_3=7$, ohne die ganze Liste zu schreiben.

Im Graphen zeigt die horizontale Achse den Rang $k$ und die vertikale Achse den Wert $x_{(k)}$ mit diesem Rang.

::grafico{xmin=-0.3 xmax=9 ymin=-0.6 ymax=11.6 nomi="k,xₖ" punti="1,2;2,2;3,4;4,5;5,7;6,7;7,8;8,10" segmenti="2,0,2,2;6,0,6,7" titolo="Die Punkte zeigen die Werte nach Rang geordnet. Die Vertikalen bei den Rängen 2 und 6 erreichen das erste bzw. dritte Quartil."}
:::

:::attenzione
Softwarepakete verwenden verschiedene Regeln für Quantilien, und die Ergebnisse unterscheiden sich, wenn $np$ keine ganze Zahl ist. In den Daten $2,6,10,18,30$ gibt die Regel des oberen Ranges $Q_1=6$, weil $\lceil5\cdot0{,}25\rceil=\lceil1{,}25\rceil=2$. Eine andere Regel verwendet Rang $(n+1)p$ und nimmt, wenn es keine ganze Zahl ist, den Zwischenwert zwischen den beiden benachbarten Beobachtungen, eine Prozedur, die lineare Interpolation genannt wird. Hier ist $(5+1)\cdot0{,}25=1{,}5$ zwischen dem ersten und zweiten Rang, also ist das Quartil $\dfrac{2+6}{2}=4$. Zwei Quartile, die mit unterschiedlichen Regeln berechnet werden, sind daher nicht vergleichbar.
:::

:::definizione{#moda titolo="Modus"}
In einer Umfrage über Lieblingsfarben treten Rot, Blau und Grün $5$, $5$ bzw. $2$ Mal auf. Eine **moda** ist ein maximales Häufigkeitmodus, also sind in dieser Umfrage zwei, rot und blau. Der Modus ist das einzige in diesem Kapitel enthaltene Maß für die Position, das auch für eine ungeordnete kategoriale Variable (Kapitel 1) gefunden werden kann, da es nur die Antworten zu zählen erfordert.

Bei Daten, die in Klassen ungleicher Breite gruppiert sind, werden die Häufigkeitsdichten des Histogramms (Kapitel 1) verglichen. Mit $8$ Wartezeiten in $[0,2)$ Minuten und $12$ in $[2,8)$ Minuten beträgt die Klasse mit mehr Wartezeiten $[2,8)$, aber die Dichte der ersten Klasse beträgt $\dfrac82=4$ Wartezeiten pro Minute und die der zweiten $\dfrac{12}{6}=2$ Wartezeiten pro Minute. Die **modale Klasse** ist die Klasse mit der höchsten Häufigkeitsdichte, das heißt die mit dem höchsten Rechteck im Histogramm; hier ist sie $[0,2)$.
:::

:::osservazione
In der Serie $1,2,4,4,4,4,6,9$ nimmt das dritte Quartil den Rang $\lceil8\cdot0{,}75\rceil=6$ ein und beträgt $4$. Sechs Beobachtungen sind kleiner oder gleich $4$, das ist $75\,\%$ der acht, während nur zwei sind streng weniger als $4$, das ist $25\,\%$. Die beiden Proportionen sind sehr unterschiedlich, weil der Wert $4$ viermal wiederholt wird.

Für jedes mit der Oberrang-Regel erhaltene Quantil, mit $k=\lceil np\rceil$, halten zwei Ungleichungen.

- Der Anteil der Beobachtungen kleiner oder gleich $q_p$ ist mindestens $p$, weil die Beobachtungen der Ränge $1$ bis $k$ kleiner oder gleich $x_{(k)}$ und $\dfrac kn\ge p$ sind.
- Der Anteil der Beobachtungen ist streng weniger als $q_p$ kleiner als $p$, weil diese Beobachtungen Rang vor $k$ haben, also gibt es höchstens $k-1$ von ihnen, und $k-1<np$ seit $k$ ist die kleinste ganze Zahl größer oder gleich $np$.

Mit der empirischen Verteilungsfunktion von Kapitel 1 lesen die beiden Ungleichungen $F_n(q_p)\ge p$ und $F_n(q_p^-)<p$, also ist das Quantil der Punkt, an dem das Diagramm von $F_n$ die Stufe $p$ erreicht oder überspringt. Die Aussage "das dritte Viertel hat $75\,\%$ der Beobachtungen darunter" ist daher zu lesen als "mindestens $75\,\%$ der Beobachtungen sind kleiner oder gleich $Q_3$".

::grafico{xmin=-1 xmax=10.5 ymin=-0.08 ymax=1.16 nomi="x,Fₙ(x)" linee="-0.6,0 1,0;1,0.125 2,0.125;2,0.25 4,0.25;4,0.75 6,0.75;6,0.875 9,0.875;9,1 10,1" punti="1,0,vuoto;1,0.125,pieno;2,0.125,vuoto;2,0.25,pieno;4,0.25,vuoto;4,0.75,pieno;6,0.75,vuoto;6,0.875,pieno;9,0.875,vuoto;9,1,pieno" segmenti="-0.6,0.75,4,0.75;4,0,4,0.25" etichette="-0.95,0.79,0,75;-0.95,0.29,0,25" titolo="Empirische Verteilungsfunktion von $1,2,4,4,4,4,6,9$. Der Sprung in $4$ von $\dfrac{2}{8}$ auf $\dfrac{6}{8}$ erreicht das Niveau $\dfrac{3}{4}$. Daher gilt $Q_3=4$."}
:::

::::teorema{#centro-assoluto titolo="Minimum der Summe absoluter Abstände"}
Drei Häuser stehen an einer geraden Straße, bei Kilometer $1$, $2$, und $9$. Mit einem Treffpunkt bei Kilometer $2$, dem Median der drei Daten, beträgt die Gesamtdistanz von den drei Häusern $1+0+7=8$ Kilometer. Bei Kilometer $4$ beträgt die mittlere Entfernung $3+2+5=10$ Kilometer.

$x_1,\ldots,x_n$ sind echte Beobachtungen, mit $n\ge1$. Die Summe der Entfernungen der Beobachtungen von einer Zahl $c$, nämlich $S(c)=\sum_i |x_i-c|$, wird minimiert, wenn $c$ der Median ist. Wenn $n$ gleich ist, minimiert jeder Wert zwischen den beiden mittleren Beobachtungen die Summe, also unter ihrem Mittelwert, da der Median eine Konvention ist. Der Satz besagt, in welchem Sinne der Median ein Zentrum der Daten ist.

::grafico{f="abs(x-1)+abs(x-2)+abs(x-9)" xmin=-0.8 xmax=11 ymin=-1 ymax=23 nomi="c,S(c)" legenda=0 punti="2,8,pieno;4,10,pieno" segmenti="2,0,2,8;4,0,4,10" etichette="2.2,6.2,(2, 8);4.2,11.6,(4, 10)" titolo="Graph von $S(c)=|1-c|+|2-c|+|9-c|$. Die stückweise lineare Funktion nimmt ihr Minimum $8$ beim Median $c=2$ an. Am Mittelwert $c=4$ beträgt sie $10$."}

:::dimostrazione
Bestellen Sie die Beobachtungen und Paar der kleinste mit dem größten, der zweite kleinste mit dem zweitgrößten, und so weiter. Für ein Paar $a\le b$ ergibt sich $|a-c|+|b-c|$

- $(c-a)+(b-c)=b-a$ wenn $c\in[a,b]$;
- $(a-c)+(b-c)=b-a+2(a-c)$, wenn größer als $b-a$, wenn $c<a$;
- $(c-a)+(c-b)=b-a+2(c-b)$, was größer als $b-a$, wenn $c>b$ ist.

Der Beitrag jedes Paares wird daher genau dann minimiert, wenn $c$ im Intervall $[a,b]$ des Paares liegt. Die Intervalle der Paare sind verschachtelt, d.h. jedes enthält das nächste, weil das Wechseln von einem Paar zum nächsten die linke Beobachtung erhöht und die rechte Beobachtung abnimmt. Daher gehört jeder $c$ im Intervall des innersten Paares zu allen Intervallen und minimiert alle Beiträge gleichzeitig. Wenn $n$ gleich ist, ist dies der Abstand zwischen den beiden mittleren Beobachtungen. Wenn $n$ seltsam ist, bleibt die mittlere Beobachtung ohne Partner, und ihr Beitrag $|x_{(m+1)}-c|$ wird minimiert, mit Wert $0$, bei $c=x_{(m+1)}$. Für die Daten $1,2,9$ trägt das Paar $(1,9)$ mindestens $8$ bei und die Beobachtung $2$ mindestens $0$, so dass das Minimum von $S$ $8$ bei $c=2$ liegt.
:::
::::

## Deskriptive und korrigierte Varianz

:::definizione{#varianza titolo="Varianz und Standardabweichung"}
Die Zeiten $4,4,4$ und die Zeiten $1,4,7$, in Minuten, haben den gleichen Mittelwert, $4$ Minuten, aber nur in der zweiten Gruppe unterscheiden sie sich voneinander. Um diese Differenz zu messen, berechnen Sie für jede Beobachtung ihre Abweichung vom Mittelwert, $x_i-\bar x$, was positiv ist, wenn die Beobachtung über dem Mittelwert und negativ liegt, wenn sie unten liegt. Für $1,4,7$ sind die Abweichungen $-3$, $0$ und $3$.

Die unterzeichneten Abweichungen sind immer gleich Null, weil $\sum_i(x_i-\bar x)=\sum_i x_i-n\bar x$ und $\sum_i x_i=n\bar x$ durch die Definition des Mittelwertes. Ihre Quadrate, die positiv oder Null sind, werden stattdessen summiert. Für $1,4,7$ beträgt die Summe $9+0+9=18\,\mathrm{min^2}$; für $4,4,4$ $0$. Diese Summe wird durch $D$ bezeichnet, die wir definieren
$$
D=\sum_{i=1}^{n}(x_i-\bar x)^2,\qquad
v=\frac{D}{n},\qquad
s^2=\frac{D}{n-1}\quad(n>1).
$$

- Die **deskriptive Varianz** $v$ ist das Mittel der Quadratabweichungen; für $1,4,7$ entspricht sie $\dfrac{18}{3}=6\,\mathrm{min^2}$. Es wird verwendet, wenn nur die gesammelten Daten von Interesse sind.
- Die **korrigierte Samplevarianz** $s^2$, die "s quadratiert" lautet, teilt dieselbe Summe durch $n-1$; für $1,4,7$ entspricht sie $\dfrac{18}{2}=9\,\mathrm{min^2}$. Es wird verwendet, wenn es sich um eine Stichprobe handelt (Kapitel 1) und die Verbreitung der gesamten Grundgesamtheit, aus der sie stammen, von Interesse ist.

Der Divisor $n-1$ entsteht, weil der Populations-Mittelwert unbekannt ist, so dass die Abweichungen vom Stichproben-Mittel $\bar x$ berechnet werden. Durch den Satz, der die Summe der quadrierten Abweichungen minimiert, ist die Summe der quadrierten Abstände der Daten von einer Zahl, wenn diese Zahl $\bar x$ ist, später in diesem Kapitel am kleinsten. $D$ ist also kleiner oder gleich der gleichen Summe, die aus dem Populationsmittel errechnet wird. Wenn zum Beispiel die Grundgesamtheit, aus der die Zeiten $1,4,7$ kommen, $5$ Minuten hätte, wäre diese Summe $16+1+4=21\,\mathrm{min^2}$, während $D=18\,\mathrm{min^2}$. Die Aufteilung durch $n-1$ statt $n$ ergibt einen größeren Wert, der diese Differenz ausgleicht; Kapitel 9 beweist, dass die Kompensation im Durchschnitt über alle möglichen Stichproben exakt ist.

Wenn die Daten die aller $N$ Einheiten einer endlichen Population sind, ist die Populationsvarianz ihre beschreibende Varianz, mit Divisor $N$.

Die Varianz wird im Quadrat der Einheiten der Daten gemessen, zum Beispiel in Quadratminuten. Seine Quadratwurzel kehrt zu den Einheiten der Daten zurück und wird **Standardabweichung** genannt. Die Quadratwurzel von $v$ ist die beschreibende Standardabweichung, $s=\sqrt{s^2}$ die Standardabweichung der Stichprobe und die Quadratwurzel der Populationsvarianz die Populationsstandardabweichung. Für $1,4,7$ gilt $s=\sqrt9=3\,\mathrm{min}$. Die Standardabweichung ergibt sich in den Konfidenzintervallen und Tests der Kapitel 10 und 11.
:::

:::esempio{titolo="Zwei Divisoren für dieselben Abweichungen"}
Drei Bearbeitungszeiten sind $2,4,6$ Minuten. Ihr Mittelwert ist $4\,\mathrm{min}$, also sind die Abweichungen $-2,0,2$ Minuten und die Summe ihrer Quadrate $8\,\mathrm{min^2}$. Die beiden Abweichungen sind
$$
v=\frac{8}{3}\,\mathrm{min^2},
\qquad
s^2=\frac{8}{2}\,\mathrm{min^2}=4\,\mathrm{min^2}.
$$
Die Standardabweichungen sind $\sqrt v=\sqrt{\dfrac83}\approx1{,}63\,\mathrm{min}$ und $s=2\,\mathrm{min}$.
:::

:::osservazione
Die Daten $2,2,2,5$ haben im Durchschnitt $2{,}75$, wie man im gewogenen Durchschnitt gesehen hat. Der Abfall $-0{,}75$ erscheint dreimal und der Abfall $2{,}25$ Also einmal,
$$
D=3\cdot(-0{,}75)^2+1\cdot2{,}25^2=1{,}6875+5{,}0625=6{,}75,
$$
davon $v=\dfrac{6{,}75}{4}=1{,}6875$ und $s^2=\dfrac{6{,}75}{3}=2{,}25$.

In einer absoluten Häufigkeitstabelle tritt die quadratische Abweichung des Wertes $a_j$ $n_j$ mal auf, also $D=\sum_j n_j(a_j-\bar x)^2$. Bei den relativen Häufigkeiten $f_j=\dfrac{n_j}{n}$ ergibt sich $v=\sum_j f_j(a_j-\bar x)^2$ direkt. Der Divisor für $s^2$ ist $n-1$, wobei $n$ die Anzahl der Beobachtungen und nicht die Anzahl der Zeilen in der Tabelle ist; im Beispiel gibt es zwei Zeilen, vier Beobachtungen und Divisor $3$.
:::

## Rechenidentitäten und Skalenwechsel

::::teorema{#trasformazioni titolo="Abweichungen, Varianzformel und Transformationen"}
Für die Daten $1,4,7$ ist der Mittelwert der Quadrate $\dfrac{1+16+49}{3}=22$ und das Quadrat des Mittelwertes $16$; der Unterschied $6$ ist die beschreibende Varianz, die bei den Abweichungen gefunden wird. Die Multiplikation der Daten um $2$ und die Zugabe von $10$ ergibt $12,18,24$, mit mittlerem $18=10+2\cdot4$ und beschreibender Varianz $\dfrac{36+0+36}{3}=24=2^2\cdot6$.

Eine Transformation der Daten der Form $y=a+bx$ mit $a$ und $b$ reellen Zahlen, wird als nahe Transformation oder nahe Veränderung bezeichnet. Die Zahl $a$ verschiebt die Null der Skala und die Zahl $b$ verändert die Maßeinheit; die Umrechnung von Grad Celsius auf Grad Fahrenheit zum Beispiel beträgt $y=32+\dfrac95x$.

Für $n\ge1$ reale Beobachtungen mit mittlerem $\bar x$,
$$
\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad
v=\frac{1}{n}\sum_{i=1}^n x_i^2-\bar x^2.
$$
Wenn jede Beobachtung nach $y_i=a+bx_i$ mit realen Konstanten $a,b$ transformiert wird, dann
$$
\bar y=a+b\bar x,\qquad
v_y=b^2v_x,\qquad
s_y=|b|s_x\quad(n>1).
$$
Die Identität, die Quadrate einschließt, gibt $v$ vom Mittelwert und dem Mittelwert der Quadrate allein, ohne die Abweichungen eins nach dem anderen zu berechnen. Die Transformationsregeln geben die Maße der konvertierten Daten an, ohne die Daten umzuschreiben.

:::dimostrazione
Mit der Definition des Mittelwerts $\sum_i x_i=n\bar x$, also $\sum_i(x_i-\bar x)=n\bar x-n\bar x=0$. Für die Varianz, erweitern Sie das Quadrat $(x_i-\bar x)^2=x_i^2-2\bar xx_i+\bar x^2$, Summe über $i$, und ersetzen $\sum_i x_i=n\bar x$ wieder:
$$
\begin{aligned}
D
&=\sum_i x_i^2-2\bar x\sum_i x_i+n\bar x^2\\[6pt]
&=\sum_i x_i^2-2\bar x\cdot n\bar x+n\bar x^2\\[6pt]
&=\sum_i x_i^2-n\bar x^2.
\end{aligned}
$$
Die durch $n$ geteilte Formel ist $v$. Für die transformierten Beobachtungen $\bar y=\dfrac1n\sum_i(a+bx_i)=\dfrac{na+b\sum_i x_i}{n}=a+b\bar x$. Daraus folgt, dass $y_i-\bar y=b(x_i-\bar x)$, also jede quadrierte Abweichung mit $b^2$ multipliziert wird und der gleiche Faktor $D$, $v$ und $s^2$ multipliziert. Da $\sqrt{b^2}=|b|$ wird die Standardabweichung mit $|b|$ multipliziert.
:::
::::

:::esempio{titolo="Nullpunktverschiebung und Einheitenwechsel"}
Drei Temperaturen haben einen Mittelwert von $20\,^\circ\mathrm{C}$ und eine Standardabweichung der Stichprobe von $5\,^\circ\mathrm{C}$. Die Umstellung auf Fahrenheit ist $y=32+\dfrac{9}{5}x$. Der neue Mittelwert ist $32+\dfrac95\cdot20=68\,^\circ\mathrm{F}$, und die neue Standardabweichung ist $\dfrac95\cdot5=9\,^\circ\mathrm{F}$. Die additive Konstante $32$ tritt in die Berechnung des Mittelwertes ein. Nur der Faktor $\dfrac{9}{5}$ beeinflusst die Standardabweichung, da jede Abweichung eine Differenz zwischen zwei Temperaturen ist und in einem Unterschied die Verschiebung des Nullpunkts absagt.
:::

:::osservazione
Wenn $b>0$, die Transformation $y=a+bx$ die Ordnung der Beobachtungen erhält, so hält jede Beobachtung ihren Rang. Die Median- und Quantilen folgen daher derselben Transformation $a+bx$, und der Unterschied $Q_3-Q_1$ zwischen dem dritten und ersten Quartil, der sogenannten Interquartil-Bereich, wird mit $b$ multipliziert. Wenn $b<0$, die Ordnung umgekehrt wird, und die Beobachtung von Rang $n+1-k$ unter den $x$ wird die Beobachtung von Rang $k$ unter den $y$. Um ein Quantil zu finden, wird $y_{(k)}=a+bx_{(n+1-k)}$ benutzt. Der Median transformiert sich immer noch als $a+b\operatorname{Med}(x)$, weil die beiden mittleren Werte die Orte wechseln und ihr Mittelwert der gleichen Transformation folgt.
:::

:::attenzione
Mit der Ober-Rang-Regel ändert die Reflexion $y=-x$ den Interquartilbereich $Q_3-Q_1$, lässt aber den Bereich, den Unterschied zwischen den größten und kleinsten Beobachtungen, unverändert. In den Daten $0,1,2,10$ besetzen das erste und dritte Quartil die Reihen $\lceil4\cdot0{,}25\rceil=1$ und $\lceil4\cdot0{,}75\rceil=3$, also sind es $0$ und $2$, und das Interquartil-Intervall ist $2$. Nach der Reflexion sind die geordneten Beobachtungen $-10,-2,-1,0$, und die gleichen Ränge geben die Quartile $-10$ und $-1$, mit interquartilen Bereich $9$. Die Reichweite beträgt $10$ vor und nach.

Der Unterschied entsteht, weil die Ränge $1$ und $3$ in einer Liste von vier Beobachtungen nicht symmetrisch sind, da der Rang symmetrisch zu $1$ $4$ ist. Vor der Reflexion hat die Beobachtung weit von den anderen, $10$, Rang $4$ und liegt außerhalb beider Quartile; nach der Reflexion wird sie $-10$, hat Rang $1$ und fällt mit dem ersten Quartile zusammen.
:::

:::osservazione
Die Gruppen $1,3$ und $7,9$ haben $2$ und $8$, und der Mittelwert aller vier Beobachtungen ist $5$. Die Summen der Quadratabweichungen innerhalb der Gruppen sind $D_1=1+1=2$ und $D_2=1+1=2$. Für die vier Beobachtungen ist die Summe der quadrierten Abweichungen von $5$ $16+4+4+16=40$, was ebenfalls $2+2+2\cdot(2-5)^2+2\cdot(8-5)^2$ entspricht.

In Symbolen, angenommen, zwei disjoint Gruppen haben die Größen $n_1,n_2$, bedeutet $\bar x_1,\bar x_2$, und innerhalb der Gruppe Summen von Quadratabweichungen $D_1,D_2$, und lassen $\bar x$ der Gesamtmittel sein. Die Summe der Quadratabweichungen um $\bar x$ ist
$$
D=D_1+D_2+n_1(\bar x_1-\bar x)^2+n_2(\bar x_2-\bar x)^2.
$$
Um es abzuleiten, schreiben Sie für eine Beobachtung in der ersten Gruppe $x_i-\bar x=(x_i-\bar x_1)+(\bar x_1-\bar x)$ und summieren die Quadrate über die Gruppe:
$$
\sum_{i\in\text{Gr. 1}}(x_i-\bar x)^2=D_1+2(\bar x_1-\bar x)\sum_{i\in\text{Gr. 1}}(x_i-\bar x_1)+n_1(\bar x_1-\bar x)^2=D_1+n_1(\bar x_1-\bar x)^2.
$$
Der mittlere Begriff ist Null, weil die Abweichungen von der eigenen Mittelwertsumme der Gruppe auf Null betragen. Die gleiche Berechnung gilt für die zweite Gruppe, und das Hinzufügen der beiden Ergebnisse gibt die Formel. Die Gesamtausbreitung kombiniert daher die Streuung innerhalb der Gruppen und den Abstand zwischen den Gruppenmitteln und dem Gesamtmittel.
:::

::::teorema{#centro-quadratico titolo="Minimum der Summe der quadratischen Abweichungen"}
Für die Daten $0,1,5$, deren Mittelwert $2$ beträgt, ist die Summe der Quadratabstände der Daten von $2$ $4+1+9=14$. Von $1$, dem Median, ist die gleiche Summe $1+0+16=17$.

$x_1,\ldots,x_n$ seien echte Beobachtungen mit $n\ge1$. Unter allen reellen Zahlen $c$ wird die Summe $\sum_i(x_i-c)^2$ bei $c=\bar x$ minimiert. Das Mittel ist also das Zentrum der Daten, wenn die Entfernungen an ihren Quadraten gemessen werden, während ohne Quadrate das Zentrum der Median ist. Das Theorem erklärt den Divisor $n-1$ der korrigierten Stichprobenvarianz, und dasselbe Kriterium konstruiert die Regressionsgerade von Kapitel 12.

::grafico{f="x^2+(x-1)^2+(x-5)^2" xmin=-0.8 xmax=5 ymin=-0.5 ymax=45 nomi="c,Q(c)" legenda=0 punti="2,14,pieno;1,17,pieno" segmenti="2,0,2,14;1,0,1,17" etichette="2.2,10,(2, 14);0.15,12.5,(1, 17)" titolo="Graph von $Q(c)=c^2+(c-1)^2+(c-5)^2$ für die Daten $0,1,5$. Der Scheitel der Parabel liegt beim Mittelwert $c=2$ mit dem Wert $D=14$. Beim Median $c=1$ beträgt der Wert $17$."}

:::dimostrazione
Schreiben Sie $x_i-c=(x_i-\bar x)+(\bar x-c)$ und erweitern Sie das Quadrat:
$$
\sum_i(x_i-c)^2=\sum_i(x_i-\bar x)^2+2(\bar x-c)\sum_i(x_i-\bar x)+n(\bar x-c)^2.
$$
Der mittlere Begriff ist Null, weil $2(\bar x-c)$ nicht von $i$ und $\sum_i(x_i-\bar x)=0$ abhängt. Man erhält
$$
\sum_i(x_i-c)^2=D+n(\bar x-c)^2.
$$
Der Begriff $D$ ist nicht negativ und verschwindet nur für $c=\bar x$, was somit der Minimierer ist. Die Formel sagt auch, wie viel die Summe wächst, wenn sich das Zentrum vom Mittelwert entfernt; für die Daten $0,1,5$ und die Mitte $1$ ergibt sie $14+3\cdot(2-1)^2=17$, den gleichen Wert, der durch Hinzufügen von $1+0+16$ gefunden wird.
:::
::::

## Absolute und relative Streuungsmaße

:::definizione{#dispersione titolo="Spannweite, Interquartilsabstand und Variationskoeffizient"}
Die Wartezeiten $5,10,15,20,50$ Minuten von der Einführungsspanne $50-5=45$ Minuten. Das erste und dritte Quartil besetzen die Reihen $\lceil5\cdot0{,}25\rceil=2$ und $\lceil5\cdot0{,}75\rceil=4$, also sind es $10$ und $20$ Minuten, und es sind $10$ Minuten. Wenn die längste Wartezeit $100$ Minuten betrug, würde die erste Distanz $95$ Minuten und die zweite $10$ Minuten bleiben.

Die **Range** ist der Unterschied zwischen der größten und der kleinsten Beobachtung. Das **Interquartilbereich**ist die Differenz $\operatorname{IQR}=Q_3-Q_1$; die Abkürzung kommt aus Englisch* Interquartilbereich*. Etwa die mittlere Hälfte der Daten liegt zwischen $Q_1$ und $Q_3$, so dass der interquartile Bereich die Ausbreitung des zentralen Teils misst. Beide Maßnahmen haben die gleichen Einheiten wie die Daten. Der Bereich hängt nur von den beiden extremen Beobachtungen ab, während der interquartile Bereich von zwei Beobachtungen des Zwischenrangs abhängt und sich nicht ändert, wenn nur der Wert des Maximums oder der minimalen Änderungen.

Eine Standardabweichung von $8\,\mathrm{mL}$ beträgt $4\,\%$ von durchschnittlich $200\,\mathrm{mL}$ und $0{,}4\,\%$ von durchschnittlich $2000\,\mathrm{mL}$. Der **Varianz-Koeffizient** ist die Standardabweichung, geteilt durch den Mittelwert,
$$
\operatorname{CV}=\frac{s}{\bar x},
$$
wobei $s$ die Standardabweichung der Stichprobe ist; für eine ganze Population wird die Standardabweichung der Population verwendet. Der Koeffizient ist dimensionslos, wird auch als Prozentsatz geschrieben und vergleicht die Verteilung von Gruppen mit verschiedenen Mitteln. Es wird für Messungen auf einer Ratioskala berechnet (Kapitel 1), deren Null das Fehlen der Menge und mit einem positiven Mittelwert anzeigt; bei einer konventionellen Null ändert sich der Koeffizient, wenn die Null verschoben wird, wie das nachfolgende Temperaturbeispiel zeigt.
:::

:::esempio{titolo="Vergleich von Prozessen auf unterschiedlichen Niveaus"}
Zwei Produktionslinien fertigen Container mit einer mittleren Kapazität von $200\,\mathrm{mL}$ bzw. $500\,\mathrm{mL}$. Ihre Standardabweichungen der Stichproben sind $8\,\mathrm{mL}$ und $15\,\mathrm{mL}$. Ihre Variationskoeffizienten sind
$$
\operatorname{CV}_1=\frac{8}{200}=0{,}04,\qquad
\operatorname{CV}_2=\frac{15}{500}=0{,}03,
$$
Das heißt, $4\,\%$ und $3\,\%$. Die zweite Linie hat die größere Standardabweichung in Milliliter, aber die erste hat die größere Verbreitung im Vergleich zu ihrem eigenen Mittelwert. Die Umwandlung der Kapazitäten in Liter teilt den Zähler und Nenner jedes Verhältnisses um $1000$, so dass die Koeffizienten unverändert bleiben.
:::

:::attenzione
Der Variationskoeffizient hängt von der Position der Null der Skala ab. Temperaturen mit Durchschnitt $20\,^\circ\mathrm{C}$ und Standardabweichung $5\,^\circ\mathrm{C}$ geben das Verhältnis $\dfrac{5}{20}=0{,}25$. In Kelvin haben die gleichen Messungen Durchschnitt $293{,}15\,\mathrm{K}$ und Standardabweichung $5\,\mathrm{K}$, da die Umstellung auf Kelvin $273{,}15$ zu jeder Angabe hinzufügt und die Abweichungen gleich bleibt. Das Verhältnis wird dann $\dfrac{5}{293{,}15}\approx0{,}017$, auch wenn die gemessenen Temperaturen die gleichen sind.

Selbst ein Durchschnitt von nahezu Null macht den Koeffizienten instabil. Mit $s=1$ und Mittelwert $0{,}1$ Der Koeffizient ist gleich $10$; wenn der Durchschnitt auf $0{,}2$Der Koeffizient sinkt auf $5$.
:::

## Boxplot und Beobachtungen außerhalb der Ausreißergrenzen

:::definizione{#boxplot titolo="Boxplot und Ausreißerregel"}
Die **box plot** oder das Kastendiagramm fasst eine Liste der Werte auf der Achse mit diesen Elementen zusammen.

- Eine Schachtel, die vom ersten bis zum dritten Quartil reicht, mit einer inneren Linie im Median.
- Zwei Schnurrhaare, das heißt zwei Segmente, die von den Seiten der Box beginnen und bei zwei beobachteten Werten enden.
- Ein individueller Punkt für jede Beobachtung weit entfernt von den anderen.

Die Länge der Schnurrhaare wird durch zwei Schwellen, sogenannte Zäune, bestimmt, die mit der vom Statistiker John Tukey vorgeschlagenen Regel berechnet werden:
$$
L=Q_1-1{,}5\operatorname{IQR},\qquad
U=Q_3+1{,}5\operatorname{IQR}.
$$
Die Zäune sind Rechenschwellen und werden nicht gezeichnet. Der untere Schnurrbart erstreckt sich bis zur kleinsten Beobachtung größer oder gleich $L$, und der obere Schnurrbart bis zur größten Beobachtung kleiner oder gleich $U$; eine Beobachtung gleich einem Zaun ist daher innen. Die Daten, die sich streng außerhalb des Bereichs $[L,U]$ befinden, werden als isolierte Punkte gezeichnet und werden als **anormale Werte** gemäß Tukey-Regel bezeichnet (Englisch *outlier*).

Mehrere Boxendiagramme auf der gleichen Skala ziehen mehrere Gruppen vergleichen.
:::

:::esempio{titolo="Von den Quartilen zu den Antennen"}
Für die Beobachtungen $2,3,4,5,6,7,8,18$ haben wir $n=8$. Die Quartils besetzen die Reihen $\lceil8\cdot0{,}25\rceil=2$ und $\lceil8\cdot0{,}75\rceil=6$, also $Q_1=3$ und $Q_3=7$, während der Median $\dfrac{5+6}{2}=5{,}5$ beträgt. Da $\operatorname{IQR}=4$ und $1{,}5\cdot4=6$ Barrieren bestehen, sind es $L=3-6=-3$ und $U=7+6=13$. Die Beobachtung $18$ übersteigt den oberen Zaun, so dass es ein Ausreißer ist. Die Schnurrhaare enden daher bei $2$ und $8$, den kleinsten und größten Beobachtungen innerhalb der Zäune. Die Abbildung zeigt die Box $3$ bis $7$, die Mediane $5{,}5$, die Schnurrbart bis $2$ und $8$ und die isolierte Stelle $18$.

::grafico{xmin=0 xmax=20 ymin=-0.6 ymax=1.7 nomi="x,y" poligoni="3,0.65 7,0.65 7,1.35 3,1.35" linee="3,0.65 7,0.65 7,1.35 3,1.35 3,0.65;2,1 3,1;7,1 8,1;2,0.86 2,1.14;8,0.86 8,1.14;5.5,0.65 5.5,1.35" punti="18,1,pieno" titolo="Beobachtete Werte auf der x-Achse."}
:::

:::osservazione
Die Länge der Box ist der Zwischenraum, und die Lage des Medians in der Box zeigt, wie die mittlere Hälfte der Daten vorhanden ist; im vorherigen Beispiel ist die Median-$5{,}5$ $2{,}5$ von $Q_1$ und $1{,}5$ von $Q_3$.

Der Box-Plot behält nur wenige Zahlen in der Liste, so dass verschiedene Listen das gleiche Diagramm geben. Die Listen $1,2,3,4,5$ und $1,2,3,3,3,4,5$ haben beide $Q_1=2$, Median $3$, $Q_3=4$ und Schnurrhaare, die $1$ und $5$ erreichen; die Handlung zeigt daher nicht, wie viele Beobachtungen es gibt.

Der Ausreißer $18$ im vorherigen Beispiel ist entweder ein Aufzeichnungsfehler oder ein echter, aber seltener Wert, und die Trennung der beiden Fälle zu erklären, erfordert, dass man zurück zu der Art und Weise geht, wie die Beobachtung gesammelt wurde.
:::

:::esempio{titolo="Vergleich zweier Boxplots"}
Zwei Abteilungen produzieren in den gleichen Einheiten gemessene Chargen. Die erste Abteilung hat $Q_1=12$, Median $14$ und $Q_3=18$. Die zweite hat $Q_1=16$, Median $18$ und $Q_3=20$. Der Median der zweiten Abteilung entspricht dem dritten Quartil des ersten. Mindestens die Hälfte der Chargen der zweiten Abteilung beträgt also mindestens $18$, während in der ersten Abteilung mindestens drei Viertel der Chargen höchstens $18$ betragen. Die Messungen der zweiten Abteilung werden daher in Richtung höherer Werte verschoben.

Der Interquartilbereich liegt im zweiten Bereich bei $20-16=4$ und im ersten bei $18-12=6$, so dass die mittlere Hälfte der Messungen in der zweiten Abteilung weniger verteilt ist. Der Vergleich der Bereiche erfordert auch die kleinste und größte Beobachtung jeder Abteilung, einschließlich Ausreißer.

::grafico{xmin=0 xmax=23 ymin=-0.3 ymax=3.3 nomi="x,y" poligoni="12,0.6 18,0.6 18,1.4 12,1.4;16,1.9 20,1.9 20,2.7 16,2.7" linee="12,0.6 18,0.6 18,1.4 12,1.4 12,0.6;14,0.6 14,1.4;16,1.9 20,1.9 20,2.7 16,2.7 16,1.9;18,1.9 18,2.7" segmenti="18,1.4,18,1.9" etichette="2,1,reparto 1;2,2.3,reparto 2" titolo="Boxen der beiden Abteilungen im selben Maßstab, ohne Antennen wegen unbekannter Extremwerte. Die gestrichelte Linie verbindet das dritte Quartil der ersten Abteilung mit dem Median der zweiten. Beide sind gleich $18$."}
:::

## Standardisierung und Verteilungsform

:::definizione{#standardizzazione titolo="Standardisierte Punktzahl"}
In einer Gruppe von Messungen mit mittlerem $70$ und Standardabweichung $6$ hat die Messung $58$ eine Abweichung von dem Mittelwert $58-70=-12$. Da $\dfrac{-12}{6}=-2$ liegt die Messung $58$ zwei Standardabweichungen unter dem Mittelwert, und die Zahl $-2$ ist ihre standardisierte Punktzahl.

In Symbolen ist für einen Datensatz mit $n>1$ Beobachtungen und Stichprobenstandardabweichung $s>0$ der **standardisierte Score** von $x_i$
$$
z_i=\frac{x_i-\bar x}{s}.
$$
Das Zeichen $z_i$ zeigt an, auf welcher Seite des Mittelwertes die Beobachtung liegt, und der absolute Wert $|z_i|$ gibt an, wie viele Standardabweichungen sie vom Mittelwert trennen. Die Partitur ist dimensionslos. Es wird verwendet, um die Daten auf verschiedenen Skalen gemessen, wie im nächsten Beispiel, und in Kapitel 6, um Wahrscheinlichkeiten der Normalverteilung mit einer einzigen Tabelle zu berechnen.

Die inverse Formel $x_i=\bar x+s z_i$ wandelt eine standardisierte Punktzahl zurück in die Skala der Daten; mit der mittleren $70$ und Standardabweichung $6$ entspricht die Punktzahl $z=1$ dem Wert $76$. Wenn alle Beobachtungen gleich sind, $s=0$ und die Teilung ist undefiniert.
:::

:::esempio{titolo="Vergleich zweier Messungen"}
Eine Prüfung hat $64$ und Standardabweichung $8$. Die Punktzahl $76$ liegt bei $\dfrac{76-64}{8}=1{,}5$ Standardabweichungen über dem Durchschnitt. Bei einer zweiten Prüfung mit Durchschnitt $72$ und Standardabweichung $4$, hat Punkt $78$ den gleichen Standardwert, weil $\dfrac{78-72}{4}=1{,}5$.

Der Anteil der unteren Punkte ist jedoch auch abhängig von der Form der Partiturverteilung, d.h. davon, wie die Punkte um den Mittelwert angeordnet sind. So haben die Listen $-1,-1,2$ und $-2,1,1$ beide einen Mittelwert von $0$ und eine Standardabweichung von $\sqrt3$ Proben, so dass der Wert $0$ in beiden eine standardisierte Punktzahl von $0$ hat. In der ersten Liste hat der Wert $0$ zwei der drei Beobachtungen darunter, in der zweiten nur eine.
:::

:::osservazione
In den Daten $1,2,2,3,22$ liegen vier Beobachtungen zwischen $1$ und $3$, während die Beobachtung $22$ viel weiter rechts liegt. Die Anordnung der Daten entlang der Achse, d.h. wo sie clustern, ob es Lücken zwischen den Wertegruppen gibt und in welche Richtung sie sich ausdehnen, wird **Form der Verteilung** genannt. Eine Verteilung hat eine **-Code rechts**, wenn einige Daten von der Mitte zu den hohen Werten weit mehr als andere sich in Richtung der niedrigen Werte abwenden; es wird auch gesagt, dass sie asymmetrisch nach rechts ist. In diesen Daten bildet die Beobachtung $22$ einen rechten Verteilungsrand und erhöht den Mittelwert auf $6$, während der Median bei $2$ bleibt.

Die Standardisierung ist die affine Änderung $z=-\dfrac{\bar x}{s}+\dfrac1s\,x$, mit positivem Koeffizienten $b=\dfrac{1}{s}$. Durch das Theorem auf Transformationen erhält es somit die Reihenfolge der Daten und wandelt den Mittelwert auf $0$ und die Standardabweichung der Stichprobe auf $1$. Es verschiebt die Achse und multipliziert alle Abstände zwischen den Daten um die gleiche Zahl $\dfrac1s$, so dass die Form gleich bleibt; insbesondere bleibt der Verteilungsrand rechts und die Lücken zwischen den Wertegruppen bleiben bestehen.
:::

:::osservazione
Die beiden Mengen $2,3,4,5,6$ und $2,3,4,5,26$ unterscheiden sich nur in ihrer größten Beobachtung. Die Median- und Quartile sind die Beobachtungen der Ränge $3$, $2$ und $4$, so dass sie in den beiden Sätzen übereinstimmen und $4$, $3$ und $5$ entsprechen. Die Durchschnittswerte sind $4$ und $8$ und die korrigierten Standardabweichungen $1{,}58$ und $10{,}12$.

Der Median und der Interquartilbereich hängen nur von den Beobachtungen mit bestimmten Rängen ab, so dass sie sich nicht ändern, solange die größte Beobachtung die größte bleibt. Die Mittelwerte und die Standardabweichung verwenden die Werte aller Beobachtungen, so dass sie von der Beobachtung $26$ beeinflusst werden und der Unterschied zwischen Mittelwert und Median zeigt, wie viel diese Beobachtung wiegt.

::grafico{xmin=0 xmax=28 ymin=-0.2 ymax=3 nomi="x,y" punti="2,2;3,2;4,2;5,2;6,2;2,1;3,1;4,1;5,1;26,1" linee="4,1.7 4,2.3;8,0.7 8,1.3" segmenti="4,0.75,4,1.25" etichette="3.4,2.55,media e mediana 4;8.4,1.5,media 8;3.4,0.4,mediana 4" titolo="Die Datensätze $2,3,4,5,6$ (oben) und $2,3,4,5,26$ (unten). Durchgezogene Linien markieren die Mittelwerte $4$ und $8$, die gestrichelte den Median $4$ des zweiten Datensatzes."}
:::
