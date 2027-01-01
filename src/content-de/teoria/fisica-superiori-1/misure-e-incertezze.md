---
titolo: "Messungen, Messgeräte und Messunsicherheit"
sommario: "Ablesen von Messwerten, Messreihen, Intervalle und Fortpflanzung von Messunsicherheiten nach klaren Regeln."
---

Ein Messergebnis gibt man mit einem Zahlenwert, einer Messunsicherheit und einer Einheit an. So steht $l=(12{,}0\pm0{,}2)\,\mathrm{cm}$ für eine Länge zwischen $11{,}8$ und $12{,}2$ Zentimetern. In diesem Kapitel lernst du, wie du ein Messgerät abliest, aus einer oder mehreren Ablesungen die Messunsicherheit bestimmst und die Unsicherheit einer Summe, eines Produkts oder eines Quotienten von Messwerten berechnest.

## Messgeräte und Auflösung

:::definizione{#strumenti titolo="Messbereich, Skalenteilung und Ablesung"}
Eine Größe ist eine Eigenschaft, die sich mit einer Zahl und einer Maßeinheit ausdrückt, wie eine Länge von $12\,\mathrm{cm}$ (der Zentimeter hat $\mathrm{cm}$), eine Masse oder eine Kraft. Der Wert, der auf dem Instrument gelesen wird, wird **lesen** genannt.

Viele Instrumente haben eine Skala: eine Reihe von kleinen Geraden, die Marken genannt werden, einige von ihnen nummeriert. Die Position auf der Skala wird durch einen Zeiger, z.B. eine Nadel, dargestellt. Ein Instrument mit einer Skala, wie ein Lineal, wird analog genannt; der Teil, auf dem die Skala gezeichnet wird, wird auch das Zifferblatt genannt. Ein Instrument, das Ziffern auf einem Display zeigt, wird digital genannt.

- Der **Bereich** ist der Wertesatz, den das Instrument misst. Auf einer Skala, die bei Null beginnt, wird sie als der größte Wert auf der Skala angegeben, der größte, der gemessen werden kann: ein Lineal mit einer Skala von $0$ bis $30\,\mathrm{cm}$ hat einen Bereich von $30\,\mathrm{cm}$.
- Die **Division**, auch Schritt der Skala genannt, ist der Wert des Raumes zwischen zwei aufeinanderfolgenden Markierungen.
- Die **Auflösung** ist die kleinste Veränderung der Quantität, die das Instrument unterscheidet. Auf einer analogen Skala entspricht sie normalerweise einer Teilung.

Der Leistungsprüfstand ist das Instrument, das die Kräfte misst, deren Einheit das neue Symbol ist (Symbol $\mathrm N$). Auf der Skala eines Kraftmessers sind die Marken $2\,\mathrm N$ und $6\,\mathrm N$ durch acht gleiche Leerzeichen getrennt. Jeder Raum ist daher wert
$$
\frac{6\,\mathrm N-2\,\mathrm N}{8}=\frac{4\,\mathrm N}{8}=0{,}5\,\mathrm N.
$$
Die Teilung und damit die Auflösung, ist $0{,}5\,\mathrm N$. Die Zahl verwendet die Leerzeichen zwischen den Marken, die eine weniger sind als die Marken: acht Leerzeichen sind durch neun Marken begrenzt.
:::

:::osservazione{#criterio-lettura titolo="Auflösung und zugewiesene Messunsicherheit"}
Der Zeiger fällt normalerweise zwischen zwei Markierungen und seine Position wird durch Auge geschätzt, so dass eine Messung ungefähr ist. Die **Unsicherheit** einer Messung gibt an, wie weit der Wert der Menge höchstens vom Messwert entfernt ist. Der Teil, der dem Instrument zugeschrieben wird, wird als **Instrumentale Unsicherheit** oder Leseunsicherheit bezeichnet.

Die Auflösung ist Eigentum des Instruments. Die instrumentelle Unsicherheit hängt auch von der für das Experiment gewählten Regel ab; die Menge dieser Regeln wird **Protokoll** genannt. Drei Regeln sind die häufigsten.

- **Mitte Division**, die häufigste Regel in der Schule für analoge Treppen. Auf der Skala der Abbildung, die Divisionen von $0{,}5\,\mathrm N$ hat, ist die Unsicherheit $\dfrac{0{,}5\,\mathrm N}{2}=0{,}25\,\mathrm N$.
- **Eine ganze Division.** Auf der gleichen Skala ist die Unsicherheit $0{,}5\,\mathrm N$.
- **Der vom Hersteller angegebene Wert** in der Gebrauchsanweisung des Gerätes. Sie umfasst auch Ursachen von Unsicherheiten, die nicht die Skala ablesen.

Für ein digitales Instrument ist die Auflösung eine Einheit der letzten Ziffer auf dem Display. Eine Chronometer-Sekunde, die die Cents der Sekunde zeigt (die Sekunde hat $\mathrm s$) ändert die Messwert in Schritten von $0{,}01\,\mathrm s$, dann ist es $0{,}01\,\mathrm s$. Der Abstand zwischen dem Lesen und dem Referenzwert ist ein anderes Informationsstück. Wenn der Hersteller eine Unsicherheit von $0{,}03\,\mathrm s$ erklärt, beträgt die Lesesicherheit $0{,}03\,\mathrm s$.

Berechnungen verwenden die für das Experiment angegebene Regel.
:::

::grafico{assi=0 xmin=1.6 xmax=6.4 ymin=-0.8 ymax=1.1 linee="2,0 6,0;2,-0.12 2,0.12;2.5,-0.08 2.5,0.08;3,-0.12 3,0.12;3.5,-0.08 3.5,0.08;4,-0.12 4,0.12;4.5,-0.08 4.5,0.08;5,-0.12 5,0.12;5.5,-0.08 5.5,0.08;6,-0.12 6,0.12" etichette="2,0.35,2 N;4,0.35,4 N;6,0.35,6 N;2.25,-0.31,0,5 N" titolo="Zwischen 2 N und 6 N liegen acht gleich große Intervalle"}

:::esempio{titolo="Ablesen ohne Verschieben des Nullpunkts"}
Die Länge eines Segments ist der Unterschied zwischen den Positionen seiner Endpunkte auf dem Lineal, so dass es von jeder beliebigen Marke gemessen wird. Wenn der Anfang des Extrems auf der Kerbe ist $1{,}2\,\mathrm{cm}$ und die letzte auf der Kerbe $5{,}8\,\mathrm{cm}$, die Länge ist
$$
5{,}8\,\mathrm{cm}-1{,}2\,\mathrm{cm}=4{,}6\,\mathrm{cm}.
$$
Man nimmt an, dass die Null des Lineals verschoben wird, d. h. dass jede gelesene Position die tatsächliche Position um eine Menge, zum Beispiel $0{,}1\,\mathrm{cm}$, übersteigt. Eine gleiche Verschiebung für alle Messwerte wird **offset** genannt, das englische Wort, das "Verstümmelung" bedeutet. Die wahren Positionen der beiden Extreme sind dann $1{,}1$ und $5{,}7\,\mathrm{cm}$ und ihr Unterschied ist immer noch $5{,}7-1{,}1=4{,}6\,\mathrm{cm}$. Der Offset ist in beiden Messwerten gleich, so dass er in der Differenz absagt. Dies gilt, wenn beide Endpunkte auf demselben Lineal gelesen werden, das zwischen den beiden Messwerten noch gehalten wird.
:::

:::esempio{#scelta-strumento titolo="Vor dem Ablesen das Messgerät auswählen"}
Eine zu erwartende Kraft zwischen $8$ und $12\,\mathrm N$ wird gemessen, wobei die Lesesicherheit um bis zu $0{,}25\,\mathrm N$ beträgt. Das Protokoll weist eine halbe Division zu. Zwei Kraftzähler stehen zur Verfügung.

| Dynamometer | Geltungsbereich | Abteilung | Unsicherheit (halbe Division) |
| --- | ---: | ---: | ---: |
| Erste | $10\,\mathrm N$ | $0{,}2\,\mathrm N$ | $0{,}1\,\mathrm N$ |
| Zweite | $20\,\mathrm N$ | $0{,}5\,\mathrm N$ | $0{,}25\,\mathrm N$ |

Die beiden Anforderungen, auf der Strecke und auf der Unsicherheit, sind unabhängig. Die Reichweite wird zuerst überprüft. Der erste Kraftmesser misst bis zu $10\,\mathrm N$, so dass Kräfte zwischen $10$ und $12\,\mathrm N$ nicht mehr in seinem Maßstab liegen, obwohl seine Unsicherheit die kleinere ist. Die zweite misst bis $20\,\mathrm N$ und deckt alle Werte zwischen $8$ und $12\,\mathrm N$ ab, wie die Abbildung zeigt.

Die Unsicherheit wird dann mit der geforderten Grenze verglichen. Der zweite Leistungspunkt hat Unsicherheit $0{,}25\,\mathrm N$, gleich der Grenze, so dass die Bewegung erfüllt ist. Das geeignete Instrument ist die **Sekunde**.

::grafico{assi=0 xmin=-1 xmax=23 ymin=-0.7 ymax=3.2 linee="8,2.5 12,2.5;0,1.5 10,1.5;0,.5 20,.5" punti="8,2.5,pieno;12,2.5,pieno;10,1.5,pieno;20,.5,pieno" etichette="10,2.95,Valori attesi da 8 a 12 N;5,1.95,Scala 1 fino a 10 N;10,.95,Scala 2 fino a 20 N" titolo="Nur die zweite Skala umfasst das gesamte Intervall von 8 bis 12 N"}
:::

## Wiederholte Messungen

:::definizione{#ripetute titolo="Mittelwert und halbe Spannweite"}
Wenn die gleiche Menge mehrmals mit demselben Instrument auf die gleiche Weise gemessen wird, unterscheiden sich die Werte in der Regel leicht. Es gelten drei Messwerte von einer Länge, $9{,}8$, $10{,}0$ und $10{,}2\,\mathrm{cm}$.

Das **arithmetische Mittel** ist die Summe der Werte, die durch ihre Zahl geteilt werden:
$$
\frac{9{,}8+10{,}0+10{,}2}{3}\,\mathrm{cm}=\frac{30{,}0}{3}\,\mathrm{cm}=10{,}0\,\mathrm{cm}.
$$
Der **Halbbereich** ist die Hälfte des Unterschieds zwischen dem größten und dem kleinsten:
$$
\frac{10{,}2-9{,}8}{2}\,\mathrm{cm}=\frac{0{,}4}{2}\,\mathrm{cm}=0{,}2\,\mathrm{cm}.
$$
Der Mittelwert wird als Ergebnis der Serie genommen. Die Halb-Range wird als Unsicherheit verwendet; nur die beiden extremen Werte geben ihre Berechnung ein.

In den Buchstaben sind die $n$ Messwerte $x_1,x_2,\ldots,x_n$ geschrieben: das Subskript, die Zahl unten geschrieben, gibt den Ort des Messwerts in der Reihe. Der Mittelwert ist geschrieben $\bar x$, lesen Sie "x bar". Die größten und kleinsten Werte sind $x_{\max}$ und $x_{\min}$ geschrieben und die halbe Reichweite $s$:
$$
\bar x=\frac{x_1+\cdots+x_n}{n},\qquad s=\frac{x_{\max}-x_{\min}}2.
$$
:::

:::esempio{titolo="Mittelwert und Mitte zwischen den Extremwerten"}
Die Werte einer Länge sind $8$, $8$ und $14\,\mathrm{cm}$. Das Mittel ist
$$
\frac{8+8+14}{3}\,\mathrm{cm}=\frac{30}{3}\,\mathrm{cm}=10\,\mathrm{cm}.
$$
Der **-Mittelpunkt** der Extreme ist der Wert auf halbem Weg zwischen kleinster und größter Ablesung:
$$
\frac{8+14}{2}\,\mathrm{cm}=11\,\mathrm{cm}.
$$
Im Mittel erscheint die Lesart $8$ zweimal und die Lesart $14$ einmal. Der Mittelwert liegt daher näher bei $8$ als der Mittelpunkt. Die Halb-Range ist $\dfrac{14-8}{2}\,\mathrm{cm}=3\,\mathrm{cm}$.

Ein **Interval** ist der Satz aller Werte zwischen zwei Zahlen, die Endpunkte genannt werden. Die Notation $[7;13]$ steht für die Werte von $7$ bis $13$, die Endpunkte enthalten. Der Wert in der Mitte des Intervalls ist sein Zentrum, und die Hälfte seiner Breite ist sein **radius**. Das Intervall mit Mitte der Mittelwert, $10\,\mathrm{cm}$ und Radius der Halbbereich, $3\,\mathrm{cm}$,
$$
[10-3;\,10+3]\,\mathrm{cm}=[7;13]\,\mathrm{cm}
$$
und den Messwert $14\,\mathrm{cm}$ liegt außerhalb davon. Dies geschieht, wenn die Werte über den Mittelwert asymmetrisch sind. Das Intervall, das alle Werte enthält, ist das zwischen den beiden Extremen, $[8;14]\,\mathrm{cm}$. Die Figur markiert den Mittelpunkt der Extreme.
:::

::grafico{assi=0 xmin=6.5 xmax=15 ymin=-0.8 ymax=2 linee="8,0 14,0" punti="8,0,pieno;10,0,pieno;11,0,pieno;14,0,pieno" etichette="8,0.34,8 due volte;10,-0.34,media 10;11,0.60,mezzeria 11;14,0.34,14" titolo="Stichprobenmittel und Mittelwert der beiden Extremwerte in Zentimetern"}

:::osservazione{#dispersione-strumentale titolo="Wenn die Ablesungen übereinstimmen"}
Wenn alle Werte einer Reihe gleich sind, ist der größte und der kleinste Punkt und der Halbbereich gleich Null. Die Messung hat noch immer eine Unsicherheit, weil das Instrument nur Änderungen mindestens so groß wie seine Auflösung unterscheidet. Viele Protokolle weisen daher die **größer** der instrumentalen Unsicherheit und der Halb-Bereich zu. Die beiden Werte werden in derselben Einheit verglichen.

Eine Serie hat halb zerstreut $0{,}05\,\mathrm{cm}$ und die Leseunsicherheit ist $1\,\mathrm{mm}$. Das Symbol $\mathrm{mm}$ steht für den Millimeter und $1\,\mathrm{cm}=10\,\mathrm{mm}$, also
$$
0{,}05\,\mathrm{cm}=0{,}05\cdot10\,\mathrm{mm}=0{,}5\,\mathrm{mm}.
$$
Da $0{,}5\,\mathrm{mm}<1\,\mathrm{mm}$, die zugewiesene Unsicherheit $1\,\mathrm{mm}$ beträgt. Der größte Wert zwischen zwei Werten ist mit $\max$ und der niedrigste mit $\min$: hier $\max(0{,}5\,\mathrm{mm};\,1\,\mathrm{mm})=1\,\mathrm{mm}$.
:::

:::osservazione{#intervallo-osservato titolo="Die Messreihe beschreiben und alle Werte einschließen"}
Eine Reihe von Messwerte ist in zwei Arten zusammengefasst, je nach Nachfrage.

- Die durchschnittliche Position der Messwerte wird durch den Mittelwert angegeben, der alle Messwerte verwendet.
- Das kleinste Intervall, das alle Messwerte umschließt, benötigt nur die beiden extremen Messwerte.

Betrachten wir die Werte $3$, $4$, $5$ und $10\,\mathrm{mm}$. Ein Intervall, das alle Werte enthält, enthält $3$ und $10$, also jeder Wert zwischen $3$ und $10\,\mathrm{mm}$. Die kleinste ist $[3;10]\,\mathrm{mm}$, deren Mitte und Radius
$$
\frac{3+10}{2}\,\mathrm{mm}=6{,}5\,\mathrm{mm},\qquad \frac{10-3}{2}\,\mathrm{mm}=3{,}5\,\mathrm{mm}.
$$
Die Mittel der Serie sind
$$
\frac{3+4+5+10}{4}\,\mathrm{mm}=\frac{22}{4}\,\mathrm{mm}=5{,}5\,\mathrm{mm}.
$$
Ein im Mittel zentriertes Intervall enthält alle Messwerte, sobald es das weiteste erreicht. Der Messwert $10$ ist $10-5{,}5=4{,}5\,\mathrm{mm}$ vom Durchschnitt und $3$ vom $5{,}5-3=2{,}5\,\mathrm{mm}$ entfernt. Der Radius $4{,}5\,\mathrm{mm}$ ist also über $3{,}5\,\mathrm{mm}$. Der Mittelpunkt der Extreme gibt daher das schmalste Intervall.

Die **median** einer Serie mit einer ungeraden Anzahl von Messwerte ist den Messwert an der zentralen Stelle, sobald den Messwerten von klein bis groß bestellt werden. Die Reihen A und B in der Tabelle enthalten fünf Massen in Gramm (das Gramm hat das Symbol $\mathrm g$), bereits in Ordnung und unterscheiden sich nur in der letzten Messwert.

| Lesen | A g | B g |
| --- | ---: | ---: |
| 1 | 4 | 4 |
| 2 | 4 | 4 |
| 3 | 5 | 5 |
| 4 | 11 | 11 |
| 5 | 16 | 36 |

Die Durchschnittswerte sind
$$
\frac{4+4+5+11+16}{5}\,\mathrm g=\frac{40}{5}\,\mathrm g=8\,\mathrm g,\qquad
\frac{4+4+5+11+36}{5}\,\mathrm g=\frac{60}{5}\,\mathrm g=12\,\mathrm g.
$$
Die letzte Messwert von B übersteigt $20\,\mathrm g$ die von A. Die Summe erhöht sich also um $20\,\mathrm g$ und der Mittelwert um $\dfrac{20}{5}\,\mathrm g=4\,\mathrm g$. In beiden Reihen ist die Messung an dritter Stelle, die zentrale, $5\,\mathrm g$, also der Median $5\,\mathrm g$ für beide. Eine extreme Lesart, die sich von den anderen sehr unterscheidet, verschiebt den Mittelwert und lässt den Median unverändert. Die Abbildung zeigt die beiden Serien.

Die Zahlen allein stellen nicht fest, ob die $36\,\mathrm g$ Lesefähigkeit ist. Die Entscheidung erfordert die Bedingungen, unter denen sie erlangt wurde.

::grafico{linee="1,4 2,4 3,5 4,11 5,16;1,4 2,4 3,5 4,11 5,36" xmin=0 xmax=6 ymin=0 ymax=40 punti="3,5,pieno;5,16,pieno;5,36,pieno" nomi="ordine,m (g)" etichette="3.9,6,5 g;5,19,16 g;4.3,36,36 g" titolo="Ändert man den letzten Wert der geordneten Reihe, bleibt der dritte Wert bei 5 g"}
:::

## Messergebnis und zugehöriges Intervall angeben

:::definizione{#intervalli titolo="Zentralwert und absolute Messunsicherheit"}
Das Ergebnis einer Messung wird mit zwei Zahlen und einer Einheit, zum Beispiel $l=(12{,}0\pm0{,}2)\,\mathrm{cm}$ geschrieben. Das Symbol $\pm$ wird mit "plus oder minus" bezeichnet.

- $12{,}0\,\mathrm{cm}$ ist der **Mittelwert**: Lesen oder Durchschnittswert mehrerer Messwerte.
- $0{,}2\,\mathrm{cm}$ ist die **absolute Unsicherheit**, auch absoluter Fehler genannt, d. h. die in derselben Maßeinheit ausgedrückte Unsicherheit.

Die Notation steht für das Intervall, das durch Subtraktion und Hinzufügung der Unsicherheit erzielt wird:
$$
12{,}0-0{,}2=11{,}8\,\mathrm{cm},\qquad 12{,}0+0{,}2=12{,}2\,\mathrm{cm}.
$$
Das Intervall ist symmetrisch um den zentralen Wert. Seine Breite ist $12{,}2-11{,}8=0{,}4\,\mathrm{cm}$, das Doppelte der Unsicherheit. Die absolute Unsicherheit ist daher der Radius des Intervalls, und das Symbol $\pm$ kombiniert den zentralen Wert mit beiden Endpunkten.

In Buchstaben wird das Ergebnis $x=(x_m\pm\Delta x)$ geschrieben. Das Symbol $x_m$ steht für den zentralen Wert. Der griechische Buchstabe $\Delta$ (Hauptdelta), geschrieben vor $x$, bildet ein einziges Symbol, $\Delta x$, lesen "delta x": die absolute Unsicherheit von $x$. Es erfüllt $\Delta x\geq 0$, wo $\geq$ "größer oder gleich" gelesen wird. Der zentrale Wert und die Unsicherheit haben die gleiche Einheit.

Um dem Bereich eine statistische Bedeutung zu geben, z. B. die Wahrscheinlichkeit, dass der Wert der Größe auf ihn fällt, muss man wissen, wie die Unsicherheit zugeschrieben wurde.
:::

:::osservazione{#compatibilita titolo="Vereinbarkeit bei überlappenden Intervallen"}
Zwei Messungen derselben Menge werden durch einen Vergleich der Intervalle auf Übereinstimmung überprüft. Unter der **overlap-Regel** sind zwei Messungen **kompatibel**, wenn ihre Intervalle mindestens einen Wert gemeinsam haben.

Die Messung A beträgt $(12{,}0\pm0{,}2)\,\mathrm{cm}$ und hat $[11{,}8;12{,}2]\,\mathrm{cm}$. Die Messung B beträgt $(12{,}3\pm0{,}2)\,\mathrm{cm}$ und hat $[12{,}1;12{,}5]\,\mathrm{cm}$. Werte zwischen $12{,}1$ und $12{,}2\,\mathrm{cm}$ gehören zu beiden Intervallen, wie die Abbildung zeigt. Die Messungen A und B sind daher kompatibel.

Die Intervalle beinhalten ihre Endpunkte: sie sind geschlossene Intervalle. Zwei Intervalle, die sich in einem Extrem berühren, wie $[11{,}8;12{,}2]$ und $[12{,}2;12{,}6]$, haben gemeinsam den Wert $12{,}2$. Diese Messungen sind auch unter der Regel kompatibel.

Zwei kompatible Messungen mit ihren Unsicherheiten erlauben ein und denselben Wert der Menge. Die Bewertung der Qualität der Methode erfordert auch Informationen über das Lesen und die Kalibrierung des Instruments, seine Prüfung gegen Objekte von bekanntem Wert.
:::

::grafico{assi=0 xmin=11.7 xmax=12.6 ymin=-0.3 ymax=1.5 linee="11.8,0.83 12.2,0.83;12.1,0.38 12.5,0.38" punti="11.8,0.83;12.2,0.83;12.1,0.38;12.5,0.38" segmenti="12.1,0.25,12.1,0.95;12.2,0.25,12.2,0.95" etichette="11.94,1.05,misura A;12.36,0.15,misura B" titolo="Die Intervalle in Zentimetern überschneiden sich im Abschnitt von 12,1 bis 12,2"}

:::esempio{#intervallo-tolleranza titolo="Eine Akzeptanzgrenze überprüfen"}
Ein Stück wird akzeptiert, wenn seine Länge zwischen $49$ und $53\,\mathrm{mm}$, einschließlich Extremen liegt. Das Intervall der akzeptierten Werte wird als **Spezifikation** oder Toleranzintervall bezeichnet. Die Messung des Teils ist $(50\pm2)\,\mathrm{mm}$ und sein Intervall ist $[48;52]\,\mathrm{mm}$.

Eine Regel lautet **prudentiell**, wenn sie den Fall als am schlechtesten betrachtet. Hier behandelt die konservative Regel jeden Wert im Messintervall so gut wie möglich.

- Der obere Endpunkt der Messung, $52\,\mathrm{mm}$, ist weniger als $53\,\mathrm{mm}$, also ist er erlaubt.
- Der untere Endpunkt der Messung, $48\,\mathrm{mm}$, liegt weniger als $49\,\mathrm{mm}$, also unter dem Schwellenwert.

Die beiden Intervalle teilen die Werte von $49$ bis $52\,\mathrm{mm}$, so dass die Messung mit der Spezifikation kompatibel ist. Damit der Teil ihn bei jedem Wert im Messintervall erfüllen kann, müssen beide Endpunkte zugelassen werden. Hier liegen die Werte zwischen $48$ und $49\,\mathrm{mm}$ außen, wie die Abbildung zeigt.

Bei demselben zentralen Wert von $50\,\mathrm{mm}$ beträgt die Marge nach unten $50-49=1\,\mathrm{mm}$ und die Marge nach oben $53-50=3\,\mathrm{mm}$. Die gleiche Unsicherheit wird subtrahiert und hinzugefügt, so dass es höchstens die kleinere Marge ist:
$$
\Delta_{\max}=\min(1\,\mathrm{mm};\,3\,\mathrm{mm})=1\,\mathrm{mm}.
$$

::grafico{assi=0 xmin=46.8 xmax=54.2 ymin=-0.1 ymax=2.65 linee="49,1.8 53,1.8;48,.7 52,.7" punti="49,1.8,pieno;53,1.8,pieno;48,.7,pieno;52,.7,pieno" segmenti="49,.55,49,1.93;52,.55,52,1.93" etichette="51,2.15,Specifica da 49 a 53 mm;50,.28,Misura da 48 a 52 mm" titolo="Das Messintervall überlappt den Sollbereich teilweise und reicht darüber hinaus bis 48 mm"}
:::

## Relative und prozentuale Messunsicherheit

:::definizione{#relativa titolo="Die Messunsicherheit mit dem Messwert vergleichen"}
Eine Unsicherheit von $1\,\mathrm g$ ist klein für eine Masse von $1000\,\mathrm g$ und groß für eine Masse von $5\,\mathrm g$. Die **relative Unsicherheit** ist das Verhältnis (der Quotient) der absoluten Unsicherheit zum zentralen Wert. Es ist mit dem griechischen Buchstaben $\varepsilon$ (Epsilon) geschrieben und für einen positiven zentralen Wert definiert:
$$
\varepsilon=\frac{\Delta x}{x_m}.
$$
Für die Masse $m=(50\pm1)\,\mathrm g$ ergibt sich
$$
\varepsilon=\frac{1\,\mathrm g}{50\,\mathrm g}=0{,}02.
$$
Numerator und Nenner sind in derselben Einheit, so dass die Einheit absagt und das Ergebnis eine Zahl ohne Einheit ist. Eine solche Zahl wird **dimensionslos** genannt. Wenn die Einheiten sich unterscheiden, werden sie vor der Teilung in dieselbe Einheit gebracht.

Die **Prozent-Unsicherheit** ist die relative Unsicherheit multipliziert mit hundert, $100\,\varepsilon$, geschrieben mit dem Symbol $\%$, lesen "pro Cent". Für die Masse des Beispiels ist es $0{,}02\cdot100=2\%$.

Umgekehrt ist die absolute Unsicherheit der Prozentsatz, der durch hundert geteilt und mit dem zentralen Wert multipliziert wird. Für eine Masse von $50\,\mathrm g$ mit einer Unsicherheit von $2\%$ ergibt sich
$$
\Delta m=\frac{2}{100}\cdot50\,\mathrm g=1\,\mathrm g.
$$
:::

:::esempio{titolo="Relative Auflösungen vergleichen"}
Zwei Instrumente messen die Längen $(10\pm1)\,\mathrm{mm}$ und $(100\pm1)\,\mathrm{mm}$. Die absolute Unsicherheit ist gleich und die Intervalle $[9;11]$ und $[99;101]\,\mathrm{mm}$ haben beide eine Breite von $2\,\mathrm{mm}$. Die relativen Unsicherheiten sind
$$
\frac{1\,\mathrm{mm}}{10\,\mathrm{mm}}=0{,}1=10\%,\qquad
\frac{1\,\mathrm{mm}}{100\,\mathrm{mm}}=0{,}01=1\%.
$$
Zwischen zwei Messungen wird mehr gesagt **präzise** die mit der geringsten relativen Unsicherheit, hier die zweite.

Wenn der zentrale Wert Null ist, hat die Division $\dfrac{\Delta x}{0}$ keine Bedeutung und die relative Unsicherheit ist nicht definiert. Die Messung wird jedoch mit absoluter Unsicherheit, z. B. $(0{,}0\pm0{,}1)\,\mathrm{mm}$, geschrieben.
:::

## Fortpflanzung von Messunsicherheiten

::::teorema{#propagazione titolo="Vorsichtige Abschätzungen und lineare Näherungen"}
Eine Größe, die aus anderen gemessenen Größen berechnet wird, hat ebenfalls eine Unsicherheit. Die Berechnung der Daten aus den Unsicherheiten, auch Input genannt, wird **Vergleich der Unsicherheit** genannt.

Die folgenden Regeln sind konservativ. Jeder Eingang hat ein symmetrisches Intervall, $a=(a_m\pm\Delta a)$ und $b=(b_m\pm\Delta b)$ und ist frei, jeden Wert in seinem eigenen Intervall zu nehmen, unabhängig vom Wert des anderen. Der größte Abstand des Ergebnisses von seinem zentralen Wert wird gesucht.

- **Somma und Differenz.** Absolute Unsicherheit von $a+b$ und $a-b$ ist die Summe der absoluten Unsicherheiten, $\Delta a+\Delta b$. Für $a=(12{,}0\pm0{,}2)\,\mathrm{cm}$ und $b=(5{,}0\pm0{,}1)\,\mathrm{cm}$ Die Summe ist $(17{,}0\pm0{,}3)\,\mathrm{cm}$ und der Unterschied ist $(7{,}0\pm0{,}3)\,\mathrm{cm}$.
- **Produkt und Quotient** positiver Mengen mit geringen relativen Unsicherheiten. Die relative Unsicherheit von dem Ergebnis ist ungefähr die Summe von den relativen Unsicherheiten, $\varepsilon\simeq\varepsilon_a+\varepsilon_b$. Das Symbol $\simeq$ wird "etwa gleich" gelesen. Wenn die Basis eines Rechtecks eine Unsicherheit von $2\%$ und die Höhe von $3\%$ hat, hat das Gebiet eine Unsicherheit von etwa $5\%$.
- **Potenz.** Für $z=x^n$ mit $x>0$ beträgt $\varepsilon_z\simeq\lvert n\rvert\,\varepsilon_x$. Die Notation $\lvert n\rvert$ steht für den Betrag von $n$: $n$ ohne sein Zeichen. Für die Fläche eines Quadrats, das die Seite zur zweiten Macht angehoben ist, $n=2$.

Die Regeln für Produkt, Quotient und Leistung sind ungefähre **in der ersten Reihenfolge**, auch linear genannt, weil sie die Produkte zwischen zwei relativen Unsicherheiten vernachlässigen: mit $0{,}02$ und $0{,}03$ ist der Begriff $0{,}02\cdot0{,}03=0{,}0006$ übersehen.

:::dimostrazione
*Zusammen.* Die Summe ist am größten, wenn beide Eingänge am oberen Endpunkt ihres eigenen Intervalls liegen:
$$
(a_m+\Delta a)+(b_m+\Delta b)=(a_m+b_m)+(\Delta a+\Delta b).
$$
Es ist am kleinsten, wenn beide am unteren Endpunkt liegen und $(a_m+b_m)-(\Delta a+\Delta b)$ betragen. In beiden Fällen beträgt der Abstand vom Zentralwert $a_m+b_m$ $\Delta a+\Delta b$.

*Unterschied.* Der Unterschied ist am größten, wenn $a$ am oberen und $b$ am unteren Endpunkt liegt:
$$
(a_m+\Delta a)-(b_m-\Delta b)=(a_m-b_m)+(\Delta a+\Delta b).
$$
Auch hier ist der Abstand vom Zentralwert $\Delta a+\Delta b$.

*Produkt.* Aus der Definition $\varepsilon_a=\dfrac{\Delta a}{a_m}$ folgt, dass $\Delta a=\varepsilon_a\,a_m$, also der obere Endpunkt von $a$ $a_m+\varepsilon_a a_m=a_m(1+\varepsilon_a)$ ist. In gleicher Weise ist der obere Endpunkt von $b$ $b_m(1+\varepsilon_b)$. Das Produkt der beiden oberen Endpunkte ist
$$
a_m(1+\varepsilon_a)\cdot b_m(1+\varepsilon_b)=a_mb_m\,(1+\varepsilon_a+\varepsilon_b+\varepsilon_a\varepsilon_b).
$$
Die relative Zunahme gegenüber dem zentralen Wert $a_mb_m$ ist $\varepsilon_a+\varepsilon_b+\varepsilon_a\varepsilon_b$. Die Annäherung an erster Ordnung behält die beiden linearen Terme $\varepsilon_a+\varepsilon_b$ und vernachlässigt das Produkt $\varepsilon_a\varepsilon_b$.

*Zitat.* Der Quotient ist mit dem größten Zähler und dem kleinsten Nenner der größte:
$$
\frac{a_m(1+\varepsilon_a)}{b_m(1-\varepsilon_b)}.
$$
Wenn $\varepsilon_b$ klein ist, beträgt der Gegenwert von $1-\varepsilon_b$ ungefähr $1+\varepsilon_b$. Tatsächlich $(1-\varepsilon_b)(1+\varepsilon_b)=1-\varepsilon_b^2$, die sich von $1$ nur durch den Begriff $\varepsilon_b^2$, vernachlässigbar zu erster Ordnung. Der größte Quotient liegt daher bei etwa $\dfrac{a_m}{b_m}(1+\varepsilon_a)(1+\varepsilon_b)$, und der relative Anstieg liegt bei etwa $\varepsilon_a+\varepsilon_b$, was das Produkt betrifft.

* Leistung.* Das Quadrat $x^2$ ist das Produkt $x\cdot x$, so dass durch die Produktregel seine relative Unsicherheit ist etwa $\varepsilon_x+\varepsilon_x=2\varepsilon_x$. Mit $n$ gleichen Faktoren ergibt sich $n\,\varepsilon_x$. Für einen negativen Exponenten gilt, wie in $x^{-1}=\dfrac1x$, die Quotient-Regel, und aus diesem Grund $\lvert n\rvert$ erscheint in der Formel.
:::
::::

:::esempio{#limiti-esatti titolo="Von den Intervallen zu den exakten Grenzen"}
Die Seite eines Quadrats ist $l=(10\pm1)\,\mathrm{cm}$. Der Wert $10\,\mathrm{cm}$ ist der **nominal**-Wert: der angegebene zentrale Wert. Die Seite liegt zwischen $9$ und $11\,\mathrm{cm}$. Der Bereich ist das Quadrat der Seite und erhöht sich mit ihr, so dass seine Endpunkte von den Endpunkten der Seite kommen:
$$
9^2=81\,\mathrm{cm}^2,\qquad 11^2=121\,\mathrm{cm}^2.
$$
Das Symbol $\mathrm{cm}^2$ steht für den Quadratzentimeter, eine Fläche. Der Nennwert der Fläche ist $10^2=100\,\mathrm{cm}^2$.

Die lineare Schätzung benutzt die Energieregel. Die relative Unsicherheit der Seite ist $\dfrac{1}{10}=10\%$, so dass der Bereich ist etwa $2\cdot10\%=20\%$. Die absolute Unsicherheit der Fläche ist dann $\dfrac{20}{100}\cdot100\,\mathrm{cm}^2=20\,\mathrm{cm}^2$ und das ungefähre Intervall läuft von $80$ bis $120\,\mathrm{cm}^2$.

Die genauen Endpunkte überschreiten die der linearen Schätzung bis $1\,\mathrm{cm}^2$. Der Unterschied ist der vernachlässigte quadratische Begriff:
$$
(10+1)^2=10^2+2\cdot10\cdot1+1^2=100+20+1.
$$
Der Begriff $20$ ist linear und der Begriff $1$ quadratisch. Wenn eine obere Grenze durch die Intervalle der Daten garantiert wird, wird genau die eine, $121\,\mathrm{cm}^2$, verwendet.
:::

:::attenzione{titolo="Abhängigkeiten zwischen den Eingangsgrößen"}
Die Summe der absoluten Unsicherheiten gilt für Inputs, die jeweils frei voneinander abweichen können. Wenn die gleiche Lesart zweimal in einer Formel erscheint, sind die beiden Abweichungen die gleiche Abweichung. Für $a=(5{,}0\pm0{,}1)\,\mathrm{cm}$ ist die Differenz $a-a$ $0$ wert, unabhängig von dem Wert $a$, also ist seine Unsicherheit Null. Die Regel der Summe würde stattdessen $0{,}1+0{,}1=0{,}2\,\mathrm{cm}$ geben, weil sie als mögliche zwei entgegengesetzte Abweichungen behandelt. Die Regel wird daher aus dem, was über die Eingaben bekannt ist, gewählt.

Für einen Quotient muss auch das Intervall des Nenners von Null fernbleiben. Mit einem Nenner von $(1\pm1)\,\mathrm{cm}$ verläuft das Intervall von $0$ bis $2\,\mathrm{cm}$ und enthält Null, für die Division keine Bedeutung hat.
:::

:::esempio{#rapporto-asimmetrico titolo="Ein Quotient mit unterschiedlichen Abweichungen nach beiden Seiten"}
Die **Dichte** eines Körpers ist das Verhältnis seiner Masse zu seinem Volumen. Wir bezeichnen sie mit dem griechischen Buchstaben $\rho$ (Rho). Es gilt $\rho=\dfrac mV$. Gemessen wurden eine Masse von $m=(50\pm2)\,\mathrm g$ und ein Volumen von $V=(10\pm1)\,\mathrm{cm}^3$. Dabei steht $\mathrm{cm}^3$ für den Kubikzentimeter, eine Volumeneinheit. Alle Kombinationen von Werten aus den beiden Intervallen sind zulässig. Der Nennwert der Dichte beträgt
$$
\rho=\frac{50\,\mathrm g}{10\,\mathrm{cm}^3}=5\,\mathrm{g/cm^3},
$$
"fünf Gramm pro Kubikzentimeter" lesen.

Bei festem Volumen wächst die Dichte mit der Masse. Bei fester Masse nimmt die Dichte mit zunehmendem Volumen ab, weil das Volumen im Nenner steht. Die kleinste Dichte ergibt sich daher aus der kleinsten Masse von $48\,\mathrm g$ und dem größten Volumen von $11\,\mathrm{cm}^3$. Die größte Dichte erhält man umgekehrt mit $52\,\mathrm g$ und $9\,\mathrm{cm}^3$.
$$
\rho_{\min}=\dfrac{48}{11}\,\mathrm{g/cm^3}\simeq4{,}36\,\mathrm{g/cm^3},
\qquad
\rho_{\max}=\dfrac{52}{9}\,\mathrm{g/cm^3}\simeq5{,}78\,\mathrm{g/cm^3}.
$$
Die Abweichung ist der Unterschied vom Nennwert. Nach unten ist es $5-4{,}36=0{,}64\,\mathrm{g/cm^3}$ und nach oben $5{,}78-5=0{,}78\,\mathrm{g/cm^3}$.

Die lineare Schätzung fügt die relativen Unsicherheiten hinzu:
$$
\varepsilon_m=\frac{2}{50}=4\%,\qquad \varepsilon_V=\frac{1}{10}=10\%,\qquad \varepsilon_\rho\simeq4\%+10\%=14\%.
$$
Die Abweichung beträgt $\dfrac{14}{100}\cdot5\,\mathrm{g/cm^3}=0{,}70\,\mathrm{g/cm^3}$, die von beiden Seiten gleich ist, und der Bereich liegt ungefähr $4{,}30$ bis $5{,}70\,\mathrm{g/cm^3}$. Diese Schätzung ist schnell zu berechnen, und der obere Endpunkt ist kleiner als der genaue. Wenn das Ergebnis alle zulässigen Werte aus den Datenintervallen umfassen soll, ist die genaue obere Grenze $5{,}78\,\mathrm{g/cm^3}$ beizubehalten.
:::

:::esempio{#ingressi-vincolati titolo="Abhängigkeiten zwischen den Messwerten verändern die Extremwerte"}
Ein Rechteck hat die Seiten $a$ und $b$ gebunden durch den Bericht $a+b=10\,\mathrm{cm}$. Eine Beziehung, die zwei Größen verbindet, heißt **Rang**. Aus der Beschränkung folgt, dass $b=10-a$. Wenn $a$ zwischen $4$ und $6\,\mathrm{cm}$ liegt, so ist $b$, aber wenn die eine Seite wächst, schrumpft die andere: für $a=4$ ergibt sich $b=6$, und für $a=6$ ist es $b=4$.

Die Fläche ist das Produkt der Seiten. Mit Hilfe der Zahlenwerte in Zentimetern wird es geschrieben
$$
A=a(10-a)=25-(a-5)^2.
$$
Die zweite Gleichheit wird durch die Erweiterung des Quadrats überprüft: $25-(a-5)^2=25-(a^2-10a+25)=10a-a^2$, das genau $a(10-a)$ ist. Das Quadrat $(a-5)^2$ ist positiv oder Null, und es ist nur für $a=5$ Null. Die maximale Fläche ist somit $25\,\mathrm{cm}^2$, erreicht für $a=b=5\,\mathrm{cm}$. Am Endpunkt $a=4$ und $a=6$ ist die Fläche $25-1=24\,\mathrm{cm}^2$, wie die Abbildung zeigt.

Zwei Seiten von $6\,\mathrm{cm}$ hätten eine Summe von $12\,\mathrm{cm}$, gegen die Beschränkung. Wenn stattdessen die beiden Messungen unabhängig wären und das gleiche Intervall hätten, wäre das Paar $(6;6)$ erlaubt und würde die maximale Fläche $6\cdot6=36\,\mathrm{cm}^2$ geben. Bevor man die Endpunkte eines Ergebnisses sucht, stellt man daher fest, welche Kombinationen der Daten physisch möglich sind.

::grafico{f="25-(x-5)^2" xmin=4 xmax=6 ymin=23 ymax=26 punti="4,24,pieno;5,25,pieno;6,24,pieno" nomi="a (cm),A (cm²)" titolo="Bei fester Summe der Seitenlängen erreicht die Kurve in der Intervallmitte 25 cm²"}
:::

## Runden ohne vorgetäuschte Genauigkeit

:::osservazione{#cifre titolo="Aussagekräftige Stellen im Ergebnis"}
**Umrunden** bedeutet, dass eine Zahl durch die nächste Zahl ersetzt wird, die weniger Zahlen hat. In einem Ergebnis werden der zentrale Wert und die Unsicherheit auf die gleiche Dezimalstelle geschrieben, da die Ziffern des zentralen Wertes kleiner als die Unsicherheit keine Informationen enthalten.

Wenn die endgültige Unsicherheit $0{,}2\,\mathrm{cm}$ ist, die bis zum Zehnten reicht, und die Berechnung gibt den mittleren Wert $12{,}347\,\mathrm{cm}$, wird der mittlere Wert auf das nächste Zehnte gerundet. Die Zahl $12{,}347$ liegt zwischen $12{,}3$ und $12{,}4$ und ist $12{,}3$ näher. Das Ergebnis wird $(12{,}3\pm0{,}2)\,\mathrm{cm}$ geschrieben.

Zusätzliche Ziffern werden durch die Zwischenschritte gehalten, da sich zwischenzeitliche Rundungsfehler addieren oder in späteren Berechnungen verstärkt werden.

Wenn die Unsicherheit eine Bindung ist, die konservativ bleiben muss, dann erfordert das Protokoll manchmal eine Aufrundung. Eine Unsicherheit von $0{,}23\,\mathrm{cm}$ wird so $0{,}3\,\mathrm{cm}$.
:::

:::esempio{titolo="Auf Zehntel runden"}
Rundung auf ein Zehntel bedeutet, dass eine einzige Ziffer nach dem Dezimalpunkt gehalten wird. Die erste Ziffer, die weggeworfen wird, die an der hundertsten Stelle, wird untersucht.

- In $12{,}44$ sind es vier Cents. Die Zahl ist näher an $12{,}4$ als bei $12{,}5$, dann erhalten Sie $12{,}4$.
- In $12{,}45$ sind es fünf Cent. Die Nummer ist $0{,}05$ von $12{,}4$ und $12{,}5$, das heißt, es ist die Hälfte zwischen den beiden. Dieser Fall wird als Krawatte bezeichnet. Mit der Vereinbarung, die bei einer nach oben abgerundeten Parität $12{,}5$ erreicht wird.

Einige Protokolle behandeln Verbindungen auf eine andere Weise, so dass die Regel verwendet wird zusammen mit dem Ergebnis angegeben.
:::

:::esempio{#arrotondamento-intervallo titolo="Unter Beibehaltung der Abdeckung runden"}
Eine Schätzung gibt für eine Länge das Intervall von $3{,}17$ bis $3{,}57\,\mathrm{cm}$. Die genaue Mitte und der Radius sind
$$
\frac{3{,}17+3{,}57}{2}\,\mathrm{cm}=3{,}37\,\mathrm{cm},\qquad
\frac{3{,}57-3{,}17}{2}\,\mathrm{cm}=0{,}20\,\mathrm{cm}.
$$
Das Protokoll fordert eine symmetrische Form, Mitte $\pm$ Radius, mit Zahlen auf den nächsten zehnten, die das gesamte Intervall der Schätzung enthält. Diese Eigenschaft wird als Deckung bezeichnet.

Das Zentrum auf das Zehnte gerundet ist $3{,}4\,\mathrm{cm}$. Vom neuen Zentrum werden die Entfernungen zu den beiden Endpunkten der Schätzung berechnet:
$$
3{,}40-3{,}17=0{,}23\,\mathrm{cm},\qquad 3{,}57-3{,}40=0{,}17\,\mathrm{cm}.
$$
Um die Abdeckung zu erhalten, ist der Radius mindestens der größte der beiden Distanzen, $0{,}23\,\mathrm{cm}$. Mit dem Radius $0{,}2\,\mathrm{cm}$ würde der Bereich $[3{,}2;3{,}6]\,\mathrm{cm}$ sein und die Werte zwischen $3{,}17$ und $3{,}2\,\mathrm{cm}$ würden aus bleiben. Der kleinste Zehntelstrahl, der mindestens $0{,}23\,\mathrm{cm}$ ist, ist $0{,}3\,\mathrm{cm}$, das gibt das Bereich $[3{,}1;3{,}7]\,\mathrm{cm}$. Das Ergebnis wird $(3{,}4\pm0{,}3)\,\mathrm{cm}$ geschrieben.

::grafico{assi=0 xmin=3.02 xmax=3.76 ymin=0 ymax=3.1 linee="3.17,2.3 3.57,2.3;3.2,1.4 3.6,1.4;3.1,.5 3.7,.5" punti="3.17,2.3,pieno;3.57,2.3,pieno;3.2,1.4,pieno;3.6,1.4,pieno;3.1,.5,pieno;3.7,.5,pieno" segmenti="3.17,.35,3.17,2.45" etichette="3.37,2.7,Stima iniziale;3.42,1.79,Raggio 0,2 cm;3.42,.91,Raggio 0,3 cm" titolo="Bei einem Radius von 0,2 cm bleibt die untere Grenze von 3,17 cm unberücksichtigt"}
:::

## Zufällige und systematische Messabweichungen

:::definizione{#errori titolo="Streuung und Kalibrierung"}
n **Zufallsfehler** Sie ändern sich von einem Stück zum anderen, manchmal sogar mehr und manchmal weniger. Sie erscheinen als Unterschiede zwischen wiederholten Messwerte des gleichen Objekts: die Ausbreitung.

Ein systematischer **Screen** oder ein systematischer Fehler bewegt alle Messwerte auf eine Seite und wiederholt sich gleich jedes Messwerts des gleichen Objekts. Die **Abweichung** eines Lesewerts ist der Unterschied zwischen dem Lesewert und dem Referenzwert. Eine Waage, die im betreffenden Massenbereich immer noch $3\,\mathrm g$ plus zeigt, hat einen systematischen positiven Abstand von $3\,\mathrm g$: bei einer Masse von $6\,\mathrm g$ bedeutet $9\,\mathrm g$, wie die Punkte A und B der Abbildung zeigen.

Eine **Stichprobe** ist ein Objekt, dessen Wert bereits bekannt ist, z. B. eine Masse von $100\,\mathrm g$, die vom Hersteller garantiert wird. Wiederholen der Messung am gleichen Objekt beschreibt die Ausbreitung. Um einen systematischen Offset zu identifizieren, ist stattdessen ein Vergleich mit einer Referenzprobe erforderlich, da alle Messwerte zusammen verschoben werden. Der Vergleich mit mehreren Proben unterschiedlichen Wertes zeigt, ob der Abstand ein Offset ist, d. h. er ist konstant entlang der Skala oder ändert sich mit dem Messwert. Die Überprüfung eines Instruments mit bekannten Referenzproben wird **Kalibrierung** genannt.

Bei analogen Instrumenten ist eine häufige Abweichung die **parallax**. Der Zeiger sitzt leicht vor der Ebene der Skala, so dass er von der Seite aus gegen die Markierungen verschoben aussieht. Die Abweichung wird durch das Ablesen mit dem Auge direkt vor dem Zeiger, entlang der Richtung senkrecht zur Ebene der Skala, die im rechten Winkel zu ihm reduziert.
:::

::grafico{f="x;x+3" xmin=0 xmax=12 ymin=0 ymax=15 nomi="massa di riferimento (g),lettura (g)" legenda="\text{idealer Anzeigewert};\text{Anzeigewert mit Offset}" punti="6,6,pieno,A;6,9,pieno,B" titolo="Ein Offset von 3 g ergibt eine Parallele zur idealen Kennlinie"}

:::esempio{titolo="Eng beieinanderliegende Messwerte fern vom Referenzwert"}
Bei einer Stichprobe von $100\,\mathrm g$ zeigt eine Waage $105{,}0$, $104{,}9$ und $105{,}1\,\mathrm g$. Die mittlere und die halbe Reichweite sind
$$
\frac{105{,}0+104{,}9+105{,}1}{3}\,\mathrm g=105{,}0\,\mathrm g,\qquad
\frac{105{,}1-104{,}9}{2}\,\mathrm g=0{,}1\,\mathrm g.
$$
Die Werte sind nah beieinander, die zufälligen Fehler sind klein. Der Durchschnitt liegt $105{,}0-100=5{,}0\,\mathrm g$ vom Probenwert, so dass die Waage einen systematischen Abstand von etwa $5\,\mathrm g$ hat.

Bei mehr Messwerten wird der Mittelwert stabiler und der Offset besser geschätzt. Der Offset bleibt auch dann erhalten, wenn der Effekt zufälliger Schwankungen reduziert wird, weil er in jedes Messwerts vorhanden ist. Die Korrektur von $5\,\mathrm g$ wird erst nach Überprüfung mit anderen Referenzproben auf andere Massen ausgedehnt, dass der Offset über ihren Bereich gleich ist.
:::

:::esempio{#taratura-due-punti titolo="Kalibrierung von Empfindlichkeit und Nullpunkt"}
Im Prüfbereich wird das Lesegerät $r$ einer Waage ist an die Masse gebunden $m$ der Stichprobe aus dem Bericht $r=am+b$, mit $r$ und $m$ In Gramm.

- Die Zahl $b$ ist Offset, also $m=0$. Das ist der Null-Abwurf.
- Die Zahl $a$ ist die **Sensitivität**: Sie besagt, wie viele Gramm die Lesemenge erhöht, wenn die Masse um ein Gramm zunimmt. Für eine Waage ohne Abweichungen, $a=1$ und $b=0$.

Die Waage liest $52\,\mathrm g$ für eine $50\,\mathrm g$ Probe und $154\,\mathrm g$ für eine $150\,\mathrm g$ Probe. Die beiden Bedingungen halten zusammen:
$$
\begin{cases}
52=a\cdot50+b\\
154=a\cdot150+b
\end{cases}
$$
Die Subtraktion der ersten Gleichheit von der zweiten beseitigt den Offset $b$ und hinterlässt $154-52=a\,(150-50)$, von denen
$$
a=\frac{154-52}{150-50}=\frac{102}{100}=1{,}02.
$$
Die Ersetzung von $a$ in der ersten Gleichheit ist $b=52-1{,}02\cdot50=52-51=1\,\mathrm g$.

Um eine Lesart zu korrigieren, erhalten $m$ aus $r=am+b$: $b$ wird subtrahiert, dann teilt man durch $a$. Der Messwert $r=103\,\mathrm g$ entspricht somit
$$
m=\dfrac{r-b}{a}=\dfrac{103-1}{1{,}02}\,\mathrm g=100\,\mathrm g.
$$
Die Abweichung $r-m=0{,}02\,m+1$ wächst mit der Masse, weil $a$ ist anders als ein: $2\,\mathrm g$ für $m=50\,\mathrm g$ und $4\,\mathrm g$ für $m=150\,\mathrm g$. In der Abbildung ist die Abweichung eine abfallende Linie, während ein konstanter Offset eine horizontale Linie ergibt. Die $2\,\mathrm g$, die bei $50\,\mathrm g$ beobachtet werden, würden daher nur diese Probe korrigieren: für die $150\,\mathrm g$ würde sie $154-2=152\,\mathrm g$ geben.

Eine dritte Probe im Einsatzgebiet prüft, ob die neu aufgebaute Beziehung angemessen ist.

::grafico{f=".02*x+1;2" xmin=0 xmax=160 ymin=0 ymax=5 punti="50,2,pieno;150,4,pieno" nomi="m (g),r−m (g)" legenda="\text{beobachtete Abweichung};\text{konstante Abweichung}" titolo="Die Abweichung steigt von 2 g auf 4 g. Ein konstanter Offset ergäbe eine Waagerechte"}
:::
