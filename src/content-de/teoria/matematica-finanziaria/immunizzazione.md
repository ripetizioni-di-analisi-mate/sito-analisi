---
titolo: "Immunisierung und Zinsänderungsrisiko"
sommario: "Barwerte, Duration und Konvexität zur Absicherung künftiger Verpflichtungen und zur Messung der Auswirkungen von Zinsverschiebungen."
---

## Aktiva und Passiva

:::definizione{#valore-netto titolo="Barwerte und Überschuss"}
Ein Portfolio zur Finanzierung künftiger Verpflichtungen umfasst **Aktiva**, also ausstehende Einzahlungen, und **Passiva**, also noch zu leistende Zahlungen. Beide Zahlungsströme werden zum selben Stichtag und nach demselben Zinsmodell bewertet. Im Modell dieses Kapitels sind die Beträge sicher und die Fälligkeiten, gemessen in Jahren ab dem Bewertungsstichtag, fest vorgegeben. Der Abzinsungsfaktor für den Zeitpunkt $t$ ist $e^{-\delta t}$. Dabei bezeichnet $\delta$ die für alle Laufzeiten gleiche jährliche Zinsintensität.

Wenn $a_k>0$ eine Quittung zum Zeitpunkt $t_k$ und $\ell_j>0$ eine Zahlung zum Zeitpunkt $u_j$ ist, sind die vorliegenden Werte
$$
\begin{aligned}
A(\delta)&=\sum_k a_k e^{-\delta t_k},\\[6pt]
L(\delta)&=\sum_j \ell_j e^{-\delta u_j}.
\end{aligned}
$$

Der **Überschuß** ist $S(\delta)=A(\delta)-L(\delta)$. Ein positiver Überschuss bedeutet einen Überschuss in der betreffenden Zinsintensität im Barwert. Wenn $\delta_0$ die Bezugskraft der Zinsen ist und $S(\delta_0)=0$, deckt das Portfolio genau den Barwert der Verpflichtungen auf diesem Kraftweg ab. Die Bewertung von $S$ bei einer anderen Zinsintensität zeigt, wie gut die Absicherung hält, wenn sich die Zinssätze ändern.
:::

:::esempio{titolo="Gleiche Werte zum selben Zeitpunkt"}
Eine Verbindlichkeit erfordert $1210\,\mathrm{euro}$ zum Zeitpunkt $2$. Die jährliche Zinsintensität beträgt $\delta_0=\log(1{,}1)$, also ist die jährliche Leistung $10\%$. Der Barwert ist $1210(1{,}1)^{-2}=1000\,\mathrm{euro}$. Ein Titel, der $1100\,\mathrm{euro}$ auf Zeit $1$ zahlt, ist ebenfalls $1000\,\mathrm{euro}$ wert. Die Absicherung ist bei $\delta_0$ genau, und der Empfang geht der Schuldenzahlung voraus. Um die Verpflichtung zum Zeitpunkt $2$ zu erfüllen, müssen die Anleiheerlöse für ein Jahr reinvestiert werden.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=3.6 ymin=-1.65 ymax=1.5 linee="-0.2,0 3.3,0" vettori="1,0,1,1.1;2,0,2,-1.21" unicolore=1 punti="0,0,pieno" etichette="1,1.3,1100;2,-1.45,1210;0,-0.22,0;1,-0.22,1;2,0.22,2;3.3,-0.22,t" legenda=0 titolo="Einnahme von $1100$ Euro zum Zeitpunkt $1$ (nach oben) und Zahlung von $1210$ Euro zum Zeitpunkt $2$ (nach unten). Bei einem effektiven Jahreszins von $10\%$ sind beide Beträge $1000$ Euro zum Zeitpunkt $0$ wert."}
:::

:::osservazione
Die **Forza**$\delta$ und der**tatsächliche Jahreszins** $i$ sind durch $1+i=e^\delta$ gebunden. Wenn $\delta$ sich ändert, ist der neue Abzinsungsfaktor für Laufzeit $t$ der alte Faktor, multipliziert mit $e^{-ht}$, wobei $h$ die Änderung der Zinsintensität ist. Wenn $i$ sich ändert, verwenden Sie das Verhältnis $\left(\dfrac{1+i_0}{1+i_0+\Delta i}\right)^t$, wobei $i_0$ die Anfangsrate und $\Delta i$ seine Änderung ist. Die beiden Verhältnisse stimmen überein, wenn $\Delta i=(1+i_0)(e^h-1)$. Die Wahl des Parameters bestimmt daher die Bedeutung der Ableitung und der Einheit, die zur Messung des Schocks verwendet wird.
:::

## Angleichung der Duration

::::teorema{#duration-matching titolo="Neutralisierung der Überschusssensitivität"}
Betrachten Sie positiv, bestimmte Zahlungsströme auf beiden Seiten der Bilanz. Bei einer gemeinsamen Zinsintensität $\delta$ ist die **duration von Macaulay** der Mittelwert der mit den Barwerten gewogenen Fristen. Für die Vermögenswerte
$$
D_A(\delta)=\frac{\sum_k t_k a_k e^{-\delta t_k}}{A(\delta)}.
$$
Die Duration der Verbindlichkeiten $D_L$ wird anhand von Daten $u_j$ und Beträge $\ell_j$ berechnet. In Bezug auf die Zinslast erfüllen die Ableitungen des Barwerts
$$
S'(\delta)=-A(\delta)D_A(\delta)+L(\delta)D_L(\delta).
$$
Wenn $A(\delta_0)=L(\delta_0)>0$, dann $S'(\delta_0)=0$, wenn und nur, wenn $D_A(\delta_0)=D_L(\delta_0)$. Die beiden Gleichheiten fixieren den anfänglichen Überschuss und beseitigen den linearen Begriff in seiner Expansion.

:::dimostrazione
Die Rate verschiebt sich zusammen an allen Laufzeiten, so dass jeder Term in der Summe in Bezug auf die gleiche Variable differenziert werden kann. Die Ableitung von $a_k e^{-\delta t_k}$ ist $-t_k a_k e^{-\delta t_k}$. Summen und Factoring $A$ gibt $A'=-AD_A$. $L'=-LD_L$, was den Ausdruck für $S'$ gibt. Wenn die beiden vorliegenden Werte übereinstimmen, dann $S'=L(D_L-D_A)$. Da $L>0$ ist dieses Produkt genau dann gleich Null, wenn die Durationen übereinstimmen.
:::
::::

:::esempio{titolo="Gleiche Anfangsausgaben und unterschiedliche Sensitivitäten"}
Zur Ausgangskraft ist eine Tätigkeit $1000\,\mathrm{euro}$ wert und hat eine Laufzeit von einem Jahr. Eine Verpflichtung von gleichem Wert hat Duration von zwei Jahren. Die Ableitung des Überschusses in Bezug auf die Zinsintensität ist
$$
-1000\cdot1+1000\cdot2=1000.
$$
Für eine Krafterhöhung von $0{,}001\,\mathrm{anno}^{-1}$ ist der lineare Begriff $1\,\mathrm{euro}$. Beide Seiten sind wertlos. Der Wert der Verbindlichkeit geht auf den ersten Blick weiter zurück, da die entsprechenden Einnahmen im Laufe der Zeit weiter platziert werden.

::grafico{f="1000*exp(-x);1000*exp(-2*x)" xmin=-0.32 xmax=0.32 ymin=0 ymax=2000 nomi="h,euro" punti="0,1000,pieno" legenda="A=1000e^{-h};L=1000e^{-2h}" titolo="Barwerte nach einer Verschiebung $h$ der Zinsintensität. In $h=0$ haben beide Kurven den Wert $1000$ Euro. Die Steigungen betragen $-1000$ für die Anlage und $-2000$ für die Verpflichtung."}
:::

:::osservazione
Wenn der gemeinsame Parameter die effektive Rate $i>-1$ ist, wird der Wert $A(i)$ unter Verwendung der Faktoren $(1+i)^{-t_k}$ berechnet. Differenzierung ergibt $A'(i)=-A(i)D_A(i)(1+i)^{-1}$. Die **modifizierte Duration** ist in Bezug auf $i$ das Verhältnis $\dfrac{D_A(i)}{1+i}$. Der Vergleich von Ableitungen erfordert die Durationen, die mit demselben gemeinsamen Satz berechnet werden. Wenn $i$ eine halbjährliche Rate ist, werden die Laufzeiten in Halbjahren gemessen und die Ableitung wird in Bezug auf den halbjährlichen Kurs genommen.
:::

## Portfolio aus zwei Nullkuponanleihen

::::teorema{#portafoglio-due-titoli titolo="Anlagebeträge für die beiden Wertpapiere"}
Ein **zero coupon** Titel zahlt nur eine Rückerstattung nach Fälligkeit, so dass seine Duration ist die Fälligkeit selbst. $T_1<T_2$ seien die Laufzeiten der beiden verfügbaren Anleihen und $X_1,X_2$ die heute investierten Beträge. Ziel ist es, eine Verbindlichkeit mit Barwert $L_0>0$ und Laufzeit $D_L$ bei der anfänglichen Zinsbelastung abzusichern. Die Werte und Dauerbedingungen geben dem System
$$
\begin{cases}
X_1+X_2=L_0,\\
T_1X_1+T_2X_2=D_LL_0.
\end{cases}
$$
Das System hat eine einzigartige Lösung. Einstellung $w_r=\dfrac{X_r}{L_0}$ für $r=1,2$ ergibt
$$
w_1=\frac{T_2-D_L}{T_2-T_1},\qquad
w_2=\frac{D_L-T_1}{T_2-T_1}.
$$
Beide Gewichte sind nicht negativ, wenn $T_1\leq D_L\leq T_2$ genau. Wenn die Laufzeit der Verbindlichkeit einem der beiden Endpunkte entspricht, wird das gesamte Kapital in die an diesem Endpunkt fällige Anleihe investiert.

:::dimostrazione
Multiplizieren Sie die erste Gleichung um $T_1$ und subtrahieren Sie das Ergebnis von der zweiten. Das ergibt $(T_2-T_1)X_2=(D_L-T_1)L_0$. Da $T_2-T_1>0$ ist der Wert $X_2$ einzigartig, und so ist $X_1=L_0-X_2$. Die Teilung durch $L_0$ gibt die Gewichte. Ihre Zeichen hängen von den Zählern ab, weil beide Nenner positiv sind.
:::
::::

:::esempio{titolo="Von den Anlagebeträgen zu den Rückzahlungen"}
Eine Verpflichtung hat einen Barwert von $1200\,\mathrm{euro}$ und $3$ Jahren. Die verfügbaren Anleihen reifen in $2$ und $6$ Jahren. Das Gewicht der längeren Bindung beträgt $\dfrac{3-2}{6-2}=\dfrac14$. Die beiden Kapitalanlagen sind daher $900\,\mathrm{euro}$ und $300\,\mathrm{euro}$. Wenn die tatsächliche Jahreszahl $10\%$ beträgt, wird die erste Lizenz $900(1{,}1)^2=1089\,\mathrm{euro}$ zurückerstattet. Die Rückerstattung der zweiten beträgt $300(1{,}1)^6\,\mathrm{euro}$. Die Tilgung jeder Zahlung über ihre eigene Laufzeit wieder die investierten Beträge. Die Dauergleichungen verwenden diese Beträge, weil sie Werte an einem gemeinsamen Datum sind.
:::

:::osservazione
Mit $T_1=2$, $T_2=6$ und $D_L=7$ ist die Lösung $w_1=-\dfrac14$ und $w_2=\dfrac54$. Diese algebraische Lösung erfordert eine kurze Position in der kürzeren Anleihe und Investition der Erlöse in die längere Anleihe. Die Machbarkeit hängt von den erlaubten Trades ab. Wenn nur Käufe erlaubt sind, liegt eine Laufzeit von sieben Jahren außerhalb des mit diesen beiden Anleihen erreichbaren Bereichs.

::grafico{f="(6-x)/4;(x-2)/4" xmin=0 xmax=8.4 ymin=-0.6 ymax=1.75 nomi="D,w" segmenti="2,-0.5,2,1.5;6,-0.5,6,1.5" punti="3,0.75,pieno;3,0.25,pieno;7,-0.25,vuoto;7,1.25,vuoto" legenda="w_1=\dfrac{6-D_L}{4};w_2=\dfrac{D_L-2}{4}" titolo="Anteile der Anleihen mit Fälligkeiten $2$ und $6$ in Abhängigkeit von der Duration $D_L$ auf der horizontalen Achse. Zwischen den gestrichelten Geraden sind beide Anteile nichtnegativ. Ausgefüllte Punkte entsprechen $D_L=3$, offene Punkte $D_L=7$."}
:::

## Konvexität und Streuung der Fälligkeiten

:::definizione{#convexity-matching titolo="Sensitivität zweiter Ordnung"}
Die **Konvexität** in Bezug auf die Zinsintensität $\delta$ ist das Verhältnis zwischen der zweiten Ableitung des Wertes und dem Wert selbst. Für die Aktiva ergibt sich eine zweite Unterscheidung der diskontierten Zahlungsströme
$$
C_A(\delta)=\frac{A''(\delta)}{A(\delta)}
           =\frac{\sum_k t_k^2a_ke^{-\delta t_k}}{A(\delta)}.
$$
Dies ist der gewichtete Mittelwert der quadrierten Zeiten zur Zahlung und wird in Jahren quadriert gemessen. Das Verhältnis $C_L(\delta)=\dfrac{L''(\delta)}{L(\delta)}$ wird auf die gleiche Weise berechnet. Die Gleichheit der Barwerte bei der anfänglichen Zinsensstärke ergibt
$$
S''(\delta_0)=L_0(C_A(\delta_0)-C_L(\delta_0)).
$$
Der Effekt der zweiten Ordnung hängt daher von der **-Differentität in der Konvexität** zwischen Vermögenswerten und Verbindlichkeiten ab, multipliziert mit ihrem gemeinsamen Barwert.
:::

:::esempio{titolo="Portfolios mit gleicher mittlerer Fälligkeit"}
Eine Verbindlichkeit ist auf die Zeit $3$ konzentriert und hat einen Barwert von $1000\,\mathrm{euro}$. Ein Portfolio investiert $500\,\mathrm{euro}$ zur Nullzeit in jeden von zwei Nullkupon-Wertpapieren, die zu Zeiten $1$ und $5$ auslaufen. Die Laufzeit des Vermögens beträgt $\dfrac{1+5}{2}=3$ Jahre. Die Konvexitäten sind
$$
C_A=\frac{1^2+5^2}{2}=13\,\mathrm{anni}^2,\qquad
C_L=3^2=9\,\mathrm{anni}^2.
$$
Der Überschuss ist in der zweiten Hälfte von $1000(13-9)=4000$ auf die Zinsintensität zurückzuführen. Die Verbindlichkeit hat ein Datum, also ist ihre Laufzeit null. Bei den Aktiva beträgt die Varianz $13-3^2=4\,\mathrm{anni}^2$. Im Allgemeinen ist Konvexität die Summe der Varianz und der Duration zum Quadrat, so dass bei Gleichdauer der Vergleich die Streuung der Daten betrifft.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=6.6 ymin=-2.5 ymax=1.5 linee="-0.2,0 6.3,0" vettori="1,0,1,1;5,0,5,1;3,0,3,-2" unicolore=1 punti="0,0,pieno" etichette="1,1.25,500;5,1.25,500;3,-2.25,1000;0,-0.22,0;1,-0.22,1;3,0.22,3;5,-0.22,5;6.3,-0.22,t" legenda=0 titolo="Barwerte zum Zeitpunkt $0$ in Euro. Die Aktiva liegen bei $1$ und $5$ (nach oben), die Verbindlichkeit bei $3$ (nach unten). Der mittlere Zeitpunkt ist für beide Seiten $3$."}
:::

:::osservazione
Bei der Unterscheidung nach $i$ statt $\delta$ ist die zweite Ableitung des Faktors $(1+i)^{-t}$ $t(t+1)(1+i)^{-t-2}$. Die Konvexität gegenüber $i$ beträgt daher $\dfrac{C+D}{(1+i)^2}$, wobei $C$ und $D$ mit einem Gegenwertgewicht von gleichem Wert berechnet werden. Wenn die Werte und Durationen der Vermögenswerte und Verbindlichkeiten übereinstimmen, so hat die Differenz ihrer Konvexitäten gegenüber $i$ das gleiche Zeichen wie die Differenz gegenüber $\delta$. Der zusätzliche Begriff linear in $D$ storniert im Unterschied.
:::

## Redington-Bedingungen

::::teorema{#redington titolo="Lokales Minimum des Überschusses"}
$S$ sei zweimal kontinuierlich in einer Nachbarschaft der Referenzkraft von Interesse differenzierbar $\delta_0$. Wenn die folgenden Bedingungen gleichzeitig sind,
$$
\begin{cases}
S(\delta_0)=0,\\
S'(\delta_0)=0,\\
S''(\delta_0)>0,
\end{cases}
$$
dann $\delta_0$ ist ein strenges lokales Minimum von $S$. Es gibt also ein Intervall um $\delta_0$, in dem der Überschuss für jede ungleich Null parallele Verschiebung der Zinsintensität positiv ist. Ausgehend von den Zahlungsströmen wird der Anfangswert, die Duration und die Konvexität in der Reihenfolge kontrolliert. Bei übereinstimmenden Werten und Durationen entspricht die strenge Bedingung $C_A>C_L$.

:::dimostrazione
Erweitern Sie den Überschuss in einer Taylor-Serie um $\delta_0$, um den ersten Begriff zu identifizieren, der sein Zeichen bestimmen kann. Wenn $h$ die Verschiebung der Zinsintensität ist, dann
$$
S(\delta_0+h)=\frac12 S''(\delta_0)h^2+o(h^2).
$$
Der Rest geteilt durch $h^2$ neigt zu Null. Da $S''(\delta_0)>0$ gibt es eine Nachbarschaft, in der der Betrag des Rests weniger als $\dfrac14 S''(\delta_0)h^2$ beträgt. Für $h\ne0$ in dieser Nachbarschaft folgt dieser $S(\delta_0+h)>0$.
:::
::::

:::esempio{titolo="Überschuss bei zwei entgegengesetzten Zinsschocks"}
Das Portfolio wird mit den Barwerten $500\,\mathrm{euro}$ zu den Zeiten $1$ und $5$ und den aktuellen Schulden $1000\,\mathrm{euro}$ zu der Zeit $3$ wiederhergestellt. Bei einer Verschiebung von $h$ von der Anfangskraft wird jeder Barwert mit dem neuen relativen Faktor multipliziert, so dass
$$
S(\delta_0+h)=500e^{-h}+500e^{-5h}-1000e^{-3h}.
$$
Der quadratische Begriff ist $2000h^2$. Eine Verschiebung von $0{,}01\,\mathrm{anno}^{-1}$ in jedem der beiden Verse ergibt eine Schätzung von $0{,}20\,\mathrm{euro}$. In diesem Fall gibt die Ausgliederung $500e^{-3h}$ und die Verwendung der Ungleichung $e^{2h}+e^{-2h}\geq2$ das genaue Zeichen. Die Positivität für alle $h\ne0$ ergibt sich aus dem jeweiligen Muster der Zahlungsströme.
:::

::grafico{f="500*exp(-x)+500*exp(-5*x)-1000*exp(-3*x);2000*x^2" xmin=-0.12 xmax=0.12 ymin=-6 ymax=49 nomi="h,euro" etichette="-0.111,-4.2,−0,1;0.093,-4.2,0,1" segmenti="-0.1,-0.7,-0.1,0.7;0.1,-0.7,0.1,0.7" legenda="S(\delta_0+h);2000h^2" punti="0,0,pieno" titolo="Exakter Überschuss und quadratische Näherung bei einer Parallelverschiebung der Zinsintensität"}

:::attenzione
Die Gleichheit der Konvexitäten hinterlässt das Zeichen, zum zu studieren. In Bezug auf die anfängliche Zinsintensität sind Vermögenswerte mit Werten von $3$ EUR zur Zeit $1$ und $1$ EUR zur Zeit von $3$ EUR und Verbindlichkeiten mit Werten von $1$ EUR zur Zeit von $0$ und $3$ EUR zur Zeit von $2$ EUR zu berücksichtigen. Beide Werte sind $4$ Euro, beide wiegten die Daten $6$ und die Quadrate $12$. Der Überschuss beträgt $(e^{-h}-1)^3$, also ändert er sich durch $h=0$. Die ersten beiden Ableitungen sind null, hinterlassen einen kubischen Begriff.

::grafico{f="(exp(-x)-1)^3" xmin=-0.65 xmax=0.65 ymin=-0.2 ymax=0.65 nomi="h,euro" punti="0,0,pieno" segmenti="-0.5,-0.02,-0.5,0.02;0.5,-0.02,0.5,0.02;-0.02,0.5,0.02,0.5" etichette="-0.5,-0.06,−0,5;0.5,0.05,0,5;-0.08,0.5,0,5" legenda="S(\delta_0+h)=(e^{-h}-1)^3" titolo="Überschuss bei gleichen Barwerten, gleicher Duration und gleicher Konvexität. Er ist positiv für $h<0$ und negativ für $h>0$ und hat in $h=0$ einen Wendepunkt mit waagerechter Tangente."}
:::

## Kurs und Wiederanlage am Anlagehorizont

::::teorema{#rischio-reinvestimento titolo="Sensitivität des Werts zum Zielzeitpunkt"}
Soll $c_k>0$ die Beträge in einem Portfolio bestimmter Zahlungsströme sein, die zu Zeiten $t_k$ zu zahlen sind. Betrachten Sie einen Horizont $H$ und gehen Sie davon aus, dass der Schock sofort auftritt, bewegen Sie die Zinsintensität auf die flache Ebene $\delta$ und lassen Sie sie dort für alle Diskontierung und Neuinvestitionen. Der Wert am Zieldatum ist
$$
W_H(\delta)=\sum_k c_ke^{\delta(H-t_k)}.
$$
Die vor $H$ erhaltenen Zahlungsströme werden bis zum Horizont reinvestiert, und später werden die Zahlungsströme mit $H$ bewertet. Ein Zahlungsstrom genau zur Zeit $H$ kommt für den Nennwert. Wenn $D$ die Duration der Zahlungsströme zum ersten Tag ist, dann $W_H'=(H-D)W_H$. Bei der anfänglichen Zinsintensität ist die Empfindlichkeit erster Ordnung genau Null, wenn $D=H$.

:::dimostrazione
Für eine Zahlung vor $H$ stellt der Exponent $\delta(H-t_k)$ Akkumulation dar. Für eine spätere Zahlung stellt es Diskont dar. Die Faktor $e^{\delta H}$ aus der Summe ergibt $W_H=e^{\delta H}V$, wobei $V$ der Barwert der Zahlungsströme ist. Die Unterscheidung des Produkts und die Verwendung von $V'=-VD$ ergibt $W_H'=e^{\delta H}(HV-VD)=(H-D)W_H$. Da $W_H>0$ ist das Zeichen von $H-D$ abhängig.
:::
::::

:::esempio{titolo="Zwei Zahlungsströme vor und nach dem Anlagehorizont"}
Mit anfänglicher Zinsintensität null, ein Portfolio zahlt $400\,\mathrm{euro}$ zwischen einem Jahr und $400\,\mathrm{euro}$ in drei Jahren. Für $H=2$ gilt $W_2(\delta)=400e^\delta+400e^{-\delta}$. Die erste Laufzeit steigt mit der Zinsintensität, weil sie die Wiederanlage der ersten Zahlung beschreibt. Die zweite Abnahme, weil zum Zeitpunkt $2$ die Zahlung zum Zeitpunkt $3$ diskontiert wird. Bei der anfänglichen Zinsintensität sind die beiden Beiträge zum Ableitung $400$ und $-400$, so dass die Empfindlichkeit erster Ordnung verschwindet.

::grafico{f="400*exp(x);400*exp(-x);400*exp(x)+400*exp(-x)" xmin=-0.55 xmax=0.55 ymin=0 ymax=1000 nomi="δ,euro" punti="0,800,pieno" segmenti="-0.5,-20,-0.5,20;0.5,-20,0.5,20" etichette="-0.5,-55,−0,5;0.5,-55,0,5" legenda="400e^{\delta};400e^{-\delta};W_2(\delta)" titolo="Wert beider Rückzahlungen zum Zeitpunkt $2$ in Abhängigkeit von der Zinsintensität $\delta$. Der Endwert der ersten steigt, der Wert der zweiten sinkt. Die Summe $W_2$ erreicht ihr Minimum von $800$ Euro bei $\delta=0$."}
:::

:::osservazione
Horizon Value beschreibt den Erlös einer Strategie, die Einnahmen reinvestieren und die verbleibenden Anleihen zu Preisen verkaufen kann, die auf derselben flachen Kurve basieren. Wenn die tatsächlichen Reinvestitionsraten im Laufe der Zeit variieren, müssen diese auch angegeben werden. Ein bereits bei $H$ verfügbarer Betrag ist von der Zinsbelastung, die zur Versetzung der Zahlungsströme zwischen verschiedenen Terminen verwendet wird, unberührt.
:::

## Neugewichtung zu einem neuen Stichtag

:::definizione{#riequilibrio titolo="Neue Werte und Restlaufzeiten"}
Neubewertung des Portfolios zu einem Zeitpunkt $s>0$. Zahlungen bereits abgewickelt Drop-out aus der Berechnung. Frühere Einnahmen zählen bis zu dem Umfang, dass sie noch gehalten werden, zum Beispiel als Bargeld zum Zeitpunkt $s$. Diskontierung der künftigen Zahlungen zu den ursprünglichen Terminen $t_k>s$ unter Verwendung der verbleibenden Laufzeiten $t_k-s$ und der bei $s$ beobachteten Kurve. **Rebalancing** ändert die Bestände, um die Zielwerte und Empfindlichkeiten am neuen Datum zu erreichen. In der Praxis aktualisieren Sie zunächst die Werte der aktuellen Positionen, dann bestimmen Sie die neuen Ziele und die Unterschiede zu kaufen oder zu verkaufen.
:::

:::esempio{titolo="Kostenkontrolle bei einer Neugewichtung"}
Zu der Zeit sind $1$ Restverpflichtungen mit einem Barwert von $840\,\mathrm{euro}$ und einer Laufzeit von $3$ Jahren zu decken. Die verfügbaren Anleihen haben $1$ und $5$ Jahre. Um Duration zu erreichen, brauchen wir gleiche Quoten, also sind die Zielwerte $420\,\mathrm{euro}$ pro Titel. Die bestehenden Positionen sind $350\,\mathrm{euro}$ und $460\,\mathrm{euro}$ wert. Sie kaufen $70\,\mathrm{euro}$ des kurzen Titels und verkaufen $40\,\mathrm{euro}$ des langen. In Ermangelung von Kassen oder sonstigen Erträgen ist die Differenz von $30\,\mathrm{euro}$ das neue Kapital, das zu tätigen ist. Die Handelsströme können die Laufzeit umverteilt werden, während die Veränderung der Gesamtinvestitionen einen Transfer von Mitteln erfordert.
:::

:::osservazione
Wenn die Zinsintensität zwischen zwei Bewertungen konstant bleibt, kein Zahlungsstrom abfällt und keine Position sich ändert, ist jeder verbleibende Barwert der alte Wert multipliziert mit $e^{\delta s}$. Die Gewichte bleiben unverändert und alle Durationen fallen um $s$ Jahre. In dieser Situation wird die Gleichheit von Werten und Duration erhalten. Nachdem ein Zahlungsstrom oder eine Änderung der Kurve gezahlt wurde, müssen die Gewichte mit neuen Positionen neu berechnet werden. Auch die Fälligkeit der Verbindlichkeit wird ab dem neuen Datum gemessen, da der Vergleich den gleichen zeitlichen Ursprung haben muss.
:::

## Deckung der Zahlungsströme und Zinskurvenschocks

:::definizione{#limiti-immunizzazione titolo="Abstimmung der Zahlungsströme nach Fälligkeit"}
**Zahlungsstrom-Matching** bedeutet, dass zu jedem Tag die Portfolioeinnahmen den zu diesem Zeitpunkt fälligen Zahlungen entsprechen. Wenn die Zahlungsströme sicher sind und beide Seiten dieselben Abzinsungsfaktoren verwenden, stornieren die Überschusskonditionen Datum für Datum für jede Kurve. Passend liefert auch das an den vertraglichen Zahlungsterminen erforderliche Bargeld. Für eine einzige Verpflichtung in diesem Modell ergibt eine Nullkuponanleihe mit dem gleichen Rückzahlungsbetrag und Laufzeit eine exakte Übereinstimmung.
:::

:::esempio{titolo="Auf eine Laufzeit begrenzte Änderung"}
Die Referenzkraft des Portfolios ist $500\,\mathrm{euro}$ Wert zu Nullzeit auf jeder Rückzahlung zu Zeiten $1$ und $5$. Die Schuld ist zum Zeitpunkt $3$ und ist $1000\,\mathrm{euro}$ am selben Tag der Bewertung. Wenn der Abzinsungsfaktor für die Laufzeit auf ein Jahr um $2\%$ in relativen Zahlen sinkt und die anderen unverändert bleiben, gilt der erste Einzug $490\,\mathrm{euro}$. Der neue Überschuss ist $490+500-1000=-10\,\mathrm{euro}$. Die Änderung betrifft nur eine Reife, so dass die Knoten-für-Knoten-Berechnung einen anderen Schock als die parallelen Verschiebungen, die durch Redingtons Ergebnis abgedeckt werden, anspricht.
:::

:::osservazione
Eine Möglichkeit, nicht parallele Bewegungen zu beschreiben, ist die Einführung einer separaten $\delta_t$-Kassakraft für jede $t$-Frist. Der Barwert des Nettozahlungsströme $N_t$ zum Zeitpunkt $t$ beträgt $N_te^{-\delta_t t}$. Wenn sich nur $\delta_t$ ändert, beträgt die Ableitung des Überschusses gegenüber dieser Zinsintensität $-tN_te^{-\delta_t t}$. Wenn $N_t=0$ an jedem Datum, sind alle diese Empfindlichkeiten Null. Bei der Dauergleichung allein kann die Summe der Empfindlichkeiten für eine gemeinsame Schicht gleich Null sein, auch wenn einzelne Fälligkeiten nicht Null-Sensitivitäten haben.
:::

:::attenzione
Das Ausmaß der Absicherung hängt von den Zahlungsströme und von der Art und Weise ab, wie die Zinssätze sich ändern. Die lokale Positivität des Überschusses gilt für ausreichend kleine Schocks. Für einen spezifizierten endlichen Schock, bestimmen Sie das Zeichen, indem Sie die Zahlungsströme mit der tatsächlichen verschobenen Kurve. Ein Portfolio von Wertpapieren mit unsicherer Rückzahlung erfordert auch Annahmen über die Zahlungsströme, weil die Berechnung der Duration und Konvexität hier beschrieben übernimmt feste Zahlungen.
:::
