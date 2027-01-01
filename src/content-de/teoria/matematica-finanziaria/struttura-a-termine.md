---
titolo: "Zinsstruktur, Terminzinssätze und Arbitrage"
sommario: "Aus den Kursen von Nullkuponanleihen lassen sich die Kassazinskurve, die Terminzinssätze und der Wert nachbildbarer Zahlungsströme ermitteln."
---

## Abzinsungsfaktoren

:::definizione{#fattori-sconto titolo="Preis eines künftigen Euro"}
Als Bewertungsstichtag wählen wir den Zeitpunkt null. Die Laufzeiten werden in Jahren gemessen. Der **Abzinsungsfaktor** $v(0,T)$ ist der heutige Preis für einen Euro, der zum Zeitpunkt $T$ mit Sicherheit verfügbar ist. Vereinbarungsgemäß gilt $v(0,0)=1$. Zahlt ein kuponloses Wertpapier $N>0$ Euro zum Zeitpunkt $T$ und hat es den Preis $P>0$, so gilt

$$
v(0,T)=\frac{P}{N}.
$$

Der Faktor ist ein Verhältnis der Beträge in derselben Währung. Sie kann daher mit jedem zu demselben Zeitpunkt zu zahlenden Betrag multipliziert werden, sofern die Zahlung gleich sicher ist. Die **term structure** weist jedem Datum einen Abzinsungsfaktor zu. In einem Geschäftsjahr kann die Kurve nur auf einem Endterminsatz von Daten, die als *Stützstellen*.
:::

:::esempio{titolo="Preise in Euro und Einheitsfaktoren"}
Ein Wertpapier zahlt $250\,\mathrm{euro}$ in zwei Jahren und kostet heute $230$. Der Zweijahresfaktor ist $\dfrac{230}{250}=0{,}92$. Zwei identische Titel zahlen zusammen $500\,\mathrm{euro}$ zum gleichen Zeitpunkt, also kostet sie $2\cdot230=460\,\mathrm{euro}$. Für die gleiche zweijährliche Zahlung gibt es auch $500\cdot0{,}92=460\,\mathrm{euro}$. Die Anzahl der Anleihen ändert sich mit der versprochenen Zahlung. Der Faktor bleibt derselbe, weil er immer auf einen Euro verweist, der in zwei Jahren empfangen werden soll.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.25 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-0.92;2,0,2,1" etichette="0,-1.08,230;2,1.14,250;-0.12,0.12,0;1,-0.14,1;2.13,-0.14,2;2.75,0,t" titolo="Zahlungen einer Nullkuponanleihe aus Käufersicht in Euro mit Zeit $t$ in Jahren. Der Pfeil nach unten zeigt die heutige Auszahlung von $230$, der Pfeil nach oben den Eingang von $250$ zum Zeitpunkt $2$. Der Quotient $\dfrac{230}{250}=0{,}92$ ist der Faktor $v(0,2)$."}

:::

:::attenzione
Der positive Faktor erfordert $v(0,T)>0$. Eine Kurve mit $v(0,1)=0{,}98$ und $v(0,2)=0{,}99$ Diese Bedingung erfüllt, auch wenn der Faktor zwischen dem ersten und dem zweiten Jahr wächst. Die impliziter Terminzinssatz über dieses Intervall ist negativ. Die Rückgewinnung einer Arbitragemöglichkeit aus der Erhöhung erfordert eine zusätzliche Annahme, wie etwa die Möglichkeit, einen Euro vom ersten bis zum zweiten Tag ohne Kosten zu tragen. In einem Modell, das diese Transaktion umfasst, wäre es teurer, heute $0{,}99\,\mathrm{euro}$ Euro im zweiten Jahr zu bezahlen, als im ersten Jahr einen Euro zu kaufen und ihn für das nächste Jahr zu behalten.
:::

## Kassazinssätze

:::definizione{#tassi-spot titolo="Effektiver jährlicher Kassazinssatz"}
Der **spot rate** $s_T$ ist der äquivalente jährliche Zinssatz für eine Transaktion, die heute beginnt und zum Zeitpunkt $T>0$ endet. Der Barwert eines Euro, der bei Fälligkeit zu zahlen ist, beträgt $(1+s_T)^{-T}$, so dass

$$
v(0,T)=(1+s_T)^{-T},
\qquad s_T=v(0,T)^{-\frac{1}{T}}-1.
$$

Der Aufzinsungsfaktor $1+s_T$ ist positiv, also $s_T>-1$. Im Unterabsatz $T$ ist der Zahlungsdatum angegeben. Der Exponent trägt die Duration der Anwendung des jährlichen Satzes. Der Kassazinssatz drückt als jährlicher Prozentsatz dieselben Informationen aus, die der Abzinsungsfaktor als Preis vermittelt.
:::

:::esempio{titolo="Jahreszinssatz und Rendite über zwei Jahre"}
Eine zweijährliche Zahlung von $121\,\mathrm{euro}$ kostet $100\,\mathrm{euro}$. Auf zwei Jahren ist der Aufzinsungsfaktor $\dfrac{121}{100}=1{,}21$. Der jährliche Faktor ist die positive Quadratwurzel von $1{,}21$, also $1{,}1$ und der Kassazinssatz $10\%$. Die Gesamtrendite beträgt $21\%$, da das Anfangskapital zweimal mit $1{,}1$ multipliziert wird. So erhält das zweite Jahr auch Zinsen auf die Zinsen, die im ersten Jahr angesammelt wurden.
:::

:::osservazione
Bei unterschiedlichen Terminen können gleiche, steigende oder abnehmende Kassazinssätze beobachtet werden. Zum Beispiel, wenn $s_1=s_2=5\%$, dann $v(0,2)=(1{,}05)^{-2}<v(0,1)=(1{,}05)^{-1}$. Eine flache Kurve positiver Zinssätze erzeugt daher abnehmende Faktoren, da die Duration der Aktualisierung zunimmt. Die Effektivverzinsung einer Kuponanleihe, die im Kapitel über Anleihen behandelt wird, ist der einzige Zinssatz, der einen bestimmten Preis wiedergibt, wenn alle Zahlungsströme der Anleihe zu diesem Zinssatz diskontiert werden. Der Wert hängt von den Kupons und der Rückzahlung ab, da diese Beträge die Preisgleichung eingeben.

::grafico{f="1.05^(-x)" xmin=0 xmax=6 ymin=0 ymax=1.2 nomi="T,v" punti="0,1,pieno;1,0.9524,pieno;2,0.907,pieno" segmenti="1,0,1,0.9524;2,0,2,0.907" legenda="v(0,T)=1{,}05^{-T}" titolo="Abzinsungsfaktoren bei konstantem Kassazins von $5\%$. Die Faktoren sinken mit der Laufzeit $T$ in Jahren. Es gelten $v(0,1)=\dfrac{1}{1{,}05}\approx0{,}952$ und $v(0,2)=\dfrac{1}{1{,}05^2}\approx0{,}907$."}

:::

## Terminzinssätze

::::teorema{#tassi-forward titolo="Impliziter Terminzinssatz"}
Betrachten Sie zwei Termine zufrieden $0\le s<t$. Annahme von positiven Abzinsungsfaktoren, keine Transaktionskosten und die Möglichkeit, kurze Nullkuponanleihen mit einem an beiden Tagen fälligen Nennwert zu kaufen oder zu verkaufen. Der effektive jährliche **vorläufige Zinssatz** $f_{s,t}$, der heute für ein Darlehen von $s$ bis $t$ mit Nullwert vereinbart wurde, erfüllt heute

$$
1+f_{s,t}=\left(\frac{v(0,s)}{v(0,t)}\right)^{\frac{1}{t-s}}.
$$

Die Formel bestimmt heute die implizierten Bedingungen eines Austausches zwischen zwei zukünftigen Terminen. So lässt sich beispielsweise ein Vergleich zwischen einem einjährigen Kredit, der sofort beginnt, und einem einjährigen Kredit, der am Ende des laufenden Jahres beginnt, ermöglichen.

:::dimostrazione
Die beiden Kreditströme werden durch Nullkuponanleihe-Darlehen aufgebaut. Aus der Sicht der Leihgeber zahlt man einen Euro am Tag $s$ und erhält $K$ am Tag $t$, wo $K=(1+f_{s,t})^{t-s}$. Die heutigen Verkaufszahlen für einen einheitlichen Wertpapier mit Laufzeit von $s$ sind ein weiterer Schritt in die Zukunft. Kaufen Sie heute $K$ Stück Wertpapiere mit Laufzeit $t$ reproduzieren die Einzahlung. Die Summe der Kosten muss null sein, also $Kv(0,t)-v(0,s)=0$. Durch die Teilung durch $v(0,t)>0$ wird $K$, die auf die Leistung $\dfrac{1}{t-s}$ erhöht, um es zu jähren.
:::
::::

:::esempio{titolo="Impliziter Zinssatz zwischen dem ersten und dem dritten Jahr"}
$v(0,1)=0{,}968$ und $v(0,3)=0{,}8$. Der Höhenunterschied zwischen den beiden Daten beträgt $\dfrac{0{,}968}{0{,}8}=1{,}21$. Die Frist dauert zwei Jahre, so dass der jährliche Faktor $\sqrt{1{,}21}=1{,}1$ und $f_{1,3}=10\%$ beträgt. Das gleiche Verhältnis vergleicht die aktuellen Preise eines Euro, der zu jedem Tag zu zahlen ist. Die $1{,}21\cdot0{,}8=0{,}968$Der Barwert der Rückzahlung entspricht somit dem Barwert des eingezahlten Kapitals.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=4 ymin=-1.1 ymax=1.3 linee="-0.3,0 3.6,0;3.5,0.05 3.6,0 3.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04;3,-0.04 3,0.04" vettori="1,0,1,-0.826;3,0,3,1" etichette="1,-0.97,100;3,1.14,121;-0.12,0.12,0;0.87,0.12,1;2,-0.14,2;2.87,-0.14,3;3.75,0,t" titolo="Terminkredit von $100$ Euro vom ersten bis zum dritten Jahr aus Sicht des Kreditgebers mit Zeit $t$ in Jahren. Auszahlung von $100$ zum Zeitpunkt $1$ und Rückzahlung von $121$ zum Zeitpunkt $3$. Heute sind beide Beträge $96{,}8$ Euro wert, da $100\cdot0{,}968=121\cdot0{,}8$ gilt."}

:::

:::osservazione
Lassen Sie das Zwischendatum erfüllen $s<u<t$. Das Produkt der Verhältnisse $\dfrac{v(0,s)}{v(0,u)}$ und $\dfrac{v(0,u)}{v(0,t)}$ ist $\dfrac{v(0,s)}{v(0,t)}$. Die vorausschauenden Aufzinsungsfaktoren werden daher durch Multiplikation kombiniert. Mit zwei Einjahresintervallen bei $5\%$ und $10\%$, ist der Zweijahresfaktor $1{,}05\cdot1{,}10=1{,}155$. Der entsprechende Jahreszins ergibt sich aus $\sqrt{1{,}155}-1$. Die heutigen Preise bestimmen den Terminzinssatz. Die zu Zeitpunkt $s$ beobachtete Kassazinssatz kann sich ändern, wenn sich die Preise in der Zwischenzeit ändern.
:::

## Stetige Verzinsung

:::definizione{#forward-continuo titolo="Kassa- und Terminzinssätze bei äquivalenter konstanter Zinsintensität"}
Bei kontinuierlicher Compoundierung beträgt der Spot-Abzinsungsfaktor $v(0,T)=e^{-z(T)T}$, wobei $z(T)$ die**kontinuierliche Compoundierungs-Kassazinssatz** für $T>0$ ist. Zwischen zwei Daten $s<t$, schreiben Sie den Aufzinsungsfaktor als $e^{\phi_{s,t}(t-s)}$, wobei $\phi_{s,t}$ die **durchschnittliche kontinuierlich addierte Terminzinssatz** ist. Logarithmen geben

$$
\begin{aligned}
z(T)&=-\frac{\log v(0,T)}{T},\\[6pt]
\phi_{s,t}&=\frac{\log v(0,s)-\log v(0,t)}{t-s}.
\end{aligned}
$$

Hier bezeichnet $\log$ den natürlichen Logarithmus. Um in eine effektive jährliche Rate umzuwandeln, gleicht die Aufzinsungsfaktoren über ein Jahr. Ein kontinuierlicher Zinssatz von $z$ entspricht somit $e^z-1$ in einer jährlichen Kapitalisierung.
:::

:::esempio{titolo="Fälligkeiten mit unterschiedlichen stetigen Kassazinssätzen"}
Angenommen, die beobachteten Raten betragen $z(1)=2\%$ und $z(3)=4\%$. Die beiden Logarithmen der Faktoren sind $-0{,}02$ und $-0{,}12$. Zwischen dem ersten und dem dritten Jahr ist der Logarithmus des Endwerts daher $0{,}12-0{,}02=0{,}10$. Die Aufteilung durch die zweijährige Amtszeit ergibt $\phi_{1,3}=5\%$. Um die Berechnung zu überprüfen, fügen Sie die Log-Anhäufungsfaktoren für die ersten und zweiten Intervalle hinzu. Tatsächlich gilt $0{,}02+2\cdot0{,}05=0{,}12$.
:::

:::osservazione
Wenn $T\mapsto v(0,T)>0$ differenzierbar ist, beträgt die **instantane**-Frist zum Zeitpunkt $T$ $g(T)=-\dfrac{\mathrm d}{\mathrm dT}\log v(0,T)$. Es ist die Grenze der durchschnittlichen kontinuierlichen Verstärkung der Vorwärtsrate, da die Intervalllänge auf Null neigt. Wenn die Ableitung kontinuierlich ist, gibt das fundamentale Theorem der Kalkül $\log v(0,s)-\log v(0,t)=\int_s^t g(u)\,\mathrm du$. Der durchschnittliche kontinuierlich erhöhte Terminzinssatz ist somit der integrale Durchschnitt von $g$ über das Intervall. Da $-\log v(0,T)=Tz(T)$ gibt die Differenzierbarkeit von $z$ auch $g(T)=z(T)+Tz'(T)$ an.
:::

::grafico{f="2+x;2+2*x" xmin=0 xmax=4.3 ymin=0 ymax=11.2 nomi="T,tasso (%)" legenda="z(T);g(T)" punti="2,4,pieno;2,6,pieno" titolo="Stetiger Kassazins $z(T)=0{,}02+0{,}01T$ und momentaner Terminzins $g(T)=0{,}02+0{,}02T$ mit $T$ in Jahren und Zinssätzen in Prozentpunkten auf der vertikalen Achse. Nach zwei Jahren betragen die Sätze $4\%$ und $6\%$."}

## Bootstrapping

::::teorema{#bootstrap titolo="Schrittweise Bestimmung der Faktoren"}
Angenommen, die Faktoren $v(0,t_k)$ sind für die ersten $n-1$ Fälligkeiten bekannt. $P$ sei der Preis einer Anleihe, die $C_k$ an den Terminen $t_k$ bezahlt, wo $0<t_1<\dots<t_n$ und die Endzahlung $C_n>0$ erfüllt. Der fehlende Faktor ist

$$
v(0,t_n)=\frac{P-\sum_{k=1}^{n-1} C_kv(0,t_k)}{C_n}.
$$

Das Wiederholen dieser Prozedur für eine Folge von Bindungen wird **bootstrapping** genannt. Die Suche nach einem neuen Faktor erfordert eine Preisgleichung, in der sein Koeffizient nicht Null ist. Die letzte Hauptzahlung und der zum gleichen Zeitpunkt zu zahlende Kupon tragen jeweils $C_n$ ein.

:::dimostrazione
Der Anleihekurs ist die Summe der Barwerte der Zahlungen. Subtrahieren Sie von $P$ die Beiträge aus Datteln mit bekannten Faktoren. Das bleibt $C_n v(0,t_n)$, weil $t_n$ der einzige Zeitpunkt ist, an dem die Zahlung noch bewertet werden muss. Die Teilung durch $C_n$ bestimmt einen eindeutigen Wert für den fehlenden Faktor.
:::
::::

:::esempio{titolo="Rekonstruktion einer Zinskurve aus zwei Wertpapieren"}
Ein Null-Jahres-Kupon, der $100\,\mathrm{euro}$ zurückerstattet, kostet $96\,\mathrm{euro}$, also $v(0,1)=0{,}96$. Eine zweijährige Anleihe zahlt einen jährlichen Kupon von $5\,\mathrm{euro}$, erstattet $100\,\mathrm{euro}$ und hat $99{,}30\,\mathrm{euro}$ Preis. Der erste Kupon ist heute $4{,}80\,\mathrm{euro}$ wert. Die endgültige Zahlung von $105\,\mathrm{euro}$ trägt somit zu $94{,}50\,\mathrm{euro}$ bei, und der zweite Faktor ist der

$$
v(0,2)=\frac{99{,}30-4{,}80}{105}=0{,}9.
$$

Wenn Sie nun einen dreijährigen Titel mit Zahlungen in den drei Jahren haben, können Sie die ersten beiden Beiträge mit $0{,}96$ und $0{,}9$ berechnen. Der Restbeitrag bestimmt den Faktor des dritten Jahres.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.2 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-0.946;1,0,1,0.25;2,0,2,1" etichette="0,-1.1,99,30;1,0.36,5;2,1.14,105;-0.12,0.12,0;1.07,-0.14,1;2.07,-0.14,2;2.75,0,t" titolo="Zahlungen der zweijährigen Anleihe aus Käufersicht in Euro mit Zeit $t$ in Jahren. Preis von $99{,}30$ heute, Kupon von $5$ zum Zeitpunkt $1$, Kupon und Rückzahlung von zusammen $105$ zum Zeitpunkt $2$. Der Kuponpfeil ist nicht maßstäblich."}

:::

:::attenzione
Bei einer positiven Endzahlung muss das Bootstrapping die Summe der Beiträge aus bekannten Faktoren überschreiten. Angenommen, $v(0,1)=0{,}96$ und ein Titel zahlt $10\,\mathrm{euro}$ zwischen einem Jahr und $100\,\mathrm{euro}$ in zwei Jahren. Wenn der Preis $9\,\mathrm{euro}$ beträgt, gilt der erste Kupon nur $9{,}60\,\mathrm{euro}$. Es würde also $v(0,2)=-0{,}006$, unvereinbar mit einem positiven Preis für einen bestimmten Euro am zweiten Tag. In einem Geschäftsjahr mit zwei neuen Fristen in der gleichen Titel ist das Hindernis anders. Eine Gleichung hinterlässt zwei unbekannte Faktoren, also brauchen wir einen zusätzlichen unabhängigen Preis oder eine Kurve-Annahme.
:::

## Bewertung anhand der Zinskurve

:::definizione{#prezzo-curva titolo="Bewertung eines sicheren Zahlungsstroms"}
Lassen $C_k$ die unterzeichneten Zahlungsströme zu Terminen $t_k$ sein. Ein positiver Betrag stellt einen in der gewählten Perspektive zu leistenden Betrag dar. Hat jedes Datum einen Abzinsungsfaktor und können die Zahlungen mit den entsprechenden Nullkuponanleihen repliziert werden, so ist der **Wert, der in der Kurve** enthalten ist,

$$
P=\sum_k C_kv(0,t_k).
$$

Der Faktor für jedes Datum gilt für den zu diesem Zeitpunkt fälligen Gesamtbetrag. Zwei Zahlungsströme mit gleichem Nominalwert können daher unterschiedliche Werte aufweisen, wenn die Zahlungen in verschiedenen Jahren zurückgehen.
:::

:::esempio{titolo="Kurs einer neuen Anleihe"}
Mit $v(0,1)=0{,}96$ und $v(0,2)=0{,}9$, ein Titel zahlt $8\,\mathrm{euro}$ im ersten Jahr und $108\,\mathrm{euro}$ pro Sekunde. Der Preis, der in der Kurve enthalten ist, ist

$$
\begin{aligned}
P&=8\cdot0{,}96+108\cdot0{,}9\\[6pt]
 &=7{,}68+97{,}20=104{,}88\,\mathrm{euro}.
\end{aligned}
$$

Wenn $4\,\mathrm{euro}$ werden von dem zweiten Jahr in das erste Jahr verschoben, der Preis steigt um $4(0{,}96-0{,}9)=0{,}24\,\mathrm{euro}$. Die Wirkung hängt von der Differenz zwischen den Faktoren ab, da die Gesamtzahlung unverändert bleibt.
:::

:::osservazione
Eine Zahlung kann zwischen zwei Knoten der Kurve fallen. Unter linearer Interpolation von Log-Discount-Faktoren ergibt sich durch die Mittelwertung der Logarithmen am Mittelpunkt das geometrische Mittel der beiden Faktoren. Zum Beispiel, zwischen $v(0,1)=0{,}96$ und $v(0,3)=0{,}864$, dieses Übereinkommen gibt $v(0,2)=\sqrt{0{,}96\cdot0{,}864}$. Bei linearer Faktorinterpolierung wird das arithmetische Mittel $0{,}912$ erreicht. Beide Methoden reproduzieren die angegebenen Knoten genau. Die Preisgestaltung eines Zahlungsströme an einem Zwischentermin erfordert eine Angabe der Konvention, da der Wert vom interpolierten Faktor abhängt.
:::

:::esempio{titolo="Kupon für eine Bewertung zu pari"}
Bei einer Wertpapierwährung mit einem Nennbetrag von $100\,\mathrm{euro}$ und einem konstanten Jahreszins von $c$, sind die Zahlungstermine das erste und das zweite Jahr. Mit $v(0,1)=0{,}96$ und $v(0,2)=0{,}9$ ist die endgültige Rückerstattung heute $90\,\mathrm{euro}$ gültig. Um einen Preis von $100\,\mathrm{euro}$ zu erreichen, müssen die beiden Kuponzahlungen daher einen Beitrag von $10\,\mathrm{euro}$ zum Barwert leisten. Da $0{,}96c+0{,}9c=10$, ist es $c=\dfrac{10}{1{,}86}\approx 5{,}38\,\mathrm{euro}$. Das ist der Par-Kupon. Geteilt durch den Nenner gibt einen Zinssatz von etwa $5{,}38\%$. Jeder Kassazinssatz wird getrennt von seinem Abzinsungsfaktor ermittelt. Der erste Wert ist etwa $4{,}17\%$ und der zweite Wert etwa $5{,}41\%$. Der Par Kupon löst eine Gleichung, die von beiden Daten abhängt.

::grafico{f="5.376" xmin=0 xmax=2.7 ymin=0 ymax=7 nomi="T,tasso (%)" punti="1,4.167,pieno,s₁;2,5.409,pieno,s₂" segmenti="1,0,1,4.167;2,0,2,5.409;1,4.167,2,5.409" legenda="\text{Parikupon}\approx5{,}38\%" titolo="Aus $v(0,1)=0{,}96$ und $v(0,2)=0{,}9$ ermittelte Kassazinsen in Prozentpunkten, nämlich $s_1\approx4{,}17\%$ und $s_2\approx5{,}41\%$. Die horizontale Gerade ist der zwischen den Kassazinsen liegende Parikuponzinssatz der zweijährigen Anleihe."}

:::

:::osservazione
Wenn die log-Discount-Faktoren linear zwischen zwei Laufzeiten interpoliert werden, ist die durchschnittliche kontinuierlich erhöhter Terminzinssatz über jedes Subinterval zwischen diesen Knoten gleich. Der Zähler der Terminzinssatz-Formel ist die Abnahme einer affinen Funktion und ist daher proportional zur Länge des Subintervals. Diese Interpolation entspricht somit einer konstanten Interpolationskraft zwischen den Knoten. Mit $v(0,1)=0{,}9$ und $v(0,3)=0{,}729$, der Faktor im zweiten Jahr ist $0{,}81$. Beide Einjahresquoten entsprechen $\dfrac{10}{9}$. So wird auch der Faktor im dritten Jahr durch Multiplikation des Abzinsungsfaktors von einem Jahr, also $0{,}9$, mit dem Faktor im ersten Jahr, ermittelt.
:::

## Arbitrage

:::definizione{#arbitraggio titolo="Arbitrage bei sicheren Zahlungsströmen"}
In einem deterministischen Modell ist eine **Arbitrage** eine machbare Strategie mit Null- oder Negativkosten, nicht negativen nachfolgenden Zahlungsströme und mindestens einem streng positiven Gewinn. Eine negative Anfangskosten bedeutet einen Einzug bei der Öffnung der Position. Die Strategie muss jeden Termin überprüft werden, da eine positive nominale Summe künftiger Zahlungsströme noch einen Zwischenaufwand beinhalten kann. Die verfügbaren Trades sind die Modelle, die erlaubt, einschließlich aller kurzen Verkäufe.
:::

:::esempio{titolo="Gleiche Rückzahlung, zwei Preise"}
Zwei Instrumente zahlen in einem Jahr beide $100\,\mathrm{euro}$, ohne dass es noch weitere Zahlungsströme gibt. Der erste kostet $96\,\mathrm{euro}$ und der zweite $97\,\mathrm{euro}$. Wenn Sie die zweite Leerstelle zu dem angegebenen Preis verkaufen können, gibt der Verkauf einen anfänglichen Zahlungseingang von $97\,\mathrm{euro}$. Der Kauf des ersten $96$ erfordert, so bleibt ein sofortiger Zahlungseingang von $1\,\mathrm{euro}$. In einem Jahr zahlt das erste Instrument $100\,\mathrm{euro}$, genau so viel wie es der Gegenpartei des Verkaufs zusteht. Der Nettozahlungsstrom der Zukunft beträgt null. Nach den genannten Marktannahmen verstoßen die beiden Preise daher gegen das **Gesetz über einen Preis**.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=2.2 ymin=-0.78 ymax=0.82 linee="-0.4,0 1.8,0;1.72,0.035 1.8,0 1.72,-0.035;0,-0.03 0,0.03;1,-0.03 1,0.03" vettori="-0.1,0,-0.1,0.582;0.1,0,0.1,-0.576;0.9,0,0.9,0.6;1.1,0,1.1,-0.6" etichette="-0.2,0.68,97;0.04,-0.68,96;0.8,0.7,100;1.04,-0.7,100;-0.22,-0.09,0;0.97,0.09,1;1.9,0,t" titolo="Zahlungsstrom der Strategie in Euro mit Zeit $t$ in Jahren. Zum Zeitpunkt $0$ bringt der Leerverkauf $97$ ein und der Kauf kostet $96$. Zum Zeitpunkt $1$ entspricht die erhaltene Rückzahlung von $100$ dem geschuldeten Betrag von $100$. Damit verbleibt nur der anfängliche Eingang von $1$ Euro."}

:::

:::attenzione
Die Strategie geht davon aus, dass sowohl der Verkauf als auch der Kauf zu den angegebenen Preisen durchgeführt werden können. Mit einem Geld-Brief-Spread kann es passieren, dass der teuerste Titel für $95\,\mathrm{euro}$ verkauft wird und der billigste für $96\,\mathrm{euro}$. In diesem Fall verlangt das Geschäft eine Auszahlung von $1\,\mathrm{euro}$ und wird nach Ablauf der Frist storniert. Die beschriebene Arbitrage erfordert daher, dass der tatsächliche Erlös des Verkaufs die tatsächlichen Anschaffungskosten nach Provisionen übersteigt.
:::

## Replikation

::::teorema{#replicazione titolo="Preis eines replizierbaren Zahlungsstroms"}
$b$ soll der Zahlungsstrom-Vektor einer Anleihe sein. Lassen Sie $A$ die Matrix sein, deren Spalten die Zahlungsströme handelbarer Instrumente an den gleichen Terminen enthalten. Wenn die unterzeichneten Positionen $x_j$ machbar sind und der Vektor $x$ $Ax=b$ erfüllt, dann ist das Portfolio **vereinfacht** die Anleihe. Wenn es keine Arbitrage gibt und die Anleihe selbst gekauft oder verkauft werden kann, beträgt ihr Preis $\sum_j x_jP_j$, wo $P_j$ die Preise der Instrumente sind.

:::dimostrazione
Die Anleihe und das Portfolio produzieren zu jedem Tag denselben Zahlungsstrom. Wenn einer weniger kostet als der andere, könnte man den billigeren kaufen und den teureren verkaufen. Ihre künftigen Zahlungsströme würden stornieren, und die Preisdifferenz würde heute eine Quittung generieren. Das Fehlen von Arbitrage erfordert daher gleiche Anfangskosten.
:::
::::

:::esempio{titolo="Replikation mit einer Kuponanleihe"}
Ein Jahrestitel $A$ zahlt $100\,\mathrm{euro}$ im ersten Jahr und kostet $96\,\mathrm{euro}$. Die zweijährige Anleihe $B$ zahlt $10\,\mathrm{euro}$ im ersten Jahr, $110\,\mathrm{euro}$ im zweiten Jahr und kostet $108{,}60\,\mathrm{euro}$. Man will einen Zahlungsstrom von $60\,\mathrm{euro}$ im ersten Jahr und $110\,\mathrm{euro}$ im zweiten Jahr replizieren. Die zweite Zahlung erfordert eine Einheit von $B$. Die erste Zahlung in Höhe von $B$ deckt $10\,\mathrm{euro}$ ab, so dass die Einheiten in $A$ die restlichen $50\,\mathrm{euro}$ liefern müssen. Die Betriebe und ihre Kosten sind

$$
\begin{aligned}
x_B&=\frac{110}{110}=1,\\[6pt]
x_A&=\frac{60-10x_B}{100}=0{,}5,\\[6pt]
P&=0{,}5\cdot96+108{,}60=156{,}60\,\mathrm{euro}.
\end{aligned}
$$

Wäre das Ziel nur $110\,\mathrm{euro}$ im zweiten Jahr einzuziehen, so müsste der Zinssatz des ersten Jahres durch Verkauf von $0{,}1$ Einheiten von $A$ Leerstellen abgeschafft werden. Eine negative Menge steht für diese Position. Der Zahlungsstrom des ersten Jahres beträgt $10-0{,}1\cdot100=0$.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.2 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-1;0.9,0,0.9,0.5;1.1,0,1.1,0.2;2,0,2,1" etichette="0,-1.12,156,60;0.62,0.62,50 da A;1.1,0.32,10 da B;2,1.14,110 da B;-0.12,0.12,0;1,-0.14,1;2.07,-0.14,2;2.75,0,t" titolo="Nachbildendes Portfolio in Euro mit Zeit $t$ in Jahren und Kosten von $156{,}60$ heute. Zum Zeitpunkt $1$ zahlt eine halbe Einheit von $A$ den Betrag $50$ und eine Einheit von $B$ den Betrag $10$, zusammen $60$. Zum Zeitpunkt $2$ zahlt die Einheit von $B$ den Betrag $110$. Die Pfeile sind nicht maßstäblich."}

:::


:::osservazione
Wenn zwei verschiedene Portfolios den gleichen Zahlungsstrom replizieren, kann das System $Ax=b$ mehrere Lösungen haben. Auf einem Markt ohne Arbitrage sind alle gleich teuer, da sonst der Kauf des billigsten Portfolios und der Verkauf des anderen einen anfänglichen Einzug mit zukünftigen Nullflüssen verursachen würden. Wenn z. B. zwei Instrumente zum gleichen Zeitpunkt $100$ bzw. $50\,\mathrm{euro}$ zahlen, wird die gleiche Erstattung durch eine Einheit des ersten bzw. des zweiten Instruments wiedererlangt. Ein Preis von $96\,\mathrm{euro}$ für den ersten Preis erfordert daher einen Preis von $48\,\mathrm{euro}$ für den zweiten Preis, zu gleichen Währungen und zur Gewissheit der Zahlung.
:::
