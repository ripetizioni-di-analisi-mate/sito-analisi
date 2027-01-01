---
titolo: "Kredittilgung und Restschuld"
sommario: "Tilgungspläne erstellen, Restschuld berechnen, Darlehen ablösen, Forderungen bewerten und Kreditkonditionen neu verhandeln."
---

## Gleichungen des Tilgungsplans

:::definizione{#piano-ammortamento titolo="Rate, Tilgungsanteil und Zinsanteil"}
Bei Vertragsabschluss erhält der Kreditnehmer den Betrag $D_0$. Zu den Zeitpunkten $k=1,\ldots,n$ zahlt er jeweils am Ende der betreffenden Periode die Raten $R_k$. Mit $D_k$ bezeichnen wir die Restschuld unmittelbar nach Zahlung der Rate $k$ und mit $i$ den effektiven Periodenzinssatz. Wir setzen voraus, dass $i\geq 0$ gilt und der Zinssatz konstant bleibt. Mit $q=1+i$ bezeichnen wir den Aufzinsungsfaktor und mit $v=q^{-1}$ den Abzinsungsfaktor für eine Periode.

Der **Zinsanteil** $I_k$ ist die Gebühr für den Hauptschuldner, der während des Zeitraums $k$ noch verwendet wird. Dieses Kapital ist $D_{k-1}$, also $I_k=iD_{k-1}$. Der Teil der Ratenzahlung, der die Schulden reduziert, ist der **Tilgungsanteil** $C_k=R_k-I_k$. Diese Beziehungen geben

$$
\begin{aligned}
D_k &= D_{k-1}-C_k \\[6pt]
    &= qD_{k-1}-R_k.
\end{aligned}
$$

Die Schuld *vor* der Rate beträgt $qD_{k-1}$, da sie die Zinsen im Zeitraum umfasst. Die Schuld *nach* beträgt $D_k$. Diese Unterscheidung ermöglicht es auch, einen Zeitplan richtig zu lesen, wenn eine Rate eine zusätzliche Hauptzahlung beinhaltet.
:::

:::esempio{titolo="Von einer Zeile zur nächsten"}
Eine Finanzierung von $1000\,\mathrm{euro}$ beträgt tatsächlich $5\%$ pro Zeitraum und erste Rate von $300\,\mathrm{euro}$. Die Zinsen des ersten Zeitraums beträgt $0{,}05\cdot1000=50\,\mathrm{euro}$. Die Rate erstattet $300-50=250\,\mathrm{euro}$ Kapital und hinterlässt einen Rest von $750\,\mathrm{euro}$. Wenn die zweite Rate noch $300\,\mathrm{euro}$ beträgt, ist ihr Interesse $0{,}05\cdot750=37{,}50\,\mathrm{euro}$. Die neue Kapitalquote ist $262{,}50\,\mathrm{euro}$ und der zweite Rest ist $487{,}50\,\mathrm{euro}$. Kurz vor der zweiten Rate sind $787{,}50\,\mathrm{euro}$ Schulden zu zahlen, da das Zinsniveau des Zeitraums bereits gewachsen ist.
:::

:::osservazione
In einem ausgestorbenen Plan am Tag $n$ ist es $D_n=0$ wert. Da $C_k=D_{k-1}-D_k$, die Summe der Tilgungsanteile storniert alle Zwischenbilanzen und Blätter $D_0-D_n=D_0$. Die Tilgung des ursprünglich von der Gesamtrate vorgezogenen Betrags ergibt daher Gesamtzinsen. Diese Rechnungslegungsprüfung gilt für alle Zeitpläne, in denen die Raten keine Gebühren enthalten.

Die in einer Tabelle angezeigten Beträge können auf den nächsten Cent abgerundet werden, während die Berechnungen ihre ursprüngliche Präzision behalten. Werden die tatsächlich gezahlten Beträge gerundet, so müssen die gerundeten Zahlungen in den Restbetrag des Wiederauftretens eingehen. Die endgültige Ratenzahlung wird unmittelbar vor der Zahlung anhand des geltenden Rundungsübereinkommens aus dem Restbetrag bestimmt.
:::

:::attenzione
Wenn $R_k=I_k$, die Zahlung nur Zinsen und der Restbetrag konstant. Wenn $R_k<I_k$ und der Vertrag unbezahlte Zinsen zum Kreditsaldo hinzuzurechnen, ist der Tilgungsanteil negativ. Mit einer anfänglichen Schuld von $1000\,\mathrm{euro}$, einem Zinssatz von $5\%$ und einer Rate von $40\,\mathrm{euro}$, erhöht sich der Saldo beispielsweise auf $1010\,\mathrm{euro}$, weil sie $50\,\mathrm{euro}$ Zinsen auf sich reifen und $40\,\mathrm{euro}$ Zinsen zahlen.
:::


:::osservazione
Während eines Zeitraums von **frühe Tilgung** mit nur fälligen Zinsen deckt jede Zahlung die aufgelaufenen Zinsen vollständig ab und der Tilgungsanteil ist null. Der Saldo, wenn die Amortisation beginnt, entspricht somit dem ursprünglichen Darlehensbetrag. So wird beispielsweise bei einem Darlehen von $2000\,\mathrm{euro}$ bis $5\%$ jährlich ein Jahr vor Tilgung mit einer Zahlung von $100\,\mathrm{euro}$ und hinterlässt den Restbetrag $2000\,\mathrm{euro}$.
:::

## Annuitätentilgung

::::teorema{#francese titolo="Konstante Rate"}
$D_0>0$ ist der Hauptgrund für ein Darlehen mit konstantem effektiven Zinssatz $i\geq 0$. Nach der französischen Methode leistet der Kreditnehmer $n\geq 1$ gleiche Zahlungen in Verzug. Schreiben Sie $a_{\overline n|i}$ für den Wert zum Zeitpunkt Null von $n$ Stückzahlungen, die zu Zeiten $1$ bis $n$ fällig sind. Die Ratenzahlung und die Reihenfolge der Tilgungsanteile erfüllen

$$
R=\frac{D_0}{a_{\overline n|i}},\qquad C_{k+1}=qC_k\quad (1\leq k<n).
$$

Die erste Formel bestimmt die Zahlung aus den Vertragsbedingungen. Die zweite gibt jeden Tilgungsanteil aus dem vorhergehenden. Für $i>0$ erhöhen sich die Tilgungsanteile, und die Zinsanteile sinken um den gleichen Betrag. Für $i=0$ beträgt der Rentenfaktor $n$, so dass jede Ratenzahlung genau $\dfrac{D_0}{n}$ zurückzahlt.

:::dimostrazione
Wert der Raten und der Betrag zum gleichen Datum vorgezogen. Der ursprüngliche Wert der Zahlungen ist $R\sum_{k=1}^n v^k=R a_{\overline n|i}$. Die Begleichung auf $D_0$ ergibt den Wert von $R$. Da $D_k=D_{k-1}-C_k$ erhalten wir

$$
\begin{aligned}
C_{k+1}
  &= R-iD_k \\[6pt]
  &= R-iD_{k-1}+iC_k \\[6pt]
  &= qC_k.
\end{aligned}
$$

Die Tilgungsanteile belaufen sich auf $D_0>0$ und sind alle positive Vielfache von $C_1$. Daher $C_1>0$, und wenn $i>0$ das gemeinsame Verhältnis $q>1$ macht die wichtigsten Teile streng zu erhöhen. Da $I_k=R-C_k$ und $R$ konstant sind, sinken die Zinsanteile strikt.
:::
::::

:::esempio{titolo="Zahlungsplan mit zwei Jahresraten"}
Sia $D_0=2100\,\mathrm{euro}$, $i=10\%$ und $n=2$. Der Barwert einer einheitlichen Rate am Jahresende beträgt $\dfrac{1}{1{,}1}+\dfrac{1}{1{,}1^2}=\dfrac{210}{121}$ plus einer einheitlichen Rate am Jahresende zwei. Die Rate beträgt also $1210\,\mathrm{euro}$. Die Rückzahlungstermine, mit allen Beträgen in Euro, sind

| Ratte | Ursprüngliche Schulden | Zinsen | Kapital | Zahlung | Endgültige Schulden |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 2100 | 210 | 1000 | 1210 | 1100 |
| 2 | 1100 | 110 | 1100 | 1210 | 0 |

Die Zinsen fallen von $210$ zu $110\,\mathrm{euro}$ weil die zweite Rate nur die $1100\,\mathrm{euro}$ Sie wurden geliehen. Die Tilgungsanteile sind $2100\,\mathrm{euro}$ und der Restbetrag ist null.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.52,0 3.51,0;3.38,0.08 3.51,0 3.38,-0.08;0,-0.05 0,0.05;1.3,-0.05 1.3,0.05;2.6,-0.05 2.6,0.05" vettori="0,0,0,1.4,2100;1.3,0,1.3,-0.807,1210;2.6,0,2.6,-0.807,1210" etichette="-0.16,-0.22,0;1.14,-0.22,1;2.44,-0.22,2;3.55,-0.04,t" xmin=-0.78 xmax=3.86 ymin=-1.007 ymax=1.6 titolo="Zahlungen aus Sicht des Kreditnehmers in Euro. Der Pfeil nach oben zeigt den erhaltenen Betrag von $2100$ zum Zeitpunkt $0$. Die Pfeile nach unten zeigen die beiden Raten von $1210$ zu den Zeitpunkten $1$ und $2$. Die Zeit $t$ ist in Jahren angegeben."}
:::

:::osservazione
Eine zusätzliche Zahlung bei Fälligkeit ändert die Wertgleichung. Wenn am Ende des Zeitraums $n$ die letzte regelmäßige Rate $R$ von einem zusätzlichen Betrag $B$ begleitet wird, dann

$$
D_0=R a_{\overline n|i}+Bv^n.
$$

Der Barwert von $B$ wird vom Kapitalwert abgezogen, bevor der Rentenfaktor geteilt wird. Mit $D_0=2200\,\mathrm{euro}$, $i=10\%$, $n=2$ und $B=1210\,\mathrm{euro}$ beispielsweise beträgt die zusätzliche Zahlung $1000\,\mathrm{euro}$. Die beiden normalen Raten decken die restlichen $1200\,\mathrm{euro}$ im Barwert ab, so dass jede von ihnen $\dfrac{4840}{7}\,\mathrm{euro}$, ca. $691{,}43\,\mathrm{euro}$ beträgt. Die Zahlung des letzten Datums beträgt insgesamt ca. $1901{,}43\,\mathrm{euro}$.
:::

:::esempio{titolo="Anteile eines Annuitätentilgungsplans mit drei Raten"}
Sia $D_0=3000\,\mathrm{euro}$, $i=5\%$ und $n=3$. Der Rentenfaktor ist
$$
a_{\overline 3|0{,}05}=\frac{1-1{,}05^{-3}}{0{,}05}\approx2{,}72325,
$$
Die Rate beträgt also $R=\dfrac{3000}{2{,}72325}\approx1101{,}63\,\mathrm{euro}$. Im ersten Zeitraum reifen die Zinsen auf das gesamte Kapital und sind $0{,}05\cdot3000=150\,\mathrm{euro}$, so dass die erste Kapitalquote $C_1\approx951{,}63\,\mathrm{euro}$ beträgt. Für den Bericht $C_{k+1}=1{,}05\,C_k$ werden $C_2\approx999{,}21\,\mathrm{euro}$ und $C_3\approx1049{,}17\,\mathrm{euro}$ benötigt. Die Zinssätze sind die Unterschiede zwischen der Raten- und Kapitalquote, d. h. etwa $150$, $102{,}42$ und $52{,}46\,\mathrm{euro}$. Die Schuld nach der ersten Rate beträgt $3000-951{,}63=2048{,}37\,\mathrm{euro}$.

::grafico{curve="t,1101.625694+0*t,1,3;t,951.625694*1.05^(t-1),1,3;t,1101.625694-951.625694*1.05^(t-1),1,3" xmin=0 xmax=3.6 ymin=0 ymax=1500 nomi="k,euro" punti="1,1101.63;2,1101.63;3,1101.63;1,951.63;2,999.21;3,1049.17;1,150;2,102.42;3,52.46" legenda="R;C_k;I_k" titolo="Rate, Tilgungs- und Zinsanteile bei französischer Tilgung mit $D_0=3000$ Euro, $i=5\%$ und $n=3$. Die Tilgungsanteile steigen um den Faktor $1{,}05$ und zu jedem Zeitpunkt gilt $C_k+I_k=R$."}
:::

## Ratentilgung

:::definizione{#italiano titolo="Konstanter Tilgungsanteil"}
Nach der italienischen Methode zahlt jede Ratenzahlung den gleichen Anteil des ursprünglichen Kapitals zurück. Mit $n$ Raten in Verzug und einem konstanten effektiven Zinssatz $i\geq 0$ haben wir $C_k=C=\dfrac{D_0}{n}$. Nach $k$ Zahlungen hat der Kreditnehmer $k$ gleiche Anteile des Kapitals zurückgezahlt, so

$$
D_k=D_0-kC,\qquad I_k=i[D_0-(k-1)C],\qquad R_k=C+I_k.
$$

Die anfängliche Schuld wird zu jedem Zeitpunkt um $C$ verringert, so dass die Rate mit $i>0$ um $iC$ verringert wird. Das arithmetische Fortschreiten betrifft sowohl die Raten als auch die Zinsquoten. Die Kapitalquote ist bereits bekannt, so dass Sie eine beliebige Zeile des Plans berechnen können, ohne alle vorherigen Zeilen zu bauen.
:::

:::esempio{titolo="Dritte Rate und Gesamtzins"}
Für $D_0=3000\,\mathrm{euro}$, $n=3$ und $i=5\%$ werden zu jedem Zeitpunkt $1000\,\mathrm{euro}$ Kapital zurückgezahlt. Die Schulden zu Beginn der drei Zeiträume sind $3000$, $2000$ und $1000\,\mathrm{euro}$, so dass die Zinsen sind $150$, $100$ und $50\,\mathrm{euro}$. Die dritte Rate beträgt $1050\,\mathrm{euro}$ und die Gesamtzinsen $300\,\mathrm{euro}$. Im Allgemeinen beträgt der Durchschnitt der Eröffnungsbilanz im ersten Zeitraum $D_0$ und im letzten Zeitraum $\dfrac{D_0}{n}$ $\dfrac{D_0(n+1)}{2n}$. Multiplikation um die $n$ Perioden und der Satz $i$ ergibt

$$
\sum_{k=1}^n I_k=iD_0\frac{n+1}{2}.
$$

::grafico{curve="t,1200-50*t,1,3;t,1000+0*t,1,3;t,200-50*t,1,3" xmin=0 xmax=3.6 ymin=0 ymax=1500 nomi="k,euro" punti="1,1150;2,1100;3,1050;1,1000;2,1000;3,1000;1,150;2,100;3,50" legenda="R_k;C;I_k" titolo="Italienischer Tilgungsplan mit $D_0=3000$ Euro, $i=5\%$ und $n=3$. Der Tilgungsanteil bleibt bei $1000$ Euro. Rate und Zinsanteil sinken zu jedem Termin um $50$ Euro."}
:::

:::osservazione
Bei gleichem Kapital, Anzahl der Raten und positivem Zinssatz erstattet der italienische Plan zunächst mehr Kapital als der französische, wenn $n>1$. Tatsächlich beträgt der mittlere Tilgungsanteil im Rahmen der Methode der Zahlungsaufteilung $C=\dfrac{D_0}{n}$, und die Anteile bilden eine streng zunehmende Sequenz. Für jeden $k<n$ ist der Durchschnitt der ersten $k$ Tilgungsanteile dieses Schemas daher unter $C$. Folglich ist der gleichberechtigte Saldo nach der Ratenzahlung $k$ geringer, ebenso wie die Zinsen, die in der nächsten Periode auf diesen Saldo erhoben werden. Beide Darlehen werden zum endgültigen Zeitpunkt vollständig zurückgezahlt.
:::

::grafico{curve="t,3000-1000*t,0,3;t,3000*(1.05^3-1.05^t)/(1.05^3-1),0,3" nomi="k,euro" xmin=-0.3 xmax=3.3 ymin=-400 ymax=3600 legenda="D_k\ \mathrm{italiano};D_k\ \mathrm{francese}" punti="0,3000;1,2000;2,1000;3,0;1,2048.3743,vuoto;2,1049.1673,vuoto" titolo="Restschuld in Euro nach Rate k bei einem Darlehen über 3000 Euro zu 5 %. Ausgefüllte Punkte zeigen die italienische Tilgung, offene die französische. Bei k = 0 und k = 3 stimmen beide Pläne überein."}

## Endfällige Tilgung mit Tilgungsfonds

:::definizione{#americano titolo="Endtilgung und Tilgungsfonds"}
Bei einem Darlehen mit einer einzigen Tilgung oder einem *Bullet-Darlehen* zahlt der Kreditnehmer an jedem Ende der Laufzeit Zinsen $iD_0$ und zahlt $D_0$ bei Fälligkeit $n$ zurück. Die Verbindlichkeit gegenüber dem Gläubiger bleibt gleich $D_0$ nach jeder der ersten $n-1$ Raten. Bei Fälligkeit erhält der Kreditgeber sowohl die Zinsen der letzten Periode als auch den Hauptzins.

Nach der Methode des **Sinking-fund** macht der Kreditnehmer am Ende jeder Periode eine separate, konstante Einzahlung $Q$, um die fällige Kapitalsumme anzusammeln. Lassen $j\geq0$ der effektive Satz, der durch den Fonds verdient wird. Schreiben $s_{\overline n|j}$ für den Endwert von $n$ Stück Einlagen in Verzug, ist die Einzahlungsbetrag

$$
Q=\frac{D_0}{s_{\overline n|j}},\qquad
s_{\overline n|j}=\sum_{k=1}^n(1+j)^{n-k}.
$$

Die Zahlung an den Kreditgeber und die Einzahlung in den Fonds ergeben sich aus getrennten Vereinbarungen. Werden die Einlagen planmäßig vorgenommen, so liefert der Fonds dem Kreditgeber die volle Hauptrückzahlung bei Fälligkeit. Der Kreditnehmer ist dann regelmäßig aus dem Fonds $iD_0+Q$, wobei das Kapital aus dem Fonds nur einmal übertragen.
:::

:::esempio{titolo="Darlehenszins und Fondsrendite"}
Ein Kapital von $2100\,\mathrm{euro}$ muss nach zwei Jahren zurückgezahlt werden. Das Darlehen kostet $5\%$ Jahre, so dass der Kreditgeber zu jedem Jahresende $105\,\mathrm{euro}$ Zinsen erhält. Der Fonds verdient $10\%$ pro Jahr. Die erste Einzahlung verdient Zinsen für ein Jahr, und die zweite tritt in den Fonds am Tag der Hauptforderung. Daher ist $Q(1{,}1+1)=2100\,\mathrm{euro}$ und jede Rückstellung $1000\,\mathrm{euro}$ wert. Die Zahlung des Schuldners beträgt $1105\,\mathrm{euro}$ pro Jahr. Nach der ersten Zahlung enthält der Fonds $1000\,\mathrm{euro}$, während das Kapital, das dem Gläubiger noch geschuldet wird, $2100\,\mathrm{euro}$ beträgt.

::grafico{curve="t,2100+0*t,0,2;t,1000*1.1^(t-1),1,2" segmenti="1,0,1,1000;2,1100,2,2100" punti="0,0;1,1000;2,2100;2,1100,vuoto" xmin=-0.2 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda="\text{Dem Gläubiger geschuldetes Kapital};\text{Fondsguthaben}" titolo="Dem Gläubiger geschuldetes Kapital und Fondsguthaben bei $10\%$ in Euro. Der Fonds erhält jeweils $1000$ Euro zu den Zeitpunkten $1$ und $2$. Der offene Punkt zeigt den Stand von $1100$ Euro direkt vor der zweiten Einzahlung."}
:::

:::osservazione
Wenn der Fonds Null Zinsen verdient, addieren sich die Einlagen einfach, was $Q=\dfrac{D_0}{n}$ ergibt. Wenn der Fonds und das Darlehen den gleichen positiven effektiven Zinssatz $i$ haben, entspricht der periodische Aufwand $iD_0+Q$ der Rate auf ein Darlehen derselben Laufzeit. $s_{\overline n|i}=q^n a_{\overline n|i}$ und $i\,s_{\overline n|i}=q^n-1$, also

$$
iD_0+\frac{D_0}{s_{\overline n|i}}
=\frac{D_0q^n}{s_{\overline n|i}}
=\frac{D_0}{a_{\overline n|i}}.
$$

Die Gleichheit gilt für die periodischen Ausgaben des Kreditnehmers. Die dem Kreditgeber geschuldeten Guthaben folgen unterschiedlichen Zeitplänen.
:::

## Restschuld

::::teorema{#debito-residuo titolo="Prospektive und retrospektive Methode"}
$D_0$ sei der erste Kapital, $R_h$ die tatsächlichen Raten zu Zeiten $h=1,\ldots,n$ und $i$ die konstante Vertragsrate pro Periode. Angenommen, das Darlehen wird zum Zeitpunkt $n$ ausgezahlt. Unmittelbar nach der Ratenzahlung $k$ ist die ausstehende Bilanz

$$
\begin{aligned}
D_k &= \sum_{h=k+1}^n R_h q^{k-h} \\[6pt]
    &= D_0q^k-\sum_{h=1}^k R_h q^{k-h}.
\end{aligned}
$$

Die **prospektive Methode** abgezinst nur die zukünftigen Raten zurück zur Zeit $k$. Die **retrospektive Methode** sammelt den ursprünglichen Kapitalbetrag und die bereits geleisteten Zahlungen zu demselben Zeitpunkt, so dass die kumulierten Zahlungen vom kumulierten Kapitalbetrag abgezogen werden. Die prospektive Methode ist praktisch, wenn nur wenige Zahlungen bleiben. Die retrospektive Methode ist praktisch, wenn die ursprünglichen Haupt-und Frühzahlungen bekannt sind.

:::dimostrazione
Zum ersten Zeitpunkt entspricht der Kapitalbetrag dem Barwert aller Raten, also $D_0=\sum_{h=1}^n R_hq^{-h}$. Multiplikation um $q^k$ und Trennung der bereits geleisteten Zahlungen von den übrigen

$$
D_0q^k=\sum_{h=1}^k R_hq^{k-h}+\sum_{h=k+1}^n R_hq^{k-h}.
$$

Die Subtraktion der ersten Summe gibt die retrospektive Formel an. Die verbleibende Summe enthält nur zukünftige Raten. Jeder Exponent $k-h$ ist negativ und abgezinst seine Zahlung bis zum Datum $k$, so dass diese Summe gibt auch die prospektive Formel.
:::
::::

:::esempio{titolo="Zwei Berechnungen zum selben Zeitpunkt"}
Im Darlehen von $2100\,\mathrm{euro}$ bis $10\%$ mit zwei Raten von $1210\,\mathrm{euro}$, unmittelbar nach der ersten Rate bleibt nur noch eine Zahlung zu versteuern. Die prospektive Methode gibt $\dfrac{1210}{1{,}1}=1100\,\mathrm{euro}$. Die retrospektive Methode gibt $2100\cdot1{,}1-1210=1100\,\mathrm{euro}$. Die erste Rate wird in der retrospektiven Berechnung abgezogen, weil sie gerade zum Bewertungsdatum bezahlt wurde. Für ein Level-Zahlungsdarlehen mit $n-k$ gleichen Zahlungen übrig, können wir $D_k=R a_{\overline{n-k}|i}$ schreiben, wo $a_{\overline 0|i}=0$.

::grafico{curve="t,t<1.002?2100*1.1^t:(t<1.004?0/0:1100*1.1^(t-1)),0,2" segmenti="1,2310,1,1100;2,1210,2,0" punti="0,2100;1,2310,vuoto;1,1100;2,1210,vuoto;2,0" etichette="1.06,2380,2310;1.06,1000,1100;2.06,1280,1210" xmin=-0.2 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda=0 titolo="Schuldenverlauf bei einem Kredit über $2100$ Euro zu $10\%$ mit zwei Raten von je $1210$ Euro. Zwischen den Terminen fallen jährlich $10\%$ Zinsen an. Offene Punkte zeigen die Schulden vor den Raten mit $2310$ und $1210$ Euro, ausgefüllte die Schulden danach mit $1100$ und $0$ Euro."}
:::

## Vorzeitige Rückzahlung

:::definizione{#estinzione-anticipata titolo="Vertragliche Ablösung und Marktbewertung"}
Im Modell ohne zusätzliche Gebühren, die Zahlung des Darlehens sofort nach Ratenzahlung $k$ erfordert eine Zahlung von $D_k$. Wenn die Auszahlung einen Bruchteil $\theta$ einer Periode später, mit $0<\theta<1$, und der Vertrag verwendet exponentielle Interpolation, der Betrag steigt auf $D_kq^\theta$. Alle zusätzlichen Gebühren, die in dem Problem angegeben sind, geben Sie an den Zeitpunkten, die sie fällig werden.

Der **Marktwert des Darlehens** ist der Wert der verbleibenden Raten, die zum Bewertungssatz $j$ diskontiert wurden. Zum gleichen Zeitpunkt $k$ ist es

$$
V_k(j)=\sum_{h=k+1}^n R_h(1+j)^{k-h},\qquad j>-1.
$$

Wenn $j=i$, dieser Wert $D_k$ entspricht. Wenn alle verbleibenden Raten positiv sind und mindestens eine bleibt, sinkt der Wert als $j$ steigt, weil jeder Exponent $k-h$ negativ ist. Die vereinbarten Raten sind die in der Bewertung verwendeten Zahlungsströme.
:::

:::esempio{titolo="Saldo nach der Rate und Preis der Forderung"}
Unmittelbar nach einer Ratenzahlung beträgt die einzige Restzahlung in einem Jahr $1210\,\mathrm{euro}$. Der Vertragssatz beträgt $10\%$, so dass der Restbetrag für die Tilgung zu diesem Zeitpunkt $1100\,\mathrm{euro}$ ohne Kosten beträgt. Wenn der Bewertungssatz $21\%$ beträgt, ist der Marktwert $\dfrac{1210}{1{,}21}=1000\,\mathrm{euro}$. Beide Berechnungen verwenden den gleichen Zahlungsfaktor und den Abzinsungsfaktor, der für jede Bewertung angemessen ist. Wenn die Auszahlung sofort erfolgt *vor* der aktuellen Ratenzahlung, muss die Zahlung an diesem Tag fällig auch enthalten sein.

::grafico{f="1210/(1+x/100)" xmin=0 xmax=32 ymin=0 ymax=1400 nomi="j,euro" punti="10,1100;21,1000" segmenti="10,0,10,1100;21,0,21,1000" etichette="11,1180,1100;22,1080,1000" legenda="V_k(j)" titolo="Wert zum Zeitpunkt $k$ der einzigen verbleibenden Zahlung von $1210$ Euro gemäß $V_k(j)=\dfrac{1210}{1+j}$. Der Zinssatz $j$ steht in Prozent auf der horizontalen Achse. Beim Vertragszins von $10\%$ entspricht der Wert der Restschuld von $1100$ Euro. Bei $21\%$ sinkt er auf $1000$ Euro."}
:::

## Nießbrauch und bloßes Eigentum

:::definizione{#usufrutto-nuda-proprieta titolo="Getrennte Bewertung der Anteile"}
Für einen bestimmten Rückzahlungsplan ist der **-Zins-Nur-Wert (Usufruct)** $U(j)$ der Anfangswert der Zinsanteile zum effektiven Bewertungssatz $j>-1$. **Nue Eigenschaft** $N(j)$ ist der Anfangswert der Tilgungsanteile zu demselben Zinssatz. Die beiden Komponenten werden durch

$$
\begin{aligned}
U(j) &= \sum_{k=1}^n I_k(1+j)^{-k},\\[6pt]
N(j) &= \sum_{k=1}^n C_k(1+j)^{-k}.
\end{aligned}
$$

Verwenden Sie den Vertragszinssatz $i$, um die Komponenten des Amortisationsschemas und die Kalkulationszinsrate $j$ zu ermitteln, um sie zu bewerten. Da $I_k+C_k=R_k$ in jedem Zeitraum beträgt der Gesamtwert der Raten $U(j)+N(j)$. Für $j=i$ entspricht diese Summe $D_0$ nach finanzieller Gleichwertigkeit zum Anfangsdatum.
:::

:::esempio{titolo="Bloßes Eigentum bei Ratentilgung"}
Bei einem Kapital von $2000\,\mathrm{euro}$ mit zwei gleichen Anteilen beträgt jede Rate $1000\,\mathrm{euro}$. Wenn $j=10\%$, der Haupt-nur-Wert ist

$$
N(j)=\frac{1000}{1{,}1}+\frac{1000}{1{,}1^2}
=\frac{210000}{121}\,\mathrm{euro}\approx1735{,}54\,\mathrm{euro}.
$$

Wenn der Vertragssatz $5\%$ beträgt, sind die gleichen Zinsanteile $100$ und $50\,\mathrm{euro}$. Ihr Anfangswert bei $10\%$ beträgt etwa $132{,}23\,\mathrm{euro}$. Um einen gleichberechtigten Zeitplan mit $n$ Raten zu bewerten, genügt es daher, $N(j)=\dfrac{D_0}{n}a_{\overline n|j}$ für die Hauptkomponente zu verwenden und die abnehmende Reihenfolge der Zinszahlungen für die zinslose Komponente zu diskontieren.
:::

## Zinssatzänderung

:::definizione{#tasso-variabile titolo="Neuberechnung der Rate auf Grundlage der Restschuld"}
Angenommen, dass sich der Kurs unmittelbar nach der Ratenzahlung $k$ von $i$ auf $j\geq0$ ändert und die Endlaufzeit gleich bleibt. Wenn alle übrigen $m=n-k$ Raten gleich sein sollen, verwenden Sie $D_k$ als Hauptgrundsatz eines neuen Zahlungsplans zum Zeitpunkt $k$. Die neue Rate und der erste Zinsanteil nach der Änderung sind

$$
R_{\mathrm{nuova}}=\frac{D_k}{a_{\overline m|j}},
\qquad I_{k+1}=jD_k.
$$

Die bereits angewandten Sätze bleiben durch Ratenzahlung $k$ in Zinsintensität. Der neue Satz gilt für Zeiträume nach der Änderung. Wenn der Vertrag weitere Zinsrückstellungen verlangt, ist der Saldo, der an jedem Reset-Datum aussteht, der Ausgangspunkt der nächsten Berechnung.
:::

:::esempio{titolo="Zinssatzänderung nach einer Zahlung"}
Ein Schuldner hat gerade die aktuelle Rate gezahlt und muss noch $1100\,\mathrm{euro}$. Eine jährliche Zahlung bleibt bestehen und der Zinssatz ändert sich von $10\%$ auf $5\%$. Das letzte Jahr hat einen Zinssatz von $55\,\mathrm{euro}$, so dass die neue einmalige Rate von $1155\,\mathrm{euro}$. Da die Aktualisierung nach der laufenden Zahlung erfolgt, ist ihr Betrag bereits in die Berechnung der Schulden in Höhe von $1100\,\mathrm{euro}$ einbezogen.
:::

:::osservazione
Die Neuaushandlung kann eine sofortige Extrazahlung $X$ und eine neue Laufzeit von $m$ Zeiträumen umfassen. Wenn $0\leq X<D_k$, der Hauptfinanzierungsbetrag $D_k-X$ beträgt. Die neue Zahlung in Verzug ist $\dfrac{D_k-X}{a_{\overline m|j}}$. Wird stattdessen die Ratenzahlung festgelegt und die neue Laufzeit angestrebt, so ist für $j>0$ nur eine endliche Laufzeit möglich, wenn die Zahlung $j(D_k-X)$ übersteigt. Dieses Produkt ist das Interesse der ersten Periode. Wenn die Zahlung gleich diesem Betrag, bleibt der Restbetrag konstant. Wenn sie kleiner ist, steigt der Saldo, wenn unbezahlte Zinsen aktiviert werden.
:::

:::esempio{titolo="Unveränderte Rate und verringerte Schlussrate"}
Nach einer außerordentlichen Auszahlung beträgt das verbleibende Kapital $1000\,\mathrm{euro}$. Die übrigen Zeiträume sind mit $10\%$ zu rechnen. Behält der Schuldner die Rate von $600\,\mathrm{euro}$, so ist die Schuld nach der ersten Periode $1000\cdot1{,}1-600=500\,\mathrm{euro}$ wert. Vor der zweiten Rate beträgt der ausstehende Restbetrag $550\,\mathrm{euro}$, so dass die Rate den Plan mit einer reduzierten Zahlung abschließt. Wenn der aufgelaufene Saldo die reguläre Rate noch überstieg, würde der Zeitplan für einen anderen Zeitraum fortgesetzt. Die aufeinanderfolgenden Salden bestimmen daher sowohl die Anzahl der vollen Raten als auch den Betrag der kleineren Endzahlung. Die Berechnung beginnt mit dem Restbetrag nach der zusätzlichen Zahlung, da der zu diesem Zeitpunkt zurückgezahlte Kapitalbetrag keine Zinsen mehr aufnimmt.
:::
