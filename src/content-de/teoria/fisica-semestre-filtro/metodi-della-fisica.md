---
titolo: "Physikalische Methoden, Größen und Vektoren"
sommario: "Von Maßeinheiten zu Graphen. Umrechnungen, Schätzungen, Dimensionsprüfungen, Trigonometrie und Vektorrechnung zum Entwickeln und Prüfen physikalischer Überlegungen."
---
:::osservazione{#programma titolo="Maßgeblicher Lehrplan"}
Das Kapitel entwickelt Einheit 1 von [MUR-Programm für Physik 2026/2027](https://www.mur.gov.it/sites/default/files/2026-06/Syllabus_FISICA_%20finale%202026.pdf). Ein physikalisches Ergebnis braucht eine Zahl, eine Einheit und eine Bedeutung: Die folgenden Werkzeuge bewahren alle drei durch jeden Schritt.
:::
## 1. Eine Größe messen und eine Einheit wählen

:::esempio{titolo="Zahlenwert, Einheit und Größe"}
Eine Länge zu messen heißt, sie mit einer festgelegten Bezugslänge zu vergleichen, der Maßeinheit. Die Zahl „2,4“ allein beschreibt die Dicke einer Probe nicht eindeutig, denn sie lässt offen, ob Millimeter oder Zentimeter gemeint sind. Die Angabe $\ell=2{,}4\,\mathrm{cm}$ enthält drei Informationen. Die gemessene Größe ist $\ell$, der Zahlenwert ist $2{,}4$ und die Einheit ist der Zentimeter. In Metern beträgt dieselbe Länge $0{,}024\,\mathrm{m}$. Die Probe ist dieselbe geblieben. Mit der Einheit hat sich der Zahlenwert geändert.
:::

:::definizione{#grandezze titolo="Physikalische Größen und internationales Einheitensystem"}
Eine **Physikergröße** ist eine Eigenschaft eines Objekts oder Phänomens, das gemessen werden kann, d. h. eine Zahl und eine Einheit. Länge, Masse und Zeit sind physikalische Größen. Das **Internationale System** (SI) ist die weltweit verwendete Einheit. Es hat sieben Basiseinheiten.

| Grundgröße | Einheit | Symbol |
| --- | --- | --- |
| Länge | Meter | $\mathrm{m}$ |
| Masse | Kilogramm | $\mathrm{kg}$ |
| Zeit | Zweitens | $\mathrm{s}$ |
| Elektrischer Strom | ampere | $\mathrm{A}$ |
| Thermodynamische Temperatur | kelvin | $\mathrm{K}$ |
| Menge des Stoffes | Mol | $\mathrm{mol}$ |
| Helligkeit | Kerze | $\mathrm{cd}$ |

Alle anderen Einheiten werden durch Multiplikation und Division der Basiseinheiten ermittelt und werden **abgeleitete Einheiten** genannt. Geschwindigkeit ist eine Länge geteilt durch eine Zeit, so dass sie in $\mathrm{m/s}$ gemessen wird. Einige abgeleitete Einheiten haben einen eigenen Namen: das Newton für Kraft, $\mathrm{N}=\mathrm{kg\,m/s^2}$, das Joule für Energie, $\mathrm{J}=\mathrm{N\,m}$ und der Pascal für Druck, $\mathrm{Pa}=\mathrm{N/m^2}$.
:::

:::osservazione{titolo="Definition, Messung und Bedeutung der Symbole"}
Jede Messung hat eine **Unsicherheit**, die vom Instrument abhängt. Eine Stoppuhr, die tausendstel Sekunden zeigt, von Hand bedient, misst nicht mit einer Genauigkeit von tausendsteln, weil die Reaktionszeit der Person, die sie operiert, etwa zwei Zehntelsekunde beträgt. Die Anzahl der angezeigten Ziffern und die Qualität der Messung sind daher zwei verschiedene Dinge.

Drei Punkte über Symbole und Mengen.

- Kapital und Kleinbuchstaben haben unterschiedliche Bedeutungen. Das Symbol $\mathrm{m}$ bezeichnet den Meter und auch das Präfix Milli, während $\mathrm{M}$ die Präfixmega bezeichnet.
- Die Basiseinheit der Masse ist das Kilogramm und nicht das Gramm.
- Masse und Gewicht sind unterschiedliche Mengen. Masse ist die Masse in einem Körper und wird in Kilogramm gemessen. Gewicht ist die Kraft, mit der die Erde den Körper anzieht und in Newton gemessen wird.
:::

## 2. Umrechnungen, wissenschaftliche Schreibweise und Abschätzungen
:::definizione{#conversioni titolo="Einheiten wechseln, ohne die Größe zu ändern"}
Um die Einheiten zu ändern, wird die Menge mit einem **Conversion-Faktor** multipliziert, d.h. einem Bruchteil mit dem gleichen Betrag, der in zwei verschiedenen Einheiten im Zähler und im Nenner geschrieben ist. Der Bruch $\dfrac{1000\,\mathrm{m}}{1\,\mathrm{km}}$ entspricht 1, weil 1000 Meter und 1 Kilometer die gleiche Länge haben. Die Multiplikation um 1 ändert die Menge nicht. $108\,\mathrm{km/h}$ in Meter pro Sekunde zu verwandeln erfordert zwei Faktoren, einen für die Länge und einen für die Zeit.
$$
108\,\dfrac{\mathrm{km}}{\mathrm{h}}
\dfrac{1000\,\mathrm{m}}{1\,\mathrm{km}}
\dfrac{1\,\mathrm{h}}{3600\,\mathrm{s}}
=30\,\mathrm{m/s}.
$$
Der Faktor wird so geschrieben, dass die zu entfernende Einheit absagt. Kilometer sind im Zähler des Datums, so dass sie in den Nenner des Faktors gehen. Stunden sind im Nenner des Datums, so dass sie in den Zähler des Faktors gehen. Die Messwerte bleiben oben und Sekunden darunter, und die Berechnung ist $\dfrac{108\cdot1000}{3600}=30$.
:::

:::esempio{titolo="Einheitenvorsätze, Potenzen und Volumenströme"}
Ein **vorgestellt** vor einer Einheit multipliziert ihn mit einer Leistung von zehn. Die häufigsten sind Kilo (k, $10^3$), Centi (c, $10^{-2}$), Milli (m, $10^{-3}$), Mikro (μ, $10^{-6}$) und Nano (n, $10^{-9}$). Wenn eine Einheit mit einem Präfix zu einer Potenz erhoben wird, wird auch das Präfix zur Macht erhoben. Ein Quadratzentimeter ist die Fläche eines Quadrats von Seite $1\,\mathrm{cm}=10^{-2}\,\mathrm{m}$, also:
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm{m})^2=10^{-4}\,\mathrm{m^2},\qquad
1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}.
$$
Der Liter wird für Volumen von Flüssigkeiten verwendet. Ein Liter ist ein Kubikdezimeter, das heißt $10^{-3}\,\mathrm{m^3}$, und ein Milliliter ist ein Kubikzentimeter. Ein **portiert** ist ein Volumen, das durch eine Zeit geteilt wird, also zwei Umwandlungen erfordert. Für $4{,}8\,\mathrm{L/min}$ ersetzt es $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$ und $1\,\mathrm{min}=60\,\mathrm{s}$ und erhält $\dfrac{4{,}8\cdot10^{-3}\,\mathrm{m^3}}{60\,\mathrm{s}}=8{,}0\cdot10^{-5}\,\mathrm{m^3/s}$.
:::

![Ein Würfel mit einer Kantenlänge von einem Zentimeter hat ein Volumen von einem Millionstel Kubikmeter.](/figure/fisica-semestre-filtro/metodi-della-fisica/volume-it.svg)

:::osservazione{titolo="Eine Dichte umrechnen"}
Die **Dichte** ist die Masse geteilt durch das Volumen. Daher müssen wir beide Einheiten umrechnen. Für $1{,}05\,\mathrm{g/cm^3}$ setzen wir $1\,\mathrm{g}=10^{-3}\,\mathrm{kg}$ und $1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}$ ein. Wir erhalten $1{,}05\cdot\dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}=1{,}05\cdot10^{3}\,\mathrm{kg/m^3}=1050\,\mathrm{kg/m^3}$. Der Zahlenwert wird tausendmal so groß, weil ein Kubikmeter eine Million Kubikzentimeter und ein Kilogramm tausend Gramm enthält.
:::

:::definizione{#notazione titolo="Wissenschaftliche Schreibweise und Größenordnung"}
Die **wissenschaftliche Anmerkung** schreibt eine Zahl als Produkt $a\cdot10^n$, wobei $a$ zwischen 1 und 10 ($1\le a<10$) und $n$ eine ganze Zahl ist. Die Zahl $0{,}00012$ zum Beispiel wird $1{,}2\cdot10^{-4}$ geschrieben. Es dient dazu, sehr große oder sehr kleine Zahlen in kleinen Raum zu schreiben und schneller zu berechnen. In einem Produkt werden die Zahlen $a$ multipliziert und die Exponenten hinzugefügt. In einer Summe werden die beiden Terme zuerst auf die gleiche Leistung von zehn gebracht.
$$
(3\cdot10^{-6})(4\cdot10^3)=1{,}2\cdot10^{-2},\qquad
3\cdot10^{-6}+4\cdot10^{-5}=4{,}3\cdot10^{-5}.
$$
Im zweiten Konto $3\cdot10^{-6}$ wurde es wie $0{,}3\cdot10^{-5}$, und $0{,}3+4=4{,}3$ neu geschrieben.

Die **Größenordnung** einer Zahl ist die Leistung von zehn, die ihr am nächsten liegt. Um es zu finden, ist die Nummer als $a\cdot10^n$ geschrieben. Wenn $a$ ist kleiner als $\sqrt{10}\simeq3{,}16$ die Größenordnung ist $10^n$, sonst ist es $10^{n+1}$. Die Schwelle beträgt $\sqrt{10}$, weil es die Zahl liegt auf halbem Weg zwischen 1 und 10, wenn man durch Multiplikation: $1\cdot\sqrt{10}=\sqrt{10}$ und $\sqrt{10}\cdot\sqrt{10}=10$. Einige Texte verwenden 5 als Schwelle, so dass in Übungen das Kriterium angegeben wird.
:::
![Der Schwellenwert zwischen zwei Größenreihen ist ihr geometrisches Mittel, nicht das arithmetische Mittel.](/figure/fisica-semestre-filtro/metodi-della-fisica/orders-it.svg)

:::osservazione{titolo="Abschätzungen und signifikante Stellen"}
Die Länge $6\cdot10^{-6}\,\mathrm{m}$ hat eine Größe von $10^{-5}\,\mathrm{m}$, weil $6>3{,}16$. Die Länge $2\cdot10^{-6}\,\mathrm{m}$ hat eine Größe von $10^{-6}\,\mathrm{m}$, weil $2<3{,}16$. Die Schätzung der Größenordnung eines Ergebnisses vor der Berechnung ermöglicht es, einen Fehler des Faktors tausend, wie eine vergessene Umwandlung zu erkennen.

Die **signifikanten Stellen** eines Datums sind die mit Sicherheit bekannten Ziffern plus die erste unsichere. Die Daten $2{,}40\,\mathrm{g}$ Sie hat drei, die Zahl $0{,}050\,\mathrm{g}$ Sie hat zwei, weil die Anfangsnarben nur die Position des Kommas angeben. Das Ergebnis einer Multiplikation oder einer Teilung wird mit so vielen signifikanten Stellen wie dem Datum geschrieben, das am wenigsten hat. In Zwischenschritten wird eine zusätzliche Ziffer gehalten und das Runden erfolgt nur am Ende.
:::

:::esempio{titolo="Ein Einheitenwechsel verbessert die Messung nicht"}
Eine Waage gibt $m=(2{,}40\pm0{,}05)\,\mathrm{g}$. Die Zahl nach dem Vorzeichen $\pm$ ist die**absolute Unsicherheit**, und Schreiben bedeutet, dass die Masse zwischen $2{,}35\,\mathrm{g}$ und $2{,}45\,\mathrm{g}$. Um auf Kilogramm zu wechseln, werden sowohl der Wert als auch die Unsicherheit mit $10^{-3}$ multipliziert.
$$
m=(2{,}40\cdot10^{-3}\pm5\cdot10^{-5})\,\mathrm{kg}.
$$
Die **Relative Unsicherheit** das Verhältnis zwischen Unsicherheit und Wert; $\dfrac{0{,}05}{2{,}40}\simeq0{,}021$, d.h. um die 2%. Es ist in beiden Einheiten dasselbe, weil Zähler und Nenner mit demselben Faktor multipliziert wurden. Wechseleinheiten machen daher keine Messung präziser. Um zwei Messungen in verschiedenen Einheiten zu vergleichen, werden sowohl die Werte als auch die Unsicherheiten auf dieselbe Einheit gebracht.
:::

## 3. Formeln vor dem Einsetzen der Zahlen auf ihre Dimensionen prüfen

:::osservazione{titolo="Dimension und Einheit unterscheiden"}
Die **Dimension** einer Menge gibt an, welche Art von Menge es ist, unabhängig von der gewählten Einheit. Eine Entfernung in Metern und eine in Kilometern hat unterschiedliche Einheiten und die gleiche Dimension, Länge. Die Grundmaße der Mechanik sind drei und sind mit den Buchstaben $M$ (Masse), $L$ (Länge) und $T$ (Zeit) geschrieben. Die Dimension einer Menge wird durch das Setzen seines Symbols in eckige Klammern geschrieben. Eine Geschwindigkeit ist eine Länge, die durch eine Zeit geteilt wird, also $[v]=LT^{-1}$.
:::

:::osservazione{#dimensioni titolo="Dimensionshomogenität"}
Eine physikalische Formel ist nur dann richtig, wenn sie **homogen** ist, d.h. wenn sie zwei Bedingungen erfüllt: Die beiden Seiten der Gleichheit haben die gleiche Dimension, und alle Terme einer Summe haben die gleiche Dimension. Eine Länge und eine Zeit hinzuzufügen hat keine Bedeutung. Die Kontrolle erfolgt durch Ersetzen jeder Menge durch ihre Dimension. Die Dichte $\rho$ ist eine Masse, die durch ein Volumen geteilt wird, also $[\rho]=ML^{-3}$ und der Druck $p$ ist eine Kraft, die durch einen Bereich geteilt wird, also $[p]=ML^{-1}T^{-2}$. Das Produkt $\rho v^2$ hat die Dimension eines Drucks:
$$
[v]=LT^{-1},\qquad [a]=LT^{-2},\qquad
[\rho v^2]=(ML^{-3})(L^2T^{-2})=ML^{-1}T^{-2}=[p].
$$
Die Überprüfung zeigt Fehler. In der Formel $x=v_0t+at$ hat der Begriff $v_0t$ die Dimension $LT^{-1}\cdot T=L$, d.h. er ist eine Länge. Der Begriff $at$ hat die Dimension $LT^{-2}\cdot T=LT^{-1}$, also eine Geschwindigkeit. Die beiden Terme haben unterschiedliche Dimensionen, daher ist die Formel falsch. Mit $at^2$ anstelle von $at$ hat der zweite Begriff die Dimension $LT^{-2}\cdot T^2=L$ und die Formel ist homogen.
:::

:::osservazione{titolo="Grenzen der Dimensionsprüfung"}
Eine homogene Formel ist nicht unbedingt korrekt, da die Abmessungen keine numerischen Koeffizienten sehen. Die Formeln $x=v_0t+at^2$ und $x=v_0t+\dfrac{at^2}{2}$ sind beide homogen, und nur die zweite beschreibt Bewegung mit konstanter Beschleunigung. Die Dimensionskontrolle erlaubt daher, eine falsche Formel zu entwerfen und beweist nicht, dass eine Formel richtig ist.

Die gleiche Methode gibt die Einheit einer Konstante. Wenn eine Kraft proportional zur Geschwindigkeit ist, $F=bv$, wird die Konstante isoliert, $b=\dfrac Fv$ und man erhält $[b]=\dfrac{MLT^{-2}}{LT^{-1}}=MT^{-1}$. Die Einheit von $b$ ist daher $\mathrm{kg/s}$.

Das Argument eines Exponentialen, eines Logarithmus oder einer trigonometrischen Funktion ist immer eine reine Zahl, d.h. dimensionslos. In der Funktion $\exp\!\left(-\dfrac{t}{\tau}\right)$ wird die Zeit $t$ durch eine andere Zeit $\tau$ geteilt, und das Verhältnis ist eine reine Zahl. In Sinus und Kosinus ist das Argument ein Winkel, und man muss wissen, ob die Formel es in Grad oder in Radiant erfordert.
:::

:::esempio{titolo="Exponenten bestimmen, ohne einen Koeffizienten zu erfinden"}
Die Abmessungen ermöglichen es auch, die Form einer Formel zu finden. Man will wissen, wie die Schwingungszeit $t_c$ eines Pendels von seiner Länge $\ell$ und von der Erdbeschleunigung $g$ abhängt. Man nimmt an, dass $t_c=C\,\ell^\alpha g^\beta$, mit $C$ eine reine Zahl und $\alpha$, $\beta$ Exponenten zu finden sind. Die Dimension $\ell^\alpha g^\beta$ ist $L^\alpha\cdot(LT^{-2})^\beta=L^{\alpha+\beta}T^{-2\beta}$. Es muss gleich einer Zeit, $T$, d.h. $L^0T^1$ sein. Die Exponenten von $L$ und $T$ werden gleichgesetzt:
$$
\alpha+\beta=0,\qquad-2\beta=1,
\qquad\alpha=\dfrac12,\quad\beta=-\dfrac12.
$$
Die Formel ist daher $t_c=C\sqrt{\dfrac\ell g}$. Ein Pendel viermal länger hat die doppelte Schwingungszeit, weil $\sqrt4=2$. Der Wert $C$ kann nicht aus Abmessungen gewonnen werden. Es wird aus den Gesetzen der Mechanik, die für kleine Schwingungen geben $C=2\pi$, oder aus einer Messung. Das Ergebnis hält auch nur, wenn die Zeit allein von $\ell$ und $g$ abhängt.
:::

## 4. Extensive und intensive Größen in Teilsystemen
:::definizione{#estensive-intensive titolo="Wie sich eine Größe beim Teilen einer Probe ändert"}
Die Mengen, die eine Materieprobe beschreiben, fallen in zwei Arten, je nachdem, was passiert, wenn eine größere Menge desselben Materials berücksichtigt wird.

- Eine **umfangreiche** Menge hängt von der Menge der Materie ab. Wenn zwei Proben verbunden werden, addieren sich ihre Werte. Masse, Volumen und Energie sind umfangreich.
- Eine **intensive** Menge hängt nicht von der Menge der Materie ab. Temperatur, Druck und Dichte sind intensiv. Ein Glas Wasser und ein Schwimmbad bei gleicher Temperatur haben unterschiedliche Massen und die gleiche Temperatur.
:::

:::esempio{titolo="Eine homogene Probe teilen"}
Ein homogener Block von Masse $m$ und Volumen $V$ wird in vier gleiche Teile geschnitten. Jedes Teil hat Masse $\dfrac m4$ und Volumen $\dfrac V4$, so dass Masse und Volumen umfangreich sind. Die Dichte jedes Teils ist $\rho=\dfrac{\dfrac m4}{\dfrac V4}=\dfrac mV$, gleich der des gesamten Blocks, also ist die Dichte intensiv. Der Faktor 4 erscheint im Zähler und dem Nenner und löscht ab. Aus demselben Grund ist das Verhältnis von zwei umfangreichen Mengen immer eine intensive Menge.
:::

![Für ein und dasselbe homogenes Material Masse und Volumen erhöhen sich zusammen, wobei die gleiche Steigung wie die Dichte beibehalten wird.](/figure/fisica-semestre-filtro/metodi-della-fisica/density-it.svg)

:::osservazione{titolo="Zustand des Materials und Mischung"}
Wenn zwei gleiche Proben bei gleicher Temperatur verbunden werden, verdoppelt sich die Masse und die Temperatur bleibt gleich. Wenn zwei Proben bei unterschiedlichen Temperaturen miteinander verbunden werden, ist die Endtemperatur intermediär und wird mit einer Energiebilanz berechnet, die in der Thermodynamik-Einheit beschrieben wird. Eine intensive Menge ist daher eine Menge, die nicht von der Menge abhängt, und ihr Wert ändert sich immer noch, wenn sich der Zustand des Systems ändert.

Die Dichte eines Gemisches wird berechnet, indem die Gesamtmasse durch das Gesamtvolumen geteilt wird. So werden $100\,\mathrm{g}$ einer Flüssigkeit mit Volumen $100\,\mathrm{cm^3}$ mit $80\,\mathrm{g}$ einer anderen Flüssigkeit mit Volumen $100\,\mathrm{cm^3}$ vermischt. Wenn die Volumen addieren, beträgt die Dichte der Mischung $\dfrac{180\,\mathrm{g}}{200\,\mathrm{cm^3}}=0{,}90\,\mathrm{g/cm^3}$. In diesem Fall fällt es nur deshalb mit dem Mittel der beiden Dichten zusammen, weil die beiden Bände gleich sind. Bei einigen Flüssigkeitenpaaren, wie Wasser und Alkohol, ist das Volumen der Mischung etwas geringer als die Summe der Volumen. In Übungen werden die Bände addiert, und diese Annahme ist angegeben.
:::

## 5. Formeln umstellen, Steigungen und Flächen bestimmen
:::osservazione{#grafici titolo="Eine physikalische Beziehung muss mit den Einheiten vereinbar sein"}
Eine **inverse Formel** wird durch die Isolierung einer anderen Menge derselben Formel gewonnen. Die Dichte $\rho=\dfrac mV$ ergibt sich aus der Multiplikation der beiden Mitglieder mit $V$, das heißt $m=\rho V$, und dann die Volumenverteilung durch $\rho$, das heißt $V=\dfrac m\rho$. Die Menge wird zunächst mit Buchstaben isoliert und Zahlen werden nur am Ende ersetzt, mit einander konsistenten Einheiten.

Viele physikalische Gesetze haben die Form $y=kx+b$, deren Graph eine Gerade ist. Die Zahl $k$ ist die **slope** und zeigt an, wie viel $y$ sich ändert, wenn $x$ um eine Einheit zunimmt. Es wird aus zwei Punkten der Geraden mit $k=\dfrac{\Delta y}{\Delta x}$ berechnet, wobei das Symbol $\Delta$ eine Differenz zwischen dem endgültigen und dem ursprünglichen Wert bezeichnet. Die Zahl $b$ ist das **Intercept**, das heißt der Wert von $y$, wenn $x=0$.
:::

:::esempio{titolo="Größen- und Zahlenwertgleichungen"}
Ein Punkt bewegt sich nach dem Gesetz $x(t)=(2\,\mathrm{m/s})\,t+1\,\mathrm{m}$. Die Steigung ist $2\,\mathrm{m/s}$ und ist die Geschwindigkeit. Der Abfang ist $1\,\mathrm{m}$ und ist die Position zum Zeitpunkt $t=0$. Nach $1\,\mathrm{s}$ ist die Position $3\,\mathrm{m}$ und nach $2\,\mathrm{s}$ $5\,\mathrm{m}$. Die Zeit hat sich verdoppelt und die Position hat sich nicht, so $x$ und $t$ sind nicht direkt proportional. Zwei Größen sind **direkt proportional** nur, wenn die Gerade durch den Ursprung geht, d.h. wenn $b=0$. Die Koeffizienten des Gesetzes haben eine Einheit, die geschrieben werden muss: die Form $x=2t+1$ ohne Einheiten sagt nicht, ob die Zeiten in Sekunden oder Minuten sind.
:::

![Zwei Punkte der geraden Position-Zeit bestimmen eine Abweichung von sechs Metern in drei Sekunden; der Schnitt ist ein Meter.](/figure/fisica-semestre-filtro/metodi-della-fisica/position-it.svg)

:::osservazione{titolo="Steigung und Fläche unterscheiden"}
Zwei verschiedene Informationen werden aus einem Graphen, der Steigung und dem Bereich gelesen.

Die **slope** wird mit den Unterschieden zwischen zwei Punkten, $\dfrac{\Delta y}{\Delta x}$, und nicht mit dem Verhältnis $\dfrac yx$ der Koordinaten eines einzelnen Punktes berechnet. In der vorhergehenden Abbildung geben die Punkte $(0\,\mathrm{s};1\,\mathrm{m})$ und $(3\,\mathrm{s};7\,\mathrm{m})$ $\dfrac{7-1}{3-0}=2\,\mathrm{m/s}$ an. Wenn der Graph eine Kurve ist, gibt das Verhältnis der Unterschiede die durchschnittliche Steigung über das Intervall an, und die Steigung an einem Punkt ist das der Tangente an diesem Punkt.

Das **-Bereich** zwischen der Graphen- und der Horizontalachse hat als Einheit das Produkt der Einheiten der beiden Achsen. In einem Geschwindigkeits-Zeit-Graph hat die Steigung Einheit $\dfrac{\mathrm{m/s}}{\mathrm{s}}=\mathrm{m/s^2}$ und ist die Beschleunigung. Das Gebiet hat Einheit $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$ und ist der Verdrängung. Es wird mit Rechtecken berechnet, wo die Geschwindigkeit konstant ist und mit Dreiecken oder Trapez, wo sie linear variiert. Ein Bereich unterhalb der Zeitachse entspricht einer negativen Geschwindigkeit und wird mit einem Minuszeichen gezählt.
:::

![Eine positive Geschwindigkeit für zwei Sekunden und negativ in den beiden folgenden gibt Flächen mit dem entgegengesetzten Vorzeichen.](/figure/fisica-semestre-filtro/metodi-della-fisica/signed-area-it.svg)

:::esempio{titolo="Verschiebung, Wegstrecke und Dauer"}
Ein Punkt bewegt sich bei $3\,\mathrm{m/s}$ für $2\,\mathrm{s}$ und dann bei $-1\,\mathrm{m/s}$ für weitere $2\,\mathrm{s}$, das heißt, er geht zurück. Die beiden Gebiete sind $3\cdot2=6\,\mathrm{m}$ und $-1\cdot2=-2\,\mathrm{m}$. Die **Verlagerung** ist die Summe mit Zeichen, $6\,\mathrm{m}-2\,\mathrm{m}=4\,\mathrm{m}$ und zeigt an, wie weit der Punkt von Anfang an ist. Die **zurückgelegte Strecke** ist die Summe ohne Schilder, $6\,\mathrm{m}+2\,\mathrm{m}=8\,\mathrm{m}$. Die mittlere Geschwindigkeit ist die Verschiebung geteilt durch die Gesamtzeit, $\dfrac{4\,\mathrm{m}}{4\,\mathrm{s}}=1\,\mathrm{m/s}$.
:::

:::esempio{titolo="Die geometrische Bedeutung bleibt beim Umkehren des Potenzierens erhalten"}
Das Volumen einer Kugel von Radius $r$ ist $V=\dfrac43\pi r^3$. Um den Radius aus dem Volumen zu finden, wird $r^3$ zuerst isoliert, indem beide Seiten mit 3 multipliziert und durch $4\pi$ geteilt werden und dann die Würfelwurzel genommen wird.
$$
r^3=\dfrac{3V}{4\pi},\qquad r=\sqrt[3]{\dfrac{3V}{4\pi}}.
$$
Die Dimensionskontrolle bestätigt das Ergebnis. Die Kubikwurzel aus einem Volumen der Dimension $L^3$ hat die Dimension einer Länge, also $L$. Da das Volumen proportional zur dritten Potenz des Radius ist, wächst es bei Verdopplung des Radius auf das $2^3=8$-Fache. Halbiert man den Radius, sinkt das Volumen auf ein Achtel. Eine Vergrößerung des Radius um 10 % erhöht das Volumen um rund 33 %, denn $1{,}1^3\simeq1{,}33$.
:::

## 6. Winkel und trigonometrische Funktionen
:::definizione{#trigonometria titolo="Sinus, Kosinus, Tangens und Bogenmaß"}
In einem rechtwinkligen Dreieck wird einer der beiden Akutwinkel, $\theta$, berücksichtigt. Die Seite, die dem rechten Winkel zugewandt ist, ist die Hypotenuse. Von den anderen beiden Seiten ist eine Seite $\theta$ (gegenüber der Seite) und die andere Seite $\theta$ (neben der Seite). Es werden drei Verhältnisse definiert.

- Der **Sinus** ist die gegenüberliegende Seite, geteilt durch die Hypotenuse.
- Der **Kosinus** ist die angrenzende Seite, die durch die Hypotenuse geteilt wird.
- Der **Tangent** ist die gegenüberliegende Seite, die durch die angrenzende Seite geteilt wird.

Bei Winkeln größer als $90^\circ$ wird der **Einheitskreis** verwendet, d.h. der Kreis des Radius 1 zentriert am Ursprung. Der Winkel $\theta$ wird von der positiven $x$ Halbachse gegen den Uhrzeigersinn gemessen. Der Punkt des Kreises, der $\theta$ entspricht, hat $\cos\theta$ als Abszisse und $\sin\theta$ als Ordinate. Zwei Beziehungen halten.
$$
\sin^2\theta+\cos^2\theta=1,\qquad
\tan\theta=\dfrac{\sin\theta}{\cos\theta}\quad(\cos\theta\ne0).
$$
Winkel werden in Grad oder in **radians** gemessen. Die Messung in Radianten ist die Länge $s$ des Bogens, geteilt durch den Radius $r$, d.h. $\theta=\dfrac sr$. Der gesamte Umfang ist $2\pi r$ lang, also entspricht eine volle Kurve $\dfrac{2\pi r}{r}=2\pi\,\mathrm{rad}$, was $360^\circ$ entspricht.
:::
![Einheitskreis mit einem Winkel von hundertzwanzig Grad. Der Kosinus ist negativ und der Sinus positiv.](/figure/fisica-semestre-filtro/metodi-della-fisica/circle-it.svg)

:::osservazione{titolo="Winkel umrechnen und Vorzeichen prüfen"}
Da $360^\circ=2\pi\,\mathrm{rad}$, um von Grad zu Radiant zu gehen, multipliziert man um $\dfrac{\pi}{180}$, und für die Rückseite multipliziert man um $\dfrac{180}{\pi}$. Zum Beispiel $60^\circ=60\cdot\dfrac{\pi}{180}=\dfrac{\pi}{3}\,\mathrm{rad}$. Der Radiant ist ein Verhältnis von zwei Längen, also ist er eine reine Zahl. Der Rechner hat zwei Modi, Grad und Radiant, und der eine Satz muss dem eingegebenen Datum entsprechen.

Die zu merkenden Werte sind die folgenden.

| Winkel | Sinus | Kosinus |
| --- | --- | --- |
| $30^\circ$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ |
| $45^\circ$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ |
| $60^\circ$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ |

Das Vorzeichen von Sinus und Kosinus hängt vom Quadranten ab, in den der Winkel fällt, weil sie die Koordinaten eines Punktes sind. Zwischen $90^\circ$ und $180^\circ$ hat der Punkt negative Abschissa und positive Ordination, so dass der Kosinus negativ und der Sinus positiv ist, wie in der Abbildung. Zwischen $180^\circ$ und $270^\circ$ sind beide negativ. Die Tangente hat den gleichen Wert für zwei Winkel, die sich um $180^\circ$ unterscheiden. Wenn ein Winkel von seiner Tangente gefunden wird, wird der Quadrant daher von den Zeichen von Sinus und Kosinus überprüft.
:::

## 7. Vektoren, Komponenten und Addition
:::definizione{#componenti titolo="Skalare und Vektoren beschreiben unterschiedliche Informationen"}
Die physikalischen Größen sind von zwei Arten.

- Ein **Skalieren** wird vollständig durch eine Zahl mit seiner Einheit beschrieben. Masse, Zeit und Temperatur sind Skalar.
- Ein **Vektor** wird durch drei Informationen beschrieben: das **Modul**, d. h. die Intensität, die **Richtung**, d. h. die Linie, auf der er wirkt, und das **Verso**, d. h. einer der beiden Richtungen entlang der Geraden. Verschiebung, Geschwindigkeit und Kraft sind Vektoren. Es wird als Pfeil gezeichnet und als ein Buchstabe mit einem Pfeil oben geschrieben, $\vec a$. Seine Größe wird durch $a$ bezeichnet.

Die Aussage, dass eine Kraft von $10\,\mathrm{N}$ auf einen Körper wirkt, reicht nicht aus, weil die Wirkung davon abhängt, wo die Kraft hinweist.

Für Berechnungen wird ein Vektor in **Komponenten** entlang zwei senkrechter Achsen, $x$ und $y$, aufgelöst. Die Komponente $a_x$ ist die Projektion des Vektors auf die $x$ Achse und die Komponente $a_y$ die Projektion auf die $y$ Achse. Wenn $\theta$ der Winkel zwischen Vektor und positiver $x$ Halbachse ist, gemessen gegen den Uhrzeigersinn, ist der Vektor die Hypotenuse eines rechtwinkligen Dreiecks, dessen andere zwei Seiten die Komponenten sind. Daher:
$$
a_x=a\cos\theta,\qquad a_y=a\sin\theta,\qquad
a=\sqrt{a_x^2+a_y^2}.
$$
Die dritte Formel ist Pythagoras' Satz. Ein Vektor vom Betrag $10\,\mathrm{N}$ mit $\theta=30^\circ$, zum Beispiel, hat Komponenten $a_x=10\cdot\dfrac{\sqrt3}{2}\simeq8{,}7\,\mathrm{N}$ und $a_y=10\cdot\dfrac12=5{,}0\,\mathrm{N}$. Die Komponenten haben die gleiche Einheit wie der Vektor. Eine Komponente ist negativ, wenn der Vektor im negativen Richtungssinn dieser Achse zeigt. Die Größe ist immer positiv oder Null.
:::

:::osservazione{titolo="Wahl der Achsen"}
Die Formeln mit Cosin für $x$ und Sinus für $y$ halten, wenn der Winkel von der $x$-Achse gemessen wird. Wenn das Problem den Winkel relativ zur $y$ Achse ergibt, werden die Rollen getauscht: Die $y$ Komponente ist die Seite neben dem Winkel und wird mit dem Kosinus erhalten, die $x$ Komponente ist die gegenüberliegende Seite und wird mit dem Sinus erhalten. Eine Zeichnung zeigt, welche der beiden Fälle zutrifft. Wenn die Achsen gedreht werden, ändern sich die Komponenten, während der Vektor und seine Größe gleich bleiben.
:::

:::definizione{#operazioni-vettori titolo="Addition, Subtraktion und Multiplikation mit einem Skalar"}
Zwei Vektoren derselben Menge, zum Beispiel zwei Kräfte, werden durch Hinzufügen der Komponenten entlang der gleichen Achse hinzugefügt. Die Differenz wird in der gleichen Weise berechnet, mit einem Minuszeichen.
$$
(\vec{a}\pm\vec{b})_x=a_x\pm b_x,\qquad
(\vec{a}\pm\vec{b})_y=a_y\pm b_y.
$$
Grafisch bildet man die Summe durch **Aneinanderreihen der Vektoren**. Man zeichnet den ersten Vektor und setzt den zweiten an dessen Spitze an. Der Summenvektor, auch **Resultierende** genannt, verläuft vom Anfangspunkt des ersten Vektors bis zur Spitze des zweiten. Die Differenz $\vec{a}-\vec{b}$ ist die Summe aus $\vec{a}$ und dem Gegenvektor zu $\vec{b}$. Dieser hat denselben Betrag und dieselbe Richtung wie $\vec b$, aber den entgegengesetzten Richtungssinn.
:::
![Summe der Spitzen-Spuren von zwei Bewegungen und der resultierenden Vektor, mit Koordinaten und gemeinsamen Skalen.](/figure/fisica-semestre-filtro/metodi-della-fisica/addition-it.svg)

:::esempio{titolo="Beträge, Richtungen und zulässige Operationen"}
Bei $\vec{a}=(3;2)\,\mathrm{m}$ und $\vec{b}=(-1;4)\,\mathrm{m}$ hat die Summe Komponenten $3+(-1)=2$ und $2+4=6$, das heißt $\vec a+\vec b=(2;6)\,\mathrm{m}$. Die Größe beträgt $\sqrt{2^2+6^2}=\sqrt{40}\simeq6{,}3\,\mathrm{m}$. Die Beträge der beiden Vektoren sind $\sqrt{13}\simeq3{,}6\,\mathrm{m}$ und $\sqrt{17}\simeq4{,}1\,\mathrm{m}$, und ihre Summe ist $7{,}7\,\mathrm{m}$, die sich von $6{,}3\,\mathrm{m}$ unterscheidet. Die Größe der Summe entspricht nur dann der Summe der Größen, wenn die beiden Vektoren dieselbe Richtung und denselben Sinn haben. Wenn sie entgegengesetzte Richtungssinne haben, dann entspricht es der Differenz der Größen, und in den anderen Fällen hat es einen Zwischenwert. Wenn die beiden Vektoren senkrecht sind, wird die Größe der Summe mit dem Theorem von Pythagoras berechnet, das auf die beiden Größen angewendet wird.

Die Multiplikation eines Vektors mit der Zahl $c$ bedeutet, dass alle seine Komponenten mit $c$ multipliziert werden. Die Größenordnung wird mit dem Betrag von $c$ multipliziert, die Richtung bleibt gleich und der Sinn wird umgekehrt, wenn $c$ negativ ist. Ist der Faktor eine Menge mit einer Einheit, so ändert sich auch die Einheit des Ergebnisses. Die Masse, die mit Beschleunigung multipliziert wird, gibt beispielsweise eine Kraft. Die Summe von zwei Vektoren hat nur eine Bedeutung zwischen den Mengen desselben Typs, so dass eine Kraft nicht zu einer Verschiebung hinzugefügt wird.
:::

## 8. Zwei Produkte mit unterschiedlicher Bedeutung
:::definizione{#prodotti-vettori titolo="Skalarprodukt und Kreuzprodukt"}
Zwei Vektoren werden auf zwei verschiedene Arten miteinander multipliziert, was Ergebnisse verschiedener Typen ergibt.

Das **skalare Produkt** gibt eine Zahl als Ergebnis. Es wird mit einem Punkt geschrieben und berechnet, indem die beiden Größen mit dem Kosinus des Winkels $\theta$ zwischen den Vektoren multipliziert werden. Der Faktor $b\cos\theta$ ist die Projektion von $\vec b$ entlang $\vec a$, so dass das skalare Produkt misst, wie viel ein Vektor entlang des anderen zeigt. Bei Komponenten wird es durch Hinzufügen der Produkte der entsprechenden Komponenten berechnet.
$$
\vec{a}\cdot\vec{b}=ab\cos\theta=a_xb_x+a_yb_y+a_zb_z.
$$
Das **Vector-Produkt** gibt einen Vektor als Ergebnis. Es ist mit dem Symbol $\times$ geschrieben und hat die folgenden Eigenschaften.

- Die Größe des Parallelogramms ist $ab\sin\theta$, gleich dem Bereich des Parallelogramms, dessen Seiten die beiden Vektoren sind.
- Die Richtung ist senkrecht zur Ebene, die die beiden Vektoren enthält.
- Sein Sinn ist durch die **rechte Hand Regel** gegeben. Der Daumen zeigt entlang $\vec a$ und die anderen Finger entlang $\vec b$. Das Produkt $\vec a\times\vec b$ kommt aus der Handfläche.

Bei den Komponenten wird es wie folgt berechnet:
$$
\vec{a}\times\vec{b}=(a_yb_z-a_zb_y;\ a_zb_x-a_xb_z;\ a_xb_y-a_yb_x).
$$
:::
![Das Skalarprodukt misst eine Projektion; das Kreuzprodukt hat einen Betrag, das dem Bereich des Parallelogramms entspricht.](/figure/fisica-semestre-filtro/metodi-della-fisica/products-it.svg)

:::osservazione{titolo="Vorzeichen, Arbeit und Drehmoment"}
Das Vorzeichen des skalaren Produktes hängt vom Kosinus ab. Es ist positiv, wenn der Winkel zwischen den Vektoren kleiner als $90^\circ$ ist, Null, wenn die Vektoren senkrecht und negativ sind, wenn der Winkel größer als $90^\circ$ ist. Die Hauptanwendung ist das **Werk** einer konstanten Kraft, $W=\vec{F}\cdot\Delta\vec{r}=F\,\Delta r\cos\theta$, wobei $\Delta\vec r$ die Verschiebung ist. Eine Kraft senkrecht zur Verschiebung arbeitet Null, weil $\cos90^\circ=0$. Das skalare Produkt gibt auch den Winkel zwischen zwei Vektoren, mit $\cos\theta=\dfrac{\vec{a}\cdot\vec{b}}{ab}$.

Das Kreuzprodukt ist Null, wenn die Vektoren parallel sind, weil $\sin0^\circ=0$, und ist am größten, wenn sie senkrecht sind. Die Reihenfolge der Faktoren zählt: Tauschen sie umgekehrt den Sinn, $\vec{b}\times\vec{a}=-\vec{a}\times\vec{b}$. Im skalaren Produkt macht die Bestellung keinen Unterschied. Für zwei Vektoren in der $xy$ Ebene ist das Kreuzprodukt Punkte entlang der $z$ Achse und entspricht $a_xb_y-a_yb_x$. Wenn diese Zahl positiv ist, kommt der Vektor aus der Seite in Richtung des Betrachters, mit $x$ nach rechts und $y$ nach oben.

Die Hauptanwendung ist die **Moment einer Kraft** (Drehmoment), $\vec\tau=\vec{r}\times\vec{F}$, die die Fähigkeit der Kraft misst, einen Körper um einen Punkt drehen zu lassen. Der Vektor $\vec r$ geht vom Drehpunkt zum Punkt, an dem die Kraft angewendet wird. Die Größe ist $rF\sin\theta=Fb$, wobei $b$ der **-Lever-Arm** ist, das heißt der Abstand zwischen dem Drehpunkt und der Linie, entlang der die Kraft wirkt. Eine Tür wird weit von den Scharnieren geschoben, weil mit einem längeren Hebelarm die gleiche Kraft einen größeren Moment erzeugt.

Arbeit und Moment sind sowohl das Produkt einer Kraft als auch einer Länge und sind unterschiedliche Größen. Die Arbeit ist ein Skalar und wird in Joule gemessen. Moment ist ein Vektor und wird im $\mathrm{N\,m}$ gemessen.
:::
