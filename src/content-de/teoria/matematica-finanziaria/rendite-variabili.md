---
titolo: "Variable Renten, stetige Zahlungsströme und Kapitalaufbau"
sommario: "Bewertung unregelmäßiger Raten, arithmetischer und geometrischer Folgen, stetiger Zahlungsströme und Sparpläne."
---

## Bewertung unregelmäßiger Raten

:::definizione{#rendita-generica titolo="Wert einer variablen Rente"}
Eine **variable Rente** ist eine Folge von Zahlungen, deren Beträge von Termin zu Termin unterschiedlich sein können. Wir bezeichnen mit $R_k$ den Betrag der Rate mit der Nummer $k$ und mit $t_k$ die Zeit von heute bis zu ihrer Fälligkeit. Ist $i>-1$ der effektive Zinssatz für die gewählte Zeiteinheit, so setzen wir $q=1+i$ und $v=q^{-1}$. Der **Barwert** $V_0$ und der **Endwert** $M_T$ zum Zeitpunkt $T\geq t_n$ sind
$$
V_0=\sum_{k=1}^n R_kv^{t_k},
\qquad
M_T=\sum_{k=1}^n R_kq^{T-t_k}.
$$
Für jede Laufzeit ist die Abzinsungsfrist die Zeit von heute bis zur Fälligkeit der Zahlung. Die Akkumulationszeit ist die Zeit vom Fälligkeitstermin bis zum endgültigen Datum. Da $q^{T-t_k}=q^Tv^{t_k}$ beträgt der Endwert auch $M_T=q^TV_0$. Diese Beziehung bietet eine Überprüfung des Ergebnisses, indem jede Zahlung direkt bis zum endgültigen Datum angesammelt wird.
:::

:::esempio{titolo="Drei Einnahmen zu verschiedenen Fälligkeitsterminen"}
Ein Vertrag zahlt $220$ Euro in einem Jahr, $363$ Euro in zwei Jahren und $1331$ Euro in drei Jahren. Bei einer effektiven Jahresrate von $10\%$ liegen die drei Barwerte bei $200$, $300$ bzw. $1000$ Euro. Daher
$$
V_0=\frac{220}{1{,}1}+\frac{363}{1{,}1^2}
+\frac{1331}{1{,}1^3}=1500\,\mathrm{euro}.
$$
Zum Zeitpunkt $3$ fällt die Endzahlung am Bewertungstag selbst, so dass sie den Endwert zu ihrem Nominalbetrag eingibt. Die beiden anderen Zahlungen verdienen Zinsen für zwei Jahre bzw. ein Jahr. Es ist $M_3=220\cdot1{,}1^2+363\cdot1{,}1+1331=1996{,}50\,\mathrm{euro}$, der gleiche Betrag, den Sie von $1500\cdot1{,}1^3$ erhalten.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=4.1 ymin=-0.45 ymax=2.35 linee="-0.3,0 3.5,0;3.38,0.06 3.5,0 3.38,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04;3,-0.04 3,0.04" vettori="1,0,1,0.331;2,0,2,0.546;3,0,3,2.0" etichette="0.85,0.44,220;1.85,0.66,363;2.8,2.12,1331;-0.04,-0.2,0;0.96,-0.2,1;1.96,-0.2,2;2.96,-0.2,3;3.55,-0.03,t (anni)" titolo="Einnahmen von $220$, $363$ und $1331$ Euro zu den Zeitpunkten $1$, $2$ und $3$. Die Pfeile nach oben zeigen Einnahmen. Ihre Höhen sind proportional zu den Beträgen."}

:::

:::attenzione
Der Index einer Zahlung fällt mit ihrem Fälligkeitstermin nur für eine Rente unmittelbar mit Zahlungen von einem Zeitraum getrennt zusammen. Wenn die Einnahmen von $100$ und $110$ Euro heute und in einem Jahr ausbleiben, dann sind $10\%$ Euro heute $100+100=200$ Euro wert. Sie als Raten zu den Zeiten $1$ und $2$ zu bewerten würde das Datum der Bewertung ein ganzes Jahr antizipieren und würde $\dfrac{200}{1{,}1}$ Euro geben.
:::

## Raten in arithmetischer Folge

::::teorema{#progressione-aritmetica titolo="Raten mit konstantem Zuwachs"}
Eine Rente mit $n\geq1$ Zahlungen in Verzug ist **arithmetisch unterschiedlich**, wenn die Differenz $d$ zwischen aufeinander folgenden Zahlungen konstant ist. Da die erste Zahlung ist $R_1$, Zahl $k$ ist $R_k=R_1+(k-1)d$. Sein Barwert kann geschrieben werden als
$$
V_0=R_1a_{\overline n|i}+dG_n(v),
\qquad
a_{\overline n|i}=\sum_{k=1}^n v^k,
\qquad
G_n(v)=\sum_{k=1}^n(k-1)v^k.
$$
Für $v\ne1$ gilt
$$
G_n(v)=\frac{v^2-nv^{n+1}+(n-1)v^{n+2}}{(1-v)^2}.
$$
Für $i=0$ ist es $v=1$, also $G_n(1)=\dfrac{n(n-1)}{2}$ und $a_{\overline n|0}=n$. Diese Zersetzung zeigt den Anteil des Barwerts, der auf die gemeinsame Basis $R_1$ zurückgeht, und den Anteil, der auf die Zuwächse zurückzuführen ist, die sich ab der zweiten Zahlung ergeben.

:::dimostrazione
Durch Linearität der Summe können wir $R_1$ von den konstanten Termen und $d$ von den Termen, die von $k$ abhängen, ausrechnen. Um die Formel für $G_n(v)$ zu erhalten, starten Sie von der endlichen geometrischen Summe $S_n(v)=\sum_{j=0}^{n-1}v^j=\dfrac{1-v^n}{1-v}$. Die Unterscheidung von Begriff nach Begriff und Multiplikation mit $v^2$ ergibt
$$
\begin{aligned}
v^2 S_n'(v)
&=\sum_{j=1}^{n-1}jv^{j+1}=G_n(v)\\[6pt]
&=\frac{v^2(1-v^n)-nv^{n+1}(1-v)}{(1-v)^2}.
\end{aligned}
$$
Die Erweiterung des Zählers ergibt den gewünschten Ausdruck. Wenn $v=1$, die Summe, die $G_n(v)$ definiert, die Ganzzahl von $0$ bis $n-1$ enthält, so gilt die arithmetische Summenformel.
:::
::::

:::esempio{titolo="Anfangsrate aus dem Barwert"}
Drei jährliche Zahlungen haben einen Barwert von $650$ Euro zu Nullzinsen. Jede Zahlung nach der ersten übertrifft die vorherige Zahlung um $50$ Euro. Bei Nullzins entspricht der Barwert der Summe der Beträge, also
$$
650=R_1+(R_1+50)+(R_1+100)=3R_1+150.
$$
Die erste Rate beträgt $\dfrac{500}{3}\,\mathrm{euro}$ und die letzte $\dfrac{800}{3}\,\mathrm{euro}$. Positiv wäre es, wenn wir das gleiche unbekannt finden würden, indem wir $R_1$ mit dem Koeffizienten $a_{\overline 3|i}$ ausrechnen, da der Basisbetrag einmal in jeder Zahlung erscheint.
:::

:::osservazione
Wenn $d<0$, die Zahlungen sinken. Um zu überprüfen, ob alle Quittungen nicht negativ sind, genügt es, $R_1+(n-1)d\geq0$ zu überprüfen, da die letzte Zahlung die kleinste ist. Diese Bedingung ist auch nützlich, wenn man für $n$ löst. Zum Beispiel, beginnend bei $240$ Euro mit einem Rückgang von $70$ Euro pro Periode, ist die vierte Zahlung $30$ Euro und die fünfte wäre $-40$ Euro. Ein Plan, der nur mit diesen Parametern erzielt wird, kann daher um höchstens vier Fristen verlängert werden.

::grafico{curve="t,240-70*(t-1),1,5" xmin=0 xmax=5.8 ymin=-80 ymax=320 nomi="k,euro" punti="1,240,pieno;2,170,pieno;3,100,pieno;4,30,pieno;5,-40,vuoto" segmenti="1,0,1,240;2,0,2,170;3,0,3,100;4,0,4,30;5,0,5,-40" etichette="1.12,262,240;2.12,192,170;3.12,122,100;4.12,52,30;5.15,-58,−40" legenda="R_k=240-70(k-1)" titolo="Raten einer arithmetischen Folge mit $R_1=240$ Euro und $d=-70$ Euro. Ausgefüllte Punkte zeigen die ersten vier Raten. Der offene Punkt zeigt die fünfte Rate, die negativ wäre."}

:::

:::esempio{titolo="Wert eines Zuwachses ab dem zweiten Jahr"}
Der Preis einer Zweijahresrente hängt von zwei Zahlungen ab. Die erste ist $200$ Euro und die zweite $260$ Euro. Mit einer Jahresrate von $10\%$ kann der Vertrag in eine Rente von zwei Zahlungen von $200$ Euro und einen zusätzlichen Empfang von $60$ Euro zum Zeitpunkt $2$ aufgeteilt werden. Daher
$$
V_0=200(v+v^2)+60v^2.
$$
Die Differenz $d=60$ erscheint nur zum Zeitpunkt $2$, da die erste Zahlung bereits den Basisbetrag entspricht. Wenn die zweite Quittung auf $140$ Euro fiele, würden wir $d=-60$ in die gleiche Formel ersetzen. Der Wert würde um $120v^2$ Euro sinken, der Barwert der Änderung der zweiten Zahlung allein.
:::

## Raten in geometrischer Folge

::::teorema{#progressione-geometrica titolo="Raten mit konstanter prozentualer Zunahme"}
Angenommen $n\geq1$ Zahlungen in Verzug mit der ersten Zahlung $R_1$ folgen der Regel $R_k=R_1(1+g)^{k-1}$, wo $g>-1$. Der Parameter $g$ ist der effektive Veränderungssatz der Zahlung pro Periode und $i>-1$ der effektive Zinssatz für den gleichen Zeitraum. Das Verhältnis der aufeinanderfolgenden Barwerte ist $\rho=(1+g)v$. Die folgenden Formeln halten daher.

- Für $i\ne g$ ist es $V_0=\dfrac{R_1}{i-g}\left(1-\rho^n\right)$ wert.
- Für $i=g$ ist es $V_0=\dfrac{nR_1}{1+i}$ wert.

Der Zähler verwendet den Betrag der *ersten tatsächlich geleisteten Zahlung*. Wenn der Vertrag einen Basisbetrag heute vorschreibt und die erste Anpassung vor der Zahlung verlangt, ist der erste zu vergünstigende Betrag die Basis, multipliziert mit $1+g$.

:::dimostrazione
Da die Zahlung $k$ bereits $k-1$ Anpassungen unterzogen wurde und in $k$ Zeiträumen fällig ist, ist ihr Barwert
$$
R_1(1+g)^{k-1}v^k=R_1v\,\rho^{k-1}.
$$
Wenn $\rho\ne1$, die Summe der $n$ Begriffe ist $R_1v\dfrac{1-\rho^n}{1-\rho}$. Da $1-\rho=(i-g)v$ gibt dies die erste Formel. Wenn $\rho=1$, jeder Begriff entspricht $R_1v$ und die Summe gibt die zweite Formel.
:::
::::

:::esempio{titolo="Gleiche abgezinste Beträge"}
Ein Abonnement umfasst vier Jahreseinnahmen und der erste Einzug beträgt $110$ Euro in einem Jahr. Die Beträge steigen um $10\%$ pro Jahr, und die Kalkulationszinsrate beträgt auch $10\%$. Die ersten beiden Werte sind $\dfrac{110}{1{,}1}=100$ Euro und $\dfrac{121}{1{,}1^2}=100$ Euro. Das Verhältnis $\rho$ entspricht $1$, so dass jede der beiden anderen Zahlungen ebenfalls $100$ Euro und der Gesamtwert $400$ Euro beträgt.
:::

:::osservazione
Wenn $i>g$, die Barwerte, weil $\rho<1$, auch wenn die nominalen Beträge steigen. Wenn $i<g$, die Barwerte erhöhen, weil $\rho>1$. Für eine endliche Rente positiver Zahlungen bleibt der Wert in beiden Fällen positiv. Wenn $i<g$, der Nenner $i-g$ und der Faktor $1-\rho^n$ beide negativ sind, ist ihr Verhältnis also positiv. Mit $R_1=100$ Euro, $g=10\%$ Euro und $i=20\%$ Euro ist die sechste Rate $100\cdot1{,}1^5=161{,}05$ Euro wert, während ihr Barwert $\dfrac{161{,}05}{1{,}2^6}\approx53{,}94$ Euro beträgt.

::grafico{curve="t,100*1.1^(t-1),1,6;t,100*1.1^(t-1)/1.2^t,1,6" xmin=0 xmax=6.6 ymin=0 ymax=200 nomi="k,euro" punti="1,100,pieno;2,110,pieno;3,121,pieno;4,133.1,pieno;5,146.41,pieno;6,161.051,pieno;1,83.333,vuoto;2,76.389,vuoto;3,70.023,vuoto;4,64.188,vuoto;5,58.839,vuoto;6,53.936,vuoto" legenda="R_k=100\cdot1{,}1^{k-1};R_kv^k\ \text{mit}\ i=20\%" titolo="Um $10\%$ steigende Raten (ausgefüllte Punkte) und ihre Barwerte bei $20\%$ (offene Punkte). Wegen $\rho=\dfrac{1{,}1}{1{,}2}<1$ sinken die Barwerte trotz steigender Beträge."}

:::

:::esempio{titolo="Bewertung einer aufgeschobenen Rente"}
Eine Rente mit drei Zahlungen stellt den ersten Eingang von $121$ Euro zum Zeitpunkt $2$. Die Zahlungen steigen um $10\%$ pro Periode und der Bewertungssatz beträgt $10\%$. Zur Zeit sind die drei Werte $1$ gleich und ihre Summe ist $3\cdot\dfrac{121}{1{,}1}=330\,\mathrm{euro}$. Von der Zeit $1$ bis heute verbringt ein Jahr, so dass der Barwert $\dfrac{330}{1{,}1}=300\,\mathrm{euro}$. Die Zahlungen werden eine Periode gegenüber den Daten $1,2,3$ aufgeschoben, so dass der zusätzliche Abzinsungsfaktor $v$ beträgt.
:::

## Wachsende ewige Renten und Aufschub

::::teorema{#perpetuita-crescente titolo="Wert einer wachsenden ewigen Rente"}
Eine Perpetuität hat erste Rate $R_1>0$ am Tag $1$ und Raten, die sich auf den Periodensatz $g>-1$. Bei einem Zinssatz von $i>-1$ ist der Barwert endlich, wenn und nur wenn $i>g$. Wenn diese Bedingung erfüllt ist,
$$
V_0=\frac{R_1}{i-g}.
$$
Die Formel gibt den Wert einen Zeitraum vor der ersten Zahlung. Wenn die erste Zahlung zum Zeitpunkt $m+1$, wo $m\geq0$ eine ganze Anzahl von Zeiträumen ist, der Wert zum Zeitpunkt $m$ ist $\dfrac{R_1}{i-g}$ und der Wert zum Zeitpunkt $0$ ist $\dfrac{R_1v^m}{i-g}$.

:::dimostrazione
Der Barwert der ersten $n$ Zahlungen ist die Summe der ersten $n$ Terme einer geometrischen Sequenz mit einem gemeinsamen Verhältnis von $\rho=(1+g)v>0$. Wenn $i>g$, dann $0<\rho<1$ und $\rho^n$ neigt zu Null. Die endliche Annuitätsformel konvergiert daher auf $\dfrac{R_1}{i-g}$. Wenn $i=g$, alle diskontierten Zahlungen $R_1v>0$ und die Teilbeträge ohne gebunden wachsen. Wenn $i<g$, die diskontierten Zahlungen steigen und die Teilbeträge wieder auseinander gehen.
:::
::::

:::esempio{titolo="Heutiger Wert und Restwert nach einer Rate"}
Eine ewige Rente zahlt $120$ Euro in einem Jahr und steigt um $2\%$ pro Fälligkeit. Mit dem Satz von $6\%$ gilt heute $\dfrac{120}{0{,}06-0{,}02}=3000\,\mathrm{euro}$. Unmittelbar nach der ersten Einzahlung ist die nächste Rate $122{,}40$ Euro. Der Rückstand am Tag $1$ beträgt daher $\dfrac{122{,}40}{0{,}04}=3060\,\mathrm{euro}$. Die Ansammlung des Anfangswertes für ein Jahr gibt $3180$ Euro, von denen die bereits gezahlten $120$ Euro abgezogen werden müssen.
:::

:::attenzione
Die Bedingung $i>g$ gilt für die Ewigkeit, weil sie die Summe von unendlich vielen vorhandenen Werten erfordert. Wenn $i=g=5\%$ und die erste Zahlung $105$ Euro beträgt, sind zehn Zahlungen $1000$ Euro wert. Für eine Dauerhaftigkeit zu den gleichen Bedingungen sind die Teilbeträge $100n$ Euro und wachsen ohne gebunden.

::grafico{f="3000*(1-(1.02/1.06)^x);100*x" xmin=0 xmax=54 ymin=0 ymax=6000 nomi="n,euro" asintoti="y=3000" legenda="i=6\%,\ g=2\%,\ R_1=120;i=g=5\%,\ R_1=105" titolo="Barwert der ersten $n$ Raten zweier wachsender ewiger Renten. Mit $i>g$ nähern sich die Partialsummen $\dfrac{120}{0{,}04}=3000$ Euro. Mit $i=g$ betragen sie $100n$ Euro und wachsen unbegrenzt."}

:::

## Zahlungsdichte und konstante Zinsintensität

:::definizione{#flussi-continui titolo="Dichte und Wert eines stetigen Zahlungsstroms"}
Eine **Zahlungsdichte** $c(t)$ drückt die Einzahlung pro Zeiteinheit aus, z. B. in Euro pro Jahr. Über einen kurzen Zeitraum von $\Delta t$ Länge beträgt die Zahlung ca. $c(t)\Delta t$. Für einen am $[0,T]$ vereinnahmten Zahlungsrate und eine konstante Zinsintensität $\delta$ in der gleichen Zeiteinheit haben wir
$$
V_0=\int_0^T c(t)e^{-\delta t}\,dt,
\qquad
M_T=\int_0^T c(t)e^{\delta(T-t)}\,dt.
$$
Die Begrenzung der Summen über kleine Intervalle zu nehmen, gibt das Integral. Der Faktor $e^{-\delta t}$ abgezinst die Zahlung bis heute, während $e^{\delta(T-t)}$ sie bis zum endgültigen Datum anhäuft. Da der zweite Faktor gleich dem ersten multipliziert mit $e^{\delta T}$ ist, ergibt sich daraus $M_T=e^{\delta T}V_0$.
:::

:::esempio{titolo="Stetige Einzahlungen mit konstanter Dichte"}
Wenn der Zahlungsrate konstant bei $c$ Euro pro Jahr ist, dann gibt für $\delta\ne0$ Integration
$$
V_0=\frac{c(1-e^{-\delta T})}{\delta},
\qquad
M_T=\frac{c(e^{\delta T}-1)}{\delta}.
$$
Wenn $\delta=0$, der Gesamtbetrag $cT$ zu beiden Zeitpunkten ist, weil die finanziellen Faktoren $1$ entsprechen. Mit $c=600\,\mathrm{euro/anno}$ und $T=2$ Jahren beträgt der zinslose Betrag $1200$ Euro. Wenn $\delta>0$, der Barwert weniger als $1200$ Euro ist, weil jeder künftige Euro diskontiert wird, während der Endwert größer ist, weil Einlagen vor $T$ Zinsen verdienen. Mit $\delta=0{,}05\,\mathrm{anno}^{-1}$ erhalten Sie $V_0=12000\left(1-e^{-0{,}1}\right)\approx1141{,}95$ Euro und $M_2=12000\left(e^{0{,}1}-1\right)\approx1262{,}05$ Euro.

::grafico{f="600;600*exp(-0.05*x)" area="600*exp(-0.05*x);0;0;2" xmin=0 xmax=3 ymin=0 ymax=750 nomi="t,euro/anno" legenda="c=600;600e^{-0{,}05t}" titolo="Konstante Zahlungsdichte von $600$ Euro jährlich und mit $\delta=0{,}05$ abgezinste Dichte. Die farbige Fläche zwischen $0$ und $2$ entspricht dem Barwert von $V_0=12000\left(1-e^{-0{,}1}\right)$ Euro."}

:::

:::osservazione
Eine Dichte von $1200\,\mathrm{euro/anno}$ verteilt $1200$ Euro über ein ganzes Jahr. Eine Rate von $1200$ EUR am Jahresende konzentriert diesen Betrag auf einen einzigen Moment. Bei gleicher positiver Zinsintensität ist der laufende Zahlungsstrom mit einem höheren Barwert verbunden, da die vor Jahresende eingelösten Beträge für weniger Zeit abgerechnet werden. Wenn das Problem den effektiven Jahressatz $i$ angibt, beträgt die konstante Zinsbelastung für das Integral $\delta=\log(1+i)$.
:::

:::esempio{titolo="In einem Jahr beginnender stetiger Zahlungsstrom"}
Ein konstanter Dichtestrom von $c$ beginnt mit $1$ und endet mit $3$. Mit einer konstanten Zinsintensität $\delta>0$, sein Wert zur Zeit $1$ ist $c\dfrac{1-e^{-2\delta}}{\delta}$, weil der Zahlungsstrom zwei Jahre dauert. Der Barwert ist
$$
V_0=e^{-\delta}\frac{c(1-e^{-2\delta})}{\delta}.
$$
Der Faktor $e^{-\delta}$ Diskontbeträge bis heute der gesamte Wert berechnet zur Zeit $1$. Die Integration von $ce^{-\delta t}$ direkt von $1$ auf $3$ ergibt $\dfrac{c}{\delta}(e^{-\delta}-e^{-3\delta})$.
:::

## Exponentiell wachsende Zahlungsdichte

::::teorema{#flussi-crescenti titolo="Bewertung einer exponentiellen Zahlungsdichte"}
$c(t)=c_0e^{\gamma t}$, mit $c_0>0$ und einer konstanten Zinsintensität $\delta$. Die anfängliche Zahlungsrate $c_0$ ist ein Betrag pro Zeiteinheit, und $\gamma$ ist seine momentane relative Wachstumsrate in der gleichen Zeiteinheit. Für endliche $T$ hängt die Formel davon ab, wie die Wachstumsrate mit der Zinsintensität vergleicht.

- Für $\delta\ne\gamma$ ist es $V_0=c_0\dfrac{1-e^{-(\delta-\gamma)T}}{\delta-\gamma}$ wert.
- Für $\delta=\gamma$ ist es $V_0=c_0T$ wert.

Über einen unendlichen Horizont ist der Barwert genau dann endlich, wenn $\delta>\gamma$. In diesem Fall ist es $\dfrac{c_0}{\delta-\gamma}$.

:::dimostrazione
Die Vervielfachung der Zahlungsrate durch den Abzinsungsfaktor ergibt $c_0e^{(\gamma-\delta)t}$. Für $\gamma\ne\delta$ ist $\dfrac{c_0}{\gamma-\delta}e^{(\gamma-\delta)t}$ eine Stammfunktion. Die Differenz ihrer Werte an den beiden Endpunkten ergibt die Formel. Wenn $\gamma=\delta$, integrieren wir die Konstante $c_0$. Als $T\to+\infty$, wenn $\delta>\gamma$ das exponentielle neigt zu Null und die Formel hat eine endliche Grenze. Wenn $\delta\leq\gamma$, der Integrand immer mindestens $c_0>0$ ist, wächst das Integral ohne Bindung.
:::
::::

:::esempio{titolo="Tatsächliche und abgezinste Zahlungsdichte"}
Mit $c_0=100\,\mathrm{euro/anno}$, $\gamma=0{,}04\,\mathrm{anno}^{-1}$ und $\delta=0{,}08\,\mathrm{anno}^{-1}$ ist die tatsächliche Dichte $100e^{0{,}04t}$ und die aktuelle Dichte $100e^{-0{,}04t}$. Die erste steigt, während die zweite sinkt, weil die Zinsintensität die Wachstumsrate übersteigt. Auf einem unendlichen Horizont ist der Barwert $\dfrac{100}{0{,}04}=2500\,\mathrm{euro}$.

::grafico{f="100*exp(0.04*x);100*exp(-0.04*x)" xmin=0 xmax=10 ymin=0 ymax=160 nomi="t,euro/anno" legenda="100e^{0{,}04t};100e^{-0{,}04t}" titolo="Tatsächliche und auf den Zeitpunkt null abgezinste Zahlungsdichte bei einer jährlichen Zinsintensität von 0,08"}

:::

## Variable Zinsintensität

:::definizione{#intensita-variabile titolo="Abzinsungsfaktor zwischen zwei Zeitpunkten"}
Ist die Zinsintensität $\delta(u)$ über das Intervall zwischen den Daten $s\leq t$ integrierbar, so beträgt der Aufzinsungsfaktor zwischen diesen Daten $\exp\!\left(\int_s^t\delta(u)\,du\right)$. Der **Discount-Faktor** von Zeit $t$ zurück zur Zeit $s$ ist sein Gegenseitigkeitsfaktor,
$$
v(s,t)=\exp\left(-\int_s^t\delta(u)\,du\right).
$$
Ein Betrag $C$ fällig zur Zeit $t$ ist $Cv(s,t)$ zum Zeitpunkt $s$ wert. Bei laufenden Zahlungen von $s$ bis $T$ wird jeder Beitrag $c(t)\,dt$ mit $v(s,t)$ gewichtet, so dass der Wert $\int_s^T c(t)v(s,t)\,dt$ ist. Wenn wir den Zahlungsstrom zu einem Zwischendatum schätzen, beginnt das Integral der Zinsintensität mit demselben Datum.
:::

:::esempio{titolo="Zwei aufeinanderfolgende Werte der Zinsintensität"}
Eine Zinsintensität ist $0{,}03\,\mathrm{anno}^{-1}$ bis $2$ und $0{,}05\,\mathrm{anno}^{-1}$ von $2$ bis $5$. Ein Zahlungseingang von $1000$ Euro zur Zeit $5$ gilt für Zeit $1$
$$
1000\exp\bigl(-0{,}03\cdot1-0{,}05\cdot3\bigr)
=1000e^{-0{,}18}\,\mathrm{euro}.
$$
$1$ bis $2$ vergeht ein Jahr mit der ersten Zinsbesteuerung. $2$ bis $5$ vergehen drei Jahre an der zweiten. Die Integrale addieren, so dass der Gesamtfaktor das Produkt der Faktoren für die beiden Intervalle ist.

::grafico{curve="t,t<1.999?0.03:(t<2.001?0/0:0.05),0,5.5" area="0.03;0;1;2|0.05;0;2;5" segmenti="2,0.03,2,0.05;5,0,5,0.05" etichette="0.25,0.034,δ = 0,03;3.2,0.054,δ = 0,05" xmin=-0.2 xmax=6 ymin=0 ymax=0.07 nomi="u,δ(u)" legenda=0 titolo="Zweistufige Zinsintensität in $\mathrm{anno}^{-1}$. Die farbige Fläche zwischen $1$ und $5$ beträgt $0{,}03\cdot1+0{,}05\cdot3=0{,}18$ und ist der Exponent des Abzinsungsfaktors $e^{-0{,}18}$."}

:::

:::osservazione
Wenn $\delta(u)=a+bu$ mit der Zeit $u$ in Jahren gemessen wird, wird $a$ in $\mathrm{anno}^{-1}$ und $b$ in $\mathrm{anno}^{-2}$ gemessen. Das Integral von $0$ bis $T$ ist $aT+\dfrac{bT^2}{2}$. Sie ist dimensionslos, wie ein Exponent sein muss. Über ein Intervall $[s,t]$ ist das gleiche Integral $a(t-s)+\dfrac{b(t^2-s^2)}{2}$, da die Zinsintensität zum Zeitpunkt $s$ bereits $a+bs$ entspricht.
:::

:::esempio{titolo="Abzinsung einer stetigen Rente bei abschnittsweise definierter Zinsintensität"}
Eine Dichte von $100\,\mathrm{euro/anno}$ ist zwei Jahre lang aktiv. Die Zinsintensität beträgt im ersten Jahr null und im zweiten Jahr $\delta>0$. Das erste Intervall trägt $100$ Euro bei. Ein Einzug zur Zeit $t\in[1,2]$ ist nur für den Abschnitt $1$ bis $t$ selbstverständlich, also ist sein Faktor $e^{-\delta(t-1)}$. Das zweite Intervall trägt $100\dfrac{1-e^{-\delta}}{\delta}$ Euro bei. Die Abstände getrennt zu bewerten, sorgt dafür, dass in jedem Fall der entsprechende exponentielle Faktor verwendet wird.
:::

## Kapitalaufbau

:::definizione{#costituzione-capitale titolo="Gleichung des Sparplans"}
In einem **Kapitalbildungsplan** wird festgelegt, welche Einlagen ein Ziel von $K$ zu einem künftigen Zeitpunkt von $n$ ermöglichen. $C_0$ sind der heute hinterlegte Betrag und $R_k$ die bei $t_k\leq n$ eingelagerten Beträge. Bei konstanter Wirkleistung von $i>-1$ ist die Bedingung
$$
K=C_0q^n+\sum_k R_kq^{n-t_k}.
$$
Jede Laufzeit wird zum Zeitpunkt $n$ bewertet, so dass eine am Zieldatum selbst getätigte Einzahlung mit Faktor $1$ eingeht. Für $n$ gleiche jährliche Einlagen von $R$ in Verzug, die
$$
R=\frac{K-C_0q^n}{s_{\overline n|i}},
\qquad
s_{\overline n|i}=\sum_{j=0}^{n-1}q^j.
$$
Der Unterschied im Zähler ist der Teil des Ziels, der durch die neuen Einlagen gedeckt werden soll. Wenn es Null ist, erreicht die erste Einzahlung das Ziel allein. Wenn es negativ ist, ist ein Abzug oder eine kleinere Anfangslagerstätte erforderlich, um $K$ genau zu erreichen, weil das Hinzufügen positiver Einlagen den Endwert erhöhen würde.
:::

:::esempio{titolo="Ergänzende Einzahlung am Ende"}
Ein Konto verdient $10\%$ pro Jahr. Heute sind Einlagen von $1000$ Euro und $500$ Euro in einem Jahr geplant. Das Ziel ist $2000$ Euro am Ende des zweiten Jahres. Zu diesem Zeitpunkt sind die bereits vorgesehenen Einlagen $1000\cdot1{,}1^2+500\cdot1{,}1=1760\,\mathrm{euro}$ wert. Am Zieldatum müssen daher weitere $240$ Euro eingezahlt werden. Wenn man sich für die Zahlung der Ergänzung ein Jahr zuvor entscheidet, wird der Betrag $\dfrac{240}{1{,}1}\,\mathrm{euro}$ betragen, weil er ein Jahr Zinsen reifen muss, bevor der gleiche endgültige Unterschied zu decken.

::grafico{curve="t,t<0.999?1000*1.1^t:(t<1.001?0/0:(t<1.999?1600*1.1^(t-1):0/0)),0,2" segmenti="1,1100,1,1600;2,1760,2,2000" punti="0,1000,pieno;1,1100,vuoto;1,1600,pieno;2,1760,vuoto;2,2000,pieno" etichette="0.1,850,1000;1.06,1020,1100;0.68,1640,1600;1.8,1590,1760;1.65,2080,2000" xmin=-0.1 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda=0 titolo="Kontostand bei $10\%$ Zins mit Einzahlungen von $1000$ Euro zum Zeitpunkt $0$, $500$ Euro zum Zeitpunkt $1$ und $240$ Euro zum Zeitpunkt $2$. Offene Punkte zeigen den Stand vor den Einzahlungen, ausgefüllte den Stand direkt danach."}

:::

:::osservazione
Der Endwert kann mit einem Relief kontrolliert werden. Wenn $B_k$ der Saldo unmittelbar nach der Zahlung zur Zeit $k$, Sie $B_k=qB_{k-1}+R_k$ mit $B_0=C_0$. Die Zinsen auf den Saldo, der während des Zeitraums investiert wurde, werden zunächst zuzüglich der Einlage fällig. Im Kapitel Tilgungen hingegen ist die Zahlung nach Fälligkeit negativ, da sie das zurückzuzahlende Kapital verringert.
:::
