---
titolo: "Dichte"
sommario: "Dichte von Stoffen, Messungen durch Eintauchen, Hohlkörper, Gemische und Masse-Volumen-Diagramme."
---

Ein Eisenwürfel und ein gleich großer Holzwürfel haben unterschiedliche Massen. In diesem Kapitel berechnest du die Dichte. Sie gibt zum Beispiel an, wie viel Gramm eines Materials in einem Kubikzentimeter enthalten sind. Mithilfe der Dichte kannst du Massen und Volumina bestimmen, die sich mit einem Messgerät nicht direkt messen lassen.

## Dichte eines Stoffes

:::definizione{#definizione titolo="Masse pro Volumeneinheit"}
Die **Masse** eines Körpers ist die Menge der Materie, die es bildet. Sie wird mit einem Gleichgewicht in Gramm ($\mathrm{g}$) oder Kilogramm ($\mathrm{kg}$) gemessen und mit $m$ bezeichnet. Der **Volumen** ist der Raum, den der Körper einnimmt und der mit $V$ bezeichnet wird. Ein Würfel mit der Seite eines Zentimeters hat das Volumen eines **cm-Kubikmeters** ($1\,\mathrm{cm}^3$).

Bei einem Körper mit Masse $m$ und Volumen $V>0$ (s. "$V$ größer als Null") ist die **mittlere Dichte** das Verhältnis der Masse zum Volumen, d. h. die Masse geteilt durch das Volumen:
$$
\rho=\frac{m}{V}.
$$
Der griechische Buchstabe $\rho$ wird *rho* ausgesprochen. Dichte sagt, wie viel Masse einer Volumeneinheit entspricht. Ein Block mit Masse $180\,\mathrm{g}$ und Volumen $60\,\mathrm{cm}^3$ hat eine Dichte von $\dfrac{180}{60}=3\,\mathrm{g/cm^3}$, die *drei Gramm pro Kubikzentimeter* gelesen wird. Der Block ist **homogen**, d.h. an jedem Punkt aus demselben Material. Jeder Kubikzentimeter des Blocks enthält daher drei Gramm Material.

Zwei Körper aus demselben homogenen Material, ein kleiner und ein großer, haben die gleiche Dichte. Aus diesem Grund wird Dichte verwendet, um ein Material zu identifizieren.
:::

:::osservazione{#omogeneita titolo="Welchen Einfluss hat die Probengröße?"}
In einem Labor wird der Teil des Materials, der gemessen wird, als **Sample** bezeichnet. In einem homogenen Material haben alle kleinen oder großen Teile die gleiche Dichte, sofern Temperatur und Druck gleich sind. Der Zustand wird benötigt, weil sich fast alle Materialien ausweiten, wenn sie erwärmt werden. Die Masse bleibt gleich und das Volumen steigt, so dass die Dichte sinkt. Druck, d.h. wie stark das Material von außen komprimiert wird, verändert auch das Volumen.

Der $180\,\mathrm{g}$ Block ist halbiert. Jede Hälfte hat Masse $90\,\mathrm{g}$ und Volumen $30\,\mathrm{cm}^3$, also ist ihre Dichte $\dfrac{90}{30}=3\,\mathrm{g/cm^3}$. Das Verhältnis ist das gleiche wie für den gesamten Block, weil die Masse und das Volumen mit $\dfrac12$ multipliziert wurden. In der Grafik stellt Punkt $P$ die Hälfte des Blocks dar und Punkt $Q$ den gesamten Block.

Enthält die Probe verschiedene Materialien, z.B. einen Stein, der von einer Metallader durchzogen wird, so ist $\dfrac{m}{V}$ die mittlere Dichte der gesamten Probe. Die Dichte eines Materials allein zu finden erfordert nur die Masse und das Volumen dieses Materials.
:::

::grafico{f="3*x" xmin=0 xmax=70 ymin=0 ymax=215 punti="30,90,pieno,P;60,180,pieno,Q" nomi="V (cm³),m (g)" legenda="m=3V" titolo="Bei P und Q ist der Zahlenwert der Masse in Gramm dreimal so groß wie der des Volumens in Kubikzentimetern"}

## Umkehraufgaben

:::teorema{#inverse titolo="Masse oder Volumen berechnen"}
Eine **Größe** ist eine Eigenschaft, die gemessen wird, wie Masse oder Volumen. Die Formel $\rho=\dfrac{m}{V}$ verbindet drei Mengen. Wenn zwei bekannt sind, wird das dritte gefunden.

Eine Gleichung hat zwei **Seiten**, die Ausdrücke links und rechts des $=$ Zeichens. Die Gleichung $\rho=\dfrac{m}{V}$ ist für $V>0$ definiert, da es keine Teilung durch Null gibt. Die Multiplikation beider Seiten um $V$ ergibt $m=\rho V$. Wenn $\rho>0$, die Aufteilung beider Seiten von $m=\rho V$ durch $\rho$ ergibt $V=\dfrac{m}{\rho}$.

Bei einer Probe der Dichte $2{,}5\,\mathrm{g/cm^3}$ und des Volumens $40\,\mathrm{cm}^3$, ist die Masse $2{,}5\cdot40=100\,\mathrm{g}$ wert. Dagegen beschäftigen $100\,\mathrm{g}$ dieses Materials $\dfrac{100}{2{,}5}=40\,\mathrm{cm}^3$. Die Einheiten werden zusammen mit den Zahlen berechnet:
$$
2{,}5\,\frac{\mathrm{g}}{\mathrm{cm^3}}\cdot40\,\mathrm{cm^3}=100\,\mathrm{g},
\qquad
\frac{100\,\mathrm{g}}{2{,}5\,\dfrac{\mathrm{g}}{\mathrm{cm^3}}}=40\,\mathrm{cm^3}.
$$
In der ersten Berechnung werden die Kubikzentimeter des Volumens mit denen im Nenner der Dichte abgebrochen. In der zweiten wird das Gramm der Masse mit dem Gramm in der Dichte abgesagt.

Bei konstanter Dichte, wenn das Volumen verdoppelt, verdoppelt es auch die Masse. Zwei Mengen mit dieser Eigenschaft sollen **direkt proportional** sein.
:::

:::esempio{titolo="Volumendifferenz bei konstanter Dichte"}
Von einem homogenen Werkstoffblock mit einer Dichte von $4\,\mathrm{g/cm^3}$ wird ein Fragment von $3\,\mathrm{cm}^3$ entfernt. Das Fragment ist aus demselben Material, also hat es die gleiche Dichte. Die Beziehung $m=\rho V$, die auf das Fragment angewendet wird, ergibt $4\cdot3=12\,\mathrm{g}$. Die Masse des Blocks sinkt daher um $12\,\mathrm{g}$, sein Volumen um $3\,\mathrm{cm}^3$. Das übrige Material behält seine ursprüngliche Dichte, weil es dasselbe Material ist.
:::

:::esempio{#variazione-volume titolo="Das Volumen ändert sich bei fester Masse"}
Eine Probe ist in einem Behälter verschlossen, aus dem kein Stoff kommt und aus dem kein Stoff herauskommt, also behält sie ihre Masse von $250\,\mathrm{g}$. Sein Volumen steigt von $100$ auf $110\,\mathrm{cm^3}$. Im Bruch $\dfrac{m}{V}$ ändert sich nur der **Nenner**, das heißt die Zahl unterhalb der Bruchlinie.

$\rho_i$ sei die Anfangsdichte und $\rho_f$ die Enddichte. Die kleinen abgesenkten Buchstaben werden **subscripts** genannt.
$$
\rho_i=\frac{250}{100}\,\mathrm{g/cm^3}=2{,}50\,\mathrm{g/cm^3},
\qquad
\rho_f=\frac{250}{110}\,\mathrm{g/cm^3}\simeq2{,}27\,\mathrm{g/cm^3}.
$$
Das Symbol $\simeq$ wird "etwa gleich".

Für die relative Abnahme, d. h. den Teil des verloren gegangenen Anfangswertes, wird die Enddichte durch die Anfangsdichte geteilt:
$$
\frac{\rho_f}{\rho_i}=\frac{250}{110}\cdot\frac{100}{250}=\frac{100}{110}=\frac{10}{11}.
$$
Die Enddichte beträgt $\dfrac{10}{11}$ des Anfangswertes, so dass die Abnahme $1-\dfrac{10}{11}=\dfrac{1}{11}$ des Anfangswertes beträgt. $\dfrac{1}{11}\simeq0{,}091$, d.h. etwa $9{,}1\%$. Das Volumen stieg um $10\,\mathrm{cm^3}$ von $100\,\mathrm{cm^3}$, das heißt um $10\%$.

Die beiden Prozentsätze unterscheiden sich, weil bei fester Masse Dichte und Volumen **umgekehrt proportional** sind. Ihr Produkt $\rho V=m$ bleibt in der Tat konstant. Das Volumen wurde mit $\dfrac{11}{10}$ multipliziert, so dass die Dichte mit $\dfrac{10}{11}$ multipliziert wurde. Der Fall des Bruchs des Fragments folgt einer anderen Beziehung, da dort Masse und Volumen zusammen abnehmen und die Dichte gleich bleibt.
:::

## Einheiten der Dichte

::::teorema{#unita titolo="Kilogramm pro Kubikmeter und Gramm pro Kubikzentimeter"}
Das **Internationale System**, abgekürzt **SI**, ist die weltweit verwendete Maßeinheit. Im SI wird die Masse in Kilogramm ($\mathrm{kg}$) und das Volumen in Kubikmetern ($\mathrm{m^3}$) gemessen. Ein Kubikmeter ist das Volumen eines Würfels mit der Seite von einem Meter. Die SI-Dichteeinheit ist daher das Kilogramm pro Kubikmeter, $\mathrm{kg/m^3}$.

Eine Dichte von $1\,\mathrm{g/cm^3}$ entspricht $1000\,\mathrm{kg/m^3}$. Für die umgekehrte Konvertierung wird der SI-Wert durch tausend geteilt. Wasser hat eine Dichte von etwa $1\,\mathrm{g/cm^3}$, so dass ein Kubikmeter Wasser eine Masse von etwa tausend Kilogramm hat.

Für Flüssigkeiten werden auch der **liter**($\mathrm{L}$), also das Volumen eines Würfels mit einer Seite von $10\,\mathrm{cm}$, d.h. $1000\,\mathrm{cm^3}$, und der**milliter** ($\mathrm{mL}$), ein Tausendstel Liter, verwendet. Also $1\,\mathrm{mL}=1\,\mathrm{cm^3}$ und $1\,\mathrm{g/mL}=1\,\mathrm{g/cm^3}$. Die Dichte $1\,\mathrm{kg/L}$ ist auch die gleiche, weil $\dfrac{1000\,\mathrm{g}}{1000\,\mathrm{cm^3}}=1\,\mathrm{g/cm^3}$. **Milligramm** ($\mathrm{mg}$) ist der tausendste Teil des Gramms, also $0{,}6\,\mathrm{g/mL}$ entspricht $0{,}6\cdot1000=600\,\mathrm{mg/mL}$.

:::dimostrazione
Das Gramm wird in Kilogramm und das Kubikzentimeter in Kubikmetern geschrieben.

- Ein Kilogramm sind $1000\,\mathrm{g}$, also $1\,\mathrm{g}$ ist ein Tausendstel Kilogramm, das heißt $10^{-3}\,\mathrm{kg}$.
- Ein Meter bin ich $100\,\mathrm{cm}$, dann ein Würfel mit der Seite von einem Meter enthält $100\cdot100\cdot100=10^{6}$ Würfel mit einer Seite von einem Zentimetern. $1\,\mathrm{cm^3}$ ist also ein Millionstel eines Kubikmeters, was $10^{-6}\,\mathrm{m^3}$ geschrieben wird.

Im Verhältnis von $1\,\mathrm{g}$ zu $1\,\mathrm{cm}^3$ wird der Zähler $10^{-3}\,\mathrm{kg}$ und der Nenner $10^{-6}\,\mathrm{m}^3$. Das Verhältnis der Faktoren ist $\dfrac{10^{-3}}{10^{-6}}=10^3$, weil die Aufteilung von einem Tausendstel durch ein Millionstel das gleiche ist wie die Berechnung von $\dfrac{1\,000\,000}{1000}=1000$. Dieser Faktor setzt jeden numerischen Wert um, ausgedrückt in Gramm pro Kubikzentimeter.
:::
::::

:::esempio{titolo="Welche Faktoren kürzen sich heraus?"}
Eine $600\,\mathrm{g}$ Masse Flüssigkeit nimmt $0{,}80\,\mathrm{L}$.

- **In $\mathrm{kg/L}$.** Umwandeln Sie einfach die Masse: $600\,\mathrm{g}=0{,}600\,\mathrm{kg}$. Das Verhältnis ist $\dfrac{0{,}600\,\mathrm{kg}}{0{,}80\,\mathrm{L}}=0{,}75\,\mathrm{kg/L}$.
- **In $\mathrm{kg/m^3}$.** Ein Liter ist $1000\,\mathrm{cm^3}$ und jeder Kubikzentimeter ist $10^{-6}\,\mathrm{m^3}$, also $1\,\mathrm{L}=10^{-3}\,\mathrm{m}^3$ und ein Kubikmeter enthält tausend Liter. Ein Kubikmeter Flüssigkeit hat somit tausendmal die Masse von einem Liter, und die Dichte beträgt $0{,}75\cdot1000=750\,\mathrm{kg/m^3}$.
- **In $\mathrm{g/cm^3}$.** Das Volumen ist $0{,}80\,\mathrm{L}=800\,\mathrm{cm^3}$, also die Dichte ist $\dfrac{600\,\mathrm{g}}{800\,\mathrm{cm^3}}=0{,}75\,\mathrm{g/cm^3}$.

Der Wert in $\mathrm{g/cm^3}$ entspricht dem Wert in $\mathrm{kg/L}$, weil von $\mathrm{kg/L}$ auf $\mathrm{g/cm^3}$ gehend, sowohl den Zähler als auch den Nenner um tausend multipliziert. In der Grafik stellt Punkt $P$ diese Flüssigkeit dar, mit $0{,}75$ auf der horizontalen Achse und $750$ auf der vertikalen Achse.
:::

::grafico{f="1000*x" xmin=0 xmax=3 ymin=0 ymax=3000 punti="0.75,750,pieno,P" nomi="ρ (g/cm³),ρ (kg/m³)" legenda="\rho_{\mathrm{kg/m^3}}=1000\rho_{\mathrm{g/cm^3}}" titolo="Bei gleicher Dichte ist der Zahlenwert in kg/m³ tausendmal so groß wie in g/cm³"}

## Das Volumen unregelmäßiger Körper messen

:::osservazione{#spostamento titolo="Eintauchen und Tara"}
Ein **Graduierter Zylinder** ist ein hoher, schmaler Behälter mit einer Kerbeskala, der das Volumen der enthaltenen Flüssigkeit anzeigt. Es misst das Volumen eines unregelmäßig geformten Festkörpers, wie z.B. eines Steins. Das Volumen der Flüssigkeit wird vor dem Eintauchen des Festkörpers gelesen, $V_i$ (Erstlese), und danach $V_f$ (Endlese). Der Feststoff tritt an die Stelle eines Teils der Flüssigkeit, so dass der Füllstand steigt. Das Volumen des Festkörpers ist
$$
V=V_f-V_i.
$$
Beide Werte enthalten die ursprüngliche Flüssigkeit, die im Unterschied absagt. Die Formel gilt, wenn diese Bedingungen erfüllt sind:

- der Feststoff vollständig untergetaucht ist;
- der Feststoff nicht **porös** ist, d. h. er hat keine kleinen Löcher, in die die Flüssigkeit eindringt, und er absorbiert keine Flüssigkeit;
- keine Luftblasen auf dem Festkörper verbleiben;
- keine Flüssigkeit verlässt den Zylinder.

Steigt der Füllstand von $28$ auf $40\,\mathrm{mL}$, so beträgt das Volumen des Festkörpers $40-28=12\,\mathrm{mL}$, d.h. $12\,\mathrm{cm}^3$, weil $1\,\mathrm{mL}=1\,\mathrm{cm}^3$. Bei einer Masse von $36\,\mathrm{g}$ beträgt die Dichte $\dfrac{36}{12}=3\,\mathrm{g/cm^3}$.
:::

::grafico{assi=0 uguale=1 xmin=-1 xmax=9 ymin=-1 ymax=7 linee="0,6 0,0 2,0 2,6;5,6 5,0 7,0 7,6" poligoni="0,0 2,0 2,2.8 0,2.8;5,0 7,0 7,4 5,4;5.4,0.8 6.6,0.8 6.6,2.8 5.4,2.8" etichette="1,3.12,28 mL;6,4.35,40 mL" titolo="Vor und nach dem Eintauchen. Der Festkörper verdrängt 12 mL Flüssigkeit"}

:::attenzione{#condizioni-immersione titolo="Was zählt zum verdrängten Volumen?"}
Der Unterschied $V_f-V_i$ misst alles, was zwischen den beiden Messwerten in die Flüssigkeit eintrat.

- Ein Körper, der nur teilweise eingetaucht ist, bewegt das Volumen des Teils unter der Oberfläche der Flüssigkeit.
- Eine Luftblase, die am Körper befestigt ist, verdrängt Flüssigkeit zusammen mit dem Körper und lässt das Volumen größer erscheinen. Mit einer Blase von $1\,\mathrm{mL}$ ergibt ein Feststoff von $12\,\mathrm{cm^3}$ einen Unterschied von $13\,\mathrm{mL}$.
- Ein Flüssigkeitsverlust verändert das Endlesen in entgegengesetzter Richtung, weil es das Endniveau senkt.
- Betritt eine Stütze, die die Stelle hält, auch die Flüssigkeit, so wird ihr Beitrag in die Referenzlesung einbezogen oder separat abgezogen.

Die Einrichtung wird daher vor der Anwendung des Unterschieds überprüft, d.h. wie der Körper, die Flüssigkeit und jede Stütze angeordnet sind.
:::

:::esempio{#tara titolo="Flüssigkeitsmasse durch Differenzbildung"}
Ein trockenes, leeres Gefäß auf der Waage gibt $38\,\mathrm{g}$ Lesezeichen. Nach dem Eingießen von $18\,\mathrm{cm}^3$ Flüssigkeit ist die Messung $74\,\mathrm{g}$. Diese zweite Messwert ist die Summe der Masse des Behälters und der Masse der Flüssigkeit.

Der **Tar** ist die Masse des leeren Behälters, hier $38\,\mathrm{g}$. Der Subtrahieren des Tares gibt die Masse der Flüssigkeit allein, $74-38=36\,\mathrm{g}$. Die Masse und das Volumen beziehen sich nun auf die gleiche Menge an Flüssigkeit, und die Dichte ist $\dfrac{36}{18}=2\,\mathrm{g/cm^3}$. Mit der Masse insgesamt würde man $\dfrac{74}{18}\simeq4{,}1\,\mathrm{g/cm^3}$ erreichen. Dieser Wert ist höher als die Flüssigkeitsdichte, da er die Masse des Behälters einschließt.
:::

:::esempio{#tara-del-sostegno titolo="Messung mit eingetauchter Halterung"}
Ein unregelmäßiges Objekt der Masse $42\,\mathrm{g}$ muss vollständig untergetaucht bleiben, ohne den Boden des Zylinders zu berühren. Aus diesem Grund ist es an einer starren Halterung befestigt, auch als Halter bezeichnet, die auch in die Flüssigkeit eindringt. Die Werte sind wie folgt.

| Einrichtung | Messwert (ml) |
| --- | ---: |
| Nur flüssig | 22 |
| Flüssigkeit und Unterstützung | 24 |
| Flüssigkeit, Unterstützung und Gegenstand | 39 |

Zwischen der zweiten und dritten Messwert kam nur das Objekt in die Flüssigkeit, so dass die zweite Zeile die Referenz ist, die verwendet wird, um das Volumen des Objekts zu isolieren. $24\,\mathrm{mL}$ von $39\,\mathrm{mL}$ zu subtrahieren, ergibt $15\,\mathrm{mL}$, das heißt $15\,\mathrm{cm^3}$. Daher gilt $\rho=\dfrac{42}{15}\,\mathrm{g/cm^3}=2{,}8\,\mathrm{g/cm^3}$.

Die erste Zeile wird verwendet, um das Ergebnis zu überprüfen. Zwischen der ersten und dritten Messwert ist der Gesamtanstieg $39-22=17\,\mathrm{mL}$. $24-22=2\,\mathrm{mL}$ davon stammen vom Halter und die restlichen $17-2=15\,\mathrm{mL}$ vom Objekt, wie bereits gefunden.

Wenn alle $17\,\mathrm{mL}$ verwendet würden, wäre der Nenner größer als das Volumen des Objekts. Man würde $\dfrac{42}{17}\simeq2{,}5\,\mathrm{g/cm^3}$, eine zu niedrige Dichte. Die Korrektur erfordert, dass der Halter in den letzten beiden Messwerten auf dieselbe Weise untergetaucht wird, so dass er die gleiche Flüssigkeitsmenge verdrängt.
:::

## Regelmäßige Körper und Platten

:::osservazione{#geometria titolo="Zuerst das Volumen, dann die Masse"}
Für einen regelmäßig geformten Festkörper wird das Volumen aus den Längen seiner Seiten ohne Untertauchen gewonnen. Ein **parallelepipedo Rechteck** ist ein festes mit sechs rechteckigen Flächen, wie eine Box oder einen Ziegel. Sein Volumen ist das Produkt der Grundfläche $A$ und der Höhe $h$, das heißt $V=Ah$. Eine **Lasse** ist ein sehr dünner Parallelpfeife, und seine Höhe wird **Speeper** genannt.

Die Einheiten müssen konsistent sein, d. h. auf der Grundlage derselben Längeneinheit. Eine Platte hat eine Fläche von $120\,\mathrm{cm}^2$ und $2\,\mathrm{mm}$. Ein Zentimeter sind zehn Millimeter ($\mathrm{mm}$), so dass die Dicke $\dfrac{2}{10}\,\mathrm{cm}=0{,}2\,\mathrm{cm}$. Das Volumen ist $V=120\cdot0{,}2=24\,\mathrm{cm^3}$. Wenn die Dichte $2{,}5\,\mathrm{g/cm^3}$ beträgt, ist die Masse $m=\rho V=2{,}5\cdot24=60\,\mathrm{g}$. Das Volumen wird zuerst berechnet, weil es in der Formel für die Masse erscheint.
:::

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=7 ymin=-0.5 ymax=4.5 poligoni="0.5,1 5,1 6.3,2.3 1.8,2.3;0.5,1 0.5,0.65 5,0.65 5,1;5,1 5,0.65 6.3,1.95 6.3,2.3" etichette="3.4,1.72,A = 120 cm²;3.0,0.23,h = 2 mm" titolo="Grundfläche und Dicke bestimmen das Volumen der Platte. Skizze nicht maßstabsgetreu"}

:::esempio{#lastra-forata titolo="Das Volumen der Bohrung abziehen"}
Eine rechteckige Platte hat die Seiten von $15\,\mathrm{cm}$ und $10\,\mathrm{cm}$ und Dicke von $4\,\mathrm{mm}$. In der Platte wird ein quadratisches Loch von Seite $5\,\mathrm{cm}$, das die ganze Dicke durchläuft, gebildet.

Die Fläche des Rechtecks beträgt $15\cdot10=150\,\mathrm{cm^2}$ und die Fläche des Lochs $5\cdot5=25\,\mathrm{cm^2}$. Die Fläche des restlichen Materials beträgt $150-25=125\,\mathrm{cm^2}$.

Die Dicke ist $4\,\mathrm{mm}=0{,}4\,\mathrm{cm}$ und ist gleichmäßig, d.h. an jedem Punkt der Platte gleich. Die verbleibende Fläche wird dann mit der Dicke multipliziert und $V=125\cdot0{,}4=50\,\mathrm{cm^3}$ erreicht.

::grafico{assi=0 uguale=1 xmin=-2 xmax=18 ymin=-2 ymax=12 linee="0,0 15,0 15,10 0,10 0,0;5,2.5 10,2.5 10,7.5 5,7.5 5,2.5" segmenti="0,-0.8,15,-0.8;15.8,0,15.8,10" etichette="7.5,-1.35,15 cm;17,5,10 cm;7.5,5,5 cm" titolo="Draufsicht auf die Platte. Der Flächeninhalt des inneren Quadrats wird von dem des Rechtecks abgezogen."}

Mit $\rho=2{,}7\,\mathrm{g/cm^3}$ ist die Masse $2{,}7\cdot50=135\,\mathrm{g}$ übrig.

Eine Überprüfung trennt das Stück von der vollen Platte. Die volle Platte hatte Volumen $150\cdot0{,}4=60\,\mathrm{cm^3}$ und Masse $2{,}7\cdot60=162\,\mathrm{g}$. Das Loch hat Volumen $25\cdot0{,}4=10\,\mathrm{cm^3}$, so dass sie entfernt wurden $2{,}7\cdot10=27\,\mathrm{g}$. Der Unterschied $162-27=135\,\mathrm{g}$ ergibt die messbare Masse des Bleches mit dem Loch.
:::

:::esempio{#due-misure-volume titolo="Zwei Messungen desselben Volumens vergleichen"}
Das Volumen eines rechteckigen Blocks wird auf zwei Arten gemessen.

**Mit den Seitenmaßen.** Die Seiten sind $120$, $20$ und $5\,\mathrm{mm}$, also ist das geometrische Volumen $120\cdot20\cdot5=12\,000\,\mathrm{mm^3}$. Ein Kubikzentimeter ist ein Würfel mit der Seite von $10\,\mathrm{mm}$ und enthält $10\cdot10\cdot10=1000\,\mathrm{mm^3}$. Daher gilt $12\,000\,\mathrm{mm^3}=12\,\mathrm{cm^3}$.

**Durch Eintauchen.** In einem Messzylinder wird zuerst $28{,}0\,\mathrm{mL}$ und dann $39{,}5\,\mathrm{mL}$ nach dem vollständigen Eintauchen gelesen. Der Unterschied ist $39{,}5-28{,}0=11{,}5\,\mathrm{mL}$, also $11{,}5\,\mathrm{cm^3}$ wert. Dies ist der zentrale Wert der Messung.

Die Entscheidung, ob die beiden Werte übereinstimmen, erfordert die **Unsicherheit** der Werte. Die absolute Unsicherheit einer Lesart ist die größte Distanz zwischen dem gelesenen und dem wahren Wert. Es wird angenommen, dass jede Messwert eine absolute Unsicherheit von $0{,}5\,\mathrm{mL}$ hat. Die erste Messwert liegt dann zwischen $27{,}5$ und $28{,}5\,\mathrm{mL}$, die letzte zwischen $39{,}0$ und $40{,}0\,\mathrm{mL}$.

Das Mindestvolumen wird durch Subtraktion der größten Anfangslese von der kleinsten Endlese ermittelt. Das Maximum verwendet die entgegengesetzten Endpunkte.
$$
V_{\min}=(39{,}0-28{,}5)\,\mathrm{cm^3}=10{,}5\,\mathrm{cm^3},
\qquad
V_{\max}=(40{,}0-27{,}5)\,\mathrm{cm^3}=12{,}5\,\mathrm{cm^3}.
$$
Die Wertemenge zwischen zwei Endpunkten wird als **Interval** bezeichnet. Zwei Messungen sollen **konsistent** sein, wenn ihre Differenz durch die Unsicherheiten erklärt wird. Der geometrische Wert von $12\,\mathrm{cm^3}$ liegt im Intervall, so dass die beiden Messungen innerhalb der Genauigkeit des Graduiertenzylinders übereinstimmen.

Wenn der Feststoff Masse $32{,}4\,\mathrm{g}$, die Dichte aus dem geometrischen Volumen ist $\dfrac{32{,}4}{12}=2{,}7\,\mathrm{g/cm^3}$. Die Genauigkeit der Dichte hängt von der Genauigkeit der Masse und der des Volumens ab, so dass das Ergebnis zusammen mit der verwendeten Volumenmessung berichtet wird.
:::

## Hohlkörper und mittlere Dichte

:::definizione{#cavita titolo="Außenvolumen und Materialvolumen"}
Ein Körper **Kabel** hat einen leeren Raum, die **Kabel**, wie ein Tischtennisball. Das Material, das die Hohlraum umschließt, bildet die **Wand**. Der **externe Band** $V_e$ ist der Raum, der von außen durch das Objekt besetzt ist. Es enthält das Wandvolumen $V_m$ und das Hohlraumvolumen $V_c$, also $V_e=V_m+V_c$ und $V_m=V_e-V_c$.

Die Hohlraum enthält in der Regel Luft, deren Masse ist sehr klein im Vergleich zu der Wand. Eine Menge ist **transcurabile**, wenn sie so klein ist, dass sie bei den Berechnungen gleich Null ist. Die Masse der Luft ist vernachlässigbar, die Masse des Objekts ist die der Wand, $m=\rho_m V_m$, wobei $\rho_m$ die Dichte des Materials ist. Die mittlere Dichte auf der Grundlage von externem Volumen ist stattdessen $\dfrac{m}{V_e}$. Es ist kleiner als $\rho_m$, weil das externe Volumen auch die Hohlraum enthält.

Für $V_e=50\,\mathrm{cm}^3$, $V_c=30\,\mathrm{cm}^3$ und $\rho_m=4\,\mathrm{g/cm^3}$ hat die Wand Volumen $V_m=50-30=20\,\mathrm{cm^3}$. Es wird $m=4\cdot20=80\,\mathrm{g}$ und mittlere Dichte $\dfrac{80}{50}=1{,}6\,\mathrm{g/cm^3}$ erreicht.
:::

::grafico{assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=6 poligoni="0,0 7,0 7,5 0,5" linee="1.5,1.1 5.5,1.1 5.5,3.9 1.5,3.9 1.5,1.1" etichette="3.5,2.5,cavità;0.7,4.5,parete" titolo="Das Außenvolumen umfasst Hohlraum und Wandung"}

:::esempio{titolo="Von der Masse zum Hohlraumanteil"}
Eine $80\,\mathrm{g}$ Schale ist aus Material mit Dichte $4\,\mathrm{g/cm^3}$ und hat ein externes Volumen $50\,\mathrm{cm}^3$.

- Die Mauer nimmt $V_m=\dfrac{m}{\rho_m}=\dfrac{80}{4}=20\,\mathrm{cm}^3$ ein.
- Die Hohlraum ist $V_c=50-20=30\,\mathrm{cm}^3$.
- Der leere Bruch ist das Verhältnis zwischen dem Volumen der Hohlraumhöhle und dem äußeren Volumen: $\dfrac{30}{50}=0{,}60$. Die Hohlraum nimmt daher $60\%$ des äußeren Volumens.

Die Berechnung geht davon aus, dass die Masse innerhalb der Kavität vernachlässigbar ist. Wenn die Hohlraum eine Flüssigkeit enthielt, würde die Skala auch die Masse der Flüssigkeit messen. Diese Masse wird getrennt betrachtet und vor der Teilung durch $\rho_m$ vom Gesamtwert entfernt.
:::

:::esempio{#cavita-riempita titolo="Innenvolumen aus der hinzugefügten Masse"}
Ein starrer Behälter hat $50\,\mathrm{cm^3}$ Außenvolumen und $90\,\mathrm{g}$ Leermasse. Die gesamte Hohlraumfläche wird mit einer Dichte von $1{,}25\,\mathrm{g/cm^3}$ gefüllt und die Waage ist $130\,\mathrm{g}$. Die Masse der Luft, die die Flüssigkeit ersetzt hat, wird als vernachlässigbar angenommen.

Die Schale, das heißt die Behälterwand, ist bei beiden Wiegen gleich. Der Unterschied zwischen den beiden Messwerten, $130-90=40\,\mathrm{g}$, ist daher die Masse der Flüssigkeit. Das Volumen der Flüssigkeit beträgt $\dfrac{m}{\rho}=\dfrac{40}{1{,}25}=32\,\mathrm{cm^3}$. Die Flüssigkeit füllt die gesamte Hohlraum, so dass dieses Volumen gleich dem Volumen der Hohlraum.

::grafico{f="90+1.25*x" xmin=0 xmax=32 ymin=85 ymax=135 punti="0,90,pieno;32,130,pieno" nomi="V (cm³),m (g)" titolo="Beim Füllen steigt die Masse auf 130 g. Die Steigung entspricht der Dichte der Flüssigkeit."}

Die Grafik zeigt die Skala, die beim Eingießen der Flüssigkeit angezeigt wird. Jeder Kubikzentimeter Flüssigkeit fügt $1{,}25\,\mathrm{g}$ hinzu. Diese Masseerhöhung für jeden Kubikzentimeter ist die **Slope** der Linie.

Das Material in der Wand nimmt $50-32=18\,\mathrm{cm^3}$ ein. Die Dichte des Materials beträgt daher $\dfrac{90}{18}=5\,\mathrm{g/cm^3}$. Dieses Verhältnis enthält allein die Masse und das Volumen der Wand. Das Verhältnis $\dfrac{130}{50}=2{,}6\,\mathrm{g/cm^3}$ ist die mittlere Dichte des vollen Behälters, bezogen auf sein äußeres Volumen.
:::

## Proben vergleichen

:::teorema{#confronti titolo="Gleiches Volumen, gleiche Masse oder gleicher Stoff"}
- **Hintergrundvolumen.** Für $m=\rho V$ entspricht die größere Masse der größten Dichte.
- **Höhe Masse.** Für $V=\dfrac{m}{\rho}$ entspricht die höhere Dichte dem geringeren Volumen. Mit $60\,\mathrm{g}$ je, ein Material von $2\,\mathrm{g/cm^3}$ nimmt $30\,\mathrm{cm^3}$ und einer von $3\,\mathrm{g/cm^3}$ nimmt $20\,\mathrm{cm^3}$.
- **Unterschiedliche Massen und Volumen.** Die beiden Verhältnisse werden berechnet und verglichen. Eine Probe von $90\,\mathrm{g}$ und $30\,\mathrm{cm}^3$ Dichte $\dfrac{90}{30}=3\,\mathrm{g/cm^3}$. Eine zweite Probe mit $120\,\mathrm{g}$ und $60\,\mathrm{cm}^3$ hat $\dfrac{120}{60}=2\,\mathrm{g/cm^3}$ Dichte. Die zweite hat mehr Masse, weil sie doppelt so viel wie das Volumen nimmt.
- **Das gleiche Material.** Zwei Proben desselben homogenen Materials haben die gleiche Dichte, auch wenn ihre Massen und Volumen unterschiedlich sind.
:::

:::osservazione{#intervallo-densita titolo="Messunsicherheiten können den Vergleich verändern"}
Die Masse einer Probe liegt zwischen $117$ und $119\,\mathrm{g}$ und das Volumen zwischen $39$ und $41\,\mathrm{cm^3}$. Ein Bruch ist kleiner, wenn der Zähler klein ist und der Nenner groß ist. Ohne weitere Informationen kommt das niedrigste Verhältnis daher aus der kleinsten Masse und dem größten Volumen. Das Höchste kommt von den anderen beiden Extremen.

$$
\frac{117}{41}\,\mathrm{g/cm^3}\leq\rho\leq\frac{119}{39}\,\mathrm{g/cm^3}.
$$

Das Symbol $\leq$ wird "weniger als oder gleich" gelesen. Die Divisionen sind $\dfrac{117}{41}\simeq2{,}85$ und $\dfrac{119}{39}\simeq3{,}05$, also reicht der Bereich von etwa $2{,}85$ bis $3{,}05\,\mathrm{g/cm^3}$.

Der durchschnittliche Wert, berechnet mit der zentralen Masse $118\,\mathrm{g}$ und das mittlere Volumen $40\,\mathrm{cm^3}$, ist $\dfrac{118}{40}=2{,}95\,\mathrm{g/cm^3}$ und weniger als $3$. Eine Dichte von $3\,\mathrm{g/cm^3}$ gehört jedoch zum Bereich, so dass es noch mit den Messungen kompatibel ist. Ein Volumen von $39{,}5\,\mathrm{cm^3}$ und eine Masse von $118{,}5\,\mathrm{g}$, beide erlaubt, produzieren genau diesen Wert, weil $\dfrac{118{,}5}{39{,}5}=3$. Um zwei Materialien mit ähnlichen Dichten zu unterscheiden, muss Masse oder Volumen mit einer kleineren Unsicherheit gemessen werden.

::grafico{f="117000/x;119000/x" xmin=39 xmax=41 ymin=2800 ymax=3090 punti="40,2950,pieno;39.5,3000,pieno" nomi="V (cm³),ρ (kg/m³)" legenda="m=117\,\mathrm{g};m=119\,\mathrm{g}" titolo="Für jedes zulässige Volumen begrenzen die Kurven den Bereich der mit den gemessenen Massen vereinbaren Dichten."}

In der Grafik ist die Dichte $\mathrm{kg/m^3}$, in der $2{,}95\,\mathrm{g/cm^3}$ $2950\,\mathrm{kg/m^3}$ wird. Die beiden markierten Punkte sind der zentrale Wert und der Fall, der $3000\,\mathrm{kg/m^3}$ ergibt.
:::

## Gemische

:::osservazione{#miscele titolo="Summe der Massen und Annahmen über die Volumina"}
Eine **Mischung** wird durch die Kombination von zwei oder mehr Materialien, die als **Komponenten** bezeichnet werden, hergestellt. Wenn nichts verloren geht, ist die Masse der Mischung die Summe der Massen der Komponenten. Die Bände sollen **additiv** sein, wenn das letzte Volumen die Summe der Anfangsvolumen ist. Additivität ist eine Annahme und ist nicht immer zufrieden. Wasser und Alkohol beispielsweise nehmen nach der Mischung etwas weniger als die Summe ihrer Volumen ein.

Zwei Komponenten mit Dichten $\rho_1$ und $\rho_2$ und den Bänden $V_1$ und $V_2$ haben Massen $\rho_1V_1$ und $\rho_2V_2$. Bei additiven Volumen ist die Dichte des Gemisches die Gesamtmasse, geteilt durch das Gesamtvolumen. Es wird durch das Subskript $\mathrm{mix}$ bezeichnet:
$$
\rho_{\mathrm{mix}}=\frac{\rho_1V_1+\rho_2V_2}{V_1+V_2}.
$$
Für $10\,\mathrm{cm^3}$ einer Flüssigkeit mit $1\,\mathrm{g/cm^3}$ und $30\,\mathrm{cm^3}$ einer Flüssigkeit mit $3\,\mathrm{g/cm^3}$ wird $\dfrac{1\cdot10+3\cdot30}{10+30}=\dfrac{100}{40}=2{,}5\,\mathrm{g/cm^3}$ erreicht.

Jede Dichte wird mit dem Volumen ihrer Komponente multipliziert, das als *Gewicht* fungiert. Ein auf diese Weise berechneter Mittelwert wird als **gewogener Mittelwert** bezeichnet. Das **arithmetische Mittel** von zwei Zahlen ist stattdessen die Hälfte ihrer Summe. Gleiche Volumen geben das arithmetische Mittel der beiden Dichten. Bei unterschiedlichen Volumen ist die Enddichte näher an der der Komponente mit dem größeren Volumen. Im Beispiel ist das Ergebnis $2{,}5$ näher an $3$ als $1$, während das arithmetische Mittel $\dfrac{1+3}{2}=2$ beträgt.
:::

:::esempio{#volume-finale titolo="Wenn das Endvolumen gemessen wird"}
Es werden $40\,\mathrm{cm}^3$ einer $1\,\mathrm{g/cm^3}$- und $30\,\mathrm{cm}^3$-Flüssigkeit einer zweiten $2\,\mathrm{g/cm^3}$-Flüssigkeit gemischt. Die Massen sind $1\cdot40=40\,\mathrm{g}$ und $2\cdot30=60\,\mathrm{g}$. Wenn Masse konserviert wird, ist die Summe $40+60=100\,\mathrm{g}$.

Nach dem Mischen beträgt das gemessene Volumen $65\,\mathrm{cm}^3$, weniger als die Summe $40+30=70\,\mathrm{cm^3}$. In diesem Fall sind die Volumina nicht additiv. Die Dichte beträgt $\dfrac{100}{65}\,\mathrm{g/cm^3}$, d.h. etwa $1{,}54\,\mathrm{g/cm^3}$. Das gemessene Endvolumen wird verwendet, da es das Volumen ist, das die Mischung einnimmt. Der Wert $40+30$ würde $\dfrac{100}{70}\simeq1{,}43\,\mathrm{g/cm^3}$ geben und eine Additivitätshypothese annehmen, die hier nicht erfüllt ist.
:::

:::esempio{#masse-uguali titolo="Ein Gemisch aus gleichen Massen"}
Zwei Komponenten von $120\,\mathrm{g}$ haben jeweils Dichten von $2$ und $6\,\mathrm{g/cm^3}$. Ihre ersten Bände sind mit $V=\dfrac{m}{\rho}$ gefunden und sind $\dfrac{120}{2}=60\,\mathrm{cm^3}$ und $\dfrac{120}{6}=20\,\mathrm{cm^3}$. Wenn das Gesamtvolumen ihre Summe ist, dann $V=60+20=80\,\mathrm{cm^3}$. Die Gesamtmasse beträgt $120+120=240\,\mathrm{g}$, also $\rho_{\mathrm{mix}}=\dfrac{240}{80}=3\,\mathrm{g/cm^3}$. Die weniger dichte Komponente nimmt $\dfrac{60}{80}=\dfrac34$ des Volumens ein und trägt zur Hälfte der Masse bei.

Das arithmetische Mittel der Dichten, $\dfrac{2+6}{2}=4\,\mathrm{g/cm^3}$, würde erhalten, wenn die beiden Bände gleich wären. Um dies zu überprüfen, soll $f$ der **Volumenanteil** der dichteren Komponente sein, d.h. sein Volumen wird durch das Gesamtvolumen geteilt. Die weniger dichte Komponente nimmt den restlichen Anteil, $1-f$ ein. Ein Kubikzentimeter Mischung enthält $f\,\mathrm{cm^3}$ der dichteren Komponente, mit $6f$ Gramm Masse und $(1-f)\,\mathrm{cm^3}$ der anderen, mit $2(1-f)$ Gramm Masse. Daher gilt
$$
\rho_{\mathrm{mix}}=2(1-f)+6f=2+4f
\qquad\text{in }\mathrm{g/cm^3}.
$$
Hier $f=\dfrac{20}{80}=\dfrac14$ und die Formel gibt $2+4\cdot\dfrac14=3$. $4\,\mathrm{g/cm^3}$ erreicht, erfordert $2+4f=4$, das heißt $4f=2$ und $f=\dfrac12$.

::grafico{f="2+0.04*x" xmin=0 xmax=100 ymin=1.5 ymax=6.5 punti="25,3,pieno,A;50,4,pieno,B" nomi="Quota in volume (%),ρ (g/cm³)" titolo="A entspricht gleichen Massen. In B nimmt der dichtere Stoff die Hälfte des Volumens ein."}

Im Diagramm zeigt die horizontale Achse den Volumenanteil der dichteren Komponente, d.h. den Anteil $f$, der als Prozentsatz geschrieben wird. Die Grafik gibt die Dichte einer Komposition an, oder die Zusammensetzung, die eine bestimmte Dichte ergibt.
:::

## Masse-Volumen-Diagramm

:::osservazione{#grafico titolo="Dichte als Steigung"}
Mehrere Teile des gleichen homogenen Materials werden gemessen und jeweils als Punkt auf einem Graphen dargestellt. Das Volumen geht auf die horizontale Achse, die Achse von **abscissas**(x-Achse), und die Masse auf der vertikalen Achse, die Achse von **ordinaten** (y-Achse). Das Gesetz $m=\rho V$ beschreibt eine Gerade durch die **Ursprung**, der Punkt, an dem die beiden Achsen zusammentreffen, weil das Volumen Null der Masse entspricht.

Die **Slope** einer Geraden ist, wie viel sie für jede waagerecht bewegte Einheit steigt. Bei zwei Punkten der Geraden ist die Steigung $\dfrac{\Delta m}{\Delta V}$. Der griechische Buchstabe $\Delta$ (delta) bezeichnet die Differenz zwischen zwei Werten derselben Menge. Ein Material von $2\,\mathrm{g/cm^3}$ hat Masse $2\,\mathrm{g}$ mal $1\,\mathrm{cm^3}$ und $8\,\mathrm{g}$ mal $4\,\mathrm{cm^3}$, also
$$
\frac{\Delta m}{\Delta V}=\frac{8-2}{4-1}=\frac{6}{3}=2.
$$
Die Steigung ist gleich der Dichte. Mit Masse in Gramm und Volumen in Kubikzentimetern hat es Einheiten von $\mathrm{g/cm^3}$.

Auf dem Diagramm ist eine steilere Gerade mehr Masse für das gleiche Volumen, d.h. eine höhere Dichte hinzugefügt. In der Abbildung wird das Volumen der $4\,\mathrm{cm^3}$, Punkt $A$ hat Masse $8\,\mathrm{g}$ und die $B$ hat Masse $12\,\mathrm{g}$.

Das Umdrehen der Achsen kehrt das Verhältnis um. Bei der Masse auf der horizontalen Achse und dem Volumen auf der vertikalen Achse beträgt die Steigung $\dfrac{\Delta V}{\Delta m}$, was $\dfrac{1}{\rho}$ entspricht und in $\mathrm{cm^3/g}$ gemessen wird.
:::

::grafico{f="2*x;3*x" xmin=0 xmax=5 ymin=0 ymax=16 nomi="V (cm³),m (g)" legenda="ρ = 2 g/cm³;ρ = 3 g/cm³" punti="4,8,pieno,A;4,12,pieno,B" titolo="Bei gleichem Volumen ergibt die steilere Gerade die größere Masse"}

:::esempio{#intercetta titolo="Tara und Steigung trennen"}
Ein Behälter wird mehrmals gewogen, wobei verschiedene Volumen derselben Flüssigkeit in sich eingeschlossen sind. Die Waage zeigt die Gesamtmasse an, Behälter plus Flüssigkeit. Zwei Messungen geben die Paare $(10;70)$ und $(30;110)$, wobei die erste Zahl das Volumen in Kubikzentimetern und die zweite die Gesamtmasse in Gramm ist.

Zwischen den beiden Messungen ändert sich nur die Menge an Flüssigkeit. Die Steigung beträgt $\dfrac{110-70}{30-10}=\dfrac{40}{20}=2\,\mathrm{g/cm^3}$ und ist die Flüssigkeitsdichte.

In der ersten Messung haben die $10\,\mathrm{cm^3}$ Flüssigkeitsmassen $2\cdot10=20\,\mathrm{g}$, so dass die Masse bei Nullvolumen $70-2\cdot10=50\,\mathrm{g}$ ist, die Tara. Auf dem Graphen ist es die Koordinaten des Punktes, an dem die Gerade auf die vertikale Achse trifft, die als **Intercept** bezeichnet wird. Die Gerade hat Gleichung $m=50+2V$ und geht nicht durch den Ursprung.

Die Verteilung der Gesamtmasse durch das Volumen einer einzelnen Messung würde die Tare umfassen. Die erste Messung würde $\dfrac{70}{10}=7\,\mathrm{g/cm^3}$ ergeben, einen Wert, der die Flüssigkeitsdichte überschätzt.
:::

:::esempio{#grafici-con-tara titolo="Zwei Gefäße mit demselben Messwert"}
Zwei verschiedene Flüssigkeiten werden in Behälter $A$ und $B$ gegossen. Die gemessenen Geraden sind
$$
m_A=42+1{,}2V,
\qquad
m_B=18+2{,}4V,
$$
mit Volumen in Kubikzentimetern und Gesamtmasse in Gramm. In jeder Formel ist die erste Zahl die Tara, d.h. die Masse bei Nullvolumen, und die Zahl, die $V$ multipliziert, ist die Flüssigkeitsdichte.

A Vakuum hat eine größere Masse von $A$, die Tara von $42\,\mathrm{g}$. Die Flüssigkeit von $B$ ist dicker, da ihre Masse je Kubikzentimeter um $2{,}4\,\mathrm{g}$ wächst, das Doppelte der anderen Flüssigkeit.

Um den Umfang zu finden, in dem die Skala dieselbe Lesart gibt, werden die beiden Koordinaten, das heißt die beiden Gesamtmassen, gleich gesetzt:
$$
\begin{aligned}
42+1{,}2V&=18+2{,}4V\\[6pt]
42-18&=2{,}4V-1{,}2V\\[6pt]
24&=1{,}2V\\[6pt]
V&=\frac{24}{1{,}2}=20.
\end{aligned}
$$
Das benötigte Volumen ist $V=20\,\mathrm{cm^3}$. Die gemeinsame Messwert ist $42+1{,}2\cdot20=66\,\mathrm{g}$.

Die Masse der Flüssigkeit beträgt $1{,}2\cdot20=24\,\mathrm{g}$ in $A$ und $2{,}4\cdot20=48\,\mathrm{g}$ in $B$. Die Werte stimmen überein, weil die extra $24\,\mathrm{g}$ Flüssigkeit in $B$ gleich dem Unterschied zwischen dem Unkraut, $42-18=24\,\mathrm{g}$.

::grafico{f="42+1.2*x;18+2.4*x" xmin=0 xmax=35 ymin=0 ymax=110 punti="20,66,pieno,E" nomi="V (cm³),m (g)" legenda="\mathrm{A};\mathrm{B}" titolo="Im Schnittpunkt E ist die Gesamtmasse trotz unterschiedlicher Tara und Dichte gleich."}

Bei Volumen kleiner als $20\,\mathrm{cm^3}$ ist die Gerade $A$ höher, bei größeren Volumen ist die Gerade $B$ höher.
:::

:::attenzione{#controllo-terza-misura titolo="Die Steigung mit einem weiteren Messwert überprüfen"}
Für ein Behältnis werden $52\,\mathrm{g}$ Vakuum und $72\,\mathrm{g}$ nach Zugabe einer Flüssigkeit $10\,\mathrm{cm^3}$ gemessen. Diese beiden Werte geben den Tare, $52\,\mathrm{g}$ und die Steigung $\dfrac{72-52}{10}=2\,\mathrm{g/cm^3}$. Die Zeile $m=52+2V$ ist das **Modell**, das heißt die Regel, die verwendet wird, um die anderen Werte vorherzusagen. Wenn das gleiche Modell bis zu $30\,\mathrm{cm^3}$ hält, beträgt die prognostizierte Gesamtmasse $52+2\cdot30=112\,\mathrm{g}$.

Eine dritte Messwert, gemacht mit $30\,\mathrm{cm^3}$ Flüssigkeit, gibt $116\,\mathrm{g}$ und übertrifft die Vorhersage von $116-112=4\,\mathrm{g}$. Sind die Daten exakt, liegen die drei Punkte nicht auf einer einzigen Geraden. Zwischen der zweiten und dritten Messung ist die Zunahme nämlich von $116-72=44\,\mathrm{g}$ von $30-10=20\,\mathrm{cm^3}$, das heißt $\dfrac{44}{20}=2{,}2\,\mathrm{g/cm^3}$, anders als $2\,\mathrm{g/cm^3}$.

Der Vergleich zeigt, dass das Modell oder die Messungen überprüft werden müssen. Allein aus dieser Abweichung lässt sich nicht schließen, ob sich die Flüssigkeit verändert hat, die Waage falsch anzeigte oder das Volumen ungenau abgelesen wurde.
:::
