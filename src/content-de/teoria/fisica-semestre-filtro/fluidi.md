---
titolo: "Fluidmechanik und Modelle des Blutkreislaufs"
sommario: "Relativdruck und Absolutdruck, hydrostatisches Gleichgewicht und Auftrieb, Massen- und Energieerhaltung, Viskosität und hydraulische Netzwerke, Grenzflächen und Kapillarität."
---
:::osservazione{titolo="Drei Bilanzen für Fluide"}
Ein **Fluid** ist ein Stoff, der fließen kann, also eine Flüssigkeit oder ein Gas. Dieses Kapitel hat drei Teile. Im ersten geht es um ruhende Fluide, bei denen der Druck von der Tiefe abhängt. Im zweiten untersuchen wir strömende Fluide anhand der Massen- und Energieerhaltung sowie der inneren Reibung, die man Viskosität nennt. Der dritte Teil behandelt die Oberfläche von Flüssigkeiten, die sich wie eine gespannte Haut verhält. Die Beispiele stammen überwiegend aus dem Blutkreislauf und der Atmung.
:::

## Aggregatzustände, Dichte und Druck

:::osservazione{titolo="Festkörper, Flüssigkeiten und Gase"}
Ein Festkörper hat seine eigene Form und sein Volumen. Eine Flüssigkeit hat keine eigene Form und nimmt die ihres Behälters. Flüssigkeiten sind zweierlei.

- Ein **flüssig** hat ein eigenes Volumen. Es ist fast **unkompressibel**, d.h. seine Dichte bleibt praktisch gleich, auch wenn der Druck stark steigt.
- Ein **Gas** hat kein festes Volumen und füllt den gesamten verfügbaren Raum aus. Es ist kompressibel, seine Dichte ändert sich also mit dem Druck.
:::

:::definizione{#pressione-densita titolo="Dichte und Druck"}
Zwei Mengen beschreiben eine Flüssigkeit. Die **Dichte** $\rho$ ist die Masse in einer Volumeneinheit. **Druck** $p$ ist die Kraft, die senkrecht auf eine Fläche wirkt, geteilt durch die Fläche der Oberfläche.
$$
\rho=\dfrac{m}{V},\qquad p=\dfrac{F_\perp}{A}.
$$
Die Dichte wird im $\mathrm{kg/m^3}$ gemessen. Das Wasser hat eine Dichte von $1000\,\mathrm{kg/m^3}$ und Blut um $1060\,\mathrm{kg/m^3}$. Der Druck wird in Pascal, $\mathrm{Pa}=\mathrm{N/m^2}$ gemessen. In der Flüssigkeit in der Ruhe ist der Druck an einem Punkt in allen Richtungen gleich, also ist es ein Skalar. Die Kraft, die die Flüssigkeit an einer Wand ausübt, ist immer senkrecht zur Wand.
:::

:::osservazione{titolo="Kraft, Bezugspunkt und Umrechnungen"}
Die Definition lautet $F=pA$. Dieselbe Kraft auf einem kleineren Gebiet erzeugt einen größeren Druck. Eine Person mit einem Gewicht von $700\,\mathrm{N}$ stehend auf zwei Schuhen mit einem Gesamtfläche von $350\,\mathrm{cm^2}=0{,}035\,\mathrm{m^2}$ übt auf dem Boden einen Druck von $\dfrac{700}{0{,}035}=2{,}0\cdot10^4\,\mathrm{Pa}$. Auf den Stilettoabsätzen der Gesamtfläche $2\,\mathrm{cm^2}$ ist der Druck 175 mal größer.

Der Druck wird in zweierlei Hinsicht ausgedrückt, je nach dem Wert, der als Null genommen wird.

- Die **Absolutdruck** wird aus dem Vakuum gemessen. Es ist immer positiv.
- Die **Relativdruck** der Unterschied zwischen absolutem und atmosphärischem Druck. Es ist das von fast allen Instrumenten gezeigte, einschließlich des Sphygmomanometers, das zur Messung des Blutdrucks verwendet wird.
$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{atm}}.
$$
Ein Unterdruck zeigt einen absoluten Druck unterhalb der Atmosphäre an. Mit $p_{\mathrm{atm}}=101\,\mathrm{kPa}$ entspricht ein Manometerdruck von $-20\,\mathrm{kPa}$ einem absoluten Druck von $101-20=81\,\mathrm{kPa}$, wie in der Abbildung. In der Differenz zwischen zwei Drücken stoppt der atmosphärische Druck, so dass der Unterschied in beiden Richtungen gleich ist.

In der Medizin wird der Druck mit $1\,\mathrm{mmHg}\simeq133{,}3\,\mathrm{Pa}$ in Millimeter Quecksilber gemessen. Die Standardatmosphäre ist $1\,\mathrm{atm}=101325\,\mathrm{Pa}=760\,\mathrm{mmHg}$. Ein Blutdruck von $120\,\mathrm{mmHg}$ ist ein relativer Blutdruck und entspricht $120\cdot133{,}3\simeq1{,}6\cdot10^4\,\mathrm{Pa}$. Für Volumen und Flächen werden die Umbauten $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$, $1\,\mathrm{mL}=10^{-6}\,\mathrm{m^3}$ und $1\,\mathrm{cm^2}=10^{-4}\,\mathrm{m^2}$ benötigt.

![Skala mit absolutem Druck von 81 kPa, atmosphärischem Druck von 101 kPa und relativer Differenz von weniger als 20 kPa.](/figure/fisica-semestre-filtro/fluidi/pressure-it.svg)
:::

## Hydrostatisches Gleichgewicht und Manometer

:::osservazione{titolo="Bilanz einer ruhenden Flüssigkeitssäule"}
In einer Flüssigkeit beim Ruhedruck steigt mit der Tiefe, weil jede Schicht das Gewicht der Flüssigkeit darüber unterstützt. Betrachten Sie eine vertikale Säule der Flüssigkeit, der Grundfläche $A$ und der Höhe $h$. Auf der Oberseite ist der Druck $p_0$ und auf der Unterseite ist es $p$. Die Säule ist in Ruhe, so dass die Aufwärtskraft auf der Basis, $pA$, gleicht die Abwärtskraft auf der Oberseite, $p_0A$, plus das Gewicht der Säule, $\rho Ahg$. Von $pA=p_0A+\rho Ahg$, geteilt durch $A$, wird das folgende Gesetz erhalten.
:::

:::teorema{#stevino titolo="Hydrostatisches Grundgesetz"}
In einer Flüssigkeit in Restdichte $\rho$ liegt der Druck in der Tiefe $h$ unterhalb eines Wertes, bei dem der Druck $p_0$ beträgt:
$$
p=p_0+\rho gh.
$$
Die Fläche $A$ erscheint nicht. Der Druck hängt daher nur von der Tiefe und nicht von der Form oder Breite des Behälters ab. Daraus folgt, dass zwei Punkte in gleicher Höhe, in derselben Flüssigkeit in Ruhe ohne Unterbrechung zwischen ihnen, den gleichen Druck haben. Im Wasser steigt der Druck um etwa $1\,\mathrm{atm}$ pro $10\,\mathrm{m}$, weil $1000\cdot9{,}81\cdot10\simeq9{,}8\cdot10^4\,\mathrm{Pa}$.
:::

:::osservazione{titolo="Gefäße und Flüssigkeitssäulen im Manometer"}
Stevins Gesetz ist das Arbeitsprinzip von Instrumenten, die Druck mit einer Flüssigkeitssäule messen.

Die **U-Manometer** ist ein U-förmiges Rohr, das eine Flüssigkeit enthält. Ein Arm ist mit dem Gas verbunden, dessen Druck gemessen werden soll, der andere ist offen für die Luft. Wenn das Gas einen Druck über der Atmosphäre hat, drückt es die Flüssigkeit in seinen eigenen Arm und lässt sie im anderen steigen. Der Unterschied in der Höhe $\Delta h$ zwischen den beiden Armen gibt den Relativdruck des Gases, $p_{\mathrm{gas}}-p_{\mathrm{atm}}=\rho g\Delta h$. Im Allgemeinen steigt der Druck an einem Rohr, das Flüssigkeiten in Ruhe enthält, um $\rho gh$, wenn man um $h$ sinkt und um dieselbe Menge sinkt, wenn man nach oben geht. Wenn es mehr als eine Flüssigkeit gibt, wird in jeder Dehnung die Dichte der vorhandenen Flüssigkeit verwendet.

Das **Torricelli-Barometer** misst den atmosphärischen Druck. Es ist ein Rohr voller Quecksilber, oben geschlossen und in einer Schüssel Quecksilber invertiert. Das Quecksilber fällt bis die Säule etwa $760\,\mathrm{mm}$ hoch ist, und ein fast leerer Raum bleibt darüber. Der atmosphärische Druck, der auf die Schale wirkt, unterstützt die Säule:
$$
p_{\mathrm{atm}}-p_{\mathrm{top}}=\rho_{\mathrm{Hg}}gh.
$$
Der Druck $p_{\mathrm{top}}$ über der Säule ist fast Null, also $p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh$. Mit $\rho_{\mathrm{Hg}}=13600\,\mathrm{kg/m^3}$ und $h=0{,}760\,\mathrm{m}$ erhalten wir $13600\cdot9{,}81\cdot0{,}760\simeq1{,}01\cdot10^5\,\mathrm{Pa}$. Das Quecksilber wird in der Maßeinheit aus diesem Instrument gewonnen. Die Höhe $h$ wird vertikal gemessen, auch wenn das Rohr geneigt ist.
:::

:::esempio{titolo="Ein Höhenunterschied"}
Bei einer Person stehen das Herz und ein Punkt des Arms unten sind in der Höhe etwa $0{,}40\,\mathrm{m}$. Blut hat eine Dichte von $1060\,\mathrm{kg/m^3}$. Wenn das Blut in Ruhe wäre, wäre der Druckunterschied zwischen den beiden Punkten:
$$
\Delta p=1060\cdot9{,}81\cdot0{,}40\,\mathrm{Pa}
\simeq4{,}16\cdot10^3\,\mathrm{Pa}\simeq31{,}2\,\mathrm{mmHg}.
$$
Der Druck ist am unteren Punkt größer. Aus diesem Grund wird der Blutdruck am Arm gemessen, der in der Höhe des Herzens gehalten wird: In einer anderen Höhe würde das Instrument einen Wert von mehr oder niedriger um einige Zehnen von mmHg zeigen.
:::

:::osservazione{titolo="Das hydrostatische Diagramm lesen"}
![Relativer Druck in ruhigem Wasser: Gerade von Null bis 19,62 kPa zwischen Null und zwei Meter Tiefe.](/figure/fisica-semestre-filtro/fluidi/hydrostatic-it.svg)
:::

## Pascal und Archimedes

:::osservazione{titolo="Druckerhöhung in der Presse"}
Eine in einem Behälter eingeschlossene Flüssigkeit überträgt Druckänderungen. Wird ein Kolben gedrückt, steigt der Druck an allen Stellen der Flüssigkeit um dieselbe Menge. Dies ist die Grundlage der **hydraulischen Presse**, die aus zwei miteinander verbundenen Zylindern mit unterschiedlichem Bereich, voller Flüssigkeit, jeweils mit einem Kolben geschlossen wird.
:::

:::teorema{#pascal-archimede titolo="Druckübertragung und Auftrieb"}
Die **Pascal-Prinzip** Es wird behauptet, dass eine Druckänderung, die auf eine geschlossene Flüssigkeit angewandt wird, an allen Stellen der Flüssigkeit unverändert übertragen wird. In der Hydraulikpresse ist der Druck unter den beiden Kolben gleich, also:
$$
\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}.
$$
Eine kleine Kraft auf den kleinen Kolben erzeugt eine große Kraft auf den großen Kolben. Mit $A_2=10A_1$ ist die Kraft zehnmal größer.

**Archimedes-Prinzip** besagt, dass ein Körper, der in eine Flüssigkeit eingetaucht ist, eine direkte Kraft nach oben erhält, die **Archimedes-Spinst** genannt wird, gleich dem Gewicht des Körpers, der sich bewegt:
$$
F_A=\rho_f gV_{\mathrm{sub}}.
$$
$\rho_f$ ist die Flüssigkeitsdichte, nicht die des Körpers, und $V_{\mathrm{sub}}$ ist das Volumen des eingetauchten Teils. Ein Körper mit einem Volumen von $2\,\mathrm{L}=2\cdot10^{-3}\,\mathrm{m^3}$, der in Wasser getaucht ist, erhält einen Schub von $1000\cdot9{,}81\cdot2\cdot10^{-3}\simeq19{,}6\,\mathrm{N}$, was auch immer das Material ist, aus dem es gemacht wird.
:::

:::osservazione{titolo="Schwimmen und Zwangskräfte"}
Die Leistungsfähigkeit besteht, weil der Druck mit der Tiefe steigt. Die untere Seite des Körpers ist tiefer als die obere, so dass die Flüssigkeit drückt es nach oben mit einer Kraft größer als die, mit der es drückt die obere Seite nach unten. Zwei Kräfte wirken auf den Körper, Gewicht nach unten und Auftrieb nach oben, und der Vergleich zwischen ihnen bestimmt, was passiert.

- Ist die Dichte des Körpers größer als die der Flüssigkeit, so übersteigt das Gewicht den Auftrieb und der Körper sinkt.
- Wenn es kleiner ist, übersteigt die Auftriebskraft das Gewicht und der Körper steigt, bis er schwebt, mit einem Teil davon aus der Flüssigkeit.

Ein schwimmender Körper ist im Gleichgewicht, so dass der Auftrieb auf dem eingetauchten Teil gleich dem Gewicht, $\rho_fgV_{\mathrm{sub}}=\rho_cgV$. Der eingetauchte Anteil des Volumens folgt:
$$
\dfrac{V_{\mathrm{sub}}}{V}=\dfrac{\rho_c}{\rho_f}.
$$
Eis hat eine Dichte von $917\,\mathrm{kg/m^3}$. Im Meerwasser, Dichte $1025\,\mathrm{kg/m^3}$, ist der eingetauchte Teil $\dfrac{917}{1025}\simeq0{,}89$. Rund 11% eines Eisbergs entstehen daher.

Für einen vollständig eingetauchten Körper ist der Auftrieb nicht von der Tiefe abhängig, da das verdrängte Volumen gleich bleibt. Ein Körper, der dichter ist als die Flüssigkeit, hängt von einer Schnur und taucht, zieht die Schnur mit einer Kraft $T=mg-F_A$, weniger als ihr Gewicht. Das Wiegen eines Körpers in Luft und Wasser gibt daher sein Volumen.

In der hydraulischen Presse die Flüssigkeit verlassen einen Zylinder in den anderen, so dass die Volumen bewegt sind gleich, $A_1s_1=A_2s_2$, wo $s$ ist die Verschiebung jedes Kolbens. Der große Kolben bewegt sich weniger als der kleine. Die Arbeit ist auf beiden Seiten gleich, $F_1s_1=F_2s_2$: Die Presse vervielfacht Kraft und nicht Energie.

![Kräfte auf einem schwimmenden Würfel: gleiches Gewicht und Schub, mit 60 Prozent des Volumens untergetaucht.](/figure/fisica-semestre-filtro/fluidi/buoyancy-it.svg)
:::

## Volumenstrom und Kontinuitätsgleichung

:::osservazione{titolo="Geschwindigkeit und Volumenstrom"}
Für eine Flüssigkeit, die in einem Rohr fließt, werden zwei Mengen verwendet. Die **Geschwindigkeit** $v$ zeigt an, wie schnell sich die Flüssigkeit bewegt. **Die Fluggeschwindigkeit** $Q$ zeigt an, wie viel Volumen Flüssigkeit einen Abschnitt des Rohres in einer Sekunde durchquert. Das Herz eines Erwachsenen zum Beispiel hat eine Durchflussrate von etwa $5\,\mathrm{L/min}$.
:::

:::teorema{#continuita titolo="Massenerhaltung"}
Der **Volumendurchsatz** ist das Volumen, das einen Abschnitt durch die Zeit geteilt, $Q=\dfrac{\Delta V}{\Delta t}$ und wird in $\mathrm{m^3/s}$ gemessen. Es entspricht der Fläche $A$ des Abschnitts multipliziert mit der mittleren Geschwindigkeit $\bar v$ der Flüssigkeit. In einer Sekunde durchquert tatsächlich ein Zylinder der Flüssigkeit der Basis $A$ und der Höhe $\bar v$ den Abschnitt. Der **Massenstrom** $\dot m$ ist die Masse, die den Abschnitt in einer Sekunde durchquert.
$$
Q=A\bar v,\qquad \dot m=\rho Q.
$$
In einem Rohr ohne Lecks oder Äste, in dem sich die Bewegung im Laufe der Zeit nicht ändert (**stabiler** Fluss), entspricht die Masse, die in einer Sekunde eintritt, der Masse, die geht. Dies ist die **Kontinuitätsgleichung**:
$$
\rho_1A_1\bar v_1=\rho_2A_2\bar v_2.
$$
Für eine Flüssigkeit ist die Dichte konstant und stoppt, also $A_1\bar v_1=A_2\bar v_2$: der Durchfluss ist in jedem Abschnitt gleich. Wo das Rohr die Flüssigkeit verengt, fließt sie schneller und wo es sich erweitert, fließt es langsamer.
:::

:::osservazione{titolo="Erhaltung, Ansammlung und Querschnittsflächen"}
Für ein Rohr von kreisförmigem Abschnitt $A=\pi r^2$ hängt die Fläche vom Quadrat des Radius ab. Wenn der Radius halbiert, wird die Fläche zu einem Viertel und die Geschwindigkeit vervierfacht.

Die Gleichung gilt auch, wenn sich das Rohr in mehrere Zweige teilt. An einer Kreuzung entspricht der Eingangsstrom der Summe der Ausgangsstrommengen. In der Durchblutung hat die Aorta einen Abschnitt von etwa $3\,\mathrm{cm^2}$ und Blut fließt in ihr bei etwa $30\,\mathrm{cm/s}$. Kapillaren sind extrem dünn, aber es gibt Milliarden von ihnen, und ihre Gesamtfläche beträgt etwa $3000\,\mathrm{cm^2}$, tausendmal so viel wie die Aorta. Der Volumenstrom ist gleich. Die Geschwindigkeit in den Kapillaren beträgt daher nur ein Tausendstel, also etwa $0{,}3\,\mathrm{mm/s}$. Diese Langsamkeit gibt die Zeit für den Austausch mit den Geweben.

Die Kontinuitätsgleichung drückt die Erhaltung der Masse aus, so dass sie auch für zähflüssige Flüssigkeiten gilt. Für ein Gas, dessen Dichte sich entlang des Rohres ändert, wird der Massenstrom und nicht der Volumendurchsatz konserviert.

![Zwei runde Durchmesserabschnitte im Verhältnis zwei zu eins: Bereiche im Verhältnis vier zu eins und Geschwindigkeit im Verhältnis eins zu vier.](/figure/fisica-semestre-filtro/fluidi/continuity-it.svg)
:::

## Bernoulli-Gleichung und Querschnittsänderungen

:::osservazione{titolo="Arbeit der Druckkräfte"}
Bernoullis Gleichung ist die Erhaltung der Energie, die auf eine fließende Flüssigkeit angewendet wird. Ein Volumen von Flüssigkeit hat kinetische Energie, weil es sich bewegt, und potentielle Energie, weil es auf einer bestimmten Höhe liegt. Zusätzlich drückt die Flüssigkeit dahinter und arbeitet daran, im Verhältnis zum Druck. Wenn es keine Reibung gibt, bleibt die Summe dieser drei Beiträge entlang der Leitung konstant.
:::

:::teorema{#bernoulli titolo="Energiebilanz eines idealen Fluids"}
Für eine **ideale Flüssigkeit**, d. h., unkompressibel und ohne Viskosität, im stetigen Durchfluss entlang des Rohres:
$$
p+\dfrac12\rho v^2+\rho gz=\text{konstant}.
$$
Die drei Terme sind Energien pro Volumeneinheit und haben die Einheit eines Drucks. Der Begriff $p$ ist der Druck der Flüssigkeit. Der Begriff $\dfrac12\rho v^2$ ist die kinetische Energie pro Volumeneinheit. Der Begriff $\rho gz$ ist die potentielle Energie pro Volumeneinheit, wobei $z$ die Höhe nach oben gemessen wird. Wenn einer der drei zunimmt, sinkt die Summe der beiden anderen um den gleichen Betrag.
:::

:::osservazione{titolo="Anwendungen und Grenzen der Bernoulli-Gleichung"}
In einem horizontalen Rohr ist die Höhe konstant und die Gleichung reduziert sich auf $p+\dfrac12\rho v^2=\text{konstant}$. Wo die Flüssigkeit schneller ist, ist der Druck niedriger. Zusammen mit der Kontinuitätsgleichung folgt, dass in einer Verengung Geschwindigkeit steigt und Druck sinkt. In der Abbildung weiter geht Wasser von $1\,\mathrm{m/s}$ bis $3\,\mathrm{m/s}$ und der Druck sinkt um $\dfrac12\cdot1000\cdot(3^2-1^2)=4000\,\mathrm{Pa}$.

Ein zweiter Fall ist die Entleerung eines offenen Tanks durch ein kleines Loch, in einer Tiefe von $\Delta h$ unterhalb der Oberfläche. An der Oberfläche und am Ausgang des Lochs ist der Druck atmosphärisch, und die Oberfläche fällt so langsam, dass ihre Geschwindigkeit vernachlässigt wird. Bernoullis Gleichung gibt dann $\rho g\Delta h=\dfrac12\rho v^2$, daher **Torricelli's Gesetz**:
$$
v=\sqrt{2g\Delta h}.
$$
Es ist die gleiche Geschwindigkeit wie die eines Körpers, der aus der Ruhe von der Höhe $\Delta h$ fällt. Von einem Loch $0{,}80\,\mathrm{m}$ unter der Oberfläche geht das Wasser bis $\sqrt{2\cdot9{,}81\cdot0{,}80}\simeq4{,}0\,\mathrm{m/s}$. Der Wert ist ideal und reduziert ihn in einer realen Tankreibung leicht.
:::

:::osservazione{#circolazione titolo="Stenose, Aneurysma und Druckrückgewinnung"}
Die beiden Gleichungen beschreiben zwei Veränderungen der Blutgefäße. Bei einer **stenose**, d.h. einer Verengung einer Arterie, nimmt der Abschnitt ab. Dort fließt das Blut schneller und sein Druck an der Wand ist niedriger. In einem **aneurysm**, das heißt, eine Dilatation, steigt der Abschnitt. Das Blut verlangsamt sich und der Druck an der Wand ist höher, was dazu führt, die Dilatation weiter zu erweitern. Das ideale Modell ist eine erste Annäherung. In der realen Blutreibung löst Energie ab, so dass der Druck nach einer Stenose niedriger bleibt als stromaufwärts und die Gefäßwände sind elastisch.
:::

:::osservazione{titolo="Energieterme vergleichen"}
![Ideale horizontale Bilanz: Die Geschwindigkeit von 1 auf 3 Meter pro Sekunde erhöht, der statische Druck sinkt um 4 kPa und die Energiesumme bleibt konstant.](/figure/fisica-semestre-filtro/fluidi/bernoulli-it.svg)
:::

## Viskosität und Strömungsformen

:::osservazione{titolo="Ursprung der viskosen Schubspannung"}
Reale Flüssigkeiten haben innere Reibung, genannt **viskosität**. Honig ist viskoser als Wasser. Die Flüssigkeit wird als in dünne Schichten unterteilt betrachtet, die übereinander gleiten. Die Schicht in Kontakt mit einer stationären Wand ist in Ruhe, und Schichten weiter weg sind nach und nach schneller. Jede Schicht verlangsamt das schnellere, das daneben gleitet. Daher ist eine Kraft erforderlich, um die Bewegung aufrecht zu erhalten, und die verbrauchte Energie wird zur Wärme.
:::

:::definizione{#viscosita titolo="Newtonsche Fluide und Strömungsformen"}
Die Reibungskraft zwischen zwei Schichten, geteilt durch den Kontaktbereich, wird als **Scharspannung** $\tau$ bezeichnet. In einer **Newtonian Fluid** ist es proportional dazu, wie schnell sich die Geschwindigkeit von einer Ebene zur nächsten ändert, das heißt, zum Geschwindigkeitsverlauf $\dfrac{dv}{dy}$:
$$
\tau=\eta\left|\dfrac{dv}{dy}\right|,
$$
Die Konstante $\eta$ ist die **viskosität** der Flüssigkeit und wird in $\mathrm{Pa\,s}$ gemessen. Das Wasser bei $20\,^\circ\mathrm{C}$ hat Viskosität $1{,}0\cdot10^{-3}\,\mathrm{Pa\,s}$ und Blut etwa $3{,}5\cdot10^{-3}\,\mathrm{Pa\,s}$. Wasser ist eine Newtonsche Flüssigkeit. Blut ist nur ungefähr eins, weil es Zellen und seine Viskosität ändert sich mit Geschwindigkeit und mit Gefäßdurchmesser enthält.
:::

:::osservazione{titolo="Strömungsformen und Reynolds-Zahl"}
Eine zähflüssige Flüssigkeit fließt in zwei Regimes.

- Im **laminar-Regime** gleiten die Schichten ohne Vermischung übereinander. Der Abfluss ist still.
- Im **turbulenten Regime** bilden sich unregelmäßige Wirbel und die Schichten vermischen sich. Der Fluss löst mehr Energie ab und erzeugt Lärm.

Laminar und stabil sind unterschiedliche Eigenschaften. Steady bedeutet, dass sich die Geschwindigkeit an jedem Punkt nicht im Laufe der Zeit ändert. Blutfluss in Arterien ist laminar und nicht stabil, weil es mit jedem Schlag pulsiert.

Das Regime wird mit der **Reynolds-Nummer** vorhergesagt. Für ein Rohr mit einem Durchmesser von $D$:
$$
\mathrm{Re}=\dfrac{\rho\bar vD}{\eta}
$$
Es ist eine reine Zahl. In einem geraden Rohr ist der Durchfluss laminar, wenn $\mathrm{Re}$ weniger als etwa 2000 ist und für viel größere Werte turbulent wird. Der Schwellenwert hängt von der Form des Kanals ab. In der Aorta, mit $\rho=1060\,\mathrm{kg/m^3}$, $\bar v=0{,}30\,\mathrm{m/s}$, $D=0{,}020\,\mathrm{m}$ und $\eta=3{,}5\cdot10^{-3}\,\mathrm{Pa\,s}$, erhalten Sie $\mathrm{Re}\simeq1800$. Der Abfluss ist laminar, nahe der Grenze. In einer Stenose steigt die Geschwindigkeit, der Fluss wird turbulent und erzeugt ein Rauschen, genannt ein Murmeln, das mit einem Stethoskop gehört wird.

![Standardisiertes Parabol-Laminarprofil: keine Geschwindigkeit an den Wänden, maximale Geschwindigkeit an der Achse, mittlere Geschwindigkeit gleich der Hälfte des Maximums.](/figure/fisica-semestre-filtro/fluidi/profile-it.svg)

Im laminaren Fluss in einem Rohr ist die Geschwindigkeit Null an der Wand und am größten auf der Achse, und sein Profil ist ein Parabola. Im Diagramm $x$ ist die Position entlang eines Durchmessers, mit dem Ursprung auf der Achse des Rohres.
:::

## Poiseuille-Gesetz und hydraulische Widerstände
:::teorema{#poiseuille titolo="Laminare Strömung in einem zylindrischen Rohr"}
Um einen viskosen Flüssigkeitsfluss in einem Rohr zu machen, ist ein Druckunterschied zwischen den beiden Enden erforderlich, der Reibung ausgleicht. Das **Pouseuille-Gesetz** gibt den Durchfluß einer neutonischen Flüssigkeit in einem steifen Zylinderrohr mit Radius $r$ und Länge $L$:
$$
Q=\dfrac{\pi r^4}{8\eta L}\Delta p,\qquad
R_h=\dfrac{8\eta L}{\pi r^4},\qquad \Delta p=R_hQ.
$$
In der Formel $\Delta p$ ist der Eingangsdruck minus Ausgangsdruck. Die Menge $R_h$ ist der **hydraulische Widerstand** des Rohres. Damit nimmt das Gesetz die Form $\Delta p=R_hQ$ an, ähnlich dem Ohmschen Gesetz über elektrische Schaltungen: Die Druckdifferenz entspricht der Spannung, der Durchfluss zum Strom. Der Widerstand steigt mit Viskosität und Länge und hängt von der vierten Leistung des Radius ab.
:::

:::osservazione{titolo="Voll entwickeltes Strömungsprofil und Druckverluste"}
Die Geschwindigkeit der Flüssigkeit im Abstand $s$ von der Achse des Rohrs ist:
$$
v(s)=\dfrac{\Delta p}{4\eta L}(r^2-s^2),\qquad
v_{\max}=2\bar v.
$$
Die Geschwindigkeit ist Null an der Wand, wo $s=r$ und die größte auf der Achse, wo $s=0$. Die maximale Geschwindigkeit ist doppelt so hoch wie die mittlere Geschwindigkeit.

Die Abhängigkeit von der vierten Kraft des Radius ist das wichtigste Ergebnis. Wenn der Radius halbiert, wird der Widerstand $2^4=16$ mal größer. Für die gleiche Druckdifferenz fällt der Durchfluss auf ein sechzehntes. Um den gleichen Durchfluss zu halten, ist ein Druckunterschied 16 mal größer erforderlich. Eine Reduzierung des Radius um 16% reicht aus, um die Durchflussrate zu halbieren, weil $0{,}84^4\simeq0{,}50$. Der Körper reguliert die Blutverteilung auf diese Weise: kleine Arterien verändern ihren Radius leicht und die Durchflussrate ändert sich stark.
:::

:::teorema{#resistenze-idrauliche titolo="Reihen- und Parallelschaltung"}
Mehrere angeschlossene Rohre sind einem einzigen Rohr gleichgestellt, mit einem gleichwertigen Widerstand $R_{\mathrm{eq}}$. Es gibt zwei Arten von Verbindung. Rohrleitungen **in Serie** sind nacheinander verbunden. Die gleiche Durchflussmenge durchläuft sie und die Druckunterschiede addieren sich, so dass die Widerstände addieren:
$$
R_{\mathrm{eq}}=\sum_iR_i.
$$
Die Pipes **parallel** starten vom gleichen Punkt und kommen am gleichen Punkt an. Sie haben die gleiche Druckdifferenz und ihre Durchflussraten addieren, so dass die Gegensätze der Widerstände addieren:
$$
\dfrac1{R_{\mathrm{eq}}}=\sum_i\dfrac1{R_i}.
$$
:::

:::osservazione{titolo="Netzwerke und Randbedingungen der Pumpe"}
In der Reihe ist der Ersatzwiderstand größer als jeder Widerstand. Parallel dazu ist es kleiner als das kleinste. Zwei gleiche Rohre parallel haben beispielsweise einen Ersatzwiderstand, der der Hälfte eines einzigen entspricht. Kapillaren sind Milliarden von Schiffen parallel, und deshalb ist ihr Gesamtwiderstand moderat, obwohl jeder eine enorme Resistenz hat.

Die durch Reibung in einem Rohr abgeführte Leistung ist $\mathcal P=\Delta p\,Q=R_hQ^2$. Das Herz eines Erwachsenen im Ruhezustand schiebt $Q=5\,\mathrm{L/min}\simeq8{,}3\cdot10^{-5}\,\mathrm{m^3/s}$ mit einem durchschnittlichen Blutdruckunterschied von etwa $100\,\mathrm{mmHg}\simeq1{,}3\cdot10^4\,\mathrm{Pa}$, so dass es dem Blut eine Leistung von etwa $1{,}1\,\mathrm{W}$.

![Serieles Netzwerk mit demselben Durchfluss und parallelem Netz mit demselben Druckunterschied; die Kombinationsgesetze sind separat angegeben.](/figure/fisica-semestre-filtro/fluidi/network-it.svg)
:::

## Oberflächenspannung und Laplace-Gesetz

:::osservazione{titolo="Grenzflächenenergie"}
Die Oberfläche einer Flüssigkeit verhält sich wie ein gestreckter elastischer Film. Moleküle in der Flüssigkeit werden von ihren Nachbarn in alle Richtungen angezogen. Die Oberflächen sind nur nach innen und seitlich angezogen, so dass die Oberfläche so weit wie möglich schrumpft. Aus diesem Grund ist ein freier Tropfen kugelförmig, da die Kugel die Form mit der kleinsten Oberfläche für ein bestimmtes Volumen ist und einige Insekten auf Wasser laufen.
:::

:::definizione{#laplace titolo="Ebene und gekrümmte Grenzflächen"}
**Oberflächenspannung** $\gamma$ misst diesen Effekt. Es ist die Kraft, mit der die Oberfläche an einem ihrer Kanten zieht, geteilt durch die Länge der Kante. Es ist auch die Energie, die benötigt wird, um die Oberfläche um eine Einheit Fläche zu erhöhen. Für Wasser bei $20\,^\circ\mathrm{C}$ ist es $0{,}073\,\mathrm{N/m}$ wert.
$$
[\gamma]=\mathrm{N/m}=\mathrm{J/m^2}.
$$
Eine gekrümmte Oberfläche, gerade weil sie unter Spannung steht, drückt auf die Flüssigkeit, die sie umschließt. Der Druck auf der konkaven Seite ist daher größer als auf der konvexen Seite. Die **Gesetz von Laplace** gibt diesen Unterschied in der Druck in Abhängigkeit von den beiden Warpstrahlen $R_1$ und $R_2$ der Fläche, gemessen in zwei senkrechten Richtungen:
$$
\Delta p=\gamma\left(\dfrac1{R_1}+\dfrac1{R_2}\right).
$$
Je gebogener die Oberfläche, d.h. je kleiner die Radien, desto größer der Druckunterschied.
:::

:::osservazione{titolo="Krümmungen und Anzahl der Grenzflächen"}
Es gibt vier Sonderfälle.

- **Sphäre** im Radius $r$, z. B. ein Tropfen oder eine Luftblase in einer Flüssigkeit. Beide Radien entsprechen $r$, also $\Delta p=\dfrac{2\gamma}{r}$.
- **Zylindr** im Radius $r$. Ein Radius ist $r$ und der andere unendlich, also $\Delta p=\dfrac{\gamma}{r}$.
- **Flache Oberflächen**. Beide Radien sind unendlich, also $\Delta p=0$.
- **Seifenblasen**. Die Wand ist ein Film mit zwei Oberflächen, eine innere und eine äußere, so dass die Wirkung doppelt ist: $\Delta p=\dfrac{4\gamma}{r}$.

Die **Lungenbläschen** (Alveolen) sind kleine, annähernd kugelförmige Hohlräume, die innen von einem Flüssigkeitsfilm bedeckt sind. Nach dem Laplace-Gesetz ist bei gleicher Oberflächenspannung ein umso höherer Druck nötig, um eine Alveole offen zu halten, je kleiner sie ist. Bei der Oberflächenspannung von reinem Wasser würden kleine Alveolen kollabieren. Der Flüssigkeitsfilm enthält jedoch **Surfactant**, der die Oberflächenspannung besonders in kleinen Alveolen senkt. Frühgeborene, die noch zu wenig Surfactant bilden, haben deshalb große Schwierigkeiten beim Atmen.

![Vergleich der Kurven: Ebene, Zylinder, Kugel mit einer Schnittstelle und Seifenblase mit zwei Schnittstellen.](/figure/fisica-semestre-filtro/fluidi/laplace-it.svg)
:::

## Kapillarität

:::osservazione{titolo="Geometrie des Meniskus"}
Die **capillarität** ist der Anstieg oder Abstieg einer Flüssigkeit in einem sehr dünnen Rohr, das Kapillare genannt wird. Es hängt von der Anziehungskraft zwischen Flüssigkeit und Wand ab. Wo die Flüssigkeitsoberfläche die Wand berührt, bildet sie einen Winkel mit ihr, der auf der flüssigen Seite gemessene **Kontaktwinkel** $\theta$ genannt wird. Wenn die Flüssigkeit mehr als zu sich selbst an der Wand angezogen wird, wie Wasser auf Glas, ist der Winkel weniger als $90^\circ$ und die Oberfläche in der Röhre, genannt der Meniskus, ist konkav. Die Flüssigkeit soll die Wand befeuchten. Wenn das Gegenteil geschieht, wie bei Quecksilber auf Glas, ist der Winkel größer als $90^\circ$ und der Meniskus ist konvex.
:::

:::teorema{#capillarita titolo="Kapillarer Aufstieg und Kapillardepression"}
In einem vertikalen Rohr mit Radius $r$ in eine Flüssigkeit getaucht, zieht die Oberflächenspannung die Flüssigkeit entlang des Kontaktumfangs von $2\pi r$ nach oben. Die Vertikalkomponente dieser Kraft ist $2\pi r\gamma\cos\theta$. Die Flüssigkeit steigt, bis diese Kraft dem Gewicht der erhöhten Säule, des Volumens $\pi r^2h$ entspricht. Die Gleichheit ergibt die Höhe $h$, bekannt als **Jurin's Gesetz**:
$$
2\pi r\gamma\cos\theta=\rho g\pi r^2h,
\qquad h=\dfrac{2\gamma\cos\theta}{\rho gr}.
$$
Die Höhe ist umgekehrt proportional zum Radius: in einem Rohr von halbem Radius steigt die Flüssigkeit doppelt so hoch. Für Wasser in einem Glasrohr mit $\theta\simeq0$ und $r=0{,}50\,\mathrm{mm}$, erhalten Sie $h=\dfrac{2\cdot0{,}072}{1000\cdot9{,}81\cdot5{,}0\cdot10^{-4}}\simeq2{,}9\,\mathrm{cm}$, wie in der Abbildung weiter unten.
:::

:::osservazione{titolo="Aufstieg, Absenkung und Grenzen des Modells"}
Das Vorzeichen $h$ hängt von $\cos\theta$ ab.

- Wenn $\theta<90^\circ$ das Kosinus positiv ist und die Flüssigkeit im Rohr steigt. Das ist der Fall für Wasser in Glas.
- Wenn $\theta>90^\circ$ das Kosinus negativ ist und die Flüssigkeit in der Röhre unter die äußere Ebene fällt. Dies ist der Fall für Quecksilber in Glas.
- Wenn $\theta=90^\circ$ das Niveau nicht ändert.

Das gleiche Gesetz wird aus Laplaces Gesetz. Unter einem konkaven Meniskus ist der Druck der Flüssigkeit niedriger als der der Luft, um eine Menge $\dfrac{2\gamma\cos\theta}{r}$. Die Flüssigkeit steigt, bis der Druck $\rho gh$ der Säule diesen Unterschied ausgleicht. Sobald das Gleichgewicht erreicht ist, bleibt die Flüssigkeit in Ruhe.

![Kapillarhöhe in Abhängigkeit vom Wasserstrahl mit Nullwinkel: 5,87 cm bis 0,25 mm, 2,94 cm bis 0,50 mm und 1,47 cm bis 1,00 mm.](/figure/fisica-semestre-filtro/fluidi/capillary-it.svg)
:::
