---
titolo: "Kapitalwert, interner Zinsfuß und Investitionsvergleich"
sommario: "Kapitalwert, interner Zinsfuß, Projektvergleich, effektive Kreditkosten und Amortisationsdauer."
---

## Kapitalwert

:::definizione{#van titolo="Kapitalwert"}
Ein Projekt erfordert Auszahlungen und führt zu Einzahlungen zu unterschiedlichen Zeitpunkten. Um den Saldo in Euro zum Anfangszeitpunkt auszudrücken, zinsen wir jede Zahlung mit demselben Kalkulationszinssatz auf den Zeitpunkt $0$ ab.

$C_0>0$ sei der Aufwand zum Zeitpunkt $0$. Wir weisen mit $F_k$ den Zahlungsstrom zur Zeit $t_k>0$, positiv für einen Einzug und negativ für eine Zahlung. Wenn $i>-1$ der effektive Satz für die Zeiteinheit ist, die zur Messung der $t_k$, der $q=1+i$ und $v=q^{-1}$ verwendet wird. Der **netto-Gegenwert** ist
$$
\operatorname{VAN}(i)=-C_0+\sum_{k=1}^n F_kv^{t_k}.
$$
Der Begriff $-C_0$ ist bereits in der Zeit-$0$ Euro. Der Faktor $v^{t_k}$ drückt in Euro der Zeit $0$ auch den Zahlungsstrom zum Datum $t_k$ aus, so dass die Summe den Überschuss der aktuellen Einnahmen über die der Zahlungen mißt.
:::

:::esempio{titolo="Zwei Einnahmen nach der Anfangsauszahlung"}
Eine Investition kostet heute $100\,\mathrm{euro}$ und produziert $60\,\mathrm{euro}$ am Ende jedes der beiden folgenden Jahre. Zum effektiven Jahreszins des $10\%$, die erste Einzahlung gilt heute $\dfrac{60}{1{,}1}\,\mathrm{euro}$ und der zweite ist gültig $\dfrac{60}{1{,}1^2}\,\mathrm{euro}$. Die anfängliche Ausgabe geht in voller Höhe ein, so
$$
\begin{aligned}
\operatorname{VAN}(0{,}10)
&=-100+\frac{60}{1{,}1}+\frac{60}{1{,}1^2}\\[6pt]
&\approx 4{,}13\,\mathrm{euro}.
\end{aligned}
$$
Die beiden Einnahmen haben den gleichen Nennbetrag. Die zweite kommt ein Jahr später, so dass ihr Barwert niedriger ist. Die auf den neuesten Stand gebrachte Summe übersteigt die Auszahlung von ca. $4{,}13\,\mathrm{euro}$.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.3 ymax=0.95 linee="-0.3,0 2.55,0;2.43,0.06 2.55,0 2.43,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-1;1,0,1,0.6;2,0,2,0.6" etichette="-0.22,-1.12,100;0.88,0.72,60;1.88,0.72,60;0.1,0.12,0;1.1,-0.15,1;2.1,-0.15,2;2.75,-0.03,t" titolo="Zahlungsstrom der Investition in Euro mit $t$ in Jahren. Der Pfeil nach unten zeigt die Auszahlung von $100$ zum Zeitpunkt $0$. Die Pfeile nach oben zeigen die Eingänge von $60$ zu den Zeitpunkten $1$ und $2$."}
:::

:::osservazione
Wenn die Alternative dazu ist, auf das Projekt zu verzichten und der Zinssatz $i$ die Kosten für die Finanzierung im Modell misst, gibt die **NPV-Regel** drei mögliche Ergebnisse.

- Für $\operatorname{VAN}(i)>0$ bietet das Projekt einen Wertüberschuß gegenüber der Alternative.
- Bei $\operatorname{VAN}(i)=0$ ausgleicht der Wert der Einnahmen genau den Wert der Zahlungen zu dem zugeteilten Satz.
- Bei $\operatorname{VAN}(i)<0$ ist der Wert der Einnahmen niedriger als bei den Zahlungen.

Wenn die Einnahmen heute bei dem zugeteilten Satz $1000\,\mathrm{euro}$ wert sind und die einzigen Kosten der ursprüngliche Preis sind, ist $1000\,\mathrm{euro}$ der ausgeglichene Preis. Der Preis von $40\,\mathrm{euro}$ erhöht den VAN um $40\,\mathrm{euro}$, weil der Preis ist ein Zahlungsstrom zur Zeit $0$.
:::

:::esempio{titolo="Erlös und Kosten zum selben Zeitpunkt"}
Eine Maschine kostet heute $600\,\mathrm{euro}$. Nach einem Jahr erzeugt er einen Ertrag von $500\,\mathrm{euro}$ und benötigt eine Wartung von $60\,\mathrm{euro}$. Am Ende des zweiten Jahres wird es zu $242\,\mathrm{euro}$ verkauft. Die ersten beiden künftigen Beträge sind zum gleichen Zeitpunkt verfügbar, so dass der Nettozahlungsstrom des ersten Jahres $500-60=440\,\mathrm{euro}$ beträgt. Jährliche Rate von $10\%$,
$$
\operatorname{VAN}(0{,}10)
=-600+\frac{440}{1{,}1}+\frac{242}{1{,}1^2}
=-600+400+200=0.
$$
Der Erlös aus dem Verkauf trägt zum Wert des Projekts bei, da es sich um einen künftigen Bareinzug handelt. Wenn sie ein Jahr zuvor erhalten würden, würde sich ihr Abzinsungsfaktor vom Faktor des zweiten Jahres unterscheiden.
:::

## Interner Zinsfuß

:::definizione{#tir titolo="Interner Zinsfuß"}
In einer NPV-Berechnung wird der Satz angegeben. Die Höhe des NPV-Werts in Höhe von Null bestimmt alternativ den Zinssatz, zu dem die künftigen Zahlungsströme dem anfänglichen Aufwand entsprechen.

Ein Satz von $i^*>-1$ ist ein **interner Renditesatz** oder TIR, wenn $\operatorname{VAN}(i^*)=0$. Die Rate wird pro Zeiteinheit ausgedrückt, in der die Daten gemessen werden. Für eine erste Ausgabe $C_0>0$ und eine einzige Quittung $M>0$ nach $T>0$ Perioden, die Break-even Gleichung gibt
$$
\begin{aligned}
C_0&=M(1+i^*)^{-T},\\[6pt]
(1+i^*)^T&=\frac{M}{C_0},\\[6pt]
i^*&=\left(\frac{M}{C_0}\right)^{\frac{1}{T}}-1.
\end{aligned}
$$
Das Verhältnis $\dfrac{M}{C_0}$ ist der Wachstumsfaktor für das volle Intervall. Die Erhöhung dieses Faktors auf die Leistung $\dfrac{1}{T}$ gibt den entsprechenden Wachstumsfaktor für eine Zeiteinheit an.
:::

:::esempio{titolo="Von der Zweijahresrendite zum Jahreszinssatz"}
Eine Auszahlung von $1000\,\mathrm{euro}$ wird von einem einzigen Zahlungseingang von $1210\,\mathrm{euro}$ zu Zeit $2$ gefolgt, gemessen in Jahren. Der Faktor in den zwei Jahren ist $1{,}21$. Da $1{,}1^2=1{,}21$, ist der Jahreszins $10\%$. Ersetzt man ihn in der Gleichung des ausgeglichenen Haushalts, ergibt man $\dfrac{1210}{1{,}1^2}=1000$.

Der Gesamtgewinn beträgt $21\%$ des Aufwands. Ein hypothetisches Kapital, das zum Äquivalentsatz $100\,\mathrm{euro}$ im ersten Jahr und $110\,\mathrm{euro}$ im zweiten Jahr wächst, da sich die zweite Anwendung des Zinssatzes auf $1100\,\mathrm{euro}$ bezieht. Die tatsächliche Investition macht eine einzige Zahlung am Ende des zweiten Jahres.
:::

:::osservazione
Für Ganzzahl-Zahlungsdaten wird die IRR-Gleichung durch die Substitution $v=(1+i)^{-1}$ in ein Polynom in $v$ verwandelt. Die relevanten Wurzeln sind die reellen Werte $v>0$ weil $1+i>0$. Jeder gibt einen Satz $i=v^{-1}-1$.

Für den Zahlungsstrom $(-300,165,181{,}5)$ an den Daten $0,1,2$, es ist $-300+165v+181{,}5v^2=0$. Mit $v=\dfrac{10}{11}$ ist die erste Amtszeit $150$ und die zweite Amtszeit $150$, was $i^*=10\%$. Neben der Überprüfung der Algebra überprüft die Substitution die Gleichwertigkeit in bar.
:::

## Eindeutigkeit bei konventionellen Investitionen

::::teorema{#unicita-tir titolo="Existenz und Eindeutigkeit des internen Zinsfußes einer konventionellen Investition"}
$C_0>0$ und $F_k\geq 0$ für jeden $k$, mit mindestens einem $F_k>0$. Nehmen wir an, dass $t_k$ alle mal positiv sind. NPV ist kontinuierlich und streng rückläufig auf $(-1,+\infty)$ und hat genau ein IRR $i^*$.

- Wenn $\sum_k F_k>C_0$, dann $i^*>0$.
- Wenn $\sum_k F_k=C_0$, dann $i^*=0$.
- Wenn $\sum_k F_k<C_0$, dann $-1<i^*<0$.

Darüber hinaus ist NPV mit einer bestimmten Rate $i>-1$ genau dann positiv, wenn $i<i^*$. In diesem Fall ist der Vergleich des IRR mit dem Bewertungssatz das Zeichen des NPV.

::grafico{f="-300+165/(1+x/100)+181.5/(1+x/100)^2" xmin=-40 xmax=160 ymin=-400 ymax=600 asintoti="y=-300" punti="0,46.5,pieno;10,0,pieno" etichette="17,70,i* = 10%" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="Kapitalwert in Euro bei einer Auszahlung von $300$ Euro und Eingängen von $165$ und $181{,}5$ Euro zu den Zeitpunkten $1$ und $2$ mit $i$ in Prozentpunkten. Die Funktion fällt, beträgt $46{,}5$ Euro für $i=0$, verschwindet beim einzigen internen Zinsfuß $i^*=10\%$ und strebt gegen $-300$ Euro für $i\to+\infty$."}

:::dimostrazione
Jeder positive Empfang verliert den Barwert, wenn die Rate steigt. Formal ist die Ableitung in Bezug auf $i$
$$
\operatorname{VAN}'(i)
=-\sum_{k=1}^n t_kF_k(1+i)^{-t_k-1}<0.
$$
Mindestens ein Summand ist streng negativ, und die anderen sind nicht positiv, so dass die Ableitung ist negativ in der gesamten Domäne. Wie $i\to-1^+$, so nähert sich der Abzinsungsfaktor für jeden positiven Empfang $+\infty$, und damit NPV auch $+\infty$. Wie $i\to+\infty$, die Barwerte der Einnahmen neigen zu Null, so NPV neigt zu $-C_0$. Der Zwischenwert Theorem gibt eine Wurzel, und strenge Monotonie macht es einzigartig. Der Vergleich mit $\operatorname{VAN}(0)=\sum_kF_k-C_0$ bestimmt das Wurzelzeichen.
:::
::::

:::esempio{titolo="Nullstellenbestimmung durch Bisektion"}
Eine Investition kostet $260\,\mathrm{euro}$ und zahlt $150\,\mathrm{euro}$ am Ende jedes der beiden folgenden Jahre. Bei Null beträgt der VAN $40\,\mathrm{euro}$. Bei $20\%$ ist es $-260+125+\dfrac{625}{6}<0$, so dass die einzigartige IRR zwischen $0\%$ und $20\%$ liegt.

Der Mittelpunkt ist $10\%$. Zu diesem Satz ist der VAN $-260+\dfrac{150}{1{,}1}+\dfrac{150}{1{,}1^2}\approx0{,}33\,\mathrm{euro}$ wert. Da es positiv ist und NPV abnimmt, halten Sie das Intervall von $10\%$ auf $20\%$ fest. Jede Iteration halbiert die Breite des Intervalls. Die Suche endet, wenn die beiden Endpunkte mit der geforderten Präzision übereinstimmen.

::grafico{f="-260+150/(1+x/100)+150/(1+x/100)^2" xmin=0 xmax=20 ymin=-40 ymax=60 punti="0,40,pieno;10,0.33,pieno;20,-30.83,pieno" segmenti="10,-40,10,60;20,-40,20,60" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="Kapitalwert in Euro des Projekts über $260$ Euro mit zwei Eingängen von $150$ Euro und $i$ in Prozentpunkten. Er beträgt $40$ Euro für $i=0$, etwa $0{,}33$ Euro für $i=10\%$ und etwa $-30{,}83$ Euro für $i=20\%$. Die gestrichelten Geraden begrenzen das nach dem ersten Schritt verbleibende Intervall."}
:::

## Zahlungsströme mit mehreren Vorzeichenwechseln

:::attenzione{#tir-multipli titolo="Mehrere oder keine internen Zinsfüße"}
Eine außergewöhnliche Wartung oder Schließungskosten können eine Einzahlung folgen. In diesem Fall wird die Aktualisierung einer zukünftigen Zahlung einen Termin ergeben, der steigt, wenn die Rate steigt, so dass die Monotonie auf dem spezifischen Zahlungsstrom überprüft werden muss.

Für die Zahlungsströme $-100$, $230$ und $-132$ bei mal $0$, $1$ und $2$ ist die Gleichung
$$
-100+230v-132v^2=-(11v-10)(12v-10)=0.
$$
Die beiden Wurzeln sind $v=\dfrac{10}{11}$ und $v=\dfrac{5}{6}$, beide positiv. Die entsprechenden Sätze sind daher $10\%$ und $20\%$. Bei Null ist der VAN $-2\,\mathrm{euro}$ wert, obwohl zwei positive TIRs vorhanden sind.

Für die Zahlungsströme $(-100,180,-100)$ ergibt sich die Gleichung
$$
-100+180v-100v^2=-100(v-0{,}9)^2-19<0.
$$
NPV ist immer negativ und es gibt keinen IRR. Beide Beispiele haben zwei Zeichenänderungen, so dass die Anzahl der Zeichenänderungen allein die Anzahl der zulässigen Wurzeln nicht bestimmt.
:::

::grafico{f="-100+230/(1+x)-132/(1+x)^2" xmin=0 xmax=0.31 ymin=-2.2 ymax=0.45 punti="0.1,0;0.2,0" etichette="0.105,-0.5,10%;0.205,-0.5,20%" nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="Kapitalwert eines Zahlungsstroms mit zwei internen Zinsfüßen"}

:::osservazione
Für den Zahlungsstrom-Stream $(-100,230,-132)$ ist das Produkt $-(11v-10)(12v-10)$ positiv, wenn $v$ zwischen $\dfrac{5}{6}$ und $\dfrac{10}{11}$ liegt. Da $i=v^{-1}-1$ mit $v>0$ zunimmt, ist NPV bei $10\%<i<20\%$ genau positiv.

Eine Doppelwurzel kann einen weiteren Ausgang haben. Für $(-100,220,-121)$ gilt $\operatorname{VAN}(i)=-(11v-10)^2$. Es gibt nur einen IRR, $10\%$, aber NPV ist negativ auf beiden Seiten. Ein Satz, der den VAN abschwört, bedeutet einen ausgeglichenen Satz. Das Zeichenwechseln ist eine separate Eigenschaft, die Sie durch die Prüfung der Funktion an beiden Seiten überprüfen.
:::

## Vergleich alternativer Projekte

:::definizione{#confronto-progetti titolo="Differenzkapitalwert"}
Zwei Projekte schließen sich gegenseitig aus, wenn man höchstens eine durchführen kann. Sie müssen mit demselben Bewertungssatz, demselben Bezugsdatum und kohärenten Annahmen für künftige Zahlungsströme verglichen werden. Ist ein Projekt mit den verfügbaren Ressourcen realisierbar, wird das mit dem höheren NPV bevorzugt, wobei die Option der Übernahme ebenfalls nicht berücksichtigt wird.

Indem mit $A$ und $B$ die beiden Projekte, die Differenzzahlungsstrom $B-A$ wird durch Entfernen des Zahlungsstroms von $A$ Durch $B$ am selben Tag. Für die Linearität der Aktualisierung gilt
$$
\operatorname{VAN}_{B-A}(i)
=\operatorname{VAN}_B(i)-\operatorname{VAN}_A(i).
$$
Das Ergebnis misst den Mehrwert $B$ bietet über $A$. Wenn $B$ den größeren anfänglichen Aufwand erfordert, ist der Zeit-$0$ Zahlungsstrom von $B-A$ negativ und stellt das erforderliche zusätzliche Kapital dar.
:::

:::esempio{titolo="Prozentuale Rendite und Wert in Euro"}
Das Projekt $A$ kostet heute $100\,\mathrm{euro}$ und kassiert $130\,\mathrm{euro}$ nach einem Jahr. Das Projekt $B$ kostet $500\,\mathrm{euro}$ und erhält $600\,\mathrm{euro}$ am selben Tag. Die IRR sind $30\%$ bzw. $20\%$. Die Kapitalwerte betragen bei einer Kalkulationszinsrate von $10\%$
$$
\begin{aligned}
\operatorname{VAN}_A&=-100+\frac{130}{1{,}1}=\frac{200}{11},\\[6pt]
\operatorname{VAN}_B&=-500+\frac{600}{1{,}1}=\frac{500}{11}.
\end{aligned}
$$
Der VAN von $B$ ist größer als $\dfrac{300}{11}\,\mathrm{euro}$. Die Umstellung von $A$ auf $B$ kostet $400\,\mathrm{euro}$ heute und produziert $470\,\mathrm{euro}$ mehr in einem Jahr. Die Leistung dieser zusätzlichen Verwendung beträgt $17{,}5\%$, die über der Kalkulationszinsrate liegt. Der skalierte Vergleich erklärt, warum die $10\%$ Sie wählen $B$.

::grafico{f="-100+130/(1+x/100);-500+600/(1+x/100)" xmin=0 xmax=45 ymin=-100 ymax=100 punti="10,18.18,pieno;10,45.45,pieno;17.5,10.64,vuoto;20,0,pieno;30,0,pieno" segmenti="10,0,10,45.45" nomi="i,VAN" legenda="\operatorname{VAN}_A(i);\operatorname{VAN}_B(i)" titolo="Kapitalwerte in Euro der Projekte $A$ und $B$ in Abhängigkeit von $i$ in Prozentpunkten. Die Nullstellen sind die internen Zinsfüße $30\%$ für $A$ und $20\%$ für $B$. Die Kurven schneiden sich bei $i=17{,}5\%$ (offener Punkt). Bei $10\%$ ist der Kapitalwert von $B$ größer."}
:::

:::osservazione
Ein Projekt von geringerer Duration kann Raum für eine Erneuerung, eine alternative Nutzung oder einen Zeitraum ohne andere Zahlungsströme lassen. Wenn eine Maschine zwei Jahre dauert, aber der Service für vier erforderlich ist, muss ein Vergleich mit einer Vierjahresmaschine das berücksichtigen, was ab dem dritten Jahr passiert. Wird der Ersatz zu denselben Bedingungen vorgenommen, so wird der NPV des zweiten Zyklus vom Zeitpunkt des Austauschs bis zum Zeitpunkt des $0$. Bei nur einmal verfügbaren Projekten sind nur die am oder nach dem Ende jedes Projekts tatsächlich erwarteten Zahlungsströme, wie der endgültige Verkauf, zu berücksichtigen. Die Wahl des Horizonts hängt vom wirtschaftlichen Problem ab.

Zum Beispiel hat eine Zweijahresmaschine VAN von $110\,\mathrm{euro}$ pro Zyklus, gemessen am Zeitpunkt des Kaufs des Zyklus. Die Vierjahresmaschine hat VAN von $205\,\mathrm{euro}$. Wenn die Jahresrate $10\%$ beträgt und die Zweijahresmaschine nach zwei Jahren zu gleichen Bedingungen ersetzt wird, ist der Kapitalwert der beiden Zyklen
$$
110+\frac{110}{1{,}1^2}\approx200{,}91\,\mathrm{euro}.
$$
Die $110\,\mathrm{euro}$ des zweiten Zyklus geben den Saldo ihrer Euro-Flows im Jahr $2$ aus. Die Abteilung für $1{,}1^2$ drückt sie in Euro des ursprünglichen Datums aus, so dass sie mit dem VAN des ersten Zyklus kombiniert werden können. Die beiden Zyklen haben einen niedrigeren VAN als die Vierjahresmaschine, obwohl die Werte zu Beginn der beiden Zyklen getrennt auf $220\,\mathrm{euro}$ geschätzt werden.
:::

## Indifferenzzinssätze

:::definizione{#tasso-soglia titolo="Indifferenzzinssatz zweier Projekte"}
Eine **Aktualitätsrate** ist ein Wert von $i>-1$, wobei $\operatorname{VAN}_B(i)=\operatorname{VAN}_A(i)$. Es ist durch die Annullierung $\operatorname{VAN}_{B-A}(i)$. Wenn die inkrementellen Zahlungsströme einen anfänglichen Aufwand und nicht negative zukünftige Einnahmen, zumindest einen von ihnen positiv, umfassen, gilt der Eindeutigkeitssatz für $B-A$. In diesem Fall hat unterhalb des Überleitungssatzes Projekt $B$ das höhere NPV, und darüber hinaus hat dieses Projekt das niedrigere NPV.

Dieses Ergebnis zählt die beiden Projekte. Um zu entscheiden, ob das bevorzugte Projekt einen Wert schafft, muss auch sein NPV mit dem NPV der Option der Verpflichtung verglichen werden.
:::

:::esempio{titolo="Einnahmen zu unterschiedlichen Zeitpunkten bei gleichen Kosten"}
Zwei Projekte haben die gleichen Anfangskosten. Das Projekt $A$ Einzahlung $110\,\mathrm{euro}$ in einem Jahr und $B$ Einzahlung $121$ In zwei Jahren. Bei der Frequenzweiche
$$
\begin{aligned}
\frac{110}{q}&=\frac{121}{q^2},\\[6pt]
q&=\frac{121}{110}=1{,}1.
\end{aligned}
$$
Da $q>0$ hat der Unterschied $\dfrac{121-110q}{q^2}$ das gleiche Zeichen wie $121-110q$. $B$ hat somit den höheren NPV für $i<10\%$, $A$ den höheren NPV für $i>10\%$. Der anfängliche Aufwand storniert nur, weil es für beide Projekte dasselbe ist.

::grafico{f="110/(1+x/100);121/(1+x/100)^2" xmin=0 xmax=20 ymin=80 ymax=125 punti="10,100,pieno" segmenti="10,80,10,100" nomi="i,euro" legenda="\dfrac{110}{1+i};\dfrac{121}{(1+i)^2}" titolo="Barwerte der Eingänge von $A$ und $B$ in Euro mit $i$ in Prozentpunkten. Bei $i=10\%$ schneiden sich die Kurven. Beide Eingänge sind dort $100$ Euro wert. Links liegt die Kurve von $B$ höher, rechts tiefer."}
:::

:::osservazione
Selbst wenn $A$ und $B$ konventionelle Investitionen sind, kann die Subtraktion ihrer Zahlungsströme zu mehreren Terminen Einnahmen und Abflüsse produzieren. Die inkrementellen Zahlungsströme können daher über mehrere Crossover-Raten verfügen. Um die Projekte in diesem Fall zu ordnen, prüfen Sie das Zeichen der NPV-Unterschied in dem Intervall, das die angegebene Rate enthält. Wenn die Zahlungsströme zu jedem Zeitpunkt zusammenfallen, ist die Differenz in NPV gleich Null und jeder zulässige Zinssatz gibt den gleichen Wert an.
:::

## Effektive Finanzierungskosten

:::definizione{#taeg titolo="Effektivzinssatz des Zahlungsstroms des Kreditnehmers"}
Der Schuldner erhält das nominale Kapital $C$ und zahlt sofort Kosten für $S$, mit $C-S>0$. Am Datum $t_k>0$ zahlt der Kreditnehmer Beträge $R_k\geq 0$, mindestens einer davon positiv. Aus der Sicht des Kreditnehmers ist der erste Zahlungsstrom positiv und die nachfolgenden Zahlungen negativ. Der **effektive Zinssatz für die Zahlungsströme** ist der Zinssatz, zu dem NPV Null ist, so dass er
$$
C-S=\sum_{k=1}^n R_k(1+i)^{-t_k}.
$$
Die Multiplikation aller Zahlungsströme um $-1$ lässt die Nullen von NPV unverändert. Der resultierende Zahlungsstrom hat einen anfänglichen Aufwand gefolgt von Quittungen, so dass die Eindeutigkeit Theorem garantiert genau eine Rate in der Domain $i>-1$.
:::

:::esempio{titolo="Am Auszahlungstag gezahlte Gebühren"}
Der Vertrag sieht ein nominales Kapital von $1050\,\mathrm{euro}$, sofortige Kosten von $50\,\mathrm{euro}$ und eine Rückzahlung von $1100\,\mathrm{euro}$ in einem Jahr vor. Am Anfang stehen $1000\,\mathrm{euro}$, also $1000=\dfrac{1100}{1+i}$ und $i=10\%$. Wenn man die $1050\,\mathrm{euro}$ Nennbeträge als verfügbare Summen verwendet, würde man einen niedrigeren Satz erhalten, da die Rückzahlung mit einem höheren Anfangskapital verglichen würde.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.7 xmax=2.1 ymin=-1.4 ymax=1.25 linee="-0.3,0 1.65,0;1.53,0.06 1.65,0 1.53,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04" vettori="0,0,0,1;1,0,1,-1.1" etichette="-0.3,1.08,1000;0.7,-1.25,1100;0.1,-0.15,0;1.1,0.12,1;1.85,-0.03,t" titolo="Zahlungen des Kreditnehmers in Euro mit $t$ in Jahren. Der Pfeil nach oben zeigt das verfügbare Kapital von $1000=1050-50$ zum Zeitpunkt $0$, der Pfeil nach unten die Rückzahlung von $1100$ zum Zeitpunkt $1$."}
:::

:::osservazione
Wenn Daten in Monaten gemessen werden, ist die Wurzel $i_m$ eine monatliche Rate. Der äquivalente effektive Jahressatz beträgt $(1+i_m)^{12}-1$, da ein Jahr zwölf Anwendungen des monatlichen Faktors umfasst. Die mit einer Ratenzahlung bezahlten Gebühren werden zur Zahlung dieses Datums hinzugerechnet. Vorläufige Gebühren werden vom Kapital abgezogen.

Diese Berechnung gibt die Kosten der im Problem angegebenen Zahlungsströme an. Die Bestimmung des jährlichen Gebührensatzes (TAEG in Italien) für ein tatsächliches Produkt erfordert die für dieses Produkt geltenden Kostenkomponenten und Zeitvorgaben.
:::

## Dynamische Amortisationsdauer

:::definizione{#recupero-attualizzato titolo="Diskrete dynamische Amortisationsdauer"}
Let $C_0>0$ die anfänglichen Kosten und $F_k\geq0$ die Einnahmen an den bestellten Daten $0<t_1<\cdots<t_n$. $i>-1$, let $S_m$ den Barwert der ersten $m$ Einnahmen bezeichnen. Die **verringerte Rückzahlungsfrist** endet am ersten Tag $t_m$, so dass
$$
S_m=\sum_{k=1}^m F_k(1+i)^{-t_k}\geq C_0.
$$
Die Zuschläge von $S_m$ sind nicht negativ, so dass nach dem ersten Rückzahlungsdatum die kumulative Summe mindestens so hoch bleibt wie die Kosten. Wenn $S_n<C_0$, gibt es keine Rückzahlung innerhalb des Projekthorizonts. Genaue Gleichheit zählt zur Zeit $t_m$ als Rache.
:::

:::esempio{titolo="Statische und dynamische Amortisation"}
Ein Projekt kostet $105\,\mathrm{euro}$ und kassiert $55\,\mathrm{euro}$ am Ende des ersten Jahres, $55$ am Ende des zweiten und $44$ am Ende des dritten Jahres. Die nicht diskontierte Summe der ersten beiden Einnahmen ist $110\,\mathrm{euro}$, so dass die einfache Einziehung erfolgt im zweiten Jahr.

Mit $10\%$ sind die ersten beiden Einnahmen $50+\dfrac{500}{11}\approx95{,}45\,\mathrm{euro}$ wert. Der dritte beträgt $\dfrac{44}{1{,}1^3}\approx33{,}06\,\mathrm{euro}$. Die kumulierte Summe beträgt $105\,\mathrm{euro}$ im dritten Jahr, so dass die aktualisierte Rückforderung zu diesem Zeitpunkt erfolgt. Vor dem dritten Zahlungsdatum stehen nur die ersten beiden Belege zur Verfügung.

::grafico{f="105" xmin=0 xmax=3.5 ymin=0 ymax=200 punti="1,50,pieno;2,95.45,pieno;3,128.51,pieno;1,55,vuoto;2,110,vuoto;3,154,vuoto" nomi="t,euro" legenda="C_0=105" titolo="Kumulierte Einnahmen zu den Zeitpunkten $1$, $2$ und $3$ in Euro. Offene Punkte zeigen die nominalen Summen $55$, $110$ und $154$, ausgefüllte die mit $10\%$ abgezinsten Summen von etwa $50$, $95{,}45$ und $128{,}51$. Die offenen Punkte übersteigen die Kostengerade zum Zeitpunkt $2$, die ausgefüllten zum Zeitpunkt $3$."}
:::

:::attenzione
Zwei Projekte können am gleichen Tag zurückzahlen und haben unterschiedliche NPV. Im Jahr $10\%$ werden zwei Projekte, die $100\,\mathrm{euro}$ kosten und beide $110\,\mathrm{euro}$ nach einem Jahr einzahlen, beide im ersten Jahr wieder eingelöst. Wenn das zweite Projekt im zweiten Jahr $121\,\mathrm{euro}$ erhält, ist sein VAN $100\,\mathrm{euro}$, während das erste Projekt null ist.

Sind die Zahlungen nach den kumulativen Einnahmen fällig, so kann der kumulative Nettobetrag wieder unter die ursprünglichen Kosten fallen. Die erste Überquerung muss daher von der dauerhaften Erholung unterschieden werden. Bei Zahlungsströmen zu diskreten Terminen erfordert die Geltendmachung von Rückzahlungen zwischen zwei Terminen auch eine Annahme über den Zeitpunkt der Zahlungen innerhalb des Intervalls.
:::
