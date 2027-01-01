---
titolo: "Konstante, aufgeschobene und ewige Renten"
sommario: "Barwert und Endwert von Renten, vor- und nachschüssige Raten, Aufschub und Bestimmung von Ratenhöhe, Laufzeit und Zinssatz."
---

## Zahlungstermine und nachschüssige Rente

:::definizione{titolo="Sichere Rente mit konstanten Raten"}
Eine **sichere Rente mit konstanten Raten** ist eine Folge gleich hoher Zahlungen zu bekannten, gleich weit auseinanderliegenden Zeitpunkten. Mit $R$ bezeichnen wir die Höhe jeder Rate und mit $n$ die Anzahl der Raten, sofern diese endlich ist. Der Abstand zwischen zwei aufeinanderfolgenden Zahlungsterminen heißt Rentenperiode. Bei vierteljährlichen Zahlungen über zwei Jahre ergeben sich acht Raten, wenn die erste Zahlung nach drei und die letzte nach vierundzwanzig Monaten erfolgt.

$i>-1$ werden der effektive Zinssatz pro Periode. Der **Aufzinsungsfaktor**ist $q=1+i$ und der**Discountfaktor** ist $v=q^{-1}$. Ist eine Zahlung zum Zeitpunkt $t_k$ fällig und zum Zeitpunkt $\tau$ bewertet, wobei beide Zeiten in Zahlungstermine gemessen werden, beträgt ihr Beitrag $Rq^{\tau-t_k}$. Die Höhe der gesamten Rente ist also zu diesem Zeitpunkt

$$
V(\tau)=\sum_{k=1}^n Rq^{\tau-t_k}.
$$

Wenn die Zahlung nach $\tau$ fällt, ist der Exponent negativ und die Zahlung wird abgezinst. Wenn es bereits fällig ist, ist der Exponent positiv und es wird angesammelt. Am Zahlungstag selbst ist der Exponent Null, also ist sein Beitrag $R$. Diese Summe gibt auch den Zeitplan an, wenn das gewählte Datum zwischen zwei Zahlungen fällt.
:::

:::esempio{titolo="Wert des gesamten Zahlungsplans und Wert zukünftiger Raten"}
Drei jährliche Zahlungen von $110$ Euro sind zu Zeiten $1,2,3$ fällig. Der Wert des gesamten Zeitplans beträgt $10\%$, dies entspricht $2$

$$
V(2)=110\cdot1{,}1+110+\frac{110}{1{,}1}=331\,\mathrm{euro}.
$$

Zur Zeit $2$ unmittelbar nach der zweiten Einziehung bleibt jedoch nur die Rate $3$, die $100$ Euro wert ist, einzuziehen. Der erste Betrag bewertet den vollständigen Vertrag zum gewählten Zeitpunkt, der zweite Wert betrifft die noch zu empfangenden Zahlungsbeträge. Die Unterscheidung erscheint im Kapitel über die Restschuld.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,0 3.7,0;3.57,0.08 3.7,0 3.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05" vettori="1,0,1,1;2,0,2,1;3,0,3,1" etichette="-0.039,-0.25,0;1.052,-0.25,1;2.052,-0.25,2;3.052,-0.25,3;3.76,-0.05,t;0.883,1.12,110;1.883,1.12,110;2.883,1.12,110" xmin=-0.6 xmax=4.25 ymin=-0.65 ymax=1.35 titolo="Raten zu $110$ Euro zu den Zeitpunkten $1$, $2$ und $3$, bewertet zum Zeitpunkt $\tau=2$. Bei $10\%$ ist die erste Rate dann $121$ Euro wert, die zweite $110$ Euro und die dritte $100$ Euro."}
:::

:::osservazione
Wenn der angegebene Satz ein effektiver Jahressatz ist und die Zahlungen monatlich erfolgen, beträgt die Berechnungsfrist einen Monat. Schreiben Sie $i_a$ für den angegebenen Jahressatz und finden Sie die monatliche Rate $i$ durch die Anforderung $(1+i)^{12}=1+i_a$. Wird stattdessen ein nominaler Jahreszins monatlich $j^{(12)}$ angegeben, beträgt der monatliche Satz $i=\dfrac{j^{(12)}}{12}$. Das Kapitel über Zinskonventionen erklärt beide Umrechnungen. Sobald $i$ bekannt ist, kann der Wert von zwölf monatlichen Zahlungen mit $n=12$ berechnet werden.
:::


::::teorema{#rendita-posticipata titolo="Barwert konstanter nachschüssiger Raten"}
$n\geq1$ sei eine ganze Zahl und $i>-1$. Eine **Annuity-unmediate**, auch als gewöhnliche Rente bezeichnet, macht seine erste Zahlung einen Zeitraum nach dem Zeitpunkt Null und seine letzte zum Zeitpunkt $n$. Sein Wert zum Zeitpunkt Null ist

$$
V(0)=R a_{\overline n|i},\qquad
 a_{\overline n|i}=\sum_{k=1}^n v^k
=\frac{1-v^n}{i}\quad(i\neq0).
$$

Der Faktor $a_{\overline n|i}$ ist der Barwert von $n$ Stückzahlungen. Für $i=0$ ist jede Einheitszahlung eine wert, also $a_{\overline n|0}=n$. Der Faktor ersetzt die Summe der einzelnen Barwerte durch eine einzelne Multiplikation.

:::dimostrazione
Von der Summe die gleiche Reihenfolge abziehen, multipliziert mit $v$. Wenn $A=v+v^2+\cdots+v^n$, haben wir

$$
\begin{aligned}
A-vA &= (v+v^2+\cdots+v^n)-(v^2+v^3+\cdots+v^{n+1}) \\[6pt]
&=v-v^{n+1}.
\end{aligned}
$$

Für $i\neq0$ haben wir $1-v=iv\neq0$. Durch die Teilung durch $1-v$ erhalten Sie $A=\dfrac{v(1-v^n)}{iv}=\dfrac{1-v^n}{i}$. Die Multiplikation um $R$ stellt den Wert des Zeitplans wieder her.
:::
::::

:::esempio{titolo="Heutiger Wert zweier Raten"}
Zwei Zahlungen in Höhe von $121$ Euro sind in einem bzw. zwei Jahren fällig. Mit einer Jahresrate von $10\%$, die erste trägt $121\cdot\dfrac{10}{11}=110$ Euro und die zweite $121\cdot\left(\dfrac{10}{11}\right)^2=100$ Euro. Der Barwert ist somit $210$ Euro. Die zweite Zahlung hat einen niedrigeren Barwert, weil sie für zwei Perioden diskontiert wird. Der Vergleich einzelner Begriffe stellt eine Überprüfung der Exponenten in der Formel dar.
:::

:::osservazione
Für $R>0$ und $i>0$ ist jeder Faktor $v^k$ kleiner als ein Faktor, also $V(0)<nR$. Für $-1<i<0$ ist es $v>1$, also $V(0)>nR$ wert. So ist zum Beispiel zu einem periodischen Satz von $-20\%$ eine Zahlung von $80$ Euro fällig in einem Zeitraum heute $100$ Euro wert. Die geometrische Summe behält ihre Interpretation, wenn die Rate negativ ist. In diesem Fall sind der Zähler und Nenner von $\dfrac{1-v^n}{i}$ negativ, also ist der Faktor positiv.
:::

## Vorschüssige Rente

:::teorema{#rendita-anticipata titolo="Barwert und Vorverlegung um eine Periode"}
$n\geq1$ sei eine ganze Zahl und $i>-1$. Eine **Annuität fällig ab sofort** zahlt zu Zeiten $0,1,\ldots,n-1$. Der derzeitige Wert ist

$$
V(0)=R\ddot a_{\overline n|i},\qquad
\ddot a_{\overline n|i}=
\sum_{k=0}^{n-1}v^k=q a_{\overline n|i}.
$$

Jede Zahlung wird eine Zeit früher als die entsprechende Zahlung in Verzug, so dass sein Barwert mit $q$ multipliziert. Die erste Zahlung ist bereits zum Zeitpunkt Null und trägt $R$. Für $i=0$ sind beide Faktoren gleich $n$.
:::

:::esempio{titolo="Im Preis enthaltene erste Rate"}
Drei Raten von $288$ Euro sind mit $0,1,2$ Laufzeiten ausgestattet. Mit $20\%$ ist der Barwert $288+240+200=728$ Euro. Unmittelbar nach der ersten Zahlung bleiben die Raten zu den Zeiten $1$ und $2$, die zusammen $440$ Euro wert sind. Wenn die drei Raten zu $1,2,3$ wären, wäre der Wert $\dfrac{728}{1{,}2}$ Euro. Beide Vergleiche beginnen mit dem Kalender, so dass die anfängliche Rate nur einmal eintrat.
:::

:::osservazione
Zwei Termine mit dem gleichen Zahlungsbetrag und der gleichen vertraglichen Laufzeit können sich in der Zeit um einen Zeitraum unterscheiden. Zu Beginn jedes Jahres werden zu den Terminen $0,1,2$ jährlich drei Zahlungen fällig. Wenn sie am Ende eines jeden Jahres gemacht werden, sind sie zu den Terminen $1,2,3$ fällig. Bei einer positiven Rate hat der erste Zeitplan einen höheren Barwert, da das Verhältnis der beiden Werte $q>1$ beträgt. Ist die Rate negativ, ist das Verhältnis $q<1$ und die Bestellung wird umgekehrt.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,2 3.7,2;3.57,2.08 3.7,2 3.57,1.92;0,1.95 0,2.05;1,1.95 1,2.05;2,1.95 2,2.05;3,1.95 3,2.05;-0.35,0 3.7,0;3.57,0.08 3.7,0 3.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05" vettori="0,2,0,3;1,2,1,3;2,2,2,3;1,0,1,1;2,0,2,1;3,0,3,1" etichette="0.06,1.75,0;1.06,1.75,1;2.06,1.75,2;2.955,1.75,3;3.76,1.95,t;-0.045,-0.25,0;1.06,-0.25,1;2.06,-0.25,2;3.06,-0.25,3;3.76,-0.05,t;-0.045,3.12,R;0.955,3.12,R;1.955,3.12,R;0.955,1.12,R;1.955,1.12,R;2.955,1.12,R;3.9,2.45,anticipata;3.9,0.45,posticipata" xmin=-0.6 xmax=5.0 ymin=-0.45 ymax=3.45 titolo="Drei gleiche Raten der Höhe $R$. Vorschüssig sind sie zu den Zeitpunkten $0$, $1$ und $2$ fällig, nachschüssig zu $1$, $2$ und $3$. Jede vorschüssige Rate fällt eine Periode früher an. Die Barwerte stehen daher im Verhältnis $q$."}
:::

## Endwert am Ende des Zahlungsplans

::::teorema{#montante-rendita titolo="Endwert konstanter Einzahlungen"}
$n\geq1$ sei eine ganze Zahl und $i>-1$. Der **Endwert** zum Zeitpunkt $n$, unmittelbar nach der endgültigen Zahlung einer Rente-unmittelbar, ist

$$
M=R s_{\overline n|i},\qquad
s_{\overline n|i}=\sum_{k=0}^{n-1}q^k
=\frac{q^n-1}{i}\quad(i\neq0).
$$

Für $i=0$ ist es $s_{\overline n|0}=n$ wert. Der Faktor $s_{\overline n|i}$ misst den durch Zahlungen pro Einheit kumulierten Betrag. Für eine zur gleichen Zeit bemessene Rente beträgt der Faktor $n$ $q s_{\overline n|i}$.

:::dimostrazione
Multiplizieren Sie den Zeit-Null-Wert um $q^n$, um ihn in Zeit $n$ zu verschieben. In der Summe wird dann der Beitrag aus der Zahlung fällig zum Zeitpunkt $k$ $Rq^{n-k}$. Als $k$ läuft von $1$ bis $n$, die Exponenten von $n-1$ auf Null. Folgende

$$
s_{\overline n|i}=q^n a_{\overline n|i}=\frac{q^n-1}{i}\quad(i\neq0).
$$

Bei einer fälligen Rente bleibt jede Einzahlung einen Zeitraum länger als die entsprechende in Verzug gehaltene Einzahlung, so dass der Endwert mit einem weiteren Faktor von $q$ multipliziert wird.
:::
::::

:::esempio{titolo="Zeitpunkt der letzten Einzahlung und Ende des Sparplans"}
Drei jährliche Einlagen von $100$ Euro werden im Voraus zu Zeiten von $0,1,2$ gemacht. Bei einer jährlichen Rate von $10\%$, der Endwert zum Zeitpunkt $2$, unmittelbar nach der letzten Einzahlung, beträgt $121+110+100=331$ Euro. Wenn das Kapital bis zur Zeit $3$ investiert bleibt, wird der Endwert $331\cdot1{,}1=364{,}10$ Euro. Dieser letzte Betrag entspricht $100q s_{\overline 3|i}$. Die beiden Antworten unterscheiden sich in ihren Bewertungsdaten, da der Zeitpunkt der endgültigen Zahlung einer fälligen Rente $n-1$ beträgt.

::grafico{curve="t,t<1?100*1.1^t:(t<1.004?0/0:(t<2?210*1.1^(t-1):(t<2.004?0/0:331*1.1^(t-2)))),0,3" segmenti="1,110,1,210;2,231,2,331" punti="0,100;1,110,vuoto;1,210;2,231,vuoto;2,331;3,364.1" etichette="0.08,70,100;1.08,85,110;0.62,225,210;2.08,205,231;1.62,345,331;2.62,395,364,10" xmin=-0.2 xmax=3.5 ymin=0 ymax=400 nomi="t,euro" legenda=0 titolo="Kontostand bei Einzahlungen von $100$ Euro zu den Zeitpunkten $0$, $1$ und $2$ bei $10\%$ Jahreszins. Zwischen den Einzahlungen wächst das Guthaben jährlich um den Faktor $1{,}1$. Offene Punkte zeigen den Stand direkt vor, ausgefüllte direkt nach den Einzahlungen. Zum Zeitpunkt $2$ beträgt er $331$ Euro, zum Zeitpunkt $3$ dann $364{,}10$ Euro."}
:::

## Aufschubzeit

:::definizione{#rendita-differita titolo="Aufgeschobene Raten und Bezugszeitpunkt"}
$m\geq0$ sei eine ganze Zahl. Eine **normale Rente, die $m$ Perioden** aufgeschoben wird, leistet Zahlungen zu Zeiten von $m+1,\ldots,m+n$. Eine Zeit vor der ersten Zahlung, d.h. zum Zeitpunkt $m$, beträgt $R a_{\overline n|i}$. Dieser Betrag für $m$ Perioden zu vergünstigen, gibt den Barwert an, so

$$
V(0)=v^m R a_{\overline n|i}.
$$

Eine für $m$ Perioden aufgeschobene Rente leistet stattdessen Zahlungen zu Zeiten von $m,\ldots,m+n-1$ und hat einen Barwert von $v^m R\ddot a_{\overline n|i}$. In beiden Fällen kürzt der Faktor $v^m$ den zum Zeitpunkt $m$ gemessenen Rentenwert wieder auf Zeit Null. Die zu verwendende Formel hängt von der Position der ersten Zahlung im Verhältnis zu diesem Stichtag ab.

Wenn die Zahlungstermine gleich bleiben und das Bewertungsdatum $\tau$ beträgt, multiplizieren Sie den Zeit-Null-Wert mit $q^\tau$. Zum Beispiel gilt ein Plan mit Raten zu der Zeit $4,5,6$ für die Zeit $2$ der Betrag $vR a_{\overline3|i}$. Der normale Rentenfaktor gibt seinen Wert zum Zeitpunkt $3$ an, so dass er nur einen Zeitraum verrechnet werden muss. Der Aufschub ab Zeit Null beschreibt den Zahlungsplan, während der Exponent des Diskonts oder Akkumulierungsfaktors auch vom gewählten Bewertungsdatum abhängt.
:::

:::esempio{titolo="Zwei Darstellungen desselben Zahlungskalenders"}
Drei Ebenenzahlungen sind zu Zeiten $3,4,5$ fällig. Sie als gewöhnliche Rente zu behandeln, die zum Zeitpunkt $2$ bewertet wird, gibt $V(0)=v^2Ra_{\overline3|i}$. Alternativ, Wert der Zeitplan zum Zeitpunkt $3$ und die erste Zahlung sofort, die ergibt $V(0)=v^3R\ddot a_{\overline3|i}$. Die Ergebnisse stimmen überein, weil $v^3\ddot a_{\overline3|i}=v^3 q a_{\overline3|i}=v^2 a_{\overline3|i}$.

::grafico{xmin=-0.5 xmax=6 ymin=-0.15 ymax=1.55 nomi="t,rate" vettori="3,0,3,1,R;4,0,4,1,R;5,0,5,1,R" unicolore=1 punti="2,0,pieno" legenda=0 titolo="Die horizontale Achse zeigt die Zahlungstermine. Pfeile der Höhe eins stehen für gleiche Raten der Höhe R. Der Punkt zum Zeitpunkt 2 markiert den Bezugstermin für den nachschüssigen Rentenfaktor."}
:::

:::attenzione
Wenn die erste Zahlung zum Zeitpunkt $4$ fällt, wird eine ordentliche Rente für drei Zeiträume aufgeschoben. Die Anwendung des Faktors $v^4$ auf eine einheitliche Zahlung in Verzugsfällen würde $v^4a_{\overline1|i}=v^5$ betragen. Dies würde eine Zahlung zum Zeitpunkt $5$ werten. Der Exponent des ersten Abzinsungsfaktors in der Summe muss die Anzahl der Zeiträume zwischen Zeit Null und der ersten Zahlung gleich.
:::

## Ewige Renten

::::teorema{#rendita-perpetua titolo="Wert einer konstanten ewigen Rente"}
Sowohl $R>0$. Ein **dauerhafter Kurs** zahlt die gleiche Rate in regelmäßigen Abständen für unbegrenzte Zeiträume. Wenn $i>0$, der Zeit-Null-Wert einer Perpetuität mit seiner ersten Zahlung zum Zeitpunkt $1$

$$
V(0)=\sum_{k=1}^{\infty}Rv^k=\frac Ri.
$$

Wenn die erste Rate zur Zeit ist $0$, zum Wert $\dfrac Ri$ die ursprüngliche Rate wird hinzugefügt $R$. Wenn die erste Zahlung zum Zeitpunkt $m+1$ fällt, beträgt der Barwert $v^m\dfrac Ri$. Somit bewertet die Formel $\dfrac Ri$ die Duration einer Periode vor der ersten Zahlung.

::grafico{f="(1-1.2^(-x))/0.2" xmin=0 xmax=21 ymin=0 ymax=6 nomi="n,a" asintoti="y=5" punti="1,0.8333;2,1.5278;5,2.9906;10,4.1925;20,4.8696" legenda=0 titolo="Faktor $a_{\overline n|i}=\dfrac{1-v^n}{i}$ beim Zinssatz $i=20\%$ in Abhängigkeit von der Ratenzahl $n$. Die Punkte zeigen die Werte für $n=1$, $2$, $5$, $10$ und $20$. Der Faktor steigt mit $n$ und strebt gegen $\dfrac{1}{i}=5$, den Wert einer ewigen Rente mit Einheitsrate."}

:::dimostrazione
Beginnen Sie mit den ersten $n$ Zahlungen im Wert von $R\dfrac{1-v^n}{i}$. Die Annahme $i>0$ impliziert $0<v<1$, also $v^n\to0$ als $n\to\infty$. Die Obergrenze der Teilbeträge ist $\dfrac Ri$. Wenn $i=0$, jeder Begriff gleich $R$ und die Teilsummen wachsen ohne gebunden. Wenn $-1<i<0$, jeder Beitrag $R$ übersteigt, so dass die Teilbeträge wieder auf $+\infty$ divergieren.
:::
::::

:::esempio{titolo="Ewige Rente mit anfänglicher Wartezeit"}
Eine Rente zahlt $144$ Euro pro Jahr ab der Zeit $3$. Zum Jahreszins von $20\%$ beläuft sich der Wert eines Zeitraums vor der ersten Rate auf $\dfrac{144}{0{,}2}=720$ EUR. Das ist sein Wert zur Zeit $2$, also ist es heute $720\cdot\left(\dfrac56\right)^2=500$ Euro wert. Der Betrag kann nach dem investierten Kapitalbetrag überprüft werden. Fünfhundert Euro wachsen in zwei Jahren auf $720$ und verdienen ab diesem Zeitpunkt jedes Jahr $144$ Euro Zinsen, während das Kapital intakt bleibt.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,0 6.7,0;6.57,0.08 6.7,0 6.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05;4,-0.05 4,0.05;5,-0.05 5,0.05;6,-0.05 6,0.05" vettori="3,0,3,1;4,0,4,1;5,0,5,1;6,0,6,1" punti="0,0,pieno;2,0,pieno" etichette="-0.063,-0.25,0;0.937,-0.25,1;1.937,-0.25,2;3.084,-0.25,3;4.084,-0.25,4;5.084,-0.25,5;6.084,-0.25,6;6.76,-0.05,t;2.811,1.12,144;3.811,1.12,144;4.811,1.12,144;5.811,1.12,144;6.25,0.3,…;-0.45,0.45,V(0) = 500;1.55,0.45,V(2) = 720" xmin=-0.6 xmax=7.25 ymin=-0.65 ymax=1.35 titolo="Ewige Rente von $144$ Euro jährlich mit erster Rate zum Zeitpunkt $3$ bei $20\%$ Zins. Die Formel $\dfrac{R}{i}$ ergibt $720$ Euro zum Zeitpunkt $2$. Zwei Jahre abgezinst sind das $500$ Euro zum Zeitpunkt $0$."}
:::

:::osservazione
Perpetuität ermöglicht es auch, die Höhe der heute von einem fertigen Plan ausgeschlossenen Raten zu messen. Nach den ersten $n$ Zahlungen eines gewöhnlichen Fortbestehens bleiben die Zahlungen ab der Zeit $n+1$ weiter bestehen. Sie sind $\dfrac Ri$ zum Zeitpunkt $n$ wert, also sind sie heute $v^n\dfrac Ri$ wert. Der Unterschied zwischen der vollen Dauerhaftigkeit und dem endlichen Zeitplan ist genau dieser Wert. Wenn zum Beispiel die Perpetuität $1200$ Euro und $v^n=0{,}25$ Euro wert ist, sind die ersten $n$ Raten $1200-300=900$ Euro wert. Dies stellt die Formel des endlichen Barwerts aus dem Zeitplan der verbleibenden Zahlungen wieder her.
:::

## Unbekannte Rate

:::definizione{#rata-incognita titolo="Äquivalente Rate zu einem Anfangs- oder Endkapital"}
Wenn ein heute verfügbarer Kapitalbetrag $C$ $n$ Zahlungsrückstände entspricht, beträgt die Gleichung $C=R a_{\overline n|i}$. Da der Rentenfaktor eine Summe positiver Bedingungen ist, wird die Zahlung eindeutig durch

$$
R=\frac{C}{a_{\overline n|i}}.
$$

Um eine Menge $M$ zum Zeitpunkt $n$ durch Ablagerungen in Verzug zu sammeln, ist die Gleichung stattdessen $M=R s_{\overline n|i}$, also $R=\dfrac{M}{s_{\overline n|i}}$. Der Zeitpunkt, zu dem das Kapital bewertet wird, bestimmt, welcher Faktor im Nenner erscheint. Wenn $i=0$, beide Faktoren gleich $n$ und die Zahlung ist der Tilgungsanteil durch die Anzahl der Einlagen.
:::

:::esempio{titolo="Reguläre Raten und Schlusszahlung"}
Ein Kapital von $310$ EUR wird mit zwei gleichen aufgeschobenen Jahresraten und einem zusätzlichen Saldo von $121$ EUR nach Ablauf der zweiten Frist zurückgezahlt. Der Zinssatz ist $10\%$. Die zusätzliche Endzahlung ist heute $121\left(\dfrac{10}{11}\right)^2=100$ Euro wert. Die beiden regulären Raten müssen den Rest in Höhe von $210$ Euro decken. Da $a_{\overline2|i}=\dfrac{210}{121}$ beträgt jede reguläre Rate $121$ Euro. Am zweiten Tag beträgt die Gesamtzahlung $242$ Euro, da sie sowohl die regelmäßige Ratenzahlung als auch den zusätzlichen Betrag beinhaltet.
:::

:::osservazione
Selbst wenn das Kapital in Euro und Cent angegeben wird, kann die Teilung durch den Rentenfaktor eine Zahlung mit mehr als zwei Dezimalstellen geben. Zum Beispiel, bei Nullzinsen drei theoretisch identische Zahlungen zurückzahlen $100$ Euro, wenn jeder $\dfrac{100}{3}$ Euro. Zwei Zahlungen von $33{,}33$ EUR ergeben einen Restbetrag von $33{,}34$ EUR für den letzten Tag. Bei einem nicht Nullsatz werden die Rundungsdifferenzen bei den vorzeitigen Zahlungen bis zum endgültigen Datum unter Verwendung der Aufzinsungsfaktoren durchgeführt. Die Wertgleichung wird daher zunächst mit genauen Zahlen gelöst, und die Rundungskonvention für die tatsächlichen Zahlungen wird separat angegeben.
:::

## Unbekannte Laufzeit

:::teorema{#durata-incognita titolo="Theoretische Laufzeit und Anzahl der Fälligkeiten"}
Sia $C>0$, $R>0$ und $i>0$. Um $C$ mit Zahlungsrückständen zu begleichen, müssen wir $C=R\dfrac{1-q^{-n}}i$ lösen. Die Bedingung für eine echte positive und fertige Lösung ist $C<\dfrac Ri$. $q^{-n}$ zu isolieren, ergibt $q^{-n}=1-\dfrac{Ci}{R}$, die $(0,1)$ liegen müssen. Unter diesen Bedingungen

$$
n=-\frac{\log\left(1-\frac{Ci}{R}\right)}{\log q}.
$$

Die Formel gibt einen theoretischen Begriff. Wenn $n$ eine ganze Zahl ist, beschreibt es einen Zeitplan mit allen Zahlungen gleich. Wenn $n$ keine Ganzzahl ist und Zahlungen in regelmäßigen Abständen fallen müssen, kann die regelmäßige Ratenzahlung an den ersten $\lfloor n\rfloor$ Terminen bezahlt werden, gefolgt von einer kleineren Endzahlung am nächsten Tag. Wenn $R=Ci$, die Zahlung deckt genau eine Periode Zinsen und die Schulden konstant bleiben. Wenn $R<Ci$, die Schuld nach der ersten Zahlung übersteigt das Anfangskapital. Bei einer Nullrate ist die Gleichung $C=nR$.
:::

:::esempio{titolo="Saldo bei der nächsten Fälligkeit"}
Die Rückzahlung erfolgt in Höhe von $150$ Euro mit $100$ Euro Raten und einem jährlichen Zinssatz von $10\%$ Euro. Nach einem Jahr beträgt der Restbetrag vor der Zahlung $165$ Euro, so dass $65$ Euro nach der ersten Zahlung verbleiben. Bei der zweiten Fälligkeit beträgt der Restbetrag $65\cdot1{,}1=71{,}50$ EUR. Die theoretische Laufzeit liegt zwischen einem und zwei Jahren, weil der Barwert von einer Rate weniger als $150$ Euro und der Barwert von zwei ist größer als $150$ Euro. Der Saldo wird für ein ganzes Jahr kumuliert, weil der zweite Fälligkeitstermin Zeit $2$ ist.

::grafico{curve="t,t<1?150*1.1^t:(t<1.004?0/0:65*1.1^(t-1)),0,2" segmenti="1,165,1,65;2,71.5,2,0" punti="0,150;1,165,vuoto;1,65;2,71.5,vuoto;2,0" etichette="0.08,128,150;1.08,172,165;1.08,45,65;2.08,80,71,50" xmin=-0.2 xmax=2.6 ymin=0 ymax=200 nomi="t,euro" legenda=0 titolo="Schuld von $150$ Euro bei $10\%$ Zins und Raten von $100$ Euro. Sie steigt auf $165$ Euro und sinkt mit der ersten Rate auf $65$ Euro. Zum Zeitpunkt $2$ beträgt sie $71{,}50$ Euro, den Endsaldo. Offene Punkte zeigen die Schulden vor den Zahlungen."}
:::

## Unbekannter Zinssatz

::::teorema{#tasso-rendita titolo="Existenz und Eindeutigkeit des impliziten Zinssatzes"}
$n\geq1$ sei eine ganze Zahl und $R>0$. Der Barwert einer Rente ist in Abhängigkeit von der Rate

$$
V(i)=R\sum_{k=1}^{n}(1+i)^{-k},\qquad i>-1.
$$

Für jeden Preis $C>0$ gibt es einen einzigartigen Preis $i>-1$ zufrieden $V(i)=C$. Die Rate ist positiv für $C<nR$, Null für $C=nR$ und Negativ für $C>nR$. Der Vergleich des Preises mit der Summe der Nominalzahlungen stellt das Zeichen des Kurses vor jeder numerischen Suche dar.

:::dimostrazione
Jeder Term ist kontinuierlich und streng in $i$, weil seine Ableitung ist $-kR(1+i)^{-k-1}<0$. Folglich hat die Summe die gleichen Eigenschaften. Als $i\to-1^+$, der Faktor $(1+i)^{-1}$ divergiert, so $V(i)\to+\infty$. Wie $i\to+\infty$, nähert sich jeder Begriff Null und ebenso die endliche Summe. Durch Kontinuität wird jeder positive Preis mindestens einmal erreicht, und strenge Monotonie macht ihn einzigartig. Schließlich, $V(0)=nR$, die die drei Bedingungen für das Zeichen der Rate.
:::
::::

:::esempio{titolo="Zinssatzermittlung bei zwei Raten"}
Zwei aufgeschobene Jahresraten von $169$ Euro sind heute $230$ Euro wert. Wenn $v$ der Einjahres-Abzinsungsfaktor ist, ist die Gleichung $169(v+v^2)=230$. Der Wert $v=\dfrac{10}{13}$ erfüllt ihn, weil $169v=130$ und $169v^2=100$. Der Satz ist daher $i=v^{-1}-1=30\%$. Bei mehr Zahlungen kann man den Zweiteiler auf die Funktion $V(i)-C$ anwenden. Wenn der Wert am Mittelpunkt den Preis überschreitet, liegt der erforderliche Kurs über dem Mittelpunkt, da $V$ sinkt. Wenn der Wert am Mittelpunkt unter dem Preis liegt, liegt die Wurzel in der Hälfte mit den niedrigeren Raten.
:::

:::osservazione
In einer vorzeitigen Rente mit mindestens zwei Raten, die anfängliche $R$ ist konstant und die anderen steigen mit dem Zinssatz. Die Grenze für $i\to+\infty$ ist $R$, also hat die Gleichung eine einzige Lösung für jeden Preis $C>R$. Hat die vorschüssige Rente nur eine Rate, so beträgt ihr Wert $R$ pro Rate. In diesem Fall kann die Gleichheit mit dem Preis überprüft werden oder unmöglich, je nach dem Betrag, der zugewiesen, und der Satz bleibt unbestimmt, wenn $C=R$.
:::

:::esempio{titolo="Intervall für den gesuchten Zinssatz"}
Zwei Zahlungen in Verzug von $100$ Euro haben einen Preis von $175$ Euro. Die Rate von $10\%$ ist ungefähr $173{,}55$ Euro wert, so dass die Rate unter $10\%$ ist. Sie sind bei Null im Wert von $200$ Euro, so dass der erforderliche Satz zwischen Null und $10\%$ liegt. Der Durchschnitt liegt bei $5\%$ und bei diesem Wert liegt der Wert bei $185{,}94$ Euro. Eine Iteration verengt das Intervall auf den Bereich von $5\%$ bis $10\%$. Die Meldung der Endpunkte des letzten Intervalls mit der Rateschätzung zeigt die erreichte Genauigkeit.

::grafico{f="100/(1+x/100)+100/(1+x/100)^2;175" xmin=0 xmax=15 ymin=160 ymax=210 nomi="i,V" punti="0,200,vuoto;5,185.94,vuoto;10,173.55,vuoto;9.38,175,pieno" segmenti="9.38,160,9.38,175" etichette="0.4,203,200;5.3,189,185,94;10.3,169,173,55;7.4,163,i ≈ 9,38" legenda="V(i);C=175" titolo="Barwert zweier nachschüssiger Raten zu $100$ Euro in Abhängigkeit vom Zinssatz $i$ in Prozentpunkten und Preis von $C=175$ Euro. Offene Punkte zeigen Testwerte bei $0\%$, $5\%$ und $10\%$. Der Schnittpunkt bei etwa $9{,}38\%$ liefert den impliziten Zinssatz."}
:::
