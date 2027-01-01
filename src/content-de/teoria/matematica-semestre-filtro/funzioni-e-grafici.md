---
titolo: "Funktionen, Proportionalität und Graphen"
sommario: "Achsen und Skalen ablesen, Proportionalitätsgesetze erkennen und Steigungen und Flächeninhalte in Bewegungsdiagrammen berechnen."
---

## Variablen, Definitionsbereich und Werte

:::definizione{#grafico titolo="Darstellung einer Funktion"}
Eine **Funktion** ordnet jedem zulässigen Wert der unabhängigen Variablen $x$ genau einen Wert der abhängigen Variablen $y$ zu. Die Schreibweise $y=f(x)$ bedeutet, dass man den Wert von $y$ erhält, indem man auf $x$ die Vorschrift $f$ anwendet. Der **Definitionsbereich** ist die Menge der zulässigen Werte von $x$. Der Graph besteht aus allen in das kartesische Koordinatensystem eingetragenen Wertepaaren $(x,f(x))$. Eine senkrechte Gerade durch eine Stelle des Definitionsbereichs schneidet den Graphen in genau einem Punkt, denn zu dieser Stelle gehört genau eine Ordinate.

Die Definitionsmenge hängt sowohl von der Regel für die Berechnung der Ausgabe als auch von der beschriebenen Situation ab. Eine Formel kann für jede reelle Zahl definiert werden, aber nur für Konzentrationen innerhalb des Kalibrierbereichs beschreiben. In diesem Fall ist die Definitionsmenge des Modells der Kalibrierbereich.
:::

:::esempio{titolo="Eine Kalibrierung mit angegebenem Gültigkeitsintervall"}
Ein Instrument hat eine dimensionslose Reaktion $A$, die von der Konzentration $c$ einer Lösung abhängt. Die Kalibrierung liefert $A(c)=(3\,\mathrm{L/mol})c+0{,}08$ mal $0\le c\le 0{,}20\,\mathrm{mol/L}$. A $c=0{,}10\,\mathrm{mol/L}$ die Antwort lautet:

$$
A(0{,}10\,\mathrm{mol/L})
=(3\,\mathrm{L/mol})(0{,}10\,\mathrm{mol/L})+0{,}08
=0{,}38.
$$

Das Produkt zwischen $\mathrm{L/mol}$ und $\mathrm{mol/L}$ Das ist undimensional. Es ist daher möglich, diese mit der Basisantwort $0{,}08$ zu addieren. Im oberen Bereich des Bereichs wird $A(0{,}20\,\mathrm{mol/L})=0{,}68$ erreicht. Da die Antwort auf das Wachstum von $c$ wächst, beschreibt das Modell Antworten zwischen $0{,}08$ und $0{,}68$. Die zulässige Konzentration und die zulässige Reaktion sind in zwei verschiedenen Abständen zu messen.
:::

:::osservazione{titolo="Ein Eingangswert und ein Ausgangswert"}
Ein Graphen vom Eingang bis zur Ausgabe zu lesen bedeutet, mit einer horizontalen Koordinaten zu beginnen und die entsprechende vertikale Koordinaten zu finden. Das Lesen in umgekehrter Richtung bedeutet, mit einer vertikalen Koordinaten zu beginnen und die horizontalen Koordinaten zu finden, die sie erzeugen. Die erste Prozedur gibt genau einen Wert durch die Definition einer Funktion an. Die zweite kann mehrere geben. Zum Beispiel auf der Definitionsmenge aller reellen Zahlen, $f(x)=x^2$ nimmt den Wert $4$ bei $x=-2$ und $x=2$. Wenn die Definitionsmenge auf $x\ge 0$ beschränkt ist, hat dieselbe Gleichung nur eine zulässige Lösung. In Anwendungen bestimmt die Wahl der Definitionsmenge somit auch die Anzahl physikalisch möglicher Lösungen.
:::

## Tabellen, Punkte und Achsenskalierung

:::definizione{#scala-assi titolo="Skalierung und Einheit einer Achse"}
Die **Skala** zeigt an, wie stark sich die Menge zwischen zwei Positionen auf einer Achse ändert. Auf einer linearen Skala stellen gleiche Entfernungen auf dem Graphen gleiche numerische Veränderungen dar. Die beiden Achsen können unterschiedliche Skalen verwenden. In einem Konzentration-Zeit-Graph kann ein Intervall auf der horizontalen Achse eine Minute betragen, während ein Intervall von gleicher Länge auf der vertikalen Achse $0{,}5\,\mathrm{mmol/L}$ betragen kann. Um die Steigung aus den Daten zu berechnen, verwenden Sie die numerischen Änderungen mit ihren jeweiligen Einheiten.
:::

:::esempio{titolo="Drei Konzentrationsmessungen"}
Die Konzentration $c$ wird zu drei verschiedenen Zeiten gemessen. Jede Zeile in der Tabelle gibt einen Punkt auf dem Diagramm an.

| $t$ in Minuten | $c$ bei $\mathrm{mmol/L}$ |
|---:|---:|
| 0 | 4 |
| 2 | 3 |
| 5 | 1 |

Der Mittelpunkt hat horizontale Koordinaten $2$ und vertikale Koordinaten $3$. Um seine Konzentration zu lesen, bewegen Sie sich von $t=2\,\mathrm{min}$ auf den Punkt, dann horizontal auf $c=3\,\mathrm{mmol/L}$. Zwischen der ersten und der zweiten Messung nimmt die Konzentration um $1\,\mathrm{mmol/L}$ auf $2\,\mathrm{min}$ ab. Zwischen der zweiten und dritten geht sie $2\,\mathrm{mmol/L}$ im Jahr $3\,\mathrm{min}$ zurück. Da die Abnahmen über unterschiedliche Zeitintervalle erfolgen, erfordert der Vergleich der Veränderungen pro Minute zwei Divisionen.

::grafico{xmin=-0.5 xmax=6 ymin=-0.5 ymax=5 nomi="t,c" punti="0,4;2,3;5,1" segmenti="2,0,2,3;0,3,2,3" titolo="Konzentration c in mmol/L zur Zeit t in Minuten. Der mittlere Punkt hat die Koordinaten $(2,3)$."}
:::

:::attenzione{titolo="Messpunkte und Modellkurve"}
In einer Tabelle mit Messungen wird der Wert der Menge zu den angegebenen Zeiten ermittelt. Die Schätzung eines Zwischenwertes erfordert eine zusätzliche Annahme. Wenn wir eine konstante Veränderungsrate zwischen $2$ und $5\,\mathrm{min}$ annehmen, schätzen wir die Konzentration bei $3\,\mathrm{min}$ auf $3-\dfrac{2}{3}=\dfrac{7}{3}\,\mathrm{mmol/L}$. Eine schnellere Veränderung in der Nähe des Endes könnte gleichzeitig einen anderen Wert liefern, während sie beide Messungen noch miteinander übereinstimmt. Das Liniensegment stellt daher eine lineare Interpolation dar. Diese Unterscheidung ist wichtig, wenn ein Problem eine Lesart aus einem experimentellen Diagramm oder eine Schätzung aus einem Modell verlangt.
:::

## Gerade, Steigung und Achsenabschnitt

:::definizione{#retta titolo="Steigung und Achsenabschnitt einer Geraden"}
In einem ähnlichen Verhältnis $y=mx+q$ zeigt die **Neigung** $m$ von $y$ je Steigungseinheit $x$. Der **vertikale Achsenabschnitt** $q$ ist der Wert, den die Formel bei $x=0$ gibt. Die Einheiten sind die gleichen wie die von $y$. In zwei Punkten $P_1=(x_1,y_1)$ und $P_2=(x_2,y_2)$ mit $x_1\ne x_2$ haben wir

$$
m=\frac{y_2-y_1}{x_2-x_1},
\qquad q=y_1-mx_1.
$$

Durch die Subtraktion der beiden Gleichungen $y_2=mx_2+q$ und $y_1=mx_1+q$ wird der Term $q$ beseitigt und bleibt $y_2-y_1=m(x_2-x_1)$. Durch die Teilung der Axisvariabilität wird $m$ gewonnen. Wenn Sie Punkte austauschen, ändern Zähler und Nenner beide Zeichen. Der Bericht behält somit den gleichen Wert.
:::

:::esempio{titolo="Anfangsort und konstante Geschwindigkeit"}
Ein Objekt befindet sich an Position $1\,\mathrm{m}$ zum Zeitpunkt Null und bei $7\,\mathrm{m}$ nach $3\,\mathrm{s}$. Angenommen, sein Positions-Zeit-Diagramm ist eine Gerade zwischen den Messungen. Die Verschiebung in der Strecke ist $7\,\mathrm{m}-1\,\mathrm{m}=6\,\mathrm{m}$. Die verstrichene Zeit ist $3\,\mathrm{s}$, also die Steigung ist $2\,\mathrm{m/s}$. Da der erste Punkt horizontale Koordinaten Null hat, kennen wir den Achsenabschnitt bereits, und die Formel ist:

$$
s(t)=1\,\mathrm{m}+(2\,\mathrm{m/s})t.
$$

A $t=2\,\mathrm{s}$ Der Körper befindet sich in $5\,\mathrm{m}$ von der Quelle in Richtung positiv. Seine Position hat sich um $4\,\mathrm{m}$ von seinem ursprünglichen Wert geändert. Die beiden Größen haben die gleichen Einheiten, aber die erste gibt eine Position im Verhältnis zum Ursprung und die zweite gibt die Änderung zwischen zwei Mal.

::grafico{curve="t,2*t+1,0,4" legenda="s=2t+1" xmin=-0.5 xmax=4.5 ymin=-0.8 ymax=10 nomi="t,s" punti="0,1;3,7" segmenti="0,1,3,1;3,1,3,7" titolo="Ort s in Metern und Zeit t in Sekunden. Einem waagerechten Abschnitt von 3 Sekunden entspricht ein Anstieg um 6 Meter."}
:::

:::osservazione{titolo="Vorzeichen der Steigung und Wahl des Nullpunkts"}
Eine positive Steigung bedeutet, dass die vertikale Koordinate mit steigender horizontaler Koordinate steigt. Ist die Steigung negativ, nehmen die Ordinaten ab. Wenn $m=0$ der Graph horizontal ist und die Funktion konstant ist. Die Wahl der Herkunft beeinflusst den Achsenabschnitt. Wenn beispielsweise der neue Ursprung um $4\,\mathrm{m}$ in Richtung positive Richtung gegenüber dem Beispiel verschoben wird, werden $4\,\mathrm{m}$ von allen Positionen abgezogen. Der neue Achsenabschnitt ist $-3\,\mathrm{m}$. Diese allgemeine Schicht storniert, wenn wir den Unterschied zwischen zwei Positionen nehmen, so dass die Steigung noch $2\,\mathrm{m/s}$ ist.
:::

## Direkte Proportionalität und Anfangswert

:::definizione{#diretta titolo="Konstantes Verhältnis"}
Zwei Größen sind **direkt proportional**, wenn ihre Beziehung $y=kx$ für eine Konstante $k$ beträgt. Für jeden zulässigen Wert $x\ne 0$ entspricht das Verhältnis $\dfrac{y}{x}$ $k$. Wenn der Input mit einem Faktor $\lambda$ multipliziert wird und der neue Input in der Definitionsmenge ist, wird der Output mit demselben Faktor multipliziert. Der Graph ist eine Gerade, die durch den Ursprung geht, wenn die Definitionsmenge Null enthält.

Für eine homogene Flüssigkeit mit konstanter Dichte $\rho$ ist das Verhältnis von Masse $m$ zu Volumen $V$ $\dfrac{m}{V}=\rho$ für $V>0$. Sobald die Dichte bekannt ist, lässt uns die Beziehung $m=\rho V$ Masse aus Volumen oder Volumen aus Masse finden.
:::

:::esempio{titolo="Flüssigkeitsmasse und von der Waage angezeigte Masse"}
Ein leerer Behälter hat eine Masse von $12\,\mathrm{g}$. Mit $20\,\mathrm{mL}$ Flüssigkeit im Behälter, die Skala liest $36\,\mathrm{g}$. Die Masse der Flüssigkeit ist $36\,\mathrm{g}-12\,\mathrm{g}=24\,\mathrm{g}$. Das Verhältnis zum Volumen bestimmt $\rho=1{,}2\,\mathrm{g/mL}$. Für dieselbe Flüssigkeit entspricht ein Volumen $V=40\,\mathrm{mL}$ einer Flüssigkeitsmasse von $48\,\mathrm{g}$. Die Skala lautet daher $12\,\mathrm{g}+48\,\mathrm{g}=60\,\mathrm{g}$.

Die Gesamtmasse wird durch $M$ bezeichnet, wir erhalten

$$
M(V)=12\,\mathrm{g}+(1{,}2\,\mathrm{g/mL})V.
$$

Die Grafik von $M$ hat die gleiche Neigung wie die Grafik von $m$, weil eine Volumenänderung die gleiche Masseänderung auf beiden Diagrammen bewirkt. Die Achsenabschnitte unterscheiden sich. Bei Nullvolumen hat die Flüssigkeit eine Nullmasse, während die Waage die Masse des Behälters liest.

::grafico{f="1.2*x;1.2*x+12" xmin=0 xmax=43 ymin=0 ymax=60 nomi="V,m" legenda="m=1{,}2V;M=1{,}2V+12" punti="20,24;20,36;40,48;40,60" segmenti="20,24,20,36;40,48,40,60" titolo="Masse in Gramm und Volumen in Millilitern. Der konstante senkrechte Abstand von 12 Gramm ist die Masse des Gefäßes."}
:::

:::attenzione{titolo="Eine Gerade mit Achsenabschnitt ungleich null"}
Für die beiden Bände des Beispiels sind die Verhältniszahlen zwischen Masse und Volumen $\dfrac{36}{20}=1{,}8$ und $\dfrac{60}{40}=1{,}5$, ausgedrückt in $\mathrm{g/mL}$. Diese Verhältnisse unterscheiden sich, so dass Gesamtmasse und Volumen nicht direkt proportional sind. Um die Flüssigkeitsdichte zu finden, subtrahieren Sie die Masse des Behälters, bevor Sie das Verhältnis nehmen, oder teilen Sie die Veränderung der Gesamtmasse durch die Änderung des Volumens. Der letztere Bericht ist $\dfrac{60-36}{40-20}=1{,}2$, $\mathrm{g/mL}$ wert.
:::

## Inverse und quadratische Abhängigkeiten

:::definizione{#inversa-quadratica titolo="Konstantes Produkt und quadratische Abhängigkeit"}
In einem **gegenteiligen Anteil**, $y=\dfrac{k}{x}$, mit $x\ne 0$ und konstant $k\ne 0$. Das Produkt $xy$ bleibt gleich $k$. Bei positiven Werten von $x$ und $k$, erhöht $x$ sinkt $y$. Wird der Input mit einem positiven Faktor $\lambda$ multipliziert, wird der Output durch $\lambda$ geteilt.

In einer **quadratischen Beziehung** der Form $y=kx^2$, mit $k\ne 0$ ist das Verhältnis $\dfrac{y}{x^2}$ für $x\ne 0$ konstant. Die Multiplikation des Eingangs um einen Faktor $\lambda$ multipliziert die Ausgabe um $\lambda^2$. Wir können die beiden Beziehungen unterscheiden, indem wir Produkte oder Werteverhältnisse vergleichen oder beobachten, wie sich die vertikalen Koordinaten ändern, wenn die horizontalen Koordinaten neu skaliert werden.
:::

:::esempio{titolo="Druck eines Gases bei konstanter Temperatur"}
Eine feste Menge an idealem Gas nimmt $3\,\mathrm{L}$ bei einem Druck von $120\,\mathrm{kPa}$ ein. Bei konstanter Temperatur ist das Druck- und Volumenprodukt $360\,\mathrm{kPa}\,\mathrm{L}$. Wenn sich das Volumen auf $6\,\mathrm{L}$ ändert, ist der Druck

$$
p=\frac{360\,\mathrm{kPa}\,\mathrm{L}}{6\,\mathrm{L}}
=60\,\mathrm{kPa}.
$$

Ein Volumen von $2\,\mathrm{L}$ entspricht einem Druck von $180\,\mathrm{kPa}$. Der Übergang von $2$ zu $3\,\mathrm{L}$ Dies bedeutet eine Verringerung der Zahl der Fälle $60\,\mathrm{kPa}$. Der Übergang von $3$ zu $4\,\mathrm{L}$ Dies bedeutet eine Verringerung der Zahl der Fälle $30\,\mathrm{kPa}$. Die Volumenzunahme ist gleich, aber die Druckverringerung ist unterschiedlich. Die Steigung entlang dieses Abzweiges des Diagramms variiert daher, und das Modell gilt nur für positive Volumen.

::grafico{f="360/x" xmin=0 xmax=8 ymin=0 ymax=200 nomi="V,p" legenda="p=\dfrac{360}{V}" punti="2,180;3,120;6,60" segmenti="3,0,3,120;0,120,3,120;6,0,6,60;0,60,6,60" titolo="Druck p in Kilopascal und Volumen V in Litern. Beim Verdoppeln des Volumens von 3 auf 6 Liter halbiert sich der Druck."}
:::

:::esempio{titolo="Kinetische Energie und Quadrat der Geschwindigkeit"}
Ein Objekt der Masse $4\,\mathrm{kg}$ bewegt sich mit Geschwindigkeit $v=3\,\mathrm{m/s}$. Die kinetische Energie ist $E_c=\dfrac{1}{2}mv^2=18\,\mathrm{J}$. Wenn die Geschwindigkeit $6\,\mathrm{m/s}$ wird, dann

$$
\frac{E_{c,2}}{E_{c,1}}
=\frac{(6\,\mathrm{m/s})^2}{(3\,\mathrm{m/s})^2}
=4.
$$

Die endgültige Energie ist $72\,\mathrm{J}$. Die Masse ist in beiden Zuständen gleich, so dass der gemeinsame Faktor $\dfrac{1}{2}m$ im Verhältnis absagt. Nach hinten arbeiten, um die Energie bei fester Masse zu vervierfachen, müssen wir die Geschwindigkeit verdoppeln. Wir nehmen die positive Quadratwurzel, weil $v$ der Betrag der Geschwindigkeit bezeichnet.
:::

## Ein Modell aus Daten bestimmen

:::osservazione{#confronto-modelli titolo="Vier Prüfungen an einer Tabelle"}
Um eine Beziehung zu testen, berechnen Sie Mengen, die das Modell voraussagt, konstant sein. Für eine affine Beziehung müssen die Steigungen zwischen aufeinander folgenden Punktenpaaren gleich sein. Für einen direkten Anteil muss auch das Verhältnis der vertikalen zur horizontalen Koordinaten konstant sein. Für einen umgekehrten Anteil, überprüfen Sie die Produkte $xy$. Für eine quadratische Beziehung der Form $y=kx^2$ vergleichen Sie die Verhältnisse der vertikalen Koordinaten mit den Quadraten der horizontalen Koordinaten. Verwenden Sie konsistente Einheiten über Messungen hinweg, so dass die Ergebnisse vergleichbar sind.
:::

::::teorema{#allineamento titolo="Bedingung für die Kollinearität dreier Punkte"}
$P_1=(x_1,y_1)$, $P_2=(x_2,y_2)$ und $P_3=(x_3,y_3)$ sind drei Punkte mit $x_1<x_2<x_3$. Die drei Punkte liegen auf der gleichen Geraden, wenn und nur wenn
$$
\frac{y_2-y_1}{x_2-x_1}=\frac{y_3-y_2}{x_3-x_2}.
$$
Diese Bedingung rechtfertigt die Prüfung der Steigungen in einer Tabelle der Messungen. Zum Beispiel sind die Steigungen zwischen den aufeinander folgenden Paaren der Punkte $(0,1)$, $(2,5)$ und $(5,11)$ $\dfrac{4}{2}=2$ und $\dfrac{6}{3}=2$, also liegen die Punkte auf der Geraden $y=2x+1$.

:::dimostrazione
Die Idee ist, die Gerade durch die ersten beiden Punkte zu konstruieren und zu überprüfen, dass sie die dritte enthält.

Wenn die drei Punkte auf der Geraden $y=mx+q$ liegen, die die Steigung Formel auf die Paare $P_1,P_2$ und $P_2,P_3$ gibt $m$ in beiden Fällen, so dass die beiden Verhältnisse gleich sind.

Umgekehrt, $m$ sei der gemeinsame Wert der beiden Verhältnisse und $q=y_1-mx_1$. Das erste Verhältnis ergibt $y_2=y_1+m(x_2-x_1)=mx_2+q$, also liegt $P_2$ auf der Geraden $y=mx+q$. Das zweite Verhältnis ergibt $y_3=y_2+m(x_3-x_2)=mx_2+q+mx_3-mx_2=mx_3+q$, also liegt $P_3$ auch auf dieser Linie.
:::
::::

:::esempio{titolo="Eine Änderung der Abszisse, drei Antworten"}
Betrachten Sie drei dimensionslose Modelle. Alle drei geben $4$ bei $x=2$. Wenn der Eingang auf $x=4$ ansteigt, ergibt der direkte Anteil $y=2x$ $8$. Der umgekehrte Anteil $y=\dfrac{8}{x}$ ergibt $2$. Das quadratische Modell $y=x^2$ gibt $16$. Mit nur einem Datenpunkt kann jedes Modell die Daten anpassen, da sein Koeffizient von diesem Punkt aus bestimmt werden kann. Eine zweite Messung unterscheidet diese drei Kandidatenmodelle, weil ihre Vorhersagen unterschiedlich sind.

::grafico{f="2*x;8/x;x^2" xmin=0 xmax=5 ymin=0 ymax=20 nomi="x,y" punti="2,4;4,8;4,2;4,16" segmenti="2,0,2,4;4,0,4,16" titolo="Bei x = 2 stimmen drei Modelle überein. An den Ordinaten bei x = 4 unterscheidet man direkte, umgekehrte und quadratische Proportionalität."}
:::

:::esempio{titolo="Ein affines Gesetz aus ungleich langen Zeitintervallen"}
Der Flüssigkeitsstand in einem Behälter wird bei $t=1$, $3$ und $6\,\mathrm{s}$ gemessen. Die entsprechenden Level sind $7$, $11$ und $17\,\mathrm{cm}$. Das Niveau steigt im ersten Intervall um $4\,\mathrm{cm}$ und im zweiten um $6\,\mathrm{cm}$. Seit den Intervallen letzten $2$ und $3\,\mathrm{s}$ sind beide Verhältnisse gleich $2\,\mathrm{cm/s}$. Die Datenpunkte liegen auf einer Geraden. Der Achsenabschnitt ist $7\,\mathrm{cm}-(2\,\mathrm{cm/s})(1\,\mathrm{s})=5\,\mathrm{cm}$. Die Verhältnisse von Zeit zu Höhe sind jedoch unterschiedlich. Ein affines Modell mit der Anfangsstufe $5\,\mathrm{cm}$ passt zu den Daten.
:::

:::osservazione{titolo="Vereinbarkeit und Genauigkeit der Messungen"}
Bei experimentellen Daten können sich die Verhältnisse aufgrund der Messunsicherheit unterscheiden. Ein Vergleich muss die Genauigkeit der Messungen berücksichtigen. Zum Beispiel, zwei Steigungen geschätzt als $1{,}98$ und $2{,}02\,\mathrm{cm/s}$ sind mit einer gemeinsamen Steigung vereinbar, wenn jede eine Unsicherheit von $0{,}03\,\mathrm{cm/s}$. Die Intervalle $[1{,}95,2{,}01]$ und $[1{,}99,2{,}05]$ Sie haben gemeinsame Werte. Diese Vereinbarung betrifft die gemessenen Intervalle und das gewählte Modell. Eine Vorhersage außerhalb des beobachteten Bereichs erfordert die Annahme, dass die Beziehung auch dort hält.
:::

## Schnittpunkte und Schwellenwerte

:::definizione{#incroci titolo="Schnittpunkt zweier Graphen"}
Ein bestelltes Paar $(x,y)$ liegt auf den Graphen von $f$ und $g$, wenn $y=f(x)$ und $y=g(x)$. Wir finden daher die horizontale Koordinaten einer Kreuzung, indem wir $f(x)=g(x)$ auf der gemeinsamen Definitionsmenge lösen. Die Substitution des resultierenden Wertes in eine Formel gibt die vertikale Koordinaten. Wenn eine der Funktionen konstant ist, sagt uns der Schnittpunkt, wann die andere Menge diesen Wert erreicht.

Für zwei Linien $f(x)=m_1x+q_1$ und $g(x)=m_2x+q_2$ mit unterschiedlichen Steigungen entspricht die Gleichung $(m_1-m_2)x=q_2-q_1$. Es gibt genau eine algebraische Lösung. Der Punkt liegt auf beiden Modellgraphen, wenn seine horizontale Koordinaten zu beiden Definitionsmengen gehören.
:::

:::esempio{titolo="Zwei übereinstimmende Niveaus"}
Die Flüssigkeitsstände in zwei Behältern werden aus derselben Bezugshöhe gemessen. Im ersten Container steigt der Level nach $h_A(t)=2\,\mathrm{cm}+(2\,\mathrm{cm/min})t$. In der zweiten fällt es nach $h_B(t)=11\,\mathrm{cm}-(1\,\mathrm{cm/min})t$. Beide Formeln gelten für $0\le t\le5\,\mathrm{min}$. Um herauszufinden, wann die Level gleich sind, schreiben

$$
\begin{aligned}
2\,\mathrm{cm}+(2\,\mathrm{cm/min})t
  &=11\,\mathrm{cm}-(1\,\mathrm{cm/min})t,\\[6pt]
(3\,\mathrm{cm/min})t &=9\,\mathrm{cm},\\[6pt]
t&=3\,\mathrm{min}.
\end{aligned}
$$

Diese Zeit liegt im zulässigen Intervall. Es in beide Formeln zu ersetzen gibt $8\,\mathrm{cm}$. Vor dieser Zeit ist die zweite Ebene höher. Tatsächlich ist der Unterschied $h_B(t)-h_A(t)=9\,\mathrm{cm}-(3\,\mathrm{cm/min})t$ positiv für $t<3\,\mathrm{min}$ und negativ für $t>3\,\mathrm{min}$. Die Kreuzung markiert die Zeit, zu der die erste Ebene die zweite überwindet.

::grafico{f="2+2*x;11-x" xmin=0 xmax=5 ymin=0 ymax=14 nomi="t,h" legenda="h_A=2+2t;h_B=11-t" punti="0,2;0,11,pieno,11;3,8" segmenti="3,0,3,8;0,8,3,8" titolo="Pegel h in Zentimetern und Zeit t in Minuten. Die Geraden schneiden sich nach drei Minuten auf einer Höhe von acht Zentimetern."}
:::

:::osservazione{titolo="Parallele Geraden und Messungen in getrennten Intervallen"}
Wenn zwei Linien die gleiche Steigung haben, ist der Unterschied zwischen ihren vertikalen Koordinaten konstant. Wenn ihre Abhöre sich unterscheiden, ist dieser Unterschied ungleich Null, so dass die Linien nie aufeinandertreffen. Bei gleichem Achsenabschnitt fallen die Geraden zusammen. Die beiden Größen sind dann bei jedem Input in ihrer gemeinsamen Definitionsmenge gleich. Wenn die Modelle über disjunkt Intervalle, Gleichsetzung ihrer Formeln kann eine algebraische Lösung, obwohl es keine Zeit, zu dem beide Größen gemessen werden können.
:::

## Steigungen in Bewegungsdiagrammen

:::definizione{#moto titolo="Mittlere Geschwindigkeit und mittlere Beschleunigung"}
Bei geradliniger Bewegung ist die Position $s(t)$ eine vorzeichenbehaftete Koordinate, die relativ zu einem Ursprung und einer Wahl der positiven Richtung gemessen wird. Zwischen zwei mal $t_1<t_2$ ist die **durchschnittliche Geschwindigkeit** die durch die verstrichene Zeit geteilte Verschiebung. Auf einem Positions-Zeit-Diagramm ist es die Steigung der Sekantlinie durch die beiden Punkte. Ist die Geschwindigkeit $v(t)$ bekannt, so ist die **durchschnittliche Beschleunigung** die durch dieselbe Zeit geteilte Geschwindigkeitsänderung.

$$
v_m=\frac{s(t_2)-s(t_1)}{t_2-t_1},
\qquad
a_m=\frac{v(t_2)-v(t_1)}{t_2-t_1}.
$$

Mit Position in Metern und Zeit in Sekunden wird die Durchschnittsgeschwindigkeit im $\mathrm{m/s}$ gemessen. Mit Geschwindigkeit in $\mathrm{m/s}$ und Zeit in Sekunden wird die mittlere Beschleunigung in $\mathrm{m/s^2}$ gemessen. Die Menge auf der vertikalen Achse bestimmt, was die Steigung darstellt.
:::

:::esempio{titolo="Zwei Steigungen im selben Ort-Zeit-Gesetz"}
Die Position eines Objekts wird durch $s(t)=(1\,\mathrm{m/s^2})t^2$ zwischen $0$ und $4\,\mathrm{s}$ angegeben. In den Zeiten $0$, $2$ und $4\,\mathrm{s}$ sind die Positionen $0$, $4$ und $16\,\mathrm{m}$ wert. In den ersten zwei Sekunden beträgt die Durchschnittsgeschwindigkeit $\dfrac{4-0}{2-0}\,\mathrm{m/s}=2\,\mathrm{m/s}$. In den nächsten zwei Sekunden ist es $\dfrac{16-4}{4-2}\,\mathrm{m/s}=6\,\mathrm{m/s}$. Die verstrichenen Zeiten sind gleich und die Verschiebungen unterscheiden sich, so dass der Graph unterschiedliche durchschnittliche Steigungen über die beiden Intervalle aufweist. Die Versetzung beträgt über das gesamte Intervall $16\,\mathrm{m}$ und die verstrichene Zeit $4\,\mathrm{s}$. Die Durchschnittsgeschwindigkeit beträgt $4\,\mathrm{m/s}$.

::grafico{curve="t,t^2,0,4" legenda="s=t^2" xmin=0 xmax=4.8 ymin=0 ymax=20 nomi="t,s" punti="0,0;2,4;4,16" segmenti="0,0,2,4;2,4,4,16" titolo="Ort s in Metern und Zeit t in Sekunden. Die Sekanten der beiden Intervalle haben Steigungen von 2 und 6 Metern pro Sekunde."}
:::

:::osservazione{titolo="Vorzeichenbehaftete Geschwindigkeit und Beschleunigung"}
Eine negative Geschwindigkeit zeigt Bewegung gegenüber der gewählten positiven Richtung an. Eine positive mittlere Beschleunigung bedeutet, dass der signierte Wert der Geschwindigkeit über das Intervall steigt. Wenn sich die Geschwindigkeit von $-5$ auf $-1\,\mathrm{m/s}$ in $2\,\mathrm{s}$ ändert, ist die Änderung $+4\,\mathrm{m/s}$ und die mittlere Beschleunigung $2\,\mathrm{m/s^2}$. Da beide Geschwindigkeitswerte negativ sind, sinkt die Geschwindigkeit von $5$ auf $1\,\mathrm{m/s}$. Das Vorzeichen der Geschwindigkeit und das Vorzeichen seiner Veränderung beschreiben verschiedene Dinge, so dass sie gegenüber sein können.
:::

## Flächen im Geschwindigkeit-Zeit-Diagramm

:::definizione{#area titolo="Verschiebung und zurückgelegte Strecke"}
In der Geschwindigkeit-Zeit-Grafik ist die **Verschiebung** zwischen zwei Augenblicken der Bereich mit dem Vorzeichen zwischen dem Diagramm und der Achse der Zeit. Eine Region über der Achse trägt positiv und eine Region unter der Achse negativ bei. Die **zurückgelegte Entfernung** wird durch Addition der Beträge der Gebiete berechnet. Basis und Höhe der Figuren haben Zeit und Geschwindigkeit Einheiten. Ihr Produkt hat somit Längeneinheiten.

Für konstante Geschwindigkeit ist die Region ein Rechteck. Wenn die Geschwindigkeit linear variiert und die Anfangs- und Endwerte dasselbe Vorzeichen haben, ist die Verschiebung die verstrichene Zeit, multipliziert mit dem arithmetischen Mittel der beiden Geschwindigkeiten. Das ergibt sich aus der Formel für den Bereich eines Trapezes. Wenn der Graph die Achse durchquert, teilt er die Region zu der Zeit, als $v=0$ uns auch erlaubt, die zurückgelegte Distanz zu finden.
:::

::::teorema{#spostamento-lineare titolo="Verschiebung bei linear veränderlicher Geschwindigkeit"}
Wenn zwischen zwei mal $t_1<t_2$, die Geschwindigkeit linear von $v_1$ bis $v_2$ variiert, ist die Verschiebung
$$
\Delta s=\frac{v_1+v_2}{2}\,(t_2-t_1).
$$
Die Formel gilt für jede Kombination von Zeichen der beiden Geschwindigkeiten. Wenn $v_1$ und $v_2$ das gleiche Vorzeichen haben, kehrt das Objekt nicht in die Richtung zurück, und die zurückgelegte Strecke beträgt $|\Delta s|$. Beispielsweise führt eine Geschwindigkeit, die von $5$ auf $1\,\mathrm{m/s}$ in $3\,\mathrm{s}$ fällt, zu einer Verschiebung von $\dfrac{5+1}{2}\cdot 3\,\mathrm{m}=9\,\mathrm{m}$.

:::dimostrazione
Die Idee ist, den signierten Bereich zwischen dem Liniensegment und der Zeitachse zu berechnen. Es stellt sich $\Delta t=t_2-t_1$.

Wenn $v_1$ und $v_2$ sind größer oder gleich Null, die Region wird aus dem Höhenwinkel $v_1$ Hinzufügen, wenn $v_2>v_1$, oder entfernen, wenn $v_2<v_1$, das Dreieck der Höhe $|v_2-v_1|$, beide Grund $\Delta t$. In beiden Fällen gilt die Fläche
$$
v_1\Delta t+\frac{(v_2-v_1)\Delta t}{2}=\frac{v_1+v_2}{2}\,\Delta t.
$$
Sind beide kleiner oder gleich Null, so ist die Region die symmetrische Achse der Geschwindigkeiten $-v_1$ und $-v_2$, so dass sich der Bereich mit dem Vorzeichen nur ändert und die Formel gültig bleibt.

Wenn $v_1>0>v_2$, die Geschwindigkeit ist Null zu der Zeit $t_0$ für die $t_0-t_1=\dfrac{v_1}{v_1-v_2}\Delta t$, und folglich $t_2-t_0=\dfrac{-v_2}{v_1-v_2}\Delta t$. Die beiden Dreiecke haben die Bereiche $\dfrac{v_1(t_0-t_1)}{2}$ und $\dfrac{v_2(t_2-t_0)}{2}$ gekennzeichnet, so
$$
\Delta s=\frac{\Delta t}{2}\cdot\frac{v_1^2-v_2^2}{v_1-v_2}=\frac{v_1+v_2}{2}\,\Delta t,
$$
weil $v_1^2-v_2^2=(v_1-v_2)(v_1+v_2)$. Der Fall $v_1<0<v_2$ folgt auf dieselbe Weise.
:::
::::

:::esempio{titolo="Zwei durch eine Richtungsumkehr getrennte Bereiche"}
Die Geschwindigkeit sinkt linear von $4\,\mathrm{m/s}$ auf $-2\,\mathrm{m/s}$ zwischen $0$ und $6\,\mathrm{s}$. Die Steigung beträgt $-1\,\mathrm{m/s^2}$, also $v(t)=4\,\mathrm{m/s}-(1\,\mathrm{m/s^2})t$. Die Geschwindigkeit ist bei $t=4\,\mathrm{s}$ Null. Vor dieser Zeit ist die Region ein Dreieck der Basis $4\,\mathrm{s}$ und Höhe $4\,\mathrm{m/s}$. Nach der Null-Überquerung ist es ein Dreieck der Basis $2\,\mathrm{s}$ und geometrische Höhe $2\,\mathrm{m/s}$. Die nicht unterzeichneten Bereiche oberhalb und unterhalb der Achse um $S_+$ bzw. $S_-$ werden von uns als

$$
\begin{aligned}
S_+ &= \frac{(4\,\mathrm{s})(4\,\mathrm{m/s})}{2}=8\,\mathrm{m},\\[6pt]
S_- &= \frac{(2\,\mathrm{s})(2\,\mathrm{m/s})}{2}=2\,\mathrm{m},\\[6pt]
\Delta s &= S_+-S_-=6\,\mathrm{m},\\[6pt]
d &= S_++S_-=10\,\mathrm{m}.
\end{aligned}
$$

Wenn die Ausgangsposition $3\,\mathrm{m}$ ist, ist die Endposition $3\,\mathrm{m}+6\,\mathrm{m}=9\,\mathrm{m}$. Die Entfernung von $10\,\mathrm{m}$ beinhaltet Reisen in beide Richtungen.

::grafico{curve="t,4-t,0,6" legenda="v=4-t" xmin=-0.5 xmax=7 ymin=-3 ymax=5 nomi="t,v" punti="0,4;4,0;6,-2" area="4-x;0;0;4|0;4-x;4;6" segmenti="6,0,6,-2" titolo="Geschwindigkeit v in Metern pro Sekunde und Zeit t in Sekunden. Das Dreieck unter der Achse trägt mit negativem Vorzeichen zur Ortsänderung bei."}
:::

:::osservazione{titolo="Mittlere Geschwindigkeit aus der Fläche"}
Ist die Verschiebung bekannt, ergibt die Teilung durch die verstrichene Zeit die mittlere Geschwindigkeit. Das Beispiel beträgt $\dfrac{6\,\mathrm{m}}{6\,\mathrm{s}}=1\,\mathrm{m/s}$. Wenn die Geschwindigkeit über ein einzelnes Intervall linear variiert, entspricht die mittlere Geschwindigkeit dem arithmetischen Mittel der Geschwindigkeiten an den Endpunkten. Für ein Diagramm mit mehreren Strecken fügen Sie die Beiträge aus jeder Strecke hinzu und teilen Sie dann durch die Gesamtzeit. Wenn ein Objekt eine Geschwindigkeit von $2\,\mathrm{m/s}$ für $1\,\mathrm{s}$ und dann $6\,\mathrm{m/s}$ für $3\,\mathrm{s}$ behält, sind die entsprechenden Verschiebungen $2$ und $18\,\mathrm{m}$. Die Durchschnittsgeschwindigkeit beträgt daher $\dfrac{20\,\mathrm{m}}{4\,\mathrm{s}}=5\,\mathrm{m/s}$, weil das Objekt mehr Zeit bei der höheren Geschwindigkeit verbringt.
:::


:::esempio{titolo="Ein schräger Abschnitt mit anschließendem Halt"}
Ein Objekt hat Geschwindigkeit $6\,\mathrm{m/s}$ bei Zeit Null. Seine Geschwindigkeit sinkt linear und erreicht zum Zeitpunkt $4\,\mathrm{s}$ Null. Zwischen $4$ und $7\,\mathrm{s}$ bleibt das Objekt in Ruhe. Während es sich verlangsamt, ist die Verschiebung die Fläche des Dreiecks mit Basis $4\,\mathrm{s}$ und Höhe $6\,\mathrm{m/s}$. Während es in Ruhe ist, fällt das Diagramm mit der Achse zusammen und der Bereich ist Null. Wir bekommen daher

$$
\Delta s=\frac{(4\,\mathrm{s})(6\,\mathrm{m/s})}{2}=12\,\mathrm{m}.
$$

Die durchschnittliche Geschwindigkeit über die ersten vier Sekunden ist $3\,\mathrm{m/s}$. Im vollen Intervall ist es $\dfrac{12}{7}\,\mathrm{m/s}$. Die Werte unterscheiden sich, weil das Objekt nach vier Sekunden seine endgültige Position erreicht, aber der zweite Durchschnitt beinhaltet auch die Ruhezeit. Auf einem Positions-Zeit-Diagramm entspricht der Stop einem horizontalen Strecke an der Position, an der das Objekt angehalten wurde, was nicht Null sein kann.
:::

:::osservazione{titolo="Wegstrecke, Verschiebung und zwei Arten von Mittelwerten"}
Die zurückgelegte Strecke wird durch die verstrichene Zeit geteilt, was eine durchschnittliche Geschwindigkeit ergibt. Verdrängung geteilt durch verstrichene Zeit gibt signierte durchschnittliche Geschwindigkeit. Ein Objekt, das $5\,\mathrm{m}$ in eine Richtung reist und zu seinem Ausgangspunkt entlang derselben Linie zurückkehrt, reist eine Gesamtdistanz von $10\,\mathrm{m}$. Wenn es $4\,\mathrm{s}$ dauert, beträgt die durchschnittliche Geschwindigkeit $2{,}5\,\mathrm{m/s}$, während die durchschnittliche Geschwindigkeit Null ist. Die mittlere Geschwindigkeit entspricht dem Betrag der Durchschnittsgeschwindigkeit, wenn das Objekt in die gleiche Richtung fährt, wenn es sich bewegt.
:::


:::attenzione{titolo="Die Einheiten zeigen die Bedeutung einer Fläche"}
Auf einem Positions-Zeit-Diagramm hat die Fläche unter einer Kurve Maßeinheiten der Länge mal Zeit. Eine konstante Position von $3\,\mathrm{m}$ für $2\,\mathrm{s}$ gibt beispielsweise ein Rechteck von Fläche $6\,\mathrm{m}\,\mathrm{s}$. Das Objekt bleibt an der gleichen Position, so dass seine Verschiebung Null ist. Auf einem Geschwindigkeits-Zeit-Graph hat ein Rechteck mit Höhe $3\,\mathrm{m/s}$ und Basis $2\,\mathrm{s}$ eine Fläche $6\,\mathrm{m}$ und stellt eine Verschiebung dar. So können wir schon vor der Berechnung die Menge auf der vertikalen Achse nutzen, um festzustellen, was der Bereich darstellt.
:::

:::osservazione{titolo="Flächenprüfung mit der mittleren Geschwindigkeit"}
Bei einer Geschwindigkeit von $2$ bis $5\,\mathrm{m/s}$ bei $4\,\mathrm{s}$ beträgt die Verschiebung $8$ bis $20\,\mathrm{m}$. Dies liegt daran, dass die Region unter dem Graphen das Rechteck der Höhe $2\,\mathrm{m/s}$ enthält und im Rechteck der Höhe $5\,\mathrm{m/s}$ enthalten ist. Diese Prüfung gibt Grenzen auch wenn der Graph gebogen ist und die genaue Form der Region unbekannt ist.
:::
