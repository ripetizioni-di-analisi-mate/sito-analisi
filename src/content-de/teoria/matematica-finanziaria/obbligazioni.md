---
titolo: "Anleihen, Kurse und Renditen"
sommario: "Kurse von Kupon- und Nullkuponanleihen, Endfälligkeitsrendite, Stückzinsen, Kurs ohne Stückzinsen und während der Haltedauer erzielte Rendite."
---

## Nullkuponanleihen

:::definizione{#zero-coupon titolo="Kurs und Rendite einer Nullkuponanleihe"}
Der Preis einer Anleihe ist der Betrag, den der Käufer am Abwicklungstag zahlt. Im Vertrag ist festgelegt, welche Beträge dem Inhaber zu welchen Zeitpunkten zustehen. Eine **Nullkuponanleihe** (Zero Coupon Bond, kurz ZCB) sieht nur eine einzige künftige Zahlung vor. Ihr Rückzahlungsbetrag $M>0$ wird in $T>0$ Jahren fällig. Bei Zinseszins entspricht der effektiven Jahresrendite $y>-1$ der Preis $P$ gemäß

$$
P=\frac{M}{(1+y)^T}.
$$

Der Faktor $(1+y)^T$ sammelt einen Betrag von heute bis bis zur Fälligkeit. Die Teilung dieses Faktors kürzt die Rückzahlung bis zum Kaufdatum. Ist der Preis bekannt und $P>0$, kann die gleiche Gleichung für $y$ gelöst werden.

$$
1+y=\left(\frac{M}{P}\right)^{\frac{1}{T}},
\qquad
y=\left(\frac{M}{P}\right)^{\frac{1}{T}}-1.
$$

Das Verhältnis $\dfrac{M}{P}$ ist der Wachstumsfaktor auf der gesamten Laufzeit. Die Erhöhung auf die Macht $\dfrac{1}{T}$ drückt das gleiche Wachstum auf einer jährlichen Basis aus. Wenn $T$ fraktional ist, gilt die exponentielle Konvention.
:::

:::esempio{titolo="Jahresrendite und Gesamtrendite"}
Ein Null Kupon wird für $800\,\mathrm{euro}$ gekauft und $968\,\mathrm{euro}$ nach zwei Jahren zurückerstattet. Das Verhältnis $\dfrac{968}{800}$ beträgt $1{,}21$, so dass die Gesamtrentabilität $21\%$ beträgt. Der jährliche Faktor beträgt $\sqrt{1{,}21}=1{,}1$, so dass die tatsächliche Jahresrendite $10\%$ beträgt. Das Ergebnis wird erreicht, indem man $800\,\mathrm{euro}$ für zwei Jahre bis $10\%$.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.826;2,0,2,1.0" etichette="-0.08,-0.976,800;1.92,1.09,968;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (anni)" titolo="Zahlungsstrom der Nullkuponanleihe mit Auszahlung von 800 Euro heute und Eingang von 968 Euro in zwei Jahren. Pfeile nach oben zeigen Einnahmen, Pfeile nach unten Ausgaben in Euro."}

:::

:::osservazione
Der Nennwert $N$ ist die vertragliche Basis für die Angabe von Kupons und Preisnotierungen. Der Rückzahlungswert $M$ ist der in den Zahlungsströme tatsächlich gezahlte Kapitalbetrag. Wenn ein Nenntitel $1000\,\mathrm{euro}$ $102\%$ des Nennbetrags zurückerstattet, hat er $M=1020\,\mathrm{euro}$. Wenn die Notierung ist $96$ für $100$ Nenn, der Preis ist $960\,\mathrm{euro}$. Die Renditeformel verwendet $1020$ und $960$, so dass das Ergebnis auch die Rückzahlungsprämie ausmacht.
:::

:::attenzione
Eine Nullkuponanleihe-Feature kann eine negative Rendite haben. Wenn der Preis $1050\,\mathrm{euro}$ und die Rückerstattung $1000\,\mathrm{euro}$ nach einem Jahr ist, ist die Rendite $\dfrac{1000}{1050}-1=-\dfrac{1}{21}$. Das Zeichen hängt davon ab, wie der anfängliche Aufwand mit dem bei Fälligkeit erhaltenen Betrag vergleicht.
:::

## Kuponanleihen

:::definizione{titolo="Kupon, Nennwert und Rückzahlung"}
Eine **Gebühr** ist eine regelmäßige Zahlung, die im Vertrag vorgesehen ist. Bei einer festverzinslichen Anleihe mit einem Kupon pro Jahr beträgt der Betrag $C=Nr_c$, wobei $N$ der Nennwert und $r_c$ der jährliche Kuponsatz ist. Bei Fälligkeit erhält der Inhaber sowohl den letzten Kupon als auch die Hauptzahlung $M$. Zum Beispiel mit Nenner $2000\,\mathrm{euro}$, Jahreszins zu $3\%$ und Rückzahlung zu $2040\,\mathrm{euro}$, die letzte Einnahme beträgt $60+2040=2100\,\mathrm{euro}$.
:::

::::teorema{#prezzo-obbligazione titolo="Kurs als Barwert der Zahlungen"}
Let $n\geq1$ die Anzahl der verbleibenden Kupons, jeder Betrag $C\geq0$. Die Abwicklung erfolgt unmittelbar nach einem Kupondatum, und der nächste Kupon ist in einem Zeitraum fällig. Die Anleihe zahlt $M>0$ zusammen mit dem letzten Kupon zurück. Bei einem effektiven Ertrag pro Periode von $i>-1$, setzen $q=1+i$ und $v=q^{-1}$. Der Preis ist

$$
P(i)=C a_{\overline n|i}+Mv^n,
\qquad
a_{\overline n|i}=\sum_{k=1}^{n}v^k.
$$

Der erste Begriff wertet den Zahlungsstrom von Kupons. Die zweite ist die Tilgung allein.

:::dimostrazione
Die finanzielle Gleichwertigkeit am Abwicklungstag ergibt $\sum_{k=1}^{n-1} Cv^k+(C+M)v^n$. Die Aufteilung der letzten Empfang in seine beiden Komponenten ergibt $C\sum_{k=1}^{n}v^k+Mv^n$. Wenn $i\ne0$, ergibt die geometrische Summe $a_{\overline n|i}=\dfrac{1-v^n}{i}$. Wenn $i=0$, jeder Abzinsungsfaktor $v^k$ einem entspricht, also $a_{\overline n|0}=n$.
:::
::::

:::esempio{titolo="Zwei Fälligkeiten und Endtilgung"}
Ein Wertpapier zahlt $55\,\mathrm{euro}$ zwischen einem Jahr und $1155\,\mathrm{euro}$ zwischen zwei Jahren, von denen $1100\,\mathrm{euro}$ sind die Rückerstattung. Al $10\%$ der Barwert der ersten Verzinsung ist $50\,\mathrm{euro}$. Die endgültige Einzahlung beträgt $\dfrac{1155}{1{,}21}=\dfrac{10500}{11}\,\mathrm{euro}$. Der Preis beträgt daher $\dfrac{11050}{11}\,\mathrm{euro}$, was ca. $1004{,}55\,\mathrm{euro}$ entspricht. Die Exponenten unterscheiden sich, weil die Zahlungen ein Jahr auseinander kommen.
:::

:::osservazione
Wenn die Kupons sich im Betrag unterscheiden, wird jeder Zahlungsstrom von seinem eigenen Zahlungsdatum abgehoben. So zahlen beispielsweise die Zinsaufwendungen von $30$ und $45\,\mathrm{euro}$, gefolgt von einer Rückzahlung von $1000\,\mathrm{euro}$ zusammen mit dem zweiten Zinszuschlag $P=30v+1045v^2$. Die Höhe der Rente Formel gilt für gleiche Raten. Wird für jede Laufzeit ein separater Kassasatz verwendet, so hat jeder Zahlungsstrom seinen eigenen Abzinsungsfaktor, wie im Kapitel über die Zinsstruktur.
:::

## Rendite bis zur Fälligkeit

:::definizione{#rendimento-scadenza titolo="Effektivverzinsung bis zur Fälligkeit"}
Die **effektive Rendite zur Fälligkeit** ist die interne Verzinsung, die beim Kauf einer Anleihe und beim Erhalt ihrer vertraglichen Zahlungsströme durch Rückzahlung erzielt wird. Es wird allgemein *bis bis zur Fälligkeit* oder YTM genannt. $P_{\mathrm{obs}}>0$ sind der bei der Abrechnung gezahlte Preis und $F_k>0$ die an den übrigen Zahlungstagen erhaltenen Beträge $t_k>0$, die alle in derselben Zeiteinheit gemessen werden. Die Rendite $i$ pro Zeiteinheit erfüllt

$$
P_{\mathrm{obs}}=\sum_{k=1}^{n}\frac{F_k}{(1+i)^{t_k}}.
$$

Die Eingaben sind der Kaufpreis, die Zahlungsbeträge und deren Daten. Wenn die Abwicklung zwischen den Kupondaten fällt, enthält der Preis aufgelaufene Zinsen und jedes Mal wird aus der Abwicklung gemessen.
:::

::::teorema{titolo="Existenz und Eindeutigkeit der Rendite bis zur Fälligkeit"}
Für einen positiven Preis und eine endliche Folge positiver zukünftiger Einnahmen hat die YTM-Gleichung genau eine Lösung $i>-1$. Daher enthält ein Intervall, über das der theoretische Preis von über dem beobachteten Preis auf unter ihm fällt, genau die angestrebte Rendite.

:::dimostrazione
Jeder Begriff $F_k(1+i)^{-t_k}$ ist kontinuierlich und strikt rückläufig für $i>-1$ weil $F_k>0$ und $t_k>0$. Die Summe hat die gleichen Eigenschaften. Da $i$ von rechts auf $-1$ neigt, neigt jeder Begriff zu $+\infty$. $i$ tendiert zu $+\infty$, jeder Term neigt zu Null. Der Zwischenwertsatz garantiert die Existenz für jeden positiven Preis und strenge Monotonie garantiert Eindeutigkeit.
:::
::::

:::esempio{titolo="Ermittlung des Zinssatzes durch Probieren"}
Ein Wertpapier kostet $900\,\mathrm{euro}$ und zahlt $60\,\mathrm{euro}$ zwischen einem Jahr und $1060\,\mathrm{euro}$ in zwei Jahren. Der theoretische Preis beträgt bei $10\%$ jährlich etwa $930{,}58\,\mathrm{euro}$. Bei $15\%$ ist es etwa $853{,}69\,\mathrm{euro}$. Der beobachtete Preis liegt zwischen diesen Werten, so dass die YTM zwischen $10\%$ und $15\%$ liegt. Bisection bewertet den theoretischen Preis am Mittelpunkt. Übersteigt er den beobachteten Preis, so behält er die Hälfte bei höheren Erträgen. Wenn er unter den beobachteten Preis fällt, behalten Sie die Hälfte mit niedrigeren Erträgen. Die Multiplikation der Gleichung $900=\dfrac{60}{q}+\dfrac{1060}{q^2}$ durch $q^2$, mit $q=1+i$ ergibt $900q^2-60q-1060=0$. Seine positive Wurzel ist $q=\dfrac{1+\sqrt{1061}}{30}$, so dass TRES ist etwa $11{,}91\%$.

::grafico{f="60/(1+x/100)+1060/(1+x/100)^2;900" xmin=0 xmax=20 ymin=760 ymax=1160 nomi="i,P" legenda="P(i);P_{\mathrm{obs}}=900" punti="10,930.58,vuoto;15,853.69,vuoto;11.91,900,pieno" segmenti="11.91,760,11.91,900" etichette="12.3,785,i ≈ 11,91" titolo="Theoretischer Preis in Euro in Abhängigkeit von der jährlichen Rendite in Prozent. Der Schnittpunkt mit dem beobachteten Preis liefert die Endfälligkeitsrendite (TRES). Offene Punkte zeigen die Testwerte bei 10 % und 15 %."}

:::

:::attenzione
Die **current rent** einer Anleihe mit Jahreskupon $C$ ist das Verhältnis $\dfrac{C}{P_{\mathrm{obs}}}$. Es misst ein Jahr Kuponeinkommen im Verhältnis zum Preis. Für einen Wertpapier, der $800\,\mathrm{euro}$ und $40\,\mathrm{euro}$ Kupon und $840\,\mathrm{euro}$ Rückzahlung in einem Jahr kostet, beträgt das aktuelle Verhältnis $5\%$. Das TRES hingegen ist $\dfrac{880}{800}-1=10\%$, da es auch die Kapitalerhöhung von $800$ auf $840\,\mathrm{euro}$ einschließt.
:::

## Unterjährige Kuponzahlungen

:::definizione{#cedole-infrannuali titolo="Kuponperiode und äquivalente Rendite"}
$m$ sind die Anzahl der gleichen Kupons pro Jahr, $N$ der Nennwert und $r_c$ der nominale jährliche Kuponsatz. Jeder Kupon ist $C=\dfrac{Nr_c}{m}$. Diskont auf die effektive Rendite $i$ für eine Kupon-Periode. Wird der effektive Jahresertrag $y>-1$ angegeben, so ergibt sich aus der Äquivalenz der Ertrag je Periode

$$
(1+i)^m=1+y,
\qquad
i=(1+y)^{\frac{1}{m}}-1.
$$

Wenn die angegebene nominale Jahresrendite $m$ mal pro Jahr konvertierbar ist und mit $j^{(m)}$ bezeichnet wird, ergibt ihre Definition $i=\dfrac{j^{(m)}}{m}$. In der Preisformel beziehen sich Kupon und Rendite auf den gleichen Zeitraum, und der Exponent zählt die verbleibenden Zeiträume bis zur Zahlung.
:::

:::esempio{titolo="Bewertung bei zwei Halbjahreskupons"}
Ein Nennbetrag von $1000\,\mathrm{euro}$ zahlt halbjährliche Kuponzahlungen zum jährlichen Nennzins von $6\%$ und erstattet in einem Jahr zu gleichen Teilen. Die tatsächliche Jahresrendite beträgt $10{,}25\%$, und die Abwicklung erfolgt unmittelbar nach dem Abschalten. Der Betrag eines Kupons beträgt $\dfrac{1000\cdot0{,}06}{2}=30\,\mathrm{euro}$. Da $1{,}1025=1{,}05^2$, die halbjährliche Rendite $5\%$ beträgt. Der Preis ist daher

$$
\begin{aligned}
P&=\frac{30}{1{,}05}+\frac{1030}{1{,}05^2}\\[6pt]
 &\approx962{,}81\,\mathrm{euro}.
\end{aligned}
$$

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.935;1,0,1,0.2;2,0,2,1.0" etichette="-0.16,-1.085,962,81;0.947,0.29,30;1.893,1.09,1030;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (semestri)" titolo="Zahlungen einer Anleihe mit halbjährlichen Kupons, bewertet mit 5 % je Halbjahr. Pfeile nach oben zeigen Einnahmen, Pfeile nach unten Ausgaben in Euro. Die Pfeillängen sind nicht maßstäblich."}

:::

:::osservazione
Eine halbjährliche Rendite von $5\%$ kann entweder als zweifach wandelbares nominales Jahr $10\%$ oder als tatsächlicher Jahreszins $10{,}25\%$ ausgedrückt werden. Beide Angaben geben bei Anwendung der Definition denselben halbjährlichen Faktor $1{,}05$ an. Der nominale Kuponsatz der Anleihe bestimmt immer noch den Betrag jedes Kupons. Mit drei verbleibenden Jahren und einer Abwicklung zu Beginn des Zeitraums bleiben sechs halbjährliche Zahlungen bestehen. Für einen Zeitraum von unregelmäßiger Länge folgen die Beträge und die Zeitintervalle dem in dem Problem festgelegten Übereinkommen.
:::

## Kurs ohne und mit Stückzinsen

:::definizione{#corso-secco titolo="Abrechnungspreis und Stückzinsen"}
Mit dem Recht auf den nächsten Kupon, der Käufer zahlt die **Preis tel quel** $P_{\mathrm{tq}}$, auch gesagt *Dirty price*. Die Marktnotierung kann den **Preis ohne aufgelaufene Zinsen**$P_{\mathrm{s}}$, den*Sauberen Preis*, angeben. Nach dem linearen Periodenabkommen werden für einen Kupon $C$ und einen abgelaufenen Bruchteil von $\alpha$ der Kuponlaufzeit die aufgelaufenen Zinsen $A$ aufgelaufen

$$
A=\alpha C,
\qquad
P_{\mathrm{tq}}=P_{\mathrm{s}}+A.
$$

Wenn das Problem gibt die tatsächlichen Tage in der Kupon-Periode, $\alpha$ ist das Verhältnis der Tage von der vorherigen Kupon zu der Abrechnung auf die Tage in der gesamten Kupon-Periode. Beide Zählungen verwenden dieselbe Konvention. Die Abziehung des nach diesem Übereinkommen aufgelaufenen Teils des Kupons von der Gesamtsumme gibt den sauberen Preis.
:::

:::esempio{titolo="Vom Prozentkurs zum gezahlten Betrag"}
Ein Nennwert von $2000\,\mathrm{euro}$ Trockenkurs $98{,}5$ für $100$ Nennkurs. Der nächste Coup ist $40\,\mathrm{euro}$. Unter einer tatsächlichen Tageszahl sind $45$ der $180$ Tage in der Periode bei der Abrechnung verstrichen. Der trockene Kurs in Euro ist $98{,}5\cdot20=1970\,\mathrm{euro}$, während die Rate $40\cdot\dfrac{45}{180}=10\,\mathrm{euro}$ beträgt. Der Käufer zahlt $1980\,\mathrm{euro}$. In der YTM-Berechnung ist dies der erste Aufwand gegen die restlichen Einnahmen.
:::

:::osservazione
Der Barwert zwischen den Kupons hängt von der Zeit *bestehen* bis zur nächsten Zahlung ab. Wenn die gleiche Tageszahl für Periodenabrechnung und Diskontierung verwendet wird, ist der nächste Zahlungsstrom $1-\alpha$ Perioden entfernt. Für regelmäßige Kupons $t_k=k-\alpha$ für die verbleibende Zahlungsnummer $k$. Der theoretische Schmutzpreis ist daher $q^{\alpha}\sum_{k=1}^{n}F_kv^k$. Entsprechend akkumulieren Sie den Wert unmittelbar nach dem vorherigen Kupon für $\alpha$ Perioden, da die Anleihe in diesem Intervall keine Zahlungen leistet. Die Tilgungen, die durch die lineare Regel berechnet werden, geben dann den sauberen Preis.
:::

:::esempio{titolo="Kurs mit und ohne Stückzinsen während einer Zinsperiode"}
Ein Nennbetrag von $1000\,\mathrm{euro}$ zahlt einen jährlichen Kupon von $50\,\mathrm{euro}$ und hat unmittelbar nach einer Abschaltung drei verbleibende Kupons. Zu einer effektiven jährlichen Rendite von $4\%$ sein Preis zu diesem Zeitpunkt ist

$$
P_0=50\,a_{\overline 3|0{,}04}+\frac{1000}{1{,}04^3}\approx1027{,}75\,\mathrm{euro}.
$$

Bis zum nächsten Kupon zahlt die Aktie keinen Zahlungsstrom, also nach einem $\alpha$ Teil des Zeitraums ist der Preis tel das $P_{\mathrm{tq}}(\alpha)=1027{,}75\cdot1{,}04^{\alpha}$ und der trockene Kurs $P_{\mathrm{s}}(\alpha)=P_{\mathrm{tq}}(\alpha)-50\alpha$. In der Mitte des Zeitraums sind es $P_{\mathrm{tq}}\approx1048{,}10\,\mathrm{euro}$ und $P_{\mathrm{s}}\approx1023{,}10\,\mathrm{euro}$. Unmittelbar vor der Verzinsung ist das Telet etwa $1068{,}86\,\mathrm{euro}$ wert, d. h. die Verzinsung von $50\,\mathrm{euro}$ plus $1018{,}86\,\mathrm{euro}$ des Wertpapierpreises mit zwei verbleibenden Kuponzahlungen. Nach dem Abtrennen fällt das Telle auf $1018{,}86\,\mathrm{euro}$, das ist auch der trockene Kurs am Ende der Periode. So wird das Tel. am Tag des Einzahlens um den Betrag des Kupons verringert, während der Trockenkurs kontinuierlich variiert.

::grafico{curve="t,1027.7509*1.04^t,0,1;t,1027.7509*1.04^t-50*t,0,1" xmin=0 xmax=1.15 ymin=1000 ymax=1100 nomi="α,euro" legenda="P_{\mathrm{tq}}(\alpha);P_{\mathrm{s}}(\alpha)" punti="0,1027.75,pieno;1,1068.86,vuoto;1,1018.86,pieno" titolo="Preise mit und ohne Stückzinsen vor dem nächsten Kupontermin für eine Anleihe mit 50 Euro Kupon, drei verbleibenden Kupons und 4 % Jahresrendite."}
:::

:::attenzione
An einem Kupondatum muss das Eigentum an dem fälligen Kupon angegeben werden. Bei sofortiger Abwicklung nach Zahlung hat der Verkäufer diesen Kupon bereits erhalten. Der Käufer zahlt einen schmutzigen Preis gleich dem sauberen Preis und erhält die nachfolgenden Kupons. Wenn beispielsweise in einem Jahr eine einzige Zahlung von $1050\,\mathrm{euro}$ übrig bleibt, beträgt der Preis bei $5\%$ $1000\,\mathrm{euro}$. Der Käufer würde sogar die $50\,\mathrm{euro}$, sobald er abgeschnitten ist, auf $1050\,\mathrm{euro}$ erhöhen.
:::

## Zusammenhang zwischen Kurs und Rendite

::::teorema{#tassi-prezzi titolo="Kurs über, zu oder unter pari"}
Es sind $N>0$ Nenn- und Rückzahlung, $C\geq0$ Konstante Verzinsung, $n\geq1$ Restverzinsungen und $i>-1$ Rendite des Zinses. Wert der Anleihe sofort nach einer Kuponzahlung, mit dem nächsten Kupon eine Zeit entfernt. Es gilt

$$
P-N=(C-iN)a_{\overline n|i}.
$$

Der Faktor $a_{\overline n|i}$ ist positiv. Die Anleihe ist somit über dem Wert gehandelt, wenn ihr Kuponsatz pro Periode $\dfrac{C}{N}$ $i$ übersteigt, zu dem Wert, wenn die Zinssätze gleich sind, und unter dem Wert, wenn ihr Kuponsatz niedriger ist.

:::dimostrazione
Die Einstellung $v=(1+i)^{-1}$ gibt $iv^k=v^{k-1}-v^k$ pro $k\geq1$. Die Summe ergibt $ia_{\overline n|i}=1-v^n$, eine Identität, die auch für $i=0$ gilt. Ersatz $Nv^n=N-Nia_{\overline n|i}$ im Preisausdruck. Die Formel ist die Formel, die den Annuitätsfaktor ausfaktoriert.
:::
::::

:::esempio{titolo="Kursaufschlag und Rückzahlungsprämie"}
Ein Nenntitel von $1000\,\mathrm{euro}$ zahlt $60\,\mathrm{euro}$ in einem Jahr und erstattet zu gleichen Zeitpunkt. Bei der Rendite von $5\%$ übersteigt der Preis den Nennbetrag von $(60-50)\dfrac{1}{1{,}05}$, d. h. etwa $9{,}52\,\mathrm{euro}$. Wenn die Rückzahlung auf $1021\,\mathrm{euro}$ steigt, würde der Preis um den Barwert der zusätzlichen $21\,\mathrm{euro}$ steigen, was $20\,\mathrm{euro}$ entspricht.
:::

:::osservazione
Bei einem vom Nennwert abweichenden Rückzahlungsbetrag $M$ ergibt dieselbe Identität $P-M=(C-iM)a_{\overline n|i}$. Der Vergleich mit $M$ ist daher von $\dfrac{C}{M}$ abhängig, während ein Vergleich mit $N$ auch $M-N$ ausmachen muss. Mit $N=1000$, $M=1050$, $C=20$, nur eine Laufzeit und $i=5\%$ beträgt der Preis $\dfrac{1070}{1{,}05}$ über dem Nennbetrag und unter der Rückzahlung.
:::

:::esempio{titolo="Annäherung an den Nennwert"}
Zwei nominale und tilgungsfreie Wertpapiere $1000\,\mathrm{euro}$ haben zehn verbleibende Jahreszinsen, $60\,\mathrm{euro}$ die erste und $40\,\mathrm{euro}$ die zweite, und werden auf die konstante Rendite von $5\%$ bewertet. Nach $k$ Abschläge bleiben $10-k$ Zinsraten, so dass das Verhältnis zwischen Preis und Nenner gibt $P=1000\pm10\,a_{\overline{10-k}|0{,}05}$, mit dem Zeichen mehr für die erste Aktie. Heute sind die Preise ca. $1077{,}22$ und $922{,}78\,\mathrm{euro}$. Nach fünf Jahren ist es $a_{\overline 5|0{,}05}\approx4{,}3295$, so dass die Preise werden etwa $1043{,}29$ und $956{,}71\,\mathrm{euro}$. Der Rentenfaktor sinkt, wenn die verbleibenden Zinsaufwendungen sinken, so dass Prämien und Diskontbeträge bei jeder Abschaltung sinken und die einzige Rückzahlung von $1000\,\mathrm{euro}$ nach Ablauf der Laufzeit bleibt.

::grafico{curve="t,1000+10*(1-1.05^(t-10))/0.05,0,10;t,1000-10*(1-1.05^(t-10))/0.05,0,10" xmin=0 xmax=10.8 ymin=900 ymax=1100 nomi="t,P" legenda="\text{Kupon }60;\text{Kupon }40" punti="0,1077.22,pieno;0,922.78,pieno;10,1000,pieno" asintoti="y=1000" titolo="Preise in Euro direkt nach der Kuponzahlung bei konstanter Rendite von 5 %, wobei von zehn Jahren t vergangen sind. Die Kurven verbinden die Werte zu den Kuponterminen t = 0, 1, …, 10."}
:::

:::esempio{titolo="Kurskurve bei festen Zahlungsströmen"}
Ein Nenntitel von $1000\,\mathrm{euro}$ zahlt $50\,\mathrm{euro}$ am Ende des ersten Jahres und $1050\,\mathrm{euro}$ am Ende des zweiten Jahres. Die effektive Jahresrendite beträgt $i$. Bei $5\%$ handelt die Anleihe zum Nennwert. Da beide Zahlungsströme positiv sind, reduziert jede Erhöhung in $i$ den Barwert jedes einzelnen. Die Preisempfindlichkeit gegenüber diesen Veränderungen wird im Kapitel über Duration und Konvexität erörtert.

::grafico{f="50/(1+x/100)+1050/(1+x/100)^2" xmin=0 xmax=13 ymin=850 ymax=1150 nomi="i,P" punti="5,1000,pieno" etichette="5.8,1015,Alla pari" legenda="P(i)" titolo="Preis in Euro in Abhängigkeit von der Jahresrendite in Prozent bei zwei Jahren Restlaufzeit"}

:::

## Periodenrendite

:::definizione{#rendimento-periodo titolo="Während der Haltedauer erzielte Rendite"}
Die realisierte Rendite misst, was eine Investition zwischen Kauf und einem gewählten Enddatum verdient. $P_0>0$ sei der schmutzige Kaufpreis, $P_H$ der schmutzige Verkaufspreis zum Zeitpunkt $H$ und $W_H$ der Wert zum Zeitpunkt $H$ der Kupons, die während der Haltezeit erhalten wurden. Wird die Anleihe unmittelbar nach einer Kuponzahlung verkauft, ist dieser Kupon in $W_H$ enthalten und der Verkaufspreis deckt nur die nachfolgenden Zahlungen ab. Die Gesamtrendite ist

$$
h=\frac{P_H+W_H-P_0}{P_0}.
$$

Wenn $H$ in Jahren gemessen wird und $P_H+W_H>0$, beträgt die äquivalente effektive jährliche Rendite $(1+h)^{\frac{1}{H}}-1$. Wird die Anleihe zur Tilgung gehalten, so ist anstelle des Verkaufspreises der Kapitalbetrag zurückzuzahlen. In beiden Fällen geht jeder Bareinzug genau einmal in die endgültige Berechnung ein.
:::

:::esempio{titolo="Verkauf und Jahresrendite"}
Ein Wertpapier wird erworben bei $980\,\mathrm{euro}$ und weiterverkauft an $970\,\mathrm{euro}$ Nach einem Jahr, unmittelbar nach der Einzahlung eines Kupons von $50\,\mathrm{euro}$. Am Ende des Jahres erhielt der Besitzer $1020\,\mathrm{euro}$. Der Unterschied zum ursprünglichen Preis beträgt $40\,\mathrm{euro}$, so dass die Rendite $\dfrac{40}{980}=\dfrac{2}{49}$ beträgt, etwa $4{,}08\%$. Der Kupon kompensiert den Preisrückgang und hinterlässt einen Nettogewinn.
:::

:::osservazione
Wird ein Kupon vor dem Enddatum empfangen, so hängt sein Beitrag zum Endvermögen von der Neuinvestition ab. Mit einer effektiven jährlichen Wiederanlagequote von $r>-1$ trägt ein $C_k$-Korrespondent zur Zeit $t_k$ zu $C_k(1+r)^{H-t_k}$ bei. Die Bargutscheine entsprechen $r=0$. Wird die Anleihe zur Tilgung gehalten und werden alle Zwischenkupons an der YTM reinvestiert, entspricht die äquivalente Jahresrendite der YTM. Tatsächlich ergibt die Multiplikation beider Seiten der Preisgleichung mit dem Aufzinsungsfaktor bis bis zur Fälligkeit genau den Endreichtum.
:::

:::esempio{titolo="Endvermögen mit Wiederanlage"}
Ein Wertpapier kostet $1000\,\mathrm{euro}$, zahlt zwei Jahre ab $50\,\mathrm{euro}$ und erstattet $1000\,\mathrm{euro}$ im zweiten Jahr. Das TRES ist $5\%$. Wenn der erste Kupon zu $2\%$ reinvestiert wird, ist er $51\,\mathrm{euro}$ im zweiten Jahr wert. Das Endvermögen beträgt $51+50+1000=1101\,\mathrm{euro}$. Die jährliche Rendite beträgt $\sqrt{1{,}101}-1$, weniger als $5\%$, weil $1{,}101<1{,}05^2$.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.952;1,0,1,0.2;2,0,2,1.0" segmenti="1,0.2,2,0.2" etichette="-0.107,-1.102,1000;0.947,0.29,50;1.893,1.09,1050;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (anni);1.3,0.26,51 a t = 2" titolo="Die Anleihe kostet 1000 Euro und zahlt im ersten Jahr 50 Euro und im zweiten 1050 Euro. Der zu 2 % wiederangelegte erste Kupon ist im zweiten Jahr 51 Euro wert. Pfeile nach oben zeigen Einnahmen, Pfeile nach unten Ausgaben in Euro. Die Pfeillängen sind nicht maßstäblich."}

:::

## Wertpapierportfolio

:::definizione{#portafoglio-titoli titolo="Gesamtwert und aggregierte Zahlungsströme"}
Soll $x_j$ die Anzahl der Anteile gehalten von Anleihen $j$ und $P_j$ der Stückpreis, alle am gleichen Datum. Der Wert des **Portfolio** ist $\sum_j x_jP_j$. Der Gesamt-Zahlungsstrom zu jedem künftigen Termin beträgt $\sum_j x_j F_j(t)$, wobei $F_j(t)$ die an diesem Tag per Einheit gezahlte Anleihe $j$ ist. Der Marktwert beläuft sich auf die zum gemeinsamen Zeitpunkt bewerteten Bestände, während der gesamte Zahlungsstrom die am gleichen Tag fälligen Einnahmen darstellt. Diese Unterscheidung gibt sowohl den investierten Betrag als auch den Zahlungsplan getrennt an.
:::

:::esempio{titolo="Von Marktwertgewichten zu Stückzahlen"}
Sie investieren $4500\,\mathrm{euro}$ in zwei Nullkuponanleihen, die $40\%$ für die erste und $60\%$ für die zweite. Der erste Preis kostet $90\,\mathrm{euro}$ pro Einheit und erstattet $100\,\mathrm{euro}$ in einem Jahr. Der zweite Preis kostet $75\,\mathrm{euro}$ und erstattet $100\,\mathrm{euro}$ in zwei Jahren. Die Anteile sind $\dfrac{1800}{90}=20$ Einheiten der ersten Anleihe und $\dfrac{2700}{75}=36$ der zweiten. Das Portfolio zahlt $2000\,\mathrm{euro}$ im ersten Jahr und $3600\,\mathrm{euro}$ im zweiten Jahr. Die Anteile der Bareinnahmen unterscheiden sich von den Marktwertgewichten, da die beiden Anleihen unterschiedliche Stückpreise aufweisen.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-1.0;1,0,1,0.444;2,0,2,0.8" etichette="-0.107,-1.15,4500;0.893,0.534,2000;1.893,0.89,3600;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (anni)" titolo="Zusammengefasste Zahlungen des Portfolios mit 20 und 36 Nullkuponanleihen. Pfeile nach oben zeigen Einnahmen, Pfeile nach unten Ausgaben in Euro."}

:::

:::osservazione
Wenn $h_j$ die realisierte Rendite von Anleihen $j$ über denselben Horizont und unter derselben Kupon-Reinvestitionsregel ist, beträgt die realisierte Rendite eines Portfolios ohne Zwischengeschäfte $\sum_j w_j h_j$. Ihr Anfangsgewicht $w_j=\dfrac{x_j P_j}{\sum_k x_kP_k}$ ist der Anteil des in Anleihen investierten Kapitals $j$. Tatsächlich trägt die Anleihe $x_jP_jh_j$ Euro zur Veränderung des Reichtums bei. Die Aufteilung der Summe dieser Änderungen nach dem ursprünglichen Wert ergibt den gewichteten Durchschnitt.
:::

:::attenzione
Das Portfolio YTM wird anhand des Gesamtpreises und des Zeitplans der gesamten Bareinnahmen berechnet. Zum Beispiel kostet zwei Nullkuponanleihen je $100\,\mathrm{euro}$. Einer zahlt $100\,\mathrm{euro}$ nach einem Jahr und der andere zahlt $144\,\mathrm{euro}$ nach zwei Jahren. Ihre einzelnen YTMs sind $0\%$ und $20\%$, mit einem arithmetischen Mittel von $10\%$. Zu diesem Satz ist der aggregierte Barwert $\dfrac{100}{1{,}1}+\dfrac{144}{1{,}21}\approx209{,}92\,\mathrm{euro}$ höher als der Gesamtpreis von $200\,\mathrm{euro}$. Da der Barwert mit steigender Rate abnimmt, übersteigt das Portfolio YTM $10\%$.
:::
