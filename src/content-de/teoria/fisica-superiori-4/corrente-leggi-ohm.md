---
titolo: "Elektrischer Strom, Ohm’sches Gesetz und Joule’sche Wärme"
sommario: "Stromrichtung und Stromstärke, Widerstand, Temperatur, elektrische Leistung, Messungen und Energieverbrauch."
---

## Stromstärke und Stromrichtung

:::definizione{#corrente titolo="Ladung durch einen Querschnitt"}
Wir betrachten einen Querschnitt des Drahts und legen entlang des Leiters eine positive Richtung fest. Mit $\Delta q$ bezeichnen wir die vorzeichenbehaftete Gesamtladung, die den Querschnitt in der Zeit $\Delta t$ durchquert. Eine positive Ladung, die sich in der festgelegten Richtung bewegt, liefert einen positiven Beitrag. Eine negative Ladung mit derselben Bewegungsrichtung liefert einen negativen Beitrag. Die **mittlere Stromstärke** ist

$$
I_{\mathrm{media}}=\frac{\Delta q}{\Delta t},\qquad 1\,\mathrm{A}=1\,\mathrm{C/s}.
$$

Ein Ampere misst Coulombs pro Sekunde. Wenn Strom konstant ist, $\Delta q=I\Delta t$. Zum Beispiel $0{,}50\,\mathrm{A}$ pro Minute entsprechen $30\,\mathrm{C}$. Aktuelle Bedenken Durchgang durch den Abschnitt während einer Messung. Die Ladung, die im Metall zu einem bestimmten Moment vorhanden ist, ist eine andere Menge.

**Konventionelle Strom** Punkte in Richtung positive Ladungen würden sich bewegen. In einem Metalldraht sind die Elektronen negativ geladen, so dass ihre durchschnittliche Drift dieser Richtung entgegengesetzt ist. Das Umkehren der Referenzrichtung kehrt das zugewiesene Zeichen von $I$ um, während der physikalische Fluss über den Abschnitt gleich bleibt.
:::

:::esempio{titolo="Stromänderung während der Messung"}
Ein Strom ist $1{,}2\,\mathrm{A}$ mal $5\,\mathrm{s}$ und $0{,}30\,\mathrm{A}$ mal $15\,\mathrm{s}$ mal in derselben Richtung. Die Gesamtladung wird durch Hinzufügen der in jedem Intervall übergebenen Ladung ermittelt.

$$
\Delta q=(1{,}2\cdot 5+0{,}30\cdot 15)\,\mathrm{C}=10{,}5\,\mathrm{C},\qquad I_{\mathrm{media}}=\frac{10{,}5}{20}\,\mathrm{A}=0{,}525\,\mathrm{A}.
$$

Das zweite Intervall dauert dreimal so lange wie das erste, so dass es mehr Gewicht im Durchschnitt trägt. Wenn der Strom des zweiten Abschnitts dagegen ist, muss der Begriff $4{,}5\,\mathrm{C}$ negatives Vorzeichen und der Saldo wird $1{,}5\,\mathrm{C}$. Der Betrag der Ladung, die in den beiden Versen durchläuft, ist insgesamt noch $10{,}5\,\mathrm{C}$ wert.

::grafico{f="0" area="1.2;0;0;5|0.3;0;5;20" xmin=0 xmax=20 ymin=0 ymax=1.5 nomi="t,I" punti="5,1.2,pieno;20,0.3,pieno" titolo="Zeit in Sekunden und Stromstärke in Ampere. Die Fläche unter dem Graphen entspricht der Ladung von $6{,}0\,\mathrm{C}$ im ersten und $4{,}5\,\mathrm{C}$ im zweiten Abschnitt."}
:::

:::attenzione
Das Vorzeichen von $I$ hängt von der gewählten positiven Richtung und von der Nettoladung ab, und nicht vom Zeichen der Träger. Wenn $3{,}0\cdot10^{18}$ Elektronen pro Sekunde von rechts nach links durch den Abschnitt führen, ist die negative Ladung, die nach links geht, eine positive Ladung, die nach rechts geht. Mit der positiven Richtung von links nach rechts,

$$
I=\frac{3{,}0\cdot10^{18}\cdot1{,}60\cdot10^{-19}\,\mathrm{C}}{1\,\mathrm{s}}=+0{,}48\,\mathrm{A}.
$$

Mit dem positiven Gegenzug würde der gleiche physische Strom $-0{,}48\,\mathrm{A}$ geben.
:::

:::esempio{titolo="Wie viele Elektronen pro Sekunde?"}
Jedes Elektron trägt eine Modulladung $e=1{,}60\cdot10^{-19}\,\mathrm{C}$, so dass die Anzahl der Elektronen, die durch den Abschnitt in der Zeit $\Delta t$ ist $N=\dfrac{|I|\Delta t}{e}$. Für $I=1{,}0\,\mathrm{A}$ und $\Delta t=1\,\mathrm{s}$

$$
N=\frac{1{,}0\cdot1}{1{,}60\cdot10^{-19}}=6{,}25\cdot10^{18}.
$$

Ein Ampere entspricht also dem Übergang von etwa $6{,}25$ Milliarden Milliarden Elektronen pro Sekunde. Da die verfügbaren Träger extrem zahlreich sind, kann die Drift jedes einzelnen sehr langsam sein.
:::

## Ladungsträger und Driftgeschwindigkeit

:::teorema{#deriva titolo="Strom einer Ladungsträgerart"}
In einem einheitlichen Abschnitt mit einem einzigen Trägertyp, entweder $n$ Anzahl Träger pro Volumeneinheit, $q$ Ladung jeder, $A$ Bereich des Abschnitts und $v_d$ Modul der Driftgeschwindigkeit. Im Laufe der Zeit $\Delta t$ die Bewegung der Drift führt durch den Abschnitt die Träger, die im Durchschnitt in einem Volumen von $Av_d\Delta t$ enthalten sind. Multiplikation mit $n|q|$ ergibt sich das übertragene Ladungsmenge und teilt sich durch die folgende Zeit

$$
|I|=n|q|Av_d.
$$

Die Anzahl Dichte $n$ wird in $\mathrm{m^{-3}}$ und die Fläche in $\mathrm{m^2}$ gemessen. Die Multiplikation um $v_d$ gibt die Anzahl der pro Sekunde vorbeifahrenden Träger an. Zufällige Elektronenbewegung trägt in beide Richtungen bei. Drift, angetrieben vom elektrischen Feld, bestimmt das Nettoergebnis.
:::

:::esempio{titolo="Größenordnung der Driftgeschwindigkeit"}
Betrachten wir $n=8{,}0\cdot10^{28}\,\mathrm{m^{-3}}$, $|q|=1{,}60\cdot10^{-19}\,\mathrm{C}$, $A=1{,}0\,\mathrm{mm^2}=1{,}0\cdot10^{-6}\,\mathrm{m^2}$ und $I=1{,}0\,\mathrm{A}$. Drift Geschwindigkeit folgt durch Lösung für $v_d$.

$$
v_d=\frac{I}{n|q|A}=\frac{1{,}0}{8{,}0\cdot10^{28}\cdot1{,}60\cdot10^{-19}\cdot10^{-6}}\,\mathrm{m/s}\simeq7{,}81\cdot10^{-5}\,\mathrm{m/s}.
$$

In einer Sekunde ist also die durchschnittliche Drift etwa $0{,}078\,\mathrm{mm}$. Die schnelle Reaktion der Schaltung, wenn ein Schalter schließt, ist auf die Ausbreitung einer Änderung im elektromagnetischen Feld durch den Stromkreis zurückzuführen. Elektronen nehmen bereits in der Nähe des Gerätes an der Drift teil.
:::

:::esempio{titolo="Zeit für einen Meter"}
Mit der Driftgeschwindigkeit $7{,}81\cdot10^{-5}\,\mathrm{m/s}$ des Drahtes von $1{,}0\,\mathrm{mm^2}$ Pfad von $1{,}0\,\mathrm{A}$, ein Elektron, das mit konstanter Geschwindigkeit vorangeht, läuft $1{,}0\,\mathrm{m}$ in

$$
t=\frac{1{,}0\,\mathrm{m}}{7{,}81\cdot10^{-5}\,\mathrm{m/s}}\simeq1{,}28\cdot10^{4}\,\mathrm{s},
$$

$3{,}6\,\mathrm{h}$. Wenn der Strom in demselben Draht verdoppelt, verdoppelt sich $v_d$, weil er proportional zu $I$ ist, wenn $n$ und $A$ fixiert sind, und die Zeit halbiert wird.
:::

:::attenzione
Die Driftgeschwindigkeit ist viel kleiner als die Geschwindigkeit der thermischen Agitation. Im klassischen Modell eines freien Elektrongases bei $300\,\mathrm K$ ist die Wurzel-Mittel-Quadrat-Geschwindigkeit

$$
v=\sqrt{\frac{3k_BT}{m_e}}=\sqrt{\frac{3\cdot1{,}38\cdot10^{-23}\cdot300}{9{,}11\cdot10^{-31}}}\,\mathrm{m/s}\simeq1{,}2\cdot10^{5}\,\mathrm{m/s}.
$$

Die Drift von $7{,}8\cdot10^{-5}\,\mathrm{m/s}$ ist etwa $10^{-9}$ mal dieser Wert. Thermische Bewegung hat zufällige Richtungen und Null-Nettoladung über den Abschnitt, so dass nur die Drift trägt zu $I$.
:::

## Widerstand und Strom-Spannungs-Kennlinie

:::teorema{#ohm titolo="Ohmscher Leiter bei festen Bedingungen"}
Ein Bauteil ist **ohmisch** über einen Messbereich, wenn die Spannung über sie proportional zum Strom ist, während seine Bedingungen, insbesondere Temperatur, fixiert bleiben. Wir schreiben $V$ für den Spannungsabfall in Richtung konventioneller Strom über einen Widerstand.

$$
V=RI,\qquad 1\,\Omega=1\,\mathrm{V/A}.
$$

Wenn die horizontale Achse $I$ ist und die vertikale Achse $V$ ist, hat die Gerade Steigung $R$. Für zwei Punkte teilen Sie die vertikale Änderung durch die horizontale Änderung. Das Umdrehen der Achsen ergibt $I$ in Funktion von $V$ mit Steigung $\dfrac{1}{R}$ in $\mathrm{A/V}$. Die Einheiten identifizieren, welches Verhältnis das Diagramm gibt.
:::

:::esempio{titolo="Dieselben Widerstände in beiden Diagrammen"}
Für den Widerstandskörper von $2\,\Omega$ bis $I=1\,\mathrm{A}$ ist es $V=2\,\mathrm{V}$, während bei $I=2\,\mathrm{A}$ $V=4\,\mathrm{V}$. Auf dem Graphen von $V$ versus $I$ beträgt die Steigung $\dfrac{4-2}{2-1}\,\mathrm{V/A}=2\,\Omega$. Für $R=4\,\Omega$ ist die Steigung doppelt so groß. Mit den getauschten Achsen zieht bei $V=4\,\mathrm{V}$ der erste Widerstand $2\,\mathrm{A}$ und der zweite $1\,\mathrm{A}$. Die steilere Linie stellt nun den kleineren Widerstand dar.

::grafico{f="2*x;4*x" xmin=0 xmax=3 ymin=0 ymax=13 nomi="I,V" legenda="R=2\,\Omega; R=4\,\Omega" punti="1,2,pieno;2,4,pieno" titolo="Spannung in Volt und Stromstärke in Ampere. Die Steigung gibt den Widerstand an."}

::grafico{f="x/2;x/4" xmin=0 xmax=8 ymin=0 ymax=5 nomi="V,I" legenda="R=2\,\Omega; R=4\,\Omega" punti="4,2,pieno;4,1,pieno" titolo="Stromstärke in Ampere und Spannung in Volt. Die Steigung ist der Kehrwert des Widerstands."}
:::

:::attenzione
Das Verhältnis $\dfrac{V}{I}$ kann an einem Punkt auf jedem Merkmal gemessen werden, wo $I\neq0$. Ohm's Gesetz zu testen erfordert, dass es über den Bereich konstant bleibt. Ein Teil, der $0{,}10\,\mathrm{A}$ bei $2\,\mathrm{V}$ und $0{,}15\,\mathrm{A}$ bei $4\,\mathrm{V}$ absorbiert, gibt eine Beziehung von $20\,\Omega$ und etwa $26{,}7\,\Omega$. Sind die Messbedingungen gleich, kann ein einziger konstanter Widerstand nicht beide Punkte beschreiben. Ein Filament, das sich aufheizt, kann genau diese Art von Veränderung in der Steigung erzeugen.
:::

:::osservazione
Ein Bauteil ist ohmmisch, wenn das Merkmal mit $I$ auf der vertikalen und $V$ auf der horizontalen Achse eine Gerade durch den Ursprung ist. Das Merkmal der Komponente in der vorherigen Warnung ist eine Kurve, deren Steigung mit $V$ wächst. Die Gerade für den Ursprung und den ersten Punkt würde $0{,}20\,\mathrm{A}$ bis $4\,\mathrm{V}$ gegenüber $0{,}15\,\mathrm{A}$ gemessen.

::grafico{f="100*(x/2)^0.585;50*x" xmin=0 xmax=6 ymin=0 ymax=400 nomi="V,I (mA)" legenda="\mathrm{componente\ non\ ohmico};R=20\,\Omega" punti="2,100,pieno;4,150,pieno" titolo="Spannung in Volt und Stromstärke in Milliampere. Vom gemeinsamen Punkt an weicht die Kurve von der Geraden eines Widerstands von $20\,\Omega$ ab."}
:::

## Spezifischer Widerstand, Länge und Querschnitt

:::teorema{#resistivita titolo="Widerstandsgesetz für Leiter"}
bei fester Temperatur, für einen gleichmäßigen homogenen Draht der Länge $L$ und Querschnittsfläche $A$,

$$
R=\rho\frac{L}{A}.
$$

**Resistivität** $\rho$ beschreibt das Material und wird in $\Omega\,\mathrm{m}$ gemessen. Die Verdoppelung der Länge am gleichen Material und Querschnitt verdoppelt den Widerstand. Verdoppeln eines kreisförmigen Drahtdurchmessers statt Vierfach $A=\dfrac{\pi d^2}{4}$ und reduziert den Widerstand auf ein Viertel.

Wenn der Draht bei konstantem Volumen $\mathcal V=LA$ dehnt und sein spezifischer Widerstand gleich bleibt, sinkt der Querschnitt. $A=\dfrac{\mathcal V}{L}$ zu ersetzen, ergibt $R=\rho\dfrac{L^2}{\mathcal V}$. Unter diesen Annahmen vervierfacht sich die Länge des Widerstands, weil sich sowohl der Zähler als auch der Nenner im ursprünglichen Gesetz ändern.
:::

::::teorema{#filo-tratti titolo="Widerstand und Abmessungen des Drahtes"}
Betrachten Sie einen homogenen Draht der Länge $L=NL_1$ und Querschnitt $A=MA_1$, mit $N$ und $M$ Ganzzahlen, bei fester Temperatur. Jeder Draht der Länge $L_1$ und Querschnitt $A_1$ desselben Materials hat den gleichen Widerstand $R_1$ und gehorcht Ohm's Gesetz. Dann ist der Widerstand des großen Drahtes

$$
R=\frac{N}{M}R_1=\rho\frac{L}{A},\qquad \rho=\frac{R_1A_1}{L_1}.
$$

Die Konstante $\rho$ ist für alle Drähte des Materials gleich, da $R_1$, $A_1$ und $L_1$ auf jeden Draht dieses Materials verweisen. Diese Beziehung sagt den Widerstand eines Drahtes voraus, dessen Abmessungen sich von denen unterscheiden, die gemessen werden. Teile von $10\,\mathrm{m}$ und $1{,}0\,\mathrm{mm^2}$ mit $R_1=0{,}17\,\Omega$ Schäden, für $L=30\,\mathrm{m}$ und $A=2{,}0\,\mathrm{mm^2}$, $N=3$, $M=2$ und $R=\dfrac{3}{2}\cdot0{,}17\,\Omega=0{,}255\,\Omega$. Bei nicht-integeren Verhältnissen $\dfrac{L}{L_1}$ und $\dfrac{A}{A_1}$ wird die Formel durch Messungen bestätigt.

:::dimostrazione
Baue den großen Draht aus Drähten, die identisch mit dem Referenzdraht sind, zuerst nacheinander für die Länge und dann Seite an Seite für den Querschnitt.

Für die Länge $N$ Stück in eine Reihe stellen. Die Ladung sammelt sich nicht an den Kontaktstellen, so dass die gleiche aktuelle $I$ durch jedes Stück geht. Die Spannung über den Draht ist die Summe der Spannungen der einzelnen Stücke, weil die potentielle Differenz zwischen den Enden die Summe der potenziellen Unterschiede zwischen den aufeinander folgenden Punkten ist. Jedes Stück hat Spannung $R_1I$, also $V=NR_1I$ und der Widerstand der Reihe ist $\dfrac{V}{I}=NR_1$.

Für den Querschnitt, Platz $M$ identische Reihen nebeneinander, jede von Widerstand $NR_1$, mit ihren Enden verbunden. Die $M$ Reihen haben die gleichen Enden, so dass sie die gleiche Spannung $V$ haben und in jedem von ihnen der Strom $\dfrac{V}{NR_1}$ ist. An den Anschlussstellen wird die Ladung konserviert, so dass der Gesamtstrom die Summe ist

$$
I=M\frac{V}{NR_1},\qquad R=\frac{V}{I}=\frac{N}{M}R_1.
$$

$N=\dfrac{L}{L_1}$ und $M=\dfrac{A}{A_1}$

$$
R=\frac{R_1A_1}{L_1}\cdot\frac{L}{A}=\rho\frac{L}{A}.
$$
:::
::::

:::esempio{titolo="Vom Durchmesser zum Widerstand"}
Ein Kupferdraht mit $\rho=1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$ ist $5{,}0\,\mathrm{m}$ lang und hat einen Durchmesser von $1{,}0\,\mathrm{mm}$. Die Fläche des runden Abschnitts ist $A=\dfrac{\pi d^2}{4}=\pi\,(0{,}50\cdot10^{-3}\,\mathrm{m})^2=7{,}85\cdot10^{-7}\,\mathrm{m^2}$, also

$$
R=\rho\frac{L}{A}=\frac{1{,}7\cdot10^{-8}\cdot5{,}0}{7{,}85\cdot10^{-7}}\,\Omega=0{,}108\,\Omega.
$$

Mit Durchmesser $2{,}0\,\mathrm{mm}$ wird der Bereich vierfach und $R=0{,}027\,\Omega$. Ein Aluminiumdraht mit $\rho=2{,}8\cdot10^{-8}\,\Omega\,\mathrm{m}$ Länge $10\,\mathrm{m}$ und mit Abschnitt $1{,}0\,\mathrm{mm^2}=1{,}0\cdot10^{-6}\,\mathrm{m^2}$, hat $R=0{,}28\,\Omega$, gegenüber $0{,}17\,\Omega$ Kupfer mit denselben Dimensionen.

::grafico{f="21.65*x;5.411*x" xmin=0 xmax=10 ymin=0 ymax=250 nomi="L,R (mΩ)" legenda="d=1{,}0\,\mathrm{mm};d=2{,}0\,\mathrm{mm}" punti="5,108.2,pieno;5,27.1,pieno" titolo="Länge in Metern und Widerstand in Milliohm für zwei Kupferdrähte. Bei gleicher Länge ist der Widerstand umgekehrt proportional zum Quadrat des Durchmessers."}
:::

:::osservazione
Der spezifische Widerstanden bei $20\,{}^\circ\mathrm{C}$ von einigen Leitern sind:

- Kupfer $1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$;
- Aluminium $2{,}8\cdot10^{-8}\,\Omega\,\mathrm{m}$;
- Wolfram $5{,}6\cdot10^{-8}\,\Omega\,\mathrm{m}$;
- Nickelchrom (Legierung) $1{,}1\cdot10^{-6}\,\Omega\,\mathrm{m}$.

Ein Nickel-Chrom-Stein hat eine etwa $65$-fache spezifischer Widerstand als Kupferdraht mit denselben Dimensionen, weil $\dfrac{1{,}1\cdot10^{-6}}{1{,}7\cdot10^{-8}}\simeq65$. Aus diesem Grund werden Legierungen dieser Art in Heizelementen verwendet. Um $30\,\Omega$ mit Abschnitt $0{,}50\,\mathrm{mm^2}$ zu erhalten, braucht man etwa $14\,\mathrm{m}$ Nickel-Chrom, während es etwa $880\,\mathrm{m}$ Kupfer benötigt.
:::

:::attenzione
Widerstand und Widerstand sind unterschiedliche Größen, mit unterschiedlichen Einheiten. spezifischer Widerstand ist eine Eigenschaft des Materials bei einer bestimmten Temperatur, während Widerstand auch von Form abhängt. Zwei $1{,}0\,\mathrm{mm^2}$ Kupferdraht, $1{,}0\,\mathrm{m}$ und $10\,\mathrm{m}$ lang, haben die gleiche $\rho=1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$ und $0{,}017\,\Omega$ und $0{,}17\,\Omega$ Widerstände.
:::

:::esempio{titolo="Umrechnung eines Drahtquerschnitts"}
Ein Widerstandsfaden $1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$ ist $10\,\mathrm{m}$ lang und hat $1{,}0\,\mathrm{mm^2}$. Da $1\,\mathrm{mm}=10^{-3}\,\mathrm{m}$, Quadrat der Umrechnungsfaktor, um $1\,\mathrm{mm^2}=10^{-6}\,\mathrm{m^2}$ zu erhalten.

$$
R=\frac{1{,}7\cdot10^{-8}\cdot10}{1{,}0\cdot10^{-6}}\,\Omega=0{,}17\,\Omega.
$$

Wenn Sie einen Draht des gleichen Abschnitts mit $R=0{,}34\,\Omega$ zu entwerfen, isoliert $L$ und befindet sich $20\,\mathrm{m}$. Diese Prüfung stimmt mit der Verdopplung des Widerstandes am festen Material und Querschnitt überein.
:::

## Widerstand und Temperatur

:::teorema{#temperatura-resistenza titolo="Lineares Modell nahe einer Bezugstemperatur"}
Für viele Metalle kann über einen begrenzten Zeitraum um eine Referenztemperatur $T_0$ der Widerstand durch

$$
R(T)=R_0[1+\alpha(T-T_0)].
$$

$R_0$ ist der Widerstand gemessen bei $T_0$ und $\alpha$ ist der Temperaturkoeffizient, der auf diesen Wert bezieht. Das Produkt $\alpha(T-T_0)$ ist die relative Veränderung des Widerstands und ist dimensionslos. $50\,{}^\circ\mathrm{C}$ ist auch $50\,\mathrm{K}$. Die absolute und Celsius-Konstante $273{,}15$ wird bei Abziehen von zwei Temperaturen beseitigt.

Bei $R_0=10\,\Omega$ bis $20\,{}^\circ\mathrm{C}$, $\alpha=4{,}0\cdot10^{-3}\,\mathrm{K^{-1}}$ und Endtemperatur von $70\,{}^\circ\mathrm{C}$ beträgt der Variationsfaktor $1+0{,}004\cdot50=1{,}20$ und $R=12\,\Omega$. Bei Festspannung sinkt der Strom auf $\dfrac{10}{12}$ seines ursprünglichen Wertes. Der Strom sinkt um etwa $17\%$, während der Widerstand um $20\%$ steigt, weil Strom umgekehrt proportional zum Widerstand ist.

::grafico{f="10*(1+0.004*(x-20))" xmin=0 xmax=100 ymin=0 ymax=14 nomi="T,R (Ω)" punti="20,10,pieno;70,12,pieno" titolo="Temperatur in Grad Celsius. Die Gerade beschreibt den Gültigkeitsbereich des Modells."}
:::

:::attenzione
Das lineare Modell gilt, wo $\alpha$ etwa konstant bleibt. Mit $R_0=10\,\Omega$ bis $20\,{}^\circ\mathrm{C}$ und $\alpha=4{,}0\cdot10^{-3}\,\mathrm{K^{-1}}$ würde das Gesetz $R=0$ zu $T=20-\dfrac{1}{4{,}0\cdot10^{-3}}=-230\,{}^\circ\mathrm{C}$ und negative Werte unten geben. Ein negativer Widerstand hat für einen passiven Draht keine Bedeutung, so dass bei diesen Temperaturen das Modell nicht anwendbar ist. Einige Materialien, wie Halbleiter, haben auch eine Resistenz, die mit zunehmender Temperatur abnimmt.
:::

:::esempio{titolo="Widerstandsthermometer"}
Ein Platin-Stärkethermometer hat $R_0=100\,\Omega$ bis $T_0=0\,{}^\circ\mathrm{C}$ und $\alpha=3{,}85\cdot10^{-3}\,\mathrm{K^{-1}}$, bezogen auf $T_0$. A $100\,{}^\circ\mathrm{C}$ ist der Widerstand $R=100\,(1+3{,}85\cdot10^{-3}\cdot100)\,\Omega=138{,}5\,\Omega$ wert. Wenn die Messung ergibt $R=118\,\Omega$, lösen Sie das lineare Gesetz für die Temperatur:

$$
T=T_0+\frac{1}{\alpha}\left(\frac{R}{R_0}-1\right)=\frac{1}{3{,}85\cdot10^{-3}}\cdot0{,}18\,{}^\circ\mathrm{C}\simeq46{,}8\,{}^\circ\mathrm{C}.
$$

:::

## Elektrische Leistung und joulesche Wärme

:::teorema{#joule titolo="Von einem Widerstand aufgenommene Leistung"}
In Richtung Strom durch den Widerstand überquert jeder Coulomb einen potenziellen Tropfen $V$ und überträgt $V$ Joule pro Coulomb. In einer Zeit $\Delta t$, laden $\Delta q$ passiert. Da die übertragene Energie $V\Delta q$ beträgt, ist die Energie

$$
P=\frac{V\Delta q}{\Delta t}=VI.
$$

Für einen ohmschen Widerstand können wir $V=RI$ oder $I=\dfrac{V}{R}$ ersetzen, was

$$
P=RI^2=\frac{V^2}{R}.
$$

Leistung ist Energie pro Zeiteinheit, in Watt übertragen. Im Widerstand wird elektrische Energie zur inneren Energie und wird dann je nach den Bedingungen teilweise oder vollständig als Wärme freigesetzt.
:::

:::esempio{titolo="Ein Austausch unter zwei verschiedenen Bedingungen"}
Ein Widerstands- gerät von $12\,\Omega$ zu $6\,\mathrm{V}$ absorbiert $0{,}50\,\mathrm{A}$ und zerstreut $3\,\mathrm{W}$. Erhöhen Sie den Widerstand auf $24\,\Omega$. Wenn ein idealer Generator $6\,\mathrm{V}$ hält, fällt der Strom auf $0{,}25\,\mathrm{A}$ und die Leistung wird $1{,}5\,\mathrm{W}$. Wenn eine Quelle $0{,}50\,\mathrm{A}$ hält, steigt der Spannungsabfall auf $12\,\mathrm{V}$ und die Leistung wird $6\,\mathrm{W}$. Der Vergleich hängt daher davon ab, welche Menge konstant gehalten wird.

::grafico{f="36/x;0.25*x" xmin=0 xmax=30 ymin=0 ymax=9 nomi="R,P (W)" legenda="V=6\,\mathrm{V};I=0{,}50\,\mathrm{A}" punti="12,3,pieno;24,1.5,pieno;24,6,pieno" titolo="Widerstand in Ohm. In $R=12\,\Omega$ schneiden sich die Kurven. Bei $R=24\,\Omega$ ergeben sie unterschiedliche Leistungen."}
:::

:::esempio{titolo="Widerstand einer leuchtenden Glühlampe"}
Eine Glühbirne ist $60\,\mathrm{W}$ und $230\,\mathrm{V}$ markiert. Unter den Nennbedingungen geben die Verhältnisse $P=VI$ und $P=\dfrac{V^2}{R}$ an

$$
I=\frac{P}{V}=\frac{60}{230}\,\mathrm{A}=0{,}261\,\mathrm{A},\qquad R=\frac{V^2}{P}=\frac{230^2}{60}\,\Omega\simeq882\,\Omega.
$$

Das ist der Widerstand des beleuchteten Filaments. Bei Kälte hat das Filament einen wesentlich kleineren Widerstand, weil der Widerstand eines Metalls mit der Temperatur wächst.
:::

:::esempio{titolo="Wärmeverluste in Kabeln"}
Ein $10\,\mathrm{m}$ langer Kupferdraht mit $1{,}0\,\mathrm{mm^2}$-Abschnitt hat $R=0{,}17\,\Omega$. Mit $10\,\mathrm{A}$ wird es zerlegt

$$
P=RI^2=0{,}17\cdot10^2\,\mathrm{W}=17\,\mathrm{W}.
$$

Mit Abschnitt $2{,}5\,\mathrm{mm^2}$ ist der Widerstand $R=\dfrac{1{,}7\cdot10^{-8}\cdot10}{2{,}5\cdot10^{-6}}\,\Omega=0{,}068\,\Omega$ und die abhanden gekommene Leistung sinkt auf $6{,}8\,\mathrm{W}$. Bei gleichem Strom ist die Leistung proportional zu $R$. Kabel für größere Ströme haben daher einen größeren Querschnitt.

::grafico{f="0.17*x^2;0.068*x^2" xmin=0 xmax=16 ymin=0 ymax=45 nomi="I,P (W)" legenda="A=1{,}0\,\mathrm{mm^2};A=2{,}5\,\mathrm{mm^2}" punti="10,17,pieno;10,6.8,pieno" titolo="Stromstärke in Ampere. Die Verlustleistung wächst mit dem Quadrat der Stromstärke."}
:::

## Energie, Kilowattstunde und Wirkungsgrad

:::definizione{#energia-consumo titolo="In einem Intervall übertragene Energie"}
Bei konstanter Leistung beträgt die bei $\Delta t$ übertragene Energie $E=P\Delta t$. Für ein Gerät, das die Energie während des Gebrauchs verändert, addieren Sie die Energien für die einzelnen Intervalle oder multiplizieren Sie die durchschnittliche Leistung mit der Gesamtzeit.

$$
1\,\mathrm{kWh}=1000\,\mathrm{W}\cdot3600\,\mathrm{s}=3{,}6\cdot10^6\,\mathrm{J}.
$$

Eine $1{,}5\,\mathrm{kW}$-Einschaltvorrichtung für $2\,\mathrm{h}$ absorbiert $3\,\mathrm{kWh}$, was $1{,}08\cdot10^7\,\mathrm{J}$ entspricht. Ein Kilowatt sagt, wie schnell Energie übertragen wird, während eine Kilowattstunde sagt, wie viel übertragen wurde. Für eine Stückkosten in Euro pro Kilowattstunde multiplizieren Sie die Stückkosten mit der Energie in $\mathrm{kWh}$.
:::

:::esempio{titolo="Nutzwärme beim Erwärmen"}
Ein $1000\,\mathrm{W}$-Heizer überträgt den $\eta=0{,}80$-Anteil der aufgenommenen elektrischen Energie auf das Wasser. Die Temperatur muss $1{,}0\,\mathrm{kg}$ Wasser von $20\,\mathrm{K}$ betragen, wobei die Wärme $4180\,\mathrm{J/(kg\,K)}$ zu berücksichtigen ist. Die Nutzleistung beträgt $\eta P=800\,\mathrm{W}$, so dass die benötigte Wärme durch $800\,\mathrm{J/s}$ geteilt wird.

$$
\Delta t=\frac{mc\Delta T}{\eta P}=\frac{1{,}0\cdot4180\cdot20}{0{,}80\cdot1000}\,\mathrm{s}\simeq105\,\mathrm{s}.
$$

Mit $1000\,\mathrm{J/s}$ im Nenner würde etwa $84\,\mathrm{s}$ geben und davon ausgehen, dass alle elektrische Energie das Wasser erreicht. Für das gleiche Heizziel erhöhen Verluste die Zeit.
:::

:::esempio{titolo="Energiekosten eines Ofens"}
Mit einem geschätzten Kostenaufwand von $0{,}25\,€/\mathrm{kWh}$ wird ein $2{,}0\,\mathrm{kW}$ Ofen mit $90\,\mathrm{min}$, d.h. $1{,}5\,\mathrm{h}$ Ofen absorbiert

$$
E=2{,}0\cdot1{,}5\,\mathrm{kWh}=3{,}0\,\mathrm{kWh},
$$

und die Kosten sind $3{,}0\cdot0{,}25\,€=0{,}75\,€$.
:::

:::attenzione
Ein $2\,\mathrm{kW}$ Gerät, das für $30\,\mathrm{min}$ und $1\,\mathrm{kW}$ für $1\,\mathrm{h}$ eingeschaltet ist, absorbiert die gleiche Energie, $1\,\mathrm{kWh}$, obwohl die Leistung unterschiedlich ist.
:::

## Spannungsquellen und Messgeräte

:::definizione{#misure titolo="Amperemeter, Voltmeter und ideale Spannungsquelle"}
Eine ideale Spannungsquelle hält den angegebenen Potentialdifferenz an den Klemmen im Modell aufrecht. Der Strom hängt von der Last ab. Ein $12\,\Omega$-Resistor, der an eine $6\,\mathrm{V}$-Quelle angeschlossen ist, absorbiert $0{,}50\,\mathrm{A}$, während ein $24\,\Omega$-Resistor $0{,}25\,\mathrm{A}$ absorbiert. Die Quelle überträgt Energie auf den Stromkreis. Im steady state tritt dieselbe Ladung in den betreffenden Intervall ein und verlässt den Widerstand.

Ein **ammeter** wird in Reihe eingefügt, indem der Astpfad geöffnet wird, so dass die Ladung, die im Ast fließt, auch durch den Meter fließt. Ein ideales Amperemeter hat einen Nullwiderstand und somit eine Nullspannungsabnahme. Das **Voltmeter** verbindet die beiden Knoten, die die Spannung definieren, und ist somit parallel zur Komponente. Sein idealer Widerstand ist unendlich, so dass es keinen Strom durch den Messzweig gibt.

Ein echtes Voltmeter mit Widerstand, vergleichbar mit der Last, fügt einen Zweig mit spürbarem Strom hinzu. Ein viel größerer Eingangswiderstand reduziert die Störung. Die Schaltkreisekombinationen und die Kirchhoffschen Gesetze erlauben eine quantitative Behandlung dieser Situationen im Kapitel Schaltkreise.
:::

:::esempio{titolo="Amperemeter mit Innenwiderstand"}
Ein idealer $6{,}0\,\mathrm{V}$-Generator speist einen $12\,\Omega$-Widerstand. Ohne Instrumente ist der Strom $\dfrac{6{,}0}{12}\,\mathrm{A}=0{,}50\,\mathrm{A}$. Ein königliches Amperemeter mit einer inneren Festigkeit von $r_A=0{,}50\,\Omega$, in Reihe eingefügt, fügt sein spezifischer Widerstand zu der des Widerstands, wie für die Striche von Draht in Reihe:

$$
I=\frac{6{,}0}{12+0{,}50}\,\mathrm{A}=0{,}48\,\mathrm{A}.
$$

Das Tool markiert $0{,}48\,\mathrm{A}$ statt $0{,}50\,\mathrm{A}$, mit einem relativen Fehler $\dfrac{0{,}50-0{,}48}{0{,}50}=4\%$. Das Voltmeter parallel zum Widerstandsregler liest $V=0{,}48\cdot12\,\mathrm{V}=5{,}76\,\mathrm{V}$. Wenn sein innerer Widerstand $1{,}0\,\mathrm{M\Omega}$ beträgt, gehen in seinem Zweig $\dfrac{5{,}76}{1{,}0\cdot10^{6}}\,\mathrm{A}=5{,}8\,\mu\mathrm{A}$, vernachlässigbar im Vergleich zu $0{,}48\,\mathrm{A}$.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.6,3 7,3 7,2.12;7,0.88 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.64 2.6,2.64 2.6,3.36 1.4,3.36 1.4,2.64;6.73,0.88 7.27,0.88 7.27,2.12 6.73,2.12 6.73,0.88;4.5,3 4.5,2.12;4.5,0.88 4.5,0;3.9,0.88 5.1,0.88 5.1,2.12 3.9,2.12 3.9,0.88" punti="4.5,3,,pieno;4.5,0,,pieno" etichette="0.9,1.32,6 V;2,3,A;4.5,1.5,V;7.9,1.5,12 Ω" titolo="Das Amperemeter ist mit dem Widerstand in Reihe geschaltet, das Voltmeter an dieselben Knoten wie der Widerstand angeschlossen"}
:::

## Stromdichte und lokale Form des ohmschen Gesetzes

:::definizione{#densita-corrente titolo="Stromdichte"}
In einem Querschnittsdraht $A$ mit einer gleichmäßigen Stromstärke $I$ senkrecht zum Querschnitt ist die **Stromdichte**

$$
J=\frac{I}{A},\qquad [J]=\mathrm{A/m^2}.
$$

Es misst, wie viel Strom pro Flächeneinheit fließt. Bei gleich $I$ ist es im Draht mit dem größeren Querschnitt kleiner. In einem $1{,}0\,\mathrm{mm^2}$-Schnur mit $1{,}0\,\mathrm{A}$ ist es $J=\dfrac{1{,}0}{1{,}0\cdot10^{-6}}\,\mathrm{A/m^2}=1{,}0\cdot10^{6}\,\mathrm{A/m^2}$ wert. Von der $|I|=n|q|Av_d$ Beziehung erhält man $J=n|q|v_d$.
:::

:::richiamo{titolo="Potenzialdifferenz in einem homogenen Feld"}
Voraussetzung: Das elektrische Feld ist gleichförmig, von der Magnitude $E$, und zwei Punkte sind in Abstand $L$ entlang der Richtung des Feldes. These: Die Spannung zwischen den beiden Punkten beträgt $V=EL$.
:::

::::teorema{#ohm-locale titolo="Lokale Form des ohmschen Gesetzes"}
In einem geraden Abschnitt des homogenen Drahtes, mit konstantem Querschnitt und dem spezifischen Widerstand $\rho$, bei konstanter Temperatur und mit konstantem Strom, ist das elektrische Feld gleich und hat eine Größe von

$$
E=\rho J,\qquad v_d=\frac{E}{\rho\, n|q|}.
$$

Das Feld ist die Menge, die auf jeden Träger wirkt, während $V=RI$ den gesamten Draht betrifft. Im Kupferdraht von $1{,}0\,\mathrm{mm^2}$ mit $1{,}0\,\mathrm{A}$ hat es $J=1{,}0\cdot10^{6}\,\mathrm{A/m^2}$ und $E=1{,}7\cdot10^{-8}\cdot1{,}0\cdot10^{6}\,\mathrm{V/m}=1{,}7\cdot10^{-2}\,\mathrm{V/m}$. In $10\,\mathrm{m}$ ist die Spannung $EL=0{,}17\,\mathrm{V}$, gleich $RI=0{,}17\,\Omega\cdot1{,}0\,\mathrm{A}$. Mit $n=8{,}0\cdot10^{28}\,\mathrm{m^{-3}}$ gibt die Formel von $v_d$ $7{,}8\cdot10^{-5}\,\mathrm{m/s}$, der Wert des Beispiels auf der Drift.

:::dimostrazione
Schreiben Sie die Spannung über den Draht auf zwei Arten und gleichsetzen sie. Der Draht hat Länge $L$ und Querschnitt $A$.

Durch das zurückgerufene Ergebnis ist die Spannung $V=EL$. Durch Ohm's Gesetz und das zweite Gesetz von Ohm ist es auch

$$
V=RI=\rho\frac{L}{A}I.
$$

Die beiden Ausdrücke zu kreuzen gibt $EL=\rho\dfrac{L}{A}I$ an. Es wird durch $L\neq0$ geteilt und $\dfrac{I}{A}=J$ verwendet:

$$
E=\rho\frac{I}{A}=\rho J.
$$

Da $J=n|q|v_d$ haben wir $E=\rho\, n|q|v_d$ und, Lösung für $v_d$, finden wir $v_d=\dfrac{E}{\rho\, n|q|}$.
:::
::::

:::richiamo{titolo="Von einem Widerstand aufgenommene Leistung"}
Voraussetzung: Ein ohmscher Widerstand $R$ führt den Strom $I$. These: die absorbierte Leistung ist $P=RI^2$.
:::

::::teorema{#joule-locale titolo="Verlustleistung pro Volumeneinheit"}
In einem homogenen Draht mit dem spezifischen Widerstand $\rho$, mit gleichmäßiger Stromdichte $J$, wird die Leistung pro Volumeneinheit verteilt

$$
p=\rho J^2=EJ.
$$

Die Formel ermöglicht es, die Erwärmung von Drähten unterschiedlicher Abmessungen allein durch die Stromdichte zu vergleichen. Für Kupferdraht mit $I=10\,\mathrm{A}$ und $A=1{,}0\,\mathrm{mm^2}$, $J=1{,}0\cdot10^{7}\,\mathrm{A/m^2}$ und $p=1{,}7\cdot10^{-8}\cdot(1{,}0\cdot10^{7})^2\,\mathrm{W/m^3}=1{,}7\cdot10^{6}\,\mathrm{W/m^3}$. Das Volumen von $10\,\mathrm{m}$ Draht ist $1{,}0\cdot10^{-5}\,\mathrm{m^3}$, so dass die Gesamtleistung ist $17\,\mathrm{W}$, wie bei der Berechnung mit $RI^2$.

:::dimostrazione
Der Draht hat Länge $L$ und Querschnitt $A$, also Volumen $\mathcal V=AL$. Durch das zurückgerufene Ergebnis und das zweite Gesetz von Ohm ist die Gesamtmacht

$$
P=RI^2=\rho\frac{L}{A}I^2.
$$

Ersatz $I=JA$:

$$
P=\rho\frac{L}{A}J^2A^2=\rho J^2\,AL=\rho J^2\,\mathcal V.
$$

Die Teilung durch das Volumen ergibt $p=\dfrac{P}{\mathcal V}=\rho J^2$. Aus dem Gesetz in lokaler Form, $\rho J=E$, folgt auch, dass $p=EJ$.
:::
::::

:::esempio{titolo="Stromdichte in Kabeln"}
Im Kabel von $1{,}0\,\mathrm{mm^2}$ mit $10\,\mathrm{A}$ es gilt $J=1{,}0\cdot10^{7}\,\mathrm{A/m^2}$. Im $2{,}5\,\mathrm{mm^2}$ Kabel mit dem gleichen Strom $J=\dfrac{10}{2{,}5\cdot10^{-6}}\,\mathrm{A/m^2}=4{,}0\cdot10^{6}\,\mathrm{A/m^2}$ und $p=1{,}7\cdot10^{-8}\cdot(4{,}0\cdot10^{6})^2\,\mathrm{W/m^3}=2{,}7\cdot10^{5}\,\mathrm{W/m^3}$. Die Leistung pro Stück Volumen fällt auf weniger als ein Sechstel, weil es von dem Quadrat von $J$ abhängt.
:::
