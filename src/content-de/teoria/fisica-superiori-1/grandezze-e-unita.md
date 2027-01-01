---
titolo: "Physikalische Größen und Einheiten"
sommario: "Messungen im SI, Umrechnungsfaktoren, wissenschaftliche Schreibweise und Dimensionsprüfung von Formeln."
---

Eine Größenangabe besteht aus einem Zahlenwert und einer Einheit, zum Beispiel $2{,}4\,\mathrm m$. In diesem Kapitel lernst du, wie man einen Messwert aufschreibt, wie man Einheiten umrechnet (zum Beispiel von $250\,\mathrm{cm}$ in $2{,}5\,\mathrm m$) und wie man mithilfe der Einheiten eine Formel überprüft.

## Physikalische Größen und internationales Einheitensystem

:::definizione{#si titolo="Zahlenwert und Einheit"}
Eine **Physikergröße** ist eine Eigenschaft eines Objekts oder Phänomens, das gemessen werden kann. Die Länge einer Tabelle und die Dauer einer Lektion sind physikalische Größen. **Messen** bedeutet, die Menge mit einer **Maßeinheit** zu vergleichen, d.h. mit einem für alle gleichen Referenzbetrag, und zu zählen, wie oft die Einheit in die Menge passt. Ein Tisch ist $2{,}4$ Meter lang, wenn der Meter in seiner Länge zweimal lang ist, plus vier Zehntel Meter.

Das Ergebnis wird $l=2{,}4\,\mathrm m$ geschrieben. In diesem Ausdruck:

- $l$ ist der Buchstabe, der zur Bezeichnung der Länge gewählt wird;
- $2{,}4$ ist der **numerische Wert**, d. h. wie oft die Einheit in der Größe enthalten ist;
- $\mathrm m$ ist das Symbol der Einheit, die hier der Meter ist.

Die Zahl $2{,}4$ allein geschrieben lässt die Länge unbestimmt, weil $2{,}4\,\mathrm{cm}$ und $2{,}4\,\mathrm{km}$ sehr unterschiedliche Längen sind. Die Änderung der Einheit ändert den numerischen Wert, während die Länge gleich bleibt.
:::

:::osservazione{#unita-base titolo="Basiseinheiten und abgeleitete Einheiten"}
Das **Internationale System**(kurz **SI**) ist das in der Wissenschaft und in fast jedem Land eingeführte Maß. Der SI fixiert sieben **Basiseinheiten**, eine für jede von sieben Mengen. Dieser Kurs verwendet oft drei von ihnen:

- der Meter (Symbol $\mathrm m$) für die Länge,
- das Kilogramm (Symbol $\mathrm{kg}$) für die Masse, d. h. für die Menge der Materie in einem Körper;
- die zweite (Symbol $\mathrm s$) für die Zeit.

Die anderen vier Basiseinheiten betreffen elektrischen Strom (Ampere), thermodynamische Temperatur, d.h. Temperatur gemessen in Kelvin, Menge der Substanz (Mole) und Lichtintensität (Candela).

Eine Einheit **abgeleitet** wird durch Multiplikation oder Aufteilung zwischen diesen Einheiten hergestellt. Die durchschnittliche Geschwindigkeit über eine Strecke ist beispielsweise die Länge der Strecke, die durch die Zeit, die man nimmt, um sie zu decken, geteilt wird. Mit $100\,\mathrm m$ abgedeckt in $20\,\mathrm s$ ist die Berechnung
$$
\frac{100\,\mathrm m}{20\,\mathrm s}=5\,\mathrm{m/s}.
$$
Die Einheit $\mathrm{m/s}$ wird als "Meter pro Sekunde" gelesen und ist eine abgeleitete Einheit, da sie der Meter ist, der durch den zweiten geteilt wird.
:::

:::esempio{titolo="Eine Waage ablesen"}
Eine Waage zeigt $0{,}350\,\mathrm{kg}$. Diese Lesart ist die **Masse** des Objekts, und das Kilogramm ist die Basiseinheit der Masse. Die letzte Ziffer, die von der Skala angezeigt wird, ist die Zahl der Tausendstel eines Kilogramms, das heißt der Gramme.

Das **Gewicht**des Objekts ist die Kraft, mit der ein Planet ihn in Richtung Zentrum des Planeten zieht, und es wird in**newtons** (Symbol $\mathrm N$) gemessen. Das **Gravitationsfeld** eines Planeten zeigt an, wie stark der Planet jedes Kilogramm Masse zieht. Wenn das Objekt auf einen Planeten mit einem anderen Gravitationsfeld gebracht wird, bleibt seine Masse $0{,}350\,\mathrm{kg}$ und seine Kraft ändert sich. Die beiden Größen können daher auch durch ihre Einheiten unterschieden werden.
:::

:::osservazione{#simboli titolo="Schreibweise von Einheitenzeichen"}
Eine Messung wird mit der Zahl, einem Raum und dem Symbol der Einheit, wie in $7\,\mathrm{km}$ geschrieben. Die Buchstaben eines Symbols bleiben zusammen. Das Symbol ist dasselbe für Singular- und Pluralwerte, so dass $1\,\mathrm{km}$ und $7\,\mathrm{km}$ mit ihm geschrieben werden.

Groß- und Kleinbuchstaben bedeuten verschiedene Dinge. In $\mathrm{mL}$, also Milliliter, steht der Großbuchstabe L für den Liter, der Kleinbuchstabe in $\mathrm m$ für den Meter.

Ein Raum oder ein Punkt der Multiplikation zwischen zwei Symbolen bedeutet ein Einheitsprodukt. $\mathrm{ms}$ bedeutet also eine Millisekunde, d.h. ein Tausendstel Sekunde, und $\mathrm{m\,s}$ bedeutet das Produkt eines Meters und einer Sekunde.
:::

## Vorsätze und Umrechnung von Längeneinheiten

:::definizione{#prefissi titolo="Vielfache und Teile von Einheiten"}
Eine **Leistung von zehn** ist ein Produkt von Faktoren, die alle $10$. Der **exponent**, oben rechts geschrieben, sagt, wie viele Faktoren es gibt. Zum Beispiel $10^3=10\cdot10\cdot10=1000$. Mit einem negativen Exponent teilt sich $1$ durch die Leistung mit dem positiven Exponent, also $10^{-2}=\dfrac{1}{10^2}=\dfrac{1}{100}=0{,}01$.

Ein **Präfix** ist ein Wortteil, das vor dem Namen einer Einheit gesetzt wird. Das Präfix stellt eine Leistung von zehn dar, die die Einheit vervielfacht. Das Ergebnis ist ein **multiple**, wenn die neue Einheit größer als die erste ist und ein **submultiple**, wenn sie kleiner ist.

| Präfix | Symbol | Es gilt | Beispiel mit dem Meter |
| --- | --- | --- | --- |
| Kilogramm | $\mathrm k$ | $10^3=1000$ | $1\,\mathrm{km}=1000\,\mathrm m$ |
| Entschluss | $\mathrm d$ | $10^{-1}=0{,}1$ | $1\,\mathrm{dm}=0{,}1\,\mathrm m$ |
| Zentimeter | $\mathrm c$ | $10^{-2}=0{,}01$ | $1\,\mathrm{cm}=0{,}01\,\mathrm m$ |
| Milli | $\mathrm m$ | $10^{-3}=0{,}001$ | $1\,\mathrm{mm}=0{,}001\,\mathrm m$ |
| Mikro | $\mathrm{\mu}$ | $10^{-6}=0{,}000001$ | $1\,\mathrm{\mu m}=0{,}000001\,\mathrm m$ |

Das Symbol $\mathrm{\mu}$ ist der griechische Buchstabe "mu". Ein Symbol wird vollständig gelesen. Der erste Buchstabe ist das Präfix und der Rest ist die Einheit. Zum Beispiel stellt der erste Buchstabe in $\mathrm{mm}$ Milli und der zweite Meter dar. In einem Millimeter ist ein Tausendstel Meter enthalten.

Das gleiche Präfix gilt für jede Einheit. Vor dem Gramm (Symbol $\mathrm g$) gibt das Präfix Kilo das Kilogramm, also $1\,\mathrm{kg}=1000\,\mathrm g$. Eine Masse von $700\,\mathrm g$ beträgt daher $\dfrac{700}{1000}\,\mathrm{kg}=0{,}7\,\mathrm{kg}$.
:::

::::teorema{#fattore-conversione titolo="Umrechnung mit einem Quotienten vom Wert eins"}
Ein Meter enthält hundert Zentimeter, d.h $1\,\mathrm m=100\,\mathrm{cm}$. Eine Länge von $2{,}5\,\mathrm m$ besteht aus $2{,}5$ Abschnitten von $100\,\mathrm{cm}$, also $2{,}5\cdot100\,\mathrm{cm}=250\,\mathrm{cm}$. In der entgegengesetzten Richtung wird der Wert durch $100$ geteilt.

$U$ und $W$ seien zwei Einheiten derselben Menge, und $c$ sei die Anzahl der Einheiten $W$, die in einer Einheit $U$ enthalten sind. Wenn $1\,U=c\,W$, der numerische Wert einer Menge in $W$ ist sein Wert in $U$ multipliziert mit $c$. Um von $W$ auf $U$ zu gehen, wird der **reziprokale** Faktor $\dfrac{1}{c}$ verwendet, d.h. der Wert wird durch $c$ geteilt. Die Zahl $c$ ist der **Umwandlungsfaktor**. Im Beispiel $U$ ist der Meter, $W$ der Zentimeter und $c=100$.

Ein **Verhältnis** ist das Ergebnis einer Teilung. Der Bruch $\dfrac{100\,\mathrm{cm}}{1\,\mathrm m}$ hat die gleiche Länge im Zähler und im Nenner, also gleicht er einem und wird **Einheitsverhältnis** genannt. Die Multiplikation einer Messung durch ein Einheitsverhältnis lässt die Menge gleich und ändert die Einheit, in der sie geschrieben wird.
$$
2{,}5\,\mathrm m\cdot\frac{100\,\mathrm{cm}}{1\,\mathrm m}=250\,\mathrm{cm}.
$$
Der Meter löscht und der Zentimeter bleibt stehen.

:::dimostrazione
Die Ausdrücke $1\,U$ und $c\,W$ nennen die gleiche Menge, so dass ihr Verhältnis eins ist. Eine Messung $a\,U$ besteht aus $a$ Einheiten $U$. $c\,W$ für $1\,U$ in $a\,U$ zu ersetzen, ergibt $a\cdot c\,W$, der numerische Wert in $W$ ist $a\cdot c$. Für die umgekehrte Passage teilen sich auf $c$ beide **Stab** Gleichstellung $1\,U=c\,W$, das heißt die beiden Ausdrücke links und rechts des Zeichens von gleicher Bedeutung. Das ergibt $1\,W=\dfrac{1}{c}\,U$, das ist der Wert von $1\,W$, ausgedrückt in $U$.
:::
::::

:::esempio{titolo="Dieselbe Länge auf zwei Skalen messen"}
Ein Streifen von $250\,\mathrm{cm}$ misst $2{,}5\,\mathrm m$, weil $250\cdot\dfrac{1}{100}=2{,}5$. Die Richtung der Konvertierung wird durch Vergleich der beiden Einheiten überprüft. Der Meter ist größer als der Zentimeter, sodass die Zahl der Meter kleiner ist als die der Meter, um den gleichen Streifen zu bedecken.

Der Millimeter ist kleiner als der Meter. Ein Meter enthält $1000\,\mathrm{mm}$, dann gibt das Produkt $2{,}5\cdot1000$ Millimeter ab dem Schreiben in Metern. Der Streifen misst $2500\,\mathrm{mm}$ und die Zahl steigt. In der Grafik ist der Streifen in Punkt A dargestellt.
:::

::grafico{f="0.01*x" xmin=0 xmax=300 ymin=0 ymax=3.1 punti="250,2.5,pieno,A" nomi="l (cm),l (m)" titolo="Messwerte derselben Länge in Zentimetern und in Metern"}

:::osservazione{#catena-unita titolo="Eine Folge von Umrechnungen prüfen"}
Eine **Kettenkonvertierung** ist eine Konvertierung in mehrere Schritte mit einem Einheitsverhältnis für jeden Schritt. Die Wahl der Faktoren wird auf den Einheiten überprüft, bevor die Arithmetik durchgeführt wird. Zum Beispiel gibt ein Kalliper, das heißt ein Instrument zur Messung kleiner Dicken, $\ell=350\,\mathrm{\mu m}$. Das Symbol $\ell$ ist ein kursiver Buchstabe l und bezeichnet eine Länge. Das Ergebnis gehört in einen Tisch in Zentimetern. Zwei Einheitenverhältnisse werden in Folge angewendet, erhalten aus $1\,\mathrm{mm}=1000\,\mathrm{\mu m}$ und $1\,\mathrm{cm}=10\,\mathrm{mm}$.
$$
\begin{aligned}
\ell
&=350\,\mathrm{\mu m}\cdot\dfrac{1\,\mathrm{mm}}{1000\,\mathrm{\mu m}}\\
&=0{,}350\,\mathrm{mm}\cdot\dfrac{1\,\mathrm{cm}}{10\,\mathrm{mm}}\\
&=0{,}0350\,\mathrm{cm}.
\end{aligned}
$$
Bei jedem Schritt erscheint die Eingangseinheit auch im Nenner, so dass sie vereinfacht wird. Am Ende bleibt nur noch der Zentimeter übrig, das ist die gewünschte Einheit.

Die Berechnung kann in einem Schritt wiederholt werden, da ein Zentimeter $10\cdot1000=10000$ Mikrometer enthält. Teilen $350$ für $10000$ findet sich $0{,}0350$. Der Zentimeter ist größer als der Mikrometer, sodass die Zahl in der Tabelle in Zentimetern kleiner ist als in der Mikrometersäule. Das Diagramm zeigt die drei Werte und die beiden Divisionen.

::grafico{assi=0 xmin=-1.2 xmax=22.4 ymin=-1.3 ymax=2.5 vettori="3.2,0,7.8,0,;12.3,0,17.0,0," punti="1,0,pieno;10,0,pieno;19.5,0,pieno" etichette="1,0.60,350 µm;10,0.60,0,350 mm;19.5,0.60,0,0350 cm;5.5,-0.60,÷ 1000;14.5,-0.60,÷ 10" titolo="Je größer die gewählte Einheit ist, desto kleiner wird der Zahlenwert"}

Im Notizbuch eines Labortests erscheint dieselbe Menge in Einheiten, die für verschiedene Instrumente geeignet sind. Vor dem Kopieren einer Messeinheit in die gewünschte Spalte wird der Typ der Einheit identifiziert, da der Faktor davon abhängt:

- eine **lineare** Einheit misst eine Länge, wie $\mathrm{cm}$;
- a **Quadrat** Einheit misst eine Fläche, wie $\mathrm{cm}^2$ (Quadratzentimeter);
- eine **kubische** Einheit misst ein Volumen, wie $\mathrm{cm}^3$ (kubischer Zentimeter);
- Eine Einheit ist eine **Ratio**, wenn sie eine Teilung zwischen zwei Einheiten ist, wie $\mathrm{m/min}$ (Meter pro Minute).

Die Tabelle gilt für vier Messungen, die unterschiedliche Faktoren erfordern.

| Abgelesener Wert | Zu erledigende Umstellung | Wert in der Ankunftssäule |
| --- | --- | --- |
| $350\,\mathrm{\mu m}$ | Ein Zentimeter enthält $10000$ Mikrometer. | $0{,}0350\,\mathrm{cm}$ |
| $3\,\mathrm{cm}^2$ | Ein Zentimeter ist in jeder Richtung $10^{-2}\,\mathrm m$ wert. | $3\cdot10^{-4}\,\mathrm m^2$ |
| $40\,\mathrm{mL}$ | Jeder Milliliter ist einen Kubikzentimeter wert, also $10^{-6}\,\mathrm m^3$. | $4\cdot10^{-5}\,\mathrm m^3$ |
| $360\,\mathrm{m/min}$ | Die gleichen $360\,\mathrm m$ sind $60\,\mathrm s$ Routen. | $6\,\mathrm{m/s}$ |

In der letzten Reihe ist der Meter bereits die benötigte Zählereinheit. Die Umrechnung wird auf die Minute im Nenner angewendet. Eine Minute hat sechzig Sekunden. In einer Sekunde legt man daher ein Sechzigstel der $360\,\mathrm m$, d.h $\dfrac{360}{60}=6$ Meter. Die Zahl wird kleiner, weil das Referenzintervall jetzt nur noch einer der sechzig Teile einer Minute ist.
:::

## Flächen und Volumina

::::teorema{#superfici-volumi titolo="Auch den Umrechnungsfaktor potenzieren"}
Ein Bereich wird durch Multiplikation von zwei Längen und einem Volumen durch Multiplikation von dreien gewonnen. Da $1\,\mathrm{cm}=10^{-2}\,\mathrm m$, erhalten Sie $1\,\mathrm{cm}^2=10^{-4}\,\mathrm m^2$ und $1\,\mathrm{cm}^3=10^{-6}\,\mathrm m^3$.

Der Quadratzentimeter $\mathrm{cm}^2$ ist die Fläche eines Quadrats mit einer Seite von einem Zentimeter. Der Kubikzentimeter $\mathrm{cm}^3$ ist das Volumen eines Würfels mit einem Rand von einem Zentimeter. Zum Beispiel hat eine Karte von $50\,\mathrm{cm}^2$ Fläche
$$
50\cdot10^{-4}\,\mathrm m^2=\frac{50}{10000}\,\mathrm m^2=0{,}005\,\mathrm m^2.
$$
In die entgegengesetzte Richtung, $1\,\mathrm m^2=100\cdot100\,\mathrm{cm}^2=10000\,\mathrm{cm}^2$.

:::dimostrazione
In $1\,\mathrm{cm}^2$ werden zwei ein Zentimeter große Seiten vervielfacht. $10^{-2}\,\mathrm m$ für jede Seite zu ersetzen, ergibt $10^{-2}\cdot10^{-2}\,\mathrm m^2$. Die Leistung von zehn werden durch Hinzufügen ihrer Exponenten multipliziert, also $10^{-2}\cdot10^{-2}=10^{-2-2}=10^{-4}$. Für das Volumen wird die gleiche Operation mit der dritten Seite wiederholt, was $10^{-2}\cdot10^{-2}\cdot10^{-2}=10^{-6}$ ergibt. Die endgültigen Exponenten sind daher $-4$ bzw. $-6$.
:::
::::

:::esempio{titolo="Zwei Wege zur Berechnung einer Fläche"}
Eine rechteckige Folie misst $20\,\mathrm{cm}$ mal $15\,\mathrm{cm}$. Seine Fläche in Quadratmetern wird auf zwei Arten berechnet.

- Eine erste Methode berechnet die Fläche in Quadratzentimetern, $A=20\,\mathrm{cm}\cdot15\,\mathrm{cm}=300\,\mathrm{cm}^2$, und verwendet den Faktor $10^{-4}$, um $300\cdot10^{-4}\,\mathrm m^2=0{,}0300\,\mathrm m^2$ zu erhalten.
- Eine zweite Methode wandelt die Seiten getrennt in $0{,}20\,\mathrm m$ und $0{,}15\,\mathrm m$ um. Ihr Produkt ist $0{,}20\cdot0{,}15=0{,}0300$, so gibt es den gleichen Wert in Quadratmetern.

Die Vereinbarung zwischen den beiden Ergebnissen prüft, ob der Faktor auf beiden Seiten des Rechtecks wirkte.
:::

::grafico{assi=0 uguale=1 xmin=-3 xmax=24 ymin=-4 ymax=20 poligoni="0,0 20,0 20,15 0,15" etichette="10,-1.7,20 cm;22.1,7.5,15 cm;9.3,7.5,300 cm²" titolo="Der Flächeninhalt ist das Produkt der beiden in derselben Einheit gemessenen Seitenlängen"}

:::definizione{#capacita titolo="Liter und Kubikeinheiten"}
Die **Kapazität** eines Containers ist das Volumen, das der Container hält, wenn er voll ist. Das **liter** (Symbol $\mathrm L$) ist gleich einem Kubikdezimeter, d. h. dem Volumen eines Würfels mit der Spitze eines Zepters. Da $1\,\mathrm{dm}=0{,}1\,\mathrm m$, ein Kubik-Dezimeter $0{,}1\cdot0{,}1\cdot0{,}1\,\mathrm m^3=0{,}001\,\mathrm m^3$ wert ist. Daraus folgt, dass $1\,\mathrm L=10^{-3}\,\mathrm m^3$ und ein Kubikmeter $1000$ Liter enthält.

**Milliliter** (Symbol $\mathrm{mL}$) ist ein Tausendstel Liter. Ein Dezimeter enthält $10\,\mathrm{cm}$, also ist ein Liter $10\cdot10\cdot10\,\mathrm{cm}^3=1000\,\mathrm{cm}^3$ wert. Der Milliliter ist der tausendste Teil dieses Volumens, also genau einen Kubikzentimeter. Das beträgt also $250\,\mathrm{mL}=250\,\mathrm{cm}^3=0{,}250\,\mathrm L$.

Diese Gleichheiten werden verwendet, um eine Kapazitätsanzeige aus einem abgestuften Behälter, d. h. einem Behälter mit Milliliter-Marken, mit dem geometrischen Volumen eines Objektes zu vergleichen, das aus seinen Messungen berechnet wird. In der Grafik hat Punkt A den gleichen Wert auf den beiden Achsen.
:::

::grafico{f="x" xmin=0 xmax=400 ymin=0 ymax=400 punti="250,250,pieno,A" nomi="V (mL),V (cm³)" titolo="Derselbe Messwert hat in Millilitern und Kubikzentimetern denselben Zahlenwert"}

:::esempio{#capienza-gradini titolo="Ein Becken mit zwei Abschnitten"}
Der horizontale **quere Teil** des Behälters ist die Form, die durch Schneiden mit einer horizontalen Ebene erreicht wird. Die **-Ebene** ist die von unten gemessene Höhe. Die Querschnittsfläche beträgt $300\,\mathrm{cm}^2$ für die ersten $5\,\mathrm{cm}$ Höhen und $500\,\mathrm{cm}^2$ über dieser Ebene. Es wird $2{,}5\,\mathrm L$ Wasser, das heißt $2500\,\mathrm{cm}^3$, eingefüllt und nach dem $h$-Niveau gesucht, das das Wasser erreicht.

In einem Abschnitt, in dem der Querschnitt auf jeder Ebene gleich ist, ist das Volumen der Querschnittsbereich multipliziert mit der Höhe des Abschnitts. Um den Bereich auszuwählen, der benötigt wird, um den Wasserstand zu finden, wird zuerst das Volumen $V_1$ berechnet, das den unteren Abschnitt füllt. Das übrige Band $V_2$ nimmt den oberen Abschnitt bis zu einer Höhe $h_2$ ein, die durch die Aufteilung $V_2$ durch die obere Fläche erreicht wird.
$$
\begin{aligned}
V_1 &= (300\,\mathrm{cm}^2)(5\,\mathrm{cm})=1500\,\mathrm{cm}^3,\\
V_2 &= 2500\,\mathrm{cm}^3-1500\,\mathrm{cm}^3=1000\,\mathrm{cm}^3,\\
h_2 &= \dfrac{1000\,\mathrm{cm}^3}{500\,\mathrm{cm}^2}=2\,\mathrm{cm}.
\end{aligned}
$$
Die letzte Stufe ist somit $h=5\,\mathrm{cm}+2\,\mathrm{cm}=7\,\mathrm{cm}$. Das erste Volumen ist kleiner als das gegossene Volumen, so dass das Wasser wirklich den oberen Abschnitt erreicht.

Die Multiplikation eines einzigen Bereichs um die gesamte Höhe wäre nur für einen Tank gültig, dessen Querschnitt auf jeder Ebene gleich ist. Die Prüfung ändert sich, wenn das Gesamtvolumen unter $1500\,\mathrm{cm}^3$ liegt, denn in diesem Fall tritt nur der Bereich des unteren Abschnitts in die Berechnung ein.

Die Grafik zeigt das Volumen, das für jede Ebene in Litern gehalten wird. Bis $5\,\mathrm{cm}$ Jeder Zentimeter der Ebene entspricht $0{,}3\,\mathrm L$ und höher $0{,}5\,\mathrm L$, dann steigt die Gerade schneller, dh hat eine **Steigung** Ja, Sir.
:::

::grafico{linee="0,0 5,1.5 9,3.5" punti="5,1.5,pieno;7,2.5,pieno" xmin=0 xmax=10 ymin=0 ymax=4 nomi="h (cm),V (L)" titolo="Nach 5 cm ändert sich die Steigung, weil der Beckenquerschnitt zunimmt"}

## Zeitintervalle

:::osservazione{#tempo titolo="Stunden, Minuten und Sekunden"}
Die Symbole der Stunde, der Minute und der Sekunde sind $\mathrm h$, $\mathrm{min}$ und $\mathrm s$. Eine Minute enthält $60\,\mathrm s$ und eine Stunde enthält $60\,\mathrm{min}$, also $1\,\mathrm h=60\cdot60\,\mathrm s=3600\,\mathrm s$.

Wenn eine Dauer Stunden und Minuten enthält, wird die Anzahl der Stunden mit $3600$ multipliziert und die Anzahl der Minuten mit $60$. Die beiden Ergebnisse sind in Sekunden und werden hinzugefügt. Zum Beispiel ergibt eine Dauer von 2 Stunden und 15 Minuten
$$
2\cdot3600\,\mathrm s+15\cdot60\,\mathrm s=7200\,\mathrm s+900\,\mathrm s=8100\,\mathrm s.
$$
Stunden und Minuten steigen in sechziger Jahren, während Präfixe der Dezimalskala folgen, d.h. den Kräften von zehn. $1\,\mathrm{ms}=10^{-3}\,\mathrm s$ und eine Sekunde enthält daher tausend Millisekunden.
:::

:::esempio{titolo="Stundenbruchteile und Uhrzeiten"}
Die Zeit $1{,}25\,\mathrm h$ enthält eine Stunde und $0{,}25$ Stunden. Die Zahl $0{,}25$ ist $\dfrac{25}{100}=\dfrac14$, also sind $0{,}25$ Stunden eine Viertelstunde. Da $0{,}25\cdot60=15$Die Dauer beträgt also eine Stunde und fünfzehn Minuten, d.h. eine Stunde $60+15=75\,\mathrm{min}$.

Ein Messwert wie 1 h 25 min bedeutet $60+25=85\,\mathrm{min}$. Der Teil nach dem Komma im Schreiben $1{,}25\,\mathrm h$ misst einen Bruchteil der Stunde in Cents, während eine Uhr getrennte Stunden und Minuten zurückbringt und jede Minute ein sechzigstel Stunde ist.
:::

::grafico{assi=0 xmin=-5 xmax=100 ymin=-1 ymax=2 segmenti="0,0,60,0;60,0,75,0;75,0,85,0" punti="0,0;60,0;75,0;85,0" etichette="30,0.4,1 ora;66.8,0.7,15 min;80.4,-0.42,10 min" titolo="Eine Viertelstunde zusätzlich ergibt 75 Minuten. Mit 25 zusätzlichen Minuten sind es 85"}

:::esempio{#tempo-campioni titolo="Ablesungen und Intervalle dazwischen"}
Ein Sensor ist ein Werkzeug, das automatisch Messungen aufzeichnt. Der Sensor speichert beim Start eine Messwertanzeige und einen weiteren alle $250\,\mathrm{ms}$. Die letzte gespeicherte Messwert ist der dreizehnte.

Lassen $n$ die Lesenummer und $t_n$ den Moment sein, in dem diese Lese gespeichert ist, gezählt von der Inbetriebnahme. Die erste ist bei $t_1=0$, die zweite bei $t_2=250\,\mathrm{ms}$ und die dritte bei $t_3=500\,\mathrm{ms}$. Jeder Messwert folgt der vorherigen nach einem Intervall, also sind vor dem Lesen der Nummer $n$ $n-1$ Pausen vergangen und der allgemeine Moment ist $t_n=(n-1)\cdot250\,\mathrm{ms}$. Die Zeit vom ersten zum letzten ist daher
$$
t_{13}-t_1=12\cdot250\,\mathrm{ms}=3000\,\mathrm{ms}=3\,\mathrm s.
$$
Jedes Intervall trennt zwei aufeinander folgende Momente. Deshalb gibt es ein weniger Intervall als die Werte.

Wenn der Sensor ein Intervall wartete, bevor er seine erste Messwert speicherte, würde jede Messwert um $250\,\mathrm{ms}$ verschoben. Die erste würde bei $250\,\mathrm{ms}$ und die dreizehnte bei $13\cdot250\,\mathrm{ms}=3250\,\mathrm{ms}$ nach dem Start-up auftreten. Die Zeit vom ersten bis zum letzten wäre immer noch $3250\,\mathrm{ms}-250\,\mathrm{ms}=3000\,\mathrm{ms}$. Die Grafik markiert die ersten drei Messwerte und die dreizehnte.

::grafico{segmenti="1,0,13,3" xmin=0 xmax=14 ymin=0 ymax=4 punti="1,0,pieno;2,.25,pieno;3,.5,pieno;13,3,pieno" nomi="n,t (s)" titolo="Die erste Messung hat den Index 1 und die Zeit null. Die dreizehnte folgt nach 3 s"}
:::

## Wissenschaftliche Schreibweise

:::definizione{#scientifica titolo="Vorfaktor und Zehnerpotenz trennen"}
Die **wissenschaftliche Anmerkung** ist das Schreiben einer Zahl als Produkt von zwei Faktoren. Die erste ist eine Zahl $a$, die **koeffizient** genannt wird, und die zweite ist eine Leistung von zehn $10^n$. Zum Beispiel
$$
42000=4{,}2\cdot10000=4{,}2\cdot10^4,\qquad
0{,}00042=\frac{4{,}2}{10000}=4{,}2\cdot10^{-4}.
$$
Der Exponent zählt, wie viele Orte der Dezimalpunkt bewegt sich in gehen von der Zahl auf den Koeffizienten. In $42000$ bewegt sich der Dezimalpunkt vier Stellen nach links und der Exponent ist $4$. In $0{,}00042$ bewegt er sich um vier Sitze nach rechts und der Exponent ist $-4$.

Eine andere Zahl als Null in **normierter wissenschaftlicher Note** hat $a\cdot10^n$, mit $1\leq \lvert a\rvert<10$ und $n$ Ganzform. Das Symbol $\lvert a\rvert$ ist der Betrag von $a$, d.h. die Zahl $a$, die ohne sein Zeichen geschrieben wurde. Eine ganze Zahl ist eine Zahl ohne Ziffern nach dem Dezimalpunkt, wie $-4$, $0$ oder $4$. Die Bedingung erfordert daher, dass der Koeffizient eine einzige Ziffer vor dem Dezimalpunkt hat und diese Zahl sich von Null unterscheidet.

Die **signifikanten Stellen** einer Messung sind die Ziffern, die Informationen über ihren Wert enthalten. Der Koeffizient enthält die signifikanten Stellen, die in der Expression beibehalten werden, und die Leistung von zehn Stellen den Dezimalpunkt. Für eine negative Zahl ist der Koeffizient negativ und die Leistung bleibt ein positiver Multiplikator. Zum Beispiel $-42000=-4{,}2\cdot10^4$.
:::

:::osservazione{#calcoli-decimali titolo="Produkte, Quotienten und Summen"}
- **Produkt.** Um zwei Zahlen in wissenschaftlicher Notation zu multiplizieren, werden die Koeffizienten multipliziert und die Exponenten hinzugefügt. Zum Beispiel $(2\cdot10^3)(4\cdot10^2)=(2\cdot4)\cdot10^{3+2}=8\cdot10^5$.
- **Bericht.** Um diese zu teilen, teilen Sie die Koeffizienten und subtrahieren die Vertreter. Zum Beispiel $\dfrac{8\cdot10^5}{2\cdot10^3}=\dfrac82\cdot10^{5-3}=4\cdot10^2$.
- **Normalisierung.** Fällt der Koeffizient außerhalb des normalisierten Bereichs, d.h. kleiner als $1$ oder mindestens $10$, wird der Dezimalpunkt verschoben und der Exponent zum Ausgleich angepasst. Zum Beispiel $(5\cdot10^3)(6\cdot10^2)=30\cdot10^5$. Die Verschiebung des Dezimalpunkts ein Platz nach links macht den Koeffizienten $30$ in $3$, das heißt, teilt ihn durch zehn. Die Erhöhung des Exponenten um einen multipliziert die Leistung um zehn, also $30\cdot10^5=3\cdot10^6$.
- **Somma.** Um zwei Zahlen zu addieren, schreiben Sie zuerst mit der gleichen Leistung wie zehn. Die Summe der Koeffizienten kombiniert dann die auf derselben Skala ausgedrückten Mengen.
:::

:::esempio{titolo="Ein gemeinsamer Exponent"}
Es werden $3{,}4\cdot10^4$ und $8\cdot10^2$, d. h. $34000$ und $800$, addiert. Die **terms** der Summe, d.h. die Zahlen, die hinzugefügt werden sollen, haben unterschiedliche Kräfte von zehn. Die zweite Zahl wird als $0{,}08\cdot10^4$ ausgedrückt, indem das Komma von zwei Stellen nach links verschoben und die Exponent von zwei erhöht wird. Die Summe der Koeffizienten beträgt $3{,}4+0{,}08=3{,}48$, also ist das Ergebnis $3{,}48\cdot10^4$, das heißt $34800$.

Die **Größenordnung** einer Zahl ist die Leistung von zehn in ihrer normalisierten wissenschaftlichen Notation. Der zweite Term hat eine Größenordnung von $10^2$, hundertmal kleiner als der erste, das ist $10^4$. Das Ergebnis bleibt somit nahe bei $3{,}4\cdot10^4$.
:::

:::esempio{#scarto-scientifico titolo="Fast gleiche Werte subtrahieren"}
Ein ganzes Band misst $1{,}205\cdot10^4\,\mathrm{mm}$. Nach einer Entnahme, d. h. nach dem Schneiden eines Stücks, wird der verbleibende Teil $1{,}197\cdot10^4\,\mathrm{mm}$ gemessen. Die **Differenz** zwischen den beiden Messwerten ist hier die Länge entfernt. Ein Unterschied zwischen zwei Werten einer Größe wird durch den griechischen Buchstaben dargestellt $\Delta$ Groß-/Großwertigkeitssymbol. Wenn $s$ beispielsweise eine Dicke ist, ist $\Delta s$ der Unterschied zwischen zwei Stärken. Die beiden Messwerte haben die gleiche Leistung von zehn, so dass die Koeffizienten direkt subtrahiert werden.
$$
(1{,}205-1{,}197)\cdot10^4\,\mathrm{mm}
=0{,}008\cdot10^4\,\mathrm{mm}
=8\cdot10^1\,\mathrm{mm}.
$$
Das Stück ist $80\,\mathrm{mm}$ lang.

**Umrunden** eine Zahl pro Cent bedeutet, dass sie durch die zweistellige Zahl ersetzt wird, die am nächsten ist. In einer Krawatte wird die höhere gewählt. Das vorherige Ergebnis wird mit demjenigen verglichen, das durch Abrundung der Koeffizienten zuerst erzielt wird. Der Koeffizient $1{,}205$ liegt zwischen $1{,}20$ und $1{,}21$ und wird $1{,}21$, während $1{,}197$ $1{,}20$ wird. In diesem Fall wird $1{,}21-1{,}20=0{,}01$ berechnet und $0{,}01\cdot10^4\,\mathrm{mm}=100\,\mathrm{mm}$ erreicht.

Die Rundung der beiden Messungen bewegt sich um $50\,\mathrm{mm}$ und $30\,\mathrm{mm}$, was im Vergleich zu etwa $12000\,\mathrm{mm}$ nur wenig ist. Der Unterschied ist viel kleiner als die Messungen, so dass die $20\,\mathrm{mm}$ Lücke zwischen den beiden Schichten ändert es von $80\,\mathrm{mm}$ auf $100\,\mathrm{mm}$. Wenn das Runden auf das Endergebnis verschoben wird, wird die Subtraktion mit allen Ziffern der Messwerte durchgeführt.
:::

## Abgeleitete Einheiten und Dimensionen

:::definizione{#dimensioni titolo="Mit Einheiten rechnen"}
Die **Größe** einer Größe ist ihre Art (Länge, Masse, Zeit oder eine Kombination) unabhängig von der Wahl der Einheit. Fläche hat die Längenabmessung, ob in Quadratmetern oder Quadratzentimetern angegeben. Die Geschwindigkeit hat die Längendimension, die durch die Zeit geteilt wird, unabhängig davon, ob sie in Metern pro Sekunde oder Kilometer pro Stunde gemessen wird.

Einheiten folgen den gleichen Operationen wie die Zahlen, die sie neben der geschrieben werden. Die **Densität** eines Körpers ist seine Masse geteilt durch sein Volumen. Für einen Masse-$10\,\mathrm{kg}$- und Volumen-$2\,\mathrm m^3$-Körper ist die Berechnung
$$
\frac{10\,\mathrm{kg}}{2\,\mathrm m^3}=5\,\mathrm{kg/m^3}.
$$
Im Verhältnis einer Masse in Kilogramm zu einem Volumen in Kubikmetern geben die Einheiten $\mathrm{kg/m^3}$ an, das heißt "Kilogramme pro Kubikmeter". So erhält man die SI-Einheit der Dichte.

Die **Frequenz** ist die Anzahl der Ereignisse, die in einer Sekunde auftreten. Es wird in **hertz** (Symbol $\mathrm{Hz}$) gemessen, und $1\,\mathrm{Hz}$ entspricht einem Ereignis pro Sekunde. $12$ Schläge in $4\,\mathrm s$ geben zum Beispiel $\dfrac{12}{4}=3\,\mathrm{Hz}$.

Die **-Flussrate** ist das Volumen der Flüssigkeit, die in einer Sekunde gesammelt wird, d.h. das Volumen, das durch die Zeit geteilt wird. $6\,\mathrm L$, die $3\,\mathrm s$ gesammelt wurden, geben $\dfrac{6\,\mathrm L}{3\,\mathrm s}=2\,\mathrm{L/s}$ an. Im SI wird der Durchfluss im $\mathrm{m^3/s}$ gemessen.

Eine Zahl, die Objekte oder Wiederholungen zählt, ist einheitslos und wird als **adimensional** bezeichnet. Bei $5$ Umdrehungen eines Drahtes, jeder $2\,\mathrm m$ Länge, beträgt die Gesamtlänge $5\cdot2\,\mathrm m=10\,\mathrm m$. Die Einheit des Ergebnisses stammt aus den Metern einer Kurve.
:::

:::esempio{#unit-composte titolo="Eine Geschwindigkeit mit Zähler und Nenner"}
Eine Geschwindigkeit von $72\,\mathrm{km/h}$ entspricht $72\,\mathrm{km}$ Strecken in einer Stunde. Um sie in Meter pro Sekunde umzuwandeln, wird $1000\,\mathrm m$ für einen Kilometer und $3600\,\mathrm s$ für eine Stunde ersetzt.
$$
72\,\frac{\mathrm{km}}{\mathrm h}
=\frac{72\cdot1000\,\mathrm m}{3600\,\mathrm s}
=\frac{72000}{3600}\,\mathrm{m/s}
=20\,\mathrm{m/s}.
$$
Der Faktor für die Stunde geht in den Nenner, weil die Stunde ursprünglich dort erschienen. Zur Kontrolle deckt die Bewegung bei $20\,\mathrm{m/s}$ $20\cdot3600=72000\,\mathrm m$ in einer Stunde ab, das heißt $72\,\mathrm{km}$.
:::

:::attenzione{#test-dimensionale titolo="Eine notwendige Bedingung"}
Eine physische Gleichheit ist nur dann gültig, wenn beide Staber die gleiche Größe haben. Die **dimensionale Prüfung** einer Formel besteht darin, diese Eigenschaft zu überprüfen.

$b$ sei die Basis und $h$ die Höhe eines Rechtecks, das zwei Längen hat. Für die Fläche $A$ ist eine Formel wie $A=b+h$ ausgeschlossen, da die Summe von zwei Längen eine Länge in Metern ist, während eine Fläche in Quadratmetern gemessen wird.

Die Formel $A=2bh$ hat die Dimension einer Fläche, weil das Produkt von zwei Längen in Quadratmetern ist und die Zahl $2$ keine Einheit hat. Für ein Rechteck würde es jedoch doppelt den korrekten Wert geben. Mit $b=3\,\mathrm m$ und $h=2\,\mathrm m$ würde es $12\,\mathrm m^2$ geben, während die Fläche $3\,\mathrm m\cdot2\,\mathrm m=6\,\mathrm m^2$ ist.

Die gleiche Dimension auf beiden Seiten ist daher eine *notwendige* Bedingung. Jede richtige Formel erfüllt sie, und so tun einige falsche Formeln. Die Maßprüfung weist auf Fehler in der Struktur einer Formel hin, wie z.B. eine Summe anstelle eines Produkts. Der numerische Faktor wird durch die Geometrie oder durch das physikalische Gesetz bestimmt.
:::

:::osservazione{#termini-omogenei titolo="Einheiten der Koeffizienten einer Summe"}
Zwei Größen sind **gleichartig**, wenn sie gleichartig sind, z. B. zwei Längen oder zwei Mal. In einer Summe sind alle **terms**, d. h. die zugesetzten Mengen, von derselben Art.

Ein Modell, das beschreibt, wie sich eine Größe ändert, drückt eine Länge mit $\ell=\ell_0+bt+ct^2$ aus, wo $t$ Zeit ist. Das Symbol $\ell_0$ wird "ich habe" gelesen und bezeichnet die Länge im Moment $t=0$. Die Buchstaben $b$ und $c$ sind die **Koeffizienten**, d.h. feste Zahlen, die $t$ und $t^2$ multiplizieren. Die Ausdrücke $bt$ und $ct^2$ bezeichnen die Erzeugnisse $b\cdot t$ und $c\cdot t^2$.

Jeder Begriff in der Summe muss die Dimension der Länge haben. Der ursprüngliche Begriff $\ell_0$ ist bereits eine Länge. Im Begriff $bt$ wird die Einheit $b$ mit Sekunden multipliziert und das Ergebnis muss in Metern sein. $b$ muss $\mathrm{m/s}$ sein. $c$ ist aus dem gleichen Grund $\mathrm{m/s^2}$, das heißt, Meter geteilt durch Sekunden Quadrat.
$$
[\ell_0]=\mathrm m,\qquad
[bt]=\dfrac{\mathrm m}{\mathrm s}\cdot\mathrm s=\mathrm m,\qquad
[ct^2]=\dfrac{\mathrm m}{\mathrm s^2}\cdot\mathrm s^2=\mathrm m.
$$
Die eckigen Klammern bezeichnen hier die Einheit jedes Terms. Mit $\ell_0=3\,\mathrm m$, $b=2\,\mathrm{m/s}$ und $c=1\,\mathrm{m/s^2}$ sind die drei Beiträge nach $2\,\mathrm s$ $3\,\mathrm m$, $2\,\mathrm{m/s}\cdot2\,\mathrm s=4\,\mathrm m$ und $1\,\mathrm{m/s^2}\cdot4\,\mathrm s^2=4\,\mathrm m$. Ihre Summe von $11\,\mathrm m$ ist sinnvoll, weil alle drei Terme Längen sind. Wenn das Datenblatt $c$ in $\mathrm{m/s}$ angegeben hätte, hätte die letzte Laufzeit die Einheit $\dfrac{\mathrm m}{\mathrm s}\cdot\mathrm s^2=\mathrm{m\,s}$, die sich vom Meter unterscheidet. Das Modell und das Datenblatt wären daher inkonsequent.

Die Grafik zeigt die drei Terme und deren Summe.

::grafico{f="3+2*x+x*x;2*x;x*x" xmin=0 xmax=3 ymin=0 ymax=19 linee="0,3 3,3" punti="2,11,pieno" nomi="t (s),l (m)" etichette="2.25,2.16,termine iniziale 3 m" legenda="\text{Summe};\text{linearer Term};\text{quadratischer Term}" titolo="Drei in Metern ausgedrückte Beiträge ergeben nach 2 s insgesamt 11 m"}
:::

## Summen und Vergleiche

:::osservazione{#confronti titolo="Zuerst auf dieselbe Einheit bringen"}
Zwei Messungen derselben Menge werden hinzugefügt oder direkt verglichen, wenn sie in derselben Einheit ausgedrückt werden. Um $35\,\mathrm{cm}$ zu $2\,\mathrm m$ hinzuzufügen, werden die Zentimeter in $0{,}35\,\mathrm m$ umgewandelt. Die Summe ist $2\,\mathrm m+0{,}35\,\mathrm m=2{,}35\,\mathrm m$. Ebenso ist $0{,}8\,\mathrm m$ größer als $75\,\mathrm{cm}$, weil es $80\,\mathrm{cm}$ wert ist.

In den Verhältnissen der Mengen der gleichen Art, die Einheiten nach der Umwandlung und eine dimensionslose Zahl wird zurückgelassen. Zum Beispiel ist $50\,\mathrm{cm}$ ein Viertel von $2\,\mathrm m$, weil in Metern das Verhältnis $\dfrac{0{,}5}{2}=0{,}25=\dfrac14$ ist.
:::

:::esempio{titolo="Vom Messwert zum verwendeten Anteil"}
Von einer $3\,\mathrm m$ langen Rolle schneiden sich $70\,\mathrm{cm}$ und dann $800\,\mathrm{mm}$. Beide Schnitte sind Längen. In Metern sind es $0{,}70$ und $0{,}80$ wert, also ist der Teil, der benutzt wird, $0{,}70\,\mathrm m+0{,}80\,\mathrm m=1{,}50\,\mathrm m$. Der verbleibende Teil ist $3\,\mathrm m-1{,}50\,\mathrm m=1{,}50\,\mathrm m$, das heißt die Hälfte der Rolle.

Die Teilung für die Anfangslänge gibt einen undimensionalen Bruch, weil die Meter vereinfacht werden, und beträgt $\dfrac{1{,}50}{3}=0{,}50$. Ein **Prozentsatz** ist ein Hunderter-Nenner. Der Faktor hundert drückt also den Bruch als Prozentsatz aus $0{,}50=\dfrac{50}{100}=50\%$.
:::

::grafico{assi=0 xmin=-0.1 xmax=3.2 ymin=-0.8 ymax=2 segmenti="0,0,0.7,0;0.7,0,1.5,0;1.5,0,3,0" punti="0,0;0.7,0;1.5,0;3,0" etichette="0.37,0.38,70 cm;1.1,0.38,800 mm;2.24,0.38,1,50 m rimasti" titolo="Zwei abgeschnittene Stücke und der Rest, alle auf der Meterskala dargestellt"}

:::osservazione{#rapporto-percentuale titolo="Anteil und Einheit trennen"}
Eine Flasche mit $750\,\mathrm{mL}$ enthält $0{,}45\,\mathrm L$. Der gefüllte Bruchteil, $f$, ist das Volumen, das durch die Kapazität geteilt wird. Um es zu berechnen, geben sie das vorhandene Volumen und die Kapazität in der Einheit aus, dann wird $0{,}45\,\mathrm L=450\,\mathrm{mL}$ geschrieben.
$$
f=\dfrac{450\,\mathrm{mL}}{750\,\mathrm{mL}}=0{,}60=60\%.
$$
Die Einheit löscht im Verhältnis ab. Die Änderung der Einheit im Zähler und im Nenner multipliziert die beiden Zahlenwerte um denselben Faktor, so dass der Bruchteil unverändert bleibt.

Die verfügbare Menge entspricht der zusätzlichen Tranche, d. h., es fehlen $1$, das ist $1-0{,}60=0{,}40$. Um von $40\%$ auf ein Volumen zu wechseln, wird dieser Bruch mit der Kapazität multipliziert, und erhält $0{,}40\cdot750\,\mathrm{mL}=300\,\mathrm{mL}$. Das Verhältnis beschreibt das noch verfügbare Teil und ist eine dimensionslose Zahl, während das Produkt das physikalische Volumen in Milliliter gibt.

::grafico{assi=0 xmin=-2 xmax=13 ymin=-1 ymax=11 poligoni="0,0 6,0 6,10 0,10;0,0 6,0 6,6 0,6" segmenti="6,6,9,6;6,10,9,10" etichette="3,3,450 mL;3,8,300 mL;10,10,750 mL;10,6,450 mL" titolo="Die Skizze zeigt ein Gefäß mit konstantem Querschnitt und 450 mL Inhalt bei 750 mL Fassungsvermögen"}
:::
