---
titolo: "Finanzielle Äquivalenz und Bewertung von Zahlungsströmen"
sommario: "Zahlungsströme zu bestimmten Zeitpunkten bewerten, Schulden ersetzen und Zahlungspläne nach einer vorgegebenen Zinsregel vergleichen."
---

## Beträge, Fälligkeiten und Bezugszeitpunkt

:::definizione{#valore-finanziario titolo="Finanzieller Wert eines Zahlungsstroms"}
Eine Zahlung ist durch ihren Betrag und ihren Zeitpunkt bestimmt. Ein **sicherer Zahlungsstrom** ist eine Liste von Paaren $(t_k,C_k)$. Dabei bezeichnet $t_k$ den Zahlungszeitpunkt und $C_k$ den Betrag. Alle Zeitpunkte werden vom selben festgelegten Ursprung aus in derselben Zeiteinheit gemessen. Aus Sicht der bewertenden Person steht $C_k>0$ für eine Einzahlung und $C_k<0$ für eine Auszahlung. Wechselt man von der Sicht des Schuldners zu der des Gläubigers, kehren sich die Vorzeichen aller Zahlungen zwischen beiden um.

Soll $i>-1$ die konstante effektive Rate pro Zeiteinheit, $q=1+i$ der ein-Periode Aufzinsungsfaktor und $v=q^{-1}$ der entsprechende Abzinsungsfaktor sein. Das **fokale Datum** $\tau$ ist der Zeitpunkt, an dem alle Beträge bewertet werden. Der Wert des Streams an diesem Datum ist

$$
V(\tau)=\sum_{k=1}^{n} C_k q^{\tau-t_k}.
$$

Der Exponent $\tau-t_k$ ist der signierte Unterschied zwischen den Daten. Für $t_k<\tau$ wird die Zahlung kumuliert, für $t_k>\tau$ wird sie vergünstigt und für $t_k=\tau$ ist ihr Wert unverändert. Die resultierenden Beträge können addiert werden, da sie alle zum gleichen Zeitpunkt bewertet werden.
:::

:::esempio{titolo="Bezugszeitpunkt zwischen einer Ein- und einer Auszahlung"}
Ein Unternehmen kassiert $100$ Euro nach einem Jahr und zahlt $121$ Euro nach drei Jahren. Der Schwerpunkt liegt auf dem Ende des zweiten Jahres, und den effektiven Jahreszins beträgt $10\%$. Aus der Sicht des Unternehmens gibt dies

$$
\begin{aligned}
V(2)&=100q^{2-1}-121q^{2-3}\\[6pt]
    &=100\cdot1{,}1-\frac{121}{1{,}1}=0.
\end{aligned}
$$

::grafico{xmin=0 xmax=4 ymin=-175 ymax=175 nomi="t,C" vettori="1,0,1,100,100;3,0,3,-121,−121" punti="2,0,pieno" titolo="Der ursprüngliche Zahlungsstrom umfasst einen Eingang von 100 Euro zum Zeitpunkt 1 und eine Auszahlung von 121 Euro zum Zeitpunkt 3. Der Punkt auf der Achse markiert den Bewertungsstichtag."}

Der Nullwert bedeutet, dass die Einzahlung zur Zeit $1$ bis zur Zeit $3$ investiert wurde, um die Auszahlung zu zahlen. Die beiden Ereignisse sind zwei Jahre auseinander, so dass der endgültige Endwert $100q^2=121$ Euro beträgt.
:::

:::osservazione
Die Bewertung ist linear in den Zahlungsbeträgen. Sind eine Forderung von $250$ Euro und eine Rechnung für $40$ Euro am gleichen Tag fällig, beträgt der Nettobetrag zu diesem Zeitpunkt $210$ Euro. Sie können vor Änderung des Bewertungsdatums kombiniert werden, da ihre Exponenten die gleichen sind. Fällt die Forderung vor der Rechnung fällig, so unterscheiden sich die beiden Faktoren und die Beträge sind gesondert zu bewerten.
:::

## Äquivalenz und Wechsel des Bewertungsstichtags

::::teorema{#equivalenza titolo="Äquivalenz bei Zinseszins"}
Zwei Zahlungspläne sind **finanzieller Äquivalent** nach einem bestimmten Aufzinsungsgesetz zu einem bestimmten Zeitpunkt, wenn ihre Werte zu diesem Zeitpunkt gleich sind. Bei Verzinsung mit Zinseszins mit konstantem Zinssatz $i>-1$ sind zwei zum Zeitpunkt $\tau$ äquivalente Zeitpläne zu jedem Zeitpunkt $\sigma$ gleich. Auch die Reihenfolge ihrer Werte bleibt erhalten.

:::dimostrazione
Die Änderung des Bewertungsdatums von $\tau$ auf $\sigma$ vervielfacht den Wert jeder Zahlung um denselben positiven Faktor $q^{\sigma-\tau}$. Tatsächlich

$$
C_k q^{\sigma-t_k}=q^{\sigma-\tau}C_kq^{\tau-t_k}.
$$

Summe über $k$ gibt $V(\sigma)=q^{\sigma-\tau}V(\tau)$. So für den Unterschied zwischen zwei Zeitplänen $A$ und $B$ haben wir

$$
V_A(\sigma)-V_B(\sigma)=q^{\sigma-\tau}\bigl(V_A(\tau)-V_B(\tau)\bigr).
$$

Der Faktor ist positiv. Der Unterschied hat daher das gleiche Zeichen an beiden Daten und insbesondere wird in beiden, wenn es in einem storniert.
:::
::::

:::esempio{titolo="Wahl eines rechenvereinfachenden Stichtags"}
Vergleichen Sie heute eine Zahlung von $1000$ Euro mit einer Zahlung von $1210$ Euro in zwei Jahren bei jährlich $10\%$ Zinsen. Mit Ende des zweiten Jahres als Brenntag ist die erste Zahlung $1000q^2=1210$ Euro wert und die zweite bereits mit $1210$ Euro bewertet. Zum Zwischentermin würde jeder $1100$ Euro wert sein. Die Wahl eines der bestehenden Zahlungstermine als Brenntag hinterlässt mindestens einen Betrag, der keine Anpassung erfordert.
:::

:::attenzione
Die Unabhängigkeit des Bewertungsdatums erfordert ein multiplikatives Aufzinsungsgesetz. Betrachten Sie Einfache Verzinsung bei $10\%$ pro Jahr, mit Faktor $1+i(t-s)$ zwischen den Daten $s$ und $t$. Eine Zahlung von $100$ Euro heute und eine Zahlung von $120$ Euro in zwei Jahren sind beide $120$ Euro zu Zeit $2$. Zur Zeit $1$ Der erste Wert $110$ Euro, während die zweite $\dfrac{120}{1{,}1}\approx109{,}09$ Euro. Die beiden Ergebnisse unterscheiden sich, weil $1{,}1^2=1{,}21$ während der einfache Faktor von zwei Jahren ist $1{,}2$.

::grafico{f="100*(1+0.1*x)" curve="t,120/(1+0.1*(2-t)),0,2" xmin=0 xmax=2.3 ymin=94 ymax=124 nomi="t,euro" legenda="100(1+0{,}1t);\dfrac{120}{1+0{,}1(2-t)}" punti="0,100,pieno;2,120,pieno;1,110,pieno;1,109.09,vuoto" segmenti="1,94,1,110" titolo="Werte zum Zeitpunkt $t$ bei einfacher Verzinsung mit 10 % für heute verfügbare 100 Euro und zum Zeitpunkt 2 fällige 120 Euro. Die Kurven schneiden sich in $t=0$ und $t=2$. In $t=1$ betragen die Werte 110 Euro und 109,09 Euro."}
:::

:::osservazione
Gleichwertigkeit mit einem bestimmten Satz bedeutet nicht Gleichwertigkeit mit einem anderen Satz. Die Zahlung von $1210$ Euro nach zwei Jahren und die Zahlung von $1000$ Euro heute haben den gleichen Wert zu $10\%$. Bei $5\%$ ist der Barwert des ersten $\dfrac{1210}{1{,}05^2}\approx1097{,}51$ Euro. Der zweite bleibt $1000$ Euro wert, da sein Zahlungsdatum der Bewertungstermin ist. Die Änderung des Termins zu einem festen Satz vervielfacht jeden Term um denselben Faktor. Die Änderung des Satzes betrifft jede Laufzeit unterschiedlich nach ihrem Zahlungstag.
:::

## Umschuldung und unbekannte Beträge

:::definizione{#capitale-unico titolo="Äquivalente Einmalzahlung"}
Hier werden in einem Schuldenplan die geschuldeten Beträge mit positiven Beträgen dargestellt. Wenn wir signierte Zahlungsströme aus der Perspektive des Kreditnehmers verwenden, hat jeder Betrag das entgegengesetzte Zeichen, einschließlich der Ersatzzahlung. Bei Verzinsung mit Zinseszins mit konstantem Zinssatz $i>-1$ entspricht eine einmalige Zahlung $X$ an einem bestimmten Tag $T$ den Schulden $(t_k,C_k)$, wenn

$$
X=\sum_{k=1}^{n}C_k q^{T-t_k}.
$$

Die Gleichungwerte sind die Beträge direkt zum Datum $T$. Wird eine Ratenzahlung früher geleistet, so muss ihr Wert auf $T$ kumuliert und vom Wert der Schulden zu diesem Zeitpunkt abgezogen werden.
:::

:::esempio{titolo="Saldo nach einer Anzahlung"}
Eine Schuld von $1210$ Euro läuft nach zwei Jahren ab. Der Kreditnehmer zahlt $500$ Euro nach einem Jahr und vertagt den Restbetrag $X$ auf das dritte Jahr. Bei jährlicher Zinsermäßigung von $10\%$ ist die Gleichung zum ursprünglichen Fälligkeitstermin

$$
\begin{aligned}
1210&=500q+Xq^{-1}\\[6pt]
X&=q(1210-500q)\\[6pt]
 &=1{,}1(1210-550)=726.
\end{aligned}
$$

Am Ende des zweiten Jahres ist die Teilzahlung $550$ Euro wert, so dass der ausstehende Restbetrag $660$ Euro beträgt. Ein Jahr später ist dieser Saldo $726$ Euro wert. Zum ersten Zeitpunkt ist der ursprüngliche Zeitplan $1210q^{-2}=1000$ Euro wert. Der neue Zeitplan hat den gleichen Wert, da sein Barwert $500q^{-1}+726q^{-3}=1000$ Euro beträgt.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=4.6 ymin=-2.6 ymax=0.45 linee="-0.2,0 4.2,0;0,-0.07 0,0.07;1,-0.07 1,0.07;2,-0.07 2,0.07;3,-0.07 3,0.07;4,-0.07 4,0.07;-0.2,-1.7 4.2,-1.7;0,-1.77 0,-1.63;1,-1.77 1,-1.63;2,-1.77 2,-1.63;3,-1.77 3,-1.63;4,-1.77 4,-1.63" vettori="4.1,0,4.45,0;4.1,-1.7,4.45,-1.7;2,0,2,-1.21,1210;1,-1.7,1,-2.2,500;3,-1.7,3,-2.426,726" unicolore=1 etichette="4.3,0.15,t;-0.05,0.15,0;0.95,0.15,1;1.95,0.15,2;2.95,0.15,3;3.95,0.15,4;4.3,-1.55,t;-0.05,-1.55,0;0.95,-1.55,1;1.95,-1.55,2;2.95,-1.55,3;3.95,-1.55,4" titolo="Die Pfeile nach unten zeigen die Zahlungen des Schuldners in Euro. Oben steht der ursprüngliche Plan mit 1210 Euro zum Zeitpunkt 2, unten der Ersatzplan mit 500 Euro zum Zeitpunkt 1 und 726 Euro zum Zeitpunkt 3."}
:::

:::osservazione
Wenn die Ersatzzahlungen $a_1X,\ldots,a_mX$ zu den Zeitpunkten $s_1,\ldots,s_m$ sind, mit den angegebenen Koeffizienten $a_j>0$, kann der unbekannte $X$ ausgerechnet werden. Wenn Sie $V_{\mathrm{debiti}}(0)$ für den Barwert des ursprünglichen Plans schreiben, erhalten Sie

$$
X=\frac{V_{\mathrm{debiti}}(0)}
{\sum_{j=1}^{m} a_j q^{-s_j}}.
$$

Bei zwei gleichen Zahlungen sind die Koeffizienten jeweils $1$. Wenn die zweite Zahlung doppelt so hoch sein muss, beträgt der Koeffizient $1$ bzw. $2$. Eine solche Bedingung ist notwendig, um die beiden einzelnen Beträge aus einer einzigen Wertgleichung zu bestimmen.
:::

:::esempio{titolo="Bewertung eines Zahlungsplans mit proportionalen Anteilen"}
Eine Schuld von $310$ EUR zum Zeitpunkt $1$ wird durch zwei Zahlungen ersetzt. Die erste, zum Zeitpunkt $0$, ist $X$ und die zweite, zum Zeitpunkt $2$, ist $2X$. Bei $10\%$ Zinserhöhungen jährlich beträgt die Wertgleichung zum Zeitpunkt $1$ $310=qX+2q^{-1}X$. Der Koeffizient von $X$ beträgt $\dfrac{321}{110}$, so dass die erste Zahlung $\dfrac{34100}{321}\approx106{,}23$ Euro und die zweite das Doppelte dieses Wertes ist. Bei Verträgen, die den nächstliegenden Cent angeben, wird jede Rundungsdifferenz in der Endzahlung beglichen.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=3.6 ymin=-2.9 ymax=0.45 linee="-0.2,0 3.2,0;0,-0.07 0,0.07;1,-0.07 1,0.07;2,-0.07 2,0.07;3,-0.07 3,0.07;-0.2,-1.6 3.2,-1.6;0,-1.67 0,-1.53;1,-1.67 1,-1.53;2,-1.67 2,-1.53;3,-1.67 3,-1.53" vettori="3.1,0,3.45,0;3.1,-1.6,3.45,-1.6;1,0,1,-1.24,310;0,-1.6,0,-2.025,X;2,-1.6,2,-2.45,2X" unicolore=1 etichette="3.3,0.15,t;-0.05,0.15,0;0.95,0.15,1;1.95,0.15,2;2.95,0.15,3;3.3,-1.45,t;-0.05,-1.45,0;0.95,-1.45,1;1.95,-1.45,2;2.95,-1.45,3" titolo="Zahlungen des Schuldners als Pfeile nach unten. Oben die Schuld von 310 Euro zum Zeitpunkt 1, unten die Zahlungen $X$ zum Zeitpunkt 0 und $2X$ zum Zeitpunkt 2 mit $X\approx106{,}23$ Euro."}
:::

## Bestimmung der gemeinsamen Fälligkeit

:::definizione{#scadenza-comune titolo="Äquivalente Fälligkeit für einen vorgegebenen Kapitalbetrag"}
Soll $X>0$ die angegebene Ersatzzahlung und $V>0$ der Barwert des zu ersetzenden Zeitplans sein. Bei Verzinsung mit Zinseszins zu konstanten Zinsen $i>-1$ ist das **übliche Fälligkeitstermin** eine Zeit $T$, für die $Xq^{-T}=V$. Wenn $i\ne0$, unter Logarithmen in $q^T=\dfrac{X}{V}$ ergibt

$$
T=\frac{\log\!\left(\frac{X}{V}\right)}{\log q}.
$$

Da $\log q\ne0$ ist die echte Lösung einzigartig. Für $i>0$ entspricht die Bedingung $T\ge0$ $X\ge V$. Für $-1<i<0$ wird der Zustand $X\le V$, weil $\log q$ negativ ist. Für $i=0$ ist jeder Fälligkeitstag gleich, wenn $X=V$, während wenn $X\ne V$ kein gleichwertiges Fälligkeitstermin ist.
:::

:::esempio{titolo="Fälligkeit aus bekannten Potenzen"}
Der Barwert eines Zahlungsplans beträgt $400$ Euro. Der vereinbarte Ersatzbetrag beträgt $576$ Euro und der jährliche Zinssatz $20\%$. Da $\dfrac{576}{400}=1{,}44=1{,}2^2$ EUR für das zweite Jahr gezahlt werden, entspricht die Zahlung $576$ EUR.

::grafico{f="576*1.2^(-x);400" xmin=0 xmax=4.2 ymin=200 ymax=600 nomi="T,euro" legenda="576\cdot1{,}2^{-T};V=400" punti="2,400,pieno" segmenti="2,200,2,400" titolo="Barwert von 576 Euro in Abhängigkeit von der Fälligkeit $T$ bei 20 % Zinseszins. Die Kurve erreicht das Niveau $V=400$ bei $T=2$."}

Das Verhältnis zwischen dem vereinbarten Betrag und dem Barwert ist der erforderliche Aufzinsungsfaktor. Wenn der Vertrag nur vollständige Jahresfristen erlaubt, ist eine Lösung zwischen zwei Jahrestagen mit dieser Beschränkung unvereinbar und kann zu einem zugelassenen Zeitpunkt neu berechnet werden.
:::

## Finanzmathematische mittlere Fälligkeit

:::definizione{#scadenza-media titolo="Fälligkeit der Nominalsumme"}
Let $C_k>0$ sind die Beträge in einem Zahlungsplan und $t_k\ge0$ ihre Fälligkeit. Der **gleichwertige durchschnittliche Fälligkeitstermin** ist der gleichwertige Fälligkeitstermin, an dem die Summe der Nominalbeträge $S=\sum_k C_k$ als Ersatzzahlung gewählt wird. Bei Verzinsung mit Zinseszins zu konstanten Zinsen $i>-1$, mit $i\ne0$ haben wir

$$
q^{-T}=\sum_{k=1}^{n}w_k q^{-t_k},
\qquad w_k=\frac{C_k}{S}.
$$

Die Gewichte $w_k$ sind positiv und summieren sich auf eins. Wir berechnen daher den gewichteten Durchschnitt der Abzinsungsfaktoren und finden das Datum mit diesem Faktor.
:::

::::teorema{titolo="Lage der mittleren Fälligkeit"}
Wenn alle Beträge positiv sind und $i\ne0$, liegt der gleichwertige durchschnittliche Fälligkeitstermin unter Zinsen zwischen dem ersten und letzten Fälligkeitstermin. Wenn mindestens zwei Daten abweichen, liegt die äquivalente Zeit strikt innerhalb des Intervalls.

:::dimostrazione
Der Faktor $q^{-T}$ ist ein gewichteter Durchschnitt der Faktoren $q^{-t_k}$, also liegt er zwischen ihrem Minimum und Maximum. Wenn die Daten unterschiedlich sind, sind beide Ungleichungen streng, weil jedes Gewicht positiv ist. Funktion $t\mapsto q^{-t}$ ist eng monoton, da $q\ne1$ daher die Zwischendaten genau mit den Zwischenfaktoren verbindet.
:::
::::

:::esempio{titolo="Abweichung vom arithmetischen Mittel"}
Ersetzen Sie $100$ Euro heute und $100$ Euro in zwei Jahren mit $200$ Euro zum durchschnittlichen Fälligkeitstermin. Bei $10\%$ Zinseszins $q^{-T}=\dfrac{1+q^{-2}}{2}=\dfrac{221}{242}$. Es folgt $T=\dfrac{\log\!\left(\frac{242}{221}\right)}{\log(1{,}1)}\approx0{,}9524$ Jahre. Im kaufmännischer Diskont zu $10\%$, ist der Barwert $100+100(1-0{,}1\cdot2)=180$ Euro. Gleichung $200(1-0{,}1T)=180$ gibt $T=1$ Jahr.

::grafico{f="1.1^(-x)" xmin=-0.15 xmax=2.3 ymin=0.78 ymax=1.04 nomi="t,fattore" legenda="1{,}1^{-t}" segmenti="0,1,2,0.82645;0.9524,0.78,0.9524,0.91322;1,0.78,1,0.91322" punti="0,1,pieno;2,0.82645,pieno;1,0.91322,vuoto;0.9524,0.91322,pieno" etichette="0.84,0.795,T;1.03,0.795,1" titolo="Die Sehne verbindet die Abzinsungsfaktoren beider Fälligkeiten. Ihr Mittelpunkt hat die Ordinate $\dfrac{221}{242}$ und die Abszisse 1. Die Kurve erreicht dieselbe Ordinate bei $T\approx0{,}9524$."}
:::

:::osservazione
Beim kaufmännischen Diskont mit dem Diskontsatz $d\ne0$ und positiven Abzinsungsfaktoren ab dem Zeitpunkt null ist der Barwert eines Kapitals $S$ mit Fälligkeit zum Zeitpunkt $T$ gleich $S(1-dT)$. Setzt man diesen Wert gleich $\sum_k C_k(1-dt_k)$, so kürzen sich die nominalen Beträge und der Faktor $d$ heraus. Man erhält das gewichtete arithmetische Mittel $\bar t=\sum_k w_k t_k$. Bei Zinseszins ergibt sich dasselbe Mittel im Grenzfall $i\to0$. Dazu setzt man $z=\log q$ und beachtet, dass die Funktion $-\log\!\left(\sum_k w_k e^{-zt_k}\right)$ an der Stelle $z=0$ den Wert null und die Ableitung $\bar t$ hat. Der Quotient dieser Funktion und $z$ strebt daher gegen $\bar t$.
:::

:::osservazione
Bei Verzinsung mit Zinseszins mit positivem Zinssatz, wenn mindestens zwei Fälligkeitstermine abweichen, geht der durchschnittliche Fälligkeitstermin dem gewichteten arithmetischen Mittelwert der Daten voraus. Die Funktion $t\mapsto q^{-t}$ ist streng konvex, weil ihr zweiter Ableitung $(\log q)^2q^{-t}>0$ ist. Jensens Ungleichung gibt $q^{-\bar t}<\sum_k w_kq^{-t_k}=q^{-T}$. Da der Abzinsungsfaktor abnimmt, ergibt sich daraus, dass $T<\bar t$. Dies erklärt die Richtung der Differenz im Beispiel mit zwei Zahlungen von $100$ Euro. Das gewichtete arithmetische Mittel bleibt eine gute Annäherung, wenn die Rate nahe Null liegt.
:::

:::attenzione
Die Fälligkeitstermine sind nur dann an das durchschnittliche Fälligkeitstermin gebunden, wenn die Gewichte positiv sind. Betrachten Sie heute einen Eingang von $200$ Euro und einen Aufwand von $100$ Euro in einem Jahr. Ihre Unterschrift beträgt $100$ Euro. Al $10\%$ der Barwert des Plans ist $200-\dfrac{100}{1{,}1}\approx109{,}09$ Euro. Eine einheitliche Zahlung von $100$ EUR mit einem Barwert von mehr als $100$ muss der Nullzeit vorausgehen. Der Aufwand hat ein negatives Gewicht, so dass der gewichtete Durchschnitt der Faktoren außerhalb des Bereichs der ursprünglichen Faktoren liegen kann.
:::

## Unterschiedliche Effektivzinssätze je Periode

:::definizione{#tassi-variabili titolo="Produkt der Periodenfaktoren"}
Betrachten Sie eine Reihenfolge von Ganzzahldaten. $i_h>-1$ sei die effektive Rate für den Zeitraum von $h-1$ bis $h$, und $q_h=1+i_h$ sei sein Aufzinsungsfaktor. Zwischen Ganzzahldaten $s<t$ ist der Gesamtfaktor

$$
r(s,t)=\prod_{h=s+1}^{t}q_h.
$$

Der erste Faktor ist $q_{s+1}$, da das Kapital am Ende des Zeitraums $s$ zur Verfügung steht. Um einen Betrag von $t$ zurück zu $s$ zu diskontieren, teilen Sie durch das gleiche Produkt. Eine Zwischeneinlage erhält Zinsen nur in den Zeiträumen nach ihrem Einlagedatum.
:::

:::esempio{titolo="Zwischeneinzahlung auf ein Konto"}
Ein Konto beginnt mit $1000$ Euro. Am Ende des ersten Jahres werden $200$ Euro hinzugefügt. Die effektiven Sätze für die ersten beiden Jahre betragen $5\%$ bzw. $10\%$. Unmittelbar vor der Einzahlung beträgt der Restbetrag $1050$ Euro, so dass er unmittelbar danach $1250$ Euro beträgt. Im zweiten Jahr ist es $1250\cdot1{,}1=1375$ Euro wert. Wir können es auch berechnen, indem wir die beiden Beträge separat verfolgen. Das Anfangskapital produziert $1000\cdot1{,}05\cdot1{,}1=1155$ Euro, während die Auszahlung auf die Zeit $1$ produziert $200\cdot1{,}1=220$ Euro.

::grafico{curve="t,1000*1.05^t,0,1;t,1250*1.1^(t-1),1,2" xmin=0 xmax=2.3 ymin=900 ymax=1400 nomi="t,euro" legenda="\text{Erstes Jahr, }5\%;\text{Zweites Jahr, }10\%" punti="0,1000,pieno;1,1050,vuoto;1,1250,pieno;2,1375,pieno" segmenti="1,1050,1,1250" titolo="Kontostand im Zeitverlauf. Der senkrechte Abschnitt zum Zeitpunkt 1 zeigt die Einzahlung von 200 Euro, die das Guthaben von 1050 auf 1250 Euro erhöht. Am Ende des zweiten Jahres beträgt es 1375 Euro."}
:::

:::osservazione
Ohne Zwischenlagerungen lässt die Umkehrung der Reihenfolge der Faktoren ihr Produkt unverändert. Im Konto Beispiel, Umkehrung der Preise macht die zusätzliche Einzahlung verdienen $5\%$, so dass ihr Endwert $210$ Euro. Der ursprüngliche Leitsatz wächst immer noch auf $1155$ Euro, so dass der Schlusssaldo auf $1365$ Euro sinkt. Die konstante jährliche Rate entspricht einem Produkt von $n$ Faktoren, indem das Produkt auf die Leistung $\dfrac{1}{n}$ erhöht und eine subtrahiert wird.
:::

## Wertübertragungsfaktoren zwischen zwei Zeitpunkten

:::definizione{#leggi-due-variabili titolo="Zinsmodell mit zwei Variablen"}
Der **Aufzinsungsfaktor** $r(s,t)>0$ ist der Wert zum Zeitpunkt $t$ eines zum Zeitpunkt $s\le t$ verfügbaren Euro. Es wird angenommen, dass $r(t,t)=1$. Das Gesetz ist multiplikativ, wenn, für jeden $s\le t\le u$,

$$
r(s,u)=r(s,t)r(t,u).
$$

Dies besagt, dass das direkte Verschieben von $s$ auf $u$ den gleichen Wert wie das Verschieben in zwei Schritten ergibt. Im Gegensatz zu dem Faktor $q^{t-s}$ einer konstanten zusammengesetzten Drehzahl kann ein Zwei-Variablen-Gesetz in Abständen von derselben Duration unterschiedliche Faktoren zuweisen.
:::

::::teorema{titolo="Darstellung mithilfe eines Einheitskontos"}
$r$ sei ein positives Aufzinsungsgesetz mit $r(t,t)=1$ für die Daten $t\ge0$. Das Gesetz ist multiplikativ, wenn und nur, wenn es eine positive Funktion $a(t)$ mit $a(0)=1$ so dass $r(s,t)=\dfrac{a(t)}{a(s)}$ für $s\le t$.

:::dimostrazione
Wenn das Gesetz multiplikativ ist, definieren Sie $a(t)=r(0,t)$. Multiplikierbarkeit ergibt $a(t)=a(s)r(s,t)$. Da $a(s)>0$ gibt die Division durch $a(s)$ das erforderliche Verhältnis an. Umgekehrt ergibt das Produkt $r(s,t)r(t,u)$, wenn die Darstellung vorhanden ist, $\dfrac{a(t)}{a(s)}\dfrac{a(u)}{a(t)}=\dfrac{a(u)}{a(s)}=r(s,u)$.
:::
::::

:::esempio{titolo="Bewertung bei variablem Zinsmodell"}
Sia $a(1)=1{,}05$, $a(2)=1{,}155$ und $a(3)=1{,}21275$. Der Wert zum Zeitpunkt $2$ von $210$ Euro empfangen zum Zeitpunkt $1$ und $315$ Euro empfangen zum Zeitpunkt $3$ ist

$$
210\frac{a(2)}{a(1)}+315\frac{a(2)}{a(3)}
=210\cdot1{,}1+\frac{315}{1{,}05}=531.
$$

Bei einem Betrag von $C$ zum Zeitpunkt $t$ ist der Faktor $a(\tau)$ zu jeder Zeit gemeinsam. Folglich beträgt der Wert des Plans $V(\tau)=a(\tau)\sum_k\dfrac{C_k}{a(t_k)}$, und die Äquivalente bleiben bei der Änderung des Datums auch bei variablen Zinssätzen, sofern das Gesetz unteilbar ist.
:::

:::richiamo{titolo="Deterministische Zinsintensität"}
Wenn $\delta(t)$ die Zinsintensität ist und über die betrachteten Intervalle integrierbar ist, ist der Faktor von $s$ bis $t$ $r(s,t)=\exp\!\left(\int_s^t\delta(u)\,\mathrm du\right)$. Die Additivität des Integral über die benachbarten Intervalle impliziert Multiplikierbarkeit der Faktoren. Wenn die Zinsintensität $\delta_1$ für ein Jahr und $\delta_2$ für das folgende Jahr beträgt, beträgt der Faktor $e^{\delta_1+\delta_2}$ für zwei Jahre.
:::

:::osservazione
Angesichts der Abzinsungsfaktoren $v(0,s)=a(s)^{-1}$ und $v(0,t)=a(t)^{-1}$ ab Zeit Null ist der Wert zum Zeitpunkt $s$ eines Euro, der zum Zeitpunkt $t$ verfügbar ist, $\dfrac{v(0,t)}{v(0,s)}$. Wenn beispielsweise $v(0,1)=0{,}96$ und $v(0,3)=0{,}864$ EUR am Tag $3$ $0{,}9$ EUR am Tag $1$ wert sind. Tatsächlich sind $0{,}9$ Euro am Tag $1$ und ein Euro am Tag $3$ heute beide $0{,}864$ Euro wert. Das Kapitel über die Termstruktur verwendet diese Verhältnisse, um die Forward-Faktoren zu berechnen.
:::

## Vergleich von Zahlungsplänen

:::definizione{#confronto-operazioni titolo="Vergleich zum selben Stichtag"}
Um zwei Zeitpläne zu vergleichen, nehmen Sie die Perspektive der gleichen Partei, wenden Sie das gleiche Aufzinsungsgesetz und Wert beide am gleichen Datum. Für einen Schuldner, der zwischen nur Zahlungen wählen muss, können beide Kosten mit positiven Beträgen dargestellt werden. Der Zeitplan mit den niedrigeren Kosten ist weniger teuer. Wenn die Zahlungsströme des Kreditnehmers unterzeichnet werden, hat der weniger teure Zeitplan den höheren algebraischen Wert, weil die Ausgaben negativ sind.
:::

:::esempio{titolo="Indifferenzschwelle zwischen zwei Zahlungen"}
Ein Lieferant verlangt heute $500$ Euro oder $550$ Euro in einem Jahr. Bei $10\%$ Zinserhöhungen pro Jahr beträgt die latente Zahlung heute $550q^{-1}=500$ Euro, so dass die beiden Termine gleich sind. Die aufgeschobene Zahlung ist bei $5\%$ ca. $523{,}81$ EUR und die sofortige Zahlung ist weniger kosten. Die aufgeschobene Zahlung ist bei $15\%$ ca. $478{,}26$ EUR und kostet weniger als die sofortige Zahlung. Der Break-even-Satz hängt vom Verhältnis der beiden Beträge ab, während die heutigen Kosten der latenten Zahlung mit steigendem Zinssatz sinken.

::grafico{f="550/(1+x/100);500" xmin=0 xmax=20 ymin=400 ymax=600 nomi="i,euro" legenda="\dfrac{550}{1+i};500" punti="10,500,pieno;5,523.81,vuoto;15,478.26,vuoto" segmenti="10,400,10,500" titolo="Barwert der aufgeschobenen Zahlung von 550 Euro in Abhängigkeit vom jährlichen Zinssatz $i$ in Prozent und Kosten der Sofortzahlung. Die Linien schneiden sich bei 10 %."}
:::

:::osservazione
Enthält ein Zeitplan eine sofortige Gebühr oder eine Kostenaufwendung zu einem späteren Zeitpunkt, so werden die Kosten zum Zeitpunkt des Eintritts der Bewertung erfasst. Im Lieferantenbeispiel erhöht die Zuführung einer Vorschussgebühr von $20$ Euro zur latenten Zahlung ihre derzeitigen Kosten von $500$ auf $520$ Euro zu einem Satz von $10\%$. Der Kostenvergleich umfasst daher zu ihren eigenen Terminen zusätzliche Zahlungsströme. Das Kapitel über die Investitionsbewertung wendet die gleiche Bewertungsmethode für Projekte mit sowohl Ausgaben als auch Einnahmen an.
:::
