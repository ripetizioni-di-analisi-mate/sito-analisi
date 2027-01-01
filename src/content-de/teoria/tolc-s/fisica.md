---
titolo: "Physik für den TOLC-S"
sommario: "Messungen, Bewegungen, Kräfte, Energie, Fluide, Wärme, Wellen, Optik und Elektromagnetismus mit Modellen, Beispielen und Diagrammen sowie moderne Physik."
---

## Messungen, Einheiten und Vektoren

:::definizione{#misure titolo="Größe und Maßeinheit"}
Eine **physikalische Größe** ist eine messbare Eigenschaft, etwa eine Länge, eine Masse oder eine Zeitspanne. Messen heißt, die Größe mit einer festgelegten **Maßeinheit** zu vergleichen. Die Angabe $2\,\mathrm{m}$ bedeutet, dass die Länge dem Doppelten eines Meters entspricht. In der Physik verwendet man die Einheiten des **Internationalen Einheitensystems** (SI). Hier benötigen wir den Meter ($\mathrm{m}$) für die Länge, das Kilogramm ($\mathrm{kg}$) für die Masse, die Sekunde ($\mathrm{s}$) für die Zeit, das Kelvin ($\mathrm{K}$) für die Temperatur und das Ampere ($\mathrm{A}$) für die elektrische Stromstärke. Weitere Einheiten entstehen durch Multiplikation und Division, zum Beispiel Meter pro Sekunde für die Geschwindigkeit.

Ein **Vordruck** multipliziert die Einheit mit einer Leistung von zehn: Kilogramm ($\mathrm{k}$) mit $10^{3}$, cm ($\mathrm{c}$) mit $10^{-2}$, milli ($\mathrm{m}$) mit $10^{-3}$. Eine **Umwandlung** ändert die Zahl und die Einheit zusammen und lässt die Größe unverändert, wie in $1{,}5\,\mathrm{km}=1500\,\mathrm{m}$. In einem Bereich oder einem Volumen ist die Einheit quadriert oder gewürfelt, und so ist der Umrechnungsfaktor:
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm{m})^2=10^{-4}\,\mathrm{m^2},\qquad
1\,\mathrm{cm^3}=(10^{-2}\,\mathrm{m})^3=10^{-6}\,\mathrm{m^3}.
$$
Ein Liter ist $1\,\mathrm{L}=1000\,\mathrm{cm^3}=10^{-3}\,\mathrm{m^3}$, also nimmt ein halber Liter $5\cdot10^{-4}\,\mathrm{m^3}$ ein.
:::

:::esempio{titolo="Eine Geschwindigkeit umrechnen"}
Ein Auto fährt mit $72\,\mathrm{km/h}$. Ein Kilometer ist $1000\,\mathrm{m}$ und eine Stunde ist $3600\,\mathrm{s}$, also
$$
72\,\frac{\mathrm{km}}{\mathrm{h}}
=72\,\frac{1000\,\mathrm{m}}{3600\,\mathrm{s}}
=20\,\mathrm{m/s}.
$$
Das Verhältnis einer Länge zu einer Zeit hat die Einheit einer Geschwindigkeit. Eine korrekte Formel ist **dimensional konsistent**: Sie fügt nur Größen mit derselben Einheit hinzu und gleicht diese, so dass eine Geschwindigkeit und eine Distanz nicht addiert werden können.
:::

:::definizione{#vettori titolo="Skalare und Vektoren"}
Eine Größe **Skalieren** wird durch eine ganze Zahl mit ihrer Einheit beschrieben: Masse, Temperatur und Energie werden skaliert. Ein **Vektor**, wie z. B. Bewegung, Geschwindigkeit oder Kraft, hat drei Elemente.

- Die **magnitude** ist der Wert mit seiner Einheit, positiv oder Null.
- Die **Richtung** ist die gerade Linie, entlang der der Vektor liegt.
- **Verso** ist einer der beiden Wegeweiser der geraden.

Ein Vektor wird als Pfeil gezeichnet und $\vec F$ geschrieben; der Buchstabe ohne Pfeil, $F$, bezeichnet die Größe.

Eine **orientierte Achse** ist eine gerade Linie mit positivem Sinn. Die **Komponente** entlang der Achse eines Vektors parallel zu ihm ist seine Größe mit Zeichen $+$, wenn der Vektor entlang der Achse zeigt und $-$, wenn er den entgegengesetzten Weg zeigt. Vektoren auf derselben Linie werden durch Hinzufügen ihrer Komponenten hinzugefügt: Eine Verschiebung von $10\,\mathrm{m}$ Ost und eine von $4\,\mathrm{m}$ West entspricht $10\,\mathrm{m}-4\,\mathrm{m}=6\,\mathrm{m}$ Ost. Zwei senkrechte Vektoren der Größenordnungen $F_x$ und $F_y$ sind die Beine eines rechtwinkligen Dreiecks und ihre Summe ist die Hypotenuse, der Helligkeit $\sqrt{F_x^2+F_y^2}$: $3\,\mathrm{m}$ Ost und $4\,\mathrm{m}$ Nord führen zu $\sqrt{3^2+4^2}\,\mathrm{m}=5\,\mathrm{m}$ vom Ausgangspunkt.

Das **dot-Produkt** ist die Zahl $\vec F\cdot\vec s=Fs\cos\theta$, wobei $\theta$ (theta) der Winkel zwischen den beiden Vektoren und $F\cos\theta$ die Komponente von $\vec F$ entlang $\vec s$ ist. Es wird verwendet, um Arbeit zu definieren.
:::

:::osservazione
Jede Messung hat eine **Unsicherheit**. Das Schreiben $L=(12{,}0\pm0{,}2)\,\mathrm{cm}$, wo $\pm$ "mehr oder weniger" steht, zeigt eine Länge zwischen $11{,}8\,\mathrm{cm}$ und $12{,}2\,\mathrm{cm}$. Die**Relative Unsicherheit** das Verhältnis zwischen Unsicherheit und Messwert; $\dfrac{0{,}2\,\mathrm{cm}}{12{,}0\,\mathrm{cm}}\approx0{,}017$, d.h. um die$1{,}7\%$; $\approx$ Es heißt "etwa gleich." Die schriftlichen Zahlen zeigen die Genauigkeit: $12{,}0\,\mathrm{cm}$ ist eine Lesung im Zehnten Zentimeter, und schreiben $12{,}00\,\mathrm{cm}$ würde eine Genauigkeit zu dem Hundertstel, den die Messung nicht hat.

**Randomfehler** verschieben wiederholte Werte manchmal nach oben und manchmal nach unten, so dass die durchschnittliche Wirkung reduziert. Eine **Systemischer Fehler**, wie die einer schlechten kalibrierten Waage, bewegt alle Messwerte auf die gleiche Seite und bleibt im Durchschnitt.
:::

## Ort, Geschwindigkeit und Beschleunigung

:::definizione{#cinematica titolo="Verschiebung und mittlere Geschwindigkeit"}
Die Bewegung entlang einer Geraden wird beschrieben, indem eine orientierte Achse und eine **Ursprungs** auf ihr fixiert wird. Die **Position** $x$ ist der Abstand des Körpers vom Ursprung, in Metern, mit dem Zeichen $+$ auf der Seite, auf der die Achse Punkte und $-$ auf der anderen; $x(t)$ ist die Position zum Zeitpunkt $t$.

Der Buchstabe $\Delta$ (delta) vor einer Menge bezeichnet seine Veränderung: Endwert minus Ausgangswert. Die **Verlagerung** ist $\Delta x=x_f-x_i$, positiv, wenn der Körper sich im Sinne der Achse bewegt hat und negativ, ansonsten. Die **zurückgelegte Entfernung** ist die Länge der gesamten Strecke und ist positiv oder gar nicht. Die **durchschnittliche Geschwindigkeit** ist die durch das Zeitintervall $\Delta t$ geteilte Verschiebung, in der sie auftritt,
$$
v_m=\frac{\Delta x}{\Delta t},
$$
und wird in Meter pro Sekunde gemessen. Die Geschwindigkeit in einem Augenblick ist die durchschnittliche Geschwindigkeit über einen sehr kurzen Zeitraum um diesen Augenblick.

Ein Körper, der von $2\,\mathrm{m}$ beginnt, erreicht $10\,\mathrm{m}$ und kehrt zu $6\,\mathrm{m}$ zurück, in $4\,\mathrm{s}$ hat Verschiebung $6\,\mathrm{m}-2\,\mathrm{m}=4\,\mathrm{m}$, Distanz $8\,\mathrm{m}+4\,\mathrm{m}=12\,\mathrm{m}$ und Durchschnittsgeschwindigkeit $\dfrac{4\,\mathrm{m}}{4\,\mathrm{s}}=1\,\mathrm{m/s}$. Eine volle Runde zurück zum Start gibt Nullverdrängung, obwohl die zurückgelegte Strecke positiv ist.

Auf einem **-Position-Zeit-Diagramm**, mit $t$ horizontalen und $x$ vertikalen, ist die durchschnittliche Geschwindigkeit zwischen zwei Momenten die Steigung des Segments, das die beiden Punkte verbindet. Eine aufsteigende Linie stellt eine konstante positive Geschwindigkeit (**uniforme rektilineare Bewegung**) dar; eine horizontale Linie stellt einen Körper in Ruhe dar. Wenn die Diagramme zweier Körper aufeinandertreffen, haben die Körper im gleichen Moment dieselbe Position.
:::

:::teorema{#moto-uniformemente-accelerato titolo="Bewegung mit konstanter Beschleunigung"}
**Beschleunigung** ist die Änderung der Geschwindigkeit, geteilt durch das Zeitintervall, in dem sie auftritt, $a=\dfrac{\Delta v}{\Delta t}$. Es wird in $\mathrm{m/s^2}$ gemessen: mit $a=2\,\mathrm{m/s^2}$ steigt die Geschwindigkeit um $2\,\mathrm{m/s}$ jede Sekunde. Wenn $a$ konstant ist und $x_0$, $v_0$ die Position und Geschwindigkeit zur Zeit $t=0$ sind, dann
$$
v=v_0+at,\qquad x=x_0+v_0t+\frac12at^2.
$$
Die Beseitigung der Zeit zwischen den beiden Gesetzen gibt $v^2-v_0^2=2a(x-x_0)$. Die Mengen sind Komponenten entlang der gleichen Achse, so dass sie ein Zeichen haben. Wenn Geschwindigkeit und Beschleunigung dasselbe Zeichen haben, beschleunigt der Körper; wenn sie entgegengesetzte Zeichen haben, verlangsamt sie sich, bis sie aufhört und dann, wenn die Beschleunigung anhält, sich im entgegengesetzten Sinne abbewegt.

Ein Auto fährt bei $v_0=20\,\mathrm{m/s}$ und Bremsen mit $a=-4\,\mathrm{m/s^2}$ Haltestellen ($v=0$) nach $t=\dfrac{20\,\mathrm{m/s}}{4\,\mathrm{m/s^2}}=5\,\mathrm{s}$. Beim Bremsen deckt es $x-x_0=\dfrac{0-(20\,\mathrm{m/s})^2}{2\cdot(-4\,\mathrm{m/s^2})}=50\,\mathrm{m}$.
:::

:::esempio{titolo="Vom Geschwindigkeit-Zeit-Diagramm zur Wegstrecke"}
Ein Körper beginnt von der Ruhe, also $v_0=0$, und hat Beschleunigung $2\,\mathrm{m/s^2}$ für $3\,\mathrm{s}$. Die Endgeschwindigkeit ist $2\,\mathrm{m/s^2}\cdot3\,\mathrm{s}=6\,\mathrm{m/s}$ und die Verschiebung ist $\dfrac12\cdot2\,\mathrm{m/s^2}\cdot(3\,\mathrm{s})^2=9\,\mathrm{m}$. Auf einem Geschwindigkeits-Zeit-Diagramm ist die Verschiebung die Fläche zwischen dem Graphen und der Zeitachse, hier ein Dreieck der Basis $3\,\mathrm{s}$ und der Höhe $6\,\mathrm{m/s}$, der Fläche $\dfrac12\cdot3\,\mathrm{s}\cdot6\,\mathrm{m/s}=9\,\mathrm{m}$. Das Produkt der Endgeschwindigkeit und der Zeit, $18\,\mathrm{m}$, ist doppelt so viel wie die Verschiebung, da der Körper nur am Ende $6\,\mathrm{m/s}$ erreicht.

::grafico{f="2*x" xmin=0 xmax=3.5 ymin=0 ymax=7 nomi="t,v" area="2*x;0;0;3" punti="3,6,pieno" legenda="v=2t" titolo="Zeit in Sekunden und Geschwindigkeit in m/s. Die Fläche entspricht einer Ortsänderung von 9 m"}
:::

:::osservazione
Wenn der Luftwiderstand in der Nähe der Erdoberfläche vernachlässigbar ist, fallen alle Körper mit derselben Beschleunigung nach unten. Das ist die **Schwerkraftbeschleunigung** $g\approx9{,}8\,\mathrm{m/s^2}$; in Schnellkonten wird $10\,\mathrm{m/s^2}$ verwendet. Mit der vertikalen Achse nach oben, $a=-g$ beide, während der Körper steigt und während es fällt.

Ein Stein, der bei $20\,\mathrm{m/s}$ nach oben geworfen wird, hat $v=20\,\mathrm{m/s}-10\,\mathrm{m/s^2}\cdot t$, also hält er nach $2\,\mathrm{s}$ in der Höhe $20\,\mathrm{m/s}\cdot2\,\mathrm{s}-\dfrac12\cdot10\,\mathrm{m/s^2}\cdot(2\,\mathrm{s})^2=20\,\mathrm{m}$ an. Am höchsten Punkt ist die Geschwindigkeit für einen Augenblick gleich Null, während die Beschleunigung immer noch $-g$ ist.
:::

## Kräfte, Gleichgewicht und Kreisbewegung

:::teorema{#dinamica titolo="Die newtonschen Gesetze"}
Eine **Force** ist eine Aktion, wie ein Schub oder eine Traktion, die ein Körper auf einem anderen ausübt und die seine Geschwindigkeit oder Verformung verändert. Es ist ein Vektor, gemessen in Newtons ($\mathrm{N}$). Die **Masse** $m$ misst in Kilogramm, wie sehr ein Körper Veränderungen der Geschwindigkeit widersteht. Der **resultante** $\sum\vec F$ ist die Vektorsumme aller Kräfte, die auf einen Körper angewendet werden; $\sum$ wird als "Summe" bezeichnet. Newtons Gesetze halten für einen nicht beschleunigenden Beobachter, einen **inertialen Bezugsrahmen**; ein Beobachter, der sich im Verhältnis zum Boden ruht, ist einer guten Annäherung.

- **Erstes Gesetz.** Wenn das Ergebnis Null ist, bleibt die Geschwindigkeit des Körpers konstant, d.h. der Körper bleibt in Ruhe oder geht in einer Geraden mit derselben Geschwindigkeit weiter.
- **Zweites Gesetz.** Für einen Körper mit konstanter Masse beträgt $\sum\vec F=m\vec a$, so dass die Beschleunigung die Richtung und die Richtung des Resultats hat. Das Gesetz wird getrennt entlang jeder Achse geschrieben. Daraus folgt, dass $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$.
- **Drittes Gesetz.** Wenn ein Körper A eine Kraft auf einen Körper B ausübt, dann übt B auf A eine Kraft gleicher Größe und entgegengesetzter Sinne aus. Die beiden Kräfte, die Aktion und Reaktion genannt werden, handeln auf verschiedenen Körpern.

Ein $4\,\mathrm{kg}$ Gehäuse nach rechts gezogen mit $18\,\mathrm{N}$ und bremst durch eine Reibkraft von $6\,\mathrm{N}$, entgegen dem Motorrad, hat zu $18\,\mathrm{N}-6\,\mathrm{N}=12\,\mathrm{N}$, nicht $18\,\mathrm{N}$, und Beschleunigung $\dfrac{12\,\mathrm{N}}{4\,\mathrm{kg}}=3\,\mathrm{m/s^2}$ nach rechts. Ein Buch, das auf einem Tisch ruht, wird durch sein Gewicht und die Kraft des Tisches, die Balance, beeinflusst; die Reaktion auf das Gewicht ist stattdessen der Zug des Buches auf der Erde.
:::

:::definizione{#forze-usuali titolo="Gewichtskraft, Elastizität und Reibung"}
- **Gewicht** ist die Kraft, mit der die Erde einen Körper anzieht, der nach unten gerichtet ist und deren Stärke $P=mg$ beträgt. Ein Körper von $2\,\mathrm{kg}$ wiegt $2\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}=20\,\mathrm{N}$ auf der Erde; auf dem Mond, wo $g\approx1{,}6\,\mathrm{m/s^2}$ die gleiche Masse und $3{,}2\,\mathrm{N}$ wiegt.
- Die **elastische Kraft** einer um $x$ gestreckten oder komprimierten Feder ist in Richtung der Ruheposition gerichtet und hat eine Helligkeit von $k|x|$. Die Stäbe zeigen den absoluten Wert an und $k$ ist die **konstante elastische**, in $\mathrm{N/m}$: mit $k=200\,\mathrm{N/m}$ und $x=0{,}05\,\mathrm{m}$ ist die Kraft $200\,\mathrm{N/m}\cdot0{,}05\,\mathrm{m}=10\,\mathrm{N}$.
- Die **normale Reaktion** $N$ ist die Kraft, senkrecht zur Oberfläche, mit der eine Ebene den darauf ruhenden Körper unterstützt. Auf einer horizontalen Ebene, ohne andere vertikale Kräfte, $N=mg$.
- Die **Reibung** die Kraft parallel zur Kontaktfläche, die sich gegen den Schieber richtet. Auf dem Körper im Ruhezustand ist die statische Reibung gleich der Kraft, die dazu neigt, sie zu bewegen, bis zu dem Maximum $\mu_sN$: $F_s\leq\mu_sN$. Auf einem Gleitkörper ist die kinetische Reibung $F_d=\mu_dN$ und ist der Geschwindigkeit entgegengesetzt. Die Koeffizienten $\mu_s$ und $\mu_d$ (mu) sind Zahlen ohne Einheiten.

Ein Gehäuse von $5\,\mathrm{kg}$ auf einem Boden mit $\mu_s=0{,}4$ hat $N=5\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}=50\,\mathrm{N}$ und maximale statische Reibung $0{,}4\cdot50\,\mathrm{N}=20\,\mathrm{N}$. Mit $8\,\mathrm{N}$ gedrückt bleibt es in Ruhe, und die Reibung ist $8\,\mathrm{N}$.

Die **Moment** einer Kraft um einen Punkt misst seinen Dreheffekt und hat die Stärke $Fb$, wobei der Arm $b$ der Abstand des Punktes von der Handlungslinie der Kraft ist. Ein erweiterter Körper ist im Gleichgewicht, wenn das Ergebnis und die Summe der Momente sind beide Null, Momente produzieren gegenüberliegende Rotationen nehmen entgegengesetzte Zeichen. Auf einer Schaukel, $300\,\mathrm{N}$ bis $2\,\mathrm{m}$ vom Stift ausgeglichen $400\,\mathrm{N}$ bis $1{,}5\,\mathrm{m}$ auf der anderen Seite, weil $300\,\mathrm{N}\cdot2\,\mathrm{m}=400\,\mathrm{N}\cdot1{,}5\,\mathrm{m}=600\,\mathrm{N\,m}$.
:::

:::definizione{#moto-circolare titolo="Zentripetalbeschleunigung"}
In **uniforme kreisförmige Bewegung** bewegt sich ein Körper um einen Kreis von Radius $r$ bei konstanter Geschwindigkeit $v$. Die **Zeit**$T$ ist die Zeit einer Drehung; die**Frequenz** $f$ ist die Anzahl der Drehungen pro Sekunde in Hertz ($1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$). Die Geschwindigkeit ist tangent zum Kreis und ändert die Richtung kontinuierlich, so dass der Körper eine Beschleunigung hat, in Richtung Zentrum gerichtet und **Zentripetalbeschleunigung genannt** $a_c$. Valgono
$$
v=\frac{2\pi r}{T},\qquad f=\frac1T,\qquad a_c=\frac{v^2}{r}.
$$
Nach Newtons zweitem Gesetz weist das Ergebnis in Richtung Mitte und entspricht $\dfrac{mv^2}{r}$: es ist die **zentripetale Kraft**, die z.B. durch Stringspannung, Reibung auf einer Biegung oder Gravitation geliefert wird. Ein Stein von $0{,}5\,\mathrm{kg}$ die $4\,\mathrm{s}$ einem Radius von $2\,\mathrm{m}$ ha $f=\dfrac1{4\,\mathrm{s}}=0{,}25\,\mathrm{Hz}$, $v=\dfrac{2\pi\cdot2\,\mathrm{m}}{4\,\mathrm{s}}\approx3{,}14\,\mathrm{m/s}$ und $a_c=\dfrac{(3{,}14\,\mathrm{m/s})^2}{2\,\mathrm{m}}\approx4{,}9\,\mathrm{m/s^2}$; der Draht übt die Kraft aus $0{,}5\,\mathrm{kg}\cdot4{,}9\,\mathrm{m/s^2}\approx2{,}5\,\mathrm{N}$.

Auf dem Graphen, an Punkt P, sind die Geschwindigkeit $v$ und die Beschleunigung $a$ senkrecht.

::grafico{curve="2*cos(t),2*sin(t),0,6.283185" xmin=-3 xmax=4 ymin=-3 ymax=4 uguale=1 vettori="2,0,2,2,v;2,0,0.5,0,a" punti="2,0,pieno,P" legenda="x^2+y^2=4" titolo="Im Punkt P verläuft die Geschwindigkeit v tangential und die Beschleunigung a zeigt zum Mittelpunkt"}
:::

## Arbeit, Energie und Impuls

:::definizione{#energia titolo="Arbeit und kinetische Energie"}
Das **Arbeit** wird durch eine konstante Kraft $\vec F$ auf einem Körper, der sich durch $\vec s$ bewegt, durchgeführt
$$
W=Fs\cos\theta,
$$
wobei $\theta$ der Winkel zwischen Kraft und Verschiebung ist. Es ist das Produkt der Verschiebung und der Komponente $F\cos\theta$ der Kraft, die sie entlang, gemessen in Joule, $1\,\mathrm{J}=1\,\mathrm{N\,m}$. Die Arbeit ist positiv, wenn die Kraft die gleiche Weise zeigt wie die Verschiebung ($\cos0^\circ=1$), Null, wenn sie senkrecht ($\cos90^\circ=0$), negativ, wenn sie gegenüber ($\cos180^\circ=-1$), wie für Reibung. Eine Kraft von $10\,\mathrm{N}$ bei $60^\circ$ auf $4\,\mathrm{m}$ ist $10\,\mathrm{N}\cdot4\,\mathrm{m}\cdot\cos60^\circ=40\,\mathrm{J}\cdot\dfrac12=20\,\mathrm{J}$, weil die Komponente entlang der Verschiebung $5\,\mathrm{N}$ ist.

Die**Energie** ist die Fähigkeit, Arbeit zu erledigen und wird in Joule gemessen. Die**kinetische Energie** ist die Energie eines Körpers in Bewegung, $K=\dfrac12mv^2$: ein Körper von $2\,\mathrm{kg}$ zu $3\,\mathrm{m/s}$ ha $K=\dfrac12\cdot2\,\mathrm{kg}\cdot(3\,\mathrm{m/s})^2=9\,\mathrm{J}$. Die Gesamtarbeit (die des resultierenden) entspricht der Veränderung der kinetischen Energie, $W_{\mathrm{tot}}=K_f-K_i$. Negative Gesamtarbeit reduziert die kinetische Energie, die immer noch positiv oder null bleibt. Wenn das Ergebnis $16\,\mathrm{J}$ auf dem vorherigen Körper, beginnend mit der Ruhe, die endgültige Geschwindigkeit ist $\sqrt{\dfrac{2\cdot16\,\mathrm{J}}{2\,\mathrm{kg}}}=4\,\mathrm{m/s}$. Die **Leistung** ist die Arbeit in der Zeiteinheit, $P=\dfrac W{\Delta t}$ in Watt ($1\,\mathrm{W}=1\,\mathrm{J/s}$): ein Motor, der $600\,\mathrm{J}$ in $3\,\mathrm{s}$ erfüllt, hat $\dfrac{600\,\mathrm{J}}{3\,\mathrm{s}}=200\,\mathrm{W}$ Leistung.
:::

:::teorema{#conservazione-energia titolo="Mechanische Energie"}
Die **Potenzielle Energie** ist die Energie, die ein Körper für seine Position besitzt. Ein Körper der Masse $m$ in Höhe $h$ über einem Bezugsniveau hat Gravitationspotentialenergie $U_g=mgh$; eine Feder von konstant $k$ deformiert durch $x$ hat elastische Potentialenergie $U_e=\dfrac12kx^2$. Die**mechanische Energie** ist die Summe $K+U$ kinetische Energie und potenzielle Energie. Gewicht und elastische Kraft sind **konservative** Kräfte, d.h. Kräfte, deren Arbeit nur von der Ausgangs- und Endposition abhängt und $-\Delta U$ entspricht; Reibung ist nicht konservativ. Wenn die nicht konservativen Kräfte Null Arbeit tun, mechanische Energie wird konserviert. Für einen Körper, der von der Ruhe beginnt und ohne Reibung durch einen senkrechten Tropfen $h$ absteigt,
$$
mgh=\frac12mv^2,\qquad v=\sqrt{2gh}.
$$
Die Masse stoppt und die Geschwindigkeit hängt vom vertikalen Abfallen ab, nicht von der Länge der Steigung. Bei Reibung entspricht die Veränderung der mechanischen Energie der Arbeit der nicht konservativen Kräfte, die für Reibung negativ ist.

Von einer $1{,}8\,\mathrm{m}$ hohen Rutsche mit $g=10\,\mathrm{m/s^2}$, erreichen Sie den Boden von $\sqrt{2\cdot10\,\mathrm{m/s^2}\cdot1{,}8\,\mathrm{m}}=6\,\mathrm{m/s}$. Für ein Kind von $30\,\mathrm{kg}$ ist die Ausgangsenergie $30\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}\cdot1{,}8\,\mathrm{m}=540\,\mathrm{J}$. Wenn Reibung $-300\,\mathrm{J}$ macht, bleiben am unteren $240\,\mathrm{J}$ der kinetischen Energie und die Geschwindigkeit ist $\sqrt{\dfrac{2\cdot240\,\mathrm{J}}{30\,\mathrm{kg}}}=4\,\mathrm{m/s}$.
:::

:::definizione{#quantita-di-moto titolo="Kraftstoß und Stöße"}
Die **Menge des Motorrads** ist der Vektor $\vec p=m\vec v$ in $\mathrm{kg\,m/s}$. Der **Impuls** einer konstanten Kraft ist $\vec J=\vec F\Delta t$, in $\mathrm{N\,s}$; der Impuls des Resultats ist gleich der Veränderung der Bewegungsmenge. Eine Kraft von $10\,\mathrm{N}$, die $0{,}5\,\mathrm{s}$ auf einen festen Körper von $2\,\mathrm{kg}$ wirkt, gibt ihm $p=10\,\mathrm{N}\cdot0{,}5\,\mathrm{s}=5\,\mathrm{kg\,m/s}$, d.h. die Geschwindigkeit $\dfrac{5\,\mathrm{kg\,m/s}}{2\,\mathrm{kg}}=2{,}5\,\mathrm{m/s}$.

Ein **System** ist die Gesamtheit der Körper, die untersucht werden. Ist der Impuls der äußeren Kräfte vernachlässigbar, wird die Vektorsumme des Momenta konserviert. Dies ist der Fall in einer **Kollision**: Die beiden Körper üben durch das dritte Gesetz gleiche und entgegengesetzte Kräfte auf einander aus, so dass der von einem verlorene Impuls durch den anderen gewonnen wird. In einem **elastischen** Kollisionskinetischen Energie wird auch erhalten; in einem **inelastischen** Kollisionsteil wird es in Verformung und Wärme umgewandelt. Wenn die Körper zusammenhalten, ist die Kollision völlig unelastisch und die gemeinsame Geschwindigkeit $v_f$ erfüllt $m_1v_1+m_2v_2=(m_1+m_2)v_f$, mit signierten Geschwindigkeiten.

Ein Wagen $2\,\mathrm{kg}$ zu $3\,\mathrm{m/s}$ einen stehen den Wagen von $1\,\mathrm{kg}$, also $v_f=\dfrac{2\,\mathrm{kg}\cdot3\,\mathrm{m/s}+0}{3\,\mathrm{kg}}=2\,\mathrm{m/s}$. Die kinetische Energie reicht von $\dfrac12\cdot2\,\mathrm{kg}\cdot(3\,\mathrm{m/s})^2=9\,\mathrm{J}$ bis $\dfrac12\cdot3\,\mathrm{kg}\cdot(2\,\mathrm{m/s})^2=6\,\mathrm{J}$, während der Impuls $6\,\mathrm{kg\,m/s}$ bleibt.
:::

## Ruhende und strömende Fluide

:::definizione{#fluidi titolo="Dichte und Druck"}
Ein **Fluid** ist eine Substanz ohne eigene Form, d. h. eine Flüssigkeit oder ein Gas. Die **Dichte** ist das Verhältnis zwischen Masse und Volumen, $\rho=\dfrac mV$ ($\rho$ lesen rho), in $\mathrm{kg/m^3}$. Wasser hat $\rho=1000\,\mathrm{kg/m^3}$, also hat ein Liter Wasser $1\,\mathrm{kg}$. Der **Druck** ist das Verhältnis zwischen der Kraft, die senkrecht auf eine Oberfläche drückt, und der Fläche der Oberfläche, $p=\dfrac{F_\perp}{A}$ in Pascal ($1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$); $\perp$ wird "perpendikular" gesagt. Bei gleicher Kraft ist der Druck auf einem kleineren Bereich höher: $600\,\mathrm{N}$ von $0{,}03\,\mathrm{m^2}$ Schaden $\dfrac{600\,\mathrm{N}}{0{,}03\,\mathrm{m^2}}=20000\,\mathrm{Pa}$. Deshalb dringt ein scharfer Punkt, der einen sehr kleinen Bereich hat, mit einer bescheidenen Kraft ein.

In einer Flüssigkeit in Rest von gleichmäßiger Dichte steigt der Druck mit der Tiefe, weil jede Schicht das Gewicht der Flüssigkeit darüber unterstützt. Das **hydrostatische Druckgesetz** (Stevins Gesetz) gibt den Druck in der Tiefe $h$ unter der Oberfläche an:
$$
p=p_0+\rho gh,
$$
wobei $p_0$ der Druck auf die Oberfläche ist. Für eine Flüssigkeit im Freien ist $p_0$ atmosphärischer Druck, der von der Luft ausgeübt wird, etwa $10^5\,\mathrm{Pa}$. Für die gleiche Flüssigkeit und die gleiche $p_0$ ist der Druck von der Tiefe und nicht von der Form des Behälters abhängig. Deshalb erreichen bei der Kommunikation von Gefäßen, die am Boden angeschlossenen und mit demselben Druck geöffneten Behälter, die gleiche Flüssigkeit die gleiche Höhe.
:::

:::esempio{titolo="Absolutdruck und Druckanstieg"}
In Wasser, mit $g=10\,\mathrm{m/s^2}$, in einer Tiefe von $2\,\mathrm{m}$ ist der Druckanstieg relativ zur Oberfläche
$$
\rho gh=1000\,\mathrm{kg/m^3}\cdot10\,\mathrm{m/s^2}\cdot2\,\mathrm{m}=20000\,\mathrm{Pa}=20\,\mathrm{kPa}.
$$
Mit $p_0=100000\,\mathrm{Pa}$ ist der Gesamtdruck, genannt **absolute**, $100000\,\mathrm{Pa}+20000\,\mathrm{Pa}=120000\,\mathrm{Pa}$. Die Grafik zeigt die Zunahme $\Delta p=p-p_0$ in Abhängigkeit von $h$: es ist eine gerade Linie durch den Ursprung, steigt um $10\,\mathrm{kPa}$ jeden Meter; der markierte Punkt entspricht $2\,\mathrm{m}$ und $20\,\mathrm{kPa}$.

::grafico{f="10*x" xmin=0 xmax=4 ymin=0 ymax=45 nomi="h,Δp" punti="2,20,pieno" legenda="p-p_0=10h" titolo="Tiefe h in Metern und Druckzunahme Δp in kPa. Δp ist die Druckdifferenz gegenüber der Oberfläche"}
:::

:::teorema{#archimede titolo="Hydrostatische Druckkraft"}
Ein in eine Flüssigkeit eingetauchter Körper erhält einen Auftrieb, weil der Druck auf seinem tieferen, unteren Gesicht größer ist. **Archimedes-Prinzip** besagt, dass der Schub gleich dem Gewicht der bewegten Flüssigkeit ist:
$$
F_A=\rho_fgV_{\mathrm{imm}},
$$
$\rho_f$ ist die Dichte der Flüssigkeit und $V_{\mathrm{imm}}$ das eingetauchte Volumen. Ein in Wasser eingetauchter Stein von $2\cdot10^{-3}\,\mathrm{m^3}$ erhält $1000\,\mathrm{kg/m^3}\cdot10\,\mathrm{m/s^2}\cdot2\cdot10^{-3}\,\mathrm{m^3}=20\,\mathrm{N}$.

Ein Körper von Volumen $V$ und durchschnittliche Dichte $\rho_c$ mehr als $\rho_f$ sinkt; wenn $\rho_c$ weniger als $\rho_f$ ist, schwebt er. Für einen im Gleichgewicht schwebenden Körper ohne andere vertikale Kräfte entspricht der Schub dem Gewicht, $\rho_fgV_{\mathrm{imm}}=\rho_cgV$, also $\dfrac{V_{\mathrm{imm}}}{V}=\dfrac{\rho_c}{\rho_f}$. Das Eis mit einer Dichte von etwa $920\,\mathrm{kg/m^3}$ schwimmt mit dem $\dfrac{920\,\mathrm{kg/m^3}}{1000\,\mathrm{kg/m^3}}=0{,}92$ Teil des eingetauchten Volumens, das heißt $92\%$; ein Körper mit einer Dichte von der Hälfte der der Flüssigkeit schwimmt halb eingetaucht.
:::

:::definizione{#continuita titolo="Volumenstrom und Kontinuität"}
Der **-Durchfluss** ist das Volumen der Flüssigkeit, die einen Abschnitt eines Rohres pro Stückzeit, $q_v=\dfrac{\Delta V}{\Delta t}$, in $\mathrm{m^3/s}$ durchquert. Wenn der Abschnitt Fläche $A$ hat und die Flüssigkeit die mittlere Geschwindigkeit $v$ hat, dann $q_v=Av$: mit $A=4\cdot10^{-4}\,\mathrm{m^2}$ und $v=2\,\mathrm{m/s}$ beträgt der Durchfluss $8\cdot10^{-4}\,\mathrm{m^3/s}$. Eine Flüssigkeit ist **unkompressibel**: sie hält ihr Volumen. In einem Rohr ohne Lecks oder Äste, in **steady** Strömung (konstant in der Zeit), ist der Durchfluss daher in jedem Abschnitt gleich. Dies ist die **Kontinuitätsgleichung** $A_1v_1=A_2v_2$, die die Erhaltung der Masse ausdrückt und den Druck nicht enthält. Wo das Rohr die Flüssigkeit verengt, ist die Flüssigkeit schneller: wenn der Abschnitt von $4\,\mathrm{cm^2}$ auf $1\,\mathrm{cm^2}$ geht, geht die Geschwindigkeit von $2\,\mathrm{m/s}$ auf $2\,\mathrm{m/s}\cdot\dfrac{4\,\mathrm{cm^2}}{1\,\mathrm{cm^2}}=8\,\mathrm{m/s}$. Der Durchfluss ist **laminar**, wenn sich die Flüssigkeit in geordneten Schichten bewegt, **turbulent**, wenn sich die Wirbel bilden und die Schichten mischen.

Die **Pascal-Prinzip** Es wird behauptet, dass ein Druckanstieg an einem Punkt einer in einem Behälter verschlossenen Flüssigkeit an alle Stellen der Flüssigkeit weitergegeben wird. In einer hydraulischen Presse zwei Kolben der Bereiche $A_1$ und $A_2$ in der gleichen Höhe, umschließen die gleiche Flüssigkeit, also $\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}$. Mit $A_2=10A_1$, einer Kraft von $50\,\mathrm{N}$ auf den kleinen Kolben gleicht $10\cdot50\,\mathrm{N}=500\,\mathrm{N}$ auf den großen Kolben.
:::

## Temperatur, Wärme und Gase

:::definizione{#calore titolo="Temperatur und Energieübertragung"}
**Temperatur** ist die Größe, die anzeigt, wie heiß ein Körper ist. Die Kelvin-Skala hat die gleiche Breite wie die Celsius-Skala und beginnt mit der absoluten Null, der niedrigsten Temperatur, die bei $-273{,}15\,{}^\circ\mathrm{C}$ liegt. Die **absolute Temperatur** ist also $T=t_C+273{,}15$, mit $T$ in Kelvin und $t_C$ in Grad Celsius: $20\,{}^\circ\mathrm{C}$ entsprechen $(20+273{,}15)\,\mathrm{K}=293{,}15\,\mathrm{K}$. Eine Temperaturdifferenz hat den gleichen Wert auf den beiden Skalen, weil die Konstante in der Subtraktion absagt: eine Zunahme von $20\,{}^\circ\mathrm{C}$ ist eine Zunahme von $20\,\mathrm{K}$. In Verhältnissen der Temperaturen, die in den Gasgesetzen erscheinen, wird die absolute Temperatur verwendet.

**Wärme** ist die Energie, die durch einen Temperaturunterschied von einem Körper zum anderen wechselt und in Joule gemessen wird. Es geht spontan vom heißeren Körper zum kälteren, bis die beiden die gleiche Temperatur haben: das ist **thermisches Gleichgewicht**. Wärme wird auf drei Arten übertragen.

- Durch **Verführung** durchquert es ein Material ohne Bewegung der Materie.
- Durch **Konvektion** wird es von einer bewegten Flüssigkeit getragen.
- Für **Strahlung** wird es durch elektromagnetische Wellen, wie Licht, auch im Vakuum transportiert.
:::

:::teorema{#calorimetria titolo="Spezifische Wärmekapazität und Phasenübergänge"}
Die **spezifische Wärmekapazität** $c$ einer Substanz ist die Energie, die benötigt wird, um die Temperatur von einem Kilogramm von ihm um einen Kelvin zu erhöhen, in $\mathrm{J/(kg\,K)}$; für Wasser beträgt es etwa $4200\,\mathrm{J/(kg\,K)}$. Wenn keine Phasenänderungen auftreten und $c$ konstant ist, wird die Wärme durch eine Masse $m$ ausgetauscht, deren Temperatur sich um $\Delta T$ ändert
$$
Q=mc\Delta T,
$$
positiv, wenn der Körper Wärme absorbiert und negativ, wenn es gibt. zum Aufwärmen $0{,}5\,\mathrm{kg}$ Wasser $3\,\mathrm{K}$ Dienstleistungen $0{,}5\,\mathrm{kg}\cdot4200\,\mathrm{J/(kg\,K)}\cdot3\,\mathrm{K}=6300\,\mathrm{J}$.

Ein **Statusänderung** ist der Übergang zwischen festen, flüssigen und gasförmigen Zuständen wie der Fusion. Während es bei konstantem Druck stattfindet, bleibt die Temperatur konstant und die Wärme ausgetauscht ist $Q=mL$, wo die **spezifische Latentwärme** $L$ die Energie ist, die für ein Kilogramm benötigt wird, in $\mathrm{J/kg}$. Für das Eis $L\approx334000\,\mathrm{J/kg}$, dann schmelzen $0{,}2\,\mathrm{kg}$ erfordert $0{,}2\,\mathrm{kg}\cdot334000\,\mathrm{J/kg}=66800\,\mathrm{J}$. Beim Schmelzen verändert die Wärmeaufnahme bei atmosphärischem Druck die Wasser- und Eismenge, die bei $0\,{}^\circ\mathrm{C}$ bleibt.

Bei geringen Temperaturschwankungen verlängert sich eine $\ell_0$ lange Feststange mit einer Erhitzung von $\Delta T$, um $\Delta\ell=\alpha\ell_0\Delta T$, wobei $\alpha$ (alpha) der lineare Ausdehnungskoeffizient ist, in $\mathrm{K^{-1}}$. Für Stahl $\alpha\approx1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$: eine Schiene von $10\,\mathrm{m}$ mit einem Gehalt an $30\,\mathrm{K}$ streckende $1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}\cdot10\,\mathrm{m}\cdot30\,\mathrm{K}=3{,}6\cdot10^{-3}\,\mathrm{m}$, d.h $3{,}6\,\mathrm{mm}$.
:::

:::teorema{#gas-ideali titolo="Ideale Gasgleichung"}
Der Zustand eines Gases wird durch seinen absoluten Druck $p$, sein Volumen $V$ und seine absolute Temperatur $T$ beschrieben. Die Gasmenge wird in Molen gemessen: ein Mol enthält etwa $6{,}02\cdot10^{23}$ Partikel und $n$ Mole ist die Anzahl der Mole. Ein **ideales Gas** ist ein Gas, dessen Partikel nur bei Kollisionen vernachlässigbar groß sind und nur bei Kollisionen interagieren; Luft hat diese Eigenschaften auf eine gute Annäherung. Für ein ideales Gas
$$
pV=nRT,
$$
mit $R=8{,}31\,\mathrm{J/(mol\,K)}$. Für eine feste Gasmenge ist das Verhältnis $\dfrac{pV}{T}$ konstant, also erfüllen zwei Zustände $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$. In drei **Prozessen** (Passagen von einem Zustand zum anderen) bleibt eine Menge konstant.

- **Isothermisch**, bei konstanter Temperatur: $p_1V_1=p_2V_2$.
- **Isochorisch**, bei konstantem Volumen, wie in einem starren Behälter: $\dfrac{p_1}{T_1}=\dfrac{p_2}{T_2}$.
- **Isobarisch**, bei konstantem Druck, wie unter einem Kolben frei zu bewegen: $\dfrac{V_1}{T_1}=\dfrac{V_2}{T_2}$.
:::

:::esempio{titolo="Eine erhitzte Gasflasche"}
Ein starrer Zylinder enthält Gas bei $2\cdot10^5\,\mathrm{Pa}$ und $27\,{}^\circ\mathrm{C}$ und wird auf $177\,{}^\circ\mathrm{C}$ erhitzt. Das Volumen ist konstant, der Prozess ist also isochorisch. Die absoluten Temperaturen sind $T_1=(27+273)\,\mathrm{K}=300\,\mathrm{K}$ und $T_2=(177+273)\,\mathrm{K}=450\,\mathrm{K}$, daher
$$
p_2=p_1\frac{T_2}{T_1}=2\cdot10^5\,\mathrm{Pa}\cdot\frac{450\,\mathrm{K}}{300\,\mathrm{K}}=3\cdot10^5\,\mathrm{Pa}.
$$
:::

:::attenzione
In den Gasgesetzen ist die Temperatur in Kelvin. Im Beispiel würde das Verhältnis zwischen den Temperaturen in Grad Celsius $\dfrac{177}{27}\approx6{,}6$ einen mehr als viermal so hohen Druck wie der richtige geben.
:::

## Thermodynamische Bilanzen

:::teorema{#termodinamica titolo="Erster Hauptsatz"}
Hier ist das System ein Körper, zum Beispiel ein Gas in einem Zylinder mit Kolben; alles andere ist die **Umrundung**. **Innenenergie** $U$ ist die Summe der Teilchenenergien des Systems in Joule. Das System tauscht Energie mit der Umgebung als Wärme $Q$ und als Arbeit $W$. Die Wärme $Q$ ist positiv, wenn das System sie absorbiert. Die Arbeit $W$ ist positiv, wenn das System es auf der Umgebung tut, wie ein expandierendes Gas, und negativ, wenn das System es empfängt, wie ein komprimiertes Gas. Die **erster Hauptsatz der Thermodynamik** erklärt, dass
$$
\Delta U=Q-W,
$$
Das heißt, Energie, die als Wärme eingegeben und nicht verlassen, wie Arbeit bleibt im System. Ein Gas, das $500\,\mathrm{J}$ absorbiert und $200\,\mathrm{J}$ Arbeit hat $\Delta U=500\,\mathrm{J}-200\,\mathrm{J}=300\,\mathrm{J}$. Ein Gas, das mit $200\,\mathrm{J}$ Arbeitsstunden komprimiert wird, ohne Wärmeaustausch, hat $W=-200\,\mathrm{J}$ und $\Delta U=0-(-200\,\mathrm{J})=200\,\mathrm{J}$. Die innere Energie ist eine Eigenschaft des Zustands des Systems; Wärme und Arbeit sind Energien, die während eines Prozesses ausgetauscht werden.
:::

:::esempio{titolo="Zustandsänderungen anhand der Bedingungen erkennen"}
- In einem starren Behälter dehnt sich das Gas nicht aus, also $W=0$ und $\Delta U=Q$.
- In einem **adiabatischen** Verfahren (kein Wärmeaustausch) $Q=0$ und $\Delta U=-W$.
- In einem isothermen Prozess eines idealen Gases bleibt die innere Energie, die nur von der Temperatur abhängt, konstant, also $\Delta U=0$ und $Q=W$.

Ein Gas, das sich gegen einen konstanten Außendruck um $\Delta V$ ausdehnt, arbeitet $W=p_{\mathrm{est}}\Delta V$. Mit $p_{\mathrm{est}}=2\cdot10^5\,\mathrm{Pa}$ und $\Delta V=10^{-3}\,\mathrm{m^3}$ hat man $W=2\cdot10^5\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=200\,\mathrm{J}$. Auf einem Druckvolumengraphen ist die Arbeit der Bereich unter der Kurve eines quasistatischen Prozesses, der so langsam ist, dass das Gas immer einen bestimmten Druck hat. Das Gebiet zählt als positiv zu steigenden Volumen (Ausdehnung) und negativ im entgegengesetzten Sinne (Kompression).
:::

:::definizione{#rendimento titolo="Wärmekraftmaschinen und Wirkungsgrad"}
Eine **thermische Maschine**wie ein Motor verwandelt Wärme in Arbeit, indem sie einen**Zyklus** wiederholt, d. h. eine Folge von Transformationen, die das System wieder in den ursprünglichen Zustand bringen. In jedem Zyklus absorbiert er Wärme $Q_h$ aus einem heißen Reservoir, arbeitet $W$ und gibt Wärme $Q_c$ einem kalten Reservoir aus; hier $Q_h$ und $Q_c$ sind positive Mengen. Über einen Zyklus $\Delta U=0$, so durch das erste Gesetz $W=Q_h-Q_c$. Die **Wirkung** $\eta$ (eta) ist der Anteil der absorbierten Wärme, die Arbeit wird:
$$
\eta=\frac W{Q_h}=1-\frac{Q_c}{Q_h}.
$$
Mit $Q_h=500\,\mathrm{J}$ und $Q_c=350\,\mathrm{J}$ Arbeit ist $500\,\mathrm{J}-350\,\mathrm{J}=150\,\mathrm{J}$ und die Rendite ist $\dfrac{150\,\mathrm{J}}{500\,\mathrm{J}}=0{,}30$, d.h. der $30\%$. Das **zweite Gesetz** besagt, dass kein zyklischer Motor die gesamte Wärme, die aus einem einzigen Reservoir absorbiert wird, in Arbeit umwandelt, also $Q_c>0$ und $\eta<1$. Ein Kühlschrank überträgt Wärme von einer kalten Umgebung auf eine heiße durch die Verwendung von Arbeiten von außen geliefert.
:::

## Schwingungen, Wellen und Schall

:::definizione{#onde titolo="Periodendauer, Frequenz und Wellenlänge"}
Eine **oszillation** ist eine Bewegung, die sich hin und her über eine Gleichgewichtsposition wiederholt, wie die eines Pendels. Die **Periode**$T$ ist die Zeit für eine vollständige Schwingung; die**Frequenz**$f=\dfrac1T$ ist die Anzahl der Schwingungen pro Sekunde, in Hertz; die**Amplitude** $A$ ist der größte Abstand von der Gleichgewichtsposition. Ein Pendel, das $10$ Schwingungen in $20\,\mathrm{s}$ macht, hat $T=2\,\mathrm{s}$ und $f=0{,}5\,\mathrm{Hz}$.

In **harmonischen Bewegungen**, also einer Masse, die an einer Feder befestigt ist, ist die Position $x=A\cos(\omega t+\varphi)$ und variiert zwischen $-A$ und $A$. Die Winkelfrequenz $\omega$ (Omega) beträgt $2\pi f$, in Radianten pro Sekunde, und die Anfangsphase $\varphi$ (phi) fixiert die Position zum Zeitpunkt $t=0$: mit $\varphi=0$ beginnt der Körper ab $x=A$. Ein einfaches Pendel mit einer Länge von $\ell$, für kleine Schwingungen, hat $T=2\pi\sqrt{\dfrac{\ell}{g}}$ Periode, unabhängig von der Masse; mit $\ell=1\,\mathrm{m}$ erhalten Sie $T=2\pi\sqrt{\dfrac{1\,\mathrm{m}}{9{,}8\,\mathrm{m/s^2}}}\approx2{,}0\,\mathrm{s}$. Eine periodische Kraft mit einer Frequenz nahe der natürlichen Frequenz eines Systems gibt ihr Energie in jedem Zyklus und erhöht ihre Amplitude: das ist **Resonanz**, wie in einer Schwingung, die mit seinen Schwingungen in der Zeit geschoben wird.

Eine **Welle** ist eine Störung, die sich ausbreitet und Energie transportiert, ohne Materie zu transportieren. Es ist **transversal**, wenn die Punkte des Mediums (das Material, in dem es sich ausbreitet) senkrecht zur Richtung der Ausbreitung oszillieren, wie in einer Schnur, und **longitudinal**, wenn sie entlang oszillieren. Die **Wellenlänge** $\lambda$ (lambda) ist der Abstand zwischen zwei aufeinander folgenden Kämmen, d.h. zwischen zwei Punkten maximaler Verschiebung. In einer Periode geht die Welle um eine Wellenlänge vor, so dass die Ausbreitungsgeschwindigkeit
$$
v=\frac{\lambda}{T}=\lambda f.
$$
**Ton** ist eine Längswelle. Es verbreitet sich in einem materiellen Medium und nicht im Vakuum, und in der Luft ist seine Geschwindigkeit etwa $340\,\mathrm{m/s}$. Licht ist eine elektromagnetische Welle und verbreitet sich auch in einem Vakuum.
:::

:::esempio{titolo="Ein Wellenprofil lesen"}
Die Grafik zeigt eine Welle in einem festen Moment: horizontal die Position in Metern, vertikal die Verschiebung der Punkte des Mediums in Zentimetern. Zwei aufeinander folgende Kämme befinden sich in $x=1\,\mathrm{m}$ und in $x=5\,\mathrm{m}$, so $\lambda=5\,\mathrm{m}-1\,\mathrm{m}=4\,\mathrm{m}$; die maximale Verschiebung, $1\,\mathrm{cm}$, ist die Amplitude. Das Profil enthält keine Informationen über die Zeit, so dass die Frequenz ein zusätzliches Datum ist. Mit $f=3\,\mathrm{Hz}$ ist die Geschwindigkeit $v=\lambda f=4\,\mathrm{m}\cdot3\,\mathrm{Hz}=12\,\mathrm{m/s}$.

::grafico{f="sin(pi*x/2)" xmin=0 xmax=8 ymin=-1.5 ymax=1.5 nomi="x,y" legenda="y=\sin(\pi x/2)" punti="1,1,pieno;5,1,pieno" titolo="Abszissen in Metern und Ordinaten in cm. Die Wellenberge liegen 4 m auseinander und die Amplitude beträgt 1 cm"}
:::

:::osservazione
- Eine Welle, die von einem Medium zum anderen übergeht, hält ihre Frequenz, die von der Quelle fixiert wird. Wenn sich die Geschwindigkeit ändert, ändert sich der Anteil $\lambda=\dfrac vf$: ein Klang von $340\,\mathrm{Hz}$ hat $\lambda=\dfrac{340\,\mathrm{m/s}}{340\,\mathrm{Hz}}=1\,\mathrm{m}$ in der Luft und, bei ca. $1500\,\mathrm{m/s}$, $\lambda=\dfrac{1500\,\mathrm{m/s}}{340\,\mathrm{Hz}}\approx4{,}4\,\mathrm{m}$ in Wasser.
- Wo zwei Wellen aufeinandertreffen, addieren die Verschiebungen: das ist **Überlagerung**. Wellen in Phase, mit Kämmen auf Kämmen, verstärken sich gegenseitig; Wellen in entgegengesetzter Phase, mit Kämmen auf Trogs, schwächen einander und, für gleiche Amplitude, absagen.
- Die **Verteidigung** ist die Erweiterung einer Welle über eine Öffnung oder ein Hindernis hinaus; sie ist markiert, wenn die Öffnungsgröße nahe der Wellenlänge liegt.
- Für die **Doppler-Effekt**, wenn eine Schallquelle einem stillstehenden Beobachter näher kommt, kommen die Kämme näher, und die Frequenz ist größer als die Frequenz, die ausgestrahlt wird; wenn sie sich entfernt, ist sie geringer.
- Ein **echo** ist der Klang, der von einer Wand reflektiert wird. Für eine Wand in der Entfernung $d$ bewegt sich der Klang $2d$, also mit der Geschwindigkeit $v$ und der Verzögerung $\Delta t$, $d=\dfrac{v\Delta t}{2}$.
:::

## Reflexion, Brechung und Linsen

:::teorema{#ottica titolo="Reflexion und snelliussches Gesetz"}
Ein **Rang** ist der gerade Weg des Lichts in einem homogenen Medium, das heißt mit den gleichen Eigenschaften an jedem Punkt. An der Oberfläche zwischen zwei Medien geht ein Teil des Lichts zurück (**Reflexion**), und ein Teil durchläuft eine Richtungsänderung (**Refraktion**). Winkel werden vom **normalen**, dem senkrecht zur Oberfläche am Einfallspunkt gemessen. In der Reflexion entspricht der reflektierte Winkel dem einfallenden Winkel. Ein ebener Spiegel bildet sich hinter sich, in derselben Entfernung wie das Objekt, ein **virtuelles** Bild, aus dem die Strahlen zu kommen scheinen, ohne es zu durchqueren. Wer $1{,}5\,\mathrm{m}$ vom Spiegel entfernt ist, sieht sein Bild bei $1{,}5\,\mathrm{m}+1{,}5\,\mathrm{m}=3\,\mathrm{m}$ selbst.

Der**Brechungsindex** eines Mediums beträgt $n=\dfrac cv$, Verhältnis zwischen der Lichtgeschwindigkeit im Vakuum, $c=3{,}0\cdot10^8\,\mathrm{m/s}$ und der in der Mitte; er ist etwa $1$ für Luft, $1{,}33$ für Wasser und $1{,}5$ für Glas, wobei das Licht $\dfrac{3{,}0\cdot10^8\,\mathrm{m/s}}{1{,}5}=2{,}0\cdot10^8\,\mathrm{m/s}$ Geschwindigkeit hat. **Snells Gesetz** bezieht sich auf den Einfallswinkel $\theta_1$ und den Brechungswinkel $\theta_2$:
$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$
Beim Eintritt in ein Medium höheren Index biegt sich ein schräger Strahl in Richtung Normal. Von der Luft, mit $n_1=1$ bis zu einer Flüssigkeit mit $n_2=1{,}41$, für $\theta_1=45^\circ$ ist es $\sin\theta_2=\dfrac{1\cdot\sin45^\circ}{1{,}41}=\dfrac{0{,}707}{1{,}41}\approx0{,}50$, dann $\theta_2\approx30^\circ$. Im Durchgang bleibt die Frequenz unverändert, während sich Geschwindigkeit und Wellenlänge verändern.
:::

:::definizione{#riflessione-totale titolo="Grenzwinkel und Dispersion"}
Wenn Licht in ein Medium mit niedrigerem Index ($n_2<n_1$) übergeht, biegt sich der gebrochene Strahl vom Normalen ab. Mit steigendem Einfallswinkel erreicht der Brechungswinkel $90^\circ$. Der Einfallswinkel, für den dies geschieht, ist der **kritische Winkel** $\theta_c$; seit $\sin90^\circ=1$, Snells Gesetz gibt
$$
\sin\theta_c=\frac{n_2}{n_1}.
$$
Bei Einfallswinkeln größer als $\theta_c$ gibt es keinen gebrochenen Strahl und das ganze Licht wird reflektiert: das ist **gesamte innere Reflexion**. Von einem Medium des Index $2$ in Luft $\sin\theta_c=\dfrac12$, also $\theta_c=30^\circ$.

**Dispersion** ist die Abhängigkeit des Brechungsindex von der Wellenlänge, d. h. von der Farbe. Deshalb lenkt ein Prisma Farben durch verschiedene Winkel ab und trennt das weiße Licht.
:::

:::teorema{#lenti titolo="Dünne Linsen"}
Eine **Lentin** leitet die Lichtstrahlen durch Brechung ab. Eine **konvergente Linse** bringt an einem Punkt, dem **Feuer**, die Strahlen, die parallel zu ihrer Achse kommen, die gerade Linie, die senkrecht zur Linse durch ihre Mitte verläuft, zusammen; eine Linse **divergente** erweitert sie. Die **fokale Länge** $f$ ist der Abstand des Fokusses zur Linse, der als positiv für konvergierende Linsen und negativ für divergierende Linsen genommen wird. $p$ sei der Abstand des Objekts vom Objektiv und $q$ der des Bildes. Bei einer dünnen Linse (Dicke vernachlässigbar im Vergleich zu $f$) und Strahlen nur leicht zur Achse geneigt (paraxiale Näherung),
$$
\frac1f=\frac1p+\frac1q,\qquad M=-\frac qp.
$$
Die **Vergrößerung** $M$ ist das Verhältnis der Höhe des Bildes zu der des Objekts. Für ein Objekt, das vor der Linse $p$ platziert ist, ist es positiv, und die Zeichen $q$ und $M$ beschreiben das Bild.

- Wenn $q>0$ das Bild **real** ist, bildet es sich jenseits des Objektivs und kann auf einem Bildschirm gefangen werden. Wenn $q<0$ ist es **virtual** und liegt auf der Seite des Objekts.
- Wenn $M<0$ das Bild invertiert ist; wenn $M>0$ es aufrecht ist.

Mit $f=10\,\mathrm{cm}$ und $p=30\,\mathrm{cm}$, $\dfrac1q=\dfrac1{10\,\mathrm{cm}}-\dfrac1{30\,\mathrm{cm}}=\dfrac{3-1}{30\,\mathrm{cm}}=\dfrac1{15\,\mathrm{cm}}$, also $q=15\,\mathrm{cm}$ und $M=-\dfrac{15\,\mathrm{cm}}{30\,\mathrm{cm}}=-\dfrac12$; das Bild ist also real, invertiert und halb so hoch wie das Objekt. Mit dem Objekt zwischen Fokus und Objektiv, bei $p=5\,\mathrm{cm}$, $\dfrac1q=\dfrac1{10\,\mathrm{cm}}-\dfrac1{5\,\mathrm{cm}}=-\dfrac1{10\,\mathrm{cm}}$, also $q=-10\,\mathrm{cm}$ und $M=-\dfrac{-10\,\mathrm{cm}}{5\,\mathrm{cm}}=2$; das Bild ist also virtuell, aufrecht und doppelt so hoch. Eine divergierende Linse gibt ein virtuelles, aufrechtes und reduziertes Bild eines Objekts.
:::

## Ladungen, Stromkreise und Magnetismus

:::teorema{#campo-elettrico titolo="Elektrische Kraft und Potenzial"}
Die **elektrische Ladung** ist eine Eigenschaft der Materie, positiv oder negativ, die in coulomb ($\mathrm{C}$) gemessen wird. In Atomen haben Protonen eine positive Ladung und die negativen Elektronen, mit dem absoluten Wert $1{,}6\cdot10^{-19}\,\mathrm{C}$, die sogenannte elementare Ladung. Ladungen des gleichen Zeichens abstoßen, Ladungen des entgegengesetzten Zeichens anziehen. In **Leitungen**, wie Metalle, sind einige der Elektronen frei zu bewegen; in **Isolatoren** bleiben die Elektronen an die Atome gebunden. Reiben und Kontakt übertragen Elektronen von einem Körper zum anderen, und in einem isolierten System wird die Gesamtladung konserviert. Zwei identische leitende Kugeln mit Ladungen $6\cdot10^{-6}\,\mathrm{C}$ und $-2\cdot10^{-6}\,\mathrm{C}$, die weit von anderen Körpern in Kontakt gebracht werden, teilen sich durch Symmetrie gleich die Gesamtladung $4\cdot10^{-6}\,\mathrm{C}$, also jeder hat $2\cdot10^{-6}\,\mathrm{C}$.

Nach dem Gesetz von **Coulomb** üben zwei Punkte $q_1$ und $q_2$ (von vernachlässigbarer Größe im Vergleich zu ihrer Trennung $r$) im Vakuum auf einander eine Kraft aus, die entlang der Geraden, die sie verbindet, von der Größe
$$
F=k\frac{|q_1q_2|}{r^2},
$$
mit $k=9{,}0\cdot10^9\,\mathrm{N\,m^2/C^2}$. Zwei Ladungen $2\cdot10^{-6}\,\mathrm{C}$ zu $0{,}3\,\mathrm{m}$ mit $9{,}0\cdot10^9\,\mathrm{N\,m^2/C^2}\cdot\dfrac{(2\cdot10^{-6}\,\mathrm{C})^2}{(0{,}3\,\mathrm{m})^2}=0{,}4\,\mathrm{N}$.

Das **Elektrofeld** an einem Punkt ist die Kraft, die auf eine positive Ladung $q$ an diesem Punkt wirkt, geteilt durch $q$: $\vec E=\dfrac{\vec F}{q}$, in $\mathrm{N/C}$. Eine Ladung im Feld erfährt die Kraft $q\vec E$, im gleichen Sinne wie das Feld, wenn sie positiv und gegenüber ist, wenn sie negativ ist: in einem Feld von $500\,\mathrm{N/C}$ erfährt eine Ladung von $2\cdot10^{-6}\,\mathrm{C}$ $2\cdot10^{-6}\,\mathrm{C}\cdot500\,\mathrm{N/C}=10^{-3}\,\mathrm{N}$. Die Felder mehrerer Ladungen addieren sich als Vektoren. Innerhalb eines Leiters, dessen Ladungen sich in Ruhe befinden (elektrostatisches Gleichgewicht) ist das Feld Null.

Das **elektrische Potential** $V$ an einem Punkt ist die potentielle Energie pro Stückladung in Volt ($1\,\mathrm{V}=1\,\mathrm{J/C}$). Die **Differenz des Potentials**$\Delta V$ zwischen zwei Punkten, auch**Differenz** genannt, gibt die mögliche Energieänderung einer Ladung $q$, die von einem in den anderen, $\Delta U=q\Delta V$ wechselt; die Feldarbeit beträgt $-\Delta U$. Eine Ladung von $2\,\mathrm{C}$, die $1{,}5\,\mathrm{V}$ durchquert, variiert ihre Energie von $2\,\mathrm{C}\cdot1{,}5\,\mathrm{V}=3\,\mathrm{J}$. Ein **Condensator**besteht aus zwei Antriebsplatten, den Rüstungen, mit entgegengesetzten Ladungen des Moduls $Q=C\Delta V$; die**Kapazität** $C$ wird in Farad gemessen ($1\,\mathrm{F}=1\,\mathrm{C/V}$). Mit $C=2\cdot10^{-6}\,\mathrm{F}$ und $\Delta V=10\,\mathrm{V}$ hat man $Q=2\cdot10^{-5}\,\mathrm{C}$.
:::

:::definizione{#circuiti titolo="Strom und Widerstand"}
Der **Strom** ist ein bestelltes Motorrad mit Ladungen. Die **Stromintensität** ist die Ladung, die einen Abschnitt des Leiters in der Zeiteinheit, $I=\dfrac{\Delta Q}{\Delta t}$ in Ampere ($1\,\mathrm{A}=1\,\mathrm{C/s}$): wenn in $10\,\mathrm{s}$ $5\,\mathrm{C}$ vorbeigeht, ist der Strom $\dfrac{5\,\mathrm{C}}{10\,\mathrm{s}}=0{,}5\,\mathrm{A}$. Konventionelle Stromflüsse würden sich auf positive Gebühren auswirken. Ein **Generator**, wie ein Stapel, hält zwischen seinen Polen eine Spannung $V$; ein **Circuito** ist ein geschlossener Weg der Leiter, der die beiden Pole verbindet. Der **Widerstand** $R$ eines Leiters ist das Verhältnis der Spannung über ihn zum Strom durch ihn, in Ohm ($1\,\Omega=1\,\mathrm{V/A}$). Für einen metallischen Leiter bei konstanter Temperatur $R$ hängt nicht vom Strom ab, und **Ohm's Gesetz** $V=RI$ hält. Ein Widerstandsteil, d.h. eine feste Festigkeit, $20\,\Omega$ zu $10\,\mathrm{V}$ wird von $\dfrac{10\,\mathrm{V}}{20\,\Omega}=0{,}5\,\mathrm{A}$.

Die absorbierte **Leistung** beträgt $P=VI=I^2R=\dfrac{V^2}{R}$ Watt, und im Widerstand wird sie zur Wärme; bei konstanter Leistung ist die Energie in der Zeit $\Delta t$ $P\Delta t$. Der frühere Widerstandsgeber absorbiert $10\,\mathrm{V}\cdot0{,}5\,\mathrm{A}=5\,\mathrm{W}$, d.h. $5\,\mathrm{W}\cdot60\,\mathrm{s}=300\,\mathrm{J}$ in einer Minute.

- **In Serie** tragen die Widerstände den gleichen Strom und $R_{\mathrm{eq}}=R_1+R_2$.
- **In parallel** haben sie die gleiche Spannung und $\dfrac1{R_{\mathrm{eq}}}=\dfrac1{R_1}+\dfrac1{R_2}$.

Der äquivalente Widerstand $R_{\mathrm{eq}}$ ist der eines einzelnen Widerstandes, der die beiden ersetzt, während er den gleichen Strom in der Quelle zurücklässt. Mit $20\,\Omega$ und $30\,\Omega$ erhält man $50\,\Omega$ in Serie und seit $\dfrac1{20\,\Omega}+\dfrac1{30\,\Omega}=\dfrac{3+2}{60\,\Omega}=\dfrac1{12\,\Omega}$, $12\,\Omega$ parallel. An einer Kreuzung (ein Punkt, an dem drei oder mehr Drähte aufeinandertreffen) entspricht die Summe der eingehenden Ströme der der ausgehenden, weil Ladung konserviert wird. Ein offener Schalter stoppt den Strom in seinem eigenen Zweig, d.h. in der Schaltung, in die er eingefügt wird. Eine ideale Quelle hält die gleiche Spannung, egal welcher Strom sie liefert, so dass die anderen Zweige einer parallelen Verbindung durch eine ideale Quelle zugeführt bleiben bei der gleichen Spannung.

Ein Ammeter misst Strom, ist in Serie verbunden und hat idealerweise einen Nullwiderstand. Ein Voltmeter misst die Spannung, ist parallel angeschlossen und hat im Idealfall einen unendlichen Widerstand. Die **Elektroantriebskraft** $\mathcal E$ ist die Spannung einer Quelle, die keinen Strom liefert. Wenn der Generator $r$ Innenwiderstand hat und den Strom $I$ ausgibt, ist die Spannung an den Polen $V=\mathcal E-Ir$: mit $9\,\mathrm{V}$, $1\,\Omega$ und $0{,}5\,\mathrm{A}$ ist $9\,\mathrm{V}-0{,}5\,\mathrm{A}\cdot1\,\Omega=8{,}5\,\mathrm{V}$ wert.
:::

:::definizione{#magnetismo titolo="Magnetfeld und Lorentzkraft"}
Ein **Magnet** hat zwei Pole, Nord und Süd: gleich große Pole stürzen ab und verschiedene Pole ziehen an. Jedes Stück eines zerbrochenen Magneten hat wieder zwei Pole. Um einen Magneten herum gibt es ein **magnetisches Feld** $\vec B$, ein Vektor, der in Teslas ($\mathrm{T}$) gemessen wird, der an jedem Punkt die Richtung einer Kompassnadel hat. In ferromagnetischen Materialien, wie Eisen, reihen sich kleine magnetisierte Regionen, sogenannte Definitionsmengen, im gleichen Sinne an und das Material wird zum Magneten. Ein Strom erzeugt auch ein Magnetfeld: Um einen geraden Draht herum sind die Feldlinien, die an jedem Punkt die Richtung des Feldes haben, Kreise, die auf dem Draht zentriert sind.

Die Ladung $q$, die sich mit der Geschwindigkeit $v$ bewegt, wird durch die **Lorentzkraft**, senkrecht zur Geschwindigkeit und zum Feld, der Magnitude $F=|q|vB\sin\theta$, beeinflusst, wobei $\theta$ der Winkel zwischen der Geschwindigkeit und dem Feld ist. Es ist Null, wenn die Geschwindigkeit parallel zum Feld ist und am größten, wenn es senkrecht ist. Ein Proton mit einer Ladung von $1{,}6\cdot10^{-19}\,\mathrm{C}$, das sich bei $2\cdot10^5\,\mathrm{m/s}$ senkrecht zu einem $0{,}5\,\mathrm{T}$-Feld bewegt, erleidet $1{,}6\cdot10^{-19}\,\mathrm{C}\cdot2\cdot10^5\,\mathrm{m/s}\cdot0{,}5\,\mathrm{T}=1{,}6\cdot10^{-14}\,\mathrm{N}$. Da es senkrecht zur Geschwindigkeit ist, arbeitet die Kraft Null und ändert nur die Bewegungsrichtung. In einem einheitlichen Feld, mit der Geschwindigkeit senkrecht zum Feld und keine anderen Kräfte, ist die Bewegung eine einheitliche kreisförmige Bewegung.

Der **magnetische Fluss** durch einen Kreis misst, wieviel Feld die von ihm umgebene Fläche durchquert; für ein gleichmäßiges Feld senkrecht zur Fläche $A$ ergibt es $BA$. Wenn sich der Fluss ändert, wird eine elektromotorische Kraft in den Kreislauf induziert: das ist **elektromagnetische Induktion**. Nach Lenz' Gesetz erzeugt der induzierte Strom ein Feld, das sich der Veränderung des Flusses widersetzt, die ihn erzeugt hat.

Unterschiedliche elektrische und magnetische Felder erzeugen sich gegenseitig und verbreiten sich als **elektromagnetische Wellen**. Im Vakuum sind alle Geschwindigkeiten $c$, also $c=\lambda f$: Bei $10^8\,\mathrm{Hz}$ ist die Wellenlänge $\dfrac{3{,}0\cdot10^8\,\mathrm{m/s}}{10^8\,\mathrm{Hz}}=3\,\mathrm{m}$. In der Reihenfolge der zunehmenden Frequenz und der abnehmenden Wellenlänge umfasst das Spektrum, das Set all dieser Wellen, Radiowellen, Mikrowellen, Infrarot, sichtbares Licht, ultraviolette, Röntgenstrahlen und Gammastrahlen.
:::

:::definizione{#corpo-nero titolo="Wärmestrahlung und schwarzer Körper"}
Jeder Körper sendet elektromagnetische Wellen wegen seiner Temperatur aus: das ist **thermische Strahlung**. Ein **schwarzer Körper** ist ein idealer Körper, der die gesamte Strahlung absorbiert, die ihn trifft. Die Strahlung, die sie ausstrahlt, hängt nur von der absoluten Temperatur $T$ ab, enthält alle Wellenlängen (ein kontinuierliches Spektrum) und hat eine maximale Intensität bei einer Wellenlänge $\lambda_{\max}$. Die **Wiener Gesetz** erklärt, dass $\lambda_{\max}T=b$, mit $b=2{,}9\cdot10^{-3}\,\mathrm{m\,K}$, so dass ein wärmerer Körper hat das Maximum bei einer kleineren Wellenlänge. Für die Oberfläche der Sonne, bei ca. $5800\,\mathrm{K}$, ist es $\lambda_{\max}=\dfrac{2{,}9\cdot10^{-3}\,\mathrm{m\,K}}{5800\,\mathrm{K}}=5{,}0\cdot10^{-7}\,\mathrm{m}$, im sichtbaren Licht. Das **Gesetz von Stefan-Boltzmann** gibt die Leistung pro Oberflächeneinheit, $\dfrac PA=\sigma T^4$, mit $\sigma=5{,}67\cdot10^{-8}\,\mathrm{W/(m^2\,K^4)}$ ($\sigma$ ist der Buchstabe Sigma): Wenn $T$ verdoppelt, wird die Leistung $2^4=16$ mal größer.

Um die Form des Spektrums zu erklären, nahm er im 1900 Planck an, dass Materie Energie mit Frequenz $f$ nur in Vielfachen von $hf$, wo $h=6{,}63\cdot10^{-34}\,\mathrm{J\,s}$ die Planck-Konstante ist, tauscht. Diese Hypothese ist am Ursprung der Quantenphysik.
:::

:::definizione{#fisica-moderna titolo="Photonen, Energieniveaus und Radioaktivität"}
Das Licht der Frequenz $f$ trägt Energie in unteilbaren Paketen, **Photonen**, jedes von Energie $E=hf=\dfrac{hc}{\lambda}$, also entspricht eine höhere Frequenz einem Photon größerer Energie. Ein grünes Licht Photon mit $f=6{,}0\cdot10^{14}\,\mathrm{Hz}$, hat $E=6{,}63\cdot10^{-34}\,\mathrm{J\,s}\cdot6{,}0\cdot10^{14}\,\mathrm{Hz}\approx4{,}0\cdot10^{-19}\,\mathrm{J}$. Der **photoelektrische Effekt** ist die Emission von Elektronen aus einem von Licht getroffenem Metall. Jedes Elektron absorbiert ein Photon und hinterlässt nur, wenn $hf$ die Extraktionsarbeit $W_0$ des Metalls übersteigt, auch als Arbeitsfunktion bezeichnet; die maximale kinetische Energie beträgt $K_{\max}=hf-W_0$. $W_0=3{,}0\cdot10^{-19}\,\mathrm{J}$: Mit grünem Licht $K_{\max}=4{,}0\cdot10^{-19}\,\mathrm{J}-3{,}0\cdot10^{-19}\,\mathrm{J}=1{,}0\cdot10^{-19}\,\mathrm{J}$. Ein intensiveres Licht derselben Frequenz bringt mehr Photonen, so dass es mehr Elektronen freisetzt, jedes mit der gleichen maximalen Energie.

In einem Atom haben die Elektronen nur bestimmte Energiewerte, die **-Levels**. Beim Übergang von einer Ebene $E_2$ auf eine untere Ebene $E_1$ sendet das Atom ein Photon mit $hf=E_2-E_1$ aus.

Der Kern besteht aus Protonen und Neutronen: die **atomische Zahl**$Z$ zählt die Protonen, die**Massezahl** $A$ zählt Protonen und Neutronen. Ein instabiler Kern transformiert sich durch Strahlung, und das ist **radioaktiver Zerfall**.

- **Alpha.** Der Kern strahlt einen Heliumkern aus zwei Protonen und zwei Neutronen aus, $A$ nimmt ab $4$ und $Z$ von $2$. Uran-238, mit $Z=92$, wird Thorium-234, mit $Z=90$.
- **Beta minus.** Ein Neutron wird ein Proton und strahlt ein Elektron und ein Neutrino aus, ein neutrales Teilchen mit sehr geringer Masse, so dass $A$ unverändert bleibt und $Z$ um $1$ steigt.
- **Gamma.** Der Kern emittiert ein hochenergetisches Photon und senkt seine eigene Energie, während $A$ und $Z$ unverändert bleiben.

Die **Halbwertszeit** ist die Zeit, in der die Hälfte der Kerne verfällt. Nach $n$ Halbwertszeiten bleibt der Anteil $\left(\dfrac12\right)^n$ der Anfangskerne: Jod-131, mit Halbwertszeit von $8$ Tagen, nach $24$ Tagen auf $\left(\dfrac12\right)^3=\dfrac18$.
:::
